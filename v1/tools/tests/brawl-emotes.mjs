// Emotes in Snowbrawl: the button, only what you own, clean and dirty, all three views, cut short by moving, hats and feet put back.
// Run: BUILD=/dir/with/node_modules node tools/tests/brawl-emotes.mjs   (SHOTS=/folder saves pictures)
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import { EMOTES } from '../../js/config.js';
const p = createRequire((process.env.BUILD || process.cwd()) + '/x.js')('puppeteer-core');
const root = new URL('../../', import.meta.url).pathname,
  TYPE = { html: 'text/html', js: 'text/javascript', webp: 'image/webp' },
  SHOTS = process.env.SHOTS,
  lost = [],
  srv = http
    .createServer((q, r) => {
      const u = q.url.split('?')[0];
      try {
        const b = fs.readFileSync(root + u);
        r.setHeader('content-type', TYPE[u.split('.').pop()] || 'application/octet-stream');
        r.end(b);
      } catch {
        lost.push(u);
        r.statusCode = 404;
        r.end();
      }
    })
    .listen(0);
let bad = 0;
const ok = (m, c, x = '') => {
  if (!c) bad++;
  console.log(c ? 'ok  ' : 'FAIL', m, c ? '' : x);
};
const b = await (p.default || p).launch({
    executablePath: process.env.CHROME || '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
    protocolTimeout: 300000,
  }),
  g = await b.newPage(),
  errs = [];
g.on('pageerror', e => errs.push(e.message));
await g.setViewport({ width: 390, height: 780, deviceScaleFactor: SHOTS ? 1.5 : 0.4, isMobile: true, hasTouch: true });
await g.evaluateOnNewDocument(
  own => {
    window.__hand = 1;
    localStorage.setItem('lf-own', own);
    localStorage.setItem('lf-fit', JSON.stringify({ h: 'cowboy', p: 'solid', x: 'none', c: 1 }));
  },
  JSON.stringify(EMOTES.filter((_, i) => i !== 4).map(e => 'd:' + e[0])),
);
await g.goto(`http://localhost:${srv.address().port}/brawl.html`);
await g.waitForFunction('window.brawl&&!document.getElementById("load")', { timeout: 120000 });
const see = (f, ...a) => g.evaluate(f, ...a),
  tap = id => see(id => document.getElementById(id).click(), id),
  // time passes, with everybody else kept out of the way: getting hit is allowed to stop an emote
  run = (s, safe = true) =>
    see(
      async (s, safe) => {
        window.T1 ??= 50;
        for (let i = 0; i < s * 20; i++) {
          if (safe && brawl.s) {
            brawl.s.P.forEach((p, i) => i !== brawl.me && Object.assign(p, { x: 40, z: i, vx: 0, vz: 0, chill: 0, thrT: 9 }));
            Object.assign(brawl.s.P[brawl.me], { chill: 0, hp: 140 });
            brawl.s.B = [];
            brawl.s.clock = Math.max(brawl.s.clock, 60);
          }
          brawl.tickBy(0.05, (T1 += 0.05));
        }
      },
      s,
      safe,
    ),
  alone = () =>
    see(() => {
      const s = brawl.s;
      s.P.forEach((p, i) => i !== brawl.me && Object.assign(p, { x: 40, z: i, chill: 0 }));
      Object.assign(s.P[brawl.me], { x: 0, z: s.mode === 'games' ? 14 : 1.2, vx: 0, vz: 0, chill: 0, hp: 140, dash: 0, hid: 0 });
      s.over = 0;
    }),
  mine = () =>
    see(() => {
      const v = brawl.V()[brawl.me],
        k = v.k;
      return { mood: k.mood, t: k.moodT, feet: v.feet.visible, flat: k.p.all[1].visible, hat: k.p.hat.visible, body: k.p.g.visible };
    }),
  start = async (mode, uv) => {
    await see(
      (m, uv) => {
        document.querySelector(`[data-v=${m}]`).click();
        brawl.look.mine = 0;
        brawl.opt.land = 'valley';
        brawl.opt.uv = uv;
        brawl.play();
        brawl.s.wait = 0.01;
      },
      mode,
      uv,
    );
    await run(0.5);
    await alone();
  },
  play = async name => {
    await tap('bEmo');
    const hit = await see(name => {
      const b = [...document.querySelectorAll('#emos button')].find(b => b.textContent === name);
      b?.click();
      return !!b;
    }, name);
    await run(0.1);
    return hit;
  };
await start('dm', false);
await tap('bEmo');
const names = await see(() => [...document.querySelectorAll('#emos button')].map(b => b.textContent));
ok('the tray has what you own, and nothing else', names.length === EMOTES.length - 1 && !names.includes('Worm'), names.join());
ok('clean names without ultra violence', names.includes('Bubble gum') && names.includes('Brain freeze') && !names.includes('Twerk'));
if (SHOTS) {
  await run(0.1);
  await g.screenshot({ path: SHOTS + '/tray.jpg', type: 'jpeg' });
}
await tap('bEmo');
for (const n of [0, 1, 2]) {
  await alone();
  if (n) await tap('bView');
  await run(0.3);
  await play('Dad mode');
  await run(3);
  const m = await mine();
  ok(
    `plays in view ${n}, and you can see it`,
    (await see(() => brawl.look.n)) === n && m.mood === 124 && m.t > 0 && m.body && !m.hat && !m.feet && !m.flat,
    JSON.stringify(m),
  );
  if (SHOTS) await g.screenshot({ path: `${SHOTS}/view${n}.jpg`, type: 'jpeg' });
  await run(5);
  const e = await mine();
  ok('hat and feet come back', e.t === 0 && e.hat && e.feet && !e.flat, JSON.stringify(e));
}
await tap('bView');
await alone();
await play('One toe in');
await run(1);
const t0 = await mine();
await see(() => (brawl.s.P[brawl.me].vx = 5));
await run(0.1);
const t2 = await mine();
await alone();
await play('One toe in');
await run(1);
const t1 = await mine();
await see(() => brawl.happen({ k: 'hit', i: brawl.me, by: brawl.me ? 0 : 1, n: 10, ux: 1, uz: 0, x: 0, z: 1 }));
await run(0.1);
ok('so does getting hit', t1.t > 0 && (await mine()).t === 0, JSON.stringify([t1, await mine()]));
ok('moving cuts it short', t0.t > 0 && t2.t === 0, JSON.stringify([t0, t2]));
await alone();
await see(() => (brawl.s.P[brawl.me].frozen = true));
await play('Happy');
ok('not while frozen', (await mine()).t === 0);
await see(() => (brawl.s.P[brawl.me].frozen = false));
await see(() => brawl.happen({ k: 'emote', i: brawl.me, n: 999 }));
ok('a number nobody knows does nothing', (await mine()).t === 0);
await start('dm', true);
ok('dirty names with ultra violence', await play('Walk of shame'));
await run(3);
ok('and the dirty version', (await mine()).mood === 27);
if (SHOTS) await g.screenshot({ path: SHOTS + '/dirty.jpg', type: 'jpeg' });
for (const n of EMOTES.map((e, i) => i).filter(i => i > 12 && !SHOTS)) {
  await alone();
  await see(n => brawl.happen({ k: 'emote', i: brawl.me, n }), n);
  await run(1.5);
  await see(() => (brawl.V()[brawl.me].k.moodT = 0.3)); // on to the end
  await run(0.6);
}
const z = await mine();
ok('every one of them ends with everything back in place', !!SHOTS || (z.hat && z.feet && !z.flat && z.t === 0), JSON.stringify(z));
await start('games', false);
await run(4);
await alone();
await see(() => brawl.happen({ k: 'emote', i: brawl.me, n: 14 }));
await run(1.5);
if (SHOTS) await g.screenshot({ path: SHOTS + '/games.jpg', type: 'jpeg' });
ok('works in the Flipper Games', (await mine()).mood === 14, JSON.stringify(await mine()));
ok('every picture is there', !lost.some(u => u.includes('tex/')), lost.join());
ok('no script errors', !errs.length, errs.join('\n'));
await b.close();
srv.close();
process.exit(bad ? 1 : 0);
