// How the diggable snow is drawn: the 64 x 64 heights the physics uses, drawn twice as fine with a smooth curve through the same
// points, in Testburg's own snow shader. Dug and piled snow is rougher and denser, and hollows are shaded.
import * as T from 'three';
import { hAt } from '../src/world.js';
import { groundM } from '../src/town.js';
import { N, SPAN, DX } from './snow.mjs';
export const M = 2 * N - 1;
const STEP = DX / 2,
  E = SPAN / 2,
  { min, max } = Math;
const swap = (s, a, b) => {
  if (!s.includes(a)) throw new Error('surface.mjs: the ground in town.js has changed, look for "' + a.slice(0, 40) + '"');
  return s.replace(a, b);
};
const town = groundM.onBeforeCompile;
groundM.onBeforeCompile = (s, R) => {
  town(s, R);
  s.vertexShader = swap(s.vertexShader, 'attribute float sh;', 'attribute float sh; attribute vec2 wk; varying vec2 vWk;');
  s.vertexShader = swap(s.vertexShader, 'vSh = sh;', 'vSh = -99.; vWk = wk;'); // -99: no shore anywhere near
  let f = swap(s.fragmentShader, 'varying float vSh;', 'varying float vSh; varying vec2 vWk;');
  // footprints do not show through snow that has been dug away or piled on top
  f = swap(f, 'inside *= 1. - .92 * pond;', 'inside *= 1. - .92 * pond; inside *= 1. - max(smoothstep(.05, .16, -vWk.x), smoothstep(.04, .14, vWk.x));');
  s.fragmentShader = swap(
    f,
    '#include <color_fragment>',
    `#include <color_fragment>
    if (uF1.z > 0.) {
      float dug = smoothstep(.03, .2, -vWk.x), heap = smoothstep(.03, .22, vWk.x), wkd = max(dug, heap) * uF1.z, nr = smoothstep(22., 6., length(vViewPosition) - uLn.x);
      vec2 wq = vWp.xz + vWp.y * vec2(.7, .45); vec4 l1 = texture2D(uWarp, wq * .62), l2 = texture2D(uWarp, wq.yx * 1.55 + .3);
      gSl += ((l1.xy - .5) * 1.15 + (l2.xy - .5) * .75 * nr) * wkd;
      diffuseColor.rgb *= 1. + ((l1.b - .47) * .42 + (l2.b - .47) * .3 * nr) * wkd;
      diffuseColor.rgb *= mix(vec3(1.), vec3(.80, .89, .97), dug * .75);
      diffuseColor.rgb *= 1. - vec3(.62, .5, .36) * vWk.y;
    } else diffuseColor.rgb *= mix(vec3(1.), vec3(.76, .85, .93), smoothstep(0., .3, abs(vWk.x)));`,
  );
};
const attr = (g, n, a, k) => g.setAttribute(n, new T.BufferAttribute(a, k).setUsage(T.DynamicDrawUsage));
export class Surface {
  constructor(snow) {
    this.snow = snow;
    const n = M * M,
      g = (this.g = new T.BufferGeometry()),
      I = new Uint32Array((M - 1) * (M - 1) * 6);
    this.p = new Float32Array(n * 3);
    this.nn = new Float32Array(n * 3);
    this.wk = new Float32Array(n * 2);
    this.h = new Float32Array(n);
    this.d = new Float32Array(n);
    this.a = new Float32Array(n);
    this.row = new Float32Array(N * M);
    this.lo = new Float32Array(N * N);
    this.ao = new Float32Array(N * N);
    for (let z = 0, k = 0; z < M - 1; z++)
      for (let x = 0; x < M - 1; x++) {
        const a = z * M + x;
        I.set([a, a + M, a + 1, a + 1, a + M, a + M + 1], k);
        k += 6;
      }
    for (let z = 0; z < M; z++) for (let x = 0; x < M; x++) this.p.set([x * STEP - E, 0, z * STEP - E], (z * M + x) * 3);
    g.setIndex(new T.BufferAttribute(I, 1));
    attr(g, 'position', this.p, 3);
    attr(g, 'normal', this.nn, 3);
    attr(g, 'wk', this.wk, 2);
    g.boundingSphere = new T.Sphere(new T.Vector3(0, 0.5, 0), SPAN);
    this.mesh = new T.Mesh(g, groundM);
    this.mesh.receiveShadow = this.mesh.castShadow = true;
    this.triangles = I.length / 3;
  }
  // twice as fine, through the same points. curve: a smooth line (Catmull-Rom), otherwise straight between points
  finer(src, out, curve) {
    const mid = (a, b, c, d) => (curve ? max(min(b, c) - 0.03, min(max(b, c) + 0.03, (9 * (b + c) - a - d) / 16)) : (b + c) / 2),
      { row } = this;
    for (let z = 0; z < N; z++)
      for (let x = 0; x < N; x++) {
        const i = z * N + x;
        row[z * M + 2 * x] = src[i];
        if (x < N - 1) row[z * M + 2 * x + 1] = mid(src[i - (x > 0)], src[i], src[i + 1], src[i + 1 + (x < N - 2)]);
      }
    for (let z = 0; z < N; z++)
      for (let x = 0; x < M; x++) {
        const i = z * M + x;
        out[2 * z * M + x] = row[i];
        if (z < N - 1) out[(2 * z + 1) * M + x] = mid(row[i - (z > 0) * M], row[i], row[i + M], row[i + M + (z < N - 2) * M]);
      }
  }
  update() {
    const { h, base } = this.snow,
      { p, nn, wk, lo, ao } = this,
      fine = this.h;
    for (let i = 0; i < h.length; i++) lo[i] = h[i] - base[i];
    // lower than what lies round about: less sky reaches it
    for (let z = 0; z < N; z++)
      for (let x = 0; x < N; x++) {
        let s = 0;
        for (const [a, b] of [[2, 0], [-2, 0], [0, 2], [0, -2], [3, 3], [-3, 3], [3, -3], [-3, -3]]) s += max(-0.05, h[max(0, min(N - 1, z + b)) * N + max(0, min(N - 1, x + a))] - h[z * N + x]);
        ao[z * N + x] = max(0, min(0.75, (s / 8 - 0.012) * 3.2));
      }
    this.finer(h, fine, true);
    this.finer(lo, this.d, false);
    this.finer(ao, this.a, false);
    for (let z = 0; z < M; z++)
      for (let x = 0; x < M; x++) {
        const i = z * M + x,
          edge = !x || !z || x === M - 1 || z === M - 1,
          X = p[i * 3],
          Z = p[i * 3 + 2];
        p[i * 3 + 1] = fine[i];
        const dx = edge ? hAt(X - STEP, Z) - hAt(X + STEP, Z) : fine[i - 1] - fine[i + 1],
          dz = edge ? hAt(X, Z - STEP) - hAt(X, Z + STEP) : fine[i - M] - fine[i + M],
          l = 1 / Math.hypot(dx, 2 * STEP, dz);
        nn[i * 3] = dx * l;
        nn[i * 3 + 1] = 2 * STEP * l;
        nn[i * 3 + 2] = dz * l;
        wk[i * 2] = this.d[i];
        wk[i * 2 + 1] = this.a[i];
      }
    for (const n of ['position', 'normal', 'wk']) this.g.attributes[n].needsUpdate = true;
  }
}
// Everything beyond the plot: square rings that start exactly on its edge, close together near it and wide apart far away
export function beyond() {
  const Q = [],
    R = 44,
    P = [],
    Nn = [],
    I = [];
  for (let i = 0; i < M - 1; i++) Q.push([i * STEP - E, -E]);
  for (let i = 0; i < M - 1; i++) Q.push([E, i * STEP - E]);
  for (let i = 0; i < M - 1; i++) Q.push([E - i * STEP, E]);
  for (let i = 0; i < M - 1; i++) Q.push([-E, E - i * STEP]);
  const n = Q.length;
  for (let r = 0; r <= R; r++) {
    const f = 1 + 0.6 * (r / R) + 16 * (r / R) ** 2.6;
    for (const [a, b] of Q) {
      const x = a * f,
        z = b * f,
        l = r ? 0.12 : STEP,
        dx = hAt(x - l, z) - hAt(x + l, z),
        dz = hAt(x, z - l) - hAt(x, z + l),
        k = 1 / Math.hypot(dx, 2 * l, dz);
      P.push(x, hAt(x, z), z);
      Nn.push(dx * k, 2 * l * k, dz * k);
    }
  }
  for (let r = 0; r < R; r++)
    for (let i = 0; i < n; i++) {
      const a = r * n + i,
        b = r * n + ((i + 1) % n);
      I.push(a, b, a + n, b, b + n, a + n);
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(Nn, 3));
  g.setAttribute('wk', new T.BufferAttribute(new Float32Array((P.length / 3) * 2), 2));
  g.setIndex(I);
  const m = new T.Mesh(g, groundM);
  m.receiveShadow = true;
  m.frustumCulled = false;
  return m;
}
