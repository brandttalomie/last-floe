// The eight newer chores, as little games in a box 300 wide and 150 high.
// Each one: title, start(j), and whichever it needs of down(j, x, y), move(j, x, y), up(j), tick(j, dt); art(j) draws it.
// Setting j.win finishes the chore. j.say changes the heading.
const INK = '#0b2b3c',
  e = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`,
  R = n => Math.random() * n,
  mix = L =>
    [...L]
      .map(x => [Math.random(), x])
      .sort((a, b) => a[0] - b[0])
      .map(x => x[1]),
  clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const fish = (x, y, s, c, r = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="m-14 0-11-9v18Z" fill="${c}" ${e}/><ellipse rx="17" ry="10" fill="${c}" ${e}/><circle cx="9" cy="-2" r="2.500" fill="${INK}"/></g>`;
const SOCK = ['#e8413c', '#ffc51f', '#2f7df0', '#1fb574'];
const FLASK = [
  ['#e8413c', 330],
  ['#ffc51f', 415],
  ['#2f7df0', 494],
  ['#1fb574', 622],
];
export const JOBS = {
  radio: {
    title: 'Slide to tune in. Match the two waves.',
    start(j) {
      j.goal = 0.2 + R(0.6);
      j.f = j.goal > 0.5 ? 0.08 : 0.92;
    },
    down: (j, x) => (j.f = clamp(x / 300, 0.04, 0.96)),
    move: (j, x) => (j.f = clamp(x / 300, 0.04, 0.96)),
    tick(j, dt, snd) {
      const near = Math.abs(j.f - j.goal) < 0.035;
      j.on = near ? (j.on || 0) + dt : 0;
      if ((j.tk = (j.tk || 0) - dt) < 0) {
        j.tk = near ? 0.16 : 0.09;
        near ? snd(660, 0.1, 'sine', 0.05) : snd(200 + R(1800), 0.04, 'sawtooth', 0.012);
      }
      if (j.on > 0.8) j.win = 1;
    },
    art(j) {
      const w = (f, n) => {
        let d = '';
        for (let x = 10; x <= 290; x += 5)
          d += `${d ? 'L' : 'M'}${x} ${(52 + Math.sin(x * (0.03 + f * 0.16) + j.t * 5) * 26 + (n ? (Math.random() - 0.5) * n : 0)).toFixed(1)}`;
        return d;
      };
      const far = Math.min(1, Math.abs(j.f - j.goal) * 6);
      return `<rect x="6" y="6" width="288" height="92" rx="12" fill="#123d3a" ${e}/><path d="${w(j.goal)}" fill="none" stroke="#7ff0de" stroke-width="5" opacity=".5"/><path d="${w(j.f, far * 22)}" fill="none" stroke="#ffc51f" stroke-width="4"/><rect x="10" y="116" width="280" height="12" rx="6" fill="#fff" ${e}/><circle cx="${j.f * 300}" cy="122" r="15" fill="#e5341f" ${e}/>`;
    },
  },
  sort: {
    title: 'Blue fish left, orange fish right',
    start(j) {
      j.L = Array.from({ length: 6 }, () => (Math.random() < 0.5 ? 0 : 1));
      j.n = 0;
      j.fly = 1;
    },
    down(j, x, y, snd) {
      if (j.fly < 0.35) return;
      const side = x > 150 ? 1 : 0;
      if (side === j.L[j.n]) {
        j.n++;
        j.fly = 0;
        j.side = side;
        snd(360 + j.n * 70, 0.08);
        if (j.n >= j.L.length) j.win = 1;
      } else {
        j.bad = 0.4;
        snd(140, 0.2, 'sawtooth', 0.05);
        if (j.L.length < 9) j.L.push(Math.random() < 0.5 ? 0 : 1);
      }
    },
    tick(j, dt) {
      j.fly = Math.min(1, j.fly + dt * 4);
      j.bad = Math.max(0, (j.bad || 0) - dt);
    },
    art(j) {
      const c = ['#58a9ff', '#ff9a4a'],
        k = j.L[j.n] ?? 0,
        sh = j.bad ? Math.sin(j.t * 60) * 7 : 0;
      return `<path d="M8 70h84l-8 66H16Z" fill="#2f7df0" ${e}/><path d="M208 70h84l-8 66h-68Z" fill="#f27a2c" ${e}/><text x="50" y="112" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">←</text><text x="250" y="112" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">→</text>${j.fly < 1 ? fish(150 + (j.side ? 100 : -100) * j.fly, 60 - Math.sin(j.fly * 3.14) * 40, 1.6 - j.fly * 0.7, c[j.side], j.fly * 300) : ''}${fish(150 + sh, 62, 1.9 * Math.min(1, 0.3 + j.fly), c[k], sh)}<text x="150" y="136" text-anchor="middle" font-size="17" font-weight="800" fill="${INK}">${j.L.length - j.n} to go</text>`;
    },
  },
  leak: {
    title: 'Plug the leaks before the pipe fills',
    start(j) {
      j.H = [];
      j.n = 0;
      j.v = 0.25;
      j.nx = 0;
    },
    down(j, x, y, snd) {
      const h = j.H.find(h => Math.hypot(h.x - x, h.y - y) < 32 && !h.ok);
      if (!h) return;
      h.ok = 1;
      j.n++;
      j.v = Math.max(0, j.v - 0.1);
      snd(500 - j.n * 30, 0.09, 'square', 0.05);
      if (j.n >= 7) j.win = 1;
    },
    tick(j, dt, snd) {
      if ((j.nx -= dt) < 0 && j.H.filter(h => !h.ok).length < 3) {
        j.nx = 0.65;
        const free = [...Array(8).keys()].filter(i => !j.H.some(h => h.i === i && !h.ok));
        const i = free[R(free.length) | 0];
        j.H = j.H.filter(h => !(h.i === i));
        j.H.push({ i, x: 34 + i * 33, y: 78 + (i % 2 ? 13 : -13), ok: 0 });
      }
      j.v += dt * 0.045 * j.H.filter(h => !h.ok).length;
      if (j.v >= 1) {
        Object.assign(j, { v: 0.25, n: 0, H: [] });
        j.say = 'Splash! It filled up. Try again.';
        snd(110, 0.4, 'sawtooth', 0.06);
      }
    },
    art: j =>
      `<rect x="0" y="${150 - j.v * 60}" width="300" height="70" fill="#59b8dd"/><rect x="-8" y="50" width="316" height="56" rx="8" fill="#c8693a" ${e}/><path d="M-8 64h316" stroke="#e79a6c" stroke-width="6"/>${[40, 150, 260].map(x => `<rect x="${x - 9}" y="44" width="18" height="68" rx="5" fill="#ffc51f" ${e}/>`).join('')}${j.H.map(
        h =>
          h.ok
            ? `<rect x="${h.x - 13}" y="${h.y - 9}" width="26" height="18" rx="4" fill="#fff1d6" ${e} transform="rotate(${h.i * 40 - 20} ${h.x} ${h.y})"/>`
            : `<path d="M${h.x} ${h.y}q${Math.sin(j.t * 20 + h.i) * 10 - 8}-34-14-52M${h.x} ${h.y}q${Math.sin(j.t * 17 + h.i) * 9 + 8}-34 13-50" fill="none" stroke="#bfeaff" stroke-width="8" stroke-linecap="round"/><circle cx="${h.x}" cy="${h.y}" r="10" fill="${INK}"/>`,
      ).join('')}<text x="288" y="30" text-anchor="end" font-size="18" font-weight="800" fill="${INK}">${j.n}/7</text>`,
  },
  socks: {
    title: 'Find the matching pairs',
    start(j) {
      j.S = mix([0, 0, 1, 1, 2, 2, 3, 3]).map(c => ({ c, up: 0, got: 0 }));
      j.wait = 0;
      j.peek = 1.3;
    },
    down(j, x, y, snd) {
      if (j.wait > 0 || j.peek > 0) return;
      const i = clamp((x / 75) | 0, 0, 3) + (y > 75 ? 4 : 0),
        s = j.S[i];
      if (s.got || s.up) return;
      s.up = 1;
      snd(420 + s.c * 90, 0.08);
      const U = j.S.filter(s => s.up && !s.got);
      if (U.length === 2) {
        if (U[0].c === U[1].c) {
          U.forEach(s => (s.got = 1));
          snd(880, 0.14);
          if (j.S.every(s => s.got)) j.win = 1;
        } else j.wait = 0.55;
      }
    },
    tick(j, dt) {
      j.peek -= dt;
      if (j.wait > 0 && (j.wait -= dt) <= 0) j.S.forEach(s => s.got || (s.up = 0));
    },
    art: j =>
      j.S.map((s, i) => {
        const x = (i % 4) * 75 + 37,
          y = i > 3 ? 112 : 38,
          show = s.up || s.got || j.peek > 0;
        return show
          ? `<g transform="translate(${x} ${y}) rotate(${s.got ? Math.sin(j.t * 6 + i) * 8 : 0})" opacity="${s.got ? 0.55 : 1}"><path d="M-10-28H10V4L24 14q8 8-3 13L4 28q-14-3-14-18Z" fill="${SOCK[s.c]}" ${e}/><path d="M-10-18H10M-10-8H10" stroke="#fff" stroke-width="5"/></g>`
          : `<rect x="${x - 27}" y="${y - 28}" width="54" height="56" rx="12" fill="#fff" ${e}/><circle cx="${x}" cy="${y}" r="15" fill="#9fc3d6" ${e}/>`;
      }).join(''),
  },
  bolts: {
    title: 'Tap when the needle is in the green',
    start(j) {
      j.n = 0;
      j.a = 0;
      j.z = R(6.28);
    },
    down(j, x, y, snd) {
      const d = Math.abs(Math.atan2(Math.sin(j.a - j.z), Math.cos(j.a - j.z)));
      if (d < 0.52 - j.n * 0.07) {
        j.n++;
        j.z = j.a + 2 + R(2.4);
        snd(300 + j.n * 150, 0.12, 'square', 0.05);
        if (j.n > 2) j.win = 1;
      } else {
        j.n = Math.max(0, j.n - 1);
        j.bad = 0.35;
        snd(130, 0.2, 'sawtooth', 0.05);
      }
    },
    tick(j, dt) {
      j.a += dt * (2.5 + j.n * 0.7);
      j.bad = Math.max(0, (j.bad || 0) - dt);
    },
    art(j) {
      const w = 0.52 - j.n * 0.07,
        P = (a, r) => `${(105 + Math.cos(a) * r).toFixed(1)} ${(75 + Math.sin(a) * r).toFixed(1)}`;
      return `<circle cx="105" cy="75" r="62" fill="${j.bad ? '#ffd2cc' : '#fff'}" ${e}/><path d="M${P(j.z - w, 52)}A52 52 0 0 1 ${P(j.z + w, 52)}" fill="none" stroke="#1fb574" stroke-width="15"/><path d="M105 75L${P(j.a, 56)}" stroke="#e5341f" stroke-width="7" stroke-linecap="round"/><path d="m105 56 17 10v18l-17 10-17-10V66Z" fill="#9fb0ba" ${e} transform="rotate(${(j.a * 57).toFixed(0)} 105 75)"/>${[0, 1, 2].map(i => `<path d="m${205 + i * 32} 58 13 8v17l-13 8-13-8V66Z" fill="${i < j.n ? '#ffc51f' : '#dfe8ec'}" ${e}/>`).join('')}`;
    },
  },
  lab: {
    title: 'Watch the flasks, then repeat',
    start(j) {
      j.Q = Array.from({ length: 4 }, () => R(4) | 0);
      j.i = -1;
      j.at = 0.5;
      j.got = 0;
      j.lit = -1;
      j.L = 0;
    },
    down(j, x, y, snd) {
      if (j.i < j.Q.length) return;
      const k = clamp((x / 75) | 0, 0, 3);
      j.lit = k;
      j.L = 0.22;
      if (k === j.Q[j.got]) {
        snd(FLASK[k][1], 0.18, 'sine', 0.1);
        if (++j.got >= j.Q.length) j.win = 1;
      } else {
        snd(120, 0.35, 'sawtooth', 0.06);
        j.say = 'Fizzled! Watch once more.';
        Object.assign(j, { i: -1, at: 0.9, got: 0 });
      }
    },
    tick(j, dt, snd) {
      j.L -= dt;
      if (j.L < 0) j.lit = -1;
      if (j.i < j.Q.length && (j.at -= dt) < 0) {
        j.i++;
        j.at = 0.55;
        if (j.i < j.Q.length) {
          j.lit = j.Q[j.i];
          j.L = 0.36;
          snd(FLASK[j.lit][1], 0.25, 'sine', 0.1);
        } else j.say = 'Your turn!';
      }
    },
    art: j =>
      FLASK.map(([c], i) => {
        const x = 37 + i * 75,
          on = j.lit === i;
        return `<g transform="translate(${x} ${on ? 70 : 76})"><path d="M-9-52H9V-20L28 34q4 14-10 14h-36q-14 0-10-14L-9-20Z" fill="#fff" ${e}/><path d="M-17 6h34l11 28q4 14-10 14h-36q-14 0-10-14Z" fill="${c}" opacity="${on ? 1 : 0.42}"/><path d="M-9-52H9V-20L28 34q4 14-10 14h-36q-14 0-10-14L-9-20Z" fill="none" ${e}/>${on ? `<circle cx="-6" cy="-30" r="5" fill="${c}"/><circle cx="6" cy="-60" r="7" fill="${c}"/>` : ''}</g>`;
      }).join('') +
      `<g>${j.Q.map((_, i) => `<circle cx="${129 + i * 14}" cy="8" r="5" fill="${i < j.got ? '#1fb574' : '#fff'}" stroke="${INK}" stroke-width="2.500"/>`).join('')}</g>`,
  },
  scope: {
    title: 'Sweep the sea. Find the whale and hold on it.',
    start(j) {
      j.x = 60;
      j.y = 75;
      j.wx = 150 + R(110);
      j.wy = 40 + R(70);
      if (Math.random() < 0.5) {
        j.wx = 300 - j.wx;
        j.x = 240;
      }
    },
    down: (j, x, y) => ((j.x = x), (j.y = y)),
    move: (j, x, y) => ((j.x = x), (j.y = y)),
    tick(j, dt, snd) {
      j.wx = clamp(j.wx + Math.sin(j.t * 0.7) * dt * 16, 30, 270);
      const d = Math.hypot(j.x - j.wx, j.y - j.wy);
      j.on = d < 24 ? (j.on || 0) + dt : 0;
      if ((j.tk = (j.tk || 0) - dt) < 0) {
        j.tk = clamp(d / 160, 0.1, 0.8);
        snd(d < 24 ? 900 : 480, 0.05, 'sine', 0.05);
      }
      if (j.on > 0.75) j.win = 1;
    },
    art: j =>
      `<rect width="300" height="150" fill="#0b2b3c"/><clipPath id="sc"><circle cx="${j.x}" cy="${j.y}" r="40"/></clipPath><g clip-path="url(#sc)"><rect width="300" height="150" fill="#4fa9cf"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0 ${18 + i * 24}q15-9 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" fill="none" stroke="#a6dcf0" stroke-width="3" transform="translate(${Math.sin(j.t + i) * 8} 0)"/>`).join('')}<g transform="translate(50 120)"><path d="m-20 8 14-24 10 10 14-12 14 26Z" fill="#fff" ${e}/></g><g transform="translate(236 36)"><path d="m-20 8 10-18 12 6 16 12Z" fill="#fff" ${e}/></g><g transform="translate(${j.wx} ${j.wy})"><path d="M-24 6q2-20 24-20 24 0 28 14l10-8q2 12-10 17-6 8-28 8-22 0-24-11Z" fill="#22506c" ${e}/><circle cx="-13" cy="0" r="2.500" fill="#fff"/><path d="M-4-16q-6-10-12-8M-4-16q4-12 11-9" fill="none" stroke="#dff4fc" stroke-width="4" stroke-linecap="round"/></g></g><circle cx="${j.x}" cy="${j.y}" r="42" fill="none" stroke="${j.on ? '#1fb574' : '#ffc51f'}" stroke-width="7"/>`,
  },
  parcel: {
    title: 'Strap it down: tap all four corners',
    start: j =>
      (j.C = [
        [78, 30],
        [222, 30],
        [78, 122],
        [222, 122],
      ].map(([x, y]) => ({ x, y, ok: 0 }))),
    down(j, x, y, snd) {
      const c = j.C.find(c => !c.ok && Math.hypot(c.x - x, c.y - y) < 46);
      if (!c) return;
      c.ok = 1;
      snd(260 + j.C.filter(c => c.ok).length * 80, 0.09, 'square', 0.05);
      if (j.C.every(c => c.ok)) j.win = 1;
    },
    art: j =>
      `<rect x="70" y="22" width="160" height="108" rx="8" fill="#d59a5c" ${e}/><path d="M150 22v108M70 76h160" stroke="#8a5228" stroke-width="7"/><g transform="translate(150 76) rotate(-8)"><rect x="-34" y="-15" width="68" height="30" rx="5" fill="#fff" ${e}/><text y="6" text-anchor="middle" font-size="15" font-weight="800" fill="#e5341f">FRAGILE</text></g>${j.C.map(c => `<circle cx="${c.x}" cy="${c.y}" r="${c.ok ? 13 : 16 + Math.sin(j.t * 6) * 2.5}" fill="${c.ok ? '#1fb574' : '#ffc51f'}" ${e}/>`).join('')}`,
  },
};
