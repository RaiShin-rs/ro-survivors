// Servidor do Rune Survivors no Node (para testar no PC ou rodar numa VPS). No Cloudflare quem roda e o worker.mjs.
// Sem dependencias: so Node 22.13+ (usa node:sqlite). Tambem serve os arquivos do jogo (dist/).
// Configuracao por variaveis de ambiente: veja servidor/LEIA-ME.md.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { criarNucleo } from './nucleo.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const env = process.env;
const CFG = {
  porta: Number(env.PORTA ?? 8130),
  host: env.HOST ?? '127.0.0.1', // atras do Caddy/nginx; use 0.0.0.0 para abrir direto
  jogo: path.resolve(env.PASTA_JOGO ?? path.join(AQUI, '..', 'dist')),
  dados: path.resolve(env.PASTA_DADOS ?? path.join(AQUI, 'dados')),
  site: (env.ENDERECO_SITE ?? '').replace(/\/+$/, ''),
  adminSenha: env.ADMIN_SENHA ?? '',
  stripeChave: env.STRIPE_CHAVE_SECRETA ?? '',
  stripeWebhook: env.STRIPE_SEGREDO_WEBHOOK ?? '',
  atrasDeProxy: env.ATRAS_DE_PROXY !== '0',
};
fs.mkdirSync(CFG.dados, { recursive: true });

// ---------- banco: node:sqlite com a mesma cara (async) do D1 ----------
const banco = new DatabaseSync(path.join(CFG.dados, 'jogo.db'));
banco.exec('PRAGMA journal_mode = WAL;');
banco.exec(fs.readFileSync(path.join(AQUI, 'esquema.sql'), 'utf8'));
const db = {
  get: async (sql, ...p) => banco.prepare(sql).get(...p) ?? null,
  all: async (sql, ...p) => banco.prepare(sql).all(...p),
  run: async (sql, ...p) => { const r = banco.prepare(sql).run(...p); return { changes: Number(r.changes), lastId: Number(r.lastInsertRowid) }; },
  batch: async (lista) => {
    banco.exec('BEGIN IMMEDIATE');
    try {
      const r = lista.map(([sql, p = []]) => banco.prepare(sql).run(...p));
      banco.exec('COMMIT');
      return r;
    } catch (e) { banco.exec('ROLLBACK'); throw e; }
  },
};
const nucleo = criarNucleo({
  db, cfg: CFG,
  paginas: { loja: fs.readFileSync(path.join(AQUI, 'paginas', 'loja.html'), 'utf8'), admin: fs.readFileSync(path.join(AQUI, 'paginas', 'admin.html'), 'utf8') },
});

// ---------- arquivos do jogo ----------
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

// ---------- ponte Node <-> Request/Response ----------
async function atender(req, res) {
  const ip = (CFG.atrasDeProxy && String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim()) || req.socket.remoteAddress || '';
  const url = `http://${req.headers.host ?? 'localhost'}${req.url}`;
  let p;
  try { p = decodeURIComponent(new URL(url).pathname); } catch { res.writeHead(400); return res.end(); }
  const doServidor = p.startsWith('/api/') || p === '/stripe/webhook' || p === '/loja' || p === '/loja/' || p === '/admin' || p === '/admin/' || p.startsWith('/admin/api/');
  if (doServidor) {
    const corpo = req.method === 'GET' || req.method === 'HEAD' ? undefined : Readable.toWeb(req);
    const r = await nucleo(new Request(url, { method: req.method, headers: req.headers, body: corpo, duplex: 'half' }), ip);
    res.writeHead(r.status, Object.fromEntries(r.headers));
    return res.end(Buffer.from(await r.arrayBuffer()));
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  const arq = p === '/_worker.js' ? null : dentro(CFG.jogo, p.endsWith('/') ? p + 'index.html' : p); // o _worker.js e so do Cloudflare
  if (!arq) { res.writeHead(404); return res.end(); }
  return servirArquivo(req, res, arq);
}

export { atender, banco as db, CFG };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!fs.existsSync(path.join(CFG.jogo, 'index.html'))) console.warn(`aviso: não achei o jogo em ${CFG.jogo} (rode npm run build ou ajuste PASTA_JOGO)`);
  if (!CFG.adminSenha) console.warn('aviso: ADMIN_SENHA vazia, o painel /admin fica desligado');
  if (!CFG.stripeChave) console.warn('aviso: STRIPE_CHAVE_SECRETA vazia, a loja fica desligada');
  http.createServer((q, r) => atender(q, r).catch((e) => { console.error(e); if (!r.headersSent) r.writeHead(500); r.end(); }))
    .listen(CFG.porta, CFG.host, () => console.log(`Rune Survivors: http://${CFG.host}:${CFG.porta}/  (jogo: ${CFG.jogo})`));
}
