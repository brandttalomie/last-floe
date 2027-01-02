// Buildings that break (switch: breakable). A building is a list of parts: logs, blocks, planks, stones. Each knows how much it can take,
// each weapon takes something else off it, and what has nothing left to rest on comes down. What a part looks like is worked out once and
// written into one large mesh for each material, so a building is a handful of draws however much of it is broken, and breaking one log
// only rewrites that log. Recipes are in recipes.js. The plan: "Buildings that break" in the snow building and weapons plan.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { scene, hAt, puff } from './world.js';
import { mats } from './town.js';
import { SMOKE, HOT, ICY } from './palette.js';
import { chunks, lumps, shards, hole, unhole, spark } from './fx.js';
import { rubble } from './heavy.js';
import { V, r2, pick } from './util.js';
const { min, max, abs, hypot, sin, cos, PI, round, sqrt, ceil, floor, random } = Math,
  clamp = (x, a, b) => max(a, min(b, x));
// hp: what one part of it stands. take: how much of each kind of blow gets through. cut: how much of a blast's reach it is cut away in.
// span: how far a gap it bridges when it is held on both sides, and hang: how far it sticks out from one
export const STUFF = {
  wood: { hp: 265, take: { pierce: 1, blunt: 1, heat: 0.5 }, cut: 0.43, span: 1.5, hang: 0.55, bits: ['#7a4a2a', '#d9a86a', '#875433', '#b9824a'] },
  snow: { hp: 150, take: { pierce: 0.6, blunt: 2, heat: 0.5 }, cut: 0.44, span: 0.8, hang: 0.35, bits: ['#f4f9fd', '#e6f0f9'] },
  ice: { hp: 240, take: { pierce: 0.8, blunt: 1.1, heat: 0.6 }, cut: 0.48, span: 1, hang: 0.5, bits: ['#a5e6fa', '#dff6fd'] },
  stone: { hp: 650, take: { pierce: 0.35, blunt: 0.5, heat: 0.03 }, cut: 0.27, span: 0.7, hang: 0.3, bits: ['#8d99a6', '#a3adb8', '#7f90a4'] },
  glass: { hp: 8, take: { pierce: 1, blunt: 1, heat: 0.3 }, cut: 0.9, span: 9, hang: 9, bits: ['#a5e6fa', '#dff6fd'] },
};
const PALE = '#d9a86a',
  CHAR = '#1d1612',
  UP = V(0, 1, 0),
  STEP = 0.6, // as high as you can step up
  TALL = 1.15, // what you need over your feet
  LIVE = 34, // pieces the physics moves at one time. A few more are woken by what falls on them
  DRAWN = 150; // pieces lying about, all told
export const all = []; // every building there is
let on = true,
  fx = { snd: null, jolt() {}, near: () => 1, say() {} };
export const wire = o => Object.assign(fx, o);
// ---- what a part looks like, in its own measure: y runs along it ------------------------------------------------------------------------
let seed = 1;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const C1 = new T.Color();
class Soup {
  constructor() {
    this.P = [];
    this.N = [];
    this.C = [];
  }
  tri(a, b, c, col, na, nb, nc) {
    if (!na) {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2],
        n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx], l = hypot(...n) || 1;
      na = nb = nc = [n[0] / l, n[1] / l, n[2] / l];
    }
    this.P.push(...a, ...b, ...c);
    this.N.push(...na, ...nb, ...nc);
    C1.set(col);
    for (let i = 0; i < 3; i++) this.C.push(C1.r, C1.g, C1.b);
  }
  geo(g, col) {
    const q = g.index ? g.toNonIndexed() : g, P = q.attributes.position.array, N = q.attributes.normal.array;
    C1.set(col);
    for (let i = 0; i < P.length; i++) this.P.push(P[i]), this.N.push(N[i]);
    for (let i = 0; i < P.length / 3; i++) this.C.push(C1.r, C1.g, C1.b);
  }
}
// torn fibres standing out of a break
function fibres(s, l, cut, a, b, n = 4) {
  for (const e of [0, 1])
    if (cut[e]) for (let i = 0; i < n; i++) {
      const d = e ? 1 : -1, h = 0.06 + 0.17 * rnd(), w = 0.012 + 0.022 * rnd(), t = rnd() * 6.3, q = 0.75 * sqrt(rnd()), x = cos(t) * q * a, z = sin(t) * q * b, y = d * (l / 2 - 0.09),
        top = [x + (rnd() - 0.5) * 0.04, y + d * (h + 0.09), z + (rnd() - 0.5) * 0.04], R = [0, 1, 2].map(k => [x + cos(k * 2.1) * w, y, z + sin(k * 2.1) * w]), c = cut[e] > 1 ? CHAR : i % 3 ? PALE : '#b9824a';
      for (let k = 0; k < 3; k++) d > 0 ? s.tri(R[(k + 1) % 3], R[k], top, c) : s.tri(R[k], R[(k + 1) % 3], top, c);
    }
}
function logG(s, r, l, c, cut) {
  const n = 10,
    ring = e => {
      const L = Array.from({ length: n }, () => (cut[e] ? -0.13 * rnd() : 0)), d = e ? 1 : -1;
      return Array.from({ length: n + 1 }, (_, i) => { const t = ((i % n) / n) * 2 * PI; return [cos(t) * r, d * (l / 2 + L[i % n]), sin(t) * r]; });
    },
    A = ring(0), B = ring(1), out = p => [p[0] / r, 0, p[2] / r], end = e => (cut[e] > 1 ? CHAR : cut[e] ? PALE : '#b57b45');
  for (let i = 0; i < n; i++) {
    s.tri(A[i], B[i], B[i + 1], c, out(A[i]), out(B[i]), out(B[i + 1]));
    s.tri(A[i], B[i + 1], A[i + 1], c, out(A[i]), out(B[i + 1]), out(A[i + 1]));
    s.tri([0, -l / 2 + (cut[0] ? 0.05 : 0), 0], A[i], A[i + 1], end(0), ...(cut[0] ? [] : [[0, -1, 0], [0, -1, 0], [0, -1, 0]]));
    s.tri([0, l / 2 - (cut[1] ? 0.05 : 0), 0], B[i + 1], B[i], end(1), ...(cut[1] ? [] : [[0, 1, 0], [0, 1, 0], [0, 1, 0]]));
  }
  fibres(s, l, cut, r, r);
}
function shape(p) {
  seed = 1 + ((p.id * 7919) % 99991);
  const s = new Soup(), l = p.len;
  if (p.k === 'log') logG(s, p.r, l, p.c, p.cut);
  else if (p.k === 'board' || p.k === 'glass') {
    s.geo(new T.BoxGeometry(p.w, l, p.h), p.c);
    if (p.k === 'board') fibres(s, l, p.cut, p.w * 0.5, p.h * 0.4, 5);
  } else {
    const w = p.w + (p.fat || 0), h = p.h, L = l + (p.fat || 0), g = new RoundedBoxGeometry(w, L, h, p.cut[0] || p.cut[1] ? 2 : 1, min(w, h, L) * (p.cut[0] || p.cut[1] ? 0.3 : p.k === 'slab' ? 0.34 : 0.1)), P = g.attributes.position, k = p.cut[0] || p.cut[1] ? 0.07 : 0.012;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = k * (sin(x * 13 + p.id) + sin(y * 11 + p.id * 2) + sin(z * 15 + p.id * 3));
      P.setXYZ(i, x * (1 + q), y * (1 + q), z * (1 + q));
    }
    if (k > 0.05) g.computeVertexNormals();
    s.geo(g, p.c);
  }
  return s;
}
// ---- one mesh for each material, with room to spare. A part has its own stretch of it --------------------------------------------------------
const MAT = { log: mats.log, board: mats.timber.clone(), slab: mats.pack, snow: mats.pack, ice: mats.icicle, stone: mats.rock, glass: mats.glass };
class Sheet {
  constructor(m, n, at, r) {
    this.cap = n;
    this.used = 0;
    const g = (this.g = new T.BufferGeometry());
    for (const k of ['position', 'normal', 'color']) g.setAttribute(k, new T.BufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage));
    g.setDrawRange(0, 0);
    g.boundingSphere = new T.Sphere(at, r);
    g.boundingBox = new T.Box3().setFromCenterAndSize(at, V(r * 2, r * 2, r * 2));
    const o = (this.o = new T.Mesh(g, m));
    o.castShadow = m !== mats.glass;
    o.receiveShadow = true;
    o.whole = o.brk = true;
    o.raycast = () => {};
    scene.add(o);
  }
  write(at, P, N, C) {
    const a = this.g.attributes;
    for (const [k, L] of [['position', P], ['normal', N], ['color', C]]) if (L) {
      const q = a[k],
        u = q.updateRanges[0];
      q.array.set(L, at * 3);
      // one stretch for each picture, however many parts changed: every stretch is a trip to the graphics card
      if (!u) q.addUpdateRange(at * 3, L.length);
      else {
        const e = max(u.start + u.count, at * 3 + L.length);
        u.start = min(u.start, at * 3);
        u.count = e - u.start;
      }
      q.needsUpdate = true;
    }
  }
  free() {
    scene.remove(this.o);
    this.g.dispose();
  }
}
const M1 = new T.Matrix4(),
  Q1 = new T.Quaternion(),
  P1 = V(), P2 = V(), P3 = V(),
  E1 = V(), E2 = V();
// which way a part lies: y along it, z as far up as it goes
function turn(y) {
  const x = V(), z = V();
  if (abs(y.y) > 0.9) z.set(1, 0, 0).cross(y).normalize(), x.copy(y).cross(z).normalize();
  else z.copy(UP).addScaledVector(y, -y.y).normalize(), x.copy(y).cross(z).normalize();
  return [x, y.clone(), z];
}
let ids = 1;
export class Building {
  // recipe: () => parts in its own measure, each { k, a, b, r | w, h, c, mat, role, wall, row, ... }
  constructor(name, recipe, { x, z, y = hAt(x, z), yaw = 0, r = 6, tall = 3 }) {
    Object.assign(this, { name, recipe, x, y, z, yaw, r, tall, sheets: {}, soots: [], parts: [], glow: [], hot: 0, due: 0, xray: false, score: null, statics: null });
    this.M = new T.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
    this.I = this.M.clone().invert();
    all.push(this);
    this.raise();
  }
  get broken() {
    return this.lost > 0;
  }
  // as good as new
  raise(recipe = this.recipe, growing = false) {
    this.recipe = recipe;
    this.down();
    const L = recipe();
    Object.assign(this, { soots: [], glow: [], parts: [], lost: 0, score: null, due: 0, hurt: false });
    for (const o of L) this.add(o, growing);
    this.whole = this.parts.length;
    const need = {};
    for (const p of this.parts) need[p.sheet] = (need[p.sheet] || 0) + p.P.length / 3;
    for (const k in need) this.sheets[k] = new Sheet(MAT[k], ceil(need[k] * 1.5) + 900, V(this.x, this.y + this.tall / 2, this.z), this.r);
    for (const p of this.parts) growing || this.show(p);
  }
  down() {
    for (const k in this.sheets) this.sheets[k].free();
    for (const p of this.parts) p.marked && unhole(p);
    for (const q of loose) if (q.of === this) q.t = q.life = 0;
    this.ground(false);
    this.sheets = {};
  }
  add(o, hidden) {
    const p = Object.assign({ cut: [0, 0] }, o, { id: ids++, of: this, gone: false });
    p.len = p.a.distanceTo(p.b);
    p.mat ||= 'wood';
    p.max ||= STUFF[p.mat].hp * (p.hard || 1);
    p.hp ??= p.max;
    p.sheet = p.k === 'block' ? p.mat : p.k;
    // where it is in the world: middle, axes, half sizes
    const A = P1.copy(p.a).applyMatrix4(this.M).clone(), B = P2.copy(p.b).applyMatrix4(this.M).clone();
    p.c0 = A.clone().add(B).multiplyScalar(0.5);
    p.ax = turn(B.sub(A).normalize());
    p.half = p.k === 'log' ? [p.r, p.len / 2, p.r] : [p.w / 2, p.len / 2, p.h / 2];
    p.reach = hypot(...p.half);
    p.topY = p.c0.y + [0, 1, 2].reduce((s, i) => s + abs(p.ax[i].y) * p.half[i], 0);
    p.lowY = 2 * p.c0.y - p.topY;
    const s = shape(p), n = s.P.length / 3, P = new Float32Array(n * 3), N = new Float32Array(n * 3);
    M1.makeBasis(...p.ax).setPosition(p.c0);
    for (let i = 0; i < n; i++) P3.fromArray(s.P, i * 3).applyMatrix4(M1).toArray(P, i * 3), P3.fromArray(s.N, i * 3).transformDirection(M1).toArray(N, i * 3);
    p.P = P;
    p.N = N;
    p.C = new Float32Array(s.C);
    p.at = -1;
    p.hidden = hidden;
    this.parts.push(p);
    return p;
  }
  // into its mesh
  show(p) {
    const n = p.P.length / 3;
    let s = this.sheets[p.sheet];
    if (!s) s = this.sheets[p.sheet] = new Sheet(MAT[p.sheet], n * 4 + 900, V(this.x, this.y + this.tall / 2, this.z), this.r);
    p.hidden = false;
    if (p.at < 0) {
      if (s.used + n > s.cap) {
        // full of holes: everything that still stands moves up
        s.used = 0;
        const L = this.parts.filter(q => q.sheet === p.sheet && q.at >= 0 && !q.gone), N = L.reduce((a, q) => a + q.P.length / 3, n);
        if (N > s.cap) s.free(), (s = this.sheets[p.sheet] = new Sheet(MAT[p.sheet], ceil(N * 1.5) + 900, V(this.x, this.y + this.tall / 2, this.z), this.r));
        for (const q of L) (q.at = s.used), (s.used += q.P.length / 3), s.write(q.at, q.P, q.N, this.paint(q));
      }
      p.at = s.used;
      s.used += n;
    }
    let P = p.P;
    if (p.give) {
      P = new Float32Array(p.P.length);
      for (let i = 0; i < P.length; i += 3) (P[i] = p.P[i] + p.give.x), (P[i + 1] = p.P[i + 1] + p.give.y), (P[i + 2] = p.P[i + 2] + p.give.z);
    }
    s.write(p.at, P, p.N, this.paint(p));
    s.g.setDrawRange(0, s.used);
  }
  hide(p) {
    if (p.at < 0) return;
    this.sheets[p.sheet].write(p.at, new Float32Array(p.P.length));
    p.at = -1;
  }
  // soot and scorch darken it. With X-ray on the color says how much it has left
  paint(p) {
    if (this.xray) {
      const C = new Float32Array(p.C.length), k = p.mat === 'glass' ? 1 : clamp(p.hp / (STUFF[p.mat].hp * (p.hard || 1)), 0, 1);
      C1.setHSL(0.33 * k, 0.85, 0.42);
      for (let i = 0; i < C.length; i += 3) (C[i] = C1.r), (C[i + 1] = C1.g), (C[i + 2] = C1.b);
      return C;
    }
    let C = p.C;
    for (const s of this.soots) {
      if (s.p.distanceTo(p.c0) > s.R + p.reach) continue;
      if (C === p.C) C = p.C.slice();
      const K = p.mat === 'snow' ? s.k * 0.25 : s.k;
      for (let i = 0; i < C.length; i += 3) {
        const x = p.P[i], y = p.P[i + 1], z = p.P[i + 2], d = hypot(x - s.p.x, y - s.p.y, z - s.p.z), n = 0.5 + 0.5 * sin(x * 9 + y * 13 + z * 7),
          f = 1 - K * clamp((s.R - d + 0.3 * (n - 0.5)) / (s.R * 0.6), 0, 1);
        C[i] *= f; C[i + 1] *= f; C[i + 2] *= f;
      }
    }
    return C;
  }
  soot(at, R, k) {
    const near1 = this.soots.find(s => s.p.distanceTo(at) < 0.3);
    if (near1) (near1.R = min(max(near1.R, R), near1.R + 0.06)), (near1.k = min(0.95, near1.k + 0.02)), (near1.n = (near1.n || 0) + 1);
    else this.soots.push({ p: at.clone(), R, k }), this.soots.length > 14 && this.soots.shift();
    if (near1 && near1.n % 5) return;
    for (const p of this.parts) if (p.at >= 0 && p.c0.distanceTo(at) < R + p.reach) this.sheets[p.sheet].write(p.at, null, null, this.paint(p));
  }
  look(v) {
    this.xray = v;
    for (const p of this.parts) if (p.at >= 0) this.sheets[p.sheet].write(p.at, null, null, this.paint(p));
    if (this.sheets.slab) this.sheets.slab.o.visible = !v; // the snow would hide what you want to see
  }
  // ---- what a line meets
  cast(o, d, far) {
    P1.set(this.x, this.y + this.tall / 2, this.z).sub(o);
    const u = P1.dot(d);
    if (P1.lengthSq() - u * u > this.r * this.r || u < -this.r || u - this.r > far) return null;
    let best = far, hit = null;
    for (const p of this.parts) {
      if (p.hidden) continue;
      P1.copy(p.c0).sub(o);
      const a = P1.dot(d);
      if (a + p.reach < 0 || a - p.reach > best || P1.lengthSq() - a * a > p.reach * p.reach) continue;
      let t0 = -1e9, t1 = 1e9, ax = 0, sg = 1;
      for (let i = 0; i < 3; i++) {
        const e = P1.dot(p.ax[i]), f = d.dot(p.ax[i]), h = p.half[i];
        if (abs(f) < 1e-7) { if (abs(e) > h) { t1 = -1; break; } continue; }
        let p0 = (e - h) / f, p1 = (e + h) / f, s = -1;
        if (p0 > p1) [p0, p1, s] = [p1, p0, 1];
        if (p0 > t0) (t0 = p0), (ax = i), (sg = s);
        if (p1 < t1) t1 = p1;
      }
      if (t0 > t1 || t1 < 0 || t0 > best || t0 < 0) continue;
      best = t0;
      hit = { part: p, ax, sg };
    }
    if (!hit) return null;
    const n = hit.part.ax[hit.ax].clone().multiplyScalar(hit.sg);
    return { d: best, p: o.clone().addScaledVector(d, best), n, part: hit.part, mat: hit.part.mat };
  }
  // ---- being hit. by: pierce, blunt or heat. Gives back whether it broke
  harm(p, at, d, force, by, gun, n) {
    if (p.gone) return false;
    const S = STUFF[p.mat], f = force * S.take[by], was = p.hp / p.max;
    this.hurt = true;
    this.note(gun);
    p.hp -= f;
    if (by === 'heat') this.soot(at, 0.75, 0.3);
    if (p.hp <= 0) return this.burst(p, at, d, by === 'heat'), true;
    const k = p.hp / p.max;
    // it gives a little before it breaks
    if (by === 'blunt' && p.role === 'wall') (p.give = P2.copy(d).setY(0).multiplyScalar(0.14 * (1 - k)).clone()), this.show(p);
    for (const c of [0.66, 0.33]) if (was > c && k <= c && n && by !== 'heat') hole(at, n, c > 0.5 ? 0.42 : 0.72, p.mat === 'wood' ? '#1c120b' : p.mat === 'snow' ? '#7fa3c4' : '#3d5566', 2, p);
    if (this.xray && p.at >= 0) this.sheets[p.sheet].write(p.at, null, null, this.paint(p));
    return false;
  }
  note(gun) {
    const s = this.score, t = now;
    if (!s || s.gun !== gun || t - s.last > 6) this.score = { gun, t0: t, last: t, n: 0, end: t };
    else s.last = t;
  }
  count(n) {
    this.lost += n;
    if (this.score) (this.score.n += n), (this.score.end = now);
  }
  // one part gives way where it was hit. What is long enough stays, with torn ends
  burst(p, at, d, burnt) {
    this.cutUp([p], at, p.k === 'log' ? 0.47 : 0.4, { force: 2.6, burnt, d, sure: true });
    this.count(1);
    if (burnt) for (let i = 0; i < 3; i++) this.glow.length < 24 && this.glow.push({ p: at.clone().add(P1.set(r2() * 0.5, r2() * 0.15, r2() * 0.1)), t: 5 + random() * 4 });
    crack(p, at);
    this.due ||= now + 0.05;
  }
  cutUp(L, c, R, { force, burnt = false, d = null, rough = 0, sure = false }) {
    const edge = q => R * (1 + rough * (sin(q.x * 2.3 + q.y * 3.1 + 1) * 0.45 + sin(q.z * 2.7 - q.y * 4.3) * 0.35 + sin(round(q.y / 0.27) * 12.9) * 0.3));
    let n = 0;
    for (const p of L) {
      const m = max(3, ceil(p.len / 0.08)), IN = [], S = [];
      for (let i = 0; i <= m; i++) {
        P1.copy(p.a).lerp(p.b, i / m).applyMatrix4(this.M);
        IN.push(P1.distanceTo(c) < edge(P1) || (p.len < 0.7 && p.c0.distanceTo(c) < edge(p.c0) + 0.1));
      }
      if (!IN.includes(true)) { if (!sure) continue; IN[round(m / 2)] = true; }
      for (let i = 1, s = 0; i <= m + 1; i++) if (i > m || IN[i] !== IN[s]) S.push([s, min(i, m), IN[s]]), (s = i);
      this.take(p);
      n++;
      for (const [i, j, inside] of S) {
        const l = ((j - i) / m) * p.len;
        if (l < 0.07) continue;
        const a = p.a.clone().lerp(p.b, i / m), b = p.a.clone().lerp(p.b, j / m), cut = [i ? 1 + burnt : p.cut[0], j < m ? 1 + burnt : p.cut[1]];
        if (!inside && l > 0.3 && !(cut[0] && cut[1] && l < 0.6)) {
          const { id, P, N, C, c0, ax, half, give, marked, ...rest } = p;
          this.show(this.add({ ...rest, a, b, cut, hp: max(20, min(p.hp, p.max) * 0.8), max: p.max }, false));
        } else if (p.mat === 'glass') for (let e = 0; e < 7; e++) shards.add(p.c0.x + r2() * 0.3, p.c0.y + r2() * 0.3, p.c0.z + r2() * 0.1, r2() * 2, 1 + random() * 2, r2() * 2, 0.3 + random() * 0.4, 3, pick(STUFF.glass.bits));
        else if (!burnt) this.fling(p, a, b, c, force, d);
      }
    }
    return n;
  }
  take(p) {
    this.hide(p);
    p.gone = true;
    if (p.marked) unhole(p);
    this.parts.splice(this.parts.indexOf(p), 1);
    if (p.body) rubble.drop(p.body), (p.body = null);
  }
  // a stretch of a part flies off: a few pieces worth seeing, and splinters
  fling(p, a, b, c, force, d) {
    const l = a.distanceTo(b), m = clamp(round(l / (p.k === 'log' ? 0.55 : 0.6)), 1, 3), S = STUFF[p.mat];
    for (let e = 0; e < m; e++) {
      const A = P1.copy(a).lerp(b, e / m).applyMatrix4(this.M).clone(), B = P2.copy(a).lerp(b, (e + 1) / m).applyMatrix4(this.M).clone(), q = A.clone().add(B).multiplyScalar(0.5),
        o = q.clone().sub(c), D = o.length() || 1;
      o.divideScalar(D);
      if (d) o.multiplyScalar(0.5).addScaledVector(d, random() < 0.6 ? 0.5 : -0.6);
      const v = V(o.x * force * (0.5 + random()) + r2(), abs(o.y) * force * 0.5 + force * 0.3 * random() + 0.8, o.z * force * (0.5 + random()) + r2());
      const few = p.mat === 'snow' ? 4 : 5;
      for (let i = 0; i < few; i++) (p.mat === 'snow' ? lumps : p.mat === 'ice' ? shards : chunks).add(q.x + r2() * 0.2, q.y + r2() * 0.1, q.z + r2() * 0.2, v.x * (0.5 + random()) + r2(), v.y * (0.6 + random()), v.z * (0.5 + random()) + r2(), 0.25 + random() * 0.6, 5 + random() * 5, pick(S.bits));
      if (p.role === 'bit') continue;
      drop(this, p, A, B, v, V(r2() * 8, r2() * 8, r2() * 8), 0);
    }
  }
  // a rocket, a gas tank. Everything in reach is cut, what is near it loses strength
  blast(x, y, z, R, gun) {
    const c = V(x, y, z);
    if (hypot(x - this.x, z - this.z) > this.r + R) return 0;
    const L = [], S = [];
    for (const p of this.parts) {
      if (p.hidden || p.role === 'floor') continue;
      const u = clamp(P1.copy(c).sub(p.c0).dot(p.ax[1]), -p.half[1], p.half[1]), D = P2.copy(p.c0).addScaledVector(p.ax[1], u).distanceTo(c), cut = R * STUFF[p.mat].cut * (p.role === 'chimney' ? 0.7 : 1);
      if (D < cut * 1.35) (S[p.mat] ||= []).push(p);
      else if (D < R * 0.95) L.push([p, 1 - D / R]);
    }
    const some = Object.keys(S).length;
    if (!some && !L.length) return 0;
    this.hurt = true;
    this.note(gun);
    let n = 0;
    for (const k in S) n += this.cutUp(S[k], c, R * STUFF[k].cut, { force: k === 'snow' ? 5 : 6.5, rough: 0.28 });
    for (const [p, k] of L) if (!p.gone) (p.hp -= 260 * k), p.hp <= 0 && (this.cutUp([p], p.c0, 0.4, { force: 3, sure: true }), n++);
    this.count(n);
    this.soot(c, R * 0.72, 0.8);
    this.due = now + 0.05;
    for (let i = 0; i < 18; i++) puff(x + r2() * R * 0.4, y + r2() * R * 0.3, z + r2() * R * 0.4, r2() * 3, random() * 2.5, r2() * 3, 0.3 + random() * 0.5, 0.9 + random() * 0.7, S.snow ? pick(ICY) : SMOKE[0], 0.4, 0.5);
    return n;
  }
  // a harpoon takes a part out whole, towards whoever holds the line
  yank(p, to) {
    if (p.gone || p.mat === 'stone' || p.role === 'floor') return false;
    this.note('harpoon');
    this.hurt = true;
    const A = P1.copy(p.a).applyMatrix4(this.M).clone(), B = P2.copy(p.b).applyMatrix4(this.M).clone(), v = P3.copy(to).sub(p.c0).setY(0).normalize().clone().multiplyScalar(5.5).setY(1.6);
    this.take(p);
    this.count(1);
    crack(p, p.c0);
    this.due ||= now + 0.12;
    return drop(this, p, A, B, v, V(r2() * 2, r2() * 2, r2() * 2), 0, true);
  }
  // ---- what still has something to rest on. One look; whatever is loose goes, and a moment later it looks again
  loosened() {
    const W = {}, by = {}, out = [];
    for (const p of this.parts) {
      if (p.hidden) continue;
      if (p.role === 'wall') ((W[p.wall] ||= [])[p.row] ||= []).push(p);
      (by[p.role] ||= []).push(p);
    }
    const no = [], side = p => (p.wall === 'left' || p.wall === 'right' ? ['a', 'z'] : ['a', 'x']), iv = p => { const k = side(p)[1]; return [min(p.a[k], p.b[k]), max(p.a[k], p.b[k])]; };
    for (const w in W) {
      const rows = W[w];
      for (let r = 0; r < rows.length; r++) {
        const L = (rows[r] || []).map(p => ({ p, i: iv(p) })).sort((a, b) => a.i[0] - b.i[0]);
        rows[r] = L;
        if (!r) { L.forEach(q => (q.ok = true)); continue; }
        const under = (rows[r - 1] || []).filter(q => q.ok !== false);
        for (const q of L) {
          let s = 0;
          for (const u of under) s += max(0, min(q.i[1], u.i[1]) - max(q.i[0], u.i[0]));
          q.rest = s >= 0.28 * (q.i[1] - q.i[0]);
          // logs that cross at a corner hold each other
          if (q.p.k === 'log') for (const [e, v] of [[0, q.i[0]], [1, q.i[1]]]) {
            const half = this.recipe.half?.[w];
            if (half && abs(v) > half - 0.1) {
              const o = w === 'front' || w === 'back' ? (v < 0 ? 'left' : 'right') : v < 0 ? 'front' : 'back', far = w === 'front' || w === 'left' ? -1 : 1, H = this.recipe.half[o];
              if ([r, r - 1].some(k => (W[o]?.[k] || []).some(t => { const i = t.i || iv(t); return far < 0 ? i[0] < -H + 0.1 : i[1] > H - 0.1; }))) q.held = (q.held || 0) + 1;
            }
          }
        }
        // across a gap: held on both sides, or a short way out from one
        for (const q of L) {
          q.ok = q.rest;
          if (q.ok) continue;
          const S = STUFF[q.p.mat];
          let lo = 1e9, hi = 1e9, e = q.i[0];
          for (let k = L.indexOf(q) - 1; k >= 0 && L[k].i[1] > e - 0.12; k--) { if (L[k].rest) { lo = q.i[0] - L[k].i[1] + (q.i[0] - e); lo = q.i[0] - L[k].i[1]; break; } e = L[k].i[0]; }
          e = q.i[1];
          for (let k = L.indexOf(q) + 1; k < L.length && L[k].i[0] < e + 0.12; k++) { if (L[k].rest) { hi = L[k].i[0] - q.i[1]; break; } e = L[k].i[1]; }
          const l = q.i[1] - q.i[0];
          q.ok = (lo < 99 && hi < 99 && lo + hi + l < S.span + 0.9) || (min(lo, hi) < 99 && min(lo, hi) + l < S.hang + 0.1) || q.held === 2 || (q.held && (min(lo, hi) < 0.5 || l < 1.9));
        }
        for (const q of L) q.ok || no.push(q.p);
      }
    }
    const last = this.recipe.rows - 1,
      over = (w, v) => (W[w]?.[last] || []).some(q => q.ok && v > q.i[0] - 0.16 && v < q.i[1] + 0.16),
      HD = this.recipe.half || {},
      good = p => !out.includes(p);
    for (const p of by.gable || []) p.cut[0] || !over(p.wall, p.a.x) ? out.push(p) : 0;
    const raf = (by.rafter || []).filter(p => (!p.cut[0] && !p.cut[1] && over(p.s < 0 ? 'left' : 'right', clamp(p.z, 0.25 - HD.left, HD.left - 0.25)) ? true : (out.push(p), false)));
    for (const p of by.ridge || []) raf.some(q => q.z > min(p.a.z, p.b.z) - 0.3 && q.z < max(p.a.z, p.b.z) + 0.3) || out.push(p);
    const pl = (by.plank || []).filter(p => { const R = raf.filter(q => q.s === p.s && abs(q.z - p.z) < 0.95); return p.len > 0.5 && R.some(q => q.z <= p.z + 0.06) && R.some(q => q.z >= p.z - 0.06) ? true : (out.push(p), false); });
    for (const p of by.snow || []) { const y = (p.a.y + p.b.y) / 2; pl.filter(q => q.s === p.s && abs(q.z - p.z) < 0.45 && min(q.a.y, q.b.y) < y && max(q.a.y, q.b.y) > y - 0.4).length >= 2 || out.push(p); }
    const C = [];
    for (const p of by.chimney || []) (C[p.row] ||= []).push(p);
    for (let r = 1, ok = true; r < C.length; r++) { ok = ok && (C[r - 1]?.length || 0) > 0; if (!ok) for (const p of C[r] || []) out.push(p); }
    for (const p of by.trim || []) (W[p.wall] || []).some(R => R?.some(q => q.ok && P1.copy(p.a).add(p.b).multiplyScalar(0.5).distanceTo(P2.set(...near3(q.p, P1))) < 1.05)) && !(p.cut[0] && p.cut[1]) || out.push(p);
    const legs = (by.leg || []).length;
    for (const p of by.top || []) legs < 3 && out.push(p);
    return [...no, ...out];
  }
  tick(dt, me) {
    // blocks that are still on their way, and snow that is still setting
    if (this.grow) this.growing(dt);
    if (this.setting) {
      this.setting = max(0, this.setting - dt);
      const k = 1 - this.setting / 4;
      for (const p of this.parts) if (p.fresh) { const m = 60 + 90 * k; if (m > p.max) (p.hp += m - p.max), (p.max = m); }
    }
    if (this.due && now >= this.due) {
      const L = this.loosened();
      this.due = 0;
      if (L.length) {
        this.due = now + 0.11;
        this.fall(L, me);
      }
    }
    // edges go on glowing for a while
    if (this.glow.length) {
      for (const g of this.glow) {
        g.t -= dt;
        if (random() < dt * 5) puff(g.p.x + r2() * 0.1, g.p.y, g.p.z + r2() * 0.1, r2() * 0.2, 0.5 + random() * 0.6, r2() * 0.2, 0.05 + random() * 0.1, 0.4, pick(HOT), -0.8);
        if (random() < dt * 0.9) puff(g.p.x, g.p.y + 0.2, g.p.z, r2() * 0.2, 0.7, r2() * 0.2, 0.2, 1.1, SMOKE[1], -0.5, 0.4);
      }
      this.glow = this.glow.filter(g => g.t > 0);
    }
    if (this.hurt && !this.statics) this.ground(true);
  }
  // what stands is in the way of what falls
  ground(v) {
    if (!v) { for (const p of this.parts) p.body && rubble.drop(p.body), (p.body = null); this.statics = null; return; }
    if (!rubble.ready()) return;
    this.statics = true;
    for (const p of this.parts) if (p.role === 'wall' || p.role === 'chimney' || p.role === 'floor' && p.k === 'board') this.solid(p);
  }
  solid(p) {
    if (!this.statics || p.body || p.len < 0.3) return;
    Q1.setFromRotationMatrix(M1.makeBasis(...p.ax));
    p.body = rubble.still(p.half.map(h => h * 0.94), p.c0, Q1);
  }
  fall(L, me) {
    const roof = L.filter(p => p.role !== 'wall').length;
    fx.snd?.wood();
    if (L.length > 12) fx.snd?.thud(0.7 * fx.near(this.x, this.z)), fx.jolt(0.25);
    this.count(L.length);
    for (const p of L) {
      const A = P1.copy(p.a).applyMatrix4(this.M).clone(), B = P2.copy(p.b).applyMatrix4(this.M).clone(), wait = p.role === 'wall' || p.role === 'block' ? 0.05 + random() * 0.15 : 0.35 + random() * 0.55;
      this.take(p);
      if (p.mat === 'glass') continue;
      // snow off the roof comes down in lumps
      if (p.k === 'slab') {
        for (const u of [0.25, 0.75]) drop(this, { ...p, k: 'lump' }, A.clone().lerp(B, u - 0.22), A.clone().lerp(B, u + 0.22), V(r2(), 0, r2()), V(r2() * 3, r2() * 3, r2() * 3), wait * 0.5);
        continue;
      }
      drop(this, p, A, B, V(r2() * 0.5, 0, r2() * 0.5), V(r2(), r2(), r2()), wait);
    }
    for (let i = 0; i < min(24, L.length); i++) { const q = L[i].c0; puff(q.x, q.y, q.z, r2() * 0.8, -0.3, r2() * 0.8, 0.25 + random() * 0.3, 1.1, L[i].mat === 'snow' ? ICY[0] : SMOKE[0], 0.8, 0.45); }
    if (roof > 10 && me && !me.hop && hypot(me.x - this.x, me.z - this.z) < 3 && random() < 0.5) fx.bonk?.();
  }
  // ---- being built: block by block, a course at a time
  rise(secs, from) {
    const L = [...this.parts].sort((a, b) => a.row - b.row || a.a.x - b.a.x);
    this.grow = L.map((p, i) => ({ p, t: -((i / L.length) * (secs - 0.55)), from: from[i % from.length] }));
    for (const p of L) Object.assign(p, { fresh: true, max: 60, hp: 60 });
  }
  growing(dt) {
    for (const g of this.grow) {
      if ((g.t += dt) < 0) continue;
      const u = min(1, g.t / 0.55), p = g.p;
      flying.push({ x: g.from.x + (p.c0.x - g.from.x) * u, y: g.from.y + (p.c0.y - g.from.y) * u + sin(u * PI) * 1.5, z: g.from.z + (p.c0.z - g.from.z) * u, r: u * 7 });
      if (u < 1) continue;
      g.done = true;
      this.show(p);
      this.solid(p);
      fx.snd?.poof(0.5 * fx.near(p.c0.x, p.c0.z));
      for (let i = 0; i < 6; i++) puff(p.c0.x + r2() * 0.3, p.c0.y, p.c0.z + r2() * 0.3, r2() * 1.6, 0.4 + random(), r2() * 1.6, 0.12 + random() * 0.14, 0.5, ICY[0]);
    }
    this.grow = this.grow.filter(g => !g.done);
    if (!this.grow.length) (this.grow = null), (this.setting = 4);
  }
  free() {
    this.down();
    all.splice(all.indexOf(this), 1);
  }
}
const near3 = (p, m) => { P3.copy(p.b).sub(p.a); const t = clamp(E1.copy(m).sub(p.a).dot(P3) / P3.lengthSq(), 0, 1); return E2.copy(p.a).addScaledVector(P3, t).toArray(); };
function crack(p, at) {
  const v = fx.near(at.x, at.z);
  if (!fx.snd) return;
  p.mat === 'ice' ? fx.snd.ice() : p.mat === 'snow' ? (fx.snd.snow(), fx.snd.poof(0.6 * v)) : p.mat === 'glass' ? fx.snd.glass() : fx.snd.smash();
  fx.jolt(0.08 * v);
}
// ---- pieces lying about: the large ones are moved by Jolt, and when that has enough to do the rest simply drops ---------------------------------
export const loose = [];
export const flying = [];
const KINDS = {};
const O1 = new T.Object3D();
function kinds() {
  const mk = (g, m, n = DRAWN) => {
    const o = new T.InstancedMesh(g, m, n);
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    o.count = 0;
    o.visible = false;
    o.brk = true;
    o.raycast = () => {};
    for (let i = 0; i < n; i++) o.setColorAt(i, C1.set('#fff'));
    scene.add(o);
    return o;
  }, geo = s => { const g = new T.BufferGeometry(); for (const [k, L] of [['position', s.P], ['normal', s.N], ['color', s.C]]) g.setAttribute(k, new T.Float32BufferAttribute(L, 3)); return g; };
  seed = 77;
  // a log 1 long and 1 thick, torn at both ends. The bark is white here: each one brings its own color, the ends stay pale
  const L = new Soup(), B = new Soup(), S = new Soup(), G = new Soup();
  logG(L, 0.5, 1, '#8a5a33', [1, 1]);
  B.geo(new T.BoxGeometry(1, 1, 1), '#ffffff');
  fibres(B, 1, [1, 1], 0.45, 0.4, 6);
  const ico = new T.IcosahedronGeometry(0.5, 2), P = ico.attributes.position;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), b = max(abs(x), abs(y), abs(z)) * 2, q = (0.62 + 0.38 / b) * (1 + 0.11 * sin(x * 6.3 + 1) + 0.1 * sin(y * 7.4 + 2) + 0.09 * sin(z * 8.6)); P.setXYZ(i, x * q, y * q, z * q); }
  ico.deleteAttribute('uv');
  ico.deleteAttribute('normal');
  const round1 = mergeVertices(ico);
  round1.computeVertexNormals();
  S.geo(round1, '#ffffff');
  G.geo(new RoundedBoxGeometry(1, 1, 1, 1, 0.12), '#ffffff');
  KINDS.log = mk(geo(L), MAT.board);
  KINDS.board = mk(geo(B), MAT.board);
  KINDS.lump = mk(geo(S), mats.pack);
  KINDS.stone = mk(geo(G), mats.rock, 60);
  KINDS.ice = mk(geo(G), mats.icicle, 60);
}
const CALM = V();
function drop(of, p, A, B, v, w, wait, big) {
  const l = A.distanceTo(B), kind = p.k === 'log' ? 'log' : p.k === 'board' ? 'board' : p.mat === 'snow' || p.k === 'slab' || p.k === 'lump' ? 'lump' : p.mat === 'ice' ? 'ice' : 'stone';
  // too small to be worth it
  if (l < 0.16 || (loose.length >= DRAWN && !trim())) return null;
  const size = p.k === 'log' ? V(p.r * 2, l, p.r * 2) : V(p.w, l, p.h);
  if (kind === 'lump') size.set(size.x * (0.55 + 0.3 * random()), size.y * (0.7 + 0.25 * random()), size.z * (0.7 + 0.3 * random()));
  const q = { of, kind, p: A.clone().add(B).multiplyScalar(0.5), q: new T.Quaternion().setFromRotationMatrix(M1.makeBasis(...turn(B.clone().sub(A).normalize()))), s: size, v, w, wait, t: 0, life: 1e9, id: null, still: 0, kg: size.x * size.y * size.z * (kind === 'stone' ? 1200 : kind === 'lump' ? 250 : kind === 'ice' ? 700 : 500), c: new T.Color(kind === 'log' ? '#ffffff' : p.c).multiplyScalar(0.85 + 0.25 * random()), y0: 0 };
  q.big = q.kg > 14;
  loose.push(q);
  return q;
}
// room for one more: the oldest small piece that has come to rest goes
function trim() {
  const q = loose.find(q => q.rest && !q.big && q.life > 9) || loose.find(q => q.rest && q.life > 9);
  if (q) q.life = q.t + 0.5;
  return loose.length < DRAWN + 20;
}
function pieces(dt) {
  let live = 0;
  for (const q of loose) if (q.id && !q.rest) live++;
  // kicked awake again, all at once: those that have been about the longest lie down
  for (const q of loose) if (live > LIVE && q.id && !q.rest) rubble.sleep(q.id), (q.rest = true), live--;
  for (const q of loose) {
    q.t += dt;
    if (q.wait > 0) {
      // it sags before it goes
      q.wait -= dt;
      q.p.y -= dt * 0.12;
      q.p.x += r2() * 0.004;
      continue;
    }
    if (!q.id && !q.fake && !q.rest) {
      if (live < LIVE && rubble.ready()) (q.id = rubble.add([q.s.x / 2, q.s.y / 2, q.s.z / 2].map(h => max(0.03, h * (q.kind === 'lump' ? 0.85 : 0.95))), q.p, q.q, max(2, q.kg), q.v, q.w, q.big, q.kind === 'lump' ? 0.85 : 0.6)), live++;
      else q.fake = true;
    }
    if (q.id) {
      const a = rubble.read(q.id, q.p, q.q, CALM);
      if (!a) q.rest = true;
      else {
        q.rest = false;
        // shaking itself to sleep: that is enough
        q.still = CALM.lengthSq() < 0.03 ? q.still + dt : 0;
        if (q.still > 0.7) rubble.sleep(q.id), (q.rest = true);
        if (q.t > 9) rubble.sleep(q.id), (q.rest = true);
      }
      if (q.p.y < -3) q.life = 0;
    } else if (q.fake && !q.rest) {
      q.v.y -= 12 * dt;
      q.p.addScaledVector(q.v, dt);
      const s = min(1, q.w.length() * dt);
      q.q.premultiply(Q1.setFromAxisAngle(P1.copy(q.w).normalize(), s));
      const g = hAt(q.p.x, q.p.z) + min(q.s.x, q.s.z) * 0.45 + (q.y0 ||= random() * 0.25);
      if (q.p.y < g) {
        q.p.y = g;
        q.rest = true;
        // flat on the ground, however it was turning
        P1.set(0, 1, 0).applyQuaternion(q.q).setY(r2() * 0.12).normalize();
        q.q.setFromRotationMatrix(M1.makeBasis(...turn(P1.clone())));
      }
    }
  }
  for (let i = loose.length - 1; i >= 0; i--) {
    const q = loose[i];
    if (q.t < q.life && q.of) continue;
    if (q.id) rubble.drop(q.id);
    loose.splice(i, 1);
  }
  const n = {};
  for (const k in KINDS) n[k] = 0;
  const put = (k, c) => { const o = KINDS[k], i = n[k]; if (i >= o.instanceMatrix.count) return; o.setMatrixAt(i, O1.matrix), o.setColorAt(i, c), n[k]++; };
  for (const q of loose) O1.position.copy(q.p), O1.quaternion.copy(q.q), O1.scale.copy(q.s).multiplyScalar(clamp((q.life - q.t) * 2, 0, 1)), O1.updateMatrix(), put(q.kind, q.c);
  for (const f of flying.splice(0)) O1.position.set(f.x, f.y, f.z), O1.rotation.set(f.r, f.r * 0.6, 0), O1.scale.setScalar(0.55), O1.updateMatrix(), put('lump', C1.set('#f4f9fd'));
  for (const k in KINDS) {
    const o = KINDS[k];
    if (!n[k] && !o.count) continue;
    o.count = n[k];
    o.visible = n[k] > 0;
    o.instanceMatrix.needsUpdate = o.instanceColor.needsUpdate = true;
  }
}
// ---- for everybody else ----------------------------------------------------------------------------------------------------------------------------
let now = 0;
export const clock = () => now;
export function cast(o, d, far) {
  if (!on) return null;
  let best = null;
  for (const b of all) {
    const h = b.cast(o, d, best ? best.d : far);
    if (h) best = h;
  }
  // and the pieces lying about
  for (const q of loose) {
    if (q.t < 0.6) continue; // what has only just come off does not catch the next shot
    const r = q.s.length() * 0.5;
    P1.copy(q.p).sub(o);
    const u = P1.dot(d);
    if (r * r - P1.lengthSq() + u * u < 0) continue;
    Q1.copy(q.q).invert();
    P1.applyQuaternion(Q1);
    P2.copy(d).applyQuaternion(Q1);
    let D = -1e9, t1 = 1e9;
    for (const [e, f, h] of [[P1.x, P2.x, q.s.x / 2], [P1.y, P2.y, q.s.y / 2], [P1.z, P2.z, q.s.z / 2]]) {
      if (abs(f) < 1e-6) { if (abs(e) > h) t1 = -1e9; continue; }
      const a = (e - h) / f, b = (e + h) / f;
      D = max(D, min(a, b)); t1 = min(t1, max(a, b));
    }
    if (D > t1) continue;
    if (D > 0.2 && D < (best ? best.d : far)) best = { d: D, p: o.clone().addScaledVector(d, D), n: d.clone().negate(), piece: q, mat: q.kind === 'log' || q.kind === 'board' ? 'wood' : q.kind === 'lump' ? 'snow' : q.kind };
  }
  return best;
}
export function shove(q, d, f) {
  q.rest = false;
  q.still = 0;
  q.t = min(q.t, 4);
  if (q.id) rubble.push(q.id, P1.copy(d).setY(max(0.25, d.y)).multiplyScalar(min(f, q.kg * 5)));
  else if (q.fake) q.fake = false, q.v.copy(d).multiplyScalar(min(4, f / q.kg)).setY(1.5), q.w.set(r2() * 4, r2() * 4, r2() * 4);
}
export function blast(x, y, z, R, gun = 'bazooka') {
  if (!on) return 0;
  let n = 0;
  for (const b of [...all]) n += b.blast(x, y, z, R, gun);
  for (const q of loose) { const D = hypot(q.p.x - x, q.p.y - y, q.p.z - z); if (D < R * 1.2 && q.t > 0.2) shove(q, P2.set(q.p.x - x, abs(q.p.y - y) + 0.6, q.p.z - z).normalize().clone(), 60 * (1 - D / (R * 1.2)) + q.kg * 3); }
  return n;
}
// a body at (q.x, q.z) with its feet at y is moved out of whatever it cannot step over
// from: where it stands now. Something that came down on you does not hold you: you can always walk out of it
export function out(q, r, y, from = null) {
  if (!on) return null;
  let met = null;
  for (const b of all) {
    if (abs(q.x - b.x) + abs(q.z - b.z) > b.r * 1.6) continue;
    for (let k = 0; k < 2; k++) for (const p of b.parts) {
      if (p.hidden || p.topY < y + STEP || p.lowY > y + TALL || p.role === 'floor') continue;
      const dx = q.x - p.c0.x, dz = q.z - p.c0.z;
      if (dx * dx + dz * dz > (p.reach + r) ** 2) continue;
      // seen from above: a bar along its longest level axis
      const up = abs(p.ax[1].y) > 0.7, A = up ? p.ax[0] : p.ax[1], h = up ? p.half[0] : p.half[1], w = p.half[up ? 2 : 0], l = hypot(A.x, A.z) || 1, ux = A.x / l, uz = A.z / l,
        a = dx * ux + dz * uz, c = dx * uz - dz * ux, ea = h + r - abs(a), ec = w + r - abs(c);
      if (ea <= 0 || ec <= 0) continue;
      if (from) {
        const fx1 = from.x - p.c0.x, fz1 = from.z - p.c0.z;
        if (h + r - abs(fx1 * ux + fz1 * uz) > 0.06 && w + r - abs(fx1 * uz - fz1 * ux) > 0.06) continue;
      }
      met = p;
      if (ec < ea) { const s = c < 0 ? -ec : ec; q.x += uz * s; q.z -= ux * s; }
      else { const s = a < 0 ? -ea : ea; q.x += ux * s; q.z += uz * s; }
    }
  }
  return met;
}
// how high you stand on what lies there, above the ground. y: where your feet are now
export function floorAt(x, z, y) {
  if (!on) return 0;
  const g = hAt(x, z);
  let top = g;
  for (const b of all) {
    if (abs(x - b.x) + abs(z - b.z) > b.r * 1.6) continue;
    for (const p of b.parts) {
      if (p.hidden || p.topY > y + STEP || p.topY <= top) continue;
      const dx = x - p.c0.x, dz = z - p.c0.z;
      if (dx * dx + dz * dz > p.reach * p.reach || abs(p.ax[1].y) > 0.7) continue;
      if (abs(dx * p.ax[1].x + dz * p.ax[1].z) < p.half[1] + 0.08 && abs(dx * p.ax[1].z - dz * p.ax[1].x) < p.half[0] + 0.12) top = p.topY;
    }
  }
  for (const q of loose) {
    if (!q.rest || !q.big) continue;
    const dx = x - q.p.x, dz = z - q.p.z, R = q.s.y / 2 + 0.1;
    if (dx * dx + dz * dz > R * R) continue;
    // straight down onto it
    Q1.copy(q.q).invert();
    P1.set(dx, 3, dz).applyQuaternion(Q1);
    P2.set(0, -1, 0).applyQuaternion(Q1);
    let t0 = -99, t1 = 99;
    for (const [e, f, h] of [[P1.x, P2.x, q.s.x / 2], [P1.y, P2.y, q.s.y / 2], [P1.z, P2.z, q.s.z / 2]]) {
      if (abs(f) < 1e-6) { if (abs(e) > h) t1 = -99; continue; }
      const a = (-h - e) / f, b = (h - e) / f;
      t0 = max(t0, min(a, b)); t1 = min(t1, max(a, b));
    }
    if (t0 > t1) continue;
    const Y = q.p.y + 3 - t0;
    if (Y > top && Y < y + STEP) top = Y;
  }
  return top - g;
}
export function tick(dt, v, me) {
  now += dt;
  if (!KINDS.log) kinds();
  if (v !== on) {
    on = v;
    for (const b of all) for (const k in b.sheets) b.sheets[k].o.visible = v;
    if (!v) loose.forEach(q => (q.life = 0));
  }
  if (!on) return void (loose.length && pieces(dt));
  if (dt <= 0) return;
  for (const b of all) b.tick(dt, me);
  if (loose.length || flying.length || KINDS.log.visible || KINDS.lump.visible) pieces(dt);
}
// one thing that stands in for all of them, for the camera's own rays
export const proxy = new T.Object3D();
proxy.layers.enableAll();
proxy.raycast = (ray, L) => {
  if (!on) return;
  let best = null;
  for (const b of all) { const h = b.cast(ray.ray.origin, ray.ray.direction, best ? best.d : min(ray.far, 60)); if (h && h.mat !== 'glass') best = h; }
  if (best && best.d >= ray.near) L.push({ distance: best.d, point: best.p, object: proxy });
};
export const warm = () => (kinds.done ||= (KINDS.log || kinds(), true));
export const skins = () => [MAT.board];
export function scorch(at) { spark(at.x, at.y, at.z, 3, [0, 1, 0]); }
