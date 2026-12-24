// The ground the Flipper Games are played on: outline, buildings, trees, hiding places and where loot lies. No rules, no pictures.
// Everything is worked out the same way on every phone, so none of it has to be sent.
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100;
export const dice = q => () => (q = (q * 16807) % 2147483647) / 2147483647;
// How far the ground goes from the middle, in every direction, from a list of corners.
function outline(OUT) {
  const N = 256;
  let a = [];
  for (let i = 0; i < N; i++) {
    const t = (i / N) * 6.28318531,
      dx = Math.cos(t),
      dz = Math.sin(t);
    let r = 0;
    OUT.forEach(([x, z], j) => {
      const [X, Z] = OUT[(j + 1) % OUT.length],
        ex = X - x,
        ez = Z - z,
        q = dx * ez - dz * ex;
      if (Math.abs(q) < 1e-9) return;
      const u = (x * ez - z * ex) / q,
        v = (x * dz - z * dx) / q;
      if (u > 0 && v >= 0 && v <= 1) r = Math.max(r, u);
    });
    a.push(r);
  }
  for (let k = 0; k < 5; k++) {
    const b = a.slice();
    a = a.map((_, i) => (b[(i + N - 1) % N] + 2 * b[i] + b[(i + 1) % N]) / 4);
  }
  return (x, z) => {
    const t = ((Math.atan2(z, x) / 6.28318531 + 1) % 1) * N,
      i = Math.floor(t),
      f = t - i;
    return a[i % N] * (1 - f) + a[(i + 1) % N] * f;
  };
}
// ---- buildings -------------------------------------------------------------------------------------
// In a building's own space u runs along its front and w toward its front door. turn() takes a spot there out into the world.
export const turn = (h, u, w) => [h.x + u * h.co + w * h.si, h.z - u * h.si + w * h.co],
  into = (h, x, z) => {
    const X = x - h.x,
      Z = z - h.z;
    return [X * h.co - Z * h.si, X * h.si + Z * h.co];
  };
export const WALLH = 2.1,
  THICK = 0.13;
const D = 0.95, // half a doorway
  W = 0.75; // half a window
// Each side: [doors at, windows at]. in: walls inside [u, w, half long, turned]. hide and loot: spots inside.
const PLANS = {
  cabin: {
    hu: 3.7,
    hw: 3,
    front: [[0], [-2.3]],
    back: [[1.9], [-1.4]],
    left: [[], [0]],
    right: [[], [0.4]],
    in: [],
    hide: [
      [-3.1, -2.4, 'locker'],
      [3, 2.3, 'crate'],
    ],
    loot: [
      [0.2, -0.6],
      [-2.2, 1.4],
    ],
  },
  lodge: {
    hu: 5.8,
    hw: 4,
    front: [[-2.6], [1.2, 3.9]],
    back: [[3.6], [-0.5, -3.8]],
    left: [[], [-1.6, 1.6]],
    right: [[1.4], [-1.8]],
    in: [
      [0.4, -2.35, 1.6, 1],
      [0.4, 3, 0.95, 1],
    ],
    hide: [
      [-5.1, -3.3, 'locker'],
      [5.1, -3.3, 'bed'],
      [-5.1, 3.2, 'crate'],
      [1.2, 3.3, 'locker'],
    ],
    gaps: [[0.4, 0.65]],
    loot: [
      [-3, -1.6],
      [3.2, 0.2],
      [-1.4, 1.6],
      [3.4, -2.6],
    ],
  },
  shed: {
    hu: 2.4,
    hw: 2.2,
    front: [[0], []],
    back: [[], [0]],
    left: [[], []],
    right: [[], []],
    in: [],
    hide: [[-1.8, -1.6, 'barrel']],
    loot: [[0.8, -0.6]],
  },
};
function house(kind, x, z, a) {
  const P = PLANS[kind],
    h = { kind, x, z, a, co: Math.cos(a), si: Math.sin(a), hu: P.hu, hw: P.hw, walls: [], doors: [], P };
  const put = (u, w, half, t, open) => {
    const [X, Z] = turn(h, u, w);
    h.walls.push({ x: X, z: Z, a: a + (t ? Math.PI / 2 : 0), u, w, t, hu: half, hw: THICK, open: !!open });
  };
  const side = ([doors, wins], L, at, t, nu, nw) => {
    const gaps = [...doors.map(c => [c, D, 0]), ...wins.map(c => [c, W, 1])].sort((p, q) => p[0] - q[0]);
    let from = -L;
    const piece = (p, q, open) => q - p > 0.05 && put(...(t ? [at, (p + q) / 2] : [(p + q) / 2, at]), (q - p) / 2, t, open);
    for (const [c, half, win] of gaps) {
      piece(from, c - half);
      if (win) piece(c - half, c + half, true);
      else {
        const on = t ? [at, c] : [c, at];
        h.doors.push([...turn(h, on[0] + nu * 1.1, on[1] + nw * 1.1), ...turn(h, on[0] - nu * 1.1, on[1] - nw * 1.1), ...on, t]);
      }
      from = c + half;
    }
    piece(from, L);
  };
  side(P.front, P.hu, P.hw, 0, 0, 1);
  side(P.back, P.hu, -P.hw, 0, 0, -1);
  side(P.left, P.hw, -P.hu, 1, -1, 0);
  side(P.right, P.hw, P.hu, 1, 1, 0);
  for (const [u, w, half, t] of P.in) put(u, w, half, t);
  h.r = hyp(P.hu, P.hw);
  return h;
}
// ---- Crash Valley ----------------------------------------------------------------------------------
// An hourglass 80 meters wide and 130 long: a forest at each end and a waist where the plane came down.
const reach = outline(
  [
    [10.5, 0],
    [11.5, 5],
    [14, 10],
    [17.5, 15],
    [17, 22],
    [11, 28],
    [2, 27],
    [-8, 28],
    [-16, 24],
    [-18.5, 17],
    [-15, 11],
    [-11, 6],
    [-10, 0],
    [-11.5, -6.5],
    [-16.5, -13],
    [-17.5, -20],
    [-13, -27],
    [-4, -30.5],
    [6, -30],
    [14, -26],
    [18, -19],
    [16, -12],
    [11.5, -6],
  ].map(([x, z]) => [x * 2.25, z * 2.2]),
);
const wreck = {
  PLANE: [
    [-3.5, -1.75, 1.25],
    [-2.3, -1.15, 1.35],
    [2.9, 1.45, 1.25],
    [4.2, 2.1, 1],
  ], // the nose and the tail, with the cargo spilled between them
  WING: [0, 1, 2, 3, 4, 5].map(i => [6.2 + i * 0.95, 13.4 + i * 0.42, 0.5]),
  ENGINE: [[-6.6, -13.6, 0.95]],
  POND: [2, 41, 6.5],
};
const HOUSES = [
  house('lodge', -17, 47, 0.35),
  house('cabin', 23, 36, -0.7),
  house('cabin', -27, 28, 1.3),
  house('shed', 13, 55, 2.6),
  house('cabin', 9, 25, 3.0),
  house('lodge', 13, -45, 2.75),
  house('cabin', -23, -41, 0.6),
  house('cabin', 27, -33, -1.2),
  house('shed', -5, -58, 0.2),
  house('shed', -20, -23, 1.9),
  house('cabin', 3, -27, -0.35),
];
const DRIFTS = [
  [17, -12, 1.8],
  [-17, 11, 1.8],
  [30, -47, 2],
  [-31, -32, 2],
  [-6, -38, 2],
  [-12, -50, 2],
  [21, -57, 2],
  [-33, 38, 2],
  [-8, 30, 1.9],
  [31, 45, 2],
  [-25, 51, 2],
  [22, 48, 1.9],
  [-2, -18, 1.8],
  [30, 27, 1.9],
  [-12, 21, 1.8],
  [36, -38, 1.9],
  [12, -34, 1.9],
  [-4, 55, 2],
];
const WALLS = [
  [-9, 15.4, 0.4, 3, 3],
  [16, 5, 1.3, 3, 2],
  [18.5, -24, -0.8, 3, 3],
];
export const PEDR = 11;
const PED = i => {
  const a = ((i + 0.5) / 12) * 6.28318531;
  return [Math.cos(a) * PEDR, Math.sin(a) * PEDR];
};
const pairs = L =>
  L.flatMap(([X, Z]) => [
    [X, Z],
    [-X, -Z],
  ]);
const free = (x, z, o = {}) =>
  hyp(x, z) < reach(x, z) - (o.edge ?? 1.6) &&
  hyp(x, z) > (o.mid ?? 17) &&
  HOUSES.every(h => {
    const [u, w] = into(h, x, z);
    return Math.abs(u) > h.hu + (o.home ?? 1.6) || Math.abs(w) > h.hw + (o.home ?? 1.6);
  }) &&
  HOUSES.every(h => h.doors.every(d => hyp(d[0] - x, d[1] - z) > (o.door ?? 1.9))) &&
  DRIFTS.every(([X, Z, r]) => hyp(X - x, Z - z) > r + 0.7) &&
  [...wreck.WING, ...wreck.ENGINE].every(([X, Z, r]) => hyp(X - x, Z - z) > r + 1.3) &&
  pairs(WALLS).every(([X, Z]) => hyp(X - x, Z - z) > 2.2) &&
  hyp(x - wreck.POND[0], z - wreck.POND[1]) > wreck.POND[2] + 0.7;
// Places to climb into: [x, z, kind, building or -1]. The ones in trees stand on a tree of their own.
const HIDES = [];
HOUSES.forEach((h, n) => h.P.hide.forEach(([u, w, k]) => HIDES.push([...turn(h, u, w).map(r2), k, n])));
{
  const r = dice(4211);
  for (let n = 0; n < 4000 && HIDES.length < 27 + 26; n++) {
    const x = r2((r() - 0.5) * 82),
      z = r2((r() - 0.5) * 132);
    if (!free(x, z, { edge: 2.6, mid: 19 }) || HIDES.some(q => hyp(q[0] - x, q[1] - z) < 8)) continue;
    HIDES.push([x, z, ['snowman', 'log', 'tree', 'snowman', 'barrel', 'tree', 'log'][HIDES.length % 7], -1]);
  }
}
// Loot: [x, z, how good]. The best of it is round the wreck, buildings hold good things, and the rest is lying about.
const LOOT = [];
{
  const r = dice(907),
    clear = (x, z, d) => LOOT.every(q => hyp(q[0] - x, q[1] - z) > d);
  for (const [t, n, a, b] of [
    [2, 5, 0, 2.2],
    [1, 8, 2.2, 5.6],
    [0, 12, 4.2, 8.2],
  ])
    for (let k = 0, m = 0; k < 3000 && m < n; k++) {
      const q = a + r() * (b - a),
        c = r() * 6.283,
        x = r2(Math.cos(c) * q),
        z = r2(Math.sin(c) * q);
      if (wreck.PLANE.some(([X, Z, R]) => hyp(X - x, Z - z) < R + 0.55) || !clear(x, z, 1.25)) continue;
      LOOT.push([x, z, t]);
      m++;
    }
  HOUSES.forEach(h => h.P.loot.forEach(([u, w], i) => LOOT.push([...turn(h, u, w).map(r2), h.kind === 'lodge' && !i ? 2 : 1])));
  for (let k = 0, m = 0; k < 9000 && m < 46; k++) {
    const x = r2((r() - 0.5) * 84),
      z = r2((r() - 0.5) * 134);
    if (!free(x, z, { edge: 2.2, mid: 13, home: 0.9 }) || !clear(x, z, 5.4) || HIDES.some(q => hyp(q[0] - x, q[1] - z) < 1.7)) continue;
    LOOT.push([x, z, m % 4 === 3 ? 1 : 0]);
    m++;
  }
}
// And one snow pouch behind every pedestal, so that turning your back on the pile is worth something too.
for (let i = 0; i < 12; i++) LOOT.push([...PED(i).map(v => r2((v * (PEDR + 3.4)) / PEDR)), 3]);
// The forest grows in clumps, with open snow between them.
const TREES = HIDES.filter(q => q[2] === 'tree').map(([x, z]) => [x, z, 0.42, 1.3]);
{
  const r = dice(77);
  for (let n = 0; n < 16000 && TREES.length < 250; n++) {
    const x = r2((r() - 0.5) * 84),
      z = r2((r() - 0.5) * 134),
      thick = Math.sin(x * 0.16 + 1) * Math.cos(z * 0.13) + 0.5 * Math.sin(x * 0.31 - z * 0.22);
    if (r() > 0.14 + Math.max(0, thick)) continue;
    if (
      !free(x, z, { edge: 0.9 }) ||
      LOOT.some(q => hyp(q[0] - x, q[1] - z) < 1.2) ||
      HIDES.some(q => hyp(q[0] - x, q[1] - z) < 1.8) ||
      TREES.some(q => hyp(q[0] - x, q[1] - z) < 2.35)
    )
      continue;
    TREES.push([x, z, 0.42, 0.85 + r() * 0.35]);
  }
}
export const VALLEY = {
  name: 'Crash Valley',
  boards: true,
  only: 'games',
  size: [86, 140], // how much of the world the little map shows
  wide: 78,
  reach,
  wreck,
  houses: HOUSES,
  trees: TREES,
  hides: HIDES,
  loot: LOOT,
  ped: PED,
  solid: [...wreck.PLANE, ...wreck.WING, ...wreck.ENGINE, ...TREES, ...HIDES.filter(q => q[2] !== 'tree').map(([x, z]) => [x, z, 0.46])],
  boxes: HOUSES.flatMap(h => h.walls),
  drifts: DRIFTS,
  walls: WALLS,
  banks: [],
  nodig: (x, z) => hyp(x, z) < 6 || hyp(x - wreck.POND[0], z - wreck.POND[1]) < wreck.POND[2],
};
// Which building a spot is inside, or -1.
export const inside = (M, x, z) =>
  M.houses.findIndex(h => {
    if (Math.abs(x - h.x) > h.r || Math.abs(z - h.z) > h.r) return false;
    const [u, w] = into(h, x, z);
    return Math.abs(u) < h.hu && Math.abs(w) < h.hw;
  });
// ---- finding the way -------------------------------------------------------------------------------
// Bots walk straight where they can, and by way of doors and corners where a building is in between.
function open(M, x, z, X, Z, pad = 0.47) {
  const dx = X - x,
    dz = Z - z;
  for (const b of M.boxes) {
    const R = b.hu + 1;
    if (Math.min(x, X) > b.x + R || Math.max(x, X) < b.x - R || Math.min(z, Z) > b.z + R || Math.max(z, Z) < b.z - R) continue;
    const co = Math.cos(b.a),
      si = Math.sin(b.a),
      px = (x - b.x) * co - (z - b.z) * si,
      pz = (x - b.x) * si + (z - b.z) * co,
      vx = dx * co - dz * si,
      vz = dx * si + dz * co;
    const k = Math.abs(px) < b.hu + pad * 0.8 && Math.abs(pz) < b.hw + pad ? 0.05 : pad; // already hugging this wall: that is no reason to stand still
    let t0 = 0,
      t1 = 1;
    for (const [q, v, h] of [
      [px, vx, b.hu + k * 0.8],
      [pz, vz, b.hw + k],
    ]) {
      if (Math.abs(v) < 1e-6) {
        if (Math.abs(q) > h) t1 = -1;
        continue;
      }
      const m = (-h - q) / v,
        n = (h - q) / v;
      t0 = Math.max(t0, Math.min(m, n));
      t1 = Math.min(t1, Math.max(m, n));
    }
    if (t0 <= t1) return false;
  }
  return true;
}
const webs = new Map();
function web(M) {
  let N = webs.get(M);
  if (N) return N;
  N = M.houses.map(h => {
    const L = [];
    for (const d of h.doors) L.push([d[0], d[1]], [d[2], d[3]]);
    for (const [u, w] of h.P.gaps || []) L.push(turn(h, u - 0.95, w), turn(h, u + 0.95, w));
    for (const a of [-1, 1]) for (const b of [-1, 1]) L.push(turn(h, a * (h.hu + 1), b * (h.hw + 1)));
    return L.map(([x, z]) => ({ x, z, to: [] }));
  });
  for (const L of N) for (const a of L) for (const b of L) if (a !== b && open(M, a.x, a.z, b.x, b.z, 0.4)) a.to.push([b, hyp(a.x - b.x, a.z - b.z)]);
  webs.set(M, N);
  return N;
}
// The next place to walk to on the way from one spot to another.
export function route(M, x, z, X, Z) {
  if (open(M, x, z, X, Z)) return null;
  const N = web(M),
    a = inside(M, x, z),
    b = inside(M, X, Z),
    l = hyp(X - x, Z - z) || 1,
    H = M.houses.filter((h, i) => {
      const u = ((h.x - x) * (X - x) + (h.z - z) * (Z - z)) / l;
      return i === a || i === b || (u > -h.r && u < l + h.r && Math.abs((h.x - x) * (Z - z) - (h.z - z) * (X - x)) / l < h.r + 1);
    });
  // the building in the way that is nearest, unless we are in one: get past it first
  const first = a >= 0 ? M.houses[a] : H.sort((p, q) => hyp(p.x - x, p.z - z) - hyp(q.x - x, q.z - z))[0];
  if (!first) return null;
  const same = first === M.houses[b],
    L = N[M.houses.indexOf(first)],
    D = new Map(),
    from = new Map(),
    todo = new Set();
  for (const n of L)
    if (open(M, x, z, n.x, n.z, 0.38)) {
      D.set(n, hyp(n.x - x, n.z - z));
      todo.add(n);
    }
  let best = null,
    bd = 1e9;
  while (todo.size) {
    let n = null;
    for (const q of todo) if (!n || D.get(q) < D.get(n)) n = q;
    todo.delete(n);
    const d = D.get(n);
    if (d >= bd) break;
    const far = hyp(X - n.x, Z - n.z),
      out = !same && inside(M, n.x, n.z) < 0;
    if (d + far < bd && (same ? open(M, n.x, n.z, X, Z, 0.38) : out && clearOf(first, n, X, Z))) {
      best = n;
      bd = d + far;
    }
    for (const [q, w] of n.to)
      if (d + w < (D.get(q) ?? 1e9)) {
        D.set(q, d + w);
        from.set(q, n);
        todo.add(q);
      }
  }
  if (!best) return null;
  while (from.has(best) && hyp(best.x - x, best.z - z) > 0) {
    const q = from.get(best);
    if (hyp(q.x - x, q.z - z) < 0.45) break; // already there: on to the next
    best = q;
  }
  return best;
}
// Does the straight line from here miss this one building?
function clearOf(h, n, X, Z) {
  return open({ boxes: h.walls }, n.x, n.z, X, Z, 0.4);
}
