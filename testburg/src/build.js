// What everything out on the island is built with: a plot with its own front, left and right, on which you put parts. Each part goes into
// the material it is made of, so a house is a few draws however much there is on it, and whatever stands in the way is solid as well.
// Signs are here too: one picture with every word on the island in it, one draw for all of them.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { all, add, mats } from './town.js';
import { scene, hAt } from './world.js';
import { solids, box, drum } from './solids.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { corners } from './look.js';
import { paint } from './game/brawl-kit.js';
import { Roof } from './roof.js';
import { WOOD, PAINT, STONE } from './craft.js';
import { V } from './util.js';
const { sin, cos, PI, min, max, abs, hypot, atan2, round } = Math;
export const wide = []; // what you can walk into out here. The town's own list is gone through by every body in it, so these are kept apart
export const here = []; // everything built here, for the shots and for leaving out what is too far to see
export const wall = (...a) => (wide.push(box(...a)), solids.pop()),
  stem = (...a) => (wide.push(drum(...a)), solids.pop());
// ---- words -----------------------------------------------------------------------------------------------------------------------------
const ROW = 72,
  WIDE = 512,
  cells = [], // { key, rows, draw }
  faces = [];
const cell = (key, rows, draw) => cells.find(c => c.key === key) || (cells.push({ key, rows, draw, at: cells.reduce((s, c) => s + c.rows, 0) }), cells.at(-1));
const words = (text, edge, back, ink) => (q, h) => {
  q.fillStyle = back;
  q.fillRect(0, 0, WIDE, h);
  if (edge) (q.fillStyle = edge), q.fillRect(0, 0, 26, h);
  q.fillStyle = ink;
  q.textBaseline = 'middle';
  q.textAlign = 'center';
  const L = text.split('\n');
  for (let s = Math.min(400, (0.76 * h) / L.length); s > 18; s *= 0.95) {
    q.font = s + 'px Bagel, sans-serif';
    if (L.every(l => q.measureText(l).width < WIDE - (edge ? 76 : 44))) break;
  }
  L.forEach((l, i) => q.fillText(l, WIDE / 2 + (edge ? 13 : 0), (h * (i + 0.5)) / L.length + 2));
};
// a flat face with words or a picture on it. M puts it in the world, w is how wide it is there
export function label(M, w, text, { edge = null, back = '#f7e6c4', ink = '#3a2415', rows = text.split('\n').length, draw = null } = {}) {
  const c = cell(text + edge + back, rows, draw || words(text, edge, back, ink)),
    tall = (w * ROW * rows) / WIDE,
    g = new T.PlaneGeometry(w, tall);
  g.applyMatrix4(M);
  g.cell = c;
  faces.push(g);
  return tall;
}
export function letters() {
  const n = cells.reduce((s, c) => s + c.rows, 0),
    c = document.createElement('canvas');
  c.width = WIDE;
  c.height = ROW * n;
  const q = c.getContext('2d'),
    t = new T.CanvasTexture(c),
    draw = () => {
      for (const e of cells) {
        q.save();
        q.translate(0, e.at * ROW);
        q.beginPath();
        q.rect(0, 0, WIDE, e.rows * ROW);
        q.clip();
        e.draw(q, e.rows * ROW);
        q.restore();
      }
      t.needsUpdate = true;
    };
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  draw();
  document.fonts.load('40px Bagel').then(draw, () => {});
  for (const g of faces) {
    const u = g.attributes.uv,
      { at, rows } = g.cell;
    for (let k = 0; k < u.count; k++) u.setY(k, 1 - (at + rows * (1 - u.getY(k))) / n);
  }
  const o = new T.Mesh(mergeGeometries(faces), new T.MeshStandardMaterial({ map: t, roughness: 0.85 }));
  o.receiveShadow = o.whole = true; // all over the island: never left out as one far thing
  scene.add(o);
}
// ---- parts ---------------------------------------------------------------------------------------------------------------------------------
const E = new T.Euler(),
  Q = new T.Quaternion(),
  M0 = new T.Matrix4(),
  ONE = V(1, 1, 1);
const put = (g, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => paint(g.applyMatrix4(M0.compose(V(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), ONE)), c);
export const P = {
  box: (c, w, h, d, ...p) => put(new T.BoxGeometry(w, h, d), c, ...p),
  soft: (c, w, h, d, x = 0, y = 0, z = 0, ...r) => put(new RoundedBoxGeometry(w, h, d, 1, min(0.05, w / 3, h / 3, d / 3)), c, x, y, z, ...r),
  rod: (c, r, l, ...p) => put(new T.CylinderGeometry(r, r, l, r < 0.06 ? 7 : 12), c, ...p),
  cup: (c, r1, r2, l, ...p) => put(new T.CylinderGeometry(r2, r1, l, 14), c, ...p), // r1 at the bottom, r2 at the top
  cone: (c, r, h, n, ...p) => put(new T.ConeGeometry(r, h, n), c, ...p),
  ball: (c, r, x = 0, y = 0, z = 0, a = 1, b = 1, d = 1) => paint(new T.SphereGeometry(r, r < 0.2 ? 8 : 14, r < 0.2 ? 6 : 10).scale(a, b, d).translate(x, y, z), c),
  egg: (c, r, a, b, d, ...p) => put(new T.SphereGeometry(r, 12, 8).scale(a, b, d), c, ...p),
  ring: (c, r, t, ...p) => put(new T.TorusGeometry(r, t, 7, 20), c, ...p),
  arc: (c, r, t, a, ...p) => put(new T.TorusGeometry(r, t, 7, 18, a), c, ...p),
  dome: (c, r, h, ...p) => put(new T.SphereGeometry(r, 18, 9, 0, PI * 2, 0, PI / 2).scale(1, h / r, 1), c, ...p),
  // a fish, nose along x
  fish(c, l, x, y, z, rx = 0, ry = 0, rz = 0) {
    const L = [P.egg(c, l * 0.36, 1, 0.5, 0.3), P.cone(c, l * 0.17, l * 0.24, 4, -l * 0.42, 0, 0, 0, 0, -PI / 2), P.ball('#1c2530', l * 0.035, l * 0.23, l * 0.05, l * 0.07), P.ball('#1c2530', l * 0.035, l * 0.23, l * 0.05, -l * 0.07)];
    return L.map(g => g.applyMatrix4(M0.compose(V(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), ONE)));
  },
};
const snowy = '#f3f8fd';
export const shade = (c, k) => '#' + new T.Color(c).multiplyScalar(k).getHexString();
// A plot: x to the right of somebody who looks at its front, z towards him, y up from the ground
export class Plot {
  constructor(x, z, yaw = 0, y = hAt(x, z), painted = false) {
    Object.assign(this, { x, z, yaw, y, painted, c: cos(yaw), s: sin(yaw), L: {} });
    this.M = new T.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
  }
  at(a, b) {
    return [this.x + a * this.c + b * this.s, this.z - a * this.s + b * this.c];
  }
  // put(material, part, part, [parts])
  add(m, ...L) {
    // painted boards show their paint, not the grain under it
    // and what is large opens up in part when it is in the way, instead of going altogether (clear.js)
    if (!this.small) m = { wood: 'log', plain: 'roof', indoor: 'floor', pack: 'drift', ice: 'icicle', metal: 'iron' }[m] || m;
    if (this.painted && (m === 'wood' || m === 'log')) m = 'roof';
    (this.L[m] ||= []).push(...L.flat(3));
    return this;
  }
  solid(x, z, hw, hd = 0, a = 0) {
    const [X, Z] = this.at(x, z);
    (this.own ||= []).push(hd ? (wall(X, Z, hw, hd, -1, 99, this.yaw + a), wide.at(-1)) : (stem(X, Z, hw, -1, 99), wide.at(-1)));
    return this;
  }
  // how much lower or higher the snow lies there than in the middle
  dip(x, z) {
    return hAt(...this.at(x, z)) - this.y;
  }
  say(text, w, x, y, z, o = {}) {
    const M = new T.Matrix4().compose(V(x, y, z), Q.setFromEuler(E.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), ONE);
    return label(M.premultiply(this.M), w, text, o);
  }
  // a small heap where the wind has left some, never in front of a door
  drift(x, z, r, h = r * 0.3) {
    return this.add('pack', P.dome('#f4f9fd', r, h, x, this.dip(x, z) - 0.03, z));
  }
  window(x, y, z, w, h, side = 0, frame = '#f4ead6', o = {}) {
    // side: 0 front, 1 right, 2 back, 3 left. x is where along that wall, z how far out the wall is
    const M = new T.Matrix4().makeRotationY([0, PI / 2, PI, -PI / 2][side]),
      f = (c, a, b, d, px, py, pz) => P.soft(c, a, b, d, px, py, pz).applyMatrix4(M),
      q = z + 0.05;
    const F = [f('#4a2f1a', w, h, 0.06, x, y, z), ...[-1, 1].map(s => f(frame, 0.1, h + 0.2, 0.17, x + s * (w / 2 + 0.05), y, q)), ...[-1, 1].map(s => f(frame, w + 0.3, 0.1, s < 0 ? 0.26 : 0.17, x, y + s * (h / 2 + 0.05), q)), f(frame, 0.045, h, 0.07, x, y, z + 0.1), f(frame, w, 0.045, 0.07, x, y, z + 0.1)];
    if (o.shut) for (const s of [-1, 1]) F.push(f(o.shut, w * 0.46, h + 0.12, 0.06, x + s * (w * 0.76 + 0.1), y, z + 0.07), ...[-1, 0, 1].map(i => f(shade(o.shut, 0.78), w * 0.34, 0.045, 0.03, x + s * (w * 0.76 + 0.1), y + i * h * 0.28, z + 0.11)));
    this.add('wood', F);
    this.add('pack', P.egg(snowy, w * 0.6, 1, 0.16, 0.22, 0, 0, 0).translate(x, y - h / 2 + 0.03, z + 0.14).applyMatrix4(M));
    return this.add('glass', P.box('#ffffff', w, h, 0.03, x, y, z + 0.055).applyMatrix4(M));
  }
  door(x, z, color, { frame = '#f4ead6', w = 0.84, h = 1.5, step = '#a3adb8', knob = PAINT.brass, round = false } = {}) {
    const L = [P.box(shade(color, 0.7), w, h, 0.05, x, h / 2 + 0.14, z), ...[-1.5, -0.5, 0.5, 1.5].map(i => P.soft(i % 1 ? color : color, w / 4 - 0.012, h, 0.07, x + (i * w) / 4, h / 2 + 0.14, z + 0.04)), ...[0.42, h - 0.1].map(y => P.soft(shade(color, 0.8), w - 0.06, 0.12, 0.04, x, y, z + 0.09)), P.ball(knob, 0.05, x + w * 0.36, 0.86, z + 0.13)];
    for (const s of [-1, 1]) L.push(P.soft(frame, 0.13, h + 0.14, 0.24, x + s * (w / 2 + 0.07), h / 2 + 0.15, z + 0.06));
    L.push(round ? P.arc(frame, w / 2 + 0.06, 0.08, PI, x, h + 0.1, z + 0.08) : P.soft(frame, w + 0.4, 0.16, 0.28, x, h + 0.24, z + 0.07));
    this.add('wood', L);
    return this.add('rock', P.soft(step, w + 0.5, 0.18, 0.62, x, 0.07, z + 0.36));
  }
  lamp(x, y, z, c = '#30373d') {
    this.add('metal', P.cone(c, 0.13, 0.11, 6, x, y + 0.17, z), P.cup(c, 0.1, 0.1, 0.03, x, y - 0.12, z), P.rod(c, 0.015, 0.14, x, y + 0.27, z));
    return this.add('glass', P.cup('#ffffff', 0.075, 0.095, 0.22, x, y, z));
  }
  chimney(x, z, y0, y1, r = 0.27) {
    const n = Math.ceil((y1 - y0) / 0.2),
      L = [];
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) L.push(P.soft(STONE[(i * 3 + (s > 0)) & 3], i & 1 ? r * 1.06 : r * 2.06, 0.19, i & 1 ? r * 2.06 : r * 1.06, x + (i & 1 ? s * r * 0.53 : 0), y0 + (i + 0.5) * 0.2, z + (i & 1 ? 0 : s * r * 0.53)));
    L.push(P.soft(STONE[1], r * 2.5, 0.1, r * 2.5, x, y0 + n * 0.2 + 0.04, z));
    this.smoke = [...this.at(x, z), this.y + y0 + n * 0.2 + 0.3];
    this.add('pack', P.egg(snowy, r * 1.25, 1, 0.3, 1, x, y0 + n * 0.2 + 0.1, z));
    return this.add('rock', L);
  }
  // Four walls under a roof that carries real snow. w: across the front, d: deep, h: to the eaves. ridge 'x': the eave is over the door,
  // 'z': the gable is. style: log, or boards standing up. tones: what it is painted
  house({ w, d, h, ridge = 'x', style = 'log', tones = [WOOD.mid, WOOD.warm, WOOD.dark], tiles = [PAINT.barn, '#9a3826'], gable = tones, a = 0.62, over = 0.38, trim = '#f4ead6', cold = true }) {
    const X = (ridge === 'x' ? w : d) / 2, // half along the ridge
      D = (ridge === 'x' ? d : w) / 2, // half across it
      turn = new T.Matrix4().makeRotationY(ridge === 'x' ? 0 : PI / 2),
      W = [],
      R = [],
      half = (D + over) / cos(a) / 2,
      rise = 0.1 + h + (D + over) * Math.tan(a) - over * Math.tan(a), // where the ridge is
      mid = rise - half * sin(a);
    // a footing of stones
    for (const s of [-1, 1]) {
      for (let i = 0, n = round(X * 2 / 0.5); i < n; i++) R.push(P.soft(STONE[(i * 5 + (s > 0)) & 3], (X * 2) / n + 0.03, 0.3, 0.26, -X + ((i + 0.5) * X * 2) / n, 0.02, s * (D + 0.02)));
      for (let i = 0, n = round(D * 2 / 0.5); i < n; i++) R.push(P.soft(STONE[(i * 3 + (s > 0)) & 3], 0.26, 0.3, (D * 2) / n + 0.03, s * (X + 0.02), 0.02, -D + ((i + 0.5) * D * 2) / n));
    }
    if (style === 'log') {
      const n = Math.ceil((h - 0.1) / 0.29),
        r = (h - 0.1) / n / 2 + 0.012;
      for (let i = 0; i < n; i++) {
        const y = 0.16 + i * ((h - 0.1) / n) + r - 0.05,
          c = tones[i % tones.length];
        for (const s of [-1, 1]) {
          W.push(put(new T.CylinderGeometry(r, r, X * 2 + 0.52, 10), c, 0, y, s * D, 0, 0, PI / 2), put(new T.CylinderGeometry(r, r, D * 2 + 0.52, 10), c, s * X, y + r, 0, PI / 2));
          for (const e of [-1, 1]) W.push(put(new T.CylinderGeometry(r * 0.86, r * 0.86, 0.02, 10), WOOD.pale, e * (X + 0.265), y, s * D, 0, 0, PI / 2), put(new T.CylinderGeometry(r * 0.86, r * 0.86, 0.02, 10), WOOD.pale, s * X, y + r, e * (D + 0.265), PI / 2));
        }
      }
    } else {
      const H = h + 0.02;
      for (const s of [-1, 1]) {
        W.push(P.box(shade(tones[0], 0.6), X * 2 - 0.02, H - 0.1, 0.1, 0, 0.1 + H / 2, s * (D - 0.07)), P.box(shade(tones[0], 0.6), 0.1, H - 0.1, D * 2 - 0.02, s * (X - 0.07), 0.1 + H / 2, 0));
        for (let i = 0, n = round((X * 2) / 0.27); i < n; i++) W.push(P.box(tones[i % tones.length], (X * 2) / n - 0.014, H, 0.09 + (i % 3) * 0.008, -X + ((i + 0.5) * X * 2) / n, 0.1 + H / 2, s * D));
        for (let i = 0, n = round((D * 2) / 0.27); i < n; i++) W.push(P.box(tones[i % tones.length], 0.09 + (i % 3) * 0.008, H, (D * 2) / n - 0.014, s * X, 0.1 + H / 2, -D + ((i + 0.5) * D * 2) / n));
        for (const e of [-1, 1]) W.push(P.soft(trim, 0.2, H + 0.04, 0.2, e * X, 0.1 + H / 2, s * D));
        W.push(P.soft(trim, X * 2 + 0.1, 0.12, 0.14, 0, h + 0.05, s * D));
      }
    }
    // the gables, in boards, with a pair of rafters over them
    for (const s of [-1, 1]) {
      for (let i = 0, n = round((D * 2) / 0.25); i < n; i++) {
        const z = -D + ((i + 0.5) * D * 2) / n,
          t = (D - abs(z)) * Math.tan(a) + 0.02;
        W.push(P.box(gable[i % gable.length], 0.09, t + 0.1, (D * 2) / n - 0.012, s * (X - 0.01), h + 0.05 + t / 2, z));
      }
      for (const e of [-1, 1]) W.push(P.soft(trim, 0.1, 0.17, half * 2 + 0.04, s * (X + 0.3), mid - 0.1, e * half * cos(a), e * a, 0, 0));
    }
    // boards from the ridge to the eave
    const len = X * 2 + 0.66,
      n = round(len / 0.44);
    for (const s of [-1, 1]) for (let i = 0; i < n; i++) W.push(P.box(tiles[i % tiles.length], len / n - 0.008, 0.1, half * 2, -len / 2 + ((i + 0.5) * len) / n, mid, s * half * cos(a), s * a));
    if (cold)
      for (const s of [-1, 1])
        for (let i = 0; i < round(len * 2.6); i++) {
          const l = 0.07 + 0.24 * ((i * 0.618 + (s > 0 ? 0.3 : 0)) % 1) ** 2;
          this.add('ice', P.cone(i % 3 ? '#cfeffa' : '#a9def0', 0.016 + l * 0.06, l, 6, -len / 2 + 0.1 + i / 2.6, mid - half * sin(a) - 0.04 - l / 2, s * (half * 2 * cos(a) - 0.03), PI).applyMatrix4(turn));
        }
    this.add('log', W.map(g => g.applyMatrix4(turn)));
    this.add('rock', R.map(g => g.applyMatrix4(turn)));
    this.roof = new Roof({ x: this.x, z: this.z, len: len + 0.06, half, a, top: this.y + mid + 0.04, yaw: this.yaw + (ridge === 'x' ? 0 : PI / 2) });
    this.solid(0, 0, w / 2 + 0.14, d / 2 + 0.14);
    return Object.assign(this, { h, w, d, ridgeY: rise, eave: mid - half * sin(a), mid, half, a });
  }
  done() {
    const sm = []; // glass and ice let light through: they are drawn for themselves
    for (const [k, L] of Object.entries(this.L)) {
      const g = all(L);
      if (['log', 'wood', 'iron', 'metal'].includes(k)) corners(g);
      const o = add(g, mats[k], this.x, this.y, this.z, this.yaw, !['glass', 'clear', 'icicle', 'drift', 'pack'].includes(k));
      if (k === 'glass' || k === 'clear') o.castShadow = false;
      if (['iron', 'metal', 'floor', 'indoor', 'icicle', 'rock', 'drift', 'tree'].includes(k)) o.near = 27; // no use from farther off
      here.push(o);
      sm.push(o);
    }
    this.meshes = sm;
    return this;
  }
}
// two posts and a board between them, with words on both sides
export function sign(text, x, z, yaw, { h = 1.45, w = 1.7, edge = '#8a5a33' } = {}) {
  const p = Object.assign(new Plot(x, z, yaw), { small: true }),
    t = (w * ROW) / WIDE;
  p.say(text, w, 0, h, 0.045, { edge });
  p.say(text, w, 0, h, -0.045, { edge, ry: PI });
  p.add('wood', P.soft(WOOD.light, w + 0.12, t + 0.12, 0.07, 0, h, 0), ...[-1, 1].map(s => P.rod(WOOD.dark, 0.055, h + 0.5, s * w * 0.4, h / 2 + 0.02, 0)));
  p.add('pack', P.egg(snowy, w * 0.53, 1, 0.09, 0.11, 0, h + t / 2 + 0.08, 0));
  p.solid(0, 0, w / 2 + 0.05, 0.1);
  return p.done();
}
