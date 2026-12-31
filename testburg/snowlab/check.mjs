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
const same = (q, what) => assert(Math.abs(q.s.total() - q.mass) < 2e-3, `${what}: ${(q.s.total() - q.mass).toFixed(4)} m3 of snow appeared or vanished`);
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
      while (q.s.sample(0, -1 + w) - g > H / 2) w += 0.02;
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
  assert(q.s.h.every(Number.isFinite) && Math.min(...q.s.h) >= FLOOR - 1e-6);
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
