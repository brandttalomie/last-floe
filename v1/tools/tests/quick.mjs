// Throwing with two thumbs: tap, hold, the left button, calling a throw off, and walking on meanwhile. Real touches, several at once.
// Run: BUILD=/dir/with/node_modules node tools/tests/quick.mjs   (SHOTS=/dir keeps pictures)
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
const p = createRequire((process.env.BUILD || process.cwd()) + '/x.js')('puppeteer-core');
const root = new URL('../../', import.meta.url).pathname,
  TYPE = { html: 'text/html', js: 'text/javascript', webp: 'image/webp', woff2: 'font/woff2' },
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
  protocolTimeout: 300000,
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const errs = [];
for (const [w, h] of [
  [844, 390],
  [390, 780],
]) {
  const side = w > h ? 'sideways' : 'upright',
    g = await (await b.createBrowserContext()).newPage(),
    c = await g.createCDPSession();
  g.on('pageerror', e => errs.push(e.message));
  await g.setViewport({ width: w, height: h, deviceScaleFactor: process.env.SHOTS ? 1 : 0.4, isMobile: true, hasTouch: true });
  await g.evaluateOnNewDocument(() => (window.__hand = 1));
  await g.goto(`http://localhost:${srv.address().port}/brawl.html`);
  await g.waitForFunction('window.brawl&&!document.getElementById("load")', { timeout: 120000 });
  const run = s =>
      g.evaluate(s => {
        window.T1 ??= 50;
        for (let i = 0; i < Math.round(s * 20); i++) brawl.tickBy(0.05, (T1 += 0.05));
      }, s),
    see = (f, ...a) => g.evaluate(f, ...a),
    F = new Map(),
    // each call names only the finger that changes
    send = (t, id) => c.send('Input.dispatchTouchEvent', { type: t, touchPoints: [{ x: F.get(id)[0], y: F.get(id)[1], id }] }),
    down = (id, x, y) => (F.set(id, [x, y]), send('touchStart', id)),
    to = (id, x, y) => (F.set(id, [x, y]), send('touchMove', id)),
    up = id => send('touchEnd', id),
    at = id =>
      see(i => {
        const r = document.getElementById(i).getBoundingClientRect();
        return [r.x + r.width / 2, r.y + r.height / 2, r.width];
      }, id),
    shot = t => process.env.SHOTS && g.screenshot({ path: `${process.env.SHOTS}/${side}-${t}.png` });
  await see(() => {
    document.querySelector('[data-v=dm]').click();
    brawl.opt.map = 'bay';
    brawl.play();
    brawl.s.wait = 0.01;
  });
  await run(0.3);
  const fresh = v =>
      see(v => {
        const s = brawl.s,
          p = s.P[brawl.me];
        brawl.look.mine = brawl.look.n = v;
        s.C.length = s.B.length = s.X.length = 0;
        s.wait = 0;
        s.P.forEach((q, i) => {
          q.bot = false;
          if (i !== brawl.me) Object.assign(q, { x: 5 + i * 0.4, z: 9, vx: 0, vz: 0, chill: 0, out: true });
        });
        Object.assign(p, {
          x: -5,
          z: 5,
          vx: 0,
          vz: 0,
          ammo: 3,
          cool: 0,
          gun: null,
          chg: 0,
          chill: 0,
          frozen: false,
          stun: 0,
          dash: 0,
          pows: [],
          yaw: Math.PI,
        });
        if (v) Object.assign(brawl.look, { yaw: Math.PI, pitch: 0 });
        s.clock = 200;
      }, v),
    me = () =>
      see(() => {
        const p = brawl.s.P[brawl.me];
        return { ammo: p.ammo, chg: p.chg, x: p.x, z: p.z, v: Math.hypot(p.vx, p.vz), B: brawl.s.B.filter(b => b.by === brawl.me).map(b => b.chill) };
      }),
    tick = n =>
      see(n => {
        for (let i = 0; i < n; i++) brawl.tickBy(1 / 60, (T1 += 1 / 60));
      }, n);
  for (const [view, name] of [
    [0, 'from above'],
    [1, 'close'],
    [2, 'own eyes'],
  ]) {
    const say = t => `${side}, ${name}: ${t}`;
    await fresh(view);
    await run(0.15);
    const R = await at('fire'),
      Q = await at('fire2');
    ok(
      say('the left Quick button shows with snowballs, big enough and clear of Throw'),
      Q[2] >= 44 && Math.hypot(Q[0] - R[0], Q[1] - R[1]) > 90 && Q[0] < w / 2,
      Q[2],
    );
    await down(1, R[0], R[1]);
    await tick(3);
    let a = await me();
    ok(say('nothing leaves while the right thumb is down'), !a.B.length);
    await up(1);
    await tick(2);
    a = await me();
    ok(say('a tap on Throw is a quick one, gone within two ticks'), a.B.length === 1 && a.B[0] === 20, JSON.stringify(a.B));
    await fresh(view);
    await down(1, R[0], R[1]);
    await tick(42);
    if (view < 2) await shot('arc-' + view);
    else await shot('arc-eyes');
    ok(say('holding shows the arc'), await see(() => brawl.arcOn()));
    await up(1);
    await tick(2);
    a = await me();
    ok(say('a hold is a hard one'), a.B.length === 1 && a.B[0] > 50, JSON.stringify(a.B));
    await fresh(view);
    await down(2, Q[0], Q[1]);
    await tick(1);
    a = await me();
    ok(say('the left button throws on the press'), a.B.length === 1 && a.B[0] === 20, JSON.stringify(a.B));
    await up(2);
    await tick(20);
    // walking, then the left thumb goes to the button
    await fresh(view);
    await down(3, 80, h - 90);
    await to(3, 80, h - 150);
    await run(0.4);
    const fast = (await me()).v;
    await up(3);
    await tick(5);
    await down(2, Q[0], Q[1]);
    await tick(3);
    a = await me();
    ok(
      say('the penguin walks on while the left thumb throws'),
      fast > 3 && a.v > fast * 0.8 && a.B.length === 1,
      `${fast.toFixed(1)} then ${a.v.toFixed(1)} m/s`,
    );
    await up(2);
    await run(0.7);
    ok(say('and then stops'), (await me()).v < 0.6);
    // both thumbs
    await fresh(view);
    await down(3, 80, h - 90);
    await to(3, 80, h - 150);
    await down(1, R[0], R[1]);
    await tick(30);
    a = await me();
    ok(say('walking and winding up together'), a.v > 2 && a.chg > 0.3, `${a.v.toFixed(1)} m/s`);
    await up(3);
    await tick(2);
    await down(2, Q[0], Q[1]);
    await tick(3);
    a = await me();
    ok(say('Quick calls off a throw that is winding up, and keeps the snowball'), !a.B.length && a.ammo === 3 && a.chg === 0, `${a.ammo} left`);
    await up(2);
    await up(1);
    await tick(4);
    a = await me();
    ok(say('nothing flies when the right thumb lets go after that'), !a.B.length && a.ammo === 3);
    await fresh(view);
    await down(1, R[0], R[1]);
    await tick(3);
    await up(1);
    await tick(2);
    ok(say('and the next throw works as ever'), (await me()).B.length === 1);
    await run(0.4);
  }
  await see(() => (brawl.s.P[brawl.me].gun = 'rifle'));
  await run(0.2);
  ok(`${side}: with a gun the left button is a trigger again`, await see(() => !document.getElementById('fire2').classList.contains('snow')));
}
ok('no script errors', !errs.length, errs[0] || '');
console.log(`${n - bad} passed, ${bad} failed`);
await b.close();
srv.close();
process.exit(bad ? 1 : 0);
