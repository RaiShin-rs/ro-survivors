// Painel admin da copia offline do Rune Survivors (so no "Rune Survivors - Admin.exe").
// As mudancas ficam pendentes e entram ANTES do jogo carregar (na recarga), entao o jogo nunca as sobrescreve.
(function () {
  'use strict';

  // Idioma do painel: portugues quando o jogo esta em portugues, ingles em qualquer outro idioma.
  // O texto original fica em portugues no codigo; T() e traduzir() trocam pelo ingles na hora de mostrar.
  var EN = {
    "Comum": "Common",
    "Incomum": "Uncommon",
    "Raro": "Rare",
    "Épico": "Epic",
    "Lendário": "Legendary",
    "Reroll de carta": "Card reroll",
    "Arma": "Weapon",
    "Escudo": "Shield",
    "Armadura": "Armor",
    "Capa": "Garment",
    "Sapatos": "Shoes",
    "Chapéu (topo)": "Headgear (top)",
    "Chapéu (meio)": "Headgear (mid)",
    "Chapéu (baixo)": "Headgear (low)",
    "Acessório": "Accessory",
    "Equipamento": "Equipment",
    "Carta": "Card",
    "Cosmético": "Cosmetic",
    "Pet (ovo)": "Pet (egg)",
    "Acessório de pet": "Pet accessory",
    "Só referência": "Reference only",
    "Todos": "All",
    "Equipamentos": "Equipment",
    "Armas": "Weapons",
    "Escudos": "Shields",
    "Armaduras": "Armors",
    "Capas": "Garments",
    "Chapéus": "Headgear",
    "Acessórios": "Accessories",
    "Cartas": "Cards",
    "Cosméticos": "Cosmetics",
    "Acessórios de pet": "Pet accessories",
    "Materiais": "Materials",
    "Outros (só referência)": "Others (reference only)",
    "número inválido": "invalid number",
    "mudança(s) pendente(s): clique em Aplicar": "pending change(s): click Apply",
    "Nenhuma mudança pendente": "No pending changes",
    "(pendente)": "(pending)",
    "Modo admin": "Admin mode",
    "Modo Admin": "Admin mode",
    "cópia offline": "offline copy",
    "Fechar": "Close",
    "Itens": "Items",
    "Conta": "Account",
    "Personagem": "Character",
    "personagem": "character",
    "Truques": "Extras",
    "Buscar item por nome ou ID…": "Search item by name or ID…",
    "Escolha um item na lista.": "Pick an item from the list.",
    "Pontos Kafra": "Kafra points",
    "Pó": "Dust",
    "Definir": "Set",
    "Materiais de refino": "Refine materials",
    "Perks das conquistas": "Achievement perks",
    "Zerar status": "Reset stats",
    "Zerar status devolve todos os pontos para você redistribuir na ficha. Trocar de classe e Job Lv máximo: botões \"dev\" na aba de talentos da ficha.": "Reset stats gives back every point so you can spend them again on the character sheet. Class change and max Job Lv: the \"dev\" buttons on the sheet's talents tab.",
    "Fases": "Stages",
    "Liberar todas as fases (ignora gearscore, MVP e Job Lv mínimo)": "Unlock all stages (ignores gear score, MVP and minimum Job Lv)",
    "Exportar save": "Export save",
    "Importar save": "Import save",
    "Exportar baixa um arquivo .json com toda a sua conta (guarde como backup ou leve para outro aparelho).": "Export downloads a .json file with your whole account (keep it as a backup or move it to another device).",
    "Importar aceita esse arquivo, o progresso.json do PC ou o arquivo da conta do servidor, e substitui a conta inteira (dá para desfazer).": "Import takes that file, the PC progresso.json or the server account file, and replaces the whole account (can be undone).",
    "Ferramentas de dev do próprio jogo (já ligadas)": "The game's own dev tools (already on)",
    "Na ficha do personagem, aba de talentos: botões ": "On the character sheet, talents tab: the ",
    " para trocar de classe e Job Lv máximo.": " buttons change class and set max Job Lv.",
    "Nos cosméticos: ": "In cosmetics: ",
    ". Criar personagem libera todas as classes. Resetar especialização sai de graça.": " (give all). Character creation unlocks every class. Resetting specialization is free.",
    "Desfazer última": "Undo last",
    "Volta a conta para antes da última aplicação": "Restores the account to before the last apply",
    "Limpar pendentes": "Clear pending",
    "Aplicar e recarregar": "Apply and reload",
    "Esse arquivo não tem personagens": "This file has no characters",
    "Substituir a conta atual por este save (": "Replace the current account with this save (",
    " personagens)? Dá para desfazer depois.": " characters)? You can undo it later.",
    "Não consegui importar: ": "Could not import: ",
    "Fases liberadas (abra as Expedições de novo)": "Stages unlocked (reopen Expeditions)",
    "Fases com as regras normais": "Stages back to normal rules",
    "Não consegui ler a lista de itens": "Could not read the item list",
    "Save exportado: ": "Save exported: ",
    "Qualidade": "Quality",
    "Refino +": "Refine +",
    "Nível": "Level",
    "Quantidade": "Quantity",
    "Atributos pensados para": "Stats rolled for",
    "Criar": "Create",
    "Liberar só o visual": "Unlock look only",
    "Você tem: ": "You have: ",
    "Adicionar": "Add",
    "Visual já liberado": "Look already unlocked",
    "Visual ainda não liberado": "Look not unlocked yet",
    "Liberar visual": "Unlock look",
    "Você já tem este pet (intimidade ": "You already have this pet (intimacy ",
    "Você ainda não tem este pet": "You don't have this pet yet",
    "Intimidade máxima": "Max intimacy",
    "Adotar": "Adopt",
    "Já equipado em ": "Already equipped on ",
    "Equipar em ": "Equip on ",
    "(adota o pet também)": "(adopts the pet too)",
    "Este item só aparece dentro das partidas (poções e afins) ou é só decorativo: não fica no inventário da conta.": "This item only exists inside runs (potions and the like) or is decorative: it does not go to the account inventory.",
    "Editor de atributos indisponível nesta versão.": "Stat editor unavailable in this version.",
    "Atributos (sorteados pelo gerador do jogo; mude à vontade):": "Stats (rolled by the game's generator; change them freely):",
    "ataque básico": "basic attack",
    "+ atributo": "+ stat",
    "Sortear de novo": "Reroll",
    "Gerador de itens do jogo não carregou: recarregue a página": "The game's item generator did not load: reload the page",
    "Visual de ": "Look ",
    " liberado": " unlocked",
    " com intimidade máxima": " with max intimacy",
    " equipado em ": " equipped on ",
    "Carregando a lista de itens… abra de novo em um instante": "Loading the item list… open it again in a moment",
    "Kafra e Pó definidos": "Kafra and Dust set",
    "Status de ": "Stats of ",
    " zerados": " reset",
    "Perks definidos": "Perks set",
    "Pendentes descartados": "Pending changes discarded",
    "Não há nada para desfazer": "Nothing to undo"
  };
  var RE_EN = new RegExp(Object.keys(EN).sort(function (a, b) { return b.length - a.length; }).map(function (k) {
    var e = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return (/^[\p{L}\p{N}]/u.test(k) ? '(?<![\\p{L}\\p{N}])' : '') + e + (/[\p{L}\p{N}]$/u.test(k) ? '(?![\\p{L}\\p{N}])' : '');
  }).join('|'), 'gu');
  function ingles() { return !/^pt/i.test(document.documentElement.lang || navigator.language || ''); }
  function T(s) { return ingles() && typeof s === 'string' ? s.replace(RE_EN, function (k) { return EN[k]; }) : s; }
  function traduzir(no) {
    if (!no || !ingles()) return;
    if (no.nodeType === 3) { var t = T(no.nodeValue); if (t !== no.nodeValue) no.nodeValue = t; return; }
    if (no.nodeType !== 1) return;
    ['placeholder', 'title'].forEach(function (a) { var v = no.getAttribute(a); if (v) { var t = T(v); if (t !== v) no.setAttribute(a, t); } });
    for (var c = no.firstChild; c; c = c.nextSibling) traduzir(c);
  }
  function observar(raiz) {
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { if (m.type === 'characterData') traduzir(m.target); else m.addedNodes.forEach(traduzir); });
    }).observe(raiz, { childList: true, subtree: true, characterData: true });
  }
  var KEY = 'ro-admin.pendente', UNDO = 'ro-admin.desfazer', FASES = 'ro-admin.fases', P = 'ro-survivors.';
  var KEYS = ['account.v1', 'characters.v1', 'achievements.v1', 'cosmetics.v1', 'pets.v1'];

  function rd(k, d) { try { var v = localStorage.getItem(P + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function wr(k, v) { localStorage.setItem(P + k, JSON.stringify(v)); }
  function dumpTudo() {
    var o = {};
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf('ro-survivors') === 0 && k.indexOf('.blackbox.') < 0) o[k] = localStorage.getItem(k); }
    return o;
  }
  function restaurar(o) {
    Object.keys(dumpTudo()).forEach(function (k) { localStorage.removeItem(k); });
    for (var k in o) if (o[k] != null) localStorage.setItem(k, o[k]);
  }
  function pendentes() { try { var o = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(o) ? o : []; } catch (e) { return []; } }

  function aplicar(op) {
    if (op.t === 'replace') return restaurar(op.data);
    if (op.t === 'char') {
      var chars = rd('characters.v1', []);
      chars.forEach(function (c) { if (c.id === op.id) for (var k in op.set) c[k] = op.set[k]; });
      return wr('characters.v1', chars);
    }
    if (op.t === 'perks') {
      var ach = rd('achievements.v1', {});
      ach.perks = Object.assign(ach.perks || {}, op.v);
      return wr('achievements.v1', ach);
    }
    if (op.t === 'cos') {
      var cs = rd('cosmetics.v1', { owned: [], worn: {} });
      cs.owned = cs.owned || [];
      op.ids.forEach(function (id) { if (cs.owned.indexOf(id) < 0) cs.owned.push(id); });
      return wr('cosmetics.v1', cs);
    }
    if (op.t === 'pet') {
      var pt = rd('pets.v1', { pets: {} });
      pt.pets = pt.pets || {};
      var cur = pt.pets[op.id] || { at: Date.now() };
      cur.intimacy = Math.max(cur.intimacy || 0, op.intimacy);
      if (op.acc) cur.acc = true;
      pt.pets[op.id] = cur;
      return wr('pets.v1', pt);
    }
    var acc = rd('account.v1', { inventory: [], cards: {}, kafra: 0, materials: {}, unlocks: [] });
    acc.cards = acc.cards || {}; acc.materials = acc.materials || {}; acc.inventory = acc.inventory || [];
    if (op.t === 'kafra') acc.kafra = op.v;
    else if (op.t === 'dust') acc.dust = op.v;
    else if (op.t === 'mat') { if (op.v > 0) acc.materials[op.id] = op.v; else delete acc.materials[op.id]; }
    else if (op.t === 'mat+') acc.materials[op.id] = (acc.materials[op.id] || 0) + op.n;
    else if (op.t === 'card') acc.cards[op.id] = (acc.cards[op.id] || 0) + op.n;
    else if (op.t === 'items') acc.inventory = acc.inventory.concat(op.items);
    else return;
    wr('account.v1', acc);
  }

  // 1) antes do jogo: aplica o que ficou pendente (guardando como estava, para desfazer)
  try {
    var ops = pendentes();
    if (ops.length) {
      localStorage.removeItem(KEY);
      if (ops[0].t === 'undo') {
        var snap = JSON.parse(localStorage.getItem(UNDO) || 'null');
        // copia antiga (versao anterior do painel) guardava so algumas chaves, sem o prefixo
        if (snap && Object.keys(snap).some(function (k) { return k.indexOf('ro-survivors') !== 0; })) {
          KEYS.forEach(function (k) { if (snap[k] != null) localStorage.setItem(P + k, snap[k]); else localStorage.removeItem(P + k); });
        } else if (snap) restaurar(snap);
        localStorage.removeItem(UNDO);
      } else {
        localStorage.setItem(UNDO, JSON.stringify(dumpTudo()));
        ops.forEach(aplicar);
      }
      console.info('[admin] mudanças aplicadas:', ops.length);
    }
  } catch (e) { console.warn('[admin] erro aplicando mudanças:', e); }

  if (typeof document === 'undefined') return; // (teste fora do navegador)
  // pede ao navegador para nao apagar os dados do site (o save) quando faltar espaco no aparelho
  try { navigator.storage.persist().catch(function () { }); } catch (e) { }

  // 2) o painel
  var QUAL = ['Comum', 'Incomum', 'Raro', 'Épico', 'Lendário', 'Relic'];
  var PERKS = [['reroll', 'Reroll'], ['reroll_card', 'Reroll de carta'], ['focus', 'Focus'], ['banish', 'Banish'], ['banish_up', 'Banish +']];
  var MATS = { 984: 1, 985: 1, 1010: 1, 1011: 1, 6481: 1, 11723: 1, 22682: 1 };
  var SLOT = { weapon: 'Arma', shield: 'Escudo', armor: 'Armadura', garment: 'Capa', shoes: 'Sapatos', head_top: 'Chapéu (topo)', head_mid: 'Chapéu (meio)', head_low: 'Chapéu (baixo)', acc: 'Acessório' };
  var CAT = { equip: 'Equipamento', card: 'Carta', cos: 'Cosmético', pet: 'Pet (ovo)', petacc: 'Acessório de pet', mat: 'Material', outro: 'Só referência' };
  var FILTROS = [['all', 'Todos'], ['equip', 'Equipamentos'], ['weapon', '· Armas'], ['shield', '· Escudos'], ['armor', '· Armaduras'], ['garment', '· Capas'],
    ['shoes', '· Sapatos'], ['head', '· Chapéus'], ['acc', '· Acessórios'], ['card', 'Cartas'], ['cos', 'Cosméticos'], ['pet', 'Pets'], ['petacc', 'Acessórios de pet'],
    ['mat', 'Materiais'], ['outro', 'Outros (só referência)']];
  var manifest = null, itens = [], sel = null;

  var css = '#adm-btn{position:fixed;left:0;top:38%;z-index:2147483000;writing-mode:vertical-rl;transform:rotate(180deg);' +
    'background:#c0392b;color:#fff;border:0;border-radius:0 8px 8px 0;padding:10px 5px;font:800 12px Nunito,sans-serif;letter-spacing:1px;cursor:pointer;opacity:.85}' +
    '#adm-btn:hover{opacity:1}#adm{position:fixed;inset:0;z-index:2147483001;background:rgba(20,30,55,.45);display:flex;align-items:center;justify-content:center}' +
    '#adm.hide{display:none}#adm .box{width:min(900px,96vw);height:min(760px,92vh);display:flex;flex-direction:column;background:#f4f7fd;border:1px solid #9fb3dc;' +
    'border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:600 13px/1.4 Nunito,sans-serif;color:#2b3a55}' +
    '#adm header{display:flex;align-items:center;gap:8px;padding:10px 14px;background:linear-gradient(#5d84cf,#3f66b3);color:#fff;border-radius:14px 14px 0 0;font-weight:800;font-size:15px}' +
    '#adm header small{opacity:.8;font-weight:600}#adm header .x{margin-left:auto;background:none;border:0;color:#fff;font-size:20px;cursor:pointer}' +
    '#adm nav{display:flex;gap:4px;padding:8px 14px 0;border-bottom:1px solid #d6e0f2}#adm nav button{font:inherit;font-weight:800;border:0;background:none;padding:6px 12px;border-radius:8px 8px 0 0;color:#5b6b88;cursor:pointer}' +
    '#adm nav button.on{background:#fff;color:#3b6cb7;box-shadow:0 -1px 0 #d6e0f2 inset}#adm .tab{display:none;flex:1;min-height:0}#adm .tab.on{display:flex}' +
    '#adm .scroll{overflow:auto;padding:4px 14px;flex:1}#adm section{border-bottom:1px solid #d6e0f2;padding:10px 0}#adm h3{margin:0 0 6px;font-size:13px;color:#3b6cb7}' +
    '#adm .row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:4px 0}#adm input,#adm select{font:inherit;padding:4px 6px;border:1px solid #b9c7e3;border-radius:6px;background:#fff}' +
    '#adm input[type=number]{width:78px}#adm input.wide{flex:1;min-width:160px}#adm button.b{font:inherit;font-weight:800;padding:5px 10px;border:0;border-radius:7px;background:#dfe7f6;color:#2b3a55;cursor:pointer}' +
    '#adm button.b:hover{background:#cdd9f1}#adm button.p{background:#4a86d9;color:#fff}#adm button.p:hover{background:#3b74c4}#adm button:disabled{opacity:.5;cursor:default}' +
    '#adm .muted{color:#6b7a96;font-weight:600;font-size:12px}#adm footer{display:flex;align-items:center;gap:8px;padding:10px 14px;border-top:1px solid #d6e0f2}#adm footer>span{flex:1}' +
    '#adm .ok{color:#2e8b57}#adm .err{color:#c0392b}#adm .cat{flex-direction:column;width:100%}#adm .cat-top{display:flex;gap:6px;padding:10px 14px 6px;align-items:center}' +
    '#adm .cat-main{display:flex;flex:1;min-height:0;gap:10px;padding:0 14px 10px}#adm .grid{flex:1;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;align-content:start}' +
    '#adm .tile{display:flex;align-items:center;gap:6px;text-align:left;background:#fff;border:1px solid #d6e0f2;border-radius:8px;padding:5px;cursor:pointer;font:inherit;color:inherit}' +
    '#adm .tile:hover{border-color:#8fb0e6}#adm .tile.on{border-color:#4a86d9;box-shadow:0 0 0 2px #bcd3f5}#adm .tile img{width:32px;height:32px;object-fit:contain;image-rendering:pixelated;flex:none}' +
    '#adm .tile span{display:block;font-size:12px;line-height:1.2;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}' +
    '#adm .tile small{display:block;color:#7b89a3;font-size:11px}#adm .det{width:300px;flex:none;overflow:auto;background:#fff;border:1px solid #d6e0f2;border-radius:10px;padding:10px}' +
    '#adm .det .big{display:flex;gap:10px;align-items:center}#adm .det .big img{width:56px;height:56px;object-fit:contain;image-rendering:pixelated}#adm .det h4{margin:0;font-size:15px}' +
    '#adm .det .desc{max-height:220px;overflow:auto;margin:8px 0;padding:6px 8px;background:#f4f7fd;border-radius:6px;font-size:12px;color:#4a5a78;white-space:pre-line}#adm .tag{display:inline-block;background:#e6edf9;color:#3b6cb7;border-radius:5px;padding:0 6px;font-size:11px;margin-right:4px}' +
    '@media (max-width:700px){#adm .box{width:100vw;height:100%;max-height:100%;border-radius:0}#adm header{border-radius:0}#adm nav{overflow-x:auto}' +
    '#adm .cat-main{flex-direction:column}#adm .det{width:auto;max-height:46%;flex:none}#adm .grid{grid-template-columns:repeat(auto-fill,minmax(140px,1fr))}' +
    '#adm footer{flex-wrap:wrap}#adm-btn{padding:14px 7px;font-size:13px}}';

  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sem(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function num(id, min, max) {
    var v = Math.floor(Number($(id).value));
    if (!isFinite(v)) throw new Error('número inválido');
    return Math.max(min, Math.min(max, v));
  }
  function R() { return window.__roAdmin || {}; }
  function nome(id, cartas) {
    try { var t = R().kt && R().kt(Number(id)); if (t && !/^#?\d+$/.test(t)) return t; } catch (e) { }
    var m = manifest && (cartas ? manifest.cards : manifest.items)[id];
    return (m && m.name) || ('#' + id);
  }
  function nomePet(p) { try { if (R().Aa) return R().Aa(p.id); } catch (e) { } return p.id; }
  function msg(t, err) { var s = $('adm-msg'); s.textContent = t; s.className = err ? 'err' : 'ok'; }
  function contar() {
    var n = pendentes().length;
    $('adm-pend').textContent = n ? n + ' mudança(s) pendente(s): clique em Aplicar' : 'Nenhuma mudança pendente';
    $('adm-apply').disabled = !n;
  }
  function fila(op, texto) {
    var ops = pendentes().filter(function (o) { return o.t !== 'undo'; });
    ops.push(op);
    localStorage.setItem(KEY, JSON.stringify(ops));
    msg('✓ ' + texto + ' (pendente)');
    contar();
  }
  function personagens() { return rd('characters.v1', []); }
  function optsChar() {
    return personagens().map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.name) + ' (' + esc(c.promotion || c.job) + ', Lv ' + c.level + ')</option>'; }).join('');
  }

  function montar() {
    document.head.appendChild(el('<style>' + css + '</style>'));
    var btn = el('<button id="adm-btn" title="Modo admin">ADMIN</button>');
    var box = el('<div id="adm" class="hide"><div class="box">' +
      '<header>Modo Admin <small>cópia offline</small><button class="x" id="adm-x" title="Fechar">×</button></header>' +
      '<nav><button class="on" data-tab="itens">Itens</button><button data-tab="conta">Conta</button><button data-tab="char">Personagem</button><button data-tab="truques">Truques</button></nav>' +
      // aba Itens: catalogo
      '<div class="tab cat on" id="adm-t-itens"><div class="cat-top"><input id="adm-busca" class="wide" placeholder="Buscar item por nome ou ID…">' +
      '<select id="adm-filtro">' + FILTROS.map(function (f) { return '<option value="' + f[0] + '">' + f[1] + '</option>'; }).join('') + '</select>' +
      '<span class="muted" id="adm-qtd-itens"></span></div><div class="cat-main"><div class="grid" id="adm-grid"></div><div class="det" id="adm-det">' +
      '<div class="muted">Escolha um item na lista.</div></div></div></div>' +
      // aba Conta
      '<div class="tab" id="adm-t-conta"><div class="scroll">' +
      '<section><h3>Conta</h3><div class="row">Pontos Kafra <input id="adm-kafra" type="number" min="0"> Pó <input id="adm-dust" type="number" min="0">' +
      '<button class="b" data-a="conta">Definir</button></div></section>' +
      '<section><h3>Materiais de refino</h3><div id="adm-mats"></div></section>' +
      '<section><h3>Perks das conquistas</h3><div class="row">' + PERKS.map(function (p) { return p[1] + ' <input id="adm-pk-' + p[0] + '" type="number" min="0" max="99">'; }).join(' ') +
      '<button class="b" data-a="perks">Definir</button></div></section></div></div>' +
      // aba Personagem
      '<div class="tab" id="adm-t-char"><div class="scroll"><section><h3>Personagem</h3><div class="row"><select id="adm-char"></select></div>' +
      '<div class="row">Base Lv <input id="adm-lv" type="number" min="1" max="99"> Job Lv <input id="adm-jlv" type="number" min="1" max="99">' +
      '<button class="b" data-a="char">Definir</button><button class="b" data-a="stats">Zerar status</button></div>' +
      '<div class="muted">Zerar status devolve todos os pontos para você redistribuir na ficha. Trocar de classe e Job Lv máximo: botões "dev" na aba de talentos da ficha.</div></section></div></div>' +
      // aba Truques
      '<div class="tab" id="adm-t-truques"><div class="scroll"><section><h3>Fases</h3><div class="row"><label><input id="adm-fases" type="checkbox"> Liberar todas as fases (ignora gearscore, MVP e Job Lv mínimo)</label></div></section>' +
      '<section><h3>Save</h3><div class="row"><button class="b p" data-a="exportar">Exportar save</button>' +
      '<label class="b" style="display:inline-block">Importar save<input id="adm-import" type="file" accept=".json,application/json" hidden></label></div>' +
      '<div class="muted">Exportar baixa um arquivo .json com toda a sua conta (guarde como backup ou leve para outro aparelho). ' +
      'Importar aceita esse arquivo, o progresso.json do PC ou o arquivo da conta do servidor, e substitui a conta inteira (dá para desfazer).</div></section>' +
      '<section><h3>Ferramentas de dev do próprio jogo (já ligadas)</h3><div class="muted">Na ficha do personagem, aba de talentos: botões <b>dev</b> para trocar de classe e Job Lv máximo. ' +
      'Nos cosméticos: <b>Dar todos</b>. Criar personagem libera todas as classes. Resetar especialização sai de graça.</div></section></div></div>' +
      '<footer><span><span id="adm-pend"></span><br><span id="adm-msg"></span></span>' +
      '<button class="b" data-a="undo" title="Volta a conta para antes da última aplicação">Desfazer última</button>' +
      '<button class="b" data-a="limpar">Limpar pendentes</button><button id="adm-apply" class="b p" data-a="aplicar">Aplicar e recarregar</button></footer></div></div>');
    document.body.appendChild(btn);
    document.body.appendChild(box);
    traduzir(btn); traduzir(box); observar(box);
    // o jogo escuta teclado e cliques na janela inteira: nada do painel deve chegar nele
    ['keydown', 'keyup', 'keypress', 'pointerdown', 'pointermove', 'pointerup', 'mousedown', 'wheel', 'touchstart', 'touchmove', 'touchend'].forEach(function (ev) { box.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    btn.onclick = abrir;
    $('adm-x').onclick = function () { box.classList.add('hide'); };
    box.addEventListener('click', function (e) { if (e.target === box) box.classList.add('hide'); });
    box.querySelectorAll('nav button').forEach(function (b) {
      b.onclick = function () {
        box.querySelectorAll('nav button').forEach(function (x) { x.classList.toggle('on', x === b); });
        box.querySelectorAll('.tab').forEach(function (t) { t.classList.toggle('on', t.id === 'adm-t-' + b.getAttribute('data-tab')); });
      };
    });
    $('adm-busca').oninput = desenhar;
    $('adm-filtro').onchange = desenhar;
    $('adm-grid').onclick = function (e) { var t = e.target.closest('.tile'); if (t) escolher(Number(t.getAttribute('data-i'))); };
    $('adm-char').onchange = preencherChar;
    $('adm-import').onchange = function () {
      var f = this.files && this.files[0];
      this.value = '';
      if (!f) return;
      f.text().then(function (t) {
        var d = normalizarSave(JSON.parse(t));
        if (!d['ro-survivors.characters.v1']) throw new Error('Esse arquivo não tem personagens');
        var n = JSON.parse(d['ro-survivors.characters.v1']).length;
        if (!confirm(T('Substituir a conta atual por este save (' + n + ' personagens)? Dá para desfazer depois.'))) return;
        localStorage.setItem(KEY, JSON.stringify([{ t: 'replace', data: d }]));
        location.reload();
      }).catch(function (e) { msg('Não consegui importar: ' + e.message, true); });
    };
    $('adm-fases').onchange = function () {
      if (this.checked) localStorage.setItem(FASES, '1'); else localStorage.removeItem(FASES);
      msg(this.checked ? 'Fases liberadas (abra as Expedições de novo)' : 'Fases com as regras normais');
    };
    box.querySelectorAll('[data-a]').forEach(function (b) {
      b.onclick = function () { try { acao(b.getAttribute('data-a')); } catch (e) { msg(e.message, true); } };
    });
    fetch('assets/manifest.json').then(function (r) { return r.json(); }).then(function (m) { manifest = m; }).catch(function () { msg('Não consegui ler a lista de itens', true); });
  }

  function catalogo() {
    var Ae = R().Ae || {}, cos = R()._a || {}, pets = R().Fo || [], ovo = {}, acess = {}, lista = [];
    pets.forEach(function (p) { if (p.egg) ovo[p.egg] = p; if (p.acc) (acess[p.acc] = acess[p.acc] || []).push(p); });
    Object.keys(manifest.items).forEach(function (id) {
      var it = manifest.items[id], a = Ae[id], c;
      if (a && a.slot) c = { cat: 'equip', sub: a.slot };
      else if (cos[id]) c = { cat: 'cos' };
      else if (ovo[id]) c = { cat: 'pet', pet: ovo[id] };
      else if (acess[id]) c = { cat: 'petacc', pets: acess[id] };
      else if (MATS[id]) c = { cat: 'mat' };
      else c = { cat: 'outro' };
      c.id = Number(id); c.nome = nome(id); c.icon = it.icon; c.desc = it.description || [];
      lista.push(c);
    });
    Object.keys(manifest.cards).forEach(function (id) {
      var cd = manifest.cards[id];
      lista.push({ cat: 'card', id: Number(id), nome: nome(id, true), icon: cd.image, desc: cd.description || [] });
    });
    lista.forEach(function (x) { x.busca = sem(x.nome + ' ' + x.id + ' ' + (manifest.items[x.id] || manifest.cards[x.id] || {}).name); });
    return lista.sort(function (a, b) { return a.nome.localeCompare(b.nome); });
  }

  // aceita: exportado pelo painel / progresso.json do PC (chaves ro-survivors...) ou conta do servidor ({doc:{...}})
  function normalizarSave(o) {
    var r = {}, k;
    if (o && o.doc && typeof o.doc === 'object') { for (k in o.doc) r[k.indexOf('ro-survivors') === 0 ? k : P + k] = String(o.doc[k]); return r; }
    for (k in o) if (k.indexOf('ro-survivors') === 0 && typeof o[k] === 'string') r[k] = o[k];
    return r;
  }

  function exportar() {
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(dumpTudo())], { type: 'application/json' }));
    a.download = 'rune-survivors-save-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    msg('Save exportado: ' + a.download);
  }

  function rotulo(x) { return x.cat === 'equip' ? (SLOT[x.sub] || x.sub) : CAT[x.cat]; }

  function desenhar() {
    var q = sem($('adm-busca').value.trim()), f = $('adm-filtro').value;
    var vis = itens.map(function (x, i) { return [x, i]; }).filter(function (p) {
      var x = p[0];
      if (q && x.busca.indexOf(q) < 0) return false;
      if (f === 'all') return true;
      if (f === 'head') return x.cat === 'equip' && /^head_/.test(x.sub);
      if (SLOT[f]) return x.cat === 'equip' && x.sub === f;
      return x.cat === f;
    });
    $('adm-qtd-itens').textContent = vis.length + (ingles() ? ' of ' : ' de ') + itens.length;
    $('adm-grid').innerHTML = vis.map(function (p) {
      var x = p[0];
      return '<button class="tile' + (sel === p[1] ? ' on' : '') + '" data-i="' + p[1] + '"><img loading="lazy" src="assets/' + esc(x.icon) + '" alt="">' +
        '<div><span>' + esc(x.nome) + '</span><small>#' + x.id + ' · ' + esc(rotulo(x)) + '</small></div></button>';
    }).join('') || '<div class="muted">Nada encontrado.</div>';
  }

  function escolher(i) {
    sel = i;
    var x = itens[i], acc = rd('account.v1', {}), d = $('adm-det'), h = '', tem = '';
    $('adm-grid').querySelectorAll('.tile').forEach(function (t) { t.classList.toggle('on', Number(t.getAttribute('data-i')) === i); });
    if (x.cat === 'equip') {
      h = '<div class="row">Qualidade <select id="adm-q">' + QUAL.map(function (q, k) { return '<option value="' + k + '"' + (k === 4 ? ' selected' : '') + '>' + q + '</option>'; }).join('') + '</select></div>' +
        '<div class="row">Refino +<input id="adm-ref" type="number" min="0" max="10" value="7"> Nível <input id="adm-ilvl" type="number" min="1" max="99" value="40"></div>' +
        '<div class="row">Quantidade <input id="adm-qtd" type="number" min="1" max="20" value="1"></div>' +
        '<div class="row">Atributos pensados para <select id="adm-job">' + optsChar() + '</select></div>' +
        '<div id="adm-afx"></div>' +
        '<div class="row"><button class="b p" data-d="item">Criar</button><button class="b" data-d="visual">Liberar só o visual</button></div>';
    } else if (x.cat === 'card') {
      tem = 'Você tem: ' + ((acc.cards || {})[x.id] || 0);
      h = '<div class="row">Quantidade <input id="adm-n" type="number" min="1" max="99" value="1"><button class="b p" data-d="card">Adicionar</button></div>';
    } else if (x.cat === 'mat') {
      tem = 'Você tem: ' + ((acc.materials || {})[x.id] || 0);
      h = '<div class="row">Quantidade <input id="adm-n" type="number" min="1" max="99999" value="10"><button class="b p" data-d="mat">Adicionar</button></div>';
    } else if (x.cat === 'cos') {
      var own = (rd('cosmetics.v1', {}).owned || []).indexOf(x.id) >= 0;
      tem = own ? 'Visual já liberado' : 'Visual ainda não liberado';
      h = '<div class="row"><button class="b p" data-d="visual"' + (own ? ' disabled' : '') + '>Liberar visual</button></div>';
    } else if (x.cat === 'pet') {
      var pp = (rd('pets.v1', {}).pets || {})[x.pet.id];
      tem = pp ? 'Você já tem este pet (intimidade ' + pp.intimacy + ')' : 'Você ainda não tem este pet';
      h = '<div class="row"><button class="b p" data-d="pet">' + (pp ? 'Intimidade máxima' : 'Adotar') + ' · ' + esc(nomePet(x.pet)) + '</button></div>';
    } else if (x.cat === 'petacc') {
      var pets = rd('pets.v1', {}).pets || {};
      h = x.pets.map(function (p, k) {
        var e = pets[p.id];
        return '<div class="row"><button class="b p" data-d="petacc" data-k="' + k + '"' + (e && e.acc ? ' disabled' : '') + '>' +
          (e && e.acc ? 'Já equipado em ' : 'Equipar em ') + esc(nomePet(p)) + '</button>' + (e ? '' : '<span class="muted">(adota o pet também)</span>') + '</div>';
      }).join('');
    } else {
      h = '<div class="muted">Este item só aparece dentro das partidas (poções e afins) ou é só decorativo: não fica no inventário da conta.</div>';
    }
    d.innerHTML = '<div class="big"><img src="assets/' + esc(x.icon) + '" alt=""><div><h4>' + esc(x.nome) + '</h4><span class="tag">#' + x.id + '</span><span class="tag">' + esc(rotulo(x)) + '</span>' +
      (tem ? '<div class="muted">' + esc(tem) + '</div>' : '') + '</div></div>' + h +
      (x.desc.length ? '<div class="desc">' + esc(x.desc.join('\n')) + '</div>' : '');
    d.querySelectorAll('[data-d]').forEach(function (b) {
      b.onclick = function () { try { criar(x, b.getAttribute('data-d'), Number(b.getAttribute('data-k'))); } catch (e) { msg(e.message, true); } };
    });
    if (x.cat === 'equip') {
      ['adm-q', 'adm-ilvl', 'adm-job'].forEach(function (id) { $(id).onchange = function () { sortearAfx(x); }; });
      sortearAfx(x);
    }
  }

  // ---- editor de atributos (afixos) do item ----
  var afx = null, afxTier = 1;
  function A() { return window.__roAff || {}; }
  function sortearAfx(x) {
    var r = R(), q = num('adm-q', 0, 5), ilvl = num('adm-ilvl', 1, 99);
    var dono = personagens().filter(function (c) { return c.id === $('adm-job').value; })[0];
    afxTier = r.En({ itemId: x.id, ilvl: ilvl });
    afx = r.Sh(q, afxTier, x.id, dono && dono.job);
    desenharAfx();
  }
  function valorPadrao(stat) {
    var a = A(), m = a.m1 ? a.m1(afxTier).mult : 1;
    if (a.Nu && a.Nu[stat]) return a.S8 * m;
    if (a.k1 && a.k1[stat]) return Number((a.k1[stat].base * m).toFixed(3));
    return 0.1;
  }
  function textoAfx(f) { try { var b = A().B8(f); return b ? b.text(1) : ''; } catch (e) { return ''; } }
  function desenharAfx() {
    var a = A(), box = $('adm-afx');
    if (!box) return;
    if (!a.Nu || !a.k1) { box.innerHTML = '<div class="muted">Editor de atributos indisponível nesta versão.</div>'; return; }
    var stats = Object.keys(a.Nu).concat(Object.keys(a.k1));
    box.innerHTML = '<div class="muted" style="margin-top:6px">Atributos (sorteados pelo gerador do jogo; mude à vontade):</div>' + afx.map(function (f, i) {
      var campo = (f.stat === 'skill' || f.stat === a.Gu) ? '<span class="tag">' + (f.stat === 'skill' ? 'skill' : 'ataque básico') + '</span>' :
        '<select data-af="' + i + '">' + stats.map(function (k) { return '<option value="' + k + '"' + (k === f.stat ? ' selected' : '') + '>' + esc(textoAfx({ stat: k, value: valorPadrao(k) }) || k) + '</option>'; }).join('') + '</select>';
      return '<div class="row">' + campo + '<input type="number" step="any" data-av="' + i + '" value="' + f.value + '" style="width:80px">' +
        '<span class="muted" style="flex:1">' + esc(textoAfx(f)) + '</span><button class="b" data-ax="' + i + '">×</button></div>';
    }).join('') + '<div class="row"><button class="b" data-afadd="1">+ atributo</button><button class="b" data-afrol="1">Sortear de novo</button></div>';
    box.querySelectorAll('[data-af]').forEach(function (e) { e.onchange = function () { var f = afx[+e.getAttribute('data-af')]; f.stat = e.value; f.value = valorPadrao(e.value); desenharAfx(); }; });
    box.querySelectorAll('[data-av]').forEach(function (e) { e.onchange = function () { var v = Number(e.value); if (isFinite(v)) afx[+e.getAttribute('data-av')].value = v; desenharAfx(); }; });
    box.querySelectorAll('[data-ax]').forEach(function (e) { e.onclick = function () { afx.splice(+e.getAttribute('data-ax'), 1); desenharAfx(); }; });
    box.querySelector('[data-afadd]').onclick = function () { var k = Object.keys(a.Nu)[0]; afx.push({ stat: k, value: valorPadrao(k) }); desenharAfx(); };
    box.querySelector('[data-afrol]').onclick = function () { sortearAfx(itens[sel]); };
  }

  function criar(x, tipo, k) {
    if (tipo === 'item') {
      var r = R();
      if (!r.Lh || !r.Sh || !r.ig || !r.En) throw new Error('Gerador de itens do jogo não carregou: recarregue a página');
      var q = num('adm-q', 0, 5), ref = num('adm-ref', 0, 10), ilvl = num('adm-ilvl', 1, 99), qtd = num('adm-qtd', 1, 20);
      var dono = personagens().filter(function (c) { return c.id === $('adm-job').value; })[0], novos = [];
      for (var i = 0; i < qtd; i++) {
        var tier = r.En({ itemId: x.id, ilvl: ilvl });
        var it = Object.assign({}, r.Lh(x.id, r.ig(x.id, q)), { quality: q, ilvl: ilvl, tier: tier, affixes: afx ? JSON.parse(JSON.stringify(afx)) : r.Sh(q, tier, x.id, dono && dono.job), isNew: true });
        if (ref) it.refine = ref;
        novos.push(it);
      }
      fila({ t: 'items', items: novos }, qtd + '× ' + x.nome + ' (' + QUAL[q] + (ref ? ' +' + ref : '') + ')');
    } else if (tipo === 'visual') fila({ t: 'cos', ids: [x.id] }, 'Visual de ' + x.nome + ' liberado');
    else if (tipo === 'card') { var n = num('adm-n', 1, 99); fila({ t: 'card', id: String(x.id), n: n }, n + '× ' + x.nome); }
    else if (tipo === 'mat') { var m = num('adm-n', 1, 99999); fila({ t: 'mat+', id: String(x.id), n: m }, '+' + m + ' ' + x.nome); }
    else if (tipo === 'pet') fila({ t: 'pet', id: x.pet.id, intimacy: 1000 }, 'Pet ' + nomePet(x.pet) + ' com intimidade máxima');
    else if (tipo === 'petacc') { var p = x.pets[k]; fila({ t: 'pet', id: p.id, intimacy: 1000, acc: true }, x.nome + ' equipado em ' + nomePet(p)); }
  }

  function preencher() {
    var acc = rd('account.v1', {});
    $('adm-kafra').value = acc.kafra || 0;
    $('adm-dust').value = acc.dust || 0;
    var mats = {};
    Object.keys(MATS).concat(Object.keys(acc.materials || {})).forEach(function (id) { mats[id] = nome(id); });
    $('adm-mats').innerHTML = Object.keys(mats).map(function (id) {
      return '<div class="row"><span style="min-width:170px">' + esc(mats[id]) + ' <span class="muted">#' + id + '</span></span>' +
        '<input type="number" min="0" data-mat="' + id + '" value="' + ((acc.materials || {})[id] || 0) + '"><button class="b" data-mset="' + id + '">Definir</button></div>';
    }).join('');
    $('adm-mats').querySelectorAll('[data-mset]').forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-mset'), v = Math.max(0, Math.floor(Number($('adm-mats').querySelector('[data-mat="' + id + '"]').value)) || 0);
        fila({ t: 'mat', id: id, v: v }, mats[id] + ' = ' + v);
      };
    });
    var perks = (rd('achievements.v1', {}).perks) || {};
    PERKS.forEach(function (p) { $('adm-pk-' + p[0]).value = perks[p[0]] || 0; });
    $('adm-fases').checked = localStorage.getItem(FASES) === '1';
    var atual = $('adm-char').value;
    $('adm-char').innerHTML = optsChar();
    if (atual) $('adm-char').value = atual;
    preencherChar();
    contar();
  }

  function preencherChar() {
    var c = personagens().filter(function (x) { return x.id === $('adm-char').value; })[0];
    if (!c) return;
    $('adm-lv').value = c.level;
    $('adm-jlv').value = c.jobLevel;
  }

  function abrir() {
    $('adm').classList.remove('hide');
    traduzir($('adm-btn')); traduzir($('adm')); // o jogo define o idioma depois que o painel e montado
    if (!manifest) return msg('Carregando a lista de itens… abra de novo em um instante', true);
    if (!itens.length || (!itens.some(function (x) { return x.cat === 'equip'; }) && R().Ae)) { itens = catalogo(); desenhar(); } // o jogo pode terminar de carregar depois do painel
    preencher();
    if (sel !== null) escolher(sel);
  }

  function acao(a) {
    if (a === 'conta') {
      fila({ t: 'kafra', v: num('adm-kafra', 0, 999999999) }, 'Kafra = ' + $('adm-kafra').value);
      fila({ t: 'dust', v: num('adm-dust', 0, 999999999) }, 'Kafra e Pó definidos');
    } else if (a === 'char') {
      var cs = { level: num('adm-lv', 1, 99), exp: 0 };
      var jl = num('adm-jlv', 1, 99), c = personagens().filter(function (x) { return x.id === $('adm-char').value; })[0];
      try { if (R().Wi && c) jl = Math.min(jl, R().Wi(c.job)); } catch (e) { }
      cs.jobLevel = jl; cs.jobExp = 0;
      fila({ t: 'char', id: $('adm-char').value, set: cs }, (c ? c.name : 'Personagem') + ': Base Lv ' + cs.level + ', Job Lv ' + jl);
    } else if (a === 'stats') {
      var cc = personagens().filter(function (x) { return x.id === $('adm-char').value; })[0];
      fila({ t: 'char', id: $('adm-char').value, set: { stats: { str: 1, agi: 1, vit: 1, int: 1, dex: 1, luk: 1 } } }, 'Status de ' + (cc ? cc.name : 'personagem') + ' zerados');
    } else if (a === 'perks') {
      var v = {};
      PERKS.forEach(function (p) { v[p[0]] = num('adm-pk-' + p[0], 0, 99); });
      fila({ t: 'perks', v: v }, 'Perks definidos');
    } else if (a === 'exportar') {
      exportar();
    } else if (a === 'limpar') {
      localStorage.removeItem(KEY); msg('Pendentes descartados'); contar();
    } else if (a === 'undo') {
      if (!localStorage.getItem(UNDO)) throw new Error('Não há nada para desfazer');
      localStorage.setItem(KEY, JSON.stringify([{ t: 'undo' }]));
      location.reload();
    } else if (a === 'aplicar') {
      location.reload();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
