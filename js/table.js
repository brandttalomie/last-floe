// The card table: an ice block in the middle of the floe, the two piles, the backs of everyone's hands and cards in flight.
import { PICS } from './assets.js';
import * as T from 'three';
import { deck, puff, view } from './world.js';
import { SUITS, RANKS, suit, rank, ACE, TWO, EIGHT, QUEEN, beast, kindOf, four } from './cards.js';
export const SEAT = 2.95,
  TOP = 0.66;
const arm = Array.from({ length: 6 }, (_, i) => {
  const a = (i * Math.PI) / 3,
    p = (x, y) => (x * Math.cos(a) - y * Math.sin(a)).toFixed(1) + ' ' + (x * Math.sin(a) + y * Math.cos(a)).toFixed(1),
    bar = (x, y, dx, dy, l, w) => {
      const n = [-dy * w, dx * w];
      return `M${p(x + n[0], y + n[1])}L${p(x + dx * l + n[0], y + dy * l + n[1])}L${p(x + dx * l - n[0], y + dy * l - n[1])}L${p(x - n[0], y - n[1])}Z`;
    };
  return bar(0, 0, 0, -1, 51, 4.6) + bar(0, -26, 0.72, -0.69, 19, 3.8) + bar(0, -26, -0.72, -0.69, 19, 3.8);
}).join('');
const PATH = [
  // each about 100 wide, middle at 0,0: a webbed foot, a fish, a speckled egg, a snowflake
  'M-9 45C-13 22-36 8-44-15C-49-30-35-39-26-27L-13-9C-18-26-14-49 0-49C14-49 18-26 13-9L26-27C35-39 49-30 44-15C36 8 13 22 9 45C6 53-6 53-9 45Z',
  'M-48 2C-34-26 0-32 20-9L46-29C41-10 41 10 46 29L20 11C0 33-34 28-48 2ZM-27-5A5.500 5.500 0 1 0-27-4.900ZM-8-13C-2-5-2 8-8 16L-3 17C5 8 5-6-3-15Z',
  'M0-50C23-50 38-12 38 12C38 35 21 49 0 49C-21 49-38 35-38 12C-38-12-23-50 0-50ZM-10-18A6 6 0 1 0-10-17.900ZM15-2A7.500 7.500 0 1 0 15-1.900ZM-15 14A5 5 0 1 0-15 14.100ZM5 28A5.500 5.500 0 1 0 5 28.100ZM10-29A3.500 3.500 0 1 0 10-28.900Z',
  arm,
];
export const suitSVG = (s, c = SUITS[s].c) =>
  `<svg viewBox="-54 -56 108 110" fill="${c}"><path fill-rule="${s === 3 ? 'nonzero' : 'evenodd'}" d="${PATH[s]}"/></svg>`;
const pics = {};
for (const [r, n] of [
  [10, 'dance2'],
  [12, 'dance0'],
  ['b0', 'beast0'],
  ['b1', 'beast1'],
  ['b2', 'beast2'],
]) {
  const m = new Image();
  m.src = `tex/${n}.webp?v=${PICS}`;
  pics[r] = m;
}
export const picsReady = Promise.all(Object.values(pics).map(m => m.decode().catch(() => {})));
const round = (x, a, b, w, h, r) => {
  x.beginPath();
  x.roundRect ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h);
};
const mark = (x, s, X, Y, k, c = SUITS[s].c) => {
  x.save();
  x.translate(X, Y);
  x.scale(k, k);
  x.fillStyle = c;
  x.fill(new Path2D(PATH[s]), s === 3 ? 'nonzero' : 'evenodd');
  x.restore();
};
export function face(c, w) {
  // draws a card w pixels wide
  const e = document.createElement('canvas'),
    h = Math.round(w * 1.4);
  e.width = w;
  e.height = h;
  const x = e.getContext('2d'),
    k = w / 200,
    s = suit(c),
    r = rank(c),
    col = SUITS[s]?.c;
  x.scale(k, k);
  if (beast(c)) {
    // an attack card: the animal bursting out of a red card
    const q = kindOf(c),
      y = x.createRadialGradient(100, 130, 10, 100, 130, 190);
    y.addColorStop(0, '#ff6a3d');
    y.addColorStop(0.55, '#cf1b20');
    y.addColorStop(1, '#6d0710');
    round(x, 0, 0, 200, 280, 22);
    x.fillStyle = y;
    x.fill();
    x.save();
    x.clip();
    x.fillStyle = 'rgba(255,205,60,.28)';
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * 6.2832;
      x.beginPath();
      x.moveTo(100, 130);
      x.lineTo(100 + Math.cos(a) * 300, 130 + Math.sin(a) * 300);
      x.lineTo(100 + Math.cos(a + 0.2) * 300, 130 + Math.sin(a + 0.2) * 300);
      x.fill();
    }
    const p = pics['b' + q];
    if (p?.naturalWidth) x.drawImage(p, 2, 32, 196, 196);
    x.restore();
    x.lineWidth = 6;
    x.strokeStyle = '#fffdf7';
    round(x, 6, 6, 188, 268, 17);
    x.stroke();
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.lineJoin = 'round';
    x.font = '400 34px Bagel, Archivo, sans-serif';
    x.lineWidth = 10;
    x.strokeStyle = '#3d0308';
    x.strokeText('ATTACK!', 100, 244);
    x.fillStyle = '#fff';
    x.fillText('ATTACK!', 100, 244);
    x.font = '400 24px Bagel, Archivo, sans-serif';
    x.textAlign = 'left';
    x.lineWidth = 7;
    const w0 = ['Bear', 'Orca', 'Skua'][q];
    x.strokeText(w0, 18, 28);
    x.fillText(w0, 18, 28);
    return e;
  }
  round(x, 0, 0, 200, 280, 22);
  x.fillStyle = '#fffdf7';
  x.fill();
  x.lineWidth = 3;
  x.strokeStyle = '#c9d6dc';
  round(x, 1.5, 1.5, 197, 277, 21);
  x.stroke();
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  const text = (t, X, Y, z, f = col, fam = 'Bagel') => {
      x.fillStyle = f;
      x.font = `400 ${z}px ${fam}, Archivo, sans-serif`;
      x.fillText(t, X, Y);
    },
    label = t => {
      x.fillStyle = col;
      round(x, 38, 226, 124, 36, 18);
      x.fill();
      x.fillStyle = '#fff';
      x.font = '750 24px Archivo, sans-serif';
      x.fillText(t, 100, 245);
    };
  if (four(c)) {
    // four fanned cards, one of each suit
    [
      [-34, 26, -0.36],
      [-12, 4, -0.12],
      [12, -4, 0.12],
      [34, 8, 0.36],
    ].forEach(([a, b, q], i) => {
      x.save();
      x.translate(100 + a, 140 + b - 6 * i);
      x.rotate(q);
      round(x, -33, -48, 66, 96, 9);
      x.fillStyle = '#fffdf7';
      x.fill();
      x.lineWidth = 6;
      x.strokeStyle = SUITS[i].c;
      x.stroke();
      mark(x, i, 0, 0, 0.44);
      x.restore();
    });
    x.lineJoin = 'round';
    for (const [X, Y, z] of [
      [44, 42, 56],
      [100, 148, 96],
    ]) {
      x.font = `400 ${z}px Bagel, Archivo, sans-serif`;
      x.lineWidth = z / 5;
      x.strokeStyle = '#fffdf7';
      x.strokeText('+4', X, Y);
      x.fillStyle = '#1a2530';
      x.fillText('+4', X, Y);
    }
    x.fillStyle = '#1a2530';
    round(x, 38, 226, 124, 36, 18);
    x.fill();
    x.fillStyle = '#fff';
    x.font = '750 24px Archivo, sans-serif';
    x.fillText('Any suit', 100, 245);
    return e;
  }
  text(RANKS[r], r === 9 ? 42 : 36, 42, r === 9 ? 56 : 62);
  mark(x, s, 36, 94, 0.4);
  x.save();
  x.translate(100, 146);
  x.lineCap = 'round';
  x.lineJoin = 'round';
  if (r === EIGHT) {
    for (let i = 0; i < 4; i++) {
      const a = [Math.PI, 1.5 * Math.PI, 0.5 * Math.PI, 0][i];
      x.fillStyle = SUITS[i].c;
      x.beginPath();
      x.moveTo(8, 0);
      x.arc(8, 0, 66, a, a + Math.PI / 2);
      x.fill();
    }
    x.fillStyle = '#fffdf7';
    x.beginPath();
    x.arc(8, 0, 37, 0, 7);
    x.fill();
    x.restore();
    text('8', 108, 148, 66, '#1a2530');
    label('Any suit');
  } else if (r === TWO) {
    x.fillStyle = col;
    for (const [a, b, q] of [
      [-22, 4, -0.2],
      [26, -2, 0.16],
    ]) {
      x.save();
      x.translate(a + 8, b);
      x.rotate(q);
      round(x, -36, -52, 72, 102, 10);
      x.fillStyle = q < 0 ? '#dfe8ec' : '#fffdf7';
      x.fill();
      x.lineWidth = 7;
      x.strokeStyle = col;
      x.stroke();
      x.restore();
    }
    x.restore();
    text('+2', 136, 145, 50);
    label('Draw two');
  } else if (r === QUEEN) {
    x.lineWidth = 17;
    x.strokeStyle = col;
    x.beginPath();
    x.arc(8, 0, 50, 0, 7);
    x.stroke();
    x.beginPath();
    x.moveTo(-26, 34);
    x.lineTo(42, -34);
    x.stroke();
    x.restore();
    label('Skip');
  } else if (r === ACE) {
    x.lineWidth = 16;
    x.strokeStyle = x.fillStyle = col;
    for (const q of [0, Math.PI]) {
      x.save();
      x.translate(8, 0);
      x.rotate(q);
      x.beginPath();
      x.arc(0, 0, 44, -0.35, Math.PI * 0.72);
      x.stroke();
      x.beginPath();
      x.moveTo(20, -26);
      x.lineTo(67, -20);
      x.lineTo(39, -56);
      x.fill();
      x.restore();
    }
    x.restore();
    label('Reverse');
  } else if (pics[r] && pics[r].naturalWidth) {
    x.restore();
    x.drawImage(pics[r], 34, 98, 160, 160);
    if (r === 12) {
      x.save();
      x.translate(110, 105);
      x.rotate(-0.03);
      x.fillStyle = '#f5bd1f';
      x.strokeStyle = '#a87606';
      x.lineWidth = 3;
      x.beginPath();
      x.moveTo(-27, 14);
      x.lineTo(-31, -20);
      x.lineTo(-13, -4);
      x.lineTo(0, -27);
      x.lineTo(13, -4);
      x.lineTo(31, -20);
      x.lineTo(27, 14);
      x.closePath();
      x.fill();
      x.stroke();
      x.restore();
    }
  } else {
    x.restore();
    mark(x, s, 112, 172, 1.32);
  }
  return e;
}
function back(w) {
  const e = document.createElement('canvas'),
    h = Math.round(w * 1.4);
  e.width = w;
  e.height = h;
  const x = e.getContext('2d'),
    k = w / 200;
  x.scale(k, k);
  round(x, 0, 0, 200, 280, 22);
  x.fillStyle = '#fffdf7';
  x.fill();
  round(x, 11, 11, 178, 258, 14);
  x.fillStyle = '#d8321e';
  x.fill();
  x.save();
  x.clip();
  x.strokeStyle = 'rgba(255,255,255,.2)';
  x.lineWidth = 9;
  for (let i = -300; i < 300; i += 34) {
    x.beginPath();
    for (let j = 0; j <= 10; j++) x.lineTo(j * 20, i + j * 20 + (j % 2 ? 13 : -13));
    x.stroke();
  }
  x.restore();
  x.fillStyle = '#fffdf7';
  x.beginPath();
  x.ellipse(100, 140, 56, 66, 0, 0, 7);
  x.fill();
  x.fillStyle = '#16202a';
  x.beginPath();
  x.ellipse(100, 146, 34, 46, 0, 0, 7);
  x.fill();
  x.fillStyle = '#fffdf7';
  x.beginPath();
  x.ellipse(100, 158, 23, 31, 0, 0, 7);
  x.fill();
  x.fillStyle = '#fffdf7';
  for (const s of [-1, 1]) {
    x.beginPath();
    x.arc(100 + s * 11, 118, 7, 0, 7);
    x.fill();
  }
  x.fillStyle = '#16202a';
  for (const s of [-1, 1]) {
    x.beginPath();
    x.arc(100 + s * 10, 119, 3.4, 0, 7);
    x.fill();
  }
  x.fillStyle = '#f39a2b';
  x.beginPath();
  x.moveTo(92, 126);
  x.lineTo(108, 126);
  x.lineTo(100, 137);
  x.fill();
  return e;
}
const texOf = c => {
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};
const plate = map => new T.MeshStandardMaterial({ map, roughness: 0.55, alphaTest: 0.5, side: T.DoubleSide });
let kit = null;
const faces = {};
const faceM = c =>
  (faces[c] ||= new T.MeshBasicMaterial({ map: texOf(face(c, 224)), alphaTest: 0.5, side: T.DoubleSide, toneMapped: false, color: '#f2f5f6' }));
function make() {
  if (kit) return kit;
  const g = new T.Group(),
    n = new T.CylinderGeometry(1.78, 1.5, TOP, 26, 3),
    p = n.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      a = Math.atan2(z, x),
      k = y > 0.3 ? 1 : 1 + 0.045 * Math.sin(a * 7 + y * 9) + 0.03 * Math.sin(a * 13);
    p.setX(i, x * k);
    p.setZ(i, z * k);
  }
  n.computeVertexNormals();
  const ice = new T.MeshStandardMaterial({ color: '#9fd6e6', roughness: 0.2, emissive: '#0d5468', emissiveIntensity: 0.3, flatShading: true }),
    felt = new T.MeshStandardMaterial({ color: '#8cc3d6', roughness: 0.7 }),
    glow = new T.MeshBasicMaterial({ color: '#fff', toneMapped: false }),
    arrowM = new T.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      side: T.DoubleSide,
      toneMapped: false,
    });
  const block = new T.Mesh(n, ice),
    top = new T.Mesh(new T.CylinderGeometry(1.7, 1.74, 0.05, 60), felt),
    rim = new T.Mesh(new T.TorusGeometry(1.7, 0.055, 10, 72).rotateX(Math.PI / 2), glow);
  block.position.y = TOP / 2;
  top.position.y = TOP;
  rim.position.y = TOP + 0.02;
  block.castShadow = top.receiveShadow = true;
  const way = new T.Group();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2,
      s = new T.Shape();
    s.moveTo(-0.1, -0.085);
    s.lineTo(0.09, 0);
    s.lineTo(-0.1, 0.085);
    s.lineTo(-0.045, 0);
    const m = new T.Mesh(new T.ShapeGeometry(s).rotateX(-Math.PI / 2), arrowM);
    m.position.set(Math.cos(a) * 1.52, 0, Math.sin(a) * 1.52);
    m.rotation.y = -a - Math.PI / 2;
    way.add(m);
  }
  way.position.y = TOP + 0.034;
  const backM = plate(texOf(back(192))),
    paper = new T.MeshStandardMaterial({ color: '#e9eef0', roughness: 0.8 }),
    flat = new T.PlaneGeometry(1.12, 1.568).rotateX(-Math.PI / 2),
    stack = new T.Mesh(new T.BoxGeometry(1.06, 1, 1.5), paper),
    lid = new T.Mesh(flat, backM);
  stack.castShadow = true;
  const fans = new T.InstancedMesh(new T.PlaneGeometry(0.4, 0.56), backM, 220);
  fans.count = 0;
  fans.frustumCulled = false;
  fans.castShadow = true;
  g.add(block, top, rim, way, stack, lid, fans);
  const token = new T.Mesh(new T.CircleGeometry(0.34, 40).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ transparent: true, toneMapped: false }));
  token.visible = false;
  g.add(token);
  g.visible = false;
  deck.add(g);
  return (kit = { g, rim, glow, way, stack, lid, flat, fans, backM, token, tokens: [], pile: [], paper, ice, felt, arrowM });
}
const tokenT = s =>
  (kit.tokens[s] ||= (() => {
    const e = document.createElement('canvas');
    e.width = e.height = 160;
    const x = e.getContext('2d');
    x.fillStyle = '#fff';
    x.beginPath();
    x.arc(80, 80, 78, 0, 7);
    x.fill();
    x.fillStyle = SUITS[s].c;
    x.beginPath();
    x.arc(80, 80, 70, 0, 7);
    x.fill();
    mark(x, s, 80, 82, 0.82, '#fff');
    return texOf(e);
  })());
export const tableMats = () => {
  const k = make();
  return [k.ice, k.felt, k.backM, faceM(8), k.paper, k.glow, k.arrowM, k.token.material];
};
let C = null,
  me = -1,
  seats = [],
  air = [],
  held = 0,
  spin = 1,
  quietTop = 0,
  shown = [];
// side-to-side on this phone's screen: the deck sits on the left, the discards on the right
const across = d => [Math.sin(view.az) * d, -Math.cos(view.az) * d],
  tilt = c => (((c * 37) % 17) - 8) * 0.025;
const spotOf = w => (w === 'deck' ? [...at(-0.62), TOP + 0.05 + kit.stack.scale.y] : w === 'pile' ? [...at(0.62), TOP + 0.09] : null),
  at = d => across(d);
export function table(on) {
  make();
  kit.g.visible = on;
  if (!on) {
    C = null;
    air.forEach(f => kit.g.remove(f.m));
    air = [];
    kit.pile.forEach(m => kit.g.remove(m));
    kit.pile = [];
  }
}
export function lay(next, mine, pens) {
  make();
  C = next;
  me = mine;
  seats = pens;
  pile();
}
const inAir = c => air.some(f => f.c === c && f.to === 'pile');
function pile() {
  const want = C.p.slice(-5).filter(c => !inAir(c));
  kit.pile.forEach(m => kit.g.remove(m));
  const [x, z] = at(0.62);
  kit.pile = want.map((c, i) => {
    const m = new T.Mesh(kit.flat, faceM(c));
    m.receiveShadow = true;
    m.position.set(x + tilt(c * 3) * 0.35, TOP + 0.036 + i * 0.008, z + tilt(c * 5) * 0.35);
    m.rotation.y = Math.PI / 2 - view.az + tilt(c);
    kit.g.add(m);
    return m;
  });
}
const handAt = o => {
  const k = seats[o];
  if (!k) return [0, 0, 1];
  const l = Math.hypot(k.x, k.z) || 1,
    r = l - 0.55;
  return [(k.x / l) * r, (k.z / l) * r, 0.82];
};
// One card in the air. from / to: 'deck', 'pile' or a player's number. c: its face, if everyone may see it.
export function fly(from, to, c, wait = 0, done) {
  make();
  const m = new T.Group(),
    b = new T.Mesh(kit.flat, kit.backM),
    f = new T.Mesh(kit.flat, c >= 0 ? faceM(c) : kit.backM);
  b.rotation.x = Math.PI;
  b.position.y = -0.004;
  b.castShadow = true;
  m.add(f, b);
  m.visible = false;
  kit.g.add(m);
  air.push({ m, from, to, c, t: -wait, done });
}
const M = new T.Matrix4(),
  Q = new T.Quaternion(),
  E = new T.Euler(),
  P = new T.Vector3(),
  S1 = new T.Vector3(1, 1, 1);
export function tableTick(t, dt, turn) {
  if (!kit?.g.visible || !C) return;
  const [dx, dz] = at(-0.62),
    h = Math.max(0.012, C.d.length * 0.0062),
    flip = Math.PI / 2 - view.az;
  kit.stack.scale.y += (h - kit.stack.scale.y) * Math.min(1, dt * 8);
  kit.stack.position.set(dx, TOP + 0.028 + kit.stack.scale.y / 2, dz);
  kit.stack.rotation.y = kit.lid.rotation.y = flip;
  kit.lid.position.set(dx, TOP + 0.032 + kit.stack.scale.y + (turn && t % 1 < 0.5 ? 0.015 : 0), dz);
  kit.stack.visible = kit.lid.visible = C.d.length > 0;
  spin += (C.dir - spin) * Math.min(1, dt * 5);
  kit.way.rotation.y -= dt * 0.55 * spin;
  kit.way.scale.set(1, 1, 1);
  kit.way.children.forEach(m => (m.scale.x = spin < 0 ? -1 : 1));
  kit.glow.color.lerp(tint.set(SUITS[C.s].c), Math.min(1, dt * 7));
  const call = (rank(C.p[C.p.length - 1]) === EIGHT || four(C.p[C.p.length - 1])) && !air.some(f => f.to === 'pile');
  kit.token.visible = call;
  if (call) {
    kit.token.material.map !== tokenT(C.s) && ((kit.token.material.map = tokenT(C.s)), (kit.token.material.needsUpdate = true));
    const [x, z] = at(0.62),
      k = 1.05 + 0.06 * Math.sin(t * 4);
    kit.token.position.set(x, TOP + 0.12, z);
    kit.token.rotation.y = flip;
    kit.token.scale.setScalar(k);
  }
  let n = 0;
  C.h.forEach((x, o) => {
    const k = seats[o];
    if (o === me || !k || k.dead || k.hidden) return;
    const coming = air.filter(f => f.to === o).length,
      m = Math.min(24, Math.max(0, x.length - coming)),
      l = Math.hypot(k.x, k.z) || 1,
      ux = k.x / l,
      uz = k.z / l,
      cx = Math.cos(view.az),
      cz = Math.sin(view.az),
      yaw = Math.atan2(cx * 0.8 - ux * 0.5, cz * 0.8 - uz * 0.5),
      sp = Math.min(0.17, 1.25 / Math.max(1, m));
    for (let i = 0; i < m && n < 220; i++) {
      const a = (i - (m - 1) / 2) * sp,
        sx = Math.sin(a) * 0.62,
        r = l - 0.52 - i * 0.004;
      P.set(ux * r + Math.cos(yaw) * sx, 0.3 + 0.62 * Math.cos(a) + k.y + 0.012 * Math.sin(t * 2 + o), uz * r - Math.sin(yaw) * sx);
      E.set(-0.3, yaw, -a, 'YXZ');
      Q.setFromEuler(E);
      kit.fans.setMatrixAt(n++, M.compose(P, Q, S1));
    }
  });
  kit.fans.count = n;
  kit.fans.instanceMatrix.needsUpdate = true;
  air = air.filter(f => {
    f.t += dt;
    if (f.t < 0) return true;
    const A = typeof f.from === 'number' ? handAt(f.from) : spotOf(f.from),
      B = typeof f.to === 'number' ? handAt(f.to) : spotOf(f.to),
      u = Math.min(1, f.t / 0.42),
      e = u * u * (3 - 2 * u);
    f.m.visible = true;
    if (!f.go) {
      f.go = true;
      f.start?.();
    }
    f.m.position.set(A[0] + (B[0] - A[0]) * e, A[2] + (B[2] - A[2]) * e + Math.sin(u * Math.PI) * 0.95, A[1] + (B[1] - A[1]) * e);
    const s = f.to === 'pile' ? 0.5 + 0.5 * e : 1 - 0.5 * e;
    f.m.scale.setScalar(s);
    f.m.rotation.set(
      0,
      flip + (f.to === 'pile' ? tilt(f.c) + (1 - e) * 5 : e * 4),
      f.c >= 0 && f.from !== 'deck' && f.from !== me ? Math.PI * (1 - e) : f.c >= 0 ? 0 : 0,
    );
    if (u < 1) return true;
    kit.g.remove(f.m);
    f.over = true;
    if (f.to === 'pile') {
      for (let i = 0; i < 10; i++) {
        const a = Math.random() * 6.28;
        puff(B[0] + Math.cos(a) * 0.5, TOP + 0.1, B[1] + Math.sin(a) * 0.5, Math.cos(a) * 1.6, 0.5, Math.sin(a) * 1.6, 0.08, 0.35);
      }
    }
    done.push(f);
    return false;
  });
  if (done.length) {
    pile();
    done.splice(0).forEach(f => f.done?.());
  }
}
const done = [],
  tint = new T.Color();
export const flying = () => air.length > 0;
export const onDeck = (x, z) => {
  const [a, b] = at(-0.62);
  return Math.hypot(a - x, b - z) < 1;
};
