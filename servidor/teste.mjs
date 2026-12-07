// Teste rapido do servidor (sem Stripe de verdade): node servidor/teste.mjs
// Com --worker, roda o mesmo teste no worker do Cloudflare (empacotado com o esbuild), com um D1 de mentira por cima do SQLite.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rs-teste-'));
Object.assign(process.env, { PASTA_DADOS: tmp, ADMIN_SENHA: 'admin-teste-123', STRIPE_SEGREDO_WEBHOOK: 'whsec_teste', PASTA_JOGO: tmp });
const { atender, db } = process.argv.includes('--worker') ? await workerDeTeste() : await import('./servidor.mjs');
const srv = http.createServer(atender).listen(0, '127.0.0.1');

async function workerDeTeste() {
  const { DatabaseSync } = await import('node:sqlite');
  const { Readable } = await import('node:stream');
  const esbuild = await import(process.env.ESBUILD ?? 'esbuild');
  const saida = path.join(tmp, '_worker.mjs');
  await esbuild.build({ entryPoints: [new URL('./worker.mjs', import.meta.url).pathname], bundle: true, format: 'esm', outfile: saida, loader: { '.html': 'text' }, logLevel: 'error' });
  const { default: worker } = await import(saida);
  const banco = new DatabaseSync(path.join(tmp, 'd1.db'));
  banco.exec(fs.readFileSync(new URL('./esquema.sql', import.meta.url), 'utf8'));
  // o mesmo jeito de usar do D1: prepare().bind().first()/all()/run() e batch()
  const stmt = (sql, p = []) => ({
    bind: (...q) => stmt(sql, q),
    first: async () => banco.prepare(sql).get(...p) ?? null,
    all: async () => ({ results: banco.prepare(sql).all(...p) }),
    run: async () => { const r = banco.prepare(sql).run(...p); return { meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } }; },
    _rodar: () => banco.prepare(sql).run(...p),
  });
  const D1 = { prepare: (sql) => stmt(sql), batch: async (l) => { banco.exec('BEGIN'); try { const r = l.map((s) => s._rodar()); banco.exec('COMMIT'); return r; } catch (e) { banco.exec('ROLLBACK'); throw e; } } };
  const env = { DB: D1, ADMIN_SENHA: process.env.ADMIN_SENHA, STRIPE_SEGREDO_WEBHOOK: process.env.STRIPE_SEGREDO_WEBHOOK, ASSETS: { fetch: async () => new Response('arquivo', { status: 200 }) } };
  const atender = async (req, res) => {
    const corpo = req.method === 'GET' || req.method === 'HEAD' ? undefined : Readable.toWeb(req);
    const r = await worker.fetch(new Request(`http://${req.headers.host}${req.url}`, { method: req.method, headers: req.headers, body: corpo, duplex: 'half' }), env);
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(Buffer.from(await r.arrayBuffer()));
  };
  return { atender, db: banco };
}
await new Promise((r) => srv.once('listening', r));
const base = `http://127.0.0.1:${srv.address().port}`;
const adminAuth = 'Basic ' + Buffer.from('admin:admin-teste-123').toString('base64');

async function api(metodo, caminho, corpo, h = {}) {
  const r = await fetch(base + caminho, { method: metodo, headers: { ...(corpo ? { 'content-type': 'application/json' } : {}), ...h }, body: corpo ? JSON.stringify(corpo) : undefined });
  return { status: r.status, body: await r.json().catch(() => ({})) };
}
const comSessao = (t) => ({ 'x-session': t });

// cadastro e login
let r = await api('POST', '/api/register', { name: 'Heroi_1', password: 'senha-forte', answers: ['a', 'b', 'c', 'd', 'e'] });
assert.equal(r.status, 200); assert.deepEqual(r.body.doc, {}); assert.equal(r.body.rev, 0); assert.equal(r.body.recovery, 'set');
const t1 = r.body.token, id1 = r.body.id;
assert.equal((await api('POST', '/api/register', { name: 'heroi_1', password: 'outra-senha' })).body.error, 'taken');
assert.equal((await api('POST', '/api/register', { name: 'x', password: 'senha-forte' })).body.error, 'bad');
assert.equal((await api('POST', '/api/login', { name: 'Heroi_1', password: 'errada!!' })).body.error, 'wrong');
r = await api('POST', '/api/login', { name: 'heroi_1', password: 'senha-forte' });
assert.equal(r.status, 200); assert.equal(r.body.name, 'Heroi_1');

// save: envia, conflito de versao, limite de chaves
const chars = JSON.stringify([{ id: 'c1', name: 'Aria', job: 'knight', level: 70, look: {}, endless: { best: 23 } }]);
r = await api('PUT', '/api/save', { rev: 0, doc: { 'characters.v1': chars, 'account.v1': JSON.stringify({ inventory: [], cards: {}, kafra: 10, materials: {}, unlocks: [] }) } }, comSessao(t1));
assert.equal(r.status, 200); assert.equal(r.body.rev, 1);
// conta nova comeca com 0 Kafra: os 10 do save nao tem de onde ter vindo e voltam a 0
assert.equal(JSON.parse(r.body.doc['account.v1']).kafra, 0);
r = await api('PUT', '/api/save', { rev: 0, doc: {} }, comSessao(t1));
assert.equal(r.status, 409); assert.equal(r.body.rev, 1); assert.ok(r.body.doc['characters.v1']);
assert.equal((await api('PUT', '/api/save', { rev: 1, doc: { 'hack': 'x' } }, comSessao(t1))).body.error, 'bad');
r = await api('GET', '/api/save', null, comSessao(t1));
assert.equal(r.body.rev, 1); assert.equal(r.body.name, 'Heroi_1');
assert.equal((await api('GET', '/api/save')).status, 401);

// correio: carta para todos com anexo, recolher aplica no save
assert.equal((await api('POST', '/admin/api/carta', { para: 'todos', titulo: 'Oi' })).status, 401);
r = await api('POST', '/admin/api/carta', { para: 'todos', titulo: 'Presente', texto: 'Para todos', anexo: { kafra: 100, cosmetics: [5451], cards: { 4001: 2 } } }, { authorization: adminAuth });
assert.equal(r.status, 200);
r = await api('GET', '/api/mail', null, comSessao(t1));
assert.equal(r.body.pending, 1); const carta = r.body.mail[0]; assert.equal(carta.title.es, 'Presente');
assert.equal((await api('POST', '/api/mail/delete', { id: carta.id }, comSessao(t1))).status, 400); // ainda tem anexo
r = await api('POST', '/api/op', { op: 'mail', id: carta.id }, comSessao(t1));
assert.equal(r.status, 200); assert.equal(r.body.rev, 2);
const conta = JSON.parse(r.body.doc['account.v1']);
assert.equal(conta.kafra, 100); assert.equal(conta.cards['4001'], 2);
assert.deepEqual(JSON.parse(r.body.doc['cosmetics.v1']).owned, [5451]);
assert.equal((await api('POST', '/api/op', { op: 'mail', id: carta.id }, comSessao(t1))).status, 400); // nao recolhe duas vezes
assert.equal((await api('POST', '/api/mail/delete', { id: carta.id }, comSessao(t1))).status, 200);
assert.equal((await api('GET', '/api/mail', null, comSessao(t1))).body.mail.length, 0);

// ranking da torre
await api('POST', '/api/register', { name: 'Outro', password: 'senha-forte', declined: true }).then(async (o) => {
  await api('PUT', '/api/save', { rev: 0, doc: { 'characters.v1': JSON.stringify([{ id: 'c9', name: 'Bob', job: 'wizard', look: {}, endless: { best: 40 } }]) } }, comSessao(o.body.token));
});
db.exec('SELECT 1'); // so para garantir que o banco esta aberto
r = await api('GET', '/api/ladder?season=current&job=all', null, comSessao(t1));
// os dois pularam direto para andares altos sem tempo de jogo: o ranking so conta o andar 1 de cada
assert.equal(r.body.rows.length, 2); assert.ok(r.body.rows.every((l) => l.wave === 1)); assert.equal(r.body.me.length, 1);
assert.equal((await api('GET', '/api/ladder?season=all&job=knight')).body.rows.length, 1);

// recuperar senha pelas respostas
assert.equal((await api('POST', '/api/recover/check', { name: 'Heroi_1', answers: ['x', 'b', 'c', 'd', 'e'] })).body.error, 'wrongAnswers');
r = await api('POST', '/api/recover/check', { name: 'Heroi_1', answers: ['A', 'b', 'c', 'd', 'e '] });
assert.ok(r.body.ticket);
r = await api('POST', '/api/recover', { ticket: r.body.ticket, password: 'nova-senha-1' });
assert.equal(r.status, 200);
assert.equal((await api('GET', '/api/save', null, comSessao(t1))).status, 401); // sessoes antigas caem
const t2 = r.body.token;

// bloqueio
await api('POST', '/admin/api/banir', { id: id1, dias: 3, motivo: 'teste' }, { authorization: adminAuth });
r = await api('POST', '/api/login', { name: 'Heroi_1', password: 'nova-senha-1' });
assert.equal(r.status, 403); assert.equal(r.body.error, 'banned'); assert.ok(r.body.until > Date.now());
await api('POST', '/admin/api/desbanir', { id: id1 }, { authorization: adminAuth });
r = await api('POST', '/api/login', { name: 'Heroi_1', password: 'nova-senha-1' });
assert.equal(r.status, 200); const t3 = r.body.token;

// loja: sem chave do Stripe fica desligada
assert.equal((await api('GET', '/api/shop')).body.ativa, false);
assert.equal((await api('POST', '/api/shop/checkout', { pacote: 'rc-5' }, comSessao(t3))).status, 503);
r = await api('GET', '/api/shop');
assert.equal(r.body.rcPorReal, 1000); assert.equal(r.body.pacotes.find((p) => p.id === 'rc-5').coins, 5000);
// catalogo invalido e recusado (formato antigo, preco abaixo de R$ 1, cosmetico que nao existe)
assert.equal((await api('PUT', '/admin/api/loja', { moeda: 'brl', itens: [{ id: 'x', nome: 'X', preco: 500 }] }, { authorization: adminAuth })).status, 400);
assert.equal((await api('PUT', '/admin/api/loja', { moeda: 'brl', pacotes: [{ id: 'p', nome: 'P', preco: 50 }], visuais: [] }, { authorization: adminAuth })).status, 400);
assert.equal((await api('PUT', '/admin/api/loja', { moeda: 'brl', pacotes: [], visuais: [{ id: 'v', cosmetico: 1, preco: 10 }] }, { authorization: adminAuth })).status, 400);

// webhook do Stripe: assinatura errada e recusada; certa entrega a compra uma vez so
db.prepare("INSERT INTO purchases (user_id, item, name, amount, currency, stripe_id, status, at) VALUES (?, 'rc-5', '5.000 Rune Coins', 490, 'brl', 'cs_teste_1', 'aberta', ?)").run(id1, Date.now());
const ev = JSON.stringify({ type: 'checkout.session.completed', data: { object: { id: 'cs_teste_1', payment_status: 'paid' } } });
const assinar = (corpo, segredo = 'whsec_teste') => { const ts = Math.floor(Date.now() / 1000); return `t=${ts},v1=${crypto.createHmac('sha256', segredo).update(`${ts}.${corpo}`).digest('hex')}`; };
const webhook = (corpo, assinatura) => fetch(base + '/stripe/webhook', { method: 'POST', headers: { 'stripe-signature': assinatura, 'content-type': 'application/json' }, body: corpo });
assert.equal((await webhook(ev, assinar(ev, 'errado'))).status, 400);
assert.equal((await webhook(ev, assinar(ev))).status, 200);
assert.equal((await webhook(ev, assinar(ev))).status, 200); // repetido: nao entrega de novo
// R$ 4,90 = 4.900 Rune Coins, creditadas uma vez so, com aviso no correio
r = await api('GET', '/api/coins', null, comSessao(t3));
assert.equal(r.body.saldo, 4900); assert.equal(r.body.extrato.length, 1);
assert.equal((await api('GET', '/api/mail', null, comSessao(t3))).body.mail.filter((m) => /4\.900 Rune Coins/.test(m.title.es)).length, 1);
assert.equal((await api('GET', '/api/shop/purchases', null, comSessao(t3))).body.compras[0].status, 'paga');
// comprar visual com Rune Coin: sem saldo nao passa; com saldo chega no correio
await api('PUT', '/admin/api/loja', { moeda: 'brl', pacotes: [{ id: 'rc-5', nome: '5.000 RC', preco: 500 }], visuais: [{ id: 'caro', cosmetico: 5370, preco: 999999 }, { id: 'v1', cosmetico: 5370, preco: 1500 }] }, { authorization: adminAuth });
r = await api('POST', '/api/shop/visual', { id: 'caro' }, comSessao(t3));
assert.equal(r.status, 402); assert.equal(r.body.saldo, 4900);
r = await api('POST', '/api/shop/visual', { id: 'v1' }, comSessao(t3));
assert.equal(r.status, 200); assert.equal(r.body.saldo, 3400);
const presente = (await api('GET', '/api/mail', null, comSessao(t3))).body.mail.find((m) => m.attach?.cosmetics?.includes(5370));
assert.ok(presente && !presente.claimed);
// passar Rune Coin para outro jogador
assert.equal((await api('POST', '/api/coins/send', { para: 'Heroi_1', quantia: 10 }, comSessao(t3))).body.error, 'self');
assert.equal((await api('POST', '/api/coins/send', { para: 'ninguem', quantia: 10 }, comSessao(t3))).status, 404);
assert.equal((await api('POST', '/api/coins/send', { para: 'Outro', quantia: 999999 }, comSessao(t3))).status, 402);
r = await api('POST', '/api/coins/send', { para: 'outro', quantia: 400 }, comSessao(t3));
assert.equal(r.status, 200); assert.equal(r.body.saldo, 3000); assert.equal(r.body.para, 'Outro');
const outro = (await api('POST', '/api/login', { name: 'Outro', password: 'senha-forte' })).body;
assert.equal((await api('GET', '/api/coins', null, comSessao(outro.token))).body.saldo, 400);
// Admin da e tira Rune Coin; nao deixa negativo
assert.equal((await api('POST', '/admin/api/coins', { id: outro.id, delta: 100, motivo: 'evento' }, { authorization: adminAuth })).body.saldo, 500);
assert.equal((await api('POST', '/admin/api/coins', { id: outro.id, delta: -9999 }, { authorization: adminAuth })).status, 400);
assert.equal((await api('GET', `/admin/api/conta?id=${outro.id}`, null, { authorization: adminAuth })).body.runeCoins, 500);
assert.equal((await api('GET', '/admin/api/resumo', null, { authorization: adminAuth })).body.runeCoins, 3500);

// vigia: formula de venda igual a do jogo
const { valorVenda, DADOS_JOGO } = await import('./vigia.mjs');
for (const a of DADOS_JOGO.amostras) assert.equal(valorVenda(a.item), a.valor, `venda do item ${a.item.itemId}`);
// venda legitima: some um item, Kafra sobe o valor dele -> aceito
r = await api('GET', '/api/save', null, comSessao(t3));
let rev = r.body.rev, doc = r.body.doc;
const item = DADOS_JOGO.amostras[5].item, valor = DADOS_JOGO.amostras[5].valor;
const acc = (d) => JSON.parse(d['account.v1']);
const comConta = (d, f) => { const a = acc(d); f(a); return { ...d, 'account.v1': JSON.stringify(a) }; };
// o item precisa estar no save do servidor antes (como se viesse de uma partida)
doc = comConta(doc, (a) => a.inventory.push({ uid: 'u-venda', ...item }));
r = await api('PUT', '/api/save', { rev, doc }, comSessao(t3)); rev = r.body.rev;
const k0 = acc(doc).kafra;
doc = comConta(doc, (a) => { a.inventory = a.inventory.filter((i) => i.uid !== 'u-venda'); a.kafra += valor; });
r = await api('PUT', '/api/save', { rev, doc }, comSessao(t3)); rev = r.body.rev;
assert.equal(r.body.doc, undefined); // nada a corrigir
// Kafra inventado: sobe sem vender nada -> volta ao valor anterior
doc = comConta(doc, (a) => { a.kafra += 99999; });
r = await api('PUT', '/api/save', { rev, doc }, comSessao(t3)); rev = r.body.rev;
assert.equal(acc(r.body.doc).kafra, k0 + valor);
doc = r.body.doc;
// nivel acima do maximo e corrigido; cosmetico exclusivo sem compra e retirado
await api('PUT', '/admin/api/loja', { moeda: 'brl', pacotes: [], visuais: [{ id: 'chapeu', cosmetico: 5453, preco: 500, exclusivo: true }] }, { authorization: adminAuth });
doc = { ...doc, 'characters.v1': JSON.stringify([{ id: 'z', name: 'Zed', job: 'knight', level: 500, jobLevel: 90, look: {} }]), 'cosmetics.v1': JSON.stringify({ owned: [5451, 5453], worn: { head_top: 5453 } }) };
r = await api('PUT', '/api/save', { rev, doc }, comSessao(t3)); rev = r.body.rev;
const ch = JSON.parse(r.body.doc['characters.v1'])[0], cs = JSON.parse(r.body.doc['cosmetics.v1']);
assert.equal(ch.level, DADOS_JOGO.nivelMax); assert.equal(ch.jobLevel, DADOS_JOGO.nivelClasseMax);
assert.deepEqual(cs.owned, [5451]); // 5451 veio pelo correio antes; 5453 e da loja e nao foi comprado assert.equal(cs.worn.head_top, undefined);
// quem recebeu o exclusivo pelo correio fica com ele
await api('POST', '/admin/api/carta', { para: id1, titulo: 'Chapéu', anexo: { cosmetics: [5453] } }, { authorization: adminAuth });
const caixa = (await api('GET', '/api/mail', null, comSessao(t3))).body.mail.find((m) => m.attach?.cosmetics);
r = await api('POST', '/api/op', { op: 'mail', id: caixa.id }, comSessao(t3)); rev = r.body.rev;
r = await api('PUT', '/api/save', { rev, doc: r.body.doc }, comSessao(t3));
assert.equal(r.body.doc, undefined); // agora o 5453 e dele
// suspeitas aparecem no painel
r = await api('GET', '/admin/api/suspeitos', null, { authorization: adminAuth });
const sus = r.body.contas.find((c) => c.id === id1);
assert.ok(sus && /kafra/.test(sus.tipos) && /cosmetico/.test(sus.tipos) && /nivel/.test(sus.tipos), JSON.stringify(r.body));
assert.ok((await api('GET', `/admin/api/conta?id=${id1}`, null, { authorization: adminAuth })).body.suspeitas.length >= 3);
await api('POST', '/admin/api/suspeitos/visto', { id: id1 }, { authorization: adminAuth });
assert.equal((await api('GET', '/admin/api/suspeitos', null, { authorization: adminAuth })).body.contas.some((c) => c.id === id1), false);

// conta GM: nome dourado no save e no ranking
assert.equal((await api('GET', '/api/save', null, comSessao(t3))).body.gm, false);
await api('POST', '/admin/api/gm', { id: id1, ligar: true }, { authorization: adminAuth });
assert.equal((await api('GET', '/api/save', null, comSessao(t3))).body.gm, true);
assert.equal((await api('GET', `/admin/api/conta?id=${id1}`, null, { authorization: adminAuth })).body.gm, true);
r = await api('GET', '/api/ladder?season=all&job=all', null, comSessao(t3));
assert.ok(r.body.rows.find((l) => l.mine)?.gm === true && r.body.rows.some((l) => !l.gm));
await api('POST', '/admin/api/gm', { id: id1, ligar: false }, { authorization: adminAuth });
assert.equal((await api('GET', '/api/save', null, comSessao(t3))).body.gm, false);

// painel e arquivos
assert.equal((await fetch(base + '/admin')).status, 401);
assert.equal((await fetch(base + '/admin', { headers: { authorization: adminAuth } })).status, 200);
assert.equal((await fetch(base + '/loja')).status, 200);
if (!process.argv.includes('--worker')) assert.equal((await fetch(base + '/servidor.mjs')).status === 200, false); // fora da pasta do jogo
r = await api('GET', '/admin/api/resumo', null, { authorization: adminAuth });
assert.equal(r.body.contas, 2);

srv.close(); db.close(); fs.rmSync(tmp, { recursive: true, force: true });
console.log(`servidor${process.argv.includes('--worker') ? ' (worker do Cloudflare)' : ''}: todos os testes passaram`);
