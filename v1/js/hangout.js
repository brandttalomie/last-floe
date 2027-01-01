// The room between games: up to fifteen penguins on one floe who walk, dance, shove each other, throw snowballs, kick a
// beach ball and warm up by the fire. Every phone moves everybody the same way from the same few short messages: where
// somebody is heading, who shoved whom, who kicked the ball. Each phone has the last word on its own penguin.
import * as T from 'three';
import { madeOf, uFire, real } from './look.js';
import { blaze } from './air.js';
import { deck, cam, scene, puff, spray, splash } from './world.js';
import { snowball, DANCE } from './penguin.js';
import { HOT } from './hotbox.js';
import { BATTLE } from './acts.js';
const { sin, cos, hypot, max, min, PI } = Math,
  rn = () => Math.random() - 0.5;
// The room's ice (main.js draws it with this very number). It used to be drawn half a metre wider, and people fell through it.
export const R = 5.6,
  FIRE = [-2.7, -2.5];
const H = new Map(); // everybody, by id
let ball = null,
  fire = null,
  halves = null,
  balls = [],
  flames = 0,
  mineId = '',
  bots = 0;
export const ears = { splash() {}, thud() {}, squeak() {}, kick() {}, up() {}, drop() {} }; // main.js plugs the sounds in
export const crowdOf = id => H.get(id);
// Newcomers walk on from the nearest side and settle in a loose half ring facing the camera.
const seat = n => {
  // rows of seven, close enough together to fit an upright phone
  const row = (n / 7) | 0,
    a = PI / 2 + ((n % 7) - 3) * [0.36, 0.5, 0.5][row] + (row ? 0.2 : 0),
    r = [3, 1.9, 0.7][row] ?? 0.7;
  return [cos(a) * r, sin(a) * r];
};
function person(id, n) {
  let h = H.get(id);
  if (!h) {
    const used = [...H.values()].map(q => [q.tx, q.tz]);
    let s = seat(n);
    for (let i = 0; i < 15; i++) {
      const q = seat(i);
      if (used.every(u => hypot(u[0] - q[0], u[1] - q[1]) > 0.9)) {
        s = q;
        break;
      }
    }
    const side = s[0] < 0 ? -1 : 1;
    H.set(id, (h = { x: side * 4.8, z: s[1] * 0.4, y: 0, tx: s[0], tz: s[1], sx: 0, sz: 0, loop: -1, wet: 0, n: 0, hop: 0, yaw: 0 }));
  }
  return h;
}
// Lobby mini games. king: the ice gives way from the edge inwards and the last one dry wins. up: keep the ball off the ice.
let game = null,
  red = null,
  mark = null;
export const KING = { calm: 3.5, melt: 38, end: 1.25 };
const FLOAT = 3.4; // how hard the ball is pulled down while it is being kept up
// How far out it is still safe, so many seconds in.
export const safeAt = s =>
  s < KING.calm ? R : max(s > KING.calm + KING.melt + 8 ? 0.5 : KING.end, R - ((s - KING.calm) / KING.melt) * (R - KING.end));
// m: null, { k: 'king', L: [ids still in], t: seconds so far } or { k: 'up' }
export function mini(m) {
  if (m?.k !== game?.k || m?.i !== game?.i) {
    if (m?.k === 'king') {
      const near = [...H.keys()].filter(id => m.L.includes(id));
      near.forEach((id, i) => {
        const h = H.get(id),
          a = PI / 2 + (i / near.length) * 2 * PI,
          r = near.length > 7 ? 2.6 : 2.2;
        if (!h.wet) Object.assign(h, { tx: cos(a) * r, tz: sin(a) * r, sx: 0, sz: 0, loop: -1 });
      });
    }
    if (ball && (m?.k === 'up' || game?.k === 'up')) serve();
  }
  game = m;
}
function serve() {
  Object.assign(ball, { x: 0, z: 0.6, y: game?.k === 'up' || !ball.y ? 5 : ball.y, vx: 0, vz: 0, vy: 0, away: 0 });
}
export const serveBall = () => ball && Object.assign(ball, { x: 0, z: 0.6, y: 5.2, vx: 0, vz: 0, vy: 0, away: 0, down: false });
// Where the ball will come down, and in how long.
export function landing() {
  if (!ball) return null;
  const T0 = (ball.vy + Math.sqrt(max(0, ball.vy * ball.vy + 2 * FLOAT * max(0, ball.y - 0.6)))) / FLOAT;
  return [ball.x + ball.vx * T0, ball.z + ball.vz * T0, T0];
}
// Everybody round the fire: one row close in, a second behind it.
export function gather(id, i) {
  const back = i >= 7,
    n = back ? 8 : 7,
    j = back ? i - 7 : i,
    a = Math.atan2(-FIRE[1], -FIRE[0]) + (j / (n - 1) - 0.5) * (back ? 2.6 : 3.8),
    r = back ? 2.45 : 1.5;
  go(id, FIRE[0] + cos(a) * r, FIRE[1] + sin(a) * r);
}
const ring = (x, z, r) => {
  const d = hypot(x, z);
  return d > r ? [(x / d) * r, (z / d) * r] : [x, z];
};
export function go(id, x, z) {
  const h = H.get(id);
  if (!h || h.wet) return;
  const d = hypot(x - FIRE[0], z - FIRE[1]);
  if (d < 1.05) {
    const a = d > 0.05 ? Math.atan2(z - FIRE[1], x - FIRE[0]) : Math.atan2(h.z - FIRE[1], h.x - FIRE[0]);
    x = FIRE[0] + cos(a) * 1.15;
    z = FIRE[1] + sin(a) * 1.15;
  }
  if (hypot(x, z) > R) [x, z] = ring(x, z, R + 1.2); // into the sea it is
  h.tx = x;
  h.tz = z;
  h.loop = -1;
}
export function danceOn(id, i) {
  const h = H.get(id);
  if (!h) return;
  h.loop = i;
  h.fresh = true;
  h.tx = h.x;
  h.tz = h.z;
}
export function shove(a, b) {
  const p = H.get(a),
    q = H.get(b);
  if (!p || !q || q.wet || p.wet) return false;
  let dx = q.x - p.x,
    dz = q.z - p.z;
  const d = hypot(dx, dz) || 1;
  dx /= d;
  dz /= d;
  q.sx = dx * 8.5;
  q.sz = dz * 8.5;
  q.loop = -1;
  q.bonk = 7;
  p.lunge = 0.25;
  p.yaw = Math.atan2(dx, dz);
  spray(q.x, q.z, dx * 3, dz * 3, 8);
  ears.thud(5);
  return true;
}
export function toss(a, x, z) {
  const p = H.get(a);
  if (!p || p.wet) return;
  const m = snowball();
  m.scale.setScalar(0.7);
  deck.add(m);
  p.yaw = Math.atan2(x - p.x, z - p.z);
  p.lunge = 0.2;
  balls.push({ m, a, x0: p.x, z0: p.z, x, z, t: 0, T: max(0.35, hypot(x - p.x, z - p.z) * 0.12) });
}
export function kick(x, z, vx, vz, vy, y) {
  if (!ball) return;
  if (Number.isFinite(vy)) {
    if (game?.k !== 'up') return;
    Object.assign(ball, { x, z, vx, vz, vy: min(7, vy), y: Number.isFinite(y) ? y : ball.y, away: 0 });
    ears.kick();
    return ears.up();
  }
  Object.assign(ball, { x, z, vx, vz, vy: 2.6 + hypot(vx, vz) * 0.25, y: max(ball.y, 0.05), away: 0 });
  ears.kick();
}
export const where = id => {
  const h = H.get(id);
  return h && [h.x, h.z, h.tx, h.tz, h.loop].map(v => Math.round(v * 100) / 100);
};
export const ballAt = () => ball && [ball.x, ball.z, ball.vx, ball.vz].map(v => Math.round(v * 100) / 100);
const num = a => Array.isArray(a) && a.every(Number.isFinite);
// Somebody else's phone says where its penguin is and where it is going.
export function heard(id, a) {
  const h = H.get(id);
  if (!h || !num(a) || a.length < 5 || hypot(a[0], a[1]) > 9 || hypot(a[2], a[3]) > 9) return;
  const [x, z, tx, tz, loop] = a,
    d = hypot(x - h.x, z - h.z);
  if (!h.wet && !(hypot(h.sx, h.sz) > 1)) {
    if (d > 2.5) {
      h.x = x;
      h.z = z;
    } else if (d > 0.25) {
      h.ex = x - h.x;
      h.ez = z - h.z;
    }
  }
  h.tx = tx;
  h.tz = tz;
  if (h.loop !== loop) {
    h.loop = loop | 0;
    h.fresh = true;
  }
}
export function ballHeard(a) {
  if (game?.k !== 'up' && ball && num(a) && hypot(ball.x - a[0], ball.z - a[1]) > 0.6 && !ball.away)
    Object.assign(ball, { x: a[0], z: a[1], vx: a[2], vz: a[3] });
}
// ---- the things on the ice ----------------------------------------------------------------------
function props() {
  const g = new T.SphereGeometry(0.36, 28, 20),
    n = g.toNonIndexed(),
    p = n.attributes.position,
    c = new Float32Array(p.count * 3),
    k = new T.Color(),
    W = ['#ff4f45', '#ffffff', '#ffc51f', '#ffffff', '#2f8fe0', '#ffffff'];
  for (let i = 0; i < p.count; i += 3) {
    const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3,
      z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3,
      y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3;
    k.set(Math.abs(y) > 0.335 ? '#ffffff' : W[Math.floor(((Math.atan2(z, x) / PI + 1) * 3) % 6)]);
    for (let j = 0; j < 3; j++) c.set([k.r, k.g, k.b], (i + j) * 3);
  }
  n.setAttribute('color', new T.BufferAttribute(c, 3));
  const m = new T.Mesh(n, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.35 }));
  m.castShadow = true;
  ball = { m, x: 2.2, z: -1, y: 0, vx: 0, vz: 0, vy: 0, away: 0 };
  fire = new T.Group();
  const wood = madeOf(new T.MeshStandardMaterial({ color: '#6d4a2c', roughness: 0.9 }), 1.6),
    stone = madeOf(new T.MeshStandardMaterial({ color: '#8d99a3', roughness: 0.95 }), 1.6);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * PI * 2,
      s = new T.Mesh(new T.DodecahedronGeometry(0.15 + (i % 3) * 0.02), stone);
    s.position.set(cos(a) * 0.55, 0.07, sin(a) * 0.55);
    s.rotation.set(i, i * 2, 0);
    s.castShadow = true;
    fire.add(s);
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * PI * 2,
      l = new T.Mesh(new T.CylinderGeometry(0.055, 0.07, 0.75, 8), wood);
    l.position.set(cos(a) * 0.16, 0.24, sin(a) * 0.16);
    l.rotation.set(sin(a) * 0.75, 0, -cos(a) * 0.75);
    l.castShadow = true;
    fire.add(l);
  }
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const x = cv.getContext('2d'),
    r = x.createRadialGradient(32, 32, 1, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,190,90,1)');
  r.addColorStop(0.4, 'rgba(255,140,40,.4)');
  r.addColorStop(1, 'rgba(255,120,20,0)');
  x.fillStyle = r;
  x.fillRect(0, 0, 64, 64);
  const glow = new T.Mesh(
    new T.PlaneGeometry(4.6, 4.6).rotateX(-PI / 2),
    new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }),
  );
  glow.position.y = 0.02;
  glow.renderOrder = 2;
  fire.glow = glow;
  fire.tongues = [0, 1, 2].map(i => {
    const f = new T.Mesh(
      new T.ConeGeometry(0.2 - i * 0.05, 0.75 - i * 0.16, 9, 1, true).translate(0, 0.36 - i * 0.08, 0),
      new T.MeshBasicMaterial({
        color: ['#ff6a1c', '#ffa62b', '#fff0a8'][i],
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        side: T.DoubleSide,
        toneMapped: false,
      }),
    );
    f.position.y = 0.12;
    f.renderOrder = 3 + i;
    fire.add(f);
    return f;
  });
  fire.add(glow);
  if (real) {
    fire.tongues.forEach(f => (f.visible = false));
    const b = blaze();
    b.position.y = 0.08;
    fire.add(b);
  }
  camp(wood);
  fire.position.set(FIRE[0], 0, FIRE[1]);
  red = new T.Mesh(
    new T.RingGeometry(1, 2, 72, 1).rotateX(-PI / 2),
    new T.MeshBasicMaterial({ color: '#ff3b30', transparent: true, opacity: 0.5, depthWrite: false, side: T.DoubleSide }),
  );
  red.position.y = 0.014;
  red.renderOrder = 1;
  mark = new T.Mesh(
    new T.RingGeometry(0.42, 0.56, 40).rotateX(-PI / 2),
    new T.MeshBasicMaterial({ color: '#ffd62e', transparent: true, opacity: 0.95, depthWrite: false, side: T.DoubleSide, toneMapped: false }),
  );
  mark.position.y = 0.02;
  mark.renderOrder = 3;
  halves = [-1, 1].map(s => {
    const h = new T.Mesh(
      new T.CircleGeometry(R - 0.15, 48, s < 0 ? PI / 2 : -PI / 2, PI).rotateX(-PI / 2),
      new T.MeshBasicMaterial({ color: s < 0 ? '#6fd3ff' : '#ff8a4c', transparent: true, opacity: 0.3, depthWrite: false }),
    );
    h.position.set(s * 0.06, 0.012, 0);
    h.renderOrder = 1;
    return h;
  });
}
// Behind the fire: two logs to sit on and a stack of crates, all under the same thick snow.
function camp(wood) {
  const out = Math.atan2(FIRE[1], FIRE[0]), // away from the middle, by the edge, where nobody has to walk
    snow = madeOf(new T.MeshStandardMaterial({ color: '#f2f7fc', roughness: 0.92 }), 1.4),
    put = (geo, m, a, r, y, turn = 0, tip = 0) => {
      const o = new T.Mesh(geo, m);
      o.position.set(cos(out + a) * r - FIRE[0], y, sin(out + a) * r - FIRE[1]);
      o.rotation.set(tip, -(out + a) + turn, 0, 'YXZ');
      o.castShadow = o.receiveShadow = true;
      fire.add(o);
      return o;
    },
    heap = (w, h, d) => new T.SphereGeometry(1, 22, 12, 0, PI * 2, 0, PI / 2).scale(w, h, d),
    log = new T.CylinderGeometry(0.17, 0.19, 1.25, 14).rotateX(PI / 2),
    box = s => new T.BoxGeometry(s, s, s);
  for (const a of [-0.33, 0.3]) {
    put(log, wood, a, 4.75, 0.17, a);
    put(heap(0.15, 0.09, 0.56), snow, a, 4.75, 0.31, a);
    put(heap(0.42, 0.12, 0.8), snow, a, 4.86, 0, a);
  }
  put(box(0.52), wood, 0.02, 5.02, 0.26, 0.2);
  put(heap(0.29, 0.12, 0.29), snow, 0.02, 5.02, 0.51, 0.2);
  put(box(0.38), wood, 0.12, 4.86, 0.19, -0.5);
  put(heap(0.21, 0.09, 0.21), snow, 0.12, 4.86, 0.37, -0.5);
  put(heap(0.8, 0.2, 0.7), snow, 0.06, 5.1, 0);
}
let up = false;
export function open(on) {
  if (on === up) return;
  up = on;
  if (on && !ball) props();
  const all = [ball?.m, fire, red, mark, ...(halves || [])].filter(Boolean);
  for (const o of all) on ? deck.add(o) : deck.remove(o);
  if (!on) {
    uFire.value.w = 0;
    balls.forEach(b => deck.remove(b.m));
    balls = [];
    H.clear();
    ball && Object.assign(ball, { x: 2.6, z: -1.4, y: 0, vx: 0, vz: 0, away: 0 });
  }
}
// ---- every frame -------------------------------------------------------------------------------
// folk: [{ id, b }] in the same order as demos. o: { me, host, teams, still, say(what, ...) }
export function crowd(t, dt, demos, folk, o) {
  mineId = o.me;
  if (folk.length) for (const id of H.keys()) if (!folk.some(p => p.id === id)) H.delete(id);
  halves.forEach(h => (h.visible = !!o.teams && !game));
  const king = game?.k === 'king',
    keepUp = game?.k === 'up',
    safe = king ? safeAt(game.t) : R;
  red.visible = king && safe < R - 0.02;
  if (red.visible) {
    const p = red.geometry.attributes.position,
      n = p.count / 2;
    for (let i = 0; i < n; i++) {
      const a = (i / (n - 1)) * 2 * PI;
      p.setXYZ(i, cos(a) * safe, 0, sin(a) * safe);
      p.setXYZ(n + i, cos(a) * (R + 0.35), 0, sin(a) * (R + 0.35));
    }
    p.needsUpdate = true;
    red.geometry.computeBoundingSphere();
    red.material.opacity = 0.42 + 0.14 * sin(t * 6);
  }
  mark.visible = keepUp && !ball.down;
  if (mark.visible) {
    const l = landing();
    mark.position.x = l[0];
    mark.position.z = l[1];
    mark.scale.setScalar(1 + min(1.4, l[2] * 0.55));
  }
  const L = folk.map((p, i) => person(p.id, i)),
    ours = p => p.id === o.me || (p.b && o.host);
  folk.forEach((p, i) => {
    const h = L[i],
      k = demos[i];
    if (!k) return;
    let vx = 0,
      vz = 0;
    if (h.wet) {
      // in with a splash, out of sight, and back up onto the ice
      h.wet += dt;
      const a = Math.atan2(h.z, h.x),
        w = h.wet;
      if (w < 0.55) {
        h.x += h.wx * dt;
        h.z += h.wz * dt;
        h.y = 1.1 * w - 5.5 * w * w;
        k.spin = 5;
      } else if (!h.plop) {
        h.plop = true;
        splash(h.x, h.z);
        ears.splash();
      } else if (w > 1.9 && w < 2.6) {
        const u = (w - 1.9) / 0.7;
        if (!h.out) {
          h.out = true;
          splash(cos(a) * (R + 0.5), sin(a) * (R + 0.5));
        }
        h.x = cos(a) * (R + 0.5 - 1.5 * u);
        h.z = sin(a) * (R + 0.5 - 1.5 * u);
        h.y = -1 + 4.6 * u - 3.6 * u * u;
      } else if (w >= 2.6) {
        Object.assign(h, { wet: 0, plop: false, out: false, y: 0, tx: h.x, tz: h.z, sx: 0, sz: 0 });
        k.bonk(5);
        spray(h.x, h.z, 0, 0, 14);
        if (ours(p)) o.say('at', p.id);
      }
      const under = w >= 0.55 && w < 1.95;
      k.p.g.visible = !under;
      k.blob.visible = false;
    } else {
      k.p.g.visible = true;
      if (h.ex || h.ez) {
        const q = min(1, dt * 5);
        h.x += h.ex * q;
        h.z += h.ez * q;
        h.ex *= 1 - q;
        h.ez *= 1 - q;
      }
      const s = hypot(h.sx, h.sz);
      if (s > 0.35) {
        vx = h.sx;
        vz = h.sz;
        h.x += h.sx * dt;
        h.z += h.sz * dt;
        const f = Math.exp(-3.1 * dt);
        h.sx *= f;
        h.sz *= f;
        h.go = 0;
        if (hypot(h.sx, h.sz) <= 0.35) {
          h.sx = h.sz = 0;
          h.tx = h.x;
          h.tz = h.z;
          if (ours(p)) o.say('at', p.id);
        }
      } else {
        const dx = h.tx - h.x,
          dz = h.tz - h.z,
          d = hypot(dx, dz);
        if (d > 0.06) {
          // off at a run and onto its belly for anything far, slowing in good time, and only then back on its feet
          h.fast = d > 1.9 || (h.fast && d > 0.12);
          const top = h.fast ? max(1.3, min(6.4, Math.sqrt(2 * 5.5 * d))) : min(1.19, d * 5 + 0.25);
          h.go = h.go > top ? max(top, h.go - dt * 16) : min(top, (h.go || 0) + dt * (h.fast ? 11 : 5));
          const v = h.go;
          vx = (dx / d) * v;
          vz = (dz / d) * v;
          const m = min(1, (v * dt) / d);
          h.x += dx * m;
          h.z += dz * m;
          if (v > 3 && Math.random() < dt * 26) spray(h.x, h.z, -vx, -vz);
        } else h.fast = h.go = 0;
      }
      // room for everybody, and nobody in the fire
      L.forEach((q, j) => {
        if (q === h || q.wet) return;
        const dx = h.x - q.x,
          dz = h.z - q.z,
          d = hypot(dx, dz) || 0.01;
        if (d < 0.86) {
          const m = (0.86 - d) * min(1, dt * 7);
          h.x += (dx / d) * m + (d < 0.05 ? (i - j) * 0.01 : 0);
          h.z += (dz / d) * m;
          if (hypot(h.tx - h.x, h.tz - h.z) < 0.9) {
            h.tx = h.x;
            h.tz = h.z;
          }
        }
      });
      const fd = hypot(h.x - FIRE[0], h.z - FIRE[1]);
      if (fd < 0.95) {
        h.x = FIRE[0] + ((h.x - FIRE[0]) / (fd || 1)) * 0.95;
        h.z = FIRE[1] + ((h.z - FIRE[1]) / (fd || 1)) * 0.95;
      }
      const r = hypot(h.x, h.z);
      const inIt = king && game.L.includes(p.id);
      if (r > (inIt ? safe : R + 0.12)) {
        // over the lip first, so nobody sinks through what is still ice
        if (!inIt && r < R + 0.45) {
          h.x *= (R + 0.45) / r;
          h.z *= (R + 0.45) / r;
        }
        if (inIt && ours(p)) o.out(p.id);
        const v = max(2.2, hypot(vx, vz) * 0.6);
        if (r > 0.01) Object.assign(h, { wet: 0.001, wx: (h.x / r) * v, wz: (h.z / r) * v, loop: -1, sx: 0, sz: 0 });
      }
      k.spin = 0;
      const going = hypot(vx, vz) > 0.4;
      h.lunge = max(0, (h.lunge || 0) - dt);
      const want = going
        ? Math.atan2(vx, vz)
        : h.lunge > 0
          ? h.yaw
          : fd < 2.1
            ? Math.atan2(FIRE[0] - h.x, FIRE[1] - h.z)
            : Math.atan2(cam.position.x - h.x, cam.position.z - h.z) * 0.75;
      let e = want - k.yaw;
      e = ((((e + PI) % (2 * PI)) + 2 * PI) % (2 * PI)) - PI;
      k.yaw += e * min(1, dt * (h.lunge > 0 ? 18 : 7));
      if (h.bonk) {
        k.bonk(h.bonk);
        h.bonk = 0;
      }
      // dancers keep going until they walk off, all on the same beat, so a crowd falls into step
      if (h.loop >= 0 && !going) {
        const at = (Date.now() / 1000) % DANCE;
        if (h.fresh || k.moodT <= dt * 1.5) {
          k.emote(h.loop, 0);
          if (h.loop >= HOT && h.loop !== BATTLE)
            h.loop = -1; // once is plenty
          else k.moodT = max(0.3, DANCE - at);
          h.fresh = false;
        }
      } else if (going && k.moodT > 0) k.moodT = min(k.moodT, 0.05);
      k.blob.visible = h.y < 0.3;
    }
    k.x = h.x;
    k.z = h.z;
    k.y = h.y + (h.lunge > 0 ? 0.12 * sin((h.lunge / 0.25) * PI) : 0);
    k.blob.position.x = k.x;
    k.blob.position.z = k.z;
    k.pose(t, dt, h.wet ? 0 : vx, h.wet ? 0 : vz);
    // kicking the ball: only the phone that owns the foot decides
    if (keepUp) {
      const d = hypot(ball.x - h.x, ball.z - h.z);
      if (!h.wet && ours(p) && !ball.down && ball.vy < 0 && ball.y < 1.15 && d < 1 && !(h.kt > t)) {
        // up it goes, towards somewhere new, a little quicker each time
        h.kt = t + 0.6;
        k.bonk(3);
        const up = max(3.1, 4.9 - o.count * 0.05),
          air = (2 * up) / FLOAT,
          far = min(3.6, 1.6 + o.count * 0.08);
        let a = 0,
          x = 0,
          z = 0;
        for (let i = 0; i < 9; i++) {
          a = Math.random() * 6.283;
          x = ball.x + cos(a) * far;
          z = ball.z + sin(a) * far;
          if (hypot(x, z) < R - 1 && hypot(x - FIRE[0], z - FIRE[1]) > 1.7) break;
          x = rn() * 3 + 0.6;
          z = rn() * 3 + 0.6;
        }
        const m = [ball.x, ball.z, (x - ball.x) / air, (z - ball.z) / air, up, max(0.5, ball.y)].map(q => Math.round(q * 100) / 100);
        kick(...m);
        o.say('kick', m);
      }
    } else if (!h.wet && ours(p) && !ball.away && ball.y < 0.9 && !(h.kt > t)) {
      const dx = ball.x - h.x,
        dz = ball.z - h.z,
        d = hypot(dx, dz) || 0.01;
      if (d < 0.8) {
        h.kt = t + 0.35;
        const v = 3.2 + hypot(vx, vz) * 0.8;
        kick(ball.x, ball.z, (dx / d) * v, (dz / d) * v);
        o.say('kick', [ball.x, ball.z, ball.vx, ball.vz]);
      }
    }
  });
  // the ball
  if (keepUp && !ball.away) {
    if (!ball.down) {
      ball.vy -= FLOAT * dt;
      ball.y += ball.vy * dt;
      ball.x += ball.vx * dt;
      ball.z += ball.vz * dt;
      if (ball.y <= 0) {
        Object.assign(ball, { y: 0, vx: 0, vz: 0, vy: 0, down: true });
        spray(ball.x, ball.z, 0, 0, 16);
        if (o.host) ears.drop();
      }
    }
  } else if (ball.away) {
    ball.away += dt;
    ball.y = ball.away < 2.4 ? -0.18 + 0.05 * sin(t * 4) : (ball.y += ball.vy * dt);
    if (ball.away > 2.4 && ball.y < 0) Object.assign(ball, { away: 0, x: rn() * 2, z: rn() * 2, y: 5, vx: 0, vz: 0, vy: 0 });
  } else {
    ball.vy -= 13 * dt;
    ball.y += ball.vy * dt;
    if (ball.y < 0) {
      ball.y = 0;
      ball.vy = ball.vy < -1.4 ? -ball.vy * 0.62 : 0;
    }
    const f = Math.exp(-(ball.y > 0.02 ? 0.15 : 0.75) * dt);
    ball.vx *= f;
    ball.vz *= f;
    ball.x += ball.vx * dt;
    ball.z += ball.vz * dt;
    const fx = ball.x - FIRE[0],
      fz = ball.z - FIRE[1],
      fd = hypot(fx, fz);
    if (fd < 0.95 && ball.y < 0.6) {
      const v = (ball.vx * fx + ball.vz * fz) / (fd || 1);
      ball.x = FIRE[0] + (fx / (fd || 1)) * 0.95;
      ball.z = FIRE[1] + (fz / (fd || 1)) * 0.95;
      if (v < 0) {
        ball.vx -= (1.6 * v * fx) / fd;
        ball.vz -= (1.6 * v * fz) / fd;
      }
    }
    if (hypot(ball.x, ball.z) > R + 0.25) {
      ball.away = 0.001;
      ball.vy = 0;
      splash(ball.x, ball.z);
      ears.splash();
    }
  }
  ball.m.position.set(ball.x, ball.y + 0.36, ball.z);
  ball.m.rotation.x += (ball.vz * dt) / 0.36;
  ball.m.rotation.z -= (ball.vx * dt) / 0.36;
  // snowballs
  balls = balls.filter(b => {
    b.t += dt;
    const u = min(1, b.t / b.T);
    b.m.position.set(b.x0 + (b.x - b.x0) * u, 0.95 + 1.5 * u * (1 - u) * 2 - 0.35 * u, b.z0 + (b.z - b.z0) * u);
    if (u < 1) return true;
    deck.remove(b.m);
    spray(b.x, b.z, 0, 0, 12);
    ears.thud(3);
    folk.forEach((p, i) => {
      const h = L[i];
      if (p.id === b.a || h.wet || hypot(h.x - b.x, h.z - b.z) > 0.75) return;
      demos[i]?.bonk(5);
      const d = hypot(b.x - b.x0, b.z - b.z0) || 1;
      h.sx += ((b.x - b.x0) / d) * 2;
      h.sz += ((b.z - b.z0) / d) * 2;
      ears.squeak();
    });
    if (hypot(ball.x - b.x, ball.z - b.z) < 0.8) kick(ball.x, ball.z, (b.x - b.x0) * 1.2, (b.z - b.z0) * 1.2);
    return false;
  });
  // the fire
  fire.tongues.forEach((f, i) => {
    f.scale.set(1 + 0.13 * sin(t * (11 + i * 3)), 1 + 0.22 * sin(t * (9 + i * 4) + i), 1 + 0.13 * cos(t * (12 + i * 2)));
    f.rotation.y = t * (1 + i);
  });
  fire.glow.material.opacity = 0.55 + 0.08 * sin(t * 13) + 0.06 * sin(t * 7.3);
  Object.assign(uFire.value, { x: FIRE[0], y: 0.75, z: FIRE[1], w: 1.5 + 0.2 * sin(t * 13) + 0.16 * sin(t * 7.3) }); // it lights whoever stands by it
  flames += dt;
  if (!o.still && flames > 0.16) {
    flames = 0;
    puff(
      FIRE[0] + rn() * 0.3,
      0.7,
      FIRE[1] + rn() * 0.3,
      rn() * 0.3,
      1.3,
      rn() * 0.3,
      0.09,
      1.1,
      new T.Color(Math.random() < 0.5 ? '#ff9a3c' : '#6b6b72'),
      -0.6,
    );
  }
  // bots amuse themselves; the host's phone decides what they get up to
  if (o.host && game && (bots -= dt) < 0) {
    bots = 0.45;
    const free = folk.filter(p => p.b && !H.get(p.id)?.wet);
    if (keepUp && !ball.down) {
      const [x, z] = landing(),
        near = free.sort((a, b) => hypot(H.get(a.id).x - x, H.get(a.id).z - z) - hypot(H.get(b.id).x - x, H.get(b.id).z - z))[0];
      if (near && Math.random() < 0.75) {
        go(near.id, x + rn() * 0.5, z + rn() * 0.5);
        o.say('at', near.id);
      }
    }
    if (king && game.t > KING.calm)
      for (const p of free.filter(p => game.L.includes(p.id))) {
        const h = H.get(p.id),
          rest = folk
            .filter(q => q.id !== p.id && game.L.includes(q.id) && H.get(q.id) && !H.get(q.id).wet)
            .sort((a, b) => hypot(H.get(a.id).x - h.x, H.get(a.id).z - h.z) - hypot(H.get(b.id).x - h.x, H.get(b.id).z - h.z))[0],
          q = rest && H.get(rest.id);
        if (hypot(h.x, h.z) > safe - 0.6) go(p.id, rn() * 0.8, rn() * 0.8);
        else if (q && hypot(q.x - h.x, q.z - h.z) < 1.3) Math.random() < 0.3 && o.botShove(p.id, rest.id);
        else if (q && Math.random() < 0.5) go(p.id, q.x * 0.8, q.z * 0.8);
        else continue;
        o.say('at', p.id);
      }
  }
  if (o.host && !game && (bots -= dt) < 0) {
    bots = 2.5 + Math.random() * 4;
    const B = folk.filter(p => p.b && !H.get(p.id)?.wet);
    if (B.length) {
      const p = B[(Math.random() * B.length) | 0],
        w = Math.random();
      if (w < 0.28) danceOn(p.id, [0, 2, 0, 2][(Math.random() * 4) | 0]);
      else if (w < 0.45) go(p.id, ball.x, ball.z);
      else if (w < 0.6) go(p.id, FIRE[0] + 1.2, FIRE[1] + rn() * 1.6);
      else {
        const a = Math.random() * 6.283,
          r = 1 + Math.random() * 3;
        go(p.id, cos(a) * r, 0.8 + sin(a) * r * 0.85);
      }
      o.say('at', p.id);
    }
  }
}
// What a finger landed on: a penguin, the ball, the ice, or the sea.
const ray = new T.Raycaster(),
  v = new T.Vector3(),
  sph = new T.Sphere(),
  flat = new T.Plane(new T.Vector3(0, 1, 0), 0);
export function touch(px, py, demos, n) {
  ray.setFromCamera({ x: (px / innerWidth) * 2 - 1, y: 1 - (py / innerHeight) * 2 }, cam);
  let best = null,
    bd = 1e9;
  demos.slice(0, n).forEach((k, i) => {
    if (k.hidden || !k.p.g.visible) return;
    sph.set(v.set(k.x, k.y + 0.75 + deck.position.y, k.z), 0.68);
    const h = ray.ray.intersectSphere(sph, new T.Vector3());
    if (h && h.distanceTo(cam.position) < bd) {
      bd = h.distanceTo(cam.position);
      best = { i };
    }
  });
  if (best) return best;
  flat.constant = -deck.position.y;
  const p = ray.ray.intersectPlane(flat, new T.Vector3());
  if (!p || hypot(p.x, p.z) > 14) return null;
  return { at: [p.x, p.z] };
}
