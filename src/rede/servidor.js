import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { T5, isOfficialHost, mw } from "../seguranca/copia-oficial.js";
import { Sg, Sm, WR, m6 } from "../seguranca/anti-bot.js";
import { D4, GUEST_KEY, GUEST_SESSION_KEY, Kx, Nb, Ob, R4, SESSION_KEY, Ww, zc } from "./manutencao.js";
import { __roGacha, __roOp, __roPS } from "../_ordem/jogo.js";
import { ZY, translate } from "../i18n/traducao.js";
import {
  RX,
  SYNCED_DOC_KEY,
  exportSyncedDocs,
  isCloud,
  isDevMode,
  qX,
  replaceSyncedDocs,
  setAccountKeyPrefix,
} from "../dados/fases-e-save.js";

let $g = () => false;
let gf = 0;
function N4(a) {
  $g = a;
}
let session = null;
let ni = null;
let Yi = null;
function apiBaseUrl() {
  return new URL("api/", document.baseURI).href;
}
class ApiError extends Error {
  constructor(t, s) {
    super(String(s.error ?? t));
    __publicField(this, "code");
    __publicField(this, "status");
    __publicField(this, "body");
    this.status = t;
    this.code = String(s.error ?? "");
    this.body = s;
  }
}
async function apiRequest(a, e, t, s = false) {
  if (!isOfficialHost() && !isCloud()) throw new Error("host");
  const n = {};
  if (t !== undefined) {
    n["content-type"] = "application/json";
  }
  if (session) {
    n["x-session"] = session.token;
  }
  if (zc()) {
    n["x-maint-key"] = zc();
  }
  const o = await WR()(apiBaseUrl() + e, {
      method: a,
      headers: n,
      body: t === undefined ? undefined : JSON.stringify(t),
      keepalive: s,
    }),
    i = await o.json().catch(() => ({}));
  if (!o.ok) throw new ApiError(o.status, i);
  return i;
}
function QC(a) {
  apiRequest("POST", "crash", { ...a, build: `${Nb.date.slice(0, 10)} ${Nb.commit}` }, true).catch(() => {});
}
function ZC(a) {
  return !session || session.guest
    ? null
    : apiRequest("POST", "env", a).then(
        () => true,
        () => false,
      );
}
function qh(a) {
  const e = Number(a.until),
    t = e ? new Date(e).toLocaleString(ZY(), { dateStyle: "medium", timeStyle: "short" }) : "";
  return a.ip && e
    ? translate(
        "Esta conexión está bloqueada hasta el {date}. Tu cuenta no tiene ninguna sanción: entra sin VPN o desde otra red.",
        { date: t },
      )
    : e
      ? translate("Tu cuenta está bloqueada hasta el {date}.", { date: t })
      : translate("Tu cuenta está bloqueada para siempre.");
}
const Hc = (a) => a instanceof ApiError && a.status === 403 && a.code === "banned";
function Zs(a) {
  return a instanceof ApiError
    ? Hc(a)
      ? qh(a.body)
      : ({
          taken: translate("Ese usuario ya existe."),
          offensive: translate("Ese nombre no está permitido."),
          maintenance: translate(
            "El servidor está en mantenimiento por una actualización. Vuelve en unos minutos.",
          ),
          wrong: translate("Usuario o contraseña incorrectos."),
          wrongAnswers:
            Number(a.body.left) > 1
              ? translate("Usuario o respuestas incorrectos. Te quedan {n} intentos esta semana.", {
                  n: Number(a.body.left),
                })
              : Number(a.body.left) === 1
                ? translate("Usuario o respuestas incorrectos. Te queda 1 intento esta semana.")
                : translate("Usuario o respuestas incorrectos. No te quedan intentos esta semana."),
          recoverLimit: translate(
            "Has gastado los 3 intentos de la semana. Vuelve a probar a partir del {date}.",
            {
              date: new Date(Number(a.body.until)).toLocaleString(ZY(), {
                dateStyle: "medium",
                timeStyle: "short",
              }),
            },
          ),
          session: translate("La sesión ha caducado. Vuelve a entrar con tu cuenta."),
          declined: translate("Rechazaste las preguntas de seguridad: esta cuenta no las puede tener."),
          ticket: translate("Ha pasado demasiado tiempo. Vuelve a contestar las preguntas."),
          slow: translate("Demasiados intentos. Espera unos minutos."),
          wait: translate("Espera un momento y vuelve a probar."),
          regDay: translate(
            "Desde esta conexión ya se han creado varias cuentas hoy. Vuelve a probar mañana.",
          ),
          tor: translate("No se pueden crear cuentas desde Tor."),
          regClosed: translate(
            "La creación de cuentas está cerrada por un tiempo. Si ya tienes cuenta, puedes entrar con ella.",
          ),
          bad: translate("El usuario lleva de 3 a 16 letras, números o _."),
          tooBig: translate("El guardado es demasiado grande para subirlo."),
        }[a.code] ?? translate("No se pudo conectar con el servidor."))
    : translate("No se pudo conectar con el servidor.");
}
function Eg(a) {
  try {
    const item = localStorage.getItem(a);
    return item ? JSON.parse(item) : null;
  } catch {
    return null;
  }
}
function O4(a) {
  try {
    return localStorage.getItem(a);
  } catch {
    return null;
  }
}
function Gc(a, e) {
  try {
    if (e === null) {
      localStorage.removeItem(a);
    } else {
      localStorage.setItem(a, e);
    }
    return localStorage.getItem(a) === e;
  } catch {
    return false;
  }
}
function zb(a) {
  const e = {};
  try {
    for (const key of Object.keys(localStorage).sort()) {
      if (!key.startsWith(a)) continue;
      const s = key.slice(a.length);
      if (!SYNCED_DOC_KEY.test(s)) continue;
      const item = localStorage.getItem(key);
      if (item !== null) {
        e[s] = item;
      }
    }
  } catch {}
  return e;
}
function Qo(a, e, t) {
  return (session == null ? undefined : session.id) !== a
    ? false
    : (replaceSyncedDocs(t),
      Ua(a, { ...syncState(), rev: e, sent: JSON.stringify(exportSyncedDocs()), wipe: undefined }),
      true);
}
let Ji = { rev: 0, sent: "" };
const syncState = (a) => Ji;
function Ua(a, e) {
  Ji = e;
  tT();
  return true;
}
const Vx = (a) => btoa(String.fromCharCode(...a));
const Wx = (a) => Uint8Array.from(atob(a), (e) => e.charCodeAt(0));
async function eT(a) {
  const e = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`ro-survivors-vault:${a}`));
  return crypto.subtle.importKey("raw", e, "AES-GCM", false, ["encrypt", "decrypt"]);
}
let Su = 0;
function tT() {
  if (!(Su || !session || !isCloud())) {
    Su = window.setTimeout(() => {
      Su = 0;
      Xw();
    }, 250);
  }
}
async function Xw() {
  const a = session;
  if (!(!a || !crypto.subtle))
    try {
      const randomValues = crypto.getRandomValues(new Uint8Array(12)),
        t = new TextEncoder().encode(JSON.stringify({ meta: Ji, doc: exportSyncedDocs() })),
        bytes = new Uint8Array(
          await crypto.subtle.encrypt({ name: "AES-GCM", iv: randomValues }, await eT(a.token), t),
        );
      if (session === a) {
        Gc(Ob(a.id), `${Vx(randomValues)}.${Vx(bytes)}`);
      }
    } catch {}
}
async function aT(a) {
  let e = null,
    t = null;
  const s = O4(Ob(a.id));
  if (s != null && s.startsWith("{")) {
    t = Eg(Ob(a.id));
    e = zb(qX(a.id));
  } else if (s && crypto.subtle)
    try {
      const [n, o] = s.split("."),
        i = await crypto.subtle.decrypt({ name: "AES-GCM", iv: Wx(n) }, await eT(a.token), Wx(o));
      ({ meta: t, doc: e } = JSON.parse(new TextDecoder().decode(i)));
    } catch {}
  for (const key of Object.keys(zb(qX(a.id)))) Gc(qX(a.id) + key, null);
  if (session === a) {
    if (t && e && Number.isInteger(t.rev) && typeof t.sent == "string") {
      replaceSyncedDocs(e);
      Ji = t;
    } else {
      replaceSyncedDocs({});
      Ji = { rev: 0, sent: "" };
    }
    await Xw();
  }
}
function F4(a) {
  if (!session || !isCloud()) return;
  const e = syncState(session.id);
  Ua(session.id, { ...e, drop: [...(e.drop ?? []), a].slice(-100) });
}
function z4() {
  if (!(!session || !isCloud())) {
    Ua(session.id, { ...syncState(session.id), wipe: true });
  }
}
function yf(a) {
  if ((session == null ? undefined : session.id) !== a.id) {
    Yi = null;
    replaceSyncedDocs({});
    Ji = { rev: 0, sent: "" };
  }
  session = a;
  ni = null;
  document.documentElement.classList.toggle("rs-gm", !!a.gm); // conta GM (do dono do jogo): nome dourado
  Gc(a.guest ? GUEST_SESSION_KEY : SESSION_KEY, JSON.stringify(a));
  setAccountKeyPrefix(a.id);
  Sg(a.id);
  window.dispatchEvent(new Event("ro-account"));
}
function Zo() {
  const a = session;
  session = null;
  ni = null;
  replaceSyncedDocs({});
  Ji = { rev: 0, sent: "" };
  Gc(a != null && a.guest ? GUEST_SESSION_KEY : SESSION_KEY, null);
  setAccountKeyPrefix(null);
  Sg(null);
  window.dispatchEvent(new Event("ro-account"));
  if (a && !a.guest) {
    Wr = Yw();
  }
}
function Yw() {
  if (isDevMode() || session) return Promise.resolve();
  const a = Eg(GUEST_SESSION_KEY);
  if (a != null && a.token && Number.isInteger(a.id)) {
    const e = { ...a, guest: true };
    session = e;
    setAccountKeyPrefix(e.id);
    Sg(e.id);
    return aT(e)
      .then(syncFromServer)
      .catch((t) => {
        if (session === e && t instanceof ApiError && (t.status === 401 || Hc(t))) {
          Zo();
          if (Hc(t)) {
            alert(qh(t.body));
          }
        }
      });
  }
  return Promise.resolve();
}
function H4() {
  if (!(isDevMode() || session)) {
    Wr = Yw();
  }
  return Wr;
}
function sT() {
  var a;
  return !!(session != null && session.guest) || !!((a = Eg(GUEST_SESSION_KEY)) != null && a.token);
}
function G4() {
  try {
    if (sessionStorage.getItem("ro-survivors.visit")) return;
    sessionStorage.setItem("ro-survivors.visit", "1");
  } catch {}
  let a = false;
  try {
    a = !localStorage.getItem("ro-survivors.visited");
    localStorage.setItem("ro-survivors.visited", "1");
  } catch {}
  const e = new URLSearchParams(location.search);
  let t = "";
  try {
    if (document.referrer && new URL(document.referrer).host !== location.host) {
      t = document.referrer;
    }
  } catch {}
  const n = matchMedia("(display-mode: standalone)").matches
      ? "app"
      : matchMedia("(pointer: coarse)").matches
        ? "mobile"
        : "desktop",
    o = {
      referrer: t,
      ref: e.get("ref") ?? e.get("utm_source") ?? "",
      campaign: e.get("utm_campaign") ?? "",
      lang: navigator.language,
      device: n,
      first: a,
    };
  apiRequest("POST", "visit", o, true).catch(() => {});
}
function loggedAccount() {
  return session && !session.guest ? { id: session.id, name: session.name } : null;
}
function isOnlineAccount() {
  return !!session && !isDevMode();
}
function sessionToken() {
  return session && !session.guest ? session.token : undefined;
}
async function syncFromServer() {
  if (!session) return;
  const a = session,
    e = await apiRequest("GET", "save");
  if (session === a) {
    Gb = e.px === 1;
    ni = e.trade;
    if (e.recovery !== undefined) {
      Yi = e.recovery;
    }
    if ((e.name !== a.name || !!e.gm !== !!a.gm) && !a.guest) {
      yf({ ...a, name: e.name, gm: !!e.gm });
    }
    if (e.rev !== syncState(a.id).rev || !exportSyncedDocs()["account.v1"]) {
      Qo(a.id, e.rev, e.doc);
    }
    if (Array.isArray(e.pending) && e.pending.length) {
      Jw(e.pending);
    }
  }
}
let Hb = [];
let Jw = (a) => {
  Hb.push(...a);
};
function U4(a) {
  Jw = a;
  if (Hb.length) {
    a(Hb.splice(0));
  }
}
let xd = null;
let Qw = false;
let Sd = [];
const K4 = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(8)), (a) => a.toString(16).padStart(2, "0")).join("");
const V4 = /^(run|stages-seen)\.v1\./;
const W4 = 12e4;
let Xx = "";
let lc = {};
let Gb = false;
function X4(a, e) {
  Ub(a, e);
  const t = {};
  for (const key in a) {
    if (a[key] !== lc[key]) {
      t[key] = a[key];
    }
  }
  for (const key in lc) {
    if (!(key in a)) {
      t[key] = null;
    }
  }
  return t;
}
function Ub(a, e) {
  if (e !== Xx) {
    Xx = e;
    try {
      lc = e ? JSON.parse(e) : {};
    } catch {
      lc = {};
    }
  }
  for (const t of new Set([...Object.keys(a), ...Object.keys(lc)]))
    if (a[t] !== lc[t] && !V4.test(t)) return false;
  return true;
}
let Cy = 0;
let Ty = 0;
function Ys(a = false, e = false) {
  if (!session || !isCloud() || Qw) return Promise.resolve();
  if (xd) return xd;
  if ((ka != null && ka.ended && !a) || (e && Date.now() < Ty)) return Promise.resolve();
  const t = session,
    s = exportSyncedDocs(),
    json = JSON.stringify(s),
    o = syncState(t.id);
  if (json === o.sent) {
    if (o.claim) {
      Ua(t.id, { ...o, claim: undefined });
    }
    return Promise.resolve();
  }
  if (e && !o.claim && !o.wipe && Date.now() - gf < W4 && Ub(s, o.sent)) return Promise.resolve();
  const claim = o.claim,
    wipe = o.wipe,
    drop = o.drop ?? [];
  gf = Date.now();
  const c = K4(),
    u = Sd.slice();
  Sd = [...Sd, c].slice(-8);
  const h = lT(),
    m = Gb && !claim && !wipe && o.sent !== "" && Ub(s, o.sent) ? X4(s, o.sent) : null,
    f = {
      rev: o.rev,
      ...(m ? { patch: m } : { doc: s }),
      wid: c,
      lite: true,
      drop,
      ...(u.length ? { mine: u } : {}),
      ...(claim ? { run: claim } : {}),
      ...(wipe ? { wipe } : {}),
      ...(h ? { rk: h } : {}),
    },
    g = m ? JSON.stringify(m).length < 6e4 : json.length < 6e4;
  xd = apiRequest("PUT", "save", f, a && g)
    .then((y) => {
      var v;
      if (session !== t) return;
      Gb = y.px === 1;
      Sd = [];
      Cy = 0;
      Ty = 0;
      if (y.trade) {
        ni = y.trade;
      }
      if (h) {
        Di = Date.now();
      }
      const p = syncState(t.id),
        b = (v = p.drop) == null ? undefined : v.filter((x) => !drop.includes(x));
      Ua(t.id, {
        ...p,
        rev: y.rev,
        sent: json,
        claim: p.claim === claim ? undefined : p.claim,
        wipe: undefined,
        drop: b != null && b.length ? b : undefined,
      });
      if (y.doc) {
        Qo(t.id, y.rev, y.doc);
      }
      if (y.pego) {
        window.dispatchEvent(new Event("rs-trapaca"));
      }
    })
    .catch((y) => {
      if (
        (session === t &&
          (!(y instanceof ApiError) || y.status >= 500) &&
          (Cy++, (Ty = Date.now() + Math.min(6e4, Ww * 2 ** (Cy - 1)) * (0.75 + Math.random() * 0.5))),
        !(!(y instanceof ApiError) || session !== t))
      )
        if ((y.status === 409 && (Sd = []), y.status === 409)) {
          if (
            (session === t && Ua(t.id, { ...syncState(t.id), drop: undefined }),
            !Qo(t.id, Number(y.body.rev), y.body.doc))
          )
            return;
          Mu(
            y.code === "lost"
              ? translate(
                  "A la partida de este dispositivo le faltaba parte de tu cuenta, así que no se ha subido. Se ha cargado la del servidor.",
                )
              : translate(
                  "Tu cuenta se ha usado en otro dispositivo. Se ha cargado su partida más reciente.",
                ),
          );
        } else if (y.status === 401) {
          Zo();
          Mu(translate("La sesión ha caducado. Vuelve a entrar con tu cuenta."));
        } else {
          if (Hc(y)) {
            Zo();
            Mu(qh(y.body));
          }
        }
    })
    .finally(() => (xd = null));
  return xd;
}
function Mu(a) {
  Qw = true;
  window.clearTimeout(Su);
  Su = 0;
  Xw().finally(() => {
    alert(a);
    location.reload();
  });
}
function Y4() {
  return !session || !isCloud() ? true : JSON.stringify(exportSyncedDocs()) === syncState(session.id).sent;
}
function nT() {
  return Ys();
}
function oT() {
  return syncFromServer();
}
let Ay = false;
function Zw() {
  const a = session;
  if (!(!a || Ay)) {
    Ay = true;
    syncFromServer()
      .then(() => {
        if (session === a) {
          Qw = true;
          alert(
            translate(
              "Tu cuenta se ha abierto en otra pestaña. En esta ya no se guarda nada: recárgala si quieres seguir jugando aquí.",
            ),
          );
        }
      })
      .catch((e) => {
        if (session === a) {
          if (e instanceof ApiError && e.status === 401) {
            Zo();
            Mu(
              translate(
                "Has entrado con tu cuenta en otro dispositivo. Vuelve a entrar si quieres jugar aquí.",
              ),
            );
          } else {
            Ay = false;
          }
        }
      });
  }
}
function J4() {
  const a = session;
  if (a) {
    syncFromServer().catch((e) => {
      if (!(session !== a || !Hc(e))) {
        Zo();
        Mu(qh(e.body));
      }
    });
  }
}
function e1(a) {
  try {
    let item = localStorage.getItem(GUEST_KEY);
    if (!item && a) {
      item = Array.from(crypto.getRandomValues(new Uint8Array(16)), (t) =>
        t.toString(16).padStart(2, "0"),
      ).join("");
      localStorage.setItem(GUEST_KEY, item);
    }
    return item && /^[0-9a-f]{32,64}$/.test(item) ? item : null;
  } catch {
    return null;
  }
}
async function iT(a, e) {
  if (isDevMode()) return;
  const t = session ? null : e1(true);
  if (!(!session && !t))
    try {
      if (session) {
        await apiRequest("POST", "name", { char: a, name: e });
      } else {
        await apiRequest("POST", "guest-name", { guest: t, char: a, name: e });
      }
    } catch (err) {
      if (err instanceof ApiError && err.code === "nameTaken")
        throw new Error(translate("Ese nombre ya lo usa otro jugador."));
      if (session || (err instanceof ApiError && err.code === "offensive")) throw new Error(Zs(err));
    }
}
function Q4(a) {
  if (session || isDevMode()) return;
  const e = a.filter((s) => !s.dev).map((s) => ({ id: s.id, name: s.name })),
    t = e1(e.length > 0);
  if (t) {
    apiRequest("POST", "guest-names", { guest: t, chars: e }).catch(() => {});
  }
}
function _h() {
  return session && !session.guest ? ni : null;
}
async function registerRunStart(
  a,
  e = false,
  t = 1,
  s = 0,
  n = "",
  o = false,
  i = "",
  r = false,
  l = 1,
  c = 0,
) {
  if (!session || isDevMode()) return { ok: true, sl: false };
  const u = syncState(session.id);
  if (e && u.run && (u.runStage ?? a) === a)
    return { ok: true, sl: !!u.sl && !!u.runKey, cap: u.cap ?? null, seed: u.seed ?? null };
  const now = Date.now(),
    m = session,
    f = Math.random().toString(36).slice(2, 12).padEnd(6, "0");
  Ua(m.id, {
    ...u,
    run: undefined,
    runStage: a,
    runKey: f,
    sl: o,
    gk: o && i ? i : undefined,
    cap: undefined,
    seed: undefined,
  });
  const g = { stage: a, ended: false };
  ka = g;
  for (let y = 1; y <= bf; y++)
    try {
      const p = await apiRequest("POST", "run", {
        stage: a,
        mult: t,
        key: f,
        bv: Nb.date,
        ...(r ? { easy: true } : {}),
        ...(l > 1 ? { speed: l } : {}),
        ...(c > 0 ? { t3: c } : {}),
        ...(wf && !e ? { inc: true } : {}),
        ...(o ? { sl: true, vd: true, sd: true } : {}),
        ...(o && i ? { party: i } : {}),
        ...(n ? { char: n } : {}),
        ...(e && s > 0 ? { played: Math.round(s + (Date.now() - now) / 1e3) } : {}),
      });
      if (ka !== g || session !== m) return { ok: false, sl: false };
      ka = null;
      if (p.fx === 1) {
        Sm("server");
      } else {
        if (p.fc === 1) {
          m6();
        }
      }
      if (p.inc === 0) {
        wf = false;
      }
      const b = o ? R4(p.cap) : null,
        seed = b && Number.isInteger(p.seed) && p.seed > 0 ? p.seed : null;
      Ua(m.id, { ...syncState(m.id), run: p.run, runStage: a, cap: b ?? undefined, seed: seed ?? undefined });
      Di = 0;
      return { ok: true, sl: o, cap: b, seed, inc: p.used === 1 };
    } catch (err) {
      if (ka !== g || session !== m) return { ok: false, sl: false };
      if (err instanceof ApiError && err.status === 409) break;
      if (err instanceof ApiError && err.status === 426) {
        ka = null;
        Ua(m.id, {
          ...syncState(m.id),
          run: undefined,
          runStage: undefined,
          runKey: undefined,
          sl: false,
          gk: undefined,
        });
        return { ok: false, sl: false, old: true };
      }
      if (y < bf) {
        await new Promise((b) => window.setTimeout(b, 2e3 * y));
      }
    }
  ka = null;
  Ua(m.id, {
    ...syncState(m.id),
    run: undefined,
    runStage: undefined,
    runKey: undefined,
    sl: false,
    gk: undefined,
  });
  return { ok: false, sl: false };
}
const bf = 3;
async function claimArenaPrize(a) {
  if (!session || isDevMode()) return null;
  const runKey = syncState(session.id).runKey;
  if (!runKey) return null;
  for (let t = 1; t <= bf; t++)
    try {
      const s = await apiRequest("POST", "arena-prize", { key: runKey, kills: a });
      return s.got === 1 ? "sent" : s.got === 0 ? "had" : null;
    } catch (err) {
      if (err instanceof ApiError && err.status >= 400 && err.status < 500) return null;
      if (t < bf) {
        await new Promise((n) => window.setTimeout(n, 2e3 * t));
      }
    }
  return null;
}
async function askRareSpawn() {
  if (!session || isDevMode()) return false;
  const a = session,
    run = syncState(a.id).run;
  if (!run) return false;
  for (let t = 1, s = 0; t <= Yx; t++)
    try {
      let n = 0;
      const o = await Promise.race([
        apiRequest("POST", "rare", { run }),
        new Promise((i, r) => (n = window.setTimeout(() => r(new Error("timeout")), aB))),
      ]).finally(() => window.clearTimeout(n));
      return session === a && o.rare === true;
    } catch (err) {
      if (err instanceof ApiError && err.status === 425 && ++s <= nB) {
        if ((t--, await new Promise((o) => window.setTimeout(o, sB)), session !== a)) return false;
        continue;
      }
      if (err instanceof ApiError && err.status < 500) return false;
      if (t < Yx) {
        await new Promise((o) => window.setTimeout(o, 1500 * t));
      }
    }
  return false;
}
const Yx = 3;
const aB = 8e3;
const sB = 5e3;
const nB = 12;
function Jx() {
  if (!session || isDevMode()) return null;
  const a = syncState(session.id);
  return a.sl && a.runKey ? { rk: a.runKey, ...(a.run ? { run: a.run } : {}) } : null;
}
async function oB(a) {
  if (!session || isDevMode()) return { s: "open" };
  try {
    return await apiRequest("POST", "op", { op: "runstate", key: a });
  } catch {
    return null;
  }
}
function t1(a, e, t) {
  if (!(!session || isDevMode() || !e)) {
    Ua(session.id, { ...syncState(session.id), run: e, runStage: t, runKey: a, sl: true, gk: undefined });
  }
}
async function iB(a, e) {
  if (!session || isDevMode()) return true;
  const t = session;
  try {
    if ((await Ys(), ih() && !(await a1(rB)))) return false;
    const s = await apiRequest("POST", "run", { stage: a, skip: true, char: e });
    return session !== t
      ? false
      : ((ka = null),
        Ua(t.id, { ...syncState(t.id), run: s.run, runStage: a, runKey: undefined, sl: false }),
        true);
  } catch {
    return false;
  }
}
let ka = null;
function ih() {
  return !session || isDevMode() ? false : !!(ka != null && ka.ended) || !!syncState(session.id).claim;
}
const rB = 8e3;
async function a1(a) {
  const e = Date.now() + a;
  for (;;) {
    if (!ih()) return true;
    if (Date.now() >= e) return false;
    if (((ka != null && ka.ended) || (await Ys(false, true)), !ih())) return true;
    await new Promise((t) => window.setTimeout(t, Ww));
  }
}
function fetchEndless(a) {
  return apiRequest("GET", `endless?char=${encodeURIComponent(a)}`);
}
function lB(a, e) {
  return apiRequest("POST", "endless/upgrade", { char: a, id: e });
}
function cB(a) {
  return apiRequest("POST", "endless/floors/reset", { char: a });
}
function dB(a, e) {
  return apiRequest("POST", "endless/skills", { char: a, skills: e });
}
function uB(a, e) {
  return apiRequest("GET", `ladder?season=${encodeURIComponent(a)}&job=${encodeURIComponent(e)}`);
}
function hB(a) {
  if (!session || isDevMode()) return;
  if (ka && (!a || ka.stage === a)) {
    ka.ended = true;
    return;
  }
  const e = syncState(session.id);
  if (e.run && (!a || !e.runStage || e.runStage === a)) {
    Ua(session.id, { ...e, run: undefined, runStage: undefined, claim: e.run });
  } else {
    if (e.run) {
      Ua(session.id, { ...e, run: undefined, runStage: undefined });
    }
  }
}
let rT = () => null;
function pB(a) {
  rT = a;
}
const mB = 12e4;
let Di = 0;
function lT() {
  var t;
  if (!session) return null;
  const a = syncState(session.id);
  if (!a.sl || !a.runKey) return null;
  const e = rT();
  return e
    ? {
        key: a.runKey,
        kills: e.kills,
        secs: Math.round(e.secs),
        disc: Math.round(e.disc * 1e3) / 1e3,
        ...(e.dr ? { dr: e.dr } : {}),
        ...(e.mh ? { mh: Math.round(e.mh) } : {}),
        ...((t = e.sk) != null && t.length ? { sk: e.sk } : {}),
      }
    : null;
}
function vf() {
  const a = lT();
  if (a) {
    Di = Date.now();
    apiRequest("POST", "op", { op: "tick", rk: a }).catch(() => {
      Di = 0;
    });
  }
}
let Md = 0;
function Qx(a = false) {
  if (a) {
    window.clearTimeout(Md);
    Md = 0;
    return vf();
  }
  if (!Md) {
    Md = window.setTimeout(
      () => {
        Md = 0;
        vf();
      },
      Math.max(3e3, 5e3 - (Date.now() - Di)),
    );
  }
}
const fB = 6 * 36e5;
let up = false;
function rh(a) {
  var t;
  if (!session) return;
  const e = syncState(session.id);
  if (((t = e.late) == null ? undefined : t.rk.key) === a) {
    Ua(session.id, { ...e, late: undefined });
  }
}
async function gB(a, e) {
  try {
    await Ys();
    const t = e.rk,
      s = await apiRequest("POST", "op", {
        op: "loot",
        key: t.key,
        kills: t.kills,
        secs: t.secs,
        disc: t.disc,
        ...(t.dr ? { dr: t.dr } : {}),
        ...(t.sk ? { sk: t.sk } : {}),
      });
    if (session !== a) return;
    Qo(a.id, s.rev, s.doc);
    ni = s.trade;
    rh(t.key);
    const granted = s.granted;
    if (granted && (granted.gear.length || granted.cards.length || granted.eggs.length) && !s.again) {
      Jw([{ stage: e.stage ?? "", granted }]);
    }
  } catch (err) {
    if (session === a && err instanceof ApiError && err.status < 500 && err.status !== 429) {
      rh(e.rk.key);
    }
  }
}
function Kb() {
  const a = session,
    late = a ? syncState(a.id).late : undefined;
  if (!(!a || !late || up)) {
    if (Date.now() - late.at > fB) return rh(late.rk.key);
    if (((up = true), Vb)) {
      up = false;
      return;
    }
    {
      gB(a, late).finally(() => {
        up = false;
      });
      return;
    }
  }
}
if (typeof window < "u") {
  window.setInterval(() => {
    if (Date.now() - Di >= mB) {
      vf();
    }
    if (Ji.late) {
      Kb();
    }
  }, 3e4);
  window.addEventListener("online", () => {
    if (Di === 0 || Date.now() - Di > 1e4) {
      vf();
    }
    Kb();
  });
}
function yB(a, e, t, s, n, o = 0, i) {
  if (!session || isDevMode()) return null;
  const r = syncState(session.id);
  if (!r.sl || !r.runKey) return null;
  const l = {
    key: r.runKey,
    stage: a,
    kills: e,
    secs: Math.round(t),
    disc: Math.round(s * 1e3) / 1e3,
    ...(n ? { dr: n } : {}),
    ...(r.gk ? { gk: r.gk } : {}),
    ...(o ? { mh: Math.round(o) } : {}),
    ...(i != null && i.length ? { sk: i } : {}),
  };
  if (r.late && r.late.rk.key !== r.runKey) {
    Kb();
  }
  const c =
    !r.gk && n
      ? {
          at: Date.now(),
          stage: a,
          rk: { key: r.runKey, kills: e, secs: l.secs, disc: l.disc, dr: n, ...(l.sk ? { sk: l.sk } : {}) },
        }
      : undefined;
  Ua(session.id, { ...r, sl: false, runKey: undefined, gk: undefined, cap: undefined, late: c });
  return l;
}
const bB = 3e4;
const Zx = 3e3;
const vB = { gear: [], cards: [], eggs: [] };
let Vb = false;
async function wB(a) {
  Vb = true;
  try {
    return await kB(a);
  } finally {
    Vb = false;
  }
}
async function kB(a) {
  const e = session;
  if (!e) return null;
  const t = Date.now() + bB;
  for (;;) {
    try {
      await Ys();
      const s = await apiRequest("POST", "op", {
        op: "loot",
        key: a.key,
        kills: a.kills,
        secs: a.secs,
        disc: a.disc,
        ...(a.dr ? { dr: a.dr } : {}),
        ...(a.pt ? { pt: a.pt } : {}),
        ...(a.mh ? { mh: a.mh } : {}),
        ...(a.gs ? { gs: 1 } : {}),
        ...(a.sk ? { sk: a.sk } : {}),
      });
      return session !== e ? null : (Qo(e.id, s.rev, s.doc), (ni = s.trade), rh(a.key), s.granted);
    } catch (err) {
      if (session !== e) return null;
      if (err instanceof ApiError && err.status < 500 && err.status !== 429) {
        rh(a.key);
        return vB;
      }
    }
    if (Date.now() + Zx >= t) return null;
    await new Promise((s) => window.setTimeout(s, Zx));
  }
}
async function xB(a) {
  return (
    await apiRequest("POST", "op", {
      op: "gloot",
      key: a.key,
      kills: a.kills,
      secs: a.secs,
      disc: a.disc,
      ...(a.dr ? { dr: a.dr } : {}),
      ...(a.pt ? { pt: a.pt } : {}),
      ...(a.mh ? { mh: a.mh } : {}),
      ...(a.sk ? { sk: a.sk } : {}),
    })
  ).view;
}
async function e2(a) {
  return (await apiRequest("POST", "op", { op: "gview", gk: a })).view;
}
async function SB(a, e) {
  return (await apiRequest("POST", "op", { op: "gpick", gk: a, picks: e })).view;
}
async function MB(a) {
  if (!session) return null;
  const e = session;
  try {
    await Ys();
    const t = await apiRequest("POST", "op", { op: "gclaim", gk: a });
    return session !== e
      ? null
      : (Qo(e.id, t.rev, t.doc), (ni = t.trade), { granted: t.granted, view: t.view });
  } catch {
    return null;
  }
}
async function serverOp(a, e) {
  if (isDevMode() && /^(j(craft|break|set|unset)|gacha|incense)$/.test(a.op)) return __roOp(a);
  if (!session) throw new Error(translate("No se pudo conectar con el servidor."));
  const t = session;
  await Ys();
  try {
    const s = await apiRequest("POST", "op", a);
    if (session === t) {
      Qo(t.id, s.rev, s.doc);
      ni = s.trade;
    }
    return s;
  } catch (err) {
    throw err instanceof ApiError && err.code === "nothing"
      ? new Error(translate("No hay mejoras que resetear."))
      : e && err instanceof ApiError && err.code === "bad"
        ? new Error(e)
        : new Error(
            err instanceof ApiError && err.code === "missing"
              ? translate("Ya no tienes lo necesario para hacerlo.")
              : Zs(err),
          );
  }
}
async function gachaInfo() {
  if (isDevMode()) return __roGacha({ op: "info" });
  if (!session) throw new Error(translate("No se pudo conectar con el servidor."));
  return (await apiRequest("POST", "op", { op: "gacha" })).gacha;
}
async function gachaRoll(a, e, t = 1) {
  return serverOp({ op: "gacha", ball: a, char: e, count: t });
}
async function gachaCraftIncense(a, e = 1) {
  return serverOp({ op: "incense", ball: a, count: e });
}
let wf = false;
const isIncenseLit = () => wf;
function setIncenseLit(a) {
  wf = a;
}
async function CB(a, e) {
  return (await serverOp({ op: "sell", uids: a, cards: e })).gained;
}
async function TB(a, e) {
  await serverOp({ op: "buy", ore: a, count: e });
}
async function AB(a, e) {
  await serverOp({ op: "buyWeapon", id: a, char: e });
}
async function LB(a) {
  return (await serverOp({ op: "towerReset", char: a })).progress;
}
async function jB(a) {
  return (await serverOp({ op: "refine", uid: a })).ok;
}
const Cg = () => translate("No se ha podido hacer: vuelve a abrir el Joyero e inténtalo de nuevo.");
async function jewelBreak(a) {
  return (await serverOp({ op: "jcraft", spec: a }, Cg())).key;
}
async function jewelCraft(a) {
  return (await serverOp({ op: "jbreak", jewels: a }, Cg())).dust;
}
async function jewelSet(a, e, t) {
  await serverOp({ op: "jset", uid: a, hole: e, key: t }, Cg());
}
async function jewelUnset(a, e) {
  await serverOp({ op: "junset", uid: a, hole: e }, Cg());
}
async function hT() {
  if (!session || !isCloud()) return null;
  try {
    return await apiRequest("GET", "mail");
  } catch {
    return null;
  }
}
function RB() {
  if (session && isCloud()) {
    apiRequest("POST", "mail/read", {}).catch(() => {});
  }
}
async function BB(a) {
  try {
    return await apiRequest("POST", "mail/delete", { id: a });
  } catch (err) {
    throw new Error(Zs(err));
  }
}
async function DB(a) {
  try {
    await serverOp({ op: "mail", id: a });
  } catch (err) {
    throw err instanceof Error && err.message === translate("Ya no tienes lo necesario para hacerlo.")
      ? new Error(translate("Esta carta ya no tiene nada que recoger."))
      : err;
  }
}
async function loadPresets(a) {
  if (isDevMode()) return __roPS(a);
  if (!isOnlineAccount()) return null;
  try {
    return (await apiRequest("GET", `presets?char=${encodeURIComponent(a)}`)).presets;
  } catch {
    return null;
  }
}
async function savePreset(a, e, t) {
  if (isDevMode()) return void __roPS(a, e, t);
  if (t && JSON.stringify(t).length > 4096)
    throw new Error(translate("Este preset es demasiado grande para guardarlo."));
  try {
    await apiRequest("POST", "presets/save", { char: a, slot: e, data: t });
  } catch (err) {
    throw err instanceof ApiError && err.code === "tooBig"
      ? new Error(translate("Este preset es demasiado grande para guardarlo."))
      : err instanceof ApiError && err.code === "full"
        ? new Error(translate("La cuenta ya no tiene sitio para más presets."))
        : err instanceof ApiError && err.code === "bad"
          ? new Error(translate("No se ha podido guardar el preset."))
          : new Error(Zs(err));
  }
}
async function renamePreset(a, e, t) {
  if (isDevMode()) return __roPS(a, e, undefined, t.trim() || null);
  try {
    return (await apiRequest("POST", "presets/rename", { char: a, slot: e, name: t.trim() || null })).name;
  } catch (err) {
    throw err instanceof ApiError && err.code === "bad"
      ? new Error(translate("No se ha podido guardar el preset."))
      : new Error(Zs(err));
  }
}
function forgetPresets(a) {
  if (isDevMode()) {
    __roPS(a, -1);
  }
  if (isOnlineAccount()) {
    apiRequest("POST", "presets/forget", { char: a }).catch(() => {});
  }
}
let Wr = Promise.resolve();
let Wb = null;
function Xb(a, e) {
  window.setTimeout(
    () => {
      if (session !== a || Wb === a) return;
      if ($g()) return Xb(a, e);
      const t = !!exportSyncedDocs()["account.v1"],
        rev = syncState(a.id).rev;
      syncFromServer()
        .then(() => {
          if (session === a) {
            Wb = a;
            if (t && syncState(a.id).rev !== rev) {
              location.reload();
            }
          }
        })
        .catch((n) => {
          if (!(n instanceof ApiError) || n.status >= 500) {
            Xb(a, e + 1);
          }
        });
    },
    Math.min(6e4, 5e3 * 2 ** (e - 1)) * (0.75 + Math.random() * 0.5),
  );
}
function HB() {
  const a = Eg(SESSION_KEY);
  if (a != null && a.token && Number.isInteger(a.id) && a.name) {
    session = a;
    setAccountKeyPrefix(a.id);
    Sg(a.id);
    Wr = aT(a)
      .then(syncFromServer)
      .then(() => {
        Wb = a;
      })
      .catch((e) => {
        if (!(e instanceof ApiError) || e.status >= 500) {
          Xb(a, 1);
        }
        if (e instanceof ApiError && e.status === 401) {
          Zo();
        } else {
          if (Hc(e)) {
            Zo();
            alert(qh(e.body));
          }
        }
      });
  } else {
    Wr = Yw();
  }
  window.setInterval(() => {
    if (!($g() && Date.now() - gf < D4)) {
      Ys(false, true);
    }
  }, Ww);
  window.addEventListener("pagehide", () => void Ys(true));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      Ys(true);
    }
  });
}
function $d() {
  return Wr;
}
const pT = 12e4;
const GB = 10 * 6e4;
let xc = false;
let dr = 0;
const UB = 3e4;
async function KB(a = false) {
  if (!session || session.guest) return { ok: true };
  try {
    const e = await apiRequest("POST", "enter", {});
    dr = 0;
    if ("ok" in e) {
      xc = true;
    }
    return e;
  } catch (err) {
    if (err instanceof ApiError && err.status < 500) {
      dr = 0;
      xc = true;
      return { ok: true };
    }
    if (err instanceof ApiError && !a) {
      const now = Date.now();
      if (!dr) dr = now;
      else if (now - dr >= UB) {
        dr = 0;
        xc = true;
        return { ok: true };
      }
    } else dr = 0;
    return { offline: true };
  }
}
function VB() {
  if (!xc || !session || document.hidden) return;
  const a = $g();
  if (!((!a && Date.now() - mw > GB) || Date.now() - gf < pT)) {
    apiRequest("POST", "enter", a ? { beat: true, run: true } : { beat: true }).catch(() => {});
  }
}
{
  const a = T5;
  window.addEventListener("pointerdown", a, { passive: true, capture: true });
  window.addEventListener("keydown", a, { passive: true, capture: true });
  window.addEventListener("pointermove", a, { passive: true, capture: true });
  window.addEventListener("wheel", a, { passive: true, capture: true });
  window.setInterval(VB, pT);
}
function WB() {
  if (xc) {
    xc = false;
    if (session && !session.guest) {
      apiRequest("POST", "enter", { leave: true }).catch(() => {});
    }
  }
}
function XB() {
  return Date.now() - mw;
}
RX(tT);
async function YB(a, e) {
  await mT("login", { name: a, password: e });
}
async function mT(a, e) {
  let t;
  try {
    t = await apiRequest("POST", a, e);
  } catch (err) {
    throw new Error(Zs(err));
  }
  yf({ token: t.token, id: t.id, name: t.name });
  Yi = t.recovery ?? null;
  try {
    await syncFromServer();
  } catch (err) {
    throw (Zo(), new Error(Zs(err)));
  }
}
async function JB(a, e, t, s) {
  if (session != null && session.guest && t) {
    const i = session;
    await Ys().catch(() => {});
    let r;
    try {
      r = await apiRequest("POST", "register", {
        name: a,
        password: e,
        ...(s ? { answers: s } : { declined: true }),
      });
    } catch (err) {
      throw new Error(Zs(err));
    }
    if (session === i) {
      session = null;
    }
    Gc(GUEST_SESSION_KEY, null);
    yf({ token: r.token, id: r.id, name: r.name });
    Qo(r.id, r.rev, r.doc);
    Yi = r.recovery ?? null;
    return;
  }
  const n = t ? zb(Kx) : {};
  let o;
  try {
    const i = t ? e1(false) : null;
    o = await apiRequest("POST", "register", {
      name: a,
      password: e,
      doc: n,
      ...(i ? { guest: i } : {}),
      ...(s ? { answers: s } : { declined: true }),
    });
  } catch (err) {
    throw new Error(Zs(err));
  }
  if (t) for (const i of [...Object.keys(n).map((key) => Kx + key), GUEST_KEY]) Gc(i, null);
  yf({ token: o.token, id: o.id, name: o.name });
  Qo(o.id, o.rev, o.doc);
  Yi = o.recovery ?? null;
}
async function QB(a, e) {
  try {
    return (await apiRequest("POST", "recover/check", { name: a, answers: e })).ticket;
  } catch (err) {
    throw new Error(Zs(err));
  }
}
function ZB(a, e) {
  return mT("recover", { ticket: a, password: e });
}
function eD() {
  return session && !session.guest ? Yi : null;
}
async function tD() {
  try {
    await apiRequest("POST", "questions/decline", {});
  } catch (err) {
    throw new Error(Zs(err));
  }
  Yi = "declined";
}
async function aD(a) {
  try {
    await apiRequest("POST", "questions", { answers: a });
  } catch (err) {
    throw new Error(Zs(err));
  }
  Yi = "set";
}

export {
  $d,
  AB,
  BB,
  CB,
  DB,
  F4,
  G4,
  H4,
  HB,
  J4,
  JB,
  Jx,
  KB,
  LB,
  MB,
  N4,
  Q4,
  QB,
  QC,
  Qx,
  RB,
  SB,
  TB,
  U4,
  WB,
  XB,
  Y4,
  YB,
  Ys,
  ZB,
  ZC,
  Zo,
  Zw,
  _h,
  a1,
  aD,
  apiBaseUrl,
  apiRequest,
  askRareSpawn,
  cB,
  claimArenaPrize,
  dB,
  e2,
  eD,
  fetchEndless,
  forgetPresets,
  gachaCraftIncense,
  gachaInfo,
  gachaRoll,
  hB,
  hT,
  iB,
  iT,
  ih,
  isIncenseLit,
  isOnlineAccount,
  jB,
  jewelBreak,
  jewelCraft,
  jewelSet,
  jewelUnset,
  lB,
  loadPresets,
  loggedAccount,
  nT,
  oB,
  oT,
  pB,
  registerRunStart,
  renamePreset,
  sT,
  savePreset,
  session,
  sessionToken,
  setIncenseLit,
  t1,
  tD,
  uB,
  wB,
  xB,
  yB,
  z4,
};
