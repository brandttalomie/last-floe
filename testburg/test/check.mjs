// Every promise Testburg makes, tested. Run with `npm run check`. One line for each; any "FAIL" stops a change from going in.
import fs from 'fs';
import path from 'path';
import { root, serve, launch, open } from './browser.mjs';
import { BLAST } from './blasts.js';
import { TOOLS } from './tools.js';
const read = f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8')),
  { features, groups } = read('features.json'),
  limit = read('budget.json'),
  keep = process.argv.includes('--keep-pictures'),
  out = path.join(root, 'test/out'),
  refs = path.join(root, 'test/pictures');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
// npm run quick: the parts most changes touch, in a few minutes. npm run check -- blasts phones: only those. Neither counts as a full pass
const PARTS = ['lens', 'life', 'ice', 'clothes', 'hits', 'review1', 'review2', 'review4', 'weapons', 'pace', 'tidy', 'stroll', 'wardrobe', 'switches', 'cost', 'blasts', 'tools', 'pictures', 'controls', 'phones'],
  QUICK = ['lens', 'ice', 'pace', 'cost', 'blasts', 'tools', 'controls'],
  asked = process.argv.slice(2).filter(a => !a.startsWith('--')),
  only = process.argv.includes('--quick') ? QUICK : asked.length ? asked : keep ? ['pictures'] : PARTS,
  took = [];
if (only.some(n => !PARTS.includes(n))) {
  console.log('The parts are: ' + PARTS.join(', '));
  process.exit(2);
}
const part = async (name, f) => {
  if (!only.includes(name)) return;
  const t = Date.now();
  await f();
  took.push(`${name} ${Math.round((Date.now() - t) / 1000)} s`);
};
let failed = 0;
const lines = [];
const say = (ok, name, detail = '') => {
  if (!ok) failed++;
  const s = `${ok === null ? 'LOOK' : ok ? 'ok  ' : 'FAIL'}  ${name}${detail === '' ? '' : ': ' + detail}`;
  if (ok === null) failed--;
  lines.push(s);
  console.log(s);
};
// ---- the list of parts
{
  const STATUS = ['testing', 'trial', 'approved', 'live'],
    bad = features.filter(f => !STATUS.includes(f.status) || !groups.includes(f.group) || !f.since || (f.status === 'testing' && !f.look) || (['approved', 'live'].includes(f.status) && !(f.approved && f.by)));
  say(!bad.length, 'every part has a state, a group, and a name beside each approval', bad.map(f => f.key).join());
  const keys = features.map(f => f.key),
    src = fs.readdirSync(path.join(root, 'src')).map(f => fs.readFileSync(path.join(root, 'src', f), 'utf8')).join('\n'),
    used = new Set([...src.matchAll(/\b(?:(?:on|n)\('(\w+)'\)|F\.(gore)\b)/g)].map(m => m[1] || m[2]));
  say(new Set(keys).size === keys.length, 'no part is listed twice');
  const orphan = [...keys.filter(k => !used.has(k)), ...[...used].filter(k => !keys.includes(k))];
  say(!orphan.length, 'every switch does something, and everything new has a switch', orphan.join());
}
const kb = Math.round(fs.statSync(path.join(root, 'site/testburg.js')).size / 1024);
say(kb <= limit.pageKB, 'size of the code', `${kb} KB, limit ${limit.pageKB}`);
const server = await serve(),
  url = 'http://localhost:' + server.address().port + '/',
  browser = await launch();
try {
  const p = await open(browser, url),
    E = (f, a) => p.evaluate(f, a);
  say(!p.errors.length, 'loads without errors', p.errors.join(' | '));
  // ---- finding what is slow: made-up rounds from a phone that slows down as it warms up
  const hunt = await E(() => {
    const cost = { sky: 0.2, snow: 0.1, birds: 0 },
      R = [null, 'sky', 'snow', 'birds', null, 'birds', 'snow', 'sky', null].map((k, i) => ({ k, ms: 20 * (1 + i * 0.04) * (1 - (k ? cost[k] : 0)) })),
      c = testburg.costs(R);
    return { n: c.noise, off: Math.max(...c.saved.map(q => Math.abs(q.share - cost[q.k]))), first: c.saved[0].k };
  });
  say(hunt.off < 0.01 && hunt.first === 'sky' && hunt.n < 0.05, 'a phone warming up does not fool Find what is slow', `off by ${(hunt.off * 100).toFixed(1)}%`);
  await part('lens', async () => {
  // ---- the 85 mm lens: a tap still means the same thing, nothing changes size, nobody's feet are hidden, and off is really off
  const lens = await E(() => {
    const T = testburg,
      V = T.cam.position.constructor,
      see = (b, y) => { const q = b.k.p.g.position; return new V(q.x, q.y + y, q.z).project(T.cam); };
    let taps = 0, right = 0, worst = 0, feet = 0;
    T.reset();
    T.birds.forEach(b => (b.think = 99));
    for (const az of [-1.1, -0.3, 0.4, 1.1]) {
      T.orbit.az = az;
      const size = {};
      for (const on of [false, true]) {
        T.set('lens', on);
        T.step(1 / 60, 150);
        // height on screen of a two metre pole at the point the camera is turned to
        const n = T.lens.skip, c = T.cam, d = new V(0, 0, -1).applyQuaternion(c.quaternion), D = T.lens.d + n;
        size[on] = 2 / (D * Math.tan((c.fov * Math.PI) / 360));
        if (!on) continue;
        for (const b of T.birds) {
          const p = see(b, 0.75);
          if (Math.abs(p.x) > 0.9 || Math.abs(p.y) > 0.9) continue;
          const old = T.pick(((p.x + 1) / 2) * innerWidth, ((1 - p.y) / 2) * innerHeight), q = b.k.p.g.position;
          taps++;
          // whatever is hit is on the line to this penguin: it, or somebody standing in front of it, never something near the lens
          if (Math.hypot(old.x - q.x, old.z - q.z) < 0.6 || old.distanceTo(c.position) > n + 1) right++;
          const f = see(b, 0.08), g = new V(f.x, f.y, 0.5).unproject(c).sub(c.position).normalize(), F = b.k.p.g.position.distanceTo(c.position);
          for (let s = c.near + 1; s < F - 2; s += 0.5) if (c.position.y + g.y * s < T.ground(c.position.x + g.x * s, c.position.z + g.z * s)) { feet++; break; }
        }
      }
      worst = Math.max(worst, Math.abs(size[true] / size[false] - 1));
    }
    T.orbit.az = -0.3;
    const fov = T.cam.fov;
    T.after(false);
    T.step(1 / 60, 150);
    const was = [T.cam.fov, T.lens.skip, T.cam.near];
    T.after(true);
    T.reset();
    return { taps, right, worst, feet, fov, was };
  });
  say(lens.taps > 12 && lens.right === lens.taps, 'taps land where they should through the long lens', `${lens.right} of ${lens.taps}`);
  say(lens.worst < 0.02, 'the long lens keeps everybody the same size', `${(lens.worst * 100).toFixed(1)}% off`);
  say(lens.feet === 0, 'no drift hides anybody\'s feet', lens.feet);
  say(Math.abs(lens.fov - 16.07) < 0.1, 'it really is an 85 mm view', `${lens.fov.toFixed(1)} degrees high, 16.1 on a full frame camera`);
  say(lens.was[0] === 46 && lens.was[1] === 0 && lens.was[2] === 0.05, 'Before still has the old camera', lens.was.join(', '));
  // ---- over the shoulder: Aim brings far things close, and what the cross is on is what gets hit
  const far = await E(() => {
    const T = testburg,
      m = T.me,
      out = { hit: 0, n: 0, furthest: 0, grow: 9, miss: [], blind: 0, inside: 0, seen: 0 },
      V = T.cam.position.constructor,
      boards = T.props.filter(p => p.kind === 'board');
    T.reset();
    T.set('walk', true);
    T.walk.y = 1;
    T.tick(1 / 60);
    T.walk.y = 0;
    out.view = T.mode();
    const clear = () => T.birds.forEach((b, i) => { b.plan = null; b.think = 1e9; b.x = b.k.x = -9; b.z = b.k.z = -1 + i; });
    const at = (p, y) => {
      // turn until the cross is on it, as a player would
      for (let i = 0; i < 9; i++) {
        T.step(1 / 60, 18);
        const q = new V(p.x, p.y + y, p.z).sub(T.cam.position), f = new V(0, 0, -1).applyQuaternion(T.cam.quaternion),
          a = Math.atan2(-q.x, -q.z) - Math.atan2(-f.x, -f.z);
        T.orbit.az += Math.atan2(Math.sin(a), Math.cos(a)) * 0.9;
        T.aiming.pitch += (Math.atan2(q.y, Math.hypot(q.x, q.z)) - Math.asin(f.y)) * 0.9;
      }
      T.step(1 / 60, 20);
    };
    const tall = p => { const a = new V(p.x, p.y + 0.85, p.z).project(T.cam), b = new V(p.x, p.y + 2.05, p.z).project(T.cam); return b.y - a.y; };
    for (const p of boards) {
      out.n++;
      // from the open side of town, so nothing of the town itself stands between
      m.x = m.x0 = p.z < 0 ? 1.9 : 0.5;
      m.z = m.z0 = p.z < 0 ? -4.9 : 5.1;
      clear();
      T.setAim(false);
      at(p, 1.45);
      const small = tall(p);
      document.querySelector('#guns button[value=sniper]').click();
      T.setAim(true);
      at(p, 1.45);
      if (T.aiming.hit?.prop !== p) out.miss.push('cross not on ' + p.z);
      document.querySelector('#guns button[value=rifle]').click();
      T.step(1 / 60, 60);
      out.grow = Math.min(out.grow, tall(p) / small);
      at(p, 1.45);
      const D = Math.hypot(p.x - m.x, p.z - m.z);
      T.fire(5, 5); // a finger in the corner: the shot still goes to the cross
      T.step(1 / 60, 30);
      if (p.dead) out.hit++, (out.furthest = Math.max(out.furthest, D));
      else out.miss.push('shot missed ' + p.z);
    }
    // a finger's breadth beside somebody, and on the top of a hat, count while aiming
    const b = T.birds[5];
    out.fair = 0;
    for (const [side, up] of [[0.36, 0.7], [-0.36, 0.7], [0, 1.6]]) {
      T.reset();
      clear();
      m.x = m.x0 = 0; m.z = m.z0 = 5; b.x = b.k.x = 0; b.z = b.k.z = 0;
      T.view('shoulder');
      T.setAim(true);
      at({ x: side, y: T.ground(0, 0), z: 0 }, up);
      b.x = b.k.x = 0; b.z = b.k.z = 0;
      const hp = b.hp;
      T.fire(5, 5);
      for (let i = 0; i < 20; i++) T.tick(1 / 60);
      if (b.hp < hp || b.st !== 'stand') out.fair++;
    }
    T.setAim(false);
    // all round, all over town: the camera never ends up in the cabin or under the snow
    for (let i = 0; i < 80; i++) {
      m.x = m.x0 = -7 + (i % 8) * 2; m.z = m.z0 = -7 + ((i / 8) | 0) % 5 * 2.8; T.orbit.az = i * 0.7;
      if (T.cabin(m.x, 0.5, m.z)) continue;
      T.setAim(i % 2 === 0);
      T.step(1 / 60, 45);
      const c = T.cam.position;
      out.seen++;
      if (T.cabin(c.x, c.y, c.z) || c.y < T.ground(c.x, c.z) + 0.2) out.inside++;
    }
    T.setAim(false);
    T.set('shoulder', false);
    out.off = T.mode();
    T.set('shoulder', true);
    T.reset();
    T.view('town');
    document.querySelector('#guns button[value=shotgun]').click();
    return out;
  });
  say(far.view === 'shoulder' && far.off === 'town', 'walking goes over the shoulder, and switching that off goes back', far.view + ', ' + far.off);
  say(far.hit === far.n && far.n >= 6, 'what the cross is on is what gets hit, far out', `${far.hit} of ${far.n}, furthest ${far.furthest.toFixed(0)} m${far.miss.length ? '. ' + far.miss.join(', ') : ''}`);
  say(far.fair === 3, 'a near miss that looks like a hit is a hit, while aiming', far.fair + ' of 3');
  say(far.grow > 2.2, 'Aim brings far things close', `at least ${far.grow.toFixed(1)} times bigger`);
  say(far.inside === 0, 'the shoulder camera stays out of the cabin and out of the snow', `${far.inside} of ${far.seen}`);
  });
  await part('life', async () => {
  // ---- walking and daily life
  const life = await E(() => {
    const T = testburg,
      S = T.birds.map(() => ({})),
      acts = new Set();
    let slip = 0, planted = 0, near = 0, inside = 0;
    for (let i = 0; i < 60 * 120; i++) {
      T.tick(1 / 60);
      for (const b of T.birds) {
        const s = S[b.i];
        if (b.plan) acts.add(b.plan.k);
        if (b.st !== 'stand') { S[b.i] = {}; continue; }
        if (b.k.lie < 0.1 && !(b.k.leap > 0) && b.drop === undefined && !(b.slip > 0) && !b.hitR && !(b.k.dk > 0.01) && !(b.k.moodT > 0) && s.k === b.k)
          b.gait.feet.forEach((f, j) => {
            const w = s[j];
            if (!f.a && w && !w.a) (planted++, (slip = Math.max(slip, Math.hypot(f.x - w.x, f.z - w.z))));
            s[j] = { x: f.x, z: f.z, a: !!f.a };
          });
        else S[b.i] = { k: b.k };
        if (T.solids.some(q => { if (q.off) return false; const o = { x: b.x, y: 0.4, z: b.z, ox: b.x, oy: 0.4, oz: b.z }; q.out(o, 0.1); return o.x !== b.x || o.z !== b.z; })) inside++;
        for (const o of T.birds) if (o.i > b.i && o.st === 'stand' && Math.hypot(o.x - b.x, o.z - b.z) < 0.5) near++;
      }
    }
    return { slip, planted, near, inside, lost: T.birds.reduce((a, b) => a + (b.lost || 0), 0), acts: [...acts] };
  });
  say(life.slip === 0 && life.planted > 10000, 'planted feet never slide', `${life.planted} moments looked at`);
  say(life.inside === 0, 'nobody walks into anything', life.inside);
  say(life.near < 60, 'nobody stands inside anybody', `${life.near} moments`);
  say(life.lost / 2 <= limit.giveUpsPerMinute, 'walkers find their way', `gave up ${life.lost / 2} times a minute, limit ${limit.giveUpsPerMinute}`);
  say(life.acts.length >= 6, 'penguins do different things', life.acts.join(', '));
  });
  await part('ice', async () => {
  // ---- ice against snow
  const slide = await E(() => {
    const T = testburg,
      go = pond => {
        let s = 0;
        for (let n = 0; n < 4; n++) {
          T.set('pond', pond);
          T.reset();
          T.birds.forEach(b => (b.think = 99));
          const b = T.birds[0];
          b.x = b.k.x = -1.9;
          b.z = b.k.z = 2.95;
          T.tick(1 / 60);
          T.toss(b);
          const x = b.x;
          for (let j = 0; j < 160; j++) T.tick(1 / 60), (b.wake = false), (b.hp = 100);
          s += b.rag.x - x;
        }
        return s / 4;
      },
      r = [go(true), go(false)];
    T.set('pond', true);
    T.reset();
    return r;
  });
  say(slide[0] > slide[1] * 1.4, 'ice is more slippery than snow', slide.map(v => v.toFixed(1) + ' m').join(' against '));
  });
  await part('clothes', async () => {
  // ---- clothes
  const cloth = await E(() => {
    const T = testburg,
      { girth, front } = T;
    let n = 0, bad = 0, worst = 0;
    T.weather('clear');
    T.reset();
    T.set('outfits', false);
    T.plain();
    const G = ['shotgun', 'rifle', 'mackerel', 'sniper', 'bazooka'];
    for (let i = 0; i < 40; i++) {
      const b = T.birds[[0, 4, 1, 3, 5][i % 5]],
        q = b.k.p.g.position;
      T.shoot(G[i % 5], q.x, 0.8, q.z);
      if (i % 4 === 1) document.getElementById('bToss').click();
      for (let j = 0; j < 100; j++) {
        T.tick(1 / 60);
        if (j % 14) continue;
        for (const b of T.birds) {
          if (!b.shape || b.k.hidden) continue;
          for (const c of [b.cape, ...(b.act.ends || [])]) {
            if (!c?.m.visible) continue;
            for (const P of c.P) {
              if (P.held) continue;
              const m = b.shape.i,
                x = m[0] * P.x + m[4] * P.y + m[8] * P.z + m[12],
                y = m[1] * P.x + m[5] * P.y + m[9] * P.z + m[13],
                z = m[2] * P.x + m[6] * P.y + m[10] * P.z + m[14];
              if (y < 0.03 || y > 1) continue;
              const d = girth(y) - Math.hypot(x, z - (front(y) - girth(y)));
              n++;
              if (d > 0.004) (bad++, (worst = Math.max(worst, d)));
            }
          }
        }
      }
      if (i % 12 === 11) T.reset();
    }
    // how high the wind lifts the hem of a cape in a blizzard, light against heavy
    const lift = heavy => {
      T.set('heavy', heavy);
      T.reset();
      T.birds.forEach(b => (b.think = 999));
      T.weather('blizzard');
      let sum = 0;
      for (let j = 0; j < 900; j++) {
        T.tick(1 / 60);
        const b = T.birds[0];
        if (j > 300) for (const p of b.cape.P) if (p.j === 9) sum += p.y;
      }
      T.weather('clear');
      return (100 * sum) / (599 * 13);
    };
    const f = [lift(true), lift(false)];
    T.set('heavy', true);
    T.reset();
    return { n, bad, worst, f };
  });
  say((100 * cloth.bad) / cloth.n <= limit.clothInsidePercent && cloth.worst * 100 <= limit.clothInsideCm, 'capes and scarves stay outside the body', `${((100 * cloth.bad) / cloth.n).toFixed(2)}% of ${cloth.n} points inside, worst ${(cloth.worst * 100).toFixed(1)} cm`);
  say(cloth.f[0] < cloth.f[1], 'heavier clothes hang lower in the wind', 'hem at ' + cloth.f.map(v => v.toFixed(1)).join(' cm against ') + ' cm');
  });
  await part('hits', async () => {
  // ---- being hit
  const hits = await E(() => {
    const T = testburg,
      calmly = () => (T.reset(), T.birds.forEach(b => (b.think = 99)), T.tick(1 / 60)),
      out = { kinds: {}, twice: 0, move: {} };
    const b = T.birds[1],
      Q = new T.T.Quaternion(),
      Q0 = new T.T.Quaternion();
    for (const [n, s] of [['tap', 0.2], ['hit', 0.55], ['big', 0.95]]) {
      let sum = 0;
      for (const [z, h] of [['head', 0.95], ['belly', 0.55], ['low', 0.15]]) {
        const set = new Set();
        let was = '';
        for (let i = 0; i < 14; i++) {
          calmly();
          b.hitWas = was;
          T.takeHit(b, { x: Math.sin(i), z: Math.cos(i) }, h, s);
          const w = b.hitR.w;
          if (w === was) out.twice++;
          b.hitWas = was = w;
          set.add(w);
          let top = 0;
          b.k.p.tilt.getWorldQuaternion(Q0);
          for (let j = 0; j < 40; j++) {
            T.tick(1 / 60);
            b.k.p.tilt.getWorldQuaternion(Q);
            top = Math.max(top, Q.angleTo(Q0) + Math.hypot(b.x - b.home[0], b.z - b.home[1]) + Math.abs(1 - b.k.p.tilt.scale.y));
          }
          b.hitWas = w;
          sum += top / 42;
        }
        out.kinds[n + ' ' + z] = set.size;
      }
      out.move[n] = sum;
    }
    calmly();
    return out;
  });
  const few = Object.entries(hits.kinds).filter(k => k[1] < 3);
  say(!few.length && !hits.twice, 'at least three reactions for each place and strength, never the same twice running', few.join(' ') || Object.values(hits.kinds).reduce((a, b) => a + b, 0) + ' in all');
  say(hits.move.hit > hits.move.tap * 1.3 && hits.move.big > hits.move.hit * 1.3, 'harder hits move them more', Object.entries(hits.move).map(([k, v]) => k + ' ' + v.toFixed(2)).join(', '));
  });
  await part('review1', async () => {
  // ---- what the first independent review found (61 out of 100), so it can never quietly come back
  const review = await E(() => {
    const T = testburg,
      B = T.birds,
      mid = b => (b.k.p.tilt.updateWorldMatrix(true, false), new T.T.Vector3(0, 0.7, 0).applyMatrix4(b.k.p.tilt.matrixWorld));
    let chest = 0, jumps = 0, up = 0, deep = 0;
    T.set('outfits', false);
    T.plain();
    for (let i = 0; i < 24; i++) {
      T.reset();
      B.forEach(b => (b.think = 99));
      for (let j = 0; j < 20; j++) T.tick(1 / 60);
      const b = B[[0, 1, 4, 3, 5][i % 5]],
        g = b.k.p.g.position;
      T.shoot('sniper', g.x, g.y + 0.85, g.z);
      for (let j = 0; j < 12; j++) T.tick(1 / 60);
      if (b.hp < 100 || b.st !== 'stand') chest++;
    }
    T.reset();
    const last = [];
    for (let r = 0; r < 40; r++) {
      document.getElementById('bToss').click();
      let worst = 0;
      for (let j = 0; j < 300; j++) {
        const st = B.map(b => b.st);
        T.tick(1 / 60);
        B.forEach((b, i) => {
          const v = mid(b),
            free = b.k.hidden || b.drop !== undefined || b.k.moodT > 0 || b.k.dk > 0.01; // some emotes leap on purpose
          if (last[i] && !free && !last[i].free && v.distanceTo(last[i].v) > 0.35) jumps++;
          last[i] = { v, free };
          if (st[i] === 'up' && b.st === 'stand') up++;
        });
        if (j > 150) for (const a of B) for (const b of B) if (a.i < b.i && !a.k.hidden && !b.k.hidden) worst = Math.max(worst, 0.62 - mid(a).distanceTo(mid(b)));
      }
      if (worst > 0.25) deep++;
    }
    T.reset();
    T.set('outfits', true);
    return { chest, jumps, up, deep };
  });
  say(review.chest === 24, 'chest shots hurt, scarf or no scarf', `${review.chest} of 24`);
  say(review.up > 60 && review.jumps === 0, 'getting up never jumps', `${review.jumps} jumps in ${review.up} recoveries`);
  say(review.deep <= 4, 'bodies do not lie inside each other', `${review.deep} of 40 tosses, limit 4`);
  });
  await part('review2', async () => {
  // ---- what the second review found (71 out of 100)
  const second = await E(() => {
    const T = testburg,
      B = T.birds,
      V = new T.T.Vector3(),
      go = n => { while (n--) T.tick(1 / 60); };
    let gap = 0, shot = 0;
    T.set('outfits', false);
    for (let i = 0; i < 24; i++) {
      T.reset();
      go(40);
      const b = B[i % 6];
      if (b.st !== 'stand') continue;
      shot++;
      T.shoot(i % 3 ? 'rifle' : 'minigun', b.x, 0.75, b.z);
      for (let j = 0; j < 150; j++) {
        T.tick(1 / 60);
        if (b.rag || b.k.hidden) break;
        const [f, g] = b.gait.feet;
        if (!f.o.visible) continue; // in the middle of an emote, which brings its own feet
        V.set(0, 0.05, 0).applyMatrix4(b.k.p.torso.matrixWorld);
        gap = Math.max(gap, Math.hypot((f.x + g.x) / 2 - V.x, (f.z + g.z) / 2 - V.z));
      }
    }
    // who is who, after three changes of clothes, and after Reset
    T.set('outfits', true);
    T.reset();
    const usual = B.map(b => b.look),
      sign = ['x', 'h', 'h', 'h', 'h', 'h'];
    let lost = 0;
    for (let n = 0; n < 3; n++) {
      B.forEach(b => { b.st === 'stand' && !b.rag && T.restyle(b); });
      go(5);
      B.forEach((b, i) => { if (b.look[sign[i]] !== usual[i][sign[i]] || b.look.f !== usual[i].f) lost++; });
    }
    T.reset();
    const back = B.filter((b, i) => b.look === usual[i]).length;
    let alike = 0;
    for (const a of B) for (const b of B) if (a.i < b.i && Math.abs(a.form.h - b.form.h) < 0.045 && Math.abs(a.form.w - b.form.w) < 0.045) alike++;
    // each moving piece: run, stop, and see whether it was late and then came to rest
    T.set('outfits', false);
    const still = [], wild = [];
    const b = B[2];
    for (const id of T.MOVES) {
      T.reset();
      B.forEach(o => { o.think = 1e9; o.plan = null; if (o !== b) (o.x = -7), (o.z = -1.5 + o.i); });
      const slot = Object.entries(T.WARDROBE).find(([, L]) => L.some(w => w[0] === id))[0];
      T.dress(b, { p: 'solid', f: 0, [slot]: id });
      b.x = -3; b.z = 1.6; b.k.yaw = b.k.face = 1.5; b.think = 1e9;
      go(60);
      const read = () => b.sway.L.reduce((m, q) => Math.max(m, q.N ? Math.max(...q.N.map(p => Math.hypot(p.x - p.W.x, p.y - p.W.y, p.z - p.W.z))) : q.two ? q.go : Math.hypot(q.ax, q.az)), 0),
        rest = read();
      let top = 0;
      b.plan = { k: 'look', path: [[1, 1.6]], x: 1, z: 1.6, secs: 9 };
      for (let j = 0; j < 100; j++) go(1), (top = Math.max(top, Math.abs(read() - rest)));
      b.plan = null; b.think = 1e9;
      go(75);
      if (top < 0.02) still.push(id);
      const a = read(); go(1);
      if (Math.abs(read() - a) > 0.03) wild.push(id);
    }
    T.plain();
    T.reset();
    T.set('outfits', true);
    return { gap, shot, lost, back, alike, still, wild, n: T.MOVES.length };
  });
  say(second.shot >= 20 && second.gap < limit.feetGapCm / 100, 'feet keep up with a body that is shot', `furthest ${(second.gap * 100).toFixed(0)} cm in ${second.shot} attacks, limit ${limit.feetGapCm}`);
  say(!second.lost && second.back === 6, 'each keeps its color and its own piece, and Reset brings back the usual outfit', `${second.lost} lost, ${second.back} of 6 back`);
  say(!second.alike, 'no two bodies are alike', second.alike);
  say(!second.still.length && !second.wild.length, `clothes swing when they walk and settle when they stop (${second.n} kinds)`, [...second.still.map(k => k + ' never moved'), ...second.wild.map(k => k + ' never settled')].join(', '));
  });
  await part('review4', async () => {
  // ---- what the fourth review found about the picture (66 out of 100). The shooting faults of that review are built, and checked, elsewhere
  const q = await open(browser, url, { width: 390, height: 844, sharp: 0.35 }),
    Q = (f, a) => q.evaluate(f, a);
  await Q(() => {
    const T = testburg, gl = T.R.getContext(), V = T.T.Vector3, hide = [];
    T.scene.traverse(o => {
      if (o.isDirectionalLight) o.castShadow = false; // a shadow is not something in the way
      if (o.isSprite || o.isPoints || o.shaft || (o.material?.isShaderMaterial && o.material.transparent && o.renderOrder >= 4 && !o.material.uniforms.uSeed)) o.layers.set(9); // nor is light, or snow in the air
      if (o.material?.defines && 'GROUND' in o.material.defines) window.ground = o;
    });
    for (const k of ['lives', 'outfits', 'sway']) T.set(k, false);
    // the part of the picture that changes when something is taken out of it
    const shot = () => { T.R.setRenderTarget(null); T.R.render(T.scene, T.cam); const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, a = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, a); return { w, h, a }; };
    const diff = (p, q, [x0, y0, x1, y1] = [0, 0, 1, 1]) => { let n = 0, m = 0; for (let y = (p.h * y0) | 0; y < p.h * y1; y++) for (let x = (p.w * x0) | 0; x < p.w * x1; x++) { const i = (y * p.w + x) * 4; m++; if (Math.abs(p.a[i] - q.a[i]) + Math.abs(p.a[i + 1] - q.a[i + 1]) + Math.abs(p.a[i + 2] - q.a[i + 2]) > 30) n++; } return n / m; };
    const from = near => { const n = T.cam.near; T.cam.near = near; T.cam.updateProjectionMatrix(); const s = shot(); T.cam.near = n; T.cam.updateProjectionMatrix(); return s; };
    const without = (L, f) => { for (const b of L) Object.defineProperty(b.k.p.g, 'visible', { get: () => false, set() {}, configurable: true }); T.step(0); const r = f(); for (const b of L) delete b.k.p.g.visible, (b.k.p.g.visible = true); return r; };
    const put = (x, z, az, aim) => { T.me.x = x; T.me.z = z; T.walk.vx = T.walk.vz = 0; T.walk.roam = true; T.orbit.az = az; T.me.yaw = az + Math.PI; T.aiming.pitch = -0.07; T.setAim(aim); T.step(1 / 60, 80); T.me.x = x; T.me.z = z; T.step(1 / 60); };
    window.P4 = { shot, diff, from, without, put, V };
  });
  const wall = await Q(() => {
    const T = testburg, { put, shot, diff, without, V } = P4, ray = new T.T.Raycaster(), L = [];
    let sd = 5;
    const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    T.reset();
    T.view('shoulder');
    T.birds.forEach((b, i) => { b.x = 40 + i; b.z = 40; b.think = 1e9; });
    while (L.length < 60) {
      const x = -9 + rnd() * 17, z = -7 + rnd() * 13;
      if (T.blocked(x, z, 0.35)) continue;
      let hit = null, best = 1.3;
      for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283; ray.set(new V(x, T.ground(x, z) + 0.5, z), new V(Math.sin(a), 0, Math.cos(a))); ray.far = best; const h = ray.intersectObjects(T.walls(), false)[0]; if (h) (best = h.distance), (hit = a); }
      if (hit !== null) L.push([x, z, hit]);
    }
    const out = [0, 0, 0];
    for (const aim of [false, true]) for (const [x, z, a] of L) {
      put(x, z, a, aim);
      const all = shot(), none = without([T.me], shot);
      if (diff(all, none) > 0.3) out[aim ? 1 : 0]++;
      if (diff(all, none, [0.47, 0.57, 0.53, 0.67]) > 0.3) out[2]++;
    }
    T.setAim(false);
    return out;
  });
  say(wall[0] + wall[1] === 0, 'with your back to a wall, you do not fill the picture', `over 30%: ${wall[0]} of 60 at rest, ${wall[1]} of 60 aiming; on the cross ${wall[2]} of 120. Version 13: 38, 22`);
  // and out in the open you are all there: the same picture with the switch off
  const solid = await Q(() => {
    const T = testburg, { put, shot, diff } = P4;
    let worst = 0;
    T.reset();
    T.view('shoulder');
    T.birds.forEach((b, i) => { b.x = 40 + i; b.z = 40; b.think = 1e9; });
    for (const aim of [false, true]) for (const [x, z, az] of [[0.7, 5.1, 0.1], [0.7, 5.1, -0.6], [-1, 4.6, 0.4], [2.2, 4.8, 0]]) {
      put(x, z, az, aim);
      T.scene.traverse(o => o.isInstancedMesh && o.material.defines?.GRAIN && (o.visible = false));
      T.step(0);
      const a = shot();
      T.set('clear', false);
      T.step(0);
      const b = shot();
      T.set('clear', true);
      worst = Math.max(worst, diff(a, b, aim ? [0, 0.1, 0.3, 0.5] : [0.05, 0.25, 0.55, 0.7]));
    }
    T.setAim(false);
    T.scene.traverse(o => o.isInstancedMesh && o.material.defines?.GRAIN && (o.visible = true));
    return worst;
  });
  say(solid < 0.01, 'in the open you are not see-through', `${(solid * 100).toFixed(1)}% of you differs`);
  const sweep = await Q(() => {
    const T = testburg, { put, shot, diff, from, V } = P4;
    T.reset();
    T.view('shoulder');
    ground.visible = false;
    let n = 0, over = 0;
    for (const x of [-6, -4, -2, 0, 2, 4, 6]) for (const z of [-2, -0.5, 1, 2.5, 4, 5.5]) {
      if (T.blocked(x, z, 0.35) || T.birds.some(b => Math.hypot(b.home[0] - x, b.home[1] - z) < 0.75)) continue;
      for (let i = 0; i < 8; i++) {
        put(x, z, (i * Math.PI) / 4, false);
        const g = T.me.k.p.g.position, d = new V(g.x, g.y + 0.6, g.z).sub(T.cam.position).dot(T.cam.getWorldDirection(new V()));
        n++;
        if (d > 0.9 && diff(shot(), from(d - 0.62)) > 0.25) over++;
      }
    }
    ground.visible = true;
    return { n, over };
  });
  say(sweep.over === 0, 'nothing stands between the shoulder camera and you', `${sweep.over} of ${sweep.n} views with over a quarter covered. Version 13: 53`);
  const round = await Q(() => {
    const T = testburg, { shot, diff, from, without, V } = P4;
    T.reset();
    T.view('town');
    ground.visible = false;
    T.scene.traverse(o => o.material?.uniforms?.uSeed && o.layers.set(9)); // the fire is something to look at
    let bad = 0;
    for (let i = 0; i < 12; i++) for (const d of [6, 10.4, 15]) {
      Object.assign(T.orbit, { az: (i * Math.PI) / 6, d, el: 0.17 });
      T.step(1 / 30, 90);
      const m = new V(1, 0.9, 0.1).sub(T.cam.position).dot(T.cam.getWorldDirection(new V()));
      if (without([...T.birds, T.me], () => diff(shot(), from(m - 1.5), [0.3, 0.4, 0.7, 0.68])) > 0.15) bad++;
    }
    ground.visible = true;
    return bad;
  });
  say(round === 0, 'the middle of the town is in view from every side', `${round} of 36 upright. Version 13: 20`);
  // the lens glides whatever changes it: another gun, or letting go of a zoomed-in aim. In both views
  const glide = await Q(() => {
    const T = testburg, gun = w => [...document.getElementById('guns').children].find(b => b.value === w).click(), size = () => 1 / Math.tan((T.cam.fov * Math.PI) / 360);
    let worst = 1;
    const go = n => { for (let i = 0, was = size(); i < n; i++) { T.step(1 / 60); const s = size(); worst = Math.max(worst, s / was, was / s); was = s; } };
    for (const v of ['shoulder', 'first']) {
      T.reset(); T.view(v); gun('rifle'); T.step(1 / 60, 60);
      T.setAim(true); go(60); let w = size(); gun('sniper'); go(60);
      if (size() < w * 2) return { worst: 99 };
      gun('shotgun'); go(60); T.aiming.zoom = 2.35; go(60); T.setAim(false); go(60); gun('sniper'); T.setAim(true); go(60); T.setAim(false); go(60);
    }
    return { worst };
  });
  say(glide.worst < 1.2, 'the lens never jumps', `at most ${glide.worst.toFixed(2)} times larger or smaller from one picture to the next`);
  // every weapon in every view, and the picture never goes black
  const black = await Q(() => {
    const T = testburg, { shot } = P4, bad = [], fin = () => [...T.cam.matrixWorld.elements, T.cam.fov, T.eye.k].every(Number.isFinite);
    for (const v of ['town', 'shoulder', 'first', 'follow']) for (const b of document.getElementById('guns').children) {
      T.reset(); T.view(v); b.click();
      for (let i = 0; i < 20; i++) { T.fire(195, 480); T.step(1 / 60, 34); if (!fin()) { bad.push(b.value + ' in ' + v); break; } } // a number gone wrong stays wrong
      const p = shot(); let l = 0; for (let i = 0; i < p.a.length; i += 40) l += p.a[i + 1];
      if (l / (p.a.length / 40) < 25) bad.push('black: ' + b.value + ' in ' + v);
    }
    T.eye.k = 1; T.reset(); if (T.eye.k) bad.push('Reset keeps the kick');
    return [...new Set(bad)];
  });
  say(!black.length, 'no weapon turns the picture black, 20 shots each in four views', black.join());
  // tossed out of town: under the snow, and up again at home. Where the body itself is, whatever it hangs from
  const toss = await Q(() => {
    const T = testburg, B = T.birds, v = new P4.V();
    T.set('lives', true); T.reset();
    const at = b => { b.k.p.g.updateMatrixWorld(true); v.setFromMatrixPosition(b.k.p.torso.matrixWorld); return [v.x, v.y, v.z]; };
    let jumps = 0, gone = 0, n = 0;
    for (let r = 0; r < 40; r++) {
      document.getElementById('bToss').click(); n += 6;
      for (let j = 0; j < 420; j++) {
        const was = B.map(b => (b.k.hidden ? null : at(b)));
        T.tick(1 / 60);
        B.forEach((b, i) => { if (b.k.hidden) return void (was[i] && (gone++, was[i][1] > T.ground(was[i][0], was[i][2]) - 0.1 && jumps++)); const p = at(b); if (was[i] ? Math.hypot(p[0] - was[i][0], p[1] - was[i][1], p[2] - was[i][2]) > 1 : p[1] > T.ground(p[0], p[2]) + 0.3) jumps++; });
      }
    }
    T.set('lives', false);
    return { jumps, gone, n };
  });
  say(toss.jumps === 0 && toss.gone > 5, 'tossed penguins do not blink home', `${toss.jumps} jumps in ${toss.n} tosses, ${toss.gone} dug themselves home`);
  // a wardrobe's worth of changes, twice: the second time there is nothing new to make
  const kept = await Q(() => {
    const T = testburg, M = T.R.info.memory, go = () => { for (const [s, L] of Object.entries(T.WARDROBE)) for (const w of L) T.dress(T.birds[2], { p: 'none', h: 'none', [s]: w[0] }), T.step(1 / 60, 2); };
    T.reset(); go(); go(); const a = M.geometries; go(); return M.geometries - a;
  });
  say(kept <= 2, 'changing clothes leaves nothing behind in memory', `${kept} shapes after 83 changes. Version 13: 2 for every change`);
  // Before and After end in the view they began in, and Weapons testing has no cross of its own over it
  const views = await Q(() => {
    const T = testburg, bad = [], ba = i => document.getElementById('ba').children[i].click();
    T.reset(); T.view('shoulder'); T.orbit.az = 1.3; T.step(1 / 60, 5);
    ba(0); T.step(1 / 60, 5); if (T.mode() !== 'town') bad.push('Before shows the shoulder view'); ba(1); T.step(1 / 60, 5);
    if (T.mode() !== 'shoulder' || Math.abs(T.orbit.az - 1.3) > 0.01) bad.push('After does not go back');
    T.setAim(true); T.range.open(true); T.step(1 / 60, 3); if (!document.getElementById('cross').hidden) bad.push('a cross over Weapons testing'); 
    const top = Math.max(...['ba', 'bNote'].map(i => document.getElementById(i).getBoundingClientRect().bottom));
    for (const b of document.getElementById('rTags').children) if (b.offsetWidth && b.getBoundingClientRect().top < top) bad.push('a label over the top row');
    T.range.open(false);
    return bad;
  });
  say(!views.length, 'Before and After keep your view, and the cross stays in town', views.join());
  // by day, and in a storm through the longest lens
  const light = await Q(() => {
    const T = testburg, { shot } = P4, L = p => { let n = 0, m = 0; for (let i = 0; i < p.length; i += 4, m++) if (0.2126 * p[i] + 0.7152 * p[i + 1] + 0.0722 * p[i + 2] > 229) n++; return n / m; };
    const read = () => { T.step(1 / 60); const gl = T.R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, a = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, a); return a; };
    T.reset(); T.view('town'); T.scene.traverse(o => o.layers.set(0)); T.hour('day'); T.step(1 / 30, 60);
    const day = L(read()); T.hour('dusk'); return { day };
  });
  say(light.day < 0.1, 'day is not too bright', `${(light.day * 100).toFixed(1)}% of the picture above 90%. Version 13: 21`);
  say(!q.errors.length, 'and no errors on the way', q.errors.join(' | '));
  await q.close();
  });
  await part('weapons', async () => {
  // ---- Weapons testing: every weapon used from start to finish on the snowman, then on somebody in town
  const arms = await E(() => {
    const T = testburg,
      R = T.range,
      go = n => { while (n--) T.tick(1 / 60); },
      bad = [], miss = [];
    T.set('outfits', false);
    R.WEAPONS.forEach((w, i) => {
      try {
        R.open(true);
        R.S.loop = false;
        R.pick(i);
        go(20);
        R.go();
        go(Math.ceil(w.dur * 60) + 90);
        if (R.S.u >= 0) bad.push(w.id + ' never finished');
        T.reset();
        R.take();
        const b = T.birds[1], d = w.melee ? 1.15 : w.id === 'squeezebox' ? 1.6 : 3.4;
        T.birds.forEach((o, j) => { o.plan = null; o.think = 1e9; if (o !== b) (o.x = -7), (o.z = -1.5 + j); });
        T.me.yaw = Math.PI;
        go(30);
        b.x = T.me.x; b.z = T.me.z - d; b.st = 'stand';
        R.fire(new T.T.Vector3(b.x, 0.75, b.z));
        let hit = false;
        for (let n = 0; n < w.dur * 60 + 120; n++) {
          if (!b.hitR && b.st === 'stand' && Math.hypot(b.fvx, b.fvz) < 0.3) (b.x = T.me.x), (b.z = T.me.z - d);
          go(1);
          b.plan = null; b.think = 1e9;
          if (b.hitR || b.st !== 'stand' || b.rag) hit = true;
        }
        if (!hit) miss.push(w.id);
        if (T.me.k.p.g.visible || !R.out) bad.push(w.id + ' two of you in town');
        if (R.shots.length > 40) bad.push(w.id + ' leaves things flying');
        R.leave();
        go(2);
        if (!T.me.k.p.g.visible) bad.push(w.id + ' you did not come back');
      } catch (e) {
        bad.push(w.id + ': ' + e.message);
        R.open(false);
      }
    });
    T.reset();
    T.set('outfits', true);
    return { n: R.WEAPONS.length, bad, miss };
  });
  say(!arms.bad.length, `all ${arms.n} weapons in Weapons testing work to the end, on the range and in town`, arms.bad.join(', '));
  say(!arms.miss.length, 'each of them reaches a penguin in town', arms.miss.length ? 'missed: ' + arms.miss.join(', ') : '');
  });
  await part('pace', async () => {
  // ---- keeping the picture moving, on made-up phones: pictures a second for a given sharpness
  const pace = await E(() => {
    const run = (f, n = 600) => {
      localStorage.removeItem('testburg-sharp');
      const p = new testburg.Pace(1.5), L = [], C = [];
      for (let i = 0; i < n; i++) { const v = Math.min(60, f(p.at)); L.push(v); if (p.tick(v)) C.push(p.at); }
      localStorage.removeItem('testburg-sharp');
      return { L, C, at: p.at, held: p.held };
    };
    const slow = run(s => 62 / (s * s)), held = run(() => 30), good = run(() => 60), edge = run(s => 118 / (s * s));
    return { soon: slow.L.findIndex(v => v >= 52), slow: slow.L.at(-1), held: [held.held, held.at, held.C.length], good: [good.at, good.C.length], edge: [edge.L.at(-1), edge.C.length] };
  });
  say(pace.soon >= 0 && pace.soon <= 5 && pace.slow >= 52, 'a phone at 28 fps is smooth within three seconds', `${pace.soon / 2} s, then ${Math.round(pace.slow)} fps`);
  say(pace.held[0] && pace.held[1] === 1.5 && pace.held[2] <= 3, 'a phone held at 30 keeps its sharp picture', JSON.stringify(pace.held));
  say(pace.good[0] === 1.5 && !pace.good[1] && pace.edge[0] >= 50 && pace.edge[1] <= 14, 'the sharpness does not keep jumping about', `${pace.edge[1]} changes in five minutes on a phone at the edge`);
  });
  await part('tidy', async () => {
  const tidy = await E(() => {
    const T = testburg,
      out = { bad: [] };
    // the camera, all the way round at every distance, against the cabin walls
    T.reset();
    const o = { ...T.orbit };
    let inside = 0;
    for (const d of [2.4, 5, 8, 12, 17])
      for (let i = 0; i < 24; i++) {
        Object.assign(T.orbit, { d, az: (i / 24) * 2 * Math.PI, el: 0.12 });
        T.step(1 / 60, 40);
        const c = T.cam.position;
        if (T.cabin(c.x, c.y, c.z)) inside++;
      }
    Object.assign(T.orbit, o);
    if (inside) out.bad.push('camera inside the cabin ' + inside);
    // reset in the middle of an attack, with a window broken and the crates down
    T.reset();
    const n = T.solids.length,
      glow = T.halos[0].material.opacity;
    for (const p of T.props) if (['glass', 'crate'].includes(p.kind) && p.m.position.y < 1.6) T.smash(p, { x: 0, y: 0, z: 1 });
    for (let j = 0; j < 90; j++) T.tick(1 / 60);
    const g = T.birds[1].k.p.g.position;
    T.shoot('mackerel', g.x, 0.9, g.z);
    for (let j = 0; j < 12; j++) T.tick(1 / 60);
    T.reset();
    for (let j = 0; j < 60; j++) T.tick(1 / 60);
    if (T.solids.length !== n) out.bad.push('collision boxes left behind');
    if (Math.abs(T.halos[0].material.opacity - glow) > 0.01) out.bad.push('lamp still dim');
    if (T.birds.some(b => b.hp < 100 || b.rag)) out.bad.push('attack carried on');
    if (T.me.x !== T.me.x0) out.bad.push('player not back');
    return out;
  });
  say(!tidy.bad.length, 'the camera stays out of the cabin, and Reset puts everything back', tidy.bad.join(', '));
  });
  await part('stroll', async () => {
  // ---- walking about: two minutes of a thumb going everywhere
  const stroll = await E(() => {
    const T = testburg,
      m = T.me,
      W = T.walk,
      S = [],
      seen = new Set();
    let inside = 0, slip = 0, jump = 0;
    T.reset();
    let px = m.x, pz = m.z;
    for (let i = 0; i < 60 * 120; i++) {
      if (i % 80 === 0) {
        const a = Math.random() * 6.28,
          q = Math.random() < 0.15 ? 0 : 1;
        W.x = Math.cos(a) * q;
        W.y = Math.sin(a) * q;
      }
      T.tick(1 / 60);
      const o = { x: m.x, y: 0.4, z: m.z, ox: m.x, oy: 0.4, oz: m.z };
      for (const s of T.solids) s.off || s.out(o, 0.2);
      if (o.x !== m.x || o.z !== m.z) inside++;
      if (Math.hypot(m.x - px, m.z - pz) > 0.2) jump++;
      px = m.x;
      pz = m.z;
      seen.add(Math.round(m.x) + ',' + Math.round(m.z));
      m.gait.feet.forEach((f, j) => {
        const w = S[j];
        if (w && !w.a && !f.a) slip = Math.max(slip, Math.hypot(f.x - w.x, f.z - w.z));
        S[j] = { x: f.x, z: f.z, a: !!f.a };
      });
    }
    W.x = W.y = 0;
    T.reset();
    return { inside, slip, jump, places: seen.size, home: m.x === 0.7 && m.z === 5.1 };
  });
  say(!stroll.inside && !stroll.slip && !stroll.jump && stroll.places > 80 && stroll.home, 'you can walk all over town, not through things, and Reset brings you back', `${stroll.places} places, ${stroll.inside} inside, ${stroll.jump} jumps`);
  });
  await part('wardrobe', async () => {
  // ---- the whole wardrobe and every emote
  const wear = await E(() => {
    const T = testburg,
      bad = [];
    let n = 0, m = 0;
    const b = T.birds[1],
      fine = () => [...b.k.p.g.position.toArray(), ...b.k.p.tilt.quaternion.toArray(), ...b.k.p.head.quaternion.toArray()].every(Number.isFinite);
    T.reset();
    T.birds.forEach(b => (b.think = 1e9));
    T.set('outfits', false); // nobody changes clothes by themselves meanwhile
    T.plain();
    const before = T.cloths.length;
    for (const [k, L] of Object.entries(T.WARDROBE))
      for (const [id] of L) {
        if (id === 'none') continue;
        try {
          T.dress(b, { f: 0, p: 'solid', [k]: id });
          T.step(1 / 60, 4);
          if (!fine()) throw 0;
          n++;
        } catch (e) { bad.push(k + ' ' + id); }
      }
    T.plain();
    if (T.cloths.length !== before) bad.push('cloth left behind');
    T.EMOTES.forEach((e, i) => {
      try {
        T.emote(1, i);
        let j = 0;
        do T.tick(1 / 60), j++; while (j < 720 && (b.k.moodT > 0 || j < 5));
        T.step(1 / 60, 30);
        if (!fine() || j >= 720) throw 0;
        if (Math.hypot(b.x - b.home[0], b.z - b.home[1]) > 0.3) bad.push('emote ' + e[0] + ' wandered off');
        b.plan = null;
        b.think = 1e9;
        m++;
      } catch { bad.push('emote ' + e[0]); }
    });
    T.set('outfits', true);
    T.reset();
    return { bad, n, m };
  });
  say(!wear.bad.length, `every outfit piece (${wear.n}) and emote (${wear.m}) works`, wear.bad.slice(0, 8).join(', '));
  });
  await part('switches', async () => {
  // ---- each switch alone, then everything at once, hard
  const odd = await E(keys => {
    const T = testburg,
      bad = [],
      look1 = why => {
        for (const b of T.birds) for (const v of [b.x, b.z, b.k.p.g.position.y, b.k.p.head.quaternion.x, b.gait.feet[0].x, b.gait.roll]) if (!Number.isFinite(v)) return bad.push(why);
        for (const c of T.cloths) for (const v of c.m.geometry.attributes.position.array) if (!Number.isFinite(v)) return bad.push(why);
      };
    for (const k of keys) {
      const was = T.F[k];
      T.set(k, !was);
      T.step(1 / 60, 12);
      look1(k);
      T.set(k, was);
      T.step(1 / 60, 3);
    }
    T.set('outfits', true);
    const G = Object.keys(T.W);
    for (let i = 0; i < 90; i++) {
      const b = T.birds[i % T.birds.length];
      T.shoot(G[(i * 5) % G.length], b.x, 0.9, b.z);
      if (i % 17 === 0) document.getElementById('bToss').click();
      if (i % 23 === 0) T.weather(['snow', 'blizzard', 'clear'][(i / 23) % 3 | 0]);
      if (i % 31 === 0) T.fade(['day', 'night', 'alpen'][(i / 31) | 0]);
      for (let j = 0; j < 40; j++) T.tick(1 / 60);
      look1('stress ' + i);
      if (T.birds.some(b => b.st === 'stand' && (Math.abs(b.x) > 11 || Math.abs(b.z) > 8))) bad.push('out of town ' + i);
    }
    T.weather('clear');
    T.hour('dusk');
    return bad;
  }, features.map(f => f.key));
  say(!odd.length, `all ${features.length} switches, then a minute of everything at once`, odd.slice(0, 5).join(', '));
  say(!p.errors.length, 'no errors on the way', p.errors.slice(0, 3).join(' | '));
  });
  await part('cost', async () => {
  // ---- cost
  const cost = await E(() => {
    const T = testburg;
    seed(7);
    T.reset();
    T.set('outfits', false);
    T.plain();
    T.step(1 / 60, 60);
    const a = T.info(),
      ms = () => { const t = performance.now(); for (let i = 0; i < 300; i++) T.tick(1 / 60); return (performance.now() - t) / 300; };
    const after = ms();
    T.after(false);
    const before = ms();
    T.after(true);
    T.reset();
    T.weather('blizzard');
    let r = 0;
    for (let i = 0; i < 8; i++) {
      T.shoot(['minigun', 'bazooka'][i % 2], T.birds[i % 6].x, 0.7, T.birds[i % 6].z);
      T.step(1 / 60, 25);
      r = Math.max(r, T.info().calls);
    }
    T.weather('clear');
    T.reset();
    T.birds.forEach(b => T.restyle(b));
    T.step(1 / 60, 60);
    const d = T.info();
    T.set('outfits', true);
    return { dressed: d.calls, dressedTris: d.triangles, calls: a.calls, tris: a.triangles, rough: r, after, before };
  });
  say(cost.calls <= limit.calmDraws, 'draws in a calm town', `${cost.calls}, limit ${limit.calmDraws}`);
  say(cost.tris <= limit.calmTriangles, 'triangles', `${cost.tris}, limit ${limit.calmTriangles}`);
  say(cost.dressed <= limit.dressedDraws && cost.dressedTris <= limit.dressedTriangles, 'everybody in random outfits', `${cost.dressed} draws, limit ${limit.dressedDraws}; ${cost.dressedTris} triangles, limit ${limit.dressedTriangles}`);
  say(cost.rough <= limit.roughDraws, 'draws in the thick of it', `${cost.rough}, limit ${limit.roughDraws}`);
  // a switched-off part has to be skipped, or every speed test says that it was free
  const skip = await E(keys => {
    const T = testburg,
      gl = document.getElementById('view').getContext('webgl2'),
      px = new Uint8Array(4),
      time = () => {
        const a = [];
        for (let i = 0; i < 7; i++) {
          const t = performance.now();
          T.step(1 / 60, 1);
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
          a.push(performance.now() - t);
        }
        return a.sort((x, y) => x - y)[3];
      };
    T.reset();
    time();
    const all = time();
    keys.forEach(k => T.set(k, false));
    time();
    const none = time();
    keys.forEach(k => T.set(k, true));
    time();
    return 1 - none / ((all + time()) / 2);
  }, features.filter(f => f.key !== 'gore' && !f.off).map(f => f.key));
  say(skip > 0.1, 'switching everything off really saves drawing', `${Math.round(skip * 100)}% here, at least 10% wanted`);
  say(null, 'code time on this computer (not a limit)', `${cost.after.toFixed(2)} ms a tick, Before ${cost.before.toFixed(2)}`);
  });
  // ---- blasts: as big as ever, with fewer layers to draw
  await part('blasts', async () => {
    const b = await E(BLAST);
    say(b.size >= 0.88, 'a lean blast is as big as the old one', `${Math.round(b.size * 100)}% of it, at least 88% wanted`);
    say(Math.max(b.layers, b.far) <= limit.smokeLayers && b.layers < b.old * 0.8, 'smoke does not pile up over the screen', `${b.layers.toFixed(1)} layers in the closest blast, limit ${limit.smokeLayers}; the old way ${b.old.toFixed(1)}. Through the long lens ${b.far.toFixed(1)}`);
    say(!b.fresh.length, 'nothing is left to get ready when the first shot is fired', b.fresh.join(', '));
  });
  // ---- the tools: reports, verdicts, the speed test
  await part('tools', async () => {
    const t = await E(TOOLS);
    say(!t.length, 'a report opens again just as it was, verdicts are kept, and the speed test puts everything back', t.join(', '));
  });
  await p.close();
  await part('pictures', async () => {
  // ---- pictures: the same moments every time, compared with the last ones somebody looked at and kept
  const q = await open(browser, url),
    shots = {
      dusk: [['T.step(1/60,30)']],
      walk: [['T.step(1/60,200)']],
      night: [["T.reset();T.hour('night');T.step(1/60,120)"]],
      blizzard: [["T.hour('day');T.weather('blizzard');T.step(1/60,420)"]],
      clothes: [["T.weather('clear');T.hour('day');T.step(1/60,400);T.reset();T.birds.forEach(b=>(b.think=99));T.look=[0,2.4,2.8];T.step(1/60,40)"]],
      outfits: [["T.reset();T.look=null;T.birds.forEach(b=>{b.think=99;T.restyle(b)});T.step(1/60,70)"]],
      reel: [["T.reset();T.set('outfits',false);T.plain();T.birds.forEach(b=>(b.think=99));T.look=[2,.2,3.2];T.step(1/60,5);T.takeHit(T.birds[2],{x:0,z:-1},1,.9,'reel');T.step(1/60,16)"]],
      boom: [["T.look=null;T.reset();T.step(1/60,5);T.shoot('bazooka',1.4,.4,-.1);T.step(1/60,34)"]],
    };
  if (keep) fs.mkdirSync(refs, { recursive: true });
  for (const [n, [[code]]] of Object.entries(shots)) {
    const jpg = await q.evaluate(c => { const T = testburg; seed(99); return eval(c); }, code),
      ref = path.join(refs, n + '.jpg');
    fs.writeFileSync(path.join(out, n + '.jpg'), Buffer.from(jpg.split(',')[1], 'base64'));
    if (keep) { fs.copyFileSync(path.join(out, n + '.jpg'), ref); continue; }
    if (!fs.existsSync(ref)) { say(null, `picture ${n}`, 'no kept picture yet'); continue; }
    const d = await q.evaluate(async ([a, b]) => {
      const px = async s => { const i = new Image(); i.src = s; await i.decode(); const c = document.createElement('canvas'); c.width = 225; c.height = 160; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 225, 160); return x.getImageData(0, 0, 225, 160).data; };
      const [x, y] = [await px(a), await px(b)];
      let s = 0;
      for (let i = 0; i < x.length; i++) s += Math.abs(x[i] - y[i]);
      return s / (x.length * 0.75);
    }, [jpg, 'data:image/jpeg;base64,' + fs.readFileSync(ref).toString('base64')]);
    say(d <= limit.pictureChange ? true : null, `picture ${n}`, `${d.toFixed(1)} of 255 different${d > limit.pictureChange ? '. Look at test/out, then run npm run pictures if it is meant to' : ''}`);
  }
  if (keep) say(true, 'pictures kept', 'look at them before you commit');
  await q.close();
  });
  await part('controls', async () => {
  // ---- every control: nothing lies over it, and pressing it changes what it should
  for (const [width, height] of [[402, 758], [844, 390]]) {
    const m = await open(browser, url, { width, height, sharp: 0.35 });
    const bad = await m.evaluate(() => {
      const T = testburg,
        $ = s => document.querySelector(s),
        bad = [];
      let n = 0;
      const press = (s, did) => {
        n++;
        const e = $(s);
        e.scrollIntoView({ block: 'center', inline: 'center' });
        const r = e.getBoundingClientRect(),
          top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        if (!top || !(e.contains(top) || top.contains(e))) return bad.push(s + ' is covered or off the screen');
        if (getComputedStyle(e).pointerEvents === 'none') return bad.push(s + ' ignores touches');
        e.click();
        T.tick(1 / 60);
        if (did && !did()) bad.push(s + ' does nothing');
      };
      const lit = s => $(s).getAttribute('aria-pressed') === 'true';
      press('#bMenu', () => !$('#menu').hidden && !$('#sheet').hidden);
      const tab = n => press(`#tabs button[value=${n}]`, () => !$('#' + n).hidden && [...document.querySelectorAll('#menu>div')].filter(d => !d.hidden).length === 1);
      for (const k of [...document.querySelectorAll('#list input')].map(i => i.name)) {
        const was = T.F[k];
        press('#sw-' + k, () => T.F[k] !== was);
        press('#sw-' + k, () => T.F[k] === was);
      }
      press('#allOff', () => !T.F.light);
      press('#allOn', () => T.F.light);
      press('#nOn', () => !T.F.walk);
      press('#nOn', () => T.F.walk && !T.F.ink);
      for (const f of document.querySelectorAll('.try .say')) for (const v of ['good', 'work']) { const s = `.say button[name=${f.firstChild.name}][value=${v}]`; press(s, () => lit(s)); press(s, () => !lit(s)); }
      tab('town');
      for (const h of ['day', 'alpen', 'night', 'dusk']) press(`#hours button[value=${h}]`, () => lit(`#hours button[value=${h}]`));
      for (const w of ['snow', 'blizzard', 'clear']) press(`#wx button[value=${w}]`, () => T.sky.kind === w);
      if (!$('#bHunt')) bad.push('no Find what is slow');
      for (const b of ['#bSlow', '#bSlow', '#bSnd', '#bSnd']) { const was = lit(b); press(b, () => lit(b) !== was); }
      press('#bToss', () => T.birds.some(b => b.rag));
      press('#bReset', () => !T.birds.some(b => b.rag));
      press('#bBare', () => !$('#bMenu').checkVisibility() && $('#menu').hidden);
      $('#view').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1, clientX: 5, clientY: 200 }));
      if (!$('#bMenu').checkVisibility()) bad.push('the buttons do not come back');
      press('#bMenu', () => !$('#town').hidden);
      tab('test');
      if (!$('#past').children.length) bad.push('no past speed tests');
      press('#bSaid', () => !$('#res').hidden && $('#menu').hidden);
      press('#resX', () => $('#res').hidden);
      press('#bNote', () => !$('#note').hidden);
      press('#resX', () => $('#res').hidden);
      press('#bMenu');
      tab('style');
      press('#bDance', () => T.birds.some(b => b.k.moodT > 0));
      for (const b of ['#bMix', '#bDress', '#bPlain']) press(b);
      press('#walk button[value=h]', () => !$('#tell').hidden);
      const name = $('#tellT').textContent;
      press('#tellN', () => $('#tellT').textContent !== name);
      press('#tellB', () => $('#tellT').textContent === name);
      press('#tellH', () => lit('#tellH'));
      press('#tellX', () => $('#tell').hidden);
      for (const v of ['Shoulder', 'First', 'Follow', 'Town']) {
        press('#bView', () => $('#bView').textContent.includes(v));
        if (v === 'Shoulder' || v === 'First') for (const s of [true, false]) press('#bAim', () => T.aiming.want === s);
        if (v === 'Shoulder') for (const s of [-1, 1]) press('#bSide', () => T.aiming.side === s);
      }
      for (const g of [...document.querySelectorAll('#guns button')].map(b => b.value)) press(`#guns button[value=${g}]`, () => lit(`#guns button[value=${g}]`));
      press('#ba button[value=before]', () => lit('#ba button[value=before]'));
      press('#ba button[value=after]', () => lit('#ba button[value=after]'));
      press('#bRange', () => !$('#range').hidden);
      for (let i = 0; i < T.range.WEAPONS.length; i++) press(`#rPick button[value="${i}"]`, () => T.range.S.i === i);
      for (const b of ['#rUse', '#rSlow', '#rSlow', '#rWalk', '#rWalk', '#rCam', '#rTag', '#rTag']) press(b);
      press('#rPick button[value="8"]');
      for (const v of ['good', 'work', 'drop', 'drop']) { const s = `#rSay button[value=${v}]`, w = lit(s); press(s, () => lit(s) !== w); }
      press('#rTake', () => $('#range').hidden && !$('#out').hidden);
      press('#outB', () => !$('#range').hidden && $('#out').hidden);
      press('#rTake', () => !$('#out').hidden);
      press('#outX', () => $('#out').hidden);
      press('#bMenu', () => !$('#menu').hidden);
      press('#close', () => $('#menu').hidden);
      return [n, bad];
    });
    say(!bad[1].length && !m.errors.length, `every control works, ${width} x ${height}`, bad[1].concat(m.errors).slice(0, 8).join(', ') || bad[0] + ' presses');
    await m.close();
  }
  });
  await part('phones', async () => {
  // ---- phones, with real taps and the clock running
  for (const [width, height] of [[390, 760], [320, 568], [760, 390]]) {
    const m = await open(browser, url, { width, height, still: false, touch: true, sharp: 0.35 });
    await m.waitForTimeout(600);
    await m.mouse.click(width / 2, height / 2);
    await m.click('#bMenu');
    await m.click('#tabs button[value=town]');
    await m.click('#wx button[value=snow]');
    await m.click('#tabs button[value=style]');
    await m.click('#bDress');
    await m.click('#walk button[value=emote]');
    await m.click('#tellN');
    await m.click('#tellX');
    await m.click('#guns button[value=rifle]');
    await m.click('#bRange');
    await m.click('#rUse');
    await m.waitForTimeout(500);
    await m.click('#rBack');
    await m.click('#bMenu');
    await m.click('#tabs button[value=sheet]');
    await m.click('#sw-lives');
    await m.click('#sw-lives');
    await m.click('#close');
    await m.waitForTimeout(300);
    const covers = () => m.evaluate(() => {
      const g = new Uint8Array(innerWidth * innerHeight),
        row = document.getElementById('guns').getBoundingClientRect();
      for (const e of document.querySelectorAll('.hud button,h1,#fps,#stick')) {
        if (!e.checkVisibility()) continue;
        const r = e.getBoundingClientRect(),
          [a, b] = e.closest('#guns') ? [Math.max(r.left, row.left), Math.min(r.right, row.right)] : [r.left, r.right];
        for (let y = Math.max(0, r.top | 0); y < Math.min(innerHeight, r.bottom); y++) for (let x = Math.max(0, a | 0); x < Math.min(innerWidth, b); x++) if (!['stick', 'bAim'].includes(e.id) || Math.hypot(x - r.left - r.width / 2, y - r.top - r.height / 2) < r.width / 2) g[y * innerWidth + x] = 1; // the pad is round
      }
      return (100 * g.reduce((a, b) => a + b, 0)) / g.length;
    });
    const cover = await covers();
    await m.click('#bView');
    const over = await covers();
    for (let i = 0; i < 3; i++) await m.click('#bView');
    await m.click('#bMenu');
    // hold to fire, and the keyboard
    if (width === 390) {
      await m.click('#close');
      await m.click('#guns button[value=shotgun]');
      // however slowly this computer draws: a shot must come while the finger is still down, and another from the space bar
      const shots = () => m.evaluate(() => testburg.me.lastT ?? -9),
        later = n => m.waitForFunction(n => (testburg.me.lastT ?? -9) > n, n, { timeout: 30000, polling: 100 }).then(() => true, () => false);
      const n0 = await shots();
      await m.mouse.move(150, 330);
      await m.mouse.down();
      const held = await later(n0);
      await m.mouse.up();
      const t0 = await m.evaluate(() => testburg.time());
      await m.waitForFunction(t => testburg.time() > t + 1, t0, { timeout: 60000, polling: 100 });
      const n1 = await shots();
      await m.focus('#view');
      await m.keyboard.press('ArrowLeft');
      await m.keyboard.press(' ');
      const typed = await later(n1);
      say(held, 'holding fires every weapon');
      say(typed, 'arrows aim and space fires');
      await m.click('#bMenu');
    }
    const v = await m.evaluate(() => {
      const small = [...document.querySelectorAll('button')].filter(b => b.offsetParent && b.getBoundingClientRect().height < 43).map(b => b.id || b.textContent),
        wide = document.documentElement.scrollWidth > innerWidth;
      return [...small, ...(wide ? ['too wide'] : []), ...(document.querySelectorAll('.try label').length ? [] : ['no Testing now list'])];
    });
    await m.click('#close');
    for (let i = 0; i < 4; i++) await m.click('#bView');
    if (Math.max(cover, over) > limit.controlsPercent) v.push('too much covered');
    // a finger must be able to reach every button: straight away in the small menu, by swiping in the weapon row
    const touch = await m.context().newCDPSession(m),
      row = await m.evaluate(() => { const r = document.getElementById('guns').getBoundingClientRect(); return [r.right - 60, r.top + r.height / 2]; });
    const far = await m.evaluate(() => {
      const L = [...document.querySelectorAll('#tools button')].filter(b => b.offsetParent);
      return L.filter(b => { const r = b.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return r.right > innerWidth || r.left < 0 || !b.contains(e); }).map(b => 'cannot reach ' + b.textContent);
    });
    v.push(...far);
    const finger = (type, x) => touch.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: row[1] }] });
    for (let k = 0; k < 6; k++) {
      await finger('touchStart', row[0]);
      for (let i = 1; i <= 8; i++) await finger('touchMove', row[0] - i * 20), await m.waitForTimeout(30);
      await finger('touchEnd');
      await m.waitForTimeout(500);
    }
    // and the pad walks
    const from = await m.evaluate(() => [testburg.me.x, testburg.me.z]),
      padAt = await m.evaluate(() => { const r = document.getElementById('stick').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await m.mouse.move(...padAt);
    await m.mouse.down();
    await m.mouse.move(padAt[0], padAt[1] - 40, { steps: 3 });
    const went = await m.waitForFunction(([x, z]) => Math.hypot(testburg.me.x - x, testburg.me.z - z) > 0.5, from, { timeout: 30000, polling: 100 }).then(() => true, () => false);
    await m.mouse.up();
    if (!went) v.push('the pad does not walk');
    if (await m.evaluate(() => { const g = document.getElementById('guns'); return g.scrollWidth - g.clientWidth > 3 && g.scrollLeft < 40; })) v.push('the weapon row does not swipe');
    say(!v.length && !m.errors.length, `phone ${width} x ${height}`, [`controls cover ${cover.toFixed(0)}%, over the shoulder ${over.toFixed(0)}%`, ...v, ...m.errors].join(', '));
    await m.close();
  }
  });
} catch (e) {
  say(false, 'the checks themselves', e.message.slice(0, 600));
} finally {
  await browser.close();
  server.close();
}
const time = 'Time: ' + took.join(', ');
lines.push('', time);
console.log('\n' + time);
if (only !== PARTS) console.log('Only part of the checks. Run npm run check before a version goes in');
fs.writeFileSync(path.join(out, 'result.txt'), lines.join('\n') + '\n');
console.log(failed ? `\n${failed} failed` : '\nAll good');
process.exit(failed ? 1 : 0);
