// Downhill Dash: the mountain and how a penguin rides it. Nothing on screen here. Everyone builds the same course from
// the same seed. A place on it is s (metres down the course) and x (metres right of the middle).
export const LENGTHS = [1050, 1550, 2150], DS = 2, ROAD = 1.7;
export const [TREE, ROCK, SNOWMAN, CRATE, PAD, RAMP, ICE] = [0, 1, 2, 3, 4, 5, 6];
export const ITEMS = [{ id: 'rocket', name: 'Rocket fish', blurb: 'Tap for a burst of speed' }, { id: 'snow', name: 'Snowball', blurb: 'Tap to throw it' }, { id: 'ring', name: 'Life ring', blurb: 'Blocks the next hit' }, { id: 'giant', name: 'Giant', blurb: 'Tap to plow through everything' }];
export const [ROCKET, SNOW, SHIELD, BIG] = [0, 1, 2, 3], RAMPL = 7, RAMPH = 1.7;
export const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), sm = u => u * u * (3 - 2 * u);
export function course(seed, len) {
  const R = rng(seed), L = LENGTHS[len], N = Math.ceil((L + 190) / DS) + 1, n0 = 60 / DS, k = new Float32Array(N + n0), P = [], a1 = R() * 6, a2 = R() * 6, a3 = R() * 6; let h = 0, i = n0 + 30 / DS;
  while (i < N + n0) { const l = (45 + R() * 75) / DS | 0, side = Math.abs(h) > .75 ? -Math.sign(h) : R() < .5 ? -1 : 1, q = i * DS > L ? 0 : side * (.35 + .65 * R()) / 62; for (let j = 0; j < l && i < k.length; j++, i++) { k[i] = q * Math.sin((j + .5) / l * Math.PI); h += k[i] * DS; } i += (R() * 34 / DS) | 0; }
  let x = 0, y = 0, z = 0; h = 0; const C = { seed, L, N: k.length, n0, k, h: new Float32Array(k.length), p: new Float32Array(k.length), w: new Float32Array(k.length), X: new Float32Array(k.length), Y: new Float32Array(k.length), Z: new Float32Array(k.length), things: [] };
  for (i = 0; i < k.length; i++) { const s = (i - n0) * DS, run = clamp((s - L - 12) / 60, 0, 1), top = clamp((s + 6) / 26, 0, 1); C.h[i] = h; C.p[i] = (.2 + .06 * Math.sin(s / 88 + a1) + .05 * Math.sin(s / 36 + a2)) * (1 - run) * sm(top) + .015; C.w[i] = 7.4 + 1.3 * Math.sin(s / 120 + a3) + 2 * run; C.X[i] = x; C.Y[i] = y; C.Z[i] = z; h += k[i] * DS; const c = Math.cos(C.p[i]); x += Math.sin(h) * c * DS; z += Math.cos(h) * c * DS; y -= Math.sin(C.p[i]) * DS; }
  // what is on the snow, in groups with room to breathe between them
  const T = C.things, put = (t, s, x, r) => { const o = { t, s, x, r, id: T.length }; T.push(o); return o; }; let s = 75, crates = 150, last = -1;
  while (s < L - 45) {
    const W = wide(C, s) - 1.1, lane = () => (R() * 2 - 1) * W, hard = .5 + .5 * s / L; let q;
    if (s > crates) { const n = 3 + (R() * 2 | 0); for (let j = 0; j < n; j++) put(CRATE, s, (j - (n - 1) / 2) * (2 * W / n), .8); crates = s + 190 + R() * 70; s += 30; last = -1; continue; }
    do q = R() * 6 | 0; while (q === last); last = q;
    if (q === 0) { const gap = lane() * .8; for (let j = 0; j < 7; j++) { const u = -W + j * W / 3; if (Math.abs(u - gap) > 2.1 && R() < .45 + .3 * hard) put(TREE, s + R() * 7, u + (R() - .5), .5); } s += 34; }
    else if (q === 1) { const n = 2 + (R() * 3 * hard | 0); for (let j = 0; j < n; j++) put(ROCK, s + j * 8, lane(), .85); s += 24 + n * 8; }
    else if (q === 2) { const u = lane() * .6; put(RAMP, s, u, 2.2); if (R() < .6) for (const d of [-1, 0, 1]) put(ROCK, s + 13, u + d * 1.7, .85); s += 58; }
    else if (q === 3) { put(PAD, s, lane() * .8, 1.5); if (R() < .5) put(TREE, s + 15, lane(), .5); s += 32; }
    else if (q === 4) { const u = lane() * .5; put(ICE, s, u, 4.2); if (R() < .6) put(ROCK, s + 24, -Math.sign(u || 1) * R() * W, .85); s += 44; }
    else { const u = lane() * .7; for (let j = 0; j < 3; j++) put(SNOWMAN, s + j * 3, u + (j - 1) * 1.9, .65); s += 30; }
  }
  C.order = [...T].sort((a, b) => a.s - b.s); return C;
}
const idx = (C, s) => clamp(s / DS + C.n0, 0, C.N - 1.001), mixA = (A, f) => { const i = f | 0; return A[i] + (A[i + 1] - A[i]) * (f - i); };
export const wide = (C, s) => mixA(C.w, idx(C, s)), bend = (C, s) => mixA(C.k, idx(C, s)), head = (C, s) => mixA(C.h, idx(C, s)), pitch = (C, s) => mixA(C.p, idx(C, s));
export const relief = (C, s, x) => { const w = wide(C, s), a = Math.abs(x), e = Math.max(0, a - w); return .006 * Math.min(a, w) ** 2 + bend(C, s) * 15 * clamp(x, -w - 3, w + 3) * .62 + (e < 2.6 ? .42 * e * e : 2.84 + (e - 2.6) * .55); };   // how high the snow is beside the middle line: a shallow bowl, tipped into the curves, with a bank along each edge
export function ramp(r, s, x) { const u = (s - r.s) / RAMPL; return u >= 0 && u <= 1 && Math.abs(x - r.x) < r.r ? RAMPH * u ** 1.7 : 0; }
export function spot(C, s, x, up = 0, out = {}) { const f = idx(C, s), h = mixA(C.h, f); out.h = h; out.x = mixA(C.X, f) - Math.cos(h) * x; out.z = mixA(C.Z, f) + Math.sin(h) * x; out.y = mixA(C.Y, f) + relief(C, s, x) + up; return out; }
const near = (C, s, a, b) => { const T = C.order; let lo = 0, hi = T.length; while (lo < hi) { const m = (lo + hi) >> 1; T[m].s < s + a ? lo = m + 1 : hi = m; } const out = []; for (; lo < T.length && T[lo].s < s + b; lo++) out.push(T[lo]); return out; };
export const racer = (o, n) => ({ o, s: -2 - (o % 2) * 2.4, x: (o - (n - 1) / 2) * 1.9, a: 0, va: 0, v: 0, vx: 0, u: 0, tum: 0, inv: 0, boost: 0, ring: 0, big: 0, item: -1, fin: 0, air: 0, got: {}, ev: [], skill: 1, off: 0 });
export function hop(r) { if (r.a <= 0 && r.tum <= 0 && r.v > 3 && !r.fin) { r.va = 5; r.a = .01; r.ev.push({ k: 'hop' }); } }
export function hurt(r, k = 'crash') {                          // a tree, a rock, a snowball. true if it hurt
  if (r.inv > 0 || r.big > 0 || r.fin) return false; if (r.ring) { r.ring = 0; r.inv = 1.2; r.ev.push({ k: 'saved' }); return false; } r.tum = k === 'eaten' ? 2.6 : k === 'ball' ? 1.5 : .95; r.inv = r.tum + 1.3; r.boost = 0; r.v *= k === 'eaten' ? 0 : k === 'ball' ? .25 : .3; r.ev.push({ k }); return true;
}
export function useItem(r) { const i = r.item; if (i < 0 || r.tum > 0 || r.fin) return -1; r.item = -1; if (i === ROCKET) { r.boost = 1.9; r.ev.push({ k: 'boost' }); } if (i === SHIELD) r.ring = 1; if (i === BIG) { r.big = 4.5; r.ev.push({ k: 'big' }); } return i; }
export function ride(C, r, dt, T, luck) {                      // one small step down the mountain. T: race clock, seconds; luck(): which item a crate gives
  const s = r.s, W = wide(C, s), k = bend(C, s), done = r.fin > 0; for (const q of ['tum', 'inv', 'boost', 'big']) r[q] = Math.max(0, r[q] - dt);
  const g = 14 * Math.sin(pitch(C, s)), down = r.a <= 0, u = r.tum > 0 || done ? 0 : clamp(r.u, -1, 1);
  if (r.tum > 0) r.v += (Math.min(r.v, 5) - r.v) * Math.min(1, dt * 3) + (r.tum < .5 ? dt * 5 : 0); else if (done) r.v = Math.max(0, r.v - (r.v * .55 + 2.5) * dt); else { r.v += (g - .4 - .0032 * r.v * r.v / (r.skill * r.skill)) * dt; if (r.v < 9) r.v += 7 * dt; if (r.boost > 0) r.v += (37 - r.v) * Math.min(1, dt * 3.4); }
  let grip = down ? 9.5 : 2.6; const things = near(C, s, -9, 3);
  if (down) for (const q of things) if (q.t === ICE && Math.abs(q.x - r.x) < q.r && s > q.s && s < q.s + 13) { grip = 2; r.v += 1.5 * dt; }
  r.vx += (u * (8.5 + .27 * r.v) - r.vx) * Math.min(1, grip * dt); if (down) { r.v -= Math.abs(u * r.vx) * .05 * dt * Math.min(1, r.v / 10); r.x += k * r.v * r.v * .1 * dt; }
  const lim = W + 2.3, over = Math.abs(r.x) - W; if (down && over > 0) { r.v -= r.v * Math.min(1.1, over * .7) * dt; r.vx -= Math.sign(r.x) * over * 14 * dt; } r.x += r.vx * dt; if (Math.abs(r.x) > lim) { r.x = Math.sign(r.x) * lim; if (Math.abs(r.vx) > 3) r.ev.push({ k: 'bank' }); r.vx *= -.35; }
  const s1 = s + r.v * dt / Math.max(.6, 1 + k * r.x); r.s = s1;
  if (r.a > 0 || r.va > 0) { r.va -= 13.5 * dt; r.a += r.va * dt; r.air += dt; if (r.a <= 0) { if (r.air > .75 && r.tum <= 0) { r.boost = Math.max(r.boost, .55); r.ev.push({ k: 'land', big: 1 }); } else r.ev.push({ k: 'land' }); r.a = 0; r.va = 0; r.air = 0; } }
  if (!done) for (const q of things) {
    const ds = s1 - q.s, dx = Math.abs(r.x - q.x), size = r.big > 0 ? .95 : .48;
    if (q.t === RAMP) { if (s < q.s + RAMPL && s1 >= q.s + RAMPL && dx < q.r && r.a < RAMPH) { r.a = RAMPH; r.va = 3.2 + r.v * .17; r.air = .01; r.ev.push({ k: 'jump' }); } continue; }
    if (q.t === PAD) { if (ds > 0 && ds < 4 && dx < q.r && r.a < .4 && r.boost < .6) { r.boost = 1; r.ev.push({ k: 'pad' }); } continue; }
    if (q.t === ICE || Math.abs(ds) > q.r + size || dx > q.r + size) continue;
    if (q.t === CRATE) { if (r.a < 1.6 && !(T - (r.got[q.id] ?? -9) < 3)) { r.got[q.id] = T; { let i = luck(); if (i === SHIELD && r.ring) i = ROCKET; if (i === SHIELD) r.ring = 1; else if (r.item < 0) r.item = i; r.ev.push({ k: 'crate', id: q.id, i }); } } continue; }
    if (r.got[q.id] !== undefined || r.a > (q.t === TREE ? 3 : 1.05)) continue; if (Math.hypot(ds, dx) > q.r + size) continue;
    if (q.t === SNOWMAN) { r.got[q.id] = T; r.ev.push({ k: 'snowman', id: q.id }); if (!(r.big > 0) && !(r.boost > 0)) r.v *= .72; continue; }
    if (r.big > 0) { r.got[q.id] = T; r.ev.push({ k: 'smash', id: q.id }); continue; } if (r.inv > 0) continue; hurt(r); r.vx = (Math.sign(r.x - q.x) || 1) * 5; r.s = Math.min(r.s, q.s - .2);
  }
  if (!done && r.s >= C.L) { r.fin = Math.max(.001, T); r.ev.push({ k: 'fin' }); }
}
export const lift = (C, r) => { if (r.a > 0) return r.a; for (const q of near(C, r.s, -RAMPL - 1, 1)) if (q.t === RAMP) { const h = ramp(q, r.s, r.x); if (h > 0) return h; } return 0; };
export function steer(C, r, T) {                               // how a bot reads the hill: score a few lines ahead and take the best
  if (T >= (r.next ?? -9)) {
    r.next = T + .22 + (r.o % 3) * .04; const W = wide(C, r.s + 20) - .7, look = 12 + r.v * 1.25, A = near(C, r.s, 1, look); let best = 0, bs = -1e9;
    for (let i = 0; i <= 12; i++) { const x = -W + i * W / 6; let sc = -Math.abs(x - r.x) * .12 - Math.abs(x) * .05 + (r.off ? Math.sin(i * 3 + r.off + r.s * .02) * .35 : 0); for (const q of A) { const t = (q.s - r.s) / Math.max(6, r.v), at = r.x + clamp(x - r.x, -t * 8.5, t * 8.5), d = Math.abs(at - q.x), w = 1.4 - .8 * (q.s - r.s) / look; if (q.t === TREE || q.t === ROCK) sc -= d < q.r + 1 ? 9 * w : d < q.r + 1.7 ? 1.5 * w : 0; if (q.t === SNOWMAN) sc -= d < 1.3 ? 2 : 0; if (q.t === PAD) sc += d < 1.2 ? 1.6 : 0; if (q.t === CRATE) sc += d < 1 && r.item < 0 ? 1.8 : 0; if (q.t === RAMP) sc += d < 1.6 ? 1 : 0; } if (sc > bs) { bs = sc; best = x; } } r.tx = best;
  }
  r.u = clamp((r.tx - r.x) * .34 - r.vx * .04 - bend(C, r.s) * r.v * r.v * .1 / 13, -1, 1);
}
