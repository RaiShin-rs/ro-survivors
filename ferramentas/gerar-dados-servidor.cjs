// Gera servidor/dados-jogo.json: o que existe no jogo (itens, cartas, cosmeticos, limites), para o servidor
// recusar saves com coisas impossiveis. Rode de novo quando entrarem itens ou cosmeticos novos.
// uso: node ferramentas/gerar-dados-servidor.cjs   (precisa do Playwright e do Chrome; abre o jogo em modo codigo-fonte)
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require(process.env.PLAYWRIGHT ?? 'playwright');
const raiz = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.txt': 'text/plain', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(raiz, p);
  if (!f.startsWith(raiz) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': MIME[path.extname(f)] ?? 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const page = await b.newPage();
  // abre o jogo inteiro primeiro: os modulos precisam carregar na ordem do jogo
  await page.goto(`http://127.0.0.1:${srv.address().port}/index.html`);
  await page.waitForFunction(() => document.querySelector('#splash') && !!window.__roAdmin, null, { timeout: 120000 });
  const dados = await page.evaluate(async () => {
    const itens = await import('/src/dados/itens.js'), cartas = await import('/src/dados/cartas.js');
    const save = await import('/src/dados/fases-e-save.js'), arvores = await import('/src/talentos/arvores.js');
    const regras = await import('/src/talentos/regras.js'), refino = await import('/src/itens/refino.js').catch(() => ({}));
    const q = await import('/src/itens/qualidades.js'), armeiro = await import('/src/npcs/armeiro.js');
    // valor de venda no Armeiro (unica fonte de Puntos Kafra no jogo): o servidor recalcula com a mesma formula
    const venda = {}, cartaValor = {};
    for (const id of Object.keys(itens.ITEMS)) {
      const it = itens.ITEMS[id];
      venda[id] = [refino.M_(it), refino.R5(it) ?? 'weapon'];
    }
    for (const id of Object.keys(cartas.CARDS)) cartaValor[id] = armeiro.Vd(Number(id));
    const extraRefino = {};
    for (const k of ['weapon', 'armor']) extraRefino[k] = Array.from({ length: 11 }, (_, r) => refino.$_(1e-12, { quality: 0, cards: [], refine: r }, k));
    // amostras para o teste do servidor conferir a formula
    const ids = Object.keys(itens.ITEMS).filter((id) => refino.M_(itens.ITEMS[id]) > 0).slice(0, 40);
    const amostras = ids.map((id, i) => {
      const item = { itemId: Number(id), quality: i % 6, refine: i % 11, tier: 1 + (i % 7), affixes: Array.from({ length: i % 4 }), cards: Array.from({ length: i % 3 }) };
      return { item, valor: armeiro.Kd(item) };
    });
    return {
      venda, cartaValor, extraRefino, amostras,
      itens: Object.keys(itens.ITEMS).map(Number).filter(Number.isInteger).sort((a, b) => a - b),
      cartas: Object.keys(cartas.CARDS).map(Number).filter(Number.isInteger).sort((a, b) => a - b),
      cosmeticos: Object.keys(save.HEADGEAR).map(Number).filter(Number.isInteger).sort((a, b) => a - b),
      nivelMax: arvores.MAX_BASE_LEVEL,
      nivelClasseMax: Math.max(...Object.values(regras.XK)),
      qualidadeMax: q.QUALITIES.length - 1,
      refinoMax: refino.MAX_REFINE ?? 10,
    };
  });
  fs.writeFileSync(path.join(raiz, 'servidor', 'dados-jogo.json'), JSON.stringify(dados));
  console.log(`servidor/dados-jogo.json: ${dados.itens.length} itens, ${dados.cartas.length} cartas, ${dados.cosmeticos.length} cosmeticos`);
  await b.close(); srv.close();
});
