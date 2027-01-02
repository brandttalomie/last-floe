// Getting ready behind the loading screen: waiting for files, and having every shader put together before it is needed. Which files, and what
// else has to have happened once, is for main.js to say (warm, warmIn, warmDeep and start).
import * as T from 'three';
import { scene, cam } from './world.js';
import { paint } from './game/brawl-kit.js';
import { R } from './picture.js';
// done(0 to 1) as they come in. One that fails does not hold up the rest
export function files(L, done) {
  let n = 0;
  return Promise.all(L.map(j => Promise.resolve(j).catch(() => {}).then(() => done(++n / L.length))));
}
// everything in the town, and these besides
export async function shaders(extra) {
  scene.add(...extra);
  try {
    if (R.extensions.has('KHR_parallel_shader_compile')) await Promise.race([R.compileAsync(scene, cam), new Promise(f => setTimeout(f, 6000))]);
    else R.compile(scene, cam);
  } catch {}
  scene.remove(...extra);
}
// Small balls in the middle of the town, one for each way a thing can be drawn. They stay until gone()
export function samples(mats, heapsOnly = []) {
  // everything a penguin can be made of, drawn many at a time: otherwise it is luck what comes by in here
  const list = [...mats, ...heapsOnly].map(m => {
    const o = new T.InstancedMesh(paint(new T.SphereGeometry(0.1, 8, 6), '#ffffff'), m, 1);
    o.setMatrixAt(0, new T.Matrix4());
    o.position.set(0, 1, 0);
    o.castShadow = true;
    o.frustumCulled = false;
    scene.add(o);
    return o;
  });
  // and one at a time: somebody who is the only one to wear a thing has it drawn by itself, and that is another shader
  for (const m of mats) {
    const o = new T.Mesh(paint(new T.SphereGeometry(0.1, 8, 6), '#ffffff'), m);
    o.position.set(0, 1, 0);
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    scene.add(o);
    list.push(o);
  }
  // and every kind of shadow. three.js only makes a new one when it goes from a heap to a loose thing or back, so they take turns
  for (const [heap, thin] of [[1, 0], [0, 1], [1, 1], [0, 0]]) {
    const g1 = new T.SphereGeometry(0.1, 8, 6).translate(0, 1, 0),
      m = new T.MeshBasicMaterial({ side: thin ? T.DoubleSide : T.FrontSide }),
      o = heap ? new T.InstancedMesh(g1, m, 1) : new T.Mesh(g1, m);
    if (heap) o.setMatrixAt(0, new T.Matrix4());
    o.castShadow = true;
    o.frustumCulled = false;
    o.once = m;
    scene.add(o);
    list.push(o);
  }
  list.gone = () => list.forEach(o => (scene.remove(o), o.geometry.dispose(), o.dispose?.(), o.once?.dispose()));
  return list;
}
