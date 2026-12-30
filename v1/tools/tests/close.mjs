// Playtest 1 of Snowbrawl's Close view (SB-01 to SB-13), measured the way the report asks.
// Run: BUILD=/dir/with/node_modules node tools/tests/close.mjs   (SHOTS=/dir keeps pictures)
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
const pp = createRequire((process.env.BUILD || process.cwd()) + '/x.js')('puppeteer-core'),
  root = new URL('../../', import.meta.url).pathname,
  TYPE = { html: 'text/html', js: 'text/javascript', webp: 'image/webp', woff2: 'font/woff2' },
  srv = http
    .createServer((q, r) => {
      try {
        const u = q.url.split('?')[0],
          b = fs.readFileSync(root + u);
        r.setHeader('content-type', TYPE[u.split('.').pop()] || 'application/octet-stream');
        r.end(b);
      } catch {
        r.statusCode = 404;
        r.end();
      }
    })
    .listen(0);
let n = 0,
  bad = 0;
const errs = [],
  ok = (t, v, x = '') => {
    n++;
    if (!v) bad++;
    console.log(v ? 'ok  ' : 'FAIL', t, x);
  };
const b = await pp.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  protocolTimeout: 600000,
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const page = async (w, h, phone = true) => {
  const g = await (await b.createBrowserContext()).newPage();
  g.on('pageerror', e => errs.push(e.message));
  await g.setViewport({ width: w, height: h, deviceScaleFactor: process.env.SHOTS ? 1 : 0.4, isMobile: phone, hasTouch: phone });
  await g.evaluateOnNewDocument(() => {
    window.__hand = 1;
    window.play1 = (mode, map, view = 1) => {
      document.querySelector(`[data-v=${mode}]`).click();
      brawl.opt.map = map;
      brawl.look.mine = view;
      brawl.play();
      brawl.s.wait = 0.01;
      run(0.2);
    };
    window.T1 = 50;
    window.run = (s, dt = 0.05) => {
      for (let i = 0; i < Math.round(s / dt); i++) brawl.tickBy(dt, (T1 += dt));
    };
    window.blank = on => {
      window.R0 ??= brawl.renderer.render;
      brawl.renderer.render = on ? () => {} : R0;
    };
    window.still = () => brawl.s.P.forEach((p, i) => i !== brawl.me && Object.assign(p, { bot: false, vx: 0, vz: 0, chg: 0 }));
  });
  await g.goto(`http://localhost:${srv.address().port}/brawl.html`);
  await g.waitForFunction('window.brawl&&!document.getElementById("load")', { timeout: 120000 });
  return g;
};
const g = await page(390, 844),
  see = (f, ...a) => g.evaluate(f, ...a),
  shot = t => process.env.SHOTS && g.screenshot({ path: `${process.env.SHOTS}/sb-${t}.png` });
// 13
ok('SB-13 the camera can be picked before a match', await see(() => {
  const B = [...document.querySelectorAll('#myVs button')];
  if (B.length !== 3 || !B[1].checkVisibility()) return false;
  B[1].click();
  return brawl.look.mine === 1 && B[1].getAttribute('aria-pressed') === 'true' && localStorage.getItem('lf-eye-brawl') === '1';
}));
await shot('13-menu');
// 1
const edge = await see(() => {
  blank(true);
  const out = {};
  for (const map of ['bay', 'ship', 'rink']) {
    play1('dm', map);
    still();
    let worst = 0,
      far = 0;
    for (let a = 0; a < 16; a++) {
      const p = brawl.s.P[brawl.me],
        A = (a / 16) * 6.2832;
      brawl.s.P.forEach((q, i) => i !== brawl.me && Object.assign(q, { x: 0, z: 0, frozen: true, safe: 9 }));
      brawl.s.C.length = 0;
      Object.assign(p, { x: Math.sin(A) * 2, z: Math.cos(A) * 2, vx: 0, vz: 0, kb: 0, frozen: false, chill: 0, dead: false });
      for (let k = 0; k < 420; k++) {
        const x = p.x,
          z = p.z;
        brawl.S.step(brawl.s, { [brawl.me]: { mx: Math.sin(A), mz: Math.cos(A) } });
        brawl.s.events.length = 0;
        brawl.s.clock = 200;
        far = Math.max(far, Math.hypot(p.x, p.z));
        if (Math.hypot(x, z) > 1.5) worst = Math.max(worst, Math.hypot(p.x - x, p.z - z));
      }
    }
    out[map] = far > 6 ? +worst.toFixed(3) : 99; // 99: never got to the edge
  }
  return out;
});
ok('SB-01 walking into the edge never throws you', Object.values(edge).every(v => v < 0.25), JSON.stringify(edge));
// 5
const goal = await see(() => {
  play1('dm', 'bay');
  still();
  const to = +/First to (\d+)/.exec(document.body.textContent)[1]; // what the menu says
  brawl.s.score[0] = to - 1;
  run(0.5);
  const a = brawl.s.over;
  brawl.s.score[0] = to;
  run(0.5);
  return [a, brawl.s.over, to];
});
ok('SB-05 Deathmatch ends on the number in the menu', !goal[0] && goal[1] > 0 && goal[2] === 25, 'first to ' + goal[2]);
// 4
const back = await see(() => {
  let worst = 0,
    c = 0;
  for (let i = 0; i < 20; i++) {
    if (i % 10 === 0) play1('dm', ['bay', 'ship'][i / 10]), still();
    const p = brawl.s.P[brawl.me];
    brawl.look.yaw = Math.random() * 6.28;
    brawl.look.pitch = 0.4;
    Object.assign(p, { dead: true, deadT: 0.05, frozen: false });
    run(0.3);
    if (p.dead) continue;
    c++;
    const w = Math.atan2(-p.x, -p.z) - brawl.look.yaw;
    worst = Math.max(worst, Math.abs(Math.atan2(Math.sin(w), Math.cos(w))));
  }
  return [c, worst * 57.3];
});
ok('SB-04 you come back facing the middle', back[0] === 20 && back[1] < 20, `${back[0]} returns, at most ${back[1].toFixed(0)} degrees off`);
// 8
const red = await see(() => {
  play1('dm', 'bay');
  still();
  const s = brawl.s,
    p = s.P[brawl.me],
    q = s.P.find(q => q.team !== p.team),
    cls = [];
  s.P.forEach(o => o !== p && o !== q && Object.assign(o, { x: 0, z: 9 * (o.i % 2 ? 1 : -1) }));
  for (const wall of [0, 1]) {
    s.C.length = 0;
    if (wall) for (let i = -3; i <= 3; i++) s.C.push({ x: i * 0.6, z: 0, h: 4, h0: 4, a: 0, solid: false });
    Object.assign(p, { x: 0, z: 2.5, vx: 0, vz: 0, chill: 0, frozen: false, dead: false });
    Object.assign(q, { x: 0, z: -2.5, vx: 0, vz: 0, chill: 0, frozen: false, dead: false });
    brawl.look.yaw = Math.PI;
    brawl.look.pitch = 0;
    for (let i = 0; i < 3; i++) (brawl.look.yaw = Math.PI), run(0.05);
    cls.push(document.getElementById('xh').className);
  }
  return cls;
});
ok('SB-08 red with a clear line, grey behind cover', /\bon\b/.test(red[0]) && /\bblk\b/.test(red[1]) && !/\bon\b/.test(red[1]), JSON.stringify(red));
// 7
const mine = await see(() => {
  brawl.s.P[brawl.me].chill = 40;
  run(0.1);
  const r = document.getElementById('myHp').getBoundingClientRect(),
    v = brawl.V()[brawl.me];
  return [v.bar.visible, r.width, r.top / innerHeight, getComputedStyle(document.getElementById('myHp')).getPropertyValue('--u')];
});
ok('SB-07 your own health is under the scores, not on the ice', !mine[0] && mine[1] > 80 && mine[2] < 0.15 && Math.abs(mine[3] - 0.6) < 0.05, mine.join());
// 3
const flash = await see(() => {
  const s = brawl.s,
    p = s.P[brawl.me],
    q = s.P.find(q => q.team !== p.team),
    h = document.getElementById('hurt'),
    out = [];
  brawl.look.yaw = Math.PI; // looking towards -z, so right is +x
  for (const [x, z] of [[4, 0], [-4, 0], [0, 4]]) {
    Object.assign(q, { x: p.x + x, z: p.z + z });
    s.events.push({ k: 'hit', i: p.i, by: q.i, n: 10, c: 0, ux: 0, uz: 0 });
    run(0.05);
    out.push([parseFloat(h.style.getPropertyValue('--hx')), parseFloat(h.style.getPropertyValue('--hy')), h.className]);
  }
  Object.assign(q, { x: p.x, z: p.z + 5, yaw: Math.PI, chg: 0.5 });
  q.chg = 0.5;
  brawl.V();
  return out;
});
ok('SB-03 the flash is on the side the hit came from', flash[0][0] > 90 && flash[1][0] < 10 && flash[2][1] > 90, JSON.stringify(flash));
const warn = await see(() => {
  play1('dm', 'bay');
  let seen = 0,
    cued = 0;
  const s = brawl.s,
    p = s.P[brawl.me],
    q = s.P.find(q => q.team !== p.team);
  still();
  s.C.length = 0;
  for (let i = 0; i < 10; i++) {
    Object.assign(p, { x: 0, z: 0, vx: 0, vz: 0, chill: 0, hp: 140, frozen: false, dead: false });
    Object.assign(q, { x: 0, z: 6, vx: 0, vz: 0, frozen: false, dead: false, ammo: 3, yaw: Math.PI, cool: 0 });
    brawl.look.yaw = Math.PI;
    let first = -1,
      hit = -1;
    for (let k = 0; k < 40 && hit < 0; k++) {
      if (k < 9) q.chg = 0.06 * (k + 1), (q.yaw = Math.PI);
      if (k === 9) brawl.S.fire(s, q, 0, -6);
      const c = p.chill;
      run(0.05);
      if (first < 0 && document.querySelector('#arrows .hot')) first = k;
      if (p.chill > c + 1 || p.frozen) hit = k;
    }
    if (hit >= 0) seen++, first >= 0 && (hit - first) * 0.05 >= 0.3 && cued++;
  }
  return [seen, cued];
});
ok('SB-03 a throw from behind is announced at least 0.3 s ahead', warn[0] >= 8 && warn[1] === warn[0], `${warn[1]} of ${warn[0]}`);
// 6 and 10, in real bot play
const play = await see(() => {
  let wide = 0,
    frames = 0,
    cutN = 0,
    cutOk = 0,
    kos = 0;
  const V3 = brawl.view.cam?.position?.constructor;
  for (const map of ['bay', 'ship', 'rink'])
    for (let m = 0; m < 2; m++) {
      play1('dm', map);
      const me = brawl.me;
      let was = false;
      for (let i = 0; i < 20 * 50 && !brawl.s.over; i++) {
        const s = brawl.s,
          p = s.P[me];
        s.score[0] = s.score[1] = 0;
        // wander, and look at the nearest rival
        const q = s.P.filter(q => q.team !== p.team && !q.dead).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
        if (q && brawl.look.yaw !== null) brawl.look.yaw = Math.atan2(q.x - p.x, q.z - p.z);
        run(0.05);
        const cam = brawl.cam,
          cutting = document.body.classList.contains('cut');
        if (!cutting) {
          frames++;
          brawl.V().forEach((v, k) => {
            if (k === me || !v.tag.visible) return;
            const d = Math.hypot(v.k.x - cam.position.x, v.k.z - cam.position.z),
              px = innerHeight / (2 * Math.tan((cam.fov * Math.PI) / 360) * Math.max(0.3, d));
            if (v.bar.visible) wide = Math.max(wide, px * v.bar.scale.x);
            if (v.am.visible) wide = Math.max(wide, px * 0.61 * v.am.scale.x);
          });
        } else {
          if (!was) kos++;
          cutN++;
          const inView = k => {
            const v = brawl.V()[k];
            if (!v || v.k.hidden) return false;
            const o = v.die ? { x: v.die.x, y: Math.max(0, v.die.y || 0), z: v.die.z } : { x: v.k.x, y: 0, z: v.k.z };
            const w = cam.position.clone().set(o.x, o.y + 0.7, o.z).project(cam);
            return Math.abs(w.x) < 1 && Math.abs(w.y) < 1 && w.z < 1;
          };
          if (s.P.some((_, k) => inView(k))) cutOk++;
        }
        was = cutting;
      }
    }
  return { wide: Math.round(wide), frames, kos, share: +(cutOk / cutN).toFixed(2) };
});
ok('SB-06 no marker grows past 80 pixels', play.wide < 80 && play.frames > 1000, `${play.wide} px, ${play.frames} frames`);
ok('SB-10 the knockout camera always has somebody in it', play.kos >= 10 && play.share >= 0.9, `${play.share * 100}% of the time, ${play.kos} knockouts`);
// 9
const rink = await see(() => {
  play1('dm', 'rink');
  still();
  const s = brawl.s,
    p = s.P[brawl.me];
  let out = 0,
    lost = 0;
  s.C.length = 0;
  s.P.forEach((q, i) => i !== brawl.me && Object.assign(q, { x: 0, z: 0 }));
  for (let a = 0; a < 24; a++)
    for (const pitch of [-0.6, 0, 0.5]) {
      const A = (a / 24) * 6.2832,
        r = brawl.S.rim(s, Math.sin(A), Math.cos(A)) - 0.3;
      Object.assign(p, { x: Math.sin(A) * r, z: Math.cos(A) * r, vx: 0, vz: 0, frozen: false, dead: false, chill: 0 });
      brawl.look.yaw = A + Math.PI;
      brawl.look.pitch = pitch;
      for (let k = 0; k < 6; k++) (brawl.look.yaw = A + Math.PI), run(0.05);
      const c = brawl.cam.position,
        w = c.clone().set(brawl.V()[brawl.me].k.x, 1.2, brawl.V()[brawl.me].k.z).project(brawl.cam);
      if (Math.hypot(c.x, c.z) > brawl.S.rim(s, c.x, c.z) + 1.5 || c.y < 1.2) out++;
      if (!(Math.abs(w.x) < 1 && Math.abs(w.y) < 1 && w.z < 1)) lost++;
    }
  return [out, lost];
});
ok('SB-09 by the boards the camera keeps out of the crowd and your penguin in the picture', !rink[0] && !rink[1], `${rink[0]} and ${rink[1]} of 72`);
await see(() => {
  blank(false);
  brawl.look.pitch = 0;
  run(0.3);
});
await shot('09-rink');
// 11
const c = await g.createCDPSession(),
  touch = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] }),
  mid = id =>
    see(i => {
      const r = document.getElementById(i).getBoundingClientRect();
      return [r.x + r.width / 2, r.y + r.height / 2, r.width];
    }, id);
await see(() => {
  play1('dm', 'bay');
  still();
});
const f = await mid('fire');
let off = 0,
  thrown = 0;
for (let i = 0; i < 10; i++) {
  await see(() => (Object.assign(brawl.s.P[brawl.me], { ammo: 3, cool: 0, frozen: false, chill: 0, dead: false }), run(0.3)));
  await touch('touchStart', f[0], f[1]);
  await see(() => run(0.4));
  const x = await mid('nix');
  if (!i) await shot('11-cancel');
  await touch('touchMove', x[0], x[1]);
  await see(() => run(0.1));
  await touch('touchEnd');
  await see(() => run(0.15));
  if ((await see(() => brawl.s.P[brawl.me].ammo)) === 3 && x[2] > 60) off++;
  await see(() => run(0.4));
  await touch('touchStart', f[0], f[1]);
  await see(() => run(0.4));
  await touch('touchMove', f[0] - 30, f[1]);
  await touch('touchEnd');
  await see(() => run(0.15));
  if ((await see(() => brawl.s.P[brawl.me].ammo)) < 3) thrown++;
}
ok('SB-11 letting go over Cancel calls a throw off, anywhere else throws', off === 10 && thrown === 10, `${off} and ${thrown} of 10`);
// 12
const feet = await see(() => {
  blank(true);
  const slide = dir => {
    play1('dm', 'bay');
    still();
    const s = brawl.s,
      p = s.P[brawl.me];
    s.C.length = 0;
    let body = 0,
      foot = 0;
    const v = brawl.V()[brawl.me];
    let was = null;
    brawl.look.yaw = 0;
    brawl.I.sy = 0;
    p.z = -5;
    for (let i = 0; i < 150; i++) {
      brawl.look.yaw = 0;
      brawl.I.sy = -dir;
      const z = v.k.z;
      if (Math.abs(p.z) > 5) (p.z = -Math.sign(p.z) * 5 * 0 - 3 * dir), (p.x = 0);
      run(1 / 60, 1 / 60);
      const dz = v.k.z - z,
        F = [0, 1].map(n => [v.foot[n].position.y, v.foot[n].position.z * Math.cos(v.k.yaw)]),
        n = F[0][0] < F[1][0] ? 0 : 1;
      if (i > 40 && Math.abs(dz) < 0.3 && was && was.n === n) (body += Math.abs(dz)), (foot += Math.abs(dz + F[n][1] - was.F[n][1]));
      was = { n, F };
    }
    brawl.I.sy = 0;
    return foot / body;
  };
  return [slide(1), slide(-1)];
});
ok('SB-12 the planted foot stays put, forwards and backwards', feet[0] < 0.5 && feet[1] < 0.5, feet.map(q => Math.round(q * 100) + '%').join(', '));
await g.close();
// 2
for (const view of [1, 2]) {
  const d = await page(1100, 700, false);
  await d.evaluate(v => (play1('dm', 'bay', v), still()), view);
  await d.mouse.move(500, 350);
  await d.mouse.click(500, 350);
  await new Promise(r => setTimeout(r, 400));
  const locked = await d.evaluate(() => document.pointerLockElement?.id);
  let t = 0;
  for (let i = 0; i < 10; i++) {
    await d.evaluate(() => (Object.assign(brawl.s.P[brawl.me], { ammo: 3, cool: 0, chill: 0, frozen: false, dead: false }), run(0.4)));
    await d.mouse.down();
    await d.evaluate(() => run(0.4));
    await d.mouse.up();
    await d.evaluate(() => run(0.15));
    if ((await d.evaluate(() => brawl.s.P[brawl.me].ammo)) < 3) t++;
  }
  ok(`SB-02 on a computer every click throws, view ${view}`, t === 10, `${t} of 10, mouse held by ${locked}`);
  await d.close();
}
ok('no script errors', !errs.length, errs.slice(0, 2).join(' | '));
console.log(`${n - bad} of ${n} passed`);
await b.close();
srv.close();
process.exit(bad ? 1 : 0);
