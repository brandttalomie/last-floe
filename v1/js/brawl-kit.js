// Snowbrawl's props: walls, ice blocks, weapons, and everything that gets thrown, dropped or left on the ice.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { ink } from './look.js';
import { deck, snowM } from './world.js';
import { stand } from './batch.js';
import { tex } from './assets.js';
import { reach as outline } from './sim.js';
import { MAPS as ARENAS } from './brawl-sim.js';
const N = tex('ice_n'),
  { PI, sin, cos } = Math,
  C = c => new T.Color(c);
export const paint = (g, c) => {
  if (g.index) g = g.toNonIndexed();
  const p = g.attributes.position,
    a = new Float32Array(p.count * 3),
    q = C(c);
  for (let i = 0; i < p.count; i++) q.toArray(a, i * 3);
  g.setAttribute('color', new T.BufferAttribute(a, 3));
  return g;
};
const lumpy = (g, a = 0.05) => {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      k = 1 + a * Math.sin(x * 7 + z * 3) * Math.sin(y * 6 + x * 2) * Math.sin(z * 8 + 1);
    p.setXYZ(i, x * k, y * k, z * k);
  }
  g.computeVertexNormals();
  return g;
};
const cyl = (c, r, l, x, y, z, r2 = r, n = 12) => paint(new T.CylinderGeometry(r2, r, l, n).rotateX(PI / 2).translate(x, y, z), c),
  up = (c, r, l, x, y, z, r2 = r) => paint(new T.CylinderGeometry(r2, r, l, 12).translate(x, y, z), c),
  box = (c, w, h, d, x, y, z, rx = 0) => paint(new T.BoxGeometry(w, h, d).rotateX(rx).translate(x, y, z), c),
  orb = (c, r, x, y, z, a = 1, b = 1, d = 1) => paint(new T.SphereGeometry(r, 16, 12).scale(a, b, d).translate(x, y, z), c);
export const M = {
  steel: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.36, metalness: 0.35 }),
  prop: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }),
  snow: snowM,
  brick: new T.MeshStandardMaterial({ color: '#eef6fa', roughness: 0.85, normalMap: N, normalScale: new T.Vector2(0.5, 0.5) }),
  char: new T.MeshStandardMaterial({ color: '#17130f', roughness: 1, emissive: '#3a1204', emissiveIntensity: 0.5 }),
  basic: c => new T.MeshBasicMaterial({ color: c, transparent: true, toneMapped: false, depthWrite: false, side: T.DoubleSide }),
  iron: new T.MeshStandardMaterial({ color: '#2b3138', roughness: 0.4, metalness: 0.5 }),
  shell: new T.MeshStandardMaterial({
    color: '#a9eaff',
    transparent: true,
    opacity: 0.3,
    roughness: 0.1,
    emissive: '#4fc3ff',
    emissiveIntensity: 0.5,
    depthWrite: false,
  }),
};
// Clear ice with frosty edges and cracks running through it.
export const ICE = { W: 1.42, H: 1.78, D: 1.3 };
const iceMat = (W, H, D, base) => {
  const m = new T.MeshStandardMaterial({
    color: '#8fdcf5',
    roughness: 0.1,
    transparent: true,
    normalMap: N,
    normalScale: new T.Vector2(0.8, 0.8),
    emissive: '#1a7fa0',
    emissiveIntensity: 0.18,
    depthWrite: false,
  });
  m.onBeforeCompile = q => {
    q.vertexShader = q.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vL;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=position;');
    q.fragmentShader = q.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
    varying vec3 vL; float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}`,
      )
      .replace(
        '#include <opaque_fragment>',
        `vec3 a=abs(vL)/vec3(${(W / 2).toFixed(3)},${(H / 2).toFixed(3)},${(D / 2).toFixed(3)}); float hi=max(a.x,max(a.y,a.z)),lo=min(a.x,min(a.y,a.z)),mid=a.x+a.y+a.z-hi-lo; vec2 q=vL.xy*1.3+vL.zz; float n=ns(q*5.);
    float ed=smoothstep(.72,1.,mid+(n-.5)*.34),cr=smoothstep(.05,0.,abs(ns(q*2.6+4.)-.5))*.55,fr=pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),2.);
    outgoingLight=mix(outgoingLight,vec3(.80,.93,1.),clamp(ed*.85+cr,0.,1.)); diffuseColor.a=clamp(${base}+ed*.6+cr*.6+fr*.35,0.,.96);
    #include <opaque_fragment>`,
      );
  };
  m.customProgramCacheKey = () => 'brawlice' + W + H;
  return m;
};
const blockG = lumpy(new RoundedBoxGeometry(ICE.W, ICE.H, ICE.D, 6, 0.17), 0.09),
  waistG = lumpy(new RoundedBoxGeometry(1.24, 0.72, 1.12, 6, 0.15), 0.1),
  blockM = iceMat(ICE.W, ICE.H, ICE.D, '.30'),
  waistM = iceMat(1.24, 0.72, 1.12, '.26');
const dome = (r, x, y, z, h) => {
  const g = lumpy(new T.SphereGeometry(r, 14, 9), 0.16);
  g.scale(1, h, 1);
  g.translate(x, y, z);
  return g;
};
const capG = mergeGeometries(
  [0, 1, 2, 3, 4, 5, 6, 7, 8]
    .map(i => dome(0.34, ((i % 3) - 1) * 0.4, ICE.H / 2 - 0.02, (Math.floor(i / 3) - 1) * 0.36, 0.36))
    .concat([0, 1, 2, 3, 4, 5, 6].map(i => dome(0.2 + ((i * 7) % 5) * 0.02, Math.cos(i * 0.9) * 0.76, -ICE.H / 2, Math.sin(i * 0.9) * 0.72, 0.6))),
);
export const iceBlock = () => {
    const g = new T.Group();
    g.add(stand(blockG, blockM, { cast: true, order: 4 }), stand(capG, snowM, { cast: true }));
    return g;
  },
  iceWaist = () => stand(waistG, waistM, { order: 4 });
export const lumps = () => {
  const g = new T.Group();
  [
    [-0.12, 0.72, 0.43, 0.17],
    [0.17, 0.5, 0.45, 0.1],
    [0.05, 0.95, 0.37, 0.12],
    [-0.2, 0.42, 0.4, 0.08],
  ].forEach(([x, y, z, r]) => {
    const o = stand(lumpG, snowM);
    o.position.set(x, y, z);
    o.scale.set(r, r, r * 0.5);
    g.add(o);
  });
  return g;
};
const lumpG = lumpy(new T.SphereGeometry(1, 14, 10), 0.2);
// ---- weapons: pointing forward, held at the origin --------------------------------
const teeth = Array.from({ length: 17 }, (_, i) => {
  const u = i / 16;
  return box('#e8edf0', 0.03, 0.05, 0.05, 0, (i % 2 ? 0.115 : -0.075) + 0.02, 0.3 + u * 0.78, 0.78);
});
const blade = (() => {
  const g = new T.BoxGeometry(0.026, 0.085, 1.18, 1, 1, 14),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = (p.getZ(i) + 0.59) / 1.18;
    p.setY(i, p.getY(i) * (u > 0.93 ? 0.35 : 1) + u * u * 0.2);
    if (p.getY(i) < u * u * 0.2) p.setX(i, p.getX(i) * 0.15);
  }
  g.computeVertexNormals();
  g.translate(0, 0, 0.78);
  return paint(g, '#eef4f8');
})();
export const GUNS = {
  shotgun: mergeGeometries([
    cyl('#3d444b', 0.055, 0.86, -0.058, 0.05, 0.46),
    cyl('#3d444b', 0.055, 0.86, 0.058, 0.05, 0.46),
    cyl('#14181b', 0.044, 0.02, -0.058, 0.05, 0.9),
    cyl('#14181b', 0.044, 0.02, 0.058, 0.05, 0.9),
    cyl('#8a4b22', 0.085, 0.28, 0, -0.03, 0.42),
    box('#8a4b22', 0.1, 0.2, 0.42, 0, -0.1, -0.24, -0.24),
    box('#565f67', 0.15, 0.17, 0.26, 0, 0.01, 0.02),
    orb('#ffc51f', 0.025, 0, 0.12, 0.84),
  ]),
  minigun: mergeGeometries([
    cyl('#e8b21e', 0.17, 0.34, 0, 0, 0.02),
    cyl('#30373d', 0.19, 0.08, 0, 0, 0.22),
    box('#30373d', 0.08, 0.2, 0.1, 0, 0.22, 0),
    box('#30373d', 0.26, 0.06, 0.1, 0, 0.32, 0),
    box('#4d6a3a', 0.3, 0.3, 0.34, -0.26, -0.14, -0.04),
    box('#e8b21e', 0.31, 0.05, 0.35, -0.26, -0.06, -0.04),
    cyl('#565f67', 0.12, 0.2, 0, 0, -0.22),
  ]),
  barrels: mergeGeometries([
    ...Array.from({ length: 6 }, (_, i) => cyl('#59636b', 0.034, 0.72, Math.cos((i * PI) / 3) * 0.098, Math.sin((i * PI) / 3) * 0.098, 0.6)),
    cyl('#30373d', 0.15, 0.05, 0, 0, 0.56),
    cyl('#30373d', 0.15, 0.06, 0, 0, 0.93),
  ]),
  bazooka: mergeGeometries([
    cyl('#5b7040', 0.14, 1.35, 0, 0, 0.12),
    cyl('#46562f', 0.15, 0.16, 0, 0, 0.74, 0.2),
    cyl('#46562f', 0.22, 0.18, 0, 0, -0.58, 0.15),
    box('#30373d', 0.07, 0.2, 0.1, 0, -0.2, 0.2),
    box('#30373d', 0.06, 0.13, 0.16, -0.17, 0.13, 0.18),
    cyl('#e8413c', 0.115, 0.2, 0, 0, 0.84),
    cyl('#f7f3e6', 0.11, 0.22, 0, 0, 1.03, 0.012),
    box('#ffc51f', 0.29, 0.05, 0.1, 0, 0, -0.2),
  ]),
  flame: mergeGeometries([
    cyl('#3d444b', 0.045, 0.75, 0, 0, 0.42),
    cyl('#c9361f', 0.085, 0.3, 0, 0, 0.12),
    cyl('#ffb52b', 0.075, 0.13, 0, 0, 0.82, 0.1),
    box('#30373d', 0.07, 0.2, 0.1, 0, -0.14, 0.05),
    up('#d8321e', 0.15, 0.55, -0.42, 0.06, -0.72),
    up('#d8321e', 0.15, 0.55, -0.12, 0.06, -0.72),
    orb('#ffc51f', 0.15, -0.42, 0.34, -0.72, 1, 0.5, 1),
    orb('#ffc51f', 0.15, -0.12, 0.34, -0.72, 1, 0.5, 1),
    cyl('#30373d', 0.025, 0.75, -0.1, -0.08, -0.28),
  ]),
  saw: mergeGeometries([
    box('#f27a2c', 0.26, 0.3, 0.44, 0, 0, 0),
    box('#30373d', 0.27, 0.1, 0.3, 0, -0.16, 0),
    box('#30373d', 0.05, 0.07, 0.36, 0, 0.25, -0.02),
    box('#30373d', 0.05, 0.16, 0.05, 0, 0.2, 0.14),
    box('#cfd8dd', 0.035, 0.15, 0.84, 0, 0.02, 0.68),
    orb('#cfd8dd', 0.075, 0, 0.02, 1.1, 0.25, 1, 1),
    cyl('#f7f3e6', 0.07, 0.04, 0.14, 0.02, 0.02),
    ...teeth,
  ]),
  crossbow: mergeGeometries([
    box('#8a4b22', 0.09, 0.1, 0.95, 0, 0, 0.12),
    box('#6d3a1a', 0.08, 0.2, 0.26, 0, -0.1, -0.32, -0.2),
    ...[-1, 1].flatMap(s =>
      [
        new T.BoxGeometry(0.46, 0.06, 0.07).rotateY(s * 0.42).translate(s * 0.23, 0.03, 0.47),
        new T.BoxGeometry(0.5, 0.014, 0.014).rotateY(s * -0.52).translate(s * 0.215, 0.05, 0.26),
      ].map((g, i) => paint(g, i ? '#f4f1e8' : '#3d8fc0')),
    ),
    cyl('#bfeeff', 0.028, 0.8, 0, 0.075, 0.36, 0.006),
    box('#ffc51f', 0.1, 0.05, 0.08, 0, 0.02, -0.1),
  ]),
  rifle: mergeGeometries([
    box('#30373d', 0.09, 0.13, 0.5, 0, 0.02, 0.14),
    cyl('#565f67', 0.026, 0.46, 0, 0.04, 0.6),
    cyl('#14181b', 0.038, 0.08, 0, 0.04, 0.84),
    box('#8a4b22', 0.1, 0.09, 0.26, 0, -0.01, 0.44),
    box('#8a4b22', 0.07, 0.15, 0.28, 0, -0.04, -0.24, -0.15),
    box('#ffc51f', 0.055, 0.22, 0.1, 0, -0.15, 0.14, 0.25),
    box('#30373d', 0.055, 0.15, 0.07, 0, -0.12, -0.05, -0.3),
    box('#14181b', 0.03, 0.05, 0.05, 0, 0.11, -0.02),
    box('#14181b', 0.02, 0.06, 0.03, 0, 0.1, 0.78),
  ]),
  smg: mergeGeometries([
    box('#3d8fc0', 0.1, 0.13, 0.36, 0, 0.02, 0.12),
    cyl('#30373d', 0.034, 0.16, 0, 0.04, 0.38),
    box('#30373d', 0.05, 0.26, 0.075, 0, -0.17, 0.14),
    box('#30373d', 0.055, 0.14, 0.07, 0, -0.1, -0.05, -0.25),
    box('#565f67', 0.04, 0.04, 0.24, 0, 0.02, -0.18),
    box('#565f67', 0.05, 0.13, 0.03, 0, -0.02, -0.3),
    box('#ffc51f', 0.03, 0.04, 0.05, 0, 0.1, 0.24),
  ]),
  sniper: mergeGeometries([
    box('#4d6a3a', 0.1, 0.12, 0.6, 0, 0, 0.08),
    box('#4d6a3a', 0.08, 0.18, 0.3, 0, -0.05, -0.34, -0.12),
    cyl('#30373d', 0.024, 0.8, 0, 0.05, 0.78),
    cyl('#14181b', 0.042, 0.1, 0, 0.05, 1.2),
    cyl('#14181b', 0.045, 0.3, 0, 0.16, 0.08),
    cyl('#14181b', 0.06, 0.06, 0, 0.16, 0.25),
    cyl('#7be8ff', 0.05, 0.012, 0, 0.16, 0.286),
    box('#565f67', 0.12, 0.03, 0.03, 0.07, 0.06, -0.06),
    box('#30373d', 0.05, 0.1, 0.12, 0, -0.1, 0.12),
  ]),
  mackerel: mergeGeometries([
    paint(new T.SphereGeometry(1, 20, 14).scale(0.075, 0.15, 0.44).translate(0, 0, 0.52), '#4f86a6'),
    paint(new T.SphereGeometry(1, 16, 12).scale(0.07, 0.1, 0.4).translate(0, -0.06, 0.52), '#dfe9ee'),
    ...[0.34, 0.48, 0.62, 0.76].map(z => box('#1d3f55', 0.155, 0.07, 0.035, 0, 0.09, z, 0.3)),
    ...[-1, 1].map(s =>
      paint(
        new T.ConeGeometry(0.1, 0.24, 8)
          .scale(0.25, 1, 1)
          .rotateX(-PI / 2 + s * 0.6)
          .translate(0, s * 0.08, 0.04),
        '#33627e',
      ),
    ),
    ...[-1, 1].map(s => orb('#ffffff', 0.032, s * 0.06, 0.03, 0.86)),
    ...[-1, 1].map(s => orb('#101317', 0.017, s * 0.083, 0.03, 0.87)),
    box('#bfeeff', 0.12, 0.03, 0.3, 0, 0.15, 0.5),
  ]),
  harpoon: mergeGeometries([
    cyl('#2f6f8f', 0.075, 0.62, 0, 0, 0.02),
    cyl('#1d4a63', 0.09, 0.08, 0, 0, 0.32),
    box('#8a4b22', 0.09, 0.2, 0.1, 0, -0.12, -0.16, -0.25),
    box('#8a4b22', 0.09, 0.14, 0.24, 0, -0.03, -0.36),
    paint(new T.TorusGeometry(0.12, 0.045, 8, 20).rotateY(PI / 2).translate(0, -0.12, 0.12), '#f0c25a'),
    cyl('#dfe9ee', 0.024, 0.6, 0, 0.02, 0.58),
    paint(new T.ConeGeometry(0.07, 0.22, 8).rotateX(PI / 2).translate(0, 0.02, 0.95), '#dfe9ee'),
    ...[-1, 1].map(s => paint(new T.BoxGeometry(0.03, 0.03, 0.18).rotateY(s * 0.6).translate(s * 0.07, 0.02, 0.82), '#dfe9ee')),
  ]),
  katana: mergeGeometries([
    blade,
    cyl('#ffc51f', 0.1, 0.035, 0, 0, 0.17),
    cyl('#1d2126', 0.036, 0.36, 0, 0, 0),
    ...[0, 1, 2, 3].map(i => cyl('#c9361f', 0.039, 0.03, 0, 0, -0.12 + i * 0.08)),
  ]),
  grenade: mergeGeometries([
    orb('#4d6a3a', 0.17, 0, 0, 0.12, 1, 1.2, 1),
    up('#30373d', 0.055, 0.09, 0, 0.23, 0.12),
    box('#cfd8dd', 0.05, 0.2, 0.03, 0.07, 0.18, 0.12),
    ...[-0.08, 0.02, 0.12].map(y => up('#3a5230', 0.176, 0.02, 0, y, 0.12)),
  ]),
};
export const HOLD = {
  shotgun: [0.12, 0.66, 0.42],
  minigun: [0.16, 0.55, 0.42],
  bazooka: [0.34, 0.98, 0.12],
  flame: [0.2, 0.62, 0.42],
  saw: [0.1, 0.58, 0.52],
  katana: [0.3, 0.66, 0.4],
  crossbow: [0.12, 0.7, 0.4],
  harpoon: [0.12, 0.7, 0.4],
  rifle: [0.12, 0.7, 0.4],
  smg: [0.12, 0.7, 0.42],
  sniper: [0.12, 0.7, 0.36],
  mackerel: [0.3, 0.66, 0.42],
  grenade: [0.36, 0.85, 0.3],
};
export const MUZZLE = { shotgun: 0.95, minigun: 0.98, bazooka: 1.1, flame: 0.9, crossbow: 0.8, harpoon: 1, rifle: 0.88, smg: 0.48, sniper: 1.26 };
// Common, rare and golden: the same weapon, in other metal.
export const RARM = [
  M.steel,
  new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.4, color: '#a9d4ff', emissive: '#0f4f9c', emissiveIntensity: 0.55 }),
  new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.5, color: '#ffd45c', emissive: '#a86800', emissiveIntensity: 0.6 }),
];
export const rocketG = mergeGeometries([
  cyl('#e8413c', 0.115, 0.34, 0, 0, 0),
  cyl('#f7f3e6', 0.11, 0.24, 0, 0, 0.28, 0.01),
  box('#30373d', 0.36, 0.02, 0.14, 0, 0, -0.16),
  box('#30373d', 0.02, 0.36, 0.14, 0, 0, -0.16),
]);
export const ballG = (() => {
  const g = new T.SphereGeometry(1, 18, 13);
  return lumpy(g, 0.07);
})();
export const flashG = (() => {
  const P = [];
  const n = 7;
  for (const f of [0, 1])
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * PI,
        b = ((i + 0.5) / n) * 2 * PI,
        c = ((i + 1) / n) * 2 * PI,
        q = r => [Math.cos(r[0]) * r[1], f ? 0 : Math.sin(r[0]) * r[1], f ? Math.sin(r[0]) * r[1] + 0.15 : 0.02];
      P.push(0, 0, f ? 0.15 : 0.02, ...q([a, 0.15]), ...q([b, 0.46]), 0, 0, f ? 0.15 : 0.02, ...q([b, 0.46]), ...q([c, 0.15]));
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  return g;
})();
export const DEBRIS = {
  brick: [lumpy(new RoundedBoxGeometry(0.36, 0.28, 0.34, 2, 0.06), 0.1), M.brick],
  shard: [
    (() => {
      const g = new T.IcosahedronGeometry(0.2, 0);
      g.scale(1, 1.5, 0.7);
      return g;
    })(),
    new T.MeshStandardMaterial({ color: '#a5e6fa', transparent: true, opacity: 0.78, roughness: 0.08, emissive: '#1a7fa0', emissiveIntensity: 0.25 }),
  ],
  casing: [cyl('#ffc53a', 0.03, 0.11, 0, 0, 0), M.steel],
  shellr: [mergeGeometries([cyl('#d8321e', 0.045, 0.12, 0, 0, 0.03), cyl('#ffc53a', 0.047, 0.05, 0, 0, -0.05)]), M.steel],
  boots: [
    mergeGeometries(
      [-1, 1].flatMap(s => [
        orb('#f0a088', 0.13, s * 0.16, 0.05, 0.06, 1, 0.32, 1.4),
        up('#f0a088', 0.055, 0.16, s * 0.16, 0.12, 0),
        orb('#f7f1df', 0.035, s * 0.16, 0.21, 0),
        orb('#d0121b', 0.06, s * 0.16, 0.18, 0, 1, 0.4, 1),
      ]),
    ),
    M.prop,
  ],
  drum: [
    mergeGeometries([
      orb('#b5651d', 0.13, 0, 0.02, 0, 1, 1.25, 1),
      up('#f7f1df', 0.032, 0.26, 0, 0.24, 0),
      orb('#f7f1df', 0.05, -0.03, 0.37, 0),
      orb('#f7f1df', 0.05, 0.03, 0.37, 0),
    ]),
    M.prop,
  ],
  roast: [
    mergeGeometries([
      paint(new T.CylinderGeometry(0.62, 0.46, 0.07, 28).translate(0, 0.05, 0), '#fdfdf9'),
      paint(new T.TorusGeometry(0.5, 0.02, 8, 32).rotateX(PI / 2).translate(0, 0.09, 0), '#2f7df0'),
      orb('#a9571a', 0.33, 0, 0.33, 0, 1, 0.8, 1.25),
      orb('#b5651d', 0.15, -0.24, 0.33, 0.22, 1, 1, 1.5),
      orb('#b5651d', 0.15, 0.24, 0.33, 0.22, 1, 1, 1.5),
      up('#f7f1df', 0.035, 0.2, -0.26, 0.45, 0.42),
      up('#f7f1df', 0.035, 0.2, 0.26, 0.45, 0.42),
      orb('#f7f1df', 0.055, -0.26, 0.56, 0.42),
      orb('#f7f1df', 0.055, 0.26, 0.56, 0.42),
      ...[0, 1, 2, 3, 4, 5].map(i =>
        orb(i % 2 ? '#3f9a3c' : '#e8413c', 0.075, Math.cos(i * 1.05 + 0.4) * 0.46, 0.13, Math.sin(i * 1.05 + 0.4) * 0.46, 1.2, 0.6, 1.2),
      ),
    ]),
    M.prop,
  ],
};
const splatT = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.translate(64, 64);
  for (const [f, g] of [
    ['#7d050c', 0],
    ['#c5101a', -5],
  ]) {
    x.fillStyle = f;
    x.beginPath();
    for (let i = 0; i <= 80; i++) {
      const a = (i / 80) * 2 * PI,
        q = 32 + 6 * Math.sin(a * 3) + 16 * Math.max(0, Math.sin(a * 9 + 1)) ** 3 + 7 * Math.sin(a * 5 + 2) + g;
      x.lineTo(Math.cos(a) * q, Math.sin(a) * q);
    }
    x.fill();
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4,
        q = 48 + (i % 4) * 4;
      x.beginPath();
      x.arc(Math.cos(a) * q, Math.sin(a) * q, 3.5 + (i % 3) + g * 0.3, 0, 7);
      x.fill();
    }
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
})();
export const splatM = new T.MeshBasicMaterial({ map: splatT, transparent: true, depthWrite: false }),
  scorchM = new T.MeshBasicMaterial({ color: '#1a2a33', transparent: true, opacity: 0.4, depthWrite: false }),
  flatG = new T.PlaneGeometry(1, 1).rotateX(-PI / 2),
  discG = new T.CircleGeometry(0.5, 28).rotateX(-PI / 2);
// ---- the arena --------------------------------------------------------------------
const brickG = lumpy(new RoundedBoxGeometry(0.79, 0.385, 0.52, 3, 0.085), 0.08);
let bricks = null,
  home = [],
  scenery = [];
const O = new T.Object3D(),
  Z = new T.Matrix4().makeScale(0, 0, 0);
export function buildWalls(C, BANKS, map = 'bay', home = 1) {
  const like = ARENAS[map]?.like || map;
  if (bricks) {
    deck.remove(bricks);
    bricks.dispose();
  }
  scenery.forEach(o => deck.remove(o.m));
  scenery = [];
  const n = C.reduce((a, c) => a + (c.solid ? 0 : c.h0), 0);
  bricks = new T.InstancedMesh(brickG, M.brick, n);
  bricks.castShadow = bricks.receiveShadow = true;
  bricks.frustumCulled = false;
  let k = 0;
  const tint = new T.Color();
  for (const c of C) {
    if (c.solid) continue;
    c.at = k;
    for (let j = 0; j < c.h0; j++) {
      const o = (j % 2 ? 0.19 : -0.19) * (c.i % 2 ? 0.4 : 1),
        q = Math.sin(k * 12.9) * 0.035;
      O.position.set(c.x + Math.cos(c.a) * o, 0.19 + j * 0.372, c.z - Math.sin(c.a) * o);
      O.rotation.set(0, c.a + q, q);
      O.updateMatrix();
      bricks.setMatrixAt(k, O.matrix);
      bricks.setColorAt(k, tint.setScalar(0.9 + 0.1 * Math.abs(Math.sin(k * 7.1))));
      k++;
    }
  }
  deck.add(ink(bricks));
  dress(map);
  const put = (g, m, x, z) => {
    const o = new T.Mesh(g, m);
    o.position.set(x, 0, z);
    o.castShadow = o.receiveShadow = true;
    deck.add(o);
    scenery.push({ m: o, x, z });
    return o;
  };
  for (const [x, z, s] of BANKS) {
    const P = [];
    for (let i = 0; i < 8; i++) {
      const a = i * 0.8,
        q = i ? 0.62 * s : 0;
      P.push(dome((0.42 + ((i * 5) % 4) * 0.05) * s, Math.cos(a) * q, 0, Math.sin(a) * q, i ? 0.55 : 1));
    }
    put(mergeGeometries(P), snowM, x, z);
    const B = [
      [0, 0.5, 0],
      [0.3, 0.34, 0.2],
      [-0.27, 0.36, 0.22],
      [0.02, 0.36, -0.3],
      [0.02, 0.72, 0.04],
    ].map(([a, b, c]) =>
      ballG
        .clone()
        .scale(0.19, 0.19, 0.19)
        .translate(a * s, b * s + 0.06, c * s),
    );
    put(mergeGeometries(B), snowM, x, z);
  }
  if (like === 'bay' || like === 'ship')
    // the team flags belong to the little rinks, not to the big maps
    for (const [z, col] of [
      [10.1 * home, '#4fc3ff'],
      [-10.1 * home, '#ff8a4c'],
    ])
      for (const sx of [-1, 1]) {
        const x = sx * 2.9,
          g = new T.PlaneGeometry(1.25, 0.78, 14, 5),
          p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const u = (p.getX(i) + 0.625) / 1.25;
          p.setZ(i, 0.12 * Math.sin(u * 7) * u);
          p.setY(i, p.getY(i) * (1 - 0.12 * u));
        }
        g.computeVertexNormals();
        const zz = Math.sign(z) * (like === 'bay' ? 11.6 : 10.4);
        put(mergeGeometries([up('#8b7259', 0.055, 2.7, 0, 1.35, 0), orb('#ffc51f', 0.09, 0, 2.75, 0)]), M.prop, x, zz);
        const f = put(
          g,
          new T.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.3, side: T.DoubleSide, roughness: 0.8 }),
          x,
          zz,
        );
        f.position.y = 2.25;
        f.position.x += 0.66 * sx;
        f.scale.x = sx;
        f.flag = true;
      }
}
export function loseBrick(c, h) {
  if (!bricks || c.solid) return;
  for (let j = Math.max(0, h); j < c.h0; j++) bricks.setMatrixAt(c.at + j, Z);
  bricks.instanceMatrix.needsUpdate = true;
}
export function shrink(R) {
  const shape = theme && ARENAS[theme.map].shape;
  scenery = scenery.filter(
    o =>
      Math.hypot(o.x, o.z) < R * outline(shape, o.x / (Math.hypot(o.x, o.z) || 1), o.z / (Math.hypot(o.x, o.z) || 1)) - 0.3 ||
      (deck.remove(o.m), false),
  );
}
export function flutter(t) {
  for (const o of scenery)
    if (o.m.flag) {
      o.m.rotation.y = Math.sin(t * 2.3 + o.x) * 0.16;
      o.m.scale.y = 1 + 0.05 * Math.sin(t * 5 + o.x);
    }
}

// ---- walking feet: the penguin's one-piece feet cut into left, right and tail ----------------------
const feetK = new Map();
export function feetOf(g) {
  if (feetK.has(g)) return feetK.get(g); // bare feet, and one for each kind of shoe
  const src = g.index ? g.toNonIndexed() : g,
    P = src.attributes.position,
    C0 = src.attributes.color,
    Nn = src.attributes.normal,
    L = [[], [], []];
  for (let i = 0; i < P.count; i += 3) {
    const x = (P.getX(i) + P.getX(i + 1) + P.getX(i + 2)) / 3,
      z = (P.getZ(i) + P.getZ(i + 1) + P.getZ(i + 2)) / 3;
    L[z < -0.12 ? 2 : x < 0 ? 0 : 1].push(i, i + 1, i + 2);
  }
  const out = L.map(I => {
    const q = new T.BufferGeometry();
    for (const [k, a] of [
      ['position', P],
      ['color', C0],
      ['normal', Nn],
    ]) {
      const f = new Float32Array(I.length * 3);
      I.forEach((n, j) => {
        f[j * 3] = a.getX(n);
        f[j * 3 + 1] = a.getY(n);
        f[j * 3 + 2] = a.getZ(n);
      });
      q.setAttribute(k, new T.BufferAttribute(f, 3));
    }
    return q;
  });
  feetK.set(g, out);
  return out;
}
export const fishG = mergeGeometries([
  orb('#ff9a3d', 0.15, 0, 0, 0.02, 0.62, 0.95, 1.7),
  orb('#ffe1b8', 0.11, 0, -0.05, 0.05, 0.6, 0.7, 1.7),
  paint(
    new T.ConeGeometry(0.15, 0.2, 4)
      .rotateX(PI / 2)
      .scale(0.3, 1.1, 1)
      .translate(0, 0, -0.3),
    '#f2741b',
  ),
  orb('#14202a', 0.025, 0.075, 0.04, 0.16),
  orb('#14202a', 0.025, -0.075, 0.04, 0.16),
]);
// ---- the two themed arenas ---------------------------------------------------------------------------
let theme = null,
  crowdT = { value: 0 };
export const props = { zam: null, stripes: null, cannons: [] };
// Rings and walls that follow a map's own outline instead of a circle. o: metres outside the edge.
const outlineAt = (shape, a, o) => (11 * outline(shape, cos(a), sin(a)) || 11) + o,
  sheet = (shape, o0, o1, y0, y1, n = 120) => {
    const P = [],
      U = [],
      I = [];
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * PI * 2;
      for (const [o, y] of [
        [o0, y0],
        [o1, y1],
      ]) {
        const r = o === null ? 0 : outlineAt(shape, a, o);
        P.push(cos(a) * r, y, sin(a) * r);
        U.push((cos(a) * r) / 28 + 0.5, (-sin(a) * r) / 28 + 0.5);
      }
      if (i < n) {
        const b = i * 2;
        I.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
    g.setIndex(I);
    g.computeVertexNormals();
    return g;
  },
  flat = (shape, o0, o1, y, m) => {
    const o = new T.Mesh(sheet(shape, o0, o1, y, y), m);
    m.side = T.DoubleSide;
    o.receiveShadow = true;
    return o;
  };
const ground = (r0, r1, y, m) => {
    const o = new T.Mesh(new T.RingGeometry(r0, r1, 72).rotateX(-PI / 2), m);
    o.position.y = y;
    o.receiveShadow = true;
    return o;
  },
  glowT = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d'),
      g = x.createRadialGradient(32, 32, 1, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,214,130,1)');
    g.addColorStop(0.35, 'rgba(255,170,70,.45)');
    g.addColorStop(1, 'rgba(255,140,40,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    return new T.CanvasTexture(c);
  })();
function rinkIce() {
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const x = c.getContext('2d'),
    u = 1024 / 28;
  x.fillStyle = '#dfeef4';
  x.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 260; i++) {
    x.strokeStyle = `rgba(${i % 2 ? '255,255,255' : '150,190,210'},${0.12 + Math.random() * 0.22})`;
    x.lineWidth = 0.6 + Math.random() * 1.6;
    x.beginPath();
    const a = Math.random() * 1024,
      b = Math.random() * 1024;
    x.moveTo(a, b);
    x.quadraticCurveTo(
      a + (Math.random() - 0.5) * 260,
      b + (Math.random() - 0.5) * 260,
      a + (Math.random() - 0.5) * 360,
      b + (Math.random() - 0.5) * 360,
    );
    x.stroke();
  }
  x.translate(512, 512);
  const bar = (z, w, col) => {
    x.fillStyle = col;
    x.fillRect(-512, z * u - (w * u) / 2, 1024, w * u);
  };
  bar(0, 0.34, '#d8321e');
  bar(3.4, 0.34, '#1f6fc4');
  bar(-3.4, 0.34, '#1f6fc4');
  bar(11.1, 0.1, '#d8321e');
  bar(-11.1, 0.1, '#d8321e');
  x.strokeStyle = '#1f6fc4';
  x.lineWidth = 0.14 * u;
  x.beginPath();
  x.arc(0, 0, 2.5 * u, 0, 7);
  x.stroke();
  x.strokeStyle = '#d8321e';
  for (const a of [-5.4, 5.4])
    for (const b of [-7.6, 7.6]) {
      x.beginPath();
      x.arc(a * u, b * u, 1.6 * u, 0, 7);
      x.stroke();
      x.fillStyle = '#d8321e';
      x.beginPath();
      x.arc(a * u, b * u, 0.24 * u, 0, 7);
      x.fill();
    }
  x.fillStyle = '#0b2b3c';
  x.beginPath();
  x.ellipse(0, 0, 0.95 * u, 1.25 * u, 0, 0, 7);
  x.fill();
  x.fillStyle = '#fff';
  x.beginPath();
  x.ellipse(0, 0.25 * u, 0.62 * u, 0.86 * u, 0, 0, 7);
  x.fill();
  x.fillStyle = '#ff9a3d';
  x.beginPath();
  x.moveTo(-0.2 * u, -0.62 * u);
  x.lineTo(0.2 * u, -0.62 * u);
  x.lineTo(0, -0.3 * u);
  x.fill();
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const bead = (c, r, x, y, z, a = 1, b = 1, d = 1) => paint(new T.SphereGeometry(r, 7, 5).scale(a, b, d).translate(x, y, z), c); // the crowd is far off, so it is built light
const fanG = mergeGeometries([
  bead('#23282f', 0.3, 0, 0.34, 0, 1, 1.25, 0.9),
  bead('#f4f8fb', 0.22, 0, 0.3, 0.12, 1, 1.25, 0.8),
  bead('#23282f', 0.2, 0, 0.8, 0.02),
  paint(new T.ConeGeometry(0.05, 0.16, 6).rotateX(PI / 2).translate(0, 0.8, 0.24), '#ff9a3d'),
  bead('#ffffff', 0.05, -0.08, 0.86, 0.16),
  bead('#ffffff', 0.05, 0.08, 0.86, 0.16),
]);
export const zamG = mergeGeometries([
  box('#1f78b4', 1.5, 0.72, 2.5, 0, 0.62, 0),
  box('#fdfdf9', 1.52, 0.16, 2.52, 0, 0.8, 0),
  box('#0b2b3c', 1.4, 0.3, 2.2, 0, 0.2, 0),
  box('#ffc51f', 1.75, 0.3, 0.3, 0, 0.22, 1.36),
  box('#fdfdf9', 1.3, 0.62, 1.1, 0, 1.25, 0.62),
  box('#d8321e', 1.32, 0.1, 1.12, 0, 1.58, 0.62),
  ...[-1, 1].flatMap(a =>
    [-0.8, 0.8].map(b => paint(new T.CylinderGeometry(0.33, 0.33, 0.24, 16).rotateZ(PI / 2).translate(a * 0.78, 0.33, b), '#1b1f24')),
  ),
  orb('#23282f', 0.34, 0, 1.38, -0.62, 1, 1.2, 0.9),
  orb('#f4f8fb', 0.25, 0, 1.36, -0.46, 1, 1.2, 0.8),
  orb('#23282f', 0.24, 0, 1.92, -0.58),
  paint(new T.ConeGeometry(0.06, 0.2, 6).rotateX(PI / 2).translate(0, 1.92, -0.3), '#ff9a3d'),
  box('#d8321e', 0.5, 0.12, 0.5, 0, 2.12, -0.58),
  box('#d8321e', 0.4, 0.04, 0.3, 0, 2.08, -0.28),
  up('#ffb52b', 0.09, 0.16, 0.5, 1.7, 0.9),
]);
// The scoreboard over the far end shows the real score.
function board(g) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const t = new T.CanvasTexture(c),
    m = new T.MeshBasicMaterial({ map: t, toneMapped: false });
  t.colorSpace = T.SRGBColorSpace;
  for (const f of [1, -1]) {
    const s = new T.Mesh(new T.PlaneGeometry(6.4, 3.2), m);
    s.position.set(0, 6.6, -f * 17.2);
    s.rotation.set(0.22 * f, f > 0 ? 0 : PI, 0, 'YXZ');
    s.rotation.x = 0.22;
    const b = new T.Mesh(
      mergeGeometries([
        box('#10222e', 6.9, 3.7, 0.3, 0, 0, -0.18),
        box('#ffc51f', 7, 0.16, 0.34, 0, 1.86, -0.16),
        up('#23333f', 0.14, 6, -2.4, -4, -0.3),
        up('#23333f', 0.14, 6, 2.4, -4, -0.3),
      ]),
      M.prop,
    );
    s.add(b);
    g.add(s);
  }
  props.board = { x: c.getContext('2d'), t, k: '' };
}
function score(s) {
  const B = props.board,
    n = s.mode === 'freeze' ? s.wins : s.score,
    sec = Math.max(0, Math.ceil(s.clock)),
    k = n.join() + sec;
  if (B.k === k) return;
  B.k = k;
  const x = B.x;
  x.fillStyle = '#081721';
  x.fillRect(0, 0, 512, 256);
  x.textAlign = 'center';
  x.font = '40px Bagel, sans-serif';
  x.fillStyle = '#6fd3ff';
  x.fillText('FROST', 116, 62);
  x.fillStyle = '#ff9a5c';
  x.fillText('EMBER', 396, 62);
  x.font = '132px Bagel, sans-serif';
  x.fillStyle = '#fff';
  x.fillText(n[0], 116, 196);
  x.fillText(n[1], 396, 196);
  x.font = '46px Bagel, sans-serif';
  x.fillStyle = '#ffc51f';
  x.fillText(((sec / 60) | 0) + ':' + String(sec % 60).padStart(2, '0'), 256, 150);
  B.t.needsUpdate = true;
}
// Glacier Bay: a lighthouse on a berg, a fishing boat riding the swell, an igloo village, and the whale who lives underneath.
const bergG = (w, h, d, sd) => {
  const g = new T.IcosahedronGeometry(1, 3).toNonIndexed(),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      k = 1 + 0.2 * sin(Math.round(x * 3) * 2.1 + sd) * cos(Math.round(z * 3) * 1.7 + sd) + 0.1 * sin(Math.round(y * 4) * 3 + sd);
    p.setXYZ(i, x * w * k, Math.max(-0.7, y * h * k * (y > 0 ? 1 : 0.4)), z * d * k);
  }
  g.computeVertexNormals();
  return paint(g, '#e3f1f7');
};
const bare = g => {
  g = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k);
  return g;
};
const all = L => mergeGeometries(L.map(bare));
function bay(g) {
  const add = (geo, x, y, z, ry = 0) => {
    const o = new T.Mesh(geo, bergM);
    o.position.set(x, y, z);
    o.rotation.y = ry;
    g.add(o);
    return o;
  };
  // the lighthouse
  add(
    all([
      bergG(4.6, 2.2, 4, 1),
      ...[0, 1, 2, 3, 4].map(i => up(i % 2 ? '#fdfdf9' : '#d8321e', 1.02 - i * 0.12, 1.3, 0, 2.4 + i * 1.3, 0, 0.9 - i * 0.12)),
      up('#23333f', 0.75, 0.16, 0, 8.75, 0),
      up('#ffe9a8', 0.42, 0.8, 0, 9.2, 0),
      paint(new T.ConeGeometry(0.72, 0.7, 18).translate(0, 9.95, 0), '#d8321e'),
      box('#5c3d23', 0.5, 0.95, 0.12, 0, 2.3, 0.98),
    ]),
    -17,
    -0.4,
    -11,
  );
  props.beam = new T.Mesh(
    new T.ConeGeometry(2.6, 17, 24, 1, true).rotateZ(PI / 2).translate(8.6, 0, 0),
    new T.MeshBasicMaterial({
      color: '#fff1b8',
      transparent: true,
      opacity: 0.13,
      side: T.DoubleSide,
      depthWrite: false,
      blending: T.AdditiveBlending,
      toneMapped: false,
    }),
  );
  props.beam.position.set(-17, 8.8, -11);
  g.add(props.beam);
  // the fishing boat
  props.boat = add(
    all([
      paint(new T.CapsuleGeometry(1.15, 3.2, 6, 18).rotateX(PI / 2).scale(1, 0.72, 1), '#1f78b4'),
      box('#fdfdf9', 2.42, 0.2, 4.6, 0, 0.62, 0),
      box('#8a623d', 1.9, 0.14, 4.2, 0, 0.72, 0),
      box('#fdfdf9', 1.3, 1.2, 1.3, 0, 1.3, -0.7),
      box('#d8321e', 1.5, 0.16, 1.5, 0, 1.96, -0.7),
      box('#23333f', 1.34, 0.4, 0.9, 0, 1.45, -0.7),
      up('#6d4a2c', 0.06, 3.2, 0, 2.2, 0.9),
      paint(new T.CylinderGeometry(0.035, 0.035, 2.2, 6).rotateX(0.9).translate(0, 3.1, 1.7), '#6d4a2c'),
      orb('#ff8a1f', 0.22, 0.95, 0.95, 1.3),
      orb('#ff8a1f', 0.22, -0.95, 0.95, 0.9),
    ]),
    15.5,
    0.1,
    -3,
    0.5,
  );
  // igloos, with somebody home
  const igloo = (x, z, s, y) => [
    paint(new T.SphereGeometry(s, 18, 9, 0, PI * 2, 0, PI / 2).translate(x, y, z), '#f4f9fc'),
    paint(new T.CylinderGeometry(s * 0.42, s * 0.42, s * 0.9, 14, 1, false, 0, PI * 2).rotateX(PI / 2).translate(x, y + s * 0.1, z + s), '#e3eef4'),
    paint(new T.CylinderGeometry(s * 0.3, s * 0.3, 0.06, 14).rotateX(PI / 2).translate(x, y + s * 0.1, z + s * 1.46), '#ffb85a'),
  ];
  add(
    all([
      bergG(6, 1.5, 3.6, 4),
      ...igloo(-2, 0.4, 1.15, 1),
      ...igloo(1.2, -0.4, 1.5, 1.05),
      ...igloo(3.4, 0.9, 0.9, 0.75),
      up('#6d4a2c', 0.05, 2.4, -3.6, 2, 0.6),
      box('#ffc51f', 0.9, 0.5, 0.04, -3.15, 2.9, 0.6),
    ]),
    6,
    -0.35,
    -20,
    -0.15,
  );
  add(bergG(3, 3.6, 2.6, 7), 18, -0.4, 10);
  add(bergG(2.2, 1.7, 2.4, 9), -15.5, -0.4, 8);
  add(bergG(3.4, 2.4, 2.4, 12), -9, -0.4, 19);
  // the blowhole's warning, and the whale's back just under the ice
  props.hole = new T.Group();
  const ring = new T.Mesh(new T.RingGeometry(1.52, 1.75, 48).rotateX(-PI / 2), M.basic('#ff7a3c')),
    dark = new T.Mesh(new T.CircleGeometry(1.52, 40).rotateX(-PI / 2), M.basic('#0a4a66'));
  dark.position.y = 0.014;
  ring.position.y = 0.02;
  dark.renderOrder = ring.renderOrder = 2;
  props.hole.add(dark, ring);
  props.hole.dark = dark;
  props.hole.ring = ring;
  props.hole.visible = false;
  g.add(props.hole);
}
const bergM = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 });
function rink(g, shape = 'rink') {
  const floor = new T.Mesh(
    sheet(shape, null, 0.35, 0, 0),
    new T.MeshStandardMaterial({
      map: rinkIce(),
      roughness: 0.28,
      normalMap: N,
      normalScale: new T.Vector2(0.12, 0.12),
      polygonOffset: true,
      polygonOffsetFactor: -1,
    }),
  );
  floor.position.y = 0.004;
  floor.receiveShadow = true;
  g.add(floor);
  const boards = new T.Mesh(
    mergeGeometries(
      [
        ['#fdfdf9', 0.78, 0.47],
        ['#ffc51f', 0.16, 0.08],
        ['#d8321e', 0.1, 0.91],
      ].map(([c, h, y]) => paint(sheet(shape, 0.36, 0.36, y - h / 2, y + h / 2), c)),
    ),
    new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.5 }),
  );
  boards.receiveShadow = true;
  g.add(boards);
  const glass = new T.Mesh(
    sheet(shape, 0.36, 0.36, -0.5, 0.5),
    new T.MeshBasicMaterial({ color: '#d9f3ff', transparent: true, opacity: 0.1, side: T.DoubleSide, depthWrite: false }),
  );
  glass.position.y = 1.46;
  glass.renderOrder = 3;
  g.add(glass);
  const seat = ['#16384c', '#1c475f'].map(c => new T.MeshStandardMaterial({ color: c, roughness: 0.9, side: T.DoubleSide }));
  for (let i = 0; i < 6; i++) {
    const r = 1 + i * 1.25;
    g.add(flat(shape, r, r + 1.26, 0.35 + i * 0.5, seat[i % 2]));
    g.add(new T.Mesh(sheet(shape, r, r, i * 0.5 - 0.16, 0.36 + i * 0.5), seat[(i + 1) % 2]));
  }
  g.add(
    flat(shape, 0.3, 1.1, 0.02, new T.MeshStandardMaterial({ color: '#0f2b3a', roughness: 0.9 })),
    flat(shape, 8.4, 80, 2.4, new T.MeshBasicMaterial({ color: '#071a25' })),
  );
  board(g);
  const n = 260,
    m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 });
  m.onBeforeCompile = q => {
    q.uniforms.uC = crowdT;
    q.vertexShader = q.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uC;')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n#ifdef USE_INSTANCING\n float hp = abs(sin(uC * (3.2 + fract(instanceMatrix[3].x * 3.7) * 2.) + instanceMatrix[3].z * 2.1)); transformed.y += hp * .16; transformed.x += (hp - .5) * .05 * position.y;\n#endif',
      );
  };
  const fans = new T.InstancedMesh(fanG, m, n),
    tint = new T.Color();
  for (let i = 0; i < n; i++) {
    const row = i % 6,
      a = (i * 2.39996) % 6.2832,
      r = outlineAt(shape, a, 1.65 + row * 1.25);
    O.position.set(Math.cos(a) * r, 0.35 + row * 0.5, Math.sin(a) * r);
    O.rotation.set(0, Math.atan2(-Math.cos(a), -Math.sin(a)), 0);
    O.scale.setScalar(0.95 + ((i * 7) % 5) * 0.05);
    O.updateMatrix();
    fans.setMatrixAt(i, O.matrix);
    fans.setColorAt(i, tint.set(i % 5 ? '#ffffff' : Math.sin(a) > 0 ? '#8fd6ff' : '#ffb48a'));
  }
  O.scale.setScalar(1);
  fans.frustumCulled = false;
  g.add(fans);
  for (const f of [-1, 1]) {
    const net = new T.Mesh(
      mergeGeometries([
        up('#d8321e', 0.05, 0.95, -0.95, 0.47, 0),
        up('#d8321e', 0.05, 0.95, 0.95, 0.47, 0),
        paint(new T.CylinderGeometry(0.05, 0.05, 1.95, 10).rotateZ(PI / 2).translate(0, 0.95, 0), '#d8321e'),
        ...Array.from({ length: 9 }, (_, i) => box('#f4f8fb', 0.02, 0.9, 0.02, -0.8 + i * 0.2, 0.45, f * 0.5)),
        ...Array.from({ length: 5 }, (_, i) => box('#f4f8fb', 1.8, 0.02, 0.02, 0, 0.1 + i * 0.2, f * 0.5)),
      ]),
      M.prop,
    );
    net.position.set(0, 0, f * 11.8);
    net.castShadow = true;
    g.add(net);
  }
  props.zam = new T.Mesh(zamG, M.prop);
  props.zam.castShadow = true;
  props.zam.visible = false;
  g.add(props.zam);
  const sc = document.createElement('canvas');
  sc.width = 256;
  sc.height = 32;
  const x = sc.getContext('2d');
  for (let i = 0; i < 8; i++) {
    x.fillStyle = i % 2 ? '#d8321e' : '#ffc51f';
    x.beginPath();
    x.moveTo(i * 32, 0);
    x.lineTo(i * 32 + 32, 0);
    x.lineTo(i * 32 + 48, 32);
    x.lineTo(i * 32 + 16, 32);
    x.fill();
  }
  const st = new T.CanvasTexture(sc);
  st.wrapS = T.RepeatWrapping;
  st.repeat.x = 3;
  st.colorSpace = T.SRGBColorSpace;
  props.stripes = new T.Mesh(
    new T.PlaneGeometry(22, 2.1).rotateX(-PI / 2),
    new T.MeshBasicMaterial({ map: st, transparent: true, opacity: 0.5, depthWrite: false }),
  );
  props.stripes.position.y = 0.02;
  props.stripes.renderOrder = 2;
  props.stripes.visible = false;
  g.add(props.stripes);
}
const WOOD = ['#6d4a2c', '#7d5634', '#5c3d23', '#8a623d'];
function hull(f) {
  // half a broken ship, bow outward
  const P = [],
    L = 3.95;
  for (let r = 0; r < 5; r++)
    for (let i = 0; i < 4; i++) {
      const w = L / 4,
        x = -L / 2 + w * (i + 0.5),
        y = 0.16 + r * 0.3,
        out = 0.1 + r * 0.055;
      if ((i === 3 && r > 3) || (i === 3 && r === 2 && f)) continue;
      for (const q of [-1, 1]) P.push(box(WOOD[(r * 3 + i + (q > 0)) % 4], w - 0.03, 0.27, 0.1, x, y, q * (0.3 + out) * (i === 0 ? 0.72 : 1)));
    }
  for (let i = 0; i < 5; i++) for (const q of [-1, 1]) P.push(box('#4a311c', 0.12, 1.72, 0.14, -L / 2 + 0.25 + i * 0.85, 0.84, q * 0.52));
  P.push(
    box('#7d5634', L - 0.5, 0.08, 0.95, -0.1, 1.28, 0),
    box('#5c3d23', L + 0.25, 0.13, 0.16, -0.05, 1.66, 0.57),
    box('#5c3d23', L - 0.5, 0.13, 0.16, -0.35, 1.66, -0.57),
  );
  const bow = new T.ConeGeometry(0.72, 1.25, 4, 1)
    .rotateZ(PI / 2)
    .scale(1, 1.05, 0.8)
    .translate(-L / 2 - 0.5, 0.88, 0);
  P.push(
    paint(bow, '#6d4a2c'),
    paint(new T.CylinderGeometry(0.05, 0.09, 1.7, 8).rotateZ(PI / 2 - 0.35).translate(-L / 2 - 1.3, 1.75, 0), '#8b6a45'),
    orb('#f4f8fb', 0.17, -L / 2 - 1.15, 1.32, 0),
    orb('#23282f', 0.2, -L / 2 - 1.05, 1.42, 0, 1, 1.1, 1),
  );
  if (f)
    P.push(
      up('#7a5a3a', 0.12, 3.3, 0.2, 2.7, 0, 0.08),
      paint(new T.CylinderGeometry(0.05, 0.05, 2.3, 8).rotateX(PI / 2).translate(0.2, 3.5, 0), '#7a5a3a'),
    );
  else P.push(up('#7a5a3a', 0.13, 1.1, 0.3, 1.8, 0, 0.12));
  return mergeGeometries(P);
}
export const gunG = mergeGeometries([
    paint(new T.CylinderGeometry(0.19, 0.27, 1.35, 16).rotateX(PI / 2).translate(0, 0.72, 0.3), '#2b3138'),
    paint(new T.TorusGeometry(0.2, 0.05, 8, 18).translate(0, 0.72, 0.95), '#434c55'),
    paint(new T.TorusGeometry(0.26, 0.045, 8, 18).translate(0, 0.72, 0), '#c98c00'),
    orb('#2b3138', 0.27, 0, 0.72, -0.38),
    orb('#2b3138', 0.09, 0, 0.72, -0.68),
    box('#6d4a2c', 0.5, 0.2, 0.95, 0, 0.42, -0.05),
  ]),
  carG = mergeGeometries([
    box('#5c3d23', 0.62, 0.16, 1.05, 0, 0.26, -0.05),
    ...[-1, 1].flatMap(a =>
      [-0.34, 0.3].map(b => paint(new T.CylinderGeometry(0.21, 0.21, 0.12, 14).rotateZ(PI / 2).translate(a * 0.36, 0.21, b), '#8a623d')),
    ),
  ]);
const hullM = new T.MeshStandardMaterial({ vertexColors: true, color: new T.Color(2.3, 2.1, 1.9), roughness: 0.85 });
const OWNLAMPS = [
  [-5.6, 1.95, -5.2],
  [-1.8, 1.95, -3.4],
  [5.5, 1.1, 4.7],
  [-5.1, 1.1, 6.8],
  [2, 1.1, 10.2],
  [2.4, 1.1, -10],
  [9.4, 1.1, -1.6],
  [-9.4, 1.1, 2.6],
];
function ship(g, map = 'ship') {
  const own = map !== 'ship',
    past = (a, r) => (own ? outlineAt(map, a, r - 11.4) : r); // clear of the shore
  // what else went down with her: rocks, barrels, crates and a rowboat nobody reached
  const junk = [],
    ring = (a, r) => [cos(a) * past(a, r), sin(a) * past(a, r)];
  for (let i = 0; i < 9; i++) {
    const [x, z] = ring(i * 0.7 + 0.3, 14.5 + ((i * 5) % 4) * 1.6),
      s = 0.9 + ((i * 7) % 5) * 0.35;
    junk.push(
      paint(
        new T.DodecahedronGeometry(s, 1)
          .scale(1, 1.5 + (i % 3) * 0.5, 0.8)
          .rotateY(i)
          .translate(x, 0.1, z),
        i % 2 ? '#2d3a46' : '#3b4a57',
      ),
    );
  }
  g.add(new T.Mesh(all(junk), bergM));
  props.drift = [];
  for (let i = 0; i < 7; i++) {
    const [x, z] = ring(i * 0.9 + 0.8, 12.9 + (i % 3) * 0.9),
      o = new T.Mesh(
        i % 3 === 2
          ? all([box('#8a623d', 0.8, 0.8, 0.8, 0, 0, 0), box('#5c3d23', 0.86, 0.12, 0.86, 0, 0.3, 0), box('#5c3d23', 0.86, 0.12, 0.86, 0, -0.3, 0)])
          : all([up('#7d5634', 0.36, 0.95, 0, 0, 0), up('#2b3138', 0.385, 0.09, 0, 0.28, 0), up('#2b3138', 0.385, 0.09, 0, -0.28, 0)]).rotateZ(1.3),
        bergM,
      );
    o.position.set(x, -0.1, z);
    o.rotation.y = i * 2;
    g.add(o);
    props.drift.push(o);
  }
  const row = new T.Mesh(
    all([
      paint(new T.CapsuleGeometry(0.62, 1.9, 5, 14).rotateX(PI / 2).scale(1, 0.6, 1), '#8a623d'),
      box('#3a2413', 0.95, 0.1, 2.3, 0, 0.33, 0),
      box('#c49a6c', 1.1, 0.08, 0.3, 0, 0.42, 0.5),
      box('#c49a6c', 1.1, 0.08, 0.3, 0, 0.42, -0.5),
      paint(new T.CylinderGeometry(0.04, 0.04, 2.6, 6).rotateX(1.2).translate(0.5, 0.6, 0), '#e6d8b8'),
    ]),
    bergM,
  );
  row.position.set(13.6, 0, 7.5);
  row.rotation.y = 0.7;
  g.add(row);
  props.drift.push(row);
  // the two halves of the hull; in the new version they still lie in one line
  for (const [f, x, z, a] of own
    ? ARENAS[map].once.slice(0, 2).map(([x, z, a], i) => [1 - i, x, z, a])
    : [
        [1, -3.3, 1, -0.3],
        [0, 3.3, -1, -0.3],
      ]) {
    const o = new T.Mesh(hull(f), hullM);
    o.position.set(x, 0, z);
    o.rotation.y = f ? a : a + PI;
    o.castShadow = o.receiveShadow = true;
    g.add(o);
    for (let i = 0; i < 4; i++) {
      const d = new T.Mesh(ballG, snowM);
      d.scale.set(0.5, 0.16, 0.42);
      d.position.set(-1.3 + i * 0.75, 1.36, ((i % 2) - 0.5) * 0.3);
      o.add(d);
    }
  }
  const sail = new T.PlaneGeometry(1.9, 1.7, 12, 10),
    p = sail.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i);
    p.setZ(i, 0.28 * Math.cos(x * 1.5) * (1 - (y + 0.85) * 0.25));
    if (y < -0.45) p.setY(i, y + 0.28 * Math.abs(Math.sin(x * 7)));
  }
  sail.computeVertexNormals();
  const S = new T.Mesh(sail, new T.MeshStandardMaterial({ color: '#e9e2cf', side: T.DoubleSide, roughness: 1 }));
  if (own) {
    const [x, z, a] = ARENAS[map].once[0];
    S.position.set(x + 0.2 * cos(a), 2.7, z - 0.2 * sin(a));
    S.rotation.y = PI / 2 + a;
  } else {
    S.position.set(-3.1, 2.7, 1.05);
    S.rotation.y = PI / 2 - 0.3;
  }
  S.castShadow = true;
  g.add(S);
  const glow = new T.MeshBasicMaterial({
      map: glowT,
      color: '#ff9a3c',
      opacity: 0.5,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      toneMapped: false,
    }),
    lamp = new T.MeshBasicMaterial({ color: '#ffd98a', toneMapped: false });
  for (const [x, y, z] of [
    [-1.5, 1.95, 0.35],
    [1.5, 1.95, -0.35],
    [-5.4, 1.9, 1.7],
    [5.4, 1.9, -1.7],
    [-6.4, 1.1, 8],
    [6.4, 1.1, -8],
    [9.2, 1.1, 2.6],
    [-9.2, 1.1, -2.6],
  ].map((q, i) => (own ? [...OWNLAMPS[i]] : q))) {
    const l = new T.Mesh(new T.SphereGeometry(0.13, 12, 10), lamp);
    l.position.set(x, y, z);
    const w = new T.Mesh(new T.PlaneGeometry(6, 6).rotateX(-PI / 2), glow);
    w.position.set(x, 0.03, z);
    w.renderOrder = 2;
    const cage = new T.Mesh(
      mergeGeometries([
        up('#2b3138', 0.16, 0.05, 0, 0.17, 0),
        up('#2b3138', 0.16, 0.05, 0, -0.17, 0),
        ...(y < 1.5 ? [up('#6d4a2c', 0.05, y - 0.1, 0, -y / 2 - 0.1, 0)] : []),
      ]),
      M.prop,
    );
    cage.position.copy(l.position);
    g.add(l, w, cage);
  }
  props.cannons = ARENAS[map].cannons.map(([x, z], n) => {
    const o = new T.Group(),
      b = new T.Mesh(gunG, M.steel),
      c = new T.Mesh(carG, M.prop),
      r = new T.Mesh(new T.RingGeometry(1.32, 1.45, 48).rotateX(-PI / 2), M.basic('#ffc51f'));
    b.castShadow = c.castShadow = true;
    r.position.y = 0.02;
    r.renderOrder = 2;
    o.position.set(x, 0, z);
    o.add(b, c, r);
    Object.assign(o, { b, c, r, yaw: n ? 0 : PI, kick: 0 });
    g.add(o);
    return o;
  });
}
const KEEP = new Set([zamG, gunG, carG, ballG, fanG]);
function dress(map) {
  if (theme?.map === map) return;
  if (theme) {
    deck.remove(theme);
    theme.traverse(o => {
      if (o.geometry && !KEEP.has(o.geometry)) o.geometry.dispose();
    });
  }
  props.zam = props.stripes = props.board = props.beam = props.boat = props.hole = props.drift = null;
  props.cannons = [];
  theme = new T.Group();
  theme.map = map;
  const like = ARENAS[map]?.like || map;
  if (like === 'bay') bay(theme);
  if (like === 'rink') rink(theme, ARENAS[map].shape);
  if (like === 'ship') ship(theme, map);
  deck.add(theme);
}
export function liven(t, dt, s) {
  // everything on the map that moves by itself
  crowdT.value = t;
  if (props.board) score(s);
  if (props.beam) props.beam.rotation.y = t * 0.55;
  if (props.boat) {
    props.boat.position.y = 0.1 + 0.16 * sin(t * 1.1);
    props.boat.rotation.z = 0.05 * sin(t * 0.9);
    props.boat.rotation.x = 0.035 * sin(t * 1.3);
  }
  props.drift?.forEach((o, i) => {
    o.position.y = -0.1 + 0.12 * sin(t * 1.2 + i * 1.9);
    o.rotation.x = 0.12 * sin(t * 0.9 + i);
  });
  if (props.hole) {
    const S = s.spout,
      h = props.hole;
    h.visible = !!S;
    if (S) {
      const u = S.on ? 1 : 1 - S.soon / 2.4;
      h.position.set(S.x, 0, S.z);
      h.dark.scale.setScalar(0.2 + 0.8 * u);
      h.dark.material.opacity = 0.35 + 0.4 * u;
      h.ring.material.opacity = 0.5 + 0.5 * Math.abs(sin(t * (5 + u * 9)));
    }
  }
  const Z = s.zam;
  if (props.zam) {
    const on = Z && !Z.soon;
    props.zam.visible = !!on;
    if (on) {
      props.zam.position.set(Z.x, 0.03 * Math.abs(Math.sin(t * 22)), Z.z);
      props.zam.rotation.y = (Z.dir * PI) / 2;
    }
    props.stripes.visible = !!Z;
    if (Z) {
      props.stripes.position.z = Z.z;
      props.stripes.material.opacity = Z.soon ? 0.3 + 0.35 * Math.abs(Math.sin(t * 9)) : 0.3;
      props.stripes.material.map.offset.x = -t * 0.5 * Z.dir;
    }
  }
  props.cannons.forEach((c, n) => {
    const ready = s.cn[n] <= 0,
      who = s.P.find(p => p.cannon === n);
    if (who) {
      let d = who.yaw - c.yaw;
      d = ((((d + PI) % (2 * PI)) + 2 * PI) % (2 * PI)) - PI;
      c.yaw += d * Math.min(1, dt * 9);
    }
    c.kick = Math.max(0, c.kick - dt * 3);
    c.b.rotation.y = c.c.rotation.y = c.yaw;
    c.b.position.set(-Math.sin(c.yaw) * c.kick * 0.4, 0, -Math.cos(c.yaw) * c.kick * 0.4);
    c.r.material.opacity = ready ? 0.7 + 0.25 * Math.sin(t * 5) : 0.18;
    c.r.scale.setScalar(ready ? 1 : 1 - (0.5 * s.cn[n]) / 9);
  });
}
