// Do the bots really play differently, and is it still fair? Plays matches and prints what each one is like.
// Run: N=60 node --experimental-default-type=module tools/tests/souls.mjs
import { makeBrawl, step, active } from '../../js/brawl-sim.js';
import { SPIRIT } from '../../js/spirit.js';
const N = +(process.env.N || 40),
  ALL = Object.keys(SPIRIT),
  rng = s => () => ((s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296),
  K = {};
let pile = 0,
  looks = 0;
for (const n of ALL) K[n] = { m: 0, win: 0, top: 0, ko: 0, near: 0, t: 0, loot: 0, back: 0, hit: 0, hid: 0 };
for (let m = 0; m < N; m++) {
  const r = rng(m * 91 + 3),
    cast = [...ALL].sort(() => r() - 0.5).slice(0, 12),
    s = makeBrawl({ mode: 'games', map: ['valley', 'harbor', 'station', 'village'][m % 4], humans: [], rnd: rng(m * 77 + 5), uv: m % 2 > 0, skill: 1, seed: (m + 0.5) / N, cast }),
    last = {};
  let g = 0;
  while (!s.over && g++ < 60 * 420) {
    step(s, {});
    for (const e of s.events.splice(0)) {
      if (e.k === 'take' && K[cast[e.i]]) K[cast[e.i]].loot++;
    }
    if (g % 30 || s.wait > 0) continue;
    const by = {};
    s.P.forEach((p, i) => {
      if (!active(p)) return;
      const k = K[cast[i]];
      k.t += 0.5;
      if (p.nest >= 0 || p.dug) k.hid += 0.5;
      if (p.lastBy >= 0) last[i] = p.lastBy;
      const T = s.P[p.brain.target];
      if (T && active(T)) {
        by[T.i] = (by[T.i] || 0) + 1;
        k.near += Math.hypot(T.x - p.x, T.z - p.z);
        k.hit++;
        if (last[i] === T.i) k.back++;
      }
    });
    looks++;
    pile += Object.values(by).filter(n => n > 2).length;
  }
  s.P.forEach((p, i) => {
    const k = K[cast[i]];
    k.m++;
    k.ko += p.kills;
    if (s.won === p.team) k.win++;
  });
}
console.log('name          wins   knockouts  fights at  loot/min  hidden  goes for whoever hit it');
const W = [];
for (const n of ALL) {
  const k = K[n];
  W.push(k.win / k.m);
  console.log(
    n.padEnd(12),
    ((100 * k.win) / k.m).toFixed(0).padStart(5) + '%',
    (k.ko / k.m).toFixed(2).padStart(9),
    (k.near / k.hit).toFixed(1).padStart(9) + 'm',
    ((60 * k.loot) / k.t).toFixed(1).padStart(8),
    ((100 * k.hid) / k.t).toFixed(0).padStart(7) + '%',
    ((100 * k.back) / k.hit).toFixed(0).padStart(8) + '%',
  );
}
console.log('three or more after the same rival:', ((100 * pile) / looks).toFixed(1) + '% of the time');
