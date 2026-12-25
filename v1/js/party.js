// Penguin Party: eight tiny games on one floe. The rules are in minis.js and the props in props.js; this file runs them.
// Each phone moves its own penguin, the host moves the bots, and everything else is worked out the same way everywhere.
import * as Shelf from './shelf.js';
import * as T from 'three';
import {
  deck,
  view,
  cam,
  puff,
  blob,
  unblob,
  buildFloe,
  showWarn,
  toIce,
  alps,
  splash,
  burst,
  confetti,
  sparkle,
  spray,
  boom,
  iceHole,
} from './world.js';
import { Penguin, wrapAng, snowball } from './penguin.js';
import { word, gore, bones, feathers, loadWhales, loadBear } from './beasts.js';
import { LOOKS, fetchPlaces, openPlace, closePlace, placeTick, placeInfo, placeStand } from './places.js';
import { gib, tearOff } from './deaths.js';
import { COLORS } from './config.js';
import * as M from './minis.js';
import * as P from './props.js';
import './places2.js';
import './places3.js';
import './places4.js';
import { moreStill } from './party4.js';
import { evenMore } from './party3.js';
import { moreGames } from './party2.js';
const { HERRING, WHALE, STATUE, BOUNCE, FISH, EGG, TUG, COPY, INTRO } = M;
const rn = () => Math.random() - 0.5,
  clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  smooth = u => {
    u = clamp(u);
    return u * u * (3 - 2 * u);
  },
  ROAM = k => k === HERRING || k === WHALE || k === FISH || !!MORE[k]?.roam;
let G = null,
  kind = 0,
  seed = 0,
  R = 5,
  me = -1,
  H = null,
  pens = [],
  Rs = [],
  clock = 0,
  host = false,
  evs = [],
  evN = 0,
  seq = 0,
  lastPack = 0,
  seen = {},
  S = {},
  stage3 = null,
  eye = null,
  tapN = 0,
  cols = [];
export const partyOn = () => !!G,
  partyPen = o => pens[o],
  partyKind = () => kind,
  partyClock = () => clock,
  partyRows = () => Rs,
  partyState = () => S;
const hand = r => r.o === me && !window.__auto; // steered by a thumb, not by a bot
const drives = o => (o === me ? !H.bot(o) : H.bot(o) && host),
  add = (m, x = 0, y = 0, z = 0) => {
    m.position.set(x, y, z);
    G.add(m);
    return m;
  },
  snd = () => H.snd,
  alive = () => Rs.filter(r => !r.out),
  say2 = (w, x, y, z, s = 2.3) => word(w, x / 0.82, y, z / 0.9, s);
const drop = m => {
  if (!m) return;
  m.parent?.remove(m);
  m.traverse?.(o => {
    if (o.own) {
      o.geometry.dispose();
      if (o.material.map && o.material.transparent) o.material.map.dispose();
      if (o.material.transparent) o.material.dispose();
    }
  });
};

// The games in party2.js, and the workbench they get.
const E = {
  add,
  say: (...a) => say(...a),
  drives,
  hand,
  alive,
  say2,
  go: (...a) => go(...a),
  knocked: (r, at) => knocked(r, at),
  win: s => win(s),
  colour: o => cols[o],
};
for (const [n, f] of Object.entries({
  G: () => G,
  S: () => S,
  Rs: () => Rs,
  pens: () => pens,
  me: () => me,
  H: () => H,
  R: () => R,
  seed: () => seed,
  clock: () => clock,
  host: () => host,
  inp: () => inp,
}))
  Object.defineProperty(E, n, { get: f });
const MORE = Object.assign(moreGames(E), evenMore(E), moreStill(E));
export const partyDone = () => !!MORE[kind]?.finished?.(); // a game that knows for itself when it's over

// ---- Hot Herring keeps its fish in S.F: who has each one, and how many times it has changed hands ----
const holds = o => S.F?.some(f => f.hold === o),
  holding = o => S.F?.find(f => f.hold === o);
export function openParty(k, sd, pl, mine, wears, hooks) {
  closeParty();
  kind = k;
  seed = sd;
  me = mine;
  H = hooks;
  R = M.MINIS[k].R;
  clock = -INTRO;
  evs = [];
  evN = 0;
  seen = {};
  stage3 = null;
  eye = null;
  tapN = 0;
  buildFloe(M.MINIS[k].map, R, R);
  alps(true, LOOKS[k]);
  G = new T.Group();
  deck.add(G);
  S = {};
  deck.add(openPlace(k, R, H, Penguin));
  view.dip = view.dv = 0;
  cols = pl.map((p, o) => (COLORS[p.c] ? p.c : o));
  pens = pl.map((p, o) => {
    const q = new Penguin(o, wears(p));
    q.p.g.mirror = k === WHALE;
    q.blob = blob();
    q.ring = P.hoop(COLORS[p.c] || COLORS[o], o === mine ? 0.2 : 0.11, o === mine ? 1 : 0.75);
    q.ring.scale.setScalar(0.62);
    G.add(q.ring);
    return q;
  });
  const n = pl.length;
  Rs = pl.map((p, o) => {
    const [x, z, yaw] = home(o, n);
    pens[o].yaw = yaw;
    return {
      o,
      x,
      z,
      hx: x,
      hz: z,
      vx: 0,
      vz: 0,
      y: 0,
      out: 0,
      score: 0,
      stun: 0,
      dash: 0,
      cd: 0,
      a: 0,
      mv: 0,
      skill: [0.62, 0.8, 0.95][H.lvl()] + M.rng(sd + o * 31)() * 0.35,
      lag: 0.3,
      flat: 0,
      mt: 9,
      off: false,
      bonus: 0,
      bag: 0,
      ammo: 3,
    };
  });
  balls = [];
  showWarn(0);
  (OPEN[k] || (() => MORE[k].open(n)))(n);
  aim(0, 1);
  cam.fov = view.fovR;
}
export function closeParty() {
  if (!G) return;
  MORE[kind]?.close?.();
  G.traverse(o => {
    if (o.isSprite && o.tex) {
      o.tex.dispose();
      o.material.dispose();
    }
    if (o.geometry?.type === 'PlaneGeometry') o.geometry.dispose();
    if (o.isSkinnedMesh) o.skeleton.dispose();
  });
  [...G.children].forEach(drop);
  deck.remove(G);
  G = null;
  pens.forEach(k => {
    unblob(k.blob);
    k.dispose();
  });
  if (S.boss) {
    unblob(S.boss.blob);
    S.boss.dispose();
  }
  pens = [];
  Rs = [];
  S = {};
  stage3 = null;
  view.track = null;
  balls = [];
  showWarn(0);
  closePlace();
  alps(false);
}
// Where everybody stands at the start. In the games where nobody moves, each phone puts its own penguin front and centre.
function home(o, n) {
  const i = (o - Math.max(0, me) + n) % n;
  if (MORE[kind]?.home) return MORE[kind].home(o, n);
  if (ROAM(kind)) {
    const a = Math.PI / 2 + (o / n) * 6.2832;
    return [Math.cos(a) * R * 0.56, Math.sin(a) * R * 0.56, Math.atan2(-Math.cos(a), -Math.sin(a))];
  }
  if (kind === STATUE) return [(o - (n - 1) / 2) * 0.96, M.START, Math.PI];
  if (kind === TUG) {
    const s = M.side(o),
      k = o >> 1;
    return [k % 2 ? 0.3 : -0.3, (s ? -1 : 1) * (1.95 + k * 1.05), s ? 0 : Math.PI];
  }
  if (kind === BOUNCE) {
    const a = Math.PI / 2 + (i / n) * 6.2832;
    return [Math.cos(a) * 1.75, 0.1 + Math.sin(a) * 1.9, 0];
  }
  if (!i) return [0, 2.5, 0];
  const row = [
    [-1.55, 0.8],
    [1.55, 0.8],
    [-1.0, -0.9],
    [1.0, -0.9],
    [0, -1.9],
  ][i - 1];
  return kind === COPY
    ? [row[0] * (i < 3 ? 1.02 : 2), i < 3 ? 1 : i < 5 ? -0.7 : 1.1, 0].map((v, j) => (i === 5 && !j ? 0 : v))
    : [row[0], row[1], 0];
}
// ---- telling the other phones -------------------------------------------------------------
function say(k, a, b = -1, x = 0, y = 0) {
  const e = [++evN, k, a, b, evN * 7 + a + ((Math.random() * 1e6) | 0), x, y, Math.round(clock * 10)];
  evs = [...evs.slice(-11), e];
  happen(e);
}
export function partyPacket(key) {
  const t = performance.now();
  if (t - lastPack < 110) return null;
  lastPack = t;
  const L = [];
  for (const r of Rs)
    if (drives(r.o))
      L.push([
        r.o,
        Math.round(r.x * 100),
        Math.round(r.z * 100),
        Math.round(r.vx * 100),
        Math.round(r.vz * 100),
        (r.stun > 0 ? 1 : 0) | (r.dash > 0 ? 2 : 0),
        Math.round(r.out * 1000),
        r.score,
        Math.round(r.a * 100),
        r.mv,
        r.bonus,
      ]);
  return [
    key,
    ++seq,
    L,
    evs,
    host
      ? [
          Math.round(clock * 100),
          Math.round((S.p ?? 0) * 1000),
          S.won ?? -1,
          ...(S.F || []).flatMap(f => [f.hold, f.hop, f.booms]),
          ...(MORE[kind]?.pack?.() || []),
        ]
      : 0,
  ];
}
export function partyHear(from, d, key, boss) {
  if (!G || !Array.isArray(d) || d[0] !== key || !Array.isArray(d[2])) return;
  const Q = (seen[from] ||= { n: 0, e: new Set() });
  if (d[1] <= Q.n) return;
  Q.n = d[1];
  const h = d[4];
  if (boss && !host && Array.isArray(h) && h.every(Number.isFinite)) {
    H.sync(h[0] / 100 + 0.07 - clock);
    S.tp = h[1] / 1000;
    if (h[2] >= 0 && (S.won ?? -1) < 0) win(h[2]);
    MORE[kind]?.unpack?.(h.slice(3));
    S.F?.forEach((f, i) => {
      const [o, hop, booms] = h.slice(3 + i * 3);
      if (!(hop >= f.hop)) return;
      if (o !== f.hold) take(f, o, f.hold);
      f.hop = hop;
      f.booms = booms;
    });
  }
  for (const q of d[2]) {
    if (!Array.isArray(q) || q.length < 11 || !q.every(Number.isFinite)) continue;
    const r = Rs[q[0]];
    if (!r || drives(q[0])) continue;
    Object.assign(r, { net: performance.now(), nx: q[1] / 100, nz: q[2] / 100, vx: q[3] / 100, vz: q[4] / 100, na: q[8] / 100 });
    if (q[5] & 1) r.stun = Math.max(r.stun, 0.2);
    if (q[5] & 2) r.dash = Math.max(r.dash, 0.15);
    if (!MORE[kind]?.ownScore) r.score = q[7];
    r.bonus = q[10];
    if (q[9] !== r.mv) {
      r.mv = q[9];
      moved(r, q[9]);
    }
    if (q[6] && !r.out) knocked(r, q[6] / 1000);
  }
  for (const e of Array.isArray(d[3]) ? d[3] : [])
    if (Array.isArray(e) && !Q.e.has(e[4])) {
      Q.e.add(e[4]);
      if (Math.abs(e[7] / 10 - clock) < 6) happen(e);
    }
}
function happen(e) {
  const [, k, a, b, , x, y] = e,
    r = Rs[a],
    z = Rs[b];
  if (!r || MORE[kind]?.happen?.(k, r, b, x, y, e[7] / 10)) return;
  if (k === 'pass' && z) {
    const f = S.F[y];
    if (f && x > f.hop) {
      f.hop = x;
      f.gave = a;
      f.gaveAt = clock;
      take(f, b, a);
      snd().whiff();
      if (b === me) H.warn('You’ve got it! Pass it on!');
    }
  }
  if (k === 'boom' && !r.out) {
    if (S.F[x]) S.F[x].hold = -1;
    knocked(r, y / 1000);
  }
  if (k === 'ball' && !stage3) toss(a, b, x / 100, y / 100);
  if (k === 'hurt') {
    pens[a].feel('shock', 0.8);
    if (a === me) {
      view.shake = 0.14;
      H.tag(a, 1);
      H.warn(`${H.name(b)} got you with a snowball!`);
    }
    if (b === me) H.pop('Got them!');
  }
  if (k === 'quake') {
    boom(r.x, r.z, 4, '#ffd62e');
    view.shake = 0.12;
    snd().blast();
    for (const q of alive())
      if (q !== r) {
        if (drives(q.o)) q.a += 0.1;
        pens[q.o].bonk(4);
      }
    if (a === me) H.pop('GOLD! Everyone wobbles!');
    else H.feed(H.name(a) + ' shook the drum!');
  }
  if (k === 'posed') {
    r.pose = 1 + x;
    r.poseT = 1.5;
    burst(r.x, 1.7, r.z, 12, 3.4);
    snd().pick();
    if (a === me) H.pop('+1 bonus!');
  }
  if (k === 'gull') {
    S.gull = { o: a, t: 0, x: r.x, z: r.z, sd: b };
    snd().beast(2);
    if (a === me) H.warn('SEAGULL! Keep running, or belly bump it!');
    else H.feed(`A seagull is after ${H.name(a)}!`);
  }
  if (k === 'rob') {
    const g = S.gull;
    if (g) g.did = b;
    if (b === 1) {
      say2('YOINK!', r.x, 2.7, r.z, 2);
      snd().chomp();
      feathers(r.x, 1.4, r.z, 8);
      if (a === me) H.warn(`It took ${x} fish!`);
    } else if (b === 2) {
      say2('BONK!', r.x, 2.7, r.z, 2);
      snd().thud(8);
      feathers(r.x, 1.6, r.z, 20);
      burst(r.x, 1.6, r.z, 10, 4);
      if (a === me) H.pop('Got it! +2');
    } else {
      snd().whiff();
      if (a === me) H.pop('Dodged!');
    }
  }
  if (k === 'shove' && z && !z.out) {
    const kx = x / 100,
      kz = y / 100;
    if (drives(b)) {
      z.vx += kx * 8.5;
      z.vz += kz * 8.5;
      z.stun = 0.5;
      if (kind === FISH && z.score > 0) {
        z.score--;
      }
    }
    pens[b].bonk(6);
    pens[b].feel('shock', 0.8);
    snd().thud(6);
    spray(z.x, z.z, kx * 4, kz * 4, 10);
    if (b === me) {
      view.shake = 0.12;
      H.tag(b, 1);
    }
    if (a === me) H.pop('Belly bump!');
    H.ouch(a, b);
  }
  if (k === 'got' && !S.gone?.[b]) {
    S.gone[b] = 1;
    const q = S.rain[b];
    H.tag(a, 0);
    if (a === me) {
      snd().fish((r.streak = (r.streak || 0) + 1));
      H.pop(q.k === M.NET ? 'A net! Long reach!' : q.k === M.GOLD ? 'Golden fish! +3' : '+1');
    }
    if (q.k === M.NET) {
      r.bag = M.NETS;
      snd().power();
    }
    pens[a].sv += 2.2;
    burst(q.x, 0.9, q.z, q.k === M.GOLD ? 18 : 6, 3);
  }
  if (k === 'flat') {
    r.flat = b === M.ANVIL ? 1.9 : 0;
    r.streak = 0;
    const p = pens[a];
    if (b === M.ANVIL) {
      snd().clang();
      say2('CLANG!', r.x, 2.6, r.z);
      view.shake = Math.max(view.shake, a === me ? 0.22 : 0.08);
      if (H.gore()) {
        gore(r.x, 0.3, r.z, 34, 0.8);
        bones(r.x, 0.5, r.z, 3, 0.7);
      }
      H.tell('anvil', -1, a);
    } else {
      snd().thud(8);
      say2('BONK!', r.x, 2.6, r.z, 1.9);
      p.dizzy = 1.4;
      p.bonk(7);
    }
    if (a === me) H.tag(a, 1);
  }
  if (k === 'caught') {
    const p = pens[a];
    r.back = { t: 0, x: r.x, z: r.z };
    S.slap = 0;
    snd().blast();
    say2('CAUGHT!', r.x, 2.7, r.z);
    p.feel('shock', 2);
    for (let i = 0; i < 26; i++) puff(r.x + rn(), 0.6 + rn(), r.z + rn(), rn() * 7, 1 + Math.random() * 4, 2 + Math.random() * 6, 0.22, 0.8);
    if (H.gore()) {
      gore(r.x, 0.8, r.z, 30);
      feathers(r.x, 1, r.z, 14);
      bones(r.x, 1, r.z, 3);
      p.bare(true);
    }
    if (a === me) {
      view.shake = 0.2;
      H.warn('Back to the start!');
    }
    H.tell('statue', -1, a);
  }
}
const take = (f, b, a) => {
  f.hold = b;
  f.flyT = 0;
  f.fly = Rs[a] ? [Rs[a].x, Rs[a].z] : null;
  H.redraw();
  if (b >= 0) pens[b].feel('shock', 2);
};
function win(s) {
  S.won = s;
  S.wonAt = clock;
  if (kind !== TUG) return;
  H.warn(me >= 0 && M.side(me) !== s ? 'Oh no!' : 'HEAVE!');
  snd().train();
  H.tell('shark', -1, Rs.find(r => M.side(r.o) !== s)?.o ?? 0);
}

// ---- somebody is out ---------------------------------------------------------------------
function knocked(r, at) {
  if (r.out) return;
  r.out = Math.max(0.001, at);
  r.t = 0;
  const k = pens[r.o],
    g = H.gore(),
    mineOut = r.o === me;
  r.sx = r.x;
  r.sz = r.z;
  H.redraw();
  if (mineOut && kind !== STATUE) {
    try {
      Shelf.buzz([80, 40, 120]);
    } catch {}
  }
  if (MORE[kind]?.knock) MORE[kind].knock(r, k, g, mineOut);
  else if (kind === HERRING) {
    r.fate = 'sky';
    snd().blast();
    say2('KABOOM!', r.x, 3, r.z, 3);
    boom(r.x, r.z, 3, '#ffd23f');
    view.shake = 0.3;
    view.dv -= 1;
    k.effect('coal');
    H.tell('blast', -1, r.o);
    for (let i = 0; i < 50; i++)
      puff(r.x + rn(), 0.8 + rn(), r.z + rn(), rn() * 11, Math.random() * 7, rn() * 11, 0.3 + Math.random() * 0.3, 0.9, DARK[i % 3]);
    if (g) {
      gib(k, 1.3);
      k.show(true);
      bones(r.x, 1, r.z, 3);
      k.bare(true);
    }
  } else if (kind === WHALE && S.W.some(w => w.brk && Math.abs(w.brk - at) < 0.02)) {
    r.fate = 'sea';
    k.feel('shock', 3);
    H.tell('slip', -1, r.o);
  } else if (kind === WHALE) {
    r.fate = 'sky';
    snd().fall(0.8);
    k.feel('shock', 4);
    if (g) {
      gore(r.x, 1, r.z, 26);
      bones(r.x, 1.4, r.z, 4);
      k.bare(true);
    }
    H.tell('burp', -1, r.o);
  } else if (kind === STATUE) {
    r.fate = 'goal';
    snd().pick();
    burst(r.x, 1.4, r.z, 30, 5);
    k.cheer = 1;
    if (mineOut) {
      H.count('You made it!');
      snd().win();
    } else H.feed(H.name(r.o) + ' got past the guard');
  } else if (kind === BOUNCE) {
    r.fate = 'topple';
    snd().thud(8);
    k.feel('shock', 5);
    H.tell('topple', -1, r.o);
    for (const q of alive()) pens[q.o].bonk(3);
  } else if (kind === EGG) {
    r.fate = 'chase';
    snd().rattle();
    say2('CRACK!', r.x, 2.4, r.z, 2);
    r.egg && (r.egg.visible = false);
    r.bits = P.shells().map((m, i) => {
      add(m, r.x, 0.3, r.z + 0.3);
      m.v = [Math.cos(i * 1.6) * 1.6, 2.4 + i * 0.2, 1 + Math.sin(i * 1.6) * 1.6];
      return m;
    });
    r.chick = add(P.chick(), r.x, 0, r.z + 0.4);
    k.feel('shock', 6);
    H.tell('egg', -1, r.o);
    for (let i = 0; i < 14; i++) puff(r.x + rn() * 0.4, 0.2, r.z + 0.4, rn() * 3, 1.5 + Math.random() * 2, rn() * 3, 0.12, 0.6, YOLK);
  } else if (kind === COPY) {
    r.fate = 'trip';
    snd().clang();
    say2(['OOPS!', 'SPLAT!', 'NOPE!'][r.o % 3], r.x, 2.3, r.z, 1.9);
    k.bonk(8);
    k.dizzy = 2.2;
    H.tell('trip', -1, r.o);
    if (g) {
      gore(r.x, 1.2, r.z, 34, 0.9);
      feathers(r.x, 1, r.z, 10);
      tearOff(k, [rn() * 3, 2 + Math.random()], snd());
    }
  }
}
const DARK = ['#20242a', '#ff8a1f', '#5a5f66'].map(c => new T.Color(c)),
  YOLK = new T.Color('#ffc531');
function fate(r, k, t, dt) {
  r.t += dt;
  if (MORE[kind]?.fate) return MORE[kind].fate(r, k, t, dt);
  const u = r.t;
  if (r.fate === 'goal') {
    k.yaw += wrapAng(0 - k.yaw) * Math.min(1, dt * 6);
    k.face = 0;
    k.pose(t, dt);
    return;
  }
  if (r.fate === 'sky') {
    r.y = 15 * u - 2.6 * u * u;
    k.spin = u * 11;
    k.x = r.sx + rn() * 0.05;
    k.z = r.sz;
    k.y = r.y;
    k.yaw += dt * 9;
    if (u < 1.2) {
      if (Math.random() < dt * 60) puff(k.x + rn() * 0.4, k.y, k.z + rn() * 0.4, rn(), -2, rn(), 0.3, 0.9, kind === WHALE ? undefined : DARK[2]);
      k.pose(t, dt);
    } else if (!r.gone) {
      r.gone = 1;
      k.show(false);
      for (let i = 0; i < 14; i++) sparkle(k.x + rn(), k.y + rn(), k.z + rn(), YOLK);
      snd().tick();
    }
    return;
  }
  const I = placeInfo(),
    hitSea = (x, z) => {
      r.wet = u;
      r.wx = x;
      r.wz = z;
      if (I.air) return snd().fall(0.6);
      if (I.low) return;
      splash(x, z);
      snd().splash();
      k.floating = true;
      if (H.gore()) {
        gore(x, 0.3, z, 40);
        snd().chomp();
        k.bare(true);
      }
    };
  const after = () => {
    // over the edge: into the sea, down to the circus floor, or a very long way
    const f = u - r.wet;
    if (I.air) {
      if (f < 1.5) {
        k.x = r.wx * (1 + f * 0.5);
        k.z = r.wz * (1 + f * 0.5);
        k.y = 1.6 * f - 9 * f * f;
        k.spin = f * 7;
        k.scared = 1;
        k.pose(t, dt);
      } else if (!r.gone) {
        r.gone = 1;
        k.show(false);
      }
      return;
    }
    if (I.low) {
      const y = Math.max(I.low, 1.4 * f - 9 * f * f);
      k.x = r.wx * (1 + Math.min(0.5, f) * 0.3);
      k.z = r.wz * (1 + Math.min(0.5, f) * 0.3);
      k.y = y;
      if (y > I.low) {
        k.scared = 1;
        k.spin = f * 6;
        k.pose(t, dt);
        return;
      }
      if (!r.thud) {
        r.thud = 1;
        k.spin = 0;
        k.dizzy = 2.5;
        snd().thud(9);
        say2('THUMP!', k.x, I.low + 2.4, k.z, 1.8);
        for (let i = 0; i < 30; i++) puff(k.x + rn(), I.low + 0.1, k.z + rn(), rn() * 6, 1 + Math.random() * 3, rn() * 6, 0.3, 0.8);
        if (H.gore()) {
          gore(k.x, I.low + 0.4, k.z, 30, 0.7);
          bones(k.x, I.low + 0.5, k.z, 4, 0.6);
          k.bare(true);
        }
      }
      k.scared = 0;
      k.feel('ko', 0.3);
      k.pose(t, dt);
      k.p.tilt.rotation.x += 1.4;
      k.p.tilt.position.y += 0.3;
      return;
    }
    k.x = r.wx;
    k.z = r.wz;
    k.y = -0.42 + 0.05 * Math.sin(t * 2.3 + r.o);
    k.pose(t, dt);
  };
  if (r.fate === 'sea') {
    if (r.wet === undefined) hitSea(r.sx * 1.05, r.sz * 1.05);
    return after();
  }
  if (r.fate === 'topple') {
    // over sideways like a skittle, then off the edge
    if (r.wet) return after();
    const a = Math.atan2(r.sz, r.sx),
      d = Math.hypot(r.sx, r.sz) + Math.max(0, u - 0.35) ** 2 * 5.5;
    k.x = Math.cos(a) * d;
    k.z = Math.sin(a) * d;
    if (d > R + 0.3) return hitSea(Math.cos(a) * (R + 0.9), Math.sin(a) * (R + 0.9));
    k.y = 0;
    k.pose(t, dt);
    k.p.tilt.rotation.z += 1.45 * smooth(u / 0.35);
    if (u > 0.4 && Math.random() < dt * 40) spray(k.x, k.z, 0, 0, 1);
    return;
  }
  if (r.fate === 'chase') {
    for (const m of r.bits || []) {
      if (m.position.y < 0.04 && m.v[1] < 0) continue;
      m.v[1] -= 9 * dt;
      m.position.x += m.v[0] * dt;
      m.position.y = Math.max(0.03, m.position.y + m.v[1] * dt);
      m.position.z += m.v[2] * dt;
      m.rotation.x += dt * 5;
    }
    const run = q => {
        q = Math.max(0, q - 0.55);
        const a = q * 4.6,
          w = 0.95;
        if (q < 1.5) return [r.sx + w * (1 - Math.cos(a)) * (r.sx > 0 ? -1 : 1), r.sz + w * Math.sin(a), 0];
        const a1 = 1.5 * 4.6,
          x1 = r.sx + w * (1 - Math.cos(a1)) * (r.sx > 0 ? -1 : 1),
          z1 = r.sz + w * Math.sin(a1),
          s = (q - 1.5) * 4.6,
          dir = r.sx === 0 ? (r.o % 2 ? 1 : -1) : Math.sign(r.sx);
        return [x1 + dir * s, z1 - s * 0.15, s];
      },
      [x, z] = run(u),
      [cx, cz] = run(u - 0.3),
      c = r.chick;
    if (c) {
      const px = c.position.x,
        pz = c.position.z,
        s = clamp(u * 3, 0.2, 1) * 1.15;
      c.scale.setScalar(s);
      c.position.x = u < 0.85 ? r.sx : cx;
      c.position.z = u < 0.85 ? r.sz + 0.4 * (1 - clamp((u - 0.5) * 3)) : cz;
      c.position.y = Math.abs(Math.sin(u * 19)) * 0.13;
      const mx = c.position.x - px,
        mz = c.position.z - pz;
      if (Math.hypot(mx, mz) > 0.003) c.rotation.y = Math.atan2(mx, mz);
      c.f[0].position.z = 0.09 * Math.sin(u * 24);
      c.f[1].position.z = -0.09 * Math.sin(u * 24);
      if (Math.hypot(cx, cz) > R - 0.5) {
        c.position.set(px, Math.abs(Math.sin(u * 9)) * 0.16, pz);
      }
      if (Math.random() < dt * 5) snd().squeak(8);
      if (!r.peep && u > 0.6) {
        r.peep = 1;
        if (H.gore()) {
          gore(r.sx, 0.5, r.sz, 16, 0.6);
          feathers(r.sx, 0.8, r.sz, 10);
        }
      }
    }
    if (r.wet) return after();
    if (Math.hypot(x, z) > R + 0.35) return hitSea(x * 1.08, z * 1.08);
    const vx = x - k.x,
      vz = z - k.z;
    k.x = x;
    k.z = z;
    k.y = 0;
    k.scared = 1;
    if (Math.hypot(vx, vz) > 0.002) k.yaw += wrapAng(Math.atan2(vx, vz) - k.yaw) * Math.min(1, dt * 14);
    k.pose(t, dt);
    waddle(k, t, 1.5);
    return;
  }
  if (r.fate === 'trip') {
    const f = smooth((u - 0.55) / 0.3);
    k.x = r.sx + Math.sin(u * 5) * 0.2 * (1 - f);
    k.y = 0;
    k.yaw = u < 0.6 ? k.yaw + dt * 16 : k.yaw;
    k.feel(u < 0.6 ? 'shock' : 'ko', 0.3);
    k.pose(t, dt);
    k.p.tilt.rotation.x += 1.35 * f;
    k.p.tilt.position.y += 0.3 * f;
    if (u > 0.6 && !r.thud) {
      r.thud = 1;
      snd().thud(7);
      spray(k.x, k.z, 0, 0, 14);
    }
    return;
  }
  if (r.fate === 'hole') {
    const h = Math.max(0, u - r.late),
      d = clamp(h / 0.55),
      q = 1 - d * d;
    k.x = r.sx * q;
    k.z = r.sz * q;
    k.y = d < 1 ? 0.35 * Math.sin(d * Math.PI) : -0.4 - (h - 0.55) * 5;
    k.lie = 0.8;
    if (h > 0.62 && !r.gone) {
      r.gone = 1;
      k.show(false);
      S.bite = 1;
      snd().chomp();
      splash(rn(), rn());
      say2('CHOMP!', 0, 3, 0, 2.6);
      view.shake = 0.2;
      if (H.gore()) {
        gore(0, 0.6, 0, 44);
        bones(0, 0.8, 0, 5);
        feathers(0, 1, 0, 12);
      }
    }
    if (!r.gone) {
      k.scared = 1;
      k.pose(t, dt);
    }
  }
}
// ---- walking about ------------------------------------------------------------------------
function waddle(k, t, v) {
  const q = clamp(v / 2.5),
    s = t * 13 + k.seed;
  k.p.tilt.rotation.z += Math.sin(s) * 0.17 * q;
  k.p.tilt.rotation.x += 0.1 * q;
  k.p.g.position.y += Math.abs(Math.cos(s)) * 0.09 * q;
  k.p.all[1].rotation.y = Math.sin(s) * 0.42 * q;
}
function step(r, ix, iz, dt, top) {
  const l = Math.hypot(ix, iz);
  if (l > 1) {
    ix /= l;
    iz /= l;
  }
  if (r.stun > 0) ix = iz = 0;
  const X = MORE[kind];
  if (X?.frozen?.()) ix = iz = r.want = 0;
  if (X?.step?.(r, ix, iz, dt)) return;
  if (X?.quick) top *= X.quick(r);
  const oil = X?.oil ? X.oil(r) : S.pats?.some(q => Math.hypot(r.x - q[0], r.z - q[1]) < q[2]);
  if (oil && !r.oil && r.o === me) H.pop('Slippery!');
  r.oil = oil;
  if (oil) top *= 1.25;
  const e = 1 - Math.exp(-dt * (r.stun > 0 ? 2.6 : oil ? 0.9 : 9));
  if (r.dash <= 0) {
    r.vx += (ix * top - r.vx) * e;
    r.vz += (iz * top - r.vz) * e;
  }
  if (l > 0.15) {
    r.fx = ix;
    r.fz = iz;
  }
  if (r.want && r.cd <= 0 && r.stun <= 0) {
    const x = r.fx ?? 0,
      z = r.fz ?? 1,
      m = Math.hypot(x, z) || 1;
    r.dash = 0.3;
    r.cd = 1.15;
    r.vx = (x / m) * 8;
    r.vz = (z / m) * 8;
    r.hitN = 0;
    if (r.o === me) snd().whiff();
  }
  r.want = 0;
  r.x += r.vx * dt;
  r.z += r.vz * dt;
  for (const q of Rs) {
    if (q === r || q.out || q.ride) continue;
    const dx = r.x - q.x,
      dz = r.z - q.z,
      d = Math.hypot(dx, dz) || 0.01;
    if (d < 0.9) {
      const p = (0.9 - d) * (drives(q.o) ? 0.5 : 0.8);
      r.x += (dx / d) * p;
      r.z += (dz / d) * p;
      if (r.dash > 0 && !r.hitN) {
        r.hitN = 1;
        r.dash = 0;
        r.vx *= -0.25;
        r.vz *= -0.25;
        say('shove', r.o, q.o, Math.round((-dx / d) * 100), Math.round((-dz / d) * 100));
      }
    }
  }
  if (X?.bound) return X.bound(r);
  const d = Math.hypot(r.x, r.z),
    lim = R - 0.42;
  if (d > lim) {
    r.x *= lim / d;
    r.z *= lim / d;
    const n = (r.vx * r.x + r.vz * r.z) / lim;
    if (n > 0) {
      r.vx -= (r.x / lim) * n;
      r.vz -= (r.z / lim) * n;
    }
  }
}
const go = (r, x, z, near = 0.15) => {
  const dx = x - r.x,
    dz = z - r.z,
    d = Math.hypot(dx, dz);
  return d < near ? [0, 0] : [(dx / d) * Math.min(1, d * 2), (dz / d) * Math.min(1, d * 2)];
};
// ---- what the bots do -------------------------------------------------------------------
// easy, normal, hard: how often they blunder, and how slow they are to react
const oops = () => [2.2, 1, 0.35][H.lvl()],
  slow = () => [1.7, 1, 0.65][H.lvl()];
const BRAIN = {
  [HERRING](r) {
    const F = holding(r.o);
    if (F) {
      let to = null,
        bd = 99;
      for (const q of alive()) {
        if (q === r || holds(q.o) || (q.o === F.gave && clock - F.gaveAt < 1.1)) continue;
        const d = Math.hypot(q.x - r.x, q.z - r.z);
        if (d < bd) {
          bd = d;
          to = q;
        }
      }
      if (!to) return [0, 0];
      if (bd < 2.3 && Math.random() < 0.02) r.want = 1;
      return go(r, to.x + to.vx * 0.22, to.z + to.vz * 0.22, 0);
    }
    const h = S.F.map(f => Rs[f.hold])
      .filter(q => q && !q.out)
      .sort((a, b) => Math.hypot(a.x - r.x, a.z - r.z) - Math.hypot(b.x - r.x, b.z - r.z))[0];
    if (!h) return go(r, (r.tx ??= rn() * R), (r.tz ??= rn() * R), 0.5);
    const dx = r.x - h.x,
      dz = r.z - h.z,
      d = Math.hypot(dx, dz) || 1,
      e = Math.hypot(r.x, r.z) / R;
    if (d > 4.4) return go(r, r.x * 0.6 - h.x * 0.4, r.z * 0.6 - h.z * 0.4, 0.6).map(v => v * 0.5);
    const s = Math.sign(dx * r.z - dz * r.x) || 1,
      w = e > 0.72 ? 1.3 : 0.25;
    if (d < 1.7 && Math.random() < 0.012) r.want = 1;
    return [(dx / d - (r.z / R) * s * w - (r.x / R) * e * 0.9) * r.skill, (dz / d + (r.x / R) * s * w - (r.z / R) * e * 0.9) * r.skill];
  },
  [WHALE](r) {
    const w = S.W[S.wi],
      safe = S.edge ? S.edge.next : R;
    if (S.edge && clock > S.edge.t + r.lag && Math.hypot(r.x, r.z) > safe - 0.75 && !(w && clock > w.t - w.w)) return go(r, 0, 0);
    if (!w || clock < w.t - w.w + r.lag) {
      r.plan = null;
      return r.idle > clock
        ? r.iv
        : ((r.idle = clock + 0.5 + Math.random()), (r.iv = Math.random() < 0.5 ? [0, 0] : go(r, rn() * safe, rn() * safe).map(v => v * 0.5)));
    }
    if (r.plan?.i !== S.wi) {
      r.lag = Math.random() < (0.07 + clock * 0.004) * oops() ? w.w * 0.8 : (0.15 + Math.random() * 0.45) * slow();
      let b = [r.x, r.z],
        bd = 99;
      const m = { ...w, D: w.D?.map(d => [d[0], d[1], d[2] + 0.35]), safe: w.big ? [w.safe[0], w.safe[1], w.safe[2] * 0.6] : 0 };
      if (w.big) b = [w.safe[0] + rn() * 0.8, w.safe[1] + rn() * 0.8];
      else
        for (let i = 0; i < 60; i++) {
          const a = i * 2.4,
            d = i ? Math.sqrt(i / 60) * (safe - 0.6) : 0,
            x = i ? Math.cos(a) * d : r.x,
            z = i ? Math.sin(a) * d : r.z,
            l = Math.hypot(x - r.x, z - r.z);
          if (!M.hit(m, x, z) && l < bd) {
            bd = l;
            b = [x, z];
          }
        }
      r.plan = { i: S.wi, b };
    }
    if (w.big && Math.random() < 0.006) r.want = 1;
    return go(r, ...r.plan.b, 0.1);
  },
  [FISH](r) {
    const gl = S.gull;
    if (gl?.o === r.o && gl.did === undefined) {
      if (r.nerve !== gl) {
        r.nerve = gl;
        r.brave = Math.random();
      }
      if (gl.t > M.GULL - 0.16 && r.brave < 0.25) r.want = 1;
      if (gl.t > M.GULL - 0.55 && r.brave > 0.5) {
        const a = Math.atan2(-r.z, -r.x) + 0.6;
        return [Math.cos(a), Math.sin(a)];
      }
    }
    let best = null,
      bs = -9;
    S.rain.forEach((q, i) => {
      const e = q.t - clock;
      if (S.gone[i] || e > 1.35 || e < -0.9) return;
      const d = Math.hypot(q.x - r.x, q.z - r.z);
      if (M.nasty(q.k)) {
        if (d < 0.95 && e > -0.05 && e < 0.7 * r.skill && bs < 8) {
          bs = 8;
          best = [r.x * 2 - q.x + 0.01, r.z * 2 - q.z];
        }
        return;
      }
      const s =
        (q.k === M.NET ? 2.4 : q.k === M.GOLD ? 3 : 1) * 2 -
        d * 0.8 -
        Math.max(0, d / 3.4 - Math.max(0, e)) -
        ((i * 7) % Rs.length === r.o ? 0 : 1.1);
      if (s > bs) {
        bs = s;
        best = [q.x, q.z];
      }
    });
    if (Math.random() < 0.003) r.want = 1;
    return best ? go(r, ...best, 0.1).map(v => v * r.skill) : [0, 0];
  },
};
// ---- out, but not finished: a seat at the side and a pile of snowballs --------------------------
const LINE = (n, i) => i - (n - 1) / 2;
const BENCH = {
  ...Object.fromEntries(Object.keys(MORE).filter(k => MORE[k].bench).map(k => [k, MORE[k].bench])),
  [HERRING]: (i, n) => {
    const a = -1.571 + LINE(n, i) * 0.3;
    return [Math.cos(a) * (M.MINIS[HERRING].R + 0.62), 0.57, Math.sin(a) * (M.MINIS[HERRING].R + 0.62)];
  },
  [WHALE]: (i, n) => {
    const a = -1.571 + LINE(n, i) * 0.3;
    return [Math.cos(a) * 6.3, -0.12, Math.sin(a) * 6.3];
  },
  [BOUNCE]: (i, n) => [LINE(n, i) * 1.25, -1.15, -9.3],
  [EGG]: (i, n) => [LINE(n, i) * 1.15, 0.62, -6],
  [COPY]: (i, n, r) => [r.hx, 0, r.hz],
};
let balls = [];
const EVERY = 2.2;
function bench(r, k, t, dt) {
  if (!r.sat) {
    r.sat = 1;
    r.bi = r.o;
    r.jump = 0;
    Object.assign(k, { floating: false, spin: 0, scared: 0, dizzy: 0, roll: 0, lie: 0 });
    k.effect('');
    k.bare(false);
    k.show(true);
    r.next = clock + 1 + Math.random() * 3;
    if (kind === WHALE || MORE[kind]?.float) r.raft = add(P.seat());
    if (r.chick) r.chick.visible = false;
    r.bits?.forEach(m => {
      m.visible = false;
    });
    if (r.o === me) H.out();
  }
  const [x, y, z] = BENCH[kind](r.bi, Rs.length, r),
    bob = r.raft ? 0.07 * Math.sin(t * 1.7 + r.bi) : 0;
  r.jump = Math.min(1, r.jump + dt * 2.2);
  const u = r.jump;
  k.x = x;
  k.z = z;
  k.y = y + bob + (kind === COPY ? 0 : 3 * (1 - u) * (1 - u));
  if (r.raft) {
    r.raft.position.set(x, y + bob - 0.18, z);
  }
  if (u >= 1 && !r.plop) {
    r.plop = 1;
    k.bonk(5);
    snd().thud(3);
  }
  k.yaw += wrapAng(Math.atan2((r.aimX ?? 0) - x, (r.aimZ ?? 2) - z) - k.yaw) * Math.min(1, dt * 8);
  k.face = k.yaw;
  r.fling = Math.max(0, (r.fling || 0) - dt * 3);
  k.pose(t, dt);
  if (r.fling) {
    const f = r.fling;
    k.p.fl[1].rotation.z = 2.9 * f;
    k.p.fl[1].rotation.x = -1.4 * f;
    k.p.tilt.rotation.x += 0.5 * Math.sin(f * 3.14);
  }
  if (drives(r.o) && !hand(r) && clock > r.next && !stage3) {
    r.next = clock + 4 + Math.random() * 4;
    const L = alive();
    if (L.length > 1) lob(r, L[(Math.random() * L.length) | 0], rn() * 1.2, rn() * 1.2);
  }
}
const lob = (r, q, dx = 0, dz = 0) => {
  r.thrown = clock;
  const l = ROAM(kind) ? 0.35 : 0;
  say('ball', r.o, q.o, Math.round((q.x + q.vx * l + dx) * 100), Math.round((q.z + q.vz * l + dz) * 100));
};
export function partyThrow(px, py) {
  // I'm out: whoever is nearest my finger gets it
  const r = Rs[me];
  if (!r?.sat || stage3 || clock - (r.thrown ?? -9) < EVERY) return false;
  let to = null,
    bd = 120;
  const v = new T.Vector3();
  for (const q of alive()) {
    const k = pens[q.o];
    v.set(k.x, k.y + 0.7, k.z);
    deck.localToWorld(v);
    v.project(cam);
    const d = Math.hypot((v.x * 0.5 + 0.5) * innerWidth - px, (-v.y * 0.5 + 0.5) * innerHeight - py);
    if (d < bd) {
      bd = d;
      to = q;
    }
  }
  if (!to) return false;
  lob(r, to);
  return true;
}
export const partyReload = () => {
  const r = Rs[me];
  return r?.sat && !stage3 ? clamp((clock - (r.thrown ?? -9)) / EVERY) : -1;
};
function toss(a, b, x, z) {
  const r = Rs[a],
    k = pens[a];
  if (!r || !Rs[b]) return;
  r.fling = 1;
  r.aimX = x;
  r.aimZ = z;
  const m = snowball();
  m.scale.setScalar(0.85);
  balls.push({
    m: add(m, k.x, k.y + 1, k.z),
    a,
    b,
    t: 0,
    T: clamp(0.45 + Math.hypot(k.x - x, k.z - z) * 0.055, 0.6, 1.15),
    x0: k.x,
    y0: k.y + 1,
    z0: k.z,
    x,
    z,
  });
  snd().whiff();
  if (b === me) H.pop('Snowball incoming!');
}
function flight(dt) {
  balls = balls.filter(q => {
    q.t += dt;
    const u = q.t / q.T,
      z = Rs[q.b],
      still = !ROAM(kind);
    if (still) {
      q.x = pens[q.b].x;
      q.z = pens[q.b].z;
    }
    q.m.position.set(q.x0 + (q.x - q.x0) * u, q.y0 + (0.8 - q.y0) * u + Math.sin(u * Math.PI) * 2.6, q.z0 + (q.z - q.z0) * u);
    q.m.rotation.x += dt * 12;
    if (u < 1) return true;
    drop(q.m);
    const p = q.m.position,
      hit = z && !z.out && Math.hypot(pens[q.b].x - q.x, pens[q.b].z - q.z) < 0.85;
    for (let i = 0; i < 26; i++) puff(p.x, p.y, p.z, rn() * 7, Math.random() * 4, rn() * 7, 0.12 + Math.random() * 0.16, 0.7, SNOW);
    snd().thud(4);
    if (hit) {
      pens[q.b].bonk(5);
      say2('SPLAT!', q.x, 2.6, q.z, 1.7);
      if (drives(q.b)) {
        const dx = q.x - q.x0,
          dz = q.z - q.z0,
          l = Math.hypot(dx, dz) || 1;
        if (ROAM(kind)) {
          z.stun = 0.4;
          z.vx += (dx / l) * 4.5;
          z.vz += (dz / l) * 4.5;
        } else if (kind === BOUNCE) z.a += 0.11;
        else if (kind === EGG) z.w += (rn() > 0 ? 1 : -1) * (0.75 + clock * 0.006);
        else if (kind === COPY) z.snow = clock + 1;
        say('hurt', q.b, q.a);
      }
    }
    return false;
  });
}
const SNOW = new T.Color('#ffffff');
function strike(r) {
  const q = S.L && M.lookAt(S.L, clock);
  if (kind !== STATUE || !S.on || !q || r.out || r.back || r.posed === q.a) return;
  r.posed = q.a;
  if (M.inBeam(r.x, r.z, clock - q.b) && r.z < M.START - 0.3) {
    say('caught', r.o);
    r.vz = 0;
    r.stun = 1.35;
    r.z = M.START;
    return;
  }
  r.bonus = Math.min(5, r.bonus + 1);
  say('posed', r.o, -1, (Math.random() * 4) | 0);
}
export const partyPose = () => {
  const r = Rs[me];
  if (r) strike(r);
};
// ---- the eight games --------------------------------------------------------------------
const OPEN = {
  [HERRING](n) {
    S.F = (n >= M.PACK ? [0, 1] : [0]).map(i => {
      const m = add(P.hotHerring());
      m.visible = false;
      return { i, m, hold: -1, hop: 0, booms: 0, next: 0.5 + i * 3.2, gaveAt: -9 };
    });
    S.beep = 0;
    S.pats = M.pats(seed, R);
    S.lumps = S.pats.map(q => add(P.butter(q[2]), q[0], 0, q[1]));
  },
  [WHALE]() {
    S.W = M.waves(seed, R);
    S.wi = 0;
    S.marks = [];
    S.beasts = [];
    const g0 = G;
    loadWhales().then(
      make => {
        if (G === g0)
          S.beasts = [0, 1, 2, 3, 4, 5].map(() => {
            const w = make();
            w.rotation.order = 'YXZ';
            w.visible = false;
            G.add(w);
            return w;
          });
      },
      () => {},
    );
    S.holes = [0, 1, 2, 3, 4].map((_, i) => {
      const h = iceHole(1.15, 1 + (i % 2), 9);
      G.add(h);
      h.set(0, 0, 0);
      return h;
    });
    S.up = [];
  },
  [STATUE]() {
    S.L = M.looks(seed);
    S.w = add(P.walrus(1), 0, 0, -7.5);
    S.w.scale.setScalar(1.15);
    S.w.rotation.y = Math.PI;
    S.wy = Math.PI;
    add(P.strip(7.4, 0.62, P.checks()), 0, 0.016, M.GOAL);
    add(P.strip(7.4, 0.12, '#e8413c'), 0, 0.016, M.START - 0.75);
    S.slap = 9;
  },
  [BOUNCE]() {
    S.B = M.beats(seed);
    S.bi = 0;
    S.hits = Rs.map(() => new Set());
    S.cue = add(P.hoop('#ffffff', 0.09, 1));
    S.cue2 = add(P.hoop('#ffd62e', 0.1, 1));
    S.plan = {};
  },
  [FISH](n) {
    S.rain = M.rain(seed, R, n);
    S.gone = {};
    S.live = {};
    S.pool = [[], [], [], [], []];
    S.gt = M.gulls(seed);
    S.gi = 0;
    S.bird = add(P.gull(), 0, -40, 0);
    S.bird.scale.setScalar(1.05);
    S.shade = add(P.disc('#0a1a26', 0.5));
    S.shade.visible = false;
    S.nets = Rs.map(() => {
      const m = add(P.net());
      m.visible = false;
      return m;
    });
  },
  [EGG]() {
    Rs.forEach(r => {
      r.a = r.o % 2 ? 0.1 : -0.1;
      r.w = 0;
      r.egg = add(P.egg());
      r.egg.scale.setScalar(1.15);
    });
    S.gust = M.gusts(seed);
    S.gi = 0;
  },
  [TUG]() {
    S.p = S.tp = 0;
    S.won = -1;
    S.seen = Rs.map(() => 0);
    S.rope = add(P.rope(11.5), 0, 0.62, 0);
    S.shark = add(P.shark(), 0, -1, 0);
    S.shark.scale.setScalar(0.95);
    S.size = [0, 1].map(s => Rs.filter(r => M.side(r.o) === s).length);
    S.taps = 0;
    S.H = M.heaves(seed);
    S.hi = 0;
    S.pull = [new Set(), new Set()];
  },
  [COPY]() {
    S.D = M.dances(seed);
    S.boss = new Penguin(3, { h: 'crown', p: 'solid', x: 'cape' });
    S.boss.blob = blob();
    S.boss.blob.scale.setScalar(1.7);
    S.boss.blob.position.set(0, 1.12, -2.7);
    Object.assign(S.boss, { x: 0, z: -2.7, big: 1.8, bigTo: 1.8, yaw: 0 });
    S.bm = { mt: 9, m: 0 };
    S.shown = '';
    S.got = Rs.map(() => 0);
    S.ri = 0;
    S.plan = {};
  },
};
let inp = { x: 0, z: 0, hold: false, u: 0 };
const TICK = {
  [HERRING](t, dt) {
    S.lumps.forEach((m, i) => {
      m.pat.position.x = 0.3 * Math.sin(t * 0.5 + i * 2);
      m.pat.position.z = 0.3 * Math.cos(t * 0.4 + i);
    });
    S.heat = 0;
    for (const F of S.F) {
      const live = alive(),
        on = F.i === 0 || live.length > 3;
      if (host && !on && F.hold >= 0) {
        F.hold = -1;
        F.hop++;
        F.next = 1e9;
      }
      if (host && on && clock > F.next && F.hold < 0 && live.length > 1) {
        const L = live.filter(r => !holds(r.o)),
          o = L[(Math.random() * L.length) | 0]?.o;
        if (o !== undefined) {
          F.hop++;
          F.gave = -1;
          take(F, o, -1);
          if (o === me) H.warn('You’ve got it! Pass it on!');
        }
      }
      if (F.hold >= 0 && F.was !== F.booms) {
        F.was = F.booms;
        F.lit = clock;
        F.fuse = M.fuse(seed + F.i * 501, F.booms);
      }
      const f = F.m,
        r = Rs[F.hold];
      f.visible = !!r && !r.out;
      if (!f.visible) continue;
      const left = Math.max(0, F.lit + F.fuse - clock),
        heat = clamp(1 - left / F.fuse),
        k = pens[r.o];
      S.heat = Math.max(S.heat, heat);
      F.flyT += dt;
      const u = clamp(F.flyT / 0.2),
        big = 1.15 + heat * 0.35 + (heat > 0.6 ? 0.12 * Math.sin(t * 30) : 0.05 * Math.sin(t * 9));
      f.position.set(
        F.fly ? F.fly[0] + (r.x - F.fly[0]) * u : r.x,
        1.98 + 0.06 * Math.sin(t * 7) + Math.sin(u * Math.PI) * 0.7,
        F.fly ? F.fly[1] + (r.z - F.fly[1]) * u : r.z,
      );
      f.rotation.set(0, t * 2.2 + heat * t, 0.15 * Math.sin(t * (12 + heat * 30)));
      f.scale.setScalar(big);
      f.glow(S.heat * (1.1 + 0.9 * Math.sin(t * (8 + heat * 34))));
      k.scared = 1;
      sparkle(f.position.x, f.position.y + 0.62 * big, f.position.z, DARK[1]);
      if (drives(r.o) && r.stun <= 0)
        for (const q of alive())
          if (
            q !== r &&
            !holds(q.o) &&
            Math.hypot(q.x - r.x, q.z - r.z) < 1.04 &&
            !(q.o === F.gave && clock - F.gaveAt < 0.9) &&
            !(clock - F.gaveAt < 0.3)
          ) {
            say('pass', r.o, q.o, F.hop + 1, F.i);
            break;
          }
      if (host && left <= 0 && clock - F.gaveAt > 0.25) {
        F.booms++;
        F.next = clock + 2.1;
        F.hop++;
        say('boom', r.o, -1, F.i, Math.round(clock * 1000));
        F.hold = -1;
      }
    }
    if (S.heat && clock > S.beep) {
      S.beep = clock + 0.12 + 0.6 * (1 - S.heat);
      snd().tick();
    }
  },
  [WHALE](t, dt) {
    const w = S.W[S.wi];
    if (w && clock > w.t - w.w && S.shownW !== S.wi) {
      S.shownW = S.wi;
      S.marks = w.big
        ? [P.allBut(R - 0.05, ...w.safe, '#e0301c', 0.5), P.hoop('#3dffa0', 0.1, 1)]
        : w.D.flatMap(d => {
            const m = P.disc('#e0301c', 0.45),
              h = P.hoop('#fff2ea', 0.045, 0.95);
            m.position.x = h.position.x = d[0];
            m.position.z = h.position.z = d[1];
            m.r = h.r = d[2];
            return [m, h];
          });
      if (w.big) {
        const h = S.marks[1];
        h.position.set(w.safe[0], 0.024, w.safe[1]);
        h.r = w.safe[2];
        H.warn('BIG ONE! Get in the green ring!');
      }
      S.marks.forEach(m => G.add(m));
      snd().rumble(w.big ? 1.6 : 0.8);
    }
    const u = w ? clamp((clock - w.t + w.w) / w.w) : 0;
    S.marks.forEach((m, i) => {
      const fl = 0.5 + 0.5 * Math.sin(t * (6 + u * 24));
      if (m.r) m.scale.setScalar(m.r * (i % 2 || w?.big ? 1 : 0.25 + 0.75 * u));
      m.material.opacity = i % 2 ? 1 : 0.28 + 0.4 * u * (0.5 + fl * 0.5);
    });
    if (S.marks.length) view.shake = Math.max(view.shake, u * u * 0.05);
    if (w && S.upW !== S.wi && clock > w.t - (w.big ? 0.72 : 0.3)) {
      S.upW = S.wi;
      S.up = w.big
        ? [{ i: 0, big: 1, t: -0.72, s: w.at < -1.571 ? 1 : -1 }]
        : w.D.slice(0, 5).map((d, i) => ({ i, d, t: -0.3, yaw: (((i * 37 + S.wi * 53) % 100) / 100 - 0.5) * 1.5 }));
      if (w.big) {
        snd().beast(1);
        splash(-S.up[0].s * (R + 3), -1);
      }
    }
    if (w && clock >= w.t) {
      // up they come
      S.marks.forEach(drop);
      S.marks = [];
      for (const r of alive()) if (drives(r.o) && M.hit(w, r.x, r.z)) knocked(r, w.t);
      snd().blast();
      snd().splash();
      view.shake = w.big ? 0.34 : 0.18;
      if (w.big) {
        say2('WHAAALE!', 0, 3.6, 0, 3.2);
        for (let i = 0; i < 150; i++) {
          const a = Math.random() * 6.28,
            d = Math.random() * R;
          puff(
            Math.cos(a) * d,
            4 + Math.random() * 2,
            Math.sin(a) * d,
            rn() * 3,
            -4 - Math.random() * 5,
            rn() * 3,
            0.2 + Math.random() * 0.3,
            1,
            undefined,
            9,
          );
        }
      } else
        for (const d of w.D) {
          splash(d[0], d[1]);
          for (let i = 0; i < 46; i++) {
            const a = Math.random() * 6.28,
              v = 1.5 + Math.random() * 3.4;
            puff(
              d[0] + Math.cos(a) * d[2] * 0.8,
              0.1,
              d[1] + Math.sin(a) * d[2] * 0.8,
              Math.cos(a) * v,
              3 + Math.random() * 6.5,
              Math.sin(a) * v,
              0.16 + Math.random() * 0.26,
              1.1,
              undefined,
              10,
            );
          }
        }
      S.wi++;
    }
    {
      const v = S.W[S.wi - 1];
      if (v?.big && !v.done && !S.edge) {
        S.edge = v;
        showWarn(v.next);
        if (Math.hypot(Rs[me]?.x || 0, Rs[me]?.z || 0) > v.next - 0.5 && Rs[me] && !Rs[me].out) H.warn('The edge is cracking! Get inside the ring!');
      }
      if (S.edge && clock >= S.edge.brk) {
        const q = S.edge;
        S.edge = null;
        q.done = 1;
        showWarn(0);
        for (const r of alive()) if (drives(r.o) && Math.hypot(r.x, r.z) > q.next + 0.05) knocked(r, q.brk);
        R = q.next;
        buildFloe(M.MINIS[kind].map, M.MINIS[kind].R, R, true);
        snd().crack();
        view.shake = 0.2;
        H.feed('The edge broke away!');
      }
    }
    S.up = S.up.filter(q => {
      q.t += dt;
      return q.t < 1.75;
    });
    S.beasts.forEach((b, i) => {
      const q = S.up.find(q => q.i === i);
      if (i === 5) return cruise(b, t, dt);
      b.visible = !!q;
      if (!q) return;
      const u = q.t,
        K = b.k;
      if (q.big) {
        // right over everybody's heads, belly down, and back into the sea
        const v = clamp((u + 0.72) / 1.9),
          a = v * Math.PI,
          L = R + 5.5;
        b.scale.setScalar(1.3);
        b.position.set(-q.s * Math.cos(a) * L, -3.4 + Math.sin(a) * 7.6, -0.8);
        b.rotation.set(-Math.atan2(Math.cos(a) * 7.6, Math.sin(a) * L) * 0.95, (q.s * Math.PI) / 2, q.s * (0.55 - v * 0.5));
        K.jaw.rotation.x = 0.34;
        K.head.rotation.x = -0.12;
        K.tail.rotation.x = 0.28 * Math.cos(a) + 0.1 * Math.sin(t * 9);
        K.fluke.rotation.x = 0.4 * Math.sin(t * 9 - 1);
        K.finL.rotation.z = -0.25 - 0.35 * Math.sin(a);
        K.finR.rotation.z = 0.25 + 0.35 * Math.sin(a);
        if (Math.random() < dt * 90)
          puff(b.position.x + rn() * 3, b.position.y - 0.8, b.position.z + rn() * 1.6, rn(), -1, rn(), 0.22, 0.9, undefined, 9);
        if (!q.in && v > 0.93) {
          q.in = 1;
          splash(b.position.x, b.position.z);
          snd().splash();
          view.shake = Math.max(view.shake, 0.2);
        }
        return;
      }
      const s = q.d[2] * 0.7,
        up = u < 0.16 ? smooth((u + 0.3) / 0.46) : 1 - smooth((u - 0.62) / 0.8),
        shut = smooth((u - 0.3) / 0.16),
        gape = smooth((u + 0.25) / 0.25) * (1 - shut);
      b.scale.setScalar(s);
      b.position.set(q.d[0], (-5.3 + 4.4 * up) * s, q.d[1]);
      b.rotation.set(-1.571 + 0.16 * Math.sin(u * 5) * (u > 0 ? 1 : 0) + 0.12, q.yaw, 0);
      K.jaw.rotation.x = 0.82 * gape + 0.06;
      K.head.rotation.x = -0.5 * gape;
      K.finL.rotation.z = -0.5 * up + 0.3 * Math.sin(u * 9);
      K.finR.rotation.z = 0.5 * up - 0.3 * Math.sin(u * 9);
      K.tail.rotation.x = 0.15 * Math.sin(u * 6);
      if (!q.snap && u > 0.36) {
        q.snap = 1;
        snd().thud(7);
        for (let n = 0; n < 12; n++) puff(q.d[0] + rn() * 1.4, 2.4 * s, q.d[1] + rn() * 1.4, rn() * 3, 2, rn() * 3, 0.16, 0.7, undefined, 9);
      }
      if (!q.in && u > 1.05) {
        q.in = 1;
        splash(q.d[0], q.d[1]);
      }
    });
    S.holes.forEach((h, i) => {
      const q = S.up.find(q => q.i === i && !q.big && q.t > 0);
      if (!q) return h.set(0, 0, t);
      h.position.set(q.d[0], 0, q.d[1]);
      h.scale.setScalar(q.d[2] / 1.6);
      h.set(q.t < 1.15 ? clamp(q.t * 9) : 1 - smooth((q.t - 1.15) / 0.55), q.t, t);
    });
  },
  [STATUE](t, dt) {
    const q = M.lookAt(S.L, clock),
      W = S.w,
      on = q && q.b && clock >= q.b && clock < q.c;
    S.on = on;
    S.lookT = q?.b;
    H.pose(on && Rs[me] && !Rs[me].out && !Rs[me].back && Rs[me].posed !== q.a ? (M.inBeam(Rs[me].x, Rs[me].z, clock - q.b) ? 2 : 1) : 0);
    const face = !q
      ? Math.PI
      : q.b
        ? clock < q.b
          ? Math.PI * (1 - smooth((clock - q.a) / (q.b - q.a)))
          : clock < q.c
            ? 0
            : Math.PI * smooth((clock - q.c) / 0.3)
        : Math.PI - 1.1 * Math.sin(clamp((clock - q.a) / (q.c - q.a)) * Math.PI);
    S.wy = face;
    W.rotation.y = face * 0.55 + (face > 3 ? Math.PI * 0.45 : face * 0.45);
    if (q && S.qa !== q.a) {
      S.qa = q.a;
      snd().beast(0);
    }
    if (on && !S.wasOn) {
      H.pop('FREEZE!');
      snd().clang();
    }
    S.wasOn = on;
    S.slap += dt;
    W.head.rotation.set(on ? 0.16 : 0.05 * Math.sin(t * 1.4), on ? 0.55 * Math.sin((clock - q.b) * 2.6) : 0.12 * Math.sin(t * 0.8), 0);
    W.position.y = 0.05 * Math.sin(t * 1.7) * (on ? 0.3 : 1);
    W.scale.set(1.15 * (1 - 0.012 * Math.sin(t * 2)), 1.15 * (1 + 0.02 * Math.sin(t * 2)), 1.15);
    W.jaw.position.y = -0.48 - (S.slap < 0.7 ? 0.22 : 0);
    W.arm.rotation.set(0, S.slap < 0.5 ? -1.6 * Math.sin((S.slap / 0.5) * Math.PI) : -0.35, -0.45 + 0.1 * Math.sin(t * 2));
    W.b = 0;
    for (const r of Rs) {
      if (!drives(r.o) || r.out) continue;
      const mineNow = hand(r);
      if (!mineNow) {
        if (q && q !== r.q) {
          r.q = q;
          r.lag = Math.random() < 0.13 * oops() ? 0.7 + Math.random() * 0.5 : (0.08 + Math.random() * 0.42) * slow();
        }
        r.hold = !q || clock < q.a + r.lag * (q.b ? 1 : 0.8) || clock > q.c + 0.1;
        if (on && r.posed !== q.a && !r.back) {
          if (r.plan !== q.a) {
            r.plan = q.a;
            r.pat = Math.random() < 0.45 ? clock + 0.25 + Math.random() * 0.8 : 1e9;
            r.rash = Math.random() < 0.14 * oops();
          }
          if (clock > r.pat && (r.rash || !M.inBeam(r.x, r.z, clock - q.b))) strike(r);
        }
      } else r.hold = inp.hold;
      if (r.stun > 0) r.hold = false;
      const v = r.hold ? M.SNEAK * (mineNow ? 1 : 0.86 + r.skill * 0.1) : 0;
      r.vz += (-v - r.vz) * (1 - Math.exp(-dt * (v ? 7 : 13)));
      if (r.back) continue;
      r.z += r.vz * dt;
      r.score = clamp(Math.round(((M.START - r.z) / (M.START - M.GOAL)) * 1000), 0, 999);
      if (r.z <= M.GOAL) {
        knocked(r, clock);
        r.vz = 0;
        continue;
      }
      if (on && clock > q.b + 0.16 && Math.abs(r.vz) > 0.28 && r.z < M.START - 0.3) {
        say('caught', r.o);
        r.vz = 0;
        r.stun = 1.35;
        r.z = M.START;
      }
    }
  },
  [BOUNCE](t, dt) {
    const B = S.B,
      u = clamp(clock / 40);
    while (S.bi < B.length && clock > B[S.bi] + M.NEAR) {
      for (const r of alive()) if (drives(r.o) && !S.hits[r.o].has(S.bi)) wobble(r, 0.27);
      S.bi++;
    }
    while ((S.bb ?? 0) < B.length && clock > B[S.bb ?? 0]) {
      S.bb = (S.bb ?? 0) + 1;
      view.dv -= 0.9;
      snd().thud(S.bb % 4 === 1 ? 7 : 3);
      if (S.bb % 2) spray(rn() * 6, rn() * 6, 0, 0, 5);
    }
    for (const r of alive()) {
      if (drives(r.o) && !hand(r)) {
        const i = S.bi,
          id = r.o + '.' + i;
        if (B[i] !== undefined && !(id in S.plan)) {
          const m = Math.random() < (0.06 + u * 0.4) * oops();
          S.plan[id] = m ? 1e9 : B[i] + rn() * (0.16 + u * 0.16);
        }
        if (clock > S.plan[id]) {
          S.plan[id] = 1e9;
          tapped(r);
        }
      }
      if (drives(r.o)) {
        r.a = Math.max(0, r.a - dt * 0.03);
        if (r.a >= 1) knocked(r, clock);
      }
    }
    const r = Rs[me],
      n = B[S.bi],
      on = r && !r.out && n !== undefined && clock > -0.5;
    S.cue.visible = S.cue2.visible = !!on;
    if (on) {
      const e = n - clock,
        lead = 0.8,
        s = 0.8 + (Math.max(-0.1, e) / lead) * 2.1;
      S.cue.position.set(r.x, 0.03, r.z);
      S.cue.scale.setScalar(Math.min(3.4, s));
      S.cue.material.opacity = clamp(1.7 - (e / lead) * 1.3);
      const au = M.golden(S.bi);
      S.cue.material.color.set(Math.abs(e) < M.GOOD * 1.4 ? '#3dffa0' : au ? '#ffb700' : '#ffffff');
      if (au && S.au !== S.bi) {
        S.au = S.bi;
        H.pop('Gold ring!');
      }
      S.cue2.position.set(r.x, 0.028, r.z);
      S.cue2.scale.setScalar(0.8);
    }
  },
  [FISH](t, dt) {
    S.rain.forEach((q, i) => {
      const e = clock - q.t,
        L = S.live[i];
      if (e < -M.DROP) return;
      if (!L) {
        if (e > 1.1 || S.gone[i] || S.ended?.[i]) return;
        const m = S.pool[q.k].pop() || (q.k === M.NET ? P.net() : q.k < 2 ? P.herring(q.k) : q.k === M.ANVIL ? P.anvil() : P.boot()),
          d = P.disc(q.k === M.NET ? '#1fae5a' : q.k < 2 ? '#0a2c44' : '#d92a16', 0.3),
          o = { m, d };
        G.add(m);
        m.visible = true;
        d.position.set(q.x, 0.018, q.z);
        G.add(d);
        S.live[i] = o;
        return;
      }
      const end = S.gone[i] || e > (q.k === M.NET ? 2.2 : q.k < 2 ? 1.1 : 0.8);
      if (end) {
        L.m.visible = false;
        S.pool[q.k].push(L.m);
        G.remove(L.d);
        L.d.material.dispose();
        delete S.live[i];
        (S.ended ||= {})[i] = 1;
        if (!S.gone[i]) for (let n = 0; n < 6; n++) puff(q.x, 0.1, q.z, rn() * 3, 1, rn() * 3, 0.14, 0.4);
        return;
      }
      const f = Math.max(0, -e / M.DROP),
        rest = Math.max(0, e);
      L.m.position.set(
        q.x,
        f * f * 3 +
          f * 5 +
          (q.k < 2 ? 0.32 + Math.abs(Math.sin(rest * 9)) * 0.3 * (e > 0 ? 1 : 0) : q.k === M.ANVIL ? 0 : q.k === M.NET ? 0.75 : 0.1),
        q.z,
      );
      L.m.rotation.set(q.k < 2 ? (e > 0 ? Math.sin(rest * 24) * 0.4 : -f * 5) : 0, q.r + f * 3, q.k === M.BOOT ? f * 9 : 0);
      L.m.scale.setScalar(q.k === M.ANVIL ? 1.25 : 1.1);
      L.d.scale.setScalar(0.3 + 0.42 * (1 - f));
      L.d.material.opacity = (0.14 + 0.42 * (1 - f)) * (M.nasty(q.k) && f < 0.5 ? 0.7 + 0.3 * Math.sin(t * 24) : 1);
      if (M.nasty(q.k) && e > 0 && !L.hit) {
        L.hit = 1;
        spray(q.x, q.z, 0, 0, q.k === M.ANVIL ? 22 : 8, 1.4);
        snd().thud(q.k === M.ANVIL ? 8 : 4);
        if (q.k === M.ANVIL) view.dv -= 0.4;
        for (const r of Rs)
          if (drives(r.o) && Math.hypot(r.x - q.x, r.z - q.z) < (q.k === M.ANVIL ? 0.66 : 0.58)) {
            r.score = Math.max(0, r.score + M.WORTH[q.k]);
            r.stun = q.k === M.ANVIL ? 1.9 : 0.8;
            r.vx = r.vz = 0;
            say('flat', r.o, q.k);
          }
      }
      if (!M.nasty(q.k) && e > -0.14)
        for (let j = 0; j < Rs.length; j++) {
          const r = Rs[(i + j) % Rs.length];
          if (drives(r.o) && r.stun <= 0 && Math.hypot(r.x - q.x, r.z - q.z) < (r.bag > 0 ? 1.75 : 0.82)) {
            r.score += M.WORTH[q.k];
            say('got', r.o, i);
            break;
          }
        }
    });
    Rs.forEach((r, i) => {
      r.bag = Math.max(0, r.bag - dt);
      const m = S.nets[i];
      m.visible = r.bag > 0;
      if (m.visible) {
        m.position.set(r.x, 2.35 + 0.08 * Math.sin(t * 6), r.z - 0.1);
        m.rotation.y = t * 3;
        m.scale.setScalar(1.25 * (0.25 + 0.75 * clamp(r.bag))); // shrinks away over its last second
      }
    });
    if (host && S.gt[S.gi] < clock) {
      S.gi++;
      const L = [...Rs].sort((a, b) => b.score - a.score);
      if (L[0].score > 1 && L.length > 1) say('gull', L[0].o, (Math.random() * 6) | 0);
    }
    const g = S.gull,
      B = S.bird;
    S.shade.visible = false;
    if (g) {
      // down it comes, and it stops steering just before it strikes
      g.t += dt;
      const r = Rs[g.o],
        T = M.GULL,
        a = g.sd * 1.047,
        u = g.t / T;
      if (g.t < T - M.LOCK) {
        const e = 1 - Math.exp(-dt * 9);
        g.x += (r.x - g.x) * e;
        g.z += (r.z - g.z) * e;
      }
      if (g.t < T) {
        const q = 1 - u,
          d = 7 * q * q + 5 * q * u;
        B.position.set(g.x + Math.cos(a) * d, 0.75 + 7.5 * q * q + 1.6 * q, g.z + Math.sin(a) * d);
        B.rotation.set(0.2 + 0.5 * u, Math.atan2(-Math.cos(a), -Math.sin(a)), 0);
        S.shade.visible = true;
        S.shade.position.x = g.x;
        S.shade.position.z = g.z;
        S.shade.scale.setScalar(1.15 - 0.5 * u);
        S.shade.material.color.set(g.t > T - 0.55 ? '#ff2a1a' : '#0a1a26');
      } else {
        if (drives(g.o) && !g.asked) {
          g.asked = 1;
          const near = Math.hypot(r.x - g.x, r.z - g.z) < 0.95,
            n = Math.min(3, r.score),
            b = !near ? 0 : r.dash > 0 ? 2 : 1;
          if (b === 1) {
            r.score -= n;
            r.stun = 0.45;
          }
          if (b === 2) r.score += 2;
          say('rob', r.o, b, n);
        }
        const v = g.t - T,
          h = g.did === 2;
        B.position.set(g.x - Math.cos(a) * v * 6 + (h ? rn() * 0.3 : 0), 0.9 + v * (h ? 6 : 4.5) + v * v * 2, g.z - Math.sin(a) * v * 6);
        B.rotation.set(h ? v * 14 : -0.35, Math.atan2(-Math.cos(a), -Math.sin(a)), h ? v * 9 : 0);
        if (v > 1.7) {
          S.gull = null;
          B.position.y = -40;
        }
      }
      B.w.forEach((w, i) => {
        w.rotation.z = (i ? 1 : -1) * (0.25 + 0.6 * Math.sin(t * (u > 0.7 && u < 1 ? 5 : 17)));
      });
    }
  },
  [EGG](t, dt) {
    const gu = S.gust[S.gi],
      ga = gu && clock > gu.t && clock < gu.t + 0.75 ? gu.d * gu.k : 0;
    if (gu && clock > gu.t - 1.1 && S.told !== S.gi) {
      S.told = S.gi;
      H.gust(gu.d);
      snd().swap();
    }
    if (gu && clock > gu.t - 0.5 && clock < gu.t + 0.75)
      for (let i = 0; i < 3; i++)
        if (Math.random() < dt * 50)
          puff(-gu.d * 6, 0.3 + Math.random() * 3, rn() * 8, gu.d * 16, rn(), 0, 0.12 + Math.random() * 0.12, 0.8, undefined, 0);
    if (gu && clock > gu.t + 0.8) S.gi++;
    for (const r of Rs) {
      if (r.out) continue;
      if (drives(r.o)) {
        let u;
        if (hand(r)) u = inp.u;
        else {
          if (!(r.next > clock)) {
            r.next = clock + 0.8 + Math.random() * 2;
            r.slip = Math.random() < (0.1 + clock * 0.009) * oops() ? 0.35 + Math.random() * 0.3 : 0;
            r.bias = rn() * 0.5;
          }
          if (r.slip > 0) r.slip -= dt;
          u = r.slip > 0 ? Math.sign(r.a) * 0.7 : -(r.a * 2.6 * r.skill + r.w * 1.05) + r.bias;
        }
        let left = dt;
        while (left > 1e-4 && !r.out) {
          const h = Math.min(0.016, left);
          left -= h;
          if (M.roll(r, seed + r.o * 131, u, clock, h, ga)) knocked(r, clock);
        }
      }
      const m = r.egg;
      m.position.set(r.x + r.a * 0.46, 0.38 - Math.abs(r.a) * 0.07, r.z + 0.6);
      m.rotation.set(0.12, 0, -r.a * 1.5);
    }
    H.meter(Rs[me] && !Rs[me].out ? Rs[me].a : null);
  },
  [TUG](t, dt) {
    {
      const h = S.H[S.hi],
        on = clock > h && clock < h + M.HEAVE && S.won < 0;
      if (on && !S.hv) {
        S.pull.forEach(q => q.clear());
        S.full = 0;
        H.warn('HEAVE! All together!');
        snd().train();
      }
      if (S.hv && !on) S.hi++;
      S.hv = on;
      if (on) {
        for (const r of Rs) if (r.mt < 0.3) S.pull[M.side(r.o)].add(r.o);
        if (me >= 0 && !S.full && S.pull[M.side(me)].size === S.size[M.side(me)] && clock > h + 0.25) {
          S.full = 1;
          H.pop('Double pull!');
        }
      }
    }
    if (S.won < 0)
      for (const r of Rs)
        if (drives(r.o) && !hand(r)) {
          r.acc = (r.acc || 0) + dt * (S.hv && clock > S.H[S.hi] + r.lag ? 1.35 : 1) * (3.6 + r.skill * 2.6 + Math.sin(clock * 0.9 + r.o * 2) * 1.6);
          while (r.acc > 1) {
            r.acc--;
            tapped(r);
          }
        }
    if (host) {
      if (S.won < 0)
        for (const r of Rs) {
          const d = Math.min(4, Math.max(0, r.score - S.seen[r.o]));
          S.seen[r.o] = r.score;
          S.p += (M.side(r.o) ? -1 : 1) * d * M.tug(S.size[M.side(r.o)], clock) * (S.hv ? M.heave(S.pull[M.side(r.o)].size, S.size[M.side(r.o)]) : 1);
        }
      S.tp = S.p;
      if (S.won < 0 && (Math.abs(S.p) >= 1 || clock > M.MINIS[TUG].T - 0.3)) win(S.p >= 0 ? 0 : 1);
    }
    S.q = (S.q ?? 0) + ((S.tp ?? 0) - (S.q ?? 0)) * Math.min(1, dt * 7);
    const s = S.won,
      lost = s >= 0;
    if (lost)
      for (const r of Rs)
        if (M.side(r.o) !== s && !r.fate) {
          r.fate = 'hole';
          r.t = 0;
          r.sx = r.x;
          r.sz = r.z;
          r.late = 0.15 + (r.o >> 1) * 0.5;
          r.out = clock;
          H.redraw();
          if (r.o === me)
            try {
              Shelf.buzz(200);
            } catch {}
        }
    S.rope.position.z = S.q * 0.95 + (lost ? (s ? -1 : 1) * Math.min(3, (clock - S.wonAt) * 2.4) : 0) + Math.sin(t * 31) * 0.012;
    S.rope.rotation.y = Math.sin(t * 23) * 0.004;
    const near = Math.abs(S.q),
      b = S.bite > 0 ? (S.bite -= dt * 3) : 0,
      up = lost ? 1 : near;
    S.shark.position.set(0, -0.75 + 0.75 * up + 0.12 * Math.sin(t * 2.2) + b * 0.3, 0);
    S.shark.rotation.order = 'YXZ';
    S.shark.rotation.x = -0.62 * up;
    S.shark.rotation.y = (me >= 0 && M.side(me) ? Math.PI : 0) + Math.sin(t * 0.9) * 0.5 * (1 - up);
    S.shark.open(b > 0 ? 0.1 : 0.35 + up * 0.6 + 0.14 * Math.sin(t * 9));
    H.meter(null);
    H.tugOf(S.q, me);
  },
  [COPY](t, dt) {
    const D = S.D,
      q = D[S.ri],
      b = S.boss;
    S.bm.mt += dt;
    if (q) {
      const i = Math.floor((clock - q.a) / q.step),
        id = S.ri + '.' + i;
      if (i >= 0 && i < q.M.length && S.shown !== id) {
        S.shown = id;
        S.bm = { mt: 0, m: q.M[i] };
        note(q.M[i]);
        H.lit(q.M[i]);
        if (!i) H.pop(q.back ? `BACKWARDS! Last move first.` : `${q.M.length} moves. Watch!`);
      }
      if (clock > q.go && S.opened !== S.ri) {
        S.opened = S.ri;
        H.count(q.back ? 'BACK!' : 'GO!');
        snd().go();
        S.got = Rs.map(() => 0);
      }
      if (clock > q.go)
        for (const r of alive())
          if (drives(r.o) && !hand(r)) {
            const k = r.o + '.' + S.ri;
            S.plan[k] ??= {
              bad: Math.random() < (0.05 + S.ri * 0.075) * oops() ? (Math.random() * q.M.length) | 0 : -1,
              t: q.go + 0.3 + Math.random() * 0.4,
            };
            const p = S.plan[k];
            if (S.got[r.o] < q.M.length && clock > p.t) {
              p.t = clock + 0.28 + Math.random() * 0.24;
              const i = S.got[r.o];
              dance1(r, i === p.bad ? (q.E[i] + 1 + ((Math.random() * 3) | 0)) % 4 : q.E[i]);
            }
          }
      if (clock > q.end) {
        for (const r of alive()) if (drives(r.o) && S.got[r.o] < q.M.length) knocked(r, q.end);
        if (Rs[me] && !Rs[me].out && S.ri === 0) H.pop('Faster now!');
        S.ri++;
      }
    }
    const [dx, dy, dyaw, roll] = MV(S.bm);
    b.x = dx * 1.5;
    b.y = 1.1 + dy * 1.2;
    b.yaw = dyaw;
    b.pose(t, dt);
    b.p.tilt.rotation.z += roll;
    if (S.bm.mt < 0.4) {
      b.p.fl[0].rotation.z = S.bm.m === 0 || S.bm.m === 2 ? -2.3 : -0.4;
      b.p.fl[1].rotation.z = S.bm.m === 1 || S.bm.m === 2 ? 2.3 : 0.4;
    }
    const ro = Rs[me],
      my = q && ro && !ro.out && clock > q.go && clock < q.end && S.got[me] < q.M.length;
    H.pads(!!ro && !ro.out && clock > -0.3, my, q ? S.got[me] : 0, q ? q.M.length : 0, my ? clamp((q.end - clock) / (q.end - q.go)) : 0);
  },
};
// The one that isn't attacking: round and round the floe, back out of the water, blowing now and then.
function cruise(b, t, dt) {
  const a = -t * 0.24,
    d = R + 4.3,
    dive = Math.sin(t * 0.8);
  b.visible = true;
  b.scale.setScalar(1.15);
  b.position.set(Math.cos(a) * d, -1.05 + 0.32 * dive, Math.sin(a) * d - 0.6);
  b.rotation.set(-0.13 * Math.cos(t * 0.8), Math.PI - a, 0);
  b.k.jaw.rotation.x = 0;
  b.k.tail.rotation.x = 0.16 * Math.sin(t * 2.1);
  b.k.fluke.rotation.x = 0.26 * Math.sin(t * 2.1 - 0.9);
  b.k.finL.rotation.z = -0.2;
  b.k.finR.rotation.z = 0.2;
  if (dive > 0.72 && Math.random() < dt * 70) {
    const s = Math.sin(Math.PI - a),
      c = Math.cos(Math.PI - a);
    puff(
      b.position.x + s * 1.9 + rn() * 0.15,
      0.15,
      b.position.z + c * 1.9 + rn() * 0.15,
      rn() * 0.7,
      3.4 + Math.random() * 1.6,
      rn() * 0.7,
      0.2,
      0.8,
      undefined,
      6,
    );
  }
}
const note = m => snd().fish([0, 4, 7, 12][m]);
// The four dance moves: step left, step right, jump, spin. Gives how far across, how high, which way round and how much lean.
const MV = r => {
  const u = clamp(r.mt / 0.42),
    a = Math.sin(u * Math.PI);
  return u >= 1
    ? [0, 0, 0, 0]
    : r.m === 0
      ? [-0.42 * a, 0.1 * a, 0, 0.42 * a]
      : r.m === 1
        ? [0.42 * a, 0.1 * a, 0, -0.42 * a]
        : r.m === 2
          ? [0, 0.75 * a, 0, 0]
          : [0, 0.15 * a, smooth(u) * 6.2832, 0];
};
function wobble(r, k) {
  r.a += k * (0.8 + clamp(clock / 40) * 0.5);
  pens[r.o].feel('shock', 0.7);
  if (r.o === me) H.pop(r.a > 0.72 ? 'Nearly over!' : 'Missed!');
}
function moved(r, mv) {
  r.mt = 0;
  r.m = kind === COPY ? mv % 10 : 0;
  pens[r.o].sv += kind === TUG ? 1 : 2.4;
}
function tapped(r) {
  // one tap, whatever a tap means in this game
  if (r.out || clock < 0) return;
  if (kind === BOUNCE) {
    const [i, g] = M.judge(S.B, S.hits[r.o], clock);
    r.mv = (r.mv + 1) % 1000;
    moved(r);
    if (i < 0) return wobble(r, 0.16);
    S.hits[r.o].add(i);
    if (g === 2 && M.golden(i)) say('quake', r.o);
    r.a = Math.max(0, r.a - (g === 2 ? 0.15 : 0.05));
    if (r.o === me) {
      H.pop(g === 2 ? 'Perfect!' : 'Good');
      snd().fish(g === 2 ? 9 : 4);
      if (g === 2) burst(r.x, 0.4, r.z, 7, 2.4);
    }
  }
  if (kind === TUG && S.won < 0) {
    r.score++;
    r.mv = (r.mv + 1) % 1000;
    moved(r);
    if (r.o === me && r.score % 2) snd().tick();
  }
}
function dance1(r, m) {
  const q = S.D[S.ri];
  if (!q || clock < q.go || S.got[r.o] >= q.M.length || r.out) return;
  r.mv = ((((r.mv / 10) | 0) + 1) % 90) * 10 + m;
  moved(r, r.mv);
  if (q.E[S.got[r.o]] !== m) return knocked(r, q.end);
  S.got[r.o]++;
  if (r.o === me) {
    note(m);
    if (S.got[r.o] === q.M.length) {
      H.pop('Perfect!');
      burst(r.x, 1.3, r.z, 12, 3);
    }
  }
}
// ---- touches ---------------------------------------------------------------------------
// The finger has let go: Gone Fishing counts that as a tug on the line, if there is something on it.
export const partyLift = () => {
  const r = Rs[me];
  if (r && !r.out && clock > 0 && !stage3) MORE[kind]?.lift?.(r);
};
export function partyTap(px, py) {
  const r = Rs[me];
  if (!r || r.out || clock < 0 || stage3) return;
  if (MORE[kind]?.tap) MORE[kind].tap(r, px, py);
  else if (ROAM(kind)) r.want = 1;
  else if (MORE[kind]) return;
  else if (kind !== STATUE && kind !== EGG && kind !== COPY) tapped(r);
}
export function partyMove(m) {
  const r = Rs[me],
    q = S.D?.[S.ri];
  if (MORE[kind]?.swipe && r && !r.out && clock > -0.2) return (MORE[kind].swipe(r, [3, 4, 1, 2][m]), false);
  if (kind !== COPY || !r || r.out || !q || clock < q.go || r.snow > clock) return false;
  dance1(r, m);
  return true;
}

// ---- every frame -----------------------------------------------------------------------
let preT = 0;
export function partyReady() {
  if (preT) return;
  preT = 1;
  fetchPlaces();
  loadWhales().catch(() => {});
  loadBear().catch(() => {});
}
export function partyTick(t, dt, i, isHost) {
  if (!G) return;
  inp = i;
  host = isHost;
  view.shake *= Math.exp(-dt * 7);
  S.now = clock;
  placeTick(t, dt, S, snd());
  if (stage3) return podium(t, dt);
  const was = clock;
  clock = H.time() - INTRO;
  for (const q of [3, 2, 1])
    if (was < -q * 0.8 && clock >= -q * 0.8) {
      H.count(q);
      snd().tick();
    }
  if (was < 0 && clock >= 0) {
    H.count('GO!');
    snd().go();
  }
  if (clock >= 0 && ROAM(kind)) {
    let left = Math.min(dt, 0.1);
    while (left > 1e-4) {
      const h = Math.min(left, 1 / 60);
      left -= h;
      for (const r of Rs) {
        r.stun = Math.max(0, r.stun - h);
        r.dash = Math.max(0, r.dash - h);
        r.cd = Math.max(0, r.cd - h);
        if (!drives(r.o) || r.out) continue;
        const [x, z] = hand(r) ? (S.flip ? [-inp.x, -inp.z] : [inp.x, inp.z]) : MORE[kind] ? MORE[kind].brain(r) : BRAIN[kind](r);
        step(r, x, z, h, holds(r.o) ? 4.5 : 3.85);
      }
    }
  } else for (const r of Rs) r.stun = Math.max(0, r.stun - dt);
  if (MORE[kind]) {
    MORE[kind].tick(t, clock >= 0 ? dt : 0);
    MORE[kind].paint?.(t, dt);
  } else if (clock >= 0 || kind === TUG || kind === COPY) TICK[kind](t, clock >= 0 ? dt : 0);
  else if (kind === EGG) for (const r of Rs) r.egg.position.set(r.x + r.a * 0.46, 0.38, r.z + 0.6);
  else if (kind === STATUE) {
    S.w.head.rotation.y = 0.12 * Math.sin(t);
  }
  flight(dt);
  for (const r of Rs) draw(r, t, dt);
  if (S.boss) {
    const b = S.boss.blob;
    b.position.x = S.boss.x;
  }
  aim(dt);
}
function draw(r, t, dt) {
  const k = pens[r.o],
    still = !ROAM(kind) && kind !== STATUE;
  r.mt += dt;
  if (!drives(r.o) && r.net && !r.fate) {
    const age = Math.min(0.5, (performance.now() - r.net) / 1000 + 0.08),
      e = 1 - Math.exp(-dt * 12);
    if (!still) {
      const x = r.nx + r.vx * age,
        z = r.nz + r.vz * age,
        far = Math.hypot(x - r.x, z - r.z) > 3;
      if (!(kind === STATUE && r.back)) {
        r.x += (x - r.x) * (far ? 1 : e);
        r.z += (z - r.z) * (far ? 1 : e);
      }
    }
    r.a += (r.na - r.a) * e;
  }
  const X = MORE[kind];
  if (r.fate && r.fate !== 'goal' && r.t > 2.7 && BENCH[kind]) bench(r, k, t, dt);
  else if (!r.fate && X?.draw?.(r, k, t, dt));
  else if (r.fate) fate(r, k, t, dt);
  else {
    const v = Math.hypot(r.vx, r.vz),
      slide = r.dash > 0 || (r.stun > 0 && v > 2.2 && kind !== STATUE);
    k.x = r.x;
    k.z = r.z;
    k.y = 0;
    if (!holds(r.o)) k.scared = 0;
    if (kind === BOUNCE) k.scared = r.a > 0.7 ? 1 : 0;
    const riding = X?.pose?.(r, k);
    if (r.back) {
      const b = r.back;
      b.t += dt;
      const u = clamp(b.t / 0.85);
      k.x = b.x + (r.hx - b.x) * u;
      k.z = b.z + (M.START - b.z) * u;
      k.y = Math.sin(u * Math.PI) * 3.4;
      k.spin = u * 12.566;
      if (u >= 1) {
        r.back = null;
        r.x = r.hx;
        k.spin = 0;
        k.bonk(8);
        k.dizzy = 1;
        k.bare(false);
        spray(k.x, k.z, 0, 0, 16);
        snd().thud(6);
      }
    }
    if (kind === TUG) {
      k.z = r.z + (S.q || 0) * 0.95;
      k.yaw = M.side(r.o) ? 0 : Math.PI;
    }
    if (kind === BOUNCE && r.mt < 0.3) k.y = Math.sin((r.mt / 0.3) * Math.PI) * 0.42;
    let m = null;
    if (kind === COPY) {
      m = MV(r);
      k.x += m[0];
      k.y += m[1];
    }
    if (!still && v > 0.3 && !slide && !r.back && !riding) k.yaw += wrapAng(Math.atan2(r.vx, r.vz) - k.yaw) * Math.min(1, dt * 12);
    if (kind === STATUE && !r.back) k.yaw = Math.PI;
    if (holds(r.o) && r.o !== me) k.feel('shock', 0.3);
    k.pose(t, dt, slide && !riding ? r.vx : 0, slide && !riding ? r.vz : 0);
    if (riding) X.sat?.(r, k, t);
    else if (!slide && !r.back) waddle(k, t, v * (kind === STATUE ? 1.4 : 1));
    if (m) {
      k.p.tilt.rotation.z += m[3];
      k.p.g.rotation.y += m[2];
      if (r.mt < 0.4) {
        k.p.fl[0].rotation.z = r.m === 0 || r.m === 2 ? -2.3 : -0.4;
        k.p.fl[1].rotation.z = r.m === 1 || r.m === 2 ? 2.3 : 0.4;
      }
    }
    if (kind === BOUNCE) k.p.tilt.rotation.z += Math.sin(t * (6 + r.a * 5) + r.o) * r.a * 0.62;
    if (kind === EGG) {
      k.p.tilt.rotation.z += -r.a * 0.5;
      k.p.head.rotation.x = 0.5;
      k.p.fl[0].rotation.z = -1.1 + r.a * 0.7;
      k.p.fl[1].rotation.z = 1.1 + r.a * 0.7;
    }
    if (kind === TUG) {
      k.p.tilt.rotation.x -= 0.42 + 0.16 * Math.max(0, 1 - r.mt * 7);
      k.p.fl[0].rotation.set(-1.2, 0, -0.35);
      k.p.fl[1].rotation.set(-1.2, 0, 0.35);
      if (Math.random() < dt * 5) spray(k.x, k.z, 0, 0, 1);
    }
    if (kind === STATUE && S.on && !r.back) {
      k.p.fl[0].rotation.z = r.o % 2 ? -2.2 : -0.9;
      k.p.fl[1].rotation.z = r.o % 3 ? 1.6 : 0.3;
      k.p.tilt.rotation.z = [0.16, -0.2, 0.1][r.o % 3];
    }
    if (r.poseT > 0) {
      r.poseT -= dt;
      const [a, b, z, x] = [
        [-2.6, 0.5, 0.3, 0],
        [-1.5, 1.5, 0, -0.25],
        [-0.6, 2.7, -0.35, 0.1],
        [-2.6, 2.6, 0, -0.15],
      ][r.pose - 1];
      k.p.fl[0].rotation.z = a;
      k.p.fl[1].rotation.z = b;
      k.p.tilt.rotation.z = z;
      k.p.tilt.rotation.x += x;
      k.feel('smug', 0.2);
    }
    if (r.flat > 0) {
      r.flat -= dt;
      const u = 1.9 - r.flat,
        q = u < 1.15 ? 0.13 : 1 + 0.75 * Math.exp(-(u - 1.15) * 5) * Math.cos((u - 1.15) * 24) - 0.87 * Math.exp(-(u - 1.15) * 22),
        w = 1 + (1 - clamp(q)) * 0.55;
      k.p.g.scale.set(w, Math.max(0.1, q), w);
      k.feel('ko', 0.2);
    }
  }
  const b = k.blob,
    high = k.y > 3;
  b.visible = !k.hidden && !k.floating && !high;
  b.position.x = k.x;
  b.position.z = k.z;
  if (r.ride) b.visible = false;
  k.ring.visible = b.visible && !(r.fate && r.fate !== 'goal');
  b.position.y = r.sat ? k.y + 0.02 : 0.008;
  if (r.sat) b.visible = true;
  k.ring.position.x = k.x;
  k.ring.position.z = k.z;
  const s = r.o === me ? 0.66 + 0.03 * Math.sin(t * 5) : 0.6;
  k.ring.scale.setScalar(s);
}
// Close: right behind your own penguin. The camera never turns, so the thumb stick keeps meaning the same thing.
let picked = 0;
export const partyWatch = n => (picked = n);
export const partyViews = () => (stage3 || kind === null || kind === undefined ? 1 : kind === STATUE ? 3 : ROAM(kind) && !MORE[kind]?.aim ? 2 : 1);
function aim(dt, snap) {
  // the camera
  const asp = innerWidth / innerHeight,
    tall = asp < 1,
    m = Rs[me],
    live = m && !m.out && !m.back,
    half = Math.tan((25 * Math.PI) / 180) * asp;
  let p,
    l,
    fov = 50;
  const own = live && picked && partyViews() > 1 ? Math.min(picked, partyViews() - 1) : 0;
  if (own && ROAM(kind)) {
    p = [m.x * 0.94, tall ? 4.3 : 3.5, m.z + (tall ? 6.4 : 5.4)];
    l = [m.x * 0.94, 0.4, m.z - (tall ? 1.4 : 2.2)];
    fov = tall ? 64 : 58;
  } else if (own) {
    p = own === 2 ? [m.x, 1.45, m.z - 0.25] : [m.x + 0.5, 2.5, m.z + (tall ? 4 : 3.3)];
    l = own === 2 ? [m.x * 0.8, 1.2, m.z - 7] : [m.x * 0.7, 1.1, m.z - 5];
    fov = tall ? (own === 2 ? 84 : 72) : own === 2 ? 68 : 60;
  } else if (MORE[kind]?.aim) ({ p, l, fov } = MORE[kind].aim());
  else if (ROAM(kind)) {
    const w = tall ? (live ? 4.7 : 5.3) : 0,
      d = tall ? w / half : 13.5,
      k = tall && live ? clamp(1 - w / (R + 0.6)) : 0,
      x = live && tall ? m.x * (k + 0.12) : 0,
      z = live && tall ? m.z * 0.22 : 0,
      a = tall ? 0.98 : 0.86;
    l = [x, 0, z + 0.3];
    p = [x, Math.sin(a) * d, z + 0.3 + Math.cos(a) * d];
  } else if (kind === STATUE) {
    const z = live ? m.z : 3,
      x = m ? m.x : 0;
    p = [x * 0.55, tall ? 5.7 : 3.9, z + (tall ? 8.8 : 6)];
    l = [x * 0.3, tall ? 0.7 : 1, z - 4.4];
    fov = 54;
  } else if (kind === TUG) {
    const s = m && M.side(m.o) ? -1 : 1;
    p = [s * (tall ? 3.4 : 7.5), tall ? 9.6 : 6.4, s * (tall ? 10.2 : 7)];
    l = [0, 0, s * (tall ? 1 : 0.5)];
  } else if (kind === BOUNCE) {
    p = [0, tall ? 7.6 : 5.6, tall ? 11.6 : 8.8];
    l = [0, 0.3, 0.2];
  } else if (kind === COPY) {
    p = [0, tall ? 5.4 : 4.2, tall ? 12.6 : 9.6];
    l = [0, tall ? 0.5 : 1.2, 0];
  } else {
    p = [0, tall ? 3.6 : 3, tall ? 10.4 : 8.4];
    l = [0, tall ? 0.5 : 0.9, 0];
  }
  if (!eye || snap) eye = { p: [...p], l: [...l] };
  const e = 1 - Math.exp(-(dt || 0) * (own ? 9 : 6));
  for (let i = 0; i < 3; i++) {
    eye.p[i] += (p[i] - eye.p[i]) * e;
    eye.l[i] += (l[i] - eye.l[i]) * e;
  }
  const s = view.shake;
  view.mode = 'race';
  view.fovR = fov;
  view.track = { p: eye.p.map(x => x + rn() * s), l: eye.l, w: 1 };
  if (pens[me] && !pens[me].hidden && kind === STATUE) pens[me].p.g.visible = own !== 2;
}
// ---- afterwards: everybody lines up, best in front --------------------------------------------
const MARK = [
  [0, 1.9],
  [-1.45, 0.7],
  [1.45, 0.7],
  [-2.1, -1],
  [2.1, -1],
  [0, -1.3],
];
export function partyStand(order, over) {
  if (!G || stage3) return;
  stage3 = { order, over, t: 0, hop: {} };
  [...G.children].forEach(c => {
    if (!pens.some(k => k.ring === c)) drop(c);
  });
  placeStand();
  S.up = [];
  if (S.boss) (S.boss.show(false), (S.boss.blob.visible = false));
  H.meter(null);
  H.pads(false);
  H.pose(0);
  H.tidy();
  balls = [];
  showWarn(0);
  S.edge = null;
  S.gull = null;
  pens.forEach(k => {
    k.bare(false);
    k.whole();
    k.effect('');
    k.show(true);
    Object.assign(k, { floating: false, spin: 0, scared: 0, dizzy: 0, roll: 0, mindT: 0, cheer: 0, lie: 0, bigTo: 1 });
    k.p.g.scale.setScalar(1);
  });
}
function podium(t, dt) {
  const s = stage3;
  s.t += dt;
  s.order.forEach((o, i) => {
    const k = pens[o];
    if (!k) return;
    const [x, z] = MARK[i],
      up = 1 - clamp((s.t - 0.1 - i * 0.13) / 0.42);
    k.x = x;
    k.z = z;
    k.y = 3.4 * up * up;
    k.yaw = k.face = i === 1 ? 0.2 : i === 2 ? -0.2 : 0;
    if (up <= 0 && !s.hop[i]) {
      s.hop[i] = 1;
      k.sv = -8;
      H.snd.thud(3);
      spray(x, z, 0, 0, 10);
      if (!i) {
        burst(x, 1.7, z, 40, 6);
        confetti(0, 0, s.over ? 150 : 50);
        H.snd.win();
      } else k.feel(i === s.order.length - 1 ? 'sad' : i === 1 ? 'angry' : 'smug', 2);
    }
    k.cheer = !i && up <= 0 ? 1 : 0;
    if (i && up <= 0 && !(k.moodT > 0) && s.t > 1 + i * 0.4 && Math.random() < dt * 0.5)
      k.emote(i === s.order.length - 1 ? 1 : [2, 4, 3][i % 3], k.face);
    k.pose(t, dt);
    k.blob.visible = up < 0.4;
    k.blob.position.y = 0.008;
    k.blob.position.x = x;
    k.blob.position.z = z;
    k.ring.visible = false;
  });
  if (s.over && s.t < 12 && Math.random() < dt * 5) burst(rn() * 6, 3.5, rn() * 3, 9, 3);
  const tall = innerWidth < innerHeight,
    e = 1 - (1 - clamp(s.t / 1.3)) ** 3;
  view.mode = 'race';
  view.fovR = tall ? 56 : 44;
  view.track = {
    p: [Math.sin(t * 0.3) * 0.8, 3.1 + (1 - e) * 2, (tall ? 11.4 : 9.4) + (1 - e) * 4],
    l: [tall ? 0 : 2.6, tall ? -1.9 : 0.8, 0],
    w: 1,
  };
}
