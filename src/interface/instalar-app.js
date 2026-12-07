import { npcDialog } from "./escolha-de-cartas.js";
import { translate } from "../i18n/traducao.js";

const NC =
  matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches ||
  navigator.standalone === true;
const y4 =
  /iP(hone|ad|od)/.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
let Ib = Promise.resolve();
let Mm = null;
const Vr = { state: "idle", progress: 0 };
function hf(a, e = Vr.progress) {
  Vr.state = a;
  Vr.progress = e;
  window.dispatchEvent(new Event("ro-update"));
}
let pf = null;
let mf = { quiet: () => false, playing: () => true };
let OC = false;
function b4(a) {
  mf = a;
}
function Mg() {
  return !pf || mf.playing() || !(mf.quiet() || OC) ? false : (pf.postMessage("skip-waiting"), true);
}
async function ff() {
  await (Mm == null ? undefined : Mm.update().catch(() => {}));
}
function FC() {
  OC = true;
  ff().then(() => Mg());
}
function v4() {
  if ((M4(), !("serviceWorker" in navigator))) return;
  const serviceWorker = navigator.serviceWorker,
    e = Promise.race([$4(), nh(k4).then(() => Promise.reject(new Error("sin respuesta")))]);
  e.catch((t) => console.warn("service worker:", t));
  if (serviceWorker.controller) {
    Vr.state = "checking";
    serviceWorker.addEventListener("message", (t) => {
      var s;
      if (((s = t.data) == null ? undefined : s.t) === "sw-progress" && Vr.state === "updating") {
        hf("updating", Math.max(Vr.progress, t.data.p));
      }
    });
    serviceWorker.startMessages();
    Ib = Promise.race([e.then(x4, () => {}), nh(w4)]).then(() => hf("idle"));
  } else {
    Ib = new Promise((t) => {
      serviceWorker.addEventListener("controllerchange", () => t(), { once: true });
      setTimeout(t, 4e3);
    });
  }
}
const nh = (a) => new Promise((e) => setTimeout(e, a));
const w4 = 3e4;
const k4 = 8e3;
const Dx = "ro-survivors.sw-repair";
async function Rb(a = false) {
  if (!("serviceWorker" in navigator) || !navigator.serviceWorker.controller) return false;
  try {
    if (!a && Date.now() - (Number(sessionStorage.getItem(Dx)) || 0) < 6e4) return false;
    sessionStorage.setItem(Dx, String(Date.now()));
  } catch {
    return false;
  }
  const e = (async () => {
    for (const t of await navigator.serviceWorker.getRegistrations()) await t.unregister().catch(() => false);
    if ("caches" in window)
      for (const t of await caches.keys()) {
        if (t.startsWith("ro-")) {
          await caches.delete(t).catch(() => false);
        }
      }
  })().catch(() => {});
  await Promise.race([e, nh(3e3)]);
  location.reload();
  return true;
}
async function x4(a) {
  if (!a.installing && !a.waiting) {
    await Promise.race([a.update().catch(() => {}), nh(2500)]);
  }
  const installing = a.installing ?? a.waiting;
  if (installing) {
    hf("updating", 0);
    await new Promise((t) => {
      const s = () => {
        if (installing.state === "installed") {
          hf("updating", 1);
          pf = installing;
          Mg();
        }
        if (
          installing.state === "installed" ||
          installing.state === "activating" ||
          installing.state === "activated"
        ) {
          nh(5e3).then(t);
        } else {
          if (installing.state === "redundant") {
            t();
          }
        }
      };
      installing.addEventListener("statechange", s);
      s();
      setTimeout(t, 2e4);
    });
  }
}
let xu = null;
let Uw = NC;
const zC = () => !Uw && (!!xu || y4);
async function S4() {
  if (xu) {
    const a = xu;
    xu = null;
    await a.prompt();
    if ((await a.userChoice).outcome === "accepted") {
      Uw = true;
    }
    window.dispatchEvent(new Event("ro-install"));
    return;
  }
  npcDialog(
    translate("Instalar Rune Survivors"),
    translate(
      "En Safari, toca <b>Compartir</b> y luego <b>Añadir a pantalla de inicio</b>. El juego se abrirá a pantalla completa, como una app.",
    ),
    [{ label: translate("Entendido"), primary: true }],
  );
}
function M4() {
  if (!NC) {
    window.addEventListener("beforeinstallprompt", (ev) => {
      ev.preventDefault();
      xu = ev;
      window.dispatchEvent(new Event("ro-install"));
    });
    window.addEventListener("appinstalled", () => {
      Uw = true;
      window.dispatchEvent(new Event("ro-install"));
    });
  }
}
async function $4() {
  const serviceWorker = navigator.serviceWorker,
    e = !!serviceWorker.controller,
    t = await serviceWorker.register("sw.js");
  Mm = t;
  if (t.waiting && e) {
    Nx(t.waiting);
  }
  t.addEventListener("updatefound", () => {
    const installing = t.installing;
    if (installing != null) {
      installing.addEventListener("statechange", () => {
        if (installing.state === "installed" && serviceWorker.controller) {
          Nx(installing);
        }
      });
    }
  });
  let s = false;
  serviceWorker.addEventListener("controllerchange", () => {
    if (!(!e || s)) {
      s = true;
      location.reload();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      t.update().catch(() => {});
    }
  });
  setInterval(() => t.update().catch(() => {}), 15 * 6e4);
  return t;
}
function Nx(a) {
  pf = a;
  if (!Mg()) {
    Bb();
  }
}
let Sy = 0;
function Bb() {
  var el;
  if (
    (clearTimeout(Sy),
    mf.playing() ||
      !((el = document.getElementById("npc-dialog")) != null && el.classList.contains("hidden")))
  ) {
    Sy = window.setTimeout(Bb, 5e3);
    return;
  }
  npcDialog(
    translate("Versión nueva"),
    translate(
      "Hay una versión nueva del juego. Recarga la página para ponerla: se descarga en la portada y vuelves a entrar.",
    ),
    [
      { label: translate("Más tarde"), run: () => (Sy = window.setTimeout(Bb, 10 * 6e4)) },
      { label: translate("Recargar"), primary: true, run: () => location.reload() },
    ],
  );
}
const E4 = 6e4;

export { E4, FC, Ib, Mg, Rb, S4, Vr, b4, ff, v4, zC };
