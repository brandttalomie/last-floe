// What a penguin does with its day. Each has its own character, weighs up what it feels like doing, finds a way there round
// whatever is standing (or no longer standing), does it for a while, and picks up again after being scared.
import { hAt, shoreX } from './world.js';
import { solids } from './solids.js';
import { FIRE } from './town.js';
const { sin, cos, min, max, hypot, atan2, random, PI, abs } = Math;
export const turn = (a, b) => ((((b - a + PI) % (2 * PI)) + 2 * PI) % (2 * PI)) - PI;
// ---- the way there: a grid of where a penguin fits, remade when something is broken or falls ------------------------------------
const X0 = -8.2,
  Z0 = -3.1,
  C = 0.35,
  NX = 46,
  NZ = 26;
let grid = null,
  key = '';
const probe = { x: 0, y: 0.4, z: 0, ox: 0, oy: 0.4, oz: 0 };
export function blocked(x, z, r = 0.4) {
  if (x > shoreX(z) - 0.75 || x < X0 || z < Z0 || z > 5.7 || abs(hAt(x, z)) > 0.55) return true;
  if (hypot(x - FIRE[0], z - FIRE[1]) < 0.95) return true;
  for (const s of solids) {
    if (s.off || s.light) continue; // light things are kicked aside, not walked round
    Object.assign(probe, { x, y: 0.4, z, ox: x, oy: 0.4, oz: z });
    s.out(probe, r);
    if (probe.x !== x || probe.z !== z) return true;
  }
  return false;
}
function map() {
  const k = solids.map(s => (s.off || s.light ? 0 : s.id + (s.stamp || ''))).join();
  if (k !== key) {
    key = k;
    grid = new Uint8Array(NX * NZ);
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) grid[j * NX + i] = blocked(X0 + i * C, Z0 + j * C) ? 1 : 0;
  }
  return grid;
}
const cell = (x, z) => [max(0, min(NX - 1, Math.round((x - X0) / C))), max(0, min(NZ - 1, Math.round((z - Z0) / C)))];
const clear = (a, b, grid) => {
  const n = Math.ceil(hypot(b[0] - a[0], b[1] - a[1]) / 0.2);
  for (let i = 1; i <= n; i++) {
    const [p, q] = cell(a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n);
    if (grid[q * NX + p]) return false;
  }
  return true;
};
// around: penguins in the way, to be walked round as if they were posts
export function route(x, z, tx, tz, around) {
  let g = map();
  if (around?.length) {
    g = g.slice();
    for (let j = 0; j < NZ; j++)
      for (let i = 0; i < NX; i++) {
        const a = X0 + i * C,
          b = Z0 + j * C;
        if (hypot(a - x, b - z) > 0.4 && hypot(a - tx, b - tz) > 0.5 && around.some(o => hypot(a - o.x, b - o.z) < 0.8)) g[j * NX + i] = 1;
      }
  }
  const near = (i, j) => {
      if (!g[j * NX + i]) return j * NX + i;
      for (let r = 1; r < 9; r++)
        for (let b = -r; b <= r; b++)
          for (let a = -r; a <= r; a++) {
            const p = i + a,
              q = j + b;
            if (max(abs(a), abs(b)) === r && p >= 0 && q >= 0 && p < NX && q < NZ && !g[q * NX + p]) return q * NX + p;
          }
      return -1;
    },
    a = near(...cell(x, z)),
    b = near(...cell(tx, tz));
  if (a < 0 || b < 0) return null;
  const cost = new Float32Array(NX * NZ).fill(1e9),
    from = new Int32Array(NX * NZ).fill(-1),
    open = [a],
    h = n => hypot((n % NX) - (b % NX), ((n / NX) | 0) - ((b / NX) | 0));
  cost[a] = 0;
  while (open.length) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (cost[open[i]] + h(open[i]) < cost[open[bi]] + h(open[bi])) bi = i;
    const n = open.splice(bi, 1)[0];
    if (n === b) break;
    const i = n % NX,
      j = (n / NX) | 0;
    for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const u = i + p,
        w = j + q,
        m = w * NX + u;
      if (u < 0 || w < 0 || u >= NX || w >= NZ || g[m] || (p && q && (g[j * NX + u] || g[w * NX + i]))) continue;
      const c = cost[n] + (p && q ? 1.414 : 1);
      if (c < cost[m]) {
        if (cost[m] === 1e9) open.push(m);
        cost[m] = c;
        from[m] = n;
      }
    }
  }
  if (from[b] < 0 && a !== b) return null;
  let L = [];
  for (let n = b; n >= 0; n = from[n]) L.unshift([X0 + (n % NX) * C, Z0 + ((n / NX) | 0) * C]);
  // pull the string tight
  const out = [];
  let at = [x, z],
    i = 0;
  while (i < L.length) {
    let j = L.length - 1;
    while (j > i && !clear(at, L[j], g)) j--;
    out.push((at = L[j]));
    i = j + 1;
  }
  return out;
}
// ---- characters ------------------------------------------------------------------------------------------------------------
export const SOULS = [
  { name: 'Scarlet', curious: 0.9, social: 0.5, brave: 0.8, busy: 0.8, speed: 0.95, likes: 'look' },
  { name: 'Baron', curious: 0.3, social: 0.9, brave: 0.4, busy: 0.3, speed: 0.6, likes: 'warm' },
  { name: 'Sunny', curious: 0.6, social: 0.8, brave: 0.3, busy: 0.9, speed: 1.1, likes: 'throw' },
  { name: 'Chef', curious: 0.4, social: 0.4, brave: 0.7, busy: 0.6, speed: 0.75, likes: 'fish' },
  { name: 'Skids', curious: 0.7, social: 0.3, brave: 0.9, busy: 1, speed: 1.15, likes: 'slide' },
  { name: 'Rosie', curious: 0.8, social: 0.9, brave: 0.2, busy: 0.5, speed: 0.85, likes: 'sit' },
];
const SEATS = Array.from({ length: 7 }, (_, i) => {
  const a = -0.5 + (i / 6) * 4.1;
  return [FIRE[0] + cos(a) * 1.62, FIRE[1] + sin(a) * 1.62];
});
const DOCKS = [-1.2, 0.3, 4.2].map(z => [shoreX(z) - 0.95, z]);
export const events = []; // things worth going to look at: { x, z, t }
const free = (L, all, me) => L.filter(([x, z]) => !blocked(x, z, 0.3) && !all.some(o => o !== me && o.plan && hypot(o.plan.x - x, o.plan.z - z) < 0.8));
const pick = L => L[(random() * L.length) | 0];
// What does it feel like doing? Everything is scored, a little luck is added, and what it did last counts against itself.
export function choose(b, all, sky) {
  const s = b.soul,
    cold = sky.storm,
    L = [],
    add = (k, score, o) => o && L.push([score * (s.likes === k ? 1.7 : 1) * (b.did === k ? 0.25 : 1) * (0.55 + random() * 0.9), { k, ...o }]),
    spot = (L1, f) => {
      const q = pick(free(L1, all, b));
      return q && { x: q[0], z: q[1], face: f };
    };
  add('warm', 0.45 + cold * 1.6, spot(SEATS, () => atan2(FIRE[0] - b.x, FIRE[1] - b.z)));
  add('sit', (0.35 + (1 - s.busy) * 0.4) * (1 - cold), spot(SEATS, () => atan2(FIRE[0] - b.x, FIRE[1] - b.z)));
  add('fish', 0.4 * (1 - cold), spot(DOCKS, () => PI / 2));
  const w = Array.from({ length: 8 }, () => [-7 + random() * 13.5, -2.6 + random() * 7.4]);
  add('look', 0.4 + s.curious * 0.3, spot(w, null));
  add('slide', s.busy * 0.55 * (1 - cold * 0.6), b.x < 0 ? { x: -4.4, z: 3.3, to: 6.2 } : { x: 6.1, z: 3, to: -4.4 });
  const mates = all.filter(o => o !== b && o.st === 'stand' && !o.busy && !o.fright);
  if (mates.length) {
    const o = pick(mates),
      a = atan2(b.x - o.x, b.z - o.z);
    add('chat', 0.3 + s.social * 0.55, { mate: o, x: o.x + sin(a) * 1.05, z: o.z + cos(a) * 1.05 });
    add('throw', s.busy * 0.4 * (1 - cold), { mate: o, x: b.x + (random() - 0.5) * 2, z: min(4.6, b.z + random() * 1.5) });
  }
  add('dance', 0.3 + s.social * 0.3 - cold * 0.3, { x: b.x, z: b.z });
  const e = events[events.length - 1];
  if (e && e.t < 14 && e.t > 2.5) add('see', s.curious * s.brave * 2.2, { x: e.x + (random() - 0.5) * 2.2, z: e.z + 1 + random(), look: e });
  L.sort((a, b) => b[0] - a[0]);
  const plan = L[0]?.[1];
  if (!plan) return null;
  plan.path = plan.k === 'dance' ? [] : route(b.x, b.z, plan.x, plan.z);
  if (!plan.path) return null;
  plan.secs = { warm: 7, sit: 11, fish: 13, look: 2.4, slide: 0, chat: 6.5, throw: 1.3, see: 4, dance: 4 }[plan.k] * (0.7 + random() * 0.7);
  return plan;
}
// Somewhere to run to: away from it, and behind something if the penguin is not a brave one
export function flee(b, from) {
  let best = null,
    D = -1e9;
  for (let i = 0; i < 14; i++) {
    const x = -7.4 + random() * 14,
      z = -2.7 + random() * 7;
    if (blocked(x, z)) continue;
    const d = hypot(x - from.x, z - from.z) - hypot(x - b.x, z - b.z) * 0.35;
    if (d > D) (D = d), (best = [x, z]);
  }
  if (!best) return null;
  const path = route(b.x, b.z, ...best);
  return path && { k: 'flee', x: best[0], z: best[1], path, secs: 1.6 + (1 - b.soul.brave) * 3 };
}
// One step along the way. Returns the speed it wants, and turns it
export function steer(b, dt, all, me, fast = 1) {
  const p = b.plan;
  if (!p?.path?.length) return 0;
  const [x, z] = p.path[0];
  let dx = x - b.x,
    dz = z - b.z;
  const d = hypot(dx, dz);
  if (d < (p.path.length > 1 ? 0.28 : 0.1)) {
    p.path.shift();
    p.near = undefined; // a new corner to head for, so start timing afresh
    p.stuck = 0;
    return p.path.length ? b.sp || 0 : 0;
  }
  dx /= d;
  dz /= d;
  // round each other, always to the same side, so two never dance on the spot
  for (const o of [...all, me]) {
    if (o === b || o.st === 'gone') continue;
    const ox = (o.rag ? o.rag.x : o.x) - b.x,
      oz = (o.rag ? o.rag.z : o.z) - b.z,
      q = hypot(ox, oz);
    if (q > 1.45 || q < 0.01 || (ox * dx + oz * dz) / q < 0.1) continue;
    const k = (1.45 - q) * 1.5;
    dx += (-oz / q) * k - (ox / q) * k * 0.7;
    dz += (ox / q) * k - (oz / q) * k * 0.7;
  }
  const want = atan2(dx, dz),
    a = turn(b.yaw, want);
  b.yaw += max(-3.6 * dt, min(3.6 * dt, a * min(1, dt * 7)));
  // slows for a sharp turn and when it is nearly there
  const v = b.soul.speed * fast * max(0.12, cos(min(1.45, abs(a)))) * (p.path.length === 1 ? min(1, 0.3 + d * 1.6) : 1);
  p.stuck = (p.stuck || 0) + dt;
  if (d < (p.near ?? 99) - 0.12) (p.near = d), (p.stuck = 0);
  return v;
}
