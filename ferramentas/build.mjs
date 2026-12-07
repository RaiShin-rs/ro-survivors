// Gera o jogo empacotado e minificado (como o original), pronto para servir.
// uso: npm install  (uma vez)  e depois:
//   npm run build           -> dist/          site online dos jogadores: login, save na nuvem, loja (sem painel Admin local)
//   npm run build:teste     -> dist-teste/    site online de teste, com o painel Admin local
//   npm run build:offline   -> dist-offline/  sem servidor (copia que vai dentro do APK), sem painel Admin
// As versoes online precisam do servidor da pasta servidor/ (veja servidor/LEIA-ME.md).
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const comAdmin = process.argv.includes('--admin');
const offline = process.argv.includes('--offline');
const dist = path.join(raiz, offline ? 'dist-offline' : comAdmin ? 'dist-teste' : 'dist');
fs.rmSync(dist, { recursive: true, force: true }); // a pasta e so saida deste script
await esbuild.build({
  absWorkingDir: raiz,
  entryPoints: { main: 'src/main.js', talentos: 'src/paginas/talentos.js' },
  bundle: true, format: 'esm' /* sem splitting: o do esbuild ainda muda a ordem dos imports */, minify: true, target: 'es2022',
  outdir: path.join(dist, 'build'),
  legalComments: 'eof', // mantem os avisos de licenca do three.js e do pixi.js
  logLevel: 'info',
});
const arquivos = ['index.html', 'talents.html', 'credits.html', 'legal.html', 'app-manifest.json', 'favicon.ico', 'robots.txt', 'status.json', 'sw.js'];
const pastas = [...(comAdmin ? ['admin'] : []), 'estilos', 'assets', 'fonts', 'splash', 'app-icons'];
for (const f of arquivos) fs.copyFileSync(path.join(raiz, f), path.join(dist, f));
for (const d of pastas) {
  if (!fs.existsSync(path.join(raiz, d))) { console.warn(`aviso: falta a pasta ${d} (veja o README)`); continue; }
  fs.cpSync(path.join(raiz, d), path.join(dist, d), { recursive: true, dereference: true });
}
const trocar = (f, de, para) => {
  const a = path.join(dist, f), s = fs.readFileSync(a, 'utf8');
  if (!s.includes(de)) throw new Error(`build: nao achei em ${f}: ${de}`);
  fs.writeFileSync(a, s.replaceAll(de, para));
};
trocar('index.html', 'src/main.js', 'build/main.js');
if (!comAdmin) trocar('index.html', '    <script src="admin/admin.js"></script>\n', '');
if (!offline) {
  // liga o modo online (login e save na nuvem) e o botao da loja; contas novas comecam do zero, sem subir o save do aparelho
  trocar('index.html', '    <script type="module"', `    <script>window.__rsOnline = 1;${comAdmin ? ' window.__rsTeste = 1;' : ''}</script>\n    <style>#sp-upload,#sp-upload-note{display:none!important}</style>\n    <script type="module"`);
  trocar('index.html', '      <button class="sp-news-btn" id="news-btn">', '      <a class="sp-news-btn sp-dl-btn" id="shop-btn" href="loja" target="_blank" rel="noopener">Tienda</a>\n      <button class="sp-news-btn" id="news-btn">');
  // app Android leve (android/leve + casca, montado por android/montar-apk.sh): baixa pelo proprio site; dentro do app o botao some
  if (fs.existsSync(path.join(raiz, 'app', 'rune-survivors.apk'))) {
    fs.cpSync(path.join(raiz, 'app'), path.join(dist, 'app'), { recursive: true });
    trocar('index.html', '      <button class="sp-news-btn" id="news-btn">', '      <a class="sp-news-btn sp-dl-btn" id="apk-btn" href="app/rune-survivors.apk" download>App Android</a><script>if (/; wv\\)/.test(navigator.userAgent)) document.getElementById("apk-btn").remove();</script>\n      <button class="sp-news-btn" id="news-btn">');
  }
}
if (offline) {
  // sem servidor nao ha conta: so a aba Convidado
  trocar('index.html', '    <script type="module"', '    <script>window.__rsOffline = 1;</script>\n    <style>[data-sp-tab="login"],[data-sp-tab="register"],#pb-register{display:none!important}</style>\n    <script type="module"');
}
trocar('talents.html', './src/paginas/talentos.js', './build/talentos.js');
if (!offline) {
  // no Cloudflare Pages, o _worker.js e o servidor (contas, save, loja, admin); fora dele o arquivo nao e servido
  await esbuild.build({
    absWorkingDir: raiz, entryPoints: ['servidor/worker.mjs'], bundle: true, format: 'esm', minify: true, target: 'es2022',
    outfile: path.join(dist, '_worker.js'), loader: { '.html': 'text' }, logLevel: 'warning',
  });
  // so o que e do servidor passa pelo _worker.js; imagens, sons e codigo do jogo saem direto (de graca e fora do limite diario)
  fs.writeFileSync(path.join(dist, '_routes.json'), JSON.stringify({ version: 1, include: ['/api/*', '/ws', '/ws-run', '/loja', '/loja/', '/admin', '/admin/', '/admin/*', '/stripe/*'], exclude: [] }));
}
const tipo = offline ? 'offline, sem Admin' : comAdmin ? 'online, com Admin' : 'online, sem Admin';
console.log(`pronto: ${path.basename(dist)}/ (${tipo})`);
