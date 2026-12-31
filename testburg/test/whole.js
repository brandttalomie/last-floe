// Runs inside the page: one set of rules, one look, and what review 4 found. Each answer is measured the way the review measured it
export const RULES = () => {
  const T = testburg,
    P = (x, y, z) => T.cam.position.clone().set(x, y, z),
    out = {};
  T.set('lives', false);
  const away = () => T.birds.forEach((b, i) => ((b.plan = null), (b.think = 1e9), (b.x = b.k.x = -14), (b.z = b.k.z = -3 + i))),
    arm = g => document.querySelector(`#guns [value=${g}]`).click();
  // taps it takes to break something, from three meters
  const taps = (g, kind, up) => {
    T.reset();
    away();
    const q = T.props.find(p => p.kind === kind),
      to = () => P(q.m.position.x, q.m.position.y + up, q.m.position.z);
    for (let i = 0; i < 24; i++) {
      const a = Math.atan2(1 - q.x, 3 - q.z) + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.26,
        x = q.x + Math.sin(a) * 3,
        z = q.z + Math.cos(a) * 3;
      if (T.blocked(x, z, 0.3)) continue;
      const o = P(x, 1.02 + T.ground(x, z), z);
      if (T.cast(o, to().sub(o).normalize()).prop !== q) continue;
      T.me.x = T.me.x0 = x;
      T.me.z = T.me.z0 = z;
      break;
    }
    arm(g);
    let n = 0;
    while (!q.dead && !q.v && n < 16) {
      n++;
      T.snow.cool = 0;
      T.snow.ammo = 3;
      g === 'snowball' ? T.throwAt(to(), 0) : T.fireAt(to(), 0);
      for (let i = 0; i < (g === 'mackerel' ? 130 : 60) && !q.dead && !q.v; i++) T.tick(1 / 60);
    }
    return q.dead || q.v ? n : 99;
  };
  out.crate = Object.fromEntries(['bazooka', 'sniper', 'harpoon', 'shotgun', 'rifle', 'mackerel', 'snowball'].map(g => [g, taps(g, 'crate', 0.45)]));
  out.glass = taps('snowball', 'glass', 0);
  out.ice = taps('flame', 'ice', 0.6);
  const kick = kind => T.props.find(p => p.kind === kind).stir;
  out.light = kick('snowhead') > kick('crate') && kick('crate') > kick('ice');
  // a target counts for the harpoon as well
  T.reset();
  away();
  const b = T.props.find(p => p.kind === 'board');
  T.me.x = T.me.x0 = b.x + Math.sin(b.a) * 4;
  T.me.z = T.me.z0 = b.z + Math.cos(b.a) * 4;
  arm('harpoon');
  T.snow.cool = 0;
  T.fireAt(P(b.x, b.m.position.y + 1.45, b.z), 0.7);
  for (let i = 0; i < 60; i++) T.tick(1 / 60);
  out.board = b.dead;
  // every weapon in every view: the camera never gets a number that is not one
  out.bad = [];
  for (const v of ['town', 'shoulder', 'first', 'follow'])
    for (const g of Object.keys(T.W)) {
      T.reset();
      T.view(v);
      arm(g);
      T.view(v);
      T.shoot(g, 1, 0.5, 0.5);
      T.step(1 / 60, 40);
      const c = T.cam;
      if (![c.fov, ...c.position.toArray(), ...c.quaternion.toArray(), T.eye.k].every(Number.isFinite)) out.bad.push(`${g} ${v}`);
    }
  T.reset();
  T.set('lives', true);
  return out;
};
export const SIGHT = () => {
  const T = testburg,
    out = {},
    $ = i => document.getElementById(i),
    arm = g => document.querySelector(`#guns [value=${g}]`).click(),
    size = () => 1 / Math.tan((T.cam.fov * Math.PI) / 360);
  T.set('lives', false);
  T.reset();
  // how much the picture grows or shrinks from one frame to the next
  out.jump = 1;
  for (const v of ['shoulder', 'first']) {
    T.view(v);
    arm('rifle');
    T.step(1 / 60, 40);
    let s = size();
    const run = n => {
      while (n--) {
        T.step(1 / 60, 1);
        const q = size();
        out.jump = Math.max(out.jump, q / s, s / q);
        s = q;
      }
    };
    T.setAim(true), run(40), arm('sniper'), run(40), (T.aiming.zoom = 1.6), run(30), arm('shotgun'), run(30), T.setAim(false), run(40);
  }
  // a red cross means that the shot gets there; and it is never red beside somebody
  let red = 0,
    wrong = 0,
    wide = 0;
  const N = 220;
  for (let i = 0; i < N; i++) {
    const a = Math.random() * 6.28,
      r = 2 + Math.random() * 6,
      x = Math.cos(a) * r - 1,
      z = Math.sin(a) * r + 1;
    if (T.blocked(x, z, 0.4) || x > 6.5) continue;
    if (i % 20 === 0) T.reset();
    const first = i % 3 === 0;
    T.view(first ? 'first' : 'shoulder');
    arm(i % 2 ? 'sniper' : 'rifle');
    T.me.x = T.me.x0 = x;
    T.me.z = T.me.z0 = z;
    T.setAim(true);
    const b = T.birds[i % 6].k.p.g.position,
      az = Math.atan2(x - b.x, z - b.z) + (Math.random() - 0.5) * 0.16;
    T.orbit.az = az;
    T.eye.yaw = az + Math.PI;
    T.aiming.pitch = T.eye.pitch = -0.04;
    T.step(1 / 60, 46); // the camera flies for 42 of these when the view changes
    if (!$('cross').classList.contains('on')) continue;
    red++;
    const to = T.pick(null),
      o = first ? T.cam.position.clone() : T.cam.position.clone().set(x, 1.02 + T.ground(x, z), z),
      far = o.distanceTo(to),
      h = T.cast(o, to.clone().sub(o).normalize(), far + 0.4);
    if (h.d < far - 0.7 && !h.bird) wrong++;
    // how many dots from the cross to the nearest body
    const c = T.cam,
      d = c.getWorldDirection(to.clone());
    let near = 1e9;
    // somebody on its belly is long and low: measured from head to tail, not only round the middle
    for (const [q, k] of T.birds.flatMap(q => (q.k.lie > 0.5 ? [-0.32, 0, 0.36] : [0]).map(k => [q, k]))) {
      const p = q.k.p.g.position,
        g = { x: p.x + Math.sin(q.k.yaw) * k, z: p.z + Math.cos(q.k.yaw) * k },
        u = (g.x - c.position.x) * d.x + (g.z - c.position.z) * d.z;
      if (u < 0.3) continue;
      const s = u / (d.x * d.x + d.z * d.z),
        side = Math.hypot(c.position.x + d.x * s - g.x, c.position.z + d.z * s - g.z) - 0.36;
      near = Math.min(near, (side * innerHeight) / (2 * s * Math.tan((c.fov * Math.PI) / 360)));
    }
    if (/^[A-Z]/.test($('crossT').textContent) && !/^(Target|Snowman)/.test($('crossT').textContent) && near > 25) wide++;
  }
  Object.assign(out, { red, wrong, wide });
  // your back to a wall: how much of the picture your own penguin takes. This is for a camera that cannot see through you; with
  // `clear` on you thin out, and review4 counts what is left of you in the picture
  T.set('clear', false);
  out.back = 0;
  out.spots = 0;
  T.reset();
  T.birds.forEach((b, i) => ((b.x = b.k.x = -14), (b.z = b.k.z = -3 + i)));
  for (let i = 0; i < 3000 && out.spots < 60; i++) {
    const x = -8 + Math.random() * 14,
      z = -8 + Math.random() * 13;
    if (T.blocked(x, z, 0.34)) continue;
    let wall = null;
    for (let k = 0; k < 12 && wall === null; k++) if (T.blocked(x + Math.sin(k * 0.52) * 0.85, z + Math.cos(k * 0.52) * 0.85, 0.05)) wall = k * 0.52;
    if (wall === null || x > 6) continue;
    out.spots++;
    T.view('shoulder');
    T.me.x = T.me.x0 = x;
    T.me.z = T.me.z0 = z;
    T.orbit.az = wall;
    T.aiming.pitch = -0.07;
    T.setAim(i % 2 === 0);
    T.step(1 / 60, 50);
    if (!T.me.k.p.g.visible) continue;
    // the body as an upright drum, cut off by the edges of the picture
    const c = T.cam,
      m = T.me.k.p.g.position,
      L = [];
    for (const y of [0.05, 0.7, 1.35]) for (let a = 0; a < 6.2; a += 0.52) {
      const p = c.position.clone().set(m.x + Math.cos(a) * 0.34, m.y + y, m.z + Math.sin(a) * 0.34).applyMatrix4(c.matrixWorldInverse);
      if (p.z < -0.05) L.push(p.applyMatrix4(c.projectionMatrix));
    }
    if (!L.length) continue;
    const lim = v => Math.max(-1, Math.min(1, v)),
      X = L.map(p => lim(p.x)),
      Y = L.map(p => lim(p.y));
    if (((Math.max(...X) - Math.min(...X)) * (Math.max(...Y) - Math.min(...Y))) / 4 > 0.35) out.back++;
  }
  T.set('clear', true);
  // Before and After come back to the same view, and the Aim button never lies
  T.reset();
  T.view('shoulder');
  T.setAim(true);
  $('ba').querySelector('[value=before]').click();
  $('ba').querySelector('[value=after]').click();
  out.view = T.mode();
  T.setAim(true);
  T.reset();
  out.button = $('bAim').getAttribute('aria-pressed') === String(T.aiming.want);
  T.set('lives', true);
  T.reset();
  return out;
};
export const LOOK = async () => {
  const T = testburg,
    out = {},
    bright = async url => {
      const i = new Image();
      i.src = url;
      await i.decode();
      const c = document.createElement('canvas');
      c.width = 200;
      c.height = 140;
      const x = c.getContext('2d');
      x.drawImage(i, 0, 0, 200, 140);
      const d = x.getImageData(0, 0, 200, 140).data;
      let n = 0;
      for (let k = 0; k < d.length; k += 4) if ((d[k] * 0.3 + d[k + 1] * 0.55 + d[k + 2] * 0.15) / 255 > 0.9) n++;
      return n / (d.length / 4);
    };
  T.reset();
  T.view('town');
  T.hour('day');
  out.bright = await bright(T.step(1 / 60, 90));
  T.hour('dusk');
  // the switch puts every shape back, both ways, and nothing piles up
  const shapes = () => {
    const L = [];
    T.scene.traverse(o => o.isMesh && !o.isInk && o.visible && L.push(o.geometry.id));
    return L.sort().join();
  };
  // time stands still for this: a penguin that throws a snowball in between is not something the switch left behind
  const a = shapes();
  T.set('whole', false);
  T.step(0, 1); // both sets have been drawn once by now
  const b = shapes(),
    mem = T.R.info.memory.geometries;
  for (let i = 0; i < 6; i++) T.set('whole', i % 2 === 0), T.step(0, 1);
  const c = shapes();
  T.set('whole', true);
  T.step(0, 1);
  out.back = a === shapes() && b === c && a !== b;
  out.grew = T.R.info.memory.geometries - mem;
  // the walls of the cabin meet: looking at it from the street, nothing gets through but at the windows
  const V = T.cam.position.constructor;
  out.gaps = 0;
  for (let x = -5.3; x < -0.9; x += 0.05) for (let y = 0.1; y < 1.9; y += 0.05) {
    const h = T.cast(new V(x, y, -1.6), new V(0, 0, -1), 6);
    if (h.p.z < -3.6) out.gaps++;
  }
  return out;
};
