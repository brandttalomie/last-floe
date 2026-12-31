// The snow on the cabin roof: a layer of its own, thick where it has settled. Shots dig into it, and what is loose enough lets go: the
// piece below breaks off, slides down in blocks, drops over the edge and lands in a heap. It snows back on.
import * as T from 'three';
import { scene, hAt, puff } from './world.js';
import { mats, CABIN } from './town.js';
import { sky } from './weather.js';
const { sin, cos, min, max, abs, hypot, random, exp } = Math,
  r2 = () => random() * 2 - 1,
  ICE = new T.Color('#ffffff'),
  X = -3.1,
  Z = -4.7,
  A = 0.62, // how steep
  NX = 30,
  NW = 13,
  W = 5.56, // along the ridge
  L0 = -1.26, // from the ridge
  L1 = 1.36, // to the edge, a little over it
  DX = W / NX,
  DW = (L1 - L0) / NW,
  FULL = 0.17,
  H = [new Float32Array((NX + 1) * (NW + 1)), new Float32Array((NX + 1) * (NW + 1))], // thickness, front and back
  loose = [new Float32Array(NX + 1), new Float32Array(NX + 1)], // how badly each strip has been shaken
  at = (i, j) => j * (NX + 1) + i;
// from a side, a place along the ridge, a place down the slope and a height above the roof to the world
const place = (k, u, w, h, v) => {
  const s = k ? -1 : 1;
  return v.set(X + u, 2.78 + (0.085 + h) * cos(A) - w * sin(A), Z + s * (1.02 + (0.085 + h) * sin(A) + w * cos(A)));
};
const settle = (i, j) => FULL * (0.8 + 0.22 * sin(i * 0.9) * cos(j * 1.3) + 0.2 * (j / NW)) * min(1, 0.55 + 0.25 * min(i, NX - i));
const V = new T.Vector3(),
  RING = NX + 3, // the grid and one more row all round it, which makes the cut edge
  ROWS = NW + 3,
  N = RING * ROWS,
  pos = new Float32Array(N * 2 * 3),
  g = new T.BufferGeometry(),
  I = [];
for (let k = 0; k < 2; k++)
  for (let j = 0; j < ROWS - 1; j++)
    for (let i = 0; i < RING - 1; i++) {
      const a = k * N + j * RING + i,
        b = a + 1,
        c = a + RING,
        d = c + 1;
      k ? I.push(a, b, c, b, d, c) : I.push(a, c, b, b, c, d);
    }
g.setAttribute('position', new T.BufferAttribute(pos, 3));
g.setIndex(I);
g.boundingSphere = new T.Sphere(new T.Vector3(X, 2.8, Z), 4);
export const m = new T.Mesh(g, mats.snow);
m.castShadow = m.receiveShadow = true;
m.roof = true;
scene.add(m);
function shape() {
  let n = 0;
  for (let k = 0; k < 2; k++)
    for (let j = -1; j <= NW + 1; j++)
      for (let i = -1; i <= NX + 1; i++) {
        const a = max(0, min(NX, i)),
          b = max(0, min(NW, j)),
          h = H[k][at(a, b)],
          rim = a !== i || b !== j;
        place(k, -W / 2 + a * DX, L0 + b * DW, rim || h < 0.012 ? -0.05 : h, V).toArray(pos, n);
        n += 3;
      }
  g.attributes.position.needsUpdate = true;
  g.computeVertexNormals();
  g.boundingSphere.radius = 4;
}
// ---- coming down -----------------------------------------------------------------------------------------------------------------
const MAX = 150,
  blocks = [],
  heaps = [],
  O = new T.Object3D(),
  cube = new T.IcosahedronGeometry(0.62, 1).scale(1, 0.85, 1),
  bm = new T.InstancedMesh(cube, mats.snow, MAX),
  hm = new T.InstancedMesh(new T.SphereGeometry(1, 14, 8), mats.snow, 14);
for (const o of [bm, hm]) (o.castShadow = o.receiveShadow = true), (o.frustumCulled = false), (o.count = 0), scene.add(o);
{
  // blocks are square-ish slabs, not balls: flattened towards a box
  const p = cube.attributes.position;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, ...[p.getX(i), p.getY(i), p.getZ(i)].map(v => max(-0.5, min(0.5, v * 1.25))));
  cube.computeVertexNormals();
}
export let slabs = 0; // how many have let go, for the checks
export const falling = () => blocks.length;
export const heap = () => heaps;
// Everything from w0 down to the edge, half a width to each side of u0
function release(k, u0, w0, half) {
  let n = 0;
  for (let j = 0; j < NW; j += 2)
    for (let i = 0; i < NX; i += 2) {
      const u = -W / 2 + (i + 1) * DX,
        w = L0 + (j + 1) * DW,
        edge = half * (0.86 + 0.2 * sin(j * 2.1 + u0 * 9));
      if (abs(u - u0) > edge || w < w0) continue;
      let h = 0;
      for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) h += H[k][at(i + a, j + b)] / 4;
      for (let b = 0; b <= 2; b++) for (let a = 0; a <= 2; a++) if (j + b <= NW && i + a <= NX) H[k][at(i + a, j + b)] = 0;
      if (h < 0.03) continue;
      if (blocks.length < MAX) blocks.push({ k, u, w, h, wait: (L1 - w) * 0.1 + random() * 0.05, v: 0.2, free: false, x: 0, y: 0, z: 0, vx: r2() * 0.15, vy: 0, vz: 0, a: 0, r: r2() * 2, t: 0 });
      n++;
    }
  for (let i = 0; i <= NX; i++) if (abs(-W / 2 + i * DX - u0) < half + 0.3) loose[k][i] = 0;
  if (n) slabs++;
  return n;
}
// p: where it was hit, r: how wide a hole, f: how hard, 1 a pellet to 30 a blast. add: snow it brings along
export function punch(p, r, f, add = 0) {
  const k = p.z > Z ? 0 : 1,
    u0 = p.x - X,
    w0 = (abs(p.z - Z) - 1.02 - 0.17 * sin(A)) / cos(A);
  for (let j = 0; j <= NW; j++)
    for (let i = 0; i <= NX; i++) {
      const d = hypot(-W / 2 + i * DX - u0, L0 + j * DW - w0) / r;
      if (d < 1) H[k][at(i, j)] = max(0, min(0.45, H[k][at(i, j)] + (1 - d * d) * (add || -0.2)));
    }
  let sum = 0;
  for (let i = 0; i <= NX; i++) {
    const d = abs(-W / 2 + i * DX - u0);
    if (d < 0.7) loose[k][i] += f * (1 - d / 0.7);
    if (d < DX) sum = max(sum, loose[k][i]);
  }
  dirty = true;
  still = 0;
  if (sum < 7) return 0;
  const half = min(3, 0.55 + f * 0.09 + random() * 0.3);
  return release(k, u0, f > 12 ? L0 : max(L0, w0 - 0.5 - random() * 0.4), half);
}
export function blast(x, y, z, R) {
  const d = hypot(max(0, abs(x - X) - W / 2), max(0, abs(z - Z) - 2.1), max(0, y - 3.6));
  if (d > R * 0.8) return;
  const p = { x: max(X - 2.6, min(X + 2.6, x)), z: Z + (z > Z ? 1 : -1) * max(0.4, min(2, abs(z - Z))) };
  punch(p, R * 0.35, 30);
  if (d < R * 0.3) punch({ x: p.x, z: 2 * Z - p.z }, R * 0.2, 14);
}
let dirty = true,
  still = 0,
  shown = false;
// land(x, y, z, size): a block has come down there
export function tick(dt, on, land) {
  const yes = on('roof');
  if (yes !== shown) (shown = yes), (m.visible = yes), CABIN.snow?.layers.set(yes ? 31 : 0), yes || reset(); // the still snow it stands in for is neither seen nor hit
  if (!yes || dt <= 0) return;
  // back it comes: slowly by itself, fast when it is really snowing
  still += dt;
  if (still > 9 || sky.snow > 0.1) {
    const up = dt * (still > 9 ? 0.005 : 0) + dt * sky.snow * 0.012;
    for (let k = 0; k < 2; k++)
      for (let j = 0; j <= NW; j++)
        for (let i = 0; i <= NX; i++) {
          const n = at(i, j),
            to = settle(i, j) * (1 + 1.2 * sky.snow);
          if (H[k][n] < to) (H[k][n] = min(to, H[k][n] + up)), (since += up);
        }
    for (const s of loose) for (let i = 0; i <= NX; i++) s[i] = max(0, s[i] - dt * 0.05);
  }
  // redrawn when there is something to see, not for every hair
  if (dirty || since > 1.2) shape(), (dirty = false), (since = 0);
  for (let i = blocks.length; i--; ) {
    const q = blocks[i];
    if ((q.wait -= dt) > 0) continue;
    if (!q.free) {
      q.v += 5.2 * dt;
      q.w += q.v * dt;
      q.u += q.vx * dt;
      place(q.k, q.u, q.w, q.h * 0.5, V);
      if (random() < dt * 9) puff(V.x + r2() * 0.2, V.y + 0.05, V.z + r2() * 0.2, r2() * 0.4, 0.5 + random() * 0.7, r2() * 0.4, 0.16, 0.6, ICE, 0, 0.7);
      if (q.w > L1 + 0.05) (q.free = true), (q.vy = -sin(A) * q.v), (q.vz = (q.k ? -1 : 1) * cos(A) * q.v);
      Object.assign(q, { x: V.x, y: V.y, z: V.z });
      continue;
    }
    q.vy -= 11 * dt;
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    q.z += q.vz * dt;
    q.a += q.r * dt;
    if (q.y > hAt(q.x, q.z) + 0.08) continue;
    blocks.splice(i, 1);
    land(q.x, hAt(q.x, q.z), q.z, q.h);
    let p = heaps.find(p => hypot(p.x - q.x, p.z - q.z) < 0.55);
    if (!p) heaps.length > 13 && heaps.shift(), heaps.push((p = { x: q.x, z: q.z, r: 0.2, h: 0.03, t: 0, a: random() * 3 }));
    p.r = min(0.95, p.r + 0.09);
    p.h = min(0.46, p.h + q.h * 0.28);
    p.t = 0;
  }
  let n = 0;
  for (const q of blocks) {
    if (!q.x) place(q.k, q.u, q.w, q.h * 0.5, V), Object.assign(q, { x: V.x, y: V.y, z: V.z });
    O.position.set(q.x, q.y, q.z);
    O.rotation.set((q.k ? -1 : 1) * A + q.a, 0, q.a * 0.4);
    O.scale.set(DX * 2.05, q.h, DW * 2.05);
    O.updateMatrix();
    bm.setMatrixAt(n++, O.matrix);
  }
  if (n || bm.count) (bm.count = n), (bm.instanceMatrix.needsUpdate = true);
  n = 0;
  for (let i = heaps.length; i--; ) if ((heaps[i].t += dt) > 30) heaps.splice(i, 1);
  for (const p of heaps) {
    const k = min(1, (30 - p.t) / 10);
    O.position.set(p.x, hAt(p.x, p.z) - 0.03, p.z);
    O.rotation.set(0, p.a, 0);
    O.scale.set(p.r * (0.7 + 0.3 * k), max(0.004, p.h * k), p.r * 0.85 * (0.7 + 0.3 * k));
    O.updateMatrix();
    hm.setMatrixAt(n++, O.matrix);
  }
  if (n || hm.count) (hm.count = n), (hm.instanceMatrix.needsUpdate = true);
}
let since = 0;
export function reset() {
  for (let k = 0; k < 2; k++) for (let j = 0; j <= NW; j++) for (let i = 0; i <= NX; i++) H[k][at(i, j)] = settle(i, j);
  loose.forEach(s => s.fill(0));
  blocks.length = heaps.length = 0;
  bm.count = hm.count = 0;
  slabs = 0;
  still = 0;
  dirty = false;
  shape();
}
export const cover = () => H.map(h => h.reduce((a, b) => a + b, 0) / h.length); // average thickness, front and back
export const top = (k, u, w) => place(k, u, w, 0.1, new T.Vector3());
reset();
