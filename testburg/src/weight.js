// What holds a building up. Parts that touch are joined; a part stands when a way leads from it over its joints down to the ground, and what
// has none falls, without exceptions. The weight of every part goes down those same joints. A joint that gets more than it can carry gives
// way, the others get its share, and so a building comes down by itself from the place where too much was taken out of it.
// Only sums in here: no drawing, no engine. breakable.js says what happens with what comes loose.
const { min, max, abs, hypot, cos, sin, PI } = Math;
// kg a joint carries: pressed down on, sideways, hanging. kg: what a cubic metre weighs. give: how soon an overloaded joint snaps (0: at once).
// tough: how hard a landing it stands, in m/s. bend: how far it is seen to sag
export const HOLD = {
  wood: { press: 9000, side: 900, hang: 330, kg: 500, give: 1.9, tough: 2.7, bend: 1 },
  snow: { press: 2600, side: 210, hang: 60, kg: 250, give: 3.5, tough: 1.7, bend: 0.5 },
  ice: { press: 7000, side: 520, hang: 190, kg: 700, give: 0, tough: 2.3, bend: 0 },
  stone: { press: 20000, side: 620, hang: 120, kg: 1700, give: 0, tough: 2.6, bend: 0 },
  glass: { press: 60, side: 30, hang: 20, kg: 300, give: 0, tough: 0.5, bend: 0 },
};
// planks are nailed to rafters, not to each other. Snow only lies there
const PAIR = (a, b) => {
  const is = (x, y) => (a.role === x && b.role === y) || (a.role === y && b.role === x), has = x => a.role === x || b.role === x;
  if (has('chimney') && a.role !== b.role) return 0; // it goes up through a hole in the roof, and carries itself
  return is('plank', 'plank') || is('gable', 'plank') ? 0.14 : is('snow', 'snow') ? 0.2 : is('snow', 'rafter') ? 0 : has('snow') ? 0.5 : has('trim') ? 2.8 : (has('rafter') || has('gable') || has('plank')) && has('wall') ? 0.6 : 1;
};
// ---- do two parts touch? Along every way two boxes can miss each other. Gives back which way they press on each other
const D = [0, 0, 0];
export function touch(a, b, gap = 0.05) {
  const A = a.ax, B = b.ax, p = a.half, q = b.half;
  D[0] = b.c0.x - a.c0.x; D[1] = b.c0.y - a.c0.y; D[2] = b.c0.z - a.c0.z;
  const r = a.reach + b.reach + gap;
  if (D[0] * D[0] + D[1] * D[1] + D[2] * D[2] > r * r) return null;
  let best = 1e9, nx = 0, ny = 0, nz = 0;
  const over = (x, y, z, face) => {
    const d = D[0] * x + D[1] * y + D[2] * z;
    let s = -abs(d);
    for (let i = 0; i < 3; i++) s += p[i] * abs(A[i].x * x + A[i].y * y + A[i].z * z) + q[i] * abs(B[i].x * x + B[i].y * y + B[i].z * z);
    if (s < -gap) return false;
    if (face && s < best) { best = s; const g = d < 0 ? -1 : 1; nx = x * g; ny = y * g; nz = z * g; }
    return true;
  };
  for (let i = 0; i < 3; i++) if (!over(A[i].x, A[i].y, A[i].z, true) || !over(B[i].x, B[i].y, B[i].z, true)) return null;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const u = A[i], v = B[j], x = u.y * v.z - u.z * v.y, y = u.z * v.x - u.x * v.z, z = u.x * v.y - u.y * v.x, l = hypot(x, y, z);
    if (l > 0.05 && !over(x / l, y / l, z / l, false)) return null;
  }
  return { x: nx, y: ny, z: nz, deep: best };
}
// ---- joints. lo is the one below when it presses; rest: only lying on it
export function join(a, b, { gap, rest = false } = {}) {
  const f = PAIR(a, b), n = f && touch(a, b, gap);
  if (!n) return null;
  const up = abs(n.y) > 0.5, lo = up && n.y < 0 ? b : a, hi = lo === a ? b : a, A = HOLD[a.mat], B = HOLD[b.mat],
    l = { lo, hi, up, rest, f, press: min(A.press, B.press) * max(f, 0.3), side: min(A.side, B.side) * f * (rest ? 0.3 : 1), hang: rest ? 0 : min(A.hang, B.hang) * f, tired: 0, firm: 1, load: 0, hung: false, give: min(A.give, B.give), tough: min(A.tough, B.tough) * (f < 0.2 ? 0.25 : f < 1 ? 0.55 : 1) * (a.role === 'ridge' || b.role === 'ridge' ? 0.45 : 1),
      // where they touch, seen from above
      x0: max(a.lo[0], b.lo[0]), x1: min(a.hi[0], b.hi[0]), z0: max(a.lo[2], b.lo[2]), z1: min(a.hi[2], b.hi[2]) };
  if (l.x0 > l.x1) l.x0 = l.x1 = (l.x0 + l.x1) / 2;
  if (l.z0 > l.z1) l.z0 = l.z1 = (l.z0 + l.z1) / 2;
  a.links.push(l);
  b.links.push(l);
  return l;
}
export const other = (l, p) => (l.lo === p ? l.hi : l.lo);
export function part(l) {
  for (const p of [l.lo, l.hi]) { const i = p.links.indexOf(l); if (i >= 0) p.links.splice(i, 1); }
}
export const freeOf = p => { for (const l of [...p.links]) part(l); };
export function joinAll(L) {
  for (const p of L) p.links = [];
  for (let i = 0; i < L.length; i++) for (let j = 0; j < i; j++) join(L[i], L[j]);
}
// ---- what hangs together, in groups
export function groups(L) {
  const todo = new Set(L), out = [];
  for (const p of L) {
    if (!todo.delete(p)) continue;
    const g = [p];
    for (let i = 0; i < g.length; i++) for (const l of g[i].links) { const o = other(l, g[i]); if (todo.delete(o)) g.push(o); }
    out.push(g);
  }
  return out;
}
// ---- everything no way leads to from the ground
export function adrift(L, grounded) {
  const seen = new Set(), q = [];
  for (const p of L) if (grounded(p)) seen.add(p), q.push(p);
  while (q.length) { const p = q.pop(); for (const l of p.links) { const o = other(l, p); if (!o.hidden && !seen.has(o)) seen.add(o), q.push(o); } }
  return L.filter(p => !seen.has(p));
}
// ---- the weight. Each joint is a stiff spring, and how far a part sinks says what its joints carry. Gives back the joints that have too much
// The sum knows no leverage: a real joint a long way from what it carries has far more to bear than the weight alone. This makes up for it, and
// was set by trying: four rockets in the right places bring the cabin down, and with two neighbouring walls gone it falls
export const LEVER = { wood: 9, snow: 7.8, ice: 10.6, stone: 12.6 };
const SOFT = 50; // a joint at its limit gives by this much, in the sum's own measure
export function weigh(L, grounded, lever = 7) {
  const N = L.length, u = new Float64Array(N), b = new Float64Array(N), g = new Float64Array(N), J = [];
  L.forEach((p, i) => ((p.ix = i), (u[i] = p.u || 0), (b[i] = p.kg * lever)));
  L.forEach((p, i) => {
    if (grounded(p)) g[i] = 2000;
    for (const l of p.links) if (l.lo === p && !l.hi.hidden) J.push(l);
  });
  const M = J.length, I = new Int32Array(M), K = new Int32Array(M), k = new Float64Array(M), weak = J.map(l => l.firm * (0.3 + 0.7 * min(l.lo.hp / l.lo.max, l.hi.hp / l.hi.max))),
    dg = new Float64Array(N), r = new Float64Array(N), z = new Float64Array(N), p = new Float64Array(N), q = new Float64Array(N);
  J.forEach((l, i) => ((I[i] = l.lo.ix), (K[i] = l.hi.ix)));
  const mul = (x, y) => {
    for (let i = 0; i < N; i++) y[i] = g[i] * x[i];
    for (let j = 0; j < M; j++) { const a = I[j], c = K[j], f = k[j] * (x[a] - x[c]); y[a] += f; y[c] -= f; }
  };
  for (let turn = 0; turn < 5; turn++) {
    dg.set(g);
    for (let j = 0; j < M; j++) { const l = J[j]; k[j] = max(0.01, ((l.up ? (l.hung ? l.hang : l.press) : l.side) * weak[j]) / SOFT); dg[I[j]] += k[j]; dg[K[j]] += k[j]; }
    mul(u, q);
    let rz = 0, size = 0;
    for (let i = 0; i < N; i++) (r[i] = b[i] - q[i]), (z[i] = r[i] / dg[i]), (p[i] = z[i]), (rz += r[i] * z[i]), (size += (b[i] * b[i]) / dg[i]);
    for (let it = 0; it < 130 && rz > size * 1e-5; it++) {
      mul(p, q);
      let pq = 0;
      for (let i = 0; i < N; i++) pq += p[i] * q[i];
      const a = rz / pq, old = rz;
      rz = 0;
      for (let i = 0; i < N; i++) (u[i] += a * p[i]), (r[i] -= a * q[i]), (z[i] = r[i] / dg[i]), (rz += r[i] * z[i]);
      for (let i = 0; i < N; i++) p[i] = z[i] + (rz / old) * p[i];
    }
    // what was pressed may hang now, and the other way round
    let n = 0;
    for (let j = 0; j < M; j++) { const l = J[j]; if (l.up) { const h = u[K[j]] < u[I[j]] - 1e-3; if (h !== l.hung) (l.hung = h), n++; } }
    if (n < 2) break;
  }
  L.forEach((p, i) => (p.u = u[i]));
  const out = [];
  for (let j = 0; j < M; j++) {
    const l = J[j], F = k[j] * abs(u[I[j]] - u[K[j]]), cap = (l.up ? (l.hung ? l.hang : l.press) : l.side) * weak[j];
    l.load = cap > 0.5 ? F / cap : F > 3 ? 9 : 0;
    // what lies on the heap has nowhere to go
    if (l.load > 1 && !l.lo.fallen && !l.hi.fallen) out.push(l);
  }
  return out.sort((a, b) => b.load - a.load);
}
// ---- does something tip over? Level by level: what stands above it, on what it stands there, and where its middle is.
// shove: { x, y, z, far, kg } a blow from there, in the building's own measure. Gives back { parts, links, x, z } of the largest that goes
const LEAN = 0.18, // nothing stands on the very edge: this share of its foot does not count
  TIE = 0.05; // joints that are pulled up tear one after the other, the furthest first
const WAYS = Array.from({ length: 16 }, (_, i) => [cos((i * PI) / 8), sin((i * PI) / 8)]);
export function tips(L, tall, shove = null) {
  for (let y = 0.34; y < tall; y += 0.405) {
    const todo = new Set(L.filter(p => p.mid[1] > y));
    while (todo.size) {
      const [first] = todo, g = [first], X = [];
      todo.delete(first);
      let W = 0, cx = 0, cz = 0, px = 0, pz = 0, ph = 0;
      for (let i = 0; i < g.length; i++) {
        const p = g[i];
        W += p.kg; cx += p.kg * p.mid[0]; cz += p.kg * p.mid[2];
        if (shove) {
          const dx = p.mid[0] - shove.x, dy = p.mid[1] - shove.y, dz = p.mid[2] - shove.z, d = hypot(dx, dy, dz), f = shove.kg * max(0, 1 - d / shove.far) ** 2 * p.half[1] * 2;
          if (f) { const l = hypot(dx, dz) || 1; px += (f * dx) / l; pz += (f * dz) / l; ph += f * (p.mid[1] - y); }
        }
        for (const l of p.links) {
          const o = other(l, p);
          if (todo.delete(o)) g.push(o);
          else if (o.mid[1] <= y && !o.hidden) X.push(l);
        }
      }
      if (!X.length || W < 40) continue;
      cx /= W; cz /= W;
      const push = hypot(px, pz), high = push ? ph / push : 0;
      let worst = 0, way = null;
      for (const [dx, dz] of WAYS) {
        let edge = -1e9, back = 1e9;
        for (const l of X) (edge = max(edge, max(l.x0 * dx, l.x1 * dx) + max(l.z0 * dz, l.z1 * dz))), (back = min(back, min(l.x0 * dx, l.x1 * dx) + min(l.z0 * dz, l.z1 * dz)));
        let hold = W * (edge - LEAN * (edge - back) - (cx * dx + cz * dz));
        for (const l of X) hold += TIE * l.firm * (l.up ? l.hang : l.side * 0.6) * (edge - (((l.x0 + l.x1) / 2) * dx + ((l.z0 + l.z1) / 2) * dz));
        const over = max(0, px * dx + pz * dz) * max(0.2, high) - hold;
        if (over > worst) (worst = over), (way = [dx, dz]);
      }
      if (way) return { parts: g, links: X, x: way[0], z: way[1] };
    }
  }
  return null;
}
