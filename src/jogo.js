import { Ii, showUnofficialCopyScreen } from "./seguranca/copia-oficial.js";
import { Wo, Zn, oo } from "./pets/pets.js";
import { Ch, Qs, STAGES, Th, Ym, hl, xn, yg } from "./fases/fases.js";
import { Ah, kI, td, xI } from "./conta/filtro-de-nomes.js";
import {
  AI,
  Aw,
  Cn,
  Iw,
  Ju,
  Oc,
  Tw,
  _I,
  cC,
  getCharacter,
  grantRunRewards,
  lC,
  loadCharacters,
} from "./conta/conta-e-personagens.js";
import { PR, jR, qR } from "./interface/estatisticas-da-partida.js";
import { DR, GR, Jo, NR, OR, VR, ah } from "./seguranca/caixa-preta.js";
import { closeSkillPicker, hidePanel, ml, npcDialog, od, showPanel } from "./interface/escolha-de-cartas.js";
import { J6, nl } from "./interface/hud.js";
import { Bx, Gw, _b, f4, m4 } from "./interface/subir-de-nivel.js";
import { DC, g4 } from "./interface/fim-de-partida.js";
import { FC, Ib, Mg, Rb, b4, ff, v4 } from "./interface/instalar-app.js";
import { A4, Db, I4, UC, oh } from "./rede/manutencao.js";
import {
  $d,
  G4,
  H4,
  HB,
  JB,
  Jx,
  KB,
  N4,
  Q4,
  QB,
  QC,
  Qx,
  U4,
  WB,
  XB,
  YB,
  ZB,
  a1,
  askRareSpawn,
  claimArenaPrize,
  fetchEndless,
  gachaCraftIncense,
  gachaInfo,
  gachaRoll,
  iB,
  ih,
  isIncenseLit,
  isOnlineAccount,
  loggedAccount,
  oB,
  pB,
  registerRunStart,
  sT,
  session,
  sessionToken,
  setIncenseLit,
  t1,
  wB,
  yB,
} from "./rede/servidor.js";
import { ID, PD, bT, d1, jD, rl, t2 } from "./seguranca/entrada-confiavel.js";
import { pN } from "./interface/navegacao-wiki-torre.js";
import {
  $c,
  BT,
  Br,
  Cu,
  DEFAULT_TUNE,
  DT,
  Dr,
  Eu,
  Fi,
  Nr,
  OT,
  Oi,
  RT,
  Sn,
  hh,
  kN,
  xN,
} from "./fases/dificuldade.js";
import { endlessMaxFloor, endlessState, gA, hasPromotion, saveEndlessState } from "./torre/torre-sem-fim.js";
import { vA, wA } from "./historia/base.js";
import { cc } from "./partida/constantes.js";
import { $1, Is } from "./partida/partida.js";
import { qM } from "./partida/botim-do-grupo.js";
import { Df, Q7, Y7, mh } from "./interface/opcoes.js";
import { Yc, jA } from "./interface/slots-de-personagem.js";
import { $G, EG } from "./fases/segredos.js";
import { LG } from "./interface/painel-do-personagem.js";
import { RG } from "./conquistas/facanhas.js";
import { Ac, HG } from "./praca/conexao.js";
import { WA } from "./interface/inspecionar.js";
import { Hf } from "./praca/troca.js";
import { mU } from "./praca/praca.js";
import { FU } from "./partida/grupo-online.js";
import { KU, YA, openArmory } from "./npcs/armeiro.js";
import { WU } from "./npcs/refinador.js";
import { XU, openJeweler } from "./npcs/joalheiro.js";
import { QA, ZA, o9, q1, t9 } from "./partida/replay.js";
import { $i_2, _1 } from "./rede/conexao-da-partida.js";
import { openEndlessTowerNpc } from "./npcs/torre.js";
import { b9, f9, t3 } from "./npcs/estilista.js";
import { openPresets } from "./npcs/presets.js";
import { S9, openFestival } from "./npcs/festival.js";
import { C9, M9 } from "./npcs/carteiro.js";
import { i3, o3 } from "./wiki/equipamentos.js";
import { qK } from "./seguranca/licenca.js";
import { O1, u3 } from "./interface/abertura-animada.js";
import { AUTH, ZK, aE, aV, eV, sV, tV } from "./conta/login.js";
import { uV } from "./interface/selecao-de-personagens.js";
import { bV } from "./novidades/novidades.js";
import { $V, EV, Es, MV, Wf, cE, dE, k3, uE, w3, x3, xV, z1_2 } from "./interface/desempenho.js";
import { By, GY, settings } from "./config/preferencias.js";
import { YY, assets, audio } from "./motor/recursos.js";
import { ZY, formatDecimal, tX, translate } from "./i18n/traducao.js";
import { isTouchDevice, nX, sX } from "./motor/controle-por-toque.js";
import { UN } from "./motor/cena.js";
import { jobInfo, promotionsFor } from "./dados/classes.js";
import { MONSTERS } from "./dados/monstros.js";
import { BX, HEADGEAR, Kb, MVP_ARENA, STAGE_SCRIPTS, isCloud, isDevMode, jX } from "./dados/fases-e-save.js";
import { nJ, zP } from "./motor/png.js";
import { dJ, lJ } from "./motor/sprite-de-personagem.js";
import { TU_2 as TU, ww } from "./itens/qualidades.js";
import { rollAffixes } from "./itens/afixos.js";
import { D0, JJ } from "./efeitos/pocoes.js";
import { kp_2 } from "./regras/divindades.js";
import { SKILLS } from "./habilidades/registro.js";
import { fc } from "./habilidades/vending-e-classes-extras.js";

let game = null;
let plaza = null;
let S3 = false;
let G1 = !document.hasFocus();
const M3 = () => S3 || G1;
const Fg = () => (O1.ms = M3() ? 100 : u3);
window.addEventListener("blur", () => ((G1 = true), Fg()));
window.addEventListener("focus", () => ((G1 = false), Fg()));
Fg();
let pc = null;
const CV = 5 * 6e4;
const TV = 15e3;
let Dv = 0;
let hud = null;
let coop = null;
let mu = null;
let runChar = null;
let Js = false;
let Xf = null;
const Nv = [];
let $3 = false;
U4((a) => {
  Nv.push(...a);
  if ($3) {
    E3();
  }
});
function E3() {
  if (Nv.length) {
    g4(Nv.splice(0));
  }
}
const C3 = (a) => a.weapons.map((weapon) => weapon.id);
pB(() =>
  game && game.serverDrops && !Js && game.state !== "over"
    ? {
        kills: Object.fromEntries(game.killsBy),
        secs: game.time,
        disc: game.lootDisc(),
        ...(game.dropCap ? { dr: game.dropsOut() } : {}),
        ...(game.mvpDealt ? { mh: game.mvpDealt } : {}),
        sk: C3(game),
      }
    : null,
);
const ec = Number(new URLSearchParams(location.search).get("demo")) || 0;
let Ko = null;
let loader;
const AV = 25e3;
async function LV() {
  var c;
  if (false) return showUnofficialCopyScreen();
  tX();
  const a = DR();
  qK();
  jD();
  N4(() => !!game && game.state !== "over");
  HB();
  AUTH.enabled = isCloud();
  AUTH.login = async (u, h) => {
    await YB(u, h);
    ff();
  };
  AUTH.register = JB;
  AUTH.checkRecovery = QB;
  AUTH.recover = async (u, h) => {
    await ZB(u, h);
    ff();
  };
  AUTH.current = () => {
    var u;
    return ((u = loggedAccount()) == null ? undefined : u.name) ?? null;
  };
  AUTH.logout = t2;
  AUTH.hasGuest = sT;
  Q7();
  if (!ec) {
    v4();
  }
  I4();
  UC((u) => {
    if (u.state === "maintenance") {
      T3();
    } else {
      if (u.state === "warn" || u.state === "info") {
        if (plaza != null) {
          plaza.notice(oh());
        }
      }
    }
  });
  A4((u) =>
    plaza == null
      ? undefined
      : plaza.notice(
          translate(
            u === 1
              ? "El mantenimiento empieza en 1 minuto: termina lo que estés haciendo."
              : "El mantenimiento empieza en {n} minutos.",
            { n: u },
          ),
        ),
  );
  b4({ quiet: () => !game && !plaza, playing: () => !!game });
  loader = ZK();
  if (!ec) {
    $d().then(maybeShowLogin);
  }
  const wikiBtnEl = document.getElementById("wiki-btn");
  wikiBtnEl.onclick = () => i3();
  bV();
  if (!ec) {
    G4();
  }
  a.then((u) => {
    if (u.length) {
      $d().then(() => u.forEach((h) => QC(h)));
    }
  });
  $d().then(() => Q4(loadCharacters()));
  await Es.init({
    resizeTo: window,
    backgroundAlpha: 0,
    antialias: false,
    resolution: UN(settings.resolution),
    autoDensity: true,
  });
  By((u) => {
    const h = UN(u.resolution);
    if (Es.renderer.resolution !== h) {
      Es.renderer.resize(window.innerWidth, window.innerHeight, h);
    }
  });
  document.getElementById("stage").appendChild(Es.canvas);
  const t = () => {
      if (
        Es.renderer.screen.width !== window.innerWidth ||
        Es.renderer.screen.height !== window.innerHeight
      ) {
        window.dispatchEvent(new Event("resize"));
      }
    },
    s = () => {
      t();
      setTimeout(t, 400);
    };
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      s();
    }
  });
  window.addEventListener("pageshow", s);
  if ((c = window.visualViewport) != null) {
    c.addEventListener("resize", s);
  }
  const el = document.querySelector("#loading .loading-text");
  await Ib;
  let now = Date.now();
  const i = window.setInterval(() => {
    if (!(Date.now() - now < AV)) {
      clearInterval(i);
      Rb().then((u) => {
        if (!u) {
          loader.fail(translate("No se pudo cargar el juego. Pulsa para reintentar."));
        }
      });
    }
  }, 5e3);
  try {
    await assets.load((u) => {
      now = Date.now();
      el.textContent = translate("Cargando assets de Ragnarok… {p}%", { p: Math.round(u * 100) });
      loader.progress(u);
    });
    clearInterval(i);
  } catch (err) {
    if ((clearInterval(i), await Rb())) return;
    el.textContent = translate("No se encontraron los assets. Ejecuta primero: npm run extract");
    loader.fail(translate("No se pudo cargar el juego. Pulsa para reintentar."));
    console.error(err);
    return;
  }
  hidePanel("loading");
  const r = z1_2.create(Es);
  if (
    (Es.ticker.add((u) => {
      const now2 = performance.now(),
        fpsLimit = plaza || game ? (settings.fpsCap ? settings.fpsLimit : 0) : M3() ? 10 : 30;
      if ((Es.ticker.maxFPS !== fpsLimit && (Es.ticker.maxFPS = fpsLimit), plaza))
        try {
          plaza.tick(u.deltaMS / 1e3);
          plaza.render();
        } catch (err) {
          pE("plaza", err);
        }
      if (!game) return r == null ? undefined : r.frame(u.deltaMS, performance.now() - now2, 0, null);
      if (rl.hidden) {
        rl.frames++;
      }
      try {
        if (Ko) {
          Ko.frame(u.deltaMS / 1e3);
        } else {
          if (!er && (coop || !game.world3d.loading)) {
            game.advance((u.deltaMS / 1e3) * (tr > 0 && game.endless ? lW(game) : qc));
          }
        }
        NV(game);
        if (coop != null) {
          coop.update(u.deltaMS / 1e3);
        }
        const now3 = performance.now();
        game.renderWorld();
        const now4 = performance.now();
        GR(u.deltaMS, now3 - now2, now4 - now3, game);
        if (hud != null) {
          hud.update();
        }
        if (r != null) {
          r.frame(u.deltaMS, now3 - now2 + (performance.now() - now4), now4 - now3, game);
        }
      } catch (err) {
        pE("partida", err);
      }
    }),
    sX(d1),
    pN(),
    window.addEventListener("keydown", (u) => {
      if (Y7()) {
        if (u.key === "Escape") {
          mh();
        }
        return;
      }
      const target = u.target;
      if (
        !(
          (target == null ? undefined : target.tagName) === "INPUT" &&
          target.type !== "checkbox" &&
          target.type !== "range"
        )
      ) {
        if (u.key === "Escape") return RV(u);
        if (!(u.ctrlKey || u.metaKey || u.altKey)) {
          if (
            u.key.toLowerCase() === "c" &&
            plaza &&
            pc &&
            !document.querySelector(".overlay:not(.hidden)")
          ) {
            A3(pc);
          }
          if (u.key.toLowerCase() === "x" && plaza && !document.querySelector(".overlay:not(.hidden)")) {
            document.getElementById("lobby-switch").click();
          }
          if (u.key.toLowerCase() === "m") {
            audio.toggleMute();
          }
        }
      }
    }),
    window.addEventListener("ro-pause", () => _c()),
    window.addEventListener("ro-lang", () => {
      if (pc) {
        enterLobby(pc);
      }
    }),
    document.addEventListener("visibilitychange", () => {
      if (
        document.hidden &&
        settings.autoPause &&
        (game == null ? undefined : game.state) === "playing" &&
        !coop &&
        !Ko
      ) {
        _c();
      }
    }),
    (document.getElementById("btn-resume").onclick = () => _c()),
    (document.getElementById("btn-pause-options").onclick = () => Df()),
    (document.getElementById("lobby-options").onclick = () => Df()),
    (document.getElementById("btn-endrun").onclick = () => {
      hidePanel("pause");
      onGameOver(false, true);
    }),
    (document.getElementById("btn-quit").onclick = () => {
      if ((hidePanel("pause"), game != null && game.endless && netSession && !game.player.dead))
        return yh || game.endless.floors ? onGameOver(false, true) : void QV();
      if (!Ts()) return onGameOver(false, true);
      const u = runChar.id;
      cl();
      enterLobby(u);
    }),
    window.addEventListener("pagehide", () => {
      ah("closed");
      Ts();
      if (game != null && game.endless && netSession && !game.player.dead && !yh) {
        netSession.suspendNow(Gg(game.endless), game.endless.resumeTick());
      }
    }),
    DV(),
    ec)
  )
    return void sW(ec);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      ah("hidden");
    } else {
      VR();
    }
    if (document.hidden) {
      Ts();
    }
  });
  if (new URLSearchParams(location.search).has("diag")) {
    a.then(() => tW());
  }
  IV();
  const l = qR();
  if (l) {
    window.addEventListener(
      "pointerdown",
      () => {
        audio.unlock();
        if (plaza) {
          audio.music("prontera");
        }
      },
      { once: true },
    );
    $d().then(() => requireAccount(() => void enterLobby(l)));
  }
  loader.ready(() => {
    audio.unlock();
    nX();
    $d().then(() => requireAccount(jc));
  });
  uV({
    onCreateAccount: () => {
      Yc();
      audio.music(Qi);
      loader.welcome("register");
    },
    onExit: () => {
      Yc();
      const u = !!loggedAccount();
      audio.music(Qi);
      t2().then(() => loader.welcome(u ? "login" : "guest"));
    },
  });
}
function jV() {
  if ((game == null ? undefined : game.state) === "playing") {
    _c();
  }
  if (!(game && game.state !== "paused")) {
    Df();
  }
}
const PV = 12e4;
function qV() {
  leaveLobby();
  Yc();
  audio.music(Qi);
  loader.welcome();
  npcDialog(
    translate("Sin conexión"),
    `<p>${translate("No hay conexión con el servidor. Lo que te ha tocado en la partida entrará en tu cuenta cuando vuelvas a entrar.")}</p>`,
    [{ label: translate("Aceptar"), primary: true }],
  );
  const npcDialogEl = document.getElementById("npc-dialog");
  npcDialogEl.classList.add("over-splash");
  od().then(() => npcDialogEl.classList.remove("over-splash"));
}
function T3() {
  if (game) return;
  const a = !!plaza || !document.getElementById("charselect").classList.contains("hidden");
  leaveLobby();
  Yc();
  audio.music(Qi);
  loader.welcome();
  if (a) {
    npcDialog(translate("Mantenimiento"), `<p>${oh()}</p>`, [{ label: translate("Aceptar"), primary: true }]);
  }
}
function maybeShowLogin() {
  if (isDevMode() || loggedAccount() || !AUTH.enabled) return;
  const a = sT();
  npcDialog(
    translate("Ahora hace falta una cuenta"),
    `<p>${a ? translate("Ya no se puede jugar como invitado. Crea tu cuenta, gratis y sin email, y todo el progreso de tu cuenta de invitado se traspasará a la nueva cuenta: personajes, equipo, cartas y Puntos Kafra.") : translate("Para jugar a Rune Survivors hace falta una cuenta. Es gratis y no pide email.")}</p>`,
    a
      ? [{ label: translate("Crear mi cuenta"), primary: true, run: () => loader.welcome("register") }]
      : [
          { label: translate("Ya tengo cuenta"), run: () => loader.welcome("login") },
          { label: translate("Crear cuenta"), primary: true, run: () => loader.welcome("register") },
        ],
  );
  const npcDialogEl = document.getElementById("npc-dialog");
  npcDialogEl.classList.add("over-splash");
  od().then(() => npcDialogEl.classList.remove("over-splash"));
}
function requireAccount(a) {
  if (isDevMode() || !session) return a();
  if (!loggedAccount()) return void loader.welcome();
  if (isOnlineAccount()) return void hE(a);
  let e = false;
  const t = () => {
    if (!e) {
      if (isOnlineAccount()) {
        hidePanel("npc-dialog");
        return void hE(a);
      }
      H4().finally(() => window.setTimeout(t, Ii(5e3)));
    }
  };
  npcDialog(
    translate("Conectando con el servidor…"),
    `<p>${translate("Para jugar hace falta conexión con el servidor. Lo seguimos intentando.")}</p>`,
    [
      {
        label: translate("Cancelar"),
        run: () => {
          e = true;
          loader.welcome();
        },
      },
    ],
  );
  t();
}
async function hE(a) {
  let e = false,
    t = false,
    s = false,
    n = false,
    o = 0;
  const i = (m) => m.toLocaleString(ZY()),
    r = (m) => {
      S3 = m;
      Fg();
    };
  let l = 0;
  const c = (m) => {
      l = window.setTimeout(() => {
        l = 0;
        h();
      }, m);
    },
    u = () => {
      if (e) return document.removeEventListener("visibilitychange", u);
      if (!(document.hidden || !l)) {
        clearTimeout(l);
        l = 0;
        h();
      }
    };
  document.addEventListener("visibilitychange", u);
  const h = async () => {
    const m = await KB(s);
    if (e) return;
    if ((clearInterval(o), "ok" in m)) {
      e = true;
      r(false);
      if (t) {
        hidePanel("npc-dialog");
      }
      return a();
    }
    t = true;
    r(true);
    const f = [
      {
        label: translate("Cancelar"),
        run: () => {
          e = true;
          clearInterval(o);
          r(false);
          loader.welcome();
        },
      },
    ];
    if ("offline" in m) {
      if (!n) {
        npcDialog(
          translate("Conectando con el servidor…"),
          `<p>${translate("Para jugar hace falta conexión con el servidor. Lo seguimos intentando.")}</p>`,
          f,
        );
      }
      n = true;
      c(Ii(5e3));
      return;
    }
    if (((n = false), (s = true), "ip" in m)) {
      const g = Date.now() + (m.ip === "wait" ? m.secs * 1e3 : 6e4),
        y = () => {
          const b = Math.max(0, Math.ceil((g - Date.now()) / 1e3));
          return `${Math.floor(b / 60)}:${String(b % 60).padStart(2, "0")}`;
        };
      npcDialog(
        translate("Otra cuenta de tu red"),
        m.ip === "wait"
          ? `<p>${translate("Otra cuenta de tu misma red (la misma conexión a internet) ha entrado hace poco. Para evitar granjas de cuentas, entre una cuenta y la siguiente tienen que pasar {m} minutos.", { m: m.wait ?? 10 })}</p><p><b>${translate("Podrás entrar dentro de {t}", { t: `<span id="ip-left">${y()}</span>` })}</b></p><p>${translate("Entrarás solo al acabar la espera.")}</p>`
          : `<p>${translate("Desde tu misma red (la misma conexión a internet) ya hay {n} cuentas jugando, el máximo a la vez.", { n: m.n ?? 3 })}</p><p><b>${translate("Entrarás solo cuando una de ellas lleve {m} minutos fuera del juego.", { m: m.keep ?? 5 })}</b></p>`,
        f,
      );
      const npcDialogEl = document.getElementById("npc-dialog");
      npcDialogEl.classList.add("over-splash");
      od().then(() => npcDialogEl.classList.remove("over-splash"));
      if (m.ip === "wait") {
        o = window.setInterval(() => {
          const ipLeftEl = document.getElementById("ip-left");
          if (ipLeftEl) {
            ipLeftEl.textContent = y();
          }
        }, 1e3);
      }
      c(Math.max(0, g - Date.now()) + Ii(2e3));
      return;
    }
    npcDialog(
      translate("Servidor lleno"),
      `<p>${translate("Ahora mismo hay {max} jugadores, el máximo para que el juego vaya bien. Estás en la cola: entrarás solo en cuanto haya sitio.", { max: i(m.max) })}</p><p><b>${translate("Puesto {n} de {total}", { n: i(m.queue), total: i(m.total) })}</b></p>`,
      [
        {
          label: translate("Cancelar"),
          run: () => {
            e = true;
            r(false);
            loader.welcome();
          },
        },
      ],
    );
    c(Ii(m.retry * 1e3));
  };
  await h();
}
function jc() {
  if (!Mg()) {
    $3 = true;
    window.setTimeout(E3, 300);
    loader.menu();
    audio.music("prontera");
    jA((a) => {
      audio.unlock();
      enterLobby(a.id);
    });
  }
}
const Qi = "endless";
function IV() {
  audio.music(Qi);
  const a = () => {
    window.removeEventListener("pointerdown", a);
    window.removeEventListener("keydown", a);
    audio.unlock();
    if (!game && !document.getElementById("splash").classList.contains("menu")) {
      audio.music(Qi);
    }
  };
  window.addEventListener("pointerdown", a);
  window.addEventListener("keydown", a);
}
const K0 = new Set();
function pE(a, e) {
  const t = `${a}: ${(e == null ? undefined : e.message) ?? e}`;
  if (!(K0.has(t) || K0.size > 20)) {
    K0.add(t);
    console.error("[frame]", a, e);
    Jo(`error en el frame (${t.slice(0, 120)})`);
  }
}
function gi(a) {
  return !document.getElementById(a).classList.contains("hidden");
}
function RV(a) {
  if (gi("npc-dialog")) {
    a.stopImmediatePropagation();
    return hidePanel("npc-dialog");
  }
  if (gi("shop") || gi("charcreate")) return;
  if (gi("stages")) return hidePanel("stages");
  if (gi("friends")) return hidePanel("friends");
  if (gi("cp-sock")) return hidePanel("cp-sock");
  if (gi("charpanel")) return document.getElementById("cp-back").click();
  if (game && hud != null && hud.runStats.isOpen) return hud.runStats.close();
  if (game) return _c();
  if (![...document.querySelectorAll(".overlay:not(.hidden)")].filter((t) => t.id !== "charselect").length) {
    jV();
  }
}
function A3(a) {
  LG(a, { onBack: () => void tc(a), backLabel: translate("Volver a Prontera") });
}
async function enterLobby(a) {
  if (Db()) return T3();
  if (game) {
    cl();
  }
  const character = getCharacter(a);
  if (!character) return jc();
  const el = document.querySelector("#loading .loading-text");
  if (((el.textContent = translate("Entrando en Prontera…")), showPanel("loading"), !plaza && (await PR(a))))
    return;
  if (!plaza && !game) {
    assets.releaseScene([Hf]);
  }
  const s = Zn(character),
    [n, o] = await Promise.all([
      assets.loadMap(Hf),
      nJ(Cn(character), character.look, Qs(character)),
      assets.loadSheets(s ? [Wo(oo(s))] : []),
    ]);
  loader.hide();
  leaveLobby();
  const i = (plaza = new mU(n, Oc(character), o, character.name, Es));
  plaza.setPet(Zn(character) && oo(Zn(character)));
  const r = plaza.world3d.whenReady();
  if (
    (r.then(() => plaza === i && hidePanel("loading")),
    character.dev || r.then(() => plaza === i && i.goOnline(character.name, Yf(character), WA(character))),
    character.dev ||
      (Dv = window.setInterval(() => {
        if (plaza !== i || XB() < CV) return;
        leaveLobby();
        WB();
        Yc();
        audio.music(Qi);
        loader.welcome();
        npcDialog(
          translate("Ausente"),
          `<p>${translate("Has estado 5 minutos sin moverte y has salido del juego. Pulsa Jugar para volver; si el servidor está lleno, entrarás por la cola.")}</p>`,
          [{ label: translate("Aceptar"), primary: true }],
        );
        const npcDialogEl = document.getElementById("npc-dialog");
        npcDialogEl.classList.add("over-splash");
        od().then(() => npcDialogEl.classList.remove("over-splash"));
      }, TV)),
    (Fv = false),
    (plaza.ipLimitHook = (l) => {
      if (plaza !== i) return;
      leaveLobby();
      Yc();
      audio.music(Qi);
      loader.welcome();
      const c = l.startsWith("wait:");
      if (l === "max" || c) {
        npcDialog(
          translate("Otra cuenta de tu red"),
          c
            ? `<p>${translate("Otra cuenta de tu misma red (la misma conexión a internet) ha entrado hace poco. Para evitar granjas de cuentas, entre una cuenta y la siguiente tienen que pasar {m} minutos.", { m: 10 })}</p>`
            : `<p>${translate("Desde tu misma red (la misma conexión a internet) ya hay {n} cuentas jugando, el máximo a la vez.", { n: 3 })}</p><p><b>${translate("Entrarás solo cuando una de ellas lleve {m} minutos fuera del juego.", { m: 5 })}</b></p>`,
          [{ label: translate("Aceptar"), primary: true }],
        );
      }
      requireAccount(jc);
    }),
    (plaza.partyHooks = {
      describe: (l) => GV(a, l),
      start: (l) => UV(a, l),
      blocked: (l) => L3(a, l),
      view: (l) => KV(a, l),
    }),
    (pc = a),
    document.body.classList.add("in-lobby"),
    xV(character),
    plaza.addNpc(
      "vendor",
      "npc_vendor",
      translate("Vendedor de minerales"),
      translate("Hablar con el vendedor"),
      475,
      584,
      3,
      () => KU(() => {}, a),
    ),
    plaza.addNpc("armory", "npc_weapons", translate(YA), translate("Hablar con el armero"), 362, 720, 3, () =>
      openArmory(a),
    ),
    plaza.addNpc(
      "smith",
      "npc_smith",
      translate("Herrero Hollgrehenn"),
      translate("Hablar con el herrero"),
      652,
      408,
      3,
      () => WU(a, () => void tc(a)),
    ),
    plaza.addNpc(
      "jeweler",
      "npc_jeweler",
      translate(XU),
      translate("Hablar con el joyero"),
      560,
      496,
      3,
      () => openJeweler(a, () => void tc(a)),
    ),
    plaza.addNpc(
      "captain",
      "npc_knight",
      translate("Capitán de expediciones"),
      translate("Hablar con el capitán"),
      141,
      378,
      0,
      () => OV(a),
    ),
    plaza.setNpcAlert("captain", $G(character)),
    plaza.addNpc(
      "chronicle",
      "npc_minister",
      translate("Cronista de hazañas"),
      translate("Hablar con el cronista"),
      -153,
      384,
      6,
      () => RG(() => (plaza == null ? undefined : plaza.setNpcAlert("chronicle", false))),
    ),
    plaza.setNpcAlert("chronicle", AI().length > 0),
    plaza.addNpc(
      "petkeeper",
      "npc_petkeeper",
      translate("Cuidadora de pets"),
      translate("Hablar con la cuidadora"),
      -250,
      352,
      6,
      () => f9(() => void tc(a)),
    ),
    plaza.addNpc(
      "festival",
      "npc_lantern_girl",
      translate("Anfitriona del Festival"),
      translate("Hablar con la anfitriona"),
      377,
      135,
      0,
      () =>
        openFestival(
          character.dev
            ? null
            : {
                info: gachaInfo,
                roll: (l, c) => gachaRoll(l, a, c),
                craft: gachaCraftIncense,
                lit: isIncenseLit,
                light: setIncenseLit,
              },
          () => FV(a),
        ),
    ),
    character.dev ||
      plaza.addNpc(
        "presets",
        "npc_kafra",
        translate("Kafra de presets"),
        translate("Hablar con la Kafra"),
        -362,
        720,
        5,
        () => openPresets(a, () => void tc(a)),
      ),
    plaza.addNpc(
      "stylist",
      "npc_stylist",
      translate("Estilista"),
      translate("Hablar con el estilista"),
      -475,
      584,
      5,
      () => b9(a, () => void tc(a)),
    ),
    plaza.addNpc(
      "librarian",
      "npc_librarian",
      translate("Bibliotecario"),
      translate("Hablar con el bibliotecario"),
      -211,
      910,
      0,
      () => i3(),
    ),
    !character.dev)
  ) {
    const l = plaza;
    plaza.addNpc(
      "postman",
      "npc_postman",
      translate("Cartero"),
      translate("Mirar el correo"),
      211,
      910,
      0,
      () => C9((c) => (plaza == null ? undefined : plaza.setNpcAlert("postman", c))),
    );
    plaza.mailHook = () => (plaza == null ? undefined : plaza.setNpcAlert("postman", true));
    M9().then((c) => {
      if (plaza === l) {
        l.setNpcAlert("postman", c);
      }
    });
  }
  plaza.addNpc(
    "tower",
    "npc_tower",
    translate("Guardián de la Torre"),
    translate("Hablar con el guardián"),
    -652,
    408,
    7,
    () =>
      openEndlessTowerNpc(a, (l, c) => {
        const character2 = getCharacter(a);
        if (character2) {
          leaveLobby();
          startRunSafe(
            character2,
            undefined,
            { ...DEFAULT_TUNE },
            "endless",
            null,
            1,
            null,
            l ?? null,
            c ?? null,
          );
        }
      }),
  );
  // NPC de evento (Ms008): so aparece quando EVENTO_MS008 = true (ligar no Natal)
  if (EVENTO_MS008) {
    const l = plaza;
    nJ(eV, aV, sV)
      .then((c) => {
        if (plaza === l) {
          l.addAvatarNpc(
            "event",
            jobInfo(tV),
            c,
            aE,
            translate("Hablar con {name}", { name: aE }),
            -6,
            470,
            0,
            () => openMs008Arena(a),
          );
        }
      })
      .catch(() => {});
  }
  document.getElementById("lobby-char").onclick = () => A3(a);
  if (Ah(a)) {
    j3(character, null);
  }
  document.getElementById("lobby-switch").onclick = () => {
    leaveLobby();
    jc();
  };
}
async function tc(a) {
  const character = getCharacter(a);
  if (!(!character || !plaza)) {
    plaza.setAvatar(await nJ(Cn(character), character.look, Qs(character)), Yf(character), WA(character));
    plaza.setPet(Zn(character) && oo(Zn(character)));
  }
}
function Yf(a) {
  return {
    job: a.job,
    ...(a.promotion ? { promotion: a.promotion } : {}),
    ...(cC(a) ? { peco: true } : {}),
    gender: a.look.gender,
    hair: a.look.hair,
    hairColor: a.look.hairColor,
    cloth: a.look.cloth,
    equip: Qs(a),
    ...(Zn(a) ? { pet: oo(Zn(a)) } : {}),
  };
}
function leaveLobby() {
  if (plaza) {
    hidePanel("npc-dialog");
    hidePanel("shop");
    hidePanel("chronicle");
    hidePanel("petkeeper");
    hidePanel("presets");
    hidePanel("festival");
    hidePanel("mailbox");
    t3();
    o3();
  }
  clearInterval(Dv);
  Dv = 0;
  if (plaza != null) {
    plaza.destroy();
  }
  plaza = null;
  pc = null;
  w3();
  document.body.classList.remove("in-lobby");
}
const BV = 3e3;
const mE = "ro-survivors.gl-reload";
function DV() {
  const set = new Set();
  let e = 0;
  const t = () => {
    clearTimeout(e);
    if (set.size) {
      if (!document.hidden) {
        e = window.setTimeout(() => {
          for (const n of set) {
            if (!n.isConnected) {
              set.delete(n);
            }
          }
          if (!set.size) return;
          let s = 0;
          try {
            s = Number(sessionStorage.getItem(mE)) || 0;
            sessionStorage.setItem(mE, String(Date.now()));
          } catch {}
          if (Date.now() - s < 3e4) {
            if (hud != null) {
              hud.toast(translate("Se han perdido los gráficos. Recarga la página para recuperarlos."));
            }
            return;
          }
          Ts();
          ah("webgl");
          location.reload();
        }, BV);
      }
    }
  };
  document.addEventListener(
    "webglcontextlost",
    (s) => {
      var n;
      Jo(
        `WebGL perdido (${(n = s.target.classList) != null && n.contains("world3d") ? "mundo 3D" : "capa 2D"})`,
      );
      set.add(s.target);
      t();
    },
    true,
  );
  document.addEventListener(
    "webglcontextrestored",
    (s) => {
      Jo("WebGL recuperado");
      set.delete(s.target);
      t();
    },
    true,
  );
  document.addEventListener("visibilitychange", t);
}
const V0 = 10;
let om = null;
let W0 = 0;
let fE = 0;
function NV(a) {
  if (coop && runChar && !Js && a.state !== "over") {
    const now = performance.now();
    if (now >= fE) {
      fE = now + V0 * 1e3;
      k3(runChar.id);
    }
  }
  if ((om == null ? undefined : om.deref()) !== a) {
    om = new WeakRef(a);
    W0 = a.time + V0;
  }
  if (!(a.state !== "playing" || a.time < W0)) {
    W0 = a.time + V0;
    Ts();
  }
}
function Ts() {
  if (coop && game && runChar && !Js && game.state !== "over") {
    if (game.player.dead) {
      k3(runChar.id);
    } else {
      $V(runChar.id, { ...game.snapshot(), ...Jx() });
    }
  }
  return coop ||
    !game ||
    !runChar ||
    runChar.id === "dev" ||
    Js ||
    game.state === "over" ||
    game.player.dead ||
    game.story ||
    game.endless
    ? false
    : (kI(runChar.id, { ...game.snapshot(), ...Jx() }), true);
}
function OV(a) {
  const character = getCharacter(a);
  if (character) {
    EG(
      character,
      (t) => {
        var n;
        const character2 = getCharacter(a);
        if (character2) {
          if (plaza != null && plaza.inParty() && (n = STAGE_SCRIPTS[t]) != null && n.story)
            return npcDialog(
              translate("Grupo"),
              translate("Las historias se juegan en solitario: sal del grupo para jugarla."),
              [{ label: translate("Vale"), primary: true }],
            );
          if (plaza != null && plaza.inParty()) return U1(character2, t);
          K1(character2, t);
        }
      },
      { canSkip: (t) => P3(a, t), onSkip: (t) => void aW(a, t) },
    );
    if (plaza != null) {
      plaza.setNpcAlert("captain", false);
    }
  }
}
function FV(a) {
  const character = getCharacter(a);
  if (character) {
    if (plaza != null && plaza.inParty()) return U1(character, "louyang");
    K1(character, "louyang");
  }
}
const EVENTO_MS008 = false;
function openMs008Arena(a) {
  var c;
  const len = STAGE_SCRIPTS[MVP_ARENA].bosses.length,
    t = ((c = STAGE_SCRIPTS[MVP_ARENA].arena) == null ? undefined : c.chestCost) ?? 1,
    n = `<div class="arena-info">${`<img class="arena-card" src="${YY(4147)}" alt="">`}<div><p>${translate("Ms008 te reta a vencer a todos los jefes de Midgard a la vez.")}</p><ul>
    <li>${translate("45 segundos de porings, con porings élite que sueltan cofres de {n} z.", { n: t })}</li>
    <li>${translate("Al minuto salen a la vez todos los MVP y jefes ({n}), repartidos por el mapa, y vienen a por ti.", { n: len })}</li>
    <li>${translate("Sin límite de tiempo, sin dificultad y a velocidad normal. Se puede jugar en grupo.")}</li>
    <li>${translate("Sin botín ni EXP de personaje.")}</li>
    <li><b>${translate("Premio")}:</b> ${translate("si caen todos los jefes, una Baphomet Card [Premio] por el Cartero a cada jugador (una por cuenta).")}</li>
  </ul></div></div>`;
  let o = Nr().bank === 1 ? 1 : 0;
  const i = !!(plaza != null && plaza.inParty()),
    r = () =>
      o
        ? i
          ? translate(
              "Los niveles y los cofres se guardan y el líder los abre para todo el grupo con el botón Subidas.",
            )
          : isTouchDevice
            ? translate(
                "Los niveles y los cofres se guardan y los eliges todos de una vez con el botón Subidas.",
              )
            : translate(
                "Los niveles y los cofres se guardan y los eliges todos de una vez con el botón Subidas (B).",
              )
        : translate("La partida se para en cada nivel y cada cofre, como siempre."),
    l = `<div class="diff"><div class="diff-bank"><span>${translate("Subidas")}</span><div class="seg">${[0, 1].map((u) => `<button type="button" class="ro-btn small${o === u ? " active" : ""}" data-bank="${u}">${u ? translate("Acumular") : translate("Al momento")}</button>`).join("")}</div></div><small class="diff-note" data-out="bank">${r()}</small></div>`;
  npcDialog(translate("Desafío de Ms008"), n + l, [
    { label: translate("Cerrar") },
    {
      label: translate("Entrar"),
      primary: true,
      run: () => {
        OT({ ...Nr(), bank: o });
        HV(a);
      },
    },
  ]);
  for (const u of document.querySelectorAll("#npc-text [data-bank]"))
    u.onclick = () => {
      o = u.dataset.bank === "1" ? 1 : 0;
      for (const h of document.querySelectorAll("#npc-text [data-bank]"))
        h.classList.toggle("active", h === u);
      document.querySelector('#npc-text [data-out="bank"]').textContent = r();
    };
}
function HV(a) {
  const character = getCharacter(a);
  if (character) {
    if (plaza != null && plaza.inParty()) return U1(character, MVP_ARENA);
    K1(character, MVP_ARENA);
  }
}
const zg = (a) => STAGES.find((e) => e.id === a || e.story === a);
function U1(a, e) {
  if (!(plaza != null && plaza.isPartyLeader()))
    return npcDialog(translate("Grupo"), translate("En grupo, el stage lo elige el líder."), [
      { label: translate("Vale"), primary: true },
    ]);
  const t = zg(e),
    s = plaza.partyMembers().flatMap((n) => {
      const o = [];
      if (t && n.gs < t.gsMin) {
        o.push(translate("gearscore {gs} de {min}", { gs: n.gs, min: t.gsMin }));
      }
      if (t != null && t.jobLvMin && n.jobLevel < t.jobLvMin) {
        o.push(translate("Job Lv {lv} de {min}", { lv: n.jobLevel, min: t.jobLvMin }));
      }
      return o.length ? [`<li><b>${n.name.replace(/[&<>"]/g, "")}</b>: ${o.join(", ")}</li>`] : [];
    });
  if (s.length)
    return npcDialog(
      translate("Grupo"),
      `${translate("No todo el grupo puede entrar en este stage:")}<ul class="party-short">${s.join("")}</ul>`,
      [{ label: translate("Vale"), primary: true }],
    );
  Hg(a, e, (n) => (plaza == null ? undefined : plaza.proposeTrip({ stage: e, diff: { ...n } })));
}
function GV(a, e) {
  var p;
  const t = zg(e.stage),
    s = (t == null ? undefined : t.story) === e.stage ? ` (${translate("historia")})` : "",
    n = Sn(e.diff),
    o =
      !((p = STAGE_SCRIPTS[e.stage]) != null && p.season) && Dr(n) > 1.001
        ? ` · ${translate("Botín")} ×${formatDecimal(Dr(n), 2)}`
        : "",
    i =
      (n.pick ?? 1) > 1.001
        ? ` · ${translate("{n} s para elegir carta", { n: Math.round(cc * n.pick) })}`
        : "",
    r = n.bank === 1 ? ` · ${translate("Subidas acumuladas")}` : "",
    l = n.easy === 1 ? ` · ${translate("Modo fácil")}` : "",
    c = t && xn(t.id) >= Oi ? Br.filter((b) => n[b.key] === 1) : [],
    u = c.length
      ? `<br><small>${translate("Checks: {list} (Gearscore {need})", { list: c.map((b) => b.name).join(", "), need: Eu(t.gsMin, c.length) })}</small>`
      : "",
    h = Ah(a)
      ? `<br><small>${translate("Tienes una partida a medias: al salir se cobra lo que llevabas y se descarta.")}</small>`
      : "",
    character = getCharacter(a),
    g =
      !!character &&
      !!(t != null && t.storyOnly) &&
      (!!character.promotion || (character.stagesCleared ?? []).includes(t.id))
        ? `<br><small>${translate("Ya has superado esta historia: vas como ayuda (cobras la partida, pero no la recompensa del final).")}</small>`
        : "",
    y = S9(e.stage, loggedAccount() ? { info: gachaInfo, lit: isIncenseLit, light: setIncenseLit } : null);
  return `<b>${(t == null ? undefined : t.name) ?? Th(e.stage)}${s}</b>${l}${o}${i}${r}${u}${h}${g}${y}`;
}
function L3(a, e) {
  var l;
  const character = getCharacter(a),
    s = zg(e.stage);
  if (!character || !s) return null;
  const n = Ym(character, STAGES.indexOf(s)),
    o = [];
  if (!n.mvpOk && n.needMvp) {
    o.push(
      translate("vencer a {mvp}", {
        mvp: ((l = MONSTERS[n.needMvp.mvp.id]) == null ? undefined : l.name) ?? n.needMvp.mvp.id,
      }),
    );
  }
  const i = xn(s.id) >= Oi ? Eu(s.gsMin, Cu(e.diff)) : s.gsMin,
    r = hl(character);
  if (!n.gsOk || r < i) {
    o.push(translate("gearscore {gs} de {min}", { gs: Math.floor(r), min: i }));
  }
  if (!n.jobOk) {
    o.push(translate("Job Lv {lv} de {min}", { lv: character.jobLevel, min: s.jobLvMin ?? 0 }));
  }
  if (e.stage === s.id && s.story && !n.storyOk) {
    o.push(translate("superar antes su historia"));
  }
  return o.length ? o.join(", ") : null;
}
function UV(a, e) {
  const t = L3(a, e);
  if (t) {
    npcDialog(translate("Grupo"), `${translate("No puedes ir a ese stage con el grupo:")} ${t}`, [
      { label: translate("Vale"), primary: true },
    ]);
    return;
  }
  hidePanel("stages");
  hidePanel("npc-dialog");
  const s = Ah(a);
  if (s) {
    const character2 = getCharacter(a);
    if (character2) {
      V1(character2, s);
    } else {
      td(a);
    }
  }
  const character = getCharacter(a);
  if (!character) return;
  const o = ((plaza == null ? undefined : plaza.partyMembers()) ?? []).map((i) => ({
    mid: i.mid,
    name: i.name,
  }));
  Xf = e.gk ?? null;
  MV(a, e);
  leaveLobby();
  startRunSafe(character, undefined, Sn(e.diff), e.stage, o);
}
let Fv = false;
function KV(a, e) {
  if (Fv || !e) return;
  const t = x3(a);
  if (!t) return;
  const member = e.members.find((member2) => member2.mid === e.me);
  if (!(!member || member.inRun)) {
    if (!e.members.some((member2) => member2.mid !== e.me && member2.inRun)) return Wf();
    Fv = true;
    npcDialog(
      translate("Partida del grupo"),
      translate("Tu grupo sigue jugando en <b>{stage}</b>. ¿Vuelves a la partida?", {
        stage: Th(t.trip.stage),
      }),
      [
        { label: translate("Quedarme en la plaza"), run: () => Wf() },
        { label: translate("Volver a la partida"), primary: true, run: () => VV(a, t) },
      ],
    );
  }
}
function VV(a, e) {
  const character = getCharacter(a);
  if (!character) return Wf();
  if (!x3(a))
    return void npcDialog(
      translate("Partida del grupo"),
      translate("Ha pasado demasiado tiempo: ya no puedes volver a esa partida."),
      [{ label: translate("Vale"), primary: true }],
    );
  hidePanel("stages");
  hidePanel("npc-dialog");
  const snap = e.snap;
  if (snap != null && snap.rk) {
    t1(snap.rk, snap.run, e.trip.stage);
  }
  Xf = e.trip.gk ?? null;
  leaveLobby();
  startRunSafe(
    character,
    snap,
    Sn((snap == null ? undefined : snap.difficulty) ?? e.trip.diff),
    e.trip.stage,
    [],
  );
}
function K1(a, e) {
  if (Ah(a.id)) return j3(a, e);
  Hg(a, e);
}
function Hg(a, e, t) {
  var q, j, N, D, R;
  if (((q = STAGE_SCRIPTS[e]) != null && q.story) || ((j = STAGE_SCRIPTS[e]) != null && j.arena)) {
    const B =
      (N = STAGE_SCRIPTS[e]) != null && N.arena
        ? { ...DEFAULT_TUNE, bank: Nr().bank === 1 ? 1 : 0 }
        : { ...DEFAULT_TUNE };
    if (t) return t(B);
    const character2 = getCharacter(a.id);
    if (!character2) return;
    leaveLobby();
    startRunSafe(character2, undefined, B, e);
    return;
  }
  const s = !t,
    n = !!((D = STAGE_SCRIPTS[e]) != null && D.season),
    o = n ? BT(Sn(Nr(), s)) : Sn(Nr(), s),
    i = (B) => `${Math.round(B * 100)}%`,
    r = n
      ? ""
      : Fi.map(
          (B) =>
            `<label class="diff-row"><span>${B.name}</span><input type="range" data-key="${B.key}" min="${B.min}" max="${RT(B, s)}" step="0.05" value="${o[B.key]}"><b data-out="${B.key}">${i(o[B.key])}</b></label>`,
        ).join("");
  if (t) {
    o.pick = Sn({ ...o, pick: o.pick ?? $c.min }).pick;
  }
  const l = () => Math.round(cc * (o.pick ?? 1)),
    c = t
      ? `<label class="diff-row"><span>${translate("Tiempo para elegir carta")}</span><input type="range" data-pick min="${cc * $c.min}" max="${cc * $c.max}" step="1" value="${l()}"><b data-out="pick">${l()} s</b></label>`
      : "";
  o.bank = o.bank === 1 ? 1 : 0;
  const u = () =>
      o.bank
        ? t
          ? translate(
              "Los niveles y los cofres se guardan y el líder los abre para todo el grupo con el botón Subidas.",
            )
          : isTouchDevice
            ? translate(
                "Los niveles y los cofres se guardan y los eliges todos de una vez con el botón Subidas.",
              )
            : translate(
                "Los niveles y los cofres se guardan y los eliges todos de una vez con el botón Subidas (B).",
              )
        : translate("La partida se para en cada nivel y cada cofre, como siempre."),
    h = `<div class="diff-bank"><span>${translate("Subidas")}</span><div class="seg">${[0, 1].map((B) => `<button type="button" class="ro-btn small${o.bank === B ? " active" : ""}" data-bank="${B}">${B ? translate("Acumular") : translate("Al momento")}</button>`).join("")}</div></div><small class="diff-note" data-out="bank">${u()}</small>`;
  o.easy = o.easy === 1 ? 1 : 0;
  const f = hh.includes(Number(o.pace)) ? Number(o.pace) : 1;
  o.pace = !t ? f : 1;
  const g =
      t
        ? ""
        : `<div class="diff-bank"><span>${translate("Velocidad")}</span><div class="seg">${hh.map((B) => `<button type="button" class="ro-btn small${o.pace === B ? " active" : ""}" data-speed="${B}">x${B}</button>`).join("")}</div></div>`,
    y = `<div class="diff-bank"><span>${translate("Modo")}</span><div class="seg">${[0, 1].map((B) => `<button type="button" class="ro-btn small${o.easy === B ? " active" : ""}" data-easy="${B}">${B ? translate("Fácil") : translate("Normal")}</button>`).join("")}</div></div><small class="diff-note" data-out="easy"${o.easy ? "" : " hidden"}>${translate("Botín reducido.")}</small>${g}`,
    p = !n && xn(e) >= Oi;
  for (const B of Br) o[B.key] = p && o.easy !== 1 && o[B.key] === 1 ? 1 : 0;
  const b = ((R = zg(e)) == null ? undefined : R.gsMin) ?? 0,
    character = getCharacter(a.id);
  let x = character ? hl(character) : 0,
    k = "";
  if (t)
    for (const B of (plaza == null ? undefined : plaza.partyMembers()) ?? []) {
      if (B.gs < x) {
        x = B.gs;
        k = B.name;
      }
    }
  if (p) {
    let B = 0;
    for (const U of Br) {
      if (o[U.key] === 1) {
        if (Eu(b, B + 1) <= x) {
          B++;
        } else {
          o[U.key] = 0;
        }
      }
    }
  }
  const M = () => {
      const B = Eu(b, Cu(o)),
        U = `<b class="${x >= B ? "gs-ok" : "gs-bad"}">${Math.floor(x)}</b>`,
        z = `<b class="gs-need">${B}</b>`;
      return k
        ? translate("Gearscore más bajo del grupo: {gs} ({name}) · Necesario: {need}", {
            gs: U,
            name: k.replace(/[&<>"]/g, ""),
            need: z,
          })
        : translate("Tu Gearscore: {gs} · Necesario: {need}", { gs: U, need: z });
    },
    E = () => {
      const B = Cu(o);
      if (!B) return translate("Cada check hace más probable el equipo legendario.");
      const U = translate("Legendario ×{n}", { n: formatDecimal(1 + ww * B, 2) });
      return B === Br.length ? `${U} · ${translate("Puede caer equipo Relic.")}` : U;
    },
    $ = p
      ? `<div class="diff-t3"${o.easy === 1 ? " hidden" : ""}>${Br.map((B) => `<label class="diff-check"><input type="checkbox" data-t3="${B.key}"${o[B.key] === 1 ? " checked" : ""}><span><b>${B.name}</b><small>${B.desc}</small><small class="diff-need" data-need="${B.key}" hidden></small></span></label>`).join("")}<small class="diff-note" data-out="t3">${E()}</small><small class="diff-note diff-gs" data-out="gs">${M()}</small></div>`
      : "",
    C = n
      ? ""
      : `${$}<div class="diff-reward">${translate("Botín")} <b data-out="drop">×${formatDecimal(Dr(o), 2)}</b></div>`;
  // horda infinita: so solo e fora de temporada (historia e arena nem abrem esta tela)
  const hordaOk = !t && !n && !((D = STAGE_SCRIPTS[e]) != null && D.throne);
  o.horde = hordaOk && o.horde === 1 ? 1 : 0;
  const hordaNota = () =>
      translate(
        o.horde
          ? "La fase no termina: las oleadas siguen y los jefes vuelven más fuertes en cada ronda. Acaba cuando caes o con el botón de acabar partida (después de la primera ronda cuenta como victoria)."
          : "La fase termina con el MVP, como siempre.",
      ),
    hordaHtml = hordaOk
      ? `<div class="diff-bank"><span>${translate("Horda infinita")}</span><div class="seg">${[0, 1].map((B) => `<button type="button" class="ro-btn small${o.horde === B ? " active" : ""}" data-horde="${B}">${B ? translate("Sí") : translate("No")}</button>`).join("")}</div></div><small class="diff-note" data-out="horde">${hordaNota()}</small>`
      : "";
  npcDialog(
    translate(n ? "Subidas" : "Dificultad"),
    `<div class="diff">${y}<div class="diff-sliders">${r}</div>${c}${h}${hordaHtml}${C}</div>`,
    [
      { label: translate("Cancelar") },
      {
        label: translate(t ? "Proponer al grupo" : "Ir al campo"),
        primary: true,
        run: () => {
          if (
            (OT(
              n
                ? {
                    ...Nr(),
                    bank: o.bank,
                    easy: o.easy,
                    pace: o.pace,
                    ...(o.pick !== undefined ? { pick: o.pick } : {}),
                  }
                : o,
            ),
            t)
          )
            return t(o);
          const character2 = getCharacter(a.id);
          if (character2) {
            leaveLobby();
            startRunSafe(character2, undefined, o, e);
          }
        },
      },
    ],
  );
  for (const B of document.querySelectorAll("#npc-text .diff [data-speed]"))
    B.onclick = () => {
      o.pace = Number(B.dataset.speed) || 1;
      for (const z of document.querySelectorAll("#npc-text .diff [data-speed]"))
        z.classList.toggle("active", z === B);
      const el = document.querySelector('#npc-text [data-out="drop"]');
      if (el) {
        el.textContent = `×${formatDecimal(Dr(o), 2)}`;
      }
    };
  for (const B of document.querySelectorAll("#npc-text .diff [data-easy]"))
    B.onclick = () => {
      o.easy = B.dataset.easy === "1" ? 1 : 0;
      for (const Y of document.querySelectorAll("#npc-text .diff [data-easy]"))
        Y.classList.toggle("active", Y === B);
      document.querySelector('#npc-text [data-out="easy"]').hidden = o.easy !== 1;
      const el = document.querySelector("#npc-text .diff-t3");
      if (el && ((el.hidden = o.easy === 1), o.easy === 1)) {
        Object.assign(o, xN(o));
        for (const Y of el.querySelectorAll("input[data-t3]")) Y.checked = false;
        el.querySelector('[data-out="t3"]').textContent = E();
        T();
      }
      const el2 = document.querySelector('#npc-text [data-out="drop"]');
      if (el2) {
        el2.textContent = `×${formatDecimal(Dr(o), 2)}`;
      }
    };
  const L = [...document.querySelectorAll("#npc-text .diff input[data-t3]")],
    T = () => {
      var el;
      const B = Eu(b, Cu(o) + 1);
      for (const Y of L) {
        const G = !Y.checked && B > x;
        Y.disabled = G;
        if ((el = Y.closest(".diff-check")) != null) {
          el.classList.toggle("off", G);
        }
        const el3 = document.querySelector(`#npc-text [data-need="${Y.dataset.t3}"]`);
        if (el3) {
          el3.hidden = !G;
          el3.textContent = translate("Necesitas {need} de Gearscore", { need: B });
        }
      }
      const el2 = document.querySelector('#npc-text [data-out="gs"]');
      if (el2) {
        el2.innerHTML = M();
      }
    };
  T();
  for (const B of L)
    B.onchange = () => {
      const U = B.dataset.t3;
      o[U] = B.checked && o.easy !== 1 ? 1 : 0;
      document.querySelector('#npc-text [data-out="t3"]').textContent = E();
      T();
    };
  for (const B of document.querySelectorAll("#npc-text .diff [data-bank]"))
    B.onclick = () => {
      o.bank = B.dataset.bank === "1" ? 1 : 0;
      for (const U of document.querySelectorAll("#npc-text .diff [data-bank]"))
        U.classList.toggle("active", U === B);
      document.querySelector('#npc-text [data-out="bank"]').textContent = u();
    };
  for (const B of document.querySelectorAll("#npc-text .diff [data-horde]"))
    B.onclick = () => {
      o.horde = B.dataset.horde === "1" ? 1 : 0;
      for (const U of document.querySelectorAll("#npc-text .diff [data-horde]"))
        U.classList.toggle("active", U === B);
      document.querySelector('#npc-text [data-out="horde"]').textContent = hordaNota();
    };
  for (const B of document.querySelectorAll("#npc-text .diff input"))
    if (B.dataset.t3 === undefined) {
      if (B.dataset.pick !== undefined) {
        B.oninput = () => {
          o.pick = Number(B.value) / cc;
          document.querySelector('#npc-text [data-out="pick"]').textContent = `${l()} s`;
        };
        continue;
      }
      B.oninput = () => {
        const key = B.dataset.key;
        o[key] = Number(B.value);
        document.querySelector(`#npc-text [data-out="${key}"]`).textContent = i(o[key]);
        document.querySelector('#npc-text [data-out="drop"]').textContent = `×${formatDecimal(Dr(o), 2)}`;
      };
    }
}
function j3(a, e) {
  const t = Ah(a.id);
  if (!t) return;
  const s = Math.floor(t.time),
    n = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  npcDialog(
    translate("Partida a medias"),
    translate(
      "Dejaste una partida en <b>{stage}</b> en el minuto <b>{t}</b> (Nv {lv}). ¿Quieres seguir desde ahí?",
      { stage: Th(t.stage), t: n, lv: t.level },
    ),
    [
      {
        label: translate("Descartar"),
        run: () => {
          const character = getCharacter(a.id);
          if (!character) return td(a.id);
          const i = V1(character, t);
          if (e && character) {
            Hg(character, e);
          } else {
            if (i) {
              npcDialog(
                translate("Partida descartada"),
                translate(
                  "Cobras lo que llevabas: <b>+{exp}</b> EXP base y <b>+{job}</b> EXP de job, y el botín que habías conseguido.",
                  { exp: i.exp, job: i.jobExp },
                ),
                [{ label: translate("Vale"), primary: true }],
              );
            }
          }
        },
      },
      { label: translate("Continuar"), primary: true, run: () => void WV(a.id, t, e) },
    ],
  );
}
function V1(a, e) {
  td(a.id);
  if (e.rk) {
    t1(e.rk, e.run, e.stage ?? "prontera");
  }
  return grantRunRewards(a, xI(e));
}
async function WV(a, e, t) {
  var i;
  const s = e.rk ? await oB(e.rk) : { s: "open", run: e.run },
    character = getCharacter(a);
  if (!character) return;
  if (!s)
    return void npcDialog(
      translate("Sin conexión"),
      "<p>" +
        translate(
          "Sin conexión con el servidor no se puede empezar una partida. Comprueba tu conexión e inténtalo de nuevo.",
        ) +
        "</p>",
      [{ label: translate("Vale"), primary: true }],
    );
  const o = () => t && Hg(character, t);
  if (s.s === "ended") {
    td(a);
    return void npcDialog(
      translate("Partida a medias"),
      translate("Esa partida ya terminó y se cobró: no se puede seguir."),
      [{ label: translate("Vale"), primary: true, run: o }],
    );
  }
  if (s.s === "mailed") {
    const r = V1(character, { ...e, run: s.run ?? e.run }),
      l =
        (i = e.drops) != null && i.seed
          ? translate(
              "Esa partida ya había terminado (se acabó su tiempo o empezaste otra): su botín entra en tu cuenta. Cobras la EXP que llevabas: <b>+{exp}</b> EXP base y <b>+{job}</b> EXP de job.",
              { exp: r.exp, job: r.jobExp },
            )
          : translate(
              "Esa partida ya había terminado (se acabó su tiempo o empezaste otra): su botín te llega por el Cartero. Cobras la EXP que llevabas: <b>+{exp}</b> EXP base y <b>+{job}</b> EXP de job.",
              { exp: r.exp, job: r.jobExp },
            );
    return void npcDialog(translate("Partida a medias"), l, [
      { label: translate("Vale"), primary: true, run: o },
    ]);
  }
  if (e.rk) {
    t1(e.rk, s.run ?? e.run, e.stage ?? "prontera");
  }
  leaveLobby();
  startRunSafe(character, e, undefined, e.stage);
}
async function startRunSafe(...a) {
  if (!X0) {
    X0 = true;
    try {
      await startRun(...a);
    } finally {
      X0 = false;
    }
  }
}
let X0 = false;
const XV = 2e4;
async function startRun(a, e, t = Nr(), s = "prontera", n = null, o = 1, i = null, r = null, l = null) {
  var $, C, L;
  const c = s === "endless";
  if (
    (!e && ($ = STAGE_SCRIPTS[s]) != null && $.season && (t = BT(t)),
    (yh = false),
    c && !i && (!hasPromotion(a) || endlessMaxFloor(a) <= 0))
  )
    return void enterLobby(a.id);
  let u = null,
    h = null;
  if (c && !i) {
    const T = sessionToken();
    // a Endless Tower validada pelo servidor antigo nao existe na versao online: la ela roda local, como o resto
    if (T && !isDevMode())
      try {
        if (r) {
          const q = await $i_2.restore(Ac(1), T, r);
          netSession = q.net;
          h = q.restore;
          u = { run: h.run, seed: h.seed, wave: h.wave, last: h.last, char: h.char, best: h.best };
        } else {
          const q = await $i_2.open(Ac(1), T, a.id, 1, l);
          netSession = q.net;
          u = q.started;
        }
        a = u.char;
      } catch (err) {
        const j = a.id;
        enterLobby(j);
        npcDialog(translate("Endless Tower"), "<p>" + cW(err.message) + "</p>", [
          { label: translate("Vale"), primary: true },
        ]);
        return;
      }
    else if (!isDevMode()) return void enterLobby(a.id);
  }
  if (!c && !i && !n && !a.dev && a.id !== "dev" && ih()) {
    const el2 = document.querySelector("#loading .loading-text");
    for (
      ;
      (el2.textContent = translate("Guardando la partida anterior…")), showPanel("loading"), !(await a1(XV));
    )
      if (
        (hidePanel("loading"),
        !(await new Promise((j) =>
          npcDialog(
            translate("Guardar partida"),
            "<p>" +
              translate(
                "No se ha podido guardar el botín de tu partida anterior. Si empiezas otra antes, se perdería.",
              ) +
              "</p>",
            [
              { label: translate("Volver a la plaza"), run: () => j(false) },
              { label: translate("Reintentar"), primary: true, run: () => j(true) },
            ],
          ),
        )))
      )
        return void enterLobby(a.id);
  }
  if (!STAGE_SCRIPTS[s]) {
    s = "prontera";
  }
  const m = STAGE_SCRIPTS[s];
  nX();
  const el = document.querySelector("#loading .loading-text");
  el.textContent = translate("Entrando en {stage}…", { stage: Th(s) });
  showPanel("loading");
  const g = n ? Xf : null;
  Xf = null;
  const y = !!m.story || !!m.arena,
    p =
      !a.dev && a.id !== "dev" && !c
        ? await registerRunStart(
            s,
            !!e,
            y ? 1 : DT(Sn((e == null ? undefined : e.difficulty) ?? t, !n)),
            (e == null ? undefined : e.time) ?? 0,
            a.id,
            zv(a) && !y,
            g ?? "",
            !y && ((e == null ? undefined : e.difficulty) ?? t).easy === 1,
            n || y ? 1 : (Sn((e == null ? undefined : e.difficulty) ?? t, true).pace ?? 1),
            y || xn(s) < Oi ? 0 : kN(Sn((e == null ? undefined : e.difficulty) ?? t, !n)),
          )
        : { ok: true, sl: false };
  if (!p.ok) {
    hidePanel("loading");
    return p.old
      ? (FC(),
        npcDialog(
          translate("Versión nueva"),
          "<p>" +
            translate(
              "Hay una versión nueva del juego. Recarga la página para ponerla: se descarga en la portada y vuelves a entrar.",
            ) +
            "</p>",
          [{ label: translate("Recargar"), primary: true, run: () => location.reload() }],
        ),
        void enterLobby(a.id))
      : (npcDialog(
          translate("Sin conexión"),
          "<p>" +
            translate(
              "Sin conexión con el servidor no se puede empezar una partida. Comprueba tu conexión e inténtalo de nuevo.",
            ) +
            "</p>",
          [{ label: translate("Vale"), primary: true }],
        ),
        void enterLobby(a.id));
  }
  const b = p.sl;
  if (!a.dev && a.id !== "dev") {
    PD();
  }
  if (!game) {
    assets.releaseScene([m.map, Hf]);
    assets.parkMap(Hf);
  }
  const v = Zn(a),
    x = c ? gA([0]) : ZV(s);
  if (m.rare) {
    x.delete(m.rare.id);
  }
  const k = ["fx_angelwing", "fx_angelfeather"],
    [M] = await Promise.all([
      nJ(Cn(a), a.look, Qs(a)),
      assets.loadMap(m.map),
      assets.loadSheets([...x, ...k, ...(v ? [Wo(oo(v))] : [])]),
    ]);
  hidePanel("loading");
  loader.hide();
  runChar = a;
  Js = false;
  const E = {
    onLevelUp: (T) => {
      const q = game;
      if (q.autoPick) {
        queueMicrotask(() => {
          if (!(game !== q || q.state !== "levelup" || q.pendingLevelUps <= 0)) {
            q.choose(dE(q, T));
            if (q.state !== "levelup") {
              Ts();
            }
          }
        });
        return;
      }
      Gw(
        q,
        T,
        (j) => {
          q.pickShield(cE);
          q.choose(j);
        },
        undefined,
        () => {
          q.autoPick = true;
          closeSkillPicker();
          hidePanel("skill-tip");
          const level = q.hand && "level" in q.hand ? q.hand.level : T;
          q.choose(dE(q, level));
          if (q.state !== "levelup") {
            Ts();
          }
        },
      );
      Ts();
    },
    onSkillDeity: (T) => {
      const q = game,
        j = JJ(q.level);
      ml({
        title: translate("Elige tu Deity"),
        subtitle: translate("Solo una: sube un rango cada {n} niveles", { n: D0.every }),
        cards: T.map((N) => {
          const weapon = q.weapons.find((weapon2) => weapon2.id === N);
          return {
            color: "#a07ae0",
            icon: fc(N) ? nl(q, N) : (assets.icons.get(SKILLS[N].icon) ?? ""),
            badge: translate("Deity"),
            name: `${SKILLS[N].name} Deity`,
            sub: translate("Rango {n}", { n: j }),
            lines: weapon ? kp_2.deityTexts(weapon, j) : [],
          };
        }),
        compact: true,
        onPick: (N) => {
          if (game === q) {
            q.chooseSkillDeity(T[N]);
            Ts();
          }
        },
      });
      Ts();
    },
    onChest: (T, q) => {
      const j = game,
        N = (B) =>
          B.filter((U) => {
            const z = j.runItems.slots.get(U.slot);
            return !z || z.item === U.item;
          });
      if (j.autoChest) {
        const B = N(T);
        if (B.length) {
          queueMicrotask(() => {
            if (!(game !== j || j.state !== "levelup")) {
              j.chooseChest(uE(j, B));
              if (j.state !== "levelup") {
                Ts();
              }
            }
          });
          return;
        }
      }
      const D = (B) => {
          j.pickShield(cE);
          j.chooseChest(B);
        },
        R = () => {
          j.autoChest = true;
          const chest = j.hand && "chest" in j.hand ? j.hand.chest : T,
            U = N(chest);
          if (!U.length) return void _b(j, chest, q, D, { fresh: [] });
          closeSkillPicker();
          hidePanel("skill-tip");
          j.chooseChest(uE(j, U));
          if (j.state !== "levelup") {
            Ts();
          }
        };
      _b(j, T, q, D, undefined, j.autoChest ? undefined : R);
      Ts();
    },
    onRoulette: (T, q) => m4(game, T, q),
    onLoot: (T, q) => (hud == null ? undefined : hud.toast(T, q)),
    onDrop: (T) =>
      hud == null
        ? undefined
        : hud.reveal(T, () => {
            if ((game == null ? undefined : game.state) === "reveal") {
              game.state = "playing";
            }
          }),
    onGameOver: (T) => {
      if (!Ko) {
        if (coop != null) {
          coop.gameOver(T);
        }
        onGameOver(T);
      }
    },
    onBosses: (T) => (hud == null ? undefined : hud.bosses(T)),
    onAnnounce: (T) => !er && (hud == null ? undefined : hud.announce(T)),
    onBanhammer: () => !er && (hud == null ? undefined : hud.banhammer()),
  };
  if (c) {
    const T = a.id,
      q = (u == null ? undefined : u.last) ?? Math.max(1, endlessMaxFloor(a));
    gE = (u == null ? undefined : u.wave) ?? Math.min(o, q);
    yE = u
      ? { char: a, wave: u.wave, seed: u.seed, preset: u.preset ?? null }
      : {
          char: a,
          wave: gE,
          seed: (i == null ? undefined : i.seed) ?? dJ(),
          tune: (i == null ? undefined : i.tune) ?? QA(),
        };
    const j = () => {
        const D = game,
          R = () =>
            window.setTimeout(
              () => game === D && (game == null ? undefined : game.endless) && onGameOver(true),
              4e3,
            ),
          B = D == null ? undefined : D.endless;
        if (B && !B.failed) {
          q3(B.wave.n, R);
        } else {
          R();
        }
      },
      N = { onStart: () => {}, onCleared: () => {}, onComplete: () => {} };
    if (
      ((game = t9(
        Es,
        M,
        E,
        yE,
        i
          ? N
          : u
            ? { ...N, onComplete: j, onPick: Rm }
            : {
                onPick: Rm,
                onStart: (D) => saveEndlessState(T, (R) => (R.reached = Math.max(R.reached, D))),
                onCleared: (D, R) =>
                  saveEndlessState(T, (B) => {
                    B.best = Math.max(B.best, D);
                    B.earned += R;
                    B.reached = Math.max(B.reached, Math.min(D + 1, q));
                  }),
                onComplete: j,
              },
      )),
      netSession == null || netSession.attach(game, (D) => Gg(D.endless)),
      netSession)
    ) {
      const D = game;
      netSession.onGone = () => game === D && !Js && onGameOver(false, true);
    }
    if (!i && game.endless) {
      rW(game.endless, u ? (u.best ?? 0) : endlessState(a).best);
    }
    if (!i && !h && (C = game.endless) != null && C.offer) {
      Rm(game.endless);
    }
  } else {
    lJ(dJ());
    game = new Is(Es, Oc(a), M, yg(a), E, s);
    game.serverLoot = zv(a);
    game.serverDrops = b;
    game.dropCap = b ? (p.cap ?? null) : null;
    game.dropSeed = game.dropCap && p.seed ? p.seed : null;
    game.incenseNote = "inc" in p && p.inc ? a.name : null;
    const T = b ? ((L = m.rare) == null ? undefined : L.id) : undefined;
    if (T) {
      game.rareAsk = async () => {
        const q = await askRareSpawn();
        if (q) {
          await Promise.race([
            assets.loadSheets([T]).catch(() => {}),
            new Promise((j) => window.setTimeout(j, 15e3)),
          ]);
        }
        return q;
      };
    }
    game.onDrop = game.dropCap ? Qx : null;
    game.charExp = new Iw(a, {
      jobCap: m.jobCap,
      jobExp: m.jobExp,
      count: m.story ? 1 : t.count,
      charExp: m.charExp,
    });
    game.look = { look: a.look, equip: Qs(a), promotion: a.promotion };
    game.recomputeStats();
  }
  if (
    (OR(s, a.job),
    (game.perksLeft = c ? { reroll: 0, reroll_card: 0, banish: 0, banish_up: 0, focus: 0 } : _I()),
    (game.perksMax = { ...game.perksLeft }),
    (game.jobLabel = Ju(a)),
    (hud = new J6(game, a.name, M)),
    n
      ? (coop = new FU(game, a.name, Yf(a), n))
      : !c &&
        !a.dev &&
        a.id !== "dev" &&
        sessionToken() &&
        (mu = new HG(Ac(), () => ({
          name: a.name,
          look: Yf(a),
          stage: s,
          secs: (game == null ? undefined : game.time) ?? 0,
        }))),
    c || game.setDifficulty(m.story ? DEFAULT_TUNE : t),
    !c && !n && !m.story ? oW(game.difficulty.pace ?? 1) : W1(),
    (game.storyRewards = () => R3(a, s)),
    e && game.restore(e),
    e && game.serverDrops && ((game.runLoot = []), (game.runCards = []), (game.runEggs = [])),
    e && coop && game.dropHostedWorld(),
    e && game.dropCap && !game.onDrop && (game.onDrop = Qx),
    i &&
      ((game.replayMoves = i.moves ?? q1(i.runs ?? [])),
      game.endless && (game.endless.scripted = i.picks ?? []),
      game.endless && i.autoPicks && (game.endless.autoPicks = true)),
    i && !ec)
  ) {
    const now = performance.now();
    for (let N = 0; game.ticks < i.ticks && N < i.ticks * 2; N++) game.tick(Is.STEP);
    const q = game.stateHash(),
      idx = i.checks.findIndex((check, D) => game.checks[D] !== check);
    bE = {
      ok: q === i.hash,
      hash: q,
      expected: i.hash,
      ticks: game.ticks,
      ms: Math.round(performance.now() - now),
      firstBadCheck: idx < 0 ? -1 : (idx + 1) * $1,
    };
    console.info("[replay]", bE);
  }
  if ((new URLSearchParams(location.search), game.world3d.loading)) {
    const T = game;
    showPanel("loading");
    T.world3d.whenReady().then(() => game === T && hidePanel("loading"));
  }
  if (h) {
    await JV(h);
  }
}
let er = false;
async function JV(a) {
  const e = game;
  if (!(e != null && e.endless)) return;
  const el = document.querySelector("#loading .loading-text");
  showPanel("loading");
  er = true;
  audio.hush = true;
  const s = q1(a.runs);
  e.replayMoves = s;
  e.endless.scripted = a.picks;
  try {
    for (; e.ticks < a.ticks && game === e; ) {
      for (let n = 0; n < 900 && e.ticks < a.ticks; n++) e.tick(Is.STEP);
      el.textContent = translate("Recuperando tu partida… {p} %", {
        p: Math.floor((e.ticks / Math.max(1, a.ticks)) * 100),
      });
      await new Promise((n) => setTimeout(n, 0));
    }
  } finally {
    er = false;
    audio.hush = false;
    hidePanel("loading");
  }
  if (!(game !== e || !e.endless)) {
    e.endless.beforeTick();
    e.moves = s.slice(0, e.ticks * 2);
    e.replayMoves = null;
    e.endless.scripted = null;
    yh = true;
    if (e.endless.offer) {
      Rm(e.endless);
    } else {
      if (e.state === "playing") {
        _c();
      }
    }
  }
}
function Gg(a) {
  const e = a.state === "fight" || a.state === "done" ? a.wave.n : a.wave.n - 1;
  return {
    wave: Math.max(e, a.startWave),
    cleared: a.cleared,
    points: a.points,
    bestWave: a.cleared > 0 ? a.startWave + a.cleared - 1 : 0,
    score: a.score,
  };
}
async function QV() {
  const a = game,
    e = netSession;
  if (!(a != null && a.endless) || !e || !runChar) return;
  netSession = null;
  const t = runChar.id;
  a.state = "paused";
  const s = await e.suspend(Gg(a.endless), a.endless.resumeTick());
  Js = true;
  cl();
  enterLobby(t);
  npcDialog(
    translate("Endless Tower"),
    "<p>" +
      (s
        ? translate(
            "Partida guardada. Puedes seguirla desde el Guardián de la Torre durante los próximos 7 días, con tu personaje tal como entró. Vuelves al principio del piso en el que estabas, con la puntuación que tenías al empezarlo. Solo se puede retomar una vez: si vuelves a salir, la partida se acaba.",
          )
        : translate("No se ha podido guardar la partida: el servidor la cerrará con lo que ya tenía.")) +
      "</p>",
    [{ label: translate("Vale"), primary: true }],
  );
}
function ZV(a) {
  return eW(STAGE_SCRIPTS[a]);
}
function eW(a) {
  const set = new Set(),
    set2 = new Set(),
    s = (n, o) => {
      if (typeof n == "string") {
        if (!set.has(n) && assets.manifest.sprites[n]) {
          set.add(n);
          if (MONSTERS[n]) {
            s(MONSTERS[n], 0);
          }
        }
      } else if (n && typeof n == "object" && o < 6 && !set2.has(n)) {
        set2.add(n);
        for (const value of Object.values(n)) s(value, o + 1);
      }
    };
  s(a, 0);
  return set;
}
function tW() {
  const a = NR(),
    e = (o) => String(o ?? "").replace(/[&<>]/g, (i) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[i]),
    t = a.map(
      (o) =>
        `<p><b>${e(new Date(o.at).toLocaleString())}</b> · ${e(o.kind)}<br>${e(o.stage)} · ${e(o.job)} · ${Math.floor(o.t / 60)}:${String(o.t % 60).padStart(2, "0")} de partida (${Math.round((o.at - o.start) / 1e3)} s reales)<br>${o.fps} FPS · frame peor ${o.worst} ms · lógica ${o.logic} ms · 3D ${o.world} ms · ${o.enemies} monstruos<br>GPU: ${o.tex} texturas · ${o.geo} geometrías · ${o.prog} shaders · ${o.calls} draw calls${o.heap ? ` · JS ${o.heap} MB` : ""}<br>${e(o.screen)} · resolución ${e(o.res)}${o.events.length ? "<br>" + o.events.map(e).join("<br>") : ""}</p>`,
    ),
    npcDialogEl = document.getElementById("npc-dialog"),
    n = () => npcDialogEl.style.removeProperty("z-index");
  npcDialog("Diagnóstico", t.join("") || "<p>Sin cierres apuntados.</p>", [
    { label: "Borrar", run: () => (localStorage.removeItem("ro-survivors.incidents"), n()) },
    { label: "Cerrar", primary: true, run: n },
  ]);
  npcDialogEl.style.zIndex = "40";
}
function P3(a, e) {
  const t = (o) => (o.stagesCleared ?? []).includes(e) || (e === "prt_castle" && !!o.promotion),
    characters = loadCharacters(),
    n = characters.find((o) => o.id === a);
  return !!n && !n.dev && !t(n) && characters.some((o) => o.id !== a && !o.dev && t(o));
}
async function aW(a, e) {
  const character = getCharacter(a),
    s = STAGE_SCRIPTS[e];
  if (
    !character ||
    !s ||
    !P3(a, e) ||
    !(await new Promise((l) =>
      npcDialog(
        translate("Saltar historia"),
        "<p>" +
          translate(
            "Otro personaje de tu cuenta ya ha superado esta historia. Si la saltas, te llevas su recompensa como si la hubieras superado, pero sin EXP.",
          ) +
          "</p>",
        [
          { label: translate("Cancelar"), run: () => l(false) },
          { label: translate("Saltar historia"), primary: true, run: () => l(true) },
        ],
      ),
    ))
  )
    return;
  if (!(await iB(e, character.id))) {
    npcDialog(
      translate("Saltar historia"),
      "<p>" + translate("No se puede saltar la historia ahora mismo. Prueba dentro de un momento.") + "</p>",
      [{ label: translate("Vale"), primary: true }],
    );
    return;
  }
  const o = R3(character, e),
    i =
      e === "prt_castle" && !character.promotion && promotionsFor(character.job).length
        ? (await wA(jobInfo(character.job), character.look.gender)).id
        : null,
    r = o.length ? [await vA(o)] : [];
  if (i) {
    Aw(character, i);
  }
  for (const l of r) Tw(character, l.id);
  grantRunRewards(character, {
    time: 0,
    level: 1,
    kills: 0,
    mvps: [s.bosses[s.bosses.length - 1].id],
    stage: e,
    win: true,
    loot: r,
    cards: [],
    eggs: [],
    baseExp: 0,
    jobExp: 0,
    killsBy: {},
    skipped: true,
  });
  if (i) {
    enterLobby(character.id);
  }
}
function onGameOver(a, e = false) {
  var g;
  if (!game || !runChar) return;
  if (game.endless) return Js ? undefined : onEndlessGameOver(a, e);
  const t = !e || !(coop != null && coop.hasMates());
  if (e) {
    if (coop != null) {
      coop.abandon();
    }
  }
  game.state = "over";
  let s = null,
    n = null,
    o = null;
  if (!Js) {
    Js = true;
    td(runChar.id);
    Wf();
    const y = STAGE_SCRIPTS[game.stageId],
      p = !!runChar.promotion;
    if ((a && game.promotion && !p && Aw(runChar, game.promotion), a && y != null && y.story)) {
      for (const v of game.storyLoot) Tw(runChar, v.id);
      game.runLoot.push(...game.storyLoot);
    }
    s = grantRunRewards(runChar, {
      time: game.time,
      level: game.level,
      kills: game.kills,
      bossKills: game.bossKills,
      mvps: game.mvpsKilled,
      stage: game.stageId,
      win: a,
      loot: game.runLoot,
      cards: game.runCards,
      eggs: game.runEggs,
      baseExp: game.charExp.base,
      jobExp: game.charExp.job,
      killsBy: Object.fromEntries(game.killsBy),
    });
    bT(game.stageId, game.time);
    if (a && y != null && y.arena) {
      claimArenaPrize(Object.fromEntries(game.killsBy)).then((v) => {
        if (v === "sent") {
          npcDialog(
            translate("¡Premio!"),
            "<p>" +
              translate(
                "Has vencido a todos los jefes. Tu Baphomet Card [Premio] te espera en el Cartero de Prontera.",
              ) +
              "</p>",
            [{ label: translate("Aceptar"), primary: true }],
          );
        }
      });
    }
    if (game.serverDrops) {
      n = yB(
        game.stageId,
        Object.fromEntries(game.killsBy),
        game.time,
        game.lootDisc(),
        game.dropCap ? game.dropsOut() : undefined,
        game.mvpDealt,
        C3(game),
      );
    }
    if (n != null && n.gk && (g = STAGE_SCRIPTS[game.stageId]) != null && g.season) {
      o = n.gk;
      delete n.gk;
      if (t) {
        n.gs = 1;
      }
    }
    const b = ID();
    if (n && b) {
      n.pt = b;
    }
  }
  const i = runChar.id,
    r = game,
    l = runChar,
    c = !a && !!(coop != null && coop.leaderLeft);
  let u = "plaza";
  const h = () => {
      if (
        (DC(
          r,
          a,
          s,
          l,
          () => {
            cl();
            if (i === "dev") {
              jc();
            } else {
              if (u === "title") {
                qV();
              } else {
                enterLobby(i);
              }
            }
          },
          n ? (n.gk ? "group" : "wait") : null,
        ),
        n)
      ) {
        let y = false;
        const p = (v) => {
          y = true;
          u = v ? "plaza" : "title";
          Bx(u);
        };
        Bx("wait");
        window.setTimeout(() => y || p(false), PV);
        const goServerLootEl = document.getElementById("go-server-loot");
        if (n.gk && goServerLootEl) {
          new qM(goServerLootEl, n, t, p);
        } else {
          wB(n).then((v) => {
            if ((f4(v), o && v && goServerLootEl)) {
              const div = document.createElement("div");
              div.className = "go-season-group";
              goServerLootEl.append(div);
              new qM(div, { ...n, gk: o }, t ? "view" : false, p);
            } else p(!!v);
          });
        }
      }
      if (e) {
        document.getElementById("go-title").textContent = translate("Partida abandonada");
      } else {
        if (c) {
          document.getElementById("go-title").textContent = translate("Partida terminada");
        }
      }
    },
    idx = STAGES.findIndex((y) => y.id === r.stageId),
    f = a && idx >= 0 && !STAGES[idx].season && !STAGES.slice(idx + 1).some((y) => y.map && !y.season);
  h();
  if (f) {
    npcDialog(
      translate("Continuará..."),
      "<p>" +
        translate("Has llegado al final de la aventura... por ahora.") +
        "</p><p>" +
        translate(
          "Tu historia continuará muy pronto: los próximos stages llegarán en una nueva actualización.",
        ) +
        "</p>",
      [{ label: translate("Aceptar"), primary: true }],
    );
  }
}
async function sW(a) {
  loader.hide();
  const el = document.querySelector("#loading .loading-text");
  el.textContent = translate("Cargando la demo…");
  showPanel("loading");
  let t;
  try {
    const res = await fetch(new URL(`api/admin/endless-run/${a}`, document.baseURI).href, {
      credentials: "same-origin",
    });
    if (!res.ok) throw new Error(String(res.status));
    t = await res.json();
  } catch (err) {
    hidePanel("loading");
    const r = err.message === "401" || err.message === "403";
    npcDialog(
      translate("Demo"),
      "<p>" +
        (r
          ? translate("Entra antes en el panel de control: las demos solo se ven desde allí.")
          : translate("No se ha podido cargar la demo de este run.")) +
        "</p>",
      [{ label: translate("Vale"), primary: true }],
    );
    return;
  }
  if (t.build && t.build !== EV.commit && !location.pathname.includes("/demos/")) {
    const i = new URL(`demos/${t.build}.html`, document.baseURI);
    if (
      await fetch(i.href, { method: "HEAD" }).then(
        (l) => l.ok && (l.headers.get("content-type") ?? "").includes("html"),
        () => false,
      )
    )
      return void location.replace(`${i.href}?demo=${a}${location.search.includes("mute") ? "&mute" : ""}`);
  }
  const s = {
      charId: t.char.id,
      char: t.char,
      tune: QA(),
      wave: t.waveStart,
      seed: t.seed,
      moves: q1(t.runs),
      picks: t.picks,
      ticks: ZA(t.runs),
      hash: "",
      checks: t.checks,
    },
    n = async () => {
      if (game) {
        cl();
      }
      await startRunSafe(s.char, undefined, { ...DEFAULT_TUNE }, "endless", null, s.wave, s);
    },
    o = async (i) => {
      const r = game;
      if (r) {
        showPanel("loading");
        er = true;
        audio.hush = true;
        try {
          for (; r.ticks < i && game === r; ) {
            for (let l = 0; l < 900 && r.ticks < i; l++) r.tick(Is.STEP);
            el.textContent = translate("Avanzando la demo… {p} %", {
              p: Math.floor((r.ticks / Math.max(1, i)) * 100),
            });
            await new Promise((l) => setTimeout(l, 0));
          }
        } finally {
          er = false;
          audio.hush = false;
          hidePanel("loading");
        }
      }
    };
  await n();
  Ko = new o9(t, () => game, n, o);
  document.title = `Demo #${t.id} · Rune Survivors`;
  window.addEventListener("pointerdown", () => audio.unlock(), { once: true });
}
function Rm(a) {
  const offer = a.offer,
    t = game;
  if (!(!offer || er || !t)) {
    if (offer.kind === "card")
      return q3(
        a.wave.n - 1,
        () => a.offer === offer && game === t && Gw(t, offer.cards, (s) => a.choose(offer.cards.indexOf(s))),
      );
    ml({
      title: translate("Elige tu Deity"),
      subtitle: translate("Solo una: sube un rango cada 10 pisos"),
      cards: offer.skills.map((skill) => {
        const weapon = t.weapons.find((weapon2) => weapon2.id === skill);
        return {
          color: "#a07ae0",
          icon: assets.icons.get(SKILLS[skill].icon) ?? "",
          badge: translate("Deity"),
          name: `${SKILLS[skill].name} Deity`,
          sub: translate("Rango 1"),
          lines: weapon ? kp_2.deityTexts(weapon, 1) : [],
        };
      }),
      compact: true,
      onPick: (s) => a.choose(s),
    });
  }
}
function q3(a, e) {
  const character =
      runChar && !Ko && runChar.id !== "dev" && netSession != null && netSession.online
        ? (getCharacter(runChar.id) ?? runChar)
        : null,
    s = character ? _1(a) : undefined,
    n = s && zP().find((o) => o.name === s.name);
  if (!character || !hud) return e();
  if (!s || !n) return nW(character, a, e);
  audio.ui("ef_blessing", 0.6);
  hud.reveal(
    {
      kind: "dye",
      id: 0,
      quality: 4,
      affixes: [],
      dye: {
        name: s.name,
        job: Cn(character),
        look: { ...character.look, cloth: n.row },
        equip: Qs(character),
      },
    },
    e,
  );
}
function nW(a, e, t) {
  const s = BX(e);
  if (!s || !hud) return t();
  audio.ui("ef_blessing", 0.6);
  const n = Kb(jX(a.id), HEADGEAR[s].slot, s);
  hud.reveal(
    {
      kind: "cosmetic",
      id: s,
      quality: 4,
      affixes: [],
      dye: { name: "", job: Cn(a), look: a.look, equip: Qs(a, n) },
    },
    t,
  );
}
let qc = 1;
function oW(a) {
  W1();
  qc = hh.includes(a) ? a : 1;
  if (qc !== 1) {
    GY(true);
    document.getElementById("speed-label").textContent = `x${qc}`;
    document.getElementById("speed-btn").classList.remove("hidden");
  }
}
function W1() {
  if (qc > 1) {
    GY(false);
  }
  qc = 1;
  document.getElementById("speed-btn").classList.add("hidden");
}
const Bm = [1, 2, 4, 8];
const _3 = "ro-survivors:tower-speed";
let gh = 1;
let tr = 0;
let Yr = null;
function iW() {
  try {
    const a = Number(localStorage.getItem(_3));
    return Bm.includes(a) ? a : 1;
  } catch {
    return 1;
  }
}
function X1(a) {
  gh = a;
  GY(a > 1);
  const e = Yr;
  if (e) {
    e.speedText = tr > 0 ? `x${a}` : "";
    e.speedOn = a > 1;
    e.refresh();
  }
}
function I3() {
  if (tr <= 0 || !Yr || (game == null ? undefined : game.endless) !== Yr || game.state === "over") return;
  const a = Bm[(Bm.indexOf(gh) + 1) % Bm.length];
  try {
    localStorage.setItem(_3, String(a));
  } catch {}
  X1(a);
}
const Y1 = (a) => {
  var e;
  if (
    !(
      ((e = a.target) == null ? undefined : e.tagName) === "INPUT" ||
      a.repeat ||
      a.ctrlKey ||
      a.metaKey ||
      a.altKey
    )
  ) {
    if (a.key.toLowerCase() === "v") {
      I3();
    }
  }
};
function rW(a, e) {
  J1();
  tr = e > 0 && a.wave.n <= e ? e : 0;
  if (tr) {
    Yr = a;
    a.onSpeed = I3;
    window.addEventListener("keydown", Y1);
    X1(iW());
  }
}
function J1() {
  if (Yr) {
    Yr.onSpeed = null;
  }
  Yr = null;
  tr = 0;
  gh = 1;
  GY(false);
  window.removeEventListener("keydown", Y1);
}
function lW(a) {
  const endless = a.endless;
  if (endless.wave.n <= tr && endless.state !== "done") return endless.state === "pick" ? 1 : gh;
  const t = gh;
  tr = 0;
  X1(1);
  window.removeEventListener("keydown", Y1);
  if (t > 1 && endless.state !== "done") {
    a.events.onAnnounce(translate("Piso nuevo: velocidad normal"));
  }
  return 1;
}
let gE = 1;
let yh = false;
let yE = null;
let netSession = null;
function cW(a) {
  return translate(
    {
      auth: "Tu sesión ha caducado: vuelve a entrar en tu cuenta.",
      job: "Solo los personajes con 2nd job pueden entrar en la torre.",
      locked: "Este personaje aún no tiene pisos abiertos.",
      char: "El servidor aún no tiene este personaje: espera unos segundos a que se guarde tu partida y vuelve a intentarlo.",
      busy: "Ya tienes una partida de la torre en marcha.",
      version: "Hay una versión nueva del juego: recarga la página para entrar en la torre.",
      maintenance: "El servidor está en mantenimiento.",
      banned: "Tu cuenta está bloqueada.",
      full: "La torre está llena ahora mismo: prueba dentro de un momento.",
      verify: "El job de este personaje no coincide con el que tiene apuntado el servidor.",
      stats:
        "Tus estadísticas repartidas no caben en el Base Lv que el servidor ha podido comprobar de tus partidas.",
      talents: "Tus talentos no caben en el Job Lv que el servidor ha podido comprobar de tus partidas.",
      floorslocked: "Has superado todos los pisos abiertos. Supera más stages para abrir los siguientes.",
    }[a] ?? "No se puede conectar con la torre ahora mismo. Prueba dentro de un momento.",
  );
}
let bE = null;
function onEndlessGameOver(a, e) {
  J1();
  const t = game,
    s = runChar,
    endless = t.endless;
  t.state = "over";
  if (!Js) {
    bT("endless", t.time);
  }
  Js = true;
  const o = s.id;
  DC(t, a, null, s, () => {
    cl();
    if (o === "dev") {
      jc();
    } else {
      enterLobby(o);
    }
  });
  const floors = endless.floors;
  document.getElementById("go-title").textContent =
    endless.failed === "quota"
      ? translate("No llegaste a los puntos del piso")
      : endless.failed === "boss"
        ? translate("Los jefes siguieron vivos")
        : e
          ? translate("Partida terminada")
          : a
            ? translate("¡Torre superada!")
            : translate("Has caído en la torre");
  const r = (p, b) => `<div class="go-chip"><span>${p}</span><b>${b}</b></div>`,
    l = endless.state === "fight" || endless.state === "done" ? endless.wave.n : endless.wave.n - 1,
    section = document.createElement("section");
  section.className = "go-box";
  let u = null,
    h = false;
  const m = (p, b, v, x) => {
    const k = endlessState(getCharacter(o) ?? s),
      M = u ?? k.earned - k.spent,
      E = r(translate("Puntos libres"), u === null && netSession ? "…" : M),
      $ = `${floors ? "" : `${r(translate("Puntuación"), endless.score.toLocaleString())}${r(translate("Mejor combo"), endless.bestCombo)}`}${r(translate("Piso"), p)}${r(translate("Pisos superados"), b)}${r(translate("Puntos de la torre"), "+" + v)}${E}`,
      C =
        floors && h
          ? `<div class="go-chips"><button class="primary" id="go-floor-next">${translate("Seguir en el piso {n}", { n: endless.startWave + b })}</button></div>`
          : "";
    section.innerHTML = `<div class="go-box-title"><span>${translate("Endless Tower")}</span><small>${x}</small></div><div class="go-chips">${$}</div>${C}`;
    const goFloorNextEl = document.getElementById("go-floor-next");
    if (goFloorNextEl) {
      goFloorNextEl.onclick = () => {
        hidePanel("gameover");
        cl();
        const character = getCharacter(o);
        if (character) {
          startRunSafe(character, undefined, { ...DEFAULT_TUNE }, "endless", null, 1, null, null, {
            rechoose: false,
          });
        } else {
          enterLobby(o);
        }
      };
    }
  };
  document.getElementById("go-stats").prepend(section);
  const f = netSession;
  if (((netSession = null), !f)) {
    m(Math.max(l, endless.startWave), endless.cleared, endless.points, "");
    return;
  }
  const g = Math.max(l, endless.startWave);
  m(g, endless.cleared, endless.points, translate("Registrando la partida en el servidor…"));
  const y = Gg(endless);
  f.finish(y).then((p) => {
    const b = floors && endless.startWave + endless.cleared > endlessMaxFloor(s);
    h = floors && !b && (p === "pending" || p === "empty");
    const v =
      b && (p === "pending" || p === "empty")
        ? translate("Has superado todos los pisos abiertos. Supera más stages para abrir los siguientes.")
        : floors && h
          ? translate("Sigues en el piso {n} con tu Deity y tus cartas.", {
              n: endless.startWave + endless.cleared,
            })
          : p === "pending"
            ? translate(
                "Partida registrada: el servidor la comprobará a lo largo del día. Los puntos y el ladder se apuntan al comprobarla.",
              )
            : p === "cheat"
              ? translate("Partida anulada por el servidor")
              : p === "empty"
                ? translate("Partida sin jugar: no cuenta.")
                : f.gone
                  ? translate(
                      "La conexión con el servidor se cortó demasiado rato y cerró la partida: cuenta lo que le llegó antes del corte.",
                    )
                  : translate(
                      "El servidor no ha confirmado el final: cuenta lo que le llegó antes de cortarse.",
                    );
    m(g, endless.cleared, endless.points, v);
    fetchEndless(o).then(
      (x) => {
        u = x.progress.earned - x.progress.spent;
        m(g, endless.cleared, endless.points, v);
      },
      () => {},
    );
  });
}
function zv(a) {
  return !a.dev && a.id !== "dev" && !!loggedAccount();
}
function R3(a, e) {
  const t = STAGE_SCRIPTS[e],
    s = [];
  if (!t) return s;
  if (t.reward && !a.promotion && !(a.stagesCleared ?? []).includes(e)) {
    const n = xn(e);
    s.push({ id: t.reward, quality: TU, affixes: rollAffixes(TU, n, t.reward, a.job), ilvl: Ch(e), tier: n });
  }
  if (t.jobWeapon) {
    s.push(...lC(a, e));
  }
  return zv(a) ? s.map((n) => ({ ...n, affixes: [], unid: true })) : s;
}
function cl() {
  ah("ok");
  const a = (t) => {
    try {
      t();
    } catch (err) {
      console.error("[endGame]", err);
    }
  };
  a(() => (netSession == null ? undefined : netSession.close()));
  netSession = null;
  a(J1);
  a(W1);
  a(() => (coop == null ? undefined : coop.destroy()));
  coop = null;
  a(() => (mu == null ? undefined : mu.close()));
  mu = null;
  a(() => (hud == null ? undefined : hud.destroy()));
  hud = null;
  const e = game;
  game = null;
  runChar = null;
  if (e && !Ko) {
    jR();
  }
  a(() => (e == null ? undefined : e.destroy()));
  if (gi("picker")) {
    a(() => closeSkillPicker());
  }
  hidePanel("pause");
}
function _c() {
  var a;
  if (game) {
    if (Ko) return Ko.toggle();
    if (coop) {
      if (document.getElementById("pause").classList.contains("hidden")) {
        showPanel("pause");
      } else {
        hidePanel("pause");
      }
      return;
    }
    if (game.state === "playing") {
      game.state = "paused";
      const e = !!game.endless && !!netSession,
        t = !!((a = game.endless) != null && a.floors);
      document.getElementById("btn-quit").textContent = e
        ? t
          ? translate("Salir (sigues en este piso)")
          : yh
            ? translate("Terminar y salir")
            : translate("Guardar y salir (solo una vez)")
        : translate("Salir al menú");
      document.getElementById("btn-endrun").classList.toggle("hidden", !game.endless || t);
      showPanel("pause");
    } else if (game.state === "paused") {
      game.state = "playing";
      hidePanel("pause");
    }
  }
}

export { LV, game, loader, onGameOver };
