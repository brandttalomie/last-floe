// The speed test in the Admin sheet, for the owner and testers. It plays every game against the bots for a while, by itself, and
// writes down how many pictures a second this phone managed: on average, and in the slowest hundredth, which is what a stutter is.
// Snowbrawl is a page of its own, so where it has got to is kept in this tab (sessionStorage) and picked up again over there.
// Nothing is sent anywhere. The last few runs stay on this phone, to compare with.
import { renderer, stats } from './world.js';
import { LOOK } from './look.js';
import { get, set } from './shelf.js';
import { real } from './access.js';
export const GOAL = 45; // the slowest moments should stay above this
const KEY = 'lf-speed',
  LAST = 'lf-speeds',
  NAMES = { menu: 'Main menu', slide: 'Penguin Slide', cards: 'Crazy Eights', dash: 'Downhill Dash', brawl: 'Snowbrawl' },
  LOOKS = { real: 'new look', ink: 'old look', classic: 'classic look' },
  WHERE = { slide: 0, cards: 1, dash: 2, brawl: 4 },
  rest = s => new Promise(r => setTimeout(r, s * 1000));
const load = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY));
  } catch {
    return null;
  }
};
const save = v => {
  try {
    v ? sessionStorage.setItem(KEY, JSON.stringify(v)) : sessionStorage.removeItem(KEY);
  } catch {}
};
export const past = () => {
  try {
    return JSON.parse(get(LAST)) || [];
  } catch {
    return [];
  }
};
// L: how long each picture took, in ms. Gives [average, slowest hundredth] in pictures a second
export function sum(L) {
  if (L.length < 20) return null;
  const s = [...L].sort((a, b) => b - a),
    n = Math.max(1, Math.round(L.length / 100)),
    mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  return [Math.round(1000 / mean(L)), Math.round(1000 / mean(s.slice(0, n)))];
}
let box = null,
  off = false;
function tell(text, ...buttons) {
  if (!box) {
    box = document.createElement('div');
    box.id = 'spdT';
    box.setAttribute('role', 'status');
    box.style.cssText =
      'position:fixed;z-index:60;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 12px);max-width:460px;margin:0 auto;background:#0b2b3c;color:#fff;border-radius:16px;padding:14px 16px;font:600 15px/1.45 Archivo,system-ui,sans-serif;white-space:pre-line;display:grid;gap:10px;max-height:80vh;overflow:auto';
    document.body.append(box);
  }
  const p = document.createElement('div');
  p.textContent = text;
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
  row.append(
    ...buttons.map(([t, f]) => {
      const b = document.createElement('button');
      b.textContent = t;
      b.style.flex = '1 1 auto';
      b.onclick = () => f(b);
      return b;
    }),
  );
  box.replaceChildren(p, row);
}
const hide = () => {
  box?.remove();
  box = null;
};
// Watches the pictures go by for a while. Coming back to the page after leaving it is not counted as one slow picture.
function watch(secs) {
  return new Promise(done => {
    const L = [],
      t0 = performance.now();
    let last = 0,
      calls = 0,
      tris = 0;
    const tick = t => {
      if (off) return done(null);
      if (last && !document.hidden && t - last < 1000) L.push(t - last);
      last = document.hidden ? 0 : t;
      calls = Math.max(calls, renderer.info.render.calls);
      tris = Math.max(tris, renderer.info.render.triangles);
      if (performance.now() - t0 < secs * 1000) return requestAnimationFrame(tick);
      done({ q: sum(L), calls, tris, level: stats.level, px: `${renderer.domElement.width} x ${renderer.domElement.height}` });
    };
    requestAnimationFrame(tick);
  });
}
const stop = [
  'Stop',
  () => {
    off = true;
    save(null);
    location.href = 'index.html';
  },
];
const busy = k => tell(`Speed test: ${NAMES[k]}\nPlease leave the phone alone for a moment.`, stop);
export const report = r =>
  [
    ...r.out.map(o => `${NAMES[o.k]}: ${o.q ? `${o.q[0]} fps, slowest ${o.q[1]}` : 'too slow to measure'} (${o.calls} draws, ${Math.round(o.tris / 1000)}k triangles, sharpness ${5 - (o.level || 0)} of 5, ${o.px})`),
    `Pen Island ${r.v}, ${LOOKS[r.look]}`,
  ].join('\n');
export function verdict(r) {
  if (r.out.some(o => !o.q)) return 'Too slow to measure on this device.';
  const bad = r.out.filter(o => o.q[1] < GOAL).map(o => NAMES[o.k]);
  return bad.length ? `Below ${GOAL} at times: ${bad.join(', ')}.` : `Pass. It never dropped below ${Math.min(...r.out.map(o => o.q[1]))}.`;
}
function finish(S) {
  save(null);
  const r = { at: Date.now(), v: S.v, look: LOOK, out: S.out },
    held = r.out.every(o => o.q && o.q[0] < 33 && o.q[0] > 26);
  set(LAST, JSON.stringify([...past(), r].slice(-6)));
  const text = report(r);
  tell(
    `${verdict(r)}\n${held ? 'This phone seems to be held at 30. Turn off Low Power Mode and try again.\n' : ''}\n${text}`,
    [
      'Copy',
      async b => {
        try {
          await navigator.clipboard.writeText(text);
          b.textContent = 'Copied';
        } catch {
          b.textContent = 'Couldn’t copy';
        }
      },
    ],
    [
      LOOK === 'real' ? 'Test the old look too' : 'Back to the new look',
      () => {
        set('lf-look', LOOK === 'real' ? 'ink' : '');
        if (LOOK === 'real') save({ v: S.v, todo: [...ALL], out: [], back: 1 });
        location.reload();
      },
    ],
    ['Done', () => (S.back && LOOK !== 'real' ? (set('lf-look', ''), location.reload()) : hide())],
  );
}
const ALL = ['menu', 'slide', 'cards', 'dash', 'brawl'],
  SECS = { menu: 6, slide: 24, cards: 12, dash: 24, brawl: 30 };
// play(place in GAMES): starts a game with the bots. on(): is one going? leave(): back to the menu. All from main.js
export async function start({ v, busyNow }, resume) {
  if (real() === 'player') return;
  if (busyNow) return tell('Leave the room first, then run the speed test from the main menu.', ['OK', hide]);
  save({ v, todo: [...ALL], out: [] });
  resume();
}
export async function menuSide({ play, on, leave }) {
  const S = load();
  if (!S || real() === 'player') return;
  if (!S.todo.length) return finish(S);
  await rest(2.5);
  while (S.todo.length) {
    const k = S.todo[0];
    busy(k);
    if (k === 'brawl') {
      play(WHERE.brawl); // carries on in brawlSide(), on the other page
      return;
    }
    if (k !== 'menu') {
      play(WHERE[k]);
      for (let i = 0; i < 100 && !on(); i++) await rest(0.2);
      await rest(1.5);
    }
    const q = await watch(SECS[k]);
    if (!q) return;
    S.out.push({ k, ...q });
    S.todo.shift();
    save(S);
    if (k !== 'menu') {
      leave();
      await rest(1.5);
    }
  }
}
export async function brawlSide(on) {
  const S = load();
  if (S?.todo[0] !== 'brawl' || real() === 'player') return;
  busy('brawl');
  for (let i = 0; i < 200 && !on(); i++) await rest(0.2);
  await rest(2);
  const q = await watch(SECS.brawl);
  if (!q) return;
  S.out.push({ k: 'brawl', ...q });
  S.todo.shift();
  save(S);
  location.href = 'index.html';
}
