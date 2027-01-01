// The soft dark patch right under whoever stands on the snow. Sun shadows fall away to the side, so without it penguins seem to float,
// most of all in the shade and in a storm. One draw for all of them. It fades as somebody leaves the ground.
import * as T from 'three';
import { scene, standAt, over, norm } from './world.js';
const N = 40,
  o = new T.InstancedMesh(
    new T.CircleGeometry(1, 16),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -8,
      vertexShader: 'varying vec2 p;varying float a;void main(){p=position.xy;a=instanceColor.r;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec2 p;varying float a;void main(){float r=length(p);gl_FragColor=vec4(.09,.12,.27,a*pow(max(0.,1.-r),1.35));\n#include <colorspace_fragment>\n}',
    }),
    N,
  ),
  M = new T.Matrix4(),
  Q = new T.Quaternion(),
  P = new T.Vector3(),
  S = new T.Vector3(),
  UP = new T.Vector3(),
  Z = new T.Vector3(0, 0, 1),
  c = new T.Color();
o.frustumCulled = false;
o.renderOrder = 1.5; // on the snow, under everything see-through
o.setColorAt(0, c);
scene.add(o);
const put = (i, x, z, y, r, k) => {
  const g = standAt(x, z),
    a = k * Math.max(0, 1 - Math.max(0, y - g) / 0.9);
  if (a < 0.02) return i;
  over.f?.(x, z) ? UP.set(0, 1, 0) : norm(x, z, UP);
  M.compose(P.set(x, g + 0.012, z), Q.setFromUnitVectors(Z, UP), S.set(r, r, 1));
  o.setMatrixAt(i, M);
  o.setColorAt(i, c.setRGB(a, a, a));
  return i + 1;
};
export function tick(on, folk, things) {
  let n = 0;
  if (on) {
    for (const b of folk) {
      if (b.k.hidden || n > N - 3) continue;
      if (b.rag) for (const p of b.rag.P.slice(0, 3)) n = put(n, p.x, p.z, p.y - 0.3, 0.5, 0.42);
      else n = put(n, b.k.p.g.position.x, b.k.p.g.position.z, b.k.p.g.position.y, b.k.lie > 0.5 ? 0.72 : 0.6, 0.72);
    }
    for (const p of things) if (n < N && !p.dead && p.m.visible) n = put(n, p.m.position.x, p.m.position.z, p.m.position.y - (p.kind === 'ball' ? 0 : 0), (p.r || 0.4) * 1.45, 0.55);
  }
  o.count = n;
  o.visible = n > 0;
  o.instanceMatrix.needsUpdate = o.instanceColor.needsUpdate = true;
}
