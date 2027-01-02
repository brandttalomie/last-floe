// Who sees which games.
//   Players  v1 only: Penguin Slide, Downhill Dash, Snowbrawl and Crazy Eights.
//   Testers  v1, and whichever Labs games the owner has switched on for them (dashboard, Testers).
//   Owner    everything, and "View as a player" to see what players see.
// This only decides what a phone shows. The files are public, so it keeps nobody out who really wants in: the server has to
// do that before anything is sold.
import { get, set, ADMIN, TESTER } from './shelf.js';
export const V1 = [0, 2, 4, 1]; // places in GAMES (js/config.js), in the order they are shown
export const TRI = [0, 2, 4]; // the Triple: the three with something to knock over
const ROOM = ['slide', 'cards', 'dash', 'party', 'brawl'];
export const LABS = [
  { k: 'party', n: 'Penguin Party', s: 'The board and twenty mini games', game: 3 },
  { k: 'crew', n: 'Colony Crew', s: 'Co-op: shout at your friends', page: 'crew.html' },
  { k: 'fishy', n: 'Fishy Business', s: 'Find the seal hiding among six bots', page: 'fishy.html' },
  { k: 'founder', n: 'Founder Mode', s: 'Build a penguin empire', page: 'founder.html?from=pen' },
  { k: 'testburg', n: 'Testburg', s: 'Where new things are tried out', page: '../testburg/site/' }, // its own door: testburg/src/door.js
];
export const real = () => (get('lf-admin') === ADMIN ? 'owner' : get('lf-tester') === TESTER ? 'tester' : 'player');
export const asPlayer = () => get('lf-as') === 'player';
export const viewAs = on => set('lf-as', on ? 'player' : '');
export const role = () => (asPlayer() ? 'player' : real());
// What the owner has switched on for testers: { at: when, L: ['cards', ...] }. It travels in js/tester.js.
export const out = () => {
  try {
    const v = JSON.parse(get('lf-labs'));
    return { at: +v.at || 0, L: LABS.map(x => x.k).filter(k => v.L.includes(k)) };
  } catch {
    return { at: 0, L: [] };
  }
};
export const mine = () => {
  const r = role();
  return r === 'owner' ? LABS : r === 'tester' ? LABS.filter(x => out().L.includes(x.k)) : [];
};
// The room games beyond v1 that this phone may open, one bit each. A room carries its host's, so friends can be invited along.
export const mask = () => mine().reduce((m, x) => (x.game ? m | (1 << x.game) : m), 0);
export const allowed = (i, m = mask()) => V1.includes(i) || !!((m >> i) & 1);
export const keyOf = i => ROOM[i];
