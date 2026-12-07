// Teste rapido do servidor (sem Stripe de verdade): node servidor/teste.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rs-teste-'));
Object.assign(process.env, { PASTA_DADOS: tmp, ADMIN_SENHA: 'admin-teste-123', STRIPE_SEGREDO_WEBHOOK: 'whsec_teste', PASTA_JOGO: tmp });
const { atender, db } = await import('./servidor.mjs');
const srv = http.createServer(atender).listen(0, '127.0.0.1');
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
assert.equal(conta.kafra, 110); assert.equal(conta.cards['4001'], 2);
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
assert.equal(r.body.rows[0].name, 'Bob'); assert.equal(r.body.rows[1].name, 'Aria'); assert.equal(r.body.rows[1].mine, true); assert.equal(r.body.me.length, 1);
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
assert.equal((await api('POST', '/api/shop/checkout', { item: 'kafra-500' }, comSessao(t3))).status, 503);
// catalogo invalido e recusado
assert.equal((await api('PUT', '/admin/api/loja', { moeda: 'brl', itens: [{ id: 'x', nome: 'X', preco: 5, entrega: { kafra: 1 } }] }, { authorization: adminAuth })).status, 400);

// webhook do Stripe: assinatura errada e recusada; certa entrega a compra uma vez so
db.prepare("INSERT INTO purchases (user_id, item, name, amount, currency, stripe_id, status, at) VALUES (?, 'kafra-500', '500 Puntos Kafra', 490, 'brl', 'cs_teste_1', 'aberta', ?)").run(id1, Date.now());
const ev = JSON.stringify({ type: 'checkout.session.completed', data: { object: { id: 'cs_teste_1', payment_status: 'paid' } } });
const assinar = (corpo, segredo = 'whsec_teste') => { const ts = Math.floor(Date.now() / 1000); return `t=${ts},v1=${crypto.createHmac('sha256', segredo).update(`${ts}.${corpo}`).digest('hex')}`; };
const webhook = (corpo, assinatura) => fetch(base + '/stripe/webhook', { method: 'POST', headers: { 'stripe-signature': assinatura, 'content-type': 'application/json' }, body: corpo });
assert.equal((await webhook(ev, assinar(ev, 'errado'))).status, 400);
assert.equal((await webhook(ev, assinar(ev))).status, 200);
assert.equal((await webhook(ev, assinar(ev))).status, 200); // repetido: nao entrega de novo
r = await api('GET', '/api/mail', null, comSessao(t3));
assert.equal(r.body.mail.filter((m) => m.kind === 'gift' && m.attach?.kafra === 500).length, 1);
assert.equal((await api('GET', '/api/shop/purchases', null, comSessao(t3))).body.compras[0].status, 'paga');

// painel e arquivos
assert.equal((await fetch(base + '/admin')).status, 401);
assert.equal((await fetch(base + '/admin', { headers: { authorization: adminAuth } })).status, 200);
assert.equal((await fetch(base + '/loja')).status, 200);
assert.equal((await fetch(base + '/../servidor.mjs')).status === 200, false);
r = await api('GET', '/admin/api/resumo', null, { authorization: adminAuth });
assert.equal(r.body.contas, 2);

srv.close(); db.close(); fs.rmSync(tmp, { recursive: true, force: true });
console.log('servidor: todos os testes passaram');
