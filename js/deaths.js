// The nasty ways to go, for ultra violence. Shared by every game: a penguin comes apart into loose pieces, and each piece looks
// after itself. Only looks live here. Which one happens is worked out from the match, so every phone shows the same.
//   pop    swells up and bursts        half   torn in two, and the legs run off       head   the head stays, the rest goes
//   spike  lands on an icicle          snap   an orca takes it out of the air         squid  beaten against the ice, then taken
import * as T from 'three';
import { deck, puff, splash, view, edgeAt } from './world.js';
import { gore, bones, feathers, splat, word, onShow, leap, leaping } from './beasts.js';
import { halves } from './penguin.js';
export const FATES = ['bones', 'head', 'half', 'pop', 'spike', 'snap', 'squid'],
  FATE_T = 2.3; // seconds the longest one needs
const RED = new T.Color('#c9101a'),
  DEEP = new T.Color('#8f0710'),
  rn = () => Math.random() - 0.5,
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  ease = u => u * u * (3 - 2 * u),
  { sin, cos, hypot, PI } = Math;
let pieces = [],
  props = [];
const meat = new T.MeshStandardMaterial({ color: '#b3121b', roughness: 0.35 }),
  ice = new T.MeshStandardMaterial({ color: '#cdefff', roughness: 0.16, emissive: '#1b6a7c', emissiveIntensity: 0.25 }),
  skinM = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, side: T.DoubleSide });
export const deathMats = () => [meat, ice, skinM];
const lump = new T.SphereGeometry(1, 16, 12);
const steak = (r, x, y, z, to) => {
  const m = new T.Mesh(lump, meat);
  m.scale.set(r, r > 0.3 ? r * 0.2 : r * 0.5, r);
  m.position.set(x, y, z);
  to.add(m);
  return m;
};
let eyeG = null;
function eyeball() {
  if (!eyeG) {
    eyeG = new T.SphereGeometry(0.1, 18, 14);
    const p = eyeG.attributes.position,
      c = new Float32Array(p.count * 3),
      q = new T.Color();
    for (let i = 0; i < p.count; i++) {
      const z = p.getZ(i) / 0.1;
      q.set(z > 0.9 ? '#0a0a0c' : z > 0.74 ? '#6b3a1c' : z < -0.8 ? '#c22a30' : '#fbfbf6').toArray(c, i * 3);
    }
    eyeG.setAttribute('color', new T.BufferAttribute(c, 3));
  }
  const g = new T.Group();
  g.add(new T.Mesh(eyeG, skinM));
  g.children[0].castShadow = true;
  return g;
}

// ---- taking a penguin apart ------------------------------------------------------------
const seen = (x, root) => {
  for (let q = x; q && q !== root; q = q.parent) if (!q.visible) return false;
  return true;
};
const W = new T.Matrix4(),
  V = new T.Vector3();
// Copies some of a penguin's parts, just as they are posed now, into one loose group that turns about (x, y, z).
function lift(k, parts, x, y, z) {
  const G = new T.Group();
  G.position.set(x, y, z);
  for (const s of parts) {
    if (!s.geo || !seen(s, k.p.g)) continue;
    const m = new T.Mesh(s.geo.hi || s.geo, s.mat);
    m.matrixAutoUpdate = false;
    m.matrix.copy(s.matrixWorld).premultiply(W.makeTranslation(-x, -y, -z));
    m.castShadow = true;
    m.userData.w = s.matrixWorld.clone();
    G.add(m);
  }
  return G;
}
const under = g => {
  const L = [];
  g.traverse(o => {
    if (o.geo) L.push(o);
  });
  return L;
};
// { head, top, legs, fins, body }, made only when asked for
export function cutUp(k, want) {
  const p = k.p,
    was = p.g.visible;
  p.g.visible = true;
  p.g.updateMatrixWorld(true);
  const at = (g, y) => V.set(0, y, 0).applyMatrix4(g.matrixWorld).toArray(),
    out = {},
    star = new Set(under(p.stars)),
    headL = under(p.head).filter(x => !star.has(x)),
    fins = p.fl,
    tor = under(p.torso).filter(x => !fins.includes(x) && !fins.some(f => f === x.parent)),
    body = p.all[0],
    feet = under(p.torso).filter(x => x === p.all[1] || x.parent?.feet);
  const stump = (G, g, y, r) => {
    const m = steak(r, 0, 0, 0, G),
      s = V.setFromMatrixScale(g.matrixWorld).x,
      [x, yy, z] = at(g, y);
    m.position.set(x - G.position.x, yy - G.position.y, z - G.position.z);
    m.quaternion.setFromRotationMatrix(W.extractRotation(g.matrixWorld));
    m.scale.multiplyScalar(s);
  };
  for (const n of want) {
    if (n === 'head') {
      const c = at(p.head, 0.16);
      out.head = lift(k, headL, ...c);
      stump(out.head, p.head, 0.015, 0.158);
    }
    if (n === 'body') {
      const c = at(p.torso, 0.55);
      out.body = lift(k, [...tor, ...fins], ...c);
      stump(out.body, p.torso, 1.04, 0.17);
    }
    if (n === 'fins')
      out.fins = fins.map(f => {
        const c = at(f, -0.2);
        const G = lift(k, [f], ...c);
        steak(
          0.07,
          ...V.set(0, 0, 0)
            .applyMatrix4(f.matrixWorld)
            .toArray()
            .map((v, i) => v - c[i]),
          G,
        );
        return G;
      });
    if (n === 'top' || n === 'legs') {
      // the body is one smooth skin, so each half gets its own
      const lo = n === 'legs',
        c = at(p.torso, lo ? 0.22 : 0.78),
        L = lo
          ? feet
          : [...tor.filter(x => x !== body && !feet.includes(x)), ...(want.includes('fins') ? [] : fins), ...(want.includes('head') ? [] : headL)],
        G = lift(k, L, ...c),
        m = new T.Mesh(halves()[lo ? 0 : 1], body.mat);
      if (seen(body, p.g)) {
        m.matrixAutoUpdate = false;
        m.castShadow = true;
        m.matrix.copy(body.matrixWorld).premultiply(W.makeTranslation(-c[0], -c[1], -c[2]));
        G.add(m);
      }
      stump(G, p.torso, 0.52, 0.395);
      if (!lo && want.includes('head')) stump(G, p.torso, 1.04, 0.17);
      out[n] = G;
    }
  }
  p.g.visible = was;
  return out;
}
// Lets a piece go. o: v speed, r spin, spurt seconds of blood, low how high it rests, run seconds of running about, land(n) on each bounce
export function loose(G, o) {
  const P = { G, v: [0, 0, 0], r: [rn() * 10, rn() * 6, rn() * 10], t: 0, life: 4.5, low: 0.16, spurt: 0, n: 0, wet: 0, ...o };
  deck.add(G);
  pieces.push(P);
  while (pieces.length > 46) deck.remove(pieces.shift().G);
  return P;
}
const spurt = (x, y, z, f = 1) =>
  puff(
    x + rn() * 0.1,
    y,
    z + rn() * 0.1,
    rn() * 1.8 * f,
    (2 + Math.random() * 2.6) * f,
    rn() * 1.8 * f,
    0.1 + Math.random() * 0.13,
    0.7,
    Math.random() < 0.7 ? RED : DEEP,
    10,
  );
function pieceTick(P, dt) {
  P.t += dt;
  const { G, v } = P,
    q = G.position;
  if (P.t > P.life) {
    deck.remove(G);
    return false;
  }
  const on = hypot(q.x, q.z) < edgeAt(q.x, q.z);
  if (P.spurt > 0) {
    P.spurt -= dt;
    if (Math.random() < dt * 60) spurt(q.x, q.y + (P.top || 0.2), q.z, Math.min(1, P.spurt * 1.5));
    if (on && Math.random() < dt * 5) splat(q.x, q.z, 0.3 + Math.random() * 0.4);
  }
  if (P.wet) {
    P.wet += dt;
    q.x += v[0] * dt;
    q.z += v[2] * dt;
    v[0] *= 0.97;
    v[2] *= 0.97;
    const deep = P.wet < 0.5 ? -0.55 - sin(P.wet * 6.28) * 0.35 : -0.4 - Math.max(0, P.wet - 1.4) * 0.6;
    q.y += (deep - q.y) * Math.min(1, dt * 7);
    G.rotation.z += dt * 0.5;
    if (Math.random() < dt * 9) puff(q.x + rn() * 0.5, -0.42, q.z + rn() * 0.5, rn() * 0.5, 0.25, rn() * 0.5, 0.34, 0.9, DEEP, 0);
  } else if (P.run > 0 && P.n) {
    // legs with nobody driving
    P.run -= dt;
    P.yaw += dt * P.bend;
    const s = 3.1;
    q.x += sin(P.yaw) * s * dt;
    q.z += cos(P.yaw) * s * dt;
    q.y = P.low + Math.abs(sin(P.t * 19)) * 0.13;
    G.rotation.set(0, P.yaw - P.yaw0, sin(P.t * 19) * 0.22);
    if (hypot(q.x, q.z) > edgeAt(q.x, q.z) - 0.5) P.bend = 6;
    if (P.run <= 0) {
      P.flop = 0;
      v[0] = sin(P.yaw) * 1.5;
      v[2] = cos(P.yaw) * 1.5;
    }
  } else {
    if (P.flop !== undefined && P.flop < 1) {
      P.flop = Math.min(1, P.flop + dt * 4);
      G.rotation.z = P.flop * 1.45;
    }
    v[1] -= 13 * dt;
    q.x += v[0] * dt;
    q.y += v[1] * dt;
    q.z += v[2] * dt;
    if (!P.rest && !P.still) {
      G.rotation.x += P.r[0] * dt;
      G.rotation.y += P.r[1] * dt;
      G.rotation.z += P.r[2] * dt;
    }
    if (on && q.y < P.low && v[1] < 0 && q.y > -0.6) {
      q.y = P.low;
      P.n++;
      P.land?.(P.n, q);
      if (P.n < 5 && P.spurt !== undefined) splat(q.x, q.z, 0.25 + Math.random() * 0.3);
      v[1] = v[1] < -2 ? -v[1] * 0.42 : 0;
      v[0] *= 0.62;
      v[2] *= 0.62;
      P.r = P.r.map(x => x * 0.55);
      if (P.run > 0) {
        G.rotation.set(0, 0, 0);
        v[1] = 0;
      }
      if (!v[1] && hypot(v[0], v[2]) < 0.3) {
        P.rest = 1;
        v[0] = v[2] = 0;
      }
    }
    if (!on && q.y < -0.4) {
      P.wet = 0.001;
      splash(q.x, q.z);
      v[0] *= 0.3;
      v[2] *= 0.3;
    }
  }
  G.scale.setScalar(Math.min(1, Math.max(0.01, (P.life - P.t) * 3)));
  return true;
}
const radial = (v, up) => {
  const a = Math.random() * 6.28;
  return [cos(a) * v * (0.5 + Math.random()), up * (0.6 + Math.random() * 0.8), sin(a) * v * (0.5 + Math.random())];
};
// Everything, everywhere. For explosions, and for anybody who has been squeezed too hard.
export function gib(k, f = 1, how = {}) {
  const c = cutUp(k, ['head', 'top', 'legs', 'fins']),
    { x, z } = k,
    y = k.y + 0.7,
    add = how.v || [0, 0, 0],
    go = (G, v, up, o) => {
      const q = radial(v * f, up * f);
      loose(G, { v: [q[0] + add[0], q[1] + add[1], q[2] + add[2]], ...o });
    };
  k.show(false);
  go(c.head, 2.2, 6.5, { low: 0.24, spurt: 0.8 });
  go(c.top, 2, 4.5, { low: 0.26, spurt: 0.7 });
  go(c.legs, 1.8, 3.4, { low: 0.22, spurt: 0.5 });
  c.fins.forEach(G => go(G, 4.2, 5, { low: 0.06 }));
  for (let i = 0; i < 2; i++) {
    const e = eyeball();
    e.position.set(x, y + 0.5, z);
    go(e, 3.6, 5.5, { low: 0.1, spurt: undefined });
  }
  gore(x, y, z, 54, 1.2 * f);
  feathers(x, y, z, 18);
  bones(x, y, z, 4, f);
  for (let i = 0; i < 5; i++) splat(x + rn() * 3, z + rn() * 3, 0.4 + Math.random() * 0.9);
}
export function tearOff(k, dir, snd) {
  const c = cutUp(k, ['head']);
  k.p.head.visible = false;
  loose(c.head, {
    v: [dir[0], 6.4, dir[1]],
    low: 0.24,
    spurt: 0.9,
    life: 5,
    r: [-9, rn() * 8, rn() * 8],
    land: (n, q) => {
      snd?.thud(4);
      if (n === 2) {
        word('OW!', q.x, q.y + 1.3, q.z, 1.4);
        snd?.squeak(6);
      }
    },
  });
}
export function ripHalf(k, v, snd) {
  const c = cutUp(k, ['top', 'legs']);
  k.show(false);
  loose(c.top, { v: [v[0], 4.6, v[1]], low: 0.3, spurt: 1.5, r: [4, rn() * 6, rn() * 6] });
  const yaw = k.p.g.rotation.y;
  c.legs.rotation.set(0, 0, 0);
  loose(c.legs, {
    v: [-v[0] * 0.55, 3.4, -v[1] * 0.55],
    low: 0.24,
    still: 1,
    r: [0, 0, 0],
    spurt: 1.7,
    run: 1.25,
    yaw: Math.atan2(-v[0], -v[1]),
    yaw0: yaw,
    bend: 2.4 * (Math.random() < 0.5 ? 1 : -1),
    life: 4.2,
    land: n => n === 1 && snd?.thud(4),
  });
  gore(k.x, k.y + 0.6, k.z, 40, 1);
  feathers(k.x, k.y + 0.7, k.z, 14);
  snd?.chomp();
}

// ---- a squid's arm: beads on a curve, from under the water to whatever it is holding ----------------
let armG = null;
function arm() {
  if (!armG) {
    armG = new T.SphereGeometry(1, 14, 10);
    const p = armG.attributes.position,
      c = new Float32Array(p.count * 3),
      q = new T.Color();
    for (let i = 0; i < p.count; i++) q.set(p.getZ(i) > 0.72 ? '#f3b7c6' : p.getY(i) > 0.2 ? '#a3243f' : '#7c1833').toArray(c, i * 3);
    armG.setAttribute('color', new T.BufferAttribute(c, 3));
  }
  const g = new T.InstancedMesh(armG, skinM, 72);
  g.castShadow = true;
  g.frustumCulled = false;
  deck.add(g);
  props.push(g);
  return g;
}
const bead = new T.Object3D();
function bend(g, b, c, e, wrap, t) {
  // b base, c how it bows, e the end; wrap 0 to 1: how far round it has curled
  const n = g.count,
    curl = 30;
  for (let i = 0; i < n; i++) {
    const m = bead,
      r = 0.27 * (1 - (i / n) * 0.8);
    m.scale.setScalar(r);
    if (i < n - curl) {
      const u = i / (n - curl - 1),
        a = (1 - u) ** 2,
        d = 2 * u * (1 - u),
        f = u * u,
        w = 0.07 * sin(t * 5 - u * 7) * (1 - u);
      m.position.set(b[0] * a + c[0] * d + e[0] * f + w, b[1] * a + c[1] * d + e[1] * f, b[2] * a + c[2] * d + e[2] * f - w);
    } else {
      const q = (i - n + curl + 1) / curl,
        a = q * 8.5 * wrap + t * 0.3,
        R = 0.45 * Math.min(1, q * 4) * wrap;
      m.position.set(e[0] + cos(a) * R, e[1] + q * 0.5 * wrap + q * 0.9 * (1 - wrap), e[2] + sin(a) * R);
    }
    m.lookAt(e[0], e[1] + (i < n - curl ? 0.4 : m.position.y - e[1]), e[2]);
    m.updateMatrix();
    g.setMatrixAt(i, m.matrix);
  }
  g.instanceMatrix.needsUpdate = true;
}
const spikeG = (() => {
    const g = new T.ConeGeometry(0.42, 3, 9, 8),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i),
        k = 1 + 0.16 * sin(y * 7 + p.getX(i) * 9) * (y < 1.4 ? 1 : 0);
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k);
    }
    g.computeVertexNormals();
    return g;
  })(),
  wetG = new T.ConeGeometry(0.25, 1.35, 9).translate(0, 0.87, 0);

// ---- one fate from start to finish. f is an entry in the list of falling penguins; false means it is over ---------
export function fateTick(f, dt, t) {
  const { k, snd } = f,
    p = k.p,
    d = (f.d ||= (() => {
      const v = hypot(f.vx, f.vz),
        l = hypot(k.x, k.z) || 1,
        out = f.inner ? -1 : 1,
        x = v > 0.6 ? f.vx / v : (k.x / l) * out,
        z = v > 0.6 ? f.vz / v : (k.z / l) * out;
      return { x, z, x0: k.x, z0: k.z, rx: (k.x / l) * out, rz: (k.z / l) * out };
    })());
  f.t += dt;
  const u = f.t,
    once = (n, at) => !f[n] && u >= at && (f[n] = 1),
    say = (w, y = 2.2, s = 2) => word(w, k.x, y, k.z, s),
    look = (a, x, y, z) => {
      k.x = x;
      k.y = y;
      k.z = z;
      k.scared = 1;
      k.feel('shock', 0.3);
      if (a !== null) k.yaw = a;
    };
  const toss = up => {
    f.vy -= 10.5 * dt;
    k.x += f.vx * dt;
    k.z += f.vz * dt;
    k.y += f.vy * dt;
    if (up && !f.up) {
      f.up = 1;
      f.vy = up;
    }
    k.scared = 1;
    k.pose(t, dt, d.x * 1.4, d.z * 1.4);
  };
  if (!f.split) k.p.g.off = true;
  if (f.fate === 'head') {
    if (!f.split) {
      toss(2.6);
      if (once('split', 0.24)) {
        tearOff(k, [-d.rx * 2.3, -d.rz * 2.3], snd);
        const c = cutUp(k, ['body']);
        k.show(false);
        loose(c.body, { v: [d.x * 2.6, 2.4, d.z * 2.6], low: 0.3, spurt: 1.8, top: 0.3, r: [5, 0, rn() * 3], life: 4 });
        gore(k.x, k.y + 1, k.z, 34, 0.9);
        say(['POP!', 'HEADS UP!', 'OFF THE TOP!'][f.s % 3], 2.6);
        snd.boing();
        snd.chomp();
        view.shake = Math.max(view.shake, 0.16);
      }
    }
    if (u > 1) f.wet = true;
    return u < 2.2;
  }
  if (f.fate === 'half') {
    if (!f.split) {
      toss(2.4);
      if (once('split', 0.2)) {
        ripHalf(k, [d.x * 3, d.z * 3], snd);
        say(['RIIIP!', 'SPLIT!', 'BUY ONE, GET TWO!'][f.s % 3], 2.5);
        view.shake = Math.max(view.shake, 0.16);
      }
    }
    if (u > 1) f.wet = true;
    return u < 2.3;
  }
  if (f.fate === 'pop') {
    // it holds its breath. Then it doesn't
    if (!f.split) {
      f.vx *= Math.exp(-3 * dt);
      f.vz *= Math.exp(-3 * dt);
      toss(3.4);
      f.vy += 7 * dt;
      k.bigTo = 2.1;
      k.big += dt * 1.7;
      p.g.rotation.z = sin(t * 60) * 0.07 * Math.min(1, u * 2);
      if (once('puffd', 0.05)) snd.power();
      if (once('split', 0.66)) {
        k.bigTo = k.big = 1;
        p.g.scale.setScalar(1.12);
        gib(k, 1.15);
        say(['KABLOOEY!', 'KERSPLAT!', 'BURST!'][f.s % 3], 2.7, 2.7);
        snd.blast();
        snd.chomp();
        view.shake = Math.max(view.shake, 0.3);
        view.dv -= 0.7;
      }
    }
    if (u > 0.8) f.wet = true;
    return u < 2.1;
  }
  if (f.fate === 'spike') {
    // an icicle was waiting
    const X = d.x0 + (d.x * 0.4 + d.rx * 0.6) * 1.7,
      Z = d.z0 + (d.z * 0.4 + d.rz * 0.6) * 1.7;
    if (!f.cone) {
      f.cone = new T.Group();
      const a = new T.Mesh(spikeG, ice),
        b = new T.Mesh(wetG, meat);
      a.castShadow = true;
      b.visible = false;
      f.cone.add(a, b);
      f.cone.position.set(X, -3.4, Z);
      deck.add(f.cone);
      props.push(f.cone);
    }
    f.cone.position.y = -3.4 + 2.9 * ease(cl(u / 0.26));
    if (once('up1', 0.1)) {
      splash(X, Z);
      snd.crack();
    }
    const h = cl(u / 0.52),
      top = 0.46,
      y = u < 0.52 ? h * (top + 0.1) + 2 * h * (1 - h) * 1.9 : top - 0.66 * ease(cl((u - 0.52) / 0.9)),
      yaw = Math.atan2(d.x, d.z);
    if (!f.split) {
      look(yaw, d.x0 + (X - d.x0) * h, y, d.z0 + (Z - d.z0) * h);
      if (u > 1.25) {
        k.scared = 0;
        k.feel('ko', 0.3);
      }
      k.moodT = 0;
      k.lie = 1;
      k.pose(t, u > 1.25 ? 0 : dt, d.x * 1.3, d.z * 1.3);
      p.g.position.x -= sin(yaw) * -0.1;
      if (u > 0.52) {
        p.g.rotation.z = sin(t * 38) * 0.12 * (1 - cl((u - 0.6) / 0.6));
        if (Math.random() < dt * 26) spurt(X, y + 0.55, Z, 0.8);
        if (Math.random() < dt * 24) puff(X + rn() * 0.3, y, Z + rn() * 0.3, 0, -0.6, 0, 0.13, 0.8, RED, 6);
      }
    }
    if (once('hit', 0.52)) {
      f.wet = true;
      f.cone.children[1].visible = true;
      gore(X, 1.4, Z, 44, 1);
      feathers(X, 1.3, Z, 12);
      say(['KEBAB!', 'STUCK!', 'TO THE POINT!'][f.s % 3], 3.1);
      snd.chomp();
      snd.thud(9);
      view.shake = Math.max(view.shake, 0.22);
    }
    if (once('split', 1.75)) {
      const c = cutUp(k, ['head', 'body']);
      for (const G of [c.head, c.body]) {
        deck.add(G);
        props.push(G);
      }
      k.show(false);
    }
    return u < 2.15;
  }
  if (f.fate === 'snap') {
    // straight up out of the sea, mouth first
    const X = d.x0 + d.rx * 1.9,
      Z = d.z0 + d.rz * 1.9,
      h = cl(u / 0.42);
    if (u < 0.42) {
      look(Math.atan2(d.rx, d.rz), d.x0 + (X - d.x0) * h, 4 * h * (1 - h) * 0.9, d.z0 + (Z - d.z0) * h);
      k.pose(t, dt);
      if (once('dark', 0.05)) snd.beast(1);
      return true;
    }
    if (once('split', 0.42)) {
      k.y = 0;
      leap(k, X, Z, snd);
      f.wet = true;
    }
    return u < 2.2;
  }
  // squid
  const B = [d.x0 + d.rx * 1.7, -1.1, d.z0 + d.rz * 1.7];
  f.a ||= [arm(), arm()];
  if (once('burst', 0.1)) {
    splash(B[0], B[2]);
    snd.beast(1);
  }
  const S = [
    [0, 0.1, 0],
    [0.34, 0.5, 0.7],
    [0.62, 2.5, 0.3],
    [0.78, 0.05, -0.75],
    [1.06, 2.7, 0.3],
    [1.22, 0.05, -0.75],
    [1.42, 1.8, 0.9],
    [1.78, -2.4, 1.7],
  ];
  let i = 0;
  while (i < S.length - 2 && u > S[i + 1][0]) i++;
  const [a0, y0, o0] = S[i],
    [a1, y1, o1] = S[i + 1],
    w = cl((u - a0) / (a1 - a0)),
    e = i === 2 || i === 4 ? w * w : ease(w),
    y = y0 + (y1 - y0) * e,
    o = o0 + (o1 - o0) * e,
    x = d.x0 + d.rx * o,
    z = d.z0 + d.rz * o,
    hold = ease(cl((u - 0.22) / 0.16));
  if (!f.split) {
    look(null, x, y, z);
    k.yaw += dt * 7;
    k.pose(t, dt);
    p.tilt.rotation.x = 1.3 * hold * (i % 2 ? 0.4 : 1);
  }
  f.a.forEach((g, n) => {
    const s = n ? 1 : -1,
      sx = -d.rz * s,
      sz = d.rx * s,
      grab = ease(cl((u - 0.06 - n * 0.05) / 0.24)),
      E = n ? [x, y + 0.75, z] : [x, y + 0.4, z],
      b = [B[0] + sx * 0.5, B[1], B[2] + sz * 0.5],
      q = [b[0] + (E[0] - b[0]) * grab, b[1] + (E[1] - b[1]) * grab, b[2] + (E[2] - b[2]) * grab];
    bend(g, b, [b[0] + d.rx * 0.9 + sx * 0.8, Math.max(1.4, q[1] + 1.1) * grab, b[2] + d.rz * 0.9 + sz * 0.8], q, hold, t);
    if (u > 1.9) g.position.y = -(u - 1.9) * 6;
  });
  for (const [n, at, w2] of [
    ['w1', 0.78, 'WHAM!'],
    ['w2', 1.22, 'WHAM!!'],
  ])
    if (once(n, at)) {
      gore(x, 0.4, z, 30, 1);
      splat(x, z, 1.5);
      splat(x + rn() * 2, z + rn() * 2, 0.6);
      feathers(x, 0.5, z, 9);
      say(w2, 2.6, n === 'w1' ? 2.1 : 2.6);
      snd.thud(10);
      snd.squeak(9);
      view.shake = Math.max(view.shake, 0.26);
      view.dv -= 0.9;
      k.bonk(12);
    }
  if (once('split', 1.7)) {
    splash(k.x, k.z);
    snd.splash();
    gore(k.x, -0.1, k.z, 26, 0.7);
    k.show(false);
    f.wet = true;
  }
  if (once('bp', 2.0)) {
    snd.burp();
    bones(B[0], 0, B[2], 3, 0.8);
  }
  if (u > 1.2) f.wet = true;
  return u < 2.3;
}
export const canSnap = () => !leaping();
onShow({
  tick: (t, dt) => {
    pieces = pieces.filter(P => pieceTick(P, dt));
  },
  clear: () => {
    pieces.forEach(P => deck.remove(P.G));
    props.forEach(m => deck.remove(m));
    pieces = [];
    props = [];
  },
});
