// Tilt steering in Downhill Dash, on a pretend iPhone that asks for permission first.
// Run: BUILD=/dir/with/node_modules node tools/tests/tilt.mjs
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
const pp = createRequire((process.env.BUILD || process.cwd()) + '/x.js')('puppeteer-core'),
  root = new URL('../../', import.meta.url).pathname,
  TYPE = { html: 'text/html', js: 'text/javascript', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', json: 'application/json', woff2: 'font/woff2' },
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
    .listen(0),
  wait = ms => new Promise(r => setTimeout(r, ms));
let n = 0,
  bad = 0;
const errs = [],
  ok = (t, v, x = '') => {
    n++;
    if (!v) bad++;
    console.log(v ? 'ok  ' : 'FAIL', t, x);
  };
const b = await pp.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  protocolTimeout: 300000,
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
for (const [w, h, say] of [
  [390, 780, 'granted'],
  [844, 390, 'granted'],
  [390, 780, 'denied'],
]) {
  const T = `${w > h ? 'sideways' : 'upright'}, ${say}: `,
    g = await (await b.createBrowserContext()).newPage();
  g.on('pageerror', e => errs.push(e.message));
  await g.setViewport({ width: w, height: h, deviceScaleFactor: 0.4, isMobile: true, hasTouch: true, isLandscape: w > h });
  await g.evaluateOnNewDocument(say => {
    localStorage.setItem('lf-nick', 'Test');
    localStorage.setItem('lf-gfx', 'smooth');
    window.asked = 0;
    let yes = false;
    DeviceOrientationEvent.requestPermission = async () => (window.asked++, (yes = say === 'granted'), say);
    window.lean = 0; // degrees to the right
    setInterval(() => {
      if (!yes) return;
      const side = Math.abs(screen.orientation.angle) === 90;
      const e = new Event('deviceorientation');
      Object.assign(e, side ? { alpha: 0, beta: window.lean * (screen.orientation.angle === 90 ? 1 : -1), gamma: -50 } : { alpha: 0, beta: 45, gamma: (Math.asin(Math.min(1, Math.max(-1, Math.sin((window.lean * Math.PI) / 180) / Math.cos(Math.PI / 4)))) * 180) / Math.PI });
      dispatchEvent(e);
    }, 16);
  }, say);
  await g.goto(`http://localhost:${srv.address().port}/index.html`);
  await g.waitForFunction("document.body.classList.contains('on')", { timeout: 120000 });
  await wait(500);
  const tap = i => g.evaluate(i => document.getElementById(i).click(), i);
  await tap('bSolo');
  await g.waitForFunction("!document.getElementById('lobby').hidden");
  await g.evaluate(() => document.querySelectorAll('#games button')[2].click());
  await wait(400);
  await tap('bStart');
  await g.waitForFunction("__lf.g.ph!=='lobby'");
  await g.waitForFunction("!document.getElementById('bTilt').hidden", { timeout: 20000 }).catch(() => {});
  ok(T + 'the start line offers tilting', await g.evaluate(() => !document.getElementById('bTilt').hidden && document.getElementById('bTilt').checkVisibility()), await g.evaluate(() => document.getElementById('bTilt').textContent));
  if (process.env.SHOTS) await g.screenshot({ path: `${process.env.SHOTS}/tilt-${w}-${say}.png` });
  await tap('bTilt');
  ok(T + 'one tap asks the phone', (await g.evaluate(() => asked)) === 1);
  await wait(300);
  if (say === 'denied') {
    ok(T + 'a no is explained', await g.evaluate(() => /said no to tilting/.test(document.body.textContent)));
    await g.close();
    continue;
  }
  ok(T + 'and the button goes away', await g.evaluate(() => document.getElementById('bTilt').hidden));
  await g.waitForFunction('__lf.steer!==undefined', { timeout: 5000 });
  const steer = async (deg, ms = 2500) => (await g.evaluate(d => (window.lean = d), deg), await wait(ms), g.evaluate(() => __lf.steer));
  await wait(6000);
  const R = await steer(15),
    L = await steer(-15),
    Z = await steer(0.5);
  ok(T + 'leaning right goes right, left goes left, level goes straight', R > 0.5 && L < -0.5 && Math.abs(Z) < 0.05, [R, L, Z].map(q => q.toFixed(2)).join());
  await g.touchscreen.touchStart(w * 0.8, h * 0.6);
  const H = await steer(-15, 2500);
  ok(T + 'a resting thumb leaves the tilt in charge', H < -0.5, H.toFixed(2));
  await g.touchscreen.touchMove(w * 0.8, h * 0.6 - 60);
  await wait(1200);
  const U = await g.evaluate(() => __lf.steer);
  ok(T + 'so does a flick upwards', U < -0.5, U.toFixed(2));
  await g.touchscreen.touchMove(w * 0.8 + 45, h * 0.6 - 60);
  await wait(1200);
  const D = await g.evaluate(() => __lf.steer);
  ok(T + 'dragging sideways takes over', D > 0.5, D.toFixed(2));
  await g.touchscreen.touchEnd();
  await wait(2500);
  const B = await g.evaluate(() => __lf.steer);
  ok(T + 'and letting go gives it back', B < -0.5, B.toFixed(2));
  ok(T + 'the choice is kept', (await g.evaluate(() => localStorage.getItem('lf-tilt'))) === '1');
  await g.close();
}
ok('no script errors', !errs.length, errs.slice(0, 2).join(' | '));
console.log(`${n - bad} of ${n} passed`);
await b.close();
srv.close();
process.exit(bad ? 1 : 0);
