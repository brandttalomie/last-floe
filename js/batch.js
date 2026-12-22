// Draws many copies of the same shape in one go. Things on the ice are light "stand-ins" that only hold
// a position; once a frame they are gathered into one draw per shape and material.
import * as T from 'three';
export const quality = { near: true, mirror: true };          // near: full detail (close-ups). mirror: reflections in the ice
const all = new Set(), pools = new Map(); let home = null;
export const setHome = g => { home = g; };
// geo is a geometry, or { hi, lo }. o: cast, receive, mirror, order
export function stand(geo, mat, o = {}) { const x = new T.Object3D(); x.geo = geo; x.mat = mat; x.o = o; return x; }
export const track3 = root => { all.add(root); return root; };
export const drop3 = root => all.delete(root);
function pool(geo, mat, o, mir) {
  const k = geo.id + '.' + mat.id + (mir ? 'm' : ''); let p = pools.get(k); if (p) return p;
  p = new T.InstancedMesh(geo, mat, 32); p.count = 0; p.frustumCulled = false; p.instanceMatrix.setUsage(T.DynamicDrawUsage);
  p.castShadow = !mir && !!o.cast; p.receiveShadow = !mir && !!o.receive; p.renderOrder = o.order || 0; if (mir) p.scale.y = -1; home.add(p); pools.set(k, p); return p;
}
function put(x, mirror) {
  if (!x.visible) return;
  if (x.geo) {
    const g = x.geo.hi ? (quality.near ? x.geo.hi : x.geo.lo) : x.geo, p = pool(g, x.mat, x.o, false); if (p.count < 32) p.setMatrixAt(p.count++, x.matrixWorld);
    if (mirror && x.o.mirror) { const m = pool(g, x.mat, x.o, true); if (m.count < 32) m.setMatrixAt(m.count++, x.matrixWorld); }
  }
  for (const c of x.children) put(c, mirror);
}
export function gather() {
  for (const p of pools.values()) p.count = 0;
  for (const r of all) { if (!r.visible) continue; r.updateMatrixWorld(true); put(r, quality.mirror && r.mirror !== false && r.position.y > -.05); }
  for (const p of pools.values()) { p.visible = p.count > 0; if (p.count) p.instanceMatrix.needsUpdate = true; }
}
