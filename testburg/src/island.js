// The whole of Testburg, in one list: where each place is, what it is for, and how the ground lies there. The ground, the map, the signs and
// travelling all read it from here, so nothing can say two different things. x is east (the sea), z is south; the town square is 0, 0.
import { Snow } from '../snowlab/snow.mjs';
import { DEEP, HOLES, hole } from './deeprun.js';
const { min, max, hypot, exp, sin, sqrt, abs } = Math;
const sm = (a, b, x) => ((x = max(0, min(1, (x - a) / (b - a)))), x * x * (3 - 2 * x));
// The card house on its own point in the sea, or the card cabin that stood there before (switch: cardhouse). The land is made once, so the
// switch is read here and the page starts again when it is changed
export const HOUSE = (() => {
  try {
    return JSON.parse(localStorage.getItem('testburg-on') || '{}').cardhouse !== false;
  } catch {
    return true;
  }
})();
// at: where you arrive, and which way you look. ready: what works today, next: what is still to come
export const PLACES = [
  { id: 'town', name: 'Town square', x: 0, z: 1, r: 9, at: [-0.3, 4.6, Math.PI], for: 'Fights, and everybody at home', color: '#e8574a' },
  { id: 'range', name: 'Weapons range', x: -3, z: 20, r: 8, at: [-1.5, 8.6, 0], for: 'Guns, on snowmen 6 to 30 meters out', color: '#f2a51f' },
  { id: 'lab', name: 'Snow lab', x: -27, z: 3, r: 9, at: [-20.7, 7.4, -1.8], for: 'The building zone: dig, pile, build forts, blow them up', color: '#2f7df0' },
  { id: 'hill', name: 'Slide hill', x: -21, z: -62, r: 30, at: [-22, -100.6, 0], for: 'Three long runs, four jumps and a chairlift', color: '#17a368' },
  ...(DEEP ? [{ id: 'deep', name: 'Deep Run', x: HOLES.top.x, z: HOLES.top.z, r: 3.4, at: [HOLES.top.x, HOLES.top.z - 3.4, 0], for: 'Dive in: a race of 1200 meters under a hill of 80', color: '#1d7fa6' }] : []),
  { id: 'lake', name: 'Frozen lake', x: -17, z: -14, r: 6, at: [-10.4, -13, -1.6], for: 'No grip. Slide right across it', color: '#5bb8d8' },
  { id: 'woods', name: "Old Fin's camp", tag: 'Old Fin', x: -28, z: 24, r: 7, at: [-23.6, 19.6, -0.75], for: 'After dusk: a fire, a guitar, tall tales', color: '#8a5a33' },
  { id: 'village', name: 'Village', x: -47.5, z: 3, r: 12, at: [-38.4, 3, -1.57], for: 'Six homes. The rooms come later', color: '#a55fd0' },
  HOUSE
    ? { id: 'cards', name: 'Card house', x: 9, z: -21.5, r: 10.5, at: [-1.9, -23.1, 1.62], for: 'Go in and play cards. Pool and dock out back', color: '#c8453c' }
    : { id: 'cards', name: 'Card cabin', x: 2.6, z: -23.6, r: 6.5, at: [1.2, -14, 2.98], for: 'Cards on the porch, a warm pool over the sea', color: '#c8453c' },
];
export const place = id => PLACES.find(p => p.id === id);
export const HOMES = [
  ['chef', 'Chef', 38, '#d9694f', '#7c3329'],
  ['skids', 'Skids', 84, '#e9a13b', '#7a4a1e'],
  ['baron', 'the Baron', 132, '#8d78c9', '#40356f'],
  ['rosie', 'Rosie', -132, '#e58fa6', '#7b3a50'],
  ['sunny', 'Sunny', -84, '#f3cf4a', '#8a6a1c'],
  ['scarlet', 'Scarlet', -38, '#c94b45', '#5e2430'],
].map(([id, who, a, wall, roof]) => {
  const q = (a * Math.PI) / 180,
    x = -47.5 + Math.cos(q) * 10.2,
    z = 3 + sin(q) * 10.2;
  return { id, who, x, z, yaw: Math.atan2(-47.5 - x, 3 - z), wall, roof };
});
// ---- the snow you can dig: a square of 16 m, set into the ground --------------------------------------------------------------------
export const LAB = { x: -27, z: 3, e: 8 };
export const plot = new Snow();
export const inLab = (x, z, m = 0) => abs(x - LAB.x) < LAB.e - m && abs(z - LAB.z) < LAB.e - m;
// ---- the lake, the lift, the dock ----------------------------------------------------------------------------------------------------
export const LAKE = { x: -17, z: -14, a: 6.6, b: 3.6 };
export const LIFT = { x: -45, z0: -18, z1: -99.5 };
// what you can walk on out over the water: the dock, and the deck with the pool. x0, x1, z0, z1, height
export const DOCK = HOUSE ? { x0: 17.2, x1: 28.5, z0: -21.25, z1: -19.35, y: 0.16 } : { x0: 6.2, x1: 15.4, z0: -20.9, z1: -19, y: 0.16 },
  DECK = { x0: 5.5, x1: 11.6, z0: -28.4, z1: -22.6, y: 0.16 },
  STEPS = { x0: 7.6, x1: 9.2, z0: -22.9, z1: -20.6, y: 0.16 },
  // round the boat: across, and an arm on either side
  SLIP = [[27.6, 28.9, -22.6, -18], [28.1, 31.8, -22.6, -21.5], [28.1, 31.8, -19.1, -18]].map(([x0, x1, z0, z1]) => ({ x0, x1, z0, z1, y: 0.16 }));
export const PIERS = HOUSE ? [DOCK, ...SLIP] : [DOCK, DECK, STEPS];
// how far the point stands out into the sea
export const point = z => (HOUSE ? 11 * exp(-(((z + 21.5) / 7) ** 4)) : 0);
export const pier = (x, z, m = 0) => PIERS.find(p => x > p.x0 + m && x < p.x1 - m && z > p.z0 + m && z < p.z1 - m);
export const onLake = (x, z) => ((x - LAKE.x) / LAKE.a) ** 2 + ((z - LAKE.z) / LAKE.b) ** 2 < 0.94;
// ---- the hill: 27 m high and 80 m long, three ways down ------------------------------------------------------------------------------
export const RUNS = [
  { name: 'Easy', x: -36, color: '#1f9d5b', wide: 4.6 },
  { name: 'Switchback', x: -22, color: '#2f7df0', wide: 6 },
  { name: 'Steep', x: -8.5, color: '#23262e', wide: 4.2 },
];
export const TOP = 27,
  FOOT = -19.5,
  HEAD = -99.5,
  NORTH = -105; // as far as you can walk
export const swing = z => 3.7 * sin((z + 19) * 0.19); // where the middle of the switchback is, from side to side
// run, where its lip is, how high, how wide
export const JUMPS = [
  [0, -47, 0.9, 2.6],
  [2, -72, 1.5, 2.4],
  [2, -52, 1.8, 2.6],
  [2, -33, 1.7, 3],
];
function hill(x, z) {
  if (z > FOOT || x < -60 || x > 7) return 0;
  const u = (FOOT - z) / (FOOT - HEAD),
    side = sm(-57, -49, x) * (1 - sm(-3.4, HOUSE ? 1.8 + 3.7 * sm(-31, -41, z) : 5.5, x)),
    on = sm(0.04, 0.14, u) * (1 - sm(0.9, 0.975, u)),
    easy = 0.35 * u + 0.65 * sm(0, 1, u),
    steep = 0.12 * sm(0.03, 0.2, u) + 0.88 * (0.45 * sm(0.18, 0.6, u) + 0.55 * sm(0.5, 0.96, u)),
    k = sm(-16, -12, x);
  let y = TOP * (min(1, easy) * (1 - k) + min(1, steep) * k) * (u > 1 ? 1 : 1);
  // the easy one rolls
  y += 0.42 * sin(z * 0.42) * on * (1 - sm(4, 6, abs(x + 36)));
  // the switchback winds down through a trough with banked sides
  const w = (x + 22 - swing(z)) / 2.1;
  y -= 1.5 * exp(-w * w) * on;
  // banks between the runs, so you stay on the one you chose
  for (const [b, c] of [[-29.9, 1.25], [-14, 0.9], [-42, 1]]) y += 1.05 * exp(-(((x - b) / c) ** 2)) * on;
  for (const [r, lip, h, wide] of JUMPS)
    if (z > lip - 6 && z < lip + 1.2) y += h * sm(lip - 5.5, lip, z) * (1 - sm(lip + 0.1, lip + 1.1, z)) * (1 - sm(wide, wide + 1, abs(x - RUNS[r].x)));
  return y * side;
}
export const WEST = -60;
// level ground at the range for the building that breaks: half its width, half its depth, how high
export const YARD = { x: 0.5, z: 25.2, w: 3.8, d: 3.2, y: 2.2 };
export function yard(x, z, y) {
  const d = hypot(max(0, abs(x - YARD.x) - YARD.w), max(0, abs(z - YARD.z) - YARD.d));
  return d < 2.6 ? YARD.y + (y - YARD.y) * sm(0, 2.6, d) : y;
}
// how far outside the land you can walk on. Below 0 is inside
export function outside(x, z) {
  const south = x > -12 ? max(5, sqrt(max(0, 169 - x * x))) : 5 + 28 * sm(-12.5, -18, x);
  return max(WEST - x, NORTH - z, z - south);
}
// up the range you can walk as far as behind the cabin
export const RISE = { x0: -7.4, z0: 5, z1: 31.5 };
export const south = x => (x > RISE.x0 - 0.01 && x < 9 ? RISE.z1 : x > -12 ? max(5, sqrt(max(0, 169 - x * x))) : 5 + 28 * sm(-12.5, -18, x));
const FLAT = [...PLACES.filter(p => ['woods', 'village', 'cards'].includes(p.id)).map(p => [p.x, p.z, p.id === 'cards' ? (HOUSE ? 10 : 5.6) : p.id === 'village' ? 13 : p.r - 1, 4]), [LAKE.x, LAKE.z, 7, 4], [LIFT.x, LIFT.z0 + 1.5, 2, 3]];
const PATHS = [[-13, 1, -19, 3], [-35, 3, -39, 3], [-24, 12, -26, 18], [-12, -4, -13, -12], [-20, -4, -18, -10], [-10, -12.6, -2, -14.6], ...(HOUSE ? [[-2, -14.6, -1.2, -23.5], [-1.2, -23.5, 4, -23.5]] : [[-2, -14.6, 2.6, -18.6]]), [-38, 3, -44, -14]];
const near = (x, z, [a, b, c, d]) => {
  const u = max(0, min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)));
  return hypot(x - a - (c - a) * u, z - b - (d - b) * u);
};
export const onPath = (x, z) => min(...PATHS.map(p => near(x, z, p)));
// y is how the ground lay before there was more than a town. In the town and down the range it still lies exactly like that
export function ground(x, z, y, sea) {
  const r = hypot(x, z),
    card = HOUSE ? 1 - sm(9.5, 12.5, hypot((x - 10) * 0.9, z + 21.5)) : 1 - sm(6.5, 9, hypot((x - 5) * 0.8, z + 24)), // by the card cabin it stays level right up to the water
    w = sm(13.2, 17, r) * (1 - sm(4, 8, z) * sm(-19, -16.5, x)) * (1 - sm(-4.5 + 3.1 * card, -1.5 + 1.1 * card, sea));
  if (w <= 0) return y;
  let Y = 0.12 + y * 0.42;
  for (const p of PATHS) {
    const d = near(x, z, p);
    if (d < 4.5) Y = 0.1 + (Y - 0.1) * sm(1.2, 4.5, d);
  }
  for (const [a, b, c, e] of FLAT) {
    const d = hypot(x - a, z - b);
    if (d < c + e) Y = 0.06 + (Y - 0.06) * sm(c, c + e, d);
  }
  Y += hill(x, z);
  // hills all round, so the land never just stops
  const out = outside(x, z);
  if (out > 0) Y += sm(0, 11, out) * (5.5 + 1.8 * sin(x * 0.21 + 1) + 1.6 * sin(z * 0.17));
  Y = y + (Y - y) * w;
  const d = hypot(max(0, abs(x - LAB.x) - LAB.e), max(0, abs(z - LAB.z) - LAB.e));
  if (d < 4) {
    const s = plot.sample(x - LAB.x, z - LAB.z);
    Y = d ? s + (Y - s) * sm(0, 4, d) : s;
  }
  return Y;
}
// on one of the runs, on the top or under the lift
export const onRun = (x, z) => z < HEAD + 3.5 ? x > -50 && x < -2 && z > NORTH : RUNS.some((r, i) => abs(x - r.x) < r.wide + 0.9) || abs(x - LIFT.x) < 2.6 || (z > -24 && x > -42 && x < -3);
// may something stand here that is only scenery, such as a tree?
export function free(x, z) {
  if (PLACES.some(p => p.id !== 'town' && p.id !== 'range' && p.id !== 'hill' && hypot(x - p.x, z - p.z) < p.r + (p.id === 'lab' ? 4 : 1.5))) return false;
  if ((z < -16 && onRun(x, z)) || hole(x, z, 9)) return false;
  return onPath(x, z) > 2.6 && !(z < -7 && z > -18 && x > -9) && !(z < -17 && z > -42 && x > -9 && x < (HOUSE ? 21 : 9));
}
