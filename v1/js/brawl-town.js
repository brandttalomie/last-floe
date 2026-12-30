// What makes each place look like itself: ships, containers, labs, inns and stalls, the things in the middle of the map,
// the rides, thin ice, planks and ladders. Pictures only. Where everything stands comes from brawl-lands.js.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { stand, track3 } from './batch.js';
import { paint, M } from './brawl-kit.js';
import { LAND, WALLH, RH, SILL, turn, along, into, offPath, stack } from './brawl-maps.js';
import { SPOTS } from './brawl-lands.js';
import { cat, holeOpen, isDark } from './brawl-ride.js';
import { ink } from './look.js';
import { puff } from './world.js';
const { sin, cos, min, max, abs, hypot, atan2, PI } = Math;
const bx = (c, w, h, d, x, y, z, rz = 0, ry = 0) => paint(new T.BoxGeometry(w, h, d).rotateZ(rz).rotateY(ry).translate(x, y, z), c),
  ob = (c, r, x, y, z, a = 1, b = 1, d = 1) => paint(new T.SphereGeometry(r, 16, 12).scale(a, b, d).translate(x, y, z), c),
  up = (c, r, l, x, y, z, q = r, n = 14) => paint(new T.CylinderGeometry(q, r, l, n).translate(x, y, z), c),
  tor = (c, r, q, x, y, z, flat = true, n = 26) =>
    paint((flat ? new T.TorusGeometry(r, q, 8, n).rotateX(PI / 2) : new T.TorusGeometry(r, q, 8, n)).translate(x, y, z), c),
  // a bar from one spot to another
  bar = (c, r, a, b, n = 6) => {
    const A = new T.Vector3(...a),
      B = new T.Vector3(...b),
      l = A.distanceTo(B),
      g = new T.CylinderGeometry(r, r, l, n).translate(0, l / 2, 0);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize()));
    return paint(g.translate(...a), c);
  };
const flatG = L => mergeGeometries(L.map(g => (g.index ? g.toNonIndexed() : g)));
const lampM = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
// ---- how the ground is coloured in each place: snow, its shade, rock at the edge, and spots of something else ------------------
export const DYE = {
  valley: { snow: '#f2f7fb', shade: '#d3e4f0', rock: '#6d7f8f', hill: 1 },
  harbor: {
    snow: '#a9dcee',
    shade: '#7cc0dd',
    rock: '#5b7284',
    hill: 0.45,
    spot(x, z) {
      // snow has blown over parts of the ice
      const n = sin(x * 0.21 + 2) * sin(z * 0.17 + 1) + 0.6 * sin(x * 0.47 - z * 0.33);
      return n > 0.1 ? ['#eef7fb', min(1, (n - 0.1) * 2.6)] : sin(x * 0.9 + z * 1.3) * sin(z * 0.6 - x) > 0.93 ? ['#f4fbfe', 0.6] : null;
    },
  },
  station: {
    snow: '#eef3f7',
    shade: '#cfdde8',
    rock: '#71808d',
    hill: 0.7,
    spot(x, z) {
      const d = abs(hypot(x, z) - 20.5);
      return d < 1.7 ? ['#b7c8d6', 0.75 * (1 - max(0, d - 0.9) / 0.8)] : hypot(x, z) < 5.5 ? ['#8b99a6', 0.55] : null;
    },
  },
  village: {
    snow: '#f3f1f0',
    shade: '#d9dcea',
    rock: '#7a7386',
    hill: 0.8,
    spot(x, z) {
      const r = hypot(x, z),
        lane = min(abs(abs(x) - 20), 9);
      return r < 13.4 ? ['#c4ab95', 0.62 * min(1, (13.4 - r) / 1.5)] : lane < 1.5 && abs(z) < 34 ? ['#cbb6a2', 0.5 * (1 - lane / 1.5)] : null;
    },
  },
};
// The new village: the same colours, but the paving follows the streets.
DYE.village2 = {
  ...DYE.village,
  spot(x, z) {
    const r = hypot(x, z),
      d = min(...SPOTS.village2.roads.map((q, i) => offPath(q, x, z) - (i ? 0.2 : 0.9)));
    return r < 13.4 ? ['#c4ab95', 0.62 * min(1, (13.4 - r) / 1.5)] : d < 1.4 ? ['#cbb6a2', 0.55 * min(1, 1.4 - max(0, d))] : null;
  },
};
const paved = (id, wide, c, k) => (x, z) => {
  const d = min(...SPOTS[id].roads.map((q, i) => offPath(q, x, z) - (i ? 0.2 : wide)));
  return d < 1.4 ? [c, k * min(1, 1.4 - max(0, d))] : null;
};
DYE.harbor2 = DYE.harbor;
DYE.station2 = { ...DYE.station, spot: (x, z) => (hypot(x, z) < 5.5 ? ['#8b99a6', 0.55] : paved('station2', 0.9, '#b7c8d6', 0.7)(x, z)) };
DYE.valley2 = { ...DYE.valley, spot: paved('valley2', 0.6, '#cfc4b4', 0.4) };
// ---- buildings with flat roofs ----------------------------------------------------------------------------------------------------
const BOX = ['#c8432b', '#2b78b5', '#e09a26', '#2f8f6b', '#7f8c96', '#8a4fa3'],
  INN = ['#f1e4cf', '#e9d3c0', '#f3ead9', '#dfe3e0', '#f0d9c4'],
  CLOTH = ['#d8321e', '#2f7db8', '#1fa574', '#e09a26'];
export const flatKind = k => !['cabin', 'lodge', 'shed'].includes(k);
// a ship's bow, raised, so that you can walk under it
function bowOf(R, h, hue, top, l) {
  const P = [],
    H0 = 0.95,
    H1 = top + 0.75,
    a = h.hu + 0.1,
    z = l / 2,
    tri = (...v) => P.push(...v.flat());
  const A = [a, H1 - 0.35, -z],
    B = [a, H1 - 0.35, z],
    T1 = [a + 3.3, H1 + 0.35, 0],
    A0 = [a, H0, -z * 0.72],
    B0 = [a, H0, z * 0.72],
    T0 = [a + 1.7, H0 + 0.35, 0];
  tri(A, T1, T0);
  tri(A, T0, A0);
  tri(B, T0, T1);
  tri(B, B0, T0);
  tri(A, B, T1);
  tri(A0, T0, B0);
  tri(A, A0, B0);
  tri(A, B0, B);
  const bow = new T.BufferGeometry();
  bow.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  bow.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array((P.length / 3) * 2), 2));
  bow.computeVertexNormals();
  R.push(
    paint(bow, hue[0]),
    bar('#f4f1e8', 0.07, [a, H1 - 0.3, z], T1),
    bar('#f4f1e8', 0.07, [a, H1 - 0.3, -z], T1),
    bar('#7d4a22', 0.07, T1, [a + 5, H1 + 1, 0]),
  );
  for (const q of [-1, 1])
    R.push(
      paint(new T.ConeGeometry(0.05, 0.7, 6).rotateX(PI).translate(a + 0.9, H0 - 0.1, q * 0.9), '#dff4fb'),
      paint(new T.ConeGeometry(0.06, 0.95, 6).rotateX(PI).translate(a + 1.5, H0 + 0.05, q * 0.4), '#dff4fb'),
    );
}
export function shell(h, wallM, n) {
  const g = new T.Group(),
    k = h.kind,
    W = [],
    F = [],
    R = [],
    hue =
      k === 'container'
        ? h.P.hue || [BOX[n % 6], '#ffffff']
        : k === 'hull'
          ? h.P.hue || ['#27415c', '#c8432b']
          : k === 'lab'
            ? h.P.hue || ['#eef3f6', '#ff7a2f']
            : k === 'tunnel'
              ? ['#a9bfce', '#5f7688']
              : k === 'inn' || k === 'log' || k === 'plane'
                ? h.P.hue || [INN[n % 5], '#5d3a28']
                : ['#a8672f', '#7d4a22'],
    turned = (b, G) => (b.t ? G.rotateY(PI / 2) : G).translate(b.u, 0, b.w);
  const dark = new T.Color(hue[0]).multiplyScalar(0.8);
  for (const b of h.walls) {
    const w = b.hu * 2;
    if (b.open) {
      W.push(turned(b, bx(hue[0], w, SILL, 0.24, 0, SILL / 2, 0)), turned(b, bx(hue[0], w, 0.42, 0.24, 0, 1.89, 0)));
      W.push(
        turned(b, bx(k === 'inn' || k === 'stall' || k === 'log' ? '#5d3a28' : '#f4f8fa', w + 0.14, 0.09, 0.34, 0, SILL, 0)),
        turned(b, bx(k === 'inn' || k === 'log' ? '#5d3a28' : '#f4f8fa', w + 0.14, 0.09, 0.34, 0, 1.66, 0)),
      );
      continue;
    }
    W.push(turned(b, bx(hue[0], w + 0.02, WALLH, 0.24, 0, WALLH / 2, 0)));
    if (k === 'container') for (let x = -b.hu + 0.22; x < b.hu; x += 0.44) W.push(turned(b, bx(dark, 0.18, WALLH - 0.2, 0.32, x, WALLH / 2, 0)));
    if (k === 'hull')
      W.push(
        turned(b, bx(hue[1], w + 0.06, 0.42, 0.3, 0, 0.2, 0)),
        turned(b, bx('#f4f1e8', w + 0.06, 0.1, 0.3, 0, 0.5, 0)),
        turned(b, bx('#1c3047', w + 0.06, 0.07, 0.29, 0, 1.2, 0)),
      );
    if (k === 'lab') W.push(turned(b, bx(hue[1], w + 0.04, 0.2, 0.28, 0, 1.72, 0)), turned(b, bx('#5f7688', w + 0.04, 0.16, 0.28, 0, 0.08, 0)));
    if (k === 'tunnel') for (let x = -b.hu + 0.4; x < b.hu; x += 0.9) W.push(turned(b, bx(hue[1], 0.14, WALLH, 0.34, x, WALLH / 2, 0)));
    if (k === 'inn') {
      W.push(
        turned(b, bx(hue[1], w + 0.04, 0.14, 0.31, 0, 0.07, 0)),
        turned(b, bx(hue[1], w + 0.04, 0.14, 0.31, 0, 1.1, 0)),
        turned(b, bx(hue[1], w + 0.04, 0.14, 0.31, 0, 2.02, 0)),
      );
      for (const x of w > 1.2 ? [-b.hu + 0.07, 0, b.hu - 0.07] : [0]) W.push(turned(b, bx(hue[1], 0.13, WALLH, 0.31, x, WALLH / 2, 0)));
    }
    if (k === 'log')
      for (let y = 0.15; y < WALLH; y += 0.3)
        W.push(turned(b, bx(y % 0.6 < 0.3 ? hue[1] : hue[0], w + 0.04, 0.27, 0.3 + (y % 0.6 < 0.3 ? 0.04 : 0), 0, y, 0)));
    if (k === 'plane') W.push(turned(b, bx(hue[1], w + 0.04, 0.34, 0.28, 0, 0.42, 0)), turned(b, bx('#c9d3da', w + 0.04, 0.05, 0.27, 0, 1.75, 0)));
    if (k === 'stall')
      for (let y = 0.2; y < WALLH; y += 0.42) W.push(turned(b, bx(y % 0.84 < 0.42 ? hue[1] : '#b97a3f', w + 0.04, 0.38, 0.28, 0, y, 0)));
  }
  for (const d of h.doors) {
    const b = { u: d[4], w: d[5], t: d[6] },
      c =
        k === 'lab'
          ? '#ff7a2f'
          : k === 'tunnel'
            ? '#5f7688'
            : k === 'hull'
              ? '#f4f1e8'
              : k === 'container'
                ? '#f4f1e8'
                : k === 'plane'
                  ? '#7f8c96'
                  : '#5d3a28';
    if (d[8] === 'none') continue; // the part next door has the wall
    W.push(turned(b, bx(c, d[7] * 2 + 0.2, 0.2, 0.36, 0, 2, 0)));
    for (const q of [-1, 1]) W.push(turned(b, bx(c, 0.13, 1.95, 0.38, q * (d[7] + 0.03), 0.97, 0)));
  }
  const fl = {
      container: ['#8a6d4c', '#7b6043'],
      hull: ['#a9773f', '#996934'],
      lab: ['#b9c7d1', '#aab9c5'],
      tunnel: ['#8fa2b0', '#8296a4'],
      inn: ['#a8683d', '#985c34'],
      stall: ['#b98a5a', '#ad7e50'],
      log: ['#a8743f', '#9a6836'],
      plane: ['#8f9ca6', '#84919b'],
    }[k],
    m = Math.round(h.hu * (k === 'lab' || k === 'tunnel' ? 0.9 : 2));
  for (let i = 0; i < m; i++) F.push(bx(fl[i % 2], (h.hu * 2) / m - 0.02, 0.04, h.hw * 2 - 0.1, -h.hu + ((i + 0.5) * h.hu * 2) / m, 0.02, 0));
  if (k === 'inn' && !(h.P.gaps?.length > 0))
    F.push(bx('#b3342a', 2.6, 0.02, 1.8, 0.2, 0.055, 0), bx('#f0c25a', 2.1, 0.02, 1.3, 0.2, 0.062, 0), bx('#b3342a', 1.6, 0.02, 0.8, 0.2, 0.069, 0));
  if (k === 'lab' && h.P.sign !== false && !(h.P.gaps?.length > 0))
    F.push(
      bx('#7f93a3', 1.7, 0.72, 0.6, -2.6, 0.36, 0.2),
      bx('#26343f', 1.5, 0.5, 0.08, -2.6, 0.98, 0.1),
      bx('#7be8ff', 1.3, 0.36, 0.02, -2.6, 0.98, 0.15),
    );
  // the roof: something to stand on
  const w = h.hu * 2 + 0.3,
    l = h.hw * 2 + 0.3,
    top = RH - 0.02,
    slab = c => R.push(bx(c, w, 0.2, l, 0, top - 0.1, 0));
  if (k === 'container') {
    slab(dark);
    for (let x = -h.hu + 0.3; x < h.hu; x += 0.6) R.push(bx(hue[0], 0.34, 0.03, l - 0.3, x, top + 0.012, 0));
    R.push(ob('#f6fafd', 0.8, h.hu * 0.45, top, -h.hw * 0.3, 1.5, 0.12, 0.8));
  } else if (k === 'hull') {
    slab('#8a5b2c');
    for (let i = 0, n = 9; i < n; i++) R.push(bx(i % 2 ? '#b98448' : '#a9773f', w, 0.03, l / n - 0.03, 0, top + 0.012, -l / 2 + ((i + 0.5) * l) / n));
    // rail posts, a mast with its sail tied up, and a raised bow you can walk under
    for (const q of [-1, 1]) {
      for (let x = -h.hu + 0.2; x <= h.hu; x += 1.95) R.push(bx('#f4f1e8', 0.09, 0.42, 0.09, x, top + 0.2, q * (l / 2 - 0.06)));
      R.push(bx('#c8432b', w, 0.07, 0.1, 0, top + 0.43, q * (l / 2 - 0.06)));
    }
    for (const [x, H] of h.P.masts || [])
      R.push(
        up('#7d4a22', 0.13, H, x, top + H / 2, 0, 0.08),
        bar('#7d4a22', 0.07, [x, top + H * 0.72, -1.9], [x, top + H * 0.72, 1.9]),
        ob('#f7f3e6', 0.22, x, top + H * 0.72 - 0.18, 0, 1, 1, 8),
        tor('#c8432b', 0.13, 0.05, x, top + H * 0.9, 0),
        bar('#46525c', 0.018, [x, top + H * 0.95, 0], [x - 2.4, top + 0.4, 2.6]),
        bar('#46525c', 0.018, [x, top + H * 0.95, 0], [x - 2.4, top + 0.4, -2.6]),
      );
    if (h.P.bow) bowOf(R, h, hue, top, l);
  } else if (k === 'lab') {
    slab('#dfe8ee');
    R.push(bx('#ff7a2f', w + 0.04, 0.09, l + 0.04, 0, top - 0.16, 0), bx('#f6fafd', w - 0.8, 0.04, l - 0.8, 0, top + 0.01, 0));
    if (h.P.sign !== false)
      for (const x of [-2.9, -1.5])
        R.push(
          bx('#23405a', 1.2, 0.05, 1.7, x, top + 0.05, -1.4),
          bx('#5c9ac4', 1.05, 0.055, 0.07, x, top + 0.055, -1.4),
          bx('#5c9ac4', 0.07, 0.055, 1.5, x, top + 0.055, -1.4),
        );
    R.push(
      up('#8fa2b0', 0.05, 2.2, 4.3, top + 1.1, -2.9),
      up('#8fa2b0', 0.035, 1.3, 4.6, top + 0.65, -2.7),
      ob('#ff4a36', 0.09, 4.3, top + 2.25, -2.9),
      paint(new T.SphereGeometry(0.6, 16, 8, 0, 2 * PI, 0, 1).rotateX(PI + 0.8).translate(3.4, top + 0.85, 2.7), '#eef3f6'),
      up('#8fa2b0', 0.06, 0.5, 3.4, top + 0.25, 2.7),
    );
  } else if (k === 'tunnel') {
    slab('#93aabb');
    for (let x = -h.hu + 0.3; x < h.hu; x += 0.9) R.push(bx('#5f7688', 0.14, 0.05, l + 0.06, x, top + 0.005, 0));
    R.push(ob('#f6fafd', 0.7, -h.hu * 0.4, top, h.hw * 0.4, 2, 0.12, 0.8));
  } else if (k === 'log') {
    slab('#5d3a28');
    R.push(bx('#f4f9fc', w - 0.5, 0.05, l - 0.5, 0, top + 0.01, 0));
  } else if (k === 'plane') {
    // the top of a cargo plane: rounded sides, ribs and a stripe
    slab(hue[0]);
    for (const q of [-1, 1])
      R.push(paint(new T.CylinderGeometry(0.3, 0.3, w, 10).rotateZ(PI / 2).translate(0, top - 0.2, q * (l / 2 - 0.12)), hue[0]));
    for (let x = -h.hu + 0.4; x < h.hu; x += 1.5) R.push(bx('#c9d3da', 0.07, 0.03, l - 0.4, x, top + 0.012, 0));
    R.push(bx(hue[1], w, 0.03, 0.5, 0, top + 0.016, 0));
  } else if (k === 'inn') {
    slab(hue[1]);
    R.push(bx('#c9b7a4', w - 0.5, 0.03, l - 0.5, 0, top + 0.008, 0));
    // snow along the edges, open at the corners where planks and ladders come up
    if (!h.P.joins) for (const q of [-1, 1]) R.push(bx('#ffffff', w - 2.6, 0.13, 0.26, 0, top + 0.05, q * (l / 2 - 0.08)));
    if (h.P.sign !== false)
      R.push(
        bx(hue[1], 0.9, 0.5, 0.12, 1.7, 1.2, h.hw + 0.55),
        bx(['#d8321e', '#2f7db8', '#1fa574', '#e09a26', '#8a4fa3'][n % 5], 0.74, 0.36, 0.13, 1.7, 1.2, h.hw + 0.56),
        bar(hue[1], 0.04, [1.7, 1.5, h.hw], [1.7, 1.5, h.hw + 0.6]),
      );
  } else {
    // a striped awning
    const c = CLOTH[n % 4];
    slab('#7d4a22');
    for (let i = 0; i < 9; i++)
      R.push(
        bx(i % 2 ? '#fdfdf9' : c, w / 9 + 0.005, 0.05, l + 0.5, -w / 2 + ((i + 0.5) * w) / 9, top, 0),
        bx(i % 2 ? '#fdfdf9' : c, w / 9 + 0.005, 0.3, 0.05, -w / 2 + ((i + 0.5) * w) / 9, top - 0.16, l / 2 + 0.24),
      );
  }
  const add = (L, mat, cast = true) => {
    const o = new T.Mesh(flatG(L), mat);
    o.castShadow = cast;
    o.receiveShadow = true;
    g.add(cast ? ink(o) : o);
    return o;
  };
  g.walls = add(W, wallM);
  add(F, M.prop, false);
  g.roof = add(R, wallM);
  const lid = new T.Mesh(
    new T.PlaneGeometry(h.hu * 2, h.hw * 2).rotateX(PI / 2).translate(0, WALLH + 0.02, 0),
    new T.MeshBasicMaterial({ color: { lab: '#9fb2bf', tunnel: '#7f93a2', plane: '#8f9ca6', hull: '#7a5630' }[k] || '#7d5f45' }),
  );
  lid.visible = false;
  g.add((g.lid = lid));
  // lamps: outside at night, and a warm one within
  const L = [];
  if (k === 'inn' || k === 'stall')
    for (let x = -h.hu + 0.6; x <= h.hu; x += k === 'inn' ? 1.9 : 1.25)
      !(h.P.sides?.front || []).some(q => q[2] === 'none' && abs(q[0] - x) < q[1]) &&
        L.push(ob(['#ffb13d', '#ff7a4a', '#ffd76a'][Math.round(x * 3 + 90) % 3], 0.15, x, 1.86, h.hw + 0.36, 1, 1.25, 1));
  if (k === 'lab' && !h.P.sides) L.push(bx('#ffe9a8', 0.5, 0.1, 0.08, 0, 1.96, h.hw + 0.22), bx('#ffe9a8', 0.5, 0.1, 0.08, -2.6, 1.96, -h.hw - 0.22));
  if (k === 'hull' && h.P.bow) L.push(ob('#ffd76a', 0.13, h.hu + 1.9, 2.5, 0));
  if (k === 'hull' && !h.P.joins) L.push(ob('#ffd76a', 0.13, -h.hu - 0.1, 1.9, h.hw));
  if (L.length) {
    const o = new T.Mesh(flatG(L), lampM);
    g.add(o);
    g.lamps = o;
  }
  g.position.set(h.x, 0, h.z);
  g.rotation.y = h.a;
  g.k = 1;
  if (h.ladder) {
    const { at, a } = h.ladder,
      q = new T.Mesh(ladderG, M.prop);
    q.castShadow = true;
    const [u, w] = into(h, ...at);
    q.position.set(u, 0, w);
    q.rotation.y = a - h.a;
    g.add(ink(q));
  }
  return g;
}
const ladderG = flatG([
  ...[-1, 1].map(s => bx('#c79a68', 0.07, 2.75, 0.07, s * 0.27, 1.37, 0)),
  ...[0, 1, 2, 3, 4, 5, 6].map(i => bx('#e0b985', 0.54, 0.06, 0.07, 0, 0.28 + i * 0.36, 0)),
]);
// ---- hiding places that belong to these maps ---------------------------------------------------------------------------------------
export const NOOKS = {
  hole: flatG([
    paint(new T.CircleGeometry(0.78, 26).rotateX(-PI / 2).translate(0, 0.012, 0), '#0c3a5c'),
    paint(new T.RingGeometry(0.5, 0.56, 26).rotateX(-PI / 2).translate(0.05, 0.016, 0), '#2f7fae'),
    paint(
      new T.TorusGeometry(0.88, 0.15, 8, 26)
        .rotateX(PI / 2)
        .scale(1, 0.8, 1)
        .translate(0, 0.02, 0),
      '#f6fbfe',
    ),
    ...[0, 1, 2, 3, 4].map(i => ob('#d5f0fa', 0.17, cos(i * 1.35) * 0.95, 0.06, sin(i * 1.35) * 0.95, 1.2, 0.8, 1)),
  ]),
  vent: flatG([
    bx('#7f93a3', 1.26, 0.2, 1.26, 0, 0.1, 0),
    bx('#1c262e', 1.02, 0.02, 1.02, 0, 0.205, 0),
    ...[-0.38, -0.19, 0, 0.19, 0.38].map(z => bx('#ffc51f', 1.04, 0.05, 0.08, 0, 0.23, z)),
    ...[-1, 1].flatMap(a => [-1, 1].map(b => up('#5f7688', 0.06, 0.06, a * 0.56, 0.22, b * 0.56))),
  ]),
  chimney: flatG([
    bx('#a14b36', 1.16, 0.85, 1.16, 0, 0.42, 0),
    ...[0.18, 0.42, 0.66].map(y => bx('#833a29', 1.19, 0.04, 1.19, 0, y, 0)),
    bx('#d9cbbd', 1.36, 0.16, 1.36, 0, 0.92, 0),
    bx('#1c1512', 0.8, 0.03, 0.8, 0, 1.0, 0),
    ob('#ffffff', 0.35, -0.45, 1.02, 0.42, 1.3, 0.35, 0.9),
  ]),
  hearth: flatG([
    bx('#a14b36', 1.5, 1.7, 0.5, 0, 0.85, -0.3),
    bx('#833a29', 0.3, 1.1, 0.8, -0.62, 0.55, 0.05),
    bx('#833a29', 0.3, 1.1, 0.8, 0.62, 0.55, 0.05),
    bx('#d9cbbd', 1.7, 0.14, 0.95, 0, 1.17, 0),
    bx('#1c1512', 0.94, 1.05, 0.06, 0, 0.54, -0.03),
    ...[-0.15, 0.15].map(x =>
      paint(
        new T.CylinderGeometry(0.09, 0.09, 0.7, 8)
          .rotateZ(PI / 2)
          .rotateY(x * 2)
          .translate(x, 0.1, 0.22),
        '#6d4a2c',
      ),
    ),
  ]),
};
// ---- the middle of each map, and what stands around ---------------------------------------------------------------------------------
const lantern = (x, y, z, c = '#ffb13d', r = 0.2) => ob(c, r, x, y, z, 1, 1.25, 1);
let S = null; // what is on show now
export function scenery(G, wallM) {
  const plan = SPOTS[LAND.id],
    id = plan.like || LAND.id, // a new version of a place is dressed like the old one
    L = [],
    Li = [];
  S = { ice: [], cars: [], id, G };
  const add = (g, mat = wallM, cast = true) => {
    const o = new T.Mesh(g, mat);
    o.castShadow = o.receiveShadow = cast;
    G.add(cast ? ink(o) : o);
    return o;
  };
  if (id === 'harbor') {
    // a bell buoy caught by the ice, and two bollards
    L.push(
      up('#d8321e', 1.45, 0.7, 0, 0.35, 0, 1.3, 22),
      tor('#fdfdf9', 1.38, 0.12, 0, 0.5, 0),
      up('#fdfdf9', 1, 0.6, 0, 0.95, 0, 0.75, 20),
      up('#d8321e', 0.74, 0.6, 0, 1.55, 0, 0.5, 20),
    );
    for (const a of [0, 1, 2, 3])
      L.push(bar('#3a4a57', 0.05, [cos(a * 1.571) * 0.55, 1.7, sin(a * 1.571) * 0.55], [cos(a * 1.571) * 0.2, 3, sin(a * 1.571) * 0.2]));
    L.push(paint(new T.CylinderGeometry(0.13, 0.3, 0.42, 14).translate(0, 2.3, 0), '#e8b33a'));
    Li.push(ob('#ffdf6b', 0.24, 0, 3.12, 0));
    for (const [x, z] of [
      [2.6, 3.4],
      [-3.2, -2.6],
    ])
      L.push(
        up('#2c3a45', 0.55, 0.6, x, 0.3, z, 0.45),
        up('#3c4e5c', 0.72, 0.18, x, 0.68, z, 0.66),
        tor('#c79a68', 0.6, 0.12, x, 0.18, z),
        tor('#c79a68', 0.55, 0.12, x, 0.36, z),
      );
    const [x, z] = plan.crane || [16.5, 23.3];
    // the crane: a tower, and an arm that swings after whoever hangs from it
    for (const a of [-1, 1]) for (const b of [-1, 1]) L.push(bar('#e8a21c', 0.09, [x + a * 0.55, 0, z + b * 0.55], [x + a * 0.4, 9.3, z + b * 0.4]));
    for (let y = 0.4; y < 9; y += 1.45)
      for (const a of [-1, 1])
        L.push(
          bar('#c98412', 0.05, [x + a * 0.52, y, z - 0.5], [x + a * 0.5, y + 1.4, z + 0.5]),
          bar('#c98412', 0.05, [x - 0.5, y, z + a * 0.52], [x + 0.5, y + 1.4, z + a * 0.5]),
        );
    L.push(bx('#5d6b76', 2, 0.35, 2, x, 0.17, z));
    const A = [bx('#e8a21c', 1.3, 1.1, 1.3, 0, 0.1, 0), bx('#23394a', 1, 0.5, 0.1, 0, 0.2, 0.66), bx('#7f8c96', 1.1, 0.9, 1.1, 0, 0.3, -5.4)];
    for (const q of [-1, 1]) A.push(bar('#e8a21c', 0.07, [q * 0.28, 0.75, -6], [q * 0.28, 0.75, 42]));
    A.push(bar('#e8a21c', 0.06, [0, 1.35, -4], [0, 1.35, 40]));
    for (let u = -4; u < 40; u += 2)
      A.push(
        bar('#c98412', 0.035, [-0.28, 0.75, u], [0, 1.35, u + 1]),
        bar('#c98412', 0.035, [0.28, 0.75, u], [0, 1.35, u + 1]),
        bar('#c98412', 0.035, [-0.28, 0.75, u], [0.28, 0.75, u + 2]),
      );
    S.arm = add(flatG(A));
    S.arm.position.set(x, 9.3, z);
    S.arm.frustumCulled = false;
    S.rope = track3(stand(ropeG, M.prop, { cast: true }));
    S.hook = track3(stand(hookG, M.prop, { cast: true }));
  }
  if (id === 'station') {
    // the drill
    for (const a of [0, 1, 2, 3]) {
      const c = cos(a * 1.571 + 0.785),
        d = sin(a * 1.571 + 0.785);
      L.push(bar('#ff7a2f', 0.11, [c * 1.7, 0, d * 1.7], [c * 0.35, 6.2, d * 0.35]));
      for (const y of [1.3, 2.9, 4.4]) {
        const k = 1.7 - (1.35 * y) / 6.2,
          c2 = cos((a + 1) * 1.571 + 0.785),
          d2 = sin((a + 1) * 1.571 + 0.785);
        L.push(bar('#fdfdf9', 0.06, [c * k, y, d * k], [c2 * k, y, d2 * k]));
      }
    }
    L.push(bx('#5f7688', 1.1, 0.3, 1.1, 0, 6.3, 0), up('#46525c', 1.15, 0.28, 0, 0.14, 0, 1.05, 20));
    Li.push(ob('#ff4a36', 0.2, 0, 6.65, 0));
    S.drill = track3(stand(drillG, M.steel, { cast: true }));
    for (const [x, z] of [
      [3.4, -2.6],
      [-3.4, 2.8],
    ])
      L.push(
        up('#2b78b5', 0.5, 1.15, x, 0.57, z, 0.5, 18),
        tor('#1d5a8c', 0.5, 0.04, x, 0.25, z),
        tor('#1d5a8c', 0.5, 0.04, x, 0.9, z),
        up('#ffc51f', 0.12, 0.1, x + 0.15, 1.18, z),
      );
    // the switch
    const [bx0, bz] = LAND.button;
    L.push(bx('#46525c', 0.5, 1.25, 0.24, bx0, 0.62, bz - 0.1), bx('#ffc51f', 0.62, 0.62, 0.14, bx0, 1.35, bz - 0.1));
    S.lever = track3(stand(leverG, M.prop, { cast: true }));
    S.lever.position.set(bx0, 1.35, bz);
    S.cat = track3(stand(catG(), M.prop, { cast: true, receive: true }));
    S.beam = track3(stand(catLampG, lampM));
    // flags along the snowcat's round, and pipes from lab to lab
    for (let i = 0; i < (plan.like ? 0 : 24); i++) {
      const a = (i / 24) * 2 * PI + 0.1,
        x = cos(a) * 23.4,
        z = sin(a) * 23.4,
        hits = (X, Z, q) => hypot(X - x, Z - z) < q;
      if (
        LAND.houses.some(h => hits(h.x, h.z, h.r + 0.9)) ||
        LAND.hides.some(h => hits(h[0], h[1], 1.7)) ||
        LAND.trees.some(q => hits(q[0], q[1], (q[2] || 0.6) + 0.8)) ||
        LAND.loot.some(q => hits(q[0], q[1], 1.2))
      )
        continue;
      // a pennant, blown along the way the snowcat goes round
      const g = new T.PlaneGeometry(0.62, 0.34, 8, 1).translate(0.31, 0, 0),
        p = g.attributes.position;
      for (let n = 0; n < p.count; n++) {
        const u = p.getX(n) / 0.62;
        p.setXYZ(n, p.getX(n), p.getY(n) * (1 - 0.85 * u) - 0.05 * u, 0.06 * sin(u * 6 + i) * u);
      }
      const back = g.clone(),
        ix = back.index.array;
      for (let n = 0; n < ix.length; n += 3) [ix[n], ix[n + 1]] = [ix[n + 1], ix[n]];
      for (const f of [g, back]) {
        f.computeVertexNormals();
        L.push(paint(f.rotateY(-a - PI / 2).translate(x, 1.2, z), i % 2 ? '#ff7a2f' : '#ffc51f'));
      }
      L.push(up('#46525c', 0.035, 1.45, x, 0.72, z), ob('#fdfdf9', 0.06, x, 1.47, z));
    }
  }
  if (id === 'village') {
    // a tree full of lanterns
    L.push(up('#6d4a2c', 0.42, 1.2, 0, 0.6, 0, 0.3), up('#a14b36', 1.5, 0.42, 0, 0.21, 0, 1.5, 24), up('#ffffff', 1.38, 0.06, 0, 0.44, 0, 1.38, 24));
    for (let i = 0; i < 5; i++) {
      const r = 1.75 - i * 0.33,
        y = 1.55 + i * 0.86;
      L.push(
        paint(new T.ConeGeometry(r, 1.35, 14).translate(0, y, 0), i % 2 ? '#2f6b49' : '#275c40'),
        paint(new T.ConeGeometry(r * 0.62, 0.8, 14).translate(0, y + 0.3, 0), '#f4f9fc'),
      );
      for (let n = 0; n < 7 - i; n++) {
        const a = (n / (7 - i)) * 2 * PI + i;
        Li.push(lantern(cos(a) * r * 0.93, y - 0.62, sin(a) * r * 0.93, ['#ffb13d', '#ff6a4a', '#ffe07a', '#7fe0ff'][(n + i) % 4], 0.15));
      }
    }
    Li.push(ob('#ffe07a', 0.3, 0, 6.05, 0));
    for (const [x, z] of [
      [3.6, 3.4],
      [-3.6, -3.4],
    ]) {
      L.push(
        bx('#8d8791', 0.9, 0.25, 0.9, x, 0.12, z),
        up('#a39da8', 0.24, 0.9, x, 0.7, z),
        bx('#8d8791', 0.72, 0.5, 0.72, x, 1.38, z),
        paint(new T.ConeGeometry(0.72, 0.45, 4).rotateY(0.785).translate(x, 1.84, z), '#ffffff'),
      );
      Li.push(bx('#ffcf6a', 0.74, 0.3, 0.4, x, 1.38, z), bx('#ffcf6a', 0.4, 0.3, 0.74, x, 1.38, z));
    }
    // strings of lights over the square
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 2 * PI + 0.39,
        X = cos(a) * 16.6,
        Z = sin(a) * 16.6;
      if (LAND.houses.some(h => into(h, X, Z).every((v, q) => abs(v) < (q ? h.hw : h.hu) + 0.7))) continue;
      L.push(up('#5d3a28', 0.09, 3.6, X, 1.8, Z, 0.06));
      for (let u = 1; u < 9; u++) {
        const f = u / 9,
          p = [X * (1 - f * 0.92), 3.5 + 1.6 * f - 1.5 * sin(f * PI) * 0.6, Z * (1 - f * 0.92)];
        Li.push(lantern(...p, ['#ffb13d', '#ff6a4a', '#ffe07a'][(u + i) % 3], 0.13));
      }
      const pts = Array.from({ length: 9 }, (_, u) => [
        X * (1 - (u / 8) * 0.92),
        3.62 + 1.6 * (u / 8) - 0.9 * sin((u / 8) * PI),
        Z * (1 - (u / 8) * 0.92),
      ]);
      for (let u = 0; u < 8; u++) L.push(bar('#3a3140', 0.018, pts[u], pts[u + 1], 4));
    }
  }
  if (LAND.id === 'valley2') {
    // one of the plane's engines, nose down in the snow
    L.push(
      up('#dfe6ea', 0.95, 1.7, 0, 0.75, 0, 1.15, 22),
      tor('#46525c', 1.12, 0.12, 0, 1.6, 0),
      up('#23292f', 0.95, 0.05, 0, 1.6, 0, 0.95, 22),
      up('#d8321e', 1.02, 0.2, 0, 0.5, 0, 1.04, 22),
      ob('#8fa2b0', 0.26, 0, 1.68, 0),
    );
    for (let i = 0; i < 4; i++)
      L.push(bar('#46525c', 0.07, [0, 1.72, 0], [cos(i * 1.571 + 0.4) * 1.35, 1.85 + 0.12 * sin(i * 3), sin(i * 1.571 + 0.4) * 1.35]));
    for (const [x, z] of plan.core.slice(1)) L.push(bx('#c08a4e', 1, 0.9, 1, x, 0.45, z, 0, 0.5), bx('#8a5530', 1.05, 0.12, 1.05, x, 0.5, z, 0, 0.5));
  }
  // crates to duck behind
  for (const q of LAND.piles)
    stack(q).forEach(([x, z], i) => {
      const g = bx(i % 2 ? '#b97a3f' : '#c08a4e', 1.06, 1.08, 1.06, 0, 0.54, 0),
        bits = [
          g,
          bx('#8a5530', 1.12, 0.13, 1.12, 0, 0.09, 0),
          bx('#8a5530', 1.12, 0.13, 1.12, 0, 1.02, 0),
          ob('#f6fafd', 0.5, 0.05, 1.08, 0, 1, 0.2, 0.9),
        ];
      for (const o of bits) L.push(o.rotateY(q[2] + 0.06 * sin(i * 9 + x)).translate(x, 0, z));
    });
  // the frozen canal: a strip of bare blue ice with scratches along it
  if (LAND.lane) {
    const { pts, half } = LAND.lane,
      ice = [];
    pts.slice(1).forEach(([X, Z], i) => {
      const [x, z] = pts[i],
        l = hypot(X - x, Z - z),
        a = atan2(X - x, Z - z),
        put = (c, w, len, u, v, y) =>
          ice.push(
            paint(
              new T.PlaneGeometry(w, len)
                .rotateX(-PI / 2)
                .translate(u, y, v)
                .rotateY(a)
                .translate(x, 0, z),
              c,
            ),
          );
      put('#8fd0e8', half * 2, l, 0, l / 2, 0.03);
      ice.push(paint(new T.CircleGeometry(half, 24).rotateX(-PI / 2).translate(X, 0.03, Z), '#8fd0e8'));
      if (!i) ice.push(paint(new T.CircleGeometry(half, 24).rotateX(-PI / 2).translate(x, 0.03, z), '#8fd0e8'));
      for (let n = 0; n < l / 1.6; n++) put('#d9f3fb', 0.05, 1.1 + sin(n * 5) * 0.6, half * 0.8 * sin(n * 2.7 + i), 0.8 + n * 1.5, 0.036);
    });
    const o = new T.Mesh(flatG(ice), M.prop);
    o.receiveShadow = true;
    G.add(o);
  }
  // cables, pylons and grips
  LAND.rides.forEach((r, n) => {
    if (r.k !== 'lift' && r.k !== 'zip') return;
    const H = r.k === 'lift' ? 2.5 : 2.1,
      P = r.pts.map(([x, z, y]) => [x, y + H, z]);
    if (r.k === 'lift' && n % 2) return; // both ways hang from the same line
    for (let i = 1; i < P.length; i++) {
      if (r.k === 'zip' && i === P.length - 1) continue;
      L.push(bar('#2c3a45', 0.035, P[i - 1], P[i]));
    }
    if (r.k === 'lift') {
      for (const i of [0, 1, 2, 3]) {
        const [x, y, z] = P[i];
        L.push(
          bar('#5f7688', 0.14, [x - 1.5, 0, z], [x - 0.9, y + 0.25, z], 8),
          bar('#5f7688', 0.09, [x - 0.95, y + 0.2, z], [x, y + 0.1, z], 8),
          tor('#ffc51f', 0.32, 0.07, x, y, z),
        );
      }
      const [a, b] = [P[1], P[2]];
      for (const f of [0.33, 0.66]) {
        const z = a[2] + (b[2] - a[2]) * f,
          x = a[0] + (b[0] - a[0]) * f;
        L.push(
          bar('#5f7688', 0.12, [x - 1.4, 0, z], [x - 0.9, a[1] + 0.2, z], 8),
          bar('#5f7688', 0.08, [x - 0.95, a[1] + 0.15, z], [x, a[1] + 0.08, z], 8),
        );
      }
      for (let i = 0; i < 9; i++) S.cars.push({ r, u: i / 9, o: track3(stand(chairG, M.prop, { cast: true })) });
      for (const q of [r.pts[0], r.pts[3]])
        L.push(
          bx('#c79a68', 2, 0.1, 2, q[0], 0.05, q[1]),
          bx('#ffc51f', 2, 0.02, 0.2, q[0], 0.11, q[1] - 0.8),
          bx('#ffc51f', 2, 0.02, 0.2, q[0], 0.11, q[1] + 0.8),
        );
    } else {
      const [x, z, y] = r.pts[0],
        [X, , Z] = P[2];
      L.push(
        bar('#5d3a28', 0.1, [x - 0.8, y - 0.1, z], [P[1][0], P[1][1] + 0.1, P[1][2]], 8),
        bar('#5d3a28', 0.1, [x + 0.8, y - 0.1, z], [P[1][0], P[1][1] + 0.1, P[1][2]], 8),
        up('#5d3a28', 0.12, Math.max(1, P[2][1] + 0.2), X, P[2][1] / 2, Z),
      );
    }
  });
  S.grip = [0, 1, 2, 3].map(() => {
    const o = track3(stand(gripG, M.prop, { cast: true }));
    o.visible = false;
    return o;
  });
  // planks from roof to roof
  for (const t of LAND.tops) {
    if (!t.plank) continue;
    const A = LAND.houses[t.i],
      B = LAND.houses[t.j],
      ends = [A, B].map((h, q) => {
        // where the line between the two leaves this roof
        const o = q ? A : B;
        for (let u = 0; u <= 1; u += 0.02) {
          const [a, b] = into(h, h.x + (o.x - h.x) * u, h.z + (o.z - h.z) * u);
          if (abs(a) > h.hu || abs(b) > h.hw) return [h.x + (o.x - h.x) * (u - 0.06), h.z + (o.z - h.z) * (u - 0.06)];
        }
        return [h.x, h.z];
      }),
      l = hypot(ends[1][0] - ends[0][0], ends[1][1] - ends[0][1]);
    for (const q of [-0.3, 0, 0.3])
      L.push(
        paint(
          new T.BoxGeometry(l + (q ? 0.1 : -0.1), 0.09, 0.28)
            .translate(0, RH + 0.045, q)
            .rotateY(t.a)
            .translate((ends[0][0] + ends[1][0]) / 2, 0, (ends[0][1] + ends[1][1]) / 2),
          q ? '#c79a68' : '#b98a5a',
        ),
      );
  }
  if (L.length) {
    const o = add(flatG(L));
    o.frustumCulled = false;
  }
  if (Li.length) {
    const o = new T.Mesh(flatG(Li), lampM);
    G.add(o);
  }
  // hearth fires, always lit
  const fire = LAND.hides.filter(h => h[2] === 'hearth');
  if (fire.length) {
    const o = new T.Mesh(
      flatG(
        fire.flatMap(([x, z, , n]) => {
          const [u, w] = LAND.houses[n].P.hide.find(q => q[2] === 'hearth'),
            [X, Z] = turn(LAND.houses[n], u, w + 0.12);
          return [ob('#ff9a2e', 0.2, X, 0.3, Z, 1, 1.3, 0.8), ob('#ffe07a', 0.12, X, 0.27, Z, 1, 1.4, 1)];
        }),
      ),
      lampM,
    );
    G.add(o);
  }
  // thin ice
  for (const [x, z, r] of LAND.thin) {
    const g = new T.Group(),
      a = new T.Mesh(crackG, thinM),
      b = new T.Mesh(waterG, waterM);
    g.position.set(x, 0.013, z);
    g.scale.set(r, 1, r);
    g.rotation.y = x * 3;
    b.visible = false;
    g.add(a, b);
    G.add(g);
    S.ice.push({ a, b, x, z, r, k: 0 });
  }
  if (plan.lamps) S.night = 1;
}
const chairG = flatG([
    bar('#2c3a45', 0.035, [0, 2.5, 0], [0, 0.95, -0.36]),
    bx('#d8321e', 1.25, 0.09, 0.55, 0, 0, 0.02),
    bx('#d8321e', 1.25, 0.5, 0.08, 0, 0.35, -0.3),
    bar('#2c3a45', 0.03, [-0.6, 0, -0.3], [0, 0.98, -0.36]),
    bar('#2c3a45', 0.03, [0.6, 0, -0.3], [0, 0.98, -0.36]),
    tor('#ffc51f', 0.12, 0.05, 0, 2.5, 0, false, 14),
  ]),
  gripG = flatG([
    bar('#ffc51f', 0.05, [-0.34, 1.72, 0], [0.34, 1.72, 0], 8),
    bar('#2c3a45', 0.03, [-0.3, 1.72, 0], [0, 2.1, 0]),
    bar('#2c3a45', 0.03, [0.3, 1.72, 0], [0, 2.1, 0]),
    tor('#d8321e', 0.11, 0.05, 0, 2.12, 0, false, 14),
  ]),
  ropeG = up('#2c3a45', 0.035, 1, 0, 0.5, 0),
  hookG = flatG([
    bx('#e8a21c', 0.42, 0.34, 0.3, 0, 1.9, 0),
    paint(new T.TorusGeometry(0.2, 0.06, 8, 18, 4.4).rotateZ(-2.4).translate(0, 1.55, 0), '#46525c'),
  ]),
  drillG = flatG([
    up('#8fa2b0', 0.22, 5.4, 0, 3, 0, 0.22, 12),
    ...Array.from({ length: 13 }, (_, i) =>
      paint(
        new T.CylinderGeometry(0.42, 0.42, 0.07, 12)
          .rotateZ(0.32)
          .rotateY(i * 1.1)
          .translate(0, 0.45 + i * 0.2, 0),
        '#c9d6de',
      ),
    ),
  ]),
  leverG = flatG([bar('#d8d8d8', 0.05, [0, 0, 0], [0, 0.42, 0.18], 8), ob('#e0301e', 0.12, 0, 0.45, 0.2)]),
  catLampG = flatG([-1, 1].map(s => ob('#fff2bd', 0.17, s * 0.72, 0.95, 2.18))),
  thinM = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.92, depthWrite: false }),
  waterM = new T.MeshBasicMaterial({ vertexColors: true }),
  crackG = (() => {
    // a paler plate with lines running out from the middle
    const c = '#e9f8fd',
      L = [
        paint(new T.CircleGeometry(1, 30).rotateX(-PI / 2), '#4f9fc6'),
        paint(new T.RingGeometry(0.95, 1.03, 30).rotateX(-PI / 2).translate(0, 0.002, 0), c),
      ];
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9 + 0.3 * sin(i * 5);
      let p = [0, 0],
        d = a;
      for (let n = 0; n < 3; n++) {
        d = a + 0.55 * sin(i * 7 + n * 3);
        const l = 0.3 - 0.03 * n,
          q = [p[0] + cos(d) * l, p[1] + sin(d) * l];
        L.push(
          paint(
            new T.PlaneGeometry(l + 0.01, 0.035 - n * 0.008)
              .rotateX(-PI / 2)
              .rotateY(-d)
              .translate((p[0] + q[0]) / 2, 0.003, (p[1] + q[1]) / 2),
            c,
          ),
        );
        p = q;
      }
    }
    return flatG(L);
  })(),
  waterG = flatG([
    paint(new T.CircleGeometry(0.96, 30).rotateX(-PI / 2).translate(0, 0.004, 0), '#0c3a5c'),
    paint(new T.RingGeometry(0.5, 0.55, 30).rotateX(-PI / 2).translate(0, 0.006, 0), '#2f7fae'),
    ...[0, 1, 2, 3, 4, 5].map(i =>
      paint(
        new T.CircleGeometry(0.16 + 0.05 * sin(i * 3), 5)
          .rotateX(-PI / 2)
          .rotateY(i)
          .translate(cos(i * 1.1) * 0.72, 0.01, sin(i * 1.1) * 0.72),
        '#d5f0fa',
      ),
    ),
  ]);
let catGeo = null;
function catG() {
  if (catGeo) return catGeo;
  const L = [
    bx('#ff7a2f', 2.1, 0.75, 3.9, 0, 0.92, 0),
    bx('#ff7a2f', 1.9, 0.62, 1.3, 0, 1.5, 0.95),
    bx('#23394a', 1.7, 0.4, 0.06, 0, 1.52, 1.62),
    bx('#23394a', 1.94, 0.36, 0.9, 0, 1.52, 0.95),
    bx('#46525c', 2.16, 0.07, 2.1, 0, 1.32, -0.85),
    bx('#fdfdf9', 2.12, 0.16, 3.92, 0, 0.72, 0),
    bx('#ffc51f', 2.7, 0.75, 0.16, 0, 0.42, 2.42),
    bar('#46525c', 0.06, [-0.7, 0.6, 1.9], [-0.7, 0.45, 2.4]),
    bar('#46525c', 0.06, [0.7, 0.6, 1.9], [0.7, 0.45, 2.4]),
  ];
  for (const s of [-1, 1]) {
    L.push(bx('#23292f', 0.52, 0.55, 3.3, s * 1.12, 0.32, 0));
    for (const z of [-1.65, 1.65])
      L.push(paint(new T.CylinderGeometry(0.275, 0.275, 0.52, 14).rotateZ(PI / 2).translate(s * 1.12, 0.32, z), '#23292f'));
    for (const z of [-1.2, -0.4, 0.4, 1.2])
      L.push(paint(new T.CylinderGeometry(0.17, 0.17, 0.56, 12).rotateZ(PI / 2).translate(s * 1.12, 0.32, z), '#8fa2b0'));
    for (const z of [-1.8, 0.1]) L.push(bar('#fdfdf9', 0.04, [s * 1.02, 1.32, z], [s * 1.02, 1.72, z]));
    L.push(bar('#fdfdf9', 0.04, [s * 1.02, 1.72, -1.8], [s * 1.02, 1.72, 0.1]));
  }
  return (catGeo = flatG(L));
}
// Take away everything that is drawn through the shared pools (the rest goes with the ground it stands on).
export const props = () => (S ? [S.rope, S.hook, S.drill, S.lever, S.cat, S.beam, ...S.grip, ...S.cars.map(c => c.o)].filter(Boolean) : []);
const near = (me, x, z, r) => !me || hypot(x - me.x, z - me.z) < r;
export function townTick(s, t, dt, me, demo, low) {
  if (!S) return;
  const far = low ? 75 : 40;
  // whoever is up on a line: where they are, and on which
  const on = (k, d = 1) => s.P.filter(p => p.y > 0.25 && !p.dead && !p.out && LAND.rides.some(r => r.k === k && onLine(r, p, d)));
  if (S.cars.length)
    for (const c of S.cars) {
      const u = (c.u + t / 42) % 1,
        back = u > 0.5,
        [x, z, y, yaw] = along(c.r.pts, back ? 2 - u * 2 : u * 2);
      const taken = s.P.some(p => p.y > 0.25 && hypot(p.x - x, p.z - z) < 2);
      c.o.visible = near(me, x, z, far) && !taken;
      c.o.position.set(x + (back ? 0.9 : -0.1) * 0, y + 0.3, z);
      c.o.rotation.set(0, yaw + (back ? PI : 0), 0.05 * sin(t * 2 + c.u * 40));
    }
  if (S.id === 'valley' || S.id === 'village') {
    const L = on(S.id === 'valley' ? 'lift' : 'zip', 1.2);
    S.grip.forEach((o, i) => {
      const p = L[i];
      o.visible = !!p;
      if (!p) return;
      o.geo = S.id === 'valley' ? chairG : gripG;
      o.position.set(p.x, p.y, p.z);
      o.rotation.set(0, S.id === 'valley' ? 0 : p.yaw, 0.05 * sin(t * 3));
    });
  }
  if (S.arm) {
    const p = on('crane', 2)[0],
      { x, z, y } = S.arm.position,
      r = LAND.rides.find(r => r.k === 'crane').pts,
      q = p ? [p.x, p.z, p.y] : r[0],
      a = p ? atan2(q[0] - x, q[1] - z) : 0, // at rest it points out to sea, and the hook hangs from the short end
      k = 1 - Math.exp(-(p ? 14 : 1.2) * dt);
    S.arm.rotation.y += atan2(sin(a - S.arm.rotation.y), cos(a - S.arm.rotation.y)) * k;
    const reach = hypot(q[0] - x, q[1] - z) * (p ? 1 : -1);
    S.out = (S.out ?? reach) + (reach - (S.out ?? reach)) * k;
    S.low = (S.low ?? 1) + ((p ? p.y : 0.35) - (S.low ?? 1)) * k;
    const hx = x + sin(S.arm.rotation.y) * S.out,
      hz = z + cos(S.arm.rotation.y) * S.out;
    S.hook.visible = S.rope.visible = near(me, hx, hz, far);
    S.hook.position.set(hx, S.low, hz);
    S.rope.position.set(hx, S.low + 2, hz);
    S.rope.scale.set(1, max(0.1, y + 0.7 - S.low - 2), 1);
  }
  if (S.drill) {
    S.drill.position.y = 0.25 * sin(t * 1.3);
    S.drill.rotation.y = t * 3;
    S.lever.rotation.x = isDark(s) ? 2.2 : 0;
    if (near(me, 0, 0, 26) && Math.random() < dt * 9)
      puff((Math.random() - 0.5) * 1.6, 0.2, (Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 2, 1.4, (Math.random() - 0.5) * 2, 0.3, 0.8);
  }
  if (S.cat) {
    const c = cat(s) || { x: LAND.rides[0].pts[0][0], z: LAND.rides[0].pts[0][1], yaw: PI };
    S.cat.visible = near(me, c.x, c.z, far) || demo;
    S.beam.visible = S.cat.visible;
    S.cat.position.set(c.x, 0.03 * abs(sin(t * 17)), c.z);
    S.cat.rotation.y = S.beam.rotation.y = c.yaw;
    S.beam.position.copy(S.cat.position);
    if (S.cat.visible && cat(s) && Math.random() < dt * 24)
      puff(c.x - sin(c.yaw) * 2 + (Math.random() - 0.5) * 2, 0.15, c.z - cos(c.yaw) * 2 + (Math.random() - 0.5) * 2, 0, 1.4, 0, 0.26, 0.6);
  }
  S.ice.forEach((q, n) => {
    const gone = holeOpen(s, n);
    if (gone !== q.b.visible) {
      q.b.visible = gone;
      q.a.visible = !gone;
    }
    if (!gone) return;
    if (near(me, q.x, q.z, 24) && Math.random() < dt * 2)
      puff(q.x + (Math.random() - 0.5) * q.r, 0.05, q.z + (Math.random() - 0.5) * q.r, 0, 0.4, 0, 0.1, 0.5);
  });
}
// Is this penguin on that ride? The line is known, so nobody has to be told.
export function onLine(r, p, d = 1) {
  for (let i = 1; i < r.pts.length; i++) {
    const [ax, az, ay] = r.pts[i - 1],
      [bx, bz, by] = r.pts[i],
      l = (bx - ax) ** 2 + (bz - az) ** 2 + (by - ay) ** 2 || 1,
      u = max(0, min(1, ((p.x - ax) * (bx - ax) + (p.z - az) * (bz - az) + (p.y - ay) * (by - ay)) / l));
    if (hypot(p.x - ax - (bx - ax) * u, p.z - az - (bz - az) * u, p.y - ay - (by - ay) * u) < d * 0.5) return true;
  }
  return false;
}
