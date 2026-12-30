// Which way somebody likes to watch: from far away, from just behind their penguin, or through its eyes.
// Every game keeps its own choice on this phone. A game asks for `eye('brawl')` and gets its button, its keys and its thumb.
import * as Shelf from './shelf.js';
export const VIEWS = ['Far', 'Close', '1st'];
const PIC = [
  '<path d="M12 3v7M8.5 6.5 12 3l3.5 3.5M5 21l3-7h8l3 7z"/>',
  '<circle cx="12" cy="7" r="3.4"/><path d="M5 21c0-5 3-8 7-8s7 3 7 8"/>',
  '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
];
export const icon = n =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PIC[n]}</svg>`;
export const SPEEDS = ['Slow', 'Normal', 'Fast'];
export const speed = {
  get n() {
    const v = +(Shelf.get('lf-eye') ?? 1);
    return v === 0 || v === 2 ? v : 1;
  },
  set n(v) {
    Shelf.set('lf-eye', String(v));
  },
  get k() {
    return [0.62, 1, 1.5][this.n];
  },
};
// One for each game. n: the view in use. lock: 0 to 2 if the host has settled it for everybody, otherwise null.
export function eye(game, first = 0) {
  const key = 'lf-eye-' + game,
    was = +(Shelf.get(key) ?? first);
  const e = {
    mine: was === 1 || was === 2 ? was : was === 0 ? 0 : first,
    lock: null,
    yaw: null,
    pitch: 0,
    get n() {
      return e.lock ?? e.mine;
    },
    next(only = 3) {
      if (e.lock !== null) return false;
      e.mine = (e.mine + 1) % only;
      Shelf.set(key, String(e.mine));
      return true;
    },
    set(n) {
      e.mine = n;
      Shelf.set(key, String(n));
    },
    // a thumb or a mouse has moved this many pixels
    turn(dx, dy, k = 0.0072) {
      if (e.yaw === null) return;
      e.yaw -= dx * k * speed.k;
      e.pitch = Math.max(-0.62, Math.min(0.5, e.pitch - dy * k * 0.62 * speed.k));
    },
    // a thumb on glass: slow moves stay fine for aiming, a quick flick swings right round. hold (0 to 1) slows it on a target
    swipe(dx, dy, k = 0.0072, hold = 1) {
      e.turn(dx * (1 + Math.min(1.3, Math.max(0, Math.abs(dx) - 5) / 16)) * hold, dy * hold, k);
    },
    // the thumb stick (x right, y down) as a direction on the ground
    walk(x, y) {
      const s = Math.sin(e.yaw),
        c = Math.cos(e.yaw);
      return [-c * x - s * y, s * x - c * y];
    },
  };
  return e;
}
export function paint(b, n, lock) {
  b.innerHTML = icon(n) + `<span>${VIEWS[n]}</span>`;
  b.setAttribute('aria-label', `View: ${VIEWS[n]}. Tap to change`);
  b.classList.toggle('locked', !!lock);
}
