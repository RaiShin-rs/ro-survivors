import { MONSTERS } from "./monstros.js";

const rO = [
  { from: 0, to: 90, pool: ["poring", "lunatic", "fabre"], perSecond: 1.2, maxAlive: 40 },
  {
    from: 90,
    to: 180,
    pool: ["poring", "lunatic", "drops", "picky", "roda_frog"],
    perSecond: 2,
    maxAlive: 70,
  },
  {
    from: 180,
    to: 300,
    pool: ["drops", "picky", "roda_frog", "condor", "savage_babe"],
    perSecond: 2.8,
    maxAlive: 100,
  },
  {
    from: 300,
    to: 420,
    pool: ["condor", "savage_babe", "creamy", "hornet", "mandragora"],
    perSecond: 3.5,
    maxAlive: 140,
  },
  {
    from: 420,
    to: 600,
    pool: ["creamy", "hornet", "mandragora", "baby_desert_wolf", "rocker"],
    perSecond: 4.5,
    maxAlive: 180,
  },
  {
    from: 600,
    to: 720,
    pool: ["hornet", "creamy", "baby_desert_wolf", "rocker"],
    perSecond: 5.5,
    maxAlive: 220,
  },
  {
    from: 720,
    to: 900,
    pool: ["creamy", "baby_desert_wolf", "rocker", "hornet", "mandragora"],
    perSecond: 7,
    maxAlive: 260,
  },
];
const iO = [
  { t: 150, id: "eclipse" },
  { t: 300, id: "toad" },
  { t: 450, id: "dragon_fly" },
  { t: 600, id: "vocal" },
  { t: 720, id: "mastering" },
];
const lO = 1.3;
const dO = 900;
const _X = 15;
const xX = 120;
const rw = new WeakMap();
function cO(t) {
  let e = rw.get(t);
  if (!e) {
    e = t.waves.map((wave) => {
      const o = wave.pool.map((n) => MONSTERS[n]).filter((n) => n && !n.boss),
        s = (n) => o.reduce((r, i) => r + i[n], 0) / Math.max(1, o.length);
      return { hp: s("hp"), damage: s("damage") };
    });
    rw.set(t, e);
  }
  return e;
}
function iw(t, e) {
  const a = cO(t),
    idx = t.waves.findIndex((wave) => e >= wave.from && e < wave.to),
    s = a[idx < 0 ? a.length - 1 : idx],
    n = mO(t, e),
    r = Math.min(1, e / t.runLength),
    i = t.climb ? 1 + (t.climb - 1) * r : 1,
    l = t.hpClimb ? 1 + (t.hpClimb - 1) * Math.sqrt(r) : 1;
  return {
    hp: s.hp * (1 + e / (t.hpGrowth ?? 240)) * n.hp * (t.mobHp ?? 1) * i * l,
    dmg: s.damage * n.damage * (t.mobAtk ?? 1) * i * (t.mobDmg ?? 1),
  };
}
const uO = 120;
function SX(t, e) {
  const mobCurve = t.mobCurve,
    o = mobCurve && STAGE_SCRIPTS[mobCurve.like];
  if (!mobCurve || !o) return { hp: 1, dmg: 1 };
  const s = iw(t, e),
    n = Math.min(uO, t.runLength, o.runLength),
    r = e <= n ? e : n + ((e - n) * (o.runLength - n)) / Math.max(1, t.runLength - n),
    i = iw(o, r);
  return {
    hp: s.hp > 0 ? (i.hp * mobCurve.mult) / s.hp : 1,
    dmg: s.dmg > 0 ? (i.dmg * mobCurve.mult) / s.dmg : 1,
  };
}
function mO(t, e) {
  const ramp = t.ramp;
  if (!ramp) return { hp: 1, damage: 1, gems: 1 };
  const o = Math.min(1, Math.max(0, e / ramp.full)),
    early = ramp.early,
    n = early ? early.hp + (1 - early.hp) * Math.min(1, Math.max(0, e / early.until)) : 1;
  return {
    hp: (ramp.hp + (1 - ramp.hp) * o) * n,
    damage: ramp.damage + (1 - ramp.damage) * o,
    gems: ramp.gems + (1 - ramp.gems) * o,
  };
}
const lw = [
  { from: 0, to: 60, pool: ["kukre", "marina"], perSecond: 1.2, maxAlive: 45 },
  { from: 60, to: 150, pool: ["kukre", "marina", "hydra", "whisper"], perSecond: 1.8, maxAlive: 68 },
  { from: 150, to: 240, pool: ["marina", "hydra", "whisper", "sword_fish"], perSecond: 2.4, maxAlive: 90 },
  { from: 240, to: 330, pool: ["whisper", "sword_fish", "pirate_skel"], perSecond: 3, maxAlive: 113 },
  {
    from: 330,
    to: 780,
    pool: ["whisper", "sword_fish", "pirate_skel", "hydra"],
    perSecond: 3.6,
    maxAlive: 135,
  },
];
const hO = [
  { from: 0, to: 60, pool: ["thief_bug", "familiar", "tarou"], perSecond: 1.2, maxAlive: 45 },
  {
    from: 60,
    to: 150,
    pool: ["thief_bug", "familiar", "tarou", "thief_bug_egg"],
    perSecond: 1.9,
    maxAlive: 70,
  },
  { from: 150, to: 270, pool: ["tarou", "plankton", "drainliar", "thief_bug"], perSecond: 2.6, maxAlive: 95 },
  {
    from: 270,
    to: 390,
    pool: ["drainliar", "thief_bug_female", "plankton", "tarou"],
    perSecond: 3.3,
    maxAlive: 120,
  },
  {
    from: 390,
    to: 660,
    pool: ["thief_bug_female", "cramp", "drainliar", "plankton"],
    perSecond: 4,
    maxAlive: 145,
  },
];
const pO = [
  { from: 0, to: 60, pool: ["vadon", "cornutus"], perSecond: 1.2, maxAlive: 50 },
  { from: 60, to: 150, pool: ["vadon", "cornutus", "marse"], perSecond: 2, maxAlive: 85 },
  {
    from: 150,
    to: 270,
    pool: ["cornutus", "marse", "obeaune", "marine_sphere"],
    perSecond: 2.8,
    maxAlive: 120,
  },
  { from: 270, to: 420, pool: ["marse", "obeaune", "phen", "marine_sphere"], perSecond: 3.5, maxAlive: 165 },
  { from: 420, to: 600, pool: ["obeaune", "phen", "merman", "marine_sphere"], perSecond: 4.5, maxAlive: 210 },
  { from: 600, to: 900, pool: ["phen", "merman", "obeaune", "marse"], perSecond: 5.5, maxAlive: 255 },
];
const fO = [
  { from: 0, to: 85, pool: ["spore", "willow", "poporing"], perSecond: 1.2, maxAlive: 50 },
  {
    from: 85,
    to: 170,
    pool: ["spore", "willow", "poporing", "snake", "worm_tail"],
    perSecond: 2,
    maxAlive: 88,
  },
  {
    from: 170,
    to: 285,
    pool: ["poporing", "snake", "worm_tail", "poison_spore", "smokie"],
    perSecond: 2.8,
    maxAlive: 125,
  },
  {
    from: 285,
    to: 395,
    pool: ["worm_tail", "poison_spore", "smokie", "wolf", "elder_willow"],
    perSecond: 3.5,
    maxAlive: 175,
  },
  {
    from: 395,
    to: 565,
    pool: ["smokie", "wolf", "elder_willow", "dragon_tail", "bigfoot"],
    perSecond: 4.5,
    maxAlive: 225,
  },
  {
    from: 565,
    to: 735,
    pool: ["wolf", "dragon_tail", "bigfoot", "greatest_general", "dokebi"],
    perSecond: 5.5,
    maxAlive: 275,
  },
  {
    from: 735,
    to: 1020,
    pool: ["dragon_tail", "bigfoot", "greatest_general", "dokebi", "nine_tail"],
    perSecond: 7,
    maxAlive: 325,
  },
];
const gO = [
  { from: 0, to: 90, pool: ["zombie", "skeleton", "poporing"], perSecond: 1.2, maxAlive: 55 },
  { from: 90, to: 180, pool: ["zombie", "skeleton", "poporing", "skel_archer"], perSecond: 2, maxAlive: 97 },
  {
    from: 180,
    to: 330,
    pool: ["skeleton", "skel_archer", "zombie", "skel_soldier"],
    perSecond: 2.8,
    maxAlive: 138,
  },
  {
    from: 330,
    to: 540,
    pool: ["skel_soldier", "skel_archer", "munak", "bon_gun"],
    perSecond: 3.6,
    maxAlive: 193,
  },
  { from: 540, to: 720, pool: ["munak", "bon_gun", "sohee", "horong"], perSecond: 4.6, maxAlive: 248 },
  {
    from: 720,
    to: 1020,
    pool: ["sohee", "horong", "nine_tail", "bon_gun", "munak"],
    perSecond: 7.7,
    maxAlive: 358,
  },
];
const vO = [
  { from: 0, to: 90, pool: ["leaf_cat", "the_paper"], perSecond: 1.2, maxAlive: 55 },
  { from: 90, to: 180, pool: ["leaf_cat", "the_paper", "kapha"], perSecond: 2, maxAlive: 97 },
  {
    from: 180,
    to: 330,
    pool: ["the_paper", "kapha", "chung_e", "stone_shooter"],
    perSecond: 2.8,
    maxAlive: 138,
  },
  {
    from: 330,
    to: 540,
    pool: ["kapha", "chung_e", "stone_shooter", "iron_fist"],
    perSecond: 3.6,
    maxAlive: 193,
  },
  {
    from: 540,
    to: 720,
    pool: ["chung_e", "iron_fist", "stone_shooter", "leaf_cat"],
    perSecond: 4.6,
    maxAlive: 248,
  },
  {
    from: 720,
    to: 1020,
    pool: ["iron_fist", "chung_e", "kapha", "stone_shooter", "the_paper"],
    perSecond: 7.7,
    maxAlive: 358,
  },
];
const bO = [
  { from: 0, to: 30, pool: ["orc_warrior"], perSecond: 4.4, maxAlive: 100 },
  { from: 30, to: 60, pool: ["orc_warrior", "orc_lady"], perSecond: 6.8, maxAlive: 150 },
  { from: 60, to: 90, pool: ["orc_warrior", "orc_lady"], perSecond: 9.6, maxAlive: 200 },
];
const yO = [
  { from: 0, to: 60, pool: ["coco", "petite"], perSecond: 1.2, maxAlive: 55 },
  { from: 60, to: 120, pool: ["coco", "petite", "flora", "petite_sky"], perSecond: 2, maxAlive: 97 },
  {
    from: 120,
    to: 210,
    pool: ["petite", "petite_sky", "flora", "argos", "kobold"],
    perSecond: 2.8,
    maxAlive: 138,
  },
  {
    from: 210,
    to: 300,
    pool: ["argos", "kobold", "kobold_2", "kobold_archer"],
    perSecond: 3.6,
    maxAlive: 193,
  },
  {
    from: 300,
    to: 390,
    pool: ["kobold", "kobold_2", "kobold_3", "kobold_archer"],
    perSecond: 4.6,
    maxAlive: 248,
  },
  {
    from: 390,
    to: 540,
    pool: ["kobold_2", "kobold_3", "kobold_archer", "argos"],
    perSecond: 5.6,
    maxAlive: 300,
  },
];
const _O = [
  { from: 0, to: 60, pool: ["goblin_1", "goblin_2"], perSecond: 1.2, maxAlive: 55 },
  { from: 60, to: 120, pool: ["goblin_1", "goblin_2", "goblin_3"], perSecond: 2, maxAlive: 97 },
  {
    from: 120,
    to: 210,
    pool: ["goblin_1", "goblin_2", "goblin_3", "goblin_4"],
    perSecond: 2.8,
    maxAlive: 138,
  },
  {
    from: 210,
    to: 300,
    pool: ["goblin_2", "goblin_3", "goblin_4", "goblin_archer"],
    perSecond: 3.6,
    maxAlive: 193,
  },
  {
    from: 300,
    to: 390,
    pool: ["goblin_2", "goblin_3", "goblin_4", "goblin_5", "goblin_archer"],
    perSecond: 4.6,
    maxAlive: 248,
  },
  {
    from: 390,
    to: 540,
    pool: ["goblin_3", "goblin_4", "goblin_5", "goblin_archer", "goblin_1", "goblin_steam"],
    perSecond: 5.6,
    maxAlive: 300,
  },
];
const xO = [
  {
    from: 0,
    to: 90,
    pool: ["coco", "petite", "goblin_1_t", "goblin_2_t", "kobold"],
    perSecond: 1.4,
    maxAlive: 30,
  },
  {
    from: 90,
    to: 240,
    pool: ["petite_sky", "flora", "argos", "kobold_2", "goblin_3_t", "goblin_archer_t"],
    perSecond: 2.4,
    maxAlive: 50,
  },
  {
    from: 240,
    to: 420,
    pool: ["kobold_3", "kobold_archer", "argiope", "goblin_4_t", "goblin_5_t", "goblin_steam"],
    perSecond: 3.2,
    maxAlive: 70,
  },
  {
    from: 420,
    to: 600,
    pool: ["kobold_2", "kobold_3", "argiope", "goblin_4_t", "goblin_5_t", "goblin_archer_t", "goblin_steam"],
    perSecond: 4,
    maxAlive: 85,
  },
];
const wX = {
  prt_fild08: "Campos de Prontera",
  prontera_field: "Campos de Prontera",
  sunken_deck: "Cubierta del barco hundido",
  sunken: "Barco hundido",
  prt_sewer: "Alcantarillas de Prontera",
  byalan_field: "Templo de Byalan",
  pay_fild08: "Bosque de Payon",
  payon_field: "Bosque de Payon",
  payon_cave: "Cueva de Payon",
  prt_throne: "Sala del trono",
  geffen_field: "Campos de Geffen",
  gef_fild08: "Campos de Geffen",
  goblin_camp: "Campamento goblin",
  gef_fild09_sur: "Campamento goblin",
  goblin_pit: "Trono goblin",
  festival: "Louyang",
};
const STAGE_SCRIPTS = {
  prontera: {
    map: "prt_fild08",
    bgm: "field",
    waves: rO,
    bosses: iO,
    runLength: dO,
    jobCap: 12,
    jobExp: 0.25,
  },
  sewer: {
    map: "prt_sewer",
    bgm: "sewer",
    waves: hO,
    runLength: 660,
    jobCap: 20,
    jobExp: 1,
    mood: "sewer",
    bosses: [
      { t: 180, id: "tarou_bite" },
      { t: 180, id: "tarou_plague" },
      { t: 180, id: "tarou_burrow" },
      { t: 480, id: "golden_thief_bug" },
    ],
    ramp: { hp: 0.25, damage: 0.5, gems: 0.4, full: 240, early: { hp: 0.8, until: 60 } },
  },
  sunken: {
    map: "sunken_deck",
    bgm: "sunken",
    waves: lw,
    bosses: [
      { t: 180, id: "ghostring" },
      { t: 360, id: "penomena" },
      { t: 600, id: "drake" },
    ],
    runLength: 780,
    jobCap: 25,
    jobExp: 2,
    mood: "gloom",
    ramp: { hp: 0.15, damage: 0.4, gems: 0.3, full: 300, early: { hp: 0.33, until: 60 } },
  },
  sunken_story: {
    map: "sunken",
    bgm: "sunken",
    waves: lw,
    bosses: [
      { t: 180, id: "ghostring" },
      { t: 420, id: "drake" },
    ],
    runLength: 600,
    jobCap: 25,
    jobExp: 2,
    mood: "gloom",
    gate: { down: "H-H'", up: "H'-H", boss: "ghostring" },
    mvpAt: [302, 47],
    story: "sunken",
    jobWeapon: true,
    ramp: { hp: 0.1, damage: 0.35, gems: 0.5, full: 480 },
    hpGrowth: 600,
    mobHp: 0.5,
    bossHp: { ghostring: 1700, drake: 8e3 },
    areas: [
      { name: "Barco hundido 1F", x0: 0, y0: 0, x1: 200, y1: 200 },
      { name: "Barco hundido 2F", x0: 200, y0: 0, x1: 400, y1: 200 },
      { name: "Isla del barco hundido", x0: 400, y0: 0, x1: 540, y1: 140 },
    ],
  },
  byalan: {
    map: "byalan_field",
    bgm: "byalan",
    waves: pO,
    runLength: 900,
    jobCap: 31,
    jobExp: 1.8,
    mood: "sea",
    bosses: [
      { t: 180, id: "deviace" },
      { t: 360, id: "strouf" },
      { t: 540, id: "king_dramoh" },
      { t: 720, id: "kraken" },
    ],
    ramp: { hp: 0.27, damage: 0.3, gems: 0.25, full: 450, early: { hp: 0.25, until: 60 } },
    gemExp: 0.4,
  },
  payon: {
    map: "pay_fild08",
    bgm: "payon",
    waves: fO,
    runLength: 1020,
    start: [144, 244],
    jobCap: 38,
    jobExp: 2.2,
    bosses: [
      { t: 180, id: "angeling" },
      { t: 360, id: "deviling" },
      { t: 600, id: "vagabond_wolf" },
      { t: 840, id: "eddga" },
    ],
    ramp: { hp: 0.27, damage: 0.3, gems: 0.25, full: 450, early: { hp: 0.25, until: 60 } },
    gemExp: 0.4,
  },
  payon_cave: {
    map: "payon_cave",
    bgm: "payon_cave",
    waves: gO,
    runLength: 1020,
    jobCap: 49,
    jobExp: 3,
    mood: "cave",
    bosses: [
      { t: 180, id: "skeleton_general" },
      { t: 360, id: "cat_o_nine_tail" },
      { t: 600, id: "hyegun" },
      { t: 840, id: "moonlight" },
    ],
    ramp: { hp: 0.104, damage: 0.3, gems: 0.25, full: 450, early: { hp: 0.24, until: 60 } },
    mobHpBy: { poporing: 2.4 },
    mobDmg: 0.75,
    gemExp: 0.42,
  },
  louyang: {
    map: "festival",
    bgm: "louyang",
    waves: vO,
    runLength: 1020,
    jobCap: 49,
    jobExp: 3,
    charExp: 0.02,
    season: true,
    climb: 3,
    start: [136, 164],
    bosses: [
      { t: 150, id: "dancing_dragon" },
      { t: 300, id: "live_peach_tree" },
      { t: 450, id: "wanderer" },
      { t: 600, id: "wooden_golem" },
      { t: 720, id: "rice_cake_boy" },
      { t: 720, id: "spring_rabbit" },
      { t: 840, id: "bacsojin" },
    ],
    rare: { id: "dark_snake_lord", t: 846, chance: 0.2 },
    bossLull: 15,
    ramp: { hp: 0.104, damage: 0.3, gems: 0.25, full: 450, early: { hp: 0.24, until: 60 } },
    hpClimb: 1.75,
    bossHp: {
      dancing_dragon: 262500,
      live_peach_tree: 284375,
      wanderer: 306250,
      wooden_golem: 328125,
      rice_cake_boy: 35e4,
      spring_rabbit: 35e4,
      bacsojin: 15e5,
      dark_snake_lord: 3125e3,
    },
    mobDmg: 0.75,
    gemExp: 0.42,
  },
  geffen: {
    map: "gef_fild08",
    bgm: "geffen",
    start: [190, 119],
    waves: yO,
    runLength: 540,
    jobCap: 20,
    jobExp: 3,
    bosses: [
      { t: 180, id: "gef_argiope" },
      { t: 360, id: "kobold_axe" },
      { t: 360, id: "kobold_hammer" },
      { t: 360, id: "kobold_mace" },
      { t: 540, id: "kobold_leader" },
    ],
    ramp: { hp: 0.104, damage: 0.3, gems: 0.25, full: 450, early: { hp: 0.24, until: 60 } },
    climb: 2.059,
    hpClimb: 2.091,
    mobHp: 0.791,
    mobAtk: 0.857,
    mobDmg: 0.75,
    mobCurve: { like: "payon_cave", mult: 1.3 },
    bossHp: { kobold_leader: Math.round(185e4 / 0.95) },
    gemExp: 0.42,
  },
  goblin_camp: {
    map: "gef_fild09_sur",
    bgm: "geffen",
    start: [200, 186],
    waves: _O,
    runLength: 540,
    jobCap: 20,
    jobExp: 3,
    bosses: [
      { t: 180, id: "goblin_leader" },
      { t: 390, id: "goblin_king" },
    ],
    ramp: { hp: 0.104, damage: 0.3, gems: 0.25, full: 450, early: { hp: 0.24, until: 60 } },
    climb: 2.059,
    hpClimb: 2.091,
    mobHp: 0.791,
    mobAtk: 0.857,
    mobDmg: 0.75,
    mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 },
    bossHp: { goblin_leader: Math.round(75e4 / 0.95), goblin_king: Math.round(14e5 / 0.95) },
    gemExp: 0.68,
  },
  goblin_throne: {
    map: "goblin_pit",
    bgm: "geffen",
    waves: xO,
    runLength: 540,
    jobCap: 20,
    jobExp: 3,
    throne: true,
    bosses: [{ t: 1, id: "goblin_king_t" }],
    mvpAt: [80, 54],
    spawnAt: [
      [97, 80],
      [97, 97],
      [80, 97],
      [63, 97],
      [63, 80],
      [63, 63],
      [80, 63],
      [97, 63],
    ],
    ramp: { hp: 0.104, damage: 0.3, gems: 0.25, full: 450, early: { hp: 0.24, until: 60 } },
    climb: 2.059,
    hpClimb: 2.091,
    mobHp: 0.791,
    mobAtk: 0.857,
    mobDmg: 0.75,
    gemExp: 1,
    hordeWall: { x: 2560, y: 2560, half: 768 },
    mobCurve: { like: "payon_cave", mult: 1.3 * 1.15 * 1.1 },
    bossHp: { goblin_king_t: Math.round(5e6 / 0.95) },
  },
  prt_castle: {
    map: "prt_throne",
    bgm: "prontera",
    waves: bO,
    bosses: [{ t: 90, id: "high_orc" }],
    runLength: 90,
    jobCap: 49,
    story: "castle",
    storyOnly: true,
    start: [248, 92],
    reward: 22847,
    mood: "hall",
    spawnAt: [[69.5, 97]],
    ramp: { hp: 0.28, damage: 0.45, gems: 0.4, full: 300 },
  },
  endless: {
    map: "endless",
    bgm: "endless",
    waves: [{ from: 0, to: 1e9, pool: ["poring"], perSecond: 0, maxAlive: 0 }],
    bosses: [],
    runLength: 1e9,
  },
};
const MVP_ARENA = "mvp_arena";
const wO = 60;
const MO = [25e4, 15e5];
const Ub = [
  ...new Set(
    Object.values(STAGE_SCRIPTS).flatMap((value) => [
      ...value.bosses.map((boss) => boss.id),
      ...(value.rare ? [value.rare.id] : []),
    ]),
  ),
].filter((t) => {
  var e;
  return t !== "goblin_king_t" && ((e = MONSTERS[t]) == null ? undefined : e.boss);
});
function CO() {
  const t = Ub.map((n) => MONSTERS[n].hp),
    e = Math.log(Math.min(...t)),
    a = Math.max(1e-9, Math.log(Math.max(...t)) - e),
    [o, s] = MO;
  return Object.fromEntries(
    Ub.map((n) => [n, Math.round((o + ((Math.log(MONSTERS[n].hp) - e) / a) * (s - o)) / 0.95)]),
  );
}
STAGE_SCRIPTS[MVP_ARENA] = {
  map: "endless",
  bgm: "endless",
  runLength: 1e9,
  charExp: 0,
  waves: [
    { from: 0, to: 45, pool: ["poring"], perSecond: 8, maxAlive: 90 },
    { from: 45, to: 1e9, pool: ["poring"], perSecond: 0, maxAlive: 0 },
  ],
  bosses: Ub.map((t) => ({ t: wO, id: t })),
  bossHp: CO(),
  gemExp: 12,
  arena: { theme: "prontera", eliteEvery: 2.9, chestCost: 1 },
};
function MX(t) {
  const e = 6 + t * 7 + t * t * 0.8,
    a = Math.min(1, 0.35 + (0.65 * (t - 1)) / 24);
  return Math.max(4, Math.ceil(e * a));
}
const CX = [25, 45];
const AO = 1.1;
const w0 = (t) => ({ tier: t, mult: t, weaponMult: AO ** (t - 1) });
const Wb = [w0(1), w0(2), w0(3)];
function tierInfo(t) {
  return Wb.find((e) => e.tier === t) ?? Wb[0];
}
function AX(t) {
  return typeof t == "number" && Wb.some((e) => e.tier === t) ? t : undefined;
}
const KEY_PREFIX = "ro-survivors.";
const DEV_KEY_PREFIX = "ro-survivors.dev.";
const SYNCED_DOC_KEY =
  /^(characters\.v1|account\.v1|achievements\.v1|pets\.v1|cosmetics\.v1|run\.v1\.[\w-]{1,40}|stages-seen\.v1\.[\w-]{1,40})$/;
let devMode = true;
// versao online (site com servidor): login e save na nuvem; a jogabilidade continua local
const cloud = typeof window !== "undefined" && window.__rsOnline === 1;
function isCloud() {
  return cloud;
}
let accountKeyPrefix = null;
function isDevMode() {
  return devMode;
}
// botoes e atalhos de desenvolvedor (dar cosmeticos, trocar de classe, terminar partida, etc.):
// so no codigo-fonte, na versao de teste e para as contas GM (liberadas no painel Admin); nunca para os outros jogadores
function isDevTools() {
  if (!devMode || typeof window === "undefined") return false;
  if (window.__rsTeste === 1 || (!cloud && window.__rsOffline !== 1)) return true;
  return cloud && document.documentElement.classList.contains("rs-gm");
}
function setAccountKeyPrefix(t) {
  accountKeyPrefix = t === null ? null : `${KEY_PREFIX}acct.${t}.`;
}
const syncedDocs = new Map();
let Ji = null;
function syncedDocName(t) {
  return !accountKeyPrefix || !t.startsWith(accountKeyPrefix) ? null : t.slice(accountKeyPrefix.length);
}
const accountStorage = {
  getItem(t) {
    const e = syncedDocName(t);
    return e === null ? localStorage.getItem(t) : (syncedDocs.get(e) ?? null);
  },
  setItem(t, e) {
    const a = syncedDocName(t);
    if (a === null) return localStorage.setItem(t, e);
    if (syncedDocs.get(a) !== e) {
      syncedDocs.set(a, e);
      if (Ji != null) {
        Ji();
      }
    }
  },
  removeItem(t) {
    const e = syncedDocName(t);
    if (e === null) return localStorage.removeItem(t);
    if (syncedDocs.delete(e)) {
      if (Ji != null) {
        Ji();
      }
    }
  },
};
function exportSyncedDocs() {
  return Object.fromEntries(
    [...syncedDocs.entries()].filter(([t]) => SYNCED_DOC_KEY.test(t)).sort(([t], [e]) => (t < e ? -1 : 1)),
  );
}
let yP = 0;
function inventoryRevision() {
  return yP;
}
function replaceSyncedDocs(t) {
  syncedDocs.clear();
  for (const [key, value] of Object.entries(t)) {
    if (SYNCED_DOC_KEY.test(key)) {
      syncedDocs.set(key, value);
    }
  }
  yP++;
  if (typeof window < "u") {
    window.dispatchEvent(new Event("ro-save-replaced"));
  }
}
function RX(t) {
  Ji = t;
}
const qX = (t) => `${KEY_PREFIX}acct.${t}.`;
function namespacedKey(t) {
  return t.startsWith(KEY_PREFIX) && accountKeyPrefix ? accountKeyPrefix + t.slice(KEY_PREFIX.length) : t;
}
function LX() {
  try {
    const t = Object.keys(localStorage).filter((key) => key.startsWith(DEV_KEY_PREFIX));
    for (const e of t) localStorage.removeItem(e);
  } catch {}
}
const EQUIP_VISUAL_SLOTS = ["head_top", "head_mid", "head_low", "weapon", "shield"];
const HEAD_SLOTS = ["head_top", "head_mid", "head_low"];
const DX = 200;
const HEADGEAR = {};
const defineKillUnlock = (t, e, a, o) =>
  (HEADGEAR[t] = { id: t, slot: e, kills: a, ...(o ? { covers: o } : {}) });
defineKillUnlock(5527, "head_top", ["eclipse"]);
defineKillUnlock(5528, "head_top", ["toad"]);
defineKillUnlock(18655, "head_mid", ["dragon_fly"]);
defineKillUnlock(5678, "head_top", ["vocal"]);
defineKillUnlock(5255, "head_top", ["mastering"]);
defineKillUnlock(19999, "head_top", ["tarou_bite", "tarou_plague", "tarou_burrow"]);
defineKillUnlock(19023, "head_top", ["golden_thief_bug"], ["head_low"]);
defineKillUnlock(31123, "head_top", ["ghostring"]);
defineKillUnlock(420225, "head_low", ["penomena"]);
defineKillUnlock(400725, "head_top", ["drake"]);
defineKillUnlock(5508, "head_top", ["deviace"]);
defineKillUnlock(5380, "head_top", ["strouf"]);
defineKillUnlock(5473, "head_top", ["king_dramoh"]);
defineKillUnlock(5554, "head_top", ["kraken"]);
defineKillUnlock(5132, "head_top", ["angeling"]);
defineKillUnlock(5254, "head_top", ["deviling"]);
defineKillUnlock(5498, "head_top", ["vagabond_wolf"], ["head_mid"]);
defineKillUnlock(5098, "head_top", ["eddga"], ["head_mid"]);
defineKillUnlock(18555, "head_top", ["skeleton_general"]);
defineKillUnlock(5252, "head_top", ["cat_o_nine_tail"]);
defineKillUnlock(5367, "head_top", ["hyegun"], ["head_mid", "head_low"]);
defineKillUnlock(5214, "head_top", ["moonlight"], ["head_mid"]);
const defineCosmetic = (t, e, a, o) => {
  for (const s of a) HEADGEAR[s] = { id: s, slot: e, ball: t, ...(o ? { covers: o } : {}) };
};
defineCosmetic(0, "head_top", [5451, 5452, 5453, 5531, 18691, 19998, 20081, 400745]);
defineCosmetic(0, "head_mid", [410212]);
defineCosmetic(0, "head_top", [5370, 18707, 18718, 19465, 20450, 31766, 400633, 400919]);
defineCosmetic(0, "head_top", [5062, 5126, 20033]);
defineCosmetic(0, "head_top", [5177], ["head_mid"]);
defineCosmetic(0, "head_low", [2270, 18703]);
defineCosmetic(0, "head_top", [5064, 19040]);
defineCosmetic(0, "head_top", [5213, 5360, 5867, 5870, 31799]);
defineCosmetic(0, "head_mid", [31798]);
defineCosmetic(1, "head_top", [2206, 5149, 5285, 5464, 20490, 400965]);
defineCosmetic(1, "head_top", [5092], ["head_mid"]);
defineCosmetic(1, "head_top", [5504], ["head_mid", "head_low"]);
defineCosmetic(1, "head_low", [31865]);
defineCosmetic(2, "head_top", [5312, 5364, 5366, 5411, 19103, 20110, 400374]);
defineCosmetic(2, "head_mid", [5911, 410229]);
function kO(t) {
  var e;
  return (e = HEADGEAR[t]) == null ? undefined : e.wtype;
}
const COSMETICS_KEY = "ro-survivors.cosmetics.v1";
const ef = 0;
function loadCosmetics() {
  try {
    const item = accountStorage.getItem(namespacedKey(COSMETICS_KEY)),
      data = item ? JSON.parse(item) : null;
    return {
      owned: Array.isArray(data == null ? undefined : data.owned)
        ? data.owned.filter((a) => Number.isInteger(a))
        : [],
      worn: data != null && data.worn && typeof data.worn == "object" ? data.worn : {},
    };
  } catch {
    return { owned: [], worn: {} };
  }
}
function saveCosmetics(t) {
  try {
    accountStorage.setItem(namespacedKey(COSMETICS_KEY), JSON.stringify(t));
  } catch {}
}
function ownedCosmetics() {
  return new Set(loadCosmetics().owned.filter((t) => HEADGEAR[t]));
}
function zO(t) {
  const cosmetics = loadCosmetics(),
    set = new Set(cosmetics.owned);
  for (const o of t) {
    if (HEADGEAR[o]) {
      set.add(o);
    }
  }
  cosmetics.owned = [...set];
  saveCosmetics(cosmetics);
}
function FX(t) {
  var s;
  let e,
    a,
    o = false;
  for (const n of t) {
    if ((s = HEADGEAR[n.itemId]) != null && s.drop) {
      if (!e) {
        e = loadCosmetics();
        a = new Set(e.owned);
      }
      if (!a.has(n.itemId)) {
        a.add(n.itemId);
        e.owned.push(n.itemId);
        o = true;
      }
    }
  }
  if (o) {
    saveCosmetics(e);
  }
}
function BX(t) {
  const e = ownedCosmetics();
  let a;
  for (const value of Object.values(HEADGEAR)) {
    if (value.tower && t >= value.tower && !e.has(value.id) && (!a || value.tower < a.tower)) {
      a = value;
    }
  }
  if (a) {
    zO([a.id]);
  }
  return a == null ? undefined : a.id;
}
function jX(t) {
  var n;
  const cosmetics = loadCosmetics(),
    a = cosmetics.worn[t];
  if (!a) return {};
  const set = new Set(cosmetics.owned),
    s = {};
  for (const equipVisualSlot of EQUIP_VISUAL_SLOTS) {
    const i = a[equipVisualSlot];
    if (i === ef && HEAD_SLOTS.includes(equipVisualSlot)) {
      s[equipVisualSlot] = ef;
    } else {
      if (i && set.has(i) && ((n = HEADGEAR[i]) == null ? undefined : n.slot) === equipVisualSlot) {
        s[equipVisualSlot] = i;
      }
    }
  }
  return s;
}
function Kb(t, e, a) {
  var s, n, r, i;
  const o = { ...t };
  if (a === null) delete o[e];
  else {
    o[e] = a;
    for (const equipVisualSlot of EQUIP_VISUAL_SLOTS) {
      const d = o[equipVisualSlot];
      if (!(equipVisualSlot === e || !d)) {
        if (
          ((n = (s = HEADGEAR[a]) == null ? undefined : s.covers) != null && n.includes(equipVisualSlot)) ||
          ((i = (r = HEADGEAR[d]) == null ? undefined : r.covers) != null && i.includes(e))
        ) {
          delete o[equipVisualSlot];
        }
      }
    }
  }
  return o;
}
function IX(t, e, a) {
  const cosmetics = loadCosmetics(),
    s = Kb(cosmetics.worn[t] ?? {}, e, a);
  if (Object.keys(s).length) {
    cosmetics.worn[t] = s;
  } else {
    delete cosmetics.worn[t];
  }
  saveCosmetics(cosmetics);
}
function HX(t, e) {
  var n;
  const cosmetics = loadCosmetics(),
    set = new Set(cosmetics.owned);
  let s = {};
  for (const equipVisualSlot of EQUIP_VISUAL_SLOTS) {
    const i = e[equipVisualSlot];
    if (i === ef && HEAD_SLOTS.includes(equipVisualSlot)) {
      s = Kb(s, equipVisualSlot, ef);
    } else {
      if (i && set.has(i) && ((n = HEADGEAR[i]) == null ? undefined : n.slot) === equipVisualSlot) {
        s = Kb(s, equipVisualSlot, i);
      }
    }
  }
  if (Object.keys(s).length) {
    cosmetics.worn[t] = s;
  } else {
    delete cosmetics.worn[t];
  }
  saveCosmetics(cosmetics);
}
function NX(t) {
  const cosmetics = loadCosmetics();
  if (cosmetics.worn[t]) {
    delete cosmetics.worn[t];
    saveCosmetics(cosmetics);
  }
}
function GX() {
  try {
    accountStorage.removeItem(namespacedKey(COSMETICS_KEY));
  } catch {}
}

export {
  isCloud,
  AX,
  BX,
  CX,
  DX,
  EQUIP_VISUAL_SLOTS,
  FX,
  GX,
  HEADGEAR,
  HEAD_SLOTS,
  HX,
  IX,
  Kb,
  LX,
  MVP_ARENA,
  MX,
  NX,
  RX,
  STAGE_SCRIPTS,
  SX,
  SYNCED_DOC_KEY,
  Wb,
  _X,
  accountStorage,
  devMode,
  ef,
  exportSyncedDocs,
  inventoryRevision,
  isDevMode,
  isDevTools,
  jX,
  kO as kO_2,
  lO,
  mO as mO_2,
  namespacedKey,
  loadCosmetics,
  ownedCosmetics,
  saveCosmetics,
  qX,
  replaceSyncedDocs,
  setAccountKeyPrefix,
  tierInfo,
  wX,
  xX,
  zO as zO_2,
};
