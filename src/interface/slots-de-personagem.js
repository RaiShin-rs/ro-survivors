import { Qs, secretStageForJob } from "../fases/fases.js";
import {
  Cn,
  II,
  JI,
  Ju,
  Mb,
  OI,
  QI,
  ZI,
  bg,
  eR,
  hC,
  loadCharacters,
  saveCharacter,
  uC,
  vg,
} from "../conta/conta-e-personagens.js";
import { confirmDialog, hidePanel, npcDialog, showPanel } from "./escolha-de-cartas.js";
import { iT, loggedAccount } from "../rede/servidor.js";
import { Un, focusIf, ro } from "./janelas.js";
import { H7, tn, uc } from "../partida/botim-do-grupo.js";
import { DM, Dd, Df, E1, NM, Nf, OM, Z7, byId_2 as byId, eG, mh, tG } from "./opcoes.js";
import { PY } from "../config/preferencias.js";
import { assets } from "../motor/recursos.js";
import { aX, translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { BASE_JOBS, jobInfo, jobName } from "../dados/classes.js";
import { LX, isDevMode } from "../dados/fases-e-save.js";
import { _1_2 as _1, lV, nJ, oJ, pw_2 as pw, sJ, tJ } from "../motor/png.js";
import { iJ, rJ } from "../motor/sprite-de-personagem.js";
import { NP, STAT_DEFS, _J, cU_2 as cU, nU, rU_2 as rU, yJ } from "../regras/status-do-jogador.js";
import { SKILLS } from "../habilidades/registro.js";
import { Dp_2 as Dp, XT } from "../habilidades/conjuracao.js";

let jm = null;
function Yc() {
  if (jm != null) {
    jm();
  }
}
function jA(a) {
  let e = 0,
    t = -1e9,
    s = null;
  const n = (p, b) => {
      s = null;
      JI(p, b);
      e = b;
      o();
    },
    o = () => {
      var E;
      const characters = loadCharacters(),
        map = new Map(characters.map(($) => [$.slot, $])),
        slotsEl = byId("slots");
      slotsEl.innerHTML = "";
      for (let $ = 0; $ < bg; $++) {
        const C = map.get($),
          div = document.createElement("div");
        if (
          ((div.className = `slot${C ? "" : " empty"}${$ === e ? " selected" : ""}${s ? ((C == null ? undefined : C.id) === s ? " moving" : " drop") : ""}`),
          (div.dataset.i = String($)),
          isTouchDevice ||
            ((div.draggable = !!C),
            C &&
              (div.ondragstart = (T) => {
                var q;
                return (q = T.dataTransfer) == null ? undefined : q.setData("text/x-ro-char", C.id);
              }),
            (div.ondragover = (ev) => {
              var q;
              if ((q = ev.dataTransfer) != null && q.types.includes("text/x-ro-char")) {
                ev.preventDefault();
              }
            }),
            (div.ondrop = (ev) => {
              var j;
              const q = (j = ev.dataTransfer) == null ? undefined : j.getData("text/x-ro-char");
              if (q) {
                ev.preventDefault();
                n(q, $);
              }
            })),
          C)
        ) {
          const canvas = document.createElement("canvas");
          canvas.width = 90;
          canvas.height = 105;
          div.appendChild(canvas);
          div.insertAdjacentHTML(
            "beforeend",
            `<div class="slot-name"></div><div class="slot-job">${Ju(C)}<br>Base Lv ${C.level} · Job Lv ${vg(C)}</div>`,
          );
          div.querySelector(".slot-name").textContent = C.name;
          nJ(Cn(C), C.look, Qs(C)).then((q) => {
            const j = ["idle", q.weapon || q.shield ? "ready" : "walk"],
              N = rJ(q, j, 0),
              D = 4;
            canvas.width = Math.max(90, 2 * Math.ceil(Math.max(-N.x0, N.x1)) + D * 2);
            canvas.height = Math.max(105, Math.ceil(N.y1 - N.y0) + D * 2);
            const R = canvas.width / 2,
              B = canvas.height - D - N.y1,
              ctx = canvas.getContext("2d");
            ctx.imageSmoothingEnabled = false;
            E1(canvas, (z) => {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              iJ(ctx, q, j[$ === e ? 1 : 0], 0, Math.floor(z / 110), R, B);
            });
          });
        } else div.textContent = translate("Slot vacío");
        div.onclick = () => {
          if (s) return n(s, $);
          const now = performance.now(),
            q = e === $ && now - t < 450;
          if (((t = now), q)) return void (C ? c() : u());
          if (e !== $) {
            e = $;
            o();
          }
        };
        slotsEl.appendChild(div);
      }
      const x = map.get(e),
        slotInfoEl = byId("slot-info");
      if (s) {
        const bold = document.createElement("b");
        bold.textContent = ((E = characters.find((C) => C.id === s)) == null ? undefined : E.name) ?? "";
        slotInfoEl.innerHTML = translate(
          "Elige el hueco nuevo de {who}. Si está ocupado, los dos personajes se cambian de sitio.",
          { who: bold.outerHTML },
        );
      } else if (x) {
        const record = x.record,
          C = Math.floor((record.totalTime ?? 0) / 60),
          L =
            C >= 60
              ? translate("{h} h {m} min", { h: Math.floor(C / 60), m: C % 60 })
              : translate("{m} min", { m: C });
        slotInfoEl.innerHTML = `<div class="grid">
        <div>${translate("Nombre")}: <b class="n"></b></div><div>Job: <b>${Ju(x)}</b></div>
        <div>${translate("Partidas")}: <b>${record.runs}</b> (${translate("{n} victorias", { n: record.wins })})</div><div>${translate("Nv récord en partida")}: <b>${record.bestLevel}</b></div>
        <div>${translate("Monstruos")}: <b>${record.totalKills}</b></div><div>${translate("Tiempo jugado")}: <b>${L}</b></div></div>`;
        slotInfoEl.querySelector(".n").textContent = x.name;
      } else
        slotInfoEl.innerHTML = translate("Slot vacío. Pulsa <b>Crear</b> para hacer un personaje nuevo.");
      byId("btn-play").disabled = !x || !!s;
      byId("btn-delete").disabled = !x || !!s;
      byId("btn-create").disabled = !!x || !!s;
      byId("btn-rename").disabled = !x || !!s;
      byId("btn-sort").disabled = characters.length < 2 || !!s;
      const btnMoveEl = byId("btn-move");
      btnMoveEl.disabled = !x && !s;
      btnMoveEl.textContent = s ? translate("Cancelar") : translate("Mover");
    },
    i = () => loadCharacters().find((p) => p.slot === e),
    r = (p, b = "", v = "") => {
      const bold = document.createElement("b");
      bold.textContent = p.name;
      const bold2 = document.createElement("b");
      bold2.textContent = b;
      npcDialog(
        translate("Cambiar de nombre"),
        `<p>${p.rename ? translate("El nombre {who} ya lo usa otro jugador. Elige otro para seguir con este personaje.", { who: bold.outerHTML }) : translate("Escribe el nombre nuevo de {who}.", { who: bold.outerHTML })}</p><label class="field">${translate("Nombre")} <input id="rename-input" maxlength="16" autocomplete="off" spellcheck="false" /></label>${b ? `<p>${bold2.outerHTML}</p>` : ""}`,
        [
          { label: translate("Cancelar") },
          { label: translate("Cambiar"), primary: true, run: () => void l(p, byId("rename-input").value) },
        ],
      );
      const renameInputEl = document.getElementById("rename-input");
      if (renameInputEl) {
        renameInputEl.value = v || (p.rename ? "" : p.name);
      }
      setTimeout(() => (renameInputEl == null ? undefined : renameInputEl.select()), 50);
    },
    l = async (p, b) => {
      const v = b.trim();
      if (v === p.name && !p.rename) return;
      const x = Mb(v, p.id);
      if (x) return r(p, x, v);
      try {
        await iT(p.id, v);
      } catch (err) {
        return r(p, err.message, v);
      }
      p.name = v;
      delete p.rename;
      saveCharacter(p);
      o();
    },
    c = () => {
      const p = i();
      if (!(!p || s)) {
        if (p.rename) return r(p);
        m();
        hidePanel("charselect");
        a(p);
      }
    },
    u = () => {
      if (!(i() || s)) {
        m();
        hidePanel("charselect");
        aG(e, (p) => {
          if (p) {
            const b = loadCharacters().reduce((v, x) => v | (1 << x.slot), 0);
            if (b & (1 << p.slot)) {
              p.slot = uC(b);
            }
          }
          if (p && p.slot >= 0) {
            if (p.dev) {
              H7(p);
            } else {
              saveCharacter(p);
            }
          }
          jA(a);
        });
      }
    },
    h = (p) => {
      if (
        p.key === "Enter" &&
        document.getElementById("options").classList.contains("hidden") &&
        document.getElementById("npc-dialog").classList.contains("hidden")
      ) {
        c();
      }
    },
    m = () => {
      window.removeEventListener("keydown", h);
      window.removeEventListener("ro-lang", o);
    };
  jm = () => {
    m();
    hidePanel("charselect");
  };
  const f = () => document.querySelector("#slots .slot.selected");
  ro(
    "charselect",
    (p) => {
      const focused = p.focused;
      if (!(focused != null && focused.closest("#slots"))) return p.kind === "B";
      if (p.kind === "move") {
        const el = Un([...document.querySelectorAll("#slots .slot")], focused, p.dx, p.dy);
        return el ? (s ? ((e = Number(el.dataset.i)), o()) : el.click(), focusIf(f()), true) : false;
      }
      return p.kind === "B" && s
        ? ((s = null), o(), true)
        : p.kind === "A"
          ? (s ? n(s, e) : i() ? c() : u(), true)
          : p.kind === "B";
    },
    (p) =>
      s
        ? [
            ["A", "Mover aquí"],
            ["B", "Cancelar"],
          ]
        : [
            ["A", p != null && p.closest("#slots") ? (i() ? "Jugar" : "Crear") : "Elegir"],
            ["Start", "Opciones"],
          ],
  );
  byId("btn-play").onclick = c;
  byId("btn-create").onclick = u;
  byId("btn-rename").onclick = () => {
    const p = i();
    if (p && !s) {
      r(p);
    }
  };
  byId("btn-move").onclick = () => {
    var p;
    s = s ? null : (((p = i()) == null ? undefined : p.id) ?? null);
    o();
  };
  byId("btn-sort").onclick = () => {
    var v;
    if (s) return;
    const p = (v = i()) == null ? undefined : v.id;
    QI();
    const b = p && loadCharacters().find((x) => x.id === p);
    if (b) {
      e = b.slot;
    }
    o();
  };
  byId("btn-delete").onclick = () => {
    const p = i();
    if (!p) return;
    const bold = document.createElement("b");
    bold.textContent = p.name;
    confirmDialog(
      translate("Borrar personaje"),
      translate("¿Borrar a {who}? Se perderán sus récords y su equipo inicial.", { who: bold.outerHTML }),
      translate("Borrar"),
      () => {
        ZI(p.id);
        o();
      },
    );
  };
  const g = () => {
    if (isDevMode())
      return confirmDialog(
        translate("Borrar datos de pruebas"),
        translate(
          "¿Borrar todos los personajes de pruebas, su equipo y todo lo que han guardado? Tu cuenta normal no se toca.",
        ),
        translate("Borrar todo"),
        () => {
          LX();
          mh();
          e = 0;
          o();
        },
      );
    const p = loggedAccount(),
      name = p ? p.name : translate("BORRAR"),
      bold = document.createElement("b");
    bold.textContent = name;
    npcDialog(
      translate("Borrar progreso"),
      (p
        ? translate(
            "¿Borrar todo el progreso de tu cuenta? Se perderán <b>todos los personajes</b>, el inventario, las cartas, los minerales, los Puntos Kafra y las clases desbloqueadas, también en el servidor y en todos tus dispositivos. Tu usuario sigue existiendo y podrás empezar de cero con él. <b>No se puede deshacer.</b>",
          )
        : translate(
            "¿Borrar todo el progreso de invitado de este navegador? Se perderán <b>todos los personajes</b>, el inventario, las cartas, los minerales, los Puntos Kafra y las clases desbloqueadas. <b>No se puede deshacer.</b>",
          )) +
        `<p>${translate("Para borrar un solo personaje, usa «Borrar» en la selección de personaje.")}</p><label class="field">${translate("Para confirmarlo, escribe {w}:", { w: bold.outerHTML })}<input id="reset-word" type="text" autocomplete="off" spellcheck="false" /></label>`,
      [
        { label: translate("Cancelar") },
        {
          label: translate("Borrar todo"),
          primary: true,
          run: () => {
            eR();
            mh();
            e = 0;
            o();
          },
        },
      ],
    );
    const lastElementChild = byId("npc-options").lastElementChild,
      resetWordEl = byId("reset-word");
    lastElementChild.disabled = true;
    resetWordEl.oninput = () =>
      (lastElementChild.disabled = resetWordEl.value.trim().toLowerCase() !== name.toLowerCase());
    resetWordEl.focus();
  };
  byId("btn-options").onclick = () =>
    Df(undefined, {
      label: isDevMode() ? translate("Borrar datos de pruebas") : translate("Borrar progreso"),
      hint: isDevMode()
        ? translate("Solo los personajes de pruebas; tu cuenta normal no se toca")
        : translate("Todos los personajes, el inventario, las cartas y los Puntos Kafra de la cuenta"),
      run: g,
    });
  window.addEventListener("keydown", h);
  window.addEventListener("ro-lang", o);
  const y = loadCharacters().sort((p, b) => p.slot - b.slot)[0];
  if (y) {
    e = y.slot;
  }
  o();
  showPanel("charselect");
}
const Nd = [
  ["idle", "Quieto"],
  ["walk", "Andar"],
  ["ready", "Combate"],
  ["attack", "Atacar"],
  ["cast", "Lanzar"],
  ["sit", "Sentado"],
];
function aG(a, e) {
  const t = { gender: "m", hair: 1, hairColor: 0, cloth: 0 },
    s = BASE_JOBS; // so as primeiras classes: a segunda vem pela quest (Covil dos Orcs)
  let n = s[0].id,
    o = 0,
    i = 0,
    r = null,
    l = 0;
  const ccPreviewEl = byId("cc-preview"),
    ctx = ccPreviewEl.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  let h = yJ();
  const m = () => {
      var D;
      return ((D = Dd[n]) == null ? undefined : D.stats) ?? [eG[jobInfo(n).scaling]];
    },
    f = () => {
      const D = m(),
        R = Dd[n]
          ? translate(Dd[n].note)
          : translate("{stat}: de ella sale el daño del {job}.", {
              stat: D[0].toUpperCase(),
              job: jobName(jobInfo(n), t.gender),
            }),
        B = cU(1, h);
      byId("cc-stat-left").textContent = String(B);
      const ccStatsEl = byId("cc-stats");
      ccStatsEl.innerHTML =
        STAT_DEFS.map(
          ({
            id,
            name,
          }) => `<div class="cc-stat${D.includes(id) ? " main" : ""}" data-uid="stat-${id}"><b>${name}${D.includes(id) ? "<i>★</i>" : ""}</b>
      <button class="ro-btn small" data-s="${id}" data-d="-1" ${h[id] > nU ? "" : "disabled"}>−</button>
      <span>${h[id]}</span>
      <button class="ro-btn small" data-s="${id}" data-d="1" ${_J(1, h, id) ? "" : "disabled"}>+</button>
      <small class="cc-stat-cost">${h[id] < rU ? `${translate("coste")} ${NP(h[id])}` : translate("máx.")}</small></div>`,
        ).join("") + `<div class="cc-main-note"><i>★</i> ${R}</div>`;
      ccStatsEl.querySelectorAll("button").forEach((el) => {
        el.onclick = () => {
          const Y = el.dataset.s;
          if (el.dataset.d === "1" ? _J(1, h, Y) : h[Y] > nU) {
            h[Y] += Number(el.dataset.d);
          }
          byId("cc-error").textContent = "";
          y(Y);
          f();
        };
      });
    },
    g = (D) => {
      const statDef = STAT_DEFS.find((statDef2) => statDef2.id === D),
        B = m().includes(D)
          ? `<div class="stat-tip-main">★ ${Dd[n] ? translate(Dd[n].note) : translate("La estadística de daño del {job}.", { job: jobName(jobInfo(n), t.gender) })}</div>`
          : "";
      return `<div class="stat-tip"><b>${statDef.name}</b> ${statDef.desc}${B}</div>`;
    },
    y = (D) => {
      if (isTouchDevice) {
        byId("cc-stat-desc").innerHTML = g(D);
      }
    };
  tn(byId("cc-stats"), ".cc-stat", (el) => g(el.dataset.uid.slice(5)));
  byId("cc-stats").onclick = (D) => {
    const el = D.target.closest(".cc-stat");
    if (el) {
      y(el.dataset.uid.slice(5));
    }
  };
  byId("cc-stat-desc").classList.toggle("hidden", !isTouchDevice);
  byId("cc-stat-desc").textContent = translate("Toca una estadística para ver qué hace.");
  const p = () => {
      for (h = yJ(); ; ) {
        const D = STAT_DEFS.map((statDef) => statDef.id).filter((R) => _J(1, h, R));
        if (!D.length) break;
        h[D[Math.floor(Math.random() * D.length)]]++;
      }
      f();
    },
    ccNameEl = byId("cc-name");
  ccNameEl.value = "";
  byId("cc-error").textContent = "";
  const v = () => {
      const D = ++l;
      nJ(n, t, Z7(n)).then((R) => {
        if (D === l) {
          r = R;
        }
      });
    },
    x = () => {
      const ccJobsEl = byId("cc-jobs");
      ccJobsEl.innerHTML = "";
      for (const O of s) {
        const button = document.createElement("button"),
          _ = O.rank === 2 ? undefined : secretStageForJob(O.id),
          F = _ !== undefined;
        button.className = `ro-btn job-btn${O.id === n ? " active" : ""}${F ? " locked" : ""}`;
        const V =
          O.rank === 2
            ? `job_${O.id === "bard" && t.gender === "f" ? "dancer" : O.id}`
            : SKILLS[O.start].icon;
        button.innerHTML = `<img src="${assets.icons.get(V) ?? assets.icons.get(SKILLS[O.start].icon)}"><span>${jobName(O, t.gender)}</span>${F ? '<i class="job-lock">🔒</i>' : ""}`;
        button.title = F ? DM(O.name, _) : O.desc;
        button.onclick = () => {
          if (F) {
            byId("cc-error").textContent = `🔒 ${DM(O.name, _)}`;
            return;
          }
          byId("cc-error").textContent = "";
          n = O.id;
          if (!oJ(n, t.gender, t.cloth)) {
            t.cloth = 0;
          }
          k();
        };
        ccJobsEl.appendChild(button);
      }
      const R = jobInfo(n),
        B = SKILLS[R.start],
        U = (O) =>
          `<img class="tree-icon" src="${assets.icons.get(SKILLS[O].icon)}" title="${SKILLS[O].name}${aX(SKILLS[O].name) ? ` (${aX(SKILLS[O].name)})` : ""}: ${SKILLS[O].desc(1)}${SKILLS[O].needsShield ? ` (${translate("requiere escudo")})` : ""}">`,
        Y = (XT[R.id] ?? Dp[R.id] ?? [])
          .filter((O) => SKILLS[O].kind === "weapon")
          .map(U)
          .join(""),
        G =
          R.rank === 2
            ? `<br>🔧 ${translate("Personaje de pruebas: empieza a Nv {lv} y Job Lv {jl}, con todos sus puntos por repartir y equipo legendario de unos {gs} de gearscore.", { lv: NM, jl: OM, gs: uc })}`
            : "";
      byId("cc-jobinfo").innerHTML =
        `<b>${jobName(R, t.gender)}</b> — ${R.desc}<br>HP <b>${R.hp}</b> · ${translate("Velocidad")} <b>${R.speed}</b> · ${translate("Armadura")} <b>${R.armor}</b><br>${translate("Empieza con el ataque de su arma")} · ${translate("Emblemática")}: ${U(B.id)} <b>${B.name}</b> (${translate("en la 1.ª subida")})<div class="tree"><span>${translate("Habilidades")}</span>${Y}</div>${G}`;
    },
    k = () => {
      const D = sJ(t.gender);
      if (!D.includes(t.hair)) {
        t.hair = D[0];
      }
      const R = lV(t.gender, t.hair),
        B = _1(n, t.gender);
      if (R && t.hairColor >= R.palettes) {
        t.hairColor = 0;
      }
      if (B && !oJ(n, t.gender, t.cloth)) {
        t.cloth = 0;
      }
      document
        .querySelectorAll("[data-gender]")
        .forEach((el) => el.classList.toggle("active", el.dataset.gender === t.gender));
      byId("cc-hair").textContent = `${D.indexOf(t.hair) + 1} / ${D.length}`;
      x();
      f();
      Nf(
        byId("cc-haircolors"),
        [...Array((R == null ? undefined : R.palettes) ?? 1).keys()],
        t.hairColor,
        R,
        false,
        (U) => {
          t.hairColor = U;
          k();
        },
      );
      Nf(byId("cc-clothcolors"), tJ(n, t.gender), t.cloth, B, true, (U) => {
        t.cloth = U;
        k();
      });
      byId("cc-anim").textContent = translate(Nd[i][1]);
      v();
    },
    M = (D) => {
      const R = sJ(t.gender),
        idx = R.indexOf(t.hair);
      t.hair = R[(idx + D + R.length) % R.length];
      k();
    };
  document.querySelectorAll("[data-gender]").forEach((el) => {
    el.onclick = () => {
      t.gender = el.dataset.gender;
      k();
    };
  });
  byId("cc-hair-prev").onclick = () => M(-1);
  byId("cc-hair-next").onclick = () => M(1);
  byId("cc-rot-l").onclick = () => (o = (o + 1) % 8);
  byId("cc-rot-r").onclick = () => (o = (o + 7) % 8);
  byId("cc-anim").onclick = () => {
    i = (i + 1) % Nd.length;
    byId("cc-anim").textContent = translate(Nd[i][1]);
  };
  byId("cc-random").onclick = () => {
    var U;
    t.gender = Math.random() < 0.5 ? "m" : "f";
    const D = sJ(t.gender);
    t.hair = D[Math.floor(Math.random() * Math.min(D.length, 30))];
    t.hairColor = Math.floor(
      Math.random() * (((U = lV(t.gender, t.hair)) == null ? undefined : U.palettes) ?? 1),
    );
    const R = s.filter((z) => z.rank === 2 || secretStageForJob(z.id) === undefined);
    n = R[Math.floor(Math.random() * R.length)].id;
    byId("cc-error").textContent = "";
    const B = tJ(n, t.gender);
    t.cloth = B[Math.floor(Math.random() * B.length)];
    p();
    if (!ccNameEl.value.trim()) {
      ccNameEl.value = tG();
    }
    k();
  };
  const E = (D) => (D == null ? undefined : D.closest("#cc-stats .cc-stat")) ?? null,
    $ = (el) =>
      el
        ? (el.querySelector('button[data-d="1"]:not(:disabled)') ??
          el.querySelector('button[data-d="-1"]:not(:disabled)'))
        : null;
  ro(
    "charcreate",
    (D) => {
      var z;
      if (D.kind === "enter") {
        const el2 = document.querySelector("#cc-jobs .active");
        if (el2) {
          focusIf(el2);
        }
        return !!el2;
      }
      const el = E(D.focused);
      if (!el) return false;
      const B = el.dataset.uid.slice(5),
        U = () => focusIf($(document.querySelector(`#cc-stats .cc-stat[data-uid="stat-${B}"]`)));
      if ((D.kind === "move" && D.dx) || D.kind === "A") {
        if ((z = el.querySelector(`button[data-d="${D.kind === "A" ? 1 : D.dx}"]:not(:disabled)`)) != null) {
          z.click();
        }
        U();
        return true;
      }
      if (D.kind === "move") {
        const Y = [...document.querySelectorAll("#cc-stats .cc-stat")];
        for (let G = Y.indexOf(el) + D.dy; G >= 0 && G < Y.length; G += D.dy) {
          const O = $(Y[G]);
          if (O) {
            focusIf(O);
            return true;
          }
        }
        return false;
      }
      return false;
    },
    (D) =>
      E(D)
        ? [
            ["←/→", "−1 / +1"],
            ["A", "+1"],
            ["B", "Cancelar"],
          ]
        : null,
  );
  let C = false;
  const L = (D) => {
    if (!C) {
      C = true;
      N();
      hidePanel("charcreate");
      window.removeEventListener("keydown", j);
      e(D);
    }
  };
  let T = false;
  const q = async () => {
      if (T) return;
      const D = Mb(ccNameEl.value);
      if (D) {
        byId("cc-error").textContent = D;
        ccNameEl.focus();
        return;
      }
      const R = {
        id: hC(),
        slot: a,
        name: ccNameEl.value.trim(),
        job: n,
        look: { ...t },
        createdAt: Date.now(),
        record: II(),
        ...OI(n, false, h),
      };
      if ((jobInfo(n).rank === 2 && Object.assign(R, { dev: true, level: NM, jobLevel: OM }), !R.dev)) {
        T = true;
        try {
          await iT(R.id, R.name);
        } catch (err) {
          if (C) return;
          byId("cc-error").textContent = err.message;
          ccNameEl.focus();
          return;
        } finally {
          T = false;
        }
        const B = C ? null : Mb(R.name);
        if (B) {
          byId("cc-error").textContent = B;
          return;
        }
      }
      L(R);
    },
    j = (D) => {
      if (D.key === "Escape") {
        L(null);
      }
      if (D.key === "Enter") {
        q();
      }
      if (document.activeElement !== ccNameEl) {
        if (D.key === "ArrowLeft") {
          o = (o + 1) % 8;
        }
        if (D.key === "ArrowRight") {
          o = (o + 7) % 8;
        }
      }
    };
  byId("cc-cancel").onclick = () => L(null);
  byId("cc-ok").onclick = () => void q();
  ccNameEl.oninput = () => (byId("cc-error").textContent = "");
  window.addEventListener("keydown", j);
  const N = E1(ccPreviewEl, (D) => {
    ctx.clearRect(0, 0, ccPreviewEl.width, ccPreviewEl.height);
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.beginPath();
    ctx.ellipse(ccPreviewEl.width / 2, ccPreviewEl.height - 30, 34, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    if (r) {
      iJ(
        ctx,
        r,
        Nd[i][0] === "attack" ? pw(r) : Nd[i][0],
        o,
        Math.floor(D / 120),
        ccPreviewEl.width / 2,
        ccPreviewEl.height - 30,
        2,
      );
    }
  });
  k();
  f();
  showPanel("charcreate");
  if (!isTouchDevice) {
    setTimeout(() => ccNameEl.focus(), 50);
  }
}
const Of = {
  "/!": 0,
  "/?": 1,
  "/ho": 2,
  "/lv": 3,
  "/lv2": 4,
  "/swt": 5,
  "/ic": 6,
  "/an": 7,
  "/ag": 8,
  "/$": 9,
  "/...": 10,
  "/bawi": 11,
  "/rock": 11,
  "/gawi": 12,
  "/scissors": 12,
  "/bo": 13,
  "/paper": 13,
  "/thx": 15,
  "/wah": 16,
  "/sry": 17,
  "/heh": 18,
  "/swt2": 19,
  "/hmm": 20,
  "/no1": 21,
  "/??": 22,
  "/omg": 23,
  "/oh": 24,
  "/x": 25,
  "/hlp": 26,
  "/go": 27,
  "/sob": 28,
  "/gg": 29,
  "/kis": 30,
  "/kis2": 31,
  "/pif": 32,
  "/ok": 33,
  "/bzz": 35,
  "/rice": 36,
  "/awsm": 37,
  "/meh": 38,
  "/shy": 39,
  "/pat": 40,
  "/mp": 41,
  "/slur": 42,
  "/com": 43,
  "/yawn": 44,
  "/grat": 45,
  "/hp": 46,
  "/fsh": 51,
  "/spin": 52,
  "/sigh": 53,
  "/dum": 54,
  "/crwd": 55,
  "/desp": 56,
};
const C1 = 57;
const FM = [
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  32,
  33,
  35,
  36,
  37,
  38,
  39,
  40,
  41,
  42,
  43,
  44,
  45,
  46,
  51,
  52,
  53,
  54,
  55,
  56,
  C1,
  73,
  74,
  75,
  76,
  77,
  78,
  79,
  64,
  67,
  68,
];
function zM(a) {
  return a === C1 ? "/dice" : (Object.keys(Of).find((key) => Of[key] === a) ?? `/e${a}`);
}
function HM(a) {
  const e = a.trim().toLowerCase();
  if (e === "/dice") return C1 + Math.floor(Math.random() * 6);
  if (e in Of) return Of[e];
  const match = /^\/e(\d{1,2})$/.exec(e);
  return match && Number(match[1]) < PY ? Number(match[1]) : null;
}
let f0 = null;
function PA() {
  f0 ??
    (f0 = fetch("assets/sprites/fx_emotion.json")
      .then((a) => a.json())
      .catch(() => (f0 = null)));
  return f0;
}
async function GM(a, e = 34) {
  var c;
  const t = await PA();
  if (!t) return null;
  const s = ((c = t.actions["a" + a]) == null ? undefined : c.dirs[0]) ?? [],
    [n, o, i, r] = t.frames[s[Math.floor(s.length * 0.6)]] ?? [0, 0, 0, 0],
    span = document.createElement("span");
  span.className = "emote-icon";
  span.style.cssText = `background-image:url(assets/sprites/${t.image});width:${i}px;height:${r}px;background-position:-${n}px -${o}px;--s:${Math.min(1, e / Math.max(i, r))}`;
  return span;
}
async function sG(a, e = 600) {
  const t = await PA(),
    s = t == null ? undefined : t.actions["a" + a];
  if (!t || !s) return null;
  const o = s.dirs[0].map((y) => t.frames[y]),
    i = Math.max(...o.map(([, , y, , p]) => 2 * Math.max(p, y - p))),
    r = Math.max(...o.map(([, , , , , y]) => y)),
    span = document.createElement("span");
  span.className = "emote-loop";
  span.style.cssText = `width:${i}px;height:${r}px`;
  const span2 = document.createElement("span");
  span2.style.cssText = `position:absolute;background-image:url(assets/sprites/${t.image});background-repeat:no-repeat;image-rendering:pixelated`;
  span.append(span2);
  const u = (y) => {
      if (((span2.hidden = !y), !y)) return;
      const [p, b, v, x, k, M] = y;
      Object.assign(span2.style, {
        width: `${v}px`,
        height: `${x}px`,
        left: `${i / 2 - k}px`,
        top: `${r - M}px`,
        backgroundPosition: `-${p}px -${b}px`,
      });
    },
    h = o.length * s.delay + e,
    now = performance.now();
  let f = false;
  const g = () => {
    if (span.isConnected) f = true;
    else if (f || performance.now() - now > 5e3) return;
    const y = Math.floor(((performance.now() - now) % h) / s.delay);
    u(o[y]);
    requestAnimationFrame(g);
  };
  g();
  return span;
}

export { FM, GM, HM, Yc, jA, sG, zM };
