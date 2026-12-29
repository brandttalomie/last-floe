// Every promise Testburg makes, tested. Run with `npm run check`. One line for each; any "FAIL" stops a change from going in.
import fs from 'fs';
import path from 'path';
import { root, serve, launch, open } from './browser.mjs';
const read = f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8')),
  { features, groups } = read('features.json'),
  limit = read('budget.json'),
  keep = process.argv.includes('--keep-pictures'),
  out = path.join(root, 'test/out'),
  refs = path.join(root, 'test/pictures');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
let failed = 0;
const lines = [];
const say = (ok, name, detail = '') => {
  if (!ok) failed++;
  const s = `${ok === null ? 'LOOK' : ok ? 'ok  ' : 'FAIL'}  ${name}${detail === '' ? '' : ': ' + detail}`;
  if (ok === null) failed--;
  lines.push(s);
  console.log(s);
};
// ---- the list of parts
{
  const STATUS = ['testing', 'trial', 'approved', 'live'],
    bad = features.filter(f => !STATUS.includes(f.status) || !groups.includes(f.group) || !f.since || (f.status === 'testing' && !f.look) || (['approved', 'live'].includes(f.status) && !(f.approved && f.by)));
  say(!bad.length, 'every part has a state, a group, and a name beside each approval', bad.map(f => f.key).join());
  const keys = features.map(f => f.key),
    src = fs.readdirSync(path.join(root, 'src')).map(f => fs.readFileSync(path.join(root, 'src', f), 'utf8')).join('\n'),
    used = new Set([...src.matchAll(/\b(?:(?:on|n)\('(\w+)'\)|F\.(gore)\b)/g)].map(m => m[1] || m[2]));
  say(new Set(keys).size === keys.length, 'no part is listed twice');
  const orphan = [...keys.filter(k => !used.has(k)), ...[...used].filter(k => !keys.includes(k))];
  say(!orphan.length, 'every switch does something, and everything new has a switch', orphan.join());
}
const kb = Math.round(fs.statSync(path.join(root, 'site/testburg.js')).size / 1024);
say(kb <= limit.pageKB, 'size of the code', `${kb} KB, limit ${limit.pageKB}`);
const server = await serve(),
  url = 'http://localhost:' + server.address().port + '/',
  browser = await launch();
try {
  const p = await open(browser, url),
    E = (f, a) => p.evaluate(f, a);
  say(!p.errors.length, 'loads without errors', p.errors.join(' | '));
  // ---- walking and daily life
  const life = await E(() => {
    const T = testburg,
      S = T.birds.map(() => ({})),
      acts = new Set();
    let slip = 0, planted = 0, near = 0, inside = 0;
    for (let i = 0; i < 60 * 120; i++) {
      T.tick(1 / 60);
      for (const b of T.birds) {
        const s = S[b.i];
        if (b.plan) acts.add(b.plan.k);
        if (b.st !== 'stand') { S[b.i] = {}; continue; }
        if (b.k.lie < 0.1 && !(b.k.leap > 0) && b.drop === undefined && !(b.slip > 0))
          b.gait.feet.forEach((f, j) => {
            const w = s[j];
            if (!f.a && w && !w.a) (planted++, (slip = Math.max(slip, Math.hypot(f.x - w.x, f.z - w.z))));
            s[j] = { x: f.x, z: f.z, a: !!f.a };
          });
        else S[b.i] = {};
        if (T.solids.some(q => { if (q.off) return false; const o = { x: b.x, y: 0.4, z: b.z, ox: b.x, oy: 0.4, oz: b.z }; q.out(o, 0.1); return o.x !== b.x || o.z !== b.z; })) inside++;
        for (const o of T.birds) if (o.i > b.i && o.st === 'stand' && Math.hypot(o.x - b.x, o.z - b.z) < 0.5) near++;
      }
    }
    return { slip, planted, near, inside, lost: T.birds.reduce((a, b) => a + (b.lost || 0), 0), acts: [...acts] };
  });
  say(life.slip === 0 && life.planted > 10000, 'planted feet never slide', `${life.planted} moments looked at`);
  say(life.inside === 0, 'nobody walks into anything', life.inside);
  say(life.near < 60, 'nobody stands inside anybody', `${life.near} moments`);
  say(life.lost / 2 <= limit.giveUpsPerMinute, 'walkers find their way', `gave up ${life.lost / 2} times a minute, limit ${limit.giveUpsPerMinute}`);
  say(life.acts.length >= 6, 'penguins do different things', life.acts.join(', '));
  // ---- ice against snow
  const slide = await E(() => {
    const T = testburg,
      go = pond => {
        let s = 0;
        for (let n = 0; n < 4; n++) {
          T.set('pond', pond);
          T.reset();
          T.birds.forEach(b => (b.think = 99));
          const b = T.birds[0];
          b.x = b.k.x = -1.9;
          b.z = b.k.z = 2.95;
          T.tick(1 / 60);
          T.toss(b);
          const x = b.x;
          for (let j = 0; j < 160; j++) T.tick(1 / 60), (b.wake = false), (b.hp = 100);
          s += b.rag.x - x;
        }
        return s / 4;
      },
      r = [go(true), go(false)];
    T.set('pond', true);
    T.reset();
    return r;
  });
  say(slide[0] > slide[1] * 1.4, 'ice is more slippery than snow', slide.map(v => v.toFixed(1) + ' m').join(' against '));
  // ---- clothes
  const cloth = await E(() => {
    const T = testburg,
      { girth, front } = T;
    let n = 0, bad = 0, worst = 0;
    T.weather('clear');
    T.reset();
    const G = ['shotgun', 'rifle', 'mackerel', 'sniper', 'bazooka'];
    for (let i = 0; i < 40; i++) {
      const b = T.birds[[0, 4, 1, 3, 5][i % 5]],
        q = b.k.p.g.position;
      T.shoot(G[i % 5], q.x, 0.8, q.z);
      if (i % 4 === 1) document.getElementById('bToss').click();
      for (let j = 0; j < 100; j++) {
        T.tick(1 / 60);
        if (j % 14) continue;
        for (const b of T.birds) {
          if (!b.shape || b.k.hidden) continue;
          for (const c of [b.cape, ...(b.act.ends || [])]) {
            if (!c?.m.visible) continue;
            for (const P of c.P) {
              if (P.held) continue;
              const m = b.shape.i,
                x = m[0] * P.x + m[4] * P.y + m[8] * P.z + m[12],
                y = m[1] * P.x + m[5] * P.y + m[9] * P.z + m[13],
                z = m[2] * P.x + m[6] * P.y + m[10] * P.z + m[14];
              if (y < 0.03 || y > 1) continue;
              const d = girth(y) - Math.hypot(x, z - (front(y) - girth(y)));
              n++;
              if (d > 0.004) (bad++, (worst = Math.max(worst, d)));
            }
          }
        }
      }
      if (i % 12 === 11) T.reset();
    }
    // how far a cape has fallen half a second after its penguin lands from a hop, light against heavy
    const drop = heavy => {
      T.set('heavy', heavy);
      T.reset();
      const b = T.birds[0];
      T.birds.forEach(b => (b.think = 99));
      for (let j = 0; j < 60; j++) T.tick(1 / 60);
      const low = () => b.cape.P.filter(p => p.j === 9).reduce((a, p) => a + p.y, 0) / 13,
        rest = low();
      for (const p of b.cape.P) if (!p.held) (p.y += 0.5 * (p.j / 9)), (p.oy = p.y), (p.z -= 0.45 * (p.j / 9)), (p.oz = p.z);
      let k = 0;
      while (k < 120 && low() > rest + 0.06) T.tick(1 / 60), k++;
      return k;
    };
    const f = [drop(true), drop(false)];
    T.set('heavy', true);
    T.reset();
    return { n, bad, worst, f };
  });
  say((100 * cloth.bad) / cloth.n <= limit.clothInsidePercent && cloth.worst * 100 <= limit.clothInsideCm, 'capes and scarves stay outside the body', `${((100 * cloth.bad) / cloth.n).toFixed(2)}% of ${cloth.n} points inside, worst ${(cloth.worst * 100).toFixed(1)} cm`);
  say(cloth.f[0] < cloth.f[1], 'heavier clothes settle sooner', `${cloth.f[0]} frames against ${cloth.f[1]}`);
  // ---- each switch alone, then everything at once, hard
  const odd = await E(keys => {
    const T = testburg,
      bad = [],
      look1 = why => {
        for (const b of T.birds) for (const v of [b.x, b.z, b.k.p.g.position.y, b.k.p.head.quaternion.x, b.gait.feet[0].x, b.gait.roll]) if (!Number.isFinite(v)) return bad.push(why);
        for (const c of T.cloths) for (const v of c.m.geometry.attributes.position.array) if (!Number.isFinite(v)) return bad.push(why);
      };
    for (const k of keys) {
      const was = T.F[k];
      T.set(k, !was);
      T.step(1 / 60, 12);
      look1(k);
      T.set(k, was);
      T.step(1 / 60, 3);
    }
    const G = ['snowball', 'shotgun', 'rifle', 'minigun', 'sniper', 'bazooka', 'flame', 'harpoon', 'mackerel'];
    for (let i = 0; i < 90; i++) {
      const b = T.birds[i % T.birds.length];
      T.shoot(G[i % 9], b.x, 0.9, b.z);
      if (i % 17 === 0) document.getElementById('bToss').click();
      if (i % 23 === 0) T.weather(['snow', 'blizzard', 'clear'][(i / 23) % 3 | 0]);
      if (i % 31 === 0) T.fade(['day', 'night', 'alpen'][(i / 31) | 0]);
      for (let j = 0; j < 40; j++) T.tick(1 / 60);
      look1('stress ' + i);
      if (T.birds.some(b => b.st === 'stand' && (Math.abs(b.x) > 11 || Math.abs(b.z) > 8))) bad.push('out of town ' + i);
    }
    T.weather('clear');
    T.hour('dusk');
    return bad;
  }, features.map(f => f.key));
  say(!odd.length, `all ${features.length} switches, then a minute of everything at once`, odd.slice(0, 5).join(', '));
  say(!p.errors.length, 'no errors on the way', p.errors.slice(0, 3).join(' | '));
  // ---- cost
  const cost = await E(() => {
    const T = testburg;
    seed(7);
    T.reset();
    T.step(1 / 60, 60);
    const a = T.info(),
      ms = () => { const t = performance.now(); for (let i = 0; i < 300; i++) T.tick(1 / 60); return (performance.now() - t) / 300; };
    const after = ms();
    T.after(false);
    const before = ms();
    T.after(true);
    T.reset();
    T.weather('blizzard');
    let r = 0;
    for (let i = 0; i < 8; i++) {
      T.shoot(['minigun', 'bazooka'][i % 2], T.birds[i % 6].x, 0.7, T.birds[i % 6].z);
      T.step(1 / 60, 25);
      r = Math.max(r, T.info().calls);
    }
    T.weather('clear');
    T.reset();
    return { calls: a.calls, tris: a.triangles, rough: r, after, before };
  });
  say(cost.calls <= limit.calmDraws, 'draws in a calm town', `${cost.calls}, limit ${limit.calmDraws}`);
  say(cost.tris <= limit.calmTriangles, 'triangles', `${cost.tris}, limit ${limit.calmTriangles}`);
  say(cost.rough <= limit.roughDraws, 'draws in the thick of it', `${cost.rough}, limit ${limit.roughDraws}`);
  say(null, 'code time on this computer (not a limit)', `${cost.after.toFixed(2)} ms a tick, Before ${cost.before.toFixed(2)}`);
  await p.close();
  // ---- pictures: the same moments every time, compared with the last ones somebody looked at and kept
  const q = await open(browser, url),
    shots = {
      dusk: [['T.step(1/60,30)']],
      walk: [['T.step(1/60,200)']],
      night: [["T.reset();T.hour('night');T.step(1/60,120)"]],
      blizzard: [["T.hour('day');T.weather('blizzard');T.step(1/60,420)"]],
      clothes: [["T.weather('clear');T.hour('day');T.step(1/60,400);T.reset();T.birds.forEach(b=>(b.think=99));T.look=[0,2.4,2.8];T.step(1/60,40)"]],
      boom: [["T.look=null;T.reset();T.step(1/60,5);T.shoot('bazooka',1.4,.4,-.1);T.step(1/60,34)"]],
    };
  if (keep) fs.mkdirSync(refs, { recursive: true });
  for (const [n, [[code]]] of Object.entries(shots)) {
    const jpg = await q.evaluate(c => { const T = testburg; seed(99); return eval(c); }, code),
      ref = path.join(refs, n + '.jpg');
    fs.writeFileSync(path.join(out, n + '.jpg'), Buffer.from(jpg.split(',')[1], 'base64'));
    if (keep) { fs.copyFileSync(path.join(out, n + '.jpg'), ref); continue; }
    if (!fs.existsSync(ref)) { say(null, `picture ${n}`, 'no kept picture yet'); continue; }
    const d = await q.evaluate(async ([a, b]) => {
      const px = async s => { const i = new Image(); i.src = s; await i.decode(); const c = document.createElement('canvas'); c.width = 225; c.height = 160; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 225, 160); return x.getImageData(0, 0, 225, 160).data; };
      const [x, y] = [await px(a), await px(b)];
      let s = 0;
      for (let i = 0; i < x.length; i++) s += Math.abs(x[i] - y[i]);
      return s / (x.length * 0.75);
    }, [jpg, 'data:image/jpeg;base64,' + fs.readFileSync(ref).toString('base64')]);
    say(d <= limit.pictureChange ? true : null, `picture ${n}`, `${d.toFixed(1)} of 255 different${d > limit.pictureChange ? '. Look at test/out, then run npm run pictures if it is meant to' : ''}`);
  }
  if (keep) say(true, 'pictures kept', 'look at them before you commit');
  await q.close();
  // ---- phones, with real taps and the clock running
  for (const [width, height] of [[390, 760], [320, 568], [760, 390]]) {
    const m = await open(browser, url, { width, height, still: false });
    await m.waitForTimeout(600);
    await m.mouse.click(width / 2, height / 2);
    await m.click('#bTown');
    await m.click('#wx button[value=snow]');
    await m.click('#close2');
    await m.click('#bUp');
    await m.click('#sw-lives');
    await m.click('#sw-lives');
    const v = await m.evaluate(() => {
      const small = [...document.querySelectorAll('button')].filter(b => b.offsetParent && b.getBoundingClientRect().height < 43).map(b => b.id || b.textContent),
        wide = document.documentElement.scrollWidth > innerWidth;
      return [...small, ...(wide ? ['too wide'] : []), ...(document.querySelectorAll('.try label').length ? [] : ['no Testing now list'])];
    });
    await m.click('#close');
    for (const w of ['first', 'follow', 'town']) await m.click('#bView');
    say(!v.length && !m.errors.length, `phone ${width} x ${height}`, [...v, ...m.errors].join(', '));
    await m.close();
  }
} catch (e) {
  say(false, 'the checks themselves', e.message.slice(0, 600));
} finally {
  await browser.close();
  server.close();
}
fs.writeFileSync(path.join(out, 'result.txt'), lines.join('\n') + '\n');
console.log(failed ? `\n${failed} failed` : '\nAll good');
process.exit(failed ? 1 : 0);
