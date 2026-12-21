// ---------------------------------------------------------------------------
// Everything you are likely to want to change lives here.
// Add a map: copy an entry in MAPS. Add a power-up: see the note at the bottom.
// ---------------------------------------------------------------------------
export const COLORS = ['#e8413c', '#2f7df0', '#f2b61f', '#1fb574', '#b25be8', '#f27a2c'];

// shape: circle | square | trefoil
// hole:  radius of open water in the middle (0 = none), in metres
// rocks: [x, z, radius] with x and z as a fraction of the floe's radius
// sky:   day | dusk | night
export const MAPS = [
  { id: 'glass', name: 'Glass Bay', blurb: 'Open ice, nowhere to hide', shape: 'circle', hole: 0, rocks: [], sky: 'day' },
  { id: 'boulder', name: 'Boulder Shelf', blurb: 'Square floe, rocks to bank off', shape: 'square', hole: 0,
    rocks: [[0, 0, .75], [.36, .36, .5], [-.36, .36, .5], [.36, -.36, .5], [-.36, -.36, .5]], sky: 'dusk' },
  { id: 'drain', name: 'The Drain', blurb: 'Open water in the middle', shape: 'circle', hole: 1.7, rocks: [], sky: 'night' },
  { id: 'clover', name: 'Clover', blurb: 'Three lobes, tight necks', shape: 'trefoil', hole: 0, rocks: [[0, 0, .6]], sky: 'day' },
];

export const DEFAULTS = { map: 0, size: 100, slip: 50, melt: 14, time: 20, win: 2, bots: 0, turns: 1 }  // turns: 1 = one player at a time, 0 = everyone at once;

export const RULES = {
  maxPlayers: 6,
  penguins: { 1: 3, 2: 4, 3: 3, 4: 2, 5: 2, 6: 2 },     // each player's penguins, by player count
  radius: { 1: 6.6, 2: 6.6, 3: 6.9, 4: 7.1, 5: 7.6, 6: 8 }, // starting floe radius
  minRadius: 2.6,
  launch: 10,            // speed at full power, m/s
  penguinR: .52, penguinM: 1,
  ballR: .36, ballM: .5, // snowballs thrown by players who are out
  bounce: .9,
};
export const friction = s => 7.4 - s.slip * .058;   // m/s², higher stops sooner

// Power-ups, later: every body in sim.js carries its own r (size), m (weight),
// and grip (friction multiplier). A power-up only has to change those for a turn.
