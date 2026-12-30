// Building blocks for contraptions: painted wood, rope, brass and springs, and the straps that hold them on.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { stand } from './game/batch.js';
import { M, paint } from './game/brawl-kit.js';
M.prop.side = T.DoubleSide;
export const { sin, cos, PI, min, max, hypot, abs } = Math,
  V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  clamp = (x, a = 0, b = 1) => min(b, max(a, x)),
  lerp = (a, b, u) => a + (b - a) * u,
  // 0 before a, 1 after b, eased in between
  st = (a, b, x) => ((x = clamp((x - a) / (b - a))), x * x * (3 - 2 * x)),
  arc = (a, b, x) => (x > a && x < b ? sin(((x - a) / (b - a)) * PI) : 0);
export const C = { wood: '#b5713a', dark: '#7d4521', light: '#d79a56', rope: '#ecd9a8', iron: '#56636e', tin: '#93a2ad', brass: '#ffc51f', red: '#e8413c', blue: '#2f7df0', green: '#1fb574', white: '#fdf8ec', pink: '#ff78bd', purple: '#8a55d8' };
const UP = V(0, 1, 0),
  Qd = d => new T.Quaternion().setFromUnitVectors(UP, d.clone().normalize());
export const box = (c, w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => paint(new T.BoxGeometry(w, h, d).rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z), c),
  rod = (c, a, b, r = 0.03, r2 = r) => {
    const d = b.clone().sub(a);
    return paint(new T.CylinderGeometry(r2, r, d.length(), 12).applyQuaternion(Qd(d)).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2), c);
  },
  orb = (c, r, p, s = [1, 1, 1]) => paint(new T.SphereGeometry(r, 18, 12).scale(...s).translate(p.x, p.y, p.z), c),
  tube = (c, ps, r = 0.03, closed = false, n = 36) => paint(new T.TubeGeometry(new T.CatmullRomCurve3(ps, closed), n, r, 8, closed), c),
  ringAt = (c, p, d, r, t = 0.02) => paint(new T.TorusGeometry(r, t, 8, 24).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 0, 1), d.clone().normalize())).translate(p.x, p.y, p.z), c),
  wrap = (c, p, d, r, n = 4, t = 0.014) => Array.from({ length: n }, (_, i) => ringAt(c, p.clone().addScaledVector(d.clone().normalize(), (i - (n - 1) / 2) * t * 1.9), d, r, t)),
  coil = (c, L, r, turns, t = 0.018) => tube(c, Array.from({ length: turns * 12 + 1 }, (_, i) => V(cos((i / 12) * 2 * PI) * r, (i / (turns * 12)) * L, sin((i / 12) * 2 * PI) * r)), t, false, turns * 14);
export const weld = gs =>
  mergeGeometries(
    gs.flat(9).map(g => {
      const q = g.index ? g.toNonIndexed() : g;
      for (const k in q.attributes) if (!['position', 'normal', 'color'].includes(k)) q.deleteAttribute(k);
      return q;
    }),
  );
const have = {};
// a shape is made once and kept, however often its weapon is picked
export const part = (key, make, o = {}) => stand((have[key] ||= weld(make())), o.mat || M.prop, { cast: true, mirror: true, ...o });
export const group = (...a) => {
  const g = new T.Group();
  if (a.length) g.add(...a);
  return g;
};
export const ballG = (() => {
  const g = new T.SphereGeometry(1, 30, 20),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)],
      k = 1 + 0.035 * sin(x * 5 + 1) * sin(y * 6 + z * 3) + 0.02 * sin(z * 9 + x * 4);
    p.setXYZ(i, x * k, y * k, z * k);
  }
  g.computeVertexNormals();
  return g;
})();
export const ball = r => {
  const o = stand(ballG, M.snow, { cast: true, mirror: true });
  o.scale.setScalar(r);
  return o;
};
// an ice cube: clear blue, with a white heart
const iceM = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.12, emissive: '#1c7fb4', emissiveIntensity: 0.3 });
export const cube = r => {
  const o = part('cube', () => [paint(new RoundedBoxGeometry(1, 1, 1, 3, 0.16), '#a4e3fb')], { mat: iceM });
  o.scale.setScalar(r);
  return o;
};
// a stretchy stick between two points: ropes, bands, bars
export const bar = c => part('bar' + c, () => [paint(new T.CylinderGeometry(1, 1, 1, 10).translate(0, 0.5, 0), c)]);
const D = V();
export function setBar(o, a, b, r) {
  D.copy(b).sub(a);
  const l = max(1e-4, D.length());
  o.position.copy(a);
  o.quaternion.setFromUnitVectors(UP, D.divideScalar(l));
  o.scale.set(r, l, r);
}
// a rope that sags: n bars along a curve
export class Rope {
  constructor(c, n, r, to) {
    this.b = Array.from({ length: n }, () => bar(c));
    this.r = r;
    to.add(...this.b);
  }
  set(a, b, sag = 0) {
    const n = this.b.length,
      at = u => V(lerp(a.x, b.x, u), lerp(a.y, b.y, u) - sag * 4 * u * (1 - u), lerp(a.z, b.z, u));
    for (let i = 0; i < n; i++) setBar(this.b[i], at(i / n), at((i + 1) / n), this.r);
  }
}
// ---- straps. The same sums as the body itself, so webbing lies on the feathers ------------------------------
const X = 1.02,
  Y = 0.9;
// How far out the feathers are at height y in direction a (0 is straight ahead), read off the penguin's own shape.
let body = null;
export const wear = g => {
  if (body) return;
  const p = g.attributes.position;
  body = Array.from({ length: p.count }, (_, i) => [p.getY(i), Math.atan2(p.getX(i), p.getZ(i)), hypot(p.getX(i), p.getZ(i))]);
};
const out = (a, y) => {
    let n = 0,
      q = 0;
    a = Math.atan2(sin(a), cos(a));
    for (const [Y0, A, r] of body) {
      const dy = (Y0 - y) / 0.04,
        da = Math.atan2(sin(A - a), cos(A - a)) / 0.16,
        k = Math.exp(-dy * dy - da * da);
      n += k;
      q += k * r;
    }
    return n > 1e-6 ? q / n : 0.35;
  },
  round = (a, y, o = 0.006) => {
    const r = out(a, y) + o;
    return V(sin(a) * r * X, y * Y, cos(a) * r * X);
  },
  // a spot on the front or back at a set distance from the middle line
  flat = (x, y, back) => {
    let a = Math.asin(clamp(abs(x) / 0.4));
    for (let i = 0; i < 4; i++) a = Math.asin(clamp(abs(x) / (out(back ? PI - a : a, y) + 0.006)));
    return round((back ? PI - a : a) * Math.sign(x), y);
  };
export const belt = (c, y, t = 0.024) => tube(c, Array.from({ length: 40 }, (_, i) => round((i / 40) * 2 * PI, y)), t, true, 90);
// over both shoulders, front and back, down to a belt at height y
export const braces = (c, y = 0.5, t = 0.024, x = 0.17) =>
  [-1, 1].map(s => {
    const H = [0, 0.25, 0.5, 0.75, 1].map(u => lerp(y, 0.86, u));
    return [tube(c, [...H.map(h => flat(s * x, h)), V(s * x, 0.875, 0.05), V(s * x, 0.865, -0.08), ...H.reverse().map(h => flat(s * x, h, true))], t, false, 70), orb(C.brass, 0.034, flat(s * x, y).add(V(0, 0, 0.012)), [1, 1, 0.6])];
  });
export { M, paint, stand, T };
