// Two thumbs in Snowbrawl's low views, with a gun, and what the camera does inside a hiding place. Real touches, several at once.
// Run: BUILD=/dir/with/node_modules node tools/tests/thumbs.mjs   (SHOTS=/dir keeps pictures)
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
    send = t => c.send('Input.dispatchTouchEvent', { type: t, touchPoints: [...F].map(([id, [x, y]]) => ({ x, y, id })) }),
    down = (id, x, y) => (F.set(id, [x, y]), send('touchStart')),
    to = (id, x, y) => (F.set(id, [x, y]), send('touchMove')),
    up = id => (F.delete(id), send('touchEnd')),
    at = id =>
      see(i => {
        const r = document.getElementById(i).getBoundingClientRect();
        return [r.x + r.width / 2, r.y + r.height / 2, r.width];
      }, id),
    shot = t => process.env.SHOTS && g.screenshot({ path: `${process.env.SHOTS}/${side}-${t}.png` });
  await see(() => {
    document.querySelector('[data-v=games]').click();
    brawl.look.mine = 1;
    brawl.opt.land = 'valley';
    brawl.play();
    brawl.s.wait = 0.01;
  });
  await run(0.3);
  const ready = (gun, view) =>
      see(
        (gun, view) => {
          const s = brawl.s,
            p = s.P[brawl.me],
            W = brawl.S.WEAPONS[gun];
          brawl.look.mine = view;
          s.P.forEach((q, i) => i !== brawl.me && Object.assign(q, { x: 60, z: i * 2, bot: false, hp: 9999, nest: -1, dug: false }));
          Object.assign(p, { gun, gunN: W.n, clip: undefined, x: 0, z: 14, y: 0, vx: 0, vz: 0, hp: 140, chill: 0, nest: -1, dug: false, cool: 0, reT: 0, stun: 0, safe: 0, heat: 0 });
          s.over = 0;
        },
        gun,
        view,
      ),
    ammo = () => see(() => brawl.s.P[brawl.me].gunN),
    yaw = () => see(() => brawl.look.yaw),
    pos = () => see(() => [brawl.s.P[brawl.me].x, brawl.s.P[brawl.me].z]);
  for (const view of [1, 2]) {
    const T = `${side}, ${view === 1 ? 'close' : 'eyes'}: `;
    await ready('rifle', view);
    await run(0.3);
    // walk, look and shoot, all at once
    const f = await at('fire'),
      a0 = await ammo(),
      y0 = await yaw(),
      p0 = await pos();
    await down(1, w * 0.12, h * 0.8);
    await to(1, w * 0.12, h * 0.8 - 50);
    await down(2, f[0], f[1]);
    await run(0.2);
    for (let i = 1; i <= 4; i++) await to(2, f[0] - i * 12, f[1]), await run(0.1);
    const a1 = await ammo(),
      y1 = await yaw(),
      p1 = await pos();
    if (view === 1) await shot('both-thumbs');
    ok(T + 'walks, turns and shoots together', a1 < a0 - 2 && y1 > y0 + 0.15 && Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > 1, `${a0 - a1} shots, turned ${(y1 - y0).toFixed(2)}`);
    await up(2);
    await up(1);
    await run(0.3);
    const a2 = await ammo();
    await run(0.4);
    ok(T + 'stops when the thumb lifts', (await ammo()) === a2);
    // the left trigger fires, the right thumb aims
    const l = await at('fire2');
    ok(T + 'there is a trigger on the left', l[2] > 50 && l[0] < w * 0.45, l.map(Math.round).join());
    const y2 = await yaw(),
      a3 = await ammo();
    await down(3, l[0], l[1]);
    await down(4, w * 0.6, h * 0.35);
    await to(4, w * 0.6 - 25, h * 0.35);
    await run(0.2);
    await to(4, w * 0.6 - 50, h * 0.35);
    await run(0.2);
    ok(T + 'left trigger fires while the right thumb turns', (await ammo()) < a3 - 1 && (await yaw()) > y2 + 0.15);
    const y3 = await yaw();
    await to(3, l[0] + 20, l[1]);
    ok(T + 'and does not disturb the aim', Math.abs((await yaw()) - y3) < 1e-6);
    await up(3);
    await up(4);
    // drag straight on from the Aim button
    const z = await at('aimB'),
      y4 = await yaw();
    await down(5, z[0], z[1]);
    await to(5, z[0] - 30, z[1]);
    await run(0.3);
    ok(T + 'Aim brings the sights up, and dragging on from it turns the view', (await see(() => brawl.s.P[brawl.me].ads)) && (await yaw()) > y4 + 0.05);
    await up(5);
    const v = await at('aimB');
    await down(5, v[0], v[1]);
    await up(5);
    // the shared trigger (js/hold.js): nothing while it is held, one shot when it is let go
    await ready('shotgun', view);
    await run(0.3);
    const b0 = await ammo();
    await down(6, f[0], f[1]);
    await run(0.1);
    ok(T + 'a shotgun waits while it is held', b0 === (await ammo()));
    await up(6);
    await run(0.1);
    const b1 = await ammo();
    await run(0.8);
    ok(T + 'one press, one shot, as it is let go', b0 - b1 === 1 && b1 === (await ammo()), `${b0} ${b1} ${await ammo()}`);
    await ready('sniper', view);
    await run(0.3);
    const c0 = await ammo();
    await down(6, f[0], f[1]);
    await run(2);
    await up(6);
    await run(0.1);
    ok(T + 'a held sniper rifle fires once', c0 - (await ammo()) === 1);
    // a thumb the phone lost track of does not freeze the view
    await see(() => dispatchEvent(new PointerEvent('pointerdown', { pointerId: 99, pointerType: 'touch' })));
    await see(() =>
      document
        .elementFromPoint(innerWidth * 0.6, innerHeight * 0.35)
        .dispatchEvent(new PointerEvent('pointerdown', { pointerId: 99, pointerType: 'touch', bubbles: true, clientX: innerWidth * 0.6, clientY: innerHeight * 0.35 })),
    );
    const y5 = await yaw();
    await down(7, w * 0.7, h * 0.4);
    await to(7, w * 0.7 - 40, h * 0.4);
    ok(T + 'a lost touch does not freeze the view', (await yaw()) > y5 + 0.1);
    await up(7);
  }
  // aim help: a rival who walks across takes part of the view along, and only while a thumb is on the glass
  await ready('rifle', 2);
  await run(0.2);
  const pull = async thumb => {
    await see(() => {
      const s = brawl.s,
        p = s.P[brawl.me];
      s.C.length = s.T.length = 0;
      Object.assign(p, { x: 0, z: 14, vx: 0, vz: 0 });
      brawl.look.yaw = 0;
      Object.assign(s.P[3], { x: 0, z: 22, vx: 0, vz: 0 });
    });
    if (thumb) await down(8, w * 0.6, h * 0.35);
    await run(0.1);
    for (let i = 0; i < 8; i++) {
      await see(() => (brawl.s.P[3].x += 0.12));
      await run(0.05);
    }
    if (thumb) await up(8);
    return yaw();
  };
  const y6 = await pull(true),
    y7 = await pull(false);
  ok(side + ': aim help follows a rival a little, never all the way', y6 > 0.02 && y6 < 0.11 && Math.abs(y7) < 1e-6, `${y6.toFixed(3)} of ${Math.atan2(0.96, 8).toFixed(3)}, without a thumb ${y7.toFixed(3)}`);
  // every hiding place on every map, both views: the camera stays in the same room and off the walls. Nothing is drawn, except for pictures
  await see(() => ((window.R0 = brawl.renderer.render), (window.draw = on => (brawl.renderer.render = on ? R0 : () => {})), draw(false)));
  for (const land of await see(() => Object.keys(brawl.lands()))) {
    await see(l => {
      brawl.opt.land = l;
      brawl.play();
      brawl.s.wait = 0.01;
    }, land);
    await run(0.3);
    const L = await see(() => brawl.land().hides.map(q => [q[2], q[3]]));
    let out = [],
      seen = new Set();
    for (let i = 0; i < L.length; i++)
      for (const view of [1, 2]) {
        await ready('rifle', view);
        await see(i => {
          const q = brawl.land().hides[i];
          Object.assign(brawl.s.P[brawl.me], { x: q[0], z: q[1], y: q[4] || 0, nest: i });
        }, i);
        await run(0.15);
        const r = await see(
          (i, h) => {
            const e = [];
            for (let k = 0; k < 8; k++) {
              brawl.look.yaw += Math.PI / 4;
              brawl.tickBy(0.05, (T1 += 0.05));
              const P = brawl.view.track.p,
                H = brawl.land().houses[h];
              if (H) {
                const c = Math.cos(H.a),
                  s = Math.sin(H.a),
                  x = P[0] - H.x,
                  z = P[2] - H.z;
                if (Math.abs(x * c - z * s) > H.hu - 0.1 || Math.abs(x * s + z * c) > H.hw - 0.1 || P[1] > 2.1) e.push(k);
              }
              if (!P.every(Number.isFinite)) e.push(k);
            }
            return e;
          },
          i,
          L[i][1],
        );
        if (r.length) out.push(L[i][0] + i + ' v' + view + ':' + r.length);
        const key = L[i][0] + view + (L[i][1] >= 0);
        if (process.env.SHOTS && land === 'valley' && !seen.has(key)) seen.add(key), await see(() => draw(true)), await run(0.2), await shot(`hide-${L[i][0]}-${view}`), await see(() => draw(false));
      }
    ok(`${side}, ${land}: the camera stays inside with you in all ${L.length} hiding places`, !out.length, out.slice(0, 6).join(' '));
  }
  await g.close();
}
ok('no script errors', !errs.length, errs.slice(0, 2).join(' | '));
console.log(`${n - bad} passed, ${bad} failed`);
await b.close();
srv.close();
process.exit(bad ? 1 : 0);
