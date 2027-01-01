// The four maps of the Flipper Games and what is on them: rides, tunnels, thin ice, gadgets, the Yeti, wolves, Hide and Seek and the vote.
// Run: node tools/tests/lands.mjs
import { makeBrawl, step, active, chillBy, LEN, rim } from '../../js/brawl-sim.js';
import { LANDS, TRIALS, landOf, along, decide } from '../../js/brawl-maps.js';
import { nearby, holeOpen, isDark, cat } from '../../js/brawl-ride.js';
import { takeGun, RAR } from '../../js/brawl-gear.js';
import { YETI, howl } from '../../js/brawl-yeti.js';
import { COUNT, hiders } from '../../js/brawl-seek.js';
import { SHOW } from '../../js/brawl-games.js';
const GAMES = +(process.env.N || 3);
let bad = 0;
const ok = (c, m) => {
    if (!c) bad++;
    console.log(c ? 'ok  ' : 'FAIL', m);
  },
  rng = s => () => ((s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296),
  hyp = Math.hypot,
  all = Array.from({ length: 12 }, (_, i) => i),
  quiet = (map, o = {}) => {
    const s = makeBrawl({ mode: 'games', map, humans: all, rnd: rng(5), ...o });
    s.wait = 0;
    s.X = [];
    s.P.forEach((p, i) => Object.assign(p, { x: Math.cos(i) * 12, z: Math.sin(i) * 12, y: 0 }));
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
  tap = (s, i, o) => step(s, { [i]: { mx: 0, mz: 0, ...o } });
for (const id of [...LANDS, ...TRIALS]) {
  const L = landOf(id);
  ok(
    L.loot.length > 60 && L.hides.length > 30 && L.houses.length > 9,
    `${L.name}: ${L.houses.length} buildings, ${L.hides.length} hiding places, ${L.loot.length} finds`,
  );
  // every ride takes you from one end to the other and sets you down safely
  let n = 0;
  for (const [i, r] of L.rides.entries()) {
    if (r.loop) continue;
    const s = quiet(id),
      p = s.P[0],
      [x, z, y] = r.pts[0],
      [X, Z] = r.pts[r.pts.length - 1];
    Object.assign(p, { x, z, y });
    if (nearby(s, p)?.n !== i && nearby(s, p)?.k !== 'nest') continue;
    tap(s, 0, { hide: true });
    run(s, r.T + 1.2);
    if (!p.trip && hyp(p.x - X, p.z - Z) < 2.5 && hyp(p.x, p.z) < rim(s, p.x, p.z)) n++;
    else console.log('   ride', i, r.k, 'ended', p.x.toFixed(1), p.y.toFixed(1), p.z.toFixed(1), 'not', X, Z);
  }
  ok(n === L.rides.filter(r => !r.loop).length, `${L.name}: all ${n} rides arrive`);
}
{
  const s = quiet('harbor'),
    p = s.P[0],
    L = landOf('harbor'),
    i = L.hides.findIndex(h => h[2] === 'hole');
  Object.assign(p, { x: L.hides[i][0] + 0.8, z: L.hides[i][1] });
  tap(s, 0, { hide: true });
  run(s, 0.8);
  ok(p.nest === i, 'you can slip into a swim hole');
  tap(s, 0, { dash: true, mx: 1 });
  run(s, 2.4);
  ok(p.nest >= 0 && p.nest !== i && L.hides[p.nest][2] === 'hole', 'and swim to another');
  run(s, 9);
  ok(p.chill > 5, 'but the water is cold');
  const q = s.P[1],
    [x, z] = L.thin[0];
  Object.assign(q, { x, z, chill: 0 });
  const E = run(s, 2.4);
  ok(
    E.some(e => e.k === 'creak') && E.some(e => e.k === 'crack') && E.some(e => e.k === 'plunge') && q.nest >= 0,
    'thin ice creaks, cracks and drops you into the water',
  );
  ok(holeOpen(s, 0), 'and stays open for a while');
}
{
  const s = quiet('station'),
    p = s.P[0],
    [x, z] = landOf('station').button;
  Object.assign(p, { x, z: z - 0.6 });
  tap(s, 0, { hide: true });
  run(s, 0.1);
  ok(isDark(s), 'the switch puts the lights out');
  run(s, 24);
  ok(!isDark(s), 'and they come back');
  const c = cat(s),
    q = s.P[2];
  Object.assign(q, { x: c.x, z: c.z + 0.4, y: 0, chill: 0 });
  ok(
    run(s, 0.4).some(e => e.k === 'flat' && e.i === 2),
    'the snowcat flattens whoever is in its way',
  );
}
{
  const s = quiet('valley'),
    [p, q] = s.P;
  takeGun(s, p, 'shotgun');
  takeGun(s, p, 'bazooka', 2);
  ok(p.gun === 'bazooka' && p.gun2 === 'shotgun' && p.gunR === 2 && p.gunN > 3 * 1.5, 'two weapons, and a golden one holds more');
  tap(s, 0, { swap: true });
  ok(p.gun === 'shotgun' && p.gun2 === 'bazooka', 'a tap swaps them');
  takeGun(s, p, 'katana', 1);
  run(s, 0.1);
  ok(p.gun === 'katana' && s.X.some(c => c.k === 'shotgun' && c.u), 'a third one leaves the one in hand behind');
  Object.assign(p, { x: 20, z: 0, y: 0, gad: 'mine', gadN: 2 });
  tap(s, 0, { gad: true });
  Object.assign(p, { x: 26 });
  Object.assign(q, { x: 20.2, z: 0, y: 0, chill: 0, safe: 0 });
  ok(run(s, 1.6).some(e => e.k === 'unlay' && e.how === 'boom') && q.chill > 20, 'a mine goes off under a rival');
  Object.assign(p, { gad: 'wallkit', gadN: 1, yaw: 0, aim: null });
  tap(s, 0, { gad: true });
  ok(s.D.some(d => d.k === 'wallkit') && s.wall.some(w => w.gid) && !p.gad, 'a snow wall stands where you put it');
  Object.assign(p, { x: 0, z: 22, y: 0, gun: 'harpoon', gunN: 6 });
  Object.assign(q, { x: 7, z: 22, y: 0, chill: 0, safe: 0, stun: 0, nest: -1 });
  tap(s, 0, { fire: [1, 0] });
  run(s, 0.7);
  ok(hyp(p.x - q.x, p.z - q.z) < 5, `the harpoon reels them in (${hyp(p.x - q.x, p.z - q.z).toFixed(1)} m away)`);
}
{
  const s = quiet('valley'),
    p = s.P[0];
  s.P.forEach(q => (q.safe = 999));
  s.clock = LEN.games - YETI - 0.1;
  run(s, 1);
  ok(s.den && s.W.some(w => w.big), 'the Yeti wakes up beside its chest');
  s.W = [];
  Object.assign(p, { x: s.den.x + 1, z: s.den.z, y: 0 });
  const n = s.X.length,
    E = run(s, 3);
  ok(E.some(e => e.k === 'chest') && s.X.length >= n && [...s.X, p].some(c => c.r === 2 || c.gunR === 2), 'and the chest holds golden loot');
  s.clock = LEN.games - SHOW - 0.1;
  ok(
    run(s, 0.5).some(e => e.k === 'showdown'),
    'the showdown is announced',
  );
  const q = s.P[4];
  Object.assign(q, { back: true, safe: 0 });
  chillBy(s, q, 2000);
  run(s, 3);
  ok(q.out && howl(s, q) && q.wolf > 0 && !active(q), 'whoever is out can come back as a wolf');
  run(s, 1.1); // it needs a moment to find its paws
  const [v] = s.P.filter(active);
  Object.assign(v, { x: q.x + 1.6, z: q.z, y: 0, safe: 0, chill: 0 });
  ok(
    run(s, 0.6, { 4: { mx: 0, mz: 0, fire: [1, 0] } }).some(e => e.k === 'bite' && e.i === v.i),
    'and bite',
  );
}
{
  const s = quiet('valley'),
    p = s.P[0],
    n = landOf('valley').hides.findIndex(h => h[2] === 'barrel' && h[3] < 0);
  const [x, z] = landOf('valley').hides[n];
  Object.assign(p, { x: x + 0.9, z });
  tap(s, 0, { hide: true });
  run(s, 1);
  const quietly = !run(s, 12).some(e => e.k === 'rattle' && e.far),
    then = run(s, 8).some(e => e.k === 'rattle' && e.far);
  ok(p.nest === n && quietly && then, 'sitting still too long gives you away');
}
{
  let hid = 0,
    found = 0;
  for (let n = 0; n < GAMES * 2; n++) {
    const s = makeBrawl({ mode: 'seek', map: LANDS[n % 4], humans: [], rnd: rng(n + 3), seed: 0.1 + n * 0.13 });
    ok(s.P.filter(p => p.team === 0).length === 2 && hiders(s).length === 10, 'two hunt, ten hide');
    let t = 0,
      early = false;
    while (!s.done && t++ < 60 * 230) {
      step(s, {});
      if (s.wait <= 0 && 172 - s.clock < COUNT - 1 && hiders(s).length < 10) early = true;
      s.events.length = 0;
    }
    ok(s.done && !early && s.winner >= 0, `Hide and Seek ends (${s.won ? 'hiders' : 'hunters'} win, ${hiders(s).length} never found)`);
    s.won ? hid++ : found++;
  }
  console.log('    hiders', hid, 'hunters', found);
}
for (const map of [...LANDS, ...TRIALS])
  for (let n = 0; n < GAMES; n++) {
    const s = makeBrawl({ mode: 'games', map, uv: n % 2 === 1, pairs: n === 2, humans: [], rnd: rng(n + 11), seed: 0.05 + n * 0.21 });
    let t = 0,
      out = 0;
    while (!s.done && t++ < 60 * 420) {
      step(s, {});
      s.events.length = 0;
      for (const p of s.P) if (!Number.isFinite(p.x + p.y + p.z) || (!p.trip && !p.out && hyp(p.x, p.z) > rim(s, p.x, p.z) + 0.5)) out++;
    }
    ok(s.done && !out, `${landOf(map).name}: a whole match in ${Math.round(t / 60 - 14.6)} s`);
  }
ok(
  decide(['harbor', 'harbor', 'valley']) === 'harbor' &&
    LANDS.includes(decide(['random'])) &&
    LANDS.includes(decide([])) &&
    ['valley', 'village'].includes(decide(['valley', 'village', 'nonsense'])),
  'the vote is counted fairly',
);
ok(
  along(
    [
      [0, 0, 0],
      [10, 0, 0],
    ],
    0.5,
  )[0] === 5 && RAR.length === 3,
  'odds and ends',
);
{
  // a parachute is over once you stand on something, a roof as much as the snow
  const s = quiet('station'),
    p = s.P[0],
    r = landOf('station').tops[0];
  Object.assign(p, { x: r.x, z: r.z, y: r.y + 3, vy: 0, chute: true });
  run(s, 3);
  ok(!p.chute && Math.abs(p.y - r.y) < 0.1, `down on a roof, and the parachute is gone (${p.y.toFixed(1)} m up)`);
}
console.log(bad ? bad + ' wrong' : 'all good');
process.exit(bad ? 1 : 0);
