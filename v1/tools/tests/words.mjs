// One message at a time in Snowbrawl: whole matches, checking that the words on screen never pile up. SHOTS=/folder saves pictures.
// Run: BUILD=/dir/with/node_modules node tools/tests/words.mjs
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
    protocolTimeout: 400000,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  }),
  g = await b.newPage(),
  errs = [];
g.on('pageerror', e => errs.push(e.message));
await g.setViewport({ width: 390, height: 780, deviceScaleFactor: process.env.SHOTS ? 1 : 0.4, isMobile: true, hasTouch: true });
await g.evaluateOnNewDocument(() => {
  window.__hand = 1;
  const P = WebGL2RenderingContext.prototype,
    real = {};
  window.blank = on => {
    for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'readPixels']) {
      real[k] ??= P[k];
      P[k] = on ? () => {} : real[k];
    }
  };
  blank(true); // rules, not pictures: many times faster
});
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
    brawl.opt.land = 'valley';
    brawl.play();
    brawl.s.wait = 0.01;
  }, mode);
  const r = await g.evaluate(async () => {
    let most = 0,
      lap = 0,
      pile = 0,
      seen = 0,
      T = 50;
    const box = q => q.getBoundingClientRect(),
      hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    for (let i = 0; i < 2000; i++) {
      brawl.s.P[brawl.me].hp = 140;
      brawl.tickBy(0.05, (T += 0.05));
      await new Promise(r => setTimeout(r, 50)); // at real speed, since the words leave by the clock on the wall
      const tip = document.getElementById('tip'),
        up = q => q.checkVisibility({ visibilityProperty: true }),
        L = [...document.querySelectorAll('#feed>div'), tip].filter(up),
        says = [...document.querySelectorAll('#tags .say')].filter(up),
        big = ['banner', 'toll'].filter(id => document.getElementById(id).className === 'go');
      if (big.length > 1 || (big.length && L.length && [...L, ...[document.getElementById('spec')].filter(up)].some(l => hit(box(l), box(document.getElementById(big[0])))))) pile++;
      most = Math.max(most, L.length);
      seen += L.length;
      if (says.some(q => ['bEmo', 'bTalk', 'bView'].some(id => hit(box(q), box(document.getElementById(id)))) || L.some(l => hit(box(q), box(l))))) lap++;
    }
    return { most, lap, pile, seen };
  });
  ok(`${mode}: never more than one message`, r.most === 1, JSON.stringify(r));
  ok(`${mode}: no bubble over a button or a message`, r.lap === 0);
  ok(`${mode}: big words stand alone`, r.pile === 0, `${r.pile}`);
  if (process.env.SHOTS) await g.evaluate(() => (blank(false), brawl.tickBy(0.05, 200)));
  if (process.env.SHOTS) await g.screenshot({ path: `${process.env.SHOTS}/words-${mode}.png` });
  await g.reload();
  await g.waitForFunction('window.brawl&&!document.getElementById("load")', { timeout: 120000 });
}
ok('no script errors', !errs.length, errs.join());
console.log(`${n - bad} of ${n} passed`);
await b.close();
srv.close();
process.exit(bad ? 1 : 0);
