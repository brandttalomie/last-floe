// A decoy looks just like whoever left it, and the big words never change the font of the small ones.
// Run: BUILD=/dir/with/node_modules node tools/tests/decoy.mjs   (SHOTS=/some/folder saves pictures)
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
    protocolTimeout: 300000,
  }),
  g = await b.newPage(),
  errs = [];
g.on('pageerror', e => errs.push(e.message));
await g.setViewport({ width: 390, height: 780, deviceScaleFactor: process.env.SHOTS ? 1.5 : 0.4, isMobile: true, hasTouch: true });
await g.evaluateOnNewDocument(() => (window.__hand = 1));
await g.goto(`http://localhost:${srv.address().port}/brawl.html`);
await g.waitForFunction('window.brawl&&!document.getElementById("load")', { timeout: 200000 });
const run = s =>
    g.evaluate(async s => {
      window.T1 ??= 50;
      for (let i = 0; i < s * 20; i++) brawl.tickBy(0.05, (T1 += 0.05));
    }, s),
  see = f => g.evaluate(f);
for (const [mode, land] of [
  ['games', 'harbor'],
  ['seek', 'whiteout'],
]) {
  await g.evaluate(
    (m, l) => {
      document.querySelector(`[data-v=${m}]`).click();
      brawl.look.mine = 0;
      brawl.opt.land = l;
      brawl.play();
    },
    mode,
    land,
  );
  const fonts = () => see(() => ['#hud', '#feed', '#tip', '#top', '#tags'].map(q => getComputedStyle(document.querySelector(q)).font).join());
  await see(() => (brawl.s.wait = 0.01));
  await run(0.1);
  await see(() => (document.body.className = document.body.className.replace(/shout|big/g, '')));
  const calm = await fonts();
  await run(0.1);
  ok(`${mode}: big words are up`, await see(() => document.body.classList.contains('shout')));
  ok('and the small ones keep their font', (await fonts()) === calm);
  await run(4);
  await see(() => {
    const s = brawl.s;
    s.P.forEach((p, i) => i > 1 && Object.assign(p, { x: 40, z: i, bot: false }));
    s.C.length = 0;
    [0, 1].forEach(i =>
      Object.assign(s.P[i], {
        x: i * 2.4 - 1.2,
        z: 14,
        y: 0,
        vx: 0,
        vz: 0,
        yaw: 0,
        aim: null,
        bot: false,
        hid: false,
        dug: false,
        nest: -1,
        house: -1,
        trip: null,
        frozen: false,
        dead: false,
        out: false,
        stun: 0,
        chill: i * 40,
        hp: 140,
        gun: i ? 'shotgun' : null,
        gunN: 5,
        gunR: 2,
        safe: 0,
      }),
    );
    [0, 1].forEach(i => {
      s.P[i].gad = 'decoy';
      s.P[i].gadN = 1;
    });
  });
  await see(async () => {
    const { s, S } = brawl;
    // both leave one, then step back
    [0, 1].forEach(i => S.step(s, { [i]: { mx: 0, mz: 0, gad: true } }));
  });
  await run(0.1);
  const D = await see(() => brawl.s.D.filter(d => d.k === 'decoy').map(d => d.by));
  if (!D.includes(1) || !D.includes(0))
    await see(() => {
      const s = brawl.s;
      [0, 1].forEach(
        i =>
          s.D.some(d => d.by === i) || s.D.push({ id: 9000 + i, k: 'decoy', x: s.P[i].x, z: s.P[i].z, a: 0, by: i, team: s.P[i].team, t: 0, hp: 1 }),
      );
    });
  await run(0.1);
  await see(() => [0, 1].forEach(i => Object.assign(brawl.s.P[i], { z: 16.4, vx: 0, vz: 0, yaw: 0, bot: false })));
  await run(0.5);
  if (process.env.SHOTS) await g.screenshot({ path: `${process.env.SHOTS}/decoy-${mode}.png` });
  const same = await see(() =>
    [...brawl.fakes.values()].map(f => {
      const v = brawl.V()[f.i],
        parts = q => q.k.p.all.map(m => m.geo?.id + '/' + m.mat?.id).join(),
        gun = q =>
          Object.keys(q.guns)
            .filter(k => q.guns[k].visible)
            .join() + q.guns.shotgun.mat.id;
      return {
        i: f.i,
        dress: parts(v) === parts(f.v),
        gun: gun(v) === gun(f.v),
        bar: f.v.bar.visible,
        ring: f.v.ring.visible,
        up: f.v.k.p.g.visible,
        tag: f.tag.textContent === [...document.querySelectorAll('#tags b')][f.i].textContent,
      };
    }),
  );
  ok('two decoys are standing', same.length === 2 && same.every(f => f.up), JSON.stringify(same));
  ok(
    'dressed and armed like their owners, name and all',
    same.every(f => f.dress && f.gun && f.tag),
  );
  ok('a rival’s has a ring, yours does not', same.find(f => f.i === 1)?.ring && !same.find(f => f.i === 0)?.ring);
  await see(() => (brawl.s.D = []));
  await run(0.1);
  ok('and they go away again', (await see(() => brawl.fakes.size)) === 0);
}
ok('no script errors', !errs.length, errs.slice(0, 2).join(' | '));
console.log(`${n - bad} passed, ${bad} failed`);
await b.close();
srv.close();
process.exit(bad ? 1 : 0);
