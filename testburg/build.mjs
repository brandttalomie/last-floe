// Builds site/ from src/ and the real game files in ../v1/js, so Testburg always shows today's penguins and guns.
import esbuild from 'esbuild';
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)),
  game = path.join(here, '../v1/js'),
  src = path.join(here, 'src');
const shared = {
  name: 'game-files',
  setup(b) {
    // the snow lab's files have a three.js of their own next to them. Two copies would not share the look
    b.onResolve({ filter: /^three($|\/)/ }, a => (a.pluginData === 'own' ? undefined : b.resolve(a.path, { resolveDir: here, kind: a.kind, pluginData: 'own' })));
    // src asks for ./game/penguin.js: that is the game's own file
    b.onResolve({ filter: /^\.\/game\// }, a => ({ path: path.join(game, a.path.slice(7)) }));
    // the game's files ask for ./look.js and ./world.js: here they get Testburg's
    b.onResolve({ filter: /^\.\/(look|world)\.js$/ }, a => (a.importer.startsWith(game) ? { path: path.join(src, a.path) } : undefined));
    b.onLoad({ filter: /assets\.js$/ }, async a => {
      const s = await fs.promises.readFile(a.path, 'utf8'),
        t = s.replace(/small = typeof matchMedia[^;]*;/, 'small = true;');
      if (t === s) throw new Error('v1/js/assets.js changed: Testburg could not pick the small pictures');
      return { contents: t, loader: 'js' };
    });
  },
};
const r = await esbuild.build({
  absWorkingDir: here,
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'esm',
  target: ['safari16', 'chrome100'],
  minifyWhitespace: true,
  minifyIdentifiers: true, // short names: nothing changes but the size
  minifySyntax: true,
  legalComments: 'eof',
  nodePaths: [path.join(here, 'node_modules')],
  plugins: [shared],
  external: ['./jolt.js'], // the physics engine stays a file of its own, fetched once the town is up
  metafile: true,
  outfile: 'site/testburg.js',
});
for (const f of ['font/archivo.woff2', 'font/bagel.woff2', 'tex/ice_c2_s.webp', 'tex/ice_d_s.webp', 'tex/ice_n_s.webp', 'tex/skin_c.webp', 'tex/skin_n_s.webp', 'tex/dance0.webp', 'tex/dance2.webp', 'tex/beast0.webp', 'tex/beast1.webp', 'tex/beast2.webp']) {
  fs.mkdirSync(path.dirname(path.join(here, 'site', f)), { recursive: true });
  fs.copyFileSync(path.join(here, '../v1', f), path.join(here, 'site', f));
}
for (const [a, b] of [['jolt-physics.wasm.js', 'jolt.js'], ['jolt-physics.wasm.wasm', 'jolt.wasm']]) fs.copyFileSync(path.join(here, 'node_modules/jolt-physics/dist', a), path.join(here, 'site', b));
fs.copyFileSync(path.join(src, 'door.js'), path.join(here, 'site/door.js')); // on its own, so it runs before anything else
// the snow park is SnowLab, built from the same source, light and penguins as the town
execFileSync(process.execPath, [path.join(here, 'snowlab/build.mjs'), path.join(here, 'site/snow-park.html')], { stdio: ['ignore', 'ignore', 'inherit'] });
console.log(`Built site/testburg.js, ${Math.round(Object.values(r.metafile.outputs)[0].bytes / 1024)} KB`);
