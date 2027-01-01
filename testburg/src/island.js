// The whole of Testburg, in one list: where each place is, what it is for, and how the ground lies there. The ground, the map, the signs and
// travelling all read it from here, so nothing can say two different things. x is east (the sea), z is south; the town square is 0, 0.
import { Snow } from '../snowlab/snow.mjs';
const { min, max, hypot, exp, sin, sqrt, abs } = Math;
const sm = (a, b, x) => ((x = max(0, min(1, (x - a) / (b - a)))), x * x * (3 - 2 * x));
// at: where you arrive, and which way you look. ready: what works today, next: what is still to come
export const PLACES = [
  { id: 'town', name: 'Town square', x: 0, z: 1, r: 9, at: [-0.3, 4.6, Math.PI], for: 'Fights, and everybody at home', color: '#e8574a' },
  { id: 'range', name: 'Weapons range', x: -3, z: 20, r: 8, at: [-1.5, 8.6, 0], for: 'Guns, on snowmen 6 to 30 meters out', color: '#f2a51f' },
  { id: 'lab', name: 'Snow lab', x: -27, z: 3, r: 9, at: [-18, 2.6, -1.57], for: 'Dig, pile, build forts, blow them up', color: '#2f7df0' },
  { id: 'hill', name: 'Slide hill', x: -17, z: -34, r: 13, at: [-17, -49.4, 0], for: 'Three runs, a jump and a chairlift', color: '#17a368' },
  { id: 'lake', name: 'Frozen lake', x: -17, z: -14, r: 6, at: [-10.4, -13, -1.6], for: 'No grip. Slide right across it', color: '#5bb8d8' },
  { id: 'woods', name: "Old Fin's camp", x: -28, z: 24, r: 7, at: [-23.6, 19.6, -0.75], for: 'After dusk: a fire, a guitar, tall tales', color: '#8a5a33' },
  { id: 'village', name: 'Village', x: -46, z: 3, r: 9, at: [-38.6, 2.2, -1.5], for: 'Six homes. The rooms come later', color: '#a55fd0' },
  { id: 'cards', name: 'Card cabin', x: 3.2, z: -23, r: 5, at: [5.7, -16.9, -2.75], for: 'Dock and pool. The card table comes later', color: '#c8453c' },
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
    x = -46 + Math.cos(q) * 7.6,
    z = 3 + sin(q) * 7.6;
  return { id, who, x, z, yaw: Math.atan2(-46 - x, 3 - z), wall, roof };
});
// ---- the snow you can dig: a square of 16 m, set into the ground --------------------------------------------------------------------
export const LAB = { x: -27, z: 3, e: 8 };
export const plot = new Snow();
export const inLab = (x, z, m = 0) => abs(x - LAB.x) < LAB.e - m && abs(z - LAB.z) < LAB.e - m;
// ---- the lake, the lift, the dock ----------------------------------------------------------------------------------------------------
export const LAKE = { x: -17, z: -14, a: 6.6, b: 3.6 };
export const LIFT = { x: -31.5, z0: -17.5, z1: -48.5 };
export const DOCK = { z: -20, w: 0.95, x0: 6.6, x1: 13.4, y: 0.12 };
export const onDock = (x, z) => x > DOCK.x0 && x < DOCK.x1 && abs(z - DOCK.z) < DOCK.w;
export const onLake = (x, z) => ((x - LAKE.x) / LAKE.a) ** 2 + ((z - LAKE.z) / LAKE.b) ** 2 < 0.94;
// ---- the hill: 11 m, three ways down --------------------------------------------------------------------------------------------------
export const RUNS = [
  { name: 'Easy', x: -26, color: '#1f9d5b' },
  { name: 'Switchback', x: -17.2, color: '#2f7df0' },
  { name: 'Steep', x: -8.6, color: '#23262e' },
];
const TOP = 11;
function hill(x, z) {
  if (z > -19 || x < -42 || x > 6) return 0;
  const u = (-19.5 - z) / 29,
    side = sm(-41, -34, x) * (1 - sm(-4.5, 3, x)),
    easy = sm(0, 1, u),
    steep = 0.1 * sm(0.05, 0.3, u) + 0.9 * sm(0.34, 0.93, u),
    on = sm(0.04, 0.2, u) * (1 - sm(0.84, 0.97, u));
  let y = TOP * (easy + (steep - easy) * sm(-14.4, -11, x));
  // the switchback winds down through a trough
  const w = (x + 17.2 - 1.9 * sin(z * 0.5)) / 1.25;
  y -= 0.85 * exp(-w * w) * on;
  // banks between the runs, so you stay on the one you chose
  for (const b of [-22, -12.6]) y += 0.75 * exp(-(((x - b) / 0.8) ** 2)) * on;
  // the jump
  if (z > -31.5 && z < -26) y += 1.05 * sm(-31.2, -28, z) * (1 - sm(-27.9, -27, z)) * (1 - sm(1.5, 2.3, abs(x + 8.6)));
  return y * side;
}
// how far outside the land you can walk on. Below 0 is inside
export function outside(x, z) {
  const south = x > -12 ? max(5, sqrt(max(0, 169 - x * x))) : 5 + 28 * sm(-12.5, -18, x);
  return max(-57 - x, -52.5 - z, z - south);
}
export const south = x => (x > -12 ? max(5, sqrt(max(0, 169 - x * x))) : 5 + 28 * sm(-12.5, -18, x));
const FLAT = [...PLACES.filter(p => ['woods', 'village', 'cards'].includes(p.id)).map(p => [p.x, p.z, p.id === 'cards' ? 3.6 : p.r - 1, 5]), [LAKE.x, LAKE.z, 7, 4], [LIFT.x, LIFT.z0 + 1.5, 2, 3]];
const PATHS = [[-13, 1, -19, 3], [-35, 3, -39, 3], [-24, 12, -26, 18], [-12, -4, -13, -12], [-20, -4, -18, -10], [-4, -14, 1, -18], [-10, -13, 1, -19], [-36, -4, -33, -15]];
const near = (x, z, [a, b, c, d]) => {
  const u = max(0, min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)));
  return hypot(x - a - (c - a) * u, z - b - (d - b) * u);
};
export const onPath = (x, z) => min(...PATHS.map(p => near(x, z, p)));
// y is how the ground lay before there was more than a town. In the town and down the range it still lies exactly like that
export function ground(x, z, y, sea) {
  const r = hypot(x, z),
    w = sm(13.2, 17, r) * (1 - sm(4, 8, z) * sm(-19, -16.5, x)) * (1 - sm(-4.5, -1.5, sea));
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
// may something stand here that is only scenery, such as a tree?
export function free(x, z) {
  if (PLACES.some(p => p.id !== 'town' && p.id !== 'range' && p.id !== 'hill' && hypot(x - p.x, z - p.z) < p.r + (p.id === 'lab' ? 4 : 1.5))) return false;
  if (z < -17 && z > -53 && x > -35 && x < -3) return false; // the runs
  return onPath(x, z) > 2.6 && !(z < -7 && z > -18 && x > -9) && !(z < -17 && z > -42 && x > -9 && x < 1);
}
