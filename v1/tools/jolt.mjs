// Jolt asks for 128 MB before it has done anything, which is too much for a phone with a game open. This sets it to 32 MB.
// Usage, after a new jolt.wasm has been copied here: node --experimental-default-type=module tools/jolt.mjs
import fs from 'fs';
const f = new URL('../jolt.wasm', import.meta.url),
  b = fs.readFileSync(f);
let i = 8;
const num = () => {
  let r = 0,
    s = 0,
    x;
  do (x = b[i++]), (r |= (x & 127) << s), (s += 7);
  while (x & 128);
  return r >>> 0;
};
while (i < b.length) {
  const id = b[i++],
    n = num(),
    end = i + n;
  if (id === 5) {
    i += 2; // how many, and that there is a maximum
    for (let k = 0; k < 2; k++) {
      if ((b[i] & 128) === 0 || b[i + 1] & 128) throw new Error('the memory section has changed');
      b[i++] = 0x80;
      b[i++] = 0x04; // 512 pages of 64 KB
    }
    fs.writeFileSync(f, b);
    console.log('jolt.wasm: 32 MB');
    break;
  }
  i = end;
}
