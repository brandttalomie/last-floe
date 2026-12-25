import * as Shelf from '../js/shelf.js';
// Colony Crew: run Floe Station together. Each penguin works three stations; orders appear on one phone for a
// control on another, and each season one penguin is Station Chief with missions only they can see.
// One phone hosts: it keeps the game in g and shares it; the others send what they have set on their consoles.
import * as T from 'three';
import { net } from '../js/link.js';
import { jobs } from '../js/assets.js';
import { HATS, SCARVES, GEAR, FACES, SHOES, newLook } from '../js/config.js';
import { frame, view, cam, deck, setGraphics, prewarm, setWeather, setSeal, popSeal, hideSeal, confetti, blob } from '../js/world.js';
import { Penguin, warmMats } from '../js/penguin.js';
import { stalk, bite, beastTick, readyBeasts, word } from '../js/beasts.js';
import { buildBase, tickBase, react, occupy, setIce, loadSkies, spotOf, angleOf, STAND, launchBalloon, cheerAll } from './base.js';
import { K, typeOf, needOf, span, say, stationHTML, sync, bind } from './stations.js';

const $ = s => document.querySelector(s),
  $$ = s => [...document.querySelectorAll(s)];
const uid = n => Array.from({ length: n }, () => 'abcdefghijkmnpqrstuvwxyz23456789'[(Math.random() * 32) | 0]).join('');
const pick = a => a[(Math.random() * a.length) | 0],
  shuf = a => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ls = (k, v) => {
  try {
    if (v === undefined) return localStorage.getItem(k);
    localStorage.setItem(k, v);
  } catch {
    return null;
  }
};

let pid = sessionStorage.getItem('cc-pid');
if (!pid) {
  pid = uid(10);
  sessionStorage.setItem('cc-pid', pid);
}
const nick = () => (ls('lf-nick') || 'Penguin').slice(0, 12);
const okIn = (L, v, d) => (L.some(x => x[0] === v) ? v : d);
const fit = (() => {
  let f = {};
  try {
    f = newLook(JSON.parse(ls('lf-fit'))) || {};
  } catch {}
  return {
    h: okIn(HATS, f.h, 'none'),
    p: okIn(SCARVES, f.p, 'solid'),
    x: okIn(GEAR, f.x, 'none'),
    e: okIn(FACES, f.e, 'none'),
    sh: okIn(SHOES, f.sh, 'none'),
    f: f.f ? 1 : 0,
  };
})();

// ---------- the crew ----------
export const ROLES = [
  {
    n: 'Director',
    b: 'Command Igloo',
    c: '#f2b61f',
    st: ['Throne', 'Signal Deck', 'Launch Pad'],
    k: ['knob', 'compass', 'hold', 'button', 'lever', 'toggle'],
    w: [
      'Vision Beam',
      'Board Bell',
      'Pivot Lever',
      'Crown Polish',
      'Mission Gong',
      'Speech Mic',
      'Flag Hoist',
      'Investor Wave',
      'Throne Warmer',
      'Synergy Scepter',
      'Season Drum',
      'Founder Flag',
      'Launch Key',
      'Royal Fan',
    ],
  },
  {
    n: 'Engineer',
    b: 'Generator Shed',
    c: '#e8413c',
    st: ['Boiler', 'Fuse Box', 'Pipe Works'],
    k: ['lever', 'toggle', 'crank', 'knob', 'button', 'thermo'],
    w: [
      'Fish Cannon',
      'Snow Compiler',
      'Krill Throttle',
      'Bug Net',
      'Deploy Sled',
      'Frost Firewall',
      'Beak Bot',
      'Debug Flipper',
      'Robo Waddle',
      'Cache Freezer',
      'Boiler Valve',
      'Turbine Brake',
      'Fuse Twelve',
      'Pipe Wrench',
    ],
  },
  {
    n: 'Comms',
    b: 'Radio Mast',
    c: '#2f7df0',
    st: ['Radio Desk', 'Dish Roof', 'Telegraph'],
    k: ['tuner', 'compass', 'morse', 'toggle', 'knob', 'button'],
    w: [
      'Radio Dial',
      'Satellite Dish',
      'Hype Horn',
      'Morse Key',
      'Billboard Glow',
      'Viral Waddle',
      'Snowstagram Filter',
      'Slogan Mixer',
      'Ad Blimp',
      'Meme Machine',
      'Jingle Organ',
      'Static Scrubber',
      'Signal Booster',
      'Echo Chamber',
    ],
  },
  {
    n: 'Fish Keeper',
    b: 'Fish Depot',
    c: '#1fb574',
    st: ['Weigh Station', 'Loading Dock', 'Vault'],
    k: ['scale', 'crates', 'knob', 'lever', 'button', 'toggle'],
    w: [
      'Fish Vault',
      'Krill Futures',
      'Herring Hedge',
      'Burn Valve',
      'Cod Coupons',
      'Tax Glacier',
      'Runway Ruler',
      'Salmon Shares',
      'Coin Flipper',
      'Audit Lamp',
      'Budget Blender',
      'Profit Pump',
      'Fish Scale',
      'Crate Crane',
    ],
  },
  {
    n: 'People & Ops',
    b: 'Bunkhouse',
    c: '#f27a2c',
    st: ['Bunk Room', 'Mess Hall', 'Heater Room'],
    k: ['thermo', 'toggle', 'knob', 'button', 'crates', 'lever'],
    w: [
      'Huddle Heater',
      'Nap Schedule',
      'Snack Chute',
      'Hiring Slide',
      'Morale Mittens',
      'Igloo Wi-Fi',
      'Fish Pizza Oven',
      'Waddle Desk',
      'Culture Kazoo',
      'Molting Leave',
      'Badge Printer',
      'Cocoa Glacier',
      'Bunk Bell',
      'Sock Dryer',
    ],
  },
  {
    n: 'Scientist',
    b: 'Lab Dome',
    c: '#b25be8',
    st: ['Microscope', 'Core Drill', 'Sample Lab'],
    k: ['lever', 'crank', 'toggle', 'tuner', 'hold', 'knob'],
    w: [
      'Microscope Focus',
      'Ice Core Drill',
      'Sample Mixer',
      'Krill Counter',
      'Aurora Lamp',
      'Balloon Winch',
      'Petri Fridge',
      'Plankton Zoom',
      'Gizmo Lever',
      'Data Igloo',
      'Spectro Dial',
      'Lab Goggles',
      'Beaker Bubbler',
      'Tide Gauge',
    ],
  },
];
const MISSIONS = [
  'Launch the weather balloon',
  'Send the supply signal',
  'Fire up the aurora lamp',
  'Ship the fish export',
  'Survive the board meeting',
  'Pitch the walrus investors',
  'Restart the big generator',
  'Beam the quarterly report',
];
const fmt = v =>
  '🐟' +
  (v >= 1e12
    ? (v / 1e12).toFixed(1) + 'T'
    : v >= 1e9
      ? (v / 1e9).toFixed(1) + 'B'
      : v >= 1e6
        ? (v / 1e6).toFixed(1) + 'M'
        : v >= 1e3
          ? Math.round(v / 1e3) + 'K'
          : Math.round(v));

// ---------- sound and buzz ----------
let ac;
const beep = (f, d = 0.09, type = 'square', v = 0.05) => {
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(),
      gn = ac.createGain();
    o.type = type;
    o.frequency.value = f;
    gn.gain.value = v;
    gn.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + d);
    o.connect(gn).connect(ac.destination);
    o.start();
    o.stop(ac.currentTime + d);
  } catch {}
};
const buzz = ms => {
  try {
    navigator.vibrate?.(ms);
  } catch {}
};
const snd = new Proxy(
  {},
  {
    get: (o, k) =>
      k === 'beast'
        ? () => {
            beep(90, 0.5, 'sawtooth', 0.08);
          }
        : () => {},
  },
);

// ---------- shared state ----------
let code = null,
  solo = false,
  g = null,
  off = 0,
  lastNow = 0;
const me = { c: {}, t: {}, h: 0, l: 0 }; // control values, taps, huddles, seal taps
const isHost = () => g && g.host === pid;
function pub() {
  net.publish({ pid, nick: nick(), fit, code: solo ? null : code, in: me, g: isHost() && !solo ? g : null });
}
const peers = () => net.peers().filter(p => p.code === code);
// Whoever is running things: the one heard from last, because a host who left stays in the list for a while.
const hostPeer = () =>
  peers()
    .filter(p => p.g && p.g.host === p.pid)
    .sort((a, b) => net.age(a.pid) - net.age(b.pid))[0];
const NONE = { c: {}, t: {}, h: 0, l: 0 };
function inputOf(id) {
  if (id === pid) return me;
  const p = net.peers().find(q => q.pid === id);
  return p?.in || NONE;
}
const now = () => Date.now() + off;
const ctrls = id => (g.P[id] || []).flatMap(s => s.c);
const findC = (o, cid) => ctrls(o).find(c => c.i === cid);

// ---------- host ----------
function newGame() {
  g = {
    host: pid,
    ph: 'lobby',
    pl: [],
    q: 0,
    run: 10,
    prog: 0,
    tgt: 0,
    ok: 0,
    miss: 0,
    val: 0,
    P: {},
    I: {},
    M: null,
    E: null,
    nev: 0,
    nmis: 0,
    lead: null,
    fx: {},
    now: Date.now(),
  };
}
const entry = (id, n, f = {}) => ({
  id,
  n: String(n || 'Penguin').slice(0, 12),
  h: okIn(HATS, f.h, 'none'),
  p: okIn(SCARVES, f.p, 'solid'),
  x: okIn(GEAR, f.x, 'none'),
  e: okIn(FACES, newLook(f).e, 'none'),
  sh: okIn(SHOES, f.sh, 'none'),
  f: f.f ? 1 : 0,
});
function panels(q) {
  const P = {};
  g.pl.forEach((p, k) => {
    const R = ROLES[p.r],
      kinds = solo ? shuf(Object.keys(K)).slice(0, 6) : shuf(R.k),
      names = shuf(solo ? ROLES.flatMap(r => r.w) : R.w),
      st = solo ? shuf(ROLES.flatMap(r => r.st)).slice(0, 3) : R.st;
    P[p.id] = st.map((n, s) => ({
      n,
      c: [0, 1].map(j => {
        const kind = kinds[s * 2 + j];
        return { i: `${q}${k}${s}${j}`, n: names[s * 2 + j], k: kind, ...(kind === 'knob' ? { o: (Math.random() * 6) | 0 } : {}) };
      }),
    }));
  });
  return P;
}
function startSeason(q) {
  const n = g.pl.length,
    t = Date.now();
  g.q = q;
  g.prog = 0;
  g.ph = 'play';
  g.I = {};
  g.E = null;
  g.M = null;
  g.fx = {};
  g.tgt = solo ? 8 + q * 3 : 6 + n * 5 + q * 3;
  g.lead = solo ? pid : g.pl[(q - 1) % n].id;
  g.P = panels(q);
  g.nev = t + (q >= 2 ? 13000 + Math.random() * 8000 : 1e13);
  g.nmis = t + (solo || n < 2 ? 1e13 : 9000);
  g.pl.forEach((p, k) => issue(p.id, t + 3000 + k * 700));
}
const dur = () => Math.max(5000, 12500 - g.q * 900);
const valOf = (o, c) => +(inputOf(o).c[c.i] || 0);
function busy() {
  const s = new Set(
    Object.values(g.I)
      .filter(Boolean)
      .map(I => I.c),
  );
  g.M?.reqs.forEach(r => s.add(r.c));
  return s;
}
function freeCtrls(filter) {
  const b = busy(),
    out = [];
  for (const p of g.pl) for (const c of ctrls(p.id)) if (!b.has(c.i) && filter(p.id, c)) out.push([p.id, c]);
  return out;
}
function want(o, c) {
  const cur = valOf(o, c),
    t = typeOf(c);
  if (t === 'tap') return (Math.random() * 4) | 0;
  if (t === 'tog') return cur ? 0 : 1;
  let v;
  do v = (Math.random() * span(c)) | 0;
  while (v === cur);
  return v;
}
function issue(id, start = Date.now()) {
  if (g.M && g.M.lead === id) {
    g.I[id] = null;
    return;
  }
  const all = freeCtrls(() => true);
  if (!all.length) {
    g.I[id] = null;
    return;
  }
  const others = all.filter(([o]) => o !== id),
    mine = all.filter(([o]) => o === id);
  const [o, c] = others.length && (Math.random() < 0.8 || !mine.length) ? pick(others) : pick(mine);
  const v = want(o, c),
    d = dur();
  g.I[id] = { c: c.i, o, v, b: +(inputOf(o).t[c.i] || 0), n: needOf(c), x: say(c, v), s: start, e: start + d, d };
}
const met = (o, cid, v, b, n) => {
  const c = findC(o, cid);
  if (!c) return false;
  const inp = inputOf(o);
  return typeOf(c) === 'tap' ? +(inp.t[cid] || 0) - b >= n : +(inp.c[cid] || 0) === v;
};
function drop(id) {
  g.pl = g.pl.filter(p => p.id !== id);
  delete g.P[id];
  delete g.I[id];
  for (const k in g.I) if (g.I[k] && g.I[k].o === id) issue(k);
  if (g.M && (g.M.lead === id || g.M.reqs.some(r => r.o === id))) g.M = null;
  if (g.lead === id && g.pl.length) g.lead = g.pl[0].id;
  if (!g.pl.length) g.ph = 'over';
}
function mission(t) {
  const lead = g.lead,
    n = g.pl.length,
    cand = freeCtrls((o, c) => (o !== lead || n < 2) && typeOf(c) !== 'tap');
  const reqs = [];
  for (const [o, c] of shuf(cand)) {
    if (reqs.length >= (n > 3 ? 3 : 2)) break;
    if (reqs.some(r => r.o === o) && cand.some(([o2]) => !reqs.some(r => r.o === o2))) continue;
    const v = want(o, c);
    reqs.push({ c: c.i, o, v, x: say(c, v), r: g.pl.findIndex(p => p.id === o), d: 0 });
  }
  if (reqs.length < 2) {
    g.nmis = t + 5000;
    return;
  }
  const len = Math.max(16000, 26000 - g.q * 900);
  g.M = { lead, m: pick(MISSIONS), reqs, s: t, e: t + len, d: len };
  g.I[lead] = null;
  g.nmis = t + 1e13;
}
function chaos() {
  const t = Date.now(),
    ids = g.pl.map(p => p.id),
    ks = ['seal', 'blizzard', 'crack', 'skua'];
  if (g.q >= 3 && ids.length > 1) ks.push('orca', 'orca');
  const k = pick(ks),
    tgt = pick(ids);
  if (k === 'orca' || k === 'seal') {
    const len = k === 'orca' ? 6500 : 7000;
    g.E = { k, e: t + len, t: tgt, b: Object.fromEntries(ids.map(id => [id, k === 'orca' ? inputOf(id).h : inputOf(id).l])) };
    for (const id in g.I) if (g.I[id]) g.I[id].e += len;
    if (g.M) g.M.e += len;
  } else if (k === 'skua') {
    const c = pick(ctrls(tgt));
    g.E = { k, e: t + 12000, t: tgt, c: c?.i };
  } else g.E = { k, e: t + (k === 'blizzard' ? 14000 : 11000), t: tgt };
  g.nev = t + 17000 + Math.random() * 12000 - Math.min(6000, g.q * 700);
}
// The host's phone is gone: the next one in the crew runs the station from here. Every time in g is on the old host's clock.
let lostT = 0;
const gone = id => {
  const p = net.peers().find(q => q.pid === id && q.code === code);
  return !p || net.age(id) > 9000;
};
function takeOver() {
  if (!g || solo || !code || isHost() || !gone(g.host) || !net.connected()) return (lostT = 0);
  lostT ||= Date.now();
  if (Date.now() - lostT < 1500 || g.pl.find(p => p.id !== g.host && (p.id === pid || !gone(p.id)))?.id !== pid) return;
  lostT = 0;
  const old = g.host,
    d = -off;
  off = 0;
  g = structuredClone(g);
  for (const I of Object.values(g.I)) if (I) ((I.s += d), (I.e += d));
  if (g.M) ((g.M.s += d), (g.M.e += d));
  if (g.E) g.E.e += d;
  for (const k of ['nev', 'nmis', 'qe']) if (g[k]) g[k] += d;
  g.host = pid;
  if (g.ph === 'play') drop(old);
  g.now = Date.now();
  toast('The host left. You’re running the station now');
  pub();
  onState();
}
setInterval(takeOver, 500);
function hostTick() {
  if (!isHost()) return;
  const t = Date.now();
  if (!solo && t - g.now > 6000) {
    // back from another app, and somebody else has been running things in the meantime
    const hp = peers().find(p => p.pid !== pid && p.g?.host === p.pid && net.age(p.pid) < 6000);
    if (hp) {
      off = hp.g.now - t;
      lastNow = hp.g.now;
      g = hp.g;
      return onState();
    }
  }
  let ch = false;
  if (g.ph === 'lobby') {
    const pl = [
      entry(pid, nick(), fit),
      ...peers()
        .filter(p => !p.g && net.age(p.pid) < 15000)
        .map(p => entry(p.pid, p.nick, p.fit)),
    ].slice(0, 6);
    if (JSON.stringify(pl) !== JSON.stringify(g.pl)) {
      g.pl = pl;
      ch = true;
    }
  } else if (g.ph === 'play') {
    if (!solo)
      for (const p of [...g.pl])
        if (p.id !== pid && net.age(p.id) > 20000) {
          drop(p.id);
          ch = true;
        }
    const pay = k => 250000 * g.q * g.q * (1 + g.pl.length / 3) * k;
    for (const p of g.pl) {
      const I = g.I[p.id];
      if (!I) {
        if (!(g.M && g.M.lead === p.id)) {
          issue(p.id);
          ch = true;
        }
        continue;
      }
      if (t < I.s) continue;
      if (met(I.o, I.c, I.v, I.b, I.n)) {
        g.prog++;
        g.ok++;
        g.val += pay(1);
        g.fx[p.id] = { k: 'ok', t, o: I.o };
        issue(p.id);
        ch = true;
      } else if (t > I.e) {
        g.run--;
        g.miss++;
        g.fx[p.id] = { k: 'miss', t, o: I.o };
        issue(p.id);
        ch = true;
      }
    }
    if (g.M) {
      const M = g.M;
      let all = true;
      for (const r of M.reqs) {
        const d = met(r.o, r.c, r.v) ? 1 : 0;
        if (d !== r.d) {
          r.d = d;
          ch = true;
        }
        if (!d) all = false;
      }
      if (all) {
        g.prog += 3;
        g.ok++;
        g.val += pay(4);
        g.fx._ = { k: 'mission', t, m: M.m };
        g.M = null;
        issue(M.lead, t + 800);
        g.nmis = t + 15000 + Math.random() * 9000;
        ch = true;
      } else if (t > M.e) {
        g.run -= 2;
        g.miss++;
        g.fx._ = { k: 'missionmiss', t, m: M.m };
        g.M = null;
        issue(M.lead, t + 800);
        g.nmis = t + 15000 + Math.random() * 9000;
        ch = true;
      }
    } else if (t > g.nmis) {
      mission(t);
      ch = true;
    }
    if (g.E) {
      const E = g.E;
      if (E.k === 'orca' || E.k === 'seal') {
        const need = E.k === 'orca' ? 1 : 5,
          all = g.pl.every(p => (E.k === 'orca' ? inputOf(p.id).h : inputOf(p.id).l) - (E.b[p.id] ?? 0) >= need);
        if (all) {
          g.E = null;
          g.prog++;
          g.fx._ = { k: E.k + 'ok', t, p: E.t };
          ch = true;
        } else if (t > E.e) {
          g.run -= E.k === 'orca' ? 2 : 1;
          g.E = null;
          g.fx._ = { k: E.k + 'miss', t, p: E.t };
          ch = true;
        }
      } else if (t > E.e) {
        g.E = null;
        ch = true;
      }
    } else if (t > g.nev) {
      chaos();
      ch = true;
    }
    if (g.run <= 0) {
      g.run = 0;
      g.ph = 'over';
      ch = true;
    } else if (g.prog >= g.tgt) {
      g.ph = 'q';
      g.qe = t + 5500;
      g.run = Math.min(10, g.run + 2);
      g.val *= 1.25;
      g.M = null;
      g.E = null;
      ch = true;
    }
  } else if (g.ph === 'q' && t > g.qe) {
    startSeason(g.q + 1);
    ch = true;
  }
  if (ch || t - g.now > 1000) {
    g.now = t;
    if (!solo) pub();
    onState();
  }
}
setInterval(hostTick, 90);

// ---------- joining ----------
net.onChange(() => {
  if (!code || isHost() || solo) return;
  const hp = hostPeer();
  if (hp && hp.g.now !== lastNow) {
    lastNow = hp.g.now;
    off = hp.g.now - Date.now();
    g = hp.g;
    onState();
  }
});

// ---------- reacting to the game ----------
let seen = { fx: {}, run: 10, q: 0, ph: '', E: '' };
function onState() {
  if (!g) return;
  for (const p of g.pl) {
    const f = g.fx?.[p.id],
      w = seen.fx[p.id];
    if (f && (!w || w.t !== f.t)) effect(p.id, f);
  }
  const a = g.fx?._,
    b = seen.fx._;
  if (a && (!b || b.t !== a.t)) effect(null, a);
  seen.fx = JSON.parse(JSON.stringify(g.fx || {}));
  if (g.ph !== seen.ph) phaseChange(seen.ph, g.ph);
  if (g.run !== seen.run || g.q !== seen.q) {
    setIce(g.ph === 'lobby' ? 10 : g.run, Math.max(1, g.q));
    if (g.run < seen.run && g.ph !== 'lobby') {
      beep(110, 0.4, 'sawtooth', 0.07);
      buzz(150);
    }
    seen.run = g.run;
    seen.q = g.q;
  }
  const ek = g.E ? g.E.k + g.E.e : '';
  if (ek !== seen.E) {
    chaosStart(g.E);
    seen.E = ek;
  }
  render();
}
const crewIx = id => (g ? g.pl.findIndex(p => p.id === id) : -1);
function effect(id, f) {
  const k = crewIx(id),
    o = crewIx(f.o);
  if (f.k === 'ok') {
    if (o >= 0) react(o, true);
    if (pens[k]) pens[k].emote(pick([0, 3, 5]));
    if (o >= 0 && pens[o] && o !== k) pens[o].emote(pick([0, 2, 4]));
    if (id === pid) {
      beep(880, 0.08);
      setTimeout(() => beep(1320, 0.1), 70);
      flash('ok');
    }
  } else if (f.k === 'miss') {
    if (o >= 0) react(o, false);
    if (pens[k]) pens[k].emote(1);
    if (id === pid) {
      beep(160, 0.25, 'sawtooth');
      buzz(120);
      flash('miss');
    }
  } else if (f.k === 'mission') {
    cheerAll();
    launchBalloon();
    confetti(0, 0, 90);
    pens.forEach(p => p?.emote(pick([0, 3, 5])));
    toast(`Mission done: ${f.m}!`);
    shot(3500);
    for (let i = 0; i < 4; i++) setTimeout(() => beep(523 + i * 131, 0.15, 'triangle', 0.07), i * 110);
  } else if (f.k === 'missionmiss') {
    toast(`Mission failed: ${f.m}. The ice cracked`);
    pens.forEach(p => p?.emote(1));
    buzz(250);
  } else if (f.k === 'orcaok') {
    bite('miss');
    toast('Huddle held! The orca missed');
    beep(660, 0.1);
    setTimeout(() => beep(990, 0.15), 90);
  } else if (f.k === 'orcamiss') {
    bite('miss');
    word('CRUNCH!', 0, 3, 0, 2.6);
    toast('The orca took a bite of the ice!');
    buzz(300);
  } else if (f.k === 'sealok') {
    hideSeal();
    toast('The seal slid away');
    beep(700, 0.1);
  } else if (f.k === 'sealmiss') {
    hideSeal();
    toast('The seal broke the ice');
    buzz(200);
  }
}
function chaosStart(E) {
  setWeather(E && E.k === 'blizzard' ? 2 : 0);
  if (!E) {
    hideSeal();
    stopFrost();
    $('#panelWrap').classList.remove('flip');
    return;
  }
  const k = crewIx(E.t),
    pen = pens[k];
  if (E.k === 'orca' && pen) {
    stalk(0, pen, snd);
    shot(2600, k);
  }
  if (E.k === 'skua' && pen) {
    stalk(2, pen, snd);
    setTimeout(() => {
      if (g?.E?.k === 'skua') bite('miss');
    }, 2200);
  }
  if (E.k === 'seal' && pen) {
    const a = angleOf(k),
      r = 1.4;
    setSeal([Math.cos(a) * r, Math.sin(a) * r, 0]);
    popSeal();
  }
  if (E.k === 'crack') {
    view.shake = 0.35;
  }
  if (E.t === pid) {
    if (E.k === 'blizzard') startFrost();
    if (E.k === 'crack') {
      $('#panelWrap').classList.add('flip');
      toast('Ice crack! Your console flipped. Turn your phone around');
    }
    if (E.k === 'skua') toast('A skua stole one of your labels!');
  }
}
function phaseChange(a, b) {
  seen.ph = b;
  if (b === 'q') {
    for (let i = 0; i < 3; i++) setTimeout(() => beep([523, 659, 784][i], 0.15), i * 120);
    cheerAll();
  }
  if (b === 'over') {
    beep(110, 0.6, 'triangle', 0.08);
    const q = Math.max(0, g.q - 1);
    bestWas = +ls('cc-best') || 0;
    ls('cc-best', Math.max(q, bestWas));
  }
  if (b === 'play') {
    tab = 0;
    panelKey = '';
  }
}

// ---------- penguins on the floe ----------
const pens = [],
  blobs = [];
function syncPens() {
  const pl = g ? g.pl : [{ id: pid, n: nick(), ...fit }];
  for (let i = 0; i < 6; i++) {
    const p = pl[i],
      have = pens[i];
    if (p && (!have || have.who !== p.id + p.h + p.p + p.x + p.e + p.sh + p.f)) {
      have?.dispose();
      const k = new Penguin(i, { h: p.h, p: p.p, x: p.x, e: p.e, sh: p.sh, f: p.f });
      k.who = p.id + p.h + p.p + p.x + p.e + p.sh + p.f;
      const [x, z] = spotOf(i, STAND);
      k.x = x;
      k.z = z;
      k.yaw = k.face = Math.atan2(x, z);
      pens[i] = k;
      blobs[i] ||= blob();
      blobs[i].visible = true;
      blobs[i].position.set(x, 0.008, z);
    } else if (!p && have) {
      have.dispose();
      pens[i] = null;
      if (blobs[i]) blobs[i].visible = false;
    }
  }
  occupy(pl.length);
}

// ---------- camera ----------
const cp = new T.Vector3(0, 9, 16),
  cl = new T.Vector3(0, 0.6, 0),
  V = new T.Vector3();
let shotUntil = 0,
  shotAt = -1;
function shot(ms, k = -1) {
  shotUntil = performance.now() + ms;
  shotAt = k;
}
function camera(t, dt) {
  const k = crewIx(pid),
    playing = g && g.ph === 'play' && k >= 0,
    over = performance.now() < shotUntil;
  let p,
    l,
    fov = 46;
  if (playing && !over) {
    const a = angleOf(k),
      d = [Math.cos(a), Math.sin(a)];
    p = [d[0] * 11.8 + d[1] * 2, 6.6, d[1] * 11.8 - d[0] * 2];
    l = [d[0] * 2.9, 0.75, d[1] * 2.9];
    fov = 46;
  } else if (over && shotAt >= 0) {
    const a = angleOf(shotAt),
      d = [Math.cos(a), Math.sin(a)];
    p = [d[0] * 9 + d[1] * 3, 5.5, d[1] * 9 - d[0] * 3];
    l = [d[0] * 4, 0.6, d[1] * 4];
  } else {
    const a = t * 0.06 + 1.1;
    p = [Math.cos(a) * 15.5, 9.5, Math.sin(a) * 15.5];
    l = [0, 0.4, 0];
    fov = g?.ph === 'play' ? 48 : 44;
  }
  const e = 1 - Math.exp(-dt * 2.2);
  cp.lerp(V.set(...p), e);
  cl.lerp(V.set(...l), e);
  view.track = { p: cp.toArray(), l: cl.toArray(), w: 1, fov };
  const sh = $('#sheet'),
    b = sh && !sh.hidden ? sh.offsetHeight : 0;
  // turned sideways the console is beside the station, not over it
  view.pad = innerWidth > innerHeight && innerHeight <= 560 ? { t: 0, b: 0, r: b ? sh.offsetWidth * 0.92 : 0 } : { t: 0, b: b * 0.92, r: 0 };
}
function tags() {
  const pl = g ? g.pl : [];
  let html = '';
  pl.forEach((p, i) => {
    const k = pens[i];
    if (!k) return;
    V.set(k.x, 1.78 + deck.position.y, k.z).project(cam);
    if (V.z > 1) return;
    const x = (V.x * 0.5 + 0.5) * innerWidth,
      y = (-V.y * 0.5 + 0.5) * innerHeight;
    const lead = g && g.ph !== 'lobby' && g.lead === p.id;
    html += `<div class="tag${p.id === pid ? ' me' : ''}${lead ? ' lead' : ''}" style="--c:${ROLES[i].c};transform:translate(${x.toFixed(0)}px,${y.toFixed(0)}px) translate(-50%,-100%)">${lead ? '<em>Chief</em>' : ''}${esc(p.n)}<small>${ROLES[i].n}</small></div>`;
  });
  const el = $('#tags');
  if (el.innerHTML !== html) el.innerHTML = html;
}

// ---------- screens ----------
function show(id) {
  Shelf.awake(!!g && g.ph === 'play');
  $$('.pane').forEach(s => (s.hidden = s.id !== id));
  $('#sheet').hidden = !id;
  $('#title').hidden = id !== 'home';
  $('#hud').hidden = !(g && (g.ph === 'play' || g.ph === 'q'));
}
let panelKey = '',
  tab = 0;
function render() {
  if (!g) return;
  const ph = g.ph;
  if (ph === 'lobby') {
    show('lobby');
    lobby();
  } else if (ph === 'play') {
    if (crewIx(pid) < 0) {
      show('lobby');
      lobby();
      $('#lobT').textContent = 'This crew is already playing. Wait for the next round.';
      return;
    }
    show('play');
    play();
  } else if (ph === 'q') {
    show('qscr');
    qscr();
  } else if (ph === 'over') {
    show('over');
    over();
  }
  hud();
  chaosUI();
}
function hud() {
  if (!g || g.ph === 'lobby') return;
  const lead = g.pl.find(p => p.id === g.lead);
  $('#sL').textContent = `Season ${g.q}`;
  $('#cL').textContent = lead ? `Chief: ${lead.id === pid ? 'you' : lead.n}` : '';
  $('#vL').textContent = fmt(g.val);
  $('#iceB i').style.width = g.run * 10 + '%';
  $('#iceB').classList.toggle('low', g.run <= 3);
  $('#prgB i').style.width = Math.min(100, (g.prog / Math.max(1, g.tgt)) * 100) + '%';
  $('#pL').textContent = `${g.prog}/${g.tgt}`;
}
function lobby() {
  $('#cCode').textContent = code ? code.slice(3) : '';
  $('#crewL').innerHTML = g.pl
    .map(
      (p, k) =>
        `<div class="mate" style="--c:${ROLES[k].c}"><b>${esc(p.n)}${p.id === pid ? ' (you)' : ''}</b><small>${ROLES[k].n} · ${ROLES[k].b}</small></div>`,
    )
    .join('');
  const n = g.pl.length;
  $('#bStart').hidden = !isHost();
  $('#bStart').disabled = n < 2;
  $('#lobT').textContent = isHost()
    ? n < 2
      ? 'Need at least 2 penguins. Up to 6 can play.'
      : `${n} penguins ready. Same room, sound on!`
    : 'Waiting for the host to start…';
  $('#netL').textContent = net.connected() ? 'Live' : 'Connecting…';
}
function play() {
  const S = g.P[pid] || [],
    k = crewIx(pid),
    R = solo ? { n: 'Solo founder', b: 'Every station', c: '#f2b61f' } : ROLES[k];
  document.documentElement.style.setProperty('--rc', R.c);
  $('#roleL').innerHTML = `${esc(R.n)} <small>${esc(R.b)}</small>`;
  const key = S.map(s => s.c.map(c => c.i).join()).join('|') + tab;
  if (key !== panelKey) {
    panelKey = key;
    $('#tabs').innerHTML = S.map((s, i) => `<button class="${i === tab ? 'on' : ''}" data-tab="${i}">${esc(s.n)}</button>`).join('');
    $('#panel').innerHTML = S[tab] ? stationHTML(S[tab]) : '';
  }
  if (S[tab]) sync($('#panel'), S[tab], me, g.E && g.E.k === 'skua' && g.E.t === pid ? g.E.c : null);
  const M = g.M,
    lead = M && M.lead === pid;
  $('#mis').hidden = !lead;
  $('#ord').hidden = !!lead;
  $('#heads').hidden = !(M && !lead);
  if (lead) {
    $('#misT').textContent = M.m;
    $('#misL').innerHTML = M.reqs
      .map(r => `<li class="${r.d ? 'done' : ''}" style="--c:${ROLES[r.r]?.c || '#fff'}"><b>${esc(g.pl[r.r]?.n || '')}</b> ${esc(r.x)}</li>`)
      .join('');
  }
}
function qscr() {
  const nx = g.pl[g.q % Math.max(1, g.pl.length)];
  $('#qT').textContent = `Season ${g.q} done!`;
  $('#qP').textContent = `The ice grew back a little. ${solo ? '' : `Next Station Chief: ${nx?.id === pid ? 'you' : nx?.n || ''}.`}`;
  $('#qS').innerHTML =
    `<div><small>Valuation</small><b>${fmt(g.val)}</b></div><div><small>Ice sheet</small><b>${g.run}/10</b></div><div><small>Orders done</small><b>${g.ok}</b></div><div><small>Missed</small><b>${g.miss}</b></div>`;
}
let paidFor = '',
  bestWas = 0; // before this game, so matching it is not beating it
function over() {
  const q = Math.max(0, g.q - 1),
    best = Math.max(q, +ls('cc-best') || 0);
  $('#oT').textContent = g.pl.length ? 'The station sank' : 'The crew left';
  $('#oP').textContent = q ? `Your crew ran Floe Station for ${q} season${q > 1 ? 's' : ''}.` : 'The station sank in its first season. Shout louder!';
  $('#oS').innerHTML =
    `<div><small>Valuation</small><b>${fmt(g.val)}</b></div><div><small>Seasons</small><b>${q}</b></div><div><small>Orders done</small><b>${g.ok}</b></div><div><small>Best ever</small><b>${best}</b></div>`;
  if (paidFor !== g.ok + ':' + g.val && g.pl.length) {
    paidFor = g.ok + ':' + g.val;
    const n = 10 + q * 8 + Math.min(40, g.ok),
      news = Shelf.finish({ game: 'crew', won: q >= 3 || q > bestWas, friends: g.pl.length > 1, fish: n });
    $('#oF').textContent = [`+${n} fish. You have ${Shelf.fish()}.`, ...news].join('\n');
  }
  $('#bAgain').hidden = !isHost();
}
let flT;
function flash(k) {
  const o = $('#ord');
  o.classList.remove('ok', 'miss');
  void o.offsetWidth;
  o.classList.add(k);
  clearTimeout(flT);
  flT = setTimeout(() => o.classList.remove(k), 400);
}
let tT;
function toast(s) {
  const t = $('#toast');
  t.textContent = s;
  t.classList.remove('on');
  void t.offsetWidth;
  t.classList.add('on');
  clearTimeout(tT);
  tT = setTimeout(() => t.classList.remove('on'), 2600);
}

// ---------- console input ----------
const tell = (kind, id) => {
  if (kind === 'set') beep(320 + Math.random() * 300, 0.04);
  else if (kind === 'tap') {
    beep(440, 0.06);
    buzz(12);
  } else if (kind === 'hold') beep(260, 0.05, 'triangle');
  else if (kind === 'crank') {
    if (Math.random() < 0.25) beep(180 + Math.random() * 60, 0.02);
    return;
  }
  if (!solo) pub();
  if (g?.P[pid]?.[tab]) sync($('#panel'), g.P[pid][tab], me, null);
};
bind($('#panel'), me, tell);
$('#tabs').addEventListener('pointerdown', e => {
  const b = e.target.closest('[data-tab]');
  if (!b) return;
  tab = +b.dataset.tab;
  beep(600, 0.03, 'triangle');
  render();
});
{
  let sx = null;
  const p = $('#panel');
  p.addEventListener(
    'touchstart',
    e => {
      sx = e.target.closest('[data-lev],[data-crank],[data-hold]') ? null : e.touches[0].clientX;
    },
    { passive: true },
  );
  p.addEventListener('touchend', e => {
    if (sx === null || !g?.P[pid]) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 70) {
      const n = g.P[pid].length;
      tab = (tab + (dx < 0 ? 1 : n - 1)) % n;
      beep(600, 0.03, 'triangle');
      render();
    }
    sx = null;
  });
}

// ---------- chaos on screen ----------
let frostOn = false,
  rub = 0;
function chaosUI() {
  const E = g && g.ph === 'play' ? g.E : null;
  $('#orca').hidden = !(E && E.k === 'orca');
  if (E && E.k === 'orca') {
    const mine = inputOf(pid).h - (E.b[pid] ?? 0) >= 1,
      left = g.pl.filter(p => inputOf(p.id).h - (E.b[p.id] ?? 0) < 1).length;
    $('#hud2').classList.toggle('done', mine);
    $('#hud2').textContent = mine ? 'HUDDLED' : 'HUDDLE';
    $('#orcaN').textContent = isHost() || solo ? `${left} still to huddle` : 'Everyone has to tap!';
  }
  const seal = !!E && E.k === 'seal';
  if (seal && $('#seal').hidden) {
    $('#seal').hidden = false;
    moveSeal();
  }
  if (!seal) $('#seal').hidden = true;
  document.body.classList.toggle('quake', seal);
}
function moveSeal() {
  const b = $('#sealB');
  b.style.left = 20 + Math.random() * (innerWidth - 150) + 'px';
  b.style.top = innerHeight * 0.45 + Math.random() * (innerHeight * 0.4) + 'px';
}
$('#sealB').addEventListener('pointerdown', e => {
  e.preventDefault();
  me.l++;
  beep(200 + (me.l % 5) * 60, 0.06);
  buzz(15);
  moveSeal();
  if (!solo) pub();
});
$('#hud2').addEventListener('pointerdown', e => {
  e.preventDefault();
  me.h++;
  beep(700, 0.1);
  buzz(30);
  if (!solo) pub();
  render();
});
function startFrost() {
  frostOn = true;
  rub = 0;
  const cv = $('#frost'),
    d = Math.min(2, devicePixelRatio || 1);
  cv.width = innerWidth * d;
  cv.height = innerHeight * d;
  const x = cv.getContext('2d');
  x.scale(d, d);
  x.fillStyle = 'rgba(240,248,252,.96)';
  x.fillRect(0, 0, innerWidth, innerHeight);
  for (let i = 0; i < 260; i++) {
    x.fillStyle = `rgba(255,255,255,${Math.random() * 0.9})`;
    x.beginPath();
    x.arc(Math.random() * innerWidth, Math.random() * innerHeight, 2 + Math.random() * 9, 0, 7);
    x.fill();
  }
  cv.hidden = false;
  $('#frostT').hidden = false;
}
function stopFrost() {
  frostOn = false;
  $('#frost').hidden = true;
  $('#frostT').hidden = true;
}
{
  const cv = $('#frost');
  let lx, ly;
  const go = e => {
    if (!frostOn) return;
    const x = cv.getContext('2d');
    x.globalCompositeOperation = 'destination-out';
    x.lineWidth = 70;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(lx ?? e.clientX, ly ?? e.clientY);
    x.lineTo(e.clientX, e.clientY);
    x.stroke();
    x.globalCompositeOperation = 'source-over';
    rub += Math.hypot(e.clientX - (lx ?? e.clientX), e.clientY - (ly ?? e.clientY));
    lx = e.clientX;
    ly = e.clientY;
    if (rub > innerWidth * 9) stopFrost();
  };
  cv.addEventListener('pointerdown', e => {
    lx = e.clientX;
    ly = e.clientY;
    go(e);
  });
  cv.addEventListener('pointermove', e => {
    if (e.buttons || e.pointerType === 'touch') go(e);
  });
  cv.addEventListener('pointerup', () => {
    lx = ly = undefined;
  });
}

// ---------- per frame ----------
let last = performance.now() / 1000;
const STILL = /[?&]still\b/.test(location.search); // test phones that never draw
function loop() {
  requestAnimationFrame(loop);
  const t = performance.now() / 1000,
    dt = Math.min(0.1, t - last);
  last = t;
  syncPens();
  pens.forEach((k, i) => {
    if (!k) return;
    k.look = [cp.x, cp.z];
    k.pose(t, dt);
  });
  if (!STILL) {
    tickBase(t, dt);
    beastTick(t, dt);
    camera(t, dt);
    frame(t, dt);
    tags();
  }
  timers();
}
function timers() {
  if (!g || g.ph !== 'play') return;
  const t = now();
  if (g.M && g.M.lead === pid) {
    const u = Math.max(0, (g.M.e - t) / g.M.d);
    $('#misB i').style.width = u * 100 + '%';
    return;
  }
  const I = g.I[pid],
    T0 = $('#ordT');
  if (!I) {
    T0.textContent = g.M ? 'Listen to the Chief!' : 'Stand by…';
    $('#tm i').style.width = '0';
    $('#ordS').textContent = '';
    return;
  }
  if (t < I.s) {
    T0.textContent = 'Get ready…';
    $('#ordS').textContent = 'Read your orders out loud';
    $('#tm i').style.width = '100%';
    return;
  }
  if (T0.dataset.k !== I.c + I.s) {
    T0.dataset.k = I.c + I.s;
    T0.textContent = I.x;
    beep(520, 0.04, 'triangle');
  }
  const at = I.o === pid ? (g.P[pid] || []).findIndex(s => s.c.some(c => c.i === I.c)) : -1;
  document.querySelectorAll('#tabs button').forEach((b, i) => b.classList.toggle('want', i === at && i !== tab));
  const who = I.o === pid ? (at < 0 || at === tab ? 'It’s right here!' : `It’s in your ${g.P[pid][at].n}`) : solo ? '' : 'Shout it! Someone else has this control';
  if ($('#ordS').textContent !== who) $('#ordS').textContent = who;
  const left = Math.max(0, (I.e - t) / I.d);
  $('#tm i').style.width = left * 100 + '%';
  $('#tm i').classList.toggle('low', left < 0.3);
}

// ---------- buttons ----------
const LET = 'BCDFGHJKLMNPQRSTVWXZ';
const reset = () => {
  for (const k of ['c', 't']) me[k] = {};
  me.h = me.l = 0;
};
function enterRoom(c) {
  code = 'cc-' + c;
  solo = false;
  g = null;
  lastNow = 0;
  panelKey = '';
  reset();
  show('lobby');
  $('#cCode').textContent = c;
  $('#crewL').innerHTML = '';
  $('#lobT').textContent = 'Finding the crew…';
  $('#bStart').hidden = true;
  pub();
}
const named = f => () =>
  Shelf.askName(() => {
    const n = $('#nick');
    if (n && !n.value) n.value = Shelf.get('lf-nick');
    f();
  });
$('#bNew').onclick = named(() => {
  const c = Array.from({ length: 4 }, () => pick([...LET])).join('');
  enterRoom(c);
  newGame();
  g.pl = [entry(pid, nick(), fit)];
  pub();
  onState();
});
$('#bJoin').onclick = () => {
  const c = $('#inCode')
    .value.toUpperCase()
    .replace(/[^A-Z]/g, '');
  if (c.length !== 4) {
    toast('Enter the 4-letter crew code');
    return;
  }
  enterRoom(c);
};
$('#inCode').addEventListener('keydown', e => {
  if (e.key === 'Enter') $('#bJoin').click();
});
$('#bSolo').onclick = () => {
  solo = true;
  code = null;
  panelKey = '';
  reset();
  newGame();
  g.pl = [entry(pid, nick(), fit)];
  g.pl[0].r = 0;
  g.run = 10;
  startSeason(1);
  onState();
};
$('#bStart').onclick = () => {
  if (!isHost() || g.pl.length < 2) return;
  g.pl.forEach((p, k) => (p.r = k));
  g.run = 10;
  g.ok = g.miss = g.val = 0;
  startSeason(1);
  g.now = Date.now();
  pub();
  onState();
};
$('#bAgain').onclick = () => {
  if (!isHost()) return;
  panelKey = '';
  g.run = 10;
  g.ok = g.miss = g.val = 0;
  if (solo) {
    startSeason(1);
    onState();
    return;
  }
  g.ph = 'lobby';
  g.q = 0;
  g.now = Date.now();
  pub();
  onState();
};
const leave = () => {
  code = null;
  solo = false;
  g = null;
  stopFrost();
  setWeather(0);
  hideSeal();
  seen = { fx: {}, run: 10, q: 0, ph: '', E: '' };
  setIce(10, 1);
  net.publish({ pid, code: null, g: null, in: null });
  show('home');
};
$('#bLeave').onclick = leave;
$('#bHome').onclick = leave;
$('#bQuit').onclick = () => {
  const b = $('#bQuit');
  if (b.dataset.sure) {
    delete b.dataset.sure;
    b.textContent = 'Quit';
    leave();
    return;
  }
  b.dataset.sure = 1;
  b.textContent = 'Tap again';
  setTimeout(() => {
    delete b.dataset.sure;
    b.textContent = 'Quit';
  }, 2500);
};
$('#bBack').onclick = () => {
  location.href = './';
};
setInterval(() => {
  $('#netS').textContent = net.connected() ? `Playing as ${nick()}` : 'Connecting to the colony…';
  if (code && !solo && g && !isHost()) {
    const hp = hostPeer();
    if (!hp || net.age(hp.pid) > 15000) $('#lobT').textContent = 'Lost the host. Waiting for them to come back…';
  }
  if (g && g.ph === 'lobby') lobby();
}, 1000);
window.__where = () => ({ g: 'Colony Crew' });
window.__cc = {
  get g() {
    return g;
  },
  pid,
  me,
  act: (id, v, n) => {
    if (n) me.t[id] = (me.t[id] || 0) + n;
    else me.c[id] = v;
    tell('set', id);
  },
};

// ---------- start ----------
(async () => {
  const L = $('#load i');
  let k = 0;
  jobs.forEach(j =>
    j.then(
      () => {
        L.style.width = 10 + (50 * ++k) / jobs.length + '%';
      },
      () => {},
    ),
  );
  setGraphics('auto');
  buildBase();
  setIce(10, 1);
  syncPens();
  readyBeasts();
  await Promise.all(jobs).catch(() => {});
  await loadSkies();
  setIce(10, 1);
  if (!STILL)
    await prewarm([...warmMats()], v => {
      L.style.width = 60 + 40 * v + '%';
    }).catch(() => {});
  requestAnimationFrame(loop);
  $('#load').classList.add('out');
  setTimeout(() => ($('#load').hidden = true), 500);
  show('home');
})();
