// Small tools for building and moving the props that emotes bring along.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const { sin, cos, PI, min, max } = Math;
export const st = (a, b, x) => {
    const k = min(1, max(0, (x - a) / (b - a)));
    return k * k * (3 - 2 * k);
  },
  arc = (a, b, x) => (x > a && x < b ? sin(((x - a) / (b - a)) * PI) : 0),
  pop = (a, x) => (x <= a ? 0 : 1 - Math.exp(-(x - a) * 11) * cos((x - a) * 19)), // springs open
  hold = (a, b, x, u = 0.2, v = u) => st(a, a + u, x) * (1 - st(b, b + v, x)), // on from a to b
  mix = (a, b, k) => a + (b - a) * k,
  r2 = () => Math.random() - 0.5;
// c is a color, or a function that sets one: (color, x, y, z)
export const paint = (g, f) => {
  const p = g.attributes.position,
    c = new Float32Array(p.count * 3),
    q = new T.Color();
  for (let i = 0; i < p.count; i++) {
    if (typeof f === 'function') f(q, p.getX(i), p.getY(i), p.getZ(i));
    else q.set(f);
    q.toArray(c, i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  return g;
};
export const flat = L =>
  mergeGeometries(
    L.map(g => {
      g = g.index ? g.toNonIndexed() : g;
      for (const k in g.attributes) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k);
      return g;
    }),
  );
// shapes: where, how big, what color
export const ball = (c, x, y, z, sx, sy = sx, sz = sx, a = 18, b = 14) =>
    paint(new T.SphereGeometry(1, a, b).scale(sx, sy, sz).translate(x, y, z), c),
  can = (c, x, y, z, r1, r2, h, rx = 0, rz = 0, n = 22) => paint(new T.CylinderGeometry(r1, r2, h, n).rotateX(rx).rotateZ(rz).translate(x, y, z), c),
  box = (c, x, y, z, w, h, d, r = 0.02, rx = 0, rz = 0) => paint(new RoundedBoxGeometry(w, h, d, 3, r).rotateX(rx).rotateZ(rz).translate(x, y, z), c),
  hoop = (c, x, y, z, r, t, rx = PI / 2, a = 2 * PI) => paint(new T.TorusGeometry(r, t, 10, 36, a).rotateX(rx).translate(x, y, z), c),
  spike = (c, x, y, z, r, h, rx = 0, rz = 0) => paint(new T.ConeGeometry(r, h, 16).rotateX(rx).rotateZ(rz).translate(x, y, z), c);
// a flat outline, given a little thickness, facing +z
export const cut = (c, pts, deep = 0.012, s = 1) => {
  const S = new T.Shape();
  pts.forEach(([x, y], i) => S[i ? 'lineTo' : 'moveTo'](x * s, y * s));
  return paint(new T.ExtrudeGeometry(S, { depth: deep, bevelEnabled: false }), c);
};
export const HEART = [...Array(40)].map((_, i) => {
  const a = (i / 40) * 2 * PI;
  return [sin(a) ** 3, (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a)) / 16];
});
// A flat shape laid on the belly like a sticker. inside(x, y) says where it is (both -1 to 1), cy is how high on the body.
export const decal = (c, inside, cy, w, h, at, lift = 0.008, n = 44) => {
  const g = new T.PlaneGeometry(2, 2, n, n),
    p = g.attributes.position,
    I = [];
  for (let i = 0; i < g.index.count; i += 3) {
    const t = [0, 1, 2].map(j => g.index.getX(i + j)),
      mx = t.reduce((s, k) => s + p.getX(k), 0) / 3,
      my = t.reduce((s, k) => s + p.getY(k), 0) / 3;
    if (inside(mx, my)) I.push(...t);
  }
  g.setIndex(I);
  const out = paint(g, typeof c === 'function' ? (q, x, y) => c(q, x, y) : c);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) * w,
      y = cy + p.getY(i) * h;
    p.setXYZ(i, x, y, at(x, y) + lift);
  }
  out.computeVertexNormals();
  return out;
};
