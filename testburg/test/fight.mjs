// The snow on the roof, the slide and the fights. Each takes E (run in the page) and say(ok, name, detail)
const put = (v, say) => v.forEach(q => say(...q));
export async function roof(E, say) {
  put(await E(() => {
    const T = testburg,
      R = T.roof,
      V = T.cam.position.constructor,
      out = [],
      ok = (a, n, d = '') => out.push([!!a, n, d]),
      run = n => { for (let i = 0; i < n; i++) T.tick(1 / 60); },
      c = () => R.cover().map(x => +x.toFixed(4)),
      hit = (g, u, w, s) => { document.querySelector(`#guns [value=${g}]`).click(); run(90); T.fireAt(R.top(0, u, w), s); run(30); },
      clear = () => { T.birds.forEach(b => Object.assign(b, { think: 999, x: 2 + b.i * 0.8, z: 3, plan: null })); T.me.x = T.me.x0 = -2.4; T.me.z = T.me.z0 = 1.6; };
    T.reset();
    T.view('shoulder');
    clear();
    const full = c();
    hit('snowball', -1.6, 0.3, 0);
    ok(R.slabs() === 0 && c()[0] !== full[0], 'one quick snowball leaves a mark in the roof snow and no more', c().join());
    for (let i = 0; i < 6 && !R.slabs(); i++) hit('snowball', -1.6, 0.3, 0.5);
    ok(R.slabs() === 1, 'a few hard ones and a slab lets go');
    T.reset();
    T.view('shoulder');
    clear();
    const b = T.birds[2],
      e = R.top(0, 0.4, 1.36);
    Object.assign(b, { x: e.x, z: e.z + 1.1 });
    T.set('react', false); // or the shot scares it away before the snow gets there
    hit('shotgun', 0.4, 0.2, 0.5);
    T.set('react', true);
    let n = 0, hurt = b.st !== 'stand';
    while (R.falling() && n++ < 600) run(1), (hurt ||= b.st !== 'stand');
    ok(R.slabs() && n < 400, 'one good shot brings a slab down', `${n} frames to land`);
    ok(R.heap().length, 'it lands in a heap', R.heap().length);
    ok(hurt, 'whoever stands under the edge is buried');
    run(300);
    ok(b.st === 'stand', 'and gets up again', b.st);
    T.boom(-3.1, 3, -3.4, 3.2);
    run(240);
    const bare = c()[0];
    ok(bare < full[0] * 0.5, 'a blast clears most of that side', c().join());
    run(60 * 70);
    ok(c()[0] > full[0] * 0.85, 'it snows back on', `${bare} to ${c()[0]}, full is ${full[0]}`);
    T.set('roof', false);
    run(2);
    ok(!T.cast(new V(-3, 6, -3.5), new V(0, -1, 0)).roof && !R.m.visible, 'switched off it makes way for the snow that stays put');
    T.set('roof', true);
    T.reset();
    run(2);
    ok(c()[0] === full[0], 'reset puts it back');
    return out;
  }), say);
}
export async function slide(E, say) {
  put(await E(() => {
    const T = testburg,
      V = T.cam.position.constructor,
      PI = Math.PI,
      me = T.me,
      $ = i => document.getElementById(i),
      out = [],
      ok = (a, n, d = '') => out.push([!!a, n, d]),
      run = n => { for (let i = 0; i < n; i++) T.tick(1 / 60); },
      away = () => T.birds.forEach(b => Object.assign(b, { x: -6 + b.i * 0.9, z: -2, plan: null, think: 999 })),
      at = (x, z, az) => { run(40); T.walk.vx = T.walk.vz = T.walk.x = T.walk.y = 0; me.sl = me.slCool = 0; me.x = me.x0 = x; me.z = me.z0 = z; T.orbit.az = az; run(30); },
      go = () => {
        const x = me.x, z = me.z, y = T.glide();
        let n = 0, far = 0, was = [x, z];
        while (me.sl && n++ < 300) run(1), (far = Math.max(far, Math.hypot(me.x - was[0], me.z - was[1]))), (was = [me.x, me.z]);
        return { y, n, d: Math.hypot(me.x - x, me.z - z), far };
      };
    T.reset();
    T.view('shoulder');
    away();
    at(-5, 4.6, -PI / 2);
    const a = go();
    ok(a.y && a.d > 2.4 && a.d < 4.6 && a.n < 75, 'a slide gets you well clear', `${a.d.toFixed(1)} m in ${(a.n / 60).toFixed(1)} s`);
    ok(a.far < 0.14, 'without a jump', `${(a.far * 100).toFixed(0)} cm in a frame`);
    ok(!T.glide(), 'not twice at once');
    let ice = null;
    for (let x = -6; x < 6 && !ice; x += 0.25) for (let z = -2.5; z < 5 && !ice; z += 0.25) if (T.onIce(x, z) && T.onIce(x + 1.2, z)) ice = [x, z];
    at(ice[0], ice[1], -PI / 2);
    const i = go();
    ok(i.d > a.d * 1.1, 'ice takes you further', `${i.d.toFixed(1)} m`);
    // a ball at the chest, from the side
    T.startFight('snow');
    T.fight.F.t = 1;
    T.birds.forEach(b => b.i && (b.k.show(false), Object.assign(b, { out: true, st: 'gone', t: 0 })));
    T.birds[0].f.rest = 999; // one is left, or it would be over, and that one holds its fire
    const ball = lie => {
      at(-1, 4.6, -PI / 2);
      if (lie) T.glide(), run(14);
      T.fight.F.hp = 100;
      const m = new T.T.Object3D(), y = T.ground(me.x, me.z), v = lie ? T.walk.vx : 0;
      T.fight.F.hitAt = T.fight.F.t;
      T.shots().push({ kind: 'snow', m, own: T.birds[1], at: me, cold: 20, t: 0, g: 0, p: new V(me.x, y + 0.95, me.z - 1.6), vel: new V(v * 0.92, 0, 12) });
      let low = 100;
      for (let k = 0; k < 16; k++) run(1), (low = Math.min(low, T.fight.F.hp));
      return 100 - low;
    };
    const up = ball(false), down = ball(true);
    ok(up > 5 && down === 0, 'what is thrown at your chest goes over you', `standing ${up.toFixed(0)}, sliding ${down.toFixed(0)}`);
    T.reset();
    T.view('shoulder');
    away();
    document.querySelector('#guns [value=snowball]').click();
    at(-5, 4.6, -PI / 2);
    const n0 = T.snow.n;
    T.glide();
    run(4);
    ok(!T.fireAt(new V(0, 1, 0), 0.5) && T.snow.n === n0, 'you do not throw while you slide');
    $('bThrow').classList.add('dn');
    T.wind();
    run(100);
    ok(T.snow.on && T.snow.s > 0.1, 'a throw held through it winds up afterwards', T.snow.s.toFixed(2));
    $('bThrow').classList.remove('dn');
    T.unwind(false);
    const b = T.birds[3];
    at(-5, 4.6, -PI / 2);
    Object.assign(b, { x: -3.6, z: 4.6, plan: null, think: 999 });
    run(2);
    T.glide();
    run(40);
    ok(b.st !== 'stand', 'it knocks over whoever is in the way', b.st);
    run(300);
    let worst = 0, where = '';
    for (let k = 0; k < 24; k++) {
      at(-6 + (k % 8) * 1.6, 0.4 + ((k / 8) | 0) * 1.8, k * 1.7);
      go();
      run(20);
      const q = { x: me.x, y: 0.4, z: me.z, ox: me.x, oy: 0.4, oz: me.z };
      for (const s of T.solids) if (!s.off && !s.light) s.out(q, 0.3);
      const d = Math.hypot(q.x - me.x, q.z - me.z);
      if (d > worst) (worst = d), (where = `${me.x.toFixed(1)}, ${me.z.toFixed(1)}`);
    }
    ok(worst < 0.09, 'it never ends inside anything', `${(worst * 100).toFixed(0)} cm at ${where}`);
    run(60);
    ok(!(me.k.lie > 0.02) && !me.sl, 'and it ends on its feet');
    T.reset();
    return out;
  }), say);
}
// played through by a plain player, who walks about and throws now and then
export async function fight(E, say) {
  for (const kind of ['snow', 'arms'])
    put(await E(kind => {
      const T = testburg,
        F = T.fight.F,
        me = T.me,
        V = T.cam.position.constructor,
        $ = i => document.getElementById(i),
        out = [],
        ok = (a, n, d = '') => out.push([!!a, `${kind === 'snow' ? 'snowball fight' : 'weapons battle'}: ${n}`, d]),
        L = [],
        near = (a, b) => Math.hypot(a.x - me.x, a.z - me.z) - Math.hypot(b.x - me.x, b.z - me.z);
      T.view('shoulder');
      T.reset();
      let bad = '', most = 0, early = false, back = false, held = true, slips = 0;
      for (let g = 0; g < 4; g++) {
        T.startFight(kind);
        const gone = new Set();
        let n = 0;
        while (!F.over && n++ < 60 * 240) {
          T.tick(1 / 60);
          if (F.t < 0 && (T.shots().length || F.hp < 100)) early = true;
          for (const b of T.birds) {
            if (b.out) gone.add(b);
            else if (gone.has(b)) back = true;
            if (b.plan?.k === 'slip' && b.plan.t < 0.02) slips++;
            if (!b.out && b.st === 'stand' && (b.z > 6.3 || b.z < -3.8 || b.x < -8.5)) bad = `${b.soul.name} at ${b.x}, ${b.z}`;
            if (kind === 'arms' && !b.out && b.st === 'stand' && !b.held) held = false;
          }
          if (!isFinite(me.x + me.z)) bad = 'you are nowhere';
          if (T.fight.standing() === 6) most = Math.max(most, T.birds.filter(b => ['throw', 'aim'].includes(b.plan?.k) && b.plan.mate === me).length);
          if (F.t < 0) continue;
          T.walk.x = Math.sin(F.t * 0.7);
          T.walk.y = Math.cos(F.t * 0.4) * 0.6;
          const o = n % 75 === 0 && T.birds.filter(b => !b.out && b.st === 'stand').sort(near)[0];
          if (o) T.fireAt(new V(o.x + (Math.random() - 0.5) * 0.9, 0.8, o.z + (Math.random() - 0.5) * 0.9), 0.4);
          if (n % 200 === 0) T.glide();
        }
        L.push([F.over, F.place, Math.round(F.t)]);
        T.walk.x = T.walk.y = 0;
      }
      ok(L.every(q => q[0]), 'always ends', L.map(q => `place ${q[1]} in ${q[2]} s`).join(', '));
      ok(!early, 'nobody starts before Go');
      ok(!bad, 'nobody gets lost', bad);
      ok(!back, 'whoever is out stays out');
      ok(most > 0 && most <= 3, 'they do not all go for you at once', `${most} at most, of 6`);
      ok(slips > 3, 'they slide out of the way too', `${slips} times`);
      ok(held, 'everybody has what they fight with');
      T.startFight(kind);
      for (let i = 0; i < 200; i++) T.tick(1 / 60);
      F.hp = 100;
      T.ouch(20, -3, 0);
      const one = 100 - F.hp;
      T.ouch(200, -3, 0);
      const down = !!me.rag && F.over === 'lost' && !T.fireAt(new V(0, 1, 0), 0.5) && !T.glide();
      for (let i = 0; i < 150; i++) T.tick(1 / 60);
      const panel = !$('pick').hidden;
      ok(one === 20 && down && panel, 'you go down at nothing left, and are asked to go again', [one, down, panel].join());
      $('fNo').click();
      for (let i = 0; i < 5; i++) T.tick(1 / 60);
      ok(!F.on && !me.rag && T.birds.every(b => b.st === 'stand' && !b.out && !b.held && b.hp === 100 && !b.cold) && $('duel').hidden && !document.body.classList.contains('fight'), 'afterwards the town is as it was');
      return out;
    }, kind), say);
}
// Snowstorm: deterministically exercise the rule boundary without waiting 45 real seconds.
export async function snowstorm(E, say) {
  put(await E(() => {
    const T = testburg, F = T.fight.F, out = [],
      ok = (pass, name, detail) => out.push([!!pass, name, detail]),
      setup = (enabled, kind = 'snow') => {
        T.reset(); T.set('snowstorm', enabled); T.startFight(kind);
        T.birds.forEach(b => { b.f.rest = 999; b.f.dodge = 999; });
        F.hp = 50; F.hitAt = 0;
      },
      step = t => { F.t = t; const hp = F.hp; T.fight.tick(0.1); return F.hp - hp; };
    setup(true);
    ok(!F.pressure && step(10) > 0, 'snowstorm: early recovery still works');
    ok(step(44.8) > 0 && !F.pressure, 'snowstorm: recovery continues before 45 seconds');
    ok(step(45) === 0 && F.pressure, 'snowstorm: recovery stops at the time limit');
    setup(true);
    T.birds.slice(1).forEach(b => b.out = true);
    ok(step(10) === 0 && F.pressure, 'snowstorm: final rival stops recovery early');
    T.tick(1 / 60);
    ok(document.getElementById('duelN').textContent.includes('no heal'), 'snowstorm: HUD explains no recovery');
    setup(false);
    T.birds.slice(1).forEach(b => b.out = true);
    ok(step(50) > 0 && !F.pressure, 'snowstorm: switch off preserves recovery');
    setup(true, 'arms');
    ok(step(50) > 0 && !F.pressure, 'snowstorm: weapons battle is unchanged');
    setup(true);
    ok(!F.pressure && F.t === -3 && F.end === 0, 'snowstorm: replay resets pressure and result timer');
    const edge = enabled => {
      setup(enabled);
      F.t = 1;
      T.birds.forEach((b, i) => { b.x = -5 + i * .5; b.z = -1; });
      T.view('shoulder'); T.orbit.az = 0;
      Object.assign(T.me, {x: 6.7, x0: 6.7, z: 2, z0: 2});
      Object.assign(T.walk, {x: 1, y: 0, vx: 0, vz: 0});
      for (let i = 0; i < 60; i++) T.tick(1 / 60);
      T.walk.x = T.walk.y = T.walk.vx = T.walk.vz = 0;
      return T.me.x;
    };
    const before = edge(false), after = edge(true);
    ok(before > 7.05 && after <= 7.01, 'snowstorm: eastern retreat is bounded', `${before.toFixed(2)} m off, ${after.toFixed(2)} m on`);
    T.reset(); T.set('snowstorm', true);
    return out;
  }), say);
}
// the buttons during one: big enough, on the screen, none on top of another
export async function buttons(m, say, name) {
  const bad = await m.evaluate(() => {
    const bad = [],
      $ = i => document.getElementById(i),
      look = tag => {
        const L = [...document.querySelectorAll('.hud button,#stick,#duel,#pick')].filter(e => e.checkVisibility() && !e.closest('#guns')).map(e => [e.id || e.textContent, e.getBoundingClientRect()]);
        for (const [n, r] of L) {
          if (n !== 'duel' && (r.width < 43 || r.height < 43)) bad.push(`${tag}: ${n} is small`);
          if (r.left < 0 || r.top < 0 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5) bad.push(`${tag}: ${n} is off the screen`);
        }
        L.forEach(([n, a], i) => L.slice(0, i).forEach(([o, b]) => {
          if (n !== 'pick' && o !== 'pick' && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) bad.push(`${tag}: ${n} on ${o}`);
        }));
      };
    $('bFight').click();
    look('choosing');
    $('fSnow').click();
    testburg.tick(0.02);
    look('snowballs');
    testburg.fight.F.t = 45;
    testburg.tick(0.02);
    look('snowstorm pressure');
    const label = $('duelN'), bar = $('duelB').parentElement, r = label.getBoundingClientRect();
    if (!label.textContent.includes('no heal') || r.right > innerWidth || r.bottom > bar.getBoundingClientRect().top) bad.push('pressure label missing or clipped');
    testburg.startFight('arms');
    testburg.tick(0.02);
    look('weapons');
    if ($('bLane').checkVisibility()) bad.push('the range can be opened during a fight');
    $('bFight').click();
    if (testburg.fight.F.on) bad.push('Stop does not stop it');
    return bad;
  });
  say(!bad.length && !m.errors.length, name, [...bad, ...m.errors].join(', '));
}
