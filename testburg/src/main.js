import * as T from 'three';
import { U, uPx, woven, ink } from './look.js';
import { scene, deck, cam, hAt, norm, puff, puffs, uPt, uShape, uLean, smog, clearAir, uAsp, trails, blood, follow as sheets, shoreX, SEA, POND, onIce, within, INN } from './world.js';
import { setTime, aimTime, S, now, dome, peaks, uSt, stormAir } from './sky.js';
import { Gait } from './gait.js';
import { tilt, aiming, ease as aimEase, behind, zoomFirst, slow as slowTurn, sight, flip } from './shoulder.js';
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
import { store, steps, did, faults, onFault, said, judge, pack, unpack } from './note.js';
import { version } from '../package.json';
import { uG, uW, falls, fire, FIRE, halos, halo, air, uAir, uMist, airSeen, aimAir, trees, wood2, mats } from './town.js';
import { props, furnish, paintSign, surface, damage, smash, mend, propTick, dust, wire as wireProps } from './props.js';
import { madeOf, hard } from './materials.js';
import { wear } from './craft.js';
import { flag, oldFlag, wash1 } from './linen.js';
import { V, r2, pick } from './util.js';
import { quicken } from './cast.js';
import { bake, count as baked } from './shade.js';
import * as cull from './cull.js';
import * as lands from './lands.js';
import * as card from './cardhouse.js';
import * as deal from './deal.js';
import * as deep from './deep.js';
import { HOUSE, PLACES, place as spot, south, inLab, onLake, plot, LAB, LIFT, RUNS, HOMES, HEAD, FOOT, NORTH, WEST, PIERS, pier, swing as weave, onPath, RISE } from './island.js';
import { SMOKE, HOT, RED, ICY, PARTY, DOWN } from './palette.js';
import { speed, quick, hunt, verdict, past, wire as wireSpeed } from './speed.js';
import { clear, none as noClear, scenery, keep as keepWhole, nearLens } from './clear.js';
import * as feet from './feet.js';
import * as brk from './breakable.js';
import * as works from './yard.js';
import { lens, lean, stand as standBack, develop, choose as develops } from './lens.js';
import { Ragdoll, crowd } from './ragdoll.js';
import { Cloth, cloths, shapeOf } from './cloth.js';
import { shape, bearing } from './bodies.js';
import { Sway, MOVES } from './sway.js';
import { Actor } from './actor.js';
import { solids } from './solids.js';
import { brass, shells, chunks, lumps, fish, loose, sparks, tails, spark, hole, unhole, marksOf } from './fx.js';
import { snd, wake, audio, hum, rest } from './sound.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { range } from './range.js';
import * as arms from './arms.js';
import { gather, stand, quality } from './game/batch.js';
import { jobs } from './game/assets.js';
import { Penguin, girth, front, warmMats, lively } from './game/penguin.js';
import { GUNS, HOLD, MUZZLE, paint, M as KM, DEBRIS, rocketG } from './game/brawl-kit.js';
const join = L => mergeGeometries(L.map(g => ((g = g.index ? g.toNonIndexed() : g), Object.keys(g.attributes).forEach(k => ['position', 'normal', 'color'].includes(k) || g.deleteAttribute(k)), g)));
const { sin, cos, PI, min, max, abs, hypot, atan2, random, round } = Math,
  $ = id => document.getElementById(id),
  calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
  phone = matchMedia('(pointer:coarse)').matches;
quality.mirror = false;
// ---- picture ------------------------------------------------------------------------------------------------------------
lively.off = true; // steps, hits and loose clothes are Testburg's own here, not the copies the game now has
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
bake(R, sun);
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
// the light inside the card house: a warm ceiling, a dark floor, and the wall of glass on one side. Made like the skies, so nothing has to be
// put together again when you go in
function roomLight(id) {
  const k = 'in ' + id;
  if (!envs[k]) {
    const dark = id === 'night', glow = { day: [5, '#eef3f2'], dusk: [3, '#f6b98c'], alpen: [3.4, '#efb9c6'], night: [0.8, '#5f7fb4'] }[id],
      side = (c, v) => new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(v), side: T.BackSide }),
      b = new T.Mesh(new T.BoxGeometry(24, 9, 22), [side(glow[1], glow[0]), side('#e8b67c', 1.5), side('#ffd29a', dark ? 2.9 : 3.3), side('#b07a4c', 1.5), side('#f0c48c', 1.9), side('#f0c48c', 1.9)]);
    envS.add(b);
    envs[k] = pm.fromScene(envS, 0.03, 1, 400).texture;
    envS.remove(b);
    b.geometry.dispose();
  }
  return envs[k];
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
const capes = new Map(); // one for each color, and kept: made anew it had to be put together again in the middle of play
const capeM = c => {
  if (capes.has(c)) return capes.get(c);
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
  capes.set(c, m);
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
function rodOf() {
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
HOLD.ballista = HOLD.boomerang = HOLD.roller = HOLD.harpoon;
Object.assign(MUZZLE, { ballista: 0.56, boomerang: 0.3, roller: 0.3 });
const MODEL = { ...GUNS, ...Object.fromEntries(arms.NEW.map(k => [k, arms.whole(k)])), snowball: paint(new T.IcosahedronGeometry(0.13, 2), '#f4f9fe'), bazooka: join([GUNS.bazooka.clone(), brick('#30373d', 0.13, 0.05, 0.1, -0.12, 0.1, 0.18)]) };
for (const w of ['snowball', 'shotgun', 'rifle', 'minigun', 'sniper', 'bazooka', 'flame', 'harpoon', 'mackerel', ...arms.NEW]) {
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
  harpoon: { name: 'Harpoon', n: 1, gap: 0, dmg: 130, kick: 0.9, jolt: 0.12 },
  mackerel: { name: 'Mackerel', n: 1, gap: 0, kick: 0 },
  ballista: { hit: 0.8, name: 'Icicle Crossbow', n: 1, gap: 0, pel: 1, kick: 0.6, jolt: 0.1, push: 3, quiet: true },
  boomerang: { name: 'Fish Boomerang', n: 1, gap: 0, kick: 0.1, jolt: 0.03 },
  roller: { name: 'Snow Roller', n: 1, gap: 0, kick: 0.3, jolt: 0.14 },
};
for (const w of Object.values(W)) w.kick ??= 0; // the Mackerel has none, and without a number here the whole view was lost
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
  UP = V(0, 1, 0),
  SIDE = V(0, 0, 0);
let solidsM = [];
// What a line meets first: { d, p, n, bird, h, side, prop, mat }
function cast(o, d, far = 60) {
  let best = { d: far, p: null, n: UP.clone(), mat: 'sky' };
  ray.set(o, d);
  ray.far = far;
  const L = ray.intersectObjects(solidsM, false).find(h => h.object.visible && !(h.object.prop && h.object.prop.dead));
  if (L) best = { d: L.distance, p: L.point.clone(), n: L.face ? L.face.normal.clone().transformDirection(L.object.matrixWorld) : UP.clone(), prop: L.object.prop, mat: '' };
  if (best.n.dot(d) > 0) best.n.negate();
  if (L) best.mat = best.prop?.mat || (on('rules') ? madeOf(L.object.material, best.n.y, on('cap')) : { ice: 'ice', rock: 'rock' }[madeOf(L.object.material)] || 'wood');
  if (L?.object.roof) (best.roof = L.object.roof), (best.mat = 'snow');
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
  for (const k of lands.people())
    for (const y of [0.34, 0.66, 0.98, 1.22]) {
      A.set(k.p.g.position.x - o.x, k.p.g.position.y + y - o.y, k.p.g.position.z - o.z);
      const u = A.dot(d),
        q = 0.33 * 0.33 - (A.lengthSq() - u * u),
        D = u - Math.sqrt(max(0, q));
      if (q > 0 && D > 0.2 && D < best.d) best = { d: D, p: o.clone().addScaledVector(d, D), n: d.clone().negate(), folk: k, mat: 'folk' };
    }
  const K = brk.cast(o, d, best.d);
  if (K) best = K;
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
  const fresh = arms.NEW.includes(gun);
  if (fresh) me.load ||= throws.load(gun, 0.35);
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
  if (fresh) {
    arms.count(gun, 'shots');
    if (gun === 'boomerang') shots.push(arms.fling(palm(), aim, w));
    else if (gun === 'roller') shots.push(arms.roll(V(me.x, 0, me.z), aim, w));
    else loose1(mz, aim, w);
    return;
  }
  for (let i = 0; i < (w.size || 0) * (on('punch') ? 2 : 4); i++) puff(mz.x, mz.y, mz.z, dir.x * 2.6 + r2(), 0.3 + random() * 0.6, dir.z * 2.6 + r2(), 0.24 * w.size, 0.5 + random() * 0.4, pick(SMOKE), -0.5, 0.45);
  if (gun === 'bazooka' || gun === 'harpoon') {
    const m = new T.Mesh(gun === 'bazooka' ? rocketG : harpG, KM.steel);
    m.castShadow = true;
    m.position.copy(mz);
    scene.add(m);
    shots.push({ kind: gun, m, p: mz.clone(), d: aim.clone().sub(mz).normalize(), t: 0, v: gun === 'bazooka' ? 15 : 24, ...(me.load && { g: throws.LOB[gun], vel: throws.arc(mz, aim, w, { g: throws.LOB[gun] }), w }) });
    if (gun === 'bazooka') for (let i = 0; i < (on('punch') ? 5 : 18); i++) puff(me.x - dir.x * 0.9, 1, me.z - dir.z * 0.9, -dir.x * (3 + random() * 6) + r2(), random(), -dir.z * (3 + random() * 6) + r2(), on('punch') ? 0.3 : 0.5, on('punch') ? 0.3 : 0.6, i % 3 ? pick(SMOKE) : pick(HOT), 0, 0.8);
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
// an icicle leaves the string. own: the penguin that shot it, or nobody when it is yours
function loose1(from, to, w, own) {
  const g = throws.LOB.ballista,
    m = arms.bolt(),
    vel = throws.arc(from, to, w, { g });
  m.position.copy(from);
  shots.push({ kind: 'ballista', m, own, p: from.clone(), d: vel.clone().normalize(), t: 0, v: w.v, g, vel, w });
  snd.lob();
  snd.pop(0.5 * near(from.x, from.z));
  for (let i = 0; i < 5; i++) puff(from.x, from.y, from.z, r2() * 1.4, random(), r2() * 1.4, 0.08, 0.35, ICY[2], 4);
}
const fishing = () => shots.some(q => q.kind === 'boomerang');
// a blow from something soft and heavy (arms.js): it shoves, or knocks down, and nobody bleeds
function blow(b, n, d, hit, o) {
  arms.count(o.by, 'hits');
  fight.hit(b, me);
  if (b.rag) return b.rag.push(d.x * o.push, 1.2, d.z * o.push, hit.h, hit.side * 0.4);
  if (b.st !== 'stand') return;
  b.hp -= n;
  if (!o.down && b.hp > 0) return struck(b, d, hit, 0.8, me);
  arms.count(o.by, 'outs');
  b.last = { d: d.clone(), h: hit.h, side: hit.side, w: W.shotgun };
  feathers(hit.p.x, hit.p.y, hit.p.z, 9);
  limp(b, d, o.push, o.up, hit.h, hit.side);
  b.wake = b.hp > 0 || !fight.F.on; // in a fight, out is out
  alarm(hit.p, b, 0.8);
  jolt(0.14);
  if (on('kick')) hold = 0.045;
}
// ---- a bullet arrives -------------------------------------------------------------------------------------------------------
function land(hit, d, w) {
  const { p, n, mat } = hit;
  if (mat === 'sky') return;
  if (hit.bird) return hurt(hit.bird, w.dmg, d, hit, w);
  if (hit.roof) return roofed(hit, d, w.push);
  if (hit.piece) return brk.shove(hit.piece, d, w.push * 6);
  if (hit.part) {
    chip(hit, d, w.dmg, 'pierce');
    // a sniper round goes clean through a wall
    if (w.slowTail && !w.spent && ['wood', 'snow', 'glass'].includes(mat)) land(cast(p.clone().addScaledVector(d, 0.7), d), d, { ...w, dmg: w.dmg * 0.7, spent: true });
    return;
  }
  if (hit.folk) return lands.bump(hit.folk, d.x, d.z, min(1.4, 0.5 + w.push * 0.12)), feathers(p.x, p.y, p.z, 4);
  if (hit.prop) return heavy.hit(hit.prop, d, w.push * (w.pel > 1 ? 1.7 : 4.5), p), damage(hit.prop, 1, d, p, n, { force: w.dmg, by: 'pierce' });
  surface(mat, p, n, d);
  if (mat === 'ground' && lands.packed(p.x + d.x * 0.15, p.z + d.z * 0.15)) lands.wreck(p.x, p.z, w.pel > 1 ? 0.34 : 0.16 + min(0.5, w.push * 0.03));
}
// a part of a building that breaks. by: pierce, blunt or heat
function chip(hit, d, force, by, as = gun) {
  const { p, n, part } = hit,
    of = part.of;
  if (by !== 'heat') surface({ stone: 'rock' }[part.mat] || part.mat, p, n, d, part);
  return of.harm(part, p, d, force, by, as, n);
}
// into the snow on the cabin
function roofed(hit, d, f, r = 0.2 + f * 0.02, add = 0) {
  const { p } = hit;
  snd.snow();
  for (let i = 0; i < 9; i++) puff(p.x, p.y + 0.03, p.z, r2() * 1.4 - d.x, 1 + random() * 2.4, r2() * 1.4 - d.z, 0.1 + random() * 0.16, 0.5, pick(ICY));
  for (let i = 0; i < 3; i++) lumps.add(p.x, p.y, p.z, r2() * 1.6 - d.x, 1 + random() * 1.6, r2() * 1.6 - d.z, 0.3 + random() * 0.3, 4, ICY[0]);
  if (hit.roof.punch(p, r, f, add) > 6) snd.thud(0.6 * near(p.x, p.z)), jolt(0.1);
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
  // it lands on you just the same: it weighs you down for a moment, and some of it stays on
  if (y < hAt(me.x, me.z) + 1 && hypot(me.x - x, me.z - z) < 0.55 && !me.ride && t > (me.iced || 0)) {
    me.iced = t + 2.5;
    me.dig = 0.45;
    jolt(0.16);
    say(pick(['Brrr!', 'Right on the head!', 'Cold neck!']), me.x, hAt(me.x, me.z) + 1.9, me.z, '#9fe8ff');
    for (let i = 0; i < 12; i++) puff(me.x + r2() * 0.3, hAt(me.x, me.z) + 1.2, me.z + r2() * 0.3, r2() * 1.6, 0.6 + random(), r2() * 1.6, 0.14, 0.7, ICY[0]);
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
    if (h.prop || hard(h.mat)) hole(h.p, h.n, 0.4 + random() * 0.4, '#a80f18', 3, h.prop);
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
const SHOVE = 9; // m/s
function hurt(b, n, d, hit, w) {
  const p = hit.p,
    h = hit.h;
  fight.hit(b, w.quiet ? null : w.from || me);
  if (!w.from) arms.count(w.by, 'hits');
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
  // nine pellets are one push, not nine: a shove as hard as a body can take, and never a jump from one place to another
  const sp = hypot(b.fvx, b.fvz);
  if (sp > SHOVE) (b.fvx *= SHOVE / sp), (b.fvz *= SHOVE / sp);
  b.tw = (b.tw || 0) + hit.side * 0.22 * k * (h > 0.4 ? 1 : 0.3);
  b.k.bonk(on('squash') ? 0.8 + w.push * 0.5 : 3);
  b.k.feel('shock', 0.7);
  b.act.shout(0.5);
  if (!w.quiet) b.act.look(V(me.x, 1.1, me.z), 2.5, 1), alarm(p, b, 0.75); // or it has no idea where that came from
  for (let i = 0; i < 2; i++) puff(p.x, p.y, p.z, r2() * 2, 1 + random() * 2, r2() * 2, 0.11, 1, pick(DOWN), 1.6);
  if (b.st === 'dance' || b.st === 'burn') return;
  b.hp -= n;
  if (b.hp <= 0) {
    if (!w.from) arms.count(w.by, 'outs');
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
// Blasts you can see through (switch: punch). The light does the work: white for two pictures, then fire, then a ring of snow thrown outwards
// and a little smoke that is gone in half a second. Whoever you were aiming at is still there to be aimed at
const pop = halo('#ffd9a0', 1);
pop.visible = false;
pop.t = 9;
function popTick(dt) {
  pop.t += dt;
  pop.visible = pop.t < 0.16;
  if (!pop.visible) return;
  const u = pop.t / 0.16;
  pop.scale.setScalar(pop.r * (1.5 + 1.1 * u));
  pop.material.opacity = (1 - u) ** 1.5;
}
function burst(x, y, z, R1) {
  pop.position.set(x, y + 0.5, z);
  pop.r = R1;
  pop.t = 0;
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4 + r2() * 0.4,
      q = ((i + random()) / 26) ** 0.5 * R1 * 0.42;
    puff(x + cos(a) * q * 0.4, y + random() * 0.4, z + sin(a) * q * 0.4, cos(a) * q * 4.4, 1.2 + random() * 5, sin(a) * q * 4.4, 0.42 + random() * 0.6, 0.2 + random() * 0.24, HOT[i % 4], 2, 1, true);
  }
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4 + r2() * 0.3,
      q = (0.3 + random() * 0.7) * R1 * 0.42;
    puff(x + cos(a) * q, y + 0.3 + random() * 0.8, z + sin(a) * q, cos(a) * 1.6, 2.2 + random() * 2.2, sin(a) * 1.6, 0.55 + random() * 0.4, 0.45 + random() * 0.35, SMOKE[1 + (i % 2)], -1.2, 0.5, true);
  }
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * 6.283 + r2() * 0.06,
      v = 5.5 + random() * 3.5;
    puff(x + cos(a) * 0.4, y + 0.1, z + sin(a) * 0.4, cos(a) * v, 1.4 + random() * 2.6, sin(a) * v, 0.16 + random() * 0.26, 0.5 + random() * 0.35, ICY[i % 2], 8);
  }
  for (let i = 0; i < 10; i++) lumps.add(x + r2() * 0.4, y + 0.2, z + r2() * 0.4, r2() * 6, 3 + random() * 4, r2() * 6, 0.35 + random() * 0.5, 3.5, ICY[0]);
}
function boom(x, y, z, R1 = 3.2, own) {
  snd.boom();
  jolt(0.9);
  light(V(x, y + 1, z), 11);
  if (on('kick')) hold = max(hold, 0.045);
  alarm(V(x, y + 0.6, z), own, 1);
  if (on('cloth')) for (const c of cloths) c.blast(x, y, z, 9, R1 * 2.4);
  const punch = on('punch'),
    lean = on('lean'),
    fires = punch ? 0 : enough(46, 16, 0.8, 0.8, x, y, z),
    smokes = punch ? 0 : enough(24, 8, 1.7, 0.95, x, y, z),
    fat = (46 / fires) ** 0.3,
    fat2 = (24 / smokes) ** 0.3;
  if (punch) burst(x, y, z, R1);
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
  lands.wreck(x, z, R1 * 0.62, 0.7);
  brk.blast(x, y, z, R1);
  lands.hitFolk(x, z, R1 * 1.1, 0, 0, 1.5);
  if (on('trails')) trails.add(x, z, R1 * 0.42, 0, [1, 1, 1], 0.9);
  if (on('mess')) blood.add(x, z, R1 * 0.62, random() * 6, [0.085, 0.08, 0.078], 0.62, random() * 9);
  if (on('mess')) blood.add(x, z, R1 * 0.26, random() * 6, [0.04, 0.036, 0.034], 0.6, random() * 9);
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
    if (p.dead || p.v || D > R1 * 1.15) continue;
    const out = V((p.m.position.x - x) / (D || 1), 0.4, (p.m.position.z - z) / (D || 1)),
      thrown = heavy.live(p);
    // close by it goes to pieces. At the edge it is only knocked about, and what has weight is thrown there instead of taking all of it
    if (on('rules') && D > R1 * 0.55) damage(p, 1, out, null, null, { force: 330 * (1 - D / (R1 * 1.3)) * (thrown ? 0.35 : 1), by: 'blast' });
    else if (thrown && D > R1 * 0.5) continue;
    else if (on('smash')) smash(p, out, 1.4);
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
    lob = throws.LOB[gun] || throws.AHEAD.includes(gun);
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
  snow.cool = max(gun === 'boomerang' && fishing() ? 0.02 : 0, snow.cool - dt); // nothing to throw until it is back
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
  } else if (h.part) h.part.of.harm(h.part, h.p, d, 30 + 75 * s, 'blunt', 'test', h.n);
  else if (h.piece) brk.shove(h.piece, d, 20 + 50 * s);
  else if (h.prop) {
    const p = h.prop;
    heavy.hit(p, d, 14 + 30 * s, h.p);
    if (on('rules')) return damage(p, 1, d, null, null, { force: s * 70, by: 'blunt' });
    p.wob = 1;
    p.wd = [d.x, d.z];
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
  else if (hit.folk) lands.bump(hit.folk, d.x, d.z, 0.5 + (q.w?.k || 0.3) * 0.6), say('Splat!', p.x, p.y + 0.9, p.z, '#9fe8ff');
  else if (hit.mat === 'ground' && lands.packed(p.x + d.x * 0.15, p.z + d.z * 0.15)) {
    // a soft one sticks and makes the wall a little thicker, a hard one knocks a piece out of it
    if (q.w?.k > 0.35) lands.wreck(p.x + d.x * 0.2, p.z + d.z * 0.2, 0.34 + 0.34 * q.w.k), crumbs(p.x, p.z, 12);
    else lands.stick(p.x - d.x * 0.1, p.z - d.z * 0.1);
  } else if (hit.piece) brk.shove(hit.piece, d, 20);
  else if (hit.part) {
    // a soft one patches a wall of snow. A hard one is a blow like any other
    const a = hit.part;
    if (a.mat === 'snow' && a.role === 'wall' && !(q.w?.k > 0.35)) (a.hp = min(a.max, a.hp + 45)), a.give && ((a.give = null), a.of.show(a));
    else if (q.w) a.of.harm(a, p, d, q.w.cold, 'blunt', 'snowball', hit.n);
    if (!a.gone && a.mat !== 'snow') hole(p, hit.n, 0.3, '#f4f9fd', 3, a);
  } else if (hit.roof) roofed(hit, d, q.w ? 2.2 + 3.4 * q.w.k * (q.w.best ? 1.5 : 1) : 2, 0.22, q.w?.k > 0.4 ? 0 : 0.05);
  else if (hit.prop) {
    hit.prop.wob = 1;
    hit.prop.wd = [d.x, d.z];
    if (q.w) heavy.hit(hit.prop, d, 9 + 17 * q.w.k * (q.w.best ? 1.2 : 1), hit.p);
    if (q.w && !on('rules') && (hit.prop.mat === 'snow' || ['board', 'glass'].includes(hit.prop.kind))) damage(hit.prop, q.w.best ? 3 : q.w.k > 0.45 ? 2 : 1, d);
    if (hit.prop.mat !== 'glass') hole(hit.p, hit.n, 0.3, '#f4f9fd', 3, hit.prop);
    // yours do harm by how cold they are. The ones penguins throw at each other do not, or the town would wear away by itself
    if (q.w && on('rules')) damage(hit.prop, 1, d, null, null, { force: q.w.cold, by: 'blunt' });
  } else if (hit.mat === 'tree') dust(hit.p.x, hit.p.y + 0.4, hit.p.z, 0.5);
  else if (hard(hit.mat)) hole(hit.p, hit.n, 0.3, '#f4f9fd', 3);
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
  const hit = cast(V(me.x, 0.9 + hAt(me.x, me.z) + (me.lift || 0), me.z), d, far - 0.4);
  if (hit.folk) lands.bump(hit.folk, d.x, d.z, 0.7);
  if (hit.part) chip(hit, d, w.dmg || 14, 'heat');
  // heat eats a snow wall away from the front
  if (hit.mat === 'ground' && lands.packed(hit.p.x + d.x * 0.15, hit.p.z + d.z * 0.15)) {
    lands.wreck(hit.p.x + d.x * 0.15, hit.p.z + d.z * 0.15, 0.36);
    for (let i = 0; i < 2; i++) puff(hit.p.x + r2() * 0.2, hit.p.y + 0.1, hit.p.z + r2() * 0.2, r2() * 0.4, 1.2, r2() * 0.4, 0.26, 1.1, SMOKE[0], -0.4, 0.4);
  }
  if (hit.mat === 'ground' && on('trails')) trails.add(hit.p.x + r2() * 0.3, hit.p.z + r2() * 0.3, 0.4, 0, [1, 1, 1], 0.3);
  if (hit.mat === 'ground' && on('mess') && random() < 0.5) blood.add(hit.p.x + r2() * 0.4, hit.p.z + r2() * 0.4, 0.3, random() * 6, [0.02, 0.022, 0.026], 0.35, random() * 9);
  if (on('rules')) {
    if (hit.prop) damage(hit.prop, 1, d, hit.p, hit.n, { force: w.dmg || 14, by: 'heat' });
    else if (!hit.part && !hit.piece && hard(hit.mat)) surface(hit.mat, hit.p, hit.n, d, null, 'heat');
  } else if (hit.prop && random() < 0.16) damage(hit.prop, 1, d);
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
// how far you run in to hit somebody: what you can reach in a stride or two over the shoulder, across the square in the other views
const stride = () => (mode === 'shoulder' ? 5.5 : 14);
function reach1(x, z) {
  const d = hypot(x - me.x, z - me.z);
  if (d > stride()) return false;
  if (mode !== 'shoulder' || d < 1.2) return true;
  const h = cast(V(me.x, hAt(me.x, me.z) + (me.lift || 0) + 0.6, me.z), V((x - me.x) / d, 0, (z - me.z) / d), d - 0.6);
  return h.mat === 'sky' || !!h.bird || !!h.prop;
}
// bits of a snow wall
function crumbs(x, z, n) {
  const y = hAt(x, z);
  snd.snow();
  for (let i = 0; i < n; i++) puff(x + r2() * 0.4, y + random() * 0.5, z + r2() * 0.4, r2() * 2, 0.8 + random() * 1.8, r2() * 2, 0.1 + random() * 0.12, 0.6, ICY[i % 3]);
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
  const to = thing && (thing.k ? thing.k.p.g.position : thing);
  me.dash = on('follow') ? -WIND : 0.001;
  // nobody within reach: a good swing on the spot, at whatever is right in front of you
  me.goal = to && reach1(to.x, to.z) ? thing : { air: true, x: me.x0 + sin(me.yaw) * 1.06, z: me.z0 + cos(me.yaw) * 1.06 };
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
    if (G.air) {
      const px = me.x + ux * 0.9,
        pz = me.z + uz * 0.9;
      if (lands.packed(px, pz) && lands.wreck(px, pz, 0.8)) crumbs(px, pz, 24);
      // whatever stands in front of you, as high as you aimed
      const o = V(me.x, hAt(me.x, me.z) + (me.lift || 0) + 0.85, me.z),
        e = V(ux, max(-0.5, min(0.6, (aim.y - o.y) / max(1, hypot(aim.x - o.x, aim.z - o.z)))), uz).normalize(),
        h = brk.cast(o, e, 2.1);
      if (h?.part) chip(h, e, (me.load?.dmg || 34) * 2.6, 'blunt', 'mackerel');
      else if (h?.piece) brk.shove(h.piece, V(ux, 0.4, uz), 120);
      lands.hitFolk(px, pz, 0.9, ux, uz, 1);
    } else if (G.k) {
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
      if (G.kind !== 'ball') damage(G, 1, V(ux, 0, uz), V(x, G.m.position.y + 0.5, z), V(-ux, 0, -uz), { force: (me.load?.dmg || 34) * 1.2, by: 'blunt' });
    } else damage(G, 3, side, V(x, G.m.position.y + 0.5, z), V(-ux, 0, -uz), { force: (me.load?.dmg || 34) * 2.4, by: 'blunt' });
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
    if (q.fly) return q.fly(q, dt);
    if (q.stuck !== undefined) {
      q.stuck += dt;
      if (q.stuck > 9 || q.in?.dead) {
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
    } else if (q.kind === 'ballista') {
      if (q.own && !me.out) {
        const u = struckMe(q.p.clone().addScaledVector(q.d, -step), q.d, step + 0.1);
        if (u) return scene.remove(q.m), snd.ice(), say('Thunk!', me.x, 1.9, me.z, '#9fe8ff'), ouch(q.w.dmg * 0.3, q.own.x, q.own.z), false;
      }
      if (hit.bird && hit.bird !== q.own && hit.bird !== q.past) {
        for (let i = 0; i < 12; i++) puff(hit.p.x, hit.p.y, hit.p.z, r2() * 2.4, random() * 2.4, r2() * 2.4, 0.07 + random() * 0.08, 0.5, pick(ICY), 9);
        snd.ice();
        say('Thunk!', hit.p.x, hit.p.y + 0.7, hit.p.z, '#9fe8ff');
        hurt(hit.bird, q.w.dmg, q.d, hit, { ...W.ballista, ...q.w, from: q.own, by: 'ballista' });
        if (!q.w.through || q.past) return scene.remove(q.m), false;
        q.past = hit.bird; // a perfect one goes on into the next
      } else if (!hit.bird && hit.mat !== 'sky') {
        q.stuck = 4; // stays where it is for five seconds
        q.p.copy(hit.p).addScaledVector(q.d, 0.02);
        snd.ice();
        for (let i = 0; i < 8; i++) puff(hit.p.x, hit.p.y, hit.p.z, r2() * 2, random() * 2, r2() * 2, 0.07, 0.4, ICY[2], 9);
        if (hit.prop) (q.in = hit.prop), heavy.hit(hit.prop, q.d, 26, hit.p), damage(hit.prop, 1, q.d, hit.p, hit.n, { force: q.w.dmg, by: 'pierce' });
        else if (hit.folk) lands.bump(hit.folk, q.d.x, q.d.z, 0.9), (q.stuck = 9);
        else if (hit.roof) roofed(hit, q.d, 4);
        else if (hit.mat === 'ground' && lands.packed(hit.p.x + q.d.x * 0.15, hit.p.z + q.d.z * 0.15)) lands.wreck(hit.p.x + q.d.x * 0.2, hit.p.z + q.d.z * 0.2, 0.3), crumbs(hit.p.x, hit.p.z, 6);
        else if (hit.mat === 'water') q.stuck = 9;
      } else if (q.t > 3) return scene.remove(q.m), false;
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
        jolt(0.15);
        if (hit.prop) heavy.hit(hit.prop, q.d, 60, hit.p);
        if (hit.piece) brk.shove(hit.piece, q.d, 90);
        else if (hit.part) {
          // it takes hold, and out comes the log
          const a = hit.part,
            one = a.of.yank(a, V(me.x, 1, me.z));
          if (!one) chip(hit, q.d, q.w?.dmg || W.harpoon.dmg, 'pierce', 'harpoon');
          else works.line(one, q.m);
          snd.wood();
          q.t = 9;
          if (one) return false;
        } else if (on('rules')) {
          q.in = hit.prop;
          if (hit.prop) damage(hit.prop, 1, q.d, hit.p, hit.n, { force: q.w?.dmg || W.harpoon.dmg, by: 'pierce' });
          else if (hit.mat !== 'ground' && hit.mat !== 'folk') surface(hit.mat, hit.p, hit.n, q.d);
        } else {
          snd.wood();
          if (hit.prop) (hit.prop.wob = 1), hit.prop.kind === 'ball' && damage(hit.prop, 1, q.d);
        }
        q.p.copy(hit.p).addScaledVector(q.d, 0.1);
        if (hit.mat === 'ground') surface('ground', hit.p, hit.n, q.d);
        if (hit.mat === 'ground' && lands.packed(hit.p.x + q.d.x * 0.15, hit.p.z + q.d.z * 0.15)) lands.wreck(hit.p.x + q.d.x * 0.3, hit.p.z + q.d.z * 0.3, 0.62), crumbs(hit.p.x, hit.p.z, 12);
        if (hit.folk) lands.bump(hit.folk, q.d.x, q.d.z, 1.4), (q.t = 9);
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
  if (fight.F.on && !b.out) {
    // the street is the ring for them as well: shoved over the edge, they are back in at once, but not in one jump
    const back = v => max(-5 * dt, min(5 * dt, v));
    b.x += back(max(-7.8, min(shoreX(b.z) - 0.45, b.x)) - b.x);
    b.z += back(max(-3.1, min(5.6, b.z)) - b.z);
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
      const seat = on('home') ? room(b, b.home[0], b.home[1]) : b.home;
      wash(b, seat[0], seat[1]);
      if (fight.F.on) Object.assign(b, { cold, hp }); // back in the fight, as hurt as before
      if (on('home')) {
        // up through the snow, with a shake
        b.drop = b.rise = 0;
        k.y = hAt(b.x, b.z) - 1.5;
        for (let i = 0; i < 16; i++) puff(b.x + r2() * 0.5, hAt(b.x, b.z) + 0.1, b.z + r2() * 0.5, r2() * 1.6, 1.4 + random() * 1.6, r2() * 1.6, 0.22 + random() * 0.16, 0.6, ICY[0], 1.5, 0.8);
        if (on('town')) snd.pop(near(b.x, b.z));
      } else {
        k.y = 2.2;
        b.drop = 0;
        b.rise = undefined;
      }
    }
    if (b.rise === undefined) return; // digging itself up starts in this picture, or it would be seen for one where it was lost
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
    if (r.sink !== undefined) {
      // gone under where it lies, not whisked away
      r.sink += dt;
      p.tilt.position.y -= (3.4 + 2.8 * max(0, r.y - hAt(r.x, r.z) - 0.3)) * r.sink * r.sink; // all the way, from the top of a crate as well
      if (random() < dt * 40) puff(r.x + r2() * 0.4, hAt(r.x, r.z) + 0.1, r.z + r2() * 0.4, r2(), 1 + random(), r2(), 0.2, 0.5, ICY[0], 1, 0.8);
      if (r.sink > 0.6) (b.rag = null), (b.st = 'gone'), (b.t = 0.9), k.show(false);
      return;
    }
    if (b.wake && b.t > 0.9 && (r.speed < 0.9 || b.t > 2.4)) {
      if (on('lives') && (r.x < -8.2 || r.x > shoreX(r.z) || r.z < -3.3 || r.z > 5.8)) {
        // out of town or in the sea: under the snow, and up again where it lives
        if (on('home')) return void (r.sink = 0);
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
  if (b.drop !== undefined && b.rise !== undefined) {
    // out of the snow, a little too high, and down on its feet
    const u = min(1, (b.rise += dt / 0.55));
    k.y = hAt(b.x, b.z) - 1.5 * (1 - u) ** 2 + 0.28 * sin(PI * u);
    if (u >= 1) (b.drop = b.rise = undefined), k.bonk(2);
  } else if (b.drop !== undefined) {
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
// is this place inside something? `move` also takes it out
function inside(q, r, move) {
  let hit = false;
  for (const s of solids) {
    if (s.off || s.light) continue;
    P0.x = P0.ox = q.x;
    P0.z = P0.oz = q.z;
    P0.y = P0.oy = 0.4;
    s.out(P0, r);
    if (P0.x === q.x && P0.z === q.z) continue;
    hit = true;
    if (move) (q.x = P0.x), (q.z = P0.z);
  }
  return hit;
}
const P0 = {};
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
  if (me.ride) return riding();
  if (me.sit || card.busy()) return void (walk.vx = walk.vz = 0);
  if (me.hop) {
    const h = me.hop,
      u = min(1, (h.t += dt / 0.55)),
      y1 = hAt(h.x, h.z);
    walk.vx = walk.vz = 0;
    me.x = me.x0 = h.x0 + (h.x - h.x0) * u * u;
    me.z = me.z0 = h.z0 + (h.z - h.z0) * u * u;
    h.y = h.y0 + (y1 - h.y0) * (1 - (1 - u) ** 2) + sin(u * PI) * 0.35;
    if (u === 1) (me.hop = null), (me.y = undefined), snd.thud(0.3);
    return;
  }
  if (me.sl) sliding(dt, l > 0.3 ? atan2(fx * y - fz * x, fz * y + fx * x) : null, ice);
  else if (mode === 'shoulder' && !queue && !snow.on && snow.swing > 0.25 && (aiming.want || l <= 0.08)) me.yaw += turn(me.yaw, orbit.az + PI) * min(1, dt * 12);
  const v = hypot(walk.vx, walk.vz);
  // standing still, something heavy that slides into you moves you along
  if (v < 0.02 && !heavy.list.some(p => p.w.on && !p.w.K.light && hypot(p.x - me.x, p.z - me.z) < 1.2)) return;
  // uphill on foot is slower
  const up = me.sl || v < 0.05 ? 0 : max(0, hAt(me.x + (walk.vx / v) * 0.45, me.z + (walk.vz / v) * 0.45) - hAt(me.x, me.z)) / 0.45,
    slow = 1 / (1 + max(0, up - 0.12) * 1.1);
  const q = { x: me.x + walk.vx * dt * slow, y: 0.4, z: me.z + walk.vz * dt * slow };
  q.ox = q.x;
  q.oy = 0.4;
  q.oz = q.z;
  if (me.z > 9 && me.x > -12) q.y = q.oy = hAt(me.x, me.z) + 0.4; // the town is level, the range is not
  for (const o of solids) o.off || o.light || press2(o, q, 0.32, 175, dt, walk.vx, walk.vz);
  if (hypot(q.x, q.z) > 9) for (const o of lands.wide) abs(o.x - q.x) + abs(o.z - q.z) < 9 && o.out(q, 0.32);
  works.stop(me, q, walk);
  for (const k of lands.people()) {
    const d = hypot(q.x - k.x, q.z - k.z) || 0.01;
    if (d < 0.72) (q.x = k.x + ((q.x - k.x) / d) * 0.72), (q.z = k.z + ((q.z - k.z) / d) * 0.72);
  }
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
  const far = hypot(q.x, q.z),
    inn = within(q.x);
  if (inn);
  else if (me.z > RISE.z0 && me.x >= RISE.x0 && hypot(me.x, me.z) > 12.9) q.x = max(RISE.x0, q.x); // on the hill behind the range
  else if (q.z > RISE.z0 && q.x >= RISE.x0 && far > 13);
  else if (!on('island') ? far > 13 : far > 13 && q.x > -12 && q.z > 5) (q.x *= 13 / far), (q.z *= 13 / far);
  if (!inn) (q.x = max(WEST, q.x)), (q.z = max(NORTH, min(south(q.x), q.z)));
  // out over the water only on what has been built there
  const dry = (x, z) => inn || x <= shoreX(z) - 0.45 || (on('island') && !!pier(x, z, 0.3)) || (on('island') && PIERS.filter(p => x > p.x0 && x < p.x1 && z > p.z0 && z < p.z1).length > 1);
  if (!dry(q.x, q.z)) {
    if (me.x <= shoreX(me.z) - 0.4) q.x = min(q.x, shoreX(q.z) - 0.45);
    else if (dry(q.x, me.z)) q.z = me.z;
    else if (dry(me.x, q.z)) q.x = me.x;
    else (q.x = me.x), (q.z = me.z);
  }
  walled(q);
  if (fight.F.on) (q.x = max(-7.8, q.x)), (q.z = max(-3.1, min(5.6, q.z))); // the street is the ring
  if (me.sl && hypot(q.x - me.x, q.z - me.z) < me.sv * dt * 0.4) me.sv *= Math.exp(-14 * dt); // up against something
  // somebody in your way may have moved you into a wall: out of it again, and with no room at all you stay where you were
  if (inside(q, 0.31, true) && inside(q, 0.21) && !inside({ x: me.x, y: 0.4, z: me.z }, 0.21)) (q.x = me.x), (q.z = me.z);
  me.x = me.x0 = q.x;
  me.z = me.z0 = q.z;
  // over the shoulder the body stays on the cross, whichever way the feet go: a shooter that turns its back on what it aims at cannot aim
  if (mode === 'shoulder' && l > 0.08 && !me.sl && !queue && !snow.on && snow.swing > 0.25) me.yaw += turn(me.yaw, orbit.az + PI) * min(1, dt * 14);
  else if (!first && l > 0.08 && !me.sl && !queue && !snow.on && snow.swing > 0.25 && !aimed()) me.yaw += turn(me.yaw, atan2(walk.vx, walk.vz)) * min(1, dt * 10);
  // it swings round behind you by itself, unless you are looking about
  if (!first && !ptr && l > 0.08 && !me.sl && !aimed()) orbit.az += turn(orbit.az, (mode === 'shoulder' ? atan2(walk.vx, walk.vz) : me.yaw) + PI) * min(1, dt * 0.9) * (fight.F.on ? 0.3 : 1) * (0.35 * abs(x) + max(0, y));
}
function place(dt) {
  const k = me.k,
    p = k.p;
  if (deep.S.on) return tuck(true), deep.pose(dt, t);
  // the gun's own spring: a sharp push back, then a settle that goes a hair past
  if (on('kick')) {
    me.recV = (me.recV || 0) + (-me.rec * 210 - (me.recV || 0) * 17) * dt;
    me.rec += me.recV * dt;
  } else me.rec = max(0, me.rec - dt * 7);
  k.x = me.x;
  k.z = me.z;
  k.y = hAt(me.x, me.z) + (me.lift || 0);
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
  if (k.lie > 0.12) {
    // along the slope, nose first over the edge
    me.nose = (me.nose || 0) + ((me.air ? -me.vy * 0.05 : -(me.fall || 0)) - (me.nose || 0)) * min(1, dt * 9);
    p.tilt.rotation.x += Math.atan(me.nose) * k.lie;
    return void me.gait.place(1, !k.hidden, 0);
  }
  if (on('steps') && dt > 0) me.gait.walk(dt, ...mv, onIce(me.x, me.z)), me.gait.body(t);
  if (within(me.x)) {
    if (me.sit) for (const s of [0, 1]) p.fl[s].rotation.set(-1.1, 0, (s ? -1 : 1) * 0.3);
    return void me.gait.place(1, !k.hidden);
  }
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
        side: mode === 'shoulder' && on('frame') ? max(0, aiming.swing) : 0,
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
        away: gun === 'boomerang' && fishing(),
      });
    }
  }
  if (me.dig > 0) {
    me.dig -= dt;
    const u = sin(max(0, me.dig / 0.45) * PI);
    p.tilt.rotation.x += u * 0.55;
    p.fl[0].rotation.x -= u * 0.5;
  }
  if (me.ride && t > me.ride.at) {
    // sitting: leaning back, flippers on the edge, feet up in front
    p.tilt.rotation.x -= 0.3;
    for (const s of [0, 1]) p.fl[s].rotation.set(0.35, 0, (s ? 1 : -1) * 0.35);
    return void me.gait.place(1, !k.hidden, 0);
  }
  if (on('steps')) me.gait.place(0, !k.hidden);
  else me.gait.hide();
}
// up at the shoulder: aiming, winding up, shooting, and for a moment after
function busy() {
  return snow.on || !!queue || aimed() || !!me.dash || (fight.F.on && mode === 'shoulder') || t - (me.shotAt ?? -9) < 1.3;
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
  eye.k = 0; // whatever a shot did to the view stays behind
  if (m === 'follow' && mode !== 'follow') orbit.d = min(orbit.d, 5);
  if (m !== 'follow' && mode === 'follow') Object.assign(orbit, { d: 10.4, el: 0.17, az: -0.3 });
  if (m === 'town' && walk.roam && !first) Object.assign(orbit, { d: 10.4, el: 0.17, az: -0.3 }), (walk.roam = false);
  if (m === 'follow') walk.roam = false;
  if (m === 'shoulder') walk.roam = true;
  if (m === 'town' || m === 'follow') setAim(false);
  if (first && m === 'shoulder') orbit.az = eye.yaw - PI;
  if (m === 'first') eye.yaw = mode === 'shoulder' ? orbit.az + PI : me.yaw;
  mode = m;
  first = m === 'first';
  $('cross').hidden = $('bAim').hidden = !(m === 'shoulder' || (first && on('shoulder')));
  $('bSide').hidden = m !== 'shoulder';
  unwind(false);
  hud1();
  eye.k = 0;
  aiming.u = null;
  document.body.classList.toggle('over', m === 'shoulder');
  $('bView').textContent = { town: 'View: Town', shoulder: 'View: Shoulder', first: 'View: First person', follow: 'View: Follow' }[m];
  $('bWho').hidden = m !== 'follow';
  $('bWho').textContent = birds[who].soul.name;
}
// Snowballs have two buttons of their own: Throw for the right thumb, Quick for the left
// the two buttons are for every weapon, wherever there is a cross to aim with
function armed() {
  return !within(me.x) && (gun === 'snowball' || on('power')) && !range.on && !range.out && (mode === 'shoulder' || (first && on('shoulder')));
}
let shownHow = false;
function hud1() {
  const s = armed(),
    verb = gun === 'snowball' ? 'Throw' : ({ mackerel: 'Swing', boomerang: 'Throw', roller: 'Roll' })[gun] || 'Fire';
  $('bThrow').firstChild.textContent = verb;
  $('bThrow').setAttribute('aria-label', `${verb}. Tap for a quick one, hold for a strong one`);
  document.body.classList.toggle('snow', s);
  $('hint').textContent = s ? (throws.POUR.includes(gun) ? `Hold ${verb}. It builds up the longer you hold.` : `Tap ${verb} for a quick one. Hold it for far and hard.`) : 'Push the pad to walk. Tap to shoot, drag to look around.';
  $('bThrow').hidden = !s;
  if (s && !shownHow) (shownHow = true), $('hint').classList.remove('off');
  $('bFast').hidden = !s || !on('quick');
  $('bSlide').hidden = within(me.x) || !on('glide') || !(s || first || mode === 'shoulder') || range.on;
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
    // a finger's breadth is 20 dots on the screen, however long the lens is
    if (z > 0.3 && z < h.d && side < min(0.43, 0.33 + 40 * z * Math.tan((cam.fov * PI) / 360) / innerHeight) && up > 0 && up < 1.75 && (!best || z < best.z)) best = { bird: b, z, p: V(g.x, g.y + max(0.35, min(1.15, up)), g.z) };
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
    noClear();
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
  const glide = calm ? 0 : dt;
  if (viewGun.visible || first) {
    cam.fov = innerWidth < innerHeight ? 74 : 62;
    cam.position.set(me.x, 1.22 - 0.72 * min(1, me.k.lie || 0) + hAt(me.x, me.z) + (me.lift || 0), me.z);
    eye.k += (0 - eye.k) * min(1, dt * 6);
    zoomFirst(gun, innerWidth < innerHeight, glide);
    cam.rotation.set(eye.pitch + eye.k + r2() * j * 0.12, eye.yaw + PI + r2() * j * 0.12, r2() * j * 0.1, 'YXZ');
    const tall = innerWidth < innerHeight,
      o = held[gun],
      w = tall ? 0.15 : 0.25;
    for (const g in held) held[g].visible = g === gun && !(g === 'boomerang' && fishing());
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
      G = f ? (b.rag ? [b.rag.x, b.rag.y + 0.35, b.rag.z] : [b.k.p.g.position.x, b.k.p.g.position.y + 0.8, b.k.p.g.position.z]) : walk.roam ? [me.x, hAt(me.x, me.z) + (me.lift || 0) + 0.95, me.z] : [1, tall ? 0.9 : 1.25, 0.1],
      e = k => (soft ? 1 - Math.exp(-k * dt) : 1);
    cam.fov = tall ? 62 : 46;
    // getting on and off the lift it swings round you in a second, not in three pictures
    me.swing = max(0, (me.swing || 0) - dt);
    n.az += (orbit.az - n.az) * e(me.swing > 0 ? 7 * min(1, (SWING - me.swing) * 1.6 + 0.08) : mode === 'shoulder' ? 24 : 11);
    n.el += (orbit.el - n.el) * e(11);
    n.d += (orbit.d - n.d) * e(8);
    ['x', 'y', 'z'].forEach((a, i) => (n[a] += (G[i] - n[a]) * e(mode === 'shoulder' ? (me.swing > 0 ? 9 : me.ride || me.sl || me.air ? 45 : 16) : walk.roam && !f ? 9 : 5)));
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
      // down a hill the view goes down with you, or you would slide out of the bottom of it
      const dip = me.air && me.sl ? max(-0.5, tilt.v) : me.sl ? max(-0.62, min(0.12, Math.atan(me.fall || 0) * 0.85)) : 0; // in the air it holds still
      tilt.sit += ((me.ride ? 1 : 0) - tilt.sit) * (calm ? 1 : 1 - Math.exp(-4 * dt));
      tilt.v += (dip - tilt.v) * (calm ? 1 : 1 - Math.exp(-5 * dt));
      tilt.fast += ((me.sl ? min(1, max(0, (me.sv || 0) - 7) / 13) : 0) - tilt.fast) * (calm ? 1 : 1 - Math.exp(-3 * dt));
      eye.k += (0 - eye.k) * min(1, dt * 6);
      behind(n, n.az, gun, tall, cam.aspect, (o, d, far) => {
        // On the lift nothing pushes the camera: every post going by behind you threw it into your neck and out again. What is in the way thins out
        if (me.ride || me.swing > 0) return 99;
        ray.far = far + 0.3;
        // And elsewhere only what is wide: a post or the edge of a sign covers one line of sight, a wall at least three of these five
        const L = on('clear') ? walls : null,
          free = (x, y) => (ray.set(C.copy(o).addScaledVector(SIDE, x).addScaledVector(UP, y), d), !ray.intersectObjects(L, false).length);
        if (L) {
          SIDE.set(-d.z, 0, d.x).normalize();
          ray.set(o, d);
          const h = ray.intersectObjects(L, false)[0];
          if (!h) return 99;
          return free(0.34, 0) + free(-0.34, 0) + free(0, 0.3) + free(0, -0.3) > 2 ? 99 : h.distance;
        }
        ray.set(o, d);
        // what can thin out does not have to push the camera about
        return ray.intersectObjects(on('clear') ? walls : [...walls, ...props.filter(p => !p.dead && p.r >= 0.4 && p.body).map(p => p.m)], false)[0]?.distance ?? 99;
      }, glide, on('clear'), on('frame'));
      // without that: with your back to something the camera has nowhere to go, and you step out of its way
      if (!on('clear')) me.k.p.g.visible &&= hypot(cam.position.x - me.x, cam.position.z - me.z) > 1.3 + 0.3 * aiming.a || cam.position.y > hAt(me.x, me.z) + 1.9;
    } else {
      cam.position.copy(B).addScaledVector(A, min(n.d, n.wall));
      cam.position.y = max(hAt(cam.position.x, cam.position.z) + 0.4, cam.position.y - (f ? 0 : 0.25));
      cam.lookAt(n.x, n.y, n.z);
    }
    cam.position.x += r2() * j;
    cam.position.y += r2() * j;
    cam.rotateZ(r2() * j * 0.06);
  }
  if (me.sit) {
    // at the table: from over your own head, near enough to read the cards
    const tall = innerWidth < innerHeight, [x, z] = card.seatAt(0, tall ? 5.3 : 4.1);
    cam.fov = tall ? 66 : 46;
    cam.position.set(x, tall ? 4.9 : 2.9, z);
    cam.lookAt(card.TABLE.x + (tall ? 0.15 : 0.25), card.TABLE.y + 0.75, card.TABLE.z);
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
  if (deep.S.on) viewGun.visible = false, (me.k.p.g.visible ||= !(deep.S.r?.ghost > 0)), deep.view(cam, dt, innerWidth < innerHeight, calm);
  // the Deep Run lies high above the sea, where the haze would be gone: as thick there as down here, and a little more, so its far end fades.
  // Worked out after you have moved: one picture with the haze of the other place would give the change away
  if (deep.S.on && deep.below(me.x)) U.uHz.value.x = 2.1 * base.haze * sky.fog * Math.exp(max(0, cam.position.y) * U.uHz.value.y);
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
  if (window.testburg.eyeAt) {
    // tests only: a camera of its own
    const [e, c] = window.testburg.eyeAt;
    cam.fov = 50;
    cam.position.set(...e);
    cam.lookAt(...c);
    document.body.classList.add('bare');
  }
  // a panel over the bottom of a phone: slide the town up into what is left to see
  const open = $('menu'),
    // held upright the buttons cover the lower part, so the cross and everything round it sit a little higher
    up = me.sit ? deal.tall() * 0.42 : !open.hidden && innerWidth < 900 && innerHeight > 480 ? open.offsetHeight * 0.55 : !$('cross').hidden && innerWidth < innerHeight ? innerHeight * 0.12 : 0;
  lifted += (up - lifted) * (calm ? 1 : min(1, dt * 9));
  if (lifted > 0.5) cam.setViewOffset(innerWidth, innerHeight, 0, lifted, innerWidth, innerHeight);
  else if (cam.view?.enabled) cam.clearViewOffset();
  // the 85 mm lens steps back from here. Not over the shoulder or in first person: there the camera stays, and Aim brings things closer
  {
    const L = window.testburg.look,
      play = first || mode === 'shoulder';
    standBack(cam, L ? L[2] : play ? 0 : min(now1.d, now1.wall), on('lens') && (L || !play) ? 1 : 0, calm || L ? 0 : dt, innerWidth < innerHeight, behindWall);
    if (deep.S.on) (lens.focus = 9), (lens.blur = 0.0006);
    else if (play && !L) sight(cast, dt, calm, on('lens'), inFront, on('gale') ? sky.storm : 0);
    else if (lens.k) {
      // somebody stepping in front of the lens gets the focus, instead of filling the picture as a blur
      const to = inFront(lens.focus, lens.skip + 0.3);
      near1 = near1 && dt > 0 && !L ? near1 + (to - near1) * min(1, dt * 6) : to;
      lens.focus = near1;
    }
  }
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  if (on('clear') && deep.S.on && deep.S.ph === 'ride') nearLens(0.35, 1); // racing past a pole or a rock: it thins out before it fills the picture
  else if (!on('clear') || first || me.sit || deep.S.on || window.testburg.look) noClear();
  else if (mode === 'shoulder') clear(cam, A.set(me.x, hAt(me.x, me.z) + (me.lift || 0) + 0.7 - 0.35 * min(1, me.k.lie || 0), me.z), true, cam.position.distanceTo(A), 0, 0.6 * min(1, me.k.lie || 0));
  else clear(cam, A.set(now1.x, now1.y, now1.z), false, 0, lens.skip);
  uPt.value = (innerHeight * R.getPixelRatio() * 0.5) / Math.tan((cam.fov * PI) / 360);
  uLean.value.y = first ? 0.2 : mode === 'shoulder' ? 0.9 : lens.skip + min(2, orbit.d * 0.25); // through its own eyes, the smoke of the gun belongs right in front of you
  // somebody right beside the camera would only be a piece of a penguin: they step out of the picture, unless clear.js thins them out
  for (const b of birds) {
    const g = b.k.p.g.position,
      d = hypot(g.x - cam.position.x, g.z - cam.position.z),
      close = mode === 'shoulder' && !on('clear') && b.st === 'stand' && !b.rag && d < (aimed() ? 1.7 : 1) + (b.near ? 0.15 : 0);
    if (close !== !!b.near && (close ? !b.k.hidden : true)) b.k.show(!close), (b.near = close);
  }
  crossTick();
}
// what the cross is on, and how far away it is
let told = '',
  stop = false,
  looks = 0;
// Something between you and what the cross is on: the camera sees round it, the shot does not
function blockedShot(p, bird) {
  if (throws.LOB[gun] || gun === 'snowball' || gun === 'mackerel') return false; // these go over, or walk there
  const o = first ? cam.position : A.set(me.x, 1.02 + hAt(me.x, me.z), me.z).clone(),
    d = p.clone().sub(o),
    far = d.length(),
    h = cast(o, d.divideScalar(far), far);
  return h.d < far - 0.6 && (!bird || h.bird !== bird);
}
function crossTick() {
  if (range.on !== $('cross').classList.contains('off')) $('cross').classList.toggle('off', range.on);
  if ($('cross').hidden || range.on) return;
  $('cross').style.transform = `translateY(${-round(lifted)}px)`;
  const h = aiming.hit,
    f1 = aimed() && h && fair(h),
    man1 = h?.prop?.man && !h.prop.dead,
    who1 = f1 ? f1.bird.soul.name : h?.bird ? h.bird.soul.name : h?.prop?.kind === 'board' ? 'Target' : man1 ? 'Snowman' : '',
    m = f1 ? round(hypot(f1.p.x - me.x, f1.p.z - me.z)) : h && h.mat !== 'sky' ? round(hypot(h.p.x - me.x, h.p.z - me.z)) : 0,
    s = who1 && fight.F.on && (h.bird || f1?.bird) ? `${who1} ${max(0, round(fight.F.kind === 'snow' ? 100 - (f1 || h).bird.cold : ((f1 || h).bird.hp / fight.TOUGH) * 100))}%` : m > 3 || who1 ? `${who1} ${m} m`.trim() : '';
  if (looks++ % 3 === 0) stop = !!h && h.mat !== 'sky' && (!!who1 || !!h.prop) && blockedShot(f1 ? f1.p : h.p, f1?.bird || h.bird);
  const s1 = stop ? 'Blocked' : s;
  if (s1 !== told) $('crossT').textContent = told = s1;
  $('cross').classList.toggle('on', !!who1 && !stop);
  $('cross').classList.toggle('stop', stop);
  $('cross').classList.toggle('in', aiming.want);
}
function setAim(v) {
  if (!on('shoulder') || !(first || mode === 'shoulder')) v = false;
  if (!v) aiming.zoom = 1;
  aiming.want = v;
  $('bAim').setAttribute('aria-pressed', String(v));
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
  wear(on('whole'));
  lands.thin(cam.position, true); // what is far off keeps its plain shape
  U.uOne.value = n('whole');
  for (const b of birds) if (b.form && (b.form.h !== 1 || b.form.w !== 1) !== on('bodies')) shape(b, on('bodies'));
  if (on('lives') !== wasLive) {
    wasLive = on('lives');
    for (const b of birds) if (b.st === 'stand') wash(b, ...b.home);
  }
  develops(n('film'), n('real'), !after || on('ink'), n('finish'));
  keepWhole(scene, !on('clear')); // Before always has its outlines
  expose();
  uShape.value = n('shapes');
  uLean.value.x = n('lean');
  uFit.value = n('costume');
  $('stick').hidden = !on('walk');
  $('bPark2').hidden = !on('park');
  $('bMap').hidden = !on('island');
  for (const q of $('guns').children) q.hidden = arms.NEW.includes(q.value) && !on('newarms');
  if (arms.NEW.includes(gun) && !on('newarms')) arm('shotgun');
  bake.on = on('baked');
  for (const p of props) if (p.kind === 'glass') p.m.material = on('whole') ? mats.pane : mats.glass;
  for (const p of props) if (p.kind === 'board') p.m.visible = (!p.dead || on('popup')) && on('far');
  for (const m of lane.list) if (m.lane) m.parts.forEach(p => ((p.m.visible = on('lane') && !p.dead), p.body && (p.body.off = !on('lane') || p.dead)));
  if (!on('shoulder') && (mode === 'shoulder' || aiming.want)) setAim(false), setView(first ? 'first' : 'town');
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
let out2 = null; // the light in the shadows out of doors, to go back to when you leave the card house
// snow in the middle of the day is bright enough to burn out, so the lens closes a little then
const expose = () => (U.uLn.value.z = on('real') ? 0.84 * (on('whole') ? now.expo : 1) : 1);
function skySet(u) {
  const e = u * u * (3 - 2 * u);
  setTime(e, sun);
  out2 = [{ ...U.uLkS.value }, { ...U.uLkL.value }];
  sun.position.copy(sun.dir).multiplyScalar(30).add(sun.target.position);
  aimAir(S.sd.value);
  uAir.value = now.shaft;
  expose();
  if (u >= 0.5 || !scene.environment) scene.environment = env(hour);
  base = { i: now.i, haze: now.haze, env: (hour === 'night' ? 1 + 0.3 * e : 1) * (1 - 0.3 * sin(PI * u)) };
  mats.glass.emissiveIntensity = 0.3 + now.lamp * 0.9;
  mats.pane.emissiveIntensity = 0.35 + now.lamp * 0.75;
  halos.forEach((h, i) => (h.material.opacity = (i === halos.length - 1 ? 0.5 : 0.42) * (0.35 + now.lamp)));
}
// The sun's shadows cover 22 metres. In the town that is always the same piece; anywhere else it goes along in steps, each a whole number
// of dots of the shadow picture, so what stands still keeps the same shadow
const SX = V(0, 0, 0),
  SY = V(0, 0, 0);
function shade() {
  const T0 = sun.target.position,
    home = hypot(me.x, me.z) < 9 || range.on || !walk.roam;
  if (home ? !T0.x && T0.z === -1 && !T0.y : hypot(me.x - T0.x, me.z - T0.z) < 4.5 && abs(hAt(me.x, me.z) - T0.y) < 3) return;
  if (home) T0.set(0, 0, -1);
  else {
    const d = cam.getWorldDirection(A),
      k = 22 / sun.shadow.mapSize.x;
    T0.set(me.x + d.x * 2.5, hAt(me.x, me.z), me.z + d.z * 2.5);
    SX.set(0, 1, 0).cross(sun.dir).normalize();
    SY.copy(sun.dir).cross(SX);
    for (const v of [SX, SY]) T0.addScaledVector(v, round(T0.dot(v) / k) * k - T0.dot(v));
  }
  sun.position.copy(sun.dir).multiplyScalar(30).add(T0);
}
function skyTick(dt) {
  shade();
  if (walk.roam && !range.on) sheets(me.x, me.z);
  lands.thin(cam.position);
  if (skyT < 1) skySet((skyT = min(1, skyT + dt / 3.5)));
  weatherTick(dt, on('sky'), { position: lens.eye }, uPt.value, cloths.ease === 0.6, on('gale') && !range.on && (first || mode === 'shoulder') ? cam : null);
  U.uF3.value.y = on('wind') ? min(2.6, sky.wind / 0.8) : 0;
  sun.intensity = base.i * sky.dim;
  scene.environmentIntensity = base.env * (0.55 + 0.45 * sky.dim);
  U.uHz.value.x = base.haze * sky.fog;
  uSt.value = sky.storm;
  stormAir(on('gale') ? sky.storm : 0);
  uAir.value = now.shaft * (1 - sky.storm);
  uMist.value = 1 - sky.storm;
  airSeen();
  indoors();
  // fresh snow settles into old tracks
  if (on('sky') && sky.snow > 0.05) trails.fade(dt * sky.snow * 0.09), blood.fade(dt * sky.snow * 0.06);
  if (on('sky') && sky.snow > 0.05 && on('cap')) U.uF1.value.w += (1 + sky.snow * 0.25 - U.uF1.value.w) * min(1, dt * 0.2);
  if (!on('town')) return ['wind', 'sea', 'fire'].forEach(n => hum(n, 400, 1, 0));
  hum('wind', 260 + 260 * sky.wind + 90 * sin(t * 0.7), 1.6, (0.03 + 0.05 * sky.wind + 0.015 * sin(t * 1.1)) * (indoor ? 0.25 : 1), 'bandpass');
  hum('sea', 420 + 160 * sin(t * 0.55), 0.5, near(9.5, 1) * (0.09 + 0.05 * sin(t * 0.55)));
  const warmth = max(near(...FIRE), lands.camp ? near(lands.CAMP.x, lands.CAMP.z) : 0, indoor ? near(INN.x + 12, INN.z - 10) : 0);
  hum('fire', 900, 0.5, warmth * 0.05);
  if (random() < dt * 7) snd.crackle(warmth);
}
// Inside the card house: its own light, a layer of its own for the camera, and no wind. Where you stand decides it, so whatever takes you
// away (the map, a fight, Reset) takes you out as well
let indoor = false;
function indoors() {
  const v = within(me.x);
  if (v !== indoor) {
    indoor = v;
    document.body.classList.toggle('inside', v);
    hand.visible = !v && !range.on; // weapons stay at the door
    if (v) deck.traverse(o => o.layers.enable(card.IN));
    cam.layers.set(v ? card.IN : 0);
    scene.environment = v ? roomLight(hour) : env(hour);
    if (!v && out2) Object.assign(U.uLkS.value, out2[0]), Object.assign(U.uLkL.value, out2[1]);
    if (!v) rise(false);
    setAim(false);
    unwind(false);
    queue = null;
    hud1();
  }
  if (!v) return;
  if (scene.environment !== roomLight(hour)) scene.environment = roomLight(hour);
  sun.intensity = base.i * { day: 0.75, dusk: 0.8, alpen: 0.8, night: 0.35 }[hour] * sky.dim;
  scene.environmentIntensity = 1;
  // lamplight, not the blue of the snow
  const [a, b] = { day: [[0.48, 0.385, 0.285], [0.64, 0.55, 0.44]], dusk: [[0.45, 0.33, 0.235], [0.56, 0.43, 0.32]], alpen: [[0.45, 0.335, 0.25], [0.56, 0.44, 0.35]], night: [[0.37, 0.265, 0.175], [0.46, 0.34, 0.235]] }[hour];
  Object.assign(U.uLkS.value, { x: a[0], y: a[1], z: a[2] });
  Object.assign(U.uLkL.value, { x: b[0], y: b[1], z: b[2] });
  U.uHz.value.x *= 0.15;
  uAir.value = 0;
  U.uF3.value.y = 0;
}
// ---- the Deep Run: walk, slide or jump into one of the two holes -----------------------------------------------------------------------
function dive(which) {
  if (!which || deep.S.on || me.ride || me.hop || me.dash || me.rag || range.on || range.out || fight.F.on) return;
  if (mode !== 'shoulder') setView('shoulder');
  setAim(false);
  unwind(false);
  queue = null;
  if (ptr) clearTimeout(ptr.timer);
  Object.assign(me, { sl: 0, run: null, air: false, fast: false });
  toast('');
  deep.dive(which, cam);
}
const plunge = () => on('deep') && walk.roam && !me.air && dive(deep.close(me, 1.95));
deep.wire({
  me, walk, snd, store,
  jolt: v => jolt(v),
  sound: (k, ph) => on('town') && hum('wind', 380 + 900 * k, ph === 'ride' ? 0.9 : 2.5, 0.05 + 0.2 * k * k, 'bandpass'),
  leave: () => (deep.stop(), travel('deep')),
  done(o) {
    // out in the open again: the camera flies from where it is to behind your shoulder
    orbit.az = PI;
    aiming.pitch = -0.1;
    cut.p.copy(cam.position);
    cut.q.copy(cam.quaternion);
    cut.k = calm ? 1 : 0;
    Object.assign(now1, { x: me.x, y: me.y + 0.95, z: me.z, az: PI, wall: 99 });
    me.gait.reset();
    me.px = undefined;
    was = null;
    if (!o) return;
    const n = ['', 'first', 'second', 'third', 'last'][o.place];
    toast(`Deep Run: ${o.t.toFixed(1)} s, ${n} of four. ${!o.best ? 'That is the time to beat.' : o.t < o.best ? `Your best by ${(o.best - o.t).toFixed(1)} s!` : `Your best is ${o.best.toFixed(1)} s.`} The hole takes you back to the top`, 7);
  },
});
// sit down at the table, and get up again
function rise(v = true) {
  if (me.sit) (me.sit = 0), (me.y = undefined), deal.stand(), v && ([me.x, me.z] = card.seatAt(0, 3.45)), (me.x0 = me.x), (me.z0 = me.z);
  document.body.classList.remove('dealt');
}
function reset() {
  endFight();
  for (const p of props) {
    mend(p);
    p.back = 0;
    if (p.pop !== undefined) (p.pop = undefined), p.m.scale.setScalar(p.size);
    if (p.man?.lane && !on('lane')) (p.m.visible = false), p.body && (p.body.off = true);
  }
  if (scene.environment) skySet(skyT); // lamps that went out with a window
  events.length = 0;
  setAim(false);
  eye.k = 0;
  me.up = me.pitch = 0;
  me.shotAt = -9;
  me.load = null;
  Object.assign(snow, { on: false, s: 0, ammo: throws.CARRY, load: 0, cool: 0, swing: 9, up: 0 });
  arms.S.hot = 0;
  throws.hide();
  lane.reset();
  roof.reset();
  works.reset();
  lands.clean();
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
  eye.k = 0;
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
// Another size wipes the picture. So it waits until just before the next one is drawn: done at once, the page behind it showed for a moment,
// as a blue flash, each time a phone that could not keep up was given fewer pixels
let loading = true,
  resized = true;
const size = () => (resized = true);
function fit() {
  resized = false;
  R.setPixelRatio(pr);
  R.setSize(innerWidth, innerHeight, false);
  cam.aspect = innerWidth / innerHeight;
  uAsp.value = cam.aspect;
  uPx.value.set(innerWidth, innerHeight);
}
let away = false;
function tick(dt) {
  t += dt;
  U.uF3.value.z = t;
  S.k.value.z = t;
  skyTick(dt);
  popTick(dt);
  showTick(dt);
  for (const e of events) e.t += dt;
  if (queue) {
    if (queue.pour) aim.copy(snow.at || centre()), (me.load = throws.load(gun, snow.s, aimed()));
    else if (aimed() && queue.held) aim.copy(target());
    queue.t -= dt;
    while (queue && queue.t <= 0) {
      if (!first || queue.fresh) queue.fresh = false;
      shoot();
      if ((first || mode === 'shoulder') && on('kick')) eye.k += (W[gun].kick || 0) * 0.035;
      queue.t += (W[gun].gap && me.load?.gap) || W[gun].gap || (gun === 'mackerel' ? 1.8 : 0.75);
      if (!W[gun].gap) me.lastT = t;
      if (--queue.n <= 0 && !queue.held) queue = null;
    }
  }
  if (me.dash) dashTick(dt);
  snowHand(dt);
  if (!deep.S.on) walkTick(dt), heights(dt), plunge();
  if (deep.S.on) deep.tick(dt, t);
  around(dt);
  if (first && !queue && !me.dash) me.yaw = eye.yaw;
  place(dt);
  arms.tick(dt, gun === 'roller' && hand.visible && !me.sl && !me.rag && !me.out && !me.ride && !range.on && !range.out && snow.cool <= 0 && (first || mode === 'shoulder'), snow.on ? throws.load('roller', snow.s) : null, me.yaw, mode === 'shoulder' && on('frame') ? aiming.swing : 0);
  crowd.length = 0;
  for (const b of birds) {
    if (b.k.hidden || b.st === 'gone') continue;
    const g = b.k.p.g.position;
    if (b.rag) b.rag.P.slice(0, 3).forEach((p, i) => crowd.push([b.k, p.x, p.y, p.z, [0.31, 0.27, 0.25][i]]));
    else for (const [y, q] of [[0.34, 0.34], [0.72, 0.31], [1.12, 0.25]]) crowd.push([b.k, g.x, g.y + y, g.z, q]);
  }
  // too far off to be seen, and nobody is being chased: the town waits
  const gone = hypot(me.x, me.z) > 38 && !fight.F.on && !birds.some(b => b.rag);
  if (deep.DEEP) peaks.visible = !deep.below(me.x);
  if (gone !== away) {
    away = gone;
    for (const b of birds) (b.k.p.g.visible = !away), b.cape && (b.cape.m.visible = b.stiff.visible = false);
  }
  if (!away) birds.forEach(b => birdTick(b, dt));
  lands.tick(dt, t, me, DARK(), U.uF3.value.y);
  deal.tick(dt);
  propTick(dt);
  heavy.tick(
    dt,
    on,
    [range.on || me.k.hidden ? null : { x: me.x, y: hAt(me.x, me.z) + (me.lift || 0), z: me.z }, ...birds.map(b => (b.k.hidden || b.rag || b.old || b.st !== 'stand' ? null : { x: b.x, y: hAt(b.x, b.z), z: b.z }))],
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
  roof.tick(dt, on, slabbed, me);
  brk.tick(dt, on('breakable'), me);
  works.tick(dt, me, range.on || fight.F.on || within(me.x), muzzle);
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
  if (lands.camp) Object.assign(U.uFire.value, { x: lands.CAMP.x, y: hAt(lands.CAMP.x, lands.CAMP.z) + 0.75, z: lands.CAMP.z });
  if (indoor) Object.assign(U.uFire.value, { x: INN.x + 12, y: 1.0, z: INN.z - 9.2, w: on('fire') ? fl * 2.6 : 0 });
  halos[halos.length - 1].scale.setScalar(3.2 + fl * 0.5);
  if (!on('fire')) fire.was.children.forEach((c, i) => c.scale.set(1 + 0.12 * sin(t * 9 + i), 1 + 0.2 * sin(t * 11 + i * 2), 1));
  else if (random() < dt * 13) sparks.add({ x: FIRE[0] + r2() * 0.2, y: 0.6, z: FIRE[1] + r2() * 0.2, vx: r2() * 0.4 + U.uF3.value.y * 0.6, vy: 3.4 + random() * 1.6, vz: r2() * 0.4, life: 0.5 + random() * 0.5, w: 0.02, c: '#ff9a3a', k: 1.6 });
  if (random() < dt * 5) puff(FIRE[0], 1.4, FIRE[1], 0.3 * U.uF3.value.y + r2() * 0.1, 1, r2() * 0.1, 0.32, 2.2, SMOKE[1], -0.15, 0.22);
  if (on('flow')) for (let i = 0; i < 2; i++) if (random() < dt * 30) puff(10.7 + r2() * 1, -0.25, -8.7 + r2() * 0.5, r2() * 0.7, 0.8 + random() * 0.9, 0.5 + r2() * 0.6, 0.35 + random() * 0.4, 1 + random() * 0.6, ICY[0], 0.6, 0.22);
  if (random() < dt * (on('wind') ? 9 : 3)) puff(-9 + random() * 14, 2 + random() * 4, r2() * 7, 0.5 + U.uF3.value.y * 1.1, -0.5, r2() * 0.3, 0.05, 6, ICY[2], 0, 0.85);
  // cloth last, once everybody is where they are going to be
  const out = away ? [me] : [...birds, me];
  for (const b of out) {
    b.k.p.g.updateMatrixWorld(true);
    b.act.tick(dt, t, on);
    b.k.p.g.updateMatrixWorld(true);
    if (b.sway) b.sway.carry(dt, t, on('sway')), b.k.p.g.updateMatrixWorld(true);
  }
  const fit = on('costume');
  shapes.length = 0;
  for (const b of out) if (!b.k.hidden) shapes.push((b.shape = shapeOf(b.k, b.shape)));
  if (away) return;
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
  if (park) return void (last = ms); // the snow park is open: the town stands still
  const took = min(1000, ms - last || 16),
    real = min(0.1, took / 1000);
  last = ms;
  hold = max(0, hold - real);
  const dt = min(real, 0.05) * (slowmo ? 0.2 : 1) * (hold > 0 ? 0.04 : 1);
  const c0 = performance.now();
  // shadows are drawn every other picture: half the work of the second most expensive pass, and nobody can see a sixtieth of a second
  // While there is a lot of smoke to draw they wait a little longer, so the two never land on the same picture for long
  still++;
  const due = still > ((on('lean') && smog.now > 0.7) || sky.storm > 0.6 ? 2 : 1); // in a storm too: shadows are faint there
  if (due) still = 0;
  R.shadowMap.autoUpdate = due;
  const made = baked.made,
    programs = R.info.programs.length;
  draw(dt, real);
  R.shadowMap.autoUpdate = true;
  perf.frame(took, performance.now() - c0, (due ? 1 : 0) | (baked.made > made ? 2 : 0) | (R.info.programs.length > programs ? 4 : 0));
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
  if (resized) fit();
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
  feet.tick(on('finish') && !range.on, [...birds, me], heavy.list);
  // Penguins that cannot be in the picture stay out of it, with all they wear, and are put back right after
  const away1 = [];
  if (on('unseen') && !loading) { // behind the loading screen everything has to be drawn once
    cull.look(cam, sun.dir);
    const leave = o => o?.visible && ((o.visible = false), away1.push(o));
    for (const b of birds)
      if (!b.k.hidden && !cull.seen(b.k)) {
        leave(b.k.p.g);
        leave(b.cape?.m);
        for (const c of b.act.ends || []) leave(c.m);
        for (const q of b.sway.L) leave(q.m), leave(q.line);
      }
    for (const k of [...lands.people(), ...card.guests.map(q => q.k)]) if (!k.hidden && (k.p.g.updateMatrixWorld(true), !cull.seen(k))) leave(k.p.g);
  }
  gather();
  trails.draw(R);
  blood.draw(R);
  dome.position.copy(cam.position);
  develop(R, scene, cam, t);
  for (const o of away1) o.visible = true;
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
    o = cam.position.clone().addScaledVector(d, lens.skip), // from where the view would start without the long lens
    from = o.clone();
  if (!first && mode !== 'follow') {
    // start just beyond your own penguin, so a tap near it does not land behind it
    const D = hypot(me.x - o.x, me.z - o.z),
      ahead = ((me.x - o.x) * d.x + (me.z - o.z) * d.z) / (D || 1);
    if (ahead > 0.2) o.addScaledVector(d, max(0, (D - 0.6) / max(0.35, hypot(d.x, d.z))) * (D < 14 ? 1 : 0));
  }
  const close = o.distanceTo(from) > 0.1 && cast(from, d, o.distanceTo(from) + 0.3),
    h = close?.bird ? close : cast(o, d, 90),
    near = mid && fair(h, o, d);
  if (near) return near.p;
  if (h.bird && !h.bird.rag) h.p.addScaledVector(d, 0.2);
  return h.p;
}
function fire1(x, y, held) {
  if (deep.S.on) return deep.jump();
  if (within(me.x)) return; // weapons stay at the door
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
  if (gun === 'sniper' || gun === 'shotgun' || gun === 'bazooka' || gun === 'harpoon' || gun === 'mackerel' || arms.NEW.includes(gun)) {
    if (gun === 'boomerang' && fishing()) return;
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
  if (ptr && !two && e.pointerType === 'touch') {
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
    if (mode === 'shoulder' || first) {
      if (!on('shoulder')) return;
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
  if (deep.S.on) return deep.drag(dx);
  me.swing = 0;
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
view.addEventListener('wheel', e => (e.preventDefault(), mode === 'shoulder' || first ? wheel(e.deltaY) : (orbit.d = max(2.4, min(17, orbit.d * (1 + e.deltaY * 0.001))))), { passive: false });
const press = (id, f) => ($(id).onclick = () => (wake(), did($(id).firstChild.textContent.trim()), f()));
// how it was set up last time, so a reload does not start all over
const keep1 = store.get('set', {}),
  remember = o => store.set('set', Object.assign(keep1, o));
$('guns').innerHTML = Object.entries(W)
  .map(([k, w]) => `<button value="${k}" aria-pressed="false"${arms.NEW.includes(k) ? ' class="new"' : ''}>${w.name}</button>`)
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
let wasIn = null;
$('ba').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  const was = mode;
  after = b.value === 'after';
  apply();
  // Before has no shoulder view. After goes back to where you were
  if (!after && mode !== was) wasIn = was;
  else if (after && wasIn) setView(wasIn), (wasIn = null);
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
$('ver').textContent = 'Testburg v1, build ' + VER;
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
  save();
  if (e.target.name === 'cardhouse' && on('cardhouse') !== HOUSE) return location.reload(); // the land itself is another one
  if (e.target.name === 'deep' && on('deep') !== deep.DEEP) return location.reload();
  apply();
};
const every = v => {
  for (const f of FEATURES.features) F[f.key] = v && !f.off;
  after = true;
  save();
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
// A browser sends a click for the first finger only. These have to work while the other thumb is walking
{
  let down = null,
    made = -1e9;
  for (const id of ['bAim', 'bSide', 'bView', 'guns']) {
    const e1 = $(id);
    e1.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch' && !e.isPrimary) down = { id: e.pointerId, x: e.clientX, y: e.clientY, b: e.target.closest('button') };
    });
    e1.addEventListener('pointerup', e => {
      if (down?.id === e.pointerId && hypot(e.clientX - down.x, e.clientY - down.y) < 14) (made = performance.now()), down.b?.click();
      if (down?.id === e.pointerId) down = null;
    });
    // and should a browser send one after all, it counts once
    e1.addEventListener('click', e => e.isTrusted && performance.now() - made < 400 && (e.preventDefault(), e.stopImmediatePropagation()), true);
  }
}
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
press('bTest', () => speed());
press('bQuick', () => quick());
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
let there = false,
  came = 'town'; // the view you had when you opened Weapons testing
const HOW = { ballista: 'Hold Fire, and let go when it turns gold. Nobody hears who shot', boomerang: 'It comes back. Hit somebody and the next throw is stronger', roller: 'Hold Roll and walk: the ball grows, and shields you. Let go to bowl' };
function go(v) {
  there = v && on('lane');
  Object.assign(me, there ? { x: lane.LINE.x, z: lane.LINE.z, yaw: 0 } : { x: START.x, z: START.z, yaw: PI }, { px: undefined, dash: 0, y: undefined, ride: null, hop: null, run: null, sl: 0, air: false });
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
// ---- the snow park: SnowLab, a page of its own (snowlab/), opened over the town. The town waits meanwhile, just as you left it ----
let park = null,
  parkFrom = null, // the button that opened it
  parkSnow = null; // what was built there, for the next time
function setPark(v) {
  if (v === !!park || (v && (!on('park') || fight.F.on))) return;
  if (v) {
    park = document.createElement('iframe');
    Object.assign(park, { id: 'park', title: 'Snow park', src: `snow-park.html#${hour}-${sky.kind}` });
    parkFrom = document.activeElement;
    window.parkSnow = parkSnow;
    walk.x = walk.y = 0;
    walk.keys = {};
    $('bTown').before(park);
  } else {
    try {
      const { h, pack } = park.contentWindow.snowlab.snow;
      parkSnow = { h: h.slice(), pack: pack.slice() };
      park.contentWindow.snowlab.R.forceContextLoss(); // a phone gets its memory back at once
    } catch {} // it was closed while still loading
    park.remove();
    park = null;
  }
  rest(v);
  $('bTown').hidden = !v;
  for (const e of document.body.children) if (e !== park && e.id !== 'bTown') e.inert = v; // the buttons underneath cannot be reached
  (v ? $('bTown') : parkFrom)?.focus({ preventScroll: true });
}
press('bPark2', () => setPark(true));
press('bTown', () => setPark(false));
press('bLane', () => {
  go(!there);
  remember({ town: !there });
});
// ---- a belly slide, to get somewhere fast or out of the way ---------------------------------------------------------------------
function glide() {
  if (deep.S.on || within(me.x) || !on('glide') || me.sl || me.slCool || range.on || range.out || me.dash || me.out || !['shoulder', 'first'].includes(mode)) return false;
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
  // a hill pulls you down it, and a bank turns you back
  const s = sin(me.sa),
    c = cos(me.sa),
    fall = (hAt(me.x + s * 0.4, me.z + c * 0.4) - hAt(me.x - s * 0.4, me.z - c * 0.4)) / 0.8,
    side = (hAt(me.x + c * 0.4, me.z - s * 0.4) - hAt(me.x - c * 0.4, me.z + s * 0.4)) / 0.8,
    hill = hypot(fall, side) > 0.1;
  me.fall = fall;
  if (!me.air) {
    me.sv *= Math.exp(-(ice ? (onLake(me.x, me.z) ? 0.22 : 0.45) : fall < -0.06 ? 0.14 : me.fast ? (me.z > FOOT + 2 ? 3.4 : 0.55) : 1.5) * dt);
    if (hill) (me.sv = min(28, max(0, me.sv - (fall / hypot(1, fall)) * 17 * dt))), (me.sa -= max(-1, min(1, side)) * 1.5 * dt);
  }
  if (to !== null) me.sa += max(-1.8 * dt, min(1.8 * dt, turn(me.sa, to))); // it can be bent a little
  me.yaw = me.sa;
  walk.vx = sin(me.sa) * me.sv;
  walk.vz = cos(me.sa) * me.sv;
  groove(me);
  if (me.air || (me.sv > 2.3 && (me.sl < 2.2 || me.fall < -0.06 || onLake(me.x, me.z) || (me.fast && me.sv > 3)))) return;
  me.fast = false;
  me.sl = 0;
  me.slCool = 0.35;
  walk.vx *= 0.7;
  walk.vz *= 0.7;
}
// ---- up and down: off the end of a jump you fly, and you sit on a chair of the lift ----------------------------------------------------
function heights(dt) {
  const under = hAt(me.x, me.z),
    g = under + max(lands.floor(me.x, me.z), works.stand(me, under, dt));
  if (me.sit) (me.y = me.sit), (me.air = false), (me.vy = 0);
  else if (me.ride || me.hop) (me.y = (me.ride || me.hop).y ?? g), (me.air = false), (me.vy = 0);
  else if (me.y === undefined || !dt) (me.y = g), (me.air = false), (me.vy = 0);
  else if (me.air) {
    me.vy -= 19 * dt;
    me.y += me.vy * dt;
    me.flown += dt;
    if (me.y <= g) {
      me.y = g;
      me.air = false;
      if (me.sl) me.sv = min(28, me.sv + max(0, -me.vy) * min(0.4, max(0, -(me.fall || 0)))); // come down on a slope and the drop turns into speed
      for (let i = 0; i < 16; i++) puff(me.x + r2() * 0.4, g + 0.08, me.z + r2() * 0.4, r2() * 2 + walk.vx * 0.2, 0.8 + random() * 1.6, r2() * 2 + walk.vz * 0.2, 0.1 + random() * 0.12, 0.6, ICY[0]);
      snd.thud(0.5);
      jolt(0.18);
      if (me.flown > 0.45) say(`${me.flown.toFixed(1)} s in the air!`, me.x, me.y + 1.8, me.z, '#ffd83d');
    }
  } else {
    const next = me.y + me.vy * dt - 9.5 * dt * dt;
    if (me.sl && me.sv > 4 && g < next - 2 * dt && me.vy > -14) (me.air = true), (me.flown = 0), (me.y = next), (me.vy -= 19 * dt);
    else if (!me.sl && g < me.y - 0.8) (me.air = true), (me.flown = 0), (me.vy = 0); // hopped off the lift
    else (me.vy = max(-12, min(9, (g - me.y) / dt))), (me.y = g);
  }
  me.lift = me.y - under;
  // a run is timed from the top to the foot of the hill
  if (me.sl && me.z < HEAD + 4.5 && !me.run && !me.ride) me.run = { t: 0, x: 0, n: 0 };
  if (me.run) {
    const r = me.run;
    r.t += dt;
    r.n++;
    // which run you are on is settled near the top. Leave it for another, and there is no time
    const on1 = q => abs(me.x - q.x - (q.name === 'Switchback' ? weave(me.z) * 0.5 : 0)) < q.wide + 2.5;
    if (!r.w && me.z > HEAD + 12) r.w = RUNS.find(on1) || 'none';
    if (r.w && me.z < FOOT - 9 && (r.w === 'none' || !on1(r.w)) && !r.off) (r.off = true), toast('Off the run. No time this way', 2.5);
    if (me.sl) me.fast = true;
    if (r.t > 45 || (!me.sl && !me.air) || me.z < NORTH) me.run = null;
    else if (me.z > FOOT - 4 && (r.off || !r.w || r.w === 'none')) me.run = null;
    else if (me.z > FOOT - 4) {
      const w = r.w,
        best = store.get('runs', {}),
        old = best[w.name];
      me.run = null;
      if (!old || r.t < old) store.set('runs', { ...best, [w.name]: +r.t.toFixed(2) });
      toast(`${w.name}: ${r.t.toFixed(1)} s. ${old ? (r.t < old ? `Your best by ${(old - r.t).toFixed(1)}!` : `Best ${old.toFixed(1)}`) : 'That is the time to beat'}`, 5);
    }
  }
}
const SWING = 1.5;
function turnTo(az) {
  orbit.az = now1.az + turn(now1.az, az); // the short way round
  me.swing = calm ? 0 : SWING;
}
function riding() {
  const r = me.ride,
    u = t - r.at;
  walk.vx = walk.vz = 0;
  me.yaw += turn(me.yaw, PI) * 0.15;
  if (u < 0) return void ((me.x += (LIFT.x + 0.95 - me.x) * 0.12), (me.z += (LIFT.z0 - 0.1 - me.z) * 0.12), (r.y = hAt(me.x, me.z)));
  me.x = LIFT.x + 0.95;
  me.z = LIFT.z0 - u * lands.SPEED;
  {
    // lifted off the snow, not put on the chair from one picture to the next
    const g = hAt(me.x, me.z), k = min(1, u / 0.5);
    r.y = g + max(0, lands.seatY(me.z) - 0.08 - g) * k * k * (3 - 2 * k);
  }
  me.z -= 0.3; // in front of the back rest
  if (me.z > LIFT.z1 + 0.1) return;
  Object.assign(me, { ride: null, x: LIFT.x + 1.2, z: LIFT.z1 - 1, y: r.y, air: true, vy: 0, flown: 0, px: undefined, yaw: PI });
  turnTo(PI);
  aiming.pitch = -0.12;
  toast('Pick a run and press Slide');
}
// snow that has been packed is a wall: you stop at it, or go through it if you come sliding
function walled(q) {
  if (!inLab(q.x, q.z, -0.4)) return;
  const y = hAt(me.x, me.z) + 0.42,
    l = hypot(q.x - me.x, q.z - me.z),
    hit = (x, z) => {
      const d = hypot(x - me.x, z - me.z);
      if (d < 1e-5) return false;
      const a = me.x + ((x - me.x) / d) * (d + 0.3),
        b = me.z + ((z - me.z) / d) * (d + 0.3);
      return hAt(a, b) > y && lands.packed(a, b);
    };
  if (l < 1e-5 || !hit(q.x, q.z)) return;
  if (me.sl && me.sv > 3) {
    for (const d of [0.3, 0.8]) lands.wreck(q.x + sin(me.sa) * d, q.z + cos(me.sa) * d, 0.85);
    me.sv *= 0.62;
    snd.smash();
    say('Crunch!', q.x, hAt(me.x, me.z) + 1.7, q.z, '#ffffff');
    for (let i = 0; i < 24; i++) puff(q.x + r2() * 0.5, y + random(), q.z + r2() * 0.5, r2() * 2.4, 1 + random() * 2, r2() * 2.4, 0.1 + random() * 0.12, 0.7, ICY[i % 3]);
  } else if (!hit(q.x, me.z)) q.z = me.z;
  else if (!hit(me.x, q.z)) q.x = me.x;
  else (q.x = me.x), (q.z = me.z);
}
// ---- the map, and going there ------------------------------------------------------------------------------------------------------------
let toastT = 0;
function toast(s, secs = 3.4) {
  $('tale').textContent = s;
  $('tale').hidden = !s;
  toastT = s ? secs : 0;
}
const BOX = [-63, -108, HOUSE ? 34 : 19, 37]; // what the map shows: west, north, east, south
function drawMap() {
  const c = $('mapC'),
    k = 3,
    w = (c.width = (BOX[2] - BOX[0]) * k),
    h = (c.height = (BOX[3] - BOX[1]) * k),
    q = c.getContext('2d'),
    I = q.createImageData(w, h);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      // straight from the ground itself, lit from the north-west, so the map cannot be wrong
      const x = BOX[0] + (i + 0.5) / k,
        z = BOX[1] + (j + 0.5) / k,
        y = hAt(x, z),
        s = (hAt(x + 0.6, z) - y) * 150 + (hAt(x, z + 0.6) - y) * 110,
        sea = x > shoreX(z) && y < SEA,
        ice = onIce(x, z) && x < shoreX(z) - 1.2,
        path = !sea && (onPath(x, z) < 0.5 || (hypot(x, z) < 8 && abs(z - 1.2) < 0.7)) && (x * 0.7 + z) % 1.6 > -1.6 + 0.5 && abs((x * 0.8 + z * 1.1) % 1.5) > 0.6,
        u = max(0, min(1, y / 27)),
        l = max(-75, min(24, s)) - (!sea && Math.floor(y / 3) !== Math.floor(hAt(x + 0.34, z + 0.2) / 3) ? 26 : 0),
        [a, b, d] = sea ? (y < SEA - 1.2 ? [38, 92, 140] : [70, 148, 186]) : ice ? [120, 196, 230] : path ? [150, 122, 98] : [196 + 52 * u + l, 214 + 36 * u + l, 234 + 18 * u + l * 0.7];
      I.data.set([a, b, d, 255], (j * w + i) * 4);
    }
  q.putImageData(I, 0, 0);
  // the woods, the runs and the roofs
  const X = x => (x - BOX[0]) * k,
    Z = z => (z - BOX[1]) * k,
    M = new T.Matrix4();
  for (const o of wood2) for (let i = 0; i < o.count; i++) {
    o.getMatrixAt(i, M);
    const [x, z] = [X(M.elements[12]), Z(M.elements[14])];
    q.fillStyle = '#2f6b50';
    q.beginPath();
    q.moveTo(x, z - 5);
    q.lineTo(x + 3, z + 2);
    q.lineTo(x - 3, z + 2);
    q.fill();
  }
  q.lineWidth = 2;
  for (const r of RUNS) {
    q.strokeStyle = r.color;
    q.beginPath();
    for (let z = HEAD + 2; z < FOOT; z++) q.lineTo(X(r.x + (r.name === 'Switchback' ? weave(z) : 0)), Z(z));
    q.stroke();
  }
  q.strokeStyle = '#26333f';
  q.lineWidth = 1;
  q.strokeRect(X(LAB.x - LAB.e), Z(LAB.z - LAB.e), 16 * k, 16 * k);
  q.beginPath();
  q.moveTo(X(LIFT.x), Z(LIFT.z0));
  q.lineTo(X(LIFT.x), Z(LIFT.z1));
  q.stroke();
  for (const h of [...HOMES, { ...spot('cards'), wall: '#c23b32' }, { x: -3.1, z: -4.7, wall: '#875433' }]) (q.fillStyle = h.wall), q.fillRect(X(h.x) - 5, Z(h.z) - 4, 10, 8), q.strokeRect(X(h.x) - 5, Z(h.z) - 4, 10, 8);
}
let mapped = false;
const at = (x, z) => [((x - BOX[0]) / (BOX[2] - BOX[0])) * 100, ((z - BOX[1]) / (BOX[3] - BOX[1])) * 100];
function setMap(v) {
  if (v && (fight.F.on || park)) return;
  if (v && !mapped) {
    mapped = true;
    drawMap();
    $('mapP').innerHTML = PLACES.map(p => `<button value="${p.id}" style="left:${at(p.x, p.z)[0]}%;top:${at(p.x, p.z)[1]}%;--k:${p.color}">${p.tag || p.name}</button>`).join('');
    $('mapL').innerHTML = PLACES.map(p => `<li><button value="${p.id}" style="--k:${p.color}"><b>${p.name}</b> <span>${p.for}</span></button></li>`).join('');
    for (const e of $('mapL').querySelectorAll('button > *')) e.style.pointerEvents = 'none';
    $('mapL').onclick = $('mapP').onclick = e => e.target.value && (setMap(false), travel(e.target.value));
  }
  $('map').hidden = !v;
  $('bMap').setAttribute('aria-expanded', String(v));
  if (v) {
    const [x, y] = at(me.x, me.z);
    Object.assign($('mapY').style, { left: x + '%', top: y + '%', transform: `translate(-50%,-50%) rotate(${180 - (me.yaw * 180) / PI}deg)` });
    walk.x = walk.y = 0;
    $('mapX').focus({ preventScroll: true });
  } else $('bMap').focus({ preventScroll: true });
}
function travel(id) {
  const p = spot(id);
  if (!p || fight.F.on) return;
  if (range.on || range.out) range.leave?.();
  go(id === 'range');
  if (id !== 'range') {
    const [x, z, yaw] = p.at;
    Object.assign(me, { x, z, yaw, x0: x, z0: z });
    orbit.az = yaw + PI;
    eye.yaw = yaw;
    me.gait.reset();
  }
  cut.k = 1; // it is not flown there: the camera would go through a hill
  Object.assign(now1, { x: me.x, y: hAt(me.x, me.z) + 0.95, z: me.z, az: orbit.az });
  was = null;
  toast(p.name + '. ' + p.for);
}
// a wall or a tower of snow right in front of you: you can get up on it
function ledge() {
  if (!inLab(me.x, me.z, 0.3) || me.sl || me.air || me.hop) return null;
  for (const d of [0.7, 1, 1.3]) {
    const x = me.x + sin(me.yaw) * d,
      z = me.z + cos(me.yaw) * d,
      up = hAt(x, z) - hAt(me.x, me.z);
    if (lands.packed(x, z) && up > 0.45 && up < 4.2) {
      // a little farther in, where it is flat
      const X = me.x + sin(me.yaw) * (d + 0.28),
        Z = me.z + cos(me.yaw) * (d + 0.28);
      return ['climb', 'Climb up', lands.packed(X, Z) && hAt(X, Z) > hAt(x, z) - 0.25 ? [X, Z] : [x, z]];
    }
  }
  return null;
}
// where you are now, and what can be done right there
let was = null,
  kit = true,
  sure = 0, // until when a second press of Clear counts
  planT = 0, // how much longer the blue outline shows
  chosen = 'wall', // what the blue shape in the building zone shows
  deed = null;
const DARK = () => hour !== 'day';
function around(dt) {
  if (toastT > 0 && (toastT -= dt) <= 0 && !lands.telling()) toast('');
  const p = PLACES.find(q => hypot(q.x - me.x, q.z - me.z) < q.r + (q.id === was?.id ? 1.5 : 0));
  // what you were just told comes first: a name can wait
  if (p && p !== was && !range.on && (toastT <= 0 || was === null)) {
    if (was !== null && p.id !== 'lake') toast(p.name + '. ' + p.for);
    was = p;
  } else if (!p && was) was = undefined;
  const lab = inLab(me.x, me.z) && !range.on && on('island') && !fight.F.on;
  // walked away from the range: the button takes you there again
  if (there && !range.on && hypot(me.x - lane.LINE.x, me.z - lane.LINE.z) > 9) (there = false), ($('bLane').textContent = 'Range');
  if ($('kit').hidden === (lab && kit)) ($('kit').hidden = !(lab && kit)), ($('kit').scrollLeft = 0); // always opens at its first button
  for (const b of $('kit').children) b.classList.toggle('on', planT > 0 && b.value === chosen);
  $('guns').hidden = lab && kit;
  // where it will stand shows once you have picked something to build, and goes when you shoot or do not build after all
  if (planT > 0) planT -= dt;
  if (queue || !(lab && kit) || me.sl) planT = 0;
  lands.plan(planT > 0 ? chosen : null, me);
  document.body.classList.toggle('lab', lab);
  if (me.ride && me.ride.side === undefined) (me.ride.side = 1), turnTo(-0.95);
  const post = there && !range.on && !me.ride && hypot(me.x - lane.LINE.x, me.z - lane.LINE.z) < 1.6; // where you arrive at the range
  deed = range.on || fight.F.on || !on('island') ? null : me.ride ? (t > me.ride.at + 0.5 ? ['off', 'Hop off'] : null) : (me.sit ? null : within(me.x) && hypot(me.x - card.TABLE.x, me.z - card.TABLE.z) < 3.9 ? ['sit', 'Sit down and play'] : on('deep') && deep.close(me, 5.5) ? ['dive', 'Dive in'] : lands.offer(me, DARK())) || ledge() || (post ? ['bench', 'Weapons testing'] : null) || (lab && !kit ? ['kit', 'Build'] : null);
  const b = $('bDo');
  b.hidden = !deed;
  if (deed && b.textContent !== deed[1]) b.textContent = deed[1];
}
const DO = {
  bench: () => range.open(true),
  dive: () => dive(deep.close(me, 5.6)),
  door: way => {
    if (!card.push(way, (x, z, yaw) => {
      Object.assign(me, { x, z, yaw, x0: x, z0: z, px: undefined, y: undefined, sl: 0, air: false, hop: null, run: null });
      orbit.az = yaw + PI;
      eye.yaw = yaw;
      aiming.pitch = within(x) ? -0.12 : -0.07;
      me.gait.reset();
      walk.vx = walk.vz = 0;
      cut.k = 1;
      Object.assign(now1, { x, y: hAt(x, z) + 0.95, z, az: orbit.az, wall: 1.6 });
      indoors();
      shade();
      toast('');
    })) return;
    snd.wood();
    setTimeout(snd.wood, 420);
  },
  sit: () => {
    const [x, z] = card.seatAt(0);
    Object.assign(me, { x, z, x0: x, z0: z, px: undefined, sit: card.TABLE.y + 0.32, yaw: PI / 2 });
    me.gait.reset();
    orbit.az = -PI / 2;
    document.body.classList.add('dealt');
    deal.sit();
    toast('');
  },
  climb: ([x, z]) => (me.hop = { t: 0, x0: me.x, z0: me.z, y0: hAt(me.x, me.z), x, z }),
  lift: () => (me.sl = 0, me.run = null, queue = null, me.ride = { at: lands.nextChair(t), y: hAt(me.x, me.z) }),
  off: () => (me.ride = null),
  tale: () => lands.story(),
  dusk: () => (setHour('dusk'), toast('The sun goes down. Somebody is lighting a fire')),
  kit: () => (kit = true),
  knock: h => (snd.wood(), setTimeout(snd.wood, 160), setTimeout(() => (toast(lands.answer(h.id), 4.2), on('roof') && lands.shake(h.id)), 420)),
};
const MAKE = {
  guns: () => (kit = false),
  scoop() {
    const x = me.x + sin(me.yaw) * 0.95 - LAB.x,
      z = me.z + cos(me.yaw) * 0.95 - LAB.z;
    me.dig = 0.45;
    if (plot.carried > 0.95) return toast('Your flippers are full. Pack it somewhere');
    if (abs(x) > LAB.e - 0.9 || abs(z) > LAB.e - 0.9) return toast('Too close to the edge');
    const q = plot.scoop(x, z) + plot.scoop(x, z);
    if (q < 0.004) return toast('That is ice. Dig where the snow is deep');
    snd.snow();
    for (let i = 0; i < 10; i++) puff(LAB.x + x + r2() * 0.2, hAt(me.x, me.z) + 0.15, LAB.z + z + r2() * 0.2, r2(), 1 + random() * 1.4, r2(), 0.08 + random() * 0.08, 0.5, ICY[0]);
    toast(`Carrying ${round((plot.carried / 0.96) * 100)}% of what you can`, 1.6);
  },
  pack() {
    const x = me.x + sin(me.yaw) * 1.05 - LAB.x,
      z = me.z + cos(me.yaw) * 1.05 - LAB.z;
    me.dig = 0.45;
    if (plot.carried < 0.005) return toast('Scoop some snow first');
    if (abs(x) > LAB.e - 0.9 || abs(z) > LAB.e - 0.9) return toast('Too close to the edge');
    plot.deposit(x, z);
    snd.thud(0.35);
    toast(plot.carried > 0.01 ? `${round((plot.carried / 0.96) * 100)}% left to pack` : 'All packed', 1.6);
  },
  ...Object.fromEntries(['wall', 'low', 'tower', 'fort'].map(k => [k, () => toast(lands.build(k, me.x, me.z, me.yaw) ? { wall: 'The crew is on it: a wall right in front of you', low: 'The crew is on it: a low wall to shoot over', tower: 'The crew is on it: a tower with a floor on top', fort: 'A whole fort. It takes the crew about a minute' }[k] : 'It already stands that high')])),
  block: () => toast(works.wall(me) || 'Blocks coming: a wall you can shoot through. It is weak until the snow has set'),
  clear: () => (t < sure ? (lands.clean(), works.clean(), (sure = 0), toast('Fresh snow')) : ((sure = t + 3.5), toast('Press Clear again and everything built here is gone'))),
};
$('kit').onclick = e => {
  const v = e.target.value;
  if (!v) return;
  wake();
  did(e.target.textContent);
  // what the crew builds takes two taps: the first shows where, the second says yes
  if (['wall', 'low', 'tower', 'fort', 'block'].includes(v) && !(planT > 0 && chosen === v)) {
    (chosen = v), (planT = 15);
    return toast(v === 'fort' ? 'The castle goes up at the north end. Tap Castle again to start' : `Turn until the outline is where you want it, then tap ${e.target.textContent} again`, 6);
  }
  planT = 0;
  MAKE[v]();
};
press('bDo', () => deed && DO[deed[0]](deed[2]));
press('bMap', () => setMap($('map').hidden));
press('mapX', () => setMap(false));
press('mapW', () => (setMap(false), range.open(true)));
lands.onTell(
  Object.assign(s => toast(s), {
    tale: s => (s ? toast(s, 99) : toast('')),
    pluck: (f, v) => snd.pluck(f, v),
    hey: (w, x, y, z) => say(w, x, y, z, '#ffffff'),
  }),
);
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
  fresh: () => on('newarms'),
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
    if (g === 'ballista') return void loose1(from, V(x, 0.85 + hAt(x, z), z), { v: 24, r: 20, dmg: 60, push: 2.2 }, b);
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
  if (arms.stops(o, d, far)) return 0; // the ball you are pushing took it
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
  if (park) return;
  if (there || hypot(me.x, me.z) > 9) go(false);
  setMap(false);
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
  if (park) return;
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
    if (!park && 'wasd'.includes(k) && k.length === 1 && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') walk.keys[k] = n === 'keydown';
  });
addEventListener('blur', () => ((walk.keys = {}), thumb === null || letGo()));
addEventListener('resize', size);
// An iPhone answers a second touch that stays down with its magnifying glass, over whatever is there: a bubble on the pad, in the middle of
// a race. Turning off the choosing of text does not stop that, refusing the touch itself does. Buttons that wait for a click keep theirs
document.addEventListener(
  'touchstart',
  e => {
    if (!e.cancelable || !e.target.closest?.('#view,#stick,#bThrow,#bFast,#bSlide,#dJump,#dItem')) return;
    e.preventDefault();
    if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) document.activeElement.blur(); // and the keyboard goes, as it would have
  },
  { passive: false },
);
// ---- what the other files need from this one ----------------------------------------------------------------------------------
wireProps({ on, say, me, boom, clock: () => t, birds, push: () => (me.load?.push || W[gun]?.push || 3) * (me.load?.best ? 1.3 : 1), relight: () => skySet(skyT) });
wireSpeed({
  app: {
    get pr() { return pr; }, set pr(v) { pr = v; },
    get PR() { return PR; },
    get after() { return after; }, set after(v) { after = v; },
    get testing() { return testing; }, set testing(v) { testing = v; },
    get gun() { return gun; },
    get hour() { return hour; },
    get mode() { return mode; },
    set aim(v) { aim = v; },
    set queue(v) { queue = v; },
  },
  R, F, W, pace, size, apply, reset, report, pane, arm, toss, setHour, setView, weather,
});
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
  works.rehearse(me);
  birds[0].k.dizzy = 1; // the stars round a dizzy head
  // everything a penguin can be made of, drawn many at a time: otherwise it is luck what comes by in here
  const many = [KM.steel, ...warmMats()].map(m => {
    const o = new T.InstancedMesh(paint(new T.SphereGeometry(0.1, 8, 6), '#ffffff'), m, 1);
    o.setMatrixAt(0, new T.Matrix4());
    o.position.set(0, 1, 0);
    o.castShadow = true;
    o.frustumCulled = false;
    scene.add(o);
    return o;
  });
  // and every kind of shadow. three.js only makes a new one when it goes from a heap to a loose thing or back, so they take turns
  for (const [heap, thin] of [[1, 0], [0, 1], [1, 1], [0, 0]]) {
    const g1 = new T.SphereGeometry(0.1, 8, 6).translate(0, 1, 0),
      m = new T.MeshBasicMaterial({ side: thin ? T.DoubleSide : T.FrontSide }),
      o = heap ? new T.InstancedMesh(g1, m, 1) : new T.Mesh(g1, m);
    if (heap) o.setMatrixAt(0, new T.Matrix4());
    o.castShadow = true;
    o.frustumCulled = false;
    o.once = m;
    scene.add(o);
    many.push(o);
  }
  // an icicle, a fish and a ball of snow, loose as they fly
  const fly = arms.samples();
  fly.forEach((o, i) => (o.position.set(i - 1, 1, 0), (o.castShadow = true), (o.frustumCulled = false), scene.add(o)));
  // the outfits with paint of their own
  [{ h: 'lights', e: 'laser', p: 'shame' }, { h: 'space', p: 'dots' }, { h: 'none', p: 'none' }].forEach((o, i) => dress(birds[i + 1], o));
  birds[2].k.effect('coal'); // and soot, on a scarf that sways as well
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
  [1, 2, 3].forEach(i => dress(birds[i], CREW[i][1]));
  scene.remove(...fly);
  for (const o of many) scene.remove(o), o.geometry.dispose(), o.dispose?.(), o.once?.dispose();
  reset();
  works.rehearse.end();
  arm(g);
  rehearsal = false;
}
// the inside of the card house is drawn once behind the loading screen, so that the first time you open the door nothing has to be made
async function warmIn() {
  if (!HOUSE) return;
  const [x, z] = [me.x, me.z];
  Object.assign(me, { x: INN.x + 2, z: INN.z });
  roomLight(hour);
  draw(0.016);
  draw(0.016);
  Object.assign(me, { x, z, x0: x, z0: z, px: undefined, y: undefined });
  draw(0.016);
}
async function warmDeep() {
  const [x, z] = [me.x, me.z];
  deep.rehearse(() => draw(0.016), (x, z) => Object.assign(me, { x, z, y: undefined, px: undefined }));
  Object.assign(me, { x, z, x0: x, z0: z, px: undefined, y: undefined });
  draw(0.016);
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
  scene.traverse(o => o.isMesh && (o.castShadow || o.solid) && !o.isInk && !o.isInstancedMesh && o.geometry.attributes.position.count > 8 && o !== flag.m && !cloths.some(c => c.m === o) && !birds.some(b => b.rod === o.parent) && solidsM.push(o));
  // whatever belongs to the place may thin out when it is in the way
  for (const o of [...solidsM, ...wash1.map(c => c.m), flag.m, oldFlag, ...scene.children.filter(o => o.isInstancedMesh && o.material.defines?.GRAIN)]) o.traverse(q => q.material && !q.isInk && [q.material].flat().forEach(m => m.isMeshStandardMaterial && !('SCENERY' in m.defines) && scenery(m, !o.isInstancedMesh && !o.prop)));
  solidsM.forEach(o => o.roof || quicken(o)); // all but the snow on the roof, which changes shape
  walls = solidsM.filter(o => {
    o.geometry.computeBoundingSphere();
    return !o.prop && !trees.includes(o) && o.parent === scene && !shots.length && o.geometry.boundingSphere.radius * o.scale.x > 0.9 && !wash1.some(c => c.m === o);
  });
  // the cabin as one plain block, so the camera cannot slip in through a window
  const block = new T.Mesh(new T.BoxGeometry(5, 3.4, 3.8), new T.MeshBasicMaterial());
  block.position.set(-3.1, 1.6, -4.7);
  block.updateMatrixWorld();
  walls.push(block, brk.proxy);
  for (const m of brk.skins()) scenery(m, true);
  works.start({ snd, jolt, near, say, toast, bonk: () => me.k.bonk(4) });
  deep.build();
  lands.list(o => trees.includes(o) || props.some(p => p.m === o) || cloths.some(c => c.m === o) || o === flag.m || o === oldFlag);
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
      $('cross').classList.toggle('off', v);
      // the camera here stands on the hill with the snowmen, and one of them was right in front of it
      for (const p of props) if (p.man) p.m.visible = !v && !p.dead && (!p.man.lane || on('lane'));
      lane.posts.visible = !v;
      if (v) (came = mode), toast('');
      else if (came === 'shoulder' && document.body.classList.contains('play')) go(there); // back to where you were playing
      else setView('town');
    },
    // the experimental ones go out the way a player has them: in your own flippers, with the cross and the button
    fight(k) {
      if (!on('newarms') || !arms.NEW.includes(k)) return false;
      go(false);
      [...$('guns').children].find(q => q.value === k).click();
      toast(HOW[k], 6);
      return true;
    },
  });
  arms.wire({
    cast, blow, damage, heavy, lands, say, jolt, snd, birds, me, palm, crumbs, roofed,
    caught(s) {
      me.shotAt = t - 0.5;
      me.k.sv -= 1;
      snd.slap();
      if (s) say(s, me.x, hAt(me.x, me.z) + 2, me.z, arms.S.hot > 1 ? '#ffd83d' : '#9fe8ff');
    },
  });
  for (const o of [sun, sun.target, dome, me.k.p.g]) o.traverse(q => q.layers.enable(card.IN));
  ray.layers.enable(card.IN);
  deal.wire({ say, up: rise, flick: () => snd.pop(0.35), no: () => snd.thud(0.2), win: v => (v ? snd.pop(1) : snd.thud(0.4), toast(v ? 'You win the hand!' : '')) });
  document.head.appendChild(document.createElement('style')).textContent = '.inside #yard{display:none!important}.inside :is(#bThrow,#bFast,#bSlide,#bAim,#bSide,#guns,#cross,#bFight,#hint){display:none!important}.dealt :is(#bot,#bDo){display:none!important}';
  await warm();
  await warmIn();
  await warmDeep();
  // old trails, so the snow has been walked on
  for (let i = 0; i < 46; i++) trails.add(-4 + i * 0.19, 3 + 0.5 * sin((-4 + i * 0.19) * 0.7), 0.27, 0, [1, 1, 1], 0.5);
  draw(0.016);
  // what a visitor gets is the game: over the shoulder, no tools. The checks ask for the test bench
  tools(!!window.testbench || !!keep1.tools);
  if (!window.testbench && on('shoulder') && on('walk')) go(!keep1.town), (cut.k = 1), draw(0.016);
  draw(0.016); // in the clothes they really wear
  loading = false;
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
// what the checks measure with. Not the whole of three.js: handed out like that, all of it would have to be in the page
const PIECES = { Vector2: T.Vector2, Vector3: T.Vector3, Quaternion: T.Quaternion, Matrix4: T.Matrix4, Box3: T.Box3, Color: T.Color, Object3D: T.Object3D, Raycaster: T.Raycaster, Frustum: T.Frustum, Sphere: T.Sphere, Mesh: T.Mesh };
window.testburg = { brk, works, chip, sharper: v => ((pr = v), size()), cull, deep, card, deal, within, HOUSE, doing: () => deed, DO, HOMES, slap, baked, bake, lands, plot, travel, setMap, PLACES, hAt, riding, sunBox: () => sun.target.position, roof, fight, glide, startFight, endFight, ouch, quietBoom: (x, y, z) => boom(x, y, z), mark: p => (p.m.updateMatrixWorld(), hole(p.m.position.clone().setY(p.m.position.y + 0.8), V(0, 1, 0), 0.1, '#000', 0, p)), marks: marksOf, heavy, lane, damage, go, tools, grips, fireAt, snow, throwAt, wind, unwind, throws, meet, arms, blow, fishing, fire: (x, y) => fire1(x, y, false), lens, aiming, setAim, mode: () => mode, cast, pick: target, ground: hAt, speed, verdict, restore, setting, pack, problem, faults, said, boom, smog, clearAir, scene, quick, Pace, pace: () => pace, walk, MOVES, hunt, costs, sharp: () => ({ pr, PR, F: { ...F }, after }), time: () => t, halos, smash, cabin: (x, y, z) => abs(x + 3.1) < 2.4 && abs(z + 4.7) < 1.8 && y < 2.9, range, birds, props, me, F, U, tick, girth, front, cloths, wash1, cam, T: PIECES, shoot: (w, x, y, z) => ([...$('guns').children].find(b => b.value === w).click(), w === 'snowball' ? throwAt(V(x, y, z), 0) : ((me.load = null), (aim = V(x, y, z)), (queue = { n: W[w].n, t: 0 }))), set: (k, v) => ((F[k] = v), apply()), hour: id => setHour(id, true), fade: setHour, weather: setWeather, sky, view: setView, who: i => (who = i), solids, blocked, events, onIce, perf, R, walls: () => walls, dress, restyle, plain: () => birds.forEach(b => dress(b, CREW[b.i][1])), takeHit, tier, WARDROBE, EMOTES, W, showOff, next, showEnd, emote: (i, m) => (birds[i].plan = { k: 'dance', path: [], x: birds[i].x, z: birds[i].z, secs: 9, mood: m }), shots: () => shots, toss: b => limp(b, V(1, 0, 0), 5, 1.5, 0.2, 0), first: v => setView(v ? 'first' : 'town'), after: v => ((after = v), apply()), step: (s, n = 1, blind = false) => { if (blind) n++; /* everything but the picture */ while (--n > 0) { tick(s); look(s); me.fl -= s; if (n % 8 === 0) trails.draw(R), blood.draw(R); } if (blind) return; draw(s); return view.toDataURL('image/jpeg', 0.9); }, orbit, eye, reset, slow: v => (slowmo = v), info: () => ({ ...R.info.render, pr, fps }), brass };
