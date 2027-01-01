// The buildings of the Flipper Games, the things to hide in, and the lumps burrowing penguins make. Pictures only.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { stand, track3, drop3 } from './batch.js';
import { paint, M } from './brawl-kit.js';
import { LAND, WALLH, SILL, together } from './brawl-maps.js';
import { seen } from './brawl-games.js';
import { nearby } from './brawl-ride.js';
import { shell as shell2, flatKind, NOOKS, scenery, townTick, props as town } from './brawl-town.js';
import { ink } from './look.js';
import { puff, snowM } from './world.js';
const { sin, cos, min, max, hypot, PI } = Math,
  C = c => new T.Color(c);
const bx = (c, w, h, d, x, y, z, rz = 0, ry = 0) => paint(new T.BoxGeometry(w, h, d).rotateZ(rz).rotateY(ry).translate(x, y, z), c),
  ob = (c, r, x, y, z, a = 1, b = 1, d = 1) => paint(new T.SphereGeometry(r, 18, 13).scale(a, b, d).translate(x, y, z), c),
  up = (c, r, l, x, y, z, q = r, n = 16) => paint(new T.CylinderGeometry(q, r, l, n).translate(x, y, z), c);
const ROOF = { cabin: '#3f7d5a', lodge: '#8e2f22', shed: '#4d6a80' },
  WOOD = { cabin: ['#9a6238', '#8a5530'], lodge: ['#a8472c', '#943c25'], shed: ['#7d8a92', '#6d7a83'] };
const lidM = new T.MeshBasicMaterial({ color: '#8a6242' });
// Everything a building is made of, in its own space: walls (which drop low while you are inside), floor, and a roof that lifts away.
function shell(h, wallM) {
  const g = new T.Group(),
    [c1, c2] = WOOD[h.kind],
    walls = [],
    floor = [];
  const turned = (b, G) => (b.t ? G.rotateY(PI / 2) : G).translate(b.u, 0, b.w);
  for (const b of h.walls) {
    const w = b.hu * 2;
    if (b.open) {
      walls.push(
        turned(b, bx(c1, w, SILL - 0.02, 0.24, 0, SILL / 2, 0)),
        turned(b, bx(c2, w, 0.42, 0.24, 0, 1.89, 0)),
        turned(b, bx('#f4f1e8', w + 0.1, 0.09, 0.34, 0, SILL - 0.02, 0)),
        turned(b, bx('#f4f1e8', w + 0.1, 0.09, 0.32, 0, 1.66, 0)),
        turned(b, bx('#f4f1e8', 0.07, 1, 0.12, 0, 1.15, 0)),
        turned(b, bx('#fdfdfd', w, 0.06, 0.4, 0, SILL + 0.03, 0)),
      );
      continue;
    }
    for (let i = 0; i < 5; i++)
      walls.push(turned(b, bx(i % 2 ? c2 : c1, w + (i % 2 ? 0.16 : 0.04), 0.415, i % 2 ? 0.24 : 0.3, 0, 0.21 + i * 0.42, 0)));
  }
  for (const d of h.doors) {
    const b = { u: d[4], w: d[5], t: d[6] };
    walls.push(turned(b, bx(c2, 2.1, 0.22, 0.32, 0, 2, 0)));
    for (const q of [-1, 1]) walls.push(turned(b, bx('#f4f1e8', 0.12, 1.92, 0.36, q * 0.98, 0.96, 0)));
    floor.push(turned(b, bx('#b89468', 1.7, 0.05, 0.9, 0, 0.02, 0)));
  }
  const n = Math.round(h.hu * 2.2);
  for (let i = 0; i < n; i++)
    floor.push(
      bx(['#b98a5a', '#ad7e50', '#c1935f'][i % 3], (h.hu * 2) / n - 0.02, 0.04, h.hw * 2 - 0.1, -h.hu + ((i + 0.5) * h.hu * 2) / n, 0.02, 0),
    );
  if (h.kind !== 'shed') {
    const rug = h.kind === 'lodge' ? -2.8 : 0.4;
    floor.push(
      bx('#2f7db8', 2.3, 0.02, 1.5, rug, 0.055, 0),
      bx('#f4f1e8', 1.9, 0.02, 1.1, rug, 0.062, 0),
      bx('#d8481e', 1.5, 0.02, 0.7, rug, 0.069, 0),
    );
  }
  const add = (L, m, cast = true) => {
    const o = new T.Mesh(mergeGeometries(L), m);
    o.castShadow = cast;
    o.receiveShadow = true;
    g.add(cast ? ink(o) : o);
    return o;
  };
  g.walls = add(walls, wallM);
  add(floor, M.prop, false);
  const R = [],
    e = 0.5,
    rise = h.hw * 0.52,
    slope = hypot(h.hw + e, rise * (1 + e / h.hw)),
    a = Math.atan2(rise, h.hw);
  for (const q of [-1, 1]) {
    const y = WALLH + rise - (sin(a) * slope) / 2;
    R.push(
      paint(new T.BoxGeometry(h.hu * 2 + 0.9, 0.16, slope).rotateX(q * a).translate(0, y, (q * cos(a) * slope) / 2), ROOF[h.kind]),
      paint(
        new T.BoxGeometry(h.hu * 2 + 1.05, 0.24, slope * 0.7)
          .rotateX(q * a)
          .translate(0, WALLH + rise - (sin(a) * slope * 0.7) / 2 + 0.17, (q * cos(a) * slope * 0.7) / 2),
        '#f6fafd',
      ),
      paint(
        new T.CylinderGeometry(0.16, 0.16, h.hu * 2 + 1.05, 9).rotateZ(PI / 2).translate(0, WALLH - (rise * e) / h.hw + 0.16, q * (h.hw + e - 0.02)),
        '#ffffff',
      ),
    );
    const s = new T.Shape();
    s.moveTo(-h.hw, 0);
    s.lineTo(h.hw, 0);
    s.lineTo(0, rise);
    R.push(
      paint(
        new T.ShapeGeometry(s)
          .rotateY((q * PI) / 2)
          .translate(q * h.hu, WALLH, 0)
          .toNonIndexed(),
        c1,
      ),
    );
  }
  R.push(bx('#ffffff', h.hu * 2 + 1.05, 0.2, 0.7, 0, WALLH + rise + 0.2, 0));
  if (h.kind !== 'shed') {
    const u = h.hu * 0.55;
    R.push(bx('#7a6a62', 0.8, 1.7, 0.8, u, WALLH + rise + 0.2, -h.hw * 0.4), bx('#ffffff', 0.92, 0.16, 0.92, u, WALLH + rise + 1.1, -h.hw * 0.4));
    g.smoke = [u, WALLH + rise + 1.4, -h.hw * 0.4];
  }
  g.roof = add(
    R.map(q => (q.index ? q.toNonIndexed() : q)),
    wallM,
  );
  // a ceiling, only for eyes that are indoors: the roof itself would be black from below
  const lid = new T.Mesh(new T.PlaneGeometry(h.hu * 2, h.hw * 2).rotateX(PI / 2).translate(0, WALLH + 0.02, 0), lidM);
  lid.visible = false;
  g.add((g.lid = lid));
  g.position.set(h.x, 0, h.z);
  g.rotation.y = h.a;
  g.k = 1;
  return g;
}
// ---- hiding places -----------------------------------------------------------------------------------
const coal = [-1, 1].map(s => ob('#1c2126', 0.045, s * 0.1, 1.42, 0.25)),
  HIDEG = {
    snowman: mergeGeometries([
      ob('#f6fafd', 0.56, 0, 0.46, 0, 1, 0.95, 1),
      ob('#f2f7fb', 0.4, 0, 1.02, 0, 1, 0.92, 1),
      ob('#f8fbfd', 0.28, 0, 1.4, 0),
      ...coal,
      paint(new T.ConeGeometry(0.05, 0.3, 9).rotateX(PI / 2).translate(0, 1.36, 0.38), '#ff7f1e'),
      up('#23282e', 0.3, 0.05, 0, 1.63, 0),
      up('#23282e', 0.2, 0.3, 0, 1.78, 0),
      up('#d8321e', 0.21, 0.07, 0, 1.68, 0),
      paint(new T.TorusGeometry(0.27, 0.07, 8, 20).rotateX(PI / 2).translate(0, 1.2, 0), '#2f7db8'),
      ...[-1, 1].map(s => bx('#6d4a2c', 0.62, 0.05, 0.05, s * 0.62, 1.12, 0, s * 0.5)),
    ]),
    log: mergeGeometries([
      paint(new T.CylinderGeometry(0.52, 0.56, 1.7, 14, 1, true).rotateZ(PI / 2).translate(0, 0.5, 0), '#6d4a2c'),
      paint(
        new T.CylinderGeometry(0.42, 0.42, 1.66, 14, 1, true)
          .rotateZ(PI / 2)
          .scale(1, 1, -1)
          .translate(0, 0.5, 0),
        '#3a2617',
      ),
      ...[-1, 1].map(s => paint(new T.TorusGeometry(0.48, 0.07, 8, 20).rotateY(PI / 2).translate(s * 0.84, 0.5, 0), '#c79a68')),
      ob('#f6fafd', 0.5, 0, 0.92, 0, 1.6, 0.36, 0.9),
    ]),
    barrel: mergeGeometries([
      up('#a8672f', 0.42, 1.05, 0, 0.53, 0, 0.42, 18),
      ob('#b5722f', 0.5, 0, 0.53, 0, 1, 0.9, 1),
      ...[0.2, 0.86].map(y => paint(new T.TorusGeometry(0.46, 0.035, 8, 26).rotateX(PI / 2).translate(0, y, 0), '#4d565e')),
      up('#8a5530', 0.4, 0.06, 0, 1.07, 0),
      up('#f6fafd', 0.36, 0.08, 0, 1.12, 0),
    ]),
    locker: mergeGeometries([
      bx('#2f7db8', 0.92, 1.75, 0.72, 0, 0.88, 0),
      bx('#246594', 0.4, 1.6, 0.04, -0.215, 0.88, 0.37),
      bx('#246594', 0.4, 1.6, 0.04, 0.215, 0.88, 0.37),
      ...[1.42, 1.32, 1.22].flatMap(y => [-1, 1].map(s => bx('#163f5e', 0.24, 0.03, 0.02, s * 0.215, y, 0.395))),
      ...[-1, 1].map(s => bx('#ffc51f', 0.04, 0.14, 0.04, s * 0.06, 0.9, 0.4)),
    ]),
    crate: mergeGeometries([
      bx('#c08a4e', 0.98, 0.92, 0.98, 0, 0.46, 0),
      ...[0.08, 0.84].flatMap(y => [bx('#8a5530', 1.04, 0.13, 1.04, 0, y, 0)]),
      ...[-1, 1].flatMap(s => [bx('#8a5530', 0.13, 0.9, 1.05, s * 0.46, 0.46, 0), bx('#d8481e', 0.5, 0.24, 1.0, 0, 0.46, s * 0.012)]),
    ]),
    bed: mergeGeometries([
      bx('#8a5530', 1.06, 0.3, 1.5, 0, 0.18, 0),
      bx('#8a5530', 1.1, 0.95, 0.1, 0, 0.48, -0.74),
      bx('#c9361f', 1.12, 0.34, 1.12, 0, 0.46, 0.2),
      bx('#f4f1e8', 1.13, 0.1, 0.24, 0, 0.6, -0.36),
      ob('#ffffff', 0.3, 0, 0.62, -0.55, 1.2, 0.5, 0.7),
    ]),
    // marks a tree that can be climbed: a ladder, a nest of twigs and a flag
    tree: mergeGeometries([
      ...[-1, 1].map(s => bx('#c79a68', 0.06, 2, 0.06, s * 0.2, 1, 0.78)),
      ...[0, 1, 2, 3, 4].map(i => bx('#c79a68', 0.42, 0.06, 0.06, 0, 0.28 + i * 0.38, 0.8)),
      paint(new T.TorusGeometry(0.72, 0.15, 8, 22).rotateX(PI / 2).translate(0, 2.1, 0), '#7d5a36'),
      paint(
        new T.TorusGeometry(0.62, 0.12, 8, 18)
          .rotateX(PI / 2)
          .rotateZ(0.12)
          .translate(0, 2.24, 0),
        '#9a7247',
      ),
      bx('#ff7a2f', 0.42, 0.28, 0.03, 0.72, 2.75, 0.5),
      bx('#6d4a2c', 0.05, 0.9, 0.05, 0.5, 2.5, 0.5),
    ]),
  };
const moundG = (() => {
    const g = new T.SphereGeometry(0.62, 22, 10, 0, 2 * PI, 0, PI / 2).scale(0.92, 0.62, 1.12),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        z = p.getZ(i),
        k = 1 + 0.12 * sin(x * 13 + 1) * sin(z * 11);
      p.setXYZ(i, x * k, p.getY(i) * k - 0.015, z * k);
    }
    g.computeVertexNormals();
    return g;
  })(),
  ringG = new T.RingGeometry(0.86, 1.02, 40).rotateX(-PI / 2),
  goM = M.basic('#ffc51f'),
  chuteG = (() => {
    // ten panels, each one colour from edge to edge, and a darker lining for looking up at it
    const wedge = (i, r, c, flip) => {
      const g = new T.SphereGeometry(r, 3, 8, (i / 10) * 2 * PI, PI / 5, 0, 1.25);
      if (flip) {
        const x = g.index.array;
        for (let n = 0; n < x.length; n += 3) [x[n], x[n + 1]] = [x[n + 1], x[n]];
        g.computeVertexNormals();
      }
      return paint(g, c);
    };
    const all = [];
    for (let i = 0; i < 10; i++) all.push(wedge(i, 0.95, i % 2 ? '#ff7a2f' : '#fdfdf9'), wedge(i, 0.93, i % 2 ? '#c9551a' : '#cfdbe2', true));
    // from the rim (0.9 out, 0.3 up) down to the one hanging from it
    for (let i = 0; i < 5; i++)
      all.push(
        paint(
          new T.CylinderGeometry(0.012, 0.012, 1.31, 5)
            .rotateZ(-0.7)
            .translate(0.48, -0.2, 0)
            .rotateY((i / 5) * 2 * PI + 0.31),
          '#f4f1e8',
        ),
      );
    return mergeGeometries(all);
  })();
export const chute = () => stand(chuteG, M.prop, { cast: true });
let houses = [],
  props = [],
  lumps = [],
  mark = null;
export function camp(G, wallM) {
  Object.assign(HIDEG, NOOKS);
  for (const o of [...props, ...lumps, mark]) if (o) drop3(o);
  houses = LAND.houses.map((h, n) => {
    const g = flatKind(h.kind) ? shell2(h, wallM, n) : shell(h, wallM);
    G.add(g);
    return g;
  });
  props = LAND.hides.map(([x, z, kind, h, y = 0], i) => {
    const o = stand(HIDEG[kind], M.prop, { cast: true, receive: true });
    o.position.set(x, y, z);
    const H = LAND.houses[h];
    // furniture faces into the room
    o.y0 = H ? H.a + ((x - H.x) * H.si + (z - H.z) * H.co > 0 && kind === 'locker' ? PI : 0) : (i * 1.7) % 6.28;
    if (kind === 'tree') o.y0 = 0.2 * sin(i);
    if (kind === 'chimney') o.y0 = LAND.houses[+LAND.hides[i][5].slice(1)].a;
    o.rotation.y = o.y0;
    o.shake = 0;
    return track3(o);
  });
  lumps = Array.from({ length: 12 }, () => {
    const o = stand(moundG, snowM, { cast: true, receive: true });
    o.visible = false;
    o.k = 0;
    return track3(o);
  });
  mark = track3(stand(ringG, goM, { order: 3 }));
  scenery(G, wallM);
}
// Before moving somewhere else.
export const uncamp = () => {
  for (const o of town()) drop3(o);
};
// Seen from the ground rather than from above: buildings stay shut, and things further off matter.
let low = false;
export const lowView = on => (low = on);
// The hiding place somebody is looking out of is not drawn, nor is furniture between the close camera and its penguin.
let outOf = -1,
  lane = null;
export const clearFor = (n, L) => {
  outOf = n;
  lane = L;
};
const inWay = (x, z) => {
  const [a, b, X, Z] = lane,
    dx = X - a,
    dz = Z - b,
    l = dx * dx + dz * dz || 1,
    u = max(0, min(1, ((x - a) * dx + (z - b) * dz) / l));
  return hypot(x - a - dx * u, z - b - dz * u) < 0.6 && hypot(x - X, z - Z) > 0.5;
};
export const show = on => {
  if (!on) for (const o of [...props, ...lumps, mark, ...town()]) if (o) o.visible = false;
};
export const rattle = (n, k = 1) => {
  if (props[n]) props[n].shake = k;
};
export function campTick(s, t, dt, me, demo) {
  const near = (x, z, r) => !me || hypot(x - me.x, z - me.z) < r,
    e = 1 - Math.exp(-9 * dt);
  houses.forEach((g, i) => {
    const h = LAND.houses[i],
      home = !demo && me && !low && together(LAND, me.house, i);
    g.visible = demo || near(h.x, h.z, low ? 90 : 46);
    g.k += ((home ? 0 : 1) - g.k) * e;
    g.roof.visible = g.k > 0.45;
    g.lid.visible = low && !!me && together(LAND, me.house, i);
    if (g.lamps) g.lamps.visible = !(s.dark > s.t);
    g.roof.position.y = (1 - g.k) * 2.4;
    g.walls.scale.y = 0.42 + 0.58 * g.k;
    if (g.smoke && g.visible && g.k > 0.9 && Math.random() < dt * 3.5) {
      const [u, y, w] = g.smoke;
      puff(
        h.x + u * h.co + w * h.si,
        y,
        h.z - u * h.si + w * h.co,
        0.3 + Math.random() * 0.3,
        0.9,
        0.2,
        0.35 + Math.random() * 0.25,
        2.4,
        undefined,
        -0.2,
      );
    }
  });
  props.forEach((o, i) => {
    const [x, z] = LAND.hides[i];
    o.visible = !demo ? near(x, z, low ? 48 : 27) : hypot(x, z) < 30;
    if (o.visible && !demo && (i === outOf || (lane && LAND.hides[i][2] !== 'tree' && !(LAND.hides[i][4] > 0) && inWay(x, z)))) o.visible = false;
    if (!o.visible) return;
    o.shake = max(0, o.shake - dt * 1.7);
    // whoever is in there sees it breathe, and so does nobody else
    const mine = me && me.nest === i && !demo ? 0.012 * sin(t * 4) : 0;
    o.rotation.set(0, o.y0 + 0.1 * sin(t * 41) * o.shake, 0.09 * sin(t * 47) * o.shake);
    o.scale.set(1 + mine, 1 - mine + 0.05 * sin(t * 39) * o.shake, 1 + mine);
  });
  townTick(s, t, dt, me, demo, low);
  s.P.forEach((p, i) => {
    const o = lumps[i];
    if (!o) return;
    const go = hypot(p.vx, p.vz),
      on = p.dug && (p === me || (me && seen(me, p)) || (go > 0.5 && near(p.x, p.z, 15)) || (o.k > 0.02 && go > 0.2));
    o.k += ((on ? 1 : 0) - o.k) * (1 - Math.exp(-7 * dt));
    o.visible = o.k > 0.03 && !demo;
    if (o.visible) {
      o.position.set(p.x, 0, p.z);
      o.rotation.set(0, p.yaw, 0);
      o.scale.set(1 + 0.05 * sin(t * 9) * min(1, go), o.k * (1 + 0.09 * sin(t * 13) * min(1, go)), 1);
      if (go > 0.5 && Math.random() < dt * 14) puff(p.x, 0.1, p.z, (Math.random() - 0.5) * 2, 1.2, (Math.random() - 0.5) * 2, 0.1, 0.4);
    }
    // a little breath, every few seconds: look closely and you can spot somebody lying still
    if (p.dug && !demo && near(p.x, p.z, 13)) {
      o.breath = (o.breath ?? 1) - dt;
      if (o.breath < 0) {
        o.breath = 2.4 + Math.random() * 1.4;
        for (let n = 0; n < 4; n++)
          puff(p.x, 0.25, p.z, (Math.random() - 0.5) * 0.4, 0.7 + Math.random() * 0.4, (Math.random() - 0.5) * 0.4, 0.13, 0.9, undefined, -0.4);
      }
    }
    if (p.cloak && p !== me && p.hid && !demo && near(p.x, p.z, 9) && Math.random() < dt * 2.2)
      puff(p.x + (Math.random() - 0.5) * 0.7, 0.3 + Math.random(), p.z + (Math.random() - 0.5) * 0.7, 0, 0.2, 0, 0.05, 0.5, C('#bfe9ff'), 0);
  });
  const at = !demo && me && me.i !== undefined && s.wait <= 0 && !(me.nest >= 0) && !me.dug && !me.out && !me.trip ? nearby(s, me) : null,
    [mx, mz, my = 0] = !at
      ? []
      : at.k === 'nest'
        ? [LAND.hides[at.n][0], LAND.hides[at.n][1], LAND.hides[at.n][4]]
        : at.k === 'switch'
          ? LAND.button
          : at.k === 'ride' && !LAND.rides[at.n].loop
            ? LAND.rides[at.n].pts[0]
            : [];
  mark.visible = mx !== undefined;
  if (mark.visible) {
    const q = 1 + 0.06 * sin(t * 6);
    mark.position.set(mx, 0.07 + (my || 0), mz);
    mark.scale.set(q, 1, q);
  }
}
