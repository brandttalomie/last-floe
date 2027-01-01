// Snowbrawl: the rules. No graphics in here, so it runs in tests too.
// With friends, every phone runs this same match, and p.mine says which penguins a phone speaks for: its own, plus the bots on
// the host's phone. A phone moves only those, and it alone decides what hits them, so dodging and catching never wait for the
// network. s.out collects what the other phones need to hear, and hear() acts on what they say.
// makeBrawl() starts a match, step() moves it on by one tick, and s.events says what just happened for the picture and sound.
import { KOS } from './config.js';
import { inside, useLand, landOf, LANDS, TRIALS, floorAt, onLane, RH } from './brawl-maps.js';
import { ray, bare, roofAt, aside } from './brawl-solid.js';
import {
  GEAR,
  PED,
  reach,
  stock,
  wear,
  useful,
  drops,
  seen,
  games,
  pedestals,
  plan,
  lurk,
  hide,
  emerge,
  flush,
  noise,
  FROST,
} from './brawl-games.js';
export const AMBUSH = 1.6; // how much harder the first hit from hiding lands
import { reach as outline } from './sim.js';
import { chance, pause, dropIn, give } from './brawl-extra.js';
import { asked, join, split, whack, wolfAt, beasts, fence } from './brawl-pack.js';
import { travel, crawl, dark, ways, haul } from './brawl-ride.js';
import { PLAIN, spiritOf, mix } from './spirit.js';
import { RAR, takeGun, put, swap, next, hook, gadget, lay, unlay, dent, fakeAt, wits } from './brawl-gear.js';
import { prowl, shoo, spill, slam } from './brawl-yeti.js';
import { SEEK, sides, caught, turn as tagged, outcome, settle, counting, hiders } from './brawl-seek.js';
import { HOLD, load } from './hold.js';
export const TICK = 1 / 60,
  G = 15,
  BRICK = 0.375,
  PR = 0.43,
  BLOCK = 0.7;
export const TUNE = {
  speed: 5.7,
  accel: 15,
  dash: 11.5,
  dashT: 0.36,
  dashCool: 1.5,
  ammo: 3,
  reload: 1.05,
  bankReload: 0.3,
  throwCool: 0.17,
  stun: 0.45,
  thaw: 1.6,
  selfThaw: 9,
  mash: 0.04,
  sink: 45,
  R: 11,
  small: [9.4, 7.9, 6.5],
  respawn: 3,
  back: 4.5,
  target: KOS,
  // A throw. Tapped (let go within tap seconds): the quick one. Held: it gets harder, further and colder until charge, and let go
  // inside win it is a perfect one. After that it stays at full strength.
  tap: HOLD.tap,
  charge: HOLD.full,
  win: HOLD.win, // the same in every game: js/hold.js
  hold: 0.72,
  quick: { v: 16.2, r: 10, chill: 20 },
  full: { v: 22, r: 17, chill: 38 },
  perfect: { v: 24, r: 20, chill: 54 },
  perfectDodge: 0.24,
  hp: 140,
  head: 1.25, // a hard throw dead center
  bite: 0.7, // ultra violence: how much health a snowball takes for each point of cold
  numb: 0.35, // and how much cold a weapon adds for each point of health
  melt: 2.6, // how long a frozen rival stands there where nobody can thaw them
  finish: 1.9, // how close you must be to finish one off
  exec: 1.15, // seconds from the tap to the blow
  run: 1.2, // flat out for a moment, and off you go
  hop: 5.9,
  catchT: 0.34,
  catchCool: 1,
  hot: 4,
  fish: 10,
  fishHold: 12,
};
// auto: keeps firing while held. melee: how far it reaches. n: shots (or seconds of fuel).
export const WEAPONS = {
  // mag: shots before a reload, rel: how long that takes. spread: how loose it is. head: what a headshot is worth. rec: how much it
  // climbs in your flippers. zoom: how close the sights bring things.
  shotgun: { name: 'Shotgun', n: 12, cool: 0.62, kick: 5, want: 3.6, range: 9, mag: 4, rel: 1.7, head: 1.25, rec: 0.05, zoom: 0.85 },
  minigun: { name: 'Minigun', n: 80, cool: 0.055, auto: 1, kick: 0.55, want: 6, range: 17, spread: 0.075, head: 1.2, rec: 0.006, zoom: 0.85 },
  bazooka: { name: 'Bazooka', n: 3, cool: 0.85, kick: 7, want: 7 },
  flame: { name: 'Flamethrower', n: 4.2, auto: 1, fuel: 1, want: 2.6 },
  saw: { name: 'Chainsaw', n: 7, auto: 1, fuel: 1, melee: 1.7, want: 0.4 },
  katana: { name: 'Katana', n: 7, cool: 0.36, melee: 1.95, want: 0.8 },
  grenade: { name: 'Grenades', n: 4, cool: 0.5, lob: 1, want: 6 },
  crossbow: { name: 'Crossbow', n: 8, cool: 1.05, kick: 1.5, want: 9, range: 28, head: 1.6, rec: 0.03, zoom: 0.55 },
  mackerel: { name: 'Frozen mackerel', n: 12, cool: 0.5, melee: 2, dmg: 27, slap: 15, want: 0.8 },
  harpoon: { name: 'Harpoon', n: 6, cool: 1.1, kick: 1, want: 7, range: 17, rec: 0.03, zoom: 0.75 },
  rifle: {
    name: 'Assault rifle',
    n: 72,
    cool: 0.115,
    auto: 1,
    kick: 0.35,
    want: 8.5,
    range: 30,
    mag: 24,
    rel: 1.6,
    spread: 0.022,
    dmg: 13.5,
    head: 1.5,
    rec: 0.011,
    zoom: 0.62,
  },
  smg: {
    name: 'Submachine gun',
    n: 90,
    cool: 0.07,
    auto: 1,
    kick: 0.2,
    want: 4.6,
    range: 15,
    mag: 26,
    rel: 1.15,
    spread: 0.05,
    dmg: 8,
    head: 1.4,
    rec: 0.007,
    zoom: 0.8,
  },
  sniper: {
    name: 'Sniper rifle',
    n: 9,
    cool: 1.25,
    kick: 2.5,
    want: 14,
    range: 55,
    mag: 3,
    rel: 2.1,
    spread: 0.05,
    dmg: 135,
    head: 2,
    rec: 0.09,
    zoom: 0.26,
    scope: 1,
  },
};
export const has = (p, k) => p.pows.find(o => o.k === k),
  strip = (p, k) => {
    p.pows = p.pows.filter(o => o.k !== k);
  };
export const POWERS = {
  giant: { name: 'Giant snowball', n: 3 },
  triple: { name: 'Triple shot', t: 9 },
  rapid: { name: 'Rapid fire', t: 5 },
  shield: { name: 'Snow shield', t: 14 },
  speed: { name: 'Speed boost', t: 8 },
  goggles: { name: 'Heat goggles', t: 9 },
  scout: { name: 'Scout bird', t: 8 },
};
// Maps. walls: [x, z, turn, bricks long, bricks high, solid]. Everything is repeated on the far side, turned right round, so
// neither team has the better half. banks: [x, z, size], snow to reload beside. boards: a wall round the edge, so nobody falls off.
const both = L =>
  L.flatMap(([x, z, ...r]) => [
    [x, z, ...r],
    [-x, -z, ...r],
  ]);
export const MAPS = {
  bay: {
    name: 'Glacier Bay',
    shape: 'waist',
    spouts: true,
    walls: [
      [-3, 7.1, 0.28, 3, 3],
      [3, 7.1, -0.28, 3, 3],
      [0, 4.1, 0, 3, 3],
      [-5.2, 4, 0.75, 3, 3],
      [5.6, 2.2, -0.5, 3, 2],
      [-2.7, 1.2, 1.2, 2, 2],
      [-3.4, 10.4, 0.5, 2, 2],
    ],
    banks: [
      [0, 0, 1.25],
      ...both([
        [-7.7, 3.6, 1],
        [-6.6, 7.2, 0.85],
      ]),
    ],
  },
  rink: {
    name: 'Hockey Night',
    shape: 'rink',
    boards: true,
    zamboni: true,
    walls: [
      [0, 6.6, 0, 4, 2],
      [-5.3, 5.2, 0.55, 3, 3],
      [5.3, 5.2, -0.55, 3, 3],
      [-2.6, 2.1, 0, 2, 3],
      [7.4, 1.6, 1.57, 2, 2],
      [-6.6, 9.4, -0.7, 2, 2],
    ],
    banks: both([
      [7.4, 4.9, 0.9],
      [-4.4, 10.4, 0.8],
    ]),
  },
  ship: {
    name: 'Shipwreck',
    shape: 'claw',
    cannons: both([[-3.3, 7.6]]),
    walls: [
      [-3.3, 1, -0.3, 5, 4, 1],
      [2.6, 5.1, 0.15, 3, 3],
      [-6.6, 4.9, 0.7, 3, 3],
      [6.9, 3.1, -1.1, 2, 2],
      [-1.1, 4.3, 0.1, 2, 2],
    ],
    banks: both([
      [5.6, 7.1, 0.85],
      [-8.3, 1.8, 0.9],
    ]),
  },
  // New versions of the three, still being built: only the owner can pick them. Laid out after mapplanupdate12.29 at 85%: buildings
  // are snow forts with one room and no roof. Nothing is mirrored (once: walls that stand on one side only), so the teams swap sides
  // every round (swap).
  bay2: {
    name: 'Glacier Bay',
    like: 'bay',
    trial: 1,
    tag: 'Glacier (new)',
    shape: 'bay2',
    swap: 1,
    start: 10,
    spouts: [
      [5.2, -1.2],
      [-6.6, 0.5],
      [0.2, 3.6],
      [-1.2, -4.6],
      [-1.5, 10.6],
      [3.4, -9.6],
    ],
    once: [
      [-7.68, -7.65, 0.3, 2, 3],
      [-3.81, -8.84, 0.3, 4, 3],
      [-1.98, -8.12, -1.27, 3, 3],
      [-3.55, -4.79, -1.27, 4, 3],
      [-3.55, -3.23, -2.84, 1, 3],
      [-6.24, -2.41, -2.84, 1, 3],
      [-6.78, -2.6, 1.87, 1, 3],
      [-7.85, -6.11, 1.87, 4, 3],
      [3.89, 3.79, -0.28, 2, 3],
      [7.01, 4.68, -0.28, 2, 3],
      [7.14, 6.67, -1.85, 5, 3],
      [5.97, 8.28, -3.42, 2, 3],
      [2.85, 7.39, -3.42, 2, 3],
      [2.34, 6.73, 1.29, 1, 3],
      [3.11, 4.07, 1.29, 1, 3],
      [4.55, -7.16, 0.21, 1, 2],
      [7.3, -7.74, 0.21, 1, 2],
      [8.08, -6.52, -1.36, 3, 2],
      [7.86, -5.08, -2.93, 1, 2],
      [5.11, -4.5, -2.93, 1, 2],
      [4.33, -5.72, 1.78, 3, 2],
      [1.7, -2.55, -0.52, 3, 2],
      [-2.55, 4.25, 0.35, 3, 2],
      [4.25, 1.7, 0.0, 2, 2],
      [-4.25, 6.8, 0.0, 2, 2],
    ],
    walls: [],
    banks: [
      [-7.6, 0.4, 1],
      [6.6, 1.8, 1],
      [-7.8, 8.6, 0.85],
      [8.7, -3.6, 0.85],
      [0, 0, 1.2],
    ],
  },
  rink2: {
    name: 'Hockey Night',
    like: 'rink',
    trial: 1,
    tag: 'Hockey (new)',
    shape: 'rink2',
    swap: 1,
    start: 10,
    boards: true,
    zamboni: [0, -1.1, 1],
    once: [
      [-6.8, -9.35, -0.0, 8, 3],
      [-3.82, -9.06, -1.57, 1, 3],
      [-3.82, -6.58, -1.57, 1, 3],
      [-6.21, -5.83, -1.57, 1, 3],
      [-6.21, -3.01, -1.57, 1, 3],
      [-6.62, -2.55, -3.14, 1, 3],
      [-9.36, -2.55, -3.14, 1, 3],
      [-9.78, -5.95, 1.57, 9, 3],
      [3.83, 2.91, 0.17, 2, 3],
      [7.28, 2.31, 0.17, 2, 3],
      [8.63, 4.66, -1.4, 7, 3],
      [8.29, 7.31, -2.97, 2, 3],
      [4.84, 7.92, -2.97, 2, 3],
      [3.91, 7.27, 1.75, 2, 3],
      [3.3, 3.82, 1.75, 2, 3],
      [-8.34, 5.7, -0.0, 2, 2],
      [-5.26, 5.7, -0.0, 2, 2],
      [-6.8, 7.9, -3.14, 5, 2],
      [-8.93, 6.8, 1.57, 3, 2],
      [6.8, -9.35, -0.0, 4, 2],
      [8.5, -7.65, -1.57, 4, 2],
      [8.1, -5.95, -3.14, 1, 2],
      [5.5, -5.95, -3.14, 1, 2],
      [5.1, -6.35, 1.57, 1, 2],
      [5.1, -8.95, 1.57, 1, 2],
      [-0.85, -3.4, 0.0, 2, 2],
      [3.4, 2.55, 0.0, 2, 2],
      [-4.25, 2.55, 0.17, 2, 2],
      [0.85, 7.65, 0.0, 3, 2],
    ],
    walls: [],
    banks: [
      [8.4, 0.2, 0.9],
      [-9, 1.8, 0.9],
      [-2.6, 11, 0.8],
      [3.4, -11, 0.8],
    ],
  },
  ship2: {
    name: 'Shipwreck',
    like: 'ship',
    trial: 1,
    tag: 'Shipwreck (new)',
    shape: 'ship2',
    swap: 1,
    start: 10,
    cannons: [
      [-1.6, 6.2],
      [4.4, -6.6],
    ],
    once: [
      [-6.0, -5.9, -0.61, 5, 4, 1],
      [-1.5, -2.75, -0.61, 5, 4, 1],
      [3.15, 2.68, 0.31, 2, 3],
      [6.27, 1.66, 0.31, 2, 3],
      [7.3, 2.57, -1.26, 3, 3],
      [5.45, 7.47, -2.83, 4, 3],
      [3.94, 7.35, 1.88, 1, 3],
      [2.83, 3.94, 1.88, 3, 3],
      [-6.56, 4.75, -0.21, 2, 3],
      [-2.93, 5.52, -0.21, 2, 3],
      [-3.37, 8.91, -3.35, 2, 3],
      [-7.0, 8.13, -3.35, 3, 3],
      [-7.8, 6.23, 1.36, 4, 3],
      [2.55, -2.55, -0.52, 2, 2],
      [-3.4, 2.55, -0.17, 2, 2],
      [1.7, 5.95, 0.0, 2, 2],
      [6.8, -2.55, 1.57, 2, 2],
    ],
    walls: [],
    banks: [
      [8.2, 0.6, 0.9],
      [-9.4, 0.8, 0.9],
      [3.6, 10.6, 0.85],
      [-4.4, -10.6, 0.85],
    ],
  },
};
// The Flipper Games' own places, grown the first time somebody asks for them.
for (const id of [...LANDS, ...TRIALS]) Object.defineProperty(MAPS, id, { get: () => landOf(id), enumerable: true });
export const MODES = { freeze: 'Deep Freeze', dm: 'Deathmatch', fish: 'Fish Grab', games: 'The Flipper Games', seek: 'Hide and Seek' },
  LEN = { freeze: 120, dm: 240, fish: 180, games: 360 };
export { GEAR, FROST, seen, ray, roofAt };
export const label = (s, k) => (!s.uv && FROST[k]) || (WEAPONS[k] || POWERS[k] || GEAR[k] || { name: { cannon: 'Cannon', rocket: 'Bazooka', barrel: 'Barrel', blast: 'Blast' }[k] || 'Something' }).name;
const hyp = Math.hypot,
  clamp = (x, a, b) => Math.min(b, Math.max(a, x)),
  wrap = d => ((((d + Math.PI) % 6.28318531) + 6.28318531) % 6.28318531) - Math.PI;

// How far the ground goes from the middle, toward this spot. Round maps have an edge that shrinks; others have a shape of their own.
const round1 = (s, x, z) => {
  const l = hyp(x, z) || 1;
  return outline(MAPS[s.map].shape, x / l, z / l);
};
export const rim = (s, x, z) => (MAPS[s.map].reach ? reach(x, z) : s.R * round1(s, x, z)),
  onIce = (s, x, z) => hyp(x, z) < rim(s, x, z);
export function makeBrawl(o = {}) {
  const seek = o.mode === 'seek';
  if (o.mode === 'games' || seek)
    o = {
      ...o,
      mode: 'games',
      map: LANDS.includes(o.map) || TRIALS.includes(o.map) ? o.map : 'valley',
      players: 12,
      ...(seek ? { pairs: false, uv: false } : {}),
    };
  if (o.mode === 'games') useLand(o.map);
  const s = {
    mode: o.mode || 'freeze',
    map: MAPS[o.map] ? o.map : 'bay',
    host: o.host ?? true,
    net: !!o.net,
    out: [],
    base: o.base || 0,
    uv: !!o.uv,
    skill: o.skill ?? 1,
    rnd: o.rnd || Math.random,
    humans: o.humans ?? [0],
    best: o.best || 2,
    seed: o.seed ?? (o.rnd || Math.random)(),
    seek,
    humansIn: o.humansIn,
    pairs: o.mode === 'games' && !!o.pairs, // the Flipper Games in twos: 0 with 1, 2 with 3, and so on
    wins: [0, 0],
    score: [0, 0],
    round: 0,
    events: [],
    P: [],
    id: 0,
  };
  for (let i = 0; i < (o.players || 6); i++)
    s.P.push({
      i,
      team: s.mode !== 'games' ? i % 2 : s.pairs ? i >> 1 : i,
      mine: true,
      fish: 0,
      bot: !s.humans.includes(i),
      kills: 0,
      saves: 0,
      deaths: 0,
      combo: 0,
      comboT: 0,
      fins: 0,
      lastBy: -1,
      soul: o.cast ? spiritOf(o.cast[i]) : PLAIN, // how it plays, when it is a bot
    });
  round(s);
  return s;
}
function columns(map) {
  const C = [];
  let w = 0;
  for (const [x, z, a, n, h, solid, once] of [...MAPS[map].walls, ...(MAPS[map].once || []).map(q => [...q.slice(0, 5), q[5], 1])])
    for (const f of once ? [1] : [1, -1]) {
      for (let i = 0; i < n; i++) {
        const u = (i - (n - 1) / 2) * 0.78;
        C.push({ x: f * (x + u * Math.cos(a)), z: f * (z - u * Math.sin(a)), a, h, h0: h, w, i, solid: !!solid });
      }
      w++;
    }
  return C;
}
export function round(s) {
  if (s.mode === 'games') useLand(s.map);
  Object.assign(s, {
    t: 0,
    clock: s.seek ? SEEK : LEN[s.mode],
    wait: s.seek ? 5 : s.mode === 'games' ? 14.6 : 3.2,
    over: 0,
    done: false,
    R: TUNE.R,
    sunk: 0,
    warn: 0,
    cold: false,
    C: columns(s.map),
    banks: MAPS[s.map].drifts || MAPS[s.map].banks,
    T: MAPS[s.map].solid || [],
    wall: [...(MAPS[s.map].boxes || [])], // walls of buildings: boxes nothing can break
    L: [],
    drops: 0,
    feastAt: null,
    zone: null,
    bounty: -1,
    votes: {},
    warned: false,
    twisted: false,
    avZ: undefined,
    rainT: 0,
    stormN: -1,
    feast: 0,
    eager: s.rnd() < 0.35 ? (s.rnd() * 12) | 0 : -1,
    B: [],
    X: [],
    crateT: s.uv ? 0 : 3,
    fish: [],
    fishT: 1.5,
    lead: -1,
    hold: 0,
    cn: [0, 0],
    zam: null,
    spout: null,
    out: [],
    last: null,
    fin: null,
    W: [],
    packN: 0,
    bigPack: 0,
    D: [], // gadgets lying about
    ice: {},
    dark: 0,
    darkC: 0,
    den: null,
    shown: false,
    anyWolf: false,
  });
  s.round++;
  if (s.mode !== 'freeze') s.score = [0, 0];
  s.P.forEach(p => {
    p.fish = 0;
    spawn(s, p);
  });
  if (s.seek) sides(s);
  s.events.push({ k: 'round', n: s.round });
  if (s.mode === 'games') stock(s);
  else if (s.uv && s.host) for (let i = 0; i < 2; i++) crate(s, i);
}
// Which end of the island is a team's own: 1 or -1. On maps that are not mirrored they swap every round.
export const homeOf = (s, team) => (team ? -1 : 1) * (MAPS[s.map].swap && (s.round + (s.seed < 0.5 ? 1 : 0)) % 2 ? -1 : 1);
export function spawn(s, p) {
  const n = p.i >> 1,
    f = homeOf(s, p.team);
  let x = f * [0, -2.6, 2.6][n],
    z = f * (MAPS[s.map].start || 8.6),
    q = Math.min(1, (rim(s, x, z) - 1) / hyp(x, z));
  x *= q;
  z *= q;
  if (s.mode === 'games') {
    [x, z] = p.ped = PED(p.i);
    Object.assign(p, {
      team: s.pairs ? p.i >> 1 : p.i,
      askBy: -1,
      askT: 0,
      solo: 0,
      biteT: 0,
      cap: 1,
      boots: false,
      vest: false,
      vestN: 0,
      cloak: false,
      early: false,
      back: false,
      again: 0,
      chute: false,
      gifts: 0,
      giftT: undefined,
      flask: false,
      trail: [],
      hid: false,
      loud: 0,
      place: 0,
      outside: false,
      house: -1,
      still: 0,
      air: undefined,
      keep: null,
      trip: null,
      crawl: 0,
      wet: 0,
      thinT: 0,
      catT: 0,
      sledT: 0,
      pry: 0,
      gad: null,
      gadN: 0,
      gun2: null,
      gun2N: 0,
      gun2R: 0,
      wolf: 0,
      wolfC: 0,
      lunge: 0,
    });
  } else p.cap = TUNE.ammo;
  Object.assign(p, {
    x,
    z,
    y: 0,
    vx: 0,
    vz: 0,
    vy: 0,
    yaw: s.mode === 'games' ? Math.atan2(-x, -z) : f > 0 ? Math.PI : 0,
    chill: 0,
    chg: 0,
    hits: 0,
    frozen: false,
    thaw: 0,
    hp: TUNE.hp,
    ammo: p.cap,
    rl: 0,
    cool: 0,
    dash: 0,
    dashC: 0,
    dx: 0,
    dz: 0,
    stun: 0,
    kb: 0,
    dead: false,
    out: false,
    deadT: 0,
    stunSafe: 0,
    gun: null,
    gunN: 0,
    gunR: 0,
    pows: [],
    nest: -1,
    dug: false,
    look: 0,
    amb: 0,
    down: false,
    saved: false,
    catchT: 0,
    hot: 0,
    hotT: 0,
    flat: 0,
    cannon: -1,
    burn: 0,
    burnBy: -1,
    exec: 0,
    doom: 0,
    hunter: undefined,
    safe: s.wait > 0 ? 0 : 1.6,
    firing: 0,
    mags: {},
    reT: 0,
    heat: 0,
    ads: false,
    pit: null,
    runT: 0,
    hopC: 0,
    hopped: false,
    aim: null,
    bank: false,
    fell: false,
    brain: { t: 0, mx: 0, mz: 0, side: s.rnd() < 0.5 ? 1 : -1, st: 0 },
  });
}
// say: an event for this phone's picture, and for everyone else's. tell: something other phones must act on.
export const tell = (s, m) => {
    if (s.net) s.out.push(m);
  },
  say = (s, e) => {
    s.events.push(e);
    tell(s, ['e', e]);
  },
  nid = s => s.base + ++s.id,
  r2 = v => Math.round(v * 100) / 100;
const launch = (s, b) => {
  s.B.push(b);
  tell(s, ['b', b.id, b.by, b.k, ...[b.x, b.z, b.y, b.vx, b.vz, b.vy, b.g, b.r, b.chill || 0].map(r2), b.perfect ? 1 : 0, b.lv || 0, b.eye || 0]);
};
// how a knockout goes: 0 for good, 1 a partner can still thaw them, 2 they drop back in
const fate = (s, p) => (downable(s, p) ? 1 : chance(s, p) ? 2 : 0);
export const alive = p => !p.dead && !p.out && !p.fell,
  active = p => alive(p) && !p.frozen,
  standing = p => active(p) || p.again > 0; // still in the match, even if waiting to drop back in
const foe = (a, b) => a.team !== b.team;
export function nearest(s, p, f, max = 99) {
  let b = null,
    d = max;
  for (const q of s.P) {
    if (q === p || !f(q)) continue;
    const e = hyp(q.x - p.x, q.z - p.z);
    if (e < d) {
      d = e;
      b = q;
    }
  }
  return b;
}
export function lead(p, q, v = TUNE.full.v, k = 1) {
  const d = hyp(q.x - p.x, q.z - p.z),
    t = (d / v) * k;
  return [q.x + (q.frozen ? 0 : q.vx * t) - p.x, q.z + (q.frozen ? 0 : q.vz * t) - p.z];
}
// Pulls a rough aim onto whoever it is nearly pointing at.
export function assist(s, p, ax, az, cone = 0.14, k = 0.5, v = TUNE.full.v) {
  // k: how much of the target's movement it allows for. The rest is up to you
  let best = null,
    bs = cone;
  const a = Math.atan2(ax, az);
  for (const q of [...s.P, ...beasts(s).filter(w => w.st !== 2)]) {
    if (q.hp !== undefined && q.i !== undefined && (!foe(p, q) || !alive(q) || !seen(p, q) || (q.frozen && !p.gun))) continue;
    const [x, z] = lead(p, q, v, k),
      d = hyp(x, z);
    if (d > Math.max(13.5, (WEAPONS[p.gun]?.range || (s.mode === 'games' ? (p.gun === 'bazooka' ? 24 : 17) : 0)) + 0.5)) continue;
    const e = Math.abs(wrap(Math.atan2(x, z) - a)) * Math.max(1, d / 12); // further off, less help
    if (e < bs) {
      bs = e;
      best = [x, z];
      best.y = q.y || 0; // how high up they are
    }
  }
  return best;
}
// A throw without aiming goes at the nearest rival in front, and allows for a little over half of their walking: easy to sidestep further off.
export function autoAim(s, p) {
  const q = nearest(
    s,
    p,
    q => foe(p, q) && seen(p, q) && (p.gun ? alive(q) : active(q)) && Math.abs(wrap(Math.atan2(q.x - p.x, q.z - p.z) - p.yaw)) < 1.3,
    p.gun ? 9 : 11,
  );
  const w = wolfAt(s, p.x + Math.sin(p.yaw) * 2.2, p.z + Math.cos(p.yaw) * 2.2, 3);
  if (w && (!q || hyp(w.x - p.x, w.z - p.z) < hyp(q.x - p.x, q.z - p.z))) return [w.x - p.x, w.z - p.z];
  return q ? (p.gun ? [q.x - p.x, q.z - p.z] : lead(p, q, power(p.chg, s.mode === 'games').v, 0.6)) : [Math.sin(p.yaw) * 6, Math.cos(p.yaw) * 6];
}
// Y: how high the line is at its far end, if it climbs or drops on the way.
export function sight(s, x, z, X, Z, y = 0.8, Y = y) {
  // the first wall in the way, or null
  const dx = X - x,
    dz = Z - z,
    L = hyp(dx, dz) || 1;
  let best = null,
    bd = 9e9;
  for (const c of s.C) {
    const u = ((c.x - x) * dx + (c.z - z) * dz) / L;
    if (u < 0 || u > L || c.h * BRICK < y + ((Y - y) * u) / L) continue;
    const e = Math.abs((c.x - x) * dz - (c.z - z) * dx) / L;
    if (e < 0.4 && u < bd) {
      bd = u;
      best = c;
    }
  }
  for (const [cx, cz, r, , top] of s.T) {
    const u = ((cx - x) * dx + (cz - z) * dz) / L;
    if (u < 0 || u - r > L || u - r > bd) continue;
    if (y + ((Y - y) * Math.min(u, L)) / L > (top ?? (Y === y ? 99 : 4))) continue; // over it
    const e = Math.abs((cx - x) * dz - (cz - z) * dx) / L;
    if (e < r) {
      bd = Math.max(0, u - r);
      best = { x: cx, z: cz, solid: true, h: 9 };
    }
  }
  for (const b of s.wall) {
    if (b.open || y > (b.low ? 1.5 : 2.3) || Math.abs(b.x - x) > L + 7 || Math.abs(b.z - z) > L + 7) continue;
    const co = Math.cos(b.a),
      si = Math.sin(b.a),
      px = (x - b.x) * co - (z - b.z) * si,
      pz = (x - b.x) * si + (z - b.z) * co,
      vx = (dx * co - dz * si) / L,
      vz = (dx * si + dz * co) / L;
    let t0 = 0,
      t1 = Math.min(L, bd);
    for (const [q, v, h] of [
      [px, vx, b.hu],
      [pz, vz, b.hw],
    ]) {
      if (Math.abs(v) < 1e-6) {
        if (Math.abs(q) > h) t1 = -1;
        continue;
      }
      const m = (-h - q) / v,
        n = (h - q) / v;
      t0 = Math.max(t0, Math.min(m, n));
      t1 = Math.min(t1, Math.max(m, n));
    }
    if (t0 <= t1) {
      bd = t0;
      best = { x: b.x, z: b.z, solid: true, h: 9, gid: b.gid };
    }
  }
  return best && { c: best, d: bd };
}
// What stops a shot of somebody's within d of where it leaves the barrel, 0.6 in front of them. Y: how high it is by then.
// In the Flipper Games walls, floors and roofs count at their real height; the snow walls of the other maps are simpler.
const bareS = { C: [], T: [], wall: [] };
export function barrier(s, p, ux, uz, d, Y, y = EYE + p.y) {
  const x0 = p.x + ux * 0.6,
    z0 = p.z + uz * 0.6,
    X = x0 + ux * d,
    Z = z0 + uz * d;
  if (s.mode !== 'games') return sight(s, x0, z0, X, Z, Math.max(p.y, Y - 1.25) > 1.6 ? 3 : 0.8);
  bareS.C = s.C;
  bareS.T = s.T;
  const flat = Math.abs(Y - y) < 0.6 && p.y < 1.6,
    a = flat ? sight(bareS, x0, z0, X, Z, 0.8) : sight(bareS, x0, z0, X, Z, y, Y),
    // measured from the middle of the penguin: hugging a wall does not put the barrel through it
    b = ray(s, landOf(s.map), p.x, y, p.z, X, Y, Z);
  if (!b) return a;
  const u = Math.max(0, b.t * (d + 0.6) - 0.6);
  return a && a.d < u ? a : { c: { x: b.x ?? X, z: b.z ?? Z, solid: true, h: 9, gid: b.gid }, d: u };
}
// Is there a clear shot from one penguin at another (or at a spot that far off)?
export function clearShot(s, p, x, z, y = 0) {
  const d = Math.max(0, hyp(x, z) - 0.6),
    l = hyp(x, z) || 1,
    w = barrier(s, p, x / l, z / l, d, y + 1);
  return !w || w.d > d - 0.5;
}
function lob(s, p, ax, az, o = {}) {
  // up and over: grenades and giant snowballs
  const D = clamp(hyp(ax, az), 1.6, 13),
    a = Math.atan2(ax, az),
    v = o.v,
    T = D / v,
    g = o.k === 'giant' ? 12 : G,
    y0 = 1.25 + p.y,
    vy = (0.6 - y0) / T + (g * T) / 2;
  launch(s, {
    id: nid(s),
    by: p.i,
    team: p.team,
    k: o.k,
    x: p.x + Math.sin(a) * 0.5,
    z: p.z + Math.cos(a) * 0.5,
    y: y0,
    vx: Math.sin(a) * v,
    vz: Math.cos(a) * v,
    vy,
    g,
    r: o.r,
    t: 0,
    chill: o.chill || 60,
  });
}
// How good a throw is after holding for t seconds: speed, reach and how much it chills.
// wild: in the Flipper Games there is more ground to cover, so everything flies faster and further.
export function power(t, wild) {
  if (wild) {
    const w = power(t);
    return { ...w, v: w.v * 1.2, r: w.r * 1.4 };
  }
  const W = TUNE.win;
  if (t >= W[0] && t <= W[1]) return { ...TUNE.perfect, c: 1, perfect: true };
  const c = clamp((t - TUNE.tap) / (TUNE.charge - TUNE.tap), 0, 1),
    m = k => TUNE.quick[k] + (TUNE.full[k] - TUNE.quick[k]) * c;
  return { v: m('v'), r: m('r'), chill: m('chill'), c };
}
const BALL = 1.25; // the Flipper Games soften every hit, but a snowball you have to wind up and land should still count
export const EYE = 1.25; // how high up a penguin shoots from
// How far up or down somebody is aiming, or null when they play from above (or are a bot) and it is worked out for them.
const looked = p => (Number.isFinite(p.pit) ? clamp(p.pit, -1, 1) : null);
// The way a snowball goes: up and over, like anything thrown. Aimed at a rival it comes down on them; at nobody, it lands as far off as
// the throw was hard. toss() throws it and flight() draws it, so the line on the ice is always the truth.
export function arc(s, p, a, w) {
  const y0 = 0.98 + p.y,
    up = looked(p);
  let D = w.r,
    y1 = 0.15,
    g = G;
  if (up !== null) {
    // aimed by eye: through the mark in the middle of the screen, at whatever it is resting on
    D = clamp(p.aimD || 9, 2, w.r);
    y1 = EYE + p.y + Math.tan(up) * D;
  } else {
    let near = w.r + 0.6;
    for (const q of s.P) {
      if (!foe(p, q) || !alive(q) || !seen(p, q)) continue;
      const [x, z] = lead(p, q, w.v),
        d = hyp(x, z);
      if (d < near && Math.abs(wrap(Math.atan2(x, z) - a)) < 0.1 + 0.4 / Math.max(1, d)) {
        near = d;
        D = Math.max(0.8, d);
        y1 = q.y + 0.75;
      }
    }
  }
  const T = Math.max(0.05, (D - 0.45) / w.v);
  // under a roof it is thrown flatter, or it would end up on the ceiling
  if (s.mode === 'games' && p.y < 1.2 && inside(landOf(s.map), p.x, p.z) >= 0) g = clamp((8 * (1.85 - Math.max(y0, y1))) / (T * T), 2, G);
  return { vx: Math.sin(a) * w.v, vz: Math.cos(a) * w.v, vy: (y1 - y0) / T + (g * T) / 2, g, y0 };
}
// Where a throw would go, as spots in the air, up to whatever stops it: { L: [[x, y, z], ...], hit: a wall is in the way }.
export function flight(s, p, a, w) {
  const f = arc(s, p, a, w),
    M = s.mode === 'games' && landOf(s.map),
    dt = 1 / 30,
    L = [];
  let x = p.x + Math.sin(a) * 0.45,
    z = p.z + Math.cos(a) * 0.45,
    y = f.y0,
    vy = f.vy;
  for (let n = 0; n < 70; n++) {
    L.push([x, y, z]);
    const X = x + f.vx * dt,
      Z = z + f.vz * dt;
    vy -= f.g * dt;
    const Y = y + vy * dt,
      h = M && ray(s, M, x, y, z, X, Y, Z, 0.09);
    if (h) {
      L.push([x + (X - x) * h.t, y + (Y - y) * h.t, z + (Z - z) * h.t]);
      return { L, hit: h.n[1] < 0.5 };
    }
    if (Y <= 0.05) {
      const u = (y - 0.05) / (y - Y);
      L.push([x + (X - x) * u, 0.05, z + (Z - z) * u]);
      return { L, hit: false };
    }
    for (const q of [0.5, 1]) {
      const cx = x + (X - x) * q,
        cz = z + (Z - z) * q,
        cy = y + (Y - y) * q;
      if (
        s.C.some(c => c.h && cy <= c.h * BRICK && hyp(c.x - cx, c.z - cz) < 0.58) ||
        s.T.some(([tx, tz, r, , top]) => cy < (top ?? 3.4) && hyp(tx - cx, tz - cz) < r + 0.15)
      ) {
        L.push([cx, cy, cz]);
        return { L, hit: true };
      }
    }
    x = X;
    y = Y;
    z = Z;
  }
  return { L, hit: false };
}
function toss(s, p, a, w, k = 1) {
  const { vx, vz, vy, g, y0 } = arc(s, p, a, w);
  launch(s, {
    id: nid(s),
    by: p.i,
    team: p.team,
    k: 'snow',
    perfect: w.perfect,
    lv: w.lv || 0,
    x: p.x + Math.sin(a) * 0.45,
    z: p.z + Math.cos(a) * 0.45,
    y: y0,
    vx,
    vz,
    vy,
    g,
    r: 0.2 + w.c * 0.05,
    t: 0,
    chill: w.chill * k * (p.amb > 0 ? AMBUSH : 1) * (s.mode === 'games' ? BALL : 1),
    eye: looked(p) !== null ? 1 : 0,
  });
}
export function fire(s, p, ax, az) {
  if (!active(p) || p.stun > 0 || p.cool > 0 || (p.dash > 0 && !p.gun) || s.wait > 0) return false; // a gun fires in mid-slide, a snowball does not
  if (p.gun && !loaded(s, p)) return false;
  const L = hyp(ax, az) || 1,
    ux = ax / L,
    uz = az / L;
  p.yaw = Math.atan2(ux, uz);
  if (p.nest >= 0 || p.dug) {
    p.aim = [ux, uz];
    emerge(s, p);
    s.events.push({ k: 'ambush', i: p.i });
  }
  if (counting(s) && p.team === 0) return false;
  p.safe = 0;
  p.loud = 1.6;
  p.sledT = 0;
  if (p.gun) return shoot(s, p, ax, az, ux, uz);
  const rapid = has(p, 'rapid'),
    giant = has(p, 'giant'),
    a = Math.atan2(ux, uz);
  if (p.ammo < 1 && !rapid) {
    p.cool = 0.25;
    s.events.push({ k: 'empty', i: p.i });
    return false;
  }
  const w = p.hot
    ? { v: TUNE.perfect.v + p.hot * 2.4, r: TUNE.perfect.r, chill: TUNE.perfect.chill + p.hot * 6, c: 1, perfect: true, lv: p.hot }
    : power(p.chg, s.mode === 'games');
  p.chg = 0;
  p.hot = 0;
  p.cool = rapid ? (giant ? 0.34 : 0.13) : TUNE.throwCool;
  if (!rapid) {
    p.ammo--;
    p.rl = 0;
  }
  if (p.cannon >= 0 && s.cn[p.cannon] <= 0) {
    const n = p.cannon,
      [x, z] = MAPS[s.map].cannons[n];
    s.cn[n] = 9;
    tell(s, ['G', n]);
    launch(s, {
      id: nid(s),
      by: p.i,
      team: p.team,
      k: 'cannon',
      x: x + ux * 1.1,
      z: z + uz * 1.1,
      y: 1,
      vx: ux * 21,
      vz: uz * 21,
      vy: 1.2,
      g: 3,
      r: 0.4,
      t: 0,
      chill: 70,
    });
    say(s, { k: 'cannon', i: p.i, n, ux: r2(ux), uz: r2(uz) });
    return true;
  }
  const spread = has(p, 'triple') ? [-0.17, 0, 0.17] : [0],
    j = rapid ? (s.rnd() - 0.5) * 0.14 : 0;
  for (const o of spread)
    if (giant) {
      const c = Math.sin(a + o + j),
        d = Math.cos(a + o + j);
      lob(s, p, c * w.r * 0.8, d * w.r * 0.8, { k: 'giant', r: 0.62, v: 9 + w.c * 4 });
    } else toss(s, p, a + o + j, rapid ? { v: 16, r: 9, chill: 9, c: 0 } : w, spread.length > 1 ? 0.75 : 1);
  if (giant && --giant.n <= 0) strip(p, 'giant');
  say(s, { k: 'throw', i: p.i, big: !!giant, perfect: !!w.perfect && !rapid, c: r2(w.c), lv: w.lv || 0 });
  return true;
}
// Weapon strength in the Flipper Games, against the numbers below: [snow, ultra violence]. Measured with tools/tests/balance.mjs.
const EVEN = {
  // One full load, all of it landing, has to be enough for a rival who was not hurt yet: tools/tests/flipfix.mjs checks every one.
  shotgun: [1.4, 1.2],
  mackerel: [2.2, 2.3],
  katana: [1.6, 2.15],
  flame: [3.1, 3.9],
  saw: [1, 0.72],
  minigun: [1.4, 2],
  rifle: [1.5, 1],
  smg: [1.35, 1.1],
  sniper: [1.1, 0.95],
  crossbow: [1.2, 1.65],
  harpoon: [2.4, 3.5],
  rocket: [2, 2.9],
  grenade: [1.6, 2.4],
};
// Weapons are wound up like snowballs are: a tap is what they always did, a hold is stronger and straighter (load() in js/hold.js).
// The ones that pour (minigun, rifle, flamethrower...) simply go on for as long as the button is down.
export const winds = p => !!WEAPONS[p.gun] && !WEAPONS[p.gun].auto && !p.bot;
export const even = (s, k) => (s.mode === 'games' && EVEN[k] ? EVEN[k][+!!s.uv] : 1);
// ---- magazines -----------------------------------------------------------------------------------------
// gunN is everything left for a weapon, what is in the magazine included. mags: how much of it is ready to fire, by weapon.
export const clip = p => {
  const W = WEAPONS[p.gun];
  if (!W?.mag) return null;
  const n = Math.min((p.mags ||= {})[p.gun] ?? W.mag, p.gunN);
  return { n: Math.max(0, Math.round(n)), of: W.mag, rest: Math.max(0, Math.round(p.gunN - n)) };
};
export function reload(s, p) {
  const c = clip(p);
  if (!c || p.reT > 0 || c.n >= c.of || c.rest < 1 || !active(p)) return false;
  p.reT = WEAPONS[p.gun].rel;
  p.reK = p.gun;
  say(s, { k: 'reload', i: p.i, w: p.gun });
  return true;
}
function loaded(s, p) {
  const c = clip(p);
  if (!c) return true;
  if (p.reT > 0) return false;
  if (c.n > 0) return true;
  reload(s, p);
  return false;
}
function reloading(s, p, dt) {
  if (!(p.reT > 0)) return;
  if (p.reK !== p.gun || !active(p)) return void (p.reT = 0); // put away half way through
  p.reT -= dt;
  if (p.reT > 0) return;
  p.reT = 0;
  p.mags[p.gun] = Math.min(WEAPONS[p.gun].mag, p.gunN);
  s.events.push({ k: 'loaded', i: p.i, w: p.gun });
}
// How far off a shot may go right now: worse on the move and in long bursts, much better down the sights.
export const loose = p => {
  const W = WEAPONS[p.gun];
  if (!W?.spread) return 0;
  return (W.spread * (1 + Math.min(1, hyp(p.vx, p.vz) / 6) * 0.7) + (p.heat || 0)) * (p.ads ? (W.scope ? 0.02 : 0.3) : p.bot ? 0.45 : 1);
};
function shoot(s, p, ax, az, ux, uz) {
  const k = p.gun,
    W = WEAPONS[k],
    w = winds(p) ? load(p.chg) : load(0),
    A = (p.amb > 0 ? AMBUSH : 1) * RAR[p.gunR || 0].d * w.dmg;
  p.chg = 0;
  p.cool = W.cool || 0;
  const c = clip(p),
    off = loose(p) * w.loose,
    stray = () => (s.rnd() + s.rnd() - 1) * off;
  p.gunN -= W.fuel ? TICK : 1;
  if (c) p.mags[k] = c.n - 1;
  if (W.auto && W.spread) p.heat = Math.min(0.07, (p.heat || 0) + W.spread * 0.16);
  p.firing = 0.12;
  if (W.kick) {
    p.vx -= ux * W.kick;
    p.vz -= uz * W.kick;
  }
  if (k === 'shotgun') {
    for (let n = 0; n < 8; n++)
      bullet(s, p, Math.atan2(ux, uz) + ((n - 3.5) * 0.075 + (s.rnd() - 0.5) * 0.05) * (0.7 + 0.3 * w.loose), W.range, 13 * A * even(s, k), 2.2, (s.rnd() - 0.5) * 0.07);
  } else if (k === 'minigun') bullet(s, p, Math.atan2(ux, uz) + stray(), W.range, 6 * A * even(s, k), 0.35, stray());
  else if (W.dmg && !W.melee) bullet(s, p, Math.atan2(ux, uz) + stray(), W.range, W.dmg * A * even(s, k), k === 'sniper' ? 5 : 0.5, stray());
  else if (k === 'crossbow') bullet(s, p, Math.atan2(ux, uz), W.range, 62 * A * even(s, k), 4);
  else if (k === 'bazooka')
    launch(s, {
      id: nid(s),
      by: p.i,
      team: p.team,
      k: 'rocket',
      x: p.x + ux * 0.9,
      z: p.z + uz * 0.9,
      y: 1 + p.y,
      vx: ux * 9 * w.v,
      vz: uz * 9 * w.v,
      vy: looked(p) === null ? 0 : Math.tan(looked(p)) * 9 * w.v,
      g: 0,
      r: 0.22,
      t: 0,
      chill: A, // for things that blow up: how much harder a rare or golden one does
    });
  else if (k === 'grenade') {
    lob(s, p, ax, az, { k: 'grenade', r: 0.16, v: 11, chill: A });
  } else if (k === 'harpoon') hook(s, p, ux, uz, A * even(s, k));
  else if (k === 'flame') {
    {
      const w = wolfAt(s, p.x + ux * 2, p.z + uz * 2, 1.9);
      if (w) whack(s, w.id, 1.2, ux * 0.05, uz * 0.05);
    }
    for (const q of s.P) {
      if (q === p || !alive(q)) continue;
      const dx = q.x - p.x,
        dz = q.z - p.z,
        d = hyp(dx, dz);
      if (
        d > 4 ||
        Math.abs(q.y - p.y) > 1.6 ||
        Math.abs(wrap(Math.atan2(dx, dz) - p.yaw)) > 0.42 + 0.3 / Math.max(0.5, d) ||
        sight(s, p.x, p.z, q.x, q.z, 0.9)
      )
        continue;
      if (!foe(p, q)) {
        if (q.frozen) {
          warm(s, q, TICK * 1.6, p);
        }
        continue;
      }
      if (q.frozen) {
        warm(s, q, TICK * 1.2, null);
        continue;
      }
      if (q.mine && s.uv) {
        q.burn = Math.max(q.burn, 1.6);
        q.burnBy = p.i;
      }
      hurt(s, q, TICK * 42 * even(s, k) * A, p, 'burn', ux * 0.1, uz * 0.1);
    }
  } else {
    const saw = k === 'saw';
    let any = false;
    {
      const w = wolfAt(s, p.x + ux * W.melee * 0.6, p.z + uz * W.melee * 0.6, W.melee * 0.8);
      if (w) whack(s, w.id, saw ? 2 : 40, ux, uz);
    }
    if (!saw) {
      p.vx += ux * 6;
      p.vz += uz * 6;
    }
    for (const q of s.P) {
      if (!alive(q) || !foe(p, q)) continue;
      const dx = q.x - p.x,
        dz = q.z - p.z,
        d = hyp(dx, dz) || 1;
      if (d > W.melee + (q.frozen ? 0.3 : 0) || Math.abs(q.y - p.y) > 1.5 || Math.abs(wrap(Math.atan2(dx, dz) - p.yaw)) > (saw ? 0.8 : 1.15))
        continue;
      if (s.mode === 'games' && ray(s, landOf(s.map), p.x, p.y + 1, p.z, q.x, q.y + 1, q.z)) continue; // not through a wall
      any = true;
      hurt(
        s,
        q,
        (saw ? TICK * 150 : W.dmg || 55) * A * even(s, k),
        p,
        'slice',
        saw ? 0 : (dx / d) * (W.slap || 6),
        saw ? 0 : (dz / d) * (W.slap || 6),
        W.slap ? 3.4 : 0,
      );
      if (saw) {
        if (q.mine) {
          q.vx *= 0.8;
          q.vz *= 0.8;
        }
        p.vx += (dx / d) * 0.3;
        p.vz += (dz / d) * 0.3;
      }
    }
    if (!saw)
      for (const b of s.B)
        if (b.team !== p.team && hyp(b.x - p.x, b.z - p.z) < 2.3) {
          b.team = p.team;
          b.by = p.i;
          b.vx *= -1.15;
          b.vz *= -1.15;
          tell(s, ['v', b.id, p.i, r2(b.vx), r2(b.vz)]);
          say(s, { k: 'deflect', x: b.x, y: b.y, z: b.z });
        }
    for (const c of s.C)
      if (
        c.h &&
        hyp(c.x - p.x, c.z - p.z) < W.melee - 0.3 &&
        Math.abs(wrap(Math.atan2(c.x - p.x, c.z - p.z) - p.yaw)) < 0.7 &&
        (!saw || s.rnd() < 0.14)
      )
        crumble(s, c, ux, uz);
    say(s, { k: 'fire', i: p.i, w: k, any, c: r2(w.c), best: w.best ? 1 : 0 });
    if (p.gunN <= 0) drop(s, p);
    return true;
  }
  say(s, { k: 'fire', i: p.i, w: k, c: r2(w.c), best: w.best ? 1 : 0 });
  if (p.gunN <= 0) drop(s, p);
  return true;
}
function drop(s, p) {
  say(s, { k: 'dry', i: p.i, w: p.gun });
  next(p);
  p.cool = Math.max(p.cool, 0.25);
}
function bullet(s, p, a, range, dmg, kick, tilt = 0) {
  const ux = Math.sin(a),
    uz = Math.cos(a),
    x0 = p.x + ux * 0.6,
    z0 = p.z + uz * 0.6;
  const W = WEAPONS[p.gun],
    pit = looked(p),
    rise = pit === null ? 0 : Math.tan(pit + tilt),
    at = u => EYE + p.y + rise * (u + 0.6); // how high the shot is, that far along
  let d = range,
    hit = null,
    hd = false;
  for (const q of s.P) {
    if (!alive(q) || !foe(p, q) || q.dug || q.nest >= 0) continue;
    const u = (q.x - x0) * ux + (q.z - z0) * uz;
    if (u < -0.3 || u > d) continue;
    if (pit !== null) {
      // over or under somebody is a miss, with a little mercy for thumbs
      const y = at(u) - Math.max(0, q.y),
        m = 0.14 + u * 0.008;
      if (y < -m || y > (q.frozen ? 1.9 : 1.55) + m) continue;
    }
    if (Math.abs((q.x - x0) * uz - (q.z - z0) * ux) < (q.frozen ? 0.68 : 0.47)) {
      d = Math.max(0, u - 0.3);
      hit = q;
      hd = pit !== null && !q.frozen && at(u) > Math.max(0, q.y) + 0.98;
    }
  }
  let beast = null;
  for (const q of beasts(s)) {
    const u = (q.x - x0) * ux + (q.z - z0) * uz;
    if (q.st === 2 || u < -0.3 || u > d || Math.abs((q.x - x0) * uz - (q.z - z0) * ux) > (q.big ? 1.15 : 0.55)) continue;
    d = Math.max(0, u - 0.3);
    hit = null;
    beast = q;
  }
  const wild = s.mode === 'games';
  let w = wild
    ? barrier(s, p, ux, uz, d, pit === null ? (hit ? hit.y + 1 : EYE + p.y) : at(d), EYE + p.y)
    : sight(s, x0, z0, x0 + ux * d, z0 + uz * d, Math.max(p.y, hit?.y || 0) > 1.6 ? 3 : pit === null ? 0.8 : Math.max(0.4, at(d * 0.6)));
  if (w && wild && pit !== null && at(w.d) < -0.05) w = null; // it is in the snow before it gets there
  if (w) {
    d = w.d;
    hit = beast = null;
    if (w.c.gid) dent(s, w.c.gid, dmg / 40);
    if (s.rnd() < 0.3) crumble(s, w.c, ux, uz);
    hit = s.P.find(q => q.nest >= 0 && alive(q) && foe(p, q) && hyp(q.x - w.c.x, q.z - w.c.z) < 0.2) || null; // through the side of whatever they are in
  }
  if (!hit && !w) {
    const f = s.D.find(
      q =>
        q.k === 'decoy' &&
        Math.abs((q.y || 0) - p.y) < 1 &&
        Math.abs((q.x - x0) * uz - (q.z - z0) * ux) < 0.5 &&
        (q.x - x0) * ux + (q.z - z0) * uz > 0 &&
        (q.x - x0) * ux + (q.z - z0) * uz < d,
    );
    if (f) dent(s, f.id, 9);
  }
  if (pit !== null && !hit && !w && rise < -0.02) d = Math.min(d, (EYE + p.y) / -rise); // into the snow
  const far = d / range;
  if (far > 0.6 && !W?.scope) dmg *= 1 - (far - 0.6) * 1.1; // tired by the end of its reach
  if (hd) dmg *= W?.head || 1.25;
  say(s, {
    k: 'shot',
    x: r2(x0),
    z: r2(z0),
    X: r2(x0 + ux * d),
    Z: r2(z0 + uz * d),
    hit: hit ? hit.i : -1,
    wall: !!w,
    i: p.i,
    ...(pit !== null ? { Y: r2(at(d)) } : {}),
  });
  if (beast) whack(s, beast.id, dmg, ux * 0.3, uz * 0.3);
  if (hit) hurt(s, hit, dmg, p, 'shot', ux * kick, uz * kick, 0, hd);
}
function crumble(s, c, ux = 0, uz = 0, n = 1) {
  if (c.solid) return;
  n = Math.min(n, c.h);
  if (!n) return;
  for (let i = 0; i < n; i++) s.events.push({ k: 'brick', x: c.x, z: c.z, y: (c.h - 0.5 - i) * BRICK, ux, uz, a: c.a });
  c.h -= n;
}
export function knock(p, vx, vz, up = 0, stun = 0) {
  if (up || stun) p.trip = null;
  p.vx += vx;
  p.vz += vz;
  if (up) {
    p.vy = Math.max(p.vy, up);
    p.y = Math.max(p.y, 0.01);
  }
  p.kb = Math.max(p.kb, Math.min(0.5, hyp(vx, vz) * 0.05 + up * 0.05));
  if (stun && !(p.stunSafe > 0)) {
    p.stun = stun;
    p.stunSafe = stun + 1.6;
    p.dash = 0;
    p.chg = 0;
  }
}
function shielded(s, p, n = 1) {
  if (p.safe > 0) return true;
  const o = has(p, 'shield');
  if (!o || p.frozen) return false;
  o.n -= n;
  say(s, { k: 'shield', i: p.i, x: r2(p.x), z: r2(p.z) });
  if (o.n <= 0) {
    strip(p, 'shield');
    say(s, { k: 'unshield', i: p.i });
  }
  return true;
}
function warm(s, p, n, by) {
  if (!p.mine) {
    const m = s.out.find(m => m[0] === 'w' && m[1] === p.i);
    if (m) m[2] += n;
    else tell(s, ['w', p.i, n, by ? by.i : -1]);
    return;
  }
  p.thaw += n;
  if (by) p.thawBy = by.i;
}
export function hurt(s, p, n, by, how, kx = 0, kz = 0, up = 0, hd = false) {
  if (!alive(p) || s.over) return;
  if (s.seek && p.mine) {
    if (by && by.team === 0 && p.team === 1) caught(s, p, by);
    else knock(p, kx, kz, up || 2, 0.8);
    return;
  }
  if (!p.mine) {
    const m = s.out.find(m => m[0] === 'h' && m[1] === p.i && m[3] === (by ? by.i : -1) && m[4] === how);
    if (m) {
      m[2] = r2(m[2] + n);
      m[5] = r2(m[5] + kx);
      m[6] = r2(m[6] + kz);
      m[7] = Math.max(m[7], up);
      m[8] ||= hd ? 1 : 0;
    } else tell(s, ['h', p.i, r2(n), by ? by.i : -1, how, r2(kx), r2(kz), r2(up), hd ? 1 : 0]);
    return;
  }
  if (p.doom > 0) return;
  if (how !== 'blast') p.byW = { hook: 'harpoon', burn: 'flame', mine: 'mine' }[how] || (how === 'shot' || how === 'slice' ? by?.gun : null) || null;
  if (by) flush(s, p);
  if (shielded(s, p, n / 40)) return;
  n *= hard(s, p, by);
  padded(s, p, n);
  const mark = { by: by ? by.i : -1, ...(hd ? { hd: 1 } : {}) };
  if (!s.uv && !p.frozen) {
    // without ultra violence everything just makes you colder
    p.lastBy = by ? by.i : -1;
    p.vx += kx;
    p.vz += kz;
    if (hyp(kx, kz) > 2) p.kb = Math.max(p.kb, 0.25);
    if (up) knock(p, 0, 0, up, 0.5);
    const e = { k: 'hurt', i: p.i, n: Math.round(n), how, kx: r2(kx), kz: r2(kz), ...mark };
    n > 3 ? say(s, e) : s.events.push(e);
    chillBy(s, p, n * 0.74, by, p.byW);
    return;
  }
  if (p.frozen) {
    p.ice = (p.ice ?? 26) - n;
    if (p.ice <= 0) kill(s, p, by, 'shatter', kx, kz);
    else s.events.push({ k: 'chip', i: p.i });
    return;
  }
  p.hp -= n;
  if (by !== p) {
    p.chill = Math.max(p.chill, Math.min(90, p.chill + n * TUNE.numb)); // the last bit of the way takes a snowball
    p.warm = 0;
    stage(p);
  }
  p.lastBy = by ? by.i : -1;
  if (kx || kz || up) {
    p.vx += kx;
    p.vz += kz;
    if (hyp(kx, kz) > 2) p.kb = Math.max(p.kb, 0.25);
    if (up) knock(p, 0, 0, up, 0.5);
  }
  if (n > 3) say(s, { k: 'hurt', i: p.i, n: Math.round(n), how, kx: r2(kx), kz: r2(kz), ...mark });
  else s.events.push({ k: 'hurt', i: p.i, n, how, kx, kz, ...mark });
  if (p.hp <= 0) kill(s, p, by, how, kx, kz);
}
// With one life each, everything hurts less, and least of all in the opening scramble.
// Bots go easier on each other than on people, and people hit everybody alike. It keeps a match near four minutes now that every
// weapon can finish somebody.
const KIND = 0.75;
const hard = (s, p, by) =>
  s.mode !== 'games'
    ? 1
    : (p.vest ? 0.65 : 1) * (by?.bot && p.bot ? KIND : 1) * (s.clock > LEN.games - 24 ? 0.225 : s.shown ? (s.uv ? 0.42 : 0.56) : s.uv ? 0.205 : 0.29);
// A puffer vest takes about a third of every hit, until it has had enough and splits.
function padded(s, p, n) {
  if (!p.vest || s.mode !== 'games') return;
  p.vestN = (p.vestN ?? VEST) - n * 0.54;
  if (p.vestN > 0) return;
  p.vest = false;
  say(s, { k: 'vestoff', i: p.i, by: p.lastBy });
}
export const VEST = 45;
// Teeth. share: how much of a full bar one bite takes, whatever else is being softened at the time. Only a vest helps.
export function maul(s, p, share, kx, kz) {
  const h = hard(s, { ...p, vest: false });
  hurt(s, p, (s.uv ? share * TUNE.hp : (share * 100) / 0.74) / h, null, 'wolf', kx, kz);
}
// Cold that is nobody's snowball: the storm, frost weapons.
export function chillBy(s, p, n, by = null, w = null) {
  if (!active(p) || s.over || s.seek) return;
  p.warm = 0;
  p.loud = by ? 1 : p.loud;
  if (s.uv && !by) {
    p.hp -= n * 1.4;
    if (p.hp <= 0) kill(s, p, s.P[p.lastBy] && p.kb > 0 ? s.P[p.lastBy] : null, 'cold');
    return;
  }
  p.chill += n;
  stage(p);
  if (p.chill >= 100) {
    const b = by ? by.i : -1,
      dn = fate(s, p);
    tell(s, ['F', p.i, b, dn, w]);
    ice1(s, p.i, b, dn, w);
  }
}
// In pairs, the first time down is not the end: a partner still standing can thaw you out.
// Who places together in the Flipper Games: fixed pairs do. Allies who met along the way don't, since only one can win.
const side = (s, p) => (s.pairs ? p.team : p.i);
const downable = (s, p) => (s.pairs && !p.saved && s.P.some(q => q !== p && q.team === p.team && active(q)) ? 1 : 0);
// One life each: how many are left standing decides the place.
export function fallen(s, p, gun) {
  if (s.mode !== 'games' || p.place) return;
  const teams = new Set(s.P.filter(q => q !== p && standing(q)).map(q => side(s, q)));
  p.place = teams.size + (teams.has(side(s, p)) ? 0 : 1);
  if (!teams.has(side(s, p))) for (const q of s.P) if (side(s, q) === side(s, p)) q.place = p.place;
  drops(s, p, gun);
  s.events.push({ k: 'gone', i: p.i, left: s.P.filter(q => q !== p && standing(q)).length, teams: teams.size });
}
function credit(s, by, p) {
  if (!by || by.team === p.team) return 0;
  by.kills++;
  by.combo = by.comboT > 0 ? by.combo + 1 : 1;
  by.comboT = 4.5;
  return by.combo;
}
function point(s, p) {
  if (s.mode === 'dm') s.score[1 - p.team]++;
}
export function kill(s, p, by, how, kx = 0, kz = 0) {
  if (p.dead || p.out || !p.mine) return;
  const again = !p.frozen && !downable(s, p) && chance(s, p);
  if (!p.frozen && downable(s, p)) {
    const b = by ? by.i : -1;
    p.hp = 1;
    tell(s, ['F', p.i, b, 1]);
    return ice1(s, p.i, b, 1);
  }
  const out = s.mode === 'games' || (s.mode === 'freeze' && s.clock < TUNE.sink),
    m = [
      'K',
      p.i,
      by ? by.i : -1,
      how,
      r2(kx),
      r2(kz),
      r2(p.x),
      r2(p.z),
      again || p.again > 0 ? 2 : out ? 1 : 0,
      how === 'shot' || how === 'blast' || how === 'slice' ? p.byW : null,
    ];
  tell(s, m);
  die(s, ...m.slice(1));
}
function die(s, i, b, how, kx, kz, x, z, out, w) {
  const p = s.P[i],
    by = s.P[b] || null,
    was = p.frozen,
    done = how[0] === 'x';
  if (p.dead) return;
  const c = was && s.mode !== 'freeze' && how !== 'shatter' ? 0 : credit(s, by, p);
  if (!(was && p.paid)) point(s, p);
  const gun = p.gun || p.keep?.[0],
    was1 = p.down;
  Object.assign(p, {
    dead: true,
    deadT: done ? (s.mode === 'freeze' ? 7 : 2.4) : s.mode === 'freeze' ? TUNE.back : TUNE.respawn,
    chg: 0,
    frozen: false,
    fell: false,
    dash: 0,
    burn: 0,
    gun: null,
    pows: [],
    hot: 0,
    catchT: 0,
    flat: 0,
    out: !!out,
    nest: -1,
    dug: false,
    down: false,
  });
  if (!(was && p.paid)) p.deaths++;
  p.doom = p.exec = 0;
  if (done && by) {
    // finishing somebody is worth stopping for
    by.fins++;
    if (by.mine) Object.assign(by, { ammo: by.cap, chill: Math.max(0, by.chill - 50), hp: Math.min(TUNE.hp, by.hp + 40) });
    stage(by);
  }
  if (by && by.team !== p.team && !(was && !done)) s.last = { v: i, by: b, t: s.t };
  s.events.push({ k: 'kill', i, by: b, how, kx, kz, combo: c, was, x, z, w });
  if (out === 2) {
    if (!was) {
      drops(s, p, gun);
      pause(s, p);
    }
  } else if (!was || was1) fallen(s, p, gun);
  p.gun2 = null;
  p.gad = null;
  p.trip = null;
}
const stage = p => {
  p.hits = p.chill >= 60 ? 2 : p.chill >= 12 ? 1 : 0;
};
function cool(s, p, n, by) {
  p.chill = Math.min(99, p.chill + n);
  p.warm = 0;
  p.lastBy = by.i;
  stage(p);
}
function chill(s, p, by, n, perfect, ux = 0, uz = 0, head = false) {
  if (!active(p) || s.over) return;
  if (s.seek) {
    // one touch from a hunter is enough; a hunter only gets a face full of snow
    if (by?.team === 0 && p.team === 1) caught(s, p, by);
    else if (p.team === 0) knock(p, ux * 3, uz * 3, 0, 1.1);
    say(s, { k: 'hit', i: p.i, by: by ? by.i : -1, n: 10, c: 0, perfect: !!perfect, ux: r2(ux), uz: r2(uz) });
    return;
  }
  flush(s, p);
  if (shielded(s, p)) return;
  n *= hard(s, p, by);
  padded(s, p, n);
  p.loud = 1;
  p.chill += n;
  p.lastBy = by ? by.i : -1;
  p.warm = 0;
  p.burn = 0;
  if (s.uv) {
    p.hp -= n * TUNE.bite;
    if (p.hp <= 0) p.chill = 100;
  }
  stage(p);
  if (p.chill < 100) {
    if (perfect && !(p.stunSafe > 0)) {
      p.stun = 0.28;
      p.stunSafe = 1.9;
      p.chg = 0;
    }
    say(s, { k: 'hit', i: p.i, by: by ? by.i : -1, n: Math.round(n), c: Math.round(p.chill), perfect: !!perfect, head, ux: r2(ux), uz: r2(uz) });
    return;
  }
  const dn = fate(s, p);
  tell(s, ['F', p.i, by ? by.i : -1, dn]);
  ice1(s, p.i, by ? by.i : -1, dn);
}
// w: the weapon that did it, or nothing for snowballs
function ice1(s, i, b, dn = 0, w = null) {
  const p = s.P[i],
    by = s.P[b] || null;
  if (p.frozen || p.dead) return;
  const gun = p.gun;
  p.keep = dn === 1 ? [p.gun, p.gunN, p.gunR] : null;
  Object.assign(p, {
    down: dn === 1,
    downT: 24,
    nest: -1,
    dug: false,
    chill: 100,
    hits: 2,
    frozen: true,
    thaw: 0,
    ice: 26,
    dash: 0,
    stun: 0,
    burn: 0,
    chg: 0,
    gun: null,
    pows: [],
    hot: 0,
    catchT: 0,
    flat: 0,
    paid: s.mode !== 'freeze',
    exec: 0,
    doom: 0,
    hunter: undefined,
  });
  const combo = credit(s, by, p);
  if (p.paid) {
    point(s, p);
    p.deaths++;
  }
  if (by) s.last = { v: i, by: b, t: s.t };
  s.events.push({ k: 'freeze', i, by: b, combo, dn, w });
  p.trip = null;
  p.sledT = 0;
  if (dn === 2) {
    drops(s, p, gun);
    pause(s, p);
  } else if (!dn) fallen(s, p, gun);
}
// ---- finishing somebody off -------------------------------------------------------
// Walk up to a frozen rival and tap Finish. The one doing it cannot be hurt, and neither can move, until the blow lands. The
// victim's phone decides that it did, like every other knockout. how is x and the weapon, or x and a trick for bare flippers.
const BARE = ['xkick', 'xpunch', 'xball'];
export function finishable(s, p) {
  if (!active(p) || s.seek || p.trip || p.nest >= 0 || p.dug || p.stun > 0 || p.flat > 0 || p.exec > 0 || p.y > 0.3 || s.over || s.wait > 0)
    return null;
  const q = nearest(s, p, q => foe(p, q) && q.frozen && alive(q) && !(q.doom > 0) && q.y < 0.3, TUNE.finish);
  return q && !sight(s, p.x, p.z, q.x, q.z, 0.5) ? q : null;
}
export function finish(s, p) {
  const q = finishable(s, p);
  if (q) execute(s, p, q);
  return !!q;
}
function execute(s, p, q) {
  const how = p.gun ? 'x' + p.gun : BARE[(p.i * 7 + q.i * 3 + p.fins + s.round) % 3];
  let dx = p.x - q.x,
    dz = p.z - q.z,
    d = hyp(dx, dz);
  if (d < 0.05) [dx, dz, d] = [0, 1, 1];
  if (!onIce(s, (q.x + (dx / d) * 1.2) * 1.04, (q.z + (dz / d) * 1.2) * 1.04)) {
    // no room on that side: stand on the way to the middle instead
    dx = -q.x;
    dz = -q.z;
    d = hyp(dx, dz) || 1;
  }
  p.x = q.x + (dx / d) * 1.2;
  p.z = q.z + (dz / d) * 1.2;
  Object.assign(p, { vx: 0, vz: 0, chg: 0, dash: 0, burn: 0, yaw: Math.atan2(-dx, -dz), safe: Math.max(p.safe, TUNE.exec + 1.1) });
  tell(s, ['X', p.i, q.i, how]);
  sentence(s, p.i, q.i, how);
}
function sentence(s, a, v, how) {
  const p = s.P[a],
    q = s.P[v];
  p.exec = TUNE.exec + 0.65;
  if (!q.frozen || !alive(q)) return;
  Object.assign(q, { doom: TUNE.exec, doomBy: a, doomHow: how });
  s.events.push({ k: 'exec', i: v, by: a, how });
}
function doomed(s, q, dt) {
  if (!q.frozen || q.dead) {
    q.doom = 0;
    return;
  }
  if (q.mine) q.vx = q.vz = 0;
  q.doom -= dt;
  if (q.doom > 0) return;
  if (!q.mine) return;
  const p = s.P[q.doomBy],
    d = hyp(q.x - p.x, q.z - p.z) || 1;
  q.doom = 0;
  kill(s, q, p, q.doomHow, ((q.x - p.x) / d) * 6, ((q.z - p.z) / d) * 6);
}
// k: what blew up, a: how much harder than an ordinary one, y: how high up it goes off. Walls, floors and roofs shelter whoever is
// behind them. goesOff() is the same for something in flight.
const goesOff = (s, b, by, R = 2.7) => blast(s, b.x, b.z, by, R, b.k, b.k === 'cannon' ? 1 : b.chill || 1, b.y);
function blast(s, x, z, by, R = 2.7, k = 'cannon', a = 1, y = 0.3) {
  const M = s.mode === 'games' && landOf(s.map);
  s.events.push({ k: 'boom', x, z, R });
  if (by?.mine)
    for (const w of beasts(s))
      if (hyp(w.x - x, w.z - z) < R + 0.4 && (!M || bare(s, M, x, y, z, { x: w.x, z: w.z }))) whack(s, w.id, 60, (w.x - x) / R, (w.z - z) / R);
  for (const q of s.P) {
    if (!alive(q) || !q.mine) continue;
    const mate = q.team === by.team,
      me = q === by;
    if (mate && !me) continue;
    let dx = q.x - x,
      dz = q.z - z;
    const l = hyp(dx, dz) || 0.01,
      d = M ? hyp(l, Math.max(0, q.y - y, y - q.y - 1.5)) : l;
    if (d > R + 0.3 || (M && !bare(s, M, x, y, z, q))) continue;
    const f = 1.15 - (d / R) * 0.7;
    dx /= l;
    dz /= l;
    q.byW = k === 'rocket' ? 'bazooka' : k;
    hurt(s, q, (me ? 28 : 88 * even(s, k) * a) * f, by, 'blast', dx * 9 * f, dz * 9 * f, 4.5 * f);
  }
  if (M && by?.mine) for (const w of [...s.wall]) if (w.low && hyp(w.x - x, w.z - z) < R) dent(s, w.gid, 4);
  for (const c of s.C) {
    const d = hyp(c.x - x, c.z - z);
    if (c.h && d < R) crumble(s, c, (c.x - x) / (d || 1), (c.z - z) / (d || 1), d < R * 0.6 ? 9 : 2);
  }
}
function crate(s, side) {
  const K = s.uv ? Object.keys(WEAPONS) : Object.keys(POWERS),
    last = s.lastK;
  let k;
  do k = K[(s.rnd() * K.length) | 0];
  while (k === last);
  s.lastK = k;
  if (s.uv && s.rnd() < 0.12) k = 'shield';
  for (let n = 0; n < 40; n++) {
    const a = s.rnd() * 6.283,
      r = s.rnd() ** 0.6 * (rim(s, Math.cos(a), Math.sin(a)) - 1.6),
      x = Math.round(Math.cos(a) * r * 10) / 10,
      z = side === undefined ? Math.round(Math.sin(a) * r * 10) / 10 : (side % 2 ? 1 : -1) * (1.2 + s.rnd() * 2.6);
    if (
      s.C.some(c => c.h && hyp(c.x - x, c.z - z) < 1) ||
      s.X.some(c => hyp(c.x - x, c.z - z) < 2.4) ||
      s.banks.some(([X, Z, q]) => hyp(X - x, Z - z) < q + 0.5) ||
      MAPS[s.map].cannons?.some(([X, Z]) => hyp(X - x, Z - z) < 1.6) ||
      hyp(x, z) > rim(s, x, z) - 1.3
    )
      continue;
    s.X.push({ k, x, z, t: 0 });
    s.events.push({ k: 'crate', x, z });
    return;
  }
}
export function dash(s, p, mx, mz) {
  if (p.trip || p.sledT > 0 || !active(p) || p.dashC > 0 || p.stun > 0 || p.flat > 0 || s.wait > 0) return false;
  const l = hyp(mx, mz);
  p.chg = 0;
  if (l <= 0.15) {
    p.catchT = TUNE.catchT;
    p.dashC = TUNE.catchCool;
    say(s, { k: 'reach', i: p.i });
    return true;
  }
  p.dx = mx / l;
  p.dz = mz / l;
  p.ads = false;
  p.dash = TUNE.dashT * (p.runT > 0.45 && !p.bot ? 1.5 : 1); // out of a sprint you slide further
  p.dashC = TUNE.dashCool;
  p.yaw = Math.atan2(p.dx, p.dz);
  p.bowled = [];
  for (const b of s.B) {
    if (b.team === p.team || b.k === 'grenade') continue;
    const v = hyp(b.vx, b.vz) || 1,
      x = p.x - b.x,
      z = p.z - b.z,
      u = (x * b.vx + z * b.vz) / v;
    if (u > -0.2 && u / v < TUNE.perfectDodge && Math.abs(x * b.vz - z * b.vx) / v < 0.85) {
      if (!p.bot) {
        p.dashC = 0.3; // people only: bots used to chain these and were next to impossible to hit
        p.ammo = Math.min(p.cap, p.ammo + 1);
      }
      say(s, { k: 'dodge', i: p.i, x: r2(p.x), z: r2(p.z) });
      break;
    }
  }
  say(s, { k: 'dash', i: p.i });
  return true;
}
// Up. Over a snow wall, or onto a flat roof if there is one to grab: that part is in move().
export function hop(s, p) {
  if (!active(p) || p.trip || p.hopC > 0 || p.stun > 0 || p.flat > 0 || p.dug || p.nest >= 0 || p.look > 0 || p.sledT > 0 || s.wait > 0 || s.over)
    return false;
  const fl = s.mode === 'games' ? floorAt(landOf(s.map), p.x, p.z, p.y) : 0;
  if (p.y > fl + 0.02 || p.vy > 0) return false;
  p.y = fl + 0.03;
  p.vy = TUNE.hop;
  p.hopC = 1.05;
  p.hopped = true;
  say(s, { k: 'hop', i: p.i });
  return true;
}
// Calling off a wind-up. Bots who were bracing for the throw sometimes fall for it.
export function fake(s, p) {
  if (!(p.chg > 0.12)) return;
  p.chg = 0;
  p.cool = 0.12;
  say(s, { k: 'fake', i: p.i });
  bait(s, p);
}
function bait(s, p) {
  for (const q of s.P)
    if (q.bot && q.mine && foe(p, q) && active(q) && q.dashC <= 0 && hyp(q.x - p.x, q.z - p.z) < 9 && s.rnd() < 0.4) dash(s, q, 0, 0);
}
export function mash(s, p) {
  if (p.frozen && s.mode === 'freeze' && !s.over && !s.cold) {
    const n = s.t;
    if (n - (p.mashT || -9) < 0.09) return;
    p.mashT = n;
    p.thaw += TUNE.mash;
    say(s, { k: 'wiggle', i: p.i });
  }
}

// I[i] = { mx, mz, dash, fire: [x, z] } for each human
export function step(s, I = {}) {
  const dt = TICK;
  s.t += dt;
  if (s.mode === 'games') {
    useLand(s.map);
    s.anyWolf = s.P.some(p => p.wolf > 0);
  }
  if (s.wait > 0) {
    const a = Math.ceil(s.wait);
    s.wait -= dt;
    const b = Math.ceil(s.wait);
    if (a !== b) s.events.push({ k: 'count', n: Math.max(0, b) });
  }
  if (s.over > 0) {
    s.over -= dt;
    // the last one of the match gets finished off in front of everybody
    if (s.fin?.t > 0 && (s.fin.t -= dt) <= 0) {
      const p = s.P[s.fin.by],
        q = s.P[s.fin.v];
      if (active(p) && q.frozen && alive(q) && !(q.doom > 0)) execute(s, p, q);
    }
    if (s.over <= 0) {
      s.done = true;
      s.over = 1e-9;
    }
  } else if (s.wait <= 0 && !s.drill) {
    s.clock -= dt;
    ice(s, dt);
    hazards(s, dt);
    if (s.mode === 'fish') fishing(s, dt);
    if (s.mode === 'games') games(s, dt);
    else s.crateT -= dt;
    if (s.crateT <= 0 && s.mode !== 'games') {
      s.crateT = s.uv ? 5.5 : 6.5;
      if (s.host && s.X.length < (s.uv ? 4 : 3)) crate(s);
    }
  }
  for (const p of s.P) {
    for (const k of ['cool', 'dashC', 'stun', 'kb', 'safe', 'firing', 'comboT', 'stunSafe', 'catchT', 'flat', 'exec', 'sledT', 'hopC'])
      if (p[k] > 0) p[k] -= dt;
    if (p.heat > 0) p.heat = Math.max(0, p.heat - dt * 0.11);
    if (p.doom > 0) doomed(s, p, dt);
    if (!p.mine) {
      ghost(s, p, dt);
      continue;
    }
    if (p.hot && (p.hotT -= dt) <= 0) p.hot = 0;
    if ((p.wolf > 0 || p.wolfC > 0) && p.out) {
      if (prowl(s, p, I[p.i] || { mx: 0, mz: 0 }, dt)) {
        fence(s, p, 0);
        const q = rim(s, p.x, p.z) - 0.6,
          d = hyp(p.x, p.z);
        if (d > q) {
          p.x *= q / d;
          p.z *= q / d;
        }
      }
      continue;
    }
    if (p.dead) {
      p.deadT -= dt;
      if (p.deadT <= 0 && !p.out && !s.over) {
        spawn(s, p);
        p.brain.st = 0;
        say(s, { k: 'spawn', i: p.i });
      }
      continue;
    }
    if (p.out) continue;
    if (p.fell) {
      p.vy -= G * dt;
      p.y += p.vy * dt;
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      if (p.y < -0.9) {
        p.y = -0.9;
        const by = s.P[p.lastBy];
        p.fell = false;
        say(s, { k: 'splash', x: r2(p.x), z: r2(p.z) });
        kill(s, p, by && by.team !== p.team ? by : null, 'sea');
      }
      continue;
    }
    let m = p.chute && I[p.i] ? { mx: I[p.i].mx, mz: I[p.i].mz, aim: I[p.i].aim } : I[p.i];
    if (p.bot && s.wait <= 0 && !s.over) m = p.chute || s.drill ? null : think(s, p, dt); // drill: the warm-up before a first match, where nobody else moves
    m ||= { mx: 0, mz: 0 };
    if (m.finish && finish(s, p)) m = { mx: 0, mz: 0 };
    if (p.exec > 0) {
      m = { mx: 0, mz: 0 };
      p.vx = p.vz = 0;
    }
    if (s.wait > 0 || s.over) m = (s.mode === 'games' && s.wait > 0 && pedestals(s, p, m)) || { mx: 0, mz: 0 };
    if (counting(s) && p.team === 0) m = { mx: 0, mz: 0 };
    if (p.nest >= 0 && m.dash && ways(p.nest).length) {
      crawl(s, p, m.mx, m.mz);
      m = { ...m, dash: false };
    }
    if (p.nest >= 0 || p.look > 0) m = { ...m, mx: 0, mz: 0 };
    if (s.mode === 'games' && p.trip) {
      if (m.gad) m = { ...m, gad: false };
      travel(s, p, m, dt);
      m = { ...m, mx: 0, mz: 0, dash: false, hide: false };
    }
    if (m.hide && s.mode === 'games') hide(s, p);
    if (m.swap) swap(s, p);
    if (m.gad) gadget(s, p);
    if (m.take) grabGun(s, p);
    if (m.dash && (p.nest >= 0 || p.dug)) emerge(s, p);
    if (m.cancel) fake(s, p);
    p.pit = Number.isFinite(m.pit) ? m.pit : null;
    p.aimD = m.aimD;
    p.ads = !!m.ads && !!WEAPONS[p.gun]?.zoom && !(p.dash > 0) && !(p.reT > 0) && active(p);
    if (m.reload) reload(s, p);
    reloading(s, p, dt);
    if (m.hop) hop(s, p);
    if (m.dash) dash(s, p, m.mx, m.mz);
    if (
      active(p) &&
      (!p.gun || (winds(p) && !(p.reT > 0))) &&
      p.catchT <= 0 &&
      p.flat <= 0 &&
      !has(p, 'rapid') &&
      (p.gun || p.ammo >= 1) &&
      p.stun <= 0 &&
      p.dash <= 0 &&
      p.cool <= 0 &&
      s.wait <= 0 &&
      !s.over
    ) {
      if (m.charge) {
        if (!p.chg) s.events.push({ k: 'charge', i: p.i });
        const was = p.chg;
        p.chg += dt;
        if (was < TUNE.win[0] && p.chg >= TUNE.win[0]) s.events.push({ k: 'ready', i: p.i });
      } else if (!m.fire) p.chg = 0;
    } else p.chg = 0;
    if (m.quick) p.chg = 0; // the left thumb never winds up
    if (m.charge && winds(p) && clip(p)?.n === 0) reload(s, p), (p.chg = 0); // nothing in it to wind up
    if (m.fire) fire(s, p, m.fire[0], m.fire[1]);
    p.aim = m.aim || null;
    if (p.trip) tick1(s, p, dt);
    else move(s, p, m, dt);
  }
  bump(s);
  balls(s, dt);
  for (const p of s.P) edge(s, p);
  if (s.host) {
    take(s);
    judge(s);
  }
}
function ice(s, dt) {
  // sudden death: the ice breaks off in rings, or, inside boards, nobody thaws alone
  if (s.mode !== 'freeze') return;
  const left = s.clock,
    n = s.sunk;
  if (MAPS[s.map].boards) {
    if (left < TUNE.sink && !s.cold) {
      s.cold = true;
      s.events.push({ k: 'cold' });
    }
    return;
  }
  if (n >= 3) return;
  const at = TUNE.sink - n * 13;
  if (left < at + 4 && !s.warn) {
    s.warn = TUNE.small[n];
    s.events.push({ k: 'warn', R: s.warn });
  }
  if (left < at) {
    s.R = TUNE.small[n];
    s.sunk++;
    s.warn = 0;
    for (const c of s.C)
      if (c.h && hyp(c.x, c.z) > rim(s, c.x, c.z) - 0.3) {
        c.h = 0;
        s.events.push({ k: 'sink', x: c.x, z: c.z });
      }
    s.X = s.X.filter(c => hyp(c.x, c.z) < rim(s, c.x, c.z) - 0.5 || (s.events.push({ k: 'lost', x: c.x, z: c.z }), false));
    s.events.push({ k: 'break', R: s.R });
    for (const p of s.P)
      if (p.mine && alive(p) && hyp(p.x, p.z) > rim(s, p.x, p.z)) {
        p.kb = 1;
        p.lastBy = -1;
      }
  }
}
// Where the Zamboni is, worked out from the clock alone, so every phone agrees without a word.
export function zamboni(s) {
  if (!MAPS[s.map].zamboni || s.wait > 0) return null;
  const e = LEN[s.mode] - s.clock - 8,
    n = Math.floor(e / 16),
    u = e - n * 16,
    L = MAPS[s.map].zamboni.length ? MAPS[s.map].zamboni : [0, 4.3, -4.3],
    lane = L[((n % 3) + 3) % 3],
    dir = n % 2 ? -1 : 1;
  if (n >= 0 && u < 6.4) return { x: dir * (-14.4 + (28.8 * u) / 6.4), z: lane, dir, n };
  const m = n + 1;
  return u > 13.6 && m >= 0 ? { soon: 16 - u, z: L[m % 3], dir: m % 2 ? -1 : 1, n: m } : null;
}
// Glacier Bay's blowholes: the whale underneath breathes out, and up you go. Worked out from the clock alone, like the Zamboni.
const HOLES = [
  [5.2, 1.4],
  [-5.2, -1.4],
  [-1.6, 3],
  [1.6, -3],
  [0.4, 9.9],
  [-0.4, -9.9],
];
export function spout(s) {
  if (!MAPS[s.map].spouts || s.wait > 0) return null;
  const e = LEN[s.mode] - s.clock - 7,
    n = Math.floor(e / 9),
    u = e - n * 9;
  if (n < 0 || u > 3) return null;
  const [x, z] = (MAPS[s.map].spouts.length ? MAPS[s.map].spouts : HOLES)[(n * 5 + (n >> 2)) % 6];
  return hyp(x, z) > rim(s, x, z) - 1 ? null : { x, z, n, soon: Math.max(0, 2.4 - u), on: u >= 2.4 };
}
function spouts(s) {
  const was = s.spout,
    S = (s.spout = spout(s));
  if (S && !was) s.events.push({ k: 'rumble', x: S.x, z: S.z });
  if (!S?.on || was?.on) return;
  s.events.push({ k: 'spout', x: S.x, z: S.z });
  for (const c of s.C) if (c.h && hyp(c.x - S.x, c.z - S.z) < 1.4) crumble(s, c, 0, 0, 9);
  for (const p of s.P) {
    if (!p.mine || !alive(p)) continue;
    const dx = p.x - S.x,
      dz = p.z - S.z,
      d = hyp(dx, dz) || 0.01;
    if (d > 1.75) continue;
    knock(p, (dx / d) * 3.4, (dz / d) * 3.4, 10.5, 1.5);
    say(s, { k: 'whoosh', i: p.i });
    if (!p.frozen && !shielded(s, p)) s.uv ? hurt(s, p, 24, null, 'spout') : chillBy(s, p, 22);
  }
}
// The Zamboni flattens anybody, but it takes a rival's shove, or being frozen, to make it fatal.
function hazards(s, dt) {
  spouts(s);
  for (const n of [0, 1]) if (s.cn[n] > 0) s.cn[n] -= dt;
  const C = MAPS[s.map].cannons;
  if (C) for (const p of s.P) p.cannon = !p.gun && active(p) ? C.findIndex(([x, z], n) => s.cn[n] <= 0 && hyp(x - p.x, z - p.z) < 1.45) : -1;
  const was = s.zam,
    Z = (s.zam = zamboni(s));
  if (Z?.soon && !was) s.events.push({ k: 'horn', z: Z.z, dir: Z.dir });
  if (!Z || Z.soon) return;
  for (const c of s.C) if (c.h && !c.solid && Math.abs(c.x - Z.x) < 1.2 && Math.abs(c.z - Z.z) < 1) crumble(s, c, Z.dir, 0, 9);
  s.B = s.B.filter(
    b => !(Math.abs(b.x - Z.x) < 1.3 && Math.abs(b.z - Z.z) < 0.8 && b.y < 1.7 && (s.events.push({ k: 'puff', x: b.x, y: b.y, z: b.z }), true)),
  );
  for (const p of s.P) {
    if (!p.mine || !alive(p) || p.y > 1.2 || Math.abs(p.x - Z.x) > 1.55 || Math.abs(p.z - Z.z) > 1.15 || p.zn === Z.n || p.doom > 0 || p.exec > 0)
      continue;
    if (p.dash > 0 && !p.frozen && Math.sign(p.x - Z.x) !== Z.dir) continue;
    p.zn = Z.n;
    const by = s.P[p.lastBy],
      pusher = by && by.team !== p.team && (p.kb > 0 || p.frozen || p.stun > 0) ? by : null;
    if (p.frozen || (s.uv && pusher)) {
      kill(s, p, pusher, 'flat', Z.dir * 4, 0);
      continue;
    }
    p.flat = 1.3;
    p.chg = 0;
    p.dash = 0;
    p.vx = p.vz = 0;
    say(s, { k: 'flat', i: p.i, by: pusher ? pusher.i : -1 });
    chill(s, p, pusher, 40);
  }
}
// Fish Grab: fish jump out of the middle. Carry them, and drop the lot when you are frozen. Ten at once starts the countdown.
function fishing(s, dt) {
  if (!s.host) {
    if (s.lead >= 0) s.hold -= dt;
    return;
  }
  const f = (x, z) => {
    const r = hyp(x, z),
      q = Math.min(1, (rim(s, x, z) - 1) / (r || 1));
    s.fish.push({ id: ++s.id, x: r2(x * q), z: r2(z * q), t: 0 });
  };
  for (const o of s.fish) o.t += dt;
  if ((s.fishT -= dt) <= 0) {
    s.fishT = 2.6;
    if (s.fish.length + s.P.reduce((a, p) => a + p.fish, 0) < 21)
      for (let n = 0; n < 12; n++) {
        const a = s.rnd() * 6.283,
          r = 1.4 + s.rnd() * 3.4,
          x = Math.cos(a) * r,
          z = Math.sin(a) * r;
        if (s.C.some(c => c.h && hyp(c.x - x, c.z - z) < 0.95)) continue;
        f(x, z);
        s.events.push({ k: 'fishup', x, z });
        break;
      }
  }
  for (const p of s.P) {
    if (p.fish && !active(p)) {
      for (let n = 0; n < p.fish; n++) {
        const a = (n / p.fish) * 6.283 + s.rnd(),
          r = 0.7 + s.rnd() * 1.1;
        f(p.x + Math.cos(a) * r, p.z + Math.sin(a) * r);
      }
      p.fish = 0;
    }
    if (active(p) && p.y < 1)
      for (let n = s.fish.length; n--;) {
        const o = s.fish[n];
        if (o.t > 0.45 && hyp(o.x - p.x, o.z - p.z) < 0.85) {
          s.fish.splice(n, 1);
          p.fish++;
          s.events.push({ k: 'fish', i: p.i });
        }
      }
  }
  tally(s);
  const L = [0, 1].find(t => s.score[t] >= TUNE.fish && s.score[t] > s.score[1 - t]) ?? -1;
  if (L !== s.lead) {
    s.lead = L;
    s.hold = TUNE.fishHold;
    if (L >= 0) s.events.push({ k: 'lead', t: L });
  }
  if (L >= 0) s.hold -= dt;
}
const tally = s => {
  s.score = [0, 1].map(t => s.P.reduce((a, p) => a + (p.team === t ? p.fish : 0), 0));
};
// Somebody else's penguin: carried along between messages and eased toward where its own phone says it is.
function ghost(s, p, dt) {
  if (p.dead && !(p.wolf > 0)) {
    p.deadT -= dt;
    return;
  }
  if (p.dash > 0) p.dash -= dt;
  if (p.burn > 0) p.burn -= dt;
  if (p.chg > 0) p.chg += dt;
  if (p.frozen) p.thaw += 0;
  p.age = (p.age || 0) + dt;
  if (p.tx === undefined) return;
  const f = p.age < 0.5 ? 1 : 0;
  p.tx += p.vx * dt * f;
  p.tz += p.vz * dt * f;
  p.x += p.vx * dt * f;
  p.z += p.vz * dt * f;
  const dx = p.tx - p.x,
    dz = p.tz - p.z,
    d = hyp(dx, dz),
    e = d > 3 ? 1 : 1 - Math.exp(-11 * dt);
  p.x += dx * e;
  p.z += dz * e;
  p.y += (p.ty - p.y) * (1 - Math.exp(-20 * dt));
  p.yaw = wrap(p.yaw + wrap(p.tyaw - p.yaw) * (1 - Math.exp(-16 * dt)));
}
function burst(s, i, b, x, z, gone) {
  const p = s.P[i],
    dn = p.down;
  if (!p.frozen && !dn) return;
  p.frozen = p.down = false;
  if (gone) {
    p.dead = true;
    p.deadT = 0.5;
    if (s.mode === 'games') p.out = true;
    if (dn) fallen(s, p, p.keep?.[0]);
  } else {
    Object.assign(p, { chill: 30, hits: 1, hp: Math.max(p.hp, 60), safe: 1.2, ammo: p.cap });
    if (s.P[b]) s.P[b].saves++;
    if (dn) {
      p.saved = true;
      p.chill = 45;
      if (p.keep?.[0]) [p.gun, p.gunN, p.gunR = 0] = p.keep;
    }
  }
  s.events.push({ k: 'burst', i, by: b, x, z, gone: !!gone });
}
function downed(s, p, dt) {
  const mate = nearest(s, p, q => q.team === p.team && active(q)),
    near = mate && hyp(mate.x - p.x, mate.z - p.z) < 1.8 && mate;
  p.saver = near ? near.i : -1;
  p.thaw = Math.max(0, p.thaw + (near ? dt / 2.8 : -dt * 0.15));
  p.downT -= near ? 0 : dt;
  p.vx *= Math.exp(-5 * dt);
  p.vz *= Math.exp(-5 * dt);
  if (!near && p.thaw > 0.95) p.thaw = 0.95; // warmed from afar, but it takes somebody next to you to finish the job
  if (p.thaw < 1 && p.downT > 0 && mate) return false;
  const ok = p.thaw >= 1 && !!near,
    m = ['U', p.i, ok ? near.i : -1, r2(p.x), r2(p.z), ok ? 0 : 1];
  tell(s, m);
  burst(s, ...m.slice(1));
  return true;
}
function move(s, p, m, dt) {
  if (p.nest >= 0) {
    p.vx = p.vz = 0;
    return tick1(s, p, dt);
  }
  const fl = s.mode === 'games' ? floorAt(landOf(s.map), p.x, p.z, p.y) : 0;
  if (p.hopped && s.mode === 'games' && p.y > 0.55 && !fl) {
    const l = hyp(m.mx, m.mz),
      ux = m.mx / l,
      uz = m.mz / l,
      M = landOf(s.map);
    if (l > 0.4 && !(floorAt(M, p.x, p.z, RH) > 0) && floorAt(M, p.x + ux * 0.85, p.z + uz * 0.85, RH) > 0 && floorAt(M, p.x + ux * 1.5, p.z + uz * 1.5, RH) > 0) {
      // got hold of the edge of a roof: over it goes
      p.hopped = false;
      p.vy = 0;
      p.dash = 0;
      say(s, { k: 'mantle', i: p.i });
      haul(
        p,
        [
          [p.x, p.z, p.y],
          [p.x + ux * 0.1, p.z + uz * 0.1, RH + 0.25],
          [p.x + ux * 1.45, p.z + uz * 1.45, RH + 0.05],
        ],
        0.55,
      );
      return tick1(s, p, dt);
    }
  }
  if (p.y > fl || p.vy > 0) {
    p.vy -= G * dt;
    if (p.chute) p.vy = Math.max(p.vy, -4.2);
    p.y += p.vy * dt;
    if (p.y <= fl) {
      p.y = fl;
      const v = p.vy;
      p.vy = 0;
      p.hopped = false;
      s.events.push({ k: 'land', i: p.i, v: -v });
    }
    const roof = s.mode === 'games' && p.vy <= 0 && p.y > 1.5 && roofAt(landOf(s.map), p.x, p.z);
    if (roof && p.y <= roof.y + 0.1 && p.y > roof.y - 0.7) {
      // down on a pitched roof: no standing on that, off you slide
      if (p.vy < -2) s.events.push({ k: 'land', i: p.i, v: -p.vy });
      p.y = roof.y;
      p.vy = 0;
      p.hopped = false;
      const v = p.vx * roof.dx + p.vz * roof.dz;
      if (v < 0) {
        p.vx -= v * roof.dx;
        p.vz -= v * roof.dz;
      }
      p.x += roof.dx * 2.6 * dt;
      p.z += roof.dz * 2.6 * dt;
    }
  }
  if (p.frozen) {
    const f = Math.exp(-0.75 * dt);
    p.vx *= f;
    p.vz *= f;
    if (p.down && downed(s, p, dt)) return;
    const mate = s.mode === 'freeze' && nearest(s, p, q => q.team === p.team && active(q), 1.75);
    if (p.doom > 0) return;
    if (!p.down) p.saver = mate ? mate.i : -1;
    if (!p.down) p.thaw += dt * (s.mode !== 'freeze' ? 1 / TUNE.melt : mate ? (s.cold ? 0.45 : 1) / TUNE.thaw : s.cold ? 0 : 1 / TUNE.selfThaw);
    if (p.thaw >= 1 && !p.down) {
      if (s.mode !== 'freeze') {
        tell(s, ['U', p.i, -1, r2(p.x), r2(p.z), 1]);
        burst(s, p.i, -1, p.x, p.z, 1);
        return;
      }
      const by = mate || (p.thawBy !== undefined && s.P[p.thawBy]),
        b = by ? by.i : -1;
      p.thawBy = undefined;
      tell(s, ['U', p.i, b, r2(p.x), r2(p.z), 0]);
      burst(s, p.i, b, p.x, p.z, 0);
    }
  } else if (p.dash > 0) {
    p.dash -= dt;
    const v = TUNE.dash * (p.dash > 0.1 ? 1 : 0.7);
    p.vx = p.dx * v;
    p.vz = p.dz * v;
  } else {
    p.runT =
      hyp(m.mx, m.mz) > 0.92 && s.mode === 'games' && !p.dug && !p.ads && !(p.firing > 0) && !(p.chg > 0) && !(p.sledT > 0) ? (p.runT || 0) + dt : 0;
    const l = Math.min(1, hyp(m.mx, m.mz)),
      a = Math.atan2(m.mx, m.mz),
      wild = p.burn > 0,
      icy = s.mode === 'games' && p.y < 0.05 && onLane(landOf(s.map), p.x, p.z), // the frozen canal: quick, and hard to turn on
      top =
        TUNE.speed *
        (icy ? 1.3 : 1) *
        (1 - (0.2 * p.chill) / 100) *
        (p.chg > TUNE.tap ? TUNE.hold : 1) *
        (has(p, 'speed') ? 1.45 : p.boots ? 1.14 : 1) *
        (p.catchT > 0 ? 0.12 : 1) *
        (1 - Math.min(0.3, p.fish * 0.035)) *
        (wild ? 1.2 : 1) *
        (p.gun === 'saw' ? 1.28 : p.gun === 'minigun' && p.firing > 0 ? 0.45 : 1) *
        (p.dug ? 0.4 : 1) *
        (p.ads ? 0.6 : p.runT > 0.45 ? TUNE.run : 1) *
        (p.sledT > 0 ? 1.95 : 1) *
        (p.stun > 0 || p.flat > 0 ? 0 : 1),
      k = p.kb > 0 ? 1.6 : p.sledT > 0 ? 2.6 : icy ? 2.2 : TUNE.accel,
      e = 1 - Math.exp(-k * dt);
    p.vx += (Math.sin(a) * l * top - p.vx) * e;
    p.vz += (Math.cos(a) * l * top - p.vz) * e;
    if (l > 0.15 && p.stun <= 0 && p.firing <= 0) {
      const w = p.aim ? Math.atan2(...p.aim) : p.cool > 0.05 ? p.yaw : a;
      p.yaw = wrap(p.yaw + wrap(w - p.yaw) * (1 - Math.exp(-14 * dt)));
    } else if (p.aim) p.yaw = Math.atan2(...p.aim);
    if (p.burn > 0) {
      p.burn -= dt;
      hurt(s, p, dt * 16, s.P[p.burnBy], 'burn');
      if (p.dead) return;
    }
  }
  p.x += p.vx * dt;
  p.z += p.vz * dt;
  const r = p.frozen ? BLOCK : PR;
  if (s.mode === 'games') aside(landOf(s.map), p, r);
  if (p.y > 1.2) return p.frozen ? undefined : tick1(s, p, dt);
  for (const c of s.C) {
    if (!c.h || c.h * BRICK < p.y) continue;
    const X = p.x - c.x,
      Z = p.z - c.z;
    if (X * X + Z * Z > 1.6) continue;
    const co = Math.cos(c.a),
      si = Math.sin(c.a),
      u = X * co - Z * si,
      w = X * si + Z * co;
    let du = u - clamp(u, -0.39, 0.39),
      dw = w - clamp(w, -0.25, 0.25),
      d = hyp(du, dw),
      deep = r - d;
    if (deep <= 0) continue;
    if (d < 1e-5) {
      du = 0;
      dw = w < 0 ? -1 : 1;
      deep = r + 0.25 - Math.abs(w);
      d = 1;
    }
    du /= d;
    dw /= d;
    const dx = du * co + dw * si,
      dz = -du * si + dw * co,
      v = -(p.vx * dx + p.vz * dz);
    if (v > 7 && c.h) {
      crumble(s, c, p.vx / 9, p.vz / 9);
      s.events.push({ k: 'crash', i: p.i, x: c.x, z: c.z });
      if (p.dash > 0) p.dash = Math.min(p.dash, 0.12);
    }
    p.x += dx * deep;
    p.z += dz * deep;
    if (v > 0) {
      const b = p.frozen ? 1.45 : 1;
      p.vx += dx * v * b;
      p.vz += dz * v * b;
    }
  }
  for (const b of s.wall) {
    const X = p.x - b.x,
      Z = p.z - b.z,
      R = b.hu + 0.8;
    if (X * X + Z * Z > R * R) continue;
    const co = Math.cos(b.a),
      si = Math.sin(b.a),
      u = X * co - Z * si,
      w = X * si + Z * co;
    let du = u - clamp(u, -b.hu, b.hu),
      dw = w - clamp(w, -b.hw, b.hw),
      d = hyp(du, dw),
      deep = r - d;
    if (deep <= 0) continue;
    if (d < 1e-5) {
      du = 0;
      dw = w < 0 ? -1 : 1;
      deep = r + b.hw - Math.abs(w);
      d = 1;
    }
    if (b.hw > 0.3) deep = Math.min(deep, 0.2); // a ship's bow, come down beside: out of it bit by bit
    du /= d;
    dw /= d;
    const dx = du * co + dw * si,
      dz = -du * si + dw * co,
      v = -(p.vx * dx + p.vz * dz);
    p.x += dx * deep;
    p.z += dz * deep;
    if (v > 0) {
      p.vx += dx * v;
      p.vz += dz * v;
      if (v > 7) {
        s.events.push({ k: 'crash', i: p.i, x: p.x, z: p.z, tree: 1 });
        if (p.dash > 0) p.dash = Math.min(p.dash, 0.05);
      }
    }
  }
  for (const [x, z, q] of s.T) {
    if (Math.abs(p.x - x) > 2.4 || Math.abs(p.z - z) > 2.4) continue;
    let dx = p.x - x,
      dz = p.z - z;
    const d = hyp(dx, dz) || 0.01,
      deep = r + q - d;
    if (deep <= 0) continue;
    dx /= d;
    dz /= d;
    p.x += dx * deep;
    p.z += dz * deep;
    const v = -(p.vx * dx + p.vz * dz);
    if (v > 0) {
      const b = p.frozen ? 1.45 : 1;
      p.vx += dx * v * b;
      p.vz += dz * v * b;
      if (v > 7) {
        s.events.push({ k: 'crash', i: p.i, x, z, tree: 1 });
        if (p.dash > 0) p.dash = Math.min(p.dash, 0.05);
      }
    }
  }
  if (!p.frozen) tick1(s, p, dt);
}
// what goes on by itself: reloading, warming up, powers running out
function tick1(s, p, dt) {
  p.bank = s.banks.some(([x, z, q]) => hyp(x - p.x, z - p.z) < q + (s.T.length ? 0 : 0.75) && onIce(s, x, z));
  if (p.ammo < p.cap && !p.gun) {
    p.rl += dt;
    if (p.rl >= (p.bank ? TUNE.bankReload : TUNE.reload)) {
      p.rl = 0;
      p.ammo++;
      s.events.push({ k: 'load', i: p.i });
    }
  }
  if (p.chill > 0 && (p.warm = (p.warm || 0) + dt) > 3.5) {
    p.chill = Math.max(0, p.chill - dt * 9);
    stage(p);
  }
  for (const o of p.pows) if (o.t > 0 && (o.t -= dt) <= 0) o.off = true;
  if (p.pows.some(o => o.off)) p.pows = p.pows.filter(o => !o.off);
}
function shove(s, q, vx, vz, by, k) {
  if (!q.mine) {
    tell(s, ['n', q.i, r2(vx), r2(vz), by.i, k]);
    if (k === 'shove') s.events.push({ k, i: q.i, by: by.i });
    return;
  }
  if (k === 'bowl') {
    if (q.dash > 0 || shielded(s, q)) return;
    knock(q, vx, vz, 2.8, TUNE.stun);
    if (!s.seek) cool(s, q, 14, by);
  } else if (!q.frozen || q.doom > 0) return;
  else knock(q, vx, vz);
  q.lastBy = by.i;
  say(s, { k, i: q.i, by: by.i });
}
function bump(s) {
  for (let i = 0; i < s.P.length; i++)
    for (let j = i + 1; j < s.P.length; j++) {
      const a = s.P[i],
        b = s.P[j];
      if (!alive(a) || !alive(b) || a.nest >= 0 || b.nest >= 0 || a.dug || b.dug || Math.abs(a.y - b.y) > 1) continue;
      let dx = b.x - a.x,
        dz = b.z - a.z;
      const rr = (a.frozen ? BLOCK : PR) + (b.frozen ? BLOCK : PR),
        d = hyp(dx, dz) || 0.01;
      if (d >= rr) continue;
      dx /= d;
      dz /= d;
      const ma = a.frozen ? 1.6 : 1,
        mb = b.frozen ? 1.6 : 1,
        o = (rr - d) / (ma + mb);
      if (!a.mine && !b.mine) continue;
      const ka = a.mine ? (b.mine ? 1 : 1.3) : 0,
        kb = b.mine ? (a.mine ? 1 : 1.3) : 0;
      a.x -= dx * o * mb * ka;
      a.z -= dz * o * mb * ka;
      b.x += dx * o * ma * kb;
      b.z += dz * o * ma * kb;
      for (const [p, q, f] of [
        [a, b, 1],
        [b, a, -1],
      ])
        if (p.mine && p.sledT > 0 && !q.frozen && foe(p, q) && !((p.sledHit ||= {})[q.i] > s.t)) {
          p.sledHit[q.i] = s.t + 1.5;
          shove(s, q, p.vx * 0.9, p.vz * 0.9, p, 'bowl');
        } else if (p.mine && p.dash > 0 && !p.bowled?.includes(q.i)) {
          p.bowled?.push(q.i);
          if (q.frozen) {
            if (foe(p, q)) {
              shove(s, q, dx * f * 8 + p.dx * 2.5, dz * f * 8 + p.dz * 2.5, p, 'shove');
              p.dash = Math.min(p.dash, 0.05);
            }
          } else if (foe(p, q)) shove(s, q, p.dx * 6, p.dz * 6, p, 'bowl');
        }
      const rv = (b.vx - a.vx) * dx + (b.vz - a.vz) * dz;
      if (rv < 0) {
        const e = a.frozen || b.frozen ? 0.5 : 0.1,
          J = (-(1 + e) * rv) / (1 / ma + 1 / mb);
        if (a.mine) {
          a.vx -= (J * dx) / ma;
          a.vz -= (J * dz) / ma;
        }
        if (b.mine) {
          b.vx += (J * dx) / mb;
          b.vz += (J * dz) / mb;
        }
        if (a.frozen !== b.frozen) {
          const f = a.frozen ? a : b,
            o2 = a.frozen ? b : a;
          if (foe(a, b)) f.lastBy = o2.i;
          if (hyp(f.vx, f.vz) > 6 && o2.mine && !(o2.dash > 0) && foe(a, b)) knock(o2, 0, 0, 3, 0.5);
        }
      }
    }
}
function grab(s, p, b) {
  p.ammo = Math.min(p.cap, p.ammo + 1);
  p.hot = Math.min(5, (b.lv || 0) + 1);
  p.hotT = TUNE.hot;
  p.catchT = 0;
  p.dashC = 0.25;
  p.cool = 0;
  const f = s.P[b.by];
  p.yaw = Math.atan2(f.x - p.x, f.z - p.z);
  tell(s, ['x', b.id]);
  say(s, { k: 'catch', i: p.i, by: b.by, lv: p.hot });
}
function balls(s, dt) {
  for (const a of s.B)
    if (a.k === 'snow' && !a.gone)
      for (const b of s.B)
        if (b.team !== a.team && b.k === 'snow' && !b.gone && hyp(a.x - b.x, a.y - b.y, a.z - b.z) < 0.55) {
          a.gone = b.gone = true;
          s.events.push({ k: 'clash', x: (a.x + b.x) / 2, y: a.y, z: (a.z + b.z) / 2, a: a.by, b: b.by });
        }
  s.B = s.B.filter(b => !b.gone);
  const keep = [];
  for (const b of s.B) {
    b.t += dt;
    const g = b.g ?? G;
    if (b.k === 'rocket') {
      const v = Math.min(21, 9 + b.t * 34),
        l = hyp(b.vx, b.vz);
      b.vx *= v / l;
      b.vz *= v / l;
      b.vy *= v / l;
    }
    b.vy -= g * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.z += b.vz * dt;
    const by = s.P[b.by];
    let gone = b.t > 5 || hyp(b.x, b.z) > (s.T.length ? 90 : 24);
    const boomy = b.k === 'rocket' || b.k === 'grenade' || (b.k === 'cannon' && s.uv),
      big = b.k === 'giant' || b.k === 'cannon',
      on = onIce(s, b.x, b.z);
    for (const c of s.C) {
      if (gone || !c.h || b.y - (b.k === 'snow' ? 0 : b.r) > c.h * BRICK || hyp(c.x - b.x, c.z - b.z) > 0.4 + b.r * 0.8) continue;
      const l = hyp(b.vx, b.vz) || 1;
      if (b.k === 'grenade') {
        const dx = b.x - c.x,
          dz = b.z - c.z,
          d = hyp(dx, dz) || 1,
          v = (b.vx * dx + b.vz * dz) / d;
        if (v < 0) {
          b.vx -= (1.5 * v * dx) / d;
          b.vz -= (1.5 * v * dz) / d;
        }
        continue;
      }
      crumble(s, c, b.vx / l, b.vz / l, big ? 3 : 1);
      if (big && !c.solid && (b.plow = (b.plow || 0) + 1) < 4) continue;
      gone = true;
      if (boomy) goesOff(s, b, by);
      else s.events.push({ k: 'puff', x: b.x, y: b.y, z: b.z, big });
    }
    if (!gone && s.mode === 'games') {
      // from where it was a moment ago, or on its first moment from whoever let go of it, so that no wall is ever skipped
      const from = b.t <= dt * 1.01 && by && !(by.nest >= 0) && hyp(by.x - b.x, by.z - b.z) < 1.5,
        x0 = from ? by.x : b.x - b.vx * dt,
        z0 = from ? by.z : b.z - b.vz * dt,
        y0 = b.y - b.vy * dt,
        h = ray(s, landOf(s.map), x0, y0, z0, b.x, b.y, b.z, b.r * 0.4);
      if (h) {
        const u = Math.max(0, h.t - 0.02);
        b.x = x0 + (b.x - x0) * u;
        b.y = y0 + (b.y - y0) * u;
        b.z = z0 + (b.z - z0) * u;
        if (h.gid && b.k !== 'grenade' && by?.mine) dent(s, h.gid, big ? 4 : 1);
        if (b.k === 'grenade') {
          const q = b.vx * h.n[0] + b.vy * h.n[1] + b.vz * h.n[2],
            up = h.n[1] > 0.5;
          if (q < 0) {
            const e = up ? 1.42 : 1.5;
            b.vx -= e * q * h.n[0];
            b.vy -= e * q * h.n[1];
            b.vz -= e * q * h.n[2];
            if (up) {
              b.vx *= 0.62;
              b.vz *= 0.62;
            }
            if (q < -1) s.events.push({ k: 'tink', x: b.x, z: b.z });
          }
        } else {
          gone = true;
          if (boomy) goesOff(s, b, by);
          else s.events.push({ k: 'puff', x: b.x, y: b.y, z: b.z, big });
        }
      }
    }
    if (!gone && s.mode === 'games' && b.k !== 'grenade')
      for (const p of s.P) {
        if (!(p.nest >= 0) || !alive(p) || p.team === b.team || b.y > 2.4 || hyp(p.x - b.x, p.z - b.z) > 0.75 + b.r) continue;
        gone = true;
        if (boomy) goesOff(s, b, by);
        else {
          s.events.push({ k: 'puff', x: b.x, y: b.y, z: b.z, big });
          if (p.mine) chill(s, p, by, b.chill, b.perfect, 0, 0);
        }
        break;
      }
    if (!gone)
      for (const [x, z, r, , top] of s.T) {
        if (Math.abs(b.x - x) > 2.4 || Math.abs(b.z - z) > 2.4) continue;
        const dx = b.x - x,
          dz = b.z - z,
          d = hyp(dx, dz) || 1;
        if (d > r + b.r * 0.7 || b.y > (top ?? 3.4)) continue;
        if (b.k === 'grenade') {
          const v = (b.vx * dx + b.vz * dz) / d;
          if (v < 0) {
            b.vx -= (1.5 * v * dx) / d;
            b.vz -= (1.5 * v * dz) / d;
          }
          continue;
        }
        gone = true;
        if (boomy) goesOff(s, b, by);
        else s.events.push({ k: 'puff', x: b.x, y: b.y, z: b.z, big });
        break;
      }
    if (!gone && s.D.length) {
      const f = fakeAt(s, b.x, b.z, 0.5 + b.r, b.y);
      if (f && f.team !== b.team) {
        if (by?.mine) dent(s, f.id, 9);
        s.events.push({ k: 'puff', x: b.x, y: b.y, z: b.z, big });
        gone = true;
      }
    }
    if (!gone && b.y < 2) {
      const w = wolfAt(s, b.x, b.z, 0.62 + b.r);
      if (w && !(b.hitW === w.id)) {
        b.hitW = w.id;
        if (boomy) goesOff(s, b, by);
        else {
          const l = hyp(b.vx, b.vz) || 1;
          if (by.mine) whack(s, w.id, big ? 60 : b.perfect ? 40 : 22, b.vx / l, b.vz / l);
          s.events.push({ k: 'puff', x: b.x, y: b.y, z: b.z, big });
        }
        gone = !big || boomy;
      }
    }
    if (!gone)
      for (const p of s.P) {
        if (!alive(p) || p.team === b.team || p.y - 0.1 > b.y + b.r || b.y - b.r > p.y + (p.frozen ? 1.85 : p.dug ? 0.3 : 1.5)) continue;
        const D = hyp(p.x - b.x, p.z - b.z);
        if (p.dash > 0 && !boomy && D < 1.15) continue;
        if (p.mine && p.catchT > 0 && b.k === 'snow' && D < 1.05) {
          grab(s, p, b);
          gone = true;
          break;
        }
        if (D > (p.frozen ? 0.68 : PR) + b.r) continue;
        if (b.seen?.includes(p.i)) continue;
        const l = hyp(b.vx, b.vz) || 1,
          ux = b.vx / l,
          uz = b.vz / l;
        if (boomy) {
          gone = true;
          goesOff(s, b, by);
          break;
        }
        if (!p.mine) {
          s.events.push({ k: 'puff', x: b.x, y: b.y, z: b.z, big });
          if (big) {
            (b.seen ||= []).push(p.i);
            if (b.seen.length < 3) continue;
          }
          gone = true;
          break;
        }
        if (p.doom > 0) {
          // somebody else has plans for this one
        } else if (p.frozen) {
          knock(p, ux * (big ? 8 : 2.6), uz * (big ? 8 : 2.6));
          p.lastBy = b.by;
        } else {
          const sh = p.safe > 0 || has(p, 'shield');
          const hard = big ? 8 : b.perfect ? 4.5 : 1.3 + 2 * clamp((b.chill - TUNE.quick.chill) / (TUNE.full.chill - TUNE.quick.chill), 0, 1); // the harder the throw, the harder the shove
          if (!sh) knock(p, ux * hard, uz * hard, big ? 3.6 : 0, big ? 0.6 : 0);
          const head = b.k === 'snow' && b.chill >= 30 && !!by && (b.eye ? b.y > p.y + 0.98 : Math.abs((p.x - b.x) * uz - (p.z - b.z) * ux) < 0.09);
          chill(s, p, by, b.chill * (head ? TUNE.head : 1), b.perfect, ux, uz, head);
        }
        if (!big) tell(s, ['x', b.id]);
        say(s, { k: 'splat', x: r2(b.x), y: r2(b.y), z: r2(b.z), i: p.i, big, perfect: !!b.perfect, ux: r2(ux), uz: r2(uz) });
        if (big) {
          (b.seen ||= []).push(p.i);
          if (b.seen.length < 3) continue;
        }
        gone = true;
        break;
      }
    if (!gone && b.k === 'grenade') {
      if (b.y < b.r && on) {
        b.y = b.r;
        b.vy = Math.abs(b.vy) * 0.42;
        b.vx *= 0.62;
        b.vz *= 0.62;
        if (b.vy > 1) s.events.push({ k: 'tink', x: b.x, z: b.z });
      }
      if (b.t > 1.7) {
        gone = true;
        goesOff(s, b, by, 3);
      }
    } else if (!gone && ((b.k === 'cannon' && s.uv) || b.k === 'rocket') && b.y < b.r && on) {
      gone = true;
      goesOff(s, b, by);
    } else if (!gone && big && b.y < b.r && on) {
      b.y = b.r;
      b.vy = 0;
      b.vx *= Math.exp(-0.9 * dt);
      b.vz *= Math.exp(-0.9 * dt);
      if (b.t > 2.2) {
        gone = true;
        s.events.push({ k: 'puff', x: b.x, y: b.y, z: b.z, big: true });
      }
    } else if (!gone && b.y < b.r * 0.6 && on && b.k !== 'rocket') {
      gone = true;
      s.events.push({ k: 'puff', x: b.x, y: 0.1, z: b.z });
    }
    if (!gone && b.y < -0.5) {
      gone = true;
      s.events.push({ k: 'plop', x: b.x, z: b.z });
    }
    if (!gone) keep.push(b);
  }
  s.B = keep.filter(b => s.B.includes(b));
}
function edge(s, p) {
  if (!alive(p) || !p.mine || p.trip) return;
  const r = hyp(p.x, p.z),
    S = MAPS[s.map].reach || ((x, z) => rim(s, x, z)),
    lim = rim(s, p.x, p.z) - 0.28;
  if (r <= lim) return;
  let ux = p.x / r,
    uz = p.z / r;
  if (S) {
    const f = (x, z) => hyp(x, z) - S(x, z),
      gx = f(p.x + 0.1, p.z) - f(p.x - 0.1, p.z),
      gz = f(p.x, p.z + 0.1) - f(p.x, p.z - 0.1),
      g = hyp(gx, gz) || 1;
    ux = gx / g;
    uz = gz / g;
  }
  const out = p.vx * ux + p.vz * uz;
  if (MAPS[s.map].boards) {
    // a long way out (off the ski lift half way): carried back in, not put there
    const k = r - lim > 0.3 && s.t < (p.glide || 0) ? 1 - 0.25 / r : lim / r;
    p.x *= k;
    p.z *= k;
    if (out > 0) {
      p.vx -= ux * out * 1.6;
      p.vz -= uz * out * 1.6;
      if (out > 5) say(s, { k: 'board', i: p.i, x: r2(p.x), z: r2(p.z) });
    }
    if (p.dash > 0) p.dash = Math.min(p.dash, 0.05);
    return;
  }
  if (!p.frozen && p.kb <= 0) {
    p.x *= lim / r; // straight back in: the shoreline's own direction is only right on a round island
    p.z *= lim / r;
    if (out > 0) {
      p.vx -= ux * out;
      p.vz -= uz * out;
    }
    if (p.dash > 0) p.dash = Math.min(p.dash, 0.05);
    return;
  }
  if (r > lim + 0.4) {
    p.fell = true;
    p.vy = Math.max(p.vy, 2.6);
    p.vx += ux * 1.6;
    p.vz += uz * 1.6;
    say(s, { k: 'fall', i: p.i, by: p.lastBy });
  }
}
function take(s) {
  for (let n = s.X.length; n--;) {
    const c = s.X[n];
    c.t += TICK;
    if (c.t < 0.5) continue;
    const p = s.P.find(
      p =>
        Math.abs(p.x - c.x) < 0.95 &&
        active(p) &&
        Math.abs(p.y - (c.y || 0)) < 1 &&
        hyp(p.x - c.x, p.z - c.z) < 0.95 &&
        !(p.nest >= 0) &&
        !p.dug &&
        !p.trip &&
        (s.mode !== 'games' || useful(s, p, c.k, c)),
    );
    if (!p) continue;
    handOver(s, p, c);
  }
}
function handOver(s, p, c) {
  s.X.splice(s.X.indexOf(c), 1);
  tell(s, ['k', p.i, c.k, c.x, c.z, c.r || 0, c.u ? 1 : 0]);
  got(s, p.i, c.k, c.x, c.z, c.r, c.u);
}
// With both flippers full, the game only takes what is clearly better by itself. offer() is what it is leaving on the ground, and
// grabGun() takes it anyway, in place of the one in your flippers. The host's phone hands it out, like all loot.
export function offer(s, p) {
  if (s.mode !== 'games' || s.seek || !p.gun || !p.gun2 || !active(p) || p.nest >= 0 || p.dug || p.trip || s.wait > 0 || s.over) return null;
  let b = null,
    m = 1.15;
  for (const c of s.X) {
    if (!WEAPONS[c.k] || c.t < 0.5 || c.k === p.gun || c.k === p.gun2 || Math.abs(p.y - (c.y || 0)) >= 1) continue;
    const d = hyp(c.x - p.x, c.z - p.z);
    if (d < m && !useful(s, p, c.k, c)) {
      m = d;
      b = c;
    }
  }
  return b;
}
function grabGun(s, p) {
  const c = offer(s, p);
  if (!c || p.stun > 0) return false;
  p.spurn = p.gun; // left on purpose: walking over it again does not swap back by itself
  s.host ? handOver(s, p, c) : tell(s, ['t', p.i, c.k, c.x, c.z]);
  return true;
}
function got(s, i, k, x, z, r = 0, u = 0) {
  const p = s.P[i];
  if (GEAR[k]) wear(p, k);
  else if (p.mine) {
    if (WEAPONS[k] && s.mode === 'games') takeGun(s, p, k, r, u);
    else if (WEAPONS[k]) {
      p.gun = k;
      p.gunN = WEAPONS[k].n;
      p.mags = {};
      p.reT = 0;
      p.cool = 0.15;
      p.chg = 0;
    } else {
      strip(p, k);
      p.pows.push({ k, n: k === 'shield' ? 3 : POWERS[k].n || 0, t: (POWERS[k].t || 0) * (s.mode === 'games' ? 2 : 1) });
      if (p.pows.length > 2) p.pows.shift();
    }
  }
  s.events.push({ k: 'take', i, w: k, x, z, r });
}
function judge(s) {
  if (s.over || s.wait > 0) return;
  let w = -2;
  if (s.mode === 'freeze') {
    const up = [0, 1].map(t => s.P.filter(p => p.team === t && active(p)).length);
    if (!up[0] || !up[1]) w = up[0] ? 0 : up[1] ? 1 : -1;
    else if (s.clock <= 0) w = up[0] === up[1] ? -1 : up[0] > up[1] ? 0 : 1;
  } else if (s.seek) {
    const t = outcome(s);
    if (t === undefined) return;
    settle(s, t);
    const L = s.P.filter(p => p.team === t);
    w = (t ? L.find(p => !p.bot) || L[0] : L.sort((a, b) => b.kills - a.kills)[0]).i;
  } else if (s.mode === 'games') {
    const up = s.P.filter(standing);
    if (new Set(up.map(p => side(s, p))).size > 1) return;
    w = (up[0] || [...s.P].sort((a, b) => a.place - b.place)[0]).i;
  } else if (s.mode === 'fish') {
    if (s.lead >= 0 && s.hold <= 0) w = s.lead;
    else if (s.clock <= 0) w = s.score[0] === s.score[1] ? -1 : s.score[0] > s.score[1] ? 0 : 1;
  } else if (s.score[0] >= TUNE.target || s.score[1] >= TUNE.target || s.clock <= 0)
    w = s.score[0] === s.score[1] ? -1 : s.score[0] > s.score[1] ? 0 : 1;
  if (w === -2) return;
  if (w >= 0) s.wins[w] = (s.wins[w] || 0) + 1;
  end(s, w, s.mode !== 'freeze' || s.wins[0] >= s.best || s.wins[1] >= s.best || s.round >= 7);
}
export function end(s, w, match) {
  if (s.over) return;
  s.winner = w;
  if (s.seek) settle(s, s.P[w]?.team ?? 0);
  else if (s.mode === 'games' && !s.pairs) for (const p of s.P) p.team = p.i; // alliances end with the match
  s.won = s.mode === 'games' && s.P[w] ? s.P[w].team : w; // the winning team
  if (s.mode === 'games' && !s.seek) for (const p of s.P) if (p.i === w || (s.pairs && p.team === s.won)) p.place = 1;
  s.over = 4.2;
  s.match = match;
  s.fin = null;
  const L = s.last;
  if (match && w >= 0 && L && s.t - L.t < 0.6 && s.P[L.by].team === s.P[w].team) {
    const icy = s.P[L.v].frozen && active(s.P[L.by]);
    s.fin = { v: L.v, by: L.by, t: icy ? 0.75 : 0, icy };
    s.over = icy ? 6.7 : 5.4;
  }
  s.events.push({ k: 'over', w, match });
}

// ---- acting on what another phone says ------------------------------------------------
export function hear(s, m) {
  const p = s.P[m[1]];
  switch (m[0]) {
    case 'e':
      if (m[1] && s.P[m[1].i ?? 0]) {
        s.events.push(m[1]);
        if (m[1].k === 'rattle') noise(s, m[1].n, m[1].far ? 15 : 5);
        if (m[1].k === 'dark') dark(s);
        if (m[1].k === 'crack') (s.ice ||= {})[m[1].n] = s.t;
        if (m[1].k === 'slam') slam(s, m[1].x, m[1].z);
        if (m[1].k === 'yeti') s.den ||= { x: m[1].x, z: m[1].z, open: 0 };
        if (m[1].k === 'chest' && s.den) s.den.open = m[1].gone ? 2 : 1;
        if (m[1].k === 'throw' || m[1].k === 'fire') s.P[m[1].i].loud = 1.6;
        if (m[1].k === 'fake' && s.host) bait(s, s.P[m[1].i]);
        if (m[1].k === 'dash') {
          const q = s.P[m[1].i];
          q.dash = TUNE.dashT;
        }
        if (m[1].k === 'reach') s.P[m[1].i].catchT = TUNE.catchT;
        if (m[1].k === 'vestoff') s.P[m[1].i].vest = false;
      }
      break;
    case 'b': {
      const [, id, by, k, x, z, y, vx, vz, vy, g, r, chill, perfect, lv, eye] = m;
      if (s.P[by] && !s.B.some(b => b.id === id))
        s.B.push({ id, by, team: s.P[by].team, k, x, z, y, vx, vz, vy, g, r, chill, perfect: !!perfect, lv, eye, t: 0 });
      break;
    }
    case 'x':
      s.B = s.B.filter(b => b.id !== m[1]);
      break;
    case 'v': {
      const b = s.B.find(b => b.id === m[1]),
        q = s.P[m[2]];
      if (b && q) {
        b.by = q.i;
        b.team = q.team;
        b.vx = m[3];
        b.vz = m[4];
      }
      break;
    }
    case 'h':
      if (p?.mine) {
        if (m[4] === 'burn' && s.uv) {
          p.burn = Math.max(p.burn, 1.6);
          p.burnBy = m[3];
        }
        hurt(s, p, m[2], s.P[m[3]] || null, m[4], m[5], m[6], m[7], !!m[8]);
      }
      break;
    case 'w':
      if (p?.mine && p.frozen) warm(s, p, m[2], s.P[m[3]] || null);
      break;
    case 'n':
      if (p?.mine && alive(p) && s.P[m[4]]) shove(s, p, m[2], m[3], s.P[m[4]], m[5]);
      break;
    case 'K':
      if (p && !p.mine) die(s, ...m.slice(1));
      break;
    case 'F':
      if (p && !p.mine) ice1(s, m[1], m[2], m[3], m[4]);
      break;
    case 'Y':
      if (s.host && p && !p.mine) give(s, m[1], m[2], m[3], true);
      break;
    case 'B':
      if (p && !p.mine && Number.isFinite(m[2]) && Number.isFinite(m[3])) dropIn(s, m[1], m[2], m[3]);
      break;
    case 'P':
      if (p?.mine) flush(s, p);
      break;
    case 'X':
      if (p && !p.mine && s.P[m[2]] && typeof m[3] === 'string') sentence(s, m[1], m[2], m[3]);
      break;
    case 'U':
      if (p && !p.mine) burst(s, ...m.slice(1));
      break;
    case 'A':
      if (p && s.P[m[2]]) asked(s, p, s.P[m[2]]);
      break;
    case 'T':
      if (p && s.P[m[2]]) m[3] ? join(s, m[1], m[2]) : split(s, m[1], m[2]);
      break;
    case 'W':
      if (s.host) whack(s, m[1], m[2], m[3], m[4]);
      break;
    case 'g':
      if (p) lay(s, ...m.slice(1));
      break;
    case 'gx':
      unlay(s, m[1], m[2]);
      break;
    case 'gh':
      if (s.host) dent(s, m[1], m[2]);
      break;
    case 'D':
      if (s.host) put(s, m[2], m[3], m[4], m[5]);
      break;
    case 'Z':
      if (s.host && p) spill(s, m[1]);
      break;
    case 'z':
      if (p?.mine) shoo(s, m[1], m[2]);
      break;
    case 'S':
      if (p && !p.mine) tagged(s, m[1], m[2]);
      break;
    case 'Q':
      if (p?.mine) caught(s, p, s.P[m[2]]);
      break;
    case 'G':
      s.cn[m[1]] = 9;
      break;
    case 't': {
      const c = s.host && p && active(p) && s.X.find(c => c.k === m[2] && c.x === m[3] && c.z === m[4]);
      if (c && hyp(c.x - p.x, c.z - p.z) < 3) handOver(s, p, c);
      break;
    }
    case 'k':
      if (p) {
        s.X = s.X.filter(c => !(c.x === m[3] && c.z === m[4]));
        got(s, ...m.slice(1));
      }
      break;
  }
}

// ---- bots -------------------------------------------------------------------------
function think(s, p, dt) {
  const b = p.brain,
    lv = p.skill ?? s.skill,
    sk = [0.35, 0.65, 0.95][lv],
    r = s.rnd;
  const me = p.soul || PLAIN;
  b.t -= dt;
  b.st += dt;
  // who hit it last, and for how long it minds
  if (p.lastBy >= 0 && p.lastBy !== p.i && (b.mad !== p.lastBy || p.chill > (b.felt || 0) + 5)) {
    b.mad = p.lastBy;
    b.madT = s.t + mix(me.temper, 0, 26);
  }
  // hit from somewhere, near or far: it knows where that came from for a while
  if (s.mode === 'games' && p.lastBy >= 0 && p.lastBy !== p.i && s.P[p.lastBy] && p.chill > (b.felt ?? 0) + 0.8) {
    const q = s.P[p.lastBy];
    Object.assign(b, { stung: q.i, stungT: s.t + 4, stungX: q.x, stungZ: q.z });
  }
  b.felt = p.chill;
  b.shot = (b.shot || 0) - dt;
  const o = { mx: b.mx, mz: b.mz };
  if (p.frozen || p.stun > 0 || p.exec > 0) return { mx: 0, mz: 0 };
  if (p.trip)
    return p.trip.n !== undefined && landOf(s.map).rides[p.trip.n]?.loop && r() < 0.004
      ? { mx: r() - 0.5, mz: r() - 0.5, dash: true }
      : { mx: 0, mz: 0 };
  if (counting(s) && p.team === 0) return { mx: 0, mz: 0 };
  const ripe = s.P.find(q => q.hunter === p.i && q.frozen && alive(q) && !(q.doom > 0));
  if (ripe && finishable(s, p) === ripe && r() < 0.12) return { mx: 0, mz: 0, finish: true };
  if (s.mode === 'games') {
    const h = lurk(s, p);
    if (h) return h;
    if (p.look > 0) return { mx: 0, mz: 0 };
  }
  // duck out of the way of anything about to land
  // Like anybody, a bot only sees what is in front of it, and after a dodge it takes a while before it is ready for another.
  if (p.dashC <= 0 && !(b.wary > s.t))
    for (const q of s.B) {
      if (q.team === p.team || q.seen) continue;
      const dx = p.x - q.x,
        dz = p.z - q.z,
        d = hyp(dx, dz),
        l = hyp(q.vx, q.vz) || 1;
      if (d < 3.2 && (dx * q.vx + dz * q.vz) / d / l > 0.93) {
        q.seen0 ||= {};
        if (q.seen0[p.i]) continue;
        q.seen0[p.i] = 1;
        if (Math.abs(wrap(Math.atan2(-dx, -dz) - p.yaw)) > 1.25) continue;
        const quick = (q.perfect ? 0.6 : 1) * mix((me.sly + me.quick) / 2, 0.6, 1.4);
        if (r() < [0.1, 0.2, 0.34][lv] * quick) {
          b.wary = s.t + [8, 5.5, 3.8][lv] * (0.8 + r() * 0.5);
          const f = r() < 0.5 ? 1 : -1;
          let mx = (-q.vz / l) * f,
            mz = (q.vx / l) * f;
          if (hyp(p.x + mx * 4, p.z + mz * 4) > rim(s, p.x + mx * 4, p.z + mz * 4) - 0.8) {
            mx *= -1;
            mz *= -1;
          }
          return { mx, mz, dash: true };
        }
        if (b.k !== 'giant' && q.k === 'snow' && r() < [0.02, 0.05, 0.1][lv]) {
          b.wary = s.t + 5;
          return { mx: 0, mz: 0, dash: true };
        }
      }
    }
  const Zm = s.zam;
  if (Zm && (Zm.soon || Math.sign(p.x - Zm.x) === Zm.dir) && Math.abs(p.z - Zm.z) < 1.7 && r() < [0.5, 0.85, 1][lv]) {
    b.sx = 0;
    b.sz = 0;
    return { mx: 0, mz: p.z >= Zm.z ? 1 : -1 };
  }
  if (s.spout && !s.spout.on && hyp(p.x - s.spout.x, p.z - s.spout.z) < 2.1 && r() < [0.4, 0.8, 1][lv]) {
    b.sx = b.sz = 0;
    return { mx: p.x - s.spout.x || 0.1, mz: p.z - s.spout.z };
  }
  const W = p.gun && WEAPONS[p.gun],
    mate = s.mode === 'freeze' && nearest(s, p, q => q.team === p.team && q.frozen && alive(q)),
    wild = s.mode === 'games',
    foes = s.P.filter(
      q =>
        foe(p, q) &&
        alive(q) &&
        !(b.truce > s.t && b.truceI === q.i) &&
        (!wild ||
          (seen(p, q) && (b.stungT > s.t && b.stung === q.i ? true : hyp(q.x - p.x, q.z - p.z) < Math.max(13, Math.min(20, (W?.range || 0) * 0.7))))),
    ),
    hot = foes.filter(q => !q.frozen);
  let beast = null;
  if (wild && !s.seek) {
    const w = wolfAt(s, p.x, p.z, 7);
    if (w) beast = { x: w.x, z: w.z, y: 0, vx: w.vx || 0, vz: w.vz || 0, st: w.st, big: w.big, d: hyp(w.x - p.x, w.z - p.z) || 1 };
    const f = !beast && fakeAt(s, p.x, p.z, 8, p.y);
    if (f && f.team !== p.team && (b.duped !== f.id ? r() < 0.03 && (b.duped = f.id) : true))
      beast = { x: f.x, z: f.z, y: 0, vx: 0, vz: 0, st: 3, d: hyp(f.x - p.x, f.z - p.z) + 4 };
  }
  let T = b.target !== undefined && s.P[b.target];
  if (!T || !alive(T) || T.frozen || b.t <= 0 || (wild && !foes.includes(T))) {
    T = hot
      .map(q => [
        q,
        hyp(q.x - p.x, q.z - p.z) -
          q.chill * mix(me.sly, 0, 0.024) -
          q.fish * 0.7 -
          (q.i === b.mad && b.madT > s.t ? mix(me.temper, 0, 9) : 0) +
          r() * mix(me.whim, 0.5, 3.5) +
          // on the same side they spread out; on their own, a rival with a crowd round them is somebody else's business
          3.2 * s.P.filter(o => o !== p && (o.team === p.team || wild) && o.bot && active(o) && o.brain.target === q.i).length,
      ])
      .sort((x, y) => x[1] - y[1])[0]?.[0];
    b.target = T?.i;
  }
  if (b.t <= 0) {
    b.t = (0.14 + (1 - sk) * 0.22 + r() * 0.1) * mix(me.quick, 1.45, 0.55);
    let gx = 0,
      gz = 0,
      go = null,
      near = 0.5,
      food = null;
    const helper = mate && nearest(s, mate, q => q.team === p.team && active(q)) === p,
      box = !p.gun && p.pows.length < 2 && s.X.map(c => [c, hyp(c.x - p.x, c.z - p.z)]).sort((x, y) => x[1] - y[1])[0],
      prey = foes.find(q => q.frozen && hyp(q.x - p.x, q.z - p.z) < 4.5);
    if (prey && prey.hunter === undefined) prey.hunter = r() < [0.2, 0.35, 0.5][lv] * mix(me.brave, 0.5, 1.5) ? p.i : -1;
    if (ripe) {
      go = ripe;
      near = 1.1;
    } else if (wild) {
      go = plan(s, p, T || null);
      if (go) near = go.near;
      if (go?.hide && hyp(go.x - p.x, go.z - p.z) < near + 0.15) {
        p.brain.go = null;
        return { mx: 0, mz: 0, hide: true };
      }
    } else if (helper) {
      go = mate;
      near = 1.25;
    } else if (
      s.mode === 'fish' &&
      s.fish.length &&
      p.fish < 6 &&
      (food = s.fish
        .map(c => [
          c,
          hyp(c.x - p.x, c.z - p.z) + 1.6 * s.P.filter(q => q !== p && q.team === p.team && active(q) && hyp(c.x - q.x, c.z - q.z) < 2).length,
        ])
        .sort((x, y) => x[1] - y[1])[0])[1] < 9
    ) {
      go = food[0];
      near = 0;
    } else if (s.mode === 'fish' && p.fish >= 5) {
      go = { x: p.x * 0.6, z: homeOf(s, p.team) * 7.6 };
      near = 0.8;
    } else if (box && box[1] < (s.uv ? 9 : 5) * mix(me.greed, 0.4, 1.6)) {
      go = box[0];
      near = 0;
    } else if (prey && !(p.gun && T) && s.mode === 'freeze' && r() < 0.22) {
      const l = hyp(prey.x, prey.z) || 1,
        X = prey.x - (prey.x / l) * 1.35,
        Z = prey.z - (prey.z / l) * 1.35;
      if (hyp(p.x - X, p.z - Z) < 0.75) {
        b.t = 0.3;
        return { mx: prey.x - p.x, mz: prey.z - p.z, dash: true };
      }
      go = { x: X, z: Z };
      near = 0;
    }
    if (go) {
      gx = go.x - p.x;
      gz = go.z - p.z;
      if (hyp(gx, gz) < near) gx = gz = 0;
    } else if (T) {
      const dx = T.x - p.x,
        dz = T.z - p.z,
        d = hyp(dx, dz) || 1,
        sore = s.uv ? 1 - p.hp / TUNE.hp : p.chill / 100,
        want =
          (W ? W.want : p.ammo ? 5.2 : 7.5) * (W?.melee ? 1 : mix(me.close, 1.3, 0.7)) +
          (W?.melee ? 0 : Math.max(0, sore - mix(me.brave, 0.15, 0.95)) * 9), // had enough: backs off
        f = clamp((d - want) / 1.6, -1, 1),
        q = Math.sin(s.t * mix(me.whim, 0.5, 1.9) + p.i * 2.4) > 0 ? b.side : -b.side, // each to its own rhythm
        z = W?.melee ? 0.15 : 0.85;
      gx = (dx / d) * f - (dz / d) * q * z;
      gz = (dz / d) * f + (dx / d) * q * z;
      if (p.gun === 'saw' && d < 5 && p.dashC <= 0 && d > 2 && r() < 0.25) return { mx: dx, mz: dz, dash: true };
      if (!p.gun && d < 2.3 && p.dashC <= 0 && r() < [0.02, 0.06, 0.13][lv] * mix(me.brave, 0.2, 1.8)) return { mx: dx, mz: dz, dash: true };
    }
    if (wild) wits(s, p, T || null, s.uv ? 1 - p.hp / TUNE.hp : p.chill / 100);
    if (beast && beast.d < (beast.big ? 4.8 : 3.6) && p.chg <= 0) {
      gx = (p.x - beast.x) / beast.d + (p.z - beast.z) * 0.12 * b.side;
      gz = (p.z - beast.z) / beast.d - (p.x - beast.x) * 0.12 * b.side;
      if (beast.st === 1 && beast.d < 2.4 && p.dashC <= 0 && r() < sk) return { mx: gz, mz: -gx, dash: true };
    }
    const R = rim(s, p.x, p.z) * (s.warn ? s.warn / s.R : 1),
      l0 = hyp(p.x, p.z);
    if (l0 > R - 1.7) {
      const f = (l0 - R + 1.7) * 1.8;
      gx -= (p.x / l0) * f;
      gz -= (p.z / l0) * f;
    }
    let l = hyp(gx, gz);
    if (l > 1) {
      gx /= l;
      gz /= l;
    }
    l = Math.min(1, l);
    if (l > 0.1 && wild)
      for (const [x, z, q] of s.T) {
        if (Math.abs(x - p.x) > 3.2 || Math.abs(z - p.z) > 3.2) continue;
        const dx = x - p.x,
          dz = z - p.z,
          d = hyp(dx, dz),
          far = q + 1.25,
          u = (dx * gx + dz * gz) / l;
        if (d > far || u < 0.1) continue;
        const side = dx * gz - dz * gx > 0 ? -1 : 1,
          k = (far - d) * 1.5,
          X = gx,
          Z = gz;
        gx += (-dx / d) * k * 0.5 + Z * side * k;
        gz += (-dz / d) * k * 0.5 - X * side * k;
      }
    if (l > 0.1)
      for (const c of s.C) {
        if (!c.h) continue;
        const dx = c.x - p.x,
          dz = c.z - p.z,
          d = hyp(dx, dz),
          u = (dx * gx + dz * gz) / l;
        if (d < 1.7 && u > 0.2) {
          const side = dx * gz - dz * gx > 0 ? -1 : 1,
            k = (1.7 - d) * 1.3;
          const X = gx,
            Z = gz;
          gx += (-dx / d) * k * 0.6 + Z * side * k;
          gz += (-dz / d) * k * 0.6 - X * side * k;
        }
      }
    if (b.lx !== undefined && l > 0.4 && hyp(p.x - b.lx, p.z - b.lz) < 0.12) {
      b.stuck = (b.stuck || 0) + 1;
      if (b.stuck > 2) {
        b.side *= -1;
        const a = r() * 6.283;
        gx = Math.sin(a);
        gz = Math.cos(a);
        b.t = 0.45;
        b.stuck = 0;
      }
    } else b.stuck = 0;
    b.lx = p.x;
    b.lz = p.z;
    if (p.burn > 0) {
      gx += Math.sin(s.t * 13 + p.i) * 1.3;
      gz += Math.cos(s.t * 11) * 1.3;
    }
    b.mx = o.mx = gx;
    b.mz = o.mz = gz;
  }
  b.sx = (b.sx || 0) + (b.mx - (b.sx || 0)) * Math.min(1, dt * 9);
  b.sz = (b.sz || 0) + (b.mz - (b.sz || 0)) * Math.min(1, dt * 9);
  o.mx = b.sx;
  o.mz = b.sz;
  // Shooting. Snowballs are wound up in plain sight, so a rival who is watching has time to move.
  const aimAt =
      beast && beast.d < 6 ? beast : T && active(T) ? T : p.gun ? nearest(s, p, q => foe(p, q) && alive(q) && (!wild || seen(p, q)), 6) : null,
    slop = [0.3, 0.17, 0.07][lv] * mix(me.aim, 1.6, 0.4);
  if (W?.mag && (!aimAt || p.reT > 0) && clip(p).n < W.mag * 0.6) o.reload = true;
  if (!aimAt || b.st < 0.8) return o;
  const wait = [1.5, 0.85, 0.4][lv] * mix(me.calm, 0.65, 1.35),
    simple = !W && !has(p, 'rapid'),
    [x, z] = lead(p, aimAt, simple ? power(b.goal || 0.4, wild).v : 17, [0.35, 0.7, 0.95][lv]),
    d = hyp(x, z),
    up = W?.lob || has(p, 'giant'),
    wall = !(wild && !up) && sight(s, p.x, p.z, aimAt.x, aimAt.z, p.y > 1.6 || aimAt.y > 1.6 ? 3 : up ? 1.1 : 0.8),
    clear = wild && !up ? clearShot(s, p, aimAt.x - p.x, aimAt.z - p.z, aimAt.y || 0) : !(wall && wall.d < d - 0.5);
  if (simple) {
    if (p.chg > 0) {
      o.charge = true;
      o.aim = [x, z];
      if (p.chg >= b.goal && (clear || p.chg > 1.3)) {
        const a = Math.atan2(x, z) + (r() + r() - 1) * slop * 1.3;
        o.fire = [Math.sin(a), Math.cos(a)];
        o.charge = false;
        b.shot = wait * (0.5 + r());
      }
    } else if (b.shot <= 0 && p.ammo >= 1 && p.cool <= 0 && clear && d < 10.5) {
      b.goal = r() < [0.05, 0.18, 0.5][lv] ? 0.68 : d < 6 && r() < 0.55 ? 0.03 : d < 9 && r() < 0.5 ? 0.3 + r() * 0.3 : 0.84 + r() * 0.3;
      o.charge = true;
    }
    return o;
  }
  const max = !W
    ? 8.5
    : p.gun === 'shotgun'
      ? 5
      : p.gun === 'flame'
        ? 3.7
        : W.melee
          ? W.melee + 0.1
          : W.range
            ? b.stungT > s.t && T?.i === b.stung
              ? W.range * 0.92
              : clamp(W.range * 0.62, 8, 19)
            : 10;
  if (b.shot <= 0 && p.cool <= 0 && d < max && clear) {
    const a = Math.atan2(x, z) + (r() + r() - 1) * slop * (W?.auto ? 1.6 : 1.2),
      D = d * (1 + (r() - 0.5) * slop);
    o.fire = [Math.sin(a) * D, Math.cos(a) * D];
    if (W?.auto || !W) {
      if (r() < 0.025) b.shot = wait * 0.8;
    } else b.shot = wait * (0.6 + r());
  }
  return o;
}
