// Weapons testing: a roped-off stretch of the street where one penguin tries out the snow side's contraptions on a snowman.
// Town life goes on behind it. main.js hands over the camera and the taps while it is open.
import { T, V, C, sin, cos, PI, min, max, hypot, clamp, rod, orb, ringAt, part, group, ball, cube, paint } from './parts.js';
import { deck, cam, puff, hAt, trails } from './world.js';
import { track3, drop3 } from './game/batch.js';
import { box } from './solids.js';
import { Actor } from './actor.js';
import { snd } from './sound.js';
import { Rig } from './rig.js';
import { WEAPONS } from './contraptions.js';
const $ = i => document.getElementById(i),
  calm = matchMedia('(prefers-reduced-motion: reduce)').matches,
  S = { i: 0, u: -1, wait: 0.8, loop: !calm, walk: false, tags: true, cam: 0 },
  // where the penguin stands and which way it faces; at(x, y, z) is a spot seen from there: x to its side, z ahead
  O = { x: 1.5, z: 4.75, yaw: -PI / 2 },
  at = (x, y, z) => V(O.x + cos(O.yaw) * x + sin(O.yaw) * z, y, O.z - sin(O.yaw) * x + cos(O.yaw) * z),
  root = track3(new T.Group()),
  fence = box(0.6, 4.5, 2.7, 1.4, -1, 1.6); // townsfolk walk round it
deck.add(root);
root.visible = false;
fence.off = true;
let r = null,
  w = null,
  W = null,
  t = 5,
  say = () => {},
  api = {},
  done = new Set();
const walk = { x: 0, z: 0, yaw: 0, v: 0 },
  home = () => Object.assign(walk, { x: O.x, z: O.z, yaw: O.yaw, v: 0 });
// ---- the snowman: three balls on springs -------------------------------------------------------------------
const man = (() => {
  const base = group(),
    mid = group(),
    head = group(),
    b = [ball(0.4), ball(0.29), ball(0.21)];
  b[0].position.y = 0.34;
  b[1].position.y = 0.2;
  b[2].position.y = 0.17;
  base.add(b[0], mid);
  mid.position.y = 0.6;
  mid.add(b[1], head, part('manMid', () => [0.3, 0.18].map(y => orb('#22303c', 0.026, V(0, y, -0.285))).concat([-1, 1].flatMap(s => [rod(C.dark, V(s * 0.24, 0.26, 0), V(s * 0.6, 0.46, -0.05), 0.02), rod(C.dark, V(s * 0.48, 0.39, -0.03), V(s * 0.58, 0.32, -0.06), 0.014)]), [ringAt(C.red, V(0, 0.44, 0), V(0, 1, 0), 0.17, 0.05), rod(C.red, V(0.1, 0.42, -0.16), V(0.13, 0.18, -0.3), 0.045)])));
  head.position.y = 0.43;
  head.add(b[2], part('manHead', () => [rod('#f27a2c', V(0, 0.18, -0.18), V(0, 0.16, -0.42), 0.036, 0.006), orb('#22303c', 0.028, V(-0.075, 0.24, -0.185)), orb('#22303c', 0.028, V(0.075, 0.24, -0.185)), paint(new T.CylinderGeometry(0.13, 0.17, 0.2, 18).translate(0, 0.42, 0), C.tin), ringAt(C.iron, V(0, 0.33, 0), V(0, 1, 0), 0.17, 0.016)]));
  root.add(base);
  base.rotation.order = 'YXZ';
  return { base, mid, head, x: 0, z: 0, vx: 0, vz: 0, bx: 0, bz: 0, wx: 0, wz: 0, hy: 0, hv: 0, spin: 0, sv: 0, home: 2.9, since: 9 };
})();
function hit(dx, dz, f, up = 0) {
  man.wx += dx * f * 3.2;
  man.wz += dz * f * 3.2;
  if (up) {
    man.vx += dx * up;
    man.vz += dz * up;
    if (up > 1.4) man.hv = max(man.hv, 1.3 + up * 0.55);
    man.sv += up * 2;
  }
  man.since = 0;
}
function manTick(dt) {
  const m = man;
  m.since += dt;
  const n = 4,
    h = dt / n;
  for (let i = 0; i < n; i++) {
    m.wx += (-m.bx * 150 - m.wx * 5.5) * h;
    m.wz += (-m.bz * 150 - m.wz * 5.5) * h;
    m.bx = clamp(m.bx + m.wx * h, -0.75, 0.75);
    m.bz = clamp(m.bz + m.wz * h, -0.75, 0.75);
    if (m.hy > 0 || m.hv > 0) (m.hv -= 9 * h), (m.hy += m.hv * h);
    if (m.hy <= 0 && m.hv < 0) (m.hy = 0), (m.hv = 0), (m.wz += 0.8);
  }
  const back = m.since > 0.9 ? 1 : 0;
  m.vx += (-m.x * 14 * back - m.vx * (back ? 6 : 3.2)) * dt;
  m.vz += (-m.z * 14 * back - m.vz * (back ? 6 : 3.2)) * dt;
  m.x += m.vx * dt;
  m.z += m.vz * dt;
  m.base.position.copy(at(m.x, 0, m.home + m.z));
  m.base.rotation.set(m.bz * 0.12, O.yaw, -m.bx * 0.12);
  m.mid.rotation.set(m.bz * 0.4, 0, -m.bx * 0.4);
  m.spin += m.sv * dt;
  m.sv += (-m.spin * 30 - m.sv * 4) * dt;
  m.head.position.y = 0.43 + m.hy;
  m.head.rotation.set(m.bz * 0.6 + m.hy * 0.5, m.spin, -m.bx * 0.6);
}
// ---- what weapons do to the world --------------------------------------------------------------------------
const shots = [],
  G = 9.8,
  SNOW = new T.Color('#ffffff'),
  ICE = new T.Color('#a9e6ff'),
  splat = (p, n, v, c = SNOW) => {
    for (let i = 0; i < n; i++) puff(p.x, p.y, p.z, (Math.random() - 0.5) * v, Math.random() * v * 0.7, (Math.random() - 0.5) * v, 0.06 + Math.random() * 0.1, 0.35 + Math.random() * 0.35, c, 8);
  },
  yell = (s, p, c = '#ffd83d') => S.cam < 3 && say(s, p.x, p.y, p.z, c),
  target = y => at(man.x, y, man.home + man.z - 0.3),
  fx = {
    // the throw that comes down on the snowman after T seconds, at height y. Out walking, it just goes forward
    aim(p, T1, y) {
      const f = S.walk ? V(sin(walk.yaw) * 3 + walk.x, y, cos(walk.yaw) * 3 + walk.z) : target(y);
      return V((f.x - p.x) / T1, (f.y - p.y) / T1 + (G * T1) / 2, (f.z - p.z) / T1);
    },
    shoot(p, v, q, kind) {
      const o = kind ? cube(q) : ball(q);
      o.position.copy(p);
      root.add(o);
      shots.push({ o, v, q, kind, t: 0 });
      splat(p, q > 0.2 ? 14 : kind ? 3 : 5, 1.6);
      if (!kind) snd.lob();
    },
    sound(k) {
      if (k === 'pump') snd.poof(0.6);
    },
    smack(f, y, txt, side = 0) {
      if (S.walk) return;
      const p = target(y);
      hit(side * 0.6, 1, 1 + f * 0.35, f);
      splat(p, 16, 3);
      snd.slap();
      yell(txt, target(y + 0.75));
    },
    blow(p, k) {
      const y = walk.yaw;
      for (let i = 0; i < 3; i++) {
        const a = y + (Math.random() - 0.5) * 0.5,
          q = 3 + Math.random() * 3 * k;
        puff(p.x, p.y, p.z, sin(a) * q, 0.3 + Math.random() * 1.1, cos(a) * q, 0.12 + Math.random() * 0.16, 0.45 + Math.random() * 0.2, SNOW, 0.5);
      }
      if (Math.random() < 0.3) snd.poof(0.5);
      if (!S.walk) (man.vz += 0.13 * k), hit(0, 1, 0.11 * k);
    },
    word(s, p) {
      const q = r.k.p.g.localToWorld(p.clone());
      q.y += 0.35;
      yell(s, q);
    },
  };
function shotsTick(dt) {
  for (let i = shots.length - 1; i >= 0; i--) {
    const s = shots[i],
      p = s.o.position,
      ice = !!s.kind,
      floor = hAt(p.x, p.z);
    s.t += dt;
    s.v.y -= G * dt;
    p.addScaledVector(s.v, dt);
    s.o.rotation.x += dt * (s.done ? 0 : 9);
    s.o.rotation.y += dt * (s.done ? hypot(s.v.x, s.v.z) * 2 : ice ? 6 : 0);
    if (s.q > 0.2 && Math.random() < 0.6) puff(p.x, p.y, p.z, 0, 0, 0, 0.07, 0.4, SNOW, 1);
    const c = man.base.position,
      on = !s.hit && !S.walk && p.y < 1.5 + man.hy && hypot(p.x - c.x, p.z - c.z) < s.q + (p.y > 1 ? 0.2 : p.y > 0.6 ? 0.28 : 0.38),
      low = p.y < floor + s.q * 0.5;
    if (on) {
      const big = s.q > 0.2 ? 4 : s.q > 0.1 ? 1.9 : ice ? 0.22 : 0.12;
      hit((Math.random() - 0.5) * 0.4, 1, s.q > 0.2 ? 2.4 : s.q > 0.1 ? 1.6 : ice ? 0.75 : 0.42, big);
      if (s.q > 0.1) yell(s.q > 0.2 ? 'Thwump!' : 'Splat!', V(p.x, p.y + 0.6, p.z));
      ice ? snd.ice() : s.q > 0.2 ? snd.smash() : snd.splat();
    }
    if (ice && (on || low) && s.t < 2.2) {
      // a cube does not splat: it bounces off, clatters down and skids away
      if (on) {
        s.hit = 1;
        splat(p, 7, 2.4, ICE);
        s.v.set(-s.v.x * 0.28 + (Math.random() - 0.5) * 1.6, 1.4 + Math.random() * 1.4, -s.v.z * 0.28 + (Math.random() - 0.3) * 1.8);
      } else {
        p.y = floor + s.q * 0.5;
        if (s.v.y < -1.2) (s.v.y *= -0.35), snd.clink(0.8);
        else (s.v.y = 0), (s.done = 1), (s.o.rotation.x = 0);
        s.v.x *= Math.exp(-1.6 * dt);
        s.v.z *= Math.exp(-1.6 * dt);
      }
      continue;
    }
    if (ice ? s.t > 2.2 : on || low) {
      if (ice) {
        s.o.scale.multiplyScalar(Math.exp(-7 * dt));
        if (s.t < 2.7) {
          if (low) (p.y = floor + s.q * 0.4), (s.v.y = 0);
          continue;
        }
      } else splat(p, s.q > 0.2 ? 46 : s.q > 0.1 ? 20 : 9, s.q > 0.2 ? 5 : 3);
      s.o.removeFromParent();
      shots.splice(i, 1);
    }
  }
}
// ---- picking and using --------------------------------------------------------------------------------------
function pick(i) {
  if (r) r.free();
  w?.world?.removeFromParent();
  for (const s of shots.splice(0)) s.o.removeFromParent();
  S.i = i;
  W = WEAPONS[i];
  S.u = -1;
  S.wait = 0.7;
  home();
  r = new Rig(W.color, W.look);
  r.act = new Actor(r.k, {}, W.color);
  Object.assign(r.k, { x: O.x, z: O.z, yaw: O.yaw, face: O.yaw });
  r.turn = 0;
  r.gait.reset();
  w = {};
  W.build(r, w);
  if (w.world) root.add(w.world);
  r.step = (f, v, ice) => {
    if (!S.walk || v < 0.2) return;
    trails.add(f.x, f.z, 0.25, PI / 2 - f.yaw, [1, 1, 1], 0.6, -1, 0.56);
    snd.step(0.7, ice);
    W.step?.(r, w, f, fx);
  };
  man.home = W.at;
  $('rName').textContent = W.name;
  $('rWorn').textContent = W.worn;
  $('rWorks').textContent = W.works;
  $('rPick').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.value === i)));
  $('rTags').replaceChildren(
    ...W.tags.map(([, s]) => {
      const b = document.createElement('b');
      b.textContent = s;
      return b;
    }),
  );
}
function go() {
  if (S.u >= 0) return;
  S.u = 0;
  done = new Set();
}
function tick(dt, now, on) {
  t += dt;
  if (S.walk) {
    walk.v += (0.8 - walk.v) * min(1, dt * 3);
    walk.yaw += dt * walk.v * 0.95;
  }
  walk.x += sin(walk.yaw) * walk.v * dt;
  walk.z += cos(walk.yaw) * walk.v * dt;
  r.rest();
  r.z0 = 0;
  if (S.u >= 0) {
    const u = (S.u += dt);
    W.use(r, w, u, dt, a => u >= a && !done.has(a) && done.add(a), fx);
    if (S.walk) r.z0 = 0;
    if (u > W.dur) {
      S.u = -1;
      r.turn = 0;
      S.wait = 0.9;
      W.idle(r, w, t, dt);
    }
  } else {
    W.idle(r, w, t, dt);
    if (S.loop && (S.wait -= dt) < 0) go();
  }
  W.pre?.(r, w, dt);
  const f = target(1.1);
  r.k.look = S.walk ? null : [f.x, f.z];
  r.tick(t, dt, { x: walk.x, z: walk.z, yaw: walk.yaw + r.turn, way: walk.yaw });
  W.after(r, w, dt, S.u < 0 ? 9 : S.u);
  r.act.tick(dt, now, on);
  r.k.p.head.visible = S.cam !== 3;
  shotsTick(dt);
  manTick(dt);
}
// ---- camera ------------------------------------------------------------------------------------------------
const o1 = { az: 1.0, el: 0.13, d: 6, x: 0, z: 4.75 },
  VIEWS = [
    ['Side', 1.0, 0.13],
    ['Front', 0.42, 0.16],
    ['Back', 2.45, 0.3],
    ['Eyes', 0, 0],
  ];
let low = 300;
function look(dt) {
  const w1 = innerWidth,
    h1 = innerHeight,
    wide = w1 >= 900,
    pad = wide ? 0 : low,
    e = 1 - Math.exp(-9 * dt);
  if (S.cam === 3) {
    // the view leans and turns with the head, but only a third as much, and never spins: a full spin would make people sick
    const p = r.k.p.head.localToWorld(V(0, 0.36, 0.1)),
      d = r.k.p.head.localToWorld(V(0, 0.33, 3)).sub(p).normalize(),
      f = V(sin(walk.yaw), -0.1, cos(walk.yaw));
    d.applyAxisAngle(V(0, 1, 0), -(r.turn || 0));
    if (r.turn) p.set(walk.x, p.y, walk.z).addScaledVector(f, 0.2);
    d.lerp(f, 0.67);
    cam.position.copy(p);
    cam.fov = 78;
    cam.lookAt(p.clone().add(d));
  } else {
    const bk = W.back || 0,
      far = S.walk ? 0 : (W.at - bk) * 0.44,
      side = Math.abs(sin(o1.az)),
      asp = (wide ? w1 - 380 : w1) / (h1 - pad - 60),
      need = max(2.2, (S.walk ? 2.0 : 1.35 + (W.at + bk) * 0.9 * side) / max(0.3, asp)) * 0.5,
      c = cos(o1.el),
      az = O.yaw + o1.az;
    cam.fov = 38;
    o1.d += ((need / Math.tan((38 * PI) / 360)) * (h1 / (h1 - pad)) * (wide ? 1.24 : 1.1) - o1.d) * e;
    o1.x += (walk.x + sin(O.yaw) * far - o1.x) * e;
    o1.z += (walk.z + cos(O.yaw) * far - o1.z) * e;
    cam.position.set(o1.x + sin(az) * c * o1.d, 0.75 + sin(o1.el) * o1.d, o1.z + cos(az) * c * o1.d);
    cam.position.y = max(cam.position.y, hAt(cam.position.x, cam.position.z) + 0.35);
    cam.lookAt(o1.x, 0.75, o1.z);
  }
  cam.setViewOffset(w1, h1, wide && S.cam !== 3 ? -190 : 0, S.cam === 3 ? pad * 0.35 : pad / 2 - 34, w1, h1);
}
// ---- labels: each points at the joint that is doing the work -------------------------------------------------
function labels() {
  const show = S.tags && S.cam !== 3,
    b = $('rTags').children,
    w1 = innerWidth,
    wide = w1 >= 900;
  $('rTags').hidden = !show;
  $('rLines').style.display = show ? '' : 'none';
  if (!show) return;
  let d = '';
  W.tags.forEach(([j], i) => {
    const v = r.joint(j).project(cam),
      x = ((v.x + 1) / 2) * w1,
      y = ((1 - v.y) / 2) * innerHeight,
      s = i === 1,
      ly = [70, 106, innerHeight - (wide ? 0 : low) - 46][i],
      bw = b[i].offsetWidth,
      lx = s ? w1 - bw - 12 : (wide ? 380 : 0) + 12;
    b[i].style.transform = `translate(${lx}px,${ly}px)`;
    d += `M${clamp(x, lx + 12, lx + bw - 12).toFixed(1)} ${ly < y ? ly + b[i].offsetHeight : ly}L${x.toFixed(1)} ${y.toFixed(1)}`;
    $('rDot' + i).setAttribute('cx', x);
    $('rDot' + i).setAttribute('cy', y);
  });
  $('rPath').setAttribute('d', d);
}
// ---- buttons -----------------------------------------------------------------------------------------------
function open(v) {
  range.on = v;
  root.visible = v;
  fence.off = !v;
  $('range').hidden = $('rTags').hidden = !v;
  $('rLines').style.display = v ? '' : 'none';
  document.body.classList.toggle('testing', v);
  if (v) {
    if (!r) pick(max(0, WEAPONS.findIndex(q => '#' + q.id === location.hash)));
    else pick(S.i);
    low = $('range').offsetHeight;
    Object.assign(o1, { az: VIEWS[0][1], el: VIEWS[0][2], d: 7.5, x: O.x - 1, z: O.z });
    S.cam = 0;
    $('rCam').textContent = 'View: Side';
  } else if (r) {
    r.free();
    r = null;
    w?.world?.removeFromParent();
  }
  api.changed(v);
}
export const range = {
  on: false,
  tick,
  look,
  labels,
  open,
  go,
  pick,
  S,
  o1,
  WEAPONS,
  drag(dx, dy) {
    o1.az -= dx * 0.009;
    o1.el = clamp(o1.el + dy * 0.006, 0.02, 1.2);
  },
  start(a) {
    api = a;
    say = a.say;
    $('rPick').innerHTML = ['Launchers', 'Close up'].map((h, m) => `<span>${h}</span>` + WEAPONS.map((q, i) => (!!q.melee === !!m ? `<button value="${i}">${q.name}</button>` : '')).join('')).join('');
    $('rPick').onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      a.wake();
      if (S.walk) $('rWalk').click();
      pick(+b.value);
      b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm ? 'auto' : 'smooth' });
    };
    const on = (id, f) => ($(id).onclick = () => (a.wake(), f($(id))));
    on('bRange', () => open(true));
    on('rBack', () => open(false));
    on('rUse', go);
    on('rSlow', b => b.setAttribute('aria-pressed', String(a.slow())));
    on('rTag', b => b.setAttribute('aria-pressed', String((S.tags = !S.tags))));
    on('rWalk', b => {
      b.setAttribute('aria-pressed', String((S.walk = !S.walk)));
      if (!S.walk) pick(S.i);
    });
    on('rCam', b => {
      S.cam = (S.cam + 1) % 4;
      const q = VIEWS[S.cam];
      b.textContent = 'View: ' + q[0];
      if (S.cam < 3) (o1.az = q[1]), (o1.el = q[2]);
    });
    new ResizeObserver(() => (low = $('range').offsetHeight || low)).observe($('range'));
    if (location.hash === '#weapons-testing' || WEAPONS.some(q => '#' + q.id === location.hash)) open(true);
  },
};
