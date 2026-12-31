// The snow, the crew and the physics, without a picture: node check.mjs
import assert from 'node:assert/strict';
import { Snow, N, SPAN, DX, RIM, FLOOR, LOAD } from './snow.mjs';
import { Crew, HEIGHTS } from './crew.mjs';
import { makePhysics } from './physics.mjs';
const DICE = +(process.argv[2] || 7);
let a = DICE; // another number: other dice
Math.random = () => ((a = (a * 16807) % 2147483647) / 2147483647);
const out = {},
  START = [[0, 2.8, Math.PI], [-2.9, -1.7, 0.7], [3.3, -1.7, -0.7]];
const make = () => {
  const s = new Snow(),
    said = [],
    c = new Crew(s, START, (k, v) => k === 'say' && said.push(v));
  return { s, c, said, mass: s.total(), run: (secs, until = () => false) => { let t = 0; for (; t < secs && !until(); t += 1 / 60) c.tick(1 / 60); return t; } };
};
const same = (q, what) => assert(Math.abs(q.s.total() - q.mass - (q.s.fallen || 0)) < 2e-3, `${what}: ${(q.s.total() - q.mass).toFixed(4)} m3 of snow appeared or vanished`);
const top = (s, x, z, r = 0.3) => { let m = -9; for (let i = -4; i < 5; i++) for (let j = -4; j < 5; j++) m = Math.max(m, s.sample(x + (i * r) / 4, z + (j * r) / 4)); return m; };
// walls and towers reach the height that was asked for, in reasonable time, out of snow dug close by
for (const [name, H] of Object.entries(HEIGHTS)) {
  for (const kind of ['wall', 'tower']) {
    const q = make(),
      g = q.s.sample(0, -1, q.s.base);
    kind === 'wall' ? q.c.wall(-1.8, -1, 1.8, -1, H) : q.c.tower(0, -1, H);
    const t = q.run(120, () => !q.c.busy && !q.c.air.length),
      got = q.s.sample(0, -1) - g;
    assert(!q.c.busy, `${name} ${kind} not finished after ${t.toFixed(0)} s`);
    assert(got > H * 0.95, `${name} ${kind} is ${got.toFixed(2)} m high, wanted ${H}: ${q.said}`);
    assert(t < 45, `${name} ${kind} took ${t.toFixed(0)} s`);
    q.run(3);
    assert(q.s.sample(0, -1) - g > H * 0.95, name + ' ' + kind + ' sagged');
    if (kind === 'wall') {
      // upright: from full height to half within 40 cm
      let w = 0;
      while (q.s.sample(0, -1 + w) - g > H / 2 && q.s.pack[q.s.at(0, -1 + w)] > 0.5) w += 0.02; // the wall, not what lies loose against it
      assert(w < 0.65, `${name} wall is ${(w * 2).toFixed(2)} m thick half way up`);
    }
    for (const m of q.c.men) assert(q.s.pack[q.s.at(m.x, m.z)] < 0.5, `${name} ${kind}: penguin ${m.n} ended up on it`);
    same(q, name + ' ' + kind);
    out[`${name} ${kind}`] = `${got.toFixed(2)} m in ${t.toFixed(0)} s`;
  }
}
// by hand: scoop until full, then pack it on one spot. One load must stand taller than a penguin
{
  const q = make(),
    g = q.s.sample(1, 0);
  for (let i = 0; i < 8; i++) q.c.order('scoop', -1.6 + (i % 4) * 0.5, 0.6 + (i > 3) * 0.6, i > 0);
  q.run(30, () => !q.c.me.orders.length && !q.c.me.act && !q.c.me.path);
  assert(q.s.carried > LOAD * 0.95, 'eight scoops do not fill the flippers: ' + q.s.carried);
  assert(q.s.sample(-1.6, 0.6) < q.s.sample(-1.6, 0.6, q.s.base) - 0.25, 'the hole is shallow');
  for (let i = 0; i < 6; i++) q.c.order('pack', 1, 0, i > 0);
  const t = q.run(30, () => !q.c.me.orders.length && !q.c.me.act && !q.c.air.length);
  out['one load by hand'] = (top(q.s, 1, 0) - g).toFixed(2) + ' m';
  assert(top(q.s, 1, 0) - g > 1.4, 'a full load packed on one spot is only ' + (top(q.s, 1, 0) - g).toFixed(2) + ' m');
  // a bite out of it comes away again
  const was = q.s.sample(1, 0);
  q.c.order('scoop', 1, 0);
  q.run(10);
  assert(q.s.sample(1, 0) < was - 0.2, 'packed snow cannot be scooped');
  same(q, 'by hand');
}
// round a wall, not through it or stuck at it
{
  const q = make();
  q.c.wall(-2, 0.5, 2, 0.5, 2.4);
  q.run(60, () => !q.c.busy);
  q.c.order('walk', 0, 1.8), q.run(20);
  q.c.order('walk', 0, -1.4);
  let inWall = 0;
  q.run(25, () => ((inWall += q.s.pack[q.s.at(q.c.me.x, q.c.me.z)] > 0.5 && q.c.me.y > 1), !q.c.me.orders.length && !q.c.me.path));
  assert(Math.hypot(q.c.me.x, q.c.me.z + 1.4) < 0.3, `did not get round the wall: ${q.c.me.x.toFixed(1)}, ${q.c.me.z.toFixed(1)}`);
  assert.equal(inWall, 0);
}
// the whole fort, over and over: nobody gets stuck behind anybody else
{
  const times = [];
  for (let n = 0; n < 8; n++) {
    a = 7919 * (n + 1) + DICE;
    const q = make();
    for (const x of [-3.1, 3.1]) q.c.tower(x, -3.6, 3.23);
    q.c.wall(-3.1, -3.6, 3.1, -3.6, 2.4);
    for (const x of [-3.1, 3.1]) q.c.wall(x, -3.6, x, 0.1, 1.9);
    times.push(q.run(200, () => !q.c.busy));
    same(q, 'fort');
  }
  assert(Math.max(...times) < 110, 'the crew got stuck: ' + times.map(t => t.toFixed(0)));
  out.forts = times.map(t => Math.round(t)).join(', ') + ' s';
}
// what review 1 found (51 out of 100), each with the limit it asked for
{
  // SL-01: from anywhere on what has been built, open ground can be reached. SL-03: digging beside a wall does not bring it down
  const q = make();
  q.c.tower(-3, -3, 2.4), q.c.wall(-3, -3, 3, -3, 1.2), q.c.wall(3, -3, 3, 1, 3.8);
  q.run(120, () => !q.c.busy);
  for (let i = 0; i < 8; i++) (q.s.carried = 0.16), q.s.deposit(0.2 * i, 0.5 + 0.1 * i), (q.mass += 0.16);
  const was = top(q.s, 3, -1),
    built = [...q.s.h.keys()].filter(k => q.s.h[k] - q.s.base[k] > 0.3);
  let stuck = 0;
  for (let i = 0; i < 200; i++) {
    const k = built[(Math.random() * built.length) | 0],
      m = q.c.me;
    Object.assign(m, { x: (k % N) * DX - SPAN / 2, z: Math.floor(k / N) * DX - SPAN / 2, y: q.s.h[k], path: null, act: null, orders: [] });
    const g = [[-6, 5], [6, 5], [0, 6]][i % 3];
    q.c.order('walk', ...g);
    q.run(12, () => !m.orders.length && !m.path);
    stuck += Math.hypot(m.x - g[0], m.z - g[1]) > 0.4;
  }
  assert.equal(stuck, 0, stuck + ' of 200 walks off a wall did not arrive');
  for (const d of [0.95, 1.2, 1.5]) for (let i = 0; i < 4; i++) q.s.dig(3 - d, -2 + i, 0.12);
  assert(was - top(q.s, 3, -1) < 0.02, 'digging beside a wall lowered it');
  // SL-09: quick taps are kept
  const f = make();
  for (let i = 0; i < 5; i++) f.c.order('scoop', -1 + i * 0.4, 1, true);
  f.run(15, () => !f.c.me.orders.length && !f.c.me.act);
  assert(f.s.carried > 0.55, 'five quick scoops gave ' + f.s.carried);
}
// the ice: nothing to dig there, but a wall can stand on it, of snow that was carried over
{
  const q = make(),
    on = [2.7, -1.5];
  assert(q.s.onIce(...on));
  assert.equal(q.s.scoop(...on), 0, 'snow came out of the ice');
  let ice = 0;
  for (let k = 0; k < N * N; k++) ice += q.s.low[k] > -0.03;
  assert(ice / N / N > 0.15 && ice / N / N < 0.35);
  q.c.wall(1.6, -1.5, 3.8, -1.5, 2.4);
  const t = q.run(90, () => !q.c.busy);
  assert(q.s.sample(...on) > 2.3, 'no wall on the ice: ' + q.s.sample(...on));
  out['tall wall on the ice'] = t.toFixed(0) + ' s';
  same(q, 'ice');
  // knocked down it is loose snow again, and can be used
  const had = q.s.supply();
  q.c.order('smash', ...on);
  q.run(14);
  assert(q.s.sample(...on) < 1.6, 'it still stands: ' + q.s.sample(...on).toFixed(2));
  assert(q.s.supply() > had + 0.01, 'the snow did not come back');
  same(q, 'knocked down');
  // a blizzard fills up what was dug, and leaves the ice bare
  const low = q.s.supply(),
    bare = () => { let n = 0; for (let x = -7; x < 7; x += 0.1) for (let z = -7; z < 7; z += 0.1) n += q.s.onIce(x, z); return n; },
    ice0 = bare();
  for (let i = 0; i < 60 * 150; i++) q.s.fall(1 / 60, 1);
  assert(q.s.supply() > low + 0.02, `a blizzard brought nothing: ${low} ${q.s.supply()}`);
  assert(bare() >= ice0 * 0.99, `the ice was snowed under: ${ice0} ${bare()}`);
  same(q, 'blizzard');
}
// how much there is: about seven giant walls of 4 m, and the meter runs down to nothing with it
{
  const q = make();
  let n = 0;
  for (const [x, z] of [[-4, -5], [-4, -2], [1, -4.6], [2, 2], [-4, 1], [4, 5], [0, 6], [2, -1], [5, 2.6], [-5, 6]]) {
    const j = q.c.wall(x - 2, z, x + 2, z, 3.8);
    if (!j) continue;
    q.run(300, () => !q.c.busy);
    n += 1 - j.missing() / j.volume;
  }
  assert(n > 5.5 && n < 9, n + ' giant walls');
  assert(q.s.supply() < 0.08, 'the meter says ' + q.s.supply() + ' and nothing can be dug');
  out.giantWalls = +n.toFixed(1);
}
// what review 3 found (71 out of 100). SL3-01: a low wall is climbed whichever way it runs. SL3-08: the price is what it takes
{
  let up = 0;
  for (let n = 0; n < 30; n++) {
    const q = make(),
      w = n * 0.41,
      x = -3 + (n % 5) * 1.4,
      z = -4 + (n % 4) * 2.2,
      X = x + Math.cos(w) * ((n % 5) - 2) * 0.3,
      Z = z + Math.sin(w) * ((n % 5) - 2) * 0.3;
    q.c.wall(x - Math.cos(w) * 1.3, z - Math.sin(w) * 1.3, x + Math.cos(w) * 1.3, z + Math.sin(w) * 1.3, 1.2);
    q.run(60, () => !q.c.busy);
    q.c.order('walk', X, Z);
    q.run(15, () => !q.c.me.orders.length && !q.c.me.act && !q.c.me.path);
    up += q.s.pack[q.s.at(q.c.me.x, q.c.me.z)] > 0.5 && Math.hypot(q.c.me.x - X, q.c.me.z - Z) < 0.5;
  }
  assert(up >= 29, `climbed ${up} of 30 low walls`);
  out.climbed = up + ' of 30';
  for (const [name, f] of [['tall', c => c.wall(-5, -4.5, -2, -4.5, 2.4)], ['giant', c => c.wall(-5, -4.5, -1, -4.5, 3.8)], ['tower', c => c.tower(-4, -4.5, 3.8)], ['ice', c => c.wall(1.6, -1.5, 3.8, -1.5, 2.4)]]) {
    const q = make(),
      had = q.s.supply(),
      j = f(q.c);
    q.run(100, () => !q.c.busy);
    const said = q.s.cost(j.price),
      took = had - q.s.supply();
    assert(Math.abs(said / took - 1) < 0.1, `${name}: said ${said}, took ${took}`);
  }
}
// up something low, and off something high
{
  const q = make();
  q.c.wall(-5, -4.5, -2.4, -4.5, 1.2), q.c.wall(-5, -1.6, -2.4, -1.6, 2.4);
  q.run(90, () => !q.c.busy);
  q.c.order('walk', -3.7, -4.5);
  q.run(15, () => !q.c.me.orders.length && !q.c.me.act && !q.c.me.path);
  assert(q.c.me.y - q.s.sample(-3.7, -4.5, q.s.base) > 0.9, 'did not climb the low wall: ' + q.c.me.y);
  q.c.order('walk', -3.7, -3);
  q.run(15, () => !q.c.me.orders.length && !q.c.me.path);
  let bumps = 0;
  const tell = q.c.tell;
  q.c.tell = (k, v) => (k === 'bump' && bumps++, tell(k, v));
  q.c.order('walk', -3.7, -1.6);
  q.run(15, () => !q.c.me.orders.length && !q.c.me.act && !q.c.me.path);
  assert(bumps === 1 && q.c.me.y < 1.2, `a tall wall should be bumped into: ${bumps}, ${q.c.me.y}`);
  same(q, 'climbing');
}
// ten minutes of anything at all
{
  const q = make(),
    r = m => (Math.random() * 2 - 1) * m;
  let worst = 0,
    inWall = 0,
    close = 0,
    ticks = 0;
  for (let i = 0; i < 300; i++) {
    const k = Math.random();
    if (k < 0.08) q.c.wall(r(7), r(7), r(7), r(7), [1.2, 2.4, 3.8][(Math.random() * 3) | 0]);
    else if (k < 0.14) q.c.tower(r(7), r(7), [1.2, 2.4, 3.8][(Math.random() * 3) | 0]);
    else if (k < 0.18) q.c.stop();
    else q.c.order(['walk', 'scoop', 'pack'][(Math.random() * 3) | 0], r(8), r(8), Math.random() < 0.5);
    q.run(2, () => { for (const m of q.c.men) { assert(Number.isFinite(m.x + m.z + m.y), 'a penguin is nowhere'); worst = Math.max(worst, q.s.sample(m.x, m.z) - m.y); inWall += [0, 1, 2, 3].some(e => q.s.sample(m.x + Math.cos(e * 1.571) * 0.15, m.z + Math.sin(e * 1.571) * 0.15) > m.y + 0.8); ticks++; for (const o of q.c.men) close += o.n > m.n && Math.hypot(o.x - m.x, o.z - m.z) < 0.45; } return false; });
  }
  assert(q.s.h.every(Number.isFinite) && q.s.h.every((h, k) => h >= q.s.low[k] - 1e-5), 'dug below the ice');
  for (let i = 0; i < N; i++) for (let e = 0; e < RIM - 1; e++) for (const k of [e * N + i, (N - 1 - e) * N + i, i * N + e, i * N + N - 1 - e]) assert.equal(q.s.h[k], q.s.base[k], 'the rim moved');
  same(q, 'ten minutes');
  out.bodies = `in a wall ${((100 * inWall) / ticks).toFixed(2)}%, in each other ${((100 * close) / ticks).toFixed(2)}% of the time`;
  out.deepestInSnow = +worst.toFixed(2);
}
// physics: a ball rests on what is drawn, before and after it is raised
{
  const flat = new Float32Array(N * N).fill(0.2),
    P = await makePhysics(N, SPAN, flat),
    ball = P.sphere(0.3, 0, 0.9, 0);
  for (let i = 0; i < 240; i++) P.step();
  assert(Math.abs(P.read(ball).p[1] - 0.5) < 0.04);
  flat.fill(3.4);
  P.update(flat);
  P.reset(ball, 0, 4.2, 0);
  for (let i = 0; i < 240; i++) P.step();
  assert(Math.abs(P.read(ball).p[1] - 3.7) < 0.05);
  P.impulse(ball, 13, 0, 0);
  for (let i = 0; i < 60; i++) P.step();
  assert(P.read(ball).p[0] > 0.5);
}
console.log(JSON.stringify({ pass: true, ...out }, null, 2));
