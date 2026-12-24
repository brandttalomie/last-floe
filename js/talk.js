// Typed chat. Messages are scrambled separately for each person in the room before they leave the phone, with a key only
// those two phones can work out (each publishes half of it), so the relays in between cannot read them.
const enc = new TextEncoder(),
  dec = new TextDecoder(),
  C = globalThis.crypto?.subtle,
  b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))),
  raw = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const MAX = 80,
  can = !!C;
let pair = null;
const keys = new Map();
export const half = C
  ? (async () => {
      pair = await C.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveKey']);
      return b64(await C.exportKey('raw', pair.publicKey));
    })().catch(() => '')
  : Promise.resolve('');
const shared = pk => {
  if (!keys.has(pk))
    keys.set(
      pk,
      (async () => {
        await half;
        const k = await C.importKey('raw', raw(pk), { name: 'ECDH', namedCurve: 'P-256' }, false, []);
        return C.deriveKey({ name: 'ECDH', public: k }, pair.privateKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
      })(),
    );
  return keys.get(pk);
};
// peers: [[id, their half]]. Gives { id: scrambled }.
export async function seal(text, peers) {
  const o = {};
  for (const [id, pk] of peers)
    try {
      const iv = crypto.getRandomValues(new Uint8Array(12)),
        c = await C.encrypt({ name: 'AES-GCM', iv }, await shared(pk), enc.encode(text)),
        a = new Uint8Array(12 + c.byteLength);
      a.set(iv);
      a.set(new Uint8Array(c), 12);
      o[id] = b64(a);
    } catch {}
  return o;
}
export async function unseal(s, pk) {
  if (typeof s !== 'string' || s.length > 900 || typeof pk !== 'string') return '';
  try {
    const a = raw(s);
    return dec.decode(await C.decrypt({ name: 'AES-GCM', iv: a.slice(0, 12) }, await shared(pk), a.slice(12)));
  } catch {
    return '';
  }
}
// ---- manners -----------------------------------------------------------------------------------
// The word list is kept turned by 13 letters, so nobody reading the code has to look at it.
const rot = s => s.replace(/[a-z]/g, c => String.fromCharCode(((c.charCodeAt(0) - 84) % 26) + 97)),
  ROOTS = rot(
    'shpx,fuvg,ovgpu,avttre,avttn,snttbg,ergneq,fyhg,chffl,pbpxfhpxre,nffubyr,onfgneq,qvpxurnq,gjng,fcnfgvp,xvxr,puvax,genaal,qlxr,cbea',
  ).split(','),
  WHOLE = rot('nff,qvpx,pbpx,snt,encr,fcvp,avt,gvgf,phz,ubr,phag,juber,jnax,jnaxre,encvfg').split(','),
  LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i' },
  plain = w =>
    w
      .toLowerCase()
      .replace(/[0134578@$!]/g, c => LEET[c] || c)
      .replace(/[^a-z]/g, '');
export function polite(t) {
  return t.replace(/\S+/g, w => {
    const p = plain(w),
      q = p.replace(/(.)\1+/g, '$1');
    return ROOTS.some(r => p.includes(r) || q.includes(r)) || WHOLE.includes(p) || WHOLE.includes(p.replace(/s$/, ''))
      ? '*'.repeat(Math.min(6, w.length))
      : w;
  });
}
// One line, no links, not too long. Every phone tidies what it receives too, whatever the sender's phone did.
export function tidy(t, swears) {
  t = String(t)
    .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/(https?:\/\/|www\.)\S+/gi, '[link]')
    .replace(/\b[\w-]+\.(com|net|org|io|gg|co|me|ly|tv|app|dev|xyz|info|biz|ru|uk|us|link|site)\b(\/\S*)?/gi, '[link]');
  t = [...t].slice(0, MAX).join('');
  return swears ? t : polite(t);
}
// Four quick ones, then you have to wait a moment.
export const pace = () => {
  let L = [];
  return n => {
    L = L.filter(t => n - t < 7000);
    if (L.length >= 4) return false;
    L.push(n);
    return true;
  };
};
