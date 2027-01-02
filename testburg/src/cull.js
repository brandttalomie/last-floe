// Nothing behind your back is drawn. Three.js leaves out a whole mesh when none of it can be in the picture, but that is no help for what is
// one mesh from here to the horizon (sea, peaks, the lab's snow), nor for the penguins: the game draws those many at a time, wherever they
// stand. So the large meshes are cut into pieces with a place of their own, and each penguin is looked at by itself.
import * as T from 'three';
import { hAt } from './world.js';
const { min, max, floor, ceil } = Math,
  F = new T.Frustum(),
  M = new T.Matrix4(),
  B = new T.Sphere(),
  P = new T.Vector3();
// The same points, drawn in pieces: cell(x, y, z) says which one a triangle belongs to. tall: how far up and down it may still grow later
// The mesh itself is left out of the picture from then on (layer 9), and whole(true) puts it back
export function pieces(mesh, index, cell, tall) {
  const p = mesh.geometry.attributes.position,
    of = new Map();
  for (let i = 0; i < index.count; i += 3) {
    const [a, b, c] = [0, 1, 2].map(k => index.getX(i + k)),
      q = cell((p.getX(a) + p.getX(b) + p.getX(c)) / 3, (p.getY(a) + p.getY(b) + p.getY(c)) / 3, (p.getZ(a) + p.getZ(b) + p.getZ(c)) / 3);
    of.has(q) || of.set(q, []);
    of.get(q).push(a, b, c);
  }
  const list = [...of.values()].map(I => {
    const g = new T.BufferGeometry();
    for (const n in mesh.geometry.attributes) g.setAttribute(n, mesh.geometry.attributes[n]);
    g.setIndex(I);
    const box = new T.Box3();
    for (const i of I) box.expandByPoint(P.fromBufferAttribute(p, i));
    if (tall) (box.min.y = min(box.min.y, tall[0])), (box.max.y = max(box.max.y, tall[1]));
    g.boundingBox = box;
    g.boundingSphere = box.getBoundingSphere(new T.Sphere());
    const o = new T.Mesh(g, mesh.material);
    o.castShadow = mesh.castShadow;
    o.receiveShadow = mesh.receiveShadow;
    o.renderOrder = mesh.renderOrder;
    o.raycast = () => {}; // the whole one is what a ray meets
    mesh.add(o);
    return o;
  });
  let now = null;
  const whole = v => {
    if (v === now) return;
    now = v;
    mesh.layers.set(v ? 0 : 9);
    for (const o of list) o.visible = !v;
  };
  whole(false);
  return { list, whole };
}
export const grid = (size, x0 = 0, y0 = 0) => (x, y) => floor((x - x0) / size) + 1000 * floor((y - y0) / size);
// Penguins: how they stand, and the end of their shadow. Only if neither can be in the picture is one left out of it
export const count = { in: 0, out: 0 };
export function look(cam, sun) {
  cam.updateMatrixWorld();
  F.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
  look.x = -sun.x / max(0.15, sun.y);
  look.z = -sun.z / max(0.15, sun.y);
  count.in = count.out = 0;
}
export function seen(k) {
  P.setFromMatrixPosition(k.p.torso.matrixWorld);
  const { x, y, z } = P,
    up = min(9, max(0, y - hAt(x, z)) + 1.3), // its head, above the snow
    n = ceil((up * Math.hypot(look.x, look.z)) / 2.2);
  let yes = F.intersectsSphere(B.set(P, 1.9));
  for (let i = 1; i <= n && !yes; i++) {
    const a = (up * i) / n;
    yes = F.intersectsSphere(B.set(P.set(x + look.x * a, y + 1.3 - a, z + look.z * a), 1.5));
  }
  yes ? count.in++ : count.out++;
  return yes;
}
