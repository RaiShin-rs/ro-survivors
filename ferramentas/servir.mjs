// Servidor local para jogar/testar o codigo-fonte direto (sem instalar nada alem do Node).
// uso: node ferramentas/servir.mjs [pasta] [porta]     (padrao: a pasta do projeto, porta 8130)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(process.argv[2] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const porta = Number(process.argv[3] ?? 8130);
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.m4a': 'audio/mp4',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.bin': 'application/octet-stream',
};

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { return res.writeHead(400).end(); }
  if (p.endsWith('/')) p += 'index.html';
  const arq = path.join(raiz, p);
  if (arq !== raiz && !arq.startsWith(raiz + path.sep)) return res.writeHead(403).end(); // nada fora da pasta do jogo
  fs.stat(arq, (err, st) => {
    if (err || !st.isFile()) return res.writeHead(404, { 'Content-Type': 'text/plain' }).end('nao achei ' + p);
    // pedidos de trecho (Range): o navegador usa para as musicas
    const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
    let ini = 0, fim = st.size - 1, cod = 200;
    if (r && (r[1] || r[2])) {
      cod = 206;
      if (r[1]) { ini = Number(r[1]); if (r[2]) fim = Math.min(Number(r[2]), fim); } else ini = Math.max(0, st.size - Number(r[2]));
      if (ini > fim) return res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }).end();
    }
    res.writeHead(cod, {
      'Content-Type': MIME[path.extname(arq).toLowerCase()] ?? 'application/octet-stream',
      'Content-Length': fim - ini + 1, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache',
      ...(cod === 206 ? { 'Content-Range': `bytes ${ini}-${fim}/${st.size}` } : {}),
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(arq, { start: ini, end: fim }).pipe(res);
  });
}).listen(porta, '127.0.0.1', () => {
  console.log(`Rune Survivors (codigo-fonte): http://localhost:${porta}/`);
  console.log(`servindo ${raiz}  -  feche esta janela (ou Ctrl+C) para parar`);
});
