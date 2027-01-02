// The Deep Run: a race course of 1200 m that lies under a hill of 80. It is a space of its own, far from the island, and two holes in the snow
// lead to it: one on the summit, one at the foot. This file is only where things are; deep.js draws it and lets you ride.
// The course, its obstacles and the way a penguin rides it are Downhill Dash's own (v1/js/course.js), so what is learned here fits the game.
import * as K from './game/course.js';
export { K };
const { min, max, abs, sin, cos, hypot, PI } = Math;
const sm = (a, b, x) => ((x = max(0, min(1, (x - a) / (b - a)))), x * x * (3 - 2 * x));
// The land is made once, with a hole in it or without, so the switch is read here and the page starts again when it is changed
export const DEEP = (() => {
  try {
    return JSON.parse(localStorage.getItem('testburg-on') || '{}').deep !== false;
  } catch {
    return true;
  }
})();
// the two holes on the island. Both lead to the top of the course; who comes out at the foot can jump straight back in
export const HOLES = { top: { x: -28.5, z: -101.3 }, foot: { x: -30, z: -16.6 } },
  MOUTH = 1.45; // half as wide as a hole
export const hole = (x, z, r = MOUTH) => DEEP && Object.values(HOLES).some(h => hypot(x - h.x, z - h.z) < r);
// ---- the course: one more mountain and one more length on the game's lists, made here and not in the game
const LAND = K.LANDS.push({ name: 'Deep Run', steep: 0.21, wide: 7, bend: 50, grip: 0.85, pipe: 0.016, edge: 1.5, mix: ['trees', 'fall', 'ramp', 'fish', 'pad', 'rocks', 'fork', 'ice', 'roll', 'ramp', 'snowmen', 'roll'] }) - 1,
  LEN = K.LENGTHS.push(1200) - 1;
export const C = K.course(3610, LEN, LAND);
K.LANDS.length = LAND;
K.LENGTHS.length = LEN;
export const AT = { x: -1000, y: 300, z: 0 }, // where its start lies
  EAST = -600; // west of this you are in it
export const below = x => x < EAST;
export const START = -6, // where the shaft lets go of you, metres down the course
  END = C.L + 26; // where the way out begins
// how closed in it is there: 1 between walls of ice, 0 out on the open slope
export const walls = s => max(1 - sm(250, 330, s), sm(640, 720, s));
const hall = s => sm(700, 820, s); // the last part is a hall of ice, higher than the rest
const n1 = (s, d) => 0.5 + 0.25 * sin(s * 0.11 + d * 2) + 0.17 * sin(s * 0.043 + d * 5) + 0.12 * sin(s * 0.29 + d);
// how high it is beside the middle line, x to the right
export function rise(s, x) {
  const w = K.wide(C, s),
    a = max(0, abs(x) - w - 1.9),
    d = x > 0 ? 1 : 0,
    n = n1(s, d),
    k = walls(s),
    cliff = (11 + 7 * n + 8 * hall(s)) * sm(0, 4.2 + 2 * n, a) + 2 * sm(7, 24, a),
    open = a * (0.1 + 0.16 * n) + 1.6 * sin(s * 0.07 + x * 0.13) * sm(3, 14, a);
  return K.relief(C, s, max(-w - 3, min(w + 3, x))) + cliff * k + open * (1 - k);
}
export const spot = (s, x, up = 0, o = {}) => {
  K.spot(C, s, 0, 0, o);
  // spot() adds the lie of the snow in the middle; ours is for anywhere
  const y = o.y - K.relief(C, s, 0) + rise(s, x) + up;
  o.x += AT.x - cos(o.h) * x;
  o.z += AT.z + sin(o.h) * x;
  o.y = y + AT.y;
  return o;
};
// the other way round: where on the course is this place? It always runs on towards z, so that is enough to find it
let last = 0;
const O = {};
export function find(x, z) {
  const s0 = -K.DS * C.n0,
    s1 = (C.N - C.n0 - 2) * K.DS;
  let a = s0,
    b = s1;
  const near = (K.spot(C, last, 0, 0, O), hypot(O.x + AT.x - x, O.z + AT.z - z) < 40);
  if (!near) {
    while (b - a > 2) {
      const m = (a + b) / 2;
      K.spot(C, m, 0, 0, O).z + AT.z < z ? (a = m) : (b = m);
    }
    last = a;
  }
  let d = 0;
  for (let i = 0; i < 4; i++) {
    K.spot(C, last, 0, 0, O);
    const dx = x - O.x - AT.x,
      dz = z - O.z - AT.z;
    d = -dx * cos(O.h) + dz * sin(O.h);
    last = max(s0, min(s1, last + (dx * sin(O.h) + dz * cos(O.h)) / max(0.5, 1 + K.bend(C, last) * d)));
  }
  return [last, d];
}
export function height(x, z) {
  const [s, d] = find(x, z);
  return K.spot(C, s, 0, 0, O).y - K.relief(C, s, 0) + rise(s, d) + AT.y;
}
// ---- the shafts ---------------------------------------------------------------------------------------------------------------------
// Each is a line you are led along: straight down and round a bend on to the course, and from its end round a bend and straight up.
// The straight part stands on the island as well, the same shaft with the same ice. Halfway down it you change from one to the other.
export const FALL = 14, // how far it goes straight down
  SEAM = 7.5, // how far down you change over
  PIPE = 1.7; // half as wide as the shaft
const BEND = 9,
  FLAT = 7,
  ARC = (BEND * PI) / 2;
export const LONG = FALL + ARC + FLAT;
// l: metres from the mouth. side: how far off the middle, towards the outside of the bend. f: which way is on
const line = (l, side, E, f, up, o) => {
  // e: along f from the far end of the vertical part, y: above the level part
  let e, y, a; // a: 0 level, 1 straight down or up
  if (l < FALL) (a = 1), (e = 0), (y = BEND + FALL - l);
  else if (l < FALL + ARC) {
    const u = (l - FALL) / BEND;
    a = 1 - u / (PI / 2);
    e = BEND * (1 - cos(u));
    y = BEND * (1 - sin(u));
  } else (a = 0), (e = BEND + l - FALL - ARC), (y = 0);
  const q = (a * PI) / 2;
  e -= side * sin(q);
  y -= side * cos(q);
  const from = up ? BEND + FLAT - e : e - BEND - FLAT; // up: the same line read backwards
  o.x = E.x + f[0] * from;
  o.z = E.z + f[1] * from;
  o.y = E.y + y;
  o.pitch = (up ? q : -q) || 0; // which way you are looking along it
  return o;
};
const A0 = spot(START, 0, PIPE - 0.35),
  A1 = spot(END, 0, PIPE - 0.35);
export const IN = { E: A0, f: [sin(A0.h), cos(A0.h)], h: A0.h, up: false },
  OUT = { E: A1, f: [sin(A1.h), cos(A1.h)], h: A1.h, up: true };
export const along = (way, l, side = 0, o = {}) => line(l, side, way.E, way.f, way.up, o);
export const MOUTHS = { in: along(IN, 0), out: along(OUT, 0) };
