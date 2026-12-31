// Opens the built page in Chrome, presses things as a person would, and measures the picture. Pictures land in out/, to be looked at.
// It borrows Testburg's browser: run npm ci in the folder above first.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { launch } from '../test/browser.mjs';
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
  await p.evaluate(() => document.getElementById('bLook').click());
  // a real tap lands where it was aimed, through the long lens, and scoops
  const at = await p.evaluate(() => { const s = snowlab, v = s.hero.p.g.position.clone().set(-0.6, s.snow.sample(-0.6, 1.4), 1.4).project(s.cam); return [((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight]; });
  await p.click('[data-mode=scoop]');
  await p.mouse.click(...at);
  const got = await p.evaluate(() => (go(60 * 6), snowlab.metrics()));
  assert(got.carry > 0.05, name + ': the tap scooped nothing');
  assert(await p.evaluate(() => snowlab.snow.sample(-0.6, 1.4) < snowlab.snow.sample(-0.6, 1.4, snowlab.snow.base) - 0.05), name + ': the hole is somewhere else');
  await p.click('#demo');
  const m = await p.evaluate(() => {
    go(60 * 70);
    const s = snowlab, q = s.surface, N = 64; // the picture goes through the very points the physics uses
    let gap = 0, top = 0;
    for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) (gap = Math.max(gap, Math.abs(q.h[2 * z * (2 * N - 1) + 2 * x] - s.snow.h[z * N + x]))), (top = Math.max(top, s.snow.h[z * N + x] - s.snow.base[z * N + x]));
    return { ...s.metrics(), gap, top };
  });
  assert(m.top > 0.3, name + ': no wall');
  assert(m.gap < 1e-6 && m.maxErr < 0.01 && m.revision === m.physicsRevision, name + ': picture and physics differ');
  assert(m.draws < 120 && m.tris < 400000, `${name}: ${m.draws} draws, ${m.tris} triangles`);
  await p.evaluate(() => (snowlab.order(-1.5, 2.4, 'walk'), go(240, 3)));
  await shot('day');
  if (name === 'phone' || name === 'computer') {
    for (const h of ['dusk', 'alpen', 'night']) await p.evaluate(h => (snowlab.hour(h), go(20, 3)), h), await shot(h);
    await p.evaluate(() => (snowlab.hour('day'), snowlab.weather('blizzard'), go(200, 6))), await shot('blizzard');
    await p.evaluate(() => (snowlab.weather('clear'), (snowlab.orbit.zoom = 2.1), go(20, 14))), await shot('close');
    await p.evaluate(() => ((snowlab.orbit.zoom = 1), (snowlab.look.after = false), snowlab.apply(), go(2, 12))), await shot('before');
  }
  assert.deepEqual(errors, [], name + ': errors');
  console.log(`ok ${name}: ${m.draws} draws, ${m.tris} triangles, wall ${m.top.toFixed(2)} m, snow redrawn in ${m.meshMs.toFixed(1)} ms`);
  await p.close();
}
await b.close();
