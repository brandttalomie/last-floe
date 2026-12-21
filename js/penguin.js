import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { COLORS } from './config.js';

const lerp = (a, b, t) => a + (b - a) * t, cl = x => Math.min(1, Math.max(0, x));
const sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const curve = (P, t) => { let i = 0; while (i < P.length - 2 && t > P[i + 1][0]) i++; const [a, x] = P[i], [b, y] = P[i + 1]; const k = cl((t - a) / (b - a)); return lerp(x, y, k * k * (3 - 2 * k) * .5 + k * .5); };
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

// sculpted from an emperor penguin's proportions
const RAD = [[0, .02], [.03, .2], [.1, .325], [.25, .405], [.42, .41], [.58, .355], [.7, .262], [.77, .212], [.82, .2], [.88, .205], [.94, .165], [.975, .1], [1, .005]];
const FWD = [[0, -.03], [.2, .02], [.42, .055], [.62, .03], [.76, 0], [.88, .035], [1, .04]];
const H = 1.42;
const C = h => new T.Color(h);
const black = C('#0d1017'), slate = C('#2a333f'), white = C('#eef1f2'), cream = C('#f6e7b4'), gold = C('#f0a01c');

function body() {
  const U = 56, V = 44, pos = [], col = [], uv = [], idx = [], c = new T.Color();
  for (let j = 0; j <= U; j++) for (let i = 0; i <= V; i++) {
    const t = j / U, f = (i / V) * 2 * Math.PI - Math.PI, a = Math.abs(f), r = curve(RAD, t), k = Math.cos(f);
    const belly = 1 + .07 * sm(.05, .3, t) * (1 - sm(.5, .68, t)) * Math.max(0, k);
    pos.push(Math.sin(f) * r * (t > .78 ? .93 : 1.03), t * H, curve(FWD, t) + k * r * belly * (t < .7 ? .93 : 1.04));
    uv.push(i / V * 5, t * 7);
    const n = (hash(i * 3.1, j * 1.7) - .5) * .09;
    const edge = t < .1 ? 1.75 : t < .66 ? 1.5 - .22 * sm(.2, .6, t) : 1.28;
    c.copy(black).lerp(slate, cl(sm(1.7, 3, a) * (1 - sm(.68, .76, t)) * .85 + n));           // back: blue-grey sheen
    const front = (1 - sm(edge - .09, edge + .09, a + n)) * (1 - sm(.7, .745, t + n * .1));
    const w = white.clone().lerp(cream, sm(.5, .68, t) * .9).multiplyScalar(1 + n * .5 - .1 * (1 - sm(0, .12, t)));
    c.lerp(w, front);
    const ear = sm(.69, .73, t) * (1 - sm(.83, .87, t)) * sm(.95, 1.15, a) * (1 - sm(1.75, 2.0, a));
    c.lerp(gold.clone().lerp(cream, 1 - sm(.7, .77, t)), ear);
    col.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < U; j++) for (let i = 0; i < V; i++) { const a = j * (V + 1) + i, b = a + V + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
function paint(g, fn) {
  const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new T.Color();
  for (let i = 0; i < p.count; i++) { fn(c, p.getX(i), p.getY(i), p.getZ(i)); c.toArray(col, i * 3); }
  g.setAttribute('color', new T.BufferAttribute(col, 3)); return g;
}
function flipper(s) {
  const g = new T.SphereGeometry(1, 18, 20), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), k = (1 - y) / 2;                                   // 0 shoulder, 1 tip
    p.setXYZ(i, p.getX(i) * .032 + s * .035 * Math.sin(k * 3), -k * .66 + .05, p.getZ(i) * (.12 - .035 * k) - .1 * k * k);
  }
  g.computeVertexNormals();
  return paint(g, (c, x, y) => c.copy(s * (x - s * .035 * Math.sin((.05 - y) / .66 * 3)) > -.006 ? black : white));
}
function glossy() {                                                         // beak, eyes, feet
  const beak = new T.ConeGeometry(.052, .33, 14, 8); beak.rotateX(Math.PI / 2); beak.scale(.72, 1, 1);
  const q = beak.attributes.position; for (let i = 0; i < q.count; i++) { const k = (q.getZ(i) + .165) / .33; q.setY(i, q.getY(i) - .05 * k * k); }
  beak.translate(0, 1.225, .345); beak.computeVertexNormals();
  paint(beak, (c, x, y, z) => c.set(y < 1.218 - (z - .18) * .12 && z < .42 ? '#e87f35' : '#15161a'));
  const parts = [beak];
  for (const s of [-1, 1]) {
    const e = new T.SphereGeometry(.024, 12, 10); e.translate(s * .158, 1.265, .165); parts.push(paint(e, c => c.set('#050506')));
    const f = new T.SphereGeometry(1, 16, 10), p = f.attributes.position;
    for (let i = 0; i < p.count; i++) { const z = p.getZ(i), x = p.getX(i), w = .085 * (1 + .45 * z); p.setXYZ(i, x * w, Math.max(-.012, p.getY(i) * .045), z * .17 + (z > .3 ? .035 * Math.cos(x * 9) * z : 0)); }
    f.translate(s * .15, .014, .17); f.computeVertexNormals(); parts.push(paint(f, c => c.set('#23242b')));
  }
  const tail = new T.ConeGeometry(.09, .3, 10); tail.scale(1, 1, .4); tail.rotateX(-2.25); tail.translate(0, .09, -.36); parts.push(paint(tail, c => c.copy(black)));
  return mergeGeometries(parts);
}
function feathers() {                                                       // tiny overlapping-feather bump
  const n = 128, h = (x, y) => { const row = Math.floor(y / 8), u = ((x + (row & 1) * 4) % 8) / 8 - .5, v = (y % 8) / 8; return (1 - 3 * u * u) * v + .25 * hash(x % n, y % n); };
  const d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n + x) * 4; d[i] = 128 + 34 * (h((x + n - 1) % n, y) - h((x + 1) % n, y)); d[i + 1] = 128 + 34 * (h(x, (y + n - 1) % n) - h(x, (y + 1) % n)); d[i + 2] = 250; d[i + 3] = 255; }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(2, 2); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.needsUpdate = true; return t;
}
function knit() {
  const n = 64, d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x % 16 / 16, v = (y + Math.abs(u - .5) * 14) % 8 / 8, k = 150 + 105 * Math.sin(v * Math.PI) * (.6 + .4 * Math.abs(Math.sin(u * Math.PI * 2))); const i = (y * n + x) * 4; d[i] = d[i + 1] = d[i + 2] = k; d[i + 3] = 255; }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(8, 1); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.needsUpdate = true; return t;
}
let K;
function kit() {
  if (K) return K;
  const wrap = new T.TorusGeometry(.215, .062, 12, 32); wrap.rotateX(Math.PI / 2); wrap.scale(1, 1.25, 1.02); wrap.translate(0, 1.035, .012);
  const end = new T.BoxGeometry(.12, .36, .035, 2, 6, 1); { const p = end.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + .1 * (.18 - p.getY(i))); } end.rotateZ(.16); end.translate(.13, .84, .315); end.computeVertexNormals();
  const kn = knit();
  K = { body: body(), gloss: glossy(), fl: [flipper(-1), flipper(1)], scarf: mergeGeometries([wrap, end]), ball: new T.IcosahedronGeometry(.36, 3),
    mb: new T.MeshStandardMaterial({ vertexColors: true, roughness: .62, normalMap: feathers(), normalScale: new T.Vector2(.5, .5) }),
    mg: new T.MeshStandardMaterial({ vertexColors: true, roughness: .26 }),
    ms: COLORS.map(c => new T.MeshStandardMaterial({ color: c, map: kn, bumpMap: kn, bumpScale: 1.5, roughness: .95 })),
    mw: new T.MeshStandardMaterial({ color: '#f4f8fc', roughness: .9 }) };
  return K;
}
function make(ci, shadow) {
  const k = kit(), g = new T.Group(), tilt = new T.Group(); g.add(tilt); const m = (a, b) => { const x = new T.Mesh(a, b); x.castShadow = shadow; x.receiveShadow = shadow; tilt.add(x); return x; };
  m(k.body, k.mb); m(k.gloss, k.mg); m(k.scarf, k.ms[ci]);
  const fl = [m(k.fl[0], k.mb), m(k.fl[1], k.mb)]; fl[0].position.set(-.325, .93, 0); fl[1].position.set(.325, .93, 0);
  return { g, tilt, fl };
}
// One penguin plus its mirror image, which shows through the ice as a real reflection.
export class Penguin {
  constructor(scene, ci) { this.parts = [make(ci, true), make(ci, false)]; this.parts[1].g.scale.y = -1; this.parts.forEach(p => scene.add(p.g)); this.scene = scene; this.x = this.z = this.y = 0; this.yaw = 0; this.lie = 0; this.seed = Math.random() * 99; this.spin = 0; }
  pose(t, dt, vx = 0, vz = 0) {
    const v = Math.hypot(vx, vz), want = v > 1.2 ? 1 : 0; this.lie += (want - this.lie) * Math.min(1, dt * (want ? 13 : 4));
    if (v > .4) { const a = Math.atan2(vx, vz); let d = ((a - this.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; this.yaw += d * Math.min(1, dt * 12); }
    const s = t + this.seed, breathe = Math.sin(s * 1.9) * .008, sway = Math.sin(s * .8) * .025 * (1 - this.lie);
    this.parts.forEach((p, i) => {
      p.g.position.set(this.x, i ? -this.y : this.y, this.z); p.g.rotation.y = this.yaw; if (i) p.g.visible = this.y > -.05 && p.g.parent.visible;
      p.tilt.rotation.set(this.lie * 1.42 + this.spin, 0, sway); p.tilt.position.set(0, this.lie * .36, -this.lie * .62); p.tilt.scale.set(1 + breathe, 1 - breathe, 1 + breathe);
      const f = .17 + .05 * Math.max(0, Math.sin(s * 1.3)) + this.lie * .75; p.fl[0].rotation.z = -f; p.fl[1].rotation.z = f;
    });
  }
  show(v) { this.parts.forEach(p => p.g.visible = v); }
  dispose() { this.parts.forEach(p => this.scene.remove(p.g)); }
}
export const snowball = () => { const m = new T.Mesh(kit().ball, kit().mw); m.castShadow = true; return m; };
