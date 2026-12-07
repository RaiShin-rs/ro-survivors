import { $_, A_, M_, Ml, R5, REFINE_MATERIALS, hb, itemDisplayName, k_, mb } from "../itens/refino.js";
import { Ao, itemTier } from "../fases/fases.js";
import { Zm, createItem, getCharacter, loadAccount, saveAccount } from "../conta/conta-e-personagens.js";
import { confirmDialog, hidePanel, npcDialog, showPanel } from "../interface/escolha-de-cartas.js";
import { AB, CB, TB, isOnlineAccount } from "../rede/servidor.js";
import { AA, Xc, gl, rd } from "../itens/comercio.js";
import { ll, tn } from "../partida/botim-do-grupo.js";
import { Ku, _f_2 as _f } from "../config/preferencias.js";
import { assets, audio, fullItemName, itemIconUrl, itemName } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { MONSTERS } from "../dados/monstros.js";
import { ITEMS } from "../dados/itens.js";
import { CARDS } from "../dados/cartas.js";
import { QUALITIES, qualityColor } from "../itens/qualidades.js";

function zU(a) {
  var t, s;
  const e = (t = CARDS[a]) == null ? undefined : t.monster;
  return e ? ((s = MONSTERS[e]) == null ? undefined : s.boss) : undefined;
}
function HU(a) {
  var e;
  return ((e = CARDS[a]) == null ? undefined : e.tier) ?? 1;
}
function GU(a) {
  return A_(zU(a), HU(a));
}
const byId = (a) => document.getElementById(a);
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const fs = (a) => a.toLocaleString(translate("es-ES"));
function Kd(a) {
  return $_(M_(ITEMS[a.itemId]), a, R5(ITEMS[a.itemId]) ?? "weapon");
}
const UU = [
  REFINE_MATERIALS.phracon,
  REFINE_MATERIALS.emveretarcon,
  REFINE_MATERIALS.oridecon,
  REFINE_MATERIALS.elunium,
];
function Vd(a) {
  return GU(a);
}
const T$ = [
  { id: "all", name: "Todo", slots: null },
  { id: "weapon", name: "Armas", slots: ["weapon"] },
  { id: "head", name: "Cabeza", slots: ["head_top", "head_mid", "head_low"] },
  { id: "armor", name: "Armadura", slots: ["armor"] },
  { id: "shield", name: "Escudo", slots: ["shield"] },
  { id: "garment", name: "Capa", slots: ["garment"] },
  { id: "shoes", name: "Calzado", slots: ["shoes"] },
  { id: "acc", name: "Accesorios", slots: ["acc"] },
  { id: "cards", name: "Cartas", slots: [] },
];
function KU(a, e) {
  let t = "all";
  const set = new Set();
  let n = "";
  const set2 = new Set(),
    map = new Map(),
    r = () => {
      const account = loadAccount();
      let x = 0;
      for (const k of account.inventory) {
        if (set2.has(k.uid)) {
          x += Kd(k);
        }
      }
      for (const [k, M] of map) x += Vd(k) * M;
      return x;
    },
    l = () => set2.size + [...map.values()].reduce((v, x) => v + x, 0),
    c = () => {
      var O;
      const account = loadAccount(),
        x = Zm();
      byId("shop-kafra").innerHTML = Xc(account.kafra, fs);
      const k = account.inventory.filter((A) => ITEMS[A.itemId] && (!e || !A.owner || A.owner === e)),
        M = Object.entries(account.cards)
          .filter(([key, value]) => value > 0 && !Ku[Number(key)] && !_f[Number(key)])
          .map(([A, _]) => [Number(A), _]),
        map2 = new Map();
      for (const A of k) map2.set(A.uid, itemTier(A));
      const $ = (A, _) => {
          const F = T$.find((V) => V.id === A);
          return !F.slots || F.slots.includes(ITEMS[_.itemId].slot);
        },
        C = (A) => !set.size || set.has(A),
        L = (A, _) => $(A, _) && C(map2.get(_.uid)),
        T = M.filter(([A]) => {
          var _;
          return C(((_ = CARDS[A]) == null ? undefined : _.tier) ?? 1);
        });
      byId("shop-filters").innerHTML = T$.map((A) => {
        const len =
          A.id === "cards" ? T.length : k.filter((F) => L(A.id, F)).length + (A.id === "all" ? T.length : 0);
        return `<button class="inv-chip${A.id === t ? " active" : ""}" data-f="${A.id}"${len || A.id === "all" ? "" : " disabled"}>${translate(A.name)} <small>${len}</small></button>`;
      }).join("");
      byId("shop-filters")
        .querySelectorAll(".inv-chip")
        .forEach((el) => {
          el.onclick = () => {
            t = el.dataset.f;
            c();
          };
        });
      const map3 = new Map();
      if (t !== "cards")
        for (const A of k) {
          if ($(t, A)) {
            map3.set(map2.get(A.uid), (map3.get(map2.get(A.uid)) ?? 0) + 1);
          }
        }
      if (t === "all" || t === "cards")
        for (const [A] of M) {
          const _ = ((O = CARDS[A]) == null ? undefined : O.tier) ?? 1;
          map3.set(_, (map3.get(_) ?? 0) + 1);
        }
      for (const A of set) {
        if (!map3.has(A)) {
          map3.set(A, 0);
        }
      }
      byId("shop-tiers").innerHTML = `<span class="muted">Tier:</span>${[...map3.keys()]
        .sort((A, _) => A - _)
        .map(
          (A) =>
            `<button class="inv-chip${set.has(A) ? " active" : ""}" data-t="${A}">${A} <small>${map3.get(A)}</small></button>`,
        )
        .join("")}`;
      byId("shop-tiers")
        .querySelectorAll("[data-t]")
        .forEach((el) => {
          el.onclick = () => {
            const _ = Number(el.dataset.t);
            if (set.has(_)) {
              set.delete(_);
            } else {
              set.add(_);
            }
            c();
          };
        });
      const j = QUALITIES.map(() => 0),
        N = QUALITIES.map(() => 0);
      if (t !== "cards")
        for (const A of k) {
          if (x.has(A.uid) || A.safe || !L(t, A)) continue;
          const quality = A.quality ?? 0;
          j[quality]++;
          if (set2.has(A.uid)) {
            N[quality]++;
          }
        }
      const D = j.reduce((A, _) => A + _, 0),
        R = N.reduce((A, _) => A + _, 0),
        B = l();
      byId("shop-quality").innerHTML =
        `<span class="muted">${translate("Marcar por calidad:")}</span>${QUALITIES.map((A, _) => `<button class="inv-chip q-chip${j[_] && N[_] === j[_] ? " active" : ""}" data-q="${_}" style="--q:${qualityColor(_)}"${j[_] ? "" : " disabled"}>${A.name} <small>${j[_]}</small></button>`).join("")}<button class="inv-chip${D && R === D ? " active" : ""}" data-q="all"${D ? "" : " disabled"}>${translate("Marcar todo")} <small>${D}</small></button>${B ? `<button class="inv-chip" data-q="none">${translate("Desmarcar todo")}</button>` : ""}`;
      byId("shop-quality")
        .querySelectorAll("[data-q]")
        .forEach((el) => {
          el.onclick = () => {
            if (el.dataset.q === "none") {
              set2.clear();
              map.clear();
              n = "";
              c();
              return;
            }
            if (el.dataset.q === "all") {
              const ne = R === D;
              for (const Ie of k) {
                if (!(x.has(Ie.uid) || Ie.safe || !L(t, Ie))) {
                  if (ne) {
                    set2.delete(Ie.uid);
                  } else {
                    set2.add(Ie.uid);
                  }
                }
              }
              const oe = D;
              n = ne
                ? translate(oe === 1 ? "Desmarcado {n} objeto." : "Desmarcados {n} objetos.", { n: oe })
                : translate(oe === 1 ? "Marcado {n} objeto." : "Marcados {n} objetos.", { n: oe });
              c();
              return;
            }
            const _ = Number(el.dataset.q),
              F = N[_] === j[_];
            for (const ne of k) {
              if (!((ne.quality ?? 0) !== _ || x.has(ne.uid) || ne.safe || !L(t, ne))) {
                if (F) {
                  set2.delete(ne.uid);
                } else {
                  set2.add(ne.uid);
                }
              }
            }
            const V = j[_],
              J = `<b style="color:${_ ? qualityColor(_) : "inherit"}">${QUALITIES[_].name}</b>`;
            n = F
              ? translate(
                  V === 1
                    ? "Desmarcado {n} objeto de calidad {q}."
                    : "Desmarcados {n} objetos de calidad {q}.",
                  { n: V, q: J },
                )
              : translate(
                  V === 1 ? "Marcado {n} objeto de calidad {q}." : "Marcados {n} objetos de calidad {q}.",
                  { n: V, q: J },
                );
            c();
          };
        });
      const U =
          t === "cards"
            ? []
            : k
                .filter((A) => L(t, A))
                .map((A) => {
                  const _ = x.get(A.uid),
                    F = ["item-cell", "shop-cell"];
                  if (A.quality) {
                    F.push(`q${A.quality}`);
                  }
                  if (set2.has(A.uid)) {
                    F.push("picked");
                  }
                  if (_) {
                    F.push("worn");
                  } else {
                    if (A.safe) {
                      F.push("safe");
                    }
                  }
                  return `<div class="${F.join(" ")}" data-uid="${A.uid}"><img src="${itemIconUrl(A.itemId)}">${A.safe ? AA : ""}<span class="price">${fs(Kd(A))}</span></div>`;
                }),
        z =
          t === "all" || t === "cards"
            ? T.map(([A, _]) => {
                const F = map.get(A) ?? 0;
                return `<div class="item-cell shop-cell${F ? " picked" : ""}" data-card="${A}"><img src="${assets.icons.get("card")}"><span class="qty">${F ? `${F}/${_}` : _}</span><span class="price">${fs(Vd(A))}</span></div>`;
              })
            : [],
        Y = [...U, ...z];
      byId("shop-items").innerHTML = Y.length
        ? Y.join("")
        : `<div class="empty-note">${translate("No tienes nada de este tipo para vender.")}</div>`;
      tn(byId("shop-items"), "[data-uid], [data-card]", (el) => {
        if (el.dataset.card) {
          const V = Number(el.dataset.card);
          return rd(
            V,
            `<div class="tip-price">${translate("{n} Puntos Kafra cada una", { n: fs(Vd(V)) })}</div>`,
          );
        }
        const _ = account.inventory.find((V) => V.uid === el.dataset.uid);
        if (!_) return "";
        const F = x.get(_.uid);
        return gl(
          _,
          F
            ? `<div class="worn-note">${translate("lo lleva {who}. Quítaselo para poder venderlo.", { who: escapeHtml(F) })}</div>`
            : _.safe
              ? `<div class="safe-note">${translate("Protegido. Quítale la protección en el inventario para venderlo.")}</div>`
              : `<div class="tip-price">${fs(Kd(_))} ${translate("Puntos Kafra")}</div>`,
        );
      });
      byId("shop-items")
        .querySelectorAll("[data-uid]")
        .forEach((el) => {
          el.onclick = () => {
            const uid = el.dataset.uid,
              F = account.inventory.find((J) => J.uid === uid),
              V = x.get(uid);
            if (V)
              n = `<b>${escapeHtml(itemDisplayName(F))}</b>: ${translate("lo lleva {who}. Quítaselo para poder venderlo.", { who: escapeHtml(V) })}`;
            else if (F.safe) {
              set2.delete(uid);
              n = `<b>${escapeHtml(itemDisplayName(F))}</b>: ${translate("Protegido. Quítale la protección en el inventario para venderlo.")}`;
            } else {
              if (set2.has(uid)) {
                set2.delete(uid);
              } else {
                set2.add(uid);
              }
              const quality = F.quality ?? 0;
              n = `<b style="color:${quality ? qualityColor(quality) : "inherit"}">${escapeHtml(itemDisplayName(F))}</b> · ${QUALITIES[quality].name} · ${fs(Kd(F))} ${translate("Puntos Kafra")}${F.cards.some(Boolean) ? `<br><span class="muted">${translate("Las cartas encajadas vuelven a tu álbum al venderla.")}</span>` : ""}`;
            }
            c();
          };
        });
      byId("shop-items")
        .querySelectorAll("[data-card]")
        .forEach((el) => {
          el.onclick = () => {
            const _ = Number(el.dataset.card),
              F = account.cards[_] ?? 0,
              V = ((map.get(_) ?? 0) + 1) % (F + 1);
            if (V) {
              map.set(_, V);
            } else {
              map.delete(_);
            }
            n = `<b>${escapeHtml(fullItemName(_))}</b> · ${translate("{n} Puntos Kafra cada una", { n: fs(Vd(_)) })} · ${translate("vendes {k} de {have}", { k: V, have: F })}`;
            c();
          };
        });
      byId("shop-info").innerHTML =
        n ||
        `<span class="muted">${translate("Haz clic en lo que quieras vender para marcarlo. En las cartas, cada clic marca una copia más. Lo que lleva puesto algún personaje o está protegido no se puede vender.")}</span>`;
      const G = l();
      byId("shop-total").innerHTML = G
        ? `${translate(G === 1 ? "{n} seleccionado" : "{n} seleccionados", { n: G })} · <b>${fs(r())}</b> ${translate("Puntos Kafra")}`
        : "";
      byId("shop-sell-btn").disabled = G === 0;
    },
    u = () => {
      var $;
      const v = l();
      if (!v) return;
      let x = 0,
        k = 0;
      for (const C of loadAccount().inventory) {
        if (set2.has(C.uid)) {
          if ((C.quality ?? 0) >= 3) {
            x++;
          }
          if (($ = C.jewels) != null && $.some(Boolean)) {
            k++;
          }
        }
      }
      const M = x
          ? `<br><span class="warn-note">${translate(x === 1 ? "Incluye {n} pieza épica o legendaria." : "Incluye {n} piezas épicas o legendarias.", { n: x })}</span>`
          : "",
        E = k
          ? `<br><span class="warn-note">${translate(k === 1 ? "{n} pieza lleva gemas: se pierden al venderla." : "{n} piezas llevan gemas: se pierden al venderlas.", { n: k })}</span>`
          : "";
      confirmDialog(
        translate("Vendedor de minerales"),
        translate(v === 1 ? "¿Me vendes {n} objeto por {price}?" : "¿Me vendes {n} objetos por {price}?", {
          n: v,
          price: `<b>${fs(r())} ${translate("Puntos Kafra")}</b>`,
        }) +
          M +
          E,
        translate("Vender"),
        () => m(v),
      );
    },
    h = (v, x) => {
      audio.ui("ef_coin", 0.5);
      set2.clear();
      map.clear();
      n = translate(v === 1 ? "Has vendido {n} objeto: {gain}." : "Has vendido {n} objetos: {gain}.", {
        n: v,
        gain: `<b>+${fs(x)} ${translate("Puntos Kafra")}</b>`,
      });
      c();
    },
    m = (v) => {
      if (isOnlineAccount()) {
        CB([...set2], [...map])
          .then((E) => h(v, E))
          .catch((E) => {
            n = escapeHtml(E.message);
            c();
          });
        return;
      }
      const account = loadAccount(),
        k = Zm();
      let M = 0;
      account.inventory = account.inventory.filter((E) => {
        if (!set2.has(E.uid) || k.has(E.uid) || E.safe) return true;
        M += Kd(E);
        for (const card of E.cards) {
          if (card) {
            account.cards[card] = (account.cards[card] ?? 0) + 1;
          }
        }
        return false;
      });
      for (const [E, $] of map) {
        const C = Math.min($, account.cards[E] ?? 0);
        M += Vd(E) * C;
        account.cards[E] -= C;
        if (account.cards[E] <= 0) {
          delete account.cards[E];
        }
      }
      account.kafra += M;
      saveAccount(account);
      h(v, M);
    };
  let f = "";
  const g = () => {
      const account = loadAccount();
      byId("shop-kafra").innerHTML = Xc(account.kafra, fs);
      const x = UU.map((k) => {
        const M = hb[k],
          E = account.materials[k] ?? 0,
          $ = (C) =>
            `<button class="ro-btn small" data-ore="${k}" data-n="${C}"${account.kafra >= M * C ? "" : " disabled"}>×${C} · ${fs(M * C)}</button>`;
        return `<div class="ore-row"><img src="${itemIconUrl(k)}"><div class="cand-info"><b>${escapeHtml(itemName(k))}</b><small>${translate(mb[k])}</small></div><span class="qty-tag">${translate("tienes {n}", { n: fs(E) })}</span><div class="ore-buy">${$(1)}${$(10)}</div></div>`;
      }).join("");
      byId("shop-buy").innerHTML =
        `<div class="ore-list">${x}</div><div class="info-panel">${f || `<span class="muted">${translate("Minerales para refinar el equipo. Para refinar, habla con el herrero Hollgrehenn en la plaza.")}</span>`}</div>`;
      byId("shop-buy")
        .querySelectorAll("[data-ore]")
        .forEach((el) => {
          el.onclick = () => {
            const M = Number(el.dataset.ore),
              E = Number(el.dataset.n),
              account2 = loadAccount(),
              C = hb[M] * E;
            if (account2.kafra < C) return;
            const L = () => {
              audio.ui("ef_coin", 0.5);
              f = translate("Has comprado {n} {what} por {price}.", {
                n: E,
                what: `<b>${escapeHtml(itemName(M))}</b>`,
                price: `<b>${fs(C)} ${translate("Puntos Kafra")}</b>`,
              });
              g();
            };
            if (isOnlineAccount()) {
              el.disabled = true;
              TB(M, E)
                .then(L)
                .catch((T) => {
                  f = escapeHtml(T.message);
                  g();
                });
              return;
            }
            account2.kafra -= C;
            account2.materials[M] = (account2.materials[M] ?? 0) + E;
            saveAccount(account2);
            L();
          };
        });
    },
    y = (v) => {
      if (v === "buy") {
        g();
      } else {
        c();
      }
      document
        .querySelectorAll("#shop .tab-btn")
        .forEach((el) => el.classList.toggle("active", el.dataset.shop === v));
      byId("shop-sell").classList.toggle("hidden", v !== "sell");
      byId("shop-buy").classList.toggle("hidden", v !== "buy");
      byId("shop-sell-btn").classList.toggle("hidden", v !== "sell");
      byId("shop-total").classList.toggle("hidden", v !== "sell");
    };
  document.querySelectorAll("#shop .tab-btn").forEach((el) => (el.onclick = () => y(el.dataset.shop)));
  const p = () => {
      window.removeEventListener("keydown", b);
      ll();
      hidePanel("shop");
    },
    b = (v) => {
      if (v.key === "Escape" && document.getElementById("npc-dialog").classList.contains("hidden")) {
        p();
      }
    };
  window.addEventListener("keydown", b);
  byId("shop-close").onclick = p;
  byId("shop-sell-btn").onclick = u;
  y("sell");
  showPanel("shop");
}
const escapeHtml_4 = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const Wd = (a) => a.toLocaleString(translate("es-ES"));
const YA = "Armero";
function openArmory(a) {
  const character = getCharacter(a);
  if (!character) return;
  const t = k_.filter((l) => ITEMS[l] && Ao(character, ITEMS[l]));
  let s = "",
    n = false;
  const o = () => {
      var h;
      const account = loadAccount(),
        c = t
          .map((m) => {
            const f = account.inventory.reduce((g, y) => g + (y.itemId === m && y.owner === a ? 1 : 0), 0);
            return `<div class="ore-row"><img src="${itemIconUrl(m)}" alt=""><div class="cand-info"><b>${escapeHtml_4(itemName(m))}</b><small>${translate("Arma de inicio")}</small></div><span class="qty-tag">${translate("tienes {n}", { n: Wd(f) })}</span><div class="ore-buy"><button class="ro-btn small" data-weapon="${m}"${n || account.kafra < Ml ? " disabled" : ""}>${Wd(Ml)} ${translate("Puntos Kafra")}</button></div></div>`;
          })
          .join(""),
        u = t.length
          ? translate(
              "¿Has vendido el arma con la que empezaste? Te hago otra igual para {who} por {price}.",
              {
                who: `<b>${escapeHtml_4(character.name)}</b>`,
                price: `<b>${Wd(Ml)} ${translate("Puntos Kafra")}</b>`,
              },
            )
          : translate("No tengo ningún arma que pueda llevar {who}.", {
              who: `<b>${escapeHtml_4(character.name)}</b>`,
            });
      npcDialog(
        translate(YA),
        `<p>${u}</p>${c ? `<div class="ore-list">${c}</div>` : ""}${s ? `<p>${s}</p>` : ""}<p class="muted">${Xc(account.kafra, Wd)}</p>`,
        [{ label: translate("Cerrar"), primary: true }],
      );
      for (const m of document.querySelectorAll("#npc-text [data-weapon]"))
        m.onclick = () => r(Number(m.dataset.weapon));
      if ((h = document.activeElement) != null) {
        h.blur();
      }
    },
    i = (l) => {
      n = false;
      audio.ui("ef_coin", 0.5);
      s = translate("Has comprado {what} por {price}. Lo tienes en el inventario de {who}.", {
        what: `<b>${escapeHtml_4(itemName(l))}</b>`,
        price: `<b>${Wd(Ml)} ${translate("Puntos Kafra")}</b>`,
        who: escapeHtml_4(character.name),
      });
      o();
    },
    r = (l) => {
      if (n || loadAccount().kafra < Ml) return;
      if (isOnlineAccount()) {
        n = true;
        o();
        AB(l, a)
          .then(() => i(l))
          .catch((u) => {
            n = false;
            s = escapeHtml_4(u.message);
            o();
          });
        return;
      }
      const account = loadAccount();
      account.kafra -= Ml;
      account.inventory.push({ ...createItem(l, ITEMS[l].cardSlots), owner: a, isNew: true });
      saveAccount(account);
      i(l);
    };
  o();
}

export { KU, Kd, Vd, YA, openArmory };
