// O "mundo ao vivo" do Rune Survivors: a praca com os outros jogadores (canais, chat, emotes, susurros),
// amigos, grupo, comercio entre jogadores e a sala da partida em grupo (o servidor so repassa os dados entre o grupo).
// Nao depende de plataforma: cada conexao e um objeto { send(texto), close(codigo, motivo) }. No Cloudflare roda
// dentro de um Durable Object (mundo-worker.mjs); nos testes, com conexoes de mentira (teste-mundo.mjs).
import { DADOS_JOGO, valorVenda } from './vigia.mjs';

export const LOBBIES = 1;
const CANAIS = 5, CAP = 25; // o jogo mostra 25 vagas por canal (canais 10 a 20 teriam 100)
const MAX_GRUPO = 3, MAX_AMIGOS = 40, TROCAS_DIA = 5, IDADE_TROCA = 3 * 864e5, ESPERA = 30e3;
// codigos de fechamento que o jogo entende
const FIM = 4000, CHEIO = 4001, SESSAO = 4004, OUTRA_ABA = 4005;
const json = (o) => JSON.stringify(o);
const int = (v, min, max) => (Number.isInteger(v) && v >= min && v <= max ? v : null);
const curto = (o, max) => { try { const s = JSON.stringify(o); return s && s.length <= max ? JSON.parse(s) : null; } catch { return null; } };
const lerParte = (doc, k, padrao) => { try { return doc[k] ? JSON.parse(doc[k]) : padrao; } catch { return padrao; } };
const banido = (u, agora) => u.banned_until !== null && u.banned_until !== undefined && (u.banned_until === 0 || u.banned_until > agora);

export function criarMundo({ db, agora = Date.now, relogio = { setTimeout, clearTimeout } }) {
  const todos = new Set();
  let proxId = 1, proxGrupo = 1;
  const grupos = new Map(); // gid -> { id, lider, membros: [uid], info: Map(uid -> {name, look, perfil}), check }
  const grupoDe = new Map(); // uid -> gid
  const salas = new Map(); // gid -> { conns: Set, host }
  const convites = new Map(); // uid convidado -> { de: uid, timer }
  const amigos = new Map(); // uid -> { ok: Map(uid -> nome), pedidos: Map(uid -> nome) } (pedidos recebidos)
  const saidas = new Map(); // uid -> timer para sair do grupo se nao voltar

  const enviar = (c, o) => { try { c.send(typeof o === 'string' ? o : json(o)); } catch {} };
  const praca = (c) => c.st?.tipo === 'praca';
  const conexoesDe = (uid) => [...todos].filter((c) => c.st?.uid === uid);
  const pracaDe = (uid) => [...todos].find((c) => praca(c) && c.st.uid === uid) ?? null;
  const ausenteDe = (uid) => [...todos].find((c) => c.st?.tipo === 'ausente' && c.st.uid === uid) ?? null;
  const porId = (id) => [...todos].find((c) => praca(c) && c.st.id === id) ?? null;
  const porNome = (nome) => {
    const n = String(nome ?? '').toLowerCase();
    return n ? [...todos].find((c) => praca(c) && c.st.uid && (c.st.nome.toLowerCase() === n || c.st.conta.toLowerCase() === n)) ?? null : null;
  };
  const doCanal = (lobby, canal) => [...todos].filter((c) => praca(c) && c.st.lobby === lobby && c.st.canal === canal);
  const doLobby = (lobby) => [...todos].filter((c) => praca(c) && c.st.lobby === lobby);
  const publico = (c) => ({ id: c.st.id, name: c.st.nome, look: c.st.look, x: c.st.x, y: c.st.y, f: c.st.f, ...(c.st.gm ? { gm: true } : {}), ...(c.st.uid ? {} : { guest: true }) });
  const paraCanal = (c, o, comigo = false) => { const s = json(o); for (const x of doCanal(c.st.lobby, c.st.canal)) if (comigo || x !== c) enviar(x, s); };

  async function conta(token) {
    if (!token) return null;
    const s = await db.get('SELECT user_id FROM sessions WHERE token = ?', String(token));
    if (!s) return null;
    const u = await db.get('SELECT id, name, created, banned_until FROM users WHERE id = ?', s.user_id);
    return u && !banido(u, agora()) ? u : null;
  }
  async function ehGm(uid) {
    const c = await db.get("SELECT valor FROM config WHERE chave = 'gm'");
    try { return (c ? JSON.parse(c.valor) : []).includes(uid); } catch { return false; }
  }

  // ---------------- amigos ----------------
  async function carregarAmigos(uid) {
    if (amigos.has(uid)) return amigos.get(uid);
    const ok = await db.all("SELECT a.amigo_id id, u.name FROM amigos a JOIN users u ON u.id = a.amigo_id WHERE a.user_id = ? AND a.estado = 'ok'", uid);
    const ped = await db.all("SELECT a.user_id id, u.name FROM amigos a JOIN users u ON u.id = a.user_id WHERE a.amigo_id = ? AND a.estado = 'pedido'", uid);
    const v = { ok: new Map(ok.map((r) => [r.id, r.name])), pedidos: new Map(ped.map((r) => [r.id, r.name])) };
    amigos.set(uid, v);
    return v;
  }
  function itemAmigo(uid, nome, eu) {
    const p = pracaDe(uid), a = p ? null : ausenteDe(uid), emSala = emPartida(uid);
    const r = { name: p?.st.nome ?? nome, aff: 0, on: 0 };
    if (p) { r.id = p.st.id; r.on = p.st.canal; if (eu && p.st.lobby !== eu.st.lobby) r.lb = p.st.lobby; }
    else if (a || emSala) { r.on = -1; if (a?.st.stage) { r.stage = a.st.stage; r.secs = Math.round(a.st.secs + (agora() - a.st.desde) / 1e3); } }
    if (grupoDe.has(uid)) r.party = true;
    return r;
  }
  async function mandarAmigos(uid) {
    const v = await carregarAmigos(uid), eu = pracaDe(uid);
    if (!eu) return;
    enviar(eu, { t: 'friends', list: [...v.ok].map(([id, nome]) => itemAmigo(id, nome, eu)), asks: [...v.pedidos.values()] });
  }
  // avisa os amigos (que estao na praca) que algo mudou com uid
  function avisarAmigos(uid) {
    for (const [outro, v] of amigos) if (v.ok.has(uid) && pracaDe(outro)) mandarAmigos(outro);
  }
  async function acharConta(nome) {
    const p = porNome(nome);
    if (p) return { id: p.st.uid, name: p.st.conta };
    return (await db.get('SELECT id, name FROM users WHERE name = ? COLLATE NOCASE', String(nome ?? '').slice(0, 40))) ?? null;
  }
  const nota = (c, what, name = '') => enviar(c, { t: 'friendNote', what, name });
  async function pedirAmizade(c, nome) {
    const eu = c.st.uid, alvo = await acharConta(nome);
    if (!alvo) return nota(c, 'notFound', String(nome).slice(0, 40));
    if (alvo.id === eu) return nota(c, 'self');
    const meus = await carregarAmigos(eu), dele = await carregarAmigos(alvo.id);
    if (meus.ok.has(alvo.id)) return nota(c, 'already', alvo.name);
    if (meus.ok.size >= MAX_AMIGOS) return nota(c, 'full');
    if (meus.pedidos.has(alvo.id)) return responderAmizade(c, alvo.name, true); // ele ja tinha pedido: vira amizade
    if (dele.ok.size >= MAX_AMIGOS) return nota(c, 'fullThem', alvo.name);
    if (dele.pedidos.size >= 20 && !dele.pedidos.has(eu)) return nota(c, 'pending', alvo.name);
    await db.run("INSERT INTO amigos (user_id, amigo_id, estado, at) VALUES (?, ?, 'pedido', ?) ON CONFLICT DO NOTHING", eu, alvo.id, agora());
    dele.pedidos.set(eu, c.st.conta);
    nota(c, 'sent', alvo.name);
    const p = pracaDe(alvo.id);
    if (p) { enviar(p, { t: 'friendAsk', name: c.st.conta }); mandarAmigos(alvo.id); }
  }
  async function responderAmizade(c, nome, ok) {
    const eu = c.st.uid, meus = await carregarAmigos(eu);
    const de = [...meus.pedidos].find(([, n]) => n.toLowerCase() === String(nome ?? '').toLowerCase());
    if (!de) return mandarAmigos(eu);
    const [id, n] = de, dele = await carregarAmigos(id);
    meus.pedidos.delete(id);
    if (ok && meus.ok.size < MAX_AMIGOS && dele.ok.size < MAX_AMIGOS) {
      await db.batch([['DELETE FROM amigos WHERE (user_id = ? AND amigo_id = ?) OR (user_id = ? AND amigo_id = ?)', [id, eu, eu, id]],
        ["INSERT INTO amigos (user_id, amigo_id, estado, at) VALUES (?, ?, 'ok', ?), (?, ?, 'ok', ?)", [eu, id, agora(), id, eu, agora()]]]);
      meus.ok.set(id, n); dele.ok.set(eu, c.st.conta); dele.pedidos.delete(eu);
      nota(c, 'added', n);
      const p = pracaDe(id);
      if (p) { nota(p, 'added', c.st.conta); mandarAmigos(id); }
    } else await db.run('DELETE FROM amigos WHERE user_id = ? AND amigo_id = ?', id, eu);
    mandarAmigos(eu);
  }
  async function tirarAmigo(c, nome) {
    const eu = c.st.uid, meus = await carregarAmigos(eu), n = String(nome ?? '').toLowerCase();
    const achado = [...meus.ok].find(([id, nm]) => nm.toLowerCase() === n || pracaDe(id)?.st.nome.toLowerCase() === n);
    if (!achado) return;
    const [id, nm] = achado;
    await db.run('DELETE FROM amigos WHERE (user_id = ? AND amigo_id = ?) OR (user_id = ? AND amigo_id = ?)', eu, id, id, eu);
    meus.ok.delete(id); amigos.get(id)?.ok.delete(eu);
    nota(c, 'removed', nm);
    mandarAmigos(eu); mandarAmigos(id);
  }

  // ---------------- grupo ----------------
  const emPartida = (uid) => { const g = grupoDe.get(uid); return !!g && [...(salas.get(g)?.conns ?? [])].some((c) => c.st.uid === uid); };
  function lembrar(g, c) { g.info.set(c.st.uid, { name: c.st.nome, look: c.st.look, perfil: c.st.perfil ?? g.info.get(c.st.uid)?.perfil ?? null }); }
  function vistaGrupo(g, uid) {
    return {
      me: uid, leader: g.lider,
      members: g.membros.map((m) => {
        const i = g.info.get(m) ?? {}, p = pracaDe(m), lk = i.look ?? {};
        return { mid: m, id: p?.st.id ?? 0, name: i.name ?? '?', job: lk.job, promotion: lk.promotion, gender: lk.gender, level: i.perfil?.level ?? 1, gs: i.perfil?.gs ?? 0, online: !!p, channel: p?.st.canal ?? 0, inRun: emPartida(m) };
      }),
    };
  }
  function mandarGrupo(g) { for (const m of g.membros) { const p = pracaDe(m); if (p) enviar(p, { t: 'party', p: vistaGrupo(g, m) }); } }
  function mandarParaGrupo(g, o) { const s = json(o); for (const m of g.membros) { const p = pracaDe(m); if (p) enviar(p, s); } }
  function fimDoCheck(g, why, name = '') {
    if (!g.check) return;
    relogio.clearTimeout(g.check.timer);
    g.check = null;
    mandarParaGrupo(g, { t: 'partyCheckEnd', why, name });
  }
  function sairDoGrupo(uid, why = 'gone') {
    const gid = grupoDe.get(uid), g = grupos.get(gid);
    if (!g) return;
    const nome = g.info.get(uid)?.name ?? '';
    if (g.check) fimDoCheck(g, 'gone', nome);
    g.membros = g.membros.filter((m) => m !== uid);
    grupoDe.delete(uid);
    const p = pracaDe(uid);
    if (p) { if (why === 'kicked') enviar(p, { t: 'partyErr', why: 'kicked' }); enviar(p, { t: 'party', p: null }); }
    if (g.membros.length < 2) { // grupo de um so acaba
      for (const m of g.membros) { grupoDe.delete(m); const q = pracaDe(m); if (q) { enviar(q, { t: 'partyErr', why: 'gone', name: nome }); enviar(q, { t: 'party', p: null }); } }
      grupos.delete(gid);
    } else {
      if (g.lider === uid) g.lider = g.membros[0];
      mandarParaGrupo(g, { t: 'partyErr', why: 'gone', name: nome });
      mandarGrupo(g);
    }
    avisarAmigos(uid);
    for (const m of g.membros) avisarAmigos(m);
  }
  function convidar(c, alvo) {
    const eu = c.st.uid;
    if (!eu) return enviar(c, { t: 'partyErr', why: 'guest' });
    if (!alvo || alvo === c) return enviar(c, { t: 'partyErr', why: 'offline' });
    if (!alvo.st.uid) return enviar(c, { t: 'partyErr', why: 'guestThem', name: alvo.st.nome });
    const g = grupos.get(grupoDe.get(eu));
    if (g && g.lider !== eu) return enviar(c, { t: 'partyErr', why: 'notLeader' });
    if (g && g.membros.length >= MAX_GRUPO) return enviar(c, { t: 'partyErr', why: 'full' });
    if (grupoDe.has(alvo.st.uid) || convites.has(alvo.st.uid)) return enviar(c, { t: 'partyErr', why: 'busy', name: alvo.st.nome });
    const timer = relogio.setTimeout(() => {
      if (convites.get(alvo.st.uid)?.timer !== timer) return;
      convites.delete(alvo.st.uid);
      const quem = pracaDe(eu), ele = pracaDe(alvo.st.uid);
      if (quem) enviar(quem, { t: 'partyErr', why: 'timeout', name: alvo.st.nome });
      if (ele) enviar(ele, { t: 'partyErr', why: 'timeout' });
    }, ESPERA);
    convites.set(alvo.st.uid, { de: eu, timer });
    enviar(alvo, { t: 'partyAsk', id: c.st.id, name: c.st.nome });
  }
  function responderConvite(c, ok) {
    const eu = c.st.uid, cv = convites.get(eu);
    if (!cv) return;
    relogio.clearTimeout(cv.timer);
    convites.delete(eu);
    const quem = pracaDe(cv.de);
    if (!ok) return quem && enviar(quem, { t: 'partyErr', why: 'declined', name: c.st.nome });
    if (!quem) return enviar(c, { t: 'partyErr', why: 'gone' });
    if (grupoDe.has(eu)) return;
    let g = grupos.get(grupoDe.get(cv.de));
    if (g && g.lider !== cv.de) return enviar(c, { t: 'partyErr', why: 'gone' });
    if (!g) {
      g = { id: proxGrupo++, lider: cv.de, membros: [cv.de], info: new Map(), check: null };
      grupos.set(g.id, g); grupoDe.set(cv.de, g.id); lembrar(g, quem);
    }
    if (g.membros.length >= MAX_GRUPO) return enviar(c, { t: 'partyErr', why: 'full' });
    g.membros.push(eu); grupoDe.set(eu, g.id); lembrar(g, c);
    mandarGrupo(g);
    for (const m of g.membros) avisarAmigos(m);
  }
  function propor(c, trip) {
    const g = grupos.get(grupoDe.get(c.st.uid));
    if (!g || g.lider !== c.st.uid || g.check) return;
    const t = curto(trip, 2000);
    if (!t || typeof t !== 'object') return;
    const fora = g.membros.find((m) => !pracaDe(m));
    if (fora) return enviar(c, { t: 'partyCheckEnd', why: 'away', name: g.info.get(fora)?.name ?? '' });
    g.check = { trip: t, ready: new Set([g.lider]), timer: relogio.setTimeout(() => fimDoCheck(g, 'timeout'), 40e3) };
    mandarParaGrupo(g, { t: 'partyCheck', trip: t, ready: [...g.check.ready] });
  }
  function pronto(c, ok) {
    const g = grupos.get(grupoDe.get(c.st.uid));
    if (!g?.check) return;
    if (!ok) return fimDoCheck(g, g.lider === c.st.uid ? 'cancel' : 'declined', c.st.nome);
    g.check.ready.add(c.st.uid);
    if (g.membros.every((m) => g.check.ready.has(m))) {
      const trip = g.check.trip;
      relogio.clearTimeout(g.check.timer);
      g.check = null;
      mandarParaGrupo(g, { t: 'partyStart', trip });
    } else mandarParaGrupo(g, { t: 'partyCheck', trip: g.check.trip, ready: [...g.check.ready] });
  }
  // quem some de vez (sem praca, sem partida, sem "ausente") sai do grupo depois de um tempo
  function talvezSair(uid) {
    if (!uid || !grupoDe.has(uid) || conexoesDe(uid).length) return;
    relogio.clearTimeout(saidas.get(uid));
    saidas.set(uid, relogio.setTimeout(() => { saidas.delete(uid); if (!conexoesDe(uid).length) sairDoGrupo(uid); }, 60e3));
  }

  // ---------------- sala da partida em grupo ----------------
  function entrarSala(c) {
    const gid = grupoDe.get(c.st.uid), g = grupos.get(gid);
    if (!g) return c.close(FIM, 'party');
    for (const x of conexoesDe(c.st.uid)) if (x !== c && x.st.tipo === 'run') { fechar(x); x.close(FIM, 'replaced'); }
    c.st.tipo = 'run'; c.st.gid = gid;
    lembrar(g, c);
    let s = salas.get(gid);
    if (!s) salas.set(gid, (s = { conns: new Set(), host: 0 }));
    s.conns.add(c);
    const uids = [...s.conns].map((x) => x.st.uid);
    if (!uids.includes(s.host)) s.host = uids.includes(g.lider) ? g.lider : uids[0];
    const mate = (x) => ({ mid: x.st.uid, name: x.st.nome, look: x.st.look });
    enviar(c, { t: 'runWelcome', me: c.st.uid, host: s.host, mates: [...s.conns].filter((x) => x !== c).map(mate) });
    for (const x of s.conns) if (x !== c) enviar(x, { t: 'runJoin', m: mate(c) });
    mandarGrupo(g);
  }
  function sairSala(c) {
    const s = salas.get(c.st.gid);
    if (!s || !s.conns.delete(c)) return;
    for (const x of s.conns) enviar(x, { t: 'runLeave', mid: c.st.uid });
    if (!s.conns.size) salas.delete(c.st.gid);
    else if (s.host === c.st.uid) { s.host = [...s.conns][0].st.uid; for (const x of s.conns) enviar(x, { t: 'runHost', mid: s.host }); }
    const g = grupos.get(c.st.gid);
    if (g) mandarGrupo(g);
  }

  // ---------------- comercio ----------------
  const ofertaVazia = () => ({ gear: [], cards: [], ores: [], kafra: 0 });
  function limparOferta(o) {
    const r = ofertaVazia();
    if (!o || typeof o !== 'object') return r;
    for (const g of Array.isArray(o.gear) ? o.gear.slice(0, 12) : []) if (g && typeof g.uid === 'string' && g.uid.length < 40 && Number.isInteger(g.itemId)) r.gear.push(curto(g, 2000) ?? { uid: g.uid, itemId: g.itemId });
    const pares = (l) => (Array.isArray(l) ? l.slice(0, 20) : []).filter((p) => Array.isArray(p) && Number.isInteger(p[0]) && int(p[1], 1, 1e6)).map(([a, b]) => [a, b]);
    r.cards = pares(o.cards); r.ores = pares(o.ores);
    r.kafra = int(o.kafra, 0, 1e12) ?? 0;
    return r;
  }
  const valorCarta = (id) => Number(DADOS_JOGO.cartaValor?.[id] ?? 0);
  const valor = (o, inv) => o.gear.reduce((s, g) => s + (valorVenda(inv?.find((i) => i.uid === g.uid) ?? g) || 0), 0) + o.cards.reduce((s, [id, n]) => s + valorCarta(id) * n, 0) + o.kafra;
  const equilibrado = (a, b) => Math.min(a, b) >= Math.max(a, b) * 0.9 - 1e-9;
  function estadoTroca(t) {
    const [a, b] = t.lados, va = valor(t.oferta.get(a)), vb = valor(t.oferta.get(b));
    enviar(a, { t: 'tradeState', me: t.estado.get(a), them: t.estado.get(b), mv: va, tv: vb });
    enviar(b, { t: 'tradeState', me: t.estado.get(b), them: t.estado.get(a), mv: vb, tv: va });
  }
  function fimTroca(t, why, quem = t.lados) { for (const x of t.lados) x.st.troca = null; for (const x of quem) enviar(x, { t: 'tradeEnd', why }); }
  async function podeTrocar(c, sufixo) {
    const u = await db.get('SELECT created FROM users WHERE id = ?', c.st.uid);
    if (!u || agora() - u.created < IDADE_TROCA) return 'young' + sufixo;
    const n = await db.get('SELECT COUNT(*) n FROM trocas WHERE user_id = ? AND at > ?', c.st.uid, agora() - 864e5);
    return n.n >= TROCAS_DIA ? 'limit' + sufixo : null;
  }
  async function pedirTroca(c, alvo) {
    if (!c.st.uid) return enviar(c, { t: 'tradeEnd', why: 'guest' });
    if (!alvo || alvo === c) return enviar(c, { t: 'tradeEnd', why: 'unavailable' });
    if (!alvo.st.uid) return enviar(c, { t: 'tradeEnd', why: 'guestThem' });
    if (alvo.st.uid === c.st.uid) return enviar(c, { t: 'tradeEnd', why: 'same' });
    if (c.st.troca || alvo.st.troca || alvo.st.pedidoTroca) return enviar(c, { t: 'tradeEnd', why: 'busy' });
    const erro = (await podeTrocar(c, '')) ?? (await podeTrocar(alvo, 'Them'));
    if (erro) return enviar(c, { t: 'tradeEnd', why: erro });
    const timer = relogio.setTimeout(() => {
      if (alvo.st.pedidoTroca?.timer !== timer) return;
      alvo.st.pedidoTroca = null;
      enviar(c, { t: 'tradeEnd', why: 'timeout' }); enviar(alvo, { t: 'tradeEnd', why: 'timeout' });
    }, ESPERA);
    alvo.st.pedidoTroca = { de: c, timer };
    enviar(alvo, { t: 'tradeAsk', id: c.st.id, name: c.st.nome });
  }
  function responderTroca(c, id, ok) {
    const p = c.st.pedidoTroca;
    if (!p || p.de.st.id !== id) return;
    relogio.clearTimeout(p.timer);
    c.st.pedidoTroca = null;
    const outro = p.de;
    if (!todos.has(outro)) return enviar(c, { t: 'tradeEnd', why: 'gone' });
    if (!ok) return enviar(outro, { t: 'tradeEnd', why: 'declined' });
    if (outro.st.troca || c.st.troca) return enviar(c, { t: 'tradeEnd', why: 'busy' });
    const t = { lados: [outro, c], oferta: new Map([[outro, ofertaVazia()], [c, ofertaVazia()]]), estado: new Map([[outro, { lock: false, ok: false }], [c, { lock: false, ok: false }]]), fazendo: false };
    outro.st.troca = c.st.troca = t;
    enviar(outro, { t: 'tradeOpen', name: c.st.nome, allow: null });
    enviar(c, { t: 'tradeOpen', name: outro.st.nome, allow: null });
    estadoTroca(t);
  }
  const outroLado = (t, c) => t.lados.find((x) => x !== c);
  function mexerTroca(c, msg) {
    const t = c.st.troca;
    if (!t || t.fazendo) return;
    const eu = t.estado.get(c), ele = outroLado(t, c);
    if (msg.t === 'tradeOffer') {
      if (eu.lock) return;
      const o = limparOferta(msg.o);
      t.oferta.set(c, o);
      for (const e of t.estado.values()) { e.lock = false; e.ok = false; }
      enviar(ele, { t: 'tradeOffer', o, free: [] });
    } else if (msg.t === 'tradeLock') eu.lock = true;
    else if (msg.t === 'tradeConfirm') { if (eu.lock && t.estado.get(ele).lock) eu.ok = true; }
    else if (msg.t === 'tradeCancel') return fimTroca(t, 'cancel');
    else if (msg.t === 'tradeChat') {
      const text = String(msg.text ?? '').slice(0, 200).trim();
      if (text) for (const x of t.lados) enviar(x, { t: 'tradeChat', name: c.st.nome, text, id: c.st.id });
      return;
    }
    estadoTroca(t);
    if ([...t.estado.values()].every((e) => e.ok)) fazerTroca(t);
  }
  // tira a oferta do save de quem da e poe no de quem recebe; devolve o motivo se nao der
  function mover(deDoc, paraDoc, o) {
    const de = lerParte(deDoc, 'account.v1', null), para = lerParte(paraDoc, 'account.v1', null);
    if (!de || !para) return 'missing';
    de.inventory ??= []; de.cards ??= {}; de.materials ??= {}; para.inventory ??= []; para.cards ??= {}; para.materials ??= {};
    const vestidos = new Set(lerParte(deDoc, 'characters.v1', []).flatMap((p) => Object.values(p?.equipped ?? {})).filter(Boolean));
    const itens = [];
    for (const g of o.gear) {
      const i = de.inventory.findIndex((x) => x.uid === g.uid);
      if (i < 0 || vestidos.has(g.uid) || de.inventory[i].owner || de.inventory[i].starter) return 'missing';
      itens.push(de.inventory.splice(i, 1)[0]);
    }
    for (const [id, n] of o.cards) { if ((de.cards[id] ?? 0) < n) return 'missing'; de.cards[id] -= n; if (!de.cards[id]) delete de.cards[id]; para.cards[id] = (para.cards[id] ?? 0) + n; }
    for (const [id, n] of o.ores) { if ((de.materials[id] ?? 0) < n) return 'missing'; de.materials[id] -= n; if (!de.materials[id]) delete de.materials[id]; para.materials[id] = (para.materials[id] ?? 0) + n; }
    if ((de.kafra ?? 0) < o.kafra) return 'missing';
    de.kafra = (de.kafra ?? 0) - o.kafra; para.kafra = (para.kafra ?? 0) + o.kafra;
    para.inventory.push(...itens);
    deDoc['account.v1'] = JSON.stringify(de); paraDoc['account.v1'] = JSON.stringify(para);
    return { itens };
  }
  async function fazerTroca(t) {
    t.fazendo = true;
    const [a, b] = t.lados, oa = t.oferta.get(a), ob = t.oferta.get(b);
    let motivo = null;
    for (let tentativa = 0; tentativa < 3; tentativa++) {
      const [sa, sb] = await Promise.all([a.st.uid, b.st.uid].map((id) => db.get('SELECT rev, doc FROM saves WHERE user_id = ?', id)));
      if (!sa || !sb) { motivo = 'missing'; break; }
      const da = JSON.parse(sa.doc), db2 = JSON.parse(sb.doc);
      const inv = (d) => lerParte(d, 'account.v1', {})?.inventory ?? [];
      const va = valor(oa, inv(da)), vb = valor(ob, inv(db2));
      if ((va || vb) && !equilibrado(va, vb)) { motivo = 'balance'; break; }
      const r1 = mover(da, db2, oa), r2 = typeof r1 === 'string' ? r1 : mover(db2, da, ob);
      if (typeof r1 === 'string' || typeof r2 === 'string') { motivo = 'missing'; break; }
      // grava os dois saves de uma vez so: ou os dois mudam, ou nenhum (se alguem gravou no meio, tenta de novo)
      const r = await db.run(
        'UPDATE saves SET doc = CASE user_id WHEN ? THEN ? ELSE ? END, rev = rev + 1, updated = ? WHERE user_id IN (?, ?) AND (SELECT COUNT(*) FROM saves WHERE (user_id = ? AND rev = ?) OR (user_id = ? AND rev = ?)) = 2',
        a.st.uid, JSON.stringify(da), JSON.stringify(db2), agora(), a.st.uid, b.st.uid, a.st.uid, sa.rev, b.st.uid, sb.rev);
      if (r.changes === 2) {
        await db.batch([['INSERT INTO trocas (user_id, com, at) VALUES (?, ?, ?), (?, ?, ?)', [a.st.uid, b.st.uid, agora(), b.st.uid, a.st.uid, agora()]]]);
        for (const x of t.lados) x.st.troca = null;
        enviar(a, { t: 'tradeDone', give: oa, get: ob });
        enviar(b, { t: 'tradeDone', give: ob, get: oa });
        return;
      }
      motivo = 'missing';
    }
    fimTroca(t, motivo ?? 'missing');
  }

  // ---------------- chat ----------------
  function podeFalar(c, text) {
    const st = c.st, t = agora();
    if (!st.uid) return { e: 'guest' };
    st.falas = (st.falas ?? []).filter((f) => t - f.at < 3e4);
    if (st.falas.some((f) => f.text === text && t - f.at < 15e3)) return { e: 'repeat' };
    const ultimos = st.falas.filter((f) => t - f.at < 1e4);
    if (ultimos.length >= 6) return { e: 'fast', wait: 1e4 - (t - ultimos[0].at) };
    st.falas.push({ text, at: t });
    st.historico = [...(st.historico ?? []), text].slice(-20); // para as denuncias
    return null;
  }
  function falar(c, msg) {
    const text = String(msg.text ?? '').slice(0, 200).trim();
    if (!text) return;
    const err = podeFalar(c, text);
    if (err) return enviar(c, { t: 'chatErr', ...err });
    const links = curto(msg.links, 1500) ?? undefined;
    const o = { t: 'chat', ch: String(msg.ch), id: c.st.id, name: c.st.nome, text, c: c.st.canal, ...(c.st.gm ? { gm: true } : {}), ...(links ? { links } : {}) };
    if (msg.ch === 'local') return paraCanal(c, o, true);
    if (msg.ch === 'party') { const g = grupos.get(grupoDe.get(c.st.uid)); return g ? mandarParaGrupo(g, o) : undefined; }
    if (['general', 'trade', 'cn', 'ind', 'jp'].includes(msg.ch)) { const s = json(o); for (const x of doLobby(c.st.lobby)) enviar(x, s); }
  }
  function susurrar(c, msg) {
    const text = String(msg.text ?? '').slice(0, 200).trim();
    if (!text) return;
    const err = podeFalar(c, text);
    if (err) return enviar(c, { t: 'chatErr', ...err });
    const alvo = porNome(msg.to);
    if (!alvo || alvo === c) return enviar(c, { t: 'whisperErr', name: String(msg.to ?? '').slice(0, 40) });
    const links = curto(msg.links, 1500) ?? undefined, extra = links ? { links } : {};
    enviar(alvo, { t: 'whisper', out: false, name: c.st.nome, text, id: c.st.id, c: c.st.canal, ...(c.st.gm ? { gm: true } : {}), ...extra });
    enviar(c, { t: 'whisper', out: true, name: alvo.st.nome, text, id: alvo.st.id, c: alvo.st.canal, ...(alvo.st.gm ? { gm: true } : {}), ...extra });
  }

  // ---------------- praca ----------------
  const ocupacao = (lobby) => Array.from({ length: CANAIS }, (_, i) => [i + 1, doCanal(lobby, i + 1).length]);
  function boasVindas(c) {
    enviar(c, { t: 'welcome', id: c.st.id, players: doCanal(c.st.lobby, c.st.canal).filter((x) => x !== c).map(publico), gm: !!c.st.gm, channel: c.st.canal });
    paraCanal(c, { t: 'join', p: publico(c) });
  }
  function trocarCanal(c, n) {
    const canal = int(n, 1, CANAIS);
    if (!canal || canal === c.st.canal) return;
    if (agora() - (c.st.pulou ?? 0) < 3e3) return enviar(c, { t: 'hopErr', e: 'wait' });
    const g = grupos.get(grupoDe.get(c.st.uid));
    const comGrupo = g?.membros.some((m) => pracaDe(m)?.st.canal === canal);
    if (doCanal(c.st.lobby, canal).length >= CAP && !comGrupo) return enviar(c, { t: 'hopErr', e: 'full' });
    c.st.pulou = agora();
    paraCanal(c, { t: 'leave', id: c.st.id });
    c.st.canal = canal;
    boasVindas(c);
    if (g) mandarGrupo(g);
    avisarAmigos(c.st.uid);
  }
  async function entrarPraca(c, msg, u) {
    const st = c.st;
    // a mesma conta em outra aba: a mais antiga sai; se e so a partida que ficou aberta ("ausente"), ela fecha quieta
    for (const x of conexoesDe(st.uid)) {
      if (!st.uid || x === c) continue;
      if (x.st.tipo === 'ausente') { fechar(x); x.close(FIM, 'back'); }
      else if (x.st.tipo === 'praca') { fechar(x); x.close(x.st.key === st.key ? 1000 : OUTRA_ABA, 'dup'); }
    }
    const g = grupos.get(grupoDe.get(st.uid));
    const canalDoLider = g ? pracaDe(g.lider)?.st.canal : 0;
    const livre = ocupacao(st.lobby).find(([, n]) => n < CAP)?.[0];
    st.canal = canalDoLider || livre;
    if (!st.canal) return c.close(CHEIO, 'full');
    st.tipo = 'praca';
    st.id = proxId++;
    st.gm = st.uid ? await ehGm(st.uid) : false;
    boasVindas(c);
    if (st.uid) {
      relogio.clearTimeout(saidas.get(st.uid));
      await mandarAmigos(st.uid);
      avisarAmigos(st.uid);
      if (g) { lembrar(g, c); mandarGrupo(g); }
    }
  }

  async function ola(c, msg, url) {
    const u = await conta(msg.token);
    if (msg.token && !u) return c.close(SESSAO, 'session');
    const nome = String(msg.name ?? '').slice(0, 24) || u?.name || 'Aventureiro';
    c.st = {
      tipo: 'entrando', uid: u?.id ?? 0, conta: u?.name ?? nome, nome, key: String(msg.key ?? '').slice(0, 40),
      look: curto(msg.look, 4000) ?? {}, x: Number(msg.x) || 0, y: Number(msg.y) || 0, f: int(msg.f, 0, 1023) ?? 0,
      lobby: int(Number(url.searchParams.get('l')), 1, LOBBIES) ?? 1, desde: agora(), msgs: 0, janela: agora(),
    };
    if (msg.run) {
      if (!u) return c.close(FIM, 'guest');
      return entrarSala(c);
    }
    if (msg.away) {
      if (!u) return c.close(FIM, 'guest');
      // so fica "ausente" se nao tiver a praca aberta (senao seria a partida avisando enquanto a praca ainda fecha)
      if (pracaDe(u.id)) return c.close(FIM, 'back');
      for (const x of conexoesDe(u.id)) if (x !== c && x.st.tipo === 'ausente') { fechar(x); x.close(FIM, 'dup'); }
      c.st.tipo = 'ausente'; c.st.stage = String(msg.away.stage ?? '').slice(0, 40); c.st.secs = Number(msg.away.secs) || 0;
      relogio.clearTimeout(saidas.get(u.id));
      const g = grupos.get(grupoDe.get(u.id));
      if (g) mandarGrupo(g);
      return avisarAmigos(u.id);
    }
    return entrarPraca(c, msg, u);
  }

  async function mensagemPraca(c, m) {
    const st = c.st;
    switch (m.t) {
      case 'move': {
        const x = Number(m.x), y = Number(m.y), f = int(m.f, 0, 1023);
        if (!Number.isFinite(x) || !Number.isFinite(y) || f === null) return;
        st.x = Math.round(x); st.y = Math.round(y); st.f = f;
        return paraCanal(c, { t: 'moves', m: [[st.id, st.x, st.y, st.f]] });
      }
      case 'look': { const l = curto(m.look, 4000); if (!l) return; st.look = l; const g = grupos.get(grupoDe.get(st.uid)); if (g) { lembrar(g, c); mandarGrupo(g); } return paraCanal(c, { t: 'look', id: st.id, look: l }); }
      case 'profile': { const p = curto(m.p, 20000); if (!p) return; st.perfil = p; const g = grupos.get(grupoDe.get(st.uid)); if (g) { lembrar(g, c); mandarGrupo(g); } return; }
      case 'inspect': { const a = porId(m.id); return enviar(c, { t: 'profile', id: m.id, p: a?.st.perfil ?? null, name: a?.st.nome, look: a?.st.look }); }
      case 'chat': return falar(c, m);
      case 'whisper': return susurrar(c, m);
      case 'emote': { const e = int(m.e, 0, 200); if (e !== null) paraCanal(c, { t: 'emote', id: st.id, e }, true); return; }
      case 'channels': return enviar(c, { t: 'channels', c: ocupacao(st.lobby), me: st.canal });
      case 'hop': return trocarCanal(c, m.n);
      case 'report': {
        const a = porId(m.id);
        if (!a?.st.uid || !st.uid) return enviar(c, { t: 'reported', ok: false });
        st.denuncias ??= new Map();
        if (agora() - (st.denuncias.get(a.st.uid) ?? 0) < 6e5) return enviar(c, { t: 'reported', ok: false });
        st.denuncias.set(a.st.uid, agora());
        const why = String(m.why ?? 'other').slice(0, 20);
        await db.run('INSERT INTO suspeitas (user_id, at, tipo, detalhe, corrigido) VALUES (?, ?, ?, ?, 0)', a.st.uid, agora(), 'denúncia',
          `${why}, por ${st.conta}. Últimas mensagens: ${(a.st.historico ?? []).join(' | ').slice(0, 1500) || '(nenhuma)'}`);
        return enviar(c, { t: 'reported', ok: true });
      }
      case 'friendAdd': return st.uid ? pedirAmizade(c, m.name) : undefined;
      case 'friendReply': return st.uid ? responderAmizade(c, m.name, !!m.ok) : undefined;
      case 'friendRemove': return st.uid ? tirarAmigo(c, m.name) : undefined;
      case 'partyInvite': return convidar(c, porId(m.id));
      case 'partyInviteFar': return convidar(c, porNome(m.name));
      case 'partyReply': return responderConvite(c, !!m.ok);
      case 'partyLeave': return sairDoGrupo(st.uid);
      case 'partyKick': { const g = grupos.get(grupoDe.get(st.uid)); if (g?.lider === st.uid && m.mid !== st.uid && g.membros.includes(m.mid)) sairDoGrupo(m.mid, 'kicked'); return; }
      case 'partyLead': { const g = grupos.get(grupoDe.get(st.uid)); if (g?.lider === st.uid && g.membros.includes(m.mid)) { g.lider = m.mid; mandarGrupo(g); } return; }
      case 'partyGo': return propor(c, m.trip);
      case 'partyReady': return pronto(c, !!m.ok);
      case 'tradeReq': return pedirTroca(c, porId(m.id));
      case 'tradeReply': return responderTroca(c, m.id, !!m.ok);
      case 'tradeOffer': case 'tradeLock': case 'tradeConfirm': case 'tradeCancel': case 'tradeChat': return mexerTroca(c, m);
    }
  }
  function mensagemSala(c, m) {
    const s = salas.get(c.st.gid);
    if (!s?.conns.has(c)) return;
    if (m.t === 'run') { const txt = `{"t":"run","from":${c.st.uid},"d":${json(m.d ?? null)}}`; for (const x of s.conns) if (x !== c) enviar(x, txt); }
    else if (m.t === 'chat') {
      const text = String(m.text ?? '').slice(0, 200).trim();
      if (!text) return;
      const err = podeFalar(c, text);
      if (err) return enviar(c, { t: 'chatErr', ...err });
      for (const x of s.conns) enviar(x, { t: 'chat', ch: 'party', name: c.st.nome, text, id: c.st.uid });
    }
  }

  function fechar(c) {
    if (!todos.delete(c) || !c.st) return;
    const st = c.st, tipo = st.tipo;
    st.tipo = 'velho';
    if (tipo === 'praca') {
      paraCanalDe(st, { t: 'leave', id: st.id });
      if (st.troca) fimTroca(st.troca, 'gone', st.troca.lados.filter((x) => x !== c));
      if (st.pedidoTroca) relogio.clearTimeout(st.pedidoTroca.timer);
      const cv = convites.get(st.uid);
      if (cv) { relogio.clearTimeout(cv.timer); convites.delete(st.uid); }
      const g = grupos.get(grupoDe.get(st.uid));
      if (g) { if (g.check) fimDoCheck(g, 'gone', st.nome); mandarGrupo(g); }
    } else if (tipo === 'run') sairSala(c);
    else if (tipo === 'ausente') { const g = grupos.get(grupoDe.get(st.uid)); if (g) mandarGrupo(g); }
    if (st.uid && tipo !== 'velho') { avisarAmigos(st.uid); talvezSair(st.uid); }
  }
  function paraCanalDe(st, o) { const s = json(o); for (const x of doCanal(st.lobby, st.canal)) enviar(x, s); }

  return {
    abrir(c) { c.st = null; c.fila = Promise.resolve(); todos.add(c); },
    // as mensagens de uma conexao sao tratadas uma de cada vez, na ordem (algumas consultam o banco)
    mensagem(c, texto, url) {
      if (!todos.has(c)) return;
      c.fila = c.fila.then(async () => {
        if (!todos.has(c)) return;
        let m;
        try { m = JSON.parse(texto); } catch { return; }
        if (!m || typeof m !== 'object') return;
        if (!c.st) return m.t === 'hello' ? ola(c, m, url) : undefined;
        // freio contra enxurrada de mensagens
        if (agora() - c.st.janela > 1e3) { c.st.janela = agora(); c.st.msgs = 0; }
        if (++c.st.msgs > (c.st.tipo === 'run' ? 120 : 40)) return;
        if (c.st.tipo === 'praca') return mensagemPraca(c, m);
        if (c.st.tipo === 'run') return mensagemSala(c, m);
      }).catch((e) => console.error('mundo:', e));
      return c.fila;
    },
    fechar,
    // carta nova no correio: avisa na praca, se a pessoa estiver la
    avisarCarta(uid) { const p = pracaDe(uid); if (p) enviar(p, { t: 'mail' }); },
    lobbies: () => Array.from({ length: LOBBIES }, (_, i) => {
      const n = doLobby(i + 1).length;
      return { id: i + 1, up: true, state: n >= CANAIS * CAP ? 'full' : n >= CANAIS * CAP * 0.7 ? 'crowded' : 'normal' };
    }),
  };
}
