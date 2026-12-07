// Gera o projeto-fonte a partir do jogo compilado.
// Uso: node gerar.mjs <config.json>
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { analisar } from './analise.mjs';
import { simbolos } from './simbolos.mjs';
const require = createRequire('/opt/node-tools/node_modules/');
const prettier = require('prettier');

const cfg = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const arqs = Object.keys(cfg.chunks);
const ch = analisar(cfg.build, arqs);
const { sym, ocorrencias } = simbolos(ch);
const RESERVADAS = new Set('break case catch class const continue debugger default delete do else enum export extends false finally for function if implements import in instanceof interface let new null package private protected public return static super switch this throw true try typeof var void while with yield await arguments eval undefined NaN Infinity'.split(' '));

// ---------- modulos ----------
const modulos = []; // {caminho, chunk, a, b, ordem, dinamico, barril}
const moduloDoItem = {}; // chunk -> Int32Array item -> indice do modulo
for (const arq of arqs) {
  const c = ch[arq], k = cfg.chunks[arq];
  moduloDoItem[arq] = new Int32Array(c.itens.length).fill(-1);
  const partes = k.modulos || [{ a: 0, b: c.itens.length - 1, caminho: k.caminho }];
  partes.forEach((p, ordem) => {
    const m = { ...p, chunk: arq, ordem, tipo: k.tipo, barril: k.barril || null, idx: modulos.length };
    modulos.push(m);
    for (let i = p.a; i <= p.b; i++) moduloDoItem[arq][i] = m.idx;
  });
  if (moduloDoItem[arq].some(x => x < 0)) throw new Error('itens sem modulo em ' + arq);
}
const modDoSimbolo = s => modulos[moduloDoItem[s.chunk][s.item]];
const caminhoDoChunk = {}; // para import() dinamico: primeiro modulo do chunk
for (const m of modulos) if (!(m.chunk in caminhoDoChunk)) caminhoDoChunk[m.chunk] = m.caminho;

// ---------- nomes finais ----------
// Exportados (usados por outro modulo) precisam ser unicos no projeto inteiro (os indices juntam todos os exports).
// Privados so precisam ser unicos dentro do proprio modulo (cada arquivo pode ter o seu "byId").
const globais = new Set();
for (const c of Object.values(ch)) for (const r of c.mod.through) globais.add(r.identifier.name);
const final = new Map();
const lista = [...sym.values()].filter(s => s.item >= 0);
const pref = s => (cfg.glossario[s.chunk] || {})[s.nome];
const exportado = new Set();
for (const s of lista) { const ms = modDoSimbolo(s); if (s.refs.some(r => moduloDoItem[r.chunk][r.item] !== ms.idx)) exportado.add(s); }
lista.sort((x, y) => (exportado.has(y) - exportado.has(x)) || ((pref(y) ? 1 : 0) - (pref(x) ? 1 : 0)));
const conflitaLocal = (s, nome) => {
  for (const r of s.refs) {
    for (let sc = r.from; sc && sc.type !== 'module'; sc = sc.upper) if (sc.set.has(nome)) return true;
  }
  return false;
};
const usadosGlobal = new Set([...globais, ...RESERVADAS]);
const usadosModulo = new Map(); // idx -> Set
for (const s of lista) {
  const quer = pref(s) || s.nome, mi = modDoSimbolo(s).idx;
  if (!usadosModulo.has(mi)) usadosModulo.set(mi, new Set());
  const noMod = usadosModulo.get(mi);
  let nome = quer, k = 2;
  if (exportado.has(s)) {
    while (usadosGlobal.has(nome) || noMod.has(nome) || conflitaLocal(s, nome)) nome = quer + '_' + k++;
    usadosGlobal.add(nome);
  } else {
    while (usadosGlobal.has(nome) || noMod.has(nome) || conflitaLocal(s, nome)) nome = quer + '_' + k++;
  }
  noMod.add(nome); final.set(s, nome);
}

// ---------- atalhos ({a}, padroes) por chunk ----------
const atalho = {};
const especiais = {}; // edicoes de trecho: import() dinamico, __vite__mapDeps
for (const arq of arqs) {
  const c = ch[arq]; atalho[arq] = new Map(); especiais[arq] = [];
  (function walk(n) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'Property' && n.shorthand) { const id = n.value.type === 'AssignmentPattern' ? n.value.left : n.value; if (id.type === 'Identifier') atalho[arq].set(id.start, n.key.name); }
    if (n.type === 'ImportExpression' && n.source.type === 'Literal') {
      const alvo = n.source.value.replace(/^\.\//, '');
      if (!caminhoDoChunk[alvo]) throw new Error('import() de chunk desconhecido ' + alvo);
      especiais[arq].push({ start: n.source.start, end: n.source.end, alvoChunk: alvo });
    }
    if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && n.callee.name === '__vite__mapDeps') especiais[arq].push({ start: n.start, end: n.end, texto: '[]' });
    for (const key in n) { const v = n[key]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v); }
  })(c.ast);
  especiais[arq].sort((a, b) => a.start - b.start);
}
const rel = (de, para) => { let r = path.relative(path.dirname(de), para).split(path.sep).join('/'); return r.startsWith('.') ? r : './' + r; };

// ---------- geracao ----------
const saida = cfg.saida;
const gerado = {};
for (const m of modulos) {
  const c = ch[m.chunk];
  const ocs = ocorrencias[m.chunk];
  const ini = c.itens[m.a].start, fim = c.itens[m.b].end;
  const imports = new Map(); // modulo de origem (idx) -> Set(simbolos)
  const usadosAqui = new Set();
  let partes = [];
  // ocorrencias deste modulo (ordenadas)
  const minhas = ocs.filter(o => o.start >= ini && o.start < fim).sort((a, b) => a.start - b.start);
  const esp = especiais[m.chunk].filter(e => e.start >= ini && e.start < fim);
  let io = 0, ie = 0;
  for (let i = m.a; i <= m.b; i++) {
    const it = c.itens[i];
    const texto0 = c.src.slice(it.start, it.end);
    if (/^const __vite__mapDeps=/.test(it.pre + texto0) || texto0.startsWith('__vite__mapDeps=')) continue;
    let out = '', p = it.start;
    while (io < minhas.length && minhas[io].start < it.start) io++;
    while (ie < esp.length && esp[ie].start < it.start) ie++;
    const edits = [];
    for (let j = io; j < minhas.length && minhas[j].start < it.end; j++) edits.push({ t: 'id', o: minhas[j], start: minhas[j].start, end: minhas[j].end });
    for (let j = ie; j < esp.length && esp[j].start < it.end; j++) edits.push({ t: 'esp', e: esp[j], start: esp[j].start, end: esp[j].end });
    edits.sort((a, b) => a.start - b.start || (a.t === 'esp' ? -1 : 1));
    let limite = -1;
    for (const e of edits) {
      if (e.start < limite) continue; // dentro de uma edicao especial
      out += c.src.slice(p, e.start);
      if (e.t === 'esp') {
        out += e.e.texto ?? JSON.stringify(rel(m.caminho, caminhoDoChunk[e.e.alvoChunk]));
        limite = e.end;
      } else {
        const s = e.o.sym, nome = `\u0001${s.id}\u0001`; // trocado pelo nome local do modulo depois
        const ms = modDoSimbolo(s);
        if (ms.idx !== m.idx) { if (!imports.has(ms.idx)) imports.set(ms.idx, new Set()); imports.get(ms.idx).add(s); }
        usadosAqui.add(s);
        const k = atalho[m.chunk].get(e.start);
        out += k !== undefined ? `${k}: ${nome}` : nome;
      }
      p = e.end;
    }
    out += c.src.slice(p, it.end);
    const com = it.comentario && !/Rune Survivors \(https/.test(it.comentario) ? it.comentario + '\n' : '';
    partes.push(com + it.pre + out + it.pos);
  }
  gerado[m.idx] = { partes, imports, usados: usadosAqui };
}
// nomes locais: dentro de cada modulo usa o nome "bonito" (byId) mesmo quando o exportado precisou de sufixo (byId_6)
const proprios = new Map();
for (const s of lista) { const mi = modDoSimbolo(s).idx; if (!proprios.has(mi)) proprios.set(mi, []); proprios.get(mi).push(s); }
for (const m of modulos) {
  const g = gerado[m.idx], usa = new Set(), nomes = new Map();
  const quer = s => pref(s) || s.nome;
  const ok = (s, n) => !usa.has(n) && !RESERVADAS.has(n) && !globais.has(n) && !conflitaLocal(s, n);
  const ordem = [...(proprios.get(m.idx) || []), ...[...g.usados].filter(s => modDoSimbolo(s).idx !== m.idx).sort((a, b) => b.refs.length - a.refs.length)];
  for (const s of ordem) if (final.get(s) === quer(s)) { nomes.set(s, final.get(s)); usa.add(final.get(s)); }
  for (const s of ordem) if (!nomes.has(s)) {
    let n = quer(s), k = 2;
    if (!ok(s, n)) n = final.get(s);
    while (!ok(s, n)) n = quer(s) + '_' + k++;
    nomes.set(s, n); usa.add(n);
  }
  g.nomes = nomes;
  g.partes = g.partes.map(t => t.replace(/\u0001([^\u0001]+)\u0001/g, (_, id) => nomes.get(sym.get(id))));
}
const comAlias = (g, s) => { const f = final.get(s), l = g.nomes.get(s); return l === f ? f : `${f} as ${l}`; };
// exports: quem e importado por outro modulo
const exporta = new Map();
for (const g of Object.values(gerado)) for (const [mi, simb] of g.imports) { if (!exporta.has(mi)) exporta.set(mi, new Set()); for (const s of simb) exporta.get(mi).add(s); }
const arquivos = {};
for (const m of modulos) {
  const g = gerado[m.idx];
  const linhas = [];
  if (m.tipo === 'pagina') linhas.push(`import ${JSON.stringify(rel(m.caminho, cfg.barrilDoNucleo))};`);
  const porOrigem = [...g.imports].map(([mi, nomes]) => {
    const o = modulos[mi];
    const viaBarril = o.chunk === m.chunk && o.barril && o.ordem > m.ordem; // referencia para frente: pelo indice (mantem a ordem)
    return { de: viaBarril ? o.barril : o.caminho, nomes: [...nomes].map(s => comAlias(g, s)), viaBarril, ordem: (cfg.chunks[m.chunk].ordemImports || []).indexOf(o.chunk) * 1e6 + o.ordem };
  });
  const junt = new Map();
  for (const x of porOrigem) { if (!junt.has(x.de)) junt.set(x.de, { ...x, nomes: new Set() }); x.nomes.forEach(n => junt.get(x.de).nomes.add(n)); }
  for (const x of [...junt.values()].sort((a, b) => a.ordem - b.ordem))
    linhas.push(`import { ${[...x.nomes].sort().join(', ')} } from ${JSON.stringify(rel(m.caminho, x.de))};`);
  linhas.push('', ...g.partes, '');
  const exS = new Set(exporta.get(m.idx) || []);
  if (cfg.exportarTudo) for (const s of proprios.get(m.idx) || []) if (s.nome !== '__vite__mapDeps' && g.nomes.has(s)) exS.add(s);
  const lAs = s => { const f = final.get(s), l = g.nomes.get(s); return l === f ? f : `${l} as ${f}`; };
  const ex = [...exS].map(lAs);
  const extras = [];
  if (m.tipo === 'dinamico') for (const [orig, local] of Object.entries(ch[m.chunk].exports)) if (orig.length > 2) { const s = sym.get(m.chunk + ':' + local); extras.push(`${g.nomes.get(s) ?? final.get(s)} as ${orig}`); }
  if (ex.length || extras.length) linhas.push(`export { ${[...ex.sort(), ...extras].join(', ')} };`);
  arquivos[m.caminho] = linhas.join('\n');
}
// barris e entrada
for (const [arq, k] of Object.entries(cfg.chunks)) if (k.barril) {
  const ms = modulos.filter(m => m.chunk === arq);
  arquivos[k.barril] = `// Indice de ${k.descricao || arq}: carrega os modulos na mesma ordem do jogo original.\n// Modulos que usam algo definido mais adiante importam daqui (e nao do arquivo direto) para nao mudar essa ordem.\n` + ms.map(m => `export * from ${JSON.stringify(rel(k.barril, m.caminho))};`).join('\n') + '\n';
}
arquivos[cfg.entrada.caminho] = cfg.entrada.cabecalho + '\n' + cfg.entrada.ordem.map(p => `import ${JSON.stringify(rel(cfg.entrada.caminho, p))};`).join('\n') + '\n';

// grava (formatado)
let total = 0, falhas = 0;
for (const [cam, txt] of Object.entries(arquivos)) {
  const dest = path.join(saida, cam);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  let out = txt;
  if (cfg.formatar !== false) {
    try { out = await prettier.format(txt, { parser: 'acorn', printWidth: 110 }); } catch (e) { falhas++; console.error('prettier falhou em', cam, e.message.slice(0, 200)); }
  }
  fs.writeFileSync(dest, out); total++;
}
fs.writeFileSync(path.join(saida, '.nomes.json'), JSON.stringify(Object.fromEntries([...final].map(([s, n]) => [s.id, n]))));
console.log('arquivos', total, 'falhas de formatacao', falhas, 'simbolos', final.size);
