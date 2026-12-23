// Penguin Party: eight tiny games on one floe. The rules are in minis.js and the props in props.js; this file runs them.
// Each phone moves its own penguin, the host moves the bots, and everything else is worked out the same way everywhere.
import * as T from 'three';
import { deck, view, cam, puff, blob, unblob, buildFloe, setSky, splash, burst, confetti, sparkle, spray, boom, iceHole } from './world.js';
import { Penguin, wrapAng } from './penguin.js';
import { word, gore, bones, feathers } from './beasts.js';
import { gib, tearOff, ripHalf } from './deaths.js';
import { COLORS } from './config.js';
import * as M from './minis.js';
import * as P from './props.js';
const { HERRING, WHALE, STATUE, BOUNCE, FISH, EGG, TUG, COPY, INTRO } = M;
const rn = () => Math.random() - .5, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = u => { u = clamp(u); return u * u * (3 - 2 * u); }, ROAM = k => k === HERRING || k === WHALE || k === FISH;
let G = null, kind = 0, seed = 0, R = 5, me = -1, H = null, pens = [], Rs = [], clock = 0, host = false, evs = [], evN = 0, seq = 0, lastPack = 0, seen = {}, S = {}, stage3 = null, eye = null, tapN = 0;
export const partyOn = () => !!G, partyPen = o => pens[o], partyKind = () => kind, partyClock = () => clock, partyRows = () => Rs, partyState = () => S;
const hand = r => r.o === me && !window.__auto;                // steered by a thumb, not by a bot
const drives = o => o === me ? !H.bot(o) : H.bot(o) && host, add = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); G.add(m); return m; }, snd = () => H.snd, alive = () => Rs.filter(r => !r.out), say2 = (w, x, y, z, s = 2.3) => word(w, x / .82, y, z / .9, s);
const drop = m => { if (!m) return; m.parent?.remove(m); m.traverse?.(o => { if (o.own) { o.geometry.dispose(); if (o.material.map && o.material.transparent) o.material.map.dispose(); if (o.material.transparent) o.material.dispose(); } }); };

export function openParty(k, sd, pl, mine, wears, hooks) {
  closeParty(); kind = k; seed = sd; me = mine; H = hooks; R = M.MINIS[k].R; clock = -INTRO; evs = []; evN = 0; seen = {}; stage3 = null; eye = null; tapN = 0; buildFloe(M.MINIS[k].map, R, R); setSky(['day', 'dusk', 'day', 'night'][sd % 4]); G = new T.Group(); deck.add(G); S = {};
  pens = pl.map((p, o) => { const q = new Penguin(o, wears(p)); q.blob = blob(); q.ring = P.hoop(COLORS[o], o === mine ? .2 : .11, o === mine ? 1 : .75); q.ring.scale.setScalar(.62); G.add(q.ring); return q; });
  const n = pl.length; Rs = pl.map((p, o) => { const [x, z, yaw] = home(o, n); pens[o].yaw = yaw; return { o, x, z, hx: x, hz: z, vx: 0, vz: 0, y: 0, out: 0, score: 0, stun: 0, dash: 0, cd: 0, a: 0, mv: 0, skill: .8 + M.rng(sd + o * 31)() * .35, lag: .3, flat: 0, mt: 9, off: false }; });
  OPEN[k]?.(n); aim(0, 1); cam.fov = view.fovR;
}
export function closeParty() { if (!G) return; G.traverse(o => { if (o.geometry?.type === 'PlaneGeometry') o.geometry.dispose(); }); [...G.children].forEach(drop); deck.remove(G); G = null; pens.forEach(k => { unblob(k.blob); k.dispose(); }); if (S.boss) { unblob(S.boss.blob); S.boss.dispose(); } pens = []; Rs = []; S = {}; stage3 = null; view.track = null; }
// Where everybody stands at the start. In the games where nobody moves, each phone puts its own penguin front and centre.
function home(o, n) {
  const i = (o - Math.max(0, me) + n) % n; if (ROAM(kind)) { const a = Math.PI / 2 + o / n * 6.2832; return [Math.cos(a) * R * .56, Math.sin(a) * R * .56, Math.atan2(-Math.cos(a), -Math.sin(a))]; }
  if (kind === STATUE) return [(o - (n - 1) / 2) * .96, M.START, Math.PI]; if (kind === TUG) { const s = M.side(o), k = o >> 1; return [(k % 2 ? .3 : -.3), (s ? -1 : 1) * (1.95 + k * 1.05), s ? 0 : Math.PI]; }
  if (kind === BOUNCE) { const a = Math.PI / 2 + i / n * 6.2832; return [Math.cos(a) * 1.75, .1 + Math.sin(a) * 1.9, 0]; } if (!i) return [0, 2.5, 0];
  const row = [[-1.55, .8], [1.55, .8], [-1.0, -.9], [1.0, -.9], [0, -1.9]][i - 1]; return kind === COPY ? [row[0] * (i < 3 ? 1.02 : 2), i < 3 ? 1 : i < 5 ? -.7 : 1.1, 0].map((v, j) => i === 5 && !j ? 0 : v) : [row[0], row[1], 0];
}
// ---- telling the other phones -------------------------------------------------------------
function say(k, a, b = -1, x = 0, y = 0) { const e = [++evN, k, a, b, evN * 7 + a + (Math.random() * 1e6 | 0), x, y, Math.round(clock * 10)]; evs = [...evs.slice(-11), e]; happen(e); }
export function partyPacket(key) {
  const t = performance.now(); if (t - lastPack < 110) return null; lastPack = t; const L = []; for (const r of Rs) if (drives(r.o)) L.push([r.o, Math.round(r.x * 100), Math.round(r.z * 100), Math.round(r.vx * 100), Math.round(r.vz * 100), (r.stun > 0 ? 1 : 0) | (r.dash > 0 ? 2 : 0), Math.round(r.out * 1000), r.score, Math.round(r.a * 100), r.mv]);
  return [key, ++seq, L, evs, host ? [Math.round(clock * 100), S.hold ?? -1, S.hop ?? 0, S.booms ?? 0, Math.round((S.p ?? 0) * 1000), S.won ?? -1] : 0];
}
export function partyHear(from, d, key, boss) {
  if (!G || !Array.isArray(d) || d[0] !== key || !Array.isArray(d[2])) return; const Q = seen[from] ||= { n: 0, e: new Set() }; if (d[1] <= Q.n) return; Q.n = d[1];
  const h = d[4]; if (boss && !host && Array.isArray(h) && h.every(Number.isFinite)) { H.sync(h[0] / 100 + .07 - clock); if (h[2] >= (S.hop ?? 0)) { if (h[1] !== S.hold) take(h[1], S.hold); S.hop = h[2]; S.booms = h[3]; } S.tp = h[4] / 1000; if (h[5] >= 0 && (S.won ?? -1) < 0) win(h[5]); }
  for (const q of d[2]) { if (!Array.isArray(q) || q.length < 10 || !q.every(Number.isFinite)) continue; const r = Rs[q[0]]; if (!r || drives(q[0])) continue; Object.assign(r, { net: performance.now(), nx: q[1] / 100, nz: q[2] / 100, vx: q[3] / 100, vz: q[4] / 100, na: q[8] / 100 }); if (q[5] & 1) r.stun = Math.max(r.stun, .2); if (q[5] & 2) r.dash = Math.max(r.dash, .15); r.score = q[7]; if (q[9] !== r.mv) { r.mv = q[9]; moved(r, q[9]); } if (q[6] && !r.out) knocked(r, q[6] / 1000); }
  for (const e of Array.isArray(d[3]) ? d[3] : []) if (Array.isArray(e) && !Q.e.has(e[4])) { Q.e.add(e[4]); if (Math.abs(e[7] / 10 - clock) < 6) happen(e); }
}
function happen(e) {
  const [, k, a, b, , x, y] = e, r = Rs[a], z = Rs[b]; if (!r) return;
  if (k === 'pass' && z && x > (S.hop ?? 0)) { S.hop = x; take(b, a); S.gave = a; S.gaveAt = clock; snd().whiff(); if (b === me) H.warn('You’ve got it! Pass it on!'); }
  if (k === 'boom' && !r.out) { S.hold = -1; knocked(r, y / 1000); }
  if (k === 'shove' && z && !z.out) { const kx = x / 100, kz = y / 100; if (drives(b)) { z.vx += kx * 8.5; z.vz += kz * 8.5; z.stun = .5; if (kind === FISH && z.score > 0) { z.score--; } } pens[b].bonk(6); pens[b].feel('shock', .8); snd().thud(6); spray(z.x, z.z, kx * 4, kz * 4, 10); if (b === me) { view.shake = .12; H.tag(b, 1); } if (a === me) H.pop('Belly bump!'); H.ouch(a, b); }
  if (k === 'got' && !S.gone?.[b]) { S.gone[b] = 1; const q = S.rain[b]; H.tag(a, 0); if (a === me) { snd().fish(r.streak = (r.streak || 0) + 1); H.pop(q.k === M.GOLD ? 'Golden fish! +3' : '+1'); } pens[a].sv += 2.2; burst(q.x, .9, q.z, q.k === M.GOLD ? 18 : 6, 3); }
  if (k === 'flat') { r.flat = b === M.ANVIL ? 1.9 : 0; r.streak = 0; const p = pens[a]; if (b === M.ANVIL) { snd().clang(); say2('CLANG!', r.x, 2.6, r.z); view.shake = Math.max(view.shake, a === me ? .22 : .08); if (H.gore()) { gore(r.x, .3, r.z, 34, .8); bones(r.x, .5, r.z, 3, .7); } H.tell('anvil', -1, a); } else { snd().thud(8); say2('BONK!', r.x, 2.6, r.z, 1.9); p.dizzy = 1.4; p.bonk(7); } if (a === me) H.tag(a, 1); }
  if (k === 'caught') { const p = pens[a]; r.back = { t: 0, x: r.x, z: r.z }; S.slap = 0; snd().blast(); say2('CAUGHT!', r.x, 2.7, r.z); p.feel('shock', 2); for (let i = 0; i < 26; i++) puff(r.x + rn(), .6 + rn(), r.z + rn(), rn() * 7, 1 + Math.random() * 4, 2 + Math.random() * 6, .22, .8); if (H.gore()) { gore(r.x, .8, r.z, 30); feathers(r.x, 1, r.z, 14); bones(r.x, 1, r.z, 3); p.bare(true); } if (a === me) { view.shake = .2; H.warn('Back to the start!'); } H.tell('statue', -1, a); }
}
const take = (b, a) => { S.hold = b; S.flyT = 0; S.fly = Rs[a] ? [Rs[a].x, Rs[a].z] : null; if (b >= 0) pens[b].feel('shock', 2); };
function win(s) { S.won = s; S.wonAt = clock; if (kind !== TUG) return; H.warn(me >= 0 && M.side(me) !== s ? 'Oh no!' : 'HEAVE!'); snd().train(); H.tell('shark', -1, Rs.find(r => M.side(r.o) !== s)?.o ?? 0); }

// ---- somebody is out ---------------------------------------------------------------------
function knocked(r, at) {
  if (r.out) return; r.out = Math.max(.001, at); r.t = 0; const k = pens[r.o], g = H.gore(), mineOut = r.o === me; r.sx = r.x; r.sz = r.z; H.redraw(); if (mineOut && kind !== STATUE) { try { navigator.vibrate?.([80, 40, 120]); } catch {} }
  if (kind === HERRING) { r.fate = 'sky'; snd().blast(); say2('KABOOM!', r.x, 3, r.z, 3); boom(r.x, r.z, 3, '#ffd23f'); view.shake = .3; view.dv -= 1; k.effect('coal'); H.tell('blast', -1, r.o); for (let i = 0; i < 50; i++) puff(r.x + rn(), .8 + rn(), r.z + rn(), rn() * 11, Math.random() * 7, rn() * 11, .3 + Math.random() * .3, .9, DARK[i % 3]); if (g) { gib(k, 1.3); k.show(true); bones(r.x, 1, r.z, 3); k.bare(true); } }
  else if (kind === WHALE) { r.fate = 'sky'; snd().fall(.8); k.feel('shock', 4); if (g) { gore(r.x, 1, r.z, 26); bones(r.x, 1.4, r.z, 4); k.bare(true); } H.tell('burp', -1, r.o); }
  else if (kind === STATUE) { r.fate = 'goal'; snd().pick(); burst(r.x, 1.4, r.z, 30, 5); k.cheer = 1; if (mineOut) { H.count('You made it!'); snd().win(); } else H.feed(H.name(r.o) + ' reached the walrus'); }
  else if (kind === BOUNCE) { r.fate = 'topple'; snd().thud(8); k.feel('shock', 5); H.tell('topple', -1, r.o); for (const q of alive()) pens[q.o].bonk(3); }
  else if (kind === EGG) { r.fate = 'chase'; snd().rattle(); say2('CRACK!', r.x, 2.4, r.z, 2); r.egg && (r.egg.visible = false); r.bits = P.shells().map((m, i) => { add(m, r.x, .3, r.z + .3); m.v = [Math.cos(i * 1.6) * 1.6, 2.4 + i * .2, 1 + Math.sin(i * 1.6) * 1.6]; return m; }); r.chick = add(P.chick(), r.x, 0, r.z + .4); k.feel('shock', 6); H.tell('egg', -1, r.o); for (let i = 0; i < 14; i++) puff(r.x + rn() * .4, .2, r.z + .4, rn() * 3, 1.5 + Math.random() * 2, rn() * 3, .12, .6, YOLK); }
  else if (kind === COPY) { r.fate = 'trip'; snd().clang(); say2(['OOPS!', 'SPLAT!', 'NOPE!'][r.o % 3], r.x, 2.3, r.z, 1.9); k.bonk(8); k.dizzy = 2.2; H.tell('trip', -1, r.o); if (g) { gore(r.x, 1.2, r.z, 34, .9); feathers(r.x, 1, r.z, 10); tearOff(k, [rn() * 3, 2 + Math.random()], snd()); } }
}
const DARK = ['#20242a', '#ff8a1f', '#5a5f66'].map(c => new T.Color(c)), YOLK = new T.Color('#ffc531'), GAS = ['#9bd85a', '#c5ec7a', '#7fbf3f'].map(c => new T.Color(c));
function fate(r, k, t, dt) {
  r.t += dt; const u = r.t; if (r.fate === 'goal') { k.yaw += wrapAng(0 - k.yaw) * Math.min(1, dt * 6); k.face = 0; k.pose(t, dt); return; }
  if (r.fate === 'sky') { r.y = 15 * u - 2.6 * u * u; k.spin = u * 11; k.x = r.sx + rn() * .05; k.z = r.sz; k.y = r.y; k.yaw += dt * 9; if (u < 1.2) { if (Math.random() < dt * 60) puff(k.x + rn() * .4, k.y, k.z + rn() * .4, rn(), -2, rn(), .3, .9, kind === WHALE ? GAS[Math.random() * 3 | 0] : DARK[2]); k.pose(t, dt); } else if (!r.gone) { r.gone = 1; k.show(false); for (let i = 0; i < 14; i++) sparkle(k.x + rn(), k.y + rn(), k.z + rn(), YOLK); snd().tick(); } return; }
  if (r.fate === 'topple' || r.fate === 'sea') {                // over sideways like a skittle, then off the edge and in
    const a = Math.atan2(r.sz, r.sx), d0 = Math.hypot(r.sx, r.sz), d = d0 + Math.max(0, u - .35) ** 2 * 5.5, over = d - R - .3; k.x = Math.cos(a) * d; k.z = Math.sin(a) * d; if (u < .4 || over < 0) { k.y = 0; k.pose(t, dt); k.p.tilt.rotation.z += 1.45 * smooth(u / .35); if (u > .4 && Math.random() < dt * 40) spray(k.x, k.z, 0, 0, 1); return; }
    if (!r.wet) { r.wet = 1; k.x = r.wx = Math.cos(a) * (R + .9); k.z = r.wz = Math.sin(a) * (R + .9); splash(k.x, k.z); snd().splash(); k.floating = true; if (H.gore()) { gore(k.x, .3, k.z, 40); snd().chomp(); k.bare(true); } } k.x = r.wx; k.z = r.wz; k.y = -.42 + .05 * Math.sin(t * 2.3 + r.o); k.pose(t, dt); return; }
  if (r.fate === 'chase') {
    for (const m of r.bits || []) { if (m.position.y < .04 && m.v[1] < 0) continue; m.v[1] -= 9 * dt; m.position.x += m.v[0] * dt; m.position.y = Math.max(.03, m.position.y + m.v[1] * dt); m.position.z += m.v[2] * dt; m.rotation.x += dt * 5; }
    const run = q => { q = Math.max(0, q - .55); const a = q * 4.6, w = .95; if (q < 1.5) return [r.sx + w * (1 - Math.cos(a)) * (r.sx > 0 ? -1 : 1), r.sz + w * Math.sin(a), 0]; const a1 = 1.5 * 4.6, x1 = r.sx + w * (1 - Math.cos(a1)) * (r.sx > 0 ? -1 : 1), z1 = r.sz + w * Math.sin(a1), s = (q - 1.5) * 4.6, dir = r.sx === 0 ? (r.o % 2 ? 1 : -1) : Math.sign(r.sx); return [x1 + dir * s, z1 - s * .15, s]; }, [x, z] = run(u), [cx, cz] = run(u - .3), c = r.chick;
    if (c) { const px = c.position.x, pz = c.position.z, s = clamp(u * 3, .2, 1) * 1.15; c.scale.setScalar(s); c.position.x = u < .85 ? r.sx : cx; c.position.z = u < .85 ? r.sz + .4 * (1 - clamp((u - .5) * 3)) : cz; c.position.y = Math.abs(Math.sin(u * 19)) * .13; const mx = c.position.x - px, mz = c.position.z - pz; if (Math.hypot(mx, mz) > .003) c.rotation.y = Math.atan2(mx, mz); c.f[0].position.z = .09 * Math.sin(u * 24); c.f[1].position.z = -.09 * Math.sin(u * 24); if (Math.hypot(cx, cz) > R - .5) { c.position.set(px, Math.abs(Math.sin(u * 9)) * .16, pz); } if (Math.random() < dt * 5) snd().squeak(8); if (!r.peep && u > .6) { r.peep = 1; if (H.gore()) { gore(r.sx, .5, r.sz, 16, .6); feathers(r.sx, .8, r.sz, 10); } } }
    if (Math.hypot(x, z) > R + .35 || r.wet) { if (!r.wet) { r.wet = 1; r.wx = x * 1.08; r.wz = z * 1.08; splash(r.wx, r.wz); snd().splash(); k.floating = true; } k.x = r.wx; k.z = r.wz; k.y = -.42 + .05 * Math.sin(t * 2.3 + r.o); k.pose(t, dt); return; } const vx = x - k.x, vz = z - k.z; k.x = x; k.z = z; k.y = 0; k.scared = 1; if (Math.hypot(vx, vz) > .002) k.yaw += wrapAng(Math.atan2(vx, vz) - k.yaw) * Math.min(1, dt * 14); k.pose(t, dt); waddle(k, t, 1.5); return; }
  if (r.fate === 'trip') { const f = smooth((u - .55) / .3); k.x = r.sx + Math.sin(u * 5) * .2 * (1 - f); k.y = 0; k.yaw = u < .6 ? k.yaw + dt * 16 : k.yaw; k.feel(u < .6 ? 'shock' : 'ko', .3); k.pose(t, dt); k.p.tilt.rotation.x += 1.35 * f; k.p.tilt.position.y += .3 * f; if (u > .6 && !r.thud) { r.thud = 1; snd().thud(7); spray(k.x, k.z, 0, 0, 14); } return; }
  if (r.fate === 'hole') { const h = Math.max(0, u - r.late), d = clamp(h / .55), q = 1 - d * d; k.x = r.sx * q; k.z = r.sz * q; k.y = d < 1 ? .35 * Math.sin(d * Math.PI) : -.4 - (h - .55) * 5; k.lie = .8; if (h > .62 && !r.gone) { r.gone = 1; k.show(false); S.bite = 1; snd().chomp(); splash(rn(), rn()); say2('CHOMP!', 0, 3, 0, 2.6); view.shake = .2; if (H.gore()) { gore(0, .6, 0, 44); bones(0, .8, 0, 5); feathers(0, 1, 0, 12); } } if (!r.gone) { k.scared = 1; k.pose(t, dt); } }
}
// ---- walking about ------------------------------------------------------------------------
function waddle(k, t, v) { const q = clamp(v / 2.5), s = t * 13 + k.seed; k.p.tilt.rotation.z += Math.sin(s) * .17 * q; k.p.tilt.rotation.x += .1 * q; k.p.g.position.y += Math.abs(Math.cos(s)) * .09 * q; k.p.all[1].rotation.y = Math.sin(s) * .42 * q; }
function step(r, ix, iz, dt, top) {
  const l = Math.hypot(ix, iz); if (l > 1) { ix /= l; iz /= l; } if (r.stun > 0) ix = iz = 0; const e = 1 - Math.exp(-dt * (r.stun > 0 ? 2.6 : 9)); if (r.dash <= 0) { r.vx += (ix * top - r.vx) * e; r.vz += (iz * top - r.vz) * e; }
  if (l > .15) { r.fx = ix; r.fz = iz; } if (r.want && r.cd <= 0 && r.stun <= 0) { const x = r.fx ?? 0, z = r.fz ?? 1, m = Math.hypot(x, z) || 1; r.dash = .3; r.cd = 1.15; r.vx = x / m * 8; r.vz = z / m * 8; r.hitN = 0; if (r.o === me) snd().whiff(); } r.want = 0;
  r.x += r.vx * dt; r.z += r.vz * dt;
  for (const q of Rs) { if (q === r || q.out) continue; const dx = r.x - q.x, dz = r.z - q.z, d = Math.hypot(dx, dz) || .01; if (d < .9) { const p = (.9 - d) * (drives(q.o) ? .5 : .8); r.x += dx / d * p; r.z += dz / d * p; if (r.dash > 0 && !r.hitN) { r.hitN = 1; r.dash = 0; r.vx *= -.25; r.vz *= -.25; say('shove', r.o, q.o, Math.round(-dx / d * 100), Math.round(-dz / d * 100)); } } }
  const d = Math.hypot(r.x, r.z), lim = R - .42; if (d > lim) { r.x *= lim / d; r.z *= lim / d; const n = (r.vx * r.x + r.vz * r.z) / lim; if (n > 0) { r.vx -= r.x / lim * n; r.vz -= r.z / lim * n; } }
}
const go = (r, x, z, near = .15) => { const dx = x - r.x, dz = z - r.z, d = Math.hypot(dx, dz); return d < near ? [0, 0] : [dx / d * Math.min(1, d * 2), dz / d * Math.min(1, d * 2)]; };
// ---- what the bots do -------------------------------------------------------------------
const BRAIN = {
  [HERRING](r) {
    const h = Rs[S.hold]; if (S.hold === r.o) { let to = null, bd = 99; for (const q of alive()) { if (q === r || (q.o === S.gave && clock - S.gaveAt < 1.1)) continue; const d = Math.hypot(q.x - r.x, q.z - r.z) + (q.o === r.grudge ? 0 : .9); if (d < bd) { bd = d; to = q; } } if (!to) return [0, 0]; if (bd < 2.3 && Math.random() < .02) r.want = 1; return go(r, to.x + to.vx * .22, to.z + to.vz * .22, 0); }
    if (!h || h.out) return go(r, r.tx ??= rn() * R, r.tz ??= rn() * R, .5); const dx = r.x - h.x, dz = r.z - h.z, d = Math.hypot(dx, dz) || 1, e = Math.hypot(r.x, r.z) / R; if (d > 4.4) return go(r, r.x * .6 - h.x * .4, r.z * .6 - h.z * .4, .6).map(v => v * .5); const s = Math.sign(dx * r.z - dz * r.x) || 1, w = e > .72 ? 1.3 : .25; if (d < 1.7 && Math.random() < .012) r.want = 1; return [(dx / d - r.z / R * s * w - r.x / R * e * .9) * r.skill, (dz / d + r.x / R * s * w - r.z / R * e * .9) * r.skill];
  },
  [WHALE](r) {
    const w = S.W[S.wi]; if (!w || clock < w.t - w.w + r.lag) { r.plan = null; return r.idle > clock ? r.iv : (r.idle = clock + .5 + Math.random(), r.iv = Math.random() < .5 ? [0, 0] : go(r, rn() * R, rn() * R).map(v => v * .5)); }
    if (r.plan?.i !== S.wi) { r.lag = Math.random() < .07 + clock * .004 ? w.w * .8 : .15 + Math.random() * .45; let b = [r.x, r.z], bd = 99; const m = { ...w, D: w.D?.map(d => [d[0], d[1], d[2] + .35]), safe: w.big ? [w.safe[0], w.safe[1], w.safe[2] * .6] : 0 }; if (w.big) b = [w.safe[0] + rn() * .8, w.safe[1] + rn() * .8]; else for (let i = 0; i < 60; i++) { const a = i * 2.4, d = i ? Math.sqrt(i / 60) * (R - .5) : 0, x = i ? Math.cos(a) * d : r.x, z = i ? Math.sin(a) * d : r.z, l = Math.hypot(x - r.x, z - r.z); if (!M.hit(m, x, z) && l < bd) { bd = l; b = [x, z]; } } r.plan = { i: S.wi, b }; }
    if (w.big && Math.random() < .006) r.want = 1; return go(r, ...r.plan.b, .1);
  },
  [FISH](r) { let best = null, bs = -9; S.rain.forEach((q, i) => { const e = q.t - clock; if (S.gone[i] || e > 1.35 || e < -.9) return; const d = Math.hypot(q.x - r.x, q.z - r.z); if (q.k > M.GOLD) { if (d < .95 && e > -.05 && e < .7 * r.skill && bs < 8) { bs = 8; best = [r.x * 2 - q.x + .01, r.z * 2 - q.z]; } return; } const s = (q.k === M.GOLD ? 3 : 1) * 2 - d * .8 - Math.max(0, d / 3.4 - Math.max(0, e)) - (i * 7 % Rs.length === r.o ? 0 : 1.1); if (s > bs) { bs = s; best = [q.x, q.z]; } }); if (Math.random() < .003) r.want = 1; return best ? go(r, ...best, .1).map(v => v * r.skill) : [0, 0]; },
};
// ---- the eight games --------------------------------------------------------------------
const OPEN = {
  [HERRING]() { S.hop = 0; S.booms = 0; S.hold = -1; S.next = .5; S.fish = add(P.hotHerring()); S.fish.visible = false; S.beep = 0; },
  [WHALE]() { S.W = M.waves(seed, R); S.wi = 0; S.marks = []; S.beasts = [0, 1, 2, 3, 4, 5].map(() => { const w = add(P.whale(), 0, -9, 0); w.visible = false; return w; }); S.holes = S.beasts.map((_, i) => { const h = iceHole(1.15, 1 + i % 2, 9); G.add(h); h.set(0, 0, 0); return h; }); S.up = []; },
  [STATUE]() { S.L = M.looks(seed); S.w = add(P.walrus(), 0, 0, -7.5); S.w.scale.setScalar(1.15); S.w.rotation.y = Math.PI; S.wy = Math.PI; add(P.strip(7.4, .62, P.checks()), 0, .016, M.GOAL); add(P.strip(7.4, .12, '#e8413c'), 0, .016, M.START - .75); S.lamp = add(P.hoop('#ff3b22', .1, 0), 0, .03, -7.2); S.lamp.scale.setScalar(2.4); S.slap = 9; },
  [BOUNCE]() { S.B = M.beats(seed); S.bi = 0; S.hits = Rs.map(() => new Set()); S.cue = add(P.hoop('#ffffff', .09, 1)); S.cue2 = add(P.hoop('#ffd62e', .1, 1)); S.plan = {}; },
  [FISH](n) { S.rain = M.rain(seed, R, n); S.gone = {}; S.live = {}; S.pool = [[], [], [], []]; },
  [EGG]() { Rs.forEach(r => { r.a = r.o % 2 ? .1 : -.1; r.w = 0; r.egg = add(P.egg()); r.egg.scale.setScalar(1.15); }); },
  [TUG]() { S.p = S.tp = 0; S.won = -1; S.seen = Rs.map(() => 0); S.rope = add(P.rope(11.5), 0, .62, 0); S.hole = iceHole(1.02, 1, 14); G.add(S.hole); S.shark = add(P.shark(), 0, -1, 0); S.shark.scale.setScalar(.95); S.size = [0, 1].map(s => Rs.filter(r => M.side(r.o) === s).length); S.taps = 0; },
  [COPY]() { S.D = M.dances(seed); S.boss = new Penguin(3, { h: 'crown', p: 'solid', x: 'cape' }); S.boss.blob = blob(); S.boss.blob.scale.setScalar(1.7); S.boss.blob.position.set(0, 1.12, -2.7); { const m = P.block(); add(m, 0, 0, -2.7); } Object.assign(S.boss, { x: 0, z: -2.7, big: 1.8, bigTo: 1.8, yaw: 0 }); S.bm = { mt: 9, m: 0 }; S.shown = ''; S.got = Rs.map(() => 0); S.ri = 0; S.plan = {}; },
};
let inp = { x: 0, z: 0, hold: false, u: 0 };
const TICK = {
  [HERRING](t, dt) {
    if (host && clock > S.next && S.hold < 0 && alive().length > 1) { const L = alive(), o = L[Math.random() * L.length | 0].o; S.hop++; S.gave = -1; take(o, -1); S.lit = clock; S.fuse = M.fuse(seed, S.booms); if (o === me) H.warn('You’ve got it! Pass it on!'); }
    if (S.hold >= 0 && S.was !== S.booms) { S.was = S.booms; S.lit = clock; S.fuse = M.fuse(seed, S.booms); } const f = S.fish, r = Rs[S.hold]; f.visible = !!r && !r.out; if (!f.visible) return; const left = Math.max(0, S.lit + S.fuse - clock), heat = clamp(1 - left / S.fuse), k = pens[r.o]; S.flyT += dt; const u = clamp(S.flyT / .2), big = 1.15 + heat * .35 + (heat > .6 ? .12 * Math.sin(t * 30) : .05 * Math.sin(t * 9));
    f.position.set(S.fly ? S.fly[0] + (r.x - S.fly[0]) * u : r.x, 1.98 + .06 * Math.sin(t * 7) + Math.sin(u * Math.PI) * .7, S.fly ? S.fly[1] + (r.z - S.fly[1]) * u : r.z); f.rotation.set(0, t * 2.2 + heat * t, .15 * Math.sin(t * (12 + heat * 30))); f.scale.setScalar(big); f.glow(heat * (1.1 + .9 * Math.sin(t * (8 + heat * 34)))); k.scared = 1; sparkle(f.position.x, f.position.y + .62 * big, f.position.z, DARK[1]); if (clock > S.beep) { S.beep = clock + .12 + .6 * (1 - heat); snd().tick(); }
    if (drives(r.o) && r.stun <= 0) for (const q of alive()) if (q !== r && Math.hypot(q.x - r.x, q.z - r.z) < 1.04 && !(q.o === S.gave && clock - S.gaveAt < .9) && !(clock - (S.gaveAt ?? -9) < .3)) { say('pass', r.o, q.o, S.hop + 1); break; }
    if (host && left <= 0 && clock - (S.gaveAt ?? -9) > .25) { S.booms++; S.next = clock + 2.1; S.hop++; say('boom', r.o, -1, 0, Math.round(clock * 1000)); S.hold = -1; }
  },
  [WHALE](t, dt) {
    const w = S.W[S.wi]; if (w && clock > w.t - w.w && S.shownW !== S.wi) { S.shownW = S.wi; S.marks = w.big ? [P.allBut(R - .05, ...w.safe, '#e0301c', .5), P.hoop('#3dffa0', .1, 1)] : w.D.flatMap(d => { const m = P.disc('#e0301c', .45), h = P.hoop('#fff2ea', .045, .95); m.position.x = h.position.x = d[0]; m.position.z = h.position.z = d[1]; m.r = h.r = d[2]; return [m, h]; }); if (w.big) { const h = S.marks[1]; h.position.set(w.safe[0], .024, w.safe[1]); h.r = w.safe[2]; H.warn('BIG BURP! Get in the green ring!'); } S.marks.forEach(m => G.add(m)); snd().rumble(w.big ? 1.6 : .8); }
    const u = w ? clamp((clock - w.t + w.w) / w.w) : 0; S.marks.forEach((m, i) => { const fl = .5 + .5 * Math.sin(t * (6 + u * 24)); if (m.r) m.scale.setScalar(m.r * (i % 2 || w?.big ? 1 : .25 + .75 * u)); m.material.opacity = i % 2 ? 1 : .28 + .4 * u * (.5 + fl * .5); }); if (S.marks.length) view.shake = Math.max(view.shake, u * u * .05);
    if (w && clock >= w.t) { S.marks.forEach(drop); S.marks = []; for (const r of alive()) if (drives(r.o) && M.hit(w, r.x, r.z)) knocked(r, w.t); const L = w.big ? [[Math.cos(w.at) * (R + .7), Math.sin(w.at) * (R + .7), 2.3]] : w.D; S.up = L.slice(0, 6).map((d, i) => ({ d, i, t: 0, big: w.big })); if (w.big) say2('BUUURP!', 0, 3.4, 0, 3.4); snd().burp(); snd().splash(); view.shake = w.big ? .3 : .16; view.dv -= w.big ? 1.6 : .8; for (const d of L) { splash(d[0], d[1]); for (let i = 0; i < (w.big ? 90 : 34); i++) puff(d[0] * (w.big ? .6 : 1) + rn() * d[2] * 2, .4 + Math.random(), d[1] * (w.big ? .6 : 1) + rn() * d[2] * 2, w.big ? -Math.cos(w.at) * 7 + rn() * 6 : rn() * 2, 4 + Math.random() * 7, w.big ? -Math.sin(w.at) * 7 + rn() * 6 : rn() * 2, .35 + Math.random() * .4, 1.1, GAS[i % 3], 3); } if (clock > w.t + .8) S.up = []; S.wi++; }
    S.beasts.forEach((b, i) => { const q = S.up.find(q => q.i === i), h = S.holes[i]; if (!q) { b.visible = false; h.set(0, 0, t); return; } q.t += dt; const u = q.t, rise = u < .16 ? u / .16 : 1 - smooth((u - .5) / .55), s = q.big ? 1.9 : q.d[2] * .5; b.visible = rise > .02; b.scale.setScalar(s); b.position.set(q.d[0], -1.35 * s + 1.75 * s * rise, q.d[1]); b.rotation.set(-.35, q.big ? Math.atan2(-q.d[0], -q.d[1]) : 0, 0); b.open(clamp(rise * 1.2) * (.8 + .2 * Math.sin(u * 40))); if (!q.big) { h.position.set(q.d[0], 0, q.d[1]); h.scale.setScalar(q.d[2] / 1.75); h.set(u < 1 ? clamp(u * 9) : 1 - smooth((u - 1) / .4), u, t); } });
  },
  [STATUE](t, dt) {
    const q = M.lookAt(S.L, clock), W = S.w, on = q && q.b && clock >= q.b && clock < q.c; S.on = on; const face = !q ? Math.PI : q.b ? clock < q.b ? Math.PI * (1 - smooth((clock - q.a) / (q.b - q.a))) : clock < q.c ? 0 : Math.PI * smooth((clock - q.c) / .3) : Math.PI - 1.1 * Math.sin(clamp((clock - q.a) / (q.c - q.a)) * Math.PI); S.wy = face; W.rotation.y = face * .55 + (face > 3 ? Math.PI * .45 : face * .45); if (q && S.qa !== q.a) { S.qa = q.a; snd().beast(0); } if (on && !S.wasOn) { H.pop('FREEZE!'); snd().clang(); } S.wasOn = on; S.slap += dt;
    W.head.rotation.set(on ? .16 : .05 * Math.sin(t * 1.4), on ? .55 * Math.sin((clock - q.b) * 2.6) : .12 * Math.sin(t * .8), 0); W.position.y = .05 * Math.sin(t * 1.7) * (on ? .3 : 1); W.scale.set(1.15 * (1 - .012 * Math.sin(t * 2)), 1.15 * (1 + .02 * Math.sin(t * 2)), 1.15); W.jaw.position.y = -.48 - (S.slap < .7 ? .22 : 0); W.arm.rotation.set(0, S.slap < .5 ? -1.6 * Math.sin(S.slap / .5 * Math.PI) : -.35, -.45 + .1 * Math.sin(t * 2)); S.lamp.material.opacity = on ? .75 + .25 * Math.sin(t * 14) : 0; W.b = 0;
    for (const r of Rs) { if (!drives(r.o) || r.out) continue; const mineNow = hand(r); if (!mineNow) { if (q && q !== r.q) { r.q = q; r.lag = Math.random() < .13 ? .7 + Math.random() * .5 : .08 + Math.random() * .42; } r.hold = !q || clock < q.a + r.lag * (q.b ? 1 : .8) || (clock > q.c + .1); } else r.hold = inp.hold; if (r.stun > 0) r.hold = false;
      const v = r.hold ? M.SNEAK * (mineNow ? 1 : .86 + r.skill * .1) : 0; r.vz += (-v - r.vz) * (1 - Math.exp(-dt * (v ? 7 : 13))); if (r.back) continue; r.z += r.vz * dt; r.score = clamp(Math.round((M.START - r.z) / (M.START - M.GOAL) * 1000), 0, 999); if (r.z <= M.GOAL) { knocked(r, clock); r.vz = 0; continue; } if (on && clock > q.b + .16 && Math.abs(r.vz) > .28 && r.z < M.START - .3) { say('caught', r.o); r.vz = 0; r.stun = 1.35; r.z = M.START; } }
  },
  [BOUNCE](t, dt) {
    const B = S.B, u = clamp(clock / 40); while (S.bi < B.length && clock > B[S.bi] + M.NEAR) { for (const r of alive()) if (drives(r.o) && !S.hits[r.o].has(S.bi)) wobble(r, .27); S.bi++; } while ((S.bb ?? 0) < B.length && clock > B[S.bb ?? 0]) { S.bb = (S.bb ?? 0) + 1; view.dv -= .9; snd().thud(S.bb % 4 === 1 ? 7 : 3); if (S.bb % 2) spray(rn() * 6, rn() * 6, 0, 0, 5); }
    for (const r of alive()) { if (drives(r.o) && !hand(r)) { const i = S.bi, id = r.o + '.' + i; if (B[i] !== undefined && !(id in S.plan)) { const m = Math.random() < .06 + u * .4; S.plan[id] = m ? 1e9 : B[i] + rn() * (.16 + u * .16); } if (clock > S.plan[id]) { S.plan[id] = 1e9; tapped(r); } } if (drives(r.o)) { r.a = Math.max(0, r.a - dt * .03); if (r.a >= 1) knocked(r, clock); } }
    const r = Rs[me], n = B[S.bi], on = r && !r.out && n !== undefined && clock > -.5; S.cue.visible = S.cue2.visible = !!on; if (on) { const e = n - clock, lead = .8, s = .8 + Math.max(-.1, e) / lead * 2.1; S.cue.position.set(r.x, .03, r.z); S.cue.scale.setScalar(Math.min(3.4, s)); S.cue.material.opacity = clamp(1.7 - e / lead * 1.3); S.cue.material.color.set(Math.abs(e) < M.GOOD * 1.4 ? '#3dffa0' : '#ffffff'); S.cue2.position.set(r.x, .028, r.z); S.cue2.scale.setScalar(.8); }
  },
  [FISH](t, dt) {
    S.rain.forEach((q, i) => {
      const e = clock - q.t, L = S.live[i]; if (e < -M.DROP) return; if (!L) { if (e > 1.2 || S.gone[i] || S.ended?.[i]) return; const m = S.pool[q.k].pop() || (q.k < 2 ? P.herring(q.k) : q.k === M.ANVIL ? P.anvil() : P.boot()), d = P.disc(q.k < 2 ? '#0a2c44' : '#d92a16', .3), o = { m, d }; G.add(m); m.visible = true; d.position.set(q.x, .018, q.z); G.add(d); S.live[i] = o; return; }
      const end = S.gone[i] || e > (q.k < 2 ? 1.1 : .8); if (end) { L.m.visible = false; S.pool[q.k].push(L.m); G.remove(L.d); L.d.material.dispose(); delete S.live[i]; (S.ended ||= {})[i] = 1; if (!S.gone[i]) for (let n = 0; n < 6; n++) puff(q.x, .1, q.z, rn() * 3, 1, rn() * 3, .14, .4); return; }
      const f = Math.max(0, -e / M.DROP), rest = Math.max(0, e); L.m.position.set(q.x, f * f * 3 + f * 5 + (q.k < 2 ? .32 + Math.abs(Math.sin(rest * 9)) * .3 * (e > 0 ? 1 : 0) : q.k === M.ANVIL ? 0 : .1), q.z); L.m.rotation.set(q.k < 2 ? (e > 0 ? Math.sin(rest * 24) * .4 : -f * 5) : 0, q.r + f * 3, q.k === M.BOOT ? f * 9 : 0); L.m.scale.setScalar(q.k === M.ANVIL ? 1.25 : 1.1); L.d.scale.setScalar(.3 + .42 * (1 - f)); L.d.material.opacity = (.14 + .42 * (1 - f)) * (q.k > 1 && f < .5 ? .7 + .3 * Math.sin(t * 24) : 1);
      if (q.k > 1 && e > 0 && !L.hit) { L.hit = 1; spray(q.x, q.z, 0, 0, q.k === M.ANVIL ? 22 : 8, 1.4); snd().thud(q.k === M.ANVIL ? 8 : 4); if (q.k === M.ANVIL) view.dv -= .4; for (const r of Rs) if (drives(r.o) && Math.hypot(r.x - q.x, r.z - q.z) < (q.k === M.ANVIL ? .66 : .58)) { r.score = Math.max(0, r.score + M.WORTH[q.k]); r.stun = q.k === M.ANVIL ? 1.9 : .8; r.vx = r.vz = 0; say('flat', r.o, q.k); } }
      if (q.k < 2 && e > -.14) for (let j = 0; j < Rs.length; j++) { const r = Rs[(i + j) % Rs.length]; if (drives(r.o) && r.stun <= 0 && Math.hypot(r.x - q.x, r.z - q.z) < .82) { r.score += M.WORTH[q.k]; say('got', r.o, i); break; } }
    });
  },
  [EGG](t, dt) {
    for (const r of Rs) { if (r.out) continue; if (drives(r.o)) { let u; if (hand(r)) u = inp.u; else { if (!(r.next > clock)) { r.next = clock + .8 + Math.random() * 2; r.slip = Math.random() < .1 + clock * .009 ? .35 + Math.random() * .3 : 0; r.bias = rn() * .5; } if (r.slip > 0) r.slip -= dt; u = r.slip > 0 ? Math.sign(r.a) * .7 : -(r.a * 2.6 * r.skill + r.w * 1.05) + r.bias; } let left = dt; while (left > 1e-4 && !r.out) { const h = Math.min(.016, left); left -= h; if (M.roll(r, seed + r.o * 131, u, clock, h)) knocked(r, clock); } }
      const m = r.egg; m.position.set(r.x + r.a * .46, .38 - Math.abs(r.a) * .07, r.z + .6); m.rotation.set(.12, 0, -r.a * 1.5); }
    H.meter(Rs[me] && !Rs[me].out ? Rs[me].a : null);
  },
  [TUG](t, dt) {
    if (S.won < 0) for (const r of Rs) if (drives(r.o) && !hand(r)) { r.acc = (r.acc || 0) + dt * (3.6 + r.skill * 2.6 + Math.sin(clock * .9 + r.o * 2) * 1.6); while (r.acc > 1) { r.acc--; tapped(r); } }
    if (host) { if (S.won < 0) for (const r of Rs) { const d = Math.min(4, Math.max(0, r.score - S.seen[r.o])); S.seen[r.o] = r.score; S.p += (M.side(r.o) ? -1 : 1) * d * M.tug(S.size[M.side(r.o)], clock); } S.tp = S.p; if (S.won < 0 && (Math.abs(S.p) >= 1 || clock > M.MINIS[TUG].T - .3)) win(S.p >= 0 ? 0 : 1); } S.q = (S.q ?? 0) + ((S.tp ?? 0) - (S.q ?? 0)) * Math.min(1, dt * 7);
    const s = S.won, lost = s >= 0; if (lost) for (const r of Rs) if (M.side(r.o) !== s && !r.fate) { r.fate = 'hole'; r.t = 0; r.sx = r.x; r.sz = r.z; r.late = .15 + (r.o >> 1) * .5; r.out = clock; H.redraw(); if (r.o === me) try { navigator.vibrate?.(200); } catch {} } S.rope.position.z = S.q * .95 + (lost ? (s ? -1 : 1) * Math.min(3, (clock - S.wonAt) * 2.4) : 0) + Math.sin(t * 31) * .012; S.rope.rotation.y = Math.sin(t * 23) * .004; S.hole.set(clamp((clock + INTRO - .4) * 1.5), clock + INTRO - .4, t);
    const near = Math.abs(S.q), b = S.bite > 0 ? S.bite -= dt * 3 : 0, up = lost ? 1 : near; S.shark.position.set(0, -.75 + .75 * up + .12 * Math.sin(t * 2.2) + b * .3, 0); S.shark.rotation.order = 'YXZ'; S.shark.rotation.x = -.62 * up; S.shark.rotation.y = (me >= 0 && M.side(me) ? Math.PI : 0) + Math.sin(t * .9) * .5 * (1 - up); S.shark.open(b > 0 ? .1 : .35 + up * .6 + .14 * Math.sin(t * 9)); H.meter(null); H.tugOf(S.q, me);
  },
  [COPY](t, dt) {
    const D = S.D, q = D[S.ri], b = S.boss; S.bm.mt += dt; if (q) { const i = Math.floor((clock - q.a) / q.step), id = S.ri + '.' + i; if (i >= 0 && i < q.M.length && S.shown !== id) { S.shown = id; S.bm = { mt: 0, m: q.M[i] }; note(q.M[i]); H.lit(q.M[i]); if (!i) H.pop(`${q.M.length} moves. Watch!`); } if (clock > q.go && S.opened !== S.ri) { S.opened = S.ri; H.count('GO!'); snd().go(); S.got = Rs.map(() => 0); }
      if (clock > q.go) for (const r of alive()) if (drives(r.o) && !hand(r)) { const k = r.o + '.' + S.ri; S.plan[k] ??= { bad: Math.random() < .05 + S.ri * .075 ? Math.random() * q.M.length | 0 : -1, t: q.go + .3 + Math.random() * .4 }; const p = S.plan[k]; if (S.got[r.o] < q.M.length && clock > p.t) { p.t = clock + .28 + Math.random() * .24; const i = S.got[r.o]; dance1(r, i === p.bad ? (q.M[i] + 1 + (Math.random() * 3 | 0)) % 4 : q.M[i]); } }
      if (clock > q.end) { for (const r of alive()) if (drives(r.o) && S.got[r.o] < q.M.length) knocked(r, q.end); if (Rs[me] && !Rs[me].out && S.ri === 0) H.pop('Faster now!'); S.ri++; } }
    const [dx, dy, dyaw, roll] = MV(S.bm); b.x = dx * 1.5; b.y = 1.1 + dy * 1.2; b.yaw = dyaw; b.pose(t, dt); b.p.tilt.rotation.z += roll; if (S.bm.mt < .4) { b.p.fl[0].rotation.z = S.bm.m === 0 || S.bm.m === 2 ? -2.3 : -.4; b.p.fl[1].rotation.z = S.bm.m === 1 || S.bm.m === 2 ? 2.3 : .4; } const ro = Rs[me], my = q && ro && !ro.out && clock > q.go && clock < q.end && S.got[me] < q.M.length; H.pads(!!ro && !ro.out && clock > -.3, my, q ? S.got[me] : 0, q ? q.M.length : 0, my ? clamp((q.end - clock) / (q.end - q.go)) : 0);
  },
};
const note = m => snd().fish([0, 4, 7, 12][m]);
// The four dance moves: step left, step right, jump, spin. Gives how far across, how high, which way round and how much lean.
const MV = r => { const u = clamp(r.mt / .42), a = Math.sin(u * Math.PI); return u >= 1 ? [0, 0, 0, 0] : r.m === 0 ? [-.42 * a, .1 * a, 0, .42 * a] : r.m === 1 ? [.42 * a, .1 * a, 0, -.42 * a] : r.m === 2 ? [0, .75 * a, 0, 0] : [0, .15 * a, smooth(u) * 6.2832, 0]; };
function wobble(r, k) { r.a += k * (.8 + clamp(clock / 40) * .5); pens[r.o].feel('shock', .7); if (r.o === me) H.pop(r.a > .72 ? 'Nearly over!' : 'Missed!'); }
function moved(r, mv) { r.mt = 0; r.m = kind === COPY ? mv % 10 : 0; pens[r.o].sv += kind === TUG ? 1 : 2.4; }
function tapped(r) {                                           // one tap, whatever a tap means in this game
  if (r.out || clock < 0) return; if (kind === BOUNCE) { const [i, g] = M.judge(S.B, S.hits[r.o], clock); r.mv = (r.mv + 1) % 1000; moved(r); if (i < 0) return wobble(r, .16); S.hits[r.o].add(i); r.a = Math.max(0, r.a - (g === 2 ? .15 : .05)); if (r.o === me) { H.pop(g === 2 ? 'Perfect!' : 'Good'); snd().fish(g === 2 ? 9 : 4); if (g === 2) burst(r.x, .4, r.z, 7, 2.4); } }
  if (kind === TUG && S.won < 0) { r.score++; r.mv = (r.mv + 1) % 1000; moved(r); if (r.o === me && r.score % 2) snd().tick(); }
}
function dance1(r, m) { const q = S.D[S.ri]; if (!q || clock < q.go || S.got[r.o] >= q.M.length || r.out) return; r.mv = ((r.mv / 10 | 0) + 1) % 90 * 10 + m; moved(r, r.mv); if (q.M[S.got[r.o]] !== m) return knocked(r, q.end); S.got[r.o]++; if (r.o === me) { note(m); if (S.got[r.o] === q.M.length) { H.pop('Perfect!'); burst(r.x, 1.3, r.z, 12, 3); } } }
// ---- touches ---------------------------------------------------------------------------
export function partyTap() { const r = Rs[me]; if (!r || r.out || clock < 0 || stage3) return; if (ROAM(kind)) r.want = 1; else if (kind !== STATUE && kind !== EGG && kind !== COPY) tapped(r); }
export function partyMove(m) { const r = Rs[me], q = S.D?.[S.ri]; if (kind !== COPY || !r || r.out || !q || clock < q.go) return false; dance1(r, m); return true; }

// ---- every frame -----------------------------------------------------------------------
export function partyTick(t, dt, i, isHost) {
  if (!G) return; inp = i; host = isHost; view.shake *= Math.exp(-dt * 7); if (stage3) return podium(t, dt); const was = clock; clock = H.time() - INTRO;
  for (const q of [3, 2, 1]) if (was < -q * .8 && clock >= -q * .8) { H.count(q); snd().tick(); } if (was < 0 && clock >= 0) { H.count('GO!'); snd().go(); }
  if (clock >= 0 && ROAM(kind)) { let left = Math.min(dt, .1); while (left > 1e-4) { const h = Math.min(left, 1 / 60); left -= h; for (const r of Rs) { r.stun = Math.max(0, r.stun - h); r.dash = Math.max(0, r.dash - h); r.cd = Math.max(0, r.cd - h); if (!drives(r.o) || r.out) continue; const [x, z] = hand(r) ? [inp.x, inp.z] : BRAIN[kind](r); step(r, x, z, h, S.hold === r.o ? 4.5 : 3.85); } } } else for (const r of Rs) r.stun = Math.max(0, r.stun - dt);
  if (clock >= 0 || kind === EGG && 0 || kind === TUG || kind === COPY) TICK[kind](t, clock >= 0 ? dt : 0); else if (kind === EGG) for (const r of Rs) r.egg.position.set(r.x + r.a * .46, .38, r.z + .6); else if (kind === STATUE) { S.w.head.rotation.y = .12 * Math.sin(t); }
  for (const r of Rs) draw(r, t, dt); if (S.boss) { const b = S.boss.blob; b.position.x = S.boss.x; } aim(dt);
}
function draw(r, t, dt) {
  const k = pens[r.o], still = !ROAM(kind) && kind !== STATUE; r.mt += dt;
  if (!drives(r.o) && r.net && !r.fate) { const age = Math.min(.5, (performance.now() - r.net) / 1000 + .08), e = 1 - Math.exp(-dt * 12); if (!still) { const x = r.nx + r.vx * age, z = r.nz + r.vz * age, far = Math.hypot(x - r.x, z - r.z) > 3; if (!(kind === STATUE && r.back)) { r.x += (x - r.x) * (far ? 1 : e); r.z += (z - r.z) * (far ? 1 : e); } } r.a += (r.na - r.a) * e; }
  if (r.fate) fate(r, k, t, dt); else {
    const v = Math.hypot(r.vx, r.vz), slide = r.dash > 0 || (r.stun > 0 && v > 2.2 && kind !== STATUE); k.x = r.x; k.z = r.z; k.y = 0; if (kind !== HERRING || S.hold !== r.o) k.scared = 0; if (kind === BOUNCE) k.scared = r.a > .7 ? 1 : 0;
    if (r.back) { const b = r.back; b.t += dt; const u = clamp(b.t / .85); k.x = b.x + (r.hx - b.x) * u; k.z = b.z + (M.START - b.z) * u; k.y = Math.sin(u * Math.PI) * 3.4; k.spin = u * 12.566; if (u >= 1) { r.back = null; r.x = r.hx; k.spin = 0; k.bonk(8); k.dizzy = 1; k.bare(false); spray(k.x, k.z, 0, 0, 16); snd().thud(6); } }
    if (kind === TUG) { k.z = r.z + (S.q || 0) * .95; k.yaw = M.side(r.o) ? 0 : Math.PI; }
    if (kind === BOUNCE && r.mt < .3) k.y = Math.sin(r.mt / .3 * Math.PI) * .42; let m = null; if (kind === COPY) { m = MV(r); k.x += m[0]; k.y += m[1]; }
    if (!still && v > .3 && !slide && !r.back) k.yaw += wrapAng(Math.atan2(r.vx, r.vz) - k.yaw) * Math.min(1, dt * 12); if (kind === STATUE && !r.back) k.yaw = Math.PI; if (S.hold === r.o && r.o !== me) k.feel('shock', .3);
    k.pose(t, dt, slide ? r.vx : 0, slide ? r.vz : 0); if (!slide && !r.back) waddle(k, t, v * (kind === STATUE ? 1.4 : 1)); if (m) { k.p.tilt.rotation.z += m[3]; k.p.g.rotation.y += m[2]; if (r.mt < .4) { k.p.fl[0].rotation.z = r.m === 0 || r.m === 2 ? -2.3 : -.4; k.p.fl[1].rotation.z = r.m === 1 || r.m === 2 ? 2.3 : .4; } }
    if (kind === BOUNCE) k.p.tilt.rotation.z += Math.sin(t * (6 + r.a * 5) + r.o) * r.a * .62; if (kind === EGG) { k.p.tilt.rotation.z += -r.a * .5; k.p.head.rotation.x = .5; k.p.fl[0].rotation.z = -1.1 + r.a * .7; k.p.fl[1].rotation.z = 1.1 + r.a * .7; } if (kind === TUG) { k.p.tilt.rotation.x -= .42 + .16 * Math.max(0, 1 - r.mt * 7); k.p.fl[0].rotation.set(-1.2, 0, -.35); k.p.fl[1].rotation.set(-1.2, 0, .35); if (Math.random() < dt * 5) spray(k.x, k.z, 0, 0, 1); }
    if (kind === STATUE && S.on && !r.back) { k.p.fl[0].rotation.z = r.o % 2 ? -2.2 : -.9; k.p.fl[1].rotation.z = r.o % 3 ? 1.6 : .3; k.p.tilt.rotation.z = [.16, -.2, .1][r.o % 3]; }
    if (r.flat > 0) { r.flat -= dt; const u = 1.9 - r.flat, q = u < 1.15 ? .13 : 1 + .75 * Math.exp(-(u - 1.15) * 5) * Math.cos((u - 1.15) * 24) - .87 * Math.exp(-(u - 1.15) * 22), w = 1 + (1 - clamp(q)) * .55; k.p.g.scale.set(w, Math.max(.1, q), w); k.feel('ko', .2); }
  }
  const b = k.blob, high = k.y > 3; b.visible = !k.hidden && !k.floating && !high; b.position.x = k.x; b.position.z = k.z; k.ring.visible = b.visible && !(r.fate && r.fate !== 'goal'); k.ring.position.x = k.x; k.ring.position.z = k.z; const s = r.o === me ? .66 + .03 * Math.sin(t * 5) : .6; k.ring.scale.setScalar(s);
}
function aim(dt, snap) {                                      // the camera
  const asp = innerWidth / innerHeight, tall = asp < 1, m = Rs[me], live = m && !m.out && !m.back, half = Math.tan(25 * Math.PI / 180) * asp; let p, l, fov = 50;
  if (ROAM(kind)) { const w = tall ? (live ? 4 : 5) : 0, d = tall ? w / half : 13.5, k = tall && live ? clamp(1 - w / (R + .6)) : 0, x = live && tall ? m.x * (k + .12) : 0, z = live && tall ? m.z * .22 : 0, a = tall ? .98 : .86; l = [x, 0, z + .3]; p = [x, Math.sin(a) * d, z + .3 + Math.cos(a) * d]; }
  else if (kind === STATUE) { const z = live ? m.z : 3, x = m ? m.x : 0; p = [x * .55, tall ? 5.7 : 3.9, z + (tall ? 8.8 : 6)]; l = [x * .3, tall ? .7 : 1, z - 4.4]; fov = 54; }
  else if (kind === TUG) { const s = m && M.side(m.o) ? -1 : 1; p = [s * (tall ? 3.4 : 7.5), tall ? 9.6 : 6.4, s * (tall ? 10.2 : 7)]; l = [0, 0, s * (tall ? 1 : .5)]; }
  else if (kind === BOUNCE) { p = [0, tall ? 7.6 : 5.6, tall ? 11.6 : 8.8]; l = [0, .3, .2]; }
  else if (kind === COPY) { p = [0, tall ? 5.4 : 4.2, tall ? 12.6 : 9.6]; l = [0, tall ? .5 : 1.2, 0]; } else { p = [0, tall ? 3.6 : 3, tall ? 10.4 : 8.4]; l = [0, tall ? .5 : .9, 0]; }
  if (!eye || snap) eye = { p: [...p], l: [...l] }; const e = 1 - Math.exp(-(dt || 0) * 4.5); for (let i = 0; i < 3; i++) { eye.p[i] += (p[i] - eye.p[i]) * e; eye.l[i] += (l[i] - eye.l[i]) * e; } const s = view.shake; view.mode = 'race'; view.fovR = fov; view.track = { p: eye.p.map(x => x + rn() * s), l: eye.l, w: 1 };
}
// ---- afterwards: everybody lines up, best in front --------------------------------------------
const MARK = [[0, 1.9], [-1.45, .7], [1.45, .7], [-2.1, -1], [2.1, -1], [0, -1.3]];
export function partyStand(order, over) { if (!G || stage3) return; stage3 = { order, over, t: 0, hop: {} }; [...G.children].forEach(c => { if (!pens.some(k => k.ring === c)) drop(c); }); if (S.boss) S.boss.show(false), S.boss.blob.visible = false; H.meter(null); H.pads(false); pens.forEach(k => { k.bare(false); k.whole(); k.effect(''); k.show(true); Object.assign(k, { floating: false, spin: 0, scared: 0, dizzy: 0, roll: 0, mindT: 0, cheer: 0, lie: 0 }); k.p.g.scale.setScalar(1); }); }
function podium(t, dt) {
  const s = stage3; s.t += dt; s.order.forEach((o, i) => { const k = pens[o]; if (!k) return; const [x, z] = MARK[i], up = 1 - clamp((s.t - .1 - i * .13) / .42); k.x = x; k.z = z; k.y = 3.4 * up * up; k.yaw = k.face = i === 1 ? .2 : i === 2 ? -.2 : 0; if (up <= 0 && !s.hop[i]) { s.hop[i] = 1; k.sv = -8; H.snd.thud(3); spray(x, z, 0, 0, 10); if (!i) { burst(x, 1.7, z, 40, 6); confetti(0, 0, s.over ? 150 : 50); H.snd.win(); } else k.feel(i === s.order.length - 1 ? 'sad' : i === 1 ? 'angry' : 'smug', 2); } k.cheer = !i && up <= 0 ? 1 : 0; if (i && up <= 0 && !(k.moodT > 0) && s.t > 1 + i * .4 && Math.random() < dt * .5) k.emote(i === s.order.length - 1 ? 1 : [2, 4, 3][i % 3], k.face); k.pose(t, dt); k.blob.visible = up < .4; k.blob.position.x = x; k.blob.position.z = z; k.ring.visible = false; });
  if (s.over && s.t < 12 && Math.random() < dt * 5) burst(rn() * 6, 3.5, rn() * 3, 9, 3); const tall = innerWidth < innerHeight, e = 1 - (1 - clamp(s.t / 1.3)) ** 3; view.mode = 'race'; view.fovR = tall ? 56 : 44; view.track = { p: [Math.sin(t * .3) * .8, 3.1 + (1 - e) * 2, (tall ? 11.4 : 9.4) + (1 - e) * 4], l: [tall ? 0 : 2.6, tall ? -1.9 : .8, 0], w: 1 };
}
