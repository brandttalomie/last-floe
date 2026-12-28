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
      localStorage.setItem('lf-record', '{"slide":{"p":3,"w":1},"dash":{"p":1,"w":0},"brawl":{"p":1,"w":0}}'); // has played before: first.mjs is for those who have not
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
          [...li.querySelectorAll('button')].find(b => b.textContent === 'Options')?.click();
          [...document.querySelectorAll('#pplL button')].find(b => b.textContent === label).click();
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

// Bots from the room screen: added with one tap, playing in every room game, and making way for a friend.
if (run('bots')) {
  const { all, code } = await room('Brandt');
  const [A] = all;
  await A.shot('bots0');
  await A.tap('bHst');
  await wait(500);
  ok('the bots are in the host controls', await A.see("document.getElementById('botS').getBoundingClientRect().height>40"));
  ok('alone you can start, and it says who joins', /three bots/.test(await A.says('bStart')) && !(await A.see("document.getElementById('bStart').disabled")), await A.says('bStart'));
  for (const n of [1, 2, 3]) {
    await A.tap('botP');
    await A.on(`__lf.g.set.bots===${n}`);
  }
  await A.tap('botM');
  await A.on('__lf.g.set.bots===2&&__lf.g.pl.length===3');
  await wait(400);
  ok('and then there is', !(await A.see("document.getElementById('bStart').disabled")));
  const was = await A.see('__lf.g.set.lvl');
  await A.tap('botL');
  await A.on(`__lf.g.set.lvl===${(was + 1) % 3}`);
  ok('one tap makes them better or worse', true);
  await A.shot('bots2');
  await A.game(4);
  await wait(600);
  ok(
    'Snowbrawl works out the number and says why',
    (await A.see("+document.getElementById('botC').textContent>=5&&document.getElementById('botP').disabled")) && /always (6|12) penguins/.test(await A.says('botW')),
    await A.says('botW'),
  );
  const moves = {
    0: "__lf.g.ph==='slide'||__lf.g.T>1",
    1: "__lf.g.C?.p.length>3",
    2: "__lf.g.ph==='race'",
    3: "['party','board'].includes(__lf.g.ph)",
  };
  for (const i of [0, 2]) {
    await A.game(i);
    await wait(700);
    await A.tap('bStart');
    await A.on(PLAYING);
    await A.on(moves[i]);
    ok(`game ${i} runs with bots`, (await A.see('__lf.g.pl.filter(p=>p.b).length')) === 2);
    await A.tap('bMenu');
    await A.tap('bEnd');
    await A.tap('bEnd');
    await A.on(LOBBY);
    await wait(1200);
  }
  for (let i = 0; i < 6; i++) {
    await A.tap('botP');
    await wait(250);
  }
  ok('six penguins at most', (await A.see('__lf.g.pl.length')) === 6);
  const B = await phone('Mia');
  await B.open('#' + code);
  await B.tap('bInvite');
  await B.on(LOBBY);
  await A.on("__lf.g.pl.some(p=>p.n==='Mia')");
  await wait(1200);
  ok('a friend takes a bot\u2019s place', (await A.see('__lf.g.pl.length')) === 6 && (await A.see('__lf.g.pl.filter(p=>p.b).length')) === 4);
  ok('a guest cannot add bots', await B.see("document.getElementById('botS').hidden"));
  await A.shot('botsfull');
  await close([A, B]);
}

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
  await B.game(2);
  await wait(1500);
  ok('with sharing on, the guest can', (await A.see('__lf.g.set.game')) === 2);
  await B.see("__lf.ask('set',{game:1,lab:31})");
  await wait(1500);
  ok('but not to a game outside version 1', (await A.see('__lf.g.set.game')) !== 1);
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
  await B.see("document.querySelectorAll('#doorW button')[2].click()");
  await wait(800);
  const C = await phone('Mia');
  await C.open('#' + code);
  await C.tap('bInvite');
  await wait(7000);
  ok('nobody new gets into a locked room', await B.see(people(1)), await B.says('pplL'));
  await B.see("document.querySelectorAll('#doorW button')[0].click()");
  await wait(800);
  await B.see("[...document.querySelectorAll('#goneL button')].find(b=>/Brandt/.test(b.textContent)).click()");
  await wait(1500);
  await A.open('#' + code);
  await A.tap('bInvite');
  await B.on(people(2));
  ok('the host can let a removed player back in', true);
  await close([A, B, C]);
}
if (run('rules')) {
  const { all, code } = await room('Brandt', 'Brandt', 'Mia');
  const [A, B, C] = all;
  ok(
    'two people never share a name, and the host keeps theirs',
    (await A.see('__lf.g.pl.map(p=>p.n).join()')) === 'Brandt,Brandt 2,Mia',
    await A.see('__lf.g.pl.map(p=>p.n).join()'),
  );
  await A.tap('lagB');
  await B.on("document.getElementById('bStart').classList.contains('nudge')");
  ok('a nudge reaches whoever is not ready', true);
  for (const p of [B, C]) await p.tap('bStart');
  await A.on("document.getElementById('lag').hidden");
  await A.tap('bStart');
  await B.on('__lf.g.cd');
  await B.tap('bStart');
  await A.on('!__lf.g.cd');
  await C.on('__lf.g.why');
  ok('taking back ready stops the countdown and says who', /Brandt 2/.test(await C.see('__lf.g.why?.t')), await C.see('JSON.stringify(__lf.g.why)'));
  await wait(3500);
  ok('and no game starts', (await A.see('__lf.g.ph')) === 'lobby');
  await A.see("document.querySelectorAll('#doorW button')[1].click()");
  await wait(1200);
  const D = await phone('Dot');
  await D.open('#' + code);
  await D.tap('bInvite');
  await A.on("!document.getElementById('knk').hidden");
  ok(
    'a newcomer knocks',
    /Dot/.test(await A.says('knkT')) && (await D.see("!document.getElementById('home').hidden")) && /Knocking/.test(await D.says('netmsg')),
  );
  await A.tap('knkY');
  await D.on(LOBBY);
  await A.on('__lf.g.pl.length===4');
  ok('and gets in once the host says so', true);
  await D.shot('knock-in');
  const who = n => `__lf.g.pl.find(p=>p.n==='${n}').id`;
  await A.see(`__lf.ask('mute', ${who('Mia')})`);
  await C.on("document.getElementById('say').hidden");
  ok('the host can mute somebody for everyone', true);
  await A.see(`__lf.ask('mute', ${who('Mia')})`);
  await C.on("!document.getElementById('say').hidden");
  await A.tap('bStart');
  await C.on(PLAYING);
  await wait(3000);
  const T = await C.see('__lf.gAt');
  await A.see("document.querySelector('#rul [data-k=chat]').children[0].click()");
  await C.on('__lf.g.set.chat===0');
  ok('chat can be switched off in the middle of a game, without restarting the turn', (await C.see('__lf.gAt')) === T);
  await A.tap('bMenu');
  await A.tap('bEnd');
  await A.tap('bEnd');
  await C.on(LOBBY);
  await wait(1500);
  await A.see("[0,2,4].forEach(i=>document.querySelectorAll('#niteA button')[i].click());document.getElementById('niteGo').click()");
  await C.on('__lf.g.nite');
  await A.tap('niteK');
  await C.on('__lf.g.nite?.i===1&&__lf.g.set.game===2');
  await A.see("__lf.ask('nite',{op:'up',at:2})");
  await C.on('__lf.g.set.game===4');
  await A.see("__lf.ask('nite',{op:'add',i:3})");
  await wait(1200);
  ok('a game outside version 1 cannot be slipped into the list', (await A.see('__lf.g.nite.L.length')) === 3);
  await A.see("__lf.ask('nite',{op:'add',i:0})");
  await C.on('__lf.g.nite.L.length===4');
  ok('a running game night can be skipped, reordered and added to', true);
  await C.see('__lf.nap()');
  await A.on("document.getElementById('lp').innerText.includes('idle')");
  ok('somebody who has wandered off is marked idle', true);
  await close([A, B, C, D]);
}
if (run('eyes')) {
  // the view button in Penguin Slide, aiming from down on the ice, and the host settling one view for everybody
  const { all } = await room('Brandt', 'Mia');
  const [A, B] = all;
  await A.see("__lf.ask('set',{time:40,turns:0})");
  await B.tap('bStart');
  await A.tap('bStart');
  await A.on("__lf.g.ph==='aim'");
  await A.on("!document.getElementById('bView').hidden");
  await A.tap('bView');
  await A.tap('bView');
  await wait(1500);
  const label = p => p.see("document.getElementById('bView').getAttribute('aria-label')");
  ok('each player picks their own view', /1st/.test(await label(A)) && /Far/.test(await label(B)), [await label(A), await label(B)].join(' / '));
  const box = await A.see('[innerWidth,innerHeight]');
  await A.g.touchscreen.touchStart(box[0] * 0.5, box[1] * 0.72);
  await A.g.touchscreen.touchMove(box[0] * 0.55, box[1] * 0.62);
  await A.g.touchscreen.touchMove(box[0] * 0.6, box[1] * 0.56);
  await wait(500);
  await A.g.touchscreen.touchEnd();
  const a = await A.see('JSON.stringify(__lf.aims)');
  ok('and aims by touching the ice', a.length > 4, a);
  await A.see("document.querySelector('#rul [data-k=cam]').children[1].click()");
  await B.on('__lf.g.set.cam===1');
  await A.on("/Far/.test(document.getElementById('bView').getAttribute('aria-label'))");
  await A.tap('bView');
  await wait(300);
  ok('the host can settle one view for everybody', /Far/.test(await label(A)) && /Far/.test(await label(B)));
  await close(all);
}
if (run('manners')) {
  // things that once went wrong between rooms and on the way out
  const { all } = await room('Ann', 'Ann', 'Mia');
  const [A, B, C] = all;
  const names = '__lf.g.pl.map(p=>p.n).join()';
  await B.see("Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))");
  await wait(4500);
  ok('somebody with the same name keeps their place while reading a text', (await A.see(names)).split(',').length === 3, await A.see(names));
  await B.see("Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))");
  await C.see('__lf.sit(true)');
  await A.on('__lf.g.bench?.length===1');
  await C.tap('bLeave');
  await A.on('!__lf.g.bench?.length');
  await C.tap('bCreate');
  await C.on("__lf.g?.ph==='lobby'");
  await wait(600);
  ok('sitting out does not follow anybody into the next room', (await C.see('__lf.g.pl.length')) === 1);
  const box = await C.see("(r=>[r.x+r.width/4,r.y+r.height/2])(document.getElementById('bPpl').getBoundingClientRect())");
  await C.g.touchscreen.tap(...box);
  await C.on("!document.getElementById('ppl').hidden");
  await C.see('history.back()');
  await C.on("document.getElementById('ppl').hidden");
  ok('Back closes what is open', (await C.see('!!__lf.g')) === true);
  await C.see('history.back()');
  await wait(600);
  ok('then warns', (await C.see('!!__lf.g')) && /Back again/.test(await C.says('hail')));
  await C.see('history.back()');
  await C.on("!document.getElementById('home').hidden");
  ok('and only then leaves the room', true);
  const pill = await C.see(
    "(r=>[.1,.3,.5,.9].map(u=>document.elementFromPoint(r.x+r.width*u,r.y+r.height/2)?.closest('button')?.id).join())(document.getElementById('bDay').getBoundingClientRect())",
  );
  ok('the challenges button works from end to end', pill === 'bDay,bDay,bDay,bDay', pill);
  await close(all);
}
if (run('ice')) {
  // what the host can start between games: the vote, gathering up, the mini games, saved rules
  const { all } = await room('Brandt', 'Mia', 'Tyler');
  const [A, B, C] = all;
  await A.see("document.getElementById('gaT').value='Pizza is here';document.getElementById('gaB').click()");
  await B.on("!document.getElementById('gat').hidden&&/Pizza is here/.test(document.getElementById('gatT').textContent)");
  await C.on("/Pizza is here/.test(document.getElementById('gatT').textContent)");
  await A.shot('gather');
  await B.on('(p=>Math.hypot(p.x+2.7,p.z+2.5)<2.9)(__lf.where(__lf.pid))');
  ok('gathering up brings everybody to the fire, with the message', true);
  await B.see("document.getElementById('gaT').value='x';document.getElementById('gaB').click()");
  await wait(1500);
  ok('a guest cannot do that to the others', !/^x$/.test(await C.says('gatT')));
  await A.tap('mgKing');
  await C.on("__lf.g.mg?.k==='king'&&/3 left/.test(document.getElementById('mgT').textContent)");
  await wait(4500);
  await A.see('__lf.walk(5.6,1)');
  await C.on("/2 left/.test(document.getElementById('mgT').textContent)");
  ok('whoever goes in the water is out of king of the ice', true);
  await C.shot('king');
  await C.see('__lf.walk(5.6,2)');
  await B.on("!__lf.g.mg&&__lf.g.mw?.n==='Mia'");
  ok('and the last one dry wins', true, await B.see('JSON.stringify(__lf.g.mw)'));
  await wait(1500);
  await A.tap('mgUp');
  await C.on("__lf.g.mg?.k==='up'");
  await A.on('__lf.g.mg.r>=1');
  ok('a dropped ball starts the next go of keep it up', true);
  for (let i = 0; i < 240 && (await B.see('__lf.ups()')) < 2; i++) {
    await B.see('__lf.catch()');
    await wait(120);
  }
  const u = await Promise.all(all.map(p => p.see('__lf.ups()')));
  ok('and every phone counts the touches', u[1] >= 2, u.join());
  await C.shot('up');
  await A.tap('mgX');
  await C.on('!__lf.g.mg');
  await A.see("document.getElementById('houN').value='Family night';document.querySelector('#rul [data-k=pick]').children[1].click()");
  await C.on('__lf.g.set.pick===1');
  await A.tap('houB');
  await A.see("document.querySelector('#rul [data-k=pick]').children[0].click()");
  await C.on('__lf.g.set.pick===0');
  await A.see("document.querySelector('#houL button').click()");
  await C.on('__lf.g.set.pick===1');
  ok('saved rules come back with one tap', /Family night/.test(await A.says('houL')));
  await A.tap('bStart');
  await C.on("__lf.g.vo&&!document.getElementById('vot').hidden");
  ok('only the three games are up for a vote', (await B.see("[...document.querySelectorAll('#votL button')].filter(b=>b.checkVisibility()).length")) === 3);
  await B.see("document.querySelectorAll('#votL button')[2].click()");
  await C.see("document.querySelectorAll('#votL button')[2].click()");
  await C.on("document.querySelectorAll('#votL button')[2].innerText.includes('2')");
  await C.shot('vote');
  await A.see("document.querySelectorAll('#votL button')[4].click()");
  await C.on('__lf.g.vo?.w===2');
  ok('the vote closes once everybody has chosen', true);
  await C.shot('vote2');
  await C.on("__lf.g.ph==='race'");
  ok('and the winner is played', true);
  await close(all);
}
if (run('chat')) {
  const { all } = await room('Brandt', 'Tyler', 'Mia');
  const [A, B, C] = all;
  const type = (p, t) =>
      p.g.evaluate(t => {
        const s = document.getElementById('say');
        s.value = t;
        s.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      }, t),
    list = p => p.see('__lf.chat.map(m=>m.n+": "+m.t).join("|")');
  const wire = [];
  relay.on('publish', m => m.topic.endsWith('/f') && wire.push(m.payload.toString()));
  await wait(2500);
  await type(B, 'waddle over here www.example.com');
  await wait(2500);
  ok(
    'typed chat reaches everyone, without links',
    (await list(A)) === 'Tyler: waddle over here [link]' && (await list(C)) === (await list(A)),
    await list(A),
  );
  ok('and is scrambled on the wire', wire.some(w => w.includes('"ch"')) && !wire.some(w => w.includes('waddle')));
  await C.see("__lf.hush(__lf.g.pl.find(p=>p.n==='Tyler').id)");
  await type(B, 'can you hear me');
  await wait(2500);
  ok('a muted player goes quiet for whoever muted them', /hear me/.test(await list(A)) && !/hear me/.test(await list(C)));
  await A.see("document.querySelector('#rul [data-k=chat]').children[0].click()");
  await wait(1500);
  ok('the host can switch chat off for everyone', await B.see("document.getElementById('say').hidden&&document.getElementById('bChat').hidden"));
  await A.see("document.querySelector('#rul [data-k=chat]').children[2].click()");
  await B.see('__lf.walk(0,0.4)');
  await wait(3500);
  const spot = p => p.see("(h=>[h.x,h.z])(__lf.where(__lf.g.pl.find(p=>p.n==='Tyler').id))"),
    [b, a] = [await spot(B), await spot(A)];
  ok(
    'walking shows up on the other phones',
    Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.5 && Math.hypot(b[0], b[1] - 0.4) < 0.9,
    JSON.stringify([a, b]),
  );
  await C.see('__lf.tune');
  await A.row('Mia', 'Make co-host').catch(e => ok('co-host button', false, e.message));
  await wait(1200);
  await C.see("document.querySelectorAll('#games button')[2].click()");
  await wait(1500);
  ok('a co-host can pick the game', (await A.see('__lf.g.set.game')) === 2);
  await B.see("document.querySelector('#pplL .me, #pplL li')");
  await B.row('Tyler', 'Sit out');
  await wait(1500);
  ok('somebody can sit out', await A.see("__lf.g.pl.length===2&&__lf.g.bench[0].n==='Tyler'"));
  await B.tap('bStart');
  await A.on('__lf.g.pl.length===3');
  ok('and join in again', true);
  await A.see("document.querySelector('#rul [data-k=pick]').children[1].click()");
  await wait(1000);
  for (const p of [B, C]) await p.see("document.querySelectorAll('#games button')[0].click()");
  await wait(1500);
  await A.tap('bStart');
  await B.on("__lf.g.ph==='aim'");
  ok('with votes on, the most wanted game is played', true);
  await A.tap('bMenu');
  await A.tap('bEnd');
  await A.tap('bEnd');
  await B.on(LOBBY);
  await A.see("document.querySelector('#rul [data-k=pick]').children[0].click();document.querySelector('#rul [data-k=go]').children[2].click()");
  await wait(5000);
  for (const p of [B, C]) await p.tap('bStart');
  await A.on(PLAYING);
  ok('it can start by itself once everyone is ready', true);
  await close(all);
}
// Version 1: what an ordinary player sees, the Labs pages behind their gate, and a code nobody has.
if (run('v1')) {
  const A = await phone('Pat');
  await A.open();
  ok('three games on the front page', await A.see("document.querySelectorAll('#hgames button').length===3"));
  ok('three games and no Admin', await A.see("document.getElementById('hgames').children.length===3&&document.getElementById('bAdmin').hidden"));
  await A.tap('bCode');
  await A.see("document.getElementById('code').value='zzqq'");
  await A.tap('bJoin');
  await A.on("/No room called ZZQQ/.test(document.getElementById('netmsg').textContent)");
  ok('a wrong code says so', await A.see("!document.getElementById('home').hidden"));
  await A.tap('bCreate');
  await A.on(LOBBY);
  await wait(1500);
  ok('three games in the picker', (await A.see("[...document.querySelectorAll('#games button')].filter(b=>!b.hidden).length")) === 3);
  for (const p of ['crew', 'fishy', 'founder']) {
    await A.g.goto(URL0 + p + '.html');
    await wait(1200);
    ok(p + ' sends players back to the front page', new URL(A.g.url()).pathname === '/', A.g.url());
  }
  // signed in as the owner: every game on the front page, and three again under "View as a player"
  const fp = /ADMIN = '(\w+)'/.exec(fs.readFileSync(path.join(ROOT, 'js/shelf.js'), 'utf8'))[1],
    cards = "[...document.querySelectorAll('#hgames button')].filter(b=>b.checkVisibility()).length";
  await A.g.goto(URL0);
  await A.g.evaluate(f => localStorage.setItem('lf-admin', f), fp);
  await A.open();
  ok('the owner sees all eight games', (await A.see(cards)) === 8, await A.see(cards));
  await A.see("[...document.querySelectorAll('#hgames button')].find(b=>/Penguin Party/.test(b.textContent)).click()");
  ok('and Play starts the one tapped', await A.see("document.getElementById('playW').textContent==='Penguin Party'"));
  await A.g.evaluate(() => localStorage.setItem('lf-as', 'player'));
  await A.open();
  ok('three again as a player, even with another game picked before', (await A.see(cards)) === 3 && (await A.see("document.getElementById('playW').textContent==='Penguin Slide'")));
  await A.g.evaluate(() => localStorage.setItem('lf-as', ''));
  await A.open();
  await A.see("[...document.querySelectorAll('#hgames button')].find(b=>/Colony Crew/.test(b.textContent)).click()");
  await wait(2500);
  ok('Colony Crew opens for the owner', /crew\.html$/.test(new URL(A.g.url()).pathname), A.g.url());
  await close([A]);
}
// The Triple: one tap lines up all three games with short lengths, points carry over, and the room's own lengths come back afterward.
// Ultra violence: asked once on every phone, host and friends alike.
if (run('triple')) {
  const { all } = await room('Brandt', 'Tyler');
  const [A, B] = all;
  await A.see("document.getElementById('bTri').click()");
  await B.on('__lf.g.nite?.tri');
  ok('all three in order, short lengths', (await B.see('__lf.g.nite.L.join()+__lf.g.set.win+__lf.g.set.cup')) === '0,2,422');
  ok('a friend has no Triple button', await B.see("document.getElementById('bTri').hidden"));
  for (const [i, next] of [[0, 2], [1, 4]]) {
    await A.tap('bStart');
    await A.on(PLAYING);
    await wait(2000);
    await A.see("__lf.g.ph='over';__lf.g.W=1;document.getElementById('bRoom').click()");
    await B.on(LOBBY);
    await wait(2500);
    ok(`game ${i + 2} is lined up`, (await B.see('__lf.g.set.game')) === next && (await B.see('__lf.g.nite.i')) === i + 1, await B.see('JSON.stringify(__lf.g.nite)'));
  }
  await A.tap('niteK');
  await B.on('!__lf.g.nite&&__lf.g.crown');
  ok('a winner is crowned and the cup is four races again', (await B.see('__lf.g.set.cup')) === 4);
  for (const x of all) await x.see("localStorage.removeItem('lf-17')");
  await A.see("document.getElementById('bUV').click()");
  await A.on("document.getElementById('age')");
  ok('the host is asked for their age, and it is still off', !(await A.see('__lf.g.set.gore')));
  await A.see("document.querySelector('#age button').click()");
  await B.on("__lf.g.set.gore&&document.getElementById('age')");
  ok('so is the friend', true);
  await B.see("document.querySelectorAll('#age button')[1].click()");
  await B.on("!document.getElementById('home').hidden");
  ok('no means out of the room', true);
  await close(all);
}
if (run('night')) {
  const { all } = await room('Brandt', 'Tyler');
  const [A, B] = all;
  await A.see("[0,2].forEach(i=>document.querySelectorAll('#niteA button')[i].click());document.getElementById('niteGo').click()");
  await B.on('__lf.g.nite');
  for (let n = 0; n < 2; n++) {
    await A.tap('bStart');
    await A.on(PLAYING);
    await wait(2000);
    await A.see("__lf.g.ph='over';__lf.g.W=1;document.getElementById('bRoom').click()");
    await B.on(LOBBY);
    if (!n) ok('the night moves on to the next game', await A.see('__lf.g.set.game===2&&__lf.g.nite.i===1'));
    await wait(2500);
  }
  ok('and crowns a winner', await B.see("__lf.g.crown?.n[0]==='Tyler'&&!__lf.g.nite"), await B.see('JSON.stringify(__lf.g.crown)'));
  await close(all);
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
  ok('a seventh phone waits in line', /next in line/.test(await G.says('bStart')), await G.says('bStart'));
  ok('six different colors', await all[0].see('new Set(__lf.g.pl.map(p=>p.c)).size===6'));
  await G.shot('watch');
  await all[0].tap('bStart');
  await G.on(PLAYING);
  ok('and sees the game', true);
  await wait(4000);
  await G.shot('watch2');
  // a slow machine can leave the host deaf for a while: only go on once everybody has been heard again
  const heard = '[...__lf.g.pl,...__lf.g.bench].every(p=>p.b||__lf.absent(p.id)===0)';
  await all[0].on(heard);
  // the one in line looks at another app just as the game ends. That must not cost them their place
  await G.see("Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))");
  await all[0].on('__lf.absent(__lf.g.bench[0].id)>300');
  await all[0].see("__lf.g.ph='over';__lf.g.W=1;document.getElementById('bRoom').click()");
  await G.see("delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))");
  await all[0].on(LOBBY);
  await wait(3000);
  const W0 = await all[0].see('__lf.g.bench[0].id'),
    S0 = await all[0].see('__lf.g.pl.find(p=>p.id!==__lf.g.boss).id');
  ok(
    'after the game the one who waited swaps in',
    await all[0].see("__lf.g.pl.some(p=>p.n==='Gus')&&__lf.g.pl.length===6&&__lf.g.bench.length===1"),
    await all[0].see('JSON.stringify([__lf.g.pl.map(p=>p.n),__lf.g.bench])'),
  );
  await all[0].see(`__lf.ask('trade',['${W0}','${S0}'])`);
  await all[0].on(`__lf.g.bench[0]?.id==='${S0}'&&__lf.g.pl.some(p=>p.id==='${W0}')`);
  ok('the host can swap two people by hand', true);
  await all[3].tap('bLeave').catch(() => {});
  await close([...all, G]);
}
if (run('brawl')) {
  const { all } = await room('Brandt', 'Tyler');
  const [A, B] = all;
  await A.game(4);
  await wait(1000);
  await A.see("[...document.querySelectorAll('#bms button')].find(b=>/Deathmatch/.test(b.textContent)).click()");
  await wait(1000);
  await A.tap('bStart');
  for (const p of all) await p.on("location.pathname.endsWith('brawl.html')&&window.brawl?.G?.slots.filter(Boolean).length===2");
  await B.on("window.brawl.s?.mode&&document.getElementById('menu').hidden");
  ok('Snowbrawl starts by itself in the mode the host chose', (await B.see('brawl.s.mode')) !== 'games', await B.see('brawl.s.mode'));
  const him = await A.see('brawl.me');
  let seen = false;
  for (let n = 0; n < 12 && !seen; n++) {
    // a snowball can stop it at any moment, so give it a few goes
    await A.see(
      "document.getElementById('emos').hidden&&document.getElementById('bEmo').click();[...document.querySelectorAll('#emos button')].find(b=>b.textContent==='Griff pose').click()",
    );
    for (let q = 0; q < 6 && !seen; q++) {
      await wait(250);
      seen = await B.see(`(k=>k.mood===17&&k.moodT>0)(brawl.V()[${him}].k)`);
    }
  }
  ok('an emote in the match shows on the other phone', seen);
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
if (run('vote')) {
  // Hide and Seek from the room: everybody votes for a map, and both phones end up on the same one
  const { all } = await room('Brandt', 'Tyler');
  const [A, B] = all;
  await A.game(4);
  await wait(1000);
  await A.see("[...document.querySelectorAll('#bms button')].find(b=>/Hide and Seek/.test(b.textContent)).click()");
  await wait(1000);
  await A.tap('bStart');
  for (const p of all) await p.on("location.pathname.endsWith('brawl.html')&&window.brawl?.G?.ph==='vote'&&!document.getElementById('vote').hidden");
  ok('everybody gets to vote for a map', true);
  for (const p of all) await p.see("document.querySelector('#voteL [data-v=village]').click()");
  for (const p of all) await p.on("window.brawl.G.ph==='play'&&brawl.s.seek");
  ok(
    'the winning map is played on every phone',
    (await A.see('brawl.s.map')) === 'village' && (await B.see('brawl.s.map')) === 'village',
    await B.see('brawl.s.map'),
  );
  await wait(9000);
  const T = 'JSON.stringify(brawl.s.P.map(p=>p.team))';
  ok('and both agree who hunts', (await A.see(T)) === (await B.see(T)), (await A.see(T)) + (await B.see(T)));
  await close(all);
}
if (run('finale')) {
  // The end of a Flipper Games match with three people in it: the replay for whoever is out, then the podium for all
  const { all } = await room('Brandt', 'Tyler', 'Mia');
  const [A, B, C] = all;
  await A.game(4);
  await wait(1000);
  await A.see("[...document.querySelectorAll('#bms button')].find(b=>/Flipper/.test(b.textContent)).click()");
  await wait(1000);
  await A.tap('bStart');
  for (const p of all) await p.on("location.pathname.endsWith('brawl.html')&&window.brawl?.G?.ph==='vote'");
  for (const p of all) await p.see("document.querySelector('#voteL [data-v=harbor]').click()");
  for (const p of all) await p.on("window.brawl.G.ph==='play'&&brawl.s.map==='harbor'&&brawl.s.wait<=0");
  await wait(4000);
  for (const p of all)
    await p.see(
      "window.PODS=new Set();window.REP=0;setInterval(()=>{const t=document.getElementById('shT').textContent,h=document.getElementById('show').hidden;if(!h)t==='Replay'?REP++:PODS.add(t+' '+document.getElementById('shS').textContent)},100);0",
    );
  const ko =
    "s.P.forEach(p=>{if(p.mine&&p.i!==keep&&!p.out){p.back=true;p.safe=0;p.nest=-1;brawl.S.kill?0:0;s.uv?brawl.S.hurt(s,p,99999,s.P[by],'shot',1,1):brawl.S.chillBy(s,p,99999,s.P[by])}})";
  const me = async p => p.see('brawl.me');
  const [a, b, c] = [await me(A), await me(B), await me(C)];
  await C.see(`{const s=brawl.s,keep=-1,by=${a};${ko};0}`);
  await C.on('brawl.s.P[brawl.me].out');
  await C.on('window.REP>0');
  ok('whoever is out sees a replay', true);
  ok('and nobody else does', (await A.see('window.REP')) === 0 && (await B.see('window.REP')) === 0);
  await A.see(
    `{const s=brawl.s,keep=${a},by=${a};const go=()=>{${ko};s.P.filter(p=>p.mine&&p.i!==keep&&!p.out).length&&setTimeout(go,1500)};go();0}`,
  );
  await wait(6000);
  await B.see(`{const s=brawl.s,keep=-1,by=${a};${ko};0}`);
  for (const p of all) await p.on("!document.getElementById('result').hidden");
  const won = [await A.see('brawl.s.winner'), await B.see('brawl.s.winner'), await C.see('brawl.s.winner')];
  ok(
    'everybody agrees who won',
    won.every(w => w === a),
    JSON.stringify([won, a, b, c]),
  );
  const pods = [];
  for (const p of all) pods.push(await p.see("[...PODS].find(t=>/the Games/.test(t))||''"));
  ok('and everybody sees the podium', pods.every(Boolean), JSON.stringify(pods));
  await wait(1500);
  ok('the host can start another', !(await A.see("document.getElementById('bAgain').disabled")));
  await close(all);
}
if (run('games')) {
  // the host is the owner, so the room is open to the Labs games as well
  const fp = /ADMIN = '(\w+)'/.exec(fs.readFileSync(path.join(ROOT, 'js/shelf.js'), 'utf8'))[1],
    A = await phone('Brandt'),
    B = await phone('Tyler'),
    all = [A, B];
  await A.open();
  await A.g.evaluate(f => localStorage.setItem('lf-admin', f), fp);
  await A.open();
  await A.tap('bCreate');
  await A.on(LOBBY);
  await B.open('#' + (await A.says('lcode')));
  await B.tap('bInvite');
  await A.on(people(2));
  await wait(1500);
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
// The race between phones: a snowball lands even when one phone came back late and its race clock is behind, and a second box waits its turn.
if (run('dash')) {
  const { all, code } = await room('Brandt', 'Tyler');
  const [A, B] = all;
  await A.game(2);
  await wait(1200);
  await A.tap('bStart');
  for (const p of all) await p.on(PLAYING);
  await A.on('__lf.race().length>1&&__lf.race()[0].v>5');
  await wait(4000);
  await B.open('#' + code);
  if (await B.see("!document.getElementById('home').hidden")) await B.tap('bInvite');
  await B.on('__lf.race().length>1&&__lf.race().some(r=>r.v>5&&!r.net)');
  const seat = await A.see('__lf.g.pl.findIndex(p=>p.id===__lf.pid)'),
    other = 1 - seat;
  await B.g.evaluate(o => {
    const r = __lf.race()[o];
    window.__hits = 0;
    setInterval(() => {
      const t = r.tum > 0;
      if (t && !window.__was && r.gag === 0) window.__hits++;
      window.__was = t;
    }, 10);
  }, other);
  await A.g.evaluate(o => {
    const r = __lf.race()[o];
    r.spin = 0;
    r.item = 1;
    r.spare = 0;
  }, seat);
  await wait(400);
  await A.g.evaluate(() => document.getElementById('bItem').onpointerdown(new PointerEvent('pointerdown')));
  ok('the second item moves up', (await A.g.evaluate(o => __lf.race()[o].item, seat)) === 0);
  await B.on('window.__hits>0');
  ok('a snowball reaches the other phone', true);
  await close(all);
}
// Testers and the owner's dashboard. Needs the tester code: TESTER=code node tools/tests/rooms.mjs tester
if (run('tester') && process.env.TESTER) {
  const A = await phone('Brandt', 6, 390, 760),
    D = await phone('Brandt', 6, 1200, 850), // the owner's computer
    B = await phone('Tyler');
  const fp = /ADMIN = '(\w+)'/.exec(fs.readFileSync(ROOT + '/js/shelf.js', 'utf8'))[1],
    okey = Buffer.from(crypto.getRandomValues(new Uint8Array(56))).toString('base64');
  const type = (p, form, box, text) =>
    p.g.evaluate(
      (form, box, text) => {
        document.getElementById(box).value = text;
        document.getElementById(form).requestSubmit();
      },
      form,
      box,
      text,
    );
  // inside the notebook
  const N = "[...document.querySelectorAll('*')].find(e=>e.shadowRoot)?.shadowRoot",
    nb = (p, id) => p.g.evaluate(`${N}.getElementById('${id}').click()`),
    nsee = (p, q) => p.g.evaluate(`${N}.querySelector('.r').innerText`).then(t => (q ? q.test(t) : t)),
    non = (p, re) => p.on(`${re}.test(${N}?.querySelector('.r').innerText||'')`),
    write = async (p, text, how = 'send') => {
      await nb(p, 'pen');
      await p.g.evaluate(`{const t=${N}.getElementById('tx');t.value=${JSON.stringify(text)};t.oninput()}`);
      await nb(p, how);
      if (!(await nsee(p, how === 'send' ? /Sent/ : /Saved/))) throw new Error('not taken: ' + (await nsee(p)) + errors.join('\n'));
    },
    text = p => p.g.evaluate(() => document.querySelector('main')?.innerText || ''),
    don = (p, re) => p.on(`${re}.test(document.querySelector('main')?.innerText||'')`),
    press = (p, t) => p.g.evaluate(t => [...document.querySelectorAll('button')].find(b => b.textContent.trim().startsWith(t)).click(), t);

  await B.open();
  ok('nobody else sees the pencil', !(await B.g.evaluate(`!!${N}`)));
  await B.tap('bTest');
  await type(B, 'admF', 'admP', 'WRONG-CODE9');
  await B.on("/not a password/.test(document.getElementById('admE').textContent)");
  ok('a wrong code opens nothing', await B.see("document.getElementById('admOn').hidden"));
  await type(B, 'admF', 'admP', process.env.TESTER.toUpperCase() + ' ');
  await B.on("!document.getElementById('admOn').hidden");
  ok('a tester gets no dashboard link', await B.see("document.getElementById('admD').hidden"));
  await B.tap('admX');
  await B.on(`!!${N}?.getElementById('pen')`);
  await B.shot('n-home');

  // written before the owner is anywhere, in different games
  await write(B, 'Steering feels <b>great</b> now');
  await nb(B, 'shut').catch(() => {});
  await wait(1800);
  await write(B, 'An idea for later', 'keep');
  await wait(1900);
  for (const [f, game] of [
    ['brawl.html', 'Snowbrawl'],
    ['crew.html', 'Colony Crew'],
    ['founder.html', 'Founder Mode'],
  ]) {
    await B.g.goto(URL0 + f);
    await B.on(`!!${N}?.getElementById('pen')`);
    await wait(SHOTS ? 9000 : 2500);
    await B.shot('n-' + f.split('.')[0]);
    await nb(B, 'pen');
    ok(`the notebook knows it is in ${game}`, (await B.g.evaluate(`${N}.getElementById('gm').value`)) === game);
    if (f === 'brawl.html') await B.shot('n-write');
    await nb(B, 'shut');
    await write(B, 'Seen in ' + game);
    await wait(1900);
  }
  await nb(B, 'pen');
  await nb(B, 'tMine');
  ok('drafts follow from game to game', await nsee(B, /An idea for later/));
  await B.g.addScriptTag({ content: "setTimeout(()=>{throw new Error('penguin fell through the floor')})" });
  await wait(500);
  errors.splice(0, errors.length, ...errors.filter(e => !/fell through/.test(e)));

  // the owner's phone. Its password is not in here, so sign in by hand
  const boss = async p => {
    await p.g.goto(URL0 + 'admin.html');
    await p.on("!!document.getElementById('pw')");
    await p.g.evaluate(() => {
      document.getElementById('pw').value = 'not it';
      document.getElementById('in').requestSubmit();
    });
    await p.on('/not the owner/.test(document.body.innerText)');
    await p.g.evaluate((f, k) => (localStorage.setItem('lf-admin', f), localStorage.setItem('lf-okey', k)), fp, okey);
    await p.g.goto(URL0 + 'notes.html');
    await p.on(`!!${N}?.getElementById('code')`);
    await p.g.evaluate(`{const r=${N};r.getElementById('code').value=${JSON.stringify(process.env.TESTER)};r.querySelector('form').requestSubmit()}`);
    await p.on(`!!${N}?.getElementById('tx')`);
    await p.g.goto(URL0 + 'admin.html');
    await p.on("!!document.querySelector('main')");
  };
  await boss(A);
  ok('a wrong owner password opens nothing', true);
  await don(A, /<b>great<\/b>[^]*Founder|Founder[^]*<b>great<\/b>/);
  ok('notes from every game reach the dashboard, as plain text', !(await A.see("!!document.querySelector('main .t b')")));
  ok('drafts stay with the tester', !/idea for later/.test(await text(A)));
  await A.shot('d-today');
  await A.tap('t-health');
  await don(A, /fell through the floor/);
  ok('a crash reports itself', true);
  await A.shot('d-health');
  await A.tap('t-testers');
  await don(A, /Tyler/);
  ok('the owner sees who is testing', true);
  await A.shot('d-testers');

  // an answer goes back
  await A.tap('t-feedback');
  await A.g.evaluate(() => [...document.querySelectorAll('.row')].find(r => /great/.test(r.innerText)).click());
  await press(A, 'Working on it');
  await A.g.evaluate(() => {
    const t = document.querySelector('.more textarea');
    t.value = 'Thank you Tyler!';
    t.oninput();
  });
  await A.g.evaluate(() => document.querySelector('.open').scrollIntoView());
  await A.shot('d-note');
  await press(A, 'Send reply');
  await non(B, /Working on it[^]*Thank you Tyler/);
  ok('the tester sees the answer and where it stands', true);
  await B.shot('n-mine');

  // the owner's computer catches up, and what it does shows on the phone
  await boss(D);
  await don(D, /Founder/);
  await D.tap('t-feedback');
  await don(D, /great/);
  ok('a second device of the owner has the same notes', /Working on it/.test(await text(D)));
  await D.shot('d-wide');
  await D.g.evaluate(() => [...document.querySelectorAll('.row')].find(r => /Colony Crew/.test(r.innerText)).click());
  await press(D, 'Fixed');
  await don(A, /great/);
  await A.on("!/Seen in Colony/.test(document.querySelector('main').innerText)");
  ok('and what it changes reaches the first one', true);
  await D.tap('t-today');
  await D.shot('d-today-wide');

  // muted: nothing new from that phone
  await A.tap('t-testers');
  await press(A, 'Mute');
  await nb(B, 'shut');
  await write(B, 'Let me back in');
  await wait(3000);
  ok('a muted phone gets nothing through', !/Let me back in/.test(await A.see("localStorage.getItem('lf-notes')")));
  const back = await A.see("localStorage.getItem('lf-notes')");
  await A.g.reload();
  await A.on("!!document.querySelector('main')");
  await wait(2500);
  ok(
    'it is all there after a reload, once',
    JSON.parse(await A.see("localStorage.getItem('lf-notes')")).filter(n => /great/.test(n.x)).length === 1 && back.length > 100,
  );
  await close([A, B, D]);
}
ok('no script errors', !errors.length, [...new Set(errors)].slice(0, 5).join('\n'));
console.log(`${good} passed, ${bad} failed`);
await browser.close();
process.exit(bad ? 1 : 0);
