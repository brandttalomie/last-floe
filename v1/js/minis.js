// Penguin Party's mini games: the rules only. No pictures and no network here, so the tests can play them.
// Everything that comes at the players (waves, beats, falling fish) is worked out from one number, so every phone sees the same.
export const [HERRING, WHALE, STATUE, BOUNCE, FISH, EGG, TUG, COPY, ZAM, HOCKEY, BEAR, PAINT, CANNON, CART, DUEL, TUBS, EEL, TANKS, SHOP, FISHING] = [...Array(20).keys()];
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
  {
    name: 'Cannon Captain',
    rule: 'One pirate has a cannon. Everybody else is on a raft that’s falling to bits.',
    how: 'Drag to run or to aim. Tap to belly bump, or to fire if it’s your cannon.',
    T: 34,
    R: 5,
    map: 0,
  },
  {
    name: 'Minecart Mayhem',
    rule: 'Race down the lava mine. First to the end wins.',
    how: 'Swipe the way the arrow points: up to jump, down to duck, sideways to lean. Hold to stay leaning.',
    T: 55,
    R: 5,
    map: 0,
  },
  {
    name: 'High Noon',
    rule: 'When the sign turns green, slap! The slowest penguin loses a heart. So does anyone who slaps on red.',
    how: 'Red sign: wait. Green sign: tap as fast as you can. Last one standing wins.',
    T: 90,
    R: 5,
    map: 0,
  },
  {
    name: 'Bumper Tubs',
    rule: 'Ram everyone off the dock. It gets smaller and smaller.',
    how: 'Drag to drive your bathtub. Tap to ram.',
    T: 56,
    R: 5,
    map: 0,
  },
  {
    name: 'Eel Rope',
    rule: 'Jump the electric eel. Two shocks and you’re out.',
    how: 'Tap to jump just before it sweeps under your feet. It changes speed.',
    T: 46,
    R: 5,
    map: 0,
  },
  {
    name: 'Tank Attack',
    rule: 'Blow up the other tanks. Shells bounce once, yours can hit you, and the ice is slippery.',
    how: 'Drag to drive. Tap anywhere to shoot at that spot, even while you’re driving.',
    T: 60,
    R: 7,
    map: 0,
  },
  { name: 'Pop Shop', rule: 'Shoot the most targets before anyone else does. Never shoot the granny.', how: 'Tap a target to shoot it. Gold ducks are worth five.', T: 40, R: 5, map: 0 },
  {
    name: 'Gone Fishing',
    rule: 'Land the biggest catch. Leave the old boots alone.',
    how: 'Drag your float in front of a fish. When it gets pulled under, tap!',
    T: 50,
    R: 5,
    map: 0,
  },
];
// Games a phone that saved "shuffle everything" before there were this many should still count as everything.
export const OLD_ALL = [255, 4095, 131071];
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

// ---- Cannon Captain: a raft of planks, six by six -------------------------------------------------------------------
export const RAFT = 6,
  FLY = 0.95; // how long a cannonball is in the air
export const cellOf = (x, z) => {
  const i = Math.floor(x + RAFT / 2),
    j = Math.floor(z + RAFT / 2);
  return i < 0 || j < 0 || i >= RAFT || j >= RAFT ? -1 : j * RAFT + i;
};
export const cellAt = c => [(c % RAFT) - RAFT / 2 + 0.5, ((c / RAFT) | 0) - RAFT / 2 + 0.5];
export const reload = t => Math.max(0.85, 1.4 - t * 0.016);
// What a ball at x, z does: breaks the plank it lands on, and cracks one next to it. A cracked plank that is hit again goes too.
export function smash(raft, x, z) {
  const c = cellOf(x, z),
    gone = [];
  if (c < 0) return gone;
  if (raft[c] < 2) {
    raft[c] = 2;
    gone.push(c);
  }
  const [cx, cz] = cellAt(c),
    dx = x - cx,
    dz = z - cz,
    n = Math.abs(dx) > Math.abs(dz) ? cellOf(cx + Math.sign(dx), cz) : cellOf(cx, cz + Math.sign(dz));
  if (n >= 0 && n !== c && raft[n] < 2 && ++raft[n] === 2) gone.push(n);
  return gone;
}

// ---- Minecart Mayhem: the same track for everybody -----------------------------------------------------------------
export const TRACK = 300,
  [GAP, BEAM, HOOKL, HOOKR] = [0, 1, 2, 3], // jump it, duck it, lean right (it hangs on the left), lean left
  NEED = [1, 2, 4, 3]; // the move each one asks for: 1 jump, 2 duck, 3 lean left, 4 lean right
export function track(seed) {
  const r = rng(seed + 12),
    L = [];
  let s = 24,
    was = -1;
  while (s < TRACK - 12) {
    let k = (r() * 4) | 0;
    if (k === was) k = (k + 1 + ((r() * 3) | 0)) % 4;
    L.push({ s, k });
    was = k;
    s += Math.max(8.5, 13.5 - s * 0.018) + r() * 3.5;
  }
  return L;
}
// Gold fish on the way: s metres along, and the move that catches it (0: just stay upright).
export const snacks = (seed, L) => {
  const r = rng(seed + 13);
  return L.slice(0, -1)
    .map((q, i) => ({ s: (q.s + L[i + 1].s) / 2, m: [0, 1, 3, 4][(r() * 4) | 0], on: L[i + 1].s - q.s > 10.4 && r() < 0.62 }))
    .filter(q => q.on);
};
export const cartTop = d => 9.2 + Math.min(4.2, d * 0.016);
// Was the right move being made as the cart went through? act is the move, age how long ago it began, held if it still is.
export const cleared = (k, act, age, held) => act === NEED[k] && (k === GAP ? age > 0.03 && age < 0.58 : held || age < 0.62);

// ---- High Noon: red sign, wait; green sign, slap. The slowest loses a heart ---------------------------------------
export const DRAW = 1.3, // how long there is to answer
  SHOW = 2.5; // and how long everybody looks at the result
export const hearts = n => (n <= 2 ? 3 : n <= 4 ? 2 : 1);
export function noons(seed) {
  const r = rng(seed + 14),
    L = [];
  let a = 0.5;
  for (let i = 0; i < 12; i++) {
    const wait = 1.6 + r() * 3.2,
      tricks = []; // something noisy happens, but the sign stays red
    if (i && wait > 2.6 && r() < 0.75) tricks.push([a + 1 + r() * (wait - 2.2), (r() * 3) | 0]);
    const bell = a + wait;
    L.push({ a, bell, tricks, end: bell + DRAW + SHOW });
    a = bell + DRAW + SHOW;
  }
  return L;
}
// shots: { o: milliseconds after the bell }, minus for too early. who: the players still in. Gives who loses a heart.
export function slaps(shots, who) {
  const early = who.filter(o => shots[o] < 0),
    ok = who.filter(o => shots[o] >= 0).sort((a, b) => shots[a] - shots[b] || a - b),
    none = who.filter(o => shots[o] === undefined);
  return {
    best: ok[0] ?? -1,
    hit: early.length ? early : none.length ? none : ok.length > 1 ? [ok.at(-1)] : [],
    early: early.length > 0,
  };
}

// ---- Tank Attack ---------------------------------------------------------------------------------------------------
// # a present, o a stack of gingerbread that a shell knocks down, . floor. Nine wide, thirteen deep, the same from both ends.
// Cover near every start, two ways round everything, and something worth fighting over in the middle.
export const YARDS = [
  // the frozen pond: open ice in the middle, cover all round it
  ['.........', '.........', '.#.ooo.#.', '.#.....#.', '...#.#...', 'o.......o', '##.....##', 'o.......o', '...#.#...', '.#.....#.', '.#.ooo.#.', '.........', '.........'],
  // the pile: a stack of presents to circle, a rink at each end
  ['.........', '...o.o...', '.##...##.', '.#.....#.', '....#....', '.o.....o.', '.o.###.o.', '.o.....o.', '....#....', '.#.....#.', '.##...##.', '...o.o...', '.........'],
  // the lanes: down the middle, or round the outside over the ice
  ['.........', '.........', '##.o#o.##', '....o....', '..#...#..', '.##.o.##.', '....o....', '.##.o.##.', '..#...#..', '....o....', '##.o#o.##', '.........', '.........'],
];
// Ice for each map: x, z, radius. Tanks slide on it.
export const RINKS = [
  [[0, 0, 1.95]],
  [
    [0, -3.6, 1.15],
    [0, 3.6, 1.15],
  ],
  [
    [-3.4, 0, 0.95],
    [3.4, 0, 0.95],
  ],
];
const pickYard = seed => (rng(seed + 17)() * YARDS.length) | 0;
export const rinks = seed => RINKS[pickYard(seed)];
export const icy = (L, x, z) => L.some(([a, b, r]) => Math.hypot(x - a, z - b) < r);
export const TW = 9,
  TD = 13,
  SHELL = 6.4, // metres a second
  BOUNCES = 1,
  FULL = 3; // shells a tank may have in the air
export const yard = seed => YARDS[pickYard(seed)].map(r => [...r]);
export const wallAt = (Y, x, z) => {
  const i = Math.floor(x + TW / 2),
    j = Math.floor(z + TD / 2);
  return i < 0 || j < 0 || i >= TW || j >= TD ? '#' : Y[j][i];
};
export const SPOTS = [
  [-3.5, 5.5],
  [3.5, -5.5],
  [3.5, 5.5],
  [-3.5, -5.5],
  [0, 5.5],
  [0, -5.5],
];
// Keeps a tank out of the walls. Gives true when it touched one.
export function park(Y, r, rad = 0.42) {
  let hit = false;
  for (let k = 0; k < 2; k++)
    for (let j = -1; j < 2; j++)
      for (let i = -1; i < 2; i++) {
        const cx = Math.floor(r.x + TW / 2) + i,
          cz = Math.floor(r.z + TD / 2) + j;
        if (cx >= 0 && cz >= 0 && cx < TW && cz < TD && Y[cz][cx] === '.') continue;
        const x0 = cx - TW / 2,
          z0 = cz - TD / 2,
          nx = clamp(r.x, x0, x0 + 1),
          nz = clamp(r.z, z0, z0 + 1),
          dx = r.x - nx,
          dz = r.z - nz,
          d = Math.hypot(dx, dz);
        if (d >= rad || d < 1e-6) continue;
        r.x = nx + (dx / d) * rad;
        r.z = nz + (dz / d) * rad;
        hit = true;
      }
  r.x = clamp(r.x, -TW / 2 + rad, TW / 2 - rad);
  r.z = clamp(r.z, -TD / 2 + rad, TD / 2 - rad);
  return hit;
}
// Moves a shell on. Gives '' while it flies, 'tick' as it glances off, 'end' when it is spent. bricks: the cell it broke, if any.
export function fly(Y, q, dt) {
  let left = dt,
    out = '';
  q.brick = null;
  while (left > 1e-6) {
    const h = Math.min(left, 0.012);
    left -= h;
    const x = q.x + q.vx * h,
      z = q.z + q.vz * h,
      a = wallAt(Y, x, q.z),
      b = wallAt(Y, q.x, z),
      c = wallAt(Y, x, z);
    if (a === '.' && b === '.' && c === '.') {
      q.x = x;
      q.z = z;
      continue;
    }
    if (c === 'o' || a === 'o' || b === 'o') {
      const [bx, bz] = c === 'o' ? [x, z] : a === 'o' ? [x, q.z] : [q.x, z];
      q.brick = [Math.floor(bx + TW / 2), Math.floor(bz + TD / 2)];
      return 'end';
    }
    if (q.n >= BOUNCES) return 'end';
    q.n++;
    if (a !== '.' || (b === '.' && c !== '.')) q.vx *= -1;
    if (b !== '.' || (a === '.' && c !== '.')) q.vz *= -1;
    out = 'tick';
  }
  return out;
}
// The way from one cell to another round the walls: the next cell to make for.
export function route(Y, x, z, tx, tz) {
  const id = (i, j) => j * TW + i,
    cell = (x, z) => [clamp(Math.floor(x + TW / 2), 0, TW - 1), clamp(Math.floor(z + TD / 2), 0, TD - 1)],
    [si, sj] = cell(x, z),
    [ti, tj] = cell(tx, tz),
    from = new Int16Array(TW * TD).fill(-1),
    Q = [[ti, tj]];
  from[id(ti, tj)] = id(ti, tj);
  for (let n = 0; n < Q.length; n++) {
    const [i, j] = Q[n];
    if (i === si && j === sj) {
      const f = from[id(i, j)];
      return [(f % TW) - TW / 2 + 0.5, ((f / TW) | 0) - TD / 2 + 0.5];
    }
    for (const [a, b] of [
      [i + 1, j],
      [i - 1, j],
      [i, j + 1],
      [i, j - 1],
    ])
      if (a >= 0 && b >= 0 && a < TW && b < TD && Y[b][a] === '.' && from[id(a, b)] < 0) {
        from[id(a, b)] = id(i, j);
        Q.push([a, b]);
      }
  }
  return null;
}
export const sees = (Y, x, z, tx, tz) => {
  const d = Math.hypot(tx - x, tz - z),
    n = Math.ceil(d / 0.2);
  for (let i = 1; i < n; i++) if (wallAt(Y, x + ((tx - x) * i) / n, z + ((tz - z) * i) / n) !== '.') return false;
  return true;
};

// ---- Pop Shop: what goes past behind the counter -------------------------------------------------------------------
export const [DUCK, CAN, BALLOON, GOLDEN, GRANNY] = [0, 1, 2, 3, 4],
  PRIZE = [1, 1, 2, 5, -3],
  WIDE = 2.75; // half the width of the stall
export function gallery(seed) {
  const r = rng(seed + 18),
    L = [];
  let t = 0.7;
  while (t < 38) {
    const u = r(),
      late = t / 38,
      k = u < 0.4 ? DUCK : u < 0.66 ? CAN : u < 0.82 ? BALLOON : u < 0.9 ? GOLDEN : GRANNY,
      d = r() < 0.5 ? 1 : -1;
    if (k === DUCK) {
      const row = (r() * 2) | 0,
        v = 1.3 + r() * 0.7 + late * 0.8,
        n = 2 + ((r() * 3) | 0);
      for (let i = 0; i < n; i++) L.push({ k, t: t + (i * 0.85) / v, d, v, y: [1.15, 3.35][row], life: (WIDE * 2 + 0.8) / v });
      t += 0.5;
    } else if (k === GOLDEN) L.push({ k, t, d, v: 3.1 + late, y: 4.35, life: (WIDE * 2 + 0.8) / (3.1 + late) });
    else if (k === BALLOON) L.push({ k, t, x: (r() * 2 - 1) * (WIDE - 0.4), v: 1.25 + late * 0.6, y: 0.5, life: 4.6 / (1.25 + late * 0.6) });
    else L.push({ k, t, x: Math.round((r() * 2 - 1) * 2) * 1.12, y: 2.04, life: 2.2 - late * 0.7 });
    t += 0.44 - late * 0.2 + r() * 0.36;
  }
  // nothing stands where something else already is
  const S = L.filter(q => q.k === CAN || q.k === GRANNY);
  return L.filter(q => !S.includes(q) || !S.some(p => p !== q && p.x === q.x && p.t <= q.t && p.t + p.life + 0.25 > q.t && S.indexOf(p) < S.indexOf(q))).sort((a, b) => a.t - b.t);
}
// Where one is at time t: x, y and how far it has popped up; or null.
export function where(q, t) {
  const u = t - q.t;
  if (u < 0 || u > q.life) return null;
  if (q.k === DUCK || q.k === GOLDEN) return [q.d * (-WIDE - 0.4 + q.v * u), q.y + (q.k === GOLDEN ? 0.16 * Math.sin(u * 7) : 0.05 * Math.abs(Math.sin(u * 6))), 1];
  if (q.k === BALLOON) return [q.x + 0.2 * Math.sin(u * 2.2 + q.x), q.y + q.v * u, 1];
  return [q.x, q.y, clamp(u / 0.16) * clamp((q.life - u) / 0.16)];
}

// ---- Gone Fishing --------------------------------------------------------------------------------------------------
export const [SPRAT, BASS, WHOPPER, GOLDFISH, BOOTY] = [0, 1, 2, 3, 4],
  PAY = [1, 3, 5, 8, -2],
  POND = 3.7,
  SLOTS = 11,
  DUNK = 0.75; // how long the float stays under
// slot: which of the fish in the pond. gen: how many have been caught out of that slot so far.
export function finned(seed, slot, gen) {
  const r = rng(seed + 19 + slot * 101 + gen * 7919),
    u = r(),
    k = gen && u < 0.1 ? GOLDFISH : u < 0.52 ? SPRAT : u < 0.76 ? BASS : u < 0.89 ? WHOPPER : BOOTY;
  return { k, a: r() * 6.283, b: r() * 6.283, w: (0.13 + r() * 0.16) * (r() < 0.5 ? -1 : 1) * [1.5, 1.1, 0.75, 2.3, 0.35][k], e: 0.75 + r() * 0.5, d: 0.35 + r() * 0.6, nib: r() };
}
export function swims(f, t) {
  const p = f.a + f.w * t,
    d = POND * (0.52 + 0.36 * f.d * Math.sin(f.b + f.w * f.e * 1.7 * t));
  return [Math.cos(p) * d, Math.sin(p) * d];
}
// The float: how many false nibbles, then the moment it goes under, in seconds after the bite.
export const nibbles = n => {
  const r = rng(n + 20),
    c = (r() * 4) | 0,
    L = [];
  let t = 0.35 + r() * 0.4;
  for (let i = 0; i < c; i++) {
    L.push(t);
    t += 0.45 + r() * 0.55;
  }
  return { tease: L, dunk: t + 0.1 };
};

// ---- Bumper Tubs: how much of the dock is left ------------------------------------------------------------------------
export const DOCK = [
  [0, 5],
  [13, 4.15],
  [25, 3.3],
  [36, 2.5],
  [46, 1.75],
];
export const dock = t => {
  let r = DOCK[0][1];
  for (const [a, b] of DOCK) if (t >= a) r = b;
  return r;
};

// ---- Eel Rope: the moments it comes past -----------------------------------------------------------------------------
export const HOP = 0.52,
  overEel = age => age > 0.05 && age < 0.47;
export function sweeps(seed) {
  const r = rng(seed + 16),
    L = [];
  let t = 2,
    g = 1.4,
    next = 5 + ((r() * 3) | 0);
  while (t < 60) {
    L.push(t);
    g = Math.max(0.68, g * 0.968);
    let q = g;
    if (L.length === next) {
      q = g * (r() < 0.6 ? 1.7 : 0.78); // it dawdles, or it hurries
      next += 4 + ((r() * 4) | 0);
    }
    t += Math.max(0.64, q);
  }
  return L;
}

// ---- who came where ----------------------------------------------------------------
// Each row: { o, out, score }. out is when they were knocked out (or, in Statue!, when they got there); 0 means never.
const same = (a, b) => Math.abs(a - b) < 0.07;
export const tallied = k => k === FISH || k === BEAR || k === PAINT || k >= TANKS, // games won on a count
  tappy = k => k === BOUNCE || k === TUG || k === DUEL || k === EEL || k === SHOP, // the whole screen is one button, and it answers at once
  solo1 = k => k === ZAM || k === CANNON, // one against everybody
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
  if (solo1(kind)) return rankZam(rows);
  const key =
    kind === STATUE || kind === CART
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
  if (kind === BEAR) return T;
  if (tallied(kind)) return T + 0.9; // the caller stops after the last round
  if (teams(kind)) return won >= 0 ? -1 : T;
  if (solo1(kind)) {
    const run = rows.filter(r => !r.cap);
    return run.every(r => r.out) ? Math.max(0, ...run.map(r => r.out)) + 2.6 : T + 1.4;
  }
  if (kind === STATUE || kind === CART) {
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
