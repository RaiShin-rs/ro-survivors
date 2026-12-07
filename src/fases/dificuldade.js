import { Wn_2 as Wn } from "../i18n/traducao.js";

const Br = [
  {
    key: "bossUp",
    name: "Jefes más fuertes",
    desc: "Los jefes tienen más vida y daño, lanzan sus skills más seguido y tienen un ataque nuevo.",
  },
  {
    key: "revenge",
    name: "Venganza",
    desc: "Al morir, un monstruo puede curar y dar fuerza a los de su alrededor.",
  },
  {
    key: "totem",
    name: "Shamanistic Totem",
    desc: "Un tótem en algún punto del mapa da fuerza a todos los monstruos cada 10 s.",
  },
  {
    key: "caster",
    name: "Shamanistic Caster",
    desc: "Un chamán en algún punto del mapa te lanza skills sin parar.",
  },
];
for (const a of Br) Wn(a, ["name", "desc"]);
const wN = 0.2;
const Eu = (a, e) => Math.ceil(a * (1 + wN * e));
const Oi = 3;
function Cu(a) {
  return (
    (a.bossUp === 1 ? 1 : 0) + (a.revenge === 1 ? 1 : 0) + (a.totem === 1 ? 1 : 0) + (a.caster === 1 ? 1 : 0)
  );
}
function kN(a) {
  return (
    (a.bossUp === 1 ? 1 : 0) | (a.revenge === 1 ? 2 : 0) | (a.totem === 1 ? 4 : 0) | (a.caster === 1 ? 8 : 0)
  );
}
function xN(a) {
  return { ...a, bossUp: 0, revenge: 0, totem: 0, caster: 0 };
}
const hh = [1, 2, 3, 4, 8];
const _2 = 0.5;
const SN = 1e5;
const $c = { min: 1, max: 2 };
const MN = 2.5;
const Fi = [
  { key: "count", name: "Número de enemigos", min: 1, max: 3, soloMax: 3.5 },
  { key: "damage", name: "Daño de los enemigos", min: 1, max: 1.5, soloMax: 1.75 },
  { key: "hp", name: "Vida de los enemigos", min: 1, max: 2, soloMax: 2.5 },
  { key: "speed", name: "Velocidad de los enemigos", min: 1, max: 1.5, soloMax: 1.75 },
  { key: "events", name: "Número de eventos", min: 1, max: 2, soloMax: 2.5 },
];
const RT = (a, e) => (e ? a.soloMax : a.max);
for (const a of Fi) Wn(a, ["name"]);
const DEFAULT_TUNE = { count: 1, damage: 1, hp: 1, speed: 1, events: 1 };
const $N = { count: 2.5, damage: 1, hp: 1, speed: 1, events: 2 };
const BT = (a) => ({ ...a, ...$N, easy: a.easy === 1 ? 1 : 0 });
function Dr(a) {
  // A velocidade (pace) não divide mais o saque.
  return DT(a);
}
function DT(a) {
  const e = 1 / Fi.length;
  let t = 1;
  for (const s of Fi) {
    const n = a[s.key];
    t += (e * (Math.min(n, s.max) - s.min)) / (s.max - s.min);
    if (n > s.max) {
      t += (e * (MN - 2) * (Math.min(n, s.soloMax) - s.max)) / (s.soloMax - s.max);
    }
  }
  return t;
}
const NT = "ro-survivors.difficulty.v1";
function Nr() {
  try {
    const data = JSON.parse(localStorage.getItem(NT) ?? "null");
    return Sn({ ...DEFAULT_TUNE, ...(data ?? {}) }, true);
  } catch {
    return { ...DEFAULT_TUNE };
  }
}
function OT(a) {
  try {
    localStorage.setItem(NT, JSON.stringify(a));
  } catch {}
}
function Sn(a, e = false) {
  const t = { ...a };
  for (const s of Fi) {
    const n = Number(t[s.key]);
    t[s.key] = Number.isFinite(n) ? Math.min(RT(s, e), Math.max(s.min, n)) : s.min;
  }
  if (t.pick !== undefined) {
    const s = Number(t.pick);
    t.pick = Number.isFinite(s) ? Math.min($c.max, Math.max($c.min, s)) : $c.min;
  }
  if (t.bank !== undefined) {
    t.bank = t.bank === 1 ? 1 : 0;
  }
  if (t.easy !== undefined) {
    t.easy = t.easy === 1 ? 1 : 0;
  }
  if (t.horde !== undefined) {
    t.horde = t.horde === 1 ? 1 : 0;
  }
  if (t.pace !== undefined) {
    t.pace = e && hh.includes(Number(t.pace)) ? Number(t.pace) : 1;
  }
  for (const s of Br) {
    if (t[s.key] !== undefined) {
      t[s.key] = t[s.key] === 1 && t.easy !== 1 ? 1 : 0;
    }
  }
  return t;
}

export { $c, BT, Br, Cu, DEFAULT_TUNE, DT, Dr, Eu, Fi, Nr, OT, Oi, RT, SN, Sn, _2, hh, kN, xN };
