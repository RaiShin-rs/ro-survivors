import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { L_, REFINE_MATERIALS, _5, itemDisplayName } from "../itens/refino.js";
import { Xo } from "../fases/fases.js";
import { eC } from "../conta/filtro-de-nomes.js";
import { Zm, loadAccount } from "../conta/conta-e-personagens.js";
import { hidePanel, npcDialog, showPanel } from "../interface/escolha-de-cartas.js";
import { _h, oT } from "../rede/servidor.js";
import { gl, rd } from "../itens/comercio.js";
import { ll, tn } from "../partida/botim-do-grupo.js";
import { jY, settings } from "../config/preferencias.js";
import { assets, fullItemName, itemIconUrl, itemName } from "../motor/recursos.js";
import { ZY, translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { ITEMS } from "../dados/itens.js";

const byId = (a) => document.getElementById(a);
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const Zl = (a) => a.toLocaleString();
const ZG = Object.values(REFINE_MATERIALS);
const d$ = () => ({ gear: [], cards: [], ores: [], kafra: 0 });
function XA(a, e) {
  return !!ITEMS[a.itemId] && !ITEMS[a.itemId].starter && !a.owner && !e.has(a.uid);
}
function eU(a, e = loadAccount()) {
  const t = Zm(),
    s = [];
  for (const n of a.gear) {
    const o = e.inventory.find((i) => i.uid === n.uid);
    if (!o || !XA(o, t)) {
      s.push(itemDisplayName(n));
    }
  }
  for (const [n, o] of a.cards) {
    if ((e.cards[n] ?? 0) < o) {
      s.push(fullItemName(n));
    }
  }
  for (const [n, o] of a.ores) {
    if ((e.materials[n] ?? 0) < o) {
      s.push(itemName(n));
    }
  }
  if (e.kafra < a.kafra) {
    s.push(translate("Puntos Kafra"));
  }
  return s;
}
const u$ = { account: h$, missing: (a) => eU(a, h$()), settled: () => void oT() };
let Cs = null;
function tU(a) {
  Cs = a;
}
function h$() {
  const account = loadAccount();
  if (Cs) {
    const set2 = new Set(Cs.uids),
      o = {};
    for (const [i, r] of Cs.cards) {
      if (Math.min(r, account.cards[i] ?? 0) > 0) {
        o[i] = Math.min(r, account.cards[i] ?? 0);
      }
    }
    return {
      ...account,
      inventory: account.inventory.filter((i) => set2.has(i.uid)),
      cards: o,
      materials: {},
      kafra: Math.min(account.kafra, Cs.kafra ?? 0),
    };
  }
  const e = _h();
  if (!e) return { ...account, inventory: [], cards: {}, materials: {}, kafra: 0 };
  const set = new Set(e.uids),
    s = (n, o) =>
      Object.fromEntries(
        Object.entries(n)
          .map(([key, value]) => [key, Math.min(value, o[Number(key)] ?? 0)])
          .filter(([, i]) => Number(i) > 0),
      );
  return {
    ...account,
    inventory: account.inventory.filter((n) => set.has(n.uid)),
    cards: s(account.cards, e.cards),
    materials: s(account.materials, e.ores),
    kafra: Math.min(account.kafra, e.kafra),
  };
}
function p$(a) {
  const e = [
    ...a.gear.map((t) => itemDisplayName(t)),
    ...a.cards.map(([t, s]) => `${fullItemName(t)}${s > 1 ? ` ×${s}` : ""}`),
    ...a.ores.map(([t, s]) => `${itemName(t)} ×${s}`),
    a.kafra ? `${Zl(a.kafra)} ${translate("Puntos Kafra")}` : "",
  ].filter(Boolean);
  return e.length ? e.join(", ") : translate("nada");
}
class aU {
  constructor(e, t, s, n) {
    __publicField(this, "actions");
    __publicField(this, "ledger");
    __publicField(this, "mine", d$());
    __publicField(this, "theirs", d$());
    __publicField(this, "me", { lock: false, ok: false });
    __publicField(this, "them", { lock: false, ok: false });
    __publicField(this, "myValue", 0);
    __publicField(this, "theirValue", 0);
    __publicField(this, "theirFree", new Set());
    __publicField(this, "filter", "gear");
    __publicField(this, "note", "");
    __publicField(this, "job");
    this.ledger = t;
    this.job = n;
    this.actions = s;
    byId("tr-title").textContent = translate("Comercio con {name}", { name: e });
    byId("tr-their-title").textContent = translate("{name} ofrece", { name: e });
    byId("tr-log").innerHTML = "";
    byId("tr-input").value = "";
    const trFormEl = byId("tr-form");
    trFormEl.onsubmit = (ev) => {
      ev.preventDefault();
      const trInputEl = byId("tr-input"),
        c = trInputEl.value.trim();
      if (c) {
        this.actions.chat(c);
      }
      trInputEl.value = "";
    };
    const trKafraEl = byId("tr-kafra");
    trKafraEl.value = "0";
    trKafraEl.onchange = () => {
      const r = Math.max(0, Math.min(this.ledger.account().kafra, Math.floor(Number(trKafraEl.value) || 0)));
      trKafraEl.value = String(r);
      if (r !== this.mine.kafra) {
        this.change(() => (this.mine.kafra = r));
      }
    };
    byId("tr-lock").onclick = () => {
      const r = this.ledger.missing(this.mine);
      if (r.length) return this.setNote(translate("Ya no tienes: {list}.", { list: r.join(", ") }));
      this.actions.lock();
    };
    byId("tr-confirm").onclick = () => {
      if (this.ledger.missing(this.mine).length)
        return this.setNote(translate("Ya no tienes todo lo que ofreces: cancela el comercio."));
      this.actions.confirm();
    };
    byId("tr-cancel").onclick = () => this.actions.cancel();
    this.render();
    showPanel("trade");
  }
  theirOffer(e, t) {
    this.theirs = e;
    this.theirFree = new Set(t);
    this.render();
  }
  state(e, t, s = 0, n = 0) {
    this.me = e;
    this.them = t;
    this.myValue = s;
    this.theirValue = n;
    this.render();
  }
  chat(e, t, s) {
    const trLogEl = byId("tr-log"),
      div = document.createElement("div");
    div.className = `chat-line${s ? " self" : ""}`;
    const bold = document.createElement("b");
    bold.textContent = `${e}: `;
    div.append(bold, t);
    trLogEl.append(div);
    trLogEl.scrollTop = trLogEl.scrollHeight;
  }
  close() {
    ll();
    hidePanel("trade");
  }
  change(e) {
    if (!this.me.lock) {
      e();
      this.note = "";
      this.actions.offer(this.mine);
      this.render();
    }
  }
  setNote(e) {
    this.note = e;
    this.render();
  }
  render() {
    const e = this.ledger.account(),
      t = Zm(),
      lock = this.me.lock,
      set = new Set(this.mine.gear.map(($) => $.uid)),
      o = ($, C) => {
        var L;
        return ((L = $.find(([T]) => T === C)) == null ? undefined : L[1]) ?? 0;
      },
      set2 = new Set(Cs == null ? undefined : Cs.free),
      r = `<span class="tr-free">${translate("Libre")}</span>`,
      l = ($, C, L = C ? 'data-side="m"' : 'data-side="t" tabindex="0"', T = C ? set2 : this.theirFree) =>
        [
          ...$.gear.map(
            (q) =>
              `<div class="item-cell${q.quality ? ` q${q.quality}` : ""}" data-uid="${escapeHtml(q.uid)}" ${L}><img src="${itemIconUrl(q.itemId)}">${q.refine ? `<span class="qty">+${q.refine}</span>` : ""}${T.has(q.uid) ? r : ""}</div>`,
          ),
          ...$.cards.map(
            ([q, j]) =>
              `<div class="item-cell" data-card="${q}" data-uid="c${q}" ${L}><img src="${assets.icons.get("card")}"><span class="qty">${j}</span></div>`,
          ),
          ...$.ores.map(
            ([q, j]) =>
              `<div class="item-cell" data-ore="${q}" data-uid="o${q}" ${L}><img src="${itemIconUrl(q)}"><span class="qty">${j}</span></div>`,
          ),
        ].join("") || `<div class="empty-note">${translate("Nada todavía.")}</div>`;
    byId("tr-mine-items").innerHTML = l(this.mine, true);
    byId("tr-theirs-items").innerHTML = l(this.theirs, false);
    byId("tr-their-kafra").innerHTML = `${translate("Puntos Kafra")}: <b>${Zl(this.theirs.kafra)}</b>`;
    byId("tr-my-value").innerHTML = `${translate("Valor")}: <b>${Zl(this.myValue)}</b>`;
    byId("tr-their-value").innerHTML = `${translate("Valor")}: <b>${Zl(this.theirValue)}</b>`;
    const c = L_(this.myValue, this.theirValue),
      trKafraEl = byId("tr-kafra");
    trKafraEl.disabled = lock;
    trKafraEl.max = String(e.kafra);
    byId("tr-kafra-have").textContent = `/ ${Zl(e.kafra)}`;
    const h = ($) =>
      $.ok
        ? `<span class="tr-badge ok">${translate("Confirmado")}</span>`
        : $.lock
          ? '<span class="tr-badge lock">OK</span>'
          : "";
    byId("tr-my-state").innerHTML = h(this.me);
    byId("tr-their-state").innerHTML = h(this.them);
    byId("trade").classList.toggle("tr-locked", lock);
    const map = new Map(((Cs == null ? undefined : Cs.cards) ?? []).map(([$, C]) => [$, C]));
    for (const $ of this.mine.gear)
      for (const C of $.cards ?? []) {
        if (C) {
          map.set(C, (map.get(C) ?? 0) - 1);
        }
      }
    for (const [$, C] of this.mine.cards) map.set($, (map.get($) ?? 0) - C);
    const f = ($) => {
        if (!Cs) return true;
        const map2 = new Map();
        for (const L of $.cards ?? []) {
          if (L) {
            map2.set(L, (map2.get(L) ?? 0) + 1);
          }
        }
        return [...map2].every(([L, T]) => (map.get(L) ?? 0) >= T);
      },
      g = e.inventory.filter(($) => XA($, t) && !set.has($.uid) && f($)),
      y = Object.entries(e.cards)
        .map(([key, value]) => [
          Number(key),
          Math.min(
            value - o(this.mine.cards, Number(key)),
            Cs ? Math.max(0, map.get(Number(key)) ?? 0) : 1 / 0,
          ),
        ])
        .filter(([, $]) => $ > 0),
      p = ZG.map(($) => [$, (e.materials[$] ?? 0) - o(this.mine.ores, $)]).filter(([, $]) => $ > 0),
      b = [
        ["gear", translate("Equipo"), g.length],
        ["cards", translate("Cartas"), y.length],
        ...(p.length ? [["ores", translate("Minerales"), p.length]] : []),
      ];
    byId("tr-filters").innerHTML = b
      .map(
        ([$, C, L]) =>
          `<button class="inv-chip${$ === this.filter ? " active" : ""}" data-f="${$}">${C} <small>${L}</small></button>`,
      )
      .join("");
    byId("tr-filters")
      .querySelectorAll(".inv-chip")
      .forEach((el) => {
        el.onclick = () => {
          this.filter = el.dataset.f;
          this.render();
        };
      });
    const v =
      this.filter === "gear"
        ? g.map(
            ($) =>
              `<div class="item-cell${$.quality ? ` q${$.quality}` : ""}" data-uid="${escapeHtml($.uid)}" data-side="i"><img src="${itemIconUrl($.itemId)}">${$.refine ? `<span class="qty">+${$.refine}</span>` : ""}${set2.has($.uid) ? r : ""}</div>`,
          )
        : this.filter === "cards"
          ? y.map(
              ([$, C]) =>
                `<div class="item-cell" data-card="${$}" data-uid="c${$}" data-side="i"><img src="${assets.icons.get("card")}"><span class="qty">${C}</span></div>`,
            )
          : p.map(
              ([$, C]) =>
                `<div class="item-cell" data-ore="${$}" data-uid="o${$}" data-side="i"><img src="${itemIconUrl($)}"><span class="qty">${C}</span></div>`,
            );
    byId("tr-inv").innerHTML =
      v.join("") ||
      `<div class="empty-note">${translate("No tienes nada de esto que puedas darle. Se comercia lo conseguido en partidas desde las reglas nuevas, sin haberlo llevado puesto.")}</div>`;
    byId("tr-lock").disabled = lock || (this.them.lock && !c);
    byId("tr-confirm").disabled = !(this.me.lock && this.them.lock) || this.me.ok || !c;
    const x = Math.max(this.myValue, this.theirValue);
    byId("tr-note").innerHTML = this.note
      ? escapeHtml(this.note)
      : c
        ? this.me.ok
          ? translate("Esperando a que el otro confirme…")
          : this.me.lock && this.them.lock
            ? translate("Los dos habéis dado el OK: pulsa Comerciar para hacer el intercambio.")
            : this.me.lock
              ? translate("Esperando el OK del otro…")
              : translate("Añade lo que quieras dar y pulsa OK. Si algo cambia, hay que volver a dar el OK.")
        : `<span class="tr-balance off">${translate("No cuadra: el lado que da menos tiene que llegar a {n} (como mucho un 10 % de diferencia).", { n: Zl(Math.ceil(x * _5)) })}</span>`;
    const k = (el) => {
      const side = el.dataset.side,
        theirs = side === "t" ? this.theirs : this.mine;
      if (el.dataset.card) return rd(Number(el.dataset.card));
      if (el.dataset.ore)
        return `<div class="tip-item"><img class="tip-icon" src="${itemIconUrl(Number(el.dataset.ore))}"><div><b>${escapeHtml(itemName(Number(el.dataset.ore)))}</b><div class="muted">${translate("Mineral de refine")}</div></div></div>`;
      const T =
          side === "i"
            ? e.inventory.find((N) => N.uid === el.dataset.uid)
            : theirs.gear.find((N) => N.uid === el.dataset.uid),
        j =
          T && (side === "t" ? this.theirFree : set2).has(T.uid)
            ? `<div class="muted">${translate("Libre: no cuenta en el valor (del reparto en grupo en su hora o por la afinidad).")}</div>`
            : "";
      return T ? gl(T, (this.job ? `<div class="muted">GS <b>${Xo(T, this.job)}</b></div>` : "") + j) : "";
    };
    for (const $ of ["tr-mine-items", "tr-theirs-items", "tr-inv"]) tn(byId($), ".item-cell", k);
    const M = (el) => {
        if (el.dataset.card) return fullItemName(Number(el.dataset.card));
        if (el.dataset.ore) return itemName(Number(el.dataset.ore));
        const C = (
          el.dataset.side === "i" ? e.inventory : el.dataset.side === "t" ? this.theirs.gear : this.mine.gear
        ).find((L) => L.uid === el.dataset.uid);
        return C ? itemDisplayName(C) : "";
      },
      E = ($, C, L) => () => {
        if (!isTouchDevice) return L();
        const T = k($);
        if (!T) return C ? L() : undefined;
        npcDialog(
          M($),
          T,
          C
            ? [{ label: translate("Cerrar") }, { label: C, primary: true, run: L }]
            : [{ label: translate("Vale"), primary: true }],
        );
      };
    if (isTouchDevice) {
      byId("tr-theirs-items")
        .querySelectorAll(".item-cell")
        .forEach(($) => ($.onclick = E($, null, () => {})));
    }
    byId("tr-inv")
      .querySelectorAll(".item-cell")
      .forEach((el) => {
        el.onclick = E(el, translate("Añadir"), () =>
          this.change(() => {
            if (el.dataset.card) this.addStack(this.mine.cards, Number(el.dataset.card), 1);
            else if (el.dataset.ore) this.addStack(this.mine.ores, Number(el.dataset.ore), 1);
            else {
              const C = e.inventory.find((L) => L.uid === el.dataset.uid);
              if (!C) return;
              if (this.mine.gear.length >= jY)
                return void (this.note = translate("Como mucho {n} piezas por comercio.", { n: jY }));
              this.mine.gear.push({
                uid: C.uid,
                itemId: C.itemId,
                cards: C.cards,
                quality: C.quality,
                refine: C.refine,
                affixes: C.affixes,
                ilvl: C.ilvl,
                tier: C.tier,
              });
            }
          }),
        );
      });
    byId("tr-mine-items")
      .querySelectorAll(".item-cell")
      .forEach((el) => {
        el.onclick = E(el, translate("Retirar"), () =>
          this.change(() => {
            if (el.dataset.card) {
              this.addStack(this.mine.cards, Number(el.dataset.card), -1);
            } else {
              if (el.dataset.ore) {
                this.addStack(this.mine.ores, Number(el.dataset.ore), -1);
              } else {
                this.mine.gear = this.mine.gear.filter((C) => C.uid !== el.dataset.uid);
              }
            }
          }),
        );
      });
  }
  addStack(e, t, s) {
    const idx = e.findIndex(([o]) => o === t);
    if (idx < 0) {
      if (s > 0) {
        e.push([t, s]);
      }
      return;
    }
    e[idx][1] += s;
    if (e[idx][1] <= 0) {
      e.splice(idx, 1);
    }
  }
}
const escapeHtml_4 = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const nU = (a) => new Date(a).toLocaleString(ZY(), { dateStyle: "medium", timeStyle: "short" });
function oU(a) {
  return a.kind === "warn"
    ? translate("Advertencia del equipo de Rune Survivors: {reason}", { reason: a.reason })
    : a.kind === "mute"
      ? a.until
        ? translate("Te hemos silenciado en el chat hasta el {date}. Motivo: {reason}", {
            date: nU(a.until),
            reason: a.reason,
          })
        : translate("Te hemos silenciado en el chat para siempre. Motivo: {reason}", { reason: a.reason })
      : a.kind === "strip"
        ? a.pieces === 1
          ? translate("Hemos quitado 1 pieza de tu cuenta. Motivo: {reason}", { reason: a.reason })
          : translate("Hemos quitado {n} piezas de tu cuenta. Motivo: {reason}", {
              n: a.pieces,
              reason: a.reason,
            })
        : a.what === "mute"
          ? translate("Se ha levantado tu silencio: ya puedes volver a escribir en el chat.")
          : translate("Se ha levantado el bloqueo de tu cuenta.");
}
function iU(a, e) {
  const t = oU(a);
  if (e != null) {
    e.system(t);
  }
  const s = a.kind === "strip" ? oT().catch(() => {}) : null;
  npcDialog(translate("Aviso del equipo de Rune Survivors"), escapeHtml_4(t), [
    {
      label: translate("Entendido"),
      primary: true,
      run: s ? () => void s.then(() => location.reload()) : undefined,
    },
  ]);
}
const m$ = {
  abuse: "insultos o acoso",
  spam: "spam",
  rmt: "venta por dinero real",
  cheat: "trampas",
  other: "saltarse las normas",
};
function rU(a) {
  const e =
      a.days === null
        ? translate("para siempre")
        : a.days === 1
          ? translate("durante 1 día")
          : translate("durante {n} días", { n: a.days }),
    t = translate(m$[a.why] ?? m$.other);
  return a.kind === "ban"
    ? translate("Sanción a {name}: cuenta bloqueada {time} por {why}.", { name: a.name, time: e, why: t })
    : translate("Sanción a {name}: silencio en el chat {time} por {why}.", { name: a.name, time: e, why: t });
}
const C0 = (a) => (settings.profanityFilter ? eC(a, "strict") : a);
function lU(a, e) {
  switch (a) {
    case "sent":
      return translate("Petición de amistad enviada a {name}. Saldrá en tu lista cuando la acepte.", {
        name: e,
      });
    case "added":
      return translate("{name} y tú ya sois amigos.", { name: e });
    case "removed":
      return translate("{name} ya no está en tu lista de amigos.", { name: e });
    case "notFound":
      return translate("No hay ningún personaje con cuenta que se llame {name}.", { name: e });
    case "self":
      return translate("Ese personaje es tuyo.");
    case "already":
      return translate("{name} ya es tu amigo.", { name: e });
    case "full":
      return translate("Tu lista de amigos está llena.");
    case "fullThem":
      return translate("La lista de amigos de {name} está llena.", { name: e });
    case "pending":
      return translate("{name} tiene demasiadas peticiones sin contestar. Prueba más tarde.", { name: e });
    default:
      return translate("Para tener amigos necesitas una cuenta: créala desde la selección de personaje.");
  }
}
const markGuestLabel = (el) => {
  el.classList.add("guest");
  el.dataset.guest = translate("Invitado");
};
const Hf = "prontera_plaza";
const g$ = { roX: 0, roZ: 40 };
const y$ = 1024;
const cU = 1152;
const dU = 10;
const T0 = 170;
const b$ = 480;
const uU = -100;
const A0 = 88;
const hU = 92;
const pU = [
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
  [1, 0],
  [1, 1],
];

export { A0, C0, Hf, T0, aU, b$, cU, dU, g$, hU, iU, lU, markGuestLabel, p$, pU, rU, tU, u$, uU, y$ };
