// Penguin Slide's close calls. A penguin that will stop within a flipper's width of the edge, one side of it or the other,
// gets a moment of slow motion. It is worked out from the slide itself, so every phone slows down at the same instant and
// the phone keeping time (settled() in main.js) knows how much longer the slide takes on screen.
import { reach } from './sim.js';
export const CREEP = 0.26, // how fast the picture moves meanwhile
  SPAN = 0.3, // for how much of the slide
  EXTRA = SPAN / CREEP - SPAN; // how many seconds that adds
export function teeter(s) {
  for (const b of s.B) {
    if (!b.on || b.ball || b.ghost || b.ring) continue;
    const r = Math.sqrt(b.x * b.x + b.z * b.z);
    if (r < 0.01) continue;
    const ux = b.x / r,
      uz = b.z / r,
      v = b.vx * ux + b.vz * uz, // straight out
      out = v > 0,
      gap = out ? s.R * reach(s.map.shape, ux, uz) - r : s.map.hole ? r - s.map.hole : 9;
    if (gap <= 0.04 || gap > 0.4 || Math.abs(v) < 0.6 || Math.abs(v) > 2.3) continue;
    if (Math.abs((v * v) / (2 * s.a * b.grip) - gap) < 0.045) return b;
  }
  return null;
}
