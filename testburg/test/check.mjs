// Every promise Testburg makes, tested. Run with `npm run check`. One line for each; any "FAIL" stops a change from going in.
import * as fights from './fight.mjs';
import fs from 'fs';
import path from 'path';
import { root, serve, launch, open } from './browser.mjs';
import { BLAST } from './blasts.js';
import { TOOLS } from './tools.js';
import { RULES, SIGHT, LOOK } from './whole.js';
const read = f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8')),
  { features, groups } = read('features.json'),
  limit = read('budget.json'),
  keep = process.argv.includes('--keep-pictures'),
  out = path.join(root, 'test/out'),
  refs = path.join(root, 'test/pictures');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
// npm run quick: the parts most changes touch, in a few minutes. npm run check -- blasts phones: only those. Neither counts as a full pass
const PARTS = ['lens', 'life', 'ice', 'clothes', 'hits', 'review1', 'review2', 'review4', 'review5', 'weapons', 'newarms', 'throws', 'grips', 'rules', 'power', 'play', 'range', 'jolt', 'roof', 'slide', 'fight', 'park', 'island', 'house', 'deep', 'breakable', 'pace', 'tidy', 'stroll', 'wardrobe', 'switches', 'cost', 'blasts', 'tools', 'pictures', 'controls', 'phones', 'unseen', 'view'],
  QUICK = ['unseen', 'view', 'lens', 'review5', 'rules', 'ice', 'pace', 'cost', 'blasts', 'tools', 'controls'],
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
  const twice = await E(() => [...document.querySelectorAll('[id]')].map(e => e.id).filter((id, i, L) => L.indexOf(id) !== i));
  say(!twice.length, 'no two controls share a name', twice.join());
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
    T.set('popup', false); // one that has swung up again would stand in front of the ones behind it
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
    T.set('popup', true);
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
      if (o.material?.defines && 'GROUND' in o.material.defines) (window.ground ??= { set visible(v) { this.L.forEach(q => (q.visible = v)); }, L: [] }).L.push(o);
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
    const T = testburg, { put, shot, diff, without } = P4;
    let worst = 0;
    T.reset();
    T.view('shoulder');
    T.birds.forEach((b, i) => { b.x = 40 + i; b.z = 40; b.think = 1e9; });
    for (const aim of [false, true]) for (const [x, z, az] of [[0.7, 5.1, 0.1], [0.7, 5.1, -0.6], [-1, 4.6, 0.4], [2.2, 4.8, 0]]) {
      put(x, z, az, aim);
      // how much of the picture is you, with and without
      const you = () => diff(shot(), without([T.me], shot));
      T.step(0);
      const a = you();
      T.set('clear', false);
      T.step(0);
      const b = you();
      T.set('clear', true);
      worst = Math.max(worst, Math.abs(a - b) / b);
    }
    T.setAim(false);
    return worst;
  });
  say(solid < 0.03, 'in the open you are not see-through', `${(solid * 100).toFixed(1)}% of you is missing`);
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
  const labels = await Q(() => {
    const T = testburg;
    T.reset(); T.range.open(true); T.step(1 / 60, 3);
    const top = Math.max(...['ba', 'bNote'].map(i => document.getElementById(i).getBoundingClientRect().bottom)), n = [...document.getElementById('rTags').children].filter(b => b.offsetWidth && b.getBoundingClientRect().top < top).length;
    T.range.open(false);
    return n;
  });
  say(!labels, 'the labels in Weapons testing keep clear of the top row', labels);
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
    T.set('newarms', false); // the three that are fought with have a part of their own, newarms. Here, all of them as machines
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
    T.set('newarms', true);
    T.reset();
    T.set('outfits', true);
    return { n: R.WEAPONS.length, bad, miss };
  });
  say(!arms.bad.length, `all ${arms.n} weapons in Weapons testing work to the end, on the range and in town`, arms.bad.join(', '));
  say(!arms.miss.length, 'each of them reaches a penguin in town', arms.miss.length ? 'missed: ' + arms.miss.join(', ') : '');
  });
  await part('newarms', async () => {
  // ---- the three experimental weapons, found and fought with the way a player would: no testing tools on screen
  const q = await open(browser, url, { width: 390, height: 844, sharp: 0.35, play: true }),
    seen = s => q.evaluate(s => !!document.querySelector(s)?.checkVisibility(), s);
  await q.evaluate(() => testburg.step(1 / 60, 5));
  const door = [!(await seen('#bRange')), await seen('#bDo')];
  await q.click('#bMap');
  await q.click('#mapW');
  await q.evaluate(() => testburg.step(1 / 60, 90));
  const inn = await q.evaluate(() => {
    const T = testburg, r = T.range, c = T.cam.position, b = r.WEAPONS[r.S.i], V = c.constructor,
      // nothing solid between the camera and the penguin being shown
      to = new V(1.5, 0.8, 4.75), d = to.clone().sub(c), L = d.length(), h = T.cast(c.clone(), d.normalize(), L - 0.6);
    return { on: r.on, test: b.test, cross: document.getElementById('cross').checkVisibility(), free: h.mat === 'sky' || !!h.bird, mat: h.mat };
  });
  say(door[0] && door[1] && inn.on && inn.test, 'a player finds Weapons testing: on the map, and where you stand at the range', door.join());
  say(inn.free && !inn.cross, 'on a phone nothing stands in front of the weapon being shown', inn.mat);
  await q.click('#rTake');
  const v = await q.evaluate(() => {
    const T = testburg, V = T.cam.position.constructor, me = T.me, out = [],
      ok = (a, n, d = '') => out.push([!!a, n, d]),
      run = (n, f) => { for (let i = 0; i < n; i++) T.tick(1 / 60), f?.(i); },
      arm = k => document.querySelector(`#guns [value=${k}]`).click(),
      // alone with some of them, standing still
      stage = (...L) => { T.reset(); T.go(false); me.x = me.x0 = 0.5; me.z = me.z0 = 5; T.birds.forEach((b, i) => { const q = L[i]; b.plan = null; b.think = 1e9; b.hp = 240; [b.x, b.z] = q || [-7.2, -2 + i * 0.9]; }); run(20, still); },
      still = () => T.birds.forEach(b => { b.plan = null; b.think = 1e9; }),
      at = b => b.k.p.g.position.clone().setY(b.k.p.g.position.y + 0.8);
    ok(!T.range.on && T.mode() === 'shoulder' && document.querySelector('#guns [aria-pressed=true]').value === 'ballista', 'Fight with it puts it in your own flippers, over the shoulder');
    T.set('lives', false);
    // how long from letting go until somebody at 5 m is hit. Before: 1.7, 0.7 and 2.1 seconds before it even left
    const wait = {};
    for (const k of ['ballista', 'boomerang', 'roller']) {
      stage([0.5, 0]); arm(k); run(30, still);
      const b = T.birds[0]; let n = -1;
      T.fireAt(at(b), 0);
      run(120, i => { still(); if (n < 0 && (b.hp < 240 || b.rag)) n = i; });
      wait[k] = n / 60;
    }
    ok(Object.values(wait).every(s => s > 0 && s < 0.9), 'a quick tap hits somebody 5 m away in under a second', JSON.stringify(wait));
    // crossbow: nobody knows, and a perfect one goes through
    stage([0.5, 1.5], [0.5, 0]); arm('ballista'); run(30, still);
    T.fight.F.on = true;
    T.birds.forEach(b => (b.f = { at: null, pick: 0, dodge: 1 }));
    const [a, b] = T.birds;
    T.fireAt(at(a), 0.7);
    run(40, still);
    ok(a.hp < 240 && b.hp < 240, 'a perfect icicle goes through one into the next', [a.hp, b.hp].map(Math.round).join());
    ok(T.birds.every(q => q.f.at !== me), 'nobody turns on you for it');
    T.fight.F.on = false;
    // fish: there, back, caught, stronger. And nothing to throw meanwhile
    stage([0.5, 1.5]); arm('boomerang'); run(30, still);
    const c = T.birds[0], n0 = T.snow.n;
    c.hp = 9e3;
    T.fireAt(at(c), 0);
    run(4, still);
    const again = T.fireAt(at(c), 0);
    let t = 4; while (T.fishing() && t++ < 400) { me.x = me.x0 -= 0.01; T.tick(1 / 60); still(); }
    ok(!again && T.snow.n === n0 + 1, 'one fish, one throw at a time');
    ok(t < 180 && T.arms.S.hot === 1 && c.hp < 9e3, 'it comes back to wherever you are, and a hit makes the next one stronger', `${(t / 60).toFixed(1)} s`);
    run(5, still);
    const left = T.fireAt(new V(me.x, 1, me.z + 6), 0); // up the hill, where nobody is
    run(200, still);
    ok(left && T.arms.S.hot === 0, 'a miss cools it down again');
    // roller: a row, and a shield
    stage([0.5, 2], [0.45, 0.9], [0.55, -0.3]); arm('roller'); run(30, still);
    T.wind(at(T.birds[0]));
    run(40, still);
    const S = T.arms.S, r = S.r, o = new V(me.x, T.ground(me.x, me.z) + 0.6, me.z - 5), d = S.p.clone().sub(o).normalize();
    ok(r > 0.5 && T.arms.stops(o, d, 5), 'while you hold, the ball grows and stops a shot', r.toFixed(2) + ' m');
    T.unwind(true);
    let down = new Set();
    run(150, () => { still(); T.birds.forEach((q, i) => (q.rag || q.st === 'down') && down.add(i)); });
    ok(down.size === 3, 'a full one bowls over three in a row', down.size);
    ok(!T.shots().length, 'and nothing is left rolling', T.shots().length);
    // off is off
    T.set('newarms', false);
    ok(!['ballista', 'boomerang', 'roller'].some(k => document.querySelector(`#guns [value=${k}]`).checkVisibility()) && document.querySelector('#guns [aria-pressed=true]').value === 'shotgun', 'switched off, they are gone from the row');
    T.set('newarms', true);
    T.set('lives', true);
    T.reset();
    return out;
  });
  v.forEach(r => say(...r));
  say(!q.errors.length, 'and no errors in any of it', q.errors.join(' | '));
  await q.close();
  });
  await part('throws', async () => {
  // ---- snowballs: quick on a tap, further and harder the longer they are held, and always where the dots say
  const v = await E(() => {
    const T = testburg,
      { power, NEW, WAS } = T.throws,
      out = [],
      ok = (a, n, d = '') => out.push([!!a, n, d]),
      f1 = x => x.toFixed(1),
      P = (x, y, z) => T.cam.position.clone().set(x, y, z),
      ground = (x, z) => T.cast(P(x, 12, z), P(0, -1, 0), 30).p, // what can be seen there: the snow, or the sea
      still = () => T.birds.forEach((b, i) => ((b.x = -30 + i), (b.z = -30), (b.vx = b.vz = 0), b.k.p.g.position.set(b.x, 0, b.z), (b.k.hidden = true)));
    T.set('jolt', false); // the shelf at the range stands in this line of fire
    T.tick(1 / 60);
    T.reset();
    T.view('shoulder');
    const N = [0.05, 0.2, 0.3, 0.4, 0.5, 0.59].map(s => power(s));
    ok(N.every((w, i) => !i || (w.v > N[i - 1].v && w.r > N[i - 1].r && w.cold > N[i - 1].cold)), 'the longer the hold, the faster, further and colder', N.map(w => `${f1(w.v)} m/s ${f1(w.r)} m ${Math.round(w.cold)}`).join(', '));
    ok(power(0.7).best && !power(0.5).best && !power(1).best && power(0.7).cold > power(1).cold, 'the best throw is let go at the right moment');
    // the flight, against the dots
    const fly = (to, s) => {
      T.snow.ammo = 3;
      T.snow.cool = 0;
      for (let i = 0; i < 90 && T.shots().length; i++) T.tick(1 / 60);
      still();
      const w = power(s, T.F.throws ? NEW : WAS),
        g = (T.F.throws ? NEW : WAS).g;
      T.throwAt(to, s);
      const q = T.shots().find(q => q.w),
        a = q.p.clone(),
        told = T.throws.path(a, q.vel, g, (o, d, l) => { const h = T.cast(o, d, l + 0.05); return h.mat === 'sky' ? null : h; }).end?.p;
      let top = 0,
        n = 0,
        end = null;
      while (T.shots().includes(q) && n++ < 200) (end = T.cast(q.p, q.vel.clone().normalize(), q.vel.length() / 60 + 0.1)), (end = end.mat === 'sky' ? q.p.clone() : end.p.clone()), T.tick(1 / 60), (top = Math.max(top, q.p.y));
      return { w, t: n / 60, up: top - a.y, end, told, d: Math.hypot(end.x - a.x, end.z - a.z) };
    };
    T.me.x = 0;
    T.me.z = 14;
    const line = d => ground(0, 14 - d); // up the middle of the town, where nothing stands in the way
    const miss = [];
    for (const [d, s] of [[6, 0], [10, 0], [12, 0.4], [16, 0.6], [22, 0.7]]) {
      const to = line(d),
        r = fly(to, s);
      if (r.end.distanceTo(to) > 0.75) miss.push(`${d} m: ${r.end.distanceTo(to).toFixed(2)} m off`);
      if (!r.told || r.told.distanceTo(r.end) > 0.75) miss.push(`${d} m: the dots end ${r.told ? r.told.distanceTo(r.end).toFixed(2) + ' m away' : 'nowhere'}`);
    }
    ok(!miss.length, 'a snowball comes down where it was aimed and where the dots end', miss.join(', '));
    const far = line(40),
      Q = fly(far, 0),
      H = fly(far, 0.59),
      B = fly(far, 0.7);
    ok(Q.d < H.d - 4 && H.d < B.d, 'a tap falls short of what a hold reaches', [Q, H, B].map(r => f1(r.d) + ' m').join(', '));
    ok(B.up > 1.2 && H.up > 0.9, 'long throws go up and over', [Q, H, B].map(r => `${r.up.toFixed(2)} m up`).join(', '));
    const ten = fly(line(8), 0).t;
    T.set('throws', false);
    const was = fly(line(8), 0).t;
    T.set('throws', true);
    ok(ten < was * 0.8, 'a quick one is there sooner than the way the game throws now', `8 m in ${ten.toFixed(2)} s, was ${was.toFixed(2)} s`);
    // three, and then a wait
    T.reset();
    still();
    T.snow.ammo = 3;
    let n = 0;
    for (let i = 0; i < 60; i++) T.throwAt(line(8), 0) && n++, T.tick(1 / 60);
    ok(n === 3 && !T.throwAt(line(8), 0), 'three snowballs, then none', n + ' in a second');
    for (let i = 0; i < 66; i++) T.tick(1 / 60);
    ok(T.throwAt(line(8), 0), 'a new one a second later');
    // hits
    T.reset();
    const hit = (s, cold = 0) => {
      T.reset();
      const b = T.birds[1];
      still();
      b.k.hidden = false;
      T.me.x = 0;
      T.me.z = 14;
      const at = line(6);
      Object.assign(b, { x: at.x, z: at.z, rag: null, st: 'stand', cold, plan: null, think: 1e9 }); // stands still, or it may stroll out of the way
      b.k.p.g.position.copy(at);
      for (let i = 0; i < 60; i++) T.tick(1 / 60); // it may still be in the middle of a hop
      T.throwAt(P(b.x, b.k.p.g.position.y + 0.8, b.z), s);
      for (let i = 0; i < 50 && b.cold === cold; i++) T.tick(1 / 60);
      const c = b.cold;
      T.tick(1 / 60);
      return { cold: c - cold, down: !!b.rag || b.st !== 'stand' };
    };
    const a = hit(0),
      b = hit(0.59),
      c = hit(0.7),
      z = hit(0, 90);
    ok(a.cold > 15 && b.cold > a.cold + 10 && c.cold > b.cold + 10, 'a harder throw makes somebody colder', [a, b, c].map(r => r.cold).join(', '));
    ok(!a.down && c.down && z.down && z.cold < 0, 'a tap only shakes them, a perfect throw and a full hundred knock them down', JSON.stringify([a, b, c, z]));
    // aim help: close counts, wide does not
    T.reset();
    still();
    const w = T.birds[1];
    w.k.hidden = false;
    T.me.x = 0;
    T.me.z = 14;
    const at = line(9);
    Object.assign(w, { x: at.x, z: at.z, rag: null, st: 'stand', vx: 1.2, vz: -0.8 });
    w.k.p.g.position.copy(at);
    const near = T.meet(P(at.x + 0.3, at.y + 0.8, at.z - 0.2), power(0)),
      wide = T.meet(P(at.x + 2.2, at.y + 0.8, at.z - 1.5), power(0));
    ok(near && near.p.x > at.x + 0.3 && near.p.z < at.z - 0.2 && !wide, 'aim help goes ahead of somebody walking, only from close by');
    T.set('ahead', false);
    ok(!T.meet(P(at.x, at.y + 0.8, at.z), power(0)), 'and can be switched off');
    T.set('ahead', true);
    T.birds.forEach(b => (b.k.hidden = false));
    T.set('jolt', true);
    T.reset();
    return out;
  });
  for (const [a, n, d] of v) say(a, n, d);
  // two thumbs, with real fingers
  for (const [width, height] of [[390, 760], [320, 568], [760, 390]]) {
    const m = await open(browser, url, { width, height, touch: true, sharp: 0.35 }),
      M = (f, a) => m.evaluate(f, a),
      cdp = await m.context().newCDPSession(m),
      bad = [],
      down = {},
      send = (type, L) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: L }),
      press = async (id, [x, y]) => ((down[id] = { x, y, id }), await send('touchStart', [down[id]])),
      move = async (id, dx, dy) => ((down[id].x += dx), (down[id].y += dy), await send('touchMove', [down[id]])),
      lift = async id => { const f = down[id]; delete down[id]; await send('touchEnd', [f]); },
      step = n => M(n => { for (let i = 0; i < n; i++) testburg.tick(1 / 60); }, n),
      mid = s => M(s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, s),
      S = () => M(() => ({ n: testburg.snow.n, on: testburg.snow.on, s: testburg.snow.s, ammo: testburg.snow.ammo, k: testburg.snow.last?.k, best: !!testburg.snow.last?.best, az: testburg.orbit.az, x: testburg.me.x, z: testburg.me.z })),
      want = (ok, what, d) => ok || bad.push(what + (d ? ` (${JSON.stringify(d)})` : ''));
    await M(() => document.querySelector('#guns [value=snowball]').click());
    await step(60);
    want((await M(() => testburg.mode())) === 'shoulder', 'picking Snowball does not go over the shoulder');
    bad.push(...(await M(() => {
      const L = ['bThrow', 'bFast', 'bAim', 'bSide', 'stick'].map(i => document.getElementById(i)).filter(e => e.checkVisibility()),
        R = L.map(e => e.getBoundingClientRect()),
        bad = [];
      R.forEach((r, i) => {
        const x = r.left + r.width / 2,
          y = r.top + r.height / 2,
          e = document.elementFromPoint(x, y);
        if (!e || !(L[i] === e || L[i].contains(e))) bad.push(L[i].id + ' is covered');
        if (r.width < 43 || r.height < 43 || r.left < 0 || r.right > innerWidth) bad.push(L[i].id + ' is too small or off the screen');
        R.forEach((q, j) => j > i && r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 1 && q.top < r.bottom - 1 && bad.push(`${L[i].id} touches ${L[j].id}`));
      });
      return bad;
    })));
    const T = await mid('#bThrow'),
      Q = await mid('#bFast'),
      pad = await mid('#stick');
    let a = await S();
    await press(1, T);
    await step(4);
    await lift(1);
    let b = await S();
    want(b.n === a.n + 1 && b.k === 0, 'a tap is not a quick throw');
    await step(12);
    // walk and wind up together, turn by dragging, let go in the good moment
    await press(2, pad);
    await move(2, 0, -40);
    await press(1, T);
    await step(20);
    await move(1, -30, 0);
    await step(20);
    const c = await S();
    await lift(1);
    const d = await S();
    want(c.on && Math.hypot(c.x - b.x, c.z - b.z) > 0.4, 'no walking while winding up');
    want(c.az !== b.az, 'dragging on Throw does not turn');
    want(d.n === c.n + 1 && d.best, 'letting go after two thirds of a second is not a perfect throw');
    await step(15);
    // the left thumb hops from the pad to Quick
    await lift(2);
    await step(4);
    a = await S();
    await press(2, Q);
    b = await S();
    want(b.n === a.n + 1, 'Quick does not throw on the press');
    await step(18);
    const e = await S();
    want(Math.hypot(e.x - a.x, e.z - a.z) > 0.25, 'walking stops while the thumb is on Quick');
    await lift(2);
    await step(150);
    // calling it off
    a = await S();
    await press(1, T);
    await step(20);
    await press(2, Q);
    await step(3);
    b = await S();
    await lift(2);
    await lift(1);
    const g = await S();
    want(!b.on && g.n === a.n && g.ammo >= a.ammo, 'Quick does not call off a throw');
    // on the picture itself: a tap, and a hold
    await step(60);
    const spot = [width * 0.5, height * 0.3];
    a = await S();
    await press(1, spot);
    await step(2);
    await lift(1);
    b = await S();
    want(b.n === a.n + 1 && b.k === 0, 'a tap on the picture does not throw', [b, await M(([x, y]) => { const e = document.elementFromPoint(x, y); return e.id + '.' + e.className + ' ' + e.textContent.slice(0, 40) + testburg.range.on; }, spot)]);
    await press(1, spot);
    await m.waitForTimeout(330);
    await step(40);
    await lift(1);
    const h = await S();
    want(h.n === b.n + 1 && h.k > 0.3, 'holding on the picture does not throw harder', h);
    await M(() => (testburg.set('quick', false), document.querySelector('#guns [value=snowball]').click()));
    want(await M(() => document.getElementById('bFast').hidden), 'Quick stays with its switch off');
    await M(() => (testburg.set('power', false), document.querySelector('#guns [value=rifle]').click()));
    want(await M(() => document.getElementById('bThrow').hidden), 'the big button stays with a rifle and Tap or hold switched off');
    say(!bad.length && !m.errors.length, `two thumbs, ${width} x ${height}`, [...bad, ...m.errors].join(', '));
    await m.close();
  }
  });
  await part('grips', async () => {
  // ---- both flippers stay on every weapon: carried, raised, shooting, reloading and walking
  const v = await E(() => {
    const T = testburg,
      out = [],
      D = 180 / Math.PI;
    for (const w of Object.keys(T.W)) {
      if (w === 'snowball') continue;
      T.reset();
      T.view('shoulder');
      document.querySelector(`#guns [value=${w}]`).click();
      let gap = 0,
        long = 0,
        at = '';
      const see = n => {
        const g = Math.max(...T.grips.gap);
        if (g > gap) (gap = g), (at = n);
        long = Math.max(long, ...T.grips.stretch);
      };
      const run = (n, s) => { for (let i = 0; i < n; i++) T.tick(1 / 60), see(s); };
      T.birds.forEach((b, i) => ((b.x = -30 + i), (b.z = -30), b.k.p.g.position.set(b.x, 0, b.z), (b.k.hidden = true))); // nobody walks into the cross
      run(30, 'carried');
      T.walk.y = 1;
      run(40, 'walking');
      T.walk.y = 0;
      T.wind();
      run(45, 'raised');
      for (const a of [0.45, -0.55, -0.07]) (T.aiming.pitch = a), run(25, 'aimed ' + (a > 0 ? 'up' : 'down'));
      const H = T.grips.HELD[w],
        q = T.cam.position.clone().set(0, 0, 1).transformDirection(H.root.matrixWorld),
        to = T.pick(null).sub(T.cam.position.clone().setFromMatrixPosition(H.root.matrixWorld)).normalize(),
        off = Math.acos(Math.min(1, q.dot(to))) * D;
      T.unwind(true);
      let empty = false,
        moved = 0;
      for (let i = 0; i < 70; i++) T.tick(1 / 60), see('after the shot'), (empty ||= !!H.move && !H.move.visible), (moved = Math.max(moved, H.move ? Math.abs(H.move.position.z) : 0));
      out.push({ w, gap, long, at, off, empty, moved, back: !H.move || H.move.visible, only: Object.keys(T.grips.HELD).filter(g => T.grips.HELD[g].root.visible).join() === w });
    }
    T.birds.forEach(b => (b.k.hidden = false));
    T.set('grips', false);
    T.tick(1 / 60);
    const old = Object.values(T.grips.HELD).every(h => !h.root.visible);
    T.set('grips', true);
    T.reset();
    return { out, old };
  });
  const L = v.out,
    list = (f, d) => L.filter(f).map(d).join(', ');
  say(!L.some(o => o.gap > 0.06), 'both flippers stay on the grips of every weapon', L.map(o => `${o.w} ${(o.gap * 100).toFixed(0)} cm${o.gap > 0.03 ? ' ' + o.at : ''}`).join(', '));
  say(!L.some(o => o.long > 1.34), 'no flipper is pulled longer than a third', list(o => o.long > 1.34, o => `${o.w} ${o.long.toFixed(2)}`));
  say(!L.some(o => o.w !== 'mackerel' && o.off > 6), 'raised, every weapon points at the cross', L.map(o => `${o.w} ${o.off.toFixed(0)}`).join(', ') + ' degrees off');
  say(['bazooka', 'harpoon'].every(w => L.find(o => o.w === w).empty && L.find(o => o.w === w).back), 'a rocket and a harpoon leave, and the next one is put in');
  say(['shotgun', 'sniper'].every(w => L.find(o => o.w === w).moved > 0.08), 'the pump and the bolt are worked after a shot');
  say(L.every(o => o.only) && v.old, 'only one weapon at a time, and the old way with the switch off');
  });
  // ---- one set of rules, one look, and the faults of review 4
  await part('review5', async () => {
  // ---- what the fifth review found (version 21, 66 out of 100), measured on 21 first: 180 degrees, 1.1 m, squares, 1 in 250
  const q = await open(browser, url, { width: 390, height: 844, sharp: 0.35 }),
    r = await q.evaluate(async () => {
      const T = testburg, PI = Math.PI, o = {}, off = a => Math.abs(Math.atan2(Math.sin(a), Math.cos(a)));
      T.reset();
      T.go(false);
      // the gun and the cross, whichever way the pad is pushed
      T.shoot('shotgun', 1, 0.7, -1);
      for (let i = 0; i < 60; i++) T.tick(1 / 60);
      o.gun = 0;
      for (const [x, y] of [[1, 0], [-1, 0], [0, -1], [0.7, -0.7], [0, 1]]) {
        Object.assign(T.me, { x: 0, z: 1 });
        Object.assign(T.walk, { x, y });
        for (let i = 0; i < 70; i++) T.tick(1 / 60), i > 30 && (o.gun = Math.max(o.gun, off(T.me.yaw - T.orbit.az - PI)));
      }
      Object.assign(T.walk, { x: 0, y: 0 });
      // a hit pushes, it does not put somebody somewhere else
      o.jump = {};
      for (const g of ['shotgun', 'sniper', 'rifle']) {
        let top = 0, hurt = 0;
        for (let n = 0; n < 12; n++) {
          T.reset();
          for (let i = 0; i < 8; i++) T.tick(1 / 60);
          const b = T.birds[1], at = () => [b.k.p.g.position.x, b.k.p.g.position.z];
          Object.assign(b, { hp: 9e3, plan: null });
          Object.assign(T.me, { x: b.x + ((n % 4) - 1.5) * 0.5, z: b.z + 2.6 });
          T.shoot(g, b.x, 0.7, b.z);
          let was = at();
          for (let i = 0; i < 40; i++) {
            T.tick(1 / 60);
            const a = at();
            if (!b.rag && b.st === 'stand') top = Math.max(top, Math.hypot(a[0] - was[0], a[1] - was[1]));
            was = a;
          }
          hurt += b.hp < 9e3;
        }
        o.jump[g] = [top, hurt];
      }
      // what is gone is not drawn: ask the graphics card whether the puffs touched a single dot
      const gl = T.R.getContext(), puffs = T.scene.children.find(m => m.geometry?.attributes.o0), seen = async () => {
        const k = gl.createQuery();
        puffs.onBeforeRender = () => gl.beginQuery(gl.ANY_SAMPLES_PASSED, k);
        puffs.onAfterRender = () => gl.endQuery(gl.ANY_SAMPLES_PASSED);
        T.R.setRenderTarget(null);
        T.R.render(T.scene, T.cam);
        puffs.onBeforeRender = puffs.onAfterRender = () => {};
        while (!gl.getQueryParameter(k, gl.QUERY_RESULT_AVAILABLE)) await new Promise(f => setTimeout(f, 5));
        return !!gl.getQueryParameter(k, gl.QUERY_RESULT);
      };
      T.reset();
      T.go(false);
      T.boom(1, 0.3, -1);
      T.step(1 / 60, 6);
      o.lit = await seen();
      T.clearAir();
      o.dark = await seen();
      // the quick way of finding what a line meets, against the slow one
      const V = T.T.Vector3, R = Math.random, L = Array.from({ length: 500 }, () => [new V(R() * 20 - 10, R() * 3 + 0.2, R() * 20 - 10), new V(R() * 2 - 1, R() * 0.8 - 0.5, R() * 2 - 1).normalize()]), A = L.map(l => T.cast(...l, 60)), Q = [];
      T.scene.traverse(m => m.isMesh && Object.hasOwn(m, 'raycast') && m.raycast.name && m.raycast !== T.T.Mesh.prototype.raycast && m.raycast.length === 2 && Q.push([m, m.raycast]));
      Q.forEach(([m]) => (m.raycast = T.T.Mesh.prototype.raycast));
      const B = L.map(l => T.cast(...l, 60));
      Q.forEach(([m, f]) => (m.raycast = f));
      o.wrong = A.filter((a, i) => a.mat !== B[i].mat || Math.abs(a.d - B[i].d) > 1e-3 || a.n.distanceTo(B[i].n) > 1e-3).length;
      o.quick = Q.length;
      return o;
    });
  say(!q.errors.length, 'no errors on the way', q.errors.join(' | '));
  await q.close();
  say(r.gun < 0.17, 'your gun stays on the cross whichever way you walk', `at most ${Math.round((r.gun * 180) / Math.PI)} degrees off, 10 allowed`); // TB-81
  for (const [g, [m, n]] of Object.entries(r.jump)) say(m < 0.15 && n > 6, `a ${g} shoves, it does not teleport`, `at most ${m.toFixed(2)} m in one picture, ${n} of 12 hit`); // TB-82
  say(r.lit && !r.dark, 'a puff that is gone is not drawn');
  say(r.quick > 10 && !r.wrong, 'the quick way finds what the slow way finds', `${r.wrong} of 500 differ`);
  });
  await part('rules', async () => {
    const small = await open(browser, url, { width: 390, height: 844, sharp: 0.2 }), // nobody looks at these pictures
      r = await small.evaluate(RULES),
      c = r.crate;
    say(c.bazooka === 1 && c.sniper <= c.shotgun && c.sniper <= c.rifle && c.rifle < c.snowball && c.harpoon <= 3 && c.snowball <= 9, 'every weapon can break a crate, and the strong ones do it sooner', Object.entries(c).map(q => q.join(' ')).join(', ') + ' taps');
    say(r.glass === 1 && r.ice < 9, 'a snowball breaks a window, and the flamer melts ice', `${r.glass} and ${r.ice} taps`);
    say(r.light, 'light things jump more than heavy ones');
    say(r.board, 'a harpoon counts on a target'); // TB-71
    say(!r.bad.length, 'every weapon in every view, and the camera stays in one piece', r.bad.join(', ')); // TB-60
    const s = await small.evaluate(SIGHT);
    await small.close();
    say(s.jump <= 1.22, 'no lens ever snaps', `at most ${s.jump.toFixed(2)} times from one frame to the next`); // TB-63
    say(s.red > 40 && s.wrong / s.red < 0.02, 'a red cross means the shot gets there', `${s.wrong} wrong of ${s.red}`); // TB-64
    say(s.wide === 0, 'the cross is never red beside somebody', `${s.wide} of ${s.red} more than 25 dots off`); // TB-65
    say(s.spots === 60 && s.back === 0, 'with your back to a wall you can still see', `your own penguin fills over a third in ${s.back} of ${s.spots} places`); // TB-62
    say(s.view === 'shoulder' && s.button, 'Before and After keep the view, and the Aim button tells the truth', s.view); // TB-68, 70
    const l = await E(LOOK);
    say(l.bright < 0.1, 'daylight does not burn out', `${(l.bright * 100).toFixed(1)}% is close to white, under 10% wanted`); // TB-36
    say(l.back && l.grew <= 0, 'the look goes off and on and leaves nothing behind', `${l.grew} shapes more`);
    say(l.gaps === 0, 'no gaps in the front of the cabin', l.gaps); // TB-49
    // two thumbs: real touches, one on the pad and one on a button
    const q = await open(browser, url, { width: 390, height: 844, touch: true, sharp: 0.5, play: true }),
      cdp = await q.context().newCDPSession(q),
      mid = id => q.evaluate(i => { const r = document.querySelector(i).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, id),
      touch = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points }),
      pad = { ...(await mid('#stick')), id: 1 };
    let worked = 0;
    const state = () => q.evaluate(() => [testburg.aiming.want, testburg.aiming.side, [...document.querySelectorAll('#guns button')].findIndex(b => b.getAttribute('aria-pressed') === 'true')].join());
    for (const b of ['#bAim', '#bSide', '#guns button:nth-child(3)', '#bAim', '#bSide', '#guns button:nth-child(2)']) {
      const was = await state(), p2 = { ...(await mid(b)), id: 2 }, on1 = { ...pad, y: pad.y - 30 };
      await touch('touchStart', [pad]);
      await touch('touchMove', [on1]);
      await touch('touchStart', [on1, p2]); // the second finger, for which a browser sends no click
      await touch('touchEnd', []);
      if ((await state()) !== was) worked++;
    }
    say(worked === 6, 'Aim, Swap and the weapons work while the other thumb walks', `${worked} of 6`); // TB-61
    await q.close();
  });
  await part('power', async () => {
  // ---- a tap is quick, a hold is stronger, on every weapon
  const v = await E(() => {
    const T = testburg,
      { load, POUR, LOB, path } = T.throws,
      out = [],
      ok = (a, n, d = '') => out.push([!!a, n, d]),
      G = Object.keys(T.W).filter(w => w !== 'snowball'),
      worth = (w, o) => (w === 'shotgun' ? o.dmg / o.spread : w === 'rifle' ? (o.dmg * o.n) / o.spread : w === 'sniper' ? o.dmg : w === 'bazooka' ? o.R * o.r : w === 'harpoon' ? o.push * o.r : w === 'mackerel' ? o.push * o.dmg : w === 'minigun' ? o.dmg / o.gap : w === 'ballista' ? o.dmg * o.v : w === 'boomerang' ? o.dmg * o.r : w === 'roller' ? o.dmg * o.R : o.dmg * o.far),
      bad = G.filter(w => [0, 0.25, 0.4, 0.55].map(s => worth(w, load(w, s))).some((x, i, a) => i && !(x > a[i - 1])));
    ok(!bad.length, 'the longer the hold, the stronger, on every weapon', bad.join() || G.map(w => `${w} x${(worth(w, load(w, 0.59)) / worth(w, load(w, 0))).toFixed(1)}`).join(', '));
    const flat = G.filter(w => !POUR.includes(w) && !(worth(w, load(w, 0.7)) > worth(w, load(w, 1.2))));
    ok(!flat.length, 'and strongest let go at the right moment', flat.join());
    const count = w => {
      T.reset();
      T.view('shoulder');
      document.querySelector(`#guns [value=${w}]`).click();
      for (let i = 0; i < 40; i++) T.tick(1 / 60);
      const n0 = T.snow.n,
        at0 = T.me.shotAt;
      T.fireAt(T.pick(null), 0);
      T.tick(1 / 60);
      const quick = T.snow.n === n0 + 1 && T.me.shotAt !== at0 && T.snow.last.k === 0;
      for (let i = 0; i < 150; i++) T.tick(1 / 60);
      const n1 = T.snow.n;
      T.wind();
      for (let i = 0; i < 30; i++) T.tick(1 / 60);
      const wound = T.snow.s > 0.4;
      T.unwind(false);
      for (let i = 0; i < 20; i++) T.tick(1 / 60);
      const off = T.snow.n === n1 && !T.snow.on;
      T.wind();
      for (let i = 0; i < 42; i++) T.tick(1 / 60);
      T.unwind(true);
      T.tick(1 / 60);
      return { w, quick, wound, off, strong: T.snow.n === n1 + 1 && T.snow.last.k === 1 };
    };
    const c = G.map(count),
      no = c.filter(o => !(o.quick && o.wound && o.off && o.strong));
    ok(!no.length, 'every weapon shoots on a tap, winds up on a hold, and can be called off', JSON.stringify(no));
    // the ones that pour
    const rate = {};
    for (const w of POUR) {
      T.reset();
      T.view('shoulder');
      document.querySelector(`#guns [value=${w}]`).click();
      T.wind();
      const a = [];
      for (let i = 0; i < 60; i++) T.tick(1 / 60), a.push(T.me.load);
      rate[w] = [a[2], a[59]].map(o => (w === 'flame' ? o.far : 1 / o.gap));
      T.unwind(true);
    }
    ok(Object.values(rate).every(([a, b]) => b > a * 1.5), 'the minigun and the flamer start at once and build up', Object.entries(rate).map(([w, r]) => w + ' ' + r.map(x => x.toFixed(1)).join(' to ')).join(', '));
    // what falls, falls where the dots say
    const miss = [];
    T.set('jolt', false); // the shelf at the range stands in this line of fire
    T.tick(1 / 60);
    for (const w of Object.keys(LOB)) for (const [d, s] of [[7, 0], [12, 0.4], [18, 0.7]]) {
      T.reset();
      T.view('shoulder');
      document.querySelector(`#guns [value=${w}]`).click();
      T.birds.forEach((b, i) => ((b.x = -30 + i), (b.z = -30), b.k.p.g.position.set(b.x, 0, b.z), (b.k.hidden = true)));
      T.me.x = 0;
      T.me.z = 14;
      const P = (x, y, z) => T.cam.position.clone().set(x, y, z),
        to = T.cast(P(0, 12, 14 - d), P(0, -1, 0), 30).p;
      T.fireAt(to, s);
      T.tick(1 / 60);
      const q = T.shots().find(q => q.vel);
      if (!q) { miss.push(w + ' did not leave'); continue; }
      const end = path(q.p.clone(), q.vel.clone(), q.g, (o, k, l) => { const h = T.cast(o, k, l + 0.05); return h.mat === 'sky' ? null : h; }).end?.p;
      let last = null;
      for (let i = 0; i < 200 && T.shots().includes(q) && q.stuck === undefined; i++) {
        const h = T.cast(q.p, q.d, q.v / 60 + 0.35);
        last = h.mat === 'sky' ? q.p.clone() : h.p.clone();
        T.tick(1 / 60);
      }
      if (!end || last.distanceTo(end) > 0.8) miss.push(`${w} ${d} m: ${end ? last.distanceTo(end).toFixed(2) : 'no end'}`);
      if (last.distanceTo(to) > 1.1) miss.push(`${w} ${d} m: ${last.distanceTo(to).toFixed(2)} m from where it was aimed`);
    }
    T.set('jolt', true);
    ok(!miss.length, 'rockets and harpoons come down where the dots end', miss.join(', '));
    T.birds.forEach(b => (b.k.hidden = false));
    T.reset();
    return out;
  });
  for (const [a, n, d] of v) say(a, n, d);
  });
  await part('play', async () => {
  // ---- what a visitor gets: the game. The testing tools are one small button
  for (const [width, height] of [[390, 760], [320, 568], [760, 390], [1280, 800]]) {
    const m = await open(browser, url, { width, height, touch: width < 1000, sharp: 0.35, play: true }),
      v = await m.evaluate(() => {
        const bad = [],
          $ = i => document.getElementById(i),
          seen = () => [...document.querySelectorAll('.hud button')].filter(e => e.checkVisibility() && !e.closest('#guns')).map(e => e.id),
          covers = () => {
            const g = new Uint8Array(innerWidth * innerHeight),
              row = $('guns').getBoundingClientRect();
            for (const e of document.querySelectorAll('.hud button,h1,#fps,#stick')) {
              if (!e.checkVisibility()) continue;
              const r = e.getBoundingClientRect(),
                [a, b] = e.closest('#guns') ? [Math.max(r.left, row.left), Math.min(r.right, row.right)] : [r.left, r.right];
              for (let y = Math.max(0, r.top | 0); y < Math.min(innerHeight, r.bottom); y++) for (let x = Math.max(0, a | 0); x < Math.min(innerWidth, b); x++) if (!['stick', 'bAim', 'bThrow', 'bFast', 'bSlide'].includes(e.id) || Math.hypot(x - r.left - r.width / 2, y - r.top - r.height / 2) < r.width / 2) g[y * innerWidth + x] = 1;
            }
            return (100 * g.reduce((a, b) => a + b, 0)) / g.length;
          };
        if (testburg.mode() !== 'shoulder') bad.push('starts in ' + testburg.mode());
        const L = seen().filter(i => !['bTools', 'bLane', 'bMap', 'bFight', 'bAim', 'bThrow', 'bFast', 'bSlide', 'bSide'].includes(i));
        if (L.length) bad.push('still showing ' + L.join());
        for (const i of ['bTools', 'bFight', 'bAim', 'bThrow', 'bFast', 'bSlide']) if (!$(i).checkVisibility()) bad.push(i + ' is missing');
        const c = covers();
        $('bTools').click();
        for (const i of ['bMenu', 'bView', 'ba']) if (!$(i).checkVisibility()) bad.push('Tools does not show ' + i);
        $('bMenu').click();
        $('bTools').click();
        if (!$('menu').hidden || $('bMenu').checkVisibility()) bad.push('Hide leaves the menu open');
        return { bad, c };
      });
    if (v.c > 18) v.bad.push('too much covered');
    say(!v.bad.length && !m.errors.length, `playing, ${width} x ${height}`, [`controls cover ${v.c.toFixed(1)}%`, ...v.bad, ...m.errors].join(', '));
    await m.close();
  }
  });
  // the snow park opens over the town, the town waits, and Town brings you back to where you stood
  await part('park', async () => {
    for (const [width, height] of [[390, 760], [320, 568], [760, 390], [1280, 800]]) {
      const m = await open(browser, url, { width, height, touch: width < 1000, sharp: 0.35, play: true });
      await m.evaluate(() => ((testburg.me.x = 1.5), (testburg.me.z = 1)));
      await m.evaluate(() => document.getElementById('bPark2').click()); // it is in the menu, under Town
      const f = await (await m.waitForSelector('#park')).contentFrame();
      const bad = [];
      await m.evaluate(() => testburg.startFight('snow'));
      if (await m.evaluate(() => testburg.fight.F.on)) bad.push('a fight can start underneath');
      await f.waitForFunction(() => window.snowlab, null, { timeout: 180000, polling: 200 }).catch(() => bad.push('the snow park does not start'));
      if (!bad.length)
        bad.push(
          ...(await m.evaluate(() => {
            const bad = [],
              d = document.getElementById('park').contentDocument,
              t = document.getElementById('bTown').getBoundingClientRect();
            if (t.width < 43 || t.height < 43) bad.push('Town is small');
            for (const e of d.querySelectorAll('button,#fps')) {
              const r = e.getBoundingClientRect();
              if (!e.checkVisibility()) continue;
              if (r.left < 0 || r.right > innerWidth + 0.5 || r.top < 0 || r.bottom > innerHeight + 0.5) bad.push((e.id || e.textContent) + ' is off the screen');
              if (Math.min(r.right, t.right) - Math.max(r.left, t.left) > 1 && Math.min(r.bottom, t.bottom) - Math.max(r.top, t.top) > 1) bad.push('Town lies on ' + (e.id || e.textContent));
            }
            return bad;
          })),
        );
      // no key reaches the town, it is the same time of day there, and what is built is still there the next time
      const gun = await m.evaluate(() => document.querySelector('#guns [aria-pressed=true]').value);
      for (const k of ['Tab', '5', 'Shift', 'w']) await m.keyboard.press(k);
      const under = await m.evaluate(() => [document.activeElement.id, document.querySelector('#guns [aria-pressed=true]').value, testburg.me.sl || 0]);
      if (!['park', 'bTown', ''].includes(under[0]) || under[1] !== gun || under[2]) bad.push('keys reach the town: ' + under);
      const there = await f.evaluate(() => (snowlab.snow.h.fill(1.23, 9000, 9040), [snowlab.look.hour, snowlab.look.weather])),
        here = await m.evaluate(() => { const s = document.querySelector('#hours [aria-pressed=true]')?.value, w = document.querySelector('#wx [aria-pressed=true]').value; return [s, w]; });
      if (there[0] !== here[0] || there[1] !== here[1]) bad.push(`another time of day: ${there}, in town ${here}`);
      await m.screenshot({ path: path.join(out, `park-${width}.png`), timeout: 180000 }).catch(() => {});
      await m.click('#bTown');
      const back = await m.evaluate(() => ({ gone: !document.getElementById('park') && document.getElementById('bTown').hidden, x: testburg.me.x, z: testburg.me.z }));
      if (!back.gone) bad.push('Town does not close it');
      if (Math.hypot(back.x - 1.5, back.z - 1) > 0.3) bad.push('you are somewhere else afterwards');
      if (width === 390) {
        await m.evaluate(() => (testburg.hour('night'), document.querySelector('#wx [value=blizzard]').click(), document.getElementById('bPark2').click()));
        const g = await (await m.waitForSelector('#park')).contentFrame();
        await g.waitForFunction(() => window.snowlab, null, { timeout: 180000, polling: 200 });
        const o = await g.evaluate(() => { for (let i = 0; i < 40; i++) snowlab.simulate(1 / 60), snowlab.commit(); snowlab.render(0.4); return [snowlab.snow.h[9020], snowlab.look.hour, snowlab.look.weather]; });
        if (!(o[0] > 0.6)) bad.push('what was built is gone: ' + o[0]);
        if (o[1] !== 'night' || o[2] !== 'blizzard') bad.push('it does not follow the town: ' + o);
        await m.screenshot({ path: path.join(out, 'park-night.png'), timeout: 180000 }).catch(() => {});
        await m.click('#bTown');
      }
      say(!bad.length && !m.errors.length, `the snow park, ${width} x ${height}`, [...bad, ...m.errors].join(', '));
      await m.close();
    }
  });
  // the island: every place can be reached on foot and from the map, costs no more than the town, and does what it is for
  await part('island', async () => {
    const m = await open(browser, url, { width: 402, height: 758, touch: true, sharp: 0.35, play: true });
    await m.evaluate(() => (window.key = (k, v) => dispatchEvent(new KeyboardEvent(v ? 'keydown' : 'keyup', { key: k, code: 'Key' + k.toUpperCase(), bubbles: true }))));
    const cost = await m.evaluate(() => {
      const T = testburg,
        out = [];
      for (const p of T.PLACES) {
        T.travel(p.id);
        T.step(1 / 60, 90);
        let d = 0,
          tri = 0;
        for (let i = 0; i < 4; i++) {
          T.orbit.az += Math.PI / 2;
          T.step(1 / 60, 30);
          d = Math.max(d, T.info().calls);
          tri = Math.max(tri, T.info().triangles);
        }
        out.push([p.name, d, tri, T.fault || '']);
      }
      return out;
    });
    say(cost.every(c => c[1] <= limit.calmDraws && c[2] <= limit.calmTriangles), 'every place costs no more than the town may, whichever way you look', cost.map(c => `${c[0]} ${c[1]} / ${Math.round(c[2] / 1000)}k`).join(', '));
    const went = await m.evaluate(() => {
      const T = testburg,
        bad = [],
        W = [[-8.6, 3.5], [-13, 1]];
      for (const [id, x, z, ...way] of [['lab', -19.5, 2.6, ...W], ['village', -44, 3, ...W, [-18, 12.6], [-34, 12.9], [-36.6, 3]], ['woods', -25, 20, ...W, [-18, 12], [-22, 17]], ['lake', -17, -14, [-8.6, 3.5], [-9, 0], [-14, -8]], ['cards', 2.4, -23.5, [-8.6, 3.5], [-9, 0], [-9.5, -12.6], [-2, -14.8], [-1.2, -21]], ['dock', 28.2, -20.3, [-8.6, 3.5], [-9, 0], [-9.5, -12.6], [-2, -14.8], [0.4, -17], [3, -16], [13, -15.7], [16.4, -18], [18, -20.3]], ['boat', 31, -22, [-8.6, 3.5], [-9, 0], [-9.5, -12.6], [-2, -14.8], [0.4, -17], [3, -16], [13, -15.7], [16.4, -18], [18, -20.3], [28.2, -20.3], [28.3, -22]], ['pool', 11.2, -20.5, [-8.6, 3.5], [-9, 0], [-9.5, -12.6], [-2, -14.8], [0.4, -17], [3, -16], [13, -15.7], [15.6, -18], [15.6, -23.4], [11.3, -23.2]], ['top', -22, -101, [-8.6, 3.5], [-9, 0], [-9, -12], [-11.5, -22], [-12.4, -60], [-11.5, -96]]]) {
        T.travel('town');
        let most = 0;
        for (const [a, b] of [...way, [x, z]])
          for (let i = 0; i < 1500 && Math.hypot(a - T.me.x, b - T.me.z) > 0.35; i++) {
            T.orbit.az = Math.atan2(a - T.me.x, b - T.me.z) + Math.PI;
            key('w', 1);
            const [q, r] = [T.me.x, T.me.z];
            T.tick(1 / 60);
            most = Math.max(most, Math.hypot(T.me.x - q, T.me.z - r));
          }
        key('w', 0);
        if (Math.hypot(x - T.me.x, z - T.me.z) > 0.5) bad.push(`${id} is not reached: ${T.me.x.toFixed(1)}, ${T.me.z.toFixed(1)}`);
        if (most > 0.12) bad.push(`${id}: a jump of ${most.toFixed(2)} m`);
      }
      // and never off the land
      for (let i = 0; i < 24; i++) {
        T.travel(['village', 'woods', 'hill', 'cards', 'lab', 'town'][i % 6]);
        T.orbit.az = i * 1.3;
        key('w', 1);
        for (let k = 0; k < 900; k++) T.tick(1 / 60);
        key('w', 0);
        const { x, z } = T.me;
        if (!(x > -60.1 && x < 31.9 && z > -105.1 && z < 33.5)) bad.push(`off the map: ${x}, ${z}`);
      }
      return bad;
    });
    say(!went.length, 'the way from the square to every place, on foot', went.join(', '));
    const runs = await m.evaluate(() => {
      const T = testburg,
        out = [];
      for (const [n, x] of [['Easy', -36], ['Switchback', -22], ['Steep', -8.5]]) {
        T.travel('hill');
        Object.assign(T.me, { x, z: -99, y: undefined });
        for (let i = 0; i < 40; i++) T.tick(1 / 60);
        T.glide();
        let top = 0,
          air = 0,
          secs = 0,
          under = 0;
        for (; secs < 30 && (T.me.sl || T.me.air); secs += 1 / 60) {
          T.tick(1 / 60);
          top = Math.max(top, T.me.sv);
          air += T.me.air ? 1 / 60 : 0;
          under = Math.min(under, T.me.lift);
        }
        out.push({ n, top, air, secs, z: T.me.z, under });
      }
      Object.assign(T.me, { x: -45, z: -16.5, y: undefined, sl: 0 });
      for (let i = 0; i < 5; i++) T.tick(1 / 60);
      const b = document.getElementById('bDo');
      const offer = b.textContent;
      b.click();
      let n = 0;
      for (; n < 2000 && T.me.ride; n++) T.tick(1 / 60);
      for (let i = 0; i < 5; i++) T.tick(1 / 60);
      return { out, offer, up: T.me.y, secs: n / 60 };
    });
    say(runs.out.every(r => r.z > -24 && r.top > 12 && r.top <= 28 && r.under > -0.01) && runs.out[2].air > 1 && runs.offer === 'Ride up' && runs.up > 26, 'three runs down, and the lift back up', [...runs.out.map(r => `${r.n} ${r.secs.toFixed(1)} s, top ${r.top.toFixed(1)} m/s, ${r.air.toFixed(1)} s in the air`), `lift ${runs.secs.toFixed(0)} s to ${runs.up.toFixed(1)} m`].join('; '));
    const lab = await m.evaluate(() => {
      const T = testburg,
        bad = [],
        k = v => document.querySelector(`#kit [value=${v}]`).click(),
        built = () => T.plot.pack.reduce((a, b) => a + b, 0),
        all = () => T.plot.total();
      T.travel('lab');
      Object.assign(T.me, { x: -29, z: 1, yaw: 2.6, y: undefined });
      T.orbit.az = 2.6 + Math.PI;
      for (let i = 0; i < 9; i++) T.tick(1 / 60);
      if (document.getElementById('kit').hidden) bad.push('no tools');
      const was = all();
      k('scoop');
      if (!(T.plot.carried > 0.1)) bad.push('nothing scooped');
      k('pack');
      if (!(built() > 20)) bad.push('nothing packed');
      k('clear'), k('clear');
      k('wall'), k('wall');
      let n = 0;
      for (; n < 6000 && T.lands.crew.busy; n++) T.tick(1 / 60);
      const c = built();
      if (c < 300) bad.push('no wall: ' + c);
      if (Math.abs(all() - was) > was * 0.002) bad.push(`snow made or lost: ${was.toFixed(1)} and ${all().toFixed(1)}`);
      // you cannot walk through it, a slug bites into it, a blast takes it down
      const wx = T.me.x + Math.sin(2.6) * 3, wz = T.me.z + Math.cos(2.6) * 3;
      T.orbit.az = 2.6 + Math.PI;
      key('w', 1);
      for (let i = 0; i < 240; i++) T.tick(1 / 60);
      key('w', 0);
      if (T.lands.packed(T.me.x, T.me.z) || Math.hypot(T.me.x - wx, T.me.z - wz) < 0.3) bad.push('you walk through the wall');
      T.boom(wx, T.hAt(wx, wz) * 0.4, wz);
      for (let i = 0; i < 90; i++) T.tick(1 / 60);
      const d = built();
      if (!(d < c * 0.6)) bad.push(`a blast leaves it standing: ${c} and ${d}`);
      k('clear'), k('clear');
      return { bad, c, d, secs: n / 60 };
    });
    say(!lab.bad.length, 'the snow lab in the town\'s own ground', [`a wall in ${lab.secs.toFixed(0)} s, ${lab.c} pieces, ${lab.d} after a blast`, ...lab.bad].join(', '));
    const rest = await m.evaluate(() => {
      const T = testburg,
        bad = [],
        $ = i => document.getElementById(i);
      T.hour('day');
      T.travel('woods');
      Object.assign(T.me, { x: -26.5, z: 22 });
      for (let i = 0; i < 9; i++) T.tick(1 / 60);
      if (T.lands.camp) bad.push('a fire by day');
      if ($('bDo').textContent !== 'Wait for dusk') bad.push('by day it offers ' + $('bDo').textContent);
      T.hour('dusk');
      for (let i = 0; i < 9; i++) T.tick(1 / 60);
      if (!T.lands.camp || $('bDo').textContent !== 'Hear a tale') bad.push('no tale after dusk');
      $('bDo').click();
      const seen = new Set();
      for (let i = 0; i < 1500; i++) T.tick(1 / 60), seen.add($('tale').textContent);
      if (!T.lands.TALES.some(L => L.every(l => seen.has(l)))) bad.push('a tale without an end');
      // marks go along with you, and those at home stay out of sight of the new place
      T.travel('village');
      T.step(1 / 60, 30);
      const q = T.sunBox();
      if (Math.hypot(q.x - T.me.x, q.z - T.me.z) > 8) bad.push('no shadows in the village');
      $('bMap').click();
      if ($('map').hidden) bad.push('no map');
      const B = [...document.querySelectorAll('#mapP button')].map(e => [e, e.getBoundingClientRect()]);
      if (B.length !== T.PLACES.length) bad.push('places missing on the map');
      for (const [e, r] of B) {
        if (r.height < 43 || r.width < 43) bad.push(e.value + ' is small');
        if (r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight) bad.push(e.value + ' is off the screen');
        for (const [f, s] of B) if (f !== e && Math.min(r.right, s.right) - Math.max(r.left, s.left) > 1 && Math.min(r.bottom, s.bottom) - Math.max(r.top, s.top) > 1 && e.value < f.value) bad.push(`${e.value} lies on ${f.value}`);
      }
      B.find(([e]) => e.value === 'range')[0].click();
      if (!$('map').hidden || Math.hypot(T.me.x + 1.5, T.me.z - 8.6) > 0.1) bad.push('the map does not take you there');
      T.startFight('snow');
      if ($('bMap').checkVisibility()) bad.push('the map can be opened during a fight');
      T.endFight();
      return bad;
    });
    say(!rest.length && !m.errors.length, 'Old Fin, the map, and the way back', [...rest, ...m.errors].join(', '));
    // homes: snow comes off every roof, every door answers, and nothing you see can be walked through
    const homes = await m.evaluate(async () => {
      const T = testburg,
        L = T.lands,
        bad = [],
        V = T.me.k.p.g.position.constructor;
      T.hour('dusk');
      if (T.roof.roofs.length < 8) bad.push('roofs without snow');
      for (const r of T.roof.roofs) {
        T.travel('village');
        Object.assign(T.me, { x: r.x + 6, z: r.z + 6, y: undefined });
        r.reset();
        const p = r.place(0, 0.1, 0.2, 0.1, new V());
        if (![0.1, -0.3, 0.3, -1, 1].some(u => T.cast(r.place(0, u, 0.2, 0.1, new V()).add(new V(0, 3, 0)), new V(0, -1, 0)).roof === r)) bad.push(`no snow to hit at ${r.x.toFixed(0)}, ${r.z.toFixed(0)}`);
        const cover = () => r.H[0].reduce((a, b) => a + b, 0),
          c = cover();
        r.blast(p.x, p.y, p.z, 3);
        let n = 0;
        for (; n < 400 && (n < 2 || T.roof.falling()); n++) T.tick(1 / 60);
        if (!(cover() < c * 0.8) || !r.slabs || n > 398) bad.push(`the snow stays on at ${r.x.toFixed(0)}, ${r.z.toFixed(0)}`);
        if (!T.roof.heap().some(h => Math.hypot(h.x - r.x, h.z - r.z) < 6)) bad.push('it never lands');
      }
      for (const h of [...T.HOMES, { id: 'cards' }]) for (let i = 0; i < 3; i++) if (!/^"/.test(L.answer(h.id))) bad.push('nobody at home: ' + h.id);
      // what belongs to one of them stands clear of the next
      const H = Object.entries(L.houses);
      for (let i = 0; i < H.length; i++) for (let j = 0; j < i; j++) for (const a of H[i][1].own) for (const b of H[j][1].own) {
        const probe = (o, q) => { const [hw, hd] = o.R ? [o.R * 0.7, o.R * 0.7] : [o.hw, o.hd], c = Math.cos(o.a || 0), s = Math.sin(o.a || 0); return [-1, -0.5, 0, 0.5, 1].some(u => [-1, -0.5, 0, 0.5, 1].some(w => { const x = o.x + u * hw * c + w * hd * s, z = o.z - u * hw * s + w * hd * c, p = { x, y: 0.4, z, ox: x, oy: 0.4, oz: z }; q.out(p, 0.02); return p.x !== x || p.z !== z; })); };
        if (Math.hypot(a.x - b.x, a.z - b.z) < 7 && (probe(a, b) || probe(b, a))) bad.push(`${H[i][0]} stands in ${H[j][0]} at ${a.x.toFixed(1)}, ${a.z.toFixed(1)}`);
      }
      // seen but not solid
      const holes = [],
        v = new V();
      const solid = (x, z) => L.wide.some(o => {
        if (Math.abs(o.x - x) + Math.abs(o.z - z) > 9) return false;
        const q = { x, y: 0.4, z, ox: x, oy: 0.4, oz: z };
        o.out(q, 0.3);
        return q.x !== x || q.z !== z || q.y !== 0.4;
      });
      for (const o of L.here) {
        if (!o.isMesh || o.isInstancedMesh) continue;
        o.updateMatrixWorld();
        const a = o.geometry.attributes.position;
        for (let i = 0; i < a.count; i += 3) {
          const c = new V();
          for (let k = 0; k < 3; k++) c.add(v.fromBufferAttribute(a, i + k));
          c.multiplyScalar(1 / 3).applyMatrix4(o.matrixWorld);
          if (T.within(c.x)) continue; // the room of the card house has a check of its own (house)
          const y = c.y - T.hAt(c.x, c.z) - L.floor(c.x, c.z);
          if (y > 0.3 && y < 0.95 && !solid(c.x, c.z)) holes.push(`${c.x.toFixed(1)}, ${c.z.toFixed(1)}`);
        }
      }
      const many = [...new Set(holes)];
      if (holes.length > 40) bad.push(`${holes.length} bits you can walk through: ${many.slice(0, 6).join('; ')}`);
      return bad;
    });
    say(!homes.length, 'snow off every roof, an answer at every door, nothing to walk through', homes.join(', '));
    // what review 6 found (TB-93 to TB-107)
    const six = await m.evaluate(() => {
      const T = testburg,
        L = T.lands,
        bad = [];
      T.hour('dusk');
      // a swing with the mackerel stays where you are
      for (const id of ['village', 'hill', 'woods', 'lab', 'cards']) {
        T.travel(id);
        T.step(1 / 60, 20);
        const [x, z] = [T.me.x, T.me.z];
        T.slap();
        let far = 0;
        for (let i = 0; i < 130; i++) T.tick(1 / 60), (far = Math.max(far, Math.hypot(T.me.x - x, T.me.z - z)));
        if (far > 4) bad.push(`a swing at ${id} throws you ${far.toFixed(0)} m`);
      }
      // down every run you stay in the picture
      const head = T.me.k.p.g.position.clone();
      const seen = {};
      for (const [n, x] of [['Easy', -36], ['Switchback', -22], ['Steep', -8.5]]) {
        T.travel('hill');
        Object.assign(T.me, { x, z: -99, y: undefined });
        T.step(1 / 60, 40);
        T.glide();
        let lost = 0, all = 0, lo = 1, hi = 0;
        for (let i = 0; i < 90 && (T.me.sl || T.me.air); i++) {
          T.step(1 / 60, 8);
          head.copy(T.me.k.p.g.position);
          head.y += 0.45;
          head.project(T.cam);
          const y = 0.5 - head.y / 2;
          all++;
          lo = Math.min(lo, y);
          hi = Math.max(hi, y);
          lost += y < 0.2 || y > 0.9 || Math.abs(head.x) > 0.95;
        }
        seen[n] = `${lo.toFixed(2)} to ${hi.toFixed(2)}`;
        if (lost) bad.push(`${n}: out of the picture ${lost} of ${all} times (${seen[n]})`);
      }
      // on the top of the hill, far from where everybody was put together, you are still whole
      T.travel('hill');
      T.step(1 / 60, 40);
      T.scene.traverse(o => o.isSkinnedMesh && !o.layers.test(T.cam.layers) && bad.push('part of a penguin is left out as too far off'));
      // the crew and Old Fin feel it
      T.travel('lab');
      for (let i = 0; i < 20; i++) T.tick(1 / 60);
      const P = L.people();
      if (P.length < 3) bad.push('no crew');
      T.boom(P[0].x + 0.8, 0.4, P[0].z);
      if (!P[0].down) bad.push('a blast leaves the crew cold');
      for (let i = 0; i < 200; i++) T.tick(1 / 60);
      if (P[0].down) bad.push('the crew stays down');
      // Reset clears the lab
      document.querySelector('#kit [value=scoop]').click();
      if (!(T.plot.carried > 0.1)) bad.push('the first press of Scoop does nothing');
      document.querySelector('#kit [value=pack]').click();
      T.reset();
      if (T.plot.carried > 0.001 || T.plot.pack.some(v => v)) bad.push('Reset leaves the lab built');
      // up on a tower, and down again
      T.travel('lab');
      Object.assign(T.me, { x: -29, z: 1, yaw: 2.6, y: undefined });
      T.orbit.az = 2.6 + Math.PI;
      for (let i = 0; i < 9; i++) T.tick(1 / 60);
      for (const _ of [1, 2]) document.querySelector('#kit [value=tower]').click();
      for (let n = 0; n < 9000 && L.crew.busy; n++) T.tick(1 / 60);
      key('w', 1);
      for (let i = 0; i < 200; i++) T.tick(1 / 60);
      key('w', 0);
      const b = document.getElementById('bDo');
      if (b.hidden || b.textContent !== 'Climb up') bad.push('no way up a tower: ' + b.textContent);
      else {
        const y = T.me.y;
        b.click();
        for (let i = 0; i < 60; i++) T.tick(1 / 60);
        if (!(T.me.y > y + 1.2)) bad.push(`climbed ${(T.me.y - y).toFixed(2)} m`);
      }
      // his recording of version 25: one bazooka left needles standing in the air, and a strip of the hint stayed on the screen
      {
        const S = T.plot, N = Math.sqrt(S.h.length);
        const q = L.crew && T.PLACES.find(p => p.id === 'lab');
        T.boom(T.me.x + Math.sin(T.me.yaw) * 1.6, 1.4, T.me.z + Math.cos(T.me.yaw) * 1.6);
        for (let i = 0; i < 200; i++) T.tick(1 / 60);
        let thin = 0;
        for (let j = 3; j < N - 3; j++) for (let i = 3; i < N - 3; i++) {
          const k = j * N + i;
          if (S.h[k] - S.base[k] < 1.2) continue;
          // much lower on both sides, a flipper's width away
          const low = d => S.h[k - d] < S.h[k] - 0.9 && S.h[k + d] < S.h[k] - 0.9;
          if (low(2) || low(2 * N)) thin++;
        }
        if (thin > 3) bad.push(`${thin} needles left standing`);
        if (!q) bad.push('no lab');
        T.go(true);
        T.travel('range');
        const sign = document.getElementById('bLane'), one = sign.textContent;
        Object.assign(T.me, { x: -31, z: 6, y: undefined });
        for (let i = 0; i < 3; i++) T.tick(1 / 60);
        if (one !== 'Town' || sign.textContent !== 'Range') bad.push(`the button at the top says ${sign.textContent} in the snow lab`);
      }
      T.reset();
      // nothing that was bent for a ride or a slide stays bent
      const q = T.me.k.p.torso.rotation;
      if (Math.abs(q.x) + Math.abs(q.z) > 0.6) bad.push('the body stays bent: ' + q.x);
      return { bad, seen };
    });
    say(!six.bad.length, 'what review 6 found', [JSON.stringify(six.seen), ...six.bad].join(', '));
    // shadows that are kept look like shadows that are drawn
    let same;
    // whatever is still being loaded may turn up between two pictures: then once more
    for (let go = 0; go < 3 && !(same?.d < 1); go++) same = await m.evaluate(async () => {
      window.odd = null;
      const T = testburg,
        px = async u => {
          const i = new Image();
          i.src = u;
          await i.decode();
          const c = Object.assign(document.createElement('canvas'), { width: 200, height: 376 }),
            g = c.getContext('2d');
          g.drawImage(i, 0, 0, 200, 376);
          return g.getImageData(0, 0, 200, 376).data;
        };
      T.go(false);
      T.step(1 / 60, 120);
      T.set('baked', true); // pressing any switch moves the fire a little
      for (let i = 0; i < 4; i++) T.step(0, 1);
      const u1 = T.step(0, 1), a = await px(u1), made = T.baked.still;
      T.set('baked', false);
      for (let i = 0; i < 4; i++) T.step(0, 1);
      const u2 = T.step(0, 1), b = await px(u2);
      T.set('baked', true);
      let d = 0;
      for (let i = 0; i < a.length; i += 4) d += Math.abs(a[i] - b[i]) > 14;
      if ((400 * d) / a.length >= 1) window.odd = [u1, u2];
      return { d: (400 * d) / a.length, made };
    });
    for (const [i, u] of (await m.evaluate(() => window.odd || [])).entries()) fs.writeFileSync(path.join(out, `kept-${i}.jpg`), Buffer.from(u.split(',')[1], 'base64'));
    say(same.d < 1 && same.made > 30, 'kept shadows look like drawn ones', `${same.d.toFixed(2)}% of the picture differs, ${same.made} things kept`);
    await m.close();
  });
  await part('roof', () => fights.roof(E, say));
  await part('slide', () => fights.slide(E, say));
  await part('fight', async () => {
    await fights.fight(E, say);
    for (const [width, height] of [[390, 760], [320, 568], [760, 390], [1280, 800]]) {
      const m = await open(browser, url, { width, height, touch: width < 1000, sharp: 0.35, play: true });
      await fights.buttons(m, say, `fighting, ${width} x ${height}`);
      await m.close();
    }
  });
  await part('range', async () => {
  // ---- heads sit on their bodies, and what is shot comes back by itself
  const v = await E(() => {
    const T = testburg,
      out = [],
      ok = (a, n, d = '') => out.push([!!a, n, d]),
      run = n => { for (let i = 0; i < n; i++) T.tick(1 / 60); },
      P = (x, y, z) => T.cam.position.clone().set(x, y, z);
    T.reset();
    const edge = (o, f) => { const a = (o.geo?.hi || o.geo || o.geometry).attributes.position; let m = -f * 9; for (let i = 0; i < a.count; i++) m = f > 0 ? Math.max(m, a.getY(i)) : Math.min(m, a.getY(i)); return m; };
    const neck = () => Math.min(...[...T.birds, T.me].map(b => { const p = b.k.p, h = p.all.find(q => q.parent === p.head); return edge(p.all[0], 1) * p.torso.scale.y - (p.head.position.y + edge(h, -1) * p.head.scale.y); }));
    const n0 = neck();
    T.birds.forEach(b => T.toss(b));
    run(500);
    const n1 = neck();
    ok(n0 > 0.05 && n1 > 0.05, 'every head sits on its body, also after a tumble', [n0, n1].map(x => (x * 100).toFixed(0) + ' cm').join(', '));
    T.go(true);
    run(30);
    // from the line, the middle of each one can be hit
    const L = T.lane.list.filter(m => m.lane),
      eye = P(T.me.x, T.ground(T.me.x, T.me.z) + 1.5, T.me.z),
      hidden = L.filter(m => { const q = m.parts[1].m.position, d = q.clone().sub(eye), D = d.length(); return T.cast(eye, d.normalize(), D + 1).prop?.man !== m; });
    ok(!hidden.length, 'every snowman can be hit from where you stand', hidden.map(m => m.z).join());
    const bad = [];
    let low = 0;
    for (let k = 0; k < 6; k++) for (const m of L) {
      const j = k % 3,
        p = m.parts[j],
        w = ['snowball', 'shotgun', 'rifle', 'bazooka', 'sniper', 'harpoon'][k];
      document.querySelector(`#guns [value=${w}]`).click();
      T.me.up = 1;
      for (let i = 0; i < 3 && !p.dead; i++) T.smash(p, P(0, 0, 1));
      if (!p.dead) bad.push('stands');
    }
    run(30);
    T.lane.loose.forEach(q => (low = Math.min(low, q.y - T.ground(q.x, q.z))));
    ok(low > -0.05, 'lumps and heads roll on the hill, not through it', low.toFixed(2));
    run(60 * 5);
    let back = 0;
    for (let k = 0; k < 6; k++) {
      for (const m of L) T.smash(m.parts[k % 3], P(0.2, 0, 1).normalize());
      run(20);
      if (!L.every(m => m.parts[k % 3].dead)) bad.push('not down in round ' + k);
      run(60 * 5 + 10);
      for (const m of L) m.parts.every((p, i) => !p.dead && p.m.visible && p.hp === p.max && p.fall === undefined && Math.abs(p.m.position.y - T.ground(p.x, m.z) + 0.04 - p.dy) < 0.02 && (i || !p.body.off)) ? back++ : bad.push('snowman at ' + m.z);
    }
    ok(back === 54 && !bad.length, 'snowmen come back whole, every time', back + ' of 54 ' + [...new Set(bad)].join(', '));
    ok(T.lane.count() === 0, 'the hill is clean again', T.lane.count());
    const B = T.props.filter(p => p.kind === 'board');
    B.forEach(p => T.smash(p, P(0, 0, 1)));
    run(30);
    const flat = B.every(p => p.dead && p.m.visible && p.m.rotation.x < -1.3);
    run(60 * 5 + 20);
    ok(flat && B.every(p => !p.dead && Math.abs(p.m.rotation.x) < 0.01), 'round targets fold back and swing up again');
    // the town mends itself, later, and not under your feet
    const c = T.props.filter(p => ['crate', 'glass', 'fish'].includes(p.kind));
    c.forEach(p => T.smash(p, P(0, 0, -1)));
    run(60 * 15);
    const early = c.filter(p => !p.dead).length;
    run(60 * 40); // longer than twenty, because somebody may be standing on the spot
    const late = c.filter(p => p.dead).length;
    ok(!early && !late, 'crates, barrels and windows come back after twenty seconds', `${early} too early, ${late} missing ` + c.filter(p => p.dead).map(p => `${p.kind} ${p.x},${p.z}: ${T.heavy.taken(p)?.kind || ''} ${Math.min(...T.birds.map(b => Math.hypot(b.x - p.x, b.z - p.z))).toFixed(1)} m from somebody`).join());
    const near = c[0];
    near.dead && T.reset();
    T.smash(near, P(0, 0, -1));
    T.me.x = near.x + 1;
    T.me.z = near.z + 1;
    run(60 * 25);
    ok(near.dead, 'but not while you stand there');
    T.set('popup', false);
    T.reset();
    T.smash(L[0].parts[2], P(0, 0, 1));
    run(60 * 6);
    const stays = L[0].parts[2].dead;
    T.set('lane', false);
    const off = L.every(m => m.parts.every(p => !p.m.visible));
    T.set('lane', true);
    T.set('popup', true);
    T.go(false);
    T.view('town');
    T.reset();
    ok(stays && off, 'both have a switch');
    return out;
  });
  for (const [a, n, d] of v) say(a, n, d);
  });
  await part('jolt', async () => {
  // ---- things with weight
  const v = await E(() => {
    const T = testburg,
      H = T.heavy,
      out = [],
      ok = (a, n, d = '') => out.push([!!a, n, d]),
      run = n => { for (let i = 0; i < n; i++) T.tick(1 / 60); },
      P = (x, y, z) => T.cam.position.clone().set(x, y, z),
      one = k => H.list.find(p => p.kind === k),
      gone = p => Math.hypot(p.x - p.w.x, p.z - p.w.z),
      calm = () => T.birds.forEach((b, i) => { b.x = -7.5; b.z = -1.5 + i * 0.9; b.plan = null; b.think = 1e9; });
    ok(H.state === 'ready', 'Jolt runs', H.state);
    T.reset();
    calm();
    T.birds.forEach(b => b.k.show(false)); // nobody about to kick anything
    run(240);
    const rest = H.list.filter(p => !(p.kind === 'ball' && p.w.z > 11)),
      moved = rest.filter(p => gone(p) > 0.12 || Math.abs(p.m.position.y - p.w.y) > 0.12); // on the slope a box settles by a hand's breadth
    ok(!moved.length, 'nothing sinks, slides or topples by itself, stacks included', moved.map(p => `${p.kind} ${gone(p).toFixed(2)}`).join(', '));
    const p0 = rest.map(p => p.m.position.clone());
    run(300);
    ok(rest.every((p, i) => p.m.position.distanceTo(p0[i]) < 0.002) && H.awake() === 0, 'and at rest it does not shake, and costs nothing', H.awake() + ' awake: ' + H.list.filter(p => p.w.v.length() > 0).map(p => p.kind + ' ' + p.w.v.length().toFixed(3)).join(', '));
    T.birds.forEach(b => b.k.show(true));
    // the same push
    const push = (k, n) => { T.reset(); calm(); run(60); const p = k === 'crate' ? H.list.find(p => p.kind === 'crate' && p.x < -5) : one(k); H.hit(p, P(-0.5, 0, 0.87), n, null); run(90); return gone(p); },
      far = ['ball', 'boxS', 'crate', 'boxL', 'fish'].map(k => [k, push(k, 30)]),
      by = Object.fromEntries(far);
    ok(by.ball > by.boxS && by.boxS > Math.max(by.crate, by.boxL) * 2 && by.fish < by.boxS, 'the same push sends light things further', far.map(([k, d]) => `${k} ${d.toFixed(2)} m`).join(', '));
    // walking into them
    const walk = (k, secs) => {
      T.reset();
      calm();
      const p = k === 'crate' ? H.list.find(p => p.kind === 'crate' && p.x < -5) : one(k);
      T.view('town');
      T.me.x = T.me.x0 = p.x + 1.1;
      T.me.z = T.me.z0 = p.z;
      run(20);
      T.view('shoulder');
      T.orbit.az = Math.PI / 2;
      T.walk.y = 1;
      let deep = 9;
      for (let i = 0; i < secs * 60; i++) { T.orbit.az = Math.PI / 2; T.tick(1 / 60); deep = Math.min(deep, Math.hypot(T.me.x - p.x, T.me.z - p.z)); }
      T.walk.y = 0;
      return [gone(p), deep];
    };
    const w = ['ball', 'crate'].map(k => [k, ...walk(k, 1.6)]);
    ok(w[0][1] > 1 && w[1][1] > 0.15 && w[1][1] < w[0][1], 'walking kicks a ball away and shoves a crate', w.map(([k, d]) => `${k} ${d.toFixed(2)} m`).join(', '));
    ok(w[1][2] > 0.5, 'and never walks through it', w[1][2].toFixed(2));
    // a snowball, a blast
    const throw1 = (k, s) => { T.reset(); calm(); run(30); const p = one(k); T.me.x = p.x - 2.5; T.me.z = p.z + 1; document.querySelector('#guns [value=snowball]').click(); T.tick(1 / 60); T.throwAt(p.m.position.clone().setY(p.m.position.y + p.w.K.half[1]), s); run(100); return p.dead ? 99 : gone(p); };
    const t = [throw1('ball', 0), throw1('ball', 0.7), throw1('boxL', 0.7)];
    ok(t[0] > 0.8 && t[1] > t[0] && t[2] < t[0], 'a snowball sends a beach ball off, a harder one further, and only nudges a big box', t.map(x => x.toFixed(2)).join(', '));
    T.reset();
    calm();
    run(30);
    const c = H.list.filter(p => p.kind === 'crate' && p.x > 0);
    T.quietBoom(4.1, 0.3, -1.6);
    let up = 0;
    for (let i = 0; i < 40; i++) T.tick(1 / 60), (up = Math.max(up, ...c.map(p => p.m.position.y - p.w.y)));
    ok(up > 0.3 && c.some(p => !p.dead && gone(p) > 0.5), 'a blast throws crates about', `${up.toFixed(1)} m up`);
    // bullet marks stay on what they are on
    T.reset();
    calm();
    run(20);
    const q = one('boxL');
    T.mark(q);
    const a = T.marks(q)[0].sub(q.m.position).applyQuaternion(q.m.quaternion.clone().invert());
    H.hit(q, P(-1, 0, 0), 120, null);
    run(90);
    const b = T.marks(q)[0].sub(q.m.position).applyQuaternion(q.m.quaternion.clone().invert());
    ok(gone(q) > 0.2 && a.distanceTo(b) < 0.01, 'marks go along with what they are on', a.distanceTo(b).toFixed(3));
    // the sea
    T.reset();
    calm();
    run(10);
    const f = ['ball', 'boxL'].map(one);
    f.forEach(p => H.hit(p, P(1, 0.5, 0), p.w.K.kg * 9, null));
    let wet = 0;
    for (let i = 0; i < 60 * 9; i++) { T.tick(1 / 60); if (i % 120 === 60) f.forEach(p => p.x < 11 && H.hit(p, P(1, 0.4, 0), p.w.K.kg * 5, null)); }
    f.forEach(p => { if (p.x > 9 && Math.abs(p.m.position.y + p.w.K.half[1] + 0.38) < p.w.K.half[1] + 0.12) wet++; });
    ok(wet === 2, 'they float', f.map(p => `${p.kind} ${p.x.toFixed(1)} ${p.m.position.y.toFixed(2)}`).join(', '));
    T.me.x = T.me.x0 = -6;
    T.me.z = T.me.z0 = 4.5; // nobody stands where they belong
    run(60 * 50);
    ok(f.every(p => !p.dead && gone(p) < 0.3), 'and turn up at home again', f.map(p => p.dead).join());
    // a rough minute
    T.reset();
    let low = 9,
      odd = 0,
      fast = 0;
    const G = ['snowball', 'shotgun', 'bazooka', 'mackerel', 'rifle', 'harpoon'];
    for (let k = 0; k < 40; k++) {
      const L = H.list.filter(p => !p.dead),
        p = L[(k * 7) % L.length];
      document.querySelector(`#guns [value=${G[k % 6]}]`).click();
      T.me.dash = 0;
      T.me.x = T.me.x0 = Math.max(-7, Math.min(6, p.x - 2));
      T.me.z = T.me.z0 = p.z + 1.5;
      T.fireAt(p.m.position.clone().setY(p.m.position.y + 0.3), (k % 3) * 0.33);
      if (k % 9 === 4) T.birds.forEach(b => T.toss(b));
      for (let i = 0; i < 90; i++) {
        T.tick(1 / 60);
        for (const o of H.list) {
          if (o.dead || !o.w.on) continue;
          const m = o.m.position;
          if (![m.x, m.y, m.z].every(Number.isFinite)) odd++;
          if (m.x < 7) low = Math.min(low, m.y + o.w.K.half[1] - T.ground(m.x, m.z));
          fast = Math.max(fast, o.w.v.length());
        }
      }
    }
    ok(!odd && low > 0.1 && fast < 30, 'a rough minute: nothing falls through the snow or flies apart', `lowest middle ${low.toFixed(2)} m, fastest ${fast.toFixed(0)} m/s`);
    // the switch
    T.set('jolt', false);
    T.reset();
    run(10);
    const off = H.list.every(p => (p.extra ? !p.m.visible : p.m.visible && !p.body.off && gone(p) < 0.01));
    T.set('jolt', true);
    run(30);
    ok(off && H.list.every(p => !p.dead && p.m.visible), 'the switch puts back what stood there before', off);
    T.reset();
    return out;
  });
  for (const [a, n, d] of v) say(a, n, d);
  // where a page does not allow it, the town goes on without
  const m = await browser.newPage({ viewport: { width: 400, height: 700 }, deviceScaleFactor: 0.35 }),
    err = [];
  m.on('pageerror', e => err.push(e.message));
  await m.route('**/jolt.wasm', r => r.abort());
  await m.addInitScript(() => (window.testbench = true));
  await m.goto(url);
  await m.waitForFunction(() => document.getElementById('load').hidden, null, { timeout: 120000, polling: 200 });
  const w = await m.evaluate(() => {
    const T = testburg;
    T.reset();
    for (let i = 0; i < 60; i++) T.tick(1 / 60);
    const c = T.props.find(p => p.kind === 'crate');
    for (let i = 0; i < 4; i++) T.damage(c, 1, T.cam.position.clone().set(0, 0, -1));
    return { state: T.heavy.state, broke: c.dead, hidden: T.heavy.list.filter(p => p.extra).every(p => !p.m.visible) };
  });
  say(/blocked/.test(w.state) && w.broke && w.hidden && !err.length, 'where Jolt is blocked, the town works as it did', JSON.stringify(w) + err.join());
  await m.close();
  });
  // the Deep Run: in at the top, down 1200 m and out at the foot, again and again. Nobody may see where one place turns into the other
  await part('deep', async () => {
    const m = await open(browser, url, { width: 390, height: 760, touch: true, sharp: 0.5, play: true });
    await m.evaluate(() => {
      // ridden by the one who rides for the others, so every run is a real one
      window.ridden = (n = 1, draw = 0) => {
        const T = testburg, S = T.deep.S, K = T.deep.K, out = { bad: new Set(), jump: 0, times: [], most: 0, tri: 0 };
        for (let k = 0; k < n; k++) {
          let was = null, line = {};
          for (let i = 0; i < 9000; i++) {
            if (S.ph === 'ride') {
              // his own notes, so that yours stay as they are
              Object.assign(line, { s: S.r.s, x: S.r.x, v: S.r.v, vx: S.r.vx, item: S.r.item, o: 1, off: 3 });
              K.steer(T.deep.C, line, S.T);
              T.walk.x = line.u;
              if (S.r.jmp && S.r.a > 1.4 && S.r.va > 0) T.deep.jump();
              if (S.r.item >= 0 && i % 90 === 0) T.deep.use();
            } else T.walk.x = 0;
            const crossed = S.crossed;
            const blind = !(draw && i % draw === 0);
            T.step(1 / 60, 1, blind);
            if (!S.on) break;
            const c = T.cam.position, me = T.me, o = [c.x - me.x, c.y - me.y, c.z - me.z];
            if (![...o, me.x, me.y, me.z, c.y].every(Number.isFinite)) out.bad.add('lost count at ' + S.ph);
            if (was && S.crossed !== crossed) out.jump = Math.max(out.jump, Math.hypot(...o.map((v, j) => v - was[j])));
            was = o;
            if (S.ph === 'ride') {
              if (c.y < T.hAt(c.x, c.z) + 0.25) out.bad.add(`the camera is in the snow at ${S.r.s.toFixed(0)} m`);
              const p = me.k.p.g.position.clone().setY(me.y + 0.5).project(T.cam);
              if (Math.abs(p.x) > 0.92 || Math.abs(p.y) > 0.95) out.bad.add(`you are out of the picture at ${S.r.s.toFixed(0)} m`);
            }
            if (draw && i % draw === 0) { const f = T.info(); out.most = Math.max(out.most, f.calls); out.tri = Math.max(out.tri, f.triangles); }
          }
          if (S.on) { out.bad.add(`stuck in ${S.ph} at ${S.r?.s.toFixed(0)} m`); break; }
          out.times.push([S.over?.t, S.over?.place]);
          T.step(1 / 60, 1, true);
          const h = T.deep.HOLES.foot, d = Math.hypot(T.me.x - h.x, T.me.z - h.z);
          if (d > 9 || Math.abs(T.me.y - T.hAt(T.me.x, T.me.z)) > 4) out.bad.add('came out somewhere else');
          for (let i = 0; i < 90; i++) T.step(1 / 60, 1, true);
          T.DO.dive ? (Object.assign(T.me, { x: h.x, z: h.z - 3, y: undefined, sl: 0, air: false }), T.DO.dive()) : 0;
        }
        T.deep.stop();
        return { ...out, bad: [...out.bad], jump: +out.jump.toFixed(3) };
      };
      testburg.travel('deep');
      testburg.step(1 / 60, 10, true);
      testburg.DO.dive();
    });
    const loops = await m.evaluate(() => ridden(6));
    say(!loops.bad.length && loops.times.length === 6, 'the Deep Run: six times round, in at a hole and out at the foot', loops.bad.slice(0, 6).join(', ') || loops.times.map(t => `${t[0].toFixed(0)} s, ${t[1]}.`).join(' '));
    say(loops.jump < 0.6, 'the camera changes over with you', `${(loops.jump * 100).toFixed(0)} cm in the picture of the change, falling at 20 m/s`);
    // the last picture of one place against the first of the other, dot by dot
    const seam = await m.evaluate(() => {
      const T = testburg, S = T.deep.S, L = T.deep.SEAM, gl = document.getElementById('view').getContext('webgl2'), out = [];
      const shot = () => { const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, a = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, a); return a; };
      const pair = s => {
        T.step(1e-5, 1);
        S.l = L - s * S.v * 1.5e-5;
        T.step(1e-5, 1);
        const a = shot(), x = T.me.x;
        T.step(1e-5, 1);
        const b = shot();
        let n = 0;
        for (let i = 0; i < a.length; i += 4) if (Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])) > 24) n++;
        out.push({ far: Math.abs(T.me.x - x), off: (n * 400) / a.length, blank: a.every(v => v === a[0]) });
      };
      T.travel('deep');
      T.step(1 / 60, 10, true);
      T.DO.dive();
      for (let i = 0; i < 300 && !(S.ph === 'in' && S.l + S.v / 60 > L - 0.02); i++) T.step(1 / 60, 1, true);
      pair(1);
      for (let i = 0; i < 300 && S.ph !== 'ride'; i++) T.step(1 / 60, 1, true);
      S.r.s = T.deep.END - 8;
      for (let i = 0; i < 400 && !(S.ph === 'out' && S.l - S.v / 60 < L + 0.02); i++) T.step(1 / 60, 1, true);
      pair(-1);
      T.deep.stop();
      return out;
    });
    say(seam.every(q => q.far > 500 && !q.blank && q.off < 3), 'nothing in the picture gives the change away', seam.map(q => `${q.off.toFixed(1)}% of the dots differ, ${q.far.toFixed(0)} m apart`).join('; '));
    const cost = await m.evaluate(() => (testburg.travel('deep'), testburg.step(1 / 60, 10, true), testburg.DO.dive(), ridden(1, 45)));
    say(cost.most <= limit.calmDraws && cost.tri <= limit.calmTriangles, 'the whole way costs no more than the town may', `${cost.most} / ${Math.round(cost.tri / 1000)}k`);
    // what Brandt found in 27: touching somebody or something and nothing happens, no steering by leaning, gifts that only happen in words
    const touch = await m.evaluate(() => {
      const T = testburg, S = T.deep.S, K = T.deep.K, C = T.deep.C, bad = [], sayIt = () => document.getElementById('dSay').textContent;
      T.travel('deep');
      T.step(1 / 60, 10, true);
      T.DO.dive();
      for (let i = 0; i < 400 && S.ph !== 'ride'; i++) T.step(1 / 60, 1, true);
      const clear = (s, x = 0) => {
        Object.assign(S.r, { s, x, v: 25, vx: 0, a: 0, va: 0, tum: 0, inv: 0, big: 0, ghost: 0, ring: 0, boost: 0, item: -1, bump: 0, got: {}, u: 0, dr: 0, ht: 0 });
        S.balls.length = 0;
        S.bots.forEach((b, i) => Object.assign(b.r, { s: s + 400 + i * 20, tum: 0, inv: 0, a: 0, ring: 0, big: 0, ghost: 0, bump: 0, item: -1 }));
        T.walk.x = 0;
      };
      const near = C.things.filter(q => q.t !== K.FISH),
        empty = s => !near.some(q => q.s > s - 15 && q.s < s + 22),
        flat = [...Array(1000).keys()].map(i => 60 + i).filter(empty);
      // a rival, from either side
      for (const side of [-1, 1]) {
        clear(flat[30]);
        Object.assign(S.bots[0].r, { s: S.r.s + 0.3, x: side * 0.8, v: 25 });
        const n = S.felt;
        T.step(1 / 60, 2, true);
        if (S.felt === n || S.r.vx * side >= -2) bad.push('you go through a rival');
      }
      // a rock and a tree, fresh, and in the moment after a fall when nothing can hurt you
      for (const kind of [K.ROCK, K.TREE]) for (const inv of [0, 2]) {
        const q = C.things.find(q => q.t === kind && q.s > 100);
        clear(q.s - 4, q.x + 0.2);
        S.r.inv = inv;
        const n = S.felt;
        T.step(1 / 60, 20, true);
        if (S.felt === n) bad.push(`nothing happens at a ${kind === K.ROCK ? 'rock' : 'tree'}${inv ? ' right after a fall' : ''}`);
      }
      // a lamp pole at the edge
      {
        const s = [...Array(40).keys()].map(i => i * 24).find(s => s > 100 && empty(s));
        clear(s - 3, K.wide(C, s - 3) + 1.15);
        const n = S.felt;
        T.step(1 / 60, 12, true);
        if (S.felt === n) bad.push('you go through a lamp pole');
      }
      // thrown at each other: it is always told what became of it
      for (const to of [0, 1]) {
        clear(flat[60]);
        const a = to ? S.bots[0].r : S.r, b = to ? S.r : S.bots[0].r;
        Object.assign(S.bots[0].r, { s: S.r.s + (to ? -12 : 12), x: 0, v: 25 });
        a.item = K.SNOW;
        const n = S.felt;
        T.deep.use(a, to ? 'Chef' : null);
        T.step(1 / 60, 75, true);
        if (S.felt < n + 2 || b.tum <= 0 && b.inv <= 0) bad.push(to ? 'a snowball at you does nothing' : 'your snowball does nothing');
      }
      // with nobody there it stays in your flipper
      clear(flat[60]);
      S.r.item = K.SNOW;
      T.deep.use();
      if (S.r.item !== K.SNOW || !/Nobody/.test(sayIt())) bad.push('a snowball thrown at nobody is lost');
      // gifts are drawn on the body, also at full speed
      clear(flat[60]);
      S.r.item = K.ROCKET;
      T.deep.use();
      T.step(1 / 60, 24, true);
      const r = T.deep.giftMeshes().rock, g = T.me.k.p.g.position;
      if (!r.visible || Math.hypot(r.instanceMatrix.array[12] - g.x, r.instanceMatrix.array[14] - g.z) > 0.5) bad.push('the rocket is not on your back');
      clear(flat[60]);
      S.r.item = K.BIG;
      T.deep.use();
      T.step(1 / 60, 40, true);
      if (T.me.k.big < 1.7) bad.push('a giant is not big');
      clear(flat[60]);
      S.r.ring = 1;
      T.step(1 / 60, 2, true);
      if (!T.me.k.ringOn) bad.push('you cannot see the life ring');
      S.r.ring = 0;
      T.step(1 / 60, 2, true);
      if (T.me.k.ringOn) bad.push('the life ring stays on');
      return bad;
    });
    say(!touch.length, 'nothing is touched without a sign of it, and gifts show on the body', [...new Set(touch)].join(', '));
    const leant = await m.evaluate(async () => {
      const T = testburg, S = T.deep.S, out = [];
      const tip = (beta, gamma) => { for (let i = 0; i < 12; i++) dispatchEvent(Object.assign(new Event('deviceorientation'), { beta, gamma })); };
      tip(50, 0);
      await T.deep.setLean(true);
      out.push(T.deep.lean.on);
      for (const g of [25, -25, 0]) {
        Object.assign(S.r, { s: 60, x: 0, vx: 0, u: 0, tum: 0, a: 0, inv: 9, v: 22 });
        T.walk.x = 0;
        for (let i = 0; i < 20; i++) tip(50, g), T.step(1 / 60, 1, true);
        out.push(+S.r.u.toFixed(2));
      }
      // a thumb on the pad goes first
      T.walk.x = -1;
      for (let i = 0; i < 20; i++) tip(50, 25), T.step(1 / 60, 1, true);
      out.push(+S.r.u.toFixed(2));
      T.walk.x = 0;
      await T.deep.setLean(false);
      tip(50, 25);
      out.push(T.deep.lean.now());
      T.deep.stop();
      return out;
    });
    say(leant[0] && leant[1] > 0.3 && leant[2] < -0.3 && Math.abs(leant[3]) < 0.1 && leant[4] < -0.8 && leant[5] === 0, 'leaning the phone steers, and a thumb goes first', leant.join(', '));
    const ends = await m.evaluate(() => {
      const T = testburg, S = T.deep.S, bad = [];
      for (const [n, f] of [['the map', () => T.travel('lake')], ['Reset', () => T.reset()], ['Leave', () => document.getElementById('dQuit').click()], ['a fight', () => T.startFight('snow')]]) {
        T.travel('deep');
        T.step(1 / 60, 10, true);
        T.DO.dive();
        for (let i = 0; i < 260; i++) T.step(1 / 60, 1, true);
        if (S.ph !== 'ride') bad.push(`${n}: never got in`);
        f();
        T.step(1 / 60, 3, true);
        if (S.on || document.body.classList.contains('deep') || T.deep.below(T.me.x) || T.me.k.p.g.rotation.x || T.deep.S.bots.some(b => !b.k.hidden)) bad.push(`${n} leaves something of it behind`);
      }
      T.endFight();
      return bad;
    });
    say(!ends.length, 'whatever takes you away ends the run', ends.join(', '));
    say(!m.errors.length, 'no errors in the Deep Run', m.errors.join(' | '));
    await m.close();
    // on every phone: the buttons are on the screen, big enough, and not on top of one another
    for (const [width, height] of [[320, 568], [390, 844], [844, 390], [1280, 800]]) {
      const q = await open(browser, url, { width, height, touch: true, sharp: 0.3, play: true });
      const bad = await q.evaluate(() => {
        const T = testburg;
        T.travel('deep');
        T.step(1 / 60, 10, true);
        T.DO.dive();
        for (let i = 0; i < 200; i++) T.step(1 / 60, 1, true);
        const R = ['dTop', 'dQuit', 'dJump', 'dItem', 'stick', 'dLean'].filter(id => !document.getElementById(id).hidden).map(id => [id, document.getElementById(id).getBoundingClientRect()]), bad = [];
        R.forEach(([a, r], i) => {
          if (r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight) bad.push(a + ' off the screen');
          if (a !== 'dTop' && Math.min(r.width, r.height) < 44) bad.push(a + ' too small');
          for (const [b, s] of R.slice(i + 1)) if (r.left < s.right && s.left < r.right && r.top < s.bottom && s.top < r.bottom) bad.push(`${a} over ${b}`);
        });
        return bad;
      });
      say(!bad.length, `its buttons, ${width} x ${height}`, bad.join(', '));
      await q.close();
    }
    const o = await browser.newPage({ viewport: { width: 402, height: 758 }, deviceScaleFactor: 0.35 });
    await o.addInitScript(() => (localStorage.setItem('testburg-on', '{"deep":false}'), (window.testbench = true), (window.requestAnimationFrame = () => 0)));
    await o.goto(url);
    await o.waitForFunction(() => document.getElementById('load').hidden, null, { timeout: 120000, polling: 200 });
    const off = await o.evaluate(() => { const T = testburg, c = T.lands.hAt; Object.assign(T.me, { x: -28.5, z: -101.3, y: undefined }); T.step(1 / 60, 20); return [T.PLACES.some(p => p.id === 'deep'), T.deep.S.on]; });
    say(!off[0] && !off[1], 'switched off, there is no hole in the snow', off.join());
    await o.close();
  });
  // the card house: in and out of both doors, everything in it solid, a hand of cards played to the end, and the old cabin behind its switch
  await part('house', async () => {
    const m = await open(browser, url, { width: 390, height: 844, play: true });
    const doors = await m.evaluate(() => {
      const T = testburg, L = T.lands, C = T.card, bad = [], b = document.getElementById('bDo');
      const key = (k, d) => dispatchEvent(new KeyboardEvent(d ? 'keydown' : 'keyup', { key: k }));
      const walk = (x, z, n = 900) => {
        for (let i = 0; i < n && Math.hypot(x - T.me.x, z - T.me.z) > 0.3; i++) {
          T.orbit.az = Math.atan2(x - T.me.x, z - T.me.z) + Math.PI;
          key('w', 1);
          T.tick(1 / 60);
        }
        key('w', 0);
        return Math.hypot(x - T.me.x, z - T.me.z);
      };
      const X = 300, Z = -23.5;
      let worst = 0;
      for (let i = 0; i < 25; i++) {
        // in by one door, through the room, out by the other
        T.travel('cards');
        const turn = i % 2;
        const [way, from, to] = turn ? ['inback', C.back, 'Go out'] : ['in', C.front, 'Out to the pool'];
        Object.assign(T.me, { x: from[0] + (turn ? 0.4 : -0.4), z: from[1], y: undefined });
        T.tick(1 / 60);
        if (b.hidden || b.textContent !== 'Go in') { bad.push(`no way in at ${way}: ${b.textContent}`); break; }
        b.click();
        let n = 0;
        for (; n < 90 && !T.within(T.me.x); n++) T.tick(1 / 60);
        worst = Math.max(worst, n / 60);
        for (let k = 0; k < 40; k++) T.tick(1 / 60);
        if (!T.within(T.me.x)) { bad.push('the door leads nowhere'); break; }
        if (Math.abs(Math.sin(T.me.yaw) - (turn ? -1 : 1)) > 0.05) bad.push('facing the wrong way inside');
        if (document.getElementById('bThrow').checkVisibility() || document.getElementById('guns').checkVisibility()) bad.push('weapons come in');
        const side = i % 4 < 2 ? -5.4 : 5.4, end = turn ? X + 1 : X + 23;
        const far = walk(X + 12, Z + side) + walk(end, Z);
        if (far > 0.8) { bad.push(`stuck inside at ${T.me.x.toFixed(1)}, ${T.me.z.toFixed(1)}`); break; }
        T.tick(1 / 60);
        if (b.textContent !== to) { bad.push('no way out: ' + b.textContent); break; }
        b.click();
        for (let k = 0; k < 90; k++) T.tick(1 / 60);
        if (T.within(T.me.x)) { bad.push('cannot get out'); break; }
        const stood = [T.me.x, T.me.z];
        T.orbit.az = T.me.yaw + Math.PI;
        key('w', 1);
        for (let k = 0; k < 40; k++) T.tick(1 / 60);
        key('w', 0);
        if (Math.hypot(T.me.x - stood[0], T.me.z - stood[1]) < 0.6) bad.push(`stuck at the door outside (${to})`);
      }
      // whichever way you push, you stay in the room, and the camera too
      for (let i = 0; i < 24; i++) {
        Object.assign(T.me, { x: X + 3 + (i % 5) * 4.6, z: Z + ((i * 7) % 5) * 4 - 8, y: undefined });
        T.orbit.az = i * 1.3;
        key('w', 1);
        for (let k = 0; k < 420; k++) T.tick(1 / 60);
        T.step(1 / 60, 60);
        key('w', 0);
        const { x, z } = T.me, c = T.cam.position;
        if (!(x > X && x < X + 24 && Math.abs(z - Z) < 11)) bad.push(`through the wall: ${x.toFixed(1)}, ${z.toFixed(1)}`);
        // it may stand behind a wall, which is not there from that side, but never far off or under the floor
        if (!(c.distanceTo(T.me.k.p.g.position) < 6.5 && c.y > 0.3 && c.y < 8.4)) bad.push(`the camera is lost: ${c.x.toFixed(1)}, ${c.y.toFixed(1)}, ${c.z.toFixed(1)}`);
      }
      // nothing in there can be walked through
      const V = T.cam.position.constructor, v = new V(), holes = [];
      const solid = (x, z) => L.wide.some(o => {
        if (Math.abs(o.x - x) + Math.abs(o.z - z) > 9) return false;
        const q = { x, y: 0.4, z, ox: x, oy: 0.4, oz: z };
        o.out(q, 0.3);
        return q.x !== x || q.z !== z || q.y !== 0.4;
      });
      for (const o of C.room) {
        const a = o.geometry?.attributes.position;
        if (!a || o.material.isShaderMaterial) continue;
        o.updateMatrixWorld();
        for (let i = 0; i < a.count; i += 3) {
          const c = new V();
          for (let k = 0; k < 3; k++) c.add(v.fromBufferAttribute(a, i + k));
          c.multiplyScalar(1 / 3).applyMatrix4(o.matrixWorld);
          const y = c.y - T.hAt(c.x, c.z);
          if (c.x < X + 23.9 && y > 0.35 && y < 0.95 && !solid(c.x, c.z)) holes.push(`${(c.x - X).toFixed(1)}, ${(c.z - Z + 11).toFixed(1)}`);
        }
      }
      if (holes.length > 20) bad.push(`${holes.length} bits inside you can walk through: ${[...new Set(holes)].slice(0, 8).join('; ')}`);
      // the map, a fight and Reset take you out, with the light and the camera of the island
      for (const f of [() => T.travel('village'), () => (T.startFight('snow'), T.tick(1 / 60), T.endFight()), () => T.reset()]) {
        Object.assign(T.me, { x: X + 4, z: Z, y: undefined });
        T.step(1 / 60, 3);
        if (!document.body.classList.contains('inside')) bad.push('not inside');
        f();
        T.step(1 / 60, 3);
        if (T.within(T.me.x) || document.body.classList.contains('inside') || T.cam.layers.mask !== 1 || T.me.sit) bad.push('not all the way out');
      }
      return { bad, worst };
    });
    say(!doors.bad.length && doors.worst < 0.6, 'the card house: 25 trips through both doors, and no way through a wall', [...new Set(doors.bad)].slice(0, 8).join(', ') || doors.worst.toFixed(2) + ' s to the dark');
    // from Brandt's recording of 26: wherever you stand in the room, on a porch, by the pool or on the dock, you are in the picture
    const seen = await m.evaluate(() => {
      const T = testburg, L = T.lands, V = T.cam.position.constructor, h = new V(), bad = [], spots = [];
      let n = 0;
      const solid = (x, z) => L.wide.some(o => {
        const q = { x, y: 0.4, z, ox: x, oy: 0.4, oz: z };
        o.out(q, 0.33);
        return q.x !== x || q.z !== z;
      });
      T.hour('day');
      T.travel('cards');
      for (let x = 2.8; x < 32; x += 1.9) for (let z = -26.5; z < -17; z += 1.9) if (x < 18 || (z > -22.3 && z < -18.3)) spots.push([x, z]);
      for (let a = 0.7; a < 22; a += 2.9) for (let c = 0.7; c < 24; c += 2.9) spots.push([300 + c, -34.5 + a]);
      for (const [x, z] of spots) {
        if (solid(x, z)) continue;
        for (let k = 0; k < 4; k++) {
          Object.assign(T.me, { x, z, x0: x, z0: z, y: undefined });
          T.orbit.az = k * 1.571 + 0.3;
          T.me.yaw = T.orbit.az + Math.PI;
          T.step(1 / 60, 24);
          if (Math.hypot(T.me.x - x, T.me.z - z) > 0.6) continue;
          n++;
          h.copy(T.me.k.p.g.position);
          h.y += 0.9;
          const d = h.distanceTo(T.cam.position);
          h.project(T.cam);
          if (Math.abs(h.x) > 1 || h.y < -0.8 || h.y > 0.8 || d < 2.6) bad.push(`${x.toFixed(1)}, ${z.toFixed(1)}`);
        }
      }
      return { n, bad };
    });
    say(seen.n > 250 && !seen.bad.length, 'round the house and in it, the camera always has you whole', `${seen.bad.length} of ${seen.n} out of the picture. ${seen.bad.slice(0, 6).join('; ')}`);
    const dock = await m.evaluate(() => {
      const T = testburg, bad = [], t = document.getElementById('crossT'), V = T.cam.position.constructor;
      T.travel('cards');
      // shots leave from your flippers, not from the bottom of the sea under the dock
      for (const x of [22, 24, 28.2]) for (const az of [0.5, 1.2, 1.57, 2, -1.57]) {
        Object.assign(T.me, { x, z: -20.3, y: undefined });
        T.orbit.az = az;
        T.step(1 / 60, 40);
        if (t.textContent === 'Blocked') bad.push(`blocked on the dock at ${x}, looking ${az}`);
      }
      // and your feet are on the boards
      const p = new V();
      for (const [n, x, z, y] of [['the dock', 24, -20.3, 0.16], ['the porch', 3, -23.5, 0.22], ['the room', 306, -23.5, 0], ['the pit', 308.6, -23.5, -0.3]]) {
        Object.assign(T.me, { x, z, y: undefined });
        T.step(1 / 60, 30);
        for (const f of T.me.gait.feet) if (Math.abs(p.setFromMatrixPosition(f.o.matrixWorld).y - y) > 0.12) bad.push(`feet ${(p.y - y).toFixed(2)} m off ${n}`);
      }
      // in the room you walk, you do not glide
      const key = (k, d) => dispatchEvent(new KeyboardEvent(d ? 'keydown' : 'keyup', { key: k }));
      Object.assign(T.me, { x: 303, z: -17, y: undefined });
      T.orbit.az = -Math.PI / 2;
      key('w', 1);
      let up = 0;
      for (let i = 0; i < 120; i++) T.tick(1 / 60), (up += T.me.gait.feet.some(f => f.y > 0.02));
      key('w', 0);
      if (up < 50) bad.push(`feet lifted in ${up} of 120 pictures`);
      // the map in the middle of the cut
      T.travel('cards');
      Object.assign(T.me, { x: 2.3, z: -23.5, y: undefined });
      T.tick(1 / 60);
      document.getElementById('bDo').click();
      for (let i = 0; i < 8; i++) T.tick(1 / 60);
      T.travel('hill');
      for (let i = 0; i < 60; i++) T.tick(1 / 60);
      if (T.within(T.me.x)) bad.push('the door still pulls you in after the map');
      return bad;
    });
    say(!dock.length, 'shots from the dock, feet on the boards, steps in the room', dock.slice(0, 6).join(', '));
    const hands = await m.evaluate(() => {
      const T = testburg, D = T.deal, bad = [];
      T.travel('cards');
      Object.assign(T.me, { x: 308.4, z: -23.5, yaw: 1.57, y: undefined });
      T.step(1 / 60, 3);
      const b = document.getElementById('bDo');
      if (b.textContent !== 'Sit down and play') return ['cannot sit down: ' + b.textContent];
      b.click();
      for (let i = 0; i < 20; i++) T.tick(1 / 60);
      const all = () => { const C = D.game.C; return [...C.d, ...C.p, ...C.h.flat()]; };
      let mine = 0, won = 0;
      for (let h = 0; h < 6; h++) {
        for (let i = 0; i < 40000 && !D.game.over; i++) {
          T.tick(1 / 60);
          if (D.game.C.t === 0 && !D.game.over && i % 30 === 0) {
            // through the buttons, as a player would
            const can = document.querySelector('#dealH .can'), suit = document.querySelector('#dealS:not([hidden]) button'), draw = document.getElementById('dealD');
            (suit || can || (draw.hidden ? null : draw))?.click();
            mine++;
          }
          if (i % 200 === 0 && new Set(all()).size !== 56) { bad.push('a card is lost or there twice'); break; }
        }
        if (!D.game.over) { bad.push('a hand that never ends'); break; }
        won++;
        const again = document.getElementById('dealA');
        if (!again.checkVisibility()) { bad.push('no Deal again'); break; }
        again.click();
      }
      if (won < 6 || mine < 12) bad.push(`${won} hands, ${mine} turns`);
      // everything can be pressed on a phone
      const box = document.getElementById('dealX').getBoundingClientRect();
      if (box.height < 44 || box.bottom > innerHeight || box.right > innerWidth) bad.push('Stand up is out of reach');
      document.getElementById('dealX').click();
      for (let i = 0; i < 20; i++) T.tick(1 / 60);
      if (T.me.sit || D.game.on || document.getElementById('deal').checkVisibility()) bad.push('cannot stand up');
      const [x, z] = [T.me.x, T.me.z];
      T.orbit.az = Math.PI / 2;
      dispatchEvent(new KeyboardEvent('keydown', { key: 'w' }));
      for (let i = 0; i < 60; i++) T.tick(1 / 60);
      dispatchEvent(new KeyboardEvent('keyup', { key: 'w' }));
      if (Math.hypot(T.me.x - x, T.me.z - z) < 1) bad.push('stuck after standing up');
      return bad;
    });
    say(!hands.length && !m.errors.length, 'six hands of Crazy Eights, played with the buttons, and up again', [...hands, ...m.errors].join(', '));
    const light = await m.evaluate(() => {
      const T = testburg, out = [];
      for (const h of ['day', 'dusk', 'alpen', 'night']) {
        T.hour(h);
        Object.assign(T.me, { x: 303.3, z: -23.5, yaw: 1.57, y: undefined });
        T.orbit.az = -1.57;
        for (let i = 0, d = 0, t = 0; i < 4; i++) {
          T.orbit.az += Math.PI / 2;
          T.step(1 / 60, 30);
          d = Math.max(d, T.info().calls);
          t = Math.max(t, T.info().triangles);
          if (i === 3) out.push([h, d, t]);
        }
      }
      return out;
    });
    say(light.every(c => c[1] <= 100 && c[2] <= 350000), 'the room costs less than half of what the town may', light.map(c => `${c[0]} ${c[1]} / ${Math.round(c[2] / 1000)}k`).join(', '));
    for (const [n, x, z, yaw] of [['house-street', -1.9, -23.1, 1.62], ['house-room', 303.3, -23.5, 1.57], ['house-sea', 27, -20.3, -1.57]]) {
      fs.writeFileSync(path.join(out, n + '.jpg'), Buffer.from((await m.evaluate(([x, z, yaw]) => {
        const T = testburg;
        T.hour('day');
        Object.assign(T.me, { x, z, yaw, y: undefined });
        T.orbit.az = yaw + Math.PI;
        return T.step(1 / 60, 50);
      }, [x, z, yaw])).split(',')[1], 'base64'));
    }
    await m.close();
    // switched off, the land and the cabin are as they were
    const o = await browser.newPage();
    const errs = [];
    o.on('pageerror', e => errs.push(e.message));
    await o.addInitScript(() => (localStorage.setItem('testburg-on', '{"cardhouse":false}'), (window.testbench = true), (window.requestAnimationFrame = () => 0)));
    await o.goto(url);
    await o.waitForFunction(() => document.getElementById('load').hidden, null, { timeout: 120000, polling: 200 });
    const was = await o.evaluate(() => {
      const T = testburg, bad = [];
      T.travel('cards');
      T.step(1 / 60, 10);
      if (T.HOUSE || !/Card cabin/.test(T.PLACES.find(p => p.id === 'cards').name)) bad.push('the switch does nothing');
      Object.assign(T.me, { x: 2.6, z: -22.1, y: undefined });
      T.tick(1 / 60);
      if (document.getElementById('bDo').textContent !== 'Knock') bad.push('nobody to knock for');
      Object.assign(T.me, { x: 12, z: -20, y: undefined });
      T.tick(1 / 60);
      if (!(T.me.x > 11 && T.me.y > 0.1)) bad.push('no dock');
      return bad;
    });
    say(!was.length && !errs.length, 'switched off, the card cabin and its dock are back', [...was, ...errs].join(', '));
    await o.close();
  });
  // what his recording of version 28 showed: the camera on the lift, trees over you, the magnifying glass of an iPhone, words over you in a race
  await part('view', async () => {
    const m = await open(browser, url, { width: 300, height: 566, touch: true, play: true });
    const v = await m.evaluate(() => {
      const T = testburg, out = {}, at = () => { const c = T.cam.position, g = T.me.k.p.g.position; return [c.x - g.x, c.y - g.y, c.z - g.z]; };
      T.reset();
      T.travel('hill');
      T.DO.lift();
      let was = null, seat = 0, most = 0, near = 99, lost = 0;
      for (let i = 0; i < 2400 && (T.me.ride || i < 5); i++) {
        T.step(1 / 60, 1, true);
        const o = at();
        if (T.time() < T.me.ride?.at + 1.6) { was = null; continue; } // it is still swinging round
        if (!T.me.ride) break;
        seat++;
        near = Math.min(near, Math.hypot(...o));
        if (was) most = Math.max(most, Math.hypot(...o.map((q, k) => q - was[k])));
        const p = T.me.k.p.g.position.clone();
        p.y += 0.6;
        p.project(T.cam);
        if (Math.abs(p.x) > 0.95 || Math.abs(p.y) > 0.95) lost++;
        was = o;
      }
      out.lift = { seat, most, near, lost };
      // off at the top: the view swings round, no more than some degrees a picture
      let q0 = T.cam.quaternion.clone(), turn = 0;
      for (let i = 0; i < 120; i++) { T.step(1 / 60, 1, true); turn = Math.max(turn, 2 * Math.acos(Math.min(1, Math.abs(T.cam.quaternion.dot(q0)))) * 57.3); q0 = T.cam.quaternion.clone(); }
      out.turn = turn;
      // right in front of a tree you are still there to see
      const wood = T.scene.children.filter(o => o.isInstancedMesh && o.material.defines?.TREE !== undefined).map(o => [o.instanceMatrix.array[12], o.instanceMatrix.array[14]]).find(([a, b]) => a < -20 && b > -15 && b < 20);
      const seen = () => {
        T.travel('village');
        T.step(1 / 60, 20);
        const put = () => Object.assign(T.me, { x: wood[0], z: wood[1] + 1.2, yaw: Math.PI, y: undefined });
        put();
        T.orbit.az = 0;
        T.step(1 / 60, 40);
        put();
        T.step(1 / 60, 8);
        const c = document.createElement('canvas'), g = T.R.domElement;
        c.width = 75;
        c.height = 141;
        const q = c.getContext('2d');
        q.drawImage(g, 0, 0, 75, 141);
        const d = q.getImageData(0, 0, 75, 90).data;
        let n = 0;
        for (let i = 0; i < d.length; i += 4) if (d[i] > d[i + 2] * 1.25 && d[i] > 50) n++;
        return n;
      };
      out.tree = seen();
      // a second touch that stays down brings up a magnifying glass, unless the touch is refused
      const refused = id => { const e = new Event('touchstart', { bubbles: true, cancelable: true }); document.getElementById(id).dispatchEvent(e); return e.defaultPrevented; };
      out.touch = ['view', 'stick', 'bThrow', 'bFast', 'bSlide'].filter(id => !refused(id));
      out.click = ['bMap', 'bFight', 'bAim'].filter(refused); // these wait for a click, and would never get one
      // the race: in the air you are never above the picture nor under the words
      T.travel('deep');
      T.step(1 / 60, 10);
      T.DO.dive();
      const S = T.deep.S;
      let top = 0, over = 0, air = 0;
      for (let i = 0; i < 4000 && (S.on || i < 60); i++) {
        T.step(1 / 60, 1, true);
        if (S.ph !== 'ride') continue;
        if (S.r.a < 0.1 && i % 40 === 0) T.deep.jump();
        const p = T.me.k.p.g.position.clone();
        p.y += 0.9;
        p.project(T.cam);
        if (S.r.a > 0.5) air++;
        top = Math.max(top, p.y);
        const w = document.getElementById('dSay').getBoundingClientRect(), y = ((1 - p.y) / 2) * innerHeight;
        if (w.height && y > w.top && y < w.bottom) over++;
      }
      T.deep.stop();
      return { ...out, top, over, air };
    });
    say(v.lift.seat > 300 && v.lift.most < 0.3 && v.lift.near > 3 && !v.lift.lost && !m.errors.length, 'on the lift the camera keeps its distance, past every post', `${v.lift.seat} pictures, moved ${v.lift.most.toFixed(2)} m at most in one, never nearer than ${v.lift.near.toFixed(1)} m ${m.errors.join(', ')}`);
    say(v.turn < 8, 'getting off, the view swings round and does not jump', `${v.turn.toFixed(1)} degrees in a picture`);
    say(v.tree > 60, 'a tree over you lets you show through', `${v.tree} dots of you`);
    say(!v.touch.length && !v.click.length, 'no magnifying glass over the pad, and every button still works', [...v.touch, ...v.click].join(', '));
    say(v.air > 60 && v.top < 0.8 && !v.over, 'in the air of a race you are in the picture, and no words lie over you', `${v.air} pictures in the air, ${v.top.toFixed(2)} up, ${v.over} under words`);
    await m.close();
  });
  await part('unseen', async () => {
    const m = await open(browser, url, { width: 240, height: 453, touch: true, play: true });
    const u = await m.evaluate(() => {
      const T = testburg, c = T.R.domElement, out = { blank: [], odd: [], moving: [], left: 0, more: 0, less: 0, views: T.PLACES.length * 6 };
      // another size must wait for the next picture: until then the last one stays, or the page behind shows blue
      T.reset();
      T.step(1 / 60, 30);
      const w = c.width;
      T.sharper(0.7);
      if (c.width !== w) out.blank.push('the picture is wiped as soon as the sharpness changes');
      T.step(1 / 60, 1);
      if (c.width === w) out.blank.push('the sharpness does not change at all');
      T.sharper(1);
      T.step(1 / 60, 1);
      // from a camera that stands still, the very same picture with and without leaving out what is not in it
      const look = () => {
        T.step(0, 1);
        const k = document.createElement('canvas');
        k.width = 240;
        k.height = 453;
        const q = k.getContext('2d');
        q.drawImage(c, 0, 0);
        return [q.getImageData(0, 0, 240, 453).data, T.info().triangles];
      };
      for (const at of T.PLACES) {
        T.travel(at.id);
        T.step(1 / 60, 40);
        const { x, z } = T.me, y = T.hAt(x, z) + 1.6;
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3;
          T.eyeAt = [[x, y, z], [x + Math.sin(a) * 9, y - 1, z + Math.cos(a) * 9]];
          T.set('unseen', false);
          T.R.shadowMap.needsUpdate = true;
          look();
          const [p0, n0] = look();
          T.set('unseen', true);
          look();
          const [p1, n1] = look();
          const left = T.cull.count.out;
          // and without again: what changes between those two is something else that is still moving
          T.set('unseen', false);
          look();
          const [p2] = look();
          T.set('unseen', true);
          const far = (a, b, i) => Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 45;
          let n = 0, still = 0;
          for (let i = 0; i < p0.length; i += 4) far(p0, p1, i) && far(p2, p1, i) && n++, far(p0, p2, i) && still++;
          if (n > 60) out.odd.push(`${at.id} ${k}: ${n} dots`);
          if (still > 60) out.moving.push(`${at.id} ${k}: ${still}`);
          out.left += left;
          out.more += n0;
          out.less += n1;
        }
        T.eyeAt = null;
      }
      document.body.classList.remove('bare');
      return out;
    });
    say(!u.blank.length && !m.errors.length, 'the picture is never wiped between two frames (the blue flash)', [...u.blank, ...m.errors].join(', '));
    say(!u.odd.length && u.left > 100 && u.less < u.more, 'leaving out what is behind you changes nothing you can see', `${u.left} penguins left out in ${u.views} views, ${Math.round(u.more / u.views / 1000)}k to ${Math.round(u.less / u.views / 1000)}k triangles ${u.odd.join(', ')}${u.moving.length ? '. Moved by itself: ' + u.moving.join(', ') : ''}`);
    await m.close();
  });
  await part('breakable', async () => {
    // ---- buildings that break: the cabin at the range and walls of blocks
    const m = await open(browser, url, { width: 390, height: 844, sharp: 0.2 });
    const r = await m.evaluate(async () => {
      const T = testburg,
        C = T.works.cabin,
        V = T.T.Vector3,
        $ = i => document.getElementById(i),
        bad = [],
        note = {},
        run = n => { for (let i = 0; i < n; i++) T.tick(1 / 60); },
        put = (x, z, yaw) => Object.assign(T.me, { x, z, x0: x, z0: z, px: undefined, y: undefined, yaw, sl: 0 }),
        walk = (x, z, yaw, secs) => { put(x, z, yaw); for (let i = 0; i < secs * 60; i++) (T.orbit.az = yaw + Math.PI), (T.walk.y = 1), (T.walk.x = 0), T.tick(1 / 60); T.walk.y = 0; return T.me.z; };
      T.reset();
      T.go(true);
      // it stands by itself, whatever it is made of, and nothing of it is left behind when it is built again
      for (let i = 0; i < 4; i++) {
        const mat = C.recipe.mat;
        if (C.loosened().length) bad.push(`the ${mat} cabin does not stand`);
        T.quietBoom(2.8, 3.8, 22.6);
        run(200);
        if (C.lost < 12) bad.push(`a rocket hardly marks ${mat}`);
        if (C.parts.length < C.whole * 0.6) bad.push(`one rocket brings down ${mat}`);
        if (C.loosened().length) bad.push(`${mat} hangs in the air`);
        T.reset();
        run(2);
        if (C.parts.length !== C.whole || C.lost || T.brk.loose.length) bad.push(`${mat} is not as good as new`);
        put(-1.5, 9, 0);
        $('yMat').click();
      }
      // in at the door, not through the wall, in at a hole and out again, 25 times
      if (walk(-0.75, 20.5, 0, 2) < 23.5) bad.push('no way in at the door');
      for (const x of [-2.2, 1.8, 3.2]) if (walk(x, 20.5, 0, 2) > 22.5) bad.push('through the wall at ' + x);
      if (walk(-1.5, 8.6, 0.1, 9) < 21) bad.push('you cannot walk up to it');
      T.quietBoom(2.8, 3.8, 22.5);
      run(500);
      let stuck = 0;
      for (let i = 0; i < 25; i++) {
        const x = 2.2 + (i % 5) * 0.12;
        if (walk(x, 20, 0, 2.6) < 23.6 || walk(T.me.x, T.me.z, Math.PI, 2.6) > 22.2) stuck++;
      }
      if (stuck) bad.push(`stuck in the rubble ${stuck} of 25 times`);
      // never more pieces than planned, and it all comes to rest
      let live = 0;
      for (const [x, y, z] of [[3.4, 3.2, 22.7], [-2.6, 3.2, 23.3], [3.7, 3.4, 26.6], [0.5, 3.4, 22.6]]) { T.quietBoom(x, y, z); for (let i = 0; i < 60; i++) T.tick(1 / 60), (live = Math.max(live, T.brk.loose.filter(q => q.id && !q.rest).length)); }
      note.live = live;
      if (live > 40) bad.push(live + ' pieces moved by the physics at once');
      run(700);
      if (T.brk.loose.some(q => !q.rest)) bad.push('pieces that never lie still');
      if (T.brk.loose.length > 170) bad.push(T.brk.loose.length + ' pieces lying about');
      if (T.brk.loose.some(q => q.p.y < T.hAt(q.p.x, q.p.z) - 0.3)) bad.push('pieces under the ground');
      note.stands = Math.round((100 * (C.whole - C.lost)) / C.whole);
      if (note.stands > 75) bad.push('four rockets do too little');
      // out of sight for a while: built up again
      put(-20, -12, 0);
      run(60 * 22);
      if (C.broken) bad.push('it does not mend itself');
      // how long it takes: the real buttons, held for a full shot, five logs out of the same wall
      const mid = q => q.a.clone().add(q.b).multiplyScalar(0.5),
        pool = () => C.parts.filter(q => q.role === 'wall' && q.wall === 'front' && mid(q).x < -1.9 && mid(q).x > -3 && !q.cut[0] && !q.cut[1] && q.row > 1 && q.row < 7).sort((a, b) => a.row - b.row);
      while (C.recipe.mat !== 'wood') $('yMat').click();
      for (const [g, d, rest, lo, hi] of [['rifle', 6, 0.48, 8, 14], ['shotgun', 3, 0.42, 7, 13], ['harpoon', 6, 0.66, 4, 10], ['flame', 3, 0, 5, 12]]) {
        T.works.rebuild();
        $('guns').querySelector(`[value=${g}]`).click();
        const aim = () => { const q = pool()[0]; if (!q) return null; const c = mid(q); return new V(0.5 + c.x, 2.2 + c.y, 22.66); },
          stand = () => (put(-1.9, 22.6 - d, 0), (T.orbit.az = Math.PI));
        stand();
        run(20);
        let t = 0;
        const go = s => { for (let i = 0; i < Math.round(s * 60) && pool().length; i++) T.tick(1 / 60), (t += 1 / 60); };
        if (!rest) { T.wind(aim()); while (pool().length && t < 40) (T.snow.at = aim()), stand(), go(0.1); T.unwind(true); }
        else while (pool().length && t < 40) stand(), T.wind(aim()), go(0.66), T.unwind(true), go(rest);
        note[g] = t.toFixed(1);
        if (t < lo || t > hi) bad.push(`${g} takes ${t.toFixed(1)} s for five logs, meant to be ${lo} to ${hi}`);
        run(30);
      }
      // the three of 30 were made without knowing of this building: they break it as well, each from where it works
      for (const [g, d] of [['ballista', 6], ['boomerang', 4], ['roller', 4]]) {
        T.works.rebuild();
        $('guns').querySelector(`[value=${g}]`).click();
        const sum = () => C.parts.reduce((n, q) => n + q.hp, 0),
          full = sum();
        put(-1.9, 22.6 - d, 0);
        T.orbit.az = Math.PI;
        run(20);
        T.fireAt(new V(-1.9, 1.6 + T.hAt(-1.9, 22.6), 22.66), 0.5);
        run(240);
        note[g] = Math.round(full - sum());
        if (!(note[g] > 20)) bad.push(`${g} does nothing to the cabin`);
      }
      // a wall of blocks: four seconds to build, weak at first, a slot to shoot through, three at most
      T.reset();
      T.travel('lab');
      put(-27, 8.6, Math.PI);
      if (T.works.wall(T.me)) bad.push('no block wall: ' + T.works.wall(T.me));
      const w = T.works.walls[0];
      let t = 0;
      while (w.grow && t < 9) T.tick(1 / 60), (t += 1 / 60);
      note.wall = t.toFixed(1);
      if (Math.abs(t - 4) > 0.3) bad.push(`the block wall takes ${t.toFixed(1)} s`);
      if (w.loosened().length) bad.push('the block wall does not stand');
      if (w.parts[0].max > 65) bad.push('fresh snow is as strong as old');
      run(300);
      if (w.parts[0].max < 149) bad.push('the snow never sets');
      const o = new V(0, 1.45, -3).applyMatrix4(w.M), e = new V(0, 0, 1).transformDirection(w.M), h = T.brk.cast(o, e, 6), h2 = T.brk.cast(o.clone().setY(o.y - 0.8), e, 6);
      if (h?.part || !h2?.part) bad.push('no slot, or nothing but a slot');
      // off: gone, and you can walk where it stood
      T.set('breakable', false);
      run(3);
      if (T.brk.cast(new V(-1.9, 3, 15), new V(0, 0, 1), 20) || walk(-2.2, 20.5, 0, 2) < 23.5) bad.push('switched off it is still in the way');
      T.set('breakable', true);
      run(3);
      if (T.faults.length) bad.push(T.faults.join());
      return { bad, note };
    });
    say(!r.bad.length && !m.errors.length, 'buildings break, and can be walked through', [...r.bad, ...m.errors].join(', ') || JSON.stringify(r.note));
    await m.close();
    for (const [width, height] of [[320, 568], [390, 844], [844, 390], [1280, 800]]) {
      const q = await open(browser, url, { width, height, sharp: 0.2, touch: width < 1000, play: true }),
        bad = await q.evaluate(() => {
          const T = testburg, bad = [];
          T.tools?.(false);
          T.travel('range');
          T.step(1 / 60, 3);
          if (!document.getElementById('yard').hidden) bad.push('in the way at the firing line');
          Object.assign(T.me, { x: 0, z: 18, x0: 0, z0: 18, px: undefined, y: undefined });
          T.works.cabin.note('rifle');
          T.works.cabin.count(12);
          T.step(1 / 60, 10);
          const B = [...document.querySelectorAll('#yard button, #yOut')].map(e => [e, e.getBoundingClientRect()]),
            rest = [...document.querySelectorAll('#bot button, #stick')].filter(e => !e.closest('#yard') && e.checkVisibility({ visibilityProperty: true })).map(e => [e, e.getBoundingClientRect()]);
          if (document.getElementById('yard').hidden) bad.push('no buttons at the range');
          for (const [e, r] of B) {
            if (r.left < 0 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) bad.push((e.id) + ' is off the screen');
            if (e.tagName === 'BUTTON' && r.height < 43) bad.push(e.id + ' is small');
            for (const [f, s] of rest) if (!f.closest('#guns') && Math.min(r.right, s.right) - Math.max(r.left, s.left) > 1 && Math.min(r.bottom, s.bottom) - Math.max(r.top, s.top) > 1) bad.push(`${e.id} lies on ${f.id || f.value}`);
          }
          return bad;
        });
      await q.screenshot({ path: path.join(out, `yard-${width}.png`), timeout: 180000 }).catch(() => {});
      say(!bad.length, `the cabin's buttons fit ${width} x ${height}`, bad.join(', '));
      await q.close();
    }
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
      for (const s of T.solids) s.off || s.light || s.out(o, 0.2); // light things get kicked, and may touch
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
    // a page of its own: this is about the first shot after loading, and other checks have been firing on the first page
    const own = await open(browser, url),
      b = await own.evaluate(BLAST);
    await own.close();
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
      press('#ba button[value=after]', () => lit('#ba button[value=after]') && T.mode() === 'shoulder'); // back where you were (TB-70)
      for (const v of ['First', 'Follow', 'Town']) press('#bView', () => $('#bView').textContent.includes(v)); // Weapons testing steps aside over the shoulder
      press('#bRange', () => !$('#range').hidden);
      for (let i = 0; i < T.range.WEAPONS.length; i++) press(`#rPick button[value="${i}"]`, () => T.range.S.i === i);
      for (const b of ['#rUse', '#rSlow', '#rSlow', '#rWalk', '#rWalk', '#rCam', '#rTag', '#rTag']) press(b);
      press('#rPick button[value="8"]');
      for (const v of ['good', 'work', 'drop', 'drop']) { const s = `#rSay button[value=${v}]`, w = lit(s); press(s, () => lit(s) !== w); }
      press('#rTake', () => $('#range').hidden && $('#out').hidden && lit('#guns button[value=ballista]') && T.mode() === 'shoulder'); // an experimental one goes into the fight
      for (const v of ['First', 'Follow', 'Town']) press('#bView', () => $('#bView').textContent.includes(v));
      press('#bRange', () => !$('#range').hidden);
      press('#rPick button[value="0"]');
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
        for (let y = Math.max(0, r.top | 0); y < Math.min(innerHeight, r.bottom); y++) for (let x = Math.max(0, a | 0); x < Math.min(innerWidth, b); x++) if (!['stick', 'bAim', 'bThrow', 'bFast', 'bSlide'].includes(e.id) || Math.hypot(x - r.left - r.width / 2, y - r.top - r.height / 2) < r.width / 2) g[y * innerWidth + x] = 1; // the pad is round
      }
      return (100 * g.reduce((a, b) => a + b, 0)) / g.length;
    });
    const cover = await covers();
    await m.click('#bView');
    const over = await covers();
    await m.evaluate(() => document.querySelector('#guns [value=snowball]').click());
    const snow = await covers();
    await m.evaluate(() => (document.querySelector('#guns [value=rifle]').click(), document.getElementById('guns').scrollTo(0, 0)));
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
    if (Math.max(cover, over, snow) > limit.controlsPercent) v.push('too much covered');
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
    say(!v.length && !m.errors.length, `phone ${width} x ${height}`, [`controls cover ${cover.toFixed(0)}%, over the shoulder ${over.toFixed(0)}%, with snowballs ${snow.toFixed(0)}%`, ...v, ...m.errors].join(', '));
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
