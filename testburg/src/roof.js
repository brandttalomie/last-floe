// The snow on the cabin roof: a layer of its own, thick where it has settled. Shots dig into it, and what is loose enough lets go: the
// piece below breaks off, slides down in blocks, drops over the edge and lands in a heap. It snows back on.
import * as T from 'three';
import { scene, hAt, puff } from './world.js';
import { mats, CABIN } from './town.js';
import { sky } from './weather.js';
const { sin, cos, min, max, abs, hypot, random, exp } = Math,
  r2 = () => random() * 2 - 1,
  ICE = new T.Color('#ffffff'),
  V = new T.Vector3(),
  P = new T.Vector3(),
  DX = 5.56 / 30, // every roof has pieces of the same size
  DW = 2.62 / 13,
  FULL = 0.17;
export const roofs = [];
// One roof: two slopes that meet in a ridge. len: along the ridge, half: half a slope from ridge to eave, a: how steep, top: the middle of a
// slope, yaw: 0 if the ridge runs east and west. Everything inside is in the roof's own measure: u along the ridge, w down the slope
export class Roof {
  constructor({ x, z, len = 5.56, half = 1.25, a = 0.62, top = 2.78, yaw = 0 }) {
    Object.assign(this, { x, z, len, a, top, yaw, c: cos(yaw), s: sin(yaw), out: half * cos(a), L0: -half - 0.01, L1: half + 0.11 });
    const NX = (this.NX = Math.round(len / DX)),
      NW = (this.NW = Math.round((this.L1 - this.L0) / DW)),
      size = (NX + 1) * (NW + 1),
      RING = NX + 3, // the grid and one more row all round it, which makes the cut edge
      ROWS = NW + 3,
      N = RING * ROWS,
      g = new T.BufferGeometry(),
      I = [];
    this.dx = len / NX;
    this.dw = (this.L1 - this.L0) / NW;
    this.H = [new Float32Array(size), new Float32Array(size)]; // thickness, front and back
    this.loose = [new Float32Array(NX + 1), new Float32Array(NX + 1)]; // how badly each strip has been shaken
    for (let k = 0; k < 2; k++)
      for (let j = 0; j < ROWS - 1; j++)
        for (let i = 0; i < RING - 1; i++) {
          const a = k * N + j * RING + i,
            b = a + 1,
            c = a + RING,
            d = c + 1;
          k ? I.push(a, b, c, b, d, c) : I.push(a, c, b, b, c, d);
        }
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 6), 3));
    g.setIndex(I);
    g.boundingSphere = new T.Sphere(new T.Vector3(x, top, z), len / 2 + 1.4);
    const m = (this.m = new T.Mesh(g, mats.snow));
    m.castShadow = m.receiveShadow = true;
    m.roof = this;
    scene.add(m);
    Object.assign(this, { slabs: 0, still: 0, since: 0, dirty: false, due: 20 + random() * 50 });
    roofs.push(this);
    this.reset();
  }
  at(i, j) {
    return j * (this.NX + 1) + i;
  }
  // from a side, a place along the ridge, a place down the slope and a height above the roof to the world
  place(k, u, w, h, v) {
    const z = (k ? -1 : 1) * (this.out + (0.085 + h) * sin(this.a) + w * cos(this.a));
    return v.set(this.x + u * this.c + z * this.s, this.top + (0.085 + h) * cos(this.a) - w * sin(this.a), this.z - u * this.s + z * this.c);
  }
  // and back: where on the roof a point in the world is
  on(p) {
    const x = p.x - this.x,
      z = p.z - this.z,
      d = x * this.s + z * this.c;
    return { k: d > 0 ? 0 : 1, u: x * this.c - z * this.s, d, w: (abs(d) - this.out - 0.17 * sin(this.a)) / cos(this.a) };
  }
  settle(i, j) {
    return FULL * (0.8 + 0.22 * sin(i * 0.9) * cos(j * 1.3) + 0.2 * (j / this.NW)) * min(1, 0.55 + 0.25 * min(i, this.NX - i));
  }
  shape() {
    const { NX, NW, H, m, len, L0 } = this,
      pos = m.geometry.attributes.position;
    let n = 0;
    for (let k = 0; k < 2; k++)
      for (let j = -1; j <= NW + 1; j++)
        for (let i = -1; i <= NX + 1; i++) {
          const a = max(0, min(NX, i)),
            b = max(0, min(NW, j)),
            h = H[k][this.at(a, b)],
            rim = a !== i || b !== j;
          this.place(k, -len / 2 + a * this.dx, L0 + b * this.dw, rim || h < 0.012 ? -0.05 : h, V).toArray(pos.array, n);
          n += 3;
        }
    pos.needsUpdate = true;
    const keep = m.geometry.boundingSphere;
    m.geometry.computeVertexNormals();
    m.geometry.boundingSphere = keep;
    this.dirty = false;
    this.since = 0;
  }
  // Everything from w0 down to the edge, half a width to each side of u0
  release(k, u0, w0, half) {
    const { NX, NW, H, loose, len, L0, L1, dx, dw } = this;
    let n = 0;
    for (let j = 0; j < NW; j += 2)
      for (let i = 0; i < NX; i += 2) {
        const u = -len / 2 + (i + 1) * dx,
          w = L0 + (j + 1) * dw,
          edge = half * (0.86 + 0.2 * sin(j * 2.1 + u0 * 9));
        if (abs(u - u0) > edge || w < w0) continue;
        let h = 0;
        for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) h += H[k][this.at(min(NX, i + a), min(NW, j + b))] / 4;
        for (let b = 0; b <= 2; b++) for (let a = 0; a <= 2; a++) if (j + b <= NW && i + a <= NX) H[k][this.at(i + a, j + b)] = 0;
        if (h < 0.03) continue;
        if (blocks.length < MAX) blocks.push({ R: this, k, u, w, h, wait: (L1 - w) * 0.1 + random() * 0.05, v: 0.2, free: false, x: 0, y: 0, z: 0, vx: r2() * 0.15, vy: 0, vz: 0, a: 0, r: r2() * 2, t: 0 });
        n++;
      }
    for (let i = 0; i <= NX; i++) if (abs(-len / 2 + i * dx - u0) < half + 0.3) loose[k][i] = 0;
    if (n) this.slabs++;
    return n;
  }
  // p: where it was hit, r: how wide a hole, f: how hard, 1 a pellet to 30 a blast. add: snow it brings along
  punch(p, r, f, add = 0) {
    const { NX, NW, H, loose, len, L0, dx, dw } = this,
      { k, u: u0, w: w0 } = this.on(p);
    for (let j = 0; j <= NW; j++)
      for (let i = 0; i <= NX; i++) {
        const d = hypot(-len / 2 + i * dx - u0, L0 + j * dw - w0) / r,
          n = this.at(i, j);
        if (d < 1) H[k][n] = max(0, min(0.45, H[k][n] + (1 - d * d) * (add || -0.2)));
      }
    let sum = 0;
    for (let i = 0; i <= NX; i++) {
      const d = abs(-len / 2 + i * dx - u0);
      if (d < 0.7) loose[k][i] += f * (1 - d / 0.7);
      if (d < dx) sum = max(sum, loose[k][i]);
    }
    this.dirty = true;
    this.still = 0;
    if (sum < 7) return 0;
    return this.release(k, u0, f > 12 ? L0 : max(L0, w0 - 0.5 - random() * 0.4), min(3, 0.55 + f * 0.09 + random() * 0.3));
  }
  // from a place on the roof in its own measure: u along the ridge, d out from it
  world(u, d) {
    return P.set(this.x + u * this.c + d * this.s, 0, this.z - u * this.s + d * this.c);
  }
  blast(x, y, z, R) {
    const q = this.on({ x, z }),
      wide = this.len / 2,
      deep = this.out * 2;
    const d = hypot(max(0, abs(q.u) - wide), max(0, abs(q.d) - deep), max(0, y - this.top - 0.8));
    if (d > R * 0.8) return;
    const u = max(0.2 - wide, min(wide - 0.2, q.u)),
      e = (q.d > 0 ? 1 : -1) * max(0.4, min(this.out * 1.96, abs(q.d)));
    this.punch(this.world(u, e), R * 0.35, 30);
    if (d < R * 0.3) this.punch(this.world(u, -e), R * 0.2, 14);
  }
  // it snows back on, slowly by itself, fast when it is really snowing
  grow(dt) {
    const { NX, NW, H } = this;
    this.still += dt;
    if (this.still > 9 || sky.snow > 0.1) {
      const up = dt * (this.still > 9 ? 0.005 : 0) + dt * sky.snow * 0.012;
      for (let k = 0; k < 2; k++)
        for (let j = 0; j <= NW; j++)
          for (let i = 0; i <= NX; i++) {
            const n = this.at(i, j),
              to = this.settle(i, j) * (1 + 1.2 * sky.snow);
            if (H[k][n] < to) (H[k][n] = min(to, H[k][n] + up)), (this.since += up);
          }
      for (const s of this.loose) for (let i = 0; i <= NX; i++) s[i] = max(0, s[i] - dt * 0.05);
    }
  }
  reset() {
    const { NX, NW, H } = this;
    for (let k = 0; k < 2; k++) for (let j = 0; j <= NW; j++) for (let i = 0; i <= NX; i++) H[k][this.at(i, j)] = this.settle(i, j);
    this.loose.forEach(s => s.fill(0));
    this.slabs = this.still = 0;
    this.shape();
  }
}
// ---- coming down -----------------------------------------------------------------------------------------------------------------
const MAX = 150,
  blocks = [],
  heaps = [],
  O = new T.Object3D(),
  cube = new T.IcosahedronGeometry(0.62, 1).scale(1, 0.85, 1),
  bm = new T.InstancedMesh(cube, mats.snow, MAX),
  hm = new T.InstancedMesh(new T.SphereGeometry(1, 14, 8), mats.snow, 24);
for (const o of [bm, hm]) (o.castShadow = o.receiveShadow = true), (o.frustumCulled = false), (o.count = 0), scene.add(o);
{
  // blocks are square-ish slabs, not balls: flattened towards a box
  const p = cube.attributes.position;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, ...[p.getX(i), p.getY(i), p.getZ(i)].map(v => max(-0.5, min(0.5, v * 1.25))));
  cube.computeVertexNormals();
}
export const falling = () => blocks.length;
export const heap = () => heaps;
const MIDDLE = new Roof({ x: -3.1, z: -4.7 }); // the cabin in the town
export const m = MIDDLE.m;
export const blast = (x, y, z, R) => roofs.forEach(r => r.blast(x, y, z, R));
let shown = false;
// land(x, y, z, size): a block has come down there
export function tick(dt, on, land, me = MIDDLE) {
  const yes = on('roof');
  if (yes !== shown) {
    shown = yes;
    for (const r of roofs) r.m.visible = yes || r !== MIDDLE;
    CABIN.snow?.layers.set(yes ? 31 : 0); // the still snow it stands in for is neither seen nor hit
    yes || reset();
  }
  if (!yes || dt <= 0) return;
  for (const r of roofs) {
    if (hypot(r.x - me.x, r.z - me.z) > 40) continue;
    r.grow(dt);
    // now and then some of it has had enough and comes down by itself, sooner when it snows
    if (on('homes') && r !== MIDDLE && (r.due -= dt * (1 + 3 * sky.snow)) < 0) {
      r.due = 35 + random() * 60;
      const k = random() < 0.5 ? 0 : 1;
      r.release(k, r2() * r.len * 0.35, random() * 0.5, 0.6 + random() * 0.5), (r.dirty = true), (r.still = 0);
    }
    // redrawn when there is something to see, not for every hair
    if (r.dirty || r.since > 1.2) r.shape();
  }
  for (let i = blocks.length; i--; ) {
    const q = blocks[i],
      { R } = q,
      { a: A, L1 } = R;
    if ((q.wait -= dt) > 0) continue;
    if (!q.free) {
      q.v += 5.2 * dt;
      q.w += q.v * dt;
      q.u += q.vx * dt;
      R.place(q.k, q.u, q.w, q.h * 0.5, V);
      if (random() < dt * 9) puff(V.x + r2() * 0.2, V.y + 0.05, V.z + r2() * 0.2, r2() * 0.4, 0.5 + random() * 0.7, r2() * 0.4, 0.16, 0.6, ICE, 0, 0.7);
      if (q.w > L1 + 0.05) (q.free = true), (q.vy = -sin(A) * q.v), (q.out = (q.k ? -1 : 1) * cos(A) * q.v), (q.vz = q.out * R.c - q.vx * R.s), (q.vx = q.out * R.s + q.vx * R.c);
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
    if (!p) heaps.length > 23 && heaps.shift(), heaps.push((p = { x: q.x, z: q.z, r: 0.2, h: 0.03, t: 0, a: random() * 3 }));
    p.r = min(0.95, p.r + 0.09);
    p.h = min(0.46, p.h + q.h * 0.28);
    p.t = 0;
  }
  let n = 0;
  for (const q of blocks) {
    if (!q.x) q.R.place(q.k, q.u, q.w, q.h * 0.5, V), Object.assign(q, { x: V.x, y: V.y, z: V.z });
    O.position.set(q.x, q.y, q.z);
    O.rotation.set((q.k ? -1 : 1) * q.R.a + q.a, q.R.yaw, q.a * 0.4, 'YXZ');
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
export function reset() {
  roofs.forEach(r => r.reset());
  blocks.length = heaps.length = 0;
  bm.count = hm.count = 0;
}
// for the checks: the cabin's
export const slabs = () => MIDDLE.slabs;
export const cover = () => MIDDLE.H.map(h => h.reduce((a, b) => a + b, 0) / h.length); // average thickness, front and back
export const top = (k, u, w) => MIDDLE.place(k, u, w, 0.1, new T.Vector3());
