import { because, choices, claim, discuss, reply, verdicts, regret, remember, W, whereabouts } from './bots.js';
var WIDE = 60,
  DEEP = 50,
  OX = 30,
  OZ = 25.5,
  ROOMS = [
    ['Bunkhouse', 4, 7, 10, 8.5, '#c98d5e'],
    ['Laundry', 4, 15.5, 10, 6.5, '#9fc3d6'],
    ['Radio loft', 18.5, 6.5, 10.5, 7, '#b57a45'],
    ['Gear room', 29, 6.5, 11, 7, '#a08fc0'],
    ['Egg nursery', 18.5, 13.5, 7.5, 9, '#e8a9ae'],
    ['Command room', 26, 13.5, 11.5, 9, '#b57a45'],
    ['Galley', 18.5, 22.5, 9, 7.5, '#e0b57e'],
    ['Boiler room', 27.5, 22.5, 10, 8.5, '#8d6a5d'],
    ['Lookout', 47, 6.5, 8.5, 8, '#d9b56a'],
    ['Fish shed', 44, 23.5, 11, 7.5, '#8fb3c7'],
    ['Ice cellar', 46.5, 31, 8.5, 6, '#a9dcef'],
    ['Dive lab', 16.5, 36, 11, 7, '#7dc0b8'],
    ['Sled garage', 40, 38.5, 11, 6.5, '#c39466'],
    ['Greenhouse', 4.5, 26, 8.5, 7, '#9dbb7c'],
    ['Crawlspace', 14, 9, 4.5, 3.5, '#6d5a4d', 1],
    ['Snack vault', 14.5, 24, 4, 4, '#6d5a4d', 1],
    ["Smuggler's nook", 37.5, 15, 5.5, 4, '#6d5a4d', 1],
    ['Ice cave', 27.5, 37, 6.5, 4, '#7fb9d6', 1],
  ].map(([t, e, i, r, a, n, s], o) => ({
    i: o,
    n: t,
    x: e - 30,
    z: i - 25.5,
    w: r,
    d: a,
    c: n,
    secret: !!s,
    cx: e + r / 2 - 30,
    cz: i + a / 2 - 25.5,
  })),
  YARD = 'snow yard',
  DOORW = 2.2,
  DOORS = [
    [9, 15.5, 0],
    [14, 18.7, 1],
    [14, 14, 1],
    [22, 13.5, 0],
    [29, 10, 1],
    [33, 13.5, 0],
    [40, 10, 1],
    [26, 18, 1],
    [21.5, 22.5, 0],
    [37.5, 21, 1],
    [32, 22.5, 0],
    [27.5, 26, 1],
    [37.5, 28, 1],
    [22.5, 30, 0],
    [47, 10.5, 1],
    [44, 27, 1],
    [50, 31, 0],
    [22, 36, 0],
    [40, 41.5, 1],
    [45, 38.5, 0],
    [13, 29.5, 1],
    [14, 10.75, 1, 14],
    [18.5, 10.75, 1, 14],
    [18.5, 26, 1, 15],
    [16.5, 28, 0, 15],
    [37.5, 17, 1, 16],
    [43, 17, 1, 16],
    [27.5, 39, 1, 17],
    [30.7, 37, 0, 17],
  ].map(([t, e, i, r], a) => ({
    i: a,
    x: t - 30,
    z: e - 25.5,
    v: !!i,
    of: r,
  })),
  PIPES = [
    ['steam', 6, 13.2],
    ['steam', 26.8, 11.6],
    ['steam', 30, 29.2],
    ['air', 38.2, 11.8],
    ['air', 53.7, 8.3],
    ['air', 53, 29],
    ['water', 6.2, 31.4],
    ['water', 18.2, 41.4],
    ['water', 49.2, 43.3],
  ].map(([t, e, i], r) => ({
    i: r,
    line: t,
    x: e - 30,
    z: i - 25.5,
  })),
  TABLE = {
    x: 1.7,
    z: -7.5,
    r: 1.45,
  },
  HERRING = {
    x: 1.7,
    z: -5.1,
  },
  LARDER = {
    x: -10,
    z: -1.3,
  },
  SITES = [
    ['egg', 20, 15.4],
    ['egg', 20, 18.2],
    ['egg', 20.4, 21],
    ['fish', 46, 25],
    ['fish', 51.5, 25],
    ['fire', 16.2, 33],
    ['fire', 41, 34],
    ['fire', 43.2, 9.5],
    ['fire', 12, 9],
    ['fire', 25.5, 41],
    ['glass', 50, 8.4],
    ['glass', 9, 27.8],
    ['glass', 23, 8],
    ['radio', 20.1, 12.3],
    ['sort', 53.6, 28.6],
    ['leak', 33.4, 29.6],
    ['socks', 6.2, 20.6],
    ['bolts', 48.6, 40.2],
    ['lab', 24.9, 37.6],
    ['scope', 53, 12.6],
    ['parcel', 37.6, 12],
  ].map(([t, e, i], r) => ({
    i: r,
    k: t,
    x: e - 30,
    z: i - 25.5,
  })),
  PROPS = [
    ['bunk', 6, 8.6, 1.1],
    ['bunk', 9.2, 8.6, 1.1],
    ['washer', 5.6, 17, 0.9],
    ['washer', 12.6, 16.7, 0.8],
    ['washer', 11.8, 20.7, 0.9],
    ['desk', 20.4, 7.7, 1.1],
    ['desk', 25.6, 7.7, 1.1],
    ['shelf', 32, 7.6, 1.1],
    ['shelf', 35, 7.6, 1.1],
    ['crate', 30.4, 12.2, 0.8],
    ['counter', 24, 24, 1.1],
    ['stove', 26.4, 23.7, 0.8],
    ['round', 23, 27.4, 1.1],
    ['boiler', 35.2, 24.7, 1.4],
    ['barrel', 28.7, 24, 0.6],
    ['crate', 36.3, 30, 0.8],

    ['crate', 48.2, 13.3, 0.8],
    ['crate', 45.3, 30, 0.8],
    ['barrel', 54, 24.6, 0.6],
    ['ice', 48, 35.6, 0.9],
    ['ice', 53.6, 34, 0.9],
    ['ice', 53.8, 36, 0.8],
    ['tank', 22.4, 41.3, 1.2],
    ['bench', 19, 37.4, 1],
    ['sled', 44, 43.2, 1.2],
    ['crate', 41.3, 44, 0.7],
    ['plant', 6, 27.4, 0.8],
    ['plant', 11.4, 31.8, 0.8],
    ['plant', 9, 32, 0.8],
    ['barrel', 16.2, 12, 0.4],
    ['crate', 15.4, 24.9, 0.7],
    ['barrel', 40.2, 18.5, 0.4],
    ['ice', 33, 40, 0.7],
    ['rock', 41.5, 20.8, 1.1],
    ['rock', 9.5, 37.5, 1.5],
    ['rock', 34.5, 34.3, 1.1],
    ['rock', 50, 19, 1.5],
    ['rock', 16.3, 16.6, 0.9],
    ['rock', 43.7, 14.2, 1],
    ['mast', 56, 18.5, 0.7],
    ['turbine', 6.5, 41.5, 0.7],
    ['rock', 35.8, 43.2, 1.2],
    ['crate', 15.5, 20.7, 0.8],
    ['barrel', 39.3, 25.2, 0.6],
  ].map(([t, e, i, r]) => [t, e - 30, i - 25.5, r]),
  SOLID = [
    [TABLE.x, TABLE.z, TABLE.r],
    ...PROPS.map(t => [t[1], t[2], t[3]]),
    ...PIPES.map(t => [t.x, t.z, 0.8]),
    ...SITES.map(t => [t.x, t.z, t.k === 'fish' ? 0.8 : 0.6]),
    [LARDER.x, LARDER.z, 0.7],
    [16.8, 18.4, 0.7], // the parcel shelf, DEPOT
  ],
  WALLS = [];
for (let t of ROOMS)
  for (let [e, i, r, a, n] of [
    [0, t.z, t.x, t.x + t.w, 'n'],
    [0, t.z + t.d, t.x, t.x + t.w, 's'],
    [1, t.x, t.z, t.z + t.d, 'w'],
    [1, t.x + t.w, t.z, t.z + t.d, 'e'],
  ]) {
    let s = r,
      o = DOORS.filter(l => +l.v === e && Math.abs((e ? l.x : l.z) - i) < 0.1 && (e ? l.z : l.x) > r && (e ? l.z : l.x) < a)
        .map(l => (e ? l.z : l.x))
        .sort((l, h) => l - h);
    for (let l of [...o, null]) {
      let h = l === null ? a : l - DOORW / 2;
      (h - s > 0.05 &&
        WALLS.push({
          room: t.i,
          side: n,
          s: e ? [i, s, i, h] : [s, i, h, i],
        }),
        (s = l === null ? a : l + DOORW / 2));
    }
  }
var doorSeg = t => (t.v ? [t.x, t.z - DOORW / 2, t.x, t.z + DOORW / 2] : [t.x - DOORW / 2, t.z, t.x + DOORW / 2, t.z]),
  roomOf = t => {
    for (let e of ROOMS) if (t.x > e.x && t.x < e.x + e.w && t.z > e.z && t.z < e.z + e.d) return e.i;
    return -1;
  },
  placeOf = t => {
    let e = roomOf(t);
    return e < 0 ? YARD : ROOMS[e].n;
  },
  shore = (t, e) => (Math.abs(t) / 30.5) ** 6 + (Math.abs(e) / 23) ** 6,
  nearestOn = (t, e, i) => {
    let r = i[2] - i[0],
      a = i[3] - i[1],
      n = Math.max(0, Math.min(1, ((t - i[0]) * r + (e - i[1]) * a) / (r * r + a * a)));
    return [i[0] + r * n, i[1] + a * n];
  };
function pushOut(t, e, i = 0.45) {
  let r = (a, n, s) => {
    let o = t.x - a,
      l = t.z - n;
    if (Math.abs(o) > s || Math.abs(l) > s) return;
    let h = Math.hypot(o, l) || 0.001;
    h < s && ((t.x = a + (o / h) * s), (t.z = n + (l / h) * s));
  };
  for (let a of WALLS) r(...nearestOn(t.x, t.z, a.s), i + 0.14);
  for (let a of e) r(...nearestOn(t.x, t.z, a), i + 0.14);
  for (let a of SOLID) r(a[0], a[1], a[2] + i);
  keepOnFloe(t);
}
function keepOnFloe(t) {
  for (let e = 0; e < 4; e++) {
    let i = shore(t.x, t.z) - 0.8;
    if (i < 1e-4) return;
    let r = (6 * (t.x / 30.5) ** 5) / 30.5,
      a = (6 * (t.z / 23) ** 5) / 23,
      n = r * r + a * a;
    ((t.x -= (i * r) / n), (t.z -= (i * a) / n));
  }
}
function roomy(t, e, i, r = 0.5) {
  let a = {
    x: t,
    z: e,
  };
  return (pushOut(a, i, r), Math.hypot(a.x - t, a.z - e) < 0.03);
}
function rayHit(t, e, i, r, a) {
  let n = 1,
    s = i - t,
    o = r - e;
  for (let l of a) {
    let h = l.s || l,
      c = h[2] - h[0],
      u = h[3] - h[1],
      f = s * u - o * c;
    if (Math.abs(f) < 1e-9) continue;
    let d = ((h[0] - t) * u - (h[1] - e) * c) / f,
      _ = ((h[0] - t) * o - (h[1] - e) * s) / f;
    d > 0.001 && d < n && _ >= -0.001 && _ <= 1.001 && (n = d);
  }
  return n;
}
var Yi = 0.5,
  li = 60 / Yi,
  ps = 50 / Yi,
  Ca = new Uint8Array(li * ps);
for (let t = 0; t < ps; t++)
  for (let e = 0; e < li; e++) {
    let i = e * Yi + 0.25 - 30,
      r = t * Yi + 0.25 - 25.5,
      a =
        shore(i, r) < 0.75 &&
        !WALLS.some(n => {
          let s = nearestOn(i, r, n.s);
          return Math.hypot(i - s[0], r - s[1]) < 0.6;
        }) &&
        !SOLID.some(n => Math.hypot(i - n[0], r - n[1]) < n[2] + 0.48);
    Ca[t * li + e] = a ? (DOORS.some(n => n.of && Math.hypot(...nearestOn(i, r, doorSeg(n)).map((s, o) => s - [i, r][o])) < 0.4) ? 2 : 1) : 0;
  }
{
  let t = new Uint8Array(li * ps),
    e = [(((HERRING.z + 25.5) / Yi) | 0) * li + (((HERRING.x + 30) / Yi) | 0)];
  for (t[e[0]] = 1; e.length;) {
    let i = e.pop();
    for (let r of [i - 1, i + 1, i - li, i + li]) Ca[r] && !t[r] && ((t[r] = 1), e.push(r));
  }
  for (let i = 0; i < Ca.length; i++) t[i] || (Ca[i] = 0);
}
var _g = t => {
    let e = 0,
      i = 1e9,
      r = ((t.x + 30) / Yi) | 0,
      a = ((t.z + 25.5) / Yi) | 0;
    for (let n = 0; n < 6 && i > 1e8; n++)
      for (let s = a - n; s <= a + n; s++)
        for (let o = r - n; o <= r + n; o++)
          if (o >= 0 && o < li && s >= 0 && s < ps && Ca[s * li + o] && rayHit(t.x, t.z, o * Yi + 0.25 - 30, s * Yi + 0.25 - 25.5, WALLS) === 1) {
            let l = Math.hypot(o * Yi + 0.25 - 30 - t.x, s * Yi + 0.25 - 25.5 - t.z);
            l < i && ((i = l), (e = s * li + o));
          }
    return e;
  },
  Cl = new Float64Array(li * ps),
  Il = new Int32Array(li * ps);
function route(t, e, i = null) {
  let r = _g(t),
    a = _g(e),
    n = a % li,
    s = (a / li) | 0,
    o = [];
  (Cl.fill(1e9), Il.fill(-1), (Cl[r] = 0));
  let l = (m, g) => {
      let x = o.push([m, g]) - 1;
      for (; x;) {
        let y = (x - 1) >> 1;
        if (o[y][0] <= o[x][0]) break;
        (([o[y], o[x]] = [o[x], o[y]]), (x = y));
      }
    },
    h = () => {
      let m = o[0],
        g = o.pop();
      if (o.length) {
        o[0] = g;
        let x = 0;
        for (;;) {
          let y = 2 * x + 1;
          if (y >= o.length || (y + 1 < o.length && o[y + 1][0] < o[y][0] && y++, o[x][0] <= o[y][0])) break;
          (([o[y], o[x]] = [o[x], o[y]]), (x = y));
        }
      }
      return m[1];
    },
    c = m => Ca[m] === 1 || (Ca[m] === 2 && i && !i.some(g => Math.hypot(g.x + 30 - (m % li) * Yi, g.z + 25.5 - ((m / li) | 0) * Yi) < 1.6));
  for (l(0, r); o.length;) {
    let m = h();
    if (m === a) break;
    let g = m % li,
      x = (m / li) | 0;
    for (let y = -1; y < 2; y++)
      for (let M = -1; M < 2; M++) {
        if (!M && !y) continue;
        let b = g + M,
          S = x + y,
          T = S * li + b;
        if (b < 0 || b >= li || S < 0 || S >= ps || !c(T) || (M && y && (!Ca[x * li + b] || !Ca[S * li + g]))) continue;
        let w = Cl[m] + (M && y ? 1.414 : 1);
        w < Cl[T] && ((Cl[T] = w), (Il[T] = m), l(w + Math.hypot(b - n, S - s), T));
      }
  }
  if (Il[a] < 0 && r !== a) return null;
  let u = m => ({
      x: (m % li) * Yi + 0.25 - 30,
      z: ((m / li) | 0) * Yi + 0.25 - 25.5,
      f: m,
    }),
    f = [
      roomy(e.x, e.z, [], 0.4) && shore(e.x, e.z) < 0.78
        ? {
            x: e.x,
            z: e.z,
          }
        : u(a),
    ],
    d = Il[a];
  for (; d !== -1 && d !== r;) (f.unshift(u(d)), (d = Il[d]));
  let _ = (m, g) => {
      let x = Math.ceil(Math.hypot(g.x - m.x, g.z - m.z) / 0.2);
      for (let y = 0; y <= x; y++)
        if (Ca[(((m.z + ((g.z - m.z) * y) / x + 25.5) / Yi) | 0) * li + (((m.x + ((g.x - m.x) * y) / x + 30) / Yi) | 0)] !== 1) return !1;
      return !0;
    },
    p = [],
    v = {
      x: t.x,
      z: t.z,
    };
  for (let m = 0; m < f.length;) {
    let g = m;
    for (let x = Math.min(f.length - 1, m + 24); x > m; x--)
      if (_(v, f[x])) {
        g = x;
        break;
      }
    (p.push((v = f[g])), (m = g + 1));
  }
  return p;
}
var SIGHT = 13,
  NIGHT = 330,
  EGGS = 31,
  WAIT = 24,
  REACH = 2.25,
  WALK = 3.9,
  PIPETIME = 10,
  PACES = [
    ['Slow', 0.75],
    ['Normal', 1],
    ['Fast', 1.3],
    ['Turbo', 1.65],
  ],
  CHORETEXT = {
    egg: 'Warm an egg',
    fish: 'Grab fish',
    fire: 'Stoke fire',
    glass: 'Aim mirror',
    radio: 'Tune radio',
    sort: 'Sort fish',
    leak: 'Patch leaks',
    socks: 'Match socks',
    bolts: 'Fix the sled',
    lab: 'Mix a potion',
    scope: 'Spot the whale',
    parcel: 'Take parcel',
  },
  FEET = ['webbed feet', 'boots', 'snowshoes', 'slippers'],
  BIRDS = [
    ['You', 2, 'beanie', '#f2b61f'],
    ['Pebble', 0, 'top', '#e8413c'],
    ['Biscuit', 1, 'trapper', '#2f7df0'],
    ['Waffles', 3, 'phones', '#1fb574'],
    ['Duchess', 4, 'bow', '#b25be8'],
    ['Gus', 5, 'chef', '#f27a2c'],
    ['Noodle', 7, 'party', '#2fcfe6'],
  ],
  rnd = (t = 1, e = 0) => e + Math.random() * (t - e),
  any = t => t[(Math.random() * t.length) | 0],
  dist = (t, e) => Math.hypot(t.x - e.x, t.z - e.z),
  whereIs = placeOf,
  alive = t => t.p.filter(e => !e.out),
  the = t => (t.startsWith('S') && t[1] === 'm' ? "the smuggler's nook" : 'the ' + t.toLowerCase()),
  emit = (t, e, i = {}) =>
    t.ev.push({
      k: e,
      ...i,
    }),
  aE = t => t.shut;
function sees(t, e, i, r = SIGHT) {
  r *= e.i === t.seal ? t.cfg.seeS : t.cfg.seeP;
  if (i.pipe || dist(e, i) > r) return !1;
  let a = roomOf(i);
  return a >= 0 && a !== roomOf(e) ? !1 : rayHit(e.x, e.z, i.x, i.z, WALLS) === 1 && rayHit(e.x, e.z, i.x, i.z, t.shut) === 1;
}
var skill = (t, e) => ((e.i === t.seal) != (t.seal === 0) ? (t.lvl ?? 1) : 1);
function newGame({ role: t = 'any', human: e = !0, ultra: i = !1, pace: r = 1, lvl: a = 1, cfg: C = {} } = {}) {
  const cfg = { ...DEFAULTS, ...C };
  let n = BIRDS.length,
    s = t === 'seal' ? 0 : t === 'penguin' ? 1 + ((Math.random() * (n - 1)) | 0) : (Math.random() * n) | 0,
    o = shuffled([0, 1, 2, 3, 0, 1, 2]),
    l = {};
  for (let c of DOORS) c.of && (l[c.of] ||= []).push(c.i);
  for (let c in l) l[c] = any(l[c]);
  let h = {
    ph: 'play',
    t: 0,
    eggs: 0,
    shown: 0,
    goal: 0,
    seal: s,
    ultra: i,
    pace: r,
    lvl: a,
    cfg,
    human: e,
    ev: [],
    prints: [],
    puddles: [],
    bodies: [],
    blow: 0,
    nextBlow: 70,
    rot: [],
    rotAt: -99,
    c: null,
    lastC: -5,
    shut: [],
    doors: DOORS.map(c => ({ ...c, o: 0, hold: 0, dead: !!c.of && l[c.of] !== c.i })),
    pipes: PIPES.map(c => ({ ...c, block: 0 })),
    sites: SITES.map((c, u) => ({ ...c, full: 0, lit: c.k === 'fire' ? 60 + ((u * 7) % 30) : 0 })),
    p: [],
  };
  h.p = BIRDS.map(([c, u, f, d], _) => ({
    i: _,
    n: c,
    ci: u,
    hat: f,
    c: d,
    feet: o[_],
    bot: !(e && !_),
    warm: 100,
    vx: 0,
    vz: 0,
    step: 0,
    bite: cfg.first,
    gap: 6,
    pipe: null,
    fake: 0,
    frozen: 0,
    thaw: 0,
    crate: 1,
    called: 0,
    sus: BIRDS.map(() => rnd(12)),
    log: [],
    knows: -1,
    list: makeList(cfg),
    x: 0,
    z: 0,
    yaw: 0,
  }));
  h.goal = h.p.filter(p => p.i !== s).reduce((q, p) => q + p.list.reduce((w, x) => w + worth(x.k), 0), 0);
  cfg.night ||= Math.max(240, 150 + (h.goal / (n - 1)) * 52); // the more there is to do, the later the sun
  gather(h);
  doorsTick(h, 1);
  return h;
}
function gather(t) {
  let e = alive(t);
  e.forEach((i, r) => {
    let a = ((r + 0.5) / e.length) * 6.283;
    (Object.assign(i, {
      x: TABLE.x + Math.sin(a) * 3,
      z: TABLE.z + Math.cos(a) * 2.7,
      yaw: a + Math.PI,
      goal: null,
      path: null,
      work: 0,
      carry: 0,
      pipe: null,
      frozen: 0,
      idle: rnd(1.5),
      vx: 0,
      vz: 0,
    }),
      (i.warm = Math.max(i.warm, 85)),
      pushOut(i, []));
  });
}
var isWarm = (t, e) => {
    let i = roomOf(e);
    return (i >= 0 && i !== 10 && i !== 17) || t.sites.some(r => r.lit > 0 && dist(e, r) < 4);
  },
  ready = (t, s, e) => !!e && (e.list.some(q => q.s === s.i && !q.done) || (s.k === 'fire' && s.lit <= 0 && !e.out));
function doorsTick(t, e) {
  let i = alive(t).filter(r => !r.pipe);
  t.shut = [];
  for (let r of t.doors) {
    r.hold -= e;
    let a = r.of
      ? (!r.dead && r.hold > 0) ||
        i.some(n => Math.hypot(n.x - r.x, n.z - r.z) < 1.7 && (roomOf(n) === r.of || (r.o > 0.5 && Math.hypot(n.x - r.x, n.z - r.z) < 0.9)))
      : i.some(n => Math.abs(n.x - r.x) < 1.7 && Math.abs(n.z - r.z) < 1.7);
    ((r.o = Math.max(0, Math.min(1, r.o + (a ? 5 : -4) * e))), r.o < 0.5 && t.shut.push(doorSeg(r)));
  }
}
function offer(t, e) {
  if (e.frozen || e.pipe) return null;
  if (!e.out) {
    let i = t.bodies.find(n => dist(n, e) < 2.3 && roomOf(n) === roomOf(e));
    if (i) return { k: 'squawk', b: i, t: 'Squawk!' };
  }
  if (e.carry) return dist(e, dropAt(e)) < 1.9 ? { k: 'drop', t: e.carry === 2 ? 'Drop parcel' : 'Drop fish' } : null;
  let r = t.sites.filter(n => dist(n, e) < 1.7 && ready(t, n, e)).sort((x, y) => dist(x, e) - dist(y, e))[0];
  if (r) return { k: 'chore', s: r, t: CHORETEXT[r.k] };
  if (e.out) return null;
  let a = t.doors.find(n => n.of && n.o < 0.2 && dist(n, e) < 1.5);
  return a
    ? { k: 'door', d: a, t: 'Push it' }
    : dist(e, TABLE) < 3.2 && e.called < t.cfg.calls
      ? { k: 'herring', t: 'Slap it!', wait: Math.max(0, t.cfg.callWait - (t.t - t.lastC)) }
      : null;
}
var pushDoor = (t, e) => {
    e.dead
      ? emit(t, 'dud', e)
      : ((e.hold = 3.5),
        emit(t, 'secret', {
          x: e.x,
          z: e.z,
        }));
  },
  pipeNear = (t, e) => (e.out || e.pipe || e.frozen ? null : t.pipes.find(i => dist(e, i) < 1.8));
function plugPipe(t, e) {
  let i = pipeNear(t, e);
  !i || !e.crate || i.block > 0 || ((e.crate = 0), (i.block = 70), emit(t, 'plug', i));
}
var prey = (t, e) =>
    e.i === t.seal && !e.out && !e.pipe && e.bite <= 0
      ? alive(t)
          .filter(i => i !== e && dist(e, i) < REACHES[t.cfg.reach] && sees(t, e, i))
          .sort((i, r) => dist(e, i) - dist(e, r))[0]
      : null,
  spoil = (t, e) => {
    if (t.t - t.rotAt > 24 && (!e.bot || Math.random() < 0.45)) {
      t.rotAt = t.t;
      t.rot.push(t.t + rnd(22, 9));
    }
    if (e.list.every(q => q.done)) e.list = makeList(t.cfg);
  },
  hatch = (t, e) => {
    ((t.eggs = Math.min(EGGS, t.eggs + 1)),
      emit(t, 'egg', {
        p: e.i,
      }));
  };
function doChore(t, e, i) {
  const q = e.list.find(x => x.s === i.i && !x.done);
  if (i.k === 'fire') i.lit = 90;
  if (!q) return;
  if (i.k === 'fish' || i.k === 'parcel') {
    e.carry = i.k === 'fish' ? 1 : 2;
    e.load = q;
    i.full = 6;
    return;
  }
  finish(t, e, q);
}
function dropLoad(t, e) {
  const q = e.load;
  e.carry = 0;
  e.load = null;
  finish(t, e, q);
}
function makeSpace(t, e, i) {
  let r = roomOf(i),
    a = (l, h, c) =>
      roomy(l, h, t.shut, c) &&
      roomOf({
        x: l,
        z: h,
      }) === r,
    n = null,
    s = 1e9,
    o = Math.atan2(e.x - i.x, e.z - i.z);
  for (let l = 0; l < 2.6; l += 0.25)
    for (let h = 0; h < (l ? 12 : 1); h++) {
      let c = i.x + Math.sin(h * 0.5236) * l,
        u = i.z + Math.cos(h * 0.5236) * l;
      if (!(!a(c, u, 0.8) || rayHit(i.x, i.z, c, u, WALLS) < 1)) {
        for (let f = 0; f < 12; f++) {
          let d = o + f * 0.5236,
            _ = c + Math.sin(d) * 1.75,
            p = u + Math.cos(d) * 1.75,
            v = l * 3 + Math.hypot(_ - e.x, p - e.z);
          v < s && a(_, p, 0.55) && rayHit(c, u, _, p, WALLS) === 1 && ((s = v), (n = [c, u, _, p]));
        }
        if (n && s < l * 3 + 1) break;
      }
    }
  n && ([i.x, i.z, e.x, e.z] = n);
}
var BITETIME = 1.9;
function chomp(t, e, i) {
  (makeSpace(t, e, i), (e.vx = e.vz = i.vx = i.vz = 0));
  for (let h of alive(t)) h !== e && h !== i && sees(t, h, e, [6, 10, 12][skill(t, h)]) && ((h.knows = e.i), (h.sus[e.i] = Math.max(h.sus[e.i], 80)));
  let r = roomOf(i),
    a = t.pipes.some(h => dist(h, i) < 3.4),
    n = r === 10 || r === 17,
    s = Math.random(),
    o = t.ultra
      ? r === 7
        ? 'cooked'
        : n || (r < 0 && s < 0.6)
          ? 'shatter'
          : a && s < 0.75
            ? 'yanked'
            : 'bones'
      : r < 0
        ? s < 0.5
          ? 'snowman'
          : 'snowball'
        : r === 1 || s < 0.3
          ? 'spin'
          : 'barrel',
    l = Math.random();
  (r >= 0 || l > 0.45 ? l < 0.3 && r !== 1 && r !== 7 && (o = 'pancake') : (o = l < 0.28 ? 'yeet' : 'pancake'),
    (i.out = 'eaten'),
    (i.carry = 0),
    (i.pipe = null),
    (e.bite = t.cfg.wait * (e.bot ? [1.4, 1, 0.8][skill(t, e)] : 1)),
    (e.show = BITETIME),
    (e.work = 0),
    (e.yaw = Math.atan2(i.x - e.x, i.z - e.z)),
    t.bodies.push({
      x: i.x,
      z: i.z,
      i: i.i,
      t: t.t,
      kind: o,
      wit: witness(t),
    }),
    emit(t, 'chomp', {
      a: e.i,
      v: i.i,
      x: i.x,
      z: i.z,
      kind: o,
    }));
}
var otherPipes = (t, e) => (e.pipe ? t.pipes.filter(i => i.i !== e.pipe.at) : []),
  seenAtPipe = (t, e) => {
    for (let i of alive(t)) i !== e && sees(t, i, e, [6, 11, 13][skill(t, i)]) && ((i.knows = e.i), (i.sus[e.i] = Math.max(i.sus[e.i], 80)));
  };
function enterPipe(t, e) {
  let i = pipeNear(t, e);
  return e.i !== t.seal || !i || i.block > 0 || e.gap > 0
    ? !1
    : (seenAtPipe(t, e),
      emit(t, 'pipe', {
        p: e.i,
        x: i.x,
        z: i.z,
      }),
      (e.pipe = {
        at: i.i,
        left: e.bot ? PIPETIME : 1e9,
        go: 0,
      }),
      (e.x = i.x),
      (e.z = i.z),
      (e.vx = e.vz = 0),
      (e.carry = 0),
      !0);
}
function movePipe(t, e, i) {
  let r = t.pipes[i];
  return !e.pipe || e.pipe.go > 0 || r.block > 0 || i === e.pipe.at
    ? !1
    : (emit(t, 'rattle', {
        x: e.x,
        z: e.z,
        x2: r.x,
        z2: r.z,
      }),
      (e.pipe.at = i),
      (e.pipe.go = e.pipe.all = e.bot ? 0.6 + Math.hypot(r.x - e.x, r.z - e.z) / 16 : 0.16),
      (e.pipe.left = Math.max(e.pipe.left, e.pipe.go + 2)),
      (e.x = r.x),
      (e.z = r.z),
      !0);
}
function popSpot(t, e, i) {
  let r = Math.atan2(e.vx || 0, e.vz || 1);
  for (let a of [1.45, 1.6, 1.3])
    for (let n = 0; n < 16; n++) {
      let s = r + (n % 2 ? 1 : -1) * Math.ceil(n / 2) * 0.3927,
        o = i.x + Math.sin(s) * a,
        l = i.z + Math.cos(s) * a;
      if (
        roomy(o, l, t.shut, 0.5) &&
        roomOf({
          x: o,
          z: l,
        }) === roomOf(i) &&
        rayHit(i.x, i.z, o, l, WALLS) === 1
      )
        return ((e.x = o), (e.z = l), (e.yaw = s));
    }
  ((e.x = i.x), (e.z = i.z + 1.4), pushOut(e, t.shut));
}
var PIPELINKS = (() => {
  let t = PIPES.map(() => new Set());
  return (
    PIPES.forEach(e => {
      let i = [];
      for (let r of PIPES.filter(a => a !== e).sort((a, n) => dist(a, e) - dist(n, e))) {
        let a = Math.atan2(r.x - e.x, r.z - e.z);
        i.length < 3 && i.every(n => Math.abs(Math.atan2(Math.sin(a - n), Math.cos(a - n))) > 1) && (i.push(a), t[e.i].add(r.i), t[r.i].add(e.i));
      }
    }),
    t
  );
})();
function leavePipe(t, e) {
  if (!e.pipe || e.pipe.go > 0) return;
  let i = t.pipes[e.pipe.at];
  ((i.block = 0),
    (e.pipe = null),
    (e.gap = e.bot ? 20 : 0.6),
    popSpot(t, e, i),
    t.puddles.push({
      x: i.x,
      z: i.z + 1.1,
      t: t.t,
    }),
    seenAtPipe(t, e),
    emit(t, 'popout', {
      p: e.i,
      x: i.x,
      z: i.z,
    }));
}
function gust(t, e) {
  if (e.gap > 0) return;
  e.gap = 9;
  let i = 0;
  for (let r of t.prints) dist(r, e) < 7 && ((r.t = t.t), i++);
  emit(t, 'gust', {
    x: e.x,
    z: e.z,
    n: i,
  });
}
function walk(t, e, i, r, a) {
  let n = Math.hypot(i, r);
  n > 1 && ((i /= n), (r /= n));
  let s = PACES[t.pace][1] * (e.out ? 8 : (e.carry ? WALK * 0.82 : WALK) * (e.warm < 25 ? 0.82 : 1)),
    o = Math.min(1, a * (!e.out && onPond(e) ? 1.3 : 11)),
    l = e.x,
    h = e.z;
  ((e.vx += (i * s - e.vx) * o), (e.vz += (r * s - e.vz) * o), (e.x += e.vx * a), (e.z += e.vz * a));
  let c = Math.hypot(e.vx, e.vz);
  if ((c > 0.5 && (e.yaw = Math.atan2(e.vx, e.vz)), e.out)) {
    ((e.x = Math.max(-29, Math.min(29, e.x))), (e.z = Math.max(-22, Math.min(22, e.z))));
    return;
  }
  pushOut(e, t.shut);
  {
    let u = e.x - l,
      f = e.z - h,
      d = e.x,
      _ = e.z;
    (pushOut(e, t.shut),
      (Math.hypot(e.x - d, e.z - _) > 0.02 || (c > 0.5 && u * e.vx + f * e.vz < -1e-4 && shore(l, h) > 0.7)) && ((e.x = l), (e.z = h)),
      (c = Math.min(c, Math.hypot(e.x - l, e.z - h) / Math.max(a, 1e-4))));
  }
  if (((e.step += c * a), e.step > 0.62 && ((e.step = 0), (e.side = !e.side), roomOf(e) < 0))) {
    let u = e.side ? 0.16 : -0.16;
    (t.prints.push({
      x: e.x + Math.cos(e.yaw) * u,
      z: e.z - Math.sin(e.yaw) * u,
      a: e.yaw,
      k: e.smear > 0 ? 4 : e.feet,
      t: t.t,
    }),
      t.prints.length > 700 && t.prints.shift());
  }
}
function botPlan(t, e) {
  let i = e.i === t.seal,
    r = t.doors.filter(h => h.dead),
    a = (h, c, u) => {
      if (((e.goal = { x: h.x + rnd(0.4, -0.4), z: h.z + rnd(0.5, 0), s: c }), h.k || c === 'drop')) {
        let f = rnd(6.28);
        e.goal.x = h.x + Math.sin(f) * 1.3;
        e.goal.z = h.z + Math.cos(f) * 1.3;
        rayHit(h.x, h.z, e.goal.x, e.goal.z, WALLS) < 1 && ((e.goal.x = h.x), (e.goal.z = h.z + (h.z > 18 ? -1.2 : 1.2)));
      }
      e.path = route(e, e.goal, u || ROOMS[roomOf(e)]?.secret ? r : null);
      e.stuck = 0;
      e.path || ((e.goal = null), (e.idle = 0.5));
    };
  if (!i && e.knows >= 0 && !t.p[e.knows].out && e.called < t.cfg.calls && t.t - t.lastC > t.cfg.callWait) return a(HERRING, 'herring');
  if (e.carry) return a(dropAt(e), 'drop');
  let n = !i && alive(t).find(h => h.frozen && sees(t, e, h, 20));
  if (n) return a(n, 'thaw');
  if (e.warm < 40) {
    let h = ROOMS.filter(c => !c.secret && c.i !== 10).sort((c, u) => Math.hypot(c.cx - e.x, c.cz - e.z) - Math.hypot(u.cx - e.x, u.cz - e.z))[0];
    return a({ x: h.cx, z: h.cz }, 'warm');
  }
  let s = Math.random();
  if (s < 0.04) {
    let h = any(ROOMS.slice(14));
    return a({ x: h.cx, z: h.cz }, 'hide', !0);
  }
  let o = t.sites.filter(h => ready(t, h, e));
  if (s < 0.12 || !o.length) {
    // nothing left to do: keep somebody company, or wander about
    const mate = !i && Math.random() < 0.6 && alive(t).filter(h => h !== e && sees(t, e, h, 20) && e.sus[h.i] < 25)[0];
    let h = mate || any(ROOMS.slice(0, 14));
    return a({ x: h.cx ?? h.x, z: h.cz ?? h.z }, 'wander');
  }
  o.sort((h, c) => dist(e, h) - dist(e, c));
  let l = o[(Math.random() * Math.random() * o.length) | 0];
  a(l, l);
}
function botTick(t, e, i) {
  let r = e.i === t.seal;
  if (e.pipe) {
    if (((e.pipe.wait = (e.pipe.wait ?? rnd(1.6, 0.6)) - i), e.pipe.wait < 0 && e.pipe.go <= 0))
      if (e.pipe.moved)
        alive(t).some(o => o !== e && dist(o, e) < 8 && roomOf(o) === roomOf(e)) ? (e.pipe.wait = 0.5) : (leavePipe(t, e), (e.goal = null));
      else {
        e.pipe.moved = 1;
        let o = any(
          otherPipes(t, e)
            .filter(l => l.block <= 0 && !alive(t).some(h => h !== e && dist(h, l) < 9))
            .concat(otherPipes(t, e).slice(0, 1)),
        );
        (movePipe(t, e, o.i), (e.pipe.wait = e.pipe.go + rnd(1, 0.2)));
      }
    return;
  }
  if (r) {
    if (e.bite <= 0 && (e.look = (e.look || 0) - i) < 0) {
      e.look = [1.3, 0.3, 0.12][skill(t, e)];
      let o = alive(t)
        .filter(
          l =>
            l !== e && sees(t, e, l, [7, 10, 13][skill(t, e)]) && !alive(t).some(h => h !== e && h !== l && (sees(t, h, l, W.bold) || sees(t, h, e, W.bold))),
        )
        .sort((l, h) => dist(e, l) - dist(e, h))[0];
      o
        ? ((e.goal = {
            x: o.x,
            z: o.z,
            s: 'hunt',
            v: o,
          }),
          (e.path = route(
            e,
            o,
            t.doors.filter(l => l.dead),
          )),
          (e.work = 0))
        : e.goal?.s === 'hunt' && (e.goal = null);
    }
    if (e.goal?.s === 'hunt') {
      let o = prey(t, e);
      if (o && o === e.goal.v) {
        (chomp(t, e, o), (e.goal = null));
        // a cool one stays, waits a moment, and is the first to scream
        if (Math.random() < W.scream * [0.08, 0.2, 0.28][skill(t, e)]) return void (e.stay = rnd(BITETIME + 5, BITETIME + 2));
        let l = t.pipes.filter(h => dist(e, h) < 7 && h.block <= 0 && e.gap <= 0).sort((h, c) => dist(e, h) - dist(e, c))[0];
        l &&
          ((e.goal = {
            x: l.x,
            z: l.z + 1.1,
            s: 'pipe',
          }),
          (e.path = route(e, e.goal)));
        return;
      }
    }
    !isWarm(t, e) && Math.random() < i * 0.06 && (e.fake = 3);
  }
  if (e.stay > 0) {
    e.stay -= i;
    const o = t.bodies.at(-1);
    if (e.stay <= 0 && o && dist(o, e) < 12) return ((e.stay = 0), council(t, e, o));
    return walk(t, e, 0, 0, i);
  }
  let a = t.bodies.find(
    o =>
      t.t - o.t > BITETIME &&
      dist(e, o) < 8 &&
      roomOf(o) === roomOf(e) &&
      sees(t, e, {
        x: o.x,
        z: o.z,
      }),
  );
  if (a && e.goal?.s !== 'pipe' && (!r || (t.t - a.t > 14 && Math.random() < i * 0.1))) {
    if (((e.shock = (e.shock || 0) + i), e.shock > 0.7)) return ((e.shock = 0), council(t, e, a));
  } else e.shock = 0;
  if (e.work > 0)
    return (
      (e.work -= i),
      e.work <= 0 && e.goal && (ready(t, e.goal.s, e) && doChore(t, e, e.goal.s), (e.goal = null), (e.idle = rnd(6, 1.5))),
      walk(t, e, 0, 0, i)
    );
  if (e.idle > 0) return ((e.idle -= i), walk(t, e, 0, 0, i));
  if ((e.goal || botPlan(t, e), !e.goal)) return walk(t, e, 0, 0, i);
  let n = e.path?.[0];
  if (n) {
    let o = dist(e, n);
    o < (e.path.length > 1 ? 0.55 : 0.35) && e.path.shift();
    let l = t.doors.find(h => h.of && !h.dead && dist(h, e) < 1.5 && h.hold < 1 && e.path.some((c, u) => u < 7 && dist(c, h) < 0.8));
    return (
      l && (l.hold = 3),
      (e.chk = (e.chk || 0) + i) > 0.5 &&
        ((e.stuck = Math.hypot(e.x - (e.wasX ?? 99), e.z - (e.wasZ ?? 99)) < 0.35 ? 1 : 0), (e.chk = 0), (e.wasX = e.x), (e.wasZ = e.z)),
      e.stuck > 0.5 && ((e.goal = null), (e.stuck = 0), (e.idle = rnd(0.6, 0.2))),
      walk(t, e, (n.x - e.x) / (o || 1), (n.z - e.z) / (o || 1), i)
    );
  }
  let s = e.goal.s;
  (walk(t, e, 0, 0, i),
    s?.k
      ? ready(t, s, e)
        ? ((e.work = s.k === 'fish' || s.k === 'parcel' ? 1.2 : s.k === 'lab' ? rnd(18, 12) : rnd(12, 7)), (e.yaw = Math.atan2(s.x - e.x, s.z - e.z)))
        : ((e.goal = null), (e.idle = rnd(1)))
      : s === 'drop'
        ? (dropLoad(t, e), (e.goal = null), (e.idle = rnd(6, 1.5)))
        : s === 'herring'
          ? council(t, e, null)
          : s === 'pipe'
            ? (enterPipe(t, e), (e.goal = null))
            : s === 'warm'
              ? e.warm > 90 && (e.goal = null)
              : ((e.goal = null), (e.idle = s === 'hide' ? rnd(6, 3) : rnd(2.5, 0.6))));
}
function step(t, e, i = {}) {
  if (t.ph !== 'play') return;
  ((t.t += e),
    (t.blow = Math.max(0, t.blow - e)),
    t.t > t.nextBlow && ((t.blow = 16), (t.nextBlow = t.t + rnd(85, 65)), emit(t, 'blow')),
    doorsTick(t, e));
  for (let n of t.sites) ((n.full -= e), n.lit > 0 && (n.lit -= e * (t.blow ? 1.5 : 1)));
  for (let n of t.pipes) n.block -= e;
  t.rot = t.rot.filter(n => {
    if (t.t < n) return !0;
    // a finished chore comes undone, for somebody still on their feet if there is one
    const L = t.p.filter(p => p.i !== t.seal && p.list.some(q => q.done)),
      p = any(L.filter(p => !p.out).length ? L.filter(p => !p.out) : L);
    if (p) {
      const q = any(p.list.filter(q => q.done));
      q.done = 0;
      t.eggs = Math.max(0, t.eggs - worth(q.k));
      if (t.cfg.counter === 0) t.shown = t.eggs;
      emit(t, 'rot', { p: p.i, c: q.k });
    }
    return !1;
  });
  let r = t.blow ? 22 : 50;
  ((t.prints = t.prints.filter(n => t.t - n.t < r)), (t.puddles = t.puddles.filter(n => t.t - n.t < 14)));
  let a = alive(t);
  for (let n of t.p) {
    if (
      ((n.bite -= e),
      (n.gap -= e),
      (n.fake -= e),
      (n.show = (n.show || 0) - e),
      (n.smear = (n.smear || 0) - e),
      n.pipe && ((n.pipe.go -= e), (n.pipe.left -= e) <= 0 && ((n.pipe.go = 0), leavePipe(t, n))),
      !n.out)
    ) {
      let s = a.some(l => l !== n && !l.out && !l.pipe && !l.frozen && dist(n, l) < 2.6),
        o = isWarm(t, n);
      if (
        (n.i !== t.seal &&
          ((n.warm = Math.max(0, Math.min(100, n.warm + e * (o ? 14 : s ? 4 : t.blow ? -3.4 : -2.2)))),
          !n.warm &&
            !n.frozen &&
            ((n.frozen = 1),
            (n.thaw = 0),
            (n.goal = null),
            (n.work = 0),
            emit(t, 'freeze', {
              p: n.i,
            })),
          n.frozen &&
            ((n.thaw = s ? n.thaw + e : 0),
            n.thaw > 2 &&
              ((n.frozen = 0),
              (n.warm = 55),
              emit(t, 'thaw', {
                p: n.i,
              })))),
        (n.memo = (n.memo ?? rnd(1)) - e),
        n.memo < 0)
      ) {
        n.memo = 0.8;
        remember(t, n);
        for (let l of a)
          l !== n &&
            !l.out &&
            sees(t, n, l) &&
            (n.log[l.i] = {
              t: t.t,
              at: whereIs(l),
            });
      }
    }
    if (n.frozen) {
      n.vx = n.vz = 0;
      continue;
    }
    if (n.show > 0) {
      n.vx = n.vz = 0;
      continue;
    }
    if (
      (n.bot ? (n.out ? ghostTick(t, n, e) : botTick(t, n, e)) : n.pipe || walk(t, n, i.busy ? 0 : i.x || 0, i.busy ? 0 : i.z || 0, e),
      t.ph !== 'play')
    )
      return;
  }
  checkEnd(t);
}
function checkEnd(t) {
  let e = alive(t).filter(r => r.i !== t.seal),
    i = (r, a) => {
      t.ph = 'over';
      t.won = r;
      t.why = a;
      t.shown = t.eggs;
      emit(t, 'over');
    };
  t.p[t.seal].out
    ? i('colony', 'The seal is adrift, still looking for the zipper.')
    : t.eggs >= t.goal
      ? i('colony', 'Every last egg hatched. The seal is on babysitting duty.')
      : e.length <= 1
        ? i('seal', 'There was nobody left to outvote it.')
        : t.t >= t.cfg.night && i('seal', 'Sunrise came and the nests were still cold.');
}
var LINES = {
    with: [
      '{a} was right next to me when it happened. Not guilty.',
      'I had eyes on {a} the whole time. It was not {a}.',
      "{a} was with me. We were judging everyone's hats.",
      'Cross {a} off the list. We were working side by side.',
      'I can vouch for {a}. I could smell their lunch.',
      "It can't be {a}. I was watching them struggle with a chore.",
    ],
    again: [
      'We heard you the first time.',
      'Saying it louder is not evidence.',
      'Got anything new? Tracks? A witness?',
      'You said that. What did you SEE?',
    ],
    tease: [
      'I heard {a} rummaging around. Just saying.',
      'Has anybody checked {a} for a zipper?',
      '{a} walks funny. Funnier than usual, I mean.',
      'I would never eat a friend. {a} might.',
      'Does {a} smell like herring to anyone else?',
      '{a} was very quiet today. Too quiet.',
      'Strange how {a} always turns up after the screaming.',
      '{a} asked me how penguins taste. As a joke, they said.',
    ],
    mine: [
      'I was in {w}, being a regular bird.',
      'I counted the eggs in {w}. All normal. Move along.',
      'I was in {w} with nobody, which is not suspicious.',
      '{W}. Doing penguin things.',
      '{W}, warming my flippers.',
      'I was in {w}. Alone, but innocently.',
      "Around {w}. Why? Who's asking?",
      "{W}. You can check. Actually, don't.",
      'I was in {w} when it happened.',
      "{W}, the whole time. Well, most of it.",
      'Me? {W}. Chores.',
    ],
    away: [
      '{a} was in {w} when it happened. I saw them.',
      "It wasn't {a}. They were over in {w}.",
      'Leave {a} out of it. I had them in sight, in {w}.',
      '{a} was in {w}. Unless there are two of them.',
      'I was looking right at {a}. In {w}. Nowhere near it.',
    ],
    feet: [
      'Those tracks are {f}. {a} has {f}.',
      '{F} by the body. Who has {f}? {a} has.',
      'I looked at the snow. {F}. Like the ones {a} has.',
      'The tracks say {f}. {a}, show us your feet.',
      '{F}, clear as day. {a} has some explaining to do.',
    ],
    report: [
      'I came in from {w}, and there was {a}. What was left.',
      'I was on my way from {w}. Then I found {a}. Then I screamed.',
      '{a} was just lying there. I had only come over from {w}.',
      'I was in {w} before that. I wish I had stayed.',
      'I found {a}. I touched nothing. I had been in {w}.',
    ],
    called: [
      'Sorry. It got very quiet, and I got scared.',
      'I heard something in a pipe, and I pressed the fish.',
      'Nobody is dead. I just want us to look at each other.',
      'I called this. I have no proof. I have a feeling.',
    ],
    calledFor: ['I called this because of {a}.', 'We need to talk about {a}.', 'I want everybody to look at {a}. Properly.', 'I pressed the fish. It is about {a}.'],
    askWhere: ['{a}, where were you?', 'You first, {a}. Where were you?', "Let's hear it, {a}. Where have you been?", '{a}? You have been quiet. Where were you?'],
    askYou: ['And you? Where were you?', 'What about you? Where have you been?', "We haven't heard from you. Where were you?", 'Your turn. Where were you?'],
    askNear: ['You were near {w}. Why?', 'What were you doing in {w}?', 'Somebody saw you by {w}. Well?'],
    askFeet: ['Those tracks are {f}. Yours?', 'You have {f}. Anything to say?', 'Explain the {f}, please.'],
    excuse: [
      'I meant after that.',
      'Did I say that? I meant before.',
      'All right, I moved about a bit. So did everybody.',
      'You must have missed me. I am quite short.',
      'I get the rooms mixed up. They all have fish in them.',
      '{a}, you were not even looking.',
      'I panicked. That is not a crime.',
    ],
    passing: ['I walked through {w}. That is all.', 'Yes, I was there. Everybody goes there.', 'I passed by. They were fine when I left.', 'I was in {w}, and then I left. Before.'],
    notMe: ['Not me. I was in {w}.', 'Wrong bird. I was in {w}.', "I wasn't in {v}. I was in {w}.", 'Look again. I was in {w}.', 'In {v}? No. {W}, the whole time.'],
    twin: ['So does {a}.', '{a} has {f} too. Ask {a}.', 'Lots of birds have {f}. {a} does.', 'Why me? {a} has {f} as well.'],
    ownFeet: ['I walk around. It is what feet are for.', 'Those could be from this morning.', 'Yes, I have {f}. I also have a reason to use them.'],
    counter: ['No. It was {a}. That is why {a} is pointing at me.', 'Me? I saw {a} do it!', '{a} is lying. Look at that face.', "It's {a}. It's always the one who shouts first."],
    swing: ["All right. I've changed my mind. {a}.", "I didn't want it to be {a}. But listen to it all.", 'Hm. When you put it like that, {a}.', 'I came in here trusting {a}. Not now.', 'That settles it for me. {a}.'],
    whyHeard: ['{b} saw {a} there. Good enough for me.', "I'm going by what {b} said about {a}.", 'If {b} is right about {a}, then we know.'],
    nearAt: [
      'I saw {a} in {w}, {t}.',
      '{a} was in {w}, {t}. I saw them.',
      '{a}. In {w}. It was {t}.',
      'It was {t}, and {a} was in {w}.',
      'I remember {a} in {w}, {t}.',
    ],
    quiet: ['No answer. Noted.', 'That was a long silence.', 'Nothing? Not even a squawk?'],
    huh: ['Because somebody is dead.', 'I ask everybody. Eventually.', 'That is not an answer.'],
    fair: ['Fair enough.', 'All right. For now.', 'Hm. I suppose so.'],
    meWas: ['I was in {w}.'],
    vote: ['{a}. A feeling.', "I'm going with {a}.", '{a}. Sorry.', '{a}. Something is off.', "My vote is {a}. Don't cry."],
    voteNear: ['{a}. I saw them in {w}.', '{a} was right there. I saw it.', '{a}. Wrong place, wrong time.'],
    voteFeet: ['{a}. The feet fit.', '{a}. Those tracks are {f}.', '{F}. So, {a}.'],
    voteLie: ["{a}. That story didn't add up.", "{a} wasn't in {w}. That's enough.", '{a}. I heard two stories from one beak.'],
    voteSaw: ['{a}! I saw the teeth!', '{a}. I know what I saw.', '{a}. Quickly, please.'],
    voteHeard: ['{a}. I believe {b}.', '{a}, going by what {b} saw.', "{a}. {b} wouldn't make that up."],
    voteSkip: ["Skip. I'm not sure.", 'Nobody. Not yet.', "I can't tell. Skip.", 'Skip. No proof.', "I won't throw out a friend on a guess.", 'Pass. I need a fish.'],
    whyNear: ['{a} was near the body. I saw it myself.', 'I keep coming back to {a}. I saw them in {w}, right before.', "{a}. Wrong place, wrong time. I was there."],
    whyFeet: ['{a} has {f}, and so did whoever did this.', 'The feet fit. {a}.', '{F}, that is all. {a} has {f}.'],
    whyLie: ["{a} said they were in {w}. They weren't.", "{a}'s story fell apart. That's enough for me.", 'Why would {a} lie about {w}?'],
    whyVote: ['Last time {a} had us throw out a friend.', '{a} was very sure last time. And very wrong.'],
    notHere: ["I was in {w}. You weren't.", 'Funny, I was in {w} and I never saw you.', "{W}? I was there. Nobody else was."],
    saw: [
      'I got a glimpse of fur, and {a} was standing right there.',
      'Something bit someone. I think it was {a}. It was quick!',
      '{a} did something no penguin does. I need a minute.',
      '{a} has whiskers. I know what I saw.',
      "It was {a}! I saw teeth. Penguins don't do teeth!",
      "I watched {a} unzip. I can't unsee it.",
      "I'm still shaking. It was {a}.",
      '{a} is not a bird. Please, somebody believe me.',
    ],
    near: [
      'I saw {a} around {w} earlier.',
      '{a} was hanging about {w} just before.',
      "Wasn't {a} in {w}? I'm fairly sure.",
      'Last I looked, {a} was heading for {w}.',
      "{a} and {w}. That's all I'm going to say.",
      "I waved at {a} by {w}. They didn't wave back.",
      'I saw {a} near {w}, licking their lips. Beak. Lips.',
      'Ask {a} what they were doing in {w}.',
    ],
    pass: [
      'I passed {a} at {w}.',
      '{a} and I crossed paths in {w}. Seemed normal.',
      '{a} was in {w}, minding their own beak.',
      'I can vouch for {a}, sort of. We were both in {w}.',
      '{a} held the door for me at {w}.',
      'Me and {a} were in {w}. Lovely chat about gravel.',
      'I bumped into {a} at {w}. We both apologised.',
      '{a} was in {w}. Humming.',
    ],
    hunch: [
      'I have a feeling about {a}.',
      'My gut says {a}. My gut also says lunch.',
      'I keep looking at {a}, and I keep not liking it.',
      "{a}. I can't prove it. But {a}.",
      "If it isn't {a}, I'll eat my hat.",
      'Something about {a} is off.',
      "I wouldn't share a bunk with {a} tonight.",
    ],
    idle: [
      'I saw a wall. Then another wall.',
      'I love being a penguin. Flippers. Waddling. All of it.',
      'I say we vote quickly and never speak of it.',
      "I was busy. Eggs don't sit on themselves.",
      'I only came in for the heating.',
      'I heard pipes. Could be plumbing. Could be teeth.',
      'I got lost. The station has too many corners.',
      'I dropped my fish and then I was sad for a while.',
      'I saw nothing, and I saw it very clearly.',
      'Is this going to take long? I left the stove on.',
      'I followed some footprints. They were mine.',
      "I've been outside. It's still cold.",
      'I was napping. Professionally.',
      'Who keeps moving the snowshoes?',
      'I counted us twice and got two different numbers.',
      'I thought this meeting was about the biscuits.',
    ],
    idleX: [
      'I was on the toilet. For ages. Ask anyone.',
      'I saw nothing, but my butt is frozen solid.',
      'Whoever it is, they also clogged the toilet.',
      'I ran so fast I peed a little.',
    ],
    deny: [
      'Me? I have a scarf and everything.',
      'Rude. I was in {w}.',
      'That is exactly what a seal would say.',
      'Check my feet. Regular feet.',
      'I was in {w}, and I resent this.',
      "Pull my face. Go on. It doesn't come off.",
      "I cried at the egg documentary. Seals don't cry.",
      'Based on what? My posture?',
      "I've known you all for years. Well, minutes.",
      'Wow. After I warmed your eggs.',
    ],
    agree: [
      "I'm with you. {a} it is.",
      'I had a feeling about {a}.',
      'Finally somebody says it. {a}.',
      'Yep. {a}. Get the floe ready.',
      '{a} has been on my list all day.',
    ],
    doubt: [
      '{a}? What did you actually see?',
      'Not sure about {a} yet.',
      "That's a big claim about {a}.",
      '{a} seems all right to me.',
      'I need more than that on {a}.',
      'Did you see it, or do you just not like {a}?',
    ],
    thanks: [
      'Thank you. Finally, some respect.',
      'See? Regular bird.',
      "I'll remember this. Kindly.",
      "You're my favourite now.",
      'Good. Can we go back to work?',
    ],
    still: ["I still don't trust {a}.", "Hmm. I'm keeping one eye on {a}.", 'You vouch for {a}? Bold.', "If {a} eats me, that's on you."],
    pick: ['If I had to pick? {a}.', "{a}. Don't ask me to explain.", "My money's on {a}.", 'All right, all right. {a}.', "I'd start with {a}."],
    noidea: [
      'Honestly, no idea.',
      "Could be anybody. Could be me. It isn't me.",
      "I've got nothing. Sorry.",
      'Ask me after a fish.',
      "I can't tell any of you apart.",
    ],
    back: ['{W}. {a} can back me up.', '{W}, with {a} right there.', 'I was in {w}. {a} saw me.', '{W}. Me and {a} both.'],
    alone: [
      'On my own. I know how that sounds.',
      'By myself, doing chores. Boring but true.',
      "Nobody saw me. That's the problem.",
    ],
    yes: ['True. I saw you in {w}.', 'That checks out. You were in {w}.', 'Yep, {w}. I was there too.'],
    no: ['Funny. I saw you in {w}.', 'Really? Because you were in {w}.', 'Odd. I remember you in {w}.'],
    who: ['Can anybody confirm that?', 'Says you. Anyone else?', 'Any witnesses?', 'Noted, with a raised eyebrow.'],
    skip: [
      'Fine by me. Waiting.',
      'Waiting is how you get eaten.',
      "Let's not throw out a friend by mistake.",
      "Skip it. I've got eggs to sit on.",
      "All right, but I'm sleeping with the light on.",
    ],
    pipes: [
      'I heard rattling too.',
      'Somebody should plug those pipes.',
      "Pipes don't giggle. That one giggled.",
      'I put my ear to one. It breathed.',
      'Follow the puddles, I say.',
    ],
    hm: [
      'Noted.',
      'Bold words for a bird.',
      'Is that a clue or a feeling?',
      'Go on.',
      "I'm listening. Mostly.",
      'Can you say that again, but slower?',
      'Interesting. Suspicious, but interesting.',
      'What does that have to do with the herring?',
      "I'll think about it. Done. No.",
      "You've given me a lot to waddle on.",
    ],
  },
  cE = {},
  uE = 0;
function line(t, e = {}, i) {
  let r = /^you$/i.test(e.a || ''),
    a = (i && LINES[t + 'X'] ? LINES[t].concat(LINES[t + 'X']) : LINES[t]).filter(h => !r || !h.includes('Ask {a}')),
    n = (cE[t] ||= {}),
    s = a.map(h => [n[h] ?? -Math.random(), h]).sort((h, c) => h[0] - c[0]),
    o = s[(Math.random() * Math.max(1, Math.ceil(a.length / 4))) | 0][1];
  n[o] = ++uE;
  let l = e.w ? the(e.w) : '';
  return (
    r &&
      (o = o
        .replace(
          /\{a\} (always )?(was|is|has|does|walks|turns|smells?|seems|eats)\b/g,
          (h, c, u) =>
            '{a} ' +
            (c || '') +
            ({
              was: 'were',
              is: 'are',
              has: 'have',
              does: 'do',
            }[u] || u.replace(/s$/, '')),
        )
        .replace("Wasn't {a}", "Weren't {a}")
        .replace('Does {a}', 'Do {a}')
        .replace('So does {a}', 'So do {a}')
        .replace("{a} wasn't", "{a} weren't")
        .replace(/\bthem\b/g, 'you')
        .replace(/\btheir\b/g, 'your')
        .replace(/\bthey\b/g, 'you')
        .replace(/\bThey\b/g, 'You')),
    o
      .replaceAll('{a}', r ? 'you' : e.a || '')
      .replaceAll('{w}', l)
      .replaceAll('{b}', e.b === 'You' ? 'you' : e.b || '')
      .replaceAll('{t}', e.t || '')
      .replaceAll('{v}', e.v ? the(e.v) : '')
      .replaceAll('{f}', e.f || '')
      .replaceAll('{F}', e.f ? e.f[0].toUpperCase() + e.f.slice(1) : '')
      .replaceAll('{W}', l && l[0].toUpperCase() + l.slice(1))
      .replace(/(^|[.!?] )you\b/g, '$1You')
  );
}
function council(t, e, i) {
  t.ph = 'council';
  t.lastC = t.t;
  const r = alive(t),
    // tracks by the body, leaving out the victim's own
    tracks = i ? [...new Set(t.prints.filter(h => dist(h, i) < 6 && h.k !== t.p[i.i].feet).map(h => h.k))] : [];
  if (!i) e.called++;
  const wit = i?.wit || {},
    spot = i && whereIs(i);
  for (const h of r) h.said = null;
  t.c = {
    at: i ? i.t : t.t - 1,
    spot,
    by: e.i,
    body: i ? i.i : -1,
    kind: i?.kind,
    where: spot && the(spot),
    tracks,
    wet: i && t.puddles.some(h => dist(h, i) < 9),
    mine: (wit[0] || []).filter(d => !t.p[d].out),
    ago: i ? Math.max(1, Math.round(t.t - i.t)) : 0,
    lines: [],
    said: 0,
  };
  discuss(t, e, i);
  t.shown = t.cfg.counter === 2 ? 0 : t.eggs;
  t.bodies = [];
  emit(t, 'council');
}
function sway(t, e, i) {
  for (let r of alive(t))
    if (r.bot && r.i !== e) {
      const trust = r.i === t.seal ? 0.4 : Math.max(0.15, 1 - r.sus[0] / 60),
        proof = t.p[0].knows === e ? 40 : t.c.tracks?.includes(t.p[e].feet) || t.c.close === e ? 13 : 7;
      // your word against what they saw themselves
      const own = t.c.view?.[r.i]?.[e]?.k,
        fits = i > 0 ? (['with', 'away'].includes(own) ? 0.15 : own === 'near' ? 1.5 : 1) : own === 'near' || own === 'saw' ? 0.2 : 1;
      r.sus[e] += i * (i > 0 ? proof : 14) * trust * fits;
    }
}
function tally(t, e = null) {
  let i = alive(t),
    r = [];
  for (let s of i) {
    if (!s.bot) {
      r.push([s.i, e ?? -1]);
      continue;
    }
    // a better bot is less muddled. It does not need less to go on
    const o = i
      .filter(l => l !== s)
      .map(l => [s.sus[l.i] + rnd(W.fuzz * [1.7, 1, 0.5][skill(t, s)]), l.i])
      .sort((l, h) => h[0] - l[0]);
    const bar = W.bar - (s.i === t.seal ? 10 : 0),
      clear = o[0][0] - (o[1]?.[0] ?? 0) > 9 ? 8 : 0;
    r.push([s.i, o[0][0] > bar - clear ? o[0][1] : -1]);
  }
  let a = {};
  r.forEach(([, s]) => (a[s] = (a[s] || 0) + 1));
  let n = Object.entries(a).sort((s, o) => o[1] - s[1]);
  t.votes = r;
  return { v: r, out: n[0][0] !== '-1' && n[0][1] > (n[1]?.[1] || 0) ? +n[0][0] : -1 };
}
function resume(t, e) {
  if (e >= 0) {
    t.p[e].out = 'adrift';
    t.p[e].carry = 0;
    for (let r of t.p) r.knows === e && (r.knows = -1);
  }
  t.p.forEach(r => {
    r.sus = r.sus.map(a => Math.max(-10, a * 0.7));
    r.show = 0;
  });
  regret(t, e);
  t.c = null;
  t.ph = 'play';
  t.lastC = t.t;
  gather(t);
  let i = t.p[t.seal];
  i.bite = Math.max(i.bite, W.rest, t.cfg.wait * 0.5);
  t.puddles = [];
  checkEnd(t);
}
var dE =
    /\b(sus|seal|sealy|fishy|liar|lying|lied|did it|guilty|vote|killed|kill|ate|bit|suspicious|weird|zipper|whiskers|evil|it'?s|its|saw .* (pipe|attack|bite|eat|kill))\b/i,
  fE = /\b(innocent|clear|cleared|safe|fine|good|trust|not|isn'?t|wasn'?t|didn'?t|with me|vouch|legit|nice)\b/i,
  lastSeen = (t, e) =>
    e.log.reduce(
      (i, r, a) =>
        r && !t.p[a].out && (!i || r.t > i.t)
          ? {
              ...r,
              i: a,
            }
          : i,
      null,
    );
function hear(t, e) {
  let i = ' ' + e.toLowerCase().replace(/[’]/g, "'") + ' ',
    r = alive(t).filter(d => d.bot),
    a = [],
    n = (d, _) =>
      d &&
      a.push({
        p: d.i,
        t: _,
      }),
    s = () => any(r);
  if (!r.length || t.p[0].out) return a;
  let o = t.p.filter(d => d.i && !d.out && new RegExp('\\b' + d.n.toLowerCase() + '\\b').test(i)),
    l = ROOMS.find(d => i.includes(d.n.toLowerCase()) || i.includes(' ' + d.n.toLowerCase().split(' ')[0] + ' ')),
    h = /\b(yard|outside|snow)\b/.test(i),
    c = /\?|\b(where|who|what|why|anyone|anybody)\b/.test(i),
    u = dE.test(i),
    f = fE.test(i);
  if (o.length && !(c && !u))
    for (let d of o.slice(0, 2)) {
      let _ = f ? -1 : u || !l ? 1 : 0.5,
        p = d.i + (_ > 0 ? '+' : '-'),
        v = (t.c.heard ||= {})[p] || 0;
      t.c.heard[p] = v + 1;
      if (v) {
        n(s(), line('again'));
        continue;
      }
      sway(t, d.i, _);
      let m = r.filter(x => x !== d),
        g = m.length ? any(m) : null;
      _ > 0
        ? (n(
            d,
            line('deny', {
              w: (whereabouts(t, d), d.said),
            }),
          ),
          g && ['with', 'away'].includes(t.c.view?.[g.i]?.[d.i]?.k)
            ? n(g, line(t.c.view[g.i][d.i].k, { a: d.n, w: t.c.view[g.i][d.i].at }))
            : g &&
            n(
              g,
              g.sus[d.i] > 46
                ? line('agree', {
                    a: d.n,
                  })
                : line('doubt', {
                    a: d.n,
                  }),
            ))
        : (n(d, line('thanks')),
          g &&
            g.sus[d.i] > 40 &&
            n(
              g,
              line('still', {
                a: d.n,
              }),
            ));
    }
  else if (c && /\bwho\b/.test(i) && !o.length)
    for (let d of [...r].sort(() => Math.random() - 0.5).slice(0, 2)) {
      let _ = [...alive(t)].filter(p => p !== d).sort((p, v) => d.sus[v.i] - d.sus[p.i])[0];
      n(
        d,
        d.sus[_.i] > 26 ? because(t, d, _.i, 'pick') : line('noidea'),
      );
    }
  else if (c)
    for (let d of o.length ? o : [...r].sort(() => Math.random() - 0.5).slice(0, 3)) {
      n(d, whereabouts(t, d));
    }
  else if ((l || h) && !t.c.alibi) {
    t.c.alibi = 1;
    a.push(...claim(t, l ? l.n : YARD));
  } else if (/\b(skip|wait)\b/.test(i)) {
    for (let d of r) d.sus = d.sus.map(_ => _ * 0.93);
    n(s(), line('skip'));
  } else /\b(pipe|pipes|puddle|rattle|rattling)\b/.test(i) ? n(s(), line('pipes')) : n(s(), line('hm'));
  return a;
}
const DEFAULTS = {
  first: 40,
  wait: 20,
  reach: 1,
  seeP: 1,
  seeS: 1.25,
  calls: 1,
  callWait: 20,
  talk: 30,
  vote: 45,
  hide: 0,
  reveal: 1,
  short: 5,
  long: 2,
  counter: 1,
  visual: 0,
  night: 0,
};
const REACHES = [1.7, 2.25, 2.9];
const LONG = ['fish', 'parcel', 'lab'];
const worth = k => (LONG.includes(k) ? 2 : 1);
const DEPOT = { x: 16.8, z: 18.4 };
var shuffled = L => {
  const a = [...L];
  for (let i = a.length; i-- > 1;) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
function makeList(cfg) {
  const pickFrom = (kinds, n) => {
    const out = [];
    let bag = [];
    while (out.length < n) {
      if (!bag.length) bag = shuffled(kinds);
      const k = bag.pop(),
        free = SITES.filter(s => s.k === k && !out.includes(s.i));
      if (free.length) out.push(any(free).i);
      else if (!SITES.some(s => kinds.includes(s.k) && !out.includes(s.i))) break;
    }
    return out;
  };
  const kinds = [...new Set(SITES.map(s => s.k))];
  return [
    ...pickFrom(
      kinds.filter(k => !LONG.includes(k)),
      cfg.short,
    ),
    ...pickFrom(LONG, cfg.long),
  ].map(i => ({ s: i, k: SITES[i].k, done: 0 }));
}
var dropAt = e => (e.carry === 2 ? DEPOT : LARDER);
var finish = (t, e, q) => {
  if (!q || q.done) return;
  q.done = 1;
  emit(t, 'egg', { p: e.i, n: worth(q.k), real: e.i !== t.seal, x: e.x, z: e.z });
  if (e.i === t.seal) return spoil(t, e);
  t.eggs = Math.min(t.goal, t.eggs + worth(q.k));
  if (t.cfg.counter === 0) t.shown = t.eggs;
  if (e.list.every(x => x.done)) emit(t, 'alldone', { p: e.i });
};
var witness = t =>
  Object.fromEntries(
    alive(t).map(h => [
      h.i,
      alive(t)
        .filter(c => c !== h && h.log[c.i] && t.t - h.log[c.i].t < 1)
        .map(c => c.i),
    ]),
  );
function ghostTick(t, e, i) {
  if (e.work > 0) {
    e.work -= i;
    if (e.work <= 0 && e.goal) {
      if (e.goal.s === 'drop') dropLoad(t, e);
      else doChore(t, e, e.goal.s);
      e.goal = null;
    }
    return walk(t, e, 0, 0, i);
  }
  if ((e.idle -= i) > 0) return walk(t, e, 0, 0, i);
  if (!e.goal) {
    const q = e.list.find(x => !x.done);
    if (!q && !e.carry) return walk(t, e, 0, 0, i);
    const s = e.carry ? dropAt(e) : t.sites[q.s];
    e.goal = { x: s.x, z: s.z + 1, s: e.carry ? 'drop' : s };
  }
  const d = dist(e, e.goal);
  if (d < 0.6) {
    e.work = e.goal.s === 'drop' ? 0.5 : rnd(24, 16);
    return walk(t, e, 0, 0, i);
  }
  walk(t, e, ((e.goal.x - e.x) / d) * 0.4, ((e.goal.z - e.z) / d) * 0.4, i);
}
const POND = { x: 11, z: 5.1, rx: 2.8, rz: 2 };
var onPond = p => ((p.x - POND.x) / POND.rx) ** 2 + ((p.z - POND.z) / POND.rz) ** 2 < 1;
export { choices, reply, verdicts };
export {
  DEFAULTS,
  REACHES,
  LONG,
  worth,
  DEPOT,
  shuffled,
  makeList,
  dropAt,
  finish,
  witness,
  ghostTick,
  POND,
  onPond,
  WIDE,
  DEEP,
  OX,
  OZ,
  ROOMS,
  YARD,
  DOORW,
  DOORS,
  PIPES,
  TABLE,
  HERRING,
  LARDER,
  SITES,
  PROPS,
  SOLID,
  WALLS,
  doorSeg,
  roomOf,
  placeOf,
  shore,
  nearestOn,
  pushOut,
  keepOnFloe,
  roomy,
  rayHit,
  Yi,
  li,
  ps,
  Ca,
  _g,
  Cl,
  Il,
  route,
  SIGHT,
  NIGHT,
  EGGS,
  WAIT,
  REACH,
  WALK,
  PIPETIME,
  PACES,
  CHORETEXT,
  FEET,
  BIRDS,
  rnd,
  any,
  dist,
  whereIs,
  alive,
  the,
  emit,
  aE,
  sees,
  skill,
  newGame,
  gather,
  isWarm,
  ready,
  doorsTick,
  offer,
  pushDoor,
  pipeNear,
  plugPipe,
  prey,
  spoil,
  hatch,
  doChore,
  dropLoad,
  makeSpace,
  BITETIME,
  chomp,
  otherPipes,
  seenAtPipe,
  enterPipe,
  movePipe,
  popSpot,
  PIPELINKS,
  leavePipe,
  gust,
  walk,
  botPlan,
  botTick,
  step,
  checkEnd,
  LINES,
  cE,
  uE,
  line,
  council,
  sway,
  tally,
  resume,
  dE,
  fE,
  lastSeen,
  hear,
};
