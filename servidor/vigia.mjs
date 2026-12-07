// Vigia: confere cada save antes de gravar. O jogo roda no aparelho do jogador, entao o servidor nao ve a partida;
// o que ele ve e a diferenca entre o save anterior e o novo. Daqui saem duas coisas:
//  - correcoes (o que e impossivel volta ao valor certo e o jogo recebe o save corrigido)
//  - suspeitas (o que e possivel mas improvavel vai para o painel Admin, sem mexer no save)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const D = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'dados-jogo.json'), 'utf8'));
const ITENS = new Set(D.itens), CARTAS = new Set(D.cartas), COSMETICOS = new Set(D.cosmeticos);
const MULT_QUALIDADE = [1, 2, 4, 8, 16, 24];

// mesma conta do Armeiro (npcs/armeiro.js Kd -> itens/refino.js $_)
function valorVenda(it) {
  const v = D.venda[it?.itemId];
  if (!v || !v[0]) return 0;
  const [base, tipo] = v, refino = Math.min(Math.max(it.refine | 0, 0), D.refinoMax);
  let bonusRefino = 0;
  for (let t = 5; t <= refino; t++) bonusRefino += t <= 7 ? 0.08 : 0.2;
  const s = (base * (MULT_QUALIDADE[it.quality ?? 0] ?? 24) + 15 * (it.affixes?.length ?? 0) + 10 * (it.cards?.length ?? 0)) * 1.35 ** Math.max(0, Math.floor(it.tier ?? 1) - 1);
  return Math.round(s * (1 + bonusRefino)) + (D.extraRefino[tipo]?.[refino] ?? 0);
}

const ler = (doc, k, padrao) => { try { return doc?.[k] ? JSON.parse(doc[k]) : padrao; } catch { return padrao; } };
const inteiroOk = (n) => Number.isInteger(n) && n >= 0;

/**
 * antes/depois: docs do save ({ 'account.v1': '...', ... }). ctx: { minutos desde o save anterior, exclusivos (Set de
 * cosmeticos so da loja), ganhos (Set de cosmeticos que a conta recebeu pelo correio), torre ({ charId: andar validado }) }.
 * Devolve { doc, corrigido, suspeitas: [{ tipo, detalhe }], torre }.
 */
function inspecionar(antes, depois, ctx) {
  const suspeitas = [], doc = { ...depois };
  let corrigido = false;
  const nota = (tipo, detalhe) => suspeitas.push({ tipo, detalhe });
  const min = Math.max(0, ctx.minutos ?? 0);

  // --- conta: Puntos Kafra, cartas, materiais, inventario
  // conta nova comeca do zero: sem save anterior, compara com uma conta vazia
  const c0 = ler(antes, 'account.v1', null) ?? { kafra: 0, inventory: [], cards: {} }, c1 = ler(depois, 'account.v1', null);
  if (c1 && typeof c1 === 'object') {
    let mudou = false;
    for (const campo of ['cards', 'materials', 'jewels']) {
      for (const [k, n] of Object.entries(c1[campo] ?? {})) if (!inteiroOk(n)) { c1[campo][k] = Math.max(0, Math.floor(Number(n) || 0)); mudou = true; nota('valor', `${campo}.${k} = ${n}`); }
    }
    if (!inteiroOk(c1.kafra)) { nota('valor', `kafra = ${c1.kafra}`); c1.kafra = Math.max(0, Math.floor(Number(c1.kafra) || 0)); mudou = true; }
    const inv0 = new Map((c0.inventory ?? []).map((i) => [i.uid, i])), inv1 = c1.inventory ?? [];
    for (const it of inv1) {
      if (!ITENS.has(it.itemId)) nota('item', `item desconhecido ${it.itemId}`);
      if (it.quality > D.qualidadeMax || it.quality < 0) { nota('item', `qualidade ${it.quality} no item ${it.itemId}`); it.quality = D.qualidadeMax; mudou = true; }
      if (it.refine > D.refinoMax || it.refine < 0) { nota('item', `refino +${it.refine} no item ${it.itemId}`); it.refine = D.refinoMax; mudou = true; }
    }
    for (const k of Object.keys(c1.cards ?? {})) if (!CARTAS.has(Number(k))) nota('item', `carta desconhecida ${k}`);

    // Kafra so entra vendendo no Armeiro (o correio e aplicado pelo proprio servidor). O ganho maximo e o valor de venda
    // do que saiu da conta desde o save anterior; um pouco de folga cobre arredondamento.
    const k0 = c0.kafra ?? 0;
    if (c1.kafra > k0) {
      let teto = 0;
      for (const [uid, it] of inv0) if (!inv1.some((x) => x.uid === uid)) teto += valorVenda(it);
      for (const [id, n] of Object.entries(c0.cards ?? {})) { const saiu = n - (c1.cards?.[id] ?? 0); if (saiu > 0) teto += saiu * (D.cartaValor[id] ?? 0); }
      const permitido = Math.ceil(teto * 1.05) + 5;
      if (c1.kafra - k0 > permitido) {
        nota('kafra', `Kafra subiu ${c1.kafra - k0} (de ${k0} para ${c1.kafra}), mas a venda do que saiu da conta dá no máximo ${teto}`);
        c1.kafra = k0 + Math.min(permitido, Math.max(0, teto));
        mudou = true;
      }
    }
    // itens novos: uma partida rende poucos; muitos de uma vez ou muitas Relics e sinal de save editado
    const novos = inv1.filter((i) => !inv0.has(i.uid));
    if (novos.length > 30 + 15 * min) nota('itens', `${novos.length} itens novos em ${Math.round(min)} min`);
    const relics = novos.filter((i) => i.quality === D.qualidadeMax).length;
    if (relics > 1 + min / 20) nota('relic', `${relics} Relics novas em ${Math.round(min)} min`);
    if (mudou) { doc['account.v1'] = JSON.stringify(c1); corrigido = true; }
  }

  // --- cosmeticos: os exclusivos da loja so ficam se a conta recebeu (compra ou presente)
  const cos = ler(depois, 'cosmetics.v1', null);
  if (cos && Array.isArray(cos.owned)) {
    const tirar = cos.owned.filter((id) => ctx.exclusivos?.has(id) && !ctx.ganhos?.has(id));
    const desconhecidos = cos.owned.filter((id) => !COSMETICOS.has(id) && !ctx.exclusivos?.has(id));
    if (desconhecidos.length) nota('item', `cosméticos desconhecidos ${desconhecidos.join(', ')}`);
    if (tirar.length) {
      nota('cosmetico', `cosmético da loja sem compra: ${tirar.join(', ')}`);
      cos.owned = cos.owned.filter((id) => !tirar.includes(id));
      for (const [slot, id] of Object.entries(cos.worn ?? {})) if (tirar.includes(id)) delete cos.worn[slot];
      doc['cosmetics.v1'] = JSON.stringify(cos);
      corrigido = true;
    }
  }

  // --- personagens: niveis dentro do limite, subida de nivel e andar da torre conferidos pelo tempo
  const p0 = ler(antes, 'characters.v1', []), p1 = ler(depois, 'characters.v1', null);
  const torre = { ...(ctx.torre ?? {}) };
  if (Array.isArray(p1)) {
    let mudou = false, subida = 0;
    const porId = new Map((Array.isArray(p0) ? p0 : []).map((c) => [c.id, c]));
    for (const c of p1) {
      if (!c || typeof c !== 'object') continue;
      if (c.level > D.nivelMax) { nota('nivel', `${c.name}: nível ${c.level}`); c.level = D.nivelMax; mudou = true; }
      if (c.jobLevel > D.nivelClasseMax) { nota('nivel', `${c.name}: nível de classe ${c.jobLevel}`); c.jobLevel = D.nivelClasseMax; mudou = true; }
      const antigo = porId.get(c.id);
      if (antigo) subida += Math.max(0, (c.level | 0) - (antigo.level | 0));
      // andar da torre: cada andar leva pelo menos 1 minuto; o ranking usa so o andar validado
      const best = c.endless?.best | 0, v = torre[c.id] ?? (antigo?.endless?.best | 0);
      const teto = v + Math.floor(min) + 1;
      if (best > teto + 2) nota('torre', `${c.name}: andar ${best}, mas o tempo jogado só dá para ${teto}`);
      torre[c.id] = Math.min(best, Math.max(v, teto));
    }
    if (subida > 15 + 4 * min) nota('nivel', `+${subida} níveis em ${Math.round(min)} min`);
    if (mudou) { doc['characters.v1'] = JSON.stringify(p1); corrigido = true; }
  }
  return { doc, corrigido, suspeitas, torre };
}

export { inspecionar, valorVenda, D as DADOS_JOGO };
