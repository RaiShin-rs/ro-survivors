import { Ri, itemDisplayName, kn, mb } from "../itens/refino.js";
import { $n, Bc, F5, N5, N_, Si, Wo, fb, gb, gn, kw, oo, petName, tl, vu } from "../pets/pets.js";
import {
  Ao,
  Dc,
  J5,
  Jn,
  K5,
  Lo,
  Qs,
  STAGES,
  U5,
  W5,
  Wl,
  X5,
  Xo,
  Xu,
  bb,
  fy,
  hI,
  hl,
  itemTier,
  pI,
  vb,
  zo,
} from "../fases/fases.js";
import {
  Aw,
  Cn,
  Ho,
  Ju,
  Sb,
  accountStats,
  getCharacter,
  loadAccount,
  maxJobLevel,
  nu,
  oC,
  qw,
  saveCharacter,
  vg,
} from "../conta/conta-e-personagens.js";
import { BALL_FRAGMENTS, FESTIVAL_CONFIG, Xs } from "./minimapa.js";
import { Jo } from "../seguranca/caixa-preta.js";
import { Xi, confirmDialog, hidePanel, npcDialog, showPanel } from "./escolha-de-cartas.js";
import { F4, _h } from "../rede/servidor.js";
import { Un, focusIf, ro } from "./janelas.js";
import { AA, AM, Am, B7, TM, Xc, gl, kv, rd, wv } from "../itens/comercio.js";
import { ll, tn } from "../partida/botim-do-grupo.js";
import { lG, rG } from "../praca/chat.js";
import { vG, wG } from "../efeitos/spec-nova.js";
import { CG, ZM, byId_3 as byId, escapeHtml, k0, ma, monsterIconUrl, x0 } from "../fases/segredos.js";
import { YY, assets, audio, fullItemName, itemIconUrl, itemName } from "../motor/recursos.js";
import { aX, formatDecimal, translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { Wd, jobInfo, jobName, promotionsFor } from "../dados/classes.js";
import { MONSTERS } from "../dados/monstros.js";
import {
  DX,
  EQUIP_VISUAL_SLOTS,
  FX,
  HEADGEAR,
  HEAD_SLOTS,
  IX,
  Kb,
  STAGE_SCRIPTS,
  ef,
  isDevMode,
  isDevTools,
  jX,
  ownedCosmetics,
  zO_2 as zO,
} from "../dados/fases-e-save.js";
import { EQUIP_SLOTS, ITEMS, OX, UX, jO_2 as jO } from "../dados/itens.js";
import { CARDS } from "../dados/cartas.js";
import { aJ, kP, nJ } from "../motor/png.js";
import { iJ } from "../motor/sprite-de-personagem.js";
import {
  GP,
  NP,
  STAT_DEFS,
  VP,
  _J,
  cU_2 as cU,
  nU,
  rU_2 as rU,
  sf,
  xJ,
  yJ,
} from "../regras/status-do-jogador.js";
import { QUALITIES, qualityColor } from "../itens/qualidades.js";
import { t8_2 as t8 } from "../habilidades/base.js";
import { JT_2 as JT, LQ, MAX_BASE_LEVEL, TALENTS, TALENT_TREES, cK, qQ } from "../talentos/arvores.js";
import { BQ, K1, NQ, OK, VK, VQ, WK, a5, canLearnTalent, e5, gm, jQ, o5, t5 } from "../talentos/regras.js";

let S0 = "all";
let e$ = "all";
let M0 = false;
let t$ = false;
const TG = [
  { id: "gs", name: "Puntuación" },
  { id: "quality", name: "Calidad" },
  { id: "tier", name: "Tier" },
  { id: "new", name: "Llegada" },
];
let zd = "gs";
let pi = 0;
let Da = "weapon";
function AG(a, e) {
  const s = Math.max(...STAT_DEFS.map(({ id }) => e[id])),
    n = Math.min(rU, Math.max(20, Math.ceil(s / 10) * 10)),
    o = (h, m) => {
      const f = ((h * 60 - 90) * Math.PI) / 180;
      return [Math.cos(f) * m, Math.sin(f) * m];
    },
    i = (h) =>
      STAT_DEFS.map((statDef, f) =>
        o(f, h(f))
          .map((g) => g.toFixed(1))
          .join(","),
      ).join(" "),
    r = [1, 2 / 3, 1 / 3]
      .map((h) => `<polygon class="ring${h === 1 ? " outer" : ""}" points="${i(() => 78 * h)}"/>`)
      .join(""),
    l = STAT_DEFS.map((statDef, m) => {
      const [f, g] = o(m, 78);
      return `<line class="spoke" x1="0" y1="0" x2="${f.toFixed(1)}" y2="${g.toFixed(1)}"/>`;
    }).join(""),
    c = (h) => (m) => (78 * Math.min(h[STAT_DEFS[m].id], n)) / n,
    u = STAT_DEFS.map(({ id, name }, f) => {
      const [g, y] = o(f, 100),
        p = e[id] - a[id];
      return `<text x="${g.toFixed(1)}" y="${(y - 3).toFixed(1)}"><tspan class="lbl">${name}</tspan><tspan class="num" x="${g.toFixed(1)}" dy="13">${a[id]}${p ? `<tspan class="bon"> +${p}</tspan>` : ""}</tspan></text>`;
    }).join("");
  return `<svg viewBox="-135 -112 270 228" role="img" aria-label="${translate("Estadísticas")}">${r}${l}<polygon class="total" points="${i(c(e))}"/><polygon class="base" points="${i(c(a))}"/>${u}<text class="scale" x="133" y="112">${translate("escala")} 0–${n}</text></svg>`;
}
let Hd = null;
function LG(a, e) {
  byId("cp-back").textContent = e.backLabel ?? translate("Cambiar personaje");
  let character = getCharacter(a),
    s = () => {};
  const n = () => {
    saveCharacter(character);
    character = getCharacter(a);
  };
  let o = "";
  const i = () => (Wd(character.job).includes(o) ? o : character.job),
    r = () => {
      byId("cp-title").textContent = `${character.name} · ${Ju(character)}`;
      byId("cp-level").textContent = `Base Lv ${character.level}`;
      const I = character.level >= MAX_BASE_LEVEL,
        P = NQ(character.level);
      byId("cp-exp-fill").style.width = I ? "100%" : `${(character.exp / P) * 100}%`;
      byId("cp-exp-text").textContent = I ? translate("Nivel máximo") : `${character.exp} / ${P} EXP`;
      byId("cp-job-level").textContent = `Job Lv ${vg(character)}`;
      const X = !!character.promotion && character.promotion !== character.job,
        Z = !X && character.jobLevel >= maxJobLevel(character.job),
        ae = VQ(character.jobLevel);
      byId("cp-job-exp-fill").style.width = X ? "0%" : Z ? "100%" : `${(character.jobExp / ae) * 100}%`;
      byId("cp-job-exp-text").textContent = X
        ? "0 EXP"
        : Z
          ? translate("Nivel máximo")
          : `${character.jobExp} / ${ae} EXP`;
      const pe = OK(character.job, character.jobLevel, character.talents, i());
      byId("cp-points").textContent = translate(pe === 1 ? "{n} punto de talento" : "{n} puntos de talento", {
        n: pe,
      });
      byId("cp-points").classList.toggle("none", pe === 0);
      const de = cU(character.level, character.stats);
      byId("cp-stat-points").textContent = translate(
        de === 1 ? "{n} punto de estado" : "{n} puntos de estado",
        { n: de },
      );
      byId("cp-stat-points").classList.toggle("none", de === 0);
    },
    l = (I) => itemDisplayName(I),
    c = (I) => (I.quality ? qualityColor(I.quality) : "inherit"),
    u = (I) => EQUIP_SLOTS.find((equipSlot) => equipSlot.id === I),
    h = (I) => (I ? character.inventory.find((P) => P.uid === I) : undefined),
    m = (I) => Xo(I, character.job),
    f = (I) => [
      ...Ri(I),
      ...I.cards.flatMap((card) => {
        var X;
        return card ? (((X = CARDS[card]) == null ? undefined : X.bonuses) ?? []) : [];
      }),
    ],
    g = (I) =>
      I.length
        ? `<ul class="bon-list">${OX(I)
            .map((P) => `<li>${P}</li>`)
            .join("")}</ul>`
        : "",
    y = (I, P = 0) =>
      `<span class="gs">GS <b>${I}</b>${P ? `<i class="${P > 0 ? "up" : "down"}">${P > 0 ? "▲" : "▼"}${Math.abs(P)}</i>` : ""}</span>`,
    p = (I) => {
      const P = kn(I),
        X = [
          P.atk ? `+${P.atk} ATK` : "",
          P.matk ? `+${P.matk} MATK` : "",
          P.def ? `DEF ${formatDecimal(P.def, 1)}` : "",
        ].filter(Boolean);
      return X.length ? `<div class="base-stats">${X.join(" · ")}</div>` : "";
    },
    b = (I) => {
      var P;
      return (
        (I.quality ? `${QUALITIES[I.quality].name} · ` : "") +
        ((P = ITEMS[I.itemId]) != null && P.starter ? "" : `Tier ${itemTier(I)} · `)
      );
    },
    v = (I) => {
      const X = ITEMS[I.itemId] ? kn(I) : { atk: 0, matk: 0, def: 0 };
      return [
        ...[
          X.atk ? `+${X.atk} ATK` : "",
          X.matk ? `+${X.matk} MATK` : "",
          X.def ? `DEF ${formatDecimal(X.def, 1)}` : "",
        ].filter(Boolean),
        ...OX(f(I)),
      ]
        .slice(0, 3)
        .join(" · ");
    },
    x = (I, P = "") =>
      I.cards.length
        ? `<div class="card-slots${P ? " click" : ""}"${P ? ` id="${P}" title="${translate("Añadir cartas")}"` : ""}>${I.cards.map((card) => (card ? `<div class="card-slot filled" title="${escapeHtml(fullItemName(card))}"><img src="${YY(card)}"></div>` : `<div class="card-slot" title="${translate("Hueco libre")}">◇</div>`)).join("")}</div>`
        : "",
    k = (I) =>
      character.inventory.some((P) => {
        var X;
        return (
          P.isNew &&
          ((X = ITEMS[P.itemId]) == null ? undefined : X.slot) === I &&
          Lo(character, P) &&
          Ao(character, ITEMS[P.itemId]) &&
          !Jn(character, P.uid)
        );
      }),
    M = (I) => {
      const P = h(I);
      return P != null && P.isNew ? (delete P.isNew, n(), true) : false;
    },
    E = `<span class="new-tag">${translate("Nuevo")}</span>`,
    $ = (I) => {
      const P = h(character.equipped[I.id]),
        len = P ? P.cards.filter(Boolean).length : 0;
      return `<div class="equip-slot${Da === I.id ? " sel" : ""}${P != null && P.quality ? ` q${P.quality}` : ""}" data-slot="${I.id}">
      <div class="ico">${P ? `<img src="${itemIconUrl(P.itemId)}">` : ""}</div>
      <div><span class="lbl">${I.name}${k(I.gear) ? E : ""}</span><span class="nm">${P ? escapeHtml(l(P)) : "—"}</span></div>
      ${P ? `<span class="slot-side">${P.cards.length ? `<span class="cards">${"◆".repeat(len)}${"◇".repeat(P.cards.length - len)}</span>` : ""}<span class="slot-gs">${m(P)}</span></span>` : ""}
    </div>`;
    },
    C = K5,
    L = () => C(character),
    T = (I) => {
      const { gain, lose } = B7(h(character.equipped[Da]), h(I));
      if (!gain.length && !lose.length)
        return `<div class="muted">${translate("No cambia ninguna estadística.")}</div>`;
      const Z = (ae, pe, de, le) =>
        le.length
          ? `<div class="cmp-sec ${pe}"><b>${ae}</b><ul>${le.map((Ge) => `<li><i>${de}</i> ${Ge}</li>`).join("")}</ul></div>`
          : "";
      return Z(translate("Ganas"), "up", "▲", gain) + Z(translate("Pierdes"), "down", "▼", lose);
    };
  let q = null,
    j = null;
  const N = () => {
      const I = nu(character);
      return character.inventory
        .filter((P) => {
          const X = ITEMS[P.itemId];
          return (
            X && W5(character.job, X, Da) && Lo(character, P) && Ao(character, X) && !Jn(character, P.uid)
          );
        })
        .map((P) => ({ g: P, s: m(P), by: I.get(P.uid) }))
        .sort((P, X) => X.s - P.s);
    },
    D = () => {
      const I = u(Da),
        P = h(character.equipped[Da]),
        X = P ? m(P) : 0,
        Z = N(),
        ae = q ? Z.find((Ye) => Ye.g.uid === q) : undefined;
      let pe = `<div class="box-title">${I.name} · ${translate("Equipado")}</div>`;
      if (!P) pe += `<div class="empty-note">${translate("Nada equipado en esta ranura.")}</div>`;
      else {
        const Ye = ITEMS[P.itemId];
        pe += `<div class="eq-item"><img class="big" src="${itemIconUrl(P.itemId)}"><div class="eq-info">
        <div class="eq-name"><b style="color:${c(P)}">${escapeHtml(l(P))}</b>${y(X)}</div>
        <span class="muted">${b(P)}${I.name}${Ye.starter ? ` · ${translate("equipo inicial")}` : ""}</span>${wv(P)}${kv(Ye)}
        ${p(P)}${Am(P)}${x(P, "cp-cur-sockets")}
        <div class="btn-row">${P.cards.length ? `<button class="ro-btn small" id="cp-add-cards">${translate("Añadir cartas")}</button>` : ""}${P.cards.some((card) => card) ? `<button class="ro-btn small" id="cp-strip-cards">${translate("Quitar cartas")}</button>` : ""}<button class="ro-btn small" id="cp-unequip">${translate("Quitar")}</button></div>
      </div></div>`;
      }
      const de = bb(character);
      if (de && Da === "weapon") {
        pe += `<div class="error">${translate("¡Sin {what} no puedes atacar!", { what: translate(de) })}</div>`;
      }
      byId("cp-eq-current").innerHTML = pe;
      byId("cp-eq-cmp").innerHTML =
        `<div class="box-title">${translate("Comparación")}</div>${ae ? `<div class="cmp-head">${translate("Si cambias por")} <b style="color:${c(ae.g)}">${escapeHtml(l(ae.g))}</b>${y(ae.s, ae.s - X)}</div>${T(ae.g.uid)}` : `<div class="cmp-hint">${translate(Z.length ? "Pasa el ratón por un objeto de la lista (o tócalo) para ver qué ganas y qué pierdes." : "No tienes nada con lo que comparar.")}</div>`}`;
      const cpAddCardsEl = document.getElementById("cp-add-cards");
      if (cpAddCardsEl && P) {
        cpAddCardsEl.onclick = () => O(P.uid);
      }
      const cpStripCardsEl = document.getElementById("cp-strip-cards");
      if (cpStripCardsEl && P) {
        cpStripCardsEl.onclick = () => {
          if (fy(character, P.uid)) {
            audio.ui("ef_coin", 0.4);
            n();
            Ja();
          }
        };
      }
      const cpCurSocketsEl = document.getElementById("cp-cur-sockets");
      if (cpCurSocketsEl && P) {
        cpCurSocketsEl.onclick = () => O(P.uid);
      }
      const cpUnequipEl = document.getElementById("cp-unequip");
      if (cpUnequipEl) {
        cpUnequipEl.onclick = () => {
          hI(character, Da);
          audio.ui("player_clothes", 0.4);
          n();
          Ja();
        };
      }
    },
    R = () => {
      const I = h(character.equipped[Da]),
        P = I ? m(I) : 0,
        X = N();
      byId("cp-eq-list-title").textContent = `${translate("Para esta ranura")} (${X.length})`;
      const cpEqListEl = byId("cp-eq-list");
      cpEqListEl.innerHTML = X.length
        ? X.map(
            ({
              g: ae,
              s: pe,
              by,
            }) => `<div class="cand${ae.quality ? ` q${ae.quality}` : ""}${ae.uid === j ? " sel" : ""}${by ? " worn" : ""}" data-uid="${ae.uid}">
        <div class="ico"><img src="${itemIconUrl(ae.itemId)}">${ae.isNew ? E : ""}${TM(ae)}</div>
        <div class="cand-info"><b style="color:${c(ae)}">${escapeHtml(l(ae))}</b><small>${by ? translate("lo lleva {who}", { who: escapeHtml(by) }) : escapeHtml(v(ae))}</small></div>
        <div class="cand-side">${y(pe, pe - P)}${by ? "" : `<button class="ro-btn small cand-eq">${translate("Equipar")}</button>`}</div>
      </div>`,
          ).join("")
        : `<div class="empty-note">${translate("No tienes nada para esta ranura.")}</div>`;
      cpEqListEl.querySelectorAll(".cand").forEach((el) => {
        const uid = el.dataset.uid;
        el.onpointerenter = (le) => {
          if (!(le.pointerType !== "mouse" || q === uid)) {
            q = uid;
            D();
          }
        };
        el.onclick = () => {
          if (((q = j = uid), M(uid))) {
            J();
            return z();
          }
          cpEqListEl.querySelectorAll(".cand.sel").forEach((el3) => el3.classList.remove("sel"));
          el.classList.add("sel");
          D();
        };
        el.ondblclick = () => {
          if (!el.classList.contains("worn")) {
            B(uid);
          }
        };
        const el2 = el.querySelector(".cand-eq");
        if (el2) {
          el2.onclick = (ev) => {
            ev.stopPropagation();
            B(uid);
          };
        }
      });
      cpEqListEl.onpointerleave = () => {
        if (q !== j) {
          q = j;
          D();
        }
      };
    },
    B = (I) => {
      var X;
      const P = h(I);
      if (!P || !((X = _h()) != null && X.uids.includes(I))) return U(I);
      confirmDialog(
        translate("Equipar"),
        translate("Al ponerte {item} quedará ligada a tu cuenta y ya no se podrá comerciar.", {
          item: `<b>${escapeHtml(l(P))}</b>`,
        }),
        translate("Equipar"),
        () => U(I),
      );
    },
    U = (I) => {
      const P = h(character.equipped[Da]),
        X = h(I);
      if (!X) return;
      const Z = (Ge) => {
          delete X.isNew;
          if (Ge && P) {
            pI(character, P.uid, I);
          }
          X5(character, I, Da);
          audio.ui("player_clothes", 0.4);
          q = j = null;
          n();
          Ja();
        },
        len = P ? P.cards.filter(Boolean).length : 0,
        len2 = X.cards.filter((card) => card === null).length;
      if (!P || !len || !len2) return Z(false);
      const de = Math.min(len, len2),
        le = { old: `<b>${escapeHtml(l(P))}</b>`, new: `<b>${escapeHtml(l(X))}</b>` };
      npcDialog(
        translate("Cambiar equipo"),
        `${translate(len === 1 ? "{old} lleva 1 carta encajada." : "{old} lleva {n} cartas encajadas.", { ...le, n: len })} ${translate(de === len ? "¿Las pasas a {new}?" : "¿Pasas {n} a {new}? Las demás se quedan en la pieza que quitas.", { ...le, n: de })}`,
        [
          { label: translate("Cancelar") },
          { label: translate("Dejarlas"), run: () => Z(false) },
          { label: translate("Pasar cartas"), primary: true, run: () => Z(true) },
        ],
      );
    },
    z = () => {
      const I = ["head_top", "head_mid", "armor", "garment", "acc1"],
        P = ["head_low", "weapon", "shield", "shoes", "acc2"];
      byId("cp-slots-left").innerHTML = I.map((Ce) => $(u(Ce))).join("");
      byId("cp-slots-right").innerHTML = P.map((Ce) => $(u(Ce))).join("");
      document.querySelectorAll("#charpanel .equip-slot").forEach((el) => {
        el.onclick = () => {
          Da = el.dataset.slot;
          q = j = null;
          z();
        };
      });
      const X = [...new Set(Object.values(character.equipped))];
      let Z = 0;
      for (const Ce of X) {
        const wt = h(Ce);
        if (wt)
          for (const card of wt.cards) {
            if (card) {
              Z++;
            }
          }
      }
      const cpStripAllEl = byId("cp-strip-all");
      cpStripAllEl.textContent = translate("Quitar todas las cartas");
      cpStripAllEl.classList.toggle("hidden", !Z);
      cpStripAllEl.onclick = () =>
        confirmDialog(
          translate("Quitar todas las cartas"),
          translate(
            Z === 1
              ? "Se va a quitar 1 carta del equipo que llevas puesto. Vuelve a tu álbum."
              : "Se van a quitar {n} cartas de todo el equipo que llevas puesto. Vuelven a tu álbum.",
            { n: Z },
          ),
          translate("Quitar cartas"),
          () => {
            let Ce = 0;
            for (const wt of X) Ce += fy(character, wt);
            if (Ce) {
              audio.ui("ef_coin", 0.4);
              n();
              Ja();
            }
          },
        );
      const pe = hl(character);
      byId("cp-gs").innerHTML = `<span>${translate("Gearscore")}</span><b>${pe}</b>`;
      const de = character.inventory.some((Ce) => Ce.isNew && Lo(character, Ce));
      document
        .querySelectorAll('#charpanel .tab-btn[data-tab="equip"], #charpanel .tab-btn[data-tab="inv"]')
        .forEach((el) => el.classList.toggle("has-new", de));
      Wh();
      D();
      R();
      const le = L(),
        Ge = T1(character),
        Pe = le.pierceChance + t8(Ge),
        Je = [
          ["HP", `${Math.round(le.maxHp)}`],
          ["Daño", `+${ma(le.damageMult - 1)}`],
          [
            "Celeridad",
            `${Math.round(le.haste * 100)} (-${ma(1 - sf(le.haste))} ${translate("de enfriamiento")})`,
          ],
          ["Velocidad", `+${ma(le.speedMult - 1)}`],
          ["DEF", `${formatDecimal(le.def, 1)} (-${ma(xJ(le.def))} ${translate("de daño")})`],
          ["Armadura", `${Math.round(le.armor * 10) / 10}`],
          ["Daño recibido", `-${ma(Math.min(0.6, le.damageReduction))}`],
          ["Crítico", ma(le.critChance)],
          ...(Pe > 0 || jO.has(Ge ?? "") ? [["Perforación", ma(Pe)]] : []),
          ["Flee", ma(Math.min(0.5, le.flee))],
          ["Área", `+${ma(le.areaMult - 1)}`],
          ["EXP", `+${ma(le.expMult - 1)}`],
          ["Zeny", `+${ma(le.zenyMult - 1)}`],
          ["Descubrimiento", `+${ma(le.discovery)}`],
        ],
        Ye = [
          ["Daño crítico", le.critMult - 1.6, `×${formatDecimal(le.critMult, 2)}`],
          ["Doble casteo", le.doubleChance, ma(le.doubleChance)],
          ["Daño a jefes y élites", le.bossEliteMult - 1, `+${ma(le.bossEliteMult - 1)}`],
          ["Daño a jefes y no-muertos", le.bossUndeadMult - 1, `+${ma(le.bossUndeadMult - 1)}`],
          ["Alcance cuerpo a cuerpo", le.reachMult - 1, `+${ma(le.reachMult - 1)}`],
          ["Daño con poca vida", le.lowHpDamage, `+${ma(le.lowHpDamage)}`],
          ["Regeneración", le.regen, `${formatDecimal(le.regen, 2)} HP/s`],
          ["Aturdir al golpear", le.stunChance, ma(le.stunChance)],
          ["Robo de vida", le.lifesteal, ma(le.lifesteal)],
          [
            "Rapidez de casteo",
            le.castHaste,
            `${Math.round(le.castHaste * 100)} (-${ma(1 - sf(le.castHaste))})`,
          ],
        ];
      for (const [Ce, wt, ha] of Ye) {
        if (Math.abs(wt) > 1e-6) {
          Je.push([Ce, ha]);
        }
      }
      if (le.revives) {
        Je.push(["Revivir", `${le.revives}×`]);
      }
      const $t = bb(character);
      byId("cp-stats").innerHTML =
        Je.map(([Ce, wt]) => `<div class="stat-chip"><span>${translate(Ce)}</span><b>${wt}</b></div>`).join(
          "",
        ) +
        ($t
          ? `<div class="error stat-missing">${translate("¡Sin {what} no puedes atacar!", { what: translate($t) })}</div>`
          : "");
    };
  let Y = "",
    G = 0;
  const O = (I) => {
      const P = h(I);
      if (!(!P || !P.cards.length)) {
        Y = I;
        G = Math.max(0, P.cards.indexOf(null));
        A(false);
        showPanel("cp-sock");
      }
    },
    A = (I = true) => {
      var $t;
      const P = h(Y),
        X = P && ITEMS[P.itemId];
      if (!P || !X) return hidePanel("cp-sock");
      const cpSockBodyEl = byId("cp-sock-body"),
        scrollTop = I ? cpSockBodyEl.scrollTop : 0,
        pe = I
          ? ((($t = cpSockBodyEl.querySelector(".sock-cards")) == null ? undefined : $t.scrollTop) ?? 0)
          : 0,
        de = UX(X.slot),
        le = Object.entries(character.cards)
          .map(([key, value]) => ({ id: Number(key), n: value }))
          .filter(({ id, n: wt }) => {
            var ha;
            return wt > 0 && ((ha = CARDS[id]) == null ? undefined : ha.compound) === de;
          })
          .map((Ce) => ({ ...Ce, s: Wl(Ce.id, character.job) }))
          .sort((Ce, wt) => wt.s - Ce.s),
        Ge = P.cards[G],
        Pe = P.cards
          .map(
            (card, wt) =>
              `<button class="sock${wt === G ? " sel" : ""}${card ? " filled" : ""}" data-i="${wt}">${card ? `<img src="${YY(card)}"><span>${escapeHtml(fullItemName(card))}</span><small>GS ${Wl(card, character.job)}</small>` : `<span class="sock-empty">◇</span><span>${translate("Hueco {n}", { n: wt + 1 })}</span><small>${translate("vacío")}</small>`}</button>`,
          )
          .join("");
      byId("cp-sock-body").innerHTML =
        `<div class="eq-item"><img class="big" src="${itemIconUrl(P.itemId)}"><div class="eq-info">
        <div class="eq-name"><b style="color:${c(P)}">${escapeHtml(l(P))}</b>${y(m(P))}</div>${Am(P)}</div></div>
      <div class="sock-row">${Pe}</div>
      <div class="sock-hint">${Ge ? `${translate("Hueco {n}: elige otra carta para cambiarla o", { n: G + 1 })} <button class="ro-btn small" id="cp-sock-remove">${translate("Quitar carta")}</button>${P.cards.filter((card) => card).length > 1 ? ` <button class="ro-btn small" id="cp-sock-strip">${translate("Quitar todas")}</button>` : ""}` : translate("Elige la carta para el hueco {n}.", { n: G + 1 })}</div>
      <div class="box-title">${translate("Cartas para {slot}", { slot: a$(de) })}</div>
      <div class="sock-cards">${le.length ? le.map(({ id, n: wt, s: ha }) => `<div class="sock-card" data-id="${id}"><img src="${YY(id)}"><div class="cand-info"><b>${escapeHtml(fullItemName(id))}</b><small>${OX(CARDS[id].bonuses).join(" · ")}</small></div>${y(ha)}<span class="qty-tag">×${wt}</span></div>`).join("") : `<div class="empty-note">${translate("No tienes cartas que encajen en este tipo de equipo.")}</div>`}</div>`;
      cpSockBodyEl.scrollTop = scrollTop;
      if (pe) {
        cpSockBodyEl.querySelector(".sock-cards").scrollTop = pe;
      }
      cpSockBodyEl.querySelectorAll(".sock").forEach((el) => {
        el.onclick = () => {
          G = Number(el.dataset.i);
          A();
        };
      });
      cpSockBodyEl.querySelectorAll(".sock-card").forEach((el) => {
        el.onclick = () => {
          var ha;
          if (vb(character, Y, G, Number(el.dataset.id))) return;
          audio.ui("ef_coin", 0.4);
          n();
          const wt = ((ha = h(Y)) == null ? undefined : ha.cards.indexOf(null)) ?? -1;
          if (wt >= 0) {
            G = wt;
          }
          A();
          Ja();
        };
      });
      const cpSockRemoveEl = document.getElementById("cp-sock-remove");
      if (cpSockRemoveEl) {
        cpSockRemoveEl.onclick = () => {
          Xu(character, Y, G);
          n();
          A();
          Ja();
        };
      }
      const cpSockStripEl = document.getElementById("cp-sock-strip");
      if (cpSockStripEl) {
        cpSockStripEl.onclick = () => {
          fy(character, Y);
          G = 0;
          n();
          A();
          Ja();
        };
      }
    };
  byId("cp-sock-done").onclick = () => hidePanel("cp-sock");
  let _ = null,
    F = null;
  const V = () => {
      const cpInvDetailEl = byId("cp-inv-detail"),
        P = F === null ? 0 : (loadAccount().materials[F] ?? 0);
      if (F === null || !(P > 0)) {
        F = null;
        cpInvDetailEl.innerHTML = `<div class="box-title">${translate("Detalle")}</div><div class="empty-note">${translate("Selecciona un material para ver para qué sirve.")}</div>`;
        return;
      }
      const idx = BALL_FRAGMENTS.indexOf(F);
      if (idx >= 0) {
        cpInvDetailEl.innerHTML = `<div class="box-title">${translate("Detalle")}</div><div class="eq-item"><img class="big" src="${itemIconUrl(F)}"><div class="eq-info">
        <div class="eq-name"><b>${escapeHtml(itemName(F))}</b></div>
        <span class="muted">${translate("Fragmento de la {ball}", { ball: translate(Xs[idx]) })} · ${translate("tienes {n}", { n: P.toLocaleString(translate("es-ES")) })}</span>
        <div>${translate("Sale al repetir un cosmético de su bola. Con {n} se craftea un incienso en la Anfitriona del Festival.", { n: FESTIVAL_CONFIG.incense[idx] })}</div>
      </div></div>`;
        return;
      }
      cpInvDetailEl.innerHTML = `<div class="box-title">${translate("Detalle")}</div><div class="eq-item"><img class="big" src="${itemIconUrl(F)}"><div class="eq-info">
      <div class="eq-name"><b>${escapeHtml(itemName(F))}</b></div>
      <span class="muted">${translate("Mineral de refine")} · ${translate("tienes {n}", { n: P.toLocaleString(translate("es-ES")) })}</span>
      <div>${translate(mb[F] ?? "")}</div>
      <div class="muted">${translate("Para refinar, habla con el herrero Hollgrehenn en la plaza.")}</div>
    </div></div>`;
    },
    J = () => {
      byId("cp-kafra").innerHTML = Xc(Ho(), (xe) => xe.toLocaleString(translate("es-ES")));
      const cpInventoryEl = byId("cp-inventory"),
        P = character.inventory.filter((xe) => Lo(character, xe) && ITEMS[xe.itemId]),
        X = M0 ? P.filter((xe) => Ao(character, ITEMS[xe.itemId])) : P,
        Z = X.reduce((xe, At) => (At.isNew ? xe + 1 : xe), 0),
        ae = t$ && Z > 0,
        map2 = new Map();
      let de = 0;
      for (const xe of X) {
        const At = itemTier(xe);
        map2.set(xe.uid, At);
        de |= 1 << At;
      }
      const le = [];
      for (let xe = 1; xe < 31; xe++) {
        if (de & (1 << xe)) {
          le.push(xe);
        }
      }
      if (pi && !(de & (1 << pi))) {
        pi = 0;
      }
      const Ge = ae ? X.filter((xe) => xe.isNew) : X,
        Pe = pi ? Ge.filter((xe) => map2.get(xe.uid) === pi) : Ge,
        Je = (xe, At) => !xe.slots || xe.slots.includes(ITEMS[At.itemId].slot),
        Ye = k0.find((xe) => xe.id === S0) ?? k0[0],
        $t = Pe.filter((xe) => Je(Ye, xe));
      if (zd === "new") $t.reverse();
      else {
        const map3 = new Map();
        for (const Ba of $t) map3.set(Ba.uid, m(Ba));
        const At = (Ba, mo) => map3.get(mo.uid) - map3.get(Ba.uid),
          Ma = (Ba) => Ba.quality ?? 0,
          ri = (Ba) => map2.get(Ba.uid) ?? 0;
        $t.sort(
          zd === "quality"
            ? (Ba, mo) => Ma(mo) - Ma(Ba) || ri(mo) - ri(Ba) || At(Ba, mo)
            : zd === "tier"
              ? (Ba, mo) => ri(mo) - ri(Ba) || Ma(mo) - Ma(Ba) || At(Ba, mo)
              : At,
        );
      }
      const Ce = nu(character),
        materials = loadAccount().materials,
        ha = [...CG, ...BALL_FRAGMENTS].filter((xe) => materials[xe] > 0),
        jn = S0 === ZM;
      byId("cp-inv-filters").innerHTML =
        k0
          .map((xe) => {
            const len = Pe.filter((Ma) => Je(xe, Ma)).length;
            return `<button class="inv-chip${!jn && xe.id === Ye.id ? " active" : ""}" data-f="${xe.id}"${len || xe.id === "all" ? "" : " disabled"}>${translate(xe.name)} <small>${len}</small></button>`;
          })
          .join("") +
        `<button class="inv-chip${jn ? " active" : ""}" data-f="${ZM}">${translate("Materiales")} <small>${ha.length}</small></button>` +
        (jn
          ? ""
          : `<label class="inv-mine"><input type="checkbox" id="cp-only-mine"${M0 ? " checked" : ""}> ${translate("Solo mi job")}</label>`);
      byId("cp-inv-filters")
        .querySelectorAll(".inv-chip")
        .forEach((el) => {
          el.onclick = () => {
            S0 = el.dataset.f;
            J();
          };
        });
      const cpOnlyMineEl = document.getElementById("cp-only-mine");
      if (cpOnlyMineEl) {
        cpOnlyMineEl.onchange = () => {
          M0 = cpOnlyMineEl.checked;
          J();
        };
      }
      const cpInvSortEl = byId("cp-inv-sort");
      cpInvSortEl.classList.toggle("hidden", jn);
      if (!jn) {
        cpInvSortEl.innerHTML =
          `<span class="inv-sort-label">${translate("Ordenar")}</span>` +
          TG.map(
            (xe) =>
              `<button class="inv-chip${xe.id === zd ? " active" : ""}" data-s="${xe.id}">${translate(xe.name)}</button>`,
          ).join("") +
          `<label class="inv-mine${Z ? "" : " off"}"><input type="checkbox" id="cp-only-new"${ae ? " checked" : ""}${Z ? "" : " disabled"}> ${translate("Solo lo nuevo")} <small>${Z}</small></label>`;
      }
      const cpInvTierEl = byId("cp-inv-tier"),
        vl = !jn && le.length > 1;
      if ((cpInvTierEl.classList.toggle("hidden", !vl), vl)) {
        let xe = `<span class="inv-sort-label">${translate("Tier")}</span><button class="inv-chip${pi ? "" : " active"}" data-t="0">${translate("Todo")}</button>`;
        for (const At of le) {
          let Ma = 0;
          for (const ri of Ge) {
            if (map2.get(ri.uid) === At) {
              Ma++;
            }
          }
          xe += `<button class="inv-chip${pi === At ? " active" : ""}" data-t="${At}"${Ma ? "" : " disabled"}>T${At} <small>${Ma}</small></button>`;
        }
        cpInvTierEl.innerHTML = xe;
        cpInvTierEl.querySelectorAll("[data-t]").forEach((el) => {
          el.onclick = () => {
            pi = Number(el.dataset.t);
            J();
          };
        });
      }
      if (!jn) {
        cpInvSortEl.querySelectorAll("[data-s]").forEach((el) => {
          el.onclick = () => {
            zd = el.dataset.s;
            J();
          };
        });
        const cpOnlyNewEl = document.getElementById("cp-only-new");
        cpOnlyNewEl.onchange = () => {
          t$ = cpOnlyNewEl.checked;
          J();
        };
      }
      if (jn) {
        cpInventoryEl.innerHTML = ha.length
          ? ha
              .map(
                (xe) =>
                  `<div class="item-cell${F === xe ? " sel" : ""}" data-ore="${xe}"><img src="${itemIconUrl(xe)}"><span class="qty">${materials[xe]}</span></div>`,
              )
              .join("")
          : `<div class="empty-note">${translate("Sin materiales. Los minerales de refine se compran a la Kafra de la plaza.")}</div>`;
        cpInventoryEl.querySelectorAll("[data-ore]").forEach((el) => {
          el.onclick = () => {
            F = Number(el.dataset.ore);
            J();
          };
        });
        V();
        return;
      }
      if (P.length) {
        if ($t.length) {
          cpInventoryEl.innerHTML = $t
            .map((xe) => {
              const At = ITEMS[xe.itemId],
                Ma = ["item-cell"],
                ri = Ce.get(xe.uid);
              if (Jn(character, xe.uid)) {
                Ma.push("equipped");
              } else {
                if (ri) {
                  Ma.push("worn");
                }
              }
              if (At != null && At.rare) {
                Ma.push("rare");
              }
              if (xe.quality) {
                Ma.push(`q${xe.quality}`);
              }
              if (At && !Ao(character, At)) {
                Ma.push("locked");
              }
              if (_ === xe.uid) {
                Ma.push("sel");
              }
              return `<div class="${Ma.join(" ")}" data-uid="${xe.uid}"><img src="${itemIconUrl(xe.itemId)}">${xe.isNew ? E : ""}${xe.safe ? AA : ""}${TM(xe)}</div>`;
            })
            .join("");
          cpInventoryEl.querySelectorAll(".item-cell").forEach((el) => {
            el.onclick = () => {
              _ = el.dataset.uid;
              if (M(_)) {
                z();
              }
              J();
            };
          });
        } else {
          cpInventoryEl.innerHTML = `<div class="empty-note">${translate("Nada de este tipo.")}</div>`;
        }
      } else {
        cpInventoryEl.innerHTML = `<div class="empty-note">${translate("Vacío. Los minis y MVPs sueltan equipo durante la partida.")}</div>`;
      }
      ne();
    },
    ne = () => {
      var $t;
      const cpInvDetailEl = byId("cp-inv-detail"),
        P = h(_ ?? undefined),
        X = P && ITEMS[P.itemId];
      if (!P || !X || !Lo(character, P)) {
        _ = null;
        cpInvDetailEl.innerHTML = `<div class="box-title">${translate("Detalle")}</div><div class="empty-note">${translate("Selecciona un objeto para ver sus estadísticas.")}</div>`;
        return;
      }
      const Z = nu(character).get(P.uid),
        ae =
          (($t = Object.entries(character.equipped).find(([, value]) => value === P.uid)) == null
            ? undefined
            : $t[0]) ?? "",
        name = EQUIP_SLOTS.find((equipSlot) => equipSlot.gear === X.slot).name,
        de = P.cards.filter((card) => !!card).map((card) => escapeHtml(fullItemName(card))),
        le = ae
          ? `<div class="worn-note">${translate("Equipado en {slot}", { slot: u(ae).name })}</div>`
          : Z
            ? `<div class="worn-note">${translate("Lo lleva {who}. Quítaselo desde su personaje para usarlo aquí.", { who: escapeHtml(Z) })}</div>`
            : Ao(character, X)
              ? ""
              : `<div class="error">${translate("Tu job no puede usar este objeto.")}</div>`;
      cpInvDetailEl.innerHTML = `<div class="box-title">${translate("Detalle")}</div><div class="eq-item"><img class="big" src="${itemIconUrl(P.itemId)}"><div class="eq-info">
      <div class="eq-name"><b style="color:${c(P)}">${escapeHtml(l(P))}</b>${y(m(P))}</div>
      <span class="muted">${b(P)}${name}${X.rare ? ` · ★ ${translate("raro")}` : ""}${X.starter ? ` · ${translate("equipo inicial")}` : ""}${X.season ? ` · ${translate("Festival")}` : ""}</span>${wv(P)}${kv(X)}
      ${X.jobs ? `<div class="muted">${X.jobs.map((job) => jobInfo(job).name).join(", ")}</div>` : ""}
      ${p(P)}${Am(P)}
      ${P.cards.length ? `${x(P, Z ? "" : "cp-inv-sockets")}<div class="muted">${de.length ? `${translate("Cartas")}: ${de.join(", ")}` : translate("{n} huecos para cartas libres", { n: P.cards.length })}</div>` : `<div class="muted">${translate("Sin huecos para cartas.")}</div>`}
      ${le}
      ${P.safe ? `<div class="safe-note">${translate("Protegido: el vendedor no lo compra y no se puede tirar.")}</div>` : ""}
      <div class="btn-row">${isTouchDevice && rG() ? `<button class="ro-btn small" id="cp-chatlink">${translate("Al chat")}</button>` : ""}${P.cards.length && !Z ? `<button class="ro-btn small" id="cp-inv-cards">${translate("Cartas")}</button>` : ""}<button class="ro-btn small" id="cp-safe">${translate(P.safe ? "Quitar protección" : "Proteger")}</button>${Z || P.safe ? "" : `<button class="ro-btn small" id="cp-discard">${translate("Tirar")}</button>`}</div>
    </div></div>`;
      const cpChatlinkEl = document.getElementById("cp-chatlink");
      if (cpChatlinkEl) {
        cpChatlinkEl.onclick = () => lG(P.uid);
      }
      const cpInvCardsEl = document.getElementById("cp-inv-cards");
      if (cpInvCardsEl) {
        cpInvCardsEl.onclick = () => O(P.uid);
      }
      const cpInvSocketsEl = document.getElementById("cp-inv-sockets");
      if (cpInvSocketsEl) {
        cpInvSocketsEl.onclick = () => O(P.uid);
      }
      byId("cp-safe").onclick = () => {
        if (P.safe) {
          delete P.safe;
        } else {
          P.safe = true;
        }
        n();
        J();
      };
      const cpDiscardEl = document.getElementById("cp-discard");
      if (cpDiscardEl) {
        cpDiscardEl.onclick = () =>
          confirmDialog(
            translate("Tirar objeto"),
            translate("¿Tirar {what}? Las cartas encajadas vuelven a tu álbum.", {
              what: `<b>${escapeHtml(l(P))}</b>`,
            }),
            translate("Tirar"),
            () => {
              J5(character, P.uid);
              F4(P.uid);
              _ = null;
              n();
              Ja();
            },
          );
      }
    };
  let oe = null;
  const set = new Set(),
    rt = (I, P) => () => {
      if (byId(`cp-tab-${I}`).classList.contains("hidden")) {
        set.add(I);
        return;
      }
      set.delete(I);
      P();
    },
    ht = rt("cards", () => {
      const I = Object.entries(character.cards)
          .map(([key, value]) => ({ id: Number(key), n: value }))
          .filter(({ id, n: Je }) => Je > 0 && CARDS[id]),
        P = (Pe, Je) => !Pe.slot || CARDS[Je].compound === Pe.slot,
        X = x0.find((Pe) => Pe.id === e$) ?? x0[0];
      byId("cp-card-filters").innerHTML = x0
        .map((Pe) => {
          const len = I.filter((Ye) => P(Pe, Ye.id)).length;
          return `<button class="inv-chip${Pe.id === X.id ? " active" : ""}" data-f="${Pe.id}"${len || Pe.id === "all" ? "" : " disabled"}>${translate(Pe.name)} <small>${len}</small></button>`;
        })
        .join("");
      byId("cp-card-filters")
        .querySelectorAll(".inv-chip")
        .forEach((el) => {
          el.onclick = () => {
            e$ = el.dataset.f;
            ht();
          };
        });
      const Z = I.filter((Pe) => P(X, Pe.id)).sort(
          (Pe, Je) => Wl(Je.id, character.job) - Wl(Pe.id, character.job),
        ),
        cpCardsEl = byId("cp-cards");
      if (I.length) {
        if (Z.length) {
          cpCardsEl.innerHTML = Z.map(
            ({ id, n: Je }) =>
              `<div class="item-cell card-cell${oe === id ? " sel" : ""}" data-card="${id}"><img src="${YY(id)}"><span class="qty">${Je}</span></div>`,
          ).join("");
          cpCardsEl.querySelectorAll(".item-cell").forEach((el) => {
            el.onclick = () => {
              oe = Number(el.dataset.card);
              ht();
            };
          });
        } else {
          cpCardsEl.innerHTML = `<div class="empty-note">${translate("Nada de este tipo.")}</div>`;
        }
      } else {
        cpCardsEl.innerHTML = `<div class="empty-note">${translate("Sin cartas. Cada monstruo puede soltar la suya.")}</div>`;
      }
      const cpCardDetailEl = byId("cp-card-detail"),
        de = oe !== null ? CARDS[oe] : undefined,
        le = oe !== null ? (character.cards[oe] ?? 0) : 0,
        Ge =
          oe !== null
            ? character.inventory
                .filter((Pe) => Lo(character, Pe))
                .reduce((Pe, Je) => Pe + Je.cards.filter((card) => card === oe).length, 0)
            : 0;
      if (!de || oe === null || (!le && !Ge)) {
        oe = null;
        cpCardDetailEl.innerHTML = `<div class="box-title">${translate("Detalle")}</div><div class="empty-note">${translate("Selecciona una carta para ver lo que da.")}</div>`;
        return;
      }
      cpCardDetailEl.innerHTML = `<div class="box-title">${translate("Detalle")}</div><div class="eq-item"><img class="card-art" src="${YY(oe)}"><div class="eq-info">
      <div class="eq-name"><b>${escapeHtml(fullItemName(oe))}</b>${y(Wl(oe, character.job))}</div>
      <span class="muted">${translate("Se encaja en")}: ${a$(de.compound)}</span>${AM(oe, le)}
      ${g(de.bonuses)}
      <div class="muted">${translate("Tienes {n} en el álbum", { n: le })}${Ge ? ` · ${translate("{n} encajadas", { n: Ge })}` : ""}</div>
      <div class="muted">${translate("Se encajan desde Equipo, con «Añadir cartas».")}</div>
    </div></div>`;
    });
  let Me = null;
  const fe = (I) =>
      STAGES.filter((P) => {
        const X = STAGE_SCRIPTS[P.id];
        return (
          X &&
          !X.story &&
          (X.waves.some((wave) => wave.pool.includes(I)) || X.bosses.some((boss) => boss.id === I))
        );
      }).map((P) => translate(P.name)),
    De = rt("pets", () => {
      var Je;
      const I = Bc(),
        P = (Ye) => !!I.pets[Ye],
        X = N_(I);
      byId("cp-pet-count").textContent = `${X.filter((Ye) => P(Ye.id)).length}/${X.length}`;
      byId("cp-pets").innerHTML = X.map((Ye) => {
        const $t = P(Ye.id),
          Ce = $t ? monsterIconUrl(Wo(oo(Ye.id, I))) : "",
          wt =
            $t && Ce
              ? `<img class="pet-pic" src="${Ce}" alt="">`
              : `<img src="${itemIconUrl(Ye.egg)}" alt="">`;
        return `<div class="item-cell pet-cell${$t ? "" : " locked"}${Me === Ye.id ? " sel" : ""}${character.pet === Ye.id && $t ? " equipped" : ""}" data-pet="${Ye.id}" title="${escapeHtml(petName(Ye.id))}">${wt}</div>`;
      }).join("");
      byId("cp-pets")
        .querySelectorAll(".pet-cell")
        .forEach((el) => {
          el.onclick = () => {
            Me = el.dataset.pet;
            De();
          };
        });
      const cpPetDetailEl = byId("cp-pet-detail"),
        ae = Me ? $n[Me] : undefined;
      if (!ae) {
        cpPetDetailEl.innerHTML = `<div class="box-title">${translate("Detalle")}</div><div class="empty-note">${translate("Los pets son de la cuenta: su huevo cae de su monstruo y cada personaje lleva uno, que le sigue en partida y le da su bonus.")}</div>`;
        return;
      }
      const pe = I.pets[ae.id],
        de = monsterIconUrl(Wo(pe ? oo(ae.id, I) : ae.id), 1.5),
        kills = accountStats().kills,
        Ge = ae.secret
          ? translate("Pet única: no sale de ningún huevo ni de ninguna evolución.")
          : ae.from
            ? translate("Evoluciona de {pet}: con {pet} en Leal y {m} vencido {n} veces.", {
                pet: petName(ae.from),
                m: petName(ae.id),
                n: Si,
              })
            : translate("Su huevo cae de {m} ({where}).", { m: petName(ae.id), where: fe(ae.id).join(", ") });
      let Pe;
      if (pe) {
        const Ye = N5(pe.intimacy),
          $t = tl.find((ha) => ha.min > pe.intimacy),
          Ce = Math.round((pe.intimacy / fb) * 100),
          wt = ae.acc
            ? pe.acc
              ? `<div class="pet-acc"><img src="${itemIconUrl(ae.acc)}" alt=""><span>${escapeHtml(itemName(ae.acc))} <small>(${translate("bonus ×{m}", { m: formatDecimal(gn, 1) })})</small></span></div>`
              : `<div class="pet-acc off"><img src="${itemIconUrl(ae.acc)}" alt=""><span>${escapeHtml(itemName(ae.acc))} <small>${translate(pe.intimacy >= gb ? "Lo vende la Cuidadora de pets de la plaza (bonus ×{m})." : "En Cordial, la Cuidadora de pets de la plaza te venderá su accesorio (bonus ×{m}).", { m: formatDecimal(gn, 1) })}</small></span></div>`
            : "";
        Pe = `<div class="muted">${translate("Intimidad")}: <b>${translate(Ye.name)}</b>${$t ? ` · ${translate("{tier} en {n}", { tier: translate($t.name), n: $t.min })}` : ""}</div>
        <div class="chr-bar"><span style="width:${Ce}%"></span><em>${pe.intimacy} / ${fb}</em></div>
        ${g(F5(ae.id, I))}
        ${Ye.mult < 1 ? `<div class="muted">${translate("En Leal")}: ${vu(ae.id, pe.acc ? gn : 1).join(" · ")}</div>` : ""}
        ${wt}
        <div class="muted">${translate("Gana intimidad jugando partidas con él.")}</div>
        <div class="btn-row"><button class="ro-btn small${character.pet === ae.id ? "" : " primary"}" data-pet-use>${character.pet === ae.id ? translate("Dejar en casa") : translate("Llevar")}</button></div>`;
      } else {
        const Ye = ae.from ? kw(ae.id, kills, I) : "";
        Pe = `<div class="muted">${translate("Al salir del huevo (Neutral)")}: ${vu(ae.id, tl[0].mult).join(" · ")}</div>
        <div class="muted">${translate("En Leal")}: ${vu(ae.id, 1).join(" · ")}</div>
        ${ae.from ? `<div class="muted">${Ye ? `${Ye} ` : ""}${translate("Se evoluciona con la Cuidadora de pets de la plaza.")}</div>` : ""}`;
      }
      cpPetDetailEl.innerHTML = `<div class="box-title">${translate("Detalle")}</div><div class="eq-item"><div class="pet-portrait${pe ? "" : " locked"}">${de ? `<img src="${de}" alt="">` : ""}</div><div class="eq-info">
      <div class="eq-name"><b>${escapeHtml(petName(ae.id))}</b>${pe ? `<span class="gs">GS <b>${U5(ae.id, character.job)}</b></span>` : ""}</div>
      <span class="muted">${Ge}</span>
      ${Pe}
    </div></div>`;
      if ((Je = cpPetDetailEl.querySelector("[data-pet-use]")) != null) {
        Je.addEventListener("click", () => {
          character.pet = character.pet === ae.id ? undefined : ae.id;
          audio.ui("ef_blessing", 0.3);
          n();
          De();
          zh();
        });
      }
    });
  let he = "head_top";
  const He = EQUIP_VISUAL_SLOTS.filter((equipVisualSlot) =>
    Object.values(HEADGEAR).some((value) => value.slot === equipVisualSlot),
  );
  let zt;
  const la = (I) => {
      var P;
      if (!zt) {
        zt = new Set();
        for (const X of STAGES) {
          for (const monster of X.monsters) zt.add(monster);
          for (const Z of X.minis) zt.add(Z.id);
          zt.add(X.mvp.id);
        }
      }
      return (P = HEADGEAR[I].drop) == null ? undefined : P.find((X) => zt.has(X));
    },
    ii = (I) => {
      const P = HEADGEAR[I];
      return !!(P.tower || P.kills || P.ball !== undefined || (P.drop && la(I)));
    };
  let us;
  const Q1 = (I) => EQUIP_SLOTS.find((equipSlot) => equipSlot.id === I).name,
    Z1 = (I) => {
      var X;
      const P = HEADGEAR[I];
      if (P.slot === "weapon") {
        const Z = (X = zo(character).find((ae) => ae.slot === "weapon")) == null ? undefined : X.def;
        if ((Z == null ? undefined : Z.wtype) !== P.wtype)
          return translate("Se ve con un arma de tipo {w} equipada.", { w: LQ(P.wtype) });
        if (character.equipped.shield && !Dc(character))
          return translate("No se ve llevando un arma en cada mano.");
      } else if (P.slot === "shield" && !Dc(character)) return translate("Se ve con un escudo equipado.");
      return aJ(P.slot.startsWith("head") ? "head" : P.slot, kP(Cn(character)), character.look.gender, I)
        ? null
        : translate("No tiene aspecto para tu job.");
    },
    B3 = (I) => {
      var pe, de;
      const P = HEADGEAR[I];
      if (P.tower)
        return translate("Se consigue al superar el piso {n} de la Endless Tower.", { n: P.tower });
      if (P.ball !== undefined)
        return translate("Sale en la {ball}: ábrela con la Anfitriona del Festival de la plaza.", {
          ball: translate(Xs[P.ball]),
        });
      if (P.drop) {
        const le = la(I);
        return le
          ? translate("Se consigue al conseguir la pieza: la suelta {m}.", {
              m: translate(((pe = MONSTERS[le]) == null ? undefined : pe.name) ?? le),
            })
          : "";
      }
      if (!P.kills) return "";
      const kills = accountStats().kills,
        Z = P.kills.reduce((le, Ge) => le + (kills[Ge] ?? 0), 0),
        ae =
          P.kills.length > 1
            ? "Tarou"
            : (((de = MONSTERS[P.kills[0]]) == null ? undefined : de.name) ?? P.kills[0]);
      return translate("Logro del Cronista: mata {n} veces a {m} (llevas {k}).", {
        n: DX,
        m: translate(ae),
        k: Math.min(Z, DX),
      });
    },
    yl = rt("cos", () => {
      var bl;
      oC();
      FX(character.inventory);
      const I = ownedCosmetics(),
        P = jX(character.id);
      let X = 0;
      for (const key in HEADGEAR) {
        if (I.has(+key) || ii(+key)) {
          X++;
        }
      }
      byId("cp-cos-count").textContent = `${I.size}/${X}`;
      byId("cp-cos-filters").innerHTML = He.map((mt) => {
        const len = [...I].filter((vl) => HEADGEAR[vl].slot === mt).length;
        return `<button class="inv-chip${mt === he ? " active" : ""}" data-s="${mt}">${Q1(mt)} <small>${len}</small></button>`;
      }).join("");
      byId("cp-cos-filters")
        .querySelectorAll(".inv-chip")
        .forEach((el) => {
          el.onclick = () => {
            he = el.dataset.s;
            us = undefined;
            yl();
          };
        });
      const Z = P[he] ?? null;
      if (us === undefined) {
        us = Z;
      }
      const ae = Qs(character, {})[
          {
            head_top: "headTop",
            head_mid: "headMid",
            head_low: "headLow",
            weapon: "weapon",
            shield: "shield",
          }[he]
        ],
        pe = (mt, Pn, vl, xe = "") =>
          `<div class="item-cell cos-cell${String(us) === mt ? " sel" : ""}${String(Z) === mt ? " equipped" : ""}${xe}" data-cos="${mt}" title="${escapeHtml(vl)}">${Pn}</div>`,
        de = [
          pe(
            "null",
            ae ? `<img src="${itemIconUrl(ae)}" alt="">` : '<span class="cos-mark">—</span>',
            translate("Tu equipo"),
          ),
        ];
      if (HEAD_SLOTS.includes(he)) {
        de.push(pe(String(ef), '<span class="cos-mark">✕</span>', translate("Ocultar")));
      }
      const le = Object.keys(HEADGEAR)
        .map(Number)
        .filter((mt) => HEADGEAR[mt].slot === he);
      for (const mt of le) {
        if (I.has(mt)) {
          de.push(
            pe(String(mt), `<img src="${itemIconUrl(mt)}" alt="">`, itemName(mt), Z1(mt) ? " locked" : ""),
          );
        }
      }
      for (const mt of le) {
        if (!I.has(mt) && ii(mt)) {
          de.push(pe(String(mt), `<img src="${itemIconUrl(mt)}" alt="">`, itemName(mt), " locked cos-todo"));
        }
      }
      byId("cp-cos").innerHTML = de.join("");
      byId("cp-cos")
        .querySelectorAll(".cos-cell")
        .forEach((el) => {
          el.onclick = () => {
            const cos = el.dataset.cos;
            us = cos === "null" ? null : Number(cos);
            yl();
          };
        });
      const Ge = us ?? null,
        Pe =
          Ge === null ? translate("Tu equipo") : Ge === ef ? translate("Ocultar") : escapeHtml(itemName(Ge)),
        Je = !Ge || I.has(Ge),
        Ye = Je ? (Ge ? Z1(Ge) : null) : B3(Ge),
        $t = Ge ? (HEADGEAR[Ge].covers ?? []).map(Q1) : [],
        Ce =
          Ge === null
            ? ae
              ? escapeHtml(itemName(ae))
              : translate("Nada equipado")
            : Ge === ef
              ? translate("No se dibuja la pieza que lleves en esa ranura.")
              : [$t.length ? translate("Tapa también: {s}.", { s: $t.join(", ") }) : "", Ye ?? ""]
                  .filter(Boolean)
                  .join(" "),
        wt = Ge === Z,
        ha = Je && !wt,
        jn = I.size ? "" : `<div class="empty-note">${translate("Aún no tienes cosméticos.")}</div>`;
      byId("cp-cos-detail").innerHTML =
        `<div class="eq-name"><b>${Pe}</b></div>${Ce ? `<div class="muted">${Ce}</div>` : ""}
      <div class="btn-row"><button class="ro-btn small${ha ? " primary" : ""}" data-cos-use${ha ? "" : " disabled"}>${wt ? translate("Puesto") : translate("Ponérselo")}</button></div>
      ${jn}${isDevTools() ? '<div class="btn-row dev-jobs"><span class="muted">dev:</span><button class="ro-btn small" data-cos-dev>Dar todos</button></div>' : ""}<div class="muted">${translate("Los cosméticos solo cambian cómo se ve: las estadísticas son las de tu equipo. Son de la cuenta y no se comercian.")}</div>`;
      byId("cp-cos-detail").querySelector("[data-cos-use]").onclick = () => {
        IX(character.id, he, Ge);
        audio.ui("ef_blessing", 0.3);
        yl();
      };
      if ((bl = byId("cp-cos-detail").querySelector("[data-cos-dev]")) != null) {
        bl.addEventListener("click", () => {
          zO(Object.keys(HEADGEAR).map(Number));
          yl();
        });
      }
      Wh(Kb(P, he, Ge));
    }),
    Fh = (I, P) => {
      let X = false;
      for (let Z = 0; Z < Math.abs(P); Z++) {
        if (P > 0 && _J(character.level, character.stats, I)) character.stats[I]++;
        else if (P < 0 && character.stats[I] > nU) character.stats[I]--;
        else break;
        X = true;
      }
      if (X) {
        audio.ui(P > 0 ? "ef_blessing" : "player_clothes", 0.25);
        n();
        r();
        zh(Math.sign(P));
        z();
      }
    };
  let map = new Map();
  const zh = (I = 0) => {
      const P = L(),
        X = cU(character.level, character.stats);
      byId("cp-prim-left").textContent = String(X);
      byId("cp-radar").innerHTML = AG(character.stats, P);
      const cpPrimEl = byId("cp-prim");
      cpPrimEl.innerHTML = STAT_DEFS.map(({ id, name, desc }) => {
        const Pe = character.stats[id],
          Je = P[id] - Pe,
          Ye = Pe < rU ? NP(Pe) : 0;
        return `<div class="prim-row" title="${escapeHtml(desc)}"><b class="prim-name">${name}</b><span class="prim-val">${Pe}${Je ? `<span class="prim-bonus"> +${Je}</span>` : ""}</span>
        <button class="prim-btn" data-s="${id}" data-d="-1" ${Pe > nU ? "" : "disabled"}>−</button>
        <button class="prim-btn" data-s="${id}" data-d="1" ${_J(character.level, character.stats, id) ? "" : "disabled"}>+</button>
        <span class="prim-cost">${Ye ? `${translate("coste")} ${Ye}` : translate("máx.")}</span></div>`;
      }).join("");
      cpPrimEl.querySelectorAll(".prim-btn").forEach((el) => {
        const le = el.dataset.s,
          Ge = Number(el.dataset.d);
        el.onclick = () => Fh(le, Ge);
        el.oncontextmenu = (ev) => {
          ev.preventDefault();
          Fh(le, Ge * 10);
        };
      });
      const ae = zA(P),
        pe = I > 0 ? "up" : "down";
      byId("cp-derived").innerHTML = ae
        .map(([de, le]) =>
          I !== 0 && map.has(de) && map.get(de) !== le
            ? `<span class="hit ${pe}">${translate(de)}</span><b class="hit ${pe}">${I > 0 ? "▲" : "▼"} ${le}</b>`
            : `<span>${translate(de)}</span><b>${le}</b>`,
        )
        .join("");
      map = new Map(ae);
    },
    tooltipEl = byId("tooltip"),
    Kg = (I, ev) => {
      tooltipEl.innerHTML = zf(character, I);
      tooltipEl.classList.remove("hidden");
      const X = Xi(),
        Z = Math.min(window.innerWidth - 270 * X, ev.clientX + 14);
      tooltipEl.style.left = `${Z / X}px`;
      tooltipEl.style.top = `${Math.min(window.innerHeight - 120 * X, ev.clientY + 14) / X}px`;
    },
    po = () => {
      tooltipEl.classList.add("hidden");
      tooltipEl.classList.remove("talent-pop");
      document.removeEventListener("pointerdown", tk);
      window.removeEventListener("keydown", ak, true);
      document.querySelectorAll("#cp-trees .talent.picked").forEach((el) => el.classList.remove("picked"));
    },
    Vg = (I, P) =>
      (
        P > 0
          ? !canLearnTalent(I, character.job, character.jobLevel, character.talents, Mv(character))
          : !jQ(I, character.talents)
      )
        ? false
        : ((character.talents[I.id] = (character.talents[I.id] ?? 0) + P),
          character.talents[I.id] <= 0 && delete character.talents[I.id],
          P > 0 && audio.ui("ef_blessing", 0.3),
          n(),
          r(),
          Uh(),
          z(),
          zh(),
          true),
    ek = (I) => {
      const el = byId("cp-trees").querySelector(`.talent[data-t="${I.id}"]`);
      if (!el) return po();
      const X = character.talents[I.id] ?? 0;
      tooltipEl.innerHTML = `${zf(character, I)}<div class="tp-btns">
      <button class="ro-btn" data-d="-1" ${jQ(I, character.talents) ? "" : "disabled"}>−</button>
      <span>${X}/${I.maxRank}</span>
      <button class="ro-btn primary" data-d="1" ${canLearnTalent(I, character.job, character.jobLevel, character.talents, Mv(character)) ? "" : "disabled"}>+</button></div>`;
      tooltipEl.classList.add("talent-pop");
      tooltipEl.classList.remove("hidden");
      tooltipEl.querySelectorAll(".tp-btns button").forEach((el2) => {
        el2.onclick = () => {
          if (Vg(I, Number(el2.dataset.d))) {
            ek(I);
          }
        };
      });
      const Z = Xi(),
        rect = el.getBoundingClientRect(),
        pe = tooltipEl.offsetWidth * Z,
        de = tooltipEl.offsetHeight * Z,
        le = Math.max(8, Math.min(window.innerWidth - pe - 8, rect.left + rect.width / 2 - pe / 2)),
        Ge = rect.bottom + 8,
        Pe = Ge + de <= window.innerHeight - 8 ? Ge : Math.max(8, rect.top - 8 - de);
      tooltipEl.style.left = `${le / Z}px`;
      tooltipEl.style.top = `${Pe / Z}px`;
      byId("cp-trees")
        .querySelectorAll(".talent.picked")
        .forEach((el2) => el2.classList.remove("picked"));
      el.classList.add("picked");
      document.addEventListener("pointerdown", tk);
      window.addEventListener("keydown", ak, true);
    },
    tk = (I) => {
      var X;
      const target = I.target;
      if (!tooltipEl.contains(target) && !((X = target.closest) != null && X.call(target, ".talent"))) {
        po();
      }
    },
    ak = (I) => {
      if (I.key === "Escape") {
        I.stopImmediatePropagation();
        po();
      }
    };
  let Hh = 0,
    Gh = null;
  const D3 = (I) => {
      po();
      confirmDialog(
        translate("Especialización"),
        translate(
          "¿Especializarte en <b>{branch}</b>? Solo podrás poner puntos en esa rama de {job}: suma sus 2 skills. Para cambiarla, reiníciala en este panel ({price} Puntos Kafra).",
          {
            branch: TALENT_TREES[character.job][I].name,
            job: jobName(jobInfo(character.job), character.look.gender),
            price: Sb,
          },
        ),
        translate("Elegir"),
        () => {
          character.spec = I;
          n();
          Hh = I;
          Gh = { pick: I };
          audio.ui("ef_blessing", 0.4);
          Ja();
        },
      );
    },
    N3 = (el) => {
      const P = Gh;
      Gh = null;
      if (P) {
        el.querySelectorAll(".tree-col").forEach((el2, Z) => {
          var el3, el4;
          if (P.reset !== undefined) {
            if (Z !== P.reset) {
              if ((el3 = el2.querySelector(".tree-wrap")) != null) {
                el3.insertAdjacentHTML("beforeend", OA("opening"));
              }
            }
            return;
          }
          if (Z !== P.pick) {
            el2.classList.add("locking");
            if ((el4 = el2.querySelector(".spec-lock")) != null) {
              el4.classList.add("lock-in");
            }
            return;
          }
          el2.classList.add("unlocking");
          const el5 = el2.querySelector(".tree-wrap");
          if (!el5) return;
          const rect = el2.getBoundingClientRect(),
            rect2 = el5.getBoundingClientRect(),
            le = rect2.left - rect.left + rect2.width / 2,
            Ge = rect2.top - rect.top + Math.min(rect2.height / 2, PG),
            Pe = wG(el2, el, le, Ge);
          el2.querySelectorAll(".talent").forEach(($t) => {
            const rect3 = $t.getBoundingClientRect();
            $t.style.animationDelay = `${vG(Math.hypot(rect3.left + rect3.width / 2 - rect.left - le, rect3.top + rect3.height / 2 - rect.top - Ge), Pe).toFixed(2)}s`;
          });
        });
      }
    },
    Uh = () => {
      const cpTreesEl = byId("cp-trees"),
        P = o === Iu && Wd(character.job).length < 2;
      cpTreesEl.innerHTML =
        qG(character, P ? Iu : i()) + (P ? _G(character, Hh) : FA(character, Hh, false, i())) + IG(character);
      byId("cp-reset").closest(".cp-reset-row").classList.toggle("hidden", P);
      byId("cp-spec-reset").classList.toggle(
        "hidden",
        P || i() !== character.job || (jobInfo(character.job).rank ?? 1) < 2 || character.spec === undefined,
      );
      cpTreesEl.querySelectorAll(".spec-btn").forEach((el) => {
        el.onclick = () => D3(Number(el.dataset.spec));
        if (el.scrollWidth > el.clientWidth) {
          el.textContent = translate("Especializarse");
        }
      });
      N3(cpTreesEl);
      cpTreesEl.querySelectorAll(".tree-job").forEach((el) => {
        el.onclick = () => {
          o = el.dataset.job;
          po();
          r();
          Uh();
        };
      });
      cpTreesEl.querySelectorAll("[data-devjob]").forEach((el) => {
        el.onclick = () => {
          const devjob = el.dataset.devjob;
          if (devjob === "@max") {
            character.jobLevel = maxJobLevel(character.job);
          } else {
            Aw(character, devjob === "@none" ? null : devjob);
          }
          o = "";
          n();
          Vh = "";
          Wh();
          Ja();
        };
      });
      cpTreesEl.querySelectorAll(".tree-tab").forEach((el) => {
        el.onclick = () => {
          Hh = Number(el.dataset.b);
          po();
          Uh();
        };
      });
      cpTreesEl.querySelectorAll(".talent").forEach((el) => {
        const Z = TALENTS[el.dataset.t];
        if (isTouchDevice) {
          el.onclick = () => ek(Z);
          return;
        }
        el.onmousemove = (ae) => Kg(Z, ae);
        el.onmouseleave = po;
        el.onclick = (ae) => {
          Vg(Z, 1);
          Kg(Z, ae);
        };
        el.oncontextmenu = (ev) => {
          ev.preventDefault();
          if (Vg(Z, -1)) {
            Kg(Z, ev);
          }
        };
      });
    },
    sk = (I) => {
      document
        .querySelectorAll("#charpanel .tab-btn")
        .forEach((el) => el.classList.toggle("active", el.dataset.tab === I));
      byId("cp-tab-equip").classList.toggle("hidden", I !== "equip");
      byId("cp-tab-inv").classList.toggle("hidden", I !== "inv");
      byId("cp-tab-cards").classList.toggle("hidden", I !== "cards");
      byId("cp-tab-pets").classList.toggle("hidden", I !== "pets");
      byId("cp-tab-cos").classList.toggle("hidden", I !== "cos");
      byId("cp-tab-stats").classList.toggle("hidden", I !== "stats");
      byId("cp-tab-talents").classList.toggle("hidden", I !== "talents");
      byId("cp-points").style.visibility = I === "talents" ? "" : "hidden";
      byId("cp-stat-points").style.visibility = I === "stats" ? "" : "hidden";
      po();
      hidePanel("cp-sock");
      if (I === "cards" && set.has("cards")) {
        ht();
      }
      if (I === "pets" && set.has("pets")) {
        De();
      }
      Xg = I === "equip" ? byId("cp-avatar") : I === "cos" ? byId("cp-cos-avatar") : null;
      ud = -1;
      if (I === "cos") {
        us = undefined;
        yl();
      } else {
        Wh();
      }
      Jo(`panel: ${I}`);
    };
  document.querySelectorAll("#charpanel .tab-btn").forEach((el) => (el.onclick = () => sk(el.dataset.tab)));
  const Ya = (I) =>
      [...document.querySelectorAll(I)].filter(
        (P) => !P.closest(".hidden") && P.getClientRects().length > 0 && !P.disabled,
      ),
    nk = () => {
      var el;
      return (el = document.querySelector("#charpanel .tab-btn.active")) == null ? undefined : el.dataset.tab;
    },
    ld = () => document.querySelector(`#charpanel .equip-slot[data-slot="${Da}"]`),
    ok = () => (q !== j && ((q = j), D()), focusIf(ld()), true),
    Kh = (el) => (
      el.dataset.slot !== Da && ((Da = el.dataset.slot), (q = j = null), z()),
      focusIf(ld()),
      true
    ),
    O3 = (I, el) => {
      var X;
      if (el != null && el.classList.contains("equip-slot")) {
        if (I.kind === "move") {
          const Z = Un(Ya("#charpanel .equip-slot"), el, I.dx, I.dy);
          return Z ? Kh(Z) : (I.dx > 0 && focusIf(Ya("#cp-eq-list .cand")[0]), true);
        }
        if (I.kind === "A") {
          Kh(el);
          focusIf(Ya("#cp-eq-list .cand")[0] ?? ld());
          return true;
        }
        if (I.kind === "X") {
          if ((X = document.getElementById("cp-unequip")) != null) {
            X.click();
          }
          focusIf(ld());
          return true;
        }
        if (I.kind === "Y") {
          const Z = h(character.equipped[Da]);
          if (Z != null && Z.cards.length) {
            O(Z.uid);
          }
          return true;
        }
        return false;
      }
      if (el != null && el.closest("#cp-eq-list")) {
        const el2 = el.closest(".cand");
        if (I.kind === "move")
          return I.dx < 0
            ? ok()
            : (I.dy && el2 && focusIf(Un(Ya("#cp-eq-list .cand"), el2, 0, I.dy) ?? el2), true);
        if (I.kind === "A") {
          if (el2 && !el2.classList.contains("worn")) {
            B(el2.dataset.uid);
            focusIf(ld());
          }
          return true;
        }
        if (I.kind === "B") return ok();
      }
      if (el && I.kind === "move") {
        const el2 = Un(Ya("#charpanel .equip-slot, #charpanel button, #charpanel .cand"), el, I.dx, I.dy);
        if (el2 != null && el2.classList.contains("equip-slot")) return Kh(el2);
      }
      return false;
    },
    Wg = (el) =>
      el
        ? (el.querySelector('.prim-btn[data-d="1"]:not(:disabled)') ??
          el.querySelector('.prim-btn[data-d="-1"]:not(:disabled)'))
        : null,
    F3 = (I, P) => {
      const el = P == null ? undefined : P.closest("#cp-prim .prim-row");
      if (!el) return false;
      const Z = el.querySelector(".prim-btn").dataset.s,
        ae = () => {
          var pe;
          return focusIf(
            Wg(
              (pe = document.querySelector(`#cp-prim .prim-btn[data-s="${Z}"]`)) == null
                ? undefined
                : pe.closest(".prim-row"),
            ) ?? undefined,
          );
        };
      if (I.kind === "move" && I.dx) {
        Fh(Z, I.dx);
        ae();
        return true;
      }
      if (I.kind === "move") {
        const pe = [...document.querySelectorAll("#cp-prim .prim-row")];
        for (let de = pe.indexOf(el) + I.dy; de >= 0 && de < pe.length; de += I.dy) {
          const le = Wg(pe[de]);
          if (le) {
            focusIf(le);
            return true;
          }
        }
        return false;
      }
      return I.kind === "A" || I.kind === "X" ? (Fh(Z, I.kind === "X" ? 10 : 1), ae(), true) : false;
    },
    ir = {
      inv: ["#cp-inventory", "#cp-inv-detail"],
      cards: ["#cp-cards", "#cp-card-detail"],
      pets: ["#cp-pets", "#cp-pet-detail"],
      cos: ["#cp-cos", "#cp-cos-detail"],
    },
    z3 = (I, el, X) => {
      const [Z, ae] = ir[X],
        pe = () => document.querySelector(`${Z} .item-cell.sel`);
      if (el != null && el.matches(".item-cell") && el.closest(Z)) {
        if (I.kind === "move") {
          const de = Un(Ya(`${Z} .item-cell`), el, I.dx, I.dy);
          return de ? (de.click(), focusIf(pe() ?? de), true) : false;
        }
        return I.kind === "A"
          ? (el.classList.contains("sel") || el.click(), focusIf(Ya(`${ae} button`)[0] ?? pe()), true)
          : false;
      }
      if (el != null && el.closest(ae) && I.kind === "B") {
        focusIf(pe());
        return true;
      }
      if (el && I.kind === "move" && !el.closest(ae)) {
        const de = Un(Ya("#charpanel .item-cell, #charpanel button, #charpanel input"), el, I.dx, I.dy);
        if (de != null && de.matches(".item-cell") && de.closest(Z)) {
          de.click();
          focusIf(pe() ?? de);
          return true;
        }
      }
      return false;
    },
    H3 = (el) => {
      const P = nk(),
        X = [["B", "Cerrar"]];
      if (P === "equip" && el != null && el.classList.contains("equip-slot")) {
        const Z = h(character.equipped[Da]);
        return [
          ["A", "Piezas"],
          ...(Z ? [["X", "Quitar"]] : []),
          ...(Z != null && Z.cards.length ? [["Y", "Cartas"]] : []),
          ...X,
        ];
      }
      if (P === "equip" && el != null && el.closest("#cp-eq-list")) {
        const el2 = el.closest(".cand");
        return [
          ...(el2 && !el2.classList.contains("worn") ? [["A", "Equipar"]] : []),
          ["↑/↓", "Comparar"],
          ["B", "Volver"],
        ];
      }
      if (P === "stats" && el != null && el.closest("#cp-prim .prim-row"))
        return [["←/→", "−1 / +1"], ["X", "+10"], ...X];
      if (P === "talents" && el != null && el.classList.contains("talent"))
        return [["A", "Subir"], ["X", "Bajar"], ...X];
      if (P && ir[P]) {
        const [Z, ae] = ir[P];
        if (el != null && el.matches(".item-cell") && el.closest(Z))
          return [...(Ya(`${ae} button`).length ? [["A", "Acciones"]] : []), ...X];
        if (el != null && el.closest(ae))
          return [
            ["A", "Elegir"],
            ["B", "Volver"],
          ];
      }
      return null;
    },
    G3 = (I) => {
      if (I === "equip") {
        const P = Ya("#charpanel .equip-slot")[0];
        return P ? Kh(P) : false;
      }
      if (I && ir[I]) {
        const el = Ya(`${ir[I][0]} .item-cell`)[0];
        return el
          ? (el.classList.contains("sel") || el.click(),
            focusIf(document.querySelector(`${ir[I][0]} .item-cell.sel`) ?? el),
            true)
          : false;
      }
      if (I === "stats") {
        const P = [...document.querySelectorAll("#cp-prim .prim-row")].map(Wg).find(Boolean);
        if (P) {
          focusIf(P);
        }
        return !!P;
      }
      if (I === "talents") {
        const P = Ya("#cp-trees .talent")[0];
        if (P) {
          focusIf(P);
        }
        return !!P;
      }
      return false;
    };
  ro(
    "charpanel",
    (I) => {
      const focused = I.focused,
        X = nk();
      return I.kind === "enter"
        ? G3(X)
        : X === "equip"
          ? O3(I, focused)
          : X === "stats"
            ? F3(I, focused)
            : X && ir[X]
              ? z3(I, focused, X)
              : false;
    },
    H3,
  );
  const cd = () => document.querySelector("#cp-sock-body .sock.sel");
  ro(
    "cp-sock",
    (I) => {
      var X;
      const focused = I.focused;
      if (focused != null && focused.classList.contains("sock")) {
        if (I.kind === "move" && I.dx) {
          const Z = Un(Ya("#cp-sock-body .sock"), focused, I.dx, 0);
          if (Z) {
            Z.click();
            focusIf(cd());
          }
          return true;
        }
        if ((I.kind === "move" && I.dy > 0) || I.kind === "A") {
          const Z = Ya("#cp-sock-body .sock-card")[0];
          return Z ? (focusIf(Z), true) : I.kind === "A";
        }
        return I.kind === "X"
          ? ((X = document.getElementById("cp-sock-remove")) == null || X.click(), focusIf(cd()), true)
          : false;
      }
      if (focused != null && focused.classList.contains("sock-card")) {
        if (I.kind === "move" && I.dy) {
          focusIf(Un(Ya("#cp-sock-body .sock-card"), focused, 0, I.dy) ?? (I.dy < 0 ? cd() : focused));
          return true;
        }
        if (I.kind === "A") {
          focused.click();
          focusIf(cd());
          return true;
        }
        if (I.kind === "B") {
          focusIf(cd());
          return true;
        }
      }
      return false;
    },
    (el) =>
      el != null && el.classList.contains("sock")
        ? [
            ["←/→", "Hueco"],
            ["A", "Cartas"],
            ...(el.classList.contains("filled") ? [["X", "Quitar carta"]] : []),
            ["B", "Cerrar"],
          ]
        : el != null && el.classList.contains("sock-card")
          ? [
              ["A", "Encajar"],
              ["B", "Volver"],
            ]
          : null,
  );
  let dd = null,
    Vh = "",
    Xg = null,
    ud = -1;
  const Wh = async (I) => {
    const P = Qs(character, I),
      json = JSON.stringify(P);
    if (json === Vh) return;
    Vh = json;
    const Z = await nJ(Cn(character), character.look, P);
    if (json === Vh) {
      dd = Z;
      ud = -1;
    }
  };
  let Yg = 0;
  const U3 = () => {
      for (const Z of ["cp-avatar", "cp-cos-avatar"]) {
        const ae = byId(Z);
        ae.getContext("2d").imageSmoothingEnabled = false;
        ae.onclick = () => {
          Yg = (Yg + 1) % 8;
          ud = -1;
        };
        ae.title = translate("Clic para girar");
      }
      let I = false;
      const now = performance.now(),
        X = (Z) => {
          if (I) return;
          const ae = Math.floor((Z - now) / 120);
          if (Xg && ae !== ud) {
            ud = ae;
            const pe = Xg,
              ctx = pe.getContext("2d");
            ctx.clearRect(0, 0, pe.width, pe.height);
            if (dd) {
              iJ(
                ctx,
                dd,
                dd.weapon || dd.shield ? "ready" : "walk",
                Yg,
                ae,
                pe.width / 2,
                pe.height * 0.76,
                1.5,
              );
            }
          }
          requestAnimationFrame(X);
        };
      requestAnimationFrame(X);
      s = () => (I = true);
    },
    Ja = () => {
      r();
      z();
      J();
      ht();
      De();
      yl();
      zh();
      Uh();
    };
  if (Hd) {
    window.removeEventListener("ro-save-replaced", Hd);
  }
  const Xh = () => {
    var el;
    if ((el = document.getElementById("charpanel")) != null && el.classList.contains("hidden")) return;
    const character2 = getCharacter(a);
    if (character2) {
      character = character2;
      Ja();
    }
  };
  Hd = Xh;
  window.addEventListener("ro-save-replaced", Xh);
  tn(byId("cp-inventory"), "[data-uid], [data-ore]", (el) => {
    if (el.dataset.ore) {
      const Z = Number(el.dataset.ore);
      return `<div class="tip-item"><img class="tip-icon" src="${itemIconUrl(Z)}" alt=""><div><b>${escapeHtml(itemName(Z))}</b>
        <div class="muted">${translate(mb[Z] ?? "")}</div></div></div>`;
    }
    const P = h(el.dataset.uid);
    if (!P || !ITEMS[P.itemId]) return "";
    const X = nu(character).get(P.uid);
    return gl(
      P,
      Jn(character, P.uid)
        ? `<div class="worn-note">${translate("Equipado")}</div>`
        : X
          ? `<div class="worn-note">${translate("lo lleva {who}", { who: escapeHtml(X) })}</div>`
          : Ao(character, ITEMS[P.itemId])
            ? ""
            : `<div class="error">${translate("Tu job no puede usar este objeto.")}</div>`,
    );
  });
  tn(byId("cp-cards"), "[data-card]", (el) => {
    const P = Number(el.dataset.card);
    return rd(
      P,
      `<div class="muted">${translate("Tienes {n} en el álbum", { n: character.cards[P] ?? 0 })}</div>${AM(P, character.cards[P] ?? 0)}`,
    );
  });
  const K3 = () => {
    window.removeEventListener("ro-save-replaced", Xh);
    if (Hd === Xh) {
      Hd = null;
    }
    s();
    po();
    ll();
    hidePanel("cp-sock");
    hidePanel("charpanel");
  };
  byId("cp-back").onclick = () => {
    K3();
    e.onBack();
  };
  byId("cp-reset").onclick = () => {
    const I = i(),
      P = Object.keys(character.talents).filter((key) => {
        var Z;
        return ((Z = TALENTS[key]) == null ? undefined : Z.job) === I;
      });
    if (P.length) {
      confirmDialog(
        translate("Reiniciar talentos"),
        translate("¿Reiniciar todos los talentos? Recuperas todos los puntos."),
        translate("Reiniciar"),
        () => {
          for (const X of P) delete character.talents[X];
          n();
          Ja();
        },
      );
    }
  };
  byId("cp-spec-reset").onclick = () => {
    const spec = character.spec;
    if (spec === undefined) return;
    const P = translate("Reiniciar especialización"),
      X = isDevTools() ? 0 : Sb,
      Z = Ho(),
      ae = translate(
        "¿Reiniciar la especialización por {price} Puntos Kafra? Recuperas los puntos de tus árboles de {job} y vuelves a elegir una de sus tres ramas. Tienes {kafra}.",
        { price: X, job: jobName(jobInfo(character.job), character.look.gender), kafra: Z },
      );
    if (Z < X)
      return npcDialog(
        P,
        `${ae}<br><span class="error">${translate("No tienes Puntos Kafra suficientes.")}</span>`,
        [{ label: translate("Cerrar") }],
      );
    confirmDialog(P, ae, translate("Reiniciar"), () => {
      var pe;
      if (X) {
        qw(-X);
      }
      for (const key of Object.keys(character.talents)) {
        if (((pe = TALENTS[key]) == null ? undefined : pe.job) === character.job) {
          delete character.talents[key];
        }
      }
      delete character.spec;
      n();
      Gh = { reset: spec };
      audio.ui("ef_blessing", 0.3);
      Ja();
    });
  };
  byId("cp-stat-reset").onclick = () => {
    if (cU(character.level, yJ()) !== cU(character.level, character.stats)) {
      confirmDialog(
        translate("Reiniciar estadísticas"),
        translate("¿Reiniciar las estadísticas? Recuperas todos los puntos de estado."),
        translate("Reiniciar"),
        () => {
          character.stats = yJ();
          n();
          Ja();
        },
      );
    }
  };
  sk("equip");
  Ja();
  U3();
  showPanel("charpanel");
}
const T1 = (a) => {
  var e;
  return (e = zo(a).find((t) => t.slot === "weapon")) == null ? undefined : e.def.wtype;
};
const NA = (a) => Dc(a);
function zf(a, e) {
  const t = a.talents[e.id] ?? 0,
    s = o5(e, a.talents),
    n = VK(e)
      .map((i) => TALENTS[i])
      .filter((i) => i && (a.talents[i.id] ?? 0) < i.maxRank);
  let o = "";
  if (e.weapons) {
    const i = T1(a),
      r = e.weapons.includes(i ?? ""),
      l = r
        ? translate("Activo con tu arma actual.")
        : i
          ? translate("Ahora no hace nada: llevas {weapon}.", { weapon: LQ(i) })
          : translate("Ahora no hace nada: no llevas arma.");
    o = `<div class="tip-weapon ${r ? "on" : "off"}"><b>${translate("Solo con {weapons}", { weapons: e.weapons.map(LQ).join(translate(" o ")) })}</b><br>${l}</div>`;
  }
  if (e.needsShield) {
    const i = NA(a);
    o += `<div class="tip-weapon ${i ? "on" : "off"}"><b>${translate("Solo con escudo")}</b><br>${i ? translate("Activo con tu equipo actual.") : translate("Ahora no hace nada: no llevas escudo.")}</div>`;
  }
  return `<b>${escapeHtml(e.name)}</b>${aX(e.name) ? ` <span class="ro-orig">(${escapeHtml(aX(e.name))})</span>` : ""} <span class="muted">${translate("Rango {r}/{max}", { r: t, max: e.maxRank })}</span>${o}<br>${t > 0 ? escapeHtml(e.desc(t)) : escapeHtml(e.desc(1))}${t > 0 && t < e.maxRank ? `<br><span class="next">${translate("Siguiente rango")}: ${escapeHtml(e.desc(t + 1))}</span>` : ""}${jG(a, e)}${!isDevMode() && (jobInfo(e.job).rank ?? 1) >= 2 && a.spec !== undefined && a.spec !== e.branch ? `<br><span class="req">${translate("No es tu especialización: para cambiarla, reiníciala en este panel ({price} Puntos Kafra).", { price: Sb })}</span>` : ""}${e.job === a.job && A1(a) ? `<br><span class="req">${translate("Antes elige una especialización con el botón de su rama.")}</span>` : ""}${s ? "" : `<br><span class="req">${translate("Requiere {n} puntos en {branch}.", { n: e.row * JT, branch: TALENT_TREES[e.job][e.branch].name })}</span>`}${n.map((i) => `<br><span class="req">${translate("Requiere {talent} al máximo ({n}/{max}).", { talent: escapeHtml(i.name), n: a.talents[i.id] ?? 0, max: i.maxRank })}</span>`).join("")}`;
}
function jG(a, e) {
  var i;
  if (!e.path) return "";
  const paths = TALENT_TREES[e.job][e.branch].paths ?? {},
    s = paths[e.path],
    n = WK(e, a.talents),
    o = s
      ? `<br><span class="path">${translate("Camino")}: <b>${escapeHtml(s.name)}</b> — ${escapeHtml(s.desc)}</span>`
      : "";
  return n
    ? `${o}<br><span class="req">${translate("Camino cerrado: ya vas por {path}. Los dos caminos de una skill no se juntan.", { path: escapeHtml(((i = paths[n]) == null ? undefined : i.name) ?? n) })}</span>`
    : o;
}
function A1(a) {
  return (jobInfo(a.job).rank ?? 1) >= 2 && a.spec === undefined;
}
const Mv = (a) => (A1(a) ? -1 : a.spec);
const PG = 192;
function OA(a = "") {
  return `<div class="spec-lock ${a}"><i class="chain c1"></i><i class="chain c2"></i><svg class="padlock" viewBox="0 0 50 60"><defs><linearGradient id="plb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f4f9"/><stop offset=".5" stop-color="#c3cad7"/><stop offset="1" stop-color="#8e98aa"/></linearGradient><linearGradient id="pls" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d889c"/><stop offset=".5" stop-color="#e3e8f0"/><stop offset="1" stop-color="#7d889c"/></linearGradient></defs><g class="shackle"><path d="M14 28V18a11 11 0 0 1 22 0v10" fill="none" stroke="#66718a" stroke-width="7.5" stroke-linecap="round"/><path d="M14 28V18a11 11 0 0 1 22 0v10" fill="none" stroke="url(#pls)" stroke-width="5" stroke-linecap="round"/></g><rect x="5" y="26" width="40" height="30" rx="7" fill="url(#plb)" stroke="#66718a" stroke-width="1.6"/><rect x="9" y="29" width="32" height="5" rx="2.5" fill="#fff" opacity=".55"/><path d="M25 36.5a4.2 4.2 0 0 1 2 7.9V50h-4v-5.6a4.2 4.2 0 0 1 2-7.9z" fill="#56617a"/></svg></div>`;
}
function FA(a, e, t = false, s = a.job) {
  if (!TALENT_TREES[s]) return "";
  const n = gm(s),
    o = !t && s === a.job && A1(a);
  return (
    `<div class="tree-tabs">${TALENT_TREES[s].map((r, l) => `<button class="tree-tab${l === e ? " active" : ""}" data-b="${l}"><img src="${assets.icons.get(r.icon)}"><span>${r.name}</span><b>${e5(s, l, a.talents)}</b></button>`).join("")}</div>` +
    TALENT_TREES[s]
      .map((r, l) => {
        const c = e5(s, l, a.talents),
          u = n.filter((M) => M.branch === l),
          h = Math.max(1, ...n.map((M) => M.row + 1)),
          m = BQ(s),
          f = (M) => ((M + 0.5) / m) * 100,
          g = (M) => ((M + 0.5) / h) * 100,
          y = u
            .flatMap((M) =>
              VK(M)
                .filter((E) => TALENTS[E])
                .map((E) => ({ t: M, p: TALENTS[E] })),
            )
            .map(({ t: M, p: E }) => {
              const $ = (a.talents[E.id] ?? 0) >= E.maxRank ? " on" : "",
                C = [];
              if (E.col !== M.col) {
                C.push(
                  `<div class="arw h${$}" style="top:${g(E.row)}%;left:${f(Math.min(E.col, M.col))}%;width:${Math.abs(f(M.col) - f(E.col))}%"></div>`,
                );
              }
              if (E.row !== M.row) {
                C.push(
                  `<div class="arw v${$}" style="left:${f(M.col)}%;top:${g(E.row)}%;height:${g(M.row) - g(E.row)}%"></div>`,
                );
              }
              const L = E.row === M.row ? (M.col > E.col ? " side" : " side left") : "";
              C.push(`<div class="arw-head${L}${$}" style="left:${f(M.col)}%;top:${g(M.row)}%"></div>`);
              return C.join("");
            })
            .join(""),
          p = Array.from({ length: h }, (M, E) => {
            const $ =
              c - u.filter((C) => C.row >= E).reduce((C, L) => C + (a.talents[L.id] ?? 0), 0) >= E * JT;
            return E > 0
              ? `<div class="tier${$ ? " open" : ""}" style="top:${(E / h) * 100}%;height:${100 / h}%"><span>${E * JT}</span></div>`
              : "";
          }).join(""),
          b = u
            .map((M) => {
              const E = a.talents[M.id] ?? 0,
                $ = ["talent"];
              if (M.weapons || M.needsShield) {
                $.push("wpn");
              }
              if (M.learn) {
                $.push("learn");
              }
              if (E > 0 && !qQ(M, T1(a), NA(a))) {
                $.push("inactive");
              }
              if (E === 0 && WK(M, a.talents)) {
                $.push("locked", "path-closed");
              } else {
                if ((!o5(M, a.talents) || !K1(M, a.talents)) && E === 0) {
                  $.push("locked");
                } else {
                  if (E >= M.maxRank) {
                    $.push("maxed");
                  } else {
                    if (E > 0) {
                      $.push("some");
                    } else {
                      if (!t && canLearnTalent(M, a.job, a.jobLevel, a.talents, Mv(a))) {
                        $.push("can");
                      }
                    }
                  }
                }
              }
              return `<div class="${$.join(" ")}" data-t="${M.id}" data-uid="${M.id}" style="left:${f(M.col)}%;top:${g(M.row)}%"><img src="${assets.icons.get(M.icon)}"><span class="rank">${E}/${M.maxRank}</span>${M.weapons ? '<span class="wpn-tag">⚔</span>' : M.needsShield ? '<span class="wpn-tag">🛡</span>' : ""}</div>`;
            })
            .join(""),
          v = !isDevTools() && (jobInfo(s).rank ?? 1) >= 2 && a.spec !== undefined && a.spec !== l,
          x =
            (jobInfo(s).rank ?? 1) >= 2 && a.spec === l
              ? `<span class="spec-tag">${translate("Especialización")}</span>`
              : v
                ? '<span class="spec-tag off">🔒</span>'
                : "",
          k = o
            ? `<div class="spec-pick"><p class="spec-pick-desc">${r.desc}</p><button class="ro-btn primary spec-btn" data-spec="${l}">${translate("Especializarse en {branch}", { branch: r.name })}</button></div>`
            : v
              ? OA()
              : "";
        return `<div class="tree-col t${l}${l === e ? " active" : ""}${v ? " off-spec" : ""}${o ? " spec-choose" : ""}"><div class="tree-head"><img src="${assets.icons.get(r.icon)}"><b>${r.name}</b>${x}<span class="pts">${c}</span></div><div class="tree-desc">${r.desc}</div><div class="tree-wrap"><div class="tree-board" style="height:${h * 58}px">${p}${y}${b}</div>${k}</div></div>`;
      })
      .join("")
  );
}
const Iu = "@2nd";
function qG(a, e) {
  const t = Wd(a.job);
  if (t.length < 2) {
    if (!promotionsFor(a.job).length) return "";
    const s = a.promotion ? jobInfo(a.promotion) : null;
    return `<div class="tree-jobs"><button class="ro-btn small tree-job${e !== Iu ? " active" : ""}" data-job="${a.job}">${jobName(jobInfo(a.job), a.look.gender)} <b>${a5(a.talents, a.job)}/${t5(a.job, a.jobLevel, a.job)}</b></button><button class="ro-btn small tree-job soon${e === Iu ? " active" : ""}" data-job="${Iu}">${s ? jobName(s, a.look.gender) : translate("2º job")} <span class="tree-lock">🔒</span></button></div>`;
  }
  return `<div class="tree-jobs">${t.map((s) => `<button class="ro-btn small tree-job${s === e ? " active" : ""}" data-job="${s}">${jobName(jobInfo(s), a.look.gender)} <b>${a5(a.talents, s)}/${t5(a.job, a.jobLevel, s)}</b></button>`).join("")}</div>`;
}
function _G(a, e) {
  const t = a.promotion ? jobInfo(a.promotion) : null,
    s = Math.max(1, ...gm(a.job).map((c) => c.row + 1)),
    n = t
      ? translate("Talentos de {job}", { job: jobName(t, a.look.gender) })
      : translate("Talentos del 2º job"),
    o = t
      ? translate(
          "Sus tres árboles llegarán pronto, con puntos propios. Los talentos de {job} se quedan como están.",
          { job: jobInfo(a.job).name },
        )
      : translate(
          "Se abren al subir a 2º job en el Castillo de Prontera: tres árboles nuevos con puntos propios, sin perder los de {job}.",
          { job: jobInfo(a.job).name },
        ),
    i = Array.from(
      { length: s * cK },
      (c, u) =>
        `<span class="soon-slot" style="left:${(((u % cK) + 0.5) / cK) * 100}%;top:${((Math.floor(u / cK) + 0.5) / s) * 100}%"></span>`,
    ).join(""),
    r = [0, 1, 2]
      .map((c) => `<button class="tree-tab${c === e ? " active" : ""}" data-b="${c}"><span>?</span></button>`)
      .join(""),
    l = [0, 1, 2]
      .map(
        (c) =>
          `<div class="tree-col t${c} soon${c === e ? " active" : ""}"><div class="tree-head"><b>???</b><span class="pts">🔒</span></div><div class="tree-desc"></div><div class="tree-board" style="height:${s * 58}px">${i}</div></div>`,
      )
      .join("");
  return `<div class="tree-soon"><b>${n}</b><span>${o}</span></div><div class="tree-tabs">${r}</div>${l}`;
}
function IG(a) {
  return isDevTools()
    ? `<div class="btn-row dev-jobs"><span class="muted">dev:</span>${(a.promotion ? [["@none", `← ${jobInfo(a.job).name}`]] : promotionsFor(a.job).map((t) => [t.id, `→ ${jobName(t, a.look.gender)}`])).map(([t, s]) => `<button class="ro-btn small" data-devjob="${t}">${s}</button>`).join("")}<button class="ro-btn small" data-devjob="@max">Job Lv ${maxJobLevel(a.job)}</button></div>`
    : "";
}
function zA(a) {
  const e = (t) => {
    const s = VP(GP[t], t, a);
    return s > 0 ? `${formatDecimal(s, 2)} s` : translate("instantáneo");
  };
  return [
    ["HP máximo", `${a.maxHp}`],
    ["Regeneración", `${formatDecimal(a.regen, 2)} HP/s`],
    ["ATK cuerpo a cuerpo", `${Math.round(a.atk)} (×${formatDecimal(a.powerMelee, 2)})`],
    ["ATK a distancia", `${Math.round(a.atkRanged)} (×${formatDecimal(a.powerRanged, 2)})`],
    ["MATK", `${Math.round(a.matk)} (×${formatDecimal(a.powerMagic, 2)})`],
    [
      "Celeridad",
      `${formatDecimal(a.haste * 100, 1)} (-${formatDecimal((1 - sf(a.haste)) * 100, 1)}% ${translate("de enfriamiento")})`,
    ],
    ["Crítico", `${formatDecimal(a.critChance * 100, 1)}%`],
    ["Casteo máx. (un objetivo)", e("single")],
    ["Casteo máx. (zonal)", e("area")],
  ];
}
function a$(a) {
  return translate(
    {
      weapon: "Arma",
      armor: "Armadura",
      shield: "Escudo",
      garment: "Capa",
      shoes: "Calzado",
      headgear: "Casco",
      accessory: "Accesorio",
    }[a] ?? a,
  );
}

export { FA, LG, zA, zf };
