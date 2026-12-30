// The picture half of what Flipper Games playtest 1 asked for: FG-02, 07, 08, 09, 10, 11, 12 and 13. The rules half is flipfix.mjs.
// Run: BUILD=/dir/with/node_modules node tools/tests/flipsee.mjs   (SHOTS=/dir keeps pictures)
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
const pp = createRequire((process.env.BUILD || process.cwd()) + '/x.js')('puppeteer-core'),
  root = new URL('../../', import.meta.url).pathname,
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
let bad = 0;
const errs = [],
  ok = (t, v, x = '') => {
    if (!v) bad++;
    console.log(v ? 'ok  ' : 'FAIL', t, typeof x === 'string' ? x : JSON.stringify(x));
  };
const b = await pp.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  protocolTimeout: 600000,
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
for (const [w, h] of [
  [390, 844],
  [844, 390],
]) {
  const g = await (await b.createBrowserContext()).newPage(),
    name = w < h ? 'upright' : 'sideways';
  g.on('pageerror', e => errs.push(e.message));
  await g.setViewport({ width: w, height: h, deviceScaleFactor: process.env.SHOTS ? 1 : 0.4, isMobile: true, hasTouch: true });
  await g.evaluateOnNewDocument(() => {
    window.__hand = 1;
    window.T1 = 50;
    window.run = (s, dt = 0.05) => {
      for (let i = 0; i < Math.round(s / dt); i++) brawl.tickBy(dt, (T1 += dt));
    };
    window.go = (view, uv, map = 'station') => {
      document.querySelector('[data-v=games]').click();
      brawl.opt.land = map;
      brawl.opt.uv = uv;
      brawl.look.mine = view;
      brawl.play();
      const s = brawl.s;
      s.uv = uv;
      s.wait = 0.01;
      run(0.2);
      s.clock = 300;
      s.X = [];
      s.P.forEach((p, i) => i !== brawl.me && Object.assign(p, { bot: false, vx: 0, vz: 0, x: -30 + i * 2, z: -28 }));
      Object.assign(s.P[brawl.me], { x: 3, z: 9, y: 0, vx: 0, vz: 0, safe: 0, chill: 0 });
      brawl.look.yaw = 0;
      brawl.look.pitch = 0;
      document.getElementById('tip').style.display = 'none';
      run(0.3);
      return s;
    };
    window.vis = id => {
      const e = document.getElementById(id);
      return !e.hidden && e.checkVisibility({ visibilityProperty: true, opacityProperty: true });
    };
    window.box = id => {
      const r = document.getElementById(id).getBoundingClientRect();
      return [r.left, r.top, r.right, r.bottom].map(Math.round);
    };
  });
  await g.goto(`http://localhost:${srv.address().port}/brawl.html`);
  await g.waitForFunction('window.brawl&&!document.getElementById("load")', { timeout: 120000 });
  const see = (f, ...a) => g.evaluate(f, ...a),
    shot = t => process.env.SHOTS && g.screenshot({ path: `${process.env.SHOTS}/fg-${name}-${t}.png` });
  // 02
  for (const view of [0, 1, 2]) {
    const r = await see(v => {
      const s = go(v, true),
        p = s.P[brawl.me];
      p.hp = brawl.S.TUNE.hp * 0.7;
      p.vest = true;
      p.vestN = brawl.S.VEST * 0.5;
      run(0.2);
      return [vis('myHp'), +myHp.style.getPropertyValue('--u'), vis('myVest'), +myVest.style.getPropertyValue('--u'), box('myHp'), box('myVest')];
    }, view);
    ok(`FG-02 ${name}, view ${view}: health and vest on screen`, r[0] && Math.abs(r[1] - 0.7) < 0.1 && r[2] && Math.abs(r[3] - 0.5) < 0.1 && r[4][0] >= 0 && r[4][2] <= w, r);
    await shot('02-view' + view);
  }
  // 08
  const crown = await see(() => {
    const s = go(1, true),
      n = () => brawl.V()[brawl.me]?.crown?.visible;
    s.P[brawl.me].kills = 3;
    s.bounty = brawl.me;
    run(0.2);
    return [s.bounty === brawl.me, !!n(), t1.classList.contains('king')];
  });
  ok(`FG-08 ${name}: your crown is by the KOs, not in front of you`, crown[0] && !crown[1] && crown[2], crown);
  await shot('08');
  // 09
  const take = await see(() => {
    const s = go(1, false),
      p = s.P[brawl.me];
    Object.assign(p, { gun: 'sniper', gunN: 9, gunR: 0, gun2: 'rifle', gun2N: 72, gun2R: 0, mags: {} });
    Object.assign(p, { vest: true, vestN: 30, gad: 'mine', gadN: 2, chill: 40 });
    p.mags.sniper = 1; // so Reload shows too
    s.X = [{ k: 'shotgun', x: p.x, z: p.z, t: 1 }];
    run(0.3);
    const L = [vis('take'), document.getElementById('take').innerText, box('take'), p.gun],
      cover = ['myHp', 'myVest'].filter(m => {
        const T = box(m);
        return [...document.querySelectorAll('#hud button, #ammoB, #map, #clock')].some(e => {
          const r = e.getBoundingClientRect();
          return e.checkVisibility() && r.width && r.left < T[2] && r.right > T[0] && r.top < T[3] && r.bottom > T[1];
        });
      }),
      T = box('take'),
      hit = ['fire', 'dash', 'hide', 'swap', 'rel', 'aimB', 'hop', 'gad', 'ammoB', 'fire2'].filter(i => {
        const q = box(i);
        return vis(i) && q[0] < T[2] && q[2] > T[0] && q[1] < T[3] && q[3] > T[1];
      });
    return [...L, [...hit, ...cover]];
  });
  ok(`FG-09 ${name}: a Take button that says what you would drop, and nothing on top of anything`, take[0] && /Take Slush shotgun/.test(take[1]) && /Drop Long icicle/.test(take[1]) && !take[4].length, take);
  await shot('09');
  await g.touchscreen.tap((take[2][0] + take[2][2]) / 2, (take[2][1] + take[2][3]) / 2);
  ok(`FG-09 ${name}: tapping it takes it`, (await see(() => (run(0.2), brawl.s.P[brawl.me].gun))) === 'shotgun');
  // 10
  const ally = await see(() => {
    const s = go(1, false),
      p = s.P[brawl.me],
      q = s.P[(brawl.me + 1) % 12];
    const at = async () => {};
    Object.assign(q, { x: p.x, z: p.z + 3.5, safe: 0 });
    const wait = () => {
      const t = performance.now() + 220;
      while (performance.now() < t);
      run(0.1);
    };
    wait();
    const calm = vis('ally'),
      B = box('ally');
    s.events.push({ k: 'hit', i: brawl.me, by: q.i, n: 5, c: 5 });
    run(0.05);
    let any = false;
    for (let i = 0; i < 10; i++) {
      wait();
      Object.assign(q, { x: p.x, z: p.z + 3.5 });
      any ||= vis('ally');
    }
    return [calm, any, B];
  });
  ok(`FG-10 ${name}: offered when calm, never to who you are fighting`, ally[0] && !ally[1], ally);
  // 11: the bar over somebody's head gets shorter as they get colder
  const bar = await see(() => {
    const s = go(1, false),
      p = s.P[brawl.me],
      q = s.P[(brawl.me + 1) % 12],
      out = [];
    for (const c of [20, 85]) {
      Object.assign(q, { x: p.x, z: p.z + 4, chill: c });
      run(0.1);
      out.push(+brawl.V()[q.i].fill.scale.x.toFixed(2));
    }
    return out;
  });
  ok(`FG-11 ${name}: a short bar is a penguin in trouble`, bar[0] > 0.7 && bar[1] < 0.25, bar);
  await shot('11');
  // 12
  const mark = await see(() => {
    const out = [];
    for (const [k, d, ads] of [
      ['sniper', 30, 0],
      ['sniper', 30, 1],
      ['rifle', 10, 0],
      ['bazooka', 18, 0],
      [null, 12.6, 0],
      [null, 16, 0],
      ['shotgun', 11, 0],
    ]) {
      const s = go(1, true, 'station'),
        p = s.P[brawl.me],
        q = s.P[(brawl.me + 1) % 12];
      let A = 0;
      // the first direction with nothing in between
      for (; A < 6.28 && (brawl.S.sight(s, p.x, p.z, p.x + Math.sin(A) * d, p.z + Math.cos(A) * d, 0.8) || Math.hypot(p.x + Math.sin(A) * d, p.z + Math.cos(A) * d) > brawl.S.rim(s, p.x + Math.sin(A) * d, p.z + Math.cos(A) * d) - 1); A += 0.1);
      Object.assign(p, { gun: k, gunN: 9, mags: {} });
      Object.assign(q, { x: p.x + Math.sin(A) * d, z: p.z + Math.cos(A) * d });
      brawl.look.yaw = A;
      if (ads) aimB.click(), aimB.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 9 }));
      run(0.5);
      Object.assign(q, { x: p.x + Math.sin(A) * d, z: p.z + Math.cos(A) * d });
      brawl.look.yaw = Math.atan2(q.x - p.x, q.z - p.z);
      run(0.05);
      out.push([k || 'snowball', d, p.ads ? 'aim' : '', / ?\bon\b/.test(xh.className)]);
    }
    return out;
  });
  ok(`FG-12 ${name}: red is a promise`, mark.map(m => +m[3]).join('') === (mark[1][2] ? '0111100' : '0011100'), mark);
  // 07 and 13
  const names = await see(() => {
    const s = go(1, false),
      q = s.P[(brawl.me + 1) % 12],
      f = v => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4),
      out = [];
    q.gun = 'flame';
    s.events.push({ k: 'freeze', i: brawl.me, by: q.i, combo: 1, dn: 0, w: 'flame' });
    run(0.05);
    const first = dcH.textContent;
    for (let i = 0; i < 12; i++) {
      if (i === brawl.me) continue;
      s.events.push({ k: 'freeze', i: brawl.me, by: i, combo: 1, dn: 0, w: null });
      s.fin = null;
      run(0.05);
      const c = getComputedStyle(dcN).color.match(/\d+/g).map(Number),
        L = 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
      out.push(+((L + 0.05) / (0.075 + 0.05)).toFixed(2));
    }
    return [first, dcH.textContent, Math.min(...out), out.length];
  });
  ok(`FG-07 ${name}: the card names the weapon`, /^Frost sprayer/.test(names[0]) && /^Snowballs/.test(names[1]), names.slice(0, 2));
  ok(`FG-13 ${name}: every name can be read`, names[2] >= 4.5, names[2]);
  await shot('07');
  await g.close();
}
ok('no errors', !errs.length, errs.slice(0, 3).join(' | '));
await b.close();
srv.close();
console.log(bad ? `${bad} failed` : 'all good');
process.exit(bad ? 1 : 0);
