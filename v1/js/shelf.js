// What every game on the island shares: your name, your fish, your record, today's challenges, sound settings, and
// keeping the screen awake. It all lives on this phone. Founder Mode writes the same entries by hand.
export const get = (k, d = null) => {
  try {
    return localStorage.getItem(k) ?? d;
  } catch {
    return d;
  }
};
export const set = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {}
};
const json = (k, d) => {
  try {
    return JSON.parse(get(k)) || d;
  } catch {
    return d;
  }
};
export const fish = () => +get('lf-fish', 0) || 0;
export const pay = n => (set('lf-fish', fish() + Math.max(0, Math.round(n))), fish());
// A mark for this phone that a new tab does not change, so somebody the host removed stays removed.
export const did = (() => {
  let d = get('lf-did');
  if (!d) set('lf-did', (d = Math.random().toString(36).slice(2, 12)));
  return d;
})();

// ---- your record ------------------------------------------------------------------
export const GAMES = {
  slide: 'Penguin Slide',
  cards: 'Crazy Eights',
  dash: 'Downhill Dash',
  party: 'Penguin Party',
  brawl: 'Snowbrawl',
  crew: 'Colony Crew',
  founder: 'Founder Mode',
};
export const record = () => json('lf-record', {});
export const TROPHIES = [
  ['first', 'First waddle', 'Finish any game', r => sum(r, 'p') >= 1],
  ['win', 'Top bird', 'Win any game', r => sum(r, 'w') >= 1],
  ['five', 'All-rounder', 'Play Penguin Slide, Downhill Dash and Snowbrawl', r => ['slide', 'dash', 'brawl'].every(k => r[k]?.p)],
  ['ten', 'Regular', 'Finish 10 games', r => sum(r, 'p') >= 10],
  ['fifty', 'Part of the ice', 'Finish 50 games', r => sum(r, 'p') >= 50],
  ['w10', 'Show-off', 'Win 10 games', r => sum(r, 'w') >= 10],
  ['w25', 'Emperor', 'Win 25 games', r => sum(r, 'w') >= 25],
  ['slide', 'Cold shoulder', 'Win 5 at Penguin Slide', r => (r.slide?.w || 0) >= 5],
  ['cards', 'Card shark', 'Win 5 at Crazy Eights', r => (r.cards?.w || 0) >= 5],
  ['dash', 'Downhill all the way', 'Win 3 cups in Downhill Dash', r => (r.dash?.w || 0) >= 3],
  ['party', 'Life of the party', 'Win 3 at Penguin Party', r => (r.party?.w || 0) >= 3],
  ['games', 'Last bird standing', 'Win The Flipper Games', r => (r.brawl?.g || 0) >= 1],
  ['kos', 'Snow problem', '50 knockouts in Snowbrawl', r => (r.brawl?.k || 0) >= 50],
  ['friends', 'Better together', 'Finish 10 games with friends', r => sum(r, 'f') >= 10],
];
const sum = (r, k) => Object.values(r).reduce((n, x) => n + (x?.[k] || 0), 0);
export const won = () => TROPHIES.filter(t => t[3](record()));

// ---- today's three challenges: the same for everybody, new at midnight ------------------
const DARES = [
  ['p2', 'Finish 2 games', 2, () => 1],
  ['p4', 'Finish 4 games', 4, () => 1],
  ['w1', 'Win a game', 1, x => +x.won],
  ['w2', 'Win 2 games', 2, x => +x.won],
  ['f1', 'Finish a game with a friend', 1, x => +!!x.friends],
  ['slide', 'Finish a Penguin Slide', 1, x => +(x.game === 'slide')],
  ['dash', 'Finish a Downhill Dash cup', 1, x => +(x.game === 'dash')],
  ['brawl', 'Finish a Snowbrawl', 1, x => +(x.game === 'brawl')],
  ['ko', 'Get 5 knockouts', 5, x => x.kos || 0],
];
export const PRIZE = 40;
const today = () => {
  const d = new Date();
  return d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate();
};
export function dares() {
  const d = today();
  let s = json('lf-day', {}),
    q = d;
  if (s.d !== d) set('lf-day', JSON.stringify((s = { d, n: {} })));
  const rnd = n => (q = (q * 48271) % 2147483647) % n,
    L = DARES.slice(),
    out = [];
  rnd(9);
  while (out.length < 3) {
    const x = L.splice(rnd(L.length), 1)[0];
    if (out.some(o => o[0][0] === x[0][0])) continue; // never two of a kind
    out.push(x);
  }
  return out.map(([id, text, goal]) => ({ id, text, goal, n: Math.min(goal, s.n[id] || 0) }));
}
// The hat everybody gets for their first game, win or lose. They are wearing it already, unless they had dressed up themselves.
function firstHat() {
  const L = json('lf-own', []),
    f = json('lf-fit', null);
  if (L.includes('h:duck')) return '';
  set('lf-own', JSON.stringify([...L, 'h:duck']));
  if (f?.h && f.h !== 'beanie') return 'A free hat: the Rubber duck! It’s in Outfit';
  set('lf-fit', JSON.stringify({ p: 'solid', x: 'none', e: 'none', sh: 'none', ...f, h: 'duck' }));
  return 'A free hat: the Rubber duck! You’re wearing it';
}
// Call once when a game is over. Gives back what to tell the player, best news first.
export function finish(x) {
  const before = won().map(t => t[0]),
    r = record(),
    rookie = !Object.values(r).some(q => q?.p) && !(+get('lf-wins', 0) > 0),
    e = (r[x.game] ||= { p: 0, w: 0 }),
    news = [];
  e.p++;
  if (x.won) e.w++;
  if (x.friends) e.f = (e.f || 0) + 1;
  if (x.kos) e.k = (e.k || 0) + x.kos;
  if (x.won && x.games) e.g = (e.g || 0) + 1;
  set('lf-record', JSON.stringify(r));
  if (x.won) set('lf-wins', (+get('lf-wins', 0) || 0) + 1);
  const D = dares(),
    s = json('lf-day', { d: today(), n: {} });
  for (const d of D) {
    if (d.n >= d.goal) continue;
    s.n[d.id] = (s.n[d.id] || 0) + DARES.find(q => q[0] === d.id)[3](x);
    if (s.n[d.id] >= d.goal) {
      pay(PRIZE);
      news.push(`Challenge done: ${d.text}. +${PRIZE} fish`);
    }
  }
  set('lf-day', JSON.stringify(s));
  if (x.fish) pay(x.fish);
  for (const t of won()) if (!before.includes(t[0])) news.unshift(`Trophy: ${t[1]}`);
  if (rookie) news.unshift(firstHat());
  dispatchEvent(new CustomEvent('pen-done', { detail: !!x.friends })); // js/count.js
  return news.filter(Boolean);
}

// ---- sound -----------------------------------------------------------------------------
export const vol = k => {
  const v = +get('lf-vol-' + k, 100);
  return Number.isFinite(v) ? Math.min(100, Math.max(0, v)) / 100 : 1;
};
export const buzz = p => {
  if (get('lf-buzz') !== '0')
    try {
      navigator.vibrate?.(p);
    } catch {}
};

// ---- keep the screen on while a game is going ------------------------------------------------
let lock = null,
  want = false;
export async function awake(on) {
  want = on;
  try {
    if (on && !lock && !document.hidden) {
      lock = await navigator.wakeLock?.request('screen');
      lock?.addEventListener('release', () => (lock = null));
      if (!want) lock?.release();
    } else if (!on && lock) lock.release();
  } catch {
    lock = null;
  }
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && want) awake(true);
});

// ---- a name before the first game -------------------------------------------------------------
const NAMES = ['Frosty', 'Waddle', 'Noodle', 'Pickles', 'Captain', 'Turbo', 'Snowball', 'Gumbo', 'Dizzy', 'Pudding', 'Zippy', 'Mango'];
export const named = () => !!(get('lf-nick') || '').trim();
export function askName(then) {
  if (named()) return then();
  const d = document.createElement('form'),
    hint = NAMES[(Math.random() * NAMES.length) | 0];
  d.id = 'ask';
  d.innerHTML =
    '<style>#ask{position:fixed;inset:0;z-index:30;background:rgba(3,20,30,.6);display:grid;place-content:start center;grid-template-columns:minmax(0,380px);padding:calc(env(safe-area-inset-top) + 70px) 16px 16px}#ask>div{background:#eff6f7;color:#0b2b3c;border-radius:16px;padding:18px;display:grid;gap:12px;font:550 16px/1.35 Archivo,system-ui,sans-serif}#ask label{font:400 27px/1.05 Bagel,sans-serif}#ask input{height:52px;border:2px solid #0b2b3c;border-radius:10px;padding:0 14px;font:650 19px Archivo,sans-serif;background:#fff;color:#0b2b3c;width:100%;user-select:text;-webkit-user-select:text}#ask button{min-height:54px;border:0;border-radius:10px;background:#ffc51f;box-shadow:0 5px 0 #c98c00;color:#0b2b3c;font:400 21px Bagel,sans-serif}</style><div><label for="askN">What should we call you?</label><input id="askN" maxlength="12" autocomplete="off" spellcheck="false"><button>Let’s go</button></div>';
  document.body.append(d);
  const i = d.querySelector('input');
  i.placeholder = hint;
  i.focus();
  d.onsubmit = e => {
    e.preventDefault();
    set('lf-nick', i.value.trim().slice(0, 12) || hint);
    d.remove();
    then();
  };
}

// ---- a newer version is out --------------------------------------------------------------------
// Phones on different versions cannot meet, so look now and then. idle() says when it is fine to reload without asking.
export function watch(page, version, idle) {
  let bar = null,
    last = 0;
  const look = async () => {
    if (document.hidden || Date.now() - last < 60000) return;
    last = Date.now();
    try {
      const m = /\?v=(\d+)/.exec(await (await fetch(page + '?t=' + last, { cache: 'no-store' })).text());
      if (!m || +m[1] <= version || bar) return;
      if (idle()) return location.reload();
      bar = document.createElement('button');
      bar.textContent = 'New version is out. Tap to update';
      bar.style.cssText =
        'position:fixed;z-index:20;left:50%;top:calc(env(safe-area-inset-top) + 10px);transform:translateX(-50%);min-height:46px;padding:0 18px;border:0;border-radius:23px;background:#ffc51f;color:#0b2b3c;font:750 16px Archivo,sans-serif;white-space:nowrap;box-shadow:0 4px 14px rgba(3,20,30,.4)';
      bar.onclick = () => location.reload();
      document.body.append(bar);
    } catch {}
  };
  setInterval(look, 90000);
  document.addEventListener('visibilitychange', look);
  setTimeout(look, 8000);
}

// The admin password's fingerprint, and whether an outfit or emote ('h:crown', 'd:Worm') may be used on this phone.
export const ADMIN = '4af0fe013362de539044d9409d97ca8081e7310c3edad991622d9694d213195e';
// Testers have a code of their own: see js/tester.js.
export const TESTER = 'ee9f89c0ebff6bb93f6b08d01b5a0323';
export const owns = (id, need) =>
  !need || (get('lf-as') !== 'player' && (get('lf-admin') === ADMIN || get('lf-tester') === TESTER)) || json('lf-own', []).includes(id);
