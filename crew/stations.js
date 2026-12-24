// The consoles. Every penguin runs three stations, two controls each. A control is one of twelve kinds, and
// every kind keeps one plain value (a choice, a level, on/off) or a count of taps, so the host can check orders.
export const DIALS = [
  ['Herring', 'Krill', 'Squid', 'Cod'],
  ['Low', 'Mid', 'High', 'Max'],
  ['Slush', 'Snow', 'Ice', 'Berg'],
  ['Beta', 'Live', 'Viral', 'Legend'],
  ['Calm', 'Breezy', 'Gusty', 'Gale'],
  ['Nap', 'Snack', 'Work', 'Party'],
];
export const DIRS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
export const CRATES = [
  ['red', '#e8413c'],
  ['blue', '#2f7df0'],
  ['yellow', '#f2b61f'],
  ['green', '#1fb574'],
];
export const FREQ = ['88.5', '92.1', '97.3', '101.9', '104.7'];
export const K = {
  knob: { t: 'pick' },
  compass: { t: 'pick' },
  crates: { t: 'pick' },
  tuner: { t: 'pick' },
  lever: { t: 'lev', max: 5 },
  scale: { t: 'lev', max: 6 },
  thermo: { t: 'lev', max: 6 },
  toggle: { t: 'tog' },
  button: { t: 'tap', need: 1 },
  morse: { t: 'tap', need: 3 },
  hold: { t: 'tap', need: 1 },
  crank: { t: 'tap', need: 2 },
};
export const typeOf = c => K[c.k].t,
  needOf = c => K[c.k].need || 0;
export const span = c =>
  c.k === 'knob' ? 4 : c.k === 'compass' ? 8 : c.k === 'crates' ? 4 : c.k === 'tuner' ? 5 : K[c.k].t === 'lev' ? K[c.k].max + 1 : 2;
const VERBS = ['Press', 'Smash', 'Bonk', 'Slap'];
export function say(c, v) {
  switch (c.k) {
    case 'knob':
      return `Turn ${c.n} to ${DIALS[c.o][v]}`;
    case 'compass':
      return `Aim ${c.n} ${DIRS[v]}`;
    case 'crates':
      return `Load the ${CRATES[v][0]} crate on ${c.n}`;
    case 'tuner':
      return `Tune ${c.n} to ${FREQ[v]}`;
    case 'lever':
      return `Set ${c.n} to ${v}`;
    case 'scale':
      return `Weigh ${v} fish on ${c.n}`;
    case 'thermo':
      return `Set ${c.n} to ${v > 3 ? '+' : ''}${v - 3}°`;
    case 'toggle':
      return `Switch ${c.n} ${v ? 'ON' : 'OFF'}`;
    case 'button':
      return `${VERBS[v % 4]} ${c.n}`;
    case 'morse':
      return `Tap ${c.n} three times`;
    case 'hold':
      return `Hold down ${c.n}`;
    case 'crank':
      return `Crank ${c.n} twice`;
  }
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const FISH =
  '<svg viewBox="0 0 24 14"><path d="M2 7c4-6 12-6 16 0-4 6-12 6-16 0z" fill="#2f7df0"/><path d="M17 7l5-4v8z" fill="#2f7df0"/><circle cx="6" cy="6" r="1.2" fill="#fff"/></svg>';

export function controlHTML(c) {
  const id = c.i;
  let w = '';
  switch (c.k) {
    case 'knob':
      w = `<div class="knob"><svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="31" fill="#0b2b3c"/><circle cx="50" cy="50" r="31" fill="#3b5b6b"/><circle cx="50" cy="50" r="24" fill="#5a7c8c"/><g class="kp"><rect x="46.5" y="20" width="7" height="24" rx="3.5" fill="#ffc51f"/></g></svg>${DIALS[c.o].map((l, v) => `<button class="kl k${v}" data-pick="${id}" data-v="${v}">${l}</button>`).join('')}</div>`;
      break;
    case 'compass':
      w = `<div class="comp"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="22" fill="#dfe9ee"/><g class="dp"><path d="M50 30 L60 52 L50 47 L40 52Z" fill="#e5341f"/><circle cx="50" cy="56" r="6" fill="#0b2b3c"/></g></svg>${DIRS.map(
        (d, v) => {
          const a = (v * Math.PI) / 4;
          return `<button class="cd" style="left:${50 + Math.sin(a) * 39}%;top:${50 - Math.cos(a) * 39}%" data-pick="${id}" data-v="${v}">${d}</button>`;
        },
      ).join('')}</div>`;
      break;
    case 'crates':
      w = `<div class="crates">${CRATES.map(([n, col], v) => `<button class="crate" style="--c:${col}" data-pick="${id}" data-v="${v}"><i></i><span>${n}</span></button>`).join('')}</div>`;
      break;
    case 'tuner':
      w = `<div class="tuner"><div class="scope"><svg viewBox="0 0 200 40" preserveAspectRatio="none"><path class="wave" fill="none" stroke="#7fe0ff" stroke-width="2.5"/></svg><b class="fq">88.5</b></div><div class="presets">${FREQ.map((f, v) => `<button data-pick="${id}" data-v="${v}">${f}</button>`).join('')}</div></div>`;
      break;
    case 'lever':
      w = `<div class="lever" data-lev="${id}" data-max="5"><div class="slot">${[0, 1, 2, 3, 4, 5].map(v => `<span style="left:${v * 20}%">${v}</span>`).join('')}</div><div class="hdl"></div></div>`;
      break;
    case 'scale':
      w = `<div class="scale"><button class="st" data-step="${id}" data-d="-1" data-max="6">−</button><div class="pan"><div class="fishes"></div><i></i></div><button class="st" data-step="${id}" data-d="1" data-max="6">+</button></div>`;
      break;
    case 'thermo':
      w = `<div class="thermo"><button class="st" data-step="${id}" data-d="-1" data-max="6">▼</button><div class="tube"><i></i><b>0°</b></div><button class="st" data-step="${id}" data-d="1" data-max="6">▲</button></div>`;
      break;
    case 'toggle':
      w = `<button class="tog" data-tog="${id}"><span>OFF</span><i></i></button>`;
      break;
    case 'button':
      w = `<button class="push" data-tap="${id}"><span>PUSH</span></button>`;
      break;
    case 'morse':
      w = `<div class="morse"><button class="key" data-tap="${id}" data-morse="1"><i></i></button><div class="dots"></div></div>`;
      break;
    case 'hold':
      w = `<button class="hold" data-hold="${id}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#dfe9ee" stroke-width="9"/><circle class="ring" cx="50" cy="50" r="42" fill="none" stroke="#1fb574" stroke-width="9" stroke-dasharray="264" stroke-dashoffset="264" transform="rotate(-90 50 50)"/><path d="M42 30h16v26l-5 5v12h-6V61l-5-5z" fill="#0b2b3c"/></svg><span>HOLD</span></button>`;
      break;
    case 'crank':
      w = `<div class="crank" data-crank="${id}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#5a7c8c"/><circle cx="50" cy="50" r="30" fill="#3b5b6b"/><g class="arm"><rect x="46" y="14" width="8" height="38" rx="4" fill="#dfe9ee"/><circle cx="50" cy="16" r="10" fill="#e5341f"/></g><circle cx="50" cy="50" r="7" fill="#0b2b3c"/></svg><div class="cdots"><i></i><i></i></div></div>`;
      break;
  }
  return `<div class="ctl" data-k="${c.k}" data-c="${id}"><label>${esc(c.n)}</label>${w}</div>`;
}
export function stationHTML(st) {
  return `<div class="stn">${st.c.map(controlHTML).join('')}</div>`;
}

// put every control on screen in the state the player has set
export function sync(root, st, me, stolen) {
  for (const c of st.c) {
    const el = root.querySelector(`.ctl[data-c="${c.i}"]`);
    if (!el) continue;
    const v = +(me.c[c.i] || 0);
    el.classList.toggle('stolen', c.i === stolen);
    el.querySelector('label').textContent = c.i === stolen ? '??? a skua took the label' : c.n;
    el.querySelectorAll('[data-pick]').forEach(b => b.classList.toggle('on', +b.dataset.v === v));
    if (c.k === 'knob') el.querySelector('.kp').style.transform = `rotate(${[-45, 45, 135, 225][v]}deg)`;
    if (c.k === 'compass') el.querySelector('.dp').style.transform = `rotate(${v * 45}deg)`;
    if (c.k === 'tuner') {
      const f = 2 + v * 1.6;
      let d = 'M0 20';
      for (let x = 0; x <= 200; x += 4) d += ` L${x} ${20 + Math.sin((x / 200) * f * 6.283) * 14}`;
      el.querySelector('.wave').setAttribute('d', d);
      el.querySelector('.fq').textContent = FREQ[v] + ' MHz';
    }
    if (c.k === 'lever') el.querySelector('.hdl').style.left = `${v * 20}%`;
    if (c.k === 'scale') el.querySelector('.fishes').innerHTML = Array.from({ length: v }, () => FISH).join('') || '<em>empty</em>';
    if (c.k === 'thermo') {
      el.querySelector('.tube i').style.height = `${8 + (v / 6) * 84}%`;
      el.querySelector('.tube b').textContent = `${v > 3 ? '+' : ''}${v - 3}°`;
    }
    if (c.k === 'toggle') {
      const t = el.querySelector('.tog');
      t.classList.toggle('on', !!v);
      t.firstChild.textContent = v ? 'ON' : 'OFF';
    }
  }
}

// one set of listeners for the whole console; tell(kind, id) after every change
export function bind(root, me, tell) {
  let hold = null,
    drag = null;
  const set = (id, v) => {
      me.c[id] = v;
      tell('set', id);
    },
    tap = (id, n = 1) => {
      me.t[id] = (me.t[id] || 0) + n;
      tell('tap', id);
    };
  root.addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-pick],[data-step],[data-tog],[data-tap],[data-hold],[data-lev],[data-crank]');
    if (!b) return;
    e.preventDefault();
    const d = b.dataset;
    if (d.pick) set(d.pick, +d.v);
    else if (d.step) set(d.step, Math.max(0, Math.min(+d.max, (+me.c[d.step] || 0) + +d.d)));
    else if (d.tog) set(d.tog, me.c[d.tog] ? 0 : 1);
    else if (d.tap) {
      tap(d.tap);
      if (d.morse) {
        const dots = b.parentNode.querySelector('.dots');
        dots.insertAdjacentHTML('beforeend', '<i></i>');
        while (dots.children.length > 6) dots.firstChild.remove();
      }
      b.classList.remove('hit');
      void b.offsetWidth;
      b.classList.add('hit');
    } else if (d.hold) {
      b.classList.add('down');
      const ring = b.querySelector('.ring'),
        t0 = performance.now();
      hold = { b, id: d.hold };
      const go = () => {
        if (!hold || hold.b !== b) return;
        const u = Math.min(1, (performance.now() - t0) / 1100);
        ring.style.strokeDashoffset = 264 * (1 - u);
        if (u >= 1) {
          tap(d.hold);
          end();
          b.classList.add('hit');
          return;
        }
        requestAnimationFrame(go);
      };
      tell('hold', d.hold);
      go();
    } else if (d.lev) {
      b.setPointerCapture(e.pointerId);
      drag = { k: 'lev', b, id: d.lev, max: +d.max };
      lev(e);
    } else if (d.crank) {
      b.setPointerCapture(e.pointerId);
      const r = b.getBoundingClientRect();
      drag = { k: 'crank', b, id: d.crank, cx: r.left + r.width / 2, cy: r.top + r.height / 2, a: null, sum: 0 };
      crank(e);
    }
  });
  const end = () => {
    if (hold) {
      hold.b.classList.remove('down');
      const ring = hold.b.querySelector('.ring');
      ring.style.strokeDashoffset = 264;
      hold = null;
    }
  };
  const lev = e => {
    const r = drag.b.querySelector('.slot').getBoundingClientRect(),
      u = (e.clientX - r.left) / r.width,
      v = Math.max(0, Math.min(drag.max, Math.round(u * drag.max)));
    if (v !== +(me.c[drag.id] || 0)) set(drag.id, v);
  };
  const crank = e => {
    const a = Math.atan2(e.clientX - drag.cx, -(e.clientY - drag.cy));
    if (drag.a !== null) {
      let d = a - drag.a;
      if (d > Math.PI) d -= 6.283;
      if (d < -Math.PI) d += 6.283;
      drag.sum += d;
      drag.b.rot = (drag.b.rot || 0) + d;
      drag.b.querySelector('.arm').style.transform = `rotate(${drag.b.rot}rad)`;
      const turns = Math.floor(Math.abs(drag.sum) / 6.283);
      if (turns >= 1) {
        drag.sum = 0;
        tap(drag.id);
        const ds = drag.b.querySelectorAll('.cdots i');
        const n = (drag.b.n = ((drag.b.n || 0) + 1) % 3);
        ds.forEach((x, k) => x.classList.toggle('on', k < n));
      } else tell('crank', drag.id);
    }
    drag.a = a;
  };
  root.addEventListener('pointermove', e => {
    if (!drag) return;
    if (drag.k === 'lev') lev(e);
    else crank(e);
  });
  const up = () => {
    drag = null;
    end();
  };
  root.addEventListener('pointerup', up);
  root.addEventListener('pointercancel', up);
  root.addEventListener('pointerleave', e => {
    if (hold && e.target === root) end();
  });
}
