// Pen Island and back again, as on the website: both folders side by side, and the same phone walking through the door.
import http from 'http';
import fs from 'fs';
import path from 'path';
import { root } from './browser.mjs';
const repo = path.join(root, '..'),
  TYPE = { html: 'text/html', js: 'text/javascript', webp: 'image/webp', woff2: 'font/woff2', wasm: 'application/wasm', png: 'image/png' },
  key = n => new RegExp(n + " = '(\\w+)'").exec(fs.readFileSync(path.join(repo, 'v1/js/shelf.js'), 'utf8'))[1];
export async function door(browser, say, out) {
  const s = http.createServer((q, r) => {
    const f = path.join(repo, path.normalize(decodeURIComponent(q.url.split('?')[0])).replace(/\/$/, '/index.html'));
    if (!f.startsWith(repo + path.sep) || !fs.existsSync(f)) return r.writeHead(404).end();
    r.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] || 'text/plain' }).end(fs.readFileSync(f));
  });
  await new Promise(r => s.listen(0, r));
  const home = `http://localhost:${s.address().port}/v1/`,
    town = home.replace('v1/', 'testburg/site/');
  // a phone with these things written down, and no drawing: this is about who gets in
  const phone = async (kept, size = { width: 390, height: 664 }, draw = false) => {
    const c = await browser.newContext({ viewport: size, hasTouch: true, serviceWorkers: 'block' });
    await c.addInitScript(
      ([kept, draw]) => {
        window.__relays = [];
        if (!draw) for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'readPixels']) WebGL2RenderingContext.prototype[k] = () => {};
        try {
          if (localStorage.getItem('test-phone')) return;
          const all = { 'test-phone': 1, 'lf-nick': 'Pat', 'lf-gfx': 'smooth', 'lf-record': '{"slide":{"p":3,"w":1},"dash":{"p":1,"w":0},"brawl":{"p":1,"w":0}}', ...kept };
          for (const k in all) localStorage.setItem(k, all[k]);
        } catch {}
      },
      [kept, draw],
    );
    const p = await c.newPage();
    p.errors = [];
    p.on('pageerror', e => p.errors.push(e.message));
    return p;
  };
  const front = p => p.waitForFunction(() => document.body?.classList.contains('on') && document.querySelector('#hgames button'), null, { timeout: 120000, polling: 200 }),
    there = p => p.waitForFunction(() => document.getElementById('load')?.hidden && window.testburg, null, { timeout: 120000, polling: 200 }),
    card = p => p.evaluate(() => [...document.querySelectorAll('#hgames button')].some(b => /Testburg/.test(b.textContent))),
    lands = async (p, url) => {
      await p.goto(url).catch(() => {}); // sent away while it was still loading
      await p.waitForURL(home, { timeout: 60000 }).catch(() => {});
      return p.url() === home;
    };
  const owner = { 'lf-admin': key('ADMIN') },
    tester = L => ({ 'lf-tester': key('TESTER'), 'lf-labs': JSON.stringify({ at: 1, L }) });
  try {
    // the owner: there and back, twice, still signed in
    const o = await phone(owner);
    await o.goto(home);
    await front(o);
    say(await card(o), 'the owner has a Testburg card');
    const went = [];
    for (let i = 0; i < 2; i++) {
      await o.evaluate(() => [...document.querySelectorAll('#hgames button')].find(b => /Testburg/.test(b.textContent)).click());
      await o.waitForURL(town, { timeout: 60000 });
      await there(o);
      went.push('town');
      if (i) {
        await o.evaluate(() => (document.getElementById('bTools').click(), document.getElementById('bMenu').click()));
        await o.locator('#tabs button[value=town]').click();
        await o.locator('#town [data-pen]').click();
      } else await o.locator('#bPen').click();
      await o.waitForURL(home, { timeout: 60000 });
      await front(o);
      went.push('home');
    }
    say(went.join() === 'town,home,town,home' && (await card(o)), 'the owner goes there and back by both buttons, and stays signed in', went.join());
    say(!o.errors.length, 'nothing breaks on the way', o.errors.join(' | '));
    await o.evaluate(() => localStorage.setItem('lf-as', 'player'));
    say((await lands(o, town)) && (await front(o), !(await card(o))), 'View as a player has no card, and the door is shut');
    await o.context().close();
    for (const [who, kept, may] of [['a player', {}, false], ['a tester it is off for', tester(['crew']), false], ['a tester it is on for', tester(['testburg']), true]]) {
      const p = await phone(kept);
      await p.goto(home);
      await front(p);
      say((await card(p)) === may, `${who} ${may ? 'has' : 'has no'} card`);
      if (may) {
        await p.goto(town);
        await there(p);
        say(p.url() === town && (await p.locator('#bPen').isVisible()), `${who} gets in, and can get back`);
      } else {
        say(await lands(p, town), `${who} lands on Pen Island instead`, p.url());
        say(await lands(p, town + 'snow-park.html'), `${who} does not get into the snow park either`, p.url());
      }
      await p.context().close();
    }
    // the button itself, on every size of screen
    for (const [width, height] of [[320, 568], [390, 664], [844, 390], [1280, 800]]) {
      const p = await phone(owner, { width, height }, true);
      await p.goto(town);
      await there(p);
      await p.waitForTimeout(1500);
      const r = await p.evaluate(() => {
        const box = b => b.getBoundingClientRect(),
          a = box(document.getElementById('bPen')),
          hit = [...document.querySelectorAll('button')].filter(b => b.id !== 'bPen' && b.checkVisibility()).filter(b => {
            const q = box(b);
            return q.left < a.right && q.right > a.left && q.top < a.bottom && q.bottom > a.top;
          });
        return { ok: a.width >= 44 && a.height >= 44 && a.left >= 0 && a.right <= innerWidth && a.top >= 0, hit: hit.map(b => b.id || b.textContent), on: document.elementFromPoint(a.left + a.width / 2, a.top + a.height / 2)?.id, a: [a.left, a.top, a.width, a.height].map(Math.round) };
      });
      say(r.ok && !r.hit.length && r.on === 'bPen', `the way back fits on ${width} by ${height}`, JSON.stringify(r));
      await p.screenshot({ path: path.join(out, `door-${width}.png`) });
      if (width === 390) {
        await p.evaluate(() => testburg.startFight('snow'));
        await p.waitForTimeout(800);
        const f = await p.evaluate(() => [document.getElementById('duel').hidden, document.getElementById('bPen').checkVisibility()].join());
        say(f === 'false,false', 'in a fight the score has its place', f);
      }
      await p.context().close();
    }
    // on its own, as in a preview: open to whoever has the link, and no button to nowhere
    const alone = await phone({});
    await alone.route('**/alone/**', r => r.continue({ url: r.request().url().replace('/alone/', '/testburg/site/') }));
    await alone.goto(home.replace('v1/', 'alone/'));
    await there(alone);
    say(!(await alone.locator('#bPen').isVisible()), 'a copy on its own opens as before, without the button');
    await alone.context().close();
  } finally {
    s.close();
  }
}
