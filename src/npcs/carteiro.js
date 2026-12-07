import { Yn, _s, parseJewelKey } from "../joias/joias.js";
import { hidePanel, npcDialog, showPanel } from "../interface/escolha-de-cartas.js";
import { BB, DB, RB, hT } from "../rede/servidor.js";
import { gl, rd } from "../itens/comercio.js";
import { tn } from "../partida/botim-do-grupo.js";
import { assets, audio, fullItemName, itemIconUrl, itemName } from "../motor/recursos.js";
import { ZY, eX, translate } from "../i18n/traducao.js";
import { QUALITIES } from "../itens/qualidades.js";

const byId_6 = (a) => document.getElementById(a);
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const tm = (a) => eX(a.es, a.en || a.es, a.zh);
const R$ = (a) => new Date(a).toLocaleDateString(ZY(), { day: "numeric", month: "short", year: "numeric" });
const Sr = (a) => !!a.attach && !a.claimed;
async function M9() {
  var a;
  return (((a = await hT()) == null ? undefined : a.pending) ?? 0) > 0;
}
const B$ = { notice: "✉", gift: "🎁", recovered: "📦", loot: "🎒" };
function $9(a) {
  var o;
  const attach = a.attach;
  if (!attach) return "";
  const t = [];
  (attach.gear ?? []).forEach((i, r) => {
    const quality = i.quality ?? 0;
    t.push(
      `<div class="item-cell${quality ? ` q${quality}` : ""}" data-g="${r}"><img src="${itemIconUrl(i.itemId)}" alt="">${i.refine ? `<span class="qty">+${i.refine}</span>` : ""}</div>`,
    );
  });
  for (const [key, value] of Object.entries(attach.cards ?? {}))
    t.push(
      `<div class="item-cell" data-card="${key}"><img src="${assets.icons.get("card")}" alt=""><span class="qty">${value}</span></div>`,
    );
  for (const i of attach.pets ?? [])
    t.push(
      `<div class="item-cell" title="${escapeHtml(translate("Huevo de pet"))}"><img src="${itemIconUrl(i.item)}" alt=""></div>`,
    );
  for (const [key, value] of Object.entries(attach.jewels ?? {})) {
    const l = parseJewelKey(key);
    if (l) {
      t.push(
        `<div class="item-cell q${l.quality}" title="${escapeHtml(`${Yn(l)} (${((o = QUALITIES[l.quality]) == null ? undefined : o.name) ?? ""})`)}"><img src="${assets.icons.get(_s[l.color].icon) ?? ""}" alt="">${value > 1 ? `<span class="qty">${value}</span>` : ""}</div>`,
      );
    }
  }
  for (const [key, value] of Object.entries(attach.ores ?? {}))
    t.push(
      `<div class="item-cell" title="${escapeHtml(itemName(Number(key)))}"><img src="${itemIconUrl(Number(key))}" alt=""><span class="qty">${value}</span></div>`,
    );
  for (const id of attach.cosmetics ?? [])
    t.push(
      `<div class="item-cell q4" title="${escapeHtml(itemName(id))}"><img src="${itemIconUrl(id)}" alt=""></div>`,
    );
  const s = attach.kafra
      ? `<span class="kafra">${attach.kafra.toLocaleString(ZY())} ${translate("Puntos Kafra")}</span>`
      : "",
    n = a.claimed
      ? `<span class="chr-maxed">${translate("Recogido")}</span>`
      : attach.bound
        ? `<span class="muted">${translate("Ligado a tu cuenta: no se puede comerciar.")}</span>`
        : "";
  return `<div class="mb-attach"><div class="mb-attach-head">${translate("Adjunto")} ${s} ${n}</div>${t.length ? `<div class="item-grid mb-grid${a.claimed ? " claimed" : ""}">${t.join("")}</div>` : ""}</div>`;
}
function E9(a) {
  var r, l;
  const attach = a.attach,
    t = [],
    s = ((r = attach.gear) == null ? undefined : r.length) ?? 0;
  if (s) {
    t.push(
      s === 1 ? `<b>${escapeHtml(itemName(attach.gear[0].itemId))}</b>` : translate("{n} piezas", { n: s }),
    );
  }
  if (attach.kafra) {
    t.push(`${attach.kafra.toLocaleString(ZY())} ${translate("Puntos Kafra")}`);
  }
  const n = Object.values(attach.cards ?? {}).reduce((c, u) => c + u, 0);
  if (n) {
    t.push(
      n === 1
        ? `<b>${escapeHtml(fullItemName(Number(Object.keys(attach.cards)[0])))}</b>`
        : translate("{n} cartas", { n }),
    );
  }
  const o = ((l = attach.pets) == null ? undefined : l.length) ?? 0;
  if (o) {
    t.push(
      o === 1 ? `<b>${escapeHtml(translate("Huevo de pet"))}</b>` : translate("{n} huevos de pet", { n: o }),
    );
  }
  for (const key of Object.keys(attach.jewels ?? {})) {
    const u = parseJewelKey(key);
    if (u) {
      t.push(`<b>${escapeHtml(Yn(u))}</b>`);
    }
  }
  const i = Object.values(attach.ores ?? {}).reduce((c, u) => c + u, 0);
  if (i) {
    t.push(translate("{n} minerales", { n: i }));
  }
  for (const id of attach.cosmetics ?? []) t.push(`<b>${escapeHtml(itemName(id))}</b>`);
  return translate("Recogido: {what}. Ya está en tu cuenta.", { what: t.join(" · ") });
}
function C9(a) {
  let e = null,
    t = 0,
    s = "",
    n = false;
  const o = () => {
      var f, g, y, p;
      const c = (e == null ? undefined : e.mail) ?? [];
      if (!c.some((b) => b.id === t)) {
        t = ((f = c[0]) == null ? undefined : f.id) ?? 0;
      }
      byId_6("mb-list").innerHTML = e
        ? c.length
          ? c
              .map(
                (b) =>
                  `<div class="chr-ach mb-row${b.id === t ? " sel" : ""}${Sr(b) || !b.read ? "" : " done"}" data-id="${b.id}"><span class="pk-icon mb-icon">${B$[b.kind] ?? B$.notice}</span><div class="chr-info"><b>${escapeHtml(tm(b.title))}</b><small>${R$(b.at)}</small></div>${Sr(b) ? `<span class="mb-tag">${translate("Adjunto")}</span>` : b.read ? "" : `<span class="mb-tag">${translate("Nuevo")}</span>`}</div>`,
              )
              .join("")
          : `<div class="empty-note">${translate("No tienes cartas.")}</div>`
        : `<div class="empty-note">${translate("No se ha podido abrir el buzón. Comprueba la conexión.")}</div>`;
      byId_6("mb-list")
        .querySelectorAll("[data-id]")
        .forEach((el) => {
          el.onclick = () => {
            t = Number(el.dataset.id);
            s = "";
            o();
          };
        });
      const u = c.find((b) => b.id === t);
      byId_6("mb-read").innerHTML = u
        ? `<div class="mb-title">${escapeHtml(tm(u.title))}</div><div class="mb-meta">${translate("Del equipo de Rune Survivors")} · ${R$(u.at)}</div><div class="mb-body">${escapeHtml(tm(u.body))}</div>${$9(u)}`
        : `<span class="muted">${translate("Aquí llegan los avisos y regalos del equipo del juego, y lo que recuperemos de tu cuenta.")}</span>`;
      if (
        ((y = (g = u == null ? undefined : u.attach) == null ? undefined : g.gear) != null && y.length) ||
        ((p = u == null ? undefined : u.attach) != null && p.cards)
      ) {
        tn(byId_6("mb-read"), "[data-g], [data-card]", (el) => {
          if (el.dataset.card) return rd(Number(el.dataset.card));
          const v = u.attach.gear[Number(el.dataset.g)],
            x = { uid: "", cards: [], ...v, affixes: v.affixes ?? [] };
          return gl(x, x.quality ? `<div class="muted">${QUALITIES[x.quality].name}</div>` : "");
        });
      }
      byId_6("mb-note").innerHTML = s;
      const mbClaimEl = byId_6("mb-claim"),
        mbDeleteEl = byId_6("mb-delete");
      mbClaimEl.hidden = !u || !Sr(u);
      mbClaimEl.disabled = n;
      mbDeleteEl.hidden = !u || Sr(u);
      mbDeleteEl.disabled = n;
    },
    i = async (c) => {
      if (!n) {
        n = true;
        o();
        try {
          await c();
        } catch (err) {
          s = `<span class="err">${escapeHtml(err instanceof Error ? err.message : String(err))}</span>`;
        }
        n = false;
        o();
      }
    };
  byId_6("mb-claim").onclick = () =>
    void i(async () => {
      const c = e == null ? undefined : e.mail.find((u) => u.id === t);
      if (!(!c || !Sr(c))) {
        await DB(c.id);
        c.claimed = true;
        e.pending = e.mail.filter(Sr).length;
        audio.ui("ef_coin", 0.5);
        s = E9(c);
      }
    });
  byId_6("mb-delete").onclick = () => {
    const c = e == null ? undefined : e.mail.find((u) => u.id === t);
    if (c) {
      npcDialog(
        translate("Cartero"),
        translate("¿Tirar la carta «{title}»?", { title: escapeHtml(tm(c.title)) }),
        [
          { label: translate("Cancelar") },
          {
            label: translate("Tirar"),
            primary: true,
            run: () =>
              void i(async () => {
                e = await BB(c.id);
                s = "";
              }),
          },
        ],
      );
    }
  };
  const r = () => {
      window.removeEventListener("keydown", l);
      hidePanel("mailbox");
      a(!!(e != null && e.mail.some(Sr)));
    },
    l = (c) => {
      if (c.key === "Escape") {
        r();
      }
    };
  window.addEventListener("keydown", l);
  byId_6("mb-close").onclick = r;
  n = true;
  o();
  byId_6("mb-list").innerHTML = `<div class="empty-note">${translate("Buscando tus cartas…")}</div>`;
  showPanel("mailbox");
  hT().then((c) => {
    e = c;
    n = false;
    if (c != null && c.mail.some((u) => !u.read)) {
      RB();
    }
    o();
    for (const u of (c == null ? undefined : c.mail) ?? []) u.read = true;
  });
}
const byId = (a) => document.getElementById(a);

export { C9, M9, byId as byId_5 };
