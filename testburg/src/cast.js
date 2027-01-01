// What a line meets, found quickly. three.js tries every triangle of everything whose box the line crosses: a shotgun asks twelve times in
// one picture, and that was enough to stop a phone for a moment. Here the triangles of each shape are sorted into boxes within boxes once,
// and a line only looks where it goes. The answers are the same, except that it gives the nearest one only: nobody asked for the others.
import * as T from 'three';
const LEAF = 6,
  trees = new WeakMap(),
  inv = new T.Matrix4(),
  ray = new T.Ray(),
  hit = new T.Vector3(),
  A = new T.Vector3(),
  B = new T.Vector3(),
  C = new T.Vector3(),
  a1 = new T.Vector3(),
  b1 = new T.Vector3(),
  c1 = new T.Vector3(),
  p1 = new T.Vector3();
function sort(g) {
  const P = g.attributes.position,
    I = g.index,
    n = ((I ? I.count : P.count) / 3) | 0,
    corner = (t, k) => (I ? I.getX(t * 3 + k) : t * 3 + k),
    lo = new Float32Array(n * 3),
    hi = new Float32Array(n * 3),
    order = Uint32Array.from({ length: n }, (_, i) => i);
  for (let t = 0; t < n; t++)
    for (let d = 0; d < 3; d++) {
      const v = [0, 1, 2].map(k => P.getComponent(corner(t, k), d));
      lo[t * 3 + d] = Math.min(...v);
      hi[t * 3 + d] = Math.max(...v);
    }
  const box = [], // six numbers each
    node = []; // first child, or -1 minus the first triangle; how many triangles
  const make = (from, to) => {
    const at = node.length / 2,
      b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
    for (let i = from; i < to; i++)
      for (let d = 0; d < 3; d++) (b[d] = Math.min(b[d], lo[order[i] * 3 + d])), (b[d + 3] = Math.max(b[d + 3], hi[order[i] * 3 + d]));
    box.push(b[0] - 1e-4, b[1] - 1e-4, b[2] - 1e-4, b[3] + 1e-4, b[4] + 1e-4, b[5] + 1e-4);
    node.push(-1 - from, to - from);
    if (to - from <= LEAF) return at;
    const s = [0, 1, 2].map(d => b[d + 3] - b[d]),
      d = s.indexOf(Math.max(...s)),
      part = order.subarray(from, to);
    part.sort((x, y) => lo[x * 3 + d] + hi[x * 3 + d] - lo[y * 3 + d] - hi[y * 3 + d]);
    const mid = (from + to) >> 1,
      l = make(from, mid),
      r = make(mid, to);
    node[at * 2] = l;
    node[at * 2 + 1] = -r;
    return at;
  };
  make(0, n);
  return { box: Float32Array.from(box), node: Int32Array.from(node), order, corner, P };
}
const stack = new Int32Array(64);
function nearest(raycaster, hits) {
  const g = this.geometry,
    mat = this.material;
  if (mat === undefined) return;
  if (!g.boundingSphere) g.computeBoundingSphere();
  inv.copy(this.matrixWorld).invert();
  ray.copy(raycaster.ray).applyMatrix4(inv); // its direction is not one long if the thing has a size of its own; that is fine below
  if (!ray.intersectsSphere(g.boundingSphere)) return;
  let q = trees.get(g);
  if (!q) trees.set(g, (q = sort(g)));
  const o = ray.origin,
    ix = 1 / ray.direction.x,
    iy = 1 / ray.direction.y,
    iz = 1 / ray.direction.z,
    len = ray.direction.length(),
    { box, node, order, corner, P } = q,
    both = mat.side === T.DoubleSide,
    back = mat.side === T.BackSide;
  let best = Infinity,
    face = null,
    top = 0;
  stack[top++] = 0;
  while (top) {
    const k = stack[--top],
      b = k * 6;
    let x0 = (box[b] - o.x) * ix,
      x1 = (box[b + 3] - o.x) * ix,
      y0 = (box[b + 1] - o.y) * iy,
      y1 = (box[b + 4] - o.y) * iy,
      z0 = (box[b + 2] - o.z) * iz,
      z1 = (box[b + 5] - o.z) * iz;
    const near = Math.max(Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1)),
      far = Math.min(Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1));
    if (far < 0 || near > far || near * len > best) continue;
    const l = node[k * 2],
      r = node[k * 2 + 1];
    if (l >= 0) {
      stack[top++] = l;
      stack[top++] = -r;
      continue;
    }
    for (let i = -1 - l; i < -1 - l + r; i++) {
      const t = order[i],
        ia = corner(t, 0),
        ib = corner(t, 1),
        ic = corner(t, 2);
      A.fromBufferAttribute(P, ia);
      B.fromBufferAttribute(P, ib);
      C.fromBufferAttribute(P, ic);
      if (!(back ? ray.intersectTriangle(C, B, A, true, hit) : ray.intersectTriangle(A, B, C, !both, hit))) continue;
      const d = hit.distanceTo(o); // in its own measure, to compare
      if (d < best) (best = d), (face = { a: ia, b: ib, c: ic, t }), p1.copy(hit), a1.copy(A), b1.copy(B), c1.copy(C);
    }
  }
  if (!face) return;
  const point = p1.clone().applyMatrix4(this.matrixWorld),
    distance = raycaster.ray.origin.distanceTo(point);
  if (distance < raycaster.near || distance > raycaster.far) return;
  hits.push({ distance, point, object: this, face: { a: face.a, b: face.b, c: face.c, normal: T.Triangle.getNormal(a1, b1, c1, new T.Vector3()), materialIndex: 0 }, faceIndex: face.t });
}
// Only for shapes that never change. Small ones are quick enough as they are
export function quicken(m) {
  if (m.raycast !== T.Mesh.prototype.raycast || Array.isArray(m.material) || (m.geometry.index || m.geometry.attributes.position).count < 150) return;
  m.raycast = nearest;
  trees.has(m.geometry) || trees.set(m.geometry, sort(m.geometry));
}
