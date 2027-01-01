// One trigger for every game: tap for a quick one, hold for a stronger one, and let go inside the gold for the best there is.
// Snowbrawl, the Flipper Games, Downhill Dash and Testburg (src/throws.js) all count the same seconds, so a thumb that has learnt it
// in one game knows it in the next. Change the numbers here and nowhere else.
export const HOLD = { tap: 0.15, full: 0.6, win: [0.6, 0.8] };
// c: 0 for a tap, 1 for full strength. best: let go at the right moment
export function strength(t) {
  if (t >= HOLD.win[0] && t <= HOLD.win[1]) return { c: 1, best: true };
  return { c: Math.max(0, Math.min(1, (t - HOLD.tap) / (HOLD.full - HOLD.tap))), best: false };
}
// What a wound-up weapon is worth next to a tapped one: how much harder it hits, how much straighter and how much faster it flies
export function load(t) {
  const w = strength(t);
  return { ...w, dmg: w.best ? 1.4 : 1 + 0.25 * w.c, loose: w.best ? 0.3 : 1 - 0.5 * w.c, v: w.best ? 1.6 : 1 + 0.45 * w.c };
}
// A button on the page that works that way. go(w) is the shot; holds() says whether what it has now can be wound up at all: if not,
// it goes on the press. Sliding the thumb well away calls it off.
export function trigger(el, { go, holds = () => true, clock = () => performance.now() / 1000, ready = () => {}, off = () => {} }) {
  let id = null,
    t0 = 0,
    x = 0,
    y = 0,
    lit = false,
    raf = 0;
  const show = () => {
      if (id === null) return;
      const t = clock() - t0,
        w = strength(t);
      el.style.setProperty('--u', t < HOLD.tap ? 0 : Math.min(1, t / HOLD.win[0]));
      el.toggleAttribute('data-hold', t >= HOLD.tap);
      el.toggleAttribute('data-best', w.best);
      if (w.best && !lit) (lit = true), ready();
      raf = requestAnimationFrame(show);
    },
    end = () => {
      id = null;
      cancelAnimationFrame(raf);
      el.style.setProperty('--u', 0);
      el.removeAttribute('data-hold');
      el.removeAttribute('data-best');
    },
    press = who => {
      if (id !== null) return;
      if (!holds()) return go({ c: 0, best: false });
      id = who;
      t0 = clock();
      lit = false;
      show();
    },
    let_ = () => {
      const w = strength(clock() - t0);
      end();
      go(w);
    },
    stop = () => id !== null && (end(), off());
  el.addEventListener('pointerdown', e => {
    e.preventDefault();
    try {
      el.setPointerCapture(e.pointerId);
    } catch {}
    x = e.clientX;
    y = e.clientY;
    press(e.pointerId);
  });
  el.addEventListener('pointermove', e => e.pointerId === id && Math.hypot(e.clientX - x, e.clientY - y) > 90 && stop());
  el.addEventListener('pointerup', e => e.pointerId === id && let_());
  el.addEventListener('pointercancel', e => e.pointerId === id && stop());
  el.addEventListener('contextmenu', e => e.preventDefault());
  return { press: () => press('key'), release: () => id === 'key' && let_(), stop, get held() { return id !== null; } };
}
