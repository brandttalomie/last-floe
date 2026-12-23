// Pictures. Each is unpacked away from the main thread before the game uses it, so nothing pops in or stalls.
import * as T from 'three';
export const jobs = [],
  textures = [];
const have = {};
export const url = n => 'tex/' + n + '.webp?v=' + __V__;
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
