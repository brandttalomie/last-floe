// The six homes and the card cabin. You should be able to tell whose it is from across the village with the sign covered up, so each has its
// own shape, its own roof and its own things standing about, and nothing that could stand at the neighbors'. Built with build.js.
import * as T from 'three';
import { here, Plot, P, shade, sign, stem, wall } from './build.js';
import { HOUSE, HOMES, place, DOCK, DECK, STEPS, RUNS, swing } from './island.js';
import { mats } from './town.js';
import { scene, hAt } from './world.js';
import { WOOD, PAINT, STONE } from './craft.js';
import { Roof } from './roof.js';
import { V } from './util.js';
const { sin, cos, PI, abs, max, min, hypot } = Math;
const on = (n, f) => Array.from({ length: n }, (_, i) => f(i, n > 1 ? i / (n - 1) : 0));
export const houses = {}; // id -> Plot
export const turning = []; // what goes round in the wind: { o, v }
const spin = (p, g, mat, x, y, z, v) => {
  // a wheel on the front of something: it turns about the way it faces
  const o = new T.Mesh(g, mats[mat]);
  const [X, Z] = p.at(x, z);
  o.position.set(X, p.y + y, Z);
  o.rotation.set(0, p.yaw, 0, 'YXZ');
  o.castShadow = o.receiveShadow = true;
  scene.add(o);
  turning.push({ o, v });
};
const merge = L => {
  const p = Object.assign(new Plot(0, 0, 0, 0), { small: true });
  p.add('plain', ...L);
  p.done();
  const o = p.meshes[0];
  scene.remove(o);
  here.splice(here.indexOf(o), 1);
  return o.geometry;
};
const MAKE = {
  // ---- Chef: a fish kitchen. A hatch with an awning, a giant fish over it, a rack to dry them on, a grill, and a menu with one thing on it ----
  chef(p) {
    p.house({ w: 4.6, d: 3.4, h: 2.15, style: 'boards', tones: ['#c9573f', '#bf4f39', '#d0614a'], tiles: ['#5b6670', '#525d67'] });
    const f = 1.75;
    p.door(-1.35, f, '#3f7f93', {});
    // the hatch: a counter, an awning in stripes, fish on ice
    p.add('floor', P.box('#3a1f16', 1.7, 0.95, 0.05, 0.95, 1.45, f + 0.02));
    p.add('wood', ...[-1, 1].map(s => P.soft('#f4ead6', 0.13, 1.2, 0.2, 0.95 + s * 0.92, 1.45, f + 0.05)), P.soft('#f4ead6', 2.05, 0.13, 0.2, 0.95, 2.0, f + 0.05), P.soft(WOOD.pale, 2.15, 0.11, 0.62, 0.95, 0.94, f + 0.28), ...[-1, 1].map(s => P.soft(WOOD.dark, 0.1, 0.9, 0.1, 0.95 + s * 0.9, 0.45, f + 0.5)));
    p.add('indoor', on(7, i => P.soft(i % 2 ? '#f7f1e4' : '#d6402f', 0.325, 0.05, 1.0, -0.025 + i * 0.325, 2.02, f + 0.52, 0.42)), on(7, i => P.egg(i % 2 ? '#f7f1e4' : '#d6402f', 0.16, 1, 0.7, 0.16, -0.025 + i * 0.325, 1.8, f + 0.98)));
    p.add('ice', on(7, i => P.soft('#d9f2fb', 0.17, 0.1, 0.17, 0.2 + i * 0.25, 1.03, f + 0.3 + (i % 2) * 0.12, 0, i)));
    p.add('metal', on(4, i => P.fish(['#8fbccf', '#e59a7d', '#9fc6a4', '#8fbccf'][i], 0.44, 0.28 + i * 0.44, 1.13, f + 0.34, 0, 0.5, 0)));
    p.add('metal', on(3, i => [P.rod('#8a939c', 0.012, 0.3, 0.45 + i * 0.5, 1.72, f + 0.1), P.cup('#8a939c', 0.13, 0.16, 0.05, 0.45 + i * 0.5, 1.56, f + 0.1)]));
    p.solid(0.95, f + 0.3, 1.1, 0.34);
    // the fish over it all
    p.add('metal', P.fish('#ffb04a', 2.5, 0.4, p.ridgeY + 0.1, 1.15, 0, 0, 0.1), P.rod('#4b5560', 0.05, 0.9, 0.1, p.ridgeY - 0.75, 1.1), P.rod('#4b5560', 0.05, 0.9, 0.8, p.ridgeY - 0.75, 1.1));
    p.chimney(-1.25, -0.7, 2.5, 4.3, 0.34);
    p.window(0, 1.35, 2.3 + 0.05, 0.9, 0.75, 1).window(0, 1.35, 2.3 + 0.05, 0.9, 0.75, 3);
    // the menu
    p.add('wood', ...[-1, 1].map(s => P.soft(WOOD.dark, 0.08, 1.35, 0.07, -2.45 + s * 0.48, 0.62, f + 1.25, -0.16)), P.soft(WOOD.dark, 1.06, 1.0, 0.05, -2.45, 0.8, f + 1.26, -0.16));
    p.say('MENU\nFish.\nFish.\nFish.', 0.94, -2.45, 0.8, f + 1.3, { back: '#26312f', ink: '#f7f1e4', rows: 7, rx: -0.16 });
    p.solid(-2.45, f + 1.25, 0.52, 0.14);
    // the rack
    const r = 2.95;
    p.add('wood', ...[-1, 1].flatMap(s => [P.rod(WOOD.dark, 0.05, 1.75, r, 0.8, 0.1 + s * 1.05, 0.2 * s), P.rod(WOOD.dark, 0.05, 1.75, r, 0.8, 0.1 + s * 1.05, -0.2 * s)]), P.rod(WOOD.mid, 0.04, 2.5, r, 1.62, 0.1, PI / 2));
    p.add('metal', on(6, i => P.fish(['#8fbccf', '#e59a7d', '#c9b27a'][i % 3], 0.46, r, 1.34, -0.75 + i * 0.34, 0, 0, PI / 2)));
    p.solid(r, 0.1, 0.18, 1.25);
    // the grill, with something on it
    p.add('metal', P.cup('#3b444c', 0.3, 0.42, 0.34, 2.75, 0.62, f + 0.6), ...on(3, i => P.rod('#3b444c', 0.028, 0.6, 2.75 + cos(i * 2.1) * 0.27, 0.25, f + 0.6 + sin(i * 2.1) * 0.27)), P.fish('#d98a4a', 0.5, 2.75, 0.84, f + 0.6, 0.9, 0.4));
    p.add('glass', P.cup('#ffffff', 0.37, 0.37, 0.03, 2.75, 0.79, f + 0.6));
    p.grill = p.at(2.75, f + 0.6);
    p.solid(2.75, f + 0.6, 0.42);
    // barrels and a crate of the catch
    p.add('wood', P.cup(WOOD.warm, 0.27, 0.27, 0.72, -2.75, 0.36, 0.9), P.soft(WOOD.pale, 0.72, 0.4, 0.5, -2.75, 0.22, 0.05));
    p.add('metal', P.ring('#58636d', 0.275, 0.022, -2.75, 0.2, 0.9, PI / 2), P.ring('#58636d', 0.275, 0.022, -2.75, 0.55, 0.9, PI / 2), on(4, i => P.fish('#8fbccf', 0.42, -2.95 + i * 0.13, 0.5, 0.05 + (i % 2) * 0.1, 0, 1.2 + i * 0.3, 0.2)));
    p.solid(-2.75, 0.45, 0.38, 0.75);
    p.lamp(-0.6, 1.62, f + 0.28);
  },
  // ---- Skids: half a garage. A rocket sled, skis crossed on the gable, a ramp, tires, a finish flag -------------------------------------------
  skids(p) {
    p.house({ w: 4.8, d: 3.6, h: 2.2, ridge: 'z', style: 'boards', tones: ['#e9a13b', '#dd9430', '#efad4b'], tiles: ['#39434d', '#323b44'], trim: '#26303a', a: 0.52 });
    const f = 1.85;
    // the garage, open, with tools on the wall at the back
    p.add('floor', P.box('#231a13', 2.2, 1.75, 0.04, -0.95, 1.0, f + 0.01));
    p.add('wood', ...[-1, 1].map(s => P.soft('#f4ead6', 0.15, 1.9, 0.2, -0.95 + s * 1.17, 1.03, f + 0.05)), ...on(3, i => P.soft(i % 2 ? '#f4ead6' : '#c8372c', 2.3, 0.2, 0.07, -0.95, 1.88 + i * 0.09, f + 0.1 + i * 0.16, -1.1)));
    p.add('metal', P.rod('#c8ced4', 0.02, 0.7, -1.7, 1.2, f + 0.06, 0, 0, 0.5), P.ring('#c8ced4', 0.1, 0.025, -1.2, 1.35, f + 0.06), P.rod('#c8ced4', 0.025, 0.5, -0.75, 1.3, f + 0.06, 0, 0, -0.3), P.soft('#c8ced4', 0.22, 0.1, 0.05, -0.69, 1.53, f + 0.06, 0, 0, -0.3));
    p.door(1.45, f, '#c8372c', { frame: '#26303a' });
    // a checkered band along the front
    p.add('wood', on(24, i => P.box((i + ((i / 12) | 0)) % 2 ? '#f7f1e4' : '#1f262d', 0.4, 0.13, 0.05, -2.2 + (i % 12) * 0.4, 2.2 + ((i / 12) | 0) * 0.13, f + 0.06)));
    // skis crossed, number seven
    p.add('wood', ...[-1, 1].map(s => P.soft(s > 0 ? '#3aa6d8' : '#c8372c', 0.14, 1.9, 0.05, 0, 2.95, f + 0.13 + s * 0.04, 0, 0, s * 0.75)));
    p.add('plain', P.cup('#f7f1e4', 0.34, 0.34, 0.06, 0, 2.95, f + 0.23, PI / 2));
    p.say('7', 0.42, 0.1, 2.95, f + 0.265, { back: '#f7f1e4', ink: '#c8372c', rows: 7 });
    // the rocket sled on its stand
    const x = -1.15, z = f + 1.55;
    p.add('wood', ...[-1, 1].map(s => P.soft(WOOD.dark, 1.0, 0.1, 0.12, x, 0.12, z + s * 0.5)));
    p.add('metal', ...[-1, 1].flatMap(s => [P.soft('#dfe5ea', 0.07, 0.07, 1.75, x + s * 0.33, 0.24, z), P.arc('#dfe5ea', 0.2, 0.035, PI / 2, x + s * 0.33, 0.44, z + 0.87, 0, PI / 2, PI), ...[-0.5, 0.4].map(q => P.rod('#9aa5ae', 0.025, 0.24, x + s * 0.33, 0.36, z + q))]), P.cup('#c8372c', 0.27, 0.27, 1.15, x, 0.72, z - 0.1, PI / 2), P.egg('#f4ead6', 0.27, 1, 1, 1.5, x, 0.72, z + 0.47), P.cup('#4b5560', 0.27, 0.17, 0.26, x, 0.72, z - 0.78, PI / 2), ...[-1, 1].map(s => P.soft('#ffc53a', 0.04, 0.3, 0.45, x + s * 0.3, 0.86, z - 0.5, 0.3, 0, -s * 0.7)), P.ring('#ffc53a', 0.275, 0.03, x, 0.72, z + 0.2));
    p.add('glass', P.egg('#ffffff', 0.17, 1, 0.8, 1.3, x, 0.95, z + 0.05));
    p.solid(x, z, 0.5, 1);
    // the ramp, with arrows
    p.add('wood', on(7, i => P.soft(i % 2 ? WOOD.pale : WOOD.light, 1.3, 0.08, 0.31, 3.0, 0.08 + i * 0.115, 1.7 - i * 0.285, 0.38)), ...[-1, 1].map(s => P.soft(WOOD.dark, 0.1, 0.8, 0.1, 3.0 + s * 0.55, 0.38, -0.05)));
    p.add('plain', ...[0.9, 1.35].map((q, i) => P.cone('#c8372c', 0.28, 0.04, 3, 3.0, 0.45 - i * 0.18, q, 0.38, PI)));
    p.solid(3.0, 0.75, 0.66, 1.05);
    // tires, cones, a can, the flag
    p.add('plain', on(3, i => P.ring('#20262c', 0.3, 0.13, -2.85, 0.14 + i * 0.25, 1.1, PI / 2)), ...[[0.15, f + 2.1], [2.1, f + 1.9]].flatMap(([a, b]) => [P.cone('#ff7a1c', 0.17, 0.5, 12, a, 0.3, b), P.soft('#ff7a1c', 0.42, 0.05, 0.42, a, 0.05, b), P.ring('#ffffff', 0.1, 0.03, a, 0.32, b, PI / 2)]));
    p.solid(-2.85, 1.1, 0.42).solid(0.15, f + 2.1, 0.2).solid(2.1, f + 1.9, 0.2);
    p.add('wood', P.rod(WOOD.dark, 0.05, 3.1, -2.75, 1.45, f + 0.5));
    p.add('plain', on(20, i => P.box((i + ((i / 5) | 0)) % 2 ? '#f7f1e4' : '#1f262d', 0.2, 0.17, 0.03, -2.62 + (i % 5) * 0.2, 2.3 + ((i / 5) | 0) * 0.17, f + 0.5 + sin((i % 5) * 1.3) * 0.05)));
    p.solid(-2.75, f + 0.5, 0.12);
    p.chimney(1.3, -1, 2.3, 3.7, 0.24);
    p.window(0, 1.35, 2.45, 0.8, 0.7, 1, '#26303a').window(0, 1.35, 2.45, 0.8, 0.7, 3, '#26303a');
  },
  // ---- the Baron: a little palace cut out of ice, with a carpet, two towers and his own statue ------------------------------------------------
  baron(p) {
    const ice = ['#bfe3f2', '#aed8ec', '#cfecf7'], gold = '#e9b949', plum = '#6b4a9c';
    const block = (r, n, y, k) => on(n, i => P.soft(ice[(i * 2 + k) % 3], ((2 * PI * r) / n) * 0.985, 0.34, 0.24, cos(((i + k * 0.5) / n) * 2 * PI) * r, y, sin(((i + k * 0.5) / n) * 2 * PI) * r, 0, PI / 2 - ((i + k * 0.5) / n) * 2 * PI));
    // the hall: a round of ice blocks under a dome that stands in rings
    p.add('plain', on(7, j => block(1.95, 20, 0.2 + j * 0.34, j)), on(5, j => block(1.86 * cos((j + 0.5) * 0.29), max(6, 18 - j * 3), 2.52 + 1.75 * sin((j + 0.5) * 0.29), j)));
    p.add('ice', P.dome('#d5f0fa', 1.78, 1.72, 0, 2.5, 0), P.ball('#e6f8ff', 0.2, 0, 4.42, 0));
    p.add('metal', P.ring(gold, 1.99, 0.055, 0, 2.5, 0, PI / 2), P.cone(gold, 0.09, 0.6, 8, 0, 4.85, 0), on(5, i => P.cone(gold, 0.07, 0.2, 5, cos(i * 1.257) * 0.2, 4.55, sin(i * 1.257) * 0.2)));
    p.solid(0, 0, 2.1);
    // two towers with pointed roofs
    for (const s of [-1, 1]) {
      const x = s * 2.15, z = 0.75;
      const tower = (r, n, y, k) => on(n, i => P.soft(ice[(i + k) % 3], ((2 * PI * r) / n) * 0.99, 0.34, 0.16, x + cos(((i + k * 0.5) / n) * 2 * PI) * r, y, z + sin(((i + k * 0.5) / n) * 2 * PI) * r, 0, PI / 2 - ((i + k * 0.5) / n) * 2 * PI));
      p.add('plain', on(10, j => tower(0.55, 9, 0.2 + j * 0.34, j)), P.cone(plum, 0.86, 1.5, 14, x, 4.35, z), P.cone('#5a3d86', 0.875, 0.16, 14, x, 3.68, z), P.box(plum, 0.5, 0.28, 0.03, x + 0.28, 5.5, z));
      p.add('pack', P.cone('#f4f9fd', 0.5, 0.86, 14, x, 4.72, z));
      p.add('metal', P.rod(gold, 0.022, 0.85, x, 5.3, z), P.ball(gold, 0.06, x, 5.75, z), P.ring(gold, 0.6, 0.04, x, 3.6, z, PI / 2));
      p.add('glass', P.soft('#ffffff', 0.24, 0.6, 0.05, x, 2.3, z + 0.64));
      p.add('plain', P.arc(ice[2], 0.16, 0.05, PI, x, 2.6, z + 0.66), ...[-1, 1].map(q => P.soft(ice[2], 0.07, 0.62, 0.07, x + q * 0.16, 2.3, z + 0.66)));
      p.solid(x, z, 0.72);
    }
    // the way in: columns, a gable with his crown, steps and a carpet
    p.add('plain', ...[-1, 1].map(s => P.cup('#d9f1fa', 0.19, 0.15, 1.95, s * 0.95, 1.12, 2.55)), ...[-1, 1].flatMap(s => [P.soft('#eefaff', 0.46, 0.14, 0.46, s * 0.95, 0.16, 2.55), P.soft('#eefaff', 0.42, 0.12, 0.42, s * 0.95, 2.13, 2.55)]), P.soft('#eefaff', 2.5, 0.2, 1.0, 0, 2.28, 2.35), on(9, i => P.box(ice[i % 3], 0.235, 0.62 * (1 - abs(i - 4) / 4.6), 0.1, -0.96 + i * 0.24, 2.38 + 0.31 * (1 - abs(i - 4) / 4.6), 2.72)));
    p.add('roof', ...[-1, 1].map(s => P.soft(plum, 1.5, 0.09, 1.3, s * 0.64, 2.74, 2.3, 0, 0, -s * 0.5)));
    p.roof = new Roof({ x: p.at(0, 2.3)[0], z: p.at(0, 2.3)[1], len: 1.34, half: 0.73, a: 0.5, top: p.y + 2.78, yaw: p.yaw + PI / 2 });
    p.add('metal', P.ring(gold, 0.16, 0.035, 0, 2.56, 2.8), on(5, i => P.cone(gold, 0.05, 0.17, 5, -0.14 + i * 0.07, 2.74, 2.8)), on(2, i => P.ball('#d8324a', 0.035, -0.07 + i * 0.14, 2.56, 2.84)));
    for (const s of [-1, 1]) p.solid(s * 0.95, 2.55, 0.24);
    p.door(0, 1.98, '#7a58ad', { frame: gold, w: 0.96, h: 1.55, step: '#d9f1fa', round: true });
    p.add('plain', ...on(2, i => P.soft('#eefaff', 2.1 + i * 0.4, 0.13 - i * 0.03, 0.5, 0, 0.1 - i * 0.03, 2.9 + i * 0.45)));
    const c = on(6, i => P.soft(i % 2 ? plum : '#7a58ad', 0.84, 0.04, 0.62, 0, 0.17 + max(p.dip(0, 3.1 + i * 0.6), -0.1) - min(0.13, i * 0.05), 3.0 + i * 0.6));
    p.add('indoor', c, ...[-1, 1].flatMap(s => on(6, i => P.soft(gold, 0.06, 0.045, 0.62, s * 0.42, 0.175 + max(p.dip(0, 3.1 + i * 0.6), -0.1) - min(0.13, i * 0.05), 3.0 + i * 0.6))));
    // ropes on posts on both sides of the carpet
    for (const s of [-1, 1]) {
      const x = s * 0.85;
      for (const z of [3.6, 4.9]) p.add('metal', P.rod(gold, 0.035, 0.85, x, 0.4, z), P.ball(gold, 0.075, x, 0.86, z), P.cup(gold, 0.15, 0.11, 0.06, x, 0.05, z)), p.solid(x, z, 0.13);
      p.add('indoor', on(6, i => P.rod('#a3203c', 0.035, 0.24, x, 0.78 - 0.2 * sin(((i + 0.5) / 6) * PI), 3.71 + i * 0.216, PI / 2 + cos(((i + 0.5) / 6) * PI) * 0.42)));
      p.solid(x, 4.25, 0.07, 0.62);
      // hedges clipped into spirals, in pots of ice
      const X = s * 2.35;
      p.add('plain', P.cup('#eefaff', 0.24, 0.32, 0.42, X, 0.22, 2.75), on(9, i => P.ball(i % 2 ? '#2f6b48' : '#38805a', 0.33 - i * 0.032, X + cos(i * 1.5) * 0.05, 0.6 + i * 0.17, 2.75 + sin(i * 1.5) * 0.05, 1, 0.5, 1)));
      p.add('metal', P.ball(gold, 0.08, X, 2.15, 2.75));
      p.solid(X, 2.75, 0.34);
    }
    // himself, in ice
    const q = -3.05;
    p.add('plain', P.soft('#eefaff', 0.8, 0.5, 0.8, q, 0.24, 1.9), P.soft('#dcebf3', 0.66, 0.1, 0.66, q, 0.53, 1.9));
    p.add('ice', P.ball('#d5f0fa', 0.3, q, 0.92, 1.9, 1, 1.25, 0.95), P.ball('#d5f0fa', 0.22, q, 1.38, 1.9), P.cone('#e6f8ff', 0.07, 0.2, 7, q, 1.36, 2.14, PI / 2), P.egg('#d5f0fa', 0.24, 0.3, 1, 0.55, q - 0.33, 1.08, 1.9, 0, 0, 0.9), P.egg('#d5f0fa', 0.24, 0.3, 1, 0.55, q + 0.31, 0.88, 1.9, 0, 0, 0.35), P.cup('#c5e6f4', 0.14, 0.14, 0.28, q, 1.7, 1.9), P.cup('#c5e6f4', 0.24, 0.24, 0.04, q, 1.57, 1.9));
    p.solid(q, 1.9, 0.46);
  },
  // ---- Rosie: a cottage half taken over by plants, with a glass house against it and a bench to read on ---------------------------------------
  rosie(p) {
    p.house({ w: 4.2, d: 3.3, h: 1.95, style: 'boards', tones: ['#efd9c8', '#e8cfbc', '#f3e0d1'], tiles: ['#c4667c', '#b85b72'], gable: ['#e58fa6', '#dd849c'], trim: '#ffffff', a: 0.72 });
    const f = 1.7, leaf = ['#2f6b48', '#3f8355', '#5a9a5e', '#27583c'], bloom = ['#e8556f', '#ffb7c8', '#ffd76a', '#b98ad8'];
    p.door(-0.4, f, '#5a9a6e', { frame: '#ffffff', round: true });
    // roses over the door and up the corner
    p.add('tree', P.arc('#4a3524', 0.78, 0.035, PI, -0.4, 1.55, f + 0.95), ...[-1, 1].map(s => P.rod('#4a3524', 0.035, 1.6, -0.4 + s * 0.78, 0.75, f + 0.95)), on(30, i => { const u = (i / 29) * 5 - 2.5, a = PI / 2 - max(-PI / 2, min(PI / 2, u * 1.05)), x = abs(u) > 1.5 ? -0.4 + Math.sign(u) * 0.78 : -0.4 + cos(a) * 0.78, y = abs(u) > 1.5 ? 1.55 - (abs(u) - 1.5) * 1.4 : 1.55 + sin(a) * 0.78; return [P.ball(leaf[i % 4], 0.13, x + sin(i * 2.4) * 0.05, y, f + 0.95 + cos(i * 1.7) * 0.05, 1, 0.8, 1), i % 2 ? P.ball(bloom[i % 2 ? 0 : 1], 0.065, x + cos(i * 2.1) * 0.1, y + 0.04, f + 1.07) : []]; }));
    p.solid(-1.18, f + 0.95, 0.1).solid(0.38, f + 0.95, 0.1);
    // windows with boxes full of flowers
    const pot = (x, y, z, w) => { p.add('wood', P.soft('#a5683c', w, 0.2, 0.24, x, y, z)); p.add('tree', on(Math.round(w * 9), i => [P.ball(leaf[i % 4], 0.09, x - w / 2 + 0.08 + i * 0.11, y + 0.13, z + (i % 2) * 0.05), P.ball(bloom[(i * 3) % 4], 0.055, x - w / 2 + 0.1 + i * 0.11, y + 0.22 + (i % 3) * 0.02, z + 0.06)])); };
    p.window(1.25, 1.28, f - 0.02, 0.85, 0.75, 0, '#ffffff', { shut: '#7fae8b' });
    pot(1.25, 0.76, f + 0.24, 1.05);
    p.window(0, 1.28, 2.13, 0.8, 0.7, 3, '#ffffff', { shut: '#7fae8b' });
    // a climber on the chimney side
    p.add('tree', on(34, i => P.ball(leaf[i % 4], 0.11 + (i % 3) * 0.03, -2.05 - (i % 2) * 0.1, 0.15 + (i / 34) * 2.1, f - 0.25 - ((i * 0.37) % 1) * (1.1 - (i / 34) * 0.6), 1, 1, 0.7)));
    p.chimney(-1.2, -0.6, 2.5, 4.1, 0.28);
    // the glass house
    const X = 3.0, W = 1.7, D = 2.6;
    p.add('wood', ...[-1, 1].flatMap(s => [P.soft('#ffffff', W, 0.5, 0.1, X, 0.25, s * D / 2), ...on(4, i => P.soft('#ffffff', 0.06, 1.25, 0.06, X - W / 2 + (i * W) / 3, 1.05, s * D / 2)), P.soft('#ffffff', W + 0.08, 0.07, 0.09, X, 1.68, s * D / 2)]), P.soft('#ffffff', 0.1, 0.5, D, X + W / 2, 0.25, 0), on(5, i => [P.soft('#ffffff', 0.06, 1.25, 0.06, X + W / 2, 1.05, -D / 2 + (i * D) / 4), P.soft('#ffffff', 1.02, 0.05, 0.05, X + 0.44, 1.97, -D / 2 + (i * D) / 4, 0, 0, -0.62), P.soft('#ffffff', 1.02, 0.05, 0.05, X - 0.44, 1.97, -D / 2 + (i * D) / 4, 0, 0, 0.62)]), P.soft('#ffffff', 0.08, 0.08, D + 0.1, X, 2.28, 0));
    p.add('clear', ...[-1, 1].map(s => P.box('#ffffff', W, 1.2, 0.02, X, 1.08, s * D / 2)), P.box('#ffffff', 0.02, 1.2, D, X + W / 2, 1.08, 0), ...[-1, 1].map(s => P.box('#ffffff', 1.0, 0.02, D, X + s * 0.43, 1.97, 0, 0, 0, -s * 0.62)));
    p.add('tree', on(15, i => { const x = X - 0.5 + (i % 3) * 0.5, z = -1.05 + ((i / 3) | 0) * 0.52, h = 0.5 + ((i * 0.618) % 1) * 0.7; return [P.cup('#b5603a', 0.09, 0.13, 0.2, x, 0.6, z), P.rod(leaf[3], 0.02, h, x, 0.65 + h / 2, z), on(4, j => P.egg(leaf[(i + j) % 4], 0.15, 1.3, 0.35, 0.6, x + cos(j * 1.6 + i) * 0.12, 0.75 + (h * (j + 1)) / 4, z + sin(j * 1.6 + i) * 0.12, 0, j * 1.6)), P.ball(bloom[i % 4], 0.09, x, 0.72 + h, z)]; }));
    p.add('wood', on(3, i => P.soft(WOOD.pale, 0.4, 0.05, D - 0.2, X - 0.5 + i * 0.5, 0.48, 0)));
    p.solid(X, 0, W / 2 + 0.08, D / 2 + 0.08);
    // the bench, a blanket, a tower of books and the one she is in
    const bx = 1.3, bz = f + 1.35;
    p.add('wood', on(3, i => P.soft(WOOD.pale, 1.5, 0.06, 0.15, bx, 0.45, bz - 0.17 + i * 0.17)), on(2, i => P.soft(WOOD.pale, 1.5, 0.14, 0.06, bx, 0.68 + i * 0.2, bz - 0.3, -0.15)), ...[-1, 1].flatMap(s => [P.soft(WOOD.dark, 0.09, 0.45, 0.45, bx + s * 0.65, 0.22, bz), P.soft(WOOD.dark, 0.08, 0.6, 0.08, bx + s * 0.65, 0.72, bz - 0.3, -0.15)]));
    p.add('indoor', P.soft('#8fb7d9', 0.55, 0.05, 0.56, bx + 0.42, 0.5, bz, 0, 0.05), on(4, i => P.box(i % 2 ? '#ffffff' : '#e8556f', 0.55, 0.052, 0.05, bx + 0.42, 0.502, bz - 0.2 + i * 0.13, 0, 0.05)), on(5, i => P.soft(['#c8453c', '#3a7d8c', '#e9b949', '#6b4a9c', '#3f8355'][i], 0.3, 0.075, 0.22, bx - 0.5 + (i % 2) * 0.03, 0.52 + i * 0.077, bz, 0, i * 0.5)), ...[-1, 1].map(s => P.soft('#fffaf0', 0.17, 0.025, 0.24, bx - 0.02 + s * 0.08, 0.52, bz + 0.02, 0, 0, s * 0.2)));
    p.solid(bx, bz - 0.05, 0.8, 0.3);
    // borrow a book
    p.add('wood', P.soft(WOOD.dark, 0.1, 0.95, 0.1, -2.2, 0.45, f + 1.4), P.soft('#e58fa6', 0.62, 0.52, 0.36, -2.2, 1.2, f + 1.4), ...[-1, 1].map(s => P.soft('#ffffff', 0.44, 0.05, 0.5, -2.2 + s * 0.17, 1.54, f + 1.4, 0, 0, -s * 0.6)), on(7, i => P.box(['#c8453c', '#3a7d8c', '#e9b949', '#6b4a9c', '#3f8355', '#f4ead6', '#2f4b66'][i], 0.06, 0.3 - (i % 3) * 0.03, 0.05, -2.41 + i * 0.07, 1.16, f + 1.58)));
    p.say('Take one', 0.5, -2.2, 0.94, f + 1.6, { back: '#ffffff', ink: '#7b3a50' });
    p.solid(-2.2, f + 1.4, 0.3);
    // tubs by the path, and a watering can
    for (const [x, z, k] of [[-1.75, f + 0.6, 0], [0.62, f + 0.45, 1]]) p.add('tree', P.cup('#b5603a', 0.2, 0.28, 0.38, x, 0.2, z), on(9, i => [P.ball(leaf[i % 4], 0.16, x + cos(i * 2.4) * 0.17, 0.46 + (i % 3) * 0.07, z + sin(i * 2.4) * 0.17), P.ball(bloom[(i + k) % 4], 0.07, x + cos(i * 2.1) * 0.22, 0.58 + (i % 3) * 0.06, z + sin(i * 2.1) * 0.22)])), p.solid(x, z, 0.3);
    p.add('metal', P.cup('#6fb4c4', 0.13, 0.11, 0.24, 2.35, 0.14, f + 0.7), P.rod('#6fb4c4', 0.022, 0.3, 2.53, 0.22, f + 0.7, 0, 0, -0.9), P.arc('#6fb4c4', 0.12, 0.018, PI, 2.3, 0.24, f + 0.7, 0, 0, 0.6));
    p.solid(2.38, f + 0.7, 0.16);
  },
  // ---- Sunny: a beach house in the middle of the snow, and a party that is always about to start ---------------------------------------------------
  sunny(p) {
    p.house({ w: 4.4, d: 3.3, h: 2.05, ridge: 'z', style: 'boards', tones: ['#ffd84d', '#fff3c4'], tiles: ['#ff8a5c', '#ffd84d', '#58c3d6', '#ffffff'], gable: ['#58c3d6', '#7ad0df'], trim: '#ffffff', a: 0.6 });
    const f = 1.7;
    p.door(0, f, '#ff7a5c', { frame: '#ffffff', knob: '#ffffff', w: 0.95 });
    p.window(-1.45, 1.3, f - 0.02, 0.78, 0.78, 0, '#ffffff').window(1.45, 1.3, f - 0.02, 0.78, 0.78, 0, '#ffffff').window(0, 1.3, 2.23, 0.9, 0.75, 1, '#ffffff').window(0, 1.3, 2.23, 0.9, 0.75, 3, '#ffffff');
    // a sun in the gable with a face, rays and all
    p.add('plain', P.cup('#ffc21f', 0.42, 0.42, 0.14, 0, 2.95, f + 0.12, PI / 2), ...[-1, 1].map(s => P.ball('#3a2415', 0.045, s * 0.14, 3.02, f + 0.2)), P.arc('#3a2415', 0.17, 0.025, PI, 0, 2.93, f + 0.2, 0, 0, PI), ...[-1, 1].map(s => P.ball('#ff9c7a', 0.06, s * 0.26, 2.9, f + 0.18, 1, 1, 0.4)));
    spin(p, merge(on(12, i => P.cone(i % 2 ? '#ff9f2e' : '#ffc21f', 0.12, 0.3, 4, sin((i * PI) / 6) * 0.62, cos((i * PI) / 6) * 0.62, 0, 0, 0, -(i * PI) / 6))), 'plain', 0, 2.95, f + 0.12, 0.25);
    // bunting from the corners of the house to two posts
    const B = ['#ff5f6d', '#ffc21f', '#58c3d6', '#7bd389', '#b98ad8'];
    for (const s of [-1, 1]) {
      const X = s * 2.7, Z = f + 2.3;
      p.add('wood', P.rod('#ffffff', 0.05, 2.5, X, 1.2, Z), P.ball('#ff5f6d', 0.1, X, 2.5, Z));
      p.solid(X, Z, 0.12);
      p.add('plain', on(9, i => { const u = (i + 0.5) / 9, x = s * 2.2 + (X - s * 2.2) * u, z = f + 0.1 + (Z - f - 0.1) * u, y = 2.35 - 0.35 * sin(u * PI); return P.cone(B[i % 5], 0.13, 0.26, 3, x, y - 0.12, z, PI, s * 1.35); }), on(9, i => { const u = (i + 0.5) / 9; return P.rod('#ffffff', 0.012, 0.3, s * 2.2 + (X - s * 2.2) * u, 2.36 - 0.35 * sin(u * PI), f + 0.1 + (Z - f - 0.1) * u, PI / 2 + cos(u * PI) * 0.42, s * 0.22); }));
    }
    // parasol and two deck chairs
    const ux = -2.05, uz = f + 1.55;
    p.add('wood', P.rod('#ffffff', 0.04, 2.1, ux, 1.05, uz, 0.08));
    p.add('indoor', on(8, i => put8(i % 2 ? '#ffffff' : '#ff5f6d', i, ux, 2.15, uz + 0.08)), P.ball('#ffc21f', 0.07, ux, 2.46, uz + 0.08));
    p.solid(ux, uz, 0.1);
    for (const [x, c] of [[-2.5, '#58c3d6'], [-1.55, '#ff9f2e']]) {
      p.add('wood', ...[-1, 1].flatMap(s => [P.soft('#ffffff', 0.05, 0.05, 1.15, x + s * 0.3, 0.3, uz + 0.45, -0.3), P.soft('#ffffff', 0.05, 0.8, 0.05, x + s * 0.3, 0.3, uz + 0.25, 0.75)]));
      p.add('indoor', on(6, i => P.soft(i % 2 ? '#ffffff' : c, 0.56, 0.03, 0.19, x, 0.47 - i * 0.055 + (i < 2 ? 0.05 : 0), uz - 0.02 + i * 0.18, 0.3)));
      p.solid(x, uz + 0.4, 0.34, 0.5);
    }
    // the lemonade stand
    const lx = 2.15, lz = f + 1.0;
    p.add('wood', on(6, i => P.soft(i % 2 ? '#ffffff' : '#ffd84d', 0.24, 0.85, 0.07, lx - 0.6 + i * 0.24, 0.45, lz + 0.3)), P.soft('#ffffff', 1.6, 0.08, 0.6, lx, 0.92, lz + 0.08), ...[-1, 1].map(s => P.rod('#ffffff', 0.035, 1.9, lx + s * 0.72, 0.95, lz + 0.3)));
    p.say('Hot lemonade', 1.5, lx, 1.86, lz + 0.34, { back: '#ff7a5c', ink: '#ffffff' });
    p.add('wood', P.soft('#ffffff', 1.56, 0.26, 0.05, lx, 1.86, lz + 0.3));
    p.add('ice', P.cup('#fff2b0', 0.11, 0.14, 0.3, lx - 0.4, 1.1, lz + 0.1), on(3, i => P.cup('#fff2b0', 0.05, 0.06, 0.13, lx + 0.05 + i * 0.2, 1.02, lz + 0.15)));
    p.add('plain', on(6, i => P.ball('#ffdf3a', 0.085, lx - 0.1 + (i % 3) * 0.15, 1.03 + ((i / 3) | 0) * 0.11, lz - 0.1, 1.2, 1, 1)));
    p.solid(lx, lz + 0.1, 0.82, 0.36);
    // pinwheels along the path
    for (const [x, z, v] of [[-0.95, f + 1.0, 2.6], [0.95, f + 1.9, -3.4], [-0.95, f + 2.6, 4.2]]) {
      p.add('wood', P.rod('#ffffff', 0.022, 0.95, x, 0.45, z));
      spin(p, merge(on(4, i => P.cone(B[i], 0.15, 0.24, 3, cos(i * 1.571) * 0.15, sin(i * 1.571) * 0.15, 0.06, 0, 0, i * 1.571 - 2.2).scale(1, 1, 0.5))), 'plain', x, 0.95, z + 0.04, v);
      p.solid(x, z, 0.1);
    }
    // balloons on the corner
    p.add('plain', on(5, i => [P.egg(B[i], 0.22, 1, 1.2, 1, 2.6 + cos(i * 1.3) * 0.26, 2.9 + (i % 3) * 0.24, 1.2 + sin(i * 1.3) * 0.26), P.rod('#ffffff', 0.007, 1.9, 2.6 + cos(i * 1.3) * 0.13, 1.85 + (i % 3) * 0.1, 1.2 + sin(i * 1.3) * 0.13, sin(i * 1.3) * 0.13, 0, -cos(i * 1.3) * 0.13)]), P.ball('#ff5f6d', 0.14, 2.6, 0.9, 1.2));
    p.solid(2.6, 1.2, 0.16);
    p.add('pack', P.ball('#f4f9fd', 0.34, 2.75, 0.27, -0.5), P.ball('#f4f9fd', 0.24, 2.75, 0.72, -0.5), P.ball('#f4f9fd', 0.17, 2.75, 1.05, -0.5));
    p.add('plain', ...[-1, 1].map(s => P.soft('#1f262d', 0.05, 0.08, 0.12, 2.92, 1.08, -0.5 + s * 0.075)), P.cone('#ff8a2f', 0.04, 0.2, 7, 2.98, 1.01, -0.5, 0, 0, -PI / 2), P.ring('#ff5f6d', 0.17, 0.05, 2.75, 0.9, -0.5, PI / 2));
    p.solid(2.75, -0.5, 0.36);
  },
  // ---- Scarlet: a log cabin with a lookout on it, a wall map, a canoe and everything packed ------------------------------------------------------
  scarlet(p) {
    p.house({ w: 4.2, d: 3.3, h: 2.05, tones: ['#9c3a35', '#8c322f', '#a8433c'], tiles: ['#4c5a44', '#435039'], gable: [WOOD.warm, WOOD.mid, WOOD.light], trim: WOOD.pale });
    const f = 1.82;
    p.door(-1.15, f, '#4c5a44', { frame: WOOD.pale });
    // the map, and where she has been
    p.add('wood', P.soft(WOOD.dark, 2.02, 1.16, 0.07, 0.85, 1.32, f + 0.02));
    p.say('the island', 1.9, 0.85, 1.32, f + 0.065, { rows: 4, draw: chart });
    p.add('metal', on(5, i => P.ball(['#e8172c', '#ffc53a'][i % 2], 0.03, 0.2 + i * 0.3, 1.1 + ((i * 0.618) % 1) * 0.45, f + 0.08)));
    p.lamp(1.95, 1.75, f + 0.16);
    p.window(0, 1.3, 2.26, 0.75, 0.65, 3, WOOD.pale);
    p.chimney(-1.3, -0.5, 2.5, 4.0, 0.27);
    // snowshoes and an axe beside the door
    for (const s of [-1, 1]) p.add('wood', P.ring(WOOD.pale, 0.17, 0.022, -2.02 + s * 0.1, 1.45, f + 0.04 + (s > 0) * 0.04, 0, 0, s * 0.3), P.rod(WOOD.pale, 0.02, 0.34, -2.02 + s * 0.18, 1.14, f + 0.06, 0, 0, s * 0.3));
    // the lookout: four legs, a floor, a rail, a roof, a brass telescope
    const X = 3.0, Z = -0.35, Y = 3.35;
    p.add('wood', ...[-1, 1].flatMap(a => [-1, 1].map(b => P.soft(WOOD.dark, 0.14, Y + 1.75, 0.14, X + a * 0.72, (Y + 1.75) / 2 - 0.05, Z + b * 0.72))), ...[-1, 1].flatMap(a => [P.soft(WOOD.mid, 0.07, 2.1, 0.09, X + a * 0.72, 1.5, Z, a * 0.72), P.soft(WOOD.mid, 2.1, 0.09, 0.07, X, 1.5, Z + a * 0.72, 0, 0, a * 0.72 + PI / 2)]), on(7, i => P.soft(i % 2 ? WOOD.pale : WOOD.light, 1.8, 0.08, 0.25, X, Y, Z - 0.77 + i * 0.257)), ...[0.42, 0.78].flatMap(h => [...[-1, 1].map(b => P.soft(WOOD.light, 1.5, 0.07, 0.06, X, Y + h, Z + b * 0.72)), ...[-1, 1].map(a => P.soft(WOOD.light, 0.06, 0.07, 1.5, X + a * 0.72, Y + h, Z))]), on(9, i => P.soft(WOOD.pale, 0.55, 0.06, 0.07, X, 0.35 + i * 0.35, Z + 0.84)), ...[-1, 1].map(s => P.soft(WOOD.pale, 0.07, Y + 0.3, 0.07, X + s * 0.27, (Y + 0.3) / 2, Z + 0.84)));
    p.add('roof', P.cone('#4c5a44', 1.5, 0.95, 4, X, Y + 2.1, Z, 0, PI / 4));
    p.add('pack', P.cone('#f4f9fd', 1.12, 0.72, 4, X, Y + 2.27, Z, 0, PI / 4));
    p.add('metal', P.cup('#d9a441', 0.1, 0.075, 0.55, X - 0.1, Y + 0.98, Z + 0.55, PI / 2 - 0.25), P.cup('#b98630', 0.06, 0.06, 0.4, X - 0.1, Y + 0.89, Z + 0.15, PI / 2 - 0.25), ...on(3, i => P.rod('#4a3524', 0.022, 0.9, X - 0.1 + cos(i * 2.09) * 0.17, Y + 0.47, Z + 0.4 + sin(i * 2.09) * 0.17, -sin(i * 2.09) * 0.36, 0, cos(i * 2.09) * 0.36)));
    p.add('plain', P.box('#e8172c', 0.62, 0.36, 0.03, X + 0.34, Y + 2.95, Z));
    p.add('metal', P.rod('#4b5560', 0.025, 0.95, X, Y + 2.85, Z));
    p.solid(X, Z, 0.86, 0.95);
    // which way to everything
    const sx = -2.35, sz = f + 1.5;
    p.add('wood', P.rod(WOOD.dark, 0.065, 2.5, sx, 1.15, sz));
    const arrow = (t, y, to, c) => {
      // really points there: from the post to the place, seen from the plot
      const [wx, wz] = p.at(sx, sz), q = place(to), a = Math.atan2(q.x - wx, q.z - wz) - p.yaw - PI / 2;
      p.add('wood', P.soft(c, 1.05, 0.22, 0.05, sx, y, sz, 0, a).translate(cos(a) * 0.42, 0, -sin(a) * 0.42), P.cone(c, 0.155, 0.17, 4, sx + cos(a) * 1.02, y, sz - sin(a) * 1.02, 0, a, -PI / 2));
      for (const s of [1, -1]) p.say(t, 0.92, sx + cos(a) * 0.42 + sin(a) * 0.032 * s, y, sz - sin(a) * 0.42 + cos(a) * 0.032 * s, { ry: a + (s > 0 ? 0 : PI), back: c, ink: '#fffaf0', rows: 1 });
    };
    arrow('Slide hill', 2.2, 'hill', '#17734a');
    arrow('Town square', 1.93, 'town', '#b53a30');
    arrow("Fin's camp", 1.66, 'woods', '#6d4124');
    arrow('Snow lab', 1.39, 'lab', '#2b62b0');
    p.solid(sx, sz, 0.14);
    // a globe, the rucksack, rope, and a chest she says is nothing special
    const gx = 1.35, gz = f + 1.25;
    p.add('wood', P.soft(WOOD.mid, 1.0, 0.5, 0.6, gx, 0.26, gz), P.soft(WOOD.dark, 1.04, 0.09, 0.64, gx, 0.54, gz), ...[-1, 1].map(s => P.rod(WOOD.dark, 0.3, 0.06, gx + s * 0.44, 0.56, gz, 0, 0, PI / 2)));
    p.add('metal', P.soft('#d9a441', 0.16, 0.2, 0.05, gx, 0.44, gz + 0.32), ...[-1, 1].map(s => P.soft('#8a6a2a', 0.06, 0.52, 0.64, gx + s * 0.34, 0.28, gz)));
    p.solid(gx, gz, 0.56, 0.38);
    p.add('plain', P.ball('#3f8fc4', 0.23, gx + 1.15, 0.92, gz - 0.25), on(7, i => P.egg('#6fae6a', 0.1, 1.2, 0.8, 0.4, gx + 1.15 + cos(i * 2.3) * 0.19, 0.92 + sin(i * 1.7) * 0.13, gz - 0.25 + sin(i * 2.3) * 0.19, 0, -i * 2.3 + PI / 2)));
    p.add('metal', P.arc('#d9a441', 0.27, 0.02, PI * 1.25, gx + 1.15, 0.92, gz - 0.25, 0, 0, -2.3), P.cup('#d9a441', 0.17, 0.05, 0.06, gx + 1.15, 0.05, gz - 0.25), P.rod('#d9a441', 0.03, 0.62, gx + 1.15, 0.35, gz - 0.25));
    p.solid(gx + 1.15, gz - 0.25, 0.26);
    p.add('indoor', P.soft('#c65a3a', 0.42, 0.56, 0.3, -0.3, 0.32, f + 0.75, -0.12), P.soft('#a94a30', 0.34, 0.22, 0.1, -0.3, 0.24, f + 0.94, -0.12), P.soft('#a94a30', 0.44, 0.16, 0.32, -0.3, 0.6, f + 0.74, -0.12), P.rod('#4c8f7a', 0.1, 0.56, -0.3, 0.76, f + 0.72, 0, 0, PI / 2));
    p.solid(-0.3, f + 0.78, 0.26);
    // the canoe on its rack, on the other side
    const cx = -2.85, cz = -0.35;
    p.add('wood', ...[-0.9, 0.9].flatMap(q => [P.soft(WOOD.dark, 0.1, 0.75, 0.1, cx - 0.3, 0.35, cz + q), P.soft(WOOD.dark, 0.1, 0.75, 0.1, cx + 0.3, 0.35, cz + q), P.soft(WOOD.dark, 0.85, 0.09, 0.1, cx, 0.72, cz + q)]));
    p.add('roof', P.egg('#2f7f8a', 0.36, 1, 0.75, 4.1, cx, 0.95, cz), P.egg('#d9a441', 0.365, 1.0, 0.1, 4.05, cx, 0.9, cz));
    p.add('pack', P.egg('#f4f9fd', 0.22, 1, 0.45, 5, cx, 1.18, cz));
    p.solid(cx, cz, 0.42, 1.5);
  },
};
// a wedge of a parasol
function put8(c, i, x, y, z) {
  const g = new T.ConeGeometry(1.05, 0.5, 3, 1, true, (i * PI) / 4, PI / 4);
  return paintAt(g, c, x, y, z);
}
const paintAt = (g, c, x, y, z) => {
  const k = new T.Color(c),
    n = g.attributes.position.count,
    a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) k.toArray(a, i * 3);
  g.setAttribute('color', new T.BufferAttribute(a, 3));
  // both sides of it
  const f = g.toNonIndexed(),
    b = f.clone();
  const p = b.attributes.position;
  for (let i = 0; i < p.count; i += 3) {
    const v = [0, 1, 2].map(j => [p.getX(i + j), p.getY(i + j) - 0.012, p.getZ(i + j)]);
    [v[0], v[2], v[1]].forEach((q, j) => p.setXYZ(i + j, ...q));
  }
  b.computeVertexNormals();
  return [f.translate(x, y, z), b.translate(x, y, z)];
};
// Scarlet's map: drawn by hand, from the same list the ground is made from
function chart(q, h) {
  const W = 512;
  // lying on its side: north is to the left, so that the long hill fits
  const px = z => 22 + ((z + 104) / 142) * (W - 44),
    py = x => h - 16 - ((x + 60) / 78) * (h - 32);
  q.fillStyle = '#ecd9ab';
  q.fillRect(0, 0, W, h);
  q.fillStyle = '#9fc6cf';
  q.beginPath();
  q.moveTo(0, 0);
  q.lineTo(W, 0);
  for (let i = W; i >= 0; i -= 16) q.lineTo(i, 26 + sin(i * 0.05) * 5);
  q.fill();
  q.strokeStyle = '#8a5a33';
  q.lineWidth = 3;
  for (const r of RUNS) {
    q.strokeStyle = r.color;
    q.beginPath();
    for (let z = -98; z < -20; z += 2) q.lineTo(px(z), py(r.x + (r.name === 'Switchback' ? swing(z) : 0)));
    q.stroke();
  }
  q.fillStyle = '#5f7f57';
  for (let i = 0; i < 60; i++) {
    const a = px(-100 + ((i * 61.8) % 136)), b = py(-58 + ((i * 7.3) % 8));
    q.beginPath();
    q.moveTo(a, b - 9);
    q.lineTo(a + 6, b + 5);
    q.lineTo(a - 6, b + 5);
    q.fill();
  }
  q.setLineDash([7, 6]);
  q.strokeStyle = '#a03028';
  q.beginPath();
  for (const id of ['village', 'lab', 'town', 'cards', 'lake', 'hill']) q.lineTo(px(place(id).z), py(place(id).x));
  q.stroke();
  q.setLineDash([]);
  q.fillStyle = '#3a2415';
  q.textAlign = 'center';
  q.font = '19px Bagel, sans-serif';
  for (const [id, n] of [['village', 'home'], ['lab', 'dig here'], ['town', 'town'], ['cards', 'cards!'], ['woods', 'old Fin'], ['hill', 'weeeee']]) q.fillText(n, px(place(id).z), py(place(id).x) + (id === 'hill' ? 40 : -9));
  q.strokeStyle = '#e8172c';
  q.lineWidth = 6;
  const [a, b] = [px(-60), py(-52)];
  q.beginPath();
  q.moveTo(a - 9, b - 9);
  q.lineTo(a + 9, b + 9);
  q.moveTo(a + 9, b - 9);
  q.lineTo(a - 9, b + 9);
  q.stroke();
}
// what you hear through the door
export const SAYS = {
  chef: ['"Fish."', '"Fish. Fish."', '"...Fish?"'],
  skids: ['"Not now! It has to cool down before it blows up!"', '"Is the hill free? Is anybody standing at the bottom?"', '"Brakes? What would I want with brakes?"'],
  baron: ['"The Baron receives on Thursdays. This is not a Thursday."', '"Wipe your feet. Then wipe the other feet."', '"One does not knock. One is announced."'],
  rosie: ['"One more chapter!"', '"Mind the begonias, they are shy."', '"Come in when the kettle sings. It is a slow kettle."'],
  sunny: ['"You are early! Or late! Either way, hooray!"', '"Is it still winter? Good, good. Sun lotion is by the door."', '"Everybody dance!" It sounds as if he is alone in there.'],
  scarlet: ['"I am not in. I am behind you. No, further."', '"Left at the ice bear. If he moves, right at the ice bear."', '"I have drawn your door knock on the map."'],
  cards: ['"No peeking! Somebody in here has five aces."', '"We are one short. Can you hold cards with flippers?"', '"Your turn." "No, your turn."'],
};
for (const h of HOMES) {
  const p = (houses[h.id] = new Plot(h.x, h.z, h.yaw, undefined, h.id !== 'scarlet' && h.id !== 'baron'));
  MAKE[h.id](p);
  p.done();
  const n = h.who[0].toUpperCase() + h.who.slice(1),
    [x, z] = p.at(h.id === 'chef' ? -0.4 : h.id === 'baron' ? 1.55 : 0.55, h.id === 'baron' ? 5.2 : 4.3);
  sign(h.id === 'baron' ? 'The Baron' : n, x, z, h.yaw, { h: 0.8, w: 0.95, edge: h.wall });
}
// ---- the card cabin: log walls painted blue, a red roof, a porch where they play, and behind a gate a warm pool on a deck over the water -----------
export const POOL = { x: 9.7, z: -25.9, y: 0 };
if (!HOUSE) {
  const { x, z } = place('cards'),
    p = (houses.cards = new Plot(x, z - 1.2, 0));
  p.house({ w: 5.0, d: 3.3, h: 2.2, tones: ['#4a7fae', '#42739f', '#528aba'], gable: ['#4a7fae', '#42739f'], tiles: ['#b83a2e', '#a63227'], trim: '#f4ead6' });
  const f = 1.82;
  p.door(0, f, '#b83a2e');
  p.window(-1.55, 1.35, f, 0.85, 0.75, 0, '#f4ead6', { shut: '#b83a2e' }).window(1.55, 1.35, f, 0.85, 0.75, 0, '#f4ead6', { shut: '#b83a2e' }).window(0, 1.35, 2.66, 0.9, 0.75, 1).window(0, 1.35, 2.66, 0.9, 0.75, 3);
  p.chimney(1.5, -0.7, 2.6, 4.4, 0.32);
  // the porch: boards, posts, a roof of its own under the big one, rails on both sides of the steps
  const d = 2.1, F = f + d;
  p.add('wood', on(9, i => P.soft(i % 2 ? WOOD.pale : '#a87a4c', 5.3, 0.1, d / 9 - 0.01, 0, 0.11, f + ((i + 0.5) * d) / 9)), P.soft(WOOD.pale, 1.5, 0.08, 0.35, 0, 0.05, F + 0.15));
  p.add('wood', ...[-2.5, -0.85, 0.85, 2.5].map(a => P.soft('#f4ead6', 0.14, 2.15, 0.14, a, 1.15, F - 0.12)), P.soft('#f4ead6', 5.3, 0.16, 0.16, 0, 2.2, F - 0.12), ...[-1, 1].flatMap(s => [P.soft('#f4ead6', 1.6, 0.08, 0.08, s * 1.68, 0.85, F - 0.12), ...on(6, i => P.soft('#f4ead6', 0.05, 0.62, 0.05, s * (1.05 + i * 0.25), 0.5, F - 0.12)), P.soft('#f4ead6', 0.08, 0.08, d - 0.1, s * 2.55, 0.85, f + d / 2), ...on(6, i => P.soft('#f4ead6', 0.05, 0.62, 0.05, s * 2.55, 0.5, f + 0.25 + i * 0.3))]));
  p.add('roof', on(12, i => P.box(i % 2 ? '#b83a2e' : '#a63227', 0.47, 0.08, d + 0.5, -2.6 + i * 0.473, 2.42, f + d / 2 + 0.1, 0.16)));
  p.add('pack', P.soft('#f4f9fd', 5.66, 0.13, d + 0.42, 0, 2.51, f + d / 2 + 0.1, 0.16));
  p.add('ice', on(20, i => P.cone('#cfeffa', 0.02 + (i % 3) * 0.006, 0.12 + ((i * 0.618) % 1) * 0.2, 6, -2.7 + i * 0.284, 2.1, F + 0.33, PI)));
  p.solid(-1.68, F - 0.12, 0.87, 0.1).solid(1.68, F - 0.12, 0.87, 0.1).solid(-2.55, f + d / 2, 0.1, d / 2).solid(2.55, f + d / 2, 0.1, d / 2);
  // the table, a hand dealt, four stumps, a lamp over it
  const tx = -1.55, tz = f + 1.05;
  p.add('wood', P.cup('#8a5a33', 0.56, 0.56, 0.07, tx, 0.78, tz), P.cup(WOOD.dark, 0.11, 0.09, 0.6, tx, 0.46, tz), P.cup(WOOD.dark, 0.3, 0.14, 0.08, tx, 0.19, tz), on(4, i => P.cup(i % 2 ? WOOD.warm : WOOD.mid, 0.17, 0.17, 0.34, tx + cos(i * 1.571 + 0.78) * 0.74, 0.33, tz + sin(i * 1.571 + 0.78) * 0.74)));
  p.add('indoor', P.cup('#1f6b4a', 0.5, 0.5, 0.02, tx, 0.825, tz));
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const a = i * 1.571 + 0.78 + (j - 1) * 0.3; p.add('indoor', P.box(j === 1 && i % 2 ? '#c23b32' : '#fffaf0', 0.085, 0.008, 0.125, tx + cos(a) * 0.37, 0.842 + j * 0.004, tz + sin(a) * 0.37, 0, PI / 2 - a)); }
  p.add('indoor', on(5, i => P.box('#fffaf0', 0.085, 0.006, 0.125, tx, 0.84 + i * 0.008, tz, 0, i * 0.2)), on(3, i => P.cup(['#e9b949', '#c23b32', '#2b62b0'][i], 0.035, 0.035, 0.03 + i * 0.012, tx + 0.13, 0.85 + i * 0.005, tz - 0.1 + i * 0.09)));
  p.solid(tx, tz, 0.84);
  p.lamp(tx, 1.72, tz);
  // the four suits in the gable, cards fanned out over the door
  p.add('plain', ...on(5, i => P.soft('#fffaf0', 0.3, 0.44, 0.025, (i - 2) * 0.17, 2.6 - abs(i - 2) * 0.05, F + 0.36 + i * 0.012, 0, 0, -(i - 2) * 0.22)));
  p.add('wood', P.soft(WOOD.dark, 2.0, 0.36, 0.05, 0, 1.98, F + 0.36), ...[-1, 1].map(s => P.rod(WOOD.dark, 0.015, 0.2, s * 0.8, 2.2, F + 0.36)));
  p.say('The Card Cabin', 1.9, 0, 1.98, F + 0.392, { back: '#f4ead6', ink: '#a63227' });
  for (const [i, c] of [[0, '#c23b32'], [2, '#23262e'], [4, '#c23b32']]) p.add('plain', [P.egg(c, 0.055, 1, 1, 0.3, (i - 2) * 0.17 - 0.035, 2.62 - abs(i - 2) * 0.05, F + 0.385 + i * 0.012), P.egg(c, 0.055, 1, 1, 0.3, (i - 2) * 0.17 + 0.035, 2.62 - abs(i - 2) * 0.05, F + 0.385 + i * 0.012), P.cone(c, 0.085, 0.13, 3, (i - 2) * 0.17, 2.55 - abs(i - 2) * 0.05, F + 0.38 + i * 0.012, 0, 0, PI)]);
  // wood for the stove, stacked against the west wall
  p.add('wood', on(18, i => [P.rod([WOOD.mid, WOOD.warm, WOOD.dark][i % 3], 0.09, 0.5, -2.98, 0.14 + ((i / 6) | 0) * 0.17, -0.9 + (i % 6) * 0.19 + (((i / 6) | 0) % 2) * 0.09, 0, 0, PI / 2), P.cup(WOOD.pale, 0.075, 0.075, 0.02, -3.24, 0.14 + ((i / 6) | 0) * 0.17, -0.9 + (i % 6) * 0.19 + (((i / 6) | 0) % 2) * 0.09, 0, 0, PI / 2)]));
  p.solid(-2.98, -0.4, 0.3, 0.62);
  p.drift(-2.3, -2.0, 0.9).drift(1.5, -2.05, 1.1);
  p.done();
  // ---- over the water ---------------------------------------------------------------------------------------------------------------------------
  const w = new Plot(0, 0, 0, 0),
    Y = DOCK.y,
    legs = (a, b) => (stem(a, b, 0.13, -1, 99), w.add('wood', P.rod(WOOD.dark, 0.1, 3.2, a, Y - 1.15, b), P.cup(WOOD.dark, 0.13, 0.13, 0.05, a, Y + 0.44, b)), w.add('pack', P.dome('#f4f9fd', 0.12, 0.08, a, Y + 0.45, b)));
  const boards = (x0, x1, z0, z1, along) => {
    const n = Math.round((along ? z1 - z0 : x1 - x0) / 0.3);
    for (let i = 0; i < n; i++) along ? w.add('wood', P.soft(['#a87a4c', '#b98a5c', '#9c7043'][(i * 2) % 3], x1 - x0, 0.09, (z1 - z0) / n - 0.015, (x0 + x1) / 2, Y - 0.045, z0 + ((i + 0.5) * (z1 - z0)) / n)) : w.add('wood', P.soft(['#a87a4c', '#b98a5c', '#9c7043'][(i * 2) % 3], (x1 - x0) / n - 0.015, 0.09, z1 - z0, x0 + ((i + 0.5) * (x1 - x0)) / n, Y - 0.045, (z0 + z1) / 2));
  };
  boards(DOCK.x0, DOCK.x1, DOCK.z0, DOCK.z1, false);
  boards(STEPS.x0, STEPS.x1, DECK.z1, DOCK.z0, true);
  for (let a = 7.2; a < DOCK.x1; a += 2) for (const b of [DOCK.z0, DOCK.z1]) if (!(b === DOCK.z0 && a > STEPS.x0 - 0.3 && a < STEPS.x1 + 0.3)) legs(a, b);
  // the deck leaves a hole for the pool
  const R = { x0: POOL.x - 1.55, x1: POOL.x + 1.55, z0: POOL.z - 1.35, z1: POOL.z + 1.35 };
  boards(DECK.x0, R.x0, DECK.z0, DECK.z1, true);
  boards(R.x1, DECK.x1, DECK.z0, DECK.z1, true);
  boards(R.x0, R.x1, DECK.z0, R.z0, true);
  boards(R.x0, R.x1, R.z1, DECK.z1, true);
  for (const a of [6, 8.1, 10, DECK.x1]) for (const b of [DECK.z0, DECK.z1]) b === DECK.z1 && a > 7.4 && a < 9.5 ? 0 : legs(a, b);
  // a rail round the three sides over the sea
  const rail = (a0, b0, a1, b1) => {
    const l = hypot(a1 - a0, b1 - b0), n = Math.round(l / 0.9), t = Math.atan2(a1 - a0, b1 - b0);
    wall((a0 + a1) / 2, (b0 + b1) / 2, 0.07, l / 2, -1, 99, t);
    w.add('wood', ...[0.5, 0.88].map(h => P.soft('#f4ead6', 0.06, 0.07, l, (a0 + a1) / 2, Y + h, (b0 + b1) / 2, 0, t)), on(n + 1, i => P.soft('#f4ead6', 0.09, 0.95, 0.09, a0 + ((a1 - a0) * i) / n, Y + 0.46, b0 + ((b1 - b0) * i) / n)));
  };
  rail(DECK.x0, DECK.z0, DECK.x1, DECK.z0);
  rail(DECK.x1, DECK.z0, DECK.x1, DECK.z1);
  rail(STEPS.x1 + 0.1, DECK.z1, DECK.x1, DECK.z1);
  // the pool: a rim of stone, steps down, warm water
  const S = (R.x1 - R.x0) / 7;
  w.add('rock', ...[R.z0, R.z1].flatMap((b, k) => on(7, i => P.soft(STONE[(i * 3 + k) & 3], S - 0.02, 0.16, 0.26, R.x0 + (i + 0.5) * S, Y + 0.03, b))), ...[R.x0, R.x1].flatMap((a, k) => on(6, i => P.soft(STONE[(i + k) & 3], 0.26, 0.16, 0.43, a, Y + 0.03, R.z0 + 0.225 + i * 0.45))));
  w.add('rock', P.box('#2b7f95', R.x1 - R.x0, 0.7, 0.08, POOL.x, Y - 0.4, R.z0), P.box('#2b7f95', R.x1 - R.x0, 0.7, 0.08, POOL.x, Y - 0.4, R.z1), P.box('#2b7f95', 0.08, 0.7, R.z1 - R.z0, R.x0, Y - 0.4, POOL.z), P.box('#2b7f95', 0.08, 0.7, R.z1 - R.z0, R.x1, Y - 0.4, POOL.z));
  w.add('metal', ...[-1, 1].map(s => P.arc('#d5dce2', 0.24, 0.03, PI, R.x0 + 0.08, Y + 0.5, POOL.z + s * 0.24)), ...[-1, 1].flatMap(s => [P.rod('#d5dce2', 0.03, 0.55, R.x0 - 0.16, Y + 0.25, POOL.z + s * 0.24), P.rod('#d5dce2', 0.03, 0.9, R.x0 + 0.32, Y + 0.08, POOL.z + s * 0.24)]));
  w.add('plain', P.ring('#ff7ab0', 0.3, 0.12, POOL.x + 0.7, Y - 0.03, POOL.z - 0.4, PI / 2), P.ball('#ffd84d', 0.17, POOL.x + 0.2, Y + 0.03, POOL.z + 0.7));
  // two loungers, towels, a tray with something hot
  for (const b of [-27.5, -23.9]) {
    w.add('wood', P.soft(WOOD.pale, 0.62, 0.07, 1.15, 6.7, Y + 0.3, b + 0.1, 0, PI / 2), P.soft(WOOD.pale, 0.6, 0.07, 0.62, 6.0, Y + 0.48, b + 0.1, -0.75, -PI / 2), ...[[6.3, -0.15], [6.3, 0.35], [7.15, -0.15], [7.15, 0.35]].map(([q, r]) => P.soft(WOOD.dark, 0.06, 0.28, 0.06, q, Y + 0.14, b + r)));
    w.add('indoor', P.soft(b < -25 ? '#58c3d6' : '#ff8a5c', 0.5, 0.04, 1.0, 6.72, Y + 0.355, b + 0.1, 0, PI / 2));
    wall(6.55, b + 0.1, 0.75, 0.36, -1, 99);
  }
  w.add('wood', P.cup(WOOD.warm, 0.2, 0.2, 0.4, 6.5, Y + 0.2, -25.75)), w.add('metal', P.cup('#d84a3a', 0.06, 0.07, 0.13, 6.44, Y + 0.47, -25.72), P.cup('#4a8fd8', 0.06, 0.07, 0.13, 6.6, Y + 0.47, -25.82));
  stem(6.5, -25.75, 0.24, -1, 99);
  wall(POOL.x, POOL.z, 1.62, 1.42, -1, 99);
  // at the end of the dock: a lifebelt, a bucket, a line in the water
  w.add('plain', P.ring('#f4f1ea', 0.24, 0.08, 15.2, Y + 0.62, DOCK.z0, 0, 0), ...on(4, i => P.arc('#e8402f', 0.24, 0.085, 0.5, 15.2, Y + 0.62, DOCK.z0, 0, 0, i * 1.571)));
  w.add('metal', P.cup('#8fa0ad', 0.12, 0.16, 0.26, 14.7, Y + 0.13, -19.4), P.fish('#8fbccf', 0.34, 14.7, Y + 0.3, -19.4, 0, 0.6, 1.1));
  w.add('wood', P.rod(WOOD.pale, 0.02, 1.9, 15.6, Y + 0.7, -19.9, 0, 0, -0.95), P.soft(WOOD.warm, 0.42, 0.3, 0.42, 14.1, Y + 0.16, -19.35));
  w.add('plain', P.rod('#ffffff', 0.006, 1.9, 16.38, Y + 0.3, -19.9));
  stem(14.7, -19.4, 0.18, -1, 99), wall(14.1, -19.35, 0.24, 0.24, -1, 99);
  // lamps on a string from the porch to the deck
  const A0 = V(p.x + 2.5, p.y + 2.25, p.z + F - 0.12), B0 = V(DECK.x1, Y + 2.1, DECK.z1);
  w.add('wood', P.soft(WOOD.dark, 0.1, 2.2, 0.1, DECK.x1, Y + 1.1, DECK.z1));
  w.add('wood', on(14, i => { const u = (i + 0.5) / 14, du = 1 / 14, at = t => A0.clone().lerp(B0, t).setY(A0.y + (B0.y - A0.y) * t - 0.55 * sin(t * PI)), a = at(u - du / 2), b = at(u + du / 2), l = a.distanceTo(b), m = a.clone().add(b).multiplyScalar(0.5); return P.rod('#2b3947', 0.014, l, m.x, m.y, m.z, PI / 2 + Math.atan2(a.y - b.y, hypot(b.x - a.x, b.z - a.z)), Math.atan2(b.x - a.x, b.z - a.z)); }));
  w.add('glass', on(13, i => { const t = (i + 1) / 14, q = A0.clone().lerp(B0, t); return P.ball('#ffffff', 0.065, q.x, A0.y + (B0.y - A0.y) * t - 0.55 * sin(t * PI) - 0.08, q.z); }));
  w.done();
  for (const o of w.meshes) o.whole = true;
  const water = new T.Mesh(new T.PlaneGeometry(R.x1 - R.x0, R.z1 - R.z0).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: '#35b7c9', roughness: 0.06, emissive: '#0c5e70', emissiveIntensity: 0.55 }));
  water.position.set(POOL.x, Y - 0.07, POOL.z);
  scene.add(water);
  POOL.y = Y;
}
