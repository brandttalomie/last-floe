// Shadows, baked where nothing moves. Every second picture everything that throws a shadow was drawn over again from the sun: some 220
// draws, of which the cabin, the trees, the rocks and whatever lies still were the greater part, and came out the same every time. Now what
// has kept still for a while is drawn once and kept. Each time after that the kept picture is copied, and only what moves is drawn on top.
// Nobody has to say what moves: whatever changes place, shape or number is noticed, and goes back among the moving things.
import * as T from 'three';
const REST = 24, // shadow pictures it has to lie still
  seen = new Map(); // mesh -> how it was, and for how long
let kept = null, // the picture with only the still things in it
  good = false,
  sunWas = '',
  round = 0;
export const count = { still: 0, moving: 0, made: 0 };
export function forget() {
  good = false;
}
const E = new Float64Array(8);
function mark(o) {
  const m = o.matrixWorld.elements,
    p = o.geometry.attributes.position;
  E[0] = m[12];
  E[1] = m[13];
  E[2] = m[14];
  E[3] = m[0] + 3 * m[1] + 7 * m[2];
  E[4] = m[5] + 3 * m[6] + 7 * m[4];
  E[5] = m[10] + 3 * m[8] + 7 * m[9];
  E[6] = (p.version ?? p.data?.version ?? 0) + (o.isInstancedMesh ? o.instanceMatrix.version * 1e4 + o.count * 7 : 0);
  E[7] = o.geometry.id * 8 + (o.castShadow ? 1 : 0);
}
export function bake(R, sun) {
  const draw = R.shadowMap.render.bind(R.shadowMap),
    wipe = R.clear,
    gl = R.getContext(),
    fb = t => R.properties.get(t).__webglFramebuffer;
  const copy = (a, b) => {
    const n = sun.shadow.mapSize;
    R.state.bindFramebuffer(gl.READ_FRAMEBUFFER, fb(a));
    R.state.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fb(b));
    gl.blitFramebuffer(0, 0, n.x, n.y, 0, 0, n.x, n.y, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST);
    R.state.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
  };
  const still = [],
    moving = [];
  bake.on = true;
  R.shadowMap.render = (lights, scene, cam) => {
    const S = R.shadowMap;
    if (!bake.on || !lights.length || (!S.autoUpdate && !S.needsUpdate)) return draw(lights, scene, cam);
    round++;
    still.length = moving.length = 0;
    const p = sun.position,
      q = sun.target.position,
      now = [p.x, p.y, p.z, q.x, q.y, q.z, sun.shadow.mapSize.x].map(v => v.toFixed(3)).join();
    if (now !== sunWas) (sunWas = now), (good = false);
    const visit = (o, hidden) => {
      if (!o.visible) hidden = true;
      if (o.isMesh && o.castShadow && !hidden && o.layers.test(cam.layers)) {
        let s = seen.get(o);
        if (!s) seen.set(o, (s = { v: new Float64Array(8), n: 0, kept: false, at: round }));
        mark(o);
        let same = s.at >= round - 1;
        for (let i = 0; i < 8; i++) if (s.v[i] !== E[i]) (same = false), (s.v[i] = E[i]);
        if (o.isSkinnedMesh) same = false; // its bones move while it stays where it is
        s.n = same ? s.n + 1 : 0;
        s.at = round;
        if (!same && s.kept) (s.kept = false), (good = false);
        (s.kept || s.n > REST ? still : moving).push(o);
      }
      for (const c of o.children) visit(c, hidden);
    };
    visit(scene, false);
    // something kept is gone
    for (const [o, s] of seen) if (s.at < round) (s.kept && (good = false)), seen.delete(o);
    // newly still things are taken in together, now and then, so that one crate coming to rest does not cost a whole new picture each time
    let fresh = 0;
    for (const o of still) if (!seen.get(o).kept) fresh++;
    const redo = !good || (fresh && round % 30 === 0);
    if (redo) for (const o of still) seen.get(o).kept = true;
    else for (let i = still.length - 1; i >= 0; i--) if (!seen.get(still[i]).kept) moving.push(still.splice(i, 1)[0]);
    count.still = still.length;
    count.moving = moving.length;
    if (still.length < 8) return draw(lights, scene, cam); // not worth it yet
    if (redo) {
      count.made++;
      for (const o of moving) o.castShadow = false;
      draw(lights, scene, cam);
      for (const o of moving) o.castShadow = true;
      const m = sun.shadow.map;
      if (!kept || kept.width !== m.width) {
        kept?.dispose();
        kept = new T.WebGLRenderTarget(m.width, m.height, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
        const was = R.getRenderTarget();
        R.setRenderTarget(kept);
        R.setRenderTarget(was);
      }
      copy(m, kept);
      good = true;
      S.needsUpdate = true;
    }
    for (const o of still) o.castShadow = false;
    R.clear = () => {
      copy(kept, sun.shadow.map);
      R.state.bindFramebuffer(gl.FRAMEBUFFER, fb(sun.shadow.map));
    };
    draw(lights, scene, cam);
    R.clear = wipe;
    for (const o of still) o.castShadow = true;
  };
}
