// The new big maps (combined map plan): joined buildings, cover, frozen lanes, how matches go on them, and that only the owner can
// pick them. N=60 plays more matches. Name a map to try only that one: newmaps.mjs harbor2
import { LANDS, TRIALS, landOf, inside, into, turn, together, offPath, offWall, onLane, stack, route, decide } from '../../js/brawl-maps.js';
import { SPOTS } from '../../js/brawl-lands.js';
import { makeBrawl, step, standing } from '../../js/brawl-sim.js';
import { elapsed } from '../../js/brawl-games.js';
const N = +(process.env.N || 20),
  hyp = Math.hypot;
let bad = 0;
const ok = (what, yes, n = '') => (console.log(yes ? 'ok  ' : 'BAD ', what, n), yes || bad++);
const rng = s => () => ((s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296);
// picking it
ok('the new maps are not in the vote or the surprise', TRIALS.length > 0 && !TRIALS.some(id => LANDS.includes(id)));
ok(
  'a vote for one does not count',
  TRIALS.every(id => LANDS.includes(decide([id]))),
);
for (const id of process.argv[2] ? [process.argv[2]] : TRIALS) {
  const L = landOf(id);
  console.log('--', id);
  const gap = (x, z) =>
    Math.min(
      ...L.houses.map(h => {
        const [u, w] = into(h, x, z);
        return hyp(Math.max(0, Math.abs(u) - h.hu), Math.max(0, Math.abs(w) - h.hw));
      }),
    );
  // buildings
  const names = L.groups.map(g => g.of).filter(Boolean);
  ok('every building of the plan', names.length === SPOTS[id].buildings.length, names.join(', '));
  ok(
    'one ladder each',
    L.groups.every(g => g.L.filter(h => h.ladder).length === (g.L[0].flat ? 1 : 0)),
  );
  {
    let shut = 0,
      n = 0;
    for (const h of L.houses)
      for (const d of h.doors)
        if (d[8] === 'arch') {
          const mid = [(d[0] + d[2]) / 2, (d[1] + d[3]) / 2];
          n++;
          for (let t = -1; t <= 1; t += 0.1) {
            const x = mid[0] + (d[2] - d[0]) * 0.5 * t,
              z = mid[1] + (d[3] - d[1]) * 0.5 * t;
            if (L.solid.some(q => hyp(q[0] - x, q[1] - z) < q[2] + 0.4)) shut++;
          }
          if (!(inside(L, d[0], d[1]) >= 0 && together(L, inside(L, d[0], d[1]), inside(L, d[2], d[3])))) shut++;
        }
    ok('openings between two parts are clear and lead to the other part', n >= 5 && !shut, `${n} openings, ${shut} bad`);
  }
  {
    // walk from the ring to the middle of every room and back out, the way a bot does
    let lost = 0,
      n = 0;
    for (const h of L.houses) {
      const s = makeBrawl({ mode: 'games', map: id, humans: [0], rnd: rng(4), seed: 0.4 }),
        p = s.P[0];
      s.wait = 0;
      s.L.length = 0;
      Object.assign(p, { x: 0, z: 11, y: 0 });
      const spot = [0, 0.8, -0.8]
        .flatMap(u => [0, 0.8, -0.8].map(w => offWall(L, ...turn(h, u, w))))
        .find(([x, z]) => L.solid.every(q => hyp(q[0] - x, q[1] - z) > q[2] + 0.5));
      for (const to of [spot, [0, 11]]) {
        n++;
        let t = 0;
        while (!(hyp(p.x - to[0], p.z - to[1]) <= 0.8) && t++ < 60 * 40) {
          for (const q of s.P.slice(1)) Object.assign(q, { x: 0, z: 1.5 - L.reach(0, -1), y: 0, hp: 140, cool: 9, out: false });
          const c = route(L, p.x, p.z, to[0], to[1]),
            [x, z] = c && hyp(c.x - p.x, c.z - p.z) > 0.45 ? [c.x, c.z] : to, // as via() in brawl-games.js
            d = hyp(x - p.x, z - p.z) || 1;
          Object.assign(p, { hp: 140, out: false, chill: 0, down: 0 });
          s.L.length = 0;
          step(s, { 0: { mx: (x - p.x) / d, mz: (z - p.z) / d } });
        }
        if (t >= 60 * 40) (lost++, console.log('     lost near', p.x.toFixed(1), p.z.toFixed(1), 'going to', L.houses.indexOf(h), h.of || h.kind));
      }
    }
    ok('walking from the ring into every room and back', !lost, `${n - lost} of ${n}`);
  }
  // streets, ring, cover
  {
    let hit = 0;
    for (const r of L.roads)
      for (let k = 1; k < r.length; k++)
        for (let t = 0; t <= 1; t += 0.02) if (gap(r[k - 1][0] + (r[k][0] - r[k - 1][0]) * t, r[k - 1][1] + (r[k][1] - r[k - 1][1]) * t) < 0.8) hit++;
    ok('no street runs through a building', !hit, hit);
    let r = 99;
    for (let a = 0; a < 6.283; a += 0.05) r = Math.min(r, gap(Math.cos(a) * 11, Math.sin(a) * 11));
    ok('the start ring is clear of walls', r > 1.5, r.toFixed(1) + ' m');
    // something you can stand behind: a building, a stack of crates, a drift, or a big hiding place
    const C = [...L.piles.flatMap(q => stack(q)), ...L.drifts, ...L.core.filter(q => q[2] > 1)];
    let far = 0,
      at;
    for (let x = -L.size[0] / 2; x < L.size[0] / 2; x++)
      for (let z = -L.size[1] / 2; z < L.size[1] / 2; z++) {
        if (hyp(x, z) > L.reach(x, z) - 1) continue;
        const d = Math.min(gap(x, z), ...C.map(c => hyp(c[0] - x, c[1] - z) - (c[2] || 0.6)));
        if (d > far) ((far = d), (at = [x, z]));
      }
    ok('nowhere is more than 12 m from cover', far <= 12, `${far.toFixed(1)} m at ${at}`);
  }
  // a frozen lane
  if (L.lane) {
    const run = lane => {
      const s = makeBrawl({ mode: 'games', map: id, humans: [0], rnd: rng(4), seed: 0.4 }),
        p = s.P[0],
        [a, b] = L.lane.pts.slice(1, 3),
        d = hyp(b[0] - a[0], b[1] - a[1]),
        dir = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
      let v = 0,
        slide = 0,
        on = 0;
      for (let t = 0; t < 140; t++) {
        s.wait = 0;
        s.L.length = 0;
        for (const q of s.P.slice(1)) Object.assign(q, { x: 0, z: 14 + q.i, y: 0, hp: 140, cool: 9 });
        if (!t) Object.assign(p, { x: a[0], z: a[1], y: 0, vx: 0, vz: 0 });
        if (!lane && t === 0) Object.assign(p, { x: 0, z: 11 });
        const from = [p.x, p.z];
        step(s, { 0: t < 70 ? { mx: dir[0], mz: dir[1] } : { mx: 0, mz: 0 } });
        const m = hyp(p.x - from[0], p.z - from[1]);
        if (t < 70) ((v = Math.max(v, m * 60)), (on += onLane(L, p.x, p.z) ? 1 : 0));
        else slide += m;
      }
      return { v, slide, on };
    };
    const ice = run(1),
      snow = run(0);
    ok('quicker on the canal', ice.on > 60 && ice.v > snow.v * 1.15, `${ice.v.toFixed(1)} against ${snow.v.toFixed(1)} m/s`);
    ok('and harder to stop on', ice.slide > snow.slide * 1.5, `${ice.slide.toFixed(1)} against ${snow.slide.toFixed(1)} m`);
    ok('nothing stands in the canal', ![...L.solid, ...L.trees].some(q => offPath(L.lane.pts, q[0], q[1]) < L.lane.half));
  }
  // matches
  {
    const T = [];
    let stuck = 0,
      room = 0,
      all = 0;
    const seen = new Set();
    for (let g = 0; g < N; g++) {
      const s = makeBrawl({ mode: 'games', map: id, humans: [], rnd: rng(g * 77 + 5), uv: g % 2 === 1, skill: 1, seed: (g + 0.5) / N }),
        last = s.P.map(p => [p.x, p.z, 0]);
      let t = 0;
      while (!s.over && t++ < 60 * 420) {
        step(s, {});
        s.events.length = 0;
        if (t % 60 || s.wait > 0) continue;
        for (const p of s.P) {
          if (!standing(p)) continue;
          const k = inside(L, p.x, p.z),
            q = last[p.i];
          all++;
          if (k >= 0 && p.y < 1.6) (room++, seen.add(L.houses[k].of));
          if (hyp(q[0] - p.x, q[1] - p.z) > 0.25 || p.nest >= 0 || p.dug || p.frozen || p.down) ((q[0] = p.x), (q[1] = p.z), (q[2] = 0));
          else if (++q[2] === 10) stuck++;
        }
      }
      T.push(elapsed(s));
    }
    const av = T.reduce((a, b) => a + b, 0) / N;
    ok(`a match lasts 230 to 260 s (${N} matches, half ultra violence)`, av >= 230 && av <= 260, av.toFixed(0) + ' s');
    ok('bots stuck 10 s or more under 0.5 times a match', stuck / N < 0.5, (stuck / N).toFixed(2));
    ok(
      'every building gets used',
      names.every(n => seen.has(n)),
      `${((100 * room) / all).toFixed(0)}% of the time indoors`,
    );
  }
}
console.log(bad ? bad + ' bad' : 'all good');
process.exit(bad ? 1 : 0);
