// Snowbrawl on screen: penguins, effects, controls and menus. The rules are in brawl-sim.js; this only shows them.
import * as Comic from './comic.js';
import { taste, setTaste, keepClean } from './taste.js';
import { grown, askAge } from './age.js';
import { lineFor, SAYS, HIGH, BRAIN } from './chat.js';
import * as Shelf from './shelf.js';
import * as First from './first.js';
import * as Count from './count.js';
import * as Clip from './clip.js';
import { onBack } from './back.js';
import * as X2 from './brawl-extra.js';
import * as Prize from './brawl-prize.js';
import { chute as chute3 } from './brawl-camp.js';
import { eye, paint as paintView, speed, SPEEDS, VIEWS } from './eye.js';
import * as T from 'three';
import {
  renderer,
  scene,
  deck,
  cam,
  view,
  frame,
  buildFloe,
  setGraphics,
  skyReady,
  blob,
  puff,
  splash,
  spray,
  boom,
  setSky,
  setTile,
  setItems,
  takeItem,
  showWarn,
  confetti,
  sunReach,
  burst,
  phone,
  stats,
} from './world.js';
import { MAPS, COLORS, HUES, HATS, FACES, SCARVES, GEAR as PACKS, SHOES, BRAWLS, EMOTES, newLook } from './config.js';
import { real, role } from './access.js';
import * as F from './brawl-valley.js';
import { about, Penguin, wrapAng, asSeen, lively } from './penguin.js';
import { breeze } from './sway.js';
import { U, real as REAL } from './look.js';
import { box, drum } from './solids.js';
import * as Heavy from './heavy.js';
import { shed, planks, looseTick, clearLoose } from './loose.js';
import * as Grip from './grips.js';
import { bigHit } from './big.js';
import * as Speed from './speedtest.js';
import { EGG } from './acts2.js';
import { HOT, COLD } from './hotbox.js';
import { gore, bones, feathers, beastTick, clearBeasts, readyBeasts } from './beasts.js';
import { FATES, fateTick, canSnap, gib, ripHalf, tearOff, cutUp, loose } from './deaths.js';
import { stand, track3, drop3 } from './batch.js';
import { jobs, PICS } from './assets.js';
import * as S from './brawl-sim.js';
import * as Q from './brawl-kit.js';
import * as P2 from './brawl-pack.js';
import { wolfTick, clearWolves, sample as wolfSample } from './brawl-wolf.js';
import * as Den from './brawl-den.js';
import * as Show from './brawl-show.js';
import { SPOTS } from './brawl-lands.js';
import { LAND, floorAt, together, TRIALS } from './brawl-maps.js';
import { RAR, GAD, full } from './brawl-gear.js';
import { RIDES, nearby, ways, cat } from './brawl-ride.js';
import { counting, hiders, peek, COUNT } from './brawl-seek.js';
import { canHowl, howl } from './brawl-yeti.js';
import { showdown, elapsed } from './brawl-games.js';
import { onLine } from './brawl-town.js';
import { snd, music, wake, hush, audio, speaker, hear, duck, earAt } from './brawl-sound.js';
import { net } from './link.js';
import { makeSync, assign } from './brawl-net.js';
const $ = id => document.getElementById(id),
  { hypot, sin, cos, atan2, min, max, abs, PI } = Math,
  rnd = Math.random,
  r2 = () => rnd() - 0.5,
  clamp = (x, a = 0, b = 1) => min(b, max(a, x)),
  pick = a => a[(rnd() * a.length) | 0],
  ease = u => u * u * (3 - 2 * u);
const save = (k, v) => {
    try {
      return v === undefined ? localStorage.getItem('pi-brawl-' + k) : localStorage.setItem('pi-brawl-' + k, v);
    } catch {
      return null;
    }
  },
  calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const MAP0 = MAPS.length;
for (const shape of ['waist', 'rink', 'claw', 'bay2', 'rink2', 'ship2']) MAPS.push({ id: 'brawl', name: 'Snowbrawl', shape, hole: 0, rocks: [], sky: 'day' });
const floeOf = () => MAP0 + max(0, ['bay', 'rink', 'ship', 'bay2', 'rink2', 'ship2'].indexOf(s.map)),
  SKIES = ['day', 'dusk', 'night'];
// Everybody there is: name, where they are from, and what they wear.
const CREW = [
  ['Captain Cod', 'the Fishing Docks', { h: 'beanie', p: 'stripe' }],
  // the five who sit in every other game too (robot() in main.js), in the same outfits
  ['Pebble', 'Snowcone Quarter', { h: 'santa', p: 'stripe' }],
  ['Biscuit', 'Biscuit Bay', { h: 'prop', p: 'dots', e: 'shades' }],
  ['Admiral', 'the Post Office', { h: 'top', p: 'solid' }],
  ['Squid', 'the Glacier Mines', { h: 'wizard', p: 'check' }],
  ['Waffles', 'the Buffet Car', { h: 'viking', p: 'stripe', x: 'cape' }],
  // six of these nine turn up for each match with twelve
  ['Waddles', 'the Lighthouse', { h: 'cowboy' }],
  ['Big Tuna', 'the Tuna Cannery', { h: 'pirate' }],
  ['Flipper', 'Hot Tub Springs', { h: 'phones', p: 'dots' }],
  ['Sir Slips', 'the Opera House', { h: 'chef', p: 'check' }],
  ['Mabel', 'the Bingo Hall', { h: 'bow', p: 'dots' }],
  ['Nana Frost', 'the Knitting Circle', { h: 'party', p: 'zig' }],
  ['Tuxedo Ted', 'the Grand Hotel', { h: 'top', p: 'candy' }],
  ['Gravy', 'the Bottom of the Hill', { h: 'none', p: 'solid' }],
  ['Doug', 'Accounting', { h: 'none', p: 'stripe', e: 'dork' }],
];
let BOTS = [],
  HOMES = [],
  LOOKS = [];
// Who turns up this time. The same word gives the same twelve on every phone.
function deal(word) {
  let h = 7;
  for (const c of String(word)) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0;
  const rest = CREW.slice(6),
    L = CREW.slice(0, 6);
  while (L.length < 12) {
    h = (Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) + 0x9e3779b9) >>> 0;
    L.push(rest.splice(h % rest.length, 1)[0]);
  }
  [BOTS, HOMES, LOOKS] = [0, 1, 2].map(n => L.map(q => q[n]));
}
deal('');
const TEAM = ['Frost', 'Ember'],
  TC = ['#4fc3ff', '#ff8a4c'];
let NAMES = ['You', ...BOTS.slice(1)];
// In the Flipper Games everyone is on their own: twelve teams of one, and six colours to go round.
let dyes = [];
const colorOf = i => dyes[i] ?? i % 6,
  solo = () => s.mode === 'games',
  tint = i => (solo() ? COLORS[colorOf(i)] : TC[i % 2]),
  onIce = (x, z) => S.onIce(s, x, z),
  mateOf = i => (s.pairs ? i ^ 1 : -1),
  wonBy = i => s.winner >= 0 && (s.seek ? s.P[i].place === 1 : s.won === s.P[i].team),
  big = m => m === 'games' || m === 'seek'; // played by twelve, on the big maps
const FIRE = ['#fff3b0', '#ffc53a', '#ff8a1f', '#f2541b', '#5a4a44'].map(c => new T.Color(c)),
  SMOKE = ['#3a3a40', '#6b6b72', '#8d8f96'].map(c => new T.Color(c)),
  ICY = new T.Color('#a5ecff'),
  RED = new T.Color('#d0121b'),
  GOLD = new T.Color('#ffd83d'),
  FUR = new T.Color('#20242c');
let s = null,
  V = [],
  me = 0,
  opt = {
    mode: save('mode') || 'freeze',
    uv: save('uv') === '1',
    skill: +(save('skill') ?? 1),
    map: save('map') || 'bay',
    land: save('land') || 'vote',
    pairs: save('pairs') === '1',
    help: save('help') !== '0', // a small hand for whoever had a rough match
    view: +(save('view') ?? -1), // -1: everybody chooses for themselves
  },
  demo = true,
  paused = false,
  T0 = 0,
  acc = 0,
  slow = 0,
  shake = 0,
  zoom = 0,
  sky = 0,
  heat = 0,
  focus = null;
const flip = () => (!demo && !solo() && s.P[me] ? S.homeOf(s, s.P[me].team) : 1),
  has = S.has; // Ember players see the rink from their own end
// The three views. Far is from above; Close and Eyes are down on the ice, turned with the right thumb.
const look = eye('brawl', REAL ? 1 : 0),
  downAt = () => (demo || !s ? 0 : look.n);
const I = { mx: 0, mz: 0, dash: false, hide: false, hold: false, aim: null, tap: 0 };

// ---- one penguin on screen ---------------------------------------------------------
const ringG = new T.RingGeometry(0.5, 0.6, 40).rotateX(-PI / 2),
  ringMe = new T.RingGeometry(0.52, 0.7, 40).rotateX(-PI / 2),
  barG = new T.PlaneGeometry(0.96, 0.13),
  fillG = new T.PlaneGeometry(0.9, 0.075).translate(0.45, 0, 0),
  teamM = TC.map(c => Q.M.basic(c)),
  meM = Q.M.basic('#ffffff'),
  mateM = Q.M.basic('#5df08a'),
  barM = Q.M.basic('#0b2b3c'),
  hpM = ['#4fdc6a', '#ffc53a', '#f0382c'].map(c => Q.M.basic(c)),
  flashM = Q.M.basic('#ffe27a'),
  swishM = Q.M.basic('#ffffff'),
  bubbleG = new T.SphereGeometry(0.95, 22, 16),
  swishG = new T.RingGeometry(1.0, 1.85, 26, 1, PI / 2 - 1.25, 2.5).rotateX(-PI / 2).scale(1, 1, -1);
swishM.opacity = 0.75;
const chgM = Q.M.basic('#ffffff'),
  hotM = Q.M.basic('#ffc51f'),
  lateM = Q.M.basic('#9db4bf'),
  thawM = Q.M.basic('#7be8ff'),
  arcCG = () => new T.RingGeometry(0.84, 1, 48, 1, PI / 2, -PI * 2).rotateX(-PI / 2),
  coldM = Q.M.basic('#7be8ff');
function penguin(i, look) {
  const team = solo() ? 1 : i % 2,
    k = new Penguin(solo() ? colorOf(i) : team ? 5 : 1, { h: look.h, p: look.p, x: look.x, e: look.e, sh: look.sh, f: solo() && !look.f ? 0 : 1 }),
    v = { i, team, k, blob: blob(), ph: rnd() * 6, th: 9, rec: 0, x: 0, z: 0, px: 0, pz: 0, tum: 0, die: null, ice: 0, sw: 9, hop: 0 };
  k.fx = '';
  {
    const F = k.p.all[1];
    F.visible = false;
    v.feet = new T.Group();
    v.feet.feet = true;
    v.feet.scale.copy(F.scale);
    k.p.steps = v.feet;
    F.parent.add(v.feet);
    v.foot = Q.feetOf(F.geo).map(g => {
      const o = stand(g, F.mat, { receive: true });
      o.base = F.mat;
      v.feet.add(o);
      k.p.all.push(o);
      return o;
    });
    v.hat = look.h && look.h !== 'none' ? k.p.all[9] : null;
    Object.assign(v, { fx: 0, fz: 0, fvx: 0, fvz: 0, lx: 0, lz: 0, ax: 0, az: 0, shk: 0, fk: 0, hatT: 0, sqz: 0 });
  }
  const add = (o, to = k.p.g) => {
    to.add(o);
    return o;
  };
  v.block = add(Q.iceBlock());
  v.block.position.y = Q.ICE.H / 2 - 0.03;
  v.waist = add(Q.iceWaist());
  v.waist.position.y = 0.33;
  v.lumps = add(Q.lumps(), k.p.tilt);
  v.sled = add(stand(Den.KIT.sled, Q.M.prop, { cast: true }));
  v.sled.scale.setScalar(1.35);
  v.sled.visible = false;
  v.guns = {};
  v.hand = add(new T.Group());
  v.kick = add(new T.Group(), v.hand);
  for (const w in Q.HOLD) {
    const o = (v.guns[w] = add(stand(Q.GUNS[w], Q.M.steel, { cast: true }), v.kick));
    o.scale.setScalar(w === 'bazooka' || w === 'flame' ? 1.1 : 1.22);
    if (w === 'minigun') v.barrels = add(stand(Q.GUNS.barrels, Q.M.steel, { cast: true }), o);
    o.visible = false;
  }
  v.ball = add(stand(Q.ballG, Q.M.snow, { cast: true }));
  v.flash = add(stand(Q.flashG, flashM, { order: 6 }), v.kick);
  v.flash.visible = false;
  v.bubble = add(stand(bubbleG, Q.M.shell, { order: 5 }));
  v.bubble.position.y = 0.75;
  v.swish = add(stand(swishG, swishM, { order: 5 }));
  v.swish.position.y = 0.75;
  v.tag = track3(new T.Group());
  v.ring = stand(i === me ? ringMe : ringG, teamM[team], { order: 2 });
  v.ring.position.y = 0.02;
  v.bar = new T.Group();
  v.bar.add(stand(barG, barM, { order: 7 }));
  v.fill = stand(fillG, hpM[0], { order: 8 });
  v.fill.position.set(-0.45, 0, 0.01);
  v.bar.add(v.fill);
  v.am = new T.Group();
  for (let n = 0; n < 3; n++) {
    const o = stand(Q.ballG, Q.M.snow);
    o.scale.setScalar(0.085);
    o.position.x = (n - 1) * 0.22;
    v.am.add(o);
  }
  v.fish = new T.Group();
  for (let n = 0; n < 6; n++) {
    const o = stand(Q.fishG, Q.M.prop, { cast: true });
    o.position.y = n * 0.2;
    o.rotation.set(0, n * 2.1, (PI / 2) * 0);
    v.fish.add(o);
  }
  v.tag.add(v.ring, v.bar, v.am, v.fish);
  deck.add(v.blob);
  v.arcT = new T.Mesh(new T.RingGeometry(1.62, 1.78, 72, 1, PI / 2, -PI * 2).rotateX(-PI / 2), thawM);
  v.arcT.position.y = 0.03;
  v.arcT.renderOrder = 3;
  v.arcT.visible = false;
  deck.add(v.arcT);
  v.arcC = new T.Mesh(arcCG(), chgM);
  v.arcC.renderOrder = 3;
  v.arcC.visible = false;
  deck.add(v.arcC);
  return v;
}
// What hangs over a penguin on its own: a parachute and the bounty's crown.
const bareTop = v => {
  if (v.brolly) v.brolly.visible = false;
  if (v.crown) v.crown.visible = false;
};
function scrap(v) {
  if (v.brolly) drop3(v.brolly);
  if (v.crown) drop3(v.crown);
  v.k.dispose();
  drop3(v.tag);
  drop3(v.blob);
  deck.remove(v.blob, v.arcT, v.arcC);
  v.arcC.geometry.dispose();
  v.arcT.geometry.dispose();
}
function fresh(v) {
  const k = v.k;
  hushAct(v.i);
  v.gone = false;
  v.die = v.k.doll = v.k.up = null;
  v.tum = 0;
  k.scared = 0;
  k.big = k.bigTo = 1;
  k.spin = 0;
  k.lie = 0;
  k.sq = 0.3;
  k.dizzy = 0;
  k.cheer = 0;
  k.calm();
  k.dk = 0;
  k.fx = 'x';
  k.effect('');
  k.p.head.position.set(0, 0.925, 0);
  k.whole();
  k.show(true);
  k.p.g.rotation.x = 0;
  v.ex = v.vic = null;
  v.blob.visible = true;
  hatOn(v, true);
  v.hatT = 0;
  k.floating = false;
  k.y = 0;
  v.sqz = 0;
}
// a space helmet's glass comes and goes with it
function hatOn(v, on) {
  v.k.hatless = !on;
  if (v.hat) v.hat.visible = on;
  if (v.k.p.bowl) v.k.p.bowl.visible = on;
}
function flyHat(v, ux = 0, uz = 0) {
  if (!v.hat || !v.hat.visible) return;
  if (REAL && Heavy.running()) shed(v.k, ux * 4, 5 + rnd() * 2, uz * 4);
  if (!v.hat.visible) {
    hatOn(v, false);
    v.hatT = 5;
    return;
  }
  hatOn(v, false);
  v.hatT = 5;
  const o = track3(stand(v.hat.geo, v.hat.mat, { cast: true, mirror: true }));
  o.position.set(v.k.x, v.k.y + 1, v.k.z);
  bits.push({
    o,
    kind: 'hat',
    vx: ux * 4 + r2() * 2,
    vy: 5 + rnd() * 2,
    vz: uz * 4 + r2() * 2,
    rx: 4 + rnd() * 5,
    rz: r2() * 8,
    t: 0,
    life: 4.6,
    sc: 1.2,
    low: -0.32,
  });
}
const charred = v =>
  v.k.p.all.forEach(m => {
    if (m !== v.k.p.bowl) m.mat = Q.M.char;
  });

// ---- loose bits: bricks, ice, bones, brass, hats --------------------------------------
let bits = [],
  marks = [],
  tracers = [],
  pops = [],
  shots = new Map();
function bit(kind, x, y, z, vx, vy, vz, life = 2.2, sc = 1) {
  const [g, m] = Q.DEBRIS[kind],
    same = bits.filter(b => b.kind === kind);
  if (same.length > 28) {
    Heavy.drop(same[0].body);
    drop3(same[0].o);
    bits.splice(bits.indexOf(same[0]), 1);
  }
  const o = track3(stand(g, m, { cast: kind !== 'shard' && kind !== 'casing', order: kind === 'shard' ? 3 : 0 }));
  o.position.set(x, y, z);
  o.scale.setScalar(sc);
  o.rotation.set(rnd() * 6, rnd() * 6, 0);
  const b = { o, kind, vx, vy, vz, rx: r2() * 16, rz: r2() * 16, t: 0, life, sc, low: kind === 'brick' ? 0.13 : kind === 'shard' ? 0.1 : 0.05 };
  bits.push(b);
  const half = HARD[kind];
  if (half && Heavy.running()) {
    b.body = Heavy.add({ x, y: max(0.15, y), z, q: o.quaternion, half: half.map(q => q * sc), kg: kind === 'brick' ? 5 : 0.3, grip: 0.35, bounce: kind === 'brick' ? 0.05 : 0.35, float: 2, v: [vx, vy, vz], w: [r2() * 12, r2() * 12, r2() * 12] });
    b.life = life * 1.6 + 2;
  }
  return b;
}
const HARD = { brick: [0.17, 0.13, 0.16], casing: [0.03, 0.05, 0.03], shellr: [0.045, 0.045, 0.06], drum: [0.11, 0.13, 0.11] };
let floorWas = '',
  wallsWas = '',
  heavyT = 0;
function heavyTick(dt) {
  if (!REAL) return;
  if (Heavy.state === 'not yet' && !demo && stats.level < 3 && (heavyT += dt) > 4) Heavy.load();
  if (!s || (!Heavy.running() && Heavy.state !== 'ready')) return;
  const big = solo(),
    id = [s.map, big, big ? 0 : S.rim(s, 1, 0).toFixed(1)].join(),
    walls = id + s.C.reduce((n, c) => n + c.h, 0);
  if (id !== floorWas) Heavy.ground(id, { ...(big ? { flat: true } : { h: (x, z) => (S.onIce(s, x, z) ? 0 : -9), size: S.TUNE.R * 1.35 }), sea: -0.42, wet: (x, z) => !big && !S.onIce(s, x, z) });
  if (walls !== wallsWas || id !== floorWas) {
    floorWas = id;
    wallsWas = walls;
    const boxes = s.C.filter(c => c.h > 0).map(c => [c.x, c.h * 0.2, c.z, [0.4, c.h * 0.21, 0.42], c.a]);
    for (const w of s.wall) if (w.hu) boxes.push([w.x, 1.5, w.z, [w.hu, 1.6, w.hw], w.a || 0]);
    Heavy.stand(walls, boxes);
  }
  Heavy.step(min(dt, 0.05), about());
  looseTick(dt);
}
function mark(x, z, size, m = Q.splatM, life = 14) {
  if (!onIce(x * (1 + (size * 0.4) / (hypot(x, z) || 1)), z * (1 + (size * 0.4) / (hypot(x, z) || 1)))) return;
  const o = track3(stand(m === Q.splatM ? Q.flatG : Q.discG, m, { order: 1 }));
  o.position.set(x, 0.006 + (marks.length % 9) * 0.0007, z);
  o.rotation.y = rnd() * 6;
  marks.push({ o, size, t: 0, life });
  if (marks.length > 26) drop3(marks.shift().o);
}
const tracerG = new T.BoxGeometry(0.035, 0.035, 1),
  tracerM = new T.MeshBasicMaterial({ color: '#fff0a8', toneMapped: false });
function tracer(e) {
  const d = hypot(e.X - e.x, e.Z - e.z);
  if (d < 0.4) return;
  const o = track3(stand(tracerG, tracerM));
  const y0 = (e.Y === undefined ? 0 : max(0, s.P[e.i]?.y || 0)) + 0.78,
    y1 = e.Y === undefined ? 0.78 : e.i === me ? e.Y : e.Y - 0.3;
  o.position.set((e.x + e.X) / 2, (y0 + y1) / 2, (e.z + e.Z) / 2);
  o.rotation.order = 'YXZ';
  o.rotation.y = atan2(e.X - e.x, e.Z - e.z);
  o.rotation.x = -atan2(y1 - y0, d);
  o.scale.z = d;
  tracers.push({ o, t: 0.05 });
  if (tracers.length > 26) drop3(tracers.shift().o);
}
function litter(dt) {
  heavyTick(dt);
  impactTick(dt);
  bits = bits.filter(b => {
    b.t += dt;
    const p = b.o.position;
    if (b.body) {
      const B = b.body;
      p.set(B.x, B.y, B.z);
      b.o.quaternion.copy(B.q);
      if (B.wet > 0 && !b.wet) (b.wet = 1), splash(p.x, p.z);
      b.o.scale.setScalar(max(0.01, min(1, (b.life - b.t) * 3)) * b.sc);
      if (b.t < b.life && p.y > -20) return true;
      Heavy.drop(B);
      drop3(b.o);
      return false;
    }
    if (b.t > b.life) {
      drop3(b.o);
      return false;
    }
    b.vy -= 15 * dt;
    p.x += b.vx * dt;
    p.y += b.vy * dt;
    p.z += b.vz * dt;
    b.o.rotation.x += b.rx * dt;
    b.o.rotation.z += b.rz * dt;
    const on = onIce(p.x, p.z) || solo();
    if (p.y < b.low && on && b.vy < 0) {
      p.y = b.low;
      b.vy = b.vy < -2 ? -b.vy * 0.36 : 0;
      b.vx *= 0.7;
      b.vz *= 0.7;
      b.rx *= 0.5;
      b.rz *= 0.5;
      if (b.flat) {
        b.rx = b.rz = 0;
        b.o.rotation.set(0, b.o.rotation.y, 0);
      }
    }
    if (p.y < -0.5 && !on) {
      splash(p.x, p.z);
      drop3(b.o);
      return false;
    }
    const q = min(1, (b.life - b.t) * 3);
    b.o.scale.setScalar(max(0.01, q * b.sc));
    return true;
  });
  marks = marks.filter(m => {
    m.t += dt;
    if (m.t > m.life || !onIce(m.o.position.x, m.o.position.z)) {
      drop3(m.o);
      return false;
    }
    m.o.scale.setScalar(m.size * min(1, 0.3 + m.t * 7) * min(1, (m.life - m.t) * 1.5));
    return true;
  });
  tracers = tracers.filter(t => (t.t -= dt) > 0 || (drop3(t.o), false));
}
const chunk = (x, z, n = 14, y = 0.9, f = 1) => {
  while (n--) bit('shard', x + r2() * 0.8, y + r2(), z + r2() * 0.8, r2() * 9 * f, 2 + rnd() * 5.5 * f, r2() * 9 * f, 1.6 + rnd(), 0.5 + rnd() * 0.9);
};
const snowPop = (x, y, z, n = 16, v = 3) => {
  while (n--) puff(x, y, z, r2() * v * 1.6, rnd() * v, r2() * v * 1.6, 0.1 + rnd() * 0.17, 0.3 + rnd() * 0.35);
};
function fireball(x, z, R) {
  Heavy.blast(x, 0.2, z, R * 1.6, 9);
  for (let i = 0; i < 46; i++) {
    const a = rnd() * 6.28,
      q = rnd() ** 0.5 * R * 0.5;
    puff(
      x + cos(a) * q * 0.4,
      0.4 + rnd() * 0.5,
      z + sin(a) * q * 0.4,
      cos(a) * q * 3.4,
      1 + rnd() * 5,
      sin(a) * q * 3.4,
      0.5 + rnd() * 0.75,
      0.22 + rnd() * 0.35,
      FIRE[i % 4],
      2,
    );
  }
  for (let i = 0; i < 20; i++)
    puff(
      x + r2() * R * 0.7,
      0.6 + rnd(),
      z + r2() * R * 0.7,
      r2() * 2,
      2 + rnd() * 2.4,
      r2() * 2,
      0.6 + rnd() * 0.6,
      0.8 + rnd() * 0.7,
      SMOKE[i % 3],
      -1,
    );
}
const v3 = new T.Vector3();
const shown = (x, y, z) => {
  v3.set(x, y, z).project(cam);
  const back = v3.z > 1;
  return back ? [-9999, -9999, false] : [((v3.x + 1) / 2) * innerWidth, ((1 - v3.y) / 2) * innerHeight, true];
};
function pop(t, x, y, z, c = '#fff', size = 26) {
  if (demo || rep) return;
  if (solo()) {
    // with twelve about, only what is close to you, and never two on top of each other
    const p = s.P[focusOn()];
    if (hypot(x - p.x, z - p.z) > 11 || pops.some(q => q.t < 0.3 && hypot(q.x - x, q.z - z) < 2.2)) return;
  }
  const d = document.createElement('b');
  d.textContent = t;
  d.style.cssText = `color:${c};font-size:${size}px`;
  $('pops').append(d);
  pops.push({ d, x, y, z, t: 0, tilt: r2() * 16 });
  if (pops.length > (solo() ? 4 : 9)) pops.shift().d.remove();
}
function drawPops(dt) {
  pops = pops.filter(p => {
    p.t += dt;
    if (p.t > 0.95) {
      p.d.remove();
      return false;
    }
    const [x, y] = shown(p.x, p.y + p.t * 0.9, p.z),
      q =
        (p.t < 0.14 ? 0.3 + p.t * 7.5 : 1 + 0.35 * Math.exp(-(p.t - 0.14) * 16)) *
        (downNow ? clamp(9 / max(1, hypot(p.x - cam.position.x, p.z - cam.position.z)), 0.4, 1) : 1);
    if (x < -999 || y < 128 || (y < 190 && x > innerWidth - 130) || (!$('tip').hidden && y < $('tip').getBoundingClientRect().bottom + 22)) {
      // behind you, or under the scores, the help and the buttons
      p.d.style.opacity = 0;
      return true;
    }
    p.d.style.transform = `translate(${clamp(x, solo() && y < 250 ? 150 : 60, innerWidth - 60)}px,${clamp(y, solo() ? 170 : 130, innerHeight - 40)}px) translate(-50%,-50%) rotate(${p.tilt}deg) scale(${q})`;
    p.d.style.opacity = min(1, (0.95 - p.t) * 4);
    return true;
  });
}

// ---- what just happened ------------------------------------------------------------
const near = (x, z) => {
  const p = demo ? { x: 0, z: 3 } : s.P[focusOn()];
  return demo ? 0 : clamp(1.15 - hypot(x - p.x, z - p.z) / 17, 0.16, 1);
};
const LINES = {
    sea: ['{b} sent {a} for a swim', '{a} took the polar plunge, thanks to {b}', '{b} returned {a} to the ocean'],
    blast: ['{b} turned {a} into confetti', '{a} caught {b}’s rocket science', '{b} gave {a} flying lessons'],
    shot: ['{b} ventilated {a}', '{a} is now mostly holes. {b} did it', '{b} filled {a} with lead'],
    burn: ['{b} served {a} medium rare', '{a} was roasted by {b}', '{b} preheated {a}'],
    slice: ['{b} took a little off the top of {a}', '{a} lost their head over {b}', '{b} julienned {a}'],
    shatter: ['{b} made {a} into crushed ice', '{a} went to pieces. Blame {b}', '{b} dropped {a} on the rocks'],
    cold: ['{b} left {a} out in the storm'],
    hook: ['{b} reeled {a} in', '{a} was {b}’s catch of the day'],
    mine: ['{a} stepped on {b}’s mine', '{b} left {a} a surprise in the snow'],
    out: ['{b} knocked {a} out'],
    flat: ['{b} fed {a} to the Zamboni', '{a} got resurfaced. Nice work, {b}', '{b} left {a} in the driver’s path'],
    xkick: ['{b} kicked {a} off the map', '{a} met {b}’s left foot', '{b} finished {a} with a roundhouse'],
    xpunch: ['{b} punched {a} into next week', '{b} sent {a}’s head to space'],
    xball: ['{b} built a snowman out of {a}', '{a} is under that snowball. {b} did it'],
    xshotgun: ['{b} gave {a} both barrels', '{b} finished {a} at point blank'],
    xminigun: ['{b} turned {a} into snow cone', '{b} used every bullet on {a}'],
    xbazooka: ['{b} put {a} in orbit', '{a} left on {b}’s rocket'],
    xflame: ['{b} defrosted {a}. Thoroughly', '{b} cooked {a} from frozen'],
    xsaw: ['{b} carved an ice sculpture of {a}', '{b} sawed {a} down to size'],
    xkatana: ['{b} served {a} as sashimi', '{a} never saw {b} draw'],
    xgrenade: ['{b} left {a} a parting gift. It was ticking', '{b} never looked back at {a}'],
    xcrossbow: ['{b} pinned {a} to the scenery', '{a} got {b}’s point'],
    xharpoon: ['{b} landed {a}. No refunds', '{a} was {b}’s biggest catch'],
    xrifle: ['{b} put {a} away, by the book', '{a} was still in {b}’s sights'],
    xsmg: ['{b} perforated {a}', '{b} spent the whole magazine on {a}'],
    xsniper: ['{b} finished {a} from one step away. With a scope', '{a} saw the glint too late'],
    xmackerel: ['{b} hit {a} for a home run. With a fish', '{b} slapped {a} into the cheap seats'],
    freeze: ['{b} chilled {a}', '{b} put {a} on ice', '{a} is a popsicle now. Blame {b}'],
  },
  SELF = {
    spout: 'A whale sneezed {a} into orbit. Nobody said bless you',
    wolf: '{a} went to pet the wolves',
    yeti: '{a} asked the Yeti for a hug',
    cold: '{a} thought the storm was a suggestion',
    flat: '{a} played chicken with a Zamboni',
    freeze: '{a} is a popsicle now',
    sea: '{a} lost a fight with the floor',
    blast: '{a} held on a bit too long',
    burn: '{a} is extra crispy',
  };
const COMBO = ['', '', 'Double trouble!', 'Triple chill!', 'Absolute zero!', 'Penguin apocalypse!'],
  COMBOU = ['', '', 'Double kill!', 'Triple kill!', 'Fowl play!', 'Birdemic!'];
// One line at a time. What matters more stays: 1 somebody else's knockout, 2 Gary and Linda, 3 anything about you.
// Help (#tip) shares the same spot and beats all of them.
let line = null;
const talking = () => !!line || !$('tip').hidden;
function post(d, rank, ms) {
  if (!$('tip').hidden || (line && line.rank > rank)) return;
  clearTimeout(line?.t);
  $('feed').replaceChildren(d);
  line = { rank, t: setTimeout(wipeLine, ms) };
}
function wipeLine() {
  clearTimeout(line?.t);
  line = null;
  $('feed').replaceChildren();
}
function feed(kind, a, b) {
  if (demo) return;
  const mine = [a, b].some(i => i === me || (i >= 0 && solo() && i === mateOf(me)));
  if (solo() && !mine) return; // twelve penguins: the number at the top says enough
  const n = i => (i === me ? 'you' : NAMES[i]),
    up = t => t[0].toUpperCase() + t.slice(1),
    d = document.createElement('div');
  d.textContent = up(
    (b < 0 ? SELF[kind] || '{a} is out' : pick(LINES[kind] || LINES.out))
      .replace('{a}’s', a === me ? 'your' : n(a) + '’s')
      .replace('{a}', n(a))
      .replace('{b}’s', b === me ? 'your' : n(b) + '’s')
      .replace('{b}', n(b)),
  )
    .replace('you is', 'you are')
    .replace('You is', 'You are')
    .replace('Zamboni', solo() ? 'snowcat' : 'Zamboni')
    .replace('You was', 'You were');
  d.style.borderColor = solo() ? tint(b < 0 ? a : b) : TC[b < 0 ? 1 - (a % 2) : b % 2];
  post(d, mine ? 3 : 1, 2600);
}
// Gary and Linda do this one too. big: it was about you, so it is worth cutting in for.
const booth = {
  show: x => {
    const d = document.createElement('div');
    d.className = x.who;
    d.append(Object.assign(document.createElement('b'), { textContent: x.who }), x.t);
    post(d, 2, 2600 + x.t.length * 22);
  },
  get voice() {
    return !audio.mute && Shelf.get('lf-voice') !== '0';
  },
  get vol() {
    return 0.95 * Shelf.vol('voice');
  },
  get ctx() {
    return speaker();
  },
  duck,
};
Comic.seat(booth);
function gag(what, big) {
  if (pod || demo || (match && G?.host !== pid) || (Comic.busy() && !big)) return;
  const L = Comic.next(what);
  if (Comic.perform(L, big) && match) net.publish({ jn: Comic.note(L) });
}
Comic.restock('jokes-new.json?d=' + new Date().toISOString().slice(0, 10));
const jokeKey = new URLSearchParams(location.search).get('j') || Comic.pack();
let quipT = 0;
function quip(i, what, p = 0.4) {
  // one of the others has something to say for themselves
  if (demo || i < 0 || i === me || !s.P[i].bot || quipT > s.t || talking() || says.length || rnd() > p) return;
  quipT = s.t + 6;
  bubble(i, lineFor(NAMES[i], what), 2.4, true);
}
// Something everybody should know, in the same place as the knockouts.
function news(t) {
  const d = document.createElement('div');
  d.textContent = t;
  d.style.borderColor = '#8dffa0';
  post(d, 3, 3000);
}
// Speech bubbles, and the short things there is time to say in a fight.
const QUICK = ['Help!', 'Over here!', 'Nice shot!', 'Behind you!', 'Truce?', 'Ha ha!', 'Run!', 'Sorry!'];
// Emotes: seen by everybody, over as soon as you move, throw or get hit. Which version, clean or dirty, is up to each phone.
const acts = {}; // by penguin: what to stop when one is cut short
function hushAct(i) {
  acts[i]?.();
  delete acts[i];
}
const canAct = p =>
  S.active(p) &&
  !(p.wolf > 0) &&
  !(p.hid || p.dug || p.down || p.nest >= 0 || p.dash > 0) &&
  !(p.y > 0.6) &&
  !(p.stun > 0 || p.burn > 0 || p.flat > 0);
function act(i, n) {
  const v = V[i],
    p = s.P[i];
  if (demo || !v || !EMOTES[n] || !canAct(p) || v.die) return;
  hushAct(i);
  const as = asSeen(n),
    k = v.k,
    T0 = [];
  if (n === EGG) {
    const L = V.filter((q, j) => q && j !== i),
      q = L[(s.round * 7 + i) % L.length]?.k.wear;
    k.kid = q && { ci: q.ci, h: q.h };
  }
  // turn to whoever is watching, on every phone
  k.emote(n, i === me && look.n ? look.yaw + PI : atan2(cam.position.x - v.k.x, cam.position.z - v.k.z));
  const off = snd.emote(as, near(p.x, p.z)),
    [at, L] = as === HOT ? [4.7, HIGH] : as === COLD ? [4.7, BRAIN] : SAYS[as] || [];
  if (L && !quiet) T0.push(setTimeout(() => bubble(i, pick(L), 2.6), at * 1000));
  acts[i] = () => {
    off();
    T0.forEach(clearTimeout);
  };
}
const skyline = () => min(250, innerHeight * 0.4); // bubbles stay under the buttons and the line of news
let says = [],
  quiet = false;
function bubble(i, t, sec, idle) {
  // idle: only banter, so it never covers anything
  if (demo || !V[i]) return;
  says = says.filter(q => q.i !== i || (q.d.remove(), false));
  const d = document.createElement('b');
  d.className = 'say';
  d.textContent = t;
  $('tags').append(d);
  says.push({ i, d, t: sec, idle });
}
function drawSays(dt) {
  says = says.filter(q => {
    const v = V[q.i],
      p = s.P[q.i];
    q.t -= dt;
    if (demo || q.t < 0 || !v || !S.alive(p) || v.k.hidden) {
      q.d.remove();
      return false;
    }
    const [x, y] = shown(v.k.x, v.k.y + 3.1, v.k.z),
      w = q.d.offsetWidth / 2 + 10;
    q.d.style.visibility = q.idle && (talking() || y < skyline() || x < 0 || x > innerWidth || y > innerHeight) ? 'hidden' : '';
    q.d.style.transform = `translate(${clamp(x, w, innerWidth - w)}px,${clamp(y, skyline(), innerHeight - 220)}px) translate(-50%,-100%)`;
    return true;
  });
}
let intro = -1,
  banT = 0,
  busyT = 0; // until when something big is being said
function banner(t, sub = '', c = '#fff', sec = 1.4) {
  if (demo) return;
  const b = $('banner');
  b.innerHTML = '';
  const h = document.createElement('b'),
    p = document.createElement('span');
  h.textContent = t;
  h.style.color = c;
  p.textContent = sub;
  b.append(h, p);
  $('toll').className = '';
  b.className = '';
  void b.offsetWidth;
  b.className = 'go';
  busyT = max(busyT, nowT + sec);
  clearTimeout(banT);
  banT = setTimeout(() => {
    b.className = '';
  }, sec * 1000);
}
const buzz = p => {
    if (!demo)
      try {
        Shelf.buzz(p);
      } catch {}
  },
  jolt = (n, x, z) => {
    if (!calm) shake = max(shake, n * (demo ? 0.5 : near(x, z)));
  };
let goals = [],
  tale = Prize.book(),
  taleT = 0;
const goalList = () =>
  goals.map(g => {
    const d = document.createElement('div');
    d.textContent = g.text + (g.goal > 1 ? ` (${Math.min(g.n, g.goal)}/${g.goal})` : '');
    if (g.n >= g.goal) d.className = 'ok';
    return d;
  });
// Goals, and what everybody gets up to, for the awards at the end.
function keepScore(e) {
  if (demo || !solo()) return;
  Prize.note(tale, e);
  const c = { me, s, mine: e.i === me, tier: e.k === 'take' ? F.TIER[e.w] : 0 };
  for (const g of Prize.count(goals, e, c)) {
    snd.ding();
    buzz([20, 40, 20]);
    news(`Goal done: ${g.text}. +${Prize.WORTH} fish`);
  }
}
// The little cross that says a shot landed. how: '' a hit, 'hd' the head, 'ko' that was the last of them.
let markT = 0;
function hitMark(how, v, y = 0.9, k = 0.4) {
  if (demo || rep || (how !== 'ko' && nowT < markT)) return;
  if (how === 'ko') markT = nowT + 0.3;
  const m = $('hm');
  if (!downNow && !(REAL && v)) return;
  if (REAL) {
    hmAt = v ? { v, y, t: 0 } : null;
    if (!v) m.style.left = m.style.top = '';
    m.style.scale = (1 + 0.55 * k).toFixed(2);
    if (v) impactTick(0);
  }
  m.className = '';
  void m.offsetWidth;
  m.className = 'go ' + how;
}
// Which side something is on, going by the way you are looking.
const earV = new T.Vector3();
function hearAt(x, z) {
  if (demo || !Number.isFinite(x) || me < 0 || !s?.P[me]) return earAt();
  const p = s.P[me],
    dx = x - p.x,
    dz = z - p.z,
    d = hypot(dx, dz);
  if (d < 1) return earAt();
  cam.getWorldDirection(earV);
  const l = hypot(earV.x, earV.z) || 1,
    fx = earV.x / l,
    fz = earV.z / l,
    side = (dz * fx - dx * fz) / d;
  earAt(side * min(1, d / 5), downNow > 0 && (dx * fx + dz * fz) / d < -0.35);
}
function happen(e) {
  if (drill && e.i === me && (e.k === 'throw' || e.k === 'dash')) drill.did = e.k;
  const q = e.x !== undefined ? e : s.P[e.i];
  if (e.i === me || !q) earAt();
  else hearAt(q.x, q.z);
  try {
    happened(e);
  } finally {
    earAt();
  }
}
// Snow crunches under other people. Quietly, and not when they dig, crouch in something or stand still.
function footsteps(dt) {
  if (demo || !solo() || s.over || s.wait > 0) return;
  const m = s.P[me];
  if (!S.active(m)) return;
  for (const p of s.P) {
    if (p === m || !S.active(p) || p.dug || p.nest >= 0 || p.trip || p.y > S.TUNE.hop) continue;
    const d = hypot(p.x - m.x, p.z - m.z),
      v = hypot(p.vx, p.vz),
      a = V[p.i];
    if (d > 15 || v < 2.2 || !a) continue;
    if ((a.stp = (a.stp || 0) + v * dt) < 1.9) continue;
    a.stp = 0;
    hearAt(p.x, p.z);
    snd.step((1 - d / 15) ** 1.4 * min(1, v / 5.5));
    earAt();
  }
}
function happened(e) {
  spat(e);
  if (solo() && !demo && (e.k === 'kill' || e.k === 'freeze') && !e.was) {
    rec.mark(s, e.i, e.by);
    if (e.i === me) mineKo = rec.get(me);
  }
  keepScore(e);
  if (rep && BUSY.has(e.k)) return;
  if (!demo && tip < TIPS.length && e.k === TIPS[tip][1] && (e.i === me || e.by === me) && TIPS[tip][2](e)) learned();
  const p = s.P[e.i],
    v = V[e.i],
    by = V[e.by],
    L = p ? near(p.x, p.z) : e.x !== undefined ? near(e.x, e.z) : 1,
    mine = e.i === me && !demo;
  switch (e.k) {
    case 'throw':
      v.th = 0;
      v.perf = 0;
      snd.throw(L * (0.6 + 0.4 * e.c));
      if (e.perfect) {
        if (mine) {
          snd.perfect();
          buzz(15);
          if (!e.lv) pop('Perfect!', p.x, 2.1, p.z, '#ffd83d', 24);
        }
        for (let i = 0; i < 12; i++) puff(p.x, 1.1, p.z, r2() * 5, 1 + r2() * 3, r2() * 5, 0.1, 0.3, GOLD, 1);
      }
      if (e.big) v.k.bonk(3);
      if (REAL && p) {
        // a little snow off the flipper, and the camera goes with your own
        for (let i = 0; i < 5; i++) puff(p.x + sin(p.yaw) * 0.5, 1.2 + max(0, p.y), p.z + cos(p.yaw) * 0.5, sin(p.yaw) * 3 + r2(), 0.6 + r2(), cos(p.yaw) * 3 + r2(), 0.07 + 0.06 * (e.c || 0), 0.3);
        if (mine && !calm) view.punch = max(view.punch || 0, 0.012 + 0.028 * (e.c || 0));
      }
      break;
    case 'splat':
      snowPop(e.x, e.y, e.z, e.big ? 40 : 20, e.big ? 5 : 3);
      impact(e.x, e.y, e.z, e.big ? 1 : 0.15);
      snd.splat(L);
      jolt(e.big ? 0.35 : 0.1, e.x, e.z);
      if (e.big) pop('Wham!', e.x, 1.9, e.z, '#fff', 34);
      break;
    case 'puff':
      snowPop(e.x, e.y, e.z, e.big ? 34 : 9, e.big ? 4.5 : 2);
      snd.puff(L);
      break;
    case 'plop':
      splash(e.x, e.z);
      break;
    case 'charge':
      break;
    case 'reach':
      v.rc = 0.34;
      snd.reach(L);
      break;
    case 'catch':
      v.k.bonk(5);
      v.th = 9;
      snd.catch(L, e.lv);
      snowPop(p.x, 1, p.z, 14, 3);
      for (let i = 0; i < 10; i++) puff(p.x, 1, p.z, r2() * 5, 1 + r2() * 3, r2() * 5, 0.11, 0.35, GOLD, 1);
      if (mine || e.by === me || L > 0.7) pop(e.lv > 1 ? 'Rally ×' + e.lv + '!' : 'Caught!', p.x, 2.2, p.z, '#ffd83d', 26 + e.lv * 4);
      if (mine) {
        buzz(30);
        slow = 0.08;
      }
      break;
    case 'fake':
      v.fk = 0.3;
      snd.fake(L);
      if (mine) pop('Fake!', p.x, 2.1, p.z, '#fff', 20);
      break;
    case 'cannon': {
      snd.cannon(L);
      jolt(0.5, p.x, p.z);
      const c = Q.props.cannons[e.n];
      if (c) {
        c.kick = 1;
        c.yaw = atan2(e.ux, e.uz);
        const X = c.position.x + e.ux * 1.4,
          Z = c.position.z + e.uz * 1.4;
        for (let i = 0; i < 26; i++)
          puff(
            X,
            1,
            Z,
            e.ux * (2 + rnd() * 7) + r2() * 3,
            r2() * 3 + 1,
            e.uz * (2 + rnd() * 7) + r2() * 3,
            0.4 + rnd() * 0.5,
            0.6,
            i % 4 ? SMOKE[2] : FIRE[i % 3],
            -0.5,
          );
      }
      if (mine) buzz(80);
      break;
    }
    case 'early':
      snd.boom(L);
      snd.squeal(L);
      jolt(0.6, e.x, e.z);
      fireball(e.x, e.z, 1.4);
      boom(e.x, e.z, 1.6);
      v.tum = 0.001;
      charred(v);
      setTimeout(() => {
        if (V[e.i] === v && !v.die) dress(v);
      }, 5000);
      flyHat(v);
      if (mine) {
        buzz([90, 40, 90]);
        banner('Too soon!', 'Wait for zero before you step off', '#ff8a4c', 2.4);
      } else if (!demo) pop('Too soon!', p.x, 3, p.z, '#ff8a4c', 30);
      break;
    case 'gone': {
      if (demo) break;
      const n = e.left;
      snd.cannon(0.75);
      setTimeout(() => snd.cannon(0.2), 420);
      down.push(e.i);
      if (mine) {
        save('crown', '0');
        if (!s.pairs || n > 1) replayT = nowT + 2.2; // once the close-up is over
        banner('Out!', 'You finished ' + nth(n + 1), '#9fe8ff', 2.6);
      } else if (n > 1) toll(`${NAMES[e.i]} is out`, s.pairs ? `${e.teams} pairs left` : `${n} left`);
      if (s.pairs ? e.teams === 2 && !two : n === 2) {
        two = true;
        setTimeout(() => {
          if (solo() && !s.over) {
            banner(s.pairs ? 'Two pairs left!' : 'Final two!', '', '#ffd83d', 1.6);
            snd.warn();
          }
        }, 1300);
      }
      break;
    }
    case 'again':
      if (demo) break;
      snd.cannon(0.5);
      if (mine) banner('Second chance!', 'You drop back in, but without your gear', '#ffd83d', 2.6);
      else toll(`${NAMES[e.i]} is down`, 'but not out yet');
      labels();
      break;
    case 'dropin':
      fresh(v);
      if (demo) break;
      if (mine) {
        focus = null;
        look.yaw = null;
        hudK = '';
        hint('Steer while you fall');
        snd.boing(0.8);
      } else if (L > 0.5) news(`${NAMES[e.i]} is back`);
      break;
    case 'bounty':
      if (demo || !p) break;
      snd.horn();
      if (mine) banner('You have the bounty!', 'Everybody can see you on the map', '#ffd83d', 2.4);
      else toll(`Bounty on ${NAMES[e.i]}`, 'See the map. Great loot for whoever gets them');
      break;
    case 'paid':
      if (demo) break;
      if (e.by === me) {
        banner('Bounty claimed!', 'Grab the loot', '#ffd83d', 1.8);
        snd.lead(true);
      }
      break;
    case 'omen': {
      if (demo) break;
      const T1 = {
        avalanche: ['Avalanche coming!', 'Leave the red strip, dig in or get indoors'],
        whiteout: ['Whiteout coming!', 'Nobody will see further than a few steps'],
        fish: ['Something smells fishy…', 'Look up'],
        pack: ['Howling in the hills…', 'A big pack is coming'],
      }[e.t];
      snd.warn();
      banner(...T1, '#ffd83d', 2.8);
      break;
    }
    case 'twist':
      if (demo) break;
      if (e.t === 'pack') {
        snd.howl(1);
        banner('The whole pack!', 'Stay indoors or stick together', '#ff8a4c', 2);
      } else if (e.t === 'fish') {
        snd.fishup(1);
        banner('It’s raining fish!', 'Each one warms you up', '#9fe8ff', 2);
      } else if (e.t === 'whiteout') {
        snd.horn();
        banner('Whiteout!', '', '#fff', 1.6);
      } else {
        snd.rumble(1);
        jolt(0.5, s.P[me].x, s.P[me].z);
      }
      break;
    case 'swept':
      snowPop(p.x, 0.8, p.z, 40, 6);
      snd.squeal(L);
      jolt(0.7, p.x, p.z);
      v.tum = 0.001;
      flyHat(v);
      if (mine) buzz([120, 40, 160]);
      pop('Whoosh!', p.x, 2.4, p.z, '#fff', 34);
      break;
    case 'gift':
      if (demo) break;
      F.fall(e.x, e.z, now0());
      if (e.to === me) {
        snd.offer();
        banner('A cocoa for you!', `Sent by ${NAMES[e.i]}`, '#8dffa0', 2);
      }
      break;
    case 'sip':
      if (mine) {
        snd.ding();
        pop('Cocoa!', p.x, 2.3, p.z, '#ffb27a', 28);
      }
      break;
    case 'storm':
      if (demo) break;
      snd.warn();
      banner('The storm is closing', 'Follow the arrow to the safe ring', '#9fe8ff', 2);
      F.time(skyNow());
      setSky(skyNow());
      renderer.toneMappingExposure = skyNow() === 'night' ? 1.3 : 0.95;
      break;
    case 'calm':
      fallenSky();
      break;
    case 'offer': {
      if (demo) break;
      if (e.to === me) {
        snd.offer();
        buzz([30, 40, 30]);
        bubble(e.i, 'Team up?', 6);
      } else if (e.i === me) bubble(me, 'Team up?', 2);
      break;
    }
    case 'refuse':
      if (e.to === me && !demo) bubble(e.i, pick(['No chance!', 'I work alone.', 'Nope!']), 2);
      break;
    case 'pact':
      if (demo) break;
      if (e.i === me || e.j === me) {
        snd.pact();
        const o = e.i === me ? e.j : e.i;
        banner('Allies!', `You and ${NAMES[o]} can’t hurt each other`, '#8dffa0', 2.2);
        bubble(o, 'Deal!', 2);
        labels();
      } else news(`${NAMES[e.i]} and ${NAMES[e.j]} teamed up`);
      break;
    case 'split': {
      if (demo) break;
      const o = e.i === me ? e.j : e.i;
      if (e.end) {
        if (e.i === me || e.j === me) {
          snd.warn();
          banner('It’s over, partner', 'Only one of you can win', '#ff8a4c', 2.2);
        }
      } else if (e.j === me) {
        snd.betray();
        buzz([80, 40, 80]);
        banner('Betrayed!', `${NAMES[e.i]} turned on you`, '#ff6a5a', 2.2);
      } else if (e.i === me) banner('Every bird for itself', `${NAMES[o]} is fair game`, '#ff8a4c', 1.6);
      else news(`${NAMES[e.i]} turned on ${NAMES[e.j]}!`);
      labels();
      break;
    }
    case 'wolves':
      if (demo) break;
      snd.howl(1);
      jolt(0.12, e.x, e.z);
      setTimeout(() => !s.over && solo() && banner('Wolves!', 'Two snowballs scare one off', '#ffd83d', 2.2), 500);
      break;
    case 'bite':
      snd.growl(L);
      snd.squeal(L);
      snowPop(p.x, 0.7, p.z, 12, 4);
      feathers(p.x, 0.9, p.z, 6);
      if (e.w === 1000 + me) {
        pop('Chomp!', p.x, 2, p.z, '#ff6a5a', 34);
        snd.down();
        hitMark('ko');
        buzz(40);
      }
      if (mine) {
        buzz([60, 30, 60]);
        jolt(0.35, p.x, p.z);
      }
      break;
    case 'yelp':
      snd.yelp(near(e.x, e.z));
      snowPop(e.x, 0.6, e.z, 12, 3.5);
      if (e.off) pop(pick(['Shoo!', 'Bad dog!', 'Go home!']), e.x, 1.7, e.z, '#ffd83d', 28);
      break;
    case 'chat':
      if (QUICK[e.n] && !quiet) {
        bubble(e.i, QUICK[e.n], 2.6);
        snd.chat(L);
      }
      break;
    case 'emote':
      act(e.i, e.n | 0);
      break;
    case 'feastsoon':
      banner('A feast is coming', 'Golden loot lands in 20 seconds. See the map', '#ffd83d', 2.6);
      snd.horn();
      break;
    case 'feast':
      banner('Feast!', 'Golden loot, coming down on parachutes', '#ffd83d', 1.8);
      snd.lead(true);
      if (s.feastAt) F.fall(...s.feastAt, now0());
      break;
    case 'drop':
      if (demo) break;
      banner('Supply drop!', 'Marked on your map', '#ffd83d', 1.8);
      snd.horn();
      F.fall(e.x, e.z, now0());
      dropAt = [e.x, e.z, s.t];
      break;
    case 'dig':
      snowPop(p.x, 0.3, p.z, 18, 3);
      if (mine || L > 0.6) snd.brick(L * 0.7);
      flat(v);
      if (mine) hint('Under the snow. Move slowly, or throw to burst out');
      break;
    case 'emerge':
      fresh(v);
      snowPop(e.x, 0.5, e.z, 26, 4.5);
      snd.boing(L * 0.6);
      v.hop = e.own ? 0.6 : 0.3;
      break;
    case 'look':
      snd.click();
      F.rattle(e.n, 0.7);
      break;
    case 'climb':
      if (mine) {
        snd.crate(1);
        hint('Hidden. Throw to jump out and hit harder');
      }
      F.rattle(e.n, 0.5);
      break;
    case 'rattle':
      F.rattle(e.n, 1);
      {
        const [x, z] = F.spot(e.n),
          k = near(x, z);
        if (k > 0.45) snd.board(k * 0.8);
        if (s.P[me].nest === e.n) {
          buzz(15);
          if (e.far && !demo) hint('Rivals can hear you. Move soon');
        }
      }
      break;
    case 'found':
      snd.ding();
      pop('Found you!', e.x, 2.2, e.z, '#ffd83d', 30);
      jolt(0.2, e.x, e.z);
      if (e.by === me && !demo) {
        banner('Found!', 'Run or fight', '#ff8a4c', 1);
        buzz([40, 30, 40]);
      }
      break;
    case 'gasp':
      if (mine) banner('Out of breath!', '', '#9fe8ff', 1);
      break;
    case 'ambush':
      if (mine) pop('Ambush!', p.x, 2.2, p.z, '#ffd83d', 32);
      break;
    case 'rumble':
      snd.rumble(near(e.x, e.z));
      break;
    case 'spout':
      snd.spout(near(e.x, e.z));
      jolt(0.5, e.x, e.z);
      splash(e.x, e.z);
      for (let i = 0; i < 70; i++)
        puff(e.x + r2() * 1.3, 0.2 + rnd() * 1.4, e.z + r2() * 1.3, r2() * 3, 7 + rnd() * 8, r2() * 3, 0.3 + rnd() * 0.3, 1.1 + rnd() * 0.6);
      if (!demo) pop(pick(['Thar she blows!', 'Whale sneeze!', 'Splooosh!']), e.x, 2.6, e.z, '#9fe8ff', 32);
      break;
    case 'whoosh':
      v.tum = 0.001;
      snd.squeal(L);
      if (mine) buzz([70, 30, 110]);
      break;
    case 'horn':
      snd.horn();
      banner('Zamboni!', 'Clear the lane', '#ffc51f', 1.3);
      break;
    case 'flat':
      v.sqz = 1.3;
      snd.squish(L);
      jolt(0.3, p.x, p.z);
      snowPop(p.x, 0.2, p.z, 20, 4);
      pop('Squish!', p.x, 1.4, p.z, '#ffd83d', 32);
      flyHat(v);
      if (mine) buzz([50, 30, 80]);
      break;
    case 'cold':
      snd.cold();
      banner('Deep cold!', 'Only teammates can thaw you now', '#9fe8ff', 2);
      break;
    case 'board':
      snd.board(L);
      snowPop(p.x, 0.5, p.z, 8, 2.5);
      v.k.bonk(6);
      break;
    case 'fishup':
      snd.fishup(near(e.x, e.z) * 0.7);
      snowPop(e.x, 0.2, e.z, 6, 2);
      break;
    case 'fish':
      snd.fish(L * (mine ? 1 : 0.5));
      if (mine) pop('+1', p.x, 2.3, p.z, '#ffb03a', 24);
      break;
    case 'lead': {
      const ours = e.t === myT();
      if (!demo) snd.lead(ours);
      banner(ours ? 'Hold on!' : 'Stop them!', TEAM[e.t] + ' have ten fish', TC[e.t], 1.6);
      break;
    }
    case 'iced':
      v.ice = 0;
      break;
    case 'arrive':
      fresh(v);
      if (mine) endCut();
      break;
    case 'ready':
      if (mine) {
        snd.ready();
        buzz(8);
      }
      break;
    case 'dodge':
      snd.dodge(L);
      for (let i = 0; i < 16; i++)
        puff(p.x + r2(), 0.3 + rnd(), p.z + r2(), -p.dx * 4 + r2() * 3, r2() * 2, -p.dz * 4 + r2() * 3, 0.12, 0.35, ICY, 0);
      if (mine) {
        slow = 0.14;
        buzz(25);
      }
      if (mine || L > 0.7) pop('Dodged!', p.x, 2.1, p.z, '#8ff0a8', 28);
      break;
    case 'clash':
      snowPop(e.x, e.y, e.z, 26, 5);
      snd.splat(L);
      jolt(0.12, e.x, e.z);
      if (e.a === me || e.b === me) pop('Blocked!', e.x, 1.8, e.z, '#fff', 26);
      break;
    case 'exec':
      executing(e, L);
      break;
    case 'hit':
      v.k.bonk(4 + e.n * 0.16, e.ux || 0.01, e.uz || 0, e.head ? 0.95 : 0.5);
      if (mine || (e.by === me && !demo)) bigHit({ x: p.x, y: e.head ? 1.3 : 0.8, z: p.z, dx: e.ux || 0, dz: e.uz || 0, s: min(1, 0.2 + e.n / 60 + (e.head || e.perfect ? 0.3 : 0)), near: mine ? 0.8 : 0.6 });
      v.pain = 0.12;
      {
        const q = 2.4 + e.n * 0.1;
        v.fvx += (e.ux || 0) * q;
        v.fvz += (e.uz || 0) * q;
      }
      if (e.perfect || e.head) {
        flyHat(v, e.ux, e.uz);
        quip(e.i, 'ouch', 0.35);
      }
      if (e.by === me && !demo) {
        snd.tag(e.c ?? p.chill);
        hitMark(e.head || e.perfect ? 'hd' : '', v, e.head ? 1.3 : 0.9, min(1, e.n / 50));
        if (e.head) snd.tick(true);
      }
      if (!mine || !downNow) impact(p.x - (e.ux || 0) * 0.35, (e.head ? 1.3 : 0.85) + max(0, p.y), p.z - (e.uz || 0) * 0.35, min(1, e.n / 45), e.head || e.perfect);
      snowOn(v, e.ux || 0, e.uz || 0, e.head, min(1, e.n / 45));
      snd.hurt(L);
      if (mine) {
        buzz(30);
        hurtFx('#bfeeff', s.P[e.by] || (e.ux || e.uz ? { x: p.x - e.ux * 3, z: p.z - e.uz * 3 } : null));
      }
      if (e.by === me || mine)
        pop(
          mine ? (e.head ? 'Ow, my head!' : '-' + e.n) : e.head ? 'Headshot!' : e.perfect ? 'Smack!' : String(e.n),
          p.x,
          1.8,
          p.z,
          mine ? '#ff8f7a' : e.head || e.perfect ? '#ffd83d' : '#fff', // gold is for what you did, red for what was done to you
          REAL ? (e.head || e.perfect ? 38 : 24 + min(10, e.n * 0.25)) : e.head || e.perfect ? 32 : 20,
        );
      break;
    case 'freeze':
      if (e.by === me && !mine) {
        hitMark('ko', v, 0.9, 1);
        snd.down();
      }
      v.ice = 0;
      flyHat(v);
      v.k.scared = 1;
      snd.freeze(L);
      for (let i = 0; i < 26; i++) puff(p.x + r2() * 1.3, rnd() * 1.8, p.z + r2() * 1.3, r2() * 2, rnd() * 2, r2() * 2, 0.12, 0.7, ICY, 1);
      jolt(0.22, p.x, p.z);
      feed('freeze', e.i, e.by);
      v.shk = 0;
      if (mine) {
        buzz([60, 30, 60]);
        if (s.mode === 'freeze') banner('Frozen!', 'Tap fast to break out', '#9fe8ff', 2);
        else if (e.dn) banner('Frozen!', `${NAMES[mateOf(me)]} can still thaw you out`, '#9fe8ff', 2.6);
      } else pop('Frozen!', p.x, 2.2, p.z, '#9fe8ff', 30);
      if (e.dn && e.i === mateOf(me) && !demo) {
        banner('Your partner is down!', 'Stand beside them to thaw them out', '#5df08a', 2.4);
        snd.warn();
      }
      scored(e, e.combo);
      taunt(e.by);
      comment('freeze', e);
      if (mine && s.mode !== 'freeze') filmMe(e, 'freeze');
      break;
    case 'burst':
      chunk(e.x, e.z, 12);
      snd.burst(L);
      if (!e.gone) {
        fresh(v);
        v.shk = 1;
        for (let i = 0; i < 16; i++) puff(e.x, 0.8, e.z, r2() * 7, rnd() * 3, r2() * 7, 0.09, 0.4, ICY);
        if (e.by >= 0) pop('Thanks!', e.x, 2.1, e.z, '#8ff0a8');
        if (mine) banner('Thawed out!', '', '#8ff0a8', 0.9);
      } else {
        v.k.show(false);
        v.blob.visible = false;
      }
      break;
    case 'wiggle':
      v.wig = 0.16;
      if (mine) {
        snd.wiggle(1);
        buzz(8);
      }
      break;
    case 'dash':
      snd.dash(L);
      for (let i = 0; i < 12; i++) puff(p.x, 0.1, p.z, -p.dx * 3 + r2() * 3, 1 + rnd() * 1.5, -p.dz * 3 + r2() * 3, 0.16, 0.4);
      break;
    case 'bowl':
      snd.bowl(L);
      v.k.bonk(12);
      v.tum = 0.001;
      snowPop(p.x, 0.6, p.z, 14, 3);
      if (e.by === me || mine) bigHit({ x: p.x, z: p.z, s: 0.8, mine });
      jolt(0.25, p.x, p.z);
      if (e.by === me || mine) pop(pick(['Strike!', 'Timber!', 'Bowled!']), p.x, 1.9, p.z, '#ffd83d', 32);
      if (mine) buzz(50);
      break;
    case 'shove':
      snd.shove(L);
      snowPop(p.x, 0.3, p.z, 16, 3);
      jolt(0.18, p.x, p.z);
      break;
    case 'fall':
      v.k.scared = 1;
      v.tum = 0.001;
      snd.fall(L);
      break;
    case 'splash':
      splash(e.x, e.z);
      splash(e.x, e.z);
      snd.splash(L);
      jolt(0.2, e.x, e.z);
      break;
    case 'brick': {
      const c = s.C.find(c => c.x === e.x && c.z === e.z);
      if (c) Q.loseBrick(c, c.h);
      for (let i = 0; i < 2; i++)
        bit(
          'brick',
          e.x + r2() * 0.4,
          e.y,
          e.z + r2() * 0.4,
          e.ux * (3 + rnd() * 4) + r2() * 3,
          2 + rnd() * 3.5,
          e.uz * (3 + rnd() * 4) + r2() * 3,
          1.6 + rnd(),
        );
      snowPop(e.x, e.y, e.z, 8, 2.4);
      snd.brick(L);
      break;
    }
    case 'crash':
      snd.bowl(L * 0.7);
      jolt(0.16, e.x, e.z);
      v.k.bonk(9);
      break;
    case 'sink': {
      const c = s.C.find(c => c.x === e.x && c.z === e.z);
      if (c) Q.loseBrick(c, 0);
      break;
    }
    case 'warn':
      showWarn(e.R);
      snd.warn();
      banner('Ice is breaking!', 'Get inside the line', '#ff8a4c', 1.8);
      break;
    case 'break':
      showWarn(0);
      buildFloe(floeOf(), S.TUNE.R, e.R, true);
      setSky(skyNow());
      Q.shrink(e.R);
      setItems(s.X.map(c => [0, c.x, c.z]));
      snd.crack();
      jolt(0.5, 0, 0);
      buzz([80, 40, 80]);
      break;
    case 'crate':
      if (solo()) break;
      setItems(s.X.map(c => [0, c.x, c.z]));
      snd.crate(L * 0.6);
      break;
    case 'take':
      if (!solo()) takeItem(e.x, e.z);
      else for (let i = 0; i < 10; i++) puff(e.x, 0.5, e.z, r2() * 4, 1 + rnd() * 2.5, r2() * 4, 0.1, 0.4, GOLD, 4);
      if (!v.hid) snd.take(L);
      if (S.WEAPONS[e.w]) snd.cock(L);
      if (mine) {
        const R = RAR[e.r || 0].name,
          n = S.label(s, e.w);
        banner(
          (R ? `${R} ${n[0].toLowerCase()}${n.slice(1)}` : n) + '!',
          (R ? 'Hits harder and lasts longer' : GEARSAY[e.w]) || '',
          e.r === 2 ? '#ffd83d' : e.r ? '#7cc9ff' : S.WEAPONS[e.w] ? '#ff6a5a' : '#ffd83d',
          0.9,
        );
        buzz(25);
      }
      break;
    case 'dry':
      snd.dry(L);
      {
        const b = bit('casing', p.x, 1, p.z, r2() * 3, 4, r2() * 3);
        b.sc = 2;
      }
      break;
    case 'empty':
      if (mine) snd.empty();
      break;
    case 'load':
      if (mine) snd.load();
      break;
    case 'shield':
      snd.shield(L);
      snowPop(p.x, 1, p.z, 10, 3);
      break;
    case 'unshield':
      pop('Shield down!', p.x, 2, p.z);
      break;
    case 'land':
      v.k.bonk(6);
      spray(p.x, p.z, 0, 0, 8);
      if (v.tum) v.tum = 0;
      break;
    case 'fire':
      gunfire(e, p, v, L);
      break;
    case 'shot':
      tracer(e);
      if (e.wall) snowPop(e.X, 0.8, e.Z, 4, 2);
      if (e.hit >= 0) s.uv ? gore(e.X, 0.85, e.Z, 3, 0.6) : snowPop(e.X, 0.85, e.Z, 4, 2.5);
      break;
    case 'deflect':
      snd.deflect(L);
      for (let i = 0; i < 8; i++) puff(e.x, e.y, e.z, r2() * 6, r2() * 5, r2() * 6, 0.09, 0.25, GOLD);
      pop('Ting!', e.x, 1.9, e.z, '#ffd83d');
      break;
    case 'tink':
      snd.tink(L);
      break;
    case 'boom':
      fireball(e.x, e.z, e.R);
      boom(e.x, e.z, e.R);
      solo() ? mark(e.x, e.z, e.R * 0.62, Q.scorchM, 5) : mark(e.x, e.z, e.R * 1.1, Q.scorchM, 9);
      snd.boom(L);
      jolt(0.75, e.x, e.z);
      if (L > 0.6) buzz(90);
      if (L > 0.55) pop(pick(['Kaboom!', 'Boom!', 'Blammo!']), e.x, 2.1, e.z, '#ffd83d', solo() ? 28 : 36);
      break;
    case 'hop':
      snd.hop(L);
      if (mine) v.k.bonk?.(3);
      break;
    case 'mantle':
      snd.shove(L * 0.4);
      snowPop(p.x, p.y + 1, p.z, 8, 2.5);
      break;
    case 'reload':
      snd.reload(L, S.WEAPONS[e.w]?.rel);
      hudK = '';
      break;
    case 'loaded':
      hudK = '';
      break;
    case 'vestoff':
      snd.rip(L);
      feathers(p.x, 0.9, p.z, 16);
      if (mine) {
        banner('Your vest split!', 'Find another one', '#ff8a4c', 1.4);
        buzz([40, 30, 40]);
      } else if (e.by === me) pop('Vest split!', p.x, 2.2, p.z, '#7cc9ff', 28);
      break;
    case 'hurt':
      if (e.by === me && !mine && !demo && e.how !== 'burn') {
        hitMark(e.hd ? 'hd' : '');
        snd.tick(e.hd);
        pop(e.hd ? 'Headshot!' : String(max(1, Math.round(e.n))), p.x, 1.8, p.z, e.hd ? '#ffd83d' : '#fff', e.hd ? 30 : 20);
      }
      if (e.kx || e.kz) {
        v.fvx += e.kx * 0.5;
        v.fvz += e.kz * 0.5;
      }
      if (e.how !== 'burn' || rnd() < 0.1) {
        if (e.how !== 'burn') {
          v.k.bonk(5);
          if (rnd() < 0.5) s.uv ? gore(p.x, 0.8, p.z, e.how === 'slice' ? 4 : 2, 0.5) : snowPop(p.x, 0.9, p.z, 5, 3);
          snd.hurt(L);
        } else snd.squeal(L);
      }
      if (mine) {
        hurtFx(s.uv ? '#ff2a2a' : '#bfeeff', e.how === 'burn' ? null : s.P[e.by]);
        if (rnd() < 0.3) buzz(20);
      }
      break;
    case 'chip':
      if (rnd() < 0.3) chunk(p.x, p.z, 1);
      break;
    case 'kill':
      if (e.by === me && !mine && !e.was) {
        hitMark('ko');
        snd.down();
      }
      if (!demo && L > 0.15) bigHit({ x: p.x, z: p.z, dx: (e.kx || 0) * 0.1, dz: (e.kz || 0) * 0.1, s: 1, near: mine || e.by === me ? 1 : 0.35 * L, hold: mine || e.by === me });
      death(e, p, v, L, mine);
      break;
    case 'spawn':
      fresh(v);
      if (mine) {
        endCut();
        look.yaw = look.yaw === null ? null : atan2(-p.x || 0.01, -p.z); // facing the fight, whichever way you looked before
        look.pitch = 0;
        spinLeft = 0;
      }
      v.hop = 1;
      snowPop(p.x, 0.5, p.z, 24, 4);
      snd.boing(L);
      if (mine) banner('Go!', '', '#fff', 0.6);
      break;
    case 'count':
      if (demo || (solo() && e.n > 5)) break;
      snd.count(e.n);
      if (s.seek && !e.n) {
        s.P[me].team === 0
          ? banner('You hunt!', 'Eyes shut while they hide', '#ff8a4c', 2)
          : banner('Hide!', `The hunters open their eyes in ${COUNT} seconds`, '#8dffa0', 2.4);
        break;
      }
      if (drill) break;
      {
        const how = s.mode === 'dm' && First.first('brawl') ? First.GOAL.brawl.join('. ') : ''; // what it takes to win, the first time
        banner(e.n ? String(e.n) : solo() ? 'Run!' : s.uv ? 'Get ’em!' : 'Snowball fight!', how, e.n ? '#fff' : '#ffd83d', !e.n && how ? 2.2 : 0.8);
      }
      if (!e.n && s.round === 1) setTimeout(() => gag('start', true), 900);
      break;
    case 'over':
      finish(e);
      break;
    default:
      happen2(e, p, v, L, mine);
  }
}
const ropes = [],
  ropeG = new T.CylinderGeometry(0.03, 0.03, 1, 6).rotateX(PI / 2),
  ropeM = new T.MeshBasicMaterial({ color: '#2c3a45' });
function drawRopes(dt) {
  for (let i = ropes.length; i--;) {
    const q = ropes[i];
    q.t += dt;
    if (q.t > q.life) {
      drop3(q.o);
      ropes.splice(i, 1);
      continue;
    }
    // out quickly, then it hangs on
    const a = V[q.i].k,
      h = q.hit >= 0 ? V[q.hit].k : null,
      u = min(1, q.t / 0.09),
      X = a.x + ((h ? h.x : q.X) - a.x) * u,
      Z = a.z + ((h ? h.z : q.Z) - a.z) * u,
      Y0 = a.y + 0.75,
      Y1 = Y0 + ((h ? h.y + 0.8 : 1.1) - Y0) * u;
    q.o.position.set((a.x + X) / 2, (Y0 + Y1) / 2, (a.z + Z) / 2);
    q.o.scale.z = max(0.05, hypot(X - a.x, Y1 - Y0, Z - a.z));
    q.o.lookAt(X, Y1, Z);
  }
}
// What only happens in the Flipper Games and Hide and Seek.
function happen2(e, p, v, L, mine) {
  switch (e.k) {
    case 'hopon': {
      const k = LAND.rides[e.n]?.k;
      snd.crate(L * 0.6);
      if (mine)
        hint(
          {
            lift: 'Slide to jump off early',
            crane: 'Slide to let go',
            zip: 'Slide to let go early',
            snowcat: 'You can throw from up here. Slide to jump off',
          }[k] || '',
        );
      break;
    }
    case 'hopoff':
      snd.boing(L * 0.5);
      break;
    case 'dark':
      snd.board(1);
      snd.cold();
      if (!demo) banner('Lights out!', mine ? 'You see further than they do' : `${NAMES[e.i]} threw the switch`, '#9fe8ff', 2);
      break;
    case 'crawl':
      F.rattle(e.n, 0.8);
      snd.splash(L * 0.4);
      break;
    case 'surface':
      F.rattle(e.n, 1);
      if (mine) buzz(20);
      break;
    case 'creak': {
      const [x, z] = LAND.thin[e.n];
      if (near(x, z) > 0.4) snd.board(near(x, z));
      if (!demo && S.active(s.P[me]) && hypot(s.P[me].x - x, s.P[me].z - z) < 2.6) {
        banner('Thin ice!', 'Keep moving', '#9fe8ff', 0.9);
        buzz(30);
      }
      break;
    }
    case 'crack': {
      const [x, z, R] = LAND.thin[e.n];
      if (near(x, z) > 0.35) snd.crack();
      chunk(x, z, 12, 0.3, 0.8);
      for (let i = 0; i < 16; i++) puff(x + r2() * R * 2, 0.1, z + r2() * R * 2, r2() * 2, 2 + rnd() * 3, r2() * 2, 0.2, 0.6, ICY, 2);
      break;
    }
    case 'plunge':
      splash(e.x, e.z);
      splash(e.x, e.z);
      snd.splash(L);
      if (mine) {
        banner('Brrr!', 'You came up in the nearest hole', '#9fe8ff', 1.8);
        buzz([80, 30, 80]);
      } else pop('Splash!', e.x, 1.6, e.z, '#9fe8ff', 28);
      break;
    case 'swap':
      snd.cock(L * 0.8);
      if (mine) buzz(10);
      break;
    case 'hook': {
      v.rec = 0.8;
      snd.reach(L);
      snd.katana(L * 0.6);
      const o = track3(stand(ropeG, ropeM));
      ropes.push({ o, i: e.i, X: e.X, Z: e.Z, hit: e.hit, t: 0, life: e.hit >= 0 || e.wall ? 0.5 : 0.22 });
      if (e.hit >= 0) {
        snd.catch(L, 1);
        if (mine || e.hit === me) pop('Hooked!', V[e.hit].k.x, 2.2, V[e.hit].k.z, '#ffd83d', 30);
        if (e.hit === me) buzz([40, 20, 60]);
      } else if (e.wall) {
        snd.board(L);
        snowPop(e.X, 1, e.Z, 8, 2.5);
      }
      break;
    }
    case 'sled':
      snd.whoosh?.(L);
      snd.dash(L);
      snowPop(p.x, 0.4, p.z, 14, 3);
      if (mine) hint('Steer into rivals to bowl them over');
      break;
    case 'nogad':
      pop(e.up ? 'Not on a roof' : 'Land first', p.x, p.y + 2.2, p.z, '#fff', 24);
      break;
    case 'lay':
      if (L > 0.4) snd.brick(L * 0.7);
      if (e.w !== 'mine') snowPop(e.x, 0.4, e.z, 14, 3);
      if (mine) hint({ mine: 'Your mine: rivals only see it blink', wallkit: 'It takes five hits', decoy: 'Rivals will go for it' }[e.w]);
      break;
    case 'unlay':
      if (e.how === 'boom') {
        fireball(e.x, e.z, 1.2);
        boom(e.x, e.z, 1.5);
        chunk(e.x, e.z, 10, 0.4, 1);
        snd.boom(L);
        jolt(0.4, e.x, e.z);
        pop('Snap!', e.x, 1.8, e.z, '#9fe8ff', 30);
      } else if (e.how === 'broken') {
        snowPop(e.x, 0.6, e.z, 26, 4);
        snd.brick(L);
        if (e.w === 'decoy') pop('Fake!', e.x, 1.8, e.z, '#fff', 28);
      } else snowPop(e.x, 0.3, e.z, 8, 2);
      break;
    case 'dent':
      snowPop(e.x, 0.7, e.z, 9, 3);
      snd.brick(L * 0.7);
      break;
    case 'yeti':
      if (demo) break;
      snd.rumble(1);
      setTimeout(() => snd.growl(1), 500);
      jolt(0.3, e.x, e.z);
      banner('The Yeti woke up!', 'It sits on golden loot. See the map', '#ffd83d', 2.6);
      break;
    case 'grunt':
      snd.growl(L);
      snowPop(e.x, 1.6, e.z, 8, 3);
      break;
    case 'slam':
      snd.boom(L);
      snd.rumble(L * 0.6);
      jolt(0.8, e.x, e.z);
      for (let i = 0; i < 40; i++) {
        const a = (i / 40) * 6.283;
        puff(e.x + cos(a) * 0.6, 0.15, e.z + sin(a) * 0.6, cos(a) * 9, 1.4 + rnd() * 2, sin(a) * 9, 0.34, 0.5);
      }
      if (L > 0.7) buzz(100);
      break;
    case 'chest':
      if (demo) break;
      if (e.gone) {
        news('The storm took the Yeti’s chest');
        break;
      }
      snd.lead(true);
      confetti(e.x, e.z, 60);
      if (mine) banner('Golden loot!', 'Grab it before they do', '#ffd83d', 2);
      else news(e.i >= 0 ? `${NAMES[e.i]} opened the Yeti’s chest` : 'The Yeti’s chest is open');
      break;
    case 'howl':
      snd.howl(L);
      snowPop(e.x, 0.6, e.z, 24, 4);
      if (mine) {
        focus = null;
        look.yaw = null;
        hudK = '';
        banner('You’re a wolf!', 'Tap Pounce to bite. You can’t win, but you can meddle', '#ffd83d', 2.6);
      } else if (!demo) news(`${NAMES[e.i]} is back as a wolf`);
      break;
    case 'pounce':
      snd.growl(L);
      snd.dash(L * 0.6);
      break;
    case 'dewolf':
      if (mine) banner('Shooed away!', 'You’ll be back in a moment', '#9fe8ff', 1.8);
      hudK = '';
      break;
    case 'showdown':
      if (demo) break;
      snd.horn();
      banner('Showdown!', 'Everybody is on the map now. No more hiding', '#ff8a4c', 2.6);
      break;
    case 'tagged':
      snd.ding();
      snd.squeal(L);
      snowPop(p.x, 0.9, p.z, 22, 4);
      fresh(v);
      if (demo) break;
      labels();
      if (mine) {
        buzz([80, 40, 80]);
        banner('Found you!', 'Now you hunt too', '#ff8a4c', 2.4);
      } else if (e.by === me) banner('Got one!', e.left ? `${e.left} still hiding` : '', '#ffd83d', 1.4);
      else toll(`${NAMES[e.i]} was found`, e.left ? `${e.left} still hiding` : '');
      hudK = '';
      break;
  }
}
function gunfire(e, p, v, L) {
  if (e.i === me) climb(S.WEAPONS[e.w], p);
  const ux = sin(p.yaw),
    uz = cos(p.yaw),
    w = e.w,
    q = Q.MUZZLE[w] || 0.9,
    X = p.x + ux * (0.4 + q),
    Z = p.z + uz * (0.4 + q);
  if (w === 'shotgun') {
    v.rec = 1;
    v.fl = 0.06;
    snd.shotgun(L);
    jolt(0.32, p.x, p.z);
    if (e.i === me) buzz(40);
    setTimeout(() => bit('shellr', p.x, 1, p.z, uz * 2 + r2(), 3.5, -ux * 2 + r2(), 1.6), 260);
    for (let i = 0; i < 9; i++) puff(X, 0.75, Z, ux * 3 + r2() * 2, 1 + rnd(), uz * 3 + r2() * 2, 0.32, 0.45, SMOKE[2], 0);
  } else if (w === 'minigun') {
    v.rec = 0.4;
    v.fl = 0.035;
    v.spinB = 30;
    snd.minigun(L);
    jolt(0.04, p.x, p.z);
    if (rnd() < 0.45) bit('casing', p.x + ux * 0.3, 0.8, p.z + uz * 0.3, uz * 3 + r2(), 3 + rnd() * 2, -ux * 3 + r2(), 1.1);
  } else if (w === 'rifle' || w === 'smg') {
    v.rec = w === 'smg' ? 0.3 : 0.5;
    v.fl = 0.035;
    snd[w](L);
    jolt(0.03, p.x, p.z);
    if (rnd() < 0.5) bit('casing', p.x + ux * 0.3, 0.8, p.z + uz * 0.3, uz * 3 + r2(), 3 + rnd() * 2, -ux * 3 + r2(), 1.1);
  } else if (w === 'sniper') {
    v.rec = 1.2;
    v.fl = 0.06;
    snd.sniper(L);
    jolt(0.22, p.x, p.z);
    for (let i = 0; i < 6; i++) puff(X, 0.75, Z, ux * 4 + r2() * 2, 0.6 + rnd(), uz * 4 + r2() * 2, 0.3, 0.5, SMOKE[2], 0);
  } else if (w === 'bazooka') {
    v.rec = 1.2;
    snd.bazooka(L);
    jolt(0.25, p.x, p.z);
    for (let i = 0; i < 22; i++)
      puff(
        p.x - ux * 0.7,
        1,
        p.z - uz * 0.7,
        -ux * (3 + rnd() * 6) + r2() * 2,
        r2() * 2 + 1,
        -uz * (3 + rnd() * 6) + r2() * 2,
        0.4,
        0.5,
        i % 3 ? SMOKE[2] : FIRE[i % 4],
        0,
      );
  } else if (w === 'grenade') {
    v.th = 0;
    snd.grenade(L);
  } else if (w === 'flame') {
    snd.flame(L);
    for (let i = 0; i < 3; i++) {
      const q = 6 + rnd() * 4,
        a = p.yaw + r2() * 0.45;
      puff(X, 0.72, Z, sin(a) * q, 0.4 + rnd() * 1.2, cos(a) * q, 0.22 + rnd() * 0.55, 0.26 + rnd() * 0.2, s.uv ? FIRE[(rnd() * 4) | 0] : ICY, -1);
    }
  } else if (w === 'saw') {
    v.rec = 0.15 + rnd() * 0.2;
    snd.saw(L, e.any);
    if (e.any) {
      if (s.uv) gore(X - ux * 0.2, 0.8, Z - uz * 0.2, 2, 0.8);
      jolt(0.12, p.x, p.z);
    } else if (rnd() < 0.3) puff(p.x, 1, p.z, r2(), 1, r2(), 0.2, 0.4, SMOKE[2], 0);
  } else if (w === 'harpoon') {
    v.rec = 0.8;
  } else if (w === 'crossbow') {
    v.rec = 0.6;
    snd.reach(L);
    snd.katana(L * 0.5);
  } else if (w === 'katana' || w === 'mackerel') {
    v.sw = 0;
    v.th = 0;
    w === 'katana' ? snd.katana(L) : e.any ? snd.squish(L) : snd.throw(L);
  }
}
let nowT = 0;
const now0 = () => nowT;
// ---- replays and the podium ---------------------------------------------------------------------------
const rec = Show.recorder();
let rep = null, // the clip being shown: { ko, u, then: what comes after it }
  pod = null, // the podium: { t, L: who stands where, C: what is said }
  mineKo = null,
  replayT = 0,
  prizes = null;
const BUSY = new Set(['kill', 'freeze', 'burst', 'iced', 'arrive', 'dropin', 'climb', 'dig', 'emerge', 'hurt', 'hit', 'fire', 'throw', 'boom']);
const say2 = (a = '', b = '') => {
  $('shT').textContent = a;
  $('shS').textContent = b;
  $('show').hidden = !a;
  document.body.classList.toggle('showing', !!a);
};
function startReplay(ko, then) {
  rep = { ko, u: 0, then, R: Show.then(ko, 0, s) };
  V.forEach(v => {
    dress(v);
    fresh(v);
    v.lx = v.lz = v.ax = v.az = v.fx = v.fz = 0;
  });
  shots.forEach(m => drop3(m));
  shots.clear();
  pops.forEach(p => p.d.remove());
  pops = [];
  $('banner').className = $('toll').className = '';
  const n = i => (i === me ? 'you' : NAMES[i]);
  film(ko.i, ko.by, ko.how);
  say2(then ? 'The last knockout' : 'Replay', `${ko.by === me ? 'You' : NAMES[ko.by]} got ${n(ko.i)}`);
}
function endReplay() {
  const { then } = rep;
  rep = null;
  Clip.stop();
  say2();
  V.forEach((v, i) => {
    const p = s.P[i];
    v.die = v.k.doll = v.k.up = null;
    dress(v);
    fresh(v);
    if (p.out || p.dead) {
      v.k.show(false);
      v.blob.visible = false;
    }
    v.px = p.x;
    v.pz = p.z;
  });
  shots.forEach(m => drop3(m));
  shots.clear();
  C.x = s.P[focusOn()].x;
  C.z = s.P[focusOn()].z;
  look.yaw = null;
  hudK = '';
  then?.();
}
function startPodium() {
  prizes = Prize.awards(tale, NAMES);
  const L = Show.places(s, s.won).filter(i => i !== undefined),
    w = L[0];
  pod = {
    t: 0,
    n: -1,
    L,
    C: [
      [
        s.pairs && L[3] !== undefined ? `${NAMES[w]} and ${NAMES[L[3]]}` : NAMES[w],
        w === me || L[3] === me ? 'win the Games!' : 'win' + (s.pairs ? '' : 's') + ' the Games!',
      ],
      ...prizes.map(t => t.split(/: (.*)/s).slice(0, 2)),
    ],
  };
  Show.podium(true);
  V.forEach((v, i) => {
    v.die = v.k.doll = v.k.up = null;
    dress(v);
    fresh(v);
    v.tag.visible = v.blob.visible = false;
    if (!L.includes(i)) v.k.show(false);
  });
  $('banner').className = $('toll').className = '';
  snd.win();
}
function podiumTick(t, dt) {
  // Gary and Linda finish their sentence before the awards are read out
  if (pod.n === 0 && pod.t + dt >= 2.7 && Comic.busy() && (pod.held = (pod.held || 0) + dt) < 6) pod.t -= dt;
  pod.t += dt;
  const n = Math.floor(pod.t / 2.7);
  if (n !== pod.n) {
    pod.n = n;
    if (!pod.C[n]) return endPodium();
    say2(...pod.C[n]);
    if (n) {
      snd.ding();
      Comic.hush();
      Show.speak(pod.C[n].join(': '), audio.mute || !Comic.voiced());
      duck(2.4);
    }
    pod.L.forEach((i, k) => V[i].k.emote(1 + ((n * 3 + k * 2 + i) % 7), 0));
    confetti(0, 0.5, 40);
  }
  V.forEach((v, i) => {
    const at = pod.L.indexOf(i),
      k = v.k;
    v.tag.visible = v.blob.visible = v.arcC.visible = v.arcT.visible = false;
    v.hand.visible =
      v.block.visible =
      v.waist.visible =
      v.lumps.visible =
      v.ball.visible =
      v.bubble.visible =
      v.swish.visible =
      v.sled.visible =
        false;
    if (v.crown) v.crown.visible = false;
    if (at < 0) return;
    const [x, y, z] = Show.step(at === 3 ? 0 : at),
      two = pod.L[3] !== undefined && (at === 0 || at === 3);
    k.x = x + (two ? (at ? 0.45 : -0.45) : 0);
    k.z = z;
    k.y = Show.HIGH + y + 0.05;
    k.scared = 0;
    k.floating = false;
    k.look = null;
    k.pose(t, dt);
    if (!at) {
      v.crown ||= track3(stand(crownG, crownM, { cast: true }));
      v.crown.visible = true;
      v.crown.position.set(k.x, k.y + 2.35 + 0.06 * sin(t * 3), k.z);
      v.crown.rotation.y = t * 2;
    }
  });
}
function endPodium() {
  if (!pod) return;
  pod = null;
  Show.podium(false);
  Show.quiet();
  say2();
  V.forEach(v => {
    v.k.show(false);
    if (v.crown) v.crown.visible = false;
  });
  results();
}
function stopShow() {
  rep = pod = mineKo = null;
  replayT = 0;
  Show.podium(false);
  Show.quiet();
  rec.clear();
  say2();
  ropes.splice(0).forEach(q => drop3(q.o));
}
const skipShow = () => (rep ? (endReplay(), true) : pod ? (endPodium(), true) : false);
function showCam() {
  const tall = innerWidth < innerHeight;
  if (rep) view.track = Show.watch(rep.ko, rep.R.P, tall);
  else if (pod) view.track = Show.podiumCam(pod.t, tall);
  else return false;
  view.fovR = tall ? 56 : 42;
  if (pod) view.sunAt = [0, Show.HIGH, 0];
  return true;
}
// After a match: the last knockout once more, then the podium, then the numbers.
function curtain() {
  const ko = !s.seek && !s.fin && rec.get(); // the finish camera may have shown it already
  if (calm) return results();
  if (s.seek) return results();
  ko && s.t - ko.t < 12 ? startReplay(ko, startPodium) : startPodium();
}
let dropAt = null,
  hintT = 0;
const seenHint = {};
// A line of help the first couple of times something new happens.
function hint(t) {
  if (demo || (seenHint[t] = (seenHint[t] || +(save('h' + t.length) || 0)) + 1) > 2) return;
  save('h' + t.length, seenHint[t]);
  if (!t) return;
  $('tip').textContent = t;
  hintT = 4;
}
const flat = v => {
  v.k.show(false);
  v.blob.visible = false;
};
const GEARSAY = {
    cloak: 'Hold still and nobody can see you',
    goggles: 'See hidden rivals for a while',
    scout: 'Rivals show on your map',
    crossbow: 'Reaches further than you can see',
    harpoon: 'Reel in a rival, or pull yourself to a wall',
    rifle: 'Good at any distance. Tap Aim to look down the sights',
    smg: 'Up close it empties fast and hurts',
    sniper: 'One long shot. Aim for the head',
    mine: 'Tap Mine to leave it behind you',
    wallkit: 'Tap Wall for instant cover',
    decoy: 'Tap Decoy to leave a fake you',
    sled: 'Tap Sled and hold on',
    speed: 'Off you go',
    mackerel: 'Sends them flying',
    pouch: 'Hold three snowballs',
    boots: 'You run faster',
    vest: 'Hits hurt less',
    cocoa: 'Warmed right up',
  },
  nth = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
const paints = new WeakMap(),
  dress = v =>
    v.k.p.all.forEach(m => {
      const q = paints.get(m);
      if (q) m.mat = q;
    });
let down = [],
  two = false, // the last two have been announced
  tollT = 0;
function toll(a, b) {
  if ($('banner').className) return; // one set of big words at a time
  const d = $('toll');
  d.innerHTML = '';
  const x = document.createElement('b'),
    y = document.createElement('span');
  x.textContent = a;
  y.textContent = b;
  d.append(x, y);
  d.className = '';
  void d.offsetWidth;
  d.className = 'go';
  busyT = max(busyT, nowT + 2);
  clearTimeout(tollT);
  tollT = setTimeout(() => {
    d.className = '';
  }, 2200);
}
// Everyone knocked out since last time, up among the stars.
const FACE = c =>
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 64c0-34 6-58 24-58s24 24 24 58z" fill="#1d2430"/><path d="M15 64c0-22 2-34 8-36 4-1 6 2 9 2s5-3 9-2c6 2 8 14 8 36z" fill="#f4f1ea"/><path d="M12 47c12 7 28 7 40 0v9c-12 7-28 7-40 0z" fill="${c}"/><path d="M19 30l7 6m0-6l-7 6M38 30l7 6m0-6l-7 6" stroke="#1d2430" stroke-width="3.2" stroke-linecap="round"/><path d="M27 37h10l-5 7z" fill="#ff9a3d"/></svg>`;
let skyT = 0;
function fallenSky() {
  if (demo || !solo() || s.over || !down.length) return;
  const L = down.splice(0),
    d = $('sky');
  d.replaceChildren(
    Object.assign(document.createElement('h3'), { textContent: 'The fallen' }),
    ...L.slice(-8).map(i => {
      const c = document.createElement('div');
      c.innerHTML = FACE(tint(i));
      const n = document.createElement('span');
      n.textContent = NAMES[i];
      c.append(n);
      return c;
    }),
  );
  skyT = nowT + 4.6;
  d.className = '';
  void d.offsetWidth;
  d.className = 'go';
}
function scored(e, combo) {
  if (e.by !== me || demo) return;
  if (combo > 1) {
    banner((s.uv ? COMBOU : COMBO)[min(5, combo)], '', '#ffd83d', 1);
    snd.ko(combo);
  } else snd.ko(0);
}
// What the booth makes of a knockout, and what the one who did it has to say
function comment(how, e) {
  if (demo) return;
  const kind = how[0] === 'x' ? how : how === 'shatter' ? 'shatter' : how,
    near1 = e.i === me || e.by === me || how[0] === 'x';
  const k = Comic.notice(Comic.kindOf(kind) ? kind : 'kick', e.by, e.i);
  setTimeout(() => s && !demo && gag(k, near1 && !Comic.busy()), how[0] === 'x' ? 500 : 250);
  if (e.by >= 0 && e.by !== e.i) quip(e.by, 'mean', e.i === me ? 0.8 : 0.35);
}
function taunt(i) {
  const v = V[i];
  if (!v || (i === me && !demo) || rnd() > 0.45) return;
  setTimeout(() => {
    if (V[i] === v && s.P[i].kills && S.active(s.P[i]) && !v.die) v.k.emote(pick([0, 2]), v.k.yaw);
  }, 250);
}
const was2 = e => e.was;
// Some ultra violence deaths borrow the shared ones in deaths.js: torn in half, blown to bits, beheaded, or taken by something in the sea.
const loud = L => ({
  boing: () => snd.boing(L),
  chomp: () => snd.slice(L),
  blast: () => snd.boom(L * 0.7),
  thud: () => snd.bowl(L),
  power: () => snd.squeal(L * 0.6),
  crack: () => snd.shatter(L * 0.6),
  beast: () => snd.splash(L),
  splash: () => snd.splash(L),
  squeak: () => snd.squeal(L * 0.7),
  burp: () => snd.squish(L),
});
function gruesome(e, v, L) {
  const k = v.k,
    l = hypot(e.kx, e.kz) || 1,
    ux = e.kx / l,
    uz = e.kz / l,
    S1 = loud(L),
    hide = how => {
      v.blob.visible = false;
      v.die = { how, t: 0, x: e.x, z: e.z };
    },
    pose = () => {
      k.x = e.x;
      k.z = e.z;
      k.scared = 1;
      k.pose(0, 0.001);
    };
  if (was2(e)) return false;
  if (e.how === 'blast' && rnd() < 0.6) {
    pose();
    charred(v);
    gib(k, 1.25, { v: [ux * 3, 1.5, uz * 3] });
    snd.squeal(L);
    jolt(0.4, e.x, e.z);
    pop(pick(['Confetti!', 'Everywhere!', 'Kersplat!']), e.x, 2.3, e.z, '#ff6a5a', 34);
    hide('gone');
    return true;
  }
  if (e.how === 'wolf') {
    // one wolf gets each end
    pose();
    flyHat(v, ux, uz);
    ripHalf(k, [ux * 3 + r2(), uz * 3 + r2()], S1);
    bones(e.x, 0.8, e.z, 4, 0.8);
    pop(pick(['Chomp!', 'Tug of war!', 'Good boy!']), e.x, 2.3, e.z, '#ff6a5a', 34);
    hide('gone');
    return true;
  }
  if (e.how === 'spout') {
    // straight up on a jet of water, and away
    pose();
    hide('launch');
    Object.assign(v.die, { y: 0.4, vx: r2() * 3, vy: 14, vz: r2() * 3 });
    snd.squeal(L);
    pop(pick(['Whale hello!', 'Up you go!', 'Sneezed!']), e.x, 2.6, e.z, '#9fe8ff', 34);
    return true;
  }
  if (e.how === 'slice' && rnd() < 0.5) {
    pose();
    flyHat(v, ux, uz);
    ripHalf(k, [ux * 3 + r2(), uz * 3 + r2()], S1);
    pop(pick(['Halfsies!', 'Two for one!', 'Split!']), e.x, 2.3, e.z, '#ff6a5a', 34);
    hide('gone');
    return true;
  }
  if (e.how === 'sea' && !S.MAPS[s.map].reach) {
    const a = atan2(e.z, e.x),
      R = S.rim(s, e.x, e.z),
      f = pick(canSnap() ? ['squid', 'snap', 'spike', 'pop'] : ['squid', 'spike', 'pop']);
    k.show(true);
    k.big = k.bigTo = 1;
    k.x = cos(a) * R;
    k.z = sin(a) * R;
    k.y = 0;
    v.blob.visible = false;
    v.die = { how: 'fate', t: 0, x: k.x, z: k.z, f: { k, vx: cos(a) * 3, vz: sin(a) * 3, vy: 1.5, t: 0, fate: f, s: (rnd() * 97) | 0, snd: S1 } };
    return true;
  }
  return false;
}
function death(e, p, v, L, mine) {
  const k = v.k,
    y = p.y;
  v.ring.visible = v.bar.visible = v.arcT.visible = v.arcC.visible = false;
  if (s.uv || e.how === 'sea' || e.how === 'flat' || e.how[0] === 'x' || (solo() && !was2(e))) feed(e.how, e.i, e.by);
  scored(e, e.combo);
  if (e.by >= 0) taunt(e.by);
  if (!was2(e) || e.how[0] === 'x') comment(e.how, e);
  if (mine) buzz([90, 40, 140]);
  if (mine) filmMe(e, e.how);
  if (e.how[0] === 'x') return executed(e, v, L);
  if (s.uv && gruesome(e, v, L)) return;
  if (e.how !== 'sea') flyHat(v, e.kx * 0.1, e.kz * 0.1);
  if (e.how === 'sea') {
    v.die = { how: 'sea', t: 0, x: e.x, z: e.z };
    return;
  }
  const l = hypot(e.kx, e.kz) || 1,
    ux = e.kx / l,
    uz = e.kz / l,
    d = (v.die = { how: e.how, how0: e.how, t: 0, x: e.x, y, z: e.z, vx: ux * 5, vz: uz * 5, vy: 5, yaw: p.yaw, hx: 0, hy: 0, hz: 0 });
  k.scared = 1;
  if (e.how !== 'burn' && e.how !== 'cold') {
    feathers(e.x, 1, e.z, 14);
    if (s.uv) mark(e.x + ux * 0.5, e.z + uz * 0.5, 1.7 + rnd() * 0.8);
  }
  if (e.how === 'flat') {
    d.vx = d.vz = d.vy = 0;
    k.scared = 0;
    snd.squish(L);
    snd.squeal(L);
    jolt(0.4, e.x, e.z);
    if (s.uv) gore(e.x, 0.3, e.z, 34, 1);
    if (was2(e)) chunk(e.x, e.z, 18, 0.5, 1.2);
    pop(pick(['Pancaked!', 'Resurfaced!', 'Flattened!']), e.x, 1.6, e.z, '#ffd83d', 34);
  } else if (e.how === 'shatter') {
    k.show(false);
    v.blob.visible = false;
    chunk(e.x, e.z, 22, 0.9, 1.3);
    bones(e.x, 0.9, e.z, 5, 0.8);
    gore(e.x, 0.9, e.z, 26, 0.8);
    bit('drum', e.x, 1, e.z, r2() * 5, 6, r2() * 5, 3.5);
    bit('boots', e.x, 0.1, e.z, 0, 0, 0, 5).flat = true;
    snd.shatter(L);
    jolt(0.4, e.x, e.z);
    pop('Shattered!', e.x, 2.2, e.z, '#9fe8ff', 36);
  } else if (e.how === 'blast') {
    d.vx = ux * (3 + rnd() * 3);
    d.vz = uz * (3 + rnd() * 3);
    d.vy = 11 + rnd() * 3;
    charred(v);
    gore(e.x, 0.9, e.z, 30, 1.1);
    if (rnd() < 0.5) bit('boots', e.x, 0.1, e.z, 0, 0, 0, 6).flat = true;
    bones(e.x, 1, e.z, 3, 1);
    snd.squeal(L);
  } else if (e.how === 'slice') {
    d.vy = 0;
    d.hvx = r2() * 2;
    d.hvy = 7.5 + rnd() * 2;
    d.hvz = r2() * 2;
    d.side = rnd() < 0.5 ? 1 : -1;
    gore(e.x, 1.1, e.z, 34, 0.9);
    snd.slice(L);
    pop(pick(['Off the top!', 'Sliced!', 'Heads up!']), e.x, 2.3, e.z, '#ff6a5a', 32);
  } else if (e.how === 'cold') {
    d.vx = d.vz = d.vy = 0;
    snd.squeal(L * 0.6);
  } else if (e.how === 'burn') {
    d.vy = 0;
    charred(v);
    snd.squeal(L);
    d.a = p.yaw;
  } else {
    d.vx = ux * 8;
    d.vz = uz * 8;
    d.vy = 5.5;
    if (s.uv && !was2(e) && rnd() < 0.35) {
      k.x = e.x;
      k.z = e.z;
      k.pose(0, 0.001);
      tearOff(k, [ux * 2.5, uz * 2.5], loud(L));
    }
    gore(e.x, 0.9, e.z, 36, 1);
    bones(e.x, 0.9, e.z, 2, 0.7);
    snd.squeal(L);
    pop(pick(['Splat!', 'Blam!', 'Rekt!']), e.x, 2.1, e.z, '#ff6a5a', 32);
  }
  if (!['flat', 'shatter', 'slice', 'cold', 'burn', 'stand', 'gone', 'sea'].includes(v.die.how) && !k.hidden) {
    const R = k.fall([d.vx * 0.55, 0, d.vz * 0.55], under());
    if (R) {
      R.push(d.vx * 0.6, d.how === 'blast' ? d.vy * 0.9 : 3.4, d.vz * 0.6, 0.75, r2() * 1.2);
      R.hard = 0;
    }
  }
}
// ---- silly ways to go ----------------------------------------------------------------
// The ground for a body that has just been knocked out: the ice and its edge, or the floors of the big maps, and every snow wall
const under = () => {
  const L = [],
    big = solo(),
    ok = (x, z) => big || S.onIce(s, x, z);
  for (const c of s.C) if (c.h > 0) L.push(box(c.x, c.z, 0.4, 0.42, -1, c.h * 0.42, c.a));
  for (const w of s.wall) if (w.hu) L.push(box(w.x, w.z, w.hu, w.hw, w.y0 ?? -1, w.y1 ?? 3, w.a || 0));
  for (const c of s.T) if (c.length > 2 && c[2] > 0) L.push(drum(c[0], c[1], c[2], -1, 1.2));
  return { h: (x, z, y) => (ok(x, z) && y > -0.3 ? (big ? floorAt(LAND, x, z, y + 0.4) : 0) : -9), sea: -0.42, wet: (x, z) => !ok(x, z), ice: () => !big, solids: L };
};
// Off its feet for real. It ends as the old one did, in the snow or in the sea
function tumbled(v, d, dt, t) {
  const k = v.k,
    R = k.tumble(t, dt);
  d.x = k.x;
  d.z = k.z;
  d.y = k.y;
  if (R.hard > 2.2) {
    if (!d.down) snd.bowl(near(d.x, d.z) * 0.6);
    if (R.y < 1.2) mark(d.x, d.z, d.down ? 0.6 : 1.2, d.how === 'blast' ? Q.scorchM : undefined, 7);
    for (let i = 0; i < 10; i++) puff(d.x + r2() * 0.6, 0.1 + d.y * 0.6, d.z + r2() * 0.6, r2() * 3, 0.8 + rnd() * 2, r2() * 3, 0.2, 0.6);
    d.down ||= d.t;
    R.hard = 0;
  }
  if (d.how === 'blast' && !d.down && rnd() < dt * 50) puff(d.x, d.y + 0.4, d.z, 0, 1, 0, 0.4, 0.6, SMOKE[(rnd() * 3) | 0], -1);
  if (R.y < -0.35 && !d.wet) {
    d.wet = d.t;
    splash(d.x, d.z);
    snd.splash(near(d.x, d.z));
  }
  const left = d.wet ? d.wet + 0.9 - d.t : 3.6 - d.t;
  if (left < 0) {
    k.doll = null;
    k.show(false);
    v.blob.visible = false;
    snowPop(d.x, max(0, d.y), d.z, 8, 2);
    return;
  }
  v.blob.visible = d.y > -0.2;
  v.blob.position.x = d.x;
  v.blob.position.z = d.z;
}
function dying(v, dt, t) {
  const d = v.die,
    k = v.k,
    p = k.p;
  d.t += dt;
  const gone = () => {
    k.show(false);
    v.blob.visible = false;
  };
  if (d.how === 'gone') return gone();
  if (d.how === 'fate') {
    if (!d.end && !fateTick(d.f, dt, t)) d.end = 1;
    if (d.end) gone();
    return;
  }
  if (k.hidden) return;
  const on = () => solo() || hypot(d.x, d.z) < S.rim(s, d.x, d.z) - 0.1;
  if (d.how === 'sea') {
    const u = d.t;
    if (u > 2.4) return gone();
    k.floating = true;
    k.x = d.x;
    k.z = d.z;
    k.y = u < 0.5 ? -1.7 : -1 + 0.1 * sin(t * 5) - max(0, u - 1.7) * 1.6;
    k.pose(t, dt);
    v.blob.visible = false;
    if (u > 1.7) {
      k.floating = false;
    }
    return;
  }
  k.floating = false;
  if (k.doll) return tumbled(v, d, dt, t);
  const fly = () => {
    d.vy -= 15 * dt;
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    d.z += d.vz * dt;
    if (d.y < -0.5 && !on()) {
      splash(d.x, d.z);
      snd.splash(near(d.x, d.z));
      gone();
    }
    return d.y <= 0 && on() && d.vy < 0;
  };
  if (d.how === 'flat') {
    k.x = d.x;
    k.z = d.z;
    k.y = 0;
    k.pose(t, 0.0001);
    const u = min(1, d.t * 9),
      w = d.t > 1.9 ? max(0, 1 - (d.t - 1.9) * 2) : 1;
    p.tilt.scale.set(1 + 0.7 * u, max(0.07, 1 - u * 0.95), 1 + 0.7 * u);
    p.g.scale.setScalar(max(0.01, w));
    if (d.t > 2.4) gone();
  } else if (d.how === 'blast') {
    // up, over, and planted beak first with the feet still going
    if (!d.stuck) {
      if (rnd() < dt * 50) puff(d.x, d.y + 0.7, d.z, 0, 1, 0, 0.4, 0.6, SMOKE[(rnd() * 3) | 0], -1);
      if (fly()) {
        d.stuck = d.t;
        d.y = 0;
        snowPop(d.x, 0.2, d.z, 24, 4);
        snd.bowl(near(d.x, d.z));
        mark(d.x, d.z, 1.1, Q.scorchM, 5);
      }
    }
    k.x = d.x;
    k.z = d.z;
    k.y = max(0, d.y);
    k.yaw = d.yaw;
    k.scared = 1;
    k.pose(t, dt);
    if (d.stuck) {
      p.tilt.rotation.set(PI + 0.16 * sin(t * 15) * max(0, 1 - (d.t - d.stuck) * 0.5), 0, 0.14 * sin(t * 11));
      p.tilt.position.set(0, 0.98 - max(0, d.t - d.stuck - 1.7) * 1.5, 0);
      if (d.t - d.stuck > 2.4) gone();
    } else {
      p.tilt.rotation.x = d.t * 13;
      p.tilt.position.y = 0.6 - 0.6 * cos(d.t * 13);
    }
  } else if (d.how === 'slice') {
    // the head goes one way, the rest runs about for a bit
    const run = min(1, max(0, 1.7 - d.t) * 4),
      flop = ease(clamp((d.t - 1.65) / 0.3));
    d.yaw += dt * 5.5 * d.side * run;
    d.x += sin(d.yaw) * 3.3 * run * dt;
    d.z += cos(d.yaw) * 3.3 * run * dt;
    if (!on()) {
      splash(d.x, d.z);
      gone();
      return;
    }
    k.x = d.x;
    k.z = d.z;
    k.y = abs(sin(d.t * 17)) * 0.13 * run;
    k.yaw = d.yaw;
    k.scared = 1;
    k.pose(t, dt);
    p.tilt.rotation.x += flop * 1.5;
    p.tilt.rotation.z += sin(d.t * 17) * 0.25 * run;
    p.tilt.position.y += flop * 0.3;
    if (d.t < 1.9 && rnd() < dt * 60)
      puff(d.x, 1.05 * (1 - flop * 0.7), d.z, r2() * 1.6, 2.6 + rnd() * 2.4 * (1.9 - d.t), r2() * 1.6, 0.13 + rnd() * 0.12, 0.7, RED, 10);
    if (rnd() < dt * 4) mark(d.x, d.z, 0.5 + rnd() * 0.5);
    d.hvy -= 15 * dt;
    d.hx += d.hvx * dt;
    d.hy += d.hvy * dt;
    d.hz += d.hvz * dt;
    if (d.hy < -0.72) {
      d.hy = -0.72;
      d.hvy = d.hvy < -2 ? -d.hvy * 0.5 : 0;
      d.hvx *= 0.7;
      d.hvz *= 0.7;
    }
    if (!d.H) {
      d.H = [d.x, d.z];
    }
    const wx = d.H[0] + d.hx - d.x,
      wz = d.H[1] + d.hz - d.z,
      a = -d.yaw;
    p.tilt.updateMatrix();
    const loc = v3.set(wx * cos(a) + wz * sin(a), 0.925 + d.hy - k.y, -wx * sin(a) + wz * cos(a));
    p.head.position.copy(loc.applyMatrix4(p.tilt.matrix.clone().invert()));
    p.head.rotation.set(d.t * 7 * min(1, max(0, d.hvy ? 1 : 0.0)), d.t * 2, 0);
    if (d.t > 3.4) gone();
  } else if (d.how === 'cold') {
    // the storm: shivers, sets solid, tips over, and breaks
    const u = d.t,
      once = (n, at) => !d[n] && u >= at && (d[n] = 1);
    k.x = d.x;
    k.z = d.z;
    k.y = 0;
    k.scared = 1;
    k.pose(u < 0.75 ? t : 6 + v.i, u < 0.75 ? dt : 0.0001);
    if (u < 0.75) {
      p.g.position.x += r2() * 0.09;
      p.g.position.z += r2() * 0.09;
      p.fl[0].rotation.set(-0.9, 0.7, 0.1);
      p.fl[1].rotation.set(-0.9, -0.7, -0.1);
      if (rnd() < dt * 26) puff(d.x + r2() * 0.3, 1.25, d.z + r2() * 0.3, r2(), 0.8, r2(), 0.22, 0.6, ICY, -0.5);
    }
    if (once('set', 0.75)) {
      snd.freeze(near(d.x, d.z));
      snowPop(d.x, 0.9, d.z, 26, 3);
    }
    d.block = u >= 0.75;
    if (u >= 0.75) v.block.scale.setScalar(1 + 0.25 * max(0, 1 - (u - 0.75) * 6));
    const f = clamp((u - 1.25) / 0.6);
    p.g.rotation.x = 1.5 * f * f;
    if (once('end', 1.85)) {
      p.g.rotation.x = 0;
      gone();
      chunk(d.x, d.z + 0.7, 24, 0.4, 1.2);
      chunk(d.x, d.z + 0.2, 12, 0.3, 0.8);
      if (s.uv) {
        bones(d.x, 0.4, d.z + 0.6, 4, 0.8);
        gore(d.x, 0.4, d.z + 0.6, 20, 0.7);
        bit('drum', d.x, 0.5, d.z + 0.5, r2() * 3, 4, r2() * 3, 3.5);
      }
      feathers(d.x, 0.5, d.z + 0.6, 12);
      snd.shatter(near(d.x, d.z));
      jolt(0.35, d.x, d.z);
      pop(pick(['Popsicle!', 'Brrr-oken!', 'Freezer burn!']), d.x, 1.9, d.z, '#9fe8ff', 34);
      return;
    }
  } else if (d.how === 'rocket') {
    // straight up, holding on to somebody else's rocket, and then the fireworks
    d.vy += (17 - d.vy) * min(1, dt * 5);
    d.y += d.vy * dt;
    k.x = d.x + sin(d.t * 22) * 0.12;
    k.z = d.z + cos(d.t * 19) * 0.12;
    k.y = d.y;
    k.yaw += dt * 12;
    k.scared = 1;
    k.pose(t, dt);
    for (let i = 0; i < 3; i++)
      puff(
        d.x + r2() * 0.3,
        d.y - 0.2 - rnd() * 0.5,
        d.z + r2() * 0.3,
        r2() * 2,
        -5 - rnd() * 4,
        r2() * 2,
        0.35,
        0.6,
        i ? FIRE[(rnd() * 4) | 0] : SMOKE[2],
        0,
      );
    if (d.t > 0.72) {
      if (s.uv) gib(k, 1.3, { v: [0, 1, 0] });
      gone();
      for (let i = 0; i < 70; i++) {
        const a = rnd() * 6.283,
          b = r2() * PI,
          q = 7 + rnd() * 5;
        puff(
          d.x,
          d.y + 0.6,
          d.z,
          cos(a) * cos(b) * q,
          sin(b) * q + 2,
          sin(a) * cos(b) * q,
          0.2 + rnd() * 0.2,
          0.9,
          [GOLD, FIRE[2], ICY, RED][i % 4],
          4,
        );
      }
      fireball(d.x, d.z, 0.8);
      snd.boom(1);
      feathers(d.x, d.y + 0.5, d.z, 26);
      jolt(0.5, d.x, d.z);
      d.top = d.y;
      d.how = 'gone';
      return;
    }
  } else if (d.how === 'launch') {
    // nobody gets hurt without ultra violence. They just leave, quickly
    d.vy -= 9 * dt;
    d.x += d.vx * dt;
    d.z += d.vz * dt;
    d.y += d.vy * dt;
    k.x = d.x;
    k.z = d.z;
    k.y = d.y;
    k.scared = 1;
    k.pose(t, dt);
    p.tilt.rotation.x = d.t * 15;
    p.tilt.position.y = 0.6 - 0.6 * cos(d.t * 15);
    p.g.scale.setScalar(max(0.05, 1 - d.t * 0.75));
    if (rnd() < dt * 40) puff(d.x, d.y + 0.6, d.z, 0, 0, 0, 0.25, 0.5, ICY, 0);
    if (d.t > 1.2) {
      gone();
      for (let i = 0; i < 12; i++) puff(d.x, d.y + 0.5, d.z, r2() * 5, r2() * 5, r2() * 5, 0.16, 0.5, GOLD, 0);
      snd.ding();
      return;
    }
  } else if (d.how === 'ash') {
    // stands there, black and smoking, and then thinks about what happened
    k.x = d.x;
    k.z = d.z;
    k.y = 0;
    k.scared = 0.4;
    k.pose(3, 0.0001);
    if (rnd() < dt * 40) puff(d.x + r2() * 0.5, 0.6 + rnd(), d.z + r2() * 0.5, r2() * 0.4, 1.3, r2() * 0.4, 0.3, 0.8, SMOKE[(rnd() * 3) | 0], -1);
    const u = clamp((d.t - 0.6) / 0.35);
    p.tilt.scale.set(1 + 0.3 * u, 1 - 0.9 * u, 1 + 0.3 * u);
    if (d.t > 0.95) {
      gone();
      bones(d.x, 0.3, d.z, 6, 0.5);
      for (let i = 0; i < 30; i++) puff(d.x, 0.2, d.z, r2() * 5, rnd() * 2, r2() * 5, 0.4, 0.8, SMOKE[i % 3], 0);
      const b = bit('roast', d.x, 0.3, d.z, 0, 3.2, 0, 4.2);
      b.flat = true;
      b.rx = b.rz = 0;
      b.low = 0.01;
      b.o.rotation.set(0, 0, 0);
      b.steam = true;
      snd.ding();
      pop(pick(['From frozen!', 'Extra crispy!', 'Dinner’s ready!']), d.x, 1.9, d.z, '#ffd83d', 30);
      return;
    }
  } else if (d.how === 'stand') {
    // the head has left. The rest has not been told
    k.x = d.x;
    k.z = d.z;
    k.y = 0;
    k.scared = d.t < 1 ? 1 : 0;
    k.pose(t, dt);
    const f = clamp((d.t - 1.35) / 0.4);
    p.tilt.rotation.x = -1.5 * f * f + sin(d.t * 9) * 0.12 * (1 - f);
    p.tilt.position.y = 0.35 * f;
    if (s.uv && d.t < 1.7 && rnd() < dt * 70)
      puff(d.x, 1.02 * (1 - f * 0.7), d.z, r2() * 1.4, 2.6 + rnd() * 2.6, r2() * 1.4, 0.13 + rnd() * 0.12, 0.7, RED, 10);
    if (!d.thud && f >= 1) {
      d.thud = 1;
      snd.bowl(near(d.x, d.z) * 0.6);
      if (s.uv) mark(d.x, d.z, 1.4);
    }
    if (d.t > 3.2) gone();
  } else if (d.how === 'burn') {
    // a last lap in flames, then dinner is served
    if (d.t < 1.25) {
      d.a += (r2() * 16 + 3) * dt;
      d.x += sin(d.a) * 5 * dt;
      d.z += cos(d.a) * 5 * dt;
      const r = hypot(d.x, d.z);
      if (r > S.rim(s, d.x, d.z) - 0.6) {
        d.x *= 0.97;
        d.z *= 0.97;
        d.a += PI * 0.7;
      }
      k.x = d.x;
      k.z = d.z;
      k.yaw = d.a;
      k.y = abs(sin(d.t * 20)) * 0.16;
      k.scared = 1;
      k.pose(t, dt);
      p.tilt.rotation.z += sin(d.t * 20) * 0.25;
      flames(d.x, d.z, dt, 2);
    } else {
      gone();
      const b = bit('roast', d.x, 0.4, d.z, 0, 3.2, 0, 4.2);
      b.flat = true;
      b.rx = b.rz = 0;
      b.low = 0.01;
      b.o.rotation.set(0, 0, 0);
      b.steam = true;
      for (let i = 0; i < 18; i++) puff(d.x, 0.6, d.z, r2() * 4, 2 + rnd() * 2, r2() * 4, 0.5, 0.7, SMOKE[i % 3], -1);
      snd.ding();
      pop('Dinner’s ready!', d.x, 1.9, d.z, '#ffd83d', 28);
    }
  } else {
    // shot: off its feet and a long slide on its back
    if (!d.down) {
      if (fly()) {
        d.down = d.t;
        d.y = 0;
        snd.bowl(near(d.x, d.z) * 0.6);
        mark(d.x, d.z, 1.3);
      }
    } else {
      const f = Math.exp(-1.6 * dt);
      d.vx *= f;
      d.vz *= f;
      d.x += d.vx * dt;
      d.z += d.vz * dt;
      if (hypot(d.vx, d.vz) > 1 && rnd() < dt * 16) mark(d.x, d.z, 0.55 + rnd() * 0.3, Q.splatM, 8);
      if (!on()) {
        splash(d.x, d.z);
        snd.splash(near(d.x, d.z));
        gone();
        return;
      }
    }
    k.x = d.x;
    k.z = d.z;
    k.y = max(0, d.y);
    k.yaw = atan2(-d.vx, -d.vz) || k.yaw;
    k.scared = d.down && d.t - d.down > 0.5 ? 0 : 1;
    k.pose(t, dt);
    const u = d.down ? 1 : clamp(d.t * 2.4);
    p.tilt.rotation.x = -1.5 * u - (d.down ? 0 : sin(u * PI) * 0.6);
    p.tilt.position.y = 0.38 * u;
    if (d.down) p.head.rotation.z = 0.5;
    if (d.t > 3.2) gone();
  }
  v.blob.visible = !k.hidden;
  v.blob.position.x = d.x;
  v.blob.position.z = d.z;
}
const flames = (x, z, dt, f = 1) => {
  if (rnd() < dt * 45 * f)
    puff(
      x + r2() * 0.5,
      0.3 + rnd() * 0.9,
      z + r2() * 0.5,
      r2(),
      1.6 + rnd() * 2,
      r2(),
      0.25 + rnd() * 0.35,
      0.3 + rnd() * 0.2,
      FIRE[(rnd() * 4) | 0],
      -2,
    );
  if (rnd() < dt * 12 * f) puff(x, 1.5, z, r2(), 2, r2(), 0.4, 0.7, SMOKE[0], -1);
};

const crownM = new T.MeshStandardMaterial({ color: '#ffc21f', metalness: 0.7, roughness: 0.3, emissive: '#7a4a00', side: T.DoubleSide }),
  crownG = (() => {
    const g = new T.CylinderGeometry(0.3, 0.24, 0.28, 30, 1, true),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setY(i, 0.02 + 0.2 * abs(sin((atan2(p.getZ(i), p.getX(i)) * 5) / 2)));
    g.computeVertexNormals();
    return g;
  })();
// Carried along by a lift, a crane, a zip line or the snowcat, and not just falling.
const riding = p => {
  if (p.trip) return true;
  const c = p.y < 1.8 && cat(s);
  return !!(c && hypot(c.x - p.x, c.z - p.z) < 0.9) || LAND.rides.some(r => r.k !== 'ladder' && !r.loop && onLine(r, p, 1.4));
};
function draw1(v, p, a, t, dt) {
  const k = v.k,
    P = k.p;
  if (p.wolf > 0 && !k.hidden) {
    k.show(false);
    v.die = v.k.doll = v.k.up = null;
    v.blob.visible = false;
  }
  if (v.die || k.hidden || p.out || p.wolf > 0) bareTop(v);
  if (v.die) {
    dying(v, dt, t);
    v.tag.visible = false;
    v.hand.visible = v.waist.visible = v.lumps.visible = v.ball.visible = v.bubble.visible = v.swish.visible = false;
    v.block.visible = !!v.die?.block && !k.hidden;
    return;
  }
  v.ring.geo = v.i === me && !demo ? ringMe : ringG;
  {
    const m = s.P[focusOn()],
      see = demo || rep || p === m || !solo() || S.seen(m, p);
    v.hid = p.hid;
    const dropping = !!p.chute && p.y > 0.3 && see && !k.hidden;
    if (dropping && !v.brolly) {
      v.brolly = track3(chute3());
      v.brolly.scale.setScalar(1.25);
    }
    if (v.brolly) {
      v.brolly.visible = dropping;
      v.brolly.position.set(k.x, k.y + 2.7, k.z);
      v.brolly.rotation.z = 0.12 * sin(t * 2.4);
    }
    const prize = !demo && solo() && s.bounty === p.i && see && !p.dug && !(p.nest >= 0);
    if (prize && !v.crown) v.crown = track3(stand(crownG, crownM, { cast: true }));
    if (v.crown) {
      v.crown.visible = prize && !(downNow && v.i === me); // close up, your own is by your knockouts instead
      v.crown.position.set(k.x, k.y + 2.45 + 0.08 * sin(t * 3), k.z);
      v.crown.rotation.y = t * 2;
    }
    if (!see || p.dug || p.nest >= 0) {
      v.tag.visible = v.blob.visible = v.arcC.visible = v.arcT.visible = false;
      k.x = v.px + (p.x - v.px) * a;
      k.z = v.pz + (p.z - v.pz) * a;
      if (v.i === me && !demo) {
        // a ring, so you know where you are
        v.tag.visible = v.ring.visible = !(gapAt >= 0);
        v.bar.visible = v.am.visible = v.fish.visible = false;
        v.ring.mat = meM;
        v.tag.position.set(k.x, 0.04 + (p.y > 1.6 ? p.y : 0), k.z);
      }
      if (!v.gone && !k.hidden) {
        v.gone = true;
        k.show(false);
      }
      return;
    }
    if (v.gone) {
      v.gone = false;
      k.show(true);
    }
  }
  if (k.hidden) {
    v.tag.visible = false;
    return;
  }
  k.floating = false;
  const x = v.px + (p.x - v.px) * a,
    z = v.pz + (p.z - v.pz) * a,
    sp = hypot(p.vx, p.vz),
    fl = solo() && p.y > 0.05 ? floorAt(LAND, x, z, p.y + 0.3) || (p.y > 1.4 && max(0, min(p.y + 0.1, S.roofAt(LAND, x, z)?.y ?? 0))) : 0,
    rides = p.y > 0.3 && solo() && riding(p),
    dashing = (p.dash > 0 || p.sledT > 0) && p.y - fl < 0.3,
    up = (p.y - fl > 0.05 && !rides) || p.fell;
  v.fl0 = fl;
  v.sled.visible = p.sledT > 0 && !p.frozen;
  k.x = x;
  k.z = z;
  v.hop = max(0, v.hop - dt * 2.2);
  k.y =
    max(-1.2, (v.py ?? p.y) + (p.y - (v.py ?? p.y)) * a) +
    3.4 * v.hop * v.hop +
    (solo() ? (p.early ? 0 : F.lift(s)) - (v.dug = (v.dug || 0) + ((p.hid ? 0.3 : 0) - (v.dug || 0)) * min(1, dt * 9)) : 0);
  k.yaw += wrapAng(p.yaw - k.yaw) * (1 - Math.exp(-(p.frozen ? 0 : 17) * dt));
  const y0 = k.yaw;
  const foe = !p.frozen && s.P.find(q => q.team !== p.team && S.active(q) && hypot(q.x - p.x, q.z - p.z) < 7 && S.seen(p, q));
  k.look = foe ? [foe.x, foe.z] : null;
  const party = !rep && s.over > 0 && (solo() ? wonBy(p.i) : s.winner === p.team) && s.over < 3.8 && !cut;
  k.cheer = party ? 1 : 0;
  if (party) {
    k.face = 0;
  }
  if (s.over > 0 && s.winner >= 0 && !party && s.over < 3.6 && !k.moodT && !p.frozen) k.emote(1, 0);
  if (!party && k.moodT > 0 && (sp > 1 || dashing || up || p.chg > 0 || p.firing > 0 || v.pain > 0 || v.th < 0.1 || v.rec > 0.4 || !canAct(p))) {
    k.moodT = 0;
    hushAct(v.i);
  }
  k.scared = p.frozen || up || p.burn > 0 || p.stun > 0 ? 1 : 0;
  if (p.stun > 0) k.dizzy = max(k.dizzy, 0.3);
  if (k.scared && p.frozen) k.scared = 0.4;
  if (p.frozen) k.pose(6 + v.i, 0.0001);
  else if (dashing) k.pose(t, dt, p.vx, p.vz);
  else k.pose(t, dt);
  if (!party && !k.moodT) {
    k.yaw = y0;
    P.g.rotation.y = y0;
  }
  const lie = min(1, k.lie),
    w = p.frozen || up ? 0 : min(1, sp / 3.4) * (1 - lie);
  v.ph += min(sp, 7) * dt * 3.3;
  const c = sin(v.ph);
  P.tilt.rotation.z += c * 0.17 * w;
  P.g.position.y += abs(c) * 0.06 * w;
  P.tilt.rotation.x += 0.15 * w;
  P.g.rotation.y += cos(v.ph) * 0.13 * w;
  const FL = P.fl[0].rotation,
    FR = P.fl[1].rotation;
  FL.z -= (0.45 + 0.3 * c) * w;
  FR.z += (0.45 - 0.3 * c) * w;
  if (w > 0.5 && rnd() < dt * 7) puff(x, 0.04, z, -p.vx * 0.2, 0.6, -p.vz * 0.2, 0.1, 0.3);
  // feet that really step, and a body that leans into starts, stops, turns and hits
  {
    const lift = [max(0, c), max(0, -c)],
      go = [-cos(v.ph), cos(v.ph)], // the foot in the air swings the way you are going, the one on the ground stays put
      L = sp || 1,
      ahead = (p.vx * sin(y0) + p.vz * cos(y0)) / L,
      aside = (p.vx * cos(y0) - p.vz * sin(y0)) / L,
      stride = 0.13 + 0.12 * w;
    for (const n of [0, 1]) {
      v.foot[n].position.set(go[n] * stride * w * aside, lift[n] * 0.11 * w, go[n] * stride * w * ahead);
      v.foot[n].rotation.x = -lift[n] * 0.5 * w;
    }
    v.feet.rotation.copy(P.all[1].rotation);
    v.feet.scale.x = P.all[1].scale.x;
  }
  {
    const gx = clamp((p.vx - v.lx) / max(dt, 0.004), -40, 40),
      gz = clamp((p.vz - v.lz) / max(dt, 0.004), -40, 40);
    v.lx = p.vx;
    v.lz = p.vz;
    const e = 1 - Math.exp(-9 * dt);
    v.ax += (gx - v.ax) * e;
    v.az += (gz - v.az) * e;
    v.fvx += (-v.fx * 150 - v.fvx * 13) * dt;
    v.fvz += (-v.fz * 150 - v.fvz * 13) * dt;
    v.fx += v.fvx * dt;
    v.fz += v.fvz * dt;
    const q = p.frozen || up ? 0 : 1,
      X = (clamp(v.fx, -0.9, 0.9) + (dashing ? 0 : v.ax * 0.009)) * q,
      Z = (clamp(v.fz, -0.9, 0.9) + (dashing ? 0 : v.az * 0.009)) * q,
      cy = cos(y0),
      sy = sin(y0);
    P.tilt.rotation.x += X * sy + Z * cy;
    P.tilt.rotation.z -= X * cy - Z * sy;
  }
  if (p.chill > 62 && !p.frozen) {
    const q = (p.chill - 55) * 0.0011;
    P.g.position.x += r2() * q;
    P.g.position.z += r2() * q;
    FL.z = -0.12 + r2() * 0.1;
    FR.z = 0.12 + r2() * 0.1;
    if (rnd() < dt * 3) puff(x, 1.5, z, r2() * 0.5, 0.7, r2() * 0.5, 0.16, 0.6, ICY, -0.5);
  }
  if (v.shk > 0) {
    v.shk = max(0, v.shk - dt * 1.7);
    P.g.rotation.y += sin(t * 46) * 0.34 * v.shk;
    FL.z -= 0.9 * v.shk;
    FR.z += 0.9 * v.shk;
  }
  if (v.hatT > 0 && (v.hatT -= dt) <= 0) hatOn(v, true);
  if (p.flat > 0 || v.sqz > 0) {
    v.sqz = max(0, v.sqz - dt);
    const u = v.sqz > 0.25 ? 1 : v.sqz / 0.25,
      b = v.sqz < 0.25 && v.sqz > 0 ? 1 + 0.35 * sin(u * PI) : 1;
    P.tilt.scale.set(1 + 0.6 * u, max(0.1, (1 - 0.88 * u) * b), 1 + 0.6 * u);
  }
  if (dashing && rnd() < dt * 60) puff(x - p.dx * 0.5, 0.1, z - p.dz * 0.5, r2() * 2, 1 + rnd(), r2() * 2, 0.15, 0.4);
  if (p.burn > 0) flames(x, z, dt);
  if (up && v.tum) {
    v.tum += dt;
    P.tilt.rotation.x -= v.tum * 9;
    P.tilt.position.y += 0.55 - 0.55 * cos(v.tum * 9);
  }
  // arms: winding up, letting go, or hanging on to something heavy
  v.th += dt;
  const gun = p.gun,
    aiming = p.chg > 0 && !p.gun;
  v.pain = max(0, (v.pain || 0) - dt);
  v.rec = max(0, v.rec - dt * 7);
  v.sw += dt;
  v.fl = (v.fl || 0) - dt;
  const busy = !p.frozen && !up && !dashing && !party && !k.moodT && !(p.flat > 0) && !v.ex;
  v.rc = max(0, (v.rc || 0) - dt);
  v.fk = max(0, (v.fk || 0) - dt);
  v.hand.visible = !!gun && !p.frozen && !(k.moodT > 0);
  v.ball.visible = false;
  if (gun && busy) {
    const H = Q.HOLD[gun];
    v.hand.position.set(H[0], H[1] + abs(c) * 0.04 * w, H[2]);
    v.kick.position.z = -v.rec * 0.28;
    v.kick.rotation.set(-v.rec * 0.5, 0, 0);
    FL.set(-1.25 - v.rec * 0.3, 0.3, -0.1);
    FR.set(-1.25 - v.rec * 0.3, -0.3, 0.1);
    P.tilt.rotation.x -= v.rec * 0.28;
    if (gun === 'katana' || gun === 'mackerel') {
      const u = clamp(v.sw / 0.2);
      v.hand.rotation.set(v.sw < 0.3 ? 0 : -0.7, v.sw < 0.3 ? 1.5 - 3 * ease(u) : 0.3, v.sw < 0.3 ? 1.4 : 0);
      if (v.sw < 0.2) P.g.rotation.y += 0.7 - 1.4 * u;
    } else {
      v.hand.rotation.set(0, 0, gun === 'saw' && p.firing > 0 ? r2() * 0.1 : 0);
      if (gun === 'bazooka') {
        FR.set(-2, 0, 0.3);
        FL.set(-1.7, 0.4, 0.2);
      }
      if (gun === 'grenade') {
        FL.set(0, 0, -0.4);
        FR.set(v.th < 0.3 ? -1.2 + v.th * 3 : -2.3, 0, 0.5);
        v.hand.visible = v.th > 0.3;
      }
    }
  } else if (busy && (v.rc > 0 || p.catchT > 0)) {
    FL.set(-1.45, 0.5, -0.35);
    FR.set(-1.45, -0.5, 0.35);
    P.tilt.rotation.x += 0.16;
    P.g.position.y -= 0.03;
  } else if (busy && v.fk > 0) {
    const u = 1 - v.fk / 0.3;
    FR.set(-2.6 + 1.9 * min(1, u * 2.4), 0, 0.4);
    FL.set(-0.9, 0, -0.6);
    P.tilt.rotation.x += 0.24 * sin(u * PI);
    v.ball.visible = true;
    v.ball.scale.setScalar(0.2);
    v.ball.position.set(0.36, 1.3, 0.1 + 0.3 * sin(u * PI));
  } else if (busy && (v.th < 0.32 || aiming || p.hot)) {
    if (v.th < 0.32) {
      const u = v.th / 0.32,
        q = u < 0.35 ? -2.7 + (u / 0.35) * 3.1 : 0.4 - (u - 0.35) * 0.6;
      FR.set(q, 0, 0.35);
      FL.set(0.4 - u, 0, -0.8 + u * 0.4);
      P.tilt.rotation.x += 0.34 * sin(u * PI);
      P.g.rotation.y += 0.45 * sin(u * PI * 0.9);
    } else {
      FR.set(-2.6, 0, 0.5);
      FL.set(-1.1, 0, -0.6);
      P.tilt.rotation.x -= 0.16;
      v.ball.visible = true;
      const c1 = min(1, p.chg / S.TUNE.charge),
        b = p.hot && !aiming ? 0.24 : (has(p, 'giant') ? 0.4 : 0.13) * (1 + 0.75 * c1);
      if (p.hot && rnd() < dt * 40)
        puff(x + sin(k.yaw + 1.2) * 0.4, 1.5, z + cos(k.yaw + 1.2) * 0.4, r2(), 1 + rnd(), r2(), 0.2, 0.3, FIRE[(rnd() * 3) | 0], -1);
      P.g.position.x += r2() * 0.035 * c1;
      P.tilt.rotation.x -= 0.16 * c1;
      v.ball.scale.setScalar(b);
      v.ball.position.set(0.36, 1.42 + b * 0.7, -0.12);
    }
  }
  for (const g in v.guns) v.guns[g].visible = g === gun;
  if (gun) v.guns[gun].mat = Q.RARM[p.gunR || 0];
  // Both flippers on the weapon, where there is a way to hold it (js/grips.js). Laid on last of all, so nothing moves them off it
  if (v.rec > 0.7) v.shotT = t;
  const held = gun && busy && v.hand.visible && Grip.GRIP[gun] && (v.held ||= {});
  for (const g in v.held || 0) v.held[g].hand.visible = !!held && g === gun;
  if (held) {
    const q = (held[gun] ||= Grip.give(gun));
    if (!q.on) {
      q.on = true;
      P.g.add(q.hand);
      q.hand.visible = true;
    }
    v.guns[gun].visible = false;
    q.kick.add(v.flash);
    for (const o of [q.H.body, q.H.move]) if (o) o.mat = Q.RARM[p.gunR || 0];
    q.kick.position.z = -v.rec * 0.22;
    q.kick.rotation.x = -v.rec * 0.3;
    const near = t - (v.shotT ?? -9),
      want = near < 1.6 || p.firing > 0 || p.chg > 0 || p.zoom ? 1 : 0;
    v.up = (v.up || 0) + (want - (v.up || 0)) * min(1, dt * (want ? 22 : 5));
    v.spun = (v.spun || 0) + (v.spinB || 0) * dt;
    v.gripNow = { q, m: { gun, H: q.H, t: t + v.ph, up: v.up, wind: 0, since: near, pitch: 0, at: null, snap: !dt, ease: 1, spin: v.spun, swing: v.sw, walk: w, rec: v.rec } };
  } else {
    v.gripNow = null;
    v.kick.add(v.flash);
  }
  if (v.gripNow) Grip.pose(P, v.gripNow.q.hand, v.gripNow.q.kick, v.gripNow.m);
  if (v.ex) strike(v, k, P, x, z, t, dt);
  else {
    v.bx = (v.bx || 0) * Math.exp(-9 * dt);
    v.bz = (v.bz || 0) * Math.exp(-9 * dt);
  }
  P.g.position.x += v.bx || 0;
  P.g.position.z += v.bz || 0;
  v.spinB = (v.spinB || 0) * Math.exp(-2.5 * dt);
  v.barrels.rotation.z += v.spinB * dt;
  v.flash.visible = v.fl > 0;
  if (v.flash.visible) {
    v.flash.position.set(0, 0.04, Q.MUZZLE[gun] || 0.9);
    v.flash.rotation.z = rnd() * 6;
    v.flash.scale.setScalar(gun === 'shotgun' ? 1.4 : 0.9 + rnd() * 0.5);
  }
  v.swish.visible = v.sw < 0.16;
  if (v.swish.visible) v.swish.scale.setScalar(0.8 + v.sw * 2);
  v.bubble.visible = !!has(p, 'shield') || (p.safe > 0.05 && s.t > 4 && !p.frozen);
  if (v.bubble.visible) v.bubble.scale.setScalar(1 + 0.04 * sin(t * 9));
  {
    const W = S.TUNE.win,
      on = p.chg > 0.04 && !p.frozen,
      hot = p.chg >= W[0] && p.chg <= W[1];
    v.arcC.visible = on;
    if (on) {
      v.arcC.position.set(x, fl + 0.035, z);
      v.arcC.geometry.setDrawRange(0, Math.ceil(min(1, p.chg / W[0]) * 48) * 6);
      v.arcC.material = hot ? hotM : p.chg > W[1] ? lateM : v.i === me ? chgM : teamM[v.team];
      const q = hot ? 1.14 : 1;
      v.arcC.scale.set(q, 1, q);
    }
  }
  // ice
  v.wig = max(0, (v.wig || 0) - dt);
  v.block.visible = p.frozen;
  v.lumps.visible = p.hits > 0 && !p.frozen;
  v.waist.visible = p.hits === 2 && !p.frozen;
  if (p.frozen) {
    v.ice = min(1, v.ice + dt * 6);
    const q = v.ice < 1 ? 0.5 + 0.6 * sin(v.ice * 2.2) : 1;
    v.block.scale.set(q, q, q);
    const j = (v.wig > 0 ? 0.09 : 0) + max(0, p.thaw - 0.7) * 0.15;
    v.block.rotation.z = P.tilt.rotation.z = r2() * j;
    if (p.y > 0.02 || sp > 3) spray(x, z, p.vx, p.vz, 1, 0.5);
    if (p.saver >= 0 && rnd() < dt * 22) puff(x + r2() * 1.3, rnd() * 1.7, z + r2() * 1.3, 0, 0.8, 0, 0.11, 0.6, ICY, -1);
    const u = s.mode === 'freeze' || p.down ? clamp(p.thaw) : 0;
    v.arcT.visible = u > 0.02 || p.saver >= 0;
    v.arcT.position.x = x;
    v.arcT.position.z = z;
    v.arcT.geometry.setDrawRange(0, Math.ceil(u * 72) * 6);
  } else v.arcT.visible = false;
  if (v.vic) suffer(v, P, x, z, dt);
  v.blob.visible = p.y > -0.1;
  v.blob.position.y = fl + 0.012;
  v.blob.position.x = x;
  v.blob.position.z = z;
  v.blob.scale.setScalar(1.15 / (1 + max(0, k.y - fl) * 0.5));
  v.tag.visible = !p.fell;
  v.tag.position.set(x, fl, z);
  v.ring.visible = !p.frozen && k.y - fl < 0.4 && !p.hid;
  if (v.i === me && !demo) {
    v.ring.mat = meM;
    const q = 1.05 + 0.05 * sin(t * 5);
    v.ring.scale.set(q, 1, q);
  } else v.ring.mat = !demo && solo() && v.i !== me && p.team === s.P[me].team ? mateM : teamM[v.team];
  v.arcC.visible &&= !p.fell;
  const cold = !(s.uv && 1 - p.hp / S.TUNE.hp >= p.chill / 100 && p.hp < S.TUNE.hp),
    h0 = cold ? 1 - p.chill / 100 : p.hp / S.TUNE.hp; // what is left, always: a short bar is a penguin in trouble
  v.bar.visible = !p.frozen && (cold ? p.chill > 2 : true);
  if (v.bar.visible) {
    v.bar.position.set(0, k.y - fl + 2.05, 0);
    if (downNow) v.bar.rotation.set(0, look.yaw + PI, 0, 'YXZ');
    else v.bar.rotation.set(-0.72, flip() < 0 ? PI : 0, 0, 'YXZ');
    const h = clamp(h0);
    v.fill.scale.x = max(0.01, h);
    v.fill.mat = v.pain > 0 ? meM : cold && h > 0.55 ? coldM : hpM[h > 0.55 ? 0 : h > 0.28 ? 1 : 2];
  }
  if (downNow && v.i === me && !demo) v.bar.visible = false; // yours is down by the snowballs, off the ice
  v.am.visible = !solo() && !p.frozen && !p.gun && !demo && v.i !== me && !up;
  v.am.position.set(0, k.y + 2.28, 0);
  v.am.rotation.y = downNow ? look.yaw + PI : 0;
  v.am.children.forEach((o, n) => {
    o.visible = n < p.ammo;
  });
  v.fish.visible = p.fish > 0 && !p.frozen;
  if (v.fish.visible) {
    v.fish.position.set(sin(t * 3 + v.i) * 0.03, k.y + 1.62 + abs(c) * 0.05 * w, 0);
    v.fish.children.forEach((o, n) => {
      o.visible = n < p.fish;
      o.position.x = sin(t * 4 + n * 0.7) * 0.03 * n;
    });
  }
}
// Decoys: a second copy of whoever left it, drawn like any other penguin, with the outfit, weapon, health and name they had at that
// moment. Only the one who left it can tell: theirs has no ring.
const fakes = new Map();
function dropFake(id) {
  const f = fakes.get(id);
  scrap(f.v);
  f.tag.remove();
  fakes.delete(id);
}
function decoys(t, dt) {
  const live = new Set();
  for (const d of pod ? [] : s.D) {
    if (d.k !== 'decoy' || !V[d.by]) continue;
    live.add(d.id);
    let f = fakes.get(d.id);
    if (!f) {
      const v = penguin(d.by, V[d.by].k.wear),
        p = { ...s.P[d.by], x: d.x, z: d.z, y: d.y || 0, yaw: d.a, pows: [...(s.P[d.by].pows || [])] };
      // standing about, whatever its owner is up to by the time this phone hears of it
      for (const k of ['vx', 'vz', 'vy', 'dash', 'chg', 'stun', 'burn', 'flat', 'firing', 'catchT', 'sledT', 'safe', 'exec', 'wolf']) p[k] = 0;
      for (const k of ['frozen', 'dead', 'out', 'down', 'fell', 'hid', 'dug', 'hot', 'chute', 'trip']) p[k] = false;
      p.nest = -1;
      v.px = d.x;
      v.pz = d.z;
      v.k.yaw = d.a;
      const tag = document.createElement('b');
      $('tags').append(tag);
      fakes.set(d.id, (f = { v, p, tag, i: d.by }));
    }
    draw1(f.v, f.p, 1, t, dt);
    if (f.i === me && !demo) f.v.ring.visible = f.v.bar.visible = false;
  }
  for (const id of [...fakes.keys()]) if (!live.has(id)) dropFake(id);
}
// ---- finishing moves ----------------------------------------------------------------------
// A frozen rival, somebody standing over them, and about a second to think about it. ex is on the one doing it and vic on the one
// it is done to. The blow lands when the kill event comes in, and executed() takes it from there.
const EX = S.TUNE.exec;
function executing(e, L) {
  const a = V[e.by],
    v = V[e.i];
  a.ex = { t: 0, how: e.how, i: e.i };
  v.vic = { t: 0, how: e.how, by: e.by };
  a.k.moodT = 0;
  if (demo) return;
  if (cut?.kind === 'final') Object.assign(cut, { blow: cut.t + EX, pair: true, by: e.by, i: e.i, a: null });
  else if (e.i === me || e.by === me) {
    startCut({ kind: 'exec', i: e.i, by: e.by, how: e.how, blow: EX, pair: true, until: EX + (e.i === me ? 2.2 : 0.8) });
    if (e.i === me) buzz([20, 60, 20, 60, 20]);
  } else pop('Put him on ice!', s.P[e.i].x, 2.4, s.P[e.i].z, '#ff4a3a', 28);
}
// the one doing it
function strike(v, k, P, x, z, t, dt) {
  const ex = v.ex,
    p = s.P[v.i];
  if (!(p.exec > 0)) {
    if (ex.how === 'xkatana' || ex.how === 'xgrenade') k.yaw += PI; // turn back round, rather than snap
    v.ex = null;
    return;
  }
  ex.t += dt;
  const T1 = ex.t,
    u = T1 / EX,
    fx = sin(p.yaw),
    fz = cos(p.yaw),
    L = near(x, z),
    FL = P.fl[0].rotation,
    FR = P.fl[1].rotation,
    once = (n, at) => !ex[n] && u >= at && (ex[n] = 1),
    part = (a, b) => ease(clamp((u - a) / (b - a))),
    w = KIN[ex.how.slice(1)] || ex.how.slice(1),
    H = Q.HOLD[w];
  k.scared = 0;
  FL.set(0, 0, -0.35);
  FR.set(0, 0, 0.35);
  if (H) {
    v.hand.visible = true;
    v.hand.position.set(...H);
    v.hand.rotation.set(0, 0, 0);
    v.kick.position.z = -v.rec * 0.28;
    v.kick.rotation.set(-v.rec * 0.5, 0, 0);
    FL.set(-1.25 - v.rec * 0.3, 0.3, -0.1);
    FR.set(-1.25 - v.rec * 0.3, -0.3, 0.1);
    P.tilt.rotation.x -= v.rec * 0.28;
  }
  if (w === 'kick') {
    const a = part(0, 0.32),
      b = clamp((u - 0.32) / 0.68);
    P.tilt.rotation.x += -0.25 * a * (1 - b);
    P.g.position.y += 0.75 * sin(min(1, b * 1.02) * PI * 0.8) * (u < 1.3 ? 1 : 0) - 0.06 * a * (1 - min(1, b * 4));
    P.g.rotation.y += ease(b) * PI * 4;
    const leg = clamp((u - 0.75) / 0.2) * (1 - clamp((u - 1.15) / 0.2));
    P.tilt.rotation.x -= 0.75 * leg;
    v.foot[1].position.z += 0.45 * leg;
    v.foot[1].position.y += 0.35 * leg;
    v.foot[1].rotation.x = -1.3 * leg;
    FL.z = -1.2;
    FR.z = 1.2;
    if (once('sp', 0.34)) snd.dash(L);
  } else if (w === 'punch') {
    const a = part(0, 0.55) * (1 - part(0.8, 1)),
      up = clamp((u - 0.86) / 0.6);
    P.g.position.y -= 0.1 * a;
    P.tilt.rotation.x += 0.4 * a;
    P.g.rotation.y -= 0.8 * a;
    if (a > 0.3) P.g.position.x += r2() * 0.03 * a;
    FR.set(0.9 * a - 3 * part(0.82, 0.98), 0, 0.3);
    P.g.position.y += 1.15 * sin(up * PI);
    P.g.rotation.y += up * PI * 2;
    if (once('ch', 0.3)) snd.ready();
  } else if (w === 'ball') {
    const g = part(0, 0.75),
      over = part(0.8, 1);
    FL.set(-2.9 + 1.7 * over, 0, -0.2);
    FR.set(-2.9 + 1.7 * over, 0, 0.2);
    P.tilt.rotation.x += -0.22 * g * (1 - over) + 0.4 * over * (1 - part(1.1, 1.4));
    if (u < 1) {
      v.ball.visible = true;
      v.ball.scale.setScalar(0.15 + 0.62 * g);
      v.ball.position.set(r2() * 0.03 * g, 1.6 + 0.6 * g - 0.7 * over * over, 1.2 * over);
      if (rnd() < dt * 40) puff(x + r2() * 1.6, 2 + r2(), z + r2() * 1.6, 0, 0.4, 0, 0.12, 0.4);
    }
    if (once('gr', 0.05)) snd.boing(L);
  } else if (w === 'shotgun') {
    const hi = part(0.55, 0.8);
    v.hand.rotation.x = 0.5 - 0.75 * hi;
    v.hand.position.z += 0.05;
    if (once('ck', 0.08)) snd.cock(L);
    if (once('s1', 0.42)) {
      gunfire({ w, i: v.i }, p, v, L);
      const q = V[ex.i];
      chunk(q.k.x, q.k.z, 8, 0.3, 0.9);
      if (s.uv) gore(q.k.x, 0.4, q.k.z, 14, 0.7);
      jolt(0.3, x, z);
    }
    if (once('c2', 0.66)) snd.cock(L);
    if (once('s2', 0.99)) gunfire({ w, i: v.i }, p, v, L);
  } else if (w === 'minigun' || w === 'flame' || w === 'saw') {
    const go = u > 0.24 && u < 1;
    if (w === 'saw') {
      v.hand.position.y += 0.75 - 0.9 * part(0.2, 1);
      v.hand.position.z += 0.12;
      v.hand.rotation.set(0.15, 0, PI / 2 + (go ? r2() * 0.12 : 0));
      P.g.position.x += go ? r2() * 0.03 : 0;
      FL.x = FR.x = -1.9 + 0.9 * part(0.2, 1);
    } else v.hand.rotation.x = w === 'minigun' ? 0.32 * sin(t * 7) : 0.1 + 0.15 * sin(t * 9);
    if (u < 0.24) v.spinB = 26 * u * 4;
    if (go && (ex.n = (ex.n || 0) - dt) <= 0) {
      ex.n = w === 'minigun' ? 0.05 : 0.03;
      gunfire({ w, i: v.i, any: w === 'saw' }, p, v, L);
    }
  } else if (w === 'bazooka') {
    FR.set(-2, 0, 0.3);
    FL.set(-1.7, 0.4, 0.2);
    v.hand.position.z += 0.16 * part(0.1, 0.35) - 0.3 * v.rec;
    v.hand.rotation.x = -0.9 * part(0.45, 0.85);
    P.tilt.rotation.x -= 0.25 * part(0.45, 0.85);
    if (once('ck', 0.12)) snd.shove(L);
    if (once('s1', 0.98)) gunfire({ w, i: v.i }, p, v, L);
  } else if (w === 'katana') {
    for (const [n, at] of [
      ['c1', 0.28],
      ['c2', 0.44],
      ['c3', 0.6],
    ])
      if (once(n, at)) {
        v.sw = 0;
        snd.katana(L);
        const q = V[ex.i];
        chunk(q.k.x, q.k.z, 3, 0.4 + at, 0.7);
      }
    const c = clamp(v.sw / 0.2);
    if (u < 0.27) {
      // hand on the hilt
      v.hand.position.set(-0.32, 0.55, 0.12);
      v.hand.rotation.set(0.5, -2.4, 0);
      P.tilt.rotation.x += 0.3 * part(0, 0.2);
    } else if (u < 0.76) {
      v.hand.rotation.set(0, 1.5 - 3 * ease(c), 1.4);
      P.g.rotation.y += 0.7 - 1.4 * c;
    } else {
      // and away, without looking
      const q = part(0.76, 0.9);
      P.g.rotation.y += PI * q;
      v.hand.position.set(0.36, 0.5, -0.1);
      v.hand.rotation.set(1.3, 0, 0);
      FL.set(0, 0, -0.25);
      FR.set(0.3, 0, 0.3);
      if (once('in', 0.95)) snd.tink(L);
    }
  } else if (w === 'mackerel') {
    // points at the stands, winds up, and swings for them
    const wind = part(0.3, 0.7),
      hit = part(0.84, 1);
    if (u < 0.28) {
      v.hand.rotation.set(-1.1, 0, 0.3);
      FR.set(-2.4, 0, 0.2);
    } else {
      v.hand.position.set(0.34 - 0.5 * hit, 0.95 - 0.1 * hit, 0.1 + 0.3 * hit);
      v.hand.rotation.set(-0.5, 1.9 * wind - 3.6 * hit, 0.9);
      P.g.rotation.y += 1.15 * wind - 2.5 * hit;
      FL.set(-1.5, 0.4, 0);
      FR.set(-1.5, -0.4, 0);
      P.tilt.rotation.x += 0.12 * wind;
    }
    if (once('sw', 0.86)) snd.katana(L);
  } else if (w === 'crossbow' || w === 'harpoon') {
    v.hand.position.z += 0.05;
    v.hand.rotation.x = 0.5 - 0.62 * part(0.35, 0.75);
    if (u > 0.55 && u < 0.95) P.tilt.rotation.z += 0.12;
    if (once('ck', 0.2)) snd.cock(L);
    if (once('s1', 0.98)) gunfire({ w, i: v.i }, p, v, L);
  } else if (w === 'grenade') {
    if (u < 0.3) {
      v.hand.position.set(0.1, 0.8 - 0.4 * part(0, 0.3), 0.35 + 0.45 * part(0, 0.3));
      FR.set(-1.4, 0, 0.1);
      P.tilt.rotation.x += 0.35 * part(0, 0.3);
    } else {
      v.hand.visible = false;
      if (once('dr', 0.3)) snd.tink(L);
      const q = part(0.3, 0.45),
        far = 0.95 * clamp((u - 0.42) / 0.75);
      P.g.rotation.y += PI * q;
      v.bx = -fx * far;
      v.bz = -fz * far;
      P.g.position.y += abs(sin(t * 11)) * 0.07;
      P.tilt.rotation.z += sin(t * 11) * 0.16;
      FL.set(0.2 * sin(t * 11), 0, -0.3);
      FR.set(-0.2 * sin(t * 11), 0, 0.3);
    }
  }
}
// and the one it is done to, still in the ice
function suffer(v, P, x, z, dt) {
  const q = v.vic;
  if (!s.P[v.i].frozen) {
    v.vic = null;
    return;
  }
  q.t += dt;
  const u = q.t / EX,
    w = KIN[q.how.slice(1)] || q.how.slice(1),
    on = u > 0.24 && u < 1;
  let j = 0.008;
  if (w === 'minigun' && on) {
    j = 0.05;
    v.block.scale.set(1 - 0.25 * u, 1 - 0.1 * u, 1 - 0.25 * u);
    if (rnd() < dt * 26) chunk(x, z, 1, 0.4 + rnd(), 1);
    if (s.uv && rnd() < dt * 20) gore(x, 0.4 + rnd() * 0.9, z, 2, 0.7);
  }
  if (w === 'saw' && on) {
    j = 0.06;
    const y = 1.6 - u;
    for (let i = 0; i < 2; i++) puff(x, y, z, r2() * 7, 1 + rnd() * 4, r2() * 7, 0.1, 0.4, s.uv && u > 0.4 ? RED : ICY, 9);
  }
  if (w === 'flame' && on) {
    const m = 1 - 0.85 * clamp((u - 0.24) / 0.5);
    v.block.scale.set(m, m, m);
    v.block.position.y = (Q.ICE.H / 2) * m - 0.03;
    if (m < 0.3) {
      v.block.visible = false;
      j = 0.07;
      P.fl[0].rotation.z = -1.3 + r2();
      P.fl[1].rotation.z = 1.3 + r2();
      flames(x, z, dt, 1.6);
    }
    if (rnd() < dt * 40) puff(x + r2(), 0.4 + rnd(), z + r2(), r2(), 2, r2(), 0.4, 0.7, ICY, -1);
  }
  P.g.position.x += r2() * j;
  P.g.position.z += r2() * j;
}
const SAID = {
  xkick: ['Hi-yah!', 'Foot delivery!', 'Booted!'],
  xpunch: ['Uppercut!', 'Heads up!', 'Lights out!'],
  xball: ['Snowed under!', 'Now with carrot!', 'Avalanche!'],
  xshotgun: ['Both barrels!', 'Point blank!'],
  xminigun: ['Snow cone!', 'Shaved ice!'],
  xbazooka: ['Liftoff!', 'To the moon!'],
  xflame: ['Defrosted!'],
  xsaw: ['Ice sculpture!', 'Timber!'],
  xkatana: ['Sashimi!', 'Already dead.'],
  xgrenade: ['Return to sender!', 'Cool birds don’t look!'],
  xmackerel: ['Home run!', 'Fish slap!'],
  xcrossbow: ['Bullseye!', 'Nailed it!'],
  xharpoon: ['Catch of the day!', 'Got the point?'],
  xrifle: ['By the book!', 'Target down!'],
  xsmg: ['Snow cone!', 'All of it!'],
  xsniper: ['Close enough!', 'Can’t miss!'],
};
function executed(e, v, L) {
  const k = v.k,
    w = KIN[e.how.slice(1)] || e.how.slice(1),
    l = hypot(e.kx, e.kz) || 1,
    ux = e.kx / l,
    uz = e.kz / l,
    S1 = loud(L),
    d = o => {
      v.die = { how: 'gone', t: 0, x: e.x, y: 0, z: e.z, vx: 0, vy: 0, vz: 0, yaw: k.yaw, how0: e.how, ...o };
    },
    still = { v: [0, 0, 0], r: [0, 0, 0], still: 1, low: 0.2, spurt: 2, top: 0.35, life: 4.2 },
    say = SAID[e.how] || ['Finished!'];
  v.vic = null;
  v.block.position.y = Q.ICE.H / 2 - 0.03;
  k.x = e.x;
  k.z = e.z;
  k.y = 0;
  k.scared = 1;
  k.pose(6, 0.0001);
  if (w !== 'flame') {
    chunk(e.x, e.z, 22, 0.8, 1.25);
    snd.shatter(L);
  }
  jolt(0.55, e.x, e.z);
  cut ? banner(pick(say), '', '#ff6a5a', 1.5) : pop(pick(say), e.x, 2.5, e.z, '#ff6a5a', 36);
  if (w === 'ball') {
    snowPop(e.x, 0.8, e.z, 60, 7);
    snd.squish(L);
    snd.bowl(L);
    if (s.uv) gore(e.x, 0.3, e.z, 34, 1.1);
    return d({ how: 'flat' });
  }
  if (w === 'bazooka') return d({ how: 'rocket', vy: 3, y: 0.2 });
  if (w === 'grenade') {
    fireball(e.x, e.z, 1.7);
    boom(e.x, e.z, 1.8);
    mark(e.x, e.z, 2, Q.scorchM, 9);
    snd.boom(L);
  }
  if (!s.uv) {
    // everybody stays in one piece without ultra violence
    snd.bowl(L);
    snd.boing(L);
    feathers(e.x, 1, e.z, 14);
    return d({ how: 'launch', vx: ux * 7, vz: uz * 7, vy: 11, y: 0.2 });
  }
  feathers(e.x, 0.9, e.z, 16);
  if (w === 'mackerel') {
    // out of the park
    const c = cutUp(k, ['head']);
    k.p.head.visible = false;
    loose(c.head, { v: [ux * 15, 9, uz * 15], low: 0.24, spurt: 1.2, life: 5, r: [-18, 3, 2] });
    gore(e.x, 1.1, e.z, 40, 1);
    snd.bowl(L);
    snd.slice(L);
    return d({ how: 'stand' });
  }
  if (w === 'punch') {
    const c = cutUp(k, ['head']);
    k.p.head.visible = false;
    loose(c.head, { v: [ux * 0.7, 15, uz * 0.7], low: 0.24, spurt: 1.2, life: 6, r: [-15, 2, 3], land: () => snd.bowl(L * 0.6) });
    gore(e.x, 1.1, e.z, 40, 1);
    snd.bowl(L);
    snd.slice(L);
    return d({ how: 'stand' });
  }
  if (w === 'flame') {
    charred(v);
    snd.squeal(L);
    return d({ how: 'ash' });
  }
  if (w === 'kick') {
    const c = cutUp(k, ['top', 'legs']);
    loose(c.top, { v: [ux * 7.5, 4.2, uz * 7.5], low: 0.3, spurt: 1.6, r: [10, 3, 4], land: () => snd.bowl(L * 0.5) });
    loose(c.legs, still);
    gore(e.x, 0.6, e.z, 46, 1.1);
    snd.bowl(L);
    snd.slice(L);
  } else if (w === 'shotgun') {
    const c = cutUp(k, ['head', 'top', 'legs', 'fins']);
    loose(c.legs, still);
    loose(c.head, { v: [ux * 5, 8, uz * 5], low: 0.24, spurt: 1 });
    loose(c.top, { v: [ux * 9, 3, uz * 9], low: 0.28, spurt: 1.2, r: [12, 4, 6] });
    c.fins.forEach((G, i) => loose(G, { v: [ux * 4 + (i ? 3 : -3) * uz, 5, uz * 4 - (i ? 3 : -3) * ux], low: 0.06 }));
    gore(e.x + ux * 0.4, 0.9, e.z + uz * 0.4, 60, 1.4);
    bones(e.x, 0.9, e.z, 3, 1);
  } else if (w === 'crossbow' || w === 'harpoon') {
    const c = cutUp(k, ['top', 'legs']);
    loose(c.legs, still);
    loose(c.top, { v: [ux * 13, 2.4, uz * 13], low: 0.28, spurt: 1.4, r: [1, 0, 7], land: () => snd.bowl(L * 0.5) });
    gore(e.x, 0.8, e.z, 46, 1.2);
    snd.slice(L);
  } else if (w === 'saw') {
    ripHalf(k, [-uz * 3.2, ux * 3.2], S1);
    gore(e.x, 0.9, e.z, 60, 1.2);
    bones(e.x, 0.8, e.z, 3, 0.9);
  } else if (w === 'katana') {
    // for a moment nothing happens. Then all of it does
    const c = cutUp(k, ['head', 'top', 'legs', 'fins']);
    loose(c.legs, still);
    loose(c.top, { v: [-uz * 1.5, 1.4, ux * 1.5], low: 0.28, spurt: 1.8, r: [0.6, 0, 1.6] });
    loose(c.head, { v: [uz * 1.6, 3.4, -ux * 1.6], low: 0.24, spurt: 1.4, r: [1, 2, -3], land: () => snd.bowl(L * 0.4) });
    c.fins.forEach((G, i) => loose(G, { v: [(i ? 2 : -2) * uz, 2.4, (i ? -2 : 2) * ux], low: 0.06, r: [2, 5, 2] }));
    gore(e.x, 0.8, e.z, 40, 0.8);
    snd.slice(L);
  } else if (w === 'grenade') {
    charred(v);
    gib(k, 1.45);
  } else gib(k, 0.95, { v: [ux * 2, 0, uz * 2] });
  k.show(false);
  for (let i = 0; i < 4; i++) mark(e.x + r2() * 2 + ux, e.z + r2() * 2 + uz, 0.6 + rnd());
  d();
}
// ---- the finish camera -----------------------------------------------------------------------
// When you go, you get a good look at it: a close-up in slow motion, and a card that says who and how. It all fits in the wait
// before you are back, and only the picture slows down, so nobody else ever waits for it.
let cut = null;
const CREDIT = {
  freeze: ['Frozen solid', 'Snowballs'],
  shot: ['Shot down', ''],
  blast: ['Blown up', ''],
  slice: ['Sliced', ''],
  burn: ['Roasted', 'Flamethrower'],
  sea: ['Overboard', 'The cold, cold sea'],
  flat: ['Flattened', 'Zamboni'],
  shatter: ['Shattered', ''],
  cold: ['Lost in the storm', 'Stay inside the ring'],
  spout: ['Launched', 'By a whale sneeze'],
  wolf: ['Eaten by wolves', 'Two snowballs scare one off'],
  xkick: ['Finished', 'Roundhouse kick'],
  xpunch: ['Finished', 'Uppercut'],
  xball: ['Finished', 'One big snowball'],
  xshotgun: ['Finished', 'Shotgun, point blank'],
  xminigun: ['Finished', 'Every last bullet'],
  xbazooka: ['Finished', 'Rocket ride'],
  xflame: ['Finished', 'Slow roast'],
  xsaw: ['Finished', 'Ice sculpting'],
  xkatana: ['Finished', 'Three quick cuts'],
  xgrenade: ['Finished', 'A parting gift'],
  xmackerel: ['Finished', 'Slapped with a fish'],
  xcrossbow: ['Finished', 'One very pointy arrow'],
  xharpoon: ['Finished', 'Gone fishing'],
  xrifle: ['Finished', 'By the book'],
  xsmg: ['Finished', 'A whole magazine'],
  xsniper: ['Finished', 'Sniper, point blank'],
  hook: ['Reeled in', 'Harpoon'],
  mine: ['Blown up', 'Watch your step'],
  yeti: ['Flattened', 'Keep out of its reach'],
};
function filmMe(e, how) {
  if (demo) return;
  const by = e.by >= 0 && e.by !== me ? e.by : -1;
  if (cut && (cut.kind === 'exec' || cut.kind === 'final') && cut.i === me) {
    cut.how = how;
    return card(how, by, e.w);
  }
  if (s.fin) return;
  startCut({ kind: how === 'freeze' ? 'freeze' : 'kill', i: me, by, how, until: how === 'freeze' ? 3.8 : s.mode === 'freeze' ? 3 : 2.7 });
  card(how, by, e.w);
}
// A penguin's color, light enough to read on the dark card: at least 4.5 to 1, also over snow.
const lum = c => {
  const f = v => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
};
function onDark(hex) {
  let c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  while ((lum(c) + 0.05) / (0.075 + 0.05) < 4.6 && lum(c) < 0.95) c = c.map(v => Math.min(255, Math.round(v + (255 - v) * 0.08 + 1)));
  return `rgb(${c})`;
}
// w: the weapon that did it, as the match saw it, whatever they are holding by now
function card(how, by, w) {
  const [a, b] = CREDIT[how] || CREDIT.shot,
    held = by >= 0 && s.P[by].gun,
    gun = w ? S.label(s, w) : how !== 'freeze' && held ? S.label(s, held) : '',
    what = how === 'freeze' ? gun || b : how === 'burn' ? S.label(s, 'flame') : how === 'mine' ? 'Ice mine, watch your step' : b || gun,
    left =
      by >= 0 && S.alive(s.P[by]) ? Math.round(100 * (s.uv ? min(s.P[by].hp / S.TUNE.hp, 1 - s.P[by].chill / 100) : 1 - s.P[by].chill / 100)) : 0;
  $('dcF').innerHTML = by >= 0 ? FACE(tint(by)) : '';
  $('dcF').hidden = by < 0;
  $('dcT').textContent = a + (by >= 0 ? ' by' : '');
  $('dcN').textContent =
    by >= 0 ? NAMES[by] : { cold: 'The storm wins', spout: 'The whale', wolf: 'The pack', yeti: 'The Yeti' }[how] || 'Nobody to blame but you';
  $('dcN').style.color = by >= 0 ? onDark(solo() ? tint(by) : TC[by % 2]) : '#fff';
  $('dcH').textContent = [solo() && b === 'Zamboni' ? 'Snowcat' : what, left > 0 && left < 100 ? `${left}% health left` : '']
    .filter(Boolean)
    .join(', ');
  $('dcard').hidden = false;
  $('dcard').className = '';
  void $('dcard').offsetWidth;
  $('dcard').className = 'go';
}
// Film this knockout, in case somebody wants to send it to a friend.
function film(i, by, how) {
  const n = i => (i === me ? Shelf.get('lf-nick') || 'Somebody' : NAMES[i]);
  Clip.start({
    rank: by === me ? 2 : i === me ? 1 : 0,
    text: by >= 0 && by !== i ? `${n(by)} ${how === 'freeze' ? 'froze' : 'knocked out'} ${n(i)}` : `${n(i)} is out`,
    ac: audio.mute ? null : speaker(),
    hear,
  });
}
function startCut(o) {
  if (demo) return;
  cut = { t: 0, a: null, ...o };
  film(o.i, o.by, o.how);
  if (o.i !== me || o.kind === 'final') $('dcard').hidden = true;
  document.body.classList.add('cut');
}
function endCut() {
  if (!cut) return;
  Clip.stop();
  cut = null;
  $('dcard').hidden = true;
  document.body.classList.remove('cut');
  const p = s.P[focusOn()];
  C.x = solo() ? p.x : clamp(p.x, -7.6, 7.6) * 0.92;
  C.z = p.z;
  C.h = 8;
  C.b = 6;
}
// How fast the picture runs: slow while it lands
function cutTick(dt) {
  cut.t += dt;
  if (cut.t > cut.until) {
    endCut();
    return 1;
  }
  if (calm) return 1;
  if (cut.blow !== undefined) return cut.t > cut.blow && cut.t < cut.blow + 0.95 ? 0.36 : 1;
  return cut.kind === 'freeze' ? 1 : cut.t < 0.85 ? 0.42 : 1;
}
function cutCam(dt) {
  const v = V[cut.i],
    b = cut.pair && V[cut.by],
    d = v.die,
    f = d?.how === 'fate' || d?.how === 'sea',
    tall = innerWidth < innerHeight;
  let X = d ? d.x : v.k.x,
    Z = d ? d.z : v.k.z,
    Y = d ? max(0, min(d.how === 'launch' || d.how0 !== 'xbazooka' ? 2.6 : 99, d.top ?? d.y ?? 0)) : 0;
  if (b) {
    X += (b.k.x - X) * 0.5;
    Z += (b.k.z - Z) * 0.5;
  }
  // nothing left to look at, or it has left the top of the picture: turn to whoever did it, or leave
  if (d && (v.k.hidden || (d.y ?? 0) > 3.4)) cut.lost = (cut.lost || 0) + dt;
  const doer = !b && cut.by >= 0 && cut.by !== cut.i && V[cut.by] && !V[cut.by].die && !V[cut.by].k.hidden && V[cut.by];
  if (cut.lost > 0.35 || (cut.lost && !d)) {
    const w = b && !b.die ? b : doer;
    if (w) {
      X = w.k.x;
      Z = w.k.z;
      Y = 0;
    } else if (cut.kind !== 'final') cut.until = min(cut.until, cut.t + 0.15);
  }
  let D = (cut.near || 1) * (tall ? 4.6 : 4.9) + (f ? 1.7 : 0) + (b && tall ? 1.2 : 0);
  if (cut.a === null) {
    // side on to the two of them, from wherever nothing is in the way
    const q = cut.by >= 0 && V[cut.by],
      a0 = q && cut.kind !== 'freeze' ? atan2(q.k.z - Z, q.k.x - X) + PI / 2 : PI / 2 - v.k.yaw + 0.35; // or face to face, if it is just the one
    let best = 1e9;
    for (let i = 0; i < 12; i++) {
      const a = a0 + (i * PI) / 6,
        off = cut.kind === 'freeze' || !q ? min(i, 12 - i) : min(i % 6, 6 - (i % 6)),
        x1 = X + cos(a) * D,
        z1 = Z + sin(a) * D,
        block = (x, z, r) => {
          const u = clamp(((x - X) * (x1 - X) + (z - Z) * (z1 - Z)) / (D * D), 0, 1.1);
          return u > 0.12 && hypot(X + (x1 - X) * u - x, Z + (z1 - Z) * u - z) < r + u * 0.5;
        };
      let c = off * 0.5 - sin(a) * flip() * 0.4;
      for (const o of s.C) if (o.h * 0.375 > 0.3 && block(o.x, o.z, 0.9)) c += o.h * 2;
      if (!solo()) {
        // out over the water there are boats and bergs, and behind the boards there is a crowd
        const out = hypot(x1, z1) - S.rim(s, x1, z1);
        if (out > 0) c += S.MAPS[s.map].boards ? 5 + out : min(4, out);
      }
      for (const [x, z, r] of s.T) if (block(x, z, r + (solo() ? 1.5 : 0.5))) c += 6; // in the woods the branches are far wider than the trunk
      for (const p of s.P) if (p.i !== cut.i && p.i !== cut.by && S.alive(p) && block(p.x, p.z, 0.7)) c += 2;
      if (c < best) {
        best = c;
        cut.a = a;
      }
    }
    cut.near = solo() && best >= 6 ? 0.62 : 1; // something in the way whichever side it is: come in under it
    Object.assign(cut, { x: X, y: Y, z: Z });
  }
  const e = 1 - Math.exp(-7 * dt);
  cut.x += (X - cut.x) * e;
  cut.y += (Y - cut.y) * e;
  cut.z += (Z - cut.z) * e;
  shake *= Math.exp(-7 * dt);
  const q = cut.blow !== undefined ? clamp(cut.t / cut.blow) : clamp(cut.t * 1.4);
  D *= 1.1 - 0.2 * ease(q);
  const a = cut.a + (calm ? 0 : (cut.t - 0.6) * 0.07),
    j = shake * 0.25,
    n = performance.now() / 1000;
  view.track = {
    p: [cut.x + cos(a) * D + sin(n * 38) * j, 1.25 + cut.y * 0.35 + sin(n * 33) * j, cut.z + sin(a) * D],
    l: [cut.x, (tall ? 0.55 : 0.7) + cut.y * 0.95, cut.z],
    w: 1,
  };
  if (window.brawl?.spy) view.track = window.brawl.spy;
  view.fovR = tall ? 50 : 40;
  return true;
}
// ---- a hit you can see: a ring at the spot, snow that sticks to whoever was hit, and the mark where it happened --------------------
const tailUp = new T.Vector3(0, 1, 0),
  tailG = new T.ConeGeometry(0.9, 1, 12, 1, true).translate(0, 0.5, 0),
  tailM = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.42, depthWrite: false, side: T.DoubleSide, toneMapped: false }),
  tailHot = new T.MeshBasicMaterial({ color: '#ffb13d', transparent: true, opacity: 0.55, depthWrite: false, side: T.DoubleSide, toneMapped: false }),
  ringFx = [1, 0.7, 0.45, 0.2].map(o => [new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: o * 0.9, depthWrite: false, side: T.DoubleSide, toneMapped: false }), new T.MeshBasicMaterial({ color: '#ffd83d', transparent: true, opacity: o, depthWrite: false, side: T.DoubleSide, toneMapped: false })]),
  ringFxG = new T.RingGeometry(0.72, 1, 30),
  patchG = (() => {
    const g = new T.SphereGeometry(1, 10, 7),
      q = g.attributes.position;
    for (let i = 0; i < q.count; i++) {
      const k = 0.78 + 0.3 * abs(sin(q.getX(i) * 7 + q.getY(i) * 5));
      q.setXYZ(i, q.getX(i) * k, q.getY(i) * k, q.getZ(i) * 0.34);
    }
    g.computeVertexNormals();
    return g;
  })();
let impacts = [],
  patches = [];
function impact(x, y, z, k, gold) {
  if (!REAL || demo) return;
  if (impacts.length > 7) drop3(impacts.shift().o);
  const o = track3(stand(ringFxG, ringFx[0][gold ? 1 : 0], { order: 8 }));
  impacts.push({ o, t: 0, k, gold: gold ? 1 : 0 });
  o.position.set(x, y, z);
  o.scale.setScalar(0.01);
}
function snowOn(v, ux, uz, head, k) {
  if (!REAL || demo || v.k.hidden || v.k.doll) return;
  const P = v.k.p,
    to = head ? P.head : P.torso,
    a = atan2(-ux, -uz) - v.k.yaw, // the side it came from, as the one who was hit sees it
    n = 1 + Math.round(k * 2);
  for (let i = 0; i < n; i++) {
    const o = stand(patchG, Q.M.snow, { cast: false }),
      b = a + r2() * 0.9,
      y = head ? 0.2 + r2() * 0.16 : 0.62 + r2() * 0.34,
      r = head ? 0.19 : 0.37 - max(0, y - 0.62) * 0.35;
    o.position.set(sin(b) * r, y, cos(b) * r + (head ? 0.03 : 0.03));
    o.rotation.y = b;
    const size = (0.075 + 0.075 * k) * (1 - i * 0.2) * (0.8 + rnd() * 0.4);
    o.scale.setScalar(size);
    to.add(o);
    patches.push({ o, size, t: 0, life: 3.5 + rnd() * 2.5 });
  }
  while (patches.length > 26) patches.shift().o.removeFromParent();
}
let hmAt = null;
function impactTick(dt) {
  impacts = impacts.filter(q => {
    q.t += dt;
    const u = q.t / 0.26;
    if (u >= 1) return drop3(q.o), false;
    q.o.mat = ringFx[min(3, (u * 4) | 0)][q.gold];
    q.o.quaternion.copy(cam.quaternion);
    q.o.scale.setScalar((0.2 + 0.7 * (1 - (1 - u) ** 3)) * (0.5 + 0.5 * q.k));
    return true;
  });
  patches = patches.filter(q => {
    q.t += dt;
    if (q.t > q.life) return q.o.removeFromParent(), false;
    q.o.scale.setScalar(q.size * min(1, q.t * 14) * min(1, (q.life - q.t) * 1.2));
    return true;
  });
  if (!hmAt) return;
  // the mark stays on whoever was hit, and not in the middle of the screen, which has moved on by the time a snowball lands
  hmAt.t += dt;
  const m = $('hm');
  if (hmAt.t > 0.6) {
    hmAt = null;
    m.style.left = m.style.top = '';
    return;
  }
  const [x, y] = shown(hmAt.v.k.x, hmAt.v.k.y + hmAt.y, hmAt.v.k.z);
  if (x > -900) (m.style.left = x + 'px'), (m.style.top = y + 'px');
}
// ---- things in the air -----------------------------------------------------------------
function flying(a, dt, L = s.B) {
  const live = new Set();
  for (const b of L) {
    live.add(b.id);
    let m = shots.get(b.id);
    if (!m) {
      m = track3(
        b.k === 'rocket'
          ? stand(Q.rocketG, Q.M.steel, { cast: true })
          : b.k === 'grenade'
            ? stand(Q.GUNS.grenade, Q.M.steel, { cast: true })
            : stand(Q.ballG, Q.M.snow, { cast: true }),
      );
      if (b.k === 'cannon') m.mat = Q.M.iron;
      if (b.k === 'snow' || b.k === 'giant' || b.k === 'cannon') m.scale.setScalar(b.r * (REAL && b.k === 'snow' ? 1.35 : 1.1));
      if (REAL && b.k === 'snow') m.tail = track3(stand(tailG, b.lv ? tailHot : tailM, { order: 5 }));
      shots.set(b.id, m);
      m.n = 0;
    }
    const q = (a - 1) * S.TICK;
    m.position.set(b.x + b.vx * q, b.y + b.vy * q, b.z + b.vz * q);
    if (m.tail) {
      // a streak behind it, longer the harder it was thrown, so you can follow it there
      const v = hypot(b.vx, b.vy, b.vz) || 1;
      m.age = (m.age || 0) + dt;
      m.tail.position.copy(m.position);
      m.tail.quaternion.setFromUnitVectors(tailUp, v3.set(-b.vx / v, -b.vy / v, -b.vz / v));
      m.tail.scale.set(b.r * 1.2, min(m.age, 0.085) * v, b.r * 1.2);
    }
    if (b.k === 'rocket') {
      m.rotation.set(0, atan2(b.vx, b.vz), 0);
      if ((m.n += dt) > 0.012) {
        m.n = 0;
        puff(b.x - b.vx * 0.02, b.y, b.z - b.vz * 0.02, r2(), 0.5 + r2(), r2(), 0.34, 0.6, SMOKE[(rnd() * 3) | 0], -0.5);
        puff(b.x - b.vx * 0.015, b.y, b.z - b.vz * 0.015, 0, 0, 0, 0.3, 0.12, FIRE[1], 0);
      }
    } else {
      m.rotation.x += dt * 9;
      m.rotation.z += dt * 5;
      const hard = b.k === 'snow' ? clamp((b.chill - 20) / 30) : 0; // the harder the throw, the longer and thicker its trail
      if ((m.n += dt) > (b.k === 'giant' || b.lv ? 0.015 : 0.035 - 0.02 * hard)) {
        m.n = 0;
        if (b.lv) puff(b.x, b.y, b.z, 0, 0.3, 0, 0.3 + b.lv * 0.06, 0.22, FIRE[(rnd() * 3) | 0], -1);
        else puff(b.x + r2() * b.r, b.y + r2() * b.r, b.z + r2() * b.r, 0, 0.2, 0, b.k === 'giant' ? 0.24 : 0.1 + 0.08 * hard, 0.3 + 0.25 * hard);
      }
      if (b.k === 'grenade' && sin(b.t * b.t * 26) > 0) puff(b.x, b.y + 0.3, b.z, 0, 0.5, 0, 0.14, 0.1, RED, 0);
    }
  }
  for (const [id, m] of shots)
    if (!live.has(id)) {
      drop3(m);
      if (m.tail) drop3(m.tail);
      shots.delete(id);
    }
}
// ---- fish on the ice ----------------------------------------------------------------------
const school = new Map();
function fishes(t) {
  const live = new Set();
  for (const f of s.fish) {
    live.add(f.id);
    let m = school.get(f.id);
    if (!m) {
      m = track3(stand(Q.fishG, Q.M.prop, { cast: true }));
      school.set(f.id, m);
      m.t0 = t;
    }
    const a = min(1, (t - m.t0) / 0.45),
      flop = abs(sin(t * 7 + f.id)) * (sin(t * 1.7 + f.id * 2) > 0.2 ? 1 : 0.15);
    m.position.set(f.x * (0.3 + 0.7 * a), 0.13 + 1.6 * a * (1 - a) * 2 + flop * 0.22, f.z * (0.3 + 0.7 * a));
    m.rotation.set(0, f.id * 2.4 + t * 0.6, PI / 2 + sin(t * 9 + f.id) * 0.4 * flop);
    m.scale.setScalar(1.45);
  }
  for (const [id, m] of school)
    if (!live.has(id)) {
      drop3(m);
      school.delete(id);
    }
}
// ---- aiming marks ------------------------------------------------------------------------
// dark, to be seen on snow
const arcM = Q.M.basic(REAL ? '#15355a' : '#ffffff'),
  dots = Array.from({ length: 16 }, (_, i) => {
    const o = track3(stand(Q.ballG, arcM, { order: 6 }));
    o.scale.setScalar(0.085 - i * 0.002);
    o.visible = false;
    return o;
  }),
  goal = track3(stand(new T.RingGeometry(0.42, 0.52, 36).rotateX(-PI / 2), Q.M.basic('#ffd83d'), { order: 3 }));
goal.visible = false;
const leadDot = track3(stand(Q.ballG, Q.M.basic('#ffd83d'), { order: 7 }));
leadDot.scale.setScalar(0.09);
leadDot.visible = false;
const laneM = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.62, depthWrite: false, toneMapped: false }),
  lane = new T.Mesh(new T.PlaneGeometry(0.34, 1).rotateX(-PI / 2).translate(0, 0, 0.5), laneM),
  tipG = (() => {
    const g = new T.BufferGeometry();
    g.setAttribute(
      'position',
      new T.Float32BufferAttribute(
        [-0.42, 0, 0, 0.42, 0, 0, 0, 0, 0.62].map((v, i, a) => a[i]),
        3,
      ),
    );
    g.setIndex([0, 2, 1]);
    return g;
  })(),
  laneTip = new T.Mesh(tipG, laneM);
laneM.side = T.DoubleSide;
for (const o of [lane, laneTip]) {
  o.renderOrder = 3;
  o.visible = false;
  o.frustumCulled = false;
  deck.add(o);
}
// The arc of a wound-up snowball: dots along the way it will really fly, and a ring where it comes down. Longer the longer you hold.
function arcMarks(p) {
  const [qx, qz] = I.aim ? aimNow(p) : S.autoAim(s, p),
    ax = qx / (hypot(qx, qz) || 1),
    az = qz / (hypot(qx, qz) || 1),
    w = S.power(p.chg, solo()),
    { L, hit } = S.flight(s, p, atan2(ax, az), w),
    dx = V[me].k.x - p.x,
    dz = V[me].k.z - p.z,
    n = min(dots.length, max(4, Math.round(L.length * 0.62)));
  for (let i = 0; i < n; i++) {
    const u = (0.12 + (0.86 * i) / (n - 1)) * (L.length - 1),
      k = min(L.length - 2, Math.floor(u)),
      f = u - k,
      a = L[k],
      b = L[k + 1],
      d = dots[i];
    d.mat = w.perfect ? hotM : hit ? lateM : arcM;
    d.scale.setScalar((REAL ? 0.1 : 0.085) * (REAL ? 1 + 0.1 * hypot(a[0] - p.x, a[2] - p.z) : 1 - i * 0.02) * (0.85 + 0.3 * w.c));
    d.visible = true;
    // seen from behind it starts at the flipper with the ball in it, or the whole arc would lie on one spot behind the mark
    const side = (downNow === 1 ? -0.42 : downNow === 2 ? 0.4 : 0) * (1 - i / (n - 1)) ** 1.5;
    d.position.set(a[0] + (b[0] - a[0]) * f + dx - az * side, a[1] + (b[1] - a[1]) * f - (downNow === 2 ? abs(side) * 0.6 : 0), a[2] + (b[2] - a[2]) * f + dz + ax * side);
  }
  if (hit) return;
  const e = L[L.length - 1];
  goal.visible = true;
  goal.position.set(e[0] + dx, max(0.03, e[1] - 0.02), e[2] + dz);
  goal.scale.setScalar(0.75 + 0.6 * w.c);
}
// Where a quick snowball meets a rival who is on the move, once the mark is near them.
function leadMark(p) {
  if (!downNow || p.gun || p.ammo < 1 || !live() || !S.active(p) || s.over || s.wait > 0 || p.nest >= 0 || p.dug) return;
  const q = rivalAt(p, 0.16);
  if (!q || hypot(q.vx, q.vz) < 1.2) return;
  const [x, z] = S.lead(p, q, S.power(p.chg, solo()).v);
  leadDot.visible = true;
  leadDot.position.set(p.x + x, q.y + 1, p.z + z);
}
function aimMarks(p) {
  lane.visible = laneTip.visible = leadDot.visible = false;
  goal.scale.setScalar(1);
  if (!demo) leadMark(p);
  if (!p.gun && !has(p, 'giant') && !has(p, 'rapid')) {
    dots.forEach(d => (d.visible = false));
    goal.visible = false;
    if (I.hold && !I.block && p.chg > S.TUNE.tap && S.active(p) && !demo && !s.over) arcMarks(p);
    return;
  }
  const on = I.aim && (I.hold || I.exact) && S.active(p) && !demo && !s.over && !(downNow === 2 && !S.WEAPONS[p.gun]?.lob);
  dots.forEach(d => {
    d.visible = false;
  });
  goal.visible = false;
  if (!on) return;
  const [ax, az] = aimNow(p),
    D = clamp(hypot(ax, az), 1.6, 13),
    ux = ax / hypot(ax, az),
    uz = az / hypot(ax, az),
    W = p.gun && S.WEAPONS[p.gun],
    flat = !W?.lob,
    v = 11,
    t = D / v,
    g = S.G,
    vy = (0.6 - 1.25) / t + (g * t) / 2,
    X0 = V[me].k.x,
    Z0 = V[me].k.z;
  let far = !W ? S.power(p.chg, solo()).r : flat ? W.melee || min(13, W.range || 0) || { flame: 4 }[p.gun] || 9 : D;
  let block = false;
  if (flat && !W?.melee) {
    const w = solo() ? S.barrier(s, p, ux, uz, far, S.EYE + p.y) : S.sight(s, X0, Z0, X0 + ux * far, Z0 + uz * far, 0.8);
    if (w) {
      far = max(0.8, w.d - (solo() ? -0.3 : 0.3));
      block = true;
    }
  }
  if (flat) {
    const hot = p.chg >= S.TUNE.win[0] && p.chg <= S.TUNE.win[1],
      yaw = atan2(ux, uz),
      n = max(0.2, far - 0.95 - (block ? 0 : 0.5));
    laneM.color.set(hot ? '#ffc51f' : W ? '#ff5a3c' : hot ? '#ffc51f' : block ? '#5d7f8f' : '#ffffff');
    laneM.opacity = hot ? 0.9 : 0.62;
    lane.visible = true;
    lane.position.set(X0 + ux * 0.95, 0.04, Z0 + uz * 0.95);
    lane.rotation.y = yaw;
    lane.scale.z = n;
    laneTip.visible = !block;
    laneTip.position.set(X0 + ux * (0.95 + n), 0.04, Z0 + uz * (0.95 + n));
    laneTip.rotation.y = yaw;
    return;
  }
  dots.forEach((d, i) => {
    if (i > 10) return;
    const u = (i + 1.5) / 12;
    d.mat = block ? lateM : p.chg >= S.TUNE.win[0] && p.chg <= S.TUNE.win[1] ? hotM : meM;
    d.visible = true;
    d.position.set(X0 + ux * far * u, flat ? 0.1 : 1.25 + vy * t * u - (g * t * t * u * u) / 2, Z0 + uz * far * u);
  });
  if (!flat) {
    goal.visible = true;
    goal.position.set(X0 + ux * D, 0.03, Z0 + uz * D);
  }
}
// Snowballs: help for whoever points at the rival, and just as much for whoever points ahead of them.
function snowAim(p, x, z, v) {
  const cone = (kind ? 1.5 : 1) * (downNow ? (mouseLook ? 0.06 : 0.15) : I.exact ? 0.05 : 0.13),
    off = q => (q ? abs(wrapAng(atan2(q[0], q[1]) - atan2(x, z))) : 9),
    a = S.assist(s, p, x, z, cone, 0.5, v),
    b = S.assist(s, p, x, z, cone, 1, v);
  return off(b) < off(a) ? b : a;
}
function aimNow(p) {
  const m = min(1, hypot(...I.aim)),
    l = hypot(...I.aim) || 1,
    d = I.exact ? hypot(...I.exact) : 2.5 + m * 8.5,
    x = I.aim[0] / l,
    z = I.aim[1] / l;
  const w = p.gun ? 24 : S.power(p.chg, solo()).v;
  if (!p.gun && !has(p, 'giant')) return snowAim(p, x, z, w) || [x * d, z * d];
  return (
    S.assist(s, p, x, z, (kind ? 1.5 : 1) * (downNow ? (mouseLook ? 0.06 : 0.15) : I.exact ? 0.05 : p.gun ? 0.16 : 0.13) * (p.ads ? 0.7 : 1), p.gun ? (downNow ? 0 : 0.8) : 0.5, w) || [
      x * d,
      z * d,
    ]
  );
}
// ---- camera ------------------------------------------------------------------------------
const focusOn = () => {
  const p = s.P[me];
  if (!p.out || p.wolf > 0 || (V[me]?.die && V[me].die.t < 1.7)) return me;
  if (focus === null || focus < 0 || s.P[focus].out || s.P[focus].dead)
    focus =
      s.pairs && S.alive(s.P[mateOf(me)])
        ? mateOf(me)
        : solo()
          ? S.active(s.P[p.lastBy] || p)
            ? p.lastBy
            : s.P.findIndex(S.active)
          : s.P.findIndex(q => q.team === p.team && S.alive(q));
  return focus < 0 ? me : focus;
};
// ---- down on the ice: from behind, or through its eyes ------------------------------------------------
// These three are finished off the way their nearest relative does it.
const KIN = { rifle: 'minigun', smg: 'minigun', sniper: 'crossbow' };
let spinLeft = 0; // how much of a turn right round is still to come
let downNow = 0, // the view on screen this frame: 0 far, 1 close, 2 eyes
  backD = 3.2;
const eyeCam = new T.PerspectiveCamera(),
  E3 = { q: new T.Vector3(), l: new T.Vector3() };
function nextView() {
  if (!look.next()) return hint('The host has picked one view for everybody.');
  snd.click();
  viewBtn();
  I.aim = I.exact = null;
  sights = false;
  hudK = '';
  mouseLook = false;
  if (document.pointerLockElement && !look.n) document.exitPointerLock();
  if (look.n < 2) look.yaw = null; // from close to eyes you go on looking the same way
  if (look.n)
    hint(
      matchMedia('(pointer:fine)').matches
        ? 'Click to look around with the mouse. Escape lets go.'
        : 'Left thumb walks. Right thumb looks, also while it holds the fire button.',
    );
}
// Looking down the sights: aimK goes from 0 to 1. What a shot does to your aim: up it goes, and most of the way back.
let sights = false,
  aimK = 0,
  zoomTo = 1,
  kicked = 0;
const FEEL = [0.65, 1, 1.4],
  aimFeel = () => FEEL[+(Shelf.get('lf-aimfeel') ?? 1)] || 1,
  zoomed = () => 1 - (1 - zoomTo) * aimK, // what is left of the picture
  slowBy = () => 1 + (zoomed() ** 0.8 * aimFeel() - 1) * aimK;
function climb(W, p) {
  if (!downNow || !W?.rec) return;
  const k = W.rec * (p.ads ? 0.62 : 1);
  look.pitch = min(0.5, look.pitch + k);
  look.yaw += r2() * k * 0.5;
  kicked += k * 0.72;
}
function sighting(dt, p, mine) {
  const W = S.WEAPONS[p.gun];
  if (W?.zoom) zoomTo = W.zoom;
  aimK += ((mine && p.ads ? 1 : 0) - aimK) * (1 - Math.exp(-15 * dt));
  if (aimK < 0.004) aimK = 0;
  const d = kicked * min(1, dt * 6);
  kicked -= d;
  if (mine) look.pitch = max(-0.62, look.pitch - d);
}
const viewBtn = () => paintView($('bView'), look.n, look.lock !== null);
// Where the middle of the screen points, as a direction from the penguin itself. Close up the camera sits to one side,
// so this is worked out from whatever the middle of the screen is resting on.
function sightLine(p) {
  const f = [sin(look.yaw), cos(look.yaw)];
  let D = 9,
    ox = 0,
    oz = 0;
  if (downNow === 1 && gapAt < 0) {
    ox = -f[1] * 0.5;
    oz = f[0] * 0.5;
    let best = 1.1;
    for (const q of s.P) {
      if (q.team === p.team || !S.alive(q) || !S.seen(p, q)) continue;
      const dx = q.x - p.x - ox,
        dz = q.z - p.z - oz,
        d = dx * f[0] + dz * f[1],
        e = abs(dx * f[1] - dz * f[0]);
      if (d > 0.8 && d < (S.WEAPONS[p.gun]?.range || 17) && e < best) {
        best = e;
        D = d;
      }
    }
  }
  const x = ox + f[0] * D,
    z = oz + f[1] * D,
    l = hypot(x, z) || 1,
    m = clamp(0.42 + look.pitch * 1.5, 0.02, 1); // looking up throws grenades further
  I.exact = null;
  I.aim = [(x / l) * m, (z / l) * m];
}
// How far up or down a shot has to go to hit what the mark is on, and how far off that is. Worked out along the camera's own line.
const lineV = new T.Vector3();
// Aim help, for thumbs only: once the mark is near a rival, the view goes along with part of their movement (and makes up for part
// of yours). It never picks a target by itself and never pulls the trigger.
let helpOn = Shelf.get('lf-aimhelp') !== '0',
  helpQ = null,
  helpA = 0;
function rivalAt(p, cone) {
  const P = eyeCam.position,
    reach = min(30, S.WEAPONS[p.gun]?.range || 14);
  let on = null,
    bs = 1;
  for (const q of s.P) {
    if (q === p || q.team === p.team || !S.active(q) || !S.seen(p, q)) continue;
    const d = hypot(q.x - P.x, q.z - P.z),
      e = abs(wrapAng(atan2(q.x - P.x, q.z - P.z) - look.yaw)) / (cone + 0.9 / max(2, d));
    if (d < reach && d > 1.2 && e < bs && (solo() ? S.clearShot(s, p, q.x - p.x, q.z - p.z, q.y) : !S.sight(s, p.x, p.z, q.x, q.z, 1.3))) {
      bs = e;
      on = q;
    }
  }
  return on;
}
function aimHelp(p) {
  const was = helpQ;
  helpQ = null;
  if (!helpOn || mouseLook || s.over || !S.active(p) || p.nest >= 0 || p.dug || S.WEAPONS[p.gun]?.lob) return;
  if (lookT.id === null && gunT.id === null && !p.ads) return;
  const q = rivalAt(p, 0.03),
    a = q && atan2(q.x - eyeCam.position.x, q.z - eyeCam.position.z);
  if (!q) return;
  if (q === was) look.yaw += clamp(wrapAng(a - helpA), -0.05, 0.05) * (p.ads ? 0.6 : p.gun ? 0.45 : 0.35);
  helpQ = q;
  helpA = a;
}
function eyeLine(p) {
  if (!downNow) return {};
  eyeCam.getWorldDirection(lineV);
  const h = hypot(lineV.x, lineV.z) || 1,
    fx = lineV.x / h,
    fz = lineV.z / h,
    tan = lineV.y / h,
    P = eyeCam.position,
    back = (p.x - P.x) * fx + (p.z - P.z) * fz,
    W = S.WEAPONS[p.gun],
    reach = W?.range || (p.gun ? 17 : S.power(p.chg, solo()).r); // a harder throw is aimed further off
  let D = p.gun ? min(14, reach) : reach,
    on = null;
  let best = 1;
  for (const q of s.P) {
    if (q.team === p.team || !S.alive(q) || !S.seen(p, q)) continue;
    const dx = q.x - P.x,
      dz = q.z - P.z,
      u = dx * fx + dz * fz - back,
      e = abs(dx * fz - dz * fx);
    if (u > 0.5 && u < reach + 1 && e < best) {
      best = e;
      D = u;
      on = q;
    }
  }
  let y = P.y + tan * (back + D);
  if (y < 0.05 && tan < 0) {
    D = max(1.5, P.y / -tan - back); // the ground comes first
    y = 0.05;
  } else if (on) {
    // a little mercy: just over or just under somebody counts as on them
    const m = mouseLook ? 0.06 : 0.12 + D * 0.03,
      lo = max(0, on.y) + 0.2,
      hi = max(0, on.y) + 1.45;
    if (y > hi && y < hi + m) y = hi;
    if (y < lo && y > lo - m) y = lo;
  }
  return { pit: atan2(y - (max(0, p.y) + S.EYE), D), aimD: D };
}
// What the camera bumps into: walls (windows count as wall) and trees. Not furniture: that steps out of the picture instead.
let solidK = null;
const solid = { C: [], T: [], wall: [] };
function room4(X, Z, x, z, y, up) {
  const k = [LAND, s.wall, s.wall.length, s.T, s.T.length];
  if (!solidK || k.some((v, i) => v !== solidK[i])) {
    solidK = k;
    solid.T = solo() ? s.T.filter(([a, b]) => !LAND.hides.some(q => q[2] !== 'tree' && hypot(q[0] - a, q[1] - b) < 0.05)) : s.T;
    solid.wall = s.wall.map(b => (b.open ? { ...b, open: false } : b));
  }
  solid.C = s.C;
  const w = S.sight(up ? { ...solid, T: solid.T.filter(q => hypot(q[0] - X, q[1] - Z) > q[2] + 0.1) } : solid, X, Z, x, z, y),
    l = hypot(x - X, z - Z);
  // up on a roof there are chimneys, masts and other roofs to keep out of
  const h = solo() && y > 2.2 && S.ray(s, LAND, X, y, Z, x, y, z);
  return min(w ? min(l, w.d ?? l) : l, h ? h.t * l : l);
}
// Inside a hiding place you look out through a gap, from where your penguin really is, whichever of the two low views is on:
// a camera behind it would be in the wall. Out in the open, the close view circles the thing instead.
let gapAt = -1, // the hiding place being looked out of
  nestWas = -1;
const GAP = { locker: 1.42, crate: 1.05, barrel: 1.15, bed: 0.72, snowman: 1.4, log: 0.72, chimney: 1.2, hearth: 0.75, hole: 0.42, vent: 0.45 };
function settleIn(p) {
  // turn to face the room rather than the wall behind
  const far = a => room4(p.x, p.z, p.x + sin(a) * 9, p.z + cos(a) * 9, 1.2 + max(0, p.y));
  look.pitch = 0;
  spinLeft = 0;
  if (far(look.yaw) > 3.2) return;
  let best = look.yaw,
    bs = -9;
  for (let i = 0; i < 16; i++) {
    const a = look.yaw + (i / 16) * 2 * PI,
      v = far(a) + 0.5 * far(a + 0.35) + 0.5 * far(a - 0.35) - 0.4 * abs(wrapAng(a - look.yaw));
    if (v > bs) {
      bs = v;
      best = a;
    }
  }
  look.yaw = best;
}
function groundCam(dt, t, p, X, Z, tall) {
  const mine = p.i === me && (!p.out || p.wolf > 0);
  sighting(dt, p, mine);
  if (look.yaw === null) look.yaw = s.wait > 0 ? atan2(-X || 0.01, -Z) : p.yaw; // the way your penguin already faces
  if (mine) {
    // two taps: swing right round. And walking sideways brings the view along, so one thumb is enough to get about
    const u = min(spinLeft, 11 * dt);
    spinLeft -= u;
    look.yaw += u;
    if (lookT.id === null && gunT.id === null && !mouseLook && !p.gun && I.sy < 0.45 && abs(I.sx || 0) > 0.3 && t - lookT.last > 0.45)
      look.yaw -= I.sx * 1.25 * dt;
    if (lookT.id !== null || gunT.id !== null) lookT.last = t;
  }
  if (mine) aimHelp(p);
  const nest = mine && p.nest >= 0 && !V[me].die ? p.nest : -1,
    nk = nest >= 0 && LAND.hides[nest];
  if (nest !== nestWas) {
    if (nest >= 0) settleIn(p);
    backD = 0.75; // in or out, the camera starts from the penguin and eases back, never through a wall
    nestWas = nest;
  }
  gapAt = nk && nk[2] !== 'tree' && (look.n === 2 || nk[3] >= 0) ? nest : -1; // up a tree there is no gap, only needles: look at it from outside
  if (!mine) look.yaw += wrapAng(p.yaw - look.yaw) * (1 - Math.exp(-3 * dt));
  // through your own eyes there is no seeing your own emote, so step outside for it
  downNow = look.n === 2 && mine && !(V[me].k.moodT > 0) && S.active(p) && !V[me].die && !(p.nest >= 0) && !p.dug && !p.frozen && !p.fell ? 2 : 1;
  const y0 = max(0, V[p.i].die || p.wolf > 0 ? 0 : V[p.i].k.y),
    f = [sin(look.yaw), cos(look.yaw)],
    r = [-f[1], f[0]],
    cp = cos(look.pitch),
    sp = sin(look.pitch),
    home = p.house >= 0;
  shake *= Math.exp(-8 * dt);
  const q = calm ? 0 : shake,
    j = [sin(t * 38) * q * 0.1, sin(t * 33 + 2) * q * 0.1];
  let P, L;
  if (gapAt >= 0) {
    const go = max(0.05, min(0.5, room4(p.x, p.z, p.x + f[0], p.z + f[1], 1.2 + y0) - 0.22)),
      y = max(0, p.y) + (GAP[nk[2]] ?? 1.1) + (calm ? 0 : sin(t * 2.2) * 0.012);
    P = [p.x + f[0] * go + j[0], y + j[1], p.z + f[1] * go];
    L = [P[0] + f[0] * cp * 6, P[1] + sp * 6 - 0.2, P[2] + f[1] * cp * 6];
    backD = 0.75;
  } else if (downNow === 2) {
    const step = calm ? 0 : sin(t * 11) * 0.022 * min(1, hypot(p.vx, p.vz) / 5);
    P = [X + f[0] * 0.1 + j[0], y0 + 1.3 + step - (p.dash > 0 ? 0.35 : 0) + j[1], Z + f[1] * 0.1];
    L = [P[0] + f[0] * cp * 6, P[1] + sp * 6 - 0.35, P[2] + f[1] * cp * 6];
    backD = 0.6;
  } else {
    // behind one shoulder, and nearer whenever there is something in the way
    const want = (nk && nk[2] === 'tree' ? 6.5 : home ? 2.4 : tall ? (REAL ? 4.2 : 5.3) : 3.7) * (1 - 0.45 * aimK),
      a = 0.2 - look.pitch * 0.9,
      top = 1.5 + 0.1;
    let d = want;
    const ex = X - f[0] * want * cos(a) + r[0] * 0.5,
      ez = Z - f[1] * want * cos(a) + r[1] * 0.5;
    {
      const l = hypot(ex - X, ez - Z),
        w = room4(X, Z, ex, ez, 1.3 + (p.y > 1.6 ? p.y : 0), !!nk);
      if (w < l - 0.01) d = max(0.75, min(want, w - 0.35));
    }
    backD += (d - backD) * (d < backD ? 1 - Math.exp(-22 * dt) : 1 - Math.exp(-5 * dt));
    const sd = 0.5 * min(1, backD / 1.6);
    P = [X - f[0] * backD * cos(a) + r[0] * sd + j[0], max(0.35, y0 + top + sin(a) * backD * 1.1 + j[1]), Z - f[1] * backD * cos(a) + r[1] * sd];
    P[1] += clamp((1.7 - backD) / 1) * 0.55; // backed against a wall: look over its head, not into it
    if (home) P[1] = min(P[1], 1.95);
    if (!solo() && S.MAPS[s.map].boards) {
      // over the boards, but short of the front row, and high enough to look down on your penguin
      const q = hypot(P[0], P[2]),
        rim = S.rim(s, P[0], P[2]),
        out = clamp((q - rim + 0.2) / 1.2);
      if (q > rim + 1.4) {
        P[0] *= (rim + 1.4) / q;
        P[2] *= (rim + 1.4) / q;
      }
      if (out > 0) P[1] += (y0 + 2.15 - max(0, look.pitch) * 1.3 - P[1]) * out;
      P[1] = max(P[1], 1.45);
    }
    L = [X + r[0] * sd + f[0] * 5, y0 + (tall ? 0.95 : 1.15) + look.pitch * 5, Z + r[1] * sd + f[1] * 5];
  }
  F.clearFor(gapAt, gapAt < 0 && downNow === 1 ? [P[0], P[2], X, Z] : null);
  C.x = X;
  C.z = Z;
  view.track = { p: P, l: L, w: 1 };
  view.fovR = ((downNow === 2 || gapAt >= 0 ? (tall ? 88 : 66) : tall ? 76 : 58) + (calm ? 0 : (p.dash > 0 ? 5 : p.runT > 0.45 ? 4 : 0) - min(3, q * 4))) * zoomed();
  const sc = $('scope');
  sc.hidden = !(aimK > 0.8 && S.WEAPONS[p.gun]?.scope && mine);
  eyeCam.position.set(...P);
  eyeCam.lookAt(...L);
}
// Your own flippers, and whatever is in them, when looking through your penguin's eyes.
const hands = new T.Group(),
  arms = [-1, 1].map(() => {
    const o = new T.Mesh(new T.SphereGeometry(1, 20, 14).scale(0.068, 0.04, 0.24), new T.MeshStandardMaterial({ color: '#20242c', roughness: 0.75 }));
    o.frustumCulled = false;
    hands.add(o);
    return o;
  }),
  held = {},
  myBall = stand(Q.ballG, Q.M.snow);
for (const w in Q.HOLD) {
  hands.add((held[w] = stand(Q.GUNS[w], Q.M.steel)));
  held[w].visible = false;
}
hands.add(myBall);
track3(hands);
deck.add(hands);
hands.visible = false;
let within = false; // looking out of your penguin right now, so the penguin itself is not drawn
function handsTick(t, dt) {
  const v = V[me],
    p = s.P[me];
  if (within && downNow !== 2) v.k.p.g.visible = true; // seen from outside again
  within = hands.visible = downNow === 2;
  if (!within) return;
  v.k.p.g.visible = v.tag.visible = v.arcC.visible = false;
  arms[0].material.color.set(tint(me)).multiplyScalar(0.55);
  arms[1].material.color.copy(arms[0].material.color);
  hands.position.copy(eyeCam.position);
  hands.quaternion.copy(eyeCam.quaternion);
  const go = min(1, hypot(p.vx, p.vz) / 5),
    b = calm ? 0 : sin(t * 11) * 0.012 * go,
    tall = innerWidth < innerHeight,
    k1 = tall ? 0.6 : 0.85, // held upright the picture is narrow, so everything in your flippers is smaller
    w = tall ? 0.17 : 0.27,
    [L, R] = arms,
    g = p.gun,
    c1 = min(1, p.chg / S.TUNE.charge);
  for (const k in held) held[k].visible = false;
  for (const o of arms) o.scale.setScalar(k1);
  L.position.set(-w - 0.06, -0.36 + b, -0.62);
  L.rotation.set(0.35, -0.25, 0.3);
  R.position.set(w + 0.06, -0.36 - b, -0.62);
  R.rotation.set(0.35, 0.25, -0.3);
  myBall.visible = false;
  if (g) {
    held[g].mat = Q.RARM[p.gunR || 0];
    const o = held[g],
      u = clamp(v.sw / 0.2),
      cut = S.WEAPONS[g].melee && g !== 'saw';
    o.visible = !(g === 'grenade' && v.th < 0.3);
    o.scale.setScalar(0.62 * (tall ? 0.72 : 1));
    o.position.set(w * 0.75, -0.3 - b, -0.62 + v.rec * 0.13);
    o.rotation.set(v.rec * 0.3, PI, 0, 'YXZ');
    if (cut) {
      o.position.x = w * 0.75 - (v.sw < 0.2 ? u * w * 1.3 : 0);
      o.rotation.set(v.sw < 0.2 ? 0.2 - u * 1.1 : 0.85, PI + (v.sw < 0.2 ? 0.9 - 1.8 * u : 0.15), 0, 'YXZ');
    }
    if (g === 'saw' && p.firing > 0) o.rotation.z = r2() * 0.08;
    if (p.reT > 0) {
      // down and round while the new magazine goes in
      const u = 1 - p.reT / S.WEAPONS[g].rel,
        q = sin(min(1, u * 1.15) * PI);
      o.position.y -= 0.13 * q;
      o.rotation.z += 0.7 * q;
      o.rotation.x += 0.35 * q;
    }
    if (aimK > 0 && !cut) {
      const u = ease(aimK);
      o.position.x *= 1 - u;
      o.position.y += (-0.15 - o.position.y) * u;
      o.position.z -= 0.06 * u;
    }
    if (S.WEAPONS[g].scope && aimK > 0.7) hands.visible = false;
    R.position.set(o.position.x + 0.05, -0.38, -0.5);
    L.position.set(cut ? -w : o.position.x - 0.15, -0.4, cut ? -0.6 : -0.72);
  } else if (p.catchT > 0 || v.rc > 0) {
    L.position.set(-0.13, -0.16, -0.6);
    R.position.set(0.13, -0.16, -0.6);
    L.rotation.set(0.9, -0.5, 0);
    R.rotation.set(0.9, 0.5, 0);
  } else if (v.th < 0.32) {
    const u = v.th / 0.32;
    R.position.set(w + 0.06 - 0.16 * u, 0.02 - 0.42 * u, -0.62 - 0.2 * sin(u * PI));
    R.rotation.set(1.1 - 1.5 * u, 0.3, -0.2);
  } else {
    myBall.visible = p.ammo > 0 || p.chg > 0 || !!p.hot;
    const q = (has(p, 'giant') ? 0.1 : 0.062) * (tall ? 0.7 : 0.9) * (1 + 0.3 * c1);
    R.position.set(w + 0.05 + r2() * 0.008 * c1, -0.36 + 0.13 * c1 - b, -0.62 + 0.04 * c1);
    R.rotation.set(0.35 + 0.8 * c1, 0.25, -0.3);
    myBall.position.set(R.position.x - 0.04 * k1, R.position.y + 0.07 * k1 + q * 0.8, R.position.z - 0.17 * k1 + 0.08 * c1);
    myBall.scale.setScalar(q);
  }
}
// The mark in the middle of the screen. It fills as you wind up and turns red on somebody you would hit.
// Anybody standing right in front of the lens is left out of the picture, name, bar and all.
function stepAside() {
  V.forEach((v, i) => {
    // and what floats over the others never gets wider than about 60 pixels, however close they come
    const px = innerHeight / (2 * Math.tan((cam.fov * PI) / 360) * max(0.3, hypot(v.k.x - eyeCam.position.x, v.k.z - eyeCam.position.z)));
    v.bar.scale.setScalar(downNow ? min(1, 58 / px) : 1);
    v.am.scale.setScalar(downNow ? min(1, 90 / px) : 1);
    if (v.crown) v.crown.scale.setScalar(downNow && !pod ? min(1, 50 / (px * 0.6)) : 1);
    if (i === me && !demo) return;
    const near = downNow > 0 && !demo && !v.k.hidden && hypot(v.k.x - eyeCam.position.x, v.k.z - eyeCam.position.z) < (REAL ? 1.9 : 1.25) && abs(v.k.y - eyeCam.position.y) < 2.6;
    if (near && v.crown) v.crown.visible = false;
    if (near) v.k.p.g.visible = v.tag.visible = false;
    else if (v.aside) v.k.p.g.visible = true;
    v.aside = near;
  });
}
let hpK = '';
function myHealth() {
  const p = s.P[me],
    on = (downNow > 0 || solo()) && live() && !p.frozen && !p.out && !p.dead,
    cold = !(s.uv && 1 - p.hp / S.TUNE.hp >= p.chill / 100 && p.hp < S.TUNE.hp),
    h = on ? clamp(cold ? 1 - p.chill / 100 : p.hp / S.TUNE.hp) : -1,
    vest = on && p.vest ? clamp((p.vestN ?? S.VEST) / S.VEST) : -1,
    k = h.toFixed(2) + vest.toFixed(2);
  if (k === hpK) return;
  hpK = k;
  $('myHp').hidden = !on;
  $('myHp').style.setProperty('--u', h);
  $('myHp').className = h > 0.55 ? '' : h > 0.28 ? 'mid' : 'low';
  $('myVest').hidden = vest < 0;
  $('myVest').style.setProperty('--u', max(0.04, vest));
}
// How far whatever is in your flippers really gets.
const reachOf = (p, W) => (W ? W.range || W.melee || { flame: 4, bazooka: 24, grenade: 13 }[p.gun] || 12 : S.power(p.chg, solo()).r + 0.6);
function crosshair() {
  const x = $('xh'),
    p = s?.P[me],
    on = downNow > 0 && live() && S.active(p) && !s.over && s.wait <= 1 && !(p.nest >= 0) && !p.dug;
  x.hidden = !on;
  if (!on || !I.aim) return;
  const W = S.WEAPONS[p.gun],
    a = S.assist(s, p, ...I.aim.map(v => v / (hypot(...I.aim) || 1)), 0.1, 0.4, p.gun ? 24 : S.power(p.chg, solo()).v),
    wall = a && !solo() && S.sight(s, p.x, p.z, a[0] + p.x, a[1] + p.z, 0.8),
    blk = a && solo() ? !S.clearShot(s, p, a[0], a[1], a.y) : !!wall && wall.d < hypot(...a) - 0.4,
    d = a ? hypot(...a) : 0,
    far = reachOf(p, W),
    // red is a promise: only when the shot cannot stray wider than whoever it is on
    sure = !W?.spread || atan2(0.47, d) > S.loose(p) * 0.62,
    hot = p.chg >= S.TUNE.win[0] && p.chg <= S.TUNE.win[1];
  x.style.setProperty('--u', p.chg > S.TUNE.tap ? clamp(p.chg / S.TUNE.win[0]) : 0);
  if (W && !W.melee) x.style.setProperty('--g', clamp((Math.tan(S.loose(p)) / Math.tan((view.fovR * PI) / 360)) * innerHeight * 0.5, 5, 70).toFixed(1) + 'px');
  x.className = (a && d < far ? (blk ? 'blk ' : sure ? 'on ' : '') : '') + (hot ? 'hot ' : '') + (W && !W.melee ? 'gun ' : '') + (aimK > 0.8 && W?.scope ? 'off' : '');
}
const C = { x: 0, z: 0, ax: 0, az: 0, h: 10, b: 8, a: 0 };
function camera(dt, t) {
  downNow = 0;
  gapAt = -1;
  F.clearFor(-1, null);
  $('scope').hidden = true;
  if (showCam(t)) return;
  const asp = innerWidth / innerHeight,
    tall = asp < 1;
  let x,
    z,
    h,
    b,
    f = tall ? 56 : 43;
  if (demo && trying) {
    const p = s.P[0],
      a = p.yaw + 0.35 + (calm ? 0 : 0.3 * sin(t * 0.5));
    view.track = { p: [p.x + sin(a) * 4.4, 1.7, p.z + cos(a) * 4.4], l: [p.x, tall ? 0.1 : 0.8, p.z], w: 1 };
    view.fovR = tall ? 50 : 38;
    C.x = p.x;
    C.z = p.z;
    return;
  }
  if (demo) {
    const a = calm ? 0.4 : t * 0.12;
    view.track = { p: [sin(a) * 17, tall ? 9 : 6.5, cos(a) * 17], l: [0, tall ? -3.4 : 0.4, 0], w: 1 };
    view.fovR = tall ? 58 : 40;
    C.x = C.z = 0;
    return;
  }
  if (cut && cutCam(dt)) return;
  if (solo() && s.wait > 5) {
    // meet everyone, one at a time
    const n = clamp(((14.6 - s.wait) / 0.8) | 0, 0, 11),
      i = (me + 1 + n) % 12,
      q = s.P[i],
      u = ((14.6 - s.wait) / 0.8) % 1,
      a = atan2(q.z, q.x) + 0.5 - u * 0.16,
      R1 = hypot(q.x, q.z) - 3.7;
    if (intro !== i) {
      intro = i;
      banner(i === me ? (nick() === 'Player' ? 'You' : nick()) : NAMES[i], 'from ' + HOMES[i], '#fff', 0.8);
      snd.count(1);
    }
    const c = cos(a),
      z1 = sin(a);
    view.track = { p: [c * R1, 1.75, z1 * R1], l: [q.x, 1.12 + (tall ? 0.2 : 0), q.z], w: 1 };
    view.fovR = tall ? 52 : 40;
    C.x = s.P[me].x;
    C.z = s.P[me].z;
    C.h = 8;
    C.b = 7;
    return;
  }
  const p = s.P[focusOn()],
    d = p.wolf > 0 ? p : V[p.i].die,
    X = d ? d.x : V[p.i].k.x,
    Z = d ? d.z : V[p.i].k.z;
  x = clamp(X, -7.6, 7.6) * 0.92;
  const f1 = flip();
  const long = s.map === 'ship' ? 1 : s.map === 'ship2' ? 1.15 : 1.24;
  z = f1 * clamp(Z * f1, -8.4 * long, (tall ? 6.2 : 7.6) * long);
  if (solo()) {
    x = X;
    z = Z;
  }
  const win = s.over > 0 && s.over < 3.9 && !cut;
  if (look.n && !win && !cut) return groundCam(dt, t, p, X, Z, tall);
  h = tall ? 13 : 10.6;
  b = tall ? 8.4 : 9;
  const la = I.aim && p.i === me ? I.aim : [0, 0],
    e = 1 - Math.exp(-9 * dt);
  if (win) {
    const q = s.P.filter(p => p.team === (solo() ? s.won : s.winner) && !p.out && !p.dead);
    if (q.length) {
      x = q.reduce((a, p) => a + p.x, 0) / q.length;
      z = q.reduce((a, p) => a + p.z, 0) / q.length;
    }
    h = 4.6;
    b = 7.2;
  }
  if (solo() && !win) {
    const home = p.house >= 0;
    h += home ? 0.4 : 1.6;
    b += home ? -0.8 : 1;
  } else if (s.wait > 1.2) {
    h += 2;
    b += 2;
  }
  C.x += (x - C.x) * e;
  C.z += (z - C.z) * e;
  {
    const q = 1 - Math.exp(-3.5 * dt);
    C.ax += (la[0] * 1.2 - C.ax) * q;
    C.az += (la[1] * 1.5 - C.az) * q;
  }
  if (solo() && !win) h += max(0, V[p.i].die ? 0 : V[p.i].k.y) * 0.9;
  C.h += (h - C.h) * e * 0.6;
  C.b += (b - C.b) * e * 0.6;
  shake *= Math.exp(-8 * dt);
  const q = shake,
    j = [sin(t * 38) * q * 0.3, sin(t * 33 + 2) * q * 0.3, sin(t * 41 + 4) * q * 0.25],
    lx = C.x + C.ax,
    lz = C.z + C.az - f1 * (win ? 0 : tall ? 0.9 : 2.3);
  view.track = { p: [lx + j[0], C.h + j[1], lz + C.b * f1 + j[2]], l: [lx + j[0] * 0.4, win ? 0.7 : 0.2, lz + j[1] * 0.3], w: 1 };
  if (window.brawl?.spy) view.track = window.brawl.spy;
  view.fovR = f - (calm ? 0 : min(4, q * 5));
}
// ---- the words and buttons on top --------------------------------------------------------
const TIPS = [
  ['Tap Throw for a quick one. Hold for a long, hard one.', 'throw', e => e.c > 0.5 || e.perfect],
  ['Slide just before a snowball hits to dodge it.', 'dodge', () => true],
  ['Stand still and tap Catch as a snowball arrives. Then throw it back.', 'catch', e => e.i === me],
  ['Slide into a frozen rival to shove them.', 'shove', e => e.by === me],
  ['Walk up to a frozen rival and tap Finish.', 'exec', e => e.by === me],
];
let tip = +(save('tip') || 0),
  tipT = 0;
// ---- the warm-up before somebody's very first match: move, throw, dodge. Nobody else does anything until it is over.
let drill = null;
const DRILL = [
  ['Drag on the left side to move', () => hypot(s.P[me].x - drill.x, s.P[me].z - drill.z) > 2.2],
  ['Tap Throw, or hold it to throw harder', () => drill.did === 'throw'],
  ['Keep moving and tap Slide to dodge', () => drill.did === 'dash'],
];
function drillOn() {
  drill = { i: 0, t: 0, ok: 0, did: '', x: s.P[me].x, z: s.P[me].z };
  s.drill = true;
  s.wait = 0.01;
  $('bSkip').hidden = false;
  banner('Warm-up', 'Nobody fights back yet', '#fff', 1.6);
}
function drillOff() {
  drill = null;
  $('bSkip').hidden = true;
  $('tip').hidden = true;
}
function drilled() {
  // on to the real thing
  if (!drill) return;
  drillOff();
  play();
}
function drillTick(dt) {
  drill.t += dt;
  const L = DRILL[drill.i];
  $('tip').hidden = false;
  $('tip').textContent = L ? L[0] : 'That’s it. Here they come!';
  if (L && L[1]() && !drill.ok) {
    drill.ok = drill.t;
    snd.ding();
  }
  if (L && drill.ok && drill.t > drill.ok + 0.7) Object.assign(drill, { i: drill.i + 1, ok: 0, did: '', x: s.P[me].x, z: s.P[me].z });
  if (!L) drill.end ||= drill.t;
  if (drill.t > 30 || (drill.end && drill.t > drill.end + 1.2)) drilled();
}
$('bSkip').onclick = drilled;
function coach(dt) {
  if (drill && !demo) return drillTick(dt);
  // the small lines make way for the big words. Not called 'big': that is a button's class, and changed the font of everything
  document.body.classList.toggle('shout', nowT < busyT);
  document.body.classList.toggle('stars', nowT < skyT); // and for the fallen
  if (hintT > 0 || (solo() && !tour(dt))) {
    // one thing at a time: a tip waits until the big words are gone
    if (!(solo() && nowT < busyT)) hintT = max(0, hintT - dt);
    $('tip').hidden = !(hintT > 0) || s.over > 0 || (solo() && nowT < busyT);
    if (!$('tip').hidden) wipeLine();
    return;
  }
  if (solo()) return;
  const on = !solo() && tip < TIPS.length && s.wait <= 0 && !s.over && S.active(s.P[me]) && (tip < 3 || s.P.some(p => p.team && p.frozen));
  $('tip').hidden = !on;
  if (on) wipeLine();
  if (!on) return;
  $('tip').textContent = TIPS[tip][0];
  if ((tipT += dt) > 16) learned();
}
// The first time in the Flipper Games: what matters, when it matters.
const TOUR = [
  [5, 'Grab loot. The best is in the middle, but so is everybody else.'],
  [22, 'Tap Hide to dig into the snow, or to climb into something with a gold ring.'],
  [45, 'Go indoors to search for gear. Nobody outside can see you.'],
  [64, 'The storm closes soon. Follow the arrow to the safe ring.'],
];
let tour1 = +(save('tour') || 0),
  throwTip = tour1 > 0 || tip > 0; // knows how to throw already
function tour() {
  if (demo || s.wait > 0 || tour1 >= TOUR.length || s.seek || s.P[me].out) return false;
  if (!throwTip && S.LEN.games - s.clock >= 14) {
    $('tip').textContent = TIPS[0][0];
    hintT = 6;
    return (throwTip = true) && false;
  }
  if (S.LEN.games - s.clock >= TOUR[tour1][0]) {
    $('tip').textContent = TOUR[tour1][1];
    hintT = 6;
    save('tour', ++tour1);
  }
  return false;
}
function learned() {
  tip++;
  tipT = 0;
  save('tip', tip);
}
let hudK = '',
  hurtT = 0;
const myT = () => s.P[me]?.team ?? 0;
// from: where it came from. Only that side of the screen flashes, so you know which way to turn.
function hurtFx(c, from) {
  const h = $('hurt'),
    p = s.P[me];
  h.style.setProperty('--c', c);
  const far = from && hypot(from.x - p.x, from.z - p.z) > 0.3;
  h.classList.toggle('from', !!far);
  if (far) {
    const dx = from.x - p.x,
      dz = from.z - p.z,
      a = downNow
        ? atan2(-(sin(look.yaw) * dx + cos(look.yaw) * dz), sin(look.yaw) * dz - cos(look.yaw) * dx)
        : atan2(dz * flip(), dx * flip()),
      k = 1 / max(abs(cos(a)), abs(sin(a)));
    h.style.setProperty('--hx', (50 + 50 * k * cos(a)).toFixed(1) + '%');
    h.style.setProperty('--hy', (50 + 50 * k * sin(a)).toFixed(1) + '%');
  }
  h.classList.remove('go');
  void h.offsetWidth;
  h.classList.add('go');
}
const pips = t =>
  s.P.filter(p => p.team === t)
    .map(p => `<i class="${p.out || p.dead ? 'x' : p.frozen ? 'f' : ''}"></i>`)
    .join('');
// Hide and Seek: whoever hunts first keeps their eyes shut while the others run.
let blind = null;
function seekHud(p) {
  const shut = s.seek && !s.over && counting(s) && p.team === 0;
  $('blind').hidden = !shut;
  if (shut) $('blind').firstChild.textContent = Math.ceil(COUNT - elapsed(s));
  if (s.seek && blind && !counting(s) && s.wait <= 0 && !s.over) {
    snd.horn();
    banner('Ready or not!', p.team === 0 ? 'Go and find them. A snowball is enough' : 'The hunters are coming', '#ffd83d', 2);
  }
  blind = s.seek && counting(s);
}
function hud() {
  const p = s.P[me],
    sec = max(0, Math.ceil(s.clock)),
    W = p.gun && S.WEAPONS[p.gun],
    k = [
      s.mode,
      s.score,
      s.wins,
      sec,
      s.P.map(p => +(p.out || p.dead) + 2 * p.frozen),
      p.ammo,
      p.gun,
      Math.ceil(p.gunN),
      S.clip(p)?.n,
      p.reT > 0,
      sights,
      look.n,
      p.pows.map(o => o.k),
      !hypot(I.mx, I.mz) && !keys.KeyW && !keys.KeyA && !keys.KeyS && !keys.KeyD,
      p.cannon,
      s.lead,
      Math.ceil(s.hold),
      s.cold,
      p.fish,
      p.dashC > 0,
      Math.ceil(p.deadT),
      p.dead,
      p.frozen,
      p.bank,
      p.kills,
      p.hid,
      p.outside,
      introNow(),
      p.again > 0 && Math.ceil(p.again),
      s.bounty,
      p.cap,
      p.out,
      p.dug,
      p.nest,
      p.house,
      p.down,
      p.look > 0,
      p.dug && Math.ceil(p.air),
      solo() && s.wait <= 0 && !p.out ? JSON.stringify(nearby(s, p)) : '',
      p.gun2,
      p.gunR,
      solo() && S.offer(s, p)?.k,
      p.gad,
      p.gadN,
      !!p.trip,
      p.wolf > 0,
      p.wolfC > 0 && Math.ceil(p.wolfC),
      p.team,
      s.seek && hiders(s).length,
      s.seek && counting(s) && Math.ceil(COUNT - elapsed(s)),
      solo() && canHowl(s, p),
      focus,
      solo() && stormSay(),
      !!cut,
    ].join();
  arrows();
  $('fin').hidden = !!cut || !S.finishable(s, p);
  $('dash').style.setProperty('--u', clamp(1 - p.dashC / S.TUNE.dashCool));
  $('mash').style.setProperty('--u', clamp(p.thaw));
  if (k === hudK) return;
  hudK = k;
  document.body.classList.toggle('solo', solo());
  const wolf = solo() && p.out && p.wolf > 0;
  document.body.classList.toggle('done', solo() && p.out && !wolf);
  document.body.classList.toggle('wolf', !!wolf);
  seekHud(p);
  document.body.classList.toggle('intro', introNow());
  const Zs = solo() && s.zone;
  for (const t of [0, 1])
    if (solo()) {
      $('t' + t).querySelector('span').textContent = s.seek ? (t ? 'Found' : 'Hiding') : t ? 'KOs' : 'Left';
      $('t' + t).querySelector('.n').textContent = s.seek
        ? t
          ? 10 - hiders(s).length
          : hiders(s).length
        : t
          ? p.kills
          : s.P.filter(S.standing).length;
      $('t' + t).querySelector('.pips').innerHTML = '';
      $('t' + t).classList.toggle('king', !!t && !s.seek && s.bounty === me);
    } else {
      $('t' + t).querySelector('span').textContent = TEAM[t];
      $('t' + t).querySelector('.pips').innerHTML = pips(t);
      $('t' + t).querySelector('.n').textContent = s.mode === 'freeze' ? s.wins[t] : s.score[t];
    }
  $('clock').textContent = ((sec / 60) | 0) + ':' + String(sec % 60).padStart(2, '0');
  $('clock').className = sec <= 10 ? 'hot' : '';
  if (solo()) {
    $('clock').textContent = stormSay();
    $('clock').className = Zs?.moving ? 'hot' : '';
  }
  const am = $('ammo');
  const cl = S.clip(p);
  if (cl) am.innerHTML = `<b>${cl.n}</b><small>${cl.rest}</small>`;
  else if (W) am.innerHTML = `<em style="width:${clamp(p.gunN / full(p.gun, p.gunR || 0)) * 100}%"></em>`;
  else if (has(p, 'rapid')) am.innerHTML = '<em style="width:100%"></em>';
  else am.innerHTML = Array.from({ length: p.cap }, (_, i) => `<i class="${i < p.ammo ? 'on' : ''}"></i>`).join('');
  am.className = cl ? 'clip' + (cl.n <= cl.of * 0.25 ? ' low' : '') : W || has(p, 'rapid') ? 'bar' : '';
  {
    const up = !p.out && !p.frozen && !p.dead && !p.dug && !(p.nest >= 0) && !s.over && s.wait <= 1 && !p.trip;
    $('hop').hidden = !up || !!drill; // one thing at a time while learning
    $('aimB').hidden = !(up && look.n > 0 && W?.zoom);
    $('aimB').setAttribute('aria-pressed', sights);
    $('rel').hidden = !(up && cl && cl.rest > 0 && cl.n < cl.of);
    $('rel').textContent = p.reT > 0 ? 'Reloading' : 'Reload';
    $('rel').classList.toggle('now', !!cl && cl.n <= cl.of * 0.25 && !(p.reT > 0));
  }
  $('what').textContent = p.outside
    ? 'Get out of the storm!'
    : p.dug
      ? `Breath: ${Math.ceil(p.air)}`
      : p.hid || p.nest >= 0
        ? 'Hidden'
        : p.cannon >= 0
          ? 'Cannon ready'
          : W
            ? S.label(s, p.gun)
            : p.pows.length
              ? p.pows.map(o => S.POWERS[o.k].name).join(' + ')
              : p.house >= 0
                ? 'Indoors'
                : p.bank && !solo()
                  ? 'Fast reload'
                  : '';
  $('what').className = W && p.gunR ? 'r' + p.gunR : '';
  $('swap').hidden = !p.gun2 || p.out;
  if (p.gun2) {
    $('swap').lastChild.textContent = S.label(s, p.gun2);
    $('swap').className = 'ui r' + (p.gun2R || 0);
  }
  {
    const c = S.offer(s, p);
    $('take').hidden = !c;
    if (c) {
      $('take').firstChild.textContent = 'Take ' + S.label(s, c.k) + (matchMedia('(hover:hover) and (pointer:fine)').matches ? ' (T)' : '');
      $('take').lastChild.textContent = 'Drop ' + S.label(s, p.gun);
      $('take').className = 'ui r' + (c.r || 0);
    }
  }
  $('gad').hidden = !p.gad || p.out || s.wait > 0;
  if (p.gad) $('gad').firstChild.textContent = { mine: 'Mine', wallkit: 'Wall', decoy: 'Decoy', sled: 'Sled' }[p.gad];
  if (p.gad) $('gad').lastChild.textContent = p.gadN > 1 ? '×' + p.gadN : '';
  $('fire2').classList.toggle('snow', !W?.auto);
  $('fire2').hidden = !((W ? look.n > 0 || !W.auto : !has(p, 'rapid') && !wolf) && !p.out && !p.frozen && !p.dug && !(p.nest >= 0) && !s.over);
  $('fireN').textContent = wolf
    ? 'Pounce'
    : W
      ? { harpoon: 'Hook', mackerel: 'Slap', katana: 'Slice', saw: 'Hold', flame: 'Hold', minigun: 'Hold', rifle: 'Hold', smg: 'Hold', grenade: 'Lob' }[p.gun] || 'Fire'
      : p.cannon >= 0
        ? 'Fire!'
        : 'Throw';
  $('dash').style.visibility = p.dug || (p.nest >= 0 && !(solo() && ways(p.nest).length)) ? 'hidden' : ''; // Get out says it already
  $('dash').firstChild.nodeValue = wolf
    ? 'Run'
    : p.trip
      ? 'Let go'
      : p.nest >= 0 && solo() && ways(p.nest).length
        ? LAND.hides[p.nest][2] === 'hole'
          ? 'Swim'
          : 'Crawl'
        : hypot(I.mx, I.mz) || keys.KeyW || keys.KeyA || keys.KeyS || keys.KeyD
          ? 'Slide'
          : 'Catch';
  {
    const on = solo() && s.wait <= 0 && !p.out && !p.frozen && !s.over && !p.trip,
      at = on && !p.dug && !(p.nest >= 0) ? nearby(s, p) : null,
      kind = at?.k === 'nest' && LAND.hides[at.n][2];
    $('hide').hidden = !on;
    $('hide').textContent =
      p.dug || p.nest >= 0
        ? 'Get out'
        : p.look > 0
          ? 'Looking'
          : at?.k === 'nest'
            ? { hole: 'Dive in', vent: 'Climb in', chimney: 'Climb in', tree: 'Climb up' }[kind] || 'Look in'
            : at?.k === 'ride'
              ? { ladder: 'Climb', snowcat: 'Hop on' }[LAND.rides[at.n].k] || 'Ride'
              : at?.k === 'switch'
                ? 'Lights out'
                : 'Hide';
    $('hide').classList.toggle('no', !at && !p.dug && !(p.nest >= 0));
    $('hide').classList.toggle('hot', !!at && at.k !== 'dig');
  }
  $('holdN').hidden = !(s.mode === 'fish' && s.lead >= 0 && !s.over);
  $('holdN').textContent =
    s.lead === myT() ? `Keep your fish! ${Math.max(0, Math.ceil(s.hold))}` : `Freeze a fish carrier! ${Math.max(0, Math.ceil(s.hold))}`;
  $('fire').className = W || p.cannon >= 0 ? 'gun' : '';
  $('mash').hidden = !(p.frozen && (s.mode === 'freeze' || p.down) && !s.over);
  $('mash').textContent = p.down
    ? p.saver >= 0
      ? 'Thawing out!'
      : 'Waiting for your partner'
    : s.cold
      ? 'Wait for a teammate!'
      : 'Tap to wiggle free!';
  $('pad').style.opacity = p.frozen || p.out ? 0.25 : 1;
  $('spec').hidden = wolf || !((p.out || (p.dead && s.mode === 'freeze')) && !s.over);
  godly(p);
  $('bNew').hidden = !(solo() && p.out && !wolf && !(p.again > 0) && !s.over && !room);
  if (solo() && p.again > 0) $('spec').textContent = p.out ? `Back in ${Math.max(1, Math.ceil(p.again))}` : 'Second chance coming up';
  else
    $('spec').textContent = solo()
      ? `Watching ${NAMES[focusOn()]}. Tap for someone else`
      : p.out
        ? 'You’re out. Cheer on your team!'
        : 'Back in ' + Math.max(1, Math.ceil(p.deadT));
}
// Out for good, but not out of things to do: a vote on the next crate, and two cocoas to give away.
let godK = '';
const introNow = () => solo() && !demo && s.wait > 2;
function godly(p) {
  const on = solo() && !demo && p.out && !(p.again > 0) && !s.over && !!s.zone && !(p.wolf > 0) && !rep,
    howls = on && canHowl(s, p),
    q = s.P[focusOn()],
    crate = on && s.drops < 2,
    can = on && X2.canGive(s, p) && S.active(q),
    k = [on, howls, p.wolfC > 0 && Math.ceil(p.wolfC), crate, can, q?.i, s.votes?.[me], p.gifts].join();
  if (k === godK) return;
  godK = k;
  $('gods').hidden = !on;
  if (!on) return;
  $('godV').hidden = !crate;
  $('godW').hidden = !howls && !(p.wolfC > 0);
  $('godW').disabled = !howls;
  $('godW').textContent = p.wolfC > 0 ? `Back as a wolf in ${Math.ceil(p.wolfC)}` : 'Come back as a wolf';
  [...$('godV').querySelectorAll('button')].forEach((b, i) => b.setAttribute('aria-pressed', s.votes?.[me] === i));
  $('godC').textContent = (p.gifts || 0) >= X2.GIFTS ? 'No cocoa left' : `Send ${NAMES[q.i]} a cocoa (${X2.GIFTS - (p.gifts || 0)})`;
  $('godC').disabled = !can;
  $('godC').hidden = q.i === me;
}
['North', 'Middle', 'South'].forEach((n, i) => {
  const b = document.createElement('button');
  b.textContent = n;
  b.onclick = () => {
    snd.click();
    X2.give(s, me, 'v', i);
    if (!s.host) (s.votes ||= {})[me] = i;
    hudK = godK = '';
  };
  $('godV').querySelector('.seg').append(b);
});
$('godW').onclick = () => {
  howl(s, s.P[me]);
  hudK = godK = '';
};
for (const k of ['swap', 'gad', 'take'])
  $(k).onpointerdown = e => {
    e.preventDefault();
    if (!live()) return;
    I[k] = true;
    drag(e);
  };
$('godC').onclick = () => {
  if (!X2.give(s, me, 'c', focusOn())) return;
  snd.offer();
  hudK = godK = '';
};
// Teaming up: one button that says whatever makes sense right now.
const spats = new Map(); // who traded hits with you, and when
let spatT = -99,
  allyQ = null;
function spat(e) {
  if (demo || !solo() || (e.k !== 'hit' && e.k !== 'hurt') || !(e.by >= 0)) return;
  const o = e.by === me ? e.i : e.i === me ? e.by : -1;
  if (o < 0 || o === me) return;
  spats.set(o, s.t);
  spatT = s.t;
}
let allyK = '',
  allyAt = 0,
  sure = 0;
function allyNow() {
  const p = s.P[me];
  if (!solo() || s.pairs || s.seek || s.wait > 0 || s.over || !S.active(p) || p.nest >= 0 || p.dug) return null;
  const pal = P2.palOf(s, p);
  if (pal) return S.active(pal) ? { k: 'part', q: pal, t: sure > performance.now() ? 'Really? Tap again' : `Turn on ${NAMES[pal.i]}` } : null;
  if (p.askT > 0 && P2.canAsk(s, s.P[p.askBy], p, 12)) return { k: 'yes', q: s.P[p.askBy], t: `Team up with ${NAMES[p.askBy]}` };
  const q0 = allyQ !== null && s.P[allyQ];
  // not in the middle of a fight, and never to whoever you are fighting: only when things are calm and they are right there
  const calmly = q => !(spats.get(q.i) > s.t - 8) && !(q.bot && q.brain?.target === me && q.firing > 0),
    can = (q, r) => P2.canAsk(s, p, q) && S.seen(p, q) && calmly(q) && hypot(q.x - p.x, q.z - p.z) < r,
    busy = spatT > s.t - 4 || p.firing > 0 || !$('tip').hidden,
    asked = s.P.find(q => q.askT > 0 && q.askBy === me && P2.canAsk(s, p, q)),
    q = asked || (busy ? null : q0 && can(q0, 6.5) ? q0 : s.P.filter(q => can(q, 5)).sort((a, b) => hypot(a.x - p.x, a.z - p.z) - hypot(b.x - p.x, b.z - p.z))[0]);
  return q ? (q.askT > 0 && q.askBy === me ? { k: 'wait', q, t: `Asked ${NAMES[q.i]}…` } : { k: 'ask', q, t: `Team up: ${NAMES[q.i]}?` }) : null;
}
function allyBtn() {
  const n = performance.now();
  if (n < allyAt) return;
  allyAt = n + 180;
  const a = allyNow(),
    k = a ? a.k + a.q.i + a.t : '';
  if (k === allyK) return;
  allyK = k;
  $('ally').hidden = !a;
  allyQ = a && a.k !== 'part' ? a.q.i : null;
  if (!a) return;
  $('ally').textContent = a.t;
  $('ally').className = 'ui ' + a.k;
  $('ally').disabled = a.k === 'wait';
}
$('ally').onclick = () => {
  const a = allyNow(),
    p = s.P[me];
  if (!a) return;
  if (a.k === 'yes') P2.accept(s, p);
  else if (a.k === 'ask') P2.propose(s, p, a.q);
  else if (a.k === 'part') {
    if (sure > performance.now()) {
      sure = 0;
      P2.part(s, me);
    } else sure = performance.now() + 2500;
  }
  snd.click();
  allyAt = 0;
};
$('talk').replaceChildren(
  ...QUICK.map((t, n) => {
    const b = document.createElement('button');
    b.textContent = t;
    b.className = 'ui';
    b.onclick = () => {
      $('talk').hidden = true;
      if (demo || !S.alive(s.P[me])) return;
      S.say(s, { k: 'chat', i: me, n });
    };
    return b;
  }),
);
$('bTalk').onclick = () => {
  $('emos').hidden = true;
  $('talk').hidden = !$('talk').hidden;
};
$('bEmo').onclick = () => {
  $('talk').hidden = true;
  if (!$('emos').hidden) return ($('emos').hidden = true);
  $('emos').replaceChildren(
    ...EMOTES.flatMap(([n0, need, tidy], n) => {
      if (!Shelf.owns('d:' + n0, need)) return [];
      const b = document.createElement('button'),
        m = document.createElement('img'),
        q = document.createElement('span'),
        as = asSeen(n);
      m.loading = 'lazy';
      m.alt = '';
      m.src = `tex/${as === COLD ? 'dance14' : (n > HOT ? 'act' : 'dance') + as}.webp?v=${PICS}`;
      q.textContent = as === COLD ? 'Brain freeze' : tidy && !taste.dirty ? tidy : n0;
      b.append(m, q);
      b.onclick = () => {
        $('emos').hidden = true;
        if (demo) return;
        if (!canAct(s.P[me])) return snd.click();
        S.say(s, { k: 'emote', i: me, n });
      };
      return [b];
    }),
    Object.assign(document.createElement('small'), { textContent: 'Moving or getting hit stops it. Earn more in the room, under emotes.' }),
  );
  $('emos').hidden = false;
};
const stormSay = () => {
  const Z = s.zone;
  if (s.wait > 0) return 'Ready';
  if (s.seek) {
    const n = max(0, Math.ceil(counting(s) ? COUNT - elapsed(s) : s.clock));
    return ((n / 60) | 0) + ':' + String(n % 60).padStart(2, '0');
  }
  if (!Z) return '';
  const n = Z.next === null ? 0 : Math.ceil(Z.next);
  return Z.moving ? 'Storm!' : n ? ((n / 60) | 0) + ':' + String(n % 60).padStart(2, '0') : 'Final';
};
const AR = Array.from({ length: 5 }, () => {
  const d = document.createElement('i');
  d.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 3l8 15-8-4-8 4z"/></svg>';
  $('arrows').append(d);
  return d;
});
// Puts an arrow at the edge of the screen toward somewhere out of sight.
function point(d, X, Z, c, always) {
  let [x, y] = shown(X, 0.8, Z);
  const w = innerWidth,
    h = innerHeight;
  if (!always && x > 8 && x < w - 8 && y > 90 && y < h - 8) return;
  const p = s.P[me],
    cx = w / 2,
    cy = h * 0.46,
    a = downNow
      ? atan2(-(sin(look.yaw) * (X - p.x) + cos(look.yaw) * (Z - p.z)), sin(look.yaw) * (Z - p.z) - cos(look.yaw) * (X - p.x))
      : atan2(Z - p.z, X - p.x),
    q = min((w / 2 - 30) / max(0.01, abs(cos(a))), (sin(a) < 0 ? cy - (h < 560 ? 84 : 150) : h - cy - (h < 560 ? 40 : 210)) / max(0.01, abs(sin(a))));
  d.style.display = '';
  d.style.color = c;
  d.style.transform = `translate(${cx + cos(a) * q - 13}px,${cy + sin(a) * q - 13}px) rotate(${a + PI / 2}rad) scale(1.25)`;
}
function arrows() {
  if (solo()) {
    AR.forEach(d => {
      d.style.display = 'none';
    });
    const p = s.P[me],
      Z = s.zone,
      m = s.P[mateOf(me)];
    if (s.over || s.wait > 0 || p.out || demo) return ($('safe').hidden = true);
    if (m && S.alive(m)) point(AR[0], m.x, m.z, m.down ? '#9fe8ff' : '#5df08a');
    // which way to the next ring, and how far
    const N = Z && ((Z.next !== null && Z.next < 40) || Z.moving || p.outside) ? Z.to : null,
      far = N ? hypot(p.x - N.x, p.z - N.z) - N.r : 0;
    $('safe').hidden = !(far > 0.5);
    if (far > 0.5) {
      $('safe').textContent = `Safe ring ${Math.ceil(far)} m`;
      $('safe').classList.toggle('hot', p.outside);
      point(AR[1], N.x, N.z, '#ffffff', true);
    }
    return;
  }
  s.P.filter(p => p.i !== me).forEach((p, n) => {
    const d = AR[n],
      hide = !S.alive(p) || s.over || (p.team === myT() && !p.frozen);
    const [x, y] = shown(p.x, 0.8, p.z),
      w = innerWidth,
      h = innerHeight,
      off = x < 8 || x > w - 8 || y < (h < 560 ? 62 : 90) || y > h - 8;
    if (hide || !off) {
      d.style.display = 'none';
      return;
    }
    const cx = w / 2,
      cy = h * 0.46,
      a = downNow
        ? atan2(-(sin(look.yaw) * (p.x - C.x) + cos(look.yaw) * (p.z - C.z)), sin(look.yaw) * (p.z - C.z) - cos(look.yaw) * (p.x - C.x))
        : atan2(y - cy, x - cx),
      q = min(
        (w / 2 - 24) / max(0.01, abs(cos(a))),
        (sin(a) < 0 ? cy - (h < 560 ? 84 : 112) : h - cy - (h < 560 ? 30 : 200)) / max(0.01, abs(sin(a))),
      );
    // somebody out of sight winding up at you, or with something on its way: their arrow swells and beats
    const M = s.P[me],
      dx = M.x - p.x,
      dz = M.z - p.z,
      l = hypot(dx, dz) || 1,
      at = !p.frozen && S.active(M) && l < 16,
      wind = at && (p.chg > 0.05 || p.firing > 0) && (sin(p.yaw) * dx + cos(p.yaw) * dz) / l > 0.8,
      fly =
        at &&
        s.B.some(o => {
          if (o.by !== p.i) return false;
          const v = hypot(o.vx, o.vz) || 1,
            u = ((M.x - o.x) * o.vx + (M.z - o.z) * o.vz) / v;
          return u > 0 && abs((M.x - o.x) * o.vz - (M.z - o.z) * o.vx) / v < 1.2;
        }),
      hot = wind || fly;
    d.classList.toggle('hot', hot);
    d.style.display = '';
    d.style.color = p.frozen && p.team === myT() ? '#9fe8ff' : hot ? '#ffd83d' : TC[p.team];
    d.style.transform = `translate(${cx + cos(a) * q - 13}px,${cy + sin(a) * q - 13}px) rotate(${a + PI / 2}rad) scale(${hot ? 1.7 + (calm ? 0 : 0.25 * sin(nowT * 18)) : 1})`;
  });
}
// ---- matches --------------------------------------------------------------------------------
let looks = [];
const skyNow = () =>
    solo()
      ? s.stormN >= 3
        ? 'night'
        : s.stormN >= 1
          ? 'dusk'
          : 'day'
      : s.map === 'ship'
        ? 'night'
        : s.map === 'rink'
          ? s.uv
            ? 'night'
            : 'dusk'
          : SKIES[sky],
  pickLand = () => (SPOTS[opt.land] ? opt.land : pick(Show.PLACES)),
  pickMap = m => (S.MAPS[m] && !S.MAPS[m].only ? m : pick(Object.keys(S.MAPS).filter(k => k !== s?.map && !S.MAPS[k].only && !S.MAPS[k].trial)));
// In the free-for-all everyone wears the color they picked, and the bots share out what is left.
function dye() {
  const used = new Set();
  dyes = [];
  for (let i = 0; i < 12; i++) {
    const c = looks[i]?.c;
    if (Number.isInteger(c) && COLORS[c] && !used.has(c)) used.add((dyes[i] = c));
  }
  for (let i = 0; i < 12; i++) if (dyes[i] === undefined) used.add((dyes[i] = COLORS.findIndex((_, n) => !used.has(n))));
}
function open(o) {
  clearBeasts();
  if (o?.uv) readyBeasts();
  bits.forEach(b => (b.body && Heavy.drop(b.body), drop3(b.o))); // out of the engine too: what stays behind in there adds up, and a full engine hangs the page
  clearLoose();
  marks.forEach(b => drop3(b.o));
  tracers.forEach(b => drop3(b.o));
  shots.forEach(m => drop3(m));
  pops.forEach(p => p.d.remove());
  bits = [];
  marks = [];
  tracers = [];
  pops = [];
  shots.clear();
  wipeLine();
  stopShow();
  prizes = null;
  busyT = 0;
  school.forEach(m => drop3(m));
  school.clear();
  if (o) {
    V.forEach(scrap);
    [...fakes.keys()].forEach(dropFake);
    V = [];
    dye();
    s = S.makeBrawl({ ...o, cast: BOTS });
    spats.clear();
    spatT = -99;
    setTaste(o.uv);
    if (!demo) {
      Comic.hush();
      Comic.open('brawl' + jokeKey, jokeKey);
    }
    solo() ? F.enter(skyNow()) : F.leave();
    V = s.P.map((p, i) => penguin(i, looks[i] || LOOKS[i]));
  } else {
    S.round(s);
    if (solo()) F.enter(skyNow());
  }
  down = [];
  two = false;
  tale = Prize.book();
  goals = demo || !solo() || s.seek ? [] : Prize.deal(s.pairs, !tour1 && !throwTip);
  $('goals').replaceChildren(...goalList());
  if (!demo && solo() && opt.help && s.P[me] && Prize.rough()) s.P[me].flask = kind = true;
  else kind = false;
  clearWolves();
  says.forEach(q => q.d.remove());
  says = [];
  intro = -1;
  $('sky').className = $('toll').className = '';
  skyT = 0;
  showWarn(0);
  if (!solo()) buildFloe(floeOf(), s.R, s.R);
  setSky(skyNow());
  if (!solo()) view.sunAt = null;
  renderer.toneMappingExposure = skyNow() === 'night' ? 1.3 : 0.95;
  Q.buildWalls(s.C, solo() ? [] : s.banks, s.map, solo() ? 1 : S.homeOf(s, 0));
  setItems([]);
  V.forEach((v, i) => {
    v.k.p.all.forEach(m => paints.set(m, m.mat));
    fresh(v);
    v.px = s.P[i].x;
    v.pz = s.P[i].z;
    v.k.yaw = s.P[i].yaw;
  });
  acc = 0;
  endCut();
  focus = null;
  look.yaw = null;
  hudK = '';
  slow = 0;
  C.x = 0;
  C.z = 9 * flip();
  C.h = 15;
  C.b = 13;
}
let voted = ''; // the map this match was voted onto
function play() {
  Object.assign(I, { mx: 0, mz: 0, hold: false, aim: null, tap: 0, shot: null, dash: false });
  wake();
  snd.click();
  if (room) return hostStart();
  if (big(opt.mode) && opt.land === 'vote' && !voted) return openVote();
  demo = false;
  Clip.reset();
  paused = false;
  keepOpts();
  sky = opt.uv ? 1 : 0;
  me = 0;
  deal(rnd());
  NAMES = ['You', ...BOTS.slice(1)];
  looks = [fitNow()];
  if (opt.mode === 'games' && champ > 0) looks[champ] = { ...LOOKS[champ], h: 'crown' };
  open({ mode: opt.mode, uv: opt.uv, skill: opt.skill, map: big(opt.mode) ? voted || pickLand() : pickMap(opt.map), pairs: opt.pairs, best: 3 });
  voted = '';
  screen('hud');
  document.body.classList.toggle('uv', opt.uv);
}
let champ = -1,
  kind = false; // a little more help with aiming this match
const keepOpts = () => {
  save('mode', opt.mode);
  save('uv', opt.uv ? '1' : '0');
  save('skill', opt.skill);
  save('map', opt.map);
  save('land', opt.land);
  save('pairs', opt.pairs ? '1' : '0');
  save('view', opt.view);
  save('help', opt.help ? '1' : '0');
};
function attract() {
  if (drill) drillOff();
  if (trying) tryOn1();
  demo = true;
  paused = false;
  sky = 0;
  $('banner').className = '';
  me = 0;
  stopShow();
  looks = [];
  closeVote();
  open({ mode: big(opt.mode) ? 'games' : 'dm', uv: false, humans: [], skill: 1, map: big(opt.mode) ? pickLand() : pickMap(opt.map) });
  s.wait = 0.01;
  screen('menu');
  paintRoom();
}
const screen = id => {
  Shelf.awake(id === 'hud' && !demo);
  for (const x of ['menu', 'hud', 'result', 'pause']) $(x).hidden = x !== id && !(x === 'hud' && id !== 'menu');
};
const crown = e => {
  if (s.match || solo()) {
    setTimeout(() => gag('win', true), 700);
    if (s.P[e.w]) quip(solo() ? e.w : s.P.findIndex(p => p.team === e.w && p.i !== me), 'win', 1);
  }
  return solo() ? finish1(e) : finish2(e);
};
function finish(e) {
  const f = s.fin;
  if (demo || !f || !V[f.v]) return crown(e);
  // everybody watches the last one go
  startCut({ kind: 'final', i: f.v, by: f.by, how: s.P[f.v].frozen ? 'freeze' : V[f.v].die?.how0 || 'shot', until: f.icy ? 3.4 : 1.9 });
  if (f.icy) {
    banner('Put him on ice!', '', '#ff4a3a', 0.9);
    snd.warn();
  }
  const o = s;
  setTimeout(() => s === o && s.over && crown(e), f.icy ? 3300 : 1800);
}
function finish2(e) {
  slow = max(slow, 0.55);
  if (e.w >= 0)
    setTimeout(() => {
      const q = s.P.find(p => p.team === e.w && S.alive(p));
      if (q) confetti(q.x, q.z, 110);
    }, 500);
  if (demo) return;
  const won = e.w === myT();
  banner(
    e.w < 0 ? 'A draw!' : TEAM[e.w] + ' win' + (s.mode === 'freeze' ? ' the round!' : '!'),
    s.mode === 'freeze' ? `${s.wins[0]} – ${s.wins[1]}` : `${s.score[0]} – ${s.score[1]}`,
    e.w < 0 ? '#fff' : TC[e.w],
    3.4,
  );
  won ? snd.win() : snd.lose();
}
function finish1(e) {
  slow = max(slow, 1.3); // the last knockout, slowly
  const w = s.P[e.w];
  if (!w) return;
  setTimeout(() => confetti(w.x, w.z, 110), 500);
  if (demo) return;
  if (s.seek) {
    const all = s.won === 0;
    banner(
      all ? 'Everybody was found!' : 'The hiders win!',
      wonBy(me) ? 'Nicely done' : all ? 'The first two hunters win' : `${hiders(s).length} never got caught`,
      '#ffd83d',
      3.4,
    );
    wonBy(me) ? snd.win() : snd.lose();
    return;
  }
  const won = wonBy(me),
    m = s.pairs && s.P[e.w ^ 1];
  champ = e.w;
  save('crown', won ? '1' : '0');
  banner(
    won ? (m ? 'You two win the Games!' : 'You win the Games!') : m ? `${NAMES[e.w]} and ${NAMES[e.w ^ 1]} win!` : NAMES[e.w] + ' wins!',
    won ? (m ? 'Last pair standing' : 'Last penguin standing') : 'You finished ' + nth(s.P[me].place || 2),
    '#ffd83d',
    3.4,
  );
  won ? snd.win() : snd.lose();
}
// What the match was worth: fish, trophies and today's challenges, the same as every other game.
let paid = '';
function payUp() {
  const id = match || String(s.seed) + s.t;
  if (demo || paid === id) return $('rF').textContent;
  paid = id;
  const p = s.P[me],
    w = solo() ? wonBy(me) : (s.mode === 'freeze' ? (s.wins[0] === s.wins[1] ? -1 : +(s.wins[1] > s.wins[0])) : s.winner) === myT(),
    n = (w ? 40 : solo() ? Math.max(8, 30 - (s.pairs ? 4 : 2) * (p.place || 6)) : 14) + Math.min(20, p.kills * 2),
    done = solo() ? goals.filter(g => g.n >= g.goal).length : 0,
    news = Shelf.finish({
      game: 'brawl',
      won: w,
      kos: p.kills,
      games: solo() && !s.seek,
      friends: !!room && G?.slots.filter(Boolean).length > 1,
      fish: n + done * Prize.WORTH,
    });
  if (solo()) {
    const r = Prize.score(s.seek ? { place: w ? 4 : 9, kos: p.kills, goals: 0 } : { place: p.place, kos: p.kills, goals: done, won: w });
    if (!s.seek) Prize.felt(p.place || 12, p.kills);
    $('rank').replaceChildren(
      Object.assign(document.createElement('b'), { textContent: r.now.i > r.before.i ? `New rank: ${r.now.name}!` : r.now.name }),
      Object.assign(document.createElement('span'), {
        textContent: r.prizes.length
          ? `You unlocked: ${r.prizes.join(', ')}`
          : r.now.next
            ? `+${r.got}. ${r.now.left} to ${r.now.next[1]}`
            : `+${r.got}`,
      }),
    );
    $('rank').style.setProperty('--u', r.now.part);
    $('rG').replaceChildren(...goalList());
    $('rA').replaceChildren(...(prizes || Prize.awards(tale, NAMES)).map(t => Object.assign(document.createElement('div'), { textContent: t })));
  }
  if (room && G) {
    const T = JSON.parse(ss('lf-bw') || '{}');
    s.P.forEach((q, i) => {
      const id = G.slots[i];
      if (id && (solo() ? wonBy(i) : q.team === (s.mode === 'freeze' ? +(s.wins[1] > s.wins[0]) : s.winner))) T[id] = (T[id] || 0) + 1;
    });
    ss('lf-bw', JSON.stringify(T));
  }
  return [`+${n + done * Prize.WORTH} fish. You have ${Shelf.fish()}.`, ...news].join('\n');
}
function results() {
  // after a first match: the big mode, and the same thing with friends
  const n = First.goes('brawl') + (paid === (match || String(s.seed) + s.t) ? 0 : 1);
  $('bPals').hidden = !!room;
  $('bGames').hidden = !!room || solo() || n > 2;
  for (const id of ['rank', 'rG', 'rA']) $(id).hidden = !solo();
  $('rF').textContent = payUp();
  $('rH').replaceChildren(
    ...(solo() ? ['Penguin', 'Knockouts', 'Place'] : ['Penguin', 'Knockouts', 'Rescues', 'Losses']).map(t =>
      Object.assign(document.createElement('th'), { textContent: t }),
    ),
  );
  if (s.seek) {
    const all = s.won === 0;
    if (wonBy(me)) save('wins', +(save('wins') || 0) + 1);
    $('rT').textContent = wonBy(me) ? 'You win!' : all ? 'The hunters win' : 'The hiders win';
    $('rS').textContent = all
      ? 'Every last one was found.'
      : `Never found: ${hiders(s)
          .map(p => (p.i === me ? 'you' : NAMES[p.i]))
          .join(', ')}`;
    $('rH').lastChild.textContent = 'Role';
    $('rH').children[1].textContent = 'Found';
    $('rB').replaceChildren(
      ...[...s.P]
        .sort((a, b) => b.team - a.team || b.kills - a.kills)
        .filter((p, n) => n < 5 || p.i === me)
        .map(p => {
          const r = document.createElement('tr');
          r.className = p.i === me ? 'me' : '';
          for (const c of [NAMES[p.i], p.kills, p.team === 1 ? 'Hid' : s.hunt0?.includes(p.i) ? 'Hunter' : 'Caught'])
            r.append(Object.assign(document.createElement('td'), { textContent: c }));
          return r;
        }),
    );
    screen('result');
    paintRoom();
    return;
  }
  if (solo()) {
    const w = s.winner,
      L = [...s.P].sort((a, b) => (a.place || 13) - (b.place || 13)),
      top = [...s.P].sort((a, b) => b.kills - a.kills)[0];
    if (wonBy(me)) save('wins', +(save('wins') || 0) + 1);
    $('rT').textContent = wonBy(me) ? 'You won the Games!' : s.pairs ? `${NAMES[w]} and ${NAMES[w ^ 1]} won` : NAMES[w] + ' won the Games';
    $('rS').textContent = wonBy(me)
      ? 'You wear the crown next time.'
      : `${top.i === me ? 'You had' : NAMES[top.i] + ' had'} the most knockouts: ${top.kills}`;
    const at = L.findIndex(p => p.i === me),
      show = L.filter((p, n) => n < 5 || p.i === me);
    $('rB').replaceChildren(
      ...show.map(p => {
        const r = document.createElement('tr');
        r.className = p.i === me ? 'me' : '';
        for (const c of [NAMES[p.i], p.kills, nth(p.place || 12)]) r.append(Object.assign(document.createElement('td'), { textContent: c }));
        return r;
      }),
    );
    screen('result');
    paintRoom();
    return;
  }
  const w = s.mode === 'freeze' ? (s.wins[0] === s.wins[1] ? -1 : s.wins[0] > s.wins[1] ? 0 : 1) : s.winner;
  if (w === myT()) save('wins', +(save('wins') || 0) + 1);
  $('rT').textContent = w < 0 ? 'It’s a draw' : w === myT() ? 'You win!' : TEAM[w] + ' win';
  const best = [...s.P].sort((a, b) => b.kills + b.saves - a.kills - a.saves)[0];
  const cruel = [...s.P].sort((a, b) => b.fins - a.fins)[0];
  $('rS').textContent =
    `${best.i === me ? 'You were' : NAMES[best.i] + ' was'} the best bird on the ice.` +
    (cruel.fins ? ` Most ruthless: ${cruel.i === me ? 'you' : NAMES[cruel.i]}, with ${cruel.fins} finished off.` : '') +
    (n < 4 && w !== myT() ? (s.P[me].kills ? ' Tip: slide just before a snowball hits to dodge it.' : ' Tip: hold Throw until the ring turns gold for the hardest throw.') : '');
  $('rB').replaceChildren(
    ...[...s.P]
      .sort((a, b) => a.team - b.team || b.kills - a.kills)
      .map(p => {
        const r = document.createElement('tr');
        r.className = 't' + p.team + (p.i === me ? ' me' : '');
        for (const c of [NAMES[p.i], p.kills, p.saves, p.deaths]) {
          const d = document.createElement('td');
          d.textContent = c;
          r.append(d);
        }
        return r;
      }),
  );
  screen('result');
  paintRoom();
}
// ---- fingers and keys --------------------------------------------------------------------------
let mouseLook = false,
  canGrab = !!HTMLElement.prototype.requestPointerLock;
const lookT = { id: null, last: -9, tap: 0 };
// Close up and through your eyes, the right thumb is never stuck: whatever it lands on, dragging from there turns the view.
const drag = e => {
  if (e.pointerType === 'mouse' || !downAt() || lookT.id !== null || e.clientX < innerWidth * 0.45) return;
  Object.assign(lookT, { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: -1e9, tap: 0 });
};
// One rule for everything in your flippers, the same as in every other game (js/hold.js): tap for a quick one, hold for a stronger one,
// and it goes when the button is let go. What pours goes on while the button is down. The left button never winds up.

// On a computer the mouse turns the view, so it is held inside the window until Escape or the pause button.
function grab() {
  if (!canGrab) return;
  try {
    const r = $('hud').requestPointerLock();
    r?.catch?.(() => (canGrab = false));
  } catch {
    canGrab = false;
  }
}
document.addEventListener('pointerlockerror', () => (canGrab = false));
document.addEventListener('pointerlockchange', () => {
  if (!document.pointerLockElement && live() && downAt() && mouseLook && !s.over && S.active(s.P[me])) pause(true);
});
const stick = { id: null },
  gunT = { id: null },
  quickT = { id: null, t: -9 }, // the left thumb's own trigger, for snowballs
  coast = { x: 0, y: 0, now: 0, t: -9, until: -9 }, // where the stick was pointing when the left thumb left it
  keys = {};
const live = () => !demo && !paused && s && me >= 0 && $('result').hidden;
const knob = (el, x, y) => {
  el.style.transform = `translate(${x}px,${y}px)`;
};
$('hud').addEventListener(
  'pointerdown',
  e => {
    if (e.target.closest('.ui')) return;
    $('talk').hidden = true;
    wake();
    if (!live()) return;
    e.preventDefault();
    if (skipShow()) return;
    const p = s.P[me];
    if (solo() && s.wait > 5.2 && !room) {
      s.wait = 5.2;
      return;
    }
    if (solo() && p.out && !(p.wolf > 0)) {
      const L = s.P.filter(S.active);
      if (L.length) focus = (L.find(q => q.i > (focus ?? -1)) || L[0]).i;
      hudK = '';
      return;
    }
    if (cut && cut.t > 0.8 && cut.kind !== 'final' && !S.active(p) && !p.frozen) return endCut();
    if (e.pointerType === 'mouse' && e.target.closest('#hide')) {
      I.hide = true;
      return;
    }
    if (p.frozen) {
      S.mash(s, p);
      if (e.pointerType !== 'mouse') return;
    }
    if (e.pointerType === 'mouse' && downAt()) {
      mouseLook = true;
      if (document.pointerLockElement !== $('hud')) {
        grab();
        if (e.button === 0 && canGrab) return;
      }
      e.button === 0 ? (I.hold = true) : S.WEAPONS[s.P[me].gun]?.zoom ? (I.sight = true) : (I.dash = true);
      return;
    }
    if (e.pointerType === 'mouse') {
      if (e.button === 0) {
        I.hold = true;
        mouse(e);
      } else I.dash = true;
      return;
    }
    if (e.isPrimary && (stick.id !== null || lookT.id !== null || gunT.id !== null)) letGo(); // the last thumb went without a word
    if (e.target.closest('#hide')) {
      I.hide = true;
      drag(e);
      return;
    }
    if (e.target.closest('#dash')) {
      I.dash = true;
      drag(e);
      return;
    }
    mouseLook = false;
    if (e.target.closest('#fire2') && !S.WEAPONS[p.gun]?.auto) {
      // The left thumb throws a quick one at once. While the right one is winding up, it calls that throw off instead.
      quickT.id = e.pointerId;
      if (coast.now - coast.t < 0.45) coast.until = coast.now + 0.4;
      if (gunT.id !== null && p.chg > S.TUNE.tap) I.cancel = I.block = true;
      else I.quick = 1;
      $('fire2').classList.add('dn');
      return;
    }
    const left = !!e.target.closest('#fire2'),
      trig = left || !!e.target.closest('#fire');
    if (downAt() && (!trig || (gunT.id !== null && !left)) && e.clientX > innerWidth * 0.45) {
      if (lookT.id === null)
        Object.assign(lookT, { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now() });
      return;
    }
    if (trig || e.clientX > innerWidth * 0.52) {
      if (gunT.id !== null) return;
      Object.assign(gunT, { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), far: false, left, shot: false });
      I.hold = true;
      I.block = false;
      $(left ? 'fire2' : 'fire').classList.add('dn');
      return;
    }
    if (stick.id === null) {
      Object.assign(stick, { id: e.pointerId, x: e.clientX, y: e.clientY });
      const q = $('pad');
      q.style.left = clamp(e.clientX, 70, innerWidth * 0.5) - 62 - $('hud').getBoundingClientRect().left + 'px';
      q.style.top = clamp(e.clientY, 160, innerHeight - 70) - 62 + 'px';
      q.style.bottom = 'auto';
    }
  },
  { passive: false },
);
addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse') {
    if (live() && downAt()) {
      if (document.pointerLockElement === $('hud') || e.buttons) look.turn(clamp(e.movementX, -160, 160), clamp(e.movementY, -160, 160), 0.0026 * slowBy());
    } else if (live()) mouse(e);
    return;
  }
  if (e.pointerId === lookT.id || (downAt() && e.pointerId === gunT.id)) {
    if (e.pointerId === gunT.id && gunT.left) return; // the left trigger only fires: the right thumb does the aiming
    const q = e.pointerId === lookT.id ? lookT : gunT;
    if (live()) look.swipe(e.clientX - q.x, e.clientY - q.y, undefined, ($('xh').classList.contains('on') ? 0.62 : 1) * slowBy()); // it slows over a rival, and through the sights
    q.x = e.clientX;
    q.y = e.clientY;
    return;
  }
  if (e.pointerId === stick.id) {
    let x = e.clientX - stick.x,
      y = e.clientY - stick.y,
      l = hypot(x, y);
    if (l > 62) {
      stick.x += x * (1 - 62 / l);
      stick.y += y * (1 - 62 / l);
      x *= 62 / l;
      y *= 62 / l;
      l = 62;
    }
    knob($('nub'), x * 0.62, y * 0.62);
    const q = l < 7 ? 0 : min(1, l / 42) / l;
    I.sx = x * q;
    I.sy = y * q;
    I.mx = x * q * flip();
    I.mz = y * q * flip();
  } else if (e.pointerId === gunT.id) {
    let x = e.clientX - gunT.x,
      y = e.clientY - gunT.y,
      l = hypot(x, y);
    if (l < 14) {
      I.aim = null;
      knob($('fire'), 0, 0);
    } else {
      const q = min(1, l / 85);
      I.aim = [(x / l) * q * flip(), (y / l) * q * flip()];
      if (l > 26) gunT.far = true;
      knob($('fire'), (x / l) * min(l, 34), (y / l) * min(l, 34));
    }
  }
});
// Everything off the glass. A phone sometimes forgets to say that a finger was lifted (a call, a swipe from the edge, a notification),
// and then a stick would stay pushed for good.
function letGo() {
  stick.id = lookT.id = gunT.id = quickT.id = null;
  coast.until = -9;
  Object.assign(I, { mx: 0, mz: 0, sx: 0, sy: 0, hold: false, aim: null, quick: 0 });
  knob($('nub'), 0, 0);
  knob($('fire'), 0, 0);
  $('fire').classList.remove('dn');
  $('fire2').classList.remove('dn');
  const q = $('pad').style;
  q.left = q.top = q.bottom = '';
}
// Letting go of a wound-up throw over this spot calls it off. Close up, dragging turns the view, so it cannot mean that as well.
const overNix = e => {
  if ($('nix').hidden) return false;
  const r = $('nix').getBoundingClientRect();
  return e.clientX > r.left - 6 && e.clientX < r.right + 6 && e.clientY > r.top - 6 && e.clientY < r.bottom + 6;
};
function nixTick() {
  const p = s.P[me],
    on = live() && downNow > 0 && gunT.id !== null && (p.chg > S.TUNE.tap + 0.05 || !!S.WEAPONS[p.gun]?.lob);
  if ($('nix').hidden === on) $('nix').hidden = !on;
}
const lift = e => {
  if (e.pointerId === lookT.id) {
    const n = performance.now();
    lookT.id = null;
    if (n - lookT.t0 > 260 || hypot(e.clientX - lookT.x0, e.clientY - lookT.y0) > 14) lookT.tap = 0;
    else if (n - lookT.tap < 380) {
      lookT.tap = 0;
      if (live()) spinLeft = PI;
    } else lookT.tap = n;
    return;
  }
  if (e.pointerType === 'mouse') {
    if (e.button === 2) return void (I.sight = false);
    if (I.block) I.block = false;
    else if (I.hold && e.button === 0 && live()) {
      const W = S.WEAPONS[s.P[me].gun];
      if (!W?.auto && !has(s.P[me], 'rapid')) I.tap = 1;
    }
    I.hold = false;
    return;
  }
  if (e.pointerId === quickT.id) {
    quickT.id = null;
    $('fire2').classList.remove('dn');
    return;
  }
  if (e.pointerId === stick.id) {
    stick.id = null;
    // the thumb may be on its way to the left trigger: carry on walking for a moment, and for longer if that is where it lands
    if (!$('fire2').hidden && hypot(I.sx, I.sy) > 0.6) Object.assign(coast, { x: I.sx, y: I.sy, t: coast.now, until: coast.now + 0.16 });
    I.mx = I.mz = I.sx = I.sy = 0;
    knob($('nub'), 0, 0);
    const q = $('pad').style;
    q.left = q.top = q.bottom = '';
  } else if (e.pointerId === gunT.id) {
    gunT.id = null;
    I.hold = false;
    $('fire').classList.remove('dn');
  $('fire2').classList.remove('dn');
    knob($('fire'), 0, 0);
    if (e.type === 'pointerup' && live()) {
      const W = S.WEAPONS[s.P[me].gun];
      if (I.block) I.block = false;
      else if (overNix(e)) I.cancel = true;
      else if (gunT.far && !I.aim && !W?.auto) I.cancel = true;
      else if (!W?.auto && !has(s.P[me], 'rapid')) {
        I.shot = I.aim ? aimNow(s.P[me]) : null;
        I.tap = 1;
        I.keep = true;
      }
    }
    I.aim = null;
  }
};
addEventListener('pointerup', lift);
addEventListener('pointercancel', lift);
for (const k of ['touchend', 'touchcancel'])
  addEventListener(
    k,
    e => {
      if (!e.touches.length && (stick.id !== null || lookT.id !== null || gunT.id !== null)) setTimeout(() => !touching && letGo(), 60);
      touching = e.touches.length;
    },
    { capture: true, passive: true },
  );
let touching = 0;
addEventListener('touchstart', e => (touching = e.touches.length), { capture: true, passive: true });
addEventListener('blur', () => live() && letGo());
for (const k of ['touchstart', 'touchmove', 'touchend'])
  $('hud').addEventListener(
    k,
    e => {
      if (!e.target.closest('.ui') && e.cancelable) e.preventDefault();
    },
    { passive: false },
  );
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('dblclick', e => e.preventDefault());
const plane = new T.Plane(new T.Vector3(0, 1, 0), 0),
  ray = new T.Raycaster();
function mouse(e) {
  ray.setFromCamera({ x: (e.clientX / innerWidth) * 2 - 1, y: 1 - (e.clientY / innerHeight) * 2 }, cam);
  if (!ray.ray.intersectPlane(plane, v3)) return;
  const p = s.P[me],
    x = v3.x - p.x,
    z = v3.z - p.z,
    l = hypot(x, z) || 1;
  I.exact = [x, z];
  I.aim = [(x / l) * min(1, l / 11), (z / l) * min(1, l / 11)];
}
$('hud').addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => {
  if (e.repeat) return;
  keys[e.code] = 1;
  if (!live()) return;
  if (e.code === 'Space') {
    e.preventDefault();
    s.P[me].frozen ? S.mash(s, s.P[me]) : (I.dash = true);
  }
  if (e.code === 'Escape' || e.code === 'KeyP') pause(true);
  if (e.code === 'KeyR' && S.clip(s.P[me])) I.reload = true;
  else if (e.code === 'KeyC' || e.code === 'KeyR') I.hide = true;
  if (e.code === 'ShiftLeft' || e.code === 'KeyZ') I.hop = true;
  if (e.code === 'KeyV') nextView();
  if (e.code === 'KeyX') I.swap = true;
  if (e.code === 'KeyG') I.gad = true;
  if (e.code === 'KeyT') I.take = true;
  if (e.code === 'Enter') skipShow();
  if (e.code === 'KeyF') I.hold = true;
  if (e.code === 'KeyX' || e.code === 'Enter') I.finish = true;
  if (e.code === 'KeyQ' || e.code === 'KeyE') {
    I.cancel = true;
    I.block = I.hold;
  }
});
addEventListener('keyup', e => {
  delete keys[e.code];
  if (e.code === 'KeyF' && I.hold) {
    I.hold = false;
    if (I.block) I.block = false;
    else I.tap = 1;
  }
});
$('fin').addEventListener('pointerdown', e => {
  e.preventDefault();
  if (live()) I.finish = true;
});
addEventListener('blur', () => {
  for (const k in keys) delete keys[k];
});
function input() {
  const kx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0),
    kz = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0),
    p = s.P[me],
    W = S.WEAPONS[p.gun],
    auto = W?.auto || has(p, 'rapid'),
    f1 = flip(),
    down = downAt() > 0 && look.yaw !== null,
    on = stick.id === null && coast.now < coast.until ? coast : { x: I.sx || 0, y: I.sy || 0 },
    [wx, wz] = down ? look.walk(kx || on.x, kz || on.y) : [kx * f1 || on.x * f1, kz * f1 || on.y * f1];
  coast.now += S.TICK;
  // what was in the flippers ran out or was swapped while the button was down: the next one waits for a new press
  if (I.gunWas !== p.gun) {
    if (I.hold && I.gunWas !== undefined) I.block = true;
    I.gunWas = p.gun;
    if (I.block) p.chg = 0;
  }
  if (down) sightLine(p);
  const o = {
    mx: wx,
    mz: wz,
    dash: I.dash,
    cancel: I.cancel,
    finish: I.finish,
    hide: I.hide,
    swap: I.swap,
    gad: I.gad,
    take: I.take,
    charge: I.hold && !I.block && (!p.gun || S.winds(p)),
    hop: I.hop,
    reload: I.reload,
    ads: down && (sights || I.sight),
    ...(down && !(p.wolf > 0) ? eyeLine(p) : {}),
    aim: I.aim && (down || I.hold || I.exact) ? I.aim : null,
  };
  if (I.dash && I.hold && p.chg > 0) I.block = true;
  I.dash = I.cancel = I.finish = I.hide = I.swap = I.gad = I.take = I.hop = I.reload = false;
  if (sights && (!W?.zoom || !S.active(p))) sights = false;
  if (p.wolf > 0) {
    // a wolf runs while the button is down, and pounces at whoever is nearest unless you point
    if ((I.tap || I.hold) && p.cool <= 0) {
      const q = s.P.filter(q => S.active(q) && q.y < 1 && hypot(q.x - p.x, q.z - p.z) < 7).sort(
        (a, b) => hypot(a.x - p.x, a.z - p.z) - hypot(b.x - p.x, b.z - p.z),
      )[0];
      o.fire = o.aim || (q ? [q.x - p.x, q.z - p.z] : [sin(p.yaw), cos(p.yaw)]);
      I.tap = 0;
    }
    return o;
  }
  if (I.quick) {
    if (W?.auto || (!W && p.ammo < 1) || ++I.quick > 24) I.quick = 0;
    else if (p.cool <= 0) {
      const was = p.chg;
      p.chg = 0; // aimed as the quick throw it is
      o.fire = I.aim ? aimNow(p) : S.autoAim(s, p);
      p.chg = was;
      o.quick = true;
      o.charge = false;
      I.quick = 0;
      return o;
    }
  }
  if ((I.hold && auto && !I.block) || I.tap) {
    if (p.cool <= 0 || W?.fuel) {
      o.fire = I.shot || (I.aim ? aimNow(p) : S.autoAim(s, p));
      I.tap = 0;
      I.shot = null;
      o.charge = false;
    } else if (I.tap && ++I.tap > 24) {
      // only a real tap may wait its turn: a button that is simply held must not leave one behind
      I.tap = 0;
      I.shot = null;
    }
  }
  return o;
}
const pause = on => {
  paused = on;
  if (on && document.pointerLockElement) document.exitPointerLock();
  lookT.id = null;
  I.sx = I.sy = 0;
  I.sight = false;
  Object.assign(I, { mx: 0, mz: 0, hold: false, aim: null, tap: 0, shot: null, quick: 0 });
  coast.until = -9;
  stick.id = gunT.id = quickT.id = null;
  knob($('nub'), 0, 0);
  knob($('fire'), 0, 0);
  $('fire').classList.remove('dn');
  $('fire2').classList.remove('dn');
  $('pG').replaceChildren(...(solo() ? goalList() : []));
  screen(on ? 'pause' : 'hud');
  snd.click();
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden && live() && !s.over && !room) pause(true);
});
$('bPause').onclick = () => {
  wake();
  pause(true);
};
$('bResume').onclick = () => pause(false);
// Back pauses a match first; pressed again it carries on. Leaving is a button on the pause card.
onBack(() => {
  if (!$('talk').hidden) return ($('talk').hidden = true);
  if (!$('pause').hidden) {
    pause(false);
    return true;
  }
  if (!live()) return false;
  pause(true);
  return true;
});
$('bQuit').onclick = () => (room ? leaveRoom() : attract());
const allHome = () => {
  paused = false;
  change({ ph: 'home' });
};
$('bEnd').onclick = () => {
  screen('hud');
  paused = false;
  change({ ph: 'lobby' });
};
$('bIsle').onclick = $('bIsle2').onclick = allHome;
$('bAgain').onclick = play;
$('bPals').onclick = () => $('bFriends').click();
const clipUp = () => ($('bClip').hidden = !Clip.ready());
Clip.onReady(clipUp);
$('bClip').onclick = async () => {
  const say = await Clip.share(room ? link() : new URL('./', location.href).href);
  if (!say) return;
  $('bClip').textContent = say;
  setTimeout(() => ($('bClip').textContent = 'Share the knockout'), 2500);
};
$('bGames').onclick = () => {
  opt.mode = 'games';
  paintOpts();
  play();
};
$('bMenu').onclick = () => (!room ? attract() : G?.host === pid ? change({ ph: 'lobby' }) : leaveRoom());
$('bPlay').onclick = () => Shelf.askName(play);
$('bNew').onclick = play;
function aimPress() {
  sights = !sights;
  snd.click();
  const p = s.P[me],
    q = sights && helpOn && p.gun && rivalAt(p, 0.1);
  if (q) look.yaw += wrapAng(atan2(q.x - eyeCam.position.x, q.z - eyeCam.position.z) - look.yaw) * 0.7; // near enough: the sights come up on them
}
for (const [id, f] of [
  ['hop', () => (I.hop = true)],
  ['aimB', aimPress],
  ['rel', () => (I.reload = true)],
])
  $(id).addEventListener('pointerdown', e => {
    e.preventDefault();
    e.stopPropagation();
    wake();
    if (!live()) return;
    f();
    drag(e);
  });
$('dash').addEventListener('click', () => {
  if (live()) I.dash = true;
});
const sound = m => {
  hush(m);
  Shelf.set('lf-mute', m ? '1' : '0');
  for (const b of document.querySelectorAll('.snd')) {
    b.setAttribute('aria-checked', !m);
  }
};
for (const b of document.querySelectorAll('.snd'))
  b.onclick = () => {
    wake();
    sound(!audio.mute);
    snd.click();
  };
// Maps still being built: a button for the owner, and for nobody else
if (role() === 'owner') {
  for (const id in S.MAPS)
    if (S.MAPS[id].trial && !S.MAPS[id].only) $('maps').append(Object.assign(document.createElement('button'), { textContent: S.MAPS[id].tag })), ($('maps').lastChild.dataset.v = id);
  for (const id of TRIALS) $('lands').append(Object.assign(document.createElement('button'), { textContent: SPOTS[id].tag })), ($('lands').lastChild.dataset.v = id);
}
const paintOpts = () => {
  const lock = !!room && G?.host !== pid;
  for (const [id, k] of [
    ['modes', 'mode'],
    ['maps', 'map'],
    ['lands', 'land'],
    ['skill', 'skill'],
  ])
    for (const b of $(id).children) {
      b.setAttribute('aria-pressed', b.dataset.v === String(opt[k]));
      b.disabled = lock;
    }
  $('uv').disabled = $('help').disabled = lock;
  $('help').setAttribute('aria-checked', opt.help);
  $('help').hidden = opt.mode !== 'games' || !room;
  $('uv').setAttribute('aria-checked', opt.uv);
  {
    const n = BRAWLS.findIndex(m => m.id === opt.mode),
      m = BRAWLS[n];
    $('howP').src = `tex/mode${n}.webp?v=${__V__}`;
    $('howT').textContent = opt.pairs && m.pairs ? m.pairs : m.line;
    $('howF').replaceChildren(
      ...(opt.pairs && m.pairs ? m.factsP : m.facts).map(t => Object.assign(document.createElement('span'), { textContent: t })),
    );
    for (const b of $('duo').children) {
      b.setAttribute('aria-pressed', String(+opt.pairs) === b.dataset.v);
      b.disabled = lock;
    }
    $('duo').hidden = opt.mode !== 'games';
    look.lock = opt.view >= 0 && opt.view < 3 ? opt.view : null;
    [...$('vws').children].forEach((b, i) => {
      b.setAttribute('aria-pressed', i === opt.view + 1);
      b.disabled = lock;
    });
    $('vwW').hidden = !room;
    $('myV').hidden = !!room;
    [...$('myVs').children].forEach((b, i) => b.setAttribute('aria-pressed', i === look.mine));
    viewBtn();
  }
  $('maps').hidden = big(opt.mode);
  $('lands').hidden = !big(opt.mode);
  $('uv').hidden = opt.mode === 'seek';
  $('who').classList.toggle('one', big(opt.mode));
  $('uvN').textContent = opt.uv
    ? taste.clean
      ? 'Real weapons. Cartoon gore. Clean jokes'
      : 'Real weapons. Cartoon gore. Dirty jokes'
    : 'Snowballs only';
  document.body.classList.toggle('uv', opt.uv);
};
const setOpt = o => {
  if (room && G?.host !== pid) return;
  Object.assign(opt, o);
  keepOpts();
  if (room && G) change({ set: { ...opt } });
  paintOpts();
  snd.click();
};
for (const [id, k] of [
  ['modes', 'mode'],
  ['maps', 'map'],
  ['lands', 'land'],
  ['skill', 'skill'],
])
  for (const b of $(id).children)
    b.onclick = () => {
      setOpt({ [k]: k === 'skill' ? +b.dataset.v : b.dataset.v });
      if ((k === 'map' || k === 'land' || (k === 'mode' && s && big(opt.mode) !== solo())) && demo) attract();
    };
$('vws').append(
  ...['Your choice', ...VIEWS].map((n, i) => {
    const b = document.createElement('button');
    b.textContent = n;
    b.onclick = () => setOpt({ view: i - 1 });
    return b;
  }),
);
$('myVs').append(
  ...VIEWS.map((n, i) => {
    const b = document.createElement('button');
    b.textContent = n;
    b.onclick = () => {
      look.set(i);
      paintOpts();
      snd.click();
    };
    return b;
  }),
);
$('bView').onclick = nextView;
const spdBtns = () => [...$('spd').children].forEach((b, i) => b.setAttribute('aria-pressed', i === speed.n));
$('spd').append(
  ...SPEEDS.map((n, i) => {
    const b = document.createElement('button');
    b.textContent = n;
    b.onclick = () => {
      speed.n = i;
      spdBtns();
      snd.click();
    };
    return b;
  }),
);
spdBtns();
// The same for looking down the sights, which wants a finer hand.
const feelBtns = () => [...$('spd2').children].forEach((b, i) => b.setAttribute('aria-pressed', i === +(Shelf.get('lf-aimfeel') ?? 1)));
$('spd2').append(
  ...SPEEDS.map((n, i) => {
    const b = document.createElement('button');
    b.textContent = n;
    b.onclick = () => {
      Shelf.set('lf-aimfeel', String(i));
      feelBtns();
      snd.click();
    };
    return b;
  }),
);
feelBtns();
// ---- turning the phone to aim ----------------------------------------------------------------------------
// Fine aim by moving the phone itself, on top of the thumb. Off unless switched on. iPhones ask first, and only after a tap.
let tilting = Shelf.get('lf-gyro') === '1';
const tiltBtn = () => $('gyro').setAttribute('aria-checked', tilting);
$('gyro').onclick = async () => {
  if (!tilting && typeof DeviceMotionEvent !== 'undefined' && DeviceMotionEvent.requestPermission) {
    try {
      if ((await DeviceMotionEvent.requestPermission()) !== 'granted') return;
    } catch {
      return;
    }
  }
  tilting = !tilting;
  Shelf.set('lf-gyro', tilting ? '1' : '0');
  tiltBtn();
  snd.click();
};
tiltBtn();
// an iPhone forgets the yes every time the page is opened: ask again on the first tap
if (tilting && typeof DeviceMotionEvent !== 'undefined' && DeviceMotionEvent.requestPermission)
  addEventListener('click', () => DeviceMotionEvent.requestPermission().catch(() => {}), { once: true });
const helpBtn = () => $('aimH').setAttribute('aria-checked', helpOn);
$('aimH').onclick = () => {
  helpOn = !helpOn;
  Shelf.set('lf-aimhelp', helpOn ? '1' : '0');
  helpBtn();
  snd.click();
};
helpBtn();
addEventListener('devicemotion', e => {
  const r = e.rotationRate;
  if (!tilting || !r || !downNow || !live() || look.yaw === null) return;
  const a = ((screen.orientation?.angle ?? window.orientation ?? 0) * PI) / 180,
    dt = min(0.05, (e.interval > 1 ? e.interval / 1000 : e.interval) || 0.016),
    // the turns about the phone's own two sides, put the right way up for how it is held
    x = ((r.alpha || 0) * cos(a) + (r.beta || 0) * sin(a)) * (PI / 180) * dt,
    y = ((r.beta || 0) * cos(a) - (r.alpha || 0) * sin(a)) * (PI / 180) * dt;
  if (abs(x) + abs(y) < 0.0004) return;
  look.yaw += y * slowBy();
  look.pitch = clamp(look.pitch + x * slowBy(), -0.62, 0.5);
});
// ---- buttons where you want them ---------------------------------------------------------------------------
const MOVE = ['fire', 'fire2', 'dash', 'hide', 'hop', 'aimB', 'rel', 'swap', 'gad', 'take'],
  spotKey = () => 'lf-btn-' + (innerWidth > innerHeight ? 'l' : 'p');
let spots = {};
function placeBtns() {
  try {
    spots = JSON.parse(Shelf.get(spotKey())) || {};
  } catch {
    spots = {};
  }
  for (const id of MOVE) {
    const q = spots[id];
    $(id).style.translate = q ? `${q[0]}px ${q[1]}px` : '';
  }
}
placeBtns();
addEventListener('resize', placeBtns);
let moving = null;
$('bMove').onclick = () => {
  screen('hud');
  document.body.classList.add('moving');
  snd.click();
};
const doneMoving = () => {
  document.body.classList.remove('moving');
  Shelf.set(spotKey(), JSON.stringify(spots));
  hudK = '';
  screen('pause');
};
$('mvDone').onclick = doneMoving;
$('mvReset').onclick = () => {
  Shelf.set(spotKey(), '{}');
  placeBtns();
};
addEventListener(
  'pointerdown',
  e => {
    if (!document.body.classList.contains('moving') || e.target.closest?.('#mover button')) return;
    e.preventDefault();
    e.stopPropagation();
    const b = e.target.closest?.(MOVE.map(q => '#' + q).join());
    if (!b) return;
    const q = spots[b.id] || [0, 0],
      r = b.getBoundingClientRect();
    moving = { b, id: e.pointerId, x: e.clientX - q[0], y: e.clientY - q[1], l: r.left - q[0], t: r.top - q[1], w: r.width, h: r.height };
  },
  true,
);
addEventListener(
  'pointermove',
  e => {
    if (moving?.id !== e.pointerId) return;
    e.stopPropagation();
    const m = moving,
      x = clamp(e.clientX - m.x, 6 - m.l, innerWidth - 6 - m.w - m.l),
      y = clamp(e.clientY - m.y, 60 - m.t, innerHeight - 6 - m.h - m.t);
    spots[m.b.id] = [Math.round(x), Math.round(y)];
    m.b.style.translate = `${Math.round(x)}px ${Math.round(y)}px`;
  },
  true,
);
for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => moving?.id === e.pointerId && (moving = null), true);
// ---- your outfit, without leaving the lobby -------------------------------------------------------------------
// Only what this phone already owns: buying is done on the island. Shares its storage with the island, so it carries over both ways.
let trying = false;
const ROWS = [
  ['h', 'Hat', HATS],
  ['e', 'Face', FACES],
  ['p', 'Neck', SCARVES],
  ['x', 'Back', PACKS],
  ['sh', 'Feet', SHOES],
];
function outfit() {
  let own = [];
  try {
    own = JSON.parse(ls('lf-own')) || [];
  } catch {}
  const all = real() !== 'player' && ls('lf-as') !== 'player',
    f = fit0(),
    wear = d => {
      ls('lf-fit', JSON.stringify({ ...f, ...d }));
      if (room) shout();
      if (room && G?.host === pid) seat();
      snd.click();
      outfit();
    };
  const row = (name, L, at, pickN) => {
    const d = document.createElement('div'),
      b = [-1, 1].map(n => {
        const o = document.createElement('button');
        o.textContent = n < 0 ? '‹' : '›';
        o.setAttribute('aria-label', (n < 0 ? 'Previous ' : 'Next ') + name.toLowerCase());
        o.disabled = L.length < 2;
        o.onclick = () => pickN((at + n + L.length) % L.length);
        return o;
      }),
      t = document.createElement('span'),
      k = document.createElement('small');
    k.textContent = name;
    t.append(k, L[at] || '');
    d.append(b[0], t, b[1]);
    return d;
  };
  const taken = new Set(room ? others().map(p => p.fit?.c) : []),
    cols = COLORS.map((_, i) => i).filter(i => i === f.c || !taken.has(i));
  $('fitR').replaceChildren(
    row(
      'Color',
      cols.map(i => HUES[i]),
      max(0, cols.indexOf(f.c)),
      n => wear({ c: cols[n] }),
    ),
    ...ROWS.map(([k, name, L]) => {
      const M = L.filter(([v, , need]) => !need || all || own.includes(k + ':' + v));
      return row(
        name,
        M.map(x => x[1]),
        max(0, M.findIndex(x => x[0] === (f[k] || 'none'))),
        n => wear({ [k]: M[n][0] }),
      );
    }),
  );
  // the penguin behind the sheet tries it on
  if (V[0] && demo) {
    const at = V[0].k;
    looks[0] = fit0();
    dye();
    scrap(V[0]);
    V[0] = penguin(0, looks[0]);
    Object.assign(V[0], { px: at.x, pz: at.z });
  }
}
const tryOn1 = () => {
  trying = false;
  $('fit').hidden = true;
  $('menu').style.visibility = '';
};
function tryOn(on) {
  trying = on;
  $('fit').hidden = !on;
  $('menu').style.visibility = on ? 'hidden' : '';
  if (on) {
    const p = s.P[0],
      [x, z] = solo() ? LAND.ped(0) : [0, 4];
    Object.assign(p, { x, z, y: 0, vx: 0, vz: 0, frozen: false, dead: false, out: false, dug: false, nest: -1, trip: null, house: -1, gun: null, chill: 0, pows: [] });
    V[0].die = null;
    outfit();
  } else attract();
}
$('bFit').onclick = () => {
  wake();
  tryOn(true);
};
$('fitX').onclick = () => tryOn(false);
for (const b of $('duo').children) b.onclick = () => setOpt({ pairs: b.dataset.v === '1' });
$('help').onclick = () => setOpt({ help: !opt.help });
$('uv').onclick = () => {
  wake();
  if (!opt.uv && !grown()) return askAge(() => $('uv').click());
  setOpt({ uv: !opt.uv });
  if (opt.uv) snd.cock(1);
};
// Sent here by a Pen Island room or its menu: start from the mode and map that were picked there.
{
  const Q0 = new URLSearchParams(location.search),
    m = Q0.get('mode'),
    q = Q0.get('map');
  if (S.MODES[m]) opt.mode = m;
  if (q === 'random' || S.MAPS[q]) opt.map = q;
  if (Q0.has('uv')) opt.uv = Q0.get('uv') === '1';
  if (!grown()) opt.uv = false;
}
// ---- playing with friends -----------------------------------------------------------------------
// G is the room: who hosts, the settings, and which phone plays which penguin. The host's copy counts; if the host goes, another phone takes over.
const id8 = n => Array.from({ length: n }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[(rnd() * 24) | 0]).join(''),
  ss = (k, v) => {
    try {
      return v === undefined ? sessionStorage.getItem(k) : sessionStorage.setItem(k, v);
    } catch {
      return null;
    }
  },
  ls = (k, v) => {
    try {
      return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v);
    } catch {
      return null;
    }
  };
const pid = ss('lf-pid') || ss('pi-brawl-pid') || id8(10); // the same name tag as in the room you came from, so wins there count here
ss('pi-brawl-pid', pid);
const born = Date.now(),
  fastAt = {};
let room = '',
  G = null,
  joinT = 0,
  made = false,
  wantT = -1,
  match = '',
  sync = null,
  sentT = 0,
  lostT = 0;
const fitNow = () => {
    const f = fit0();
    return big(opt.mode) && save('crown') === '1' ? { ...f, h: 'crown' } : f;
  },
  fit0 = () => {
    try {
      const f = newLook(JSON.parse(ls('lf-fit') || 'null'));
      return f && f.h
        ? { h: String(f.h), p: String(f.p), x: String(f.x || 'none'), e: String(f.e || 'none'), sh: String(f.sh || 'none'), c: f.c, f: f.f ? 1 : 0 }
        : LOOKS[0];
    } catch {
      return LOOKS[0];
    }
  },
  nick = () => ($('nick').value.trim() || 'Player').slice(0, 12);
$('nick').value = ls('lf-nick') || '';
const shout = () =>
  net.publish({
    mv: myVote,
    pid,
    nick: nick(),
    born,
    fit: fitNow(),
    tm: wantT,
    code: room ? 'SB' + room : null,
    g: room && G?.host === pid ? G : null,
  });
window.__where = () => ({ g: 'Snowbrawl', w: [S.MODES[G?.set.mode ?? opt.mode], LAND?.name].filter(Boolean).join(', ') }); // for the notebook
const others = () =>
  net.peers().filter(p => p.code === 'SB' + room && p.pid !== pid && (net.age(p.pid) < 8500 || Date.now() - (fastAt[p.pid] || 0) < 3500));
const SEATS = 12, // the big modes give every penguin to a person if there are enough; the others play three a side
  seatsIn = m => (big(m) ? SEATS : 6);
const okG = g =>
  g &&
  typeof g === 'object' &&
  Number.isFinite(g.v) &&
  typeof g.host === 'string' &&
  Array.isArray(g.slots) &&
  g.slots.length === SEATS &&
  Array.isArray(g.who) &&
  g.who.length === SEATS &&
  g.set &&
  S.MODES[g.set.mode];
function change(o) {
  G = { ...G, ...o, v: G.v + 1 };
  follow();
  shout();
}
// ---- the vote for a map ---------------------------------------------------------------------------------
let myVote = null,
  voteAt = 0,
  botVotes = [];
function openVote() {
  if (voteAt) return;
  voteAt = Date.now();
  myVote = null;
  // the bots have opinions too, but only where there is nobody else
  botVotes = room ? [] : [0, 1, 2].map(() => ({ at: 1200 + rnd() * 5200, v: pick(Show.PLACES), n: pick(BOTS.slice(1)) }));
  $('vote').hidden = false;
  $('voteL').replaceChildren(
    ...[...Show.PLACES, 'random'].map((id, i) => {
      const b = document.createElement('button'),
        L = SPOTS[id];
      b.dataset.v = id;
      if (L) b.append(Object.assign(new Image(), { src: `tex/gl${i}.webp?v=${__V__}`, alt: '' }));
      b.append(
        Object.assign(document.createElement('b'), { textContent: L ? L.name : 'Surprise me' }),
        Object.assign(document.createElement('small'), { textContent: L ? L.line : '' }),
        document.createElement('i'),
      );
      b.onclick = () => {
        myVote = id;
        snd.click();
        if (room) shout();
        else if (!voted) voteAt = min(voteAt, Date.now() - (Show.VOTE - 1.6) * 1000);
        voteTick();
      };
      return b;
    }),
  );
  voteTick();
}
function closeVote() {
  voteAt = 0;
  $('vote').hidden = true;
}
const ballots = () =>
  room
    ? [{ v: myVote, n: nick() }, ...others().map(p => ({ v: p.mv, n: String(p.nick || 'Player').slice(0, 12) }))].filter(q => q.v)
    : [{ v: myVote, n: 'You' }, ...botVotes.filter(q => Date.now() - voteAt > q.at)].filter(q => q.v);
function voteTick() {
  if (!voteAt) return;
  const L = ballots(),
    u = (Date.now() - voteAt) / 1000 / Show.VOTE;
  $('vote').style.setProperty('--u', clamp(1 - u));
  for (const b of $('voteL').children) {
    b.setAttribute('aria-pressed', b.dataset.v === myVote);
    b.lastChild.textContent = L.filter(q => q.v === b.dataset.v)
      .map(q => q.n)
      .join(', ');
  }
  const boss = !room || G?.host === pid,
    full = room && G && L.length >= G.slots.filter(Boolean).length && u > 0.25;
  if (!boss || (u < 1 && !full)) return;
  const id = Show.decide(room || !myVote ? L.map(q => q.v) : [myVote]); // alone, the bots only choose if you don't
  closeVote();
  if (room) change({ ph: 'play', id: id8(6), map: id, set: { ...opt } });
  else {
    voted = id;
    play();
  }
}
setInterval(voteTick, 200);
$('voteX').onclick = () => {
  if (room) return leaveRoom();
  closeVote();
  attract();
};
let auto = null; // coming from a Pen Island room: how many to wait for, and since when
function hostStart() {
  if (!G || G.host !== pid) return;
  if (big(opt.mode) && opt.land === 'vote') return change({ ph: 'vote', set: { ...opt } });
  change({ ph: 'play', id: id8(6), map: big(opt.mode) ? pickLand() : pickMap(opt.map), set: { ...opt } });
}
// A Pen Island room can come over here together. party: 1 for the phone that brought them, 2 for the rest. The way out leads back to that room.
addEventListener('pageshow', e => {
  if (e.persisted) location.reload();
});
let party = 0,
  bound = false;
const partyOn = () => !!room && !!(party || G?.party),
  backTo = (code, ms = 0) => {
    if (bound) return;
    bound = true;
    ss('pi-brawl-room', '');
    setTimeout(() => {
      net.publish({ code: null, g: null });
      setTimeout(() => {
        location.href = './#' + code;
      }, 250);
    }, ms);
  };
function joinRoom(code, mk = false) {
  if (!Shelf.named()) return Shelf.askName(() => joinRoom(code, mk));
  wake();
  room = code;
  made = mk;
  G = null;
  joinT = Date.now();
  wantT = -1;
  ss('pi-brawl-room', code);
  try {
    history.replaceState(null, '', '#' + code);
  } catch {}
  shout();
  paintRoom();
  paintOpts();
}
function leaveRoom() {
  if (partyOn()) return backTo(room);
  room = '';
  G = null;
  match = '';
  sync = null;
  ss('pi-brawl-room', '');
  try {
    history.replaceState(null, '', location.pathname);
  } catch {}
  net.publish({ code: null, g: null });
  attract();
  paintOpts();
}
// If the host goes, the next one is somebody who is playing. A phone that is only waiting for a seat cannot run a vote or a match.
const heir = ps => {
  const here = [pid, ...ps.map(p => p.pid)];
  return G.slots.find(x => here.includes(x)) || here.sort()[0];
};
function seat() {
  // the host gives everyone a penguin, evens up the teams, and leaves the rest to bots
  const ps = [{ pid, nick: nick(), fit: fitNow(), born, tm: wantT }, ...others()].sort((a, b) => (b.pid === pid) - (a.pid === pid) || a.born - b.born), // the host always gets a penguin
    cap = seatsIn(G.ph === 'play' ? G.set.mode : opt.mode),
    S1 = G.slots.map((x, i) => (i < cap && ps.some(p => p.pid === x) ? x : null)),
    n = t => S1.filter((x, i) => x && i % 2 === t).length,
    spot = t => S1.findIndex((x, i) => !x && i < cap && i % 2 === t);
  for (const p of ps) {
    const at = S1.indexOf(p.pid);
    if (at >= 0) {
      if ((p.tm === 0 || p.tm === 1) && at % 2 !== p.tm && G.ph === 'lobby' && spot(p.tm) >= 0) {
        S1[at] = null;
        S1[spot(p.tm)] = p.pid;
      }
      continue;
    }
    let t = p.tm === 0 || p.tm === 1 ? p.tm : n(0) <= n(1) ? 0 : 1;
    if (spot(t) < 0) t = 1 - t;
    if (spot(t) >= 0) S1[spot(t)] = p.pid;
  }
  const who = S1.map(x => {
    const p = ps.find(p => p.pid === x);
    return p ? { n: String(p.nick || 'Player').slice(0, 12), f: p.fit } : null;
  });
  if (JSON.stringify([S1, who]) !== JSON.stringify([G.slots, G.who])) {
    if (S1.filter(Boolean).length > G.slots.filter(Boolean).length) snd.join();
    change({ slots: S1, who });
  }
}
function follow() {
  // bring this phone in line with G
  if (!G) return;
  if (G.ph === 'home') return backTo(room, G.host === pid ? 900 : 100);
  if (G.host !== pid) {
    Object.assign(opt, G.set);
    paintOpts();
  }
  const at = G.slots.indexOf(pid);
  if (G.ph === 'vote' && at >= 0) {
    if (match) {
      match = '';
      sync = null;
      attract();
    }
    openVote();
  } else closeVote();
  if (G.ph === 'play' && at >= 0) {
    deal(G.id);
    NAMES = G.who.map((w, i) => (i === at ? 'You' : w ? w.n : BOTS[i]));
    looks = G.who.map(w =>
      w?.f && typeof w.f === 'object'
        ? {
            h: String(w.f.h || 'none'),
            p: String(w.f.p || 'solid'),
            x: String(w.f.x || 'none'),
            e: String(newLook(w.f).e || 'none'),
            sh: String(w.f.sh || 'none'),
            c: w.f.c,
            f: w.f.f ? 1 : 0,
          }
        : null,
    );
    if (match !== G.id) {
      match = G.id;
      Clip.reset();
      me = at;
      demo = false;
      paused = false;
      sky = opt.uv ? 1 : 0;
      Object.assign(I, { mx: 0, mz: 0, hold: false, aim: null, tap: 0, shot: null, dash: false });
      open({
        mode: G.set.mode,
        uv: !!G.set.uv,
        skill: G.set.skill,
        map: G.map,
        pairs: !!G.set.pairs,
        best: 3,
        humans: [],
        humansIn: G.slots.map((x, i) => (x ? i : -1)).filter(i => i >= 0),
        seed: [...G.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7) / 9973,
        net: true,
        host: G.host === pid,
        base: ((1 + rnd() * 8e6) | 0) * 1e3,
      });
      sync = makeSync(s);
      assign(s, G.slots, pid, G.host === pid);
      screen('hud');
    } else {
      me = at;
      assign(s, G.slots, pid, G.host === pid);
      V.forEach((v, i) => {
        const want = JSON.stringify(looks[i] || LOOKS[i]);
        if (v.want && v.want !== want) {
          const h = v.k.hidden;
          scrap(v);
          const w = (V[i] = penguin(i, looks[i] || LOOKS[i]));
          Object.assign(w, { px: s.P[i].x, pz: s.P[i].z });
          if (h) {
            w.k.show(false);
          }
        }
        V[i].want = want;
      });
    }
    V.forEach((v, i) => {
      v.want = JSON.stringify(looks[i] || LOOKS[i]);
    });
    hudK = '';
    labels();
  } else if (G.ph === 'lobby' && match) {
    match = '';
    sync = null;
    attract();
  }
  paintRoom();
}
net.onFast((id, d) => {
  if (!room || !sync || d?.g !== match) return;
  fastAt[id] = Date.now();
  const r = sync.recv(id, d, id === G.host);
  if (Number.isInteger(r) && id === G.host && !s.host && r > s.round && r < 99) {
    s.round = r - 1;
    $('result').hidden = true;
    if (!opt.uv) sky = r % 3;
    open();
    screen('hud');
  }
});
setInterval(() => {
  if (!room) return;
  const ps = others();
  let best = G;
  for (const p of ps) if (okG(p.g) && p.g.host === p.pid && (!best || p.g.v > best.v || (p.g.v === best.v && p.g.host < best.host))) best = p.g;
  if (best !== G) {
    G = best;
    shout();
    follow();
  }
  if (!G && net.connected() && Date.now() - joinT > (made ? 0 : party ? 20000 : 5000)) {
    G = {
      v: 1,
      party: party ? 1 : 0,
      host: pid,
      ph: 'lobby',
      id: '',
      map: 'bay',
      set: { ...opt },
      slots: Array(SEATS).fill(null),
      who: Array(SEATS).fill(null),
    };
    seat();
    paintOpts();
  }
  if (G && G.host !== pid) {
    if (ps.some(p => p.pid === G.host)) lostT = 0;
    else if (!lostT) lostT = Date.now();
    else if (Date.now() - lostT > 2000 && heir(ps) === pid) {
      lostT = 0;
      change({ host: pid });
    }
  }
  if (G?.host === pid) seat();
  if (auto && G?.host === pid && G.ph === 'lobby') {
    const here = G.slots.filter(Boolean).length;
    if (here >= auto.n || Date.now() - auto.t > 20000) {
      auto = null;
      setTimeout(hostStart, 900);
    }
  }
  paintRoom();
}, 350);
function wireOut(now) {
  if (!sync || !match || now - sentT < (G.slots.filter(Boolean).length > 6 ? 110 : 78)) return;
  sentT = now;
  if (G.host !== pid && !pod) Comic.follow(G.host, net.peers().find(p => p.pid === G.host)?.jn);
  const d = sync.send(now / 1000);
  if (others().length) net.fast({ g: match, ...d });
}
const link = () => location.href.split('#')[0] + '#' + room;
function paintRoom() {
  if (G?.set?.uv && !grown()) askAge(null, () => (G?.set?.uv ? (location.href = './') : 0), 'No, leave this game');
  document.body.classList.toggle('in', !!room);
  $('room').hidden = !room;
  $('bFriends').hidden = !!room;
  const mine = G?.host === pid,
    boss = G?.who[G.slots.indexOf(G.host)]?.n || 'the host';
  $('bPlay').disabled = !!room && !mine;
  $('bPlay').textContent = !room
    ? 'Play with bots'
    : !G
      ? net.up()
        ? 'Finding the room…'
        : 'Connecting…'
      : mine
        ? 'Start the match'
        : `Waiting for ${boss}`;
  $('bAgain').disabled = !!room && !mine;
  $('bAgain').textContent = room && !mine ? `Waiting for ${boss}` : 'Rematch';
  $('bMenu').textContent = !room ? 'Change mode' : mine ? 'Back to the room' : 'Leave';
  $('bQuit').textContent = room ? 'Leave the room' : 'Quit to menu';
  $('bEnd').hidden = !room || !mine;
  $('bIsle').hidden = $('bIsle2').hidden = !partyOn() || !mine;
  if (!room) return;
  $('code').textContent = room;
  $('bLeave').textContent = partyOn() ? 'Go back' : 'Leave';
  const full = G && G.slots.indexOf(pid) < 0 && G.slots.slice(0, seatsIn(opt.mode)).every(Boolean);
  $('roomN').textContent = full
    ? 'This room is full. You’ll get a spot when someone leaves.'
    : partyOn() && G?.ph === 'lobby'
      ? mine
        ? 'Pick a mode and start. Going back takes everyone to Pen Island.'
        : `${boss} picks the mode. Bots fill the empty spots.`
      : G?.ph === 'play' && !match
        ? 'Joining the match…'
        : 'Send your friends the link. Bots fill the empty spots.';
  const K = JSON.stringify([G?.slots, G?.who, G?.host, opt.mode, opt.pairs]);
  if (paintRoom.k === K) return;
  paintRoom.k = K;
  if (opt.mode === 'games' && opt.pairs) {
    // who is with whom: the first two in are a pair, then the next two
    $('who').replaceChildren(
      ...[0, 1, 2, 3, 4, 5].filter(n => n < 3 || G?.who[n * 2] || G?.who[n * 2 + 1]).flatMap(n =>
        [0, 1].map(t => {
          const i = n * 2 + t,
            w = G?.who[i],
            c = document.createElement('div'),
            d = document.createElement('span');
          d.textContent = `Pair ${n + 1}: ${w ? w.n : 'Bot'}`;
          d.className = !w ? 'bot' : G.slots[i] === pid ? 'mine' : '';
          c.append(d);
          return c;
        }),
      ),
    );
    return;
  }
  if (big(opt.mode)) {
    // everybody for themselves: just who is in
    const L = (G?.who || []).map((w, i) => w && [w.n + (G.slots[i] === G.host ? ' (host)' : ''), G.slots[i] === pid]).filter(Boolean);
    if (L.length < SEATS) L.push([`+${SEATS - L.length} bots`, null]);
    $('who').replaceChildren(
      ...[0, 1].map(t => {
        const c = document.createElement('div');
        L.forEach(([n, me], i) => {
          if (i % 2 === t) c.append(Object.assign(document.createElement('span'), { textContent: n, className: me === null ? 'bot' : me ? 'mine' : '' }));
        });
        return c;
      }),
    );
    return;
  }
  $('who').replaceChildren(
    ...[0, 1].map(t => {
      const c = document.createElement('div'),
        h = document.createElement('button');
      h.className = 'tb t' + t;
      h.textContent = TEAM[t];
      h.setAttribute('aria-label', 'Join team ' + TEAM[t]);
      h.onclick = () => {
        wantT = t;
        shout();
        snd.click();
      };
      c.append(
        h,
        ...[0, 1, 2].map(n => {
          const i = n * 2 + t,
            w = G?.who[i],
            d = document.createElement('span');
          d.textContent = w ? w.n + (G.slots[i] === G.host ? ' (host)' : '') : 'Bot';
          d.className = !w ? 'bot' : G.slots[i] === pid ? 'mine' : '';
          return d;
        }),
      );
      return c;
    }),
  );
}
$('bFriends').onclick = () => {
  joinRoom(id8(4), true);
};
$('bLeave').onclick = () => (partyOn() && G?.host === pid ? change({ ph: 'home' }) : leaveRoom());
$('nick').onchange = () => {
  ls('lf-nick', nick());
  if (room) shout();
};
$('bShare').onclick = async () => {
  const url = link(),
    say = t => {
      $('bShare').textContent = t;
      setTimeout(() => {
        $('bShare').textContent = 'Send the link';
      }, 1800);
    };
  try {
    if (navigator.share) return await navigator.share({ title: 'Snowbrawl', text: 'Snowball fight! Join my room:', url });
    await navigator.clipboard.writeText(url);
    say('Link copied');
  } catch (e) {
    if (e?.name !== 'AbortError') say(url);
  }
};
addEventListener('hashchange', () => {
  const c = location.hash.slice(1).toUpperCase();
  if (/^[A-Z]{4}$/.test(c) && c !== room) joinRoom(c);
});
// names over the heads of real people
const TAGS = Array.from({ length: 12 }, () => {
  const d = document.createElement('b');
  $('tags').append(d);
  return d;
});
function labels() {
  TAGS.forEach((d, i) => {
    const w = room && G?.who[i];
    d.textContent = i === me ? '' : w ? w.n : solo() ? NAMES[i] : '';
    d.style.color = solo() ? (me >= 0 && s.P[i] && i !== me && s.P[i].team === s.P[me]?.team ? '#7dffa6' : w ? '#ffe28a' : '#fff') : TC[i % 2];
  });
}
function moveTags() {
  const allyBox = $('ally').hidden ? null : $('ally').getBoundingClientRect();
  const place = (d, v, p, i) => {
    if (!d.textContent) return;
    const on =
      v &&
      (room || solo()) &&
      !demo &&
      !(
        solo() &&
        (s.wait > 5 ||
          v.gone ||
          p.dug ||
          p.nest >= 0 ||
          (p.house >= 0 && !together(LAND, p.house, s.P[me].house)) ||
          (hypot(p.x - C.x, p.z - C.z) > (downNow ? 16 : 9) && p.team !== s.P[me].team))
      ) &&
      S.alive(p) &&
      !v.k.hidden &&
      !(downNow === 2 && i === me) &&
      $('result').hidden;
    if (!on) {
      d.style.opacity = 0;
      return;
    }
    const [x, y] = shown(v.k.x, v.k.y + 2.75 + min(6, p.fish) * 0.2, v.k.z);
    d.style.opacity = allyBox && x > allyBox.left - 60 && x < allyBox.right + 60 && y > allyBox.top - 12 && y < allyBox.bottom + 12 ? 0 : 1;
    d.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
  };
  TAGS.forEach((d, i) => place(d, V[i], s.P[i], i));
  fakes.forEach(f => {
    f.tag.textContent = TAGS[f.i].textContent;
    f.tag.style.color = TAGS[f.i].style.color;
    place(f.tag, f.v, f.p, f.i);
  });
}
paintOpts();
// What the little map marks: the feast, a supply drop, your partner, and rivals while a scout bird is up.
const mapDots = () => {
  const L = [],
    p = s.P[me],
    B = s.P[s.bounty];
  if (B && S.active(B) && B !== p) L.push([B.x, B.z, '#ffc51f', 1]);
  if (s.feastAt && s.feast) L.push([...s.feastAt, '#ffc51f']);
  if (dropAt && s.t - dropAt[2] < 40 && s.t >= dropAt[2]) L.push([dropAt[0], dropAt[1], '#ff7a2f']);
  if (has(p, 'scout')) for (const q of s.P) if (q.team !== p.team && S.active(q) && !(q.nest >= 0)) L.push([q.x, q.z, '#f0382c']);
  if (s.den && !s.den.open) L.push([s.den.x, s.den.z, '#ffd83d', 1]);
  if (!s.seek && showdown(s)) for (const q of s.P) if (q !== p && q.team !== p.team && S.active(q)) L.push([q.x, q.z, '#f0382c']);
  if (s.seek && peek(s)) for (const q of hiders(s)) if (q !== p) L.push([q.x, q.z, '#ff8a4c', 1]);
  for (const w of s.W || []) if (w.st !== 2) L.push([w.x, w.z, '#e0301e']);
  if (!(s.seek && p.team === 1)) for (const m of s.P) if (m !== p && m.team === p.team && S.alive(m)) L.push([m.x, m.z, '#25b35b']);
  return L;
};
// ---- the loop ---------------------------------------------------------------------------------
export function tickBy(dt, t) {
  nowT = t;
  if (trying) {
    draw1(V[0], s.P[0], 1, t, dt);
  } else if (!paused || room) {
    slow = max(0, slow - dt);
    const k = slow > 0 && !calm && (!sync || s.over > 0) ? (s.over > 0 && solo() ? 0.3 : 0.4) : 1;
    acc += min(dt, 0.1) * k;
    const o = demo ? {} : { [me]: null };
    while (acc >= S.TICK) {
      acc -= S.TICK;
      V.forEach((v, i) => {
        v.px = s.P[i].x;
        v.pz = s.P[i].z;
        v.py = s.P[i].y;
      });
      if (!demo) o[me] = live() ? input() : null;
      S.step(s, o);
      for (const e of s.events.splice(0)) happen(e);
      if (!demo && solo() && !s.over) rec.keep(s);
      if (s.done) {
        s.done = false;
        chartT = stormT = 0;
        if (demo) attract();
        else if (s.match) {
          s.over = 1e9;
          solo() ? curtain() : results();
        } else if (sync && !s.host) s.over = 1e9;
        else {
          sky = opt.uv ? (sky === 1 ? 2 : 1) : (sky + 1) % 3;
          open();
        }
        break;
      }
    }
    const slo = cut ? cutTick(dt) : 1,
      d = dt * k * slo,
      a = acc / S.TICK;
    pace = slo;
    if (replayT && t > replayT && !cut && !demo) {
      replayT = 0;
      if (mineKo && s.P[me].out && !(s.P[me].wolf > 0) && !s.over && !calm) startReplay(mineKo);
      mineKo = null;
    }
    if (rep) {
      // the same penguins, a few seconds ago
      rep.u += dt * (rep.R.end ? 1 : 0.62);
      const was = rep.R.end;
      rep.R = Show.then(rep.ko, rep.u, s);
      const v = V[rep.ko.i];
      if (rep.R.end && !was) {
        snowPop(v.k.x, v.k.y + 0.9, v.k.z, 46, 6);
        feathers(v.k.x, v.k.y + 1, v.k.z, 14);
        snd.splat(1);
        jolt(0.5, v.k.x, v.k.z);
        v.k.show(false);
        v.blob.visible = false;
      }
      V.forEach((v, i) => {
        const q = rep.R.P[i];
        v.px = q.x;
        v.py = q.y;
        v.pz = q.z;
        if (q.out || (rep.R.end && i === rep.ko.i)) {
          v.k.show(false);
          v.tag.visible = v.blob.visible = false;
          return;
        }
        draw1(v, q, 1, t, dt * 0.62);
      });
      flying(1, dt * 0.62, rep.R.B);
      if (rep.R.over) endReplay();
    } else if (pod) podiumTick(t, dt);
    else {
      V.forEach((v, i) => {
        if (hypot(v.px - s.P[i].x, v.pz - s.P[i].z) > 2) {
          v.px = s.P[i].x;
          v.pz = s.P[i].z;
        }
        draw1(v, s.P[i], a, t, d);
      });
      flying(a, d);
    }
    drawRopes(d);
    fishes(t);
    Q.liven(t, d, s);
    if (solo() && !demo && t > taleT) {
      taleT = t + 1;
      s.P.forEach((p, i) => {
        if (!S.active(p) || s.wait > 0) return;
        if (p.dug || p.nest >= 0) tale[i].hid++;
        tale[i].walk += min(8, hypot(p.vx, p.vz));
      });
    }
    if (solo()) {
      decoys(t, d);
      F.tick(s, t, d, rep ? rep.R.P[rep.ko.by] : s.P[focusOn()], demo);
      wolfTick(s, t, d, tint);
      if (!demo && t > chartT) {
        chartT = t + 0.12;
        F.chart($('map'), s, S.active(s.P[me]) || s.P[me].wolf > 0 ? s.P[me] : s.P[focusOn()], mapDots());
      }
      if (!demo && s.P[me].outside && t > stormT) {
        stormT = t + 0.7;
        hurtFx('#2f86d0');
        buzz(20);
      }
    }
    footsteps(d);
    litter(d);
    beastTick(t, d);
    Q.flutter(t);
    if (!demo) {
      aimMarks(s.P[me]);
      hud();
      coach(dt);
      allyBtn();
    }
    bits.forEach(b => {
      if (b.steam && rnd() < d * 9) puff(b.o.position.x, 0.7, b.o.position.z, r2() * 0.4, 1, r2() * 0.4, 0.25, 0.8, undefined, -1);
    });
    heat += (s.P.filter(p => p.frozen || p.gun).length / 4 - heat) * dt;
    if (!demo && !s.over) music(heat, s.uv);
  }
  if (sync) wireOut(performance.now());
  drawPops(dt);
  camera(dt, t);
  $('peek').className = gapAt >= 0 ? 'on ' + LAND.hides[gapAt][2] : '';
  if (solo()) F.ground(downNow > 0);
  handsTick(t, dt);
  stepAside();
  myHealth();
  nixTick();
  crosshair();
  drawSays(dt);
  moveTags();
  view.film = Clip.filming();
  lively.cloth = !(stats.level > 2);
  breeze.v = U.uF3.value.y * 0.6;
  lively.breath = (x, y, z, a, b, c, s, l) => puff(x, y, z, a, b, c, s, l, undefined, -0.12, 0.2);
  breeze.floor = -1e9; // these maps have hills and stairs
  frame(t, paused && !room ? 0 : dt * pace * (slow > 0 && !calm && !sync ? 0.4 : 1));
  Clip.frame(renderer.domElement);
}
let last = 0,
  pace = 1,
  chartT = 0,
  stormT = 0;
function loop(n) {
  requestAnimationFrame(loop);
  const t = n / 1000,
    dt = min(0.1, t - last);
  last = t;
  if (!window.__hand) tickBy(dt, t);
}
async function warm() {
  // draw one of everything now, so nothing has to be prepared mid-fight
  const G1 = new T.Group(),
    add = (g, m, o = { cast: true }) => G1.add(stand(g, m, o));
  for (const k in Q.DEBRIS) add(...Q.DEBRIS[k], { cast: k !== 'shard' && k !== 'casing', order: k === 'shard' ? 3 : 0 });
  for (const k in Q.GUNS) add(Q.GUNS[k], Q.M.steel);
  add(Q.rocketG, Q.M.steel);
  add(Q.ballG, Q.M.snow);
  for (const m of [meM, hotM, lateM]) add(Q.ballG, m, { order: 6 });
  add(Q.flatG, Q.splatM, { order: 1 });
  add(Q.discG, Q.scorchM, { order: 1 });
  add(tracerG, tracerM, {});
  add(Q.flashG, flashM, { order: 6 });
  add(bubbleG, Q.M.shell, { order: 5 });
  add(swishG, swishM, { order: 5 });
  for (const m of [...hpM, coldM, meM]) add(fillG, m, { order: 8 });
  add(barG, barM, { order: 7 });
  add(Q.fishG, Q.M.prop);
  add(Q.ballG, Q.M.iron);
  const wolf1 = wolfSample(),
    den1 = Den.samples();
  for (const k in Den.KIT) add(Den.KIT[k], Q.M.prop);
  for (const m of Q.RARM) add(Q.GUNS.harpoon, m);
  add(ropeG, ropeM, {});
  G1.add(Q.iceBlock(), Q.iceWaist(), Q.lumps());
  track3(G1);
  const X = [chgM, hotM, lateM, thawM].map(m => {
    const o = new T.Mesh(ringG, m);
    deck.add(o);
    return o;
  });
  const a = new Penguin(1, { h: 'none' });
  a.effect('ghost');
  const b = new Penguin(5, { h: 'none' });
  b.p.all.forEach(m => {
    m.mat = Q.M.char;
  });
  [a, b].forEach(k => {
    k.dizzy = 1;
    k.floating = true;
    k.pose(1, 0.01);
  });
  bones(0, 0.5, 0, 1);
  gore(0, 1, 0, 2);
  boom(0, 0);
  splash(0, 0);
  setItems([[0, 1, 1]]);
  lane.visible = laneTip.visible = true;
  showWarn(8);
  buildFloe(MAP0, 11, 11);
  buildFloe(MAP0, 11, 9.4, true);
  renderer.shadowMap.needsUpdate = true;
  F.enter('day');
  {
    const L = F.samples();
    L.forEach((g, i) => g.position.set((i % 5) - 2, 0, ((i / 5) | 0) - 1));
    F.uZ.value.set(0, 0, 6, 1);
    for (const k of SKIES) {
      F.time(k);
      setSky(k);
      await skyReady;
      for (let i = 0; i < 2; i++) frame(1 + i * 0.02, 0.02);
      await new Promise(r => setTimeout(r, 0));
    }
    F.toss(L);
    F.leave();
  }
  for (const [n, k] of SKIES.entries()) {
    Q.buildWalls(s.C, s.banks, ['bay', 'rink', 'ship'][n]);
    if (Q.props.zam) Q.props.zam.visible = Q.props.stripes.visible = true;
    setSky(k);
    await skyReady;
    for (let i = 0; i < 3; i++) frame(1 + i * 0.02, 0.02);
    await new Promise(r => setTimeout(r, 0));
  }
  await renderer.compileAsync?.(scene, cam).catch(() => {});
  frame(2, 4);
  drop3(G1);
  drop3(wolf1);
  drop3(den1);
  lane.visible = laneTip.visible = false;
  X.forEach(o => deck.remove(o));
  [a, b].forEach(k => k.dispose());
  attract();
}
async function boot() {
  const bar = p => {
    $('bar').style.width = p * 100 + '%';
  };
  view.mode = 'race';
  view.fovR = 50;
  sunReach(14);
  setTile(28);
  setGraphics('auto', phone ? 3 : 0);
  attract();
  let k = 0;
  jobs.forEach(j =>
    j.then(
      () => bar(0.1 + (0.8 * ++k) / jobs.length),
      () => {},
    ),
  );
  await Promise.all([...jobs, skyReady, document.fonts?.ready]);
  await warm();
  last = performance.now() / 1000;
  tickBy(0.016, last);
  bar(1);
  sound(Shelf.get('lf-mute') === '1');
  requestAnimationFrame(loop);
  Count.begin();
  setTimeout(() => $('load').classList.add('go'), 60);
  setTimeout(() => $('load').remove(), 700);
  Speed.brawlSide(() => s && !demo && s.t > 0);
  {
    const c = (location.hash.slice(1) || ss('pi-brawl-room') || '').toUpperCase();
    const Q = new URLSearchParams(location.search),
      how = Q.get('room');
    if (Q.get('c') === '0') {
      quiet = true;
      $('bTalk').hidden = true;
    } // the room has chat switched off
    if (Q.has('m')) {
      // set up in the room already, so it starts by itself once everyone is here
      Object.assign(opt, {
        land: Show.PLACES[+Q.get('l') - 1] || 'vote',
        mode: ['games', 'freeze', 'dm', 'fish', 'seek'][+Q.get('m')] || 'games',
        map: ['bay', 'rink', 'ship', 'random'][+Q.get('p')] || 'random',
        uv: Q.get('u') === '1' && grown(),
        skill: clamp(+Q.get('s') || 0, 0, 2),
        pairs: Q.get('d') === '1',
        help: Q.get('hp') !== '0',
        view: clamp(+Q.get('vw') || 0, 0, 3) - 1,
      });
      paintOpts();
      if (how === 'host') auto = { n: +Q.get('n') || 1, t: Date.now() };
      if (Q.get('go')) {
        try {
          history.replaceState(null, '', location.pathname);
        } catch {}
        const f1 = Q.get('ft') === '1' && First.first('brawl');
        // a first match starts with a short warm-up, and nobody has to give a name before it
        setTimeout(() => (f1 ? (play(), drillOn()) : Shelf.askName(play)), 700);
      }
    }
    if (how) {
      party = how === 'host' ? 1 : 2;
      try {
        history.replaceState(null, '', location.pathname + '#' + c);
      } catch {}
    }
    if (/^[A-Z]{4}$/.test(c)) joinRoom(c, party === 1);
  }
}
window.brawl = {
  look,
  S,
  X2,
  houses: () => F.VAL,
  arcOn: () => dots.filter(d => d.visible).length,
  land: () => LAND,
  get cam() {
    return cam;
  },
  lands: () => SPOTS,
  __step: () => {
    S.step(s, {});
    s.events.length = 0;
  },
  renderer,
  view,
  get s() {
    return s;
  },
  V: () => V,
  fakes,
  I,
  opt,
  play,
  tickBy,
  open,
  happen,
  S,
  finish: i => S.finish(s, s.P[i]),
  get G() {
    return G;
  },
  get me() {
    return me;
  },
  joinRoom,
  get sync() {
    return sync;
  },
};
boot().catch(e => {
  console.error(e);
  $('loadT').textContent = 'Couldn’t load the island. Check your connection and reload.';
});

for (const b of document.querySelectorAll('.clean')) {
  const paint = () => b.setAttribute('aria-checked', taste.clean);
  b.addEventListener('click', () => {
    keepClean(!taste.clean);
    if (s && !demo) setTaste(s.uv);
    Comic.hush();
    document.querySelectorAll('.clean').forEach(x => x.setAttribute('aria-checked', taste.clean));
    $('uvN').textContent = opt.uv
      ? taste.clean
        ? 'Real weapons. Cartoon gore. Clean jokes'
        : 'Real weapons. Cartoon gore. Dirty jokes'
      : 'Snowballs only';
  });
  paint();
}
