// The dashboard's Completed sections: a repaired note moves by itself, once, and the owner always has the last word.
// Run: BUILD=/dir/with/node_modules node tools/tests/dashdone.mjs   (SHOTS=/some/folder saves pictures)
import { createRequire } from 'module';
import { createHash } from 'crypto';
import http from 'http';
import fs from 'fs';
const p = createRequire((process.env.BUILD || process.cwd()) + '/x.js')('puppeteer-core'),
  root = new URL('../../', import.meta.url).pathname,
  TYPE = { html: 'text/html', js: 'text/javascript', json: 'application/json', woff2: 'font/woff2' },
  T0 = Date.now(),
  h = (g, x) =>
    createHash('sha256')
      .update(g + '|' + x.replace(/\s+/g, ' ').trim().toLowerCase())
      .digest('hex')
      .slice(0, 24);
let fixed = [];
const srv = http
  .createServer((q, r) => {
    const u = q.url.split('?')[0];
    try {
      r.setHeader('content-type', TYPE[u.split('.').pop()] || 'application/octet-stream');
      r.end(u === '/fixed.json' ? JSON.stringify(fixed) : fs.readFileSync(root + u));
    } catch {
      r.statusCode = 404;
      r.end();
    }
  })
  .listen(0);
let bad = 0;
const ok = (m, c, x = '') => (c || bad++, console.log(c ? 'ok  ' : 'FAIL', m, c ? '' : x));
const b = await p.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] }),
  g = await b.newPage(),
  errs = [],
  S = fs.readFileSync(root + 'js/shelf.js', 'utf8'),
  key = Buffer.from(crypto.getRandomValues(new Uint8Array(56))).toString('base64'),
  note = (id, g, x, at, o = {}) => ({
    id,
    d: 'tyler12345',
    n: 'Pen Guin',
    k: 'Bug',
    p: 'iPhone',
    w: '',
    v: 0,
    i: '',
    seen: 1,
    g,
    x,
    at,
    u: at,
    ...o,
  });
g.on('pageerror', e => errs.push(e.message));
await g.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await g.evaluateOnNewDocument(
  (adm, tst, key, L) => {
    window.__relays = ['ws://localhost:9'];
    if (localStorage.getItem('lf-okey')) return;
    for (const [k, v] of Object.entries({
      'lf-admin': adm,
      'lf-tester': tst,
      'lf-okey': key,
      'lf-tkey': key,
      'lf-tcode': 'x',
      'lf-notes': JSON.stringify(L),
    }))
      localStorage.setItem(k, v);
  },
  /ADMIN = '(\w+)'/.exec(S)[1],
  /TESTER = '(\w+)'/.exec(S)[1],
  key,
  [
    note('a', 'Snowbrawl', 'I’m stuck  in\nthe wall', T0 - 9e6),
    note('b', 'Snowbrawl', 'More maps please', T0 - 8e6, { k: 'Idea' }),
    note('c', 'Snowbrawl', 'I’m stuck in the wall', T0 + 9e6), // written after the repair: a new problem
    note('d', 'Penguin Party', 'Old one', T0 - 7e6, { s: 2, da: T0 - 6e6 }),
    { ...note('t1', '', 'Buy fish', T0 - 5e6), k: 'To do', done: 1 },
    { ...note('t2', '', 'Call Tyler', T0 - 5e6), k: 'To do' },
    note('x1', 'Snowbrawl', 'Boom is not a function', T0 - 4e6, { k: 'Crash', s: 2 }),
  ],
);
fixed = [{ h: h('Snowbrawl', 'I’m stuck in the wall'), at: T0, w: 'Walls let go now' }];
const open = async () => {
    await g.goto(`http://localhost:${srv.address().port}/admin.html`);
    await g.waitForSelector('main');
    await new Promise(r => setTimeout(r, 900));
  },
  tap = q => g.evaluate(q => document.querySelector(q).click(), q),
  rows = q => g.evaluate(q => [...document.querySelectorAll(q)].map(e => e.innerText.replace(/\s+/g, ' ')), q),
  state = id => g.evaluate(id => JSON.parse(localStorage.getItem('lf-notes')).find(n => n.id === id), id),
  press = t => g.evaluate(t => [...document.querySelectorAll('.more button')].find(b => b.textContent === t).click(), t),
  shot = n => process.env.SHOTS && g.screenshot({ path: `${process.env.SHOTS}/${n}.png` });
await open();
ok('a repaired note is marked by itself', (await state('a')).s === 2);
ok('the same words written later stay open', !(await state('c')).s);
await tap('#t-feedback');
let L = await rows('main section > div > .list .t');
ok('the open list has only what is open', L.length === 2 && !L.includes('Old one'), JSON.stringify(L));
await tap('#fin-notes summary');
await new Promise(r => setTimeout(r, 200));
L = await rows('#fin-notes .row');
ok(
  'finished ones are under Completed, newest first, with what was done',
  L.length === 2 && /Walls let go now/.test(L[0]) && /Old one/.test(L[1]),
  JSON.stringify(L),
);
await shot('dash-done');
await tap('#fin-notes .row');
await press('Working on it');
ok('the owner can open one again', (await state('a')).s === 1);
await open();
ok('and it stays open after a reload', (await state('a')).s === 1);
await tap('#t-feedback');
await g.evaluate(() => [...document.querySelectorAll('.row')].find(r => /More maps/.test(r.innerText)).click());
await press('Fixed');
L = await rows('main section > div > .list .t');
ok('marking one Fixed takes it off the list', !L.some(t => /More maps/.test(t)), JSON.stringify(L));
await tap('#t-today');
L = await rows('#fin-todo .line');
ok(
  'finished to-dos fold away too',
  L.length === 1 || (await g.evaluate(() => document.querySelector('#fin-todo summary').textContent)) === 'Completed (1)',
  JSON.stringify(L),
);
await shot('dash-today');
await tap('#t-health');
ok('and fixed crashes', (await g.evaluate(() => document.querySelector('#fin-crash summary').textContent)) === 'Completed (1)');
ok('no script errors', !errs.length, errs.join(' | '));
await b.close();
srv.close();
process.exit(bad ? 1 : 0);
