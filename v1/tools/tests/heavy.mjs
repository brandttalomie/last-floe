// The physics engine through eighty matches on changing maps, once tidied up in between and once not: it must come back every time.
//   BUILD=/dir/with/node_modules node --experimental-default-type=module tools/tests/heavy.mjs
import fs from 'fs';
import os from 'os';
import path from 'path';
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import * as S from '../../js/brawl-sim.js';
const need = createRequire(path.resolve(process.env.BUILD || '.') + '/x.js'),
  root = new URL('../../', import.meta.url).pathname,
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'heavy'));
for (const f of ['jolt.js', 'jolt.wasm']) fs.copyFileSync(root + f, path.join(dir, f));
globalThis.document = { baseURI: pathToFileURL(dir + '/').href };
await need('esbuild').build({
  entryPoints: [root + 'js/heavy.js'], bundle: true, format: 'esm', outfile: dir + '/h.mjs', logLevel: 'error', nodePaths: [path.resolve(process.env.BUILD || '.') + '/node_modules'],
  plugins: [{ name: 'f', setup: b => b.onLoad({ filter: /frail\.js$/ }, () => ({ contents: 'export const lite = false' })) }],
});
const H = await import(pathToFileURL(dir + '/h.mjs').href);
await H.load();
const rn = () => Math.random() - 0.5, maps = ['valley', 'village', 'harbor', 'station'];
let bad = H.state === 'ready' ? 0 : 1;
for (const tidy of [true, false]) {
  let bits = [];
  for (let m = 0; m < 80; m++) {
    const s = S.makeBrawl({ mode: 'games', map: maps[m % 4], humans: [0], rnd: Math.random });
    if (tidy) bits.forEach(H.drop);
    bits = [];
    H.ground('g' + tidy + m, { flat: true, sea: -0.42, wet: () => false });
    H.stand('g' + tidy + m, s.wall.filter(w => w.hu).map(w => [w.x, 1.5, w.z, [w.hu, 1.6, w.hw], w.a || 0]));
    for (let i = 0; i < 200; i++) {
      if (Math.random() < 0.4 && bits.length < 60) {
        const w = s.wall[(Math.random() * s.wall.length) | 0],
          b = H.add({ x: w.x + rn() * 3, y: 1 + rn(), z: i % 50 ? w.z + rn() * 3 : NaN, half: [0.17, 0.13, 0.16], kg: 5, v: [rn() * 9, rn() * 9, rn() * 9] });
        if (b) bits.push(b);
      }
      H.step(1 / 60, Array.from({ length: 12 }, () => [rn() * 50, 0, rn() * 50]));
    }
  }
  const ok = H.running();
  bad += !ok;
  console.log(ok ? 'ok  ' : 'FAIL', tidy ? 'eighty matches, tidied up in between' : 'eighty matches with everything left lying about');
}
process.exit(bad ? 1 : 0);
