// The shape of the ground. The plot in the middle is the snow you can dig; round it lie Testburg's drifts, joined on without a step.
// build.mjs puts this in place of the town's own ground, so Testburg's camera, walking and weather all follow the snow as it changes.
import { bump } from '../src/look.js';
import { Snow, SPAN } from './snow.mjs';
export const snow = new Snow();
const E = SPAN / 2,
  sm = (a, b, x) => ((x = Math.max(0, Math.min(1, (x - a) / (b - a)))), x * x * (3 - 2 * x));
// While a penguin is being posed: how high it stands. Its feet are on that ground, never up on the wall beside it
export const walker = { y: null };
export function ground(x, z) {
  if (walker.y !== null) return Math.max(walker.y - 0.07, Math.min(walker.y + 0.09, snow.sample(x, z)));
  const y = snow.sample(x, z),
    d = Math.hypot(Math.max(0, Math.abs(x) - E), Math.max(0, Math.abs(z) - E));
  if (d <= 0) return y;
  const out = sm(0, 9, d);
  return y + (0.25 - y) * sm(0, 4, d) + out * ((bump(x / 34, z / 34) - 0.42) * 2.6 + (bump(x / 9, z / 9 + 0.3) - 0.47) * 0.5) + sm(4, 24, d) * 0.5;
}
