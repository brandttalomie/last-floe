// The three speed tests behind Menu, Tests: the full one, the quick one, and the one that finds what is slow.
// They set the town up, measure, and put everything back. What belongs to main.js is reached through `app`.
import FEATURES from '../features.json';
import RESULTS from '../results.json';
import BUDGET from '../budget.json';
import { version } from '../package.json';
import { store } from './note.js';
import { perf, costs } from './perf.js';
import { cloths } from './cloth.js';
import { range } from './range.js';
import { sky, setWeather } from './weather.js';
import { wake } from './sound.js';
import { V, r2 } from './util.js';
const { min, max } = Math,
  $ = id => document.getElementById(id),
  VER = version.split('.')[0],
  NEW = FEATURES.features.filter(f => f.status === 'testing');
let app, R, F, W, pace, size, apply, reset, report, pane, arm, toss, setHour, setView, weather;
export const wire = o => ({ app, R, F, W, pace, size, apply, reset, report, pane, arm, toss, setHour, setView, weather } = o);
// ---- speed test: the same quiet town three ways, so the numbers can be compared -----------------------------------------------
const rest = s => new Promise(f => setTimeout(f, s * 1000));
// Always the same: dusk, clear, the usual view, full sharpness and full cloth, whatever the town had been set to
export async function speed(k1 = 1) {
  if (app.testing) return;
  range.leave();
  pane();
  app.testing = true;
  const keep = { ...F },
    was = app.after,
    out = [],
    pr0 = app.pr,
    ease0 = cloths.ease,
    wx = sky.kind,
    hour0 = app.hour,
    mode0 = app.mode,
    g0 = app.gun;
  app.pr = app.PR;
  cloths.ease = 1;
  size();
  weather('clear');
  setHour('dusk', true);
  setView('town');
  reset();
  const full = `${Math.round(innerWidth * app.pr)} x ${Math.round(innerHeight * app.pr)}`;
  report('Speed test', '');
  $('copy').hidden = true;
  for (const [n, f, rough] of [
    ['Everything on', () => (app.after = true)],
    ['Without the new parts', () => ((app.after = true), NEW.forEach(f => (F[f.key] = false)))],
    ['Before', () => (app.after = false)],
    ['With nothing thinned out', () => ((app.after = true), (F.clear = false))], // the one part suspected of costing something even when it does nothing
    ['Blizzard', () => ((app.after = true), weather('blizzard'))],
    ['Rough (blizzard and explosions)', () => (app.after = true), 12],
  ]) {
    Object.assign(F, keep);
    f();
    apply();
    $('resT').textContent = `Testing: ${n}. Please leave the phone alone for a moment.`;
    await rest(k1 * (n === 'Blizzard' ? 5 : 3)); // a storm takes a few seconds to blow up, and a phone a moment to put its shaders together again
    perf.clear();
    if (!rough) await rest(5 * k1);
    else {
      // everybody thrown about, bullets and blasts, over and over
      for (let i = 0; i < rough; i++) {
        const k = ['minigun', 'bazooka', 'shotgun'][i % 3];
        arm(k);
        perf.now = W[k].name;
        app.aim = V(r2() * 4 + 1, 0.7, r2() * 2);
        app.queue = { n: W[app.gun].n, t: 0 };
        if (i % 4 === 1) toss();
        await rest(k1);
      }
      perf.now = '';
      arm(g0);
    }
    const q = perf.read(),
      i = R.info.render;
    out.push({ n, fps: q && Math.round(q.fps), low: q && Math.round(q.low), cpu: q?.cpu, calls: i.calls, tris: i.triangles, each: rough ? perf.each() : [], late: rough ? perf.late() : null });
  }
  Object.assign(F, keep);
  app.after = was;
  apply();
  weather(wx);
  setHour(hour0, true);
  setView(mode0);
  reset();
  app.pr = pr0;
  cloths.ease = ease0;
  size();
  app.testing = false;
  const by = n => out.find(o => o.n.startsWith(n)),
    run = { v: +VER, on: [by('Every').fps, by('Every').low], rough: [by('Rough').fps, by('Rough').low], px: full },
    old = [...RESULTS.runs, ...store.get('runs', [])].filter(r => r.v !== run.v).at(-1),
    { each, late } = by('Rough');
  if (run.on[0] && run.rough[0]) store.set('runs', [...store.get('runs', []), run].slice(-6));
  const text = [
    ...out.map(o => `${o.n}: ${o.fps ? `${o.fps} fps, slowest ${o.low}, code ${o.cpu.toFixed(1)} ms` : 'too slow to measure'} (${o.calls} draws, ${Math.round(o.tris / 1000)}k triangles)`),
    ...(each.length ? ['Slowest with each: ' + each.map(q => `${q.k} ${Math.round(q.low)}`).join(', ')] : []),
    ...(late?.n ? [`Late frames when rough: ${late.n} of ${late.all}. Slow code ${late.code}, new shaders ${late.fresh}, kept shadows redrawn ${late.kept}, moving shadows ${late.shadow}, only the picture ${late.rest}`] : []),
    ...(old && old.px !== full ? [`Version ${old.v} was measured at ${old.px} pixels, so it is not a fair comparison`] : []),
    `${full} pixels, Testburg v${VER}${pr0 < app.PR ? '. This phone had been running at lower sharpness before the test' : ''}`,
  ].join('\n');
  report('Testburg speed test', text, verdict(out, old));
  return text;
}
// one line anybody can read: does it pass, and is it better than last time?
export function verdict(out, old) {
  const L = BUDGET.slowestFps,
    by = n => out.find(o => o.n.startsWith(n));
  if (out.some(o => !o.fps)) return 'Too slow to measure on this device';
  const bad = ['Everything', 'Blizzard', 'Rough'].map(by).filter(o => o.low < L),
    head = bad.length ? `Below ${L} at times: ${bad.map(o => o.n.split(' ')[0].toLowerCase().replace('everything', 'calm town')).join(' and ')}` : `Pass. It never dropped below ${min(...['Everything', 'Blizzard', 'Rough'].map(n => by(n).low))}`;
  return head + (old ? `. In fights: ${by('Rough').low} at the slowest, version ${old.v} had ${old.rough[1]}` : '');
}
export function past() {
  $('past').innerHTML = [...RESULTS.runs, ...store.get('runs', [])]
    .slice(-6)
    .reverse()
    .map(r => `<span><b>v${+r.v}</b> Calm ${+r.on[0]}, slowest ${+r.on[1]}. Fights ${+r.rough[0]}, slowest ${+r.rough[1]}</span>`)
    .join('');
}
// ---- the quick test: tap the number at the top. Ten seconds, the town as it is now
export async function quick() {
  if (app.testing) return;
  report('', '');
  wake();
  range.leave();
  pane();
  app.testing = true;
  const was = app.after,
    pr0 = app.pr;
  $('res').hidden = false;
  $('copy').hidden = true;
  const round = async (s, n = 3) => {
    $('resT').textContent = `Quick test: ${s}`;
    await rest(0.8);
    perf.clear();
    await rest(n);
    const q = perf.read();
    return q ? { fps: Math.round(q.fps), low: Math.round(q.low) } : { fps: 0, low: 0 };
  };
  const now = await round('the town as you see it', 4);
  app.pr = 1;
  app.after = false;
  apply();
  size();
  const least = await round('the least it can draw');
  app.after = was;
  app.pr = pr0;
  apply();
  size();
  app.testing = false;
  const text = [
    `Now: ${now.fps ? `${now.fps} fps, slowest ${now.low}` : 'too slow to measure'}`,
    `With almost nothing on: ${least.fps ? `${least.fps} fps, slowest ${least.low}` : 'too slow to measure'}`,
    `First seconds after loading: ${pace.opening.join(', ') || 'not measured'}`,
    `${Math.round(innerWidth * app.pr)} x ${Math.round(innerHeight * app.pr)} pixels (${Math.round((app.pr / app.PR) * 100)}% sharpness), Testburg v${version.split('.')[0]}`,
    ...(least.fps && least.fps < 33 ? ['This phone is being held at 30. Turn off Low Power Mode and try again'] : []),
  ].join('\n');
  report('Testburg quick test', text);
  return text;
}
// ---- find what is slow: one group switched off at a time, then the parts of the groups that cost the most ---------------------
// It draws sharper than usual on purpose. A phone never shows more than 60 pictures a second, so unless it is kept busy every
// round would read 60 and nothing would seem to cost anything.
export async function hunt(sec = 2.4) {
  if (app.testing) return;
  report('', '');
  range.leave();
  pane();
  app.testing = true;
  const keep = { ...F },
    was = app.after,
    pr0 = app.pr,
    ease0 = cloths.ease,
    wx = sky.kind,
    top = min(devicePixelRatio || 1, 3),
    name = Object.fromEntries(FEATURES.features.map(f => [f.key, f.name]));
  let hidden = false,
    step = 0;
  const away = () => (hidden ||= document.hidden);
  document.addEventListener('visibilitychange', away);
  $('res').hidden = false;
  $('copy').hidden = true;
  const tell = s => ($('resT').textContent = `${s}\nPlease leave the phone alone. This takes about a minute and a half.`),
    round = async (k, off, what) => {
      Object.assign(F, keep);
      for (const o of off) F[o] = false;
      apply();
      tell(`Round ${++step}: ${what}`);
      await rest(sec / 3);
      perf.clear();
      await rest(sec);
      for (let i = 0; i < 8 && (perf.read()?.n ?? 0) < 15; i++) await rest(sec / 2); // a slow phone needs longer for a fair number of pictures
      const q = perf.read();
      if (!q) throw new Error('slow');
      return { k, ms: q.ms };
    },
    // everything on, then two or three with something off, then everything on again, and so on
    run = async L => {
      const out = [await round(null, [], 'everything on')];
      for (let i = 0; i < L.length; i++) {
        out.push(await round(L[i].k, L[i].off, 'without ' + L[i].n));
        if (i % 3 === 2 || i === L.length - 1) out.push(await round(null, [], 'everything on'));
      }
      return out;
    },
    pc = (c, q) => (q.share < c.noise ? 'too little to measure' : Math.round(q.share * 100) + '%');
  let text = '';
  try {
    cloths.ease = 1;
    // in whatever weather the town is in, so a storm can be looked at too
    // held at 30 whatever it is asked to draw?
    app.after = false;
    app.pr = 1;
    size();
    const easy = await round(null, [], 'the least it can draw');
    app.after = true;
    app.pr = app.PR;
    size();
    let busy = await round(null, [], 'everything on');
    while (busy.ms < 23 && app.pr < top) {
      app.pr = min(top, app.pr + 0.5);
      size();
      busy = await round(null, [], 'sharper, to keep the phone busy');
    }
    const live = g => FEATURES.features.filter(f => f.group === g && f.key !== 'gore' && keep[f.key]).map(f => f.key),
      G = FEATURES.groups.map(g => ({ k: g, n: g.toLowerCase(), off: live(g) })).filter(g => g.off.length),
      a = await run(G),
      A = costs(a),
      worst = A.saved.filter(q => q.share > max(0.04, A.noise)).slice(0, 2),
      parts = [];
    for (const q of worst) {
      const keys = G.find(g => g.k === q.k).off;
      if (keys.length > 1) parts.push([q.k, costs(await run(keys.map(k => ({ k, n: name[k].toLowerCase(), off: [k] }))))]);
    }
    const base = a.filter(r => r.k === null).map(r => r.ms);
    text = [
      `${Math.round(innerWidth * app.pr)} x ${Math.round(innerHeight * app.pr)} pixels, sharper than normal so the cost shows. Everything on: ${(base.reduce((x, y) => x + y, 0) / base.length).toFixed(1)} ms a picture`,
      'Time saved by switching off:',
      ...A.saved.map(q => `${q.k}: ${pc(A, q)}`),
      ...parts.flatMap(([g, c]) => ['', `Inside ${g}:`, ...c.saved.map(q => `${name[q.k]}: ${pc(c, q)}`)]),
      '',
      `Testburg v${version.split('.')[0]}. ${{ clear: 'Clear weather', snow: 'Snowfall', blizzard: 'Blizzard' }[wx]}, everything else left on. Under ${Math.ceil(max(A.noise, ...parts.map(p => p[1].noise)) * 100)}% is noise`,
      ...(easy.ms > 30 ? ['This phone was held near 30 fps even when it had little to draw. Turn off Low Power Mode and run it again'] : []),
      ...(busy.ms < 17.5 ? ['This phone kept up with everything, so the differences above may be hidden'] : []),
      ...(base.at(-1) > base[0] * 1.15 ? ['It slowed down as it warmed up. A cool phone gives a cleaner answer'] : []),
      ...(hidden ? ['The page was covered or left during the test, so do not trust these numbers'] : []),
    ].join('\n');
  } catch (e) {
    if (e.message !== 'slow') throw e;
    text = 'This device draws too slowly to compare anything';
  } finally {
    document.removeEventListener('visibilitychange', away);
    Object.assign(F, keep);
    app.after = was;
    apply();
    setWeather(wx);
    reset();
    app.pr = pr0;
    cloths.ease = ease0;
    size();
    app.testing = false;
  }
  report('Testburg: what costs the most', text);
  return text;
}
