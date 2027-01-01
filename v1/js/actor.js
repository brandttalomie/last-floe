// (Tried out in testburg/src/actor.js.)
// What makes a penguin act: eyes that look and shrink with fright, a beak that yells, and hats, heads and bellies that arrive a
// moment after the rest of it. Also its clothes: a scarf with real ends, and a collar that turns with the head.
import * as T from 'three';
import { stand } from './batch.js';
import { COLORS } from './config.js';
import { front, home } from './sway.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Cloth } from './cloth.js';
import { PLAIN } from './bodies.js';
const { sin, cos, min, max, abs, random, PI } = Math,
  paint = (g, c) => {
    if (g.index) g = g.toNonIndexed();
    const n = g.attributes.position.count,
      q = new T.Color(c),
      a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) q.toArray(a, i * 3);
    g.setAttribute('color', new T.BufferAttribute(a, 3));
    return g;
  },
  V = (x, y, z) => new T.Vector3(x, y, z),
  A = V(0, 0, 0),
  B = V(0, 0, 0),
  Q = new T.Quaternion(),
  Q2 = new T.Quaternion(),
  E = new T.Euler(),
  ONE = new T.Quaternion();
const EA = 0.74,
  EYE_Y = 1.232 - 0.735 * 1.42;
const gloss = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.14 });
const ballG = paint(new T.SphereGeometry(0.048, 22, 16).scale(1, 1.06, 0.62), '#f6f8f8'),
  pupG = mergeGeometries([paint(new T.SphereGeometry(0.036, 20, 14).scale(1, 1.05, 0.5), '#0c0a0b'), paint(new T.SphereGeometry(0.0085, 8, 6).scale(1, 1, 0.5).translate(-0.012, 0.014, 0.016), '#ffffff')]),
  jawG = (() => {
    // a scoop: the bottom half of a cone lying forward, dark inside, with a tongue
    const g = new T.ConeGeometry(0.06, 0.17, 16).rotateX(PI / 2).translate(0, 0, 0.085),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, min(0.004, p.getY(i)) * 0.75);
    g.computeVertexNormals();
    const t = new T.SphereGeometry(0.03, 12, 8).scale(0.95, 0.4, 1.9).translate(0, 0.004, 0.062),
      hole = new T.SphereGeometry(0.052, 14, 10).scale(1, 0.9, 0.5).translate(0, 0.012, 0.004);
    return mergeGeometries([paint(g, '#e8893a'), paint(t, '#e2606a'), paint(hole, '#3a0d10')]);
  })();
// ---- wool with a pattern and a fringe, cut out of the picture so the threads at the end are real gaps -------------------------
const wool = new Map();
function woolT(c, pat) {
  const key = c + pat;
  if (wool.has(key)) return wool.get(key);
  const w = 128,
    h = 512,
    cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const x = cv.getContext('2d'),
    a = new T.Color(c),
    b = pat === 'stripe' ? new T.Color('#f7f3ea') : a.clone().lerp(new T.Color('#ffffff'), 0.12),
    end = h - 44;
  const css = (q, k) => `rgb(${[q.r, q.g, q.b].map(v => Math.round(255 * Math.min(1, new T.Color(v, v, v).convertLinearToSRGB().r * k))).join()})`;
  for (let y = 0; y < end; y += 8)
    for (let i = 0; i < w; i += 16) {
      const q = pat === 'stripe' ? (Math.floor(y / 66) % 2 ? b : a) : Math.floor(y / 118) % 2 && y > end - 150 ? b : a;
      x.fillStyle = css(q, 0.62);
      x.fillRect(i, y, 16, 8);
      // one knitted stitch: two leaning loops
      for (const s of [-1, 1]) {
        x.fillStyle = css(q, s < 0 ? 1.04 : 0.94);
        x.beginPath();
        x.ellipse(i + 8 + s * 3.7, y + 4, 3.1, 5.6, s * 0.5, 0, 7);
        x.fill();
      }
    }
  x.lineCap = 'round';
  for (let i = 0; i < 11; i++) {
    x.strokeStyle = css(i % 2 ? b : a, 0.8 + 0.2 * (i % 3));
    x.lineWidth = 6.5;
    x.beginPath();
    x.moveTo(6 + i * 11.6, end - 4);
    x.quadraticCurveTo(6 + i * 11.6 + sin(i * 3) * 5, h - 24, 6 + i * 11.6 + sin(i * 5) * 5, h - 7 - (i % 3) * 4);
    x.stroke();
  }
  const t = new T.CanvasTexture(cv);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  wool.set(key, t);
  return t;
}
const wools = new Map(); // one of each for everybody who wears it
function woolM(ci, pat) {
  const key = ci + pat;
  if (!wools.has(key)) {
    const t = woolT(COLORS[ci], pat);
    wools.set(key, [new T.MeshStandardMaterial({ map: t, roughness: 0.96, side: T.DoubleSide, alphaTest: 0.45, bumpMap: t, bumpScale: 1.4 }), new T.MeshStandardMaterial({ map: t, roughness: 0.96, bumpMap: t, bumpScale: 1.4 })]);
  }
  return wools.get(key);
}
const collarG = (() => {
  // two wraps, one lapped over the other
  const g = [0, 1].map(n => {
    const q = new T.TorusGeometry(0.232 - n * 0.018, 0.052, 12, 44),
      p = q.attributes.position,
      u = q.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getY(i), p.getX(i));
      p.setZ(i, p.getZ(i) * 1.15 + 0.012 * sin(a * 3 + n * 2) + (n ? -0.05 : 0.02));
      u.setXY(i, u.getY(i) * 2, 0.14 + 0.82 * abs(2 * u.getX(i) - 1));
    }
    return q.rotateX(PI / 2 + (n ? 0.1 : -0.08));
  });
  const m = mergeGeometries(g);
  m.computeVertexNormals();
  return m;
})();
export class Actor {
  constructor(k, look, ci) {
    this.k = k;
    const p = k.p;
    this.jaw = this.jawV = this.yell = 0;
    this.fear = 0;
    this.gx = this.gy = this.tx = this.ty = 0;
    this.next = 0;
    this.at = null;
    this.atT = 0;
    this.eyes = [-1, 1].map(s => {
      const g = new T.Group();
      g.rotation.y = s * EA;
      g.position.set(s * sin(EA) * 0.184, EYE_Y, 0.03 + cos(EA) * 0.184);
      g.add(stand(ballG, gloss, {}));
      g.pup = stand(pupG, gloss, {});
      g.add(g.pup);
      p.head.add(g);
      g.s = s;
      return g;
    });
    this.beak = stand(jawG, gloss, { cast: false });
    this.beak.position.set(0, 0.112, 0.2);
    this.beak.visible = false;
    p.head.add(this.beak);
    // springs for what trails behind
    this.was = null;
    this.hat = { x: 0, z: 0, vx: 0, vz: 0, y: 0, vy: 0 };
    this.belly = { y: 0, v: 0 };
    // clothes
    this.neck = p.all[2];
    this.soft = this.neck.geo && (!look.p || look.p === 'solid' || look.p === 'stripe');
    if (this.soft) {
      const [m, cm] = woolM(ci, look.p);
      this.collar = stand(collarG, cm, { cast: true });
      p.tilt.add(this.collar);
      const long = look.p === 'stripe' ? [0.62, 0.52] : [0.46, 0.34],
        side = look.p === 'stripe' ? [-0.115, 0.115] : [0.115, 0.035];
      this.ends = long.map((l, n) => {
        const c = new Cloth(
          2,
          7,
          m,
          (i, j, v) => {
            const y = 1.0 - (j / 7) * l,
              x = side[n] + (i - 1) * 0.074;
            v.set(x, y, front(max(0.1, y)) + 0.07 + 0.02 * n - x * x * 1.2).applyMatrix4(j ? p.torso.matrixWorld : this.neckM); // both know how wide this penguin is
          },
          (i, j) => j === 0,
          { gap: 0.045 + n * 0.018, air: 0.35, collar: true, turns: 5, fall: 14 },
        );
        home().add(c.m);
        return c;
      });
    }
  }
  neckM = new T.Matrix4();
  look(v, secs = 1, fear = 0) {
    this.at = v.clone();
    this.atT = secs;
    this.fear = max(this.fear, fear);
  }
  drop() {
    for (const c of this.ends || []) c.m.removeFromParent(), c.g.dispose();
  }
  shout(s = 0.5) {
    this.yell = max(this.yell, s);
  }
  // after the pose or the ragdoll has put everything in place
  tick(dt, t, on) {
    const p = this.k.p,
      ko = p.ko.visible;
    // ---- face
    const see = p.eye.visible;
    for (const e of this.eyes) e.visible = see && on('faces');
    if (on('faces')) p.eye.visible = false;
    this.fear = max(0, this.fear - dt * 0.45);
    this.atT -= dt;
    if (see && on('faces')) {
      if (this.at && this.atT > 0) {
        p.head.updateWorldMatrix(true, false);
        A.copy(this.at);
        p.head.worldToLocal(A);
        A.y -= EYE_Y;
        A.normalize();
        this.tx = max(-1, min(1, A.x * 1.5));
        this.ty = max(-1, min(1, A.y * 1.6));
      } else if ((this.next -= dt) < 0) {
        // idle eyes jump from thing to thing, they do not drift
        this.next = 0.5 + random() * 1.9;
        this.tx = random() < 0.4 ? 0 : (random() * 2 - 1) * 0.9;
        this.ty = random() < 0.5 ? 0 : (random() * 2 - 1) * 0.5;
      }
      const k = 1 - Math.exp(-26 * dt),
        f = min(1, this.fear);
      this.gx += (this.tx - this.gx) * k;
      this.gy += (this.ty - this.gy) * k;
      for (const e of this.eyes) {
        e.scale.set(p.eye.scale.x * (1 + 0.3 * f), p.eye.scale.y * (1 + 0.34 * f), 1 + 0.35 * f);
        // the eyes sit on the sides of the head, so looking ahead means both turn inwards
        const x = this.gx - e.s * 0.35,
          sh = f > 0.4 ? 0.0022 * sin(t * 70 + e.s) : 0;
        e.pup.position.set(max(-1, min(1, x)) * 0.0145 + sh, this.gy * 0.012, 0.0365 - 0.018 * (1 - 0.55 * f));
        e.pup.scale.setScalar(1 - 0.55 * f);
      }
    }
    // ---- beak
    this.yell = max(0, this.yell - dt);
    const want = on('faces') && !ko ? (this.yell > 0 ? 0.55 + 0.4 * sin(t * 31) : 0.32 * max(0, this.fear - 0.5)) : ko ? 0.42 : 0;
    this.jawV += ((want - this.jaw) * 700 - this.jawV * 32) * dt;
    this.jaw = max(0, min(1.1, this.jaw + this.jawV * dt));
    this.beak.visible = on('faces') && this.jaw > 0.05;
    this.beak.rotation.x = this.jaw * 0.85;
    if (this.beak.visible) p.mouth.visible = false;
    // ---- what arrives late
    p.head.updateWorldMatrix(true, false);
    A.setFromMatrixPosition(p.head.matrixWorld);
    const H = this.hat;
    if (!this.was) (this.was = A.clone()), (this.vel = V(0, 0, 0));
    if (dt > 0) {
      B.subVectors(A, this.was).divideScalar(dt);
      if (B.length() > 30) B.set(0, 0, 0);
      const ax = B.x - this.vel.x,
        ay = B.y - this.vel.y,
        az = B.z - this.vel.z;
      this.vel.copy(B);
      this.was.copy(A);
      p.head.getWorldQuaternion(Q).invert();
      B.set(ax, ay, az).applyQuaternion(Q);
      const lim = v => max(-7, min(7, v));
      H.vx += lim(B.z) * 1.5;
      H.vz += lim(B.x) * 1.5;
      H.vy += lim(-B.y) * 0.16;
      this.belly.v += lim(ay) * 0.5;
      for (let n = 0; n < 2; n++) {
        const d = min(dt, 0.033) / 2;
        H.vx += (-H.x * 210 - H.vx * 9) * d;
        H.vz += (-H.z * 210 - H.vz * 9) * d;
        H.vy += (-H.y * 320 - H.vy * 13) * d;
        H.x = max(-0.5, min(0.5, H.x + H.vx * d));
        H.z = max(-0.5, min(0.5, H.z + H.vz * d));
        H.y = max(0, min(0.1, H.y + H.vy * d));
        this.belly.v += (-this.belly.y * 260 - this.belly.v * 10) * d;
        this.belly.y = max(-0.16, min(0.16, this.belly.y + this.belly.v * d));
      }
    }
    const f = on('follow') ? 1 : 0,
      h = p.hat;
    if (h && on('hat')) {
      // it rocks about its brim, and lifts off a little when the head drops away
      h.p0 ||= h.position.clone();
      E.set(-H.x * f, 0, H.z * f);
      Q.setFromEuler(E);
      B.set(0, 0.3, 0);
      A.copy(B).applyQuaternion(Q);
      h.quaternion.copy(Q);
      h.position.copy(h.p0).add(B).sub(A);
      h.position.y += H.y * f;
    }
    if (f && !this.k.p.sk[0].visible) {
      const y = this.belly.y;
      p.all[0].scale.set(1 + y * 0.45, 1 - y * 0.25, 1 + y * 0.8);
    } else p.all[0].scale.set(1, 1, 1);
    // ---- collar: half way between the way the body and the head are turned, so neither pokes through it
    const fit = on('costume');
    Q.copy(ONE).slerp(p.head.quaternion, 0.5);
    if (this.soft) {
      this.collar.visible = fit;
      this.neck.visible = !fit;
      const { h: tall, w: wide } = this.k.form || PLAIN;
      this.collar.position.set(0, 0.945 * tall, 0.012);
      this.collar.scale.set(wide, 1, wide);
      this.collar.quaternion.copy(Q);
      p.tilt.updateWorldMatrix(true, false);
      // the ends hang from the collar, not from the chest
      A.set(0, 0.945 * tall, 0);
      this.neckM.makeRotationFromQuaternion(Q).setPosition(A).multiply(M1.makeScale(wide, 1, wide).setPosition(0, -1.045, 0)).premultiply(p.tilt.matrixWorld);
      for (const c of this.ends) c.m.visible = fit && !this.k.hidden;
      // a penguin that is grown, shrunk or squashed takes its scarf with it
      const big = this.k.p.g.scale.x;
      if (abs(big - this.ends[0].size) > 0.01) for (const c of this.ends) c.size = big;
    } else if (this.neck) {
      this.neck.y0 ??= this.neck.position.y;
      if (fit) {
        A.set(0, 1.03, 0);
        B.copy(A).applyQuaternion(Q2.copy(ONE).slerp(p.head.quaternion, 0.42));
        this.neck.quaternion.copy(Q2);
        this.neck.position.set(A.x - B.x, this.neck.y0 + A.y - B.y, A.z - B.z + max(0, p.all[0].scale.z - 1) * 0.42 + 0.012);
      } else this.neck.quaternion.identity(), this.neck.position.set(0, this.neck.y0, 0);
    }
  }
}
const M1 = new T.Matrix4();
