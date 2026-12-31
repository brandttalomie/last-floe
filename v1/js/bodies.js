// (Tried out in testburg/src/bodies.js.)
// Six penguins you can tell apart as black outlines: each has its own height and girth, and its own way of standing and walking.
// Everything here goes on top of the pose the game gives, so emotes, hits and tumbles still work on all of them.
const { max, min } = Math;
export const PLAIN = { h: 1, w: 1, hs: 1, lean: 0, chin: 0, arms: 0, back: 0, roll: 1, pace: 1, lift: 1, bob: 1, toe: 0 };
// h tall, w wide, hs size of the head. lean forwards, chin up (-) or down (+), arms held out, back flippers swept behind.
// roll how far it rocks, pace how long a step takes, lift how high the feet come, bob how much it bounces, toe out (+) or in (-)
export const BODIES = [
  { h: 1.07, w: 0.92, hs: 0.98, lean: 0.03, chin: -0.07, arms: 0.05, back: 0.1, roll: 0.85, pace: 0.95, lift: 1.15, bob: 1.1, toe: 0.05 }, // Scarlet: neat and alert, nose in the air
  { h: 1.2, w: 1.04, hs: 0.95, lean: -0.1, chin: -0.04, arms: -0.12, back: 0.45, roll: 1.3, pace: 1.3, lift: 0.75, bob: 0.6, toe: 0.3 }, // Baron: tall, chest out, flippers behind his back
  { h: 0.97, w: 0.97, hs: 1.04, lean: 0.02, chin: -0.02, arms: 0.35, back: 0, roll: 0.9, pace: 0.85, lift: 1.7, bob: 2.6, toe: 0 }, // Sunny: skips along
  { h: 0.98, w: 1.2, hs: 1, lean: -0.05, chin: 0.03, arms: 0.28, back: 0, roll: 1.55, pace: 1.12, lift: 0.7, bob: 0.7, toe: 0.4 }, // Chef: all belly, rocks from side to side
  { h: 0.82, w: 0.87, hs: 1.02, lean: 0.2, chin: -0.16, arms: 0.2, back: 0.75, roll: 0.65, pace: 0.78, lift: 1, bob: 1, toe: 0 }, // Skids: small, leaning into it, flippers swept back
  { h: 0.85, w: 1.12, hs: 1.08, lean: 0.05, chin: 0.09, arms: -0.1, back: -0.25, roll: 1.1, pace: 0.9, lift: 1.1, bob: 2, toe: -0.22 }, // Rosie: small and round, pigeon-toed, flippers held close
];
// Size: before the pose, and whenever the switch is flipped
export function shape(b, on) {
  const s = (b.form = on ? BODIES[((b.i % 6) + 6) % 6] : PLAIN),
    p = b.k.p;
  p.torso.scale.set(1.02 * s.w, 0.9 * s.h, 1.02 * s.w);
  p.head.position.y = 0.925 * s.h;
  b.k.form = s;
  if (b.gait) b.gait.form = s;
}
// Bearing: after the pose. k: 0 while it dances, tumbles or is being knocked about, 1 when it is itself
export function bearing(b, k) {
  const s = b.form,
    p = b.k.p;
  p.head.scale.multiplyScalar(s.hs);
  p.tilt.position.y += max(0, min(1, p.tilt.rotation.x)) * 0.33 * (s.w - 1); // lying down, a wide one lies higher
  if (k <= 0) return;
  const go = 0.55 + 0.45 * min(1, b.sp || 0);
  p.tilt.rotation.x += s.lean * go * k;
  p.head.rotation.x += (s.chin - s.lean * go * 0.6) * k;
  p.fl[0].rotation.z -= s.arms * k;
  p.fl[1].rotation.z += s.arms * k;
  p.fl[0].rotation.x += s.back * go * k;
  p.fl[1].rotation.x += s.back * go * k;
}
