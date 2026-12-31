// The big hit: one penguin sends another flying, and it feels the same in every game. Five things land together:
//   the picture holds for an instant, the camera leans in, whatever was hit flies up, the phone buzzes, and the one it happened to
//   takes it (Penguin.bonk, with its reactions in react.js).
// Only the picture is held. The game goes on underneath, so no phone ever waits for another, and nothing about who won changes.
import { view, puff, burst, spray } from './world.js';
import * as Shelf from './shelf.js';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
  { min, max, random } = Math,
  r2 = () => random() - 0.5;
let last = -9;
// s: how hard, 0 to 1. Small hits get the small version: if everything is loud, nothing is.
// mine: it happened to the person holding this phone, or they did it. near: how much of it reaches the camera, 0 to 1
export function bigHit({ x, y = 0.7, z, s = 1, dx = 0, dz = 0, stuff = 'snow', mine = false, near = 1, hold = true }) {
  const now = performance.now() / 1000,
    k = s * near;
  if (!calm) {
    if (hold && k > 0.45 && !view.film && now - last > 0.7) {
      last = now;
      view.hold = 0.035 + 0.05 * k;
    }
    view.punch = max(view.punch || 0, 0.09 * k);
    view.shake = max(view.shake, 0.3 * k);
  }
  const n = (8 + s * 34) | 0,
    v = 3 + s * 5;
  // thrown the way the hit went, with some of it straight up
  for (let i = 0; i < n; i++)
    puff(x + r2() * 0.5, y + r2() * 0.5, z + r2() * 0.5, dx * v * random() + r2() * v, 1 + random() * v * 0.9, dz * v * random() + r2() * v, 0.08 + random() * 0.18 * (0.6 + s), 0.45 + random() * 0.5);
  if (stuff === 'ice') spray(x, z, dx * 3, dz * 3, (6 + s * 12) | 0, 1 + s * 0.6);
  if (stuff === 'party') burst(x, y, z, (10 + s * 20) | 0, 4);
  if (mine) Shelf.buzz(s > 0.6 ? [45, 25, 30] : 20);
}
