// Four yes-or-no answers per phone, so the owner can see where new players stop: opened the game, finished one, played with
// a friend, came back another day. No names, scores, rooms or places, and a random number that is used for nothing else.
// They sit on the same public relays as the rooms for a week after the last visit, and the dashboard adds them up (js/tester.js).
// They are not proof of anything: whoever reads this file could send made-up ones.
// Not counted: the owner, testers, anybody who switched it off (privacy.html) or whose browser asks not to be tracked.
import { get, set } from './shelf.js';
import { real } from './access.js';
import { net } from './link.js';
export const SPOT = 'last-floe/count/v1/';
const day = (d = new Date()) => d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate(),
  home = /^(localhost|127\.|10\.|192\.168\.|\[)/.test(location.hostname) && !window.__relays,
  off = () => home || real() !== 'player' || get('lf-nocount') === '1' || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
const mine = () => {
  try {
    const c = JSON.parse(get('lf-count'));
    return /^[a-f0-9]{16}$/.test(c?.i) ? c : null;
  } catch {
    return null;
  }
};
const send = c => net.pin(SPOT + c.i, JSON.stringify({ o: c.o, f: c.f ? 1 : 0, j: c.j ? 1 : 0, b: c.b ? 1 : 0 }));
export function mark(k) {
  const c = mine();
  if (!c || c[k] || off()) return;
  c[k] = 1;
  set('lf-count', JSON.stringify(c));
  send(c);
}
export function begin() {
  let c = mine();
  if (off()) {
    // switched off: take back what was sent
    if (c) {
      net.pin(SPOT + c.i, '');
      set('lf-count', '');
    }
    return;
  }
  c ||= { i: [...crypto.getRandomValues(new Uint8Array(8))].map(x => x.toString(16).padStart(2, '0')).join(''), o: day() };
  if (c.o !== day()) c.b = 1;
  set('lf-count', JSON.stringify(c));
  send(c);
}
addEventListener('pen-done', e => {
  mark('f');
  if (e.detail) mark('j');
});
