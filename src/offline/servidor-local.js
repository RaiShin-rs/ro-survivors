import {
  JEWEL_BREAK_DUST,
  JEWEL_CRAFT_DUST,
  JEWEL_CRAFT_KAFRA,
  JEWEL_QUALITY_ODDS,
  jewelSlotCount,
  parseJewelKey,
} from "../joias/joias.js";
import { PETS, petName } from "../pets/pets.js";
import { itemTier } from "../fases/fases.js";
import { createItem, loadAccount, maxJobLevel, saveAccount } from "../conta/conta-e-personagens.js";
import {
  BALLS,
  BALL_BOSS_CARDS,
  BALL_FRAGMENTS,
  FESTIVAL_CONFIG,
  ballCosmetics,
} from "../interface/minimapa.js";
import { closeSkillPicker, hidePanel } from "../interface/escolha-de-cartas.js";
import { game, onGameOver } from "../jogo.js";
import { itemName } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { HEADGEAR, loadCosmetics, namespacedKey, saveCosmetics } from "../dados/fases-e-save.js";
import { ITEMS, WX } from "../dados/itens.js";
import { CARDS } from "../dados/cartas.js";
import { QUALITIES } from "../itens/qualidades.js";
import { rollAffixes } from "../itens/afixos.js";

function __roOp(a) {
  return a.op === "gacha" || a.op === "incense" ? __roGacha(a) : __roJoia(a);
}
function __roFalta() {
  throw new Error(translate("Ya no tienes lo necesario para hacerlo."));
}
function __roJoia(a) {
  const account = loadAccount(),
    J = (account.jewels = account.jewels ?? {}),
    falta = __roFalta;
  if (a.op === "jcraft") {
    if (
      !parseJewelKey(a.spec + ".0") ||
      (account.dust ?? 0) < JEWEL_CRAFT_DUST ||
      (account.kafra ?? 0) < JEWEL_CRAFT_KAFRA
    )
      falta();
    account.dust -= JEWEL_CRAFT_DUST;
    account.kafra -= JEWEL_CRAFT_KAFRA;
    let r = Math.random() * 100,
      q = 0;
    while (q < 4 && (r -= JEWEL_QUALITY_ODDS[q]) >= 0) q++;
    const key = a.spec + "." + q;
    J[key] = (J[key] ?? 0) + 1;
    saveAccount(account);
    return { key };
  }
  if (a.op === "jbreak") {
    let g = 0;
    for (const [k, n] of a.jewels) {
      const j = parseJewelKey(k);
      if (!j || !(n > 0) || (J[k] ?? 0) < n) falta();
      g += JEWEL_BREAK_DUST[j.quality] * n;
    }
    for (const [k, n] of a.jewels) {
      J[k] -= n;
      if (!(J[k] > 0)) {
        delete J[k];
      }
    }
    account.dust = (account.dust ?? 0) + g;
    saveAccount(account);
    return { dust: g };
  }
  const it = account.inventory.find((i) => i.uid === a.uid),
    hole = a.hole;
  if (!it || !Number.isInteger(hole) || hole < 0 || hole >= jewelSlotCount(it.tier, it.quality)) falta();
  if (a.op === "jset") {
    if (!parseJewelKey(a.key) || !(J[a.key] > 0)) falta();
    if (!(--J[a.key] > 0)) {
      delete J[a.key];
    }
    (it.jewels = it.jewels ?? [])[hole] = a.key;
  } else {
    if (!(it.jewels && it.jewels[hole])) falta();
    it.jewels[hole] = null;
  }
  saveAccount(account);
  return {};
}
const __roGK = "ro-survivors.offline-gacha";
function __roG() {
  let g = null;
  try {
    g = JSON.parse(localStorage.getItem(namespacedKey(__roGK)));
  } catch (err) {}
  return g && Array.isArray(g.balls) ? g : { balls: [0, 0, 0], incense: 0 };
}
function __roBall(b) {
  const g = __roG();
  g.balls[b] = (g.balls[b] || 0) + 1;
  localStorage.setItem(namespacedKey(__roGK), JSON.stringify(g));
}
function __roGacha(a) {
  const g = __roG(),
    frags = () => {
      const materials = loadAccount().materials;
      return BALL_FRAGMENTS.map((ballFragment) => materials[ballFragment] ?? 0);
    };
  if (a.op === "info") return { balls: g.balls, incense: g.incense ?? 0 };
  const ball = a.ball,
    count = a.count ?? 1,
    account = loadAccount();
  if (!BALLS.includes(ball) || !Number.isInteger(count) || count < 1) __roFalta();
  if (a.op === "incense") {
    const need = FESTIVAL_CONFIG.incense[ball] * count;
    if ((account.materials[BALL_FRAGMENTS[ball]] ?? 0) < need) __roFalta();
    account.materials[BALL_FRAGMENTS[ball]] -= need;
    if (!(account.materials[BALL_FRAGMENTS[ball]] > 0)) {
      delete account.materials[BALL_FRAGMENTS[ball]];
    }
    saveAccount(account);
    g.incense = (g.incense ?? 0) + count;
    localStorage.setItem(namespacedKey(__roGK), JSON.stringify(g));
    return { incense: g.incense, frags: frags() };
  }
  if ((g.balls[ball] ?? 0) < count) __roFalta();
  g.balls[ball] -= count;
  // cosmeticos pelo mesmo caminho do resto do jogo (com conta, vao para o save da nuvem)
  const cs = loadCosmetics();
  const pool = ballCosmetics(ball),
    cards = BALL_BOSS_CARDS[ball].filter((x) => CARDS[x]),
    got = [];
  for (let i = 0; i < count; i++) {
    if (cards.length && (!pool.length || Math.random() < 0.03)) {
      const id = cards[(Math.random() * cards.length) | 0];
      account.cards[id] = (account.cards[id] ?? 0) + 1;
      got.push({ kind: "card", id });
      continue;
    }
    const id = pool[(Math.random() * pool.length) | 0],
      dup = cs.owned.includes(id);
    if (dup) {
      account.materials[BALL_FRAGMENTS[ball]] = (account.materials[BALL_FRAGMENTS[ball]] ?? 0) + 1;
    } else {
      cs.owned.push(id);
    }
    got.push({ kind: "cosmetic", id, dup });
  }
  saveCosmetics(cs);
  saveAccount(account);
  localStorage.setItem(namespacedKey(__roGK), JSON.stringify(g));
  return { balls: g.balls, frags: frags(), got };
}
function __roPS(ch, sl, dt, nm) {
  const K = "ro-survivors.offline-presets";
  let all = {};
  try {
    all = JSON.parse(localStorage.getItem(K)) || {};
  } catch (err) {}
  const L = (all[ch] = all[ch] || []);
  if (sl === undefined) return L;
  if (sl < 0) delete all[ch];
  else {
    const p = L.find((x) => x.slot === sl);
    if (arguments.length > 3) {
      if (p) {
        if (nm) {
          p.name = nm;
        } else {
          delete p.name;
        }
      }
    } else if (dt) {
      if (p) {
        p.data = dt;
        p.at = Date.now();
      } else {
        L.push({ slot: sl, at: Date.now(), data: dt });
      }
    } else all[ch] = L.filter((x) => x.slot !== sl);
  }
  localStorage.setItem(K, JSON.stringify(all));
  return nm ?? null;
}
function __roEnd(e) {
  if (e !== game || e.state === "over") return;
  if (e.closeAt >= 0) return e.finishLoot();
  if (e.infinite && e.hordeRound >= 1) {
    e.hordeEnd = true; // horda infinita: termina como vitoria, com o tempo normal para recolher o saque
    return;
  }
  closeSkillPicker();
  hidePanel("skill-tip");
  e.state = "over";
  onGameOver(false, true);
}
if (window.__rsTeste === 1 || (window.__rsOnline !== 1 && window.__rsOffline !== 1)) window.__roAdmin = {
  Lh: createItem,
  ig: WX,
  Sh: rollAffixes,
  En: itemTier,
  Ae: ITEMS,
  Ue: QUALITIES,
  Wi: maxJobLevel,
  kt: itemName,
  Aa: petName,
  _a: HEADGEAR,
};
try {
  if (window.__roAdmin) window.__roAdmin.Fo = PETS;
} catch (err) {}

export { __roBall, __roEnd, __roGacha, __roOp, __roPS };
