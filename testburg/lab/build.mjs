// The Jolt phone test, built into lab/out, which is not kept in the repo. node lab/build.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { build } from 'esbuild';
const here = path.dirname(fileURLToPath(import.meta.url)),
  out = path.join(here, 'out'),
  jolt = path.join(here, '../node_modules/jolt-physics/dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
await build({ entryPoints: [path.join(here, 'lab.js')], outfile: path.join(out, 'lab.js'), bundle: true, format: 'esm', minify: true, external: ['./jolt.js', './jolt-plain.js'] });
for (const [a, b] of [['jolt-physics.wasm.js', 'jolt.js'], ['jolt-physics.wasm.wasm', 'jolt.wasm'], ['jolt-physics.js', 'jolt-plain.js']]) fs.copyFileSync(path.join(jolt, a), path.join(out, b));
fs.copyFileSync(path.join(here, 'index.html'), path.join(out, 'index.html'));
console.log(fs.readdirSync(out).map(f => `${f} ${Math.round(fs.statSync(path.join(out, f)).size / 1024)} KB`).join(', '));
