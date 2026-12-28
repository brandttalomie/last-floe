// Somebody's first few minutes: one tap to a game, an easy one, the free hat, and everything back to normal afterwards. And
// links: who sent it, a room nobody is in, and the longer first turn when somebody new is playing.
//   BUILD=/folder/with/node_modules CHROME=/path/to/chrome node --experimental-default-type=module tools/tests/first.mjs
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
const need = createRequire((process.env.BUILD || process.cwd()) + '/x.js'),
  chrome = need('puppeteer-core'),
  { Aedes } = need('aedes'),
  { WebSocketServer, createWebSocketStream } = need('ws'),
  ROOT = path.resolve(import.meta.dirname, '../..'),
  TYPES = { html: 'text/html', js: 'text/javascript', webp: 'image/webp', png: 'image/png' };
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
const URL0 = `http://localhost:${site.address().port}/index.html`,
  browser = await (chrome.default || chrome).launch({
    executablePath: process.env.CHROME || '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
    protocolTimeout: 300000,
  }),
  errors = [];
let bad = 0;
const ok = (what, yes, extra = '') => {
    if (!yes) bad++;
    console.log((yes ? 'ok   ' : 'FAIL ') + what + (yes ? '' : '  ' + extra));
  },
  wait = ms => new Promise(r => setTimeout(r, ms));
async function phone(keep = {}) {
  const g = await (await browser.createBrowserContext()).newPage();
  g.on('pageerror', e => errors.push(e.message));
  await g.setViewport({ width: 390, height: 664, deviceScaleFactor: 0.6, isMobile: true, hasTouch: true });
  await g.evaluateOnNewDocument(
    (relay, keep) => {
      if (location.protocol === 'about:') return;
      window.__relays = [relay];
      for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'readPixels']) WebGL2RenderingContext.prototype[k] = () => {};
      if (localStorage.getItem('test-phone')) return;
      localStorage.setItem('test-phone', '1');
      for (const k in keep) localStorage.setItem(k, keep[k]);
    },
    `ws://localhost:${pipes.address().port}`,
    keep,
  );
  const see = f => g.evaluate(f),
    on = f => g.waitForFunction(f, { timeout: 150000, polling: 200 });
  return {
    see,
    on,
    tap: id => g.evaluate(id => document.getElementById(id).click(), id),
    says: id => g.evaluate(id => document.getElementById(id).innerText.replace(/\n/g, ' '), id),
    url: () => g.url(),
    open: async (hash = '') => {
      await g.goto('about:blank');
      await g.goto(URL0 + hash);
      await on("document.body.classList.contains('on')");
      await wait(600);
    },
    close: () => g.close(),
  };
}
const SETS = '(({lvl,pow,seal,cup,mtn,win})=>[lvl,pow,seal,cup,mtn,win].join())(window.__lf.g.set)',
  OLD = { 'lf-nick': 'Vera', 'lf-record': '{"slide":{"p":3,"w":1},"dash":{"p":1,"w":0},"brawl":{"p":1,"w":0}}', 'lf-wins': '1' },
  finish = async p => {
    // sit still until the bots have settled it
    for (let i = 0; i < 400; i++) {
      await wait(400);
      if (await p.see("document.getElementById('bAgain').checkVisibility()")) return;
      await p.see("(()=>{const b=document.getElementById('bLock');if(b.checkVisibility()&&b.getAttribute('aria-disabled')!=='true')b.click();const r=document.getElementById('rep');if(r.checkVisibility())r.click()})()");
    }
  };
{
  const p = await phone();
  await p.open();
  ok('a new player sees Play with bots, and friends beside it', (await p.says('bCreate')).includes('with bots') && (await p.says('bSolo')) === 'With friends');
  await p.tap('bCreate');
  await p.on("window.__lf.g?.ph==='aim'");
  await wait(500);
  ok('one tap starts a game without asking for a name', !(await p.see("!!document.getElementById('ask')")));
  ok('it is an easy one', (await p.see(SETS)) === '0,0,0,4,0,2', await p.see(SETS));
  ok('it says how to win', (await p.says('banH')).includes('into the sea'), await p.says('banH'));
  await finish(p);
  ok('the results say where you came', /You came|You win/.test((await p.says('banP')) + (await p.says('banH'))), await p.says('banP'));
  ok('the free hat is owned and worn', await p.see("JSON.parse(localStorage['lf-own']).includes('h:duck')&&JSON.parse(localStorage['lf-fit']).h==='duck'"));
  ok('and friends are offered', await p.see("document.getElementById('bPals').checkVisibility()"));
  await p.tap('bAgain');
  await p.on("window.__lf.g?.ph==='aim'");
  await wait(500);
  ok('the second game has the usual settings', (await p.see(SETS)) === '1,1,1,4,0,2', await p.see(SETS));
  ok('and says what the boxes are', (await p.says('banH')).includes('mystery'), await p.says('banH'));
  await p.close();
}
{
  const p = await phone(OLD);
  await p.open();
  ok('somebody who has played sees the usual front page', (await p.says('bSolo')) === 'With bots' && !(await p.says('bCreate')).includes('bots'));
  await p.tap('bSolo');
  await p.on("window.__lf.g?.ph==='lobby'");
  await p.tap('bStart');
  await p.on("window.__lf.g?.ph==='aim'");
  await wait(500);
  ok('and gets the usual game', (await p.see(SETS)) === '1,1,1,4,0,2' && !/sea|mystery/.test(await p.says('banH')), await p.see(SETS));
  await p.close();
}
{
  const p = await phone({ 'lf-set5': '{"game":2}' });
  await p.open();
  await p.tap('bCreate');
  await p.on("window.__lf.g?.ph==='race'");
  ok('a first race is one easy run down Avalanche Peak', (await p.see('[window.__lf.g.set.lvl,window.__lf.g.set.cup,window.__lf.g.X.land].join()')) === '0,1,0');
  await p.close();
}
{
  const p = await phone({ 'lf-set5': '{"game":4}' });
  await p.open();
  await p.tap('bCreate');
  await p.on('window.brawl?.s?.drill');
  ok('a first Snowbrawl is an easy Deathmatch with a warm-up', (await p.see('[window.brawl.s.mode,window.brawl.s.skill].join()')) === 'dm,0');
  await p.tap('bSkip');
  await p.on('window.brawl.s.wait<=0&&!window.brawl.s.drill');
  ok('which can be skipped', true);
  await p.close();
}
{
  const a = await phone(OLD),
    b = await phone();
  await a.open();
  await a.tap('bCreate');
  await a.on("window.__lf.g?.ph==='lobby'");
  await wait(1500);
  const code = await a.says('lcode');
  await b.open(`#${code}.0.Vera`);
  ok('an invite says who sent it', (await b.says('netmsg')) === 'Vera invited you to play Penguin Slide', await b.says('netmsg'));
  await b.tap('bInvite');
  await b.see("document.querySelector('#ask form, #ask')?.requestSubmit()");
  await b.on("window.__lf.g?.ph==='lobby'");
  ok('and leads to that room', (await b.see('window.__lf.g.pl.length')) === 2);
  await a.on('window.__lf.g.pl.length===2');
  await a.tap('bStart');
  await b.on("window.__lf.g?.ph==='aim'");
  await wait(700);
  const s = [+(await a.says('clock')), +(await b.says('clock'))];
  ok('the first turn is longer on both phones when somebody is new', s.every(x => x > 20 && x <= 30), s.join());
  ok('the host’s own settings stay', (await a.see(SETS)) === '1,1,1,4,0,2');
  await b.close();
  await a.close();
}
{
  const p = await phone();
  await p.open('#QXZW.0.Vera');
  await p.tap('bInvite');
  await p.see("document.querySelector('#ask')?.requestSubmit()");
  await p.on("document.getElementById('netmsg').innerText.includes('Nobody is in room QXZW')");
  ok('a link to an empty room says so, and stays out of it', !(await p.see('!!window.__lf.g')) && (await p.says('bInvite')) === 'Wait in room QXZW', await p.says('bInvite'));
  ok('with a game against the bots on offer', (await p.says('bCreate')).includes('with bots'), await p.says('bCreate'));
  await p.tap('bInvite');
  await p.on("window.__lf.g?.ph==='lobby'");
  ok('waiting there opens the room', (await p.says('lcode')) === 'QXZW');
  await p.close();
}
{
  globalThis.document = { addEventListener() {} };
  const { invited } = await import('../../js/first.js');
  ok('old links still work', invited('#abcd')?.code === 'ABCD' && invited('#abcd').by === '');
  ok('a bad link is no link', !invited('#abcde') && !invited('') && invited('#abcd.0.%E0%A4%A')?.by === '');
}
ok('no errors on any phone', !errors.length, errors.slice(0, 3).join(' / '));
console.log(bad ? `${bad} failed` : 'all good');
await browser.close();
process.exit(bad ? 1 : 0);
