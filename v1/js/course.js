// Downhill Dash: the mountain and how a penguin rides it. Nothing on screen here. Everyone builds the same course from
// the same seed. A place on it is s (metres down the course) and x (metres right of the middle).
export const LENGTHS = [1900, 2800, 3700],
  DS = 2,
  ROAD = 1.7;
export const [TREE, ROCK, SNOWMAN, CRATE, PAD, RAMP, ICE, FISH, ROLL, VENT, FALL, TRAIN, LAVA] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
export const ITEMS = [
  { id: 'rocket', name: 'Rocket fish', blurb: 'A burst of speed' },
  { id: 'snow', name: 'Snowball', blurb: 'Throw it' },
  { id: 'ring', name: 'Life ring', blurb: 'Blocks the next hit' },
  { id: 'giant', name: 'Giant', blurb: 'Plow through everything' },
  { id: 'triple', name: 'Triple snowballs', blurb: 'Three throws' },
  { id: 'hawk', name: 'Hawk', blurb: 'Dives at first place' },
  { id: 'storm', name: 'Blizzard', blurb: 'Blinds everyone ahead' },
  { id: 'slick', name: 'Slippery fish', blurb: 'Drop it behind you' },
  { id: 'fake', name: 'Fake box', blurb: 'Drop it behind you' },
  { id: 'hook', name: 'Grapple', blurb: 'Reel in whoever is ahead' },
  { id: 'ghost', name: 'Ghost', blurb: 'Pass through everything' },
  { id: 'sled', name: 'Snowmobile', blurb: 'Steers itself, flat out' },
];
export const [ROCKET, SNOW, SHIELD, BIG, TRIPLE, HAWK, STORM, SLICK, FAKE, HOOK, GHOST, SLED] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  RAMPL = 7,
  RAMPH = 1.7,
  MAXFISH = 20;
// What a box gives. Leaders get things to defend with, the back of the pack gets things to catch up with.
const ODDS = [
  [
    [SHIELD, 34],
    [SLICK, 28],
    [FAKE, 22],
    [ROCKET, 16],
  ],
  [
    [SNOW, 20],
    [TRIPLE, 13],
    [ROCKET, 19],
    [HOOK, 13],
    [SHIELD, 11],
    [GHOST, 8],
    [SLICK, 7],
    [STORM, 5],
    [BIG, 4],
  ],
  [
    [TRIPLE, 17],
    [HAWK, 16],
    [HOOK, 16],
    [ROCKET, 13],
    [BIG, 13],
    [STORM, 13],
    [GHOST, 6],
    [SNOW, 6],
  ],
];
export function luck(at, gap, q = Math.random()) {
  // at: 0 first, 1 last. gap: metres behind the leader
  if (at > 0.6 && gap > 70 && q < 0.3) return SLED;
  if (at > 0.6 && gap > 70) q = (q - 0.3) / 0.7;
  const T = ODDS[at <= 0 ? 0 : at < 0.67 ? 1 : 2];
  let n = q * T.reduce((a, b) => a + b[1], 0);
  for (const [i, w] of T) if ((n -= w) < 0) return i;
  return ROCKET;
}
export const rng = s => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)),
  sm = u => u * u * (3 - 2 * u);
// ---- the mountains -----------------------------------------------------------------
// steep: how fast it runs. wide: half the width of the piste. bend: how tight the corners are. grip: 1 is normal snow.
// pipe: how much the sides curl up into a half-pipe. mix: what can come next on the way down (see `parts` below).
export const LANDS = [
  {
    name: 'Avalanche Peak',
    blurb: 'Rolling snowballs, then outrun the avalanche',
    steep: 0.2,
    wide: 7.4,
    bend: 54,
    grip: 1,
    pipe: 0.006,
    mix: ['trees', 'rocks', 'ramp', 'pad', 'ice', 'fish', 'snowmen', 'roll', 'roll', 'fork', 'trees'],
  },
  {
    name: 'Ice Caverns',
    blurb: 'Slippery half-pipe under falling icicles',
    steep: 0.19,
    wide: 7,
    bend: 46,
    grip: 0.62,
    pipe: 0.036,
    edge: 1.5,
    mix: ['trees', 'fall', 'ramp', 'fish', 'pad', 'rocks', 'fork', 'fall', 'swing'],
  },
  {
    name: 'Volcano Run',
    blurb: 'Lava pools, steam vents and falling fire',
    steep: 0.235,
    wide: 8.4,
    bend: 58,
    grip: 1.05,
    pipe: 0.004,
    edge: 0.9, // lava starts right behind the flags: no room to run wide here
    mix: ['lava', 'vent', 'fall', 'rocks', 'ramp', 'pad', 'fish', 'trees', 'fork', 'lava', 'vent'],
  },
  {
    name: 'Northern Lights',
    blurb: 'A village at night. Jump the train',
    steep: 0.195,
    wide: 7.8,
    bend: 50,
    grip: 1,
    pipe: 0.006,
    mix: ['trees', 'train', 'snowmen', 'roll', 'ramp', 'pad', 'fish', 'ice', 'fork', 'train'],
  },
];
export const CYCLE = 3.4,
  TRAINL = 27,
  TRAINV = 15,
  LOOP = 8.2; // seconds between falls, train length and speed, seconds between trains
export const rollX = (q, T) => q.x + q.amp * Math.sin(T * q.w + q.p); // where a rolling thing is at race time T
export const fallIn = (q, T) => {
  const u = (T + q.p) % CYCLE;
  return CYCLE - u;
}; // seconds until the next one lands here
export const trainX = (q, T) => q.dir * (((((T + q.p) % LOOP) + LOOP) % LOOP) * TRAINV - 46); // the nose of the train, metres across the piste
export const venting = (q, T) => (T + q.p) % 2.6 < 1.7;
export function course(seed, len, land = 0) {
  const D = LANDS[land],
    R = rng(seed),
    L = LENGTHS[len],
    N = Math.ceil((L + 190) / DS) + 1,
    n0 = 60 / DS,
    k = new Float32Array(N + n0),
    P = [],
    a1 = R() * 6,
    a2 = R() * 6,
    a3 = R() * 6;
  let h = 0,
    i = n0 + 30 / DS;
  while (i < N + n0) {
    const l = ((45 + R() * 75) / DS) | 0,
      side = Math.abs(h) > 0.75 ? -Math.sign(h) : R() < 0.5 ? -1 : 1,
      q = i * DS > L ? 0 : (side * (0.35 + 0.65 * R())) / D.bend;
    for (let j = 0; j < l && i < k.length; j++, i++) {
      k[i] = q * Math.sin(((j + 0.5) / l) * Math.PI);
      h += k[i] * DS;
    }
    i += ((R() * 34) / DS) | 0;
  }
  let x = 0,
    y = 0,
    z = 0;
  h = 0;
  const C = {
    seed,
    L,
    land,
    pipe: D.pipe,
    edge: D.edge ?? 2.3,
    grip: D.grip,
    N: k.length,
    n0,
    k,
    h: new Float32Array(k.length),
    p: new Float32Array(k.length),
    w: new Float32Array(k.length),
    X: new Float32Array(k.length),
    Y: new Float32Array(k.length),
    Z: new Float32Array(k.length),
    things: [],
  };
  for (i = 0; i < k.length; i++) {
    const s = (i - n0) * DS,
      run = clamp((s - L - 12) / 60, 0, 1),
      top = clamp((s + 6) / 26, 0, 1);
    C.h[i] = h;
    C.p[i] = (D.steep + 0.06 * Math.sin(s / 88 + a1) + 0.05 * Math.sin(s / 36 + a2)) * (1 - run) * sm(top) + 0.015;
    C.w[i] = D.wide + 1.3 * Math.sin(s / 120 + a3) + 2 * run;
    C.X[i] = x;
    C.Y[i] = y;
    C.Z[i] = z;
    h += k[i] * DS;
    const c = Math.cos(C.p[i]);
    x += Math.sin(h) * c * DS;
    z += Math.cos(h) * c * DS;
    y -= Math.sin(C.p[i]) * DS;
  }
  // what is on the snow, in groups with room to breathe between them
  const T = C.things,
    put = (t, s, x, r, more) => {
      const o = { t, s, x, r, id: T.length, ...more };
      T.push(o);
      return o;
    },
    fishy = (s, x, n, dx = 0, up = () => 0.55, gap = 3.2) => {
      for (let j = 0; j < n; j++) {
        const W = wide(C, s + j * gap) - 0.8;
        put(FISH, s + j * gap, clamp(x + dx * Math.sin((j / n) * 5), -W, W), 0.55).up = up(j / (n - 1));
      }
    };
  let s = 75,
    crates = 140,
    last = '',
    trains = 0;
  const parts = {
    // each lays something down at s and says how much room it took
    trees: (W, lane, hard) => {
      const gap = lane() * 0.8;
      for (let j = 0; j < 7; j++) {
        const u = -W + (j * W) / 3;
        if (Math.abs(u - gap) > 2.1 && R() < 0.45 + 0.3 * hard) put(TREE, s + R() * 7, u + (R() - 0.5), 0.5);
      }
      return 34;
    },
    rocks: (W, lane, hard) => {
      const n = 2 + ((R() * 3 * hard) | 0);
      for (let j = 0; j < n; j++) put(ROCK, s + j * 8, lane(), 0.85);
      return 24 + n * 8;
    },
    ramp: (W, lane) => {
      const u = lane() * 0.6;
      put(RAMP, s, u, 2.2);
      if (R() < 0.6) for (const d of [-1, 0, 1]) put(ROCK, s + 13, u + d * 1.7, 0.85);
      fishy(s + 11, u, 5, 0, v => 2.2 + 2.3 * Math.sin((0.18 + v * 0.72) * Math.PI), 4.4);
      return 58;
    },
    pad: (W, lane) => {
      const u = lane() * 0.8;
      put(PAD, s, u, 1.5);
      if (R() < 0.5) put(TREE, s + 15, lane(), 0.5);
      fishy(s + 7, u, 4);
      return 36;
    },
    ice: (W, lane) => {
      const u = lane() * 0.5;
      put(ICE, s, u, 4.2);
      if (R() < 0.6) put(ROCK, s + 24, -Math.sign(u || 1) * R() * W, 0.85);
      return 44;
    },
    fish: (W, lane) => {
      fishy(s, lane() * 0.5, 7, (R() < 0.5 ? -1 : 1) * W * 0.45);
      return 34;
    },
    snowmen: (W, lane) => {
      const u = lane() * 0.7;
      for (let j = 0; j < 3; j++) put(SNOWMAN, s + j * 3, u + (j - 1) * 1.9, 0.65);
      return 30;
    },
    roll: (W, lane, hard) => {
      const n = 1 + ((R() * 2.4 * hard) | 0);
      for (let j = 0; j < n; j++) put(ROLL, s + 6 + j * 15, 0, 1.15, { amp: W - 0.6, w: (0.75 + R() * 0.5) * (R() < 0.5 ? -1 : 1), p: R() * 6.28 });
      return 24 + n * 15;
    },
    swing: (W, lane) => {
      for (let j = 0; j < 2; j++) put(ROLL, s + 6 + j * 17, 0, 0.9, { amp: W * 0.8, w: 1.5, p: j * Math.PI * 0.6 + R(), hang: 1 });
      return 46;
    },
    fall: (W, lane, hard) => {
      const n = 3 + ((R() * 3 * hard) | 0);
      for (let j = 0; j < n; j++) put(FALL, s + j * 7, lane() * 0.95, 1.25, { p: R() * CYCLE });
      return 20 + n * 7;
    },
    vent: (W, lane) => {
      const u = lane() * 0.6;
      for (const d of [0, 1]) put(VENT, s + d * 4, clamp(u + (d ? 3.6 : 0) * (u > 0 ? -1 : 1), -W, W), 1.35, { p: R() * 2.6 });
      fishy(s + 9, u, 4, 0, v => 2.6 + 1.6 * Math.sin((0.2 + v * 0.7) * Math.PI), 4.4);
      return 52;
    },
    lava: (W, lane) => {
      const n = 2 + ((R() * 2) | 0),
        sd = R() < 0.5 ? -1 : 1;
      for (let j = 0; j < n; j++) put(LAVA, s + j * 15, sd * (j % 2 ? -1 : 1) * W * (0.38 + 0.2 * R()), 2.1 + R() * 1.1, { l: 7 + R() * 3 });
      return 26 + n * 15;
    },
    fork: (W, lane) => {
      const sd = R() < 0.5 ? -1 : 1,
        e = W * 0.34;
      for (let j = 0; j < 12; j++) put(ROCK, s + 4 + j * 3.1, sd * (e + (j < 2 ? 0.5 : 0)), 0.8);
      const u = (sd * (W + e)) / 2 + sd * 0.3;
      put(PAD, s + 6, u, 1.1);
      put(PAD, s + 24, u, 1.1);
      fishy(s + 12, u, 3);
      fishy(s + 30, u, 3);
      for (let j = 0; j < 2; j++) put(land === 2 ? FALL : TREE, s + 14 + j * 14, -sd * R() * W * 0.8, land === 2 ? 1.25 : 0.5, { p: R() * CYCLE });
      return 62;
    }, // the shortcut: a narrow lane with two boosts in it, and a wall of rock to hit on the way in
    train: W => {
      if (s < trains) return 0;
      put(RAMP, s, 0, 3.4, { big: 1 });
      put(TRAIN, s + RAMPL + 6.5, 0, 1.6, { p: R() * LOOP, dir: R() < 0.5 ? -1 : 1 });
      fishy(s + 11, 0, 5, 0, v => 3 + 2 * Math.sin((0.2 + v * 0.7) * Math.PI), 4.4);
      trains = s + 420;
      return 70;
    },
  };
  while (s < L - 45) {
    const W = wide(C, s) - 1.1,
      lane = () => (R() * 2 - 1) * W,
      late = s > L * 0.74 && (land === 1 || land === 2),
      hard = 0.5 + (0.5 * s) / L;
    let q;
    if (s > crates) {
      const n = 3 + ((R() * 2) | 0);
      for (let j = 0; j < n; j++) put(CRATE, s, (j - (n - 1) / 2) * ((2 * W) / n), 0.8);
      crates = s + 185 + R() * 60;
      s += 30;
      last = '';
      continue;
    }
    do q = D.mix[(R() * D.mix.length) | 0];
    while (q === last);
    last = q;
    const at = s;
    s += parts[q](W, lane, hard);
    if (late) for (let u = at + 5; u < s; u += 11) put(FALL, u, lane() * 0.95, 1.25, { p: R() * CYCLE }); // the roof comes down, or the mountain goes up, on the last stretch
  }
  for (let s1 = 120, on = 0; s1 < L - 60; s1 += 4) {
    const b = bend(C, s1);
    if (Math.abs(b) > 0.0095 && s1 > on && !T.some(q => q.t !== FISH && Math.abs(q.s - s1 - 8) < 13)) {
      fishy(s1, -Math.sign(b) * (wide(C, s1) - 2.6), 5);
      on = s1 + 90;
    }
  } // the inside line of a bend pays
  C.order = [...T].sort((a, b) => a.s - b.s);
  return C;
}
const idx = (C, s) => clamp(s / DS + C.n0, 0, C.N - 1.001),
  mixA = (A, f) => {
    const i = f | 0;
    return A[i] + (A[i + 1] - A[i]) * (f - i);
  };
export const wide = (C, s) => mixA(C.w, idx(C, s)),
  bend = (C, s) => mixA(C.k, idx(C, s)),
  head = (C, s) => mixA(C.h, idx(C, s)),
  pitch = (C, s) => mixA(C.p, idx(C, s));
export const relief = (C, s, x) => {
  const w = wide(C, s),
    a = Math.abs(x),
    e = Math.max(0, a - w);
  return (
    C.pipe * Math.min(a, w) ** 2 +
    bend(C, s) * 15 * clamp(x, -w - 3, w + 3) * 0.62 +
    (e < 2.6 ? 0.42 * e * e : 2.84 + (e - 2.6) * 0.55) +
    2 * C.pipe * w * Math.min(e, 3)
  );
}; // how high the snow is beside the middle line: a shallow bowl, tipped into the curves, with a bank along each edge
export function ramp(r, s, x) {
  const u = (s - r.s) / RAMPL;
  return u >= 0 && u <= 1 && Math.abs(x - r.x) < r.r ? RAMPH * u ** 1.7 : 0;
}
export function spot(C, s, x, up = 0, out = {}) {
  const f = idx(C, s),
    h = mixA(C.h, f);
  out.h = h;
  out.x = mixA(C.X, f) - Math.cos(h) * x;
  out.z = mixA(C.Z, f) + Math.sin(h) * x;
  out.y = mixA(C.Y, f) + relief(C, s, x) + up;
  return out;
}
const near = (C, s, a, b) => {
  const T = C.order;
  let lo = 0,
    hi = T.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    T[m].s < s + a ? (lo = m + 1) : (hi = m);
  }
  const out = [];
  for (; lo < T.length && T[lo].s < s + b; lo++) out.push(T[lo]);
  return out;
};
export const racer = (o, n) => ({
  o,
  s: -2 - (o % 2) * 2.4,
  x: (o - (n - 1) / 2) * 1.9,
  a: 0,
  va: 0,
  v: 0,
  vx: 0,
  u: 0,
  tum: 0,
  inv: 0,
  boost: 0,
  ring: 0,
  big: 0,
  item: -1,
  spare: -1, // a second box waits here until the first item is used
  fin: 0,
  air: 0,
  got: {},
  ev: [],
  skill: 1,
  off: 0,
  fish: 0,
  ammo: 0,
  ghost: 0,
  sled: 0,
  dr: 0,
  ch: 0,
  ht: 0,
  tr: 0,
  tn: 0,
  tk: 0,
  jmp: 0,
  dazed: 0,
  line: 0,
});
export const boost = (r, t) => {
    r.boost = Math.max(r.boost, t);
  },
  safe = r => r.inv > 0 || r.big > 0 || r.ghost > 0 || r.sled > 0 || r.fin > 0;
export function hop(r) {
  if (r.a <= 0 && r.tum <= 0 && r.v > 3 && !r.fin && !(r.sled > 0)) {
    r.va = 5;
    r.a = 0.01;
    r.ev.push({ k: 'hop' });
    if (Math.abs(r.u) > 0.4) r.ht = 9;
    return true;
  }
  return false;
}
// In the air off a ramp: each trick takes about half a second and pays out on landing, if there was time to finish it.
export function trick(r, type) {
  if (r.a <= 0.25 || !r.jmp || r.tr > 0 || r.tum > 0 || r.fin) return false;
  r.tr = 0.46;
  r.tk++;
  r.tt = type ?? r.tk % 3;
  r.ev.push({ k: 'trick', i: r.tt });
  return true;
}
export const LEVELS = [0.7, 1.5, 2.5],
  level = r => (!r.dr ? 0 : LEVELS.filter(x => r.ch >= x).length);
function carve(C, r, u, dt, W) {
  // hold a turn and the belly bites in: sparks build up, let go and they push
  if (r.dr) {
    if (r.tum > 0 || r.fin || r.sled > 0) {
      r.dr = r.ch = r.ht = 0;
      return;
    }
    if (u * r.dr < 0.25) {
      const l = level(r);
      if (l) {
        boost(r, [0, 0.6, 1.05, 1.7][l]);
        r.ev.push({ k: 'carved', i: l });
      }
      r.dr = r.ch = r.ht = 0;
      return;
    }
    const was = level(r);
    if (r.a <= 0 && Math.abs(r.x) < W + 0.4) r.ch += dt * (r.dr * bend(C, r.s) < -0.002 ? 1.15 : 0.75);
    if (level(r) > was) r.ev.push({ k: 'spark', i: level(r) });
    return;
  }
  if (r.a > 0 || r.v < 11 || r.tum > 0 || r.sled > 0) {
    if (r.ht < 9) r.ht = 0;
    return;
  }
  if (Math.abs(u) > 0.74 || (r.ht >= 9 && Math.abs(u) > 0.4)) {
    r.ht += dt;
    if (r.ht > 0.45) {
      r.dr = Math.sign(u);
      r.ch = 0;
      r.ev.push({ k: 'drift' });
    }
  } else r.ht = 0;
}
export const GAG = { tree: 1, rock: 1, roll: 2, burn: 3, fall: 4, train: 5, hawk: 6 }; // which wipeout: headfirst, flat, singed, frozen, sky-high, carried off
export function hurt(r, k = 'crash', why = k) {
  // a tree, a rock, a snowball. true if it hurt
  if (safe(r)) return false;
  if (r.ring) {
    r.ring = 0;
    r.inv = 1.2;
    r.ev.push({ k: 'saved' });
    return false;
  }
  r.tum = { eaten: 2.6, ball: 1.4, hawk: 1.7, slip: 1, burn: 1.25, train: 1.9 }[k] ?? 1.2;
  r.gag = GAG[why] || 0;
  r.full = r.tum;
  if (r.gag) {
    r.a = r.va = 0;
    r.jmp = 0;
  }
  r.inv = r.tum + 1.5;
  r.boost = 0;
  r.v *= { eaten: 0, ball: 0.25, hawk: 0.35, slip: 0.45, burn: 0.5, train: 0.1 }[k] ?? 0.3;
  r.dr = r.ch = r.tr = r.tn = 0;
  const n = Math.min(5, r.fish);
  r.fish -= n;
  r.ev.push({ k, n, why });
  return true;
}
export function useItem(r) {
  const i = r.item;
  if (i < 0 || r.tum > 0 || r.fin) return -1;
  if (i === TRIPLE && --r.ammo > 0) return SNOW;
  r.item = r.spare;
  r.spare = -1;
  r.ammo = 3;
  if (i === ROCKET) {
    boost(r, 1.9);
    r.ev.push({ k: 'boost' });
  }
  if (i === SHIELD) r.ring = 1;
  if (i === BIG) {
    r.big = 4.5;
    r.ev.push({ k: 'big' });
  }
  if (i === GHOST) {
    r.ghost = 5;
    r.ev.push({ k: 'ghost' });
  }
  if (i === SLED) {
    r.sled = 4.6;
    r.tum = 0;
    r.ev.push({ k: 'sled' });
  }
  return i === TRIPLE ? SNOW : i;
}
export function ride(C, r, dt, T, luck) {
  // one small step down the mountain. T: race clock, seconds; luck(): which item a crate gives
  const s = r.s,
    W = wide(C, s),
    k = bend(C, s),
    done = r.fin > 0;
  for (const q of ['tum', 'inv', 'boost', 'big', 'ghost', 'sled', 'dazed']) r[q] = Math.max(0, r[q] - dt);
  const g = 14 * Math.sin(pitch(C, s)),
    down = r.a <= 0,
    sled = r.sled > 0 && !done;
  if (sled) {
    // it picks a new line several times a second; the handlebar follows at its own pace, or the whole machine twitches
    steer(C, r, T);
    r.su = (r.su || 0) + (r.u - (r.su || 0)) * Math.min(1, dt * 6);
    r.u = r.su;
  } else r.su = 0;
  const u = r.tum > 0 || done ? 0 : clamp(r.u, -1, 1);
  carve(C, r, u, dt, W);
  if (r.tum > 0) r.v += (Math.min(r.v, 5) - r.v) * Math.min(1, dt * 3) + (r.tum < 0.5 ? dt * 5 : 0);
  else if (done) r.v = Math.max(0, r.v - (r.v * 0.55 + 2.5) * dt);
  else {
    r.v += (g - 0.4 - (0.0032 * r.v * r.v) / (r.skill * (1 + 0.004 * r.fish) * (r.dazed > 0 ? 0.93 : 1)) ** 2) * dt;
    if (r.v < 23) r.v += 13 * Math.min(1, (23 - r.v) / 11) * dt; // a shove off the line, and back up to speed after a fall
    if (sled) r.v += (43 - r.v) * Math.min(1, dt * 3);
    else if (r.boost > 0) r.v += (37.5 - r.v) * Math.min(1, dt * 3.4);
  }
  // how quickly the belly answers. Turning back the other way bites hardest, so a flick from side to side is a flick
  let grip = down ? 15 * (0.35 + 0.65 * C.grip) * (r.dr ? 1.2 : 1) * (u * r.vx < 0 ? 1.45 : 1) : 2.6;
  const things = near(C, s, -9, 3);
  if (down)
    for (const q of things)
      if (q.t === ICE && Math.abs(q.x - r.x) < q.r && s > q.s && s < q.s + 13) {
        grip = 2;
        r.v += 1.5 * dt;
      }
  if (down && !done)
    for (const q of things)
      if (q.t === LAVA && s > q.s && s < q.s + q.l && Math.abs(r.x - q.x) < q.r * (0.5 + 0.5 * Math.sin(((s - q.s) / q.l) * Math.PI)) - 0.15) {
        if (r.boost > 0 || r.sled > 0 || r.big > 0) continue;
        hurt(r, 'burn');
      }
  // how fast it goes sideways. Carving bites a little harder than plain steering at full lock, never softer, so a held turn doesn't go slack
  const side = 9.2 + 0.16 * r.v;
  r.vx += ((r.dr ? r.dr * side * (0.28 + 0.8 * clamp((u * r.dr - 0.25) / 0.75, 0, 1)) : u * side) - r.vx) * Math.min(1, grip * dt);
  if (down) {
    r.v -= Math.abs(u * r.vx) * 0.05 * dt * Math.min(1, r.v / 10);
    r.x += k * r.v * r.v * 0.13 * dt;
  }
  const lim = W + (C.edge ?? 2.3),
    over = Math.abs(r.x) - W;
  if (down && over > 0) {
    r.v -= r.v * Math.min(1.1, over * 0.7) * dt;
    r.vx -= Math.sign(r.x) * over * 14 * dt;
  }
  r.x += r.vx * dt;
  if (Math.abs(r.x) > lim) {
    r.x = Math.sign(r.x) * lim;
    if (Math.abs(r.vx) > 3) r.ev.push({ k: 'bank' });
    r.vx *= -0.35;
  }
  const s1 = s + (r.v * dt) / Math.max(0.6, 1 + k * r.x);
  r.s = s1;
  if (r.a > 0 || r.va > 0) {
    r.va -= 13.5 * dt;
    r.a += r.va * dt;
    r.air += dt;
    if (r.tr > 0 && (r.tr -= dt) <= 0) r.tn++;
    if (r.a <= 0) {
      const n = r.tn,
        sk = r.tr > 0.1;
      if (r.tum <= 0 && r.jmp) {
        if (sk) r.v *= 0.93;
        else if (n) {
          boost(r, Math.min(1.7, 0.5 + 0.4 * n));
          r.fish = Math.min(MAXFISH, r.fish + n);
        } else boost(r, 0.3);
      }
      r.ev.push({ k: 'land', big: r.air > 0.75 ? 1 : 0, n: sk ? -1 : n });
      r.a = r.va = r.air = r.tr = r.tn = r.jmp = 0;
    }
  }
  if (!done)
    for (const q of things) {
      const ds = s1 - q.s,
        dx = Math.abs(r.x - q.x),
        size = r.big > 0 || sled ? 0.95 : 0.48;
      if (q.t === RAMP) {
        if (s < q.s + RAMPL && s1 >= q.s + RAMPL && dx < q.r && r.a < RAMPH) {
          r.a = RAMPH;
          r.va = 3.6 + r.v * 0.18;
          r.air = 0.01;
          r.jmp = 1;
          r.tr = r.tn = 0;
          r.ev.push({ k: 'jump' });
        }
        continue;
      }
      if (q.t === FISH) {
        if (Math.abs(ds) < 1.3 && dx < 1.25 && Math.abs(r.a + 0.45 - q.up) < 1.5 && r.got[q.id] === undefined) {
          r.got[q.id] = T;
          if (r.fish < MAXFISH) r.fish++;
          r.ev.push({ k: 'fish', id: q.id });
        }
        continue;
      }
      if (q.t === PAD) {
        if (ds > 0 && ds < 4 && dx < q.r && r.a < 0.4 && r.boost < 0.6) {
          r.boost = 1;
          r.ev.push({ k: 'pad' });
        }
        continue;
      }
      if (q.t === VENT) {
        if (Math.abs(ds) < 1.5 && dx < q.r + 0.3 && r.a < 0.5 && venting(q, T) && r.tum <= 0) {
          r.a = Math.max(r.a, 0.3);
          r.va = 9.6;
          r.air = 0.01;
          r.jmp = 1;
          r.tr = r.tn = 0;
          r.ev.push({ k: 'vent' });
        }
        continue;
      }
      if (q.t === TRAIN) {
        if (Math.abs(ds) < q.r + 0.4 && r.a < 2.55 && !(r.ghost > 0)) {
          const n = trainX(q, T) * q.dir,
            x = r.x * q.dir;
          if (x < n + 0.5 && x > n - TRAINL) {
            if (!safe(r) || r.big > 0) {
              r.big = 0;
              r.inv = 0;
              hurt(r, 'train');
            }
            if (!(r.sled > 0)) {
              r.s = Math.min(r.s, q.s - q.r - 0.6);
              r.v = Math.min(r.v, 3);
            }
          }
        }
        continue;
      }
      if (q.t === FALL) {
        const f = fallIn(q, T);
        if (f > CYCLE - 0.16 && Math.hypot(ds, dx) < q.r + size && r.a < 2.4) {
          if (hurt(r, 'crash', 'fall')) r.vx = (Math.sign(r.x - q.x) || 1) * 5;
        }
        continue;
      }
      if (q.t === ROLL) {
        const X = rollX(q, T);
        if (r.got[q.id] === undefined && Math.hypot(ds, r.x - X) < q.r + size - 0.15 && r.a < q.r * 1.6 && !(r.ghost > 0)) {
          if (r.big > 0 || sled) {
            r.got[q.id] = T;
            r.ev.push({ k: 'smash', id: q.id });
          } else if (hurt(r, 'crash', 'roll')) r.vx = (Math.sign(r.x - X) || 1) * 6;
        }
        continue;
      }
      if (q.t === CRATE) {
        // easy to catch, and it always gives something
        if (Math.abs(ds) < 1.6 && dx < 1.7 + (size - 0.48) && r.a < 2.4 && !(T - (r.got[q.id] ?? -9) < 3)) {
          r.got[q.id] = T;
          {
            let i = -1,
              sp = 0;
            if (r.item < 0 || r.spare < 0) {
              i = luck();
              if (i === SHIELD && r.ring) i = ROCKET;
              if (i === SHIELD) r.ring = 1;
              else if (r.item < 0) {
                r.item = i;
                r.ammo = 3;
              } else {
                r.spare = i;
                sp = 1;
              }
            } else {
              r.fish = Math.min(MAXFISH, r.fish + 2);
              boost(r, 0.5);
            }
            r.ev.push({ k: 'crate', id: q.id, i, sp });
          }
        }
        continue;
      }
      if (q.t === ICE || q.t === LAVA || Math.abs(ds) > q.r + size || dx > q.r + size) continue;
      if (r.got[q.id] !== undefined || r.ghost > 0 || r.a > (q.t === TREE ? 3 : 1.05)) continue;
      if (Math.hypot(ds, dx) > q.r + size) continue;
      if (q.t === SNOWMAN) {
        r.got[q.id] = T;
        r.ev.push({ k: 'snowman', id: q.id });
        if (!(r.big > 0) && !sled && !(r.boost > 0)) r.v *= 0.72;
        continue;
      }
      if (r.big > 0 || sled) {
        r.got[q.id] = T;
        r.ev.push({ k: 'smash', id: q.id });
        continue;
      }
      if (r.inv > 0) continue;
      hurt(r, 'crash', q.t === TREE ? 'tree' : 'rock');
      r.vx = (Math.sign(r.x - q.x) || 1) * 5;
      r.s = Math.min(r.s, q.s - 0.2);
    }
  if (!done && r.s >= C.L) {
    r.fin = Math.max(0.001, T);
    r.ev.push({ k: 'fin' });
  }
}
export const lift = (C, r) => {
  if (r.a > 0) return r.a;
  for (const q of near(C, r.s, -RAMPL - 1, 1))
    if (q.t === RAMP) {
      const h = ramp(q, r.s, r.x);
      if (h > 0) return h;
    }
  return 0;
};
export function steer(C, r, T) {
  // how a bot reads the hill: score a few lines ahead and take the best
  if (T >= (r.next ?? -9)) {
    r.next = T + 0.22 + (r.o % 3) * 0.04;
    const W = wide(C, r.s + 20) - 0.7,
      look = 12 + r.v * 1.25,
      A = near(C, r.s, 1, look);
    let best = 0,
      bs = -1e9;
    for (let i = 0; i <= 12; i++) {
      const x = -W + (i * W) / 6;
      let sc = -Math.abs(x - r.x) * 0.12 - Math.abs(x) * 0.05 + (r.off ? Math.sin(i * 3 + r.off + r.s * 0.02) * 0.35 : 0);
      for (const q of A) {
        const t = (q.s - r.s) / Math.max(6, r.v),
          at = r.x + clamp(x - r.x, -t * 8.5, t * 8.5),
          d = Math.abs(at - q.x),
          w = 1.4 - (0.8 * (q.s - r.s)) / look;
        if (q.t === TREE || q.t === ROCK) sc -= d < q.r + 1 ? 9 * w : d < q.r + 1.7 ? 1.5 * w : 0;
        if (q.t === LAVA) sc -= d < q.r + 0.7 ? 8 * w : 0;
        if (q.t === ROLL) {
          const e = Math.abs(at - rollX(q, T + t));
          sc -= e < q.r + 1.1 ? 8 * w : 0;
        }
        if (q.t === FALL) {
          const e = fallIn(q, T + t),
            n = Math.min(e, CYCLE - e);
          sc -= d < q.r + 0.8 && n < 0.45 ? 6 * w : 0;
        }
        if (q.t === VENT) sc += d < 1 ? 0.5 : 0;
        if (q.t === SNOWMAN) sc -= d < 1.3 ? 2 : 0;
        if (q.t === PAD) sc += d < 1.2 ? 1.6 : 0;
        if (q.t === FISH) sc += d < 1 && q.up < 1 ? 0.35 : 0;
        if (q.t === CRATE) sc += d < 1 && r.item < 0 ? 1.8 : 0;
        if (q.t === RAMP) sc += q.big ? (d < 2.6 ? 9 : 0) : d < 1.6 ? 1 : 0;
      }
      if (sc > bs) {
        bs = sc;
        best = x;
      }
    }
    r.tx = best;
  }
  r.u = clamp((r.tx - r.x) * 0.34 - r.vx * 0.04 - (bend(C, r.s) * r.v * r.v * 0.13) / 13 - r.vx * 0.06 * (1 - C.grip), -1, 1);
}
