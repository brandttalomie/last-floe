// Plays whole Snowbrawl matches with bots and checks the rules, alone and across several pretend phones. Run: node tools/tests/brawl.mjs
import { makeBrawl, step, round, fire, fake, mash, alive, active, has, TUNE, WEAPONS, MAPS, LEN, zamboni } from '../../js/brawl-sim.js';
let bad = 0;
const ok = (c, m) => {
    if (!c) {
      bad++;
      console.log('FAIL', m);
    }
  },
  rng = s => () => ((s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296);
const quiet = (o = {}) => {
    const s = makeBrawl({ humans: [0, 1, 2, 3, 4, 5], rnd: rng(5), ...o });
    s.wait = 0;
    s.crateT = 1e9;
    s.X = [];
    s.C = [];
    return s;
  },
  run = (s, n, I) => {
    const E = [];
    for (let i = 0; i < n * 60; i++) {
      step(s, I);
      E.push(...s.events.splice(0));
    }
    return E;
  };
const hold = (s, i, t, aim) => {
    for (let n = 0; n < Math.round(t * 60); n++) step(s, { [i]: { mx: 0, mz: 0, charge: true } });
    step(s, { [i]: { mx: 0, mz: 0, fire: aim } });
  },
  reset = b => {
    b.x = 0;
    b.z = -1;
    b.vx = b.vz = 0;
  },
  duel = o => {
    const s = quiet(o),
      [a, b] = s.P;
    a.x = 0;
    a.z = 4;
    b.x = 0;
    b.z = -1;
    return [s, a, b];
  };
{
  const hits = t => {
      const [s, a, b] = duel();
      let n = 0;
      while (!b.frozen && n < 12) {
        reset(b);
        a.ammo = 3;
        a.x = 0;
        a.z = 4;
        hold(s, 0, t, [0, -1]);
        run(s, 0.7);
        n++;
      }
      return n;
    },
    q = hits(0.05),
    f = hits(1),
    p = hits(0.6);
  console.log('throws to freeze: quick', q, 'full', f, 'perfect', p);
  ok(p === 2 && f === 3 && q === 5, 'charging pays off');
}
const incoming = (s, b, I) => {
  const E = [];
  let used = false;
  for (let i = 0; i < 60; i++) {
    const near = !used && s.B[0] && Math.abs(s.B[0].z - b.z) < 2.4;
    if (near) used = true;
    step(s, near ? { 1: I } : {});
    E.push(...s.events.splice(0));
  }
  return E;
};
{
  const [s, a, b] = duel();
  hold(s, 0, 0.3, [0, -1]);
  ok(incoming(s, b, { mx: 1, mz: 0, dash: true }).some(e => e.k === 'dodge') && b.chill === 0, 'a well timed slide dodges');
}
{
  const [s, a, b] = duel();
  b.ammo = 1;
  hold(s, 0, 0.6, [0, -1]);
  const E = incoming(s, b, { mx: 0, mz: 0, dash: true });
  ok(E.some(e => e.k === 'catch' && e.lv === 1) && b.chill === 0 && b.ammo >= 2, 'standing still and sliding catches');
  fire(s, b, 0, 1);
  const v = Math.hypot(s.B[0].vx, s.B[0].vz);
  ok(v > TUNE.perfect.v && s.B[0].lv === 1, 'a caught ball goes back faster');
  a.vx = a.vz = 0;
  let c;
  for (let i = 0; i < 40; i++) {
    step(s, i === 5 ? { 0: { mx: 0, mz: 0, dash: true } } : {});
    c ||= s.events.splice(0).find(e => e.k === 'catch');
  }
  ok(c?.lv === 2, 'rallies climb');
}
{
  const [s, a, b] = duel();
  hold(s, 0, 0.6, [0, -1]);
  step(s);
  step(s, { 1: { mx: 0, mz: 0, dash: true } });
}
{
  const [s, a] = duel();
  for (let i = 0; i < 20; i++) step(s, { 0: { mx: 0, mz: 0, charge: true } });
  s.events = [];
  step(s, { 0: { mx: 0, mz: 0, cancel: true } });
  ok(s.events.some(e => e.k === 'fake') && a.ammo === 3 && !s.B.length, 'a fake keeps the snowball');
}
{
  const [s, a, b] = duel();
  s.C = [{ x: 0, z: 1.5, a: 0, h: 3, h0: 3, w: 0, i: 0 }];
  hold(s, 0, 1, [0, -1]);
  run(s, 1);
  ok(b.chill === 0 && s.C[0].h === 2, 'walls stop snowballs');
}
{
  let bad2 = 0,
    n = 0;
  for (const h of [2, 3])
    for (const t of [0.05, 0.3, 0.6, 1])
      for (let d = 1.2; d < 5; d += 0.4) {
        const [s, a, b] = duel();
        b.z = 4 - Math.min(6, d + 1.2);
        s.C = [{ x: 0, z: 4 - d, a: 0, h, h0: h, w: 0, i: 0 }];
        if (d + 1.2 > 5.6 && t < 0.1) continue;
        hold(s, 0, t, [0, -1]);
        run(s, 0.8);
        n++;
        if (b.chill > 0 !== (h === 2)) bad2++;
      }
  ok(!bad2, 'the aim lane tells the truth about walls: ' + bad2 + ' of ' + n + ' wrong');
}
{
  const s = quiet();
  s.C = [0, 1, 2].map(i => ({ x: (i - 1) * 0.78, z: 0, a: 0, h: 3, h0: 3, w: 0, i }));
  const a = s.P[0];
  a.x = -1.1;
  a.z = 1;
  let lo = 9;
  for (let i = 0; i < 26; i++) {
    step(s, { 0: { mx: 0.7, mz: -0.7 } });
    if (i > 12 && a.x < 1) lo = Math.min(lo, a.vx);
  }
  ok(lo > 3, 'sliding along a wall is smooth');
}
{
  const [s, a, b] = duel(),
    m = s.P[3];
  b.frozen = true;
  b.ice = 26;
  m.x = 1;
  m.z = -1.6;
  ok(
    run(s, 2.2).some(e => e.k === 'burst' && e.by === 3),
    'a teammate thaws',
  );
  ok(active(b), 'back in the fight');
}
{
  const s = quiet(),
    [a, b] = s.P;
  b.frozen = true;
  b.ice = 26;
  b.x = 7.2;
  b.z = 0;
  a.x = 5.4;
  a.z = 0;
  s.P[3].x = -3;
  const E = run(s, 2, { 0: { mx: 1, mz: 0, dash: true } });
  ok(E.some(e => e.k === 'shove') && E.some(e => e.k === 'kill' && e.how === 'sea' && e.by === 0) && b.dead, 'shove a block off the ice');
}
for (const map in MAPS) {
  const s = quiet({ map }),
    a = s.P[0];
  run(s, 6, { 0: { mx: 1, mz: 0 } });
  ok(alive(a), map + ': nobody just walks off the edge');
}
{
  const s = quiet({ map: 'rink' }),
    [a, b] = s.P;
  b.frozen = true;
  b.ice = 26;
  b.x = 7.6;
  a.x = 5.9;
  a.z = b.z = 0;
  b.vx = 20;
  s.clock = LEN.freeze - 40;
  run(s, 0.8);
  ok(alive(b), 'boards keep blocks in');
}
{
  const s = quiet({ map: 'rink' }),
    a = s.P[0];
  s.clock = LEN.freeze - 8.05;
  a.x = 0;
  a.z = 0;
  const E = run(s, 5);
  ok(
    E.some(e => e.k === 'flat' && e.i === 0),
    'the Zamboni flattens',
  );
  ok(a.chill > 0 && !a.dead, 'but only hurts pride');
  const f = quiet({ map: 'rink' }),
    q = f.P[1];
  f.clock = LEN.freeze - 8.05;
  q.frozen = true;
  q.ice = 26;
  q.x = q.z = 0;
  q.lastBy = 0;
  ok(
    run(f, 5).some(e => e.k === 'kill' && e.how === 'flat' && e.by === 0),
    'and crushes blocks',
  );
}
{
  const s = quiet({ map: 'ship' }),
    [a, b] = s.P,
    [x, z] = MAPS.ship.cannons[0];
  a.x = x + 0.9;
  a.z = z;
  b.x = x;
  b.z = z - 7;
  step(s);
  ok(a.cannon === 0, 'cannon in reach');
  fire(s, a, 0, -1);
  ok(
    s.B.some(q => q.k === 'cannon'),
    'cannon fires',
  );
  run(s, 0.8);
  ok(b.chill >= 65, 'cannonballs hurt');
  ok(s.cn[0] > 0, 'and reloads');
}
{
  const [s, a] = duel();
  a.pows = [
    { k: 'triple', t: 9 },
    { k: 'giant', n: 3 },
  ];
  fire(s, a, 0, -1);
  ok(s.B.filter(b => b.k === 'giant').length === 3 && has(a, 'giant').n === 2, 'power-ups stack: three boulders');
}
{
  const s = quiet({ mode: 'fish' }),
    a = s.P[0];
  s.fishT = 1e9;
  s.P.forEach((p, i) => {
    p.x = i * 1.4 - 4;
    p.z = p.team ? -8 : 8;
  });
  s.fish = Array.from({ length: 10 }, (_, i) => ({ id: i, x: a.x, z: a.z, t: 1 }));
  let E = run(s, 0.2);
  ok(a.fish === 10 && E.some(e => e.k === 'lead'), 'ten fish start the countdown');
  a.chill = 99;
  a.frozen = true;
  a.ice = 26;
  run(s, 0.1);
  ok(a.fish === 0 && s.fish.length === 10 && s.lead === -1, 'freezing spills them');
  a.frozen = false;
  a.dead = false;
  s.fish = [];
  a.fish = 10;
  E = run(s, 13);
  ok(
    E.some(e => e.k === 'over' && e.w === 0),
    'holding on wins',
  );
}
for (const w of Object.keys(WEAPONS))
  for (const iced of [0, 1]) {
    const s = quiet({ uv: true }),
      [a, b] = s.P;
    s.P.forEach((p, i) => {
      if (i > 1) {
        p.x = i * 1.5 - 5;
        p.z = p.team ? -9.5 : 9.5;
      }
    });
    a.gun = w;
    a.gunN = WEAPONS[w].n;
    if (iced) {
      b.frozen = true;
      b.ice = 26;
    }
    let dead = 0;
    for (let i = 0; i < 60 * 6 && !dead; i++) {
      a.x = a.z = a.y = 0;
      a.vx = a.vz = a.stun = a.kb = 0;
      if (!b.dead) {
        b.x = WEAPONS[w].melee ? 1.2 : 3;
        b.z = 0;
      }
      step(s, { 0: { mx: 0, mz: 0, fire: [b.x - a.x, b.z] } });
      for (const e of s.events.splice(0)) {
        if (e.k === 'kill' && e.i === 1) dead = e.how;
        if (e.k === 'burst') dead = 'melted';
      }
    }
    ok(dead, w + (iced ? ' on a block' : '') + ' does its job');
  }
const play = (o, N = 14) => {
  let W = [0, 0, 0],
    T = 0,
    K = {},
    rounds = 0,
    C = {};
  for (let g = 0; g < N; g++) {
    const s = makeBrawl({ humans: [], rnd: rng(g * 77 + 1), skill: 1, ...o });
    let n = 0;
    for (;;) {
      step(s);
      n++;
      for (const e of s.events.splice(0)) {
        C[e.k] = (C[e.k] || 0) + 1;
        if (e.k === 'kill') K[e.how] = (K[e.how] || 0) + 1;
        if (e.k === 'over') W[e.w < 0 ? 2 : e.w]++;
      }
      if (!s.P.every(p => [p.x, p.z, p.y, p.vx, p.hp].every(Number.isFinite))) {
        ok(false, 'a number went bad');
        break;
      }
      if (s.done) {
        T += s.t - 7.4;
        rounds++;
        if (s.match) break;
        round(s);
      }
      if (n > 72000) {
        ok(false, 'never ended ' + JSON.stringify(o));
        break;
      }
    }
  }
  console.log(
    (o.map + ' ' + o.mode + (o.uv ? ' ultra' : '')).padEnd(18),
    'wins',
    W.join('/').padEnd(8),
    'secs per round',
    (T / rounds).toFixed(0).padStart(4),
    ' per round: freezes',
    ((C.freeze || 0) / rounds).toFixed(1),
    'catches',
    ((C.catch || 0) / rounds).toFixed(1),
    'dodges',
    ((C.dodge || 0) / rounds).toFixed(1),
    JSON.stringify(K),
  );
};
if (!process.argv.includes('quick'))
  for (const map in MAPS) if (!MAPS[map].only) for (const mode of ['freeze', 'dm', 'fish']) for (const uv of [false, true]) play({ map, mode, uv });
// Finishing somebody off: only when frozen and close, nothing else can touch either of them, and the last one of a match is staged
{
  const setup = o => {
    const [s, a, b] = duel({ mode: 'dm', ...o });
    b.z = 2.6;
    b.safe = 0;
    return [s, a, b];
  };
  let [s, a, b] = setup();
  run(s, 0.1, { 0: { mx: 0, mz: 0, finish: true } });
  ok(!(a.exec > 0), 'cannot finish somebody who is still up');
  Object.assign(b, { chill: 100, frozen: true, paid: true, ice: 26 });
  const E = run(s, 0.1, { 0: { mx: 0, mz: 0, finish: true } });
  ok(a.exec > 0 && b.doom > 0 && E.some(e => e.k === 'exec'), 'finish starts');
  s.B.push({ id: 1, by: 3, team: 1, k: 'snow', x: a.x, z: a.z - 1, y: 1, vx: 0, vz: 15, vy: 0, g: 6, r: 0.2, t: 0, chill: 55 });
  const F = run(s, 1.4, {});
  ok(
    a.chill === 0 && b.dead && F.some(e => e.k === 'kill' && e.how[0] === 'x' && e.by === 0) && a.fins === 1,
    'finish lands, and the one doing it is safe',
  );
  ok(s.score[0] === 0, 'a finish after the freeze already scored does not score twice');
  run(s, 2.6, {});
  ok(!b.dead, 'back soon after');
  [s, a, b] = setup({ uv: true });
  a.gun = 'katana';
  Object.assign(b, { chill: 100, frozen: true, ice: 26 });
  ok(
    run(s, 1.5, { 0: { mx: 0, mz: 0, finish: true } }).some(e => e.how === 'xkatana' && e.k === 'kill'),
    'the weapon decides how',
  );
  [s, a, b] = setup();
  s.score = [TUNE.target - 1, 0];
  b.chill = 99;
  s.B.push({ id: 2, by: 0, team: 0, k: 'snow', x: 0, z: 3.8, y: 1, vx: 0, vz: -19, vy: 0, g: 6, r: 0.2, t: 0, chill: 36 });
  const L = run(s, 3, {});
  ok(L.some(e => e.k === 'over') && s.fin?.v === 1 && L.some(e => e.k === 'kill' && e.i === 1), 'the last one of the match is finished off');
}
// Cold and health add up in ultra violence, and a hard throw dead center counts for more
{
  const [s, a, b] = duel({ mode: 'dm', uv: true });
  b.safe = 0;
  s.B.push({ id: 1, by: 0, team: 0, k: 'snow', x: 0, z: 0, y: 1, vx: 0, vz: -19, vy: 0, g: 6, r: 0.2, t: 0, chill: 36 });
  const E = run(s, 0.2, {});
  ok(E.some(e => e.k === 'hit' && e.head) && b.hp < TUNE.hp && b.chill > 40, 'headshot, and it hurts');
}
// The Flipper Games: whole matches between bots, with and without ultra violence
{
  const S = await import('../../js/brawl-sim.js'),
    F = await import('../../js/brawl-games.js');
  let q = 5;
  const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;
  for (const uv of [false, true])
    for (let n = 0; n < 3; n++) {
      const g = S.makeBrawl({ mode: 'games', uv, humans: [], rnd });
      let t = 0,
        first = 0,
        out = 0,
        early = 0;
      while (!g.done && t < 420 * 60) {
        S.step(g, {});
        t++;
        for (const e of g.events.splice(0)) if (e.k === 'gone' && !first) first = g.t;
        for (const p of g.P) {
          if (!Number.isFinite(p.x)) out++;
          else if (!p.trip && Math.hypot(p.x, p.z) > F.reach(p.x, p.z) + 0.2) out++;
        }
        if (g.t < 14 && g.P.some(p => !S.active(p))) early++;
      }
      const places = g.P.map(p => p.place).sort((a, b) => a - b);
      if (!g.done || out || early || g.winner < 0 || places[0] !== 1 || places[1] < 2 || first < 14.6) {
        bad++;
        console.log('FAIL flipper games', uv, g.done, out, early, places.join());
      }
    }
  console.log('flipper games played');
}
console.log(bad ? bad + ' failed' : 'all good');
process.exit(bad ? 1 : 0);
