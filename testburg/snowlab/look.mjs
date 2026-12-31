// Opens the built page in Chrome, presses things as a person would, and measures the picture. Pictures land in out/, to be looked at.
// It borrows Testburg's browser: run npm ci in the folder above first.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { launch } from '../test/browser.mjs';
import { bodies } from './bodies.mjs';
const here = new URL('.', import.meta.url),
  page = new URL('dist/SnowLab.html', here).href,
  out = new URL('out/', here).pathname;
fs.mkdirSync(out, { recursive: true });
const b = await launch();
for (const [name, width, height] of [['phone', 390, 844], ['small', 320, 568], ['sideways', 844, 390], ['computer', 1100, 680]]) {
  const p = await b.newPage({ viewport: { width, height } }),
    errors = [];
  p.on('pageerror', e => errors.push(e.message));
  p.on('console', m => ['error', 'warning'].includes(m.type()) && !/GPU stall|swiftshader/i.test(m.text()) && errors.push(m.text().slice(0, 400)));
  await p.addInitScript(() => (window.requestAnimationFrame = () => 0));
  await p.goto(page);
  await p.waitForFunction(() => window.snowlab, null, { timeout: 120000, polling: 200 });
  await p.evaluate(() => {
    window.go = (n, shots = 1) => {
      const s = window.snowlab,
        g = s.R.getContext();
      for (let i = 0; i < n; i++) s.simulate(1 / 60), i % 9 || s.commit();
      s.commit();
      for (let i = 0; i < shots; i++) s.render(0.4);
      s.diagnostics();
      g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); // wait until it is drawn
    };
    go(30);
  });
  const shot = n => p.screenshot({ path: `${out}${name}-${n}.png`, timeout: 180000 });
  // every button is on the screen and wide enough for its words
  const bad = await p.evaluate(() => (document.getElementById('bLook').click(), [...document.querySelectorAll('#top button,#bot button')].filter(e => { const r = e.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth || r.bottom > innerHeight || e.scrollWidth > e.clientWidth + 1; }).map(e => e.textContent)));
  assert.deepEqual(bad, [], name + ': buttons that do not fit');
  assert.deepEqual(await p.evaluate(() => [document.getElementById('left').textContent, new Set([...document.querySelectorAll('[id]')].map(e => e.id)).size === document.querySelectorAll('[id]').length]), ['\u21b6', true], name + ': two things with one name');
  await p.evaluate(() => document.getElementById('bLook').click());
  // real fingers, through the long lens: where on the screen a point of the snow is
  const at = (x, z) => p.evaluate(([x, z]) => { const s = snowlab, v = s.hero.p.g.position.clone().set(x, s.snow.sample(x, z), z).project(s.cam); return [((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight]; }, [x, z]);
  const go = (n, shots = 1) => p.evaluate(([n, k]) => (go(n, k), { ...snowlab.metrics(), busy: snowlab.crew.busy, me: { ...snowlab.crew.me, path: null, orders: null } }), [n, shots]);
  const drag = async (a, b) => { await p.mouse.move(...a); await p.mouse.down(); for (let i = 1; i < 9; i++) await p.mouse.move(a[0] + ((b[0] - a[0]) * i) / 8, a[1] + ((b[1] - a[1]) * i) / 8); await p.mouse.up(); };
  const rise = (x, z) => p.evaluate(([x, z]) => snowlab.snow.sample(x, z) - snowlab.snow.sample(x, z, snowlab.snow.base), [x, z]);
  // a stretch of snow in plain sight, clear of the buttons: deep enough to dig, or flat enough to build on
  const spot = (long, deep) => p.evaluate(([long, deep]) => {
    const s = snowlab, v = s.hero.p.g.position.clone(), top = document.getElementById('bot').getBoundingClientRect().top - 12;
    let best = null;
    for (let z = -2.5; z < 4; z += 0.2) for (let x = -3; x < 3; x += 0.2) {
      let ok = true;
      for (let u = 0; u <= long && ok; u += 0.35) {
        const y = s.snow.sample(x + u, z);
        v.set(x + u, y, z).project(s.cam);
        const X = ((v.x + 1) / 2) * innerWidth, Y = ((1 - v.y) / 2) * innerHeight;
        if (X < 12 || X > innerWidth - 12 || Y < 62 || Y > top || (deep && y - s.snow.sample(x + u, z, s.snow.low) < 0.75)) ok = false;
        else { const h = s.pick(X, Y); ok = !!h && Math.hypot(h.x - x - u, h.z - z) < 0.06; }
      }
      const d = Math.hypot(x + long / 2 - s.crew.me.x, z - s.crew.me.z);
      if (ok && (!best || d < best.d)) best = { x, z, d };
    }
    return best;
  }, [long, deep]);
  // a finger points at the snow it covers
  const D = await spot(1.4, true);
  assert(D, name + ': no deep snow in sight to dig');
  // dig a trench with one stroke
  await p.click('[data-mode=scoop]');
  await drag(await at(D.x, D.z), await at(D.x + 1.4, D.z));
  const got = await go(60 * 9);
  assert(got.carry > 0.4, `${name}: the stroke dug only ${got.carry}`);
  assert((await rise(D.x + 0.7, D.z)) < -0.15, name + ': no trench');
  // stack it: every tap higher
  await p.click('[data-mode=pack]');
  const K = await spot(0.1, false),
    before = await at(K.x, K.z);
  for (let i = 0; i < 3; i++) await p.mouse.click(...before);
  await go(60 * 6);
  const stack = await p.evaluate(() => Math.max(...snowlab.snow.h.map((h, i) => h - snowlab.snow.base[i])));
  assert(stack > 1, `${name}: three loads stand only ${stack.toFixed(2)} m`);
  // SL-04 and SL-05: a push rolls the ball, the penguin does the pushing, and nobody ends up inside anything
  await p.click('#reset');
  await go(60);
  await p.click('[data-mode=push]');
  const ball0 = (await go(1)).ball.p;
  const sent = await at(ball0[0] - 1.6, ball0[2] + 0.5),
    to = await p.evaluate(([x, y]) => snowlab.pick(x, y), sent);
  await p.mouse.click(...sent);
  const roll = await p.evaluate(to => {
    let near = 9, at = null;
    const s = snowlab, a = s.metrics().ball.p;
    for (let i = 0; i < 60 * 9; i++) {
      s.simulate(1 / 60), i % 4 || s.commit();
      const b = s.metrics();
      if (!at && Math.hypot(b.ball.p[0] - a[0], b.ball.p[2] - a[2]) > 0.15) at = Math.hypot(b.ball.p[0] - s.crew.me.x, b.ball.p[2] - s.crew.me.z);
      for (const m of s.crew.men) near = Math.min(near, Math.hypot(b.ball.p[0] - m.x, b.ball.p[2] - m.z) - 0.65, Math.hypot(b.barrel.p[0] - m.x, b.barrel.p[2] - m.z) - 0.59);
    }
    const b = s.metrics().ball.p;
    return { far: Math.hypot(b[0] - a[0], b[2] - a[2]), miss: Math.hypot(b[0] - to.x, b[2] - to.z), at, near };
  }, to);
  assert(roll.miss < 0.6 && roll.far > 0.5 && roll.at < 1.35, `${name}: ball ${JSON.stringify(roll)}`);
  if (name === 'phone') {
    // SL2-01: the ball ends up where it was sent, and sets off that way
    const L = await p.evaluate(() => {
      const s = snowlab, L = [];
      for (let n = 0; n < 20; n++) {
        const a = s.metrics().ball.p, w = n * 2.4, r = 1.5 + (n % 8) * 0.5, c = v => Math.max(-6, Math.min(6, v)), x = c(a[0] + Math.cos(w) * r), z = c(a[2] + Math.sin(w) * r);
        s.order(x, z, 'push');
        let off = null, jump = 0, last = a;
        for (let i = 0; i < 60 * 16; i++) {
          s.simulate(1 / 60), i % 4 || s.commit();
          const b = s.metrics().ball.p;
          jump = Math.max(jump, Math.hypot(b[0] - last[0], b[2] - last[2])), (last = b);
          if (off === null && Math.hypot(b[0] - a[0], b[2] - a[2]) > 0.4) off = Math.abs(Math.atan2(Math.sin(Math.atan2(b[2] - a[2], b[0] - a[0]) - Math.atan2(z - a[2], x - a[0])), Math.cos(Math.atan2(b[2] - a[2], b[0] - a[0]) - Math.atan2(z - a[2], x - a[0])))) * 57.3;
        }
        L.push({ miss: +Math.hypot(last[0] - x, last[2] - z).toFixed(2), off: Math.round(off ?? 0), jump: +jump.toFixed(2) });
      }
      return L;
    });
    console.log('ball', JSON.stringify(L.map(q => [q.miss, q.off])));
    assert(L.filter(q => q.miss < 1).length >= 18, 'the ball misses: ' + JSON.stringify(L));
    assert(L.every(q => q.off < 25 && q.jump < 0.5), 'the ball sets off the wrong way: ' + JSON.stringify(L));
  }
  // walk straight at the barrel
  await p.evaluate(() => { const s = snowlab, b = s.metrics().barrel.p; s.order(b[0] + 0.6, b[2] + 0.2, 'walk'); });
  const near = await p.evaluate(() => { let n = 9; const s = snowlab; for (let i = 0; i < 480; i++) { s.simulate(1 / 60); const b = s.metrics().barrel.p; n = Math.min(n, Math.hypot(b[0] - s.crew.me.x, b[2] - s.crew.me.z) - 0.59); } return n; });
  assert(Math.min(near, roll.near) > -0.12, `${name}: a penguin is ${(-Math.min(near, roll.near) * 100).toFixed(0)} cm inside something`);
  // a tall wall in one stroke, and a giant tower in one tap
  await p.click('#reset');
  await go(60);
  await p.click('[data-mode=wall]');
  const V = await spot(1.8, false);
  assert(V, name + ': nowhere in sight to build');
  const w = [await at(V.x, V.z), await at(V.x + 1.8, V.z)];
  await drag(...w);
  assert((await go(1)).busy, name + ': the stroke started no wall');
  await go(60 * 34, 2);
  assert((await rise(V.x + 0.9, V.z)) > 2.2, `${name}: the wall is ${(await rise(V.x + 0.9, V.z)).toFixed(2)} m`);
  await p.click('#reset');
  await go(60, 3);
  await p.click('[data-mode=tower]');
  await p.click('[data-high=giant]');
  const Q = await spot(0.1, false);
  await p.mouse.click(...(await at(Q.x, Q.z)));
  await go(60 * 60, 2);
  assert((await rise(Q.x, Q.z)) > 3.6, `${name}: the tower is ${(await rise(Q.x, Q.z)).toFixed(2)} m`);
  await shot('tower');
  if (name === 'phone') {
    // SL2-02: chest and head can be seen past anything, from all round, near and far
    const hidden = await p.evaluate(() => {
      const s = snowlab, H = s.snow, out = [];
      s.setMode('walk');
      for (const spot of [[0.2, 1], [0.2, -2.2], [1.8, -0.6], [-1.4, -0.6]]) {
        const m = s.crew.me;
        Object.assign(m, { x: spot[0], z: spot[1], y: H.sample(...spot), path: null, act: null, orders: [] });
        for (let i = 0; i < 60; i++) s.simulate(1 / 60);
        for (const zoom of [0.5, 1, 1.9]) for (let k = 0; k < 24; k++) {
          s.orbit.zoom = zoom; s.orbit.az = (k / 24) * 6.283;
          for (let i = 0; i < 5; i++) s.camera(0.4);
          for (const up of [0.5, 1]) {
            const a = s.cam.position, b = [m.x, m.y + up, m.z];
            for (let u = 0; u < 1; u += 0.002) if (H.sample(b[0] + (a.x - b[0]) * u, b[2] + (a.z - b[2]) * u) > b[1] + (a.y - b[1]) * u && Math.abs(b[0] + (a.x - b[0]) * u) < 7.9 && Math.abs(b[2] + (a.z - b[2]) * u) < 7.9) { out.push([spot, zoom, k, up]); break; }
          }
        }
      }
      s.orbit.zoom = 1; s.orbit.az = 0.42;
      return out;
    });
    assert.equal(hidden.length, 0, 'hidden behind the tower: ' + JSON.stringify(hidden.slice(0, 8)) + hidden.length);
  }
  // SL2-03: with a tool in hand one finger never turns the camera, wherever it starts
  for (const t of ['scoop', 'pack', 'wall', 'tower', 'push']) {
    await p.click(`[data-mode=${t}]`);
    const az = () => p.evaluate(() => snowlab.orbit.az), was = await az();
    for (const y of [0.12, 0.3, 0.6]) await drag([width * 0.2, height * y], [width * 0.8, height * (y + 0.04)]);
    assert.equal(await az(), was, `${name}: ${t} turned the camera`);
  }
  // feet stay on the ground beside a wall, flippers out of it, and the wall grows instead of popping up
  if (name === 'phone') {
    const B = await p.evaluate(() => {
      const s = snowlab, r = { feet: 0, flippers: 0, frames: 0, pop: 0 }, top = () => s.surface.vis;
      s.reset(); s.crew.wall(-1.8, 0, 1.8, 0, 2.4);
      let last = top().slice();
      for (let i = 0; i < 60 * 30; i++) {
        s.simulate(1 / 60), i % 3 || s.commit(), s.surface.tick(1 / 60);
        if (i % 5 === 0) for (let k = 0; k < last.length; k += 3) r.pop = Math.max(r.pop, (top()[k] - last[k]) / 5);
        if (i % 5 === 0) last = top().slice();
        else if (i % 5 === 4) last = last;
      }
      for (const q of [[0, .6], [1.5, .6], [-1.5, .6], [0, 1.4], [1.2, .5], [-2.6, 0], [0, -.6], [1.4, -.6], [2.8, .2], [.4, .6]]) {
        s.order(...q, 'walk');
        for (let i = 0; i < 360; i++) {
          s.simulate(1 / 60), i % 6 || s.commit();
          const b = s.birds[0], v = s.hero.p.g.position.clone();
          r.frames++;
          if (b.m.y < s.snow.sample(b.m.x, b.m.z) + .05) r.feet = Math.max(r.feet, ...b.gait.feet.map(f => f.o.matrixWorld.elements[13] - b.m.y));
          r.flippers += b.k.p.fl.some(l => (l.updateWorldMatrix(true, false), l.localToWorld(v.set(0, -.45, 0)), s.snow.sample(v.x, v.z) > v.y + .05));
        }
      }
      return r;
    });
    console.log('bodies', JSON.stringify(B));
    assert(B.feet < 0.5, 'a foot is up on the wall: ' + B.feet);
    assert(B.flippers / B.frames < 0.03, 'flippers in the snow: ' + B.flippers);
    assert(B.pop < 0.13, 'the wall pops up: ' + B.pop);
    await p.click('#reset');
  }
  if (name === 'phone') {
    // SL3-02 to SL3-07
    const r = await p.evaluate(bodies);
    delete r.worst;
    console.log('frame by frame', JSON.stringify(r));
    assert(!Object.keys(r.hd || {}).some(k => /bump/.test(k)) && r.headFrames < r.frames / 400, 'a head in the wall: ' + r.headIn);
    assert(r.bothFeetUp < r.frames / 100 && r.footJump < 0.2, `feet: ${r.bothFeetUp} in the air, jump ${r.footJump}`);
    assert(r.flipUp < r.frames / 500 && r.ballJump < 0.2 && r.turn < 0.2 && !r.overlap, 'flippers, ball or turning');
    await p.click('#reset');
  }
  // knock down, with a finger
  await p.evaluate(() => { snowlab.reset(); snowlab.crew.wall(-1, 0.2, 1.4, 0.2, 2.4); });
  await go(60 * 24, 2);
  await p.click('[data-mode=wall]');
  await p.click('[data-high=smash]');
  await p.evaluate(() => (snowlab.shownOff(), snowlab.render(0.4), snowlab.render(0.4), snowlab.render(0.4)));
  await p.mouse.click(...(await at(0.2, 0.2)));
  await go(60 * 9, 2);
  assert((await rise(0.2, 0.2)) < 1.7, `${name}: still stands, ${(await rise(0.2, 0.2)).toFixed(2)} m`);
  await shot('smash');
  await p.click('[data-high=tall]');
  // the fort
  await p.click('#reset');
  await p.click('#demo');
  const m = await go(60 * 125, 8);
  assert(!m.busy, name + ': the fort is not finished');
  assert(m.maxErr < 0.03 && m.revision === m.physicsRevision, `${name}: picture and physics differ by ${m.maxErr}`);
  assert(m.draws < 130 && m.tris < 450000, `${name}: ${m.draws} draws, ${m.tris} triangles`);
  m.top = await p.evaluate(() => Math.max(...snowlab.snow.h));
  await shot('fort');
  if (name === 'phone' || name === 'computer') {
    for (const h of ['day', 'alpen', 'night']) await p.evaluate(h => (snowlab.hour(h), go(20, 3)), h), await shot(h);
    await p.evaluate(() => (snowlab.hour('dusk'), snowlab.weather('blizzard'), go(200, 6))), await shot('blizzard');
    await p.evaluate(() => (snowlab.weather('clear'), snowlab.order(-1, -1.8, 'walk'), (snowlab.orbit.zoom = 1.9), go(400, 14))), await shot('close');
    await p.evaluate(() => ((snowlab.orbit.zoom = 1), (snowlab.look.after = false), snowlab.apply(), go(2, 12))), await shot('before');
  }
  assert.deepEqual(errors, [], name + ': errors');
  console.log(`ok ${name}: ${m.draws} draws, ${m.tris} triangles, highest ${m.top.toFixed(2)} m, ball rolls ${roll.far.toFixed(1)} m, snow redrawn in ${m.meshMs.toFixed(1)} ms`);
  await p.close();
}
await b.close();
