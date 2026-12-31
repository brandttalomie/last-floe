// One HTML file that works offline. The look is not copied here: light, sky, weather, lens, trees and penguins come straight from
// Testburg (../src) and the game (../../v1/js), so SnowLab always shows today's. Only the ground is its own.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
const root = path.dirname(fileURLToPath(import.meta.url)),
  game = path.resolve(root, '../../v1/js'),
  src = path.resolve(root, '../src'),
  b64 = f => fs.readFileSync(f).toString('base64');
const textures = Object.fromEntries(['skin_c.webp', 'skin_n_s.webp', 'ice_n_s.webp', 'ice_d_s.webp', 'ice_c2_s.webp'].map(n => [n, 'data:image/webp;base64,' + b64(path.resolve(game, '../tex', n))]));
// If one of Testburg's files changes under SnowLab, say so while building, not with a picture that is quietly wrong
const cut = (s, a, b, from) => {
  const i = s.indexOf(a),
    j = i < 0 ? -1 : s.indexOf(b, i + a.length);
  if (j < 0) throw new Error(`${from} has changed: SnowLab could not find "${a}"`);
  return [i, j];
};
function world(s) {
  const [i, j] = cut(s, 'export function hAt(x, z) {', '\n}\n', 'world.js');
  return `import { ground } from ${JSON.stringify(path.join(root, 'field.mjs'))};\n` + s.slice(0, i) + 'export const hAt = (x, z) => ground(x, z);' + s.slice(j + 2);
}
// From the town: its materials, its snow shader, its trees, and how it makes a barrel. Not its sea, cabin or streets.
function town(s) {
  const part = (a, b) => s.slice(...cut(s, a, b, 'town.js')),
    ground = part('// ---- ground', '// ---- sea').replace(/const o = new T\.Mesh\(g, m\);\s*o\.receiveShadow = true;\s*(?:o\.renderOrder = 1;[^\n]*\s*)?scene\.add\(o\);\s*\}\s*$/, 'groundM = m;\n}\n');
  // the barrel lives with the things that break
  const props = fs.readFileSync(path.join(src, 'props.js'), 'utf8'),
    barrel = props.slice(...cut(props, 'const barrelG =', '\n};', 'props.js')) + '\n};';
  if (!ground.includes('groundM = m')) throw new Error('town.js has changed: SnowLab could not take the ground');
  return [s.slice(0, s.indexOf('// ---- ground')), 'export let groundM;', ground, part('// ---- trees', 'for (const [x, z, k] of ['), barrel, part('export const air =', '\nexport { all, rb'), 'export { PINE, barrelG, all, rb, up, ob, add, paint };'].join('\n');
}
const plugin = {
  name: 'testburg-look',
  setup(b) {
    // one copy of three.js, whichever other folders have their own: the look changes its shaders, so two copies would not share it
    b.onResolve({ filter: /^three($|\/)/ }, a => (a.pluginData === 'own' ? undefined : b.resolve(a.path, { resolveDir: root, kind: a.kind, pluginData: 'own' })));
    b.onResolve({ filter: /^game\// }, a => ({ path: path.join(game, a.path.slice(5)) }));
    b.onResolve({ filter: /^\.\/game\// }, a => ({ path: path.join(game, a.path.slice(7)) }));
    b.onResolve({ filter: /^\.\/(look|world)\.js$/ }, a => (a.importer.startsWith(game) ? { path: path.join(src, a.path) } : undefined));
    b.onLoad({ filter: /src[\\/](world|town)\.js$/ }, a => ({ contents: (a.path.endsWith('world.js') ? world : town)(fs.readFileSync(a.path, 'utf8')), loader: 'js' }));
    b.onLoad({ filter: /assets\.js$/ }, a => {
      if (!a.path.startsWith(game)) return;
      const s = fs.readFileSync(a.path, 'utf8'),
        t = s.replace(/export const url = n =>[^;]+;/, 'export const url = n => (' + JSON.stringify(textures) + ')[art(n)+(HALF.includes(n)?"_s":"")+".webp"];');
      if (t === s) throw new Error('v1/js/assets.js has changed: SnowLab could not put the pictures in');
      return { contents: t, loader: 'js' };
    });
  },
};
const result = await build({ entryPoints: [path.join(root, 'lab.mjs')], bundle: true, external: ['node:module'], format: 'esm', target: ['safari16', 'chrome100'], minify: true, write: false, nodePaths: [path.join(root, 'node_modules')], plugins: [plugin], legalComments: 'eof' });
const code = result.outputFiles[0].text;
let html = fs.readFileSync(path.join(root, 'shell.html'), 'utf8');
for (const f of ['bagel', 'archivo']) html = html.replace(`font/${f}.woff2`, () => 'data:font/woff2;base64,' + b64(path.resolve(root, '../site/font', f + '.woff2')));
html = html.replace('<!--APP-->', () => '<script type="module">' + code.replace(/<\/script/gi, '<\\/script') + '</script>');
const target = process.argv[2] || path.join(root, 'dist/SnowLab.html');
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, html);
console.log(target, Buffer.byteLength(html));
