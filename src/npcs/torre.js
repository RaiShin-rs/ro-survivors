import { yg } from "../fases/fases.js";
import { Ho, Oc, getCharacter, qw } from "../conta/conta-e-personagens.js";
import { hidePanel, npcDialog, showPanel } from "../interface/escolha-de-cartas.js";
import { LB, cB, dB, fetchEndless, lB, uB } from "../rede/servidor.js";
import { Al, rA, ya, yv } from "../monstros/chefes.js";
import {
  ENDLESS_BLOCKS,
  Lp,
  Rf,
  Vz,
  endlessMaxFloor,
  endlessState,
  endlessUnlockedBlocks,
  hasPromotion,
  iS,
  ju,
  mA,
  saveEndlessState,
} from "../torre/torre-sem-fim.js";
import { monsterIconUrl } from "../fases/segredos.js";
import {
  Zp,
  _$,
  _1,
  byId_4 as byId,
  escapeHtml_2 as escapeHtml,
  h9,
  p9,
  u9,
} from "../rede/conexao-da-partida.js";
import { assets, audio } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { SECOND_JOBS, jobInfo } from "../dados/classes.js";
import { MONSTERS } from "../dados/monstros.js";
import { isCloud, isDevMode } from "../dados/fases-e-save.js";
import { FJ } from "../itens/qualidades.js";
import { SKILLS } from "../habilidades/registro.js";
import { kQ } from "../habilidades/conjuracao.js";

function openEndlessTowerNpc(a, e) {
  if (!getCharacter(a)) return;
  let s = "tower",
    n = "",
    o = null;
  // a torre em si roda local; com conta na versao online, so o ladder vem do servidor
  const i = false,
    lad = isCloud() && u9();
  let r = "";
  const l = () => {
      const character = getCharacter(a);
      if (!o) return character;
      const verified = o.verified;
      return {
        ...character,
        ...(verified
          ? {
              level: verified.level,
              jobLevel: verified.jobLevel,
              mvpsDefeated: [...verified.mvps],
              promotion: verified.promotion ?? undefined,
            }
          : {}),
        endless: { ...o.progress, ups: { ...o.progress.ups }, skills: [...o.progress.skills] },
      };
    },
    c = () => {
      const j = l(),
        N = yg(j),
        D = kQ(Oc(j).id, N.learned).filter(({ id }) => {
          var G;
          const Y = SKILLS[id];
          return Y.needsShield && !N.shield
            ? false
            : !Y.weapons || Y.weapons.includes(((G = N.weapon) == null ? undefined : G.wtype) ?? "");
        }),
        R = [...new Set(N.starts.map((start) => start.skill))].filter((z) => {
          var Y;
          return (Y = SKILLS[z]) == null ? undefined : Y.create;
        });
      for (const z of R) {
        if (!D.some((Y) => Y.id === z)) {
          D.unshift({ id: z });
        }
      }
      const B = FJ(Oc(j).rank),
        U = endlessState(j)
          .skills.filter((skill) => D.some((Y) => Y.id === skill) && !R.includes(skill))
          .slice(0, Math.max(0, B - R.length));
      return { pool: D, chosen: U, fixed: R, max: B };
    },
    u = () => {
      const j = l(),
        N = endlessState(j),
        D = c(),
        R = v == null ? undefined : v.me[0],
        B = (Y) => `<span class="stg-face tk-face">${Y}</span>`,
        U = (Y) => (Y ? `<img src="${Y}" alt="">` : ""),
        z = [
          {
            id: "tower",
            face: B(U(assets.icons.get("tk_tower") ?? "")),
            name: translate("Endless Tower"),
            sub:
              o != null && o.bestScore
                ? translate("Mejor: {n}", { n: o.bestScore.toLocaleString() })
                : translate("Pisos sin fin"),
            pill: o != null && o.suspended ? translate("Guardada") : undefined,
          },
          ...(o != null && o.floors
            ? [
                {
                  id: "floors",
                  face: B(U(assets.icons.get("tk_tower") ?? "")),
                  name: translate("Por pisos"),
                  sub: translate("Sigues en el piso {n}", { n: o.floors.next }),
                },
              ]
            : []),
          {
            id: "skills",
            face: B(U(assets.icons.get("tk_skills") ?? "")),
            name: translate("Skills"),
            sub: translate("{n} de {max} elegidas", { n: D.chosen.length + D.fixed.length, max: D.max }),
          },
          {
            id: "ups",
            face: B(U(assets.icons.get("tk_ups") ?? "")),
            name: translate("Mejoras"),
            sub: translate("{n} puntos libres", { n: Lp(N) }),
          },
          {
            id: "ladder",
            face: B(U(assets.icons.get("tk_ladder") ?? "")),
            name: translate("Ladder"),
            sub: R ? translate("Puesto {n} este mes", { n: R.rank }) : translate("Clasificación mensual"),
          },
        ];
      byId("tk-nav").innerHTML = z
        .map(
          (Y) => `<button class="stg-card tk-nav-card${Y.id === s ? " sel" : ""}" data-tab="${Y.id}">${Y.face}
          <span class="stg-card-info"><b>${Y.name}</b><small>${Y.sub}</small></span>${Y.pill ? `<span class="tk-pill">${Y.pill}</span>` : ""}</button>`,
        )
        .join("");
      byId("tk-nav")
        .querySelectorAll("[data-tab]")
        .forEach((el) => (el.onclick = () => L(el.dataset.tab)));
    },
    h = () => {
      const j = l(),
        N = endlessState(j),
        D = endlessMaxFloor(j);
      if (i && !o) {
        byId("tk-detail").innerHTML =
          `<div class="info-panel">${r || translate("Consultando la torre en el servidor…")}</div>`;
        return;
      }
      const R = o == null ? undefined : o.verified,
        character = getCharacter(a),
        U = [];
      if (!(i || isDevMode())) {
        U.push(
          translate(
            "La Endless Tower necesita una cuenta registrada: el servidor comprueba cada partida para las puntuaciones. Crea una o entra en la tuya desde la portada.",
          ),
        );
      }
      if (R && (R.level < character.level || R.jobLevel < character.jobLevel)) {
        U.push(
          translate(
            "En la torre cuenta lo que el servidor ha podido comprobar de tus partidas: Base Lv {lv} y Job Lv {job}.",
            { lv: R.level, job: R.jobLevel },
          ),
        );
      }
      const z = hasPromotion(j) && D > 0 && (i || isDevMode()),
        Y = (o == null ? undefined : o.suspended) ?? null,
        G = (ne, oe) => `<span class="tk-chip"><small>${ne}</small><b>${oe}</b></span>`,
        O = (ne) => {
          const oe = Math.max(0, Math.floor((Date.now() - ne) / 36e5));
          return oe < 1
            ? translate("hace un momento")
            : oe < 48
              ? translate("hace {n} h", { n: oe })
              : translate("hace {n} días", { n: Math.floor(oe / 24) });
        },
        A = hasPromotion(j)
          ? D <= 0
            ? translate(
                "La torre está cerrada para ti. Supera el MVP de {stage} con este personaje para abrir sus 10 primeros pisos.",
                { stage: ENDLESS_BLOCKS[0].name },
              )
            : ""
          : translate(
              "La torre solo abre sus puertas a quien ha ascendido a 2nd job. Supera la historia del Castillo de Prontera con este personaje y vuelve a hablar conmigo.",
            ),
        _ = ENDLESS_BLOCKS.map((endlessBlock, oe) => {
          const Ie = oe * ya + 1,
            rt = Ie + ya - 1,
            ht = oe < endlessUnlockedBlocks(j);
          return `<div class="tk-floor${ht ? "" : " locked"}" style="--art:url('${Zp(endlessBlock.id)}')" title="${escapeHtml(ht ? endlessBlock.name : translate("Supera {stage}", { stage: endlessBlock.name }))}">
        <b>${escapeHtml(endlessBlock.name)}</b><small>${translate("Pisos {a}–{b}", { a: Ie, b: rt })}</small><i>${ht ? (N.best >= rt ? "✓" : "") : "🔒"}</i></div>`;
        }).join("");
      byId("tk-detail").innerHTML = `
      <div class="stg-banner tk-banner" style="--art:url('${Zp("endless")}')">
        <span class="stg-banner-lv">${translate("Pisos de 1 minuto")}</span>
        <span class="stg-banner-mvp">${monsterIconUrl("npc_tower", 2) ? `<img src="${monsterIconUrl("npc_tower", 2)}" alt="">` : ""}</span>
        <div class="stg-banner-text"><b>${translate("Endless Tower")}</b><small>${translate("Mata sin parar, encadena combos y sube piso a piso con tu Deity y tus cartas")}</small></div>
        <div class="tk-chips">${G(translate("Mejor puntuación"), ((o == null ? undefined : o.bestScore) ?? 0).toLocaleString())}${G(translate("Mejor piso"), N.best)}${G(translate("Puntos de la torre"), Lp(N))}</div>
      </div>
      ${
        A
          ? `<div class="info-panel">${A}</div>`
          : `<div class="tk-actions">
        <button class="tk-go primary" id="tk-new"${z ? "" : " disabled"}><b>${translate("Nueva partida")}</b><small>${translate("Desde el piso 1")}</small></button>
        ${Y ? `<button class="tk-go" id="tk-continue"${z ? "" : " disabled"}><b>${translate("Continuar partida")}</b><small>${translate("Piso {n} · {s} puntos · {ago}", { n: Y.wave, s: Y.score.toLocaleString(), ago: O(Y.saved) })}</small></button>` : ""}
      </div>
      ${Y ? `<div class="tk-hint">${translate("Empezar una partida nueva cierra la guardada (cuenta lo que ya jugaste en ella).")}</div>` : ""}`
      }
      <div class="stg-sec"><div class="box-title">${translate("Pisos de la torre")}</div><div class="tk-floors">${_}</div></div>
      ${U.map((ne) => `<div class="info-panel"><span class="muted">${ne}</span></div>`).join("")}`;
      const F = (ne) => {
          T();
          e(ne);
        },
        tkNewEl = document.getElementById("tk-new");
      if (tkNewEl) {
        tkNewEl.onclick = () => {
          const { pool, chosen, fixed, max } = c(),
            ht = chosen.length + fixed.length,
            len = pool.filter((fe) => !chosen.includes(fe.id) && !fixed.includes(fe.id)).length;
          if (ht >= max || !len) return F();
          npcDialog(
            translate("Skills sin elegir"),
            "<p>" +
              translate(
                "Llevas {n} de {max} skills para la torre: dentro no se pueden cambiar ni se consiguen otras.",
                { n: ht, max },
              ) +
              "</p>",
            [
              { label: translate("Entrar así"), run: () => F() },
              { label: translate("Elegir skills"), primary: true, run: () => L("skills") },
            ],
          );
        };
      }
      const tkContinueEl = document.getElementById("tk-continue");
      if (tkContinueEl && Y) {
        tkContinueEl.onclick = () => F(Y.run);
      }
    },
    m = () => {
      const j = l(),
        N = o == null ? undefined : o.floors;
      if (!N) {
        byId("tk-detail").innerHTML =
          `<div class="info-panel">${r || translate("Consultando la torre en el servidor…")}</div>`;
        return;
      }
      const D = endlessMaxFloor(j),
        next = N.next,
        B = Math.max(next, ENDLESS_BLOCKS.length * ya),
        U = (fe) => (fe < next ? "done" : fe === next && fe <= D ? "now" : fe <= D ? "open" : "locked");
      let z = "";
      for (let fe = B; fe >= 1; fe--) {
        const De = U(fe),
          he = fe % ya === 0,
          He = De === "done" ? "✓" : De === "locked" ? "🔒" : De === "now" ? "★" : "";
        z += `<div class="tkp-slot ${De}${he ? " mvp" : ""}" data-floor="${fe}"><b class="tkp-num">${He ? `<em>${He}</em>` : ""}${fe}</b></div>`;
      }
      const Y = hasPromotion(j) && next <= D;
      byId("tk-detail").innerHTML = `
      <div class="tkp" id="tkp">
        <div class="tkp-bg" id="tkp-bg" style="--art:url('${Zp("endless-tall")}')"></div>
        <div class="tkp-scroll" id="tkp-scroll"><div class="tkp-pad"></div>${z}<div class="tkp-pad"></div></div>
        <div class="tkp-card" id="tkp-card"></div>
        <div class="tkp-corner">
          ${next > 1 ? `<button class="tkt-mini" id="tk-floor-pick">${translate("Volver a elegir cartas")}</button><button class="tkt-mini" id="tk-floor-reset">${translate("Empezar de nuevo")}</button>` : ""}
          <button class="tkt-mini tkp-help" id="tk-floor-help" title="${escapeHtml(translate("Cómo funciona"))}">?</button>
        </div>
        <div class="tkp-bar"><button class="tk-go primary" id="tk-floor"${Y ? "" : " disabled"}><b>${translate("Jugar el piso {n}", { n: next })}</b><small>${Y ? (next > 1 ? translate("Con tu Deity y {n} cartas", { n: N.cards }) : translate("Eliges Deity y carta al entrar")) : translate("Has superado todos los pisos abiertos. Supera más stages para abrir los siguientes.")}</small></button></div>
      </div>`;
      const tkpEl = byId("tkp"),
        tkpScrollEl = byId("tkp-scroll"),
        tkpBgEl = byId("tkp-bg"),
        tkpCardEl = byId("tkp-card"),
        offsetHeight = tkpScrollEl.querySelector(".tkp-slot").offsetHeight,
        V = 1376 / 768;
      let J = -1;
      const ne = (fe) => {
        const De = ju(fe),
          he = U(fe),
          He = De.bosses.map((boss) => {
            var us;
            return escapeHtml(translate(((us = MONSTERS[boss.id]) == null ? undefined : us.name) ?? boss.id));
          }),
          zt = De.mvp
            ? translate("MVP: {name}", { name: He[0] ?? "" })
            : He.length
              ? translate("Jefes: {names}", { names: He.join(", ") })
              : translate("Sin jefes"),
          la =
            he === "now"
              ? translate("Tu piso: aquí empiezas")
              : he === "done"
                ? translate("Superado")
                : he === "open"
                  ? translate("Se abre al superar el piso {n}", { n: fe - 1 })
                  : translate("Supera {stage} para abrirlo", {
                      stage: ENDLESS_BLOCKS[Math.min(ENDLESS_BLOCKS.length - 1, De.block)].name,
                    });
        tkpCardEl.className = `tkp-card ${he}`;
        tkpCardEl.innerHTML = `<div class="tkp-card-art" style="--art:url('${Zp(De.stage.id)}')"><small>${escapeHtml(De.stage.name)} · ${De.local}/${ya}</small><b>${translate("Piso {n}", { n: fe })}</b></div>
        <div class="tkp-card-body"><span>${zt}</span><span>${translate("Da {p} puntos de la torre", { p: mA(fe) })}</span><em>${la}</em></div>`;
      };
      let oe = 0;
      const Ie = () => {
        var el, el2;
        oe = 0;
        const scrollTop = tkpScrollEl.scrollTop,
          De = Math.max(1, tkpScrollEl.scrollHeight - tkpScrollEl.clientHeight),
          he = tkpEl.clientWidth * V;
        tkpBgEl.style.transform = `translate3d(0, ${-(Math.max(0, he - tkpEl.clientHeight) * scrollTop) / De}px, 0)`;
        const He = Math.max(1, Math.min(B, B - Math.round(scrollTop / offsetHeight)));
        if (He !== J) {
          if ((el = tkpScrollEl.querySelector(".tkp-slot.focus")) != null) {
            el.classList.remove("focus");
          }
          if ((el2 = tkpScrollEl.querySelector(`[data-floor="${He}"]`)) != null) {
            el2.classList.add("focus");
          }
          J = He;
          ne(He);
        }
      };
      tkpScrollEl.addEventListener("scroll", () => oe || (oe = requestAnimationFrame(Ie)), { passive: true });
      tkpScrollEl.onclick = (fe) => {
        const el = fe.target.closest("[data-floor]");
        if (el) {
          tkpScrollEl.scrollTo({ top: (B - Number(el.dataset.floor)) * offsetHeight, behavior: "smooth" });
        }
      };
      tkpScrollEl.scrollTop = (B - Math.min(next, B)) * offsetHeight;
      Ie();
      const rt = (fe) => {
        T();
        e(undefined, { rechoose: fe });
      };
      byId("tk-floor").onclick = () => rt(false);
      const tkFloorPickEl = document.getElementById("tk-floor-pick");
      if (tkFloorPickEl) {
        tkFloorPickEl.onclick = () => rt(true);
      }
      byId("tk-floor-help").onclick = () =>
        npcDialog(
          translate("Por pisos"),
          "<p>" +
            translate(
              "Sube con calma: empiezas en el piso en el que te quedaste, con tu Deity y tus cartas, y sigues piso a piso. Si caes o sales, la próxima vez vuelves a ese piso. Sin puntuación ni ladder; cada piso superado da sus puntos de la torre y cuenta para tu mejor piso (velocidad x2/x4, tintes y cosméticos).",
            ) +
            "</p>",
          [{ label: translate("Vale"), primary: true }],
        );
      const tkFloorResetEl = document.getElementById("tk-floor-reset");
      if (tkFloorResetEl) {
        tkFloorResetEl.onclick = () =>
          npcDialog(
            translate("Empezar de nuevo"),
            "<p>" +
              translate(
                "Vuelves al piso 1 del modo por pisos, sin Deity ni cartas. Tu mejor piso, tus puntos y lo desbloqueado se quedan.",
              ) +
              "</p>",
            [
              { label: translate("Cancelar") },
              {
                label: translate("Empezar de nuevo"),
                primary: true,
                run: async () => {
                  try {
                    const fe = await cB(a);
                    if (o) {
                      o.floors = fe.floors;
                    }
                  } catch {
                    n = translate("No se ha podido conectar con el servidor.");
                  }
                  C();
                },
              },
            ],
          );
      }
    },
    f = () => {
      const { pool, chosen, fixed, max } = c(),
        B = [...fixed, ...chosen],
        U = translate("La da un talento al empezar la partida: siempre la llevas"),
        z = Array.from({ length: max }, (G, O) => {
          const A = B[O];
          return A
            ? fixed.includes(A)
              ? `<span class="tk-slot on fixed" title="${escapeHtml(SKILLS[A].name)} · ${escapeHtml(U)}"><img src="${assets.icons.get(SKILLS[A].icon) ?? ""}" alt=""></span>`
              : `<button class="tk-slot on" data-skill="${A}" title="${escapeHtml(SKILLS[A].name)}"><img src="${assets.icons.get(SKILLS[A].icon) ?? ""}" alt=""></button>`
            : '<span class="tk-slot"></span>';
        }).join(""),
        Y = pool
          .map(({ id }) => {
            const O = SKILLS[id],
              A = fixed.includes(id),
              _ = A || chosen.includes(id),
              F = !_ && B.length >= max,
              V = O.desc(1).replace(/<[^>]+>/g, "");
            return A
              ? `<div class="tk-tile on fixed" title="${escapeHtml(U)}">
        <span class="tk-tile-ico"><img src="${assets.icons.get(O.icon) ?? ""}" alt=""></span><b>${escapeHtml(O.name)}</b><small>${translate("Por talento")}</small><i>🔒</i></div>`
              : `<button class="tk-tile${_ ? " on" : ""}" data-skill="${id}"${F ? " disabled" : ""} title="${escapeHtml(V)}">
        <span class="tk-tile-ico"><img src="${assets.icons.get(O.icon) ?? ""}" alt=""></span><b>${escapeHtml(O.name)}</b><small>${translate(O.kind === "passive" ? "Pasiva" : "Activa")}</small>${_ ? "<i>✓</i>" : ""}</button>`;
          })
          .join("");
      byId("tk-detail").innerHTML = `
      <div class="stg-sec"><div class="box-title">${translate("Skills para la torre")} <span class="tk-count">${B.length}/${max}</span></div><div class="tk-slots">${z}</div></div>
      <div class="stg-sec tk-grow"><div class="box-title">${translate("Disponibles")}</div><div class="tk-tiles">${Y}</div></div>
      <div class="info-panel"><span class="muted">${translate("Empiezas con estas skills a rango 1. En la torre no hay EXP, cofres ni botín: antes de cada piso eliges una carta que mejora una de ellas. El resto de tu fuerza sale de tu equipo, de tu Deity y de las mejoras de la torre.")}</span></div>`;
      byId("tk-detail")
        .querySelectorAll("[data-skill]")
        .forEach((el) => {
          el.onclick = async () => {
            const skill = el.dataset.skill;
            if (fixed.includes(skill)) return;
            let A = chosen.filter((_) => pool.some((F) => F.id === _));
            if (
              (A.includes(skill)
                ? (A = A.filter((_) => _ !== skill))
                : A.length + fixed.length < max && A.push(skill),
              i)
            )
              try {
                o.progress = (await dB(a, A)).progress;
              } catch {
                return;
              }
            else saveEndlessState(a, (_) => (_.skills = A));
            audio.ui("ef_blessing", 0.25);
            C();
          };
        });
    },
    g = () => {
      var Y;
      const j = endlessState(l()),
        N = Lp(j),
        D = ((Y = byId("tk-detail").querySelector(".tk-up-tiles")) == null ? undefined : Y.scrollTop) ?? 0,
        R = (G) => {
          const O = j.ups[G.id] ?? 0,
            A = iS(G, O),
            _ = yv(G.id),
            F = _ < rA,
            V = O >= _,
            J = V
              ? `<span class="tk-maxed">${translate("Completa")}</span>`
              : `<button class="tk-buy${N >= A ? " primary" : ""}" data-up="${G.id}"${N >= A ? "" : " disabled"}>${translate("Mejorar")} <b>${A}</b></button>`;
          return `<div class="tk-tile tk-up${V ? " maxed" : O ? " on" : ""}"${_$[G.id] ? ` data-info="${G.id}"` : ""}>
        <span class="tk-tile-ico"><img src="assets/runitems/${h9[G.id] ?? "e_dmg"}.png" alt=""></span>
        <b>${translate(G.name)}</b>
        <span class="tk-rank-badge">${F ? translate("Rango {r}/{max}", { r: O, max: _ }) : translate("Rango {r}", { r: O })}</span>
        <small>${O ? G.per(O) : translate("Sin mejorar")}</small>
        ${V ? "" : `<small class="tk-next">→ ${G.per(O + 1)}</small>`}
        ${J}</div>`;
        },
        B = Vz.map(
          (G) =>
            `<div class="tk-up-head">${translate(G.name)}</div>${Rf.filter((O) => O.group === G.id)
              .map(R)
              .join("")}`,
        ).join("");
      byId("tk-detail").innerHTML = `
      <div class="tk-points-bar"><span>${translate("Puntos de la torre")}</span><b>${N}</b><small>${translate("de {n} ganados", { n: j.earned })}</small>${y()}
        <button class="tk-reset" id="tk-reset"${j.spent > 0 ? "" : " disabled"} title="${escapeHtml(translate("Todas las mejoras vuelven a rango 0 y recuperas los puntos gastados"))}">${translate("Resetear mejoras")} <b>${Al}</b> ${translate("PK")}</button></div>
      <div class="tk-tiles tk-up-tiles tk-grow">${B}</div>
      <div class="info-panel">${n || `<span class="muted">${translate("Cada piso superado da puntos de la torre (más en los de jefes y en los más altos). Las mejoras son permanentes y cada rango cuesta más que el anterior (las más fuertes tienen tope); solo cuentan en la torre.")}</span>`}</div>`;
      if (D) {
        byId("tk-detail").querySelector(".tk-up-tiles").scrollTop = D;
      }
      const tkResetEl = document.getElementById("tk-reset");
      if (tkResetEl) {
        tkResetEl.onclick = () => {
          const G = Ho();
          if (G < Al) {
            npcDialog(
              translate("Resetear mejoras"),
              "<p>" +
                translate("Necesitas {n} Puntos Kafra y tienes {have}.", {
                  n: Al,
                  have: G.toLocaleString(),
                }) +
                "</p>",
              [{ label: translate("Vale"), primary: true }],
            );
            return;
          }
          npcDialog(
            translate("Resetear mejoras"),
            "<p>" +
              translate(
                "Todas las mejoras de la torre de este personaje vuelven a rango 0 y recuperas los {pts} puntos gastados para repartirlos de nuevo.",
                { pts: j.spent },
              ) +
              "</p><p>" +
              translate("Cuesta {n} Puntos Kafra (tienes {have}).", { n: Al, have: G.toLocaleString() }) +
              "</p>",
            [
              { label: translate("Cancelar") },
              {
                label: translate("Resetear por {n} PK", { n: Al }),
                primary: true,
                run: async () => {
                  if (i)
                    try {
                      o.progress = await LB(a);
                    } catch (err) {
                      n = escapeHtml(err.message);
                      return C();
                    }
                  else {
                    saveEndlessState(a, (O) => {
                      O.ups = {};
                      O.spent = 0;
                    });
                    qw(-Al);
                  }
                  audio.ui("ef_blessing", 0.5);
                  n = translate(
                    "Mejoras reseteadas: tienes todos tus puntos de la torre para repartir de nuevo.",
                  );
                  C();
                },
              },
            ],
          );
        };
      }
      const el = byId("tk-detail").querySelector(".info-panel");
      byId("tk-detail")
        .querySelectorAll("[data-info]")
        .forEach((el2) => {
          const O = () => {
            if (el) {
              el.innerHTML = `<span class="muted">${translate(_$[el2.dataset.info])}</span>`;
            }
          };
          el2.onpointerenter = O;
          el2.onclick = O;
        });
      byId("tk-detail")
        .querySelectorAll("[data-up]")
        .forEach((el2) => {
          el2.onclick = async () => {
            const O = Rf.find((_) => _.id === el2.dataset.up);
            let A = false;
            if (i) {
              el2.disabled = true;
              try {
                o.progress = (await lB(a, O.id)).progress;
                A = true;
              } catch {
                A = false;
              }
            } else
              saveEndlessState(a, (_) => {
                const F = _.ups[O.id] ?? 0,
                  V = iS(O, F);
                if (!(F >= yv(O.id) || Lp(_) < V)) {
                  _.ups[O.id] = F + 1;
                  _.spent += V;
                  A = true;
                }
              });
            if (!A) return C();
            audio.ui("ef_blessing", 0.5);
            n = translate("¡{name} mejorada! Rango {r}.", {
              name: `<b>${translate(O.name)}</b>`,
              r: endlessState(l()).ups[O.id],
            });
            C();
          };
        });
    },
    y = () => {
      const j = o == null ? undefined : o.pending;
      return j && j.runs > 0
        ? `<em title="${escapeHtml(translate("El servidor comprueba las partidas a lo largo del día: sus puntos y el ladder se apuntan al comprobarlas."))}">${translate("{n} por comprobar (+{p})", { n: j.runs, p: j.points })}</em>`
        : "";
    };
  let p = "",
    b = "all",
    v = null,
    x = "";
  const k = (j) => {
      if (j === "all") return translate("Histórico");
      const [N, D] = j.split("-").map(Number);
      return new Date(Date.UTC(N, D - 1, 1)).toLocaleDateString(undefined, {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      });
    },
    M = (j) => {
      if (j === "dancer") return jobInfo("bard").nameF ?? "Dancer";
      try {
        return jobInfo(j).name;
      } catch {
        return j;
      }
    },
    E = () => {
      x = "";
      uB(p || "current", b).then(
        (j) => {
          v = j;
          p = j.season;
          C();
        },
        () => {
          x = translate("No se puede consultar el ladder ahora mismo. Prueba dentro de un momento.");
          if (s === "ladder") {
            C();
          }
        },
      );
    },
    $ = () => {
      if (!lad) {
        byId("tk-detail").innerHTML =
          `<div class="info-panel">${translate("El ladder es de las partidas comprobadas por el servidor: necesitas una cuenta registrada.")}</div>`;
        return;
      }
      if (!v) {
        byId("tk-detail").innerHTML =
          `<div class="info-panel">${x || translate("Consultando el ladder…")}</div>`;
        return;
      }
      const j = (U) => assets.icons.get(U === "all" ? "tk_general" : `job_${U}`) ?? "",
        N = (U) => (U === "all" ? translate("General") : M(U)),
        D = [
          "all",
          ...SECOND_JOBS.filter((secondJob) => !p9.has(secondJob.base ?? "")).flatMap((secondJob) =>
            secondJob.id === "bard" ? ["bard", "dancer"] : [secondJob.id],
          ),
        ],
        R = (U) =>
          `<div class="tk-lrow${U.rank <= 3 ? ` top top${U.rank}` : ""}${U.mine ? " mine" : ""}"><u>${U.rank <= 3 ? "★".repeat(4 - U.rank) : ""}</u><b>${U.rank}</b><span${U.gm ? ' class="rs-nome-gm"' : ""}>${escapeHtml(U.name)}</span><small>${M(U.job)}</small><em>${U.score.toLocaleString()}</em><i>${translate("Piso {n}", { n: U.wave })}</i></div>`,
        B = v.me.filter((U) => !v.rows.some((row) => row.rank === U.rank));
      byId("tk-detail").innerHTML = `<div class="tk-lhead"><b>${N(b)}</b><small>${k(v.season)}</small></div>
      <div class="tk-ljobs">${D.map((U) => `<button class="tk-ljob${U === b ? " active" : ""}" data-ljob="${U}" title="${escapeHtml(N(U))}"><img src="${j(U)}" alt=""></button>`).join("")}</div>
      <div class="chr-list tk-scroll tk-ladder-list">${v.rows.length ? v.rows.map(R).join("") : `<div class="info-panel">${translate("Nadie ha superado aún ningún piso en esta clasificación.")}</div>`}${B.length ? `<div class="tk-lsep">…</div>${B.map(R).join("")}` : ""}</div>
      <div class="info-panel"><span class="muted">${translate("Cuenta la mejor partida de cada personaje: la puntuación más alta y, a igualdad, el piso más alto superado. Solo partidas comprobadas por el servidor (las comprueba a lo largo del día). Las temporadas son por mes (hora UTC).")}</span></div>`;
      byId("tk-detail")
        .querySelectorAll("[data-ljob]")
        .forEach((el) => {
          el.onclick = () => {
            if (el.dataset.ljob !== b) {
              b = el.dataset.ljob;
              byId("tk-detail")
                .querySelectorAll(".tk-ljob")
                .forEach((el2) => el2.classList.toggle("active", el2 === el));
              E();
            }
          };
        });
    },
    C = () => {
      u();
      byId("tk-detail").className = `stg-detail tk-detail tk-on-${s}`;
      if (s === "tower") {
        h();
      } else {
        if (s === "floors") {
          m();
        } else {
          if (s === "skills") {
            f();
          } else {
            if (s === "ups") {
              g();
            } else {
              $();
            }
          }
        }
      }
    },
    L = (j) => {
      s = j;
      n = "";
      C();
    },
    T = () => {
      window.removeEventListener("keydown", q);
      hidePanel("towerkeeper");
    },
    q = (j) => {
      if (j.key === "Escape") {
        T();
      }
    };
  window.addEventListener("keydown", q);
  byId("tk-close").onclick = T;
  C();
  showPanel("towerkeeper");
  if (lad) E();
  if (i) {
    fetchEndless(a).then(
      (j) => {
        o = j;
        _1(j.progress.best);
        C();
      },
      () => {
        r = translate("No se puede consultar la torre ahora mismo. Prueba dentro de un momento.");
        C();
      },
    );
    E();
  }
}

export { openEndlessTowerNpc };
