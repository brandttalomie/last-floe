// Makes a new tester code and the fingerprint for TESTER in js/shelf.js. With a code after it, only the fingerprint of that code.
// The code is for you to hand out. Don't write it into any file here: this folder is public.
const L = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789',
  pick = () => {
    let b;
    do b = crypto.getRandomValues(new Uint8Array(1))[0];
    while (b >= L.length * 8);
    return L[b % L.length];
  },
  part = () => Array.from({ length: 5 }, pick).join(''),
  c = process.argv[2] || `${part()}-${part()}`,
  E = new TextEncoder(),
  k = await crypto.subtle.importKey('raw', E.encode(c.toLowerCase().replace(/[^a-z0-9]/g, '')), 'PBKDF2', false, ['deriveBits']),
  b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: E.encode('pen-island-tester'), iterations: 310000 }, k, 448);
console.log('code        ' + c + '\nfingerprint ' + Buffer.from(b).subarray(32, 48).toString('hex'));
