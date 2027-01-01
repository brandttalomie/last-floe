// The new small maps (combined map plan): nothing is mirrored, so room at the starts and a fair chance from either end are what matter.
// N=400 plays more rounds.
import { MAPS, makeBrawl, step, rim, homeOf, round } from '../../js/brawl-sim.js';
const N = +(process.env.N || 200),
  hyp = Math.hypot,
  rng = s => () => ((s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296);
let bad = 0;
const ok = (what, yes, n = '') => (console.log(yes ? 'ok  ' : 'BAD ', what, n), yes || bad++);
for (const id of ['bay2', 'rink2', 'ship2']) {
  const M = MAPS[id],
    s = makeBrawl({ map: id, humans: [], rnd: rng(3), seed: 0.7 }),
    old = makeBrawl({ map: M.like, humans: [], rnd: rng(3) }),
    wall = (x, z) => Math.min(...s.C.map(c => hyp(c.x - x, c.z - z))),
    edge = (x, z) => rim(s, x, z) - hyp(x, z),
    area = t => Array.from({ length: 360 }, (_, i) => rim(t, Math.cos(i / 57.2958), Math.sin(i / 57.2958)) ** 2 * 0.0087266).reduce((a, b) => a + b);
  console.log('--', id);
  ok('marked as still being built', M.trial && M.swap);
  const big = area(s) / area(old);
  ok('16 to 25% bigger than the old one', big > 1.15 && big < 1.255, `${((big - 1) * 100).toFixed(0)}%`);
  ok(
    'every wall stands on the ice',
    s.C.every(c => edge(c.x, c.z) > 0.3),
  );
  ok(
    'room at every start',
    s.P.every(p => wall(p.x, p.z) > 0.75 && edge(p.x, p.z) > 1),
  );
  ok(
    'room at the snow banks and cannons',
    [...M.banks, ...(M.cannons || [])].every(([x, z]) => wall(x, z) > 0.85 && edge(x, z) > 0.8),
  );
  const was = [homeOf(s, 0), Math.sign(s.P[0].z)];
  round(s);
  ok('the teams swap ends every round', homeOf(s, 0) === -was[0] && Math.sign(s.P[0].z) === -was[1] && Math.sign(s.P[1].z) === was[1]);
  const end = [0, 0];
  let stuck = 0,
    time = 0;
  for (let g = 0; g < N; g++) {
    const q = makeBrawl({ map: id, humans: [], rnd: rng(g * 31 + 7), uv: g % 2 === 1, skill: 1, seed: ((g * 7 + 3) % N) / N }),
      at = q.P.map(p => [p.x, p.z, 0]);
    let t = 0;
    while (!q.wins[0] && !q.wins[1] && t++ < 60 * 300) {
      step(q, {});
      q.events.length = 0;
      if (t % 60 || q.wait > 0) continue;
      q.P.forEach((p, i) => {
        const a = at[i];
        if (p.frozen || p.dead || p.out || hyp(p.x - a[0], p.z - a[1]) > 0.25) ((a[0] = p.x), (a[1] = p.z), (a[2] = 0));
        else if (++a[2] === 10) stuck++;
      });
    }
    time += t / 60;
    const w = q.wins[0] ? 0 : 1;
    end[homeOf(q, w) > 0 ? 0 : 1]++;
  }
  const top = Math.max(...end) / N;
  ok(`neither end wins more than 55% (${N} rounds of Deep Freeze)`, top <= 0.55, end.map(e => ((e / N) * 100).toFixed(1) + '%').join(' to '));
  ok('bots stuck 10 s or more under 0.5 times a round', stuck / N < 0.5, (stuck / N).toFixed(2));
  console.log('     a round lasts', (time / N).toFixed(0), 's, the start included');
}
console.log(bad ? bad + ' bad' : 'all good');
process.exit(bad ? 1 : 0);
