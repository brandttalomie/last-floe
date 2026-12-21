// ---------------------------------------------------------------------------
// Everything you are likely to want to change lives here.
// Add a map: copy an entry in MAPS.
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

// Superpowers. Slide over one to pick it up, hold one at a time, use it on a launch.
export const POWERS = [
  { id: 'ghost', name: 'Ghost', blurb: 'Glide straight through other penguins', color: '#9fe8ff', icon: '<path d="M5 21V11a7 7 0 0 1 14 0v10l-2.4-2-2.3 2-2.3-2-2.3 2-2.3-2z"/><circle cx="9.6" cy="11" r="1.4" fill="#06283a"/><circle cx="14.4" cy="11" r="1.4" fill="#06283a"/>' },
  { id: 'speed', name: 'Speed boost', blurb: 'Launch 50% harder', color: '#ffd23f', icon: '<path d="M13.5 2 5 13.5h5.5L9 22l9.5-12.5H13z"/>' },
  { id: 'stone', name: 'Stone', blurb: 'Heavy, and nearly impossible to move until your next turn', color: '#c4ccd4', icon: '<path d="M7 5.5 14.5 4l5 5.5L21 17l-4 3.5H6L3 15l1-6z"/><path d="m7 5.5 3.5 5.5L4 9m6.500 2 9-1.500M10.500 11 9 20.500" fill="none" stroke="#06283a" stroke-width="1.300"/>' },
  { id: 'bumper', name: 'Rubber bumper', blurb: 'Leaves a bouncy bumper where you launched from', color: '#ff6a8a', icon: '<circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="5.500" fill="#fff"/><circle cx="12" cy="12" r="2.500"/>' },
];
export const [GHOST, SPEED, STONE, BUMPER] = [0, 1, 2, 3];

// turns: 1 = one player at a time, 0 = everyone at once. pow: superpowers on or off.
// pw: each power on or off. give: everyone starts a round holding one.
export const DEFAULTS = { map: 0, size: 100, slip: 50, melt: 14, time: 20, win: 2, bots: 0, turns: 1, pow: 1, pw: [1, 1, 1, 1], give: 0 };
export const LIMITS = { map: [0, MAPS.length - 1], size: [80, 130], slip: [0, 100], melt: [0, 25], time: [5, 40], win: [1, 7], bots: [0, 5], turns: [0, 1], pow: [0, 1], give: [0, 1] };

export const RULES = {
  maxPlayers: 6,
  penguins: { 1: 3, 2: 4, 3: 3, 4: 2, 5: 2, 6: 2 },     // each player's penguins, by player count
  radius: { 1: 6.6, 2: 6.6, 3: 6.9, 4: 7.1, 5: 7.6, 6: 8 }, // starting floe radius
  minRadius: 2.6,
  launch: 10,            // speed at full power, m/s
  penguinR: .52, penguinM: 1,
  ballR: .36, ballM: .5, // snowballs thrown by players who are out
  bounce: .9,
  speedBoost: 1.5, stoneM: 14, stoneSpeed: .75,
  bumperR: .5, bumperLasts: 3, itemR: .42, maxItems: 2,
};
export const friction = s => 7.4 - s.slip * .058;   // m/s², higher stops sooner
