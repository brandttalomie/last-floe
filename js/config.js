// ---------------------------------------------------------------------------
// Everything you are likely to want to change lives here.
// Add a map: copy an entry in MAPS.
// ---------------------------------------------------------------------------
export const COLORS = [
  '#e8413c',
  '#2f7df0',
  '#f2b61f',
  '#1fb574',
  '#b25be8',
  '#f27a2c',
  '#ff78bd',
  '#2fcfe6',
  '#92dc34',
  '#f3f6f8',
  '#2c323c',
  '#8a5a34',
  '#2f3fa8',
  '#8f1f3e',
  '#0c8a84',
  '#ff9384',
  '#b7a6ff',
  '#cbb189',
];
export const HUES = [
  'Cherry',
  'Ocean',
  'Mustard',
  'Clover',
  'Grape',
  'Clementine',
  'Bubblegum',
  'Lagoon',
  'Lime',
  'Snow',
  'Midnight',
  'Cocoa',
  'Navy',
  'Plum',
  'Teal',
  'Salmon',
  'Lavender',
  'Sand',
]; // the first six are who gets what when nobody chooses

// shape: circle | square | trefoil
// hole:  radius of open water in the middle (0 = none), in metres
// rocks: [x, z, radius] with x and z as a fraction of the floe's radius
// sky:   day | dusk | night
export const MAPS = [
  { id: 'glass', name: 'Glass Bay', blurb: 'Open ice, nowhere to hide', shape: 'circle', hole: 0, rocks: [], sky: 'day' },
  {
    id: 'boulder',
    name: 'Boulder Shelf',
    blurb: 'Square floe, rocks to bank off',
    shape: 'square',
    hole: 0,
    rocks: [
      [0, 0, 0.75],
      [0.36, 0.36, 0.5],
      [-0.36, 0.36, 0.5],
      [0.36, -0.36, 0.5],
      [-0.36, -0.36, 0.5],
    ],
    sky: 'dusk',
  },
  { id: 'drain', name: 'The Drain', blurb: 'Open water in the middle', shape: 'circle', hole: 1.7, rocks: [], sky: 'night' },
  { id: 'clover', name: 'Clover', blurb: 'Three lobes, tight necks', shape: 'trefoil', hole: 0, rocks: [[0, 0, 0.6]], sky: 'day' },
];

// Superpowers. Slide over one to pick it up, each penguin can hold one and uses it on a launch.
export const POWERS = [
  {
    id: 'ghost',
    name: 'Ghost',
    blurb: 'Glide straight through other penguins',
    color: '#9fe8ff',
    icon: '<path d="M5 21V11a7 7 0 0 1 14 0v10l-2.4-2-2.3 2-2.3-2-2.3 2-2.3-2z"/><circle cx="9.6" cy="11" r="1.4" fill="#06283a"/><circle cx="14.4" cy="11" r="1.4" fill="#06283a"/>',
  },
  { id: 'speed', name: 'Speed boost', blurb: 'Launch 50% harder', color: '#ffd23f', icon: '<path d="M13.5 2 5 13.5h5.5L9 22l9.5-12.5H13z"/>' },
  {
    id: 'stone',
    name: 'Stone',
    blurb: 'Heavy, and nearly impossible to move until your next turn',
    color: '#c4ccd4',
    icon: '<path d="M7 5.5 14.5 4l5 5.5L21 17l-4 3.5H6L3 15l1-6z"/><path d="m7 5.5 3.5 5.5L4 9m6.500 2 9-1.500M10.500 11 9 20.500" fill="none" stroke="#06283a" stroke-width="1.300"/>',
  },
  {
    id: 'bumper',
    name: 'Rubber bumper',
    blurb: 'Leaves a bouncy bumper where you launched from',
    color: '#ff6a8a',
    icon: '<circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="5.500" fill="#fff"/><circle cx="12" cy="12" r="2.500"/>',
  },
  {
    id: 'swap',
    name: 'Swap',
    blurb: 'Trade places with the rival nearest your arrow’s tip',
    color: '#b78bff',
    icon: '<path d="M4 8.500 9 4v3h9v3.200H9V13zM20 15.500 15 11v3H6v3.200h9V20z"/>',
  },
  {
    id: 'ring',
    name: 'Life ring',
    blurb: 'Goes on by itself and saves this penguin from one fall',
    color: '#ff9a3d',
    icon: '<path fill-rule="evenodd" d="M12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 0 0 0-19zm0 5.500a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/><path d="M9.500 3v5.500M14.500 3v5.500M9.500 15.500V21M14.500 15.500V21M3 9.500h5.500M3 14.500h5.500M15.500 9.500H21M15.500 14.500H21" stroke="#fff" stroke-width="1.600"/>',
  },
  {
    id: 'blast',
    name: 'Shockwave',
    blurb: 'Goes off on your first hit, or where you stop, and blasts rivals away',
    color: '#ff7a45',
    icon: '<path d="M12 1.500l2.300 5.400 5.300-2.600-2 5.500 5.400 2.200-5.400 2.200 2 5.500-5.300-2.600L12 22.500l-2.300-5.400-5.300 2.600 2-5.500L1 12l5.400-2.200-2-5.500 5.300 2.600z"/><circle cx="12" cy="12" r="3.200" fill="#fff"/>',
  },
  {
    id: 'giant',
    name: 'Giant fish',
    blurb: 'Eat up! Twice the penguin for one launch',
    color: '#4fdc8b',
    icon: '<path d="M2.500 12c3-5 9.500-6.500 14-2l4.500-3.500v11L16.500 14c-4.500 4.500-11 3-14-2z"/><circle cx="7.500" cy="11" r="1.200" fill="#06283a"/>',
  },
];
export const [GHOST, SPEED, STONE, BUMPER, SWAP, RING, BLAST, GIANT] = [0, 1, 2, 3, 4, 5, 6, 7];
export const WEATHER = ['Clear', 'Wind', 'Blizzard', 'Surprise'];
export const TEAMS = [
  { n: 'Team Frost', c: '#6fd3ff' },
  { n: 'Team Ember', c: '#ff8a4c' },
];
// Dances: name and the wins that unlock it. The moves are in dance() in penguin.js.
export const EMOTES = [
  ['Happy', 0],
  ['Sad', 0],
  ['Funny', 0],
  ['Backflip', 3],
  ['Worm', 6],
  ['Moonwalk', 10],
  ['Headspin', 14],
  ['Swimmer', 18],
  // new dances go at the end: phones tell each other the number, not the name
  ['Belly laugh', 2],
  ['Snow angel', 4],
  ['Robot', 8],
  ['Play dead', 12],
  ['Blast off', 22],
];
// Ultra violence mode. Each hunt is [beast, penguin, seconds into the slide when it bites].
export const BEASTS = ['A polar bear', 'An orca', 'A giant skua'];
export const GAMES = ['Penguin Slide', 'Crazy Eights', 'Downhill Dash', 'Penguin Party', 'Snowbrawl', 'Colony Crew'];
// The game picker. of: players and how long. modes: a name, a line about it, and the settings it stands for. Snowbrawl and Colony Crew
// have pages of their own, and the whole room moves there together.
export const [BRAWL, CREW] = [4, 5],
  BRAWL_MAPS = [
    ['Glacier Bay', 'bay'],
    ['Hockey Night', 'rink'],
    ['Shipwreck', 'ship'],
  ];
export const PICK = [
  {
    of: '2 to 6, about 5 min',
    say: 'Launch your penguins and knock everybody else into the sea.',
    modes: [
      ['Free for all', 'Everyone launches at once', { turns: 0, team: 0, give: 0, wx: 0, melt: 14 }],
      ['Teams', 'Two sides, last one standing', { turns: 0, team: 1, give: 0, wx: 0, melt: 14 }],
      ['Take turns', 'One launch at a time', { turns: 1, team: 0, give: 0, wx: 0, melt: 14 }],
      ['Mayhem', 'Powers from the start, wild weather, fast melt', { turns: 0, team: 0, pow: 1, give: 1, wx: 3, seal: 1, melt: 21 }],
    ],
  },
  {
    of: '2 to 6, about 8 min',
    say: 'Match the card, dump your hand, ruin somebody’s day.',
    modes: [
      ['Quick', 'One round', { win: 1 }],
      ['Classic', 'First to 3', { win: 3 }],
      ['Long', 'First to 5', { win: 5 }],
    ],
  },
  {
    of: '2 to 6, about 2 min a race',
    say: 'Race down the mountain. Mind the trees, the bear and the train.',
    modes: [
      ['One race', 'Winner takes all', { cup: 1, len: 1 }],
      ['Cup', 'Four races, most points', { cup: 4, len: 1 }],
      ['Long haul', 'Four long races', { cup: 4, len: 2 }],
    ],
  },
  {
    of: '2 to 6, about 1 min a game',
    say: 'Twelve silly mini games, shuffled.',
    modes: [
      ['Quick', '3 games', { pn: 3 }],
      ['Classic', '5 games', { pn: 5 }],
      ['The lot', 'All 12 games', { pn: 12 }],
    ],
  },
  {
    of: '1 to 6, bots fill in',
    say: 'Snowball fights. With ultra violence on, not just snowballs.',
    modes: [
      ['Deep Freeze', 'Freeze all three rivals', { bm: 1 }],
      ['Deathmatch', 'First team to 25', { bm: 2 }],
      ['Fish Grab', 'Hold ten fish', { bm: 3 }],
      ['The Flipper Games', '12 penguins, one winner', { bm: 0 }],
    ],
  },
  { of: '2 to 6, together', say: 'Run the station as a team. Shout, because your buttons are on their phone.', modes: [] },
];
export const GORE = ['Off', 'Rare', 'Some', 'Lots'],
  GORE_ODDS = [0, 0.14, 0.28, 0.55],
  GORE_CARDS = [0, 2, 4, 6]; // how often a slide is hunted; attack cards in the deck
export const SPY = ['Everyone', 'Only you', 'Mixed'];
// Outfits: what it is called in the code, its name, and need: it costs need x 20 fish.
export const HATS = [
  ['none', 'No hat', 0],
  ['beanie', 'Beanie', 0],
  ['santa', 'Santa hat', 0],
  ['bow', 'Bow', 0],
  ['party', 'Party hat', 1],
  ['prop', 'Propeller cap', 2],
  ['trapper', 'Trapper hat', 2],
  ['phones', 'Headphones', 3],
  ['cone', 'Road cone', 3],
  ['chef', 'Chef hat', 4],
  ['top', 'Top hat', 5],
  ['frog', 'Frog beanie', 5],
  ['pan', 'Sunny side up', 6],
  ['duck', 'Rubber duck', 6],
  ['cowboy', 'Cowboy hat', 7],
  ['viking', 'Viking', 8],
  ['freeze', 'Brain freeze', 8],
  ['antlers', 'Party antlers', 9],
  ['pirate', 'Pirate', 10],
  ['igloo', 'Igloo', 11],
  ['crown', 'Crown', 12],
  ['cake', 'Birthday cake', 13],
  ['wizard', 'Wizard', 14],
  ['octo', 'Octopus', 15],
  ['cactus', 'Cactus', 16],
  ['shark', 'Shark bite', 18],
  ['knight', 'Knight', 19],
  ['halo', 'Halo', 22],
  ['space', 'Space helmet', 26],
  ['ufo', 'Tiny saucer', 30],
];
export const SCARVES = [
  ['solid', 'Classic scarf', 0],
  ['stripe', 'Team scarf', 1],
  ['bowtie', 'Bow tie', 2],
  ['dots', 'Bandana', 3],
  ['fair', 'Nordic cowl', 5],
  ['check', 'Plaid snood', 6],
  ['lei', 'Flower lei', 8],
  ['zig', 'Poncho', 9],
  ['leo', 'Leopard stole', 11],
  ['candy', 'Candy canes', 13],
  ['race', 'Racing scarf', 17],
  ['medal', 'Golden herring', 20],
];
export const FACES = [
  ['none', 'Nothing', 0],
  ['shades', 'Sunglasses', 2],
  ['carrot', 'Carrot nose', 3],
  ['tache', 'Moustache', 5],
  ['goggles', 'Ski goggles', 8],
  ['monocle', 'Monocle', 14],
];
export const GEAR = [
  ['none', 'Nothing', 0],
  ['pack', 'Backpack', 4],
  ['surf', 'Surfboard', 6],
  ['cape', 'Cape', 7],
  ['balloons', 'Balloons', 9],
  ['tube', 'Pool ring', 9],
  ['shell', 'Turtle shell', 11],
  ['guitar', 'Electric guitar', 12],
  ['key', 'Wind-up key', 14],
  ['jet', 'Jetpack', 16],
  ['sushi', 'Salmon nigiri', 18],
  ['fish', 'Giant fish', 20],
  ['wings', 'Wings', 25],
  ['chick', 'Baby on board', 28],
];

// turns: 1 = one player at a time, 0 = everyone at once. pow: superpowers on or off.
// pw: each power on or off. give: everyone starts a round holding one.
export const DEFAULTS = {
  map: 0,
  maps: 0,
  size: 100,
  slip: 50,
  bnc: 50,
  melt: 14,
  time: 20,
  win: 2,
  bots: 0,
  turns: 0,
  pow: 1,
  pw: [1, 1, 1, 1, 1, 1, 1, 1],
  give: 0,
  wx: 0,
  seal: 1,
  team: 0,
  gore: 0,
  spy: 0,
  mtn: 0,
  cup: 4,
  len: 1,
  minis: 4095,
  pn: 5,
  game: 0,
  free: 0,
  lvl: 1, // bots: easy, normal, hard
  bm: 0, // Snowbrawl's mode and map
  bmap: 3,
};
export const LIMITS = {
  map: [0, MAPS.length - 1],
  maps: [0, (1 << MAPS.length) - 1],
  size: [80, 130],
  slip: [0, 100],
  bnc: [0, 100],
  melt: [0, 25],
  time: [5, 40],
  win: [1, 7],
  bots: [0, 5],
  turns: [0, 1],
  pow: [0, 1],
  give: [0, 1],
  wx: [0, 3],
  seal: [0, 1],
  team: [0, 1],
  gore: [0, 3],
  spy: [0, 2],
  mtn: [0, 4],
  cup: [1, 8],
  len: [0, 2],
  minis: [1, 4095],
  pn: [3, 12],
  game: [0, 5],
  free: [0, 1],
  lvl: [0, 2],
  bm: [0, 3],
  bmap: [0, 3],
};

export const RULES = {
  maxPlayers: 6,
  penguins: { 1: 3, 2: 4, 3: 3, 4: 2, 5: 2, 6: 2 }, // each player's penguins, by player count
  radius: { 1: 6.6, 2: 6.6, 3: 6.9, 4: 7.1, 5: 7.6, 6: 8 }, // starting floe radius
  minRadius: 2.6,
  launch: 10, // speed at full power, m/s
  penguinR: 0.52,
  penguinM: 1,
  ballR: 0.36,
  ballM: 0.5, // snowballs thrown by players who are out
  speedBoost: 1.5,
  stoneM: 14,
  stoneSpeed: 0.75,
  bumperR: 0.5,
  bumperLasts: 3,
  itemR: 0.5,
  maxItems: 4,
  giantR: 0.92,
  giantM: 3.4,
  blastR: 2.7,
  blastKick: 7.5,
  wind: 1.9,
  sealR: 1.9,
  sealKick: 7,
};
// Tuned with simulated matches: at 50 and 50, about 3 launches in 10 knock someone off and very few launchers slide off themselves.
export const friction = s => 8.6 - s.slip * 0.056; // m/s², higher stops sooner
export const bounce = s => 0.4 + (s.bnc ?? 50) * 0.006; // how much speed a bump keeps

// Sunglasses were gear until faces got a slot of their own. An outfit saved or sent before that is put right here.
export const newLook = f => (f && f.x === 'shades' ? { ...f, x: 'none', e: f.e && f.e !== 'none' ? f.e : 'shades' } : f);
