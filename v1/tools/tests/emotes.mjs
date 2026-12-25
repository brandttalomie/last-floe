// Every emote, on two phones at once.  BUILD=/folder/with/node_modules node tools/tests/emotes.mjs   (SHOTS=/folder saves pictures)
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { EMOTES } from '../../js/config.js';
const need = createRequire((process.env.BUILD || process.cwd()) + '/x.js'),
  chrome = need('puppeteer-core'),
  { Aedes } = need('aedes'),
  { WebSocketServer, createWebSocketStream } = need('ws');
const ROOT = path.resolve(import.meta.dirname, '../..'),
  TYPES = { html: 'text/html', js: 'text/javascript', webp: 'image/webp' },
  SHOTS = process.env.SHOTS;
const relay = Aedes.createBroker ? await Aedes.createBroker() : new Aedes();
relay.on('clientError', () => {});
const pipes = http.createServer();
new WebSocketServer({ server: pipes, handleProtocols: () => 'mqtt' }).on('connection', w => {
  const s = createWebSocketStream(w);
  s.on('error', () => {});
  relay.handle(s);
});
await new Promise(r => pipes.listen(0, r));
const lost = new Set(),
  site = http.createServer((q, r) => {
    const n = decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html');
    try {
      const body = fs.readFileSync(path.join(ROOT, n));
      r.setHeader('content-type', TYPES[n.split('.').pop()] || 'application/octet-stream');
      r.end(body);
    } catch {
      lost.add(n);
      r.statusCode = 404;
      r.end();
    }
  });
await new Promise(r => site.listen(0, r));
const browser = await (chrome.default || chrome).launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  protocolTimeout: 300000,
});
let bad = 0;
const errors = [],
  wait = ms => new Promise(r => setTimeout(r, ms)),
  ok = (what, yes, extra = '') => {
    if (!yes) bad++;
    console.log((yes ? 'ok   ' : 'FAIL ') + what, yes ? '' : extra);
  };
async function phone(name) {
  const g = await (await browser.createBrowserContext()).newPage();
  g.on('pageerror', e => errors.push(name + ': ' + e.message + (e.stack || '').slice(0, 200)));
  await g.setViewport({ width: 390, height: 664, deviceScaleFactor: SHOTS ? 1.5 : 0.6, isMobile: true, hasTouch: true });
  await g.evaluateOnNewDocument(
    (relay, name, own, draw) => {
      if (location.protocol === 'about:') return;
      window.__relays = [relay];
      if (!draw)
        for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'readPixels'])
          WebGL2RenderingContext.prototype[k] = () => {};
      localStorage.setItem('lf-nick', name);
      localStorage.setItem('lf-own', own);
      localStorage.setItem('lf-gfx', 'smooth');
      localStorage.setItem(
        'lf-fit',
        JSON.stringify(
          name === 'Ann'
            ? { h: 'driver', p: 'seat', x: 'tp', e: 'googly', sh: 'heels', c: 1 }
            : { h: 'lights', p: 'shame', x: 'kickme', e: 'laser', sh: 'clown', c: 3 },
        ),
      );
    },
    `ws://localhost:${pipes.address().port}`,
    name,
    JSON.stringify(EMOTES.map(e => 'd:' + e[0])),
    !!SHOTS,
  );
  const see = f => g.evaluate(f),
    on = f => g.waitForFunction(f, { timeout: 90000, polling: 200 });
  return { g, see, on, tap: id => see(`document.getElementById('${id}').click()`) };
}
const A = await phone('Ann'),
  B = await phone('Bob'),
  url = `http://localhost:${site.address().port}/index.html`;
await A.g.goto(url);
await A.on("document.body.classList.contains('on')");
await A.tap('bCreate');
await A.on("!document.getElementById('lobby').hidden");
const code = await A.see("document.getElementById('lcode').innerText");
await B.g.goto(url + '#' + code);
await B.on("document.body.classList.contains('on')");
await B.tap('bInvite');
await B.on('window.__lf.g?.pl.filter(p=>!p.b).length===2');
await wait(2500);
for (const [p, n] of [
  [A, 'Bob'],
  [B, 'Ann'],
]) {
  const w = await p.see(`(p=>[p.h,p.p,p.x,p.e,p.sh].join())(__lf.g.pl.find(p=>p.n==='${n}'))`);
  ok(`${n}'s whole outfit reaches the other phone`, w === (n === 'Ann' ? 'driver,seat,tp,googly,heels' : 'lights,shame,kickme,laser,clown'), w);
}
ok('every emote is in the tray', (await A.see("document.querySelectorAll('#tray>button>img').length")) === EMOTES.length);
// who is doing what, as seen by a phone
const mood = (p, who) => p.see(`__lf.moods()['${who}']`);
for (let i = 0; i < EMOTES.length; i++) {
  await A.see(`document.querySelectorAll('#tray>button')[${i}].click()`);
  await wait(900);
  const [a, b] = [await mood(A, 'Ann'), await mood(B, 'Ann')],
    want = i === 13 ? 90 : i >= 18 && i <= 27 ? i + 100 : i; // the clean twins
  ok(`${EMOTES[i][0]} plays on both phones`, a?.[0] === want && b?.[0] === want && a[1] > 0 && b[1] > 0, JSON.stringify([a, b]));
  if (SHOTS && i > 13) {
    await wait([1100, 700, 300, 600][i - 14] ?? 1500);
    await A.g.screenshot({ path: `${SHOTS}/emote${i}.jpg`, type: 'jpeg', quality: 90 });
    await wait([3600, 3400, 0, 0][i - 14] ?? 0);
    if (i < 16) await A.g.screenshot({ path: `${SHOTS}/emote${i}b.jpg`, type: 'jpeg', quality: 90 });
  }
}
// with ultra violence on, both phones switch to the dirty ones, and the buttons say so
await A.see("document.getElementById('bUV').click()");
await wait(2500);
for (const i of [13, 18, 22, 26, 27]) {
  await A.see(`document.querySelectorAll('#tray>button')[${i}].click()`);
  await wait(1200);
  const [a, b] = [await mood(A, 'Ann'), await mood(B, 'Ann')],
    says = await A.see(`document.querySelectorAll('#tray>button')[${i}].innerText`);
  ok(`${EMOTES[i][0]}, the dirty one`, a?.[0] === i && b?.[0] === i && says.trim() === EMOTES[i][0], JSON.stringify([a, b, says]));
}
await wait(7000);
ok('and every picture is there', ![...lost].some(n => n.startsWith('/tex/')), [...lost].join());
ok('no script errors', !errors.length, errors.join('\n'));
await browser.close();
process.exit(bad ? 1 : 0);
