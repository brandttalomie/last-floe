// Who the bots are. Every one plays by the same rules, but each weighs things in its own way. 0.5 is the middle of the road.
// brave: walks into a fight. aim: throws straight. calm: takes its time, and does not flap. greed: goes for loot.
// temper: goes after whoever hit it last. sly: hides, dodges and picks on the weak. whim: changes its mind. quick: reacts fast.
// close: how near it likes to fight. The level (Easy, Normal, Hard) is on top of this, and the same for everybody.
const row = (brave, aim, calm, greed, temper, sly, whim, quick, close) => ({ brave, aim, calm, greed, temper, sly, whim, quick, close });
export const PLAIN = row(0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5);
export const SPIRIT = {
  Pebble: row(0.6, 0.72, 0.55, 0.35, 1, 0.5, 0.05, 0.6, 0.5), // holds grudges
  Biscuit: row(0.08, 0.15, 0.1, 0.45, 0.05, 0.55, 0.8, 0.65, 0.05), // panics and runs
  Admiral: row(0.75, 0.65, 0.6, 0.4, 0.5, 0.3, 0.1, 0.6, 0.6), // marches straight in
  Squid: row(0.45, 0.45, 0.55, 0.4, 0, 0.4, 1, 0.45, 0.5), // not sure what is going on
  Waffles: row(0.35, 0.5, 0.55, 1, 0.3, 0.45, 0.35, 0.5, 0.45), // here for the snacks
  'Captain Cod': row(0.75, 0.6, 0.4, 0.7, 0.6, 0.4, 0.4, 0.6, 0.65), // boards you
  Waddles: row(0.65, 0.42, 0.3, 0.45, 0, 0.45, 0.8, 0.6, 0.9), // wants a hug
  'Big Tuna': row(0.5, 0.92, 0.7, 0.6, 0.85, 0.7, 0.1, 0.55, 0.35), // patient, and never forgets
  Flipper: row(1, 0.35, 0.12, 0.3, 0.4, 0.45, 0.6, 0.9, 0.85), // everything at full speed
  'Sir Slips': row(0.95, 0.4, 0.2, 0.2, 0.7, 0.35, 0.3, 0.65, 0.9), // charges, misses
  Mabel: row(0.4, 1, 0.75, 0.35, 0.55, 0.65, 0.1, 0.25, 0.1), // slow, and does not miss
  'Tuxedo Ted': row(0.3, 0.5, 0.65, 0.65, 0.2, 0.68, 0.25, 0.4, 0.2), // lets others do the dirty work
  Gravy: row(0.55, 0.72, 0.75, 0.15, 0.1, 0.5, 0.2, 0.5, 0.5), // expects the worst, shrugs
  'Nana Frost': row(0.6, 0.6, 0.65, 0.55, 0.95, 0.35, 0.2, 0.45, 0.4), // sweet until you hit her
  Doug: row(0.25, 0.3, 0.5, 0.75, 0.15, 0.55, 0.3, 0.45, 0.3), // from Accounting. counts everything
};
export const spiritOf = n => SPIRIT[n] || PLAIN;
// k: 0 to 1 becomes lo to hi, with the middle at 0.5
export const mix = (k, lo, hi) => lo + (hi - lo) * k;
