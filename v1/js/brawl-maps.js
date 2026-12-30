// The ground the Flipper Games are played on: outline, buildings, trees, hiding places and where loot lies. No rules, no pictures.
// This file knows how to make a place; the places themselves are described in brawl-lands.js.
// Everything is worked out the same way on every phone, so none of it has to be sent.
import { SPOTS } from './brawl-lands.js';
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
  THICK = 0.13,
  SILL = 0.64, // a window is open from here...
  HEAD = 1.66; // ...up to here. The pictures use the same two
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
  // Flat roofs can be walked on: up a ladder, off the edge, or across a plank to the next one.
  container: {
    flat: 1,
    hu: 3,
    hw: 1.35,
    front: [[], []],
    back: [[], []],
    left: [[0], []],
    right: [[], []],
    in: [],
    hide: [[2.4, 0.7, 'crate']],
    loot: [[0.9, -0.2]],
  },
  hull: {
    flat: 1,
    hu: 8,
    hw: 2.8,
    front: [[-4.6], [-1.6, 1.4, 4.4]],
    back: [[4.4], [-4.4, -1.4, 1.6]],
    left: [[], []],
    right: [[], []],
    in: [[-1, -1.7, 1.1, 1]],
    masts: [
      [-2.2, 5.4],
      [3.4, 4.4],
    ], // where along the deck, how tall
    bow: 1,
    hide: [
      [-7.2, -2, 'barrel'],
      [7.2, 2, 'crate'],
      [0, -2.1, 'bed'],
    ],
    loot: [
      [-3, 0.6],
      [2.6, -0.4],
      [6, 0.4],
    ],
  },
  lab: {
    flat: 1,
    hu: 5,
    hw: 3.6,
    front: [[0], [-3, 3]],
    back: [[-2.6], [0.2]], // clear of the wall inside
    left: [[0], []],
    right: [[0], []],
    in: [[1.5, -2.3, 1.1, 1]],
    hide: [
      [-4.3, -2.9, 'locker'],
      [4.2, 2.8, 'crate'],
      [3.4, -2.6, 'vent', 1],
    ],
    loot: [
      [-2, 1],
      [2.8, 0.6],
      [0, -1.4],
    ],
  },
  tunnel: {
    flat: 1,
    hu: 4.4,
    hw: 1.4,
    front: [[], [-1.8, 1.8]],
    back: [[], [0]],
    left: [[0], []],
    right: [[0], []],
    in: [],
    hide: [],
    loot: [[0.4, 0.3]],
  },
  inn: {
    flat: 1,
    hu: 4.2,
    hw: 3.2,
    front: [[-1.7], [1.7]],
    back: [[1.7], [-1.7]],
    left: [[], [0]],
    right: [[], [0]],
    in: [],
    hide: [
      [-3.6, 2.5, 'locker'],
      [3.5, -2.5, 'hearth', 2],
    ],
    loot: [
      [0.4, 0.6],
      [-2.4, -1.6],
    ],
    chimney: [3.5, -2.5],
  },
  stall: {
    flat: 1,
    hu: 2.5,
    hw: 2,
    front: [[0], []],
    back: [[], [0]],
    left: [[], []],
    right: [[], []],
    in: [],
    hide: [[-1.9, -1.4, 'barrel']],
    loot: [[0.9, 0]],
  },
};
export const RH = 2.32; // how high a flat roof is
export function house(kind, x, z, a) {
  const P = PLANS[kind],
    h = { kind, flat: !!P.flat, x, z, a, co: Math.cos(a), si: Math.sin(a), hu: P.hu, hw: P.hw, walls: [], doors: [], P };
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
  // the low part of a ship's bow, for feet and for finding the way: further out there is room to walk underneath
  h.extra = [];
  if (P.bow)
    for (const [u, half] of [
      [0.5, 2.3],
      [1.2, 1.7],
    ]) {
      const [X, Z] = turn(h, P.hu + u, 0);
      h.extra.push({ x: X, z: Z, a: a + Math.PI / 2, u: P.hu + u, w: 0, t: 1, hu: half, hw: 0.4, open: false });
    }
  h.r = hyp(P.hu, P.hw);
  return h;
}
// ---- from a plan to a place ---------------------------------------------------------------------------
// o: { id, name, out: corners of the outline, houses, drifts, walls, core: solid things in the middle, keep: spots to leave empty
// [x, z, r], kinds: what there is to hide in outdoors, plants: how many trees, ... }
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
const FLOOR = ['hole', 'vent', 'chimney']; // hiding places that nothing bumps into
export function grow(o) {
  const reach = outline(o.out),
    HOUSES = o.houses.map(q => house(...q)),
    DRIFTS = o.drifts,
    WALLS = o.walls || [],
    W = o.w,
    H = o.h,
    // ladders go up the first long enough stretch of plain wall
    rides = [...(o.rides || [])],
    tops = HOUSES.filter(h => h.flat).map(h => ({ x: h.x, z: h.z, a: h.a, hu: h.hu + 0.12, hw: h.hw + 0.12, y: RH, h }));
  for (const h of HOUSES) {
    if (!h.flat) continue;
    const w = h.walls
      .filter(w => !w.open && w.hu > 0.75 && (Math.abs(Math.abs(w.w) - h.hw) < 0.01 || Math.abs(Math.abs(w.u) - h.hu) < 0.01))
      .filter(w => {
        const out = w.t ? [w.u + Math.sign(w.u) * 1.05, w.w] : [w.u, w.w + Math.sign(w.w) * 1.05],
          [X, Z] = turn(h, ...out);
        return hyp(X, Z) < reach(X, Z) - 1.4 && HOUSES.every(q => q === h || insideOf(q, X, Z, 0.7) === false);
      })
      .sort((a, b) => b.hu - a.hu)[0];
    if (!w) continue;
    const n = w.t ? [Math.sign(w.u), 0] : [0, Math.sign(w.w)],
      out = turn(h, w.u + n[0] * 0.95, w.w + n[1] * 0.95).map(r2),
      on = turn(h, w.u - n[0] * 0.8, w.w - n[1] * 0.8).map(r2),
      at = turn(h, w.u + n[0] * 0.3, w.w + n[1] * 0.3).map(r2);
    h.ladder = { at, a: h.a + (w.t ? Math.PI / 2 : 0) + (n[0] + n[1] < 0 ? Math.PI : 0) };
    rides.push({
      k: 'ladder',
      T: 0.85,
      pts: [
        [...out, 0],
        [...at, 0.9],
        [...at, RH + 0.3],
        [...on, RH + 0.05],
      ],
    });
  }
  // planks from roof to roof
  for (const [i, j] of o.planks || []) {
    const a = HOUSES[i],
      b = HOUSES[j],
      l = hyp(b.x - a.x, b.z - a.z);
    tops.push({ x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, a: Math.atan2(-(b.z - a.z), b.x - a.x), hu: l / 2, hw: 0.55, y: RH, plank: 1, i, j });
  }
  const keep = [
    ...(o.keep || []),
    ...(o.holes || []).map(q => [...q, 1.6]),
    ...(o.thin || []).map(q => [q[0], q[1], q[2] + 0.4]),
    ...rides.flatMap(q =>
      q.loop ? q.pts.map(p => [p[0], p[1], 2.3]) : [q.pts[0], q.pts[q.pts.length - 1]].filter(p => p[2] < 0.5).map(p => [p[0], p[1], 1.5]),
    ),
    ...(o.button ? [[...o.button, 1]] : []),
  ];
  const free = (x, z, q = {}) =>
    hyp(x, z) < reach(x, z) - (q.edge ?? 1.6) &&
    hyp(x, z) > (q.mid ?? 17) &&
    HOUSES.every(h => {
      const [u, w] = into(h, x, z);
      return Math.abs(u) > h.hu + (q.home ?? 1.6) || Math.abs(w) > h.hw + (q.home ?? 1.6);
    }) &&
    HOUSES.every(h => h.doors.every(d => hyp(d[0] - x, d[1] - z) > (q.door ?? 1.9))) &&
    DRIFTS.every(([X, Z, r]) => hyp(X - x, Z - z) > r + 0.7) &&
    o.core.every(([X, Z, r]) => hyp(X - x, Z - z) > r + 1.3) &&
    pairs(WALLS).every(([X, Z]) => hyp(X - x, Z - z) > 2.2) &&
    keep.every(([X, Z, r]) => hyp(X - x, Z - z) > r + 0.7);
  // Places to climb into: [x, z, kind, building or -1, height, group]. Those in one group are joined underneath: swim holes, vents,
  // and a chimney with its own hearth. The ones in trees stand on a tree of their own.
  const HIDES = [];
  HOUSES.forEach((h, n) => {
    h.P.hide.forEach(([u, w, k, g]) => HIDES.push([...turn(h, u, w).map(r2), k, n, 0, g === 1 ? 'vents' : g === 2 ? 'c' + n : '']));
    if (h.P.chimney) HIDES.push([...turn(h, ...h.P.chimney).map(r2), 'chimney', -1, RH, 'c' + n]);
  });
  (o.holes || []).forEach(q => HIDES.push([...q, 'hole', -1, 0, 'sea']));
  (o.vents || []).forEach(q => HIDES.push([...q, 'vent', -1, 0, 'vents']));
  const n0 = HIDES.length;
  {
    const r = dice(o.seeds[0]);
    for (let n = 0; n < 4000 && HIDES.length < n0 + o.nHides; n++) {
      const x = r2((r() - 0.5) * (W - 2)),
        z = r2((r() - 0.5) * (H - 2));
      if (!free(x, z, { edge: 2.6, mid: 19 }) || HIDES.some(q => hyp(q[0] - x, q[1] - z) < 8)) continue;
      HIDES.push([x, z, o.kinds[HIDES.length % o.kinds.length], -1, 0, '']);
    }
  }
  // Loot: [x, z, how good, height]. The best of it is in the middle, buildings hold good things, and the rest is lying about.
  const LOOT = [];
  {
    const r = dice(o.seeds[1]),
      clear = (x, z, d) => LOOT.every(q => hyp(q[0] - x, q[1] - z) > d);
    for (const [t, n, a, b] of [
      [2, 5, o.mid || 0, 2.2 + (o.mid || 0)],
      [1, 8, 2.2 + (o.mid || 0), 5.6],
      [0, 12, 4.2, 8.2],
    ])
      for (let k = 0, m = 0; k < 3000 && m < n; k++) {
        const q = a + r() * (b - a),
          c = r() * 6.283,
          x = r2(Math.cos(c) * q),
          z = r2(Math.sin(c) * q);
        if (o.core.some(([X, Z, R]) => hyp(X - x, Z - z) < R + 0.55) || !clear(x, z, 1.25)) continue;
        LOOT.push([x, z, t, 0]);
        m++;
      }
    HOUSES.forEach((h, n) => {
      h.P.loot.forEach(([u, w], i) =>
        LOOT.push([...turn(h, u, w).map(r2), (h.kind === 'lodge' || h.kind === 'hull' || h.kind === 'lab') && !i ? 2 : 1, 0]),
      );
      if (h.flat && n % 2 === 0) LOOT.push([...turn(h, h.hu * 0.3, h.hw * 0.25).map(r2), n % 4 ? 1 : 2, RH]);
    });
    for (let k = 0, m = 0; k < 9000 && m < o.nLoot; k++) {
      const x = r2((r() - 0.5) * W),
        z = r2((r() - 0.5) * H);
      if (!free(x, z, { edge: 2.2, mid: 13, home: 0.9 }) || !clear(x, z, 5.4) || HIDES.some(q => hyp(q[0] - x, q[1] - z) < 1.7)) continue;
      LOOT.push([x, z, m % 4 === 3 ? 1 : 0, 0]);
      m++;
    }
  }
  // And one snow pouch behind every pedestal, so that turning your back on the pile is worth something too.
  for (let i = 0; i < 12; i++) LOOT.push([...PED(i).map(v => r2((v * (PEDR + 3.4)) / PEDR)), 3, 0]);
  // The forest grows in clumps, with open snow between them.
  const TREES = HIDES.filter(q => q[2] === 'tree').map(([x, z]) => [x, z, 0.42, 1.3]);
  {
    const r = dice(o.seeds[2]);
    for (let n = 0; n < 16000 && TREES.length < o.plants; n++) {
      const x = r2((r() - 0.5) * W),
        z = r2((r() - 0.5) * H),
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
  return {
    id: o.id,
    name: o.name,
    line: o.line,
    boards: true,
    only: 'games',
    size: [W + 4, H + 4], // how much of the world the little map shows
    wide: o.wide,
    reach,
    core: o.core,
    wreck: o.wreck,
    houses: HOUSES,
    trees: TREES,
    hides: HIDES,
    loot: LOOT,
    ped: PED,
    rides,
    tops,
    thin: o.thin || [],
    button: o.button || null,
    solid: [...o.core, ...TREES, ...HIDES.filter(q => q[2] !== 'tree' && !FLOOR.includes(q[2])).map(([x, z]) => [x, z, 0.46, 1, 1.75])] /* the last: how high it is, if things can go over it */,
    boxes: HOUSES.flatMap(h => [...h.walls, ...h.extra]),
    drifts: DRIFTS,
    walls: WALLS,
    banks: [],
    nodig: (x, z) => hyp(x, z) < 6 || (o.hard || []).some(([X, Z, r]) => hyp(x - X, z - Z) < r),
  };
}
function insideOf(h, x, z, pad = 0) {
  const [u, w] = into(h, x, z);
  return Math.abs(u) < h.hu + pad && Math.abs(w) < h.hw + pad;
}
// ---- the four places -----------------------------------------------------------------------------------
const grown = new Map();
export const LANDS = Object.keys(SPOTS);
export const landOf = id => {
  const k = SPOTS[id] ? id : 'valley';
  if (!grown.has(k)) grown.set(k, grow(SPOTS[k]));
  return grown.get(k);
};
// The one being played on. Everything that needs the ground reads it from here, and step() makes sure it is the right one.
export let LAND = landOf('valley');
export const useLand = id => (LAND.id === id ? LAND : (LAND = landOf(id)));
// What is underfoot at a height: a roof or a plank if you are up there, or the ground.
export function floorAt(M, x, z, y) {
  if (y < 1.6) return 0;
  for (const t of M.tops) {
    if (y < t.y - 0.4 || Math.abs(x - t.x) > t.hu + t.hw || Math.abs(z - t.z) > t.hu + t.hw) continue;
    const co = Math.cos(t.a),
      si = Math.sin(t.a),
      X = x - t.x,
      Z = z - t.z;
    if (Math.abs(X * co - Z * si) < t.hu && Math.abs(X * si + Z * co) < t.hw) return t.y;
  }
  return 0;
}
// Along a path of [x, z, height]: where you are when a part u (0 to 1) of it is behind you.
export function along(pts, u) {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + hyp(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
  const d = Math.max(0, Math.min(1, u)) * L[L.length - 1];
  let i = 1;
  while (i < pts.length - 1 && L[i] < d) i++;
  const f = (d - L[i - 1]) / (L[i] - L[i - 1] || 1),
    a = pts[i - 1],
    b = pts[i];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, Math.atan2(b[0] - a[0], b[1] - a[1])];
}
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
    if (h.P.bow) for (const b of [-1, 1]) L.push(turn(h, h.hu + 2.5, b * 1.5)); // round the bow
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
  return open({ boxes: [...h.walls, ...h.extra] }, n.x, n.z, X, Z, 0.4);
}
// ---- the vote for a map -----------------------------------------------------------------------------------
// tally: { choice: votes }. The most votes win; a tie, or a win for the surprise, is settled by lot.
export function decide(votes, rnd = Math.random) {
  const n = {};
  for (const v of votes) if (v === 'random' || LANDS.includes(v)) n[v] = (n[v] || 0) + 1;
  const top = Math.max(0, ...Object.values(n)),
    L = Object.keys(n).filter(k => n[k] === top);
  const k = L.length ? L[(rnd() * L.length) | 0] : 'random';
  return k === 'random' ? LANDS[(rnd() * LANDS.length) | 0] : k;
}
