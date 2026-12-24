// The Flipper Games: hiding, searching, pairs, the storm, and whole matches with bots. Run: node tools/tests/flipper.mjs
import { makeBrawl, step, alive, active, seen, LEN, WEAPONS } from '../../js/brawl-sim.js';
import { zone, VALLEY, hide, elapsed } from '../../js/brawl-games.js';
import { inside, turn } from '../../js/brawl-maps.js';
import * as X from '../../js/brawl-extra.js';
import { chillBy, standing } from '../../js/brawl-sim.js';
const GAMES = +(process.env.N || 5); // matches of each kind
let bad = 0;
const ok = (c, m) => {
    if (!c) bad++;
    console.log(c ? 'ok  ' : 'FAIL', m);
  },
  rng = s => () => ((s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296),
  hyp = Math.hypot,
  all = Array.from({ length: 12 }, (_, i) => i),
  quiet = (o = {}) => {
    const s = makeBrawl({ mode: 'games', humans: all, rnd: rng(5), ...o });
    s.wait = 0;
    s.X = [];
    s.P.forEach((p, i) => Object.assign(p, { x: 0, z: 9 + i * 0.01, y: 0 }));
    s.P.slice(2).forEach((p, i) => Object.assign(p, { x: -20 + i * 4, z: -6 }));
    return s;
  },
  run = (s, n, I = {}) => {
    const E = [];
    for (let i = 0; i < n * 60; i++) {
      step(s, I);
      E.push(...s.events.splice(0));
    }
    return E;
  },
  press = (s, i) => step(s, { [i]: { mx: 0, mz: 0, hide: true } });
{
  // knocked out early: one more go, without the gear. After that, out is out
  const s = quiet(),
    a = s.P[0];
  a.gun = 'minigun';
  chillBy(s, a, 200);
  ok(a.again > 0 && standing(a) && !a.place, 'an early knockout is not the end');
  const E = run(s, 13);
  ok(E.some(e => e.k === 'dropin') && active(a) && !a.gun && a.back, 'you drop back in with nothing');
  ok(a.y < 0.1 && inside(VALLEY, a.x, a.z) < 0, 'and land in the open');
  a.safe = 0;
  chillBy(s, a, 200);
  ok(!(a.again > 0) && a.place > 0, 'the second time counts');
  ok(!X.give(s, 1, 'c', 2) && !X.give(s, 0, 'c', 0), 'only somebody who is out can send cocoa, and only to somebody standing');
  run(s, 3);
  const n = s.X.length;
  ok(X.give(s, 0, 'c', 1) && s.X.length === n + 1 && !X.give(s, 0, 'c', 1), 'one cocoa at a time');
  X.give(s, 0, 'v', 2);
  ok(X.wanted(s, { z: 0, r: 20 }, 12) && !X.wanted(s, { z: 0, r: 20 }, -12), 'the crate goes where the votes are');
}
{
  const s = quiet();
  s.clock = LEN.games - 95;
  chillBy(s, s.P[3], 200);
  ok(!(s.P[3].again > 0) && s.P[3].place > 0, 'no second chance after a minute and a half');
  s.P[5].kills = 3;
  const E = run(s, 0.1);
  ok(s.bounty === 5 && E.some(e => e.k === 'bounty' && e.i === 5), 'the leader has a price on their head');
  s.P[5].safe = 0;
  chillBy(s, s.P[5], 200);
  ok(
    s.X.some(c => c.k === 'vest'),
    'and pays out when they fall',
  );
}
for (const [k, f] of [
  [
    'avalanche',
    s => {
      const z = X.slide(s).z,
        [a, b, c] = s.P;
      Object.assign(a, { x: 0, z, chill: 0 });
      Object.assign(b, { x: 3, z, chill: 0, dug: true, air: 14 });
      Object.assign(c, { x: 0, z: z + X.BAND + 4, chill: 0 });
      run(s, 9);
      return a.chill > 5 && b.chill < 1 && c.chill < 1;
    },
  ],
  [
    'whiteout',
    s => {
      run(s, 0.1);
      Object.assign(s.P[0], { x: 20, z: 20 });
      Object.assign(s.P[1], { x: 20, z: 28 });
      const far = seen(s.P[0], s.P[1]);
      s.P[1].z = 24;
      return !far && seen(s.P[0], s.P[1]);
    },
  ],
  ['fish', s => run(s, 10) && s.X.some(c => c.k === 'herring')],
  ['pack', s => run(s, 1) && s.W.length === 6],
]) {
  const s = quiet({ seed: Array.from({ length: 400 }, (_, i) => i / 400).find(q => X.twistOf({ seed: q, round: 1 }) === k) });
  s.packN = 2;
  s.clock = LEN.games - X.TWIST - 0.01;
  ok(f(s), `surprise: ${k}`);
}
{
  // the storm: rings inside rings, in play, and not always in the same place
  const ends = [];
  let nested = true,
    land = true;
  for (let k = 0; k < 60; k++) {
    const s = { seed: k / 60 + 0.003, wait: 0, clock: 0 };
    let last = null;
    for (const e of [0, 113, 181, 241, 291, 335]) {
      const Z = zone(s, e);
      if (last && hyp(Z.x - last.x, Z.z - last.z) > last.r - Z.r + 0.01) nested = false;
      if (hyp(Z.x, Z.z) > VALLEY.reach(Z.x, Z.z) - 4) land = false;
      last = Z;
    }
    ends.push(last);
  }
  const far = ends.filter(Z => hyp(Z.x, Z.z) > 18).length;
  ok(nested, 'each ring lies inside the last');
  ok(land, 'rings stay on the ground');
  ok(far > 35, `the end is usually well away from the wreck (${far} of 60)`);
}
{
  const s = quiet(),
    [a, b] = s.P;
  Object.assign(a, { x: 12, z: -16 });
  Object.assign(b, { x: 12, z: -20 });
  step(s);
  ok(seen(b, a), 'out in the open you are seen');
  press(s, 0);
  run(s, 0.3);
  ok(a.dug && !seen(b, a), 'burrowed, you are not');
  const x0 = a.x;
  run(s, 1, { 0: { mx: 1, mz: 0 } });
  ok(a.x - x0 > 1 && a.x - x0 < 3, `you can crawl under the snow (${(a.x - x0).toFixed(1)} m in a second)`);
  const E = run(s, 15);
  ok(!a.dug && E.some(e => e.k === 'gasp'), 'but not for ever');
}
{
  const hits = under => {
    const s = quiet(),
      [a, b] = s.P;
    Object.assign(a, { x: 12, z: -16, ammo: 3 });
    Object.assign(b, { x: 12, z: -20 });
    if (under) press(s, 0);
    run(s, 0.3);
    step(s, { 0: { mx: 0, mz: 0, fire: [0, -1] } });
    run(s, 0.7);
    return b.chill;
  };
  const n = hits(false),
    m = hits(true);
  ok(m > n * 1.4 && n > 0, `an ambush hits harder (${n.toFixed(0)} to ${m.toFixed(0)})`);
}
{
  const s = quiet(),
    [a, b, c] = s.P,
    n = VALLEY.hides.findIndex(h => h[2] === 'snowman'),
    [x, z] = VALLEY.hides[n];
  Object.assign(a, { x: x + 1, z });
  Object.assign(b, { x: x - 6, z });
  press(s, 0);
  run(s, 0.7);
  ok(a.nest === n && !seen(b, a), 'you can get inside a snowman');
  Object.assign(b, { x: x - 1.2, z });
  const E = run(s, 3);
  ok(
    E.some(e => e.k === 'rattle' && e.n === n),
    'it rattles when somebody walks past',
  );
  press(s, 1);
  const F = run(s, 0.7);
  ok(a.nest < 0 && F.some(e => e.k === 'found') && a.stun >= 0, 'looking inside finds you');
}
{
  const h = VALLEY.houses[1],
    s = quiet(),
    [a, b] = s.P;
  Object.assign(a, { x: h.x, z: h.z });
  const [X, Z] = turn(h, 0.4, h.hw + 5);
  Object.assign(b, { x: X, z: Z });
  run(s, 0.1);
  ok(a.house === 1 && !seen(b, a) && seen(a, b), 'indoors you see out, but nobody sees in');
  let through = 0;
  for (let k = 0; k < 40; k++) {
    const t = quiet(),
      p = t.P[0],
      q = k * 0.157;
    Object.assign(p, { x: h.x + Math.cos(q), z: h.z + Math.sin(q) });
    for (let i = 0; i < 120; i++) {
      step(t, { 0: { mx: Math.cos(q), mz: Math.sin(q), dash: i % 30 === 0 } });
      if (inside(VALLEY, p.x, p.z) < 0) {
        if (!h.doors.some(d => Math.min(hyp(d[0] - p.x, d[1] - p.z), hyp(d[2] - p.x, d[3] - p.z)) < 1.9)) through++;
        break;
      }
    }
  }
  ok(!through, `the only way out is a door (${through} walked through walls)`);
}
for (const uv of [false, true]) {
  const s = quiet({ pairs: true, uv }),
    [a, b, c] = s.P;
  ok(a.team === b.team && b.team !== c.team, 'pairs share a team');
  Object.assign(a, { x: 12, z: -16, chill: 99, hp: 2 });
  Object.assign(b, { x: 12, z: -26 });
  Object.assign(c, { x: 12, z: -11, ammo: 3 });
  const shoot = () => {
    c.ammo = 3;
    a.chill = 99;
    a.safe = 0;
    a.x = 12;
    a.z = -16;
    Object.assign(c, { x: 12, z: -11, vx: 0, vz: 0, cool: 0, dashC: 0 });
    for (let i = 0; i < 36; i++) step(s, { 2: { mx: 0, mz: 0, charge: true } });
    step(s, { 2: { mx: 0, mz: 0, fire: [0, -1] } });
    run(s, 0.6);
  };
  shoot();
  ok(a.down && a.frozen && !a.out, 'the first knockout only freezes you');
  Object.assign(b, { x: a.x + 1, z: a.z });
  run(s, 3.4);
  ok(active(a) && a.saved, 'a partner thaws you out');
  Object.assign(b, { x: 12, z: -26 });
  shoot();
  ok(!a.down && (a.frozen || a.out), 'but only once');
}
for (const [uv, pairs, skill] of [
  [0, 0, 1],
  [1, 0, 1],
  [0, 1, 1],
  [1, 1, 2],
]) {
  const T = [],
    dist = [],
    n = {},
    how = {};
  let t0 = process.hrtime.bigint(),
    ticks = 0,
    hid = 0,
    stuck = 0,
    late = 0;
  for (let k = 0; k < GAMES; k++) {
    const s = makeBrawl({ mode: 'games', humans: [], rnd: rng(k * 91 + 7), uv: !!uv, pairs: !!pairs, skill, seed: (k * 0.137) % 1 }),
      was = s.P.map(p => [p.x, p.z]);
    let i = 0;
    for (; i < 430 * 60 && !s.over; i++) {
      step(s);
      ticks++;
      for (const e of s.events.splice(0)) {
        n[e.k] = (n[e.k] || 0) + 1;
        if (e.k === 'kill') how[e.how] = (how[e.how] || 0) + 1;
      }
      if (i % 60 === 0) hid += s.P.filter(p => alive(p) && (p.dug || p.nest >= 0)).length;
      if (i % 900 === 899)
        s.P.forEach((p, q) => {
          if (active(p) && !(p.nest >= 0) && !p.dug && hyp(p.x - was[q][0], p.z - was[q][1]) < 0.4) {
            stuck++;
            if (process.env.V)
              console.log(
                'stuck',
                p.x.toFixed(1),
                p.z.toFixed(1),
                'house',
                p.house,
                JSON.stringify(p.brain.go),
                'at',
                elapsed(s) | 0,
                'target',
                p.brain.target,
                p.gun,
              );
          }
          was[q] = [p.x, p.z];
        });
      if (elapsed(s) > 200 && elapsed(s) < 200.02) late += s.P.filter(active).length;
    }
    ok(s.over, `match ${k} ends`) || 0;
    T.push(Math.round(elapsed(s)));
    dist.push(s.P[s.winner] ? Math.round(hyp(s.P[s.winner].x, s.P[s.winner].z)) : -1);
    const st = s.P.map(p => p.place);
    if (st.some(q => !q)) ok(false, 'everybody has a place ' + st);
    if (pairs && s.P.some(p => p.team === s.won && p.place !== 1)) ok(false, 'both partners win');
  }
  const ms = Number(process.hrtime.bigint() - t0) / 1e6 / ticks;
  console.log(
    uv ? 'ultra' : 'snow',
    pairs ? 'pairs' : 'solo',
    'length',
    T.join(' '),
    '| won at',
    dist.join(' '),
    '| alive at 3:20',
    (late / GAMES).toFixed(1),
    '| hidden per second',
    (hid / (ticks / 60)).toFixed(2),
    '| stuck',
    stuck,
    '| ms a tick',
    ms.toFixed(3),
  );
  console.log(
    '   ',
    JSON.stringify(
      Object.fromEntries(
        [
          'dig',
          'climb',
          'found',
          'rattle',
          'ambush',
          'gasp',
          'take',
          'drop',
          'freeze',
          'kill',
          'burst',
          'bite',
          'yelp',
          'pact',
          'split',
          'wolves',
        ].map(k => [k, +((n[k] || 0) / GAMES).toFixed(1)]),
      ),
    ),
    JSON.stringify(how),
  );
}
console.log(bad ? bad + ' wrong' : 'all good');
process.exit(bad ? 1 : 0);
