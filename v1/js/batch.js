// Draws many copies of the same shape in one go. Things on the ice are light "stand-ins" that only hold
// a position; once a frame they are gathered into one draw per shape and material.
import * as T from 'three';
import { story, real, corners, inkM } from './look.js';
export const quality = { near: true, mirror: true, ink: true }; // near: full detail (close-ups). mirror: reflections in the ice
const all = new Set(),
  pools = new Map();
let home = null;
export const setHome = g => {
  home = g;
};
export const getHome = () => home;
// geo is a geometry, or { hi, lo }. o: cast, receive, mirror, order
export function stand(geo, mat, o = {}) {
  const x = new T.Object3D();
  x.geo = geo;
  x.mat = mat;
  x.o = o;
  return x;
}
export const track3 = root => {
  all.add(root);
  return root;
};
export const drop3 = root => all.delete(root);
// Reflections are only glimpsed through the ice, so they are drawn with plain unlit colour.
const plain = new Map();
let lit = 0.76;
export function dim(k) {
  lit = k;
  for (const m of plain.values()) m.color.copy(m.src.color).multiplyScalar(k);
}
function dull(mat) {
  let m = plain.get(mat);
  if (!m) {
    m = new T.MeshBasicMaterial({ map: mat.map, vertexColors: mat.vertexColors, side: mat.side, transparent: mat.transparent, opacity: mat.opacity });
    m.src = mat;
    m.color.copy(mat.color).multiplyScalar(lit);
    plain.set(mat, m);
  }
  return m;
}
export const dulls = mats => mats.map(dull);
function pool(geo, mat, o, mir) {
  const k = geo.id + '.' + mat.id + (mir ? 'm' : '');
  let p = pools.get(k);
  if (p) return p;
  p = new T.InstancedMesh(geo, mir ? dull(mat) : mat, 64);
  p.count = 0;
  p.frustumCulled = false;
  p.instanceMatrix.setUsage(T.DynamicDrawUsage);
  p.castShadow = !mir && !!o.cast;
  p.take = !mir && !!o.receive;
  p.renderOrder = o.order || 0;
  if (mir) p.scale.y = -1;
  home.add(p);
  if (story && !real && !mir && o.cast && !mat.transparent && o.ink !== false && corners(geo)) {
    p.ink = new T.InstancedMesh(geo, inkM, 1);
    p.ink.instanceMatrix = p.instanceMatrix;
    p.ink.count = 0;
    p.ink.frustumCulled = false;
    p.ink.renderOrder = p.renderOrder;
    home.add(p.ink);
  }
  pools.set(k, p);
  return p;
}
function put(x, mirror) {
  if (!x.visible) return;
  if (x.geo) {
    const g = x.geo.hi ? (quality.near ? x.geo.hi : x.geo.lo) : x.geo,
      p = pool(g, x.mat, x.o, false);
    if (p.count < 64) p.setMatrixAt(p.count++, x.matrixWorld);
    if (mirror && x.o.mirror) {
      const m = pool(g, x.mat, x.o, true);
      if (m.count < 64) m.setMatrixAt(m.count++, x.matrixWorld);
    }
  }
  for (const c of x.children) put(c, mirror);
}
export const before = []; // what has to be done once everything stands where it will be drawn
export function gather() {
  for (const f of before) f();
  for (const p of pools.values()) p.count = 0;
  for (const r of all) {
    if (!r.visible) continue;
    r.updateMatrixWorld(true);
    put(r, quality.mirror && r.mirror !== false && !r.off && r.position.y > -0.05);
  }
  for (const p of pools.values()) {
    p.visible = p.count > 0;
    p.receiveShadow = p.take && quality.near;
    if (p.count) p.instanceMatrix.needsUpdate = true;
    if (p.ink) {
      p.ink.count = p.count;
      p.ink.visible = p.visible && quality.ink;
    }
  }
}
