import * as T from 'three';
import { tex } from './assets.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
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
// Cartoon extras, mostly put away: eyebrows, a wailing mouth, tears, crossed-out eyes, and the bones underneath.
const spotEye = (g, s, y = 0, out = 0) => { g.rotateY(s * EA); g.translate(s * Math.sin(EA) * (.186 + out), y, .03 + Math.cos(EA) * (.186 + out)); return g; };
const brow = s => paint(new T.CapsuleGeometry(.0125, .062, 4, 10).rotateZ(Math.PI / 2), c => c.set('#f3f5f4'));
function knockout() { const P = []; for (const s of [-1, 1]) for (const a of [-1, 1]) P.push(paint(spotEye(new T.CapsuleGeometry(.0105, .062, 4, 8).rotateZ(a * Math.PI / 4), s, 0, .012), c => c.set('#f6f8f8'))); return mergeGeometries(P); }
function wail() { const g = new T.SphereGeometry(.05, 20, 14).scale(.86, 1, .5), t = new T.SphereGeometry(.03, 14, 10).scale(1, .55, .5).translate(0, -.022, .014); return mergeGeometries([paint(g, c => c.set('#3a0d10')), paint(t, c => c.set('#e2606a'))]); }
const BONE = '#f3ecd9', bone = (r, l, x, y, z, rx = 0, rz = 0) => { const m = [new T.CapsuleGeometry(r, l, 4, 10)]; for (const e of [-1, 1]) for (const d of [-1, 1]) m.push(new T.SphereGeometry(r * 1.35, 10, 8).translate(d * r * .8, e * (l / 2 + r * .4), 0)); return paint(mergeGeometries(m.map(g => g.index ? g.toNonIndexed() : g)).rotateX(rx).rotateZ(rz).translate(x, y, z), c => c.set(BONE)); };
function skelBody() { const P = []; for (let i = 0; i < 7; i++) P.push(paint(new T.SphereGeometry(.05, 12, 8).scale(1.1, .62, 1).translate(0, .28 + i * .1, -.1 + .06 * Math.sin(i * .5)).toNonIndexed(), c => c.set(BONE))); for (let i = 0; i < 5; i++) { const r = [.17, .23, .25, .23, .17][i]; P.push(paint(new T.TorusGeometry(r, .022, 8, 26, Math.PI * 1.72).rotateZ(Math.PI * 1.64).rotateX(Math.PI / 2).scale(1, 1, .82).translate(0, .42 + i * .095, .07).toNonIndexed(), c => c.set(BONE))); } P.push(paint(new T.TorusGeometry(.13, .038, 10, 22).rotateX(1.25).translate(0, .25, -.03).toNonIndexed(), c => c.set(BONE))); for (const s of [-1, 1]) P.push(bone(.026, .15, s * .14, .13, .05, .2, s * .12), bone(.024, .2, s * .15, .025, .12, Math.PI / 2)); return mergeGeometries(P); }
function skelHead() { const g = new T.SphereGeometry(.185, 28, 22), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < -.05) p.setX(i, p.getX(i) * .82); g.computeVertexNormals(); const P = [paint(g.translate(0, .16, .02).toNonIndexed(), c => c.set(BONE))]; for (const s of [-1, 1]) P.push(paint(spotEye(new T.SphereGeometry(.062, 18, 14).scale(1, 1.06, .4), s, EY - NECK * H, -.004).toNonIndexed(), c => c.set('#1a1412'))); for (const [r, y, l] of [[.04, .165, .17], [.032, .125, .13]]) P.push(paint(new T.ConeGeometry(r, l, 14).rotateX(Math.PI / 2).translate(0, y, .25).toNonIndexed(), c => c.set('#d8c9a4'))); return mergeGeometries(P); }
function skelArm() { return mergeGeometries([bone(.024, .2, 0, -.12, 0), bone(.021, .18, 0, -.37, -.02, .15), ...[-1, 0, 1].map(i => bone(.013, .09, i * .032, -.55, -.05, .25, i * .25))]); }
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
  if (id === 'chef') { add(new T.CylinderGeometry(.185, .19, .15, 36), (c, x, y) => c.copy(y < .285 ? M : W), 0, .3); for (let n = 0; n < 7; n++) { const a = n / 7 * 6.283; add(new T.SphereGeometry(.105, 18, 14), W, Math.cos(a) * .125, .44 + .015 * Math.sin(n * 2), .03 + Math.sin(a) * .125); } add(new T.SphereGeometry(.15, 20, 16), W, 0, .48); }
  if (id === 'cowboy') { const brim = new T.CylinderGeometry(.33, .33, .016, 44, 1), p = brim.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / .33; p.setY(i, p.getY(i) + .13 * x * x * x * x + .03 * Math.abs(x)); p.setX(i, p.getX(i) * .92); } brim.computeVertexNormals(); const hide = mix('#6b4323', .62); add(brim, hide, 0, .27); const cr = new T.CylinderGeometry(.13, .175, .2, 36, 6), q = cr.attributes.position; for (let i = 0; i < q.count; i++) { const k = (q.getY(i) + .1) / .2; q.setY(i, q.getY(i) - .05 * k * Math.exp(-((q.getX(i) / .05) ** 2))); q.setX(i, q.getX(i) * (1 - .12 * k)); } cr.computeVertexNormals(); add(cr, hide, 0, .37); add(new T.CylinderGeometry(.168, .176, .04, 36, 1, true), M, 0, .3); add(new T.SphereGeometry(.022, 12, 8), gold, 0, .305, .205); }
  if (id === 'pirate') { const brim = new T.CylinderGeometry(.3, .3, .018, 48, 1), p = brim.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), e = Math.hypot(p.getX(i), p.getZ(i)) / .3; p.setY(i, p.getY(i) + e * e * (.075 + .085 * Math.cos(3 * a - Math.PI / 2 + Math.PI))); } brim.computeVertexNormals(); add(brim, (c, x, y, z) => c.copy(Math.hypot(x, z - .03) > .275 ? M : night), 0, .27); add(dome(.18, .85, .27), night); add(new T.SphereGeometry(.045, 16, 12).scale(1, .95, .4), W, 0, .345, .2); for (const s of [-1, 1]) { add(new T.SphereGeometry(.0115, 8, 8), '#0a0a0c', s * .017, .35, .219); add(new T.CylinderGeometry(.009, .009, .13, 6).rotateZ(s * .95), W, 0, .305, .205); } }
  if (id === 'wizard') { const g = new T.ConeGeometry(.17, .5, 34, 18), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = (p.getY(i) + .25) / .5; p.setX(i, p.getX(i) * (1 + .05 * Math.sin(k * 24)) - .13 * k * k * k); p.setZ(i, p.getZ(i) * (1 + .05 * Math.sin(k * 24)) - .05 * k * k); } g.computeVertexNormals(); const robe = mix('#0b0a26', .5); add(g, robe, 0, .5); add(new T.CylinderGeometry(.3, .31, .016, 44), robe, 0, .262); add(new T.CylinderGeometry(.163, .172, .045, 34, 1, true), gold, 0, .292); for (let n = 0; n < 9; n++) { const a = n * 2.4, h = .36 + n * .032, q = .172 * (1 - (h - .25) / .5) + .006; add(new T.OctahedronGeometry(.017), '#ffe27a', Math.cos(a) * q - .13 * ((h - .25) / .5) ** 3, h, .03 + Math.sin(a) * q); } }
  if (id === 'shark') { const skin = mix('#5d7384', .55), g = new T.SphereGeometry(.235, 36, 24, 0, Math.PI * 2, 0, Math.PI * .56), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i) / .235; p.setZ(i, p.getZ(i) * (z > 0 ? 1.28 : 1.1)); p.setY(i, p.getY(i) * (.98 - .2 * Math.max(0, z))); } g.computeVertexNormals(); add(g, skin, 0, .235); const fin = new T.ConeGeometry(.085, .2, 4).scale(.25, 1, 1); fin.rotateX(-.45); add(fin, skin, 0, .52, -.05); for (const s of [-1, 1]) { add(new T.SphereGeometry(.03, 14, 10), W, s * .165, .345, .15); add(new T.SphereGeometry(.016, 10, 8), '#0a0a0c', s * .181, .35, .17); } for (let n = 0; n < 15; n++) { const a = -.35 + n / 14 * 3.84; add(new T.ConeGeometry(.021, .062, 6).rotateX(Math.PI), '#ffffff', Math.cos(a) * .218, .178, .03 + Math.sin(a) * (Math.sin(a) > 0 ? .285 : .24)); } }
  if (id === 'halo') { add(new T.TorusGeometry(.17, .024, 14, 48).rotateX(Math.PI / 2).rotateZ(.1), '#ffd96b', 0, .56); add(new T.TorusGeometry(.17, .012, 8, 48).rotateX(Math.PI / 2).rotateZ(.1), light, 0, .572); }
  const g = weld(parts); if (id !== 'phones') { g.translate(0, -.24, 0); g.rotateX(-.13); g.translate(0, .24 + ({ beanie: .052, santa: .052, prop: .05, viking: .045, crown: -.012, bow: -.01, chef: .02, cowboy: .035, pirate: .035, wizard: .035, shark: .01 }[id] || 0), -.008); } return g;
}
const weld = P => mergeGeometries(P.some(g => !g.index) ? P.map(g => g.index ? g.toNonIndexed() : g) : P);
// Gear is worn on the face or the back.
function gear(id, ci) {
  if (!id || id === 'none') return null; const parts = [], add = (g, col, x = 0, y = 0, z = 0) => { g.translate(x, y, z); parts.push(paint(g, typeof col === 'function' ? col : c => c.set(col))); }, M = new T.Color(COLORS[ci]), W = new T.Color('#f6f4ee'), mix = (o, k) => M.clone().lerp(new T.Color(o), k), deep = mix('#05070c', .5), can = (r1, r2, h, ...a) => new T.CylinderGeometry(r1, r2, h, 26, ...a);
  if (id === 'shades') { for (const s of [-1, 1]) { const f = new T.TorusGeometry(.06, .0125, 10, 30), l = new T.SphereGeometry(.06, 22, 14).scale(1, 1, .3); for (const g of [f, l]) { g.scale(1.12, .95, 1); g.rotateY(s * .68); g.translate(s * .127, .19, .188); } add(f, M); add(l, '#07080b'); const arm = new T.BoxGeometry(.012, .016, .2); arm.rotateY(s * .12); add(arm, M, s * .2, .2, .06); } const br = new T.TorusGeometry(.062, .011, 8, 16, Math.PI); add(br, M, 0, .185, .232); }
  if (id === 'pack') { const b = new RoundedBoxGeometry(.4, .46, .22, 4, .08); add(b, M, 0, .62, -.43); add(new RoundedBoxGeometry(.3, .2, .1, 3, .04), deep, 0, .52, -.56); add(new RoundedBoxGeometry(.42, .13, .24, 3, .06), mix('#fff', .25), 0, .82, -.43); add(new T.SphereGeometry(.022, 10, 8), '#d9b24a', 0, .56, -.615); for (const s of [-1, 1]) { const st = new T.TorusGeometry(.24, .024, 8, 26, Math.PI * 1.1); st.rotateY(Math.PI / 2); st.rotateX(-.1); add(st, deep, s * .2, .73, -.14); } }
  if (id === 'cape') { const U = 26, V = 16, g = new T.PlaneGeometry(1, 1, U, V), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) * 2, v = .5 - p.getY(i), h = .97 - v * .88, a = u * (1.12 + .25 * v), q = .235 + .3 * Math.pow(v, .55) + .035 * Math.sin(u * 13) * v; p.setXYZ(i, Math.sin(a) * q, h, -Math.cos(a) * q * 1.02 - .01); } g.computeVertexNormals(); add(g, (c, x, y) => c.copy(M).lerp(W, y < .14 ? .8 : 0)); add(new T.TorusGeometry(.235, .03, 8, 34).rotateX(Math.PI / 2), mix('#fff', .3), 0, .965); }
  if (id === 'shell') { const g = new T.SphereGeometry(.42, 84, 60), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i); p.setXYZ(i, p.getX(i) * .93, p.getY(i) * 1.02, z > 0 ? z * .1 : z * .72); } g.computeVertexNormals(); add(g, (c, x, y, z) => { const a = Math.atan2(y - .56, x), r = Math.hypot(x, y - .56), seam = r < .17 ? Math.abs(r - .16) < .012 : Math.abs(Math.sin(a * 3)) < .07 || Math.abs(r - .33) < .014; c.copy(seam ? deep : M).lerp(W, seam ? 0 : .12 * (r < .16 ? 1 : 0)); }, 0, .56, -.24); add(new T.TorusGeometry(.4, .04, 12, 46).scale(.95, 1.03, 1), '#e9dcae', 0, .56, -.225); }
  if (id === 'jet') { for (const s of [-1, 1]) { add(can(.1, .1, .4), M, s * .125, .62, -.44); add(new T.SphereGeometry(.1, 22, 12, 0, 6.2832, 0, 1.5708).scale(1, 1.25, 1), W, s * .125, .82, -.44); add(can(.06, .1, .09), '#4b5058', s * .125, .375, -.44); add(can(.103, .103, .035), W, s * .125, .52, -.44); } add(new RoundedBoxGeometry(.14, .26, .12, 3, .03), '#3a3f47', 0, .62, -.42); add(new T.SphereGeometry(.03, 12, 10), '#ffd23f', 0, .68, -.485); }
  if (id === 'wings') { for (const s of [-1, 1]) for (let row = 0; row < 2; row++) for (let n = 0; n < 7; n++) { const L = (row ? .34 : .56) * (1 - n * .075), g = new T.SphereGeometry(1, 12, 10).scale(.055, L / 2, .016); g.translate(0, -L / 2, 0); g.rotateZ(s * (2.15 - n * .235)); add(g, (c, x, y) => c.copy(W).lerp(M, row ? .55 : .12), s * (.09 + n * .012), .86 - n * .012, -.37 - row * .022); } }
  return weld(parts);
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
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x % 16 / 16, v = ((y + Math.abs(u - .5) * 18) % 10) / 10, k = 120 + 130 * Math.pow(Math.sin(v * Math.PI), .7) * (.45 + .55 * Math.abs(Math.sin(u * Math.PI * 2))) + (Math.sin(x * 12.9 + y * 78.2) * 43758.5 % 1) * 14; const i = (y * n + x) * 4; const X = x / n, Y = y / n, lit = pat === 'stripe' ? (Math.floor(X * 4) % 2) : pat === 'dots' ? (Math.hypot((X * 4) % 1 - .5, (Y * 2) % 1 - .5) < .27) : pat === 'check' ? (Math.floor(X * 4) + Math.floor(Y * 2)) % 2 : pat === 'zig' ? (Y * 3 + Math.abs((X * 4) % 1 - .5) * 1.4) % 1 < .42 : pat === 'candy' ? (X * 3 + Y * 2) % 1 < .45 : pat === 'race' ? Math.abs((Y * 2) % 1 - .5) < .2 : 0; d[i] = d[i + 1] = d[i + 2] = Math.min(255, k); d[i + 3] = lit ? 0 : 255; }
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
  K = { body: { hi: skin(0, NECK + .035, 44, 44), lo: skin(0, NECK + .035, 20, 22) }, head: { hi: g2(skin(NECK - .035, 1, 28, 38)), lo: g2(skin(NECK - .035, 1, 15, 22)) }, hg: headGloss(), feet: feet(), fl: [-1, 1].map(n => ({ hi: flipper(n), lo: flipper(n, 8, 10) })), scarf: { hi: scarf(), lo: scarf(.55) }, eye: { hi: eyes(), lo: eyes('', .5) }, happy: eyes('happy'), prop: {}, star: star(), rings: {}, hats: {}, gear: {}, pats: {}, sheet: new T.MeshStandardMaterial({ vertexColors: true, roughness: .75, side: T.DoubleSide }),
    mstar: new T.MeshBasicMaterial({ color: '#ffd83d', side: T.DoubleSide, toneMapped: false }), ring: new T.MeshStandardMaterial({ vertexColors: true, roughness: .28 }), cloth: new T.MeshStandardMaterial({ vertexColors: true, roughness: .55 }), wool: rim(new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, bumpMap: knit('solid'), bumpScale: 2.6 }), '.7'), ball: new T.IcosahedronGeometry(.36, 4),
    skin: rim(new T.MeshStandardMaterial({ map: sc, normalMap: sn, normalScale: new T.Vector2(.55, .55), roughness: .6 }), '1.1'),
    wing: rim(new T.MeshStandardMaterial({ vertexColors: true, normalMap: sn, normalScale: new T.Vector2(.45, .45), roughness: .55, side: T.DoubleSide }), '.8'),
    gloss: new T.MeshStandardMaterial({ vertexColors: true, roughness: .16 }), foot: new T.MeshStandardMaterial({ vertexColors: true, roughness: .5 }),
    ghost: new T.MeshStandardMaterial({ color: '#bff2ff', emissive: '#5fd4ff', emissiveIntensity: .45, transparent: true, opacity: .34, roughness: .2, depthWrite: false }),
    coal: new T.MeshStandardMaterial({ color: '#161413', roughness: 1, normalMap: stoneN, normalScale: new T.Vector2(1.4, 1.4) }),
    stone: new T.MeshStandardMaterial({ color: '#8d949b', normalMap: stoneN, normalScale: new T.Vector2(2.2, 2.2), roughness: .92 }),
    mw: new T.MeshStandardMaterial({ color: '#f4f8fc', roughness: .92, normalMap: stoneN, normalScale: new T.Vector2(1.2, 1.2) }) };
  { const p = K.ball.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), s = 1 + .035 * Math.sin(x * 21 + 1) * Math.sin(y * 19) * Math.sin(z * 23 + 2); p.setXYZ(i, x * s, y * s, z * s); } K.ball.computeVertexNormals(); }
  return K;
}
function scarfMat(ci, pat) {
  const k = kit(), key = ci + pat; if (k.pats[key]) return k.pats[key]; const t = k.pats['t' + pat] ||= knit(pat), m = new T.MeshStandardMaterial({ color: COLORS[ci], map: t, bumpMap: t, bumpScale: 2.2, roughness: .95 });
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;'); }; return k.pats[key] = m;
}
// Colored feathers: whatever is dark on a penguin takes on its color, and the white front stays white.
function coat(ci) {
  const k = kit(), K1 = k.coats ||= {}; if (K1[ci]) return K1[ci]; const tint = new T.Color(COLORS[ci]), L = tint.r * .3 + tint.g * .59 + tint.b * .11, dye = (src, power) => { const m = src.clone(); m.onBeforeCompile = s => { s.uniforms.uTint = { value: tint }; s.uniforms.uRim = { value: power }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uTint; uniform float uRim;').replace('#include <color_fragment>', `#include <color_fragment>
{ float lu = dot(diffuseColor.rgb, vec3(.3, .59, .11)), dk = 1. - smoothstep(.10, .30, lu); diffuseColor.rgb = mix(diffuseColor.rgb, uTint * (.62 + lu * 5.), dk * .93); }`).replace('#include <opaque_fragment>', `float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * uRim;\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'coat'; return m; };
  return K1[ci] = { skin: dye(k.skin, .8), wing: dye(k.wing, .6), foot: dye(k.foot, 0) };
}
const LIFT = .05;                                          // keeps a sliding belly on the ice, not in it
const HS = 1.2;                                             // a touch more head than a real one, so faces still read from across the ice
function make(ci, look) {
  const k = kit(), dy = look.f === 0 ? coat(ci) : k, g = new T.Group(), tilt = new T.Group(), torso = new T.Group(), head = new T.Group(); g.add(tilt); tilt.add(torso, head); torso.scale.set(1.02, .9, 1.02); head.position.y = .925; head.scale.setScalar(HS); const all = [];
  const m = (a, b, to = torso, o = {}) => { const x = stand(a, b, { receive: true, ...o }); x.base = b; to.add(x); all.push(x); return x; }, big = { cast: true, mirror: true };
  m(k.body, dy.skin, torso, big); m(k.feet, k.foot).scale.set(1.12, 1.3, 1.12); m(k.scarf, scarfMat(ci, look.p || 'solid'), torso, { mirror: true }).scale.set(1.12, 1, 1.12); m(k.head, dy.skin, head, big); m(k.hg, k.gloss, head, { mirror: true });
  const eye = m(k.eye, k.gloss, head, { mirror: true }), happy = m(k.happy, k.gloss, head); eye.position.y = happy.position.y = EY - NECK * H; happy.visible = false;
  const fl = [m(k.fl[0], dy.wing, torso, { cast: true }), m(k.fl[1], dy.wing, torso, { cast: true })]; fl[0].position.set(-.335, .9, .0); fl[1].position.set(.335, .9, .0); fl.forEach(f => f.scale.set(1.1, .92, 1.1));
  const hg = look.h && look.h !== 'none' ? (k.hats[look.h + ci] ||= hat(look.h, ci)) : null; let prop = null; if (hg) m(hg, ['beanie', 'santa'].includes(look.h) ? k.wool : k.cloth, head, big); const gg = look.x && look.x !== 'none' ? (k.gear[look.x + ci] ||= gear(look.x, ci)) : null; if (gg) m(gg, look.x === 'shades' ? k.gloss : look.x === 'cape' || look.x === 'wings' ? k.sheet : k.cloth, look.x === 'shades' ? head : torso, big); if (look.h === 'prop') { prop = m(k.prop[ci] ||= propeller(ci), k.cloth, head); prop.position.set(0, .515, .0); }
  const ey = EY - NECK * H, brows = [-1, 1].map(s => { const q = new T.Group(), b = m(k.brow ||= brow(), k.gloss, q); q.rotation.y = s * EA; q.position.set(s * Math.sin(EA) * .2, ey + .068, .03 + Math.cos(EA) * .2); head.add(q); q.visible = false; q.b = b; return q; });
  const ko = m(k.ko ||= knockout(), k.gloss, head), mouth = m(k.wail ||= wail(), k.gloss, head); ko.position.y = ey; ko.visible = false; mouth.position.set(0, ey - .118, .208); mouth.visible = false;
  const tears = [0, 1, 2, 3].map(() => { const x = m(k.tear ||= new T.SphereGeometry(.02, 10, 8).scale(1, 1.35, 1), k.drop ||= new T.MeshStandardMaterial({ color: '#7fd0ff', roughness: .05, emissive: '#2a86c8', emissiveIntensity: .35 }), head); x.visible = false; return x; });
  const sk = [m(k.sb ||= skelBody(), k.boneM ||= new T.MeshStandardMaterial({ vertexColors: true, roughness: .55 }), torso, big), m(k.sh ||= skelHead(), k.boneM, head, big), ...fl.map(f => m(k.sa ||= skelArm(), k.boneM, f, { cast: true }))]; sk.forEach(x => { x.visible = false; });
  const ring = m(k.rings[ci] ||= swimRing(COLORS[ci]), k.ring, tilt); ring.position.y = .34; ring.visible = false;
  const stars = new T.Group(); for (let i = 0; i < 4; i++) stars.add(stand(k.star, k.mstar)); stars.position.y = .62; head.add(stars); stars.visible = false;
  return { g, tilt, head, torso, fl, all, eye, happy, ring, prop, stars, brows, ko, mouth, tears, sk };
}
// ---- dances: 0 happy, 1 sad, 2 funny. d is seconds since it began. -------------------------------
const st = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); }, arc = (a, b, x) => x > a && x < b ? Math.sin((x - a) / (b - a) * Math.PI) : 0;
const FACE = { angry: { a: .5, y: -.016, lid: .8 }, sad: { a: -.5, y: .006, lid: .9, m: .62 }, shock: { a: -.18, y: .034, e: 1.12, m: 1 }, smug: { a: .12, y: .004, lid: .55 }, ko: { a: -.3, y: .02, m: .55 } };      // a: tilt of the brows, y: their height, lid: how far the eyes close, m: how wide the mouth
export const DANCE = 3.5;
function dance(m, d) {
  const o = { flip: 0, z: 0, x: 0, y: 0, yaw: 0, roll: 0, pitch: 0, sq: 0, fl: .3, fr: .3, fx: 0, hx: 0, hy: 0, hz: 0, lie: 0, eye: 1, smile: false };
  if (m === 0) {                                              // bouncing on the beat, flippers up, with a jumping spin
    const b = d * 2.2 * Math.PI, hop = Math.abs(Math.sin(b)), spin = arc(1.5, 2.3, d), side = Math.sin(b); o.y = hop * .34 + spin * .55; o.sq = hop < .3 ? -(.3 - hop) * .75 : .07; o.roll = .26 * side * (1 - spin); o.x = .12 * side; o.yaw = 6.28318 * st(1.5, 2.3, d);
    o.fl = 1.75 + .75 * side; o.fr = 1.75 - .75 * side; if (spin) o.fl = o.fr = 2.5; o.hz = -.35 * side; o.hx = -.12; o.smile = true;
  } else if (m === 1) {                                       // head down, sobbing, then flat on the ice having a tantrum
    const sob = Math.sin(d * 14), down = st(1.55, 1.8, d) * (1 - st(2.95, 3.25, d)); o.pitch = .1 * (1 - down); o.hx = .1 + .1 * Math.sin(d * 2.6) - .45 * down + .05 * sob; o.hy = .3 * Math.sin(d * 3.2); o.sq = -.12 + .05 * sob; o.roll = .06 * Math.sin(d * 2.4) + down * .1 * Math.sin(d * 21); o.fl = .06 + down * (1.5 + .8 * Math.sin(d * 21)); o.fr = .06 + down * (1.5 - .8 * Math.sin(d * 21)); o.lie = down; o.eye = .42;
  } else if (m === 3) {                                       // crouch, one big backflip, then a second with a twist, and stick the landing
    const a = st(.35, 1.05, d), b = st(1.5, 2.25, d), air = arc(.35, 1.05, d), air2 = arc(1.5, 2.25, d), dip = arc(.1, .38, d) + arc(1.2, 1.52, d), land = arc(1.03, 1.3, d) + arc(2.23, 2.55, d); o.y = 1.25 * air + 1.7 * air2; o.flip = -6.28318 * (a + b); o.yaw = 6.28318 * b; o.sq = -.32 * dip - .3 * land + .1 * (air + air2); o.fl = o.fr = .3 + 2 * Math.max(air, air2) + 2.1 * st(2.4, 2.65, d); o.smile = d > 2.4; o.eye = 1.25; o.hx = -.15 * st(2.4, 2.6, d);
  } else if (m === 4) {                                       // flat on the ice, a wave rolling through it from beak to tail
    const down = st(.05, .3, d) * (1 - st(3.05, 3.35, d)), w = d * 8.6; o.lie = down; o.flip = .42 * Math.sin(w) * down; o.y = .16 * Math.abs(Math.sin(w)) * down; o.z = (.55 * Math.sin(d * 1.9) - .1) * down; o.sq = .16 * Math.sin(w + 1.2) * down; o.fl = o.fr = 1.5 + .5 * Math.sin(w + 2); o.hx = -.35 * Math.sin(w - .8) * down - .15; o.eye = 1.15; o.smile = d % 1.2 > .75; o.yaw = .9 * Math.sin(d * 1.1) * down;
  } else if (m === 5) {                                       // side on, gliding backwards with a sly nod, then a spin and a freeze
    const g = st(.1, .35, d) * (1 - st(2.35, 2.5, d)), sp = st(2.35, 2.85, d), step = Math.sin(d * 11); o.yaw = 1.5708 * g + 12.56637 * sp; o.z = (.85 - 1.7 * st(.3, 2.35, d)) * g; o.pitch = (-.13 + .05 * step) * g; o.roll = .05 * step * g; o.hx = (.16 * Math.sin(d * 5.5) + .06) * g; o.sq = -.05 * Math.abs(step) * g; o.fl = .25 + .35 * g * (step > 0 ? 1 : 0); o.fr = .25 + .35 * g * (step > 0 ? 0 : 1) + 2.45 * st(2.8, 2.95, d); o.hz = -.28 * st(2.8, 2.95, d); o.smile = d > 2.85; o.y = .28 * arc(2.35, 2.85, d); o.feet = .5 * step * g;
  } else {                                                    // turns round and wiggles its tail, spins on its belly, ta-da
    const wig = 1 - st(1.4, 1.6, d), bel = st(1.42, 1.62, d) * (1 - st(2.6, 2.78, d)), tada = st(2.72, 2.9, d), w = Math.sin(d * 19); o.yaw = Math.PI * st(0, .25, d) + Math.PI * 3 * st(1.45, 2.8, d); o.roll = .36 * w * wig; o.x = -.13 * w * wig; o.y = .08 * Math.abs(w) * wig + .6 * arc(2.66, 3.02, d); o.pitch = .28 * wig; o.lie = bel;
    o.fl = 1.1 * wig + 1.5 * bel + 2.45 * tada; o.fr = o.fl; o.hy = 1.15 * wig * (d % .9 < .45 ? 1 : -1) * st(.2, .35, d); o.hz = .2 * w * wig; o.smile = tada > .5 || (d > .3 && d < 1.4 && d % .9 > .3); o.eye = bel > .5 ? 1.3 : 1; o.hx = -.2 * tada;
  } return o;
}
export class Penguin {
  constructor(ci, look = {}) { if (COLORS[look.c]) ci = look.c; this.p = make(ci, look); this.wear = { ci, ...look }; track3(this.p.g); Object.assign(this, { x: 0, y: 0, z: 0, yaw: 0, lie: 0, seed: Math.random() * 99, spin: 0, hy: 0, look: null, cheer: 0, fx: '', big: 1, bigTo: 1, sq: 0, sv: 0, dizzy: 0, scared: 0, mood: 0, moodT: 0, face: 0, dk: 0, ringOn: false, floating: false }); }
  effect(name) { if (this.fx === name) return; this.fx = name; const mat = name && kit()[name]; this.p.all.forEach((m, i) => { m.mat = mat && !(name === 'stone' && i === 2) && !(name === 'coal' && (i === 5 || i === 6 || m.base === K.gloss || m.base === K.drop)) ? mat : m.base; }); this.p.g.mirror = name !== 'ghost'; }
  // How it feels: angry, sad, shock, smug, ko. Lasts a moment, then the face relaxes.
  feel(name, secs = 1.6) { this.mind = name; this.mindT = secs; }
  // Down to the bones. The hat, the scarf and the eyes stay on, which is the funny part.
  bare(on) { if (!!this.bones === !!on) return; this.bones = on; const p = this.p; p.sk.forEach(x => { x.visible = on; }); for (const i of [0, 1, 3, 4]) p.all[i].visible = !on; for (const f of p.fl) { if (on) { f.g0 = f.geo; f.geo = null; } else if (f.g0) f.geo = f.g0; } }
  bonk(f) { this.sv -= Math.min(9, f * 1.5); if (f > 4) this.dizzy = Math.min(2.2, f * .22); }
  emote(m, face) { this.mood = m; this.moodT = DANCE; if (face !== undefined) this.face = face; }
  pose(t, dt, vx = 0, vz = 0) {
    const v = Math.hypot(vx, vz), slide = v > 1.2 && !this.floating ? 1 : 0; if (slide && !this.was) this.leap = .3; this.was = slide; this.leap = Math.max(0, (this.leap || 0) - dt); this.lie += (slide - this.lie) * Math.min(1, dt * (slide ? 15 : 4.5));
    if (v > .4) this.yaw += wrapAng(Math.atan2(vx, vz) - this.yaw) * Math.min(1, dt * 12);
    const stone = this.fx === 'stone', still = stone ? 0 : 1, s = t * still + this.seed, flail = this.spin > 0 || this.scared > .5; this.moodT = Math.max(0, this.moodT - dt);
    const on = (this.moodT > 0 || this.cheer) && !stone && !slide && !this.spin ? 1 : 0, D = this.moodT > 0 || (!this.cheer && this.dk > .004) ? dance(this.mood, DANCE - this.moodT) : dance(0, t % 2.7273); this.dk += ((this.moodT > .25 || (this.cheer && on) ? on : 0) - this.dk) * Math.min(1, dt * 11); const k = this.dk < .004 ? 0 : this.dk > .97 ? 1 : this.dk; if (k < 1) { D.flip = wrapAng(D.flip); D.yaw = wrapAng(D.yaw); } const q = 1 - k, lieD = this.floating ? 0 : D.lie * k, L = Math.min(1, this.lie + lieD), up = 1 - L;
    for (let n = 0; n < 2; n++) { this.sv += (-this.sq * 190 - this.sv * 11) * dt / 2; this.sq += this.sv * dt / 2; } this.sq = Math.max(-.42, Math.min(.42, this.sq));          // jelly wobble after a bump
    this.big += (this.bigTo - this.big) * Math.min(1, dt * 7); this.dizzy = Math.max(0, this.dizzy - dt);
    const wad = Math.sin(s * 2.1), breathe = Math.sin(s * 2.1) * .014, sway = (Math.sin(s * 1.05) * .055 + (flail ? Math.sin(t * 24) * .08 : 0) + (this.dizzy ? Math.sin(t * 7) * .16 : 0)) * up * q, hop = Math.pow(Math.max(0, Math.sin(s * .41)), 60) * Math.abs(Math.sin(s * 9)) * .12 * still * up * q;
    let hy = this.look ? T.MathUtils.clamp(wrapAng(Math.atan2(this.look[0] - this.x, this.look[1] - this.z) - this.yaw), -1.2, 1.2) : Math.sin(s * .37) * Math.sin(s * .23 + 2) * .9; this.hy += (hy * up - this.hy) * Math.min(1, dt * 5) * still;
    this.doze = (this.doze || 0) + ((this.nap ? 1 : 0) - (this.doze || 0)) * Math.min(1, dt * 3); const nod = Math.sin(s * .53 + 1) * .06 * up * q - L * .9 + D.hx * k + this.doze * (.42 + .07 * Math.sin(t * 1.6)), cock = Math.sin(s * .31 + 2) * .16 * up * q, blink = this.doze > .5 || !still || (s * .37) % 1 < .045 || (s * .23 + .4) % 1 < .03 ? .08 : 1 + (D.eye - 1) * k, wide = flail || this.scared ? 1.22 : 1, smile = k > .5 && D.smile && !flail;
    const sc = this.big, Q = this.sq + D.sq * k, sy = 1 + Q * .8 - breathe, sx = 1 - Q * .55 + breathe, yaw = this.yaw + (wrapAng(this.face - this.yaw) + D.yaw) * k, side = D.x * k;
    { const p = this.p;
      p.g.position.set(this.x + Math.cos(yaw) * side, this.y + hop + D.y * k + Math.sin(Math.PI * this.leap / .3) * .16, this.z - Math.sin(yaw) * side); p.g.rotation.y = yaw; p.g.scale.setScalar(sc);
      p.tilt.rotation.set(L * 1.42 + this.spin + D.pitch * k, 0, sway + D.roll * k + this.lie * Math.min(1, v / 5) * Math.sin(t * 9 + this.seed) * .07); p.tilt.position.set(0, L * (.37 + LIFT + Math.max(0, sx - 1) * .5), -L * .55); p.tilt.scale.set(sx, sy, sx);
      p.head.rotation.set(nod, this.hy * q + D.hy * k, cock - sway * .9 + D.hz * k); this.mindT = Math.max(0, (this.mindT || 0) - dt); const e = this.mindT > 0 ? this.mind : flail || this.scared ? 'shock' : k > .5 && this.moodT > 0 && this.mood === 1 ? 'sad' : '', ko = e === 'ko', F = FACE[e]; p.ko.visible = ko; p.eye.visible = !smile && !ko; p.happy.visible = smile && !ko; p.eye.scale.set(wide * (F?.e || 1), blink * wide * (F?.e || 1) * (F?.lid || 1), 1);
      p.brows.forEach((b, i) => { b.visible = !!F && !smile; if (F) { const s = i ? 1 : -1; b.b.rotation.z += (s * F.a - b.b.rotation.z) * Math.min(1, dt * 16); b.b.position.y += (F.y + (e === 'smug' && i ? .022 : 0) - b.b.position.y) * Math.min(1, dt * 16); } }); p.mouth.visible = !!F?.m && !this.bones; if (F?.m) p.mouth.scale.set(F.m, F.m * (1 + .22 * Math.sin(t * 27)), 1);
      p.tears.forEach((d, i) => { const on = e === 'sad' && !this.bones, u = (t * 1.5 + i * .5 + (i > 1 ? .25 : 0)) % 1, s = i % 2 ? 1 : -1; d.visible = on; if (on) d.position.set(s * (.128 + .07 * u), .19 - .02 + .05 * u - .3 * u * u, .17 + .09 * u); });
      p.all[1].rotation.x = L * 1.25; p.all[2].scale.z = 1.12 - L * .45;                                         // feet trail behind, scarf tucks in
      if (D.flip || this.roll) { const a = D.flip * k + (this.roll || 0), b = p.tilt.rotation.x; p.tilt.rotation.x += a; p.tilt.position.y += .62 * (Math.cos(b) - Math.cos(b + a)); p.tilt.position.z += .62 * (Math.sin(b) - Math.sin(b + a)); } if (D.z) { p.g.position.x += Math.sin(this.face) * D.z * k * (this.mood === 5 ? 0 : 1) + (this.mood === 5 ? Math.cos(this.face) * D.z * k : 0); p.g.position.z += Math.cos(this.face) * D.z * k * (this.mood === 5 ? 0 : 1) - (this.mood === 5 ? Math.sin(this.face) * D.z * k : 0); } p.all[1].rotation.y = (D.feet || 0) * k;
    const f = (.30 + .10 * Math.max(0, wad) * up + this.lie * (.55 + .12 * Math.sin(t * 9 + this.seed)) + (flail ? 1.2 + .8 * Math.sin(t * 34) : 0) + (this.floating ? .5 : 0)) * q, wave = this.floating && Math.sin(s * .5) > .3 ? (1.4 + .4 * Math.sin(t * 11)) * q : 0; p.fl[0].rotation.z = -f - D.fl * k; p.fl[1].rotation.z = f + wave + D.fr * k; p.fl[0].rotation.x = p.fl[1].rotation.x = this.lie * .35;
      p.ring.visible = this.ringOn || this.floating; if (p.prop) p.prop.rotation.y = t * (6 + v * 5); p.stars.visible = this.dizzy > 0; if (this.dizzy) p.stars.children.forEach((x, n) => { const a = t * 5 + n * 1.571; x.position.set(Math.cos(a) * .24, .03 * Math.sin(t * 8 + n), Math.sin(a) * .24); x.rotation.y = t * 4 + n; });
    }
  }
  // What the dance is throwing off right now, if anything.
  bits() { if (this.dk < .5 || this.hidden) return -1; const d = DANCE - this.moodT, m = this.mood; if (!this.moodT) return this.cheer ? 0 : -1; return m < 2 ? m : m === 2 ? (d > 1.6 && d < 2.6 ? 2 : -1) : m === 3 ? (d > 2.25 ? 0 : -1) : m === 4 ? (d > .3 && d < 3 ? 2 : -1) : d > 2.8 ? 0 : -1; }
  show(v) { this.hidden = !v; this.p.g.visible = v; }
  dispose() { drop3(this.p.g); }
}
export const snowball = () => { const m = new T.Mesh(kit().ball, kit().mw); m.castShadow = true; return m; };
export const warmMats = () => { const k = kit(); return [k.skin, k.wing, k.gloss, k.foot, k.cloth, k.wool, k.sheet, k.ring, k.ghost, k.stone, k.mstar, k.mw, scarfMat(0, 'solid')]; };
