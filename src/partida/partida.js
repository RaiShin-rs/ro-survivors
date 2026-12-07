import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { l_ } from "../seguranca/copia-oficial.js";
import { Kl, L5, Yn, _s, f_, fw, m_, parseJewelKey } from "../joias/joias.js";
import { $n, U_, oo, un } from "../pets/pets.js";
import { Ch, xn } from "../fases/fases.js";
import { Iw } from "../conta/conta-e-personagens.js";
import { BOSS_BALL, Fc, Xs } from "../interface/minimapa.js";
import { d6, p6, u6, xy } from "../seguranca/anti-bot.js";
import { B4, Ux } from "../rede/manutencao.js";
import { session } from "../rede/servidor.js";
import { inputAxes } from "../seguranca/entrada-confiavel.js";
import { _T, qT, yN } from "../interface/navegacao-wiki-torre.js";
import { IT } from "../fases/teleportes.js";
import { Cu, DEFAULT_TUNE, Dr, Oi, SN, Sn, _2 } from "../fases/dificuldade.js";
import { Fs } from "../efeitos/petalas.js";
import { tF } from "../fases/mecanicas.js";
import { Ec, S1 } from "../monstros/ataques-de-chefes.js";
import { $p, Au, Ep, Sz, nA, oA } from "../monstros/chefes.js";
import { Vc, Wz } from "../torre/torre-sem-fim.js";
import { dS, uS } from "../cenario/clima.js";
import { Pp, hH, hS, mS, pS } from "../efeitos/vinheta.js";
import { gH } from "../efeitos/zona.js";
import { EH } from "../efeitos/corrente.js";
import { jH } from "../efeitos/escudo-de-energia.js";
import { RH } from "../efeitos/folhas.js";
import { JH, M1 } from "../pets/falas.js";
import { wS } from "../dados/elementos.js";
import { C8 } from "../historia/capitulo-haru.js";
import { I8 } from "../historia/casamento.js";
import {
  B8,
  D8,
  Dn,
  EA,
  F8,
  Fp,
  G8,
  GS,
  H8,
  HS,
  Hp,
  JS,
  K8,
  KS,
  N8,
  O8,
  QS,
  R8,
  U8,
  US,
  V8,
  VS,
  WS,
  XS,
  YS,
  ZS,
  aM,
  eM,
  o0,
  tM,
  z8,
  zp,
} from "./constantes.js";
import { __roBall } from "../_ordem/jogo.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { settings } from "../config/preferencias.js";
import { TILE, assets, audio, fullItemName, itemName } from "../motor/recursos.js";
import { JY, PX_PER_METER, XY, cameraRig } from "../motor/camera.js";
import { formatDecimal, translate, translateText } from "../i18n/traducao.js";
import { isTouchDevice, oX } from "../motor/controle-por-toque.js";
import { rX } from "../motor/cena.js";
import { SheetSprite } from "../motor/sprite-animado.js";
import { Xu_2 as Xu, groundRing } from "../efeitos/circulos-magicos.js";
import { UG, cX, dX, hX, lX, lightningStrike, mX, uX } from "../efeitos/raios-desenho.js";
import { pX, sP } from "../efeitos/moedas-e-sombras.js";
import { Qp, f6_2 as f6 } from "../efeitos/poses.js";
import { c1, hooks } from "../efeitos/escudos-e-faiscas.js";
import { Wd, jobInfo } from "../dados/classes.js";
import { MONSTERS, yX } from "../dados/monstros.js";
import { MX, STAGE_SCRIPTS, SX, _X, isDevMode, lO, mO_2 as mO, xX } from "../dados/fases-e-save.js";
import { MONSTER_CARD } from "../dados/cartas.js";
import { $X, DROP_TABLES } from "../dados/drops.js";
import { JX, QX, XX } from "../dados/bonus-de-status.js";
import {
  GV,
  XV,
  detAtan2,
  detCos,
  detPow,
  detSin,
  nextRandom,
  random,
} from "../motor/sprite-de-personagem.js";
import { _w_2 as _w, cJ, fJ, gJ, hJ, mJ, of, pJ, tf, uJ, vJ, vecLength } from "../entidades/atores.js";
import { AJ, CJ, MJ, MU_2 as MU, SJ, TJ, bJ, kJ, wJ, xJ } from "../regras/status-do-jogador.js";
import {
  CU_2 as CU,
  FJ,
  Jb_2 as Jb,
  LJ,
  LU_2 as LU,
  Mi,
  QUALITIES,
  RJ,
  TU_2 as TU,
  XP,
  ml_2 as ml,
  qJ,
  w1,
  zJ,
  zU,
} from "../itens/qualidades.js";
import { ZP, kr } from "../habilidades/base.js";
import { NJ, fxSprite } from "../habilidades/tipo-zeny.js";
import {
  GJ,
  T0_2 as T0,
  anchorTo,
  burstParticles,
  effectAt,
  fxTexture,
  hm,
  p8,
  uc_2 as uc,
  x8_2 as x8,
} from "../dados/atributos.js";
import { rollAffixes } from "../itens/afixos.js";
import { D0, JJ } from "../efeitos/pocoes.js";
import { POTIONS } from "../dados/pocoes.js";
import {
  Mk,
  QJ,
  Z8,
  ZJ,
  _7,
  a7,
  aQ,
  e7,
  eQ,
  h7,
  i7,
  m7,
  n7,
  nQ,
  o7,
  oQ,
  p7,
  r7,
  rQ,
  ru,
  s7,
  sQ,
  t7,
  tQ,
  w7,
  x7,
} from "../regras/melhorias.js";
import { iQ, lQ, nM } from "../habilidades/parametros.js";
import { P7, _d_2 as _d, k7 } from "../habilidades/cartas-de-skill.js";
import { cQ, dQ, hQ, kp_2, mQ, uQ } from "../regras/divindades.js";
import { fQ, gQ, pQ, rT, vQ } from "../efeitos/raios.js";
import { bQ } from "../efeitos/tornado.js";
import { xT_2 as xT, yM } from "../efeitos/sagrado.js";
import { SKILLS } from "../habilidades/registro.js";
import {
  AQ,
  CQ,
  KT_2 as KT,
  MQ,
  SQ,
  X9_2 as X9,
  _Q,
  cC_2 as cC,
  fc,
  wQ,
  xQ,
} from "../habilidades/vending-e-classes-extras.js";
import { TQ, kQ, zQ } from "../habilidades/conjuracao.js";
import { BASIC, vy } from "../talentos/arvores.js";
import { jh, vC } from "../talentos/arqueiro.js";

let di = EA;
const sM = 1024;
let on = new Int32Array(4097);
let Gp = new Int32Array(1024);
let Id = new Int32Array(1024);
const Rd = [];
let nM_2 = 0;
let oM = 0;
let ui = 0;
let Bd = 0;
const W8 = 3;
const X8 = { id: "potion", rank: 0, isNew: false, rarity: 0 };
const i0 = 90;
const Y8 = 320;
const J8 = 350;
const iM = 60;
const r0 = 120;
const Q8 = { high: 140, mid: 70, low: 25 };
const Z8_2 = { high: 10, mid: 4, low: 0 };
const e7_2 = { high: 120, mid: 60, low: 25 };
const rM = 30;
const lM = 0.2;
const cM = 0.5;
const mr = 35;
const t7_2 = TQ();
const Up = 7;
const dc = 900;
const a7_2 = 12160255;
const s7_2 = 14;
const dM = 1;
const n7_2 = dc * 0.85 * (dc * 0.85);
const _l = 1024;
const $1 = 30;
const pctInt = (a) => `${Math.round(a * 100)}%`;
const o7_2 = 0.2;
const i7_2 = 0.75;
const r7_2 = 0.5;
const l7 = 0.3;
const c7 = 1;
const uM = ["arrow_shower", "arrow_rain", "arrow_repel"];
const d7 = {
  damage: { color: 16738877, text: (a) => translateText(`+${pctInt(a)} de daño`) },
  morale: { color: 16756794, text: (a) => translateText(`+${pctInt(a)} de daño (moral)`) },
  ambush: { color: 12094176, text: (a) => translateText(`+${pctInt(a)} de daño (emboscada)`) },
  dodgeDmg: { color: 12099816, text: (a) => translateText(`+${pctInt(a)} de daño (esquiva)`) },
  speed: { color: 7339976, text: (a) => translateText(`+${pctInt(a)} de velocidad`) },
  lifesteal: {
    color: 16738938,
    text: (a) => translateText(`+${String(Math.round(a * 1e3) / 10).replace(".", ",")}% de robo de vida`),
  },
  flee: { color: 12099816, text: (a) => translateText(`+${pctInt(a)} de Flee`) },
  armor: { color: 12109536, text: (a) => translateText(`+${Math.round(a)} de armadura`) },
  reduction: { color: 16758858, text: (a) => translateText(`-${pctInt(a)} de daño recibido`) },
  soulWard: { color: 13154559, text: (a) => translateText(`-${pctInt(a)} de daño recibido`) },
  brace: { color: 14203274, text: (a) => translateText(`-${pctInt(a)} de daño recibido`) },
  slow: { color: 14203274, text: (a) => translateText(`-${pctInt(a)} de velocidad`) },
  soulCharge: {
    color: 13154559,
    text: (a) => translateText(`+${Math.round(a)} objetivos en el próximo Soul Strike`),
  },
  targets: { color: 16747069, text: (a) => translateText(`+1 objetivo (quedan ${Math.round(a)})`) },
  basicRush: {
    color: 16758858,
    text: (a) =>
      translateText(
        `+${Math.round(a * 100)}% de daño y +${Math.round(a * 100)} de Celeridad en el ataque básico`,
      ),
  },
  regen: { color: 8257405, text: (a) => `+${formatDecimal(a, 1)} HP/s` },
  haste: { color: 16769126, text: (a) => translateText(`+${Math.round(a)} de Celeridad`) },
  adrenaline: {
    color: 16758858,
    text: (a) =>
      translateText(
        `+${Math.round(a)} de Celeridad y +${Math.round(kr.dmg * 100)}% de daño en Fan of Knives, Throw Stone y Sand Attack`,
      ),
  },
  crit: { color: 16769126, text: (a) => translateText(`+${pctInt(a)} de crítico`) },
  agiDex: { color: 16769126, text: (a) => translateText(`+${pctInt(a)} de AGI y de DEX`) },
  windWalk: { color: 13628415, text: (a) => translateText(`Doble casteo seguro (quedan ${Math.round(a)})`) },
  trueSight: {
    color: 16771496,
    text: (a) => translateText(`+${pctInt(Mk)} de perforación y +${pctInt(a)} de daño crítico`),
  },
  immune: { color: 13153535, text: () => translate("Inmune al daño") },
  shadowBasic: {
    color: 11569888,
    text: (a) => translateText(`Ataques básicos al ${Math.round(a * 100)}% de daño`),
  },
  pickup: {
    color: 10148095,
    text: (a) =>
      translateText(
        `+${String(Math.round((a / PX_PER_METER) * 10) / 10).replace(".", ",")} m de radio de recogida`,
      ),
  },
  blessing: { color: 16769162, text: (a) => translateText(`+${pctInt(a)} de daño`) },
  castHaste: { color: 16769162, text: (a) => translateText(`+${pctInt(a)} de rapidez de casteo`) },
  fervor: {
    color: 16763210,
    text: (a) =>
      translateText(`Ataques básicos bendecidos: +${pctInt(xT)} de daño (quedan ${Math.round(a)})`),
  },
  wallRage: { color: 14256730, text: (a) => translateText(`Muro: +${pctInt(a)} de daño`) },
  lastBreath: { color: 16773280, text: (a) => translateText(`Último aliento: +${pctInt(a)} de daño`) },
  bashGuard: {
    color: 14674175,
    text: (a) => translateText(`Guardia del golpe: -${pctInt(a)} de daño recibido`),
  },
  grace: {
    color: 13172672,
    text: (a) => translateText(`Gracia: tu siguiente Heal hace +${pctInt(a * yM)} de daño`),
  },
};
const hM = 520;
const u7 = 1;
const h7_2 = 0.75;
const pM = 7139450;
const mM = 5;
const fM = 1;
const p7_2 = 5e-4;
const m7_2 = 0.1;
const f7 = 0.0025;
const g7 = 944;
const gM = 16751178;
const yM_2 = 11055288;
const y7 = 2 * PX_PER_METER;
const b7 = 0.03;
const v7 = 0.1;
const w7_2 = 600;
const k7_2 = 0.85;
const x7_2 = 1e3;
const S7 = 0.015;
const M7 = 0.15;
const $7 = 30;
const E7 = 45;
const C7 = 0.85;
const T7 = 3;
const A7 = 25;
const L7 = 2;
const l0 = 45;
function Nn(a) {
  return a.elite || !!a.def.boss;
}
const j7 = 0.5;
const bM = 150;
const vM = 4;
const wM = 12;
const P7_2 = 2.5;
const kM = 3.5;
const fr = 1e9;
const xM = 700;
const SM = 6;
const Co = class Co {
  constructor(e, t, s, n, o, i = "prontera") {
    __publicField(this, "app");
    __publicField(this, "world", new Container());
    __publicField(this, "world3d");
    __publicField(this, "entityLayer", new Container());
    __publicField(this, "lure", null);
    __publicField(this, "chargeDmg", 0);
    __publicField(this, "fxLayer", new Container());
    __publicField(this, "warnLayer", new Container());
    __publicField(this, "numberLayer", new Container());
    __publicField(this, "map");
    __publicField(this, "stageId");
    __publicField(this, "script");
    __publicField(this, "mixPool", null);
    __publicField(this, "waveRef", []);
    __publicField(this, "warpFx", []);
    __publicField(this, "warpFxAt", 0);
    __publicField(this, "gate", null);
    __publicField(this, "story", null);
    __publicField(this, "look", null);
    __publicField(this, "promotion", null);
    __publicField(this, "secondJob", false);
    __publicField(this, "storyRewards", null);
    __publicField(this, "storyLoot", []);
    __publicField(this, "spawnHold", false);
    __publicField(this, "waveStart", 0);
    __publicField(this, "camFocus", null);
    __publicField(this, "classDef");
    __publicField(this, "events");
    __publicField(this, "bounds");
    __publicField(this, "player");
    __publicField(this, "enemies", []);
    __publicField(this, "projectiles", []);
    __publicField(this, "pickups", []);
    __publicField(this, "bossBrains", new Map());
    __publicField(this, "fx", []);
    __publicField(this, "numbers", []);
    __publicField(this, "scheduled", []);
    __publicField(this, "dueNow", []);
    __publicField(this, "weapons", []);
    __publicField(this, "casts", []);
    __publicField(this, "claims", []);
    __publicField(this, "aimer", null);
    __publicField(this, "passives", new Map());
    __publicField(this, "passiveRank", new Map());
    __publicField(this, "jobLabel", "");
    __publicField(this, "ext", {});
    __publicField(this, "slots", []);
    __publicField(this, "basicAttack", "");
    __publicField(this, "weaponBasic", "");
    __publicField(this, "stats");
    __publicField(this, "endless", null);
    __publicField(this, "endlessUps", null);
    __publicField(this, "hp");
    __publicField(this, "level", 1);
    __publicField(this, "exp", 0);
    __publicField(this, "expNext", MX(1));
    __publicField(this, "time", 0);
    __publicField(this, "kills", 0);
    __publicField(this, "state", "playing");
    __publicField(this, "pickDeadline", 0);
    __publicField(this, "pendingLevelUps", 0);
    __publicField(this, "autoPick", false);
    __publicField(this, "skillDeityPending", false);
    __publicField(this, "autoChest", false);
    __publicField(this, "afterLevels", null);
    __publicField(this, "bosses", []);
    __publicField(this, "zoom", 1);
    __publicField(this, "god", false);
    __publicField(this, "pickShieldUntil", 0);
    __publicField(this, "pickBubble", null);
    __publicField(this, "hiddenUntil", 0);
    __publicField(this, "buffs", new Map());
    __publicField(this, "hideTotal", 0);
    __publicField(this, "buffAuras", new Map());
    __publicField(this, "stillTime", 0);
    __publicField(this, "keys", new Set());
    __publicField(this, "ambient");
    __publicField(this, "mapEffects");
    __publicField(this, "walk");
    __publicField(this, "atmosphere");
    __publicField(this, "gloom");
    __publicField(this, "hall");
    __publicField(this, "mapFires", []);
    __publicField(this, "touchMove", { x: 0, y: 0 });
    __publicField(this, "mouse", null);
    __publicField(this, "isRotating", () => false);
    __publicField(this, "movePath", null);
    __publicField(this, "grid", new Map());
    __publicField(this, "spawnAcc", 0);
    __publicField(this, "nextBoss", 0);
    __publicField(this, "hordeRound", 0); // horda infinita: rodadas de chefes ja completas
    __publicField(this, "hordeOffset", 0); // atraso (s) da agenda de chefes na rodada atual
    __publicField(this, "hordeEnd", false); // o jogador pediu para encerrar a horda infinita
    __publicField(this, "hostLag", 0);
    __publicField(this, "deathTimer", 0);
    __publicField(this, "closeAt", -1);
    __publicField(this, "lootUntil", -1);
    __publicField(this, "mvpUntil", -1);
    __publicField(this, "rareId", null);
    __publicField(this, "rareAt", null);
    __publicField(this, "rareCalled", false);
    __publicField(this, "rareAsk", null);
    __publicField(this, "rareWait", false);
    __publicField(this, "trapAt", -1);
    __publicField(this, "trapShotAt", -1);
    __publicField(this, "lullUntil", 0);
    __publicField(this, "meteorAcc", 0);
    __publicField(this, "meteorsOn", false);
    __publicField(this, "gemTextures");
    __publicField(this, "loadout");
    __publicField(this, "dmgLog", new Map());
    __publicField(this, "dmgSince", new Map());
    __publicField(this, "dmgMax", new Map());
    __publicField(this, "dotSeen", false);
    __publicField(this, "burnRamp", { n: 0, until: 0 });
    __publicField(this, "runItems", new kp_2());
    __publicField(this, "pulls", []);
    __publicField(this, "bastion", null);
    __publicField(this, "yggdrasil", null);
    __publicField(this, "holyTrails", []);
    __publicField(this, "chargeUntil", 0);
    __publicField(this, "chargeLevel", 0);
    __publicField(this, "fireUntil", 0);
    __publicField(this, "lifestealLeft", 0);
    __publicField(this, "lifestealReset", 0);
    __publicField(this, "zeny", 0);
    __publicField(this, "chestsOpened", 0);
    __publicField(this, "bossKills", 0);
    __publicField(this, "mvpsKilled", []);
    __publicField(this, "mvpDealt", 0);
    __publicField(this, "killsBy", new Map());
    __publicField(this, "coop", null);
    __publicField(this, "incenseNote", null);
    __publicField(this, "perksLeft", { reroll: 0, reroll_card: 0, banish: 0, banish_up: 0, focus: 0 });
    __publicField(this, "upBanned", new Map());
    __publicField(this, "perksMax", {});
    __publicField(this, "banished", new Set());
    __publicField(this, "focused", new Set());
    __publicField(this, "banishedItems", new Set());
    __publicField(this, "focusedItems", new Set());
    __publicField(this, "lastMeatAt", 0);
    __publicField(this, "charExp", new Iw({ level: 1, exp: 0 }));
    __publicField(this, "runLoot", []);
    __publicField(this, "serverLoot", false);
    __publicField(this, "serverDrops", false);
    __publicField(this, "dropCap", null);
    __publicField(this, "onDrop", null);
    __publicField(this, "dropsBy", new Map());
    __publicField(this, "mysteryCards", 0);
    __publicField(this, "easyCards", 0);
    __publicField(this, "bossDrops", new Map());
    __publicField(this, "dropSeed", null);
    __publicField(this, "dropsIdx", new Map());
    __publicField(this, "dropTaken", new Set());
    __publicField(this, "gearOdds", new Map());
    __publicField(this, "discSum", 0);
    __publicField(this, "discKills", 0);
    __publicField(this, "mobLoot", 0);
    __publicField(this, "runCards", []);
    __publicField(this, "runEggs", []);
    __publicField(this, "pet", null);
    __publicField(this, "petTalk", null);
    __publicField(this, "noEgg", new Set(U_()));
    __publicField(this, "revivesUsed", 0);
    __publicField(this, "chestMsgCd", 0);
    __publicField(this, "nextEliteAt", l0);
    __publicField(this, "difficulty", { ...DEFAULT_TUNE });
    __publicField(this, "mobHp", 1);
    __publicField(this, "mobDmg", 1);
    __publicField(this, "t3n", 0);
    __publicField(this, "t3Loot", false);
    __publicField(this, "t3Boss", false);
    __publicField(this, "t3Revenge", false);
    __publicField(this, "t3Totem", false);
    __publicField(this, "t3Caster", false);
    __publicField(this, "t3", null);
    __publicField(this, "eliteEvery", l0);
    __publicField(this, "hordeEvery", r0);
    __publicField(this, "nextHordeAt", r0);
    __publicField(this, "bossArena", false);
    __publicField(this, "openingChest", null);
    __publicField(this, "openingCost", 0);
    __publicField(this, "hand", null);
    __publicField(this, "levelsAfterChest", false);
    __publicField(this, "bankedChests", []);
    __publicField(this, "bankOpen", false);
    __publicField(this, "bankWanted", false);
    __publicField(this, "partyChests", []);
    __publicField(this, "dieSounds", new Map());
    __publicField(this, "cleanup", []);
    __publicField(this, "nextEnvCheck", US);
    __publicField(this, "hitElem", new Map());
    __publicField(this, "stepAcc", 0);
    __publicField(this, "ticks", 0);
    __publicField(this, "runCtx", fJ());
    __publicField(this, "netLeft", null);
    __publicField(this, "netAt", 0);
    __publicField(this, "shakeLeft", 0);
    __publicField(this, "shakeAmp", 0);
    __publicField(this, "levelUpQueued", false);
    __publicField(this, "wings", null);
    __publicField(this, "lastFrame", performance.now());
    __publicField(this, "hpBars", new Map());
    __publicField(this, "playerBar", null);
    __publicField(this, "deterministic", false);
    __publicField(this, "moves", []);
    __publicField(this, "replayMoves", null);
    __publicField(this, "moveTicks", 0);
    __publicField(this, "seed", 0);
    __publicField(this, "checks", []);
    __publicField(this, "netDead", new Set());
    __publicField(this, "netZenyOut", []);
    __publicField(this, "swordLineCache");
    __publicField(this, "lastSiege", -1);
    __publicField(this, "looseSiege", new Map());
    __publicField(this, "looseColdBolt", null);
    __publicField(this, "freeCasters", new Map());
    __publicField(this, "regen5Left", mM);
    __publicField(this, "healShown", 0);
    __publicField(this, "healFlush", fM);
    __publicField(this, "bleedHealLeft", 0);
    __publicField(this, "bleedHealReset", 0);
    __publicField(this, "critFxCount", 0);
    var N, D, R, B, U, z, Y, G;
    this.app = e;
    this.loadout = n;
    this.classDef = t;
    this.events = o;
    this.stageId = i;
    this.script = STAGE_SCRIPTS[i];
    if (!this.script.story && i !== "endless" && this.script.waves.length > 1) {
      this.mixPool = [...new Set(this.script.waves.flatMap((wave) => wave.pool))].filter(
        (O) => MONSTERS[O] && !MONSTERS[O].boss,
      );
      this.waveRef = this.script.waves.map((wave) => {
        const A = wave.pool.map((F) => MONSTERS[F]).filter((F) => F && !F.boss),
          _ = (F) => A.reduce((V, J) => V + J[F], 0) / Math.max(1, A.length);
        return { hp: _("hp"), damage: _("damage"), exp: _("exp") };
      });
    }
    this.map = assets.maps.get(this.script.map);
    const r = this.map.width * TILE,
      l = this.map.height * TILE;
    this.bounds = { x0: Up * TILE, y0: Up * TILE, x1: r - Up * TILE, y1: l - Up * TILE };
    this.world3d = new rX(this.map, document.getElementById("stage"));
    this.ambient = new _T(this.map);
    this.mapEffects = new yN(this.map);
    const walk = this.map.walk;
    this.walk = walk ? new IT(walk.w, walk.h, walk.mask) : null;
    if ((N = this.walk) != null) {
      N.setWarps(this.map.warps);
    }
    this.warpFx = this.map.warps.map((warp) => ({
      x: (warp.from[0] + 0.5) * (TILE / 2),
      y: (warp.from[1] + 0.5) * (TILE / 2),
    }));
    const gate = this.script.gate;
    if (gate && this.walk) {
      const O = (A) => this.map.warps.findIndex((warp) => warp.name === A);
      this.gate = { down: O(gate.down), up: O(gate.up), open: false, crossed: false };
      this.walk.setWarpOpen(this.gate.down, false);
      this.walk.setWarpOpen(this.gate.up, false);
    }
    this.atmosphere = uS(this.map.name) ? new dS(this.world3d, this.map.lights) : null;
    const mood = this.script.mood;
    this.gloom =
      mood === "gloom"
        ? new Pp(this.world3d)
        : mood === "cave" || mood === "sewer" || mood === "sea"
          ? new Pp(this.world3d, mood === "cave" ? hS : mood === "sewer" ? pS : mS, this.map.fires)
          : null;
    if (mood === "sea") {
      this.world3d.useRswGroundLight();
    }
    this.hall = mood === "hall" ? new gH(this.world3d, hH) : null;
    this.mapFires = this.map.fires.map((fire) => ({ ...fire, fx: null }));
    this.entityLayer.sortableChildren = true;
    this.world.addChild(this.fxLayer, this.warnLayer, this.numberLayer);
    e.stage.addChild(this.world);
    if (this.atmosphere) {
      e.stage.addChild(this.atmosphere.view);
    }
    if (this.gloom) {
      e.stage.addChild(this.gloom.view);
    }
    if (this.hall) {
      e.stage.addChild(this.hall.view);
    }
    this.gemTextures = {
      gem_blue: assets.iconTextures.get("gem_blue"),
      gem_yellow: assets.iconTextures.get("gem_yellow"),
      gem_red: assets.iconTextures.get("gem_red"),
      meat: assets.iconTextures.get("meat"),
      zeny: assets.sheet("fx_coin").action("a0").dirs[0][0],
      chest: assets.sheet("chest_wood").action("a0").dirs[0][0],
      magnet: assets.itemTextures.get(g7),
    };
    for (const [key, value] of Object.entries(MONSTERS)) {
      const sprite = value.sprite ?? key;
      if (!assets.manifest.sprites[sprite]) continue;
      const sounds = assets.sheetInfo(sprite).action("die").sounds,
        V = Object.values(sounds)[0];
      if (V) {
        this.dieSounds.set(key, V);
      }
    }
    this.player = new cJ(t, s);
    const start = this.script.story ? (this.script.start ?? this.map.start) : (this.script.start ?? null),
      f = start ? [(start[0] + 0.5) * (TILE / 2), (start[1] + 0.5) * (TILE / 2)] : [r / 2, l / 2];
    [this.player.x, this.player.y] = this.walk ? this.walk.nearestWalkable(f[0], f[1]) : [f[0], f[1]];
    this.entityLayer.addChild(this.player.view);
    const g = (D = this.script.arena) == null ? undefined : D.theme;
    if (g && !Qp) {
      const O =
        (B = (R = this.map.themes) == null ? undefined : R.find((A) => A.id === g)) == null
          ? undefined
          : B.cells;
      if (O) {
        this.world3d.setGroundTheme(O, this.player.x, this.player.y, 0.5);
      }
      this.world3d.setArenaTheme(g);
      this.setStageMood(g);
    }
    if (n.pet) {
      this.pet = new M1(oo(n.pet), this.player.x, this.player.y);
      this.entityLayer.addChild(this.pet.view);
      this.petTalk = new JH(this, this.pet, oo(n.pet));
      this.schedule(1.2, () => {
        var O;
        return (O = this.petTalk) == null ? undefined : O.start();
      });
    }
    this.recomputeStats();
    this.hp = this.stats.maxHp;
    const y = (this.weaponBasic = SQ((U = n.weapon) == null ? undefined : U.wtype)),
      p = (Y = (z = SKILLS[y]) == null ? undefined : z.tags) == null ? undefined : Y.includes("melee");
    this.basicAttack = this.stats.infuse ? (p ? KT : X9) : y;
    this.addWeapon(this.basicAttack, false);
    const weapon = this.weapons.find((weapon2) => weapon2.id === this.basicAttack);
    if (weapon) {
      xQ(weapon, y);
    }
    for (const start2 of n.starts) {
      let weapon2 = this.weapons.find((weapon3) => weapon3.id === start2.skill);
      if (
        (!weapon2 &&
          (G = SKILLS[start2.skill]) != null &&
          G.create &&
          this.slots.length < this.maxSkills &&
          (this.addWeapon(start2.skill), (weapon2 = this.weapons[this.weapons.length - 1])),
        !!weapon2)
      )
        for (; weapon2.rank < start2.level; ) {
          const _ = weapon2.rollUpgrade(this);
          if (!_) break;
          weapon2.applyUpgrade(_);
        }
    }
    for (const O of hooks.start) O(this);
    xy(this);
    const v = (O) => {
        const target = O.target;
        if (
          (target == null ? undefined : target.tagName) === "INPUT" &&
          target.type !== "checkbox" &&
          target.type !== "range"
        )
          return;
        const _ = O.key.toLowerCase();
        this.keys.add(_);
      },
      x = (O) => this.keys.delete(O.key.toLowerCase()),
      k = () => this.keys.clear();
    window.addEventListener("keydown", v);
    window.addEventListener("keyup", x);
    window.addEventListener("blur", k);
    const canvas = e.canvas;
    let E = null;
    this.isRotating = () => E !== null;
    const $ = (ev) => {
        if (ev.button === 2) {
          E = ev.clientX;
        }
      },
      C = (ev) => {
        if (E !== null) {
          cameraRig.targetYaw -= (ev.clientX - E) * 0.005;
          E = ev.clientX;
        }
      },
      L = (O) => {
        if (O.button === 2) {
          E = null;
        }
      },
      T = (ev) => {
        var A, _, F;
        if (ev.target === canvas) return ev.preventDefault();
        if ((_ = (A = ev.target) == null ? undefined : A.closest) != null && _.call(A, "#picker")) {
          ev.preventDefault();
          E = null;
          if ((F = this.mouse) != null) {
            F.release();
          }
        }
      },
      q = (ev) => {
        ev.preventDefault();
        this.zoomBy(GV(-ev.deltaY * 0.001));
      };
    canvas.addEventListener("pointerdown", $);
    window.addEventListener("pointermove", C);
    window.addEventListener("pointerup", L);
    document.addEventListener("contextmenu", T);
    canvas.addEventListener("wheel", q, { passive: false });
    this.mouse = isTouchDevice
      ? null
      : new qT(canvas, this.world3d, e.stage, {
          moveTo: (O, A) => this.moveTo(O, A),
          rotating: () => this.isRotating(),
        });
    const j = isTouchDevice
      ? new oX(canvas, {
          move: this.touchMove,
          rotateBy: (O) => (cameraRig.targetYaw += O),
          zoomBy: (O) => this.zoomBy(O),
          holdKey: (O, A) => (A ? this.keys.add(O) : this.keys.delete(O)),
          tap: (O, A) => {
            const rect = canvas.getBoundingClientRect(),
              ground = this.world3d.pickGround(O - rect.left, A - rect.top);
            if (ground) {
              this.moveTo(ground.x, ground.y);
            }
          },
        })
      : null;
    this.cleanup.push(() => {
      window.removeEventListener("keydown", v);
      window.removeEventListener("keyup", x);
      window.removeEventListener("blur", k);
      canvas.removeEventListener("pointerdown", $);
      window.removeEventListener("pointermove", C);
      window.removeEventListener("pointerup", L);
      document.removeEventListener("contextmenu", T);
      canvas.removeEventListener("wheel", q);
      if (j != null) {
        j.destroy();
      }
    });
    audio.music(this.script.bgm);
    if (this.script.story === "sunken") {
      this.story = new C8(this);
    } else {
      if (this.script.story === "castle") {
        this.story = new I8(this);
      }
    }
    if (n.missingWeapon) {
      setTimeout(
        () => o.onAnnounce(translate("¡Sin {what} no puedes atacar!", { what: translate(n.missingWeapon) })),
        300,
      );
    }
  }
  get waveTime() {
    return Math.max(0, this.time - this.waveStart - this.hostLag);
  }
  get maxSkills() {
    return FJ(this.classDef.rank);
  }
  releaseKeys() {
    this.keys.clear();
  }
  ignite(e, t, s, n = false, o = H8) {
    if (t <= 0) return;
    this.dotSeen = true;
    t *= 1 + this.stats.dotDmg;
    if (this.burnRamp.until > this.time) {
      t *= 1 + this.burnRamp.n * _d.per;
    }
    const i = e.burnUntil > this.time ? e.burnDps * (e.burnUntil - this.time) : 0;
    e.burnDps = (i + t) / o;
    e.burnUntil = this.time + o;
    e.burnSrc = s;
    e.burnNoChain = n;
  }
  logDamage(e, t, s, n, o = s) {
    const i = s;
    if (i <= 0) return;
    const r = e ?? "otros";
    if (!this.dmgSince.has(r)) {
      this.dmgSince.set(r, this.time);
    }
    let l = this.dmgLog.get(r);
    if (!l) {
      this.dmgLog.set(r, (l = new Map()));
    }
    l.set(t, (l.get(t) ?? 0) + i);
    const c = `${r}|${t}`;
    if (o > (this.dmgMax.get(c) ?? 0)) {
      this.dmgMax.set(c, o);
    }
  }
  snapshot() {
    const hand = this.state === "levelup" ? this.hand : null,
      t = !!hand && "chest" in hand && (!!this.openingChest || this.bankOpen),
      s = !!hand && "level" in hand && this.pendingLevelUps > 0,
      n = this.openingChest && !t ? 1 : 0,
      openingChest = t ? this.openingChest : null,
      charExp = this.charExp;
    return {
      v: 1,
      savedAt: Date.now(),
      stage: this.stageId,
      gate: this.gate ? { open: this.gate.open, crossed: this.gate.crossed } : undefined,
      difficulty: { ...this.difficulty },
      time: this.time,
      level: this.level,
      exp: this.exp,
      expNext: this.expNext,
      pendingLevelUps: this.pendingLevelUps,
      ...(this.autoPick ? { autoPick: 1 } : {}),
      ...(this.skillDeityPending ? { skillDeityPending: 1 } : {}),
      ...(this.autoChest ? { autoChest: 1 } : {}),
      ...(this.bankedChests.length ? { banked: [...this.bankedChests] } : {}),
      hp: this.hp,
      zeny: this.zeny + (n ? this.openingCost : 0),
      kills: this.kills,
      bossKills: this.bossKills,
      mvpsKilled: [...this.mvpsKilled],
      killsBy: [...this.killsBy],
      perks: {
        left: { ...this.perksLeft },
        banished: [...this.banished],
        focused: [...this.focused],
        banishedItems: [...this.banishedItems],
        focusedItems: [...this.focusedItems],
        upBanned: [...this.upBanned].map(([r, l]) => [r, [...l]]),
      },
      dmgLog: [...this.dmgLog].map(([r, l]) => [r, [...l]]),
      dmgSince: [...this.dmgSince],
      dmgMax: [...this.dmgMax],
      chestsOpened: this.chestsOpened - n,
      revivesUsed: this.revivesUsed,
      nextBoss: this.nextBoss,
      hordeRound: this.hordeRound,
      hordeOffset: this.hordeOffset,
      ...(this.hostLag > 0 ? { hostLag: this.hostLag } : {}),
      mvpUntil: this.mvpUntil,
      nextEliteAt: this.nextEliteAt,
      player: { x: this.player.x, y: this.player.y },
      charExp: { base: charExp.base, job: charExp.job, level: charExp.level, exp: charExp.exp },
      weapons: this.weapons.map((weapon) => weapon.saveState()),
      slots: [...this.slots],
      passives: [...this.passives],
      passiveRank: [...this.passiveRank],
      runItems: [...this.runItems.slots].map(([r, l]) => [r, { ...l, vals: [...l.vals] }]),
      runLoot: [...this.runLoot],
      mobLoot: this.mobLoot,
      runCards: [...this.runCards],
      runEggs: [...this.runEggs],
      disc: [this.discSum, this.discKills],
      ...(this.dropCap
        ? {
            drops: {
              cap: this.dropCap,
              by: [...this.dropsBy],
              cards: this.mysteryCards,
              boss: [...this.bossDrops],
              ...(this.dropSeed !== null ? { seed: this.dropSeed, idx: [...this.dropsIdx] } : {}),
            },
          }
        : {}),
      bosses: this.bosses
        .filter((boss) => !boss.dead)
        .map((boss) => ({ id: boss.def.id, hp: boss.hp, maxHp: boss.maxHp, x: boss.x, y: boss.y })),
      ...(t || s ? { hand } : {}),
      pickups: this.pickups.flatMap((pickup) =>
        !pickup.dead &&
        pickup !== openingChest &&
        (pickup.kind === "chest" || pickup.kind === "loot" || pickup.kind === "card" || pickup.kind === "egg")
          ? [
              {
                kind: pickup.kind,
                x: pickup.x,
                y: pickup.y,
                ref: pickup.ref,
                quality: pickup.quality,
                ...(pickup.src ? { src: pickup.src } : {}),
              },
            ]
          : [],
      ),
    };
  }
  bossBrain(e) {
    return this.t3Boss
      ? new $p(e, S1[e.def.id] ?? [], 1, false, !!this.endless, Ep.cadence)
      : new $p(e, [], 1, false, !!this.endless);
  }
  setDifficulty(e) {
    var n;
    this.difficulty = Sn(e, !this.coop);
    this.mobHp = this.difficulty.easy === 1 ? this.difficulty.hp * _2 : this.difficulty.hp;
    this.mobDmg = this.difficulty.easy === 1 ? this.difficulty.damage * _2 : this.difficulty.damage;
    this.t3Loot = !this.endless && xn(this.stageId) >= Oi;
    this.t3n = this.t3Loot ? Cu(this.difficulty) : 0;
    const t = this.t3n > 0;
    this.t3Boss = t && this.difficulty.bossUp === 1;
    this.t3Revenge = t && this.difficulty.revenge === 1;
    this.t3Totem = t && this.difficulty.totem === 1;
    this.t3Caster = t && this.difficulty.caster === 1;
    this.t3 = this.t3Revenge || this.t3Totem || this.t3Caster ? new Sz(this) : null;
    const s = fJ();
    gJ(this.runCtx);
    vJ(this.difficulty.easy !== 1);
    gJ(s);
    this.eliteEvery =
      (((n = this.script.arena) == null ? undefined : n.eliteEvery) ?? l0) / this.difficulty.events;
    this.hordeEvery = r0 / this.difficulty.events;
    this.nextEliteAt = gr(this.time, this.eliteEvery);
    this.nextHordeAt = gr(this.time, this.hordeEvery);
  }
  restore(e) {
    var o;
    this.setDifficulty(e.difficulty ?? DEFAULT_TUNE);
    this.time = e.time;
    this.level = e.level;
    this.exp = e.exp;
    this.expNext = e.expNext;
    this.zeny = e.zeny;
    this.kills = e.kills;
    this.bossKills = e.bossKills;
    this.mvpsKilled = [...(e.mvpsKilled ?? [])];
    this.killsBy = new Map(e.killsBy ?? []);
    if (e.perks) {
      this.perksLeft = { ...this.perksLeft, ...e.perks.left };
      this.banished = new Set(e.perks.banished);
      this.focused = new Set(e.perks.focused);
      this.banishedItems = new Set(e.perks.banishedItems ?? []);
      this.focusedItems = new Set(e.perks.focusedItems ?? []);
      this.upBanned = new Map((e.perks.upBanned ?? []).map(([i, r]) => [i, new Set(r)]));
    }
    if (this.gate && e.gate) {
      this.gate.open = e.gate.open && !e.gate.crossed;
      this.gate.crossed = e.gate.crossed;
      if ((o = this.walk) != null) {
        o.setWarpOpen(this.gate.down, this.gate.open);
      }
    }
    for (const [i, r] of e.dmgLog ?? []) this.dmgLog.set(i, new Map(r));
    for (const [i, r] of e.dmgSince ?? []) this.dmgSince.set(i, r);
    for (const [i, r] of e.dmgMax ?? []) this.dmgMax.set(i, r);
    this.chestsOpened = e.chestsOpened;
    this.revivesUsed = e.revivesUsed;
    this.nextBoss = e.nextBoss;
    this.hordeRound = e.hordeRound ?? 0;
    this.hordeOffset = e.hordeOffset ?? 0;
    this.hostLag = typeof e.hostLag == "number" && Number.isFinite(e.hostLag) ? Math.max(0, e.hostLag) : 0;
    this.mvpUntil = e.mvpUntil ?? -1;
    this.nextEliteAt = e.nextEliteAt;
    this.nextHordeAt = gr(e.time, this.hordeEvery);
    this.bossArena = !this.infinite && !this.script.throne && e.nextBoss >= this.script.bosses.length;
    Object.assign(this.charExp, e.charExp);
    this.runLoot = [...e.runLoot];
    this.mobLoot = e.mobLoot ?? e.runLoot.length;
    this.runCards = [...e.runCards];
    this.runEggs = [...(e.runEggs ?? [])];
    if (e.disc) {
      [this.discSum, this.discKills] = e.disc;
    }
    if (e.drops) {
      this.dropCap = e.drops.cap;
      this.dropsBy = new Map(e.drops.by);
      this.mysteryCards = e.drops.cards;
      this.bossDrops = new Map(e.drops.boss);
      if (e.drops.seed) {
        this.dropSeed = e.drops.seed;
        this.dropsIdx = new Map(e.drops.idx ?? []);
      }
    }
    for (const runEgg of this.runEggs)
      for (const value of Object.values($n)) {
        if (value.egg === runEgg) {
          this.noEgg.add(value.id);
        }
      }
    const weapon = this.weapons.find((weapon2) => weapon2.id === this.basicAttack);
    for (const weapon2 of this.weapons) {
      if (weapon2 !== weapon) {
        weapon2.destroy(this);
      }
    }
    this.weapons = weapon ? [weapon] : [];
    for (const weapon2 of e.weapons) {
      if (fc(weapon2.id)) {
        if (weapon && weapon2.id === weapon.id) {
          weapon.loadState(weapon2);
        }
        continue;
      }
      const r = SKILLS[weapon2.id];
      if (!(r != null && r.create)) continue;
      const l = r.create();
      l.loadState(weapon2);
      this.weapons.push(l);
    }
    this.slots = e.slots.filter((slot) => SKILLS[slot]);
    this.passives = new Map(e.passives);
    this.passiveRank = new Map(e.passiveRank);
    this.runItems.slots.clear();
    for (const [i, r] of e.runItems) {
      if (i !== "deity" || POTIONS[r.item] || this.endless) {
        this.runItems.slots.set(i, { ...r, vals: [...r.vals] });
      }
    }
    this.recomputeStats();
    for (let i = 0; i < this.weapons.length; i++) {
      let r = this.weapons[i];
      if (r !== weapon) {
        if (this.coldClone(r.id)) {
          const weapon2 = e.weapons.find((weapon3) => weapon3.id === r.id);
          r.destroy(this);
          r = SKILLS.coldbolt.create(r.id);
          if (weapon2) {
            r.loadState(weapon2);
          }
          this.weapons[i] = r;
        }
        r.element = this.elementFor(r.id, r);
        this.hitElem.set(r.id, r.element);
      }
    }
    this.linkColdPeers();
    this.hp = Math.max(1, Math.min(this.stats.maxHp, e.hp));
    [this.player.x, this.player.y] = this.walk
      ? this.walk.nearestWalkable(e.player.x, e.player.y)
      : [e.player.x, e.player.y];
    for (const boss of e.bosses) {
      const r = MONSTERS[boss.id];
      if (!r) continue;
      const l = new mJ(r, boss.x, boss.y, 1, false);
      l.damage = Math.round(l.damage * this.mobDmg * (this.script.mobDmg ?? 1) * (this.t3Boss ? Ep.dmg : 1));
      l.maxHp = boss.maxHp;
      l.hp = boss.hp;
      this.enemies.push(l);
      this.entityLayer.addChild(l.view);
      this.bossBrains.set(l, this.bossBrain(l));
      this.bosses.push(l);
    }
    if (this.bosses.length) {
      this.events.onBosses(this.bosses);
      if (this.bosses.some((boss) => boss.def.boss === "mvp")) {
        audio.music("boss");
      }
    }
    for (const pickup of e.pickups)
      this.dropPickup(
        pickup.kind,
        pickup.x,
        pickup.y,
        0,
        pickup.kind === "mystery" ? Ux(pickup.src ?? "") : pickup.ref,
        pickup.quality,
        pickup.src,
      );
    this.pendingLevelUps = e.pendingLevelUps;
    this.autoPick = e.autoPick === 1;
    this.skillDeityPending = e.skillDeityPending === 1;
    this.autoChest = e.autoChest === 1;
    const banking = this.banking;
    this.bankedChests =
      banking && Array.isArray(e.banked)
        ? e.banked.filter((i) => Number.isFinite(i) && i >= 0).slice(0, 200)
        : [];
    const hand = e.hand;
    if (hand && "chest" in hand && hand.chest.length) {
      this.openingCost = hand.cost;
      if (banking) {
        this.bankOpen = true;
      } else {
        this.levelsAfterChest = this.pendingLevelUps > 0;
      }
      this.state = "levelup";
      this.events.onChest(hand.chest, hand.cost);
    } else {
      if (this.pendingLevelUps > 0 && (!banking || (hand && "level" in hand && hand.level.length))) {
        if (banking) {
          this.bankOpen = true;
        }
        this.state = "levelup";
        this.events.onLevelUp(hand && "level" in hand && hand.level.length ? hand.level : this.rollChoices());
      }
    }
  }
  takeHost() {
    const e = this.bosses.map((boss) => boss.def.id);
    let t = 0;
    for (const boss of this.script.bosses) {
      const idx = e.indexOf(boss.id);
      if (idx < 0) break;
      e.splice(idx, 1);
      t++;
    }
    if (
      ((this.nextBoss = Math.max(this.nextBoss, t)),
      (this.bossArena = !this.script.throne && this.nextBoss >= this.script.bosses.length),
      this.netLeft !== null && this.mvpUntil < 0)
    ) {
      const s = this.script.runLength - this.netLeft + Math.min(this.time - this.netAt, dM);
      this.hostLag = Math.max(0, this.time - s);
    }
    this.nextEliteAt = gr(this.time, this.eliteEvery);
    this.nextHordeAt = gr(this.time, this.hordeEvery);
    for (const boss of this.bosses) {
      if (!boss.dead && !this.bossBrains.has(boss)) {
        this.bossBrains.set(boss, this.bossBrain(boss));
      }
    }
  }
  pickShield(e) {
    if (((this.pickShieldUntil = this.time + e), this.pickBubble && !this.pickBubble.gone))
      return this.pickBubble.renew();
    this.pickBubble = new l_(
      () => (this.player.dead ? null : this.player),
      () => this.pickShieldUntil - this.time,
    );
    this.fx3d(this.player.x, this.player.y, this.pickBubble);
  }
  debugStart(e, t) {
    this.time = e;
    this.god = t;
    this.nextBoss = this.script.bosses.findIndex((boss) => boss.t >= e);
    if (this.nextBoss < 0) {
      this.nextBoss = this.script.bosses.length;
    }
    this.nextEliteAt = gr(e, this.eliteEvery);
    this.nextHordeAt = gr(e, this.hordeEvery);
  }
  destroy() {
    try {
      xy(this);
    } catch {}
    const e = [
      () => {
        var t;
        return (t = this.story) == null ? undefined : t.destroy();
      },
      () => {
        var t;
        return (t = this.endless) == null ? undefined : t.destroy();
      },
      ...this.cleanup,
      () => {
        var t;
        return (t = this.mouse) == null ? undefined : t.destroy();
      },
      ...this.weapons.map((weapon) => () => weapon.destroy(this)),
      () => this.app.stage.removeChild(this.world),
      () => {
        var t;
        return (t = this.atmosphere) == null ? undefined : t.destroy();
      },
      () => {
        var t;
        return (t = this.gloom) == null ? undefined : t.destroy();
      },
      () => {
        var t;
        return (t = this.hall) == null ? undefined : t.destroy();
      },
      () => {
        cameraRig.rig = null;
        document.body.classList.remove("cutscene");
      },
      () => this.world.destroy({ children: true }),
      () => this.entityLayer.destroy({ children: true }),
      () => this.world3d.dispose(),
    ];
    for (const t of e)
      try {
        t();
      } catch (err) {
        console.error("[destroy]", err);
      }
  }
  recomputeStats() {
    var l, c, u, h;
    const e = ((l = this.stats) == null ? undefined : l.maxHp) ?? this.classDef.hp,
      t = bJ(this.classDef);
    this.syncSkillDeity();
    if ((c = this.loadout) != null) {
      c.applyStats(t);
    }
    CJ(t);
    this.runItems.apply(t);
    for (const [m, f] of this.passives) {
      const g = (u = SKILLS[m]) == null ? undefined : u.passive;
      if (g) {
        _w(t, g, f);
      }
    }
    const s = this.buffValue("agiDex");
    t.agi *= 1 + s;
    t.dex *= 1 + s;
    const promotion = this.promotion ?? ((h = this.look) == null ? undefined : h.promotion),
      o = promotion ? jobInfo(promotion) : this.classDef,
      rank = o.rank ?? 1;
    MJ(t, rank, o.id);
    this.secondJob = rank >= 2;
    const r = Math.max(0, this.level - 1);
    t.damageMult *= 1 + SJ * r;
    t.maxHp *= 1 + wJ * r;
    if (this.endlessUps) {
      Wz(t, this.endlessUps);
    }
    t.extraProjectiles = Math.floor(t.extraProjectiles + 1e-6);
    t.revives = Math.floor(t.revives + 1e-6);
    t.chestDiscount = Math.min(0.6, t.chestDiscount);
    t.damageReduction = Math.min(0.6, t.damageReduction);
    t.flee = Math.min(0.5, t.flee);
    AJ(t);
    t.maxHp = Math.max(30, Math.round(t.maxHp));
    t.regen5 += t.maxHp * t.regenPct5;
    LJ(t.discovery);
    this.stats = t;
    if (this.hp !== undefined) {
      if (t.maxHp > e) {
        this.hp += t.maxHp - e;
      }
      this.hp = Math.min(this.hp, t.maxHp);
    }
  }
  startStats() {
    var n, o;
    const e = bJ(this.classDef);
    if ((n = this.loadout) != null) {
      n.applyStats(e);
    }
    CJ(e);
    const promotion = this.promotion ?? ((o = this.look) == null ? undefined : o.promotion),
      s = promotion ? jobInfo(promotion) : this.classDef;
    MJ(e, s.rank ?? 1, s.id);
    e.damageReduction = Math.min(0.6, e.damageReduction);
    e.flee = Math.min(0.5, e.flee);
    AJ(e);
    e.maxHp = Math.max(30, Math.round(e.maxHp));
    return e;
  }
  addWeapon(e, t = true) {
    var o;
    const s = SKILLS[e];
    if (!(s != null && s.create)) throw new Error(`Habilidad activa desconocida: ${e}`);
    const n = this.coldClone(e) ? SKILLS.coldbolt.create(e) : s.create();
    n.element = this.elementFor(e, n);
    if ("bowShot" in n) {
      n.bowShot = ((o = this.loadout.weapon) == null ? undefined : o.wtype) === "활";
    }
    this.hitElem.set(e, n.element);
    this.weapons.push(n);
    if (t) {
      this.slots.push(e);
    }
    this.linkColdPeers();
  }
  linkColdPeers() {
    var t;
    if (!((t = this.stats) != null && t.allColdBolt)) return;
    const e = this.weapons.filter((weapon) => weapon.id === "coldbolt" || Fp.includes(weapon.id));
    for (const s of e) s.effPeers = e.length > 1 ? e.filter((n) => n !== s) : null;
  }
  hitElementMult(e, t) {
    if (!e) return 1;
    if (_Q(e)) {
      const infuse = this.stats.infuse;
      let n = 0;
      for (let o = 0; o < tf.length; o++) {
        if (infuse & (1 << o)) {
          n = Math.max(n, wS(tf[o], t));
        }
      }
      return n || 1;
    }
    return wS(this.hitElem.get(e) ?? wQ(e), t);
  }
  elementFor(e, t) {
    var s;
    return this.coldClone(e)
      ? "water"
      : e === "thunderstorm" && (s = this.stats) != null && s.firestorm
        ? "fire"
        : ((t == null ? undefined : t.element) ?? wQ(e));
  }
  coldClone(e) {
    var t;
    return !!((t = this.stats) != null && t.allColdBolt) && Fp.includes(e);
  }
  skillDef(e) {
    return SKILLS[this.coldClone(e) ? "coldbolt" : e];
  }
  modKey(e) {
    return this.coldClone(e) ? "coldbolt" : e;
  }
  sharedFrom(e) {
    const t = this.coldGroup(e),
      s = this.conduitOthers(e);
    return !t.length && !s.length ? t : [...new Set([...s, ...t])].filter((n) => n !== e);
  }
  coldGroup(e) {
    var t;
    return !((t = this.stats) != null && t.allColdBolt) || (e !== "coldbolt" && !Fp.includes(e))
      ? []
      : ["coldbolt", ...Fp].filter((s) => s !== e);
  }
  isFire(e) {
    return _Q(e.id) ? of(this.stats).includes("fire") : this.elementFor(e.id, e) === "fire";
  }
  skillTalents(e, t = true) {
    var i, r;
    const s =
        ((r = (i = this.loadout) == null ? undefined : i.skillTalents) == null
          ? undefined
          : r[fc(e) ? BASIC : this.modKey(e)]) ?? [],
      o = [
        ...(_Q(e) ? of(this.stats) : [this.elementFor(e)]).map((l) => vy(l)),
        ...(t ? this.conduitOthers(e) : []),
      ];
    return [
      ...s,
      ...o.flatMap((l) => {
        var c, u;
        return (
          ((u = (c = this.loadout) == null ? undefined : c.skillTalents) == null ? undefined : u[l]) ?? []
        );
      }),
    ];
  }
  conduitOthers(e) {
    var n;
    const t = this.modKey(e),
      idx = tf.findIndex((o) => cC[o] === t);
    return idx < 0 || !((((n = this.stats) == null ? undefined : n.boltConduit) ?? 0) & (1 << idx))
      ? []
      : tf.map((o) => cC[o]).filter((o) => o !== t);
  }
  sharedUpgrades(e) {
    const t = this.sharedFrom(e.id);
    if (!t.length) return { up: e.up, rank: e.rank };
    const s = { ...LU() };
    let rank = e.rank;
    for (const key of Object.keys(s)) s[key] += e.up[key];
    for (const o of t) {
      const weapon = this.weapons.find((weapon2) => weapon2.id === o);
      if (weapon) {
        for (const key of Object.keys(s)) s[key] += weapon.up[key];
        rank += weapon.rank - 1;
      }
    }
    return { up: s, rank };
  }
  skillMod(e, t = true) {
    var h;
    const weapon = this.weapons.find((weapon2) => weapon2.id === e),
      n = t ? this.conduitOthers(e) : [],
      o = ((h = this.loadout) == null ? undefined : h.mods[fc(e) ? BASIC : this.modKey(e)]) ?? t7_2,
      r = [...(_Q(e) ? of(this.stats) : [this.elementFor(e, weapon)]).map((m) => vy(m)), ...n].reduce(
        (m, f) => {
          var y;
          const g = (y = this.loadout) == null ? undefined : y.mods[f];
          return g ? zQ(m, g) : m;
        },
        o,
      ),
      l = (m, f) =>
        m.poison || m.bleed
          ? { ...m, tags: { ...(m.poison ? { poison: f } : {}), ...(m.bleed ? { bleed: f } : {}) } }
          : m,
      c = { ...r, hit: l(r.hit, "talento") };
    return [weapon, ...new Set([...n, ...this.coldGroup(e)])]
      .map((m) => (typeof m == "string" ? this.weapons.find((weapon2) => weapon2.id === m) : m))
      .reduce((m, f) => {
        const g = f && this.runItems.deityMod(f);
        return g ? zQ(m, { ...g, areaRun: g.area, hit: l(g.hit, "Deity") }) : m;
      }, c);
  }
  chestCost() {
    var s;
    const e = (s = this.script.arena) == null ? undefined : s.chestCost;
    if (e !== undefined) return e;
    const chestsOpened = this.chestsOpened;
    return Math.round(
      (30 + 25 * chestsOpened + 1.5 * chestsOpened * chestsOpened) * (1 - this.stats.chestDiscount),
    );
  }
  rollChest() {
    return this.runItems.roll(this.deityLearned(), this.chestOpts());
  }
  deityLearned() {
    return this.endless ? this.slots.filter((slot) => dQ(slot) && !this.coldClone(slot)) : [];
  }
  chestOpts() {
    return { banished: this.banishedItems, focused: this.focusedItems, useless: this.uselessItems() };
  }
  uselessItems() {
    var r, l;
    let e = false,
      t = false,
      s = false,
      n = false;
    for (const weapon of this.weapons) {
      if (weapon.has("melee")) {
        e = true;
      }
      if (weapon.has("cast")) {
        t = true;
      }
      if (weapon.has("physical") || weapon.has("hybrid") || mQ.has(weapon.id)) {
        s = true;
      }
      if (weapon.has("magic") || weapon.has("hybrid") || hQ.has(weapon.id)) {
        n = true;
      }
    }
    const set = new Set(),
      i = (c) => {
        for (const u of c) set.add(u);
      };
    if (
      !e ||
      !((l = (r = SKILLS[this.weaponBasic]) == null ? undefined : r.tags) != null && l.includes("melee"))
    ) {
      i(uQ.melee);
    }
    if (!this.dotSeen) {
      i(uQ.dot);
    }
    if (!t) {
      i(uQ.cast);
    }
    if (!s) {
      i(uQ.str);
    }
    if (!n) {
      i(uQ.int);
    }
    return set;
  }
  rerollChest(e = []) {
    return this.perksLeft.reroll <= 0
      ? null
      : (this.perksLeft.reroll--,
        aM(
          () => this.rollChest(),
          e,
          eM,
          (t) => t.item,
        ));
  }
  canRerollChestCard(e) {
    return !!POTIONS[e.item] || e.refine === 0;
  }
  rerollChestCard(e) {
    if (this.perksLeft.reroll_card <= 0 || !this.canRerollChestCard(e)) return null;
    const t = this.deityLearned(),
      s = this.chestOpts(),
      n = tM(() => this.runItems.rollSlot(e.slot, t, s), e, eM);
    if (n) {
      this.perksLeft.reroll_card--;
    }
    return n;
  }
  banishChestCard(e, t) {
    return this.perksLeft.banish <= 0
      ? null
      : (this.perksLeft.banish--,
        this.banishedItems.add(e.item),
        this.focusedItems.delete(e.item),
        this.runItems.roll(
          this.deityLearned(),
          this.chestOpts(),
          1,
          t.map((n) => n.slot),
        )[0] ?? this.runItems.rollSlot(e.slot, this.deityLearned(), this.chestOpts()));
  }
  focusChestCard(e) {
    return this.perksLeft.focus <= 0 || this.focusedItems.has(e.item)
      ? false
      : (this.perksLeft.focus--, this.focusedItems.add(e.item), true);
  }
  runItemName(e, t) {
    var s, n;
    return (
      ((s = POTIONS[t]) == null ? undefined : s.name) ??
      (e === "deity" || e === "skill" ? `${((n = SKILLS[t]) == null ? undefined : n.name) ?? t} Deity` : t)
    );
  }
  chooseChest(e) {
    if ((e || (this.zeny += this.openingCost), e)) {
      this.runItems.choose(e);
      this.recomputeStats();
      audio.play(e.refine > 0 ? "ef_blessing" : "ef_steal", 0.5);
      const t = this.runItemName(e.slot, e.item);
      this.events.onLoot(e.refine > 0 ? `${t} +${e.refine}` : `¡${t}!`, e.quality);
    }
    if (
      (this.openingChest && (this.openingChest.dead = true),
      (this.openingChest = null),
      (this.hand = null),
      this.bankOpen)
    )
      return this.nextBanked();
    this.state = "playing";
    if (this.levelsAfterChest) {
      this.levelsAfterChest = false;
      this.openLevelUp();
    }
  }
  tryOpenChest(e) {
    var i, r;
    const t = this.chestCost();
    if (this.zeny < t) {
      if (this.chestMsgCd <= 0) {
        this.events.onLoot(
          translate("Necesitas {have}/{cost} zeny para abrir el cofre", { have: this.zeny, cost: t }),
        );
        this.chestMsgCd = 2.5;
      }
      return;
    }
    if (this.banking) {
      const l = nextRandom() < this.stats.freeChest,
        c = l ? 0 : t;
      this.zeny -= c;
      this.chestsOpened++;
      e.dead = true;
      this.bankedChests.push(c);
      audio.play("ef_coin", 0.5);
      this.events.onLoot(
        l ? translate("¡Cofre gratis! Guardado en Subidas") : translate("Cofre guardado en Subidas"),
      );
      if ((i = this.coop) != null) {
        i.chestOpened(c);
      }
      return;
    }
    const s = this.rollChest();
    if (!s.length) {
      e.dead = true;
      this.gainExp(30);
      return;
    }
    const n = nextRandom() < this.stats.freeChest,
      o = n ? 0 : t;
    if (n) {
      this.events.onLoot(translate("¡Cofre gratis!"));
    }
    this.zeny -= o;
    this.chestsOpened++;
    this.openingChest = e;
    this.openingCost = o;
    audio.play("ef_coin", 0.5);
    this.state = "levelup";
    this.events.onChest(s, o);
    if ((r = this.coop) != null) {
      r.chestOpened(o);
    }
  }
  skillLevel(e) {
    var t;
    return (
      ((t = this.weapons.find((weapon) => weapon.id === e)) == null ? undefined : t.rank) ??
      this.passiveRank.get(e) ??
      0
    );
  }
  rollChoices() {
    const e = this.upgradeChoices(),
      t = this.freshChoices(),
      s = [],
      idx = t.findIndex((i) => i.id === this.classDef.start);
    if (idx >= 0 && !this.slots.length) {
      s.push(t.splice(idx, 1)[0]);
    } else {
      if (t.length) {
        s.push(this.takeChoice(t));
      }
    }
    const o = [...t, ...e];
    for (; s.length < 3 && o.length; ) s.push(this.takeChoice(o));
    if (!s.length) {
      s.push(X8);
    }
    return s.sort((i, r) => Number(r.isNew) - Number(i.isNew));
  }
  upgradeChoices() {
    const e = [];
    for (const weapon of this.weapons) {
      if (this.banished.has(weapon.id)) continue;
      const s = weapon.rollUpgrade(this);
      if (s) {
        e.push({ id: weapon.id, rank: weapon.rank + 1, isNew: false, rarity: s.rarity, upgrade: s });
      }
    }
    for (const [t, s] of this.passiveRank) {
      if (this.banished.has(t)) continue;
      const n = XP();
      e.push({ id: t, rank: s + 1, isNew: false, rarity: n, power: w1[n].mult });
    }
    return e;
  }
  freshChoices() {
    var t;
    const e = [];
    if (this.slots.length >= this.maxSkills) return e;
    for (const { id } of kQ(this.classDef.id, this.loadout.learned)) {
      if (
        !(
          (SKILLS[id].needsShield && !this.loadout.shield) ||
          (SKILLS[id].weapons &&
            !SKILLS[id].weapons.includes(((t = this.loadout.weapon) == null ? undefined : t.wtype) ?? ""))
        )
      ) {
        if (!this.skillLevel(id) && !this.banished.has(id)) {
          e.push({ id, rank: 1, isNew: true, rarity: 0, power: 1 });
        }
      }
    }
    return e;
  }
  takeChoice(e) {
    const t = (o) => (this.focused.has(o.id) ? W8 : 1);
    let s = nextRandom() * e.reduce((o, i) => o + t(i), 0),
      n = 0;
    for (; n < e.length - 1 && (s -= t(e[n])) >= 0; ) n++;
    return e.splice(n, 1)[0];
  }
  rerollDeck(e = []) {
    return this.perksLeft.reroll <= 0
      ? null
      : (this.perksLeft.reroll--,
        aM(
          () => this.rollChoices(),
          e,
          ZS,
          (t) => t.id,
        ));
  }
  canRerollCard(e) {
    return !e.isNew && e.id !== "potion";
  }
  rerollCard(e) {
    if (this.perksLeft.reroll_card <= 0 || !this.canRerollCard(e)) return null;
    const weapon = this.weapons.find((weapon2) => weapon2.id === e.id),
      n = tM(
        () => {
          if (!weapon) {
            const i = XP();
            return { ...e, rarity: i, power: w1[i].mult };
          }
          const o = weapon.rollUpgrade(this);
          return o ? { ...e, rarity: o.rarity, upgrade: o } : null;
        },
        e,
        ZS,
      );
    if (n) {
      this.perksLeft.reroll_card--;
    }
    return n;
  }
  banishCard(e, t) {
    if (this.perksLeft.banish <= 0 || e.id === "potion") return null;
    this.perksLeft.banish--;
    this.banished.add(e.id);
    this.focused.delete(e.id);
    const s = [...this.freshChoices(), ...this.upgradeChoices()].filter((n) => !t.some((o) => o.id === n.id));
    return s.length ? this.takeChoice(s) : null;
  }
  canBanishUpgrade(e) {
    return !e.isNew && !!e.upgrade && e.rarity < ml;
  }
  banishUpgrade(e) {
    if (this.perksLeft.banish_up <= 0 || !this.canBanishUpgrade(e) || e.noBanUp) return null;
    const weapon = this.weapons.find((weapon2) => weapon2.id === e.id);
    if (!weapon) return null;
    const s = V8(e.upgrade),
      n = this.upBanned.get(e.id) ?? new Set(),
      o = n.has(s);
    n.add(s);
    this.upBanned.set(e.id, n);
    const i = weapon.rollTower(e.rarity, this);
    return i
      ? (this.perksLeft.banish_up--, { ...e, rarity: i.rarity, upgrade: i })
      : (o || n.delete(s), n.size || this.upBanned.delete(e.id), (e.noBanUp = true), null);
  }
  focusCard(e) {
    return this.perksLeft.focus <= 0 || e.id === "potion" || this.focused.has(e.id)
      ? false
      : (this.perksLeft.focus--, this.focused.add(e.id), true);
  }
  choose(e) {
    if (((this.hand = null), e.id === "potion")) this.healPlayer(50);
    else if (SKILLS[e.id].kind === "weapon") {
      const weapon = this.weapons.find((weapon2) => weapon2.id === e.id);
      if (weapon) {
        if (e.upgrade) {
          weapon.applyUpgrade(e.upgrade);
        }
      } else {
        this.addWeapon(e.id);
      }
    } else {
      if (!this.passives.has(e.id)) {
        this.slots.push(e.id);
      }
      this.passives.set(e.id, (this.passives.get(e.id) ?? 0) + (e.power ?? 1));
      this.passiveRank.set(e.id, (this.passiveRank.get(e.id) ?? 0) + 1);
      this.recomputeStats();
      this.passiveFx(e.id);
    }
    this.pendingLevelUps--;
    if (this.pendingLevelUps > 0) {
      this.events.onLevelUp(this.rollChoices());
    } else {
      if (!this.askSkillDeity()) {
        this.levelsDone();
      }
    }
  }
  levelsDone() {
    if (this.afterLevels) {
      const afterLevels = this.afterLevels;
      this.afterLevels = null;
      afterLevels();
    } else if (this.bankOpen) {
      this.nextBanked();
    } else {
      this.state = "playing";
    }
  }
  skillDeitySkills() {
    const e = this.weapons
      .filter((weapon) => weapon.id !== this.basicAttack && dQ(weapon.id) && !this.coldClone(weapon.id))
      .map((weapon) => weapon.id);
    if (this.basicAttack && cQ(this.basicAttack)) {
      e.push(this.basicAttack);
    }
    return e;
  }
  needsSkillDeity() {
    return this.skillDeityOpen && this.skillDeitySkills().length > 0;
  }
  get skillDeityOpen() {
    return !this.endless && this.level >= D0.level && !this.runItems.skillDeity();
  }
  askSkillDeity() {
    return !this.needsSkillDeity() || ((this.skillDeityPending = true), !this.events.onSkillDeity)
      ? false
      : ((this.state = "levelup"), this.events.onSkillDeity(this.skillDeitySkills()), true);
  }
  openSkillDeity() {
    if (
      !(this.state !== "playing" || this.player.dead || !this.needsSkillDeity() || !this.events.onSkillDeity)
    ) {
      this.state = "levelup";
      this.events.onSkillDeity(this.skillDeitySkills());
    }
  }
  chooseSkillDeity(e) {
    if (!(!this.needsSkillDeity() || !this.skillDeitySkills().includes(e))) {
      this.setSkillDeity(e);
      if (this.state === "levelup") {
        this.levelsDone();
      }
    }
  }
  setSkillDeity(e) {
    this.runItems.slots.set("skill", { item: e, vals: [], quality: ml });
    this.skillDeityPending = false;
    this.recomputeStats();
  }
  syncSkillDeity() {
    const e = this.runItems.slots.get("skill");
    if (!e) return;
    const t = JJ(this.level);
    if (e.vals.length !== t) {
      e.vals = Array(t).fill(1);
    }
  }
  storyLevels(e, t, s) {
    this.level += e;
    this.expNext = MX(this.level);
    this.pendingLevelUps += e;
    this.recomputeStats();
    audio.play("levelup", 0.6);
    if (!this.player.dead) {
      this.healPlayer(this.stats.maxHp);
    }
    this.angelWings();
    this.afterLevels = () => {
      const n = this.deityLearned(),
        o = t.map((i) => kp_2.rollLeveled(i, n, Co.STORY_ITEM_LEVEL));
      for (const i of o) this.runItems.grant(i);
      this.recomputeStats();
      this.events.onRoulette(o, () => {
        this.state = "playing";
        if (s != null) {
          s();
        }
      });
    };
    this.state = "levelup";
    this.events.onLevelUp(this.rollChoices());
  }
  get banking() {
    return this.difficulty.bank === 1 && !this.isStory && !this.endless;
  }
  get bankCount() {
    return this.pendingLevelUps + this.bankedChests.length;
  }
  pressBank() {
    var e, t;
    if (
      !(
        !this.banking ||
        ((e = this.coop) != null && e.replica) ||
        this.state !== "playing" ||
        this.bankCount === 0
      )
    ) {
      if ((t = this.coop) != null) {
        t.bankOpened();
      }
      this.openBank();
    }
  }
  openBank() {
    this.bankWanted = false;
    if (!(!this.banking || this.bankOpen || this.player.dead || this.bankCount === 0)) {
      if (!(this.state !== "playing" && this.state !== "partywait")) {
        this.bankOpen = true;
        this.nextBanked();
      }
    }
  }
  nextBanked() {
    for (; this.bankedChests.length; ) {
      const e = this.bankedChests.shift(),
        t = this.rollChest();
      if (!t.length) {
        this.gainExp(30);
        continue;
      }
      this.openingChest = null;
      this.openingCost = e;
      audio.play("ef_coin", 0.5);
      this.state = "levelup";
      this.events.onChest(t, e);
      return;
    }
    if (this.pendingLevelUps > 0 && !this.player.dead) {
      this.state = "levelup";
      this.events.onLevelUp(this.rollChoices());
      return;
    }
    this.bankOpen = false;
    this.state = "playing";
  }
  get isStory() {
    return !!this.script.story;
  }
  advance(e) {
    // até 16 ticks por quadro: aguenta x8 mesmo a 30 fps
    for (this.stepAcc = Math.min(this.stepAcc + e, Co.STEP * 16); this.stepAcc >= Co.STEP * 0.999; ) {
      this.stepAcc -= Co.STEP;
      this.tick(Co.STEP);
    }
  }
  tick(e) {
    var t;
    gJ(this.runCtx);
    try {
      if ((t = this.endless) != null) {
        t.beforeTick();
      }
      this.step(e);
    } finally {
    }
  }
  step(e) {
    var M, E, $, C, L, T, q, j, N, D, R, B, U, z, Y, G, O;
    e = Math.min(e, 0.05);
    const t = e * 1e3;
    this.updateCamera();
    const camFocus = this.camFocus ?? this.player;
    if (
      ((M = this.hall) == null ||
        M.update(e, this.app.screen.width, this.app.screen.height, camFocus.x, camFocus.y),
      this.state === "cutscene")
    ) {
      if ((E = this.gloom) != null) {
        E.update(e, this.app.screen.width, this.app.screen.height, this.player.x, this.player.y);
      }
      this.player.update(e, 0, 0);
      if (($ = this.pet) != null) {
        $.update(e, this.player.x, this.player.y);
      }
      for (const enemy of this.enemies) enemy.updateView(t, this.time);
      if ((C = this.story) != null) {
        C.update(e);
      }
      this.updateFxList(t);
      return;
    }
    const dead = this.player.dead,
      o = dead && !this.coop;
    if (
      o
        ? this.state === "paused"
        : this.state === "over" ||
          this.state === "paused" ||
          this.state === "levelup" ||
          this.state === "reveal" ||
          this.state === "partywait"
    ) {
      if (this.state === "over") {
        this.player.update(e, 0, 0);
      }
      return;
    }
    if (
      (o &&
        this.state !== "over" &&
        ((this.deathTimer -= e),
        this.deathTimer <= 0 && ((this.state = "over"), this.events.onGameOver(false))),
      o || (this.time += e),
      this.incenseNote !== null &&
        this.time >= B8 &&
        (this.events.onLoot(translate("{name} ha usado incienso.", { name: this.incenseNote })),
        (L = this.coop) == null || L.incenseUsed(),
        (this.incenseNote = null)),
      this.trapShotAt >= 0 &&
        this.time >= this.trapShotAt &&
        ((this.trapShotAt = -1), this.world3d ? this.world3d.requestShot(d6) : u6()),
      this.trapAt >= 0 && this.time >= this.trapAt && ((this.trapAt = -2), !this.player.dead))
    ) {
      this.revivesUsed = this.stats.revives;
      this.hp = 0;
      this.player.die();
      this.deathTimer = 1.4;
      audio.play("player_clothes", 0.6);
      const A = effectAt("str_devil", this.player.x, this.player.y);
      if (A) {
        this.addFx(A);
      }
    }
    this.ticks++;
    if (this.deterministic && this.ticks % $1 === 0) {
      this.checks.push(this.stateHash());
    }
    const scheduled = this.scheduled,
      dueNow = this.dueNow;
    let l = 0;
    for (let A = 0; A < scheduled.length; A++) {
      const _ = scheduled[A];
      _.t -= e;
      if (_.t <= 0) {
        dueNow.push(_.fn);
      } else {
        scheduled[l++] = _;
      }
    }
    scheduled.length = l;
    for (let A = 0; A < dueNow.length; A++) dueNow[A]();
    dueNow.length = 0;
    let c = 0,
      u = 0;
    if (this.keys.has("a") || this.keys.has("arrowleft")) {
      c -= 1;
    }
    if (this.keys.has("d") || this.keys.has("arrowright")) {
      c += 1;
    }
    if (this.keys.has("w") || this.keys.has("arrowup")) {
      u -= 1;
    }
    if (this.keys.has("s") || this.keys.has("arrowdown")) {
      u += 1;
    }
    const h = vecLength(c, u),
      touchMove = this.touchMove.x || this.touchMove.y ? this.touchMove : inputAxes.move,
      f = vecLength(touchMove.x, touchMove.y);
    if (h > 0) [c, u] = JY(c / h, u / h);
    else if (f > 0) {
      const A = Math.min(1, f * 1.3) / f;
      [c, u] = JY(touchMove.x * A, touchMove.y * A);
    }
    if (dead) {
      c = 0;
      u = 0;
      this.movePath = null;
    } else if (h > 0 || f > 0) this.movePath = null;
    else if (this.movePath) {
      const player2 = this.player;
      let _ = this.movePath[0];
      for (; _ && vecLength(_.x - player2.x, _.y - player2.y) < 6; ) {
        this.movePath.shift();
        _ = this.movePath[0];
      }
      if (!_) this.movePath = null;
      else {
        const F = vecLength(_.x - player2.x, _.y - player2.y);
        c = (_.x - player2.x) / F;
        u = (_.y - player2.y) / F;
      }
    }
    if (this.deterministic) {
      const A = this.moveTicks++ * 2;
      if (this.replayMoves) {
        c = (this.replayMoves[A] ?? 0) / _l;
        u = (this.replayMoves[A + 1] ?? 0) / _l;
      } else {
        const _ = Math.round(c * _l),
          F = Math.round(u * _l);
        this.moves.push(_, F);
        c = _ / _l;
        u = F / _l;
      }
    }
    const g =
        this.classDef.speed *
        lO *
        this.stats.speedMult *
        (1 + this.buffValue("speed")) *
        (1 - this.buffValue("slow")) *
        (this.hiddenUntil > this.time ? 1.3 : 1),
      player = this.player,
      p = vo(player.x + c * g * e, this.bounds.x0, this.bounds.x1),
      b = vo(player.y + u * g * e, this.bounds.y0, this.bounds.y1);
    [player.x, player.y] = this.walk ? this.walk.resolve(player.x, player.y, p, b) : [p, b];
    const v = (T = this.walk) == null ? undefined : T.warpAt(player.x, player.y);
    if (v) {
      [player.x, player.y] = v;
      this.movePath = null;
      audio.play("ef_portal", 0.6, 2);
      if (this.gate && this.walk.lastWarp === this.gate.down) {
        this.crossGate();
      }
    }
    if ((q = this.walk) != null) {
      q.updateFlow(player.x, player.y);
    }
    if ((j = this.gate) != null && j.crossed && this.gate.open) {
      this.leaveUpperFloor();
    }
    this.warpSwirls();
    player.update(e, c, u);
    if ((N = this.pet) != null) {
      N.update(e, player.x, player.y, this.walk ? (A, _, F, V) => this.walk.resolve(A, _, F, V) : undefined);
    }
    this.stillTime = player.moving ? 0 : this.stillTime + e;
    const x = !!((D = this.yggdrasil) != null && D.circle.contains(this.player.x, this.player.y)),
      k =
        (this.stats.regen +
          this.buffValue("regen") +
          (this.stillTime > 0.5 ? this.stats.regenStill : this.stats.regenMoving)) *
        (x ? 2 : 1);
    if (
      (k > 0 && !dead && this.trickleHeal(k * e),
      (this.regen5Left -= e) <= 0 &&
        ((this.regen5Left = mM), this.stats.regen5 > 0 && !dead && this.healPlayer(this.stats.regen5)),
      this.flushHeal(e),
      (player.sprite.alpha = this.hiddenUntil > this.time ? 0.4 : 1),
      (R = this.atmosphere) == null ||
        R.update(e, this.app.screen.width, this.app.screen.height, this.player.x, this.player.y),
      (B = this.gloom) == null ||
        B.update(e, this.app.screen.width, this.app.screen.height, player.x, player.y),
      this.updateMapFires(),
      this.ambient.update(
        e,
        player.x,
        player.y,
        (A, _) => this.world3d.project(A, _).x,
        this.app.screen.width,
      ),
      this.mapEffects.update(e, player.x, player.y, (A) => this.addFx(A)),
      this.rebuildGrid(),
      !((U = this.loadout) != null && U.missingWeapon) && !dead)
    )
      for (const weapon of this.weapons) weapon.update(e, this);
    if (!dead) for (const A of hooks.tick) A(this, e);
    if (
      (this.time >= this.nextEnvCheck && ((this.nextEnvCheck = this.time + US), xy(this)),
      this.endless ? dead || this.endless.update(e) : ((z = this.coop) != null && z.replica) || this.spawn(e),
      this.t3 && this.t3.update(e, !((Y = this.coop) != null && Y.replica)),
      this.updateEnemies(e, t),
      this.updateProjectiles(e, t),
      this.updateHolyTrails(e),
      this.updatePulls(e),
      this.updateBastion(e),
      this.updateYggdrasil(e),
      this.updateBuffAuras(e),
      dead || this.updatePickups(e),
      this.updateFxList(t),
      !(o || this.endless))
    ) {
      if (this.story) {
        this.story.update(e);
        return;
      }
      if ((G = this.coop) != null && G.replica) {
        if (this.lootUntil < 0 && this.time >= this.timeUp) {
          this.meteorRain(e);
        }
        return;
      }
      if (
        this.closeAt < 0 &&
        (this.infinite
          ? this.hordeEnd
          : !this.rareWait &&
            this.nextBoss >= this.script.bosses.length &&
            !this.enemies.some((enemy) => enemy.def.boss && !enemy.dead))
      ) {
        if (this.infinite) {
          // fim da horda infinita: monstros e chefes somem (sem saque) para dar tempo de recolher o que ja caiu
          this.clearMobs();
          for (const enemy of this.enemies) if (enemy.def.boss && !enemy.dead) enemy.setState("dead");
        }
        this.closeAt = this.lootUntil = this.time + _X;
        audio.music(this.script.bgm);
        this.events.onAnnounce(translate("¡Victoria! Tienes {n} s para recoger el botín", { n: _X }));
        if ((O = this.coop) != null) {
          O.victory(_X);
        }
      }
      if (this.closeAt >= 0) {
        if (this.time >= this.closeAt) {
          this.state = "over";
          this.events.onGameOver(true);
        }
      } else {
        if (!this.infinite && this.time >= this.timeUp) {
          this.meteorRain(e);
        }
      }
    }
  }
  updateFxList(e) {
    for (let t = this.fx.length - 1; t >= 0; t--) {
      if (this.fx[t].update(e)) {
        this.fx[t].view.destroy({ children: true });
        this.fx.splice(t, 1);
      }
    }
    for (let t = this.numbers.length - 1; t >= 0; t--) {
      const s = this.numbers[t];
      s.update(e);
      if (s.dead) {
        s.view.destroy({ children: true });
        this.numbers.splice(t, 1);
      }
    }
  }
  storyWin() {
    if (this.state !== "over") {
      this.camFocus = null;
      this.state = "over";
      this.events.onGameOver(true);
    }
  }
  storySpawn(e, t, s) {
    return this.spawnEnemy(e, (1 + this.waveTime / (this.script.hpGrowth ?? 240)) * this.mobHp, false, {
      x: t,
      y: s,
    });
  }
  spawnBoss(e, t, s) {
    var r;
    const n = MONSTERS[e],
      o = this.spawnEnemy(e, this.mobHp, false, { x: t, y: s });
    if (!o) return null;
    const i = (r = this.script.bossHp) == null ? undefined : r[e];
    if (i) {
      o.maxHp = o.hp = Math.max(1, Math.round((o.maxHp * i) / n.hp));
    }
    this.bosses.push(o);
    this.events.onBosses(this.bosses);
    if (n.boss === "mvp") {
      this.events.onAnnounce(translate("¡MVP {name} ha aparecido!", { name: translate(n.name) }));
    } else {
      this.events.onAnnounce(translate("¡{name} ha aparecido!", { name: translate(n.name) }));
    }
    return o;
  }
  fadeMobs(e = 1 / 0, t = false) {
    if (t) {
      this.bossArena = true;
    }
    for (const enemy of this.enemies) {
      if (
        !(enemy.dead || enemy.def.boss || vecLength(enemy.x - this.player.x, enemy.y - this.player.y) > e)
      ) {
        enemy.setState("dead");
        if (this.fxRoom(true)) {
          this.addFx(
            fxSprite("fx_smoke", enemy.x, enemy.y, { add: false, scale: 0.8 * (enemy.def.scale ?? 1) }),
          );
        }
      }
    }
  }
  vanishEnemy(e) {
    e.removed = true;
    this.bossBrains.delete(e);
    this.bosses = this.bosses.filter((boss) => boss !== e);
    this.events.onBosses(this.bosses);
    if (!this.bosses.some((boss) => boss.def.boss === "mvp")) {
      audio.music(this.script.bgm);
    }
  }
  clearCombatFx() {
    var e, t, s;
    for (const projectile of this.projectiles) {
      projectile.view.destroy({ children: true });
      if ((e = projectile.model) != null) {
        e.dispose();
      }
    }
    this.projectiles = [];
    for (const holyTrail of this.holyTrails) holyTrail.trail.dispose();
    this.holyTrails = [];
    this.pulls = [];
    for (const weapon of this.weapons) weapon.clearScene(this);
    for (const n of this.buffAuras.values()) n.ring.dispose();
    this.buffAuras.clear();
    if ((t = this.bastion) != null) {
      t.dome.dispose();
    }
    this.bastion = null;
    if ((s = this.yggdrasil) != null) {
      s.circle.dispose();
    }
    this.yggdrasil = null;
    for (const pickup of this.pickups) pickup.dead = true;
    this.sweepPickups();
  }
  set outdoors(e) {
    var t;
    if ((t = this.gloom) != null) {
      t.setOff(e);
    }
  }
  get noSummons() {
    return this.isStory && this.bossArena;
  }
  get mapAreas() {
    return this.script.areas;
  }
  get lowerFloor() {
    var e;
    return !!((e = this.gate) != null && e.crossed);
  }
  warpsChanged() {
    this.warpFxAt = 0;
  }
  get mvpTimed() {
    return this.mvpUntil >= 0 && this.mvpUntil < fr / 2;
  }
  get timeUp() {
    var e;
    return this.netLeft !== null && (e = this.coop) != null && e.replica
      ? this.time + this.netLeft - Math.min(this.time - this.netAt, dM)
      : this.mvpUntil >= 0
        ? this.mvpUntil
        : this.script.runLength + this.hostLag;
  }
  // Horda infinita (opcao na tela de dificuldade): a fase nao termina. Quando todos os chefes caem, eles voltam
  // um minuto depois, com mais vida a cada rodada. So solo, e fora de historia, arena, trono e torre.
  get infinite() {
    return this.difficulty.horde === 1 && !this.endless && !this.isStory && !this.coop && !this.script.arena && !this.script.throne;
  }
  nextRound() {
    this.hordeRound++;
    this.nextBoss = 0;
    this.hordeOffset = this.time - this.hostLag + 60 - (this.script.bosses[0]?.t ?? 0);
    this.events.onAnnounce(translate("¡Ronda {n}! Los jefes vuelven en 1 minuto, más fuertes.", { n: this.hordeRound + 1 }));
  }
  secsToTimeUp() {
    return this.timeUp - this.time;
  }
  netClock(e) {
    this.netLeft = e;
    this.netAt = this.time;
  }
  meteorRain(e) {
    const t = this.time - this.timeUp;
    for (
      this.meteorsOn ||
        ((this.meteorsOn = true),
        this.events.onAnnounce(translate("¡Se acabó el tiempo! Lluvia de meteoritos"))),
        this.meteorAcc += e * Math.min(6, 1.5 + t / 8);
      this.meteorAcc >= 1;
    ) {
      this.meteorAcc -= 1;
      const player = this.player,
        n = nextRandom() * Math.PI * 2,
        o = nextRandom() < 0.5 ? 0 : 60 + nextRandom() * 220,
        i = player.x + detCos(n) * o,
        r = player.y + detSin(n) * o,
        l = 3.5 * (TILE / 2),
        c = fxTexture("tex_magic_target"),
        u = c ? this.groundSprite(c, true, false) : null;
      if (u) {
        u.x = i;
        u.y = r;
        u.size = l * 2;
        u.alpha = 0.8;
      }
      this.schedule(0.5, () => {
        const h = effectAt(`str_meteor${1 + Math.floor(random() * 4)}`, i, r);
        if (h) {
          this.addFx(h);
        }
        audio.play("meteor", 0.4, 4);
      });
      this.schedule(1.15, () => {
        if (u != null) {
          u.dispose();
        }
        this.shake(0.15, 4);
        if (vecLength(this.player.x - i, this.player.y - r) < l) {
          this.hurtPlayer(this.stats.maxHp * (0.15 + t * 0.02), undefined, true);
        }
        for (const h of this.enemiesInRadius(i, r, l)) {
          if (!h.def.boss) {
            this.killEnemy(h);
          }
        }
      });
    }
  }
  updateCamera() {
    const player = this.player;
    let t = 0,
      s = 0;
    if (this.shakeLeft > 0) {
      t = (random() - 0.5) * 2 * this.shakeAmp;
      s = (random() - 0.5) * 2 * this.shakeAmp;
    }
    const camFocus = this.camFocus ?? player;
    this.world3d.setView(camFocus.x + t, camFocus.y + s);
    this.zoom = this.world3d.scaleAt(camFocus.x, camFocus.y);
  }
  moveTo(e, t) {
    if (this.state !== "playing" || this.player.dead) return;
    const player = this.player;
    let n = vo(e, this.bounds.x0, this.bounds.x1),
      o = vo(t, this.bounds.y0, this.bounds.y1);
    if (this.walk) {
      [n, o] = this.walk.nearestWalkable(n, o);
      this.movePath = this.walk.pathTo(player.x, player.y, n, o);
    } else {
      this.movePath = [{ x: n, y: o }];
    }
  }
  zoomBy(e) {
    cameraRig.targetZoom = vo(cameraRig.targetZoom + XV(e) * 1.1, 0, 1);
  }
  screenPos(e, t, s = 0) {
    return this.world3d.project(e, t, this.world3d.spriteLift(s));
  }
  passiveFx(e) {
    const player = this.player,
      s = (o) => o && this.addFx(o),
      n = (o) => anchorTo(o, player);
    switch (e) {
      case "blessing":
        audio.play("ef_blessing", 0.5);
        s(n(uc("fx_blessing", player.x, player.y, { lift: 110 })));
        s(n(burstParticles(player.x, player.y, fxTexture("tex_pok2"), 10, 1753087, 1200, 128, 0.2)));
        break;
      case "increase_agi":
        audio.play("ef_incagility", 0.5);
        s(n(p8(player.x, player.y, true)));
        break;
      case "angelus":
        audio.play("ef_angelus", 0.5);
        s(n(effectAt("str_angelus", player.x, player.y, 1, 0)));
        break;
      case "concentration":
        audio.play("ac_concentration", 0.5);
        s(n(effectAt("str_concentration", player.x, player.y, 1, 0)));
        break;
      case "energy_coat":
        s(n(effectAt("str_energycoat", player.x, player.y, 1, 0)));
        break;
      case "endure":
        audio.play("ef_endure", 0.5);
        break;
      default:
        audio.play("ef_beginspell", 0.35);
    }
  }
  groundSprite(e, t = true, s = true) {
    return this.world3d.addGroundSprite(e, t, s);
  }
  zoneDecal(e, t = 0) {
    return this.world3d.addZone(e, t);
  }
  wave(e, t, s) {
    this.world3d.addWave(e, t, s);
  }
  fireWave(e, t, s) {
    this.world3d.addFireWave(e, t, s);
  }
  firePatch(e, t, s) {
    this.world3d.addFirePatch(e, t, s);
  }
  fx3d(e, t, s) {
    this.world3d.add3D(e, t, s);
  }
  fireball(e, t, s) {
    this.world3d.addFireball(e, t, s);
  }
  summon(e, t, s, n, o = 110) {
    if (!this.noSummons) {
      if (this.endless) return this.endless.summon(e, t, s, n, o);
      for (let i = 0; i < n; i++) {
        const r = (i / n) * Math.PI * 2 + nextRandom() * 0.4;
        let l = t + detCos(r) * o,
          c = s + detSin(r) * o;
        if (this.walk) {
          [l, c] = this.walk.nearestWalkable(l, c);
        }
        if (
          this.spawnEnemy(e, (1 + this.waveTime / (this.script.hpGrowth ?? 240)) * this.mobHp, false, {
            x: l,
            y: c,
          }) &&
          this.fxRoom(true)
        ) {
          this.addFx(fxSprite("fx_smoke", l, c, { add: false, scale: 0.8 }));
        }
      }
    }
  }
  forceKill(e) {
    this.killEnemy(e);
  }
  isThrone() {
    return !!this.script.throne;
  }
  runSecs() {
    return this.waveTime;
  }
  scriptSecs() {
    return this.time - this.hostLag;
  }
  runLength() {
    return this.script.runLength;
  }
  spawnElite(e, t, s) {
    return this.noSummons || this.endless
      ? null
      : this.spawnEnemy(
          e,
          (1 + this.waveTime / (this.script.hpGrowth ?? 240)) * this.mobHp,
          false,
          { x: t, y: s },
          true,
        );
  }
  t3Pulse(e) {
    e.t3Fx = true;
    const t = e.def.id === oA,
      s = [this.zoneDecal("circle"), this.zoneDecal("circle")];
    for (const r of s) {
      if (t) {
        r.setTint(0.45, 0.95, 0.55);
      } else {
        r.setTint(0.75, 0.45, 1);
      }
      r.x = e.x;
      r.y = e.y;
    }
    const n = e.def.radius * 1.4,
      o = t ? 220 : 170,
      i = 1.6;
    this.addFx({
      view: new Container(),
      update: () => {
        if (e.dead || e.removed) {
          for (const r of s) r.dispose();
          return true;
        }
        for (let r = 0; r < 2; r++) {
          const l = (((this.time / i + r * 0.5) % 1) + 1) % 1,
            c = s[r];
          c.w = c.h = 2 * (n + (o - n) * l);
          c.alpha = 0.75 * (1 - l);
          c.x = e.x;
          c.y = e.y;
        }
        return false;
      },
    });
  }
  addBrain(e, t) {
    this.bossBrains.set(e, new $p(e, [], t));
  }
  spawnMinion(e, t, s) {
    return this.noSummons || this.endless
      ? null
      : this.spawnEnemy(e, (1 + this.waveTime / (this.script.hpGrowth ?? 240)) * this.mobHp, false, {
          x: t,
          y: s,
        });
  }
  cylinder(e, t, s) {
    this.world3d.addCylinder(e, t, s);
  }
  shake(e, t) {
    if (settings.screenShake) {
      this.shakeLeft = Math.max(this.shakeLeft, e);
      this.shakeAmp = Math.max(this.shakeAmp, t);
    }
  }
  pixelScale(e, t) {
    return this.world3d.scaleAt(e, t);
  }
  angelWings() {
    var s, n;
    if ((s = this.wings) != null) {
      s.s.destroy();
    }
    if ((n = this.wings) != null) {
      n.feathers.destroy();
    }
    const sheetSprite = new SheetSprite(assets.sheet("fx_angelwing"), "a0");
    sheetSprite.y = -48;
    sheetSprite.alpha = 0;
    this.player.view.addChildAt(sheetSprite, 1);
    const sheetSprite2 = new SheetSprite(assets.sheet("fx_angelfeather"), "a0");
    sheetSprite2.y = -48;
    sheetSprite2.visible = false;
    this.player.view.addChild(sheetSprite2);
    this.wings = { s: sheetSprite, feathers: sheetSprite2, t: 0 };
  }
  updateWings(e) {
    const wings = this.wings;
    if (!wings) return;
    const s = e * 1e3;
    wings.t += s;
    wings.s.update(s);
    const n = wings.s.duration - wings.t,
      o = Math.min(1, wings.t / w7_2);
    wings.s.alpha = k7_2 * Math.max(0, Math.min(o, n / 400));
    wings.s.scale.set(0.85 + 0.15 * o);
    if (wings.t >= x7_2) {
      wings.feathers.visible = true;
      wings.feathers.update(s);
      wings.feathers.alpha = 0.9;
    }
    if (!(n > 0)) {
      wings.s.destroy();
      wings.feathers.destroy();
      this.wings = null;
    }
  }
  renderWorld() {
    var n, o;
    const now = performance.now(),
      t = Math.min(0.1, (now - this.lastFrame) / 1e3);
    this.lastFrame = now;
    const s = (this.keys.has("q") ? 1 : 0) - (this.keys.has("e") ? 1 : 0) - inputAxes.look.x;
    if (s) {
      cameraRig.targetYaw += s * t * 1.3;
    }
    if (inputAxes.look.y) {
      this.zoomBy(GV(-inputAxes.look.y * t * 1.6));
    }
    XY(t);
    this.updateWings(t);
    if ((n = this.mouse) != null) {
      n.update(t, this.state === "playing");
    }
    if (this.shakeLeft > 0) {
      this.shakeLeft -= t;
      if (this.shakeLeft <= 0) {
        this.shakeAmp = 0;
      }
    }
    this.updateCamera();
    this.placeOverlay();
    if ((o = this.story) != null) {
      o.render();
    }
    this.fxLayer.alpha = settings.fxOpacity;
    this.world3d.render(this.entityLayer);
  }
  placePlayerBar() {
    if (!this.playerBar) {
      this.playerBar = { g: new Graphics(), frac: -1 };
      this.playerBar.g.zIndex = -3;
      this.numberLayer.sortableChildren = true;
      this.numberLayer.addChildAt(this.playerBar.g, 0);
    }
    const playerBar = this.playerBar,
      player = this.player,
      s = Math.max(0, Math.min(1, this.hp / this.stats.maxHp));
    if (Math.abs(s - playerBar.frac) > 0.002) {
      playerBar.frac = s;
      const i = 50;
      playerBar.g.clear();
      playerBar.g.rect(-i / 2 - 1, -1, i + 2, 7).fill({ color: 1053468, alpha: 0.85 });
      playerBar.g.rect(-i / 2, 0, i * s, 5).fill(s < 0.25 ? 15220780 : 3133514);
      playerBar.g.rect(-i / 2, 0, i * s, 2).fill({ color: 16777215, alpha: 0.35 });
    }
    const n = this.pixelScale(player.view.x, player.view.y),
      o = this.screenPos(player.view.x, player.view.y);
    playerBar.g.position.set(Math.round(o.x), Math.round(o.y + 8 * n));
    playerBar.g.scale.set(Math.max(0.8, Math.min(2.2, n)));
    playerBar.g.visible = n > 0 && !player.dead && !cameraRig.rig && player.view.visible;
    playerBar.g.alpha = player.view.alpha;
  }
  placeHpBars() {
    for (const [e, t] of this.hpBars) {
      if (e.dead || !this.enemies.includes(e)) {
        t.g.destroy();
        this.hpBars.delete(e);
      }
    }
    for (const enemy of this.enemies) {
      if (enemy.dead || !(enemy.elite || enemy.def.boss)) continue;
      let t = this.hpBars.get(enemy);
      if (!t) {
        t = { g: new Graphics(), top: 0, frac: -1 };
        this.hpBars.set(enemy, t);
        t.g.zIndex = enemy.def.boss || enemy.def.t3 ? -1 : -2;
        this.numberLayer.sortableChildren = true;
        this.numberLayer.addChildAt(t.g, 0);
      }
      t.top = Math.max(t.top, enemy.sprite.height);
      const s = Math.max(0, enemy.hp / enemy.maxHp);
      if (Math.abs(s - t.frac) > 0.002) {
        t.frac = s;
        const i = enemy.def.t3
          ? a7_2
          : enemy.def.boss === "mvp"
            ? 16726843
            : enemy.def.boss === "mini"
              ? 16751150
              : 16762940;
        t.g.clear();
        if (enemy.def.boss) {
          MM(t.g, enemy.def.boss, i, s);
        } else {
          if (enemy.def.t3) {
            MM(t.g, "mini", i, s);
          } else {
            t.g.rect(-46 / 2 - 1, -1, 48, 7).fill({ color: 1053468, alpha: 0.85 });
            t.g.rect(-46 / 2, 0, 46 * s, 5).fill(i);
            t.g.rect(-46 / 2, 0, 46 * s, 2).fill({ color: 16777215, alpha: 0.35 });
          }
        }
      }
      const n = this.pixelScale(enemy.view.x, enemy.view.y),
        o = this.screenPos(enemy.view.x, enemy.view.y);
      t.g.position.set(Math.round(o.x), Math.round(enemy.def.t3 ? o.y + s7_2 * n : o.y - (t.top + 10) * n));
      t.g.scale.set(Math.max(0.8, Math.min(2.2, n)));
      t.g.visible = n > 0;
      t.g.alpha = enemy.view.alpha;
    }
  }
  placeOverlay() {
    for (const e of this.fx) {
      const lift = e.lift ?? 0;
      e.anchor ?? (e.anchor = { x: e.view.x, y: e.view.y + lift });
      const s = this.screenPos(e.anchor.x, e.anchor.y, lift),
        n = this.pixelScale(e.anchor.x, e.anchor.y);
      e.view.position.set(s.x, s.y);
      e.view.scale.set(n, e.upright ? n : n * this.world3d.groundSquashAt(e.anchor.x, e.anchor.y));
      e.view.visible = n > 0;
    }
    for (const projectile of this.projectiles) {
      const t = projectile.y + mr,
        s = (i, r, l) =>
          Math.max(0, projectile.h0 + projectile.hSlope * l - this.heightAt(i, r)) +
          this.world3d.spriteLift(mr),
        n = this.world3d.project(projectile.x, t, s(projectile.x, t, projectile.travel)),
        o = this.pixelScale(projectile.x, t);
      if (
        (projectile.view.position.set(n.x, n.y),
        projectile.view.scale.set(o * projectile.baseScale),
        (projectile.view.visible = o > 0),
        projectile.orient !== null && !projectile.spin)
      ) {
        const i = projectile.x + projectile.vx * 0.03,
          r = t + projectile.vy * 0.03,
          l = this.world3d.project(
            i,
            r,
            s(i, r, projectile.travel + vecLength(projectile.vx, projectile.vy) * 0.03),
          );
        projectile.view.rotation = detAtan2(l.y - n.y, l.x - n.x) + projectile.orient;
      }
    }
    this.placeHpBars();
    this.placePlayerBar();
    for (const number of this.numbers) {
      const t = this.screenPos(number.x, number.y, number.lift),
        s = Math.min(2.5, this.pixelScale(number.x, number.y));
      number.view.position.set(t.x + number.offX * s, t.y);
      number.view.scale.set(number.scale * number.size * number.bump * s);
      number.view.visible = s > 0;
    }
  }
  heightAt(e, t) {
    return this.world3d.heightAt(e, t);
  }
  stateHash() {
    const float64Array = new Float64Array(1),
      uint32Array = new Uint32Array(float64Array.buffer);
    let s = 2166136261;
    const n = (i) => {
        s ^= i >>> 0;
        s = Math.imul(s, 16777619) >>> 0;
      },
      o = (i) => {
        float64Array[0] = i;
        n(uint32Array[0]);
        n(uint32Array[1]);
      };
    o(this.ticks);
    o(this.time);
    o(this.player.x);
    o(this.player.y);
    o(this.hp);
    o(this.kills);
    for (const enemy of this.enemies)
      if (!enemy.dead) {
        for (let r = 0; r < enemy.def.id.length; r++) n(enemy.def.id.charCodeAt(r));
        o(enemy.x);
        o(enemy.y);
        o(enemy.hp);
      }
    return s.toString(16).padStart(8, "0");
  }
  logicReach() {
    return dc;
  }
  inView(e, t) {
    const s = e - this.player.x,
      n = t - this.player.y;
    return s * s + n * n <= n7_2;
  }
  onScreen(e, t) {
    const s = this.world3d.project(e, t);
    return s.x > 0 && s.x < this.app.screen.width && s.y > 0 && s.y < this.app.screen.height + 20;
  }
  spawn(e) {
    var c, u;
    if (
      this.infinite &&
      !this.hordeEnd &&
      this.nextBoss >= this.script.bosses.length &&
      !this.enemies.some((enemy) => enemy.def.boss && !enemy.dead)
    )
      this.nextRound();
    const t = this.story ? undefined : this.script.bosses[this.nextBoss],
      s = t && MONSTERS[t.id].boss === "mvp" && this.gate && !this.gate.crossed;
    if (t && !s && this.time - this.hostLag >= t.t + this.hordeOffset) {
      const h = t,
        m = MONSTERS[h.id],
        boss = m.group ? this.bosses.find((boss2) => boss2.def.group === m.group && !boss2.dead) : undefined;
      let g =
        m.boss === "mvp" && this.script.mvpAt
          ? { x: (this.script.mvpAt[0] + 0.5) * (TILE / 2), y: (this.script.mvpAt[1] + 0.5) * (TILE / 2) }
          : undefined;
      if (h.id === this.rareId && this.rareAt) {
        g = this.rareAt;
      }
      const arena = this.script.arena;
      if ((arena && !boss && (g = this.arenaSpot() ?? undefined), boss)) {
        const v = nextRandom() * Math.PI * 2,
          [x, k] = [boss.x + detCos(v) * 90, boss.y + detSin(v) * 90],
          [M, E] = this.walk ? this.walk.nearestWalkable(x, k) : [x, k];
        g = { x: M, y: E };
      }
      const p = this.spawnEnemy(h.id, this.mobHp, false, g),
        b = p && ((c = this.script.bossHp) == null ? undefined : c[h.id]);
      if (p && b) {
        p.maxHp = p.hp = Math.max(1, Math.round((p.maxHp * b) / MONSTERS[h.id].hp));
      }
      if (p && this.hordeRound) p.maxHp = p.hp = Math.round(p.maxHp * (1 + 0.5 * this.hordeRound));
      if (p) {
        this.nextBoss++;
      }
      if (p) {
        this.bosses.push(p);
        this.events.onBosses(this.bosses);
        if (
          this.script.bosses.length - this.nextBoss - (this.rareId && h.id !== this.rareId ? 1 : 0) <= 0 &&
          !this.script.throne &&
          !this.infinite
        ) {
          this.clearMobs();
          this.mvpUntil = h.id === this.rareId || arena ? fr : this.time + xX;
        } else {
          if (this.script.bossLull) {
            this.lullUntil = this.time + this.script.bossLull;
          }
        }
        if (arena) {
          if (this.nextBoss === 1) {
            audio.music("boss");
            this.events.onAnnounce(translate("¡Todos los MVP y jefes han aparecido!"));
          }
        } else {
          if (m.boss === "mvp") {
            audio.music("boss");
            this.events.onAnnounce(translate("¡MVP {name} ha aparecido!", { name: translate(m.name) }));
          } else {
            if (m.group) {
              if (!boss) {
                this.events.onAnnounce(
                  translate("¡Los {name} han aparecido!", { name: translate(yX[m.group] ?? m.name) }),
                );
              }
            } else {
              this.events.onAnnounce(translate("¡{name} ha aparecido!", { name: translate(m.name) }));
            }
          }
        }
      }
    }
    if (this.closeAt >= 0) return;
    const wave =
        this.script.waves.find((wave2) => this.waveTime >= wave2.from && this.waveTime < wave2.to) ??
        this.script.waves[this.script.waves.length - 1],
      o = (1 + this.waveTime / (this.script.hpGrowth ?? 240)) * this.mobHp;
    if (
      (this.time >= this.nextHordeAt &&
        ((this.nextHordeAt += this.hordeEvery),
        (this.infinite || this.time - this.hostLag < this.script.runLength) &&
          !this.bossArena &&
          !this.isStory &&
          !this.script.arena &&
          this.time >= this.lullUntil &&
          !(this.script.hordeWall && this.spawnHold) &&
          this.horde(this.mixPool ?? wave.pool, o)),
      this.bossArena || this.spawnHold || this.time < this.lullUntil)
    )
      return;
    const i = this.enemies.reduce((h, m) => h + (m.dead ? 0 : 1), 0),
      r = this.waveTime < rM && !this.script.arena ? lM + (1 - lM) * (this.waveTime / rM) : 1,
      l = this.difficulty.count * (((u = this.coop) == null ? undefined : u.partyScale().count) ?? 1);
    if (!(i >= wave.maxAlive * l * r))
      for (this.spawnAcc += e * wave.perSecond * l * r; this.spawnAcc >= 1; ) {
        this.spawnAcc -= 1;
        const mixPool = this.mixPool ?? wave.pool;
        this.spawnEnemy(mixPool[Math.floor(nextRandom() * mixPool.length)], o);
      }
  }
  spawnAnchors() {
    var t;
    const e = (t = this.coop) == null ? undefined : t.allies();
    return e != null && e.length ? (this.player.dead || e.unshift(this.player), e) : [this.player];
  }
  randomAnchor() {
    const e = this.spawnAnchors();
    return e[Math.floor(nextRandom() * e.length)];
  }
  arenaSpot() {
    const bounds = this.bounds,
      t = this.spawnAnchors();
    for (let s = 0; s < 24; s++) {
      const n = bounds.x0 + nextRandom() * (bounds.x1 - bounds.x0),
        o = bounds.y0 + nextRandom() * (bounds.y1 - bounds.y0);
      if (this.spawnable(n, o) && !t.some((i) => (i.x - n) * (i.x - n) + (i.y - o) * (i.y - o) < xM * xM))
        return { x: n, y: o };
    }
    return null;
  }
  spawnable(e, t) {
    const bounds = this.bounds;
    return e <= bounds.x0 || e >= bounds.x1 || t <= bounds.y0 || t >= bounds.y1
      ? false
      : !this.walk || (this.walk.walkable(e, t) && this.walk.reachable(e, t));
  }
  farDoor() {
    const spawnAt = this.script.spawnAt;
    if (!spawnAt || !this.walk) return null;
    const player = this.player;
    let s = null,
      n = -1;
    for (const [o, i] of spawnAt) {
      const r = (o + 0.5) * (TILE / 2),
        l = (i + 0.5) * (TILE / 2);
      if (!this.spawnable(r, l)) continue;
      const c = (r - player.x) * (r - player.x) + (l - player.y) * (l - player.y);
      if (c > n) {
        n = c;
        s = { x: r, y: l };
      }
    }
    return s ?? this.spawnPoint();
  }
  spawnPoint(e = this.randomAnchor()) {
    const spawnAt = this.script.spawnAt;
    if (spawnAt && this.walk)
      for (let s = 0; s < 12; s++) {
        const [n, o] = spawnAt[Math.floor(nextRandom() * spawnAt.length)],
          i = (n + 0.5 + (nextRandom() * 2 - 1) * 3) * (TILE / 2),
          r = (o + 0.5 + (nextRandom() * 2 - 1) * 3) * (TILE / 2);
        if (!(!this.walk.walkable(i, r) || !this.walk.reachable(i, r))) {
          if (this.onScreen(i, r) && this.fxRoom(true)) {
            this.addFx(fxSprite("fx_smoke", i, r, { add: false, scale: 0.7 }));
          }
          return { x: i, y: r };
        }
      }
    for (let s = 0; s < 24; s++) {
      const n = nextRandom() * Math.PI * 2,
        o = dc + i0 + (s >= 12 ? nextRandom() * 400 : 0);
      let i = e.x + detCos(n) * o,
        r = e.y + detSin(n) * o;
      if (!this.spawnable(i, r)) {
        if (this.map.warps.length || !this.walk) continue;
        const bounds = this.bounds,
          c = this.walk.nearestReachable(
            Math.min(bounds.x1 - 1, Math.max(bounds.x0 + 1, i)),
            Math.min(bounds.y1 - 1, Math.max(bounds.y0 + 1, r)),
            Math.ceil(o / (TILE / 2)) + 2,
          );
        if (!c) continue;
        i = c[0];
        r = c[1];
      }
      if (!this.deterministic && this.onScreen(i, r) && this.fxRoom(true)) {
        this.addFx(fxSprite("fx_smoke", i, r, { add: false, scale: 0.7 }));
      }
      return { x: i, y: r };
    }
    if (this.walk && this.map.warps.length) {
      const s = this.logicReach();
      for (let n = 0; n < 30; n++) {
        const o = e.x + (nextRandom() * 2 - 1) * s,
          i = e.y + (nextRandom() * 2 - 1) * s;
        if (
          !(vecLength(o - e.x, i - e.y) < Y8) &&
          !(!this.walk.walkable(o, i) || !this.walk.reachable(o, i))
        ) {
          if (this.onScreen(o, i) && this.fxRoom(true)) {
            this.addFx(fxSprite("fx_smoke", o, i, { add: false, scale: 0.7 }));
          }
          return { x: o, y: i };
        }
      }
    }
    return null;
  }
  warpSwirls() {
    var s;
    if (!this.warpFx.length || this.time < this.warpFxAt) return;
    this.warpFxAt = this.time + 0.7;
    const e = fxTexture("tex_ring_blue");
    if (!e) return;
    const t = TILE / 2;
    for (const [key, value] of this.warpFx.entries()) {
      if (
        !(
          !((s = this.walk) != null && s.warpOpen(key)) ||
          vecLength(value.x - this.player.x, value.y - this.player.y) > this.world3d.viewReach + 200
        )
      ) {
        this.cylinder(value.x, value.y, {
          texture: e,
          bottom: 1.3 * t,
          top: 1.5 * t,
          height: 2.6 * t,
          duration: 1500,
          alpha: 0.55,
          animation: 1,
          rotate: true,
          fade: true,
        });
        this.cylinder(value.x, value.y, {
          texture: e,
          bottom: 0.8 * t,
          top: 1.1 * t,
          height: 3.4 * t,
          duration: 1500,
          delay: 350,
          alpha: 0.45,
          color: [0.7, 0.85, 1],
          animation: 1,
          rotate: true,
          fade: true,
        });
      }
    }
  }
  recycleDistance() {
    const e = this.deterministic ? dc : this.world3d.viewReach;
    return Math.max(dc, e) + i0 + 500;
  }
  horde(e, t) {
    var i;
    const s = Math.round(
        Math.min(120, 36 + this.time / 8) *
          this.difficulty.count *
          (((i = this.coop) == null ? undefined : i.partyScale().count) ?? 1),
      ),
      n = this.logicReach() + i0;
    let o = 0;
    if (this.script.hordeWall) o = this.hordeAtWalls(e, t, s, this.script.hordeWall);
    else {
      const r = this.spawnAnchors(),
        l = Math.round(s / r.length);
      for (let c = 0; c < l * r.length; c++) {
        const u = r[c % r.length],
          h = (Math.floor(c / r.length) / l) * Math.PI * 2 + (nextRandom() - 0.5) * 0.04;
        for (const m of [0, 90, 180]) {
          const f = n + m + nextRandom() * 40,
            g = u.x + detCos(h) * f,
            y = u.y + detSin(h) * f;
          if (
            g <= this.bounds.x0 ||
            g >= this.bounds.x1 ||
            y <= this.bounds.y0 ||
            y >= this.bounds.y1 ||
            (this.walk && (!this.walk.walkable(g, y) || !this.walk.reachable(g, y)))
          )
            continue;
          const p = this.spawnEnemy(e[Math.floor(nextRandom() * e.length)], t, false, { x: g, y });
          if (p) {
            p.speedMult = cM;
            o++;
          }
          break;
        }
      }
    }
    if (o) {
      audio.play("mc_loud", 0.5);
      this.events.onAnnounce(translate("¡Una horda te rodea!"));
    }
  }
  hordeAtWalls(e, t, s, n) {
    const o = n.half - 40,
      i = 8 * o;
    let r = 0;
    for (let l = 0; l < s; l++) {
      const c = ((l + nextRandom() * 0.5) / s) * i,
        u = Math.min(3, Math.floor(c / (2 * o))),
        h = c - u * 2 * o - o;
      let m = u === 0 ? n.x + h : u === 1 ? n.x + o : u === 2 ? n.x - h : n.x - o,
        f = u === 0 ? n.y - o : u === 1 ? n.y + h : u === 2 ? n.y + o : n.y - h;
      for (let y = 0; y < 4 && this.walk && !(this.walk.walkable(m, f) && this.walk.reachable(m, f)); y++) {
        m += (n.x - m) * 0.08;
        f += (n.y - f) * 0.08;
      }
      if (this.walk && !(this.walk.walkable(m, f) && this.walk.reachable(m, f))) continue;
      const g = this.spawnEnemy(e[Math.floor(nextRandom() * e.length)], t, false, { x: m, y: f });
      if (g) {
        g.speedMult = cM;
        r++;
        if (l % 3 === 0 && this.onScreen(m, f) && this.fxRoom(true)) {
          this.addFx(fxSprite("fx_smoke", m, f, { add: false, scale: 0.6 }));
        }
      }
    }
    return r;
  }
  groundWarning(e, t, s, n, o, i) {
    const r = this.zoneDecal("circle");
    r.x = e;
    r.y = t;
    r.w = r.h = 2 * s;
    r.progress = 0;
    let l = 0,
      c = false;
    this.addFx({
      view: new Container(),
      update: (u) => {
        if (((l += u / 1e3), !c && o.dead)) {
          r.dispose();
          return true;
        }
        if (!c) {
          if (((r.progress = Math.min(1, l / n)), (r.alpha = Math.min(1, l / 0.15)), l < n)) return false;
          c = true;
          l = 0;
          i();
        }
        r.flash = Math.max(0, 1 - l / 0.25);
        r.alpha = Math.max(0, 1 - l / 0.25);
        return l < 0.25 ? false : (r.dispose(), true);
      },
    });
  }
  openGate() {
    var e;
    if (!(!this.gate || this.gate.open || this.gate.crossed)) {
      this.gate.open = true;
      if ((e = this.walk) != null) {
        e.setWarpOpen(this.gate.down, true);
      }
      this.warpFxAt = 0;
      audio.play("ef_portal", 0.7, 2);
      this.events.onAnnounce(translate("¡Se ha abierto la escalera a la planta inferior!"));
    }
  }
  crossGate() {
    if (this.gate) {
      this.gate.crossed = true;
      this.events.onAnnounce(translate("Planta inferior: ya no hay vuelta atrás"));
    }
  }
  leaveUpperFloor() {
    if (!(!this.gate || !this.walk)) {
      this.gate.open = false;
      this.walk.setWarpOpen(this.gate.down, false);
      this.walk.updateFlow(this.player.x, this.player.y);
      for (const enemy of this.enemies) {
        if (!(enemy.dead || enemy.def.boss || this.walk.reachable(enemy.x, enemy.y))) {
          this.schedule(nextRandom() * 0.8, () => {
            if (!enemy.dead) {
              enemy.setState("dead");
            }
          });
        }
      }
    }
  }
  clearMobs() {
    this.bossArena = true;
    for (const enemy of this.enemies) {
      if (!(enemy.dead || enemy.def.boss)) {
        this.schedule(nextRandom() * 1.2, () => {
          if (!enemy.dead) {
            enemy.setState("dead");
            if (this.fxRoom(true)) {
              this.addFx(
                fxSprite("fx_smoke", enemy.x, enemy.y, { add: false, scale: 0.8 * (enemy.def.scale ?? 1) }),
              );
            }
          }
        });
      }
    }
  }
  spawnEnemy(e, t, s = true, n, o = false) {
    var m, f;
    const i = MONSTERS[e];
    if (i.sprout && this.enemies.reduce((g, y) => g + (!y.dead && y.def === i ? 1 : 0), 0) >= i.sprout.cap)
      return null;
    const r = !n && i.sprout ? this.sproutPoint(i.sprout.min, i.sprout.max) : null,
      l = n ?? r ?? this.spawnPoint();
    if (!l) return null;
    let c = s && !i.boss && !this.isStory && this.time >= this.nextEliteAt;
    if (c) {
      this.nextEliteAt += this.eliteEvery;
    }
    if (o && !i.boss) {
      c = true;
    }
    const u = new mJ(i, l.x, l.y, t, c);
    u.bornAt = this.time;
    const h = (m = this.coop) == null ? undefined : m.partyScale();
    if ((h && (u.maxHp = u.hp = Math.max(1, Math.round(u.maxHp * (i.boss ? h.boss : h.hp)))), !i.boss)) {
      const g = mO(this.script, this.waveTime);
      let y = ((f = this.script.mobHpBy) == null ? undefined : f[e]) ?? 1,
        p = 1,
        b = 1;
      if (this.mixPool) {
        const idx = this.script.waves.findIndex(
            (wave) => this.waveTime >= wave.from && this.waveTime < wave.to,
          ),
          M = this.waveRef[idx < 0 ? this.waveRef.length - 1 : idx];
        y = i.hp > 0 ? M.hp / i.hp : 1;
        p = i.damage > 0 ? M.damage / i.damage : 1;
        b = i.exp > 0 ? M.exp / i.exp : 1;
      }
      u.maxHp = u.hp = Math.max(1, Math.round(u.maxHp * g.hp * (this.script.mobHp ?? 1) * y));
      u.damage = Math.max(1, Math.round(u.damage * g.damage * p * (this.script.mobAtk ?? 1)));
      u.gemMult = g.gems * (this.script.gemExp ?? 1) * b;
      const climb = this.script.climb;
      if (climb) {
        const k = 1 + (climb - 1) * Math.min(1, this.waveTime / this.script.runLength);
        u.maxHp = u.hp = Math.round(u.maxHp * k);
        u.damage = Math.round(u.damage * k);
      }
      const hpClimb = this.script.hpClimb;
      if (
        (hpClimb &&
          (u.maxHp = u.hp =
            Math.round(
              u.maxHp * (1 + (hpClimb - 1) * Math.sqrt(Math.min(1, this.waveTime / this.script.runLength))),
            )),
        this.script.mobCurve)
      ) {
        const k = SX(this.script, this.waveTime);
        u.maxHp = u.hp = Math.max(1, Math.round(u.maxHp * k.hp));
        u.damage = Math.max(1, Math.round(u.damage * k.dmg));
      }
    }
    if (!this.endless) {
      u.maxHp = u.hp = Math.max(1, Math.round(u.maxHp * 0.95));
    }
    u.damage = Math.round(u.damage * this.mobDmg * (this.script.mobDmg ?? 1));
    if (i.boss && this.t3Boss) {
      u.maxHp = u.hp = Math.round(u.maxHp * Ep.hp);
      u.damage = Math.round(u.damage * Ep.dmg);
    }
    if (i.boss) {
      this.bossBrains.set(u, this.bossBrain(u));
    }
    this.enemies.push(u);
    this.entityLayer.addChild(u.view);
    if (r) {
      this.emerge(u);
    }
    return u;
  }
  addRareBoss() {
    const rare = this.script.rare;
    if (!(!rare || this.script.bosses.some((boss) => boss.id === rare.id))) {
      this.rareId = rare.id;
      this.script = { ...this.script, bosses: [...this.script.bosses, { t: fr, id: rare.id }] };
    }
  }
  rareBossDown(e) {
    var t;
    if (!this.rareId) {
      if (this.rareAsk && e.def.boss === "mvp" && !this.rareCalled) {
        this.askRare(e.x, e.y);
      }
      return;
    }
    if (e.def.boss === "mvp" && e.def.id !== this.rareId && !this.rareCalled) {
      this.summonRare(e.x, e.y);
    }
    if (e.def.id === this.rareId) {
      if ((t = this.atmosphere) != null) {
        t.setOmen(false);
      }
    }
  }
  springTrap() {}
  trapCheck(e) {
    const dead = this.player.dead || this.state === "over";
    let s = 0;
    for (const enemy of this.enemies) {
      if (enemy.trap && !enemy.dead) {
        s++;
      }
    }
    const n = this.trapAt === -2 ? "fired" : this.trapAt === -1 ? "reset" : "pending";
    p6(dead, [
      `gt${Math.round(this.time - e)}`,
      `ta_${n}`,
      `st_${this.state}`,
      `mvp${s}`,
      `hp${Math.max(0, Math.round(this.hp))}`,
    ]);
  }
  askRare(e, t) {
    const rareAsk = this.rareAsk;
    this.rareCalled = true;
    this.rareWait = true;
    const mvpUntil = this.mvpUntil,
      time = this.time;
    this.mvpUntil = fr;
    const i = (r) => {
      this.rareWait = false;
      if (!r && this.mvpUntil === fr) {
        this.mvpUntil = mvpUntil < 0 ? mvpUntil : mvpUntil + (this.time - time);
      }
      if (!(!r || this.state === "over" || this.closeAt >= 0)) {
        this.addRareBoss();
        this.summonRare(e, t);
      }
    };
    rareAsk().then(i, () => i(false));
  }
  summonRare(e, t) {
    var i;
    this.rareCalled = true;
    const boss = this.script.bosses.find((boss2) => boss2.id === this.rareId);
    if (!boss) return;
    const [n, o] = this.walk ? this.walk.nearestWalkable(e, t) : [e, t];
    this.rareAt = { x: n, y: o };
    boss.t = this.time + SM;
    this.mvpUntil = fr;
    if ((i = this.atmosphere) != null) {
      i.setOmen(true);
    }
    tF(this, n, o, SM);
    this.events.onAnnounce(translate("Algo despierta bajo el lago…"));
  }
  hatch(e) {
    const hatch = e.def.hatch;
    e.setState("dead");
    if (this.fxRoom(true)) {
      this.addFx(fxSprite("fx_smoke", e.x, e.y, { add: false, scale: 0.6 }));
    }
    const s = this.dieSounds.get(e.def.id);
    if (s) {
      audio.play(s, 0.3, 3);
    }
    this.spawnEnemy(hatch.id, (1 + this.waveTime / (this.script.hpGrowth ?? 240)) * this.mobHp, false, {
      x: e.x,
      y: e.y,
    });
  }
  blowUp(e) {
    var o;
    const fuse = e.def.fuse,
      s = fuse.m * PX_PER_METER;
    if (((e.fused = true), ((o = this.coop) != null && o.replica) || e.setState("dead"), fuse.ink))
      this.fx3d(e.x, e.y, new Fs("ink", { r: s }));
    else if (this.fxRoom(true)) {
      groundRing(this, e, s, 6994175, 360);
      for (let r = 0; r < 6; r++) {
        const l = (r / 6) * Math.PI * 2,
          c = effectAt(
            "str_waterhit",
            e.x + detCos(l) * s * 0.55,
            e.y + detSin(l) * s * 0.55,
            0.6 + random() * 0.25,
          );
        if (c) {
          this.addFx(c);
        }
      }
      const i = effectAt("str_waterhit", e.x, e.y, 0.9);
      if (i) {
        this.addFx(i);
      }
    }
    audio.play(fuse.ink ? "ef_poisonattack" : "water_spray", 0.45, 3);
    const player = this.player;
    if (!player.dead && vecLength(player.x - e.x, player.y - e.y) < s + 10) {
      this.hurtPlayer(Math.round(e.damage * fuse.mult), e);
    }
  }
  sproutPoint(e, t) {
    const player = this.player;
    for (let n = 0; n < 16; n++) {
      const o = nextRandom() * Math.PI * 2,
        i = e + nextRandom() * (t - e),
        r = player.x + detCos(o) * i,
        l = player.y + detSin(o) * i;
      if (
        !(r <= this.bounds.x0 || r >= this.bounds.x1 || l <= this.bounds.y0 || l >= this.bounds.y1) &&
        !(this.walk && (!this.walk.walkable(r, l) || !this.walk.reachable(r, l))) &&
        this.inView(r, l)
      )
        return { x: r, y: l };
    }
    return null;
  }
  emerge(e) {
    e.attackCd = Math.max(e.attackCd, 1);
    e.view.alpha = 0;
    const s = this.fxRoom(true) ? effectAt("str_dust", e.x, e.y, 0.35) : null;
    if (s) {
      this.addFx(s);
    }
    let n = 0;
    this.addFx({
      view: new Container(),
      update: (o) => {
        n += o;
        const i = Math.min(1, n / 450);
        return e.dead
          ? ((e.view.alpha = 1), (e.sprite.y = 0), true)
          : ((e.sprite.y = 30 * (1 - i)), (e.view.alpha = Math.min(1, i * 2)), i >= 1);
      },
    });
  }
  rebuildGrid() {
    this.grid.clear();
    for (const enemy of this.enemies) {
      if (enemy.dead) continue;
      const t = c0(Math.floor(enemy.x / Dn), Math.floor(enemy.y / Dn)),
        s = this.grid.get(t);
      if (s) {
        s.push(enemy);
      } else {
        this.grid.set(t, [enemy]);
      }
    }
  }
  buildSeparation() {
    const enemies = this.enemies,
      len = enemies.length;
    if (Gp.length < len) {
      Gp = new Int32Array(len * 2);
      Id = new Int32Array(len * 2);
    }
    Rd.length = 0;
    let s = 1 / 0,
      n = 1 / 0,
      o = -1 / 0,
      i = -1 / 0,
      r = 0;
    for (let c = 0; c < len; c++) {
      const u = enemies[c];
      if (!(u.dead || u.def.radius > Hp)) {
        if (u.def.radius > r) {
          r = u.def.radius;
        }
        if (u.x < s) {
          s = u.x;
        }
        if (u.x > o) {
          o = u.x;
        }
        if (u.y < n) {
          n = u.y;
        }
        if (u.y > i) {
          i = u.y;
        }
      }
    }
    if (s === 1 / 0) {
      ui = Bd = 0;
      for (const c of enemies) {
        if (!c.dead) {
          Rd.push(c);
        }
      }
      return;
    }
    nM_2 = s;
    oM = n;
    di = Math.max(EA, Math.ceil(r * 1.6));
    ui = Math.min(sM, Math.floor((o - s) / di) + 1);
    Bd = Math.min(sM, Math.floor((i - n) / di) + 1);
    const l = ui * Bd;
    if (on.length < l + 1) {
      on = new Int32Array(l * 2 + 1);
    }
    on.fill(0, 0, l + 1);
    for (let c = 0; c < len; c++) {
      const u = enemies[c];
      if (u.dead) {
        Id[c] = -1;
        continue;
      }
      if (u.def.radius > Hp) {
        Rd.push(u);
        Id[c] = -1;
        continue;
      }
      const h =
        Math.min(ui - 1, Math.floor((u.x - s) / di)) + Math.min(Bd - 1, Math.floor((u.y - n) / di)) * ui;
      Id[c] = h;
      on[h]++;
    }
    for (let c = 1; c < l; c++) on[c] += on[c - 1];
    on[l] = on[l - 1];
    for (let c = len - 1; c >= 0; c--) {
      const u = Id[c];
      if (u >= 0) {
        Gp[--on[u]] = c;
      }
    }
  }
  separate(e) {
    const enemies = this.enemies,
      radius = e.def.radius;
    if (ui > 0) {
      const n = radius <= Hp ? 1 : Math.ceil(((radius + Hp) * 0.8) / di),
        o = Math.floor((e.x - nM_2) / di),
        i = Math.floor((e.y - oM) / di);
      for (let r = Math.max(0, i - n), l = Math.min(Bd - 1, i + n); r <= l; r++)
        for (let c = Math.max(0, o - n), u = Math.min(ui - 1, o + n); c <= u; c++) {
          const h = c + r * ui;
          for (let m = on[h], f = on[h + 1]; m < f; m++) {
            const g = enemies[Gp[m]];
            if (g !== e) {
              this.pushApart(e, g);
            }
          }
        }
    }
    for (let n = 0; n < Rd.length; n++) {
      const o = Rd[n];
      if (o !== e && !o.dead) {
        this.pushApart(e, o);
      }
    }
  }
  pushApart(e, t) {
    if (e.def.t3) return;
    const s = e.x - t.x,
      n = e.y - t.y,
      o = (e.def.radius + t.def.radius) * 0.8,
      i = s * s + n * n;
    if (i > 0 && i < o * o) {
      const r = Math.sqrt(i),
        l = ((o - r) / r) * 0.5 * (t.def.boss && !e.def.boss ? 1.6 : 1);
      e.x += s * l * 0.5;
      e.y += n * l * 0.5;
    }
  }
  updateEnemies(e, t) {
    var c, u, h, m, f, g, y;
    const player = this.player;
    this.buildSeparation();
    const n = this.recycleDistance(),
      o = detPow(5e-4, e),
      i = [],
      r = [];
    for (const enemy of this.enemies) {
      if (enemy.dead) {
        enemy.updateView(t, this.time);
        continue;
      }
      if (
        enemy.def.hatch &&
        !((c = this.coop) != null && c.replica) &&
        this.time - enemy.bornAt >= enemy.def.hatch.secs
      ) {
        i.push(enemy);
      }
      if (
        enemy.def.fuse &&
        !enemy.fused &&
        (this.time - enemy.bornAt >= enemy.def.fuse.secs ||
          (enemy.def.fuse.touch &&
            !this.player.dead &&
            vecLength(this.player.x - enemy.x, this.player.y - enemy.y) < enemy.def.radius + 26))
      ) {
        r.push(enemy);
      }
      for (const [A, _] of enemy.hitBy) enemy.hitBy.set(A, _ - e);
      if ((enemy.hiddenUntil > this.time && this.holdDots(enemy, e), enemy.poisonUntil > this.time)) {
        if (((enemy.poisonTick += e), enemy.poisonTick >= 0.5)) {
          enemy.poisonTick -= 0.5;
          let A = 0;
          for (const _ of this.activePoisons(enemy)) {
            let F = Math.max(
              1,
              Math.round(_.dps * 0.5 * (1 + this.stats.poisonVuln) * this.petrifiedMult(enemy)),
            );
            if (enemy.def.boss && this.difficulty.easy !== 1) {
              F = Math.max(1, Math.round(F * AQ));
            }
            this.logDamage(_.src, _.part, F, enemy.hp - A);
            A += F;
          }
          if (
            ((enemy.hp -= A),
            A > 0 && this.addNumber(A, enemy.x, enemy.y, 40 * (enemy.def.scale ?? 1), 14264063, 1.2),
            enemy.hp <= 0)
          ) {
            this.killEnemy(enemy);
            enemy.updateView(t, this.time);
            continue;
          }
        }
      } else {
        enemy.poisonDps = 0;
        enemy.poisons.clear();
      }
      if (
        (enemy.bleedUntil <= this.time && (enemy.bleedDps = 0),
        (enemy.bleedDps > 0 || enemy.wound > 0) && ((enemy.bleedTick += e), enemy.bleedTick >= 0.5))
      ) {
        enemy.bleedTick -= 0.5;
        const A = Math.max(1, Math.round((enemy.bleedDps + enemy.wound) * 0.5 * this.petrifiedMult(enemy)));
        if (
          (this.logDamage(enemy.bleedSrc.src, enemy.bleedSrc.part, A, enemy.hp),
          (enemy.hp -= A),
          A > 0 && this.addNumber(A, enemy.x, enemy.y, 40 * (enemy.def.scale ?? 1), 16738906, 1.2),
          this.stats.bleedLifesteal > 0 && this.bleedHeal(A * this.stats.bleedLifesteal),
          enemy.hp <= 0)
        ) {
          this.killEnemy(enemy);
          enemy.updateView(t, this.time);
          continue;
        }
      }
      if (enemy.burnUntil > this.time) {
        if (((enemy.burnTick += e), enemy.burnTick >= 0.5)) {
          enemy.burnTick -= 0.5;
          const A = this.stats.burnCrit > 0 && nextRandom() < this.stats.critChance + this.buffValue("crit");
          enemy.burnAcc += enemy.burnDps * 0.5 * (A ? this.stats.critMult : 1) * this.petrifiedMult(enemy);
          const _ = Math.floor(enemy.burnAcc);
          if (
            ((enemy.burnAcc -= _),
            _ > 0 &&
              (this.logDamage(enemy.burnSrc, "Quemadura (talento)", _, enemy.hp),
              (enemy.hp -= _),
              this.addNumber(
                _,
                enemy.x,
                enemy.y,
                40 * (enemy.def.scale ?? 1),
                A ? 16764992 : 16752704,
                A ? 1.5 : 1.2,
              ),
              enemy.hp <= 0))
          ) {
            enemy.fireKill = enemy.burnSrc === "fire_arrow" && !enemy.burnNoChain;
            this.killEnemy(enemy);
            enemy.updateView(t, this.time);
            continue;
          }
        }
      } else {
        enemy.burnDps = 0;
        enemy.burnAcc = 0;
      }
      if (((enemy.attackCd -= e), (u = this.coop) != null && u.replica)) {
        this.followHost(enemy, e);
        enemy.updateView(t, this.time);
        continue;
      }
      const b = this.chaseTarget(enemy),
        v = b === player,
        x = b.x - enemy.x,
        k = b.y - enemy.y,
        M = vecLength(x, k) || 1,
        sprout = enemy.def.sprout;
      if (M > (sprout ? sprout.max * 2.2 : n) && !enemy.def.boss && !enemy.def.t3) {
        const A = sprout ? this.sproutPoint(sprout.min, sprout.max) : this.spawnPoint();
        if (A) {
          enemy.x = A.x;
          enemy.y = A.y;
          if (sprout) {
            this.emerge(enemy);
          }
        }
        continue;
      }
      if (
        (enemy.state === "attack" && enemy.stateTime > 450 && enemy.setState("move"),
        enemy.state === "hurt" && enemy.stateTime > 220 && enemy.setState("move"),
        enemy.def.flee && enemy.hp <= enemy.maxHp * enemy.def.flee.at)
      ) {
        this.killEnemy(enemy);
        continue;
      }
      if ((h = this.bossBrains.get(enemy)) != null) {
        h.update(this, e);
      }
      if (enemy.def.t3 && !enemy.t3Fx) {
        this.t3Pulse(enemy);
      }
      if (this.t3Boss && enemy.def.boss) {
        enemy.hardAura();
      }
      const $ = enemy.busyUntil > this.time,
        C = enemy.stopped(this.time) || $,
        L = enemy.blindUntil > this.time,
        T = v && (this.hiddenUntil > this.time || player.dead);
      let q = C
        ? 0
        : enemy.def.speed *
          enemy.speedMult *
          lO *
          this.difficulty.speed *
          (enemy.slowUntil > this.time ? 0.5 : enemy.zoneSlowUntil > this.time ? i7_2 : 1) *
          (enemy.poisonUntil > this.time ? 1 - this.stats.poisonSlow : 1);
      if (enemy.state !== "move") {
        q *= enemy.state === "hurt" ? 0.2 : 0.35;
      }
      let j = x / M,
        N = k / M;
      if (
        this.walk &&
        M > 90 &&
        (this.time >= enemy.losAt &&
          ((enemy.losAt = this.time + 0.3 + nextRandom() * 0.2),
          (enemy.los = this.walk.lineClear(enemy.x, enemy.y, b.x, b.y))),
        !enemy.los)
      ) {
        const A = this.walk.flowDir(enemy.x, enemy.y);
        if (A) {
          [j, N] = A;
        }
      }
      const lure =
        this.lure &&
        !enemy.def.boss &&
        !L &&
        (this.lure.only
          ? this.lure.only.has(enemy)
          : vecLength(this.lure.x - enemy.x, this.lure.y - enemy.y) < this.lure.r)
          ? this.lure
          : null;
      if (lure) {
        const A = lure.x - enemy.x,
          _ = lure.y - enemy.y,
          F = vecLength(A, _) || 1;
        j = A / F;
        N = _ / F;
        q *= lure.speed ?? 1;
        if (F < enemy.def.radius + 24) {
          q = 0;
          if (enemy.attackCd <= 0 && !C) {
            enemy.setState("attack");
            enemy.face(A, _);
            enemy.attackCd = 1.4;
            if ((m = lure.onHit) != null) {
              m.call(lure, enemy);
            }
          }
        }
      }
      const ranged = enemy.def.ranged,
        B = !!enemy.def.boss && !!((f = Ec[enemy.def.id]) != null && f.length),
        z =
          (B && !lure && !L && !T && M < enemy.def.radius + 40) ||
          (!!ranged && !lure && !L && !T && M < ranged.range * C7 && (!this.walk || M <= 90 || enemy.los));
      if (z) {
        q = 0;
      }
      if ((ranged || B) && enemy.state === "move") {
        if (z && enemy.sprite.actionName === "walk") {
          enemy.sprite.play("idle");
        } else {
          if (!z && enemy.sprite.actionName === "idle") {
            enemy.setState("move");
          }
        }
      }
      if (enemy.def.t3) {
        q = 0;
        enemy.kx = enemy.ky = 0;
      }
      const Y = enemy.x,
        G = enemy.y;
      if (
        ((L || T) &&
          (nextRandom() < e * 1.5 && (enemy.blindDir = nextRandom() * Math.PI * 2),
          (j = detCos(enemy.blindDir)),
          (N = detSin(enemy.blindDir)),
          (q *= 0.45)),
        (enemy.x += j * q * e + enemy.kx * e),
        (enemy.y += N * q * e + enemy.ky * e),
        (enemy.kx *= o),
        (enemy.ky *= o),
        z
          ? M > enemy.def.radius * 0.7 && enemy.face(x, k)
          : enemy.state === "move" && !C
            ? enemy.face(j, N)
            : $ && enemy.state === "move" && enemy.face(x, k),
        this.separate(enemy),
        this.walk)
      )
        [enemy.x, enemy.y] = enemy.def.boss
          ? this.walk.resolve(Y, G, enemy.x, enemy.y)
          : this.walk.resolveSwept(Y, G, enemy.x, enemy.y);
      else {
        const bounds = this.bounds;
        enemy.x = vo(enemy.x, bounds.x0, bounds.x1);
        enemy.y = vo(enemy.y, bounds.y0, bounds.y1);
      }
      const O = (g = this.walk) == null ? undefined : g.warpAt(enemy.x, enemy.y);
      if (
        (O &&
          (([enemy.x, enemy.y] = this.walk.nearestWalkable(
            O[0] + (nextRandom() - 0.5) * 40,
            O[1] + (nextRandom() - 0.5) * 40,
          )),
          (enemy.kx = enemy.ky = 0),
          (enemy.losAt = 0),
          vecLength(player.x - enemy.x, player.y - enemy.y) < 700 && audio.play("ef_portal", 0.25, 2)),
        enemy.def.damage > 0 &&
          !(enemy.def.boss && (y = Ec[enemy.def.id]) != null && y.length) &&
          M < enemy.def.radius + 16 &&
          enemy.attackCd <= 0 &&
          !C &&
          !L &&
          !T &&
          !lure &&
          enemy.hiddenUntil <= this.time)
      ) {
        enemy.setState("attack");
        enemy.face(x, k);
        enemy.attackCd = 1.4;
        const A = Object.values(enemy.sprite.sheet.action("attack").sounds)[0];
        if (A) {
          audio.play(A, 0.35, 3);
        }
        if (v) {
          this.hurtPlayer(enemy.damage, enemy);
        }
      }
      if (
        ranged &&
        v &&
        M < ranged.range &&
        M >= enemy.def.radius + 16 &&
        enemy.attackCd <= 0 &&
        !C &&
        !L &&
        !T &&
        !lure &&
        enemy.hiddenUntil <= this.time &&
        (!this.walk || this.walk.lineClear(enemy.x, enemy.y, player.x, player.y))
      ) {
        enemy.setState("attack");
        enemy.face(x, k);
        enemy.attackCd = ranged.cd * (0.85 + nextRandom() * 0.3);
        const A = Object.values(enemy.sprite.sheet.action("attack").sounds)[0];
        if (A) {
          audio.play(A, 0.3, 3);
        }
        const _ = player.x,
          F = player.y;
        if (ranged.arrow) {
          const arrow = ranged.arrow;
          this.schedule(ranged.windup, () => {
            if (!enemy.dead && !this.player.dead) {
              this.enemyArrow(enemy, _, F, arrow, ranged.range * 1.3, ranged.fx);
            }
          });
        } else
          this.groundWarning(_, F, ranged.radius, ranged.warn, enemy, () => {
            if (this.fx.length < 160) {
              this.addFx(fxSprite(ranged.fx, _, F + 2, { add: false, scale: 1.15, speed: 2.2 }));
            }
            this.schedule(ranged.windup, () => {
              if (
                !enemy.dead &&
                !this.player.dead &&
                vecLength(this.player.x - _, this.player.y - F) < ranged.radius
              ) {
                this.hurtPlayer(enemy.damage, enemy);
              }
            });
          });
      }
      enemy.updateView(t, this.time);
    }
    for (const p of i) this.hatch(p);
    for (const p of r) this.blowUp(p);
    let l = false;
    for (const enemy of this.enemies) {
      if (enemy.removed) {
        this.bossBrains.delete(enemy);
        enemy.view.destroy({ children: true });
        l = true;
      }
    }
    if (l) {
      this.enemies = this.enemies.filter((enemy) => !enemy.removed);
    }
  }
  chaseTarget(e) {
    var o;
    const player = this.player;
    let s = player,
      n = player.dead ? 1 / 0 : vecLength(player.x - e.x, player.y - e.y);
    for (const i of ((o = this.coop) == null ? undefined : o.allies()) ?? []) {
      const r = vecLength(i.x - e.x, i.y - e.y);
      if (r < n) {
        n = r;
        s = i;
      }
    }
    if (this.coop) {
      e.netTo = this.coop.midOf(s);
    }
    return s;
  }
  bossTarget(e) {
    return this.coop ? this.coop.bossTarget(e) : this.player.dead ? null : { mid: 0, pos: () => this.player };
  }
  finishLoot() {
    if (!(this.coop || this.closeAt < 0 || this.state === "over")) {
      this.closeAt = this.time;
    }
  }
  netVictory(e) {
    this.lootUntil = this.time + e;
    audio.music(this.script.bgm);
    this.events.onAnnounce(translate("¡Victoria! Tienes {n} s para recoger el botín", { n: e }));
  }
  netT3Pulse(e) {
    var t;
    if ((t = this.t3) != null) {
      t.netPulse(e);
    }
  }
  netT3Revenge(e, t, s) {
    var n;
    if ((n = this.t3) != null) {
      n.netRevenge(e, t, s);
    }
  }
  netBossCast(e, t, s, n) {
    var o;
    if (!e.dead) {
      nA(this, e, t, s, ((o = this.coop) == null ? undefined : o.posOf(n)) ?? (() => this.player));
    }
  }
  takeCC(e) {
    const t = [e.freezeUntil, e.stunUntil, e.slowUntil, e.blindUntil],
      s = t.some((r, l) => r > e.netCC[l] + 0.05 && r > this.time),
      n = Math.abs(e.kx) + Math.abs(e.ky) > 1;
    if (!s && !n) return null;
    e.netCC = t;
    const o = t.map((r) => Math.max(0, Math.round((r - this.time) * 100) / 100)),
      i = [o[0], o[1], o[2], o[3], Math.round(e.kx), Math.round(e.ky)];
    e.kx = e.ky = 0;
    return i;
  }
  netCC(e, t, s, n, o, i, r) {
    if (e.dead) return;
    const l = (c, u) => (c > 0 ? Math.max(u, this.time + Math.min(30, c)) : u);
    e.freezeUntil = l(t, e.freezeUntil);
    e.stunUntil = l(s, e.stunUntil);
    e.slowUntil = l(n, e.slowUntil);
    e.blindUntil = l(o, e.blindUntil);
    if (!e.def.boss) {
      e.kx += Math.max(-2e3, Math.min(2e3, i));
      e.ky += Math.max(-2e3, Math.min(2e3, r));
    }
  }
  followHost(e, t) {
    var g, y;
    const s = e.x,
      n = e.y,
      o = e.busyUntil > this.time;
    if (!o && e.netAge < uJ && (e.netVx || e.netVy)) {
      const p = Math.min(t, uJ - e.netAge);
      e.netX += e.netVx * p;
      e.netY += e.netVy * p;
    }
    e.netAge += t;
    const i = o ? 0 : Math.min(1, t * 10);
    e.x += (e.netX - e.x) * i;
    e.y += (e.netY - e.y) * i;
    const r = e.x - s,
      l = e.y - n;
    if (
      (vecLength(r, l) > 0.4 && e.state === "move" && e.face(r, l),
      e.state === "attack" && e.stateTime > 450 && e.setState("move"),
      e.state === "hurt" && e.stateTime > 220 && e.setState("move"),
      !e.netMine)
    ) {
      const p = (y = (g = this.coop) == null ? undefined : g.posOf(e.netTo)) == null ? undefined : y();
      if (p && e.state === "attack" && e.stateTime < 60) {
        e.face(p.x - e.x, p.y - e.y);
      }
      return;
    }
    const player = this.player,
      u = player.x - e.x,
      h = player.y - e.y,
      m = vecLength(u, h) || 1;
    if (
      e.def.damage > 0 &&
      !player.dead &&
      m < e.def.radius + 16 &&
      e.attackCd <= 0 &&
      !e.stopped(this.time) &&
      e.blindUntil <= this.time &&
      this.hiddenUntil <= this.time
    ) {
      e.setState("attack");
      e.face(u, h);
      e.attackCd = 1.4;
      const p = Object.values(e.sprite.sheet.action("attack").sounds)[0];
      if (p) {
        audio.play(p, 0.35, 3);
      }
      this.hurtPlayer(e.damage, e);
    }
    const ranged = e.def.ranged;
    if (
      ranged &&
      !player.dead &&
      m < ranged.range &&
      m >= e.def.radius + 16 &&
      e.attackCd <= 0 &&
      !e.stopped(this.time) &&
      e.blindUntil <= this.time &&
      this.hiddenUntil <= this.time &&
      e.hiddenUntil <= this.time &&
      (!this.walk || this.walk.lineClear(e.x, e.y, player.x, player.y))
    ) {
      e.setState("attack");
      e.face(u, h);
      e.attackCd = ranged.cd * (0.85 + nextRandom() * 0.3);
      const p = Object.values(e.sprite.sheet.action("attack").sounds)[0];
      if (p) {
        audio.play(p, 0.3, 3);
      }
      const b = player.x,
        v = player.y;
      if (ranged.arrow) {
        const arrow = ranged.arrow;
        this.schedule(ranged.windup, () => {
          if (!e.dead && !this.player.dead) {
            this.enemyArrow(e, b, v, arrow, ranged.range * 1.3, ranged.fx);
          }
        });
      } else
        this.groundWarning(b, v, ranged.radius, ranged.warn, e, () => {
          if (this.fx.length < 160) {
            this.addFx(fxSprite(ranged.fx, b, v + 2, { add: false, scale: 1.15, speed: 2.2 }));
          }
          this.schedule(ranged.windup, () => {
            if (
              !e.dead &&
              !this.player.dead &&
              vecLength(this.player.x - b, this.player.y - v) < ranged.radius
            ) {
              this.hurtPlayer(e.damage, e);
            }
          });
        });
    }
  }
  netSpawn(e, t, s, n, o, i, r) {
    const l = MONSTERS[t];
    if (!l || this.netDead.has(e) || this.enemies.some((enemy) => enemy.nid === e)) return;
    const c = new mJ(l, o, i, 1, s);
    c.nid = e;
    c.bornAt = this.time;
    c.maxHp = n;
    c.hp = c.netHp = r;
    c.netX = o;
    c.netY = i;
    c.damage = Math.round(c.damage * this.mobDmg * (this.script.mobDmg ?? 1));
    const u = this.script.bosses[this.script.bosses.length - 1 - (this.rareId ? 1 : 0)];
    if (l.boss && (t === this.rareId || this.script.arena)) {
      this.mvpUntil = fr;
    } else {
      if (l.boss && (u == null ? undefined : u.id) === t && this.mvpUntil < 0 && !this.script.throne) {
        this.mvpUntil = this.time + xX;
      }
    }
    this.enemies.push(c);
    this.entityLayer.addChild(c.view);
    if (l.boss) {
      this.bosses.push(c);
      this.events.onBosses(this.bosses);
      if (this.script.arena) {
        if (this.bosses.length === 1) {
          audio.music("boss");
          this.events.onAnnounce(translate("¡Todos los MVP y jefes han aparecido!"));
        }
      } else {
        if (l.boss === "mvp") {
          audio.music("boss");
          this.events.onAnnounce(translate("¡MVP {name} ha aparecido!", { name: translate(l.name) }));
        } else {
          this.events.onAnnounce(translate("¡{name} ha aparecido!", { name: translate(l.name) }));
        }
      }
    }
  }
  netUpdate(e, t, s, n, o, i, r, l = 0, c = 0) {
    e.netX = t;
    e.netY = s;
    e.netVx = l;
    e.netVy = c;
    e.netAge = 0;
    e.netTo = i;
    e.netMine = r;
    if (!e.dead) {
      e.hp = Math.min(e.hp, n);
      e.netHp = e.hp;
      e.hiddenUntil = o === 2 ? 1 / 0 : 0;
      if (o === 1 && e.state === "move") {
        e.setState("attack");
      }
    }
  }
  netKill(e) {
    e.netDeadSent = true;
    if (!e.dead) {
      this.zenyPayout(e);
      this.replicaDeath(e);
    }
    this.payKill(e);
  }
  netZenyDrop(e, t, s) {
    if (!this.endless) {
      this.dropPickup("zeny", e, t, s);
    }
  }
  netKilled(e) {
    if (!e.dead) {
      e.hp = 0;
      this.killEnemy(e, true);
    }
  }
  takeDealt(e) {
    const t = Math.max(0, e.netHp - Math.max(0, e.hp));
    e.netHp -= t;
    return t;
  }
  netHit(e, t) {
    if (!(e.dead || t <= 0 || e.hiddenUntil > this.time)) {
      e.hp -= t;
      this.addNumber(Math.round(t), e.x, e.y, 40 * (e.def.scale ?? 1), 13621503, 1.1);
      if (e.hp < 1) {
        this.killEnemy(e, true);
      }
    }
  }
  payKill(e) {
    var t;
    if (!e.netPaid) {
      e.netPaid = true;
      this.kills++;
      if (!e.def.t3) {
        this.killsBy.set(e.def.id, (this.killsBy.get(e.def.id) ?? 0) + 1);
      }
      if (!this.player.dead) {
        this.charExp.kill(e.def.level, e.def.exp * (e.elite ? 5 : 1));
      }
      if (e.def.boss) {
        this.bossKills++;
        this.rareBossDown(e);
        if (e.def.boss === "mvp" && !this.mvpsKilled.includes(e.def.id)) {
          this.mvpsKilled.push(e.def.id);
        }
        this.bosses = this.bosses.filter((boss) => boss !== e);
        this.events.onBosses(this.bosses);
        if (e.def.boss === "mvp" && !this.bosses.some((boss) => boss.def.boss === "mvp")) {
          audio.music(this.script.bgm);
        }
        if (((t = this.script.gate) == null ? undefined : t.boss) === e.def.id) {
          this.openGate();
        }
      }
    }
  }
  replicaDeath(e) {
    if (e.nid) {
      this.netDead.add(e.nid);
    }
    e.setState("dead");
    e.sprite.tint = 16777215;
    const t = e.def.flee ? undefined : this.dieSounds.get(e.def.id);
    if (t) {
      audio.play(t, 0.3, 3);
    }
  }
  damageMultiplier() {
    let e =
      this.stats.damageMult *
      (1 + this.buffValue("damage")) *
      (1 + this.buffValue("morale")) *
      (1 + this.buffValue("blessing")) *
      (1 + this.buffValue("dodgeDmg"));
    if (this.stats.lowHpDamage > 0 && this.lowHp()) {
      e *= 1 + this.stats.lowHpDamage;
    }
    return e;
  }
  swordLine() {
    return (
      this.swordLineCache ?? (this.swordLineCache = Wd(this.classDef.id).some((e) => CQ.jobs.includes(e)))
    );
  }
  damageEnemy(e, t, s) {
    var M, E, $;
    if (e.dead || e.removed || e.hiddenUntil > this.time) return;
    const stats = this.stats,
      o = s.final === true;
    let i = o ? 1 : this.damageMultiplier() * (0.9 + nextRandom() * 0.2);
    const r = e.guardUntil > this.time;
    if (r) {
      i *= 1 - e.guard;
      if ((M = e.onGuardHit) != null) {
        M.call(e);
      }
    }
    if (e.totUntil > this.time) {
      i *= 1 - Au.armor;
    }
    let l = 0,
      c = 0;
    if (
      (e.markUntil > this.time &&
        ((c = e.markSum(this.time)), (i *= 1 + c), (l = e.markOf("provoke", this.time))),
      e.poisonUntil > this.time && (i *= 1 + this.stats.poisonVuln),
      e.def.boss)
    ) {
      if (e.zenyMarkUntil > this.time) {
        i *= 1 + l7;
      }
    } else if ((s.src === "mammonite" || s.zenyVuln) && e.zenyMarkUntil > this.time) {
      const C = this.runItems.deityLevel("zeny_rain");
      i *= 1 + r7_2 + (s.zenyBonus ?? 0) + (C ? m7(C) : 0);
    }
    if (e.def.undead || e.def.boss) {
      i *= stats.bossUndeadMult;
    }
    if (e.elite || e.def.boss) {
      i *= stats.bossEliteMult;
    } else {
      if (s.normalMult) {
        i *= s.normalMult;
      }
    }
    if (e.def.undead && s.undeadMult) {
      i *= s.undeadMult;
    }
    const u = this.hitElementMult(s.src, e.def.id);
    i *= u;
    i *= this.petrifiedMult(e);
    if (s.frozenBonus && (e.freezeUntil > this.time || e.chillUntil > this.time)) {
      i *= 1 + s.frozenBonus;
    }
    if (s.deepFreezeChance && nextRandom() < s.deepFreezeChance) {
      i *= 1 + k7;
    }
    const h = t <= 0,
      blessCrit =
        s.src === this.basicAttack && stats.ext.blessCrit && this.buffValue("blessing") > 0
          ? stats.ext.blessCrit
          : 0,
      f =
        !h && !o && nextRandom() < stats.critChance + this.buffValue("crit") + (s.critBonus ?? 0) + blessCrit;
    if (f) {
      i *= stats.critMult + this.buffValue("trueSight") + (s.critDmg ?? 0);
    }
    if (f && stats.strafeOnCrit > 0 && s.src === this.basicAttack) {
      this.strafeStorm(e, s.volley ?? 0);
    }
    if (stats.stillDmg > 0 && this.stillTime > 0.5 && !o) {
      i *= 1 + stats.stillDmg;
    }
    for (const C of hooks.damageMult) i *= C(this, e, s);
    if (e.def.boss && s.src && !s.bossTaken && this.difficulty.easy !== 1) {
      const shadow = s.shadowBasic
        ? CQ.shadow
        : (MQ[s.src] ?? (s.src === this.basicAttack && this.swordLine() ? CQ.sword : undefined));
      if (shadow !== undefined) {
        i *= shadow;
      }
    }
    const g = 50 * (e.def.scale ?? 1);
    let y = h ? 0 : Math.max(1, Math.round(t * i));
    if (!h) {
      const C = l ? Math.round((y * l) / (1 + c)) : 0;
      this.logDamage(s.src, s.part ?? "Golpe", y - C, e.hp, y);
      if (C) {
        this.logDamage("provoke", "Golpe", C, e.hp);
      }
    }
    if (e.def.boss === "mvp" && !e.trap) {
      this.mvpDealt += y;
    }
    e.hp -= y;
    const combo = s.combo;
    if (!(h || y === 0))
      if (combo != null && combo.num && !combo.num.dead) {
        combo.total += y;
        combo.last = y;
        if (!combo.crit) {
          combo.crit = f;
        }
        combo.num.setValue(
          combo.total,
          combo.crit ? 16769126 : u > 1 ? gM : u < 1 ? yM_2 : (s.numColor ?? 16777215),
          combo.crit,
        );
      } else {
        const C = this.addNumber(
          y,
          e.x,
          e.y,
          g,
          r ? 13215050 : f ? 16769126 : u > 1 ? gM : u < 1 ? yM_2 : (s.numColor ?? 16777215),
          f ? 1.8 : 1.6,
          f,
        );
        if (combo) {
          Object.assign(combo, { num: C, total: y, last: y, crit: f });
        }
      }
    const b = stats.lifesteal + this.buffValue("lifesteal");
    if (b > 0) {
      this.stealLife(y * b);
    }
    if (s.woundMax && s.bleed && y > 0 && e.woundN < s.woundMax) {
      this.dotSeen = true;
      e.wound += (y * s.bleed * (1 + stats.dotDmg)) / 3;
      e.woundN++;
      if (e.bleedDps <= 0) {
        e.bleedSrc = { src: s.src, part: "Herida sin cerrar" };
      }
    }
    const v =
        (s.woundMax ? 0 : (s.bleed ?? 0)) + (stats.lowHpBleed > 0 && this.lowHp() ? stats.lowHpBleed : 0),
      x = s.bleedDps ? s.bleedDps * this.damageMultiplier() * stats.powerMelee * (1 + stats.dotDmg) : 0;
    if ((v > 0 || x > 0) && y > 0) {
      this.dotSeen = true;
      e.bleedDps = Math.max(e.bleedUntil > this.time ? e.bleedDps : 0, (y * v * (1 + stats.dotDmg)) / 3 + x);
      e.bleedUntil = this.time + 3;
      const C = s.bleed || s.bleedDps ? (((E = s.tags) == null ? undefined : E.bleed) ?? "Deity") : "talento";
      e.bleedSrc = { src: s.src, part: `Sangrado (${C})` };
    }
    if (s.freezeNova && !s.part) {
      const C = s.src ? this.skillMod(s.src) : undefined,
        L =
          s.freezeNova *
          PX_PER_METER *
          stats.areaMult *
          (1 + (C ? MU(stats, C.area - C.areaRun, C.areaRun) : 0)),
        freeze = s.freeze || KS;
      for (const q of this.enemiesInRadius(e.x, e.y, L)) {
        if (!q.def.boss) {
          q.freezeUntil = Math.max(q.freezeUntil, this.time + freeze);
          q.petrified = false;
        }
      }
      groundRing(this, { x: e.x, y: e.y }, L, 10477823, 420);
      hm(this, e.x, e.y);
    }
    if (s.burn && s.burn > 0 && y > 0) {
      this.ignite(e, y * s.burn, s.src, s.burnNoChain);
    }
    if (this.chargeUntil > this.time && s.src && fc(s.src) && !s.part) {
      this.lightningChain(e, y);
    }
    if (this.fireUntil > this.time && s.src && s.src !== "magnum" && !s.part && y > 0) {
      this.ignite(e, y * ru.burn, "magnum", false, this.stats.ext.magnumInferno ? ru.infernoTime : ru.time);
    }
    if (f) {
      this.critFx(e);
    }
    if (f && stats.critStun > 0 && !e.def.boss) {
      e.stunUntil = Math.max(e.stunUntil, this.time + stats.critStun);
    }
    const critSplash = stats.ext.critSplash ?? 0;
    if (f && critSplash > 0 && y > 0 && s.part !== "Emboscada") {
      const C = { src: s.src, part: "Emboscada", power: s.power, fromX: e.x, fromY: e.y, final: true };
      let L = null,
        T = null,
        q = 1 / 0,
        j = 1 / 0;
      for (const N of this.enemiesInRadius(e.x, e.y, jh.m * PX_PER_METER)) {
        if (N === e || N.dead) continue;
        const D = (N.x - e.x) * (N.x - e.x) + (N.y - e.y) * (N.y - e.y);
        if (D < q) {
          T = L;
          j = q;
          L = N;
          q = D;
        } else {
          if (D < j) {
            T = N;
            j = D;
          }
        }
      }
      if (L) {
        this.damageEnemy(L, y * critSplash, C);
      }
      if (T && jh.n > 1) {
        this.damageEnemy(T, y * critSplash, C);
      }
    }
    if (
      ((e.flash = 110),
      s.sound
        ? audio.play(s.sound, 0.3, 3)
        : s.sounds && audio.play(s.sounds[Math.floor(random() * s.sounds.length)], 0.3, 4),
      s.hitFx && this.fxRoom())
    ) {
      const C = s.hitFx(e.x, e.y);
      if (C) {
        this.addFx(C);
      }
    }
    if (
      (this.applyStatus(e, s),
      stats.stunChance > 0 &&
        !e.def.boss &&
        nextRandom() < stats.stunChance &&
        (e.stunUntil = Math.max(e.stunUntil, this.time + 1)),
      stats.petrifyChance > 0 &&
        !e.def.boss &&
        nextRandom() < stats.petrifyChance &&
        ((e.freezeUntil = Math.max(e.freezeUntil, this.time + 2)), (e.petrified = true)),
      ($ = s.afterHit) == null || $.call(s, this, e, y, s),
      s.soulSplit &&
        !s.part &&
        this.splitSoul(e, t * s.soulSplit, { ...s, soulSplit: 0 }, "Alma dividida", z8),
      s.part || this.mageDeityHit(e, t, s),
      s.soulCharge &&
        e.hp <= 0 &&
        this.addChargeBuff("soulCharge", this.buffValue("soulCharge") + 1, "soul_strike"),
      s.soulWard && e.hp <= 0)
    ) {
      const C = Math.min(Math.round(VS / s.soulWard), this.buffStacks("soulWard") + 1);
      this.addBuff("soulWard", Math.min(VS, this.buffValue("soulWard") + s.soulWard), F8, "soul_strike", C);
    }
    for (const C of hooks.hit) C(this, e, y, s);
    if (e.hp <= 0) {
      e.fireKill = s.src === "fire_arrow" && !s.burnNoChain;
      this.killEnemy(e);
    } else {
      if (!e.def.boss && e.state === "move" && !e.stopped(this.time) && e.flinchAt <= this.time) {
        e.setState("hurt");
        e.flinchAt = this.time + N8;
      }
    }
    if (e.def.boss) {
      this.events.onBosses(this.bosses);
    }
  }
  stealMorale(e, t) {
    const player = this.player,
      n = this.enemiesInRadius(player.x, player.y, e).filter((i) => !i.dead);
    if (!n.length) return;
    const o = Math.min(s7(t), t7 * n.length);
    n.forEach((i, r) => this.addFx(dX(this, { x: i.x, y: i.y }, player, Math.min(r, 12) * 22)));
    this.schedule(0.38, () => {
      const i = this.buffValue("morale") > 0;
      this.addBuff("morale", o, o7, "demoralizing_shout");
      if (!i) {
        this.addFx(cX(this, player, () => this.buffValue("morale") / s7(t)));
      }
    });
  }
  chainProvoked(e, t) {
    const player = this.player;
    for (const n of this.enemiesInRadius(player.x, player.y, e)) {
      if (n.dead || ((n.chainedUntil = this.time + t), this.addFx(mX(this, player, n, 420)), n.def.boss))
        continue;
      const o = detAtan2(n.y - player.y, n.x - player.x),
        i = 34 + nextRandom() * 26;
      this.pulls = this.pulls.filter((pull) => pull.e !== n);
      this.pulls.push({
        e: n,
        fx: n.x,
        fy: n.y,
        tx: player.x + detCos(o) * i,
        ty: player.y + detSin(o) * i,
        t: 0,
      });
    }
    if (this.pulls.length) {
      this.shake(0.12, 2);
    }
  }
  mageDeityHit(e, t, s) {
    if (
      (s.blast && this.fx.length < 140 && pQ(this, e.x, e.y, s.blast * PX_PER_METER * this.stats.areaMult),
      s.vulcan && this.fx.length < 140 && gQ(this, e.x, e.y),
      s.frostStack && !e.def.boss && !e.dead)
    ) {
      e.frostStacks++;
      const n = e.frostStacks >= iQ;
      if (n) {
        e.frostStacks = 0;
        e.freezeUntil = Math.max(e.freezeUntil, this.time + lQ);
        e.petrified = false;
      }
      if (n || this.fx.length < 140) {
        fQ(this, e.x, e.y, n);
      }
    }
    if (s.chain) {
      this.chainBolt(e, t * s.chain, s);
    }
  }
  chainBolt(e, t, s) {
    const set = new Set([e]);
    let o = { x: e.x, y: e.y };
    for (let i = 0; i < P7; i++) {
      let r = null,
        l = zp;
      for (const u of this.enemiesInRadius(o.x, o.y, zp)) {
        if (u.dead || u.hiddenUntil > this.time || set.has(u)) continue;
        const h = vecLength(u.x - o.x, u.y - o.y);
        if (h < l) {
          [l, r] = [h, u];
        }
      }
      if (!r) break;
      set.add(r);
      const c = { x: r.x, y: r.y };
      this.addFx(UG(this, o, c, 0.8));
      this.damageEnemy(r, t, { ...s, chain: 0, part: "Chain Lightning", fromX: o.x, fromY: o.y });
      o = c;
    }
  }
  siegeEcho(e) {
    if (this.time - this.lastSiege < 0.3) return;
    const t = uM.filter((c) => c !== e.id),
      s = t[Math.floor(nextRandom() * t.length)];
    let weapon = this.weapons.find((weapon2) => weapon2.id === s);
    if (
      (weapon || ((weapon = this.looseSiege.get(s) ?? SKILLS[s].create()), this.looseSiege.set(s, weapon)),
      weapon.isCasting())
    )
      return;
    const shot = e.shot,
      i =
        (shot == null ? undefined : shot.kind) === "enemy"
          ? shot.e
          : (shot == null ? undefined : shot.kind) === "ground"
            ? shot
            : this.player,
      r = this.randomVisibleEnemies(12, true),
      l = r.find((c) => vecLength(c.x - i.x, c.y - i.y) > 160) ?? r[0];
    if (l) {
      this.lastSiege = this.time;
      weapon.fire(
        this,
        s === "arrow_rain" ? { kind: "ground", x: l.x, y: l.y, r: 0 } : { kind: "enemy", e: l, all: [l] },
      );
    }
  }
  strafeStorm(e, t) {
    const weapon = this.weapons.find((weapon2) => weapon2.id === "double_strafe");
    if (
      !(
        e.dead ||
        (t && e.strafeVolley === t) ||
        nextRandom() >= vC.chance + (weapon ? weapon.eff("stormChance") : 0) ||
        !weapon ||
        weapon.isCasting()
      )
    ) {
      e.strafeVolley = t;
      weapon.fireBoosted(
        this,
        { kind: "enemy", e, all: [e], only: true },
        vC.dmg * (1 + weapon.eff("stormDmg")),
      );
    }
  }
  contagion(e) {
    const t = this.skillMod("fire_arrow"),
      s = x7 * PX_PER_METER * this.stats.areaMult * (1 + MU(this.stats, t.area - t.areaRun, t.areaRun)),
      { x: n, y: o } = e,
      i = e.maxHp * _7(this.runItems.deityLevel("fire_arrow"));
    this.schedule(0.15, () => {
      rT(this, n, o, s);
      audio.play("ef_firehit", 0.35, 4);
      for (const r of this.enemiesInRadius(n, o, s)) {
        if (!(r === e || r.dead)) {
          this.damageEnemy(r, i, {
            src: "fire_arrow",
            part: "Contagio",
            burn: oQ,
            burnNoChain: true,
            knock: 60,
            fromX: n,
            fromY: o,
            final: true,
          });
        }
      }
    });
  }
  frostShatter(e) {
    const t = e.maxHp * nM.pct * this.stats.ext.iceBurst,
      { x: s, y: n } = e;
    this.schedule(O8, () => {
      const o = nM.r * PX_PER_METER * this.stats.areaMult;
      vQ(this, s, n, o, this.fx.length < 140);
      audio.play("ef_frostdiver2", 0.4, 2);
      const frozenBonus = this.skillMod("coldbolt").hit.frozenBonus;
      for (const r of this.enemiesInRadius(s, n, o)) {
        if (!(r === e || r.dead)) {
          this.damageEnemy(r, t, {
            src: "coldbolt",
            part: "Estallido helado",
            frozenBonus,
            knock: 140,
            fromX: s,
            fromY: n,
            final: true,
          });
        }
      }
    });
  }
  frostDiverBolt(e) {
    if (e.dead) return;
    (
      this.weapons.find((weapon) => weapon.id === "coldbolt") ??
      this.looseColdBolt ??
      (this.looseColdBolt = SKILLS.coldbolt.create())
    ).fire(this, { kind: "enemy", e, all: [e], only: true });
  }
  splitSoul(e, t, s, n, o) {
    let i = null,
      r = WS;
    for (const c of this.enemiesInRadius(e.x, e.y, WS)) {
      const u = vecLength(c.x - e.x, c.y - e.y);
      if (c !== e && !c.dead && u < r) {
        r = u;
        i = c;
      }
    }
    if (!i) return;
    const l = i;
    x8(this, { x: e.x, y: e.y }, { x: l.x, y: l.y }, Math.floor(random() * 5), o, false);
    this.schedule(T0 / 1e3, () => {
      if (!l.dead) {
        this.damageEnemy(l, t, { ...s, part: n, fromX: e.x, fromY: e.y });
      }
    });
  }
  petrifiedMult(e) {
    return e.petrified && e.freezeUntil > this.time ? 1 + this.stats.petrifyVuln : 1;
  }
  onSkillCast(e) {
    var s;
    if (
      ((s = this.coop) == null || s.skillCast(e),
      e.id === "soul_strike" && this.stats.clearcast > 0 && nextRandom() < this.stats.clearcast)
    ) {
      const weapon = this.weapons.find((weapon2) => weapon2.id === "napalm");
      if (weapon && !weapon.isCasting() && weapon.timer > 0) {
        weapon.timer = 0;
        groundRing(this, this.player, 50, 13152511, 300);
      }
    }
    if (this.stats.siegeRain > 0 && uM.includes(e.id)) {
      this.siegeEcho(e);
    }
    const t = ["arcane_shot", "fire_arrow"];
    if (this.stats.arcaneSurge > 0 && t.includes(e.id)) {
      const weapon = this.weapons.find((weapon2) => weapon2.id !== e.id && t.includes(weapon2.id));
      if (weapon && !weapon.isCasting()) {
        weapon.timer = Math.max(0, weapon.timer - this.stats.arcaneSurge);
      }
    }
  }
  vortexPull(e, t, s, n) {
    for (const o of this.enemiesInRadius(e, t, s)) {
      if (
        ((o.slowUntil = Math.max(o.slowUntil, this.time + n * (o.def.boss ? 0.5 : 1))),
        o.def.boss || o.def.t3)
      )
        continue;
      const i = nextRandom() * Math.PI * 2,
        r = nextRandom() * s * 0.18;
      this.pulls = this.pulls.filter((pull) => pull.e !== o);
      this.pulls.push({
        e: o,
        fx: o.x,
        fy: o.y,
        tx: e + detCos(i) * r,
        ty: t + detSin(i) * r * 0.7,
        t: 0,
      });
    }
  }
  updatePulls(e) {
    if (this.pulls.length) {
      for (const pull of this.pulls) {
        pull.t += e;
        const s = Math.min(1, pull.t / YS),
          n = 1 - (1 - s) * (1 - s) * (1 - s);
        pull.e.x = pull.fx + (pull.tx - pull.fx) * n;
        pull.e.y = pull.fy + (pull.ty - pull.fy) * n;
        pull.e.kx = 0;
        pull.e.ky = 0;
        pull.e.stunUntil = Math.max(pull.e.stunUntil, this.time + 0.1);
      }
      this.pulls = this.pulls.filter((pull) => pull.t < YS && !pull.e.dead);
    }
  }
  raiseBastion(e, t) {
    const s = this.stats.maxHp * r7(e);
    if (this.bastion) {
      Object.assign(this.bastion, { hp: s, max: s, until: this.time + t });
      return;
    }
    this.bastion = { dome: new jH(this), hp: s, max: s, absorbed: 0, until: this.time + t, age: 0 };
  }
  updateBastion(e) {
    const bastion = this.bastion;
    if (!bastion) return;
    const player = this.player;
    if (
      ((bastion.age += e),
      bastion.dome.update(
        player.x,
        player.y,
        e,
        Math.min(1, bastion.age / 0.25),
        Math.max(0, bastion.hp / bastion.max),
      ),
      bastion.hp > 0 && this.time < bastion.until)
    )
      return;
    const n = Math.max(bastion.absorbed * aQ, this.stats.maxHp * eQ),
      o = ZJ * this.stats.areaMult;
    for (const i of this.enemiesInRadius(player.x, player.y, o))
      this.damageEnemy(i, n, {
        src: "endure",
        part: "Bastión (Deity)",
        knock: 160,
        fromX: player.x,
        fromY: player.y,
        numColor: JS,
      });
    this.addFx(lightningStrike(this, player.x, player.y, o));
    this.addFx(hX(this, player.x, player.y));
    groundRing(this, player, o, 16765562, 420);
    this.shake(0.2, 5);
    audio.play("ef_shieldpress", 0.6, 2);
    bastion.dome.dispose();
    this.bastion = null;
    this.freeCast("demoralizing_shout");
    this.freeCast("provoke");
  }
  freeCast(e) {
    let weapon = this.weapons.find((weapon2) => weapon2.id === e);
    if (!weapon && ((weapon = this.freeCasters.get(e)), !weapon)) {
      const s = SKILLS[e];
      if (!(s != null && s.create)) return;
      weapon = s.create();
      this.freeCasters.set(e, weapon);
    }
    weapon.fire(this);
  }
  plantYggdrasil(e) {
    var t;
    if ((t = this.yggdrasil) != null) {
      t.circle.dispose();
    }
    this.yggdrasil = {
      circle: new RH(this, this.player.x, this.player.y, tQ),
      until: this.time + e,
      total: e,
    };
  }
  updateYggdrasil(e) {
    const yggdrasil = this.yggdrasil;
    if (!yggdrasil) return;
    const s = yggdrasil.until - this.time;
    yggdrasil.circle.update(e, Math.min(1, (yggdrasil.total - s) / 0.3, s / 0.6));
    if (!(s > 0)) {
      yggdrasil.circle.dispose();
      this.yggdrasil = null;
    }
  }
  chargeWeapon(e, t) {
    const s = Math.max(0, this.chargeUntil - this.time);
    this.chargeUntil = this.time + t;
    this.chargeLevel = e;
    if (s <= 0) {
      this.addFx(lX(this, this.player, () => Math.max(0, this.chargeUntil - this.time) * 1e3));
    }
  }
  igniteWeapon(e) {
    const t = this.fireUntil > this.time;
    this.fireUntil = this.time + e;
    if (!t) {
      this.addFx(sP(this, 16742954, 36e5, () => this.fireUntil > this.time));
    }
  }
  lightningChain(e, t) {
    const s = t * Z8(this.chargeLevel),
      set = new Set([e]);
    let o = { x: e.x, y: e.y };
    this.procDamage(e, s, "sword_dance", "Rayo (Deity)", QS);
    this.addFx(UG(this, { x: this.player.x, y: this.player.y }, o, 0.7));
    for (let i = 1; i <= e7; i++) {
      let r = null,
        l = zp;
      for (const u of this.enemiesInRadius(o.x, o.y, zp)) {
        if (u.dead || u.hiddenUntil > this.time || set.has(u)) continue;
        const h = vecLength(u.x - o.x, u.y - o.y);
        if (h < l) {
          [l, r] = [h, u];
        }
      }
      if (!r) break;
      set.add(r);
      const c = { x: r.x, y: r.y };
      this.addFx(UG(this, o, c));
      this.procDamage(r, s * (1 - a7 * i), "sword_dance", "Rayo (Deity)", QS);
      o = c;
    }
  }
  procDamage(e, t, s, n, o) {
    if (e.dead || e.hiddenUntil > this.time) return;
    const i = Math.max(1, Math.round(t));
    this.logDamage(s, n, i, e.hp);
    e.hp -= i;
    this.addNumber(i, e.x + 10, e.y, 62 * (e.def.scale ?? 1), o, 1.6);
    e.flash = 110;
    if (e.hp <= 0) {
      this.killEnemy(e);
    }
    if (e.def.boss) {
      this.events.onBosses(this.bosses);
    }
  }
  applyStatus(e, t) {
    var n;
    if (e.dead) return;
    const s = !!e.def.boss;
    if (
      (t.slow &&
        ((e.slowUntil = Math.max(e.slowUntil, this.time + t.slow * (s ? 0.5 : 1))),
        t.src &&
          (this.hitElem.get(t.src) ?? wQ(t.src)) === "water" &&
          (e.chillUntil = Math.max(e.chillUntil, e.slowUntil))),
      t.poison)
    ) {
      this.dotSeen = true;
      const o = 1 - Math.min(0.5, this.stats.poisonFast),
        i =
          (t.poison *
            (1 + (t.poisonMult ?? 0)) *
            this.damageMultiplier() *
            (t.power ?? this.stats.powerMelee) *
            (t.poisonX ?? this.stats.poisonIntX) *
            (1 + this.stats.poisonDmg + this.stats.dotDmg)) /
          o,
        r = t.src === "envenom" ? this.runItems.deityLevel("envenom") : 0,
        l = r ? e.poisons.get("envenom") : undefined,
        c = l && l.until > this.time ? Math.min(p7, (l.stacks ?? 0) + 1) : 0;
      this.addPoison(
        e,
        t.src,
        (n = t.tags) != null && n.poison ? `Veneno (${t.tags.poison})` : "Veneno",
        i * (1 + h7(r) * c),
        (3 + (t.poisonTime ?? 0) + this.stats.poisonTime) * o,
        c,
      );
    }
    if (
      (t.weaken &&
        ((e.weak = Math.max(e.weakUntil > this.time ? e.weak : 0, Math.min(0.75, t.weaken))),
        (e.weakUntil = this.time + (t.weakenTime ?? 6))),
      t.mark && e.addMark(t.src ?? "", t.mark, this.time + (t.markTime ?? 4), this.time),
      t.zenyMark && (e.zenyMarkUntil = Math.max(e.zenyMarkUntil, this.time + t.zenyMark)),
      s ||
        ((t.freeze || t.freezeChance) &&
          nextRandom() < (t.freezeChance ?? 1) &&
          ((e.freezeUntil = Math.max(e.freezeUntil, this.time + (t.freeze || KS))), (e.petrified = false)),
        t.stun &&
          nextRandom() < (t.stunChance ?? 1) &&
          (e.stunUntil = Math.max(e.stunUntil, this.time + t.stun)),
        t.blind &&
          (t.blindChance === undefined || nextRandom() < t.blindChance) &&
          ((e.blindUntil = Math.max(e.blindUntil, this.time + t.blind)),
          (e.blindDir = nextRandom() * Math.PI * 2))),
      t.knock && t.fromX !== undefined && t.fromY !== undefined && !s && !e.stopped(this.time))
    ) {
      const o = e.x - t.fromX,
        i = e.y - t.fromY,
        r = vecLength(o, i) || 1;
      e.kx += (o / r) * t.knock * 3;
      e.ky += (i / r) * t.knock * 3;
    }
  }
  shareParty(e) {
    var t;
    if ((t = this.coop) != null) {
      t.shareParty(e);
    }
  }
  receiveParty(e, t, s) {
    var i, r;
    const player = this.player;
    if (player.dead || this.state === "over") return;
    const area = e.area;
    if (Array.isArray(area) && area.length === 3 && area.every(Number.isFinite)) {
      if (vecLength(player.x - area[0], player.y - area[1]) > Math.min(area[2], hM)) return;
    } else if (vecLength(player.x - t, player.y - s) > hM) return;
    for (const [l, c, u] of e.buffs ?? []) {
      if (!R8.has(l) || !Number.isFinite(c) || !Number.isFinite(u)) continue;
      const h = this.buffs.get(l);
      if (!(h && h.until > this.time && h.value > c)) {
        this.addBuff(l, c, Math.min(120, Math.max(0, u)), e.src);
      }
    }
    if (e.heal && Number.isFinite(e.heal) && e.heal > 0) {
      this.healPlayer(e.heal);
    }
    if ((r = (i = c1)[e.src]) != null) {
      r.call(i, this, player.x, player.y);
    }
  }
  addBuff(e, t, s, n, o) {
    this.buffs.set(e, { value: t, until: this.time + s, total: s, skill: n, stacks: o });
  }
  addChargeBuff(e, t, s, n = t, o) {
    this.buffs.set(e, { value: t, until: 1 / 0, total: n, skill: s, charges: true, stacks: o });
  }
  activeBuffs() {
    const map = new Map();
    for (const [t, s] of this.buffs) {
      if (!s.skill || s.until <= this.time) continue;
      const n = d7[t],
        o = s.charges ? `${s.skill}-charges` : s.skill;
      let i = map.get(o);
      if (!i) {
        map.set(
          o,
          (i = {
            key: o,
            skill: s.skill,
            left: 0,
            total: s.total,
            text: [],
            color: (n == null ? undefined : n.color) ?? 16777215,
            charges: !!s.charges,
            stacks: 0,
          }),
        );
      }
      i.stacks = Math.max(i.stacks, s.stacks ?? 0);
      i.left = Math.max(i.left, s.charges ? s.value : s.until - this.time);
      i.total = Math.max(i.total, s.total);
      if (n) {
        i.text.push(n.text(s.value));
      }
    }
    if (this.hiddenUntil > this.time) {
      map.set("hiding", {
        key: "hiding",
        skill: "hiding",
        stacks: 0,
        left: this.hiddenUntil - this.time,
        total: this.hideTotal,
        text: [translate("Oculto: los enemigos no te tocan")],
        color: 13153535,
      });
    }
    return [...map.values()].map((t) => ({ ...t, text: t.text.join(" · ") }));
  }
  updateBuffAuras(e) {
    const player = this.player,
      s = this.activeBuffs(),
      set = new Set(s.map((o) => o.key));
    for (const [o, i] of this.buffAuras) {
      if (!set.has(o)) {
        i.ring.dispose();
        this.buffAuras.delete(o);
      }
    }
    s.forEach((o, i) => {
      let r = this.buffAuras.get(o.key);
      if (!r) {
        r = { ring: this.groundSprite(Xu()), t: 0, spark: 0 };
        r.ring.tint = o.color;
        this.buffAuras.set(o.key, r);
      }
      r.t += e;
      r.spark -= e;
      const ring = r.ring;
      ring.x = player.x;
      ring.y = player.y;
      ring.size = 64 + i * 18 + detSin(r.t * 4) * 4;
      const c = o.left < 2 ? 0.5 + 0.5 * detSin(r.t * 18) : 1;
      ring.alpha = (0.45 + 0.15 * detSin(r.t * 4)) * c;
      if (r.spark <= 0) {
        r.spark = 0.7;
        this.addFx(
          anchorTo(
            burstParticles(player.x, player.y, fxTexture("tex_pok3"), 3, o.color, 900, 96, 0.22),
            player,
          ),
        );
      }
    });
  }
  spendBuff(e) {
    const t = this.buffs.get(e);
    return !t || t.until <= this.time ? false : ((t.value -= 1), t.value <= 0 && (t.until = this.time), true);
  }
  clearBuff(e) {
    this.buffs.delete(e);
  }
  buffValue(e) {
    const t = this.buffs.get(e);
    return t && t.until > this.time ? t.value : 0;
  }
  buffStacks(e) {
    const t = this.buffs.get(e);
    return t && t.until > this.time ? (t.stacks ?? 0) : 0;
  }
  hidePlayer(e) {
    this.hiddenUntil = this.time + e;
    this.hideTotal = e;
  }
  partyZeny(e) {
    return this.coop ? this.coop.gain() * (e.elite || e.def.boss ? 1 : 1 / this.coop.partyScale().count) : 1;
  }
  zenyPayout(e) {
    var o;
    const t = e.zenyMarkUntil > this.time && this.runItems.deityLevel("zeny_rain") > 0,
      s = e.vendMarkUntil > this.time;
    if (!t && !s) return;
    if (!this.endless) {
      const i = (2 + Math.ceil(e.def.exp / 2)) * this.partyZeny(e) * ((t ? 1 : 0) + (s ? 1 : 0));
      if ((o = this.coop) != null && o.replica) {
        this.netZenyOut.push([Math.round(e.x), Math.round(e.y), Math.round(i * 10) / 10]);
      } else {
        this.dropPickup("zeny", e.x, e.y, i);
      }
      this.addFx(pX(this, e));
    }
    if (!t) return;
    const weapon = this.weapons.find((weapon2) => weapon2.id === "mammonite");
    if (weapon && weapon.timer > 0) {
      weapon.timer = Math.max(0, weapon.timer - c7);
    }
  }
  addPoison(e, t, s, n, o, i = 0) {
    const r = t ?? "?",
      l = e.poisons.get(r),
      c = l && l.until > this.time,
      u = c ? l.charges.filter((charge) => charge.until > this.time) : [];
    u.push({ dps: n, until: this.time + o, secs: o });
    if (u.length > XS) {
      u.sort((h, m) => m.until - h.until).length = XS;
    }
    e.poisons.set(r, {
      src: t,
      part: s,
      charges: u,
      stacks: i,
      dps: u.reduce((h, m) => h + m.dps, 0),
      until: Math.max(...u.map((h) => h.until)),
      secs: Math.max(c ? l.secs : 0, o),
    });
    e.poisonUntil = Math.max(e.poisonUntil, this.time + o);
    e.poisonDps = this.activePoisons(e).reduce((h, m) => h + m.dps, 0);
  }
  spreadPoison(e) {
    let t = null,
      s = 1 / 0;
    for (const n of this.enemiesInRadius(e.x, e.y, y7)) {
      if (n === e || n.dead || n.poisonUntil > this.time) continue;
      const o = vecLength(n.x - e.x, n.y - e.y);
      if (o < s) {
        s = o;
        t = n;
      }
    }
    if (t) {
      for (const n of e.poisons.values())
        if (!(n.until <= this.time))
          for (const charge of n.charges) {
            if (charge.until > this.time) {
              this.addPoison(t, n.src, n.part, charge.dps, charge.secs, n.stacks ?? 0);
            }
          }
    }
  }
  holdDots(e, t) {
    if (e.poisonUntil > this.time) {
      e.poisonUntil += t;
      e.poisonTick -= t;
      for (const s of e.poisons.values()) {
        s.until += t;
        for (const charge of s.charges) charge.until += t;
      }
    }
    if (e.bleedUntil > this.time) {
      e.bleedUntil += t;
    }
    if (e.bleedUntil > this.time || e.wound > 0) {
      e.bleedTick -= t;
    }
    if (e.burnUntil > this.time) {
      e.burnUntil += t;
      e.burnTick -= t;
    }
  }
  activePoisons(e) {
    const t = [...e.poisons.values()].filter((s) => s.until > this.time);
    for (const s of t) {
      if (s.charges.some((charge) => charge.until <= this.time)) {
        s.charges = s.charges.filter((charge) => charge.until > this.time);
        s.dps = s.charges.reduce((n, o) => n + o.dps, 0);
      }
    }
    return this.stats.poisonStack > 0 || t.length < 2 ? t : [t.reduce((s, n) => (n.dps > s.dps ? n : s))];
  }
  deathEffects(e, t) {
    this.zenyPayout(e);
    if (!t && this.stats.ext.iceBurst && e.freezeUntil > this.time) {
      this.frostShatter(e);
    }
    if (e.fireKill && this.runItems.deityLevel("fire_arrow")) {
      this.contagion(e);
    }
    if (this.stats.poisonSpread > 0 && e.poisonUntil > this.time) {
      this.spreadPoison(e);
    }
    if (e.chainedUntil > this.time) {
      this.healPlayer(this.stats.maxHp * n7);
      this.addFx(dX(this, { x: e.x, y: e.y }, this.player));
    }
  }
  killEnemy(e, t = false) {
    var g, y, p, b, v, x;
    if (e.killed) return;
    if (
      ((e.killed = true),
      e.def.flee &&
        (this.events.onAnnounce(`${translate(e.def.name)}: «${translate(e.def.flee.line)}»`),
        this.fxRoom(true) &&
          this.addFx(fxSprite("fx_smoke", e.x, e.y, { add: false, scale: 1.2 * (e.def.scale ?? 1) }))),
      (g = this.coop) != null && g.replica)
    ) {
      for (const k of hooks.kill) k(this, e);
      this.zenyPayout(e);
      if (this.stats.ext.iceBurst && e.freezeUntil > this.time) {
        this.frostShatter(e);
      }
      if (e.fireKill && this.runItems.deityLevel("fire_arrow")) {
        this.contagion(e);
      }
      if (this.stats.poisonSpread > 0 && e.poisonUntil > this.time) {
        this.spreadPoison(e);
      }
      this.replicaDeath(e);
      this.seasonBall(e);
      this.payKill(e);
      return;
    }
    if (((e.netPaid = true), this.t3Revenge && ((y = this.t3) == null || y.onDeath(e)), e.trap)) {
      e.setState("dead");
      e.sprite.tint = 16777215;
      return;
    }
    for (const k of hooks.kill) k(this, e);
    if ((this.deathEffects(e, t), this.endless)) {
      this.endlessDeath(e);
      return;
    }
    const len = this.pickups.length;
    e.setState("dead");
    e.sprite.tint = 16777215;
    this.kills++;
    if ((p = this.petTalk) != null) {
      p.kill();
    }
    if (!e.def.t3) {
      this.killsBy.set(e.def.id, (this.killsBy.get(e.def.id) ?? 0) + 1);
    }
    if (!this.player.dead) {
      this.charExp.kill(e.def.level, e.def.exp * (e.elite ? 5 : 1));
    }
    const n = e.def.flee ? undefined : this.dieSounds.get(e.def.id);
    if (n) {
      audio.play(n, 0.3, 3);
    }
    const o = MONSTER_CARD[e.def.id],
      i = Dr(this.difficulty),
      r = e.def.group
        ? this.bosses.filter((boss) => boss !== e && !boss.dead && boss.def.group === e.def.group)
        : [],
      isStory =
        this.isStory || r.length > 0 || this.serverDrops || !!this.script.season || !!this.script.arena;
    this.seasonBall(e);
    this.discSum += this.stats.discovery;
    this.discKills++;
    const c = i * (this.coop && !e.elite && !e.def.boss ? 1 / this.coop.partyScale().count : 1),
      u =
        isStory || (e.def.boss && this.difficulty.easy === 1)
          ? 0
          : (e.def.boss ? JX.boss : this.difficulty.easy === 1 ? JX.mob * zJ : JX.mob) * c;
    if (o && nextRandom() < u && (this.difficulty.easy !== 1 || this.easyCards++ < SN)) {
      this.dropPickup("card", e.x - 14, e.y + 4, 0, o, zU);
    }
    if (this.serverDrops && this.dropCap && !this.isStory && !r.length) {
      this.mysteryDrop(e, o, c, i);
    }
    const h = $n[e.def.id];
    if (
      h &&
      !h.from &&
      !h.secret &&
      !isStory &&
      !this.noEgg.has(h.id) &&
      nextRandom() < un(!!e.def.boss) * c
    ) {
      this.noEgg.add(h.id);
      this.dropPickup("egg", e.x + 14, e.y + 4, 0, h.egg, zU);
    }
    const m = e.def.boss === "mvp" ? TU : e.def.boss === "mini" ? qJ : 0,
      f = !!e.def.boss;
    for (const k of isStory ? [] : (DROP_TABLES[e.def.id] ?? [])) {
      if (!f && this.mobLoot >= XX(i)) break;
      if (nextRandom() < QX(k.id, k.rate, f) * i) {
        const M = Jb(m, this.difficulty.easy === 1, this.t3n, this.t3Loot);
        if (
          (this.dropPickup(
            "loot",
            e.x + (nextRandom() - 0.5) * 70,
            e.y + 10 + nextRandom() * 20,
            0,
            k.id,
            M,
            e.def.id,
          ),
          f)
        )
          break;
        this.mobLoot++;
      }
    }
    if (e.def.boss) {
      this.bossKills++;
      this.rareBossDown(e);
      if (e.def.boss === "mvp" && !this.mvpsKilled.includes(e.def.id)) {
        this.mvpsKilled.push(e.def.id);
      }
      if (((b = this.script.gate) == null ? undefined : b.boss) === e.def.id) {
        this.openGate();
      }
      for (let k = 0; k < 12; k++)
        this.dropGem(
          e.x + (nextRandom() - 0.5) * 120,
          e.y + (nextRandom() - 0.5) * 80,
          Math.ceil(e.def.exp / 12),
        );
      this.dropMeat(e.x, e.y, 2);
      this.dropPickup("zeny", e.x + 20, e.y - 10, Math.round(e.def.exp * 0.6) * this.partyZeny(e));
      this.bosses = this.bosses.filter((boss) => boss !== e);
      this.events.onBosses(this.bosses);
      for (const k of r) {
        k.speedMult *= 1.2;
        k.damage = Math.round(k.damage * 1.25);
        if ((v = this.bossBrains.get(k)) != null) {
          v.enrage(this);
        }
        this.events.onAnnounce(translate("¡{name} se enfurece!", { name: translate(k.def.name) }));
      }
      if (e.def.boss === "mvp" && !this.bosses.some((boss) => boss.def.boss === "mvp")) {
        audio.music(this.script.bgm);
      }
      if ((x = this.story) != null) {
        x.onKill(e);
      }
    } else {
      const k = this.coop && !e.elite ? 1 / this.coop.partyScale().count : 1,
        M = e.def.exp * e.gemMult * k,
        E = (L) => (k < 1 ? Math.floor(L + nextRandom()) : Math.max(1, Math.round(L))),
        $ = E(M * (e.elite ? 5 : 1));
      if ($ > 0) {
        this.dropGem(e.x, e.y, $);
      }
      const C = nextRandom() < this.stats.extraGemChance ? E(M) : 0;
      if (
        (C > 0 && this.dropGem(e.x + 12, e.y + 6, C),
        e.elite
          ? (this.dropPickup("chest", e.x, e.y + 6, 0),
            this.dropMeat(e.x - 14, e.y + 4),
            this.dropPickup("zeny", e.x + 16, e.y - 8, (15 + e.def.exp * 3) * this.partyZeny(e)))
          : (nextRandom() < 0.22 &&
              this.dropPickup("zeny", e.x - 8, e.y + 4, (1 + Math.ceil(e.def.exp / 2)) * this.partyZeny(e)),
            !this.isStory && nextRandom() < f7 * k && this.dropPickup("chest", e.x, e.y + 6, 0)),
        nextRandom() < (e.elite ? m7_2 : p7_2) && this.dropPickup("magnet", e.x + 6, e.y - 12, 0),
        !e.elite)
      ) {
        const L = this.time - this.lastMeatAt > (this.isStory ? A7 : E7) && this.hp < this.stats.maxHp * 0.4,
          T = S7 * this.stats.potionDropMult * (this.isStory ? T7 : 1);
        if (L || nextRandom() < T) {
          this.dropMeat(e.x + 10, e.y);
        }
      }
    }
    if (e.elite) {
      this.spreadAroundChest(len);
    }
  }
  mysteryDrop(e, t, s, n) {
    const dropCap = this.dropCap,
      i = !!e.def.boss,
      r = i && !!this.script.season,
      l = this.killsBy.get(e.def.id) ?? 1,
      dropSeed = this.dropSeed,
      u = (f) => (dropSeed !== null ? kJ(dropSeed, e.def.id, l, f) : nextRandom());
    if (
      t &&
      !r &&
      !(i && this.difficulty.easy === 1) &&
      this.mysteryCards < dropCap.card &&
      u(1) < (i ? JX.boss : this.difficulty.easy === 1 ? JX.mob * zJ : JX.mob) * s
    ) {
      this.mysteryCards++;
      this.dropMystery(e, 1, l, t);
    }
    const h = i ? Math.max(1, e.def.lootRolls ?? 1) : 1;
    if (i && dropSeed !== null && !r && this.itemTier() >= L5)
      for (let f = 0; f < h; f++) this.dropJewel(e, (l - 1) * h + f + 1, dropSeed);
    let m = this.gearOdds.get(e.def.id);
    if (m === undefined) {
      let f = 1;
      for (const g of DROP_TABLES[e.def.id] ?? []) f *= 1 - Math.min(1, QX(g.id, g.rate, i) * n);
      m = 1 - f;
      this.gearOdds.set(e.def.id, m);
    }
    if (!(m <= 0)) {
      if (i) {
        const group = e.def.group ?? e.def.id;
        for (let g = 0; g < h; g++) {
          const y = (l - 1) * h + g + 1,
            p = this.bossDrops.get(group) ?? 0;
          if (p >= (dropCap.boss[group] ?? 0)) return;
          if (!((dropSeed !== null ? kJ(dropSeed, e.def.id, y, 0) : nextRandom()) >= m)) {
            this.bossDrops.set(group, p + 1);
            this.dropMystery(e, 0, y, t);
          }
        }
        return;
      } else {
        if (this.mobLoot >= dropCap.mob || u(0) >= m) return;
        this.mobLoot++;
      }
      this.dropMystery(e, 0, l, t);
    }
  }
  dropMystery(e, t, s, n) {
    var i;
    if (this.dropSeed !== null) return this.dropSeeded(e, t, s, n);
    const o = this.dropsBy.get(e.def.id) ?? [0, 0];
    o[t]++;
    this.dropsBy.set(e.def.id, o);
    if ((i = this.onDrop) != null) {
      i.call(this, !!e.def.boss);
    }
    this.dropPickup(
      "mystery",
      e.x + (nextRandom() - 0.5) * 60,
      e.y + 10 + nextRandom() * 20,
      0,
      Ux(e.def.id),
      t,
      e.def.id,
    );
  }
  dropsOut() {
    return this.dropSeed !== null ? Object.fromEntries(this.dropsIdx) : Object.fromEntries(this.dropsBy);
  }
  dropSeeded(e, t, s, n) {
    var u;
    const dropSeed = this.dropSeed,
      i = e.def.id,
      r = this.dropsIdx.get(i) ?? [[], [], []];
    let l, c;
    if (t) {
      if (!n) return;
      l = n;
      c = zU;
      r[1].push(s);
    } else {
      const h = !!e.def.boss,
        m = (DROP_TABLES[i] ?? []).filter((y) => !$X(y.id)).map((y) => [y.id, QX(y.id, y.rate, h)]);
      if (((l = TJ(kJ(dropSeed, i, s, 2), m)), l === null)) return;
      const f = Math.round(Math.max(0, this.stats.discovery) * 1e3),
        g = e.def.boss === "mvp" ? TU : e.def.boss === "mini" ? qJ : 0;
      c = RJ(kJ(dropSeed, i, s, 3), GS, g, f / 1e3, this.difficulty.easy === 1, this.t3n, this.t3Loot);
      r[0].push(s);
      r[2].push(f);
    }
    this.dropsIdx.set(i, r);
    if ((u = this.onDrop) != null) {
      u.call(this, !!e.def.boss);
    }
    this.dropPickup("drop", e.x + (nextRandom() - 0.5) * 60, e.y + 10 + nextRandom() * 20, t, l, c, i);
  }
  dropJewel(e, t, s) {
    var f;
    const n = e.def.id,
      o = this.difficulty.easy === 1;
    if (kJ(s, n, t, 4) >= (o ? Kl : m_)) return;
    const i = fw.g,
      r = kJ(s, n, t, 5),
      l = Math.round(Math.max(0, Math.min(CU, this.stats.discovery)) * 1e3),
      c = e.def.boss === "mvp" ? TU : e.def.boss === "mini" ? qJ : 0,
      u = RJ(kJ(s, n, t, 6), GS, c, l / 1e3, o),
      h = this.dropsIdx.get(n) ?? [[], [], []];
    (h[3] ?? (h[3] = [])).push(t);
    (h[4] ?? (h[4] = [])).push(l);
    this.dropsIdx.set(n, h);
    if ((f = this.onDrop) != null) {
      f.call(this, true);
    }
    this.dropPickup("drop", e.x + (((r * 7) % 1) - 0.5) * 60, e.y - 10, 2, 0, u, n);
    const m = this.pickups[this.pickups.length - 1];
    if ((m == null ? undefined : m.kind) === "drop") {
      m.jewel = f_({ color: "g", what: i[Math.min(i.length - 1, Math.floor(r * i.length))], quality: u });
    }
  }
  updateDrop(e, t, s, n, o, i) {
    if ((!e.magnet && !this.player.dead && n < o * kM * kM && (e.magnet = true), e.magnet)) {
      const r = Math.sqrt(n) || 1,
        l = Math.min(r, (e.vacuum ? 1100 : 600) * i);
      if (((e.x += (t / r) * l), (e.y += (s / r) * l), r - l < 18))
        if (
          ((e.dead = true),
          e.nid && this.dropTaken.add(e.nid),
          audio.play("bs_refinesuccess", 0.45),
          e.value === 1)
        )
          this.events.onLoot(`¡${fullItemName(e.ref)}!`, zU);
        else if (e.value === 2) {
          const c = parseJewelKey(e.jewel);
          if (c) {
            this.events.onLoot(`${QUALITIES[c.quality].name}: ${Yn(c)}`, c.quality);
          }
        } else this.events.onLoot(`${QUALITIES[Math.max(0, e.quality)].name}: ${itemName(e.ref)}`, e.quality);
    }
    e.update(i);
    if (e.beam) {
      this.world3d.setBeam(e.beam, e.x, e.y);
    }
  }
  fadeMystery(e, t) {
    e.update(t);
    if (!(this.time < e.fadeAt)) {
      e.dead = true;
      this.mysteryGot(e);
    }
  }
  mysteryGot(e) {
    audio.play("bs_refinesuccess", 0.45);
    if (this.fxRoom(true)) {
      this.addFx(fxSprite("fx_smoke", e.x, e.y, { add: false, scale: 0.6 }));
    }
    this.events.onLoot(translate("¡Objeto encontrado!"), zU);
  }
  lootDisc() {
    return this.discKills ? this.discSum / this.discKills : this.stats.discovery;
  }
  endlessDeath(e) {
    var s;
    e.setState("dead");
    e.sprite.tint = 16777215;
    this.kills++;
    if ((s = this.petTalk) != null) {
      s.kill();
    }
    if (!e.def.t3) {
      this.killsBy.set(e.def.id, (this.killsBy.get(e.def.id) ?? 0) + 1);
    }
    const t = e.def.flee ? undefined : this.dieSounds.get(e.def.id);
    if (t) {
      audio.play(t, 0.3, 3);
    }
    if (e.def.boss) {
      this.bossKills++;
      this.rareBossDown(e);
      this.bosses = this.bosses.filter((boss) => boss !== e);
      this.events.onBosses(this.bosses);
      if (e.def.boss === "mvp" && !this.bosses.some((boss) => boss.def.boss === "mvp")) {
        audio.music(this.script.bgm);
      }
    }
    this.endless.onKill(e);
  }
  endlessMob(e, t, s, n = false, o) {
    let i = o;
    if (i && this.walk) {
      const [l, c] = this.walk.nearestWalkable(i.x, i.y);
      i = { x: l, y: c };
    }
    const r = this.spawnEnemy(e, t, !i, i, n);
    if (r && i && this.fxRoom(true)) {
      this.addFx(fxSprite("fx_smoke", i.x, i.y, { add: false, scale: 0.8 }));
    }
    if (r) {
      r.damage = Math.max(1, Math.round(r.damage * s));
    }
    return r;
  }
  endlessBoss(e, t, s, n, o) {
    var u;
    const i = this.logicReach() * 0.55;
    let r = vo(this.player.x + detCos(t) * i, this.bounds.x0 + 60, this.bounds.x1 - 60),
      l = vo(this.player.y + detSin(t) * i, this.bounds.y0 + 60, this.bounds.y1 - 60);
    if (this.walk) {
      [r, l] = this.walk.nearestWalkable(r, l);
    }
    const c = this.spawnEnemy(e, this.mobHp, false, { x: r, y: l });
    if (!c) return null;
    if (
      ((c.maxHp = c.hp = Math.max(1, Math.round(n))),
      (c.damage = Math.max(1, Math.round(o * this.mobDmg))),
      s)
    ) {
      c.speedMult *= Vc().mvp.speed;
      const h = (((u = this.endless) == null ? undefined : u.wave.minis) ?? []).flatMap((m) => Ec[m] ?? []);
      this.bossBrains.set(c, new $p(c, h, 0.7, true, true));
    }
    this.bosses.push(c);
    this.events.onBosses(this.bosses);
    this.addFx(fxSprite("fx_smoke", r, l, { add: false, scale: 1.2 }));
    return c;
  }
  endlessBlast(e, t, s, n, o) {
    const i = { dead: false };
    this.groundWarning(e, t, s, n, i, () => {
      this.addFx(fxSprite("fx_smoke", e, t, { add: false, scale: 1.1 }));
      if (!this.player.dead && vecLength(this.player.x - e, this.player.y - t) < s) {
        this.hurtPlayer(o);
      }
    });
  }
  towerCards(e = 0) {
    const t = [];
    for (const s of [this.basicAttack, ...this.slots]) {
      const weapon = this.weapons.find((weapon2) => weapon2.id === s);
      if (weapon) {
        const o = weapon.rollTower(e, this);
        if (o) {
          t.push({ id: s, rank: weapon.rank + 1, isNew: false, rarity: e, upgrade: o });
        }
      } else if (this.passiveRank.has(s)) {
        t.push({ id: s, rank: this.passiveRank.get(s) + 1, isNew: false, rarity: e, power: w1[e].mult });
      }
    }
    return t;
  }
  applyTowerCard(e) {
    if (SKILLS[e.id].kind === "weapon") {
      const weapon = this.weapons.find((weapon2) => weapon2.id === e.id);
      if (weapon && e.upgrade) {
        weapon.applyUpgrade(e.upgrade);
      }
    } else {
      this.passives.set(e.id, (this.passives.get(e.id) ?? 0) + (e.power ?? 1));
      this.passiveRank.set(e.id, (this.passiveRank.get(e.id) ?? 0) + 1);
      this.passiveFx(e.id);
    }
    const maxHp = this.stats.maxHp;
    this.level++;
    this.recomputeStats();
    this.hp = Math.min(this.stats.maxHp, this.hp + Math.max(0, this.stats.maxHp - maxHp));
  }
  applyTowerPreset(e) {
    const t = [];
    for (const s of e) {
      const n = SKILLS[s.id];
      if (n) {
        if (n.kind === "weapon") {
          const weapon = this.weapons.find((weapon2) => weapon2.id === s.id);
          if (!weapon || !s.upgrade) continue;
          this.applyTowerCard({ ...s, upgrade: weapon.localUpgrade(s.upgrade) });
        } else {
          if (!this.passiveRank.has(s.id)) continue;
          this.applyTowerCard(s);
        }
        t.push(s);
      }
    }
    return t;
  }
  towerDeitySkills() {
    return this.weapons
      .filter((weapon) => weapon.id !== this.basicAttack && dQ(weapon.id))
      .map((weapon) => weapon.id);
  }
  setTowerDeity(e) {
    this.runItems.choose({ slot: "deity", item: e, quality: 0, value: 1, refine: 0 });
    this.recomputeStats();
  }
  towerDeityUp() {
    const e = this.runItems.slots.get("deity");
    return e
      ? (this.runItems.choose({ slot: "deity", item: e.item, quality: 0, value: 1, refine: e.vals.length }),
        this.recomputeStats(),
        e.item)
      : null;
  }
  towerDeityRank() {
    var e;
    return ((e = this.runItems.slots.get("deity")) == null ? undefined : e.vals.length) ?? 0;
  }
  endlessClear() {
    this.fadeMobs();
    for (const e of [...this.bosses]) {
      if (!(e.dead || e.removed)) {
        if (this.fxRoom(true)) {
          this.addFx(fxSprite("fx_smoke", e.x, e.y, { add: false, scale: 1.2 }));
        }
        this.vanishEnemy(e);
      }
    }
  }
  endlessFail() {
    var e;
    if (!this.player.dead) {
      this.hp = 0;
      this.player.die();
      if ((e = this.petTalk) != null) {
        e.death();
      }
      this.deathTimer = 1.4;
      audio.play("player_clothes", 0.6);
    }
  }
  setStageMood(e) {
    var i, r, l;
    if (Qp) return;
    const t = STAGE_SCRIPTS[e];
    if (!t) return;
    if ((i = this.atmosphere) != null) {
      i.destroy();
    }
    if ((r = this.gloom) != null) {
      r.destroy();
    }
    if ((l = this.hall) != null) {
      l.destroy();
    }
    this.hall = null;
    const atmos = this.world3d.atmos;
    atmos.envTint.value.set(1, 1, 1);
    atmos.fogAmount.value = 0;
    atmos.playerLight.value = 0;
    atmos.fireLights.value.forEach((c) => c.setW(0));
    const mood = t.mood;
    this.atmosphere = uS(t.map) ? new dS(this.world3d) : null;
    this.gloom =
      mood === "gloom"
        ? new Pp(this.world3d)
        : mood === "cave" || mood === "sewer" || mood === "sea"
          ? new Pp(this.world3d, mood === "cave" ? hS : mood === "sewer" ? pS : mS)
          : null;
    const o = this.app.stage.getChildIndex(this.world) + 1;
    if (this.gloom) {
      this.app.stage.addChildAt(this.gloom.view, o);
    }
    if (this.atmosphere) {
      this.app.stage.addChildAt(this.atmosphere.view, o);
    }
  }
  endlessShot(e) {
    this.enemyArrow(e, this.player.x, this.player.y, q7, _7_2);
  }
  grantSkills(e) {
    for (const t of e) {
      const s = SKILLS[t];
      if (!(!s || this.skillLevel(t) || this.slots.length >= this.maxSkills)) {
        if (s.kind === "weapon") {
          this.addWeapon(t);
        } else {
          this.slots.push(t);
          this.passives.set(t, 1);
          this.passiveRank.set(t, 1);
        }
      }
    }
    this.recomputeStats();
    this.hp = this.stats.maxHp;
  }
  spreadAroundChest(e) {
    const t = this.pickups.slice(e).filter((pickup) => !pickup.dead),
      s = t.find((i) => i.kind === "chest");
    if (!s) return;
    const n = t.filter((i) => i !== s),
      o = nextRandom() * Math.PI * 2;
    n.forEach((i, r) => {
      const l = o + (r / n.length) * Math.PI * 2,
        c = 58 + nextRandom() * 14,
        u = s.x + detCos(l) * c,
        h = s.y + detSin(l) * c;
      if (!(this.walk && !this.walk.walkable(u, h))) {
        i.x = u;
        i.y = h;
        i.view.zIndex = h - 1e3;
        if (i.beam) {
          this.world3d.setBeam(i.beam, u, h);
        }
      }
    });
  }
  dropMeat(e, t, s = 1) {
    this.lastMeatAt = this.time;
    this.dropPickup("meat", e, t, Math.round(Math.max($7, this.stats.maxHp * M7) * s));
  }
  addProjectile(e) {
    e.h0 = this.heightAt(e.x, e.y + mr);
    if (!e.returns && e.aimX !== undefined && e.aimY !== undefined && e.aimDist > 1) {
      e.hSlope = (this.heightAt(e.aimX, e.aimY + mr) - e.h0) / e.aimDist;
    }
    this.projectiles.push(e);
    this.fxLayer.addChild(e.view);
  }
  updateProjectiles(e, t) {
    var s;
    for (const projectile of this.projectiles) {
      if (
        (projectile.returns &&
          !projectile.returning &&
          projectile.life < projectile.maxLife * 0.5 &&
          ((projectile.returning = true), projectile.hit.clear()),
        projectile.returning)
      ) {
        const l = vecLength(projectile.vx, projectile.vy),
          c = this.player.x - projectile.x,
          u = this.player.y - 35 - projectile.y,
          h = vecLength(c, u) || 1;
        projectile.vx = (c / h) * l;
        projectile.vy = (u / h) * l;
        if (h < 24) {
          projectile.dead = true;
        }
      }
      const o = projectile.surge ? D8(1 - projectile.life / projectile.maxLife) : 1,
        i = projectile.x,
        r = projectile.y;
      if (
        ((projectile.x += projectile.vx * e * o),
        (projectile.y += projectile.vy * e * o),
        (projectile.travel += vecLength(projectile.vx, projectile.vy) * e * o),
        (projectile.life -= projectile.returning ? e * 0.25 : e),
        projectile.holy > 0 && this.growHolyTrail(projectile, e),
        projectile.model)
      ) {
        const l = Math.max(0, projectile.life / projectile.maxLife);
        projectile.model.update(
          projectile.x,
          projectile.y + 30,
          detAtan2(projectile.vy, projectile.vx),
          e,
          Math.min(1, (1 - l) * 12, l * 5),
        );
      }
      if ("update" in projectile.view && typeof projectile.view.update == "function") {
        projectile.view.update(t);
      }
      if (projectile.spin) {
        projectile.view.rotation += projectile.spin * e;
      }
      if (projectile.ghost && projectile.returning) {
        projectile.dead = true;
      }
      for (const l of this.enemiesOnSegment(i, r + 30, projectile.x, projectile.y + 30, projectile.radius)) {
        if (projectile.hit.has(l)) continue;
        if ((projectile.hit.add(l), projectile.ghost)) {
          const f = projectile.hitFx && this.fxRoom() ? projectile.hitFx(projectile.x, projectile.y) : null;
          if ((f && this.addFx(f.lift === undefined ? Mi(f, mr) : f), projectile.pierce-- <= 0)) {
            projectile.dead = true;
            break;
          }
          continue;
        }
        const c = (projectile.drag > 0 || projectile.vortex > 0) && !l.def.boss && !l.def.t3;
        if (c) {
          projectile.carried.push({ e: l, ox: l.x - projectile.x, oy: l.y - (projectile.y + 30) });
        }
        const u = projectile.lastMult !== 1 && projectile.pierce <= 0;
        let h =
          projectile.damage *
          (u ? projectile.lastMult : projectile.pierceMult) *
          (projectile.rampPerHit ? 1 + projectile.rampPerHit * (projectile.hit.size - 1) : 1);
        if (projectile.castHit) {
          if (projectile.castHit.has(l)) {
            h *= projectile.repeatMult;
          } else {
            projectile.castHit.add(l);
          }
        }
        if (l === projectile.bossTarget) {
          h *= projectile.bossTargetMult;
        }
        if (projectile.bossExtraMult !== 1 && l.def.boss) {
          h *= projectile.bossExtraMult;
        }
        if (projectile.hit.size > 1 && this.stats.ext.pierceNext) {
          h *= 1 + this.stats.ext.pierceNext;
        }
        this.damageEnemy(l, h, {
          knock: 40,
          fromX: projectile.x,
          fromY: projectile.y + 30,
          sound: projectile.sound || undefined,
          ...projectile.hitOpts,
          ...(c ? { knock: 0 } : {}),
          ...(u ? { part: "Golpe final" } : {}),
        });
        if (projectile.splash && projectile.splash.r > 0) {
          ZP(this, l, projectile.damage * projectile.splash.pct, projectile.splash.r, projectile.hitOpts);
        }
        const m = projectile.hitFx
          ? this.fxRoom()
            ? projectile.hitFx(projectile.x, projectile.y)
            : null
          : settings.fxQuality === "high"
            ? NJ(projectile.x, projectile.y)
            : null;
        if ((m && this.addFx(m.lift === undefined ? Mi(m, mr) : m), projectile.pierce-- <= 0)) {
          projectile.dead = true;
          break;
        }
      }
      if (projectile.vortex > 0 && !projectile.ghost) {
        this.vortexGather(projectile);
      }
      if (projectile.life <= 0) {
        projectile.dead = true;
      }
      if (projectile.vortex > 0 && !projectile.ghost) {
        this.vortexCarry(projectile);
      } else {
        if (projectile.carried.length) {
          this.dragCarried(projectile);
        }
      }
    }
    if (this.projectiles.some((projectile) => projectile.dead)) {
      for (const projectile of this.projectiles) {
        if (projectile.dead) {
          projectile.view.destroy({ children: true });
          if ((s = projectile.model) != null) {
            s.dispose();
          }
          if (projectile.trail) {
            projectile.trail.until = this.time + G8;
          }
        }
      }
      this.projectiles = this.projectiles.filter((projectile) => !projectile.dead);
    }
  }
  dragCarried(e) {
    const t = vecLength(e.vx, e.vy) || 1,
      s = e.vx / t,
      n = e.vy / t,
      o = e.x + s * e.radius * 0.6,
      i = e.y + 30 + n * e.radius * 0.6;
    e.carried = e.carried.filter((c) => !c.e.dead);
    const len = e.carried.length;
    if (
      (e.carried.forEach((c, u) => {
        const h = (u - (len - 1) / 2) * 34,
          m = 10 - (u % 2) * 22;
        c.ox += (-n * h + s * m - c.ox) * 0.2;
        c.oy += (s * h + n * m - c.oy) * 0.2;
        c.e.x = o + c.ox;
        c.e.y = i + c.oy;
        c.e.kx = 0;
        c.e.ky = 0;
        c.e.stunUntil = Math.max(c.e.stunUntil, this.time + 0.15);
      }),
      !e.dead || !len)
    )
      return;
    const l = e.damage * (K8 + e.drag * len);
    groundRing(this, { x: o, y: i }, 60 + 8 * Math.min(len, 8), 16765530, 360);
    this.addFx(Mi(uX(this, o, i, len), 0));
    this.shake(0.16, 3 + Math.min(len, 6));
    audio.play("ef_shieldpress", 0.5, 2);
    for (const c of e.carried)
      this.damageEnemy(c.e, l, {
        ...e.hitOpts,
        knock: 90,
        fromX: o,
        fromY: i,
        part: "Aplastamiento (talento)",
        hitFx: undefined,
        sound: undefined,
      });
    e.carried = [];
  }
  vortexGather(e) {
    const t = e.x,
      s = e.y + 30,
      n = nQ * this.stats.areaMult;
    for (const o of this.enemiesInRadius(t, s, n)) {
      if (!(o.dead || o.def.boss || o.def.t3 || e.carried.some((i) => i.e === o))) {
        e.carried.push({ e: o, ox: o.x - t, oy: o.y - s });
      }
    }
    if (e.travel >= sQ) {
      e.dead = true;
    }
  }
  vortexCarry(e) {
    const t = e.x,
      s = e.y + 30;
    e.carried = e.carried.filter((u) => !u.e.dead);
    const len = e.carried.length,
      o = this.time * 7;
    if (
      (e.carried.forEach((u, h) => {
        const m = o + (h / Math.max(1, len)) * Math.PI * 2,
          f = 18 + Math.min(40, len * 4);
        u.ox += (detCos(m) * f - u.ox) * 0.18;
        u.oy += (detSin(m) * f * 0.7 - u.oy) * 0.18;
        u.e.x = t + u.ox;
        u.e.y = s + u.oy;
        u.e.kx = 0;
        u.e.ky = 0;
        u.e.stunUntil = Math.max(u.e.stunUntil, this.time + 0.15);
      }),
      !e.dead)
    )
      return;
    const i = rQ * this.stats.areaMult;
    bQ(this, t, s, rQ);
    this.shake(0.2, 5);
    audio.play("ef_magnumbreak", 0.45, 2);
    const r = e.damage * e.vortex,
      l = {
        ...e.hitOpts,
        src: "arrow_repel",
        part: "Vórtice",
        knock: 150,
        fromX: t,
        fromY: s,
        hitFx: undefined,
        sound: undefined,
      };
    let c = 0;
    for (const u of this.enemiesInRadius(t, s, i)) if ((this.damageEnemy(u, r, l), ++c >= w7)) break;
    e.carried = [];
  }
  growHolyTrail(e, t) {
    const s = e.x,
      n = e.y + 30;
    if (!e.trail) {
      const o = new EH(this, s - e.vx * t, n - e.vy * t, e.radius, detAtan2(e.vy, e.vx));
      e.trail = { trail: o, dps: e.damage * e.holy, src: e.hitOpts.src, until: 1 / 0, acc: 0 };
      this.holyTrails.push(e.trail);
    }
    e.trail.trail.extend(s, n);
  }
  updateHolyTrails(e) {
    for (const holyTrail of this.holyTrails) {
      const s = holyTrail.until - this.time;
      if ((holyTrail.trail.update(e, Math.min(1, s / 0.6)), (holyTrail.acc += e), holyTrail.acc < o0))
        continue;
      holyTrail.acc -= o0;
      const trail = holyTrail.trail,
        o = (trail.x0 + trail.x1) / 2,
        i = (trail.y0 + trail.y1) / 2;
      for (const r of this.enemiesInRadius(o, i, trail.length / 2 + trail.halfW + 20)) {
        if (!(trail.distance(r.x, r.y) > trail.halfW + 8)) {
          this.damageEnemy(r, holyTrail.dps * o0, {
            src: holyTrail.src,
            part: "Rastro sagrado (Deity)",
            knock: 0,
            numColor: U8,
          });
        }
      }
    }
    if (this.holyTrails.some((holyTrail) => holyTrail.until <= this.time)) {
      for (const holyTrail of this.holyTrails) {
        if (holyTrail.until <= this.time) {
          holyTrail.trail.dispose();
        }
      }
      this.holyTrails = this.holyTrails.filter((holyTrail) => holyTrail.until > this.time);
    }
  }
  dropGem(e, t, s) {
    if (this.pickups.length > J8) {
      let o = null,
        i = null,
        r = iM * iM,
        l = -1;
      for (const pickup of this.pickups) {
        if (
          pickup.dead ||
          (pickup.kind !== "gem_blue" && pickup.kind !== "gem_yellow" && pickup.kind !== "gem_red")
        )
          continue;
        const u = (pickup.x - e) * (pickup.x - e) + (pickup.y - t) * (pickup.y - t);
        if (u < r) {
          r = u;
          o = pickup;
        }
        const h =
          (pickup.x - this.player.x) * (pickup.x - this.player.x) +
          (pickup.y - this.player.y) * (pickup.y - this.player.y);
        if (h > l) {
          l = h;
          i = pickup;
        }
      }
      if (o) {
        o.value += s;
        return;
      }
      if (i) {
        s += i.value;
        i.dead = true;
      }
    }
    const n = s <= 2 ? "gem_blue" : s <= 10 ? "gem_yellow" : "gem_red";
    this.dropPickup(n, e, t, s);
  }
  seasonBall(e) {
    if (!this.script.season) return;
    const t = BOSS_BALL[e.def.id];
    if (t !== undefined) {
      if (
        !(
          e.def.group &&
          this.bosses.some((boss) => boss !== e && !boss.dead && boss.def.group === e.def.group)
        )
      ) {
        this.dropPickup("ball", e.x, e.y + 10, t);
      }
    }
  }
  dropPickup(e, t, s, n, o = 0, i = -1, r = "", l = false) {
    if (!l && this.walk && !this.walk.reachable(t, s)) {
      const m = this.walk.nearestReachable(t, s);
      if (m) {
        [t, s] = m;
      }
    }
    let c, u;
    if (
      (e === "loot"
        ? ((c = assets.itemTextures.get(o) ?? this.gemTextures.chest), (u = QUALITIES[Math.max(0, i)].color))
        : e === "card"
          ? ((c = assets.iconTextures.get("card")), (u = QUALITIES[Math.max(0, i)].color))
          : e === "egg"
            ? ((c = assets.itemTextures.get(o) ?? this.gemTextures.chest),
              (u = QUALITIES[Math.max(0, i)].color))
            : e === "drop"
              ? ((c =
                  n === 1
                    ? assets.iconTextures.get("card")
                    : n === 2
                      ? (assets.iconTextures.get(_s.g.icon) ?? this.gemTextures.chest)
                      : (assets.itemTextures.get(o) ?? this.gemTextures.chest)),
                (u = QUALITIES[Math.max(0, i)].color))
              : e === "ball"
                ? ((c = assets.itemTextures.get(Fc[n]) ?? this.gemTextures.chest), (u = HS[n]))
                : e === "mystery"
                  ? ((c = B4()), (u = QUALITIES[zU].color))
                  : ((c = this.gemTextures[e]),
                    e === "chest" && (u = 16762940),
                    e === "magnet" && (u = 10475775)),
      e === "zeny")
    ) {
      const m = n * L7 * this.stats.zenyMult;
      if (((n = this.coop ? Math.floor(m + nextRandom()) : Math.max(1, Math.round(m))), !n)) return;
    }
    const h = new hJ(e, t, s, n, c, u);
    h.ref = o;
    h.src = r;
    if ((e === "loot" || e === "card" || e === "egg" || e === "drop") && i >= 0) {
      h.quality = i;
      h.beam = this.world3d.addBeam(t, s, QUALITIES[i].color);
      if (i >= zU) {
        audio.play("ef_angelus", 0.35, 2);
      }
    }
    if (e === "zeny") {
      h.sprite.scale.set(1.4);
    }
    if (e === "chest") {
      h.sprite.scale.set(1.6);
    }
    if (e === "magnet") {
      h.sprite.scale.set(1.5);
    }
    if (e === "ball") {
      h.sprite.scale.set(1.6);
      h.beam = this.world3d.addBeam(t, s, HS[n]);
      audio.play("ef_angelus", 0.35, 2);
    }
    if (e === "mystery") {
      h.quality = i;
      h.fadeAt = this.time + P7_2;
      h.beam = this.world3d.addBeam(t, s, QUALITIES[zU].color);
      h.sprite.scale.set(0.75);
      audio.play("ef_angelus", 0.35, 2);
    }
    this.pickups.push(h);
    this.entityLayer.addChild(h.view);
    h.view.zIndex = s - 1e3;
  }
  vacuum(e = true) {
    let t = 0;
    for (const pickup of this.pickups)
      if (!(pickup.dead || pickup.kind === "meat" || pickup.kind === "magnet")) {
        if (pickup.kind === "chest") {
          if (!e) continue;
          pickup.vacuum = true;
          t++;
          continue;
        }
        pickup.magnet = true;
        pickup.vacuum = true;
        t++;
      }
    audio.play("ef_blessing", 0.5);
    if (t) {
      this.events.onLoot(translate("¡Imán! Todo el botín vuela hacia ti"));
    }
  }
  chestToPlayer(e, t, s, n, o) {
    if (n < 900) {
      e.vacuum = false;
      return;
    }
    const i = Math.sqrt(n),
      r = Math.min(i - 24, 1100 * o);
    e.x += (t / i) * r;
    e.y += (s / i) * r;
    e.view.zIndex = e.y - 1e3;
  }
  updatePickups(e) {
    var o;
    const player = this.player,
      s = detPow(this.stats.pickupRadius + this.buffValue("pickup"), 2);
    if (((this.chestMsgCd -= e), (o = this.coop) != null && o.replica)) return this.replicaPickups(e, s);
    const n = this.state === "playing" && !player.dead && this.zeny >= this.chestCost();
    for (const pickup of this.pickups) {
      if (pickup.dead) continue;
      if (pickup.kind === "mystery") {
        this.fadeMystery(pickup, e);
        continue;
      }
      const r = player.x - pickup.x,
        l = player.y - 20 - pickup.y,
        c = r * r + l * l;
      if (pickup.kind === "drop") {
        this.updateDrop(pickup, r, l, c, s, e);
        continue;
      }
      if (pickup.kind === "chest") {
        if (!pickup.vacuum && n && c < s) {
          pickup.vacuum = true;
        }
        if (pickup.vacuum) {
          this.chestToPlayer(pickup, r, l, c, e);
        }
        if (c < 1156 && this.state === "playing") {
          this.tryOpenChest(pickup);
        }
        pickup.update(e);
        continue;
      }
      if ((!pickup.magnet && c < s && (pickup.magnet = true), pickup.magnet)) {
        const u = Math.sqrt(c) || 1,
          h = pickup.vacuum ? 1100 : 420,
          m = Math.min(u, h * e);
        pickup.x += (r / u) * m;
        pickup.y += (l / u) * m;
        if (u - m < 18) {
          pickup.dead = true;
          if (this.coop && (pickup.kind === "loot" || pickup.kind === "card" || pickup.kind === "egg")) {
            this.coop.lootRoll(pickup.kind, pickup.ref, pickup.quality, pickup.src);
          } else {
            this.collect(pickup);
          }
        }
      }
      pickup.update(e);
      if (pickup.beam) {
        this.world3d.setBeam(pickup.beam, pickup.x, pickup.y);
      }
    }
    if (this.pickups.some((pickup) => pickup.dead)) {
      for (const pickup of this.pickups) {
        if (pickup.dead) {
          if (pickup.beam) {
            this.world3d.removeBeam(pickup.beam);
          }
          pickup.view.destroy();
        }
      }
      this.pickups = this.pickups.filter((pickup) => !pickup.dead);
    }
  }
  collect(e, t, s = false) {
    switch (e.kind) {
      case "meat":
        this.healPlayer(e.value * this.stats.potionMult);
        audio.play("heal", 0.4);
        break;
      case "magnet":
        this.vacuum();
        break;
      case "zeny":
        this.zeny += e.value;
        audio.play("ef_coin", 0.25, 2);
        break;
      case "ball":
        if (s) break;
        if (!session && isDevMode()) {
          __roBall(e.value);
        }
        audio.play("bs_refinesuccess", 0.5);
        this.events.onAnnounce(
          translate("¡{ball}! Entra en tu cuenta al acabar la partida", {
            ball: translate(Xs[e.value] ?? Xs[0]),
          }),
        );
        break;
      case "loot":
        {
          const n = Math.max(0, e.quality),
            o = this.itemLevel(),
            i = this.itemTier(),
            serverLoot = this.serverLoot,
            l = serverLoot ? [] : rollAffixes(n, i, e.ref, this.classDef.id);
          if (
            ($X(e.ref) ||
              this.runLoot.push({
                id: e.ref,
                quality: n,
                affixes: l,
                ilvl: o,
                tier: i,
                ...(e.src ? { src: e.src } : {}),
                ...(serverLoot ? { unid: true } : {}),
              }),
            s || n < QUALITIES.length - 1) // só Relic mostra o aviso na tela; o resto vai direto pro saque
          )
            break;
          audio.play("bs_refinesuccess", 0.5);
          this.state = "reveal";
          this.events.onDrop({
            kind: "gear",
            id: e.ref,
            quality: n,
            affixes: l,
            tier: i,
            ...(serverLoot ? { unid: true } : {}),
            ...t,
          });
        }
        break;
      case "card":
        if ((this.runCards.push(e.ref), s)) break;
        audio.play("bs_refinesuccess", 0.5);
        this.state = "reveal";
        this.events.onDrop({
          kind: "card",
          id: e.ref,
          quality: Math.max(0, e.quality),
          affixes: [],
          ...t,
        });
        break;
      case "egg":
        if ((this.runEggs.push(e.ref), s)) break;
        audio.play("bs_refinesuccess", 0.5);
        this.state = "reveal";
        this.events.onDrop({ kind: "egg", id: e.ref, quality: Math.max(0, e.quality), affixes: [], ...t });
        break;
      default:
        this.gainExp(e.value);
    }
  }
  replicaPickups(e, t) {
    const player = this.player,
      n = this.state === "playing" && !player.dead && this.zeny >= this.chestCost();
    for (const pickup of this.pickups) {
      if (pickup.dead) continue;
      if (pickup.kind === "mystery") {
        this.fadeMystery(pickup, e);
        continue;
      }
      const i = player.x - pickup.x,
        r = player.y - 20 - pickup.y,
        l = i * i + r * r;
      if (pickup.kind === "drop") {
        this.updateDrop(pickup, i, r, l, t, e);
        continue;
      }
      if (pickup.kind === "ball") {
        if ((!pickup.magnet && l < t && !player.dead && (pickup.magnet = true), pickup.magnet)) {
          const c = Math.sqrt(l) || 1,
            u = Math.min(c, 420 * e);
          pickup.x += (i / c) * u;
          pickup.y += (r / c) * u;
          if (c - u < 18) {
            pickup.dead = true;
            this.collect(pickup);
          }
        }
        pickup.update(e);
        if (pickup.beam) {
          this.world3d.setBeam(pickup.beam, pickup.x, pickup.y);
        }
        continue;
      }
      if (pickup.kind === "chest") {
        if (
          (!pickup.vacuum && !pickup.magnet && n && l < t && (pickup.vacuum = true),
          pickup.vacuum && this.chestToPlayer(pickup, i, r, l, e),
          l < 1156 && this.state === "playing" && !player.dead)
        ) {
          const c = this.chestCost();
          if (this.zeny < c) {
            if (this.chestMsgCd <= 0) {
              this.events.onLoot(
                translate("Necesitas {have}/{cost} zeny para abrir el cofre", { have: this.zeny, cost: c }),
              );
              this.chestMsgCd = 2.5;
            }
          } else {
            if (!pickup.magnet || this.time >= pickup.retryAt) {
              pickup.magnet = true;
              pickup.retryAt = this.time + h7_2;
              this.coop.take(pickup);
            }
          }
        }
      } else if (
        l < t &&
        !pickup.magnet &&
        !player.dead &&
        ((pickup.magnet = true), this.coop.take(pickup), pickup.kind === "magnet")
      )
        for (const pickup2 of this.pickups) {
          if (pickup2.kind === "chest" && !pickup2.dead) {
            pickup2.vacuum = true;
          }
        }
      if (pickup.magnet && pickup.kind !== "chest") {
        const c = Math.sqrt(l) || 1,
          u = Math.min(c, 420 * e);
        pickup.x += (i / c) * u;
        pickup.y += (r / c) * u;
        if (c - u < 18) {
          pickup.view.visible = false;
        }
      }
      pickup.update(e);
      if (pickup.beam) {
        this.world3d.setBeam(pickup.beam, pickup.x, pickup.y);
      }
    }
    this.sweepPickups();
  }
  sweepPickups() {
    if (this.pickups.some((pickup) => pickup.dead)) {
      for (const pickup of this.pickups) {
        if (pickup.dead) {
          if (pickup.beam) {
            this.world3d.removeBeam(pickup.beam);
          }
          pickup.view.destroy();
        }
      }
      this.pickups = this.pickups.filter((pickup) => !pickup.dead);
    }
  }
  netPickup(e, t, s, n, o, i, r) {
    if (this.pickups.some((pickup) => pickup.nid === e) || this.dropTaken.has(e)) return;
    this.dropPickup(t, s, n, o, i, r, "", true);
    const l = this.pickups[this.pickups.length - 1];
    l.nid = e;
    l.value = o;
  }
  netPickupGone(e) {
    const pickup = this.pickups.find((pickup2) => pickup2.nid === e);
    if (pickup) {
      pickup.dead = true;
    }
  }
  netTake(e, t) {
    var s;
    if (!e.dead) {
      if (e.kind === "chest") {
        if (this.state !== "playing" || this.zeny < this.chestCost()) return;
        this.tryOpenChest(e);
        return;
      }
      e.dead = true;
      if (e.kind === "magnet") {
        this.vacuum(false);
      } else {
        if (e.kind === "meat") {
          t(e.kind, e.value, e.ref, e.quality);
        } else {
          if (e.kind === "loot" || e.kind === "card" || e.kind === "egg") {
            if ((s = this.coop) != null) {
              s.lootRoll(e.kind, e.ref, e.quality, e.src);
            }
          } else {
            this.collect(e);
          }
        }
      }
    }
  }
  netBank(e, t, s, n = "") {
    if (!(this.isStory && (e === "loot" || e === "card" || e === "egg"))) {
      this.collect({ kind: e, value: 0, ref: t, quality: s, src: n }, undefined, true);
    }
  }
  netGot(e, t, s, n, o, i = "") {
    if (this.isStory && (e === "loot" || e === "card" || e === "egg")) return;
    const r = { kind: e, value: t, ref: s, quality: n, src: i };
    this.collect(r, o);
  }
  get bossesOut() {
    return this.nextBoss;
  }
  netEcon(e, t, s, n, o, i, r) {
    if (typeof i == "number" && i > this.mobLoot) {
      this.mobLoot = i;
    }
    if (typeof r == "number" && r > this.nextBoss) {
      this.nextBoss = Math.min(r, this.script.bosses.length);
    }
    const l = e - this.level;
    this.level = e;
    this.exp = t;
    this.expNext = s;
    this.zeny = n;
    this.chestsOpened = o;
    if (l > 0) {
      this.pendingLevelUps += l;
      this.leveledUp(l);
    } else {
      if (l < 0 && this.pendingLevelUps > 0) {
        this.pendingLevelUps = Math.max(0, this.pendingLevelUps + l);
      }
    }
  }
  dropHostedWorld() {
    for (const enemy of this.enemies) {
      if (!enemy.dead && !enemy.removed) {
        this.vanishEnemy(enemy);
      }
    }
    for (const pickup of this.pickups) pickup.dead = true;
  }
  openPartyChest(e) {
    if (this.banking) {
      this.bankedChests.push(e);
      audio.play("ef_coin", 0.5);
      return;
    }
    if (this.state === "levelup" || this.state === "reveal" || this.state === "paused") {
      this.partyChests.push(e);
      return;
    }
    const t = this.rollChest();
    if (!(!t.length || this.player.dead)) {
      audio.play("ef_coin", 0.5);
      this.state = "levelup";
      this.events.onChest(t, e);
    }
  }
  itemLevel() {
    return Ch(this.stageId);
  }
  itemTier() {
    return xn(this.stageId);
  }
  gainExp(e) {
    this.exp += e * (this.coop ? this.coop.expMult(this.stats.expMult) : this.stats.expMult);
    let t = 0;
    for (; this.exp >= this.expNext; ) {
      this.exp -= this.expNext;
      this.level++;
      this.expNext = MX(this.level);
      this.pendingLevelUps++;
      t++;
    }
    if (t) {
      this.leveledUp(t);
    }
  }
  leveledUp(e) {
    if (
      (this.recomputeStats(),
      audio.play("levelup", 0.6),
      this.player.dead || this.healPlayer(this.stats.maxHp * this.stats.levelUpHeal * e),
      this.angelWings(),
      !this.banking)
    ) {
      if (this.coop) return this.openLevelUp();
      if (!this.levelUpQueued) {
        this.levelUpQueued = true;
        this.schedule(u7, () => {
          this.levelUpQueued = false;
          if (!(this.player.dead || this.pendingLevelUps <= 0)) {
            this.state = "levelup";
            this.events.onLevelUp(this.rollChoices());
          }
        });
      }
    }
  }
  openLevelUp() {
    if (
      !(this.player.dead || this.pendingLevelUps <= 0 || this.state === "levelup" || this.state === "over")
    ) {
      this.state = "levelup";
      this.events.onLevelUp(this.rollChoices());
    }
  }
  hurtPlayer(e, t, s = false) {
    var h, m, f;
    if (
      this.player.dead ||
      this.god ||
      this.state === "cutscene" ||
      this.buffValue("immune") > 0 ||
      this.pickShieldUntil > this.time
    )
      return;
    if (t && t.weakUntil > this.time) {
      e *= 1 - t.weak;
    }
    if (this.endless) {
      e *= this.endless.hurtMult;
    }
    const player = this.player,
      o = this.buffValue("flee"),
      i = o > 0 ? 1 - (1 - this.stats.flee) * (1 - o) : this.stats.flee;
    if (!s && nextRandom() < i) {
      this.addFx(Mi(fxSprite("fx_miss", player.x, player.y - 95, { add: false, ms: 600 }), 95));
      const dodgeDmg = this.stats.ext.dodgeDmg;
      if (dodgeDmg) {
        this.addBuff("dodgeDmg", dodgeDmg, QJ, "g_trickery");
      }
      return;
    }
    if ((h = this.yggdrasil) != null && h.circle.contains(player.x, player.y)) {
      e *= 1 - i7;
    }
    const r = () => {
      const g = this.buffValue("brace"),
        y = Math.min(
          Math.max(0.75, g),
          this.stats.damageReduction + this.buffValue("reduction") + this.buffValue("soulWard") + g,
        );
      return s
        ? Math.round(e)
        : Math.max(
            1,
            Math.round((e - this.stats.armor - this.buffValue("armor")) * (1 - y) * (1 - xJ(this.stats.def))),
          );
    };
    let l = r();
    for (const g of hooks.hurt) l = g(this, l, t);
    if (l <= 0) return;
    if (this.hp - l < this.stats.maxHp * o7_2 && this.weapons.some((weapon) => weapon.onLowHp(this))) {
      l = r();
    }
    if (t && !t.dead && this.buffValue("brace") > 0 && this.runItems.deityLevel("enlarge_weight")) {
      this.applyStatus(t, { knock: 320, fromX: player.x, fromY: player.y });
      this.addFx(Mi(NJ(t.x, t.y), 40));
      groundRing(this, t, 34, 16765802, 260);
    }
    const bastion = this.bastion;
    if (bastion && bastion.hp > 0) {
      const g = Math.min(l, bastion.hp);
      if (
        ((bastion.hp -= g),
        (bastion.absorbed += g),
        (l -= g),
        bastion.dome.hit(),
        this.addNumber(g, player.x - 12, player.y, 100, JS, 1.2),
        l <= 0)
      )
        return;
    }
    if (
      ((this.hp -= l),
      (m = this.petTalk) == null || m.hurt(this.hp + l, this.hp, this.stats.maxHp),
      (player.hurtFlash = 150),
      this.addNumber(l, player.x, player.y, 90, 16732240, 1.4),
      t)
    )
      for (const weapon of this.weapons) weapon.onPlayerHit(this, t);
    const u = this.buffs.get("reduction");
    if (
      t &&
      !t.dead &&
      this.stats.endureReflect > 0 &&
      (u == null ? undefined : u.skill) === "endure" &&
      u.until > this.time
    ) {
      const g = Math.max(1, Math.round(e * this.stats.endureReflect));
      this.logDamage("endure", "Reflejo (talento)", g, t.hp);
      t.hp -= g;
      this.addNumber(g, t.x, t.y, 50 * (t.def.scale ?? 1), 16756832, 1.4);
      if (t.hp <= 0) {
        this.killEnemy(t);
      }
    }
    if (this.hp <= 0 && this.revivesUsed < this.stats.revives) {
      this.revivesUsed++;
      this.hp = this.stats.maxHp;
      this.addFx(fxSprite("fx_angel", player.x, player.y, { ms: 1200 }));
      audio.play("ef_angelus", 0.6);
      this.events.onAnnounce(translate("¡Revives!"));
      for (const g of this.enemiesInRadius(player.x, player.y, 200))
        this.applyStatus(g, { knock: 400, fromX: player.x, fromY: player.y });
      return;
    }
    if (this.hp <= 0) {
      this.hp = 0;
      this.player.die();
      if ((f = this.petTalk) != null) {
        f.death();
      }
      this.deathTimer = 1.4;
      audio.play("player_clothes", 0.6);
      const g = effectAt("str_devil", player.x, player.y);
      if (g) {
        this.addFx(g);
      }
    }
  }
  revivePlayer(e) {
    const player = this.player;
    if (player.dead) {
      player.revive();
      this.hp = Math.max(1, Math.round(this.stats.maxHp * e));
      this.addFx(fxSprite("fx_angel", player.x, player.y, { ms: 1200 }));
      audio.play("ef_angelus", 0.6);
      this.events.onAnnounce(translate("¡Te han levantado!"));
    }
  }
  healPlayer(e) {
    const t = this.hp;
    this.hp = Math.min(this.stats.maxHp, this.hp + e);
    const s = Math.round(this.hp - t);
    if (s > 0) {
      this.addNumber(s, this.player.x, this.player.y, 100, pM, 1.8);
    }
  }
  bleedHeal(e) {
    if (this.time >= this.bleedHealReset) {
      this.bleedHealReset = this.time + 1;
      this.bleedHealLeft = this.stats.maxHp * v7;
    }
    const t = Math.min(this.bleedHealLeft, e);
    this.bleedHealLeft -= t;
    this.trickleHeal(t);
  }
  stealLife(e) {
    if (this.time >= this.lifestealReset) {
      this.lifestealReset = this.time + 1;
      this.lifestealLeft = this.stats.maxHp * b7;
    }
    const t = Math.min(this.lifestealLeft, e);
    this.lifestealLeft -= t;
    this.trickleHeal(t);
  }
  lowHp() {
    return this.stats.berserk > 0 || this.hp < this.stats.maxHp * 0.4;
  }
  trickleHeal(e) {
    const t = this.hp;
    this.hp = Math.min(this.stats.maxHp, this.hp + e);
    this.healShown += this.hp - t;
  }
  flushHeal(e) {
    if ((this.healFlush -= e) > 0) return;
    this.healFlush = fM;
    const t = Math.floor(this.healShown);
    if (!(t < 1)) {
      this.healShown -= t;
      this.addNumber(t, this.player.x, this.player.y, 100, pM, 1.5);
    }
  }
  enemiesInRadius(e, t, s) {
    const n = [],
      o = Math.floor((e - s - 40) / Dn),
      i = Math.floor((e + s + 40) / Dn),
      r = Math.floor((t - s - 40) / Dn),
      l = Math.floor((t + s + 40) / Dn);
    for (let c = o; c <= i; c++)
      for (let u = r; u <= l; u++) {
        const h = this.grid.get(c0(c, u));
        if (h)
          for (const m of h) {
            if (m.dead || m.hiddenUntil > this.time) continue;
            const f = s + m.def.radius * 0.6;
            if ((m.x - e) * (m.x - e) + (m.y - t) * (m.y - t) < f * f) {
              n.push(m);
            }
          }
      }
    return n;
  }
  enemiesOnSegment(e, t, s, n, o) {
    const i = s - e,
      r = n - t,
      l = i * i + r * r;
    if (l < 1) return this.enemiesInRadius(s, n, o);
    const c = [],
      u = Math.floor((Math.min(e, s) - o - 40) / Dn),
      h = Math.floor((Math.max(e, s) + o + 40) / Dn),
      m = Math.floor((Math.min(t, n) - o - 40) / Dn),
      f = Math.floor((Math.max(t, n) + o + 40) / Dn);
    for (let g = u; g <= h; g++)
      for (let y = m; y <= f; y++) {
        const p = this.grid.get(c0(g, y));
        if (p)
          for (const b of p) {
            if (b.dead || b.hiddenUntil > this.time) continue;
            let v = ((b.x - e) * i + (b.y - t) * r) / l;
            v = v < 0 ? 0 : v > 1 ? 1 : v;
            const x = b.x - (e + i * v),
              k = b.y - (t + r * v),
              M = o + b.def.radius * 0.6;
            if (x * x + k * k < M * M) {
              c.push(b);
            }
          }
      }
    return c;
  }
  enemiesInSector(e, t, s, n, o) {
    return this.enemiesInRadius(e, t, n).filter((i) => {
      const r = detAtan2(i.y - t, i.x - e);
      let l = Math.abs(r - s);
      if (l > Math.PI) {
        l = Math.PI * 2 - l;
      }
      return l <= o || vecLength(i.x - e, i.y - t) < i.def.radius + 10;
    });
  }
  claim(e, t, s = 0) {
    var o;
    if (
      ((this.claims = this.claims.filter((claim) => claim.until > this.time && claim.w !== e)),
      !t || t.kind === "self")
    )
      return;
    const n = this.time + Math.max(j7, s);
    if (t.kind === "ground") this.claims.push({ w: e, until: n, x: t.x, y: t.y, r: t.r });
    else
      for (const i of (o = t.all) != null && o.length ? t.all : [t.e])
        this.claims.push({ w: e, until: n, e: i, x: 0, y: 0, r: 0 });
  }
  claimed(e) {
    return !this.aimer || e.def.boss
      ? false
      : e.incoming > 0 && e.incoming >= e.hp
        ? true
        : this.claims.some(
            (claim) =>
              claim.w !== this.aimer &&
              claim.until > this.time &&
              (claim.e ? claim.e === e : vecLength(e.x - claim.x, e.y - claim.y) < claim.r),
          );
  }
  unclaimedFirst(e) {
    if (!this.aimer || !this.claims.length) return e;
    const t = e.filter((s) => this.claimed(s));
    return t.length ? [...e.filter((s) => !t.includes(s)), ...t] : e;
  }
  nearestEnemy(e) {
    return this.nearestEnemies(1, e)[0] ?? null;
  }
  nearestEnemies(e, t) {
    const player = this.player,
      n = t * t,
      o = [];
    for (const enemy of this.enemies) {
      if (enemy.dead || enemy.hiddenUntil > this.time) continue;
      const r = (enemy.x - player.x) * (enemy.x - player.x) + (enemy.y - player.y) * (enemy.y - player.y);
      if (r < n) {
        o.push([r, enemy]);
      }
    }
    o.sort((i, r) => i[0] - r[0]);
    return o.slice(0, e).map((i) => i[1]);
  }
  priorityEnemies(e, t) {
    const s = this.nearestEnemies(1 / 0, t),
      n = s.filter(Nn);
    return this.unclaimedFirst(n.length ? [...n, ...s.filter((o) => !Nn(o))] : s).slice(0, e);
  }
  priorityEnemiesOrVisible(e, t) {
    const s = this.priorityEnemies(e, t);
    if (s.length >= e) return s;
    const player = this.player,
      o = t * t,
      i = [];
    for (const enemy of this.enemies) {
      if (enemy.dead || enemy.hiddenUntil > this.time) continue;
      const h = (enemy.x - player.x) * (enemy.x - player.x) + (enemy.y - player.y) * (enemy.y - player.y);
      if (h >= o && this.inView(enemy.x, enemy.y)) {
        i.push([h, enemy]);
      }
    }
    if (!i.length) return s;
    i.sort((u, h) => u[0] - h[0]);
    const r = i.map((u) => u[1]),
      l = r.filter(Nn),
      c = this.unclaimedFirst(l.length ? [...l, ...r.filter((u) => !Nn(u))] : r);
    return s.concat(c.slice(0, e - s.length));
  }
  randomEnemiesOrVisible(e, t) {
    const s = this.nearestEnemies(1 / 0, t);
    for (let r = s.length - 1; r > 0; r--) {
      const l = Math.floor(nextRandom() * (r + 1)),
        c = s[r];
      s[r] = s[l];
      s[l] = c;
    }
    const n = s.filter(Nn),
      o = this.unclaimedFirst(n.length ? [...n, ...s.filter((r) => !Nn(r))] : s).slice(0, e);
    if (o.length >= e) return o;
    const i = this.priorityEnemiesOrVisible(e, t).filter((r) => !o.includes(r));
    return o.concat(i.slice(0, e - o.length));
  }
  nearestEnemyTo(e, t, s, n, o = false) {
    let i = null,
      r = s * s;
    for (const l of this.enemiesInRadius(e, t, s)) {
      if (l === n || l.dead || (o && l.incoming >= l.hp)) continue;
      const c = (l.x - e) * (l.x - e) + (l.y - t) * (l.y - t);
      if (c < r) {
        r = c;
        i = l;
      }
    }
    return i;
  }
  randomVisibleEnemies(e, t = false) {
    const s = this.enemies.filter(
      (enemy) => !enemy.dead && enemy.hiddenUntil <= this.time && this.inView(enemy.x, enemy.y),
    );
    for (let o = s.length - 1; o > 0; o--) {
      const i = Math.floor(nextRandom() * (o + 1));
      [s[o], s[i]] = [s[i], s[o]];
    }
    const n = t ? [...s.filter(Nn), ...s.filter((o) => !Nn(o))] : s;
    return this.unclaimedFirst(n).slice(0, e);
  }
  clusterTarget(e = false, t = 90) {
    var s;
    return ((s = this.clusterSpot(t, e)) == null ? undefined : s.e) ?? null;
  }
  clusterTargets(e, t) {
    const s = this.enemies.filter(
        (enemy) => !enemy.dead && enemy.hiddenUntil <= this.time && this.inView(enemy.x, enemy.y),
      ),
      n = (l) => (l.def.boss ? wM : l.elite ? vM : 1),
      player = this.player,
      i = s.map((l) => {
        let c = 0;
        for (const u of this.enemiesInRadius(l.x, l.y, t)) {
          if (!u.dead) {
            c += n(u);
          }
        }
        return { e: l, rank: c - vecLength(l.x - player.x, l.y - player.y) * 1e-4 };
      });
    if ((i.sort((l, c) => c.rank - l.rank), this.aimer && this.claims.length)) {
      const set = new Set(s.filter((c) => this.claimed(c)));
      if (set.size) {
        i.sort((c, u) => +set.has(c.e) - +set.has(u.e));
      }
    }
    const r = [];
    for (const l of i) {
      if (r.length < e && r.every((c) => vecLength(c.x - l.e.x, c.y - l.e.y) > t)) {
        r.push(l.e);
      }
    }
    for (const l of i) {
      if (r.length < e && !r.includes(l.e)) {
        r.push(l.e);
      }
    }
    return r;
  }
  clusterSpot(e, t = false) {
    const s = this.enemies.filter(
      (enemy) => !enemy.dead && enemy.hiddenUntil <= this.time && this.inView(enemy.x, enemy.y),
    );
    if (!s.length) return null;
    let n = s;
    if (s.length > bM) {
      const u = s.filter(Nn),
        h = s.filter((m) => !Nn(m));
      for (let m = h.length - 1; m > 0; m--) {
        const f = Math.floor(nextRandom() * (m + 1));
        [h[m], h[f]] = [h[f], h[m]];
      }
      n = [...u, ...h.slice(0, Math.max(0, bM - u.length))];
    }
    const o = (u) => (t ? (u.def.boss ? wM : u.elite ? vM : 1) : 1),
      player = this.player;
    let r = null,
      l = -1;
    const c = n.filter((u) => !this.claimed(u));
    if (c.length) {
      n = c;
    }
    for (const u of n) {
      let h = 0,
        m = 0,
        f = 0;
      for (const y of this.enemiesInRadius(u.x, u.y, e)) {
        const p = o(y);
        h += p;
        m += y.x * p;
        f += y.y * p;
      }
      if (h <= 0) continue;
      const g = h - vecLength(u.x - player.x, u.y - player.y) * 1e-4;
      if (g > l) {
        l = g;
        r = { x: m / h, y: f / h, e: u };
      }
    }
    return r;
  }
  leadPoint(e, t) {
    const player = this.player,
      n = e.stopped(this.time)
        ? 0
        : e.def.speed *
          e.speedMult *
          lO *
          this.difficulty.speed *
          (e.slowUntil > this.time ? 0.5 : 1) *
          (e.poisonUntil > this.time ? 1 - this.stats.poisonSlow : 1);
    let o = e.x,
      i = e.y;
    for (let r = 0; r < t && n > 0; r += 0.1) {
      const l = player.x - o,
        c = player.y - i,
        u = vecLength(l, c);
      if (u <= 40) break;
      let h = l / u,
        m = c / u;
      if (this.walk && u > 90 && !e.los) {
        const g = this.walk.flowDir(o, i);
        if (g) {
          [h, m] = g;
        }
      }
      const f = Math.min(n * Math.min(0.1, t - r), u - 40);
      o += h * f;
      i += m * f;
    }
    return { x: o, y: i };
  }
  strongestVisibleEnemies(e) {
    return this.enemies
      .filter((enemy) => !enemy.dead && enemy.hiddenUntil <= this.time && this.inView(enemy.x, enemy.y))
      .sort((t, s) => s.hp - t.hp)
      .slice(0, e);
  }
  enemyArrow(e, t, s, n, o, i = "fx_arrow") {
    if (!this.deterministic && this.fx.length >= 160) return;
    const r = detAtan2(s - e.y, t - e.x),
      l = detCos(r) * n,
      c = detSin(r) * n,
      u = i === "fx_arrow",
      sheetSprite = new SheetSprite(assets.sheet(i), u ? "a2" : "a0");
    sheetSprite.scale.set(u ? 0.9 : 1.3);
    const m = u ? Math.PI : Math.PI / 2,
      container = new Container();
    container.addChild(sheetSprite);
    let g = e.x,
      y = e.y,
      p = 0;
    const damage = e.damage,
      v = {
        view: container,
        upright: true,
        lift: mr,
        anchor: { x: g, y },
        update: (x) => {
          const k = x / 1e3;
          g += l * k;
          y += c * k;
          p += n * k;
          v.anchor = { x: g, y };
          const M = this.world3d.project(g, y),
            E = this.world3d.project(g + l * 0.05, y + c * 0.05);
          sheetSprite.rotation = detAtan2(E.y - M.y, E.x - M.x) + m;
          if (!u) {
            sheetSprite.update(x);
          }
          const player = this.player;
          return !player.dead && vecLength(player.x - g, player.y - y) < 26
            ? (this.hurtPlayer(damage, e), true)
            : p > o || (!!this.walk && !this.walk.walkable(g, y));
        },
      };
    this.addFx(v);
  }
  updateMapFires() {
    const player = this.player;
    for (const mapFire of this.mapFires) {
      const s = vecLength(mapFire.x - player.x, mapFire.y - player.y) < 1700;
      if (s && !mapFire.fx) {
        const n = GJ(0.5);
        if (!n) continue;
        n.anchor = { x: mapFire.x, y: mapFire.y };
        mapFire.fx = n;
        this.addFx(n);
      }
      if (mapFire.fx) {
        mapFire.fx.lift = mapFire.h / this.world3d.spriteLift(1);
      }
      if (!s && mapFire.fx) {
        mapFire.fx.off = true;
        mapFire.fx = null;
      }
    }
  }
  fxRoom(e = false) {
    const fxQuality = settings.fxQuality;
    return !(e && fxQuality === "low") && this.fx.length < Q8[fxQuality];
  }
  addFx(e, t = false) {
    this.fx.push(e);
    (t ? this.warnLayer : this.fxLayer).addChild(e.view);
  }
  critFx(e) {
    if (this.critFxCount >= Z8_2[settings.fxQuality]) return;
    const t = f6("fx_crit", e.x, e.y, 0.9 * (e.def.scale ?? 1));
    if (!t) return;
    this.critFxCount++;
    const s = t.update.bind(t);
    t.update = (n) => {
      const o = s(n);
      if (o) {
        this.critFxCount--;
      }
      return o;
    };
    this.addFx(t);
    audio.play(random() < 0.5 ? "ef_hit2" : "ef_hit4", 0.5, 3);
  }
  addNumber(e, t, s, n, o, i = 1.6, r = false) {
    if (this.numbers.length >= e7_2[settings.fxQuality] || !settings.damageNumbers) return;
    const l = new pJ(e, t, s, n, o, i, r);
    this.numbers.push(l);
    this.numberLayer.addChild(l.view);
    return l;
  }
  comboEcho(e, t, s) {
    if (
      !(!t.num || t.num.dead || t.last <= 0) &&
      ((t.total += Math.max(1, Math.round(t.last * (0.9 + random() * 0.2)))),
      t.num.setValue(t.total, t.crit ? 16769126 : (s.numColor ?? 16777215), t.crit),
      s.sound && audio.play(s.sound, 0.3, 3),
      s.hitFx && this.fxRoom())
    ) {
      const n = s.hitFx(e.x, e.y);
      if (n) {
        this.addFx(n);
      }
    }
  }
  schedule(e, t) {
    this.scheduled.push({ t: e, fn: t });
  }
};
__publicField(Co, "STORY_ITEM_LEVEL", 5);
__publicField(Co, "STEP", 1 / 60);
let Is = Co;
function MM(a, e, t, s) {
  const n = e === "mvp" ? 84 : 66,
    o = e === "mvp" ? 9 : 8,
    i = 10,
    r = -n / 2 + i;
  a.roundRect(r - 3, -3, n + 6, o + 6, 5).fill({ color: 16777215, alpha: 0.95 });
  a.roundRect(r - 1, -1, n + 2, o + 2, 3).fill({ color: 1053468, alpha: 0.9 });
  if (s > 0) {
    a.roundRect(r, 0, n * s, o, 2).fill(t);
    a.rect(r + 1, 1, Math.max(0, n * s - 2), o * 0.35).fill({ color: 16777215, alpha: 0.4 });
  }
  const l = r - 3 - i + 2,
    c = o / 2;
  a.circle(l, c, i).fill(16777215);
  a.circle(l, c, i - 1.8).fill(t);
  a.circle(l, c - 1.2, 4.6).fill(16777215);
  a.roundRect(l - 3, c + 1.5, 6, 3.8, 1).fill(16777215);
  a.circle(l - 1.8, c - 1.2, 1.4).fill(t);
  a.circle(l + 1.8, c - 1.2, 1.4).fill(t);
  a.rect(l - 0.5, c + 2.6, 1, 2.7).fill(t);
}
function gr(a, e) {
  return (Math.floor(a / e) + 1) * e;
}
function vo(a, e, t) {
  return a < e ? e : a > t ? t : a;
}
const q7 = 420;
const _7_2 = 1e3;
function c0(a, e) {
  return (a + 32768) * 65536 + (e + 32768);
}

export { $1, Is };
