// The consoles: every control is a small skill game. Each one ends in a plain value (which fuse slot, which
// frequency, how many fish) or in a count of jobs done, so the host can check orders the same way for all of them.
export const COLORS = [
  ['red', '#e8413c'],
  ['blue', '#2f7df0'],
  ['yellow', '#f2b61f'],
  ['green', '#1fb574'],
];
export const FREQ = ['88.5', '92.1', '97.3', '101.9', '104.7'];
const FQN = FREQ.map(Number);
export const SATS = ['KRILL-1', 'ORCA-SAT', 'FISHNET'];
export const MORSE = ['•–', '••–', '–•–', '–––'];
export const ZONES = ['Chilly', 'Cozy', 'Toasty', 'Roasting'];
export const SPEC = ['krill', 'snowflake', 'germ', 'fish egg'];
export const POSES = ['Fish', 'Iceberg', 'Party', 'Help'];
export const MEMOS = ['walrus loan', 'orca merger', 'seal contract'];

export const K = {
  valve: { t: 'pick', n: 5 },
  fuse: { t: 'pick', n: 4 },
  tuner: { t: 'pick', n: 5 },
  dish: { t: 'pick', n: 3 },
  morse: { t: 'pick', n: 4 },
  catch: { t: 'tap', need: 3 },
  scale: { t: 'pick', n: 7 },
  vault: { t: 'pick', n: 10 },
  bunk: { t: 'pick', n: 4 },
  heater: { t: 'pick', n: 4 },
  scope: { t: 'pick', n: 4 },
  drill: { t: 'tap', need: 1 },
  key: { t: 'tap', need: 1 },
  flags: { t: 'pick', n: 4 },
  stamp: { t: 'pick', n: 3 },
};
export const typeOf = c => K[c.k].t,
  needOf = c => K[c.k].need || 0,
  span = c => K[c.k].n || 2;
export const relayable = c => ['vault', 'morse', 'tuner', 'scale', 'valve'].includes(c.k);
// what a value is called out loud
export function label(c, v) {
  switch (c.k) {
    case 'valve':
      return String(v + 1);
    case 'fuse':
    case 'bunk':
      return COLORS[v][0];
    case 'tuner':
      return FREQ[v];
    case 'dish':
      return SATS[v];
    case 'morse':
      return MORSE[v];
    case 'scale':
    case 'vault':
      return String(v);
    case 'heater':
      return ZONES[v];
    case 'scope':
      return SPEC[v];
    case 'flags':
      return POSES[v];
    case 'stamp':
      return MEMOS[v];
    default:
      return '';
  }
}
export function say(c, v) {
  const n = c.n,
    L = label(c, v);
  switch (c.k) {
    case 'valve':
      return `Vent ${n} at ${L}`;
    case 'fuse':
      return `Plug ${n} into ${L}`;
    case 'tuner':
      return `Tune ${n} to ${L}`;
    case 'dish':
      return `Track ${L} on ${n}`;
    case 'morse':
      return `Send ${L} on ${n}`;
    case 'catch':
      return `Catch 3 fish with ${n}`;
    case 'scale':
      return `Weigh ${L} fish on ${n}`;
    case 'vault':
      return `Open ${n} on ${L}`;
    case 'bunk':
      return `Put the ${L} penguin to bed in ${n}`;
    case 'heater':
      return `Set ${n} to ${L}`;
    case 'scope':
      return `Focus ${n} on the ${L}`;
    case 'drill':
      return `Drill a core with ${n}`;
    case 'key':
      return `Turn the key on ${n}`;
    case 'flags':
      return `Signal ${L} with ${n}`;
    case 'stamp':
      return `Approve the ${L} on ${n}`;
  }
}
// the same order with the value left out, for relay orders where someone else has it
export function sayHidden(c) {
  return (
    { valve: `Vent ${c.n}`, tuner: `Tune ${c.n}`, morse: `Send the signal on ${c.n}`, scale: `Weigh the fish on ${c.n}`, vault: `Open ${c.n}` }[
      c.k
    ] || say(c, 0)
  );
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const seed = s => {
  let h = 9;
  for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 2654435761);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
};
const FISH = (c = '#3d8ee8') =>
  `<svg viewBox="0 0 24 14"><path d="M2 7c4-6 12-6 16 0-4 6-12 6-16 0z" fill="${c}"/><path d="M17 7l5-4v8z" fill="${c}"/><circle cx="6" cy="6" r="1.3" fill="#fff"/></svg>`;
const PENG = c =>
  `<svg viewBox="0 0 30 36"><ellipse cx="15" cy="21" rx="11" ry="13" fill="#0b2b3c"/><ellipse cx="15" cy="24" rx="7" ry="9" fill="#fff"/><circle cx="11.5" cy="14" r="1.6" fill="#fff"/><circle cx="18.5" cy="14" r="1.6" fill="#fff"/><path d="M13 17h4l-2 2.5z" fill="#ffb21f"/><rect x="6" y="18.5" width="18" height="3.5" rx="1.7" fill="${c}"/></svg>`;
const SPECART = [
  '<g fill="#ff9a8a" stroke="#c4473a" stroke-width="2"><path d="M20 50q30-30 60 0q-30 18-60 0z"/><path d="M80 50l14-8M80 50l14 8M30 56l-6 14M42 58l-3 14M54 58l0 14M66 56l3 14" fill="none"/><circle cx="72" cy="45" r="3" fill="#0b2b3c"/></g>',
  '<g stroke="#bfe9fb" stroke-width="5" stroke-linecap="round"><path d="M50 12v76M17 31l66 38M17 69l66-38"/><path d="M50 24l-8-8M50 24l8-8M50 76l-8 8M50 76l8 8M27 37l-11 0M27 37l-4-10M73 63l11 0M73 63l4 10M27 63l-11 0M27 63l-4 10M73 37l11 0M73 37l4-10"/></g>',
  '<g fill="#8dde6a" stroke="#3c8c2b" stroke-width="2"><circle cx="50" cy="50" r="22"/><path d="M50 28v-12M50 72v12M28 50h-12M72 50h12M35 35l-8-8M65 65l8 8M35 65l-8 8M65 35l8-8" fill="none" stroke-width="4" stroke-linecap="round"/><circle cx="43" cy="45" r="4" fill="#0b2b3c"/><circle cx="57" cy="45" r="4" fill="#0b2b3c"/><path d="M42 57q8 6 16 0" fill="none" stroke="#0b2b3c"/></g>',
  '<g><circle cx="50" cy="50" r="26" fill="#ffd36b" stroke="#c98c00" stroke-width="3"/><circle cx="50" cy="50" r="12" fill="#f27a2c"/><circle cx="45" cy="45" r="4" fill="#fff" opacity=".8"/></g>',
];

// drag helper: move(dx, dy, e) while held, end(e) on release
function drag(el, start, move, end) {
  el.addEventListener('pointerdown', e => {
    if (start && start(e) === false) return;
    e.preventDefault();
    try {
      el.setPointerCapture(e.pointerId);
    } catch {}
    let lx = e.clientX,
      ly = e.clientY;
    const mv = ev => {
      move?.(ev.clientX - lx, ev.clientY - ly, ev);
      lx = ev.clientX;
      ly = ev.clientY;
    };
    const up = ev => {
      el.removeEventListener('pointermove', mv);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      end?.(ev);
    };
    el.addEventListener('pointermove', mv);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
  });
}
function canvasOf(el) {
  const cv = el.querySelector('canvas'),
    d = Math.min(2, devicePixelRatio || 1),
    r = cv.getBoundingClientRect();
  cv.width = Math.max(10, r.width * d);
  cv.height = Math.max(10, r.height * d);
  const x = cv.getContext('2d');
  x.setTransform(d, 0, 0, d, 0, 0);
  return { cv, x, w: r.width, h: r.height };
}
const angleAt = (el, e) => {
  const r = el.getBoundingClientRect();
  return Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2)));
};
const wrap = a => (a > Math.PI ? a - 6.283 : a < -Math.PI ? a + 6.283 : a);

// ---------- the games ----------
const G = {
  valve: {
    // a needle swings across the gauge; hit VENT when it is over the number
    html: () =>
      `<div class="row2"><svg class="gauge" viewBox="0 0 200 112">${[0, 1, 2, 3, 4]
        .map(i => {
          const a0 = Math.PI + (i * Math.PI) / 5,
            a1 = a0 + Math.PI / 5,
            r = 80;
          return `<path d="M${100 + Math.cos(a0) * r} ${100 + Math.sin(a0) * r}A${r} ${r} 0 0 1 ${100 + Math.cos(a1) * r} ${100 + Math.sin(a1) * r}" stroke="${['#5fb6dd', '#7fd08a', '#f2d34a', '#f29a3a', '#e8413c'][i]}" stroke-width="20" fill="none"/><text x="${100 + Math.cos(a0 + 0.31) * 56}" y="${100 + Math.sin(a0 + 0.31) * 56 + 6}" text-anchor="middle" class="gn">${i + 1}</text>`;
        })
        .join(
          '',
        )}<g class="ndl"><path d="M96 100L100 24L104 100z" fill="#0b2b3c"/></g><circle cx="100" cy="100" r="9" fill="#0b2b3c"/></svg><div class="col"><b class="lcd v"></b><button class="bigbtn vent">VENT</button></div></div><div class="steam"></div>`,
    init(c, x) {
      x.ph = Math.random() * 6;
      x.sp = 2.1 + Math.random() * 0.7;
      x.a = 0;
      x.el.querySelector('.vent').addEventListener('pointerdown', e => {
        e.preventDefault();
        const z = clamp(Math.floor(x.a / (Math.PI / 5)), 0, 4);
        x.set(z);
        x.sfx('vent');
        const s = x.el.querySelector('.steam');
        s.classList.remove('go');
        void s.offsetWidth;
        s.classList.add('go');
      });
    },
    frame(c, x, dt) {
      x.ph += dt * x.sp;
      x.a = Math.PI * (0.5 + 0.5 * Math.sin(x.ph));
      x.el.querySelector('.ndl').style.transform = `rotate(${x.a * 57.3 - 90}deg)`;
      x.text('.v', `SET ${x.v() + 1}`);
    },
  },
  fuse: {
    // drag the glowing fuse into the right colored slot
    html: () =>
      `<div class="fusebox">${COLORS.map(([n, col], i) => `<div class="fslot" data-i="${i}" style="--c:${col}"><i></i><span>${n}</span></div>`).join('')}<div class="fuse"><i></i></div></div>`,
    init(c, x) {
      const box = x.el.querySelector('.fusebox'),
        f = x.el.querySelector('.fuse');
      let px = 0,
        py = 0;
      const home = () => {
        const s = box.children[x.v()]?.getBoundingClientRect(),
          b = box.getBoundingClientRect();
        if (!s) return;
        f.style.left = s.left - b.left + s.width / 2 + 'px';
        f.style.top = s.top - b.top + s.height * 0.42 + 'px';
      };
      x.home = home;
      requestAnimationFrame(home);
      drag(
        f,
        () => {
          f.classList.add('up');
          x.sfx('grab');
        },
        (dx, dy) => {
          px += dx;
          py += dy;
          f.style.transform = `translate(calc(-50% + ${px}px), calc(-50% + ${py}px)) rotate(${px * 0.2}deg)`;
        },
        e => {
          f.classList.remove('up');
          const hit = [...box.querySelectorAll('.fslot')].find(s => {
            const r = s.getBoundingClientRect();
            return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top - 24 && e.clientY < r.bottom + 24;
          });
          px = py = 0;
          f.style.transform = '';
          if (hit) {
            x.set(+hit.dataset.i);
            x.sfx('zap');
            hit.classList.remove('zap');
            void hit.offsetWidth;
            hit.classList.add('zap');
          }
          home();
        },
      );
    },
    frame(c, x) {
      if (x.lastV !== x.v()) {
        x.lastV = x.v();
        x.home?.();
      }
    },
  },
  tuner: {
    // drag the dial strip; the static clears near a station, hold steady to lock it
    html: () =>
      `<div class="scr"><canvas></canvas><b class="lcd f"></b><i class="led"></i></div><div class="strip"><div class="ticks"></div><i class="ptr"></i></div>`,
    init(c, x) {
      x.f = FQN[x.v()];
      x.hold = 0;
      drag(
        x.el.querySelector('.strip'),
        () => x.sfx('grab'),
        dx => {
          x.f = clamp(x.f - dx * 0.035, 87.5, 108);
        },
      );
      x.cv = canvasOf(x.el);
    },
    frame(c, x, dt) {
      let j = 0,
        d = 99;
      FQN.forEach((q, k) => {
        const e = Math.abs(q - x.f);
        if (e < d) {
          d = e;
          j = k;
        }
      });
      const near = d < 0.18;
      x.hold = near ? x.hold + dt : 0;
      if (near && x.hold > 0.7 && x.v() !== j) {
        x.set(j);
        x.sfx('lock');
      }
      const locked = near && x.v() === j;
      x.text('.f', x.f.toFixed(1) + ' MHz');
      x.el.querySelector('.led').classList.toggle('on', locked);
      x.el.querySelector('.ticks').style.backgroundPositionX = `${-x.f * 40}px`;
      const { x: g, w, h } = x.cv;
      g.clearRect(0, 0, w, h);
      g.strokeStyle = locked ? '#7dffa8' : '#7fe0ff';
      g.lineWidth = 2.5;
      g.beginPath();
      const noise = clamp(d / 1.5, 0, 1),
        t = performance.now() / 1000;
      for (let i = 0; i <= w; i += 3) {
        const y = h / 2 + Math.sin((i / w) * 6.283 * 3 + t * 6) * h * 0.28 * (1 - noise * 0.6) + (Math.random() - 0.5) * h * 0.8 * noise;
        i ? g.lineTo(i, y) : g.moveTo(i, y);
      }
      g.stroke();
    },
  },
  dish: {
    // drag the crosshair onto the right satellite and keep it there
    html: () => `<div class="scr radar"><canvas></canvas><b class="lcd s"></b></div>`,
    init(c, x) {
      x.cv = canvasOf(x.el);
      x.cx = 0.5;
      x.cy = 0.5;
      x.hold = [0, 0, 0];
      const r = seed(c.i);
      x.orb = SATS.map(() => [r() * 6, 0.3 + r() * 0.3, 0.5 + r() * 0.5, r() * 6]);
      const cv = x.cv.cv;
      const at = e => {
        const b = cv.getBoundingClientRect();
        x.cx = clamp((e.clientX - b.left) / b.width, 0, 1);
        x.cy = clamp((e.clientY - b.top) / b.height, 0, 1);
      };
      drag(
        cv,
        e => {
          at(e);
        },
        (dx, dy, e) => at(e),
      );
    },
    frame(c, x, dt) {
      const { x: g, w, h } = x.cv,
        t = performance.now() / 1000;
      g.clearRect(0, 0, w, h);
      g.strokeStyle = 'rgba(125,255,168,.25)';
      g.lineWidth = 1;
      for (const r of [0.15, 0.3, 0.45]) {
        g.beginPath();
        g.ellipse(w / 2, h / 2, w * r, h * r, 0, 0, 7);
        g.stroke();
      }
      const sw = t * 1.8;
      g.strokeStyle = 'rgba(125,255,168,.5)';
      g.beginPath();
      g.moveTo(w / 2, h / 2);
      g.lineTo(w / 2 + Math.cos(sw) * w * 0.5, h / 2 + Math.sin(sw) * h * 0.5);
      g.stroke();
      let best = -1;
      x.orb.forEach(([p, r, s, q], k) => {
        const a = p + t * s * 0.6,
          sx = 0.5 + Math.cos(a) * r * 0.8,
          sy = 0.5 + Math.sin(a * 1.3 + q) * r * 0.75,
          d = Math.hypot((sx - x.cx) * w, (sy - x.cy) * h);
        x.hold[k] = d < 24 ? x.hold[k] + dt : Math.max(0, x.hold[k] - dt * 2);
        if (x.hold[k] > 1.1 && x.v() !== k) {
          x.set(k);
          x.sfx('lock');
          x.hold[k] = 0;
        }
        g.fillStyle = x.v() === k ? '#7dffa8' : '#ffd36b';
        g.fillRect(sx * w - 8, sy * h - 3, 16, 6);
        g.fillRect(sx * w - 2, sy * h - 7, 4, 14);
        g.font = '800 10px Archivo,sans-serif';
        g.fillText(SATS[k], sx * w + 10, sy * h + 4);
        if (x.hold[k] > 0.05) best = k;
      });
      g.strokeStyle = '#ff6b57';
      g.lineWidth = 2;
      const X = x.cx * w,
        Y = x.cy * h;
      g.beginPath();
      g.arc(X, Y, 14, 0, 7);
      g.moveTo(X - 22, Y);
      g.lineTo(X + 22, Y);
      g.moveTo(X, Y - 22);
      g.lineTo(X, Y + 22);
      g.stroke();
      if (best >= 0) {
        g.strokeStyle = '#7dffa8';
        g.lineWidth = 4;
        g.beginPath();
        g.arc(X, Y, 18, -1.57, -1.57 + (6.283 * x.hold[best]) / 1.1);
        g.stroke();
      }
      x.text('.s', `TRACKING ${SATS[x.v()]}`);
    },
  },
  morse: {
    // short press for a dot, long press for a dash
    html: () =>
      `<div class="row2"><button class="mkey"><i></i></button><div class="col"><div class="tape2"><span class="buf"></span></div><b class="lcd m"></b><div class="muted2">Short tap • · long press –</div></div></div>`,
    init(c, x) {
      x.buf = '';
      const k = x.el.querySelector('.mkey');
      k.addEventListener('pointerdown', e => {
        e.preventDefault();
        x.t0 = performance.now();
        k.classList.add('down');
        x.sfx('beepOn');
      });
      const up = () => {
        if (!x.t0) return;
        const d = performance.now() - x.t0;
        x.t0 = 0;
        k.classList.remove('down');
        x.sfx('beepOff');
        x.buf += d < 230 ? '•' : '–';
        x.last = performance.now();
      };
      k.addEventListener('pointerup', up);
      k.addEventListener('pointerleave', up);
      k.addEventListener('pointercancel', up);
    },
    frame(c, x) {
      x.text('.buf', x.buf || '…');
      x.text('.m', `SENT ${MORSE[x.v()]}`);
      if (x.buf && !x.t0 && performance.now() - x.last > 900) {
        const i = MORSE.indexOf(x.buf);
        if (i >= 0) {
          x.set(i);
          x.sfx('lock');
        } else x.sfx('err');
        x.flash(i >= 0);
        x.buf = '';
      }
    },
  },
  catch: {
    // fish leap out of the water; tap them in mid-air
    html: () => `<div class="scr sea"><canvas></canvas><b class="lcd n"></b></div>`,
    init(c, x) {
      x.cv = canvasOf(x.el);
      x.fish = [];
      x.next = 0;
      x.got = 0;
      x.pops = [];
      x.cv.cv.addEventListener('pointerdown', e => {
        e.preventDefault();
        const b = x.cv.cv.getBoundingClientRect(),
          px = e.clientX - b.left,
          py = e.clientY - b.top;
        const i = x.fish.findIndex(f => Math.hypot(f.x - px, f.y - py) < 32);
        if (i >= 0) {
          const f = x.fish.splice(i, 1)[0];
          x.got++;
          x.tap(1);
          x.sfx('catch');
          x.pops.push({ x: f.x, y: f.y, t: 0 });
        } else x.sfx('miss');
      });
    },
    frame(c, x, dt) {
      const { x: g, w, h } = x.cv;
      g.clearRect(0, 0, w, h);
      x.next -= dt;
      if (x.next < 0) {
        x.next = 0.5 + Math.random() * 0.55;
        x.fish.push({
          x: 24 + Math.random() * (w - 48),
          y: h + 10,
          vx: (Math.random() - 0.5) * 90,
          vy: -Math.sqrt(2 * h * 3.4 * h * (0.55 + Math.random() * 0.35)),
        });
      }
      g.fillStyle = 'rgba(127,224,255,.3)';
      for (let i = 0; i < w; i += 18) g.fillRect(i, h - 10 + Math.sin(i * 0.1 + performance.now() / 300) * 3, 10, 12);
      x.fish = x.fish.filter(f => {
        f.vy += h * 3.4 * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        g.save();
        g.translate(f.x, f.y);
        g.rotate(Math.atan2(f.vy, f.vx) + Math.PI);
        g.fillStyle = '#ffd36b';
        g.beginPath();
        g.ellipse(0, 0, 13, 7, 0, 0, 7);
        g.fill();
        g.beginPath();
        g.moveTo(11, 0);
        g.lineTo(21, -7);
        g.lineTo(21, 7);
        g.fill();
        g.fillStyle = '#0b2b3c';
        g.beginPath();
        g.arc(-6, -2, 1.8, 0, 7);
        g.fill();
        g.restore();
        return f.y < h + 30;
      });
      x.pops = x.pops.filter(p => {
        p.t += dt;
        g.fillStyle = `rgba(125,255,168,${Math.max(0, 1 - p.t * 2)})`;
        g.font = '400 18px Bagel,sans-serif';
        g.fillText('+1', p.x - 10, p.y - p.t * 60);
        return p.t < 0.5;
      });
      x.text('.n', `CAUGHT ${x.got}`);
    },
  },
  scale: {
    // tap the pile to add fish, tap the pan to take one off; the needle swings
    html: () =>
      `<div class="row2"><button class="pile">${FISH()}${FISH('#5aa8ff')}${FISH()}<span>tap to add</span></button><div class="col"><div class="pan"><div class="fishes"></div><i></i></div><svg class="mini" viewBox="0 0 100 56"><path d="M10 50A40 40 0 0 1 90 50" fill="none" stroke="#cfdde3" stroke-width="8"/><g class="ndl2"><path d="M48 50L50 14L52 50z" fill="#e8413c"/></g><circle cx="50" cy="50" r="5" fill="#0b2b3c"/></svg><b class="lcd w"></b></div></div>`,
    init(c, x) {
      x.a = 0;
      x.va = 0;
      x.el.querySelector('.pile').addEventListener('pointerdown', e => {
        e.preventDefault();
        if (x.v() < 6) {
          x.set(x.v() + 1);
          x.sfx('plop');
          x.va += 3;
        }
      });
      x.el.querySelector('.pan').addEventListener('pointerdown', e => {
        e.preventDefault();
        if (x.v() > 0) {
          x.set(x.v() - 1);
          x.sfx('plop');
          x.va -= 3;
        }
      });
    },
    frame(c, x, dt) {
      const tgt = (x.v() / 6 - 0.5) * 2.6;
      x.va += (tgt - x.a) * 60 * dt;
      x.va *= Math.pow(0.02, dt);
      x.a += x.va * dt;
      x.el.querySelector('.ndl2').style.transform = `rotate(${x.a * 57.3}deg)`;
      if (x.lastV !== x.v()) {
        x.lastV = x.v();
        x.el.querySelector('.fishes').innerHTML = Array.from({ length: x.v() }, () => FISH()).join('') || '<em>empty · tap pan to remove</em>';
      }
      x.text('.w', `${x.v()} FISH`);
    },
  },
  vault: {
    // spin the dial to the number (it clicks), then pull OPEN
    html: () =>
      `<div class="row2"><div class="dial"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#3b5b6b"/><g class="drot">${[...Array(10)].map((_, i) => `<text x="${60 + Math.sin(i * 0.628) * 42}" y="${60 - Math.cos(i * 0.628) * 42 + 6}" text-anchor="middle" class="dn">${i}</text>`).join('')}<circle cx="60" cy="60" r="26" fill="#5a7c8c"/><rect x="56" y="36" width="8" height="48" rx="4" fill="#8fa8b4"/></g><path d="M54 2h12l-6 10z" fill="#ffc51f"/></svg></div><div class="col"><b class="lcd at"></b><button class="bigbtn open">OPEN</button></div></div>`,
    init(c, x) {
      x.rot = -x.v() * 0.628;
      x.num = x.v();
      const d = x.el.querySelector('.dial');
      let la = 0;
      drag(
        d,
        e => {
          la = angleAt(d, e);
        },
        (dx, dy, e) => {
          const a = angleAt(d, e);
          x.rot += wrap(a - la);
          la = a;
          const n = ((Math.round(-x.rot / 0.628) % 10) + 10) % 10;
          if (n !== x.num) {
            x.num = n;
            x.sfx('click');
          }
        },
      );
      x.el.querySelector('.open').addEventListener('pointerdown', e => {
        e.preventDefault();
        x.set(x.num);
        x.sfx('clunk');
        x.flash(true);
      });
    },
    frame(c, x) {
      x.el.querySelector('.drot').style.transform = `rotate(${x.rot * 57.3}deg)`;
      x.text('.at', `DIAL ${x.num} · OPEN ${x.v()}`);
    },
  },
  bunk: {
    // drag the right sleepy penguin into the bunk
    html: () =>
      `<div class="bunks"><div class="bed"><div class="sleeper"></div><i class="blanket"></i><b class="zzz">z z z</b></div><div class="queue">${COLORS.map(([n, col], i) => `<div class="pg" data-i="${i}">${PENG(col)}</div>`).join('')}</div></div>`,
    init(c, x) {
      const bed = x.el.querySelector('.bed');
      x.el.querySelectorAll('.pg').forEach(p => {
        let px = 0,
          py = 0;
        drag(
          p,
          () => {
            p.classList.add('up');
            x.sfx('grab');
          },
          (dx, dy) => {
            px += dx;
            py += dy;
            p.style.transform = `translate(${px}px,${py}px) scale(1.15)`;
          },
          e => {
            p.classList.remove('up');
            p.style.transform = '';
            px = py = 0;
            const r = bed.getBoundingClientRect();
            if (e.clientX > r.left - 14 && e.clientX < r.right + 14 && e.clientY > r.top - 24 && e.clientY < r.bottom + 24) {
              x.set(+p.dataset.i);
              x.sfx('plop');
            }
          },
        );
      });
    },
    frame(c, x) {
      if (x.lastV !== x.v()) {
        x.lastV = x.v();
        x.el.querySelector('.sleeper').innerHTML = PENG(COLORS[x.v()][1]);
        x.el.querySelectorAll('.pg').forEach(p => p.classList.toggle('gone', +p.dataset.i === x.v()));
      }
    },
  },
  heater: {
    // hold to heat, let go to cool; keep it in a band long enough to set it
    html: () =>
      `<div class="therm"><div class="zones">${ZONES.map((z, i) => `<span>${z}</span>`).join('')}</div><div class="merc"><i></i></div><div class="row2"><button class="bigbtn heat">HOLD TO HEAT</button><b class="lcd h"></b></div></div>`,
    init(c, x) {
      x.T = x.v() * 25 + 12;
      x.hold = 0;
      const b = x.el.querySelector('.heat');
      b.addEventListener('pointerdown', e => {
        e.preventDefault();
        x.on = 1;
        b.classList.add('down');
        x.sfx('heat');
      });
      const off = () => {
        x.on = 0;
        b.classList.remove('down');
      };
      b.addEventListener('pointerup', off);
      b.addEventListener('pointerleave', off);
      b.addEventListener('pointercancel', off);
    },
    frame(c, x, dt) {
      x.T = clamp(x.T + (x.on ? 38 : -17) * dt, 0, 100);
      const z = Math.min(3, Math.floor(x.T / 25));
      x.hold = z === x.z ? x.hold + dt : 0;
      x.z = z;
      if (x.hold > 1.2 && x.v() !== z) {
        x.set(z);
        x.sfx('lock');
      }
      x.el.querySelector('.merc i').style.width = x.T + '%';
      x.el.querySelectorAll('.zones span').forEach((s, i) => {
        s.classList.toggle('cur', i === z);
        s.classList.toggle('set', i === x.v());
        s.style.setProperty('--p', i === z && x.v() !== z ? Math.min(1, x.hold / 1.2) : 0);
      });
      x.text('.h', `SET ${ZONES[x.v()].toUpperCase()}`);
    },
  },
  scope: {
    // slide the focus until the specimen goes sharp
    html: () =>
      `<div class="row2"><div class="lens"><svg viewBox="0 0 100 100" class="spec"></svg></div><div class="col"><div class="strip focus"><div class="ticks"></div><i class="ptr"></i></div><b class="lcd sp"></b><div class="muted2">Drag the focus strip</div></div></div>`,
    init(c, x) {
      const r = seed(c.i);
      x.stops = SPEC.map((_, i) => 0.08 + i * 0.28 + r() * 0.06);
      x.pos = x.stops[x.v()];
      x.hold = 0;
      drag(
        x.el.querySelector('.focus'),
        () => x.sfx('grab'),
        dx => {
          x.pos = clamp(x.pos + dx / 600, 0, 1);
        },
      );
    },
    frame(c, x, dt) {
      let j = 0,
        d = 9;
      x.stops.forEach((s, k) => {
        const e = Math.abs(s - x.pos);
        if (e < d) {
          d = e;
          j = k;
        }
      });
      const blur = Math.min(10, d * 160);
      x.hold = blur < 0.9 ? x.hold + dt : 0;
      if (x.hold > 0.6 && x.v() !== j) {
        x.set(j);
        x.sfx('lock');
      }
      const sp = x.el.querySelector('.spec');
      if (sp.dataset.j !== String(j)) {
        sp.dataset.j = j;
        sp.innerHTML = SPECART[j];
      }
      sp.style.filter = `blur(${blur.toFixed(1)}px)`;
      x.el.querySelector('.focus .ticks').style.backgroundPositionX = `${-x.pos * 600}px`;
      x.text('.sp', blur < 0.9 ? `SHARP: ${SPEC[j].toUpperCase()}` : `ON: ${SPEC[x.v()].toUpperCase()}`);
    },
  },
  drill: {
    // crank three turns for a core, but not so fast it overheats
    html: () =>
      `<div class="row2"><div class="crank"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#5a7c8c"/><circle cx="50" cy="50" r="33" fill="#3b5b6b"/><g class="arm"><rect x="46" y="12" width="8" height="40" rx="4" fill="#dfe9ee"/><circle cx="50" cy="14" r="11" fill="#e8413c"/></g><circle cx="50" cy="50" r="7" fill="#0b2b3c"/></svg></div><div class="col"><div class="bar2"><span>DEPTH</span><i class="dep"></i></div><div class="bar2 hot"><span>HEAT</span><i class="ht"></i></div><b class="lcd d"></b></div></div>`,
    init(c, x) {
      x.rot = 0;
      x.dep = 0;
      x.heat = 0;
      x.jam = 0;
      const cr = x.el.querySelector('.crank');
      let la = 0;
      drag(
        cr,
        e => {
          la = angleAt(cr, e);
        },
        (dx, dy, e) => {
          const a = angleAt(cr, e),
            d = wrap(a - la);
          la = a;
          if (x.jam > 0) return;
          x.rot += d;
          x.dep += Math.abs(d) / (6.283 * 3);
          x.heat += Math.abs(d) * 8;
          if (Math.random() < 0.3) x.sfx('grind');
          if (x.dep >= 1) {
            x.dep = 0;
            x.tap(1);
            x.sfx('core');
            x.flash(true);
          }
        },
      );
    },
    frame(c, x, dt) {
      x.heat = Math.max(0, x.heat - 30 * dt);
      if (x.heat > 100 && x.jam <= 0) {
        x.jam = 1.6;
        x.sfx('err');
      }
      if (x.jam > 0) {
        x.jam -= dt;
        if (x.jam <= 0) x.heat = 40;
      }
      x.el.querySelector('.arm').style.transform = `rotate(${x.rot}rad)`;
      x.el.querySelector('.dep').style.width = x.dep * 100 + '%';
      x.el.querySelector('.ht').style.width = Math.min(100, x.heat) + '%';
      x.el.classList.toggle('jam', x.jam > 0);
      x.text('.d', x.jam > 0 ? 'OVERHEATED!' : 'CRANK · NOT TOO FAST');
    },
  },
  key: {
    // drag the key into the slot, then twist it
    html: () =>
      `<div class="row2"><div class="keyhole"><div class="plate"><i class="slot"></i></div><div class="kkey"><svg viewBox="0 0 40 90"><circle cx="20" cy="18" r="15" fill="#f2b61f" stroke="#c98c00" stroke-width="3"/><circle cx="20" cy="18" r="5" fill="#3b5b6b"/><rect x="16" y="30" width="8" height="52" fill="#f2b61f"/><rect x="24" y="60" width="8" height="6" fill="#f2b61f"/><rect x="24" y="72" width="6" height="6" fill="#f2b61f"/></svg></div></div><div class="col"><b class="lcd k"></b><div class="muted2">Drag the key down, then turn it</div></div></div>`,
    init(c, x) {
      x.st = 0;
      x.dy = 0;
      x.ang = 0;
      const k = x.el.querySelector('.kkey'),
        hole = x.el.querySelector('.keyhole');
      let la = 0;
      drag(
        k,
        e => {
          la = angleAt(hole, e);
        },
        (dx, dy, e) => {
          if (x.st === 0) {
            x.dy = clamp(x.dy + dy, 0, 46);
            if (x.dy >= 44) {
              x.st = 1;
              x.sfx('click');
            }
          } else if (x.st === 1) {
            const a = angleAt(hole, e);
            x.ang = clamp(x.ang + wrap(a - la) * 57.3, 0, 95);
            la = a;
            if (x.ang > 85) {
              x.st = 2;
              x.tap(1);
              x.sfx('launch');
              x.flash(true);
              setTimeout(() => {
                x.st = 0;
                x.dy = 0;
                x.ang = 0;
              }, 900);
            }
          }
        },
        () => {
          if (x.st === 0) x.dy = 0;
          if (x.st === 1 && x.ang < 85) x.ang = 0;
        },
      );
    },
    frame(c, x) {
      x.el.querySelector('.kkey').style.transform = `translateY(${x.dy}px) rotate(${x.ang}deg)`;
      x.text('.k', x.st === 2 ? 'LAUNCHED!' : x.st === 1 ? 'NOW TURN IT' : 'INSERT KEY');
    },
  },
  flags: {
    // raise and lower each wing's flag to make the signal
    html: () =>
      `<div class="row2"><div class="sema"><svg viewBox="0 0 120 110"><g class="armL"><rect x="30" y="58" width="30" height="5" rx="2" fill="#0b2b3c"/><path d="M24 44h16v16H24z" fill="#e8413c"/></g><g class="armR"><rect x="60" y="58" width="30" height="5" rx="2" fill="#0b2b3c"/><path d="M80 44h16v16H80z" fill="#f2b61f"/></g><ellipse cx="60" cy="72" rx="20" ry="26" fill="#0b2b3c"/><ellipse cx="60" cy="78" rx="12" ry="17" fill="#fff"/><circle cx="54" cy="58" r="2.4" fill="#fff"/><circle cx="66" cy="58" r="2.4" fill="#fff"/><path d="M57 63h6l-3 4z" fill="#ffb21f"/></svg><button class="hl" aria-label="left flag"></button><button class="hr" aria-label="right flag"></button></div><div class="col"><b class="lcd p"></b><div class="muted2">Tap a wing to raise or lower its flag</div></div></div>`,
    init(c, x) {
      x.el.querySelector('.hl').addEventListener('pointerdown', e => {
        e.preventDefault();
        x.set(x.v() ^ 1);
        x.sfx('flap');
      });
      x.el.querySelector('.hr').addEventListener('pointerdown', e => {
        e.preventDefault();
        x.set(x.v() ^ 2);
        x.sfx('flap');
      });
    },
    frame(c, x) {
      const v = x.v();
      x.el.querySelector('.armL').style.transform = `rotate(${v & 1 ? 60 : -25}deg)`;
      x.el.querySelector('.armR').style.transform = `rotate(${v & 2 ? -60 : 25}deg)`;
      x.text('.p', `SIGNAL: ${POSES[v].toUpperCase()}`);
    },
  },
  stamp: {
    // flip to the right memo and slam the stamp
    html: () =>
      `<div class="row2"><div class="memos"><button class="prev" aria-label="previous memo">‹</button><div class="memo"><small>MEMO</small><b class="mt"></b><i class="stampmark">APPROVED</i></div><button class="next" aria-label="next memo">›</button></div><button class="bigbtn stampb">STAMP</button></div>`,
    init(c, x) {
      x.cur = (x.v() + 1) % 3;
      const m = x.el.querySelector('.memo');
      const go = d => {
        x.cur = (x.cur + d + 3) % 3;
        x.sfx('flap');
        m.classList.remove('slide');
        void m.offsetWidth;
        m.classList.add('slide');
      };
      x.el.querySelector('.prev').addEventListener('pointerdown', e => {
        e.preventDefault();
        go(-1);
      });
      x.el.querySelector('.next').addEventListener('pointerdown', e => {
        e.preventDefault();
        go(1);
      });
      let sx = 0;
      m.addEventListener('pointerdown', e => {
        sx = e.clientX;
      });
      m.addEventListener('pointerup', e => {
        const d = e.clientX - sx;
        if (Math.abs(d) > 30) go(d < 0 ? 1 : -1);
      });
      x.el.querySelector('.stampb').addEventListener('pointerdown', e => {
        e.preventDefault();
        x.set(x.cur);
        x.sfx('stamp');
        const s = x.el.querySelector('.stampmark');
        s.classList.remove('slam');
        void s.offsetWidth;
        s.classList.add('slam');
      });
    },
    frame(c, x) {
      x.text(
        '.mt',
        MEMOS[x.cur].replace(/^./, s => s.toUpperCase()),
      );
      x.el.querySelector('.stampmark').classList.toggle('on', x.cur === x.v());
    },
  },
};

// ---------- the console ----------
const live = [];
export function stationHTML(st) {
  return `<div class="stn">${st.c.map(c => `<div class="ctl" data-k="${c.k}" data-c="${c.i}"><label><span class="tape">${esc(c.n)}</span><i class="lamp"></i></label><div class="gbody">${G[c.k].html(c)}</div></div>`).join('')}</div>`;
}
// call right after stationHTML is on screen; tell(kind, controlId, extra) reports every change
export function mount(root, st, me, tell) {
  live.length = 0;
  for (const c of st.c) {
    const el = root.querySelector(`.ctl[data-c="${c.i}"]`);
    if (!el) continue;
    const x = {
      el,
      c,
      v: () => +(me.c[c.i] || 0),
      set: v => {
        me.c[c.i] = v;
        tell('set', c.i, c.k);
        lamp(el);
      },
      tap: n => {
        me.t[c.i] = (me.t[c.i] || 0) + n;
        tell('tap', c.i, c.k);
        lamp(el);
      },
      sfx: k => tell('sfx', c.i, k),
      text: (sel, s) => {
        const e = el.querySelector(sel);
        if (e && e.textContent !== s) e.textContent = s;
      },
      flash: ok => {
        el.classList.remove('good', 'bad');
        void el.offsetWidth;
        el.classList.add(ok ? 'good' : 'bad');
      },
    };
    G[c.k].init(c, x);
    live.push(x);
  }
}
function lamp(el) {
  const l = el.querySelector('.lamp');
  l.classList.remove('blink');
  void l.offsetWidth;
  l.classList.add('blink');
}
export function tickConsole(dt) {
  for (const x of live) if (x.el.isConnected) G[x.c.k].frame(x.c, x, dt);
}
export function stolen(root, cid) {
  for (const x of live) {
    const on = x.c.i === cid;
    x.el.classList.toggle('stolen', on);
    const t = x.el.querySelector('.tape'),
      want = on ? '??? (a skua took it)' : x.c.n;
    if (t.textContent !== want) t.textContent = want;
  }
}
