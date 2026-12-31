// Serves site/ and opens it in Chrome with drawing done by the processor, so it runs anywhere.
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { chromium } from 'playwright-core';
export const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site'),
  TYPE = { html: 'text/html', js: 'text/javascript', webp: 'image/webp', woff2: 'font/woff2', wasm: 'application/wasm' };
export const serve = (port = 0) =>
  new Promise(done => {
    const s = http.createServer((q, r) => {
      const f = path.join(site, path.normalize(decodeURIComponent(q.url.split('?')[0])).replace(/\/$/, '/index.html'));
      if (!f.startsWith(site + path.sep) || !fs.existsSync(f)) return r.writeHead(404).end();
      r.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] || 'text/plain' }).end(fs.readFileSync(f));
    });
    s.listen(port, () => done(s));
  });
const chrome = () => process.env.CHROME || ['/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(f => fs.existsSync(f));
export const launch = () => chromium.launch({ executablePath: chrome(), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
// sharp: how many dots to draw for each one on the screen. Less is quicker, for checks that press things and do not look at the picture
// still: the page's own clock is stopped and its dice are loaded, so every run is the same run
export async function open(browser, url, { width = 900, height = 640, still = true, touch = false, sharp = 1, play = false } = {}) {
  const p = await browser.newPage({ viewport: { width, height }, hasTouch: touch, deviceScaleFactor: sharp });
  p.errors = [];
  p.on('pageerror', e => p.errors.push(e.message));
  p.on('response', r => r.status() > 399 && p.errors.push('missing: ' + r.url()));
  p.on('console', m => ['error', 'warning'].includes(m.type()) && !/GPU stall|swiftshader|Failed to load resource/i.test(m.text()) && p.errors.push(m.text().slice(0, 400)));
  if (!play) await p.addInitScript(() => (window.testbench = true)); // play: what a visitor sees. Otherwise the town view with all the testing buttons
  if (still)
    await p.addInitScript(() => {
      window.requestAnimationFrame = () => 0;
      let a = 20261229;
      Math.random = () => {
        a = (a + 0x6d2b79f5) | 0;
        let q = Math.imul(a ^ (a >>> 15), 1 | a);
        q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q;
        return ((q ^ (q >>> 14)) >>> 0) / 4294967296;
      };
      window.seed = n => (a = n);
    });
  await p.goto(url);
  await p.waitForFunction(() => document.getElementById('load').hidden || /could not/.test(document.getElementById('load').textContent), null, { timeout: 120000, polling: 200 });
  return p;
}
