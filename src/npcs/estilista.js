import { Bc, G_, H_, PETS, Wn, Wo, gn, kw, petName, yb } from "../pets/pets.js";
import { Qs } from "../fases/fases.js";
import {
  Cn,
  Ho,
  accountStats,
  getCharacter,
  loadCharacters,
  qw,
  saveCharacter,
} from "../conta/conta-e-personagens.js";
import { hidePanel, showPanel } from "../interface/escolha-de-cartas.js";
import { fetchEndless } from "../rede/servidor.js";
import { Xc } from "../itens/comercio.js";
import { E1, Nf } from "../interface/opcoes.js";
import { monsterIconUrl } from "../fases/segredos.js";
import { Dg, _1, e3 } from "../rede/conexao-da-partida.js";
import { audio, itemIconUrl, itemName } from "../motor/recursos.js";
import { formatDecimal, translate } from "../i18n/traducao.js";
import { isDevMode, isDevTools } from "../dados/fases-e-save.js";
import { _1_2, lV, nJ, oJ, sJ, tJ, zP } from "../motor/png.js";
import { iJ } from "../motor/sprite-de-personagem.js";

const byId = (a) => document.getElementById(a);
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
function f9(a) {
  let e = "acc",
    t = "";
  const s = () => {
      byId("pk-kafra").innerHTML = Xc(Ho(), (u) => u.toLocaleString(translate("es-ES")));
    },
    n = (u, h, m, f, g = false) =>
      `<div class="chr-ach${g ? " done" : ""}"><span class="pk-icon">${u ? `<img src="${u}" alt="">` : ""}</span><div class="chr-info"><b>${h}</b><small>${m}</small></div>${f}</div>`,
    o = () => {
      const u = Bc(),
        h = Ho(),
        m = (g) => (u.pets[g] ? (u.pets[g].acc ? 2 : yb(g, u) ? 1 : 0) : 3),
        f = PETS.filter((g) => g.acc).sort((g, y) => m(g.id) - m(y.id));
      byId("pk-list").innerHTML = f
        .map((g) => {
          const y = u.pets[g.id],
            p = yb(g.id, u),
            b = `${escapeHtml(itemName(g.acc))} <small>· ${escapeHtml(petName(g.id))}</small>`;
          if (y != null && y.acc)
            return n(
              itemIconUrl(g.acc),
              b,
              translate("Puesto: bonus ×{m}", { m: formatDecimal(gn, 1) }),
              `<span class="chr-maxed">${translate("Comprado")}</span>`,
              true,
            );
          const v = p
            ? `<span class="chr-maxed pk-locked">${translate("Bloqueado")}</span>`
            : `<button class="ro-btn small${h >= Wn ? " primary" : ""}" data-acc="${g.id}"${h >= Wn ? "" : " disabled"}>${translate("Comprar")} · ${Wn}</button>`;
          return n(
            itemIconUrl(g.acc),
            b,
            p || translate("Bonus del pet ×{m}", { m: formatDecimal(gn, 1) }),
            v,
          );
        })
        .join("");
      byId("pk-list")
        .querySelectorAll("[data-acc]")
        .forEach((el) => {
          el.onclick = () => {
            const acc = el.dataset.acc;
            if (Ho() < Wn || !H_(acc)) return;
            qw(-Wn);
            audio.ui("ef_coin", 0.5);
            const p = PETS.find((b) => b.id === acc);
            t = translate("¡{pet} ya lleva su {acc}!", {
              pet: `<b>${escapeHtml(petName(acc))}</b>`,
              acc: escapeHtml(itemName(p.acc)),
            });
            r();
          };
        });
    },
    i = () => {
      const u = Bc(),
        kills = accountStats().kills;
      byId("pk-list").innerHTML = PETS.filter((m) => m.from)
        .map((m) => {
          const f = `${escapeHtml(petName(m.from))} → ${escapeHtml(petName(m.id))}`;
          if (u.pets[m.id])
            return n(
              monsterIconUrl(Wo(m.id)),
              f,
              translate("Ya lo tienes."),
              `<span class="chr-maxed">${translate("Conseguido")}</span>`,
              true,
            );
          const g = kw(m.id, kills, u),
            y = `<button class="ro-btn small${g ? "" : " primary"}" data-evo="${m.id}"${g ? " disabled" : ""}>${translate("Evolucionar")}</button>`;
          return n(monsterIconUrl(Wo(m.id)), f, g || translate("¡Listo para evolucionar!"), y);
        })
        .join("");
      byId("pk-list")
        .querySelectorAll("[data-evo]")
        .forEach((el) => {
          el.onclick = () => {
            const evo = el.dataset.evo;
            if (G_(evo, accountStats().kills)) {
              audio.ui("ef_angelus", 0.5);
              t = translate("¡Ha nacido {pet}! Llévalo desde la pestaña Pets del personaje.", {
                pet: `<b>${escapeHtml(petName(evo))}</b>`,
              });
              r();
            }
          };
        });
    },
    r = () => {
      s();
      document
        .querySelectorAll("#petkeeper .tab-btn")
        .forEach((el) => el.classList.toggle("active", el.dataset.pk === e));
      if (e === "acc") {
        o();
      } else {
        i();
      }
      byId("pk-note").innerHTML =
        t ||
        `<span class="muted">${e === "acc" ? translate("Cada pet puede llevar su accesorio de RO cuando llega a Cordial. Los Puntos Kafra se ganan vendiendo equipo y cartas.") : translate("Los pets de los jefes nacen evolucionando al de antes: con él en Leal y el jefe vencido varias veces. El de antes se queda.")}</span>`;
    };
  document.querySelectorAll("#petkeeper .tab-btn").forEach(
    (el) =>
      (el.onclick = () => {
        e = el.dataset.pk;
        t = "";
        r();
      }),
  );
  const l = () => {
      window.removeEventListener("keydown", c);
      hidePanel("petkeeper");
      a();
    },
    c = (u) => {
      if (u.key === "Escape") {
        l();
      }
    };
  window.addEventListener("keydown", c);
  byId("pk-close").onclick = l;
  r();
  showPanel("petkeeper");
}
const byId_7 = (a) => document.getElementById(a);
const DYES = [
  ["Blood Savage", ""],
  ["Bronze Sentry", "Se desbloquea en la Endless Tower (próximamente)"],
  ["Black Guard", "Se desbloquea en la Endless Tower (próximamente)"],
  ["Shadow", "Se desbloquea al superar Shadow Niff (próximamente)"],
];
function openStylist(a, e) {
  const t = tJ(a, e.gender),
    s = zP().filter((o) => !o.creation && !t.includes(o.row)),
    n = (o) => {
      const idx = DYES.findIndex(([r]) => r === o);
      return idx < 0 ? DYES.length : idx;
    };
  return [...t, ...s.sort((o, i) => n(o.name) - n(i.name)).map((o) => o.row)];
}
function Lv(a, e, t, s) {
  var i;
  if (t === s || isDevTools() || tJ(a, e.gender).includes(t)) return;
  const n = zP().find((r) => r.row === t);
  if (n && e3(n.name)) return;
  const o = Dg.find((r) => r.name === (n == null ? undefined : n.name));
  return o
    ? translate("Se desbloquea al superar el piso {n} de la Endless Tower", { n: o.towerFloor })
    : translate(
        ((i = DYES.find(([r]) => r === (n == null ? undefined : n.name))) == null ? undefined : i[1]) ??
          "Tinte especial: se consigue más adelante",
      );
}
let Po = null;
const P0 = new Set();
function y9(a) {
  if (!Dg.every((e) => e3(e.name)))
    for (const e of loadCharacters()) {
      if (!(e.id === "dev" || P0.has(e.id))) {
        P0.add(e.id);
        fetchEndless(e.id).then(
          (t) => {
            if (_1(t.progress.best)) {
              a();
            }
          },
          () => P0.delete(e.id),
        );
      }
    }
}
function t3() {
  if (Po != null) {
    Po();
  }
}
function b9(a, e) {
  t3();
  const character = getCharacter(a);
  if (!character) return;
  const s = Cn(character),
    n = Qs(character),
    o = { ...character.look },
    i = { ...character.look };
  let r = 0,
    l = null,
    c = 0,
    u = "";
  const stPreviewEl = byId_7("st-preview"),
    ctx = stPreviewEl.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  const f = () => i.hair === o.hair && i.hairColor === o.hairColor && i.cloth === o.cloth,
    g = () => {
      const E = sJ(i.gender);
      if (!E.includes(i.hair)) {
        i.hair = E[0];
      }
      const $ = lV(i.gender, i.hair),
        C = _1_2(s, i.gender);
      if ($ && i.hairColor >= $.palettes) {
        i.hairColor = 0;
      }
      if (C && !oJ(s, i.gender, i.cloth)) {
        i.cloth = 0;
      }
      byId_7("st-hair").textContent = `${E.indexOf(i.hair) + 1} / ${E.length}`;
      Nf(
        byId_7("st-haircolors"),
        [...Array(($ == null ? undefined : $.palettes) ?? 1).keys()],
        i.hairColor,
        $,
        false,
        (T) => {
          i.hairColor = T;
          u = "";
          g();
        },
      );
      Nf(
        byId_7("st-clothcolors"),
        openStylist(s, i),
        i.cloth,
        C,
        true,
        (T) => {
          i.cloth = T;
          u = "";
          g();
        },
        (T) => Lv(s, i, T, o.cloth),
      );
      byId_7("st-ok").disabled = f() || !!y();
      byId_7("st-reset").disabled = f();
      p();
      const L = ++c;
      nJ(s, i, n).then((T) => {
        if (L === c) {
          l = T;
        }
      });
    },
    y = () => Lv(s, i, i.cloth, o.cloth),
    p = () => {
      const E = y(),
        $ = zP().find((C) => C.row === i.cloth);
      if (E && $) {
        byId_7("st-note").innerHTML =
          `🔒 <b>${translate($.name)}</b>: ${E}. <span class="muted">${translate("Puedes verlo en la vista previa, pero aún no aplicarlo.")}</span>`;
        return;
      }
      byId_7("st-note").innerHTML =
        u ||
        `<span class="muted">${translate("Cambia el peinado, el color de pelo y el de la ropa cuando quieras, sin coste. El color de ropa se conserva al cambiar de job.")}</span>`;
    },
    b = (E) => {
      const $ = sJ(i.gender),
        idx = $.indexOf(i.hair);
      i.hair = $[(idx + E + $.length) % $.length];
      u = "";
      g();
    },
    v = E1(stPreviewEl, (E) => {
      ctx.clearRect(0, 0, stPreviewEl.width, stPreviewEl.height);
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.beginPath();
      ctx.ellipse(stPreviewEl.width / 2, stPreviewEl.height - 30, 34, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      if (l) {
        iJ(ctx, l, "idle", r, Math.floor(E / 120), stPreviewEl.width / 2, stPreviewEl.height - 30, 2);
      }
    });
  Po = () => {
    Po = null;
    v();
    window.removeEventListener("keydown", M);
    hidePanel("stylist");
  };
  const x = () => {
      if (Po != null) {
        Po();
      }
      e();
    },
    k = () => {
      if (f() || y()) return;
      const character2 = getCharacter(a);
      if (!character2) return x();
      character2.look = { ...character2.look, hair: i.hair, hairColor: i.hairColor, cloth: i.cloth };
      saveCharacter(character2);
      Object.assign(o, character2.look);
      audio.ui("ef_coin", 0.5);
      u = `<b>${translate("¡Listo! Te queda genial.")}</b>`;
      g();
    },
    M = (E) => {
      if (E.key === "Escape") {
        x();
      }
      if (E.key === "ArrowLeft") {
        r = (r + 1) % 8;
      }
      if (E.key === "ArrowRight") {
        r = (r + 7) % 8;
      }
    };
  window.addEventListener("keydown", M);
  byId_7("st-hair-prev").onclick = () => b(-1);
  byId_7("st-hair-next").onclick = () => b(1);
  byId_7("st-rot-l").onclick = () => (r = (r + 1) % 8);
  byId_7("st-rot-r").onclick = () => (r = (r + 7) % 8);
  byId_7("st-reset").onclick = () => {
    Object.assign(i, o);
    u = "";
    g();
  };
  byId_7("st-close").onclick = x;
  byId_7("st-ok").onclick = k;
  g();
  showPanel("stylist");
  y9(() => Po && g());
}

export { Lv, b9, f9, t3 };
