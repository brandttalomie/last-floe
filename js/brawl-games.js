// The Flipper Games: twelve penguins, one crashed cargo plane, one winner. The map, the loot, the closing blizzard, hiding,
// and how bots go about surviving. brawl-sim.js calls in here; nothing in here draws anything.
import { palOf, pacts, wolves } from './brawl-pack.js';
import { WEAPONS, POWERS, TUNE, LEN, active, alive, tell, say, knock, fallen, chillBy } from './brawl-sim.js';
const hyp = Math.hypot,
  clamp = (x, a, b) => Math.min(b, Math.max(a, x)),
  r1 = v => Math.round(v * 10) / 10;
export const GEAR = { pouch: { name: 'Snow pouch' }, boots: { name: 'Quick boots' }, vest: { name: 'Puffer vest' }, cocoa: { name: 'Hot cocoa' } };
// The same weapons without ultra violence: they fire snow.
export const FROST = {
  shotgun: 'Slush shotgun',
  minigun: 'Snow blower',
  bazooka: 'Avalanche tube',
  flame: 'Frost sprayer',
  saw: 'Ice saw',
  katana: 'Icicle sword',
  grenade: 'Snow bombs',
};
export const TIER = {
  pouch: 0,
  cocoa: 0,
  boots: 0,
  rapid: 0,
  grenade: 1,
  shotgun: 1,
  katana: 1,
  vest: 1,
  triple: 1,
  shield: 1,
  saw: 1,
  giant: 2,
  bazooka: 2,
  minigun: 2,
  flame: 2,
};
const POOL = [
  ['pouch', 'pouch', 'pouch', 'cocoa', 'boots', 'boots', 'rapid', 'grenade'],
  ['shotgun', 'shotgun', 'katana', 'grenade', 'vest', 'vest', 'triple', 'shield', 'pouch'],
  ['bazooka', 'minigun', 'flame', 'giant', 'minigun'],
];
export const KINDS = [...Object.keys(WEAPONS_()), ...Object.keys(TIER).filter(k => !WEAPONS_()[k])];
function WEAPONS_() {
  return { shotgun: 1, minigun: 1, bazooka: 1, flame: 1, saw: 1, katana: 1, grenade: 1 };
}

// ---- Crash Valley ----------------------------------------------------------------------------------
// An hourglass: a wide forest at each end and a narrow waist where the plane came down. The outline is seen from the middle.
const OUT = [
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
];
const NR = 256,
  RT = (() => {
    const a = [];
    for (let i = 0; i < NR; i++) {
      const t = (i / NR) * 6.28318531,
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
      for (let i = 0; i < NR; i++) a[i] = (b[(i + NR - 1) % NR] + 2 * b[i] + b[(i + 1) % NR]) / 4;
    }
    return a;
  })();
export function reach(x, z) {
  const t = ((Math.atan2(z, x) / 6.28318531 + 1) % 1) * NR,
    i = Math.floor(t),
    f = t - i;
  return RT[i % NR] * (1 - f) + RT[(i + 1) % NR] * f;
}
const PLANE = [
  [-3.5, -1.75, 1.25],
  [-2.3, -1.15, 1.35],
  [2.9, 1.45, 1.25],
  [4.2, 2.1, 1],
]; // the nose and the tail, with the cargo spilled between them
const WING = [0, 1, 2, 3, 4, 5].map(i => [6.2 + i * 0.95, 13.4 + i * 0.42, 0.5]),
  ENGINE = [[-6.6, -11.6, 0.95]],
  POND = [-5, 19.5, 3.4];
export const DRIFTS = [
  [8.4, -7.2, 1.5],
  [-8.6, 6.6, 1.5],
  [12.6, -14.6, 1.7],
  [-12.4, -15.4, 1.6],
  [1.4, -14.2, 1.6],
  [-5.2, -21.4, 1.8],
  [7.6, -23.6, 1.7],
  [-12.8, 14.4, 1.6],
  [2.2, 13, 1.5],
  [12.4, 20.2, 1.7],
  [-12.6, 21.6, 1.7],
  [4.4, 23, 1.7],
  [-1, -26.8, 1.5],
];
const LOOT = {
  2: [
    [0.2, 0.1],
    [-0.5, 1.5],
    [0.8, -1.4],
  ],
  1: [
    [-1.6, 2.9],
    [1.9, -2.9],
    [3.2, -1],
    [-3, 0.7],
    [0.4, 3.7],
    [-0.6, -3.6],
  ],
  0: [
    [4.9, -1.9],
    [-4.9, 1.4],
    [3.3, 4.2],
    [-3.9, 3.6],
    [3.9, -3.9],
    [-2.6, -4.6],
  ],
};
const FAR = [
  [7.4, -11.6, 0],
  [-13.6, -11.6, 0],
  [-1.8, -18.4, 1],
  [13.6, -20.4, 1],
  [-9.8, -25, 1],
  [3.6, -27.4, 0],
  [6.2, -17.2, 0],
  [-14.6, -19.4, 0],
  [9.6, 10.4, 0],
  [-10.8, 10.4, 0],
  [-1, 16, 0],
  [8.4, 18.6, 1],
  [15, 17, 0],
  [-15.2, 18.4, 1],
  [-8.4, 25.4, 0],
  [10.4, 25, 0],
  [-1.4, 24.4, 1],
  [-5.6, -14.4, 0],
];
export const wreck = { PLANE, WING, ENGINE, POND };
const WALLS = [
  [4.4, 10.3, 0.3, 3, 2],
  [-3.4, 10.9, -0.4, 3, 3],
];
// The forest: scattered the same way on every phone.
export const TREES = (() => {
  let q = 77;
  const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647,
    L = [],
    far = (x, z, A, d) => A.every(([X, Z, r = 0]) => hyp(X - x, Z - z) > d + (r > 1.4 ? r : 0));
  for (let n = 0; n < 6000 && L.length < 84; n++) {
    const x = (rnd() - 0.5) * 38,
      z = (rnd() - 0.5) * 62;
    if (Math.abs(z) < 9.5 || hyp(x, z) > reach(x, z) - 0.9) continue;
    if (
      !far(x, z, DRIFTS, 0.7) ||
      !far(x, z, FAR, 1.1) ||
      !far(x, z, WING, 1.5) ||
      !far(x, z, ENGINE, 2) ||
      !far(
        x,
        z,
        WALLS.flatMap(([X, Z]) => [
          [X, Z],
          [-X, -Z],
        ]),
        2,
      ) ||
      hyp(x - POND[0], z - POND[1]) < POND[2] + 0.6 ||
      !far(
        x,
        z,
        L.map(t => [t[0], t[1]]),
        2.35,
      )
    )
      continue;
    L.push([Math.round(x * 100) / 100, Math.round(z * 100) / 100, 0.42, 0.85 + rnd() * 0.35]);
  }
  return L;
})();
export const VALLEY = {
  name: 'Crash Valley',
  boards: true,
  only: 'games',
  reach,
  solid: [...PLANE, ...WING, ...ENGINE, ...TREES],
  drifts: DRIFTS,
  walls: WALLS,
  banks: [],
};
export const PEDR = 7.1,
  PED = i => {
    const a = ((i + 0.5) / 12) * 6.28318531;
    return [Math.cos(a) * PEDR, Math.sin(a) * PEDR];
  };

// ---- the closing blizzard --------------------------------------------------------------------------
// Worked out from the clock alone, so every phone draws the same storm. [starts, ends, radius it closes to, cold per second]
const STORM = [
    [45, 72, 20, 5],
    [102, 124, 12, 7],
    [150, 168, 6.5, 10],
    [192, 206, 2.8, 14],
    [222, 236, 0, 22],
  ],
  WIDE = 36;
export const FEAST = 128,
  elapsed = s => (s.wait > 0 ? 0 : LEN.games - s.clock);
export function zone(s, e = elapsed(s)) {
  const a = (s.seed || 0) * 6.283,
    D = 2 + (((s.seed || 0) * 7.31) % 1) * 3.2;
  let r = WIDE,
    n = -1,
    moving = false,
    next = null;
  for (const [i, [t0, t1, R]] of STORM.entries()) {
    if (e >= t1) {
      r = R;
      n = i;
      continue;
    }
    if (e >= t0) {
      r += ((R - r) * (e - t0)) / (t1 - t0);
      n = i;
      moving = true;
    } else next = t0 - e;
    const at = q => [Math.cos(a) * D * (1 - q / WIDE), Math.sin(a) * D * (1 - q / WIDE)],
      [x, z] = at(r),
      [X, Z] = at(R);
    return { x, z, r, n, moving, next, to: { x: X, z: Z, r: R }, cold: STORM[Math.max(0, n)][3] };
  }
  return { x: Math.cos(a) * D, z: Math.sin(a) * D, r: 0, n: STORM.length - 1, moving: false, next: null, to: { x: 0, z: 0, r: 0 }, cold: 26 };
}
// ---- loot and gear ------------------------------------------------------------------------------------
export function stock(s) {
  const put = (x, z, t) => {
    const L = POOL[t];
    let k = L[(s.rnd() * L.length) | 0];
    if (s.uv && k === 'katana' && s.rnd() < 0.5) k = 'saw';
    s.X.push({ k, x, z, t: 1 });
  };
  for (const t of [2, 1, 0]) for (const [x, z] of LOOT[t]) put(x, z, t);
  for (const [x, z, t] of FAR) put(x, z, t);
}
export function useful(s, p, k) {
  if (k === 'cocoa') return p.chill > 25 || p.hp < TUNE.hp * 0.8;
  if (k === 'pouch') return p.cap < 3;
  if (k === 'boots') return !p.boots;
  if (k === 'vest') return !p.vest;
  if (WEAPONS[k]) return !p.gun || TIER[k] > TIER[p.gun] || (k === p.gun && p.gunN < WEAPONS[k].n * 0.6);
  return !p.pows.some(o => o.k === k);
}
export function wear(p, k) {
  if (k === 'cocoa') {
    p.chill = Math.max(0, p.chill - 55);
    p.hp = Math.min(TUNE.hp, p.hp + 75);
    p.hits = p.chill >= 60 ? 2 : p.chill >= 12 ? 1 : 0;
  } else if (k === 'pouch') {
    p.cap = 3;
    p.ammo = 3;
  } else p[k] = true;
}
export function drops(s, p, gun) {
  if (!s.host) return;
  const at = (k, a) => s.X.push({ k, x: r1(p.x + Math.cos(a) * 0.7), z: r1(p.z + Math.sin(a) * 0.7), t: -1.5 });
  const a = s.rnd() * 6;
  if (gun) at(gun, a);
  if (s.rnd() < 0.45) at('cocoa', a + 2);
}
// ---- hiding -----------------------------------------------------------------------------------------
export const seen = (p, q) => !q.hid || hyp(q.x - p.x, q.z - p.z) < 2.3;
// Runs every tick, once the countdown is over.
export function games(s, dt) {
  const e = elapsed(s),
    Z = (s.zone = zone(s, e)),
    left = s.P.filter(active),
    men = s.P.some(p => !p.bot);
  if (men && !s.over && !left.some(p => !p.bot)) s.clock -= dt * 2; // nobody left to play, so the storm hurries things along
  if (Z.moving && s.stormN !== Z.n) {
    s.stormN = Z.n;
    s.events.push({ k: 'storm', n: Z.n });
  }
  if (s.blow && !Z.moving) s.events.push({ k: 'calm' });
  s.blow = Z.moving;
  if (e > FEAST - 18 && !s.feast) {
    s.feast = 1;
    s.events.push({ k: 'feastsoon' });
  }
  if (e > FEAST && s.feast === 1) {
    s.feast = 2;
    s.events.push({ k: 'feast' });
    if (s.host)
      for (const [x, z] of LOOT[2]) {
        const L = [...POOL[2], 'giant'];
        s.X = s.X.filter(c => hyp(c.x - x, c.z - z) > 0.6);
        s.X.push({ k: L[(s.rnd() * L.length) | 0], x, z, t: 0 });
      }
  }
  pacts(s, dt, e);
  wolves(s, dt, e);
  for (const p of s.P) {
    p.loud = Math.max(0, (p.loud || 0) - dt);
    if (p.chg > 0 || p.firing > 0 || p.burn > 0 || p.dash > 0) p.loud = Math.max(p.loud, 0.9);
    p.hid = !(p.loud > 0) && active(p) && p.y < 0.5 && DRIFTS.some(([x, z, r]) => hyp(x - p.x, z - p.z) < r * 0.82);
    p.outside = active(p) && hyp(p.x - Z.x, p.z - Z.z) > Z.r;
    if (p.outside && p.mine && !s.over) chillBy(s, p, Z.cold * dt);
  }
}
// ---- the countdown ----------------------------------------------------------------------------------
// Everybody stands on a pedestal. Step off before zero and it throws you sky-high: you land late, dizzy and half frozen.
export function pedestals(s, p, m) {
  if (p.early || s.wait > 5) return null;
  if (p.bot && p.i === s.eager && s.wait < 2.2) m = { mx: p.ped[0] > 0 ? -1 : 1, mz: 0 };
  const d = hyp(p.x - p.ped[0], p.z - p.ped[1]);
  if (d > 0.82) {
    p.early = true;
    const a = Math.atan2(p.ped[1], p.ped[0]);
    p.vx = Math.cos(a) * 1.2;
    p.vz = Math.sin(a) * 1.2;
    p.vy = 13;
    p.y = 0.02;
    p.stun = s.wait + 1.8;
    p.stunSafe = p.stun + 1;
    if (s.uv) p.hp = TUNE.hp * 0.55;
    else {
      p.chill = 50;
      p.hits = 1;
    }
    say(s, { k: 'early', i: p.i, x: r1(p.x), z: r1(p.z) });
    return null;
  }
  return m && { mx: m.mx * 0.22, mz: m.mz * 0.22 };
}
// ---- where a bot goes ---------------------------------------------------------------------------------
// Gives { x, z, near } to walk to, or null to stand and fight T.
export function plan(s, p, T) {
  const b = p.brain,
    e = elapsed(s),
    Z = s.zone || zone(s),
    r = s.rnd,
    bold = [0.95, 0.3, 0.6, 0.15, 0.8, 0.45][(p.i * 5 + s.round) % 6],
    N = (Z.next !== null && Z.next < 9) || Z.moving ? Z.to : Z,
    dz = hyp(p.x - N.x, p.z - N.z),
    hurt = s.uv ? 1 - p.hp / TUNE.hp : p.chill / 100,
    d = T ? hyp(T.x - p.x, T.z - p.z) : 99,
    armed = p.gun || p.cap > 1;
  if (dz > Math.max(1, N.r - 1)) {
    const q = Math.max(0, N.r * 0.55) / (dz || 1);
    return { x: N.x + (p.x - N.x) * q, z: N.z + (p.z - N.z) * q, near: 0.6 };
  }
  if (
    T &&
    d > 3 &&
    ((bold < 0.5 && e < 60) ||
      (e < 6 && !p.gun) ||
      s.P.some(q => q !== p && q !== T && q.bot && q.brain.target === T.i && active(q) && hyp(q.x - T.x, q.z - T.z) < 7))
  )
    T = null; // shy birds keep out of it early on, and nobody piles in on somebody else's fight
  const inZ = (x, z, k = 1) => hyp(x - N.x, z - N.z) < N.r - k,
    L = s.X.filter(c => c.t > -1 && useful(s, p, c.k) && inZ(c.x, c.z, 0.3))
      .map(c => [
        c,
        hyp(c.x - p.x, c.z - p.z) - TIER[c.k] * 5 * bold - (c.k === 'cocoa' ? hurt * 12 : 0) + (e < 20 && hyp(c.x, c.z) < 5 ? (1 - bold) * 9 : 0),
      ])
      .sort((a, c) => a[1] - c[1])[0];
  if (T && hurt > 0.5 + bold * 0.2 && d < 8 && N.r > 7) {
    if (L && L[0].k === 'cocoa' && L[1] < 0) return { ...at(L[0]), near: 0 };
    const D = DRIFTS.filter(([x, z]) => inZ(x, z) && hyp(x - T.x, z - T.z) > 4).sort(
      (a, c) => hyp(a[0] - p.x, a[1] - p.z) - hyp(c[0] - p.x, c[1] - p.z),
    )[0];
    if (r() < 0.8) return D ? { x: D[0], z: D[1], near: 0.4 } : { x: p.x + (p.x - T.x), z: p.z + (p.z - T.z), near: 0 };
  }
  if (T && (d < 3.4 || (armed && d < 9.5)) && !(L && !p.gun && L[1] < 1.5)) return null;
  const pal = palOf(s, p);
  if (pal && active(pal) && hyp(pal.x - p.x, pal.z - p.z) > 5 && inZ(pal.x, pal.z, 0.5) && !(L && L[1] < 4)) return { ...at(pal), near: 2.4 };
  if (L && (L[1] < 14 || !armed)) return { ...at(L[0]), near: 0 };
  if (T && armed) return null;
  if (hurt > 0.35 && !(b.rest > e)) {
    const D = DRIFTS.filter(([x, z]) => inZ(x, z)).sort((a, c) => hyp(a[0] - p.x, a[1] - p.z) - hyp(c[0] - p.x, c[1] - p.z))[0];
    if (D) {
      b.go = { x: D[0], z: D[1], near: 0.5 };
      b.goT = e + 9;
      b.rest = e + 26;
    }
  }
  if (!b.go || b.goT < e || !inZ(b.go.x, b.go.z, 0.4) || (!b.go.stay && hyp(b.go.x - p.x, b.go.z - p.z) < 1.2 && r() < 0.3)) {
    const camp = bold < 0.35 && r() < 0.5 && DRIFTS.filter(([x, z]) => inZ(x, z));
    if (camp && camp.length) {
      const D = camp[(r() * camp.length) | 0];
      b.go = { x: D[0], z: D[1], near: 0.4, stay: 1 };
      b.goT = e + 14;
    } else {
      const a = r() * 6.283,
        q = Math.sqrt(r()) * Math.max(0.5, Math.min(N.r - 1, 24)),
        x = N.x + Math.cos(a) * q,
        z = N.z + Math.sin(a) * q,
        k = Math.min(1, (reach(x, z) - 2) / (hyp(x, z) || 1));
      b.go = { x: x * k, z: z * k, near: 0.6 };
      b.goT = e + 9;
    }
  }
  return b.go;
}
const at = c => ({ x: c.x, z: c.z });
