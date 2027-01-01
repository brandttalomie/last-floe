// Somebody's first go at each game. Everything here is read from the record this phone keeps, so nobody who has already
// played a game sees any of it for that game again. Test: tools/tests/first.mjs
import { get, record } from './shelf.js';
import { KOS } from './config.js';
export const KEYS = ['slide', 'cards', 'dash', 'party', 'brawl']; // places in GAMES (js/config.js)
export const goes = k => record()[k]?.p || 0;
export const first = k => !goes(k);
// Nothing finished or won on this phone yet. (Not fish: a race pays some before it counts as finished.)
export const brandNew = () => !Object.values(record()).some(e => e?.p) && !(+get('lf-wins', 0) > 0);
// What a first game against the bots is played with. Only settings nobody has touched are changed, and only for that one game.
export const EASY = {
  slide: { lvl: 0, pow: 0, seal: 0 },
  dash: { lvl: 0, cup: 1, mtn: 1 }, // one race, on Avalanche Peak
  cards: { lvl: 0 },
  brawl: { lvl: 0, bm: 2, bmap: 0 }, // Deathmatch on Glacier Bay: whoever is knocked out comes straight back
};
export const GOAL = {
  slide: ['Knock everyone into the sea', 'Last one standing wins the round'],
  dash: 'First to the bottom wins!',
  brawl: ['Freeze the other team', `First to ${KOS} knockouts wins`],
};
export const FIRST_TURN = 30; // seconds to aim on the first turn when somebody in the room has never played
export const HAT = ['h:duck', 'duck', 'Rubber duck'];
// How each way of losing at Penguin Slide could have gone better.
export const TIP = {
  own: 'Tip: an X on your arrow means you’ll slide into the water.',
  hit: 'Tip: stay away from the edge, where one bump puts you in the sea.',
  ice: 'Tip: the cracked ice breaks after every turn. Get off it first.',
};
// Invites carry who sent them and which game, after the #, which never leaves the phone that opens the link.
export const inviteTo = (code, name, game) => `#${code}.${game}.${encodeURIComponent(name)}`;
export function invited(hash) {
  const m = /^#([A-Za-z]{4})(?:\.(\d)\.([^#]*))?$/.exec(hash);
  if (!m) return null;
  let by = '';
  try {
    by = decodeURIComponent(m[3] || '')
      .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '')
      .trim()
      .slice(0, 12);
  } catch {}
  return { code: m[1].toUpperCase(), game: m[2] === undefined ? -1 : +m[2], by: by === 'Player' ? '' : by };
}
