// The things that can be hit and broken: what they are, where they stand, and what happens to them.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { U } from './look.js';
import { hAt, puff, trails } from './world.js';
import { all, rb, up, ob, add, mats, halos, PINE } from './town.js';
import { box, drum } from './solids.js';
import { paint } from './game/brawl-kit.js';
import { shards, lumps, chunks, fish, spark, hole, unhole } from './fx.js';
import { snd } from './sound.js';
import { V, r2, pick } from './util.js';
import { ICY, HOT } from './palette.js';
const { sin, PI, max, min, hypot, atan2, random, round } = Math;
// what main.js has and this needs: the switches, the words that pop up, the player, the blast, and the clock
let on, say, me, boom, clock;
export const wire = o => ({ on, say, me, boom, clock } = o);
const A = V(0, 0, 0);
// ---- things to shoot -------------------------------------------------------------------------------------------------------
export const props = [];
const chunkOf = { wood: ['#a8703f', '#875433', '#c08a52'], metal: ['#8f9aa3', '#5d6870'], ice: ['#a5e6fa', '#dff6fd'], snow: ['#f4f9fd', '#dcebf7'], glass: ['#ffe9b8', '#ffffff'], barrel: ['#3d8fc0', '#875433'] };
function prop(kind, name, mat, g, x, z, o = {}) {
  const m = add(g, o.m || mats[mat] || mats.wood, x, (o.y ?? hAt(x, z)) + 0, z, o.a || 0, o.line !== false),
    p = { kind, name, mat, m, hp: o.hp || 3, max: o.hp || 3, x, z, y: m.position.y, a: o.a || 0, h: o.h || 1, r: o.r || 0.4, chips: chunkOf[o.c || mat], body: o.body, v: null, wob: 0, dead: false };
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
    prop('crate', 'crate', 'wood', crateG, x, z, { hp: 4, a, y: y ? y + 0.01 : 0, body: y ? box(x, z, 0.44, 0.44, y, y + 0.9, a) : B(x, z, 0.9, 0.44, a), r: 0.6, h: 0.9 });
  prop('fish', 'fish barrel', 'wood', barrelG('#3d8fc0', '#30373d'), 3.1, -1.2, { hp: 3, c: 'barrel', body: drum(3.1, -1.2, 0.36, -1, 0.95), r: 0.5 });
  prop('fish', 'fish barrel', 'wood', barrelG('#a9683a', '#30373d'), -5.6, -1.9, { hp: 3, c: 'barrel', body: drum(-5.6, -1.9, 0.36, -1, 0.95), r: 0.5 });
  const tank = all([up('#d8321e', 0.24, 0.62, 0, 0.4, 0, 0.24, 18), ob('#d8321e', 0.24, 0, 0.71, 0, 1, 0.5, 1), ob('#d8321e', 0.24, 0, 0.09, 0, 1, 0.4, 1), up('#ffc53a', 0.07, 0.14, 0, 0.88), paint(new T.TorusGeometry(0.13, 0.025, 6, 18).rotateX(PI / 2).translate(0, 0.96, 0), '#30373d'), up('#f7f3e6', 0.245, 0.12, 0, 0.42, 0, 0.245, 18)]);
  prop('tank', 'gas tank', 'metal', tank, 5.6, -2.0, { hp: 2, body: drum(5.6, -2, 0.25, -1, 0.95), r: 0.45 });
  prop('tank', 'gas tank', 'metal', tank, -6.9, -2.6, { hp: 2, body: drum(-6.9, -2.6, 0.25, -1, 0.95), r: 0.45 });
  const sx = -4.9,
    sz = 2.4;
  prop('snowman', 'snowman', 'snow', ballG(0.46, 0.38), sx, sz, { hp: 3, m: mats.snow, body: drum(sx, sz, 0.42, -1, 0.8), r: 0.5 });
  prop('snowman', 'snowman', 'snow', ballG(0.33, 0), sx, sz, { hp: 2, m: mats.snow, y: 0.98, r: 0.4 });
  prop('snowhead', 'snowman', 'snow', all([ballG(0.24, 0), paint(new T.ConeGeometry(0.045, 0.26, 8).rotateX(PI / 2).translate(0, 0, 0.32), '#ff8a2f'), ...[-1, 1].map(s => ob('#16202b', 0.032, s * 0.085, 0.07, 0.205)), up('#22303c', 0.25, 0.04, 0, 0.19), up('#22303c', 0.16, 0.26, 0, 0.33), up('#d8321e', 0.165, 0.06, 0, 0.23)]), sx, sz, { hp: 1, y: 1.5, r: 0.3, m: mats.indoor });
  prop('ice', 'ice block', 'ice', all([paint(new RoundedBoxGeometry(0.9, 1.3, 0.7, 3, 0.1).translate(0, 0.64, 0), '#b9ebfa')]), 6.4, 1.6, { hp: 4, a: 0.4, body: box(6.4, 1.6, 0.45, 0.35, -1, 1.3, 0.4), r: 0.7 });
  // two window panes in the cabin wall
  for (const x of [-2.42, -1.38]) prop('glass', 'window', 'glass', paint(new T.BoxGeometry(0.92, 0.84, 0.05), '#ffffff'), x, -2.99, { hp: 1, y: 1.3, r: 0.5, line: false });
  // targets far out, for the long lens: four behind the town and two behind you
  for (const [x, z] of [[3.6, -14.5], [2, -21], [4.6, -27.5], [1.2, -38], [-2.6, 19.8], [1.8, 25.9]]) {
    const disc = (c, r, d) => paint(new T.CylinderGeometry(r, r, 0.05, 28).rotateX(PI / 2).translate(0, 1.45, d), c);
    prop('board', 'target', 'wood', all([up('#6d4124', 0.06, 1.5, 0, 0.6, -0.06, 0.05), disc('#f4efe2', 0.62, 0), disc('#c23a22', 0.5, 0.02), disc('#f4efe2', 0.34, 0.04), disc('#c23a22', 0.17, 0.06)]), x, z, { hp: 1, a: atan2(0.7 - x, 3 - z), r: 0.6, h: 2, m: mats.indoor, line: false });
  }
  // the town sign, on two posts over the street
  for (const s of [-1, 1]) {
    add(up('#6d4124', 0.09, 2.5, 0, 1.2, 0, 0.08), mats.wood, -0.6 + s * 1.5, 0, -1.9 - s * 0.1);
    drum(-0.6 + s * 1.5, -1.9 - s * 0.1, 0.1, -1, 2.4);
  }
  const bd = new T.BoxGeometry(2.7, 0.66, 0.09),
    sg = prop('sign', 'sign', 'wood', all([rb('#8f5b31', 2.84, 0.8, 0.07, 0, 0, -0.03, 0.03)]), -0.6, -1.9, { hp: 5, y: 2.05, a: 0.066, r: 1 });
  const face = new T.Mesh(bd, [0, 1, 2, 3, 4, 5].map(i => new T.MeshStandardMaterial(i === 4 ? { map: signT, roughness: 0.8 } : { color: '#d8b987', roughness: 0.8 })));
  sg.m.add(face);
  sg.home = sg.m.position.clone();
  prop('tree', 'young tree', 'wood', PINE[1], 0.9, -5.6, { hp: 4, m: mats.tree, line: false, body: drum(0.9, -5.6, 0.2, -1, 1.6), r: 0.4 });
  props[props.length - 1].m.scale.setScalar(0.72);
}
export function surface(mat, p, n, d, owner) {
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
  } else {
    snd.wood();
    for (let i = 0; i < 4; i++) chunks.add(p.x, p.y, p.z, back[0] + r2() * 1.6, 1 + random() * 2.4, back[2] + r2() * 1.6, 0.22 + random() * 0.25, 3, pick(['#c99a63', '#8f5b31', '#e0b985']));
    spark(p.x, p.y, p.z, 2, back);
    hole(p, n, 0.13, '#2c1a10', 0, owner);
  }
}
// ---- things break ----------------------------------------------------------------------------------------------------------
export function damage(p, n, d, at, nrm) {
  if (p.dead) return;
  if (at) surface(p.mat === 'barrel' ? 'wood' : p.mat, at, nrm, d, p);
  if (!on('smash')) return;
  p.hp -= n;
  p.wob = 1;
  p.wd = [d.x, d.z];
  if (p.kind === 'sign' && p.hp <= p.max * 0.6) p.loose = 1; // one chain gives way first
  if (p.hp <= 0) smash(p, d);
}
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
  p.dead = true;
  p.m.visible = false;
  if (p.body) p.body.off = true;
  unhole(p);
  const { x, z } = p.m.position,
    y = p.m.position.y + (['window', 'sign'].includes(p.name) || p.kind.startsWith('snowh') ? 0 : 0.4);
  const L = p.mat === 'ice' || p.mat === 'glass' ? shards : p.mat === 'snow' ? lumps : chunks;
  p.mat === 'glass' ? snd.glass() : p.mat === 'snow' ? snd.snow() : p.mat === 'ice' ? (snd.ice(), snd.smash()) : snd.smash();
  const n = p.mat === 'glass' ? 18 : p.kind === 'ice' ? 22 : 13;
  for (let i = 0; i < n; i++) L.add(x + r2() * p.r * 0.7, y + r2() * 0.35, z + r2() * p.r * 0.6, d.x * (2 + random() * 3) * big + r2() * 2.4, 1.6 + random() * 3.6 * big, d.z * (2 + random() * 3) * big + r2() * 2.4, 0.7 + random() * 1.3, 14 + random() * 8, pick(p.chips));
  for (let i = 0; i < 8; i++) puff(x + r2() * 0.4, y, z + r2() * 0.4, r2() * 1.5, random() * 1.6, r2() * 1.5, 0.35, 0.6, p.mat === 'wood' ? new T.Color('#c9b08e') : ICY[0], 0, 0.5);
  if (p.kind === 'fish') {
    for (let i = 0; i < 12; i++) fish.add(x, 0.8, z, r2() * 3 + d.x * 2, 4 + random() * 4, r2() * 3 + d.z * 2, 1, 26);
    say('Herring!', x, 1.7, z, '#ffd83d');
  }
  if (p.kind === 'snowhead') say('Headshot!', x, 2, z, '#ffd83d');
  if (p.kind === 'glass') halos[0].material.opacity *= 0.5;
  // whatever stood on it comes down
  for (const q of props) if (!q.dead && q !== p && !['glass', 'sign'].includes(q.kind) && q.m.position.y > p.m.position.y + 0.2 && hypot(q.x - p.x, q.z - p.z) < 0.75) q.fall = 0;
}
export function propTick(dt) {
  const t = clock();
  for (const p of props) {
    if (p.dead) continue;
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
        if (p.kind === 'crate' && p.body) {
          p.body0 ||= p.body;
          p.body.off = true;
          p.body = box(p.x, p.z, 0.44, 0.44, -1, g + 0.9, p.a);
        }
      }
    }
    p.wob *= Math.exp(-6 * dt);
    const q = p.wob * sin(t * 38) * 0.09,
      lean = 1 - p.hp / p.max;
    if (p.kind === 'sign') {
      const L = p.loose ? 0.42 + 0.05 * sin(t * 2.1) + q * 2 : q + 0.02 * sin(t * 1.4) * U.uF3.value.y;
      m.rotation.z += (L - m.rotation.z) * min(1, dt * 7);
      m.position.y = p.home.y - (p.loose ? 0.28 : 0);
      m.rotation.x = q * 2;
    } else if (p.kind !== 'glass') m.rotation.set(q * (p.wd?.[1] || 0) + lean * 0.05, p.a, -q * (p.wd?.[0] || 0) + lean * 0.06);
  }
}
