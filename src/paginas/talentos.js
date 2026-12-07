import "../_ordem/nucleo.js";
import { By, TA, settings } from "../config/preferencias.js";
import { translate } from "../i18n/traducao.js";
import { BASE_JOBS, SECOND_JOBS, jobInfo, jobName, promotionsFor } from "../dados/classes.js";
import { SKILLS } from "../habilidades/registro.js";
import { Dp_2 as Dp, XT } from "../habilidades/conjuracao.js";
import { JT_2 as JT, LQ, TALENTS, TALENT_TREES } from "../talentos/arvores.js";
import { BQ, DQ, K1, VK, WK, a5, canLearnTalent, e5, jQ, o5 } from "../talentos/regras.js";

var ps = { commit: "7e733d390", date: "2026-12-01T18:20:30.000Z" };
const byId = (s) => document.getElementById(s);
const escapeHtml = (s) =>
  s.replace(/[&<>"]/g, (a) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[a]);
const D = new Map();
const k = (s) => D.get(s) ?? "";
function H(s) {
  var a;
  return (s.rank ?? 1) >= 2
    ? k(`job_${s.id}`)
    : k(((a = SKILLS[s.start]) == null ? undefined : a.icon) ?? "");
}
let w = BASE_JOBS[0].id;
const z = 50;
const B = new Map();
const L = (s) => B.get(s) ?? B.set(s, {}).get(s);
let E = false;
function K(s, a) {
  var i;
  if ((jobInfo(s).rank ?? 1) < 2) return;
  const n = ((i = TALENT_TREES[s]) == null ? undefined : i.findIndex((o, r) => e5(s, r, a) > 0)) ?? -1;
  return n >= 0 ? n : undefined;
}
function U(s) {
  const a = L(s.job);
  return canLearnTalent(s, s.job, z, a, K(s.job, a));
}
function _(s, a) {
  const n = L(s.job);
  return a
    ? jQ(s, n)
      ? (--n[s.id] <= 0 && delete n[s.id], true)
      : false
    : U(s)
      ? ((n[s.id] = (n[s.id] ?? 0) + 1), true)
      : false;
}
function us(s) {
  var d, c, f;
  const a = VK(s)
      .map((u) => TALENTS[u])
      .filter(Boolean),
    n = L(s.job),
    i = [
      `<b class="n">${escapeHtml(s.name)}</b> <span class="muted">${n[s.id] ?? 0}/${s.maxRank}${s.learn ? " · " + translate("aprende una skill") : ""}</span>`,
      escapeHtml(s.desc(1)),
    ];
  if (!s.learn && s.maxRank > 1) {
    i.push(`<span class="muted">${translate("Al máximo")}: ${escapeHtml(s.desc(s.maxRank))}</span>`);
  }
  if (s.weapons) {
    i.push(
      `<span class="wpn">${translate("Solo con {weapons}", { weapons: s.weapons.map(LQ).join(translate(" o ")) })}</span>`,
    );
  }
  if (s.needsShield) {
    i.push(`<span class="wpn">${translate("Solo con escudo")}</span>`);
  }
  const o = s.path ? ((d = TALENT_TREES[s.job][s.branch].paths) == null ? undefined : d[s.path]) : undefined;
  if (o) {
    i.push(
      `<span class="wpn">${translate("Camino")}: <b>${escapeHtml(o.name)}</b> — ${escapeHtml(o.desc)}</span>`,
    );
  }
  if (s.row > 0 && !o5(s, n)) {
    i.push(
      `<span class="req">${translate("Requiere {n} puntos en {branch}.", { n: s.row * JT, branch: TALENT_TREES[s.job][s.branch].name })}</span>`,
    );
  }
  for (const u of a) {
    if ((n[u.id] ?? 0) < u.maxRank) {
      i.push(
        `<span class="req">${translate("Requiere {talent} al máximo ({n}/{max}).", { talent: escapeHtml(u.name), n: n[u.id] ?? 0, max: u.maxRank })}</span>`,
      );
    }
  }
  const r = WK(s, n);
  if (r) {
    i.push(
      `<span class="req">${translate("Camino cerrado: ya vas por {path}. Los dos caminos de una skill no se juntan.", { path: escapeHtml(((f = (c = TALENT_TREES[s.job][s.branch].paths) == null ? undefined : c[r]) == null ? undefined : f.name) ?? r) })}</span>`,
    );
  }
  return i.join("<br>");
}
function ms(s) {
  const a = SKILLS[s];
  return a ? `<b class="n">${escapeHtml(a.name)}</b><br>${escapeHtml(a.desc(1))}` : "";
}
function fs(s, a) {
  const n = TALENT_TREES[s][a],
    i = BQ(s),
    o = Object.values(TALENTS).filter((value) => value.job === s && value.branch === a),
    r = Math.max(
      1,
      ...Object.values(TALENTS)
        .filter((value) => value.job === s)
        .map((value) => value.row + 1),
    ),
    d = o.reduce((e, p) => e + p.maxRank, 0),
    c = L(s),
    f = e5(s, a, c),
    u = K(s, c),
    R = u !== undefined && u !== a,
    O = (e) => (e + 0.5) * 100,
    q = (e) => (e + 0.5) * 100,
    V = o
      .flatMap((e) => VK(e).map((p) => [TALENTS[p], e]))
      .filter(([e]) => e)
      .map(([e, p]) => {
        const j = (c[e.id] ?? 0) >= e.maxRank && !WK(p, c) && !R;
        return `<polyline points="${O(e.col)},${q(e.row)} ${O(p.col)},${q(e.row)} ${O(p.col)},${q(p.row) - 32}" fill="none" stroke="${j ? "#3f9a55" : "#8fa8de"}" stroke-width="6" marker-end="url(#${j ? "ahon" : "ah"})" />`;
      })
      .join(""),
    F = Array.from(
      { length: r - 1 },
      (e, p) =>
        `<div class="tier${f >= (p + 1) * JT ? " open" : ""}" style="top:${((p + 1) / r) * 100}%"><span>${(p + 1) * JT}</span></div>`,
    ).join(""),
    Q = o
      .map((e) => {
        const p = c[e.id] ?? 0,
          j =
            p >= e.maxRank
              ? "maxed"
              : p > 0
                ? "some"
                : WK(e, c)
                  ? "locked closed"
                  : !o5(e, c) || !K1(e, c) || R
                    ? "locked"
                    : U(e)
                      ? "can"
                      : "",
          X = [
            "talent",
            e.learn ? "learn" : "",
            !e.learn && e.row === r - 1 && e.maxRank === 1 ? "final" : "",
            j,
          ]
            .filter(Boolean)
            .join(" "),
          Y = e.weapons ? '<span class="w">⚔</span>' : e.needsShield ? '<span class="w">🛡</span>' : "";
        return `<div class="${X}" data-t="${e.id}" style="left:${((e.col + 0.5) / i) * 100}%;top:${((e.row + 0.5) / r) * 100}%"><img src="${k(e.icon)}" alt="">${Y}<span class="rk">${e.learn && !p ? "★" : `${p}/${e.maxRank}`}</span></div>`;
      })
      .join("");
  return `<div class="tree${R ? " off" : ""}"><div class="tree-head"><img src="${k(n.icon)}" alt=""><span>${escapeHtml(n.name)}</span><span class="pts">${f} / ${translate("{n} rangos", { n: d })}</span></div>
    <div class="tree-desc">${escapeHtml(n.desc)}${
      n.paths
        ? `<div class="paths">${Object.values(n.paths)
            .map((value) => `<span title="${escapeHtml(value.desc)}">${escapeHtml(value.name)}</span>`)
            .join("")}</div>`
        : ""
    }</div>
    <div class="board" style="height:${r * 62}px">${F}
      <svg viewBox="0 0 ${i * 100} ${r * 100}" preserveAspectRatio="none"><defs><marker id="ah" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 z" fill="#8fa8de" /></marker><marker id="ahon" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 z" fill="#3f9a55" /></marker></defs>${V}</svg>
      ${Q}</div></div>`;
}
function b() {
  document.documentElement.lang = settings.lang;
  document
    .querySelectorAll(".lang button")
    .forEach((el) => el.classList.toggle("active", el.dataset.l === settings.lang));
  document.title = `${translate("Árboles de talentos")} · Rune Survivors`;
  byId("title").textContent = translate("Árboles de talentos");
  byId("home").textContent = translate("Jugar");
  byId("lead").textContent = translate(
    "Los talentos de todas las clases, tal como están ahora en el juego. Pasa el ratón (o toca) por un talento o una skill para ver lo que hace.",
  );
  byId("foot").innerHTML =
    `${translate("Cada clase tiene 3 ramas; las filas se abren cada {n} puntos puestos en la rama.", { n: JT })} <a href="./">${translate("Volver al juego")}</a>`;
  byId("jobs").innerHTML = BASE_JOBS.map((baseJob) => {
    const r = (c) =>
        `<button class="job${c.id === baseJob.id ? " first" : ""}${c.id === w ? " active" : ""}" data-job="${c.id}"><img src="${H(c)}" alt="">${escapeHtml(jobName(c, "m"))}${c.nameF ? ` / ${escapeHtml(jobName(c, "f"))}` : ""}</button>`,
      d = promotionsFor(baseJob.id);
    return `<div class="line">${r(baseJob)}<div class="seconds">${d.length ? d.map(r).join("") : `<span class="none">${translate("Sin 2nd job por ahora")}</span>`}</div></div>`;
  }).join("");
  const s = jobInfo(w),
    a = (s.rank ?? 1) >= 2,
    n = a
      ? (Dp[s.id] ?? [])
      : [
          s.start,
          ...(XT[s.id] ?? []).filter((o) => {
            var r;
            return o !== s.start && ((r = SKILLS[o]) == null ? undefined : r.kind) === "weapon";
          }),
        ],
    i = a
      ? translate(
          "Viene de {base}, cuyo árbol conserva (50 puntos). Al subir eliges <b>una sola</b> de estas tres ramas como especialización y pones en ella sus 50 puntos: suma sus 2 skills. Cada clase de 2nd job está aún en desarrollo y puede cambiar.",
          { base: escapeHtml(jobInfo(s.base ?? "").name) },
        )
      : translate(
          "50 puntos de talento (uno por cada Job Lv), repartidos como quieras entre sus tres ramas.",
        );
  byId("job").innerHTML =
    `<div class="jobhead"><img src="${H(s)}" alt=""><h2>${escapeHtml(jobName(s, "m"))}${s.nameF ? ` / ${escapeHtml(jobName(s, "f"))}` : ""}</h2>
      <span class="tag">${a ? translate("2nd job") : translate("1st job")}</span>${a ? `<span class="tag dev">${translate("En desarrollo")}</span>` : ""}</div>
    <p class="jobdesc">${escapeHtml(s.desc)}</p>
    <div class="rule">${i}</div>
    <div class="skills"><span>${a ? translate("Skills que enseñan sus ramas") : translate("Skills")}</span>${n
      .filter((o) => SKILLS[o])
      .map((o) => `<div class="skill" data-s="${o}"><img src="${k(SKILLS[o].icon)}" alt=""></div>`)
      .join("")}</div>
    <div class="calc"><b>${translate("Puntos: {n}/{max}", { n: a5(L(s.id), s.id), max: DQ(z) })}</b>
      <span class="mode"><button data-mode="add" class="${E ? "" : "active"}">${translate("Poner puntos")}</button><button data-mode="remove" class="${E ? "active" : ""}">${translate("Quitar puntos")}</button></span>
      <button data-reset>${translate("Reiniciar talentos")}</button><span class="muted">${translate("Clic en un talento para poner un punto; clic derecho (o el modo Quitar puntos) para quitarlo.")}</span></div>
    <div class="trees">${(TALENT_TREES[s.id] ?? []).map((o, r) => fs(s.id, r)).join("")}</div>
    <div class="legend"><span><i class="l"></i>${translate("Aprende una skill")}</span><span><i class="f"></i>${translate("Talento final")}</span><span>⚔ ${translate("Solo con ciertas armas")}</span><span>${translate("El número: rangos del talento")}</span></div>`;
}
function P(s) {
  if (!(!jobInfo(s) || jobInfo(s).id !== s)) {
    w = s;
    history.replaceState(null, "", `#${s}`);
    b();
  }
}
function A(el) {
  const tipEl = byId("tip");
  if ((document.querySelectorAll(".talent.on").forEach((el2) => el2.classList.remove("on")), el.dataset.t)) {
    el.classList.add("on");
    tipEl.innerHTML = us(TALENTS[el.dataset.t]);
  } else if (el.dataset.s) tipEl.innerHTML = ms(el.dataset.s);
  else return;
  tipEl.classList.add("show");
  const rect = el.getBoundingClientRect(),
    offsetWidth = tipEl.offsetWidth,
    offsetHeight = tipEl.offsetHeight,
    r = Math.max(8, Math.min(innerWidth - offsetWidth - 8, rect.left + rect.width / 2 - offsetWidth / 2)),
    d = rect.bottom + 8,
    c = d + offsetHeight <= innerHeight - 8 ? d : Math.max(8, rect.top - offsetHeight - 8);
  tipEl.style.left = `${r}px`;
  tipEl.style.top = `${c}px`;
}
function J(s) {
  b();
  const el = document.querySelector(`[data-t="${s}"]`);
  if (el) {
    A(el);
  }
}
function M() {
  byId("tip").classList.remove("show");
  document.querySelectorAll(".talent.on").forEach((el) => el.classList.remove("on"));
}
async function $s() {
  try {
    const data = await (await fetch(`assets/manifest.json?v=${ps.commit}`)).json();
    for (const [key, value] of Object.entries(data.icons)) D.set(key, "assets/" + value);
  } catch {}
  const s = (location.hash.slice(1) || new URLSearchParams(location.search).get("job") || "").toLowerCase();
  if (s && [...BASE_JOBS, ...SECOND_JOBS].some((a) => a.id === s)) {
    w = s;
  }
  document.addEventListener("click", (a) => {
    const target = a.target,
      el = target.closest("[data-job]");
    if (el) return P(el.dataset.job);
    const el2 = target.closest(".lang button");
    if (el2) return TA({ lang: el2.dataset.l });
    const el3 = target.closest("[data-mode]");
    if (el3) {
      E = el3.dataset.mode === "remove";
      return b();
    }
    if (target.closest("[data-reset]")) {
      B.delete(w);
      return b();
    }
    const el4 = target.closest("[data-t], [data-s]");
    if (el4 != null && el4.dataset.t && _(TALENTS[el4.dataset.t], E || a.shiftKey)) return J(el4.dataset.t);
    if (el4) {
      A(el4);
    } else {
      M();
    }
  });
  document.addEventListener("contextmenu", (ev) => {
    const el = ev.target.closest("[data-t]");
    if (el) {
      ev.preventDefault();
      if (_(TALENTS[el.dataset.t], true)) {
        J(el.dataset.t);
      }
    }
  });
  document.addEventListener("mouseover", (a) => {
    const el = a.target.closest("[data-t], [data-s]");
    if (el) {
      A(el);
    }
  });
  document.addEventListener("mouseout", (a) => {
    const el = a.target.closest("[data-t], [data-s]");
    if (el && !el.contains(a.relatedTarget)) {
      M();
    }
  });
  window.addEventListener("scroll", M, { passive: true });
  window.addEventListener("hashchange", () => P(location.hash.slice(1)));
  By(() => b());
}
$s();
