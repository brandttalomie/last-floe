// Does the camera show what matters? Two counts, both from real games played upright at phone size:
//   Penguin Slide: how many knockouts are on the screen as they happen (live, or in the replay straight after)
//   Downhill Dash: how much of the race your own penguin is off the screen, while steering hard from side to side and on a clean ride
//   BUILD=/folder/with/node_modules CHROME=/path/to/chrome node --experimental-default-type=module tools/tests/cams.mjs
// LOOK=classic measures the older look. KNOCKS=40 sets how many knockouts are enough. Nothing here reaches the public relays.
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
const need = createRequire((process.env.BUILD || process.cwd()) + '/x.js'),
  chrome = need('puppeteer-core'),
  { Aedes } = need('aedes'),
  { WebSocketServer, createWebSocketStream } = need('ws'),
  ROOT = path.resolve(import.meta.dirname, '../..'),
  TYPES = { html: 'text/html', js: 'text/javascript', webp: 'image/webp', png: 'image/png', wasm: 'application/wasm' },
  KNOCKS = +process.env.KNOCKS || 30;
const relay = Aedes.createBroker ? await Aedes.createBroker() : new Aedes();
relay.on('clientError', () => {});
const pipes = http.createServer();
new WebSocketServer({ server: pipes, handleProtocols: () => 'mqtt' }).on('connection', w => {
  const s = createWebSocketStream(w);
  s.on('error', () => {});
  relay.handle(s);
});
await new Promise(r => pipes.listen(0, r));
const site = http.createServer((q, r) => {
  try {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')),
      body = fs.readFileSync(f.startsWith(ROOT) ? f : ROOT);
    r.setHeader('content-type', TYPES[f.split('.').pop()] || 'application/octet-stream');
    r.end(body);
  } catch {
    r.statusCode = 404;
    r.end();
  }
});
await new Promise(r => site.listen(0, r));
const browser = await (chrome.default || chrome).launch({
    executablePath: process.env.CHROME || '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
    protocolTimeout: 900000,
  }),
  errors = [],
  wait = ms => new Promise(r => setTimeout(r, ms));
let bad = 0;
const ok = (what, yes, extra = '') => {
  if (!yes) bad++;
  console.log((yes ? 'ok   ' : 'FAIL ') + what + '  ' + extra);
};
async function phone(set) {
  const g = await (await browser.createBrowserContext()).newPage();
  g.on('pageerror', e => errors.push(e.message));
  await g.setViewport({ width: 390, height: 844, deviceScaleFactor: 0.5, isMobile: true, hasTouch: true });
  await g.evaluateOnNewDocument(
    (relay, keep) => {
      if (location.protocol === 'about:') return;
      window.__relays = [relay];
      for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'readPixels']) WebGL2RenderingContext.prototype[k] = () => {};
      for (const k in keep) localStorage.setItem(k, keep[k]);
      window.__in = p => !!p && p[0] > 0 && p[0] < 1 && p[1] > 0 && p[1] < 1;
    },
    `ws://localhost:${pipes.address().port}`,
    {
      'lf-nick': 'Vera',
      'lf-nocount': '1',
      'lf-record': '{"slide":{"p":9,"w":1},"dash":{"p":9,"w":1},"brawl":{"p":9,"w":1}}',
      'lf-set5': JSON.stringify(set),
      ...(process.env.LOOK ? { 'lf-look': process.env.LOOK } : {}),
    },
  );
  await g.goto(`http://localhost:${site.address().port}/index.html`);
  await g.waitForFunction("document.body.classList.contains('on')", { timeout: 150000, polling: 200 });
  await wait(600);
  await g.evaluate(() => document.getElementById('bSolo').click());
  await g.waitForFunction("window.__lf.g?.ph==='lobby'", { timeout: 60000 });
  await g.evaluate(() => document.getElementById('bStart').click());
  return g;
}
const only = process.env.ONLY;
if (only !== 'dash') {
  const g = await phone({ game: 0 });
  await g.evaluate(() => {
    const K = (window.__k = { all: 0, live: 0, either: 0, mine: 0, mineSeen: 0, list: [] });
    let was = [],
      open = [];
    (function look() {
      requestAnimationFrame(look);
      const L = window.__lf,
        pens = L.pens;
      if (!pens?.length || !L.g) return;
      const rep = L.view.mode === 'replay';
      // how far the camera (js/frame.js) is from the nearest of your own
      const own = L.view.track?.slide && L.g.P ? pens.filter((p, i) => L.g.P[i]?.[0] === L.g.pl.findIndex(q => q.id === L.pid) && !p.dead) : [];
      if (own.length && L.view.mode === 'slide') (K.d ||= []).push(Math.min(...own.map(p => Math.hypot(p.x - L.view.track.p[0], (p.y || 0) - L.view.track.p[1], p.z - L.view.track.p[2]))));
      if (rep) {
        for (const o of open) if (!o.rep && o.p === pens[o.i] && o.p.dead && __in(L.spot(o.p))) (o.rep = 1), K.either++;
        was = pens.map(p => [p, p.dead]);
        return;
      }
      pens.forEach((p, i) => {
        const old = was[i];
        if (old && old[0] === p && !old[1] && p.dead && L.g.ph !== 'lobby') {
          const s = L.spot(p),
            yes = __in(s);
          K.all++;
          if (yes) K.live++, K.either++;
          else open.push({ p, i });
          K.list.push([L.g.ph, s && s.map(v => +v.toFixed(2)), yes, L.view.mode, !!L.sim, 'map ' + L.g.set.map, L.view.track && L.view.track.p?.map(v => +v.toFixed(1)).join()]);
        }
      });
      was = pens.map(p => [p, p.dead]);
    })();
    setInterval(() => {
      const on = id => document.getElementById(id)?.checkVisibility();
      if (on('bLock') && document.getElementById('bLock').getAttribute('aria-disabled') !== 'true') document.getElementById('bLock').click();
      if (on('bAgain')) document.getElementById('bAgain').click();
    }, 400);
  });
  const t0 = Date.now();
  let k;
  do {
    await wait(5000);
    k = await g.evaluate(() => window.__k);
  } while (k.all < KNOCKS && Date.now() - t0 < 9e5);
  console.log('missed live:', JSON.stringify(k.list.filter(x => !x[2])));
  const D = (k.d || []).sort((a, b) => a - b);
  console.log(`how far off the camera sits: usually ${D[D.length >> 1]?.toFixed(1)}, a tenth of the time over ${D[Math.floor(D.length * 0.9)]?.toFixed(1)}`);
  ok('enough knockouts to judge', k.all >= KNOCKS, `${k.all}`);
  ok('Penguin Slide shows at least 95% of knockouts as they happen', k.live >= k.all * 0.95, `${k.live} of ${k.all} live, ${k.either} with the replay`);
  await g.close();
}
if (only !== 'slide') {
  for (const how of ['side to side', 'clean ride', 'carried by the avalanche']) {
    const g = await phone({ game: 2, cup: 1 });
    await g.waitForFunction("window.__lf.g?.ph==='race'", { timeout: 60000 });
    const me = await g.evaluate(how => {
      const hard = how === 'side to side';
      const L = window.__lf,
        me = L.g.pl.findIndex(p => p.id === L.pid),
        K = (window.__r = { all: 0, off: 0, n: 0, worst: [0.5, 0.5] });
      if (!hard) window.__auto = true;
      let last = performance.now();
      // the avalanche only comes now and then, so here it is made to take you three times on the way down
      const due = how === 'carried by the avalanche' ? [300, 600, 900] : [];
      (function look() {
        requestAnimationFrame(look);
        const t = performance.now(),
          dt = (t - last) / 1000;
        last = t;
        const r = L.race()[me];
        if (L.g?.ph !== 'race' || !r || r.fin || !(r.s > 5) || L.view.mode !== 'race') return;
        if (r.s > due[0] && !(r.tum > 0) && !(r.sled > 0)) due.shift(), (r.swept = 1.8), (r.tum = 0.3), (r.inv = 0), (r.dr = 0);
        if (how === 'carried by the avalanche' && !(r.swept > 0)) return;
        const s = L.spot(L.racePen(me));
        K.all += dt;
        K.n++;
        if (!__in(s)) {
          K.off += dt;
          (K.why ||= []).push([+r.s.toFixed(0), s && s.map(v => +v.toFixed(2)), 'up ' + r.a.toFixed(1), 'speed ' + r.v.toFixed(0), 'tumbling ' + (r.tum > 0 ? r.gag || 'yes' : 0), 'side ' + r.x.toFixed(1), r.ride ? 'riding' : '', r.swept > 0 ? 'swept' : '']);
        }
        if (s && Math.abs(s[0] - 0.5) > Math.abs(K.worst[0] - 0.5)) K.worst = s;
      })();
      return me;
    }, how);
    const t0 = Date.now();
    let key = 'ArrowLeft';
    while (Date.now() - t0 < 150000 && (await g.evaluate(me => window.__lf.g?.ph === 'race' && !window.__lf.race()[me]?.fin, me))) {
      if (how === 'side to side') {
        await g.keyboard.down(key);
        await wait(1100);
        await g.keyboard.up(key);
        key = key === 'ArrowLeft' ? 'ArrowRight' : 'ArrowLeft';
      } else await wait(1000);
    }
    const k = await g.evaluate(() => window.__r);
    if (k.why) console.log('off the screen:', k.why.filter((_, i) => i % 12 === 0).map(x => x.filter(Boolean).join(' ')).join('\n  '));
    ok(
      `Downhill Dash keeps you in the picture, ${how}`,
      k.all > (how === 'carried by the avalanche' ? 3 : 15) && k.off < k.all * 0.02,
      `off screen ${((k.off / k.all) * 100).toFixed(1)}% of ${k.all.toFixed(0)} s, ${(k.n / k.all).toFixed(0)} looks a second, furthest at ${k.worst.map(v => v.toFixed(2))}`,
    );
    await g.close();
  }
}
ok('no errors', !errors.length, errors.slice(0, 3).join(' / '));
console.log(bad ? `${bad} failed` : 'all good');
await browser.close();
process.exit(bad ? 1 : 0);
