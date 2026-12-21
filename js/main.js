import * as T from 'three';
import { COLORS, MAPS, DEFAULTS, RULES } from './config.js';
import { makeSim, step, run, onIce, botAim, DT } from './sim.js';
import { net, web } from './link.js?v=4';
import { scene, frame, view, buildFloe, showWarn, spray, splash, toIce, stats } from './world.js';
import { Penguin, snowball } from './penguin.js';

const $ = id => document.getElementById(id), now = () => performance.now() / 1000;
const keep = (s, k, v) => { try { return v === undefined ? s.getItem(k) : s.setItem(k, v); } catch { return null; } };
const uid = n => Array.from({ length: n }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join('');
let pid = keep(sessionStorage, 'lf-pid'); if (!pid) keep(sessionStorage, 'lf-pid', pid = uid(10));
const born = Date.now(); $('nick').value = keep(localStorage, 'lf-nick') || '';
const nick = () => $('nick').value.trim().slice(0, 12) || 'Player';

// ---- shared game state ------------------------------------------------------
// g is the whole match. One phone (g.host) writes it; the others follow the newest copy.
let g = null, code = null, solo = false, gAt = 0, aims = {}, locked = false, sim = null, acc = 0, phaseEnd = 0, botPlans = {}, joinAt = 0, lostAt = 0;
const turnly = () => g.set.turns !== 0, canAim = o => o >= 0 && (!turnly() || g.act === o);
const isHost = () => g && g.host === pid, mine = () => g ? g.pl.findIndex(p => p.id === pid) : -1;
const q3 = x => Math.round(x * 1000) / 1000, key = () => `${g.id}.${g.rd}.${g.T}`;
const alive = (o, P = g.P) => P.filter(p => p[0] === o && p[3]).length;
const away = () => net.peers().filter(p => p.code === code);
function push(patch) { const prev = g; g = { ...g, ...patch, v: g.v + 1 }; if (!solo) net.publish({ g }); enter(prev); }
const save = () => web && !solo && g && keep(sessionStorage, 'lf-g', JSON.stringify({ g, code }));
function me() { net.publish({ pid, nick: nick(), code: solo ? null : code, born, ...(g && isHost() && !solo ? { g } : {}) }); }

function create(practice) {
  audio(); solo = practice; code = practice ? 'BOTS' : uid(4); aims = {};
  const set = { ...DEFAULTS, bots: practice ? 3 : 0 }; try { Object.assign(set, JSON.parse(keep(localStorage, 'lf-set2') || '{}'), { bots: set.bots }); } catch {}
  if (!MAPS[set.map]) set.map = 0;
  g = { v: 0, id: uid(5), host: pid, ph: 'lobby', set, pl: [], rd: 0, T: 0, R: 7, R0: 7, P: [], A: [], S: [] }; me(); push({ pl: roster() });
}
function join(c) { audio(); c = c.trim().toUpperCase(); if (c.length !== 4) return say('Codes are four letters.'); if (!net.live()) return say('Not connected to other phones yet.'); solo = false; code = c; g = null; aims = {}; joinAt = now(); me(); say('Looking for game ' + c + '…'); sync(); }
const invite = () => { const m = /^#([A-Za-z]{4})$/.exec(location.hash); return m ? m[1].toUpperCase() : null; };
const setHash = c => { if (web) try { history.replaceState(null, '', c ? '#' + c : location.pathname); } catch {} };
function leave(keepLink) { code = null; g = null; solo = false; sim = null; joinAt = 0; clearStage(); if (keepLink !== true) setHash(null); keep(sessionStorage, 'lf-g', ''); net.publish({ code: null, g: null, aim: null }); show('home'); home(); }
const say = t => { $('netmsg').textContent = t; };
function roster() {
  const ps = [{ id: pid, n: nick(), t: born }, ...(solo ? [] : away().map(p => ({ id: p.pid, n: String(p.nick).slice(0, 12), t: +p.born || 0 })))];
  const old = g.pl.filter(p => !p.b).map(p => ps.find(x => x.id === p.id)).filter(Boolean), all = [...old, ...ps.filter(p => !old.includes(p)).sort((a, b) => a.t - b.t)].slice(0, RULES.maxPlayers);
  const bots = ['Pebble', 'Biscuit', 'Admiral', 'Squid', 'Waffles'].slice(0, Math.min(g.set.bots, RULES.maxPlayers - all.length));
  return [...all.map(p => ({ id: p.id, n: p.n, s: 0, k: 0 })), ...bots.map((n, i) => ({ id: 'bot' + i, n, b: 1, s: 0, k: 0 }))];
}
function valid(s) { return s && typeof s === 'object' && Number.isFinite(s.v) && Array.isArray(s.pl) && s.pl.length <= 6 && Array.isArray(s.P) && s.P.length <= 24 && s.set && MAPS[s.set.map] && ['lobby', 'aim', 'slide', 'round', 'over'].includes(s.ph); }
function sync() {                                             // called whenever any phone's state changes
  if (!code || solo) { home(); return; }
  let best = null; for (const p of away()) if (valid(p.g) && (!best || p.g.v > best.v || (p.g.v === best.v && p.g.host < best.host))) best = p.g;
  if (best && (!g || best.v > g.v || (best.v === g.v && best.host < g.host))) { const prev = g; g = best; joinAt = 0; net.publish({ g: null }); enter(prev); }
}

// ---- the host's side: rules and turns ------------------------------------------
function startMatch() { if (g.pl.length < 2) return; push({ id: uid(5), rd: 0, pl: g.pl.map(p => ({ ...p, s: 0, k: 0 })), ...round(1) }); }
function round(rd) {
  const n = g.pl.length, R0 = q3(RULES.radius[n] * g.set.size / 100), k = RULES.penguins[n], P = [], map = MAPS[g.set.map];
  for (let o = 0; o < n; o++) { const a = homeAngle(o, n), r = R0 * (n > 4 ? .7 : .62); for (let i = 0; i < k; i++) { const w = (i - (k - 1) / 2) * Math.min(1.6, R0 * .24); let x = Math.cos(a) * r - Math.sin(a) * w, z = Math.sin(a) * r + Math.cos(a) * w; for (let j = 0; j < 30 && !onIce(map, R0 * .93, x, z); j++) { x *= .96; z *= .96; } P.push([o, q3(x), q3(z), 1]); } }
  return { ph: 'aim', rd, T: 1, act: (rd - 1) % n, first: (rd - 1) % n, R0, R: R0, next: R0, P, A: [], S: [], W: -1 };
}
const homeAngle = (o, n) => Math.PI / 2 + o / n * 2 * Math.PI;
const shrink = R => q3(Math.max(RULES.minRadius + MAPS[g.set.map].hole, R * (1 - g.set.melt / 100)));
const clampAim = v => { let x = +v?.[0] || 0, z = +v?.[1] || 0; const m = Math.sqrt(x * x + z * z); if (!Number.isFinite(m)) return [0, 0]; if (m > RULES.launch) { x *= RULES.launch / m; z *= RULES.launch / m; } return [q3(x), q3(z)]; };
function tick() {
  if (!g) { if (joinAt && now() - joinAt > (web ? 75 : 14)) { const c = code; leave(true); say('Game ' + c + ' isn’t open right now. Ask for a new link, or try again.'); } else if (joinAt && web && now() - joinAt > 8) say(net.relays() ? 'Connected, but that game isn’t showing up yet. Ask for a fresh link if this keeps up.' : 'This phone can’t reach the game service. Check your connection or try cell data.'); return; }
  const el = now() - gAt;
  if (!isHost()) {                                            // host vanished or stalled: the next player takes over
    const ps = away(), here = ps.map(p => p.pid), boss = ps.find(p => p.pid === g.host), gone = !boss || !valid(boss.g), stuck = (g.ph === 'aim' && el > g.set.time + 9) || (g.ph === 'slide' && el > 15) || (g.ph === 'round' && el > 12);
    if (!gone && !stuck) { lostAt = 0; return; } lostAt ||= now(); if (now() - lostAt < (web && g.ph === 'lobby' ? 20 : 5) || !net.connected()) return;
    const heir = g.pl.find(p => !p.b && p.id !== g.host && (p.id === pid || here.includes(p.id))); if (heir?.id === pid) { lostAt = 0; push({ host: pid }); } return;
  }
  if (web && !solo && !net.connected()) return;               // don't judge who is here until the first reply is in
  if (g.ph === 'lobby') { const r = roster(); if (JSON.stringify(r) !== JSON.stringify(g.pl)) push({ pl: r }); }
  else if (g.ph === 'aim') {
    if (turnly()) return hostTurn(el);
    const n = g.P.findIndex((p, i) => p[3] && g.pl[p[0]].b && !botPlans[i]); if (n >= 0) botPlans[n] = botAim(g, n);
    const ps = away(), act = {}; let all = n < 0;
    g.pl.forEach((p, o) => { if (p.b) return; if (p.id === pid) { act[o] = { a: aims, l: locked }; if (!locked) all = false; return; } const x = ps.find(q => q.pid === p.id); if (!x) return; if (x.aim?.k === key()) act[o] = { a: x.aim.a || {}, l: x.aim.l }; if (!act[o]?.l) all = false; });
    if (!all && el < g.set.time + (solo ? 0 : .9)) return;
    const S = []; g.pl.forEach((p, o) => { if (alive(o)) return; let v = p.b ? null : act[o]?.a?.s; if (p.b) { const t = g.P.filter(q => q[3]); const [x, z] = ballHome(o), k = t[Math.random() * t.length | 0]; if (k) { const d = Math.hypot(k[1] - x, k[2] - z) || 1; v = [(k[1] - x) / d * 9, (k[2] - z) / d * 9]; } } if (!v) return; v = clampAim(v); const [x, z] = ballHome(o); S.push([o, q3(x), q3(z), v[0], v[1]]); });
    push({ ph: 'slide', S, A: g.P.map((p, i) => !p[3] ? 0 : g.pl[p[0]].b ? clampAim(botPlans[i]) : clampAim(act[p[0]]?.a?.[i])) });
  } else if (g.ph === 'slide') {
    if (!phaseEnd) phaseEnd = run(g).t + 1.3; if (el < phaseEnd) return;
    const s = run(g), here = away().map(p => p.pid);
    // anyone who dropped off is played by a bot (b: 2) until they come back
    const pl = g.pl.map(p => { const ok = p.id === pid || here.includes(p.id); return { ...p, b: p.b === 1 ? 1 : ok ? 0 : 2 }; }); s.events.forEach(e => { if (e.k === 'fall' && !e.b.ball && e.by >= 0 && e.by !== e.b.o) pl[e.by].k++; });
    let P = g.P.map((p, i) => [p[0], q3(s.B[i].x), q3(s.B[i].z), s.B[i].on ? 1 : 0]);
    const left = () => [...new Set(P.filter(p => p[3]).map(p => p[0]))]; let R = g.R, L = left();
    if (turnly()) return L.length > 1 ? next(P, pl) : endRound(P, R, pl, L);
    if (L.length > 1) { R = shrink(g.R); P = P.map(p => [p[0], p[1], p[2], p[3] && onIce(MAPS[g.set.map], R, p[1], p[2]) ? 1 : 0]); L = left(); }
    if (L.length > 1) return push({ ph: 'aim', T: g.T + 1, P, R, pl, A: [], S: [], next: shrink(R) });
    endRound(P, R, pl, L);
  } else if (g.ph === 'round' && el > 3.8) push(round(g.rd + 1));
}
// one player at a time: they launch one penguin, or one snowball if they are out
function hostTurn(el) {
  const o = g.act, p = g.pl[o], out = !alive(o); let a = null, go = false;
  if (p.b) {
    if (el < 1.1) return; go = true;
    if (out) { const t = g.P.filter(q => q[3]), [x, z] = ballHome(o), k = t[Math.random() * t.length | 0], d = Math.hypot(k[1] - x, k[2] - z) || 1; a = { s: [(k[1] - x) / d * 9, (k[2] - z) / d * 9] }; }
    else { const own = g.P.map((q, i) => i).filter(i => g.P[i][0] === o && g.P[i][3]), i = own[Math.random() * own.length | 0]; a = { [i]: botAim(g, i, 22, true) }; }
  } else if (p.id === pid) { a = aims; go = locked; }
  else { const x = away().find(q => q.pid === p.id); if (x?.aim?.k === key()) { a = x.aim.a; go = !!x.aim.l; } else if (!x && el > 8) go = true; }
  if (!go && el < g.set.time + (solo ? 0 : 2.5)) return;
  const i = out ? -1 : g.P.findIndex((q, j) => q[0] === o && q[3] && a?.[j]), v = clampAim(out ? a?.s : a?.[i]);
  if (!v[0] && !v[1]) return next(g.P, g.pl);
  const [x, z] = ballHome(o); push({ ph: 'slide', S: out ? [[o, q3(x), q3(z), v[0], v[1]]] : [], A: g.P.map((q, j) => j === i ? v : 0) });
}
function next(P, pl) {                                        // pass the turn; the ice breaks once everyone has been
  const n = pl.length, act = (g.act + 1) % n, wrap = act === g.first; let R = g.R;
  if (wrap) { R = shrink(g.R); P = P.map(p => [p[0], p[1], p[2], p[3] && onIce(MAPS[g.set.map], R, p[1], p[2]) ? 1 : 0]); const L = [...new Set(P.filter(p => p[3]).map(p => p[0]))]; if (L.length < 2) return endRound(P, R, pl, L); }
  push({ ph: 'aim', T: g.T + 1, act, P, R, pl, A: [], S: [], next: shrink(R) });
}
function endRound(P, R, pl, L) { const W = L.length ? L[0] : -1; pl = pl.map(p => ({ ...p })); if (W >= 0) pl[W].s++; push({ ph: W >= 0 && pl[W].s >= g.set.win ? 'over' : 'round', P, R, pl, W, A: [], S: [] }); }
const ballHome = o => { const a = homeAngle(o, g.pl.length), r = g.R + 1.15; return [Math.cos(a) * r, Math.sin(a) * r]; };

// ---- every phone: show whatever phase the match is in ------------------------------
let pens = [], balls = [], rings = [], falls = [], stageKey = '';
function clearStage() { pens.forEach(p => p.dispose()); balls.forEach(b => scene.remove(b)); rings.forEach(r => scene.remove(r)); falls = []; pens = []; balls = []; rings = []; stageKey = ''; arrows.forEach(a => a.visible = false); ballMesh && (ballMesh.visible = false); showWarn(0); }
const ringG = new T.RingGeometry(.56, .66, 40).rotateX(-Math.PI / 2), ringM = COLORS.map(c => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .95, depthWrite: false, toneMapped: false }));
function stage() {
  clearStage(); stageKey = g.id + g.rd; const n = g.pl.length;
  g.P.forEach(p => { const k = new Penguin(scene, p[0]); k.x = p[1]; k.z = p[2]; k.yaw = Math.atan2(-p[1], -p[2]); k.show(!!p[3]); k.dead = !p[3]; pens.push(k); const r = new T.Mesh(ringG, ringM[p[0]]); r.position.y = .02; r.renderOrder = 2; r.visible = false; scene.add(r); rings.push(r); });
  const i = mine(); view.az = homeAngle(Math.max(0, i), n);
}
function drop(i, vx, vz) { const k = pens[i]; if (!k || k.dead) return; k.dead = true; falls.push({ k, vx, vz, vy: .6, t: 0, wet: false }); }
function enter(prev) {
  gAt = now(); phaseEnd = 0; lostAt = 0; save(); const set = g.set;
  if (g.ph === 'lobby') { if (prev?.ph !== 'lobby') { clearStage(); view.mode = 'home'; } if (prev?.set?.map !== set.map || prev?.ph !== 'lobby') buildFloe(set.map, 6.6, 6.6); demo(true); show('lobby'); lobby(); return; }
  demo(false); show('hud'); $('ban').hidden = true;
  if (stageKey !== g.id + g.rd) { sim = null; buildFloe(set.map, g.R0, g.R); stage(); }
  if (g.ph === 'aim') {
    sim = null; if (prev?.host === g.host || !prev) botPlans = {}; aims = {}; locked = false; view.mode = 'aim'; balls.forEach(b => scene.remove(b)); balls = [];
    if (prev && prev.R !== g.R && prev.id === g.id && prev.rd === g.rd) { buildFloe(set.map, g.R0, g.R, true); snd.crack(); view.shake = .25; }
    g.P.forEach((p, i) => { if (p[3]) { pens[i].x = p[1]; pens[i].z = p[2]; } else drop(i, 0, 0); }); showWarn(g.next < g.R ? g.next : g.T === 1 ? shrink(g.R) : 0); botPlans = {};
    if (turnly() && g.act === mine()) { snd.turn(); try { navigator.vibrate?.(40); } catch {} }
    if (!solo) net.publish({ aim: { k: key(), a: {}, l: false } });
    if (g.T === 1) banner('Round ' + g.rd, 'First to ' + set.win, 1.5);
  }
  if (g.ph === 'slide') { sim = makeSim(g); acc = 0; view.mode = 'slide'; showWarn(0); balls.forEach(b => scene.remove(b)); balls = sim.B.filter(b => b.ball).map(b => { const m = snowball(); m.position.set(b.x, .36, b.z); m.b = b; scene.add(m); return m; }); snd.go(); }
  if (g.ph === 'round' || g.ph === 'over') { sim = null; g.P.forEach((p, i) => p[3] || drop(i, 0, 0)); showWarn(0); const w = g.pl[g.W], best = [...g.pl].sort((a, b) => b.k - a.k)[0];
    if (g.ph === 'over') { banner(w.n + ' wins!', best.k ? `Most knockouts: ${best.n}, ${best.k}` : '', 0, isHost()); snd.win(); } else banner(w ? w.n + ' takes it' : 'Everybody’s wet', w ? `${w.s} of ${set.win}` : 'No point this round', 3.6); }
  chips(); hint();
}
let banT; function banner(h, p, s, again) { $('banH').textContent = h; $('banP').textContent = p; $('bAgain').hidden = !again; $('ban').hidden = false; clearTimeout(banT); if (s) banT = setTimeout(() => $('ban').hidden = true, s * 1000); }
function feed(t) { const d = document.createElement('div'); d.textContent = t; $('feed').append(d); setTimeout(() => d.remove(), 3600); while ($('feed').children.length > 3) $('feed').firstChild.remove(); }
function onEvent(e) {
  if (e.k === 'hit' && e.f > .5) { spray(e.x, e.z, 0, 0, Math.min(14, e.f * 2 | 0), Math.min(1.8, e.f / 4)); snd.thud(e.f); view.shake = Math.max(view.shake, Math.min(.16, e.f * .016)); }
  if (e.k === 'rock') { spray(e.x, e.z, 0, 0, 8); snd.thud(e.f * .8); }
  if (e.k === 'fall' && !e.b.ball) { drop(e.b.i, e.b.vx, e.b.vz); const a = g.pl[e.b.o], b = g.pl[e.by]; feed(b && e.by !== e.b.o ? `${b.n} dunked ${a.n}` : `${a.n} slipped off`); }
}

// ---- aiming --------------------------------------------------------------------
const arrows = [], arrG = (() => { const s = new T.Shape(); s.moveTo(-.1, .62); s.lineTo(-.15, 1); s.lineTo(-.36, 1); s.lineTo(0, 1.5); s.lineTo(.36, 1); s.lineTo(.15, 1); s.lineTo(.1, .62); return new T.ShapeGeometry(s).rotateX(Math.PI / 2); })();
let ballMesh; function arrow(n) { while (arrows.length <= n) { const m = new T.Mesh(arrG.clone(), new T.MeshBasicMaterial({ color: '#fff', side: T.DoubleSide, transparent: true, opacity: .93, depthWrite: false, toneMapped: false })); m.renderOrder = 4; m.position.y = .03; scene.add(m); arrows.push(m); } return arrows[n]; }
function setArrow(n, x, z, v, col) { const a = arrow(n), p = Math.hypot(v[0], v[1]); a.visible = p > .6; if (!a.visible) return; const L = .4 + p / RULES.launch * 2.6, q = a.geometry.attributes.position, s = arrG.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, s.getZ(i) >= .99 ? s.getZ(i) - 1 + .62 + L : s.getZ(i)); q.needsUpdate = true; a.geometry.boundingSphere = null; a.frustumCulled = false; a.position.set(x, .035, z); a.rotation.y = Math.atan2(v[0], v[1]); a.material.color.set(col); }
let drag = null; const canvas = $('view');
canvas.addEventListener('pointerdown', e => {
  audio(); if (g?.ph !== 'aim' || locked || !canAim(mine())) return; const p = toIce(e.clientX, e.clientY); if (!p) return; const o = mine(); let best = null, bd = 2.2;
  if (alive(o)) g.P.forEach((q, i) => { if (q[0] !== o || !q[3]) return; const d = Math.hypot(q[1] - p[0], q[2] - p[1]); if (d < bd) { bd = d; best = i; } }); else if (Math.hypot(ballHome(o)[0] - p[0], ballHome(o)[1] - p[1]) < 3) best = 's';
  if (best === null) return; if (turnly()) aims = {}; drag = { i: best, id: e.pointerId }; canvas.setPointerCapture(e.pointerId); e.preventDefault();
});
canvas.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id || g?.ph !== 'aim') return; const p = toIce(e.clientX, e.clientY); if (!p) return; const [x, z] = drag.i === 's' ? ballHome(mine()) : [g.P[drag.i][1], g.P[drag.i][2]];
  let dx = p[0] - x, dz = p[1] - z; const d = Math.hypot(dx, dz), pw = Math.min(1, Math.max(0, d - .5) / 3.4) * RULES.launch; aims[drag.i] = d < .6 ? [0, 0] : [q3(dx / d * pw), q3(dz / d * pw)]; hint();
});
const drop1 = e => { if (drag && e.pointerId === drag.id) { drag = null; sendAim(); } }; canvas.addEventListener('pointerup', drop1); canvas.addEventListener('pointercancel', drop1);
function sendAim() { if (!solo && g?.ph === 'aim') net.publish({ aim: { k: key(), a: aims, l: locked } }); }
$('bLock').onclick = () => { if (g?.ph !== 'aim' || (turnly() && locked)) return; locked = !locked; drag = null; sendAim(); snd.tick(); hint(); };
function hint() {
  if (!g) return; const o = mine(), aim = g.ph === 'aim', b = $('bLock'); const solo1 = turnly(), my = canAim(o), aimed = Object.values(aims).some(v => v[0] || v[1]); b.hidden = !aim || !my || (solo1 && locked); b.textContent = solo1 ? (aimed ? 'Launch' : 'Skip my turn') : locked ? 'Change my aim' : 'Lock in';
  $('turn').textContent = aim && solo1 ? (my ? 'Your turn' : g.pl[g.act].n + '’s turn') : ''; $('turn').style.color = aim && solo1 ? `color-mix(in srgb, ${COLORS[g.act]} 45%, white)` : '';
  b.style.background = locked ? 'rgba(6,28,40,.8)' : ''; b.style.color = locked ? '#fff' : '';
  $('hint').textContent = !aim ? '' : o < 0 ? 'Watching. You’ll be in the next match.' : solo1 && !my ? '' : solo1 && locked ? 'Away you go…' : solo1 && alive(o) && !aimed ? 'Drag from one of your penguins. Longer is harder.' : locked ? 'Locked in. Waiting for the others.' : !alive(o) ? 'You’re out, but you still get a snowball. Drag it to throw.' : Object.keys(aims).length ? 'The dashed ring marks where the ice breaks next.' : 'Drag from a penguin to aim. Longer is harder.';
}
function chips() { const c = $('chips'); c.replaceChildren(...g.pl.map((p, o) => { const d = document.createElement('div'); d.className = (p.id === pid ? 'me ' : '') + (g.ph === 'aim' && turnly() && g.act === o ? 'up ' : '') + (g.P.length && !alive(o) ? 'out' : ''); const i = document.createElement('i'); i.className = 'd'; i.style.background = COLORS[o]; const b = document.createElement('b'); b.textContent = p.s; d.append(i, p.n, b); return d; })); }

// ---- lobby and home ----------------------------------------------------------------
function show(id) { for (const s of ['home', 'lobby', 'hud']) $(s).hidden = s !== id; if (id !== 'hud') $('ban').hidden = true; if (id === 'home') { view.mode = 'home'; demo(true); } }
const SL = [['size', 'Floe size', 80, 130, 5, '%'], ['slip', 'Slipperiness', 0, 100, 5, ''], ['melt', 'Melt speed', 0, 25, 1, '%'], ['time', 'Aim time', 5, 40, 5, 's'], ['win', 'Rounds to win', 1, 7, 1, '']];
$('maps').append(...MAPS.map((m, i) => { const b = document.createElement('button'); b.style.backgroundImage = `linear-gradient(transparent,rgba(3,25,38,.75)),url(tex/${m.sky}_t.jpg)`; b.append(m.name); const s = document.createElement('span'); s.textContent = m.blurb; b.append(s); b.onclick = () => tune({ map: i }); return b; }));
$('sl').append(...SL.map(([k, n, a, z, st, u]) => { const l = document.createElement('label'); l.className = 'sl'; l.append(n); const r = Object.assign(document.createElement('input'), { type: 'range', min: a, max: z, step: st, id: 's-' + k }), o = document.createElement('output'); r.oninput = () => { o.textContent = r.value + u; }; r.onchange = () => tune({ [k]: +r.value }); l.append(r, o); return l; }));
function tune(p) { if (!isHost() || g.ph !== 'lobby') return; const set = { ...g.set, ...p }; keep(localStorage, 'lf-set2', JSON.stringify(set)); push({ set }); }
function lobby() {
  const h = isHost(); $('codeRow').hidden = solo; $('lcode').textContent = code; $('bLink').hidden = !web; $('ltip').hidden = web; if (!solo) setHash(code); $('t1').setAttribute('aria-pressed', turnly()); $('t0').setAttribute('aria-pressed', !turnly()); $('hostOnly').style.display = h ? 'grid' : 'none'; $('wait').hidden = h; $('wait').textContent = `Waiting for the host to start. Map: ${MAPS[g.set.map].name}.`;
  $('lp').replaceChildren(...g.pl.map((p, o) => { const d = document.createElement('div'), i = document.createElement('i'); i.className = 'd'; i.style.background = COLORS[o]; d.append(i, p.n + (p.id === pid ? ' (you)' : p.b ? ' (bot)' : '')); return d; }));
  $('bn').textContent = g.set.bots; [...$('maps').children].forEach((b, i) => b.setAttribute('aria-pressed', i === g.set.map)); for (const [k, , , , , u] of SL) { const r = $('s-' + k); if (document.activeElement !== r) r.value = g.set[k]; r.nextSibling.textContent = r.value + u; }
  $('bStart').disabled = g.pl.length < 2; $('bStart').textContent = g.pl.length < 2 ? 'Add a bot or wait for a friend' : 'Start';
}
function home() {
  if ($('home').hidden) return; const inv = web && invite(); $('bInvite').hidden = !inv; $('rowNew').hidden = $('rowCode').hidden = !!inv; if (inv) { $('bInvite').textContent = joinAt ? 'Joining…' : 'Join game ' + inv; $('bInvite').disabled = !!joinAt; } const games = net.peers().filter(p => p.code && valid(p.g) && p.g.host === p.pid);
  $('open').replaceChildren(...games.slice(0, 4).map(p => { const b = document.createElement('button'), s = document.createElement('span'); b.append(`Join ${String(p.nick).slice(0, 12)}’s game`); s.textContent = p.g.pl.length + ' in'; b.append(s); b.onclick = () => join(String(p.code)); return b; }));
}
$('bInvite').onclick = () => { join(invite()); home(); }; addEventListener('hashchange', () => { if (!g) home(); });
$('bLink').onclick = async () => { const url = location.origin + location.pathname + '#' + code, b = $('bLink'); try { if (navigator.share) return await navigator.share({ title: 'Last Floe', text: 'Come play Last Floe', url }); await navigator.clipboard.writeText(url); b.textContent = 'Link copied'; } catch (e) { if (e?.name === 'AbortError') return; b.textContent = 'Copy it from the address bar'; } setTimeout(() => b.textContent = 'Send link', 2500); };
$('t1').onclick = () => tune({ turns: 1 }); $('t0').onclick = () => tune({ turns: 0 });
$('nick').onchange = () => { keep(localStorage, 'lf-nick', nick()); me(); };
$('bCreate').onclick = () => { if (!net.live()) say('Phones can’t link in this view, so only you and bots can play for now.'); create(false); }; $('bSolo').onclick = () => create(true); $('bJoin').onclick = () => join($('code').value); $('code').onkeydown = e => { if (e.key === 'Enter') join($('code').value); };
$('bLeave').onclick = $('bQuit').onclick = leave; $('bStart').onclick = startMatch; $('bAgain').onclick = () => isHost() && push({ ph: 'lobby', P: [], A: [], S: [], pl: roster() });
$('bm').onclick = () => tune({ bots: Math.max(0, g.set.bots - 1) }); $('bp').onclick = () => tune({ bots: Math.min(5, g.pl.filter(p => !p.b).length + g.set.bots < 6 ? g.set.bots + 1 : g.set.bots) });
let demos = []; function demo(on) { if (on && !demos.length) demos = [[0, 2.2, 1.4], [1, .4, 2.6], [2, -1.7, .7], [3, 1.1, -1.4], [4, -2.6, -1.9], [5, 3.6, -1.2]].map(([c, x, z]) => { const k = new Penguin(scene, c); k.x = x; k.z = z; k.yaw = Math.atan2(x, z) + (c - 2.5) * .35; return k; }); if (!on) { demos.forEach(d => d.dispose()); demos = []; } }

// ---- sound (made in code, no files) -----------------------------------------------------
let ac, mute = keep(localStorage, 'lf-mute') === '1', nb; const muteTxt = () => { $('bMute').textContent = mute ? 'Sound off' : 'Sound on'; }; muteTxt(); $('bMute').onclick = () => { mute = !mute; keep(localStorage, 'lf-mute', mute ? '1' : '0'); muteTxt(); };
function audio() { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } } catch {} }
function noise(f, q, len, vol, type = 'bandpass', f2) { if (mute || !ac || !nb) return; const s = ac.createBufferSource(), b = ac.createBiquadFilter(), v = ac.createGain(), t = ac.currentTime; s.buffer = nb; b.type = type; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + len); b.Q.value = q; v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(.0005, t + len); s.connect(b).connect(v).connect(ac.destination); s.start(t, Math.random() * .4, len); }
function tone(f, f2, len, vol, at = 0, type = 'sine') { if (mute || !ac) return; const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + len); v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(.0005, t + len); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + len); }
const snd = { thud: f => { const v = Math.min(.5, f * .05); tone(170, 60, .14, v); noise(900, 1, .07, v * .7); }, splash: () => { noise(1400, .6, .7, .4, 'lowpass', 300); tone(300, 90, .2, .12); }, crack: () => { for (let i = 0; i < 5; i++) setTimeout(() => noise(2200 + Math.random() * 2500, 3, .09, .35), i * 45 + Math.random() * 60); tone(90, 40, .5, .3); }, go: () => noise(700, .7, .5, .22, 'bandpass', 2600), turn: () => { tone(660, 660, .12, .12); tone(990, 990, .2, .12, .11); }, tick: () => tone(880, 700, .06, .12), win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .35, .13, i * .12, 'triangle')) };

// ---- main loop --------------------------------------------------------------------------
let last = now(), lastSec = -1, fpsT = now(), fpsN = 0;
function loop() {
  requestAnimationFrame(loop); const t = now(), dt = Math.min(.25, t - last); last = t; draw(t, dt);
}
function draw(t, dt) {
  const sdt = Math.min(dt, .1);
  if (sim) {
    acc += dt; while (acc >= DT && !sim.done) { step(sim); acc -= DT; } sim.events.splice(0).forEach(onEvent);
    sim.B.forEach(b => { if (b.ball) return; const k = pens[b.i]; if (k.dead) return; k.x = b.x; k.z = b.z; k.pose(t, sdt, b.vx, b.vz); if (Math.hypot(b.vx, b.vz) > 2.5 && Math.random() < dt * 40) spray(b.x, b.z, -b.vx, -b.vz); });
    balls.forEach(m => { m.position.set(m.b.x, m.b.on ? .36 : m.position.y - dt * 4, m.b.z); m.rotation.x += m.b.vz * dt * 2.7; m.rotation.z -= m.b.vx * dt * 2.7; if (m.position.y < -1) m.visible = false; });
  } else pens.forEach((k, i) => { if (k.dead) return; if (g?.ph === 'aim' && aims[i] && Math.hypot(...aims[i]) > .6) { let d = ((Math.atan2(...aims[i]) - k.yaw + Math.PI) % 6.28318 + 6.28318) % 6.28318 - Math.PI; k.yaw += d * Math.min(1, dt * 9); } k.pose(t, sdt); });
  falls = falls.filter(f => { f.t += dt; const k = f.k; f.vy -= 11 * dt; k.x += f.vx * dt; k.z += f.vz * dt; k.y += f.vy * dt; k.spin += dt * 2.2; if (k.y < -.5 && !f.wet) { f.wet = true; f.vx *= .3; f.vz *= .3; f.vy *= .35; splash(k.x, k.z); snd.splash(); } if (k.y < -2.6) { k.show(false); return false; } k.pose(t, sdt); return true; });
  demos.forEach(k => k.pose(t, sdt));
  const o = mine(), aim = g?.ph === 'aim'; let n = 0;
  rings.forEach((r, i) => { r.visible = aim && !pens[i].dead; if (r.visible) { r.position.x = pens[i].x; r.position.z = pens[i].z; const s = g.P[i][0] === (turnly() ? g.act : o) && !locked ? 1.06 + .07 * Math.sin(t * 4) : .95; r.scale.set(s, 1, s); } });
  if (aim && o >= 0) { const col = locked ? '#ffffff' : COLORS[o]; g.P.forEach((p, i) => { if (p[0] === o && p[3] && aims[i]) setArrow(n++, p[1], p[2], aims[i], col); }); if (!alive(o) && canAim(o) && !(turnly() && locked)) { ballMesh ||= (scene.add(ballMesh = snowball()), ballMesh); ballMesh.visible = true; const [x, z] = ballHome(o); ballMesh.position.set(x, .3 + .05 * Math.sin(t * 2), z); if (aims.s) setArrow(n++, x, z, aims.s, col); } else if (ballMesh) ballMesh.visible = false; } else if (ballMesh) ballMesh.visible = false;
  if (aim && turnly() && g.act !== o) { const w = away().find(q => q.pid === g.pl[g.act].id)?.aim; if (w?.k === key()) for (const i in w.a || {}) { const v = clampAim(w.a[i]), s = i === 's' ? ballHome(g.act) : g.P[i]?.[3] && g.P[i][0] === g.act ? [g.P[i][1], g.P[i][2]] : null; if (s) setArrow(n++, s[0], s[1], v, COLORS[g.act]); } }
  for (; n < arrows.length; n++) arrows[n].visible = false;
  if (aim) { const s = Math.max(0, Math.ceil(g.set.time - (t - gAt))); if (s !== lastSec) { lastSec = s; $('clock').textContent = s; $('clock').className = s <= 5 ? 'low' : ''; if (s <= 3 && s && !locked && canAim(o)) snd.tick(); } } else if (lastSec !== -1) { lastSec = -1; $('clock').textContent = ''; }
  frame(t, dt); fpsN++; if (t - fpsT > 1) { stats.fps = fpsN / (t - fpsT); fpsT = t; fpsN = 0; $('fps').textContent = Math.round(stats.fps) + ' fps' + (stats.scale < .99 ? ', ' + Math.round(stats.scale * 100) + '% res' : ''); }
}
// ---- start -------------------------------------------------------------------------------
net.onChange(() => { sync(); home(); });
function boot(d) {
  buildFloe(0, 6.6, 6.6); show('home');
  if (web && !d?.g) try { const s = JSON.parse(keep(sessionStorage, 'lf-g') || 'null'); if (s?.code && s.code === invite()) d = { ...s, pid }; } catch {}
  if (d?.g && valid(d.g) && d.code) { pid = d.pid; solo = !!d.solo; code = d.code; g = d.g; me(); enter(null); } else me();
  requestAnimationFrame(loop); setInterval(tick, 100);
  net.ready.then(ok => { say(ok ? web && invite() ? 'Type your name, then join.' : 'Up to 6 people, each on their own phone.' : 'Practice works here. To link phones, open this page signed in to Claude.'); home(); });
}
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ g, code, solo, pid })); hot?.ready ? hot.ready(boot) : boot(hot?.data);
window.__lf = { get g() { return g; }, draw, stats, view, set aims(a) { aims = a; sendAim(); hint(); }, get sim() { return sim; } };
