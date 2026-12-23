// Penguin Party's mini games: the rules only. No pictures and no network here, so the tests can play them.
// Everything that comes at the players (waves, beats, falling fish) is worked out from one number, so every phone sees the same.
export const [HERRING, WHALE, STATUE, BOUNCE, FISH, EGG, TUG, COPY, ZAM, HOCKEY, BEAR, PAINT] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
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
  {
    name: 'Zamboni!',
    rule: 'One penguin drives the ice machine. Everybody else, don’t get flattened.',
    how: 'Drag to steer or run. Tap to belly bump, or for turbo if you’re driving.',
    T: 36,
    R: 7,
    map: 0,
  },
  {
    name: 'Fish Hockey',
    rule: 'Two teams. Knock the frozen fish into the other net. First to 3.',
    how: 'Drag to skate. Tap to belly bump the fish hard.',
    T: 60,
    R: 7,
    map: 0,
  },
  {
    name: 'Don’t Wake the Bear',
    rule: 'Grab as many fish as you dare. If he wakes while you’re grabbing, you lose them.',
    how: 'Hold to grab. Let go to sneak away and keep them.',
    T: 80,
    R: 6,
    map: 0,
  },
  {
    name: 'Paint Panic',
    rule: 'Cover the most floor in your color.',
    how: 'Drag to run. Tap to belly bump. Paint cans make a huge splash.',
    T: 36,
    R: 5.2,
    map: 0,
  },
];
// Games a phone that saved "shuffle everything" before there were this many should still count as everything.
export const OLD_ALL = [255];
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

// ---- the rink, for Zamboni! and Fish Hockey: a rounded box. Gives how far outside a point is, and which way is out ----
export const RW = 4.5,
  RD = 6.4,
  RC = 2.2,
  MOUTH = 1.3; // half the width of a goal
export function rink(x, z) {
  const qx = Math.abs(x) - (RW - RC),
    qz = Math.abs(z) - (RD - RC),
    sx = x < 0 ? -1 : 1,
    sz = z < 0 ? -1 : 1;
  if (qx > 0 && qz > 0) {
    const l = Math.hypot(qx, qz) || 1;
    return [l - RC, (qx / l) * sx, (qz / l) * sz];
  }
  return qx > qz ? [qx - RC, sx, 0] : [qz - RC, 0, sz];
}
export const captain = (seed, n) => (rng(seed + 5)() * n) | 0; // who drives
export const zamTop = t => 3.1 + Math.min(1.9, t * 0.06);
export const GOALS = 3,
  SUDDEN = 16; // level at the end: this many more seconds, next goal wins
// Moves the frozen fish on. Gives 0, or 1 or 2: into the net that side 0 or side 1 is guarding.
export function slidePuck(k, dt) {
  const f = Math.exp(-dt * 0.42);
  k.vx *= f;
  k.vz *= f;
  const v = Math.hypot(k.vx, k.vz);
  if (v > 13) {
    k.vx *= 13 / v;
    k.vz *= 13 / v;
  }
  k.x += k.vx * dt;
  k.z += k.vz * dt;
  if (Math.abs(k.z) > RD - 0.5 && Math.abs(k.x) < MOUTH - 0.12) return Math.abs(k.z) > RD + 0.3 ? (k.z > 0 ? 1 : 2) : 0;
  const [d, nx, nz] = rink(k.x, k.z),
    over = d + 0.4;
  if (over > 0) {
    k.x -= nx * over;
    k.z -= nz * over;
    const n = k.vx * nx + k.vz * nz;
    if (n > 0) {
      k.vx -= nx * n * 1.78;
      k.vz -= nz * n * 1.78;
    }
  }
  return 0;
}
// ---- Don't Wake the Bear: each round starts at a, he may stir at each of stirs, and he wakes at wake -----------------
export const DOZE = 0.7,
  ROAR = 2.9;
export function naps(seed) {
  const r = rng(seed + 3),
    L = [];
  let a = 0.6;
  for (let i = 0; i < 5; i++) {
    const w = 2 + r() ** 1.25 * 7.2,
      stirs = [];
    let s = 1.1 + r() * 2;
    while (s < w - 1.2) {
      stirs.push(a + DOZE + s);
      s += 1.6 + r() * 2.4;
    }
    if (r() < 0.6) stirs.push(a + DOZE + w - 0.75); // more often than not, he stirs just before he wakes
    const wake = a + DOZE + w;
    L.push({ a, open: a + DOZE, wake, stirs, end: wake + ROAR });
    a = wake + ROAR;
  }
  return L;
}
export const loot = h => (h < 0.35 ? 0 : Math.floor((h - 0.35) / 0.5 + 0.07 * h * h) + 1); // fish in the flippers after h seconds of grabbing
// ---- Paint Panic: the floor as a grid. who holds 0 for bare, or a player's number plus one ----------------------------
export const PN = 144;
export function dab(who, R, x, z, rad, id, seen) {
  const c = (PN / 2) * (1 + 0),
    k = PN / (2 * R),
    X = x * k + c,
    Z = z * k + c,
    q = rad * k,
    lim = ((R - 0.12) * k) ** 2;
  let n = 0;
  for (let j = Math.max(0, Math.ceil(Z - q)); j <= Math.min(PN - 1, Z + q); j++)
    for (let i = Math.max(0, Math.ceil(X - q)); i <= Math.min(PN - 1, X + q); i++) {
      if ((i - X) ** 2 + (j - Z) ** 2 > q * q || (i - c + 0.5) ** 2 + (j - c + 0.5) ** 2 > lim) continue;
      const w = j * PN + i;
      if (who[w] === id) continue;
      who[w] = id;
      n++;
      seen?.(w);
    }
  return n;
}
export function shares(who, n, R) {
  const c = new Array(n).fill(0),
    all = Math.PI * ((R - 0.12) * (PN / (2 * R))) ** 2;
  for (const w of who) if (w) c[w - 1]++;
  return c.map(x => Math.round((x / all) * 1000));
}
export function cans(seed, R) {
  const r = rng(seed + 8);
  return [5, 11.5, 18, 24, 29.5].map(t => {
    const a = r() * 6.283,
      d = Math.sqrt(r()) * (R - 1.2);
    return { t: t + r() * 1.5, x: Math.cos(a) * d, z: Math.sin(a) * d };
  });
}

// ---- who came where ----------------------------------------------------------------
// Each row: { o, out, score }. out is when they were knocked out (or, in Statue!, when they got there); 0 means never.
const same = (a, b) => Math.abs(a - b) < 0.07;
export const tallied = k => k === FISH || k === BEAR || k === PAINT, // games won on a count
  teams = k => k === TUG || k === HOCKEY;
// One against everybody. The driver is paid by the share flattened; the runners for lasting. cap says who drove.
function rankZam(rows) {
  const run = rows.filter(r => !r.cap),
    out = run.filter(r => r.out).length;
  const L = rows.map(r => {
    const later = run.filter(q => q.out && r.out && q.out < r.out - 0.05).length;
    return { ...r, pts: r.cap ? (out === run.length ? 10 : 2 + Math.round((6 * out) / run.length)) : r.out ? Math.min(6, 3 + later) : 9 };
  });
  L.sort((a, b) => b.pts - a.pts || a.o - b.o);
  L.forEach((r, i) => (r.at = i && L[i - 1].pts === r.pts ? L[i - 1].at : i));
  return L;
}
export function rank(kind, rows, won = -1) {
  if (kind === ZAM) return rankZam(rows);
  const key =
    kind === STATUE
      ? r => (r.out ? 1e4 - r.out : r.score / 1e3)
      : tallied(kind)
        ? r => r.score
        : teams(kind)
          ? r => (won < 0 || won > 1 ? 0 : side(r.o) === won ? 1 : 0)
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
  if (kind === FISH || kind === PAINT) return T + 0.9;
  if (kind === BEAR) return T; // the caller stops after the last round
  if (teams(kind)) return won >= 0 ? -1 : T;
  if (kind === ZAM) {
    const run = rows.filter(r => !r.cap);
    return run.every(r => r.out) ? Math.max(0, ...run.map(r => r.out)) + 2.6 : T + 1.4;
  }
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
