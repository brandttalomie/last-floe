// Tells the owner's dashboard which notes a published update has repaired: they move to Completed by themselves.
// Paste a fix list from the dashboard (or the lines of it that are done) into it, just before publishing the repair:
//   node tools/fixed.mjs < list.txt
// A line may end in " => what was done"; the owner sees that under the note. Only fingerprints of the notes are kept in fixed.json,
// because this folder is public: never write a tester's words or name into it, not after the arrow either.
import fs from 'fs';
import { createHash } from 'crypto';
const file = new URL('../fixed.json', import.meta.url),
  L = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [],
  at = Date.now();
let g = '',
  n = 0;
for (const line of fs.readFileSync(0, 'utf8').split('\n')) {
  const m = /^- [^:]+: (.*) \([^()]*\)\s*(?:=> (.*))?$/.exec(line.trim());
  if (!m) {
    if (/^[^-\s]/.test(line) && !/^Pen Island feedback|^Fix list/.test(line)) g = line.trim();
    if (/^- /.test(line.trim())) console.log('skipped, not a line from a fix list:', line);
    continue;
  }
  // the same words as print() in js/tester.js
  const h = createHash('sha256')
      .update(g + '|' + m[1].replace(/\s+/g, ' ').trim().toLowerCase())
      .digest('hex')
      .slice(0, 24),
    old = L.findIndex(f => f.h === h);
  if (old >= 0) L.splice(old, 1);
  L.unshift({ h, at, ...(m[2] ? { w: m[2].trim() } : {}) });
  n++;
}
fs.writeFileSync(
  file,
  '[\n' +
    L.slice(0, 500)
      .map(f => '  ' + JSON.stringify(f))
      .join(',\n') +
    '\n]\n',
);
console.log(n + ' marked as repaired, ' + L.length + ' in all');
