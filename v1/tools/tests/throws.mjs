// Snowballs: a tap is a quick one, a hold goes further and hits harder, and all of them fly in an arc that the dots on screen tell
// the truth about. Run: node --experimental-default-type=module tools/tests/throws.mjs
import { makeBrawl, step, power, flight, arc, TUNE } from '../../js/brawl-sim.js';
import { landOf, turn } from '../../js/brawl-maps.js';
let bad = 0;
const ok = (what, yes, n = '') => (console.log(yes ? 'ok  ' : 'BAD ', what, n), yes || bad++);
const hyp = Math.hypot,
  set = (map = 'bay', mode = 'dm') => {
    const s = makeBrawl({ mode, map, humans: Array.from({ length: 12 }, (_, i) => i), rnd: () => 0.5, seed: 0.5 });
    s.wait = 0;
    s.C.length = s.banks.length = 0;
    if (mode === 'games') s.L.length = 0;
    s.P.forEach((p, i) => Object.assign(p, { bot: false, ...(mode === 'games' ? { x: 15 + (i % 4) * 2, z: 38 + (i >> 2) * 2 } : { x: 60, z: 60 }), y: 0, vx: 0, vz: 0, safe: 0, hp: 140, chill: 0 }));
    return s;
  };
const T = [0, 0.05, 0.14, 0.2, 0.3, 0.4, 0.5, 0.59, 0.7, 1.2, 3];
const W = T.map(t => power(t));
ok(
  'every tap is the same quick throw',
  W.slice(0, 3).every(w => w.v === TUNE.quick.v && w.chill === TUNE.quick.chill && w.r === TUNE.quick.r),
);
ok(
  'a longer hold is never weaker, up to full strength',
  W.slice(1, 8).every((w, i) => w.r >= W[i].r && w.chill >= W[i].chill && w.v >= W[i].v),
);
ok('it stays at full strength when held on', W[9].chill === TUNE.full.chill && W[10].chill === TUNE.full.chill && W[10].r === TUNE.full.r);
ok('let go on the gold ring it is the best of all', W[8].perfect && W[8].chill > W[9].chill && W[8].r >= W[9].r);
console.log(
  '     hold, reach, speed, cold:',
  T.map((t, i) => `${t}s ${W[i].r.toFixed(0)}m ${W[i].v.toFixed(0)}m/s ${W[i].chill.toFixed(0)}`).join(' | '),
);
// thrown at nobody: how far, how high, and is the drawn line the real one
{
  const far = [],
    top = [],
    off = [];
  for (const t of [0.05, 0.25, 0.4, 0.55, 0.7]) {
    const s = set('valley', 'games'),
      p = s.P[0];
    s.T.length = 0;
    s.T.push([500, 500, 0.1]);
    for (let i = 0; i < 60; i++) {
      step(s, {});
      s.L.length = s.X.length = 0; // nothing to pick up
    }
    Object.assign(p, { x: 0, z: 8, y: 0, vx: 0, vz: 0, gun: null, ammo: 1, cool: 0, nest: -1 });
    const line = flight(s, p, Math.PI, power(t, true)).L;
    let b = null,
      y = 0,
      last,
      worst = 0;
    for (let i = 0; i < 200; i++) {
      s.L.length = s.X.length = 0;
      step(s, {
        0: i < Math.round(t * 60) ? { mx: 0, mz: 0, charge: true } : i === Math.round(t * 60) ? { mx: 0, mz: 0, fire: [0, -1] } : { mx: 0, mz: 0 },
      });
      b = s.B[0];
      if (!b) {
        if (last) break;
        continue;
      }
      last = [b.x, b.y, b.z];
      y = Math.max(y, b.y);
      if (b.y > 0.1) worst = Math.max(worst, Math.min(...line.slice(1).map((q, k) => seg(line[k], q, last))));
    }
    far.push(8 - last[2]);
    top.push(y);
    off.push(worst);
  }
  function seg(a, b, p) {
    const d = [0, 1, 2].map(i => b[i] - a[i]),
      l = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1,
      u = Math.max(0, Math.min(1, [0, 1, 2].reduce((n, i) => n + (p[i] - a[i]) * d[i], 0) / l));
    return hyp(...[0, 1, 2].map(i => a[i] + d[i] * u - p[i]));
  }
  ok(
    'each longer hold lands further off',
    far.every((d, i) => !i || d > far[i - 1] + 0.3),
    far.map(d => d.toFixed(1) + ' m').join(', '),
  );
  ok(
    'and flies in a higher arc',
    top.every((d, i) => !i || d > top[i - 1]) && top[0] > 1.15 && top[4] > 1.9,
    top.map(d => d.toFixed(2) + ' m').join(', '),
  );
  ok('the dots show the way it really flies', Math.max(...off) < 0.12, 'off by at most ' + Math.max(...off).toFixed(2) + ' m');
}
// at a rival: it comes down on them, and strength decides the cold
{
  const cold = [];
  let miss = 0,
    n = 0,
    slow = 0;
  for (const t of [0.02, 0.3, 0.45, 0.7])
    for (const d of [2, 4, 6, 8, 10, 12, 15]) {
      if (d > power(t).r) continue;
      const s = set(),
        [p, q] = s.P;
      Object.assign(p, { x: 0, z: 7.5 });
      Object.assign(q, { x: 0, z: 7.5 - d });
      let i = 0;
      const h = Math.max(1, Math.round(t * 60));
      for (; i < 150 && !q.chill; i++)
        step(s, { 0: i < h ? { mx: 0, mz: 0, charge: true } : i === h ? { mx: 0, mz: 0, fire: [0, -1] } : { mx: 0, mz: 0 } });
      n++;
      if (!q.chill) miss++;
      if (d === 6) cold.push(q.chill);
      if (d === 8 && t === 0.02) slow = i / 60;
    }
  ok('aimed at a rival in reach it comes down on them, near or far', !miss, `${n - miss} of ${n}`);
  ok(
    'the harder the throw, the colder the hit',
    cold.every((c, i) => !i || c > cold[i - 1] + 3),
    cold.map(c => c.toFixed(0)).join(', '),
  );
  // no faster than this: somebody 6 m away with their back turned has to get 0.3 s of warning (SB-03 in close.mjs)
  ok('a tap hits somebody 8 m away within 0.45 s of the press', slow && slow <= 0.45, slow.toFixed(2) + ' s');
}
// under a roof
{
  let hit = 0,
    n = 0;
  for (const map of ['valley', 'village', 'station2', 'harbor2']) {
    const s = set(map, 'games'),
      L = landOf(map);
    for (const h of L.houses.filter(h => h.hu > 4))
      for (const t of [0, 0.4, 0.7]) {
        const [x, z] = turn(h, -h.hu + 1, 0),
          p = Object.assign(s.P[0], { x, z, y: 0 }),
          f = arc(s, p, h.a + Math.PI / 2, power(t, true));
        n++;
        if (f.vy > 0 && f.y0 + f.vy ** 2 / (2 * f.g) > 2.0) hit++;
      }
  }
  ok('indoors it is thrown under the ceiling', !hit, `${n - hit} of ${n}`);
}
// the left thumb
{
  const s = set(),
    p = s.P[0];
  Object.assign(p, { x: 0, z: 5 });
  for (let i = 0; i < 30; i++) step(s, { 0: { mx: 0, mz: 0, charge: true } });
  step(s, { 0: { mx: 0, mz: 0, quick: true, fire: [0, -1] } });
  ok('the left button throws a quick one, however long the right one was held', s.B[0]?.chill === TUNE.quick.chill && !p.chg);
  const a = set(),
    q = a.P[0];
  Object.assign(q, { x: 0, z: 5 });
  for (let i = 0; i < 30; i++) step(a, { 0: { mx: 0, mz: 0, charge: true } });
  step(a, { 0: { mx: 0, mz: 0, cancel: true } });
  ok('calling a throw off costs no snowball', !a.B.length && q.ammo === 3 && q.chg === 0);
}
console.log(bad ? bad + ' bad' : 'all good');
process.exit(bad ? 1 : 0);
