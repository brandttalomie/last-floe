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
export function behind(n, yaw, gun, tall, asp, blocked, dt) {
  const a = A.a,
    h = glide(half(A.want ? long(gun) : MM.rest, tall), dt),
    w = h * asp,
    b = 4.1 + (1.75 - 4.1) * a,
    // at rest you stand left of the middle. Aiming, a sliver of shoulder stays at the edge, whatever the shape of the screen
    r = min(1.15, w * b * 0.44 * (1 - a) + (0.36 + w * b * 0.6) * a) * A.swing;
  F.set(-sin(yaw) * cos(A.pitch), sin(A.pitch), -cos(yaw) * cos(A.pitch));
  pivot.set(n.x, n.y + 0.5 - 0.17 * a, n.z);
  Q.copy(pivot).addScaledVector(F, -b);
  Q.x += cos(yaw) * r;
  Q.z -= sin(yaw) * r;
  // whatever stands between you and the camera brings it closer
  const d = Q.clone().sub(pivot),
    D = d.length(),
    room = min(1, max(0.5, blocked(pivot, d.normalize(), D) - 0.25) / D);
  A.b = room < A.b ? room : A.b + (room - A.b) * 0.12;
  cam.position.copy(pivot).addScaledVector(d, D * A.b);
  cam.position.y += 0.5 * (1 - A.b); // and up, to look over you
  cam.position.y = max(cam.position.y, hAt(cam.position.x, cam.position.z) + 0.3);
  cam.fov = (atan(h) * 360) / PI;
  cam.lookAt(Q.copy(cam.position).add(F));
}
// After the camera has stopped moving: find what the cross is on, focus there, and see further through the mist
let turn = 0;
export function sight(cast, dt, calm, soft, front) {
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
  U.uHz.value.x *= 1 - 0.15 - 0.5 * a; // long lenses are used to look through haze, and a target you cannot see is not a target
}
export const flip = () => (A.side = -A.side);
