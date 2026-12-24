// The three views in Snowbrawl, with real touches: the button, turning with the right thumb, walking the way you look, aiming.
// Run: BUILD=/dir/with/node_modules node tools/tests/views.mjs
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
const p = createRequire((process.env.BUILD || process.cwd()) + '/x.js')('puppeteer-core');
const root = new URL('../../', import.meta.url).pathname,
  TYPE = { html: 'text/html', js: 'text/javascript', webp: 'image/webp' },
  srv = http
    .createServer((q, r) => {
      try {
        const u = q.url.split('?')[0],
          b = fs.readFileSync(root + u);
        r.setHeader('content-type', TYPE[u.split('.').pop()] || 'application/octet-stream');
        r.end(b);
      } catch {
        r.statusCode = 404;
        r.end();
      }
    })
    .listen(0);
let bad = 0,
  n = 0;
const ok = (m, c, x = '') => {
  n++;
  if (!c) bad++;
  console.log(c ? 'ok  ' : 'FAIL', m, x);
};
const b = await p.launch({
    executablePath: process.env.CHROME || '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  }),
  g = await b.newPage(),
  errs = [];
g.on('pageerror', e => errs.push(e.message));
await g.setViewport({ width: 390, height: 780, deviceScaleFactor: 0.4, isMobile: true, hasTouch: true });
await g.evaluateOnNewDocument(() => (window.__hand = 1));
await g.goto(`http://localhost:${srv.address().port}/brawl.html`);
await g.waitForFunction('window.brawl&&!document.getElementById("load")', { timeout: 120000 });
const run = s =>
    g.evaluate(async s => {
      window.T1 ??= 50;
      for (let i = 0; i < s * 20; i++) brawl.tickBy(0.05, (T1 += 0.05));
    }, s),
  see = f => g.evaluate(f),
  tap = id => g.evaluate(id => document.getElementById(id).click(), id);
for (const mode of ['games', 'dm']) {
  await g.evaluate(m => {
    document.querySelector(`[data-v=${m}]`).click();
    brawl.look.mine = 0;
    brawl.opt.land = 'valley'; // straight to a map, without the vote
    brawl.play();
    brawl.s.wait = 0.01;
  }, mode);
  await run(0.3);
  const alone = () =>
    see(() => {
      const s = brawl.s;
      s.P.forEach((p, i) => i !== brawl.me && Object.assign(p, { x: 40, z: i, chill: 0 }));
      Object.assign(s.P[brawl.me], { x: 0, z: s.mode === 'games' ? 14 : 4, vx: 0, vz: 0, chill: 0, hp: 140 });
      s.over = 0;
    });
  await alone();
  await tap('bView');
  await run(0.1);
  ok(`${mode}: the button goes from far to close`, (await see(() => brawl.look.n)) === 1);
  const y0 = await see(() => brawl.look.yaw);
  await g.touchscreen.touchStart(300, 300);
  await g.touchscreen.touchMove(340, 300);
  await run(0.1);
  await g.touchscreen.touchMove(360, 300);
  await g.touchscreen.touchEnd();
  const y1 = await see(() => brawl.look.yaw);
  ok('a drag to the right turns right', y1 < y0 - 0.2, (y1 - y0).toFixed(2));
  ok('and does not throw anything', (await see(() => brawl.s.P[brawl.me].chg)) === 0);
  await alone();
  await g.touchscreen.touchStart(80, 640);
  await g.touchscreen.touchMove(80, 590);
  const a = await see(() => [brawl.s.P[brawl.me].x, brawl.s.P[brawl.me].z]);
  await run(0.5);
  const c = await see(() => [brawl.s.P[brawl.me].x, brawl.s.P[brawl.me].z]);
  await g.touchscreen.touchEnd();
  const d = [c[0] - a[0], c[1] - a[1]],
    l = Math.hypot(...d),
    dot = (d[0] * Math.sin(y1) + d[1] * Math.cos(y1)) / l;
  ok('stick up walks the way you look', l > 0.8 && dot > 0.95, `${l.toFixed(1)} m, ${dot.toFixed(2)}`);
  await tap('bView');
  await alone();
  await run(0.2);
  ok('then your own eyes', (await see(() => brawl.look.n)) === 2 && (await see(() => !brawl.V()[brawl.me].k.p.g.visible)));
  // somebody dead ahead gets hit
  await see(() => {
    const s = brawl.s,
      p = s.P[brawl.me],
      q = s.P[3],
      y = brawl.look.yaw;
    window.Q3 = q;
    s.C.length = s.T.length = 0; // nothing in the way: trees and wrecks land somewhere new every match
    q.x = p.x + Math.sin(y) * 4;
    q.z = p.z + Math.cos(y) * 4;
    q.bot = false;
    q.safe = p.safe = 0;
    q.vx = q.vz = q.chill = 0;
    p.ammo = 3;
  });
  const f = await see(() => {
    const r = document.getElementById('fire').getBoundingClientRect();
    return [r.x + r.width / 2, r.y + r.height / 2];
  });
  await g.touchscreen.touchStart(...f);
  await run(0.6);
  await g.touchscreen.touchEnd();
  await run(0.8);
  ok('a throw goes where the mark is', await see(() => Q3.chill > 0 || Q3.hits > 0 || Q3.frozen), String(await see(() => Q3.chill)));
  await see(() => (brawl.look.lock = 0));
  await tap('bView');
  ok('the host can hold everybody to one view', (await see(() => brawl.look.n)) === 0);
  await see(() => (brawl.look.lock = null));
}
ok('no script errors', !errs.length, errs.slice(0, 2).join(' | '));
console.log(`${n - bad} passed, ${bad} failed`);
await b.close();
srv.close();
process.exit(bad ? 1 : 0);
