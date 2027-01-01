// The things that can be hit and broken: what they are, where they stand, and what happens to them.
import { HOUSE } from './island.js';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { U } from './look.js';
import { hAt, puff, trails } from './world.js';
import { all, rb, up, ob, add, mats, halos, PINE } from './town.js';
import { box, drum, solids } from './solids.js';
import * as lane from './lane.js';
import * as heavy from './heavy.js';
import { paint } from './game/brawl-kit.js';
import { shards, lumps, chunks, fish, spark, hole, unhole } from './fx.js';
import { snd } from './sound.js';
import { V, r2, pick } from './util.js';
import { ICY, HOT, SMOKE } from './palette.js';
import { STUFF, share, stir } from './materials.js';
import { either, firs, plant, SNOWMAN, WOOD, PAINT } from './craft.js';
const { sin, PI, max, min, hypot, atan2, random, round } = Math;
// what main.js has and this needs: the switches, the words that pop up, the player, the blast, and the clock
// and who else is about, how hard the last shot pushed, and the lamps, for when a window is whole again
let on, say, me, boom, clock, birds, push, relight;
export const wire = o => ({ on, say, me, boom, clock, birds, push, relight } = o);
const A = V(0, 0, 0);
// ---- things to shoot -------------------------------------------------------------------------------------------------------
export const props = [];
const chunkOf = { wood: ['#a8703f', '#875433', '#c08a52'], metal: ['#8f9aa3', '#5d6870'], ice: ['#a5e6fa', '#dff6fd'], snow: ['#f4f9fd', '#dcebf7'], tree: ['#34714f', '#1b4a35', '#eef6fb'], glass: ['#ffe9b8', '#ffffff'], ball: ['#e5392b', '#ffffff', '#ffc51f', '#2f86d6'], barrel: ['#3d8fc0', '#875433'] };
export function prop(kind, name, mat, g, x, z, o = {}) {
  const m = add(g, o.m || mats[mat] || mats.wood, x, (o.y ?? hAt(x, z)) + 0, z, o.a || 0, o.line !== false),
    p = { kind, name, mat, m, hp: o.hp || 3, max: o.hp || 3, x, z, y: m.position.y, a: o.a || 0, h: o.h || 1, r: o.r || 0.4, tough: o.tough || STUFF[mat].tough, stir: stir(o.kg || 20), melt: 0, chips: chunkOf[o.c || mat], body: o.body, v: null, wob: 0, dead: false, size: 1 };
  if (p.body) p.body.owner = p;
  m.prop = p;
  props.push(p);
  return p;
}
const crateG = (() => {
  const L = [rb('#b57b45', 0.84, 0.84, 0.84, 0, 0.45, 0, 0.03)];
  for (const s of [-1, 1])
    for (const q of [-1, 1]) L.push(rb('#8f5b31', 0.92, 0.13, 0.13, 0, 0.45 + s * 0.4, q * 0.4, 0.03), rb('#8f5b31', 0.13, 0.92, 0.13, s * 0.4, 0.46, q * 0.4, 0.03), rb('#8f5b31', 0.13, 0.13, 0.92, s * 0.4, 0.45 + q * 0.4, 0, 0.03));
  return all(L);
})();
const barrelG = (c, b) => {
  const L = [paint(new T.LatheGeometry([0, 0.3, 0.36, 0.385, 0.36, 0.3, 0].map((r, i) => new T.Vector2(r, [0.02, 0.02, 0.24, 0.48, 0.72, 0.94, 0.94][i])), 18), c)];
  for (const y of [0.18, 0.78]) L.push(paint(new T.TorusGeometry(0.348, 0.024, 6, 22).rotateX(PI / 2).translate(0, y, 0), b));
  return all(L);
};
const ballG = (r, y) => ob('#ffffff', r, 0, y, 0, 1, 0.94, 1);
const signT = (() => {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.paint = () => {
    const x = c.getContext('2d');
    x.fillStyle = '#f0dcb4';
    x.fillRect(0, 0, 1024, 256);
    x.fillStyle = '#d8b987';
    for (let i = 0; i < 4; i++) x.fillRect(0, 62 + i * 64, 1024, 3);
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.font = '168px Bagel, Arial Black, sans-serif';
    x.fillStyle = '#c23a22';
    x.fillText('Testburg', 512, 136);
    t.needsUpdate = true;
  };
  return t;
})();
export const paintSign = () => signT.paint();
export function furnish() {
  const B = (x, z, h, r = 0.45, a = 0) => box(x, z, r, r, -1, h, a);
  for (const [x, z, a, y] of [
    [3.6, -3.7, 0.3],
    [4.5, -3.35, -0.2],
    [4.0, -3.5, 0.1, 0.9],
    [-6.2, 0.6, 0.5],
  ])
    prop('crate', 'crate', 'wood', crateG, x, z, { hp: 4, kg: 20, a, y: y ? y + 0.01 : 0, body: y ? box(x, z, 0.44, 0.44, y, y + 0.9, a) : B(x, z, 0.9, 0.44, a), r: 0.6, h: 0.9 });
  prop('fish', 'fish barrel', 'wood', barrelG('#3d8fc0', '#30373d'), 3.1, -1.2, { hp: 3, kg: 35, tough: 130, c: 'barrel', body: drum(3.1, -1.2, 0.36, -1, 0.95), r: 0.5 });
  prop('fish', 'fish barrel', 'wood', barrelG('#a9683a', '#30373d'), -5.6, -1.9, { hp: 3, kg: 35, tough: 130, c: 'barrel', body: drum(-5.6, -1.9, 0.36, -1, 0.95), r: 0.5 });
  const tank = all([up('#d8321e', 0.24, 0.62, 0, 0.4, 0, 0.24, 18), ob('#d8321e', 0.24, 0, 0.71, 0, 1, 0.5, 1), ob('#d8321e', 0.24, 0, 0.09, 0, 1, 0.4, 1), up('#ffc53a', 0.07, 0.14, 0, 0.88), paint(new T.TorusGeometry(0.13, 0.025, 6, 18).rotateX(PI / 2).translate(0, 0.96, 0), '#30373d'), up('#f7f3e6', 0.245, 0.12, 0, 0.42, 0, 0.245, 18)]);
  prop('tank', 'gas tank', 'metal', tank, 5.6, -2.0, { hp: 2, kg: 15, body: drum(5.6, -2, 0.25, -1, 0.95), r: 0.45 });
  prop('tank', 'gas tank', 'metal', tank, -6.9, -2.6, { hp: 2, kg: 15, body: drum(-6.9, -2.6, 0.25, -1, 0.95), r: 0.45 });
  const sx = -4.9,
    sz = 2.4;
  prop('snowman', 'snowman', 'snow', ballG(0.46, 0.38), sx, sz, { hp: 3, kg: 45, tough: 130, m: mats.snow, body: drum(sx, sz, 0.42, -1, 0.8), r: 0.5 });
  prop('snowman', 'snowman', 'snow', ballG(0.33, 0), sx, sz, { hp: 2, kg: 20, tough: 80, m: mats.snow, y: 0.98, r: 0.4 });
  prop('snowhead', 'snowman', 'snow', all([ballG(0.24, 0), paint(new T.ConeGeometry(0.045, 0.26, 8).rotateX(PI / 2).translate(0, 0, 0.32), '#ff8a2f'), ...[-1, 1].map(s => ob('#16202b', 0.032, s * 0.085, 0.07, 0.205)), up('#22303c', 0.25, 0.04, 0, 0.19), up('#22303c', 0.16, 0.26, 0, 0.33), up('#d8321e', 0.165, 0.06, 0, 0.23)]), sx, sz, { hp: 1, kg: 6, tough: 35, y: 1.5, r: 0.3, m: mats.indoor });
  prop('ice', 'ice block', 'ice', all([paint(new RoundedBoxGeometry(0.9, 1.3, 0.7, 3, 0.1).translate(0, 0.64, 0), '#b9ebfa')]), 6.4, 1.6, { hp: 4, kg: 90, a: 0.4, body: box(6.4, 1.6, 0.45, 0.35, -1, 1.3, 0.4), r: 0.7 });
  // two window panes in the cabin wall
  for (const x of [-2.42, -1.38]) prop('glass', 'window', 'glass', paint(new T.BoxGeometry(0.92, 0.84, 0.05), '#ffffff'), x, -2.99, { hp: 1, y: 1.3, r: 0.5, line: false });
  // targets far out, for the long lens: four behind the town and two behind you
  for (const [x, z] of [HOUSE ? [5.5, -11.3] : [6, -14], ...(HOUSE ? [[-5.9, -20.5], [-4.9, -28.5]] : [[-2.6, -21], [-3, -27.5]]), [-2.8, -38], [-2.6, 19.8], [1.8, 25.9]]) {
    const disc = (c, r, d) => paint(new T.CylinderGeometry(r, r, 0.05, 28).rotateX(PI / 2).translate(0, 1.45, d), c);
    const b = prop('board', 'target', 'wood', all([up('#6d4124', 0.06, 1.5, 0, 0.6, -0.06, 0.05), disc('#f4efe2', 0.62, 0), disc('#c23a22', 0.5, 0.02), disc('#f4efe2', 0.34, 0.04), disc('#c23a22', 0.17, 0.06)]), x, z, { hp: 1, kg: 12, tough: 15, a: atan2(0.7 - x, 3 - z), r: 0.6, h: 2, m: mats.indoor, line: false });
    // painted boards on a post with a foot, like everything else that stands in town
    either(b.m, all([up(WOOD.dark, 0.07, 1.6, 0, 0.6, -0.08, 0.055), rb(WOOD.light, 0.9, 0.09, 0.05, 0, 1.75, -0.05), rb(WOOD.light, 0.9, 0.09, 0.05, 0, 1.15, -0.05), disc('#efe7d4', 0.62, 0), disc(PAINT.red, 0.5, 0.02), disc('#efe7d4', 0.34, 0.04), disc(PAINT.red, 0.17, 0.06)]), mats.wood);
  }
  // the town sign, on two posts over the street
  for (const s of [-1, 1]) {
    plant(add(up('#6d4124', 0.09, 2.5, 0, 1.2, 0, 0.08), mats.wood, -0.6 + s * 1.5, 0, -1.9 - s * 0.1), 2.55, 0.085);
    drum(-0.6 + s * 1.5, -1.9 - s * 0.1, 0.1, -1, 2.4);
  }
  const bd = new T.BoxGeometry(2.7, 0.66, 0.09),
    sg = prop('sign', 'sign', 'wood', all([rb('#8f5b31', 2.84, 0.8, 0.07, 0, 0, -0.03, 0.03)]), -0.6, -1.9, { hp: 5, kg: 30, tough: 200, y: 2.05, a: 0.066, r: 1 });
  const face = new T.Mesh(bd, [0, 1, 2, 3, 4, 5].map(i => new T.MeshStandardMaterial(i === 4 ? { map: signT, roughness: 0.8 } : { color: '#d8b987', roughness: 0.8 })));
  sg.m.add(face);
  sg.home = sg.m.position.clone();
  prop('tree', 'young tree', 'tree', PINE[1], 0.9, -5.6, { hp: 4, kg: 40, m: mats.tree, line: false, body: drum(0.9, -5.6, 0.2, -1, 1.6), r: 0.4 });
  props[props.length - 1].m.scale.setScalar(0.72);
  for (const p of props) p.size = p.m.scale.x;
  either(props.at(-1).m, firs(PINE[1]));
  props.filter(p => p.name === 'snowman').forEach((p, i) => either(p.m, SNOWMAN[i], mats.pack));
}
// snow that was lying on something comes down when it is knocked
export function dust(x, y, z, r, n = 7) {
  if (on('rules') && on('cap')) for (let i = 0; i < n; i++) puff(x + r2() * r, y - random() * 0.15, z + r2() * r, r2() * 0.35, -0.2 - random() * 0.5, r2() * 0.35, 0.1 + random() * 0.16, 0.9 + random() * 0.4, pick(ICY), 2.4, 0.9);
}
// Where a blow lands: the sound, the bits and the mark. by is the kind of blow, as in materials.js
export function surface(mat, p, n, d, owner, by = 'pierce') {
  if (by === 'heat' && on('rules')) return singe(mat, p, n, owner);
  const T1 = on('tail'),
    back = [n.x * 2.2 - d.x, n.y * 2.2 + 0.6, n.z * 2.2 - d.z];
  if (mat === 'water') {
    for (let i = 0; i < 9; i++) puff(p.x, p.y + 0.05, p.z, r2() * 0.8, 1.6 + random() * 3, r2() * 0.8, 0.12, 0.5, pick(ICY));
    return;
  }
  if (!T1) {
    for (let i = 0; i < 4; i++) puff(p.x, p.y, p.z, back[0] + r2(), random() * 2, back[2] + r2(), 0.14, 0.35, ICY[0]);
    return;
  }
  if (mat === 'ground' || mat === 'snow') {
    snd.snow();
    for (let i = 0; i < 8; i++) puff(p.x, p.y + 0.03, p.z, back[0] * 0.5 + r2(), 1.4 + random() * 2.6, back[2] * 0.5 + r2(), 0.09 + random() * 0.14, 0.45, pick(ICY));
    if (mat === 'ground' && on('trails')) trails.add(p.x, p.z, 0.13, 0, [1, 1, 1], 0.7);
    if (mat === 'snow') hole(p, n, 0.16, '#a9c4dc', 1, owner);
  } else if (mat === 'metal' || mat === 'rock') {
    mat === 'metal' ? snd.metal() : snd.ice();
    spark(p.x, p.y, p.z, 9, back);
    hole(p, n, 0.13, '#1d242b', 0, owner);
  } else if (mat === 'ice' || mat === 'glass') {
    snd.ice();
    for (let i = 0; i < 4; i++) shards.add(p.x, p.y, p.z, back[0] + r2() * 2, 1 + random() * 2.6, back[2] + r2() * 2, 0.35 + random() * 0.5, 2, pick(['#a5e6fa', '#dff6fd']));
    hole(p, n, 0.42, '#f4fcff', 2, owner);
  } else if (mat === 'tree' && on('rules')) {
    snd.snow();
    dust(p.x, p.y + 0.4, p.z, 0.5);
    for (let i = 0; i < 4; i++) chunks.add(p.x, p.y, p.z, back[0] + r2() * 1.2, 0.6 + random() * 1.6, back[2] + r2() * 1.2, 0.12 + random() * 0.14, 2, pick(['#34714f', '#1b4a35']));
  } else if (by === 'blunt' && on('rules')) {
    // nothing goes in, so there is no hole: a knock, and the dust it raises
    snd.wood();
    for (let i = 0; i < 6; i++) puff(p.x, p.y, p.z, back[0] * 0.4 + r2(), random(), back[2] * 0.4 + r2(), 0.16, 0.45, WOODDUST, 0.5, 0.6);
  } else {
    snd.wood();
    for (let i = 0; i < 4; i++) chunks.add(p.x, p.y, p.z, back[0] + r2() * 1.6, 1 + random() * 2.4, back[2] + r2() * 1.6, 0.22 + random() * 0.25, 3, pick(['#c99a63', '#8f5b31', '#e0b985']));
    spark(p.x, p.y, p.z, 2, back);
    hole(p, n, 0.13, '#2c1a10', 0, owner);
  }
}
// ---- things break ----------------------------------------------------------------------------------------------------------
// Every blow to a thing comes through here. n is what it cost before there was a rulebook, in blows; w is the weapon: { force, by }
export function damage(p, n, d, at, nrm, w) {
  if (p.dead) return;
  const by = w?.by || 'pierce',
    ruled = w && on('rules');
  if (at && p.mat !== 'ball') surface(p.mat, at, nrm, d, p, by);
  const lost = ruled ? share(p.mat, p.tough, w) * p.max : n;
  if (ruled && lost > 0.4 && by !== 'heat' && p.mat !== 'ball') dust(p.m.position.x, p.m.position.y + (p.kind === 'tree' ? 1.6 : p.h), p.m.position.z, p.r * 0.7);
  if (!on('smash')) return;
  p.hp -= lost;
  if (ruled && by === 'heat' && STUFF[p.mat].melts) p.melt = 1 - max(0, p.hp) / p.max;
  p.wob = ruled ? min(1, max(p.wob, by === 'heat' ? 0 : 0.35 + lost)) : 1;
  if (p.man) lane.touched(p);
  p.wd = [d.x, d.z];
  if (p.kind === 'sign' && p.hp <= p.max * 0.6) p.loose = 1; // one chain gives way first
  if (p.hp <= 0) p.melt > 0.35 ? melted(p) : smash(p, d);
}
const WOODDUST = new T.Color('#c9b08e');
// fire: wood blackens, ice and snow steam and run
function singe(mat, p, n, owner) {
  const melts = STUFF[mat]?.melts;
  if (random() < 0.5) puff(p.x + r2() * 0.2, p.y + 0.1, p.z + r2() * 0.2, r2() * 0.3, 1.1 + random(), r2() * 0.3, melts ? 0.34 : 0.22, 1, melts ? SMOKE[0] : SMOKE[2], -0.5, 0.4);
  if (random() < 0.22) hole(p, n, 0.3 + random() * 0.3, melts ? '#8fc4e4' : '#1d1512', 1, owner);
}
function melted(p) {
  gone(p);
  snd.snow();
  const { x, y, z } = p.m.position;
  for (let i = 0; i < 12; i++) puff(x + r2() * p.r, y + random() * p.h * 0.5, z + r2() * p.r, r2() * 0.5, 0.8 + random(), r2() * 0.5, 0.4, 1.4, SMOKE[0], -0.5, 0.5);
  if (on('trails')) trails.add(x, z, p.r, 0, [1, 1, 1], 0.5);
  drop(p);
}
const gone = p => {
  p.dead = true;
  p.back = 0;
  if (heavy.live(p)) heavy.gone(p);
  p.m.visible = p.kind === 'board' && on('popup'); // a round target folds back on its post
  if (p.body) p.body.off = true;
  unhole(p);
};
// whatever stood on it comes down
const drop = p => {
  for (const q of props) if (!q.dead && q !== p && !['glass', 'sign'].includes(q.kind) && q.m.position.y > p.m.position.y + 0.2 && q.man === p.man && !heavy.live(q) && hypot(q.x - p.x, q.z - p.z) < 0.75) q.fall = 0;
};
export function smash(p, d, big = 1) {
  if (p.dead) return;
  if (p.kind === 'board') say(`${round(hypot(p.x - me.x, p.z - me.z))} m!`, p.x, p.y + 1.9, p.z, '#ffd83d');
  if (p.kind === 'tank' && !p.v) {
    // the valve goes first: it flies about, then it goes up
    p.v = { x: d.x * 3 + r2() * 2, y: 7 + random() * 2, z: d.z * 3 + r2() * 2, t: 0.85, r: r2() * 9 };
    if (p.body) p.body.off = true;
    unhole(p);
    return;
  }
  const folds = p.kind === 'board' && on('popup');
  gone(p);
  if (p.kind === 'ball') snd.pop(1), say('Pop!', p.m.position.x, p.m.position.y + 0.9, p.m.position.z, '#ffd83d');
  if (p.man) lane.burst(p, d, push());
  const { x, z } = p.m.position,
    y = p.m.position.y + (['window', 'sign'].includes(p.name) || p.kind.startsWith('snowh') ? 0 : 0.4);
  const L = p.mat === 'ice' || p.mat === 'glass' ? shards : p.mat === 'snow' ? lumps : chunks;
  p.mat === 'glass' ? snd.glass() : p.mat === 'snow' ? snd.snow() : p.mat === 'ice' ? (snd.ice(), snd.smash()) : snd.smash();
  const n = folds ? 3 : p.man ? 5 : p.mat === 'glass' ? 18 : p.kind === 'ice' ? 22 : 13;
  for (let i = 0; i < n; i++) L.add(x + r2() * p.r * 0.7, y + r2() * 0.35, z + r2() * p.r * 0.6, d.x * (2 + random() * 3) * big + r2() * 2.4, 1.6 + random() * 3.6 * big, d.z * (2 + random() * 3) * big + r2() * 2.4, 0.7 + random() * 1.3, 14 + random() * 8, pick(p.chips));
  for (let i = 0; i < 8; i++) puff(x + r2() * 0.4, y, z + r2() * 0.4, r2() * 1.5, random() * 1.6, r2() * 1.5, 0.35, 0.6, p.mat === 'wood' ? WOODDUST : ICY[0], 0, 0.5);
  if (p.kind === 'fish') {
    for (let i = 0; i < 12; i++) fish.add(x, 0.8, z, r2() * 3 + d.x * 2, 4 + random() * 4, r2() * 3 + d.z * 2, 1, 26);
    say('Herring!', x, 1.7, z, '#ffd83d');
  }
  if (p.kind === 'snowhead') say(p.man?.lane ? `Headshot! ${round(hypot(x - me.x, z - me.z))} m` : 'Headshot!', x, y + 0.6, z, '#ffd83d');
  if (p.kind === 'glass') halos[0].material.opacity *= 0.5;
  drop(p);
}
// one thing whole again, as it stood
export function mend(p) {
  Object.assign(p, { dead: false, hp: p.max, v: null, fall: undefined, fell: false, wob: 0, loose: 0, melt: 0 });
  p.m.visible = p.kind !== 'board' || on('far');
  p.m.position.set(p.x, p.y, p.z);
  p.m.rotation.set(0, p.a, 0);
  if (p.body0) solids.splice(solids.indexOf(p.body), 1), (p.body = p.body0), (p.body0 = null);
  if (p.body) p.body.off = false;
  if (p.w) heavy.home(p);
}
// what broke in the town comes back too, later, and never under anybody's feet
function mending(p, dt) {
  if (!on('popup') || p.man || (p.extra && !heavy.running()) || (p.back = (p.back || 0) + dt) < lane.MEND) return;
  if (hypot(p.x - me.x, p.z - me.z) < 3 || birds.some(b => hypot((b.rag?.x ?? b.x) - p.x, (b.rag?.z ?? b.z) - p.z) < 1.1)) return;
  if (p.w && heavy.running()) {
    const q = heavy.taken(p);
    if (q) {
      // something else has rolled there. After a while that goes back where it belongs, too
      if (p.back > lane.MEND + 12 && hypot(q.w.x - me.x, q.w.z - me.z) > 2) heavy.home(q);
      return;
    }
  } else if (p.kind === 'crate' && p.y > hAt(p.x, p.z) + 0.5 && props.some(q => q.kind === 'crate' && q !== p && q.dead && hypot(q.x - p.x, q.z - p.z) < 0.8)) return; // first what it stands on
  mend(p);
  p.pop = 0;
  if (p.kind === 'glass') relight();
  for (let i = 0; i < 10; i++) puff(p.x + r2() * 0.4, p.y + random() * 0.8, p.z + r2() * 0.4, r2(), 0.8 + random(), r2(), 0.22, 0.5, ICY[0]);
}
export function propTick(dt) {
  const t = clock();
  for (const p of props) {
    if (p.dead && p.kind === 'board' && on('popup')) {
      p.back += dt;
      p.m.rotation.order = 'YXZ';
      p.m.rotation.x = -lane.fold(p.back);
      if (p.back > lane.BACK + 0.2) (p.dead = false), (p.hp = p.max), (p.melt = 0), (p.m.visible = on('far'));
      continue;
    }
    if (p.kind === 'board' && p.back > 0) {
      p.back += dt;
      p.m.rotation.x = -lane.fold(p.back);
      if (p.back > lane.BACK + 1.2) (p.back = 0), (p.m.rotation.x = 0);
      continue;
    }
    if (p.dead) {
      mending(p, dt);
      continue;
    }
    // it comes back with a little spring, and what melts gets smaller
    let k = 1;
    if (p.pop !== undefined) {
      const u = min(1, (p.pop += dt / 0.35));
      k = 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2;
      if (u >= 1) (p.pop = undefined), (k = 1);
    }
    if (p.melt || k !== 1 || p.m.scale.x !== p.size) p.m.scale.set(1 - 0.4 * p.melt, p.mat === 'ice' ? 1 - 0.6 * p.melt : 1, 1 - 0.4 * p.melt).multiplyScalar(p.size * k);
    if (heavy.live(p)) continue; // Jolt has it
    const m = p.m;
    if (p.v) {
      p.v.t -= dt;
      p.v.y -= 9 * dt;
      m.position.x += p.v.x * dt;
      m.position.y = max(hAt(m.position.x, m.position.z), m.position.y + p.v.y * dt);
      m.position.z += p.v.z * dt;
      m.rotation.x += p.v.r * dt;
      m.rotation.z += 11 * dt;
      A.set(0, 0.95, 0).applyMatrix4(m.matrixWorld);
      for (let i = 0; i < 2; i++) puff(A.x, A.y, A.z, r2() * 2, r2() * 2, r2() * 2, 0.3, 0.3, pick(HOT), 0, 0.9);
      if (p.v.t < 0) {
        p.dead = true;
        m.visible = false;
        boom(m.position.x, m.position.y + 0.4, m.position.z, 3);
      }
      continue;
    }
    if (p.fall !== undefined) {
      p.fall -= 14 * dt;
      m.position.y += p.fall * dt;
      let g = hAt(p.x, p.z) + (p.kind.startsWith('snow') ? 0.22 : 0);
      for (const q of props) if (!q.dead && q !== p && q.fall === undefined && q.m.position.y < m.position.y - 0.3 && hypot(q.x - p.x, q.z - p.z) < 0.6 && q.kind === 'crate') g = max(g, q.m.position.y + 0.9);
      if (m.position.y < g) {
        m.position.y = g;
        snd.thud(0.7);
        if (p.fall < -4 && p.kind === 'snowhead') smash(p, V(0, 0, 0.3));
        p.fall = undefined;
        p.fell = true;
        if (p.man) lane.touched(p);
        if (p.kind === 'crate' && p.body) {
          p.body0 ||= p.body;
          p.body.off = true;
          p.body = box(p.x, p.z, 0.44, 0.44, -1, g + 0.9, p.a);
        }
      }
    }
    p.wob *= Math.exp(-6 * dt);
    const q = p.wob * sin(t * 38) * 0.09 * (on('rules') ? p.stir : 1),
      lean = 1 - p.hp / p.max;
    if (p.kind === 'sign') {
      const L = p.loose ? 0.42 + 0.05 * sin(t * 2.1) + q * 2 : q + 0.02 * sin(t * 1.4) * U.uF3.value.y;
      m.rotation.z += (L - m.rotation.z) * min(1, dt * 7);
      m.position.y = p.home.y - (p.loose ? 0.28 : 0);
      m.rotation.x = q * 2;
    } else if (p.kind !== 'glass') m.rotation.set(q * (p.wd?.[1] || 0) + lean * 0.05, p.a, -q * (p.wd?.[0] || 0) + lean * 0.06);
  }
}
