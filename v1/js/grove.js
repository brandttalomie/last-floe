// What stands at the back of the floe in the menu and in rooms: firs that lean with the wind, and a flag of real cloth.
// Out at the rim, where nobody walks. Shapes and cloth from Testburg.
import * as T from 'three';
import { real, snowy, madeOf, windy, woven } from './look.js';
import { fir, heap, all } from './trees.js';
import { Cloth } from './cloth.js';
let G = null,
  flag = null;
const AT = [
  [-5.2, -3.9, 1.15, 1],
  [-6.1, -2.1, 0.85, 4],
  [-3.9, -5.4, 0.95, 4],
  [4.4, -4.9, 1.2, 1],
  [5.7, -3.2, 0.9, 4],
];
function make(deck) {
  G = new T.Group();
  const tree = windy(snowy(madeOf(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: T.DoubleSide }), 0.7), '.45')),
    snow = madeOf(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
  for (const [x, z, k, s] of AT) {
    const o = new T.Mesh(fir(s, 6, 24), tree);
    o.position.set(x, -0.06, z);
    o.rotation.y = x * 3;
    o.scale.setScalar(k);
    o.castShadow = o.receiveShadow = true;
    const h = new T.Mesh(heap(0, 0, 0, 0.75 * k, 0.22 * k, s), snow);
    h.position.set(x, 0, z);
    h.receiveShadow = true;
    G.add(o, h);
  }
  const X = 6.2,
    Z = -1.4,
    pole = new T.Mesh(new T.CylinderGeometry(0.045, 0.06, 3.6, 10).translate(0, 1.8, 0), new T.MeshStandardMaterial({ color: '#c9d2d9', roughness: 0.4, metalness: 0.4 })),
    ball = new T.Mesh(new T.SphereGeometry(0.075, 14, 10).translate(0, 3.63, 0), new T.MeshStandardMaterial({ color: '#ffc53a', roughness: 0.4 })),
    foot = new T.Mesh(heap(0, 0, 0, 0.4, 0.2, 7), snow);
  pole.position.set(X, 0, Z);
  ball.position.copy(pole.position);
  foot.position.copy(pole.position);
  pole.castShadow = ball.castShadow = true;
  flag = new Cloth(
    10,
    6,
    woven(new T.MeshStandardMaterial({ color: '#d8321e', roughness: 0.8, side: T.DoubleSide }), '52.'),
    (i, j, v) => v.set(X + 0.05 + i * 0.15, 3.45 - j * 0.15, Z + 0.02 * i),
    i => i === 0,
  );
  flag.air = 2.1;
  G.add(pole, ball, foot, flag.m);
  deck.add(G);
}
export function grove(on, deck, t, dt) {
  if (!real) return;
  if (on && !G) make(deck);
  if (!G) return;
  G.visible = on;
  if (on) flag.tick(dt, t);
}
