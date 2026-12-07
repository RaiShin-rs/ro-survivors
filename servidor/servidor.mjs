// Servidor do Rune Survivors: contas, save na nuvem, correio, ranking da torre, loja (Stripe) e painel Admin.
// Sem dependencias: so Node 22.13+ (usa node:sqlite). Tambem serve os arquivos do jogo (dist/).
// Configuracao por variaveis de ambiente: veja servidor/LEIA-ME.md.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { inspecionar } from './vigia.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const env = process.env;
const CFG = {
  porta: Number(env.PORTA ?? 8130),
  host: env.HOST ?? '127.0.0.1', // atras do Caddy/nginx; use 0.0.0.0 para abrir direto
  jogo: path.resolve(env.PASTA_JOGO ?? path.join(AQUI, '..', 'dist')),
  dados: path.resolve(env.PASTA_DADOS ?? path.join(AQUI, 'dados')),
  site: (env.ENDERECO_SITE ?? '').replace(/\/+$/, ''), // ex.: https://runesurvivors.com.br (para voltar do Stripe)
  adminSenha: env.ADMIN_SENHA ?? '',
  stripeChave: env.STRIPE_CHAVE_SECRETA ?? '',
  stripeWebhook: env.STRIPE_SEGREDO_WEBHOOK ?? '',
  atrasDeProxy: env.ATRAS_DE_PROXY !== '0',
};
fs.mkdirSync(CFG.dados, { recursive: true });

// ---------- banco ----------
const db = new DatabaseSync(path.join(CFG.dados, 'jogo.db'));
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE COLLATE NOCASE, pass TEXT NOT NULL,
    answers TEXT, recovery TEXT, created INTEGER NOT NULL, last_seen INTEGER NOT NULL,
    banned_until INTEGER, ban_reason TEXT);
  CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created INTEGER NOT NULL, last INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS saves (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    rev INTEGER NOT NULL, doc TEXT NOT NULL, updated INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS mail (id INTEGER PRIMARY KEY, user_id INTEGER, kind TEXT NOT NULL, title TEXT NOT NULL,
    body TEXT NOT NULL, attach TEXT, at INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS mail_state (mail_id INTEGER NOT NULL REFERENCES mail(id) ON DELETE CASCADE, user_id INTEGER NOT NULL,
    read INTEGER NOT NULL DEFAULT 0, claimed INTEGER NOT NULL DEFAULT 0, deleted INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (mail_id, user_id));
  CREATE TABLE IF NOT EXISTS purchases (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, item TEXT NOT NULL, name TEXT NOT NULL,
    amount INTEGER NOT NULL, currency TEXT NOT NULL, stripe_id TEXT UNIQUE, status TEXT NOT NULL, at INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS recover_tries (user_id INTEGER NOT NULL, at INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS vigia (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, torre TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS ganhos (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, cosmetic INTEGER NOT NULL, PRIMARY KEY (user_id, cosmetic));
  CREATE TABLE IF NOT EXISTS suspeitas (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    at INTEGER NOT NULL, tipo TEXT NOT NULL, detalhe TEXT NOT NULL, corrigido INTEGER NOT NULL, visto INTEGER NOT NULL DEFAULT 0);
  CREATE INDEX IF NOT EXISTS suspeitas_user ON suspeitas(user_id, at);
  CREATE INDEX IF NOT EXISTS mail_user ON mail(user_id);
  CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);
`);
const q = (sql) => db.prepare(sql);
const agora = () => Date.now();
function transacao(f) {
  db.exec('BEGIN IMMEDIATE');
  try { const r = f(); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; }
}

// ---------- senhas e tokens ----------
const scrypt = (s, sal) => crypto.scryptSync(s, sal, 32, { N: 16384, r: 8, p: 1 }).toString('hex');
function hashSenha(s) { const sal = crypto.randomBytes(16).toString('hex'); return `${sal}:${scrypt(s, sal)}`; }
function confere(s, guardado) {
  if (!guardado) return false;
  const [sal, h] = guardado.split(':');
  const a = Buffer.from(scrypt(s, sal), 'hex'), b = Buffer.from(h, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const respostasTexto = (r) => JSON.stringify(r.map((x) => String(x).trim().toLowerCase()));
const token = () => crypto.randomBytes(32).toString('hex');

// ---------- respostas HTTP ----------
class Erro extends Error { constructor(status, code, extra = {}) { super(code); this.status = status; this.code = code; this.extra = extra; } }
const falha = (status, code, extra) => { throw new Erro(status, code, extra); };
function json(res, status, obj) {
  const b = JSON.stringify(obj);
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(b);
}
function lerCorpo(req, limite = 6 * 1024 * 1024) {
  return new Promise((ok, erro) => {
    const partes = []; let n = 0;
    req.on('data', (c) => { n += c.length; if (n > limite) { erro(new Erro(413, 'tooBig')); req.destroy(); } else partes.push(c); });
    req.on('end', () => ok(Buffer.concat(partes)));
    req.on('error', erro);
  });
}
async function lerJson(req) {
  const b = await lerCorpo(req);
  if (!b.length) return {};
  try { const o = JSON.parse(b.toString('utf8')); return o && typeof o === 'object' ? o : {}; } catch { falha(400, 'bad'); }
}
const ipDe = (req) => (CFG.atrasDeProxy && String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim()) || req.socket.remoteAddress || '';

// limite simples por chave (ip ou conta), em memoria
const limites = new Map();
function limitar(chave, max, janelaMs) {
  const t = agora(), l = (limites.get(chave) ?? []).filter((x) => t - x < janelaMs);
  if (l.length >= max) return false;
  l.push(t); limites.set(chave, l); return true;
}
setInterval(() => { const t = agora(); for (const [k, l] of limites) if (!l.some((x) => t - x < 864e5)) limites.delete(k); }, 36e5).unref();

// ---------- contas ----------
function banido(u) { return u.banned_until !== null && (u.banned_until === 0 || u.banned_until > agora()); }
function checaBan(u) { if (banido(u)) falha(403, 'banned', { until: u.banned_until || null, reason: u.ban_reason ?? '' }); }
function usuarioDaSessao(req, obrigatorio = true) {
  const t = String(req.headers['x-session'] ?? '');
  const s = t && q('SELECT * FROM sessions WHERE token = ?').get(t);
  if (!s) { if (obrigatorio) falha(401, 'session'); return null; }
  const u = q('SELECT * FROM users WHERE id = ?').get(s.user_id);
  if (!u) falha(401, 'session');
  checaBan(u);
  const t2 = agora();
  if (t2 - s.last > 6e4) { q('UPDATE sessions SET last = ? WHERE token = ?').run(t2, t); q('UPDATE users SET last_seen = ? WHERE id = ?').run(t2, u.id); }
  return u;
}
function abrirSessao(u) {
  const t = token(), n = agora();
  q('INSERT INTO sessions (token, user_id, created, last) VALUES (?, ?, ?, ?)').run(t, u.id, n, n);
  q('DELETE FROM sessions WHERE user_id = ? AND token NOT IN (SELECT token FROM sessions WHERE user_id = ? ORDER BY last DESC LIMIT 10)').run(u.id, u.id);
  return { token: t, id: u.id, name: u.name, recovery: u.recovery ?? null };
}
const NOME = /^\w{3,16}$/;
function validaSenha(s) { if (typeof s !== 'string' || s.length < 8 || s.length > 200) falha(400, 'bad'); }
function validaRespostas(r) { return Array.isArray(r) && r.length === 5 && r.every((x) => typeof x === 'string' && x.length > 0 && x.length < 100); }

// ---------- save ----------
const DOC_KEY = /^(characters\.v1|account\.v1|achievements\.v1|pets\.v1|cosmetics\.v1|run\.v1\.[\w-]{1,40}|stages-seen\.v1\.[\w-]{1,40})$/;
const LIMITE_SAVE = 5 * 1024 * 1024;
function lerSave(id) {
  const s = q('SELECT rev, doc, updated FROM saves WHERE user_id = ?').get(id);
  return s ? { rev: s.rev, doc: JSON.parse(s.doc), updated: s.updated } : { rev: 0, doc: {}, updated: agora() };
}
const torreDe = (id) => { const v = q('SELECT torre FROM vigia WHERE user_id = ?').get(id); return v ? JSON.parse(v.torre) : {}; };
// cosmeticos marcados como exclusivos no catalogo da loja: so ficam no save de quem comprou ou ganhou
const exclusivos = () => new Set(catalogo().itens.filter((i) => i.exclusivo).flatMap((i) => limparAnexo(i.entrega)?.cosmetics ?? []));
function registrarSuspeitas(id, lista, corrigido) {
  for (const s of lista) {
    const igual = q('SELECT 1 FROM suspeitas WHERE user_id = ? AND tipo = ? AND detalhe = ? AND at > ?').get(id, s.tipo, s.detalhe, agora() - 36e5);
    if (!igual) q('INSERT INTO suspeitas (user_id, at, tipo, detalhe, corrigido) VALUES (?, ?, ?, ?, ?)').run(id, agora(), s.tipo, s.detalhe.slice(0, 500), corrigido ? 1 : 0);
  }
}
function gravarSave(id, rev, doc) {
  q('INSERT INTO saves (user_id, rev, doc, updated) VALUES (?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET rev = excluded.rev, doc = excluded.doc, updated = excluded.updated')
    .run(id, rev, JSON.stringify(doc), agora());
}
function docValido(doc) {
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) return false;
  return Object.entries(doc).every(([k, v]) => DOC_KEY.test(k) && typeof v === 'string');
}
const lerParte = (doc, k, padrao) => { try { return doc[k] ? JSON.parse(doc[k]) : padrao; } catch { return padrao; } };

// aplica um anexo do correio (presente do Admin ou compra da loja) no save
function aplicarAnexo(doc, a) {
  const conta = lerParte(doc, 'account.v1', null) ?? { inventory: [], cards: {}, kafra: 0, materials: {}, unlocks: [] };
  conta.inventory ??= []; conta.cards ??= {}; conta.materials ??= {};
  if (a.kafra) conta.kafra = (conta.kafra ?? 0) + a.kafra;
  for (const [id, n] of Object.entries(a.cards ?? {})) conta.cards[id] = (conta.cards[id] ?? 0) + n;
  for (const [id, n] of Object.entries(a.ores ?? {})) conta.materials[id] = (conta.materials[id] ?? 0) + n;
  if (a.jewels) { conta.jewels ??= {}; for (const [k, n] of Object.entries(a.jewels)) conta.jewels[k] = (conta.jewels[k] ?? 0) + n; }
  for (const g of a.gear ?? [])
    conta.inventory.push({ uid: crypto.randomBytes(5).toString('hex') + agora().toString(36), itemId: g.itemId, cards: [], quality: g.quality ?? 0, affixes: [], ...(g.refine ? { refine: g.refine } : {}) });
  doc['account.v1'] = JSON.stringify(conta);
  if (a.cosmetics?.length) {
    const c = lerParte(doc, 'cosmetics.v1', null) ?? { owned: [], worn: {} };
    c.owned ??= []; c.worn ??= {};
    for (const id of a.cosmetics) if (!c.owned.includes(id)) c.owned.push(id);
    doc['cosmetics.v1'] = JSON.stringify(c);
  }
}
// anexos aceitos (do Admin e do catalogo da loja), so numeros inteiros positivos
function limparAnexo(a) {
  if (!a || typeof a !== 'object') return null;
  const int = (x) => Number.isInteger(x) && x > 0 && x < 1e9;
  const mapa = (m) => Object.fromEntries(Object.entries(m ?? {}).filter(([k, v]) => /^\d+$/.test(k) && int(v)));
  const r = {};
  if (int(a.kafra)) r.kafra = a.kafra;
  const cards = mapa(a.cards); if (Object.keys(cards).length) r.cards = cards;
  const ores = mapa(a.ores); if (Object.keys(ores).length) r.ores = ores;
  const cos = (a.cosmetics ?? []).filter(int); if (cos.length) r.cosmetics = [...new Set(cos)];
  const gear = (a.gear ?? []).filter((g) => g && int(g.itemId)).map((g) => ({ itemId: g.itemId, quality: Math.min(5, Math.max(0, g.quality | 0)), ...(g.refine > 0 ? { refine: Math.min(20, g.refine | 0) } : {}) }));
  if (gear.length) r.gear = gear;
  return Object.keys(r).length ? r : null;
}

// ---------- correio ----------
const texto3 = (t) => (typeof t === 'object' && t ? { es: String(t.es ?? t.pt ?? ''), en: String(t.en ?? t.es ?? t.pt ?? ''), zh: String(t.zh ?? t.en ?? t.es ?? t.pt ?? '') } : { es: String(t ?? ''), en: String(t ?? ''), zh: String(t ?? '') });
function enviarCarta(userId, kind, title, body, attach) {
  const r = q('INSERT INTO mail (user_id, kind, title, body, attach, at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(userId, kind, JSON.stringify(texto3(title)), JSON.stringify(texto3(body)), attach ? JSON.stringify(attach) : null, agora());
  return Number(r.lastInsertRowid);
}
function cartasDe(u) {
  const linhas = q(`SELECT m.*, s.read AS lida, s.claimed AS pega, s.deleted AS apagada FROM mail m
    LEFT JOIN mail_state s ON s.mail_id = m.id AND s.user_id = ?
    WHERE (m.user_id = ? OR (m.user_id IS NULL AND m.at >= ?)) ORDER BY m.at DESC LIMIT 100`).all(u.id, u.id, u.created);
  const mail = linhas.filter((m) => !m.apagada).map((m) => ({
    id: m.id, kind: m.kind, title: JSON.parse(m.title), body: JSON.parse(m.body), at: m.at, read: !!m.lida,
    ...(m.attach ? { attach: JSON.parse(m.attach), claimed: !!m.pega } : {}),
  }));
  return { mail, pending: mail.filter((m) => m.attach && !m.claimed).length };
}
const estado = (mailId, userId) => q('INSERT INTO mail_state (mail_id, user_id) VALUES (?, ?) ON CONFLICT DO NOTHING').run(mailId, userId);

// ---------- ranking da torre (melhor piso de cada personagem) ----------
let cacheRanking = { em: 0, linhas: [] };
function rankingCompleto() {
  if (agora() - cacheRanking.em < 6e4) return cacheRanking.linhas;
  const linhas = [];
  for (const s of q('SELECT s.user_id, s.doc, v.torre FROM saves s JOIN users u ON u.id = s.user_id LEFT JOIN vigia v ON v.user_id = s.user_id WHERE u.banned_until IS NULL').all()) {
    const chars = lerParte(JSON.parse(s.doc), 'characters.v1', []), validado = s.torre ? JSON.parse(s.torre) : {};
    if (!Array.isArray(chars)) continue;
    for (const c of chars) {
      const best = Math.min(c?.endless?.best | 0, validado[c?.id] | 0); // so conta o andar que o tempo jogado permite
      if (best > 0 && !c.dev && typeof c.name === 'string') linhas.push({ user: s.user_id, char: c.id, name: c.name, job: String(c.job ?? ''), score: best, wave: best });
    }
  }
  linhas.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  cacheRanking = { em: agora(), linhas };
  return linhas;
}

// ---------- loja ----------
const ARQ_LOJA = path.join(CFG.dados, 'loja.json');
if (!fs.existsSync(ARQ_LOJA)) fs.copyFileSync(path.join(AQUI, 'loja-exemplo.json'), ARQ_LOJA);
function catalogo() {
  try { const c = JSON.parse(fs.readFileSync(ARQ_LOJA, 'utf8')); return Array.isArray(c.itens) ? c : { moeda: 'brl', itens: [] }; } catch { return { moeda: 'brl', itens: [] }; }
}
function validaCatalogo(c) {
  if (!c || !Array.isArray(c.itens) || typeof c.moeda !== 'string') return 'O catálogo precisa de "moeda" e "itens".';
  const ids = new Set();
  for (const it of c.itens) {
    if (!it || typeof it.id !== 'string' || !/^[\w-]{1,40}$/.test(it.id) || ids.has(it.id)) return `Item com id inválido ou repetido: ${it?.id}`;
    ids.add(it.id);
    if (typeof it.nome !== 'string' || !it.nome) return `Item ${it.id} sem nome.`;
    if (!Number.isInteger(it.preco) || it.preco < 100) return `Item ${it.id}: "preco" é em centavos e precisa ser pelo menos 100.`;
    if (!limparAnexo(it.entrega)) return `Item ${it.id}: "entrega" vazia ou inválida.`;
  }
  return null;
}
async function stripe(caminho, campos) {
  const corpo = new URLSearchParams(campos);
  const r = await fetch(`https://api.stripe.com/v1/${caminho}`, {
    method: 'POST', headers: { authorization: `Bearer ${CFG.stripeChave}`, 'content-type': 'application/x-www-form-urlencoded' }, body: corpo,
  });
  const o = await r.json().catch(() => ({}));
  if (!r.ok) { console.error('stripe:', o?.error?.message ?? r.status); falha(502, 'stripe'); }
  return o;
}
function assinaturaStripeValida(bruto, cabecalho) {
  if (!CFG.stripeWebhook || !cabecalho) return false;
  const partes = Object.fromEntries(String(cabecalho).split(',').map((p) => p.split('=')).filter((p) => p.length === 2).map(([k, v]) => [k, v]));
  const ts = Number(partes.t);
  if (!ts || Math.abs(agora() / 1000 - ts) > 600) return false;
  const esperado = crypto.createHmac('sha256', CFG.stripeWebhook).update(`${partes.t}.${bruto}`).digest('hex');
  const assinaturas = String(cabecalho).split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  return assinaturas.some((s) => s.length === esperado.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(esperado)));
}
function entregarCompra(stripeId) {
  return transacao(() => {
    const p = q('SELECT * FROM purchases WHERE stripe_id = ?').get(stripeId);
    if (!p || p.status === 'paga') return false;
    const item = catalogo().itens.find((i) => i.id === p.item);
    const entrega = limparAnexo(item?.entrega);
    q("UPDATE purchases SET status = 'paga' WHERE id = ?").run(p.id);
    if (entrega)
      enviarCarta(p.user_id, 'gift', { es: `Tu compra: ${p.name}`, en: `Your purchase: ${p.name}`, zh: `你的購買：${p.name}` },
        { es: '¡Gracias por apoyar Rune Survivors! Recoge aquí lo que compraste.', en: 'Thanks for supporting Rune Survivors! Collect your purchase here.', zh: '感謝你支持 Rune Survivors！在這裡領取你購買的物品。' }, entrega);
    return true;
  });
}

// ---------- rotas da API do jogo ----------
const rotas = {
  'POST register': async (req, b) => {
    if (!limitar(`reg:${ipDe(req)}`, 5, 864e5)) falha(429, 'regDay');
    const name = String(b.name ?? '');
    if (!NOME.test(name)) falha(400, 'bad');
    validaSenha(b.password);
    const temRespostas = validaRespostas(b.answers);
    if (q('SELECT 1 FROM users WHERE name = ?').get(name)) falha(409, 'taken');
    const n = agora();
    const u = transacao(() => {
      const r = q('INSERT INTO users (name, pass, answers, recovery, created, last_seen, banned_until) VALUES (?, ?, ?, ?, ?, ?, NULL)')
        .run(name, hashSenha(b.password), temRespostas ? hashSenha(respostasTexto(b.answers)) : null, temRespostas ? 'set' : 'declined', n, n);
      gravarSave(Number(r.lastInsertRowid), 0, {}); // contas novas comecam do zero
      return q('SELECT * FROM users WHERE id = ?').get(Number(r.lastInsertRowid));
    });
    return { ...abrirSessao(u), rev: 0, doc: {} };
  },
  'POST login': async (req, b) => {
    if (!limitar(`login:${ipDe(req)}`, 10, 6e5)) falha(429, 'slow');
    const u = q('SELECT * FROM users WHERE name = ?').get(String(b.name ?? ''));
    if (!u || !confere(String(b.password ?? ''), u.pass)) falha(401, 'wrong');
    checaBan(u);
    return abrirSessao(u);
  },
  'POST logout': async (req) => { const t = String(req.headers['x-session'] ?? ''); if (t) q('DELETE FROM sessions WHERE token = ?').run(t); return { ok: true }; },
  'POST recover/check': async (req, b) => {
    const u = q('SELECT * FROM users WHERE name = ?').get(String(b.name ?? ''));
    if (!u || !u.answers) falha(401, 'wrongAnswers', { left: 0 });
    const semana = agora() - 7 * 864e5;
    const tentativas = q('SELECT at FROM recover_tries WHERE user_id = ? AND at > ? ORDER BY at').all(u.id, semana);
    if (tentativas.length >= 3) falha(429, 'recoverLimit', { until: tentativas[0].at + 7 * 864e5 });
    if (!validaRespostas(b.answers) || !confere(respostasTexto(b.answers), u.answers)) {
      q('INSERT INTO recover_tries (user_id, at) VALUES (?, ?)').run(u.id, agora());
      falha(401, 'wrongAnswers', { left: 2 - tentativas.length });
    }
    const t = token();
    tickets.set(t, { id: u.id, ate: agora() + 6e5 });
    return { ticket: t };
  },
  'POST recover': async (req, b) => {
    const t = tickets.get(String(b.ticket ?? ''));
    tickets.delete(String(b.ticket ?? ''));
    if (!t || t.ate < agora()) falha(400, 'ticket');
    validaSenha(b.password);
    q('UPDATE users SET pass = ? WHERE id = ?').run(hashSenha(b.password), t.id);
    q('DELETE FROM sessions WHERE user_id = ?').run(t.id);
    const u = q('SELECT * FROM users WHERE id = ?').get(t.id);
    checaBan(u);
    return abrirSessao(u);
  },
  'POST questions': async (req, b) => {
    const u = usuarioDaSessao(req);
    if (u.recovery === 'declined') falha(400, 'declined');
    if (!validaRespostas(b.answers)) falha(400, 'bad');
    q("UPDATE users SET answers = ?, recovery = 'set' WHERE id = ?").run(hashSenha(respostasTexto(b.answers)), u.id);
    return { ok: true };
  },
  'POST questions/decline': async (req) => { const u = usuarioDaSessao(req); q("UPDATE users SET recovery = 'declined' WHERE id = ? AND recovery IS NULL").run(u.id); return { ok: true }; },
  'GET save': async (req) => {
    const u = usuarioDaSessao(req), s = lerSave(u.id);
    return { rev: s.rev, doc: s.doc, name: u.name, recovery: u.recovery ?? null, pending: [] };
  },
  'PUT save': async (req, b) => {
    const u = usuarioDaSessao(req);
    return transacao(() => {
      const s = lerSave(u.id);
      if (b.rev !== s.rev) falha(409, 'conflict', { rev: s.rev, doc: s.doc });
      let doc = b.doc;
      if (b.patch && typeof b.patch === 'object') { doc = { ...s.doc }; for (const [k, v] of Object.entries(b.patch)) if (v === null) delete doc[k]; else doc[k] = v; }
      if (!docValido(doc)) falha(400, 'bad');
      if (JSON.stringify(doc).length > LIMITE_SAVE) falha(413, 'tooBig');
      const ganhos = new Set(q('SELECT cosmetic FROM ganhos WHERE user_id = ?').all(u.id).map((g) => g.cosmetic));
      const r = inspecionar(s.doc, doc, { minutos: (agora() - s.updated) / 6e4, exclusivos: exclusivos(), ganhos, torre: torreDe(u.id) });
      gravarSave(u.id, s.rev + 1, r.doc);
      q('INSERT INTO vigia (user_id, torre) VALUES (?, ?) ON CONFLICT(user_id) DO UPDATE SET torre = excluded.torre').run(u.id, JSON.stringify(r.torre));
      if (r.suspeitas.length) registrarSuspeitas(u.id, r.suspeitas, r.corrigido);
      // o que foi corrigido volta para o jogo, que troca o save local por este
      return r.corrigido ? { rev: s.rev + 1, doc: r.doc, pego: true } : { rev: s.rev + 1 };
    });
  },
  'POST enter': async (req) => { usuarioDaSessao(req); return { ok: true }; },
  'GET mail': async (req) => cartasDe(usuarioDaSessao(req)),
  'POST mail/read': async (req) => {
    const u = usuarioDaSessao(req);
    for (const m of cartasDe(u).mail) { estado(m.id, u.id); q('UPDATE mail_state SET read = 1 WHERE mail_id = ? AND user_id = ?').run(m.id, u.id); }
    return { ok: true };
  },
  'POST mail/delete': async (req, b) => {
    const u = usuarioDaSessao(req), m = cartasDe(u).mail.find((x) => x.id === b.id);
    if (!m) falha(404, 'missing');
    if (m.attach && !m.claimed) falha(400, 'bad'); // primeiro recolhe o anexo
    estado(m.id, u.id); q('UPDATE mail_state SET deleted = 1 WHERE mail_id = ? AND user_id = ?').run(m.id, u.id);
    return { ok: true };
  },
  'POST op': async (req, b) => {
    const u = usuarioDaSessao(req);
    if (b.op !== 'mail') falha(400, 'bad'); // o resto (joias, gacha...) roda no proprio jogo
    return transacao(() => {
      const m = cartasDe(u).mail.find((x) => x.id === b.id);
      if (!m || !m.attach || m.claimed) falha(400, 'missing');
      const s = lerSave(u.id);
      aplicarAnexo(s.doc, m.attach);
      for (const id of m.attach.cosmetics ?? []) q('INSERT INTO ganhos (user_id, cosmetic) VALUES (?, ?) ON CONFLICT DO NOTHING').run(u.id, id);
      gravarSave(u.id, s.rev + 1, s.doc);
      estado(m.id, u.id); q('UPDATE mail_state SET claimed = 1, read = 1 WHERE mail_id = ? AND user_id = ?').run(m.id, u.id);
      return { rev: s.rev + 1, doc: s.doc };
    });
  },
  'GET ladder': async (req, b, url) => {
    const u = usuarioDaSessao(req, false), job = url.searchParams.get('job') ?? 'all';
    const todas = rankingCompleto().filter((l) => job === 'all' || l.job === job).map((l, i) => ({ ...l, rank: i + 1 }));
    const linha = ({ user, char, ...l }) => ({ ...l, mine: !!u && user === u.id });
    return { season: 'all', rows: todas.slice(0, 100).map(linha), me: u ? todas.filter((l) => l.user === u.id).map(linha) : [] };
  },
  // o jogo chama estas, mas nesta versao nao precisam fazer nada
  'POST visit': async () => ({ ok: true }), 'POST crash': async () => ({ ok: true }), 'POST env': async () => ({ ok: true }),
  'POST name': async () => ({ ok: true }), 'POST guest-name': async () => ({ ok: true }), 'POST guest-names': async () => ({ ok: true }),
  // loja
  'GET shop': async () => {
    const c = catalogo();
    return { ativa: !!CFG.stripeChave, moeda: c.moeda, itens: c.itens.map(({ id, nome, descricao, preco, imagem }) => ({ id, nome, descricao: descricao ?? '', preco, imagem: imagem ?? '' })) };
  },
  'POST shop/checkout': async (req, b) => {
    const u = usuarioDaSessao(req);
    if (!CFG.stripeChave) falha(503, 'shopOff');
    if (!limitar(`buy:${u.id}`, 10, 6e5)) falha(429, 'slow');
    const c = catalogo(), it = c.itens.find((i) => i.id === b.item);
    if (!it) falha(404, 'missing');
    const base = CFG.site || `https://${req.headers.host}`;
    const sessao = await stripe('checkout/sessions', {
      mode: 'payment',
      'line_items[0][quantity]': '1',
      'line_items[0][price_data][currency]': c.moeda,
      'line_items[0][price_data][unit_amount]': String(it.preco),
      'line_items[0][price_data][product_data][name]': it.nome,
      ...(it.descricao ? { 'line_items[0][price_data][product_data][description]': it.descricao } : {}),
      client_reference_id: String(u.id),
      'metadata[user]': String(u.id), 'metadata[item]': it.id, 'metadata[conta]': u.name,
      success_url: `${base}/loja?ok=1`, cancel_url: `${base}/loja?cancelado=1`,
    });
    q("INSERT INTO purchases (user_id, item, name, amount, currency, stripe_id, status, at) VALUES (?, ?, ?, ?, ?, ?, 'aberta', ?)")
      .run(u.id, it.id, it.nome, it.preco, c.moeda, sessao.id, agora());
    return { url: sessao.url };
  },
  'GET shop/purchases': async (req) => {
    const u = usuarioDaSessao(req);
    return { compras: q("SELECT name, amount, currency, status, at FROM purchases WHERE user_id = ? AND status != 'aberta' ORDER BY at DESC LIMIT 50").all(u.id) };
  },
};
const tickets = new Map();

// ---------- painel Admin (/admin, protegido por senha) ----------
function adminOk(req) {
  if (!CFG.adminSenha) return false;
  const h = String(req.headers.authorization ?? '');
  if (!h.startsWith('Basic ')) return false;
  const [, senha = ''] = Buffer.from(h.slice(6), 'base64').toString('utf8').split(/:(.*)/s);
  const a = crypto.createHash('sha256').update(senha).digest(), b = crypto.createHash('sha256').update(CFG.adminSenha).digest();
  return crypto.timingSafeEqual(a, b);
}
function resumoPersonagens(doc) {
  const chars = lerParte(doc, 'characters.v1', []);
  const conta = lerParte(doc, 'account.v1', {});
  return {
    personagens: Array.isArray(chars) ? chars.map((c) => ({ nome: c.name, classe: c.job, nivel: c.level ?? null, torre: c?.endless?.best ?? 0 })) : [],
    kafra: conta?.kafra ?? 0, itens: conta?.inventory?.length ?? 0,
  };
}
const rotasAdmin = {
  'GET resumo': async () => {
    const t = agora();
    return {
      contas: q('SELECT COUNT(*) n FROM users').get().n,
      online: q('SELECT COUNT(DISTINCT user_id) n FROM sessions WHERE last > ?').get(t - 5 * 6e4).n,
      hoje: q('SELECT COUNT(DISTINCT user_id) n FROM sessions WHERE last > ?').get(t - 864e5).n,
      novasHoje: q('SELECT COUNT(*) n FROM users WHERE created > ?').get(t - 864e5).n,
      suspeitos: q('SELECT COUNT(DISTINCT user_id) n FROM suspeitas WHERE visto = 0').get().n,
      vendas: q("SELECT currency moeda, COUNT(*) n, SUM(amount) total FROM purchases WHERE status = 'paga' GROUP BY currency").all(),
      lojaAtiva: !!CFG.stripeChave, webhook: !!CFG.stripeWebhook,
    };
  },
  'GET contas': async (req, b, url) => {
    const busca = `%${url.searchParams.get('q') ?? ''}%`;
    return { contas: q('SELECT id, name, created, last_seen, banned_until, ban_reason FROM users WHERE name LIKE ? ORDER BY last_seen DESC LIMIT 100').all(busca) };
  },
  'GET conta': async (req, b, url) => {
    const u = q('SELECT id, name, created, last_seen, banned_until, ban_reason, recovery FROM users WHERE id = ?').get(Number(url.searchParams.get('id')));
    if (!u) falha(404, 'missing');
    const s = lerSave(u.id);
    const suspeitas = q('SELECT at, tipo, detalhe, corrigido, visto FROM suspeitas WHERE user_id = ? ORDER BY at DESC LIMIT 100').all(u.id);
    return { conta: u, rev: s.rev, suspeitas, ...resumoPersonagens(s.doc), compras: q('SELECT name, amount, currency, status, at FROM purchases WHERE user_id = ? ORDER BY at DESC').all(u.id) };
  },
  'POST banir': async (req, b) => {
    const dias = Number(b.dias);
    const ate = b.dias === null || b.dias === 0 || !Number.isFinite(dias) ? 0 : agora() + dias * 864e5;
    q('UPDATE users SET banned_until = ?, ban_reason = ? WHERE id = ?').run(ate, String(b.motivo ?? ''), Number(b.id));
    q('DELETE FROM sessions WHERE user_id = ?').run(Number(b.id));
    cacheRanking.em = 0;
    return { ok: true };
  },
  'POST desbanir': async (req, b) => { q('UPDATE users SET banned_until = NULL, ban_reason = NULL WHERE id = ?').run(Number(b.id)); cacheRanking.em = 0; return { ok: true }; },
  'POST senha': async (req, b) => {
    validaSenha(b.senha);
    q('UPDATE users SET pass = ? WHERE id = ?').run(hashSenha(b.senha), Number(b.id));
    q('DELETE FROM sessions WHERE user_id = ?').run(Number(b.id));
    return { ok: true };
  },
  'POST carta': async (req, b) => {
    const para = b.para === null || b.para === 'todos' ? null : Number(b.para);
    if (para !== null && !q('SELECT 1 FROM users WHERE id = ?').get(para)) falha(404, 'missing');
    if (!String(b.titulo ?? '').trim()) falha(400, 'bad');
    const anexo = b.anexo ? limparAnexo(b.anexo) : null;
    if (b.anexo && !anexo) falha(400, 'bad');
    return { id: enviarCarta(para, anexo ? 'gift' : 'notice', b.titulo, b.texto ?? '', anexo) };
  },
  'GET cartas': async () => ({ cartas: q('SELECT m.id, m.user_id, u.name, m.kind, m.title, m.attach, m.at FROM mail m LEFT JOIN users u ON u.id = m.user_id ORDER BY m.at DESC LIMIT 50').all() }),
  'GET suspeitos': async () => ({
    contas: q(`SELECT u.id, u.name, u.banned_until, COUNT(*) n, MAX(s.at) ultima, GROUP_CONCAT(DISTINCT s.tipo) tipos
      FROM suspeitas s JOIN users u ON u.id = s.user_id WHERE s.visto = 0 GROUP BY u.id ORDER BY n DESC, ultima DESC LIMIT 200`).all(),
  }),
  'POST suspeitos/visto': async (req, b) => { q('UPDATE suspeitas SET visto = 1 WHERE user_id = ?').run(Number(b.id)); return { ok: true }; },
  'GET loja': async () => ({ catalogo: catalogo() }),
  'PUT loja': async (req, b) => {
    const erro = validaCatalogo(b);
    if (erro) falha(400, 'bad', { mensagem: erro });
    fs.writeFileSync(ARQ_LOJA, JSON.stringify(b, null, 2));
    return { ok: true };
  },
  'GET compras': async () => ({ compras: q("SELECT p.*, u.name conta FROM purchases p LEFT JOIN users u ON u.id = p.user_id WHERE p.status != 'aberta' ORDER BY p.at DESC LIMIT 200").all() }),
};

// ---------- arquivos ----------
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg',
  '.wav': 'audio/wav', '.mp4': 'video/mp4', '.webm': 'video/webm', '.txt': 'text/plain; charset=utf-8', '.wasm': 'application/wasm', '.bin': 'application/octet-stream',
};
function servirArquivo(req, res, arquivo) {
  let st;
  try { st = fs.statSync(arquivo); } catch { st = null; }
  if (!st || !st.isFile()) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('404'); }
  const ext = path.extname(arquivo).toLowerCase();
  const cab = {
    'content-type': MIME[ext] ?? 'application/octet-stream', 'accept-ranges': 'bytes', 'x-content-type-options': 'nosniff',
    // codigo e paginas: o navegador sempre pergunta se mudou (atualizacao chega na hora); imagens e sons: 1 dia
    'cache-control': ['.html', '.json', '.js', '.mjs', '.css'].includes(ext) ? 'no-cache' : 'public, max-age=86400',
    'last-modified': st.mtime.toUTCString(),
  };
  const desde = Date.parse(String(req.headers['if-modified-since'] ?? ''));
  if (desde && Math.floor(st.mtimeMs / 1000) <= Math.floor(desde / 1000)) { res.writeHead(304, cab); return res.end(); }
  const faixa = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range ?? ''));
  if (faixa && (faixa[1] || faixa[2])) {
    const ini = faixa[1] ? Number(faixa[1]) : Math.max(0, st.size - Number(faixa[2]));
    const fim = faixa[1] && faixa[2] ? Math.min(Number(faixa[2]), st.size - 1) : st.size - 1;
    if (ini > fim || ini >= st.size) { res.writeHead(416, { 'content-range': `bytes */${st.size}` }); return res.end(); }
    res.writeHead(206, { ...cab, 'content-range': `bytes ${ini}-${fim}/${st.size}`, 'content-length': fim - ini + 1 });
    return req.method === 'HEAD' ? res.end() : fs.createReadStream(arquivo, { start: ini, end: fim }).pipe(res);
  }
  res.writeHead(200, { ...cab, 'content-length': st.size });
  return req.method === 'HEAD' ? res.end() : fs.createReadStream(arquivo).pipe(res);
}
function dentro(base, rel) {
  const a = path.resolve(base, '.' + rel);
  return a === base || a.startsWith(base + path.sep) ? a : null;
}

// ---------- servidor ----------
async function atender(req, res) {
  const url = new URL(req.url, 'http://x');
  let p;
  try { p = decodeURIComponent(url.pathname); } catch { res.writeHead(400); return res.end(); }
  try {
    if (p.startsWith('/api/')) {
      const f = rotas[`${req.method} ${p.slice(5)}`];
      if (!f) falha(404, 'missing');
      const corpo = req.method === 'GET' ? {} : await lerJson(req);
      return json(res, 200, await f(req, corpo, url));
    }
    if (p === '/stripe/webhook' && req.method === 'POST') {
      const bruto = (await lerCorpo(req, 1024 * 1024)).toString('utf8');
      if (!assinaturaStripeValida(bruto, req.headers['stripe-signature'])) return json(res, 400, { error: 'assinatura' });
      const ev = JSON.parse(bruto);
      if ((ev.type === 'checkout.session.completed' || ev.type === 'checkout.session.async_payment_succeeded') && ev.data?.object?.payment_status === 'paid')
        entregarCompra(ev.data.object.id);
      if (ev.type === 'checkout.session.expired') q("UPDATE purchases SET status = 'expirada' WHERE stripe_id = ? AND status = 'aberta'").run(ev.data?.object?.id ?? '');
      return json(res, 200, { ok: true });
    }
    // as paginas usam caminhos relativos (api/..., admin/api/...): sem barra no fim
    if (p === '/loja/' || p === '/admin/') { res.writeHead(301, { location: p.slice(0, -1) + url.search }); return res.end(); }
    if (p === '/loja') return servirArquivo(req, res, path.join(AQUI, 'paginas', 'loja.html'));
    if (p === '/admin' || p.startsWith('/admin/api/')) {
      if (!adminOk(req)) {
        res.writeHead(CFG.adminSenha ? 401 : 404, CFG.adminSenha ? { 'www-authenticate': 'Basic realm="Rune Survivors Admin", charset="UTF-8"' } : {});
        return res.end(CFG.adminSenha ? 'Senha do Admin' : '404');
      }
      if (!p.startsWith('/admin/api/')) return servirArquivo(req, res, path.join(AQUI, 'paginas', 'admin.html'));
      const f = rotasAdmin[`${req.method} ${p.slice(11)}`];
      if (!f) falha(404, 'missing');
      const corpo = req.method === 'GET' ? {} : await lerJson(req);
      return json(res, 200, await f(req, corpo, url));
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
    const arq = dentro(CFG.jogo, p.endsWith('/') ? p + 'index.html' : p);
    if (!arq) { res.writeHead(400); return res.end(); }
    return servirArquivo(req, res, arq);
  } catch (e) {
    if (e instanceof Erro) return json(res, e.status, { error: e.code, ...e.extra });
    console.error(new Date().toISOString(), req.method, p, e);
    return json(res, 500, { error: 'server' });
  }
}

export { atender, db, CFG, aplicarAnexo, limparAnexo, assinaturaStripeValida, entregarCompra, enviarCarta };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!fs.existsSync(path.join(CFG.jogo, 'index.html'))) console.warn(`aviso: não achei o jogo em ${CFG.jogo} (rode npm run build ou ajuste PASTA_JOGO)`);
  if (!CFG.adminSenha) console.warn('aviso: ADMIN_SENHA vazia, o painel /admin fica desligado');
  if (!CFG.stripeChave) console.warn('aviso: STRIPE_CHAVE_SECRETA vazia, a loja fica desligada');
  http.createServer(atender).listen(CFG.porta, CFG.host, () => console.log(`Rune Survivors: http://${CFG.host}:${CFG.porta}/  (jogo: ${CFG.jogo})`));
}
