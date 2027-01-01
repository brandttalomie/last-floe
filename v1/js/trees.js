// (Tried out in testburg/src/craft.js.)
// Things that grow or were heaped up by somebody: trees whose boughs hang and carry snow, stones, and heaps of snow.
import * as T from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { bump } from './look.js';
const { sin, cos, PI, max, min } = Math,
  V = (x, y, z) => new T.Vector3(x, y, z),
  STONE = ['#8d99a6', '#a3adb8', '#7f90a4', '#b3b5b2'],
  WOOD = { deep: '#4a3524' },
  paint = (g, c) => {
    if (g.index) g = g.toNonIndexed();
    const n = g.attributes.position.count,
      q = new T.Color(c),
      a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) q.toArray(a, i * 3);
    g.setAttribute('color', new T.BufferAttribute(a, 3));
    return g;
  },
  up = (c, r, l, x = 0, y = 0, z = 0, r2 = r, n = 14) => paint(new T.CylinderGeometry(r2, r, l, n).translate(x, y, z), c);
export const all = L => mergeGeometries(L.map(g => (g.deleteAttribute('uv'), g.index ? g.toNonIndexed() : g)));
export function lumpy(g0, k, s = 0, c1 = '#ffffff', c2 = '#dfeaf5') {
  for (const n of ['uv', 'normal']) g0.deleteAttribute(n);
  const g = mergeVertices(g0),
    p = g.attributes.position,
    c = new Float32Array(p.count * 3),
    A = new T.Color(c1),
    B = new T.Color(c2),
    K = new T.Color();
  g.computeVertexNormals();
  const n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const h = bump(p.getX(i) * 0.31 + s + p.getY(i) * 0.17, p.getZ(i) * 0.31 + p.getY(i) * 0.23) - 0.47;
    p.setXYZ(i, p.getX(i) + n.getX(i) * h * k, p.getY(i) + n.getY(i) * h * k, p.getZ(i) + n.getZ(i) * h * k);
    K.copy(A).lerp(B, max(0, min(1, 0.5 - h * 3))).toArray(c, i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  g.computeVertexNormals();
  return g;
}
export const heap = (x, y, z, r, h, s) => lumpy(new T.SphereGeometry(r, 14, 8, 0, PI * 2, 0, PI / 2).scale(1, h / r, 1), r * 0.5, s).translate(x, y - 0.01, z);
export const stone = (x, y, z, a, b, c, s, fine = 2) => lumpy(new T.IcosahedronGeometry(1, fine).scale(a, b, c), min(a, b, c) * 0.9, s, STONE[(s * 7) & 3], STONE[(s * 3) & 3]).translate(x, y, z);
const FIR = new Map();
export function fir(s0, tiers = 6, seg = 18) {
  const key = [s0, tiers, seg].join();
  if (FIR.has(key)) return FIR.get(key);
  const P = [up(WOOD.deep, 0.17, 0.9, 0, 0.4, 0, 0.12, 7)],
    dk = new T.Color('#1b4a35'),
    md = new T.Color('#34714f'),
    wh = new T.Color('#eef6fb'),
    q = new T.Color();
  for (let l = 0; l < tiers; l++) {
    const u = l / (tiers - 1),
      y0 = 0.62 + (l * 2.6) / (tiers - 1),
      r = 1.24 * (1 - u * 0.76),
      tip = y0 + (1 - u * 0.12) * (tiers < 6 ? 1.2 : 1),
      lobes = 7 - (l >> 1),
      pos = [],
      col = [],
      I = [];
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * PI * 2 + l * 0.9 + s0,
        w = 0.5 + 0.5 * cos(a * lobes + l),
        e = 0.5 + 0.5 * sin(a * 3 + s0 * 2 + l * 1.7),
        hem = r * (0.8 + 0.17 * w + 0.09 * e),
        c = cos(a),
        s = sin(a);
      // from the top down the outside, round the edge, and back in underneath
      for (const [R, y, k, dark] of [
        [0.02, tip, 0.3, 0],
        [r * 0.34, y0 + (tip - y0) * 0.5, 0.02 + 0.14 * w, 0],
        [hem * 0.76, y0 + 0.17 + 0.05 * w, 0.04 + 0.42 * w * e, 0],
        [hem, y0 - 0.04 - 0.13 * w, 0.12 + 0.75 * w * e, 0],
        [hem * 0.9, y0 - 0.1 - 0.1 * w, 0, 0.6],
        [r * 0.3, y0 + 0.16, 0, 1],
      ]) {
        pos.push(c * R, y, s * R);
        q.copy(md).lerp(dk, dark).lerp(wh, k);
        col.push(q.r, q.g, q.b);
      }
      if (i < seg) for (let j = 0; j < 5; j++) {
        const o = i * 6 + j;
        I.push(o, o + 6, o + 1, o + 1, o + 6, o + 7);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    g.setIndex(I);
    g.computeVertexNormals();
    // the seam, where the ring closes, leans the same way on both sides
    const n = g.attributes.normal;
    for (let j = 0; j < 6; j++) {
      const v = V(n.getX(j) + n.getX(seg * 6 + j), n.getY(j) + n.getY(seg * 6 + j), n.getZ(j) + n.getZ(seg * 6 + j)).normalize();
      for (const i of [j, seg * 6 + j]) n.setXYZ(i, v.x, v.y, v.z);
    }
    P.push(g);
  }
  const g = all(P);
  FIR.set(key, g);
  return g;
}
