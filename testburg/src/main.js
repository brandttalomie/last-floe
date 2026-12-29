import * as T from 'three';
import { U, uPx, snowy, woven, ink } from './look.js';
import { scene, deck, cam, hAt, norm, puff, puffs, uPt, uShape, uAsp, trails, blood, shoreX, SEA } from './world.js';
import { setTime, S, now, dome } from './sky.js';
import { uG, uW, water, falls, fire, FIRE, halos, halo, air, uAir, aimAir, props, furnish, paintSign, mats, V, lamps } from './town.js';
import { Ragdoll } from './ragdoll.js';
import { Cloth, cloths, shapeOf } from './cloth.js';
import { Actor } from './actor.js';
import { solids, box } from './solids.js';
import { brass, shells, chunks, lumps, shards, fish, loose, sparks, tails, spark, hole, unhole } from './fx.js';
import { snd, wake, audio } from './sound.js';
import { gather, stand, quality } from './game/batch.js';
import { jobs } from './game/assets.js';
import { Penguin, wrapAng, girth, front } from './game/penguin.js';
import { GUNS, HOLD, MUZZLE, M as KM, DEBRIS, rocketG } from './game/brawl-kit.js';
const { sin, cos, PI, min, max, abs, hypot, atan2, random } = Math,
  $ = id => document.getElementById(id),
  r2 = () => random() * 2 - 1,
  pick = a => a[(random() * a.length) | 0],
  calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
  phone = matchMedia('(pointer:coarse)').matches;
quality.mirror = false;
// ---- picture ------------------------------------------------------------------------------------------------------------
const R = new T.WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' });
R.toneMapping = T.NoToneMapping;
R.shadowMap.enabled = true;
R.shadowMap.type = T.PCFShadowMap;
const sun = new T.DirectionalLight();
sun.castShadow = true;
sun.shadow.mapSize.setScalar(phone ? 1536 : 2048);
Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 5, far: 60 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.035;
scene.add(sun, sun.target);
sun.target.position.set(0, 0, -1);
const pm = new T.PMREMGenerator(R),
  envS = new T.Scene(),
  envs = {};
function env(id) {
  if (!envs[id]) {
    const d = dome.clone();
    envS.add(d);
    envs[id] = pm.fromScene(envS, 0.02, 1, 400).texture;
    envS.remove(d);
  }
  scene.environment = envs[id];
}
// ---- what can be switched ----------------------------------------------------------------------------------------------
const LIST = [
  ['Light and air', [['light', 'New light and soft shadows'], ['haze', 'Atmospheric haze and sky'], ['air', 'Sun shafts and mist'], ['glow', 'Soft glow on lamps and fire']]],
  ['Snow and surfaces', [['warp', 'Wind-carved drifts'], ['sparkle', 'Snow sparkle'], ['trails', 'Pressed-in trails'], ['cap', 'Snow on top of things'], ['splat', 'Snow, ice and rock blending'], ['wear', 'Worn edges'], ['weave', 'Fabric threads'], ['ice', 'Glow inside ice']]],
  ['Penguins', [['squash', 'Squash and stretch'], ['faces', 'Living faces'], ['follow', 'Wind-up and follow-through'], ['costume', 'Costumes that fit'], ['shapes', 'Drawn smoke, feathers and blood']]],
  ['Water and fire', [['depth', 'Depth-based water color'], ['flow', 'Flow, foam and waterfall'], ['caustics', 'Caustics'], ['mirror', 'Mirror reflections (heavy)'], ['fire', 'Living fire']]],
  ['Movement', [['rag', 'Ragdolls'], ['cloth', 'Cloth capes and flag'], ['wind', 'Shared wind'], ['breath', 'Cold breath']]],
  ['Weapons', [['kick', 'Kick, recoil and hit pause'], ['flash', 'Barrel flash lights the scene'], ['tail', 'Bullet tails and sparks'], ['smash', 'Breakable objects'], ['brass', 'Shell casings stay'], ['mess', 'Blood and marks stay'], ['gore', 'Cartoon blood (off: snow)']]],
];
const ALL = LIST.flatMap(g => g[1].map(t => t[0])),
  F = Object.fromEntries(ALL.map(k => [k, k !== 'mirror']));
try {
  Object.assign(F, JSON.parse(localStorage.getItem('testburg-on') || '{}'));
} catch {}
let after = true;
const on = k => (after || k === 'gore' ? F[k] : false);
// ---- penguins -------------------------------------------------------------------------------------------------------------
const birds = [];
const CREW = [
  [0, { h: 'beanie', p: 'stripe', f: 0, x: 'cape' }, -2.7, -0.2, 0.3],
  [1, { h: 'top', p: 'solid' }, -0.7, 0.3, 0.05],
  [2, { h: 'party', p: 'dots', f: 0 }, 1.35, -0.15, -0.1],
  [4, { h: 'chef', p: 'solid' }, 4.5, 0.5, -0.5],
  [3, { h: 'santa', p: 'stripe', f: 0, x: 'cape' }, -3.4, 3.1, PI / 2],
];
// Satin outside with a soft sheen, gold inside, and a pale trim round the hem
const uFit = { value: 1 };
const capeM = c => {
  const m = woven(new T.MeshStandardMaterial({ color: c, roughness: 0.5, side: T.DoubleSide }), '118.');
  m.onBeforeCompile = q => {
    q.uniforms.uFit = uFit;
    q.fragmentShader = q.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uFit;')
      .replace('#include <map_fragment>', `#include <map_fragment>
        { bool inn = gl_FrontFacing; vec3 o = diffuseColor.rgb; if (inn) o = vec3(.93, .60, .16); float tr = max(smoothstep(.085, .075, vMapUv.y), max(smoothstep(.05, .042, vMapUv.x), smoothstep(.95, .958, vMapUv.x)));
        o = mix(o, vec3(.96, .93, .84), tr); diffuseColor.rgb = mix(diffuseColor.rgb, o, uFit); }`)
      .replace('#include <opaque_fragment>', `{ float gz = 1. - abs(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .55 + .06) * (pow(gz, 2.2) * .8 + pow(max(0., 1. - abs(gz - .32) * 4.), 2.) * .35) * uFit; }\n#include <opaque_fragment>`);
  };
  return m;
};
function capeOn(b) {
  const p = b.k.p,
    A = V(0, 0, 0),
    nx = 12,
    ny = 9;
  b.stiff = p.all.find(x => x.o.ink === false);
  b.cape = new Cloth(
    nx,
    ny,
    capeM(['#d23a35', '#f2b61f', '#2f7df0', '#17a368'][b.i % 4]),
    (i, j, v) => {
      const u = (i / nx) * 2 - 1,
        w = j / ny,
        a = u * (0.98 + 0.12 * w),
        q = 0.255 + 0.33 * w ** 0.6;
      v.set(sin(a) * q, 0.985 - w * 0.87, -cos(a) * q - 0.01).applyMatrix4(p.torso.matrixWorld);
    },
    (i, j) => j === 0,
    { air: 0.7, gap: 0.05, back: true, turns: 6 },
  );
  scene.add(b.cape.m);
  b.cape.around = () => {
    b.cape.balls = on('costume') ? [] : [[0, 0.32, 0, 0.42], [0, 0.6, 0, 0.4], [0, 0.88, 0, 0.29]].map(([x, y, z, r]) => (A.set(x, y, z).applyMatrix4(p.torso.matrixWorld), [A.x, A.y, A.z, r]));
    b.cape.back = b.cape.collar = on('costume');
  };
}
CREW.forEach(([ci, look, x, z, yaw], i) => {
  const k = new Penguin(ci, look),
    b = { i, k, x, z, yaw, home: [x, z, yaw], hp: 100, st: 'stand', t: 0, vx: 0, vz: 0, fx: 0, fz: 0, fvx: 0, fvz: 0, look, bleed: 0, run: i === 4 };
  k.x = x;
  k.z = z;
  k.yaw = k.face = yaw;
  birds.push(b);
  b.act = new Actor(k, look, ci);
});
const me = { k: new Penguin(5, { h: 'trapper', p: 'check', f: 0 }), x: 0.7, z: 5.1, yaw: PI, rec: 0, fl: 0, sw: 9, dash: 0 };
me.k.x = me.x;
me.k.z = me.z;
me.k.yaw = me.k.face = PI;
me.act = new Actor(me.k, { p: 'check' }, 5);
const hand = new T.Group(),
  kickG = new T.Group();
hand.add(kickG);
me.k.p.g.add(hand);
const guns = {},
  held = {};
const viewGun = new T.Group();
scene.add(viewGun);
for (const w of ['shotgun', 'rifle', 'minigun', 'sniper', 'bazooka', 'flame', 'harpoon', 'mackerel']) {
  const o = (guns[w] = stand(GUNS[w], KM.steel, { cast: true }));
  o.scale.setScalar(1.22);
  kickG.add(o);
  if (w === 'minigun') me.barrels = stand(GUNS.barrels, KM.steel, { cast: true }), o.add(me.barrels);
  const h = (held[w] = new T.Mesh(GUNS[w], KM.steel));
  if (w === 'minigun') h.add((me.barrels2 = new T.Mesh(GUNS.barrels, KM.steel)));
  ink(h);
  h.visible = false;
  viewGun.add(h);
}
// ---- flash: a ragged star that is different every time, a hot core, and light thrown on the scene --------------------------
const flashM = new T.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  side: T.DoubleSide,
  blending: T.AdditiveBlending,
  uniforms: { s: { value: 0 }, a: { value: 1 } },
  vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:
    'varying vec2 u;uniform float s,a;void main(){float r=length(u),t=atan(u.y,u.x),k=.5+.32*sin(t*3.+s)+.2*sin(t*7.+s*2.3),d=r/(.16+.84*k*k);vec3 c=mix(vec3(1.,.95,.7),vec3(1.,.5,.08),smoothstep(.15,.9,d));gl_FragColor=vec4(c*smoothstep(1.,.55,d)*a*1.6,1.);\n#include <colorspace_fragment>\n}',
});
const flash = new T.Group();
{
  const g = new T.PlaneGeometry(1, 1),
    a = new T.Mesh(g, flashM);
  flash.add(a);
  for (const r of [0, PI / 2]) {
    const b = new T.Mesh(new T.PlaneGeometry(1.7, 0.6).rotateY(PI / 2).translate(0, 0, 0.55).rotateZ(r), flashM);
    flash.add(b);
  }
  flash.renderOrder = 9;
  flash.children.forEach(c => (c.renderOrder = 9));
  scene.add(flash);
}
const oldFlash = new T.Mesh(new T.CircleGeometry(0.4, 7), new T.MeshBasicMaterial({ color: '#ffe27a', side: T.DoubleSide }));
scene.add(oldFlash);
// ---- weapons ---------------------------------------------------------------------------------------------------------------
const W = {
  shotgun: { name: 'Shotgun', n: 1, gap: 0, dmg: 17, pel: 9, spread: 0.075, kick: 1.25, jolt: 0.42, push: 2.1, fl: 0.09, size: 1.5, shell: 1 },
  rifle: { name: 'Rifle', n: 6, gap: 0.095, dmg: 24, pel: 1, spread: 0.014, kick: 0.42, jolt: 0.07, push: 2.2, fl: 0.05, size: 0.85 },
  minigun: { name: 'Minigun', n: 30, gap: 0.05, dmg: 9, pel: 1, spread: 0.045, kick: 0.3, jolt: 0.06, push: 1.3, fl: 0.045, size: 1 },
  sniper: { name: 'Sniper', n: 1, gap: 0, dmg: 220, pel: 1, spread: 0, kick: 1.6, jolt: 0.36, push: 8, fl: 0.1, size: 1.35, slowTail: 1 },
  bazooka: { name: 'Bazooka', n: 1, gap: 0, kick: 1.4, jolt: 0.3, fl: 0.1, size: 1.6 },
  flame: { name: 'Flamer', n: 26, gap: 0.05, kick: 0.12, jolt: 0.015 },
  harpoon: { name: 'Harpoon', n: 1, gap: 0, kick: 0.9, jolt: 0.12 },
  mackerel: { name: 'Mackerel', n: 1, gap: 0 },
};
const SMOKE = ['#dfe6ec', '#aab4bd', '#5b636b'].map(c => new T.Color(c)),
  HOT = ['#fff0a8', '#ffb52b', '#ff7a1c', '#e8411c'].map(c => new T.Color(c)),
  RED = ['#d0121b', '#a50d16', '#e8303a'].map(c => new T.Color(c)),
  ICY = ['#eaf6ff', '#cfe9fb', '#ffffff'].map(c => new T.Color(c)),
  DOWN = ['#ffffff', '#23303d', '#e9eef2'].map(c => new T.Color(c));
// which shape each of these is drawn as
[SMOKE, HOT, DOWN, RED].forEach((L, i) => L.forEach(c => (c.kind = i + 1)));
let gun = 'shotgun',
  queue = null,
  aim = V(0, 0.8, 0),
  first = false,
  slowmo = false,
  hold = 0,
  shake = 0,
  t = 0,
  fps = 60;
const ray = new T.Raycaster(),
  A = V(0, 0, 0),
  B = V(0, 0, 0),
  C = V(0, 0, 0),
  UP = V(0, 1, 0);
let solidsM = [];
// What a line meets first: { d, p, n, bird, h, side, prop, mat }
function cast(o, d, far = 60) {
  let best = { d: far, p: null, n: UP.clone(), mat: 'sky' };
  ray.set(o, d);
  ray.far = far;
  const L = ray.intersectObjects(solidsM, false).find(h => h.object.visible && !(h.object.prop && h.object.prop.dead));
  if (L) best = { d: L.distance, p: L.point.clone(), n: L.face ? L.face.normal.clone().transformDirection(L.object.matrixWorld) : UP.clone(), prop: L.object.prop, mat: L.object.prop?.mat || (L.object.material === mats.ice ? 'ice' : L.object.material === mats.rock ? 'rock' : 'wood') };
  if (best.n.dot(d) > 0) best.n.negate();
  for (const b of birds) {
    if (b.st === 'gone') continue;
    const S1 = b.rag
      ? b.rag.P.slice(0, 3).map((p, i) => [p.x, p.y, p.z, [0.34, 0.3, 0.27][i], [0.2, 0.6, 1][i]])
      : [0.32, 0.62, 0.92, 1.24].map((y, i) => [b.k.p.g.position.x, b.k.p.g.position.y + y, b.k.p.g.position.z, [0.36, 0.36, 0.31, 0.28][i], y / 1.36]);
    for (const [x, y, z, r, h] of S1) {
      A.set(x - o.x, y - o.y, z - o.z);
      const u = A.dot(d),
        q = r * r - (A.lengthSq() - u * u);
      if (q < 0 || u < 0) continue;
      const D = u - Math.sqrt(q);
      if (D < best.d && D > 0.2) {
        const p = o.clone().addScaledVector(d, D);
        best = { d: D, p, n: p.clone().sub(A.set(x, y, z)).normalize(), bird: b, h, side: Math.sign((x - o.x) * d.z - (z - o.z) * d.x), mat: 'bird' };
      }
    }
  }
  // the ground, by walking along the line
  for (let u = 0.4; u < best.d; u += 0.25) {
    const x = o.x + d.x * u,
      y = o.y + d.y * u,
      z = o.z + d.z * u;
    if (y < SEA && x > shoreX(z)) {
      best = { d: u, p: V(x, SEA, z), n: UP.clone(), mat: 'water' };
      break;
    }
    if (y < hAt(x, z)) {
      best = { d: u, p: V(x, hAt(x, z), z), n: norm(x, z), mat: 'ground' };
      break;
    }
  }
  if (!best.p) best.p = o.clone().addScaledVector(d, far);
  return best;
}
const jolt = n => {
  if (!calm) shake = max(shake, n * (on('kick') ? 1 : 0.6));
};
const muzzle = (v = V(0, 0, 0)) => {
  if (first) {
    viewGun.updateMatrixWorld(true);
    return v.set(0, 0.04, MUZZLE[gun] || 0.9).applyMatrix4(held[gun].matrixWorld);
  }
  me.k.p.g.updateMatrixWorld(true);
  return v.set(0, 0.05, (MUZZLE[gun] || 0.9) * 1.22).applyMatrix4(kickG.matrixWorld);
};
function light(p, k) {
  if (on('flash')) Object.assign(U.uFlash.value, { x: p.x, y: p.y, z: p.z, w: k });
}
function eject(kind) {
  if (!on('brass') && random() > 0.45) return;
  const s = sin(me.yaw),
    c = cos(me.yaw),
    p = muzzle(A).clone();
  p.x -= s * 0.75;
  p.z -= c * 0.75;
  const v = 1.6 + random() * 1.5;
  (kind ? shells : brass).add(p.x, p.y + 0.08, p.z, -c * v + r2() * 0.5, 2.4 + random() * 1.4, s * v + r2() * 0.5, kind ? 1 : 1.05, on('brass') ? 90 : 1.1);
}
function shoot() {
  const w = W[gun];
  me.yaw = atan2(aim.x - me.x, aim.z - me.z);
  if (gun === 'mackerel') return slap();
  const eye = first ? cam.position.clone() : V(me.x, 1.02, me.z),
    dir = aim.clone().sub(eye).normalize();
  place(0);
  const mz = muzzle();
  me.rec = w.kick * (on('kick') ? 1 : 0.5);
  me.recV = 0;
  me.twist = r2() * w.kick;
  jolt(w.jolt);
  if (gun === 'flame') return spray(mz, dir);
  if (snd[gun]) snd[gun]();
  if (navigator.vibrate && w.jolt > 0.2) navigator.vibrate(25);
  if (w.fl) {
    me.fl = me.fl0 = on('flash') ? w.fl : 0.035;
    flashM.uniforms.s.value = random() * 40;
    flash.rotation.z = random() * 6;
    light(mz, 2.4 * w.size);
  }
  for (let i = 0; i < (w.size || 0) * 4; i++) puff(mz.x, mz.y, mz.z, dir.x * 2.6 + r2(), 0.3 + random() * 0.6, dir.z * 2.6 + r2(), 0.24 * w.size, 0.5 + random() * 0.4, pick(SMOKE), -0.5, 0.45);
  if (gun === 'bazooka' || gun === 'harpoon') {
    const m = new T.Mesh(gun === 'bazooka' ? rocketG : harpG, KM.steel);
    m.castShadow = true;
    m.position.copy(mz);
    scene.add(m);
    shots.push({ kind: gun, m, p: mz.clone(), d: aim.clone().sub(mz).normalize(), t: 0, v: gun === 'bazooka' ? 15 : 24 });
    if (gun === 'bazooka') for (let i = 0; i < 18; i++) puff(me.x - dir.x * 0.9, 1, me.z - dir.z * 0.9, -dir.x * (3 + random() * 6) + r2(), random(), -dir.z * (3 + random() * 6) + r2(), 0.5, 0.6, i % 3 ? pick(SMOKE) : pick(HOT), 0, 0.8);
    return;
  }
  if (gun === 'minigun') me.spin = 34;
  setTimeout(() => eject(w.shell), w.shell ? 260 : gun === 'sniper' ? 300 : 0);
  for (let i = 0; i < w.pel; i++) {
    const d = dir.clone();
    d.x += r2() * w.spread;
    d.y += r2() * w.spread * 0.7;
    d.z += r2() * w.spread;
    d.normalize();
    const hit = cast(eye, d);
    const from = first ? mz.clone().lerp(hit.p, min(0.35, 1.6 / hit.d)) : mz.clone();
    tails.add(on('tail') ? { from, to: hit.p, life: w.slowTail ? 0.42 : 0.13, w: (w.slowTail ? 0.1 : 0.06) * (first ? 0.5 : 1), c: w.slowTail ? '#bfe6ff' : '#ffc04a' } : { from: mz.clone(), to: hit.p, life: 0.05, w: 0.035, c: '#fff0a8', old: 1 });
    land(hit, d, w);
    if (on('cloth')) for (const c of cloths) c.poke(eye, d, 3.4);
  }
  // the shot itself makes them jump, before anybody is hit
  for (const b of birds) if (!b.rag && b.st === 'stand' && random() < 0.5) b.act.look(V(me.x, 1, me.z), 1, 0.45);
}
// ---- a bullet arrives -------------------------------------------------------------------------------------------------------
function land(hit, d, w) {
  const { p, n, mat } = hit;
  if (mat === 'sky') return;
  if (hit.bird) return hurt(hit.bird, w.dmg, d, hit, w);
  if (hit.prop) return damage(hit.prop, 1, d, p, n);
  surface(mat, p, n, d);
}
function surface(mat, p, n, d, owner) {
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
function damage(p, n, d, at, nrm) {
  if (p.dead) return;
  if (at) surface(p.mat === 'barrel' ? 'wood' : p.mat, at, nrm, d, p);
  if (!on('smash')) return;
  p.hp -= n;
  p.wob = 1;
  p.wd = [d.x, d.z];
  if (p.kind === 'sign' && p.hp <= p.max * 0.6) p.loose = 1; // one chain gives way first
  if (p.hp <= 0) smash(p, d);
}
function smash(p, d, big = 1) {
  if (p.dead) return;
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
function propTick(dt) {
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
          p.body.off = true;
          solids.push((p.body = box(p.x, p.z, 0.44, 0.44, -1, g + 0.9, p.a)) && p.body);
          solids.pop();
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
// ---- somebody is hit -------------------------------------------------------------------------------------------------------
const wetRed = [0.36, 0.006, 0.012];
function bleed(p, d, n, f = 1) {
  const C1 = F.gore ? RED : ICY;
  for (let i = 0; i < n; i++) puff(p.x, p.y, p.z, d.x * (2 + random() * 4) * f + r2() * 1.6, 0.8 + random() * 3 * f, d.z * (2 + random() * 4) * f + r2() * 1.6, 0.07 + random() * 0.15, 1.3, pick(C1), 11);
  if (F.gore && on('mess')) {
    // what flies on lands on whatever stands behind
    const h = cast(p.clone().addScaledVector(d, 0.7), d, 2.6);
    if (h.prop || h.mat === 'wood' || h.mat === 'rock') hole(h.p, h.n, 0.4 + random() * 0.4, '#a80f18', 3, h.prop);
  }
}
const drip = (x, z, v, c, i) => {
  if (!on('mess') || !F.gore || c[i * 3] < c[i * 3 + 1] * 4 || random() > 0.6) return;
  blood.add(x, z, v[6] * (1 + random() * 1.4), atan2(-v[2], v[0]), wetRed.map(q => q * 0.9), 0.85, random() * 9, 0.55 + random() * 0.4);
};
function pool(x, z, r) {
  if (!F.gore) return;
  if (on('mess')) blood.add(x, z, r, random() * 6, wetRed, 0.92, random() * 9);
}
function hurt(b, n, d, hit, w) {
  const p = hit.p,
    h = hit.h;
  bleed(p, d, w.pel > 1 ? 4 : gun === 'minigun' ? 4 : 9, w === W.sniper ? 1.7 : 1);
  snd.splat();
  if (b.rag) {
    b.rag.sv -= w.push * 0.5;
    b.rag.push(d.x * w.push * 1.3, 1.1 + w.push * 0.12, d.z * w.push * 1.3, h, hit.side * 0.5);
    return;
  }
  if (b.st === 'gone' || b.st === 'up') return;
  b.last = { d: d.clone(), h, side: hit.side, w };
  const k = on('kick') ? 1 : 0.25;
  b.fvx += d.x * w.push * 1.7 * k;
  b.fvz += d.z * w.push * 1.7 * k;
  b.tw = (b.tw || 0) + hit.side * 0.22 * k * (h > 0.4 ? 1 : 0.3);
  b.k.bonk(on('squash') ? 1.2 + w.push * 0.9 : 3);
  b.k.feel('shock', 0.7);
  b.act.shout(0.5);
  b.act.look(V(me.x, 1.1, me.z), 2.5, 1);
  alarm(p, b, 0.75);
  for (let i = 0; i < 2; i++) puff(p.x, p.y, p.z, r2() * 2, 1 + random() * 2, r2() * 2, 0.11, 1, pick(DOWN), 1.6);
  if (b.st === 'dance' || b.st === 'burn') return;
  b.hp -= n;
  b.x += d.x * w.push * 0.05 * k;
  b.z += d.z * w.push * 0.05 * k;
  if (b.hp <= 0) {
    if (on('kick') && w.push > 2) hold = 0.055;
    die(b, gun);
  }
}
function feathers(x, y, z, n) {
  while (n--) puff(x + r2() * 0.3, y + r2() * 0.3, z + r2() * 0.3, r2() * 3.4, 1 + random() * 2.6, r2() * 3.4, 0.15, on('shapes') ? 2.6 : 1.7, pick(DOWN), 1.9);
}
// everybody near looks round at whatever just happened
function alarm(p, but, f) {
  for (const o of birds) if (o !== but && !o.rag && o.st === 'stand') o.act.look(V(p.x, p.y, p.z), 1.1 + random() * 1.2, f * (0.55 + 0.45 * random()));
}
const boots = [],
  hats = [];
function die(b, how) {
  const L = b.last || { d: V(0, 0, -1), h: 0.6, side: 0, w: W.rifle },
    { d } = L,
    x = b.k.p.g.position.x,
    z = b.k.p.g.position.z;
  b.how = how;
  b.t = 0;
  snd.squeal();
  b.act.shout(how === 'rifle' || how === 'minigun' ? 1.1 : how === 'flame' ? 1.8 : 0.5);
  alarm(V(b.k.p.g.position.x, 0.8, b.k.p.g.position.z), b, 1);
  if ((how === 'rifle' || how === 'minigun') && on('rag')) {
    b.st = 'dance';
    b.long = how === 'rifle' ? 0.55 : 1;
    return;
  }
  if (how === 'flame') {
    b.st = 'burn';
    return;
  }
  feathers(x, 0.9, z, 14);
  if (how === 'shotgun' && F.gore) {
    // clean out of its boots, which stay where they were
    const m = new T.Mesh(DEBRIS.boots[0], KM.prop);
    m.position.set(x, hAt(x, z), z);
    m.rotation.y = b.k.yaw;
    m.castShadow = true;
    scene.add(m);
    boots.push({ m, t: 0 });
    b.k.p.all[1].visible = false;
    say('Out of its boots!', x, 1.9, z, '#ff8a4c');
  }
  if (how === 'sniper' && b.k.p.hat) {
    b.k.p.head.updateMatrixWorld(true);
    const m = new T.Mesh(b.k.p.hat.geo, b.k.p.hat.mat);
    b.k.p.hat.matrixWorld.decompose(m.position, m.quaternion, m.scale);
    m.castShadow = true;
    scene.add(m);
    hats.push({ m, t: 0, v: 0, y: m.position.y });
    b.k.p.hat.visible = false;
  }
  limp(b, d, how === 'shotgun' ? 5 : how === 'sniper' ? 6.5 : 2.6, how === 'shotgun' ? 3.6 : 2, L.h, L.side);
  pool(x + d.x * 0.6, z + d.z * 0.6, 0.55);
}
function limp(b, d, v, up, h = 0.6, side = 0) {
  b.st = 'down';
  b.t = 0;
  b.k.feel('ko', 9);
  if (!on('rag')) {
    b.old = { vx: d.x * 5, vz: d.z * 5, vy: 4.4, y: 0, a: atan2(d.x, d.z) };
    return;
  }
  b.k.p.g.updateMatrixWorld(true);
  b.rag = new Ragdoll(b.k, [b.vx || 0, 0, b.vz || 0]);
  b.rag.rubber = on('squash') ? 1 : 0;
  b.rag.sv = -min(7, v * 1.2);
  b.rag.push(d.x * v, up, d.z * v, h, side * 0.7);
}
function boom(x, y, z, R1 = 3.2, own) {
  snd.boom();
  jolt(0.9);
  light(V(x, y + 1, z), 11);
  if (on('kick')) hold = max(hold, 0.045);
  alarm(V(x, y + 0.6, z), own, 1);
  if (on('cloth')) for (const c of cloths) c.blast(x, y, z, 9, R1 * 2.4);
  for (let i = 0; i < 46; i++) {
    const a = random() * 6.28,
      q = random() ** 0.5 * R1 * 0.5;
    puff(x + cos(a) * q * 0.4, y + random() * 0.4, z + sin(a) * q * 0.4, cos(a) * q * 3.6, 1 + random() * 5, sin(a) * q * 3.6, 0.55 + random() * 0.8, 0.25 + random() * 0.35, HOT[i % 4], 2);
  }
  for (let i = 0; i < 24; i++) puff(x + r2() * R1 * 0.5, y + random(), z + r2() * R1 * 0.5, r2() * 2, 1.4 + random() * 2.4, r2() * 2, 0.9 + random() * 0.6, 1.1 + random() * 0.9, pick(SMOKE), -0.6, 0.5);
  if (on('tail')) spark(x, y, z, 40, [0, 3, 0], undefined, 2.2);
  if (on('trails')) trails.add(x, z, R1 * 0.42, 0, [1, 1, 1], 0.9);
  if (on('mess')) blood.add(x, z, R1 * 0.62, random() * 6, [0.012, 0.014, 0.018], 0.85, random() * 9);
  for (const b of birds) {
    if (b === own) continue;
    const px = b.rag ? b.rag.x : b.k.p.g.position.x,
      pz = b.rag ? b.rag.z : b.k.p.g.position.z,
      D = hypot(px - x, pz - z);
    if (D > R1 * 1.25 || b.st === 'gone') continue;
    if (!b.rag) {
      b.last = { d: V((px - x) / (D || 1), 0, (pz - z) / (D || 1)), h: 0.5, side: r2(), w: W.shotgun };
      b.k.effect(D < R1 * 0.75 ? 'coal' : '');
      feathers(px, 0.9, pz, 20);
      bleed(V(px, 0.8, pz), b.last.d, 14, 1);
      b.how = 'boom';
      limp(b, b.last.d, 1, 1.4, 0.5, r2());
    }
    b.rag?.blast(x, y - 0.3, z, 7, R1 * 1.5);
  }
  for (const p of props) {
    const D = hypot(p.m.position.x - x, p.m.position.z - z);
    if (p.dead || p.v || D > R1 * 1.15) continue;
    if (on('smash')) smash(p, V((p.m.position.x - x) / (D || 1), 0.4, (p.m.position.z - z) / (D || 1)), 1.4);
  }
}
// ---- flame, harpoon, rocket, fish ------------------------------------------------------------------------------------------
const harpG = GUNS.harpoon.clone();
{
  // only the spear of it
  const p = harpG.attributes.position,
    c = harpG.attributes.color,
    P1 = [],
    C1 = [];
  for (let i = 0; i < p.count; i += 3) {
    const z = min(p.getZ(i), p.getZ(i + 1), p.getZ(i + 2)),
      y = max(abs(p.getY(i)), abs(p.getY(i + 1)), abs(p.getY(i + 2)));
    if (z > 0.27 && y < 0.09 && hypot(p.getX(i), p.getY(i)) < 0.088)
      for (let j = i; j < i + 3; j++) P1.push(p.getX(j) * 1.3, p.getY(j) * 1.3, (p.getZ(j) - 1) * 1.5), C1.push(c.getX(j), c.getY(j), c.getZ(j));
  }
  harpG.deleteAttribute('ink');
  harpG.setAttribute('position', new T.Float32BufferAttribute(P1, 3));
  harpG.setAttribute('color', new T.Float32BufferAttribute(C1, 3));
  harpG.computeVertexNormals();
}
let shots = [];
function spray(mz, d) {
  if (random() < 0.5) snd.flame();
  light(mz.clone().addScaledVector(d, 1.4), 2.2 + random() * 1.4);
  for (let i = 0; i < 7; i++) {
    const v = 10 + random() * 5;
    puff(mz.x, mz.y, mz.z, d.x * v + r2() * 0.9, d.y * v + 0.2 + random() * 0.8, d.z * v + r2() * 0.9, 0.24 + random() * 0.55, 0.34 + random() * 0.26, HOT[(random() * 4) | 0], -1.4, 0.92);
  }
  if (random() < 0.6) puff(mz.x + d.x * 3, mz.y + 0.5, mz.z + d.z * 3, d.x * 2, 1.6, d.z * 2, 0.7, 1, SMOKE[2], -0.6, 0.35);
  const hit = cast(V(me.x, 0.9, me.z), d, 7);
  if (hit.mat === 'ground' && on('trails')) trails.add(hit.p.x + r2() * 0.3, hit.p.z + r2() * 0.3, 0.4, 0, [1, 1, 1], 0.3);
  if (hit.mat === 'ground' && on('mess') && random() < 0.5) blood.add(hit.p.x + r2() * 0.4, hit.p.z + r2() * 0.4, 0.3, random() * 6, [0.02, 0.022, 0.026], 0.35, random() * 9);
  if (hit.prop && random() < 0.16) damage(hit.prop, 1, d);
  for (const b of birds) {
    if (b.rag || b.st !== 'stand') continue;
    const x = b.k.p.g.position.x - me.x,
      z = b.k.p.g.position.z - me.z,
      u = x * d.x + z * d.z;
    if (u > 0 && u < 7.4 && abs(x * d.z - z * d.x) < 0.3 + u * 0.1) {
      b.hp -= 14;
      if (b.hp <= 0) (b.last = { d: d.clone(), h: 0.5, side: 0, w: W.rifle }), die(b, 'flame');
    }
  }
}
function slap() {
  // runs in, swings, and runs back
  let q = null,
    D = 99;
  for (const b of birds) {
    if (b.rag || b.st === 'gone') continue;
    const d = hypot(b.k.p.g.position.x - aim.x, b.k.p.g.position.z - aim.z);
    if (d < D) (D = d), (q = b);
  }
  const p = props.filter(p => !p.dead && p.m.position.y < 1.6).sort((a, b) => hypot(a.x - aim.x, a.z - aim.z) - hypot(b.x - aim.x, b.z - aim.z))[0];
  const thing = D < 1.4 ? q : p && hypot(p.x - aim.x, p.z - aim.z) < 1 ? p : q;
  if (!thing) return;
  me.dash = on('follow') ? -WIND : 0.001;
  me.goal = thing;
}
function dashTick(dt) {
  const G = me.goal,
    x = G.k ? G.k.p.g.position.x : G.x,
    z = G.k ? G.k.p.g.position.z : G.z,
    d = hypot(x - me.x0, z - me.z0) || 1,
    ux = (x - me.x0) / d,
    uz = (z - me.z0) / d;
  me.dash += dt;
  if (!me.dash) me.dash = 0.001;
  const go = max(0, min(1, me.dash / 0.32)),
    back = max(0, min(1, (me.dash - 0.75) / 0.45)),
    k = (go * go * (3 - 2 * go) - back) * (d - 1.05);
  me.x = me.x0 + ux * k;
  me.z = me.z0 + uz * k;
  me.yaw = atan2(ux, uz);
  if (me.dash > 0.32 && !me.hitDone) {
    me.hitDone = true;
    me.sw = 0;
    snd.slap();
    jolt(0.3);
    if (on('kick')) hold = 0.07;
    const side = V(ux * 0.35 - uz, 0, uz * 0.35 + ux).normalize();
    if (G.k) {
      const at = V(x, 1, z);
      G.hp -= 34;
      G.last = { d: side, h: 0.95, side: 1, w: W.shotgun };
      feathers(x, 1, z, 12);
      G.st === 'stand' && limp(G, side, 5.4, 2.2, 0.95, 1);
      G.wake = G.hp > 0 && on('rag');
      say(pick(['Slapped!', 'Fresh catch!', 'Thwack!']), x, 1.9, z, '#9fe8ff');
      if (!G.wake) bleed(at, side, 10);
    } else damage(G, 3, side, V(x, G.m.position.y + 0.5, z), V(-ux, 0, -uz));
  }
  if (me.dash > 1.25) {
    me.dash = 0;
    me.hitDone = false;
    me.x = me.x0;
    me.z = me.z0;
    me.yaw = PI;
  }
}
function shotTick(dt) {
  shots = shots.filter(q => {
    if (q.stuck !== undefined) {
      q.stuck += dt;
      if (q.stuck > 9) {
        scene.remove(q.m);
        return false;
      }
      return true;
    }
    q.t += dt;
    const step = q.v * dt,
      hit = cast(q.p, q.d, step + 0.35);
    q.p.addScaledVector(q.d, step);
    if (q.kind === 'bazooka') {
      for (let i = 0; i < 2; i++) puff(q.p.x, q.p.y, q.p.z, r2() * 0.4, r2() * 0.4, r2() * 0.4, 0.26, 0.7, i ? pick(HOT) : pick(SMOKE), -0.3, i ? 1 : 0.55);
      light(q.p, 3);
      if (hit.mat !== 'sky' || q.t > 3) {
        scene.remove(q.m);
        boom(hit.p.x, max(0.1, hit.p.y), hit.p.z);
        return false;
      }
    } else {
      q.d.y -= dt * (q.b ? 0.3 : 0.1);
      if (hit.bird && !q.b) {
        const b = hit.bird;
        bleed(hit.p, q.d, 14, 1.2);
        snd.splat();
        if (!b.rag) {
          feathers(hit.p.x, hit.p.y, hit.p.z, 12);
          b.last = { d: q.d.clone(), h: 0.7, side: 0, w: W.rifle };
          b.how = 'harpoon';
          b.hp = 0;
          limp(b, q.d, 7, 1, 0.6, 0);
        }
        q.b = b;
      } else if (hit.mat !== 'sky' && !hit.bird) {
        q.stuck = 0;
        snd.wood();
        jolt(0.15);
        if (hit.prop) hit.prop.wob = 1;
        q.p.copy(hit.p).addScaledVector(q.d, 0.1);
        if (hit.mat === 'ground') surface('ground', hit.p, hit.n, q.d);
        if (q.b?.rag) say('Pinned!', q.p.x, q.p.y + 0.9, q.p.z, '#ffd83d');
      } else if (q.t > 2) {
        if (q.b?.rag) q.b.rag.pin = null;
        scene.remove(q.m);
        return false;
      }
      if (q.b?.rag) {
        q.b.rag.pin = { x: q.p.x - q.d.x * 0.38, y: q.p.y - q.d.y * 0.38, z: q.p.z - q.d.z * 0.38 };
        q.b.rag.awake = true;
        q.b.rag.still = 0;
      }
    }
    q.m.position.copy(q.p);
    q.m.quaternion.setFromUnitVectors(C.set(0, 0, 1), q.d.clone().normalize());
    return true;
  });
}
// ---- each penguin, each frame ----------------------------------------------------------------------------------------------
const wash = (b, x, z) => {
  b.k.effect('');
  b.k.p.all[1].visible = true;
  if (b.k.p.hat) b.k.p.hat.visible = true;
  b.k.show(true);
  Object.assign(b, { st: 'stand', rag: null, old: null, hp: 100, x, z, vx: 0, vz: 0, fx: 0, fz: 0, fvx: 0, fvz: 0, tw: 0, t: 0, wake: false, how: '' });
  Object.assign(b.k, { x, z, y: 0, dizzy: 0, spin: 0, scared: 0, mindT: 0 });
  b.k.yaw = b.k.face = b.home[2];
  Object.assign(b.act, { was: null, fear: 0, yell: 0, atT: 0 });
  b.k.p.torso.scale.set(1.02, 0.9, 1.02);
};
function birdTick(b, dt) {
  const k = b.k,
    p = k.p;
  b.t += dt;
  if (b.st === 'gone') {
    if (b.t > 1.4) {
      wash(b, b.home[0], b.home[1]);
      k.y = 2.2;
      b.drop = 0;
    }
    return;
  }
  if (b.rag) {
    const r = b.rag,
      was = r.speed;
    r.tick(dt);
    if (r.hard > 3) {
      snd.thud(min(1, r.hard / 9));
      if (on('trails')) trails.add(r.x, r.z, 0.42, 0, [1, 1, 1], 0.7);
      for (let i = 0; i < min(12, r.hard * 1.4); i++) puff(r.x + r2() * 0.3, r.y - 0.2, r.z + r2() * 0.3, r2() * 2, 0.8 + random() * 1.6, r2() * 2, 0.14, 0.5, ICY[0]);
      if (b.hp <= 0) pool(r.x, r.z, 0.34 + random() * 0.2);
    }
    r.hard = 0;
    if (r.awake && was > 0.5 && r.y < hAt(r.x, r.z) + 0.55) {
      // sliding: a groove in the snow, and a smear along it
      const a = atan2(-(r.P[0].z - r.P[0].oz), r.P[0].x - r.P[0].ox);
      if (on('trails')) trails.add(r.x, r.z, 0.3, 0, [1, 1, 1], 0.22);
      if (b.hp <= 0 && on('mess') && F.gore && random() < 0.55) blood.add(r.x + r2() * 0.1, r.z + r2() * 0.1, 0.26, a, wetRed, 0.4, random() * 9, 0.6);
    }
    if (b.how === 'boom' || b.how === 'flame') if (random() < dt * 9) puff(r.x, r.y + 0.2, r.z, r2() * 0.2, 0.8, r2() * 0.2, 0.3, 1.2, SMOKE[1], -0.4, 0.4);
    // knocked down but not out: once it has nearly stopped it gets up from where it lies
    if (b.wake && b.t > 0.9 && (r.speed < 0.9 || b.t > 2.4)) {
      b.from = { p: p.tilt.position.clone(), q: p.tilt.quaternion.clone(), f: p.fl.map(f => f.quaternion.clone()), h: p.head.quaternion.clone() };
      b.st = 'up';
      b.t = 0;
      b.x = r.x;
      b.z = r.z;
      k.yaw = k.face = r.yaw();
      b.rag = null;
      k.dizzy = 2;
      return;
    }
    if (b.t > 7.6) {
      p.tilt.position.y -= (b.t - 7.6) * 1.3;
      if (b.t > 8) {
        for (let i = 0; i < 16; i++) puff(r.x + r2() * 0.4, r.y, r.z + r2() * 0.4, r2(), 1 + random(), r2(), 0.3, 0.6, ICY[0], 1, 0.8);
        b.rag = null;
        b.st = 'gone';
        b.t = 0;
        k.show(false);
      }
    }
    return;
  }
  if (b.old) {
    // the way it is done today: thrown back stiff, and lies there
    const o = b.old;
    o.vy -= 15 * dt;
    o.y = max(0, o.y + o.vy * dt);
    if (!o.y) o.vx *= Math.exp(-6 * dt), (o.vz *= Math.exp(-6 * dt));
    b.x += o.vx * dt;
    b.z += o.vz * dt;
    k.x = b.x;
    k.z = b.z;
    k.y = o.y + hAt(b.x, b.z);
    k.pose(t, dt);
    p.tilt.rotation.x = -min(1, b.t * 3) * 1.5;
    p.tilt.position.y += min(1, b.t * 3) * 0.32;
    if (b.t > 4) wash(b, ...b.home), (k.y = 0);
    return;
  }
  // flinch: a spring that a hit knocks and the body follows, on top of whatever it was doing
  b.fvx += (-b.fx * 170 - b.fvx * 15) * dt;
  b.fvz += (-b.fz * 170 - b.fvz * 15) * dt;
  b.fx += b.fvx * dt;
  b.fz += b.fvz * dt;
  b.tw = (b.tw || 0) * Math.exp(-7 * dt);
  let vx = 0,
    vz = 0;
  if (b.st === 'burn') {
    const a = b.t * 5 + b.i;
    vx = cos(a) * 3;
    vz = sin(a) * 3;
    b.x += vx * dt;
    b.z += vz * dt;
    k.scared = 1;
    if (b.t > 0.7) k.effect('coal');
    for (let i = 0; i < 3; i++) puff(b.x + r2() * 0.3, 0.3 + random() * 1.1, b.z + r2() * 0.3, r2() * 0.6 - vx * 0.2, 1.4 + random() * 1.6, r2() * 0.6 - vz * 0.2, 0.26 + random() * 0.3, 0.34, pick(HOT), -2, 0.9);
    light(V(b.x, 0.9, b.z), 3 + random());
    if (b.t > 1.7) (b.vx = vx), (b.vz = vz), limp(b, V(vx, 0, vz).normalize(), 0.6, 0.8, 0.9, 0.4);
  } else if (b.st === 'dance') {
    // held up by the bullets, then a pause, then down
    if (b.t < b.long && random() < dt * 26) {
      const q = b.last.d;
      b.fvx += q.x * 5 + r2() * 5;
      b.fvz += q.z * 5 + r2() * 5;
      b.tw += r2() * 0.9;
      bleed(V(b.x, 0.5 + random() * 0.6, b.z), q, 3);
    }
    k.scared = b.t < b.long ? 1 : 0;
    if (b.t > b.long + 0.3) limp(b, b.last.d, 1.1, 0.4, 1, r2() * 0.6), feathers(b.x, 0.8, b.z, 8), pool(b.x, b.z, 0.5);
    if (b.rag) return;
  } else if (b.run && b.st === 'stand') {
    // out and back along the street, on its belly
    b.dir ??= 1;
    b.sp = (b.sp || 0) + ((b.stop > 0 ? 0 : 4.4) - (b.sp || 0)) * min(1, dt * (b.stop > 0 ? 2.2 : on('follow') ? 7 : 2.2));
    b.stop = max(0, (b.stop || 0) - dt);
    // wind-up: sits back on its heels and wriggles, then goes all at once
    b.wind = on('follow') && b.stop > 0 && b.stop < 0.5 ? sin((1 - b.stop / 0.5) * PI * 0.5) : 0;
    vx = b.dir * b.sp;
    b.x += vx * dt;
    if (b.x * b.dir > (b.dir > 0 ? 6.4 : 4.6) && !b.stop) (b.dir *= -1), (b.stop = 1.7);
    b.z = 3 + 0.5 * sin(b.x * 0.7);
    if (b.stop && b.sp < 0.7) vx = 0;
    if (abs(b.sp) > 1.3) {
      if (on('trails')) trails.add(b.x - b.dir * 0.2, b.z, 0.27, 0, [1, 1, 1], 0.14);
      if (random() < dt * 26) puff(b.x - b.dir * 0.4, 0.06, b.z + r2() * 0.2, -vx * 0.15 + r2(), 0.6 + random() * 1.4, r2(), 0.09 + random() * 0.1, 0.45, ICY[0]);
    }
  }
  b.vx = vx;
  b.vz = vz;
  k.x = b.x;
  k.z = b.z;
  if (b.drop !== undefined) {
    b.drop -= 14 * dt;
    k.y += b.drop * dt;
    if (k.y < hAt(b.x, b.z)) {
      b.drop = undefined;
      k.bonk(on('squash') ? 7 : 4);
      snd.thud(0.3);
    }
  } else k.y = hAt(b.x, b.z);
  k.look = b.st === 'stand' ? [me.x, me.z] : null;
  k.pose(t, dt, vx, vz);
  p.g.position.x += b.fx * 0.35;
  p.g.position.z += b.fz * 0.35;
  const c = cos(k.yaw),
    s = sin(k.yaw);
  p.tilt.rotation.x += (b.fz * c + b.fx * s) * 0.9;
  p.tilt.rotation.z -= (b.fx * c - b.fz * s) * 0.9;
  p.tilt.rotation.y = b.tw || 0;
  p.head.rotation.x -= (b.fz * c + b.fx * s) * 0.8;
  if (on('squash')) {
    // a hit squeezes it, falling draws it out, and being crouched to go makes it short and wide
    const q = (b.drop !== undefined ? min(0.2, abs(b.drop) * 0.03) : 0) - (b.wind || 0) * 0.2 - min(0.12, hypot(b.fvx, b.fvz) * 0.009);
    p.tilt.scale.y *= 1 + q;
    p.tilt.scale.x *= 1 - q * 0.55;
    p.tilt.scale.z *= 1 - q * 0.55;
  }
  if (b.wind) {
    p.tilt.rotation.x -= b.wind * 0.3;
    p.tilt.rotation.z += sin(t * 34) * 0.05 * b.wind;
  }
  if (b.st === 'up') {
    // blend from the heap it was in to standing, with a hop at the end
    const u = min(1, b.t / 0.55),
      e = u * u * (3 - 2 * u),
      G1 = p.g.quaternion.clone(),
      pos = p.g.position.clone();
    p.g.position.set(0, 0, 0);
    p.g.quaternion.identity();
    p.tilt.quaternion.premultiply(G1);
    p.tilt.position.applyQuaternion(G1).add(pos);
    p.tilt.position.lerp(b.from.p, 1 - e).y += sin(u * PI) * 0.25;
    p.tilt.quaternion.slerp(b.from.q, 1 - e);
    p.fl.forEach((f, i) => f.quaternion.slerp(b.from.f[i], 1 - e));
    p.head.quaternion.slerp(b.from.h, 1 - e);
    if (u >= 1) (b.st = 'stand'), (b.home[0] = b.x = max(-6, min(6, b.x))), (b.home[1] = b.z = max(-2, min(1.6, b.z))), k.feel('angry', 2);
  }
  if (on('breath') && b.st === 'stand') {
    b.br = (b.br ?? random() * 2) - dt;
    if (b.br < 0) {
      b.br = 2 + random() * 1.2;
      p.head.updateMatrixWorld(true);
      A.set(0, 0.06, 0.62).applyMatrix4(p.head.matrixWorld);
      for (let i = 0; i < 5; i++) puff(A.x, A.y, A.z, sin(k.yaw) * 0.55 + r2() * 0.1 + 0.15, 0.12 + random() * 0.12, cos(k.yaw) * 0.55 + r2() * 0.1, 0.06 + i * 0.03, 0.9 + random() * 0.4, ICY[2], -0.12, 0.16);
    }
  }
}
const WIND = 0.2;
me.x0 = me.x;
me.z0 = me.z;
function place(dt) {
  const k = me.k,
    p = k.p;
  // the gun's own spring: a sharp push back, then a settle that goes a hair past
  if (on('kick')) {
    me.recV = (me.recV || 0) + (-me.rec * 210 - (me.recV || 0) * 17) * dt;
    me.rec += me.recV * dt;
  } else me.rec = max(0, me.rec - dt * 7);
  k.x = me.x;
  k.z = me.z;
  k.y = hAt(me.x, me.z);
  k.yaw = k.face = me.yaw;
  k.look = null;
  k.pose(t, dt);
  const H = HOLD[gun];
  hand.position.set(...H);
  kickG.position.z = -me.rec * 0.26;
  kickG.rotation.set(-me.rec * 0.42, on('kick') ? me.rec * (me.twist || 0) * 0.05 : 0, on('kick') ? me.rec * (me.twist || 0) * 0.12 : 0);
  p.fl[0].rotation.set(-1.25 - me.rec * 0.3, 0.3, -0.1);
  p.fl[1].rotation.set(-1.25 - me.rec * 0.3, -0.3, 0.1);
  p.tilt.rotation.x -= me.rec * 0.2;
  p.g.position.x -= sin(me.yaw) * me.rec * 0.12;
  p.g.position.z -= cos(me.yaw) * me.rec * 0.12;
  if (gun === 'bazooka') p.fl[1].rotation.set(-2, 0, 0.3), p.fl[0].rotation.set(-1.7, 0.4, 0.2);
  if (on('follow')) {
    // pump or bolt after the shot, and a lean into long bursts
    const u = t - (me.lastT ?? -9),
      pump = (gun === 'shotgun' || gun === 'sniper') && u > 0.24 && u < 0.52 ? sin(((u - 0.24) / 0.28) * PI) : 0;
    p.fl[0].rotation.x += pump * 0.5;
    kickG.position.z -= pump * 0.07;
    kickG.rotation.z += pump * (gun === 'sniper' ? 0.35 : 0.12);
    me.pump = pump;
    me.brace = (me.brace || 0) + ((queue && W[gun].gap ? 1 : 0) - (me.brace || 0)) * min(1, dt * 9);
    p.tilt.rotation.x += me.brace * 0.16;
    if (me.dash && me.dash < 0) {
      p.tilt.rotation.x -= sin((1 + me.dash / WIND) * PI * 0.5) * 0.45;
      p.tilt.scale.y *= 0.86;
    }
  } else me.pump = 0;
  if (on('squash')) p.tilt.scale.y *= 1 - max(0, me.rec) * 0.07;
  me.sw += dt;
  if (gun === 'mackerel') {
    const u = min(1, me.sw / 0.2);
    hand.rotation.set(me.sw < 0.3 ? 0 : -0.7, me.sw < 0.3 ? 1.6 - 3.3 * u : 0.3, me.sw < 0.3 ? 1.4 : 0);
    if (me.sw < 0.2) p.g.rotation.y += 0.9 - 1.8 * u;
  } else hand.rotation.set(gun === 'flame' && queue ? r2() * 0.02 : 0, 0, 0);
  me.spin = (me.spin || 0) * Math.exp(-2.5 * dt);
  me.barrels.rotation.z += me.spin * dt;
  me.barrels2.rotation.z = me.barrels.rotation.z;
}
// ---- the view --------------------------------------------------------------------------------------------------------------
const orbit = { az: -0.3, el: 0.17, d: 10.4 },
  eye = { yaw: PI, pitch: -0.08, k: 0 };
function look(dt) {
  shake *= Math.exp(-7 * dt);
  const j = shake * 0.22;
  viewGun.visible = first && !me.dash;
  me.k.p.g.visible = !viewGun.visible;
  if (viewGun.visible) {
    cam.fov = innerWidth < innerHeight ? 74 : 62;
    cam.position.set(me.x, 1.22, me.z);
    eye.k += (0 - eye.k) * min(1, dt * 6);
    cam.rotation.set(eye.pitch + eye.k + r2() * j * 0.12, eye.yaw + PI + r2() * j * 0.12, r2() * j * 0.1, 'YXZ');
    const tall = innerWidth < innerHeight,
      o = held[gun],
      w = tall ? 0.15 : 0.25;
    for (const g in held) held[g].visible = g === gun;
    viewGun.position.copy(cam.position);
    viewGun.quaternion.copy(cam.quaternion);
    o.scale.setScalar(tall ? 0.5 : 0.62);
    o.position.set(w, -0.27 + sin(t * 1.6) * 0.004, -0.6 + me.rec * 0.13);
    o.position.y -= (me.pump || 0) * 0.03;
    o.position.z += (me.pump || 0) * 0.05;
    o.rotation.set(me.rec * 0.26 + (me.pump || 0) * 0.08, PI + me.rec * (me.twist || 0) * 0.05, me.rec * (me.twist || 0) * 0.1, 'YXZ');
    if (gun === 'mackerel') o.rotation.x = 0.8;
  } else {
    cam.fov = innerWidth < innerHeight ? 62 : 46;
    const c = cos(orbit.el) * orbit.d,
      x = 1 + sin(orbit.az) * c,
      z = 0.1 + cos(orbit.az) * c;
    cam.position.set(x, max(hAt(x, z) + 0.4, 0.95 + sin(orbit.el) * orbit.d), z);
    cam.lookAt(1, innerWidth < innerHeight ? 0.9 : 1.25, 0.1);
    cam.position.x += r2() * j;
    cam.position.y += r2() * j;
    cam.rotateZ(r2() * j * 0.06);
  }
  if (window.testburg.look) {
    // tests only: a close look at one penguin
    const [i, az, d] = window.testburg.look,
      q = birds[i].k.p.g.position,
      r = birds[i].rag,
      [x, y, z] = r ? [r.x, r.y + 0.2, r.z] : [q.x, q.y + 0.75, q.z];
    cam.fov = 40;
    cam.position.set(x + sin(az) * d, y + 0.35, z + cos(az) * d);
    cam.lookAt(x, y, z);
  }
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  uPt.value = (innerHeight * R.getPixelRatio() * 0.5) / Math.tan((cam.fov * PI) / 360);
}
// ---- the flag ---------------------------------------------------------------------------------------------------------------
const POLE = [-7.3, 1.4];
const flagC = '#d8321e';
{
  const m = new T.Mesh(new T.CylinderGeometry(0.045, 0.06, 4.4, 10).translate(0, 2.2, 0), new T.MeshStandardMaterial({ color: '#c9d2d9', roughness: 0.4, metalness: 0.4 }));
  m.position.set(POLE[0], hAt(...POLE) - 0.1, POLE[1]);
  m.castShadow = true;
  ink(m);
  scene.add(m);
}
const FY = hAt(...POLE) + 4.2;
const flag = new Cloth(
  10,
  6,
  woven(new T.MeshStandardMaterial({ color: flagC, roughness: 0.8, side: T.DoubleSide }), '52.'),
  (i, j, v) => v.set(POLE[0] + 0.05 + i * 0.17, FY - j * 0.17, POLE[1] + 0.02 * i),
  i => i === 0,
);
flag.air = 2.1;
const oldFlag = new T.Mesh(new T.PlaneGeometry(1.7, 1.02).translate(0.9, 0, 0), new T.MeshStandardMaterial({ color: flagC, roughness: 0.8, side: T.DoubleSide }));
oldFlag.position.set(POLE[0], FY - 0.51, POLE[1]);
oldFlag.castShadow = true;
scene.add(flag.m, oldFlag);
// ---- washing on a line over the street, for penguins to slide through ---------------------------------------------------------
const LINE = [
  [4.95, 1.75],
  [5.55, 4.5],
];
const quilt = (a, b, c, spots) => {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const x = cv.getContext('2d');
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      x.fillStyle = [a, b, c][(i * 2 + j) % 3];
      x.fillRect(i * 64, j * 64, 64, 64);
      x.fillStyle = [b, c, a][(i * 2 + j) % 3];
      x.beginPath();
      if (spots) x.arc(i * 64 + 32, j * 64 + 32, 15, 0, 7);
      else x.moveTo(i * 64 + 32, j * 64 + 10), x.lineTo(i * 64 + 54, j * 64 + 32), x.lineTo(i * 64 + 32, j * 64 + 54), x.lineTo(i * 64 + 10, j * 64 + 32);
      x.fill();
      x.strokeStyle = 'rgba(255,255,255,.75)';
      x.setLineDash([5, 4]);
      x.lineWidth = 2;
      x.strokeRect(i * 64 + 4, j * 64 + 4, 56, 56);
    }
  const t = new T.CanvasTexture(cv);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return new T.MeshStandardMaterial({ map: t, roughness: 0.95, side: T.DoubleSide });
};
const wash1 = [];
{
  const [[ax, az], [bx, bz]] = LINE,
    y = 1.78,
    pm1 = snowy(new T.MeshStandardMaterial({ color: '#7a4a2a', roughness: 0.8 }));
  for (const [x, z] of LINE) {
    const m = new T.Mesh(new T.CylinderGeometry(0.055, 0.075, 2.1, 9).translate(0, 0.95, 0), pm1);
    m.position.set(x, hAt(x, z), z);
    m.castShadow = true;
    ink(m);
    scene.add(m);
    solids.push(...[]);
  }
  const sag = u => y - 0.14 * sin(u * PI),
    pts1 = Array.from({ length: 17 }, (_, i) => V(ax + ((bx - ax) * i) / 16, sag(i / 16), az + ((bz - az) * i) / 16));
  scene.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts1), 24, 0.012, 5), new T.MeshStandardMaterial({ color: '#e8e2d2', roughness: 0.9 })));
  [
    [0.07, 0.48, quilt('#d8432f', '#f4e3c1', '#2f7db8', false)],
    [0.53, 0.93, quilt('#2a9d6f', '#f7f3ea', '#f2b61f', true)],
  ].forEach(([u0, u1, m]) => {
    const n = 9,
      c = new Cloth(
        n,
        n,
        m,
        (i, j, v) => {
          const u = u0 + ((u1 - u0) * i) / n;
          v.set(ax + (bx - ax) * u, sag(u) - (j / n) * 1.32, az + (bz - az) * u);
        },
        (i, j) => j === 0 && i % 3 === 0,
        { air: 0.45, gap: 0.05, turns: 4 },
      );
    wash1.push(c);
    scene.add(c.m);
    for (let i = 0; i <= 3; i++) {
      const u = u0 + ((u1 - u0) * i) / 3,
        g = new T.Mesh(new T.BoxGeometry(0.03, 0.12, 0.045), new T.MeshStandardMaterial({ color: '#f2b61f', roughness: 0.7 }));
      g.position.set(ax + (bx - ax) * u, sag(u), az + (bz - az) * u);
      scene.add(g);
    }
  });
}
// ---- words that pop up ---------------------------------------------------------------------------------------------------
const words = [];
function say(s, x, y, z, c) {
  const e = document.createElement('b');
  e.textContent = s;
  e.style.color = c;
  $('words').append(e);
  words.push({ e, p: V(x, y, z), t: 0 });
}
// ---- switches ------------------------------------------------------------------------------------------------------------
function apply() {
  const n = k => (on(k) ? 1 : 0);
  Object.assign(U.uF1.value, { x: n('light'), y: n('light'), z: n('warp'), w: n('cap') });
  Object.assign(U.uF2.value, { x: n('haze'), y: n('wear'), z: n('weave'), w: n('ice') });
  U.uF3.value.x = n('sparkle');
  U.uF3.value.y = n('wind');
  uShape.value = n('shapes');
  uFit.value = n('costume');
  for (const b of birds) if (b.act.ends && on('costume')) b.act.ends.forEach(c => c.reset());
  S.k.value.w = n('haze');
  uG.k.value.set(n('splat'), n('trails'), n('mess'), n('caustics'));
  uW.uWk.value.set(n('depth'), n('flow'), n('mirror'), 0);
  falls.u.value = n('flow');
  fire.now.visible = on('fire');
  fire.was.visible = !on('fire');
  air.visible = on('air');
  halos.forEach(h => (h.visible = on('glow')));
  for (const b of birds)
    if (b.cape) {
      b.cape.m.visible = on('cloth');
      b.stiff.visible = !on('cloth');
      if (on('cloth')) b.cape.reset();
    }
  flag.m.visible = on('cloth');
  oldFlag.visible = !on('cloth');
  sun.shadow.radius = on('light') ? 4 : 2;
  $('ba').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(after === !!i)));
  document.querySelectorAll('#list input').forEach(i => (i.checked = F[i.name]));
}
let hour = 'dusk';
function setHour(id) {
  hour = id;
  setTime(id, sun);
  sun.position.copy(sun.dir).multiplyScalar(30).add(sun.target.position);
  aimAir(S.sd.value);
  uAir.value = now.shaft;
  env(id);
  scene.environmentIntensity = id === 'night' ? 1.3 : 1;
  mats.glass.emissiveIntensity = 0.3 + now.lamp * 0.9;
  halos.forEach((h, i) => (h.material.opacity = (i === halos.length - 1 ? 0.5 : 0.42) * (0.35 + now.lamp)));
  $('hours').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.value === id)));
}
function reset() {
  for (const p of props) {
    Object.assign(p, { dead: false, hp: p.max, v: null, fall: undefined, wob: 0, loose: 0 });
    p.m.visible = true;
    p.m.position.set(p.x, p.y, p.z);
    p.m.rotation.set(0, p.a, 0);
    if (p.body) p.body.off = false;
  }
  birds.forEach((b, i) => {
    b.home = [CREW[i][2], CREW[i][3], CREW[i][4]];
    wash(b, b.home[0], b.home[1]);
    b.dir = 1;
  });
  for (const l of loose) l.clear();
  for (const q of [...boots.splice(0), ...hats.splice(0), ...shots.splice(0)]) scene.remove(q.m);
  shots = [];
  unhole();
  trails.clear();
  blood.clear();
  queue = null;
}
// ---- the loop --------------------------------------------------------------------------------------------------------------
const shapes = [];
let last = 0,
  acc = 0,
  frames = 0,
  pr = min(devicePixelRatio || 1, phone ? 1.75 : 2),
  slowT = 0;
function size() {
  R.setPixelRatio(pr);
  R.setSize(innerWidth, innerHeight, false);
  cam.aspect = innerWidth / innerHeight;
  uAsp.value = cam.aspect;
  uPx.value.set(innerWidth, innerHeight);
}
function tick(dt) {
  t += dt;
  U.uF3.value.z = t;
  S.k.value.z = t;
  if (queue) {
    queue.t -= dt;
    while (queue && queue.t <= 0) {
      if (!first || queue.fresh) queue.fresh = false;
      shoot();
      if (first && on('kick')) eye.k += W[gun].kick * 0.035;
      queue.t += W[gun].gap || 1;
      if (--queue.n <= 0 && !queue.held) queue = null;
    }
  }
  if (me.dash) dashTick(dt);
  place(dt);
  birds.forEach(b => birdTick(b, dt));
  propTick(dt);
  shotTick(dt);
  for (const l of loose) l.tick(dt, l === brass || l === shells ? b => b.clink++ < 2 && on('brass') && snd.clink(l === shells ? 0.55 : 1) : l === chunks ? null : null);
  sparks.tick(dt);
  tails.tick(dt);
  puffs(dt, drip);
  for (const q of [...boots]) {
    q.t += dt;
    if (random() < dt * 7 && q.t < 5) puff(q.m.position.x + r2() * 0.15, q.m.position.y + 0.25, q.m.position.z, r2() * 0.1, 0.7, r2() * 0.1, 0.16, 1.1, SMOKE[0], -0.3, 0.5);
    if (q.t > 10) scene.remove(q.m), boots.splice(boots.indexOf(q), 1);
  }
  for (const q of [...hats]) {
    q.t += dt;
    if (q.t > 0.75) {
      q.v -= 12 * dt;
      q.m.position.y = max(hAt(q.m.position.x, q.m.position.z) - 0.18, q.m.position.y + q.v * dt);
    } else q.m.position.y = q.y + sin(q.t * 9) * 0.02;
    if (q.t > 9) scene.remove(q.m), hats.splice(hats.indexOf(q), 1);
  }
  U.uFlash.value.w *= Math.exp(-22 * dt);
  // fire
  const fl = 0.75 + 0.25 * sin(t * 13) * sin(t * 7.3) + 0.12 * sin(t * 23);
  Object.assign(U.uFire.value, { x: FIRE[0], y: 0.75, z: FIRE[1], w: on('fire') ? fl * (0.9 + now.lamp * 1.5) : 0 });
  halos[halos.length - 1].scale.setScalar(3.2 + fl * 0.5);
  if (!on('fire')) fire.was.children.forEach((c, i) => c.scale.set(1 + 0.12 * sin(t * 9 + i), 1 + 0.2 * sin(t * 11 + i * 2), 1));
  else if (random() < dt * 13) sparks.add({ x: FIRE[0] + r2() * 0.2, y: 0.6, z: FIRE[1] + r2() * 0.2, vx: r2() * 0.4 + U.uF3.value.y * 0.6, vy: 3.4 + random() * 1.6, vz: r2() * 0.4, life: 0.5 + random() * 0.5, w: 0.02, c: '#ff9a3a', k: 1.6 });
  if (random() < dt * 5) puff(FIRE[0], 1.4, FIRE[1], 0.3 * U.uF3.value.y + r2() * 0.1, 1, r2() * 0.1, 0.32, 2.2, SMOKE[1], -0.15, 0.22);
  if (on('flow')) for (let i = 0; i < 2; i++) if (random() < dt * 30) puff(10.7 + r2() * 1, -0.25, -8.7 + r2() * 0.5, r2() * 0.7, 0.8 + random() * 0.9, 0.5 + r2() * 0.6, 0.35 + random() * 0.4, 1 + random() * 0.6, ICY[0], 0.6, 0.22);
  if (random() < dt * (on('wind') ? 9 : 3)) puff(-9 + random() * 14, 2 + random() * 4, r2() * 7, 0.5 + U.uF3.value.y * 1.1, -0.5, r2() * 0.3, 0.05, 6, ICY[2], 0, 0.85);
  // cloth last, once everybody is where they are going to be
  for (const b of [...birds, me]) {
    b.k.p.g.updateMatrixWorld(true);
    b.act.tick(dt, t, on);
    b.k.p.g.updateMatrixWorld(true);
  }
  const fit = on('costume');
  shapes.length = 0;
  for (const b of [...birds, me]) if (!b.k.hidden) shapes.push((b.shape = shapeOf(b.k, b.shape)));
  if (on('cloth')) {
    for (const b of birds)
      if (b.cape) {
        b.cape.m.visible = !b.k.hidden;
        if (b.k.hidden) continue;
        b.cape.around();
        b.cape.bodies = fit ? [b.shape] : null;
        b.cape.tick(dt, t);
      }
    flag.tick(dt, t);
    for (const c of wash1) (c.bodies = shapes), c.tick(dt, t);
  }
  if (fit)
    for (const b of birds)
      if (b.act.ends && !b.k.hidden)
        for (const c of b.act.ends) {
          c.bodies = [b.shape];
          c.tick(dt, t);
        }
  if (!on('cloth')) oldFlag.rotation.y = sin(t * 2.3) * 0.16;
}
function frame(ms) {
  requestAnimationFrame(frame);
  const real = min(0.1, (ms - last) / 1000 || 0.016);
  last = ms;
  hold = max(0, hold - real);
  const dt = min(real, 0.05) * (slowmo ? 0.2 : 1) * (hold > 0 ? 0.04 : 1);
  draw(dt, real);
  acc += real;
  if (++frames && acc > 0.5) {
    fps = frames / acc;
    $('fps').textContent = Math.round(fps) + ' fps';
    // a phone that cannot keep up gets fewer pixels before it gets fewer effects
    slowT = fps < 42 && !document.hidden ? slowT + acc : 0;
    if (slowT > 2 && pr > 1) (pr = max(1, pr - 0.25)), size(), (slowT = 0), (cloths.ease = 0.6);
    acc = frames = 0;
  }
}
export function draw(dt, real = dt) {
  tick(dt);
  look(real);
  me.fl -= dt;
  const lit = me.fl > 0;
  flash.visible = lit && on('flash');
  oldFlash.visible = lit && !on('flash') && !first;
  if (lit) {
    const p = muzzle(B),
      g = first ? held[gun] : kickG;
    for (const f of [flash, oldFlash]) {
      f.position.copy(p);
      const z = f.rotation.z;
      g.getWorldQuaternion(f.quaternion);
      f.rotateZ(flashM.uniforms.s.value);
      f.scale.setScalar((W[gun].size || 1) * (first ? 0.42 : 0.95) * (f === flash ? 0.7 + 0.5 * (me.fl / me.fl0) : 0.7));
    }
    flashM.uniforms.a.value = 0.35 + 0.65 * (me.fl / me.fl0);
  }
  for (const w of [...words]) {
    w.t += real;
    A.copy(w.p).project(cam);
    w.e.style.transform = `translate(-50%,-50%) translate(${(A.x * 0.5 + 0.5) * innerWidth}px,${(0.5 - A.y * 0.5) * innerHeight - w.t * 26}px) scale(${min(1, w.t * 9)})`;
    w.e.style.opacity = min(1, (1.3 - w.t) * 3);
    if (w.t > 1.3 || A.z > 1) w.e.remove(), words.splice(words.indexOf(w), 1);
  }
  gather();
  trails.draw(R);
  blood.draw(R);
  dome.position.copy(cam.position);
  R.render(scene, cam);
}
// ---- fingers and keys --------------------------------------------------------------------------------------------------------
const view = $('view');
let ptr = null;
function target(x, y) {
  C.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2, 0.5).unproject(cam);
  const d = C.clone().sub(cam.position).normalize(),
    o = cam.position.clone();
  if (!first) o.addScaledVector(d, max(0, (cam.position.z - me.z - 0.6) / max(0.2, -d.z)) * (d.z < -0.2 && cam.position.z > me.z ? 1 : 0));
  const h = cast(o, d, 90);
  if (h.bird && !h.bird.rag) h.p.addScaledVector(d, 0.2);
  return h.p;
}
function fire1(x, y, held) {
  if (me.dash || (queue && !queue.held)) return;
  aim.copy(target(x, y));
  if (gun === 'sniper' || gun === 'shotgun' || gun === 'bazooka' || gun === 'harpoon' || gun === 'mackerel') {
    if (t - (me.lastT ?? -9) < 0.42) return;
    me.lastT = t;
  }
  queue = { n: W[gun].n, t: 0, held };
  $('hint').classList.add('off');
}
view.addEventListener('pointerdown', e => {
  wake();
  if (ptr) return;
  view.setPointerCapture(e.pointerId);
  ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, far: false };
  ptr.timer = setTimeout(() => {
    if (ptr && !ptr.far && W[gun].gap) (ptr.auto = true), fire1(ptr.x, ptr.y, true);
  }, 240);
});
view.addEventListener('pointermove', e => {
  if (!ptr || e.pointerId !== ptr.id) return;
  const dx = e.clientX - ptr.x,
    dy = e.clientY - ptr.y;
  ptr.x = e.clientX;
  ptr.y = e.clientY;
  if (ptr.auto) return void aim.copy(target(ptr.x, ptr.y));
  if (hypot(ptr.x - ptr.x0, ptr.y - ptr.y0) > 9) ptr.far = true;
  if (!ptr.far) return;
  if (first) (eye.yaw += dx * 0.0042), (eye.pitch = max(-0.7, min(0.6, eye.pitch + dy * 0.0036)));
  else (orbit.az -= dx * 0.006), (orbit.el = max(0.04, min(1.15, orbit.el + dy * 0.004)));
});
const lift = e => {
  if (!ptr || e.pointerId !== ptr.id) return;
  clearTimeout(ptr.timer);
  if (ptr.auto) queue = null;
  else if (!ptr.far && e.type === 'pointerup') fire1(e.clientX, e.clientY, false);
  ptr = null;
};
view.addEventListener('pointerup', lift);
view.addEventListener('pointercancel', lift);
view.addEventListener('wheel', e => (e.preventDefault(), (orbit.d = max(3.4, min(17, orbit.d * (1 + e.deltaY * 0.001))))), { passive: false });
const press = (id, f) => ($(id).onclick = () => (wake(), f()));
$('guns').innerHTML = Object.entries(W)
  .map(([k, w]) => `<button value="${k}" aria-pressed="${k === gun}">${w.name}</button>`)
  .join('');
$('guns').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  gun = b.value;
  queue = null;
  for (const g in guns) guns[g].visible = g === gun;
  $('guns').querySelectorAll('button').forEach(q => q.setAttribute('aria-pressed', String(q === b)));
  b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm ? 'auto' : 'smooth' });
};
for (const g in guns) guns[g].visible = g === gun;
$('hours').onclick = e => e.target.value && setHour(e.target.value);
$('ba').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  after = b.value === 'after';
  apply();
};
$('list').innerHTML = LIST.map(([g, L]) => `<fieldset><legend>${g}</legend>${L.map(([k, n]) => `<label><span>${n}</span><input type="checkbox" role="switch" name="${k}" id="sw-${k}"></label>`).join('')}</fieldset>`).join('');
$('list').onchange = e => {
  F[e.target.name] = e.target.checked;
  after = true;
  try {
    localStorage.setItem('testburg-on', JSON.stringify(F));
  } catch {}
  apply();
};
const every = v => {
  for (const k of ALL) F[k] = v && k !== 'mirror';
  after = true;
  try {
    localStorage.setItem('testburg-on', JSON.stringify(F));
  } catch {}
  apply();
};
press('allOn', () => every(true));
press('allOff', () => every(false));
const sheet = o => {
  $('sheet').hidden = !o;
  $('bUp').setAttribute('aria-expanded', String(o));
};
press('bUp', () => sheet($('sheet').hidden));
press('close', () => sheet(false));
press('bView', () => {
  first = !first;
  if (first) eye.yaw = PI;
  $('bView').textContent = first ? 'Town view' : 'First person';
});
press('bSlow', () => {
  audio.slow = slowmo = !slowmo;
  $('bSlow').setAttribute('aria-pressed', String(slowmo));
});
press('bReset', reset);
press('bToss', () => {
  for (const b of birds) {
    if (b.st === 'gone' || b.st === 'up') continue;
    const d = V(r2(), 0, r2() - 0.3).normalize();
    b.last = { d, h: random(), side: r2(), w: W.shotgun };
    if (b.rag) {
      b.rag.push(d.x * 5, 6 + random() * 3, d.z * 5, random(), r2());
      b.t = min(b.t, 1);
      continue;
    }
    b.wake = true;
    limp(b, d, 4.5, 7 + random() * 2.5, random(), r2());
    if (b.old) b.old.vy = 7;
  }
  snd.squeal();
});
press('bSnd', () => {
  audio.on = !audio.on;
  $('bSnd').setAttribute('aria-pressed', String(audio.on));
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') sheet(false);
  const n = +e.key;
  if (n >= 1 && n <= 8 && e.target.tagName !== 'INPUT') $('guns').children[n - 1].click();
});
addEventListener('resize', size);
// ---- go ---------------------------------------------------------------------------------------------------------------------
async function start() {
  furnish();
  for (const b of birds) if (b.look.x === 'cape') b.k.p.g.updateMatrixWorld(true), b.k.pose(0, 0.01), b.k.p.g.updateMatrixWorld(true), capeOn(b);
  let n = 0;
  const L = [...jobs, document.fonts.load('40px Bagel'), document.fonts.load('700 16px Archivo')];
  await Promise.all(L.map(j => Promise.resolve(j).catch(() => {}).then(() => ($('bar').style.width = (++n / L.length) * 100 + '%'))));
  paintSign();
  scene.traverse(o => o.isMesh && o.castShadow && !o.isInk && !o.isInstancedMesh && o.geometry.attributes.position.count > 8 && o !== flag.m && !birds.some(b => b.cape?.m === o) && solidsM.push(o));
  size();
  setHour(hour);
  apply();
  // old trails, so the snow has been walked on
  for (let i = 0; i < 46; i++) trails.add(-4 + i * 0.19, 3 + 0.5 * sin((-4 + i * 0.19) * 0.7), 0.27, 0, [1, 1, 1], 0.5);
  draw(0.016);
  $('load').hidden = true;
  requestAnimationFrame(frame);
}
start().catch(e => {
  $('load').textContent = 'Testburg could not start: ' + e.message;
  console.error(e);
});
// for the tests, and for whoever builds on this
window.testburg = { birds, props, me, F, U, tick, girth, front, cloths, wash1, cam, T, shoot: (w, x, y, z) => ([...$('guns').children].find(b => b.value === w).click(), (aim = V(x, y, z)), (queue = { n: W[w].n, t: 0 })), set: (k, v) => ((F[k] = v), apply()), hour: setHour, first: v => (first = v), after: v => ((after = v), apply()), step: (s, n = 1) => { while (--n > 0) { tick(s); me.fl -= s; if (n % 8 === 0) trails.draw(R), blood.draw(R); } draw(s); return view.toDataURL('image/jpeg', 0.9); }, orbit, eye, reset, slow: v => (slowmo = v), info: () => ({ ...R.info.render, pr, fps }), brass };
