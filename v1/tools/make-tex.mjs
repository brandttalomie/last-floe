// Turns the images rendered by bake.c into the JPEGs in public/tex. Run once: node tools/make-tex.mjs
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import sharp from 'sharp';
const out = 'public/tex/', tmp = '/tmp/bake/'; fs.mkdirSync(out, { recursive: true }); fs.mkdirSync(tmp, { recursive: true });
execSync(`gcc -O3 -ffast-math -fopenmp tools/bake.c -o ${tmp}bake -lm && cd ${tmp} && ./bake`, { stdio: 'inherit' });
const ppm = n => { const b = fs.readFileSync(tmp + n + '.ppm'), [, w, h] = /^P6\n(\d+) (\d+)\n255\n/.exec(b.subarray(0, 40).toString('latin1')).map(Number); return sharp(b.subarray(b.length - w * h * 3), { raw: { width: w, height: h, channels: 3 } }); };
for (const [n, x] of [['day', 2350], ['dusk', 1500], ['night', 1500]]) {
  await ppm(n).jpeg({ quality: 82 }).toFile(out + n + '.jpg');
  await ppm(n).extract({ left: x, top: 700, width: 640, height: 400 }).resize(320, 200).jpeg({ quality: 80 }).toFile(out + n + '_t.jpg');
}
for (const [n, q] of [['ice_c', 84], ['ice_d', 80], ['ice_n', 86]]) await ppm(n).jpeg({ quality: q }).toFile(out + n + '.jpg');
const r = await fetch('https://raw.githubusercontent.com/mrdoob/three.js/r180/examples/textures/waternormals.jpg'); if (!r.ok) throw Error('water ' + r.status);
await sharp(Buffer.from(await r.arrayBuffer())).resize(512, 512).jpeg({ quality: 85 }).toFile(out + 'water_n.jpg');
console.log(fs.readdirSync(out).map(f => f + ' ' + fs.statSync(out + f).size).join('\n'));
