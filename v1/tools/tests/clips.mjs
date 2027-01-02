// The films people send (js/clip.js): Downhill Dash makes one of your own wipeout, it says where to play on the film itself, and it never shows a room.
//   BUILD=/folder/with/node_modules CHROME=/path/to/chrome SHOTS=/dir node --experimental-default-type=module tools/tests/clips.mjs
// Draws for real, so it is slow. SHOTS keeps the film and pictures of it. Nothing here reaches the public relays.
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
const need = createRequire((process.env.BUILD || process.cwd()) + '/x.js'),
  chrome = need('puppeteer-core'),
  ROOT = path.resolve(import.meta.dirname, '../..'),
  SHOTS = process.env.SHOTS,
  TYPES = { html: 'text/html', js: 'text/javascript', webp: 'image/webp', png: 'image/png', wasm: 'application/wasm' };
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
const g = await browser.newPage();
g.on('pageerror', e => errors.push(e.message));
await g.setViewport({ width: 390, height: 844, deviceScaleFactor: 0.6, isMobile: true, hasTouch: true });
await g.evaluateOnNewDocument(() => {
  window.__relays = ['ws://localhost:1'];
  const keep = { 'lf-nick': 'Vera', 'lf-nocount': '1', 'lf-record': '{"slide":{"p":9,"w":1},"dash":{"p":9,"w":1},"brawl":{"p":9,"w":1}}', 'lf-set5': '{"game":2,"cup":1}' };
  for (const k in keep) localStorage.setItem(k, keep[k]);
  window.__said = [];
  const say = CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText = function (s, ...a) {
    if (this.canvas.width === 540 || this.canvas.width === 960) __said.includes(s) || __said.push(s);
    return say.call(this, s, ...a);
  };
  navigator.canShare = () => true;
  navigator.share = async d => {
    const b = new Uint8Array(await d.files[0].arrayBuffer());
    let t = '';
    for (let i = 0; i < b.length; i += 8192) t += String.fromCharCode(...b.subarray(i, i + 8192));
    window.__shared = { text: d.text, type: d.files[0].type, size: b.length, b64: btoa(t) };
  };
});
const at = `localhost:${site.address().port}`;
await g.goto(`http://${at}/index.html`);
await g.waitForFunction("document.body.classList.contains('on')", { timeout: 200000, polling: 300 });
await g.evaluate(() => document.getElementById('bSolo').click());
await g.waitForFunction("window.__lf.g?.ph==='lobby'", { timeout: 60000 });
await g.evaluate(() => document.getElementById('bStart').click());
await g.waitForFunction("window.__lf.g?.ph==='race'", { timeout: 60000 });
ok('nothing to share before a wipeout', await g.evaluate(() => document.getElementById('bClip2').hidden));
await g.evaluate(() => {
  window.__auto = true;
  const L = window.__lf,
    me = L.g.pl.findIndex(p => p.id === L.pid);
  window.__hurt = false;
  setInterval(() => {
    // into a tree: what K.hurt() in js/course.js does
    const r = L.race()[me];
    if (window.__hurt || !r || !(r.s > 150) || r.tum > 0 || r.a > 0) return;
    L.stats.level = 2; // this computer draws like a phone that is struggling, and those don't film
    Object.assign(r, { tum: 1.2, full: 1.2, gag: 1, a: 0, inv: 2.7, boost: 0, v: r.v * 0.3 });
    r.ev.push({ k: 'crash', n: 0, why: 'tree' });
    window.__hurt = true;
  }, 50);
});
const t0 = Date.now();
while (Date.now() - t0 < 6e5 && !(await g.evaluate(() => window.__lf.g.ph === 'over' && !document.getElementById('res').hidden))) await wait(1500);
await wait(3000);
ok('the results offer the wipeout', await g.evaluate(() => document.getElementById('bClip2').checkVisibility()));
if (SHOTS) await g.screenshot({ path: `${SHOTS}/results.png` });
await g.evaluate(() => document.getElementById('bClip2').click());
await g.waitForFunction('window.__shared', { timeout: 20000 });
const s = await g.evaluate(() => window.__shared),
  said = await g.evaluate(() => window.__said);
if (SHOTS) fs.writeFileSync(`${SHOTS}/wipeout.${s.type.split('/')[1]}`, Buffer.from(s.b64, 'base64'));
ok('it is a film, with the way in', s.size > 20000 && s.type.startsWith('video/') && /^Vera .* in Pen Island\. Your turn: http/.test(s.text), `${s.type} ${s.size} ${s.text}`);
ok('the film says where to play', said.some(x => x === at), said.join(' | '));
ok('and never a room', !said.some(x => x.includes('#')));
ok('no errors', !errors.length, errors.slice(0, 3).join(' / '));
console.log(bad ? `${bad} failed` : 'all good');
await browser.close();
process.exit(bad ? 1 : 0);
