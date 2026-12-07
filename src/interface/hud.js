import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { kn } from "../itens/refino.js";
import { B5, petName, tl, vu } from "../pets/pets.js";
import { lR } from "./minimapa.js";
import { ER, gR } from "./painel-de-dano.js";
import { TR } from "./estatisticas-da-partida.js";
import { Px, W6, X6, Xi, Y6, byId, hidePanel, jx, lf, qx, showPanel, zw } from "./escolha-de-cartas.js";
import { __roEnd } from "../_ordem/jogo.js";
import { $Y, WY, YY, assets, audio, fullItemName, itemIconUrl, itemName } from "../motor/recursos.js";
import { PX_PER_METER } from "../motor/camera.js";
import { aX, formatDecimal, translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { fX, mn } from "../efeitos/escudos-e-faiscas.js";
import { isDevMode, isDevTools } from "../dados/fases-e-save.js";
import { ITEMS } from "../dados/itens.js";
import { CARDS } from "../dados/cartas.js";
import { YX } from "../dados/bonus-de-status.js";
import { nJ } from "../motor/png.js";
import { Pd, iJ, rJ } from "../motor/sprite-de-personagem.js";
import { Xb, of } from "../entidades/atores.js";
import { bJ } from "../regras/status-do-jogador.js";
import { BJ, Ew_2 as Ew, HU, QUALITIES, jJ, kh, qualityColor, w1, zd } from "../itens/qualidades.js";
import { ConfiguredSkill, Iu, JU, tk } from "../habilidades/base.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { KJ, OJ, XJ } from "../itens/afixos.js";
import { D0, uk } from "../efeitos/pocoes.js";
import { POTIONS } from "../dados/pocoes.js";
import { kp_2 } from "../regras/divindades.js";
import { SKILLS } from "../habilidades/registro.js";
import { J9, _Q, fc, yQ } from "../habilidades/vending-e-classes-extras.js";
import { PQ, TQ } from "../habilidades/conjuracao.js";

class J6 {
  constructor(e, t, s) {
    __publicField(this, "game");
    __publicField(this, "minimap");
    __publicField(this, "dps");
    __publicField(this, "runStats");
    __publicField(this, "lastFrame", performance.now());
    __publicField(this, "weatherText", "-");
    __publicField(this, "bossList", []);
    __publicField(this, "bossFills", []);
    __publicField(this, "cdEls", []);
    __publicField(this, "buffSig", "");
    __publicField(this, "capLv", "");
    __publicField(this, "capStats", null);
    __publicField(this, "capSig", "");
    __publicField(this, "last", {
      hp: -1,
      max: -1,
      lv: -1,
      exp: -1,
      sec: -1,
      kills: -1,
      skills: "",
      zeny: -1,
      items: "-",
      bank: -2,
    });
    __publicField(this, "bankOn", false);
    __publicField(this, "finishOn", false);
    __publicField(this, "bankKey", (e) => {
      var t;
      if (
        !(
          ((t = e.target) == null ? undefined : t.tagName) === "INPUT" ||
          e.ctrlKey ||
          e.metaKey ||
          e.altKey ||
          e.repeat
        )
      ) {
        if (e.key.toLowerCase() === "b") {
          this.game.pressBank();
        }
      }
    });
    __publicField(this, "sheets");
    __publicField(this, "reveals", []);
    __publicField(this, "revealing", false);
    this.game = e;
    this.sheets = s;
    byId("hud-name").innerHTML = `<span></span> <small>${e.jobLabel || e.classDef.name}</small>`;
    byId("hud-name").firstElementChild.textContent = t;
    const canvas = document.createElement("canvas");
    jC(canvas, s);
    byId("hud-portrait").src = canvas.toDataURL();
    canvas.width = canvas.height = 0;
    byId("zeny-icon").src = assets.icons.get("zeny") ?? "";
    byId("runitems").innerHTML = "";
    byId("toasts").innerHTML = "";
    byId("buffs").innerHTML = "";
    byId("timer").classList.toggle("hidden", e.isStory);
    hidePanel("bank-btn");
    this.minimap = new lR(e);
    this.dps = new gR(e);
    this.runStats = new TR(e);
    t4(e);
    showPanel("hud");
  }
  update() {
    var b, v, x;
    const game = this.game,
      now = performance.now();
    this.minimap.update(Math.min(0.1, (now - this.lastFrame) / 1e3));
    this.dps.update();
    this.runStats.update();
    this.lastFrame = now;
    const last = this.last,
      n = Math.ceil(game.hp);
    if (n !== last.hp || game.stats.maxHp !== last.max) {
      last.hp = n;
      last.max = game.stats.maxHp;
      const k = (n / game.stats.maxHp) * 100;
      byId("hp-fill").style.width = `${k}%`;
      byId("hp-fill").style.setProperty("--hp-l", `${Math.round(22 + 0.4 * k)}%`);
      byId("hp-fill").parentElement.classList.toggle("low", k < 25);
      byId("hp-text").textContent = `${n} / ${game.stats.maxHp}`;
    }
    const o = Math.floor((game.exp / game.expNext) * 1e3);
    if (game.level !== last.lv || o !== last.exp) {
      last.lv = game.level;
      last.exp = o;
      byId("lv").textContent = String(game.level);
      byId("exp-fill").style.width = `${o / 10}%`;
      byId("exp-text").textContent = `${(o / 10).toFixed(1)}%`;
    }
    const i = game.lootUntil >= 0,
      r = !i && game.mvpTimed,
      l = i
        ? -Math.max(0, Math.ceil(game.lootUntil - game.time))
        : r
          ? -Math.max(0, Math.ceil(game.mvpUntil - game.time))
          : Math.floor(game.time);
    if (l !== last.sec) {
      last.sec = l;
      const k = Math.abs(l);
      byId("timer").textContent =
        `${String(Math.floor(k / 60)).padStart(2, "0")}:${String(k % 60).padStart(2, "0")}`;
      byId("timer").classList.toggle("loot", i || (r && -l <= 30));
      byId("timer").classList.toggle("mvp", r);
      byId("timer").title = i
        ? translate("Tiempo para recoger el botín")
        : r
          ? translate("Tiempo para vencer al MVP")
          : "";
    }
    const c = (i || isDevTools()) && !game.coop && game.state !== "over";
    if (c !== this.finishOn) {
      this.finishOn = c;
      const finishBtnEl = byId("finish-btn");
      finishBtnEl.textContent = translate("Acabar partida");
      finishBtnEl.onclick = c
        ? () => {
            finishBtnEl.classList.add("hidden");
            __roEnd(game);
          }
        : null;
      finishBtnEl.classList.toggle("hidden", !c);
    }
    const u = ((b = game.atmosphere) == null ? undefined : b.label()) ?? "";
    if (u !== this.weatherText) {
      this.weatherText = u;
      byId("weather").textContent = u;
    }
    if (game.kills !== last.kills) {
      last.kills = game.kills;
      byId("kills").textContent = `☠ ${game.kills}`;
    }
    if (game.zeny !== last.zeny) {
      last.zeny = game.zeny;
      byId("zeny-text").textContent = `${game.zeny} z`;
      byId("chest-cost").textContent = translate("cofre {n} z", { n: game.chestCost() });
    }
    const banking = game.banking;
    if (
      (banking !== this.bankOn &&
        ((this.bankOn = banking),
        (last.bank = -2),
        byId("bank-btn").classList.toggle("hidden", !banking),
        (byId("bank-label").textContent = translate("Subidas")),
        (byId("bank-btn").onclick = banking ? () => game.pressBank() : null),
        banking
          ? window.addEventListener("keydown", this.bankKey)
          : window.removeEventListener("keydown", this.bankKey)),
      banking)
    ) {
      const bankCount = game.bankCount,
        M = !((v = game.coop) != null && v.replica),
        E = (game.pendingLevelUps * 1e3 + game.bankedChests.length) * 2 + (M ? 1 : 0);
      if (E !== last.bank) {
        last.bank = E;
        const bankBtnEl = byId("bank-btn");
        byId("bank-n").textContent = String(bankCount);
        bankBtnEl.disabled = !M || bankCount === 0;
        bankBtnEl.classList.toggle("has", bankCount > 0);
        const C = translate("{lv} niveles y {ch} cofres guardados", {
          lv: game.pendingLevelUps,
          ch: game.bankedChests.length,
        });
        bankBtnEl.title = M ? C : `${C} · ${translate("Las abre el líder del grupo")}`;
      }
    }
    const m =
      [...game.runItems.slots].map(([k, M]) => `${k}:${M.item}+${M.vals.length}`).join() +
      (game.skillDeityOpen ? `!${game.weapons.length}` : game.level >= D0.level ? "o" : "");
    if (m !== last.items) {
      last.items = m;
      byId("runitems").innerHTML = df(game) + ER();
      this.runStats.syncBtn();
    }
    const f = [game.basicAttack, ...game.slots].map((k) => k + game.skillLevel(k)).join();
    if (f !== this.capLv || game.stats !== this.capStats) {
      this.capLv = f;
      this.capStats = game.stats;
      this.capSig = Z6(game);
    }
    const g = f + "|" + this.capSig;
    if (g !== last.skills) {
      last.skills = g;
      byId("skillbar").innerHTML = _C(game);
      this.cdEls = [...byId("skillbar").querySelectorAll("[data-skill]")].flatMap((el) => {
        const weapon = game.weapons.find((weapon2) => weapon2.id === el.dataset.skill);
        return weapon
          ? [
              {
                el,
                w: weapon,
                cd: el.querySelector(".cd"),
                txt: el.querySelector(".cdt"),
                casts: weapon.casts,
              },
            ]
          : [];
      });
    }
    const y = game.activeBuffs(),
      p = y.map((k) => k.key).join("|");
    if (p !== this.buffSig) {
      this.buffSig = p;
      byId("buffs").innerHTML = y
        .map(
          (k) =>
            `<div class="buff" data-buff="${k.key}" style="--c:#${k.color.toString(16).padStart(6, "0")}"><img src="${PC(game, k.skill)}"><div class="cd"></div><span class="bs"></span><span class="bt"></span></div>`,
        )
        .join("");
    }
    for (const k of y) {
      const el = byId("buffs").querySelector(`[data-buff="${k.key}"]`);
      if (!el) continue;
      el.querySelector(".cd").style.setProperty("--p", (1 - k.left / Math.max(0.01, k.total)).toFixed(3));
      const charges = k.charges && k.stacks > 0;
      el.querySelector(".bt").textContent = charges ? "" : String(Math.ceil(k.left));
      el.querySelector(".bs").textContent = k.stacks > 1 || charges ? `×${k.stacks}` : "";
      el.classList.toggle("ending", k.left < 2);
    }
    for (const cdEl of this.cdEls) {
      const M = (x = game.loadout) != null && x.missingWeapon ? 1 : cdEl.w.cdFraction();
      cdEl.cd.style.setProperty("--p", M.toFixed(3));
      const timer = cdEl.w.timer;
      cdEl.txt.textContent = M > 0 && timer >= 0.95 ? String(Math.ceil(timer)) : "";
      cdEl.el.classList.toggle("ready", M === 0);
      if (cdEl.w.casts !== cdEl.casts) {
        cdEl.casts = cdEl.w.casts;
        cdEl.el.classList.remove("cast");
        cdEl.el.offsetWidth;
        cdEl.el.classList.add("cast");
      }
    }
  }
  bosses(e) {
    const bossBarEl = byId("boss-bar");
    if (!e.length || matchMedia(W6).matches) {
      if (!this.bossList.length && !bossBarEl.innerHTML) return;
      hidePanel("boss-bar");
      bossBarEl.innerHTML = "";
      this.bossList = [];
      this.bossFills = [];
      return;
    }
    if (
      (showPanel("boss-bar"), e.length !== this.bossList.length || e.some((n, o) => n !== this.bossList[o]))
    ) {
      this.bossList = [...e];
      const n = e.length > jx ? e.slice(0, jx - 1) : e,
        o = e.length - n.length;
      bossBarEl.innerHTML =
        n
          .map((i) => {
            const r = i.def.boss === "mvp";
            return `<div class="boss-row${r ? "" : " mini"}"><div class="boss-name"><span class="mvp-tag">${r ? "MVP" : translate("Jefe")}</span><span>${translate(i.def.name)}</span></div><div class="boss-segs"><div class="bar boss"><div></div></div></div></div>`;
          })
          .join("") +
        (o ? `<div class="boss-row mini boss-more">${translate("+{n} jefes más", { n: o })}</div>` : "");
      this.bossFills = n.map((i, r) => {
        var el;
        return ((el = bossBarEl.children[r]) == null ? undefined : el.querySelector(".bar > div")) ?? null;
      });
    }
    const bossFills = this.bossFills;
    for (let n = 0; n < bossFills.length; n++) {
      const o = e[n];
      if (bossFills[n] && o) {
        bossFills[n].style.width = `${Math.max(0, (o.hp / o.maxHp) * 100)}%`;
      }
    }
  }
  reveal(e, t) {
    this.reveals.push({ drop: e, done: t });
    if (!this.revealing) {
      this.nextReveal();
    }
  }
  nextReveal() {
    var Y, G, O;
    const e = this.reveals.shift(),
      dropRevealEl = byId("drop-reveal");
    if (!e) {
      this.revealing = false;
      dropRevealEl.classList.add("hidden");
      dropRevealEl.innerHTML = "";
      return;
    }
    this.revealing = true;
    const { drop } = e,
      roll = drop.roll;
    if (roll && performance.now() >= roll.until) {
      if ((Y = drop.closed) != null) {
        Y.call(drop);
      }
      e.done();
      return this.nextReveal();
    }
    const o = QUALITIES[drop.quality] ?? QUALITIES[0],
      i = qualityColor(drop.quality),
      r = drop.kind === "card",
      l = drop.kind === "egg",
      c = drop.kind === "cosmetic",
      dye = drop.kind === "dye" || c ? drop.dye : undefined,
      h = c
        ? itemName(drop.id)
        : dye
          ? translate(dye.name)
          : r
            ? fullItemName(drop.id)
            : l
              ? WY(drop.id, "")
              : WY(drop.id, XJ(drop.affixes)),
      m = r
        ? (((G = CARDS[drop.id]) == null ? undefined : G.bonuses) ?? [])
        : l || dye
          ? []
          : [
              ...(((O = ITEMS[drop.id]) == null ? undefined : O.bonuses) ?? []),
              ...YX(drop.id, drop.tier),
              ...KJ(drop.affixes),
            ],
      f = l ? B5[drop.id] : undefined,
      g = c
        ? [translate("Cosmético para todos tus personajes. Póntelo en la pestaña Cosméticos del personaje.")]
        : dye
          ? [translate("Tinte especial para todos tus personajes. Póntelo en el Estilista de la plaza.")]
          : [],
      y = f
        ? [
            ...vu(f, tl[0].mult),
            translate("Nace al acabar la partida. Llévalo desde la pestaña Pets del personaje."),
          ]
        : [],
      p = r || l || dye ? null : kn({ itemId: drop.id, quality: drop.quality, tier: drop.tier }),
      b = p
        ? [
            p.atk ? `+${p.atk} ATK` : "",
            p.matk ? `+${p.matk} MATK` : "",
            p.def ? `DEF ${formatDecimal(p.def, 1)}` : "",
          ].filter(Boolean)
        : [],
      v = roll && p ? OJ(drop.quality) : 0,
      x = v ? [translate("+{n} propiedades al azar para quien la gane", { n: v })] : [],
      k = !roll && p && drop.unid ? OJ(drop.quality) : 0;
    if (k) {
      x.push(translate("{n} propiedades sin identificar: se revelan al terminar la partida", { n: k }));
    }
    const M = dye ? null : r ? YY(drop.id) : l ? null : $Y(drop.id),
      E = dye
        ? '<canvas class="dye-av" width="160" height="200"></canvas>'
        : M
          ? `<img class="art" src="${M}" alt="">`
          : `<img class="icon" src="${itemIconUrl(drop.id)}" alt="">`,
      $ = Array.from({ length: 28 }, (A, _) => {
        const F = (_ / 28) * Math.PI * 2 + Math.random() * 0.3,
          V = 140 + Math.random() * 160;
        return `<i class="dr-p" style="--x:${Math.round(Math.cos(F) * V)}px;--y:${Math.round(Math.sin(F) * V)}px;--d:${(0.35 + Math.random() * 0.35).toFixed(2)}s;--s:${(0.6 + Math.random()).toFixed(2)}"></i>`;
      }).join(""),
      result = drop.result,
      L = result
        ? `<div class="dr-result"><b>${result.winner ? (result.mine ? translate("¡Te la llevas tú!") : translate("{name} se lleva {item}", { name: result.winner, item: h })) : translate("Nadie se lleva {item}", { item: h })}</b>
        <ul>${result.rolls.map(([A, _, F]) => `<li><span>${A}</span><span>${lf(_)}</span><b>${_ === "pass" ? "—" : F}</b></li>`).join("")}</ul></div>`
        : "",
      T = roll
        ? `<div class="dr-roll"><div class="lr-time"><span></span></div><div class="dr-roll-btns">${zw.map((A) => `<button class="ro-btn${A === "need" ? " primary" : ""}" data-c="${A}">${lf(A)}</button>`).join("")}</div></div>`
        : `${L}<button class="ro-btn primary dr-get">${translate(dye || (result && !result.mine) ? "Seguir" : "Coger")}</button>`;
    dropRevealEl.style.setProperty("--q", i);
    dropRevealEl.classList.toggle("roll", !!roll);
    dropRevealEl.innerHTML = `<div class="dr-inner">
      <div class="dr-stage"><div class="dr-rays"></div><div class="dr-glow"></div>${$}<div class="dr-card${dye ? " dye" : M ? "" : " gear"}">${E}</div></div>
      <div class="dr-name">${h}</div>
      <div class="dr-q">${c ? translate("Cosmético desbloqueado") : dye ? translate("Tinte desbloqueado") : r ? translate("Carta") : l ? `${translate("Huevo de pet")}${f ? ` · ${petName(f)}` : ""}` : `${translate(o.name)}${drop.tier ? ` · Tier ${drop.tier}` : ""}`}</div>
      ${b.length || m.length || y.length || g.length || x.length ? `<ul class="dr-stats">${b.map((A) => `<li><b>${A}</b></li>`).join("")}${g.map((A) => `<li>${A}</li>`).join("")}${m.map((A) => `<li>${A.text(1)}</li>`).join("")}${y.map((A) => `<li>${A}</li>`).join("")}${x.map((A) => `<li class="dr-note">${A}</li>`).join("")}</ul>` : ""}
      ${T}
    </div>`;
    dropRevealEl.classList.remove("hidden");
    let q = () => {};
    if (dye) {
      const el = dropRevealEl.querySelector(".dye-av"),
        ctx = el.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      let F = null;
      nJ(dye.job, dye.look, dye.equip)
        .then((oe) => (F = oe))
        .catch(() => {});
      let V = true;
      const now2 = performance.now(),
        ne = (oe) => {
          if (!V || !el.isConnected) return;
          const Ie = oe - now2;
          ctx.clearRect(0, 0, el.width, el.height);
          ctx.fillStyle = "rgba(0,0,0,0.25)";
          ctx.beginPath();
          ctx.ellipse(el.width / 2, el.height - 26, 34, 11, 0, 0, Math.PI * 2);
          ctx.fill();
          if (F) {
            iJ(
              ctx,
              F,
              "idle",
              Math.floor(Ie / 1500) % 8,
              Math.floor(Ie / 120),
              el.width / 2,
              el.height - 26,
              2,
            );
          }
          requestAnimationFrame(ne);
        };
      requestAnimationFrame(ne);
      q = () => (V = false);
    }
    let j = false;
    const N = () => {
        var A;
        if (!j) {
          j = true;
          q();
          clearTimeout(U);
          clearInterval(z);
          window.removeEventListener("keydown", B);
          dropRevealEl.onclick = null;
          if ((A = drop.closed) != null) {
            A.call(drop);
          }
          e.done();
          this.nextReveal();
        }
      },
      now = performance.now(),
      R = () => performance.now() - now < 600,
      B = (A) => {
        if (!roll && !R() && (A.key === " " || A.key === "Enter" || A.key === "Escape")) {
          N();
        }
      };
    window.addEventListener("keydown", B);
    let U = 0,
      z = 0;
    if (roll) {
      dropRevealEl.onclick = (V) => {
        var el2;
        const J = (el2 = V.target.closest("[data-c]")) == null ? undefined : el2.dataset.c;
        if (!(!J || R())) {
          roll.choose(J);
          N();
        }
      };
      const el = dropRevealEl.querySelector(".dr-roll .lr-time span"),
        _ = roll.until - now,
        F = () => (el.style.width = `${Math.max(0, (roll.until - performance.now()) / _) * 100}%`);
      F();
      z = window.setInterval(F, 200);
      U = window.setTimeout(N, _);
    } else {
      dropRevealEl.onclick = () => {
        if (!R()) {
          N();
        }
      };
      U = window.setTimeout(N, result ? 6e3 : dye ? 8e3 : 4200);
    }
  }
  announce(e) {
    const announceEl = byId("announce");
    announceEl.textContent = e;
    announceEl.classList.add("show");
    clearTimeout(announceEl._t);
    announceEl._t = window.setTimeout(() => announceEl.classList.remove("show"), 2800);
  }
  banhammer() {
    const e = isTouchDevice ? 2 : 3,
      t = rJ(this.sheets, ["idle", "hurt"], 0),
      s = Math.ceil((t.x1 - t.x0) * e),
      n = Math.ceil((t.y1 - t.y0) * e);
    let o = 0;
    const i = (f, g = false) => {
        const canvas = document.createElement("canvas");
        canvas.width = s;
        canvas.height = n;
        const ctx = canvas.getContext("2d", { willReadFrequently: g });
        if (
          ((ctx.imageSmoothingEnabled = false), iJ(ctx, this.sheets, f, 0, 0, -t.x0 * e, -t.y0 * e, e), g)
        ) {
          const data = ctx.getImageData(0, 0, s, n).data;
          let x = -1;
          for (let k = 0; k < n && x < 0; k++) {
            let M = 0;
            for (let E = 0; E < s && !(data[(k * s + E) * 4 + 3] > 0 && ++M >= e * 2); E++);
            if (M >= e * 2) {
              x = k;
            }
          }
          o = Math.max(0, x);
        }
        const dataUrl = canvas.toDataURL();
        canvas.width = canvas.height = 0;
        return dataUrl;
      },
      r = i("idle"),
      l = i("hurt", true),
      div = document.createElement("div");
    div.className = "banhammer";
    div.style.setProperty("--bh-w", `${s}px`);
    div.style.setProperty("--bh-h", `${n}px`);
    div.style.setProperty("--bh-head", `${o}px`);
    div.innerHTML = `<div class="bh-card">
      <b class="bh-top">You've been visited by the MVP gang</b>
      <div class="bh-scene">
        <img class="bh-idle" src="${r}" alt=""><img class="bh-hurt" src="${l}" alt="">
        <span class="bh-bonk">BONK!</span>${Y6}
      </div>
      <b class="bh-bottom">Type <q>Thank you MVP Gang</q> in the chat and you'll be blessed with good luck</b>
    </div>`;
    byId("announce").before(div);
    let u = 0;
    const h = () => {
      audio.play(qx[u++ % qx.length], 0.6, 2);
      if (u < X6) {
        m = window.setTimeout(h, Px);
      }
    };
    let m = window.setTimeout(h, Px * 0.3);
    window.setTimeout(() => {
      window.clearTimeout(m);
      div.remove();
    }, 8800);
  }
  toast(e, t) {
    var o;
    const toastsEl = byId("toasts"),
      div = document.createElement("div");
    for (
      div.className = t !== undefined && t >= 0 ? `toast q ${QUALITIES[t].cls}` : "toast",
        div.textContent = e,
        toastsEl.appendChild(div);
      toastsEl.children.length > 4;
    ) {
      if ((o = toastsEl.firstElementChild) != null) {
        o.remove();
      }
    }
    setTimeout(() => div.remove(), 2700);
  }
  destroy() {
    this.dps.destroy();
    this.runStats.destroy();
    window.removeEventListener("keydown", this.bankKey);
    byId("bank-btn").onclick = null;
    hidePanel("bank-btn");
    byId("finish-btn").onclick = null;
    hidePanel("finish-btn");
    this.reveals = [];
    this.revealing = false;
    hidePanel("drop-reveal");
    hidePanel("skill-tip");
    hidePanel("hud");
    hidePanel("boss-bar");
    Q6();
    this.minimap.destroy();
  }
}
function Q6() {
  for (const a of [byId("skillbar"), byId("lu-sockets"), byId("runitems"), byId("buffs")])
    a.onmouseover = a.onmouseleave = null;
  byId("buffs").onclick = null;
  byId("runitems").onclick = null;
}
function jC(a, e) {
  a.width = a.height = 96;
  const ctx = a.getContext("2d");
  ctx.clearRect(0, 0, a.width, a.height);
  ctx.imageSmoothingEnabled = false;
  const s = 2.2,
    layer = Pd(e, "idle", 0, 0, 0).layers.find((layer2) => layer2.role === "head"),
    o = layer && layer.sheet.frames[layer.frame],
    i = o ? layer.x - o.ox + o.w / 2 : 0,
    r = o ? layer.y - o.oy + o.h / 2 : -70;
  iJ(ctx, e, "idle", 0, 0, a.width / 2 - i * s, a.height * 0.44 - r * s, s);
}
function nl(a, e) {
  var t;
  if (_Q(e) && a.stats.infuse) return assets.icons.get(J9[of(a.stats)[0]]) ?? "";
  if (fc(e)) {
    const s = (t = a.loadout) == null ? undefined : t.weapon;
    return s ? itemIconUrl(s.itemId) : (assets.icons.get(SKILLS[a.classDef.start].icon) ?? "");
  }
  return assets.icons.get(a.skillDef(e).icon) ?? "";
}
function _x(a, e, t = "") {
  const s = SKILLS[e],
    weapon = a.weapons.find((weapon2) => weapon2.id === e),
    o = (s.kind === "passive" ? " passive" : "") + t,
    i = weapon ? '<div class="cd"></div><span class="cdt"></span>' : "",
    r = weapon && Hw(a, weapon) ? `<span class="cap" title="${translate("Área al tope")}">!</span>` : "";
  return `<div class="skill-slot${o}" data-skill="${e}"><img src="${nl(a, e)}">${i}<span class="lvl">${a.skillLevel(e)}</span>${r}</div>`;
}
function Hw(a, e) {
  return e.aspects().includes("area") && e.up.area >= Ew("area") - 1e-9;
}
function Z6(a) {
  let e = "";
  for (const weapon of a.weapons) {
    if (Hw(a, weapon)) {
      e += weapon.id + ",";
    }
  }
  return e;
}
const go = (a) => `${a < 0 ? "−" : "+"}${Math.round(Math.abs(a) * 100)}%`;
const Cl = (a, e = 2) => formatDecimal(a, e);
function e4(a, e) {
  const innerWidth = window.innerWidth,
    innerHeight = window.innerHeight;
  a.style.width = "";
  a.style.zoom = "";
  let o = Xi();
  const i = (y, p) => {
    a.style.left = `${y / o}px`;
    a.style.top = `${p / o}px`;
  };
  let { width, height } = a.getBoundingClientRect();
  const c = () => Math.max(8, Math.min(innerWidth - width - 8, e.left + e.width / 2 - width / 2));
  if (e.top - height - 10 >= 8) return i(c(), e.top - height - 10);
  if (e.bottom + 10 + height <= innerHeight - 8) return i(c(), e.bottom + 10);
  const u = Math.min(width * 2, innerWidth - 16);
  if (u > width) {
    if (
      ((a.style.width = `${u / o}px`),
      ({ width, height } = a.getBoundingClientRect()),
      e.top - height - 10 >= 8)
    )
      return i(c(), e.top - height - 10);
    if (e.bottom + 10 + height <= innerHeight - 8) return i(c(), e.bottom + 10);
  }
  if (height > innerHeight - 16) {
    const y = (innerHeight - 16) / height;
    o *= y;
    a.style.zoom = `${o}`;
    width *= y;
    height *= y;
  }
  const h = innerWidth - e.right - 10,
    m = e.left - 10,
    f =
      h >= width + 8 || h >= m
        ? Math.min(innerWidth - width - 8, e.right + 10)
        : Math.max(8, e.left - 10 - width),
    g = Math.max(8, Math.min(innerHeight - height - 8, e.top + e.height / 2 - height / 2));
  i(Math.max(8, f), g);
}
function t4(a) {
  const skillTipEl = byId("skill-tip");
  let t = 0;
  for (const s of [byId("skillbar"), byId("lu-sockets"), byId("runitems"), byId("buffs")]) {
    s.onmouseover = (n) => {
      const el = n.target.closest("[data-skill], [data-item], [data-buff]");
      if (!el) return skillTipEl.classList.add("hidden");
      const i = el.dataset.skill
        ? o4(a, el.dataset.skill)
        : el.dataset.item
          ? n4(a, el.dataset.item)
          : a4(a, el.dataset.buff);
      if (!i) return skillTipEl.classList.add("hidden");
      skillTipEl.innerHTML = i;
      skillTipEl.classList.toggle("st-short", !el.dataset.skill);
      skillTipEl.classList.remove("hidden");
      e4(skillTipEl, el.getBoundingClientRect());
    };
    s.onmouseleave = () => skillTipEl.classList.add("hidden");
  }
  byId("runitems").onclick = (s) => {
    if (s.target.closest("[data-pick-deity]")) {
      a.openSkillDeity();
    }
  };
  byId("buffs").onclick = (s) => {
    if (isTouchDevice) {
      byId("buffs").onmouseover(s);
      clearTimeout(t);
      t = window.setTimeout(() => skillTipEl.classList.add("hidden"), 3e3);
    }
  };
}
function PC(a, e) {
  var t;
  return fc(e)
    ? nl(a, e)
    : POTIONS[e]
      ? Li("deity", e, a)
      : (assets.icons.get(((t = SKILLS[e]) == null ? undefined : t.icon) ?? e) ?? "");
}
function a4(a, e) {
  const t = a.activeBuffs().find((c) => c.key === e);
  if (!t) return "";
  const s = SKILLS[t.skill] ?? POTIONS[t.skill],
    n = `#${t.color.toString(16).padStart(6, "0")}`,
    o = Math.ceil(t.left),
    charges = t.charges && t.stacks > 0,
    r = [
      translate("Buff"),
      charges
        ? ""
        : t.charges
          ? translate("quedan {n} cargas", { n: o })
          : translate("quedan {n} s", { n: o }),
      t.stacks > 1 || charges ? translate("×{n} acumulado", { n: t.stacks }) : "",
    ],
    l = t.text
      .split(" · ")
      .map((c) => `<li>${c}</li>`)
      .join("");
  return `<div class="st-head"><img src="${PC(a, t.skill)}" style="border-color:${n}"><div><b>${(s == null ? undefined : s.name) ?? t.skill}</b><small>${r.filter(Boolean).join(" · ")}</small></div></div><ul class="st-hist st-item">${l}</ul>`;
}
function Li(a, e, t) {
  var n;
  if (t && fc(e)) return nl(t, e);
  if ((a === "deity" || a === "skill") && !POTIONS[e])
    return assets.icons.get(((n = SKILLS[e]) == null ? undefined : n.icon) ?? "") ?? "";
  const s = POTIONS[e];
  return s != null && s.img ? `assets/${s.img}` : itemIconUrl((s == null ? undefined : s.icon) ?? 0);
}
function cf(a, e, t, s, n) {
  if ((e === "deity" || e === "skill") && !POTIONS[t]) {
    const weapon = a.weapons.find((weapon2) => weapon2.id === t);
    return weapon ? kp_2.deityTexts(weapon, s.length + (n === undefined ? 0 : 1)) : [];
  }
  const o = POTIONS[t];
  return o ? kp_2.itemText(o, s, n).split(" · ") : [];
}
const kd = /([+\-−]?)(\d+(?:[.,]\d+)?)(\s?%)?/g;
function s4(a, e) {
  const t = [...a.matchAll(kd)],
    s = [...e.matchAll(kd)];
  if (t.length !== s.length || a.replace(kd, "#") !== e.replace(kd, "#")) return e;
  let n = 0;
  return e.replace(kd, (o) => {
    const i = t[n++][0];
    return i === o ? o : `${i} → ${o}`;
  });
}
function n4(a, e) {
  var o;
  const t = a.runItems.slots.get(e);
  if (!t) return "";
  const s = POTIONS[t.item]
      ? (((o = uk.find((i) => i.id === e)) == null ? undefined : o.name) ?? e)
      : translate("Deity"),
    n = cf(a, e, t.item, t.vals)
      .map((i) => `<li>${i}</li>`)
      .join("");
  return `<div class="st-head"><img src="${Li(e, t.item, a)}"><div><b style="color:${qualityColor(t.quality)}">${a.runItemName(e, t.item)} +${t.vals.length - 1}</b><small>${translate("{slot} · solo esta partida", { slot: s })}</small></div></div><ul class="st-hist st-item">${n}</ul>`;
}
function o4(a, e) {
  var G, O, A, _, F;
  const t = a.skillDef(e),
    s = t.type ? translate(HU[t.type].label) : "",
    n = fc(e)
      ? `${translate("Ataque básico")}${s ? ` · ${s}` : ""}`
      : t.kind === "passive"
        ? translate("Pasiva")
        : s || translate("Activa"),
    o = `<div class="st-head"><img src="${nl(a, e)}"><div><b>${t.name}${aX(t.name) ? ` <span class="ro-orig">(${aX(t.name)})</span>` : ""}</b><small>${n} · ${translate("Nv {n}", { n: a.skillLevel(e) })}</small></div></div>`,
    i =
      (G = t.tags) != null && G.length
        ? `<div class="st-tags">${t.tags.map((tag) => `<span>${translate(jJ[tag])}</span>`).join("")}</div>`
        : "",
    weapon = a.weapons.find((weapon3) => weapon3.id === e);
  if (!weapon) {
    const V = a.passives.get(e) ?? 1,
      J = t.passive ? BJ(bJ(a.classDef), t.passive, 0, V) : "";
    return `${o}${i}<div class="st-desc">${t.desc(V)}</div>${J ? `<div class="st-rows"><span>${translate("En total")}</span><b>${J}</b></div>` : ""}`;
  }
  const stats = a.stats,
    c = weapon.mod(a),
    u = a.skillMod(e),
    h = weapon.aspects(),
    m = [],
    f =
      ((A = (O = weapon.cfg) == null ? undefined : O.dmg) == null ? undefined : A.call(O, weapon.level)) ?? 0,
    g = (1 + c.dmg) * stats.damageMult;
  if (f > 0) {
    m.push(["Daño por golpe", `~${Math.round(f * g).toLocaleString(translate("es-ES"))}`]);
  }
  m.push(["Daño total", go(g - 1)]);
  const y = weapon.finalCooldown(a),
    p = 1 - y / (weapon.cdBase ?? weapon.cooldown()),
    b = e === "vending" && weapon instanceof TriggeredSkill ? yQ * weapon.dur(a) : 0;
  m.push(["Enfriamiento", `${Cl(y + b)} s${p > 0.005 ? ` (${go(-p)})` : ""}`]);
  const v = PQ(e, stats, weapon.level);
  if (v) {
    m.push(["Casteo", v.replace(translate("Casteo") + " ", "")]);
  }
  const x = c.count + (weapon instanceof ConfiguredSkill ? stats.extraProjectiles : 0);
  if (x > 0) {
    m.push([fX.count, zd({ aspect: "count", amount: x }, weapon.countUnit())]);
  }
  const k = (1 + c.area) * stats.areaMult - 1,
    M = Hw(a, weapon);
  if (h.includes("area") && Math.abs(k) > 0.005) {
    m.push([fX.area, M ? `${go(k)} (${translate("tope")})` : go(k)]);
  }
  const E = (_ = weapon.cfg) == null ? undefined : _.range,
    $ = typeof E == "function" ? E(weapon.level) : E,
    C = (1 + c.reach) * stats.reachMult,
    L = $ && $ > 0 ? ($ * C + 30) / ($ + 30) - 1 : C - 1;
  if (h.includes("reach") && Math.abs(L) > 0.005) {
    m.push([fX.reach, go(L)]);
  }
  const T = weapon.up.targets + c.targets;
  if (T > 0) {
    m.push([fX.targets, translate("{n} a la vez", { n: 1 + T })]);
  }
  if (c.splash > 0) {
    m.push([fX.splash, `${mn(c.splash)} · ${Cl(Iu(a, c) / PX_PER_METER, 1)} m`]);
  }
  if (c.cone > 0) {
    m.push([fX.cone, `${mn(c.cone)} · ${JU}°`]);
  }
  const q =
    weapon instanceof ConfiguredSkill ? (weapon.piercesAll() ? 0 : weapon.pierceChance(a, c)) : c.pierce;
  if (q > 0) {
    m.push([fX.pierce, q >= tk ? `${mn(tk)} (${translate("tope")})` : mn(q)]);
  }
  const j = (1 + c.speed) * (weapon instanceof ConfiguredSkill ? stats.projSpeedMult : 1) - 1;
  if ((h.includes("speed") || weapon.dmgSpeed) && Math.abs(j) > 0.005) {
    m.push([fX[weapon.speedKey()], go(j)]);
  }
  if (c.duration > 0) {
    m.push([weapon.durNote ? `${fX.duration} ${weapon.durNote}` : fX.duration, go(c.duration)]);
  }
  for (const effect of weapon.effects) {
    if (!effect.when || effect.when(a)) {
      m.push([effect.label, kh(effect, weapon.eff(effect.key))]);
    }
  }
  const N = stats.critChance + (((F = c.hit) == null ? undefined : F.critBonus) ?? 0);
  if (N > 0) {
    m.push(["Crítico", `${Cl(N * 100, 1)}%`]);
  }
  if (stats.doubleChance > 0 && weapon.type !== "buff" && weapon.type !== "orbit") {
    m.push(["Doble casteo", `${Cl(stats.doubleChance * 100, 1)}%`]);
  }
  const D = a.runItems.skillDeity(),
    weapon2 = a.coldClone(weapon.id) ? a.weapons.find((weapon3) => weapon3.id === "coldbolt") : weapon;
  if (weapon2 && (D == null ? undefined : D.item) === weapon2.id)
    for (const V of kp_2.deityTexts(weapon2, D.vals.length)) m.push([`Deity +${D.vals.length - 1}`, V]);
  const B = weapon.has("magic")
      ? "MATK"
      : weapon.has("melee")
        ? translate("ATK cuerpo a cuerpo")
        : translate("ATK a distancia"),
    U = [
      weapon.up.dmg ? `${translate("mejoras")} ${go(Xb("dmg", weapon.up.dmg))}` : "",
      u.dmg ? `${translate("talentos")} ${go(u.dmg)}` : "",
      `${B} ×${Cl(weapon.power(a))}`,
      stats.damageMult !== 1 ? `${translate("general")} ×${Cl(stats.damageMult)}` : "",
    ].filter(Boolean),
    z = weapon.upgradeSummary(a.skillMod(e, false)),
    Y = z.length
      ? `<div class="st-sub">${translate("Mejoras")}</div><ul class="st-hist">${z.map((V) => `<li class="${V.rarity >= 0 ? w1[V.rarity].cls : "from-talent"}">${V.text}</li>`).join("")}</ul>`
      : "";
  return `${o}${i}<div class="st-desc">${t.desc(weapon.level, u)}</div><div class="st-rows">${m.map(([V, J]) => `<span>${translate(V)}</span><b>${J}</b>`).join("")}</div><div class="st-note">${translate("Daño")}: ${U.join(" · ")}</div>${Y}${i4(a, weapon)}${l4(a, e)}${r4(a, weapon)}`;
}
const qC = TQ();
function i4(a, e) {
  const t = a.conduitOthers(e.id);
  return a
    .coldGroup(e.id)
    .filter((s) => !t.includes(s))
    .map((s) => {
      const weapon = a.weapons.find((weapon2) => weapon2.id === s),
        o = [];
      if (weapon && weapon.rank > 1) {
        o.push(
          `<li>${translate(weapon.rank === 2 ? "+{n} bolt por nivel" : "+{n} bolts por nivel", { n: weapon.rank - 1 })}</li>`,
        );
      }
      for (const i of weapon ? weapon.upgradeSummary(qC) : [])
        o.push(`<li class="${w1[Math.max(0, i.rarity)].cls}">${i.text}</li>`);
      return o.length
        ? `<div class="st-sub">${translate("De Escarcha persistente: {skill}", { skill: SKILLS[s].name })}</div><ul class="st-hist">${o.join("")}</ul>`
        : "";
    })
    .join("");
}
function r4(a, e) {
  return a
    .conduitOthers(e.id)
    .map((t) => {
      var o, i;
      const weapon = a.weapons.find((weapon2) => weapon2.id === t),
        n = [];
      if (weapon) {
        if (
          (weapon !== e &&
            weapon.rank > 1 &&
            n.push(
              `<li>${translate(weapon.rank === 2 ? "+{n} bolt por nivel" : "+{n} bolts por nivel", { n: weapon.rank - 1 })}</li>`,
            ),
          weapon !== e)
        )
          for (const l of weapon.upgradeSummary(qC, false))
            n.push(`<li class="${w1[Math.max(0, l.rarity)].cls}">${l.text}</li>`);
        const r = a.runItems.skillDeity();
        if ((r == null ? undefined : r.item) === t)
          for (const l of kp_2.deityTexts(weapon, r.vals.length))
            n.push(`<li>Deity +${r.vals.length - 1}: ${l}</li>`);
      }
      for (const r of ((i = (o = a.loadout) == null ? undefined : o.skillTalents) == null
        ? undefined
        : i[t]) ?? [])
        n.push(`<li class="from-talent"><b>${r.name}</b>: ${r.text}</li>`);
      return n.length
        ? `<div class="st-sub">${translate("Del Conducto: {skill}", { skill: SKILLS[t].name })}</div><ul class="st-hist">${n.join("")}</ul>`
        : "";
    })
    .join("");
}
function l4(a, e) {
  const t = a.skillTalents(e, false);
  return t.length
    ? `<div class="st-sub">${translate("Talentos")}</div><ul class="st-hist">${t.map((s) => `<li class="from-talent"><b>${s.name}</b>: ${s.text}</li>`).join("")}</ul>`
    : "";
}
function df(a) {
  return uk
    .map(({ id, name }) => {
      const s = a.runItems.slots.get(id);
      if (id === "skill" && !s) {
        if (a.endless || a.runItems.skillDeity()) return "";
        if (a.needsSkillDeity())
          return `<button type="button" class="run-slot empty pending" data-pick-deity title="${translate("Elige tu Deity")}"><span>!</span></button>`;
        if (a.level < D0.level)
          return `<div class="run-slot empty locked" title="${translate("Deity: se elige al llegar a Nv {n}", { n: D0.level })}"><span>🔒</span></div>`;
      }
      return s
        ? `<div class="run-slot ${QUALITIES[s.quality].cls}" data-item="${id}"><img src="${Li(id, s.item, a)}"><span class="lvl">+${s.vals.length - 1}</span></div>`
        : `<div class="run-slot empty" title="${name}"><span>+</span></div>`;
    })
    .join("");
}
function _C(a) {
  let e = a.basicAttack ? _x(a, a.basicAttack, " basic") + '<div class="slot-sep"></div>' : "";
  for (let t = 0; t < a.maxSkills; t++) {
    const s = a.slots[t];
    e += s
      ? _x(a, s)
      : `<div class="skill-slot empty" title="${translate("Hueco libre")}"><span>+</span></div>`;
  }
  return e;
}

export { J6, Li, _C, cf, df, jC, nl, s4 };
