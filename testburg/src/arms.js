// The three experimental weapons, made for a fight: held, aimed, tapped and held down like every other weapon (switch: newarms).
// On the range (trial.js) you see how each machine works. Here is what it is for:
//   Icicle Crossbow  quiet. Nobody hears where it came from, so nobody turns on you. Let go at the right moment and it goes through one into the next
//   Fish Boomerang   hits on the way out, and harder from behind on the way back. Hit somebody and the next throw is stronger, up to three times
//   Snow Roller      bowls over a whole row. While you hold it, the ball grows, and it stops what is shot at your belly
// What they have in common with the rest (numbers, strength, grips) is in throws.js and grips.js. main.js gives the blows.
import { T, V, C, sin, cos, PI, min, max, hypot, clamp, lerp, box, rod, orb, wrap, weld, paint, ball } from './parts.js';
import { scene, puff, hAt, trails, SEA, shoreX, within } from './world.js';
import { icicle, herring, icicleBits, herringBits } from './trial.js';
import { ICY } from './palette.js';
import { store } from './note.js';
export const NEW = ['ballista', 'boomerang', 'roller'];
// ---- the shapes: z is forward, the two places to hold are in grips.js ------------------------------------------------------------
const PROD = [-1, 1].map(s => [V(s * 0.05, 0.03, 0.42), V(s * 0.25, 0.035, 0.4), V(s * 0.42, 0.04, 0.27)]),
  limbs = () => PROD.flatMap(([a, b, c]) => [rod(C.light, a, b, 0.032, 0.026), rod(C.light, b, c, 0.026, 0.016), orb(C.brass, 0.022, c)]),
  string = z => PROD.map(([, , c]) => rod(C.white, c, V(0, 0.055, z), 0.008)),
  stock = () => [
    box(C.wood, 0.075, 0.07, 0.66, 0, 0, 0.19),
    box(C.light, 0.045, 0.02, 0.56, 0, 0.042, 0.2),
    box(C.dark, 0.07, 0.15, 0.1, 0, -0.03, -0.17),
    box(C.dark, 0.05, 0.16, 0.06, -0.01, -0.1, -0.05, -0.25),
    box(C.red, 0.06, 0.05, 0.16, 0, -0.045, 0.3),
    ...wrap(C.rope, V(0, 0.02, 0.43), V(0, 0, 1), 0.058, 4),
    rod(C.brass, V(-0.06, 0.03, -0.03), V(0.06, 0.03, -0.03), 0.02),
  ],
  ice = (x, y, z) => icicleBits().map(g => g.translate(x, y, z));
export const SHAPE = {
  // the stock, what moves (the string drawn, with an icicle on it), and the string at rest
  ballista: () => [weld([stock(), limbs()]), weld([string(-0.03), ice(0, 0.07, 0.13)]), weld(string(0.27))],
  // by the tail, like a bat
  boomerang: () => [weld(herringBits()).rotateY(-PI / 2).scale(1, 1.15, 1).translate(0.06, 0, 0.32)],
  // a yoke to push with: a bar for both flippers, and two arms round the ball
  roller: () => [
    weld([
      rod(C.wood, V(-0.3, 0, 0), V(0.3, 0, 0), 0.034),
      ...[-1, 1].flatMap(s => [rod(C.dark, V(s * 0.27, 0, 0), V(s * 0.3, -0.09, 0.26), 0.026, 0.018), orb(C.brass, 0.036, V(s * 0.3, 0, 0)), orb(C.brass, 0.024, V(s * 0.3, -0.09, 0.26)), ...wrap(C.rope, V(s * 0.16, 0, 0), V(1, 0, 0), 0.036, 5)]),
      box(C.red, 0.16, 0.07, 0.03, 0, 0, 0.03),
    ]),
  ],
};
export const whole = k => weld(SHAPE[k]().slice(0, 2).map(g => g.clone()));
// ---- how each has done so far, to decide about it ----------------------------------------------------------------------------------
const tally = store.get('tally', {});
let dirty = 0;
export function count(k, what) {
  if (!NEW.includes(k)) return;
  const q = (tally[k] ||= { shots: 0, hits: 0, outs: 0 });
  q[what]++;
  if (!dirty) dirty = setTimeout(() => ((dirty = 0), store.set('tally', tally)), 800);
}
export const score = k => {
  const q = tally[k];
  return q?.shots ? `${q.shots} shot${q.shots > 1 ? 's' : ''}, ${q.hits} hit${q.hits === 1 ? '' : 's'}, ${q.outs} knocked down` : '';
};
// ---- flying, rolling, coming home --------------------------------------------------------------------------------------------------
let G; // what main.js lends: cast, blow, damage, chip, shove, heavy, lands, say, jolt, snd, birds, me, palm, crumbs, roofed, calm
export const wire = g => (G = g);
export const S = { hot: 0, r: 0, on: false, p: V(), spin: 0 };
const A = V(), D = V(), Q = new T.Quaternion(), R2 = () => Math.random() * 2 - 1;
const spray = (p, n, v, c = ICY[0]) => {
  for (let i = 0; i < n; i++) puff(p.x, p.y, p.z, R2() * v, Math.random() * v * 0.9, R2() * v, 0.07 + Math.random() * 0.11, 0.35 + Math.random() * 0.35, c, 8);
};
// what flies is a thing of its own in the scene, like a rocket
const shown = o => {
  const m = new T.Mesh(o.geo, o.mat);
  m.scale.copy(o.scale);
  m.castShadow = true;
  scene.add(m);
  return m;
};
export const bolt = () => shown(icicle()),
  samples = () => [icicle(), herring(), ball(0.2)].map(o => new T.Mesh(o.geo, o.mat));
// where somebody is, standing or rolling about
const where = b => (b.rag ? [b.rag.x, b.rag.z, b.rag.y ?? 0.3] : [b.k.p.g.position.x, b.k.p.g.position.z, b.k.p.g.position.y]);
function touch(p, r, f) {
  for (const b of G.birds) {
    if (b.st === 'gone' || b.k.hidden) continue;
    const [x, z, y] = where(b),
      d = hypot(x - p.x, z - p.z) || 0.01;
    if (d < r && p.y > y - 0.3 && p.y < y + 1.6) f(b, { bird: b, p: V(lerp(p.x, x, 0.6), p.y, lerp(p.z, z, 0.6)), h: clamp((p.y - y) / 1.36, 0.1, 1), side: R2() }, V((x - p.x) / d, 0, (z - p.z) / d));
  }
}
// a thing in the way, as far as a weapon like these minds: not the ground, unless it is a wall of packed snow
function wall(from, d, far, r, force, as) {
  const h = G.cast(from, d, far);
  if (h.bird || h.mat === 'sky' || h.mat === 'water') return null;
  if (h.mat === 'ground') {
    const x = h.p.x + d.x * 0.2,
      z = h.p.z + d.z * 0.2;
    if (!G.lands.packed(x, z)) return null;
    G.lands.wreck(x, z, r);
    G.crumbs(h.p.x, h.p.z, 14);
    return h;
  }
  if (h.folk) G.lands.bump(h.folk, d.x, d.z, 1.2);
  else if (h.roof) G.roofed(h, d, 4);
  else if (h.part) h.broke = G.chip(h, d, force, 'blunt', as); // a building that breaks
  else if (h.piece) G.shove(h.piece, d, 20 + force * 0.5);
  else if (h.prop) G.heavy.hit(h.prop, d, 12 + force * 0.5, h.p), G.damage(h.prop, 1, d, h.p, h.n, { force, by: 'blunt' });
  return h;
}
export function fling(from, aim, w) {
  const d = aim.clone().sub(from),
    far = d.length(),
    far1 = min(w.r, max(far + 1.2, 4)),
    m = shown(herring());
  m.position.copy(from);
  G.snd.lob();
  return { kind: 'boomerang', fly: fish, m, p: from.clone(), from: from.clone(), d: d.divideScalar(far || 1), D: far1, T1: (far1 * PI) / 2 / w.v, t: 0, w, hot: S.hot, out: new Set(), back: new Set() };
}
function fish(q, dt) {
  q.t += dt;
  const was = A.copy(q.p).clone(),
    w = q.w,
    strong = 1 + 0.2 * q.hot;
  if (!q.home) {
    const u = min(1, q.t / q.T1);
    q.p.copy(q.from).addScaledVector(q.d, q.D * sin((u * PI) / 2));
    if (u === 1) q.home = { t: 0, from: q.p.clone(), T: q.T1 * 0.85 + 0.12 };
  } else {
    // home to the flipper, wherever that is by now, round the other side
    const h = q.home,
      u = min(1, (h.t += dt) / h.T),
      to = G.palm(),
      n = hypot(to.x - h.from.x, to.z - h.from.z) || 1,
      bow = sin(u * PI) * min(2.4, 0.2 * n);
    q.p.lerpVectors(h.from, to, u * u * (2 - u));
    q.p.x += ((to.z - h.from.z) / n) * bow;
    q.p.z -= ((to.x - h.from.x) / n) * bow;
    q.p.y += sin(u * PI) * 0.15;
    if (u === 1) {
      scene.remove(q.m);
      const hit = q.out.size + q.back.size;
      S.hot = hit ? min(3, q.hot + 1) : 0;
      G.caught(hit ? ['', 'Caught!', 'Caught! Stronger', 'Caught! Red hot'][S.hot] : '');
      return false;
    }
  }
  q.p.y = max(q.p.y, hAt(q.p.x, q.p.z) + 0.22);
  const go = D.copy(q.p).sub(was).clone(),
    l = go.length();
  if (l > 1e-4) go.divideScalar(l);
  q.m.position.copy(q.p);
  q.m.rotation.set(0.12, q.t * -23, 0);
  if (Math.random() < 0.5) puff(q.p.x, q.p.y, q.p.z, R2() * 0.2, 0.1, R2() * 0.2, 0.06 + 0.03 * q.hot, 0.3, ICY[q.hot ? 2 : 0], 0.3, 0.8);
  const L = q.home ? q.back : q.out;
  touch(q.p, 0.52, (b, h) => {
    if (L.has(b) || (q.home && q.home.t < 0.1)) return;
    L.add(b);
    const two = !!q.home,
      dir = go.clone().setY(0).normalize();
    spray(h.p, 14, 2.6);
    G.snd.slap();
    G.blow(b, w.dmg * strong * (two ? 1.5 : 1), dir, h, { by: 'boomerang', down: two || w.best, push: 2.6 + w.k, up: 1.6 });
    G.say(two ? 'And back!' : w.best ? 'Smack!' : 'Slap!', h.p.x, h.p.y + 0.8, h.p.z, '#ffd83d');
  });
  if (q.home || l < 1e-4) return true;
  const h = wall(was, go, l + 0.15, 0.3, w.dmg * strong * 1.3, 'boomerang');
  if (h) {
    // it clatters off and comes home early
    spray(h.p, 8, 2);
    G.snd.wood();
    q.p.copy(was);
    q.home = { t: 0, from: was, T: 0.15 + was.distanceTo(q.from) / w.v };
  }
  return true;
}
export function roll(from, aim, w) {
  // from where you were pushing it, or right in front of you
  const d0 = V(aim.x - from.x, 0, aim.z - from.z).normalize(),
    p = S.on && hypot(S.p.x - from.x, S.p.z - from.z) < 2 ? S.p.clone() : V(from.x + d0.x * (0.5 + w.R), 0, from.z + d0.z * (0.5 + w.R)),
    d = V(aim.x - p.x, 0, aim.z - p.z),
    m = shown(ball(w.R));
  if (d.dot(d0) < 0.3) d.copy(d0); // somebody right up against it
  d.normalize();
  p.y = hAt(p.x, p.z) + w.R * 0.95;
  m.position.copy(p);
  spray(p, 14, 2.4);
  G.snd.poof(1);
  return { kind: 'roller', fly: boulder, m, p, d, v: w.v, R: w.R, w, t: 0, got: new Set() };
}
function boulder(q, dt) {
  q.t += dt;
  const { p, d, w } = q,
    burst = () => {
      scene.remove(q.m);
      spray(p, 20 + 40 * q.R, 3 + 4 * q.R);
      G.snd.smash();
      return false;
    },
    step = q.v * dt,
    thing = wall(A.set(p.x, hAt(p.x, p.z) + max(0.3, q.R), p.z).clone(), d, step + q.R, 0.45 + q.R, w.dmg * 1.5, 'roller');
  if (thing) {
    // a big one goes through what it breaks. Everything else is the end of it
    const through = (thing.prop?.dead || thing.broke || thing.mat === 'ground') && q.R > 0.36 && q.v > 4;
    if (!through && !(thing.folk && !q.folk)) return burst();
    if (thing.folk) q.folk = true;
    q.v *= 0.72;
    q.R *= 0.92;
    q.m.scale.setScalar(q.R);
  }
  touch(p, q.R + 0.36, b => {
    if (q.got.has(b)) return;
    q.got.add(b);
    const [x, z] = where(b),
      h = { bird: b, p: V(x, p.y, z), h: 0.25, side: R2() };
    spray(h.p, 18, 3.4);
    G.snd.smash();
    G.jolt(0.16);
    G.blow(b, w.dmg, d.clone(), h, { by: 'roller', down: w.k > 0.25 || w.best, push: 1.8 + 2.2 * w.k, up: 1.4 + 1.4 * w.k });
    G.say(['Thwump!', 'Double!', 'Triple!', 'STRIKE!'][min(3, q.got.size - 1)], x, 1.9, z, '#ffd83d');
    q.v *= 0.86;
  });
  p.addScaledVector(d, step);
  const y0 = hAt(p.x, p.z),
    slope = (hAt(p.x + d.x * 0.5, p.z + d.z * 0.5) - y0) / 0.5;
  q.v += (-0.5 * q.v - 6 * clamp(slope, -1, 1)) * dt; // it gathers speed downhill
  p.y += (y0 + q.R * 0.95 - p.y) * min(1, dt * 16);
  q.m.position.copy(p);
  q.m.quaternion.premultiply(Q.setFromAxisAngle(A.set(d.z, 0, -d.x), step / q.R));
  trails.add(p.x, p.z, q.R * 0.55, 0, [1, 1, 1], 0.35);
  if (Math.random() < 0.7) puff(p.x, p.y - q.R * 0.8, p.z, R2() * 0.6 - d.x, 0.7 + Math.random(), R2() * 0.6 - d.z, 0.07 + Math.random() * 0.08, 0.45, ICY[0], 3);
  return q.v < 1.5 || q.t > 4 || (p.x > shoreX(p.z) && y0 < SEA) ? burst() : true;
}
// ---- the ball in front of you, while you hold ---------------------------------------------------------------------------------------
let held = null;
export function tick(dt, show, w, yaw, side) {
  const me = G.me;
  S.on = show && !within(me.x);
  if (!S.on) {
    S.r = 0;
    if (held) held.visible = false;
    return;
  }
  held ||= shown(ball(0.2));
  S.r += ((w ? w.R : 0.17) - S.r) * min(1, dt * 14);
  const f = 0.5 + S.r,
    x = me.x + sin(yaw) * f - cos(yaw) * 0.34 * side, // a little to the side you look past, or you would never see it
    z = me.z + cos(yaw) * f + sin(yaw) * 0.34 * side,
    go = hypot(x - S.p.x, z - S.p.z);
  if (go < 0.5) S.spin += go / max(0.1, S.r);
  S.p.set(x, hAt(x, z) + (me.lift || 0) + S.r * 0.95, z);
  held.visible = true;
  held.scale.setScalar(S.r);
  held.position.copy(S.p);
  held.rotation.set(S.spin, yaw, 0, 'YXZ');
  if (w && go > 0.004 && Math.random() < 0.5) puff(x + R2() * S.r, S.p.y - S.r * 0.8, z + R2() * S.r, R2(), 0.5 + Math.random(), R2(), 0.07, 0.4, ICY[0], 5);
}
// it stops what comes at you from in front. far: where it would have met you
export function stops(o, d, far) {
  if (!S.on || S.r < 0.3) return false;
  A.copy(S.p).sub(o);
  const u = A.dot(d);
  if (u < 0 || u > far || A.lengthSq() - u * u > S.r * S.r) return false;
  spray(S.p, 10, 2.4);
  G.snd.snow();
  return true;
}
