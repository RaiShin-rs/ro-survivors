import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Bc, F_, bi, vw, z_ } from "../pets/pets.js";
import { Ch, itemTier, xn } from "../fases/fases.js";
import { Mw, aC, ad, tC, td, wu } from "./filtro-de-nomes.js";
import { QC, forgetPresets, hB, isOnlineAccount, z4 } from "../_ordem/jogo.js";
import { VY } from "../config/preferencias.js";
import { ZY, translate } from "../i18n/traducao.js";
import {
  BASE_JOBS,
  SECOND_JOBS,
  Wd,
  gX,
  jobInfo,
  jobName,
  nO_2 as nO,
  promotionsFor,
} from "../dados/classes.js";
import { MONSTERS, vP } from "../dados/monstros.js";
import {
  DX,
  GX,
  HEADGEAR,
  NX,
  STAGE_SCRIPTS,
  accountStorage,
  inventoryRevision,
  isDevMode,
  isDevTools,
  namespacedKey,
  ownedCosmetics,
  zO_2 as zO,
} from "../dados/fases-e-save.js";
import { AP, EQUIP_SLOTS, ITEMS, WX } from "../dados/itens.js";
import { KO_2 as KO, KX } from "../dados/cartas.js";
import { cU_2 as cU, dU_2 as dU, nU, rU_2 as rU, yJ } from "../regras/status-do-jogador.js";
import { TU_2 as TU } from "../itens/qualidades.js";
import { YJ, rollAffixes } from "../itens/afixos.js";
import { MAX_BASE_LEVEL, TALENTS } from "../talentos/arvores.js";
import { $Q, DQ, FQ, GQ, HQ, KQ, NQ, OQ, UQ, VQ, WQ, XK, validateTalents } from "../talentos/regras.js";

function accountStats() {
  const a = loadCharacters().filter((s) => s.id !== "dev"),
    e = aC(),
    t = {
      kills: (e == null ? undefined : e.kills) ?? {},
      totalKills: (e == null ? undefined : e.totalKills) ?? a.reduce((s, n) => s + n.record.totalKills, 0),
      runs: (e == null ? undefined : e.runs) ?? a.reduce((s, n) => s + n.record.runs, 0),
      wins: (e == null ? undefined : e.wins) ?? a.reduce((s, n) => s + n.record.wins, 0),
      stages: (e == null ? undefined : e.stages) ?? [],
      promotions: (e == null ? undefined : e.promotions) ?? [],
      jobs: (e == null ? undefined : e.jobs) ?? [],
      maxLevel: (e == null ? undefined : e.maxLevel) ?? 0,
      maxJobLevel: (e == null ? undefined : e.maxJobLevel) ?? 0,
      perks: (e == null ? undefined : e.perks) ?? {},
      perksOff: (e == null ? undefined : e.perksOff) ?? [],
      seen: (e == null ? undefined : e.seen) ?? [],
      dyes: (e == null ? undefined : e.dyes) ?? [],
    };
  t.stages = wu(
    t.stages,
    a.flatMap((s) => s.stagesCleared ?? []),
  );
  t.promotions = wu(
    t.promotions,
    a.flatMap((s) => (s.promotion ? [s.promotion] : [])),
  );
  t.jobs = wu(
    t.jobs,
    a.filter((s) => s.record.runs > 0).map((s) => s.job),
  );
  t.maxLevel = Math.max(t.maxLevel, ...a.map((s) => s.level));
  t.maxJobLevel = Math.max(t.maxJobLevel, ...a.map((s) => s.jobLevel));
  for (const s of a) for (const n of s.mvpsDefeated ?? []) t.kills[n] = Math.max(t.kills[n] ?? 0, 1);
  if (!e) {
    ad(t);
  }
  return t;
}
function SI(a, e) {
  var s;
  if (a.id === "dev") return;
  const t = accountStats();
  for (const [key, value] of Object.entries(e.killsBy ?? {})) t.kills[key] = (t.kills[key] ?? 0) + value;
  for (const n of e.mvps ?? []) {
    if (!((s = e.killsBy) != null && s[n])) {
      t.kills[n] = (t.kills[n] ?? 0) + 1;
    }
  }
  t.totalKills += e.kills;
  t.runs++;
  if (e.win) {
    t.wins++;
  }
  if (!t.jobs.includes(a.job)) {
    t.jobs.push(a.job);
  }
  ad(t);
  oC(t);
}
function sC() {
  var a;
  return ((a = aC()) == null ? undefined : a.dyes) ?? [];
}
function MI(a) {
  const e = accountStats();
  e.dyes = wu(e.dyes ?? [], [a]);
  ad(e);
}
function $I() {
  try {
    accountStorage.removeItem(namespacedKey(Mw));
  } catch {}
}
const nC = [
  { id: "stages", name: "Stages" },
  { id: "jobs", name: "Jobs y niveles" },
  { id: "bosses", name: "Jefes" },
  { id: "hunt", name: "Caza" },
  { id: "pets", name: "Pets" },
  { id: "feats", name: "Hazañas" },
];
const Ga = [];
function defineAchievement(a, e, t, s, n, o, i, r) {
  Ga.push({ id: e, cat: a, name: t, desc: s, vars: r, points: n, goal: o, progress: i });
}
const Vi = (a) => {
  var e;
  return ((e = MONSTERS[a]) == null ? undefined : e.name) ?? a;
};
const al =
  (...a) =>
  (e) =>
    a.reduce((t, s) => t + (e.kills[s] ?? 0), 0);
const EI = (a) => (e) => a.filter((t) => (e.kills[t] ?? 0) > 0).length;
const CI = (a) => STAGE_SCRIPTS[a].bosses.slice(0, -1).map((boss) => boss.id);
for (const [a, e, t] of [
  ["prontera", "Campos de Prontera", 2],
  ["sewer", "Alcantarillas de Prontera", 2],
  ["sunken_story", "Historia del Barco hundido", 2],
  ["sunken", "Barco hundido", 3],
  ["byalan", "Isla de Byalan", 3],
  ["payon", "Bosque de Payon", 3],
  ["payon_cave", "Cueva de Payon", 4],
  ["prt_castle", "Castillo de Prontera", 3],
  ["geffen", "Campos de Geffen", 4],
  ["goblin_camp", "Campamento goblin", 4],
  ["goblin_throne", "Trono goblin", 5],
])
  defineAchievement(
    "stages",
    `clear_${a}`,
    "{s}",
    "Supera {s} por primera vez.",
    t,
    1,
    (s) => Number(s.stages.includes(a)),
    { s: e },
  );
for (const [a, e] of [
  ["prontera", "Campos de Prontera"],
  ["sewer", "Alcantarillas de Prontera"],
  ["byalan", "Isla de Byalan"],
  ["payon", "Bosque de Payon"],
  ["payon_cave", "Cueva de Payon"],
  ["geffen", "Campos de Geffen"],
  ["goblin_camp", "Campamento goblin"],
]) {
  const t = CI(a);
  defineAchievement(
    "stages",
    `minis_${a}`,
    "Cazajefes: {s}",
    "Vence a todos los mini-jefes de {s} ({list}).",
    2,
    t.length,
    EI(t),
    { s: e, list: t.map(Vi).join(", ") },
  );
}
const lx = BASE_JOBS.filter((baseJob) => baseJob.tier === "first").length;
defineAchievement(
  "jobs",
  "second_job",
  "Segundo job",
  "Sube a un 2nd job con algún personaje.",
  3,
  1,
  (a) => a.promotions.length,
);
defineAchievement(
  "jobs",
  "second_jobs_3",
  "Versátil",
  "Consigue {n} 2nd jobs distintos.",
  3,
  3,
  (a) => a.promotions.length,
  { n: 3 },
);
defineAchievement(
  "jobs",
  "second_jobs_6",
  "Polivalente",
  "Consigue {n} 2nd jobs distintos.",
  4,
  6,
  (a) => a.promotions.length,
  { n: 6 },
);
defineAchievement(
  "jobs",
  "second_jobs_all",
  "Maestro de oficios",
  "Consigue los {n} 2nd jobs.",
  6,
  SECOND_JOBS.length,
  (a) => a.promotions.length,
  { n: SECOND_JOBS.length },
);
defineAchievement(
  "jobs",
  "first_jobs_3",
  "Curioso",
  "Juega partidas con {n} 1st jobs distintos.",
  2,
  3,
  (a) => a.jobs.length,
  { n: 3 },
);
defineAchievement(
  "jobs",
  "first_jobs_all",
  "Aprendiz de todo",
  "Juega partidas con los {n} 1st jobs clásicos.",
  3,
  lx,
  (a) =>
    a.jobs.filter((job) => {
      var t;
      return ((t = nO.find((s) => s.id === job)) == null ? undefined : t.tier) === "first";
    }).length,
  { n: lx },
);
defineAchievement(
  "jobs",
  "job_50",
  "Job al máximo",
  "Llega a Job Lv {n} con algún personaje.",
  2,
  50,
  (a) => a.maxJobLevel,
  { n: 50 },
);
defineAchievement(
  "jobs",
  "base_30",
  "Aventurero",
  "Llega a Base Lv {n} con algún personaje.",
  1,
  30,
  (a) => a.maxLevel,
  { n: 30 },
);
defineAchievement(
  "jobs",
  "base_60",
  "Veterano",
  "Llega a Base Lv {n} con algún personaje.",
  2,
  60,
  (a) => a.maxLevel,
  { n: 60 },
);
defineAchievement(
  "jobs",
  "base_99",
  "Leyenda",
  "Llega a Base Lv {n} con algún personaje.",
  4,
  99,
  (a) => a.maxLevel,
  { n: 99 },
);
for (const [a, e] of [
  [
    "mastering",
    [
      [1, 1],
      [10, 2],
      [30, 3],
    ],
  ],
  [
    "golden_thief_bug",
    [
      [1, 1],
      [19, 3],
      [50, 3],
    ],
  ],
  [
    "drake",
    [
      [1, 1],
      [10, 2],
      [30, 3],
    ],
  ],
  [
    "kraken",
    [
      [1, 1],
      [10, 2],
      [30, 3],
    ],
  ],
  [
    "eddga",
    [
      [1, 1],
      [10, 2],
      [30, 3],
    ],
  ],
  [
    "moonlight",
    [
      [1, 1],
      [10, 2],
      [30, 3],
    ],
  ],
  [
    "high_orc",
    [
      [1, 1],
      [5, 2],
    ],
  ],
  [
    "kobold_leader",
    [
      [1, 1],
      [10, 2],
      [30, 3],
    ],
  ],
])
  for (const [t, s] of e) {
    if (t === 1) {
      defineAchievement("bosses", `mvp_${a}_1`, "Vence a {m}", "Vence a {m} por primera vez.", s, 1, al(a), {
        m: Vi(a),
      });
    } else {
      defineAchievement("bosses", `mvp_${a}_${t}`, "{m} ×{n}", "Vence a {m} {n} veces.", s, t, al(a), {
        m: Vi(a),
        n: t,
      });
    }
  }
for (const [a, e] of [
  ["goblin_king", "Campamento goblin"],
  ["goblin_king_t", "Trono goblin"],
])
  for (const [t, s] of [
    [1, 1],
    [10, 2],
    [30, 3],
  ]) {
    if (t === 1) {
      defineAchievement(
        "bosses",
        `mvp_${a}_1`,
        "Vence a {m} ({s})",
        "Vence a {m} en {s} por primera vez.",
        s,
        1,
        al(a),
        { m: Vi(a), s: e },
      );
    } else {
      defineAchievement(
        "bosses",
        `mvp_${a}_${t}`,
        "{m} ×{n} ({s})",
        "Vence a {m} {n} veces en {s}.",
        s,
        t,
        al(a),
        { m: Vi(a), n: t, s: e },
      );
    }
  }
for (const value of Object.values(HEADGEAR)) {
  if (!value.kills) continue;
  const e = value.kills.length > 1 ? "Tarou" : Vi(value.kills[0]);
  Ga.push({
    id: `cos_${value.id}`,
    cat: "bosses",
    name: "{m} ×{n}",
    desc: "Mata {n} veces a {m}. Premio: un cosmético para todos tus personajes.",
    vars: { m: e, n: DX },
    points: 1,
    goal: DX,
    progress: al(...value.kills),
    reward: value.id,
  });
}
function oC(a = accountStats()) {
  const e = ownedCosmetics(),
    t = Object.values(HEADGEAR)
      .filter(
        (value) =>
          value.kills && !e.has(value.id) && value.kills.reduce((n, o) => n + (a.kills[o] ?? 0), 0) >= DX,
      )
      .map((value) => value.id);
  if (t.length) {
    zO(t);
  }
  return t;
}
for (const [a, e, t] of [
  ["poring", 1e3, 1],
  ["thief_bug", 500, 1],
  ["tarou", 1e3, 1],
  ["whisper", 1e3, 1],
  ["hydra", 1e3, 1],
  ["merman", 1e3, 1],
  ["smokie", 1e3, 1],
  ["wolf", 1e3, 2],
  ["skeleton", 1e3, 2],
  ["sohee", 500, 2],
  ["orc_warrior", 500, 2],
])
  defineAchievement("hunt", `hunt_${a}`, "Cazador de {m}", "Mata {n} {m}.", t, e, al(a), { m: Vi(a), n: e });
for (const [a, e] of [
  [
    "goblin",
    [
      "goblin",
      "goblin_1",
      "goblin_2",
      "goblin_3",
      "goblin_4",
      "goblin_5",
      "goblin_archer",
      "goblin_steam",
      ...vP.map((t) => `${t}_t`),
    ],
  ],
  ["kobold", ["kobold", "kobold_2", "kobold_3", "kobold_archer"]],
])
  defineAchievement("hunt", `hunt_${a}`, "Cazador de {m}", "Mata {n} {m}.", 2, 1e3, al(...e), {
    m: Vi(a),
    n: 1e3,
  });
const $w = () => Object.keys(Bc().pets).filter((key) => bi.some((e) => e.id === key));
const bm = bi.filter((a) => a.from).map((a) => a.id);
for (const [a, e, t, s] of [
  ["1", 1, 1, "Primer compañero"],
  ["5", 5, 2, "Criador"],
  ["12", 12, 3, "Domador"],
  ["all", 24, 5, "Zoológico de Rune-Midgard"],
])
  defineAchievement(
    "pets",
    `pets_${a}`,
    s,
    e === 1 ? "Consigue un pet." : "Consigue {n} pets distintos.",
    t,
    e,
    () => $w().length,
    { n: e },
  );
defineAchievement(
  "pets",
  "pets_evolve",
  "Evolución",
  "Evoluciona un pet.",
  2,
  1,
  () => $w().filter((a) => bm.includes(a)).length,
);
defineAchievement(
  "pets",
  "pets_evolve_all",
  "Linaje completo",
  "Consigue los {n} pets evolucionados.",
  3,
  bm.length,
  () => $w().filter((a) => bm.includes(a)).length,
  { n: bm.length },
);
defineAchievement(
  "pets",
  "pets_loyal",
  "Amigo fiel",
  "Sube un pet a Leal.",
  1,
  1,
  () => Object.values(Bc().pets).filter((value) => value.intimacy >= vw).length,
);
defineAchievement(
  "pets",
  "pets_loyal_5",
  "Manada leal",
  "Ten {n} pets en Leal.",
  2,
  5,
  () => Object.values(Bc().pets).filter((value) => value.intimacy >= vw).length,
  { n: 5 },
);
for (const [a, e, t] of [
  [1e3, 1, "Primera sangre"],
  [1e4, 2, "Exterminador"],
  [5e4, 3, "Azote de monstruos"],
  [25e4, 5, "Plaga de Rune-Midgard"],
  [1e6, 6, "Fin de los tiempos"],
])
  defineAchievement("feats", `kills_${a}`, t, "Mata {n} monstruos en total.", e, a, (s) => s.totalKills, {
    n: a,
  });
defineAchievement("feats", "wins_10", "Superviviente", "Gana {n} partidas.", 1, 10, (a) => a.wins, { n: 10 });
defineAchievement("feats", "wins_50", "Invicto", "Gana {n} partidas.", 3, 50, (a) => a.wins, { n: 50 });
defineAchievement("feats", "runs_100", "Incansable", "Juega {n} partidas.", 2, 100, (a) => a.runs, {
  n: 100,
});
defineAchievement("feats", "runs_500", "Obsesión", "Juega {n} partidas.", 4, 500, (a) => a.runs, { n: 500 });
function wb(a) {
  return Math.floor(a).toLocaleString(ZY());
}
function TI(a) {
  const e = Object.fromEntries(
    Object.entries(a.vars ?? {}).map(([key, value]) => [
      key,
      typeof value == "number" ? wb(value) : translate(value),
    ]),
  );
  return { name: translate(a.name, e), desc: translate(a.desc, e) };
}
function Nc(a, e) {
  return a.progress(e) >= a.goal;
}
function iC(a) {
  return Ga.reduce((e, t) => e + (Nc(t, a) ? t.points : 0), 0);
}
function AI(a = accountStats()) {
  return Ga.filter((e) => Nc(e, a) && !a.seen.includes(e.id));
}
function LI() {
  const a = accountStats();
  a.seen = wu(
    a.seen,
    Ga.filter((e) => Nc(e, a)).map((e) => e.id),
  );
  ad(a);
}
const Bi = [
  {
    id: "reroll",
    name: "Reroll deck",
    icon: "reroll",
    desc: "Cambia las cartas de una subida de nivel o de un cofre por otras nuevas.",
    cost: [3, 4, 5, 6, 7, 8, 9],
  },
  {
    id: "reroll_card",
    name: "Reroll card",
    icon: "reroll_card",
    desc: "Vuelve a tirar una carta: la misma habilidad con otra mejora, o el mismo hueco del cofre con otra pieza.",
    cost: [2, 3, 3, 4, 4, 5, 5, 6, 6, 7],
  },
  {
    id: "banish",
    name: "Banish",
    icon: "banish",
    desc: "Saca una habilidad u objeto de los rolls para el resto de la partida; si ya lo tienes, deja de salir para mejorarlo.",
    cost: [3, 4, 6, 8],
  },
  {
    id: "banish_up",
    name: "Banish card improvement",
    icon: "banish",
    desc: "En una carta de mejora de una skill, quita esa mejora (+área, +enfriamiento…): no vuelve a salir para esa skill en la partida y la carta cambia por otra mejora de la misma calidad. No vale en legendarias.",
    cost: [4, 7],
  },
  {
    id: "focus",
    name: "Focus",
    icon: "focus",
    desc: "Una habilidad u objeto sale con prioridad en los rolls (×3) el resto de la partida.",
    cost: [4, 7, 10],
  },
];
function Yu(a, e) {
  return Math.min(a.perks[e] ?? 0, Bi.find((t) => t.id === e).cost.length);
}
function jI(a) {
  return Bi.reduce((e, t) => e + t.cost.slice(0, Yu(a, t.id)).reduce((s, n) => s + n, 0), 0);
}
function kb(a) {
  return iC(a) - jI(a);
}
function PI(a) {
  const e = accountStats(),
    t = Bi.find((n) => n.id === a),
    s = Yu(e, a);
  return s >= t.cost.length || kb(e) < t.cost[s] ? false : ((e.perks[a] = s + 1), ad(e), true);
}
const Ew = new Set();
function xb(a, e) {
  var t;
  return !((t = a.perksOff) != null && t.includes(e));
}
function qI(a, e) {
  if (!Ew.has(a)) return;
  const t = accountStats(),
    s = (t.perksOff ?? []).filter((n) => n !== a);
  t.perksOff = e ? s : [...s, a];
  ad(t);
}
function _I() {
  const a = accountStats();
  return Object.fromEntries(Bi.map((e) => [e.id, xb(a, e.id) ? Yu(a, e.id) : 0]));
}
const bg = 15;
const Cw = "ro-survivors.characters.v1";
const Ir = "ro-survivors.account.v1";
function II() {
  return { bestTime: 0, bestLevel: 0, bestKills: 0, totalKills: 0, runs: 0, wins: 0 };
}
function RI(a, e) {
  const t = {};
  for (const [key, value] of Object.entries(a ?? {})) {
    const o = TALENTS[key];
    if (o && Wd(e).includes(o.job) && value > 0) {
      t[key] = Math.min(value, o.maxRank);
    }
  }
  return t;
}
// 2º job que ja tem arvore de talentos: o personagem passa a ser dessa classe (como os de 2º job criados no dev),
// com o Job Lv recomecando do 1 para encher os pontos da arvore nova; "promotion" continua marcando que subiu de job
const temArvore = (id) => Object.values(TALENTS).some((t) => t.job === id);
function virarSegundoJob(a, id) {
  a.job = id;
  a.promotion = id;
  a.jobLevel = 1;
  a.jobExp = 0;
}
function BI(a) {
  if (a.promotion && a.promotion !== a.job && temArvore(a.promotion) && jobInfo(a.promotion).base === a.job) {
    a = { ...a };
    virarSegundoJob(a, a.promotion);
  }
  const e = {
    ...a,
    job: a.job === "novice" ? "swordsman" : a.job,
    level: a.level ?? 1,
    exp: a.exp ?? 0,
    jobLevel: a.jobLevel ?? 1,
    jobExp: a.jobExp ?? 0,
    talents: RI(a.talents, a.job),
    stats: DI(a.stats),
    equipped: a.equipped ?? {},
  };
  normalizeTalents(e);
  const cloth = e.look.cloth;
  if (cloth >= 4 && cloth < 17) {
    e.look = { ...e.look, cloth: { 4: 1, 5: 2, 6: 3, 7: 1, 8: 2 }[cloth] ?? 0 };
  }
  const levelRules = e.levelRules ?? 1;
  if (levelRules < 2 && e.level > 1) {
    const n = e.exp / KQ(e.level, 1);
    e.level = Math.min(MAX_BASE_LEVEL, 2 * e.level - 1);
    e.exp = n * KQ(e.level, 2);
  }
  if (
    (levelRules < 3 &&
      ((e.jobLevel = Math.max(1, Math.min(maxJobLevel(e.job), WQ(e.level)))), (e.jobExp = 0)),
    levelRules < 4 &&
      ((e.exp = Math.floor((e.exp / KQ(e.level, Math.max(2, levelRules))) * NQ(e.level))),
      levelRules === 3 && (e.jobExp = Math.floor((e.jobExp / $Q(e.jobLevel)) * UQ(e.jobLevel))),
      (e.levelRules = 4)),
    (e.levelRules ?? 1) < 5)
  ) {
    let jobExp = e.jobExp;
    for (let o = 1; o < e.jobLevel; o++) jobExp += UQ(o);
    [e.jobLevel, e.jobExp] = Qu(1, 0, jobExp, VQ, maxJobLevel(e.job));
    e.jobExp = Math.floor(e.jobExp);
    e.levelRules = 5;
  }
  if (FQ(e.job, e.jobLevel, e.talents) || !HQ(e.talents)) {
    e.talents = validateTalents(Object.entries(e.talents), e.job, e.jobLevel, e.spec);
  }
  if (e.promotion && e.promotion !== e.job && !promotionsFor(e.job).some((n) => n.id === e.promotion)) {
    delete e.promotion;
  }
  if (cU(e.level, e.stats) < 0) {
    e.stats = yJ();
  }
  return e;
}
function DI(a) {
  const e = yJ();
  for (const key of Object.keys(e)) {
    const s = Math.floor(Number(a == null ? undefined : a[key]));
    if (Number.isFinite(s)) {
      e[key] = Math.max(nU, Math.min(rU, s));
    }
  }
  return e;
}
function rC(a) {
  for (const e of KX[a.job] ?? KX[jobInfo(a.job).base ?? ""] ?? []) {
    const t = ITEMS[e];
    if (!t) continue;
    const s = { ...createItem(e, t.cardSlots), owner: a.id };
    a.inventory.push(s);
    const equipSlot = EQUIP_SLOTS.find(
      (equipSlot2) => equipSlot2.gear === t.slot && !a.equipped[equipSlot2.id],
    );
    if (equipSlot) {
      a.equipped[equipSlot.id] = s.uid;
    }
  }
  a.starterGiven = true;
}
function lC(a, e) {
  var n;
  if (a.storyWeapon || ((n = a.storyWeaponIds) != null && n.length)) return [];
  const t = Ch(e),
    s = xn(e);
  return (KO[jobInfo(a.job).base ?? a.job] ?? []).map((o) => ({
    id: o,
    quality: TU,
    affixes: rollAffixes(TU, s, o, a.job),
    ilvl: t,
    tier: s,
  }));
}
function Tw(a, e) {
  if ((KO[jobInfo(a.job).base ?? a.job] ?? []).includes(e)) {
    a.storyWeapon = true;
    a.storyWeaponIds = [e];
  }
}
function NI(a, e) {
  const t = lC(a, e)[0];
  return t ? (Tw(a, t.id), [t]) : [];
}
function OI(a, e = false, t = yJ()) {
  const s = { id: "", job: a, inventory: [], equipped: {} };
  if (e) {
    rC(s);
  }
  return {
    level: 1,
    exp: 0,
    jobLevel: 1,
    jobExp: 0,
    talents: {},
    stats: { ...t },
    inventory: s.inventory,
    cards: {},
    equipped: s.equipped,
    starterGiven: e,
    levelRules: 5,
  };
}
function Aw(a, e) {
  if (e && !promotionsFor(a.job).some((t) => t.id === e)) return false;
  if (e && temArvore(e)) virarSegundoJob(a, e);
  else if (e) a.promotion = e;
  else {
    if (a.promotion && a.promotion === a.job) a.job = jobInfo(a.job).base; // voltar ao 1º job (ferramenta de GM)
    delete a.promotion;
    a.talents = RI(a.talents, a.job);
  }
  saveCharacter(a);
  return true;
}
function Oc(a) {
  const e = jobInfo(a.job);
  if (!a.promotion) return e;
  const t = jobInfo(a.promotion);
  return { ...e, hp: t.hp, speed: t.speed };
}
function FI(a) {
  return jobInfo(a.promotion ?? a.job);
}
function Ju(a) {
  return jobName(FI(a), a.look.gender);
}
function cC(a) {
  return jobInfo(a.job).mount === "peco" && (a.talents[gX(a.job)] ?? 0) > 0;
}
function Cn(a) {
  const promotion = a.promotion ?? a.job;
  return cC(a) ? `${promotion}_peco` : promotion;
}
function zI(a) {
  return new Set(
    Object.keys(a.talents)
      .filter((key) => {
        var t;
        return ((t = TALENTS[key]) == null ? undefined : t.job) === a.job;
      })
      .map((key) => TALENTS[key].branch),
  );
}
function normalizeTalents(a) {
  var t;
  if ((jobInfo(a.job).rank ?? 1) < 2) return void delete a.spec;
  const e = zI(a);
  if (
    (a.spec === undefined && e.size === 1 && (a.spec = [...e][0]),
    !isDevTools() && [...e].some((s) => s !== a.spec))
  )
    for (const key of Object.keys(a.talents)) {
      if (((t = TALENTS[key]) == null ? undefined : t.job) === a.job && TALENTS[key].branch !== a.spec) {
        delete a.talents[key];
      }
    }
}
const Sb = 200;
// Job Lv parado depois de subir de job, menos quando o 2º job tem arvore propria (ai o Job Lv dele sobe)
const jobParado = (a) => !!a.promotion && a.promotion !== a.job;
function vg(a) {
  return jobParado(a) ? 0 : a.jobLevel;
}
function maxJobLevel(a) {
  return XK[jobInfo(a).rank ?? 1];
}
const Jm = new WeakMap();
function Lw(a) {
  try {
    const item = accountStorage.getItem(a);
    return item ? JSON.parse(item) : null;
  } catch {
    return null;
  }
}
function jw(a, e) {
  try {
    accountStorage.setItem(a, JSON.stringify(e));
  } catch {}
}
function loadCharacterList() {
  const a = Lw(namespacedKey(Cw));
  return Array.isArray(a) ? a.filter((e) => e && e.id && e.look) : [];
}
function loadAccount() {
  var t;
  const a = Lw(namespacedKey(Ir));
  if (a) {
    const s = {
      inventory: a.inventory ?? [],
      cards: a.cards ?? {},
      kafra: a.kafra ?? 0,
      materials: a.materials ?? {},
      unlocks: a.unlocks ?? [],
    };
    if (a.jewels) {
      s.jewels = a.jewels;
    }
    if (a.dust !== undefined) {
      s.dust = a.dust;
    }
    if (a.prizeEnd) {
      s.prizeEnd = a.prizeEnd;
    }
    VY(a.prizeEnd);
    return s;
  }
  const e = { inventory: [], cards: {}, kafra: 0, materials: {}, unlocks: [] };
  if (namespacedKey(Ir) !== Ir) return e;
  for (const s of loadCharacterList()) {
    for (const n of s.inventory ?? [])
      e.inventory.push((t = ITEMS[n.itemId]) != null && t.starter ? { ...n, owner: s.id } : n);
    for (const [key, value] of Object.entries(s.cards ?? {}))
      e.cards[Number(key)] = (e.cards[Number(key)] ?? 0) + value;
  }
  jw(namespacedKey(Ir), e);
  sd(loadCharacterList());
  return e;
}
function saveAccount(a) {
  KI(a.inventory);
  jw(namespacedKey(Ir), a);
  Qm = new Map();
  for (const e of a.inventory) {
    if (!e.owner) {
      Qm.set(e.uid, e.itemId);
    }
  }
  Pw = inventoryRevision();
}
const su = new Set();
function GI(a) {
  su.add(a);
}
let Qm = null;
let Pw = -1;
let cx = 0;
const UI = 3;
function KI(a) {
  var r;
  if (cx >= UI || !isOnlineAccount()) return void su.clear();
  let e = Pw === inventoryRevision() ? Qm : null;
  if (!e) {
    const l = (r = Lw(namespacedKey(Ir))) == null ? undefined : r.inventory;
    e = new Map();
    for (const c of l ?? []) {
      if (!c.owner) {
        e.set(c.uid, c.itemId);
      }
    }
  }
  if (!e.size) return void su.clear();
  const set = new Set();
  for (const l of a) set.add(l.uid);
  let s = 0;
  const n = [];
  for (const [l, c] of e) {
    if (!set.has(l) && !su.has(l)) {
      s++;
      if (n.length < 6) {
        n.push(`falta ${c} ${l}`);
      }
    }
  }
  if ((su.clear(), !s)) return;
  cx++;
  const o = String(new Error().stack ?? "")
      .split(
        `
`,
      )
      .slice(2, 12)
      .map((l) => l.trim().slice(0, 160)),
    i = Array.from(document.querySelectorAll("body > [id]:not(.hidden)"), (l) => l.id)
      .slice(0, 8)
      .join(" ");
  QC({
    kind: "piezas que desaparecen",
    n: s,
    before: e.size,
    after: a.length,
    gen: inventoryRevision(),
    stage: i || "?",
    events: [...n, ...o],
  });
}
function Ho() {
  return loadAccount().kafra;
}
function isJobUnlocked(a) {
  return true;
}
function qw(a) {
  const account = loadAccount();
  account.kafra = Math.max(0, Math.round(account.kafra + a));
  saveAccount(account);
}
function Zm() {
  const map = new Map();
  for (const e of loadCharacterList())
    for (const value of Object.values(e.equipped ?? {})) {
      if (value) {
        map.set(value, e.name);
      }
    }
  return map;
}
function nu(a) {
  const map = new Map();
  for (const t of loadCharacterList())
    if (t.id !== a.id)
      for (const value of Object.values(t.equipped ?? {})) {
        if (value) {
          map.set(value, t.name);
        }
      }
  return map;
}
function _w(a, e) {
  var t;
  return (
    ((t = loadCharacterList().find((s) => s.id !== a.id && Object.values(s.equipped ?? {}).includes(e))) ==
    null
      ? undefined
      : t.name) ?? null
  );
}
function loadCharacters() {
  const account = loadAccount(),
    e = loadCharacterList().map(BI),
    set = new Set(account.inventory.map((n) => n.uid));
  let s = VI(e);
  for (const n of e) {
    if (
      ((n.inventory = account.inventory),
      (n.cards = account.cards),
      Jm.set(n, inventoryRevision()),
      !n.starterGiven)
    ) {
      rC(n);
      for (const r of n.inventory) set.add(r.uid);
      s = true;
    }
    const key = Object.keys(STAGE_SCRIPTS).find((key2) => {
      var l;
      return STAGE_SCRIPTS[key2].jobWeapon && ((l = n.stagesCleared) == null ? undefined : l.includes(key2));
    });
    for (const r of key ? NI(n, key) : []) {
      n.inventory.push({
        ...createItem(r.id, WX(r.id, r.quality)),
        quality: r.quality,
        affixes: r.affixes,
        ilvl: r.ilvl,
        tier: r.tier,
        isNew: true,
      });
      s = true;
    }
    for (const [key2, value] of Object.entries(n.equipped)) {
      if (value && !set.has(value)) {
        delete n.equipped[key2];
        s = true;
      }
    }
    const i = n.inventory.find((r) => r.uid === n.equipped.weapon);
    if (n.equipped.shield && AP(i && ITEMS[i.itemId])) {
      delete n.equipped.shield;
      s = true;
    }
  }
  if (WI(account.inventory, e)) {
    s = true;
  }
  if (XI(account)) {
    s = true;
  }
  if (s) {
    saveAccount(account);
    sd(e);
  }
  return e;
}
function uC(a) {
  for (let e = 0; e < bg; e++) if (!(a & (1 << e))) return e;
  return -1;
}
function VI(a) {
  let e = 0,
    t = false;
  for (const o of a) {
    const i = 1 << o.slot;
    if (e & i) {
      t = true;
    }
    e |= i;
  }
  if (!t) return false;
  let s = false,
    n = 0;
  for (const o of [...a].sort((i, r) => (i.createdAt ?? 0) - (r.createdAt ?? 0))) {
    if (n & (1 << o.slot)) {
      const i = uC(e);
      if (i < 0) continue;
      o.slot = i;
      e |= 1 << i;
      s = true;
    }
    n |= 1 << o.slot;
  }
  return s;
}
function WI(a, e) {
  let t = false;
  for (const s of a) {
    const n = ITEMS[s.itemId];
    if (!n || n.starter || (s.tier && YJ(s.affixes))) continue;
    const o = itemTier(s),
      i = e.find((r) => Object.values(r.equipped).includes(s.uid)) ?? e[0];
    s.tier = o;
    s.affixes = rollAffixes(s.quality ?? 0, o, s.itemId, i == null ? undefined : i.job);
    t = true;
  }
  return t;
}
function XI(a) {
  let e = false;
  for (const t of a.inventory) {
    const s = WX(t.itemId, t.quality ?? 0);
    if (t.cards.length === s) continue;
    const n = t.cards.filter((card) => !!card);
    for (const o of n.splice(s)) a.cards[o] = (a.cards[o] ?? 0) + 1;
    t.cards = Array.from({ length: s }, (o, i) => n[i] ?? null);
    e = true;
  }
  return e;
}
function getCharacter(a) {
  return loadCharacters().find((e) => e.id === a);
}
function sd(a) {
  jw(
    namespacedKey(Cw),
    a.map(({ inventory, cards, ...s }) => s),
  );
}
function YI(a) {
  const e = Jm.get(a);
  if (e === undefined || e === inventoryRevision()) return;
  const account = loadAccount();
  a.inventory = account.inventory;
  a.cards = account.cards;
  Jm.set(a, inventoryRevision());
}
function saveCharacter(a) {
  const e = Jm.get(a);
  if (e === inventoryRevision()) {
    saveAccount({ ...loadAccount(), inventory: a.inventory, cards: a.cards });
  } else {
    if (e !== undefined) {
      console.warn("upsertCharacter: inventario de antes del último guardado del servidor, no se escribe");
    }
  }
  const t = loadCharacterList().filter((s) => s.id !== a.id);
  t.push(a);
  sd(t);
}
function JI(a, e) {
  if (e < 0 || e >= bg) return;
  const characterList = loadCharacterList(),
    s = characterList.find((o) => o.id === a);
  if (!s || s.slot === e) return;
  const n = characterList.find((o) => o.slot === e);
  if (n) {
    n.slot = s.slot;
  }
  s.slot = e;
  sd(characterList);
}
function QI() {
  const characterList = loadCharacterList(),
    e = (t) => {
      const idx = BASE_JOBS.findIndex((baseJob) => baseJob.id === t.job),
        n = t.promotion ? SECOND_JOBS.findIndex((secondJob) => secondJob.id === t.promotion) + 1 : 0;
      return (idx < 0 ? BASE_JOBS.length : idx) * 100 + n;
    };
  characterList.sort((t, s) => e(t) - e(s) || s.level - t.level || (t.createdAt ?? 0) - (s.createdAt ?? 0));
  characterList.forEach((t, s) => (t.slot = s));
  sd(characterList);
}
function ZI(a) {
  const account = loadAccount();
  account.inventory = account.inventory.filter((t) => t.owner !== a);
  saveAccount(account);
  sd(loadCharacterList().filter((t) => t.id !== a));
  NX(a);
  forgetPresets(a);
}
function eR() {
  z4();
  $I();
  F_();
  GX();
  for (const a of loadCharacterList()) td(a.id);
  Qm = null;
  Pw = -1;
  try {
    accountStorage.removeItem(namespacedKey(Cw));
    accountStorage.removeItem(namespacedKey(Ir));
  } catch {}
}
function Qu(a, e, t, s, n) {
  for (e += t; a < n && e >= s(a); ) {
    e -= s(a);
    a++;
  }
  return [a, a >= n ? 0 : e];
}
class Iw {
  constructor(e, t = {}) {
    __publicField(this, "base", 0);
    __publicField(this, "job", 0);
    __publicField(this, "level");
    __publicField(this, "exp");
    __publicField(this, "jobLevel");
    __publicField(this, "jobExp");
    __publicField(this, "jobCounted", 0);
    __publicField(this, "jobMax");
    __publicField(this, "jobCap");
    __publicField(this, "jobMult");
    __publicField(this, "baseMult");
    this.level = e.level;
    this.exp = e.exp;
    this.jobLevel = e.jobLevel ?? 1;
    this.jobExp = e.jobExp ?? 0;
    this.jobMax = e.job ? maxJobLevel(e.job) : 50;
    this.jobCap = t.jobCap ?? 1 / 0;
    this.jobMult = (t.jobExp ?? 1) * Math.max(1, t.count ?? 1) ** -0.5;
    this.baseMult = t.charExp ?? 1;
  }
  kill(e, t) {
    const s = t * this.baseMult * GQ(this.level, e);
    this.base += s;
    [this.level, this.exp] = Qu(this.level, this.exp, s, NQ, MAX_BASE_LEVEL);
    if (this.jobCounted !== this.job) {
      this.addJob(this.job - this.jobCounted);
    }
    const n = this.jobLevel - this.jobCap,
      o = s * OQ * this.jobMult * (n < 0 ? 1 : tR ** (n + 1));
    this.job += o;
    this.addJob(o);
  }
  addJob(e) {
    [this.jobLevel, this.jobExp] = Qu(this.jobLevel, this.jobExp, e, VQ, this.jobMax);
    this.jobCounted = this.job;
  }
}
const tR = 0.1;
function grantRunRewards(a, e) {
  var l;
  const record = a.record;
  if (!e.skipped) {
    record.runs++;
  }
  record.totalKills += e.kills;
  record.bestTime = Math.max(record.bestTime, Math.floor(e.time));
  record.bestLevel = Math.max(record.bestLevel, e.level);
  record.bestKills = Math.max(record.bestKills, e.kills);
  if (e.win && !e.skipped) {
    record.wins++;
  }
  const s = e.stage ? STAGE_SCRIPTS[e.stage] : undefined;
  if ((!(s != null && s.story) || s.storyOnly) && !(s != null && s.arena))
    for (const c of e.mvps ?? []) {
      if (!(a.mvpsDefeated ?? (a.mvpsDefeated = [])).includes(c)) {
        a.mvpsDefeated.push(c);
      }
    }
  if (
    s &&
    (l = e.mvps) != null &&
    l.includes(s.bosses[s.bosses.length - 1].id) &&
    !(a.stagesCleared ?? (a.stagesCleared = [])).includes(e.stage)
  ) {
    a.stagesCleared.push(e.stage);
  }
  const n = Math.round(e.baseExp),
    level = a.level;
  [a.level, a.exp] = Qu(a.level, a.exp, n, NQ, MAX_BASE_LEVEL);
  const i = jobParado(a) ? 0 : Math.round(e.jobExp);
  if (!e.skipped) {
    record.totalTime = (record.totalTime ?? 0) + Math.floor(e.time);
  }
  const jobLevel = a.jobLevel;
  [a.jobLevel, a.jobExp] = Qu(a.jobLevel, a.jobExp, i, VQ, maxJobLevel(a.job));
  YI(a);
  for (const c of e.loot)
    a.inventory.push({
      ...createItem(c.id, WX(c.id, c.quality)),
      quality: c.quality,
      affixes: c.affixes,
      ilvl: c.ilvl,
      tier: c.tier,
      ...(c.src ? { src: c.src } : {}),
      ...(c.unid ? { unid: true } : {}),
      isNew: true,
    });
  for (const card of e.cards) a.cards[card] = (a.cards[card] ?? 0) + 1;
  saveCharacter(a);
  hB(e.stage);
  if (!e.skipped) {
    SI(a, e);
    z_(a.pet, e.time, e.eggs ?? []);
  }
  return {
    exp: n,
    levelsGained: a.level - level,
    newLevel: a.level,
    statPoints: dU(a.level) - dU(level),
    jobExp: i,
    jobLevelsGained: a.jobLevel - jobLevel,
    newJobLevel: a.jobLevel,
    talentPoints: DQ(a.jobLevel) - DQ(jobLevel),
  };
}
function createItem(a, e = 0) {
  return { uid: hC(), itemId: a, cards: Array.from({ length: e }, () => null) };
}
const aR = /^[\p{L}\p{N} _-]{2,16}$/u;
function Mb(a, e) {
  const t = a.trim();
  return aR.test(t)
    ? tC(t, "light")
      ? translate("Ese nombre no está permitido.")
      : loadCharacters().some((s) => s.id !== e && s.name.toLowerCase() === t.toLowerCase())
        ? translate("Ya existe un personaje con ese nombre.")
        : null
    : translate("El nombre debe tener entre 2 y 16 letras, números, espacios, _ o -.");
}
function hC() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export {
  AI,
  Aw,
  Bi,
  Cn,
  Ew,
  GI,
  Ga,
  Ho,
  II,
  Iw,
  JI,
  Ju,
  LI,
  MI,
  Mb,
  Nc,
  OI,
  Oc,
  PI,
  QI,
  Sb,
  TI,
  Tw,
  Yu,
  ZI,
  Zm,
  _I,
  _w,
  accountStats,
  bg,
  cC,
  createItem,
  eR,
  getCharacter,
  grantRunRewards,
  hC,
  iC,
  isJobUnlocked,
  kb,
  lC,
  loadAccount,
  loadCharacters,
  maxJobLevel,
  nC,
  nu,
  oC,
  qI,
  qw,
  sC,
  saveAccount,
  saveCharacter,
  uC,
  vg,
  wb,
  xb,
};
