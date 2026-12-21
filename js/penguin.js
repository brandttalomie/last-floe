import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { COLORS } from './config.js?v=10';

const lerp = (a, b, t) => a + (b - a) * t, cl = x => Math.min(1, Math.max(0, x));
const sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
function curve(P, t) {                                      // smooth curve through the points
  let i = 0; while (i < P.length - 2 && t > P[i + 1][0]) i++;
  const p = k => P[Math.min(P.length - 1, Math.max(0, k))], [a, x] = p(i), [b, y] = p(i + 1), [a0, x0] = p(i - 1), [b1, y1] = p(i + 2), h = b - a, k = cl((t - a) / h);
  const m0 = i ? (y - x0) / (b - a0) * h : (y - x), m1 = i < P.length - 2 ? (y1 - x) / (b1 - a) * h : (y - x), k2 = k * k, k3 = k2 * k;
  return x * (2 * k3 - 3 * k2 + 1) + m0 * (k3 - 2 * k2 + k) + y * (3 * k2 - 2 * k3) + m1 * (k3 - k2);
}
// sculpted from an emperor penguin's proportions: height fraction, radius / forward lean
const RAD = [[0, .015], [.02, .17], [.07, .285], [.16, .356], [.28, .392], [.42, .388], [.54, .354], [.64, .3], [.71, .232], [.765, .19], [.81, .182], [.86, .194], [.905, .19], [.945, .158], [.975, .105], [1, .004]];
const FWD = [[0, -.05], [.12, .0], [.3, .05], [.45, .065], [.6, .035], [.72, -.004], [.8, .0], [.88, .03], [1, .03]];
const H = 1.42, NECK = .735;

function skin(t0, t1, U, V) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= U; j++) for (let i = 0; i <= V; i++) {
    const t = lerp(t0, t1, j / U), f = (i / V) * 2 * Math.PI - Math.PI, k = Math.cos(f), s = Math.sin(f), r = Math.max(.002, curve(RAD, t));
    const belly = 1 + .10 * sm(.03, .22, t) * (1 - sm(.45, .68, t)) * Math.max(0, k), back = 1 - .07 * sm(.1, .4, t) * (1 - sm(.6, .75, t)) * Math.max(0, -k);
    const crown = t > .8 ? 1.07 : 1, keel = 1 + .025 * sm(.35, .55, t) * (1 - sm(.6, .7, t)) * Math.pow(Math.max(0, k), 8);
    pos.push(s * r * (t > .78 ? .92 : 1.02), t * H, curve(FWD, t) + k * r * belly * back * crown * keel * .97); uv.push(i / V, t);
  }
  for (let j = 0; j < U; j++) for (let i = 0; i < V; i++) { const a = j * (V + 1) + i, b = a + V + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const n = g.attributes.normal; for (let j = 0; j <= U; j++) { const a = j * (V + 1), b = a + V, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); }
  return g;
}
function paint(g, fn) {
  const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new T.Color();
  for (let i = 0; i < p.count; i++) { fn(c, p.getX(i), p.getY(i), p.getZ(i)); c.toArray(col, i * 3); }
  g.setAttribute('color', new T.BufferAttribute(col, 3)); return g;
}
const dark = new T.Color('#141920'), edge = new T.Color('#2b353f'), pale = new T.Color('#e9ebe8');
function flipper(s) {                                       // long paddle: thick leading edge, thin trailing edge
  const g = new T.SphereGeometry(1, 20, 30), p = g.attributes.position, uv = g.attributes.uv, c0 = [];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = (1 - y) / 2, wide = .118 * (1 - .28 * k) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * k - 1), 5)), .5) / Math.max(.05, Math.sqrt(1 - y * y));
    c0.push(s * x); p.setXYZ(i, x * .03 * (1 + .5 * z) * (1 - .45 * k) + s * .05 * Math.sin(k * 2.7), -k * .7 + .06, z * wide - .13 * k * k + .02 * Math.sin(k * 5)); uv.setXY(i, uv.getX(i) * .3, uv.getY(i) * .5);
  }
  g.computeVertexNormals(); let i = 0;
  return paint(g, (c, x, y, z) => { const o = c0[i++]; c.copy(o > -.12 ? dark : pale); if (o <= -.12) c.lerp(dark, sm(.52, .66, -y) * .8 + sm(.055, .1, Math.abs(z + .13 * y * y)) * .6); else c.lerp(edge, sm(.02, .1, z)); });
}
function beakG() {
  const parts = [], mk = (r, len, drop, y, col, sy) => { const g = new T.ConeGeometry(r, len, 16, 12); g.rotateX(Math.PI / 2); const q = g.attributes.position; for (let i = 0; i < q.count; i++) { const k = (q.getZ(i) + len / 2) / len; q.setXYZ(i, q.getX(i) * .62, q.getY(i) * sy - drop * k * k, q.getZ(i)); } g.translate(0, y, .2 + len / 2); g.computeVertexNormals(); return paint(g, col); };
  parts.push(mk(.05, .34, .055, 1.236, c => c.set('#17181c'), .85));
  parts.push(mk(.04, .28, .03, 1.206, (c, x, y, z) => c.set(z < .42 ? '#d9713a' : '#1a1a1e').lerp(new T.Color('#c65a78'), z < .42 ? .3 * sm(.24, .4, z) : 0), .7));
  return parts;
}
function headGloss() {
  const parts = beakG();
  for (const s of [-1, 1]) { const e = new T.SphereGeometry(.0235, 16, 14); e.scale(.6, 1, 1); e.rotateY(s * .45); e.translate(s * .162, 1.292, .118); parts.push(paint(e, c => c.set('#0a0605'))); }
  const g = mergeGeometries(parts); g.translate(0, -NECK * H, 0); return g;
}
function feet() {
  const parts = [];
  for (const s of [-1, 1]) {
    const pad = new T.SphereGeometry(1, 14, 10); { const p = pad.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * .085, Math.max(-.01, p.getY(i) * .05), p.getZ(i) * .11); } pad.translate(s * .15, .014, .14); pad.computeVertexNormals(); parts.push(paint(pad, c => c.set('#22252b')));
    for (const [a, l] of [[-.36, .17], [0, .205], [.36, .17]]) {
      const toe = new T.CapsuleGeometry(.024, l, 4, 8); toe.rotateX(Math.PI / 2); toe.scale(1, .75, 1); toe.translate(0, .017, l / 2 + .04); toe.rotateY(a + s * .1); toe.translate(s * .15, 0, .14); parts.push(paint(toe, c => c.set('#2a2e35')));
      const claw = new T.ConeGeometry(.013, .06, 6); claw.rotateX(Math.PI / 2 + .3); claw.translate(0, .014, l + .085); claw.rotateY(a + s * .1); claw.translate(s * .15, 0, .14); parts.push(paint(claw, c => c.set('#0c0c0e')));
    }
  }
  const tail = new T.ConeGeometry(.1, .34, 12); tail.scale(1, 1, .32); tail.rotateX(-2.2); tail.translate(0, .1, -.37); parts.push(paint(tail, c => c.copy(dark)));
  return mergeGeometries(parts.map(g => g.index ? g : g));
}
function knit() {
  const n = 128, d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x % 16 / 16, v = ((y + Math.abs(u - .5) * 18) % 10) / 10, k = 120 + 130 * Math.pow(Math.sin(v * Math.PI), .7) * (.45 + .55 * Math.abs(Math.sin(u * Math.PI * 2))) + (Math.sin(x * 12.9 + y * 78.2) * 43758.5 % 1) * 14; const i = (y * n + x) * 4; d[i] = d[i + 1] = d[i + 2] = Math.min(255, k); d[i + 3] = 255; }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(7, 1); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t;
}
function scarf() {
  const wrap = new T.TorusGeometry(.205, .06, 14, 40); { const p = wrap.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), f = 1 + .05 * Math.sin(a * 5 + p.getZ(i) * 30); p.setXYZ(i, x * f, y * f, p.getZ(i) * 1.45 + .012 * Math.sin(a * 3)); } } wrap.rotateX(Math.PI / 2); wrap.translate(0, 1.045, .0);
  const parts = [wrap], tail = (l, x, tilt, z) => {
    const g = new T.BoxGeometry(.125, l, .032, 4, 10, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = .5 - p.getY(i) / l; const t = (1.02 - k * l) / H, r = curve(RAD, t); p.setZ(i, p.getZ(i) + curve(FWD, t) + r * .97 * (1 + .10 * (1 - sm(.45, .68, t))) * Math.cos(Math.min(1, x / r)) + .034 + .008 * Math.sin(k * 9 + x * 20)); p.setX(i, p.getX(i) * (1 + .12 * k)); } g.rotateZ(tilt); g.translate(x, 1.02 - l / 2, z); parts.push(g);
    for (let n = 0; n < 6; n++) { const f = new T.CylinderGeometry(.007, .009, .07, 5); const te = (1.0 - l) / H; f.translate((n - 2.5) * .023, -l / 2 - .03, curve(FWD, te) + curve(RAD, te) * 1.04 + .04); f.rotateZ(tilt); f.translate(x, 1.02 - l / 2, z); parts.push(f); }
  }; tail(.36, .1, .14, 0); tail(.25, .03, -.1, .012);
  const g = mergeGeometries(parts); g.computeVertexNormals(); return g;
}
let K; const TL = new T.TextureLoader();
const tex = (n, srgb) => { const t = TL.load('tex/' + n + '.jpg?v=10'); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; return t; };
function rim(m, k) { m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${k};\n#include <opaque_fragment>`); }; return m; }
function kit() {
  if (K) return K; const kn = knit(), sc = tex('skin_c', 1), sn = tex('skin_n'), g2 = g => { g.translate(0, -NECK * H, 0); return g; }, stoneN = tex('ice_n');
  K = { body: skin(0, NECK + .035, 60, 56), head: g2(skin(NECK - .035, 1, 34, 48)), hg: headGloss(), feet: feet(), fl: [flipper(-1), flipper(1)], scarf: scarf(), ball: new T.IcosahedronGeometry(.36, 4),
    skin: rim(new T.MeshStandardMaterial({ map: sc, normalMap: sn, normalScale: new T.Vector2(.55, .55), roughness: .58 }), '.9'),
    wing: rim(new T.MeshStandardMaterial({ vertexColors: true, normalMap: sn, normalScale: new T.Vector2(.45, .45), roughness: .55, side: T.DoubleSide }), '.8'),
    gloss: new T.MeshStandardMaterial({ vertexColors: true, roughness: .16 }), foot: new T.MeshStandardMaterial({ vertexColors: true, roughness: .5 }),
    ms: COLORS.map(c => rim(new T.MeshStandardMaterial({ color: c, map: kn, bumpMap: kn, bumpScale: 2.2, roughness: .95 }), '1.1')),
    ghost: new T.MeshStandardMaterial({ color: '#bff2ff', emissive: '#5fd4ff', emissiveIntensity: .45, transparent: true, opacity: .34, roughness: .2, depthWrite: false }),
    stone: new T.MeshStandardMaterial({ color: '#8d949b', normalMap: stoneN, normalScale: new T.Vector2(2.2, 2.2), roughness: .92 }),
    mw: new T.MeshStandardMaterial({ color: '#f4f8fc', roughness: .92, normalMap: stoneN, normalScale: new T.Vector2(1.2, 1.2) }) };
  { const p = K.ball.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), s = 1 + .035 * Math.sin(x * 21 + 1) * Math.sin(y * 19) * Math.sin(z * 23 + 2); p.setXYZ(i, x * s, y * s, z * s); } K.ball.computeVertexNormals(); }
  return K;
}
function make(ci, real) {
  const k = kit(), g = new T.Group(), tilt = new T.Group(), head = new T.Group(); g.add(tilt); tilt.add(head); head.position.y = NECK * H; const all = [];
  const m = (a, b, to = tilt) => { const x = new T.Mesh(a, b); x.castShadow = real; x.receiveShadow = real; x.base = b; to.add(x); all.push(x); return x; };
  m(k.body, k.skin); m(k.feet, k.foot); m(k.scarf, k.ms[ci]); m(k.head, k.skin, head); m(k.hg, k.gloss, head);
  const fl = [m(k.fl[0], k.wing), m(k.fl[1], k.wing)]; fl[0].position.set(-.335, .92, .0); fl[1].position.set(.335, .92, .0);
  return { g, tilt, head, fl, all };
}
const wrapA = d => ((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
// One penguin plus its mirror image, which shows through the ice as a real reflection.
export class Penguin {
  constructor(scene, ci) { this.parts = [make(ci, true), make(ci, false)]; this.parts[1].g.scale.y = -1; this.parts.forEach(p => scene.add(p.g)); this.scene = scene; this.x = this.z = this.y = 0; this.yaw = 0; this.lie = 0; this.seed = Math.random() * 99; this.spin = 0; this.hy = 0; this.look = null; this.cheer = 0; this.fx = ''; }
  effect(name) { if (this.fx === name) return; this.fx = name; const mat = name && kit()[name]; this.parts.forEach(p => p.all.forEach((m, i) => { m.material = mat && !(name === 'stone' && i === 2) ? mat : m.base; })); }
  pose(t, dt, vx = 0, vz = 0) {
    const v = Math.hypot(vx, vz), want = v > 1.2 ? 1 : 0; this.lie += (want - this.lie) * Math.min(1, dt * (want ? 13 : 4));
    if (v > .4) this.yaw += wrapA(Math.atan2(vx, vz) - this.yaw) * Math.min(1, dt * 12);
    const still = this.fx === 'stone' ? 0 : 1, s = t * still + this.seed, breathe = Math.sin(s * 1.9) * .009, up = 1 - this.lie, sway = Math.sin(s * .8) * .03 * up, hop = this.cheer ? Math.abs(Math.sin(s * 5)) * .22 : 0;
    // heads turn toward whatever is happening, with the odd idle glance
    let hy = this.look ? cl(Math.abs(wrapA(Math.atan2(this.look[0] - this.x, this.look[1] - this.z) - this.yaw)) / 1.15) * 1.15 * Math.sign(wrapA(Math.atan2(this.look[0] - this.x, this.look[1] - this.z) - this.yaw)) : Math.sin(s * .37) * Math.sin(s * .23 + 2) * 1.1;
    this.hy += (hy * up - this.hy) * Math.min(1, dt * 3.5) * still; const nod = Math.sin(s * .53 + 1) * .07 * up - this.lie * .95, shake = Math.max(0, Math.sin(s * .19) - .985) * 60;
    this.parts.forEach((p, i) => {
      const y = this.y + hop; p.g.position.set(this.x, i ? -y : y, this.z); p.g.rotation.y = this.yaw; if (i) p.g.visible = this.y > -.05 && !this.hidden && this.fx !== 'ghost';
      p.tilt.rotation.set(this.lie * 1.42 + this.spin, 0, sway); p.tilt.position.set(0, this.lie * .38, -this.lie * .62); p.tilt.scale.set(1 + breathe, 1 - breathe * .6, 1 + breathe * 1.3);
      p.head.rotation.set(nod, this.hy + shake * .12 * Math.sin(t * 40), -sway * .8);
      const f = .13 + .05 * Math.max(0, Math.sin(s * 1.3)) + this.lie * .8 + shake * .35 * Math.abs(Math.sin(t * 22)) + (this.cheer ? .9 + .5 * Math.sin(s * 14) : 0); p.fl[0].rotation.z = -f; p.fl[1].rotation.z = f; p.fl[0].rotation.x = p.fl[1].rotation.x = this.lie * .35;
    });
  }
  show(v) { this.hidden = !v; this.parts.forEach(p => p.g.visible = v); }
  dispose() { this.parts.forEach(p => this.scene.remove(p.g)); }
}
export const snowball = () => { const m = new T.Mesh(kit().ball, kit().mw); m.castShadow = true; return m; };
