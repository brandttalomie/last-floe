// Downhill Dash on screen: the snow, the trees and everything on the piste, and the race as this phone sees it. Each
// phone rides its own penguin and tells the others where it is about eight times a second; whoever runs the room rides the bots.
import { slack } from './frame.js';
import * as Shelf from './shelf.js';
import { fir } from './trees.js';
import * as Heavy from './heavy.js';
import * as Air from './air.js';
import { shed, planks } from './loose.js';
import { real as REAL, snowy, windy, flown } from './look.js';
import { bigHit } from './big.js';
import { madeOf, lying } from './look.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { deck, scene, sparkle, puff, splash, view, alps, crateM, blob, unblob, burst } from './world.js';
import { Penguin, wrapAng } from './penguin.js';
import { cutUp } from './deaths.js';
import { loadBeasts, gallop, gore, word, bones, feathers, feetOnly, goreMats } from './beasts.js';
import * as K from './course.js';
import * as L from './lands.js';
import { tex } from './assets.js';
const { spot, head, pitch, wide, relief } = K,
  clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  rn = () => Math.random() - 0.5,
  V = () => new T.Vector3(),
  UP = new T.Vector3(0, 1, 0);
export const COUNT = 5.6; // seconds from the picture appearing to GO
let air = 'breezy',
  mats = null,
  G = null,
  C = null;
const paper = (w, h, f) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  f(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 8;
  return t;
};
function kit() {
  if (mats) return mats;
  const N = tex('ice_n');
  const groom = paper(256, 256, (x, w) => {
    x.fillStyle = '#f3f7fa';
    x.fillRect(0, 0, w, w);
    for (let i = 0; i < 32; i++) {
      x.fillStyle = `rgba(150,178,200,${0.2 + 0.1 * Math.sin(i * 2.1)})`;
      x.fillRect(i * 8, 0, 3, w);
    }
    for (let i = 0; i < 2600; i++) {
      x.fillStyle = Math.random() < 0.5 ? 'rgba(255,255,255,.55)' : 'rgba(140,170,195,.20)';
      const s = 1 + Math.random() * 3;
      x.fillRect(Math.random() * w, Math.random() * w, s, s * 1.6);
    }
  });
  const snow = lying(new T.MeshStandardMaterial({ map: groom, normalMap: N, normalScale: new T.Vector2(0.35, 0.35), vertexColors: true, roughness: 0.78 })),
    tree = windy(snowy(madeOf(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: T.DoubleSide }), 0.7), '.45'), 1, 5),
    pole = flown(madeOf(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: T.DoubleSide }))),
    prop = madeOf(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 }), 1),
    rock = snowy(madeOf(new T.MeshStandardMaterial({ vertexColors: true, normalMap: N, normalScale: new T.Vector2(1.5, 1.5), roughness: 0.85 }), 0.5));
  const ice = new T.MeshStandardMaterial({
    color: '#8fd4ea',
    normalMap: N,
    normalScale: new T.Vector2(0.5, 0.5),
    roughness: 0.08,
    transparent: true,
    opacity: 0.82,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const pad = new T.MeshBasicMaterial({
    map: paper(128, 256, (x, w, h) => {
      x.clearRect(0, 0, w, h);
      for (let i = 0; i < 3; i++) {
        x.fillStyle = ['#ff8a1f', '#ffb52b', '#ffe05a'][i];
        x.beginPath();
        const y = 60 + i * 84;
        x.moveTo(8, y - 26);
        x.lineTo(w / 2, y + 22);
        x.lineTo(w - 8, y - 26);
        x.lineTo(w - 8, y + 6);
        x.lineTo(w / 2, y + 54);
        x.lineTo(8, y + 6);
        x.fill();
      }
    }),
    transparent: true,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
  });
  const banner = new T.MeshBasicMaterial({
      map: paper(1024, 160, (x, w, h) => {
        for (let i = 0; i < 32; i++)
          for (let j = 0; j < 5; j++) {
            x.fillStyle = (i + j) % 2 ? '#14202a' : '#fff';
            x.fillRect(i * 32, j * 32, 32, 32);
          }
        x.fillStyle = '#e8413c';
        x.fillRect(290, 0, 444, h);
        x.fillStyle = '#fff';
        x.font = '400 122px Bagel, Archivo, sans-serif';
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillText('FINISH', w / 2, h / 2 + 6);
      }),
      side: T.DoubleSide,
      toneMapped: false,
    }),
    check = new T.MeshBasicMaterial({
      map: paper(256, 64, x => {
        for (let i = 0; i < 16; i++)
          for (let j = 0; j < 4; j++) {
            x.fillStyle = (i + j) % 2 ? '#14202a' : '#ffffff';
            x.fillRect(i * 16, j * 16, 16, 16);
          }
      }),
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
  const col = (g, f) => {
    if (g.index) g = g.toNonIndexed();
    g.deleteAttribute('uv');
    const p = g.attributes.position,
      a = new Float32Array(p.count * 3),
      q = new T.Color();
    for (let i = 0; i < p.count; i++) {
      f(q, p.getX(i), p.getY(i), p.getZ(i));
      q.toArray(a, i * 3);
    }
    g.setAttribute('color', new T.BufferAttribute(a, 3));
    return g;
  };
  // a pine: ragged skirts of branches, dark underneath, loaded with snow on top
  const dark = new T.Color('#12301f'),
    mid = new T.Color('#2f5a3c'),
    white = new T.Color('#f4f9fc'),
    bark = new T.Color('#4a3524'),
    pine = sd => {
      const P = [col(new T.CylinderGeometry(0.12, 0.2, 1.3, 7).translate(0, 0.5, 0), q => q.copy(bark))],
        n = 6;
      for (let l = 0; l < n; l++) {
        const u = l / (n - 1),
          y0 = 0.75 + l * 0.77,
          r = 1.62 * (1 - u * 0.8),
          hh = 1.35 - u * 0.3,
          m = 12,
          pos = [],
          c = [];
        const tipY = y0 + hh;
        for (let i = 0; i < m; i++) {
          const A = k => {
              const j = k % m,
                s = Math.sin(j * 12.9 + l * 7.7 + sd) * 0.5 + 0.5,
                a = (j / m) * 6.2832 + l,
                R = r * (k % 2 ? 0.62 + 0.1 * s : 0.92 + 0.2 * s);
              return [Math.cos(a) * R, y0 - (k % 2 ? 0 : 0.16 + 0.1 * s), Math.sin(a) * R];
            },
            a = A(i),
            b = A(i + 1);
          pos.push(...a, 0, tipY, 0, ...b, ...a, ...b, 0, y0 + 0.28, 0);
          for (const [v, w] of [
            [a, 0.42],
            [null, 1],
            [b, 0.42],
          ]) {
            const q = mid.clone().lerp(white, clamp(w * (0.62 + 0.4 * Math.sin(i * 5.1 + l * 3 + sd))));
            c.push(q.r, q.g, q.b);
          }
          for (let k = 0; k < 3; k++) c.push(dark.r, dark.g, dark.b);
        }
        const g = new T.BufferGeometry();
        g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
        g.computeVertexNormals();
        const nn = g.attributes.normal,
          pp = g.attributes.position;
        for (let i = 0; i < nn.count; i++)
          if (i % 6 < 3) {
            const v = new T.Vector3(pp.getX(i), 0.55, pp.getZ(i)).normalize();
            nn.setXYZ(i, v.x, Math.max(0.35, v.y), v.z);
          }
        g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
        P.push(g);
      }
      return mergeGeometries(P);
    };
  const lump = (r, sd, f) => {
    const g = new T.IcosahedronGeometry(r, 3),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        s = 1 + 0.2 * Math.sin(x * 4 + sd) * Math.cos(z * 3.6 + sd * 2) + 0.1 * Math.sin(y * 8 + x * 5 + sd);
      p.setXYZ(i, x * s, y * s * 0.78, z * s);
    }
    const u = g.attributes.uv.clone();
    g.computeVertexNormals();
    const q = col(g, f);
    q.setAttribute('uv', u);
    return q;
  };
  const stone = lump(1, 2, (q, x, y, z) => {
    q.set('#59626b').lerp(new T.Color('#8a949c'), 0.5 + 0.5 * Math.sin(x * 7 + z * 5));
    if (y > 0.34 + 0.12 * Math.sin(x * 6 + z * 7)) q.set('#f6fafc');
  });
  const ball = (r, y, c, x = 0, z = 0, sy = 1) => col(new T.SphereGeometry(r, 16, 12).scale(1, sy, 1).translate(x, y, z), q => q.set(c)),
    man = mergeGeometries([
      ball(0.52, 0.42, '#f7fafc'),
      ball(0.38, 1.08, '#f7fafc'),
      ball(0.27, 1.58, '#f7fafc'),
      ball(0.035, 1.65, '#111', -0.09, -0.25),
      ball(0.035, 1.65, '#111', 0.09, -0.25),
      ball(0.04, 1.15, '#111', 0, -0.38),
      ball(0.04, 1, '#111', 0, -0.385),
      col(new T.ConeGeometry(0.045, 0.3, 8).rotateX(-Math.PI / 2).translate(0, 1.57, -0.38), q => q.set('#f0862a')),
      col(new T.TorusGeometry(0.27, 0.07, 8, 18).rotateX(Math.PI / 2).translate(0, 1.35, 0), q => q.set('#e8413c')),
      col(new T.CylinderGeometry(0.2, 0.2, 0.3, 18).translate(0, 1.95, 0), q => q.set('#1a2530')),
      col(new T.CylinderGeometry(0.32, 0.32, 0.04, 20).translate(0, 1.8, 0), q => q.set('#1a2530')),
    ]);
  const flag = c =>
    mergeGeometries([
      col(new T.CylinderGeometry(0.04, 0.04, 1.9, 6).translate(0, 0.95, 0), q => q.set('#d8dee2')),
      col(new T.BoxGeometry(0.7, 0.42, 0.03, 10, 4, 1).translate(0.36, 1.62, 0), q => q.set(c)),
    ]);
  // a fat little golden fish, and a snowmobile
  const fin = (w, h, x, y, z, rx, ry) => {
    const q = new T.Shape();
    q.moveTo(0, 0);
    q.quadraticCurveTo(w * 0.4, h * 0.9, w, h);
    q.quadraticCurveTo(w * 0.72, 0, w, -h);
    q.quadraticCurveTo(w * 0.4, -h * 0.9, 0, 0);
    return new T.ExtrudeGeometry(q, { depth: 0.03, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1, curveSegments: 6 })
      .translate(0, 0, -0.015)
      .rotateY(ry)
      .rotateX(rx)
      .translate(x, y, z);
  };
  const body = new T.SphereGeometry(0.3, 20, 14).scale(0.5, 0.78, 1.25),
    bp = body.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const z = bp.getZ(i),
      k = z < 0 ? 1 + z * 0.9 : 1;
    bp.setX(i, bp.getX(i) * k);
    bp.setY(i, bp.getY(i) * k);
  }
  body.computeVertexNormals();
  const fishG = tint =>
    mergeGeometries([
      col(body, (q, x, y, z) => q.set(tint[0]).lerp(new T.Color(tint[1]), clamp(0.45 - y * 2.6 + 0.12 * Math.sin(z * 34) * Math.sin(y * 34)))),
      col(fin(0.3, 0.24, 0, 0, -0.3, 0, Math.PI / 2), q => q.set(tint[2])),
      col(fin(0.22, 0.11, 0, 0.2, 0.06, 0, Math.PI / 2), q => q.set(tint[2])),
      ...[-1, 1].flatMap(d => [
        col(new T.SphereGeometry(0.05, 10, 8).translate(d * 0.115, 0.06, 0.24), q => q.set('#ffffff')),
        col(new T.SphereGeometry(0.03, 8, 6).translate(d * 0.148, 0.06, 0.255), q => q.set('#10181f')),
      ]),
    ]);
  const side = (pts, w, bev) => {
      const q = new T.Shape();
      pts.forEach(([a, b], i) => (i ? q.lineTo(a, b) : q.moveTo(a, b)));
      q.closePath();
      return new T.ExtrudeGeometry(q, { depth: w, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 3 })
        .translate(0, 0, -w / 2)
        .rotateY(-Math.PI / 2);
    },
    box = (w, h, d, x, y, z, c, rx = 0) => col(new T.BoxGeometry(w, h, d).rotateX(rx).translate(x, y, z), q => q.set(c));
  const sled = mergeGeometries([
    col(
      side(
        [
          [-1.15, 0.3],
          [-1.2, 0.52],
          [-0.2, 0.56],
          [0.15, 0.78],
          [0.62, 0.74],
          [1.18, 0.42],
          [1.22, 0.3],
          [0.8, 0.2],
          [-0.9, 0.2],
        ],
        0.52,
        0.09,
      ),
      (q, x, y) => q.set(y > 0.42 ? '#e8302a' : '#1b242c'),
    ),
    col(
      side(
        [
          [-1.05, 0.58],
          [-1.02, 0.7],
          [-0.3, 0.72],
          [0.02, 0.66],
          [0, 0.58],
        ],
        0.34,
        0.05,
      ),
      q => q.set('#14191e'),
    ),
    col(
      side(
        [
          [-1.3, 0.06],
          [-1.36, 0.2],
          [-1.2, 0.32],
          [0.3, 0.3],
          [0.42, 0.14],
          [0.3, 0.02],
          [-1.16, 0.02],
        ],
        0.4,
        0.03,
      ),
      (q, x, y, z) => q.set(Math.sin(z * 46) > 0.2 ? '#0d1114' : '#272f36'),
    ),
    ...[-1, 1].flatMap(d => [
      col(
        side(
          [
            [0.35, 0],
            [1.35, 0],
            [1.62, 0.22],
            [1.56, 0.24],
            [1.3, 0.06],
            [0.35, 0.05],
          ],
          0.14,
          0.015,
        ).translate(d * 0.46, 0, 0),
        q => q.set('#1c252c'),
      ),
      box(0.05, 0.36, 0.05, d * 0.42, 0.22, 0.86, '#8d99a2', -0.3),
      col(new T.SphereGeometry(0.09, 12, 8).scale(1, 0.8, 0.5).translate(d * 0.16, 0.56, 1.12), q => q.set('#fff6cf')),
    ]),
    col(new T.CylinderGeometry(0.025, 0.025, 0.8, 8).rotateZ(Math.PI / 2).translate(0, 1.02, 0.3), q => q.set('#14191e')),
    box(0.05, 0.3, 0.05, 0, 0.9, 0.36, '#14191e', 0.3),
    box(0.5, 0.02, 0.34, 0, 1, 0.58, '#9fd4ea', 0.95),
  ]);
  const ballG = new T.IcosahedronGeometry(0.42, 3);
  return (mats = {
    fish: fishG(['#ffb21f', '#ff7a12', '#ff8d1a']),
    slick: fishG(['#4d86c9', '#dbe9f4', '#35669f']),
    sled,
    fishM: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.25, emissive: '#ff8a10', emissiveIntensity: 0.22 }),
    slickM: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.2, metalness: 0.3 }),
    sledM: new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.15 }),
    ropeM: new T.MeshStandardMaterial({ color: '#d9a441', roughness: 0.8 }),
    ropeG: new T.CylinderGeometry(0.045, 0.045, 1, 8).rotateX(Math.PI / 2).translate(0, 0, 0.5),
    fakeM: null,
    snow,
    tree,
    prop,
    rock,
    ice,
    pad,
    banner,
    check,
    pines: REAL ? [fir(1, 6, 13), fir(4.2, 6, 13)].map(g => g.clone().scale(1.32, 1.45, 1.32)) : [pine(1), pine(4.2)],
    pole,
    stone,
    man,
    flags: [flag('#e8413c'), flag('#2f7df0')],
    ballG,
    ballM: new T.MeshStandardMaterial({ color: '#f5fafd', roughness: 0.9 }),
    ringM: new T.MeshStandardMaterial({ color: '#ff8a3d', roughness: 0.4, emissive: '#ff5a1a', emissiveIntensity: 0.25 }),
    ringG: new T.TorusGeometry(0.95, 0.1, 10, 40).rotateX(Math.PI / 2),
  });
}
export const slopeMats = () => {
  const k = kit();
  return [k.snow, k.pole, k.tree, k.prop, k.rock, k.ice, k.pad, k.check, k.ballM, k.ringM, k.fishM, k.slickM, k.sledM, k.ropeM, ...L.landMats()];
};
// ---- the mountain ------------------------------------------------------------------
const hills = (s, x) => L.hills(C.land, s, x, C.land === 2 ? wide(C, s) : 0);
const O = {},
  ground = (s, x, up = 0) => {
    spot(C, s, x, up, O);
    O.y += hills(s, x);
    return O;
  };
function build(c) {
  C = c;
  const k = L.dress(c.land, kit()),
    g = new T.Group(),
    R = K.rng(c.seed + 9),
    cols = [-52, -38, -27, -19, -14, -11.5, -9.6, -8, -5, -2, 0, 2, 5, 8, 9.6, 11.5, 14, 19, 27, 38, 52].filter(
      x => Math.abs(x) <= (L.LOOK[c.land].cols || 99),
    ),
    n = cols.length,
    CH = 24,
    A = new T.Color('#ffffff'),
    B = new T.Color('#d3e3ee'),
    q = new T.Color(),
    chunks = [];
  for (let i0 = 0; i0 < c.N - 1; i0 += CH) {
    const m = Math.min(CH, c.N - 1 - i0) + 1,
      P = new Float32Array(m * n * 3),
      U = new Float32Array(m * n * 2),
      Q = new Float32Array(m * n * 3),
      I = [];
    for (let i = 0; i < m; i++) {
      const s = (i0 + i - c.n0) * K.DS,
        w = wide(c, s) / 8;
      for (let j = 0; j < n; j++) {
        const x = cols[j] * (Math.abs(cols[j]) <= 11.5 ? w : 1 + (w - 1) * Math.max(0, 1 - (Math.abs(cols[j]) - 11.5) / 20)),
          v = i * n + j,
          o = ground(s, x);
        P.set([o.x, o.y, o.z], v * 3);
        U.set([x / 5, s / 5], v * 2);
        const a = Math.abs(cols[j]);
        L.shade(c.land, q, a, s, x);
        q.toArray(Q, v * 3);
      }
    }
    for (let i = 0; i < m - 1; i++)
      for (let j = 0; j < n - 1; j++) {
        const a = i * n + j;
        I.push(a, a + n, a + 1, a + 1, a + n, a + n + 1);
      }
    const G0 = new T.BufferGeometry();
    G0.setAttribute('position', new T.BufferAttribute(P, 3));
    G0.setAttribute('uv', new T.BufferAttribute(U, 2));
    G0.setAttribute('color', new T.BufferAttribute(Q, 3));
    G0.setIndex(I);
    G0.computeVertexNormals();
    const nn = G0.attributes.normal;
    if (nn.getY(n + (n >> 1)) < 0) {
      for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]];
      G0.setIndex(I);
      G0.computeVertexNormals();
    }
    chunks.push([G0, m]);
    const M = new T.Mesh(G0, k.snow);
    M.receiveShadow = true;
    g.add(M);
  }
  for (let i = 1; i < chunks.length; i++) {
    const a = chunks[i - 1][0].attributes.normal,
      b = chunks[i][0].attributes.normal,
      o = (chunks[i - 1][1] - 1) * n;
    for (let j = 0; j < n; j++) {
      const v = new T.Vector3(a.getX(o + j) + b.getX(j), a.getY(o + j) + b.getY(j), a.getZ(o + j) + b.getZ(j)).normalize();
      a.setXYZ(o + j, v.x, v.y, v.z);
      b.setXYZ(j, v.x, v.y, v.z);
    }
  }
  // woods down both sides, thinning toward the piste, planted in groups so whole groups can be skipped when out of sight
  const D = new T.Object3D(),
    M4 = [],
    group = (geo, mat, list, cast) => {
      for (let i = 0; i < list.length;) {
        const s0 = list[i].s,
          part = [];
        while (i < list.length && list[i].s < s0 + 110) part.push(list[i++]);
        const im = new T.InstancedMesh(geo, mat, part.length);
        part.forEach((t, j) => {
          const o = ground(t.s, t.x);
          D.position.set(o.x, o.y + (t.y || 0), o.z);
          D.rotation.set(0, t.r, 0);
          D.scale.set(t.k, t.k * (t.h || 1), t.k);
          D.updateMatrix();
          im.setMatrixAt(j, D.matrix);
          if (t.q) t.q.at = [im, j, D.matrix.clone()];
        });
        im.castShadow = !!cast;
        im.computeBoundingSphere();
        g.add(im);
      }
    };
  const woods = [[], []],
    stones = [],
    poles = [[], []];
  for (let s = -55; s < c.L + 175; s += 2.3)
    for (const d of [-1, 1]) {
      if (R() < (k.thin ? 1 - k.thin : k.lamps ? 0.55 : 0.28)) continue;
      const f = R(),
        x = d * (wide(c, s) + (k.lamps ? 21 : (k.near ?? 4.2)) + f * f * (k.spread ?? (k.lamps ? 24 : 38)));
      woods[(R() * 2) | 0].push({ s, x, r: R() * 6, k: (0.75 + R() * 0.75) * (k.size || 1), h: 0.9 + R() * 0.4, y: -0.15 });
      if (R() < 0.06) stones.push({ s, x: d * (wide(c, s) + 3.5 + R() * 9), r: R() * 6, k: 0.6 + R() * 1.4, y: -0.1 });
    }
  for (let s = 0; s < c.L; s += 22) for (const d of [0, 1]) poles[d].push({ s, x: (d ? 1 : -1) * (wide(c, s) + 1.4), r: 0, k: 1 });
  for (const q of c.things) {
    if (q.t === K.TREE && !k.lamps) woods[q.id % 2].push({ s: q.s, x: q.x, r: q.id, k: 0.8, h: 1, q });
    if (q.t === K.ROCK) stones.push({ s: q.s, x: q.x, r: q.id * 1.3, k: 0.92, y: 0.12, q });
  }
  const by = (a, b) => a.s - b.s;
  woods.forEach((w, i) => group(k.pines[i], k.tree, w.sort(by), 1));
  group(k.stone, k.rock, stones.sort(by), 1);
  poles.forEach((p, i) => group(k.flags[i], k.pole || k.prop, p, 0));
  group(
    k.man,
    k.prop,
    c.things
      .filter(q => q.t === K.SNOWMAN)
      .map(q => ({ s: q.s, x: q.x, r: head(c, q.s), k: 1, q }))
      .sort(by),
    1,
  );
  // decals and ramps follow the snow exactly
  const strip = (s0, s1, x0, x1, mat, up, rows = 8, cc = 6, hgt) => {
    const P = [],
      U = [],
      I = [];
    for (let i = 0; i <= rows; i++)
      for (let j = 0; j <= cc; j++) {
        const u = i / rows,
          v = j / cc,
          s = s0 + (s1 - s0) * u,
          x = x0 + (x1 - x0) * v,
          r = mat === k.ice ? 0.72 + 0.28 * Math.sin(u * Math.PI) : 1,
          o = ground(s, (x0 + x1) / 2 + (x - (x0 + x1) / 2) * r, up + (hgt ? hgt(u, v) : 0));
        P.push(o.x, o.y, o.z);
        U.push(1 - v, u);
      }
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cc; j++) {
        const a = i * (cc + 1) + j;
        I.push(a, a + 1, a + cc + 1, a + 1, a + cc + 2, a + cc + 1);
      }
    const q = new T.BufferGeometry();
    q.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    q.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
    q.setIndex(I);
    q.computeVertexNormals();
    if (q.attributes.normal.getY(0) < 0) {
      for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]];
      q.setIndex(I);
      q.computeVertexNormals();
    }
    const m = new T.Mesh(q, mat);
    m.receiveShadow = true;
    g.add(m);
    return m;
  };
  const rampM = new T.MeshStandardMaterial({
      color: '#bfe3f2',
      roughness: 0.35,
      normalMap: tex('ice_n'),
      side: T.DoubleSide,
      emissive: '#1d7fa6',
      emissiveIntensity: 0.18,
    }),
    edge = new T.MeshBasicMaterial({ color: '#ff7a2a', toneMapped: false, side: T.DoubleSide });
  c.boxes = [];
  for (const q of c.things) {
    if (q.t === K.ICE) strip(q.s, q.s + 13, q.x - q.r, q.x + q.r, k.ice, 0.035);
    if (q.t === K.PAD) strip(q.s, q.s + 4, q.x - q.r, q.x + q.r, k.pad, 0.05);
    if (q.t === K.RAMP) {
      const f = u => K.RAMPH * u ** 1.7;
      strip(q.s, q.s + K.RAMPL, q.x - q.r, q.x + q.r, rampM, 0.03, 14, 4, f).castShadow = true;
      for (const d of [-1, 1]) {
        strip(q.s, q.s + K.RAMPL, q.x + d * q.r - 0.12, q.x + d * q.r + 0.12, edge, 0.09, 14, 1, f);
        const P = [],
          I = [];
        for (let i = 0; i <= 12; i++) {
          const s = q.s + (K.RAMPL * i) / 12,
            a = ground(s, q.x + d * q.r, f(i / 12) + 0.03);
          P.push(a.x, a.y, a.z);
          const b = ground(s, q.x + d * q.r, -0.3);
          P.push(b.x, b.y, b.z);
          if (i) {
            const o = i * 2;
            I.push(o - 2, o - 1, o, o, o - 1, o + 1);
          }
        }
        const w = new T.BufferGeometry();
        w.setAttribute('position', new T.Float32BufferAttribute(P, 3));
        w.setAttribute(
          'uv',
          new T.Float32BufferAttribute(
            P.filter((_, i) => i % 3 < 2).map(v => v * 0.3),
            2,
          ),
        );
        w.setIndex(I);
        w.computeVertexNormals();
        g.add(new T.Mesh(w, rampM));
      }
    }
    if (q.t === K.CRATE) {
      const b = new T.Mesh(boxG, crateM),
        o = ground(q.s, q.x, 0.78);
      b.position.set(o.x, o.y, o.z);
      b.y0 = o.y;
      b.castShadow = true;
      b.q = q;
      g.add(b);
      c.boxes.push(b);
      q.box = b;
    }
  }
  strip(-0.6, 0.6, -wide(c, 0), wide(c, 0), k.check, 0.04, 1, 14);
  strip(c.L - 0.9, c.L + 0.9, -wide(c, c.L), wide(c, c.L), k.check, 0.04, 1, 14);
  {
    const w = wide(c, c.L) + 1.2,
      a = { ...ground(c.L, -w) },
      b = { ...ground(c.L, w) },
      h = 5.4,
      l = Math.hypot(a.x - b.x, a.z - b.z);
    for (const e of [a, b]) {
      const m = new T.Mesh(
        new T.CylinderGeometry(0.16, 0.2, h + 1.2, 12).translate(0, h / 2 - 0.4, 0),
        new T.MeshStandardMaterial({ color: '#e8413c', roughness: 0.5 }),
      );
      m.position.set(e.x, e.y, e.z);
      m.castShadow = true;
      g.add(m);
    }
    const m = new T.Mesh(new T.PlaneGeometry(l, l * 0.156), k.banner);
    m.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 + h - 0.9, (a.z + b.z) / 2);
    m.rotation.y = head(c, c.L) + Math.PI;
    g.add(m);
  }
  L.furnish(g, c, ground, group, strip);
  return g;
}
const boxG = new T.BoxGeometry(1.05, 1.05, 1.05);
// ---- after the race: three blocks of ice, everybody on their mark, and a cup for whoever has won the lot ----
const QUIET = { thud() {}, train() {} },
  MARK = [
    [0, 1.5, 0],
    [-1.8, 1.02, 0.05],
    [1.8, 0.66, 0.05],
    [-0.92, 0, -1.7],
    [0.92, 0, -1.7],
    [-2.7, 0, -1.5],
  ];
let trophy = null;
export function stand(order, cup) {
  // order: who finished where. cup: the whole thing is over
  if (!G || show) return;
  show = { order, t: 0, s: C.L + 74, cup, o: [] };
  storm = 0;
  H.storm(0);
  H.pip(0);
  view.pip = null;
  birds.forEach(q => {
    if (q.m) deck.remove(q.m);
    if (q.ring) deck.remove(q.ring);
  });
  birds = [];
  [...drops, ...ropes].forEach(q => deck.remove(q.m));
  drops = [];
  ropes = [];
  balls.forEach(b => deck.remove(b));
  balls = [];
  if (hunt) {
    deck.remove(hunt.m);
    hunt = null;
  }
  if (dust) dust.visible = false;
  slide = null;
  const F = scene.fog,
    K0 = L.LOOK[C.land];
  F.near = K0.near;
  F.far = K0.far;
  F.color.set(K0.fog);
  MARK.slice(0, 3).forEach(([x, h], i) => {
    const w = 1.72,
      face = new T.MeshStandardMaterial({
        roughness: 0.3,
        map: paper(256, 256, (c, W) => {
          const g = c.createLinearGradient(0, 0, 0, W);
          g.addColorStop(0, ['#ffd447', '#e4edf2', '#e39a5c'][i]);
          g.addColorStop(1, ['#e39a00', '#a9bcc7', '#a8602a'][i]);
          c.fillStyle = g;
          c.fillRect(0, 0, W, W);
          c.fillStyle = 'rgba(255,255,255,.95)';
          c.strokeStyle = '#0a2230';
          c.lineWidth = 16;
          c.lineJoin = 'round';
          c.font = '400 150px Bagel, Archivo, sans-serif';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.strokeText(i + 1, W / 2, W / 2);
          c.fillText(i + 1, W / 2, W / 2);
        }),
      }),
      ice = new T.MeshStandardMaterial({ color: '#d6f0fa', roughness: 0.18, normalMap: tex('ice_n'), normalScale: new T.Vector2(0.5, 0.5) });
    const m = new T.Mesh(new T.BoxGeometry(w, h + 1.2, 1.5), [ice, ice, ice, ice, ice, ice]),
      f = new T.Mesh(new T.PlaneGeometry(w * 0.62, Math.min(h * 0.8, w * 0.62)), face),
      o = ground(show.s, x);
    face.map.repeat.set(1, Math.min(1, (h * 0.8) / (w * 0.62)));
    face.map.offset.y = (1 - face.map.repeat.y) / 2;
    m.position.set(o.x, o.y + h - (h + 1.2) / 2, o.z);
    m.rotation.y = o.h;
    m.castShadow = m.receiveShadow = true;
    f.position.set(0, 0.6, -0.76);
    f.rotation.y = Math.PI;
    m.add(f);
    G.add(m);
  });
  if (cup) {
    const pts = [
        [0, 0],
        [0.34, 0],
        [0.36, 0.08],
        [0.2, 0.16],
        [0.09, 0.24],
        [0.08, 0.42],
        [0.16, 0.5],
        [0.36, 0.66],
        [0.46, 0.92],
        [0.48, 1.16],
        [0.44, 1.17],
        [0.4, 0.94],
        [0.3, 0.72],
        [0, 0.62],
      ].map(p => new T.Vector2(...p)),
      g = [
        new T.LatheGeometry(pts, 40),
        ...[-1, 1].map(d =>
          new T.TorusGeometry(0.21, 0.04, 10, 24, Math.PI * 1.25).rotateZ(d > 0 ? -Math.PI * 0.62 : Math.PI * 0.37).translate(d * 0.5, 0.9, 0),
        ),
      ];
    trophy = new T.Mesh(
      mergeGeometries(
        g.map(x => {
          x = x.index ? x.toNonIndexed() : x;
          return x;
        }),
      ),
      new T.MeshStandardMaterial({
        color: '#ffc02e',
        metalness: 0.92,
        roughness: 0.2,
        side: T.DoubleSide,
        emissive: '#7a4a00',
        emissiveIntensity: 0.35,
      }),
    );
    trophy.castShadow = true;
    G.add(trophy);
    show.cupM = trophy;
  }
  pens.forEach((k, i) => {
    if (k.gt !== undefined) {
      mend(k, Rc[i]);
      k.mindT = 0;
    }
  });
  pens.forEach(k => {
    if (k.sledO?.parent) deck.remove(k.sledO);
    if (k.ball) {
      deck.remove(k.ball);
      k.ball = null;
    }
    k.snowed = k.grab = k.trick = 0;
    k.lie = 0;
    k.effect('');
    k.big = k.bigTo = 1;
    k.ringOn = false;
    k.scared = 0;
    k.show(true);
    k.lean = 0;
    k.spin = 0;
    k.dizzy = 0;
    k.moodT = 0;
  });
}
function ceremony(t, dt) {
  show.t += dt;
  const n = show.order.length,
    h = head(C, show.s),
    asp = innerWidth / innerHeight,
    tall = asp < 1;
  show.order.forEach((o, i) => {
    const k = pens[o];
    if (!k) return;
    const [x, y, z] = MARK[i],
      p = ground(show.s + z, x),
      drop = Math.max(0, 0.5 + i * 0.16 - show.t),
      up = 1 - Math.min(1, Math.max(0, show.t - 0.1 - i * 0.14) / 0.42);
    k.x = p.x;
    k.z = p.z;
    k.y = p.y + y + 3.2 * up * up;
    if (!show.o[i] && up <= 0) {
      show.o[i] = 1;
      k.sv = -8;
      H.snd.thud(3);
      for (let j = 0; j < 12; j++) puff(k.x + rn(), p.y + y + 0.1, k.z + rn(), rn() * 4, 1 + Math.random() * 2, rn() * 4, 0.18, 0.5);
      if (!i) {
        burst(k.x, k.y + 1.6, k.z, 46, 6);
        H.snd.win();
      }
    }
    k.face = k.yaw = h + Math.PI + (i === 1 ? 0.22 : i === 2 ? -0.22 : 0);
    k.cheer = i === 0 && up <= 0 ? 1 : 0;
    if (i && up <= 0 && show.t < 1 + i * 0.5) k.feel(i === n - 1 && n > 2 ? 'sad' : i === 1 ? 'angry' : 'smug', 2.2);
    if (i && up <= 0 && !(k.moodT > 0) && show.t > 1 + i * 0.5 && Math.random() < dt * 0.5)
      k.emote(i === n - 1 && n > 2 ? 1 : [2, 4, 3][i % 3], k.face);
    k.pose(t, dt, 0, 0);
    const b = k.blob;
    b.visible = up < 0.4;
    b.position.set(p.x, p.y + y + 0.02, p.z);
    b.quaternion.identity();
    b.scale.setScalar(1);
  });
  if (Math.random() < dt * (show.cup ? 7 : 2.5) && show.t < (show.cup ? 14 : 4)) {
    const p = ground(show.s + rn() * 3, rn() * 7, 5);
    burst(p.x, p.y, p.z, 9, 3);
  }
  if (show.cupM) {
    const p = ground(show.s, 0),
      u = clamp((show.t - 0.9) / 0.7);
    show.cupM.position.set(p.x, p.y + 1.5 + 1.62 + 2.2 * (1 - u) * (1 - u) + 0.06 * Math.sin(t * 2), p.z);
    show.cupM.rotation.y = t * 1.3;
    show.cupM.scale.setScalar(0.01 + 0.82 * u);
  }
  const e = Math.min(1, show.t / 1.6),
    k = 1 - (1 - e) ** 3,
    d = (tall ? (show.cup ? 12.4 : 11.6) : 8.4) + 3 * (1 - k),
    sw = 0.9 * Math.sin(t * 0.28) + 2.6 * (1 - k),
    p = { ...soft(show.s - d, sw) },
    l = soft(show.s, 0),
    lx = tall ? 0 : 2.9;
  cam ||= { p: [0, 0, 0], l: [0, 0, 0] };
  cam.p = [p.x, l.y + 2.5, p.z];
  cam.l = [l.x - Math.cos(h) * lx, l.y + (tall ? (show.cup ? -1.6 : -2) : 0.9), l.z + Math.sin(h) * lx];
  view.track = { p: cam.p, l: cam.l, w: 1 };
  view.fovR = tall ? 58 : 46;
  view.sunAt = [l.x, l.y, l.z];
  cam.s = show.s;
}
// ---- the race -----------------------------------------------------------------------
let pens = [],
  Rc = [],
  me = -1,
  H = null,
  clock = 0,
  cam = null,
  balls = [],
  hunt = null,
  zoo = null,
  seen = {},
  evs = [],
  evN = 0,
  told = {},
  waits = [],
  lastPack = 0,
  seq = Date.now() % 1e9, // keeps climbing if this phone reloads mid-race, or the others would ignore it
  chase = 0,
  fins = {},
  host = () => false,
  drops = [],
  birds = [],
  slide = null,
  dust = null,
  ropes = [],
  shoal = null,
  tapAt = -9,
  storm = 0,
  show = null;
export const raceOn = () => !!G,
  racers = () => Rc,
  finishes = () => fins,
  raceClock = () => clock,
  course = () => C;
let landNow = 0;
export function openRace(seed, len, land, pl, mine, wears, hooks) {
  closeRace();
  landNow = land;
  // the same mountain in another light: every phone in the race makes it from the same seed
  const mood = REAL && land === 0 ? Math.abs(seed | 0) % 4 : 0;
  alps(true, mood === 2 ? { ...L.LOOK[0], sky: 'dusk' } : L.LOOK[land]);
  if (REAL) air = Air.sky.kind = land === 1 || land === 2 ? 'clear' : mood === 1 || land === 3 ? 'snow' : 'breezy';
  G = build(K.course(seed, len, land));
  deck.add(G);
  shoal = new T.InstancedMesh(kit().fish, kit().fishM, 70);
  shoal.frustumCulled = false;
  shoal.count = 0;
  shoal.castShadow = true;
  G.add(shoal);
  drops = [];
  birds = [];
  slide = null;
  dust = null;
  debris = [];
  stains = [];
  ropes = [];
  tapAt = -9;
  storm = 0;
  show = null;
  view.pip = null;
  me = mine;
  H = hooks;
  clock = -COUNT;
  fins = {};
  seen = {};
  evs = [];
  evN = 0;
  told = {};
  waits = [];
  hunt = null;
  chase = 0;
  cam = null;
  Rc = pl.map((p, o) => {
    const r = K.racer(o, pl.length);
    r.skill = p.b ? 0.9 + ((o * 7) % 5) * 0.014 : 1;
    r.off = p.b ? 1 + o * 2.3 : 0;
    return r;
  });
  pens = pl.map((p, o) => {
    const k = new Penguin(o, wears(p));
    k.p.g.mirror = false;
    k.blob = blob();
    return k;
  });
  for (const r of Rc) if (r.off && Math.random() < 0.5) r.quick = 1;
  loadBeasts().then(
    m => (zoo = m),
    () => {},
  );
}
export function closeRace() {
  if (!G) return;
  deck.remove(G);
  pens.forEach(k => k.sledO && deck.remove(k.sledO));
  G.traverse(o => {
    if (o.isInstancedMesh) o.dispose();
    else if (o.geometry && o.geometry !== boxG) o.geometry.dispose();
  });
  G = null;
  pens.forEach(k => {
    unblob(k.blob);
    if (k.cube) deck.remove(k.cube);
    if (k.ball) deck.remove(k.ball);
    if (k.line) deck.remove(k.line.m), k.line.m.geometry.dispose();
    k.dispose();
  });
  pens = [];
  Rc = [];
  balls.forEach(b => deck.remove(b));
  balls = [];
  [...drops, ...ropes].forEach(q => deck.remove(q.m));
  birds.forEach(q => {
    if (q.m) deck.remove(q.m);
    if (q.ring) deck.remove(q.ring);
  });
  feather(false);
  drops = [];
  birds = [];
  ropes = [];
  debris.forEach(d => deck.remove(d.m));
  stains.forEach(m => deck.remove(m));
  debris = [];
  stains = [];
  if (runners) deck.remove(runners);
  if (hunt) {
    deck.remove(hunt.m);
    hunt = null;
  }
  H?.storm(0);
  H?.pip(0);
  view.pip = null;
  show = null;
  view.track = null;
  alps(false);
}
export function reseat(o, p, wears) {
  const k = pens[o];
  if (!k) return;
  const n = new Penguin(o, wears(p));
  n.blob = k.blob;
  n.p.g.mirror = false;
  if (k.line) deck.remove(k.line.m);
  k.dispose();
  pens[o] = n;
}
export const ranks = () => Rc.map((r, o) => o).sort((a, b) => (fins[a] ? fins[a] : 1e6 - Rc[a].s) - (fins[b] ? fins[b] : 1e6 - Rc[b].s));
const leader = () => ranks().find(o => !fins[o]),
  luck = o => () => {
    const R = ranks(),
      l = leader();
    return K.luck(R.length < 2 ? 0.5 : R.indexOf(o) / (R.length - 1), l === undefined ? 0 : Rc[l].s - Rc[o].s);
  };
// w: how it was let go (js/hold.js). A tap is the plain one; held, it flies faster, hits harder or lands out in front
export function fire(o = me, w = { c: 0, best: false }) {
  const r = Rc[o];
  if (!r || clock < 0) return;
  if (o === me && (r.spin > 0 || r.tum > 0)) {
    r.want = r.item >= 0; // too early: it goes off by itself the moment it can
    return;
  }
  const to = target(o);
  if (to < 0 && (r.item === K.SNOW || r.item === K.TRIPLE)) {
    if (o === me) H.pop('Nobody to hit');
    return;
  }
  const i = K.useItem(r);
  if (i < 0) return;
  if (o === me) {
    H.snd.power();
    H.item(i);
  }
  const c = Math.round(w.c * 100);
  const fine = w.best ? 'Perfect! ' : '';
  if (o === me && fine && (i === K.SNOW || i === K.TRIPLE)) H.pop('Perfect!');
  if (i === K.SNOW && to >= 0) say('ball', o, to, c, w.best ? 1 : 0);
  if (i === K.HAWK) {
    const l = leader();
    say('hawk', o, l === o ? to : (l ?? -1));
  }
  if (i === K.STORM) say('storm', o, -1, 0, 0);
  if (o === me) {
    if (i === K.SLICK || i === K.FAKE) H.pop(fine + (w.c > 0.05 ? 'Thrown ahead!' : 'Dropped!'));
    if (i === K.HOOK) H.pop(fine + 'Hooked!');
    if (i === K.GHOST) H.pop('Ghost!');
    if (i === K.BIG) H.pop('GIANT!');
    if (i === K.SLED) H.pop('Hold on!');
  }
  if (i === K.SLICK || i === K.FAKE) say('drop', o, i, Math.round((w.c > 0.05 ? r.s + 12 + 26 * w.c + (w.best ? 8 : 0) : r.s - 2.2) * 10), Math.round(r.x * 100));
  if (i === K.HOOK) {
    if (to >= 0 && Rc[to].s > r.s) say('hook', o, to, c);
    else K.boost(r, 1.4 + 0.6 * w.c);
  }
}
// What can be wound up. Everything else works on the press
export const HOLDS = [K.SNOW, K.TRIPLE, K.SLICK, K.FAKE, K.HOOK];
export const winds = () => HOLDS.includes(Rc[me]?.item) && !(Rc[me].spin > 0);
// Who a snowball goes for: the nearest racer ahead, or whoever is closest behind if nobody is. Somebody it would bounce off
// (just hit, ghost, giant, snowmobile) only if there is nobody else.
export const target = o => {
  const r = Rc[o];
  let to = -1,
    bd = 1e9;
  if (!r) return to;
  Rc.forEach((q, i) => {
    if (i === o || fins[i]) return;
    const d = q.s - r.s,
      w = (d > -1 ? d : 5000 - d) + (K.safe(q) ? 20000 : 0);
    if (w < bd) {
      bd = w;
      to = i;
    }
  });
  return to;
};
function say(k, a, b, x = 0, y = 0) {
  const e = [++evN, k, a, b, evN * 7 + a + ((Math.random() * 1e6) | 0), x, y, Math.round(clock * 10)];
  evs = [...evs.slice(-9), e];
  happen(e);
}
function happen(e) {
  const [, k, a, b] = e;
  if (k === 'ball') {
    const m = new T.Mesh(kit().ballG, kit().ballM);
    m.castShadow = true;
    m.a = a;
    m.b = b;
    m.t = 0;
    m.c = Math.min(1, (e[5] || 0) / 100);
    m.best = e[6] === 1;
    deck.add(m);
    balls.push(m);
    if (b === me) H.warn('Snowball! Hop now!');
    if (a === me || b === me) H.snd.whiff();
  }
  if (k === 'bear') startHunt(b);
  if (k === 'got') landed(b, a, e[5], e[6]);
  const r = Rc[a];
  if (!r) return;
  if (k === 'drop') {
    const kt = kit(),
      fake = b === K.FAKE,
      m = fake ? new T.Mesh(boxG, (kt.fakeM ||= Object.assign(crateM.clone(), { color: new T.Color('#ffc7b8') }))) : new T.Mesh(kt.slick, kt.slickM);
    m.castShadow = true;
    deck.add(m);
    drops.push({ id: e[4], a, fake, ahead: e[5] / 10 > r.s + 4, s: e[5] / 10, x: e[6] / 100, t: 0, m });
    if (drops.length > 24) deck.remove(drops.shift().m);
  }
  if (k === 'pop') {
    const d = drops.find(d => d.id === e[5]);
    if (d) {
      drops = drops.filter(q => q !== d);
      deck.remove(d.m);
      const p = d.m.position;
      for (let i = 0; i < 30; i++) puff(p.x + rn(), p.y + rn(), p.z + rn(), rn() * 8, 1 + Math.random() * 5, rn() * 8, 0.24, 0.8);
      if (d.fake) burst(p.x, p.y, p.z, 20, 5);
      if (b === me) H.feed(d.fake ? `Fake box from ${H.name(d.a)}!` : `You slipped on ${H.name(d.a)}’s fish!`);
      else if (d.a === me) H.splat(d.fake ? 'Fooled!' : 'Slipped!', H.name(b), b);
    }
  }
  if (k === 'hawk' && Rc[b]) {
    H.track(b, 1);
    if (a === me) H.pop('Hawk away!');
    {
      const p = ground(r.s, r.x, 1);
      feathers(p.x, p.y, p.z, 10);
      for (let i = 0; i < 20; i++) puff(p.x + rn(), p.y, p.z + rn(), rn() * 6, 1 + Math.random() * 3, rn() * 6, 0.2, 0.6);
    }
    birds.push({ a, b, t: 0, T: 3.6, err: (((e[4] * 7919) % 1000) / 1000 - 0.5) * 3.4, m: null });
    if (b === me) H.warn('HAWK! Swerve when the ring turns red!');
    else if (a !== me) H.feed(`A hawk is after ${H.name(b)}!`);
    if (a === me || b === me) H.snd.beast(2);
  }
  if (k === 'slide') {
    slide = { s0: e[5] / 10, t0: e[7] / 10 };
    H.warn('AVALANCHE! Go go go!');
    H.snd.rumble();
  }
  if (k === 'storm') {
    for (const q of Rc)
      if (q.o !== a && q.s > r.s && !q.fin && !K.safe(q)) {
        q.dazed = 5;
        if (q.o === me) {
          storm = 5;
          H.storm(1);
          H.warn('BLIZZARD!');
        }
      }
    const n = Rc.filter(q => q.o !== a && q.dazed > 4.9).length;
    Rc.forEach(q => {
      if (q.o !== a && q.dazed > 4.9) H.tag(q.o, 1);
    });
    if (a === me) H.splat('BLIZZARD!', n ? `${n} snowed in` : 'nobody ahead', a);
  }
  if (k === 'hook' && Rc[b]) {
    const kt = kit(),
      m = new T.Mesh(kt.ropeG, kt.ropeM);
    deck.add(m);
    ropes.push({ a, b, t: 0, m, c: (e[5] || 0) / 100 });
    if (drives(b) && !K.safe(Rc[b])) Rc[b].v *= 0.85;
    if (b === me) H.warn(`${H.name(a)} hooked you!`);
    if (a === me || b === me) H.snd.whiff();
  }
}
const drives = o => o === me || (Rc[o] && H.bot(o) && host());
// A snowball arrives. Only the phone riding that penguin decides what it did, then tells everyone: 0 blocked, 1 hit, 2 hopped over.
function hurtBy(o, by, kind = 'ball', lx = 0, c = 0) {
  const r = Rc[o],
    n = kind === 'hawk' ? 1 : 0;
  if (!r || !drives(o)) return;
  // a hop at the right moment dodges a snowball. Being up in the air off a ramp does not: it follows
  if (n ? Math.abs(r.x - lx) > 1.35 || r.a > 1.2 : r.a > 0.6 && !r.jmp) return say('got', by, o, 2, n);
  const had = r.ring;
  const got = K.hurt(r, kind);
  if (got && c) (r.tum *= 1 + 0.25 * c), (r.full = r.tum), (r.inv = r.tum + 1.5); // wound up, it keeps them down a little longer
  say('got', by, o, got ? 1 : had ? 0 : 3, n);
}
function landed(o, by, how, hawk) {
  if (by === me && !hawk) {
    told[o] = clock;
    waits = waits.filter(w => w.o !== o);
  }
  H.tag(o, how === 1 ? 1 : 0);
  if (hawk) {
    const q = birds.find(q => q.b === o && q.a === by);
    if (q) q.did = how === 1 ? 'Got them!' : how === 2 ? 'Missed!' : 'Blocked!';
  }
  const r = Rc[o],
    k = pens[o];
  if (!r) return;
  const p = { ...ground(r.s, r.x, 0.7) },
    mineHit = by === me && o !== me,
    w = hawk ? 'SNATCH!' : 'SPLAT!';
  if (how === 1) {
    if (hawk) {
      k.grab = 1.15;
      feathers(p.x, p.y, p.z, 16);
    } else k.snowed = 1.7;
    for (let i = 0; i < (hawk ? 24 : 60); i++)
      puff(p.x + rn() * 0.6, p.y + rn() * 0.6, p.z + rn() * 0.6, rn() * 11, 1 + Math.random() * 6, rn() * 11, 0.2 + Math.random() * 0.25, 0.9);
    if (mineHit || o === me) H.snd.chomp();
  }
  if (how === 1 && !hawk) H.tell('ball', by, o);
  if (mineHit) H.splat(how === 1 ? w : how === 2 ? 'Missed!' : 'Blocked!', H.name(o), o);
  else if (o === me)
    H.feed(
      how === 1
        ? `${H.name(by)} got you with a ${hawk ? 'hawk' : 'snowball'}!`
        : how === 2
          ? hawk
            ? 'The hawk missed you!'
            : 'You hopped over it!'
          : how === 0
            ? 'Your life ring blocked it!'
            : 'It went straight past you!',
    );
  if (how === 1 && Math.abs(r.s - (cam?.s ?? 0)) < 70) word(w, p.x / 0.82, p.y + 2.2, p.z / 0.9, 2.2);
}
export function packet(isHost, key) {
  // what this phone tells the others, about eight times a second
  host = () => isHost;
  const t = performance.now();
  if (t - lastPack < 125) return null;
  lastPack = t;
  const L = [];
  Rc.forEach((r, o) => {
    if (drives(o))
      L.push([
        o,
        Math.round(r.s * 10),
        Math.round(r.x * 100),
        Math.round(r.a * 100),
        Math.round(r.v * 10),
        Math.round(r.vx * 10),
        (r.tum > 0 ? 1 : 0) |
          (r.boost > 0 ? 2 : 0) |
          (r.ring ? 4 : 0) |
          (r.big > 0 ? 8 : 0) |
          (r.inv > 0 ? 16 : 0) |
          (r.ghost > 0 ? 32 : 0) |
          (r.sled > 0 ? 64 : 0) |
          (r.dr < 0 ? 128 : r.dr > 0 ? 256 : 0) |
          (K.level(r) << 9) |
          ((r.tk & 7) << 11) |
          ((r.tum > 0 ? r.gag || 0 : 0) << 14),
        fins[o] ? Math.round(fins[o] * 1000) : 0,
      ]);
  });
  return [key, ++seq, L, evs, Math.round(clock * 10)];
}
export function hear(from, d, key) {
  // where everyone else is
  if (!G || !Array.isArray(d) || d[0] !== key || !Array.isArray(d[2])) return;
  const S = (seen[from] ||= { n: 0, e: new Set() });
  if (d[1] <= S.n) return;
  S.n = d[1];
  for (const q of d[2]) {
    if (!Array.isArray(q) || q.length < 8 || !q.every(Number.isFinite)) continue;
    const r = Rc[q[0]];
    if (!r || q[0] === me) continue;
    if (host() && H.bot(q[0])) {
      if (q[7]) fins[q[0]] ??= q[7] / 1000;
      continue;
    }
    const f = q[6];
    Object.assign(r, {
      net: performance.now(),
      ns: q[1] / 10,
      nx: q[2] / 100,
      na: q[3] / 100,
      nv: q[4] / 10,
      nvx: q[5] / 10,
      boost: f & 2 ? 0.5 : 0,
      inv: f & 16 ? 0.5 : 0,
      ring: f & 4 ? 1 : 0,
      big: f & 8 ? 0.5 : 0,
      ghost: f & 32 ? 0.5 : 0,
      sled: f & 64 ? 0.5 : 0,
      dr: f & 128 ? -1 : f & 256 ? 1 : 0,
      ch: [0, ...K.LEVELS][(f >> 9) & 3],
    });
    {
      const tk = (f >> 11) & 7;
      if (r.ntk !== undefined && tk !== r.ntk) {
        const k = pens[q[0]];
        k.trick = 1 + (tk % 3);
        k.tt = 0;
      }
      r.ntk = tk;
    }
    if (f & 1 && !(r.tum > 0)) {
      crashed(r);
      r.gag = (f >> 14) & 7;
    }
    r.tum = f & 1 ? 0.4 : 0;
    if (q[7]) {
      fins[q[0]] ??= q[7] / 1000;
      r.fin ||= q[7] / 1000;
    }
  }
  for (const e of Array.isArray(d[3]) ? d[3] : [])
    if (Array.isArray(e) && !S.e.has(e[4])) {
      S.e.add(e[4]);
      // Phones start their race clocks at slightly different moments (a slow one can be many seconds late). How old something
      // is goes by the sender's own clock, or a late phone would throw away every snowball in the race.
      const off = Number.isFinite(d[4]) ? clock * 10 - d[4] : 0,
        q = [...e];
      q[7] = e[7] + off;
      if (e[1] === 'drop' || !(Math.abs(q[7] / 10 - clock) > 5)) happen(q);
    }
}
function crashed(r) {
  const o = ground(r.s, r.x, 0.5);
  for (let i = 0; i < 34; i++) puff(o.x + rn(), o.y + Math.random() * 0.6, o.z + rn(), rn() * 8, 1 + Math.random() * 5, rn() * 8, 0.26, 0.9);
}
// ---- ultra violence: something gallops after whoever is winning ----------------------
function startHunt(o) {
  if (hunt || !zoo || !Rc[o]) return;
  const m = zoo[0];
  m.scale.setScalar(1);
  for (const n in m.k) m.k[n].rotation.set(0, 0, 0);
  m.b.rotation.set(0, 0, 0);
  m.b.position.set(0, 0, 0);
  m.visible = true;
  deck.add(m);
  hunt = { m, o, t: 0, gap: 15, x: Rc[o].x, ph: 0 };
  H.snd.beast(0);
  if (o === me) H.warn('BEAR BEHIND YOU! Boost, jump or keep turning!');
  else H.feed(`A polar bear is after ${H.name(o)}!`);
}
function hunting(t, dt) {
  const h = hunt,
    r = Rc[h.o],
    m = h.m;
  h.t += dt;
  const close = h.t < 5.2 && !h.bit,
    dodge = r.boost > 0 || r.big > 0;
  if (close) h.gap += ((dodge ? 9 : -2.9) - (r.v < 12 ? 2 : 0)) * dt;
  else h.gap += (h.bit ? 3 : 9) * dt;
  if (!h.bit) h.x += (r.x - h.x) * Math.min(1, dt * (h.gap < 4 ? 1.25 : 2.4));
  const s = r.s - Math.max(h.bit ? 0.6 : 1.4, h.gap),
    o = ground(s, h.x);
  h.s = s;
  if (h.gap < 1.9 && close && !dodge) {
    const hit = Math.abs(h.x - r.x) < 1.15 && r.a < 0.9;
    if (hit) {
      h.bit = 1;
      h.t = 6;
      if (drives(h.o)) K.hurt(r, 'eaten');
      const p = ground(r.s, r.x, 0.8);
      if (!(r.ring || (r.inv > 3.2 && !drives(h.o)))) {
        gore(p.x, p.y, p.z, 40, 0.9);
        feathers(p.x, p.y, p.z, 14);
        bones(p.x, p.y, p.z, 5, 0.8);
        word('CHOMP!', p.x / 0.82, p.y + 2.6, p.z / 0.9, 2.4);
        H.snd.chomp();
        view.shake = 0.3;
      }
    } else {
      h.t = 6;
      H.snd.whiff();
      if (h.o === me) H.feed('You dodged the bear!');
    }
  }
  h.ph += (r.v + 4) * dt * 1.15;
  gallop(m, h.ph, h.t > 8 ? 0.3 : 1, dt);
  m.k.jaw.rotation.x += ((h.gap < 4 && close ? 0.7 : 0.15) - m.k.jaw.rotation.x) * Math.min(1, dt * 12);
  m.position.set(o.x, o.y, o.z);
  normalAt(s, h.x, N1);
  Q1.setFromUnitVectors(UP, N1);
  Q2.setFromAxisAngle(UP, o.h + (r.x - h.x) * -0.12);
  m.quaternion.copy(Q1).multiply(Q2);
  if (Math.random() < dt * 40) puff(o.x + rn(), o.y + 0.1, o.z + rn(), rn() * 3, 1.5 + Math.random() * 2, rn() * 3, 0.22, 0.6);
  if (h.t > 8.4 || h.gap > 34) {
    deck.remove(m);
    hunt = null;
  }
}
const N1 = V(),
  Q1 = new T.Quaternion(),
  Q2 = new T.Quaternion(),
  Q3 = new T.Quaternion(),
  A1 = {},
  A2 = {},
  e1 = V(),
  e2 = V(),
  FW = new T.Vector3(0, 0, 1);
function normalAt(s, x, out) {
  const f = (a, b, q) => {
    spot(C, a, b, 0, q);
    q.y += hills(a, b);
    return q;
  };
  f(s + 0.8, x, A1);
  f(s - 0.8, x, A2);
  e1.set(A1.x - A2.x, A1.y - A2.y, A1.z - A2.z);
  f(s, x + 0.7, A1);
  f(s, x - 0.7, A2);
  e2.set(A1.x - A2.x, A1.y - A2.y, A1.z - A2.z);
  out.crossVectors(e1, e2).normalize();
  if (out.y < 0) out.negate();
  return out;
}
export function raceTick(t, dt, u) {
  if (!G) return;
  const was = clock;
  clock = H.time() - COUNT;
  const mineR = Rc[me],
    snd = H.snd;
  for (const q of [3, 2, 1])
    if (was < -q * 0.9 && clock >= -q * 0.9) {
      H.count(q);
      snd.tick();
    }
  if (was < 0 && clock >= 0) {
    H.count('GO!');
    snd.go();
    go();
  }
  // ride everybody this phone is responsible for, in small even steps
  if (show) {
    ceremony(t, dt);
    rubble(dt);
    L.move(C, ground, t, dt, Math.max(0, clock), show.s - 9, cam.p, QUIET);
    fishes(t);
    return;
  }
  let left = Math.min(dt, 0.1);
  while (left > 1e-4) {
    const h = Math.min(left, 1 / 90);
    left -= h;
    if (clock >= 0)
      Rc.forEach((r, o) => {
        if (!drives(o)) return;
        if (o === me)
          r.u += clamp(u - r.u, -h * (u * r.u < r.u * r.u ? 11 : 7), h * (u * r.u < r.u * r.u ? 11 : 7)); // eases in, so a tap isn't a swerve
        else {
          K.steer(C, r, clock);
          const gap = (mineR && !mineR.fin ? mineR.s : r.s) - r.s;
          r.skill = [0.83, 0.9, 0.955][H.lvl()] + ((o * 7) % 5) * 0.014 + clamp(gap / 420, -0.07, [0.05, 0.1, 0.12][H.lvl()]);
          if (r.item >= 0) {
            r.hold = (r.hold ?? 1 + Math.random() * [8, 4, 2][H.lvl()]) - h;
            if (r.hold < 0) {
              r.hold = r.item === K.TRIPLE && r.ammo > 1 ? 0.8 : undefined;
              fire(o);
            }
          }
          botish(r, h);
        }
        if (r.spin > 0) r.spin -= h;
        K.ride(C, r, h, clock, luck(o));
        if (r.swept > 0) {
          r.swept -= h;
          r.tum = 0.3;
          r.v = 32;
          r.inv = Math.max(r.inv, 0.4);
          if (r.swept <= 0) {
            r.tum = 0;
            r.inv = 1.6;
            K.boost(r, 1);
          }
        }
      });
  }
  if (mineR?.want && !(mineR.spin > 0) && !(mineR.tum > 0)) {
    mineR.want = 0;
    fire();
  }
  waits = waits.filter(w => {
    if (clock - w.t < 1.6) return true;
    H.splat('Missed!', H.name(w.o), w.o); // their phone never answered
    return false;
  });
  pulls(dt);
  mates(dt);
  Rc.forEach((r, o) => {
    // the others: carried forward from the last word we had of them
    if (!drives(o) && r.net) {
      const age = Math.min(1.2, (performance.now() - r.net) / 1000 + 0.1),
        e = Math.min(1, dt * 5),
        ts = r.ns + r.nv * age;
      r.v += (r.nv - r.v) * e;
      r.s += r.v * dt;
      r.s += (ts - r.s) * (Math.abs(ts - r.s) > 25 ? 1 : e);
      r.x += (r.nx + clamp(r.nvx * Math.min(age, 0.3), -2, 2) - r.x) * e;
      r.a += (r.na - r.a) * Math.min(1, dt * 9);
      r.vx = r.nvx;
    }
    for (const e of r.ev.splice(0)) happened(r, o, e);
    if (r.fin && drives(o)) fins[o] ??= r.fin;
  });
  if (storm > 0 && (storm -= dt) <= 0) H.storm(0);
  if (REAL) Air.sky.kind = storm > 0 ? 'blizzard' : air;
  {
    const e = Math.min(1, dt * 2.5),
      F = scene.fog;
    F.near += ((storm > 0 ? 6 : L.LOOK[C.land].near) - F.near) * e;
    F.far += ((storm > 0 ? 58 : L.LOOK[C.land].far) - F.far) * e;
    F.color.lerp(storm > 0 ? PALE : FOG.set(L.LOOK[C.land].fog), e);
  }
  litter(t, dt);
  hawks(t, dt);
  fishes(t);
  avalanche(t, dt);
  rubble(dt);
  L.move(C, ground, t, dt, Math.max(0, clock), cam?.s ?? 0, cam?.p ?? [0, 0, 0], snd);
  balls = balls.filter(b => {
    // thrown, bounces and rolls after its target, picking up snow as it goes
    b.t += dt;
    const a = Rc[b.a],
      z = Rc[b.b];
    if (!a || !z) {
      deck.remove(b);
      return false;
    }
    if (b.s0 === undefined) {
      b.s0 = a.s + (z.s > a.s ? 1.2 : -1.2);
      b.x0 = a.x;
      b.far = Math.abs(z.s - a.s);
      b.T = clamp(0.55 + b.far / 75, 0.6, 1.7) * (1 - 0.3 * b.c - (b.best ? 0.1 : 0));
    }
    const u = clamp(b.t / b.T),
      e = u * u * 0.35 + u * 0.65,
      s = b.s0 + (z.s - b.s0) * e,
      x = b.x0 + (z.x - b.x0) * u,
      hopN = Math.max(1, Math.round(b.T * 1.7)),
      big = (0.75 + 1.1 * u) * (1 + 0.3 * b.c),
      o = ground(s, x, 0.42 * big + Math.abs(Math.sin(u * hopN * Math.PI)) * (1.9 - 1.3 * u) + (z.jmp ? z.a * u * u : 0));
    b.position.set(o.x, o.y, o.z);
    b.scale.setScalar(big);
    b.rotation.x += dt * 15;
    b.rotation.y = o.h;
    for (let i = 0; i < 3; i++)
      if (Math.random() < dt * 60)
        puff(o.x + rn() * 0.5, o.y + rn() * 0.5, o.z + rn() * 0.5, rn() * 1.5, 1 + rn(), rn() * 1.5, 0.16 + Math.random() * 0.16, 0.55);
    if (u < 1) return true;
    deck.remove(b);
    if (b.a === me && !drives(b.b) && !(clock - (told[b.b] ?? -9) < 1.5)) waits.push({ o: b.b, t: clock });
    hurtBy(b.b, b.a, 'ball', 0, b.c);
    return false;
  });
  const every = [0, 30, 20, 12][H.gore()];
  if (every && host() && clock > 9) {
    chase += dt;
    if (chase > every && !hunt) {
      chase = 0;
      const o = ranks().find(o => !fins[o]);
      if (o !== undefined && Rc[o].s < C.L - 170) say('bear', o, o);
    }
  }
  if (hunt) hunting(t, dt);
  C.boxes.forEach((b, i) => {
    if (!mineR || Math.abs(b.q.s - (cam?.s ?? 0)) > 150) {
      b.visible = false;
      return;
    }
    const got = mineR.got[b.q.id],
      away = got !== undefined && clock - got < 3;
    if (away && b.visible && REAL && Heavy.running()) {
      patch(b.q.s, b.q.x);
      const h = head(C, b.q.s);
      planks(b.position.x, b.position.y, b.position.z, 9, Math.sin(h) * mineR.v * 0.5, 2.5, Math.cos(h) * mineR.v * 0.5);
    }
    b.visible = !away;
    b.rotation.set(0.3, t * 1.6 + i, 0.2);
    b.position.y = b.y0 + 0.14 * Math.sin(t * 3 + i);
    b.scale.setScalar(got !== undefined ? clamp((clock - got - 3) * 4, 0.01, 1) : 1);
  });
  pens.forEach((k, o) => dressed(k, Rc[o], t, dt));
  shoot(t, dt);
}
// ---- racing each other --------------------------------------------------------------
// Tap right on GO: a head start. Too soon and the belly just spins on the snow.
export function ready() {
  if (clock <= 0 && clock > -2.8 && tapAt < -5) {
    tapAt = clock;
    if (clock < -0.4) {
      H.pop('Too early!');
      H.snd.thud(2);
    } else H.snd.tick();
    return true;
  }
  if (clock > 0 && clock < 0.25 && tapAt < -5 && Rc[me]) {
    tapAt = clock;
    K.boost(Rc[me], 1.3);
    H.pop('Perfect start!');
    H.snd.power();
    return true;
  }
  return false;
}
function go() {
  Rc.forEach((r, o) => {
    if (!drives(o)) return;
    if (o === me ? tapAt > -0.4 : r.quick) {
      r.v = 8;
      K.boost(r, 1.3);
      if (o === me) {
        H.pop('Perfect start!');
        H.snd.power();
      }
    }
  });
}
function botish(r, h) {
  // bots don't really carve; a long bend earns them the same small push
  const b = Math.abs(K.bend(C, r.s));
  if (b > 0.008 && r.a <= 0 && r.tum <= 0) {
    r.cv = (r.cv || 0) + h;
    if (r.cv > 1.5) {
      r.cv = -1.5;
      if (Math.random() < [0.25, 0.6, 0.85][H.lvl()]) K.boost(r, 0.6);
    }
  } else r.cv = Math.min(0, (r.cv || 0) + h);
  if (r.jmp && r.a > 1.5 && r.va > 1 && r.tr <= 0 && Math.random() < h * 2.5) K.trick(r);
}
function mates(dt) {
  // drafting and shoving, for everybody this phone rides
  if (clock <= 0) return;
  Rc.forEach((r, o) => {
    if (!drives(o) || r.fin) return;
    r.bump = Math.max(0, (r.bump || 0) - dt);
    let draft = false;
    for (const q of Rc) {
      if (q === r || q.fin) continue;
      const ds = q.s - r.s,
        dx = q.x - r.x,
        d = Math.hypot(ds, dx),
        w = 1.1 + (q.big > 0 ? 0.7 : 0) + (r.big > 0 ? 0.5 : 0) + (q.sled > 0 ? 0.5 : 0);
      if (ds > 2 && ds < 15 && Math.abs(dx) < 1.5 && r.a <= 0 && r.v > 15) draft = true;
      if (d < w && Math.abs(q.a - r.a) < 1.2 && r.tum <= 0 && !(r.ghost > 0 || q.ghost > 0)) {
        const side = Math.sign(dx) || (o % 2 ? 1 : -1),
          heavy = q.big > 0 || q.sled > 0,
          soft = r.big > 0 || r.sled > 0;
        if (!(r.bump > 0)) {
          r.vx -= side * (heavy ? 15 : soft ? 1 : 6 + (q.boost > 0 || q.dr ? 5 : 0) - (r.boost > 0 || r.dr ? 2.5 : 0));
          r.bump = 0.4;
          if (heavy && !soft && K.hurt(r, 'slip')) H.snd.thud(6);
          pens[o].bonk(5);
          pens[q.o].bonk(5);
          const p = ground((r.s + q.s) / 2, (r.x + q.x) / 2, 0.5);
          for (let i = 0; i < 12; i++) puff(p.x, p.y, p.z, rn() * 7, 1 + Math.random() * 3, rn() * 7, 0.16, 0.5);
          if (o === me || q.o === me) {
            H.snd.thud(5);
            view.shake = Math.max(view.shake, 0.1);
          }
        }
      }
    }
    const was = r.line || 0;
    r.line = draft ? was + dt : Math.max(0, was - dt * 2);
    if (o === me && draft && was < 0.15 && r.line >= 0.15) H.snd.whiff();
    if (r.line > 1) {
      r.line = -1.2;
      K.boost(r, 1.1);
      if (o === me) {
        H.pop('Slipstream!');
        H.snd.power();
      }
    }
  });
}
function pulls(dt) {
  // the grapple: reel yourself in, then fly past
  ropes = ropes.filter(q => {
    q.t += dt;
    const a = Rc[q.a],
      b = Rc[q.b],
      gap = b.s - a.s,
      over = q.t > 2.4 || gap < 1.5 || a.fin || b.fin || (drives(q.a) && a.tum > 0);
    if (drives(q.a) && !over && q.t > 0.18) {
      a.v += (Math.max(40, b.v + 14) - a.v) * Math.min(1, dt * 5);
      a.x += (b.x + (a.x > b.x ? 1.5 : -1.5) - a.x) * Math.min(1, dt * 1.6);
      a.inv = Math.max(a.inv, 0.15);
    }
    if (over) {
      if (drives(q.a) && a.tum <= 0) K.boost(a, 0.8);
      deck.remove(q.m);
      return false;
    }
    const p = { ...ground(a.s, a.x, 0.55 + a.a) },
      z = ground(b.s, b.x, 0.55 + b.a),
      u = clamp(q.t / 0.18),
      l = Math.hypot(z.x - p.x, z.y - p.y, z.z - p.z) || 1;
    q.m.position.set(p.x, p.y, p.z);
    q.m.quaternion.setFromUnitVectors(FW, e1.set((z.x - p.x) / l, (z.y - p.y) / l, (z.z - p.z) / l));
    q.m.scale.set(1, 1, l * u);
    return true;
  });
}
function litter(t, dt) {
  // what people have dropped on the piste
  for (const d of [...drops]) {
    d.t += dt;
    const o = ground(d.s, d.x, d.fake ? 0.78 : 0.2 + Math.abs(Math.sin(t * 7 + d.s)) * 0.22 + Math.max(0, 0.5 - d.t) * 3);
    d.m.position.set(o.x, o.y, o.z);
    if (d.fake) d.m.rotation.set(0.3, -t * 1.6 + d.s, Math.PI + 0.2);
    else d.m.rotation.set(Math.sin(t * 9 + d.s) * 0.4, d.s + Math.sin(t * 5) * 0.3, 1.35 + Math.sin(t * 14 + d.s) * 0.3);
    d.m.visible = Math.abs(d.s - (cam?.s ?? 0)) < 150;
    d.m.scale.setScalar(d.fake ? 1 : 1.35);
    if (clock > 0)
      for (const r of Rc) {
        if (!drives(r.o) || r.fin || (r.o === d.a && (d.t < 1.2 || d.ahead)) || r.a > 1 || Math.abs(r.x - d.x) > 1.15 || Math.abs(r.s - d.s) > 1.3) continue;
        if (r.ghost > 0 || r.inv > 0) continue;
        K.hurt(r, 'slip');
        say('pop', d.a, r.o, d.id);
        break;
      }
  }
}
const M1 = new T.Matrix4(),
  P1 = V(),
  S1 = V(),
  E1 = new T.Euler();
function fishes(t) {
  // only the fish close enough to see are drawn at all
  if (!shoal) return;
  const at = cam?.s ?? 0,
    got = Rc[me]?.got || {};
  let n = 0;
  for (const q of (C.shoal ||= C.order.filter(q => q.t === K.FISH))) {
    if (q.s < at - 12) continue;
    if (q.s > at + 120 || n >= 70) break;
    if (got[q.id] !== undefined) continue;
    q.y0 ??= { ...ground(q.s, q.x, q.up + 0.15) };
    const p = q.y0;
    P1.set(p.x, p.y + 0.1 * Math.sin(t * 3.4 + q.s), p.z);
    Q1.setFromEuler(E1.set(0, t * 2.6 + q.s * 0.12, 0.12 * Math.sin(t * 4 + q.s)));
    S1.setScalar(1.12);
    M1.compose(P1, Q1, S1);
    shoal.setMatrixAt(n++, M1);
  }
  shoal.count = n;
  shoal.instanceMatrix.needsUpdate = true;
}
// The hawk soars in ahead of whoever is first, picks a spot, folds and drops on it. It aims once: move and it misses.
let plume = null;
function feather(on) {
  // the same bird as in ultra violence, in a red-tailed hawk's colours
  const m = zoo?.[2]?.b.children[0];
  if (!m) return;
  if (!plume) {
    const a = m.geometry,
      g = a.clone(),
      c = g.attributes.color,
      n = g.attributes.normal,
      p = g.attributes.position,
      b = g.attributes.skinIndex,
      w = g.attributes.skinWeight,
      q = new T.Color(),
      RUST = new T.Color('#c4551f'),
      CREAM = new T.Color('#f0e0c4'),
      HAZEL = new T.Color('#8a5a34');
    for (let i = 0; i < c.count; i++) {
      q.fromBufferAttribute(c, i);
      const tail = b.getX(i) === 3 && p.getZ(i) < -0.62,
        under = clamp(-n.getY(i) * 1.6 - 0.1);
      q.lerp(HAZEL, 0.4);
      if (tail) q.lerp(RUST, 0.85);
      if (under > 0 && !tail && p.getZ(i) < 0.72) q.lerp(CREAM, under * (0.62 + 0.3 * Math.sin(p.getZ(i) * 40)));
      c.setXYZ(i, q.r, q.g, q.b);
    }
    plume = { a, g };
  }
  m.geometry = on ? plume.g : plume.a;
}
function hawks(t, dt) {
  birds = birds.filter(q => {
    q.t += dt;
    const z = Rc[q.b],
      u = q.t / q.T,
      k = clamp((u - 0.66) / 0.34),
      out = q.t - q.T;
    if (!z || out > 1.5) {
      H.track(q.b, 0);
      if (q.a === me) {
        H.pip(0);
        view.pip = null;
      }
      if (q.m) deck.remove(q.m);
      if (q.ring) deck.remove(q.ring);
      return false;
    }
    if (!q.m && zoo && !birds.some(x => x !== q && x.m)) {
      q.m = zoo[2];
      feather(true);
      for (const n in q.m.k) q.m.k[n].rotation.set(0, 0, 0);
      q.m.b.rotation.set(0, 0, 0);
      q.m.b.position.set(0, 0, 0);
      q.m.scale.setScalar(1.45);
      q.m.visible = true;
      deck.add(q.m);
    }
    if (!q.ring) {
      q.ring = new T.Mesh(
        FLAT,
        new T.MeshBasicMaterial({
          map: ringT(),
          transparent: true,
          depthWrite: false,
          toneMapped: false,
          polygonOffset: true,
          polygonOffsetFactor: -5,
        }),
      );
      deck.add(q.ring);
    }
    const locked = u > 0.72;
    if (locked && q.lx === undefined) {
      q.lx = clamp(z.x + z.vx * 0.3 + q.err * 0.55, -wide(C, z.s), wide(C, z.s));
      if (q.b === me) H.snd.tick();
    }
    const rx = q.lx ?? z.x + Math.sin(q.t * 5) * 0.5,
      o1 = ground(z.s + (out > 0 ? -2 : 0), rx, 0.09);
    q.ring.visible = out < 0.15;
    q.ring.position.set(o1.x, o1.y, o1.z);
    normalAt(z.s, rx, N1);
    q.ring.quaternion.setFromUnitVectors(UP, N1);
    q.ring.scale.setScalar(locked ? 2.7 : 4.6 - 1.9 * clamp(u / 0.72));
    q.ring.material.color.set(locked ? '#ff2a1a' : '#ffd62e');
    const e = k * k,
      sx = 5.5 * Math.sin(q.t * 1.7 + q.b),
      s = z.s + (out < 0 ? (40 - 14 * clamp(u / 0.66)) * (1 - e) + 1.1 * e : 1.1 + out * 9 + out * out * 7),
      x = out < 0 ? sx * (1 - e) + rx * e : rx + sx * clamp(out) * 0.8,
      up = out < 0 ? (13 - 3.5 * clamp(u / 0.66)) * (1 - e) + 1.25 * e : 1.25 + 4.5 * out + 4 * out * out,
      th = Rc[q.a],
      go = th && th !== z ? clamp(q.t / 1.15) : 1,
      gm = go * go * go,
      away = th ? th.s + 1.5 + q.t * 8 + q.t * q.t * 13 : 0,
      o = ground(go < 1 ? away + (s - away) * gm : s, go < 1 ? th.x + (x - th.x) * gm : x, go < 1 ? 1.6 + 6.5 * go + (up - 8.1) * gm : up); // it takes off from whoever sent it, in plain sight
    if (q.m) {
      const K0 = q.m.k,
        beat = Math.sin(q.t * (out > 0 ? 17 : 9)),
        to = (b, a, v, r = 14) => {
          b.rotation[a] += (v - b.rotation[a]) * (1 - Math.exp(-r * dt));
        },
        dive = k > 0 && out < 0 ? 1 : 0,
        fl = clamp((k - 0.72) / 0.28) * dive,
        wi = dive ? -0.15 + 1 * fl : 0.12 + 0.5 * beat * (out > 0 ? 1.2 : u < 0.3 ? 0.35 : 0.8),
        wo = dive ? 0.15 + 0.3 * fl : 0.35 * Math.sin(q.t * (out > 0 ? 17 : 9) - 1),
        sw = dive ? 0.95 * (1 - fl) : 0.08;
      to(K0.wiL, 'z', wi);
      to(K0.wiR, 'z', -wi);
      to(K0.woL, 'z', wo);
      to(K0.woR, 'z', -wo);
      to(K0.wiL, 'y', sw);
      to(K0.wiR, 'y', -sw);
      to(K0.woL, 'y', sw * 1.3);
      to(K0.woR, 'y', -sw * 1.3);
      to(K0.legL, 'x', fl ? -0.9 : 0.9);
      to(K0.legR, 'x', fl ? -0.9 : 0.9);
      to(K0.jaw, 'x', fl || (out > 0 && out < 0.4) ? 0.4 : 0);
      to(K0.tail, 'x', -0.4 * fl);
      to(q.m.b, 'x', dive ? 0.75 * (1 - fl) - 0.4 * fl : out > 0 ? -0.4 : 0.05);
      q.m.position.set(o.x, o.y, o.z);
      if (q.a === me && q.b !== me) {
        const p = { ...ground(z.s - 5.2, z.x + (z.x > 0 ? -1.9 : 1.9), 1.9) },
          l = ground(z.s + 2.5, z.x, 2.1 - 0.5 * clamp((u - 0.7) / 0.3) + 1.2 * clamp(out));
        view.pip = { p: [p.x, p.y, p.z], l: [l.x, l.y, l.z], r: H.pip(1, q.b, q.did) };
      }
      const h = o.h + (out < 0 && go >= 1 ? Math.PI : 0);
      q.yaw = q.yaw === undefined ? h : q.yaw + wrapAng(h - q.yaw) * Math.min(1, dt * (out > 0 ? 7 : 9));
      q.m.rotation.set(0, q.yaw, 0);
    }
    if (!q.bit && out >= 0) {
      q.bit = 1;
      for (let i = 0; i < 16; i++) puff(o1.x + rn(), o1.y + 0.2, o1.z + rn(), rn() * 6, 1 + Math.random() * 4, rn() * 6, 0.2, 0.7);
      hurtBy(q.b, q.a, 'hawk', q.lx ?? rx);
      if (q.a === me || q.b === me) H.snd.whiff();
    }
    return true;
  });
}
const FLAT = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
let ringC = null;
const ringT = () =>
  (ringC ||= paper(256, 256, x => {
    x.strokeStyle = '#fff';
    x.lineWidth = 16;
    x.beginPath();
    x.arc(128, 128, 108, 0, 7);
    x.stroke();
    x.lineWidth = 10;
    for (let i = 0; i < 4; i++) {
      x.save();
      x.translate(128, 128);
      x.rotate((i * Math.PI) / 2);
      x.beginPath();
      x.moveTo(0, -122);
      x.lineTo(0, -62);
      x.stroke();
      x.restore();
    }
  }));
// The avalanche: starts well behind whoever is last and rolls at just under racing speed, so only a crash lets it catch you.
const PALE = new T.Color('#dfeaf1'),
  FOG = new T.Color(),
  front = () => (slide ? slide.s0 + 25.6 * Math.max(0, clock - slide.t0) : -1e9);
function avalanche(t, dt) {
  if (C.land !== 0) return;
  const l = leader();
  if (!slide && host() && l !== undefined && Rc[l].s > C.L * 0.7 && clock > 5) {
    const last = Math.min(...Rc.filter((r, o) => !fins[o]).map(r => r.s));
    say('slide', l, -1, Math.round((last - 48) * 10));
  }
  if (!slide) return;
  const f = front(),
    at = cam?.s ?? 0,
    d = at - f;
  Rc.forEach((r, o) => {
    if (drives(o) && !r.fin && !(r.swept > 0) && r.inv <= 0 && r.s < f && r.s > f - 30 && !(r.sled > 0) && !(r.ghost > 0)) {
      r.swept = 1.8;
      r.tum = 0.3;
      r.dr = 0;
      if (o === me) {
        H.feed('Swept away! Hang on.');
        H.snd.thud(9);
      }
    }
  });
  if (f > C.L + 60 || d > 95 || d < -140) {
    if (dust) dust.visible = false;
    return;
  }
  if (!dust) {
    dust = L.billows(64);
    G.add(dust);
    dust.b = Array.from({ length: 64 }, (_, i) => [Math.random(), Math.random(), Math.random() * 6, 1 + Math.random()]);
  }
  dust.visible = true;
  view.shake = Math.max(view.shake, 0.11 * clamp(1 - Math.abs(d) / 60));
  H.snd.rumble(clamp(1 - Math.abs(d) / 90));
  dust.b.forEach(([a, b, c, m], i) => {
    const arm = i > 27,
      w = wide(C, f) + 3,
      s = arm ? f - 6 + 46 * a : f - 10 * a,
      x = arm ? (i % 2 ? 1 : -1) * (w + 3.4 + 3 * b) : (b * 2 - 1) * w,
      big = (arm ? 1.5 + 1.1 * m * (1 - a * 0.7) : 1.7 + m) * (1 + 0.16 * Math.sin(t * 6 + c)),
      o = ground(s, x, arm ? 0.6 : 0.4 + 3.6 * a * (0.6 + 0.4 * Math.sin(t * 5 + c)));
    P1.set(o.x, o.y, o.z);
    Q1.setFromEuler(E1.set(t * 3.5 + c, c, 0));
    {
      const q = cam && Math.hypot(o.x - cam.p[0], o.y - cam.p[1], o.z - cam.p[2]) < big + 5.5 ? 0.001 : 1;
      S1.set(big * q, big * 0.85 * q, big * q);
    }
    M1.compose(P1, Q1, S1);
    dust.setMatrixAt(i, M1);
    if (Math.random() < dt * 5)
      puff(
        o.x + rn() * 3,
        o.y + big * 0.8,
        o.z + rn() * 3,
        rn() * 6 + Math.sin(o.h) * 14,
        2 + Math.random() * 5,
        rn() * 6 + Math.cos(o.h) * 14,
        0.5 + Math.random() * 0.5,
        0.9,
      );
  });
  dust.instanceMatrix.needsUpdate = true;
}
const mineOnly = (o, f) => {
  if (o === me) f();
};
function happened(r, o, e) {
  const snd = H.snd,
    k = pens[o];
  if (['crash', 'ball', 'eaten', 'hawk', 'slip', 'burn', 'train'].includes(e.k)) {
    crashed(r);
    {
      const p = ground(r.s, r.x, 0.8);
      for (let i = 0; i < (e.n || 0) * 5; i++) puff(p.x, p.y, p.z, rn() * 9, 3 + Math.random() * 4, rn() * 9, 0.2, 1, FIRE);
    }
    k.dizzy = 1.4;
    {
      // the wipeout, felt hardest by whoever it happens to and a little by anybody riding close
      const p = ground(r.s, r.x, 0.8),
        q = Rc[me],
        far = q ? Math.hypot(q.s - r.s, q.x - r.x) : 99;
      k.bonk(9);
      if (o === me || far < 14) bigHit({ x: p.x, y: p.y, z: p.z, s: 1, mine: o === me, near: o === me ? 1 : 0.4 * (1 - far / 14), hold: o === me });
      if (o === me) snd.thud(9);
      if (o === me) H.film?.(e.k);
    }
  }
  if (e.k === 'crate') {
    const b = C.things[e.id].box;
    if (b) burst(b.position.x, b.position.y, b.position.z, 22, 4);
    mineOnly(o, () => {
      snd.box();
      if (e.i === K.SHIELD) {
        H.pop('Life ring!');
        H.feed('It blocks the next hit.');
      } else if (e.sp) {
        H.pop('Saved!');
        H.feed(`${K.ITEMS[e.i].name} is up next.`);
        H.item();
      } else if (e.i < 0) {
        H.pop('Bonus fish!');
        H.fish();
      } else {
        r.spin = 0.9;
        H.item();
      }
    });
  }
  if (e.k === 'boost' || e.k === 'pad') mineOnly(o, snd.power);
  if (e.k === 'jump')
    mineOnly(o, () => {
      snd.boing();
      if (jumps++ < 2) H.pop('Tap for tricks!');
    });
  if (e.k === 'vent') {
    const p = ground(r.s, r.x, 0.3);
    for (let i = 0; i < 30; i++) puff(p.x + rn(), p.y, p.z + rn(), rn() * 4, 5 + Math.random() * 9, rn() * 4, 0.4, 1);
    mineOnly(o, () => {
      snd.boing();
      snd.whiff();
      if (jumps++ < 3) H.pop('Tap for tricks!');
    });
  }
  if (e.k === 'burn') {
    const p = ground(r.s, r.x, 0.3);
    for (let i = 0; i < 26; i++) puff(p.x + rn(), p.y, p.z + rn(), rn() * 5, 3 + Math.random() * 6, rn() * 5, 0.24, 0.9, FIRE);
    mineOnly(o, () => H.feed('Hot hot hot! Hop over the lava.'));
  }
  if (e.k === 'train')
    mineOnly(o, () => {
      snd.thud(9);
      snd.thud(6);
      H.feed('Hit by the train! Take the ramp.');
    });
  if (e.k === 'trick') {
    k.trick = 1 + e.i;
    k.tt = 0;
    mineOnly(o, () => snd.squeak(5));
  }
  if (e.k === 'fish') {
    const q = C.things[e.id];
    mineOnly(o, () => {
      snd.fish(r.fish);
      H.fish();
      const p = q.y0;
      if (p) for (let i = 0; i < 6; i++) sparkle(p.x, p.y, p.z, FIRE);
    });
  }
  if (e.k === 'spark') mineOnly(o, () => snd.fish(e.i * 4));
  if (e.k === 'carved') {
    const p = ground(r.s, r.x, 0.3);
    burst(p.x, p.y, p.z, 14, 4, Array(6).fill(SPARK[e.i]));
    mineOnly(o, () => {
      snd.power();
      H.pop(['', 'Drift boost!', 'Big drift boost!', 'MEGA DRIFT!'][e.i]);
    });
  }
  if (['ghost', 'sled', 'big'].includes(e.k)) mineOnly(o, snd.power);
  if (e.k === 'hop') {
    k.sv = 4;
    mineOnly(o, () => {
      snd.squeak(3);
      H.did?.('hop');
    });
  }
  if (e.k === 'drift') mineOnly(o, () => H.did?.('drift'));
  if (e.k === 'land') {
    k.bonk(e.big ? 7 : 4);
    const q = ground(r.s, r.x, 0.1);
    for (let i = 0; i < (e.big ? 26 : 10); i++) puff(q.x + rn(), q.y, q.z + rn(), rn() * 6, 1 + Math.random() * 3, rn() * 6, 0.2, 0.6);
    mineOnly(o, () => {
      if (e.n > 0) {
        H.pop([TRICKS[r.tt % 3], 'Double trick!', 'TRIPLE TRICK!', 'UNREAL!'][Math.min(3, e.n - 1)]);
        snd.power();
      } else if (e.n < 0) H.pop('Wobbly landing');
      snd.thud(e.big ? 6 : 3);
      if (e.big) view.shake = Math.max(view.shake, 0.12);
    });
  }
  if (e.k === 'snowman' || e.k === 'smash') {
    const q = C.things[e.id],
      p = ground(q.s, q.t === K.ROLL ? K.rollX(q, clock) : q.x, 0.8);
    if (q.t === K.ROLL && o === me) q.gone = 1;
    for (let i = 0; i < 40; i++) puff(p.x + rn(), p.y + rn(), p.z + rn(), rn() * 9, 1 + Math.random() * 6, rn() * 9, 0.3, 0.9);
    if (q.at) {
      q.at[0].setMatrixAt(q.at[1], ZERO);
      q.at[0].instanceMatrix.needsUpdate = true;
    }
    mineOnly(o, () => snd.thud(8));
  }
  if (e.k === 'saved')
    mineOnly(o, () => {
      snd.boing();
      H.feed('Blocked by your life ring!');
    });
  if (e.k === 'bank') mineOnly(o, () => snd.thud(3));
  if (e.k === 'fin')
    mineOnly(o, () => {
      snd.win();
      H.done();
    });
}
// ---- wipeouts: one gag for each thing you can hit, and a much worse one with ultra violence on ---------
const WHY = ['', 'tree', 'roll', 'burn', 'fall', 'train', 'hawk'],
  LONG = [1, 1.2, 1.2, 1.25, 1.2, 1.9, 1.7];
let debris = [],
  stains = [],
  eyeG = null,
  iceM = null,
  runners = null;
const eyeball = () => {
  if (!eyeG) {
    const g = new T.SphereGeometry(0.13, 18, 14),
      p = g.attributes.position,
      c = new Float32Array(p.count * 3),
      q = new T.Color();
    for (let i = 0; i < p.count; i++) {
      const z = p.getZ(i) / 0.13;
      q.set(z > 0.93 ? '#0a0a0c' : z > 0.8 ? '#6b3a1c' : z < -0.86 ? '#c22a30' : '#fbfbf6').toArray(c, i * 3);
    }
    g.setAttribute('color', new T.BufferAttribute(c, 3));
    eyeG = [g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.12 })];
  }
  const m = new T.Mesh(...eyeG);
  m.castShadow = true;
  return m;
};
function fling(m, s, x, up, vs, vx, va) {
  deck.add(m);
  debris.push({ m, s, x, a: up, vs, vx, va, r: [rn() * 16, rn() * 16], t: 0 });
  if (debris.length > 40) deck.remove(debris.shift().m);
}
function stain(s, x, size) {
  const M = goreMats(),
    m = new T.Mesh(FLAT, M[1 + ((Math.random() * 2) | 0)]),
    o = ground(s, x, 0.05);
  m.position.set(o.x, o.y, o.z);
  normalAt(s, x, N1);
  Q1.setFromUnitVectors(UP, N1);
  Q2.setFromAxisAngle(UP, Math.random() * 6.28);
  m.quaternion.copy(Q1).multiply(Q2);
  m.scale.setScalar(size);
  m.renderOrder = 1;
  deck.add(m);
  stains.push(m);
  if (stains.length > 26) deck.remove(stains.shift());
}
function burstOpen(r, n = 34) {
  const p = { ...ground(r.s, r.x, 0.7) };
  gore(p.x, p.y, p.z, n, 0.95);
  feathers(p.x, p.y, p.z, 12);
  stain(r.s, r.x, 3 + Math.random());
  for (let i = 0; i < 4; i++) stain(r.s + rn() * 5, r.x + rn() * 5, 0.6 + Math.random() * 0.9);
  for (const d of [-1, 1])
    fling(eyeball(), r.s, r.x + d * 0.15, 1, r.v * 0.5 + 3 + Math.random() * 5, d * (1 + Math.random() * 2.5), 5 + Math.random() * 3);
  if (r.o === me || Math.abs(r.s - (cam?.s ?? 0)) < 60) H.snd.chomp();
}
// Round both sides of the tree at once: the halves carry on down the mountain without each other.
function split(k, r, all) {
  const c = cutUp(k, all ? ['head', 'top', 'legs', 'fins'] : ['head', 'top', 'legs']),
    v = r.v * 0.5;
  fling(c.top, r.s, r.x - 0.4, 0.9, v + 5, -4 - Math.random() * 2, 5);
  fling(c.legs, r.s, r.x + 0.4, 0.5, v + 4, 4 + Math.random() * 2, 3.5);
  fling(c.head, r.s, r.x, 1.4, v + 9, rn() * 3, 9);
  c.fins?.forEach((G, i) => fling(G, r.s, r.x, 1, v + rn() * 8, i ? 6 : -6, 7));
}
// A crash without a joke in it, or a joke that leaves the body whole: a real tumble. The race still says where it is
const slopeOf = k => {
  const P = { x: 0, y: 0, z: 0, n: new T.Vector3(0, 1, 0) };
  k.under = P;
  return { h: (x, z) => P.y - ((x - P.x) * P.n.x + (z - P.z) * P.n.z) / Math.max(0.3, P.n.y), n: (x, z, o) => o.copy(P.n), ice: () => true, sea: undefined };
};
// The mountain near a crash, flat enough: planks and hats lie on this
let patchN = 0;
function patch(s, x) {
  const o = { ...ground(s, x) },
    n = new T.Vector3(0, 1, 0);
  normalAt(s, x, n);
  const q = new T.Quaternion().setFromUnitVectors(UP, n);
  Heavy.ground('patch' + ++patchN, { boxes: [[o.x - n.x, o.y - n.y, o.z - n.z, [60, 1, 60], q]], sea: -1e9 });
}
function spill(k, r) {
  const o = { ...ground(r.s, r.x) },
    v = Math.max(6, r.v),
    d = k.fall([Math.sin(o.h) * v * 0.7, 2.4, Math.cos(o.h) * v * 0.7], slopeOf(k));
  if (!d) return;
  const hit = r.gag === 1 ? -0.7 : 0.5; // off a tree it comes back at you, otherwise it goes on over its own beak
  d.push(Math.sin(o.h) * 5 * hit + rn() * 4, r.gag === 5 ? 13 : 3.4, Math.cos(o.h) * 5 * hit + rn() * 4, 0.95, rn() * 1.4);
  k.g0 = r.gag;
  if (r.o === me || Math.abs(r.s - (cam?.s ?? 0)) < 40) {
    patch(r.s, r.x);
    if (Math.random() < 0.6) shed(k, Math.sin(o.h) * v * 0.6, 5, Math.cos(o.h) * v * 0.6);
  }
}
function wipe(k, r) {
  // it starts
  k.gt = 0;
  k.at = null;
  k.g = r.gag || 0;
  k.red = 0;
  if (!r.gag) return void spill(k, r);
  const lvl = H.gore(),
    red = Math.random() < [0, 0.45, 0.75, 1][lvl],
    near = r.o === me || Math.abs(r.s - (cam?.s ?? 0)) < 55,
    p = { ...ground(r.s, r.x, 0.7) };
  k.red = red ? 1 : 0;
  if (!red && r.gag !== 2 && r.gag !== 3 && r.gag !== 4) spill(k, r);
  if (near) H.tell(red && Math.random() < 0.5 ? 'gone' : r.gag === 1 && landNow === 1 ? 'rock' : WHY[r.gag], -1, r.o); // no trees in a cave
  if (k.g === 1 && red) {
    k.gone = 1;
    split(k, r);
    burstOpen(r, 46);
    bones(p.x, p.y, p.z, 5, 0.8);
    word('SPLORCH!', p.x / 0.82, p.y + 3.5, p.z / 0.9, 1.56);
  } else if (k.g === 1) {
    word('BONK!', p.x / 0.82, p.y + 3.5, p.z / 0.9, 1.36);
    for (let i = 0; i < 24; i++) puff(p.x + rn(), p.y, p.z + rn(), rn() * 6, 2 + Math.random() * 4, rn() * 6, 0.26, 0.8);
  }
  if (k.g === 2) {
    if (red) burstOpen(r, 20);
    word(red ? 'SQUISH!' : 'FLAT!', p.x / 0.82, p.y + 3.5, p.z / 0.9, 1.36);
  }
  if (k.g === 3) {
    k.effect('coal');
    word(red ? 'SIZZLE!' : 'HOT!', p.x / 0.82, p.y + 3.5, p.z / 0.9, 1.36);
  }
  if (k.g === 4) {
    iceM ||= [
      new T.BoxGeometry(1.35, 1.25, 1.9),
      new T.MeshStandardMaterial({ color: '#a9e2ff', transparent: true, opacity: 0.5, roughness: 0.06, normalMap: tex('ice_n'), depthWrite: false }),
    ];
    k.cube = new T.Mesh(...iceM);
    deck.add(k.cube);
    word('BRRR!', p.x / 0.82, p.y + 3.5, p.z / 0.9, 1.36);
  }
  if (k.g === 5) {
    word(red ? 'KER-SPLAT!' : 'CHOO CHOO!', p.x / 0.82, p.y + 3.5, p.z / 0.9, 1.7);
    if (red) {
      k.gone = 1;
      split(k, r, 1);
      burstOpen(r, 60);
      bones(p.x, p.y, p.z, 6, 1);
      runners ||= feetOnly();
      runners.visible = true;
      deck.add(runners);
      runners.k = k;
    }
  }
  if (k.g === 6 && red) {
    bones(p.x, p.y + 1.5, p.z, 5, 0.8);
    stain(r.s, r.x, 2);
  }
}
function mend(k, r) {
  // and it is over: good as new, no questions asked
  const p = ground(r.s, r.x, 0.6);
  if (k.gone || k.bones || k.fx === 'coal' || k.cube)
    for (let i = 0; i < 26; i++) puff(p.x + rn() * 0.8, p.y + rn() * 0.8, p.z + rn() * 0.8, rn() * 5, 1 + Math.random() * 3, rn() * 5, 0.3, 0.55);
  k.gone = 0;
  k.rise();
  k.bare(false);
  k.effect('');
  if (k.cube) {
    deck.remove(k.cube);
    k.cube = null;
  }
  if (runners?.k === k) deck.remove(runners);
  if (k.g === 2) k.sv = 14;
  if (r.o === me) {
    k.show(true);
    if (k.g) H.snd.boing();
  }
  if (k.g) k.feel(Math.random() < 0.5 ? 'angry' : 'ko', 1.3);
  k.gt = undefined;
  k.g = 0;
  k.at = null;
}
function gag(k, r, o, t, dt, g) {
  // every frame of it, after the ordinary pose
  k.gt += dt;
  if (k.doll) {
    const u = k.under;
    u.n.copy(N1);
    Object.assign(u, { x: ground(r.s, r.x).x, y: O.y, z: O.z });
    // in an avalanche the race goes on at full speed: the snow takes the body along, or it would be left behind, out of the picture
    const c = clamp((r.v - 12) / 10),
      w = k.at || [O.x, O.y, O.z];
    if (c && k.at) k.doll.toward(k.doll.P[0].x + (O.x - w[0]) * c, k.doll.P[0].y + (O.y - w[1]) * c, k.doll.P[0].z + (O.z - w[2]) * c, 1);
    k.at = [O.x, O.y, O.z];
    k.doll.toward(O.x, c > 0.5 ? Math.max(O.y + 0.3, Math.min(O.y + 2.2, k.doll.y)) : k.doll.y, O.z, 1 - Math.exp(-dt * (k.g0 === 5 ? 9 : 5)));
    const hard = k.doll.hard;
    k.tumble(t, dt);
    if (k.doll.hard > 3 && k.doll.hard !== hard) {
      for (let i = 0; i < 9; i++) puff(k.x + rn() * 0.6, k.y, k.z + rn() * 0.6, rn() * 4, 1 + Math.random() * 3, rn() * 4, 0.24, 0.6);
      H.snd.thud?.(3);
    }
    k.doll.hard *= Math.exp(-dt * 6);
    k.blob.visible = true;
    return;
  }
  const T0 = LONG[k.g] || 1,
    u = clamp(k.gt / T0),
    p = k.p;
  if (k.g === 1) {
    const out = clamp((u - 0.82) / 0.18),
      q = ground(r.s, r.x, 1.02 + 0.9 * out);
    g.position.set(q.x, q.y, q.z);
    Q2.setFromAxisAngle(UP, o.h + 0.4 * Math.sin(k.gt * 9) * (1 - out));
    Q3.setFromAxisAngle(e1.set(1, 0, 0), Math.PI / 2 + 0.1 * Math.sin(k.gt * 23));
    g.quaternion.copy(Q2).multiply(Q3);
    p.all[1].rotation.x = 1.25 + 0.7 * Math.sin(k.gt * 26);
  } else if (k.g === 2) {
    const back = clamp((u - 0.86) / 0.14),
      f = Math.max(back, 1 - clamp(k.gt / 0.07));
    g.scale.set(1.75 - 0.75 * f, 0.1 + 0.9 * f, 1.35 - 0.35 * f);
    const q = ground(r.s, r.x, 0.035);
    g.position.set(q.x, q.y, q.z);
    g.quaternion.copy(Q1.setFromUnitVectors(UP, k.n)).multiply(Q2.setFromAxisAngle(UP, o.h));
  } else if (k.g === 3) {
    if (k.red && k.gt > 0.22 && !k.bones) {
      k.effect('');
      k.bare(true);
      H.snd.rattle?.();
    }
    const y = Math.abs(Math.sin(k.gt * 7.4)) * 1.25 * (1 - u);
    g.position.y += y;
    if (Math.random() < dt * 45) puff(g.position.x + rn() * 0.4, g.position.y + 0.8, g.position.z + rn() * 0.4, rn(), 2, rn(), 0.34, 0.9, SOOT, -1.2);
  } else if (k.g === 4) {
    const sp = k.gt * 7 * (1 - u * 0.6),
      q = ground(r.s, r.x, 0.55);
    g.quaternion.setFromAxisAngle(UP, o.h + sp);
    g.position.set(q.x, q.y - 0.3, q.z);
    if (k.cube) {
      k.cube.position.set(q.x, q.y + 0.08, q.z);
      k.cube.quaternion.copy(g.quaternion);
    }
    if (u > 0.8 && k.cube) {
      deck.remove(k.cube);
      k.cube = null;
      for (let i = 0; i < 30; i++) puff(q.x + rn(), q.y + rn(), q.z + rn(), rn() * 9, 1 + Math.random() * 5, rn() * 9, 0.2, 0.8, FROST);
      H.snd.tick();
      if (k.red) {
        k.gone = 1;
        burstOpen(r, 34);
      }
    }
  } else if (k.g === 5) {
    const y = 10 * Math.sin(Math.PI * clamp(u * 1.08));
    g.position.y += y;
    Q2.setFromAxisAngle(e1.set(1, 0.4, 0.3).normalize(), k.gt * 15);
    g.quaternion.multiply(Q2);
    if (!k.red && Math.abs(u - 0.46) < 0.02)
      for (let i = 0; i < 3; i++) puff(g.position.x, g.position.y + 0.5, g.position.z, rn() * 3, rn() * 3, rn() * 3, 0.4, 0.5, FIRE, 0);
    if (runners?.k === k) {
      const q = ground(r.s + 1 + k.gt * 6, r.x + Math.sin(k.gt * 5) * 1.6, 0.02 + 0.12 * Math.abs(Math.sin(k.gt * 22)));
      runners.position.set(q.x, q.y, q.z);
      runners.rotation.set(0, q.h + 0.5 * Math.cos(k.gt * 5), 0.16 * Math.sin(k.gt * 22));
      runners.scale.setScalar(1.5);
    }
  } else if (k.g !== 6) {
    k.tz = (k.tz || 0) + dt * 13;
    Q2.setFromAxisAngle(e1.set(1, 0.3, 0.2).normalize(), k.tz * Math.min(1, r.tum * 2));
    e2.set(0, 0.5, 0);
    g.position.y += 0.5;
    g.quaternion.multiply(Q2);
    g.position.sub(e2.applyQuaternion(g.quaternion));
  }
}
function rubble(dt) {
  debris = debris.filter(d => {
    d.t += dt;
    if (d.t > 3) {
      deck.remove(d.m);
      return false;
    }
    d.va -= 13 * dt;
    d.a += d.va * dt;
    if (d.a < 0.13) {
      d.a = 0.13;
      d.va = d.va < -1.5 ? -d.va * 0.55 : 0;
      d.vs *= 0.82;
      d.vx *= 0.8;
    }
    d.s += d.vs * dt;
    d.x += d.vx * dt;
    const o = ground(d.s, d.x, d.a);
    d.m.position.set(o.x, o.y, o.z);
    d.m.rotation.x += (d.r[0] + d.vs) * dt;
    d.m.rotation.z += d.r[1] * dt;
    d.m.scale.setScalar(Math.min(1.5, (3 - d.t) * 4));
    return true;
  });
}
const SOOT = new T.Color('#1b1715'),
  FROST = new T.Color('#c9efff');
let jumps = 0;
const TRICKS = ['Backflip!', 'Barrel roll!', 'Helicopter!'],
  SPARK = [null, '#57c8ff', '#ff9b26', '#d15bff'].map(c => c && new T.Color(c));
const ZERO = new T.Matrix4().makeScale(0, 0, 0);
// ---- the groove a belly leaves: a dent with a rim pushed up round it, laid down behind everybody ----------------------------------
const GROOVE = 110; // pieces
let grooveM = null;
function groove(k, r, on) {
  if (!REAL) return;
  let q = k.line;
  if (!q) {
    grooveM ||= new T.MeshStandardMaterial({
      map: paper(64, 8, (x, w, h) => {
        const g = x.createLinearGradient(0, 0, w, 0);
        for (const [a, c] of [[0, 'rgba(255,255,255,0)'], [0.1, 'rgba(255,255,255,.95)'], [0.22, 'rgba(226,238,250,.9)'], [0.3, 'rgba(120,152,196,.8)'], [0.5, 'rgba(150,180,214,.62)'], [0.7, 'rgba(120,152,196,.8)'], [0.78, 'rgba(226,238,250,.9)'], [0.9, 'rgba(255,255,255,.95)'], [1, 'rgba(255,255,255,0)']]) g.addColorStop(a, c);
        x.clearRect(0, 0, w, h);
        x.fillStyle = g;
        x.fillRect(0, 0, w, h);
      }),
      transparent: true,
      depthWrite: false,
      roughness: 0.95,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const g = new T.BufferGeometry(),
      I = [];
    for (let i = 0; i < GROOVE; i++) I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2);
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(GROOVE * 12), 3).setUsage(T.DynamicDrawUsage));
    const N = new Float32Array(GROOVE * 12);
    for (let i = 1; i < N.length; i += 3) N[i] = 1;
    g.setAttribute('normal', new T.BufferAttribute(N, 3));
    g.setAttribute('uv', new T.BufferAttribute(new Float32Array(GROOVE * 8).map((_, i) => (i % 2 ? 0.5 : (i >> 1) % 2)), 2));
    g.setIndex(I);
    q = k.line = { m: new T.Mesh(g, grooveM), n: 0, s: r.s, x: r.x, was: null };
    q.m.frustumCulled = false;
    q.m.receiveShadow = true;
    deck.add(q.m);
  }
  if (!q.m.parent) deck.add(q.m);
  const far = Math.hypot(r.s - q.s, r.x - q.x);
  if (!on || far > 6) {
    q.was = null;
    q.s = r.s;
    q.x = r.x;
    return;
  }
  if (far < 0.55) return;
  const w = 0.42 * k.big,
    side = (r.x - q.x) / Math.max(0.3, r.s - q.s),
    now = [-1, 1].map(d => {
      const o = ground(r.s - d * w * side * 0.7, r.x + d * w, 0.025);
      return [o.x, o.y, o.z];
    });
  if (q.was) {
    const a = q.m.geometry.attributes.position;
    [...q.was, ...now].forEach((v, i) => a.setXYZ((q.n % GROOVE) * 4 + i, ...v));
    a.needsUpdate = true;
    q.n++;
  }
  q.was = now;
  q.s = r.s;
  q.x = r.x;
}
function dressed(k, r, t, dt) {
  // put a penguin on the slope: belly down, leaning into its turns
  if (k.grab > 0) k.grab -= dt;
  const up = K.lift(C, r) + (k.grab > 0 ? 2.6 * Math.sin(clamp(k.grab / 1.15) * Math.PI) : 0),
    o = { ...ground(r.s, r.x, up) },
    on = r.a <= 0;
  k.x = o.x;
  k.y = o.y;
  k.z = o.z;
  k.bigTo = r.big > 0 ? 2 : 1;
  if (r.tum > 0 && k.gt === undefined) wipe(k, r);
  else if (!(r.tum > 0) && k.gt !== undefined) mend(k, r);
  if (k.gt === undefined) k.effect(r.ghost > 0 ? 'ghost' : '');
  if (r.boost > 0.3 && k.gt === undefined && !(k.mindT > 0)) k.feel('smug', 0.3);
  k.ringOn = !!r.ring;
  // on the snowmobile you sit: the machine turns under you, calmly, and you hold on to the bar
  const ridden = REAL && r.sled > 0 && !r.fin;
  k.sit = clamp((k.sit || 0) + (ridden ? dt * 5 : -dt * 4));
  k.sd = (k.sd || 0) + (clamp(r.vx / 16, -0.5, 0.5) - (k.sd || 0)) * Math.min(1, dt * 5);
  const drift = ridden ? k.sd : clamp(r.vx / 14, -0.9, 0.9),
    yaw = o.h - drift * 0.9 - (k.dy = (k.dy || 0) + ((r.dr || 0) * 0.5 - (k.dy || 0)) * Math.min(1, dt * 9));
  k.scared = r.tum > 0 ? 1 : 0;
  k.yaw = yaw;
  k.cheer = r.fin && r.v < 4 && ranks()[0] === r.o ? 1 : 0;
  k.face = Math.atan2((cam?.p[0] ?? 0) - k.x, (cam?.p[2] ?? 0) - k.z);
  if (r.fin && r.v < 1.5) k.yaw = k.face;
  const slow = (r.v < 1.5 && clock < 0) || (r.fin && r.v < 3) || ridden;
  k.pose(t, dt, slow ? 0 : Math.sin(yaw) * Math.max(3, r.v), slow ? 0 : Math.cos(yaw) * Math.max(3, r.v));
  if (!slow || ridden) k.yaw = yaw;
  k.lean = (k.lean || 0) + ((ridden ? k.sd * 0.5 : on ? clamp(r.vx / 10, -1, 1) * 0.5 + (r.dr || 0) * 0.3 : 0) - (k.lean || 0)) * Math.min(1, dt * 8);
  normalAt(r.s, r.x, N1);
  k.n ||= N1.clone();
  k.n.lerp(on ? N1 : UP, Math.min(1, dt * (ridden ? 7 : on ? 14 : 2))).normalize();
  Q1.setFromUnitVectors(UP, k.n);
  Q2.setFromAxisAngle(UP, (k.dk > 0.3 || slow) && !ridden ? k.p.g.rotation.y : yaw);
  Q3.setFromAxisAngle(FW, k.lean);
  groove(k, r, on && r.v > 3 && !(landNow === 2));
  const g = k.p.g;
  g.quaternion.copy(Q1).multiply(Q2).multiply(Q3);
  if (r.o !== me && cam) {
    const d = Math.hypot(o.x - cam.p[0], o.y - cam.p[1], o.z - cam.p[2]);
    k.show(d > (REAL ? 2.4 : 4.2));
    k.blob.visible = d > (REAL ? 2.4 : 4.2) && d < 160;
  }
  if (k.gone) {
    k.show(false);
    k.blob.visible = false;
  } else if (r.o === me) k.blob.visible = true;
  if (r.a > 0 && k.trick && !(r.tum > 0)) {
    k.tt += dt;
    const u = clamp(k.tt / 0.46),
      a = u * u * (3 - 2 * u) * Math.PI * 2;
    Q2.setFromAxisAngle(k.trick === 1 ? e1.set(1, 0, 0) : k.trick === 2 ? FW : UP, k.trick === 1 ? -a : a);
    e2.set(0, 0.5, 0);
    g.position.y += 0.5;
    g.quaternion.multiply(Q2);
    g.position.sub(e2.applyQuaternion(g.quaternion));
  } else if (on) k.trick = 0;
  if (k.gt !== undefined) gag(k, r, o, t, dt, g);
  else k.tz = 0;
  if (k.snowed > 0) {
    k.snowed -= dt;
    if (!k.ball) {
      k.ball = new T.Mesh(kit().ballG, kit().ballM);
      k.ball.castShadow = true;
      deck.add(k.ball);
    }
    const u = clamp(k.snowed / 0.35);
    k.ball.position.set(o.x, o.y + 0.62, o.z);
    k.ball.scale.setScalar(1.75 * u + 0.01);
    k.ball.rotation.set((k.br = (k.br || 0) + dt * 11), o.h, 0);
    if (k.snowed <= 0.3 && !k.burst) {
      k.burst = 1;
      for (let i = 0; i < 26; i++) puff(o.x, o.y + 0.6, o.z, rn() * 9, 1 + Math.random() * 4, rn() * 9, 0.24, 0.7);
    }
  } else if (k.ball) {
    deck.remove(k.ball);
    k.ball = null;
    k.burst = 0;
  }
  if (r.sled > 0 && !r.fin) {
    if (!k.sledO) {
      k.sledO = new T.Mesh(kit().sled, kit().sledM);
      k.sledO.castShadow = true;
    }
    if (!k.sledO.parent) deck.add(k.sledO);
    k.sledO.position.set(o.x, o.y, o.z);
    k.sledO.quaternion.copy(g.quaternion);
    k.sledO.scale.setScalar(1.15);
    if (REAL) {
      const jog = on ? 0.022 * Math.sin(t * 37) + 0.016 * Math.sin(t * 23 + 1) : 0.05,
        p = k.p,
        q = k.sit;
      k.sledO.position.y += jog * 0.6;
      e2.set(0, 0.56 + jog, -0.34).applyQuaternion(g.quaternion);
      g.position.set(o.x, o.y, o.z).add(e2);
      p.tilt.position.set(0, 0, 0);
      p.tilt.rotation.set(0.3 * q, 0, -k.sd * 0.5);
      p.head.rotation.x = -0.18 * q;
      p.fl.forEach((f, i) => f.rotation.set(-1.15 * q, 0, (i ? 1 : -1) * 0.22)); // both on the bar
      p.all[1].rotation.x = -0.9 * q;
      if (on && Math.abs(r.s - (cam?.s ?? 0)) < 60)
        for (let i = 0; i < 4; i++)
          if (Math.random() < dt * 60) {
            // a plume off the track, and a wing of snow from each ski
            const ski = i < 2 ? (i ? 1 : -1) : 0;
            e2.set(ski * 0.55, 0.1, ski ? 1.1 : -1.5).applyQuaternion(g.quaternion);
            puff(o.x + e2.x, o.y + e2.y, o.z + e2.z, Math.cos(o.h) * ski * 3 + rn() * 2 + Math.sin(o.h) * r.v * (ski ? 0.5 : 0.3), ski ? 1.2 : 2.5 + Math.random() * 2.5, -Math.sin(o.h) * ski * 3 + rn() * 2 + Math.cos(o.h) * r.v * (ski ? 0.5 : 0.3), ski ? 0.13 : 0.3, ski ? 0.35 : 0.6);
          }
    } else {
      e2.set(0, 0.78, -0.25).applyQuaternion(g.quaternion);
      g.position.add(e2);
    }
  } else if (k.sledO?.parent) deck.remove(k.sledO);
  if (r.dr && on && Math.abs(r.s - (cam?.s ?? 0)) < 60) {
    const l = K.level(r),
      c = SPARK[l];
    for (let i = 0; i < (l ? 3 : 1); i++)
      if (Math.random() < dt * 60) {
        const x = (i - 1) * 0.35;
        puff(
          o.x + Math.cos(o.h) * x,
          o.y + 0.1,
          o.z - Math.sin(o.h) * x,
          rn() * 4 + Math.cos(o.h) * r.dr * 4,
          1.5 + Math.random() * 3,
          rn() * 4 - Math.sin(o.h) * r.dr * 4,
          l ? 0.15 : 0.2,
          0.45,
          c || undefined,
          11,
        );
      }
  }
  if (r.o === me && r.line > 0.15 && Math.random() < dt * 50) {
    const a = Math.random() * 6.28,
      q = ground(r.s + 5, r.x + Math.cos(a) * 1.7, 0.8 + Math.sin(a) * 0.8);
    puff(q.x, Math.max(q.y, o.y), q.z, -Math.sin(o.h) * 14, 0, -Math.cos(o.h) * 14, 0.12, 0.4, undefined, 0);
  }
  {
    const b = ground(r.s, r.x, 0.03),
      m = k.blob;
    m.position.set(b.x, b.y, b.z);
    Q1.setFromUnitVectors(UP, N1);
    m.quaternion.copy(Q1);
    m.scale.setScalar(Math.max(0.3, k.big * (1 - r.a * 0.16)));
  }
  if (on && r.v > 6 && Math.abs(r.s - (cam?.s ?? 0)) < 60) {
    const n = dt * (r.v * 0.9 + Math.abs(r.vx) * 5 + (r.boost > 0 ? 40 : 0));
    for (let i = 0; i < n || (Math.random() < n - i && i < n + 1); i++) {
      if (i > 6) break;
      const sx = Math.sign(r.vx) * -0.4;
      puff(
        o.x + rn() * 0.7 + Math.cos(o.h) * sx,
        o.y + 0.08,
        o.z + rn() * 0.7 - Math.sin(o.h) * sx,
        Math.sin(o.h) * r.v * 0.35 + Math.cos(o.h) * r.vx * 0.5 + rn() * 2,
        1 + Math.random() * (1.5 + Math.abs(r.vx) * 0.22),
        Math.cos(o.h) * r.v * 0.35 - Math.sin(o.h) * r.vx * 0.5 + rn() * 2,
        0.12 + Math.random() * 0.12,
        0.5,
        r.boost > 0 && Math.random() < 0.5 ? FIRE : undefined,
      );
    }
  }
}
const FIRE = new T.Color('#ffb13d');
const soft = (s, x) => {
  let X = 0,
    Y = 0,
    Z = 0,
    h = 0;
  for (const [d, w] of [
    [-3, 0.2],
    [-1.5, 0.2],
    [0, 0.2],
    [1.5, 0.2],
    [3, 0.2],
  ]) {
    const o = ground(s + d, x);
    X += o.x * w;
    Y += o.y * w;
    Z += o.z * w;
    h += o.h * w;
  }
  O.x = X;
  O.y = Y;
  O.z = Z;
  O.h = h;
  return O;
}; // the snow is made of flat two-metre facets; the camera glides over them
// Which view the rider has picked: 0 far, 1 close, 2 through the eyes. near eases between them; seat is how much of it is eyes.
let picked = 0,
  near3 = 0,
  seat3 = 0,
  sat3 = 0; // on a snowmobile there is more to fit in the picture
export const watch = n => (picked = n);
// your own rider, for the camera check: where it is in the world, or null while there is none
export const rider = () => {
  const k = pens[me];
  if (!k || k.hidden) return null;
  if (k.doll || k.up) return { x: k.x, y: k.y, z: k.z };
  const e = k.p.g.matrixWorld.elements;
  return { x: e[12], y: e[13], z: e[14] };
};
function shoot(t, dt) {
  // the chase camera: behind and above, swinging a little late through the bends
  let r = Rc[me];
  if (!r || (r.fin && r.v < 0.5 && clock - r.fin > 5)) {
    const q = ranks().find(o => !fins[o]);
    if (q !== undefined && r?.fin) r = Rc[q];
  }
  r ||= Rc[ranks()[0]];
  if (!r) return;
  const asp = innerWidth / innerHeight,
    fast = clamp(r.v / 34),
    steady = r === Rc[me] && !r.fin && !(r.tum > 0) && !(r.flat > 0) && !r.ride,
    eyes = picked === 2 && steady ? 1 : 0;
  near3 += ((picked ? 1 : 0) - near3) * Math.min(1, dt * 5);
  seat3 += (eyes - seat3) * Math.min(1, dt * (eyes ? 6 : 12));
  sat3 += ((r.sled > 0 && !r.fin ? 1 : 0) - sat3) * Math.min(1, dt * 3);
  const back = (REAL ? (asp < 1 ? 4.9 : 4.2) + sat3 * 2.1 + fast * 1.1 : (asp < 1 ? 8.2 : 6.8) + fast * 1.6) * (1 - (REAL ? 0.28 : 0.45) * near3) * (1 - seat3) - 0.35 * seat3,
    first = !cam;
  cam ||= { x: r.x, up: 0, h: head(C, r.s), s: r.s, p: [0, 0, 0], l: [0, 0, 0], f: 60 };
  const e = first ? 1 : Math.min(1, dt * (REAL ? 8 : 5));
  cam.v = (cam.v ?? r.v) + (r.v - (cam.v ?? r.v)) * Math.min(1, dt * 11);
  cam.s += cam.v * dt;
  cam.s += (r.s - cam.s) * Math.min(1, dt * (Math.abs(r.s - cam.s) > 30 ? 3 : 10));
  // held upright the picture is narrow: the camera goes all the way out to the bank with its penguin, and all of it stays in the picture,
  // flippers too. The nearer the camera, the less it may lag behind
  const near1 = REAL ? slack(cam.f, asp, back) : asp < 1 ? 0.75 : 1.6;
  cam.x += (r.x - cam.x) * e;
  if (!first) cam.x = Math.max(r.x - near1, Math.min(r.x + near1, cam.x));
  cam.up += (r.a - cam.up) * Math.min(1, dt * 4);
  cam.f += ((asp < 1 ? 64 : 54) + fast * 11 + (r.boost > 0 ? 8 : 0) - cam.f) * Math.min(1, dt * 4);
  const intro = clamp(-clock / 3.6),
    b = soft(cam.s - back, cam.x),
    by = b.y,
    bx = b.x,
    bz = b.z,
    a = soft(cam.s + 7 + fast * 5, cam.x * 0.97),
    lx = a.x,
    ly = a.y,
    lz = a.z,
    m = soft(cam.s, cam.x),
    turn = intro * intro * 2.6,
    rad = back + intro * 2 + (r.fin ? 1.6 * clamp((clock - r.fin) / 2) : 0),
    fin = r.fin ? clamp((clock - r.fin) / 2) : 0,
    an = m.h + Math.PI + turn + fin * 2.5,
    ox = m.x + Math.sin(an) * rad,
    oz = m.z + Math.cos(an) * rad,
    w = Math.max(intro > 0 ? Math.min(1, intro * 3) : 0, clamp(fin * 5)),
    h = (REAL ? 1.95 + sat3 * 0.9 + fast * 0.35 : 4.3 + fast * 0.5) * (1 - (REAL ? 0.2 : 0.36) * near3) * (1 - seat3) + 1.4 * seat3 + cam.up * (0.62 + 0.38 * seat3);
  const px = bx + (ox - bx) * w,
    pz = bz + (oz - bz) * w,
    py = Math.max(by, m.y - 0.5 * w) + h - w * 0.9;
  {
    const k = view.shake * 0.42;
    cam.p = [px + k * (Math.sin(t * 47) + 0.6 * Math.sin(t * 71 + 1)), py + k * (Math.sin(t * 53 + 2) + 0.6 * Math.sin(t * 83)), pz];
  }
  cam.l = [lx + (m.x - lx) * w, ly + 0.9 + cam.up * (0.5 + 0.5 * seat3) + (m.y - ly) * w, lz + (m.z - lz) * w];
  if (clock < -3.3) {
    const u = clamp((clock + COUNT) / (COUNT - 3.4)),
      e = 1 - (1 - u) ** 2.2,
      q = 150 * (1 - e) - 1,
      a = { ...soft(q + 9, 3.5 * Math.sin(q * 0.03)) },
      z = soft(q - 13, 0),
      up = 3.2 + 5.2 * (1 - e),
      f = clamp((clock + 3.6) / 0.3);
    const mix = (i, v, k) => v + (cam[k][i] - v) * f;
    cam.p = [mix(0, a.x, 'p'), mix(1, a.y + up, 'p'), mix(2, a.z, 'p')];
    cam.l = [mix(0, z.x, 'l'), mix(1, z.y + 1, 'l'), mix(2, z.z, 'l')];
  }
  /* first a flight up the course to the start line */ view.track = { p: cam.p, l: cam.l, w: 1 };
  view.fovR = cam.f + 8 * seat3 * (1 - w);
  view.sunAt = [m.x, m.y, m.z];
  // your own penguin is out of the picture while you look through its eyes
  if (pens[me] && !pens[me].hidden) pens[me].p.g.visible = !(seat3 > 0.75 && w < 0.4);
}
export const map = () => Rc.map(r => clamp(r.s / C.L));
export const pilot = u => {
  const r = Rc[me];
  if (r) K.steer(C, r, clock);
  return r ? r.u : 0;
};
export const racePen = o => pens[o],
  myRace = () => Rc[me],
  jump = () => {
    const r = Rc[me];
    if (!r) return;
    if (clock <= 0.25 && ready()) return;
    if (clock > 0 && !K.trick(r)) K.hop(r);
  },
  flick = i => {
    const r = Rc[me];
    return !!r && K.trick(r, i);
  };
