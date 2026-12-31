// Runs inside the page. How big a blast looks and how much see-through drawing it takes, the old way against the lean one
export const BLAST = async () => {
  const T = testburg,
    V = new T.T.Vector3(),
    N = 100,
    M = 160,
    was = T.F.lean,
    fresh = [];
  // shots first, while nothing has been fired yet: is anything still being put together?
  const sharp = T.R.getPixelRatio(),
    render = T.R.render;
  T.R.setPixelRatio(0.1); // only what gets drawn matters here, not how it looks
  for (const g of Object.keys(T.W)) {
    T.reset();
    const n = T.R.info.programs.length,
      had = new Set(T.R.info.programs.map(q => q.cacheKey));
    T.shoot(g, T.birds[1].x, 0.7, T.birds[1].z);
    for (let i = 0; i < 90; i++) T.tick(1 / 60), i % 3 || T.step(0.0001, 1);
    if (T.R.info.programs.length > n) fresh.push(g + ': ' + T.R.info.programs.filter(q => !had.has(q.cacheKey)).map(q => q.name + ' ' + q.cacheKey.slice(-150)).join(' / '));
  }
  T.R.setPixelRatio(sharp);
  T.R.render = () => {}; // from here on it is counted, not drawn
  let P;
  T.scene.traverse(o => o.geometry?.attributes.o0 && (P = o)); // the puffs: cut out along their edge since 23
  T.set('punch', false); // this part is about the old, full blast and what `lean` makes of it
  const G = P.geometry.attributes;
  const one = (lean, x, z) => {
    T.set('lean', lean);
    T.reset();
    for (let i = 0; i < 160; i++) T.tick(1 / 60);
    T.birds.forEach(b => ((b.x = b.k.x = -9), (b.z = b.k.z = b.i - 6)));
    T.step(0.0001, 1);
    T.boom(x, 0.3, z);
    let size = 0,
      most = 0;
    for (let j = 1; j <= 45; j++) {
      T.tick(1 / 60);
      if (![6, 14, 25, 45].includes(j)) continue;
      T.step(0.0001, 1);
      const seen = new Uint8Array(N * M),
        p5 = T.cam.projectionMatrix.elements[5],
        w = M * T.cam.aspect;
      let lay = 0;
      for (let i = 0; i < G.k.count; i++) {
        const kd = G.q.getX(i),
          ag = G.q.getZ(i);
        if (!(G.k.getY(i) > 0.12) || kd < 0.5 || kd > 2.5) continue;
        V.fromBufferAttribute(G.at, i).applyMatrix4(T.cam.matrixWorldInverse);
        const d = -V.z;
        if (d < 1) continue;
        V.applyMatrix4(T.cam.projectionMatrix);
        const r = kd > 1.5 ? 0.78 - 0.62 * ag * ag : 0.76 - 0.5 * ag ** 3,
          full = (G.k.getX(i) * 0.75 * p5 * M) / d / 2,
          h = full * r,
          cx = (V.x / 2 + 0.5) * w,
          cy = (V.y / 2 + 0.5) * M;
        lay += (2 * full * (lean ? Math.min(1, r + 0.5) : 1)) ** 2 / (w * M);
        for (let y = Math.max(0, Math.ceil(cy - h)); y < Math.min(M, cy + h); y++) for (let q = 0; q < N; q++) if ((((q + 0.5) / N) * w - cx) ** 2 + (y - cy) ** 2 < h * h) seen[y * N + q] = 1;
      }
      size += seen.reduce((a, b) => a + b, 0);
      most = Math.max(most, lay);
    }
    return [size, most];
  };
  const s = { a: 0, b: 0, la: 0, lb: 0, far: 0 },
    lens = T.F.lens;
  // the old smoke against the lean one through the first camera, which stood right in it. Then the lean one through the long lens
  const settle = on => (T.set('lens', on), T.step(1 / 60, 90)); // the camera takes a moment to walk there
  settle(false);
  for (const [x, z] of [[1, 0], [1, 2], [0, 3.5]])
    for (let k = 0; k < 4; k++) {
      const o = one(false, x, z),
        l = one(true, x, z);
      s.a += o[0];
      s.b += l[0];
      if (z > 3) (s.la += o[1] / 4), (s.lb += l[1] / 4);
    }
  settle(true);
  for (let k = 0; k < 4; k++) s.far += one(true, 0, 3.5)[1] / 4;
  settle(lens);
  T.R.render = render;
  T.set('lean', was);
  T.set('punch', true);
  T.reset();
  return { size: s.b / s.a, layers: s.lb, old: s.la, far: s.far, fresh };
};
