// The rules half of what Flipper Games playtest 1 asked for: FG-01, 03, 04, 06, 07 and 09. The picture half is flipsee.mjs.
// Run: node --experimental-default-type=module tools/tests/flipfix.mjs   (V=1 prints every weapon)
import { makeBrawl, step, WEAPONS, TUNE, sight, offer, label } from '../../js/brawl-sim.js';
import { LAND } from '../../js/brawl-games.js';
import { inside, LANDS, TRIALS } from '../../js/brawl-maps.js';
const hyp = Math.hypot,
  all = [...Array(12).keys()],
  rng = s => () => ((s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296);
let bad = 0;
const ok = (c, m, x = '') => {
    if (!c) bad++;
    console.log(c ? 'ok  ' : 'FAIL', m, x);
  },
  set = (o = {}) => {
    const s = makeBrawl({ mode: 'games', map: 'station', humans: all, rnd: rng(o.n || 5), seed: 0.31, ...o });
    s.wait = 0;
    s.X = [];
    s.clock = 300;
    s.P.forEach((p, i) => Object.assign(p, { x: -20 + i * 3, z: -25, y: 0, safe: 0 }));
    return s;
  },
  // an open place at least r clear of everything
  open = r => {
    for (let q = 6; q < 40; q += 0.5)
      for (let a = 0; a < 6.28; a += 0.2) {
        const x = Math.sin(a) * q,
          z = Math.cos(a) * q;
        if (LAND.reach(x, z) > q + r && LAND.houses.every(h => hyp(h.x - x, h.z - z) > h.r + r) && LAND.trees?.every?.(t => hyp(t[0] - x, t[1] - z) > r) !== false)
          return [x, z];
      }
  };
// ---- FG-01: one full load, all of it landing, knocks out a rival with full health and no vest
for (const uv of [true, false]) {
  const out = [],
    need = {};
  for (const k of Object.keys(WEAPONS))
    for (const r of [0, 2]) {
      const W = WEAPONS[k],
        n = W.n * [1, 1.35, 1.7][r],
        D = W.melee ? 1.2 : k === 'flame' ? 2 : k === 'grenade' || k === 'harpoon' ? 4 : 2.5;
      let win = 0,
        use = 0,
        shots = 0;
      for (let t = 0; t < 3; t++) {
        const s = set({ uv, n: 5 + t * 31 }),
          [a, b] = s.P,
          hold = () => {
            Object.assign(a, { x: 3, z: 9, y: 0, vx: 0, vz: 0, chill: 0, hp: TUNE.hp, kb: 0, stun: 0, trip: null });
            Object.assign(b, { x: 3, z: 9 + D, y: 0, vx: 0, vz: 0, vy: 0, safe: 0, kb: 0, trip: null });
            s.clock = 300;
            s.X = [];
            s.events.length = 0;
          },
          down = () => b.frozen || b.dead || b.again > 0;
        Object.assign(a, { gun: k, gunR: r, gunN: n, mags: {} });
        for (let i = 0; i < 2400 && a.gun === k && !down(); i++) {
          hold();
          step(s, i > 5 && a.cool <= 0 && !(a.reT > 0) ? { 0: { mx: 0, mz: 0, ads: true, aim: [0, D], fire: [0, D] } } : {});
          if (s.events.some(e => e.k === 'fire' && e.i === 0)) shots++;
        }
        const left = a.gun === k ? a.gunN / n : 0;
        for (let i = 0; i < 120 && !down(); i++) hold(), step(s, {});
        win += down();
        use += 1 - left;
      }
      if (!r) need[k] = use / 3;
      if (win < 3) out.push(k + (r ? ' (golden)' : ''));
      if (process.env.V) console.log(uv ? 'uv  ' : 'snow', k, r ? 'golden' : 'plain ', `${win}/3`, `${Math.round((use / 3) * 100)}% of a load, ${(shots / 3).toFixed(0)} shots`);
    }
  ok(!out.length, `FG-01 a full load finishes an unhurt rival, ${uv ? 'ultra violence' : 'snowballs only'}`, out.join(', '));
}
// ---- FG-03: sent off from every doorway, nobody stands still
{
  const slow = {};
  let tries = 0,
    stuck = 0;
  for (const map of [...LANDS, ...TRIALS]) {
    set({ map });
    const D = LAND.houses.flatMap(h => h.doors);
    slow[map] = [0, 0];
    for (const d of D)
      for (const side of [-1, 1]) {
        const s = set({ map, n: 9 }),
          p = s.P[0],
          [x, z] = side < 0 ? [d[2], d[3]] : d; // d: a step outside, then a step inside
        s.P.slice(1).forEach(q => Object.assign(q, { out: q.i > 1, x: 0, z: 0, nest: -1 }));
        Object.assign(s.P[1], { x: -x, z: -z, dug: true, air: 14, safe: 99 });
        Object.assign(p, { x, z, bot: true });
        p.brain = { t: 0, mx: 0, mz: 0, side: 1, st: 0 };
        let still = 0,
          worst = 0,
          lx = p.x,
          lz = p.z;
        for (let i = 0; i < 60 * 8; i++) {
          step(s, {});
          s.clock = 300;
          s.events.length = 0;
          Object.assign(s.P[1], { dug: true, air: 14, chill: 0, x: -x, z: -z });
          if (hyp(p.x - lx, p.z - lz) > 0.35 || p.nest >= 0 || p.dug || p.look > 0 || p.trip) {
            still = 0;
            lx = p.x;
            lz = p.z;
          } else worst = Math.max(worst, ++still / 60);
        }
        tries++;
        slow[map][1]++;
        if (worst > 2) {
          stuck++;
          slow[map][0]++;
          if (process.env.V) console.log('  still', map, worst.toFixed(1), 's at', p.x.toFixed(1), p.z.toFixed(1), JSON.stringify(p.brain.go));
        }
      }
  }
  ok(tries > 50 && !stuck, 'FG-03 no bot stands still at a doorway', `${stuck} of ${tries} ${JSON.stringify(slow)}`);
}
// ---- FG-04: hit from far away, a bot does something about it: it shoots back, gets behind something, or is somewhere else than it would have been
for (const D of [24, 32, 40]) {
  let n = 0,
    did = 0;
  for (let t = 0; t < 40; t++) {
    const go = hit => {
      const s = set({ map: ['station', 'valley'][t % 2], n: t * 13 + 3 }),
        [a, p, c] = s.P,
        an = t * 0.7;
      for (let q = 0; q < 200; q++) {
        const x = Math.sin(q * 2.4) * (4 + q * 0.12),
          z = Math.cos(q * 2.4) * (4 + q * 0.12),
          X = x + Math.sin(an) * D,
          Z = z + Math.cos(an) * D;
        if (inside(LAND, x, z) >= 0 || inside(LAND, X, Z) >= 0 || LAND.reach(X, Z) < hyp(X, Z) + 1 || LAND.reach(x, z) < hyp(x, z) + 2) continue;
        s.P.slice(3).forEach(q => (q.out = true));
        Object.assign(a, { x: X, z: Z });
        Object.assign(p, { x, z, bot: true, gun: [null, 'rifle', 'sniper', 'shotgun'][t % 4], gunN: 30, gunR: 0 });
        p.brain = { t: 0, mx: 0, mz: 0, side: 1, st: 1 };
        let shot = false;
        for (let i = 0; i < 150; i++) {
          if (hit && i >= 30 && (i - 30) % 78 === 0) {
            p.chill += 9;
            p.lastBy = 0;
          }
          step(s, {});
          s.clock = 300;
          Object.assign(c, { dug: true, air: 14, chill: 0, x: -X * 0.9, z: -Z * 0.9 }); // somebody else, far from both, so the match goes on
          for (const e of s.events.splice(0)) if (e.k === 'shot' && e.i === 1) shot = true;
        }
        return [p.x, p.z, shot, !!p.brain.dive && !!sight(s, X, Z, p.x, p.z, 1.2)];
      }
    };
    const A = go(true),
      B = A && go(false);
    if (!A) continue;
    n++;
    if (hyp(A[0] - B[0], A[1] - B[1]) > 1.5 || (A[2] && !B[2]) || A[3]) did++;
    else if (process.env.V) console.log('  no', D, t, A, B);
  }
  ok(n > 15 && did >= n * 0.9, `FG-04 shot at from ${D} m, they react`, `${did} of ${n}`);
}
// ---- FG-06: blades and blasts stop at a wall and pass an open doorway
{
  let thru = 0,
    n = 0,
    door = 0,
    m = 0,
    boom = 0,
    bn = 0;
  for (const map of [...LANDS, ...TRIALS]) {
    set({ map });
    const walls = LAND.houses.flatMap(h => (h.walls || []).filter(w => !w.open && !w.low && w.hu > 1).slice(0, 2)).slice(0, 5),
      doors = LAND.houses.flatMap(h => h.doors).slice(0, 6);
    for (const k of ['katana', 'mackerel', 'saw']) {
      const hit = (x, z, ux, uz, g) => {
        const s = set({ map, uv: true }),
          [a, b] = s.P;
        Object.assign(a, { x: x - ux * g, z: z - uz * g, gun: k, gunN: 7, yaw: Math.atan2(ux, uz) });
        Object.assign(b, { x: x + ux * g, z: z + uz * g });
        step(s, { 0: { mx: 0, mz: 0, aim: [ux, uz], fire: [ux, uz] } });
        return b.hp < TUNE.hp;
      };
      for (const w of walls) {
        n++;
        thru += hit(w.x, w.z, Math.sin(w.a), Math.cos(w.a), 0.72);
      }
      for (const d of doors) {
        const l = hyp(d[2] - d[0], d[3] - d[1]);
        m++;
        door += hit((d[0] + d[2]) / 2, (d[1] + d[3]) / 2, (d[2] - d[0]) / l, (d[3] - d[1]) / l, 0.6);
      }
    }
    for (const w of walls) {
      const s = set({ map, uv: true }),
        [a, b] = s.P,
        ux = Math.sin(w.a),
        uz = Math.cos(w.a);
      Object.assign(a, { x: w.x - ux * 4, z: w.z - uz * 4, gun: 'bazooka', gunN: 3, yaw: Math.atan2(ux, uz) });
      Object.assign(b, { x: w.x + ux * 0.8, z: w.z + uz * 0.8 });
      let pop = 0;
      step(s, { 0: { mx: 0, mz: 0, aim: [ux, uz], fire: [ux, uz] } });
      for (let i = 0; i < 60; i++) {
        step(s, {});
        pop += s.events.splice(0).some(e => e.k === 'boom');
        Object.assign(b, { x: w.x + ux * 0.8, z: w.z + uz * 0.8 });
      }
      if (pop) bn++, (boom += b.hp < TUNE.hp);
    }
  }
  ok(n >= 20 && !thru, 'FG-06 no blade goes through a wall', `${thru} of ${n}`);
  ok(m >= 20 && door === m, 'FG-06 blades still reach through an open doorway', `${door} of ${m}`);
  ok(bn >= 5 && !boom, 'FG-06 no blast goes through a wall', `${boom} of ${bn}`);
}
// ---- FG-07: the knockout says which weapon did it
{
  const wrong = [];
  for (const uv of [false, true])
    for (const k of Object.keys(WEAPONS)) {
      const W = WEAPONS[k],
        D = W.melee ? 1.2 : k === 'flame' ? 2 : k === 'grenade' || k === 'harpoon' ? 4 : 2.5,
        s = set({ uv }),
        [a, b] = s.P;
      let w;
      Object.assign(a, { gun: k, gunN: W.n, mags: {} });
      for (let i = 0; i < 2600 && w === undefined; i++) {
        Object.assign(a, { x: 3, z: 9, vx: 0, vz: 0, chill: 0, hp: TUNE.hp, stun: 0, trip: null });
        Object.assign(b, { x: 3, z: 9 + D, y: 0, vx: 0, vz: 0, safe: 0, trip: null });
        s.clock = 300;
        if (!b.dead && !b.frozen && i < 6) (b.chill = 60), (b.hp = 40);
        step(s, a.gun === k && a.cool <= 0 && !(a.reT > 0) ? { 0: { mx: 0, mz: 0, ads: true, aim: [0, D], fire: [0, D] } } : {});
        for (const e of s.events.splice(0)) if ((e.k === 'freeze' || e.k === 'kill') && e.i === 1) w = e.w || { burn: 'flame', hook: 'harpoon' }[e.how] || null;
      }
      if (w !== k) wrong.push(`${k}: ${w}`);
    }
  const s = set(),
    [a, b] = s.P;
  let w;
  Object.assign(a, { x: 3, z: 9, ammo: 3 });
  Object.assign(b, { x: 3, z: 12, chill: 95 });
  step(s, { 0: { mx: 0, mz: 0, fire: [0, 1] } });
  for (let i = 0; i < 40; i++) {
    step(s, {});
    for (const e of s.events.splice(0)) if (e.k === 'freeze') w = e.w;
  }
  if (w !== null) wrong.push('snowball: ' + w);
  ok(!wrong.length, 'FG-07 the right weapon gets the credit', wrong.join(', '));
}
// ---- FG-09: a third weapon can be taken on purpose, and does not swap itself back
{
  const s = set(),
    p = s.P[0],
    c = { k: 'shotgun', x: 3, z: 9, t: 1 },
    go = (n, o = {}) => {
      for (let i = 0; i < n; i++) step(s, { 0: { mx: 0, mz: 0, ...o } });
    };
  Object.assign(p, { x: 3, z: 9, gun: 'sniper', gunN: 9, gunR: 0, gun2: 'rifle', gun2N: 72, gun2R: 0 });
  s.X = [c];
  go(60);
  ok(p.gun === 'sniper' && offer(s, p) === c, 'FG-09 with both flippers full it offers instead of deciding', label(s, offer(s, p)?.k || 'cocoa'));
  go(1, { take: true });
  ok(p.gun === 'shotgun' && p.gun2 === 'rifle' && s.X.some(q => q.k === 'sniper'), 'FG-09 Take swaps it for the one you are holding');
  const d = s.X.find(q => q.k === 'sniper');
  go(110);
  Object.assign(p, { x: d.x, z: d.z, vx: 0, vz: 0 });
  go(30);
  ok(p.gun === 'shotgun' && offer(s, p)?.k === 'sniper', 'FG-09 walking over the old one does not take it back by itself');
  go(1, { take: true });
  ok(p.gun === 'sniper', 'FG-09 but you can');
  // somebody else's phone: it asks the host
  const h = set();
  h.host = false;
  h.net = true;
  const q = h.P[0];
  Object.assign(q, { x: 3, z: 9, gun: 'sniper', gunN: 9, gun2: 'rifle', gun2N: 72 });
  h.X = [{ ...c }];
  step(h, { 0: { mx: 0, mz: 0, take: true } });
  ok(h.out.some(m => m[0] === 't') && q.gun === 'sniper', 'FG-09 a guest asks the host for it');
}
console.log(bad ? `${bad} failed` : 'all good');
process.exit(bad ? 1 : 0);
