// Gera dist/: o jogo empacotado e minificado (como o original), pronto para qualquer servidor estatico.
// uso: npm install  (uma vez)  e depois  npm run build        -> dist/        (versao para os jogadores, sem o painel Admin)
//                                     ou  npm run build:teste  -> dist-teste/  (versao de teste, com o painel Admin)
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const comAdmin = process.argv.includes('--admin');
const dist = path.join(raiz, comAdmin ? 'dist-teste' : 'dist');
fs.rmSync(dist, { recursive: true, force: true }); // dist e so saida deste script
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
const trocar = (f, de, para) => { const a = path.join(dist, f); fs.writeFileSync(a, fs.readFileSync(a, 'utf8').replaceAll(de, para)); };
trocar('index.html', 'src/main.js', 'build/main.js');
if (!comAdmin) trocar('index.html', '    <script src="admin/admin.js"></script>\n', '');
trocar('talents.html', './src/paginas/talentos.js', './build/talentos.js');
console.log(`pronto: ${path.basename(dist)}/ ${comAdmin ? '(com Admin)' : '(sem Admin)'}  (teste com: node ferramentas/servir.mjs ${path.basename(dist)})`);
