// Testes do mundo ao vivo (praca, amigos, grupo, partida em grupo, comercio) com conexoes de mentira.
// Rodar: node servidor/teste-mundo.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { criarMundo } from './mundo.mjs';

const sql = new DatabaseSync(':memory:');
sql.exec(readFileSync(new URL('./esquema.sql', import.meta.url), 'utf8'));
const db = {
  get: async (q, ...p) => sql.prepare(q).get(...p),
  all: async (q, ...p) => sql.prepare(q).all(...p),
  run: async (q, ...p) => { const r = sql.prepare(q).run(...p); return { changes: Number(r.changes), lastId: Number(r.lastInsertRowid) }; },
  batch: async (l) => { sql.exec('BEGIN'); try { for (const [q, p = []] of l) sql.prepare(q).run(...p); sql.exec('COMMIT'); } catch (e) { sql.exec('ROLLBACK'); throw e; } },
};
const velho = Date.now() - 10 * 864e5;
function conta(nome, criada = velho) {
  const id = Number(sql.prepare("INSERT INTO users (name, pass, created, last_seen) VALUES (?, 'x', ?, ?)").run(nome, criada, criada).lastInsertRowid);
  sql.prepare('INSERT INTO sessions (token, user_id, created, last) VALUES (?, ?, ?, ?)').run('tk' + nome, id, Date.now(), Date.now());
  return id;
}
const timers = [];
const mundo = criarMundo({ db, relogio: { setTimeout: (f) => (timers.push(f), timers.length), clearTimeout: () => {} } });
const url = (p = '/ws') => new URL('https://x' + p + '?l=1');
function conectar(nome, extra = {}, caminho = '/ws') {
  const c = { msgs: [], fechou: null, send(t) { this.msgs.push(JSON.parse(t)); }, close(code) { this.fechou = code; mundo.fechar(this); } };
  mundo.abrir(c);
  c.manda = (o) => mundo.mensagem(c, JSON.stringify(o), url(caminho));
  c.ultimo = (t) => [...c.msgs].reverse().find((m) => m.t === t);
  c.todos = (t) => c.msgs.filter((m) => m.t === t);
  c.ola = () => c.manda({ t: 'hello', name: nome, look: { job: 'novice', gender: 'm' }, x: 10, y: 20, f: 0, token: 'tk' + nome, key: 'aba-' + nome, ...extra });
  return c;
}

const ida = conta('Ana'), idb = conta('Beto'), idc = conta('Caio', Date.now());
sql.prepare('INSERT INTO users (name, pass, created, last_seen) VALUES (?, ?, ?, ?)').run('Banido', 'x', velho, velho);

// --- praca: ver os outros, andar, chat, susurro, canais
const a = conectar('Ana'); await a.ola();
assert.equal(a.ultimo('welcome').channel, 1);
assert.deepEqual(a.ultimo('welcome').players, []);
const b = conectar('Beto'); await b.ola();
assert.equal(b.ultimo('welcome').players[0].name, 'Ana');
assert.equal(a.ultimo('join').p.name, 'Beto');
await a.manda({ t: 'move', x: 50, y: 60, f: 3 });
assert.deepEqual(b.ultimo('moves').m, [[a.ultimo('welcome').id, 50, 60, 3]]);
await a.manda({ t: 'chat', ch: 'local', text: 'oi' });
assert.equal(b.ultimo('chat').text, 'oi'); assert.equal(a.ultimo('chat').name, 'Ana');
await a.manda({ t: 'chat', ch: 'local', text: 'oi' });
assert.equal(a.ultimo('chatErr').e, 'repeat');
await b.manda({ t: 'whisper', to: 'ana', text: 'psiu' });
assert.equal(a.ultimo('whisper').text, 'psiu'); assert.equal(b.ultimo('whisper').out, true);
await b.manda({ t: 'whisper', to: 'ninguem', text: 'psiu2' });
assert.equal(b.ultimo('whisperErr').name, 'ninguem');
await a.manda({ t: 'emote', e: 5 });
assert.equal(b.ultimo('emote').e, 5);
await b.manda({ t: 'channels' });
assert.deepEqual(b.ultimo('channels').c[0], [1, 2]);
await b.manda({ t: 'hop', n: 2 });
assert.equal(b.ultimo('welcome').channel, 2);
assert.equal(a.ultimo('leave').id, b.ultimo('welcome').id);
await a.manda({ t: 'move', x: 1, y: 1, f: 0 });
assert.equal(b.todos('moves').length, 1); // canal diferente nao recebe
assert.deepEqual(mundo.lobbies(), [{ id: 1, up: true, state: 'normal' }]);

// --- amigos
await a.manda({ t: 'friendAdd', name: 'beto' });
assert.equal(b.ultimo('friendAsk').name, 'Ana');
await b.manda({ t: 'friendReply', name: 'Ana', ok: true });
assert.equal(a.ultimo('friends').list[0].name, 'Beto'); assert.equal(a.ultimo('friends').list[0].on, 2);
assert.equal(b.ultimo('friends').list[0].name, 'Ana');
await a.manda({ t: 'friendAdd', name: 'Fantasma' });
assert.equal(a.ultimo('friendNote').what, 'notFound');

// --- grupo: convidar, aceitar, sair juntos
await b.manda({ t: 'hop', n: 1 });
await a.manda({ t: 'partyInvite', id: b.ultimo('welcome').id });
assert.equal(b.ultimo('partyAsk').name, 'Ana');
await b.manda({ t: 'partyReply', ok: true });
const vista = a.ultimo('party').p;
assert.equal(vista.leader, ida); assert.equal(vista.members.length, 2); assert.equal(b.ultimo('party').p.me, idb);
await a.manda({ t: 'partyGo', trip: { stage: 'prontera', diff: {} } });
assert.deepEqual(b.ultimo('partyCheck').ready, [ida]);
await b.manda({ t: 'partyReady', ok: true });
assert.equal(a.ultimo('partyStart').trip.stage, 'prontera');
await a.manda({ t: 'chat', ch: 'party', text: 'bora' });
assert.equal(b.ultimo('chat').ch, 'party');

// --- sala da partida em grupo: quem chega primeiro e o host; os dados sao repassados
const ra = conectar('Ana', { run: true }, '/ws-run'); await ra.ola();
assert.deepEqual(ra.ultimo('runWelcome'), { t: 'runWelcome', me: ida, host: ida, mates: [] });
const rb = conectar('Beto', { run: true }, '/ws-run'); await rb.ola();
assert.equal(rb.ultimo('runWelcome').host, ida); assert.equal(rb.ultimo('runWelcome').mates[0].name, 'Ana');
assert.equal(ra.ultimo('runJoin').m.mid, idb);
await ra.manda({ t: 'run', d: { k: 'go', secs: 3 } });
assert.deepEqual(rb.ultimo('run'), { t: 'run', from: ida, d: { k: 'go', secs: 3 } });
assert.equal(ra.todos('run').length, 0);
assert.equal(a.ultimo('party').p.members.every((m) => m.inRun), true);
ra.close(1000);
assert.equal(rb.ultimo('runLeave').mid, ida); assert.equal(rb.ultimo('runHost').mid, idb);
rb.close(1000);
// sem grupo nao entra na sala
const rc = conectar('Caio', { run: true }, '/ws-run'); await rc.ola();
assert.equal(rc.fechou, 4000);

// --- comercio: troca equilibrada move os itens dos dois saves de uma vez
const save = (id, conta) => sql.prepare('INSERT INTO saves (user_id, rev, doc, updated) VALUES (?, 1, ?, ?)').run(id, JSON.stringify({ 'account.v1': JSON.stringify(conta), 'characters.v1': '[]' }), Date.now());
save(ida, { inventory: [{ uid: 'espadaA', itemId: 1101, quality: 0, cards: [] }], cards: {}, materials: { 7001: 3 }, kafra: 1000 });
save(idb, { inventory: [], cards: {}, materials: {}, kafra: 5000 });
await a.manda({ t: 'tradeReq', id: b.ultimo('welcome').id });
assert.equal(b.ultimo('tradeAsk').name, 'Ana');
await b.manda({ t: 'tradeReply', id: a.ultimo('welcome').id, ok: true });
assert.equal(a.ultimo('tradeOpen').name, 'Beto');
await a.manda({ t: 'tradeOffer', o: { gear: [{ uid: 'espadaA', itemId: 1101 }], cards: [], ores: [[7001, 2]], kafra: 0 } });
assert.equal(b.ultimo('tradeOffer').o.gear[0].uid, 'espadaA');
const valorA = a.ultimo('tradeState').mv;
await b.manda({ t: 'tradeOffer', o: { gear: [], cards: [], ores: [], kafra: valorA } });
for (const x of [a, b]) await x.manda({ t: 'tradeLock' });
for (const x of [a, b]) await x.manda({ t: 'tradeConfirm' });
assert.ok(a.ultimo('tradeDone'), JSON.stringify(a.ultimo('tradeEnd')));
const contaDe = (id) => JSON.parse(JSON.parse(sql.prepare('SELECT doc FROM saves WHERE user_id = ?').get(id).doc)['account.v1']);
assert.equal(contaDe(idb).inventory[0].uid, 'espadaA'); assert.equal(contaDe(idb).materials[7001], 2);
assert.equal(contaDe(ida).inventory.length, 0); assert.equal(contaDe(ida).kafra, 1000 + valorA); assert.equal(contaDe(idb).kafra, 5000 - valorA);
assert.equal(sql.prepare('SELECT rev FROM saves WHERE user_id = ?').get(ida).rev, 2);
// presente desequilibrado e recusado; conta nova nao pode comerciar
await a.manda({ t: 'tradeReq', id: b.ultimo('welcome').id });
await b.manda({ t: 'tradeReply', id: a.ultimo('welcome').id, ok: true });
await a.manda({ t: 'tradeOffer', o: { gear: [], cards: [], ores: [], kafra: 900 } });
for (const x of [a, b]) await x.manda({ t: 'tradeLock' });
for (const x of [a, b]) await x.manda({ t: 'tradeConfirm' });
assert.equal(a.ultimo('tradeEnd').why, 'balance');
const c = conectar('Caio'); await c.ola();
await c.manda({ t: 'tradeReq', id: a.ultimo('welcome').id });
assert.equal(c.ultimo('tradeEnd').why, 'young');

// --- denuncia vai para os suspeitos do Admin
await b.manda({ t: 'report', id: a.ultimo('welcome').id, why: 'abuse' });
assert.equal(b.ultimo('reported').ok, true);
assert.match(sql.prepare("SELECT detalhe FROM suspeitas WHERE user_id = ? AND tipo = 'denúncia'").get(ida).detalhe, /abuse, por Beto/);

// --- a mesma conta em outra aba derruba a antiga; em partida solo aparece "em partida" para os amigos
const a2 = conectar('Ana', { key: 'outra-aba' }); await a2.ola();
assert.equal(a.fechou, 4005);
a2.close(1000);
const fora = conectar('Ana', { away: { stage: 'payon', secs: 30 } }); await fora.ola();
const amigoAna = b.ultimo('friends').list.find((f) => f.name === 'Ana');
assert.equal(amigoAna.on, -1); assert.equal(amigoAna.stage, 'payon');
// voltando para a praca, a conexao "ausente" fecha sem tentar de novo (codigo 4000)
const a3 = conectar('Ana'); await a3.ola();
assert.equal(fora.fechou, 4000);
// sessao invalida e recusada
const falsa = conectar('Ninguem'); await falsa.ola();
assert.equal(falsa.fechou, 4004);
// carta nova avisa na praca
mundo.avisarCarta(ida);
assert.ok(a3.ultimo('mail'));

console.log('mundo: todos os testes passaram');
