// The phone turned sideways, with a notch: nothing to press sits under it, and the views from down low behave.
// Usage: BUILD=../build node tools/tests/sideways.mjs
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
const B = process.env.BUILD || '../build',
  pp = createRequire(path.resolve(B) + '/x.js')('puppeteer-core'),
  T = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', mp3: 'audio/mpeg', json: 'application/json', woff2: 'font/woff2' },
  srv = http
    .createServer((q, r) => {
      try {
        const f = path.join(process.cwd(), decodeURIComponent(q.url.split('?')[0])),
          b = fs.readFileSync(f);
        r.setHeader('content-type', T[f.split('.').pop()] || 'application/octet-stream');
        r.end(b);
      } catch {
        r.statusCode = 404;
        r.end();
      }
    })
    .listen(0),
  base = `http://localhost:${srv.address().port}/`,
  wait = ms => new Promise(r => setTimeout(r, ms));
const b = await pp.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  protocolTimeout: 300000,
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
let n = 0,
  bad = 0;
const errs = [],
  ok = (t, v, x = '') => {
    n++;
    if (!v) bad++;
    console.log(v ? 'ok  ' : 'FAIL', t, v ? '' : x);
  };
async function page(file, ready) {
  const g = await (await b.createBrowserContext()).newPage();
  g.on('pageerror', e => errs.push(e.message));
  await g.setViewport({ width: 844, height: 390, deviceScaleFactor: 0.4, isMobile: true, hasTouch: true });
  const c = await g.createCDPSession();
  await c.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 0, left: 59, right: 59, bottom: 21 } });
  await g.evaluateOnNewDocument(() => {
    localStorage.setItem('lf-nick', 'Test');
    localStorage.setItem('lf-gfx', 'smooth');
  });
  await g.goto(base + file);
  await g.waitForFunction(ready, { timeout: 120000 });
  await wait(600);
  return g;
}
// every button you can see: is it clear of the notch, and on the screen?
const clear = async (g, t) => {
  const L = await g.evaluate(() =>
    [...document.querySelectorAll('button,input,a')]
      .filter(e => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !e.closest('#maps,#mpick,.mtns'))
      .map(e => [e.id || e.textContent.trim().slice(0, 20), e.getBoundingClientRect()])
      .filter(([, r]) => r.width > 4 && r.bottom > 4 && r.top < innerHeight - 4 && (r.left < 55 || r.right > innerWidth - 55))
      .map(([i, r]) => `${i} ${r.left | 0}-${r.right | 0}`),
  );
  ok(`${t}: buttons are clear of the notch`, !L.length, L.join(', '));
};
{
  const g = await page('index.html', "document.body.classList.contains('on')"),
    tap = id => g.evaluate(i => document.getElementById(i).click(), id),
    on = f => g.waitForFunction(f, { timeout: 60000 });
  await clear(g, 'home');
  await tap('bSolo');
  await on("!document.getElementById('lobby').hidden");
  await clear(g, 'room');
  await g.evaluate(() => (window.__auto = 1));
  const go = async (i, m) => {
      await g.evaluate(
        (i, m) => {
          document.querySelectorAll('#games button')[i].click();
          document.querySelectorAll('#bds button')[1]?.click();
          if (m !== null) document.querySelectorAll('#mpick button')[m].click();
        },
        i,
        m ?? null,
      );
      await wait(500);
      await tap('bStart');
      await on("__lf.g.ph!=='lobby'");
    },
    quit = async () => {
      for (const id of ['bMenu', 'bEnd', 'bEnd']) await tap(id);
      await on("!document.getElementById('lobby').hidden");
      await wait(700);
    };
  await go(1);
  await wait(1500);
  await clear(g, 'Crazy Eights');
  await quit();
  await go(2);
  await wait(5000);
  await clear(g, 'Downhill Dash');
  await quit();
  await go(3, 6);
  await wait(900);
  ok('no words left over from the last game', !(await g.evaluate(() => ['land', 'warnR', 'count'].some(i => +getComputedStyle(document.getElementById(i)).opacity > 0.1))));
  const c = await g.evaluate(() => document.getElementById('card').hidden || document.getElementById('card').getBoundingClientRect().bottom <= innerHeight);
  ok('the rule card fits', c);
  await clear(g, 'Penguin Party');
  await quit();
  await go(0);
  await wait(1000);
  await tap('bView');
  await wait(1200);
  await g.touchscreen.touchStart(330, 330);
  await g.touchscreen.touchMove(330, 300);
  await g.touchscreen.touchMove(330, 230);
  await wait(200);
  const a = await g.evaluate(() => {
    const [i, v] = Object.entries(__lf.aims)[0] || [];
    return v && [v, __lf.g.P[i]];
  });
  await g.touchscreen.touchEnd();
  ok('from down low, a push up goes ahead, over the ice', a && Math.hypot(...a[0]) > 1 && a[0][0] * -a[1][1] + a[0][1] * -a[1][2] > 0, JSON.stringify(a));
  await clear(g, 'Penguin Slide');
}
{
  const g = await page('brawl.html', "window.brawl&&!document.getElementById('load')"),
    run = s =>
      g.evaluate(async s => {
        window.T1 ??= 50;
        for (let i = 0; i < s * 20; i++) {
          Object.assign(brawl.s.P[brawl.me], { hp: 140, chill: 0 });
          brawl.tickBy(0.05, (T1 += 0.05));
        }
      }, s);
  await clear(g, 'Snowbrawl menu');
  await g.evaluate(() => {
    document.querySelector('[data-v=games]').click();
    brawl.opt.land = 'valley';
    brawl.look.mine = 0;
    brawl.play();
    brawl.s.wait = 0.01;
  });
  await run(0.5);
  await clear(g, 'Flipper Games');
  await g.evaluate(() => {
    const s = brawl.s;
    s.P.forEach((p, i) => i !== brawl.me && Object.assign(p, { x: 40, z: i }));
    s.P[brawl.me].yaw = 1.1;
    document.getElementById('bView').click();
  });
  await run(0.1);
  const y0 = await g.evaluate(() => brawl.look.yaw);
  ok('close up, you look the way your penguin faces', Math.abs(y0 - 1.1) < 0.25, y0);
  await g.evaluate(() => document.getElementById('bView').click());
  await run(0.1);
  ok('and still do through its eyes', Math.abs((await g.evaluate(() => brawl.look.yaw)) - y0) < 0.25);
  await g.evaluate(() => {
    const o = { pointerId: 7, pointerType: 'touch', clientX: 560, clientY: 200, bubbles: true, cancelable: true };
    for (let i = 0; i < 2; i++) for (const k of ['pointerdown', 'pointerup']) document.elementFromPoint(560, 200).dispatchEvent(new PointerEvent(k, o));
  });
  await run(0.6);
  const d = Math.abs((await g.evaluate(() => brawl.look.yaw)) - y0);
  ok('two taps turn you right round', Math.abs(d - Math.PI) < 0.3, d);
}
{
  const g = await page('crew.html?guest=crew', "document.getElementById('load').hidden");
  await clear(g, 'Colony Crew');
  await g.evaluate(() => document.getElementById('bSolo').click());
  await wait(2500);
  ok(
    'the ice and the goal can be seen beside the console',
    await g.evaluate(() => document.querySelector('.bars').getBoundingClientRect().right <= document.getElementById('sheet').getBoundingClientRect().left + 1),
  );
}
ok('no script errors', !errs.length, errs.join());
console.log(`${n - bad} of ${n} passed`);
await b.close();
srv.close();
process.exit(bad ? 1 : 0);
