import { JOBS } from './jobs.js';
import { DIALS, PRESETS, clean, full, same, guess } from './settings.js';
import { decorate } from './decor.js';
import {
  $S,
  Ba,
  Bb,
  Fp,
  Gt,
  H0,
  It,
  Jb,
  Js,
  Ke,
  Ks,
  L,
  Mt,
  Mw,
  Pi,
  Qh,
  Qi,
  Qt,
  Sb,
  Si,
  Wa,
  Ys,
  ai,
  at,
  camCtl,
  camera,
  dd,
  ei,
  f1,
  fg,
  g1,
  ge,
  ie,
  l1,
  lw,
  mn,
  nd,
  puff,
  render,
  scene,
  vw,
  weather,
  world,
  xe,
} from './engine.js';
import {
  BIRDS,
  BITETIME,
  CHORETEXT,
  DEPOT,
  DOORS,
  FEET,
  LARDER,
  PACES,
  PIPELINKS,
  PIPES,
  PROPS,
  ROOMS,
  SIGHT,
  SITES,
  TABLE,
  WALK,
  WALLS,
  chomp,
  council,
  dist,
  doChore,
  doorSeg,
  dropAt,
  dropLoad,
  enterPipe,
  gust,
  hear,
  leavePipe,
  movePipe,
  newGame,
  offer,
  onPond,
  pipeNear,
  plugPipe,
  prey,
  pushDoor,
  pushOut,
  rayHit,
  ready,
  resume,
  roomOf,
  sees,
  shore,
  step,
  tally,
  the,
  whereIs,
  worth,
} from './rules.js';
import { alive } from './rules.js';
import * as pg from './rules.js';
import { ci, ia } from './engine.js';
import { brushed, chamfer, floorOf, wallOf, snowMap, setGlow, ISLE } from './paint.js';
const mg = pg,
  Vg = {};
var cT = t => t[0].toUpperCase() + t.slice(1),
  pE = brushed(
    new at({
      vertexColors: !0,
      roughness: 0.75,
    }),
  ),
  mE = new ai({
    vertexColors: !0,
    toneMapped: !1,
  }),
  box = (t, e, i) => chamfer(ci, ei, t, e, i),
  cyl = (t, e, i, r = 20) => new ge(t, e, i, r),
  ball = (t, e = 16, i = 11) => new xe(t, e, i),
  ring = (t, e) => new Ke(t, e, 8, 24),
  cone = (t, e, i = 8) => new Gt(t, e, i),
  gr = Math.PI / 2,
  gE = new Qt(),
  vE = new mn(),
  _E = new Ba(),
  xE = new L(),
  yE = new L(),
  Build = class {
    constructor(t = 0, e = 0) {
      ((this.a = []), (this.b = []), (this.x = t), (this.z = e));
    }
    add(t, e, i, r, a, n = [0, 0, 0], s = [1, 1, 1], o) {
      let l = t.clone();
      (l.deleteAttribute('uv'),
        l.index || l.setIndex([...Array(l.attributes.position.count).keys()]),
        l.applyMatrix4(gE.compose(xE.set(this.x + i, r, this.z + a), vE.setFromEuler(_E.set(...n)), yE.set(...s))));
      let h = l.attributes.position.count,
        c = new ie(e),
        u = new Float32Array(h * 3);
      for (let f = 0; f < h; f++) u.set([c.r, c.g, c.b], f * 3);
      return (l.setAttribute('color', new ei(u, 3)), (o ? this.b : this.a).push(l), this);
    }
    lit(t, e, i, r, a, n, s) {
      return this.add(t, e, i, r, a, n, s, 1);
    }
    done(t = scene, e = !0) {
      let i = new Mt();
      if (this.a.length) {
        let r = new It(Si(this.a), pE);
        ((r.castShadow = r.receiveShadow = !0), e && Sb(r), i.add(r));
      }
      return (this.b.length && i.add(new It(Si(this.b), mE)), t.add(i), i);
    }
  },
  C = {
    snow: '#f4f9fc',
    teal: '#1c8f95',
    deep: '#0f5f6b',
    cream: '#fff1d6',
    org: '#f27a2c',
    yel: '#ffc51f',
    wood: '#b57a45',
    dark: '#2b3a44',
    brown: '#8a5228',
    metal: '#9fb0ba',
    red: '#e2452f',
    blue: '#2f7df0',
    pink: '#ff9aa8',
    ice: '#a9dcf2',
    copper: '#c8693a',
    glow: '#ffdf7a',
    scr: '#7ff0de',
  },
  FLOOR = 0.13,
  PROP = {
    bunk: t =>
      t
        .add(box(1.2, 0.3, 2), C.wood, 0, 0.35, 0.2)
        .add(box(1.1, 0.2, 1.9), C.red, 0, 0.6, 0.3)
        .add(box(0.9, 0.18, 0.5), C.snow, 0, 0.75, -0.5)
        .add(box(1.2, 0.9, 0.12), C.brown, 0, 0.55, -0.85),
    washer: t =>
      t
        .add(box(1.2, 1.2, 1.1), C.snow, 0, 0.7, 0)
        .add(cyl(0.4, 0.4, 0.1), C.blue, 0, 0.7, 0.56, [gr, 0, 0])
        .lit(cyl(0.28, 0.28, 0.1), C.scr, 0, 0.7, 0.58, [gr, 0, 0]),
    desk: t => {
      (t
        .add(box(2.2, 0.7, 0.8), C.brown, 0, 0.45, 0)
        .add(box(1.7, 0.75, 0.3), C.cream, 0, 1.2, -0.2)
        .lit(box(1.3, 0.5, 0.05), C.scr, 0, 1.22, -0.03),
        [C.red, C.yel, C.blue].forEach((e, i) => t.add(cyl(0.08, 0.08, 0.08, 10), e, -0.5 + i * 0.5, 0.84, 0.25)));
    },
    shelf: t => {
      (t.add(box(2.1, 1.1, 0.6), C.wood, 0, 0.65, 0),
        [C.red, C.yel, C.blue, C.org].forEach((e, i) => t.add(ball(0.24), e, -0.75 + i * 0.5, 1.35, 0.05, [0, 0, 0], [1, 0.85, 1])));
    },
    crate: t =>
      t
        .add(box(1, 0.95, 1), C.wood, 0, 0.58, 0, [0, 0.3, 0])
        .add(box(1.08, 0.14, 1.08), C.brown, 0, 0.35, 0, [0, 0.3, 0])
        .add(box(1.08, 0.14, 1.08), C.brown, 0, 0.9, 0, [0, 0.3, 0]),
    counter: t =>
      t
        .add(box(2.1, 0.85, 0.8), C.cream, 0, 0.53, 0)
        .add(box(0.7, 0.8, 0.55), C.org, -0.6, 1.3, 0)
        .add(cyl(0.15, 0.12, 0.26), C.red, 0.1, 1.08, 0.1)
        .add(cyl(0.15, 0.12, 0.26), C.snow, 0.55, 1.08, 0),
    stove: t =>
      t
        .add(box(1.1, 1, 0.9), C.dark, 0, 0.6, 0)
        .lit(box(0.6, 0.35, 0.05), '#ff8a3a', 0, 0.55, 0.47)
        .add(cyl(0.14, 0.14, 1), C.metal, 0.25, 1.5, -0.2),
    round: t => {
      t.add(cyl(1, 1, 0.12), C.wood, 0, 0.75, 0).add(cyl(0.15, 0.3, 0.6), C.dark, 0, 0.42, 0);
      for (let e = 0; e < 3; e++) t.add(ball(0.15), C.metal, -0.3 + e * 0.3, 0.9, 0, [0, 0, 0], [0.7, 0.6, 1.6]);
    },
    boiler: t =>
      t
        .add(cyl(1.15, 1.15, 1.6), C.red, 0, 0.93, 0)
        .add(ball(1.15), C.red, 0, 1.73, 0, [0, 0, 0], [1, 0.4, 1])
        .lit(cyl(0.42, 0.42, 0.1), '#ffb04a', -0.35, 0.9, 1.1, [gr, 0, 0.3])
        .add(ring(0.45, 0.09), C.yel, -0.35, 0.9, 1.12, [0, -0.3, 0])
        .add(cyl(0.12, 0.12, 2.2), C.metal, -0.4, 0.5, -1, [0, 0, gr]),
    barrel: t =>
      t
        .add(cyl(0.45, 0.45, 0.95), C.brown, 0, 0.58, 0)
        .add(cyl(0.49, 0.49, 0.1), C.metal, 0, 0.35, 0)
        .add(cyl(0.49, 0.49, 0.1), C.metal, 0, 0.82, 0),
    scope: t => t.add(cyl(0.08, 0.5, 1, 3), C.dark, 0, 0.6, 0).add(cyl(0.16, 0.24, 1.4), C.yel, 0, 1.35, 0.1, [1.1, 0, 0.3]),
    ice: t => t.add(box(1.1, 0.9, 1), C.ice, 0, 0.55, 0, [0, 0.4, 0]).add(box(0.7, 0.6, 0.7), '#cdeefb', 0.1, 1.25, 0, [0, 0.9, 0]),
    tank: t => t.add(cyl(1.05, 1.1, 0.7), C.org, 0, 0.45, 0).lit(cyl(0.9, 0.9, 0.05), '#59c6e6', 0, 0.8, 0),
    bench: t =>
      t
        .add(box(2, 0.7, 0.8), C.wood, 0, 0.45, 0)
        .add(ball(0.32), C.yel, -0.45, 1.1, 0)
        .lit(cyl(0.18, 0.18, 0.08), C.scr, -0.45, 1.1, 0.3, [gr, 0, 0])
        .add(cyl(0.12, 0.12, 0.6), C.blue, 0.4, 1.1, 0),
    sled: t => {
      t.add(box(2, 0.16, 1), C.blue, 0, 0.55, 0).add(box(0.8, 0.6, 0.7), C.wood, -0.3, 0.93, 0);
      for (let e of [-0.4, 0.4]) t.add(box(2.4, 0.1, 0.1), C.dark, 0, 0.25, e);
    },
    plant: t => {
      t.add(cyl(0.5, 0.4, 0.5), C.copper, 0, 0.38, 0);
      for (let e = 0; e < 6; e++)
        t.add(cone(0.2, 1), '#3f9a4f', Math.sin(e * 1.05) * 0.25, 1, Math.cos(e * 1.05) * 0.25, [
          Math.cos(e * 1.05) * 0.5,
          0,
          -Math.sin(e * 1.05) * 0.5,
        ]);
    },
    mast: t => {
      t.add(cyl(0.12, 0.3, 5, 8), C.red, 0, 2.6, 0).lit(ball(0.2), '#ff6a3a', 0, 5.2, 0);
      for (let e of [1, 2.2, 3.4]) t.add(box(0.8, 0.1, 0.1), C.snow, 0, e, 0);
    },
  },
  rockShape = (t, e) => {
    (t.add(new Ks(e, 1), C.ice, 0, e * 0.35, 0, [0.2, e * 5, 0.1], [1, 1.1, 0.9]),
      t.add(new Ks(e * 0.75, 1), C.snow, 0, e * 0.95, 0, [0, e, 0], [1, 0.5, 1]));
  },
  roofs = [],
  interiors = [],
  doorObj = [],
  pipeObj = [],
  siteObj = [],
  turbine;
function buildStation() {
  {
    let l = new Wa();
    for (let c = 0; c <= 120; c++) {
      let u = (c / 120) * 6.2832,
        f = Math.cos(u),
        d = Math.sin(u),
        _ = 1 / ((Math.abs(f) / 30.5) ** 6 + (Math.abs(d) / 23) ** 6) ** (1 / 6) + Math.sin(c * 1.7) * 0.25 + Math.sin(c * 0.6) * 0.3;
      l[c ? 'lineTo' : 'moveTo'](f * _, -d * _);
    }
    const snow = snowMap(26, shore);
    snow.repeat.set(1 / ISLE.w, 1 / ISLE.d);
    snow.offset.set(0.5, 0.5);
    let h = new It(
      new Js(l, {
        depth: 1.2,
        bevelEnabled: !1,
      }),
      [brushed(new at({ map: snow, roughness: 0.95 }), 'snow'), new at({ color: '#9fcfe6', roughness: 0.6 })],
    );
    ((h.rotation.x = -gr), (h.position.y = -1.1), (h.receiveShadow = !0), scene.add(h));
  }
  let r = ROOMS.map(() => new Build()),
    a = new Build();
  for (let l of ROOMS) {
    let h = r[l.i];
    h.add(box(l.w, 0.1, l.d), l.c, l.cx, 0.08, l.cz);
  }
  const paper = [];
  let n = ROOMS.map(() => new Build());
  for (let l of WALLS) {
    let [h, c, u, f] = l.s,
      d = Math.hypot(u - h, f - c),
      _ = h === u,
      p = (h + u) / 2,
      v = (c + f) / 2,
      m = ROOMS[l.room],
      g = l.side === 'n' ? 1.7 : l.side === 's' ? 0.45 : 1,
      x = l.side === 'w' ? 0.07 : l.side === 'e' ? -0.07 : 0,
      y = l.side === 'n' ? 0.07 : l.side === 's' ? -0.07 : 0;
    r[l.room]
      .add(box(_ ? 0.16 : d, g, _ ? d : 0.16), m.secret ? '#7a5c48' : C.teal, p + x, g / 2 + 0.05, v + y)
      .add(box(_ ? 0.24 : d, 0.1, _ ? d : 0.24), C.cream, p + x, g + 0.06, v + y);
    if (l.side === 'n') paper.push([l.room, Math.min(h, u), d, v]);
    {
      let M = l.side === 'w' ? 0.1 : l.side === 'e' ? -0.1 : 0,
        b = l.side === 'n' ? 0.1 : l.side === 's' ? -0.1 : 0;
      n[l.room].add(box(_ ? 0.18 : d - 0.02, 1.95, _ ? d - 0.02 : 0.18), m.secret ? '#dfeaf2' : C.deep, p + M, 1.02, v + b);
    }
    if (l.side === 's' && !m.secret)
      for (let M = 1; M < d - 0.6; M += 2.2)
        n[l.room]
          .add(cyl(0.36, 0.36, 0.1), C.cream, h + M, 1.15, v - 0.02, [gr, 0, 0])
          .lit(cyl(0.26, 0.26, 0.12), C.glow, h + M, 1.15, v - 0.01, [gr, 0, 0]);
  }
  let s = ROOMS.map(() => new Build());
  for (let l of ROOMS) {
    let h = s[l.i],
      c = l.w - 0.06,
      u = l.d - 0.06;
    (h
      .add(box(c, 0.2, u), l.secret ? '#dfeaf2' : C.org, l.cx, 0.1, l.cz)
      .add(box(c - 0.1, 0.22, u - 0.1), C.snow, l.cx, 0.3, l.cz)
      .add(box(c - 1.1, 0.16, u - 1.1), C.snow, l.cx, 0.47, l.cz),
      l.secret ||
        (h.add(box(1.1, 0.4, 0.8), C.metal, l.x + 1.6, 0.7, l.z + l.d - 1.7).add(box(1.2, 0.12, 0.9), C.snow, l.x + 1.6, 0.95, l.z + l.d - 1.7),
        [3, 7, 0, 6].includes(l.i) &&
          h.add(cyl(0.3, 0.3, 1), C.dark, l.x + l.w - 1.5, 1, l.z + 1.5).add(cyl(0.38, 0.38, 0.12), C.snow, l.x + l.w - 1.5, 1.5, l.z + 1.5)));
  }
  for (let [l, h, c, u] of PROPS) {
    if (l === 'turbine') continue;
    let f = roomOf({
        x: h,
        z: c,
      }),
      d = f < 0 ? a : r[f];
    ((d.x = h), (d.z = c), l === 'rock' ? rockShape(d, u) : PROP[l](d), (d.x = d.z = 0));
  }
  {
    let l = r[5];
    ((l.x = TABLE.x),
      (l.z = TABLE.z),
      l
        .add(cyl(0.5, 0.8, 0.7), C.dark, 0, 0.45, 0)
        .add(cyl(1.45, 1.35, 0.22, 30), C.org, 0, 0.88, 0)
        .lit(cyl(1.22, 1.22, 0.05, 30), C.scr, 0, 0.99, 0),
      l
        .add(cyl(0.72, 0.8, 0.12, 24), C.cream, 0, 1.06, 0)
        .add(ball(0.4), C.red, 0.05, 1.42, 0, [0, 0, 0.12], [1.55, 0.72, 0.6])
        .add(cone(0.34, 0.5, 4), C.red, -0.72, 1.36, 0, [0, 0, -gr], [1, 1, 0.35])
        .add(cone(0.2, 0.34, 4), '#b8301f', 0, 1.76, 0, [0, 0, 0.3], [1, 1, 0.3])
        .add(ball(0.1), C.cream, 0.42, 1.52, 0.2)
        .add(ball(0.05), C.dark, 0.44, 1.52, 0.29)
        .add(ball(0.08), '#ff9a8c', 0.68, 1.42, 0.02),
      (l.x = l.z = 0));
  }
  {
    let l = r[6];
    ((l.x = LARDER.x), (l.z = LARDER.z), l.add(box(1.3, 0.8, 0.9), C.blue, 0, 0.5, 0).lit(box(0.8, 0.1, 0.05), C.yel, 0, 0.6, 0.47));
    for (let h of [-0.3, 0.1, 0.45]) l.add(ball(0.17), C.metal, h, 1, 0, [0, 0, 0], [0.7, 0.7, 1.6]);
    l.x = l.z = 0;
  }
  (a.done(),
    r.forEach((l, h) => (interiors[h] = l.done())),
    ROOMS.forEach(l => {
      const h = new It(new ia(l.w, l.d).rotateX(-gr), brushed(new at({ map: floorOf(l.i), roughness: 0.8 }), 'floor'));
      (h.position.set(l.cx, FLOOR + 0.002, l.cz), (h.receiveShadow = !0), interiors[l.i].add(h));
    }),
    paper.forEach(([l, h, c, u]) => {
      const f = new It(new ia(c, 1.6), brushed(new at({ map: wallOf(l, h, c), roughness: 0.85 }), 'floor'));
      (f.position.set(h + c / 2, FLOOR + 0.8, u + 0.157), (f.receiveShadow = !0), interiors[l].add(f));
    }),
    n.forEach(
      (l, h) =>
        (roofs[h] = {
          w: l.done(),
          r: s[h].done(),
          s: 1,
        }),
    ));
  for (let l of DOORS) {
    let h = new Build(),
      c =
        roomOf({
          x: l.x + (l.v ? 0.6 : 0),
          z: l.z + (l.v ? 0 : 0.6),
        }) < 0 ||
        roomOf({
          x: l.x - (l.v ? 0.6 : 0),
          z: l.z - (l.v ? 0 : 0.6),
        }) < 0;
    if (!l.of) h.add(box(2.1, 1.6, 0.14), C.yel, 0, 0.85, 0).add(box(1.5, 0.3, 0.18), C.cream, 0, 1.2, 0);
    else if (c) h.add(ball(1), C.snow, 0, 0.35, 0, [0, 0, 0], [1.35, 1.5, 0.75]).add(ball(0.5), '#e6f0f6', 0.7, 0.3, 0.3);
    else {
      h.add(box(2.2, 1.65, 0.6), C.wood, 0, 0.9, 0);
      for (let f of [-0.52, 0.52])
        for (let d of [-0.31, 0.31]) h.add(box(0.9, 1.35, 0.05), C.brown, f, 0.9, d).add(ball(0.07), C.yel, f * 0.3, 0.9, d * 1.15);
    }
    let u = h.done();
    (u.position.set(l.x, 0, l.z), l.v && (u.rotation.y = gr), doorObj.push(u));
  }
  let o = {
    steam: C.red,
    air: C.yel,
    water: C.blue,
  };
  for (let l of PIPES) {
    let h = new Build();
    h.add(cyl(0.72, 0.78, 0.8), C.copper, 0, 0.5, 0)
      .add(ring(0.74, 0.12), o[l.line], 0, 0.9, 0, [gr, 0, 0])
      .add(cyl(0.63, 0.63, 0.04), '#14222b', 0, 0.9, 0);
    for (let _ = 0; _ < 8; _++) h.add(ball(0.06, 6, 5), C.cream, Math.sin(_ * 0.785) * 0.78, 0.35, Math.cos(_ * 0.785) * 0.78);
    let c = h.done();
    c.position.set(l.x, 0, l.z);
    let u = new Mt();
    (u.position.set(0, 0.95, -0.72),
      c.add(u),
      new Build()
        .add(cyl(0.74, 0.74, 0.1), C.org, 0, 0.05, 0.72)
        .add(ball(0.1), C.cream, 0, 0.13, 1.1)
        .done(u));
    let f = new Build();
    PROP.crate(f);
    let d = f.done(c);
    ((d.position.y = 0.85),
      (d.visible = !1),
      pipeObj.push({
        g: c,
        lid: u,
        crate: d,
        a: 0,
      }));
  }
  for (let l of SITES) {
    let h = new Build(),
      c = new Mt(),
      u,
      f;
    if (l.k === 'egg') {
      h.add(cyl(0.6, 0.5, 0.5), C.pink, 0, 0.35, 0).add(ring(0.54, 0.13), C.yel, 0, 0.6, 0, [gr, 0, 0]);
      for (let d of [-0.17, 0.18]) h.add(ball(0.2), C.cream, d, 0.78, d * 0.4, [0, 0, 0], [1, 1.3, 1]);
    }
    if (l.k === 'fish') {
      (h.add(box(1.4, 0.7, 1), C.blue, 0, 0.45, 0).add(box(1.25, 0.05, 0.85), C.snow, 0, 0.8, 0), (f = new Mt()));
      let d = new Build();
      for (let _ of [-0.4, -0.05, 0.3]) d.add(ball(0.18), C.metal, _, 0.95, 0, [0, 0.2, 0], [0.7, 0.7, 1.8]);
      d.done(f);
    }
    if (l.k === 'fire') {
      for (let d of [0.6, -0.6, 1.6]) h.add(box(1.1, 0.17, 0.2), C.brown, 0, 0.22, 0, [0, d, 0]);
      ((u = new Mt()),
        new Build()
          .lit(cone(0.36, 1), '#ff6a3a', 0, 0.8, 0)
          .lit(cone(0.24, 0.7), '#ffb04a', 0, 0.68, 0.14)
          .lit(cone(0.13, 0.45), '#fff0a8', 0, 0.58, 0.24)
          .done(u));
    }
    if (l.k === 'radio')
      h.add(box(1.1, 0.8, 0.6), C.brown, 0, 0.5, 0)
        .lit(box(0.62, 0.24, 0.05), '#7ff0de', -0.14, 0.62, 0.31)
        .add(cyl(0.09, 0.09, 0.1, 10), C.yel, 0.36, 0.62, 0.32, [Math.PI / 2, 0, 0])
        .add(cyl(0.02, 0.02, 1.1, 5), C.metal, 0.4, 1.4, -0.1, [0, 0, -0.25])
        .add(ball(0.06, 6, 5), C.red, 0.54, 1.93, -0.1);
    if (l.k === 'sort') {
      h.add(box(1.3, 0.6, 0.8), C.wood, 0, 0.4, 0)
        .add(box(0.55, 0.3, 0.6), C.blue, -0.33, 0.82, 0)
        .add(box(0.55, 0.3, 0.6), C.org, 0.33, 0.82, 0);
      for (const d of [-0.42, -0.24, 0.25, 0.43]) h.add(ball(0.13, 8, 6), d < 0 ? '#8fc4ff' : '#ffb98a', d, 1.02, 0, [0, d, 0], [0.7, 0.7, 1.7]);
    }
    if (l.k === 'leak')
      h.add(cyl(0.2, 0.2, 1.3, 12), C.copper, 0, 0.72, 0)
        .add(ring(0.3, 0.06), C.red, 0, 1.05, 0.24)
        .add(cyl(0.28, 0.28, 0.14, 12), C.yel, 0, 0.4, 0)
        .add(cyl(0.16, 0.16, 0.8, 10), C.copper, 0.35, 0.8, 0, [0, 0, Math.PI / 2]);
    if (l.k === 'socks') {
      h.add(cyl(0.6, 0.45, 0.55, 14), C.wood, 0, 0.4, 0).add(ring(0.58, 0.06), C.brown, 0, 0.66, 0, [Math.PI / 2, 0, 0]);
      [C.red, C.yel, C.blue, C.pink, C.snow].forEach((c, k) =>
        h.add(ball(0.2, 9, 6), c, Math.cos(k * 1.26) * 0.27, 0.75, Math.sin(k * 1.26) * 0.27, [k, 0, k], [1.3, 0.6, 0.8]),
      );
    }
    if (l.k === 'bolts') {
      h.add(box(1.5, 0.12, 0.75), C.red, 0, 0.72, 0)
        .add(box(0.2, 0.5, 0.2), C.dark, 0, 0.4, 0)
        .add(box(0.5, 0.08, 0.14), C.metal, 0.2, 0.84, 0.1, [0, 0.6, 0]);
      for (const d of [-0.3, 0.3]) h.add(box(1.8, 0.07, 0.08), C.metal, 0, 0.95, d).add(ball(0.09, 6, 5), C.yel, -0.5, 0.82, d);
    }
    if (l.k === 'lab') {
      h.add(box(1.3, 0.7, 0.7), C.snow, 0, 0.45, 0);
      [C.red, C.yel, C.blue, C.teal].forEach((c, k) =>
        h.lit(cone(0.13, 0.32, 10), c, -0.42 + k * 0.28, 0.98, 0).add(cyl(0.045, 0.045, 0.2, 8), C.snow, -0.42 + k * 0.28, 1.18, 0),
      );
    }
    if (l.k === 'scope') h.add(cyl(0.08, 0.5, 1, 3), C.dark, 0, 0.6, 0).add(cyl(0.16, 0.24, 1.4), C.yel, 0, 1.35, 0.1, [1.1, 0, 0.3]);
    if (l.k === 'parcel') {
      h.add(box(1.25, 0.3, 0.95), C.metal, 0, 0.3, 0);
      f = new Mt();
      new Build()
        .add(box(0.85, 0.6, 0.65), '#d59a5c', 0, 0.76, 0)
        .add(box(0.88, 0.62, 0.14), C.brown, 0, 0.76, 0)
        .add(box(0.14, 0.62, 0.68), C.brown, 0, 0.76, 0)
        .done(f);
    }
    (l.k === 'glass' &&
      h
        .add(cyl(0.08, 0.4, 0.8, 3), C.dark, 0, 0.5, 0)
        .add(cyl(0.6, 0.6, 0.1), C.yel, 0, 1.3, 0, [1.2, 0, 0])
        .lit(cyl(0.5, 0.5, 0.12), '#c8f2ff', 0, 1.3, 0.01, [1.2, 0, 0]),
      h.done(c));
    for (let d of [u, f]) d && c.add(d);
    (c.position.set(l.x, 0, l.z),
      scene.add(c),
      siteObj.push({
        g: c,
        fire: u,
        full: f,
        room: roomOf(l),
      }));
  }
  {
    (new Build(-23.5, 16).add(cyl(0.16, 0.35, 5.4, 10), C.cream, 0, 2.7, 0).done(), (turbine = new Mt()), turbine.position.set(-23.5, 5.4, 16.4));
    let l = new Build();
    l.add(ball(0.3), C.org, 0, 0, 0);
    for (let h = 0; h < 3; h++) l.add(box(0.36, 2.2, 0.08), C.snow, -Math.sin(h * 2.094) * 1.25, Math.cos(h * 2.094) * 1.25, 0, [0, 0, h * 2.094]);
    (l.done(turbine), scene.add(turbine));
  }
}
function stationTick(t, e, i, r) {
  let a = roomOf(e);
  turbine.rotation.z = i * 1.3;
  let n = ROOMS[a];
  if (
    (ROOMS.forEach((s, o) => {
      let l = o === a,
        h = roofs[o],
        c = e.x > s.x - 3 && e.x < s.x + s.w + 3,
        u = n ? s.z >= n.z + n.d - 1.2 && s.z < n.z + n.d + 3 : c && s.z > e.z - 0.6 && s.z < e.z + (h.low ? 4.6 : 3.8);
      ((h.low = u), (interiors[o].visible = l), (h.w.visible = h.r.visible = !l));
      let f = u ? 0.28 : 1;
      ((h.s += (f - h.s) * Math.min(1, r * 7)), (h.w.scale.y = h.s), (h.r.position.y = 0.05 + 1.95 * h.s));
    }),
    !t)
  ) {
    for (let s of siteObj) s.g.visible = s.room < 0;
    for (let s of pipeObj) s.g.visible = !1;
    return;
  }
  (t.doors.forEach((s, o) => {
    let l = doorObj[o],
      h = Math.min(1, s.o),
      c = roomOf({
        x: s.x + (s.v ? 0.6 : 0),
        z: s.z + (s.v ? 0 : 0.6),
      }),
      u = roomOf({
        x: s.x - (s.v ? 0.6 : 0),
        z: s.z - (s.v ? 0 : 0.6),
      }),
      f = c === a || u === a;
    l.visible = f || c < 0 || u < 0;
    let d = !s.of && ((f && a >= 0 && !s.v && s.z > ROOMS[a].cz) || (!f && Math.max(c, u) >= 0 && roofs[Math.max(c, u)].low));
    ((l.userData.h = (l.userData.h ?? 1) + ((d ? 0.42 : 1) - (l.userData.h ?? 1)) * Math.min(1, r * 7)),
      (l.scale.y = l.userData.h),
      (l.position.y = -h * 1.85));
  }),
    t.sites.forEach((s, o) => {
      let l = siteObj[o];
      if (((l.g.visible = l.room === a || l.room < 0), l.fire)) {
        l.fire.visible = s.lit > 0;
        let h = 0.55 + Math.min(1, s.lit / 25) * 0.5;
        l.fire.scale.set(h, h * (1 + Math.sin(i * 13 + o) * 0.12), h);
      }
      l.full && (l.full.visible = s.full <= 0);
    }),
    t.pipes.forEach((s, o) => {
      let l = pipeObj[o];
      ((l.g.visible = roomOf(s) === a),
        (l.a = Math.max(0, l.a - r * 1.6)),
        (l.lid.rotation.x = -Math.min(1, l.a * 1.6) * 1.9),
        (l.crate.visible = s.block > 0),
        (l.lid.visible = s.block <= 0));
    }));
}
function bodyShape(t, e) {
  let i = new Build();
  if (t === 'snowman') {
    i.add(ball(0.85), C.snow, 0, 0.8, -0.05).add(ring(0.44, 0.2), C.snow, 0, 1.5, 0.02, [gr, 0, 0]);
    for (let r of [-1, 1]) i.add(cyl(0.03, 0.04, 0.9, 6), C.brown, r * 1.05, 1.05, 0, [0, 0, r * -1.1]);
    for (let r of [0.75, 1.02]) i.add(ball(0.07), '#14222b', 0, r, 0.8);
  } else if (t === 'snowball')
    i.add(ball(1), C.snow, 0, 0.85, 0)
      .add(ball(0.2), C.org, -0.35, 1.75, 0.35, [0.9, 0, 0], [1, 0.35, 1.5])
      .add(ball(0.2), C.org, 0.25, 1.8, 0.3, [0.9, 0, 0], [1, 0.35, 1.5]);
  else if (t === 'barrel') PROP.barrel(i);
  else if (t === 'spin')
    i.add(box(1.5, 1.6, 0.8), C.snow, 0, 0.9, -0.5)
      .add(ring(0.56, 0.1), C.metal, 0, 0.9, -0.08)
      .add(cyl(0.54, 0.54, 0.08), '#2a6f94', 0, 0.9, -0.12, [gr, 0, 0])
      .add(ball(0.07), C.red, -0.5, 1.55, -0.08);
  else if (t === 'shatter') {
    for (let r = 0; r < 9; r++)
      i.add(
        box(0.36 + (r % 3) * 0.12, 0.36, 0.36),
        r % 3 ? C.ice : '#dff4fc',
        Math.cos(r * 2.4) * (0.25 + (r % 4) * 0.24),
        0.28 + (r < 3 ? 0.3 : 0),
        Math.sin(r * 2.4) * (0.2 + (r % 4) * 0.2),
        [r, r * 2, r * 3],
      );
    i.add(ring(0.3, 0.11), e, 0.2, 0.75, 0.2, [1.2, 0.3, 0]);
  } else {
    let r = t === 'cooked' ? '#3a2f2c' : '#c5201a';
    i.add(cyl(1, 1, 0.012), r, 0.1, FLOOR + 0.016, 0.1, [0, 0, 0], [1.1, 1, 0.75])
      .add(cyl(1, 1, 0.012), r, -1.1, FLOOR + 0.016, 0.6, [0, 0, 0], [0.3, 1, 0.2])
      .add(cyl(1, 1, 0.012), r, 1.2, FLOOR + 0.016, -0.5, [0, 0, 0], [0.22, 1, 0.16]);
    for (let a = 0; a < 12; a++) {
      let n = a * 2.4,
        s = 0.7 + (a % 4) * 0.25;
      i.add(ball(0.12, 8, 6), a % 2 ? '#22333d' : C.snow, Math.cos(n) * s, 0.17, Math.sin(n) * s, [0, n, 0], [0.45, 0.16, 1.4]);
    }
    t === 'yanked' && i.add(ring(0.33, 0.12), e, 0, 0.24, 0, [gr, 0, 0]).add(box(0.2, 0.06, 0.6), e, 0.3, 0.2, 0.35, [0, 0.5, 0]);
  }
  return i.done();
}
var on = Math.PI / 2,
  kl = (t, e = 0, i = 1) => Math.max(e, Math.min(i, t)),
  Yr = t => 1 - (1 - kl(t)) ** 3,
  _t = (t, e, i) => kl((t - e) / (i - e)),
  Zt = t => Math.sin(kl(t) * Math.PI),
  rf = t => (t <= 0 ? 0 : 1 - Math.exp(-6 * t) * Math.cos(11 * t)),
  ct = {
    fur: '#8496a1',
    dark: '#5c6e79',
    pale: '#e3eaec',
    black: '#14222b',
    cream: '#fff1d6',
    org: '#f27a2c',
    red: '#c5201a',
    snow: '#f4f9fc',
    wood: '#b57a45',
    brown: '#8a5228',
    metal: '#9fb0ba',
    yel: '#ffc51f',
  },
  EE = new ie('#22333d'),
  gs = new ie('#ffffff'),
  Hg = new ie('#4a4f55'),
  Gg = new ie('#aee5fb'),
  TE = ['#c5201a', '#e2452f', '#a01612', '#c5201a', '#e2452f', '#a01612'].map(t => new ie(t)),
  rr = (t, e, i, r, a, n = 4) => {
    for (let s = 0; s < r; s++)
      puff(
        t + (Math.random() - 0.5) * 0.7,
        e + (Math.random() - 0.5) * 0.8,
        i + (Math.random() - 0.5) * 0.5,
        (Math.random() - 0.5) * n * 1.6,
        Math.random() * n,
        (Math.random() - 0.5) * n,
        0.13 + Math.random() * 0.17,
        1.1,
        a || (s % 2 ? EE : gs),
        6,
      );
  },
  _o = (t, e, i, r = 18) => f1(t, e, i, r, 3.4, TE);
function makeSeal() {
  let t = new Mt(),
    e = (h, c, u, f) => {
      let d = new Mt();
      return (d.position.set(c, u, f), h.add(d), d);
    },
    i = e(t, 0, 0.85, 0),
    r = e(i, 0, 0.78, 0.05),
    a = e(r, 0, 0.06, 0.12),
    n = [-1, 1].map(h => e(i, h * 0.46, 0.55, 0.08)),
    s = new Build();
  s.add(ball(0.64), ct.black, 0, 0.5, 0, [0, 0, 0], [1, 0.95, 0.95])
    .add(ball(0.46), ct.snow, 0, 0.46, 0.24, [0, 0, 0], [0.9, 0.95, 0.9])
    .add(ball(0.4), ct.black, 0, 0.75, -0.58, [0.5, 0, 0], [1, 0.8, 0.5])
    .add(cone(0.1, 0.3), ct.org, 0, 0.62, -0.92, [-1.9, 0, 0]);
  for (let h of [-1, 1])
    s.add(ball(0.2), ct.org, h * 0.27, 0.06, 0.38, [0, 0, 0], [1, 0.35, 1.5]).add(
      ball(0.24),
      ct.black,
      h * 0.56,
      0.86,
      0.1,
      [0, 0, h * 0.7],
      [0.5, 1.1, 0.9],
    );
  for (let h = 0; h < 6; h++) s.add(box(0.05, 0.045, 0.05), ct.yel, (h % 2 ? 1 : -1) * (0.1 + h * 0.045), 0.42 + h * 0.09, 0.62 - h * 0.012);
  (s.done(t),
    new Build()
      .add(ball(0.56), ct.fur, 0, 0.32, 0, [0, 0, 0], [0.96, 1.2, 0.9])
      .add(ball(0.42), ct.pale, 0, 0.3, 0.22, [0, 0, 0], [0.85, 1.2, 0.75])
      .add(ball(0.09), ct.dark, 0.36, 0.55, 0.28)
      .add(ball(0.08), ct.dark, -0.4, 0.4, 0.22)
      .add(ball(0.07), ct.dark, 0.44, 0.24, 0.16)
      .add(ball(0.1), ct.dark, -0.2, 0.75, -0.34)
      .add(ball(0.1), ct.dark, 0.25, 0.5, -0.42)
      .done(i));
  let o = new Build();
  o.add(ball(0.43), ct.fur, 0, 0.24, 0.02, [0, 0, 0], [1, 0.86, 1.1])
    .add(ball(0.27), ct.fur, 0, 0.2, 0.42, [0, 0, 0], [1.12, 0.62, 1.35])
    .add(ball(0.09), ct.black, 0, 0.3, 0.76, [0, 0, 0], [1.3, 0.9, 0.9]);
  for (let h of [-1, 1]) {
    o.add(ball(0.11), '#ffe26a', h * 0.2, 0.42, 0.32)
      .add(ball(0.055), ct.black, h * 0.2, 0.42, 0.42)
      .add(box(0.24, 0.07, 0.1), ct.dark, h * 0.2, 0.54, 0.35, [0.2, 0, h * 0.45])
      .add(ball(0.13), ct.pale, h * 0.13, 0.15, 0.66, [0, 0, 0], [1, 0.7, 0.8]);
    for (let c = 0; c < 3; c++) o.add(cyl(0.008, 0.008, 0.42, 4), ct.black, h * 0.4, 0.13 + c * 0.05, 0.6, [0, 0, on + h * (c - 1) * 0.2]);
    for (let c = 0; c < 4; c++)
      o.add(cone(c ? 0.04 : 0.055, c ? 0.13 : 0.24, 6), ct.snow, h * (0.09 + c * 0.05), c ? 0.05 : 0.01, 0.66 - c * 0.1, [Math.PI, 0, 0]);
  }
  for (let [h, c, u] of [
    [0.24, 0.5, -0.1],
    [-0.2, 0.54, -0.14],
    [0.02, 0.6, -0.02],
  ])
    o.add(ball(0.07), ct.dark, h, c, u);
  o.done(r);
  let l = new Build();
  l.add(ball(0.25), ct.pale, 0, -0.03, 0.28, [0, 0, 0], [1.05, 0.42, 1.4])
    .add(ball(0.2), '#a3231d', 0, 0.035, 0.3, [0, 0, 0], [1, 0.3, 1.45])
    .add(ball(0.11), '#ff8d8d', 0, 0.075, 0.38, [0, 0, 0], [1, 0.4, 1.7]);
  for (let h of [-1, 1]) for (let c = 0; c < 3; c++) l.add(cone(0.038, 0.13, 6), ct.snow, h * (0.1 + c * 0.045), 0.09, 0.54 - c * 0.13);
  return (
    l.done(a),
    n.forEach((h, c) => {
      let u = c ? 1 : -1,
        f = new Build();
      f.add(ball(0.2), ct.fur, u * 0.12, -0.24, 0, [0, 0, u * 0.35], [0.55, 1.75, 0.95]);
      for (let d = -1; d < 2; d++) f.add(cone(0.035, 0.14, 5), ct.black, u * 0.25 + d * 0.04, -0.6, 0.07 * d, [Math.PI, 0, 0]);
      f.done(h);
    }),
    (t.visible = !1),
    scene.add(t),
    {
      g: t,
      pose(h = {}) {
        let { size: c = 1, roar: u = 0, arm: f = 0, lean: d = 0, gulp: _ = 0, t: p = 0, squash: v = 0 } = h;
        (t.scale.set(c * (1 + v * 0.35), c * (1 - v * 0.45), c * (1 + v * 0.35)),
          (i.rotation.x = d),
          (i.rotation.z = Math.sin(p * 9) * 0.05 + (u ? Math.sin(p * 43) * 0.035 * u : 0)),
          i.scale.set(1 + _ * 0.4, 1, 1 + _ * 0.45),
          (r.rotation.x = -u * 0.42 + _ * 0.2),
          (r.rotation.z = u * Math.sin(p * 31) * 0.05),
          (a.rotation.x = 0.06 + u * 0.95),
          n.forEach((m, g) => {
            let x = g ? 1 : -1;
            ((m.rotation.z = x * (0.25 + f * 2.1 + Math.sin(p * 12 + g) * 0.06)), (m.rotation.x = -f * 0.35));
          }));
      },
    }
  );
}
function lunge(t, e, i, r, a, n) {
  let s = e < 0.72 ? rf(e / 0.35) : 1 - Yr((e - 0.72) / 0.28),
    o = Zt((e - 0.32) / 0.42),
    l = 1 + 0.65 * s;
  ((t.g.visible = !0),
    t.g.position.set(i + Math.sin(a) * o * 0.95, 0.1 + Zt((e - 0.3) / 0.3) * 0.45, r + Math.cos(a) * o * 0.95),
    t.g.rotation.set(0, a, 0),
    t.pose({
      size: l,
      roar: kl(Zt(e / 0.8) * 1.6),
      arm: Zt(e / 0.75),
      lean: o * 0.75,
      squash: e > 0.72 ? Zt((e - 0.72) / 0.28) * 0.6 : 0,
      t: n,
    }));
}
var Ol = 4.1,
  af = {
    snowman: ['Snow problem!', 'Do you want to BE a snowman?', 'Carrot not included', 'Chill out!'],
    barrel: ['Put a cork in it!', 'Vintage penguin', 'Barrel of laughs', 'Best before: yesterday'],
    snowball: ["That's how he rolls", "Snowball's chance", 'Strike!', 'Rolling out!'],
    spin: ['Delicates cycle', 'Do not tumble dry', 'Fresh and fluffy', 'Lost: one sock'],
    bones: ["Finger-lickin' flipper", 'BUUURP!', 'Five stars, would eat again', 'Hold the pickles'],
    cooked: ['Ding! Order up!', 'Extra crispy', 'Smells like chicken', 'Well done, you'],
    yanked: ['Mind the gap!', 'Flushed!', 'Plumber wanted', 'Return to sender'],
    shatter: ['Ice to meet you', 'Some assembly required', 'Shaken, not stirred', "That's a cold cut"],
    pancake: ['Flat out amazing', 'Pass the syrup', 'Squash and squeeze', 'Now in travel size'],
    yeet: ['And stay out!', 'Frequent flyer', 'To infinity, and the bin', 'Weather: mostly penguin'],
  },
  AE = {
    snowman: ['#3d8fd1', '#2f7ab8', '#e8f4fa'],
    barrel: ['#e99a3c', '#d9832a', '#8a5228'],
    snowball: ['#7a6fc4', '#6a5eb4', '#e8f4fa'],
    spin: ['#32b3ab', '#249b94', '#d5eef0'],
    bones: ['#c93a2c', '#a92b20', '#5a1f1a'],
    cooked: ['#f07b28', '#d2601a', '#43302a'],
    yanked: ['#7d3f8f', '#6a3279', '#3b2545'],
    shatter: ['#2f86b8', '#226f9d', '#bfe6f5'],
    pancake: ['#f2b632', '#e3a31f', '#fff0c4'],
    yeet: ['#4aa3e0', '#3a8fca', '#e8f4fa'],
  },
  hi = 90,
  $e = -1.15,
  zi = 1.2,
  Cn = null;
function film(t, e, i, r) {
  filmEnd();
  let a = new Mt();
  (a.position.set(0, 0, hi), scene.add(a));
  let [n, s, o] = AE[t],
    l = new Mt();
  (l.position.set(0, 2, -5), a.add(l));
  {
    let g = new Build(),
      x = 20;
    for (let M = 0; M < x; M++) {
      let b = new Fp(16, 2, (M / x) * 6.2832, 6.2832 / x + 0.005);
      g.lit(b, M % 2 ? n : s, 0, 0, 0);
    }
    g.done(l, !1);
    let y = new Build();
    (y.add(cyl(10, 10, 0.3, 40), o, 0, -0.06, 0), y.done(a, !1));
  }
  let h = {},
    c = (g, x, y = $e, M = 0.1, b = 0) => {
      let S = x.done(a);
      return (S.position.set(y, M, b), (h[g] = S), S);
    };
  if (t === 'snowman') {
    (c('low', new Build().add(ball(0.95), ct.snow, 0, 0.75, 0)), c('mid', new Build().add(ring(0.42, 0.27), ct.snow, 0, 1.55, 0, [on, 0, 0])));
    let g = new Build();
    for (let y of [-1, 1])
      g.add(cyl(0.035, 0.05, 1.1, 6), ct.brown, y * 1.2, 1.35, 0, [0, 0, y * -1]).add(cyl(0.025, 0.03, 0.4, 5), ct.brown, y * 1.6, 1.75, 0, [
        0,
        0,
        y * -0.2,
      ]);
    c('arms', g);
    let x = new Build();
    for (let y of [0.45, 0.8, 1.12]) x.add(ball(0.08), ct.black, 0, y, 0.93);
    c('dots', x);
  }
  if (t === 'barrel') {
    let g = new Build();
    g.add(new ge(0.72, 0.62, 1.3, 20, 1, !0), ct.brown, 0, 0.65, 0).add(cyl(0.6, 0.6, 0.1), ct.black, 0, 0.1, 0);
    for (let x of [0.25, 1.05]) g.add(ring(0.71, 0.06), ct.metal, 0, x, 0, [on, 0, 0]);
    (c('barrel', g), c('cork', new Build().add(cyl(0.34, 0.26, 0.34), ct.wood, 0, 0, 0)));
  }
  if (
    (t === 'snowball' &&
      c(
        'ball',
        new Build()
          .add(ball(1, 22, 16), ct.snow, 0, 0, 0)
          .add(ball(0.3), '#dcebf4', 0.7, 0.5, 0.4)
          .add(ball(0.26), '#dcebf4', -0.5, -0.6, 0.55),
      ),
    t === 'spin' &&
      c(
        'wash',
        new Build()
          .add(box(2.3, 2.6, 1.6), ct.snow, 0, 1.3, 0)
          .add(ring(0.86, 0.13), ct.metal, 0, 1.25, 0.82)
          .add(cyl(0.84, 0.84, 0.1), '#2a6f94', 0, 1.25, 0.78, [on, 0, 0])
          .add(ball(0.09), '#e2452f', -0.8, 2.35, 0.82)
          .add(ball(0.09), ct.yel, -0.5, 2.35, 0.82),
        $e,
        0.1,
        -1.6,
      ),
    t === 'cooked' &&
      c(
        'boil',
        new Build()
          .add(cyl(1.35, 1.45, 2.5), '#e2452f', 0, 1.25, 0)
          .add(ball(1.35), '#e2452f', 0, 2.5, 0, [0, 0, 0], [1, 0.4, 1])
          .add(ring(0.75, 0.13), ct.yel, 0, 1.15, 1.38)
          .lit(cyl(0.72, 0.72, 0.2), '#ffb04a', 0, 1.15, 1.3, [on, 0, 0])
          .lit(cyl(0.4, 0.4, 0.22), '#fff0a8', 0, 1, 1.31, [on, 0, 0])
          .add(cyl(0.24, 0.24, 1.4), ct.metal, 0.4, 3.4, 0),
        $e,
        0.1,
        -2.1,
      ),
    t === 'yanked')
  ) {
    let g = new Build()
      .add(cyl(0.95, 1.05, 1), '#c8693a', 0, 0.5, 0)
      .add(ring(0.96, 0.16), ct.yel, 0, 1, 0, [on, 0, 0])
      .add(cyl(0.84, 0.84, 0.03), ct.black, 0, 1, 0);
    for (let x = 0; x < 10; x++) g.add(ball(0.07), ct.cream, Math.sin(x * 0.628) * 1.03, 0.3, Math.cos(x * 0.628) * 1.03);
    (c('pipe', g, $e, 0.1, -1.3),
      c('lid', new Build().add(cyl(1, 1, 0.12), ct.org, 0, 0, 0).add(ball(0.12), ct.cream, 0, 0.12, 0.6)),
      c('scarf', new Build().add(ring(0.38, 0.14), '#ffffff', 0, 0, 0, [on, 0, 0])));
  }
  if (t === 'yeet') {
    let g = new Build();
    for (let x = 0; x < 4; x++) g.lit(ball(0.16), '#fff6b0', 0, 0, 0, [0, 0, x * 0.785], [5.4, 0.42, 0.4]);
    c('star', g, $e - 0.7, 4.9, -4.3);
  }
  if (t === 'shatter') {
    let g = new It(
      box(1.55, 2.2, 1.35),
      new at({
        color: '#8fdcf8',
        transparent: !0,
        opacity: 0.55,
        roughness: 0.15,
      }),
    );
    (g.position.set($e, 1.2, 0), a.add(g), (h.cube = g), (h.bits = []));
    for (let x = 0; x < 12; x++) {
      let y = new Build().add(box(0.35 + (x % 3) * 0.12, 0.4, 0.35), x % 3 ? '#a9dcf2' : '#dff4fc', 0, 0, 0).done(a);
      ((y.visible = !1), (y.userData.v = [Math.sin(x * 2.4) * 3.2, 3 + (x % 4), Math.cos(x * 2.4) * 2.2]), h.bits.push(y));
    }
  }
  let u = (Cn = {
      root: a,
      kind: t,
      killer: e,
      victim: i,
      seal: r,
      P: h,
      bg: l,
      done: {},
      t: 0,
    }),
    f = (g, x, y) => {
      x && !u.done[g] && ((u.done[g] = 1), y());
    },
    d = (g, x, y, M, b, S = 1, T = 0) => {
      ((g.x = x), (g.y = y + 0.1), (g.z = hi + M), (g.yaw = g.face = b), (g.big = g.bigTo = S), (g.spin = T));
    },
    _ = (g, x) => {
      g.p.g.visible = x;
    },
    p = g => {
      camCtl.shake = g;
    },
    v = i,
    m = {
      snowman(g, x, y) {
        let M = Yr(_t(g, 0.08, 0.25)),
          b = Yr(_t(g, 0.3, 0.45)),
          S = _t(g, 0.52, 0.6),
          T = _t(g, 0.66, 0.72);
        ((h.low.visible = M > 0),
          h.low.scale.setScalar(0.2 + 0.8 * M),
          (h.mid.visible = b > 0),
          (h.mid.position.y = 0.1 + (1 - b) * 2.5),
          (h.arms.visible = S > 0),
          h.arms.scale.setScalar(rf(S)),
          (h.dots.visible = T > 0),
          d(v, $e, M * 0.72, 0, 0.1 + Math.sin(x * 30) * 0.12 * (1 - T)),
          f('a', M > 0.3, () => {
            (rr($e, 1, hi + 0.4, 24, gs), p(0.25));
          }),
          f('b', b > 0.9, () => {
            (rr($e, 1.6, hi + 0.4, 18, gs), p(0.25));
          }),
          f('c', S > 0.2, () => rr($e, 1.5, hi, 8, gs)),
          (y.lean = 0.35 * Zt((g * 2) % 1)),
          (y.arm = Math.abs(Math.sin(g * 15)) * (g < 0.7 ? 0.8 : 0)),
          (y.x = zi - 0.5 * Zt(g)));
      },
      barrel(g, x, y) {
        let M = _t(g, 0.05, 0.38),
          b = _t(g, 0.45, 0.68),
          S = b >= 1;
        ((h.barrel.visible = !0), h.barrel.position.set($e, 0.1, 0));
        let T = Zt(_t(g, 0.68, 0.8));
        (h.barrel.scale.set(1 + T * 0.25, 1 - T * 0.3, 1 + T * 0.25),
          d(v, $e, S ? 0.02 - T * 0.3 : Zt(M) * 2.6 + M * 0.3, 0, M * 6.3 + 0.1, 0.95, M < 1 ? M * 6.28 : 0),
          (y.x = zi + ($e - zi) * b),
          (y.y = Zt(b) * 3 + (S ? 1.75 * (1 - _t(g, 0.76, 0.9)) : b * 1.75)),
          g > 0.76 && (y.x = $e + (zi - $e) * Yr(_t(g, 0.76, 0.9))),
          (y.lean = 0.2),
          f('h', S, () => {
            (p(0.5), rr($e, 1.2, hi + 0.4, 18));
          }),
          (h.cork.visible = g > 0.62),
          h.cork.position.set($e, 0.1 + (S ? 1.62 + Zt(_t(g, 0.78, 0.97)) * 1.6 : 3), S ? 0.1 : 0),
          (h.cork.rotation.z = g * 9));
      },
      snowball(g, x, y) {
        let M = _t(g, 0, 0.42),
          b = 0.5 + 0.85 * M,
          S = g < 0.42 ? -4.2 + ($e + 4.2) * M : $e + (g - 0.42) * 9.5 * (g - 0.3);
        ((h.ball.visible = !0), h.ball.scale.setScalar(b), h.ball.position.set(S, 0.1 + b, 0), (h.ball.rotation.z = -S * 1.4));
        let T = g > 0.36,
          w = -S * 1.4 + 1.9;
        (T
          ? (d(v, S + Math.cos(w) * b * 0.75, b + Math.sin(w) * b * 0.75 - 0.4, 0.55, 0.2, 0.85, 0), (v.roll = w - on))
          : d(v, $e, Math.abs(Math.sin(x * 22)) * 0.12, 0, -1.2),
          f('a', T, () => {
            (p(0.4), rr($e, 1, hi, 26, gs));
          }),
          (y.x = zi),
          (y.z = -1.4 * Yr(_t(g, 0.3, 0.45))),
          (y.arm = g > 0.6 ? 0.55 + 0.4 * Math.sin(x * 16) : 0));
      },
      spin(g, x, y) {
        let M = _t(g, 0.08, 0.3),
          b = M >= 1,
          S = _t(g, 0.3, 0.85),
          T = b && g < 0.85 ? Math.sin(x * 70) * 0.05 : 0;
        ((h.wash.visible = !0),
          (h.wash.position.x = $e + T),
          (h.wash.rotation.z = T * 0.7),
          d(v, $e + T, b ? 0.72 : Zt(M) * 1.3 + M * 0.72, b ? -0.62 : -0.62 * M, 0, 1 - 0.38 * M, 0),
          (v.roll = b ? Yr(S) * 44 : M * 6),
          f('a', b, () => p(0.3)),
          b &&
            g < 0.85 &&
            Math.random() < 0.5 &&
            puff(
              $e + (Math.random() - 0.5) * 1.6,
              1.4 + Math.random(),
              hi - 0.5,
              (Math.random() - 0.5) * 1.5,
              1 + Math.random(),
              1,
              0.16,
              1.1,
              gs,
              -1,
            ),
          (y.arm = g < 0.3 ? Zt(g / 0.3) : 0),
          (y.lean = g > 0.4 ? Math.sin(x * 7) * 0.12 : 0.3 * M));
      },
      bones(g, x, y) {
        let M = _t(g, 0.05, 0.3),
          b = _t(g, 0.3, 0.6),
          S = _t(g, 0.68, 0.92);
        (g < 0.3
          ? d(v, $e + (zi - $e - 0.45) * M, Zt(M) * 1.8 + M * 1.9, 0.3, 0.5, 1 - 0.75 * M, M * 8)
          : g < 0.68
            ? _(v, !1)
            : (f('burp', !0, () => {
                (v.bare(!0), v.effect(''), _o(zi - 0.8, 2.6, hi + 0.4, 10), rr(zi - 0.9, 2.6, hi + 0.4, 34), p(0.5));
              }),
              d(v, zi - 0.7 + ($e - zi + 0.7) * S, 2.1 * (1 - S) + Zt(S) * 1.1, 0.3, 0.1, 0.5 + 0.5 * S, S < 1 ? S * 6.28 : 0),
              _(v, !0)),
          f('chomp', g > 0.28, () => {
            (_o(zi - 0.6, 2.7, hi + 0.6, 24), p(0.6));
          }),
          (y.roar = g < 0.28 || (g > 0.62 && g < 0.8) ? 1 : 0),
          (y.gulp = g > 0.28 && g < 0.7 ? 0.7 + 0.3 * Math.sin(g * 60) : 0),
          (y.lean = g < 0.3 ? 0.5 * M : g > 0.62 && g < 0.8 ? 0.4 : -0.1),
          (y.yaw = -0.75 + 0.45 * b));
      },
      cooked(g, x, y) {
        let M = _t(g, 0.05, 0.26),
          b = _t(g, 0.26, 0.7),
          S = _t(g, 0.72, 0.9),
          T = b > 0 && b < 1 ? Math.sin(x * 80) * 0.06 : 0;
        ((h.boil.visible = !0),
          (h.boil.position.x = $e + T),
          h.boil.scale.set(1 + Math.abs(T), 1 - T, 1),
          g < 0.26
            ? d(v, $e, Zt(M) * 1.3 + M * 0.8, -0.9 * M, 0, 1 - 0.55 * M, M * 6.28)
            : g < 0.72
              ? _(v, !1)
              : (f('pop', !0, () => {
                  (v.effect('coal'), p(0.55), rr($e, 1.2, hi, 26, Hg));
                }),
                d(v, $e, (1 - S) * 0.9 + Zt(S) * 1.4, -0.7 + 1.1 * S, 0.1, 0.5 + 0.5 * S, S < 1 ? S * 6.28 : 0),
                _(v, !0)),
          ((b > 0 && b < 1) || g > 0.85) &&
            puff(
              g > 0.85 ? $e : $e + 0.4,
              g > 0.85 ? 1.9 : 4.2,
              hi + (g > 0.85 ? 0.4 : -2.1),
              (Math.random() - 0.5) * 0.8,
              1.6,
              0,
              0.26,
              1.2,
              Hg,
              -1.5,
            ),
          (y.arm = g < 0.26 ? Zt(g / 0.26) : b > 0 && b < 1 ? Math.abs(Math.sin(x * 9)) * 0.4 : 0),
          (y.lean = g < 0.26 ? 0.4 * M : 0));
      },
      yanked(g, x, y) {
        let M = _t(g, 0.03, 0.2),
          b = _t(g, 0.24, 0.62),
          S = Math.floor(b * 4) / 4 + Yr(_t((b * 4) % 1, 0.5, 1)) / 4,
          T = b >= 1 ? 1 : S;
        h.pipe.visible = h.lid.visible = !0;
        let w = _t(g, 0.7, 0.76);
        (h.lid.position.set($e, 0.1 + (w >= 1 ? 1.12 : 1.75), -1.3 - (w >= 1 ? 0 : 0.95)),
          (h.lid.rotation.x = w >= 1 ? 0 : -1.35),
          d(v, $e + (g < 0.62 && g > 0.2 ? Math.sin(x * 50) * 0.05 : 0), Zt(M) * 1.4 + M * 0.75 - T * 2.9, -1.3 * M, 0.1, 1),
          _(v, g < 0.63),
          [0.36, 0.45, 0.55, 0.62].forEach((A, D) =>
            f('y' + D, g > A, () => {
              (p(0.25), rr($e, 1.5, hi - 1, 12), D > 1 && _o($e, 1.4, hi - 0.8, 12));
            }),
          ),
          f('lid', w >= 1, () => p(0.5)));
        let E = _t(g, 0.78, 0.98);
        ((h.scarf.visible = E > 0),
          h.scarf.position.set($e + E * 0.5, 0.25 + (1 - E) * 1.1 + Zt(E) * 1.6, -1.1 + E * 1.7),
          (h.scarf.rotation.z = (1 - E) * 7),
          (y.x = zi - 0.35 * b),
          (y.z = -0.8 * b),
          (y.lean = 0.55 * Zt(b)),
          (y.arm = 0.6 * Math.abs(Math.sin(b * 12))));
      },
      pancake(g, x, y) {
        let M = Yr(_t(g, 0.05, 0.3)),
          b = _t(g, 0.42, 0.55),
          S = b >= 1,
          T = _t(g, 0.66, 0.8);
        ((y.x = S ? $e + (zi - $e) * Yr(T) : zi + ($e - zi) * M),
          (y.y = S ? Zt(T) * 1.4 : M * 3.4 * (1 - b * b)),
          (y.arm = S ? 0 : M),
          (y.squash = S ? Zt(_t(g, 0.55, 0.66)) * 0.9 : 0),
          (y.lean = S ? 0 : -0.2 * M),
          d(v, $e, 0, S ? 0.25 : 0, 0.1 + (S ? 0 : Math.sin(x * 34) * 0.14), 1),
          (v.flat = S ? 0.12 + 0.05 * Math.abs(Math.sin((g - 0.55) * 26)) * (1 - T) : 1),
          f('flop', S, () => {
            (p(0.85), rr($e, 0.5, hi + 0.6, 30, gs, 6), beep(90, 0.35, 'square', 0.16, 40));
          }));
      },
      yeet(g, x, y) {
        let M = Yr(_t(g, 0.05, 0.32)),
          b = _t(g, 0.36, 0.44),
          S = _t(g, 0.42, 0.78);
        ((y.x = zi - 0.7 * b),
          (y.yaw = -0.75 + 1.5 * M * (1 - b) - 1.2 * b),
          (y.arm = 0.9 * M),
          (y.lean = -0.4 * M * (1 - b) + 0.6 * b * (1 - _t(g, 0.5, 0.7))),
          d(v, $e - S * 0.7, 4.6 * Math.sin(S * 1.75), -S * 4.4, 0.1, 1 - 0.8 * S, S * 26),
          _(v, g < 0.78),
          f('whack', g > 0.42, () => {
            (p(0.7), rr($e, 1.2, hi + 0.4, 26), beep(500, 0.4, 'triangle', 0.12, 1500));
          }),
          f('ding', g > 0.78, () => {
            for (let T = 0; T < 7; T++)
              puff($e - 0.7, 4.9, hi - 4.3, Math.cos(T * 0.9) * 2.2, Math.sin(T * 0.9) * 2.2, 0, 0.3, 0.5, new ie('#fff6b0'), 0);
            beep(1760, 0.3, 'triangle', 0.1);
          }),
          h.star && ((h.star.visible = g > 0.78 && g < 0.97), h.star.scale.setScalar(Zt(_t(g, 0.78, 0.95))), (h.star.rotation.z = g * 5)));
      },
      shatter(g, x, y) {
        let M = Yr(_t(g, 0.05, 0.3)),
          b = g > 0.56,
          S = (g - 0.56) * 1.9;
        ((h.cube.visible = !b && M > 0),
          h.cube.scale.set(1, Math.max(0.02, M), 1),
          (h.cube.position.y = 0.1 + 1.1 * M),
          d(v, $e, 0.05, 0, g < 0.3 ? Math.sin(x * 40) * 0.12 * (1 - M) : 0.1),
          _(v, !b),
          f('f', M > 0.05, () => rr($e, 0.8, hi + 0.8, 18, Gg)),
          f('h', b, () => {
            (p(0.7), rr($e, 1.2, hi + 0.3, 34, Gg, 6), _o($e, 1.1, hi + 0.3, 14));
          }),
          h.bits.forEach(w => {
            if (((w.visible = b), b)) {
              let [E, A, D] = w.userData.v;
              (w.position.set($e + E * Math.min(S, 0.7) * 0.8, Math.max(0.28, 1.2 + A * S - 7 * S * S), D * Math.min(S, 0.7) * 0.7),
                w.rotation.set(Math.min(S, 0.8) * E, Math.min(S, 0.8) * A, 0));
            }
          }));
        let T = _t(g, 0.36, 0.56);
        ((y.arm = b ? 0 : T), (y.x = zi - 0.6 * Zt(_t(g, 0.45, 0.75))), (y.lean = b ? 0.7 * (1 - _t(g, 0.6, 0.8)) : -0.35 * T));
      },
    }[t];
  return (
    (u.step = (g, x, y) => {
      ((u.t = g), (l.rotation.z = g * 0.25), (v.look = e.look = null), (v.roll = 0), (v.flat = 1));
      for (let T in h) T !== 'bits' && (h[T].visible = !1);
      let M = g > 1.05,
        b = _t(g, 1.75, 3.45);
      if (
        (_(e, !M),
        _(v, !0),
        (v.scared = g > 1.15 ? 1 : 0),
        t === 'spin' && (h.wash.visible = !0),
        t === 'cooked' && (h.boil.visible = !0),
        t === 'yanked' && ((h.pipe.visible = h.lid.visible = !0), h.lid.position.set($e, 1.85, -2.25), (h.lid.rotation.x = -1.35)),
        t === 'barrel' && ((h.barrel.visible = !0), h.barrel.position.set($e, 0.1, -1.5)),
        !M)
      ) {
        let T = Yr(g / 0.65);
        ((e.bob = g * 16),
          d(
            e,
            3.8 + (zi - 3.8) * T + (g > 0.7 ? Math.sin(g * 70) * 0.06 : 0),
            Math.abs(Math.sin(g * 13)) * 0.1 * (1 - T),
            0,
            -0.7 * T - 0.6 * (1 - T),
            1 + (g > 0.7 ? (g - 0.7) * 0.5 : 0),
          ),
          e.pose(y, x));
      }
      let S = {
        x: zi,
        y: 0,
        z: 0,
        yaw: -0.75,
        size: 1 + 0.72 * rf((g - 1.05) / 0.5),
        roar: 0,
        arm: 0,
        lean: 0,
        gulp: 0,
        t: y,
      };
      if (M) {
        f('rip', !0, () => {
          (rr(zi, 1.1, hi + 0.4, 40, null, 6), p(0.4));
        });
        let T = Zt(_t(g, 1.1, 1.8));
        ((S.roar = kl(T * 1.5)), (S.arm = T), (S.lean = -0.15 * T), f('roar', g > 1.2, () => p(0.45)));
      }
      (b > 0 ? m(b, y, S) : d(v, $e, M ? Zt(_t(g, 1.1, 1.4)) * 0.7 : 0, 0, g < 1.1 ? -0.35 : 0.9, 1),
        g > 3.45 && ((S.lean = Math.sin(y * 6) * 0.06), (S.roar = Math.max(S.roar, 0.18))),
        v.pose(y, x),
        v.roll && (v.p.tilt.rotation.z = v.roll),
        v.flat < 1 && v.p.g.scale.set(1.5, v.flat, 1.5),
        (r.g.visible = M),
        r.g.position.set(S.x, 0.1 + S.y, hi + S.z),
        r.g.rotation.set(0, S.yaw, 0),
        r.pose(S));
    }),
    u
  );
}
var filmShot = t => ({
  p: [0.2, 3.1, hi + (t ? 11.5 : 10)],
  l: [0, 1.75, hi],
  w: 1,
  fov: t ? 48 : 34,
});
function filmEnd() {
  if (Cn) {
    (scene.remove(Cn.root),
      Cn.root.traverse(t => {
        t.geometry?.dispose?.();
      }));
    for (let t of [Cn.killer, Cn.victim]) ((t.big = t.bigTo = 1), (t.spin = 0), (t.scared = 0), (t.roll = 0), t.bare(!1), t.effect(''));
    ((Cn.seal.g.visible = !1), (Cn = null));
  }
}
var $ = t => document.querySelector(t),
  nf = '#0b2b3c',
  In = 0.13,
  store = (t, e) => {
    try {
      return e === void 0 ? localStorage.getItem(t) : localStorage.setItem(t, e);
    } catch {
      return null;
    }
  },
  clamp = (t, e = 0, i = 1) => Math.max(e, Math.min(i, t)),
  sf = new L(),
  G = null,
  roleWish = store('oti-role') || 'any',
  ultra = store('oti-ultra') === '1',
  botLevel = Math.min(2, Math.max(0, +(store('oti-lvl') ?? 1) | 0)),
  job = null,
  picked = -1,
  drift = null,
  clock = 0,
  overIn = 0,
  introT = 0,
  loaded = !1,
  audio,
  muted = store('oti-mute') === '1';
function beep(t, e = 0.12, i = 'triangle', r = 0.08, a = t) {
  if (!muted)
    try {
      ((audio ||= new (window.AudioContext || window.webkitAudioContext)()), audio.resume?.());
      let n = audio.createOscillator(),
        s = audio.createGain(),
        o = audio.currentTime;
      ((n.type = i),
        n.frequency.setValueAtTime(t, o),
        n.frequency.exponentialRampToValueAtTime(a, o + e),
        s.gain.setValueAtTime(r, o),
        s.gain.exponentialRampToValueAtTime(1e-4, o + e),
        n.connect(s).connect(audio.destination),
        n.start(),
        n.stop(o + e));
    } catch {}
}
var tune = (...t) => t.forEach((e, i) => setTimeout(() => beep(e, 0.16), i * 95)),
  buzz = t => {
    try {
      navigator.vibrate?.(t);
    } catch {}
  },
  birds = BIRDS.map(([, t, e], i) => {
    let r = new fg(t, {
      h: e,
      p: i % 2 ? 'stripe' : 'solid',
      x: 'none',
      e: 'none',
    });
    return ((r.y = In), (r.bob = i), r);
  }),
  showBird = (t, e) => {
    birds[t].p.g.visible = e;
  },
  ghost = new fg(BIRDS[0][1], {
    h: BIRDS[0][2],
    p: 'solid',
    x: 'none',
    e: 'none',
  });
ghost.bob = 0;
var sealObj,
  movie = null,
  paceWish = clamp(+(store('oti-pace') ?? 1) | 0, 0, 3),
  bodyObj = [],
  loadObj = [],
  faces = [],
  sealFace,
  RE = new ie('#22333d'),
  jg = new ie('#ffffff'),
  CE = new ie('#e8f2f6'),
  IE = (t, e, i, r, a = 3) => {
    for (let n = 0; n < i; n++)
      puff(
        t + (Math.random() - 0.5) * 0.6,
        0.6 + Math.random(),
        e + (Math.random() - 0.5) * 0.6,
        (Math.random() - 0.5) * 4,
        Math.random() * a,
        (Math.random() - 0.5) * 4,
        0.14 + Math.random() * 0.14,
        1.1,
        r || (n % 2 ? RE : jg),
        5,
      );
  };
function LE(t) {
  let e = bodyShape(t.kind, BIRDS[t.i][3]);
  (e.position.set(t.x, 0, t.z),
    (e.visible = !1),
    bodyObj.push({
      b: t,
      k: e,
      set: !1,
    }));
}
function layBody(t) {
  let { b: e } = t,
    i = birds[e.i];
  ((t.set = !0),
    i.bare(e.kind === 'bones'),
    i.effect(e.kind === 'cooked' ? 'coal' : ''),
    (i.scared = 0),
    (i.spin = 0),
    (i.flat = e.kind === 'pancake'),
    (i.x = e.x),
    (i.z = e.z),
    (i.yaw = i.face = 0.2),
    (i.y = e.kind === 'snowman' ? 0.72 : e.kind === 'barrel' ? 0.42 : e.kind === 'spin' ? 0.52 : In),
    (i.big = i.bigTo = e.kind === 'spin' ? 0.55 : 1),
    e.kind === 'spin' && (i.z += 0.08),
    (i.gone = ['yanked', 'snowball', 'shatter', 'yeet'].includes(e.kind)));
}
function clearBodies() {
  (bodyObj.forEach(t => {
    scene.remove(t.k);
  }),
    (bodyObj = []));
}
var Gl = new Qi(),
  uf = [];
function buildPrints() {
  let t = (r, a = 10) => new ge(r, r, 0.012, a),
    e = [
      new Gt(0.17, 0.3, 3).rotateX(-Math.PI / 2).scale(1, 0.05, 1),
      t(0.12).scale(0.8, 1, 1.5),
      t(0.2).scale(0.75, 1, 1.6),
      t(0.12, 6).scale(1.1, 1, 1.1),
      t(0.4).scale(0.9, 1, 1.3),
    ],
    i = new ai({
      color: '#7fa9c9',
    });
  e.forEach(r => {
    let a = new Ys(r, i, 720);
    ((a.count = 0), (a.frustumCulled = !1), scene.add(a), uf.push(a));
  });
}
var puddleObj = [],
  darkC = $('#dark'),
  darkX = darkC.getContext('2d'),
  tagBox = $('#tags'),
  sun = world.children.find(t => t.isDirectionalLight),
  toScreen = (t, e, i) => (sf.set(t, e, i).project(camera), [(sf.x * 0.5 + 0.5) * innerWidth, (0.5 - sf.y * 0.5) * innerHeight]),
  camAt = {
    x: 1,
    z: 0,
    d: 20,
  },
  tagEls = [];
// the shadow map moves in whole dots, so that edges stand still while the camera glides
const SHADE = 14,
  steadyAt = new L();
function steady(x, z) {
  const q = (SHADE * 2) / (sun.shadow.mapSize.x || 1024),
    f = ff.clone().normalize(),
    a = new L(0, 1, 0).cross(f).normalize(),
    b = f.clone().cross(a);
  steadyAt.set(x, 0, z);
  const u = steadyAt.dot(a),
    v = steadyAt.dot(b);
  return steadyAt.addScaledVector(a, Math.round(u / q) * q - u).addScaledVector(b, Math.round(v / q) * q - v);
}
function drawDark(t) {
  if (darkC.width !== innerWidth || darkC.height !== innerHeight) ((darkC.width = innerWidth), (darkC.height = innerHeight));
  darkX.clearRect(0, 0, darkC.width, darkC.height);
  if (!t || drift || G.ph === 'over' || G.ph === 'council') return;
  const K = 0.25,
    w = Math.ceil(innerWidth * K),
    h = Math.ceil(innerHeight * K);
  if (softC.width !== w || softC.height !== h) ((softC.width = w), (softC.height = h));
  const far = SIGHT * (t.i === G.seal ? G.cfg.seeS : G.cfg.seeP) * (t.i !== G.seal && !t.out && G.blow > 0 && roomOf(t) < 0 ? 0.62 : 1),
    e = t.out ? 16 : Math.max(4, far);
  const here = roomOf(t),
    i = WALLS.filter(
      n =>
        Math.min(n.s[0], n.s[2]) < t.x + e &&
        Math.max(n.s[0], n.s[2]) > t.x - e &&
        Math.min(n.s[1], n.s[3]) < t.z + e &&
        Math.max(n.s[1], n.s[3]) > t.z - e,
    )
      .map(n => n.s)
      .concat(
        G.doors
          .filter(n => {
            const s = roomOf({ x: n.x + (n.v ? 0.6 : 0), z: n.z + (n.v ? 0 : 0.6) }),
              o = roomOf({ x: n.x - (n.v ? 0.6 : 0), z: n.z - (n.v ? 0 : 0.6) });
            return n.o < 0.5 || here < 0 || (s >= 0 && o >= 0);
          })
          .map(doorSeg),
      ),
    r = [];
  for (let n = 0; n < 48; n++) r.push(n * 0.1309);
  for (let n of i)
    for (let s of [0, 2]) {
      const o = Math.atan2(n[s + 1] - t.z, n[s] - t.x);
      r.push(o - 0.002, o, o + 0.002);
    }
  const a = r
    .map(n => ((n % 6.28319) + 6.28319) % 6.28319)
    .sort((n, s) => n - s)
    .map(n => {
      const s = Math.cos(n) * e,
        o = Math.sin(n) * e,
        l = t.out ? 1 : rayHit(t.x, t.z, t.x + s, t.z + o, i),
        c = l < 1 ? l + 0.3 / e : 1;
      // a wall you face is seen to its full height, paper, posters and all
      const hx = t.x + s * l,
        hz = t.z + o * l,
        faces = l < 1 && o < 0 && i.some(q => q[1] === q[3] && Math.abs(q[1] - hz) < 0.05 && hx > Math.min(q[0], q[2]) - 0.05 && hx < Math.max(q[0], q[2]) + 0.05);
      return toScreen(t.x + s * c, faces ? 1.75 : l < 1 ? 0.5 : 0.1, faces ? hz : t.z + o * c);
    });
  const [cx, cy] = toScreen(t.x, 0.3, t.z),
    R = Math.abs(toScreen(t.x + e, 0.3, t.z)[0] - cx) * K;
  softX.globalCompositeOperation = 'source-over';
  softX.clearRect(0, 0, w, h);
  softX.fillStyle = 'rgba(12,20,84,.72)';
  softX.fillRect(0, 0, w, h);
  // cut out what can be seen, fading towards the limit of sight
  softX.globalCompositeOperation = 'destination-out';
  const g = softX.createRadialGradient(cx * K, cy * K, R * 0.45, cx * K, cy * K, Math.max(R, 1));
  g.addColorStop(0, 'rgba(0,0,0,1)');
  g.addColorStop(0.7, 'rgba(0,0,0,.86)');
  g.addColorStop(1, 'rgba(0,0,0,.1)');
  softX.fillStyle = g;
  softX.beginPath();
  a.forEach(([x, y], s) => (s ? softX.lineTo(x * K, y * K) : softX.moveTo(x * K, y * K)));
  softX.closePath();
  softX.fill();
  darkX.imageSmoothingEnabled = !0;
  darkX.imageSmoothingQuality = 'high';
  darkX.drawImage(softC, 0, 0, innerWidth, innerHeight);
}
var visible = t => {
  const e = G.p[0],
    v = eye();
  if (t === e || t === v) return !0;
  if (G.ph !== 'play') return !0;
  if (v !== e) return sees(G, v, t);
  return e.out ? roomOf(t) === roomOf(e) || roomOf(t) < 0 : sees(G, e, t);
};
function draw(t) {
  let e = G
      ? eye()
      : {
          x: -4,
          z: 8,
        },
    i = innerHeight > innerWidth;
  stationTick(G, G?.ph === 'council' ? TABLE : e, clock, t);
  G && footstep(e);
  decor?.tick(clock, t, movie || drift ? null : G, G ? e : null);
  air();
  let r = [];
  if (!G)
    BIRDS.forEach((f, d) => {
      let _ = birds[d];
      (showBird(d, !0),
        _.bare(!1),
        _.effect(''),
        _.haunt(!1),
        (_.x = -8.4 + d * 1.32),
        (_.z = 7.6 + (d % 2) * 0.9),
        (_.y = In),
        (_.look = [_.x, 50]),
        (_.yaw = _.face = 0),
        _.pose(clock, t));
    });
  else if (!drift)
    for (let f of G.p) {
      let d = birds[f.i],
        _ = bodyObj.find(x => x.b.i === f.i);
      if (_) {
        let x = visible(_.b),
          y = (G.t - _.b.t) / BITETIME;
        if (
          (!_.set &&
            y > 0.56 &&
            (layBody(_), x && (G.ultra ? (rr(_.b.x, 1, _.b.z, 30), _o(_.b.x, 1, _.b.z)) : rr(_.b.x, 1, _.b.z, 30, jg), (camCtl.shake = 0.35))),
          (_.k.visible = x && _.set),
          showBird(f.i, x && !(_.set && d.gone)),
          (d.look = null),
          !_.set)
        ) {
          let M = G.p[G.seal];
          ((d.x = _.b.x + Math.sin(clock * 55) * 0.05),
            (d.z = _.b.z),
            (d.y = In + Math.sin(clamp(y / 0.3) * 3.14) * 0.6),
            (d.yaw = d.face = Math.atan2(M.x - _.b.x, M.z - _.b.z)),
            (d.scared = 1));
        }
        (d.pose(clock, t),
          _.set && _.b.kind === 'bones' && (d.p.tilt.rotation.x = 0.12),
          _.set && _.b.kind === 'pancake' && d.p.g.scale.set(1.5, 0.13, 1.5));
        continue;
      }
      if (f.out) {
        showBird(f.i, !1);
        continue;
      }
      let p = visible(f) && !f.pipe && !(f.show > 0);
      if ((showBird(f.i, p), !p && f.i)) continue;
      let v = Math.hypot(f.vx, f.vz),
        m = clamp(v / WALK);
      ((d.bob += t * 13 * m), (d.x = f.x), (d.z = f.z), (d.y = In + Math.abs(Math.sin(d.bob)) * 0.1 * m));
      let g = Math.atan2(Math.sin(f.yaw - d.yaw), Math.cos(f.yaw - d.yaw));
      ((d.yaw += g * Math.min(1, t * 12)),
        (d.face = d.yaw),
        (d.look = null),
        d.effect(f.frozen ? 'stone' : ''),
        d.pose(clock, t),
        (d.p.tilt.rotation.z += Math.sin(d.bob) * 0.13 * m),
        (f.work > 0 || (f.i === 0 && job)) && (d.p.tilt.rotation.x += 0.12 + Math.sin(clock * 11) * 0.09),
        !f.frozen && (f.fake > 0 || (f.warm < 38 && f.i !== G.seal)) && (d.p.g.position.x += Math.sin(clock * 60) * 0.035),
        (loadObj[f.i].visible = !!f.carry),
        (loadObj[f.i].children[0].visible = f.carry === 2),
        (loadObj[f.i].material.visible = f.carry !== 2),
        loadObj[f.i].position.set(f.x, 2.15, f.z),
        (loadObj[f.i].rotation.y = d.yaw + 1.57),
        r.push([f, d]));
    }
  {
    let f = G && !drift && !movie && e.out && G.ph === 'play' && !(G.t - (e.outT ??= G.t) < 1.2);
    ((ghost.p.g.visible = !!f),
      f &&
        (ghost.haunt(!0),
        (ghost.x = e.x),
        (ghost.z = e.z),
        (ghost.y = 0.7 + Math.sin(clock * 2) * 0.15),
        (ghost.yaw = ghost.face = e.yaw),
        ghost.pose(clock, t),
        r.push([e, ghost])));
  }
  if (
    (loadObj.forEach((f, d) => {
      (!G || drift || !G.p[d].carry || !birds[d].p.g.visible) && (f.visible = !1);
    }),
    G && !drift && !movie)
  ) {
    let f = G.p[G.seal];
    ((sealObj.g.visible = !1), f.show > 0 && !f.out && visible(f) && lunge(sealObj, 1 - f.show / BITETIME, f.x, f.z, f.yaw, clock));
  }
  let a = [0, 0, 0, 0, 0];
  if (G)
    for (let f of G.prints) {
      let d = uf[f.k],
        _ = (G.t - f.t) / (G.blow ? 22 : 50),
        p = clamp((1 - _) * 2.5);
      (Gl.position.set(f.x, 0.112, f.z), (Gl.rotation.y = f.a), Gl.scale.set(p, 1, p), Gl.updateMatrix(), d.setMatrixAt(a[f.k]++, Gl.matrix));
    }
  (uf.forEach((f, d) => {
    ((f.count = a[d]), (f.instanceMatrix.needsUpdate = !0));
  }),
    puddleObj.forEach((f, d) => {
      let _ = G?.puddles[d];
      if (((f.visible = !!_ && roomOf(_) === roomOf(e)), _)) {
        f.position.set(_.x, In + 0.02, _.z);
        let p = clamp((14 - (G.t - _.t)) / 4);
        f.scale.set(p, 1, p * 0.7);
      }
    }));
  let n = e.x,
    s = e.z,
    o = i ? 22 : 16.5,
    l = 0.99,
    h = 0;
  if (
    ((camCtl.pad = {
      t: 0,
      r: 0,
      b: 0,
    }),
    G
      ? G.ph === 'council'
        ? ((n = TABLE.x), (s = TABLE.z), (o = 17), (camCtl.pad.b = $('#coun').offsetHeight * 0.95))
        : G.ph === 'over' && (camCtl.pad.b = $('#end').offsetHeight * 0.9)
      : ((n = -4.4), (s = 8), (o = i ? 20 : 12), (l = 0.42), (h = -0.75), (camCtl.pad.b = $('#home').offsetHeight * (i ? 0.95 : 0))),
    movie)
  )
    (birds.forEach((f, d) => showBird(d, !1)),
      loadObj.forEach(f => (f.visible = !1)),
      movie.f.step(movie.t, t * (Ol / 1.5), clock),
      (camCtl.track = filmShot(i)),
      (camAt.jump = 1));
  else if (drift) {
    let f = drift.t,
      d = 36 + f * 0.5;
    (drift.r.position.set(0, 0.05 + Math.sin(clock * 1.5) * 0.06, d), (drift.r.rotation.z = Math.sin(clock * 1.2) * 0.05));
    let _ = drift.i === G.seal && f > 2;
    ((sealObj.g.visible = _),
      sealObj.g.position.set(0, 0.3, d),
      sealObj.g.rotation.set(0, 0.3 + Math.sin(clock * 3) * 0.1, 0),
      sealObj.pose({
        size: 1.1 + 0.3 * Math.min(1, (f - 2) * 4),
        roar: _ && f < 3 ? 1 : 0.15,
        arm: _ && f < 3 ? 0.9 : 0.2 + 0.2 * Math.sin(clock * 9),
        t: clock,
      }),
      birds.forEach((v, m) => showBird(m, m === drift.i && !_)));
    let p = birds[drift.i];
    ((p.x = 0),
      (p.z = d),
      (p.y = 0.35),
      (p.yaw = p.face = 0.2),
      (p.look = null),
      p.pose(clock, t),
      (camCtl.track = {
        p: [1.5, 3.2, d + 8.5],
        l: [0, 1.4, d],
        w: 1,
        fov: i ? 46 : 36,
      }),
      (camAt.jump = 1));
  } else {
    let f = camAt.jump ? 1 : 1 - Math.exp(-t * 7);
    ((camAt.jump = 0),
      (camAt.x += (n - camAt.x) * f),
      (camAt.z += (s - camAt.z) * f),
      (camAt.d += (o - camAt.d) * f),
      (camCtl.track = {
        p: [camAt.x, h + Math.sin(l) * camAt.d, camAt.z + Math.cos(l) * camAt.d],
        l: [camAt.x, h, camAt.z],
        w: 1,
        fov: i ? 48 : 42,
      }));
  }
  let c = movie ? [0, 90] : drift ? [0, 37] : [camAt.x, camAt.z];
  setGlow(decor.lamps(G, G?.ph === 'council' ? TABLE : e, clock));
  (sun.target.position.copy(steady(c[0], c[1])),
    sun.position.copy(ff).add(sun.target.position),
    sun.target.updateMatrixWorld(),
    render(clock, t),
    drawDark(G && !movie ? e : null),
    tagEls.forEach((f, d) => {
      let _ = r.find(v => v[0].i === d),
        p = _ && _[1].p.g.visible && G.ph === 'play' && !drift && !movie;
      if (((f.hidden = !p), p)) {
        let [v, m] = toScreen(_[0].x, 2, _[0].z);
        f.style.transform = `translate(${v.toFixed(1)}px,${m.toFixed(1)}px) translate(-50%,-100%)`;
      }
    }));
  let u = [];
  if (G?.ph === 'play' && !drift && !movie && e === G.p[0] && !e.pipe)
    for (let f of G.sites)
      !e.carry && ready(G, f, e) && roomOf(f) === roomOf(e) && dist(f, e) < 14 && u.push(toScreen(f.x, 2 + Math.sin(clock * 4) * 0.1, f.z));
  (e.carry && roomOf(e) === (e.carry === 2 ? 12 : 6) && u.push(toScreen(dropAt(e).x, 2, dropAt(e).z)),
    marks.forEach((f, d) => {
      ((f.hidden = !u[d]), u[d] && (f.style.transform = `translate(${u[d][0].toFixed(1)}px,${u[d][1].toFixed(1)}px)`));
    }));
}
var ff = new L(1, 1, 1),
  marks = Array.from(
    {
      length: 6,
    },
    () => {
      let t = document.createElement('i');
      return ((t.className = 'mark'), tagBox.append(t), t);
    },
  );
tagEls = BIRDS.map(([t, , , e]) => {
  let i = document.createElement('div');
  return ((i.className = 'tag'), (i.textContent = t), i.style.setProperty('--c', e), tagBox.append(i), i);
});
var stick = {
    on: !1,
    x: 0,
    y: 0,
    dx: 0,
    dy: 0,
  },
  keys = {},
  viewC = $('#view'),
  stickEl = $('#stick'),
  stickDraw = () => {
    ((stickEl.hidden = !stick.on),
      (stickEl.style.transform = `translate(${stick.x}px,${stick.y}px)`),
      (stickEl.firstElementChild.style.transform = `translate(${stick.dx * 40}px,${stick.dy * 40}px)`));
  };
(viewC.addEventListener('pointerdown', t => {
  if (!(!G || stick.on || G.ph !== 'play')) {
    ((stick.on = !0), (stick.id = t.pointerId), (stick.x = t.clientX), (stick.y = t.clientY), (stick.dx = stick.dy = 0));
    try {
      viewC.setPointerCapture(t.pointerId);
    } catch {}
    stickDraw();
  }
}),
  viewC.addEventListener('pointermove', t => {
    if (t.pointerId !== stick.id || !stick.on) return;
    let e = (t.clientX - stick.x) / 42,
      i = (t.clientY - stick.y) / 42,
      r = Math.max(1, Math.hypot(e, i));
    ((stick.dx = e / r), (stick.dy = i / r), stickDraw());
  }));
var stickOff = () => {
  ((stick.on = !1), (stick.dx = stick.dy = 0), stickDraw());
};
for (let t of ['pointerup', 'pointercancel'])
  viewC.addEventListener(t, e => {
    e.pointerId === stick.id && stickOff();
  });
(addEventListener('keydown', t => {
  let e = t.key.toLowerCase();
  if (!(t.repeat || t.target.tagName === 'INPUT')) {
    if (movie) return skipFilm();
    ((keys[e] = 1),
      !(!G || G.ph !== 'play' || job || introT > 0) &&
        ((e === ' ' || e === 'e') && (t.preventDefault(), useAct()), e === 'q' && useBite(), e === 'f' && usePipe()));
  }
}),
  addEventListener('keyup', t => (keys[t.key.toLowerCase()] = 0)),
  addEventListener('blur', () => {
    for (let t in keys) keys[t] = 0;
  }));
var held = (...t) => t.some(e => keys[e]),
  steer = () => ({
    x: stick.dx + (held('d', 'arrowright') ? 1 : 0) - (held('a', 'arrowleft') ? 1 : 0),
    z: stick.dy + (held('s', 'arrowdown') ? 1 : 0) - (held('w', 'arrowup') ? 1 : 0),
    busy: !!job,
  });
function useAct() {
  let t = G.p[0];
  if (job) return;
  if (t.pipe) return leavePipe(G, t);
  let e = offer(G, t);
  if (!e) return decor?.toy(t)?.do();
  if (e.k === 'herring' && e.wait > 0) return;
  e.k === 'squawk'
    ? council(G, t, e.b)
    : e.k === 'herring'
      ? council(G, t, null)
      : e.k === 'drop'
        ? dropLoad(G, t)
        : e.k === 'door'
          ? pushDoor(G, e.d)
          : openJob(e.s);
}
function useBite() {
  let t = G.p[0],
    e = prey(G, t);
  e && !job && chomp(G, t, e);
}
function usePipe() {
  let t = G.p[0];
  job || (t.out ? gust(G, t) : t.pipe ? leavePipe(G, t) : G.seal === 0 ? enterPipe(G, t) : plugPipe(G, t));
}
function press(t, e) {
  let i = $(t);
  (i.addEventListener('pointerdown', r => {
    (r.preventDefault(), r.stopPropagation(), i.disabled || G?.ph !== 'play' || e());
  }),
    i.addEventListener('click', r => r.detail === 0 && !i.disabled && G?.ph === 'play' && e()));
}
(press('#act', useAct),
  press('#bite', useBite),
  press('#pipe', usePipe),
  press('#shiver', () => {
    ((G.p[0].fake = 3.5), toast('Brrr. Very convincing.'));
  }));
function ventsTick() {
  let t = G.p[0],
    e = !!t.pipe && G.ph === 'play' && !movie,
    i = $('#vents');
  if ((i.hidden === e && (i.hidden = !e), !e)) {
    vf = '';
    return;
  }
  let r = t.pipe.at + '|' + G.pipes.map(s => +(s.block > 0)),
    [a, n] = toScreen(t.x, 1, t.z);
  ((i.style.left = Math.max(112, Math.min(innerWidth - 112, a)) + 'px'),
    (i.style.top = Math.max(230, Math.min(innerHeight - 250, n)) + 'px'),
    r !== vf &&
      ((vf = r),
      i.replaceChildren(
        ...[...PIPELINKS[t.pipe.at]].map(s => {
          let o = PIPES[s],
            l = Math.atan2(o.z - t.z, o.x - t.x),
            h = document.createElement('button'),
            c = G.pipes[s].block > 0;
          return (
            (h.style.transform = `translate(-50%,-50%) translate(${Math.cos(l) * 86}px,${Math.sin(l) * 86}px)`),
            (h.innerHTML = `<svg viewBox="0 0 24 24" style="rotate:${l}rad"><path d="M3 9h9V3l10 9-10 9v-6H3z"/></svg>`),
            (h.disabled = c),
            h.setAttribute('aria-label', `${c ? 'Blocked: ' : 'Go to '}${the(whereIs(o))}`),
            h.addEventListener('pointerdown', u => {
              (u.preventDefault(), u.stopPropagation(), movePipe(G, G.p[0], s) && beep(170, 0.12, 'square', 0.05, 260));
            }),
            h.addEventListener('click', u => u.detail === 0 && movePipe(G, G.p[0], s)),
            h
          );
        }),
      )));
}
var vf = '',
  KIND = {
    egg: ['#ff8a9c', 'Warm an egg'],
    fish: ['#2f7df0', 'Grab a fish'],
    fire: ['#f2641c', 'Light a fire'],
    glass: ['#ffc51f', 'Aim a mirror'],
    drop: ['#2f7df0', 'Drop your fish here'],
    depot: ['#a8743f', 'Drop your parcel here'],
    radio: ['#7ff0de', 'Tune the radio'],
    sort: ['#58a9ff', 'Sort the fish'],
    leak: ['#c8693a', 'Patch the leaks'],
    socks: ['#b79cff', 'Match the socks'],
    bolts: ['#9fb0ba', 'Fix the sled'],
    lab: ['#1fb574', 'Mix a potion'],
    scope: ['#22506c', 'Spot the whale'],
    parcel: ['#a8743f', 'Pick up a parcel'],
  },
  mapOpen = !1,
  xf = 0;
function setMap(t) {
  ((mapOpen = t), ($('#bigmap').hidden = !t), (xf = 0));
}
function mapTick(t) {
  let e = G?.ph === 'play' && !drift && !movie && !(introT > 0),
    i = G?.p[0];
  if ((($('#minimap').hidden = !e || mapOpen), (!e || i.pipe) && mapOpen && setMap(!1), !e || (xf -= t) > 0)) return;
  xf = 0.15;
  let r = c => (c + 30.5) * 6,
    a = c => (c + 23) * 6,
    n = i.carry ? [{ ...dropAt(i), k: i.carry === 2 ? 'depot' : 'drop' }] : G.sites.filter(c => ready(G, c, i)),
    s = [...n].sort((c, u) => dist(c, i) - dist(u, i))[0],
    o = roomOf(i),
    l = c =>
      `<svg viewBox="0 0 366 276" aria-hidden="true"><rect x="3" y="3" width="360" height="270" rx="46" fill="#dcebf3" stroke="#0b2b3c" stroke-width="${c ? 3 : 6}"/>${ROOMS.filter(
        u => !u.secret || u.i === o,
      )
        .map(u => {
          let f = u.n.split(' '),
            d = `x="${r(u.cx)}" text-anchor="middle" font-size="10.500" font-weight="700" fill="#0b2b3c" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"`;
          return `<rect x="${r(u.x)}" y="${a(u.z)}" width="${u.w * 6}" height="${u.d * 6}" rx="4" fill="${u.i === o ? '#fff3c4' : '#fff'}" stroke="#0b2b3c" stroke-width="${c ? 2 : 4}"/>`;
        })
        .join('')}${n
        .map(u => {
          let f = c ? 7 : 13;
          return (
            (u === s ? `<circle cx="${r(u.x)}" cy="${a(u.z)}" r="${f + 5}" fill="none" stroke="#e5341f" stroke-width="${c ? 3 : 5}"/>` : '') +
            `<circle cx="${r(u.x)}" cy="${a(u.z)}" r="${f}" fill="${KIND[u.k][0]}" stroke="#0b2b3c" stroke-width="${c ? 2 : 4}"/>`
          );
        })
        .join('')}${
        c
          ? ROOMS.filter(u => !u.secret)
              .map(u => {
                let f = u.n.split(' '),
                  d = `x="${r(u.cx)}" text-anchor="middle" font-size="10.500" font-weight="700" fill="#0b2b3c" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"`;
                return f.map((_, p) => `<text ${d} y="${a(u.z + u.d) - 5 - (f.length - 1 - p) * 11}">${_}</text>`).join('');
              })
              .join('')
          : ''
      }<path transform="translate(${r(i.x)} ${a(i.z)}) rotate(${180 - (i.yaw * 180) / Math.PI}) scale(${c ? 1 : 2})" d="M0-10 8 8 0 4-8 8Z" fill="#0b2b3c" stroke="#fff" stroke-width="2"/></svg>`;
  if (!mapOpen) return void ($('#minimap').innerHTML = l(!1));
  $('#mapS').innerHTML = l(!0);
  let h = {};
  for (let c of n) h[c.k] = (h[c.k] || 0) + 1;
  (($('#mapK').innerHTML =
    Object.entries(h)
      .map(([c, u]) => `<span><i style="background:${KIND[c][0]}"></i>${KIND[c][1]}${u > 1 ? ' \xD7' + u : ''}</span>`)
      .join('') || `<span>${'All done. Keep an eye on the others.'}</span>`),
    ($('#mapN').textContent = s
      ? s.k === 'drop'
        ? 'Take the fish to the galley.'
        : s.k === 'depot'
          ? 'Take the parcel to the sled garage.'
          : `Nearest: ${the(whereIs(s))}.`
      : ''));
}
(($('#minimap').onclick = () => setMap(!0)), ($('#bigmap').onclick = () => setMap(!1)));
function skipFilm() {
  movie && movie.t > 0.6 && (movie.t = Math.max(movie.t, Ol));
}
viewC.addEventListener('pointerdown', skipFilm);
var paceDraw = () => {
    (document.querySelectorAll('#pace button').forEach((t, e) => t.classList.toggle('on', e === paceWish)),
      ($('#spd').textContent = PACES[paceWish][1] + '\xD7'));
  },
  setPace = t => {
    ((paceWish = t), store('oti-pace', t), G && (G.pace = t), paceDraw());
  };
(($('#pace').onclick = t => {
  t.target.dataset.s && setPace(+t.target.dataset.s);
}),
  ($('#spd').onclick = () => {
    (setPace((paceWish + 1) % 4), toast('Speed: ' + PACES[paceWish][0].toLowerCase()));
  }),
  paceDraw());
var n2;
function toast(t, e = 2400) {
  let i = $('#toast');
  ((i.textContent = t), i.classList.add('on'), clearTimeout(n2), (n2 = setTimeout(() => i.classList.remove('on'), e)));
}
function openJob(t) {
  stickOff();
  job = { s: t, t: 0, v: 0, n: 0, a: Math.random() * 100 + 40, hold: 0 };
  job.goal = 120 + Math.random() * 120;
  if (t.k === 'glass') job.a = job.goal > 180 ? 40 : 320;
  JOBS[t.k]?.start?.(job);
  $('#mini').hidden = !1;
  $('#pad').hidden = $('#list').hidden = !0;
  $('#mT').textContent =
    JOBS[t.k]?.title ||
    {
      egg: 'Hold to warm it. Let go in the gold.',
      fish: 'Tap the slippery fish three times',
      fire: 'Rub the sticks, side to side',
      glass: 'Drag to aim warm light at the egg',
    }[t.k];
  jobDraw();
}
function closeJob(t) {
  let e = job?.s;
  job = null;
  $('#mini').hidden = !0;
  if (G?.ph !== 'play') return;
  $('#pad').hidden = $('#list').hidden = !1;
  const me = G.p[0];
  if (t && e && ready(G, e, me)) {
    doChore(G, me, e);
    if (e.k === 'fish') (toast('Take it to the blue larder in the galley'), beep(500, 0.1));
    if (e.k === 'parcel') (toast('Haul it to the sled garage, bottom right', 3200), beep(500, 0.1));
  }
}
$('#mX').onclick = () => closeJob(!1);
var jobBox = $('#mP');
(jobBox.addEventListener('pointerdown', t => {
  if ((t.preventDefault(), !job)) return;
  if (JOBS[job.s.k]) {
    job.hold = 1;
    JOBS[job.s.k].down?.(job, ...jobAt(t), beep);
    return;
  }
  let e = job.s.k,
    i = jobBox.getBoundingClientRect();
  if (((job.hold = 1), (job.px = t.clientX), e === 'fish')) {
    let r = ((t.clientX - i.left) / i.width) * 300,
      a = ((t.clientY - i.top) / i.height) * 150;
    Math.hypot(r - job.fx, a - job.fy) < 42 && (job.n++, beep(300 + job.n * 160, 0.09), (job.t += 1.7), job.n > 2 && closeJob(!0));
  }
  e === 'glass' && s2(t);
}),
  jobBox.addEventListener('pointermove', t => {
    if (job && job.hold && JOBS[job.s.k]) return JOBS[job.s.k].move?.(job, ...jobAt(t), beep);
    !job ||
      !job.hold ||
      (job.s.k === 'fire' &&
        ((job.v += Math.abs(t.clientX - job.px) / 900),
        (job.px = t.clientX),
        Math.random() < 0.2 && beep(120 + job.v * 200, 0.03, 'sawtooth', 0.03),
        job.v >= 1 && closeJob(!0)),
      job?.s.k === 'glass' && s2(t));
  }));
var s2 = t => {
  let e = jobBox.getBoundingClientRect();
  job.a = clamp((t.clientX - e.left) / e.width, 0.06, 0.94) * 360;
};
addEventListener('pointerup', () => {
  !job ||
    !job.hold ||
    ((job.hold = 0),
    job.s.k === 'egg' &&
      (job.v > 0.66 && job.v < 0.86
        ? closeJob(!0)
        : job.v > 0.05 && ((job.v = 0), beep(150, 0.2, 'sawtooth', 0.05), ($('#mT').textContent = 'Not quite. Hold, then let go in the gold.'))));
});
function jobTick(t) {
  if (!job) return;
  job.t += t;
  let e = job.s.k,
    J = JOBS[e];
  if (J) {
    J.tick?.(job, t, beep);
    if (job.say) (($('#mT').textContent = job.say), (job.say = ''));
    if (job.win) return (beep(780, 0.12), closeJob(!0));
  } else if (
    (e === 'egg' && job.hold && ((job.v += t * 0.55), job.v > 1 && ((job.v = 0), (job.hold = 0), ($('#mT').textContent = 'Too toasty! Try again.'))),
    e === 'fire' && (job.v = Math.max(0, job.v - t * 0.09)),
    e === 'glass' && ((job.on = Math.abs(job.a - job.goal) < 14 ? (job.on || 0) + t : 0), job.on > 0.7))
  )
    return closeJob(!0);
  if (!ready(G, job.s, G.p[0])) return closeJob(!1);
  jobDraw();
}
function jobDraw() {
  const J = JOBS[job.s.k];
  if (J) return void (jobBox.innerHTML = `<svg viewBox="0 0 300 150" preserveAspectRatio="none">${J.art(job)}</svg>`);
  let t = job.s.k,
    e = `stroke="${nf}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`,
    i = '';
  if (
    (t === 'egg' &&
      (i = `<path d="M75 25c30 0 42 45 42 70a42 38 0 0 1-84 0c0-25 12-70 42-70Z" fill="hsl(42 100% ${92 - job.v * 22}%)" ${e}/><rect x="150" y="62" width="130" height="28" rx="14" fill="#fff" ${e}/><rect x="236" y="64" width="26" height="24" fill="#ffc51f"/><rect x="${150 + job.v * 130 - 3}" y="52" width="7" height="48" rx="3" fill="#e5341f"/>`),
    t === 'fish' &&
      ((job.fx = 150 + Math.sin(job.t * 1.7) * 100),
      (job.fy = 75 + Math.sin(job.t * 2.9) * 38),
      (i = `<g transform="translate(${job.fx} ${job.fy}) scale(${Math.cos(job.t * 1.7) < 0 ? -1.9 : 1.9} 1.9)"><path d="m-14 0-11-9v18Z" fill="#6fb6d6" ${e}/><ellipse rx="17" ry="10" fill="#fff" ${e}/><circle cx="9" cy="-2" r="2.5" fill="${nf}"/></g><text x="16" y="136" font-size="17" font-weight="800" fill="${nf}">${job.n}/3</text>`)),
    t === 'fire' &&
      (i = `<path d="M150 ${88 - job.v * 72}q34 40 18 62h-36q-16-22 18-62Z" fill="#ff7b45" ${job.v > 0.15 ? e : 'opacity="0"'}/><g transform="rotate(${Math.sin(job.v * 50) * 10} 150 98)"><rect x="60" y="92" width="180" height="16" rx="7" fill="#a8743f" ${e}/></g><rect x="60" y="108" width="180" height="16" rx="7" fill="#8d5b32" ${e}/><rect x="60" y="134" width="${180 * job.v}" height="8" rx="4" fill="#e5341f"/>`),
    t === 'glass')
  ) {
    let r = a => (a / 360) * 300;
    i = `<path d="M150 0 L${r(job.a) - 20} 124 L${r(job.a) + 20} 124Z" fill="#fff6c4" opacity=".85"/><ellipse cx="150" cy="8" rx="30" ry="14" fill="#fff" ${e}/><path transform="translate(${r(job.goal)} 112)" d="M0-22c15 2 17 32 0 32s-15-30 0-32Z" fill="${job.on ? '#ffc51f' : '#fff3d6'}" ${e}/>`;
  }
  jobBox.innerHTML = `<svg viewBox="0 0 300 150" preserveAspectRatio="none">${i}</svg>`;
}
var talk = null,
  Mf = t => t[0].toUpperCase() + t.slice(1);
function rosterDraw(t, e, i) {
  t.replaceChildren(
    ...G.p.map(r => {
      let a = document.createElement('button'),
        n = document.createElement('span'),
        s = document.createElement('canvas');
      return (
        (s.width = 96),
        (s.height = 108),
        s.getContext('2d').drawImage(i && r.i === G.seal ? sealFace : faces[r.i], 0, 0, 96, 108),
        (a.className = 'bird' + (r.out ? ' gone' : '') + (r.i === picked ? ' on' : '')),
        a.append(s, n),
        (n.innerHTML = `${r.n}<small>${i ? i(r) : r.out ? (r.out === 'eaten' ? 'Eaten' : 'Adrift') : Mf(FEET[r.feet])}</small><em></em>`),
        (a.disabled = !e || !!r.out),
        e && (a.onclick = () => e(r.i)),
        a
      );
    }),
  );
}
var sayLine = (t, e, i) => {
    let r = document.createElement('div');
    if (((r.textContent = t), i)) {
      let a = document.createElement('b');
      ((a.textContent = i + ' '), r.prepend(a));
    }
    (e ? r.style.setProperty('--c', e) : (r.className = 'fact'), $('#talk').append(r), ($('#talk').scrollTop = 1e5));
  },
  HOWFOUND = {
    snowman: 'stuffed inside a snowman',
    snowball: 'rolled into a giant snowball',
    barrel: 'corked in a barrel',
    bones: 'picked clean',
    cooked: 'cooked extra crispy',
    yanked: 'yanked down a pipe, mostly',
    spin: 'stuck on spin cycle',
    shatter: 'frozen and in pieces',
    pancake: 'squashed flat as a pancake',
    yeet: 'gone, apart from one boot. The rest is in orbit',
  };
function openCouncil() {
  job && closeJob(!1);
  stickOff();
  picked = -1;
  let t = G.c,
    dead = !!G.p[0].out,
    e = t.by ? G.p[t.by].n : 'You';
  talk = { talk: G.cfg.talk, t: G.cfg.vote, i: 0, next: 1.2, done: !1 };
  clearBodies();
  $('#coun').hidden = !1;
  $('#pad').hidden = $('#hud').hidden = $('#list').hidden = !0;
  $('#talk').replaceChildren();
  $('#cV').hidden = !1;
  $('#cA').hidden = $('#chat').hidden = dead;
  $('#say').value = '';
  $('#acc').disabled = $('#vou').disabled = $('#vote').disabled = !0;
  $('#acc').textContent = 'Accuse';
  $('#vou').textContent = 'Vouch for';
  $('#vote').textContent = 'Vote';
  $('#wait').textContent = dead ? 'Skip ahead' : 'Skip vote';
  sayLine(
    t.body >= 0
      ? `${e} found ${t.body ? G.p[t.body].n : 'you'} in ${t.where}, ${HOWFOUND[t.kind]}. It was about ${t.ago} seconds old.`
      : `${e} slapped the red herring. Emergency!`,
  );
  if (t.body >= 0) {
    sayLine(t.tracks.length ? 'Tracks in the snow nearby: ' + t.tracks.map(i => FEET[i] || 'a belly smear').join(', ') + '.' : 'No tracks to go on.');
    t.wet && sayLine('There is a fresh puddle by a pipe.');
  }
  if (!dead) {
    const me = G.p[0];
    if (me.knows > 0) sayLine(`You saw it. ${G.p[me.knows].n} is the seal. Tell them!`);
    else if (t.mine?.length) sayLine(`You were with ${t.mine.map(i => G.p[i].n).join(' and ')} when it happened, so it wasn't them.`);
  }
  if (G.cfg.counter < 2) sayLine(`${G.shown} of ${G.goal} eggs are safe.`);
  rosterDraw($('#ros'), dead ? null : pick);
  beep(200, 0.9, 'triangle', 0.12, 180);
  buzz(80);
}
function pick(t) {
  picked = t;
  if (talk.done) return;
  rosterDraw($('#ros'), pick);
  $('#vote').disabled = talk.talk > 0;
  $('#vote').textContent = t ? `Vote ${G.p[t].n}` : 'Vote yourself';
  $('#acc').disabled = $('#vou').disabled = !t;
  $('#acc').textContent = t ? `Accuse ${G.p[t].n}` : 'Accuse';
  $('#vou').textContent = t ? `Vouch for ${G.p[t].n}` : 'Vouch for';
}
function speak(t) {
  if (((t = t.trim().slice(0, 120)), !t || !talk || talk.done || G.p[0].out)) return;
  (sayLine(t, G.p[0].c), beep(420, 0.1));
  let e = G;
  (hear(G, t)
    .slice(0, 4)
    .forEach((i, r) =>
      setTimeout(
        () => {
          G === e && talk && !talk.done && (sayLine(i.t, G.p[i.p].c, G.p[i.p].n), beep(260 + i.p * 45, 0.07, 'square', 0.03));
        },
        900 + r * 1100,
      ),
    ),
    (talk.next = Math.max(talk.next, 1.4)),
    (talk.t = Math.max(talk.t, 12)));
}
(($('#chat').onsubmit = t => {
  (t.preventDefault(), speak($('#say').value), ($('#say').value = ''));
}),
  ($('#acc').onclick = () => picked > 0 && speak(`It's ${G.p[picked].n}!`)),
  ($('#vou').onclick = () => picked > 0 && speak(`${G.p[picked].n} is innocent.`)),
  ($('#ask').onclick = () => speak('Where was everyone?')),
  ($('#whoQ').onclick = () => speak('Who do you think it is?')));
{
  let t = window.visualViewport,
    e = () => {
      let i = Math.max(0, innerHeight - t.height - t.offsetTop);
      (($('#coun').style.bottom = i + 'px'), $('#coun').classList.toggle('typing', i > 120), ($('#talk').scrollTop = 1e5));
    };
  (t?.addEventListener('resize', e), t?.addEventListener('scroll', e));
}
(($('#vote').onclick = () => castVotes(picked)), ($('#wait').onclick = () => castVotes(-1)));
function castVotes(t) {
  if (!talk || talk.done) return;
  for (; talk.i < G.c.lines.length;) {
    let n = G.c.lines[talk.i++];
    sayLine(n.t, G.p[n.p].c, G.p[n.p].n);
  }
  talk.done = !0;
  let e = tally(G, t),
    i = G;
  (($('#cV').hidden = $('#cA').hidden = $('#chat').hidden = !0), $('#say').blur(), (picked = -1), rosterDraw($('#ros')));
  let r = $('#ros').querySelectorAll('em');
  e.v.forEach(([n, s], o) =>
    setTimeout(
      () => {
        if (s >= 0) {
          let l = document.createElement('i');
          ((l.style.background = G.cfg.hide ? '#8fa4ad' : BIRDS[n][3]), r[s].append(l));
        }
        beep(380 + o * 40, 0.06);
      },
      250 + o * 260,
    ),
  );
  let a = e.v.filter(n => n[1] < 0).length;
  (setTimeout(
    () =>
      G === i &&
      sayLine(e.out < 0 ? `Nobody goes. ${a ? a + ' skipped.' : 'It was a tie.'}` : `${e.out ? G.p[e.out].n + ' goes' : 'You go'} on the floe.`),
    2300,
  ),
    setTimeout(() => {
      if (G === i)
        if ((($('#coun').hidden = !0), (talk = null), e.out >= 0)) {
          drift = {
            i: e.out,
            t: 0,
            r: lw(),
          };
          let n = birds[e.out];
          (n.haunt(!1),
            n.effect(''),
            ($('#cap').hidden = !1),
            ($('#cap').textContent = `${e.out ? G.p[e.out].n + ' drifts' : 'You drift'} away\u2026`),
            tune(392, 330, 262));
        } else afterVotes(-1);
    }, 3900));
}
function afterVotes(t) {
  (resume(G, t), (camAt.jump = 1), G.ph === 'play' && ($('#hud').hidden = $('#pad').hidden = $('#list').hidden = !1));
}
var wf = t => t.i === 0 || visible(t),
  popText = (t, e, i, r = '#ffc51f') => {
    let a = document.createElement('div'),
      [n, s] = toScreen(t, 2.4, e);
    ((a.className = 'pop'),
      (a.textContent = i),
      (a.style.cssText = `left:${n}px;top:${s}px;color:${r}`),
      tagBox.append(a),
      setTimeout(() => a.remove(), 1200));
  };
function eventsTick() {
  let t = G.p[0];
  for (let e of G.ev.splice(0)) {
    let i = G.p[e.p],
      r = e.x !== void 0 && roomOf(e) === roomOf(t) && dist(e, t) < 14;
    if (
      (choreNews(e),
      e.k === 'blow' && (weather(2), toast('Blizzard! Tracks are vanishing'), beep(300, 1.4, 'sawtooth', 0.02, 120)),
      e.k === 'freeze' &&
        (i.i
          ? wf(i) && toast(`${i.n} froze! Stand close to thaw them`)
          : (closeJob(!1), toast('Frozen solid! A friend can thaw you', 4e3), buzz(200))),
      e.k === 'thaw' && wf(i) && popText(i.x, i.z, 'Thawed!', '#7fe0ff'),
      e.k === 'gust' && (toast(e.n ? 'You blew the snow off some tracks' : 'Whoosh'), beep(500, 0.5, 'triangle', 0.05, 200)),
      e.k === 'secret' && (r || dist(e, t) < 3) && (toast('A hidden door!'), tune(330, 440)),
      e.k === 'dud' && dist(e, t) < 3 && toast('Just a cupboard. Probably.'),
      e.k === 'plug' && r && (toast(t.crate ? 'Somebody blocked a pipe' : 'Pipe blocked for a while'), beep(140, 0.2, 'square', 0.06)),
      e.k === 'pipe' || e.k === 'popout')
    ) {
      let a = pipeObj[G.pipes.findIndex(n => n.x === e.x && n.z === e.z)];
      ((a.a = 1),
        (r || !i.i) &&
          (IE(e.x, e.z, 14, CE, 4),
          beep(180, 0.25, 'triangle', 0.08, e.k === 'pipe' ? 90 : 320),
          i.i && !t.out && toast(e.k === 'pipe' ? 'Did somebody just climb into that pipe?' : 'Somebody climbed out of a pipe!')));
    }
    if (e.k === 'rattle' && G.seal !== 0) {
      let a = e.x2 - e.x,
        n = e.z2 - e.z,
        s = clamp(((t.x - e.x) * a + (t.z - e.z) * n) / (a * a + n * n));
      if (Math.hypot(e.x + a * s - t.x, e.z + n * s - t.z) < 6) {
        toast('The pipes are rattling\u2026');
        for (let o = 0; o < 5; o++) setTimeout(() => beep(120 + (o % 2) * 50, 0.06, 'square', 0.04), o * 90);
      }
    }
    if (e.k === 'chomp') {
      let a = G.bodies.find(s => s.i === e.v);
      LE(a);
      let n = !e.v || !e.a;
      if ((closeJob(!1), n)) startFilm(e, a);
      else if (r) {
        let [s, o] = [G.p[e.a], G.p[e.v]];
        (popText(s.x, s.z, 'RRROAR!', '#ff6b57'),
          rr(s.x, 1, s.z, 24),
          beep(150, 0.5, 'sawtooth', 0.1, 60),
          setTimeout(() => beep(110, 0.3, 'square', 0.12, 50), 900),
          buzz([80, 60, 160]),
          t.out || toast('That was no penguin!', 3500));
      } else dist(e, t) < 13 && (toast('A muffled thump, somewhere close\u2026'), beep(70, 0.25, 'triangle', 0.12, 45));
    }
    (e.k === 'council' && openCouncil(), e.k === 'over' && (overIn = 1.6));
  }
}
function startFilm(t, e) {
  let i = birds[t.v],
    r = birds[t.a];
  for (let a of [i, r]) (a.effect(''), a.bare(!1), a.haunt(!1));
  ((movie = {
    t: 0,
    f: film(t.kind, r, i, sealObj),
    body: e,
    v: t.v,
  }),
    ($('#hud').hidden = $('#pad').hidden = $('#list').hidden = !0),
    ($('#film').hidden = !1),
    ($('#fT').textContent = ''),
    $('#toast').classList.remove('on'));
}
function endFilm() {
  let { body: t, v: e } = movie;
  (filmEnd(), (movie = null), (G.p[G.seal].show = 0), (t.t = Math.min(t.t, G.t - BITETIME)));
  let i = bodyObj.find(r => r.b === t);
  (i && layBody(i),
    ($('#film').hidden = !0),
    (camAt.jump = 1),
    ($('#hud').hidden = $('#pad').hidden = $('#list').hidden = !1),
    e || toast('You are a ghost now. Haunt the station.', 4e3));
}
function hudTick() {
  let t = G.p[0],
    e = G.seal === 0,
    i = offer(G, t),
    toy = !i && decor?.toy(t),
    r = Math.max(0, G.cfg.night - G.t),
    a = $('#act');
  $('#who').textContent = t.out ? 'Ghost' : e ? 'The seal' : Mf(FEET[t.feet]);
  $('#who').classList.toggle('seal', e && !t.out);
  $('#clock').textContent = `Sunrise ${(r / 60) | 0}:${String((r % 60) | 0).padStart(2, '0')}`;
  $('#room').textContent = eye() !== t ? 'Watching ' + eye().n : t.pipe ? 'In a pipe' : Mf(whereIs(t));
  $('#eggs').hidden = G.cfg.counter === 2;
  $('#eggs i').style.width = (G.shown / G.goal) * 100 + '%';
  $('#eggs b').textContent =
    `${G.shown}/${G.goal} eggs`;
  $('#warm').hidden = e || !!t.out;
  $('#warm i').style.width = t.warm + '%';
  $('#warm').classList.toggle('low', t.warm < 38);
  a.hidden = !i && !toy;
  a.classList.toggle('r', i?.k === 'herring');
  a.classList.toggle('w', !!toy);
  a.disabled = i?.wait > 0;
  a.textContent = i ? (i.wait > 0 ? `Too soon ${Math.ceil(i.wait)}` : i.t) : toy ? toy.t : '';
  ventsTick();
  listTick();
  $('#bite').hidden = !e || !!t.out || !!t.pipe;
  $('#shiver').hidden = $('#bite').hidden || roomOf(t) >= 0;
  $('#bite').textContent = t.bite > 0 ? `Attack ${Math.ceil(t.bite)}` : 'Attack';
  $('#bite').disabled = !prey(G, t);
  $('#watch').hidden = !t.out;
  let n = t.pipe ? { block: 0 } : pipeNear(G, t),
    s = $('#pipe');
  s.hidden = t.out ? !1 : e ? !n : !(n && t.crate && n.block <= 0);
  s.textContent = t.out
    ? 'Gust' + (t.gap > 0 ? ' ' + Math.ceil(t.gap) : '')
    : e
      ? n?.block > 0
        ? 'Blocked'
        : t.pipe
          ? 'Climb out'
          : 'Pipe'
      : 'Block pipe';
  s.disabled = (t.out || e) && (t.gap > 0 || n?.block > 0);
}
var Ef = () => {
  (document.querySelectorAll('#role button').forEach(t => t.classList.toggle('on', t.dataset.r === roleWish)),
    $('#ultra').setAttribute('aria-checked', ultra),
    ($('#uS').textContent = ultra ? 'Feathers, bones and cartoon blood' : 'Snowmen and barrels only'));
};
(($('#role').onclick = t => {
  let e = t.target.dataset.r;
  e && ((roleWish = e), store('oti-role', e), Ef());
}),
  ($('#ultra').onclick = () => {
    ((ultra = !ultra), store('oti-ultra', ultra ? '1' : '0'), Ef());
  }),
  Ef());
function resetView() {
  (clearBodies(),
    birds.forEach((t, e) => {
      (t.haunt(!1), t.bare(!1), t.effect(''), (t.gone = !1), (t.y = In), (t.big = t.bigTo = 1), (t.spin = t.scared = 0), showBird(e, !0));
    }),
    filmEnd(),
    (movie = null),
    ($('#film').hidden = $('#vents').hidden = !0),
    (ghost.p.g.visible = !1),
    (sealObj.g.visible = !1),
    weather(0));
}
function startGame() {
  if (!loaded) return;
  (beep(440, 0.05),
    resetView(),
    (G = newGame({
      role: roleWish,
      ultra: ultra,
      pace: paceWish,
      lvl: botLevel,
      cfg,
    })),
    (watch = -1),
    (stepSide = 0),
    (recordOn = recordOn + 1),
    (listWas = ''),
    (overIn = 0),
    (camAt.jump = 1),
    ($('#home').hidden = $('#end').hidden = $('#title').hidden = !0));
  let t = G.seal === 0,
    e = $('#intro'),
    i = e.querySelector('canvas').getContext('2d');
  ((e.hidden = !1),
    (e.className = t ? 'bad' : ''),
    i.drawImage(t ? sealFace : faces[0], 0, 0, 380, 428),
    (e.querySelector('h2').textContent = t ? 'You are the seal' : 'You are a penguin'),
    (e.querySelector('p').textContent = t
      ? 'Nobody knows but you. Fake chores, get loners alone, slip away through the pipes. Shiver outside, or they will wonder.'
      : 'One of the others is a seal in a suit, and it looks just like everyone else. Do chores, watch the tracks, trust carefully.'));
  let r = G;
  ((introT = 4.2),
    setTimeout(() => {
      ((e.hidden = !0), G === r && ($('#hud').hidden = $('#pad').hidden = $('#list').hidden = !1));
    }, 4200));
}
$('#go').onclick = $('#again').onclick = startGame;
function toMenu() {
  (closeJob(!1), filmEnd(), (movie = null), drift && g1(drift.r), resetView(), (G = null), (talk = drift = null), (introT = 0), (camAt.jump = 1));
  for (let t of ['#hud', '#pad', '#coun', '#end', '#mini', '#intro', '#cap', '#list']) $(t).hidden = !0;
  $('#home').hidden = $('#title').hidden = !1;
}
(($('#menu').onclick = $('#quit').onclick = toMenu),
  ($('#back').onclick = () => (location.href = 'index.html')),
  /github\.io|localhost|127\.0/.test(location.hostname) || ($('#back').hidden = !0));
var d2 = () => ($('#snd').textContent = muted ? 'Muted' : '\u266A');
(($('#snd').onclick = () => {
  ((muted = !muted), store('oti-mute', muted ? '1' : '0'), d2());
}),
  d2());
function showEnd() {
  let t = (G.won === 'seal') == (G.seal === 0);
  closeJob(!1);
  $('#hud').hidden = $('#pad').hidden = $('#list').hidden = !0;
  $('#end').hidden = !1;
  $('#eT').textContent = G.won === 'seal' ? 'The seal wins' : 'The colony wins';
  $('#eP').textContent = `${t ? 'You did it.' : 'You lost.'} ${G.why}`;
  picked = -1;
  rosterDraw($('#eR'), null, e => {
    const n = e.list.filter(q => q.done).length;
    return e.i === G.seal ? 'Was the seal' : (e.out === 'eaten' ? 'Eaten' : e.out ? 'Wrongly adrift' : 'Made it') + `, ${n}/${e.list.length} chores`;
  });
  // one thing worth changing, from how that round went
  const tip =
      G.won === 'seal' && G.t < 150
        ? ['The seal won fast.', 'wait', 10, 'Wait 10 s longer between attacks']
        : G.won === 'colony' && !G.p.some(p => p.out === 'eaten')
          ? ['The seal never got going.', 'wait', -10, 'Attack 10 s sooner']
          : G.won === 'colony' && G.t < 140
            ? ['That was over quickly.', 'short', 1, 'One more chore each']
            : G.won === 'seal' && G.t >= G.cfg.night - 1
              ? ['The sun beat you to it.', 'short', -1, 'One chore fewer each']
              : null,
    d = tip && DIALS.find(d => d.k === tip[1]),
    to = tip && cfg[tip[1]] + tip[2];
  const b = $('#tip');
  b.hidden = !tip || !d.L.includes(to);
  if (!b.hidden) {
    b.disabled = !1;
    b.innerHTML = `<small>${tip[0]}</small>${tip[3]}`;
    b.onclick = () => (setCfg({ ...cfg, [tip[1]]: to }), (b.disabled = !0), (b.innerHTML = 'Done. Next round will use it.'));
  }
  t ? tune(523, 659, 784, 1047) : tune(330, 294, 220);
}
function tick(t, e) {
  if (((clock += t), movie)) {
    let i = movie.t;
    movie.t += t * (Ol / 1.5);
    let r = (a, n) => i < a && movie.t >= a && n();
    (r(0.7, () => beep(320, 0.35, 'sawtooth', 0.05, 700)),
      r(1.05, () => {
        (beep(900, 0.12, 'square', 0.06, 200), buzz([60, 40, 200]));
      }),
      r(1.2, () => {
        (beep(170, 0.7, 'sawtooth', 0.14, 55), beep(90, 0.7, 'square', 0.08, 40));
      }),
      r(2.3, () => beep(240, 0.2, 'triangle', 0.1, 90)),
      r(2.8, () => beep(120, 0.3, 'square', 0.1, 45)),
      r(2.35, () => {
        (($('#fT').textContent = af[movie.f.kind][((movie.v * 7 + G.bodies.length * 3 + G.t) | 0) % af[movie.f.kind].length]),
          beep(330, 0.12, 'square', 0.08, 250),
          setTimeout(() => beep(210, 0.28, 'square', 0.08, 120), 130));
      }),
      movie.t >= Ol && endFilm());
  }
  if (G) {
    if (introT > 0) introT -= t;
    else if (G.ph === 'play' && !drift && !movie) {
      let i = G.blow;
      (step(G, t, watching(steer())), i > 0 && G.blow <= 0 && weather(0), jobTick(t));
    }
    if ((movie || eventsTick(), G.ph === 'play' && !movie && hudTick(), talk && !talk.done)) {
      talkTick(t);
    }
    if (drift) {
      let i = drift.t;
      if (((drift.t += t), i < 2 && drift.t >= 2)) {
        let r = drift.i === G.seal;
        (($('#cap').textContent =
          !G.cfg.reveal && !r
            ? 'Was that the seal? Nobody can say.'
            : r
              ? 'ZIP! It was the seal!'
              : `${drift.i ? G.p[drift.i].n + ' was' : 'You were'} just a penguin.`),
          r ? tune(523, 784, 1047) : beep(160, 0.6, 'sawtooth', 0.06, 90));
      }
      if (drift.t > 4.4) {
        let r = drift.i;
        (g1(drift.r), (drift = null), (sealObj.g.visible = !1), ($('#cap').hidden = !0), afterVotes(r), eventsTick());
      }
    }
    overIn > 0 && !drift && !movie && (overIn -= t) <= 0 && showEnd();
  }
  (mapTick(t), e || draw(t));
}
{
  let t = () =>
    document
      .querySelectorAll('#lvl button')
      .forEach((e, i) => (e.classList.toggle('on', i === botLevel), e.setAttribute('aria-pressed', String(i === botLevel))));
  (($('#lvl').onclick = e => {
    e.target.dataset.l && ((botLevel = +e.target.dataset.l), store('oti-lvl', botLevel), t());
  }),
    t());
}
window.__fishy = {
  get g() {
    return G;
  },
  S: pg,
  open: openJob,
  get job() {
    return job;
  },
  set watch(i) {
    watch = i;
  },
  F: mg,
  tick: tick,
  get film() {
    return movie;
  },
  K: Vg,
  get ready() {
    return loaded;
  },
  set hold(t) {
    p2 = t;
  },
};
var f2 = 0,
  p2 = !1;
function loop(t) {
  requestAnimationFrame(loop);
  let e = Math.min(0.05, (t - f2) / 1e3 || 0);
  ((f2 = t), p2 || tick(e));
}
function portrait(t) {
  let e = nd.domElement,
    i = document.createElement('canvas');
  ((i.width = 380),
    (i.height = 428),
    t(!0),
    (camCtl.pad = {
      t: 0,
      r: 0,
      b: 0,
    }),
    (camCtl.track = {
      p: [0.9, 2, 50.2],
      l: [0, 1.05, 45],
      w: 1,
      fov: innerHeight > innerWidth ? 38 : 20,
    }),
    sun.target.position.set(0, 0, 45),
    sun.position.copy(ff).add(sun.target.position),
    sun.target.updateMatrixWorld());
  for (let s = 0; s < 3; s++) render(clock, 0.05);
  let r = e.width,
    a = e.height,
    n = Math.min(r / 380, a / 428);
  return (i.getContext('2d').drawImage(e, (r - 380 * n) / 2, (a - 428 * n) / 2, 380 * n, 428 * n, 0, 0, 380, 428), t(!1), i);
}
(async () => {
  let t = $('#load i'),
    e = 0;
  (H0.forEach(r =>
    r.then(
      () => (t.style.width = 10 + (60 * ++e) / H0.length + '%'),
      () => {},
    ),
  ),
    vw(/[?&]sharp\b/.test(location.search) ? 'sharp' : 'auto'),
    buildStation(),
    await Promise.all(['40px Bagel', '20px Archivo'].map(f => document.fonts.load(f))).catch(() => {}),
    (decor = decorate({
      Build,
      C,
      box,
      cyl,
      ball,
      ring,
      cone,
      Ico: Ks,
      scene,
      interiors,
      roofs,
      puff,
      beep,
      song,
      pushOut,
      allDoors: DOORS.map(doorSeg),
      word: popAt,
    })),
    (sealObj = makeSeal()),
    buildPrints(),
    Jb(0, 37, 33.5, !1));
  let i = new at({
    color: '#8fd0ea',
    roughness: 0.4,
  });
  ((loadObj = BIRDS.map(() => {
    let r = new It(new xe(0.24, 12, 8).scale(1.9, 0.9, 0.6), i.clone());
    const crate = new It(box(0.75, 0.55, 0.6), new at({ color: '#c98d4e', roughness: 0.8 }));
    r.add(crate);
    return ((r.visible = !1), (r.castShadow = !0), scene.add(r), r);
  })),
    (puddleObj = [0, 1, 2].map(() => {
      let r = new It(
        new ge(0.75, 0.75, 0.012, 20),
        new ai({
          color: '#7cc8e6',
        }),
      );
      return ((r.visible = !1), scene.add(r), r);
    })),
    await Promise.all(H0).catch(() => {}),
    l1('dusk'),
    await dd,
    (ff = new L(-0.66, 1, 0.5).normalize().multiplyScalar(36)),
    Bb(SHADE),
    await Mw([...$S()], r => (t.style.width = 70 + 25 * r + '%')).catch(() => {}),
    (ghost.p.g.visible = !1),
    birds.forEach((r, a) => showBird(a, !1)),
    (faces = birds.map((r, a) =>
      portrait(n => {
        (showBird(a, n), (r.x = 0), (r.z = 45), (r.y = In), (r.yaw = r.face = 0.15), (r.look = null), r.pose(1, 0.016), r.pose(1.02, 0.016));
      }),
    )),
    (sealFace = portrait(r => {
      ((sealObj.g.visible = r),
        sealObj.g.position.set(0, -0.25, 45),
        sealObj.g.rotation.set(0, 0.35, 0),
        sealObj.pose({
          roar: 0.75,
          arm: 0.5,
          size: 1.02,
        }));
    })),
    (loaded = !0),
    (camAt.jump = 1),
    ($('#load').hidden = !0),
    requestAnimationFrame(loop));
})().catch(t => {
  (console.error(t), ($('#load span').textContent = 'Could not start. Reload to try again.'));
});

var cfg = clean(JSON.parse(store('oti-cfg') || '{}'));
var decor = null;
var watch = -1;
var listOpen = store('oti-list') === '1';
var noise = null;
var stepSide = 0;
var eye = () => (G && G.p[0].out && watch > 0 && !G.p[watch].out ? G.p[watch] : G ? G.p[0] : null);
const AIR = {
  '-1': [420, 0.045],
  0: [180, 0.012],
  1: [900, 0.02],
  2: [2600, 0.012],
  5: [300, 0.012],
  6: [700, 0.02],
  7: [110, 0.11],
  9: [500, 0.024],
  10: [240, 0.03],
  11: [380, 0.04],
  13: [1500, 0.012],
  17: [200, 0.04],
};
function air() {
  if (muted || !audio) return noise && noise.g.gain.setTargetAtTime(0, audio.currentTime, 0.1);
  try {
    if (!noise) {
      const b = audio.createBuffer(1, audio.sampleRate * 3, audio.sampleRate),
        d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const s = audio.createBufferSource(),
        f = audio.createBiquadFilter(),
        g = audio.createGain();
      s.buffer = b;
      s.loop = true;
      f.type = 'bandpass';
      f.Q.value = 0.7;
      g.gain.value = 0;
      s.connect(f).connect(g).connect(audio.destination);
      s.start();
      noise = { f, g, b };
    }
    const quiet = !G || movie || drift || G.ph !== 'play',
      room = eye() ? roomOf(eye()) : -1,
      [hz, v] = AIR[room] || [260, 0.012],
      storm = G?.blow > 0,
      gust = 1 + 0.35 * Math.sin(clock * 0.7) * Math.sin(clock * 0.31);
    noise.f.frequency.setTargetAtTime((storm && room < 0 ? 700 : hz) * gust, audio.currentTime, 0.25);
    noise.g.gain.setTargetAtTime(quiet ? 0.006 : (storm ? (room < 0 ? 0.13 : 0.035) : v) * gust, audio.currentTime, 0.25);
  } catch {}
}
function footstep(p) {
  if (p.side === stepSide || p.out || p.pipe) return;
  stepSide = p.side;
  if (roomOf(p) >= 0) return beep(150 + Math.random() * 40, 0.045, 'triangle', 0.035, 90);
  if (onPond(p)) return beep(1500, 0.12, 'sine', 0.012, 700);
  if (muted || !noise) return;
  try {
    const s = audio.createBufferSource(),
      f = audio.createBiquadFilter(),
      g = audio.createGain(),
      t = audio.currentTime;
    s.buffer = noise.b;
    f.type = 'highpass';
    f.frequency.value = 1800 + Math.random() * 900;
    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(1e-4, t + 0.09);
    s.connect(f).connect(g).connect(audio.destination);
    s.start(t, Math.random() * 2, 0.1);
  } catch {}
}
var recordOn = 0;
function song() {
  const T = [
      392, 0, 494, 587, 0, 494, 392, 330, 392, 0, 494, 659, 587, 0, 494, 440, 349, 0, 440, 523, 0, 440, 349, 294, 392, 494, 587, 784, 0, 587, 784, 0,
    ],
    id = ++recordOn;
  T.concat(T).forEach((f, i) =>
    setTimeout(() => {
      if (id !== recordOn || !G || G.ph !== 'play') return;
      const near = roomOf(eye()) === 0 ? 1 : 0.25;
      f && beep(f, 0.16, 'square', 0.035 * near);
      i % 4 === 0 && beep(98, 0.16, 'triangle', 0.09 * near, 60);
      i % 4 === 2 && beep(1900, 0.03, 'square', 0.012 * near);
    }, i * 165),
  );
}
var jobAt = t => {
  const b = jobBox.getBoundingClientRect();
  return [((t.clientX - b.left) / b.width) * 300, ((t.clientY - b.top) / b.height) * 150];
};
var EGGART =
  '<svg viewBox="0 0 16 16"><path d="M8 1.500c3 0 5 5 5 8a5 5 0 0 1-10 0c0-3 2-8 5-8Z" fill="#fff3d6" stroke="#0b2b3c" stroke-width="1.800"/></svg>';
var listWas = '';
function listTick() {
  const me = G.p[0],
    L = me.list,
    done = L.filter(q => q.done).length,
    key = [listOpen, listOpen ? 0 : roomOf(me), me.carry, G.seal, ...L.map(q => q.s + ':' + q.done)].join();
  if (key === listWas) return;
  listWas = key;
  const el = $('#list');
  el.classList.toggle('shut', !listOpen);
  const near = L.filter(q => !q.done).sort((a, b) => dist(G.sites[a.s], me) - dist(G.sites[b.s], me)),
    show = listOpen ? L : me.carry ? [me.load] : near.slice(0, 1);
  el.innerHTML =
    `<b>${G.seal === 0 ? 'Fake chores' : 'Chores'} ${done}/${L.length} <i>${listOpen ? '▴' : '▾'}</i></b>` +
    show
      .map(q => {
        const now = me.carry && me.load === q;
        return `<span class="${q.done ? 'ok' : now ? 'now' : ''}">${now ? (me.carry === 2 ? 'Parcel to the sled garage' : 'Fish to the galley') : CHORETEXT[q.k]}${worth(q.k) > 1 ? EGGART : ''}<small>${now ? '' : cap1(ROOMS[roomOf(G.sites[q.s])]?.n || 'Snow yard')}</small></span>`;
      })
      .join('');
}
var cap1 = s => s[0].toUpperCase() + s.slice(1);
var softC = document.createElement('canvas');
var softX = softC.getContext('2d');
function setWatch(d) {
  const L = alive(G).map(p => p.i);
  if (!L.length) return (watch = -1);
  const at = L.indexOf(watch);
  watch = L[(at + d + L.length) % L.length];
  camAt.jump = 1;
  toast('Watching ' + G.p[watch].n);
}
function choreNews(e) {
  const me = G.p[0],
    i = G.p[e.p];
  if (e.k === 'egg') {
    if (!e.p) {
      if (e.real) (popText(i.x, i.z, `+${e.n} egg${e.n > 1 ? 's' : ''}`), tune(660, 880));
      else (popText(i.x, i.z, 'Faked it', '#ff9a8c'), tune(440, 392));
    } else if (G.cfg.visual && e.real && !i.out && visible(i)) popText(i.x, i.z, `+${e.n} egg${e.n > 1 ? 's' : ''}`);
  }
  if (e.k === 'alldone' && !e.p) toast(me.out ? 'All your chores are done. Rest in fish.' : 'All your chores are done! Now watch the others.', 3600);
  if (e.k === 'rot') {
    if (G.seal === 0) toast('One of their eggs just went cold. Nice work.');
    else if (!e.p) (toast(`Somebody spoiled your egg. Do it again: ${CHORETEXT[e.c].toLowerCase()}`, 3800), beep(220, 0.5, 'sawtooth', 0.04, 110));
  }
  if (e.k === 'council') {
    G.met = 1;
    if (G.c.body >= 0) G.sad = G.t;
    watch = -1;
  }
}
function talkTick(t) {
  if (!talk || talk.done) return;
  talk.next -= t;
  if (talk.next < 0 && talk.i < G.c.lines.length) {
    const i = G.c.lines[talk.i++];
    sayLine(i.t, G.p[i.p].c, G.p[i.p].n);
    talk.next = 1.5;
    beep(260 + i.p * 45, 0.07, 'square', 0.03);
  }
  if (talk.talk > 0) {
    talk.talk -= t;
    $('#cS').textContent = 'Talk ' + Math.max(0, Math.ceil(talk.talk)) + 's';
    $('#skipT').hidden = talk.i < G.c.lines.length;
    if (talk.talk <= 0) (($('#vote').disabled = picked < 0), ($('#skipT').hidden = !0), beep(520, 0.15), sayLine('Time to vote.'));
  } else {
    talk.t -= t;
    $('#cS').textContent = 'Vote ' + Math.max(0, Math.ceil(talk.t)) + 's';
    if (talk.t <= 0) castVotes(-1);
  }
  $('#wait').disabled = talk.talk > 0 && !G.p[0].out;
}
var moreOpen = !1;
var mine = () => {
  try {
    const L = JSON.parse(store('oti-mine') || '[]');
    return Array.isArray(L) ? L.filter(p => p && typeof p.n === 'string' && p.c).slice(0, 5) : [];
  } catch {
    return [];
  }
};
function setCfg(c) {
  cfg = clean(c);
  store('oti-cfg', JSON.stringify(cfg));
  settingsDraw();
}
function settingsDraw() {
  const now = PRESETS.find(p => same(p.c, cfg)) || mine().find(p => same(p.c, cfg)),
    m = guess(cfg, botLevel, paceWish),
    pc = Math.round(m.seal * 100),
    word = pc < 35 ? 'Good for the penguins' : pc > 62 ? 'Good for the seal' : 'Even';
  $('#rules b').textContent = now ? now.n : 'Your own mix';
  $('#rules small').textContent = `${word}, about ${Math.max(1, Math.round(m.mins))} minutes`;
  if ($('#sets').hidden) return;
  $('#mtT').textContent = word;
  $('#mtS').textContent = `About ${Math.max(1, Math.round(m.mins))} minutes a round, meetings included`;
  $('#mtN').style.left = Math.min(96, Math.max(4, pc)) + '%';
  const chip = (p, own) => {
    const b = document.createElement('button');
    b.className = p === now ? 'on' : '';
    b.innerHTML = '<b></b><small></small>';
    b.children[0].textContent = p.n;
    b.children[1].textContent = own ? 'Saved by you' : p.s;
    b.onclick = () => (beep(500, 0.05), setCfg(p.c));
    return b;
  };
  $('#pres').replaceChildren(...PRESETS.map(p => chip(p)), ...mine().map(p => chip(p, 1)));
  const rows = [];
  let more = 0;
  for (const d of DIALS) {
    if (d.g) {
      more = 1;
      if (moreOpen) rows.push(Object.assign(document.createElement('h3'), { textContent: d.g }));
      continue;
    }
    if (more && !moreOpen) continue;
    const at = d.L.indexOf(cfg[d.k]),
      r = document.createElement('div'),
      f = d.f || String,
      def = full({})[d.k];
    r.className = 'dial' + (cfg[d.k] !== def ? ' chg' : '');
    r.innerHTML = '<span></span><button aria-label="Less">−</button><output></output><button aria-label="More">+</button>';
    r.children[0].textContent = d.n;
    r.children[2].textContent = f(cfg[d.k]);
    [
      [1, -1],
      [3, 1],
    ].forEach(([c, s]) => {
      r.children[c].disabled = at + s < 0 || at + s >= d.L.length;
      r.children[c].setAttribute('aria-label', (s < 0 ? 'Less: ' : 'More: ') + d.n);
      r.children[c].onclick = () => (beep(420 + s * 60, 0.05), setCfg({ ...cfg, [d.k]: d.L[at + s] }));
    });
    rows.push(r);
  }
  $('#dials').replaceChildren(...rows);
  $('#moreB').textContent = moreOpen ? 'Fewer settings' : 'More settings';
  $('#saveB').disabled = !!now;
}

// ---- wiring for the newer controls ----
var watching = i => {
  const me = G.p[0];
  if (watch > 0 && (G.p[watch].out || Math.hypot(i.x, i.z) > 0.3)) watch = -1;
  if (watch > 0) Object.assign(me, { x: G.p[watch].x, z: G.p[watch].z });
  return i;
};
function popAt(x, y, z, txt, col) {
  const a = document.createElement('div'),
    [n, s] = toScreen(x, y, z);
  a.className = 'pop';
  a.textContent = txt;
  a.style.cssText = `left:${n}px;top:${s}px;color:${col}`;
  tagBox.append(a);
  setTimeout(() => a.remove(), 1200);
}
press('#watch', () => setWatch(1));
$('#list').onclick = () => ((listOpen = !listOpen), store('oti-list', listOpen ? '1' : '0'), listTick());
$('#rules').onclick = $('#tweak').onclick = () => (($('#sets').hidden = !1), ($('#sets').scrollTop = 0), settingsDraw());
$('#setsX').onclick = () => (($('#sets').hidden = !0), settingsDraw());
$('#moreB').onclick = () => ((moreOpen = !moreOpen), settingsDraw());
$('#resetB').onclick = () => setCfg({});
$('#saveF').onsubmit = e => {
  e.preventDefault();
  const n = $('#saveN').value.trim().slice(0, 18);
  if (!n) return $('#saveN').focus();
  store('oti-mine', JSON.stringify([{ n, c: cfg }, ...mine().filter(p => p.n !== n)].slice(0, 5)));
  $('#saveN').value = '';
  $('#saveN').blur();
  settingsDraw();
};
$('#skipT').onclick = () => talk && (talk.talk = 0.01);
for (const id of ['#lvl', '#pace']) $(id).addEventListener('click', () => settingsDraw());
settingsDraw();
