// Several real phones (well, browser windows) in one room, over a relay on this machine.
//   BUILD=/folder/with/node_modules node tools/tests/rooms.mjs
// SHOTS=/some/folder also saves pictures of the screens, and is much slower.
// Needs puppeteer-core, aedes and ws in that folder, and Chrome. Run it before publishing: it plays through
// joining, colors, ready, the countdown, sharing the controls, ending a game, passing on the host badge,
// removing someone, a locked room, a full room, Snowbrawl there and back, and the host vanishing.
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
const need = createRequire((process.env.BUILD || process.cwd()) + '/x.js'),
  chrome = need('puppeteer-core'),
  { Aedes } = need('aedes'),
  { WebSocketServer, createWebSocketStream } = need('ws');
const ROOT = path.resolve(import.meta.dirname, '../..'),
  TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', svg: 'image/svg+xml', png: 'image/png' },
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
const site = http.createServer((q, r) => {
  try {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    const body = fs.readFileSync(f.startsWith(ROOT) ? f : ROOT);
    r.setHeader('content-type', TYPES[f.split('.').pop()] || 'application/octet-stream');
    r.end(body);
  } catch {
    r.statusCode = 404;
    r.end();
  }
});
await new Promise(r => site.listen(0, r));
const URL0 = `http://localhost:${site.address().port}/`,
  RELAY = `ws://localhost:${pipes.address().port}`;
const pptr = chrome.default || chrome,
  browser = await pptr.launch({
    executablePath: process.env.CHROME || '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
    protocolTimeout: 300000,
  });
const errors = [];
let bad = 0,
  good = 0;
const ok = (what, yes, extra = '') => {
  yes ? good++ : bad++;
  console.log((yes ? 'ok   ' : 'FAIL ') + what + (yes ? '' : '  ' + extra));
};
const wait = ms => new Promise(r => setTimeout(r, ms));
async function phone(name, c = 6, w = 390, h = 664) {
  const g = await (await browser.createBrowserContext()).newPage();
  g.on('pageerror', e => errors.push(`${name}: ${e.message} ${(e.stack || '').slice(0, 300)}`));
  await g.setViewport({ width: w, height: h, deviceScaleFactor: 0.6, isMobile: true, hasTouch: true });
  await g.evaluateOnNewDocument(
    (relay, name, c, draw) => {
      if (location.protocol === 'about:') return;
      window.__relays = [relay];
      if (!draw)
        for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'readPixels'])
          WebGL2RenderingContext.prototype[k] = () => {}; // rules, not pictures: this makes it many times faster
      if (localStorage.getItem('test-phone')) return;
      localStorage.setItem('test-phone', '1');
      if (name) localStorage.setItem('lf-nick', name);
      localStorage.setItem('lf-gfx', 'smooth');
      localStorage.setItem('lf-fit', JSON.stringify({ h: 'pirate', p: 'stripe', x: 'none', c }));
    },
    RELAY,
    name,
    c,
    !!SHOTS,
  );
  const on = f => g.waitForFunction(f, { timeout: 150000, polling: 300 });
  return {
    g,
    name,
    on,
    tap: id => g.evaluate(id => document.getElementById(id).click(), id),
    says: id => g.evaluate(id => document.getElementById(id).innerText.replace(/\n/g, ' '), id),
    see: f => g.evaluate(f),
    game: i => g.evaluate(i => document.querySelectorAll('#games button')[i].click(), i),
    open: async (hash = '') => {
      await g.goto('about:blank');
      await g.goto(URL0 + 'index.html' + hash);
      await on("document.body.classList.contains('on')");
    },
    row: (who, label) =>
      g.evaluate(
        (who, label) => {
          const li = [...document.querySelectorAll('#pplL li')].find(l => l.innerText.includes(who));
          [...li.querySelectorAll('button')].find(b => b.textContent === label).click();
          document.querySelector('#pplL .sure')?.click();
        },
        who,
        label,
      ),
    shot: n => SHOTS && g.screenshot({ path: `${SHOTS}/${n}.jpg`, type: 'jpeg' }),
  };
}
const LOBBY = "!document.getElementById('lobby').hidden",
  PLAYING = "document.getElementById('lobby').hidden&&!['lobby',undefined].includes(window.__lf.g?.ph)",
  people = n => `window.__lf.g?.pl.filter(p=>!p.b).length===${n}`;
const part = process.argv[2] || 'all',
  run = n => part === 'all' || part === n;

async function room(...names) {
  const all = [];
  let code;
  for (const [i, n] of names.entries()) {
    const p = await phone(n, 6);
    if (!i) {
      await p.open();
      await p.tap('bCreate');
      await p.on(LOBBY);
      code = await p.says('lcode');
    } else {
      await p.open('#' + code);
      await p.tap('bInvite');
    }
    all.push(p);
    await all[0].on(people(i + 1));
  }
  for (const p of all) await p.on(people(names.length));
  await wait(1500);
  return { all, code };
}
const close = all => Promise.all(all.map(p => p.g.browserContext().close()));

if (run('host')) {
  const { all, code } = await room('Brandt', 'Tyler');
  const [A, B] = all;
  ok(
    'two phones never share a color',
    await A.see('new Set(__lf.g.pl.map(p=>p.c)).size===__lf.g.pl.length'),
    await A.see('JSON.stringify(__lf.g.pl)'),
  );
  ok('the guest gets a ready button', /ready/i.test(await B.says('bStart')), await B.says('bStart'));
  await B.tap('bStart');
  await A.on("/Everyone is ready/.test(document.getElementById('bStart').innerText)");
  ok('the host sees who is ready', true);
  await A.shot('ready');
  await B.game(2);
  await wait(1500);
  ok('a guest cannot change the game', (await A.see('__lf.g.set.game')) === 0);
  ok('but it counts as a vote', (await A.see("document.querySelectorAll('#games button')[2].querySelectorAll('.votes i').length")) === 1);
  await A.tap('bPpl');
  await A.tap('tFree');
  await B.on("/^Start/.test(document.getElementById('bStart').innerText)||true");
  await wait(1200);
  await B.game(1);
  await wait(1500);
  ok('with sharing on, the guest can', (await A.see('__lf.g.set.game')) === 1);
  await A.tap('tFree');
  await A.tap('pplX');
  await A.game(0);
  await wait(800);
  await A.tap('bStart');
  await B.on("!document.getElementById('cd').hidden");
  ok('both phones count down', await A.see('!!__lf.g.cd'));
  await B.shot('count');
  await A.tap('bStart');
  await wait(4500);
  ok('the host can stop the countdown', (await A.see('__lf.g.ph')) === 'lobby');
  await A.tap('bStart');
  await B.on(PLAYING);
  ok('the game starts on both', true);
  await wait(1500);
  await A.tap('bMenu');
  await A.tap('bEnd');
  await A.tap('bEnd');
  await B.on(LOBBY);
  ok('ending it brings everybody back', true);
  await wait(1500);
  await A.tap('bPpl');
  await A.row('Tyler', 'Make host');
  await B.on('__lf.g.boss===__lf.pid');
  ok('the host badge can be passed on', true);
  await wait(1500);
  await B.tap('bPpl');
  await B.row('Brandt', 'Remove');
  await A.on("!document.getElementById('home').hidden");
  ok('a removed player goes to the front page', true);
  await wait(4000);
  await A.see("sessionStorage.clear();localStorage.setItem('lf-nick','Sneaky')"); // same phone, new tab, new name
  await A.open('#' + code);
  await A.tap('bInvite');
  await wait(8000);
  ok('and cannot get back in from a new tab', await B.see(people(1)), await B.says('pplL'));
  await B.tap('tLock');
  await wait(800);
  const C = await phone('Mia');
  await C.open('#' + code);
  await C.tap('bInvite');
  await wait(7000);
  ok('nobody new gets into a locked room', await B.see(people(1)), await B.says('pplL'));
  await close([A, B, C]);
}
if (run('name')) {
  const A = await phone('');
  await A.open();
  await A.tap('bCreate');
  await A.on("document.getElementById('ask')");
  ok('a new player is asked for a name', true);
  await A.see("document.querySelector('#ask input').value='Pip';document.querySelector('#ask button').click()");
  await A.on(LOBBY);
  ok('and it is used', (await A.see('__lf.g.pl[0].n')) === 'Pip');
  await close([A]);
}
if (run('full')) {
  const { all, code } = await room('Ann', 'Ben', 'Cat', 'Dan', 'Eve', 'Fin');
  const G = await phone('Gus');
  await G.open('#' + code);
  await G.tap('bInvite');
  await G.on(LOBBY);
  await wait(2000);
  ok('a seventh phone watches a full room', /Watching/.test(await G.says('bStart')), await G.says('bStart'));
  ok('six different colors', await all[0].see('new Set(__lf.g.pl.map(p=>p.c)).size===6'));
  await G.shot('watch');
  await all[0].tap('bStart');
  await G.on(PLAYING);
  ok('and sees the game', true);
  await wait(4000);
  await G.shot('watch2');
  await all[3].tap('bLeave').catch(() => {});
  await close([...all, G]);
}
if (run('brawl')) {
  const { all } = await room('Brandt', 'Tyler');
  const [A, B] = all;
  await A.game(4);
  await wait(1000);
  await A.see("[...document.querySelectorAll('#modes button')].find(b=>/Deathmatch/.test(b.textContent)).click()");
  await wait(1000);
  await A.tap('bStart');
  for (const p of all) await p.on("location.pathname.endsWith('brawl.html')&&window.brawl?.G?.slots.filter(Boolean).length===2");
  await B.on("window.brawl.s?.mode&&document.getElementById('menu').hidden");
  ok('Snowbrawl starts by itself in the mode the host chose', (await B.see('brawl.s.mode')) !== 'games', await B.see('brawl.s.mode'));
  await wait(4000);
  await A.tap('bPause');
  await A.tap('bEnd');
  await wait(2500);
  await A.tap('bLeave');
  for (const p of all) await p.on("!location.pathname.endsWith('brawl.html')&&document.body.classList.contains('on')");
  for (const p of all) await p.on(people(2));
  await wait(3000);
  ok('the whole room comes home together', (await A.see('__lf.g.boss===__lf.pid')) && (await B.see(LOBBY)));
  await A.g.browserContext().close();
  await B.on('__lf.g.boss===__lf.pid');
  ok('if the host vanishes, the next player takes over', true);
  await close([B]);
}
if (run('games')) {
  const { all } = await room('Brandt', 'Tyler');
  const [A, B] = all;
  for (const [i, n] of [
    [1, 'Crazy Eights'],
    [2, 'Downhill Dash'],
    [3, 'Penguin Party'],
  ]) {
    await A.game(i);
    await wait(1200);
    await A.tap('bStart');
    await B.on(PLAYING);
    await wait(9000);
    await B.shot('play' + i);
    await A.tap('bMenu');
    await A.tap('bEnd');
    await A.tap('bEnd');
    await B.on(LOBBY);
    ok(`${n} starts, runs and ends for both`, true);
    await wait(1500);
  }
  await close(all);
}
ok('no script errors', !errors.length, [...new Set(errors)].slice(0, 5).join('\n'));
console.log(`${good} passed, ${bad} failed`);
await browser.close();
process.exit(bad ? 1 : 0);
