import * as T from 'three';
import { tex } from './assets.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { COLORS } from './config.js';
import { stand, track3, drop3 } from './batch.js';
export const wrapAng = d => ((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;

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
function flipper(s, a = 18, b = 24) {                                       // long paddle: thick leading edge, thin trailing edge
  const g = new T.SphereGeometry(1, a, b), p = g.attributes.position, uv = g.attributes.uv, c0 = [];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = (1 - y) / 2, wide = .118 * (1 - .28 * k) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * k - 1), 5)), .5) / Math.max(.05, Math.sqrt(1 - y * y));
    c0.push(s * x); p.setXYZ(i, x * .03 * (1 + .5 * z) * (1 - .45 * k) + s * .05 * Math.sin(k * 2.7), -k * .7 + .06, z * wide - .13 * k * k + .02 * Math.sin(k * 5)); uv.setXY(i, uv.getX(i) * .3, uv.getY(i) * .5);
  }
  g.computeVertexNormals(); let i = 0;
  return paint(g, (c, x, y, z) => { const o = c0[i++]; c.copy(o > -.12 ? dark : pale); if (o <= -.12) c.lerp(dark, sm(.52, .66, -y) * .8 + sm(.055, .1, Math.abs(z + .13 * y * y)) * .6); else c.lerp(edge, sm(.02, .1, z)); });
}
function beakG() {                                          // short, slim and hooked, dark brick red with a black tip
  const tip = new T.Color('#120d0c'), parts = [], mk = (r, len, drop, y, base, sy) => { const b = new T.Color(base), g = new T.SphereGeometry(1, 20, 16), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const k = Math.max(0, q.getZ(i)), t = 1 - .62 * k * k; q.setXYZ(i, q.getX(i) * r * t, q.getY(i) * r * sy * t - drop * k * k * k, q.getZ(i) * len); } g.translate(0, y, .185); g.computeVertexNormals(); return paint(g, (c, X, Y, Z) => c.copy(b).lerp(tip, sm(.25, .8, (Z - .185) / len))); };
  parts.push(mk(.038, .165, .028, 1.186, '#6e3324', .9)); parts.push(mk(.031, .135, .004, 1.16, '#87452f', .62)); return parts;
}
const EY = 1.232, EA = .74;
function eyes(kind, d = 1) {                                 // dark eye inside the white ring; "happy" is the eye closed, a pale curve
  const parts = [];
  for (const s of [-1, 1]) {
    const put = g => { g.rotateY(s * EA); g.translate(s * Math.sin(EA) * .186, 0, .03 + Math.cos(EA) * .186); parts.push(g); };
    if (kind === 'happy') { const g = new T.TorusGeometry(.038, .0085, 8, 20, Math.PI); g.scale(1, .8, 1); g.translate(0, -.012, .006); put(paint(g, c => c.set('#eef2f4'))); continue; }
    const ring = new T.TorusGeometry(.0375, .0105, 10 * d | 0, 30 * d | 0); ring.scale(.96, 1.04, .8); ring.translate(0, 0, .001); put(paint(ring, c => c.set('#f3f5f4')));
    const e = new T.SphereGeometry(.0345, 24 * d | 0, 18 * d | 0); e.scale(1, 1.04, .62); put(paint(e, (c, x, y) => { const r = Math.hypot(x, y); c.set('#4b2a18').lerp(new T.Color('#050405'), 1 - sm(.0165, .0195, r)).lerp(new T.Color('#0a0708'), sm(.026, .031, r)); }));
    const h = new T.SphereGeometry(.0068, 10, 8); h.scale(1, 1, .5); h.translate(-.0095, .0125, .0185); put(paint(h, c => c.set('#ffffff')));
  }
  return mergeGeometries(parts);
}
function headGloss() { const g = mergeGeometries(beakG()); g.translate(0, -NECK * H, 0); return g; }

// ---- hats: each one is a single painted shape sitting on the head ------------------
const TOP = .372;
function hat(id, ci) {                                       // every hat is made in its owner's colour
  if (!id || id === 'none') return null; const parts = [], add = (g, col, x = 0, y = 0, z = .03) => { g.translate(x, y, z); parts.push(paint(g, typeof col === 'function' ? col : c => c.set(col))); };
  const M = new T.Color(COLORS[ci]), W = new T.Color('#f4f1ea'), mix = (o, k) => M.clone().lerp(new T.Color(o), k), deep = mix('#05070c', .45), night = mix('#07080c', .82), light = mix('#ffffff', .35), gold = '#c9952e';
  const dome = (r, sy, y0) => { const g = new T.SphereGeometry(r, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2); g.scale(1, sy, 1); g.translate(0, y0, 0); return g; }, tor = (r, t) => new T.TorusGeometry(r, t, 12, 40).rotateX(Math.PI / 2);
  const pom = r => { const g = new T.SphereGeometry(r, 22, 16), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r, k = 1 + .13 * Math.sin(x * 11 + 1) * Math.sin(y * 12) * Math.sin(z * 10 + 2) + .07 * Math.sin(x * 23 + z * 19); p.setXYZ(i, x * r * k, y * r * k, z * r * k); } g.computeVertexNormals(); return g; };
  if (id === 'beanie') { add(dome(.196, .98, .235), (c, x, y) => c.copy(Math.sin(y * 62) > .55 ? W : M)); add(tor(.19, .031).scale(1, 1.45, 1), deep, 0, .24); add(pom(.052), W, 0, .458); }
  if (id === 'santa') { const g = new T.ConeGeometry(.185, .36, 30, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = (p.getY(i) + .18) / .36, f = 1 + .05 * Math.sin(k * 16) * (1 - k); p.setX(i, p.getX(i) * f + .20 * k * k); p.setZ(i, p.getZ(i) * f); p.setY(i, p.getY(i) - .10 * k * k * k); } g.computeVertexNormals(); add(g, M, 0, .43); add(tor(.186, .042), W, 0, .255); add(pom(.052), W, .205, .515); }
  if (id === 'bow') { for (const s of [-1, 1]) { const g = new T.SphereGeometry(.085, 20, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = Math.abs(p.getX(i)) / .085, q = s * p.getX(i) < 0 ? 1 - .55 * k : 1; p.setY(i, p.getY(i) * .8 * q); p.setZ(i, p.getZ(i) * .42 * q); } g.computeVertexNormals(); g.rotateZ(s * .32); add(g, (c, x, y) => c.copy(M).lerp(deep, .5 * Math.max(0, Math.sin(y * 160)) ** 6), s * .083, .378, .07); } add(new T.SphereGeometry(.031, 14, 12), deep, 0, .372, .092); }
  if (id === 'party') { add(new T.ConeGeometry(.115, .33, 30, 24), (c, x, y) => c.copy(Math.sin(y * 52) > .1 ? M : W), 0, .485); add(pom(.04), W, 0, .652); }
  if (id === 'prop') { add(dome(.194, .8, .245), (c, x, y, z) => c.copy(Math.floor((Math.atan2(z - .03, x) / Math.PI + 1) * 3 + .001) % 2 ? M : W)); add(new T.CylinderGeometry(.19, .2, .018, 28, 1).scale(1, 1, .8), deep, 0, .25, .14); add(new T.CylinderGeometry(.009, .009, .07, 8), '#8a8f96', 0, .43); }
  if (id === 'phones') { add(new T.TorusGeometry(.205, .018, 10, 34, Math.PI), '#202329', 0, .19); for (const s of [-1, 1]) { const g = new T.CylinderGeometry(.07, .064, .05, 26); g.rotateZ(Math.PI / 2 * -s); add(g, M, s * .205, .19); const q = new T.TorusGeometry(.052, .017, 10, 26).rotateY(Math.PI / 2); add(q, '#17191e', s * .185, .19); } }
  if (id === 'top') { add(new T.CylinderGeometry(.225, .225, .016, 40), night, 0, .30); add(new T.TorusGeometry(.225, .009, 8, 44).rotateX(Math.PI / 2), night, 0, .30); add(new T.CylinderGeometry(.152, .134, .25, 40), night, 0, .43); add(new T.CylinderGeometry(.1405, .1375, .055, 40), M, 0, .34); }
  if (id === 'viking') { add(dome(.198, .85, .24), mix('#8f979f', .35)); add(tor(.195, .021), gold, 0, .245); const strap = new T.TorusGeometry(.2, .013, 8, 30, Math.PI).scale(1, .86, 1).rotateY(Math.PI / 2); add(strap, gold, 0, .24); for (const s of [-1, 1]) { const g = new T.ConeGeometry(.045, .22, 16, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = (p.getY(i) + .11) / .22; p.setX(i, p.getX(i) + s * -.09 * k * k); } g.computeVertexNormals(); g.rotateZ(-s * .85); add(g, '#e6d8b8', s * .24, .345); } }
  if (id === 'crown') { add(new T.CylinderGeometry(.155, .145, .07, 36, 1), gold, 0, .345); add(dome(.142, .55, .355), M); for (let n = 0; n < 6; n++) { const a = n / 6 * 6.283; add(new T.ConeGeometry(.042, .11, 10), gold, Math.cos(a) * .137, .42, .03 + Math.sin(a) * .137); add(new T.SphereGeometry(.019, 12, 10), light, Math.cos(a) * .137, .482, .03 + Math.sin(a) * .137); } }
  const g = mergeGeometries(parts); if (id !== 'phones') { g.translate(0, -.24, 0); g.rotateX(-.13); g.translate(0, .24 + ({ beanie: .052, santa: .052, prop: .05, viking: .045, crown: -.012, bow: -.01 }[id] || 0), -.008); } return g;
}
const propeller = ci => { const g = new T.SphereGeometry(1, 14, 8); g.scale(.17, .008, .03); return paint(g, c => c.set(COLORS[ci]).lerp(new T.Color('#fff'), .25)); };
function swimRing(col) { const g = new T.TorusGeometry(.4, .125, 14, 44); g.rotateX(Math.PI / 2); const a = new T.Color(col), w = new T.Color('#fffaf0'); return paint(g, (c, x, y, z) => c.copy(Math.sin(Math.atan2(z, x) * 5) > 0 ? a : w)); }
function star() { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .035 : .08, a = i / 10 * 6.283 + Math.PI / 2; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return new T.ShapeGeometry(s); }
function feet() {
  const parts = [];
  for (const s of [-1, 1]) {
    const pad = new T.SphereGeometry(1, 14, 10); { const p = pad.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * .085, Math.max(-.01, p.getY(i) * .05), p.getZ(i) * .11); } pad.translate(s * .15, .014, .14); pad.computeVertexNormals(); parts.push(paint(pad, c => c.set('#a87a6c')));
    for (const [a, l] of [[-.36, .17], [0, .205], [.36, .17]]) {
      const toe = new T.CapsuleGeometry(.024, l, 4, 8); toe.rotateX(Math.PI / 2); toe.scale(1, .75, 1); toe.translate(0, .017, l / 2 + .04); toe.rotateY(a + s * .1); toe.translate(s * .15, 0, .14); parts.push(paint(toe, (c, x, y, z) => c.set('#c0907f').lerp(new T.Color('#5a3f39'), sm(.03, 0, y) * .6)));
      const claw = new T.ConeGeometry(.013, .06, 6); claw.rotateX(Math.PI / 2 + .3); claw.translate(0, .014, l + .085); claw.rotateY(a + s * .1); claw.translate(s * .15, 0, .14); parts.push(paint(claw, c => c.set('#1b1615')));
    }
  }
  const tail = new T.ConeGeometry(.1, .34, 12); tail.scale(1, 1, .32); tail.rotateX(-2.2); tail.translate(0, .1, -.37); parts.push(paint(tail, c => c.copy(dark)));
  return mergeGeometries(parts.map(g => g.index ? g : g));
}
function knit(pat) {
  const n = 128, d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x % 16 / 16, v = ((y + Math.abs(u - .5) * 18) % 10) / 10, k = 120 + 130 * Math.pow(Math.sin(v * Math.PI), .7) * (.45 + .55 * Math.abs(Math.sin(u * Math.PI * 2))) + (Math.sin(x * 12.9 + y * 78.2) * 43758.5 % 1) * 14; const i = (y * n + x) * 4; const X = x / n, Y = y / n, lit = pat === 'stripe' ? (Math.floor(X * 4) % 2) : pat === 'dots' ? (Math.hypot((X * 4) % 1 - .5, (Y * 2) % 1 - .5) < .27) : pat === 'check' ? (Math.floor(X * 4) + Math.floor(Y * 2)) % 2 : 0; d[i] = d[i + 1] = d[i + 2] = Math.min(255, k); d[i + 3] = lit ? 0 : 255; }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(7, 1); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t;
}
function scarf(d = 1) {
  const wrap = new T.TorusGeometry(.205, .06, 12 * d | 0, 36 * d | 0); { const p = wrap.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), f = 1 + .05 * Math.sin(a * 5 + p.getZ(i) * 30); p.setXYZ(i, x * f, y * f, p.getZ(i) * 1.45 + .012 * Math.sin(a * 3)); } } wrap.rotateX(Math.PI / 2); wrap.translate(0, 1.045, .0);
  const parts = [wrap], tail = (l, x, tilt, z) => {
    const g = new T.BoxGeometry(.125, l, .032, 4, 8, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = .5 - p.getY(i) / l; const t = (1.02 - k * l) / H, r = curve(RAD, t); p.setZ(i, p.getZ(i) + curve(FWD, t) + r * .97 * (1 + .10 * (1 - sm(.45, .68, t))) * Math.cos(Math.min(1, x / r)) + .034 + .008 * Math.sin(k * 9 + x * 20)); p.setX(i, p.getX(i) * (1 + .12 * k)); } g.rotateZ(tilt); g.translate(x, 1.02 - l / 2, z); parts.push(g);
    if (d === 1) for (let n = 0; n < 6; n++) { const f = new T.CylinderGeometry(.007, .009, .07, 5); const te = (1.0 - l) / H; f.translate((n - 2.5) * .023, -l / 2 - .03, curve(FWD, te) + curve(RAD, te) * 1.04 + .04); f.rotateZ(tilt); f.translate(x, 1.02 - l / 2, z); parts.push(f); }
  }; tail(.36, .1, .14, 0); tail(.25, .03, -.1, .012);
  const g = mergeGeometries(parts); g.computeVertexNormals(); return g;
}
let K;
function rim(m, k) { m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${k};\n#include <opaque_fragment>`); }; return m; }
function kit() {
  if (K) return K; const sc = tex('skin_c', 1), sn = tex('skin_n'), g2 = g => { g.translate(0, -NECK * H, 0); return g; }, stoneN = tex('ice_n');
  K = { body: { hi: skin(0, NECK + .035, 44, 44), lo: skin(0, NECK + .035, 20, 22) }, head: { hi: g2(skin(NECK - .035, 1, 28, 38)), lo: g2(skin(NECK - .035, 1, 15, 22)) }, hg: headGloss(), feet: feet(), fl: [-1, 1].map(n => ({ hi: flipper(n), lo: flipper(n, 8, 10) })), scarf: { hi: scarf(), lo: scarf(.55) }, eye: { hi: eyes(), lo: eyes('', .5) }, happy: eyes('happy'), prop: {}, star: star(), rings: COLORS.map(swimRing), hats: {}, pats: {},
    mstar: new T.MeshBasicMaterial({ color: '#ffd83d', side: T.DoubleSide, toneMapped: false }), ring: new T.MeshStandardMaterial({ vertexColors: true, roughness: .28 }), cloth: new T.MeshStandardMaterial({ vertexColors: true, roughness: .55 }), wool: rim(new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, bumpMap: knit('solid'), bumpScale: 2.6 }), '.7'), ball: new T.IcosahedronGeometry(.36, 4),
    skin: rim(new T.MeshStandardMaterial({ map: sc, normalMap: sn, normalScale: new T.Vector2(.55, .55), roughness: .6 }), '1.1'),
    wing: rim(new T.MeshStandardMaterial({ vertexColors: true, normalMap: sn, normalScale: new T.Vector2(.45, .45), roughness: .55, side: T.DoubleSide }), '.8'),
    gloss: new T.MeshStandardMaterial({ vertexColors: true, roughness: .16 }), foot: new T.MeshStandardMaterial({ vertexColors: true, roughness: .5 }),
    ghost: new T.MeshStandardMaterial({ color: '#bff2ff', emissive: '#5fd4ff', emissiveIntensity: .45, transparent: true, opacity: .34, roughness: .2, depthWrite: false }),
    stone: new T.MeshStandardMaterial({ color: '#8d949b', normalMap: stoneN, normalScale: new T.Vector2(2.2, 2.2), roughness: .92 }),
    mw: new T.MeshStandardMaterial({ color: '#f4f8fc', roughness: .92, normalMap: stoneN, normalScale: new T.Vector2(1.2, 1.2) }) };
  { const p = K.ball.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), s = 1 + .035 * Math.sin(x * 21 + 1) * Math.sin(y * 19) * Math.sin(z * 23 + 2); p.setXYZ(i, x * s, y * s, z * s); } K.ball.computeVertexNormals(); }
  return K;
}
function scarfMat(ci, pat) {
  const k = kit(), key = ci + pat; if (k.pats[key]) return k.pats[key]; const t = k.pats['t' + pat] ||= knit(pat), m = new T.MeshStandardMaterial({ color: COLORS[ci], map: t, bumpMap: t, bumpScale: 2.2, roughness: .95 });
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;'); }; return k.pats[key] = m;
}
const LIFT = .05;                                          // keeps a sliding belly on the ice, not in it
const HS = 1.2;                                             // a touch more head than a real one, so faces still read from across the ice
function make(ci, look) {
  const k = kit(), g = new T.Group(), tilt = new T.Group(), torso = new T.Group(), head = new T.Group(); g.add(tilt); tilt.add(torso, head); torso.scale.set(1.02, .9, 1.02); head.position.y = .925; head.scale.setScalar(HS); const all = [];
  const m = (a, b, to = torso, o = {}) => { const x = stand(a, b, { receive: true, ...o }); x.base = b; to.add(x); all.push(x); return x; }, big = { cast: true, mirror: true };
  m(k.body, k.skin, torso, big); m(k.feet, k.foot).scale.set(1.12, 1.3, 1.12); m(k.scarf, scarfMat(ci, look.p || 'solid'), torso, { mirror: true }).scale.set(1.12, 1, 1.12); m(k.head, k.skin, head, big); m(k.hg, k.gloss, head, { mirror: true });
  const eye = m(k.eye, k.gloss, head, { mirror: true }), happy = m(k.happy, k.gloss, head); eye.position.y = happy.position.y = EY - NECK * H; happy.visible = false;
  const fl = [m(k.fl[0], k.wing, torso, { cast: true }), m(k.fl[1], k.wing, torso, { cast: true })]; fl[0].position.set(-.335, .9, .0); fl[1].position.set(.335, .9, .0); fl.forEach(f => f.scale.set(1.1, .92, 1.1));
  const hg = look.h && look.h !== 'none' ? (k.hats[look.h + ci] ||= hat(look.h, ci)) : null; let prop = null; if (hg) m(hg, ['beanie', 'santa'].includes(look.h) ? k.wool : k.cloth, head, big); if (look.h === 'prop') { prop = m(k.prop[ci] ||= propeller(ci), k.cloth, head); prop.position.set(0, .515, .0); }
  const ring = m(k.rings[ci], k.ring, tilt); ring.position.y = .34; ring.visible = false;
  const stars = new T.Group(); for (let i = 0; i < 4; i++) stars.add(stand(k.star, k.mstar)); stars.position.y = .62; head.add(stars); stars.visible = false;
  return { g, tilt, head, fl, all, eye, happy, ring, prop, stars };
}
// ---- dances: 0 happy, 1 sad, 2 funny. d is seconds since it began. -------------------------------
const st = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); }, arc = (a, b, x) => x > a && x < b ? Math.sin((x - a) / (b - a) * Math.PI) : 0;
export const DANCE = 3.5;
function dance(m, d) {
  const o = { x: 0, y: 0, yaw: 0, roll: 0, pitch: 0, sq: 0, fl: .3, fr: .3, fx: 0, hx: 0, hy: 0, hz: 0, lie: 0, eye: 1, smile: false };
  if (m === 0) {                                              // bouncing on the beat, flippers up, with a jumping spin
    const b = d * 2.2 * Math.PI, hop = Math.abs(Math.sin(b)), spin = arc(1.5, 2.3, d), side = Math.sin(b); o.y = hop * .34 + spin * .55; o.sq = hop < .3 ? -(.3 - hop) * .75 : .07; o.roll = .26 * side * (1 - spin); o.x = .12 * side; o.yaw = 6.28318 * st(1.5, 2.3, d);
    o.fl = 1.75 + .75 * side; o.fr = 1.75 - .75 * side; if (spin) o.fl = o.fr = 2.5; o.hz = -.35 * side; o.hx = -.12; o.smile = true;
  } else if (m === 1) {                                       // head down, sobbing, then flat on the ice having a tantrum
    const sob = Math.sin(d * 14), down = st(1.55, 1.8, d) * (1 - st(2.95, 3.25, d)); o.pitch = .1 * (1 - down); o.hx = .1 + .1 * Math.sin(d * 2.6) - .45 * down + .05 * sob; o.hy = .3 * Math.sin(d * 3.2); o.sq = -.12 + .05 * sob; o.roll = .06 * Math.sin(d * 2.4) + down * .1 * Math.sin(d * 21); o.fl = .06 + down * (1.5 + .8 * Math.sin(d * 21)); o.fr = .06 + down * (1.5 - .8 * Math.sin(d * 21)); o.lie = down; o.eye = .42;
  } else {                                                    // turns round and wiggles its tail, spins on its belly, ta-da
    const wig = 1 - st(1.4, 1.6, d), bel = st(1.42, 1.62, d) * (1 - st(2.6, 2.78, d)), tada = st(2.72, 2.9, d), w = Math.sin(d * 19); o.yaw = Math.PI * st(0, .25, d) + Math.PI * 3 * st(1.45, 2.8, d); o.roll = .36 * w * wig; o.x = -.13 * w * wig; o.y = .08 * Math.abs(w) * wig + .6 * arc(2.66, 3.02, d); o.pitch = .28 * wig; o.lie = bel;
    o.fl = 1.1 * wig + 1.5 * bel + 2.45 * tada; o.fr = o.fl; o.hy = 1.15 * wig * (d % .9 < .45 ? 1 : -1) * st(.2, .35, d); o.hz = .2 * w * wig; o.smile = tada > .5 || (d > .3 && d < 1.4 && d % .9 > .3); o.eye = bel > .5 ? 1.3 : 1; o.hx = -.2 * tada;
  } return o;
}
export class Penguin {
  constructor(ci, look = {}) { this.p = make(ci, look); track3(this.p.g); Object.assign(this, { x: 0, y: 0, z: 0, yaw: 0, lie: 0, seed: Math.random() * 99, spin: 0, hy: 0, look: null, cheer: 0, fx: '', big: 1, bigTo: 1, sq: 0, sv: 0, dizzy: 0, scared: 0, mood: 0, moodT: 0, face: 0, dk: 0, ringOn: false, floating: false }); }
  effect(name) { if (this.fx === name) return; this.fx = name; const mat = name && kit()[name]; this.p.all.forEach((m, i) => { m.mat = mat && !(name === 'stone' && i === 2) ? mat : m.base; }); this.p.g.mirror = name !== 'ghost'; }
  bonk(f) { this.sv -= Math.min(9, f * 1.5); if (f > 4) this.dizzy = Math.min(2.2, f * .22); }
  emote(m, face) { this.mood = m; this.moodT = DANCE; if (face !== undefined) this.face = face; }
  pose(t, dt, vx = 0, vz = 0) {
    const v = Math.hypot(vx, vz), slide = v > 1.2 && !this.floating ? 1 : 0; if (slide && !this.was) this.leap = .3; this.was = slide; this.leap = Math.max(0, (this.leap || 0) - dt); this.lie += (slide - this.lie) * Math.min(1, dt * (slide ? 15 : 4.5));
    if (v > .4) this.yaw += wrapAng(Math.atan2(vx, vz) - this.yaw) * Math.min(1, dt * 12);
    const stone = this.fx === 'stone', still = stone ? 0 : 1, s = t * still + this.seed, flail = this.spin > 0 || this.scared > .5; this.moodT = Math.max(0, this.moodT - dt);
    const on = (this.moodT > 0 || this.cheer) && !stone && !slide && !this.spin ? 1 : 0, D = this.moodT > 0 ? dance(this.mood, DANCE - this.moodT) : dance(0, t % 2.7273); this.dk += ((this.moodT > .25 || (this.cheer && on) ? on : 0) - this.dk) * Math.min(1, dt * 11); const k = this.dk < .004 ? 0 : this.dk, q = 1 - k, lieD = this.floating ? 0 : D.lie * k, L = Math.min(1, this.lie + lieD), up = 1 - L;
    for (let n = 0; n < 2; n++) { this.sv += (-this.sq * 190 - this.sv * 11) * dt / 2; this.sq += this.sv * dt / 2; } this.sq = Math.max(-.42, Math.min(.42, this.sq));          // jelly wobble after a bump
    this.big += (this.bigTo - this.big) * Math.min(1, dt * 7); this.dizzy = Math.max(0, this.dizzy - dt);
    const wad = Math.sin(s * 2.1), breathe = Math.sin(s * 2.1) * .014, sway = (Math.sin(s * 1.05) * .055 + (flail ? Math.sin(t * 24) * .08 : 0) + (this.dizzy ? Math.sin(t * 7) * .16 : 0)) * up * q, hop = Math.pow(Math.max(0, Math.sin(s * .41)), 60) * Math.abs(Math.sin(s * 9)) * .12 * still * up * q;
    let hy = this.look ? T.MathUtils.clamp(wrapAng(Math.atan2(this.look[0] - this.x, this.look[1] - this.z) - this.yaw), -1.2, 1.2) : Math.sin(s * .37) * Math.sin(s * .23 + 2) * .9; this.hy += (hy * up - this.hy) * Math.min(1, dt * 5) * still;
    const nod = Math.sin(s * .53 + 1) * .06 * up * q - L * .9 + D.hx * k, cock = Math.sin(s * .31 + 2) * .16 * up * q, blink = !still || (s * .37) % 1 < .045 || (s * .23 + .4) % 1 < .03 ? .08 : 1 + (D.eye - 1) * k, wide = flail || this.scared ? 1.22 : 1, smile = k > .5 && D.smile && !flail;
    const sc = this.big, Q = this.sq + D.sq * k, sy = 1 + Q * .8 - breathe, sx = 1 - Q * .55 + breathe, yaw = this.yaw + (wrapAng(this.face - this.yaw) + D.yaw) * k, side = D.x * k;
    { const p = this.p;
      p.g.position.set(this.x + Math.cos(yaw) * side, this.y + hop + D.y * k + Math.sin(Math.PI * this.leap / .3) * .16, this.z - Math.sin(yaw) * side); p.g.rotation.y = yaw; p.g.scale.setScalar(sc);
      p.tilt.rotation.set(L * 1.42 + this.spin + D.pitch * k, 0, sway + D.roll * k + this.lie * Math.min(1, v / 5) * Math.sin(t * 9 + this.seed) * .07); p.tilt.position.set(0, L * (.37 + LIFT + Math.max(0, sx - 1) * .5), -L * .55); p.tilt.scale.set(sx, sy, sx);
      p.head.rotation.set(nod, this.hy * q + D.hy * k, cock - sway * .9 + D.hz * k); p.eye.visible = !smile; p.happy.visible = smile; p.eye.scale.set(wide, blink * wide, 1);
      p.all[1].rotation.x = L * 1.25; p.all[2].scale.z = 1.12 - L * .45;                                         // feet trail behind, scarf tucks in
      const f = (.30 + .10 * Math.max(0, wad) * up + this.lie * (.55 + .12 * Math.sin(t * 9 + this.seed)) + (flail ? 1.2 + .8 * Math.sin(t * 34) : 0) + (this.floating ? .5 : 0)) * q, wave = this.floating && Math.sin(s * .5) > .3 ? (1.4 + .4 * Math.sin(t * 11)) * q : 0; p.fl[0].rotation.z = -f - D.fl * k; p.fl[1].rotation.z = f + wave + D.fr * k; p.fl[0].rotation.x = p.fl[1].rotation.x = this.lie * .35;
      p.ring.visible = this.ringOn || this.floating; if (p.prop) p.prop.rotation.y = t * (6 + v * 5); p.stars.visible = this.dizzy > 0; if (this.dizzy) p.stars.children.forEach((x, n) => { const a = t * 5 + n * 1.571; x.position.set(Math.cos(a) * .24, .03 * Math.sin(t * 8 + n), Math.sin(a) * .24); x.rotation.y = t * 4 + n; });
    }
  }
  // What the dance is throwing off right now, if anything.
  bits() { if (this.dk < .5 || this.hidden) return -1; const d = DANCE - this.moodT; return !this.moodT ? (this.cheer ? 0 : -1) : this.mood !== 2 ? this.mood : d > 1.6 && d < 2.6 ? 2 : -1; }
  show(v) { this.hidden = !v; this.p.g.visible = v; }
  dispose() { drop3(this.p.g); }
}
export const snowball = () => { const m = new T.Mesh(kit().ball, kit().mw); m.castShadow = true; return m; };
export const warmMats = () => { const k = kit(); return [k.skin, k.wing, k.gloss, k.foot, k.cloth, k.wool, k.ring, k.ghost, k.stone, k.mstar, k.mw, scarfMat(0, 'solid')]; };
