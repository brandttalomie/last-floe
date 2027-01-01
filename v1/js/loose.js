// Bits that come off and lie about for a while: hats, planks, snow bricks. js/heavy.js gives them their weight. For show only.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { deck, puff, splash } from './world.js';
import * as Heavy from './heavy.js';
let L = [],
  K = null;
const r = () => Math.random() - 0.5;
function put(geo, mat, o, life) {
  const b = Heavy.add(o);
  if (!b) return null;
  while (L.length > 34) away(L.shift());
  const m = new T.Mesh(geo, mat);
  m.castShadow = m.receiveShadow = true;
  m.position.set(o.x, o.y, o.z);
  if (o.q) m.quaternion.copy(o.q);
  deck.add(m);
  const q = { m, b, t: 0, life };
  L.push(q);
  return q;
}
const away = q => {
  Heavy.drop(q.b);
  deck.remove(q.m);
};
export function clearLoose() {
  L.forEach(away);
  L = [];
}
// Off comes the hat. It is back on its head next time the penguin is put together
const V = new T.Vector3(),
  Q = new T.Quaternion(),
  S = new T.Vector3();
export function shed(k, vx, vy, vz) {
  const h = k.p.hat;
  if (!h?.visible || !h.geo || !Heavy.running() || k.hidden) return;
  k.p.g.updateMatrixWorld(true);
  h.matrixWorld.decompose(V, Q, S);
  // hats are drawn round the middle of the head: lift the body to where the hat is
  const g = h.geo.hi || h.geo;
  g.boundingBox || g.computeBoundingBox();
  const B = g.boundingBox,
    c = B.getCenter(new T.Vector3()),
    z = B.getSize(new T.Vector3()).multiply(S).multiplyScalar(0.5);
  const M = (g.mid ||= g.clone().translate(-c.x, -c.y, -c.z));
  V.copy(c).applyMatrix4(h.matrixWorld);
  const q = put(M, h.mat, { x: V.x, y: V.y, z: V.z, q: Q, half: [z.x * 0.72, z.y * 0.85, z.z * 0.72], kg: 0.8, bounce: 0.25, grip: 0.35, float: 4, v: [vx + r() * 2, vy, vz + r() * 2], w: [r() * 12, r() * 12, r() * 12] }, 8);
  if (!q) return;
  q.m.scale.copy(S);
  q.size = S.x;
  h.visible = false;
}
// A crate gives way
export function planks(x, y, z, n = 8, vx = 0, vy = 2, vz = 0) {
  K ||= [
    [new RoundedBoxGeometry(0.62, 0.05, 0.15, 1, 0.012), [0.31, 0.025, 0.075]],
    [new RoundedBoxGeometry(0.4, 0.05, 0.13, 1, 0.012), [0.2, 0.025, 0.065]],
    new T.MeshStandardMaterial({ color: '#a8713d', roughness: 0.8 }),
    new T.MeshStandardMaterial({ color: '#7a4a2a', roughness: 0.8 }),
  ];
  for (let i = 0; i < n; i++) {
    const [g, half] = K[i % 2];
    Q.setFromEuler(new T.Euler(r() * 6, r() * 6, r() * 6));
    put(g, K[2 + (i % 3 ? 0 : 1)], { x: x + r() * 0.6, y: y + r() * 0.5, z: z + r() * 0.6, q: Q, half, kg: 1.4, bounce: 0.2, float: 2.5, v: [vx + r() * 5, vy + Math.random() * 3.5, vz + r() * 5], w: [r() * 16, r() * 16, r() * 16] }, 5.5 + Math.random() * 2);
  }
}
export function looseTick(dt) {
  L = L.filter(q => {
    q.t += dt;
    const b = q.b;
    q.m.position.set(b.x, b.y, b.z);
    q.m.quaternion.copy(b.q);
    if (b.wet > 0 && !q.wet) (q.wet = 1), splash(b.x, b.z);
    if (b.jump > 2.5) puff(b.x, b.y, b.z, r(), 0.8, r(), 0.12, 0.4);
    const u = Math.min(1, (q.life - q.t) * 2.5);
    q.m.scale.setScalar(Math.max(0.01, u) * (q.size || 1));
    if (q.t < q.life && b.y > -30) return true;
    away(q);
    return false;
  });
}
