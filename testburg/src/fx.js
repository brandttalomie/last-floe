// Small things there are many of: brass, chunks, fish, sparks, bullet tails, holes. Each kind is one draw however many there are.
import * as T from 'three';
import { scene, standAt } from './world.js';
import { paint, fishG } from './game/brawl-kit.js';
import { mats } from './town.js';
import { solids } from './solids.js';
import { r2 } from './util.js';
const M = new T.Matrix4(),
  Q = new T.Quaternion(),
  E = new T.Euler(),
  P = new T.Vector3(),
  Sc = new T.Vector3(),
  Z = new T.Vector3(0, 0, 1),
  D = new T.Vector3(),
  NONE = new T.Matrix4().makeScale(0, 0, 0),
  c1 = new T.Color();
function many(g, m, n, shadow) {
  const o = new T.InstancedMesh(g, m, n);
  o.frustumCulled = false;
  o.castShadow = !!shadow;
  o.receiveShadow = !!shadow;
  for (let i = 0; i < n; i++) {
    o.setMatrixAt(i, NONE);
    o.setColorAt(i, c1.set('#fff'));
  }
  scene.add(o);
  return o;
}
export class Loose {
  constructor(g, m, n, low, shadow = true) {
    this.o = many(g, m, n, shadow);
    this.n = n;
    this.low = low;
    this.L = new Array(n).fill(null);
    this.i = 0;
  }
  add(x, y, z, vx, vy, vz, size, life, col) {
    const i = (this.i = (this.i + 1) % this.n);
    this.L[i] = { x, y, z, vx, vy, vz, a: Math.random() * 6, b: Math.random() * 6, ra: r2() * 18, rb: r2() * 18, s: size, t: 0, life, rest: false, clink: 0 };
    if (col) this.o.setColorAt(i, c1.set(col)), (this.o.instanceColor.needsUpdate = true);
    return this.L[i];
  }
  tick(dt, clink) {
    // nothing of this kind lying about: nothing to draw, and no shadow of it either
    if (!(this.o.visible = this.L.some(Boolean))) return;
    this.L.forEach((b, i) => {
      if (!b) return;
      b.t += dt;
      if (b.t > b.life) {
        this.L[i] = null;
        this.o.setMatrixAt(i, NONE);
        return;
      }
      if (!b.rest) {
        b.vy -= 15 * dt;
        b.ox = b.x;
        b.oy = b.y;
        b.oz = b.z;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.z += b.vz * dt;
        b.a += b.ra * dt;
        b.b += b.rb * dt;
        for (const s of solids)
          if (!s.off && Math.abs(s.x - b.x) < 3 && Math.abs(s.z - b.z) < 3) {
            const x = b.x,
              z = b.z;
            s.out(b, 0.05);
            if (b.x !== x) b.vx *= -0.35;
            if (b.z !== z) b.vz *= -0.35;
          }
        const h = standAt(b.x, b.z) + this.low * b.s;
        if (b.y < h) {
          b.y = h;
          if (b.vy < -1.6) {
            clink?.(b);
            b.vy *= -0.38;
            b.ra *= 0.6;
            b.rb *= 0.6;
          } else {
            b.vy = 0;
            b.ra *= 0.5;
            b.rb *= 0.5;
          }
          b.vx *= 0.62;
          b.vz *= 0.62;
          if (Math.hypot(b.vx, b.vz) < 0.12 && !b.vy) b.rest = true;
        }
      } else if (b.life - b.t > 0.6 && b.t > 1) {
        // brass is hot: it melts itself a little way down, once
        if (b.sunk) return;
        b.y -= 0.25 * this.low * b.s;
        b.sunk = true;
      }
      const k = b.s * Math.min(1, (b.life - b.t) * 3);
      M.compose(P.set(b.x, b.y, b.z), Q.setFromEuler(E.set(b.a, b.b, 0)), Sc.setScalar(k));
      this.o.setMatrixAt(i, M);
    });
    this.o.instanceMatrix.needsUpdate = true;
  }
  clear() {
    this.L.fill(null);
    for (let i = 0; i < this.n; i++) this.o.setMatrixAt(i, NONE);
    this.o.instanceMatrix.needsUpdate = true;
  }
}
const brassG = paint(new T.CylinderGeometry(0.026, 0.03, 0.12, 8).rotateX(Math.PI / 2), '#ffc53a');
const shellG = paint(new T.CylinderGeometry(0.045, 0.045, 0.16, 10).rotateX(Math.PI / 2), '#d8321e');
const white = () => new T.MeshStandardMaterial({ roughness: 0.7 });
export const brass = new Loose(brassG, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.7 }), 260, 0.03, false),
  shells = new Loose(shellG, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }), 40, 0.045, false),
  chunks = new Loose(new T.BoxGeometry(0.3, 0.09, 0.16), white(), 220, 0.06),
  lumps = new Loose(new T.IcosahedronGeometry(0.12, 1), white(), 120, 0.08),
  shards = new Loose(new T.TetrahedronGeometry(0.13), new T.MeshStandardMaterial({ roughness: 0.08, transparent: true, opacity: 0.8 }), 140, 0.05, false),
  fish = new Loose(fishG, mats.indoor, 40, 0.09);
export const loose = [brass, shells, chunks, lumps, shards, fish];
// ---- sparks and tails -----------------------------------------------------------------------------------------------------
const lineG = (() => {
  const a = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    b = a.clone().rotateZ(Math.PI / 2),
    g = new T.BufferGeometry(),
    p = [],
    u = [],
    I = [];
  for (const q of [a, b]) {
    const n = p.length / 3;
    p.push(...q.attributes.position.array);
    for (let i = 0; i < 4; i++) u.push(q.attributes.uv.getX(i), 0.5 + q.attributes.position.getZ(i));
    I.push(...Array.from(q.index.array, i => i + n));
  }
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(u, 2));
  g.setIndex(I);
  return g;
})();
const glow = tail =>
  new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    vertexShader: 'varying vec2 u;varying vec3 c;void main(){u=uv;c=instanceColor;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 u;varying vec3 c;void main(){float w=1.-abs(u.x-.5)*2.;gl_FragColor=vec4(c*(smoothstep(0.,.5,w)+smoothstep(.55,1.,w)*.9)*${tail ? 'mix(.12,1.,u.y*u.y)' : 'smoothstep(0.,.4,u.y)'},1.);\n#include <colorspace_fragment>\n}`,
  });
class Lines {
  constructor(n, tail) {
    this.o = many(lineG, glow(tail), n);
    this.o.renderOrder = 7;
    this.n = n;
    this.L = new Array(n).fill(null);
    this.i = 0;
  }
  add(l) {
    this.L[(this.i = (this.i + 1) % this.n)] = { t: 0, ...l };
  }
  tick(dt) {
    if (!(this.o.visible = this.L.some(Boolean))) return;
    this.L.forEach((l, i) => {
      if (!l) return;
      l.t += dt;
      const u = l.t / l.life;
      if (u >= 1) {
        this.L[i] = null;
        return this.o.setMatrixAt(i, NONE);
      }
      let a, len, w;
      if (l.to) {
        // a tail: the back end hurries after the front
        const k = l.old ? 0 : u * u * 0.9;
        D.subVectors(l.to, l.from);
        len = D.length() * (1 - k);
        P.copy(l.to).addScaledVector(D.normalize(), -len / 2);
        w = l.w * (l.old ? 1 : 1 - u * 0.5);
        a = l.old ? 0.8 : 1 - u;
      } else {
        l.vy -= 13 * dt;
        l.x += l.vx * dt;
        l.y += l.vy * dt;
        l.z += l.vz * dt;
        if (l.y < standAt(l.x, l.z) + 0.02 && l.vy < 0) l.vy *= -0.45;
        D.set(l.vx, l.vy, l.vz);
        len = 0.02 + D.length() * 0.028;
        D.normalize();
        P.set(l.x, l.y, l.z);
        w = l.w;
        a = 1 - u * u;
      }
      M.compose(P, Q.setFromUnitVectors(Z, D), Sc.set(w, w, Math.max(0.01, len)));
      this.o.setMatrixAt(i, M);
      this.o.setColorAt(i, c1.set(l.c).multiplyScalar(a * (l.k || 1.3)));
    });
    this.o.instanceMatrix.needsUpdate = true;
    this.o.instanceColor.needsUpdate = true;
  }
}
export const sparks = new Lines(160, false),
  tails = new Lines(48, true);
export function spark(x, y, z, n, v, c = ['#ffd257', '#ff8a2a', '#fff3c0'], up = 1) {
  while (n--) sparks.add({ x, y, z, vx: v[0] + r2() * 3.4, vy: v[1] + Math.random() * 3.6 * up, vz: v[2] + r2() * 3.4, life: 0.22 + Math.random() * 0.4, w: 0.022 + Math.random() * 0.02, c: c[n % c.length], k: 1.8 });
}
// ---- holes, cracks and spatter on things ----------------------------------------------------------------------------------
const holeT = (() => {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const x = c.getContext('2d');
  const star = (cx, n, a, b) => {
    x.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const r = i % 2 ? a : b * (0.75 + Math.random() * 0.4),
        q = (i / n) * Math.PI;
      x.lineTo(cx + Math.cos(q) * r, 32 + Math.sin(q) * r);
    }
    x.fill();
  };
  x.fillStyle = '#fff';
  star(32, 9, 13, 26);
  x.beginPath(), x.arc(96, 32, 17, 0, 7), x.fill();
  star(160, 7, 4, 31);
  for (let i = 0; i < 15; i++) x.beginPath(), x.arc(224 + r2() * 20, 32 + r2() * 20, 2 + Math.random() * 8, 0, 7), x.fill();
  return new T.CanvasTexture(c);
})();
const HN = 150,
  kind = new T.InstancedBufferAttribute(new Float32Array(HN), 1),
  holeG = new T.PlaneGeometry(1, 1);
holeG.setAttribute('kd', kind);
const holeM = new T.MeshBasicMaterial({ map: holeT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
holeM.onBeforeCompile = s => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float kd;').replace('#include <uv_vertex>', '#include <uv_vertex>\n vMapUv.x = (vMapUv.x + kd) * .25;');
};
const holes = many(holeG, holeM, HN),
  own = new Array(HN).fill(null);
holes.renderOrder = 1;
let hi = 0;
export function hole(p, n, size, col, k, owner) {
  const i = (hi = (hi + 1) % HN);
  Q.setFromUnitVectors(Z, n);
  Q.multiply(new T.Quaternion().setFromAxisAngle(Z, Math.random() * 6));
  M.compose(P.copy(p).addScaledVector(n, 0.012), Q, Sc.setScalar(size));
  holes.setMatrixAt(i, M);
  holes.setColorAt(i, c1.set(col));
  kind.setX(i, k);
  own[i] = owner;
  if (owner) owner.marked = true;
  kind.needsUpdate = holes.instanceMatrix.needsUpdate = holes.instanceColor.needsUpdate = true;
}
// what the marks are on has moved: they go along. D: from where it was to where it is
export function carry(owner, D) {
  let n = 0;
  own.forEach((o, i) => {
    if (o !== owner) return;
    holes.getMatrixAt(i, M);
    holes.setMatrixAt(i, M.premultiply(D));
    n++;
  });
  if (n) holes.instanceMatrix.needsUpdate = true;
  else owner.marked = false;
}
export const marksOf = owner => own.map((o, i) => (o === owner ? i : -1)).filter(i => i >= 0).map(i => (holes.getMatrixAt(i, M), new T.Vector3().setFromMatrixPosition(M))); // for the checks
export function unhole(owner) {
  own.forEach((o, i) => {
    if (owner && o !== owner) return;
    own[i] = null;
    holes.setMatrixAt(i, NONE);
  });
  holes.instanceMatrix.needsUpdate = true;
}
