// The board, drawn: penguins, dice, the Golden Egg, and the host's script for the turn acted out beat by beat.
// The rules are in trip.js and the island in places5.js. main.js owns the buttons and the network.
import * as T from 'three';
import { deck, view, buildFloe, alps, puff, burst, confetti, spray, splash, boom, blob, unblob, showWarn } from './world.js';
import { Penguin, wrapAng } from './penguin.js';
import { word, gore, bones, feathers } from './beasts.js';
import { LOOKS, fetchPlaces, openPlace, closePlace, placeTick } from './places.js';
import { BOARD, SPOT } from './places5.js';
import { COLORS } from './config.js';
import * as R from './trip.js';
import * as P from './props.js';
const rn = () => Math.random() - 0.5,
  clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  smooth = u => ((u = clamp(u)), u * u * (3 - 2 * u)),
  GOLD = new T.Color('#ffd23a'),
  FISH = new T.Color('#5fb4e8'),
  tall = () => innerWidth < innerHeight;
let G = null,
  B = null,
  H = null,
  me = -1,
  pens = [],
  Q = [], // one row each: where it stands, its dice, its tag
  S = {},
  t0 = 0, // when the script began, on the room's clock
  plan = null,
  eye = null,
  map = false,
  look = null,
  egg = null,
  gull = null,
  traps = [],
  done = -1,
  cols = [];
export const boardOn = () => !!G,
  boardPen = o => pens[o],
  boardMap = v => (v === undefined ? map : (map = v)),
  boardDone = () => !!plan && B.st !== 'roll' && H.time() - t0 > plan.T,
  boardFish = o => Q[o]?.f ?? 0,
  boardEggs = o => Q[o]?.e ?? 0;
const add = (m, x = 0, y = 0, z = 0) => {
    m.position.set(x, y, z);
    G.add(m);
    return m;
  },
  snd = () => H.snd,
  say = (w, x, y, z, s = 2.2) => word(w, x / 0.82, y, z / 0.9, s);
// several penguins on one space stand round it
const place = (o, at, L = Q.map(q => q.at)) => {
  const here = L.map((a, i) => (a === at ? i : -1)).filter(i => i >= 0),
    k = Math.max(0, here.indexOf(o)),
    n = here.length,
    [x, z] = SPOT[at];
  if (n < 2) return [x, z];
  // mine at the front, so it is never behind somebody else
  const j = here.includes(me) ? (k - here.indexOf(me) + n) % n : k,
    a = 1.571 + (j / n) * 6.283,
    d = n > 3 ? 1.02 : n > 2 ? 0.72 : 0.56;
  return [x + Math.cos(a) * d, z + Math.sin(a) * d * 0.86];
};
export function openBoard(b, fish, pl, mine, wears, hooks) {
  closeBoard();
  B = b;
  H = hooks;
  me = mine;
  fetchPlaces();
  buildFloe(0, 11.5, 11.5);
  alps(true, LOOKS[BOARD]);
  G = new T.Group();
  deck.add(G);
  S = { lit: new Set() };
  deck.add(openPlace(BOARD, 11.5, H, Penguin));
  view.dip = view.dv = 0;
  cols = pl.map((p, o) => (COLORS[p.c] ? p.c : o));
  pens = pl.map((p, o) => {
    const q = new Penguin(o, wears(p));
    q.blob = blob();
    q.ring = add(P.hoop(COLORS[cols[o]], o === mine ? 0.2 : 0.11, o === mine ? 1 : 0.75));
    q.ring.scale.setScalar(0.62);
    q.p.g.mirror = false;
    return q;
  });
  const was = b.st === 'roll' ? null : b.S;
  Q = pl.map((p, o) => ({
    o,
    at: was?.at ? was.at[o] : b.P[o].at,
    e: b.P[o].e - (was?.go.some(q => q.o === o && q.e >= 0) ? 1 : 0),
    f: was?.f ? was.f[o] : fish[o],
    d: [add(P.die(), 0, -9, 0), add(P.die(), 0, -9, 0)],
    tag: add(P.tag(), 0, -9, 0),
    note: '',
    noteT: 0,
    x: 0,
    z: 0,
    y: 0,
  }));
  Q.forEach(q => {
    [q.x, q.z] = place(q.o, q.at);
    q.tx = q.x;
    q.tz = q.z;
    pens[q.o].yaw = pens[q.o].face = 0;
  });
  egg = add(P.goldenEgg());
  egg.site = was ? was.egg : b.egg;
  egg.scale.setScalar(1.25);
  S.ray = add(new T.Mesh(new T.CylinderGeometry(0.5, 0.75, 14, 20, 1, true).translate(0, 7, 0), new T.MeshBasicMaterial({ color: '#ffe27a', transparent: true, opacity: 0.3, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false, toneMapped: false })), 0, -30, 0);
  gull = null;
  traps = [];
  setTraps(b.st === 'roll' ? b.tr : b.tr.filter(t => !b.S?.pre?.some(q => q.k === 'trap' && q.at === t[0])));
  eye = null;
  map = false;
  look = null;
  done = -1;
  showWarn(0);
  boardPlay(b);
}
export function closeBoard() {
  if (!G) return;
  Q.forEach(q => {
    q.tag.tex.dispose();
    q.tag.material.dispose();
  });
  pens.forEach(k => {
    unblob(k.blob);
    k.ring.geometry.dispose();
    k.ring.material.dispose();
    k.dispose();
  });
  S.ray.geometry.dispose();
  S.ray.material.dispose();
  deck.remove(G);
  G = null;
  pens = [];
  Q = [];
  plan = null;
  view.track = null;
  view.sunAt = null;
  closePlace();
  alps(false);
}
function setTraps(L) {
  traps.forEach(t => t.m.removeFromParent());
  traps = L.map(([at, o]) => {
    const m = add(P.fishTrap(), SPOT[at][0], 0.12, SPOT[at][1]);
    return { at, o, m };
  });
}
// The host has worked out the turn: start acting it out.
export function boardPlay(b, late = 0) {
  B = b;
  plan = null;
  S.lit.clear();
  Q.forEach(q => {
    q.spin = b.st === 'roll';
    q.stop = null;
    q.go = null;
  });
  if (b.st === 'go') plan = R.beats(b.S);
  if (b.st === 'bonus') plan = { L: [], T: 13.4 };
  t0 = H.time() - late;
  done = -1;
  if (b.st === 'bonus') lineUp();
}
// Somebody has stopped their dice: show the number while the others make up their minds.
export function boardCall(o, c) {
  const q = Q[o];
  if (!q || B.st !== 'roll' || q.stop) return;
  q.stop = c.i === R.TAXI ? [] : c.q ? [c.r, c.q] : [c.r];
  pens[o].sv += 6;
  if (o !== me) snd().tick();
}
export function boardLit(L) {
  S.lit = new Set(L);
}
const note = (q, s, c = '#ffffff') => {
    q.note = s;
    q.noteC = c;
    q.noteT = 1.6;
  },
  cash = (q, x) => {
    if (!q || !x) return;
    q.f = Math.max(0, q.f + x);
    note(q, (x > 0 ? '+' : '−') + Math.abs(x), x > 0 ? '#7dff5a' : '#ff6a5a');
    if (q.o === me) x > 0 ? snd().pick() : snd().fall(0.8);
    pens[q.o].feel(x > 0 ? 'happy' : 'sad', 1.2);
    for (let i = 0; i < 9; i++) puff(q.x + rn() * 0.5, 1.2, q.z + rn() * 0.5, rn() * 3, x > 0 ? 3 + Math.random() * 2 : 1, rn() * 3, 0.11, 0.7, FISH);
    H.redraw();
  };
const nm = o => (o === me ? 'You' : H.name(o));
// One beat of the script begins.
function cue(b) {
  const q = b.q,
    a = q && Q[q.o],
    z = q && Q[q.b],
    you = q?.o === me;
  look = q ? q.o : null;
  if (b.k === 'dice') {
    Q.forEach(p => {
      const g = B.S.go[p.o];
      p.spin = false;
      p.stop = g.taxi ? [] : g.d;
    });
    snd().thud(4);
  }
  if (b.k === 'trap') {
    traps.push({ at: q.at, o: q.o, m: add(P.fishTrap(), SPOT[q.at][0], 0.12, SPOT[q.at][1]) });
    snd().rattle();
    H.shout(`${nm(q.o)} set a fish trap`);
  }
  if (b.k === 'gull') {
    gull = { m: add(P.gull()), t: 0, a, z, x: q.x };
    snd().beast(2);
    H.shout(q.b < 0 || !q.x ? `${nm(q.o)} sent a seagull. Nothing to steal!` : `${nm(q.o)} sent a seagull after ${q.b === me ? 'you' : H.name(q.b)}!`);
  }
  if (b.k === 'go') {
    for (const g of B.S.go) {
      const p = Q[g.o];
      p.go = { ...g, i: -1, from: p.at };
      if (g.taxi) H.shout(`${nm(g.o)} called a whale taxi!`);
    }
    if (me >= 0) S.lit = new Set(B.S.go[me].p);
  }
  if (b.k === 'nest') {
    egg.site = B.S.nest;
    egg.t = 0;
    H.shout('The Golden Egg has moved!');
    snd().whiff();
    look = 'egg';
  }
  if (b.k === 'pay') {
    S.lit.clear();
    B.S.pay.forEach(([o, x]) => cash(Q[o], x));
    if (!B.S.pay.some(p => p[0] === me && p[1])) snd().tick();
  }
  if (b.k === 'snap') {
    const t = traps.findIndex(t => t.at === a.at);
    if (t >= 0) traps.splice(t, 1)[0].m.removeFromParent();
    say('SNAP!', a.x, 2.7, a.z, 2.4);
    snd().chomp();
    pens[q.o].feel('shock', 1.6);
    pens[q.o].bonk(9);
    if (H.gore()) {
      gore(a.x, 0.6, a.z, 34, 0.8);
      bones(a.x, 0.8, a.z, 3);
    }
    cash(a, -q.x);
    cash(z, q.x);
    H.shout(`${nm(q.o)} walked into ${q.b === me ? 'your' : H.name(q.b) + '’s'} trap!`);
  }
  if (b.k === 'odd') {
    snd().box();
    H.shout(q.w === 3 ? `Switcheroo! ${nm(q.o)} and ${q.b === me ? 'you' : H.name(q.b)} swap` : `${nm(q.o)}: ${R.ODD[q.w]}`);
    say('?', a.x, 2.8, a.z, 1.8);
  }
  if (b.k === 'duel') {
    a.duel = { v: q.x, x: 1 };
    z.duel = { v: q.y, x: -1 };
    snd().clang();
    H.shout(`Dice duel! ${nm(q.o)} against ${q.b === me ? 'you' : H.name(q.b)}`);
  }
  if (you && b.k !== 'trap') view.shake = 0;
}
// Things that happen part of the way through a beat, once each.
function during(b, u, dt) {
  const q = b.q,
    a = q && Q[q.o],
    z = q && Q[q.b],
    at = (s, f) => {
      const k = '_' + s;
      if (u >= s && !b[k]) {
        b[k] = 1;
        f();
      }
    };
  if (b.k === 'odd') {
    const x = q.x;
    if (q.w === 0 || q.w === 1 || q.w === 5)
      at(1.1, () => {
        if (q.w === 5) Q.forEach(p => p !== a && cash(p, -Math.min(p.f, 2 * R.mul(B))));
        cash(a, x);
        if (q.w === 1) splash(a.x + 1, a.z + 1);
      });
    if (q.w === 2)
      at(1.1, () => {
        note(a, R.ITEMS[x].name, '#ffd62e');
        burst(a.x, 1.6, a.z, 26, 4);
        snd().pick();
      });
    if (q.w === 3)
      at(1.1, () => {
        const s = a.at;
        a.at = z.at;
        z.at = s;
        a.fly = { t: 0, x: a.x, z: a.z, d: 1.3 };
        z.fly = { t: 0, x: z.x, z: z.z, d: 1.3 };
        settle();
        snd().swap?.();
      });
    if (q.w === 4)
      at(1, () => {
        egg.site = q.x;
        egg.t = 0;
        look = 'egg';
        snd().whiff();
      });
    if (q.w === 6)
      at(1, () => {
        a.at = q.x;
        a.fly = { t: 0, x: a.x, z: a.z, d: 1.5, spin: 1 };
        settle();
        snd().burp();
        for (let i = 0; i < 40; i++) puff(a.x + rn(), 0, a.z + rn(), rn() * 2, 6 + Math.random() * 6, rn() * 2, 0.25, 0.9);
      });
  }
  if (b.k === 'duel') {
    at(1.5, () => {
      snd().thud(5);
      a.duel.set = 1;
      note(a, '', '');
    });
    at(1.9, () => {
      snd().thud(5);
      z.duel.set = 1;
    });
    at(2.6, () => {
      const w = q.x > q.y ? a : z,
        l = w === a ? z : a;
      cash(w, q.s);
      cash(l, -q.s);
      say(['WHAP!', 'BOP!', 'SPLAT!'][w.o % 3], l.x, 2.7, l.z, 2.3);
      pens[l.o].bonk(10);
      pens[l.o].dizzy = 1.5;
      snd().thud(9);
      feathers(l.x, 1, l.z, 12);
      if (H.gore()) {
        gore(l.x, 1, l.z, 40);
        bones(l.x, 1, l.z, 4);
      }
      H.shout(`${nm(w.o)} win${w.o === me ? '' : 's'} ${q.s} fish`);
    });
    at(3.7, () => (a.duel = z.duel = null));
  }
}
const settle = () => Q.forEach(q => ([q.tx, q.tz] = place(q.o, q.at)));
function walkOn(q, u, dt) {
  // along the road one hop at a time, stopping at the egg if this one is buying it
  const g = q.go,
    k = pens[q.o];
  if (!g || g.end) return;
  if (g.taxi) {
    const v = clamp(u / 2.2),
      [x0, z0] = SPOT[g.from],
      [x1, z1] = SPOT[g.p[0]];
    q.x = x0 + (x1 - x0) * smooth(v);
    q.z = z0 + (z1 - z0) * smooth(v);
    q.y = Math.sin(v * Math.PI) * 5;
    k.spin = v * 12.566;
    if (Math.random() < dt * 60) puff(q.x, q.y, q.z, rn(), -1, rn(), 0.2, 0.7);
    if (!g.puff) {
      g.puff = 1;
      snd().splash();
      snd().burp();
      for (let i = 0; i < 40; i++) puff(q.x + rn(), 0, q.z + rn(), rn() * 2, 6 + Math.random() * 5, rn() * 2, 0.25, 0.9);
    }
    if (v >= 1) {
      k.spin = 0;
      q.y = 0;
      q.at = g.p[0];
      if (g.e >= 0 && !g.got) grab(q, u);
      if (g.e < 0 || u > g.got + 1.8) g.end = 1;
      settle();
    }
    return;
  }
  const pause = g.got && u < g.got + 1.8,
    s = g.got ? u - (pause ? u - g.got : 1.8) : u,
    i = Math.floor(s / R.STEP),
    v = s / R.STEP - i;
  if (pause) {
    q.y = 0;
    k.yaw += wrapAng(0 - k.yaw) * Math.min(1, dt * 8);
    return;
  }
  if (i > g.i) {
    g.i = i;
    if (i > 0) {
      q.at = g.p[Math.min(i, g.p.length) - 1];
      if (q.o === me) {
        snd().fish(Math.min(12, i));
        S.lit.delete(q.at);
      }
      spray(q.x, q.z, 0, 0, 2);
      if (g.e === i - 1 && !g.got) {
        [q.x, q.z] = SPOT[q.at];
        return grab(q, u);
      }
      const n = R.SPACES[q.at].k;
      if (n === R.STORE && i <= g.p.length && B.S.shop?.includes(q.o)) note(q, 'Shop!', '#ffd62e');
    }
  }
  if (i >= g.p.length) {
    g.end = 1;
    q.y = 0;
    k.sv -= 5;
    settle();
    return;
  }
  const [x0, z0] = i ? SPOT[g.p[i - 1]] : SPOT[g.from],
    [x1, z1] = SPOT[g.p[i]];
  q.x = x0 + (x1 - x0) * v;
  q.z = z0 + (z1 - z0) * v;
  q.y = Math.sin(v * Math.PI) * 0.62;
  q.tx = q.x;
  q.tz = q.z;
  k.yaw += wrapAng(Math.atan2(x1 - x0, z1 - z0) - k.yaw) * Math.min(1, dt * 14);
}
function grab(q, u) {
  q.go.got = u;
  q.e++;
  q.f = Math.max(0, q.f - R.PRICE);
  egg.site = -1;
  egg.with = q;
  egg.t = 0;
  note(q, 'Golden Egg!', '#ffd62e');
  look = q.o;
  H.shout(q.o === me ? 'You got a GOLDEN EGG!' : H.name(q.o) + ' got a Golden Egg!');
  snd().win();
  burst(q.x, 2, q.z, 60, 6);
  confetti(q.x, q.z, 60);
  pens[q.o].emote(0, 0);
  if (q.o === me) view.shake = 0.12;
  H.redraw();
}
// ---- the end: everybody at the gate, the last three eggs, then the winner -------------------------------------------
function lineUp() {
  const n = Q.length;
  Q.forEach((q, i) => {
    q.at = 0;
    q.go = null;
    q.duel = null;
    q.x = q.tx = (i - (n - 1) / 2) * 0.98;
    q.z = q.tz = SPOT[0][1] - 0.75 + (i % 2) * 0.55;
    q.d.forEach(m => (m.position.y = -9));
    q.f = B.f?.[i] ?? q.f;
    q.e = B.P[i].e - B.won.filter(L => L.includes(i)).length;
  });
  egg.site = -1;
  egg.with = null;
  egg.position.y = -20;
  traps.forEach(t => t.m.removeFromParent());
  traps = [];
  look = 'gate';
}
function ending(u) {
  const step = Math.floor((u - 0.8) / 3);
  if (step !== done && step >= 0) {
    done = step;
    if (step < 3) {
      const L = B.won[step];
      H.shout(R.PRIZES[step] + '…');
      snd().box();
      S.give = { L, at: u + 1.2 };
    } else if (step === 3) {
      const w = B.win;
      H.shout(w === me ? 'YOU WIN THE ISLAND!' : `${H.name(w)} wins the island!`);
      H.count(w === me ? 'YOU WIN!' : 'WINNER!');
      snd().win();
      snd().train();
      S.win = w;
      Q[w].tz = SPOT[0][1] + 1.1;
      Q[w].tx = 0;
      confetti(0, SPOT[0][1], 160);
      pens.forEach((k, o) => o !== w && k.emote([2, 4, 3][o % 3], 0));
    }
  }
  if (S.give && u > S.give.at) {
    const { L } = S.give;
    S.give = null;
    L.forEach(o => {
      Q[o].e++;
      note(Q[o], '+1 egg', '#ffd62e');
      burst(Q[o].x, 1.8, Q[o].z, 34, 5);
      pens[o].emote(0, 0);
    });
    H.shout(L.length ? `${L.map(nm).join(' and ')}: +1 Golden Egg` : 'Nobody!');
    snd().pick();
    H.redraw();
  }
  if (S.win !== undefined && Math.random() < 0.09) burst(rn() * 6, 4, SPOT[0][1] + rn() * 3, 12, 4);
}
export function boardTick(t, dt) {
  if (!G) return;
  placeTick(t, dt, S, snd());
  view.shake *= Math.exp(-dt * 7);
  const c = H.time() - t0;
  if (B.st === 'bonus') ending(c);
  if (plan) {
    plan.L.forEach((b, i) => {
      if (c < b.t) return;
      if (i > done) {
        done = i;
        cue(b);
      }
      if (c < b.t + b.d + 0.1) during(b, c - b.t, dt);
      if (b.k === 'go') Q.forEach(q => walkOn(q, c - b.t, dt));
    });
  }
  if (gull) {
    const g = gull;
    g.t += dt;
    const u = g.t / 2.4,
      to = g.z || g.a,
      a = Math.min(1, u * 2),
      x = u < 0.5 ? g.a.x + (to.x - g.a.x) * smooth(a) : to.x + (g.a.x - to.x) * smooth(u * 2 - 1),
      z = u < 0.5 ? g.a.z + (to.z - g.a.z) * smooth(a) : to.z + (g.a.z - to.z) * smooth(u * 2 - 1);
    g.m.position.set(x, 1.7 + 2.4 * Math.abs(Math.cos(u * Math.PI)) + 0.1 * Math.sin(t * 12), z);
    g.m.rotation.y = Math.atan2((u < 0.5 ? to.x - g.a.x : g.a.x - to.x) || 0.01, (u < 0.5 ? to.z - g.a.z : g.a.z - to.z) || 0.01);
    g.m.flap?.(t);
    look = u < 0.5 ? (g.z ? g.z.o : g.a.o) : g.a.o;
    if (u >= 0.5 && !g.did) {
      g.did = 1;
      if (g.x) {
        cash(g.z, -g.x);
        say('YOINK!', g.z.x, 2.7, g.z.z, 2);
        snd().chomp();
        feathers(g.z.x, 1.3, g.z.z, 10);
      }
    }
    if (u >= 1) {
      if (g.x) cash(g.a, g.x);
      g.m.removeFromParent();
      gull = null;
    }
  }
  // the egg
  egg.t = (egg.t ?? 9) + dt;
  if (egg.with) {
    const u = egg.t / 1.5,
      q = egg.with;
    egg.position.set(q.x, 1.7 + 0.9 * Math.sin(Math.min(1, u) * Math.PI), q.z + 0.1);
    egg.egg.rotation.y = egg.t * 9;
    egg.scale.setScalar(1.1 * (1 - smooth(u * 2 - 1)) + 0.01);
    if (u > 1) egg.with = null;
  } else if (egg.site >= 0) {
    const [x, z] = SPOT[egg.site],
      u = clamp(egg.t / 0.9),
      l = Math.hypot(x, z) || 1;
    egg.position.set(x + (x / l) * 1.25, (1 - u) * (1 - u) * 9, z + (z / l) * 1.25);
    egg.scale.setScalar(1.35);
    egg.egg.position.y = 0.66 + 0.07 * Math.abs(Math.sin(t * 3));
    egg.egg.rotation.y = 0.5 * Math.sin(t * 1.3);
    if (u < 1 && u > 0.93 && !egg.hit) {
      egg.hit = 1;
      snd().thud(8);
    }
    if (u >= 1) egg.hit = 0;
    if (Math.random() < dt * 9) puff(egg.position.x + rn(), 0.8 + Math.random(), egg.position.z + rn(), 0, 0.8, 0, 0.07, 0.8, GOLD, -0.2);
  } else egg.position.y = -20;
  {
    // a shaft of light, so it can be seen from right across the island
    const on = egg.site >= 0 && egg.t > 0.7;
    S.ray.position.set(egg.position.x, on ? 0 : -30, egg.position.z);
    S.ray.scale.setScalar(map ? 1.5 : 1);
    S.ray.material.opacity = (map ? 0.55 : 0.26) + 0.08 * Math.sin(t * 3);
    if (on && map) egg.scale.setScalar(3);
  }
  // everybody
  Q.forEach(q => {
    const k = pens[q.o];
    if (q.fly) {
      const f = q.fly,
        u = (f.t += dt) / f.d;
      q.x = f.x + (q.tx - f.x) * smooth(u);
      q.z = f.z + (q.tz - f.z) * smooth(u);
      q.y = Math.sin(clamp(u) * Math.PI) * (f.spin ? 6 : 3.4);
      k.spin = u * 12.566;
      if (u >= 1) {
        q.fly = null;
        q.y = 0;
        k.spin = 0;
        k.sv -= 7;
        snd().thud(5);
        spray(q.x, q.z, 0, 0, 12);
      }
    } else if (!q.go || q.go.end) {
      const e = 1 - Math.exp(-dt * 7);
      q.x += (q.tx - q.x) * e;
      q.z += (q.tz - q.z) * e;
      q.y = 0;
      k.yaw += wrapAng(0 - k.yaw) * Math.min(1, dt * 5);
    }
    k.x = q.x;
    k.z = q.z;
    k.y = 0.12 + q.y;
    k.face = 0;
    k.scared = q.fly ? 1 : 0;
    k.cheer = S.win === q.o && B.st === 'bonus' ? 1 : 0;
    k.pose(t, dt);
    if (q.go && !q.go.end && !q.go.taxi) {
      k.p.fl[0].rotation.z = -0.5 - q.y * 2.2;
      k.p.fl[1].rotation.z = 0.5 + q.y * 2.2;
    }
    k.blob.position.set(q.x, 0.135, q.z);
    k.blob.visible = q.y < 3;
    k.ring.position.set(q.x, 0.15, q.z);
    k.ring.visible = q.y < 3;
    // dice
    const du = q.duel,
      n = du ? 1 : q.stop?.length ?? 1,
      show = du || ((B.st === 'roll' || (plan && c < 1.6)) && (q.stop || (q.spin && q.o === me)));
    q.d.forEach((m, i) => {
      if (!show || (i && n < 2) || (q.stop && !du && !n)) return (m.position.y = -20);
      const set = du ? du.set : q.stop,
        v = du ? du.v : q.stop?.[i];
      m.position.set(q.x + (n > 1 ? (i - 0.5) * 0.75 : 0), 2.05 + (set ? 0 : 0.08 * Math.sin(t * 5 + q.o)), q.z);
      if (set) {
        m.face(v);
        m.rotation.set(0.25, 0, 0);
        m.scale.setScalar(1.12);
      } else {
        m.face(B.st === 'roll' && !du && q.o !== me ? 0 : 1 + (((t * 14 + q.o * 3 + i * 5) | 0) % 10));
        m.rotation.set(0.25, q.o === me || du ? 0 : t * 1.5 + q.o, 0);
        m.scale.setScalar(1);
      }
    });
    q.noteT = Math.max(0, q.noteT - dt);
    const up = !!show && !du;
    q.tag.visible = q.noteT > 0;
    if (q.noteT > 0) {
      q.tag.position.set(q.x, 1.75 + (up ? 0.9 : 0) + (1.6 - q.noteT) * 0.45, q.z + 0.2);
      q.tag.scale.set(1.7, 0.85, 1);
      q.tag.set(q.note, q.noteC, 0, false);
    }
  });
  traps.forEach(q => (q.m.rotation.y = Math.sin(t + q.at)));
  aim(dt);
}
function aim(dt) {
  let p,
    l,
    fov = 50;
  const up = tall(),
    f = typeof look === 'number' && B.st === 'go' ? Q[look] : null,
    m = f || Q[me] || Q[R.top(B.P, Q.map(q => q.f))[0]];
  if (look === 'gate') {
    const z = SPOT[0][1];
    p = [0, up ? 4.6 : 3.2, z + (up ? 11.8 : 7.6)];
    l = [0, S.sheet && up ? -2.6 : 1.1, z - 1.6]; // leaves room for the list of results
  } else if (map) {
    p = [0, up ? 41 : 26, up ? 25 : 17];
    l = [0, 0, up ? 1.2 : 0.4];
  } else if (look === 'egg' && egg.site >= 0) {
    const [x, z] = SPOT[egg.site];
    p = [x * 0.92, 6.2, z + 8];
    l = [x, 0.6, z - 0.6];
  } else {
    const w = m.duel || (plan && done >= 0 && plan.L[done]?.k === 'duel') ? 1 : 0,
      o = w && plan ? plan.L[done].q : null,
      a = o ? Q[o.o] : m,
      b = o ? Q[o.b] : m,
      x = (a.x + b.x) / 2,
      z = (a.z + b.z) / 2,
      d = o ? Math.hypot(a.x - b.x, a.z - b.z) : 0,
      k = (up ? 1.14 : 0.92) + d * 0.07;
    p = [x * 0.94, 7.9 * k, z + 7.2 * k];
    l = [x, 0.5, z - 1.1];
  }
  if (!eye) eye = { p: [...p], l: [...l] };
  const e = 1 - Math.exp(-dt * (map ? 5 : 4.6));
  for (let i = 0; i < 3; i++) {
    eye.p[i] += (p[i] - eye.p[i]) * e;
    eye.l[i] += (l[i] - eye.l[i]) * e;
  }
  view.mode = 'race';
  view.fovR = fov;
  view.sunAt = [eye.l[0], 0, eye.l[2]];
  const s = view.shake;
  view.track = { p: eye.p.map(x => x + rn() * s), l: eye.l, w: 1 };
}
export const boardSheet = () => (S.sheet = 1);
export const boardDebug = () => ({ Q, plan, c: H ? H.time() - t0 : 0, look, egg: egg?.site });
