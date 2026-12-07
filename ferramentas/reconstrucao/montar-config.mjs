// Monta a configuracao do gerador: modulos (segmentacao automatica ou mapa de nomes), tipos de chunk, glossario.
import fs from 'fs';
import { analisar } from './analise.mjs';
import { simbolos } from './simbolos.mjs';
import { segmentar } from './segmentar.mjs';
const [build, saida, saidaCfg] = process.argv.slice(2);
const arqs = fs.readdirSync(build).filter(f => f.endsWith('.js'));
const ch = analisar(build, arqs);
const { sym, alias, resolver } = simbolos(ch);
const achar = p => arqs.find(a => a.startsWith(p));
const SOUL = achar('soul_linker-'), MAIN = achar('main-'), TAL = achar('talents-');
const nomeLimpo = a => a.replace(/-[\w]{8}\.js$/, '');
const G = JSON.parse(fs.readFileSync('/home/claude/fonte/glossario.json', 'utf8')); // { "main": {...}, "soul": {...} }
// glossario por simbolo (resolvendo aliases: o nome dado no main para um import vale para o simbolo do nucleo)
const glossario = {};
const dar = (s, nome) => { if (!s || s.item < 0) return; (glossario[s.chunk] ||= {}); if (!glossario[s.chunk][s.nome]) glossario[s.chunk][s.nome] = nome; };
for (const [k, arq] of [['soul', SOUL], ['main', MAIN]]) for (const [local, nome] of Object.entries(G[k] || {})) dar(resolver(arq, local), nome);
// nomes automaticos (classes de biblioteca, utilitarios): valem quando o glossario manual nao deu nome
const AUTO = fs.existsSync('/home/claude/fonte/glossario-auto.json') ? JSON.parse(fs.readFileSync('/home/claude/fonte/glossario-auto.json', 'utf8')) : {};
for (const [arq, m] of Object.entries(AUTO)) for (const [local, nome] of Object.entries(m)) dar(sym.get(arq + ':' + local), nome);
const mapa = fs.existsSync('/home/claude/fonte/modulos.json') ? JSON.parse(fs.readFileSync('/home/claude/fonte/modulos.json', 'utf8')) : {};
// nome de um modulo do pixi pelo que tem dentro (nome de classe no toString, nome da extensao, label)
function nomePixi(c, sg, lado) {
  const t = c.src.slice(c.itens[sg.a].start, c.itens[sg.b].end);
  const m = /\[pixi\.js(?:\/\w+)?:(\w+)/.exec(t) || /label:"(\w+)"/.exec(t) || /\.extension=\{[^}]*name:"([\w-]+)"/.exec(t) || /renderPipeId="(\w+)"/.exec(t);
  return m ? m[1].replace(/-(\w)/g, (x, y) => y.toUpperCase()) : 'pixi-' + lado + sg.a;
}
const NOMES = fs.existsSync('/home/claude/fonte/nomes-modulos.json') ? JSON.parse(fs.readFileSync('/home/claude/fonte/nomes-modulos.json', 'utf8')) : {};
const chunks = {};
for (const arq of arqs) {
  const c = ch[arq];
  const ordemImports = [...new Set(Object.values(c.imports).map(x => x.de.replace(/^\.\//, '')))];
  if (arq === SOUL || arq === MAIN) {
    const FIM = c.itens.length - 1;
    // faixas fixas: ajudantes do empacotador, bibliotecas (pixi/three) e codigo do jogo
    const faixas = arq === SOUL
      ? [{ a: 0, b: 8, caminho: 'vendor/vite/ajudantes.js' }, { a: 9, b: 644, pasta: 'vendor/pixi', pixi: true }, { a: 645, b: 739, pasta: 'src/nucleo' },
         { a: 740, b: 1178, caminho: 'vendor/three/three.core.js' }, { a: 1179, b: 1487, caminho: 'vendor/three/three.module.js' }, { a: 1488, b: FIM, pasta: 'src/nucleo' }]
      : [{ a: 0, b: 3, caminho: 'vendor/vite/ajudantes-jogo.js' }, { a: 4, b: 95, pasta: 'vendor/pixi', pixi: true }, { a: 96, b: FIM, pasta: 'src/jogo' }];
    let mods = mapa[arq === SOUL ? 'soul' : 'main'];
    if (!mods) {
      const forcar = faixas.map(f => f.b).filter(b => b < FIM);
      const iRo = c.itens.findIndex(it => /__roAdmin|function __ro|__roAff/.test(c.src.slice(it.start, it.start + 40)));
      if (iRo > 0) forcar.push(iRo - 1);
      const iRo2 = c.itens.findIndex(it => /^function __ro/.test(c.src.slice(it.start, it.start + 20)));
      if (iRo2 > 0) forcar.push(iRo2 - 1);
      const segs = segmentar(c, sym, { forcar, min: 2000, max: 18000 });
      mods = [];
      for (const f of faixas) {
        if (f.caminho) { mods.push({ a: f.a, b: f.b, caminho: f.caminho }); continue; }
        const dentro = segs.filter(s => s.a >= f.a && s.b <= f.b);
        if (dentro.length === 0 || dentro[0].a !== f.a || dentro[dentro.length - 1].b !== f.b) throw new Error('segmentos fora da faixa ' + f.pasta + ' ' + f.a + '-' + f.b);
        dentro.forEach((sg, i) => { const chave = (arq === SOUL ? 'n' : 'j') + ':' + sg.a; mods.push({ a: sg.a, b: sg.b, chave, caminho: NOMES[chave] || `${f.pasta}/${f.pixi ? nomePixi(c, sg, arq === SOUL ? 'n' : 'j') : (arq === SOUL ? 'n' : 'j') + sg.a}.js` }); });
      }
      // nomes unicos
      const vistos = {};
      for (const m of mods) { const k = m.caminho; if (vistos[k]) { vistos[k]++; m.caminho = k.replace(/\.js$/, '-' + vistos[k] + '.js'); } else vistos[k] = 1; }
    }
    chunks[arq] = { tipo: 'estatico', barril: arq === SOUL ? 'src/_ordem/nucleo.js' : 'src/_ordem/jogo.js', descricao: arq === SOUL ? 'nucleo (soul_linker)' : 'jogo (main)', modulos: mods, ordemImports };
  } else if (arq === TAL) chunks[arq] = { tipo: 'pagina', caminho: 'src/paginas/talentos.js', ordemImports };
  else if (/^(CanvasPool|TextStyle)-/.test(arq)) chunks[arq] = { tipo: 'estatico', caminho: `vendor/pixi/${nomeLimpo(arq)}.js`, ordemImports };
  else chunks[arq] = { tipo: 'dinamico', caminho: `vendor/pixi/${nomeLimpo(arq)}.js`, ordemImports };
}
const cfg = {
  build, saida, glossario, chunks, barrilDoNucleo: 'src/_ordem/nucleo.js',
  entrada: {
    caminho: 'src/main.js',
    cabecalho: '// Rune Survivors. Codigo reconstruido a partir do jogo compilado.\n// Ordem de execucao igual a do jogo original: nucleo -> CanvasPool -> TextStyle -> jogo.',
    ordem: ['src/_ordem/nucleo.js', `vendor/pixi/${nomeLimpo(achar('CanvasPool-'))}.js`, `vendor/pixi/${nomeLimpo(achar('TextStyle-'))}.js`, 'src/_ordem/jogo.js'],
  },
};
fs.writeFileSync(saidaCfg, JSON.stringify(cfg, null, 1));
console.log('config ok:', Object.keys(chunks).length, 'chunks,', cfg.chunks[SOUL].modulos.length, '+', cfg.chunks[MAIN].modulos.length, 'modulos');
