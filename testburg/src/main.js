import * as T from 'three';
import { U, uPx, snowy, woven, ink } from './look.js';
import { scene, deck, cam, hAt, norm, puff, puffs, uPt, uShape, uLean, smog, clearAir, uAsp, trails, blood, shoreX, SEA, POND, onIce } from './world.js';
import { setTime, aimTime, S, now, dome, uSt } from './sky.js';
import { Gait } from './gait.js';
import { aiming, ease as aimEase, behind, zoomFirst, slow as slowTurn, sight, flip, away as aimAway } from './shoulder.js';
import * as throws from './throws.js';
import * as grips from './grips.js';
import * as lane from './lane.js';
import * as heavy from './heavy.js';
import * as roof from './roof.js';
import * as fight from './fight.js';
import { route, SOULS, choose, steer, flee, events, blocked, turn } from './life.js';
import { sky, setWeather, weatherTick } from './weather.js';
import { perf, costs } from './perf.js';
import { Pace } from './pace.js';
import { takeHit, hitTick, hitPose, tier } from './hits.js';
import { HATS, FACES, SCARVES, GEAR, SHOES, EMOTES } from './game/config.js';
import FEATURES from '../features.json';
import RESULTS from '../results.json';
import BUDGET from '../budget.json';
import { store, steps, did, faults, onFault, said, judge, pack, unpack } from './note.js';
import { version } from '../package.json';
import { uG, uW, water, falls, fire, FIRE, halos, halo, air, uAir, aimAir, props, trees, furnish, paintSign, mats, V, lamps } from './town.js';
import { lens, lean, stand as standBack, off as noLens, develop, choose as develops } from './lens.js';
import { Ragdoll, crowd } from './ragdoll.js';
import { Cloth, cloths, shapeOf } from './cloth.js';
import { shape, bearing } from './bodies.js';
import { Sway, MOVES } from './sway.js';
import { Actor } from './actor.js';
import { solids, box, drum } from './solids.js';
import { brass, shells, chunks, lumps, shards, fish, loose, sparks, tails, spark, hole, unhole, marksOf } from './fx.js';
import { snd, wake, audio, hum } from './sound.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { range } from './range.js';
import { gather, stand, quality } from './game/batch.js';
import { jobs } from './game/assets.js';
import { Penguin, wrapAng, girth, front } from './game/penguin.js';
import { GUNS, HOLD, MUZZLE, paint, M as KM, DEBRIS, rocketG } from './game/brawl-kit.js';
const join = L => mergeGeometries(L.map(g => ((g = g.index ? g.toNonIndexed() : g), Object.keys(g.attributes).forEach(k => ['position', 'normal', 'color'].includes(k) || g.deleteAttribute(k)), g)));
const { sin, cos, PI, min, max, abs, hypot, atan2, random, round } = Math,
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
// the light that comes from the whole sky, one picture of it for each time of day
function env(id) {
  if (!envs[id]) {
    const d = dome.clone();
    envS.add(d);
    envs[id] = pm.fromScene(envS, 0.02, 1, 400).texture;
    envS.remove(d);
  }
  return envs[id];
}
// ---- what can be switched ----------------------------------------------------------------------------------------------
// features.json says what each part is, and how far it has come: testing, trial, approved, live. This list is drawn from it.
const NEW = FEATURES.features.filter(f => f.status === 'testing');
const LIST = [['Testing now', NEW], ...FEATURES.groups.map(g => [g, FEATURES.features.filter(f => f.group === g && f.status !== 'testing')])];
const LAST = max(...FEATURES.features.filter(f => f.status === 'trial').map(f => f.since));
const TAG = f => (f.status === 'testing' ? '<b class="tag">New</b>' : f.status === 'approved' ? '<b class="tag ok">Approved</b>' : f.status === 'live' ? '<b class="tag ok">In the game</b>' : f.since === LAST ? '<b class="tag">Still testing</b>' : '');
const COUNT = `${NEW.length} new part${NEW.length === 1 ? '' : 's'}`;
const ALL = FEATURES.features.map(f => f.key),
  F = Object.fromEntries(FEATURES.features.map(f => [f.key, !f.off]));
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
  [6, { h: 'frog', p: 'solid', f: 0 }, 2.9, 0.9, -0.4],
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
    { air: 0.7, gap: 0.05, back: true, turns: 6, fall: 13 },
  );
  scene.add(b.cape.m);
  b.cape.around = () => {
    b.cape.balls = on('costume') ? [] : [[0, 0.32, 0, 0.42], [0, 0.6, 0, 0.4], [0, 0.88, 0, 0.29]].map(([x, y, z, r]) => (A.set(x, y, z).applyMatrix4(p.torso.matrixWorld), [A.x, A.y, A.z, r]));
    b.cape.back = b.cape.collar = on('costume');
  };
}
// Puts a penguin together in these clothes. Called again whenever it changes them.
function build(b, ci, look) {
  const k = new Penguin(ci, look);
  b.k = k;
  b.look = look;
  b.act = new Actor(k, look, ci);
  b.gait = new Gait(k, (f, v, ice) => {
    // a foot has come down
    if (!ice && on('trails')) trails.add(f.x, f.z, 0.25, PI / 2 - f.yaw, [1, 1, 1], 0.6, -1, 0.56);
    if (!ice && v > 1.2) for (let n = 0; n < 3; n++) puff(f.x, hAt(f.x, f.z) + 0.04, f.z, r2() * 0.6, 0.5 + random() * 0.8, r2() * 0.6, 0.07, 0.4, ICY[0]);
    if (on('town')) snd.step(near(f.x, f.z) * min(1, 0.4 + v * 0.5), ice);
  });
  shape(b, on('bodies'));
  b.sway = new Sway(k, look);
}
CREW.forEach(([ci, look, x, z, yaw], i) => {
  const b = { i, ci, x, z, yaw, home: [x, z, yaw], hp: 100, st: 'stand', t: 0, vx: 0, vz: 0, fx: 0, fz: 0, fvx: 0, fvz: 0, bleed: 0, run: i === 4, soul: SOULS[i] };
  build(b, ci, look);
  Object.assign(b.k, { x, z, yaw, face: yaw });
  birds.push(b);
  b.rod = rodOf(b.k.p.g);
});
// New clothes on the same penguin, in the middle of whatever it is doing
function dress(b, look) {
  if (b.rag || b.st !== 'stand') return false;
  const o = b.k,
    { x, y, z, yaw, seed, hidden } = o;
  for (const c of [b.cape, ...(b.act.ends || [])]) {
    if (!c) continue;
    scene.remove(c.m);
    c.g.dispose();
    if (c === b.cape) c.m.material.dispose();
    cloths.splice(cloths.indexOf(c), 1);
  }
  b.sway.drop();
  b.cape = b.stiff = null;
  b.shape = undefined;
  o.dispose();
  build(b, b.ci, look);
  Object.assign(b.k, { x, y, z, yaw, face: yaw, seed });
  b.k.pose(t, 0.01);
  b.k.p.g.updateMatrixWorld(true);
  b.gait.reset();
  if (look.x === 'cape') {
    capeOn(b);
    b.cape.m.visible = on('cloth');
    b.stiff.visible = !on('cloth');
  }
  if (hidden) b.k.show(false);
  return true;
}
const WARDROBE = { h: HATS, e: FACES, p: SCARVES, x: GEAR, sh: SHOES };
const luck = () => {
  const o = { p: pick(SCARVES)[0], h: random() < 0.88 ? pick(HATS)[0] : 'none' };
  if (random() < 0.45) o.e = pick(FACES)[0];
  if (random() < 0.55) o.x = pick(GEAR)[0];
  if (random() < 0.45) o.sh = pick(SHOES)[0];
  if (random() < 0.7) o.f = 0;
  return o;
};
// The one thing each of them is never seen without. Color and this stay, the rest is up for grabs
const SIGN = ['x', 'h', 'h', 'h', 'h', 'h'];
const own = b => {
  const o = luck(),
    mine = CREW[b.i][1],
    s = SIGN[b.i];
  o[s] = mine[s];
  if (mine.f === 0) o.f = 0;
  else delete o.f;
  return o;
};
function restyle(b, look = on('own') ? own(b) : luck()) {
  // a twirl, a puff of snow, and it comes out in something else
  if (b.st !== 'stand' || b.rag) return;
  const at = b.k.p.g.position;
  if (!dress(b, look)) return;
  for (let i = 0; i < 22; i++) puff(at.x + r2() * 0.4, at.y + random() * 1.4, at.z + r2() * 0.4, r2() * 1.8, 0.6 + random() * 1.6, r2() * 1.8, 0.2 + random() * 0.2, 0.7, i % 3 ? ICY[0] : pick(PARTY), 1.5);
  takeHit(b, V(1, 0, 0), 0.5, 0.5, 'twirl');
  b.hitR.special = false;
  b.k.dizzy = 0;
  if (on('town')) snd.pop(near(b.x, b.z));
}
// how loud something over there is from here
function near(x, z) {
  return min(1, 3.2 / (1 + hypot(lens.eye.x - x, lens.eye.y - 1, lens.eye.z - z)));
}
function rodOf(g) {
  const o = new T.Group(),
    m = new T.Mesh(new T.CylinderGeometry(0.008, 0.02, 1.9, 6).translate(0, 0.95, 0).rotateX(0.95), new T.MeshStandardMaterial({ color: '#8f5b31', roughness: 0.7 })),
    l = new T.Line(new T.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, -1, 0)]), new T.LineBasicMaterial({ color: '#f7f3ea' })),
    f = new T.Mesh(new T.SphereGeometry(0.055, 10, 8), new T.MeshStandardMaterial({ color: '#e0302a', roughness: 0.4 }));
  o.add(m, l, f);
  o.m = m;
  o.l = l;
  o.f = f;
  o.visible = false;
  m.castShadow = true;
  scene.add(o);
  return o;
}
const me = { k: new Penguin(5, { h: 'trapper', p: 'check', f: 0 }), x: 0.7, z: 5.1, yaw: PI, rec: 0, fl: 0, sw: 9, dash: 0 };
me.k.x = me.x;
me.k.z = me.z;
me.k.yaw = me.k.face = PI;
me.act = new Actor(me.k, { p: 'check' }, 5);
me.gait = new Gait(me.k, (f, v, ice) => {
  if (!ice && on('trails')) trails.add(f.x, f.z, 0.25, PI / 2 - f.yaw, [1, 1, 1], 0.6, -1, 0.56);
  if (v > 0.5 && on('town')) snd.step(0.5, ice);
});
const hand = new T.Group(),
  kickG = new T.Group();
hand.add(kickG);
me.k.p.g.add(hand);
const guns = {},
  held = {};
const viewGun = new T.Group();
scene.add(viewGun);
// two small mends to the game's own models: the sniper is held clear of the belly, and the bazooka's sight gets a bracket
const brick = (c, w, h, d, x, y, z, r = 0.02) => paint(new RoundedBoxGeometry(w, h, d, 3, r).translate(x, y, z), c);
HOLD.sniper = [HOLD.sniper[0], HOLD.sniper[1], HOLD.sniper[2] + 0.2];
HOLD.snowball = [-0.62, 0.6, 0.4];
const MODEL = { ...GUNS, snowball: paint(new T.IcosahedronGeometry(0.13, 2), '#f4f9fe'), bazooka: join([GUNS.bazooka.clone(), brick('#30373d', 0.13, 0.05, 0.1, -0.12, 0.1, 0.18)]) };
for (const w of ['snowball', 'shotgun', 'rifle', 'minigun', 'sniper', 'bazooka', 'flame', 'harpoon', 'mackerel']) {
  const o = (guns[w] = stand(MODEL[w], KM.steel, { cast: true }));
  o.scale.setScalar(1.22);
  kickG.add(o);
  if (w === 'minigun') me.barrels = stand(GUNS.barrels, KM.steel, { cast: true }), o.add(me.barrels);
  const h = (held[w] = new T.Mesh(MODEL[w], KM.steel));
  if (w === 'minigun') h.add((me.barrels2 = new T.Mesh(GUNS.barrels, KM.steel)));
  ink(h);
  h.visible = false;
  viewGun.add(h);
}
grips.make(kickG, me.k.p.torso);
scene.add(grips.HELD.flame.hose);
const inSight = grips.sight(viewGun, me.k.p.fl.map(f => f.geo?.hi || f.geo || f.geometry), me.k.p.fl[0].mat || me.k.p.fl[0].material);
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
  snowball: { name: 'Snowball', n: 1, gap: 0, kick: 0 },
  shotgun: { hit: 0.16, name: 'Shotgun', n: 1, gap: 0, dmg: 17, pel: 9, spread: 0.075, kick: 1.25, jolt: 0.42, push: 2.1, fl: 0.09, size: 1.5, shell: 1 },
  rifle: { hit: 0.42, name: 'Rifle', n: 6, gap: 0.095, dmg: 24, pel: 1, spread: 0.014, kick: 0.42, jolt: 0.07, push: 2.2, fl: 0.05, size: 0.85 },
  minigun: { hit: 0.2, name: 'Minigun', n: 30, gap: 0.05, dmg: 9, pel: 1, spread: 0.045, kick: 0.3, jolt: 0.06, push: 1.3, fl: 0.045, size: 1 },
  sniper: { hit: 1, name: 'Sniper', n: 1, gap: 0, dmg: 220, pel: 1, spread: 0, kick: 1.6, jolt: 0.36, push: 8, fl: 0.1, size: 1.35, slowTail: 1 },
  bazooka: { name: 'Bazooka', n: 1, gap: 0, kick: 1.4, jolt: 0.3, fl: 0.1, size: 1.6 },
  flame: { name: 'Flamer', n: 26, gap: 0.05, kick: 0.12, jolt: 0.015 },
  harpoon: { name: 'Harpoon', n: 1, gap: 0, kick: 0.9, jolt: 0.12 },
  mackerel: { name: 'Mackerel', n: 1, gap: 0 },
};
const SMOKE = ['#dfe6ec', '#aab4bd', '#5b636b'].map(c => new T.Color(c)),
  HOT = ['#fff0a8', '#ffb52b', '#ff7a1c', '#e8411c'].map(c => new T.Color(c)),
  RED = ['#d0121b', '#a50d16', '#e8303a'].map(c => new T.Color(c)),
  ICY = ['#eaf6ff', '#cfe9fb', '#ffffff'].map(c => new T.Color(c)),
  PARTY = ['#ff5fa8', '#ffd83d', '#3fc7f0', '#5fd36a', '#b25be8', '#ff8a2f'].map(c => new T.Color(c)),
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
  if (L?.object.roof) (best.roof = true), (best.mat = 'snow');
  for (const b of birds) {
    if (b.st === 'gone') continue;
    const S1 = b.rag
      ? b.rag.P.slice(0, 3).map((p, i) => [p.x, p.y, p.z, [0.34, 0.3, 0.27][i], [0.2, 0.6, 1][i]])
      : b.k.lie > 0.5 && on('glide')
      ? [-0.32, 0, 0.36].map(y => [b.k.p.g.position.x + sin(b.k.yaw) * y, b.k.p.g.position.y + 0.3, b.k.p.g.position.z + cos(b.k.yaw) * y, 0.31, 0.5]) // on its belly: low, so what was aimed at its chest goes over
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
  return v.set(0, 0.05, on('grips') ? grips.muzzle(gun) : (MUZZLE[gun] || 0.9) * 1.22).applyMatrix4(kickG.matrixWorld);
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
  const w = me.load ? Object.assign(Object.create(W[gun]), me.load) : W[gun];
  me.up = 1;
  me.shotAt = t;
  me.yaw = atan2(aim.x - me.x, aim.z - me.z);
  if (gun === 'mackerel') return slap();
  me.pitch = level(aim);
  const eye = first ? cam.position.clone() : V(me.x, 1.02 + hAt(me.x, me.z), me.z),
    dir = aim.clone().sub(eye).normalize();
  place(0);
  const mz = muzzle();
  me.rec = w.kick * (on('kick') ? 1 : 0.5);
  me.recV = 0;
  me.twist = r2() * w.kick;
  jolt(w.jolt);
  if (gun === 'flame') return spray(mz, dir, w);
  if (snd[gun]) snd[gun]();
  if (navigator.vibrate && !rehearsal && navigator.userActivation?.hasBeenActive !== false && w.jolt > 0.2) navigator.vibrate(25);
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
    shots.push({ kind: gun, m, p: mz.clone(), d: aim.clone().sub(mz).normalize(), t: 0, v: gun === 'bazooka' ? 15 : 24, ...(me.load && { g: throws.LOB[gun], vel: throws.arc(mz, aim, w, { g: throws.LOB[gun] }), w }) });
    if (gun === 'bazooka') for (let i = 0; i < 18; i++) puff(me.x - dir.x * 0.9, 1, me.z - dir.z * 0.9, -dir.x * (3 + random() * 6) + r2(), random(), -dir.z * (3 + random() * 6) + r2(), 0.5, 0.6, i % 3 ? pick(SMOKE) : pick(HOT), 0, 0.8);
    return;
  }
  if (gun === 'minigun') me.spin = 34;
  if (!rehearsal) setTimeout(() => eject(w.shell), w.shell ? 260 : gun === 'sniper' ? 300 : 0);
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
    if (w.through && hit.bird) land(cast(hit.p.clone().addScaledVector(d, 0.8), d), d, w); // a perfect one goes on through
    if (on('cloth')) for (const c of cloths) c.poke(eye, d, 3.4);
  }
  scare(V(me.x, 1, me.z), 0.8);
  // the shot itself makes them jump, before anybody is hit
  for (const b of birds) if (!b.rag && b.st === 'stand' && random() < 0.5) b.act.look(V(me.x, 1, me.z), 1, 0.45);
}
// ---- a bullet arrives -------------------------------------------------------------------------------------------------------
function land(hit, d, w) {
  const { p, n, mat } = hit;
  if (mat === 'sky') return;
  if (hit.bird) return hurt(hit.bird, w.dmg, d, hit, w);
  if (hit.roof) return roofed(hit, d, w.push);
  if (hit.prop) return heavy.hit(hit.prop, d, w.push * (w.pel > 1 ? 1.7 : 4.5), p), damage(hit.prop, 1, d, p, n);
  surface(mat, p, n, d);
}
// into the snow on the cabin
function roofed(hit, d, f, r = 0.2 + f * 0.02, add = 0) {
  const { p } = hit;
  snd.snow();
  for (let i = 0; i < 9; i++) puff(p.x, p.y + 0.03, p.z, r2() * 1.4 - d.x, 1 + random() * 2.4, r2() * 1.4 - d.z, 0.1 + random() * 0.16, 0.5, pick(ICY));
  for (let i = 0; i < 3; i++) lumps.add(p.x, p.y, p.z, r2() * 1.6 - d.x, 1 + random() * 1.6, r2() * 1.6 - d.z, 0.3 + random() * 0.3, 4, ICY[0]);
  if (roof.punch(p, r, f, add) > 6) snd.thud(0.6 * near(p.x, p.z)), jolt(0.1);
}
// a lump of it has come down: on the ground, or on somebody
function slabbed(x, y, z, h) {
  if (random() < 0.4) snd.snow();
  if (random() < 0.25) snd.thud(0.5 * near(x, z));
  if (on('trails') && random() < 0.4) trails.add(x, z, 0.3, 0, [1, 1, 1], 0.5);
  for (let i = 0; i < 5; i++) puff(x + r2() * 0.2, y + 0.1, z + r2() * 0.2, r2() * 2.2, 0.5 + random() * 1.3, r2() * 2.2, 0.2 + random() * 0.2, 0.7, ICY[0], 0, 0.8);
  for (let i = 0; i < 3; i++) lumps.add(x, y + 0.1, z, r2() * 2, 0.8 + random() * 1.6, r2() * 2, 0.3 + random() * 0.4, 5, ICY[0]);
  if (h < 0.05) return;
  for (const b of birds)
    if (b.st === 'stand' && !b.rag && !b.k.hidden && hypot(b.x - x, b.z - z) < 0.5) {
      b.wake = true;
      b.plan = null;
      b.last = { d: V(0, 0, 1), h: 1, side: r2(), w: W.shotgun };
      limp(b, V(r2(), 0, 1).normalize(), 1.2, 0.2, 1, r2());
      say(pick(['Buried!', 'Avalanche!', 'Look out below!']), x, 1.9, z, '#9fe8ff');
    }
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
  if (at && p.mat !== 'ball') surface(p.mat === 'barrel' ? 'wood' : p.mat, at, nrm, d, p);
  if (!on('smash')) return;
  p.hp -= n;
  p.wob = 1;
  if (p.man) lane.touched(p);
  p.wd = [d.x, d.z];
  if (p.kind === 'sign' && p.hp <= p.max * 0.6) p.loose = 1; // one chain gives way first
  if (p.hp <= 0) smash(p, d);
}
function smash(p, d, big = 1) {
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
  p.back = 0;
  if (heavy.live(p)) heavy.gone(p);
  if (p.kind === 'ball') snd.pop(1), say('Pop!', p.m.position.x, p.m.position.y + 0.9, p.m.position.z, '#ffd83d');
  const folds = p.kind === 'board' && on('popup');
  p.m.visible = folds;
  if (p.body) p.body.off = true;
  unhole(p);
  if (p.man) lane.burst(p, d, (me.load?.push || W[gun]?.push || 3) * (me.load?.best ? 1.3 : 1));
  const { x, z } = p.m.position,
    y = p.m.position.y + (['window', 'sign'].includes(p.name) || p.kind.startsWith('snowh') ? 0 : 0.4);
  const L = p.mat === 'ice' || p.mat === 'glass' ? shards : p.mat === 'snow' ? lumps : chunks;
  p.mat === 'glass' ? snd.glass() : p.mat === 'snow' ? snd.snow() : p.mat === 'ice' ? (snd.ice(), snd.smash()) : snd.smash();
  const n = folds ? 3 : p.man ? 5 : p.mat === 'glass' ? 18 : p.kind === 'ice' ? 22 : 13;
  for (let i = 0; i < n; i++) L.add(x + r2() * p.r * 0.7, y + r2() * 0.35, z + r2() * p.r * 0.6, d.x * (2 + random() * 3) * big + r2() * 2.4, 1.6 + random() * 3.6 * big, d.z * (2 + random() * 3) * big + r2() * 2.4, 0.7 + random() * 1.3, 14 + random() * 8, pick(p.chips));
  for (let i = 0; i < 8; i++) puff(x + r2() * 0.4, y, z + r2() * 0.4, r2() * 1.5, random() * 1.6, r2() * 1.5, 0.35, 0.6, p.mat === 'wood' ? new T.Color('#c9b08e') : ICY[0], 0, 0.5);
  if (p.kind === 'fish') {
    for (let i = 0; i < 12; i++) fish.add(x, 0.8, z, r2() * 3 + d.x * 2, 4 + random() * 4, r2() * 3 + d.z * 2, 1, 26);
    say('Herring!', x, 1.7, z, '#ffd83d');
  }
  if (p.kind === 'snowhead') say(p.man?.lane ? `Headshot! ${round(hypot(x - me.x, z - me.z))} m` : 'Headshot!', x, y + 0.6, z, '#ffd83d');
  if (p.kind === 'glass') halos[0].material.opacity *= 0.5;
  // whatever stood on it comes down
  for (const q of props) if (!q.dead && q !== p && !['glass', 'sign'].includes(q.kind) && q.m.position.y > p.m.position.y + 0.2 && q.man === p.man && !heavy.live(q) && hypot(q.x - p.x, q.z - p.z) < 0.75) q.fall = 0;
}
// one thing whole again, as it stood
function mend(p) {
  Object.assign(p, { dead: false, hp: p.max, v: null, fall: undefined, fell: false, wob: 0, loose: 0 });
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
  p.s0 ??= p.m.scale.x;
  p.pop = 0;
  if (p.kind === 'glass') skySet(skyT);
  for (let i = 0; i < 10; i++) puff(p.x + r2() * 0.4, p.y + random() * 0.8, p.z + r2() * 0.4, r2(), 0.8 + random(), r2(), 0.22, 0.5, ICY[0]);
}
function propTick(dt) {
  for (const p of props) {
    if (p.dead && p.kind === 'board' && on('popup')) {
      p.back += dt;
      p.m.rotation.order = 'YXZ';
      p.m.rotation.x = -lane.fold(p.back);
      if (p.back > lane.BACK + 0.2) (p.dead = false), (p.hp = p.max), (p.m.visible = on('far'));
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
    if (p.pop !== undefined) {
      p.pop += dt / 0.35;
      const u = min(1, p.pop);
      p.m.scale.setScalar(p.s0 * (1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2));
      if (u >= 1) p.pop = undefined;
    }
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
const k0 = b => b.k.moodT > 0 && b.k.calm();
function hurt(b, n, d, hit, w) {
  const p = hit.p,
    h = hit.h;
  fight.hit(b, w.from || me);
  bleed(p, d, w.pel > 1 ? 4 : gun === 'minigun' ? 4 : 9, w.slowTail ? 1.7 : 1);
  snd.splat();
  if (b.rag) {
    b.rag.sv -= w.push * 0.5;
    b.rag.push(d.x * w.push * 1.3, 1.1 + w.push * 0.12, d.z * w.push * 1.3, h, hit.side * 0.5);
    return;
  }
  if (b.st === 'gone' || b.st === 'up') return;
  b.last = { d: d.clone(), h, side: hit.side, w };
  const k = on('kick') ? 1 : 0.25;
  k0(b);
  b.fvx += d.x * w.push * 1.7 * k;
  b.fvz += d.z * w.push * 1.7 * k;
  b.tw = (b.tw || 0) + hit.side * 0.22 * k * (h > 0.4 ? 1 : 0.3);
  b.k.bonk(on('squash') ? 0.8 + w.push * 0.5 : 3);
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
    die(b, w.by || gun);
  } else if (on('hits')) takeHit(b, d, h, w.hit || 0.4);
}
function feathers(x, y, z, n) {
  while (n--) puff(x + r2() * 0.3, y + r2() * 0.3, z + r2() * 0.3, r2() * 3.4, 1 + random() * 2.6, r2() * 3.4, 0.15, on('shapes') ? 2.6 : 1.7, pick(DOWN), 1.9);
}
// everybody near looks round at whatever just happened
function alarm(p, but, f) {
  if (f > 0.9) {
    events.push({ x: p.x, z: p.z, t: 0 });
    if (events.length > 6) events.shift();
  }
  scare(p, f);
  for (const o of birds) if (o !== but && !o.rag && o.st === 'stand') o.act.look(V(p.x, p.y, p.z), 1.1 + random() * 1.2, f * (0.55 + 0.45 * random()));
}
// Whoever is shy enough drops what it was doing and runs
function scare(p, f) {
  if (!on('react') || !on('lives') || fight.F.on) return;
  for (const b of birds) {
    if (b.rag || b.st !== 'stand' || b.fright > 0 || b.plan?.go) continue;
    const d = hypot(b.x - p.x, b.z - p.z);
    if (random() * 1.1 > (1.15 - b.soul.brave * 0.7) * f * (d < 3 ? 1.6 : 1)) continue;
    const q = flee(b, p);
    if (!q) continue;
    b.plan = { ...q, from: { x: p.x, z: p.z } };
    b.fright = 1.6 + (1 - b.soul.brave) * 3;
    b.act.shout(0.35);
  }
}
const boots = [],
  hats = [];
function die(b, how) {
  const L = b.last || { d: V(0, 0, -1), h: 0.6, side: 0, w: W.rifle },
    { d } = L,
    x = b.k.p.g.position.x,
    z = b.k.p.g.position.z;
  b.how = how;
  b.hitR = null;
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
    b.bare = true;
    say('Out of its boots!', x, 1.9, z, '#ff8a4c');
  }
  if (how === 'sniper' && b.k.p.hat) {
    b.k.p.head.updateMatrixWorld(true);
    const m = new T.Mesh(b.k.p.hat.geo || b.k.p.hat.geo0, b.k.p.hat.mat);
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
  b.hitR = null;
  b.k.calm();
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
// How many puffs a cloud needs. Far away they are small and it takes all of them; close by each one fills much of the screen, and the
// ones behind are never seen. n is the most, few the least, room how many screens' worth of drawing it may take
function enough(n, few, size, room, x, y, z) {
  if (!on('lean')) return n;
  const px = min(520, (size * 1.5 * uPt.value) / max(0.5, cam.position.distanceTo(C.set(x, y, z))));
  return max(few, min(n, Math.round((room * R.domElement.width * R.domElement.height) / (px * px))));
}
function boom(x, y, z, R1 = 3.2, own) {
  snd.boom();
  jolt(0.9);
  light(V(x, y + 1, z), 11);
  if (on('kick')) hold = max(hold, 0.045);
  alarm(V(x, y + 0.6, z), own, 1);
  if (on('cloth')) for (const c of cloths) c.blast(x, y, z, 9, R1 * 2.4);
  const lean = on('lean'),
    fires = enough(46, 16, 0.8, 0.8, x, y, z),
    smokes = enough(24, 8, 1.7, 0.95, x, y, z),
    fat = (46 / fires) ** 0.3,
    fat2 = (24 / smokes) ** 0.3;
  for (let i = 0; i < fires; i++) {
    // spread evenly and a little bigger, so fewer of them still make a full, round blast
    const a = lean ? i * 2.4 + r2() * 0.4 : random() * 6.28,
      q = (lean ? (i + random()) / fires : random()) ** 0.5 * R1 * 0.5;
    puff(x + cos(a) * q * 0.4, y + random() * 0.4, z + sin(a) * q * 0.4, cos(a) * q * 3.6, 1 + random() * 5, sin(a) * q * 3.6, (0.55 + random() * 0.8) * fat, 0.25 + random() * 0.35, HOT[i % 4], 2, 1, true);
  }
  for (let i = 0; i < smokes; i++) {
    const a = i * 2.4 + r2() * 0.3,
      q = ((i + 0.3 + random() * 0.7) / smokes) ** 0.5 * R1 * 0.6;
    puff(x + (lean ? cos(a) * q : r2() * R1 * 0.5), y + random(), z + (lean ? sin(a) * q : r2() * R1 * 0.5), r2() * 2, 1.4 + random() * 2.4, r2() * 2, (0.9 + random() * 0.6) * fat2, 1.1 + random() * 0.9, pick(SMOKE), -0.6, 0.5 + 0.14 * (1 - smokes / 24), true);
  }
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
      if (fight.F.on) (b.hp -= 170 * (1 - D / (R1 * 1.6))), (b.wake = b.hp > 0), fight.hit(b, me);
      limp(b, b.last.d, 1, 1.4, 0.5, r2());
    }
    b.rag?.blast(x, y - 0.3, z, 7, R1 * 1.5);
  }
  if (fight.F.on && hypot(me.x - x, me.z - z) < R1 * 1.25) ouch(36 * (1 - hypot(me.x - x, me.z - z) / (R1 * 1.5)), x, z);
  heavy.blast(x, y, z, R1);
  if (on('roof')) roof.blast(x, y, z, R1);
  for (const p of props) {
    const D = hypot(p.m.position.x - x, p.m.position.z - z);
    if (p.dead || p.v || D > R1 * (heavy.live(p) ? 0.5 : 1.15)) continue; // what has weight is thrown, unless it is right in the middle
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
let shots = [],
  rehearsal = false; // the first shots, fired behind the loading screen
// ---- the snowballs penguins throw at each other, and at you ---------------------------------------------------------------------
const ballM = new T.MeshStandardMaterial({ color: '#f3f9ff', roughness: 0.95 }),
  ballG = new T.IcosahedronGeometry(0.11, 2);
function lob(from, to, own, v = 8, at) {
  const D = hypot(to.x - from.x, to.z - from.z) || 0.1,
    T1 = max(0.12, D / v),
    m = new T.Mesh(ballG, ballM);
  m.castShadow = true;
  m.position.copy(from);
  scene.add(m);
  shots.push({ kind: 'snow', m, own, at, p: from.clone(), t: 0, vel: V((to.x - from.x) / T1, (to.y - from.y) / T1 + 4.5 * T1, (to.z - from.z) / T1) });
  snd.chirp(near(from.x, from.z));
  return shots[shots.length - 1];
}
function shocked(b, from = me, fear = 0.4) {
  b.k.calm();
  b.act.shout(0.45);
  b.act.look(V(from.x, 1.1, from.z), 2, fear);
  if (b.plan && !b.plan.go) (b.plan = null), (b.think = 0.4 + random());
}
// Struck by something soft: s is how hard
function struck(b, d, hit, s, from) {
  if (b.rag) return b.rag.push(d.x * 3 * s, 1 + s, d.z * 3 * s, hit.h, hit.side * 0.4);
  if (b.st !== 'stand') return;
  b.fvx += d.x * 7 * s;
  b.fvz += d.z * 7 * s;
  b.tw = (b.tw || 0) + hit.side * 0.5 * s;
  b.k.bonk(1 + 4 * s);
  if (on('hits')) takeHit(b, d, hit.h, s);
  shocked(b, from);
  b.k.feel(hit.h > 0.72 ? 'shock' : 'angry', 1.6);
  // it remembers who did that
  if (on('snowy') && on('lives') && !fight.F.on && !b.plan?.go && !(b.fright > 0) && random() < (from === me ? 0.6 : 0.5)) b.plan = { k: 'throw', mate: from, path: [], x: b.x, z: b.z, secs: 1.5, late: 0.5 + random() * 0.6 };
}
// ---- your own snowballs ----------------------------------------------------------------------------------------------------------
const snow = { s: 0, on: false, ammo: throws.CARRY, load: 0, cool: 0, swing: 9, up: 0, at: null, n: 0 },
  rules = () => (on('throws') ? throws.NEW : throws.WAS),
  centre = () => target(null),
  coast = { x: 0, y: 0, now: 0, t: -9, until: -9 };
// How cold a hit makes somebody. A hundred is frozen in the game; here they fall over and start again
function chilled(b, d, hit, w, from = me) {
  const n = round(w.cold * (hit.h > 0.8 && w.k > 0.4 ? 1.25 : 1) * (fight.F.on ? fight.CHILL : 1));
  b.cold = (b.cold || 0) + n;
  if (b.cold >= 100 || (w.best && b.st === 'stand' && !b.rag)) push2({ bird: b, ...hit }, d, 1 + 0.4 * w.k);
  else struck(b, d, hit, 0.3 + 0.55 * w.k, from);
  if (b.cold >= 100 && fight.F.on) b.wake = false; // that was that
  fight.hit(b, from);
  say(b.cold >= 100 ? 'Frozen!' : `${n} cold`, hit.p.x, hit.p.y + 0.7, hit.p.z, b.cold >= 100 ? '#9fe8ff' : w.best ? '#ffd83d' : '#ffffff');
  if (b.cold >= 100) b.cold = 0;
}
const palm = () => {
  if (first) return cam.position.clone().addScaledVector(C.set(1, 0, 0).applyQuaternion(cam.quaternion), 0.2).addScaledVector(UP, -0.12).addScaledVector(cam.getWorldDirection(new T.Vector3()), 0.4);
  return throws.beside(me, me.yaw, 0.45, -0.4, 1.15 + hAt(me.x, me.z));
};
// Whoever the throw is meant for: the spot to throw at so that it meets them on the way they are walking
function meet(p, w) {
  if (!on('ahead')) return null;
  const a = throws.heading(me, p);
  let best = null,
    off = 0.14;
  for (const b of birds) {
    if (b.k.hidden || b.rag || b.st !== 'stand') continue;
    const g = b.k.p.g.position,
      d = hypot(g.x - me.x, g.z - me.z),
      e = abs(turn(a, atan2(g.x - me.x, g.z - me.z)));
    if (d > w.r + 1 || e > min(off, 0.05 + 0.5 / d)) continue;
    off = e;
    const s = d / w.v;
    best = { b, d, p: V(g.x + (b.vx || 0) * s, g.y + max(0.45, min(1.1, p.y - g.y)), g.z + (b.vz || 0) * s) };
  }
  return best;
}
function throwAt(p, s) {
  if (held1() || snow.cool > 0 || range.on || me.dash) return false;
  if (snow.ammo < 1) return snd.wood(), false;
  const N = rules(),
    w = throws.power(s, N),
    to = meet(p, w)?.p || p;
  if (mode !== 'first') me.yaw = throws.heading(me, to);
  const from = palm(),
    m = new T.Mesh(ballG, ballM);
  m.castShadow = true;
  m.position.copy(from);
  m.scale.setScalar(1 + 0.35 * w.k);
  scene.add(m);
  shots.push({ kind: 'snow', m, p: from, t: 0, g: N.g, w, vel: throws.arc(from, to, w, N) });
  Object.assign(snow, { ammo: snow.ammo - 1, load: 0, cool: N.cool, swing: 0, n: snow.n + 1, last: w });
  me.lastT = t;
  snd.chirp(0.5 + 0.5 * w.k);
  if (w.best) say('Perfect!', me.x, 2, me.z, '#ffd83d');
  if (navigator.vibrate && !rehearsal && navigator.userActivation?.hasBeenActive !== false) navigator.vibrate(w.best ? 30 : 8 + 14 * w.k);
  did(`threw a snowball, held ${s.toFixed(2)} s`);
  $('hint').classList.add('off');
  return true;
}
const wind = at => {
  if (me.sl || me.slCool) return void (me.late = true);
  if (held1()) return;
  if (range.on || range.out || me.dash) return;
  snow.on = true;
  snow.s = 0;
  snow.at = at || null;
  if (gun !== 'snowball' && throws.POUR.includes(gun)) aim.copy(snow.at || centre()), (me.load = throws.load(gun, 0)), (queue = { n: 1, t: 0, held: true, pour: true, fresh: true });
};
// every other weapon: s is how long it was held
function fireAt(p, s) {
  if (gun === 'snowball') return throwAt(p, s);
  if (held1() || snow.cool > 0 || range.on || range.out || me.dash || queue?.pour) return false;
  const w = (me.load = throws.load(gun, s, aimed())),
    lob = throws.LOB[gun];
  aim.copy((lob && meet(p, w)?.p) || p);
  queue = { n: throws.POUR.includes(gun) ? 7 : w.n || 1, t: 0, fresh: true };
  Object.assign(snow, { cool: throws.WAIT[gun], swing: 0, n: snow.n + 1, last: w });
  me.lastT = t;
  if (w.best) say('Perfect!', me.x, 2, me.z, '#ffd83d');
  did(`fired ${W[gun].name}, held ${s.toFixed(2)} s`);
  $('hint').classList.add('off');
  return true;
}
function unwind(go) {
  const s = snow.s,
    at = snow.at;
  if (!snow.on) return;
  snow.on = false;
  snow.s = 0;
  throws.hide();
  if (queue?.pour) {
    // it has been pouring all along. A tap still gives a short burst
    queue = null;
    if (go && s > 0.2) return void Object.assign(snow, { cool: throws.WAIT[gun], n: snow.n + 1, last: throws.load(gun, s) });
  }
  if (go) fireAt(at || centre(), s);
}
let looked = 0;
const seen = (o, d, l) => {
  const h = cast(o, d, l + 0.05);
  return h.mat === 'sky' ? null : h;
};
function snowHand(dt) {
  snow.cool = max(0, snow.cool - dt);
  snow.swing += dt;
  coast.now += dt;
  if (snow.ammo < throws.CARRY && (snow.load += dt) >= throws.RELOAD) (snow.load = 0), snow.ammo++;
  if (snow.on && range.on) unwind(false);
  if (me.late && !me.sl && !me.slCool) (me.late = false), $('bThrow').classList.contains('dn') && wind();
  if (snow.on && snow.cool <= 0 && (gun !== 'snowball' || snow.ammo > 0)) snow.s += dt;
  const N = gun === 'snowball' ? rules() : throws.NEW,
    pour = throws.POUR.includes(gun),
    w = throws.power(snow.s, N);
  snow.up += ((snow.on ? 0.35 + 0.65 * w.k : 0) - snow.up) * min(1, dt * 16);
  const tag = gun === 'snowball' ? '●'.repeat(snow.ammo) + '○'.repeat(throws.CARRY - snow.ammo) : '';
  if ($('throwN').textContent !== tag) $('throwN').textContent = tag;
  $('bThrow').style.setProperty('--u', snow.on ? min(1, snow.s / N.win[0]) : 0);
  $('bThrow').classList.toggle('gold', snow.on && !!w.best && !pour);
  // for what flies straight, the cross closes in instead of dots
  $('cross').firstElementChild.style.scale = snow.on && gun !== 'snowball' ? (1.7 - 1 * w.k).toFixed(2) : '';
  $('cross').classList.toggle('gold', snow.on && !!w.best && !pour);
  if (gun !== 'snowball') {
    if (snow.on && mode !== 'first') me.yaw += turn(me.yaw, throws.heading(me, snow.at || centre())) * min(1, dt * 24);
    if (!snow.on || snow.s <= N.tap || !throws.LOB[gun]) return throws.hide();
    if (looked++ % 2 && throws.shown()) return;
    const o = throws.load(gun, snow.s),
      p = snow.at || centre(),
      from = muzzle(),
      g = throws.LOB[gun];
    return throws.show(throws.path(from, throws.arc(from, meet(p, o)?.p || p, o, { g }), g, seen), { ...w, wide: o.R });
  }
  if (snow.on && snow.s > N.tap && on('throws')) {
    if (looked++ % 2 === 0 || !throws.shown()) {
      const p = snow.at || centre(),
        to = meet(p, w)?.p || p;
      if (mode !== 'first') me.yaw += turn(me.yaw, throws.heading(me, to)) * min(1, dt * 24);
      const from = palm();
      throws.show(throws.path(from, throws.arc(from, to, w, N), N.g, seen), w);
    }
  } else throws.hide();
}
function push2(h, d, s) {
  const b = h.bird;
  if (b) {
    if (s < 0.95 || !on('rag') || b.rag || b.st !== 'stand') return struck(b, d, h, min(s, 1), me);
    b.last = { d: d.clone(), h: h.h, side: h.side || 0, w: W.shotgun };
    feathers(h.p.x, h.p.y, h.p.z, 8);
    limp(b, d, 1.6 + s * 2, 0.8 + s, h.h, h.side || 0);
    b.wake = true;
    alarm(h.p, b, 0.8);
    jolt(0.12 * s);
  } else if (h.prop) {
    const p = h.prop;
    p.wob = 1;
    p.wd = [d.x, d.z];
    heavy.hit(p, d, 14 + 30 * s, h.p);
    if (heavy.live(p)) return p.kind !== 'ball' && damage(p, s > 0.8 ? 2 : s > 0.4 ? 1 : 0, d);
    p.hp -= s * 45;
    if (p.hp <= 0 && !p.dead && on('smash')) smash(p, d);
  } else if (h.mat === 'ground' && on('trails')) trails.add(h.p.x, h.p.z, 0.12 + s * 0.12, 0, [1, 1, 1], 0.5);
}
function snowTick(q, dt) {
  q.t += dt;
  q.vel.y -= (q.g ?? 9) * dt;
  if (q.w && random() < 0.35 + 0.65 * q.w.k) puff(q.p.x + r2() * 0.05, q.p.y + r2() * 0.05, q.p.z + r2() * 0.05, 0, 0.2, 0, 0.09 + 0.09 * q.w.k, 0.3 + 0.35 * q.w.k, ICY[2], 0.3, 0.8); // the harder, the longer its trail
  const v = q.vel.length(),
    d = C.copy(q.vel).divideScalar(v).clone(),
    hit = cast(q.p, d, v * dt + 0.1),
    you = (q.at === me || (fight.F.on && q.own && !me.out)) && (me.k.lie > 0.5 ? hypot(q.p.x - me.x, q.p.y - 0.3, q.p.z - me.z) < 0.42 : hypot(q.p.x - me.x, q.p.y - 0.9, q.p.z - me.z) < 0.5);
  q.p.addScaledVector(q.vel, dt);
  if (q.w) q.p.y += (q.g * dt * dt) / 2; // the same curve at any frame rate, and the one the dots show
  q.m.position.copy(q.p);
  q.m.rotation.x += dt * 9;
  if (!you && (hit.mat === 'sky' || (hit.bird && hit.bird === q.own))) return q.t < 4 || (scene.remove(q.m), false);
  scene.remove(q.m);
  const p = you ? q.p : hit.p,
    b = hit.bird;
  snd.poof(near(p.x, p.z) + 0.25);
  for (let i = 0; i < 16; i++) puff(p.x, p.y, p.z, r2() * 2.2 - d.x, 0.6 + random() * 2.4, r2() * 2.2 - d.z, 0.08 + random() * 0.14, 0.6, pick(ICY));
  for (let i = 0; i < 4; i++) lumps.add(p.x, p.y, p.z, r2() * 1.6 - d.x, 1 + random() * 1.5, r2() * 1.6 - d.z, 0.25 + random() * 0.2, 3, ICY[0]);
  if (you) return fight.F.on && ouch(q.cold * 0.6, me.x - d.x, me.z - d.z), me.k.bonk(4), jolt(0.12), say('Splat!', me.x, 1.9, me.z, '#9fe8ff'), false;
  if (b && q.w) chilled(b, d, hit, q.w);
  else if (b && fight.F.on && q.cold) chilled(b, d, hit, { cold: q.cold, k: 0.3 }, q.own);
  else if (b) struck(b, d, hit, hit.h > 0.72 ? 0.44 : 0.32, q.own || me);
  else if (hit.roof) roofed(hit, d, q.w ? 2.2 + 3.4 * q.w.k * (q.w.best ? 1.5 : 1) : 2, 0.22, q.w?.k > 0.4 ? 0 : 0.05);
  else if (hit.prop) {
    hit.prop.wob = 1;
    hit.prop.wd = [d.x, d.z];
    if (q.w) heavy.hit(hit.prop, d, 9 + 17 * q.w.k * (q.w.best ? 1.2 : 1), hit.p);
    if (q.w && (hit.prop.mat === 'snow' || ['board', 'glass'].includes(hit.prop.kind))) damage(hit.prop, q.w.best ? 3 : q.w.k > 0.45 ? 2 : 1, d);
    if (hit.prop.mat !== 'glass') hole(hit.p, hit.n, 0.3, '#f4f9fd', 3, hit.prop);
  } else if (hit.mat === 'wood' || hit.mat === 'rock') hole(hit.p, hit.n, 0.3, '#f4f9fd', 3);
  else if (hit.mat === 'ground' && on('trails')) trails.add(p.x, p.z, 0.14, 0, [1, 1, 1], 0.5);
  if (hypot(p.x - FIRE[0], p.z - FIRE[1]) < 0.7) for (let i = 0; i < 14; i++) puff(FIRE[0] + r2() * 0.3, 0.5, FIRE[1] + r2() * 0.3, r2() * 0.5, 1.5 + random(), r2() * 0.5, 0.4, 1.3, SMOKE[0], -0.5, 0.6);
  return false;
}
function spray(mz, d, w) {
  const far = w.far || 7.4;
  if (random() < 0.5) snd.flame();
  light(mz.clone().addScaledVector(d, 1.4), 2.2 + random() * 1.4);
  for (let i = 0; i < 7; i++) {
    const v = (10 + random() * 5) * (far / 7.4);
    puff(mz.x, mz.y, mz.z, d.x * v + r2() * 0.9, d.y * v + 0.2 + random() * 0.8, d.z * v + r2() * 0.9, 0.24 + random() * 0.55, 0.34 + random() * 0.26, HOT[(random() * 4) | 0], -1.4, 0.92);
  }
  if (random() < 0.6) puff(mz.x + d.x * 3, mz.y + 0.5, mz.z + d.z * 3, d.x * 2, 1.6, d.z * 2, 0.7, 1, SMOKE[2], -0.6, 0.35);
  const hit = cast(V(me.x, 0.9 + hAt(me.x, me.z), me.z), d, far - 0.4);
  if (hit.mat === 'ground' && on('trails')) trails.add(hit.p.x + r2() * 0.3, hit.p.z + r2() * 0.3, 0.4, 0, [1, 1, 1], 0.3);
  if (hit.mat === 'ground' && on('mess') && random() < 0.5) blood.add(hit.p.x + r2() * 0.4, hit.p.z + r2() * 0.4, 0.3, random() * 6, [0.02, 0.022, 0.026], 0.35, random() * 9);
  if (hit.prop && random() < 0.16) damage(hit.prop, 1, d);
  for (const b of birds) {
    if (b.rag || b.st !== 'stand') continue;
    const x = b.k.p.g.position.x - me.x,
      z = b.k.p.g.position.z - me.z,
      u = x * d.x + z * d.z;
    if (u > 0 && u < far && abs(x * d.z - z * d.x) < 0.3 + u * 0.1) {
      b.hp -= w.dmg || 14;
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
    back = max(0, min(1, (me.dash - 0.75) / 0.8)),
    k = (go * go * (3 - 2 * go) - back * back * (3 - 2 * back)) * (d - 1.05);
  me.x = me.x0 + ux * k;
  me.z = me.z0 + uz * k;
  me.yaw = back > 0 && back < 1 ? atan2(-ux, -uz) : atan2(ux, uz);
  if (me.dash > 0.32 && !me.hitDone) {
    me.hitDone = true;
    me.sw = 0;
    snd.slap();
    jolt(0.3);
    if (on('kick')) hold = 0.07;
    const side = V(ux * 0.35 - uz, 0, uz * 0.35 + ux).normalize();
    if (G.k) {
      const at = V(x, 1, z);
      const f = me.load || { push: 5.4, up: 2.2, dmg: 34 };
      G.hp -= f.dmg;
      G.last = { d: side, h: 0.95, side: 1, w: W.shotgun };
      feathers(x, 1, z, 12);
      G.st === 'stand' && limp(G, side, f.push, f.up, 0.95, 1);
      G.wake = G.hp > 0 && on('rag');
      say(pick(['Slapped!', 'Fresh catch!', 'Thwack!']), x, 1.9, z, '#9fe8ff');
      if (!G.wake) bleed(at, side, 10);
    } else if (heavy.live(G)) {
      // a slap sends it flying. Only what is already cracked breaks
      heavy.hit(G, V(ux, 0.35, uz).normalize(), 55 + 14 * (me.load?.push || 5.4), V(x, G.m.position.y + 0.4, z));
      if (G.kind !== 'ball') damage(G, 1, V(ux, 0, uz), V(x, G.m.position.y + 0.5, z), V(-ux, 0, -uz));
    } else damage(G, 3, side, V(x, G.m.position.y + 0.5, z), V(-ux, 0, -uz));
  }
  if (me.dash > 1.6) {
    me.dash = 0;
    me.hitDone = false;
    me.x = me.x0;
    me.z = me.z0;
    if (!walk.roam) me.yaw = PI;
  }
}
function shotTick(dt) {
  shots = shots.filter(q => {
    if (q.kind === 'snow') return snowTick(q, dt);
    if (q.stuck !== undefined) {
      q.stuck += dt;
      if (q.stuck > 9) {
        scene.remove(q.m);
        return false;
      }
      return true;
    }
    q.t += dt;
    if (q.vel) {
      // it falls as it flies, the same curve the dots show
      q.vel.y -= (q.g * dt) / 2;
      q.v = q.vel.length();
      q.d.copy(q.vel).divideScalar(q.v);
    }
    const step = q.v * dt,
      hit = cast(q.p, q.d, step + 0.35);
    q.p.addScaledVector(q.d, step);
    if (q.vel) q.vel.y -= (q.g * dt) / 2;
    if (q.kind === 'bazooka') {
      for (let i = 0; i < 2; i++) puff(q.p.x, q.p.y, q.p.z, r2() * 0.4, r2() * 0.4, r2() * 0.4, 0.26, 0.7, i ? pick(HOT) : pick(SMOKE), -0.3, i ? 1 : 0.55);
      light(q.p, 3);
      if (hit.mat !== 'sky' || q.t > 3 || (q.own && !me.out && hypot(q.p.x - me.x, q.p.y - (me.k.lie > 0.5 ? 0.3 : 0.8), q.p.z - me.z) < 0.6)) {
        scene.remove(q.m);
        boom(hit.p.x, max(0.1, hit.p.y), hit.p.z, q.w?.R);
        return false;
      }
    } else {
      if (!q.vel) q.d.y -= dt * (q.b ? 0.3 : 0.1);
      if (hit.bird && !q.b) {
        const b = hit.bird;
        bleed(hit.p, q.d, 14, 1.2);
        snd.splat();
        if (!b.rag) {
          feathers(hit.p.x, hit.p.y, hit.p.z, 12);
          b.last = { d: q.d.clone(), h: 0.7, side: 0, w: W.rifle };
          b.how = 'harpoon';
          b.hp = fight.F.on ? b.hp - 150 : 0;
          b.wake = b.hp > 0;
          limp(b, q.d, q.w?.push || 7, 1, 0.6, 0);
        }
        q.b = b;
      } else if (hit.mat !== 'sky' && !hit.bird) {
        q.stuck = 0;
        snd.wood();
        jolt(0.15);
        if (hit.prop) (hit.prop.wob = 1), heavy.hit(hit.prop, q.d, 60, hit.p), hit.prop.kind === 'ball' && damage(hit.prop, 1, q.d);
        q.p.copy(hit.p).addScaledVector(q.d, 0.1);
        if (hit.mat === 'ground') surface('ground', hit.p, hit.n, q.d);
        if (hit.roof) roofed(hit, q.d, 9);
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
  b.k.p.all[1].visible = !on('steps');
  if (b.k.p.hat) b.k.p.hat.visible = true;
  b.k.show(true);
  Object.assign(b, { st: 'stand', rag: null, old: null, hp: 100, x, z, vx: 0, vz: 0, fx: 0, fz: 0, fvx: 0, fvz: 0, tw: 0, t: 0, wake: false, how: '', plan: null, hitR: null, hitWas: '', sp: 0, slip: 0, fright: 0, busy: 0, stop: 0, bare: false, think: random() * 2 });
  Object.assign(b.k, { x, z, y: 0, dizzy: 0, spin: 0, scared: 0, mindT: 0 });
  b.k.yaw = b.k.face = b.home[2];
  Object.assign(b.act, { was: null, fear: 0, yell: 0, atT: 0 });
  shape(b, on('bodies')); // its own height and girth: the plain ones left the tall one without a neck
  b.gait.reset();
};
function birdTick(b, dt) {
  birdDo(b, dt);
  const k = b.k;
  if (b.po) b.gait.sit = b.po.sit;
  const dancing = k.moodT > 0 || k.dk > 0.01 || k.acts2?.on,
    o = b.hitR && b.hitO;
  if (b.po && o) b.gait.sit = max(b.po.sit, o.sit);
  b.gait.lift = o?.lift || 0;
  b.gait.hop = b.hitR?.K.foot && o ? o.up * b.hitR.a : 0;
  b.gait.liftS = b.hitR?.m || 1;
  // the game leaves the dog's lead lying about when that emote is cut short
  for (const v of Object.values(k.p.act || {})) v?.bits?.forEach(x => (x.visible = k.moodT > 0 && k.mood === 14));
  // emotes bring their own footwork, made for the game's one-piece feet
  if (b.danced && !dancing && b.st === 'stand') b.gait.reset();
  b.danced = dancing;
  if (!on('steps') || dancing) b.gait.hide(b.bare);
  else b.gait.place(b.hitR?.K.air || b.rag || b.old || b.st === 'up' || b.drop !== undefined || k.lie > 0.12 || k.leap > 0 || b.st === 'burn' ? 1 : 0, !k.hidden && !b.bare, k.scared || b.rag?.awake ? sin(t * 23 + b.i) * 0.3 : 0);
  if (b.bare) b.k.p.all[1].visible = false;
}
let show = null; // a walk through every emote or every outfit, one at a time
// ---- its own day: go somewhere, do something, be frightened, slip on the ice -------------------------------------------------
const POSES = ['sit', 'warm', 'fish', 'duck', 'cold', 'arm'];
function live(b, dt) {
  const k = b.k;
  b.yaw = k.yaw;
  b.sp ||= 0;
  b.busy = max(0, (b.busy || 0) - dt);
  b.fright = max(0, (b.fright || 0) - dt);
  k.scared = b.fright > 0.8 || b.slip > 0 ? 1 : 0;
  b.po ||= Object.fromEntries(POSES.map(n => [n, 0]));
  const P = b.plan,
    w = { cold: sky.storm * 0.7 };
  let go = 0,
    vx = 0,
    vz = 0;
  const ice = onIce(b.x, b.z);
  const shove = hitTick(b, dt);
  if (k.moodT > 0 && P?.k !== 'dance') k.calm();
  if (b.st === 'stand' && on('outfits') && !show && !fight.F.on && (b.wear = (b.wear ?? 12 + random() * 45) - dt) < 0 && !b.hitR && !P?.go && !(b.fright > 0) && P?.k !== 'dance') {
    b.wear = 35 + random() * 50;
    restyle(b);
    return [0, 0];
  }
  if (b.hitR) {
    b.sp = 0;
    [vx, vz] = shove || [0, 0];
    if (b.hitR.special) k.scared = 0;
  } else if (b.slip > 0) {
    // legs going everywhere, and either it catches itself or it does not
    b.slip -= dt;
    b.sp *= Math.exp(-1.2 * dt);
    if (b.slip <= 0 && b.fall) {
      b.wake = true;
      b.plan = null;
      say('Whoops!', b.x, 1.8, b.z, '#9fe8ff');
      b.vx = sin(b.yaw) * b.sp;
      b.vz = cos(b.yaw) * b.sp;
      limp(b, V(sin(b.yaw), 0, cos(b.yaw)), 1.6, 1.5, 0.15, r2());
      return [0, 0];
    }
  } else if (fight.F.on && !b.out) {
    [vx, vz, w.arm] = fight.think(b, dt);
    w.cold = 0;
    if (fight.F.over) (vx = vz = 0), cheer(b);
  } else if (b.busy > 0 && !(b.fright > 0)) {
    b.sp *= Math.exp(-8 * dt);
    if (b.with) b.yaw += max(-3.6 * dt, min(3.6 * dt, turn(b.yaw, atan2(b.with.x - b.x, b.with.z - b.z)) * min(1, dt * 5)));
  } else if (!P) {
    b.sp *= Math.exp(-8 * dt);
    if ((b.think = (b.think ?? random() * 2.5) - dt) < 0) {
      b.plan = choose(b, birds.filter(o => o.st === 'stand' || o === b), sky);
      if ((b.plan?.k === 'throw' && !on('snowy')) || (b.plan?.k === 'dance' && !on('emotes'))) b.plan = null;
      b.did = b.plan?.k;
      b.think = 0.5 + random() * 1.5;
    }
  } else if (P.path.length) {
    const want = steer(b, dt, birds, me, b.fright > 0 ? 1.9 : 1 - 0.3 * sky.storm);
    go = want;
    b.sp += (want - b.sp) * min(1, dt * (ice ? 2 : 6));
    if (P.mate && P.mate !== me) {
      // wait for me
      const m = P.mate;
      if (m.st !== 'stand' || m.plan?.go || m.fright > 0) b.plan = null;
      else if (P.k === 'chat' && hypot(m.x - b.x, m.z - b.z) < 2.4) (m.busy = 0.4), (m.with = b), hypot(m.x - b.x, m.z - b.z) < 1.15 && (P.path.length = 0);
    }
    if (P.stuck > 1.2) {
      // somebody is in the way. Near enough is good enough by the fire; otherwise look for a way round, and only then give up
      const meets = birds.find(o => o !== b && o !== P.mate && o.st === 'stand' && !o.rag && o.plan?.path.length && hypot(o.x - b.x, o.z - b.z) < 1.15);
      if (meets && meets.i < b.i && (P.waits = (P.waits || 0) + 1) < 4) {
        // two in a narrow place: one stands still and lets the other through
        P.stuck = 0;
        b.busy = 0.9;
        b.with = meets;
        return [0, 0];
      }
      P.tries = (P.tries || 0) + 1;
      P.stuck = 0;
      P.near = undefined;
      if (P.mate && P.mate !== me) (P.x = P.mate.x + sin(P.mate.yaw || 0) * 1.05), (P.z = P.mate.z + cos(P.mate.yaw || 0) * 1.05);
      const others = birds.filter(o => o !== b && o !== P.mate && o.st !== 'gone').map(o => (o.rag ? { x: o.rag.x, z: o.rag.z } : o));
      if (['warm', 'sit', 'look', 'see'].includes(P.k) && hypot(P.x - b.x, P.z - b.z) < 1.3) P.path.length = 0;
      else {
        const path = P.tries < 5 && route(b.x, b.z, P.x, P.z, others);
        if (path) P.path = path;
        else (b.plan = null), (b.think = 0.3), (b.lost = (b.lost || 0) + 1);
      }
    }
    if (ice && on('pond') && on('steps') && b.sp > 0.35 && random() < dt * 0.3) (b.slip = 0.95), (b.fall = random() < 0.4), b.act.shout(0.5);
  } else {
    // there: do it
    P.t = (P.t || 0) + dt;
    P.secs -= dt;
    b.sp *= Math.exp(-8 * dt);
    const f = P.mate ? atan2(P.mate.x - b.x, P.mate.z - b.z) : P.look ? atan2(P.look.x - b.x, P.look.z - b.z) : P.from ? atan2(P.from.x - b.x, P.from.z - b.z) : P.k === 'slide' ? (P.to > b.x ? PI / 2 : -PI / 2) : P.face ? P.face() : null;
    if (f !== null && !P.go) b.yaw += max(-3.6 * dt, min(3.6 * dt, turn(b.yaw, f) * min(1, dt * 5)));
    if (P.k === 'dance' && !P.on) {
      P.on = 1;
      const m = P.mood ?? ((random() * EMOTES.length) | 0);
      k.emote(m, b.yaw);
      P.secs = k.moodT + 0.4;
      if (!show) say(emoteName(m), b.x, 2, b.z, '#ffe27a');
    }
    if (P.k === 'warm') w.warm = 1;
    if (P.k === 'sit') (w.sit = 1), (w.warm = 0.35);
    if (P.k === 'flee') w.duck = 1;
    if (P.k === 'fish') {
      w.fish = 1;
      P.bite ??= 3 + random() * 6;
      if ((P.bite -= dt) < 0) {
        // something on the line
        P.bite = 5 + random() * 8;
        const o = b.rod.f.position;
        fish.add(o.x, o.y + 0.2, o.z, (b.x - o.x) * 1.3 + r2() * 0.3, 5, (b.z - o.z) * 1.3 + 0.6, 1, 9);
        for (let i = 0; i < 12; i++) puff(o.x, SEA + 0.05, o.z, r2(), 1.5 + random() * 2, r2(), 0.12, 0.5, pick(ICY));
        k.bonk(3);
        k.feel('smug', 1.5);
        b.act.shout(0.4);
      }
      P.tug = P.bite < 0.8 ? sin(t * 40) * 0.05 : 0;
    }
    if (P.k === 'chat') {
      const m = P.mate;
      if (m.st !== 'stand' || m.fright > 0 || hypot(m.x - b.x, m.z - b.z) > 1.9) P.secs = -1;
      else {
        m.busy = 0.4;
        m.with = b;
        P.talk = (P.talk ?? 0.3) - dt;
        if (P.talk < 0) {
          const o = (P.turn = !P.turn) ? b : m;
          P.talk = 0.8 + random() * 0.8;
          o.act.shout(0.25 + random() * 0.4);
          o.k.bonk(0.9);
          if (on('town')) snd.chirp(near(o.x, o.z));
          b.act.look(V(m.x, 1.1, m.z), 1.4);
          m.act.look(V(b.x, 1.1, b.z), 1.4);
        }
      }
    }
    if (P.k === 'see' && !P.said) (P.said = 1), b.act.shout(0.5), k.feel(random() < 0.5 ? 'shock' : 'sad', 2), b.act.look(V(P.look.x, 0.2, P.look.z), 3, 0.4);
    if (P.k === 'throw') {
      const u = P.t - (P.late || 0);
      w.arm = u > 0 && u < 0.45 ? 1 : 0;
      if (u > 0.45 && !P.done) {
        P.done = 1;
        const a = V(b.x + sin(b.yaw) * 0.5 + cos(b.yaw) * 0.25, 1.15, b.z + cos(b.yaw) * 0.5 - sin(b.yaw) * 0.25);
        lob(a, V(P.mate.x + r2() * 0.35, 0.8 + random() * 0.4, P.mate.z + r2() * 0.35), b, 7.5, P.mate);
        P.secs = 0.7;
      } else if (!P.done) P.secs = max(P.secs, 0.3);
    }
    if (P.k === 'slide') {
      P.secs = 1;
      const s = Math.sign(P.to - (P.x0 ??= b.x));
      b.wind = P.t < 0.7 ? sin(max(0, P.t - 0.1) / 0.6 * PI * 0.5) : 0;
      if (P.t > 0.7) {
        P.go = 1;
        const end = (P.to - b.x) * s < 0;
        if (!end) b.sp += (4.4 - b.sp) * min(1, dt * 7);
        else b.sp *= Math.exp(-(ice ? 0.6 : 2.6) * dt);
        vx = s * b.sp;
        b.z += (3 + 0.5 * sin(b.x * 0.7) - b.z) * min(1, dt * 3);
        if (on('trails')) trails.add(b.x - s * 0.2, b.z, 0.27, 0, [1, 1, 1], 0.14);
        if (random() < dt * (ice ? 8 : 26)) puff(b.x - s * 0.4, 0.06, b.z + r2() * 0.2, -vx * 0.15 + r2(), 0.6 + random() * 1.4, r2(), 0.09 + random() * 0.1, 0.45, ICY[0]);
        for (const o of birds)
          if (o !== b && o.st === 'stand' && !o.rag && !o.plan?.go && b.sp > 2 && hypot(o.x - b.x, o.z - b.z) < 0.72) {
            // skittles
            o.wake = true;
            o.plan = null;
            limp(o, V(s, 0, r2() * 0.6).normalize(), 3, 3, 0.1, r2());
            feathers(o.x, 0.6, o.z, 6);
            say(pick(['Strike!', 'Oof!', 'Coming through!']), o.x, 1.9, o.z, '#ffd83d');
            b.sp *= 0.6;
            snd.thud(0.7);
          }
        if ((end && b.sp < 0.9) || P.t > 7) (b.plan = null), (b.think = 0.8);
      }
    } else b.wind = 0;
    if (P.secs < 0 && b.plan === P) (b.plan = null), (b.think = random() * (2 - b.soul.busy * 1.5));
  }
  if (!b.plan) b.wind = 0;
  for (const n of POSES) b.po[n] += ((w[n] || 0) - b.po[n]) * min(1, dt * (n === 'arm' ? 14 : 6));
  k.yaw = k.face = b.yaw;
  if (!vx && !b.hitR) (vx = sin(b.yaw) * b.sp), (vz = cos(b.yaw) * b.sp);
  b.x += vx * dt;
  b.z += vz * dt;
  // never inside anything, nor inside each other
  const q = { x: b.x, y: 0.4, z: b.z, ox: b.x, oy: 0.4, oz: b.z };
  for (const s of solids) s.off || s.light || press2(s, q, 0.3, 90, dt, vx, vz);
  const far = hypot(q.x - b.x, q.z - b.z),
    m = far > 3 * dt ? (3 * dt) / far : 1;
  b.x += (q.x - b.x) * m;
  b.z += (q.z - b.z) * m;
  for (const o of birds) {
    if (o === b || o.rag || o.st !== 'stand' || o.k.hidden) continue;
    const dx = b.x - o.x,
      dz = b.z - o.z,
      d = hypot(dx, dz) || 0.01;
    // wide enough that two waddling past each other do not lean into the same place
    if (d < 0.86) {
      const m = min(1.6 * dt, (0.86 - d) * 0.5);
      b.x += (dx / d) * m;
      b.z += (dz / d) * m;
    }
  }
  b.go = go;
  return [vx, vz];
}
const emoteName = m => EMOTES[m][2] || (EMOTES[m][0] === 'Hotbox' ? 'Brain freeze' : EMOTES[m][0]);
// what it is doing, drawn over the pose the game gives it
function posed(b, dt) {
  const p = b.k.p,
    o = b.po,
    g = p.g.position;
  g.y -= o.sit * 0.17;
  p.tilt.rotation.x += o.sit * -0.14 + o.duck * 0.22 + o.cold * 0.2;
  p.tilt.scale.y *= 1 - o.duck * 0.2 - o.cold * 0.05;
  p.tilt.scale.x *= 1 + o.duck * 0.1;
  p.tilt.scale.z *= 1 + o.duck * 0.1;
  p.head.rotation.x += o.duck * 0.35 + o.cold * 0.22;
  p.tilt.rotation.z += o.cold * sin(t * 41 + b.i) * 0.018 + o.duck * sin(t * 37 + b.i) * 0.014;
  const rub = o.warm * sin(t * 5 + b.i) * 0.12;
  p.fl[0].rotation.x -= o.warm * 1.15 - rub;
  p.fl[1].rotation.x -= o.warm * 1.15 + rub + o.fish * 1.05;
  p.fl[0].rotation.y += (o.warm + o.cold) * 0.3;
  p.fl[1].rotation.y -= (o.warm + o.cold) * 0.3;
  if (o.duck > 0.02) (p.fl[0].rotation.x -= o.duck * 2.2), (p.fl[1].rotation.x -= o.duck * 2.2);
  if (o.arm > 0.02 || b.plan?.k === 'throw' || b.thr > 0.01) {
    // back, then over: thr runs from -1 (wound up) to 1 (let go) quickly, but never in one frame
    const u = (b.plan?.t || 0) - (b.plan?.late || 0),
      to = b.plan?.k !== 'throw' ? 0 : u < 0.45 ? -o.arm : max(0, 1 - (u - 0.45) * 3);
    b.thr = (b.thr || 0) + (to - (b.thr || 0)) * min(1, dt * 20);
    const q = b.thr,
      back = max(0, -q),
      fore = max(0, q);
    p.fl[1].rotation.x += back * 1.3 - fore * 1.7;
    p.tilt.rotation.x += fore * 0.3 - back * 0.2;
    p.tilt.rotation.y += fore * 0.35 - back * 0.5;
  }
  if (b.slip > 0) {
    const e = min(1, b.slip * 3) * min(1, (0.95 - b.slip) * 6);
    p.tilt.rotation.x += sin(t * 17) * 0.24 * e - 0.1 * e;
    p.tilt.rotation.z += sin(t * 13 + 1) * 0.2 * e;
    p.fl[0].rotation.z -= (0.9 + sin(t * 29) * 0.6) * e;
    p.fl[1].rotation.z += (0.9 + sin(t * 29 + 2) * 0.6) * e;
  }
  // the rod is in its right flipper, the float on the water
  b.rod.visible = o.fish > 0.4 && !b.k.hidden;
  if (b.rod.visible) {
    const k = b.k,
      tug = b.plan?.tug || 0,
      s = sin(k.yaw),
      c = cos(k.yaw);
    p.g.updateMatrixWorld(true);
    A.set(0.27, 0.62, 0.34).applyMatrix4(p.g.matrixWorld);
    b.rod.m.position.copy(A);
    b.rod.m.rotation.set(tug * 2 - 0.1 + 0.03 * sin(t * 1.3 + b.i), k.yaw, 0, 'YXZ');
    b.rod.m.updateMatrixWorld();
    B.set(0, 1.9 * cos(0.95), 1.9 * sin(0.95)).applyMatrix4(b.rod.m.matrixWorld);
    b.rod.f.position.set(B.x + s * 0.12, SEA + 0.03 + 0.02 * sin(t * 2.1) + tug, B.z + c * 0.12);
    const q = b.rod.l.geometry.attributes.position;
    q.setXYZ(0, B.x, B.y, B.z);
    q.setXYZ(1, b.rod.f.position.x, b.rod.f.position.y, b.rod.f.position.z);
    q.needsUpdate = true;
    b.rod.l.frustumCulled = false;
  }
}
const Q9 = new T.Quaternion();
function turned(a, b, u, s) {
  const d = max(-1, min(1, (a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w) * s)),
    w = Math.acos(d),
    n = sin(w),
    i = n < 1e-3 ? 1 - u : sin((1 - u) * w) / n,
    j = (n < 1e-3 ? u : sin(u * w) / n) * s;
  return Q9.set(a.x * i + b.x * j, a.y * i + b.y * j, a.z * i + b.z * j, a.w * i + b.w * j).normalize();
}
// The nearest place to stand up where nobody and nothing is already
function room(b, x, z) {
  const ok = (x, z) => !blocked(x, z, 0.3) && !birds.some(o => o !== b && !o.k.hidden && hypot((o.rag ? o.rag.x : o.x) - x, (o.rag ? o.rag.z : o.z) - z) < 0.86);
  if (ok(x, z)) return [x, z];
  for (let q = 0.2; q < 2; q += 0.2)
    for (let i = 0; i < 12; i++) {
      const a = b.i + (i * PI) / 6;
      if (ok(x + cos(a) * q, z + sin(a) * q)) return [x + cos(a) * q, z + sin(a) * q];
    }
  return [x, z];
}
function birdDo(b, dt) {
  const k = b.k,
    p = k.p;
  b.t += dt;
  if (b.st === 'gone') {
    if (b.t > 1.4 && !(b.out && fight.F.on)) {
      const { cold, hp } = b;
      wash(b, b.home[0], b.home[1]);
      if (fight.F.on) Object.assign(b, { cold, hp }); // back in the fight, as hurt as before
      k.y = 2.2;
      b.drop = 0;
    }
    return;
  }
  if (b.rag || b.old || b.st !== 'stand') b.rod.visible = false;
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
    if (r.bump) {
      // tumbled into somebody: they feel it
      const o = birds.find(o => o.k === r.bump);
      r.bump = null;
      if (was > 3 && o?.st === 'stand' && !o.rag && !(o.hitR?.t < 0.5) && !o.plan?.go && on('hits')) shocked(o, r), takeHit(o, V(o.x - r.x, 0, o.z - r.z), 0.4, min(1, was * 0.12)), o.k.bonk(3), snd.thud(0.5);
    }
    if (r.awake && was > 0.5 && r.y < hAt(r.x, r.z) + 0.55) {
      // sliding: a groove in the snow, and a smear along it
      const a = atan2(-(r.P[0].z - r.P[0].oz), r.P[0].x - r.P[0].ox);
      if (on('trails')) trails.add(r.x, r.z, 0.3, 0, [1, 1, 1], 0.22);
      if (b.hp <= 0 && on('mess') && F.gore && random() < 0.55) blood.add(r.x + r2() * 0.1, r.z + r2() * 0.1, 0.26, a, wetRed, 0.4, random() * 9, 0.6);
    }
    if (b.how === 'boom' || b.how === 'flame') if (random() < dt * 9) puff(r.x, r.y + 0.2, r.z, r2() * 0.2, 0.8, r2() * 0.2, 0.3, 1.2, SMOKE[1], -0.4, 0.4);
    // knocked down but not out: once it has nearly stopped it gets up from where it lies
    if (b.wake && b.t > 0.9 && (r.speed < 0.9 || b.t > 2.4)) {
      if (on('lives') && (r.x < -8.2 || r.x > shoreX(r.z) || r.z < -3.3 || r.z > 5.8)) {
        // out of town or in the sea: gone in a puff of snow, and dropped back in where it lives
        for (let i = 0; i < 14; i++) puff(r.x + r2() * 0.4, r.y, r.z + r2() * 0.4, r2(), 1 + random(), r2(), 0.3, 0.6, ICY[0], 1, 0.8);
        b.rag = null;
        b.st = 'gone';
        b.t = 0.6;
        k.show(false);
        return;
      }
      b.from = { p: p.tilt.position.clone(), q: p.tilt.quaternion.clone(), f: p.fl.map(f => f.quaternion.clone()), h: p.head.quaternion.clone() };
      b.st = 'up';
      b.t = 0;
      [b.x, b.z] = room(b, r.x, r.z);
      k.yaw = k.face = r.yaw();
      b.rag = null;
      k.dizzy = 2;
      return;
    }
    const out = on('popup') ? lane.BACK : 8; // how long somebody who is out stays there
    if (b.t > out - 0.4) {
      p.tilt.position.y -= (b.t - out + 0.4) * 1.3;
      if (b.t > out) {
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
  } else if (b.st === 'stand' && on('lives') && b.drop === undefined) {
    [vx, vz] = live(b, dt);
    if (b.rag || b.old) return;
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
  const lives = on('lives') && b.st === 'stand' && b.drop === undefined,
    slide = b.run && !on('lives') ? 1 : b.plan?.go;
  // with a life of its own it looks where it is going, or at whoever it is with, and only now and then at you
  k.look = b.st !== 'stand' ? null : !lives ? [me.x, me.z] : b.busy > 0 && b.with ? [b.with.x, b.with.z] : b.plan?.mate ? [b.plan.mate.x, b.plan.mate.z] : b.plan?.path[0] ? [b.x + sin(k.yaw) * 4, b.z + cos(k.yaw) * 4] : null;
  if (slide || !lives) k.pose(t, dt, vx, vz);
  else k.pose(t, dt);
  bearing(b, b.st === 'stand' && !(k.lie > 0.12) ? 1 - min(1, k.dk || 0) : 0);
  if (on('steps') && ['stand', 'dance'].includes(b.st) && !(k.dk > 0.01)) {
    // the feet have to keep up with a body that is being knocked about
    const g = b.gait,
      ox = b.fx * 0.35,
      oz = b.fz * 0.35,
      hurt = b.st === 'dance' || !!b.hitR || hypot(ox, oz) > 0.02;
    g.leash = b.st === 'dance' ? 0.03 : hurt ? 0.06 : 0;
    if (b.st === 'dance') (vx = max(-2, min(2, (ox - g.ox) / dt))), (vz = max(-2, min(2, (oz - g.oz) / dt)));
    g.ox = ox;
    g.oz = oz;
    if (g.skid > 0.02 && random() < dt * 40) puff(b.x + ox + r2() * 0.2, hAt(b.x, b.z) + 0.05, b.z + oz + r2() * 0.2, r2(), 0.6 + random(), r2(), 0.1, 0.45, ICY[0]);
    if (k.lie < 0.12) b.gait.walk(dt, slide ? 0 : vx, slide ? 0 : vz, onIce(b.x, b.z)), b.gait.body(t);
  }
  p.g.position.x += b.fx * 0.35;
  p.g.position.z += b.fz * 0.35;
  const c = cos(k.yaw),
    s = sin(k.yaw);
  p.tilt.rotation.x += (b.fz * c + b.fx * s) * 0.9;
  p.tilt.rotation.z -= (b.fx * c - b.fz * s) * 0.9;
  p.tilt.rotation.y += b.tw || 0;
  if (b.hitR && !on('lives')) {
    const q = hitTick(b, dt);
    if (q) (b.x += q[0] * dt), (b.z += q[1] * dt);
  }
  const was = b.hitR?.w;
  if (b.st === 'stand') hitPose(b, t);
  if (b.po && on('lives')) posed(b, dt);
  else b.rod.visible = false;
  p.head.rotation.x -= (b.fz * c + b.fx * s) * 0.8;
  bearArms(b, dt);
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
    // turned about its middle, and always the same way round, even from upside down
    const h1 = A.set(0, 0.45, 0).applyQuaternion(p.tilt.quaternion).add(p.tilt.position),
      h0 = B.set(0, 0.45, 0).applyQuaternion(b.from.q).add(b.from.p);
    b.from.s ??= b.from.q.dot(p.tilt.quaternion) < 0 ? -1 : 1;
    p.tilt.quaternion.copy(turned(b.from.q, p.tilt.quaternion, e, b.from.s));
    p.tilt.position.copy(h0.lerp(h1, e)).sub(C.set(0, 0.45, 0).applyQuaternion(p.tilt.quaternion));
    p.tilt.position.y += sin(u * PI) * 0.25;
    p.fl.forEach((f, i) => f.quaternion.slerp(b.from.f[i], 1 - e));
    p.head.quaternion.slerp(b.from.h, 1 - e);
    if (u >= 1) (b.st = 'stand'), (b.wake = false), fight.F.on && k.effect(''), on('lives') ? ((b.plan = null), (b.think = 0.9)) : ((b.home[0] = b.x = max(-6, min(6, b.x))), (b.home[1] = b.z = max(-2, min(1.6, b.z)))), k.feel('angry', 2);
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
// ---- walking about: a stick on the glass or W A S D. x is right, y is forwards, as seen by the camera
const START = { x: me.x, z: me.z },
  walk = { x: 0, y: 0, keys: {}, vx: 0, vz: 0, roam: false };
// walking into something: it stops you, and if it can move, you push it
function press2(s, q, r, F, dt, vx, vz) {
  const x = q.x,
    z = q.z;
  s.out(q, r);
  if (!s.thing || (q.x === x && q.z === z)) return;
  const nx = x - q.x,
    nz = z - q.z;
  if (vx * nx + vz * nz > 0.2 * hypot(nx, nz)) heavy.lean(s, nx, nz, F, dt);
}
function walkTick(dt) {
  const K = walk.keys,
    kx = (K.d ? 1 : 0) - (K.a ? 1 : 0),
    ky = (K.w ? 1 : 0) - (K.s ? 1 : 0);
  const gone = thumb === null && coast.now < coast.until; // the left thumb is on its way to the Quick button
  let x = walk.x || kx || (gone ? coast.x : 0),
    y = walk.y || ky || (gone ? coast.y : 0),
    l = hypot(x, y);
  if (!on('walk') || range.on || me.dash) x = y = l = 0;
  if (l > 1) (x /= l), (y /= l), (l = 1);
  if (l > 0.08 && !walk.roam) {
    // the camera leaves its post and comes along
    walk.roam = true;
    $('hint').classList.add('off');
    if (mode === 'follow') setView('town');
    if (!first && on('shoulder') && !range.out) setView('shoulder');
    if (!first && mode !== 'shoulder') (orbit.d = min(orbit.d, 6.5)), (orbit.el = max(orbit.el, 0.36));
    walk.roam = true;
  }
  me.slCool = max(0, (me.slCool || 0) - dt);
  if (me.out || (range.on && me.sl)) (me.sl = 0), (x = y = l = 0);
  const a = first ? eye.yaw + PI : orbit.az, // the camera looks towards (-sin a, -cos a)
    fx = -sin(a),
    fz = -cos(a),
    top = 2.7 * (sky.storm > 0.5 ? 0.8 : 1) * (aimed() ? 0.55 : 1) * (snow.on && snow.s > rules().tap ? rules().slow : 1),
    ice = onIce(me.x, me.z),
    k = min(1, dt * (ice ? 1.6 : 9));
  walk.vx += ((fx * y - fz * x) * top - walk.vx) * k;
  walk.vz += ((fz * y + fx * x) * top - walk.vz) * k;
  if (me.dash) return void (walk.vx = walk.vz = 0);
  if (me.sl) sliding(dt, l > 0.3 ? atan2(fx * y - fz * x, fz * y + fx * x) : null, ice);
  else if (mode === 'shoulder' && !queue && !snow.on && snow.swing > 0.25 && (aiming.want || l <= 0.08)) me.yaw += turn(me.yaw, orbit.az + PI) * min(1, dt * 12);
  const v = hypot(walk.vx, walk.vz);
  // standing still, something heavy that slides into you moves you along
  if (v < 0.02 && !heavy.list.some(p => p.w.on && !p.w.K.light && hypot(p.x - me.x, p.z - me.z) < 1.2)) return;
  const q = { x: me.x + walk.vx * dt, y: 0.4, z: me.z + walk.vz * dt };
  q.ox = q.x;
  q.oy = 0.4;
  q.oz = q.z;
  for (const o of solids) o.off || o.light || press2(o, q, 0.32, 175, dt, walk.vx, walk.vz);
  if (hypot(q.x - FIRE[0], q.z - FIRE[1]) < 0.85) {
    const d = hypot(q.x - FIRE[0], q.z - FIRE[1]) || 0.01;
    q.x = FIRE[0] + ((q.x - FIRE[0]) / d) * 0.85;
    q.z = FIRE[1] + ((q.z - FIRE[1]) / d) * 0.85;
  }
  for (const b of birds) {
    if (b.k.hidden || b.rag || b.st !== 'stand') continue;
    const dx = q.x - b.x,
      dz = q.z - b.z,
      d = hypot(dx, dz) || 0.01;
    if (me.sl && d < 0.8 && me.sv > 2.8) {
      // skittles, as they do to each other
      b.wake = true;
      b.plan = null;
      limp(b, V(sin(me.yaw), 0, cos(me.yaw)), 3, 3, 0.1, r2());
      feathers(b.x, 0.6, b.z, 6);
      say(pick(['Strike!', 'Oof!', 'Coming through!']), b.x, 1.9, b.z, '#ffd83d');
      fight.hit(b, me);
      me.sv *= 0.7;
      snd.thud(0.7);
    } else if (d < 0.74) (q.x = b.x + (dx / d) * 0.74), (q.z = b.z + (dz / d) * 0.74);
  }
  // as far as the hills and the water's edge
  const far = hypot(q.x, q.z);
  if (far > 13) (q.x *= 13 / far), (q.z *= 13 / far);
  q.x = min(q.x, shoreX(q.z) - 0.45);
  if (fight.F.on) (q.x = max(-7.8, q.x)), (q.z = max(-3.1, min(5.6, q.z))); // the street is the ring
  if (me.sl && hypot(q.x - me.x, q.z - me.z) < me.sv * dt * 0.4) me.sv *= Math.exp(-14 * dt); // up against something
  me.x = me.x0 = q.x;
  me.z = me.z0 = q.z;
  if (!first && l > 0.08 && !me.sl && !queue && !snow.on && snow.swing > 0.25 && !aimed()) me.yaw += turn(me.yaw, atan2(walk.vx, walk.vz)) * min(1, dt * 10);
  // it swings round behind you by itself, unless you are looking about
  if (!first && !ptr && l > 0.08 && !me.sl && !aimed()) orbit.az += turn(orbit.az, me.yaw + PI) * min(1, dt * 0.9) * (0.35 * abs(x) + max(0, y));
}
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
  if (me.rag) {
    if (dt > 0) me.rag.tick(dt);
    tuck(true);
    return void me.gait.place(1, true, 0);
  }
  const mv = dt > 0 ? [(me.x - (me.px ?? me.x)) / dt, (me.z - (me.pz ?? me.z)) / dt] : [0, 0];
  me.px = me.x;
  me.pz = me.z;
  if (me.sl || k.lie > 0.02) k.pose(t, dt, me.sl ? walk.vx : 0, me.sl ? walk.vz : 0);
  else k.pose(t, dt);
  tuck(k.lie > 0.12);
  if (k.lie > 0.12) return void me.gait.place(1, !k.hidden, 0);
  if (on('steps') && dt > 0) me.gait.walk(dt, ...mv, onIce(me.x, me.z)), me.gait.body(t);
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
  if (gun === 'snowball') {
    // up and back while it winds up, then over the top. An empty flipper until there is snow in it again
    const u = snow.up,
      f = snow.swing < 0.3 ? sin(min(1, snow.swing / 0.09) * PI * 0.5) * (1 - max(0, snow.swing - 0.12) / 0.18) : 0;
    p.fl[0].rotation.set(-0.5 + u * 1.15 - f * 1.3, 0, -0.35 - u * 0.45);
    p.fl[1].rotation.set(-0.3 - u * 0.9 + f * 0.6, 0, 0.35 + u * 0.3);
    p.tilt.rotation.x += f * 0.32 - u * 0.2;
    p.tilt.rotation.y += f * 0.35 - u * 0.4;
    hand.position.set(-0.64 - u * 0.12, 0.6 + u * 0.12, 0.4 - u * 0.62); // low, so that it never hides who you are throwing at
    guns.snowball.visible = snow.ammo > 0 && snow.swing > 0.2;
    guns.snowball.scale.setScalar(1 + 0.15 * u);
  }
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
      p.tilt.rotation.x -= sin((1 + me.dash / WIND) * PI * 0.5) * (on('grips') ? 0.1 : 0.45);
      p.tilt.scale.y *= 0.86;
    }
  } else me.pump = 0;
  me.up = (me.up || 0) + ((busy() ? 1 : 0) - (me.up || 0)) * min(1, dt * (busy() ? 20 : 4));
  me.pitch = (me.pitch || 0) + ((aimed() || snow.on ? level(snow.at || centre()) : queue ? me.pitch || 0 : 0) - (me.pitch || 0)) * min(1, dt * 14);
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
  {
    const own = on('grips') && gun !== 'snowball',
      H = grips.HELD;
    if (gun !== 'snowball') guns[gun].visible = !own;
    for (const g in H) H[g].root.visible = own && g === gun;
    H.flame.hose.visible = H.flame.back.visible = own && gun === 'flame' && !k.hidden && hand.visible;
    if (on('grips') && !range.out && !range.on) {
      if (own) {
        // back to a plain standing body: the stance does the rest. Recoil still rocks it
        kickG.rotation.y *= 0.5;
        kickG.position.z = max(-0.14, kickG.position.z);
        kickG.rotation.x *= 0.6;
        p.tilt.rotation.x += max(0, me.rec) * 0.15; // it leans into the shot, so the front flipper keeps its hold
      }
      if (me.up > 0.5) me.act.look(C.set(me.x + sin(me.yaw) * 9, 1.2 + (me.pitch || 0) * 9, me.z + cos(me.yaw) * 9), 0.1);
      grips.pose(p, hand, kickG, {
        gun, t,
        up: me.up,
        wind: snow.up,
        since: t - (me.shotAt ?? -9),
        pitch: me.pitch,
        at: me.up > 0.02 ? (queue ? aim : aimed() || snow.on ? snow.at || centre() : aim) : null,
        snap: !dt,
        ease: min(1, dt * 22),
        spin: me.barrels.rotation.z,
        swing: me.dash > 0.2 ? me.dash - 0.2 : -1,
        walk: min(1, hypot(...mv) / 2),
        empty: !guns.snowball.visible,
      });
    }
  }
  if (on('steps')) me.gait.place(0, !k.hidden);
  else me.gait.hide();
}
// up at the shoulder: aiming, winding up, shooting, and for a moment after
function busy() {
  return snow.on || !!queue || aimed() || !!me.dash || t - (me.shotAt ?? -9) < 1.3;
}
// how far up or down something is from where you hold it
function level(p) {
  return max(-0.5, min(0.6, atan2(p.y - (me.k.y || 0) - 0.85, max(0.8, hypot(p.x - me.x, p.z - me.z)))));
}
// ---- the view --------------------------------------------------------------------------------------------------------------
const orbit = { az: -0.3, el: 0.17, d: 10.4 },
  eye = { yaw: PI, pitch: -0.08, k: 0 },
  now1 = { az: -0.3, el: 0.17, d: 10.4, x: 1, y: 1, z: 0.1, wall: 99 }, // where the camera really is, always on its way to orbit
  cut = { k: 1, p: V(0, 0, 0), q: new T.Quaternion() }; // changing view: a short flight, not a jump
let lifted = 0,
  mode = 'town',
  who = 0,
  walls = [];
function setView(m) {
  if (m === 'first') range.leave?.();
  cut.p.copy(range.on ? cam.position : lens.eye);
  cut.q.copy(cam.quaternion);
  cut.k = on('camera') && !calm ? 0 : 1;
  if (m === 'follow' && mode !== 'follow') orbit.d = min(orbit.d, 5);
  if (m !== 'follow' && mode === 'follow') Object.assign(orbit, { d: 10.4, el: 0.17, az: -0.3 });
  if (m === 'town' && walk.roam && !first) Object.assign(orbit, { d: 10.4, el: 0.17, az: -0.3 }), (walk.roam = false);
  if (m === 'follow') walk.roam = false;
  if (m === 'shoulder') walk.roam = true;
  if (m === 'town' || m === 'follow') aimAway();
  if (first && m === 'shoulder') orbit.az = eye.yaw - PI;
  if (m === 'first') eye.yaw = mode === 'shoulder' ? orbit.az + PI : me.yaw;
  mode = m;
  first = m === 'first';
  $('cross').hidden = $('bAim').hidden = !(m === 'shoulder' || (first && on('shoulder')));
  $('bSide').hidden = m !== 'shoulder';
  unwind(false);
  hud1();
  document.body.classList.toggle('over', m === 'shoulder');
  $('bView').textContent = { town: 'View: Town', shoulder: 'View: Shoulder', first: 'View: First person', follow: 'View: Follow' }[m];
  $('bWho').hidden = m !== 'follow';
  $('bWho').textContent = birds[who].soul.name;
}
// Snowballs have two buttons of their own: Throw for the right thumb, Quick for the left
// the two buttons are for every weapon, wherever there is a cross to aim with
function armed() {
  return (gun === 'snowball' || on('power')) && !range.on && !range.out && (mode === 'shoulder' || (first && on('shoulder')));
}
let shownHow = false;
function hud1() {
  const s = armed(),
    verb = gun === 'snowball' ? 'Throw' : gun === 'mackerel' ? 'Swing' : 'Fire';
  $('bThrow').firstChild.textContent = verb;
  $('bThrow').setAttribute('aria-label', `${verb}. Tap for a quick one, hold for a strong one`);
  document.body.classList.toggle('snow', s);
  $('hint').textContent = s ? (throws.POUR.includes(gun) ? `Hold ${verb}. It builds up the longer you hold.` : `Tap ${verb} for a quick one. Hold it for far and hard.`) : 'Push the pad to walk. Tap to shoot, drag to look around.';
  $('bThrow').hidden = !s;
  if (s && !shownHow) (shownHow = true), $('hint').classList.remove('off');
  $('bFast').hidden = !s || !on('quick');
  $('bSlide').hidden = !on('glide') || !(s || first || mode === 'shoulder') || range.on;
  $('bFight').hidden = !on('fight');
}
// Aiming, the shot goes where the cross is, wherever the finger is
function aimed() {
  return aiming.want && (mode === 'shoulder' || first);
}
// The cross is on somebody's hat, or a finger's breadth beside them: on a phone that looks like a hit, so it is one
function fair(h, o = cam.position, d = cam.getWorldDirection(new T.Vector3())) {
  if (h.bird || h.prop?.kind === 'board') return null;
  let best = null;
  for (const b of birds) {
    if (b.k.hidden || b.st !== 'stand' || b.rag) continue;
    const g = b.k.p.g.position,
      z = ((g.x - o.x) * d.x + (g.z - o.z) * d.z) / (d.x * d.x + d.z * d.z || 1),
      side = hypot(o.x + d.x * z - g.x, o.z + d.z * z - g.z),
      up = o.y + d.y * z - g.y;
    if (z > 0.3 && z < h.d && side < 0.43 && up > 0 && up < 1.75 && (!best || z < best.z)) best = { bird: b, z, p: V(g.x, g.y + max(0.35, min(1.15, up)), g.z) };
  }
  return best;
}
let near1 = 0; // where the focus really is, on its way to whoever stands in front
// How far to focus: on what was asked for, or on somebody standing in front of it
function inFront(far, from = 1.9) {
  C.set(0, 0, -1).applyQuaternion(cam.quaternion);
  let to = far;
  for (const b of birds) {
    if (b.k.hidden || b.st === 'gone') continue;
    A.copy(b.k.p.g.position).sub(cam.position);
    const z = A.dot(C) + 0.7 * C.y;
    if (z < from || z > to - 0.3) continue;
    // how far off the middle of the picture they are, sideways, and whether the middle is between their feet and their hat
    const x = abs(A.x * -C.z + A.z * C.x) / (hypot(C.x, C.z) || 1),
      up = C.y * z - A.y;
    if (x < 0.55 && up > -0.05 && up < 1.75) to = z;
  }
  return to;
}
const behindWall = (o, d, far) => {
  ray.set(o, d);
  ray.far = far + 0.4;
  const h = ray.intersectObjects(walls, false)[0];
  return h ? max(0, h.distance - 0.4) : 99;
};
function look(dt) {
  if (range.on) {
    range.look(dt);
    standBack(cam, range.far() || lens.d, on('lens') && range.far() ? 1 : 0, calm ? 0 : dt, innerWidth < innerHeight, behindWall);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    uPt.value = (innerHeight * R.getPixelRatio() * 0.5) / Math.tan((cam.fov * PI) / 360);
    range.labels();
    return;
  }
  shake *= Math.exp(-7 * dt);
  const j = shake * 0.22;
  cut.k = min(1, cut.k + dt / 0.7);
  viewGun.visible = first && !me.dash && cut.k > 0.8;
  me.k.p.g.visible = !range.out && !viewGun.visible;
  aimEase(dt, calm);
  if (viewGun.visible || first) {
    cam.fov = innerWidth < innerHeight ? 74 : 62;
    cam.position.set(me.x, 1.22 - 0.72 * min(1, me.k.lie || 0) + hAt(me.x, me.z), me.z);
    eye.k += (0 - eye.k) * min(1, dt * 6);
    if (aiming.a) zoomFirst(gun, innerWidth < innerHeight);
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
    if (on('grips')) inSight(gun, o);
    else inSight('none', o);
    if (gun === 'snowball') o.position.set(w + 0.08, -0.3 + snow.up * 0.2, -0.62 + snow.up * 0.12), (o.visible = snow.ammo > 0 && snow.swing > 0.2);
  } else {
    const tall = innerWidth < innerHeight,
      soft = on('camera') && !calm,
      n = now1,
      b = birds[who],
      f = mode === 'follow',
      G = f ? (b.rag ? [b.rag.x, b.rag.y + 0.35, b.rag.z] : [b.k.p.g.position.x, b.k.p.g.position.y + 0.8, b.k.p.g.position.z]) : walk.roam ? [me.x, hAt(me.x, me.z) + 0.95, me.z] : [1, tall ? 0.9 : 1.25, 0.1],
      e = k => (soft ? 1 - Math.exp(-k * dt) : 1);
    cam.fov = tall ? 62 : 46;
    n.az += (orbit.az - n.az) * e(mode === 'shoulder' ? 24 : 11);
    n.el += (orbit.el - n.el) * e(11);
    n.d += (orbit.d - n.d) * e(8);
    ['x', 'y', 'z'].forEach((a, i) => (n[a] += (G[i] - n[a]) * e(mode === 'shoulder' ? 16 : walk.roam && !f ? 9 : 5)));
    const el = lean(n.el, n.x, n.z, n.az, n.d + lens.skip, soft ? dt : 0),
      c = cos(el);
    A.set(sin(n.az) * c, sin(el), cos(n.az) * c);
    B.set(n.x, max(n.y, 0.9), n.z);
    if (soft) {
      // whatever solid stands between pulls it in, quickly, and lets it out slowly
      ray.set(B, A);
      ray.far = n.d + 0.4;
      const h = ray.intersectObjects(walls, false)[0],
        w = h ? max(1.6, h.distance - 0.4) : 99;
      n.wall = w < n.wall ? w : n.wall + (w - n.wall) * min(1, dt * 2.5);
    } else n.wall = 99;
    if (mode === 'shoulder') {
      eye.k += (0 - eye.k) * min(1, dt * 6);
      behind(n, n.az, gun, tall, cam.aspect, (o, d, far) => {
        ray.set(o, d);
        ray.far = far + 0.3;
        return ray.intersectObjects(walls, false)[0]?.distance ?? 99;
      });
    } else {
      cam.position.copy(B).addScaledVector(A, min(n.d, n.wall));
      cam.position.y = max(hAt(cam.position.x, cam.position.z) + 0.4, cam.position.y - (f ? 0 : 0.25));
      cam.lookAt(n.x, n.y, n.z);
    }
    cam.position.x += r2() * j;
    cam.position.y += r2() * j;
    cam.rotateZ(r2() * j * 0.06);
  }
  // a tree the camera is in, or one between it and you, steps aside
  for (const o of trees) {
    const px = cam.position.x,
      pz = cam.position.z,
      dx = me.x - px,
      dz = me.z - pz,
      u = max(0, min(1, ((o.position.x - px) * dx + (o.position.z - pz) * dz) / (dx * dx + dz * dz || 1)));
    o.visible = !walk.roam || hypot(px + dx * u - o.position.x, pz + dz * u - o.position.z) > 1.15 * o.scale.x;
  }
  if (cut.k < 1) {
    const u = cut.k * cut.k * (3 - 2 * cut.k);
    cam.position.lerpVectors(cut.p, C.copy(cam.position), u);
    cam.quaternion.slerpQuaternions(cut.q, cam.quaternion.clone(), u);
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
  if (window.testburg.meLook) {
    // tests only: a close look at how you hold it
    const [az, h, d] = window.testburg.meLook,
      y = hAt(me.x, me.z);
    cam.fov = 40;
    cam.position.set(me.x + sin(me.yaw + az) * d, y + h, me.z + cos(me.yaw + az) * d);
    cam.lookAt(me.x + sin(me.yaw) * 0.25, y + 0.8, me.z + cos(me.yaw) * 0.25);
  }
  // a panel over the bottom of a phone: slide the town up into what is left to see
  const open = $('menu'),
    // held upright the buttons cover the lower part, so the cross and everything round it sit a little higher
    up = !open.hidden && innerWidth < 900 && innerHeight > 480 ? open.offsetHeight * 0.55 : !$('cross').hidden && innerWidth < innerHeight ? innerHeight * 0.12 : 0;
  lifted += (up - lifted) * (calm ? 1 : min(1, dt * 9));
  if (lifted > 0.5) cam.setViewOffset(innerWidth, innerHeight, 0, lifted, innerWidth, innerHeight);
  else if (cam.view?.enabled) cam.clearViewOffset();
  // the 85 mm lens steps back from here. Not over the shoulder or in first person: there the camera stays, and Aim brings things closer
  {
    const L = window.testburg.look,
      play = first || mode === 'shoulder';
    standBack(cam, L ? L[2] : play ? 0 : min(now1.d, now1.wall), on('lens') && (L || !play) ? 1 : 0, calm || L ? 0 : dt, innerWidth < innerHeight, behindWall);
    if (play && !L) sight(cast, dt, calm, on('lens'), inFront);
    else if (lens.k) {
      // somebody stepping in front of the lens gets the focus, instead of filling the picture as a blur
      const to = inFront(lens.focus, lens.skip + 0.3);
      near1 = near1 && dt > 0 && !L ? near1 + (to - near1) * min(1, dt * 6) : to;
      lens.focus = near1;
    }
  }
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  uPt.value = (innerHeight * R.getPixelRatio() * 0.5) / Math.tan((cam.fov * PI) / 360);
  uLean.value.y = first ? 0.2 : mode === 'shoulder' ? 0.9 : lens.skip + min(2, orbit.d * 0.25); // through its own eyes, the smoke of the gun belongs right in front of you
  // somebody right beside the camera would only be a piece of a penguin: they step out of the picture
  for (const b of birds) {
    const g = b.k.p.g.position,
      d = hypot(g.x - cam.position.x, g.z - cam.position.z),
      close = mode === 'shoulder' && b.st === 'stand' && !b.rag && d < (aimed() ? 1.7 : 1) + (b.near ? 0.15 : 0);
    if (close !== !!b.near && (close ? !b.k.hidden : true)) b.k.show(!close), (b.near = close);
  }
  crossTick();
}
// what the cross is on, and how far away it is
let told = '';
function crossTick() {
  if ($('cross').hidden) return;
  $('cross').style.transform = `translateY(${-round(lifted)}px)`;
  const h = aiming.hit,
    f1 = aimed() && h && fair(h),
    man1 = h?.prop?.man && !h.prop.dead,
    who1 = f1 ? f1.bird.soul.name : h?.bird ? h.bird.soul.name : h?.prop?.kind === 'board' ? 'Target' : man1 ? 'Snowman' : '',
    m = f1 ? round(hypot(f1.p.x - me.x, f1.p.z - me.z)) : h && h.mat !== 'sky' ? round(hypot(h.p.x - me.x, h.p.z - me.z)) : 0,
    s = who1 && fight.F.on && (h.bird || f1?.bird) ? `${who1} ${max(0, round(fight.F.kind === 'snow' ? 100 - (f1 || h).bird.cold : ((f1 || h).bird.hp / fight.TOUGH) * 100))}%` : m > 3 || who1 ? `${who1} ${m} m`.trim() : '';
  if (s !== told) $('crossT').textContent = told = s;
  $('cross').classList.toggle('on', !!who1);
  $('cross').classList.toggle('in', aiming.want);
}
function setAim(v) {
  if (!on('shoulder') || !(first || mode === 'shoulder')) v = false;
  if (!v) aiming.zoom = 1;
  aiming.want = v;
  $('bAim').setAttribute('aria-pressed', String(v));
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
    drum(x, z, 0.07, -1, 2);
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
        { air: 0.45, gap: 0.05, turns: 4, fall: 11 },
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
let wasLive = true;
function apply() {
  const n = k => (on(k) ? 1 : 0);
  Object.assign(U.uF1.value, { x: n('light'), y: n('light'), z: n('warp'), w: n('cap') });
  Object.assign(U.uF2.value, { x: n('haze'), y: n('wear'), z: n('weave'), w: n('ice') });
  U.uF3.value.x = n('sparkle');
  POND.on = uG.w.value.x = n('pond');
  for (const b of birds) if (b.form && (b.form.h !== 1 || b.form.w !== 1) !== on('bodies')) shape(b, on('bodies'));
  if (on('lives') !== wasLive) {
    wasLive = on('lives');
    for (const b of birds) if (b.st === 'stand') wash(b, ...b.home);
  }
  develops(n('film'), n('real'), !after || on('ink')); // Before always has its outlines
  uShape.value = n('shapes');
  uLean.value.x = n('lean');
  uFit.value = n('costume');
  $('stick').hidden = !on('walk');
  for (const p of props) if (p.kind === 'board') p.m.visible = (!p.dead || on('popup')) && on('far');
  for (const m of lane.list) if (m.lane) m.parts.forEach(p => ((p.m.visible = on('lane') && !p.dead), p.body && (p.body.off = !on('lane') || p.dead)));
  if (!on('shoulder') && (mode === 'shoulder' || aiming.want)) aimAway(), setView(first ? 'first' : 'town');
  $('cross').hidden = $('bAim').hidden = !(mode === 'shoulder' || (first && on('shoulder')));
  cloths.heavy = n('heavy');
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
  if ($('nOn')) $('nOn').textContent = NEW.every(f => F[f.key] || f.off) ? 'Turn these off' : 'Turn these on';
  $('ba').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(after === !!i)));
  document.querySelectorAll('#list input').forEach(i => (i.checked = F[i.name]));
}
let hour = 'dusk',
  skyT = 1;
// The sky crosses from one time of day to the next in a few seconds; the light it throws is swapped half way, while it is dimmed
function setHour(id, at) {
  hour = id;
  const was = now;
  if (!envs[id]) {
    // photograph the sky as it will be, then go back to where it was
    const st = uSt.value;
    aimTime(id);
    setTime(1, sun);
    uSt.value = 0;
    env(id);
    uSt.value = st;
  }
  aimTime(id, was);
  skyT = at || !on('sky') || calm ? 1 : 0;
  skySet(skyT);
  $('hours').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.value === id)));
}
let base = { i: 1, haze: 0.0045, env: 1 };
function skySet(u) {
  const e = u * u * (3 - 2 * u);
  setTime(e, sun);
  sun.position.copy(sun.dir).multiplyScalar(30).add(sun.target.position);
  aimAir(S.sd.value);
  uAir.value = now.shaft;
  if (u >= 0.5 || !scene.environment) scene.environment = env(hour);
  base = { i: now.i, haze: now.haze, env: (hour === 'night' ? 1 + 0.3 * e : 1) * (1 - 0.3 * sin(PI * u)) };
  mats.glass.emissiveIntensity = 0.3 + now.lamp * 0.9;
  halos.forEach((h, i) => (h.material.opacity = (i === halos.length - 1 ? 0.5 : 0.42) * (0.35 + now.lamp)));
}
function skyTick(dt) {
  if (skyT < 1) skySet((skyT = min(1, skyT + dt / 3.5)));
  weatherTick(dt, on('sky'), { position: lens.eye }, uPt.value, cloths.ease === 0.6);
  U.uF3.value.y = on('wind') ? min(2.6, sky.wind / 0.8) : 0;
  sun.intensity = base.i * sky.dim;
  scene.environmentIntensity = base.env * (0.55 + 0.45 * sky.dim);
  U.uHz.value.x = base.haze * sky.fog;
  uSt.value = sky.storm;
  uAir.value = now.shaft * (1 - sky.storm);
  // fresh snow settles into old tracks
  if (on('sky') && sky.snow > 0.05) trails.fade(dt * sky.snow * 0.09), blood.fade(dt * sky.snow * 0.06);
  if (on('sky') && sky.snow > 0.05 && on('cap')) U.uF1.value.w += (1 + sky.snow * 0.25 - U.uF1.value.w) * min(1, dt * 0.2);
  if (!on('town')) return ['wind', 'sea', 'fire'].forEach(n => hum(n, 400, 1, 0));
  hum('wind', 260 + 260 * sky.wind + 90 * sin(t * 0.7), 1.6, 0.03 + 0.05 * sky.wind + 0.015 * sin(t * 1.1), 'bandpass');
  hum('sea', 420 + 160 * sin(t * 0.55), 0.5, near(9.5, 1) * (0.09 + 0.05 * sin(t * 0.55)));
  hum('fire', 900, 0.5, near(...FIRE) * 0.05);
  if (random() < dt * 7) snd.crackle(near(...FIRE));
}
function reset() {
  endFight();
  for (const p of props) {
    mend(p);
    p.back = 0;
    if (p.pop !== undefined) (p.pop = undefined), p.m.scale.setScalar(p.s0);
    if (p.man?.lane && !on('lane')) (p.m.visible = false), p.body && (p.body.off = true);
  }
  if (scene.environment) skySet(skyT); // lamps that went out with a window
  events.length = 0;
  me.up = me.pitch = 0;
  me.shotAt = -9;
  me.load = null;
  Object.assign(snow, { on: false, s: 0, ammo: throws.CARRY, load: 0, cool: 0, swing: 9, up: 0 });
  throws.hide();
  lane.reset();
  roof.reset();
  birds.forEach(b => (b.cold = 0));
  Object.assign(me, { dash: 0, hitDone: false, px: undefined, x: START.x, z: START.z, x0: START.x, z0: START.z, yaw: PI });
  if (there && mode !== 'town') return tidyUp(), go(true);
  if (walk.roam && (mode === 'town' || mode === 'shoulder')) setView('town');
  walk.vx = walk.vz = 0;
  tidyUp();
}
function tidyUp() {
  birds.forEach((b, i) => {
    b.home = [CREW[i][2], CREW[i][3], CREW[i][4]];
    wash(b, b.home[0], b.home[1]);
    b.dir = 1;
    if (on('own') && b.look !== CREW[i][1]) dress(b, CREW[i][1]); // back in what it is known for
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
  PR = min(devicePixelRatio || 1, phone ? 1.5 : 2), // 1.5 is what version 3 was measured at; 1.75 was a third more to draw
  pace = new Pace(PR),
  pr = pace.at,
  still = 0;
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
  skyTick(dt);
  showTick(dt);
  for (const e of events) e.t += dt;
  if (queue) {
    if (queue.pour) aim.copy(snow.at || centre()), (me.load = throws.load(gun, snow.s, aimed()));
    else if (aimed() && queue.held) aim.copy(target());
    queue.t -= dt;
    while (queue && queue.t <= 0) {
      if (!first || queue.fresh) queue.fresh = false;
      shoot();
      if ((first || mode === 'shoulder') && on('kick')) eye.k += W[gun].kick * 0.035;
      queue.t += (W[gun].gap && me.load?.gap) || W[gun].gap || (gun === 'mackerel' ? 1.8 : 0.75);
      if (!W[gun].gap) me.lastT = t;
      if (--queue.n <= 0 && !queue.held) queue = null;
    }
  }
  if (me.dash) dashTick(dt);
  snowHand(dt);
  walkTick(dt);
  if (first && !queue && !me.dash) me.yaw = eye.yaw;
  place(dt);
  crowd.length = 0;
  for (const b of birds) {
    if (b.k.hidden || b.st === 'gone') continue;
    const g = b.k.p.g.position;
    if (b.rag) b.rag.P.slice(0, 3).forEach((p, i) => crowd.push([b.k, p.x, p.y, p.z, [0.31, 0.27, 0.25][i]]));
    else for (const [y, q] of [[0.34, 0.34], [0.72, 0.31], [1.12, 0.25]]) crowd.push([b.k, g.x, g.y + y, g.z, q]);
  }
  birds.forEach(b => birdTick(b, dt));
  propTick(dt);
  heavy.tick(
    dt,
    on,
    [range.on || me.k.hidden ? null : { x: me.x, y: hAt(me.x, me.z), z: me.z }, ...birds.map(b => (b.k.hidden || b.rag || b.old || b.st !== 'stand' ? null : { x: b.x, y: hAt(b.x, b.z), z: b.z }))],
    (p, v) => {
      const n = near(p.x, p.z) * min(1, v / 7);
      p.kind === 'ball' ? snd.pop(0.25 * n) : p.mat === 'snow' ? snd.snow() : snd.thud(0.25 + 0.7 * n);
      if (p.kind !== 'ball' && v > 2.5) for (let i = 0; i < 4; i++) puff(p.x + r2() * 0.4, p.m.position.y + 0.05, p.z + r2() * 0.4, r2(), 0.5 + random(), r2(), 0.12, 0.4, ICY[0]);
    },
    p => {
      // out at sea, or over the hills: it turns up at home again later
      for (let i = 0; i < 8; i++) puff(p.x + r2() * 0.3, p.m.position.y + 0.3, p.z + r2() * 0.3, r2(), 1 + random(), r2(), 0.2, 0.5, ICY[0]);
      p.dead = true;
      p.back = 0;
      p.m.visible = false;
      unhole(p);
      heavy.gone(p);
    },
  );
  lane.tick(dt, t, on);
  roof.tick(dt, on, slabbed);
  fightTick(dt);
  shotTick(dt);
  for (const l of loose) l.tick(dt, l === brass || l === shells ? b => b.clink++ < 2 && on('brass') && snd.clink(l === shells ? 0.55 : 1) : l === chunks ? null : null);
  sparks.tick(dt);
  tails.tick(dt);
  if (range.on || range.out) range.tick(dt, t, on);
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
    if (b.sway) b.sway.carry(dt, t, on('sway')), b.k.p.g.updateMatrixWorld(true);
  }
  const fit = on('costume');
  shapes.length = 0;
  for (const b of [...birds, me]) if (!b.k.hidden) shapes.push((b.shape = shapeOf(b.k, b.shape)));
  for (const b of birds) b.sway.hang(dt, t, b.k.hidden ? null : b.shape, on('sway'));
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
let testing = false;
function frame(ms) {
  requestAnimationFrame(frame);
  const took = min(1000, ms - last || 16),
    real = min(0.1, took / 1000);
  last = ms;
  hold = max(0, hold - real);
  const dt = min(real, 0.05) * (slowmo ? 0.2 : 1) * (hold > 0 ? 0.04 : 1);
  const c0 = performance.now();
  // shadows are drawn every other picture: half the work of the second most expensive pass, and nobody can see a sixtieth of a second
  // While there is a lot of smoke to draw they wait a little longer, so the two never land on the same picture for long
  still++;
  const due = still > (on('lean') && smog.now > 0.7 ? 2 : 1);
  if (due) still = 0;
  R.shadowMap.autoUpdate = due;
  draw(dt, real);
  R.shadowMap.autoUpdate = true;
  perf.frame(took, performance.now() - c0);
  acc += real;
  if (++frames && acc > 0.5) {
    fps = frames / acc;
    $('fps').textContent = Math.round(fps) + ' fps';
    // a phone that cannot keep up gets fewer pixels before it gets fewer effects
    if (!document.hidden && !testing && acc < 1.2 && pace.tick(fps)) (pr = pace.at), size();
    if (!testing) cloths.ease = pace.at < pace.top * 0.8 ? 0.6 : 1;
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
  develop(R, scene, cam, t);
}
// ---- fingers and keys --------------------------------------------------------------------------------------------------------
const view = $('view');
let ptr = null,
  two = null;
function target(x, y) {
  const mid = x === null || aimed();
  if (mid) (x = innerWidth / 2), (y = innerHeight / 2 - lifted);
  C.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2, 0.5).unproject(cam);
  const d = C.clone().sub(cam.position).normalize(),
    o = cam.position.clone().addScaledVector(d, lens.skip); // from where the view would start without the long lens
  if (!first && mode !== 'follow') {
    // start just beyond your own penguin, so a tap near it does not land behind it
    const D = hypot(me.x - o.x, me.z - o.z),
      ahead = ((me.x - o.x) * d.x + (me.z - o.z) * d.z) / (D || 1);
    if (ahead > 0.2) o.addScaledVector(d, max(0, (D - 0.6) / max(0.35, hypot(d.x, d.z))) * (D < 14 ? 1 : 0));
  }
  const h = cast(o, d, 90),
    near = mid && fair(h, o, d);
  if (near) return near.p;
  if (h.bird && !h.bird.rag) h.p.addScaledVector(d, 0.2);
  return h.p;
}
function fire1(x, y, held) {
  if (range.out) {
    if (held) return;
    const p = target(x, y);
    me.yaw = atan2(p.x - me.x, p.z - me.z);
    $('hint').classList.add('off');
    return range.fire(p);
  }
  if (gun === 'snowball') return void (held ? wind(aimed() ? null : target(x, y)) : throwAt(target(x, y), 0));
  if (me.dash || (queue && !queue.held)) return;
  if (armed()) return void (held ? wind(aimed() ? null : target(x, y)) : fireAt(target(x, y), 0));
  me.load = null;
  aim.copy(target(x, y));
  if (gun === 'sniper' || gun === 'shotgun' || gun === 'bazooka' || gun === 'harpoon' || gun === 'mackerel') {
    if (t - (me.lastT ?? -9) < 0.42) return;
    me.lastT = t;
  }
  queue = { n: W[gun].n, t: 0, held };
  did('fired ' + W[gun].name);
  $('hint').classList.add('off');
}
const wheel = d => {
  if (!aiming.want) return d < 0 && setAim(true);
  const z = aiming.zoom * (1 - d * 0.0015);
  z < 0.95 ? setAim(false) : (aiming.zoom = max(1, min(2.4, z)));
};
view.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('pointerup', e => e.button === 2 && setAim(false));
view.addEventListener('pointerdown', e => {
  wake();
  if (document.body.classList.contains('bare')) return bare(false);
  if (e.button === 2) return setAim(true); // the right button of a mouse, held
  if (ptr && !two && e.pointerType === 'touch' && !first) {
    // a second finger: pinch to come closer
    clearTimeout(ptr.timer);
    if (ptr.auto) (queue = null), (ptr.auto = false), unwind(false);
    ptr.far = true;
    two = { id: e.pointerId, x: e.clientX, y: e.clientY, d0: hypot(e.clientX - ptr.x, e.clientY - ptr.y) || 1, z0: orbit.d, m0: aiming.zoom };
    return;
  }
  if (ptr) return;
  view.setPointerCapture(e.pointerId);
  ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, far: false };
  ptr.timer = setTimeout(() => {
    if (ptr && !ptr.far && !range.on) (ptr.auto = true), fire1(ptr.x, ptr.y, true);
  }, 240);
});
view.addEventListener('pointermove', e => {
  if (ptr && two) {
    const q = e.pointerId === two.id ? two : e.pointerId === ptr.id ? ptr : null;
    if (!q) return;
    q.x = e.clientX;
    q.y = e.clientY;
    const by = hypot(two.x - ptr.x, two.y - ptr.y) / two.d0;
    if (mode === 'shoulder') {
      // spreading the fingers raises the long lens, and zooms it further
      if (aiming.want ? by < 0.7 : by > 1.25) setAim(!aiming.want), Object.assign(two, { d0: two.d0 * by, m0: 1 });
      else if (aiming.want) aiming.zoom = max(1, min(2.4, (two.m0 || 1) * by));
      return;
    }
    orbit.d = max(2.4, min(17, two.z0 / (by || 1)));
    return;
  }
  if (!ptr || e.pointerId !== ptr.id) return;
  const dx = e.clientX - ptr.x,
    dy = e.clientY - ptr.y;
  ptr.x = e.clientX;
  ptr.y = e.clientY;
  if (ptr.auto && !aimed()) return void (snow.on ? (snow.at = target(ptr.x, ptr.y)) : aim.copy(target(ptr.x, ptr.y)));
  if (hypot(ptr.x - ptr.x0, ptr.y - ptr.y0) > 9) ptr.far = true;
  if (!ptr.far && !ptr.auto) return;
  if (range.on) return range.drag(dx, dy);
  swing(dx, dy);
});
function swing(dx, dy) {
  const k = first || mode === 'shoulder' ? (aiming.a > 0 ? slowTurn(innerWidth < innerHeight) : 1) : 1;
  if (first) (eye.yaw += dx * 0.0042 * k), (eye.pitch = max(-0.7, min(0.6, eye.pitch + dy * 0.0036 * k)));
  else if (mode === 'shoulder') (orbit.az -= dx * 0.0062 * k), (aiming.pitch = max(-0.6, min(0.5, aiming.pitch - dy * 0.0046 * k)));
  else (orbit.az -= dx * 0.006), (orbit.el = max(0.04, min(1.15, orbit.el + dy * 0.004)));
}
const lift = e => {
  if (two && (e.pointerId === two.id || e.pointerId === ptr?.id)) return void ((two = ptr = null), 0);
  if (!ptr || e.pointerId !== ptr.id) return;
  clearTimeout(ptr.timer);
  if (ptr.auto) (queue = null), unwind(e.type === 'pointerup');
  else if (range.on) !ptr.far && e.type === 'pointerup' && range.go();
  else if (!ptr.far && e.type === 'pointerup') fire1(e.clientX, e.clientY, false);
  ptr = null;
};
view.addEventListener('pointerup', lift);
view.addEventListener('pointercancel', lift);
view.addEventListener('wheel', e => (e.preventDefault(), mode === 'shoulder' ? wheel(e.deltaY) : (orbit.d = max(2.4, min(17, orbit.d * (1 + e.deltaY * 0.001))))), { passive: false });
const press = (id, f) => ($(id).onclick = () => (wake(), did($(id).firstChild.textContent.trim()), f()));
// how it was set up last time, so a reload does not start all over
const keep1 = store.get('set', {}),
  remember = o => store.set('set', Object.assign(keep1, o));
$('guns').innerHTML = Object.entries(W)
  .map(([k, w]) => `<button value="${k}" aria-pressed="false">${w.name}</button>`)
  .join('');
const arm = k => {
  range.leave?.();
  gun = k;
  if (!testing && !rehearsal) remember({ gun: k });
  queue = me.load = null;
  unwind(false);
  for (const g in guns) guns[g].visible = g === gun;
  hud1();
  $('guns').querySelectorAll('button').forEach(q => q.setAttribute('aria-pressed', String(q.value === k)));
};
$('guns').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  arm(b.value);
  if (gun === 'snowball' && mode === 'town' && on('shoulder') && on('walk')) setView('shoulder'); // where the two buttons are
  b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm ? 'auto' : 'smooth' });
};
arm(W[keep1.gun] ? keep1.gun : 'shotgun');
for (const g in guns) guns[g].visible = g === gun;
$('hours').onclick = e => e.target.value && (remember({ hour: e.target.value }), setHour(e.target.value));
$('ba').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  after = b.value === 'after';
  apply();
};
$('list').innerHTML = LIST.filter(g => g[1].length)
  .map(([g, L]) => {
    const t = L === NEW;
    return `<fieldset${t ? ' class="try"' : ''}><legend>${g}</legend>${t ? `<p>${COUNT}. Switch one off and on to see what it does.</p><button type="button" id="nOn">Turn these off</button>` : ''}${L.map(
      f => `<label${f.status === 'trial' && f.since === LAST ? ' class="late"' : ''}><span>${TAG(f)}${f.name}${t ? `<small>${f.look}</small>` : ''}</span><input type="checkbox" role="switch" name="${f.key}" id="sw-${f.key}"></label>${t ? `<div class="say" role="group" aria-label="What you think of it"><button type="button" name="${f.key}" value="good">Good</button><button type="button" name="${f.key}" value="work">Needs work</button></div>` : ''}`,
    ).join('')}</fieldset>`;
  })
  .join('');
const VER = version.split('.')[0];
$('ver').textContent = 'Version ' + VER;
// the number on the menu is what still waits for a verdict
const waiting = () => {
  const n = NEW.filter(f => !said[f.key]).length;
  $('bMenu').innerHTML = n ? `Menu <b>${n} new</b>` : 'Menu';
  $('list').querySelectorAll('.say button').forEach(b => b.setAttribute('aria-pressed', String(said[b.name] === b.value)));
};
waiting();
$('list').addEventListener('click', e => {
  const b = e.target.closest('.say button');
  if (b) judge(b.name, b.value), waiting();
});
const save = () => {
  try {
    localStorage.setItem('testburg-on', JSON.stringify(F));
  } catch {}
};
if ($('nOn')) $('nOn').onclick = () => {
  const v = !NEW.every(f => F[f.key] || f.off);
  for (const f of NEW) F[f.key] = v && !f.off; // what is off to begin with stays off
  after = true;
  save();
  apply();
};
$('list').onchange = e => {
  F[e.target.name] = e.target.checked;
  after = true;
  try {
    localStorage.setItem('testburg-on', JSON.stringify(F));
  } catch {}
  apply();
};
const every = v => {
  for (const f of FEATURES.features) F[f.key] = v && !f.off;
  after = true;
  try {
    localStorage.setItem('testburg-on', JSON.stringify(F));
  } catch {}
  apply();
};
press('allOn', () => every(true));
press('allOff', () => every(false));
// one menu, four pages. It opens on the page used last
const PAGES = ['sheet', 'town', 'style', 'test'];
function page(id) {
  for (const n of PAGES) $(n).hidden = n !== id;
  $('tabs').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.value === id)));
  remember({ page: id });
  if (id === 'test') past();
}
const pane = (v = false) => {
  $('menu').hidden = !v;
  $('bMenu').setAttribute('aria-expanded', String(v));
  if (v) $('res').hidden = true;
};
page(PAGES.includes(keep1.page) ? keep1.page : 'sheet');
$('tabs').onclick = e => e.target.value && page(e.target.value);
press('bMenu', () => pane($('menu').hidden));
press('close', () => pane());
// nothing but the town, for a clean look or a picture. The next tap brings the buttons back
const bare = v => document.body.classList.toggle('bare', v);
press('bBare', () => (pane(), bare(true)));
const ready = () => birds.filter(b => b.st === 'stand' && !b.rag);
press('bDress', () => ready().forEach(b => restyle(b)));
press('bPlain', () => ready().forEach(b => restyle(b, CREW[b.i][1])));
const danceAll = f => ready().forEach((b, i) => ((b.hitR = null), (b.plan = { k: 'dance', path: [], x: b.x, z: b.z, secs: 4, mood: f(i) })));
press('bDance', () => {
  const m = (random() * EMOTES.length) | 0;
  danceAll(() => m);
});
press('bMix', () => danceAll(() => (random() * EMOTES.length) | 0));
// ---- one at a time: every emote, or every piece in a cupboard, on the penguin you are following
const CUPBOARD = { h: 'Hats', e: 'Faces', p: 'Scarves', x: 'Backs', sh: 'Shoes' };
function showOff(kind) {
  const L = kind === 'emote' ? EMOTES.map((e, i) => ({ n: emoteName(i), mood: i })) : WARDROBE[kind].filter(w => w[0] !== 'none').map(([id, n]) => ({ n, look: { f: 0, p: 'solid', [kind]: id } }));
  pane();
  show = { L, i: -1, t: 0, kind };
  $('tell').hidden = false;
  if (birds[who].st !== 'stand') who = max(0, birds.findIndex(b => b.st === 'stand'));
  $('hint').classList.add('off');
  // everybody else gives it some room
  for (const o of ready()) {
    if (o === birds[who] || hypot(o.x - birds[who].x, o.z - birds[who].z) > 3) continue;
    const q = flee(o, birds[who]);
    if (q) o.plan = { ...q, k: 'look', secs: 6 };
  }
  orbit.az = birds[who].k.yaw + (kind === 'x' ? 2.6 : 0.35); // what is worn on the back is seen from behind
  setView('follow');
  orbit.d = 3.8;
  next(1);
}
function next(by) {
  const S = show,
    b = birds[who];
  if (!S) return;
  if (b.st !== 'stand' || b.rag) return void (S.t = 0.5);
  S.i = (S.i + by + S.L.length) % S.L.length;
  const o = S.L[S.i];
  b.hitR = null;
  b.fright = 0;
  if (o.look) restyle(b, o.look), (S.t = 2.8), (b.plan = { k: 'show', path: [], secs: 99 });
  else b.k.calm(), (b.plan = { k: 'dance', path: [], x: b.x, z: b.z, secs: 9, mood: o.mood }), (S.t = 9);
  $('tellT').textContent = `${S.i + 1} of ${S.L.length}: ${o.n}`;
}
function showTick(dt) {
  if (!show || show.hold) return;
  const b = birds[who];
  if ((show.t -= dt) < 0 || (show.kind === 'emote' && b.plan?.k !== 'dance')) next(1);
}
function showEnd() {
  const kind = show?.kind;
  show = null;
  $('tell').hidden = true;
  birds[who].plan = null;
  if (kind && kind !== 'emote') restyle(birds[who], CREW[who][1]);
  if (kind) setView('town');
}
$('walk').innerHTML = `<button value="emote">Emotes</button>` + Object.entries(CUPBOARD).map(([k, n]) => `<button value="${k}">${n}</button>`).join('');
$('walk').onclick = e => e.target.value && showOff(e.target.value);
press('tellB', () => next(-1));
press('tellN', () => next(1));
press('tellH', () => {
  show.hold = !show.hold;
  $('tellH').setAttribute('aria-pressed', String(!!show.hold));
});
press('tellX', showEnd);
press('bView', () => setView({ town: on('shoulder') ? 'shoulder' : 'first', shoulder: 'first', first: 'follow', follow: 'town' }[mode]));
press('bAim', () => setAim(!aiming.want));
{
  // Throw: hold for as hard as you like, drag meanwhile to turn, let go to throw
  const b = $('bThrow'),
    q = $('bFast');
  let id = null,
    x = 0,
    y = 0,
    left = null;
  b.addEventListener('pointerdown', e => {
    if (id !== null) return;
    wake();
    e.preventDefault();
    id = e.pointerId;
    x = e.clientX;
    y = e.clientY;
    try {
      b.setPointerCapture(id);
    } catch {}
    b.classList.add('dn');
    wind();
  });
  b.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    swing(e.clientX - x, e.clientY - y);
    x = e.clientX;
    y = e.clientY;
  });
  const off = e => {
    if (e.pointerId !== id) return;
    id = null;
    b.classList.remove('dn');
    unwind(e.type === 'pointerup');
  };
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, off);
  b.addEventListener('contextmenu', e => e.preventDefault());
  // from a keyboard or a screen reader, which only click
  b.addEventListener('click', e => e.detail === 0 && (wake(), fireAt(centre(), 0)));
  // Quick: gone on the press. While Throw is winding up it calls that one off instead, and no snowball is lost
  q.addEventListener('pointerdown', e => {
    if (left !== null) return;
    wake();
    e.preventDefault();
    left = e.pointerId;
    q.classList.add('dn');
    if (coast.now - coast.t < 0.45) coast.until = coast.now + 0.4;
    if (snow.on && snow.s > rules().tap) unwind(false);
    else fireAt(centre(), 0);
  });
  const up = e => e.pointerId === left && ((left = null), q.classList.remove('dn'));
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, up);
  q.addEventListener('contextmenu', e => e.preventDefault());
  q.addEventListener('click', e => e.detail === 0 && (wake(), fireAt(centre(), 0)));
}
press('bSide', flip);
press('bWho', () => (show && showEnd(), (who = (who + 1) % birds.length), setView('follow')));
$('wx').onclick = e => {
  if (!e.target.value) return;
  F.sky = after = true;
  save();
  apply();
  remember({ wx: e.target.value });
  weather(e.target.value);
};
function weather(k) {
  setWeather(k);
  $('wx').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.value === k)));
}
// ---- speed test: the same quiet town three ways, so the numbers can be compared -----------------------------------------------
const rest = s => new Promise(f => setTimeout(f, s * 1000));
// Always the same: dusk, clear, the usual view, full sharpness and full cloth, whatever the town had been set to
async function speed(k1 = 1) {
  if (testing) return;
  range.leave();
  pane();
  testing = true;
  const keep = { ...F },
    was = after,
    out = [],
    pr0 = pr,
    ease0 = cloths.ease,
    wx = sky.kind,
    hour0 = hour,
    mode0 = mode,
    g0 = gun;
  pr = PR;
  cloths.ease = 1;
  size();
  weather('clear');
  setHour('dusk', true);
  setView('town');
  reset();
  const full = `${Math.round(innerWidth * pr)} x ${Math.round(innerHeight * pr)}`;
  report('Speed test', '');
  $('copy').hidden = true;
  for (const [n, f, rough] of [
    ['Everything on', () => (after = true)],
    ['Without the new parts', () => ((after = true), NEW.forEach(f => (F[f.key] = false)))],
    ['Before', () => (after = false)],
    ['Blizzard', () => ((after = true), weather('blizzard'))],
    ['Rough (blizzard and explosions)', () => (after = true), 12],
  ]) {
    Object.assign(F, keep);
    f();
    apply();
    $('resT').textContent = `Testing: ${n}. Please leave the phone alone for a moment.`;
    await rest(k1 * (n === 'Blizzard' ? 4 : 1.2)); // a storm takes a few seconds to blow up
    perf.clear();
    if (!rough) await rest(5 * k1);
    else {
      // everybody thrown about, bullets and blasts, over and over
      for (let i = 0; i < rough; i++) {
        const k = ['minigun', 'bazooka', 'shotgun'][i % 3];
        arm(k);
        perf.now = W[k].name;
        aim = V(r2() * 4 + 1, 0.7, r2() * 2);
        queue = { n: W[gun].n, t: 0 };
        if (i % 4 === 1) toss();
        await rest(k1);
      }
      perf.now = '';
      arm(g0);
    }
    const q = perf.read(),
      i = R.info.render;
    out.push({ n, fps: q && Math.round(q.fps), low: q && Math.round(q.low), cpu: q?.cpu, calls: i.calls, tris: i.triangles, each: rough ? perf.each() : [] });
  }
  Object.assign(F, keep);
  after = was;
  apply();
  weather(wx);
  setHour(hour0, true);
  setView(mode0);
  reset();
  pr = pr0;
  cloths.ease = ease0;
  size();
  testing = false;
  const by = n => out.find(o => o.n.startsWith(n)),
    run = { v: +VER, on: [by('Every').fps, by('Every').low], rough: [by('Rough').fps, by('Rough').low], px: full },
    old = [...RESULTS.runs, ...store.get('runs', [])].filter(r => r.v !== run.v).at(-1),
    each = by('Rough').each;
  if (run.on[0] && run.rough[0]) store.set('runs', [...store.get('runs', []), run].slice(-6));
  const text = [
    ...out.map(o => `${o.n}: ${o.fps ? `${o.fps} fps, slowest ${o.low}, code ${o.cpu.toFixed(1)} ms` : 'too slow to measure'} (${o.calls} draws, ${Math.round(o.tris / 1000)}k triangles)`),
    ...(each.length ? ['Slowest with each: ' + each.map(q => `${q.k} ${Math.round(q.low)}`).join(', ')] : []),
    ...(old && old.px !== full ? [`Version ${old.v} was measured at ${old.px} pixels, so it is not a fair comparison`] : []),
    `${full} pixels, Testburg v${VER}${pr0 < PR ? '. This phone had been running at lower sharpness before the test' : ''}`,
  ].join('\n');
  report('Testburg speed test', text, verdict(out, old));
  return text;
}
// one line anybody can read: does it pass, and is it better than last time?
function verdict(out, old) {
  const L = BUDGET.slowestFps,
    by = n => out.find(o => o.n.startsWith(n));
  if (out.some(o => !o.fps)) return 'Too slow to measure on this device';
  const bad = ['Everything', 'Blizzard', 'Rough'].map(by).filter(o => o.low < L),
    head = bad.length ? `Below ${L} at times: ${bad.map(o => o.n.split(' ')[0].toLowerCase().replace('everything', 'calm town')).join(' and ')}` : `Pass. It never dropped below ${min(...['Everything', 'Blizzard', 'Rough'].map(n => by(n).low))}`;
  return head + (old ? `. In fights: ${by('Rough').low} at the slowest, version ${old.v} had ${old.rough[1]}` : '');
}
function past() {
  $('past').innerHTML = [...RESULTS.runs, ...store.get('runs', [])]
    .slice(-6)
    .reverse()
    .map(r => `<span><b>v${+r.v}</b> Calm ${+r.on[0]}, slowest ${+r.on[1]}. Fights ${+r.rough[0]}, slowest ${+r.rough[1]}</span>`)
    .join('');
}
press('bTest', () => speed());
press('bQuick', () => quick());
// ---- the quick test: tap the number at the top. Ten seconds, the town as it is now
async function quick() {
  if (testing) return;
  report('', '');
  wake();
  range.leave();
  pane();
  testing = true;
  const was = after,
    pr0 = pr;
  $('res').hidden = false;
  $('copy').hidden = true;
  const round = async (s, n = 3) => {
    $('resT').textContent = `Quick test: ${s}`;
    await rest(0.8);
    perf.clear();
    await rest(n);
    const q = perf.read();
    return q ? { fps: Math.round(q.fps), low: Math.round(q.low) } : { fps: 0, low: 0 };
  };
  const now = await round('the town as you see it', 4);
  pr = 1;
  after = false;
  apply();
  size();
  const least = await round('the least it can draw');
  after = was;
  pr = pr0;
  apply();
  size();
  testing = false;
  const text = [
    `Now: ${now.fps ? `${now.fps} fps, slowest ${now.low}` : 'too slow to measure'}`,
    `With almost nothing on: ${least.fps ? `${least.fps} fps, slowest ${least.low}` : 'too slow to measure'}`,
    `First seconds after loading: ${pace.opening.join(', ') || 'not measured'}`,
    `${Math.round(innerWidth * pr)} x ${Math.round(innerHeight * pr)} pixels (${Math.round((pr / PR) * 100)}% sharpness), Testburg v${version.split('.')[0]}`,
    ...(least.fps && least.fps < 33 ? ['This phone is being held at 30. Turn off Low Power Mode and try again'] : []),
  ].join('\n');
  report('Testburg quick test', text);
  return text;
}
$('fps').onclick = () => quick();
function report(title, text, head = '', ask = false) {
  $('res').hidden = false;
  $('res').classList.toggle('long', ask);
  $('resV').hidden = !head;
  $('resV').textContent = head;
  $('note').hidden = !ask;
  $('resT').textContent = text;
  $('copy').hidden = false;
  $('copy').textContent = ask ? 'Copy report' : 'Copy result';
  $('copy').onclick = () => {
    const all = [title, ask && $('note').value.trim(), head, text].filter(Boolean).join('\n');
    const no = () => ($('copy').textContent = 'Press and hold the text to copy');
    if (!navigator.clipboard) return no();
    navigator.clipboard.writeText(all).then(() => ($('copy').textContent = 'Copied. Paste it in the chat'), no);
  };
}
// ---- a report that writes itself: what was set, what was done last, how fast it ran, and a code that opens it all again
const setting = () => ({ v: +VER, h: hour, w: sky.kind, g: gun, m: mode, i: who, t: range.on || range.out ? range.WEAPONS[range.S.i].id : 0, a: +after, x: [me.x, me.z, me.yaw].map(v => +v.toFixed(2)), o: [orbit.az, orbit.el, orbit.d].map(v => +v.toFixed(2)), e: [eye.yaw, eye.pitch].map(v => +v.toFixed(2)), f: ALL.filter(k => !F[k]) });
function restore(code) {
  const s = unpack(code);
  if (!s) return false;
  for (const k of ALL) F[k] = !s.f?.includes(k);
  after = s.a !== 0;
  apply();
  if (W[s.g]) arm(s.g);
  weather(['snow', 'blizzard'].includes(s.w) ? s.w : 'clear');
  setHour(['day', 'dusk', 'alpen', 'night'].includes(s.h) ? s.h : 'dusk', true);
  if (birds[s.i]) who = s.i;
  setView(['first', 'follow', 'shoulder'].includes(s.m) ? s.m : 'town');
  const n = a => Array.isArray(a) && a.every(Number.isFinite);
  if (n(s.x) && !blocked(s.x[0], s.x[1], 0.3)) (me.x = s.x[0]), (me.z = s.x[1]), (me.yaw = s.x[2]), (walk.roam = mode === 'town' && hypot(me.x - me.x0, me.z - me.z0) > 0.5);
  if (n(s.o)) (orbit.az = s.o[0]), (orbit.el = s.o[1]), (orbit.d = max(2.4, min(17, s.o[2])));
  if (n(s.e)) (eye.yaw = s.e[0]), (eye.pitch = s.e[1]);
  const w = range.WEAPONS.findIndex(q => q.id === s.t);
  if (w >= 0) range.open(true), range.pick(w);
  return true;
}
function problem() {
  const q = perf.read(min(600, perf.count())),
    off = ALL.filter(k => !F[k] && !FEATURES.features.find(f => f.key === k).off);
  pane();
  $('note').value = '';
  report(
    'Testburg report',
    [
      `Version ${VER}, ${{ day: 'day', dusk: 'dusk', alpen: 'alpenglow', night: 'night' }[hour]}, ${sky.kind}, ${range.on ? 'Weapons testing' : $('bView').textContent.toLowerCase()}, ${range.on || range.out ? range.WEAPONS[range.S.i].name : W[gun].name}${after ? '' : ', showing Before'}`,
      `Just now: ${q ? `${Math.round(q.fps)} fps, slowest ${Math.round(q.low)}` : 'not measured'}. ${innerWidth} x ${innerHeight}, ${Math.round((pr / PR) * 100)}% sharpness`,
      ...(steps.length ? ['Last: ' + steps.join(', ')] : []),
      ...(off.length ? ['Switched off: ' + off.join(', ')] : []),
      ...faults.map(f => 'Error: ' + f),
      '#s=' + pack(setting()),
    ].join('\n'),
    '',
    true,
  );
}
// ---- the snowman range and the town, and the way between them
let there = false;
function go(v) {
  there = v && on('lane');
  Object.assign(me, there ? { x: lane.LINE.x, z: lane.LINE.z, yaw: 0 } : { x: START.x, z: START.z, yaw: PI }, { px: undefined, dash: 0 });
  me.x0 = me.x;
  me.z0 = me.z;
  walk.vx = walk.vz = 0;
  queue = null;
  orbit.az = there ? PI : -0.3;
  aiming.pitch = there ? 0.06 : -0.07;
  eye.yaw = me.yaw;
  setView('shoulder');
  $('bLane').textContent = there ? 'Town' : 'Range';
}
press('bLane', () => {
  go(!there);
  remember({ town: !there });
});
// ---- a belly slide, to get somewhere fast or out of the way ---------------------------------------------------------------------
function glide() {
  if (!on('glide') || me.sl || me.slCool || range.on || range.out || me.dash || me.out || !['shoulder', 'first'].includes(mode)) return false;
  const K = walk.keys,
    x = walk.x || (K.d ? 1 : 0) - (K.a ? 1 : 0),
    y = walk.y || (K.w ? 1 : 0) - (K.s ? 1 : 0),
    a = first ? eye.yaw + PI : orbit.az;
  if (snow.on) unwind(false), (me.late = $('bThrow').classList.contains('dn')); // still held: it winds up again afterwards
  queue = null;
  me.sa = hypot(x, y) > 0.15 ? atan2(-sin(a) * y + cos(a) * x, -cos(a) * y - sin(a) * x) : a + PI;
  me.sl = 0.001;
  me.sv = 7;
  me.k.bonk(2);
  snd.snow();
  did('slid');
  return true;
}
function sliding(dt, to, ice) {
  me.sl += dt;
  me.sv *= Math.exp(-(ice ? 0.45 : 1.5) * dt);
  if (to !== null) me.sa += max(-1.8 * dt, min(1.8 * dt, turn(me.sa, to))); // it can be bent a little
  me.yaw = me.sa;
  walk.vx = sin(me.sa) * me.sv;
  walk.vz = cos(me.sa) * me.sv;
  groove(me);
  if (me.sv > 2.3 && me.sl < 2.2) return;
  me.sl = 0;
  me.slCool = 0.35;
  walk.vx *= 0.7;
  walk.vz *= 0.7;
}
function groove(b) {
  const a = b === me ? me.sa : b.yaw;
  if (on('trails')) trails.add(b.x - sin(a) * 0.2, b.z - cos(a) * 0.2, 0.27, PI / 2 - a, [1, 1, 1], 0.14);
  if (random() < 0.4) puff(b.x - sin(a) * 0.4, hAt(b.x, b.z) + 0.06, b.z - cos(a) * 0.4, r2() - sin(a), 0.6 + random() * 1.4, r2() - cos(a), 0.09 + random() * 0.1, 0.45, ICY[0]);
}
// what is in the flippers goes under the belly
function tuck(v) {
  if (v) {
    hand.visible = false;
    const H = grips.HELD.flame;
    H.hose.visible = H.back.visible = false;
  } else if (me.tuck) hand.visible = !me.k.hidden;
  me.tuck = v;
}
const held1 = () => me.sl > 0 || me.out || (fight.F.on && (fight.F.t < 0 || !!fight.F.over));
$('bSlide').addEventListener('click', e => e.detail === 0 && (wake(), glide()));
$('bSlide').addEventListener('contextmenu', e => e.preventDefault());
$('bSlide').addEventListener('pointerdown', e => {
  e.preventDefault();
  wake();
  if (coast.now - coast.t < 0.45) Object.assign(walk, { x: coast.x, y: coast.y }), glide(), thumb === null && (walk.x = walk.y = 0);
  else glide();
});
// ---- the fight -----------------------------------------------------------------------------------------------------------------
fight.init({
  me, birds, walk, onIce, groove,
  // somebody fires. Snowballs fly, the rest is as it is for you, only weaker
  fire(b, o, x, z) {
    const s = sin(b.yaw),
      c = cos(b.yaw),
      from = V(b.x + s * 0.75 - c * 0.15, 1 + hAt(b.x, b.z), b.z + c * 0.75 + s * 0.15),
      to = V(x, 0.85 + hAt(x, z) + r2() * 0.25, z),
      g = b.arms,
      w = { ...W[g], from: b, by: g };
    if (g === 'snowball') return void (lob(from, to, b, 11, o).cold = 15 + round(random() * 9));
    const d = to.sub(from).normalize();
    b.fvx -= d.x * w.kick * 2;
    b.fvz -= d.z * w.kick * 2;
    b.f.shot = t;
    light(from, 2);
    if (near(b.x, b.z) > 0.25 && snd[g]) snd[g]();
    if (g === 'bazooka') {
      const m = new T.Mesh(rocketG, KM.steel);
      m.position.copy(from);
      scene.add(m);
      return void shots.push({ kind: g, m, own: b, p: from, d, t: 0, v: 13, w: { R: 2.4 } });
    }
    const N = g === 'shotgun' ? 6 : g === 'rifle' ? 3 : 1,
      hurts = { shotgun: 9, rifle: 13, sniper: 45 }[g];
    for (let i = 0; i < N; i++) {
      const e = V(d.x + r2() * (N > 1 ? 0.06 : 0), d.y + r2() * (N > 1 ? 0.04 : 0), d.z + r2() * (N > 1 ? 0.06 : 0)).normalize(),
        hit = cast(from, e),
        D = struckMe(from, e, hit.d);
      tails.add({ from: from.clone(), to: D ? from.clone().addScaledVector(e, D) : hit.p, life: g === 'sniper' ? 0.42 : 0.16, w: 0.06, c: g === 'sniper' ? '#bfe6ff' : '#ffc04a' });
      if (D) ouch(hurts * 0.4, b.x, b.z);
      else if (hit.bird || i < 2) land(hit, e, { ...w, dmg: hurts, push: 1.6 });
    }
  },
  // a ball that is about to hit it, or you taking your time over it
  coming(b) {
    for (const q of shots) {
      if (q.kind !== 'snow' || q.own === b) continue;
      const x = b.x - q.p.x,
        z = b.z - q.p.z,
        v = hypot(q.vel.x, q.vel.z) || 1,
        u = (x * q.vel.x + z * q.vel.z) / v;
      if (u > 0 && u / v < 0.45 && abs(x * q.vel.z - z * q.vel.x) / v < 0.6) return { x: q.vel.x, z: q.vel.z };
    }
    if (snow.on && snow.s > 0.35 && aiming.hit?.bird === b) return { x: b.x - me.x, z: b.z - me.z };
  },
  gone(b) {
    snd.squeal();
    say(`${b.soul.name} is out!`, b.x, 2.1, b.z, '#ffd83d');
  },
});
// does a shot from o meet you before `far`? Lying down you are half as tall
function struckMe(o, d, far) {
  if (me.out) return 0;
  const y0 = hAt(me.x, me.z);
  for (const [y, r] of me.k.lie > 0.5 ? [[0.3, 0.32]] : [[0.4, 0.35], [0.8, 0.33], [1.2, 0.27]]) {
    A.set(me.x - o.x, y0 + y - o.y, me.z - o.z);
    const u = A.dot(d),
      q = r * r - (A.lengthSq() - u * u);
    if (q > 0 && u > 0 && u < far) return u;
  }
  return 0;
}
function ouch(n, x, z) {
  if (!fight.F.on || me.out || !(n > 0)) return;
  fight.hurtMe(n, x, z);
  me.k.bonk(4);
  jolt(0.25);
  if (navigator.vibrate && navigator.userActivation?.hasBeenActive !== false) navigator.vibrate(40);
  if (!me.out) return;
  // down you go, like anybody else
  unwind(false);
  queue = null;
  me.sl = 0;
  if (first) setView('shoulder');
  me.k.p.g.updateMatrixWorld(true);
  me.rag = new Ragdoll(me.k, [walk.vx, 0, walk.vz]);
  const d = hypot(me.x - x, me.z - z) || 1;
  me.rag.push(((me.x - x) / d) * 3, 2, ((me.z - z) / d) * 3, 0.8, 0.4);
}
// what they carry in a weapons battle, held the way you hold yours
function bearArms(b, dt) {
  const want = fight.F.on && fight.F.kind === 'arms' && b.f && !b.out ? b.arms : '';
  if ((b.held?.gun || '') !== want) {
    b.held?.hand.removeFromParent();
    b.held = want ? grips.give(want) : null;
    if (b.held) b.k.p.g.add(b.held.hand);
  }
  if (!b.held) return;
  const { hand, kick, H } = b.held;
  hand.visible = b.st === 'stand' && !b.k.hidden && !(b.k.lie > 0.12) && b.drop === undefined;
  if (!hand.visible) return;
  const o = b.f.at;
  b.k.p.fl.forEach(f => f.rotation.set(0, 0, 0));
  grips.pose(b.k.p, hand, kick, { gun: b.arms, H, t: t + b.i, up: b.f.up, wind: 0, since: t - (b.f.shot ?? -9), pitch: 0, at: o && b.f.up > 0.02 ? C.set(o.x, 0.9, o.z) : null, snap: !dt, ease: min(1, dt * 14), spin: 0, swing: -1, walk: min(1, (b.sp || 0) / 2) });
}
function cheer(b) {
  if (b.plan?.k !== 'yay') b.plan = { k: 'yay', path: [], secs: 9 }, b.k.emote((random() * EMOTES.length) | 0, b.yaw);
}
function startFight(kind) {
  if (there) go(false);
  reset();
  if (mode !== 'shoulder' && !first) go(false);
  const want = kind === 'snow' ? 'snowball' : gun === 'snowball' ? 'rifle' : gun;
  [...$('guns').children].find(q => q.value === want)?.click();
  fight.start(kind);
  // a ring of its own, not the places they happened to be in
  birds.forEach((b, i) => {
    const a = PI + (i - 2.5) * 0.5,
      [x, z] = room(b, 0.7 + sin(a) * 6.4, 4.9 + cos(a) * 6.4);
    b.x = max(-7, min(6, x));
    b.z = max(-2.6, z);
  });
  $('pick').hidden = true;
  document.body.classList.add('fight');
  document.body.classList.toggle('sf', kind === 'snow');
  $('duel').hidden = false;
  $('bFight').textContent = 'Stop';
}
function endFight() {
  if (me.rag) (me.rag = null), me.k.calm(), tuck(false);
  if (!fight.F.on) return;
  fight.stop();
  birds.forEach(b => (b.held?.hand.removeFromParent(), (b.held = null), (b.arms = '')));
  document.body.classList.remove('fight', 'sf');
  $('duel').hidden = $('cry').hidden = $('ouch').hidden = $('pick').hidden = true;
  $('bFight').textContent = 'Fight';
}
let cried = '';
function fightTick(dt) {
  fight.tick(dt);
  const F = fight.F;
  if (!F.on) return;
  const n = fight.standing(),
    s = `${n} left`,
    c = F.t < 0 ? String(Math.ceil(-F.t)) : F.t < 0.8 ? 'Go!' : F.over ? (F.over === 'won' ? 'You won!' : `Out! ${['', '1st', '2nd', '3rd'][F.place] || F.place + 'th'} place`) : '';
  if ($('duelN').textContent !== s) $('duelN').textContent = s;
  $('duelB').style.width = F.hp + '%';
  $('duel').classList.toggle('low', F.hp < 35);
  if (c !== cried) {
    cried = $('cry').textContent = c;
    $('cry').hidden = !c;
    if (F.t < 1) snd.chirp(1);
    if (F.over === 'won') (me.slCool = 0), me.k.feel('smug', 6);
  }
  const u = F.t - F.hitAt;
  $('ouch').hidden = u > 0.7;
  if (u <= 0.7) ($('ouch').style.opacity = 1 - u / 0.7), ($('ouch').style.rotate = `${(first ? eye.yaw : orbit.az + PI) - F.from}rad`);
  if (F.over && (F.end = (F.end || 0) + dt) > 1.8 && $('pick').hidden) $('pickT').textContent = 'Again?', ($('pick').hidden = false);
  if (F.over === 'lost' && F.end > 1.2 && mode === 'shoulder') setView('town'); // from further off, to see who is dancing
  if (!F.over) F.end = 0;
}
press('bFight', () => {
  if (fight.F.on) return reset(), void go(false);
  $('pickT').textContent = 'Last one standing wins';
  $('pick').hidden = !$('pick').hidden;
});
press('fSnow', () => startFight('snow'));
press('fArms', () => startFight('arms'));
press('fNo', () => ($('pick').hidden = true, fight.F.on && (reset(), go(false))));
// ---- playing first: the testing tools are one button, folded away until somebody wants them
function tools(v) {
  document.body.classList.toggle('play', !v);
  $('bTools').setAttribute('aria-expanded', String(v));
  $('bTools').textContent = v ? 'Hide' : 'Tools';
  if (!v) pane();
}
press('bTools', () => {
  const v = document.body.classList.contains('play');
  tools(v);
  remember({ tools: v });
});
press('bRange2', () => $('bRange').click());
press('bNote', () => problem());
press('bNote2', () => problem());
onFault.f = () => ($('bNote').innerHTML = 'Report <b>!</b>');
if (faults.length) onFault.f();
press('bSaid', () => {
  const name = Object.fromEntries([...FEATURES.features.map(f => [f.key, f.name]), ...range.WEAPONS.map(q => [q.id, q.name])]),
    list = (v, h) => {
      const L = Object.keys(said).filter(k => said[k] === v && name[k]);
      return L.length ? [`${h}: ${L.map(k => name[k]).join(', ')}`] : [];
    },
    rest1 = NEW.filter(f => !said[f.key]).length;
  pane();
  report('Testburg verdicts, version ' + VER, [...list('good', 'Good'), ...list('work', 'Needs work'), ...list('drop', 'Drop'), rest1 ? `No verdict yet: ${rest1} new part${rest1 === 1 ? '' : 's'}` : 'Every new part has a verdict'].join('\n'));
});
// ---- find what is slow: one group switched off at a time, then the parts of the groups that cost the most ---------------------
// It draws sharper than usual on purpose. A phone never shows more than 60 pictures a second, so unless it is kept busy every
// round would read 60 and nothing would seem to cost anything.
async function hunt(sec = 2.4) {
  if (testing) return;
  report('', '');
  range.leave();
  pane();
  testing = true;
  const keep = { ...F },
    was = after,
    pr0 = pr,
    ease0 = cloths.ease,
    wx = sky.kind,
    top = min(devicePixelRatio || 1, 3),
    name = Object.fromEntries(FEATURES.features.map(f => [f.key, f.name]));
  let hidden = false,
    step = 0;
  const away = () => (hidden ||= document.hidden);
  document.addEventListener('visibilitychange', away);
  $('res').hidden = false;
  $('copy').hidden = true;
  const tell = s => ($('resT').textContent = `${s}\nPlease leave the phone alone. This takes about a minute and a half.`),
    round = async (k, off, what) => {
      Object.assign(F, keep);
      for (const o of off) F[o] = false;
      apply();
      tell(`Round ${++step}: ${what}`);
      await rest(sec / 3);
      perf.clear();
      await rest(sec);
      for (let i = 0; i < 8 && (perf.read()?.n ?? 0) < 15; i++) await rest(sec / 2); // a slow phone needs longer for a fair number of pictures
      const q = perf.read();
      if (!q) throw new Error('slow');
      return { k, ms: q.ms };
    },
    // everything on, then two or three with something off, then everything on again, and so on
    run = async L => {
      const out = [await round(null, [], 'everything on')];
      for (let i = 0; i < L.length; i++) {
        out.push(await round(L[i].k, L[i].off, 'without ' + L[i].n));
        if (i % 3 === 2 || i === L.length - 1) out.push(await round(null, [], 'everything on'));
      }
      return out;
    },
    pc = (c, q) => (q.share < c.noise ? 'too little to measure' : Math.round(q.share * 100) + '%');
  let text = '';
  try {
    cloths.ease = 1;
    setWeather('clear');
    // held at 30 whatever it is asked to draw?
    after = false;
    pr = 1;
    size();
    const easy = await round(null, [], 'the least it can draw');
    after = true;
    pr = PR;
    size();
    let busy = await round(null, [], 'everything on');
    while (busy.ms < 23 && pr < top) {
      pr = min(top, pr + 0.5);
      size();
      busy = await round(null, [], 'sharper, to keep the phone busy');
    }
    const live = g => FEATURES.features.filter(f => f.group === g && f.key !== 'gore' && keep[f.key]).map(f => f.key),
      G = FEATURES.groups.map(g => ({ k: g, n: g.toLowerCase(), off: live(g) })).filter(g => g.off.length),
      a = await run(G),
      A = costs(a),
      worst = A.saved.filter(q => q.share > max(0.04, A.noise)).slice(0, 2),
      parts = [];
    for (const q of worst) {
      const keys = G.find(g => g.k === q.k).off;
      if (keys.length > 1) parts.push([q.k, costs(await run(keys.map(k => ({ k, n: name[k].toLowerCase(), off: [k] }))))]);
    }
    const base = a.filter(r => r.k === null).map(r => r.ms);
    text = [
      `${Math.round(innerWidth * pr)} x ${Math.round(innerHeight * pr)} pixels, sharper than normal so the cost shows. Everything on: ${(base.reduce((x, y) => x + y, 0) / base.length).toFixed(1)} ms a picture`,
      'Time saved by switching off:',
      ...A.saved.map(q => `${q.k}: ${pc(A, q)}`),
      ...parts.flatMap(([g, c]) => ['', `Inside ${g}:`, ...c.saved.map(q => `${name[q.k]}: ${pc(c, q)}`)]),
      '',
      `Testburg v${version.split('.')[0]}. Calm town, everything else left on. Under ${Math.ceil(max(A.noise, ...parts.map(p => p[1].noise)) * 100)}% is noise`,
      ...(easy.ms > 30 ? ['This phone was held near 30 fps even when it had little to draw. Turn off Low Power Mode and run it again'] : []),
      ...(busy.ms < 17.5 ? ['This phone kept up with everything, so the differences above may be hidden'] : []),
      ...(base.at(-1) > base[0] * 1.15 ? ['It slowed down as it warmed up. A cool phone gives a cleaner answer'] : []),
      ...(hidden ? ['The page was covered or left during the test, so do not trust these numbers'] : []),
    ].join('\n');
  } catch (e) {
    if (e.message !== 'slow') throw e;
    text = 'This device draws too slowly to compare anything';
  } finally {
    document.removeEventListener('visibilitychange', away);
    Object.assign(F, keep);
    after = was;
    apply();
    setWeather(wx);
    reset();
    pr = pr0;
    cloths.ease = ease0;
    size();
    testing = false;
  }
  report('Testburg: what costs the most', text);
  return text;
}
press('bHunt', () => hunt());
press('resX', () => ($('res').hidden = true));
const slower = v => {
  audio.slow = slowmo = v;
  for (const id of ['bSlow', 'rSlow']) $(id).setAttribute('aria-pressed', String(slowmo));
  return slowmo;
};
press('bSlow', () => slower(!slowmo));
press('bReset', reset);
function toss() {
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
}
press('bToss', toss);
press('bSnd', () => {
  audio.on = !audio.on;
  $('bSnd').setAttribute('aria-pressed', String(audio.on));
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') pane();
  if (!e.repeat && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') e.key === 'Shift' ? glide() : e.key === 'q' ? setAim(!aiming.want) : e.key === 'e' && mode === 'shoulder' && flip();
  const n = +e.key;
  if (!range.on && n >= 1 && n <= 9 && e.target.tagName !== 'INPUT') $('guns').children[n - 1]?.click();
});
// arrows move a ring over the town, space fires at it
const ring = { x: 0.5, y: 0.5 };
view.addEventListener('keydown', e => {
  const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (range.on || (!m && e.key !== ' ')) return;
  e.preventDefault();
  if (mode === 'shoulder') {
    // over the shoulder the arrows turn you, and the cross stays in the middle
    const k = 0.035 * (aiming.a > 0 ? slowTurn(innerWidth < innerHeight) : 1);
    if (m) (orbit.az -= m[0] * k), (aiming.pitch = max(-0.6, min(0.5, aiming.pitch - m[1] * k)));
    else if (!e.repeat || W[gun].gap) wake(), fire1(innerWidth / 2, innerHeight / 2 - lifted, false);
    return;
  }
  $('aim').hidden = false;
  if (m) (ring.x = max(0.02, min(0.98, ring.x + (m[0] * 16) / innerWidth))), (ring.y = max(0.02, min(0.98, ring.y + (m[1] * 16) / innerHeight)));
  else if (!e.repeat || W[gun].gap) wake(), fire1(ring.x * innerWidth, ring.y * innerHeight, false);
  $('aim').style.transform = `translate(${ring.x * innerWidth}px,${ring.y * innerHeight}px)`;
});
view.addEventListener('blur', () => ($('aim').hidden = true));
view.addEventListener('pointerdown', () => ($('aim').hidden = true));
// the stick
const pad = $('stick');
let thumb = null;
const push1 = e => {
  const q = pad.getBoundingClientRect(),
    R1 = q.width / 2,
    x = (e.clientX - q.left - R1) / (R1 * 0.75),
    y = (q.top + R1 - e.clientY) / (R1 * 0.75),
    l = max(1, hypot(x, y));
  walk.x = x / l;
  walk.y = y / l;
  if (hypot(walk.x, walk.y) < 0.12) walk.x = walk.y = 0;
  pad.firstElementChild.style.transform = `translate(${(x / l) * R1 * 0.55}px,${(-y / l) * R1 * 0.55}px)`;
};
pad.addEventListener('pointerdown', e => {
  if (thumb !== null) return;
  wake();
  e.preventDefault();
  thumb = e.pointerId;
  try {
    pad.setPointerCapture(thumb);
  } catch {}
  push1(e);
});
pad.addEventListener('pointermove', e => e.pointerId === thumb && push1(e));
const letGo = e => {
  if (e && e.pointerId !== thumb) return;
  thumb = null;
  if (document.body.classList.contains('snow') && on('quick') && hypot(walk.x, walk.y) > 0.6) Object.assign(coast, { x: walk.x, y: walk.y, t: coast.now, until: coast.now + 0.16 });
  walk.x = walk.y = 0;
  pad.firstElementChild.style.transform = '';
};
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(n, letGo);
for (const n of ['keydown', 'keyup'])
  addEventListener(n, e => {
    const k = e.key.toLowerCase();
    if ('wasd'.includes(k) && k.length === 1 && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') walk.keys[k] = n === 'keydown';
  });
addEventListener('blur', () => ((walk.keys = {}), thumb === null || letGo()));
addEventListener('resize', size);
// ---- go ---------------------------------------------------------------------------------------------------------------------
// Gets every shader ready behind the loading screen. Otherwise the first shot, the first blast and the first flame each stop the
// picture while the phone puts theirs together
async function warm() {
  const extra = [new T.Mesh(rocketG, KM.steel), new T.Mesh(harpG, KM.steel), new T.Mesh(ballG, ballM), new T.Mesh(DEBRIS.boots[0], KM.prop), ...birds.filter(b => b.k.p.hat).map(b => new T.Mesh(b.k.p.hat.geo || b.k.p.hat.geo0, b.k.p.hat.mat))];
  scene.add(...extra);
  try {
    if (R.extensions.has('KHR_parallel_shader_compile')) await Promise.race([R.compileAsync(scene, cam), new Promise(f => setTimeout(f, 6000))]);
    else R.compile(scene, cam);
  } catch {}
  scene.remove(...extra);
  // and a dress rehearsal nobody sees, very small: what is only made by a shot or a blast gets made here
  const g = gun,
    keepPr = pr;
  rehearsal = true;
  pr = 0.1;
  size();
  roof.blast(-3.1, 3, -3.4, 3.2); // blocks and heaps
  birds[0].k.dizzy = 1; // the stars round a dizzy head
  for (const [k, n] of [['shotgun', 24], ['flame', 44], ['bazooka', 60]]) {
    arm(k);
    for (const l of loose) l.add(me.x, 1, me.z - 1, 0, 0, 0, 1, 2);
    hole(V(0, 1, -6), V(0, 0, 1), 0.1, '#fff', 0);
    aim = V(birds[2].x, 0.7, birds[2].z);
    queue = { n: W[k].n, t: 0 };
    for (let i = 0; i < n; i++) i % 4 ? tick(1 / 60) : (draw(1 / 60), trails.draw(R), blood.draw(R));
  }
  for (const w of words.splice(0)) w.e.remove();
  pr = keepPr;
  size();
  clearAir();
  for (const l of [sparks, tails]) for (let i = 0; i < 90; i++) l.tick(0.1);
  reset();
  arm(g);
  rehearsal = false;
}
async function start() {
  furnish();
  lane.build(props.filter(p => p.kind.startsWith('snow')));
  heavy.build(props);
  for (const p of heavy.list) p.w.solid.kick = (q, x, y, z, a, b, c) => heavy.bump(q, x, y, z, a * 260, b * 260, c * 260); // how far in one step, times steps a second and a weight of about two kilos
  for (const b of birds) if (b.look.x === 'cape') b.k.p.g.updateMatrixWorld(true), b.k.pose(0, 0.01), b.k.p.g.updateMatrixWorld(true), capeOn(b);
  let n = 0;
  const L = [...jobs, document.fonts.load('40px Bagel'), document.fonts.load('700 16px Archivo')];
  await Promise.all(L.map(j => Promise.resolve(j).catch(() => {}).then(() => ($('bar').style.width = (++n / L.length) * 100 + '%'))));
  paintSign();
  scene.traverse(o => o.isMesh && o.castShadow && !o.isInk && !o.isInstancedMesh && o.geometry.attributes.position.count > 8 && o !== flag.m && !cloths.some(c => c.m === o) && !birds.some(b => b.rod === o.parent) && solidsM.push(o));
  walls = solidsM.filter(o => {
    o.geometry.computeBoundingSphere();
    return !o.prop && !trees.includes(o) && o.parent === scene && !shots.length && o.geometry.boundingSphere.radius * o.scale.x > 0.9 && !wash1.some(c => c.m === o);
  });
  // the cabin as one plain block, so the camera cannot slip in through a window
  const block = new T.Mesh(new T.BoxGeometry(5, 3.4, 3.8), new T.MeshBasicMaterial());
  block.position.set(-3.1, 1.6, -4.7);
  block.updateMatrixWorld();
  walls.push(block);
  size();
  setHour(['day', 'dusk', 'alpen', 'night'].includes(keep1.hour) ? keep1.hour : hour, true);
  if (['snow', 'blizzard'].includes(keep1.wx)) weather(keep1.wx);
  setView('town');
  cut.k = 1;
  apply();
  range.start({
    say,
    wake,
    slow: () => slower(!slowmo),
    // for trying a contraption out on the town: where you are, what a throw meets, and what it does there
    me,
    birds,
    lit: () => $('guns').querySelectorAll('button').forEach(q => q.setAttribute('aria-pressed', String(q.value === gun))),
    town() {
      if (mode !== 'town') setView('town');
    },
    show: v => (me.k.show(v), (hand.visible = v)),
    cast,
    // s: 0.3 a snowball, 1 and over sends somebody tumbling. Nobody bleeds: this is the friendly side
    landed: push2,
    changed(v) {
      // your own penguin steps out while the range is open
      pane();
      queue = null;
      me.k.show(!v);
      hand.visible = !v;
      if (!v) setView('town');
    },
  });
  await warm();
  // old trails, so the snow has been walked on
  for (let i = 0; i < 46; i++) trails.add(-4 + i * 0.19, 3 + 0.5 * sin((-4 + i * 0.19) * 0.7), 0.27, 0, [1, 1, 1], 0.5);
  draw(0.016);
  // what a visitor gets is the game: over the shoulder, no tools. The checks ask for the test bench
  tools(!!window.testbench || !!keep1.tools);
  if (!window.testbench && on('shoulder') && on('walk')) go(!keep1.town), (cut.k = 1), draw(0.016);
  const code = /[#&]s=([\w-]+)/.exec(location.hash)?.[1];
  if (code) tools(true), restore(code), draw(0.016);
  if (window.testbench) await heavy.load();
  $('load').hidden = true;
  requestAnimationFrame(frame);
  if (!window.testbench) setTimeout(() => heavy.load().then(() => heavy.state !== 'ready' && faults.push('Jolt ' + heavy.state)), 900);
}
start().catch(e => {
  $('load').textContent = 'Testburg could not start: ' + e.message;
  console.error(e);
});
// for the tests, and for whoever builds on this
window.testburg = { roof, fight, glide, startFight, endFight, ouch, quietBoom: (x, y, z) => boom(x, y, z), mark: p => (p.m.updateMatrixWorld(), hole(p.m.position.clone().setY(p.m.position.y + 0.8), V(0, 1, 0), 0.1, '#000', 0, p)), marks: marksOf, heavy, lane, damage, go, tools, grips, fireAt, snow, throwAt, wind, unwind, throws, meet, fire: (x, y) => fire1(x, y, false), lens, aiming, setAim, mode: () => mode, cast, pick: target, ground: hAt, speed, verdict, restore, setting, pack, problem, faults, said, boom, smog, scene, quick, Pace, pace: () => pace, walk, MOVES, hunt, costs, sharp: () => ({ pr, PR, F: { ...F }, after }), time: () => t, halos, smash, cabin: (x, y, z) => abs(x + 3.1) < 2.4 && abs(z + 4.7) < 1.8 && y < 2.9, range, birds, props, me, F, U, tick, girth, front, cloths, wash1, cam, T, shoot: (w, x, y, z) => ([...$('guns').children].find(b => b.value === w).click(), w === 'snowball' ? throwAt(V(x, y, z), 0) : ((me.load = null), (aim = V(x, y, z)), (queue = { n: W[w].n, t: 0 }))), set: (k, v) => ((F[k] = v), apply()), hour: id => setHour(id, true), fade: setHour, weather: setWeather, sky, view: setView, who: i => (who = i), solids, blocked, events, onIce, perf, R, walls: () => walls, dress, restyle, plain: () => birds.forEach(b => dress(b, CREW[b.i][1])), takeHit, tier, WARDROBE, EMOTES, W, showOff, next, showEnd, emote: (i, m) => (birds[i].plan = { k: 'dance', path: [], x: birds[i].x, z: birds[i].z, secs: 9, mood: m }), shots: () => shots, toss: b => limp(b, V(1, 0, 0), 5, 1.5, 0.2, 0), first: v => setView(v ? 'first' : 'town'), after: v => ((after = v), apply()), step: (s, n = 1) => { while (--n > 0) { tick(s); look(s); me.fl -= s; if (n % 8 === 0) trails.draw(R), blood.draw(R); } draw(s); return view.toDataURL('image/jpeg', 0.9); }, orbit, eye, reset, slow: v => (slowmo = v), info: () => ({ ...R.info.render, pr, fps }), brass };
