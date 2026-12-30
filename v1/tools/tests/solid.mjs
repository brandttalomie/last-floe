// Whatever looks solid is solid: every building on the four Flipper Games maps against bullets, snowballs, rockets, grenades, blades
// and bodies. Faults BLD-01 to BLD-04 and BLD-08 of the building review. Run: node --experimental-default-type=module tools/tests/solid.mjs
import { makeBrawl, step, fire, roofAt } from '../../js/brawl-sim.js';
import { LANDS, TRIALS, landOf, turn, into, inside, RH, SILL, HEAD } from '../../js/brawl-maps.js';
import { emerge } from '../../js/brawl-games.js';
const hyp = Math.hypot,
  all = Array.from({ length: 12 }, (_, i) => i),
  T = {};
let bad = 0;
const add = (k, yes) => {
  const o = (T[k] ||= [0, 0]);
  o[1]++;
  if (yes) o[0]++;
};
const put = (p, x, z, y = 0) =>
  Object.assign(p, { x, z, y, vx: 0, vz: 0, vy: 0, safe: 0, out: false, dead: false, hp: 9999, nest: -1, dug: false, cool: 0, stun: 0, frozen: false });
for (const map of [...LANDS, ...TRIALS]) {
  const L = landOf(map),
    s = makeBrawl({ mode: 'games', map, humans: all, rnd: () => 0.5 });
  s.uv = true;
  s.wait = 0;
  step(s);
  s.drill = true;
  s.L.length = s.X.length = 0;
  // trees and furniture are not what this is about, but an empty list would mean one of the small maps
  s.T = [[500, 500, 0.1]];
  s.C = []; // nor are the snow walls between them
  const [a, b] = s.P;
  let far = [0, 0];
  const go = (n, I = {}, f) => {
    for (let k = 0; k < n; k++) {
      s.over = 0;
      s.P.forEach((p, i) => i > 1 && put(p, far[0] + (i % 4) * 1.1, far[1] + (i >> 2) * 1.1));
      Object.assign(b, { hopC: 0, trip: null });
      step(s, I);
      f?.();
    }
  };
  const gun = (k, X, Z, Y) => {
    Object.assign(a, { gun: k, gunN: 9, mags: {}, reT: 0, ads: true, pit: Math.atan2(Y + 0.75 - 1.25 - a.y, hyp(X - a.x, Z - a.z)) });
    s.over = 0;
    fire(s, a, X - a.x, Z - a.z);
    a.gun = null;
    a.pit = undefined;
    return b.hp < 9999;
  };
  const ball = o => (s.B = [{ id: 1, by: 0, team: a.team, k: 'snow', vx: 0, vz: 0, vy: 0, g: 0, r: 0.2, t: 0.1, chill: 9, ...o }]);
  L.houses.forEach((h, i) => {
    let m = 0;
    for (let k = 0; k < 400; k++) {
      const r = (k % 20) * 2,
        x = Math.cos(k * 0.7) * r,
        z = Math.sin(k * 0.7) * r,
        d = hyp(x - h.x, z - h.z);
      if (r < L.reach(x, z) - 5 && inside(L, x, z) < 0 && d > m) {
        m = d;
        far = [x, z];
      }
    }
    const room = turn(h, ...h.P.loot[0]);
    for (const w of h.walls) {
      if (Math.abs(Math.abs(w.w) - h.hw) > 0.01 && Math.abs(Math.abs(w.u) - h.hu) > 0.01) continue;
      const n = w.t ? [Math.sign(w.u), 0] : [0, Math.sign(w.w)],
        at = d => turn(h, w.u + n[0] * d, w.w + n[1] * d);
      if (inside(L, ...at(1.6)) >= 0) continue;
      const [X, Z] = at(0.7),
        [U, V] = at(-0.7);
      if (w.open) {
        // a window: open exactly where it is drawn open
        for (const [k, y, want] of [
          ['balls through the wall under a window', SILL - 0.12, 0],
          ['balls through an open window', (SILL + HEAD) / 2, 1],
          ['balls through the beam over a window', HEAD + 0.12, 0],
        ]) {
          put(a, ...far);
          put(b, far[0] + 1.5, far[1]);
          ball({ x: X, z: Z, y, vx: (U - X) * 14, vz: (V - Z) * 14 });
          go(5);
          add((want ? 'yes: ' : 'no: ') + k, s.B.length && inside(L, s.B[0].x, s.B[0].z) === i);
        }
        continue;
      }
      if (w.hu < 0.6) continue;
      const boom = (x, z, y, q) => {
        put(a, ...far);
        put(b, ...q);
        s.B = [];
        ball({ k: 'grenade', x, z, y, g: 15, r: 0.16, t: 1.69 });
        go(4);
        return b.hp < 9999;
      };
      add('no: grenades through a wall', boom(...at(0.5), 0.2, at(-0.8)));
      add('yes: grenades in the open, just as far off', boom(9, 0, 0.2, [10.3, 0]));
      if (h.flat) add('no: grenades through the ceiling', boom(...at(-0.8), 0.2, [...at(-0.8), RH]));
      if (h.flat && !(h.P.chimney && hyp(w.u - n[0] - h.P.chimney[0], w.w - n[1] - h.P.chimney[1]) < 1.8)) add('yes: grenades on the same roof', boom(...at(-1), RH + 0.2, [...at(-1.2), RH]));
      for (const g of ['katana', 'mackerel', 'saw']) {
        put(a, ...at(0.6));
        put(b, ...at(-0.6));
        add('no: blades through a wall', gun(g, b.x, b.z, 0));
      }
      if (h.P.bow && w.t && w.u > 0) continue; // nobody can stand there
      put(a, ...at(0.57));
      put(b, ...at(-1.4));
      add('no: shots with the barrel against the wall', gun('sniper', b.x, b.z, 0));
      put(a, ...at(0.57));
      put(b, ...at(-1.4));
      Object.assign(a, { gun: 'bazooka', gunN: 3 });
      s.B = [];
      fire(s, a, b.x - a.x, b.z - a.z);
      a.gun = null;
      go(12);
      add('no: rockets with the barrel against the wall', b.hp < 9999);
      for (const how of ['walk', 'dash', 'hop']) {
        put(a, ...far);
        put(b, ...at(1.6));
        const [x, z] = [-n[0] * h.co - n[1] * h.si, n[0] * h.si - n[1] * h.co];
        let k = 0,
          inn = false;
        go(80, { 1: { mx: x, mz: z, get dash() { return how === 'dash' && k++ % 30 === 2; }, get hop() { return how === 'hop' && k++ === 4; } } }, () => {
          const [u, v] = into(h, b.x, b.z);
          if (b.y < 1.6 && !b.trip && Math.abs(u) < h.hu - 0.3 && Math.abs(v) < h.hw - 0.3) inn = true;
        });
        add('no: walking, dashing or hopping through a wall', inn);
      }
    }
    for (const d of h.doors) {
      const l = hyp(d[2] - d[0], d[3] - d[1]),
        x = (d[2] - d[0]) / l,
        z = (d[3] - d[1]) / l;
      put(b, d[0] - x * 0.5, d[1] - z * 0.5);
      put(a, ...far);
      let inn = false;
      go(90, { 1: { mx: x, mz: z } }, () => (inn ||= inside(L, b.x, b.z) === i));
      add('yes: walking in at a door', inn);
      put(a, d[0] - x * 3, d[1] - z * 3);
      put(b, d[2], d[3]);
      if (inside(L, a.x, a.z) < 0) add('yes: shots in at a door', gun('sniper', b.x, b.z, 0));
    }
    if (h.flat) {
      const [x, z] = turn(h, -h.hu * 0.7, 0);
      put(a, x, z, RH);
      put(b, ...room);
      add('no: shots down through a roof', gun('sniper', ...room, 0));
      put(a, ...room);
      put(b, x, z, RH);
      add('no: shots up through a ceiling', gun('sniper', x, z, RH));
      put(a, x, z, RH);
      put(b, ...turn(h, h.hu * 0.6, h.hw * 0.3), RH);
      if (!h.P.masts) add('yes: shots along a roof', gun('sniper', b.x, b.z, RH));
      put(a, ...far);
      put(b, far[0] + 1.5, far[1]);
      ball({ k: 'grenade', x, z, y: 5, g: 15, r: 0.16, t: 0.1 });
      go(80);
      add('yes: grenades come to rest on a flat roof', s.B[0]?.y > RH && s.B[0].y < RH + 0.6);
      s.B = [];
    } else {
      for (const y of [2.5, 3])
        for (let k = 0; k < 8; k++) {
          const c = Math.cos(k * 0.785),
            d = Math.sin(k * 0.785);
          put(a, ...far);
          put(b, far[0] + 1.5, far[1]);
          ball({ x: h.x + c * (h.r + 1), z: h.z + d * (h.r + 1), y, vx: -c * 22, vz: -d * 22 });
          go(Math.floor(((h.r + 1) / 11) * 60));
          add('no: balls through a pitched roof', s.B.length);
        }
      // wherever somebody comes down on it, they slide off, and land outside
      for (let u = -0.95; u <= 1; u += 0.19)
        for (let w = -0.95; w <= 1; w += 0.19) {
          put(a, ...far);
          put(b, ...turn(h, u * h.hu, w * h.hw), 7);
          let t = 0;
          go(260, {}, () => (t += b.y > 0));
          add('yes: landing on a pitched roof means sliding off it', b.y === 0 && inside(L, b.x, b.z) < 0 && t < 250);
        }
    }
    for (const u of [...(h.P.masts || []).map(q => q[0]), ...(h.P.chimney ? [h.P.chimney[0]] : [])]) {
      const w = h.P.chimney ? h.P.chimney[1] : 0;
      put(b, ...turn(h, u - 1.9, w), RH);
      let q = 9;
      go(60, { 1: { mx: h.co, mz: -h.si } }, () => {
        const [x, z] = into(h, b.x, b.z);
        q = Math.min(q, hyp(x - u, z - w));
      });
      add('no: walking through a chimney or a mast', q < 0.45);
    }
    if (h.P.bow) {
      put(b, ...turn(h, h.hu + 0.8, -4));
      go(100, { 1: { mx: h.si, mz: h.co } });
      add('no: walking through the bow of a ship', into(h, b.x, b.z)[1] > 0);
    }
    // stepping off every side of a flat roof: down to the ground, never a jump in the picture
    if (h.flat)
      for (let k = 0; k < 8; k++) {
        const mx = Math.cos(k * 0.785),
          mz = Math.sin(k * 0.785);
        put(a, ...far);
        put(b, h.x, h.z, RH);
        let j = 0,
          x = b.x,
          z = b.z;
        go(150, { 1: { mx, mz } }, () => {
          j = Math.max(j, hyp(b.x - x, b.z - z));
          x = b.x;
          z = b.z;
        });
        add('no: jumping more than 40 cm in one tick when stepping off a roof', j > 0.4);
      }
  });
  // out of a chimney: beside it, not in it
  L.hides.forEach(([x, z, k], n) => {
    if (k !== 'chimney') return;
    put(b, x, z, RH);
    b.nest = n;
    b.nestT = 0;
    emerge(s, b);
    go(30);
    add('yes: climbing out of a chimney', hyp(b.x - x, b.z - z) > 0.9 && b.y > 2);
  });
  for (const [x, z] of [...L.loot, ...L.trees, ...L.hides])
    for (const h of L.houses) if (h.P.bow) for (const e of h.extra) add('no: trees, loot or hiding places in a bow', hyp(x - e.x, z - e.z) < 1);
}
for (const [k, [n, of]] of Object.entries(T)) {
  const ok = k.startsWith('yes') ? n === of : n === 0;
  if (!ok) bad++;
  console.log(ok ? 'ok  ' : 'FAIL', k.replace(/^(yes|no): /, ''), `${n} of ${of}`);
}
console.log(bad ? bad + ' wrong' : 'all good');
process.exit(bad ? 1 : 0);
