// The new look, the big hit and what moves by itself: four games on the front page, the look and its two older ones, hits that
// knock a penguin about and let it recover, feet that stay where they are put, the picture held on a hard hit, and the speed test
// from start to report. What it looks like still has to be looked at.
//   BUILD=/folder/with/node_modules CHROME=/path/to/chrome node --experimental-default-type=module tools/tests/look.mjs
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

const ADM = /ADMIN = '(\w+)'/.exec(fs.readFileSync(path.join(ROOT, 'js/shelf.js'), 'utf8'))[1],
  OLD = { 'lf-nick': 'Vera', 'lf-gfx': 'smooth', 'lf-record': '{"slide":{"p":3,"w":1},"cards":{"p":2,"w":1},"dash":{"p":1,"w":0},"brawl":{"p":1,"w":0}}', 'lf-wins': '1' },
  cards = "[...document.querySelectorAll('#hgames button')].map(b=>b.querySelector('b').textContent).join()";
{
  const p = await phone(OLD);
  await p.open();
  ok('everybody sees four games', (await p.see(cards)) === 'Penguin Slide,Downhill Dash,Snowbrawl,Crazy Eights', await p.see(cards));
  ok('the new look is what you get', await p.see("[...document.querySelectorAll('#look button')].length===3"));
  await p.tap('bMenuH');
  ok('and the menu says so', (await p.see("document.querySelector('#look [aria-pressed=true]').textContent")) === 'Real');
  ok('players have no speed test', !(await p.see("document.getElementById('admSp').checkVisibility()")));
  await p.tap('bMenuX');
  // a hit: something happens to the body, and a while later it stands as it did
  const hit = await p.see(`(async()=>{
    const k=__lf.demos[0], rest=ms=>new Promise(r=>setTimeout(r,ms));
    await rest(5000);
    k.moodT=0; k.bonk(8,1,0,.5);
    const had=!!k.hitR; let far=0;
    for(let i=0;i<20;i++){ await rest(100); far=Math.max(far,Math.hypot(k.p.g.position.x-k.x,k.p.g.position.z-k.z)); }
    await rest(5000);
    return {had, far, over:!k.hitR, back:Math.hypot(k.kx,k.kz), whole:[k.p.g.position.x,k.p.g.position.y,k.p.tilt.rotation.x,k.p.tilt.rotation.z].every(Number.isFinite)};
  })()`);
  ok('a hard hit gets a reaction', hit.had);
  ok('it passes, and the penguin is back where it stands', hit.over && hit.back < 0.02 && hit.whole && hit.far < 1.2, JSON.stringify(hit));
  // feet, walked on paper: a planted one must not slip
  const slip = await p.see(`(async()=>{
    const k=__lf.demos[0], G=k.gait; if(!G) return 'no feet';
    const x0=k.x,z0=k.z; let worst=0;
    for(let i=0;i<240;i++){ const was=G.feet.map(f=>[f.x,f.z,!f.a]); k.x+=.9/60; G.walk(1/60,.9,0); G.feet.forEach((f,n)=>{ if(was[n][2]&&!f.a) worst=Math.max(worst,Math.hypot(f.x-was[n][0],f.z-was[n][1])); }); }
    k.x=x0;k.z=z0;G.reset(); return worst;
  })()`);
  ok('a foot on the ground stays there', slip === 0, String(slip));
  // a body with nobody holding it up: falls, stays whole, never sinks into the ground, and gets up again
  const heap = await p.see(`(()=>{
    const k=__lf.demos[0], at=[k.x,k.y,k.z], land={h:()=>0,ice:()=>false};
    k.pose(1,.016); const R=k.fall([4,1,2],land); if(!R) return 'no tumble'; R.push(3,4,1,.9);
    let low=9,long=0,ok=true;
    for(let i=0;i<240;i++){ k.tumble(i/60,1/60); const P=R.P; low=Math.min(low,...P.map(q=>q.y)); long=Math.max(long,Math.hypot(P[0].x-P[1].x,P[0].y-P[1].y,P[0].z-P[1].z)); ok&&=P.every(q=>Number.isFinite(q.x+q.y+q.z)); }
    k.rise(); [k.x,k.y,k.z]=at; for(let i=0;i<60;i++){ k.pose(5+i/60,1/60); k.dressed(); }
    const q=k.p.tilt; return {ok,low,long,moved:Math.hypot(R.x-at[0],R.z-at[2])>.5,up:!k.up&&!k.doll&&Math.abs(q.rotation.x)<.6};
  })()`);
  ok('a falling body stays whole and above the ground', heap.ok && heap.low > 0.02 && heap.long < 0.9 && heap.moved, JSON.stringify(heap));
  // two hundred falls each on ice, on a slope, and beside a wall
  const many = await p.see(`(()=>{
    const k=__lf.demos[0], at=[k.x,k.y,k.z], r=n=>(Math.random()-.5)*n, out={};
    const N=k.p.g.position.clone().set(0,Math.cos(.35),Math.sin(.35)), tilt=(x,z)=>-(z-at[2])*Math.tan(.35);
    for(const [name,land] of [['ice',{h:()=>0,ice:()=>true}],['slope',{h:tilt,n:(x,z,o)=>o.copy(N),ice:()=>true}],['wall',{h:()=>0,ice:()=>false,solids:[{out(p,r){ const d=at[0]+1.2-p.x; if(d<r){ p.x-=r-d; p.ox=p.x; } }}]}]]){
      let bad=0;
      for(let n=0;n<200;n++){
        [k.x,k.y,k.z]=at; k.doll=null; k.pose(n,.016); const R=k.fall([r(16),0,r(16)],land); R.push(r(14),Math.random()*13,r(14),Math.random(),r(2));
        let sunk=false; for(let i=0;i<90;i++){ R.tick(1/60); if(R.P.some(q=>!(q.y>land.h(q.x,q.z)-.03)||(name==='wall'&&q.x>at[0]+1.25))) sunk=true; }
        if(sunk) bad++;
      }
      out[name]=bad;
    }
    k.doll=null; [k.x,k.y,k.z]=at; k.pose(1,.016); return out;
  })()`);
  ok('nobody sinks through ice, slope or wall in 200 falls on each', !(many.ice + many.slope + many.wall), JSON.stringify(many));
  ok('and it gets up again', heap.up, JSON.stringify(heap));
  const eyes = await p.see(`__lf.demos.every(k=>k.alive&&k.alive.eyes.length===2&&k.form)`);
  ok('everybody has living eyes and a build of their own', eyes);
  // the picture is held for an instant and then goes on
  const held = await p.see(`(async()=>{ const v=__lf.view; v.hold=.08; const rest=ms=>new Promise(r=>setTimeout(r,ms)); await rest(1500); return v.hold; })()`);
  ok('a held picture lets go again', held <= 0, String(held));
  await p.close();
}
{
  // a page the phone had to close is drawn the light way next time, and one that was left properly is not
  const p = await phone(OLD);
  await p.open();
  ok('a page left properly stays as it is', !(await p.see("localStorage.getItem('lf-lite-index')")));
  // a phone that closes a page gives it no time to take its note away
  await p.see("Storage.prototype.removeItem=()=>{}");
  await p.open();
  ok('a page that died comes back lighter', !!(await p.see("localStorage.getItem('lf-lite-index')")));
  await p.close();
}
for (const [id, name] of [['ink', 'Storybook'], ['classic', 'Classic']]) {
  const p = await phone({ ...OLD, 'lf-look': id });
  await p.open();
  await p.tap('bMenuH');
  ok(name + ' is still there', (await p.see("document.querySelector('#look [aria-pressed=true]').textContent")) === name);
  await p.close();
}
{
  const p = await phone({ ...OLD, 'lf-admin': ADM });
  await p.open();
  await p.see("document.getElementById('bAdmin').click()");
  ok('the owner has a speed test', await p.see("document.getElementById('admSp').checkVisibility()"));
  await p.see("document.getElementById('admSp').click()");
  let text = '';
  const until = Date.now() + 420000;
  while (Date.now() < until && !/Pen Island \d+/.test(text)) {
    await wait(2000);
    text = await p.see("document.getElementById('spdT')?.textContent||''").catch(() => '');
  }
  ok('it goes through every game and reports', ['Main menu', 'Penguin Slide', 'Crazy Eights', 'Downhill Dash', 'Snowbrawl'].every(n => text.includes(n + ':')), text);
  ok('and leaves the phone on the front page', await p.see("!window.__lf.g&&!sessionStorage.getItem('lf-speed')"));
  await p.close();
}
ok('no errors on any phone', !errors.length, errors.slice(0, 3).join(' | '));
console.log(bad ? bad + ' failed' : 'all good');
await browser.close();
process.exit(bad ? 1 : 0);
