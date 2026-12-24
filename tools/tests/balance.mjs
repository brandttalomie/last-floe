// Not a pass or fail test: plays bot matches of the Flipper Games and prints how fair they were.
// Run: N=24 node --experimental-default-type=module tools/tests/balance.mjs
import { makeBrawl, step, standing } from '../../js/brawl-sim.js';
import { elapsed } from '../../js/brawl-games.js';
const N = +(process.env.N || 16),
  rng = s => () => ((s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296);
for (const uv of [false, true]) {
  const out = [],
    len = [],
    K = {},
    H = {},
    ev = {};
  let first = 0;
  for (let m = 0; m < N; m++) {
    const s = makeBrawl({ mode: 'games', humans: [], rnd: rng(m * 77 + 5), uv, skill: 1, seed: (m + 0.5) / N });
    let g = 0;
    const gun = s.P.map(() => null);
    while (!s.over && g++ < 60 * 420) {
      step(s, {});
      for (const e of s.events.splice(0)) {
        ev[e.k] = (ev[e.k] || 0) + 1;
        if (e.k === 'gone') out.push(elapsed(s));
        if ((e.k === 'gone' || e.k === 'again') && elapsed(s) < 30) first++;
        if ((e.k === 'freeze' || (e.k === 'kill' && !e.was)) && s.P[e.by]) {
          const w = gun[e.by] || 'snowball';
          K[w] = (K[w] || 0) + 1;
        }
      }
      s.P.forEach((p, i) => (gun[i] = p.gun || (gun[i] && p.cool > 0 ? gun[i] : null)));
      if (g % 30 === 0 && s.wait <= 0)
        for (const p of s.P)
          if (standing(p)) {
            const w = p.gun || 'snowball',
              near = s.P.some(q => q.team !== p.team && standing(q) && Math.hypot(q.x - p.x, q.z - p.z) < 10);
            if (near) H[w] = (H[w] || 0) + 0.5;
          }
    }
    len.push(elapsed(s));
  }
  const b = [0, 30, 60, 120, 180, 240, 400];
  console.log(uv ? '\nULTRA' : 'SNOW', 'seconds', Math.round(len.reduce((a, c) => a + c) / N), '| knocked down before 0:30', (first / N).toFixed(1));
  console.log(
    '  out for good:',
    b
      .slice(1)
      .map((x, i) => `${b[i]}-${x}: ${(out.filter(t => t >= b[i] && t < x).length / N).toFixed(1)}`)
      .join('  '),
  );
  console.log(
    '  knockouts a minute, with a rival near:',
    Object.keys(H)
      .map(k => [k, ((K[k] || 0) / H[k]) * 60, K[k] || 0])
      .sort((a, c) => c[1] - a[1])
      .map(([k, r, n]) => `${k} ${r.toFixed(2)} (${n})`)
      .join('  '),
  );
  console.log(
    '  each match:',
    ['again', 'found', 'look', 'climb', 'dig', 'emerge', 'bounty', 'paid', 'ambush'].map(k => `${k} ${((ev[k] || 0) / N).toFixed(1)}`).join('  '),
  );
}
