// Tiny helpers every file uses.
import * as T from 'three';
export const V = (x, y, z) => new T.Vector3(x, y, z),
  r2 = () => Math.random() * 2 - 1, // anywhere from -1 to 1
  pick = a => a[(Math.random() * a.length) | 0];
