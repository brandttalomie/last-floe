// Pictures. Each is unpacked away from the main thread before the game uses it, so nothing pops in or stalls.
import * as T from 'three';
import { story, real } from './look.js';
export const jobs = [],
  textures = [];
const have = {};
// Pictures keep their own number, so publishing new code does not make everybody download them all again, and every
// page shares the same copies. Raise it only when a picture that already exists has changed.
export const PICS = 43;
// Phones get half-size copies of the big ice and feather pictures: a quarter of the memory, and no difference on a small screen.
// Pictures that have a painted twin for the Storybook look (made by tools/skies.py).
const TWIN = ['day', 'dusk', 'night', 'ice_c', 'p_beach', 'p_harbour', 'p_peaks', 'p_storm'];
export const art = n => (story && !real && TWIN.includes(n) ? n + '2' : n);
const HALF = ['ice_n', 'ice_c', 'ice_d', 'skin_n'],
  small = typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches;
export const url = n => 'tex/' + art(n) + (small && HALF.includes(n) ? '_s' : '') + '.webp?v=' + PICS;
export function pic(n) {
  const im = new Image();
  let tries = 0;
  im.decoding = 'async';
  return new Promise((ok, no) => {
    im.onload = () =>
      im.decode().then(
        () => ok(im),
        () => ok(im),
      );
    im.onerror = () =>
      tries++ < 3
        ? setTimeout(() => {
            im.src = url(n) + '&r=' + tries;
          }, 500 * tries)
        : no(Error('picture ' + n));
    im.src = url(n);
  });
}
export function tex(n, srgb) {
  if (have[n]) return have[n];
  const t = (have[n] = new T.Texture());
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = T.SRGBColorSpace;
  textures.push(t);
  jobs.push(
    pic(n).then(im => {
      t.image = im;
      t.needsUpdate = true;
    }),
  );
  return t;
}
