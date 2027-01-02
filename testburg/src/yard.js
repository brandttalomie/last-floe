// What can be broken, and where it stands: the cabin at the weapons range with its buttons, and walls of snow blocks in the building zone.
// breakable.js knows how things break, recipes.js what they are made of.
import * as T from 'three';
import { scene, hAt } from './world.js';
import { YARD, LAB, inLab } from './island.js';
import { Building, all, loose, out, floorAt, wire, clock, warm } from './breakable.js';
import { house, battleWall, NAMES } from './recipes.js';
import { spotAt } from './lands.js';
import { V } from './util.js';
const { min, max, hypot, round, PI } = Math,
  $ = i => document.getElementById(i),
  ORDER = ['wood', 'snow', 'ice', 'stone'],
  CALL = { shotgun: 'Shotgun', rifle: 'Rifle', minigun: 'Minigun', sniper: 'Sniper', bazooka: 'Bazooka', flame: 'Flamer', harpoon: 'Harpoon', mackerel: 'Mackerel', snowball: 'Snowball', test: 'Test weapon' },
  AWAY = 24, // this far off, and for so long: then it mends itself
  PATIENCE = 20;
let toast = () => {},
  mat = 'wood',
  left = 0,
  rope = null,
  told = '';
export const cabin = new Building('cabin', house('wood'), { x: YARD.x, z: YARD.z, y: YARD.y, r: 6.2, tall: 5 });
export const walls = [];
export function start(o) {
  toast = o.toast;
  wire(o);
  $('yNew').onclick = () => (rebuild(), toast('As good as new'));
  $('yMat').onclick = () => {
    mat = ORDER[(ORDER.indexOf(mat) + 1) % 4];
    rebuild();
    toast(`The same cabin in ${NAMES[mat].toLowerCase()}`);
  };
  $('yRay').onclick = () => {
    cabin.look(!cabin.xray);
    $('yRay').setAttribute('aria-pressed', String(cabin.xray));
    toast(cabin.xray ? 'Green is strong, red is about to go' : '');
  };
  rope = new T.Mesh(new T.CylinderGeometry(0.016, 0.016, 1, 5).translate(0, 0.5, 0), new T.MeshStandardMaterial({ color: '#d9b36a', roughness: 0.9 }));
  rope.visible = false;
  rope.frustumCulled = false;
  scene.add(rope);
}
export function rebuild() {
  const x = cabin.xray;
  cabin.raise(house(mat));
  if (x) cabin.look(true);
  $('yMat').textContent = NAMES[mat];
}
// the harpoon's line, from the gun to what comes flying
const reel = { q: null, t: 0, m: null };
export function line(q, m) {
  if (reel.m) scene.remove(reel.m);
  Object.assign(reel, { q, t: 0.9, m });
}
// a wall of blocks across your way. Gives back what went wrong, if anything
export function wall(me) {
  if (!inLab(me.x, me.z)) return 'Only in the building zone';
  if (walls.length > 2) return 'Three block walls is the most. Knock one down first, or press Clear';
  const [a, b] = spotAt(me.x, me.z, me.yaw),
    x = LAB.x + a,
    z = LAB.z + b,
    c = Math.cos(me.yaw),
    s = -Math.sin(me.yaw);
  if (walls.some(w => hypot(w.x - x, w.z - z) < 1.2)) return 'There is a wall there already';
  // level, on the average of the ground under it
  let y = 0;
  for (let i = -3; i <= 3; i++) y += hAt(x + c * i * 0.58, z + s * i * 0.58) / 7;
  const w = new Building('wall', battleWall(), { x, z, y: y - 0.12, yaw: me.yaw + PI, r: 2.6, tall: 2.4 });
  w.raise(w.recipe, true);
  const side = [-1, 1].map(k => V(x + c * k * 3.2, y + 0.9, z + s * k * 3.2));
  w.rise(4, side);
  walls.push(w);
}
export function clean() {
  for (const w of walls.splice(0)) w.free();
}
export function reset() {
  clean();
  if (cabin.hurt) rebuild();
  for (const q of loose) q.life = 0;
}
// in your way: you are kept out of it, unless you come sliding through a wall of snow
const wedge = { x: 0, z: 0, n: 0 };
let squeeze = 0;
export function stop(me, q, walk) {
  const y = me.y ?? hAt(me.x, me.z),
    x = q.x,
    z = q.z,
    p = out(q, 0.3, y, me, squeeze > 0);
  // wedged between things that fell: after a moment you push through them
  if (p && hypot(me.x - wedge.x, me.z - wedge.z) < 0.12 && hypot(walk.vx, walk.vz) > 0.5) { if (++wedge.n > 40) (squeeze = 60), (wedge.n = 0); }
  else if (hypot(me.x - wedge.x, me.z - wedge.z) >= 0.12) Object.assign(wedge, { x: me.x, z: me.z, n: 0 });
  squeeze = max(0, squeeze - 1);
  if (!p || !me.sl || me.sv < 3.2 || p.mat !== 'snow' || p.role !== 'wall') return;
  const d = V(walk.vx, 0.1, walk.vz).normalize();
  for (const a of [...p.of.parts]) if (!a.hidden && a.role === 'wall' && a.topY < y + 1.5 && hypot(a.c0.x - x, a.c0.z - z) < 0.75) p.of.harm(a, a.c0, d, 90, 'blunt', 'slide');
  me.sv *= 0.72;
}
// how high you stand on it. You step up quickly, not at once
let step = 0;
export function stand(me, under, dt) {
  const to = floorAt(me.x, me.z, me.y ?? under);
  step = !dt || me.y === undefined ? to : to > step ? min(to, step + 4.5 * dt) : max(to, step - 7 * dt);
  return step;
}
export function tick(dt, me, busy, muzzle) {
  const d = hypot(me.x - YARD.x, me.z - YARD.z),
    show = !busy && visible() && me.z > 5 && d < (document.body.classList.contains('play') ? 10 : 18.5); // in play from close by only, or they would crowd the range
  if ($('yard').hidden === !!show) $('yard').hidden = !show;
  if (show) {
    const s = cabin.score,
      up = round((100 * max(0, cabin.whole - cabin.lost)) / cabin.whole),
      w = s && s.n ? `${CALL[s.gun] || 'Slide'}: ${s.n} ${s.n === 1 ? 'part' : 'parts'}${s.end - s.t0 > 0.3 ? ` in ${(s.end - s.t0).toFixed(1)} s` : ''}. ${up}% standing` : '';
    if (w !== told) $('yOut').textContent = told = w;
  }
  // nobody about: it is built up again
  left = cabin.broken && d > AWAY ? left + dt : 0;
  if (left > PATIENCE) (left = 0), rebuild();
  for (let i = walls.length - 1; i >= 0; i--) if (!walls[i].grow && !walls[i].parts.length) walls[i].free(), walls.splice(i, 1);
  if (rope && reel.t > 0) {
    reel.t -= dt;
    const on = reel.t > 0 && loose.includes(reel.q);
    rope.visible = on;
    if (!on) return void (reel.m && scene.remove(reel.m), (reel.m = null), (reel.t = 0));
    const a = muzzle(V(0, 0, 0)).clone(),
      e = reel.q.p.clone().sub(a),
      l = e.length();
    rope.position.copy(a);
    rope.scale.set(1, l, 1);
    rope.quaternion.setFromUnitVectors(V(0, 1, 0), e.divideScalar(l));
    reel.m.position.copy(reel.q.p).addScaledVector(e, -0.15);
  }
}
const visible = () => Object.values(cabin.sheets)[0]?.o.visible;
// every kind of piece once, behind the loading screen, so that the first hit makes the game wait for nothing
export function rehearse(me) {
  warm();
  const keep = mat,
    gone = [];
  for (const m of ORDER) {
    const b = new Building('rehearsal', battleWall(m === 'wood' ? 'snow' : m), { x: me.x, z: me.z - 3, y: 0.3, r: 4, tall: 2 });
    gone.push(b);
    b.blast(me.x, 1.5, me.z - 3, 2);
  }
  cabin.blast(YARD.x + 2.3, YARD.y + 1.6, YARD.z - 2.4, 3.4);
  rehearse.end = () => (gone.forEach(b => b.free()), (mat = keep), rebuild());
}
export const now = clock;
export { all };
