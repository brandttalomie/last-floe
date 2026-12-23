// Penguin Party's mini games: the rules only. No pictures and no network here, so the tests can play them.
// Everything that comes at the players (waves, beats, falling fish) is worked out from one number, so every phone sees the same.
export const [HERRING, WHALE, STATUE, BOUNCE, FISH, EGG, TUG, COPY] = [0, 1, 2, 3, 4, 5, 6, 7];
const ROAM = 'Drag anywhere to run. Tap to belly bump.';
export const MINIS = [
  { name: 'Hot Herring', rule: 'Touch somebody to pass the ticking fish before it blows.', how: ROAM, T: 75, R: 4.9, map: 0 },
  { name: 'Whale Attack', rule: 'Get off the red ice before a whale bursts through it. The edge breaks away too.', how: ROAM, T: 46, R: 5, map: 0 },
  {
    name: 'Statue!',
    rule: 'Sneak past the night guard. Don’t move while he’s looking.',
    how: 'Hold to sneak, let go to freeze. Pose outside the flashlight for bonus points.',
    T: 60,
    R: 9,
    map: 0,
  },
  {
    name: 'Belly Bounce',
    rule: 'Bounce on the beat or lose your balance.',
    how: 'Tap when the ring closes on your penguin. A perfect gold ring shakes everyone else.',
    T: 45,
    R: 4.4,
    map: 0,
  },
  { name: 'Fish Frenzy', rule: 'Catch the most fish. Mind the anvils and the seagull.', how: ROAM, T: 32, R: 4.9, map: 0 },
  {
    name: 'Egg Panic',
    rule: 'Keep your egg on your feet the longest.',
    how: 'Tilt your phone, or hold a side of the screen, to keep it in the middle.',
    T: 60,
    R: 5.4,
    map: 0,
  },
  {
    name: 'Tug of Woe',
    rule: 'Pull the other team into the shark.',
    how: 'Tap as fast as you can. On HEAVE!, pull together for double strength.',
    T: 32,
    R: 6.4,
    map: 0,
  },
  {
    name: 'Copycat',
    rule: 'Watch the big penguin, then copy every move in order.',
    how: 'Tap the buttons when it says GO. Some rounds go backwards.',
    T: 90,
    R: 5,
    map: 0,
  },
];
export const ALL = (1 << MINIS.length) - 1,
  INTRO = 6.2,
  POINTS = [10, 8, 6, 5, 4, 3];
export const rng = s => {
  s = s | 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// ---- Hot Herring: how long each fuse is ---------------------------------------------
export const PACK = 5; // this many players or more: two fish at once
export const pats = (seed, R) => {
  const r = rng(seed + 9),
    L = [];
  for (let i = 0; i < 3; i++) {
    const a = ((i + r() * 0.6) / 3) * 6.283 + (seed % 6),
      d = R * (0.42 + r() * 0.26);
    L.push([Math.cos(a) * d, Math.sin(a) * d, 0.85 + r() * 0.3]);
  }
  return L;
}; // butter: x, z, size
export const fuse = (seed, i) => Math.max(4.5, 9 - i * 0.9) + rng(seed + i * 77)() * 3;
// ---- Whale Attack: t is when it comes up, w how long the warning lasts. big: everywhere except the safe circle -------
// After every big one the rim breaks off: the ice is w.R across until w.brk, then w.next.
export function waves(seed, R0) {
  let R = R0;
  const r = rng(seed),
    W = [];
  let t = 3.4;
  for (let i = 0; t < 44; i++) {
    const u = clamp(t / 36),
      big = i % 4 === 3,
      w = (big ? 2.7 : 2.05) - u * (big ? 0.8 : 0.95),
      spot = k => {
        const a = r() * 6.283,
          d = Math.sqrt(r()) * (R - k * 0.55);
        return [Math.cos(a) * d, Math.sin(a) * d, k];
      };
    if (big) {
      const next = R * 0.885;
      W.push({ t, w, R, big, safe: spot(2.1 - u * 0.95), at: -1.571 + (r() - 0.5) * 0.9, brk: t + 2.1, next });
      R = next;
    } else {
      const D = [];
      for (let n = 0, tries = 0; n < 2 + Math.round(u * (R < R0 * 0.8 ? 1.4 : 2.6)) && tries < 40; tries++) {
        const q = spot(1.55 + r() * 0.75);
        if (D.some(d => Math.hypot(d[0] - q[0], d[1] - q[1]) < (d[2] + q[2]) * 0.72)) continue;
        D.push(q);
        n++;
      }
      W.push({ t, w, R, D });
    }
    t += (big ? 4.4 : 2.8) - u * 1.15;
  }
  return W;
}
export const hit = (w, x, z) =>
  w.big ? Math.hypot(x - w.safe[0], z - w.safe[1]) > w.safe[2] + 0.12 : w.D.some(d => Math.hypot(x - d[0], z - d[1]) < d[2] + 0.05);
// ---- Statue!: he starts turning at a, looks from b to c. Now and then he only pretends (b is 0) ---------------------
export const START = 6.4,
  GOAL = -4.6,
  SNEAK = 1.55;
export function looks(seed) {
  const r = rng(seed),
    L = [];
  let t = 2.2 + r() * 1.4;
  while (t < 62) {
    const a = t,
      fake = L.length > 1 && r() < 0.2;
    if (fake) {
      L.push({ a, b: 0, c: a + 0.75 });
      t = a + 0.75 + 0.5 + r() * 1.2;
    } else {
      const b = a + 0.62 - Math.min(0.2, t * 0.006),
        c = b + 1 + r() * 1.1;
      L.push({ a, b, c });
      t = c + 1.1 + r() * 2.3;
    }
  }
  return L;
}
// The torch: where its beam lands on the floor, and whether somebody is standing in it. Posing in the light gets you caught.
export const TORCH = [-1.55, -5.4],
  beam = s => {
    const a = Math.sin(s * 2.6) * 0.5;
    return [Math.sin(a) * 7.4, -6.2 + Math.cos(a) * 7.6];
  };
export function inBeam(x, z, s) {
  const [bx, bz] = beam(s),
    dx = bx - TORCH[0],
    dz = bz - TORCH[1],
    l = Math.hypot(dx, dz),
    px = x - TORCH[0],
    pz = z - TORCH[1],
    f = (px * dx + pz * dz) / l;
  return f > -0.3 && Math.abs(px * dz - pz * dx) / l < 0.45 + 0.17 * Math.max(0, f);
}
export const lookAt = (L, t) => {
  for (const q of L) if (t >= q.a && t < q.c + 0.3) return q;
  return null;
};
// ---- Belly Bounce: when to tap ------------------------------------------------------
export function beats(seed) {
  const r = rng(seed),
    B = [];
  let t = 2;
  while (t < 46) {
    B.push(t);
    const u = clamp(t / 38),
      step = 1.02 - u * 0.52,
      x = r();
    t += B.length > 6 && x < 0.13 ? step * 0.5 : B.length > 4 && x > 0.9 ? step * 1.5 : step;
  }
  return B;
}
export const golden = i => i % 7 === 6; // a perfect tap on one of these shakes everybody else
export const NEAR = 0.19,
  GOOD = 0.085;
export function judge(B, done, t) {
  let best = -1,
    d = 9;
  for (let i = 0; i < B.length; i++) {
    const e = Math.abs(B[i] - t);
    if (e < d) {
      d = e;
      best = i;
    }
    if (B[i] > t + 1) break;
  }
  return best < 0 || d > NEAR || done.has(best) ? [-1, 0] : [best, d < GOOD ? 2 : 1];
}
// ---- Fish Frenzy: t is when it lands ------------------------------------------------
export const [HERR, GOLD, ANVIL, BOOT, NET] = [0, 1, 2, 3, 4],
  WORTH = [1, 3, -3, -1, 0],
  nasty = k => k === ANVIL || k === BOOT,
  NETS = 5.5,
  DROP = 1.55;
export function rain(seed, R, n) {
  const r = rng(seed),
    L = [];
  let t = 1.7;
  while (t < 31.5) {
    const a = r() * 6.283,
      d = Math.sqrt(r()) * (R - 0.7),
      x = r(),
      u = t / 32;
    L.push({
      t,
      x: Math.cos(a) * d,
      z: Math.sin(a) * d,
      k: x < 0.07 ? GOLD : x < 0.19 + u * 0.1 ? ANVIL : x < 0.3 + u * 0.1 ? BOOT : HERR,
      r: r() * 6.283,
    });
    t += (1.2 - u * 0.45) / (1.1 + n * 0.33);
  }
  for (const q of [6.5 + r() * 3, 18 + r() * 4]) {
    const a = r() * 6.283,
      d = r() * (R - 1.6);
    L.push({ t: q, x: Math.cos(a) * d, z: Math.sin(a) * d, k: NET, r: 0 });
  }
  return L.sort((a, b) => a.t - b.t);
}
export const gulls = seed => {
    const r = rng(seed + 4);
    return [8.5 + r() * 2, 17 + r() * 2, 25 + r() * 2];
  },
  GULL = 2.5,
  LOCK = 0.3; // it goes for whoever is winning
// ---- Egg Panic: a is how far the egg has rolled (1 drops it), u the way it is being tipped ----------
export function gusts(seed) {
  const r = rng(seed + 31),
    L = [];
  let t = 6 + r() * 2;
  while (t < 60) {
    L.push({ t, d: r() < 0.5 ? -1 : 1, k: 2.3 + t * 0.018 });
    t += 5.5 + r() * 3;
  }
  return L;
} // a proper blast of wind now and then, with a second's warning
export function roll(e, seed, u, t, dt, wind = 0) {
  const q = seed % 1000,
    gust = (Math.sin(t * 1.3 + q) + 0.7 * Math.sin(t * 2.17 + q * 2.1) + 0.45 * Math.sin(t * 3.9 + q * 0.7)) * (0.55 + t * 0.034),
    g = 1.5 + t * 0.085;
  e.w += (g * e.a + gust + wind + clamp(u, -1, 1) * 5.6 - e.w * 0.9) * dt;
  e.a += e.w * dt;
  return Math.abs(e.a) >= 1;
}
// ---- Tug of Woe: how far one tap moves the rope for a team this size (1 wins) ----------------
export function heaves(seed) {
  const r = rng(seed + 12),
    L = [];
  let t = 4.5 + r() * 1.5;
  while (t < 30) {
    L.push(t);
    t += 5 + r() * 2;
  }
  return L;
} // for a moment, taps count for more the more of the team is pulling
export const HEAVE = 1.6,
  heave = (pulling, n) => 1 + 1.3 * Math.min(1, pulling / Math.max(1, n));
export const tug = (n, t) => (0.085 / Math.max(1, n)) * (t > 14 ? 1.8 : 1),
  side = o => o % 2;
// ---- Copycat: from a the big penguin shows the moves, one every step; from go to end everyone copies --------------
export function dances(seed) {
  const r = rng(seed),
    L = [];
  let t = 0.8;
  for (let i = 0; i < 8; i++) {
    const back = i % 3 === 2,
      n = 3 + i - (back ? 2 : 0),
      step = Math.max(0.42, 0.74 - i * 0.05),
      M = [];
    for (let k = 0; k < n; k++) {
      let m = (r() * 4) | 0;
      if (k > 1 && M[k - 1] === m && M[k - 2] === m) m = (m + 1) % 4;
      M.push(m);
    }
    const go = t + n * step + 0.35,
      end = go + 1.5 + n * 0.62;
    L.push({ a: t, step, M, E: back ? [...M].reverse() : M, back, go, end });
    t = end + 1.1;
  }
  return L;
}

// ---- who came where ----------------------------------------------------------------
// Each row: { o, out, score }. out is when they were knocked out (or, in Statue!, when they got there); 0 means never.
const same = (a, b) => Math.abs(a - b) < 0.07;
export function rank(kind, rows, won = -1) {
  const key =
    kind === STATUE
      ? r => (r.out ? 1e4 - r.out : r.score / 1e3)
      : kind === FISH
        ? r => r.score
        : kind === TUG
          ? r => (won < 0 ? 0 : side(r.o) === won ? 1 : 0)
          : r => r.out || 1e4;
  const L = rows.map(r => ({ ...r, key: key(r) })).sort((a, b) => b.key - a.key || a.o - b.o);
  L.forEach((r, i) => {
    r.at = i && same(L[i - 1].key, r.key) ? L[i - 1].at : i;
    r.pts = POINTS[r.at] + (r.bonus || 0);
  });
  return L;
}
// Has it been decided? Gives the moment to stop, or 0 to carry on.
export function done(kind, rows, t, won = -1) {
  const T = MINIS[kind].T;
  if (kind === FISH) return T + 0.9;
  if (kind === TUG) return won >= 0 ? -1 : T;
  if (kind === STATUE) {
    const f = rows.filter(r => r.out).map(r => r.out);
    return f.length === rows.length ? Math.max(...f) + 1.6 : f.length ? Math.min(T, Math.min(...f) + 7) : T;
  }
  const alive = rows.filter(r => !r.out),
    last = Math.max(0, ...rows.map(r => r.out));
  return alive.length <= (rows.length > 1 ? 1 : 0) ? last + 2.4 : T;
}
// A shuffled bag of the games switched on: none repeats until all have been played.
export function deal(mask, n, r = Math.random) {
  const on = MINIS.map((_, i) => i).filter(i => (mask >> i) & 1),
    pool = on.length ? on : MINIS.map((_, i) => i),
    L = [];
  while (L.length < n) {
    const b = [...pool].sort(() => r() - 0.5);
    if (L.length && b.length > 1 && b[0] === L.at(-1)) b.push(b.shift());
    L.push(...b);
  }
  return L.slice(0, n);
}
