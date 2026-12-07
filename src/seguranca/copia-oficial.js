import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Group, Mesh, ShaderMaterial, SphereGeometry, qa } from "../../vendor/three/three.core.js";
import { dr } from "../motor/camera.js";

const Ii = (a) => a * (0.5 + Math.random());
const s_ = 60;
const n_ = 62;
const Qk = 120;
const o_ = 240;
const i_ = `
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vP;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    vP = position;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`;
const r_ = `
  uniform float time;
  uniform float fade;
  uniform float flash;
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vP;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  void main() {
    vec3 n = normalize(vN);
    float f = 1.0 - abs(dot(n, normalize(vV)));
    float rim = pow(f, 2.5);
    vec3 dir = normalize(vP);
    // bandas de luz que suben por la esfera
    float bands = pow(0.5 + 0.5 * sin(dir.y * 8.0 - time * 6.0), 5.0) * 0.9;
    // destellos: celdas de la esfera que titilan cada una a su ritmo
    vec3 cell = floor(dir * 9.0);
    float h = hash(cell);
    float tw = pow(max(0.0, sin(time * (5.0 + h * 6.0) + h * 40.0)), 14.0) * step(0.6, h);
    vec3 fp = abs(fract(dir * 9.0) - 0.5);
    // estrella de cuatro puntas: un punto y dos rayas finas
    float star = tw * (max(0.0, 1.0 - length(fp) * 5.0) + max(0.0, 1.0 - fp.x * 14.0 - fp.y * 2.5) * 0.6 + max(0.0, 1.0 - fp.y * 14.0 - fp.x * 2.5) * 0.6);
    vec3 core = vec3(1.0, 0.97, 0.82);
    vec3 edge = vec3(1.0, 0.92, 0.55);
    vec3 col = mix(core, edge, rim) * (rim * 1.6 + bands + 0.18) + vec3(1.0) * (star * 1.6 + flash * 0.8);
    float a = (0.12 + rim * 0.95 + bands * 0.5 + star + flash * 0.5) * fade;
    gl_FragColor = vec4(col * fade, clamp(a, 0.0, 1.0));
  }`;
let Zk = null;
class l_ {
  constructor(e, t) {
    __publicField(this, "mesh", new Group());
    __publicField(this, "ball");
    __publicField(this, "mat");
    __publicField(this, "age", 0);
    __publicField(this, "out", -1);
    __publicField(this, "gone", false);
    this.follow = e;
    this.left = t;
    Zk ?? (Zk = dr(new SphereGeometry(s_, 24, 16)));
    this.mat = new ShaderMaterial({
      vertexShader: i_,
      fragmentShader: r_,
      uniforms: { time: { value: 0 }, fade: { value: 0 }, flash: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: qa,
    });
    this.ball = new Mesh(Zk, this.mat);
    this.ball.renderOrder = 5;
    this.ball.frustumCulled = false;
    this.ball.position.y = n_;
    this.mesh.add(this.ball);
  }
  renew() {
    this.age = 0;
    this.out = -1;
  }
  update(e, t) {
    const s = this.follow();
    if (!s) return true;
    this.mesh.position.copy(t(s.x, s.y));
    const n = e * 1e3,
      uniforms = this.mat.uniforms;
    if (((uniforms.time.value += e), this.out < 0)) {
      this.age += n;
      const r = Math.min(1, this.age / Qk);
      this.ball.scale.setScalar(0.55 + 0.45 * r);
      uniforms.fade.value = r;
      uniforms.flash.value = 1 - r;
      if (this.age >= Qk && this.left() <= 0) {
        this.out = 0;
      }
      return false;
    }
    this.out += n;
    const i = Math.min(1, this.out / o_);
    this.ball.scale.setScalar(1 + i * 0.35);
    uniforms.fade.value = 1 - i;
    return i >= 1;
  }
  dispose() {
    this.gone = true;
    this.mat.dispose();
  }
}
const c_ = [3878155011, 812906656];
function d_(a) {
  let e = 2166136261;
  for (let t = 0; t < a.length; t++) {
    e ^= a.charCodeAt(t);
    e = Math.imul(e, 16777619) >>> 0;
  }
  return e;
}
let uy = null;
function isOfficialHost() {
  if (uy === null) {
    uy = c_.includes(d_(location.hostname)) || !!window.__rsOnline; // versao online (Cloudflare) tambem e a oficial
  }
  return uy;
}
function showUnofficialCopyScreen() {
  document.title = "Rune Survivors";
  document.body.className = "";
  document.body.innerHTML =
    '<div style="min-height:100vh;display:grid;place-items:center;background:#eef3fb;font:600 16px/1.6 system-ui,sans-serif;color:#2b3a55;text-align:center;padding:16px"><div style="max-width:520px;background:#fff;border:1px solid #c9d6ea;border-radius:14px;padding:28px 24px"><h1 style="margin:0 0 8px;color:#3b6cb7">Rune Survivors</h1><p>Esta es una copia no oficial. El juego oficial está en ro-survivors.com.</p><p>This is an unofficial copy. The official game is at ro-survivors.com.</p><p>這是非官方的複製版本。官方遊戲在 ro-survivors.com。</p><a href="https://ro-survivors.com/" style="display:inline-block;margin-top:12px;padding:12px 22px;border-radius:10px;background:#4a86d9;color:#fff;text-decoration:none">ro-survivors.com</a></div></div>';
}
let mw = Date.now();
function T5() {
  mw = Date.now();
}
const bd = ["g", "r", "y", "o", "b"];

export { Ii, T5, bd, isOfficialHost, l_, mw, showUnofficialCopyScreen };
