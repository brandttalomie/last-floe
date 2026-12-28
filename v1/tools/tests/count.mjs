// The four counts (js/count.js), from a player's phone to the owner's dashboard, and the clips (js/clip.js).
//   BUILD=/folder/with/node_modules CHROME=/path/to/chrome node --experimental-default-type=module tools/tests/count.mjs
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
const left = new Map(); // what the relay is holding
relay.on('publish', p => p.topic.startsWith('last-floe/count/') && (p.payload.length ? left.set(p.topic, JSON.parse(p.payload)) : left.delete(p.topic)));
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
      navigator.canShare = () => true;
      navigator.share = async d => void (window.__shared = { text: d.text, size: d.files?.[0].size, type: d.files?.[0].type });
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
    page: async p => {
      await g.goto(URL0.replace('index.html', p));
      await wait(1500);
    },
    open: async (hash = '') => {
      await g.goto('about:blank');
      await g.goto(URL0 + hash);
      await on("document.body.classList.contains('on')");
      await wait(600);
    },
    close: () => g.close(),
  };
}
const admin = fs.readFileSync(path.join(ROOT, 'js/shelf.js'), 'utf8'),
  print = k => new RegExp(k + "\\s*=\\s*'([0-9a-f]+)'").exec(admin)[1];
{
  const p = await phone();
  await p.open();
  await wait(1200);
  const id = await p.see("JSON.parse(localStorage['lf-count']).i"),
    mine = () => left.get('last-floe/count/v1/' + id);
  ok('opening the game is counted', mine() && !mine().f && !mine().j && !mine().b, JSON.stringify(mine()));
  ok('with nothing else in it', Object.keys(mine()).sort().join() === 'b,f,j,o', JSON.stringify(mine()));
  await p.tap('bCreate');
  for (let i = 0; i < 700 && !(await p.see("document.getElementById('bAgain').checkVisibility()")); i++) {
    await wait(300);
    // the replay is left to run: that is what gets filmed
    await p.see("(()=>{const b=document.getElementById('bLock');if(b.checkVisibility()&&b.getAttribute('aria-disabled')!=='true')b.click()})()");
  }
  await wait(1500);
  ok('finishing one is counted', mine().f === 1);
  await p.on("document.getElementById('bClip').checkVisibility()");
  await p.tap('bClip');
  await p.on('window.__shared');
  const s = await p.see('window.__shared');
  ok('a knockout can be shared as a video, with the way in', s.size > 1000 && s.type.startsWith('video/') && / in Pen Island\. Your turn: http/.test(s.text), JSON.stringify(s));
  await p.see("(()=>{const c=JSON.parse(localStorage['lf-count']);c.o=20261220;localStorage['lf-count']=JSON.stringify(c)})()");
  await p.open();
  await wait(1200);
  ok('coming back another day is counted', mine().b === 1);
  // the owner adds them up
  const o = await phone({ 'lf-admin': print('ADMIN'), 'lf-tester': print('TESTER'), 'lf-tkey': btoa('x'.repeat(56)), 'lf-okey': btoa('y'.repeat(56)), 'lf-nick': 'Owner' });
  relay.publish({ topic: 'last-floe/count/v1/0123456789abcdef', payload: Buffer.from('{"o":20261227,"f":0,"j":1,"b":0}'), qos: 0, retain: true }, () => {});
  relay.publish({ topic: 'last-floe/count/v1/nonsense', payload: Buffer.from('{"o":1}'), qos: 0, retain: true }, () => {});
  await o.page('admin.html');
  await o.on("document.getElementById('players')?.innerText.includes('2 of 2')||document.getElementById('players')?.innerText.includes('1 of 2')");
  const rows = await o.see("[...document.querySelectorAll('#players b')].map(b=>b.textContent).join('|')");
  ok('the dashboard adds them up', rows === '2|1 of 2|1 of 2|1 of 2', rows);
  await o.open();
  await wait(1200);
  ok('the owner is not counted', !(await o.see("localStorage['lf-count']")));
  await o.close();
  await p.page('privacy.html');
  await p.tap('cnt');
  await p.open();
  await wait(1200);
  ok('switching it off takes it all back', !mine() && !(await p.see("localStorage['lf-count']")));
  await p.close();
}
{
  const a = await phone({ 'lf-nick': 'Vera', 'lf-record': '{"slide":{"p":3,"w":1}}' }),
    b = await phone();
  await a.open();
  await a.tap('bCreate');
  await a.on("window.__lf.g?.ph==='lobby'");
  await wait(1500);
  await b.open('#' + (await a.says('lcode')));
  await b.tap('bInvite');
  await b.see("document.querySelector('#ask')?.requestSubmit()");
  await b.on("window.__lf.g?.ph==='lobby'");
  await wait(1500);
  ok('playing with a friend is counted on both phones', [...left.values()].filter(c => c && c.j).length === 3, JSON.stringify([...left.values()]));
  await b.close();
  await a.close();
}
ok('no errors on any phone', !errors.length, errors.slice(0, 3).join(' / '));
console.log(bad ? `${bad} failed` : 'all good');
await browser.close();
process.exit(bad ? 1 : 0);
