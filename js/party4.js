// Penguin Party, fourth box: Tank Attack, Pop Shop and Gone Fishing.
// Same arrangement as party2.js: party.js runs them, E is the workbench, every phone moves its own penguin.
import * as T from 'three';
import { view, puff, burst, spray, boom, splash, ripple, toIce, cam, deck } from './world.js';
import { wrapAng } from './penguin.js';
import { gore, bones, feathers } from './beasts.js';
import { COLORS } from './config.js';
import * as M from './minis.js';
import * as P from './props.js';
const { TANKS, SHOP, FISHING } = M;
const rn = () => Math.random() - 0.5,
  clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  smooth = u => ((u = clamp(u)), u * u * (3 - 2 * u)),
  C = c => new T.Color(c),
  FIRE = ['#ffb21f', '#ff5a1f', '#4a4340'].map(C),
  WET = C('#d8f2ff'),
  LINE = (n, i) => i - (n - 1) / 2,
  tall = () => innerWidth < innerHeight;
export const STALL = -3.4; // how far back the targets run

export function moreStill(E) {
  const { add, say, drives, hand, say2 } = E,
    snd = () => E.H.snd,
    X = {},
    blunder = () => [2.1, 1, 0.4][E.H.lvl()],
    clockUp = k => {
      const T0 = M.MINIS[k].T;
      E.H.timer(Math.max(0, Math.ceil(T0 - E.clock)), T0);
      if (E.clock > T0 && !E.S.told) {
        E.S.told = 1;
        E.H.count('TIME!');
        snd().clang();
      }
      return E.clock > T0;
    },
    wide = (half, a) => {
      const asp = innerWidth / innerHeight,
        d = tall() ? half / (Math.tan((25 * Math.PI) / 180) * asp) : 17;
      return [Math.sin(a) * d, Math.cos(a) * d];
    };

  // ======== Tank Attack ===================================================================
  const BACK = 1.7; // how long a wreck takes to come back
  X[TANKS] = {
    roam: true,
    home(o) {
      const [x, z] = M.SPOTS[o];
      return [x, z, z > 0 ? Math.PI : 0];
    },
    open() {
      const S = E.S,
        L = [],
        B = [];
      S.Y = M.yard(E.seed);
      S.ice = M.rinks(E.seed);
      S.sh = [];
      S.Y.forEach((r, j) => r.forEach((c, i) => c !== '.' && (c === '#' ? L : B).push([i - M.TW / 2 + 0.5, j - M.TD / 2 + 0.5, j * M.TW + i])));
      const block = (list, shape, tint) => {
        const im = new T.InstancedMesh(shape, P.propMats()[0], Math.max(1, list.length)),
          o = new T.Object3D();
        im.count = list.length;
        list.forEach(([x, z, id], n) => {
          o.position.set(x, 0, z);
          o.rotation.y = ((id * 7) % 4) * 1.5708;
          o.updateMatrix();
          im.setMatrixAt(n, o.matrix);
          im.setColorAt(n, C(tint[(id * 5) % tint.length]));
        });
        im.castShadow = im.receiveShadow = true;
        im.frustumCulled = false;
        add(im);
        return im;
      };
      block(L, P.present(), ['#d3302a', '#1f8a4c', '#2f6fc4', '#8a3fb0']);
      block(L, P.ribbon(), ['#fff3d0', '#ffcf3f', '#ffffff', '#ffd9e6']);
      S.bricks = block(B, P.ginger(), ['#ffffff']);
      for (const [x, z, r] of S.ice) {
        // well clear of the mat, so the two never fight over the same spot
        const m = P.rink(r);
        add(m, x, 0.02, z);
      }
      S.bid = B.map(q => q[2]);
      for (const r of E.Rs) {
        r.ride = true;
        r.a = r.z > 0 ? Math.PI : 0;
        r.ta = r.a;
        r.n = 0;
        r.dead = -9;
        r.safe = 1.5;
        r.tank = add(P.tank(COLORS[E.colour(r.o)]), r.x, 0, r.z);
        r.globe = add(P.globe(), r.x, 0.5, r.z);
        E.pens[r.o].bigTo = 0.62;
      }
      S.dot = add(P.hoop('#ffffff', 0.25, 0.9), 0, -9, 0);
    },
    wreck: r => E.clock < r.dead + BACK,
    tap(r, px, py) {
      const at = px === undefined ? null : toIce(px, py);
      this.shoot(r, at ? Math.atan2(at[0] - r.x, at[1] - r.z) : r.a, at);
    },
    shoot(r, a, at) {
      const S = E.S;
      if (this.wreck(r) || E.clock < 0 || E.clock > M.MINIS[TANKS].T || r.cd > 0 || S.sh.filter(q => q.o === r.o).length >= M.FULL) return;
      r.cd = 0.24;
      const s = Math.sin(a),
        c = Math.cos(a);
      let l = 0.62;
      while (l > 0.1 && M.wallAt(S.Y, r.x + s * l, r.z + c * l) !== '.') l -= 0.1; // never starts inside a wall
      if (at && r.o === E.me) {
        S.dot.position.set(at[0], 0.06, at[1]);
        S.dotT = 0.45;
      }
      r.n = (r.n + 1) % 200;
      say('shell', r.o, r.n * 10000 + Math.round((((a % 6.2832) + 6.2832) % 6.2832) * 1000), Math.round((r.x + s * l) * 100), Math.round((r.z + c * l) * 100));
    },
    happen(k, r, b, x, y, at) {
      const S = E.S;
      if (k === 'shell') {
        const a = (b % 10000) / 1000,
          q = { o: r.o, id: (b / 10000) | 0, x: x / 100, z: y / 100, vx: Math.sin(a) * M.SHELL, vz: Math.cos(a) * M.SHELL, n: 0, t: 0 };
        q.m = add(P.shell(), q.x, 0.6, q.z);
        S.sh.push(q);
        r.ta = a;
        r.kick = 1;
        snd().thud(6);
        snd().whiff();
        for (let i = 0; i < 9; i++) puff(q.x, 0.6, q.z, Math.sin(a) * 3 + rn() * 2, 0.6 + rn(), Math.cos(a) * 3 + rn() * 2, 0.14, 0.45, FIRE[i % 3], -0.3);
        const late = drives(r.o) ? 0 : clamp(E.clock - at, 0, 0.3);
        if (late) this.roll(q, late);
        return true;
      }
      if (k === 'brick') {
        const i = b % M.TW,
          j = (b / M.TW) | 0,
          n = S.bid.indexOf(b);
        if (n < 0 || S.Y[j][i] !== 'o') return true;
        S.Y[j][i] = '.';
        const o = new T.Object3D();
        o.position.y = -50;
        o.updateMatrix();
        S.bricks.setMatrixAt(n, o.matrix);
        S.bricks.instanceMatrix.needsUpdate = true;
        const X0 = i - M.TW / 2 + 0.5,
          Z0 = j - M.TD / 2 + 0.5;
        for (let q = 0; q < 26; q++) puff(X0 + rn() * 0.8, 0.4 + rn() * 0.5, Z0 + rn() * 0.8, rn() * 5, 1.5 + Math.random() * 3, rn() * 5, 0.1 + Math.random() * 0.1, 0.8, BRICK, 10);
        snd().crack();
        return true;
      }
      if (k === 'hit') {
        const by = E.Rs[b],
          p = E.pens[r.o],
          n = S.sh.findIndex(q => q.o === b && q.id === x);
        if (n >= 0) S.sh.splice(n, 1)[0].m.removeFromParent();
        if (this.wreck(r)) return true;
        r.dead = E.clock;
        r.vx = r.vz = 0;
        boom(r.x, r.z, 1.7, '#ffd23f');
        snd().blast();
        say2(['KABOOM!', 'BLAM!', 'BOOM!'][r.o % 3], clamp(r.x, -2.8, 2.8), 2, r.z, 2.3);
        for (let i = 0; i < 34; i++) puff(r.x + rn() * 0.6, 0.5, r.z + rn() * 0.6, rn() * 8, Math.random() * 6, rn() * 8, 0.2 + Math.random() * 0.25, 0.9, FIRE[i % 3]);
        feathers(r.x, 1, r.z, 12);
        view.shake = Math.max(view.shake, r.o === E.me ? 0.3 : 0.12);
        p.feel('shock', 2);
        if (E.H.gore()) {
          gore(r.x, 0.8, r.z, 44);
          bones(r.x, 0.8, r.z, 5);
          p.bare(true);
        } else p.effect('coal');
        if (r.o === E.me) E.H.tag(r.o, 1);
        if (by === r) {
          if (drives(r.o)) r.score = Math.max(0, r.score - 1);
          if (r.o === E.me) E.H.pop('That was your own shell!');
          E.H.tell('oops', -1, r.o);
        } else if (by) {
          if (drives(b)) by.score++;
          E.pens[b].feel('smug', 1.4);
          if (b === E.me) {
            E.H.pop('Got ' + E.H.name(r.o) + '! +1');
            snd().pick();
          }
          E.H.tell('tank', b, r.o);
        }
        E.H.redraw();
        return true;
      }
      return false;
    },
    roll(q, dt) {
      const S = E.S,
        e = M.fly(S.Y, q, dt);
      q.t += dt;
      if (e === 'tick') {
        snd().tick();
        spray(q.x, q.z, 0, 0, 4);
      }
      if (e === 'end' || q.t > 5) {
        q.gone = 1;
        for (let i = 0; i < 7; i++) puff(q.x, 0.55, q.z, rn() * 3, 1 + rn(), rn() * 3, 0.1, 0.4, FIRE[2]);
        if (q.brick && drives(q.o)) say('brick', q.o, q.brick[1] * M.TW + q.brick[0]);
      }
    },
    step(r, ix, iz, dt) {
      const l = Math.hypot(ix, iz);
      r.want = 0;
      if (this.wreck(r) || E.clock > M.MINIS[TANKS].T) {
        r.vx = r.vz = 0;
        return true;
      }
      const e = 1 - Math.exp(-dt * (M.icy(E.S.ice, r.x, r.z) ? 1.9 : 11)), // on the ice it slides
        v = r.stun > 0 ? 0 : 2.75;
      r.vx += (ix * v - r.vx) * e;
      r.vz += (iz * v - r.vz) * e;
      if (l > 0.15) r.a = wrapAng(r.a + wrapAng(Math.atan2(ix, iz) - r.a) * Math.min(1, dt * 9));
      r.x += r.vx * dt;
      r.z += r.vz * dt;
      for (const q of E.Rs) {
        if (q === r || this.wreck(q)) continue;
        const dx = r.x - q.x,
          dz = r.z - q.z,
          d = Math.hypot(dx, dz) || 0.01;
        if (d < 0.86) {
          r.x += (dx / d) * (0.86 - d) * 0.6;
          r.z += (dz / d) * (0.86 - d) * 0.6;
        }
      }
      M.park(E.S.Y, r);
      return true;
    },
    brain(r) {
      const S = E.S;
      if (this.wreck(r)) return [0, 0];
      // out of the way of anything coming straight at it
      for (const q of S.sh) {
        const dx = r.x - q.x,
          dz = r.z - q.z,
          d = Math.hypot(dx, dz),
          along = (dx * q.vx + dz * q.vz) / M.SHELL,
          off = (dx * q.vz - dz * q.vx) / M.SHELL;
        if (along > 0 && d < 2.6 && Math.abs(off) < 0.6 && r.skill > 0.6 * blunder()) {
          const s = off > 0 ? 1 : -1;
          return [(q.vz / M.SHELL) * s, (-q.vx / M.SHELL) * s];
        }
      }
      if (!(r.think > E.clock)) {
        r.think = E.clock + 0.35 + Math.random() * 0.3;
        const L = E.Rs.filter(q => q !== r && !this.wreck(q) && q.safe < E.clock),
          near = (a, b) => Math.hypot(a.x - r.x, a.z - r.z) - Math.hypot(b.x - r.x, b.z - r.z);
        r.foe = L.sort(near)[Math.random() < 0.8 ? 0 : (Math.random() * L.length) | 0];
        const q = r.foe;
        r.los = q && M.sees(S.Y, r.x, r.z, q.x, q.z);
        if (q) r.go = r.los && Math.hypot(q.x - r.x, q.z - r.z) < 5.5 ? null : M.route(S.Y, r.x, r.z, q.x, q.z);
        r.side = Math.random() < 0.5 ? 1 : -1;
      }
      const q = r.foe;
      if (!q) return [0, 0];
      const dx = q.x - r.x,
        dz = q.z - r.z,
        d = Math.hypot(dx, dz) || 1;
      if (r.los && r.cd <= 0 && !(r.load > E.clock) && !this.wreck(q)) {
        r.load = E.clock + (0.8 + Math.random() * 1.1) * (0.6 + 0.4 * blunder());
        const lead = (d / M.SHELL) * (0.4 + 0.5 * r.skill);
        this.shoot(r, Math.atan2(dx + q.vx * lead, dz + q.vz * lead) + rn() * 0.3 * blunder());
      }
      if (r.go) {
        const gx = r.go[0] - r.x,
          gz = r.go[1] - r.z,
          l = Math.hypot(gx, gz);
        if (l < 0.18) r.think = 0;
        return l < 0.05 ? [0, 0] : [(gx / l) * 0.85, (gz / l) * 0.85];
      }
      return [(-dz / d) * r.side * 0.6 + (dx / d) * (d < 2.4 ? -0.6 : 0.1), (dx / d) * r.side * 0.6 + (dz / d) * (d < 2.4 ? -0.6 : 0.1)];
    },
    tick(t, dt) {
      const S = E.S;
      if (E.clock < 0) return;
      const over = clockUp(TANKS);
      for (const q of S.sh) this.roll(q, Math.min(dt, 0.1));
      if (!over)
        for (const q of S.sh) {
          if (q.gone) continue;
          for (const r of E.Rs) {
            if (!drives(r.o) || this.wreck(r) || r.safe > E.clock || q.used || (q.o === r.o && !q.n && q.t < 0.35)) continue;
            if (Math.hypot(r.x - q.x, r.z - q.z) < 0.46) {
              q.used = 1;
              say('hit', r.o, q.o, q.id);
              break;
            }
          }
        }
      S.sh = S.sh.filter(q => {
        if (q.gone) q.m.removeFromParent();
        return !q.gone;
      });
      for (const r of E.Rs) {
        if (r.dead > 0 && !this.wreck(r) && r.up !== r.dead) {
          r.up = r.dead;
          r.safe = E.clock + 1.6;
          const p = E.pens[r.o];
          p.effect('');
          p.bare(false);
          p.show(true);
          if (drives(r.o)) {
            // back at whichever corner is furthest from everybody
            const far = ([x, z]) => Math.min(9, ...E.Rs.filter(q => q !== r).map(q => Math.hypot(q.x - x, q.z - z)));
            const [x, z] = [...M.SPOTS].sort((a, b) => far(b) - far(a))[0];
            r.x = x;
            r.z = z;
            r.a = z > 0 ? Math.PI : 0;
          }
          if (r.o === E.me) E.H.pop('Back in!');
        }
      }
    },
    paint(t, dt) {
      const S = E.S;
      for (const q of S.sh) {
        q.m.scale.setScalar(1.4);
        q.m.position.set(q.x, 0.58, q.z);
        q.m.rotation.y = Math.atan2(q.vx, q.vz);
        if (Math.random() < dt * 40) puff(q.x, 0.58, q.z, 0, 0.2, 0, 0.09, 0.4, undefined, -0.2);
      }
      S.dotT = Math.max(0, (S.dotT || 0) - dt);
      S.dot.position.y = S.dotT > 0 ? 0.06 : -9;
      S.dot.scale.setScalar(0.25 + S.dotT * 0.7);
      for (const r of E.Rs) {
        const m = r.tank,
          dead = this.wreck(r),
          v = Math.hypot(r.vx, r.vz),
          u = E.clock - r.dead;
        r.kick = Math.max(0, (r.kick || 0) - dt * 5);
        r.yw = (r.yw ?? r.a) + wrapAng(r.a - (r.yw ?? r.a)) * Math.min(1, dt * 16);
        m.position.set(r.x, dead ? 0 : 0.015 * Math.abs(Math.sin(t * 25)) * clamp(v), r.z);
        m.body.rotation.y = r.yw;
        m.gun.rotation.y = r.ta;
        m.gun.position.set(-Math.sin(r.ta) * 0.1 * r.kick, 0, -Math.cos(r.ta) * 0.1 * r.kick);
        m.visible = !dead || u < 1;
        const left = r.safe - E.clock; // the snow globe fades as the safe time runs out
        r.globe.visible = !dead && left > 0;
        r.globe.position.set(r.x, 0.5, r.z);
        r.globe.material.opacity = 0.34 * clamp(left / 0.4);
        m.rotation.z = dead ? 0.25 * smooth(u / 0.2) : 0;
        m.scale.set(1, dead ? Math.max(0.2, 1 - smooth(u / 0.25) * 0.55) : 1, 1);
        if (dead && Math.random() < dt * 30) puff(r.x + rn() * 0.4, 0.5, r.z + rn() * 0.4, rn(), 1.6, rn(), 0.25, 0.9, FIRE[2], -0.5);
        if (!dead && v > 1.5 && Math.random() < dt * 9) puff(r.x - Math.sin(r.yw) * 0.5, 0.1, r.z - Math.cos(r.yw) * 0.5, rn(), 0.5, rn(), 0.12, 0.6);
      }
    },
    draw(r, k, t, dt) {
      const u = E.clock - r.dead;
      k.scared = 0;
      if (this.wreck(r)) {
        // out through the hatch, and a very long way up
        k.x = r.x + Math.sin(r.o * 2) * u * 1.2;
        k.z = r.z;
        k.y = Math.max(0, 8.5 * u - 8 * u * u);
        k.spin = u * 14;
        k.pose(t, dt);
        k.show(u < 1.05);
        return true;
      }
      k.spin = 0;
      k.x = r.x;
      k.z = r.z;
      k.y = 0.42 + r.tank.position.y;
      k.yaw = k.face = r.ta;
      k.pose(t, dt);
      k.p.fl[0].rotation.z = -0.9;
      k.p.fl[1].rotation.z = 0.9;
      return true;
    },
    aim() {
      const [y, z] = wide(5.4, tall() ? 1.12 : 0.95);
      return { p: [0, y, z - 0.3], l: [0, 0, tall() ? -0.3 : 0.2], fov: 50 };
    },
  };
  const BRICK = C('#d9904a');

  // ======== Pop Shop ======================================================================
  const V = new T.Vector3();
  X[SHOP] = {
    ownScore: true,
    home: (o, n) => [LINE(n, (o - Math.max(0, E.me) + ((n / 2) | 0) + n) % n) * (tall() ? 0.72 : 1.1), 2.5 + (o % 2) * 0.25, Math.PI],
    open() {
      const S = E.S;
      S.L = M.gallery(E.seed);
      S.by = {};
      S.live = new Map();
      S.i = 0;
      S.corks = [];
      for (const r of E.Rs) {
        r.gun = add(P.popgun(), 0, -9, 0);
        r.jam = 0;
        r.aimA = Math.PI;
        r.aimY = 0;
        E.pens[r.o].bigTo = 0.78;
      }
    },
    // whatever is nearest the finger, if it is near enough
    tap(r, px, py) {
      if (E.clock < 0 || E.clock > M.MINIS[SHOP].T || r.jam > E.clock) return;
      let to = -1,
        bd = 50;
      for (const [id, q] of E.S.live) {
        if (E.S.by[id]) continue;
        V.copy(q.m.position);
        deck.localToWorld(V);
        V.project(cam);
        const d = Math.hypot((V.x * 0.5 + 0.5) * innerWidth - px, (-V.y * 0.5 + 0.5) * innerHeight - py) + (S0(id).k === M.GRANNY ? 12 : 0);
        if (d < bd) {
          bd = d;
          to = id;
        }
      }
      if (to >= 0) return this.bang(r, to);
      V.set((px / innerWidth) * 2 - 1, 1 - (py / innerHeight) * 2, 0.5)
        .unproject(cam)
        .sub(cam.position);
      const u = (STALL - cam.position.z) / V.z;
      r.jam = E.clock + 0.42;
      say('miss', r.o, -1, Math.round((cam.position.x + V.x * u) * 100), Math.round((cam.position.y + V.y * u) * 100));
    },
    bang(r, id) {
      r.jam = E.clock + 0.24;
      say('bang', r.o, id, Math.round(E.clock * 1000));
    },
    shot(r, x, y) {
      r.kick = 1;
      r.aimA = Math.atan2(x - r.hx, STALL - r.hz);
      r.aimY = Math.atan2(y - 1, r.hz - STALL);
      const m = add(P.cork(), r.hx, 1, r.hz - 0.5);
      E.S.corks.push({ m, t: 0, a: [r.hx, 1, r.hz - 0.5], b: [x, y, STALL] });
      if (r.o === E.me) snd().whiff();
    },
    happen(k, r, b, x, y) {
      const S = E.S;
      if (k === 'miss') {
        this.shot(r, x / 100, y / 100);
        S.corks.at(-1).miss = 1;
        return true;
      }
      if (k !== 'bang') return false;
      const q = S.L[b],
        was = S.by[b];
      if (!q) return true;
      const p = M.where(q, Math.min(E.clock, q.t + q.life)) || [0, 2, 1];
      this.shot(r, p[0], p[1]);
      // two phones can hit the same one: the earlier shot has it, on every phone
      if (was && (was.t < x || (was.t === x && was.o <= r.o))) return true;
      S.by[b] = { o: r.o, t: x, at: E.clock + 0.09, x: p[0], y: p[1] };
      E.Rs.forEach(z => (z.score = 0));
      for (const id in S.by) E.Rs[S.by[id].o].score += M.PRIZE[S.L[id].k];
      E.H.redraw();
      const w = M.PRIZE[q.k];
      if (r.o === E.me) {
        if (w < 0) {
          E.H.warn('Not the granny!');
          view.shake = 0.2;
          r.jam = E.clock + 1.3;
          E.H.tag(r.o, 1);
        } else {
          r.run = (r.run || 0) + 1;
          if (w > 1) E.H.pop(w === 5 ? 'GOLD! +5' : '+' + w);
        }
      }
      if (w < 0) {
        r.jam = E.clock + 1.3;
        E.pens[r.o].feel('shock', 1.4);
        E.H.tell('granny', -1, r.o);
      } else if (w === 5) E.pens[r.o].feel('smug', 1.5);
      return true;
    },
    pack: () => [],
    tick(t, dt) {
      const S = E.S;
      if (E.clock < 0) return;
      const over = clockUp(SHOP);
      while (S.L[S.i] && E.clock >= S.L[S.i].t) {
        const q = S.L[S.i],
          m = add(P.target(q.k), 0, -9, STALL);
        if (q.d < 0) m.scale.x = -1;
        S.live.set(S.i++, { m, s: m.scale.x });
      }
      if (over) return;
      for (const r of E.Rs) {
        if (!drives(r.o) || hand(r)) continue;
        if (!(r.next > E.clock)) {
          r.next = E.clock + (1 + Math.random() * 0.9) * (0.55 + 0.45 * blunder()) * (1.25 - 0.3 * r.skill);
          const L = [...S.live.keys()].filter(id => {
            const q = S.L[id],
              w = M.where(q, E.clock);
            return !S.by[id] && w && w[2] > 0.8 && Math.abs(w[0]) < M.WIDE && E.clock - q.t > 0.3 && (q.k !== M.GRANNY || Math.random() < 0.05 * blunder());
          });
          if (!L.length) continue;
          L.sort((a, b) => M.PRIZE[S.L[b].k] * Math.random() - M.PRIZE[S.L[a].k] * Math.random());
          if (Math.random() < 0.2 * blunder()) say('miss', r.o, -1, Math.round(rn() * 400), Math.round(150 + Math.random() * 250));
          else this.bang(r, L[0]);
        }
      }
    },
    paint(t, dt) {
      const S = E.S;
      for (const [id, q] of S.live) {
        const d = S.L[id],
          h = S.by[id];
        if (h && E.clock >= h.at) {
          if (!q.hit) {
            q.hit = 1;
            this.burstOf(d.k, h.x, h.y, h.o);
          }
          const u = E.clock - h.at;
          q.m.position.set(h.x + (d.k === M.CAN ? u * 1.5 : 0), h.y + (d.k === M.CAN ? 3 * u - 8 * u * u : d.k === M.GRANNY ? 0.1 * Math.sin(u * 40) * (1 - u) : -u * u * 7), STALL - (d.k === M.GRANNY ? 0 : u));
          q.m.rotation.set(d.k === M.GRANNY ? 0 : -u * 5, 0, d.k === M.CAN ? u * 14 : 0);
          if (d.k === M.BALLOON) q.m.visible = false;
          if (u > 0.9) {
            q.m.removeFromParent();
            S.live.delete(id);
          }
          continue;
        }
        const w = M.where(d, E.clock);
        if (!w) {
          q.m.removeFromParent();
          S.live.delete(id);
          continue;
        }
        q.m.position.set(w[0], w[1] - (1 - w[2]) * 0.75, STALL);
        q.m.scale.set(q.s, Math.max(0.05, w[2]), 1);
        q.m.rotation.z = d.k === M.BALLOON ? 0.1 * Math.sin(t * 3 + id) : d.k === M.DUCK ? 0.07 * Math.sin(t * 7 + id) : 0;
        q.m.visible = Math.abs(w[0]) < M.WIDE + 0.3;
      }
      S.corks = S.corks.filter(q => {
        q.t += dt;
        const u = q.t / 0.1;
        q.m.position.set(...[0, 1, 2].map(i => q.a[i] + (q.b[i] - q.a[i]) * Math.min(1, u)));
        q.m.rotation.y = t * 9;
        if (u < 1) return true;
        q.m.removeFromParent();
        if (q.miss) {
          snd().thud(2);
          for (let i = 0; i < 5; i++) puff(q.b[0], q.b[1], q.b[2] + 0.2, rn() * 2, rn() * 2, 1, 0.08, 0.4);
        }
        return false;
      });
      for (const r of E.Rs) r.kick = Math.max(0, (r.kick || 0) - dt * 6);
    },
    burstOf(k, x, y, o) {
      const c = COLORS[E.colour(o)],
        col = C(c);
      for (let i = 0; i < 16; i++) puff(x, y, STALL + 0.2, rn() * 6, rn() * 6 + 1, 1 + Math.random() * 3, 0.1 + Math.random() * 0.08, 0.6, col);
      if (k === M.CAN) snd().clang();
      else if (k === M.BALLOON) snd().blast();
      else if (k === M.GRANNY) snd().seal();
      else {
        snd().squeak(4);
        feathers(x, y, STALL + 0.3, 8);
      }
      if (k === M.GOLDEN) {
        snd().win();
        burst(x, y, STALL + 0.4, 26, 5);
        say2('+5', clamp(x, -2, 2), y + 0.5, STALL + 0.5, 1.6);
      }
      if (k === M.GRANNY) say2('OI!', clamp(x, -2, 2), y + 1.1, STALL + 0.5, 1.8);
      if (E.H.gore() && k !== M.CAN && k !== M.BALLOON) {
        gore(x, y, STALL + 0.4, 30, 0.8);
        bones(x, y, STALL + 0.6, 3);
      }
    },
    draw(r, k, t, dt) {
      k.x = r.hx;
      k.z = r.hz;
      k.y = 0;
      k.scared = 0;
      const jam = r.jam - E.clock > 0.5;
      k.yaw += wrapAng((r.kick > 0.02 || r.aimA ? r.aimA : Math.PI) - k.yaw) * Math.min(1, dt * 16);
      k.face = k.yaw;
      k.pose(t, dt);
      k.p.fl[0].rotation.set(-1.45, 0, -0.35);
      k.p.fl[1].rotation.set(-1.45, 0, 0.35);
      k.p.tilt.rotation.x -= 0.12 * r.kick;
      const s = Math.sin(k.yaw),
        c = Math.cos(k.yaw),
        b = 0.5 - 0.16 * r.kick;
      r.gun.scale.setScalar(0.85);
      r.gun.position.set(k.x + s * b, 0.7 - (jam ? 0.25 : 0), k.z + c * b);
      r.gun.rotation.set(-(r.aimY || 0) + (jam ? 0.7 : 0), k.yaw, 0, 'YXZ');
      return true;
    },
    aim: () => (tall() ? { p: [0, 3.3, 9.6], l: [0, 2.45, STALL], fov: 50 } : { p: [0, 3, 7.6], l: [0, 2.3, STALL], fov: 46 }),
  };
  const S0 = id => E.S.L[id];

  // ======== Gone Fishing ==================================================================
  X[FISHING] = {
    roam: true,
    home(o, n) {
      const a = Math.PI / 2 + ((o - Math.max(0, E.me)) / n) * 6.283;
      return [Math.cos(a) * 4.35, Math.sin(a) * 4.35, Math.atan2(-Math.cos(a), -Math.sin(a))];
    },
    open(n) {
      const S = E.S;
      S.F = undefined;
      S.f = Array.from({ length: M.SLOTS }, (_, i) => this.stock(i, 0, 0));
      S.catches = [];
      E.Rs.forEach((r, o) => {
        // where a float starts does not depend on whose phone this is
        const a = Math.PI / 2 + (o / n) * 6.283;
        r.ride = true;
        r.x = Math.cos(a) * 2.6;
        r.z = Math.sin(a) * 2.6;
        r.no = {};
        r.bob = add(P.bobber(COLORS[E.colour(o)]), r.x, 0, r.z);
        r.bob.scale.setScalar(1.35);
        r.rod = add(P.rod(), 0, 0, 0);
        r.line = add(P.thread());
        r.halo = add(P.hoop(COLORS[E.colour(o)], 0.16, o === E.me ? 0.95 : 0.4), 0, 0.03, 0);
      });
    },
    stock(i, gen, back) {
      const d = M.finned(E.seed, i, gen),
        m = add(P.pondFish(d.k), 0, -9, 0);
      return { i, gen, d, m, back, by: null, x: 0, z: 0, off: 0 };
    },
    at: (f, t) => M.swims(f.d, t),
    step(r, ix, iz, dt) {
      r.want = 0;
      const e = 1 - Math.exp(-dt * 9),
        v = r.on || E.clock > M.MINIS[FISHING].T ? 0 : 3.5;
      r.vx += (ix * v - r.vx) * e;
      r.vz += (iz * v - r.vz) * e;
      r.x += r.vx * dt;
      r.z += r.vz * dt;
      const d = Math.hypot(r.x, r.z),
        L = M.POND - 0.3;
      if (d > L) {
        r.x *= L / d;
        r.z *= L / d;
      }
      return true;
    },
    stage: r => (r.on ? E.clock - r.on.t - r.on.n.dunk : -9), // under water once this is above nought
    tap(r) {
      const q = r.on;
      if (!q || q.done || E.clock < 0) return;
      const u = this.stage(r);
      q.done = 1;
      say(u >= -0.05 ? 'land' : 'gone', r.o, q.i, 1);
    },
    lift(r) {
      if (this.stage(r) >= 0) this.tap(r);
    },
    happen(k, r, b, x, y) {
      const S = E.S,
        f = S.f[b],
        p = E.pens[r.o];
      if (k !== 'bite' && k !== 'land' && k !== 'gone') return false;
      if (!f) return true;
      if (k === 'bite') {
        // the same fish on two hooks: whoever felt it first has it
        if (f.by && (f.by.t < x || (f.by.t === x && f.by.o < r.o))) return true;
        if (f.by) E.Rs[f.by.o].on = null;
        f.by = { o: r.o, t: x };
        r.on = { i: b, t: x / 1000, n: M.nibbles(y), said: 0 };
        r.vx = r.vz = 0;
        ripple(r.x, r.z);
        return true;
      }
      if (f.by?.o !== r.o) return true;
      f.by = null;
      if (r.on?.i === b) r.on = null;
      if (k === 'gone') {
        f.off = 1;
        f.back = E.clock + 0.7;
        r.no[b] = E.clock + 2.5;
        spray(r.x, r.z, 0, 0, 8);
        if (r.o === E.me) {
          snd().whiff();
          E.H.pop(x ? (f.d.k === M.BOOTY ? 'Threw it back!' : 'Too soon!') : 'It got away!');
        }
        return true;
      }
      const w = M.PAY[f.d.k];
      if (drives(r.o)) r.score = Math.max(0, r.score + w);
      f.m.position.y = 0.2;
      S.catches.push({ m: f.m, t: 0, x: r.x, z: r.z, r, k: f.d.k });
      S.f[b] = this.stock(b, f.gen + 1, E.clock + 1.8);
      splash(r.x, r.z);
      snd().splash();
      r.yank = 1;
      p.feel(w < 0 ? 'sad' : 'happy', 1.4);
      if (f.d.k >= M.WHOPPER) say2(w < 0 ? 'EWW!' : f.d.k === M.GOLDFISH ? 'GOLD!' : 'WHOPPER!', clamp(r.x, -2.4, 2.4), 2.2, r.z, 2);
      if (r.o === E.me) {
        if (w < 0) snd().burp();
        else snd().win();
        E.H.pop(w < 0 ? 'An old boot! -2' : ['A sprat! +1', 'A bass! +3', 'A whopper! +5', 'GOLDFISH! +8'][f.d.k]);
      }
      if (E.H.gore() && w > 0) gore(r.x, 0.4, r.z, 26, 0.7);
      if (w < 0) E.H.tell('boot', -1, r.o);
      E.H.redraw();
      return true;
    },
    brain(r) {
      const S = E.S;
      if (r.on) {
        const u = this.stage(r),
          q = r.on;
        q.plan ??= { late: 0.12 + Math.random() * 0.36 * blunder() * (1.4 - 0.4 * r.skill), jumpy: Math.random() < 0.13 * blunder() };
        if (S.f[q.i].d.k === M.BOOTY && u < -0.05 && E.clock - q.t > 0.4 && Math.random() < 0.03) this.tap(r);
        else if (q.plan.jumpy && u < 0 && E.clock - q.t > 0.5 && Math.random() < 0.03) this.tap(r);
        else if (u > q.plan.late) this.tap(r);
        return [0, 0];
      }
      if (!(r.think > E.clock)) {
        r.think = E.clock + 0.4 + Math.random() * 0.4;
        let best = null,
          bs = -1e9;
        for (const f of S.f) {
          if (f.by || f.back > E.clock || r.no[f.i] > E.clock || f.d.k === M.BOOTY) continue;
          const [x, z] = this.at(f, E.clock + 0.9),
            s = M.PAY[f.d.k] * 0.5 - Math.hypot(x - r.x, z - r.z) * 0.9 + Math.random();
          if (s > bs) {
            bs = s;
            best = f;
          }
        }
        r.go = best;
      }
      const f = r.go;
      if (!f || f.by) return [0, 0];
      const [x, z] = this.at(f, E.clock + clamp(Math.hypot(f.x - r.x, f.z - r.z) / 3.5, 0.15, 1.2)),
        dx = x - r.x,
        dz = z - r.z,
        d = Math.hypot(dx, dz);
      return d < 0.12 ? [0, 0] : [(dx / d) * Math.min(1, d * 1.5) * 0.9, (dz / d) * Math.min(1, d * 1.5) * 0.9];
    },
    tick(t, dt) {
      const S = E.S;
      if (E.clock < 0) return;
      const over = clockUp(FISHING);
      for (const r of E.Rs) {
        const q = r.on;
        if (q) {
          const u = E.clock - q.t;
          while (q.said < q.n.tease.length && u > q.n.tease[q.said]) {
            q.said++;
            q.jerk = 1;
            ripple(r.x, r.z);
            if (r.o === E.me) {
              snd().tick();
              if (q.said === 1) E.H.pop('A nibble… wait…');
            }
          }
          if (u > q.n.dunk && !q.under) {
            q.under = 1;
            splash(r.x, r.z);
            if (r.o === E.me) {
              E.H.warn('PULL!');
              snd().splash();
              snd().clang();
            }
          }
          if (drives(r.o) && !q.done && u > q.n.dunk + M.DUNK) {
            q.done = 1;
            say('gone', r.o, q.i, 0);
          }
          continue;
        }
        if (!drives(r.o) || over) continue;
        for (const f of S.f) {
          if (f.by || f.back + 0.6 > E.clock || r.no[f.i] > E.clock) continue;
          const [x, z] = this.at(f, E.clock + 0.12);
          if (Math.hypot(x - r.x, z - r.z) < 0.34 + (f.d.k === M.WHOPPER ? 0.16 : 0)) {
            say('bite', r.o, f.i, Math.round(E.clock * 1000), 1 + ((Math.random() * 1e6) | 0));
            break;
          }
        }
      }
    },
    paint(t, dt) {
      const S = E.S;
      for (const f of S.f) {
        const c = Math.max(0, E.clock),
          [x, z] = this.at(f, c),
          [x2, z2] = this.at(f, c + 0.08),
          r = f.by && E.Rs[f.by.o],
          on = r?.on;
        let tx = x,
          tz = z,
          y = -0.42 - 0.05 * Math.sin(t * 2 + f.i),
          a = Math.atan2(x2 - x, z2 - z);
        f.off = Math.max(0, f.off - dt * 1.4);
        if (on) {
          const u = this.stage(r);
          tx = r.x;
          tz = r.z;
          y = u > 0 ? -0.62 : -0.34;
          a = (f.ya || 0) + 0.02 * Math.sin(t * 20);
          f.off = 1;
        }
        const e = f.off > 0 ? 1 - Math.exp(-dt * (on ? 12 : 3.5)) : 1;
        f.x += (tx - f.x) * e;
        f.z += (tz - f.z) * e;
        f.ya = (f.ya ?? a) + wrapAng(a - (f.ya ?? a)) * Math.min(1, dt * 6);
        const s = Math.sin(f.ya),
          k = Math.cos(f.ya),
          show = smooth((E.clock - f.back) / 0.8);
        f.m.visible = show > 0.01 || E.clock < 0;
        f.m.scale.setScalar(E.clock < 0 && !f.back ? 1 : Math.max(0.01, show));
        // the swimming point is its nose, near enough
        f.m.position.set(f.x - s * 0.3, y, f.z - k * 0.3);
        f.m.rotation.set(f.d.k === M.BOOTY ? 1.3 : 0, f.ya + 0.16 * Math.sin(t * (on ? 26 : 8) + f.i), 0, 'YXZ');
      }
      S.catches = S.catches.filter(q => {
        q.t += dt;
        const u = q.t / 0.75,
          p = E.pens[q.r.o];
        q.m.position.set(q.x + (p.x - q.x) * u, 0.2 + Math.sin(Math.min(1, u) * Math.PI) * 2.4 + u * 0.7, q.z + (p.z - q.z) * u);
        q.m.rotation.set(t * 11, t * 7, 0);
        q.m.scale.setScalar(1.15);
        if (Math.random() < dt * 40) puff(q.m.position.x, q.m.position.y, q.m.position.z, rn(), 0, rn(), 0.07, 0.5, WET);
        if (u < 1) return true;
        q.m.removeFromParent();
        p.bonk(4);
        snd().thud(3);
        return false;
      });
      for (const r of E.Rs) {
        const p = E.pens[r.o],
          q = r.on,
          u = this.stage(r);
        if (q) q.jerk = Math.max(0, (q.jerk || 0) - dt * 4);
        r.yank = Math.max(0, (r.yank || 0) - dt * 2.4);
        const y = q ? (u > 0 ? -0.34 : 0.02 - 0.16 * (q.jerk || 0) * Math.abs(Math.sin(t * 22))) : 0.03 + 0.025 * Math.sin(t * 2.6 + r.o);
        r.bob.position.set(r.x, r.yank > 0.4 ? 0.8 : y, r.z);
        r.bob.rotation.z = 0.12 * Math.sin(t * 2 + r.o) + (q ? 0.3 * (q.jerk || 0) : 0);
        r.halo.position.set(r.x, 0.02, r.z);
        r.halo.scale.setScalar(u > 0 ? 0.75 + 0.35 * Math.abs(Math.sin(t * 16)) : q ? 0.42 : 0.34);
        r.halo.material.opacity = u > 0 ? 1 : r.o === E.me ? 0.9 : 0.35;
        // rod: held out over the water, bent when something is on it
        const dx = r.x - r.hx,
          dz = r.z - r.hz,
          a = Math.atan2(dx, dz),
          lean = 0.95 - 0.9 * r.yank + (u > 0 ? 0.2 + 0.05 * Math.sin(t * 40) : 0),
          s = Math.sin(a),
          c = Math.cos(a);
        r.rod.position.set(p.x + s * 0.34, 0.62, p.z + c * 0.34);
        r.rod.rotation.set(lean, a, 0, 'YXZ');
        const tip = [p.x + s * (0.34 + Math.sin(lean) * 1.5), 0.62 + Math.cos(lean) * 1.5, p.z + c * (0.34 + Math.sin(lean) * 1.5)];
        r.line.span(tip, [r.bob.position.x, r.bob.position.y + 0.3, r.bob.position.z]);
      }
    },
    draw(r, k, t, dt) {
      const a = Math.atan2(r.x - r.hx, r.z - r.hz),
        u = this.stage(r);
      k.x = r.hx;
      k.z = r.hz;
      k.y = 0;
      k.scared = 0;
      k.yaw += wrapAng(a - k.yaw) * Math.min(1, dt * 10);
      k.face = k.yaw;
      if (u > 0) k.feel('shock', 0.2);
      k.pose(t, dt);
      k.p.fl[0].rotation.set(-1.2 - 0.9 * r.yank, 0, -0.35);
      k.p.fl[1].rotation.set(-1.2 - 0.9 * r.yank, 0, 0.35);
      k.p.tilt.rotation.x += (u > 0 ? 0.25 : 0) - 0.45 * r.yank;
      return true;
    },
    aim() {
      const [y, z] = wide(5, tall() ? 0.98 : 0.86);
      return { p: [0, y, z + 0.2], l: [0, 0, 0.2], fov: 50 };
    },
  };
  return X;
}
