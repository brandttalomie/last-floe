// What the game's files expect from js/world.js, and the pieces everything in Testburg shares: the scene, the shape of the
// ground, the marks left on it, and loose particles.
import * as T from 'three';
import { bump, U } from './look.js';
import { setHome } from './game/batch.js';
export const scene = new T.Scene(),
  deck = new T.Group(),
  cam = new T.PerspectiveCamera(48, 1, 0.05, 400);
scene.add(deck);
setHome(deck);
scene.fog = new T.Fog('#ffffff', 1, 2);
export const view = { dust: null };
export const snowM = new T.MeshStandardMaterial({ color: '#f1f7fc', roughness: 0.92 });
export const edgeAt = () => 99,
  ripple = () => {},
  spray = () => {},
  splash = () => {};
export const SEA = -0.38;
const sm = (a, b, x) => {
  x = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
export const shoreX = z => 8.2 + 0.9 * Math.sin(z * 0.45 + 1) + 0.5 * Math.sin(z * 1.1);
// The ground. Flat where penguins stand, drifts behind the town, and a shelf that drops away under the sea.
export function hAt(x, z) {
  const out = sm(6.5, 13, Math.hypot(x * 0.95 + 1, z)),
    d = x - shoreX(z);
  let y = out * (bump(x / 34, z / 34) - 0.42) * 3.4 + sm(12, 30, Math.hypot(x, z)) * 1.6;
  y = y * (1 - sm(-3.5, 0, d)) - sm(-0.6, 1.1, d) * 0.75 - sm(0.6, 9, d) * 2.4;
  return y;
}
export const norm = (x, z, v = new T.Vector3()) => v.set(hAt(x - 0.1, z) - hAt(x + 0.1, z), 0.2, hAt(x, z - 0.1) - hAt(x, z + 0.1)).normalize();
// ---- particles ----------------------------------------------------------------------------------------------------------
const NP = 1400,
  pp = new Float32Array(NP * 3),
  pc = new Float32Array(NP * 3),
  pa = new Float32Array(NP * 2),
  pv = Array.from({ length: NP }, () => null);
let pi = 0;
const pg = new T.BufferGeometry();
pg.setAttribute('position', new T.BufferAttribute(pp, 3));
pg.setAttribute('c', new T.BufferAttribute(pc, 3));
pg.setAttribute('k', new T.BufferAttribute(pa, 2));
export const uPt = { value: 600 };
const pts = new T.Points(
  pg,
  new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { s: uPt },
    vertexShader:
      'attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}',
    fragmentShader:
      'varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc*(1.08-.5*smoothstep(.0,.7,gl_PointCoord.y)),a*smoothstep(.5,.3,d));\n#include <colorspace_fragment>\n}',
  }),
);
pts.frustumCulled = false;
pts.renderOrder = 8;
scene.add(pts);
const SNOWC = new T.Color('#eef6ff');
export function puff(x, y, z, vx, vy, vz, size, life, col = SNOWC, g = 7, fade = 1) {
  const i = (pi = (pi + 1) % NP);
  pp.set([x, y, z], i * 3);
  pv[i] = [vx, vy, vz, life, life, g, size, fade];
  col.toArray(pc, i * 3);
}
export function puffs(dt, land) {
  for (let i = 0; i < NP; i++) {
    const v = pv[i];
    if (!v) continue;
    v[3] -= dt;
    const y = pp[i * 3 + 1];
    if (v[3] <= 0) {
      pv[i] = null;
      pa[i * 2 + 1] = 0;
      continue;
    }
    v[1] -= v[5] * dt;
    pp[i * 3] += v[0] * dt;
    pp[i * 3 + 1] += v[1] * dt;
    pp[i * 3 + 2] += v[2] * dt;
    if (v[5] > 4 && v[1] < 0 && y < hAt(pp[i * 3], pp[i * 3 + 2]) + 0.03) {
      land?.(pp[i * 3], pp[i * 3 + 2], v, pc, i);
      pv[i] = null;
      pa[i * 2 + 1] = 0;
      continue;
    }
    const u = v[3] / v[4];
    pa[i * 2] = v[6] * (v[5] < 2 ? 1.7 - 0.7 * u : 0.4 + 0.6 * u);
    pa[i * 2 + 1] = Math.min(1, u * 2.4) * v[7];
  }
  for (const n of ['position', 'c', 'k']) pg.attributes[n].needsUpdate = true;
}
// ---- marks on the ground: drawn once into a picture that lies over the town, so any number of them costs the same -----------
export const SPAN = 26; // metres of ground the pictures cover
const cam2 = new T.OrthographicCamera(-SPAN / 2, SPAN / 2, SPAN / 2, -SPAN / 2, -1, 1);
function sheet(size, blood) {
  const rt = new T.WebGLRenderTarget(size, size, { depthBuffer: false, generateMipmaps: false }),
    sc = new T.Scene(),
    n = 200,
    g = new T.InstancedBufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const A = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4),
    B = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4),
    D = new T.InstancedBufferAttribute(new Float32Array(n * 2), 2);
  g.setAttribute('a', A);
  g.setAttribute('b', B);
  g.setAttribute('d', D);
  const m = new T.ShaderMaterial({
    transparent: true,
    depthTest: false,
    side: T.DoubleSide,
    blending: T.CustomBlending,
    blendSrc: T.OneFactor,
    blendDst: T.OneMinusSrcAlphaFactor,
    uniforms: { w: U.uWarp },
    vertexShader:
      'attribute vec4 a,b;attribute vec2 d;varying vec2 p;varying vec4 c;varying vec2 e;void main(){p=position.xy;c=b;e=d;vec2 q=position.xy*vec2(a.z,a.z*d.y);float s=sin(a.w),k=cos(a.w);gl_Position=projectionMatrix*vec4(a.x+q.x*k-q.y*s,-(a.y+q.x*s+q.y*k),0.,1.);}',
    fragmentShader:
      'varying vec2 p;varying vec4 c;varying vec2 e;uniform sampler2D w;void main(){float r=length(p),n=texture2D(w,p*.17+e.x).b-.5,a=e.x<0.?smoothstep(1.,.25,r):smoothstep(.02,-.05,r-.72-n*1.5);a*=c.a;gl_FragColor=vec4(c.rgb*a,a);}',
  });
  const mesh = new T.Mesh(g, m);
  mesh.frustumCulled = false;
  sc.add(mesh);
  g.instanceCount = 0;
  let q = 0,
    wipe = true;
  return {
    t: rt.texture,
    // seed below 0: a soft round dent. Otherwise a ragged splat, a different one for each seed
    add(x, z, r, rot, col, a, seed = -1, long = 1) {
      if (q >= n) return;
      A.setXYZW(q, x, z, r, rot);
      B.setXYZW(q, col[0], col[1], col[2], a);
      D.setXY(q++, seed, long);
    },
    clear() {
      wipe = true;
    },
    draw(R) {
      if (!q && !wipe) return;
      g.instanceCount = q;
      A.needsUpdate = B.needsUpdate = D.needsUpdate = true;
      const ac = R.autoClear,
        old = R.getRenderTarget();
      R.autoClear = false;
      R.setRenderTarget(rt);
      if (wipe) {
        R.setClearColor(0, 0);
        R.clear();
      }
      if (q) R.render(sc, cam2);
      R.setRenderTarget(old);
      R.autoClear = ac;
      wipe = false;
      q = 0;
    },
  };
}
export const trails = sheet(1024),
  blood = sheet(1024);
