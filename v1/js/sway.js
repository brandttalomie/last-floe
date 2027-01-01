// (Tried out in testburg/src/sway.js and cloth.js.)
// Clothes that arrive a moment after the penguin does. The game's own models are kept, stitches and all:
// - hanging ones (poncho, bandana, stole, mullet, paper trail...) are bent by a small net of points that falls, swings and stays off the body
// - carried ones (backpack, guitar, balloons...) hang from their strap on a spring
// - wings flap
import * as T from 'three';
import { stand } from './batch.js';
import { corners } from './look.js';
const { sin, cos, min, max, abs, PI, hypot, atan2 } = Math,
  clamp = (v, a, b) => max(a, min(b, v)),
  A = new T.Vector3(),
  B = new T.Vector3(),
  C = new T.Vector3(),
  Q = new T.Quaternion(),
  E = new T.Euler(),
  M = new T.Matrix4();
// The body's outline comes from penguin.js, which uses this file: handed over once, or the two would each wait for the other.
export let girth, front, home;
export const breeze = { v: 0.5, floor: 0 }; // how windy it is here, and how low cloth can fall
export function outfit(o) {
  ({ girth, front, home } = o);
}
// a flipper is a paddle, wider than it is thick: a row of balls down each edge and the middle
const PADDLE = [[-0.05, 0], [-0.17, -0.05], [-0.17, 0.05], [-0.3, -0.07], [-0.3, 0.05], [-0.43, -0.06], [-0.43, 0.04], [-0.54, 0]];
// The space one penguin takes up right now. Worked out once a frame and shared by every cloth near it.
export function shapeOf(k, o = { fl: [] }) {
  const p = k.p;
  o.m = p.torso.matrixWorld.elements;
  o.i = (o.inv ||= new T.Matrix4()).copy(p.torso.matrixWorld).invert().elements;
  A.set(0, 0.17, 0.01).applyMatrix4(p.head.matrixWorld);
  o.hx = A.x;
  o.hy = A.y;
  o.hz = A.z;
  o.hr = 0.285 * (k.form?.hs || 1);
  o.fat = Math.max(1, p.all[0].scale.x, p.all[0].scale.z); // a jiggling belly takes more room
  o.fl.length = 0;
  for (const f of p.fl)
    for (const [y, z] of PADDLE) {
      A.set(0, y, z).applyMatrix4(f.matrixWorld);
      o.fl.push(A.x, A.y, A.z);
    }
  for (const [y, z] of [[0.13, -0.36], [0.06, -0.45], [0, -0.53]]) A.set(0, y, z).applyMatrix4(p.torso.matrixWorld), o.fl.push(A.x, A.y, A.z); // the tail
  A.setFromMatrixPosition(p.torso.matrixWorld);
  o.x = A.x;
  o.y = A.y;
  o.z = A.z;
  return o;
}
const sm = (a, b, x) => ((x = Math.max(0, Math.min(1, (x - a) / (b - a)))), x * x * (3 - 2 * x));
// ---- what hangs, and how. rest(u, w): where the net lies on the model, u across and w down, both 0 to 1. bind: the way back
// top row is sewn on. nx, ny squares; loop: goes all the way round; stiff: how much it wants its own shape back; fall: weight
const panel = (y0, y1, wide, o) => ({
  nx: 2,
  ny: 4,
  rest: (u, w) => {
    const y = y0 + (y1 - y0) * w;
    return [(u - 0.5) * 2 * wide, y, front(y) + 0.02];
  },
  bind: (x, y, z) => (z > 0.2 && y < y0 && abs(x) < wide * 1.6 ? [x / (2 * wide) + 0.5, (y0 - y) / (y0 - y1)] : [0.5, 0]),
  ...o,
});
const hem = a => 0.83 - 0.25 * abs(sin(a)) ** 2.2,
  HZ = 0.03,
  trail = new T.CatmullRomCurve3([[0, 0.5, -0.617], [0, 0.3, -0.625], [0.02, 0.09, -0.65], [0.05, 0.03, -0.78], [-0.03, 0.045, -0.95], [0.07, 0.025, -1.12], [0, 0.05, -1.3]].map(p => new T.Vector3(...p))),
  trailP = trail.getPoints(80);
const HANG = {
  zig: {
    nx: 14,
    ny: 4,
    loop: true,
    stiff: 0.05,
    fall: 10,
    rest: (u, w) => {
      const a = u * 2 * PI,
        y = 1.075 + (hem(a) - 1.075) * w,
        r = max(0.205 + 0.03 * w, girth(y) * 1.02 + 0.05);
      return [cos(a) * r, y, sin(a) * r + (sin(a) > 0 ? front(y) - girth(y) : 0) * abs(sin(a))];
    },
    bind: (x, y, z) => {
      const a = atan2(z, x);
      return [a / (2 * PI) + 1, (1.075 - y) / (1.075 - hem(a))];
    },
  },
  dots: {
    nx: 4,
    ny: 4,
    stiff: 0.05,
    fall: 10,
    rest: (u, w) => {
      const y = 1.045 - 0.4 * w,
        a = (u * 2 - 1) * 1.25 * max(0.18, 1 - w) ** 0.8,
        r = max(0.24, girth(y));
      return [sin(a) * r, y, front(y) - girth(y) + cos(a) * r + 0.035];
    },
    bind: (x, y, z) => {
      const w = (1.0 - y) / 0.36;
      return z < 0 || w < 0 ? [0.5, 0] : [atan2(x, z) / (2.5 * max(0.18, 1 - w) ** 0.8) + 0.5, w];
    },
  },
  race: {
    nx: 2,
    ny: 6,
    stiff: 0.004,
    fall: 6,
    air: 1.4,
    rest: (u, w) => [0.22 + 0.43 * w, 1.03 + (u - 0.5) * 0.36, -0.14 - 0.5 * w],
    bind: (x, y, z) => (x > 0.21 && z < -0.13 ? [(y - 1.03) / 0.36 + 0.5, ((x - 0.22) / 0.43 + (-0.14 - z) / 0.5) / 2] : [0.5, 0]),
  },
  leo: panel(0.9, 0.46, 0.2, { stiff: 0.03, fall: 12 }),
  fair: panel(0.86, 0.52, 0.15, { stiff: 0.012, fall: 12 }),
  candy: panel(0.92, 0.53, 0.18, { ny: 3, stiff: 0.11, fall: 12 }),
  medal: panel(0.95, 0.5, 0.12, { ny: 3, stiff: 0.09, fall: 14 }),
  mullet: {
    nx: 4,
    ny: 4,
    stiff: 0.07,
    fall: 7,
    rest: (u, w) => {
      const a = (u * 2 - 1) * 1.2,
        q = 0.22 + 0.13 * w;
      return [-sin(a) * q, 0.18 - 0.46 * w, HZ - cos(a) * q];
    },
    bind: (x, y, z) => (z < HZ + 0.03 && y < 0.18 ? [atan2(-x, HZ - z) / 2.4 + 0.5, (0.18 - y) / 0.46] : [0.5, 0]),
  },
  tp: {
    nx: 1,
    ny: 9,
    stiff: 0,
    fall: 10,
    drag: 0.25,
    plain: true, // no ink on the paper itself: it would show through every fold
    rest: (u, w) => {
      const p = trail.getPoint(w);
      return [p.x + (u - 0.5) * 0.185, p.y, p.z];
    },
    bind: (x, y, z) => {
      if (z > -0.606) return [0.5, 0];
      let d = 9,
        n = 0;
      trailP.forEach((p, i) => {
        const q = hypot(p.y - y, p.z - z);
        if (q < d) (d = q), (n = i);
      });
      return d > 0.04 ? [0.5, 0] : [(x - trailP[n].x) / 0.185 + 0.5, n / 80];
    },
  },
};
// one copy of each model, with every point told which four knots of the net carry it
const cut = new Map();
function sewn(geo, K) {
  let g = cut.get(geo.id);
  if (g) return g;
  g = geo.clone();
  corners(g);
  const p = g.attributes.position,
    I = new Uint16Array(p.count * 4),
    S = new Float32Array(p.count * 4),
    cols = K.loop ? K.nx : K.nx + 1;
  for (let i = 0; i < p.count; i++) {
    let [u, w] = K.bind(p.getX(i), p.getY(i), p.getZ(i));
    u = K.loop ? (((u % 1) + 1) % 1) * K.nx : clamp(u, 0, 1) * K.nx;
    w = clamp(w, 0, 1) * K.ny;
    const a = min(K.nx - 1, u | 0),
      b = min(K.ny - 1, w | 0),
      f = u - a,
      h = w - b,
      n = (x, y) => y * cols + (K.loop ? x % K.nx : x);
    I.set([n(a, b), n(a + 1, b), n(a, b + 1), n(a + 1, b + 1)], i * 4);
    S.set([(1 - f) * (1 - h), f * (1 - h), (1 - f) * h, f * h], i * 4);
  }
  g.setAttribute('skinIndex', new T.BufferAttribute(I, 4));
  g.setAttribute('skinWeight', new T.BufferAttribute(S, 4));
  g.inked = g;
  if (K.plain) {
    const T3 = g.index.array,
      L = [];
    for (let i = 0; i < T3.length; i += 3) if ([0, 1, 2].every(n => I[T3[i + n] * 4] < cols && S[T3[i + n] * 4 + 2] + S[T3[i + n] * 4 + 3] === 0)) L.push(T3[i], T3[i + 1], T3[i + 2]);
    g.inked = g.clone();
    g.inked.setIndex(L);
  }
  cut.set(geo.id, g);
  return g;
}
const STEP = 1 / 60;
class Hang {
  constructor(k, x, K) {
    Object.assign(this, { k, x, K, acc: 0, geo: x.geo });
    const g = sewn(x.geo.hi || x.geo, K),
      cols = (this.cols = K.loop ? K.nx : K.nx + 1),
      n = cols * (K.ny + 1);
    // how far each knot lies off the body on the model, so the body never pushes it further than it was drawn
    const p = k.p,
      s = x.parent === p.head;
    x.updateMatrix();
    M.copy(x.matrix);
    if (s) M.premultiply(new T.Matrix4().makeScale(1.2, 1.2, 1.2).setPosition(0, 0.925, 0)).premultiply(new T.Matrix4().makeScale(1 / 1.02, 1 / 0.9, 1 / 1.02));
    this.N = Array.from({ length: n }, (_, q) => {
      const i = q % cols,
        j = (q / cols) | 0,
        r = new T.Vector3(...K.rest(i / K.nx, j / K.ny)),
        l = r.clone().applyMatrix4(M),
        y = max(0.03, l.y);
      return { i, j, r, w: j / K.ny, off: hypot(l.x, l.z - (front(y) - girth(y))) - girth(y), x: 0, y: 0, z: 0, ox: 0, oy: 0, oz: 0, W: new T.Vector3() };
    });
    this.S = [];
    const id = (i, j) => j * cols + (K.loop ? (i + cols) % cols : i),
      tie = (a, b) => this.S.push([a, b, 1]);
    for (let j = 0; j <= K.ny; j++)
      for (let i = 0; i < cols; i++) {
        if (K.loop || i < K.nx) j && tie(id(i, j), id(i + 1, j));
        if (j < K.ny) tie(id(i, j), id(i, j + 1));
        if (j < K.ny && (K.loop || i < K.nx)) tie(id(i, j), id(i + 1, j + 1)), tie(id(i + 1, j), id(i, j + 1));
      }
    this.id = id;
    this.sk = new T.Skeleton(Array.from({ length: n }, () => new T.Bone()));
    this.sk.update = () => this.sk.boneTexture && (this.sk.boneTexture.needsUpdate = true);
    const mesh = (m, g) => {
      const o = new T.SkinnedMesh(g, m);
      o.bindMode = 'detached'; // the knots are measured on the ice, which bobs, and not in the world
      o.bind(this.sk, new T.Matrix4());
      o.frustumCulled = o.matrixAutoUpdate = false;
      o.raycast = () => {};
      o.visible = false;
      return o;
    };
    this.m = mesh(x.mat, g);
    this.m.castShadow = this.m.receiveShadow = true;
    home().add(this.m);
    this.fresh = true;
  }
  // where each knot would be if it did not move at all
  aim() {
    const e = this.x.matrixWorld;
    for (const p of this.N) p.W.copy(p.r).applyMatrix4(e);
  }
  settle() {
    for (const p of this.N) (p.x = p.ox = p.W.x), (p.y = p.oy = p.W.y), (p.z = p.oz = p.W.z);
    for (const s of this.S) s[2] = this.N[s[0]].W.distanceTo(this.N[s[1]].W);
    this.fresh = false;
  }
  tick(dt, t, body, on) {
    const x = this.x,
      show = on && x.visible && !this.k.hidden;
    x.geo = on ? null : this.geo; // the stiff one steps aside
    x.geo0 = this.geo;
    this.m.visible = show;
    if (!show) return void (this.fresh = true);
    this.m.material = x.mat;
    this.aim();
    const a = this.N[0];
    if (this.fresh || hypot(a.W.x - a.x, a.W.y - a.y, a.W.z - a.z) > 1.2) this.settle();
    this.acc = min(this.acc + dt, 0.05);
    while (this.acc >= STEP) {
      this.acc -= STEP;
      this.step(t, body);
    }
    for (const p of this.N) if (!p.j) (p.x = p.W.x), (p.y = p.W.y), (p.z = p.W.z);
    for (const p of this.N) p.j && this.clear(p, body);
    this.show();
  }
  step(t, body) {
    const { K, N } = this,
      wind = breeze.v * (K.air || 0.5);
    for (const p of N) {
      if (!p.j) {
        p.x = p.W.x;
        p.y = p.W.y;
        p.z = p.W.z;
        continue;
      }
      const { x, y, z } = p,
        g = wind * (0.5 + 0.5 * sin(t * 1.4 + x) + 0.6 * sin(t * 5.3 + y * 5 + z * 3));
      let vx = (x - p.ox) * 0.965,
        vy = (y - p.oy) * 0.965,
        vz = (z - p.oz) * 0.965;
      const s = hypot(vx, vy, vz);
      if (s > 0.13) (vx *= 0.13 / s), (vy *= 0.13 / s), (vz *= 0.13 / s);
      // it wants its own shape back, near the seam more than at the hem
      const q = K.stiff * (1.7 - p.w);
      p.x = x + vx + (p.W.x - x) * q + g * 3 * STEP * STEP;
      p.y = y + vy + (p.W.y - y) * q - K.fall * (1 - min(1, K.stiff * 22)) * STEP * STEP;
      p.z = z + vz + (p.W.z - z) * q + g * 0.8 * STEP * STEP;
      p.ox = x;
      p.oy = y;
      p.oz = z;
    }
    for (let n = 3; n--; ) {
      for (const [a, b, l] of this.S) {
        const p = N[a],
          q = N[b],
          dx = q.x - p.x,
          dy = q.y - p.y,
          dz = q.z - p.z,
          d = hypot(dx, dy, dz) || 1e-4,
          k = (d - l) / d / (p.j && q.j ? 2 : 1);
        if (p.j) (p.x += dx * k), (p.y += dy * k), (p.z += dz * k);
        if (q.j) (q.x -= dx * k), (q.y -= dy * k), (q.z -= dz * k);
      }
      if (n % 2 === 0) for (const p of N) p.j && this.clear(p, body);
    }
  }
  clear(p, b) {
    const g = breeze.floor + 0.02;
    if (p.y < g) {
      p.y = g;
      const f = this.K.drag || 0.5;
      p.ox += (p.x - p.ox) * f;
      p.oz += (p.z - p.oz) * f;
    }
    if (!b) return;
    const i = b.i,
      x = i[0] * p.x + i[4] * p.y + i[8] * p.z + i[12],
      y = i[1] * p.x + i[5] * p.y + i[9] * p.z + i[13],
      z = i[2] * p.x + i[6] * p.y + i[10] * p.z + i[14];
    if (y < -0.1 || y > 1.1) return;
    const h = max(0.03, y),
      r0 = girth(h),
      c = front(h) - r0,
      dz = z - c,
      d = hypot(x, dz) || 1e-3,
      r = r0 * b.fat + min(0.05, p.off);
    if (d >= r) return;
    const X = (x / d) * r,
      Z = c + (dz / d) * r,
      m = b.m;
    p.x = m[0] * X + m[4] * y + m[8] * Z + m[12];
    p.y = m[1] * X + m[5] * y + m[9] * Z + m[13];
    p.z = m[2] * X + m[6] * y + m[10] * Z + m[14];
    // pushed out by the body it rests there, and does not spring off again: that was a twitch in a scarf now and then
    p.ox += (p.x - p.ox) * 0.4;
    p.oy += (p.y - p.oy) * 0.4;
    p.oz += (p.z - p.oz) * 0.4;
  }
  // each knot carries its part of the model: moved with it, and turned the way the net has turned there
  show() {
    const { N, K, cols, id } = this,
      out = this.sk.boneMatrices,
      base = this.x.matrixWorld.elements;
    for (let n = 0; n < N.length; n++) {
      const p = N[n];
      M.identity();
      if (p.j) {
        const a = N[id(K.loop ? p.i + 1 : min(cols - 1, p.i + 1), p.j)],
          b = N[id(K.loop ? p.i - 1 : max(0, p.i - 1), p.j)],
          c = N[id(p.i, min(K.ny, p.j + 1))],
          d = N[id(p.i, p.j - 1)];
        // the frame now, times the frame on the model turned back
        frame(F1, a.x - b.x, a.y - b.y, a.z - b.z, c.x - d.x, c.y - d.y, c.z - d.z);
        frame(F0, a.W.x - b.W.x, a.W.y - b.W.y, a.W.z - b.W.z, c.W.x - d.W.x, c.W.y - d.W.y, c.W.z - d.W.z);
        M.multiplyMatrices(F1, F0.transpose());
      }
      L.fromArray(base).setPosition(0, 0, 0);
      M.multiply(L);
      const { x, y, z } = p.r,
        e = M.elements;
      e[12] = p.x - (e[0] * x + e[4] * y + e[8] * z);
      e[13] = p.y - (e[1] * x + e[5] * y + e[9] * z);
      e[14] = p.z - (e[2] * x + e[6] * y + e[10] * z);
      M.toArray(out, n * 16);
    }
  }
  drop() {
    this.x.geo = this.geo;
    this.m.removeFromParent();
    this.sk.dispose();
  }
}
const F0 = new T.Matrix4(),
  F1 = new T.Matrix4(),
  L = new T.Matrix4();
function frame(m, ax, ay, az, bx, by, bz) {
  A.set(ax, ay, az).normalize();
  C.crossVectors(A, B.set(bx, by, bz));
  if (C.lengthSq() < 1e-10) C.set(0, 0, 1);
  C.normalize();
  B.crossVectors(C, A);
  m.makeBasis(A, B, C);
}
// ---- what is carried. at: where the strap holds it. x: furthest it swings away from the back, z: to the side. up: it stands or floats
const CARRY = {
  pack: { at: [0, 0.88, -0.33], x: 0.32, z: 0.2, k: 150, d: 9 },
  surf: { at: [0, 0.85, -0.4], x: 0.14, z: 0.24, k: 90, d: 6 },
  guitar: { at: [0, 0.9, -0.38], x: 0.35, z: 0.38, k: 70, d: 4.5 },
  jet: { at: [0, 0.85, -0.36], x: 0.16, z: 0.1, k: 220, d: 13 },
  fish: { at: [0, 0.72, -0.42], x: 0.45, z: 0.5, k: 90, d: 4 },
  sushi: { at: [0, 0.9, -0.33], x: 0.14, z: 0.1, k: 160, d: 9 },
  potty: { at: [0, 0.95, -0.36], x: 0.2, z: 0.16, k: 120, d: 7 },
  shell: { at: [0, 0.8, -0.33], x: 0.1, z: 0.1, k: 200, d: 12 },
  chick: { at: [0, 0.85, -0.33], x: 0.26, z: 0.2, k: 130, d: 7 },
  kickme: { at: [0, 0.86, -0.34], x: 0.85, z: 0.12, k: 30, d: 3, air: 1.4 },
  balloons: { at: [0, 0.82, -0.4], x: 0.7, z: 0.6, k: 16, d: 3.2, up: true, air: 0.9 },
  tube: { at: [0, 0.45, 0], x: 0.17, z: 0.17, k: 170, d: 7, ring: true },
};
// Balloons and their strings float, the harness they are tied to does not: a model cut where its pieces do not touch
const loose = new Map();
function floats(geo) {
  if (loose.has(geo.id)) return loose.get(geo.id);
  const I = geo.index.array,
    Y = geo.attributes.position,
    up = Int32Array.from({ length: Y.count }, (_, i) => i),
    root = i => {
      while (up[i] !== i) i = up[i] = up[up[i]];
      return i;
    };
  for (let i = 0; i < I.length; i += 3) (up[root(I[i])] = root(I[i + 1])), (up[root(I[i + 1])] = root(I[i + 2]));
  const top = new Float32Array(Y.count);
  for (let i = 0; i < Y.count; i++) top[root(i)] = max(top[root(i)], Y.getY(i));
  const two = [true, false].map(high => {
    const g = geo.clone(),
      L = [];
    for (let i = 0; i < I.length; i += 3) if (top[root(I[i])] > 1.2 === high) L.push(I[i], I[i + 1], I[i + 2]);
    g.setIndex(L);
    return g;
  });
  loose.set(geo.id, two);
  return two;
}
class Carry {
  constructor(k, x, K, also) {
    if (K.up) {
      const [a, b] = floats(x.geo.hi || x.geo);
      x.geo = a;
      const tie = stand(b, x.mat, x.o);
      x.parent.add(tie);
      tie.base = x.base;
      k.p.all.push(tie);
    }
    Object.assign(this, { also, k, x, K, ax: 0, az: 0, vx: 0, vz: 0, was: null, vel: new T.Vector3(), lag: new T.Vector3() });
    this.p0 = x.position.clone();
    this.q0 = x.quaternion.clone();
    this.at = new T.Vector3(...K.at);
  }
  tick(dt, t, body, on) {
    const { x, K } = this,
      s = K.up ? -1 : 1;
    if (!on || !dt) {
      x.position.copy(this.p0);
      x.quaternion.copy(this.q0);
      if (this.also) this.also.position.set(0, 0, 0), this.also.quaternion.identity();
      this.was = null;
      return;
    }
    const w = x.parent.matrixWorld;
    A.copy(this.at).applyMatrix4(w);
    if (!this.was || A.distanceTo(this.was) > 0.8) (this.was = A.clone()), this.vel.set(0, 0, 0), this.lag.set(0, 0, 0);
    B.subVectors(A, this.was).divideScalar(dt);
    this.was.copy(A);
    // the push it feels, as the wearer sees it
    C.subVectors(B, this.vel);
    this.vel.copy(B);
    w.decompose(A, Q, B);
    Q.invert();
    C.applyQuaternion(Q);
    A.copy(this.vel).applyQuaternion(Q);
    this.lag.lerp(A, min(1, dt * 6));
    B.set(0, -1, 0).applyQuaternion(Q); // which way is down for it
    const lim = v => clamp(v, -6, 6),
      wind = breeze.v * (K.air || 0) * (sin(t * 1.7 + this.k.seed) + 0.6 * sin(t * 4.9 + this.k.seed * 2)) * 0.12,
      tx = K.ring ? 0 : (max(0, this.lag.z) * 0.09 * (K.up ? 1.5 : 1) + (K.air ? 0.06 : 0) + wind) * s - (K.up ? 0 : B.z * 0.25),
      tz = -this.lag.x * 0.07 * s + (K.up ? 0 : B.x * K.z) + wind * 0.7;
    this.vx += lim(C.z) * 1.1 * s + lim(-C.y) * 0.5 * (K.ring ? 0.3 : 1);
    this.vz -= lim(C.x) * 1.1 * s;
    for (let n = 0; n < 2; n++) {
      const d = min(dt, 0.033) / 2;
      this.vx += ((tx - this.ax) * K.k - this.vx * K.d) * d;
      this.vz += ((tz - this.az) * K.k - this.vz * K.d) * d;
      this.ax += this.vx * d;
      this.az += this.vz * d;
    }
    // it knocks against the back and never goes through it
    const [lo, hi] = K.ring ? [-K.x, K.x] : K.up ? [-K.x, 0.12] : [-0.02, K.x];
    if (this.ax < lo) (this.ax = lo), (this.vx *= -0.35);
    if (this.ax > hi) (this.ax = hi), (this.vx *= -0.35);
    if (abs(this.az) > K.z) (this.az = K.z * Math.sign(this.az)), (this.vz *= -0.35);
    Q.setFromEuler(E.set(this.ax, 0, this.az));
    x.quaternion.copy(Q).multiply(this.q0);
    x.position.copy(this.p0).sub(this.at).applyQuaternion(Q).add(this.at);
    if (this.also) this.also.position.copy(x.position), this.also.quaternion.copy(x.quaternion);
  }
  drop() {}
}
// ---- wings, each on its own hinge ---------------------------------------------------------------------------------------------
const pair = new Map();
class Wings {
  constructor(k, x) {
    Object.assign(this, { k, x, geo: x.geo, f: 0, go: 0.12, was: new T.Vector3() });
    const g = x.geo.hi || x.geo;
    if (!pair.has(g.id)) {
      const I = g.index.array,
        X = g.attributes.position;
      pair.set(g.id, [-1, 1].map(s => {
        const h = g.clone(),
          L = [];
        for (let i = 0; i < I.length; i += 3) if ((X.getX(I[i]) + X.getX(I[i + 1]) + X.getX(I[i + 2])) * s > 0) L.push(I[i], I[i + 1], I[i + 2]);
        h.setIndex(L);
        return h;
      }));
    }
    this.two = pair.get(g.id).map((h, n) => {
      const o = stand(h, x.mat, x.o);
      o.s = n ? 1 : -1;
      o.hinge = new T.Vector3(o.s * 0.05, 0.84, -0.36);
      x.parent.add(o);
      return o;
    });
  }
  tick(dt, t, body, on) {
    const { x, k } = this;
    x.geo = on ? null : this.geo;
    A.setFromMatrixPosition(x.parent.matrixWorld);
    const v = dt ? min(8, A.distanceTo(this.was) / dt) : 0,
      air = A.y;
    this.was.copy(A);
    const want = air > 0.35 || k.scared ? 1 : min(0.6, 0.12 + v * 0.3);
    this.go += (want - this.go) * min(1, dt * 6);
    this.f += dt * (3 + 24 * this.go);
    for (const o of this.two) {
      o.visible = on && x.visible;
      o.mat = x.mat;
      Q.setFromEuler(E.set(0, o.s * this.go * 0.75 * (0.5 + 0.5 * sin(this.f + 0.9)), o.s * this.go * 0.55 * sin(this.f)));
      o.quaternion.copy(Q);
      o.position.copy(o.hinge).sub(B.copy(o.hinge).applyQuaternion(Q));
    }
  }
  drop() {}
}
export const MOVES = [...Object.keys(HANG), ...Object.keys(CARRY), 'wings'];
// Everything one penguin wears that moves
export class Sway {
  constructor(k, look) {
    this.k = k;
    this.L = [];
    this.o = { fl: [] };
    const p = k.p,
      hat = p.hat,
      back = p.all[9 + (hat ? 1 : 0)];
    if (HANG[look.p] && look.p !== 'mullet') this.L.push(new Hang(k, p.all[2], HANG[look.p]));
    if (look.h === 'mullet' && hat) this.L.push(new Hang(k, hat, HANG.mullet));
    if (back?.parent === p.torso) {
      if (HANG[look.x]) this.L.push(new Hang(k, back, HANG[look.x]));
      if (CARRY[look.x]) this.L.push(new Carry(k, back, CARRY[look.x], look.x === 'kickme' && p.torso.children.at(-1)));
      if (look.x === 'wings') this.L.push(new Wings(k, back));
    }
  }
  carry(dt, t, on) {
    for (const q of this.L) if (!(q instanceof Hang)) q.tick(dt, t, null, on);
  }
  hang(dt, t, body, on) {
    for (const q of this.L) if (q instanceof Hang) q.tick(dt, t, body, on);
  }
  drop() {
    for (const q of this.L) q.drop();
  }
  // once a frame, after the pose. Costs nothing for somebody who wears nothing loose
  tick(dt, t, on) {
    if (!this.L.length) return null;
    this.k.p.g.updateMatrixWorld(true);
    this.carry(dt, t, on);
    this.k.p.g.updateMatrixWorld(true);
    this.hang(dt, t, on && !this.k.hidden ? shapeOf(this.k, this.o) : null, on);
  }
}
