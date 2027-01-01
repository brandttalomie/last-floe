// Physics. Uses only + - * / sqrt, so every phone gets the same slide from the same aims.
import { MAPS, RULES, GHOST, STONE, SWAP, RING, GIANT, BLAST, friction, bounce } from './config.js';
export const DT = 1 / 120;

// Islands with an outline of their own, as waves: the middle size, then how much of 1, 2, 3... waves around the edge, [along x, along z].
export const OWN = {
  bay2: [
    [1.1143, 0],
    [-0.0273, -0.0152],
    [-0.1725, 0.0052],
    [0.0213, -0.0196],
    [-0.106, -0.0551],
    [0.0014, -0.014],
    [-0.0155, -0.0458],
    [0.011, -0.0086],
  ],
  rink2: [
    [1.1409, 0],
    [-0.0655, -0.016],
    [-0.1261, 0.008],
    [0.0088, -0.0162],
    [-0.0886, -0.0123],
    [0.0132, 0.0124],
    [0.0278, -0.0091],
    [-0.0078, 0.0048],
  ],
  ship2: [
    [1.1047, 0],
    [-0.0291, -0.0082],
    [-0.0907, 0.0481],
    [-0.0186, 0.0047],
    [-0.0471, -0.0455],
    [-0.0278, -0.0088],
    [0.001, -0.0219],
    [-0.0083, -0.0075],
  ],
};
export function reach(shape, x, z) {
  if (OWN[shape]) {
    let c = 1,
      s = 0,
      e = 0;
    for (const [a, b] of OWN[shape]) {
      e += a * c + b * s;
      const q = c * x - s * z;
      s = s * x + c * z;
      c = q;
    }
    return e;
  }
  // edge distance for unit direction (x,z), as a multiple of R
  if (shape === 'square') {
    const m = Math.max(Math.abs(x), Math.abs(z));
    return Math.min(0.88 / m, 1.12);
  }
  // Snowbrawl's floes: two bays with a waist, a real hockey rink, and a four-armed pinwheel of wreckage
  if (shape === 'waist') return 1 + 0.2 * (z * z - x * x);
  if (shape === 'rink') {
    const a = (x * x) / 0.64,
      b = (z * z) / 1.44;
    return 1 / Math.sqrt(Math.sqrt(a * a + b * b));
  }
  if (shape === 'claw') {
    const c = z * z - x * x,
      s = 2 * x * z;
    return 1.02 + 0.06 * (c * c - s * s) + 0.16 * c * s + 0.05 * c;
  }
  if (shape === 'trefoil') return 0.98 + 0.13 * (4 * z * z * z - 3 * z);
  return 1;
}
export function onIce(map, R, x, z) {
  const r = Math.sqrt(x * x + z * z);
  if (r < 1e-6) return !map.hole;
  return r < R * reach(map.shape, x / r, z / r) && r > map.hole;
}
export const rocksOf = (map, R0, R) =>
  map.rocks.map(([x, z, r]) => ({ x: x * R0, z: z * R0, r })).filter(k => onIce(map, R, k.x * 1.04, k.z * 1.04) || (k.x === 0 && k.z === 0));

export function makeSim(g) {
  const map = MAPS[g.set.map],
    a = friction(g.set);
  const B = g.P.map((p, i) => ({
    i,
    o: p[0],
    x: p[1],
    z: p[2],
    on: !!p[3],
    r: RULES.penguinR,
    m: RULES.penguinM,
    grip: 1,
    vx: g.A[i] ? g.A[i][0] : 0,
    vz: g.A[i] ? g.A[i][1] : 0,
    hit: -1,
  }));
  for (const [o, x, z, vx, vz] of g.S || [])
    B.push({ i: -1, ball: true, fresh: true, o, x, z, on: true, r: RULES.ballR, m: RULES.ballM, grip: 0.7, vx, vz, hit: -1 });
  for (const i of g.F || [])
    if (B[i]) {
      B[i].m = RULES.stoneM;
      B[i].stone = true;
    } // still stone from an earlier turn
  for (const i of g.L || []) if (B[i]) B[i].ring = true;
  for (const [i, k, j] of g.U || []) {
    const b = B[i];
    if (!b) continue;
    if (k === RING) b.ring = true;
    if (k === GIANT) {
      b.giant = true;
      b.r = RULES.giantR;
      b.m = RULES.giantM;
    }
    if (k === SWAP && B[j]) {
      const x = b.x,
        z = b.z;
      b.x = B[j].x;
      b.z = B[j].z;
      B[j].x = x;
      B[j].z = z;
    }
    if (k === GHOST) b.ghost = true;
    if (k === BLAST) b.boom = true;
    if (k === STONE) {
      b.m = RULES.stoneM;
      b.stone = true;
    }
  }
  const rocks = rocksOf(map, g.R0, g.R);
  return {
    map,
    a,
    e: bounce(g.set),
    B,
    rocks,
    R: g.R,
    safe: Math.min(g.R, g.next || g.R),
    t: 0,
    done: false,
    events: [],
    K: (g.K || []).map(k => ({ x: k[0], z: k[1], r: RULES.bumperR })),
    I: (g.I || []).map(i => [...i]),
    H: [...(g.H || [])],
    w: g.w,
    Z: g.Z && g.Z[2] === 0 ? g.Z : null,
    M: g.M && B[g.M[1]]?.on ? g.M : null,
  };
}
// Rounded, because phones do not agree on the last digits of a sine
const AROUND = Array.from({ length: 24 }, (_, n) => [Math.cos(n * 0.2618), Math.sin(n * 0.2618)].map(v => Math.round(v * 1e4) / 1e4));
// Where a life ring throws you: the nearest clear spot that will still be ice after the next melt.
function haven(s, b) {
  const m = { ...s.map, hole: s.map.hole && s.map.hole + 0.5 };
  let best = null,
    bd = 1e9;
  for (const gap of [0.25, 0, -9]) {
    for (let r = 0; r < s.safe; r += 0.3)
      for (let n = 0; n < 24; n++) {
        const x = AROUND[n][0] * r,
          z = AROUND[n][1] * r,
          d = (x - b.x) * (x - b.x) + (z - b.z) * (z - b.z);
        if (d >= bd || !onIce(m, s.safe * 0.88, x, z)) continue;
        if (
          s.rocks.some(k => (k.x - x) ** 2 + (k.z - z) ** 2 < (k.r + b.r + 0.1) ** 2) ||
          s.K.some(k => (k.x - x) ** 2 + (k.z - z) ** 2 < (k.r + b.r + 0.1) ** 2) ||
          s.B.some(q => q !== b && q.on && (q.x - x) ** 2 + (q.z - z) ** 2 < Math.max(0, q.r + b.r + gap) ** 2)
        )
          continue;
        bd = d;
        best = [x, z];
      }
    if (best) return best;
  }
  return [b.lx, b.lz];
}
function blast(s, b) {
  // everyone else's penguins nearby are thrown straight out from the middle
  b.boom = false;
  s.events.push({ k: 'blast', x: b.x, z: b.z, o: b.o });
  for (const q of s.B) {
    if (!q.on || q.ball || q.o === b.o) continue;
    let dx = q.x - b.x,
      dz = q.z - b.z;
    const d = Math.sqrt(dx * dx + dz * dz),
      reach = RULES.blastR + (q.r - RULES.penguinR);
    if (d > reach) continue;
    if (d < 0.01) {
      dx = 1;
      dz = 0;
    } else {
      dx /= d;
      dz /= d;
    }
    const f = (RULES.blastKick * (1.1 - (d / reach) * 0.65)) / q.m;
    q.vx += dx * f;
    q.vz += dz * f;
    q.hit = b.o;
    s.kick = true;
  }
}
export function step(s) {
  const { B, map, a } = s;
  let moving = false;
  s.kick = false;
  if (s.t === 0 && s.Z) {
    // the seal bursts up and scatters everyone nearby
    s.events.push({ k: 'seal', x: s.Z[0], z: s.Z[1] });
    for (const b of B) {
      let dx = b.x - s.Z[0],
        dz = b.z - s.Z[1];
      const d = Math.sqrt(dx * dx + dz * dz);
      if (!b.on || b.ball || d > RULES.sealR) continue;
      if (d < 0.01) {
        dx = 1;
        dz = 0;
      } else {
        dx /= d;
        dz /= d;
      }
      const f = (RULES.sealKick * (1.15 - (d / RULES.sealR) * 0.6)) / b.m;
      b.vx += dx * f;
      b.vz += dz * f;
    }
  }
  s.t += DT;
  for (const b of B) {
    if (!b.on) continue;
    const v = Math.sqrt(b.vx * b.vx + b.vz * b.vz);
    if (v > 0) {
      let gr = b.grip;
      const n = Math.max(0, v - a * gr * DT) / v;
      b.vx *= n;
      b.vz *= n;
      if (s.w && n > 0 && !b.stone) {
        b.vx += s.w[0] * DT;
        b.vz += s.w[1] * DT;
      }
      b.x += b.vx * DT;
      b.z += b.vz * DT;
      if (n > 0) moving = true;
    }
    if (b.boom && !(b.vx || b.vz)) blast(s, b);
  }
  for (let i = 0; i < B.length; i++) {
    const p = B[i];
    if (!p.on) continue;
    for (let j = i + 1; j < B.length; j++) {
      const q = B[j];
      if (!q.on || p.ghost || q.ghost) continue;
      let dx = q.x - p.x,
        dz = q.z - p.z;
      const rr = p.r + q.r,
        d2 = dx * dx + dz * dz;
      if (d2 >= rr * rr) continue;
      let d = Math.sqrt(d2),
        deep = rr - d;
      if (d < 1e-5) {
        dx = 1;
        dz = 0;
        d = 1;
      }
      if (deep > 0.002) moving = true; // still untangling, so not finished yet
      dx /= d;
      dz /= d;
      const w = 1 / p.m + 1 / q.m,
        o = Math.min(deep, 0.045) / w; // eased apart, never snapped
      p.x -= (dx * o) / p.m;
      p.z -= (dz * o) / p.m;
      q.x += (dx * o) / q.m;
      q.z += (dz * o) / q.m;
      const rv = (q.vx - p.vx) * dx + (q.vz - p.vz) * dz,
        into = p.vx * dx + p.vz * dz + q.vx * dx + q.vz * dz; // into: above 0 when p was the one doing the hitting
      if (rv < 0) {
        const J = (-(1 + s.e) * rv) / w;
        p.vx -= (J * dx) / p.m;
        p.vz -= (J * dz) / p.m;
        q.vx += (J * dx) / q.m;
        q.vz += (J * dz) / q.m;
        if (p.o !== q.o) {
          p.hit = q.o;
          q.hit = p.o;
        }
        if (p.o !== q.o) {
          if (p.boom) blast(s, p);
          if (q.boom) blast(s, q);
        }
        moving = true;
        s.events.push({ k: 'hit', a: p.i, b: q.i, x: (p.x + q.x) / 2, z: (p.z + q.z) / 2, f: -rv, hurt: into >= 0 ? q.i : p.i });
      }
    }
    for (const k of s.rocks) {
      let dx = p.x - k.x,
        dz = p.z - k.z;
      const rr = p.r + k.r,
        d2 = dx * dx + dz * dz;
      if (d2 >= rr * rr) continue;
      const d = Math.sqrt(d2) || 1;
      dx /= d;
      dz /= d;
      p.x = k.x + dx * rr;
      p.z = k.z + dz * rr;
      const vn = p.vx * dx + p.vz * dz;
      if (vn < 0) {
        p.vx -= (1 + s.e * 0.75) * vn * dx;
        p.vz -= (1 + s.e * 0.75) * vn * dz;
        s.events.push({ k: 'rock', a: p.i, x: k.x + dx * k.r, z: k.z + dz * k.r, f: -vn });
      }
    }
  }
  for (const b of B) {
    if (!b.on) continue;
    for (const k of s.K) {
      // rubber bumpers fling whatever hits them
      let dx = b.x - k.x,
        dz = b.z - k.z;
      const rr = b.r + k.r,
        d2 = dx * dx + dz * dz;
      if (d2 >= rr * rr) continue;
      const d = Math.sqrt(d2) || 1;
      dx /= d;
      dz /= d;
      b.x = k.x + dx * rr;
      b.z = k.z + dz * rr;
      const vn = b.vx * dx + b.vz * dz;
      if (vn < -0.05) {
        const out = Math.max(-vn * 1.25, 4.5);
        b.vx += (out - vn) * dx;
        b.vz += (out - vn) * dz;
        moving = true;
        s.events.push({ k: 'boing', a: b.i, x: k.x, z: k.z, f: out });
      }
    }
    if (!b.ball && (b.vx || b.vz))
      // sliding through a box always takes it; a new power replaces the old one
      for (let n = 0; n < s.I.length; n++) {
        const dx = b.x - s.I[n][1],
          dz = b.z - s.I[n][2],
          rr = b.r + RULES.itemR;
        if (dx * dx + dz * dz >= rr * rr) continue;
        if (s.I[n][0] === RING) b.ring = true;
        else s.H[b.i] = s.I[n][0];
        s.events.push({ k: 'pick', i: b.i, o: b.o, p: s.I[n][0], x: s.I[n][1], z: s.I[n][2] });
        s.I.splice(n, 1);
        break;
      }
  }
  for (const b of B) {
    if (!b.on) continue;
    const ok = onIce(map, s.R, b.x, b.z);
    if (b.fresh) {
      if (ok) b.fresh = false;
      else if (s.t > 1.5) b.on = false;
      continue;
    }
    if (ok) {
      b.lx = b.x;
      b.lz = b.z;
    } else if (b.ring && b.lx !== undefined) {
      const x = b.x,
        z = b.z;
      b.ring = false;
      [b.x, b.z] = haven(s, b);
      b.vx = b.vz = 0;
      b.m = 1e4;
      b.lx = b.x;
      b.lz = b.z;
      s.events.push({ k: 'save', b, x, z });
    } else {
      b.on = false;
      s.events.push({ k: 'fall', b, by: b.hit });
    }
  }
  if (s.M) {
    // a predator: stalks, then bites. Never takes anybody's last penguin
    const [k, i, at] = s.M,
      b = B[i];
    if (!s.stalk && s.t >= at - 1.15) {
      s.stalk = true;
      s.events.push({ k: 'stalk', i, beast: k });
    }
    if (s.t >= at) {
      s.M = null;
      const res = !b.on || !B.some(q => q !== b && !q.ball && q.on && q.o === b.o) ? 'miss' : b.stone ? 'stone' : b.ghost ? 'ghost' : 'eaten';
      if (res === 'eaten') {
        b.on = false;
        b.vx = b.vz = 0;
      }
      s.events.push({ k: 'maul', b, beast: k, res });
    }
  }
  if (!moving && !s.kick && !s.M && B.some(b => b.ghost)) {
    for (const b of B) b.ghost = false;
    return;
  } // a ghost stays a ghost until everybody has stopped, whether or not it moved itself; then anyone overlapping is eased apart
  if ((!moving && !s.kick && !s.M) || s.t > 7) s.done = true;
}
export function run(g) {
  const s = makeSim(g);
  while (!s.done) step(s);
  return s;
}

// ---- bots: try some launches in a rough simulation, keep the best one ------
export function botAim(g, i, tries = 16, alone = false) {
  const me = g.P[i],
    map = MAPS[g.set.map];
  let best = [0, 0],
    bs = -1e9;
  const tm = o => (g.set.team ? o % 2 : o),
    foes = g.P.filter(p => p[3] && tm(p[0]) !== tm(me[0]));
  for (let k = 0; k < tries; k++) {
    let dx, dz;
    if (k % 3 < 2 && foes.length) {
      const f = foes[(Math.random() * foes.length) | 0];
      dx = f[1] - me[1];
      dz = f[2] - me[2];
    } else {
      dx = -me[1];
      dz = -me[2];
    }
    const n = Math.sqrt(dx * dx + dz * dz) || 1,
      j = 0.22;
    const pw = RULES.launch * (k ? 0.3 + 0.7 * Math.random() : 0);
    const A = g.P.map(p => (alone ? 0 : [-p[1] * 0.3 * Math.random(), -p[2] * 0.3 * Math.random()]));
    A[i] = [(dx / n + (Math.random() - 0.5) * j) * pw, (dz / n + (Math.random() - 0.5) * j) * pw];
    const s = run({ ...g, A, S: [], U: [], M: null });
    let sc = Math.random() * 0.4;
    s.B.forEach((b, q) => {
      if (!g.P[q][3]) return;
      const safe = b.on && onIce(map, g.next, b.x, b.z);
      if (q === i) sc += safe ? 1.2 - Math.sqrt(b.x * b.x + b.z * b.z) / g.R : -5;
      else if (tm(b.o) === tm(me[0])) sc += safe ? 0 : -3;
      else sc += safe ? 0 : 3;
    });
    if (sc > bs) {
      bs = sc;
      best = A[i];
    }
  }
  return best;
}
