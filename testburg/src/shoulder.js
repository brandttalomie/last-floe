// Over the shoulder, for a shooter: the camera stands behind one shoulder, and Aim swaps the lens. The camera stays where the
// player is, so a longer lens does what it does in real life: it brings far things close. Focus is wherever the cross points.
import { cam, hAt } from './world.js';
import { U } from './look.js';
import { lens } from './lens.js';
import { V } from './util.js';
const { sin, cos, tan, atan, exp, log, max, min, abs, PI } = Math;
export const MM = { rest: 35, aim: 85, scope: 200, most: 320 };
export const aiming = { want: false, a: 0, zoom: 1, side: 1, swing: 1, pitch: -0.07, dist: 12, focus: 12, hit: null, b: 4, u: null };
const half = (mm, tall) => (tall ? 18 : 12) / mm; // tan of half the height a lens takes in, on a full frame camera
export const tilt = { v: 0, fast: 0, sit: 0 }; // how far the view leans with a slope, and how fast you go down it
const A = aiming,
  pivot = V(0, 0, 0),
  F = V(0, 0, 0),
  Q = V(0, 0, 0);
export const long = gun => (gun === 'sniper' ? min(MM.most, MM.scope * A.zoom) : min(MM.scope, MM.aim * A.zoom)); // even the sniper can go further
export function ease(dt, calm) {
  const e = calm ? 1 : 1 - exp(-11 * dt);
  A.a += ((A.want ? 1 : 0) - A.a) * e;
  if (abs(A.a - (A.want ? 1 : 0)) < 0.002) A.a = A.want ? 1 : 0;
  A.swing += (A.side - A.swing) * (calm ? 1 : 1 - exp(-8 * dt));
}
// One lens that glides, whatever changed: Aim, another gun, two fingers. u is the log of tan of half the view, because even steps
// of zoom look even when they multiply. It never changes the size of the picture by more than a fifth from one frame to the next
const glide = (to, dt) => {
  const d = log(to) - (A.u ?? log(to));
  A.u = dt && A.u !== null ? A.u + max(-10.5 * dt, min(10.5 * dt, d * (1 - exp(-11 * dt)))) : log(to);
  return exp(A.u);
};
export function zoomFirst(gun, tall, dt) {
  cam.fov = (atan(glide(A.want ? half(long(gun), tall) : tan((cam.fov * PI) / 360), dt)) * 360) / PI;
}
// How much slower a finger turns the view, so a far target is as easy to hold as a near one
export const slow = tall => min(1, tan((cam.fov * PI) / 360) / half(MM.rest, tall));
export function behind(n, yaw, gun, tall, asp, blocked, dt, roomy, high) {
  const a = A.a,
    h = glide(half(A.want ? long(gun) : MM.rest * (1 - 0.2 * tilt.fast), tall), dt),
    lean = A.pitch + tilt.v * (1 - a),
    w = h * asp,
    up = high ? (tall ? 1 : 0.45) * (1 - a) : 0, // a phone held upright is narrow: there is no room beside you, so the camera looks over your head
    rest = 4.1 + 0.55 * up,
    b = rest + (1.75 - rest) * a,
    // at rest you stand left of the middle. Aiming, a sliver of shoulder stays at the edge, whatever the shape of the screen
    r = min(1.15, w * b * (0.44 + 0.07 * up) * (1 - a) + (0.36 + w * b * 0.6) * a) * A.swing * (1 - 0.75 * tilt.sit);
  F.set(-sin(yaw) * cos(lean), sin(lean), -cos(yaw) * cos(lean));
  pivot.set(n.x, n.y + 0.5 - 0.17 * a + 0.42 * up, n.z);
  Q.copy(pivot).addScaledVector(F, -b);
  Q.x += cos(yaw) * r;
  Q.z -= sin(yaw) * r;
  // whatever stands between you and the camera brings it closer
  const d = Q.clone().sub(pivot),
    D = d.length(),
    room = min(1, max(0.5, blocked(pivot, d.normalize(), D) - 0.25) / D);
  // in quickly, but not in one picture: a post going by behind you made the whole view jump
  A.b = room < A.b ? (dt && high ? max(room, A.b + (room - A.b) * (1 - exp(-20 * dt))) : room) : A.b + (room - A.b) * 0.12;
  cam.position.copy(pivot).addScaledVector(d, D * A.b);
  const near = roomy ? 1 - max(0, min(1, (b * A.b - 0.55) / (min(3.2, b * 0.92) - 0.55))) : 0;
  if (near) {
    // no room behind you: up and out over the shoulder instead of into your back, as far as there is room for that
    const s = near * near * (3 - 2 * near),
      out = max(0, 0.62 - abs(r) * A.b) * s * (A.swing < 0 ? -1 : 1);
    d.copy(cam.position);
    d.x += cos(yaw) * out;
    d.z -= sin(yaw) * out;
    d.y += 0.85 * s;
    d.sub(pivot);
    const l = d.length() || 1;
    cam.position.copy(pivot).addScaledVector(d.divideScalar(l), min(l, max(0.15, blocked(pivot, d, l) - 0.25)));
  }
  if (!roomy) cam.position.y += 0.5 * (1 - A.b); // and up, to look over you
  cam.position.y = max(cam.position.y, hAt(cam.position.x, cam.position.z) + 0.3);
  cam.fov = (atan(h) * 360) / PI;
  Q.copy(cam.position).add(F);
  // squeezed up against a wall, or held up by the snow of a crest: look down enough to keep your head in the picture
  d.set(n.x, n.y + 0.45, n.z).sub(cam.position);
  const flat = Math.hypot(d.x, d.z),
    to = Math.atan2(d.y, max(0.12, flat)),
    low = lean - atan(h) * 0.8,
    // only then: out in the open the picture stays as it was framed
    more = (to - low) * (1 - a) * max(roomy ? max(0, min(1, (0.55 - A.b) * 5)) : 0, min(1, abs(tilt.v) * 8));
  if (more < 0) {
    const e = max(tilt.v < -0.05 ? -1.35 : lean - 0.28, lean + more);
    Q.copy(cam.position).add(F.set(-sin(yaw) * cos(e), sin(e), -cos(yaw) * cos(e)));
  }
  cam.lookAt(Q);
}
// After the camera has stopped moving: find what the cross is on, focus there, and see further through the mist
let turn = 0;
export function sight(cast, dt, calm, soft, front, storm = 0) {
  const a = A.a;
  if (turn++ % 3 === 0 || calm) {
    const d = Q.set(0, 0, -1).applyQuaternion(cam.quaternion).clone();
    A.hit = cast(cam.position.clone().addScaledVector(d, 1.9), d, 90);
    A.dist = min(90, A.hit.d + 1.9);
  }
  const to = A.hit?.bird || A.hit?.prop?.kind === 'board' ? A.dist : front(A.dist); // the cross on a hat, or a hair beside somebody, is still looking at them
  A.focus += (to - A.focus) * (calm ? 1 : 1 - exp(-7 * dt));
  if (soft && lens.k < 0.02) {
    lens.focus = max(1.5, A.focus);
    // a lens focused far away is sharp all the way out. Only what is close to it goes soft
    lens.blur = (0.007 + 0.022 * a) / lens.focus;
  }
  U.uHz.value.x *= 1 - 0.15 - 0.5 * a * (1 - 0.35 * storm); // long lenses are used to look through haze, and a target you cannot see is not a target
}
export const flip = () => (A.side = -A.side);
