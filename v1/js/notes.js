// The notebook: a pencil on every game page for testers and the owner. Tap it, write a line, keep playing.
// It is a page of its own too (notes.html). It lives in its own corner of the page (a shadow root), so it looks the same in
// every game and no game sees what is typed or tapped in it. Games say where the player is through window.__where.
import { asPlayer } from './access.js';
import * as N from './tester.js';
import * as Shelf from './shelf.js';
export const h = (tag, o = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(o))
    if (k.startsWith('on'))
      e[k] = x => void v(x); // a handler that gives back false would cancel the event
    else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? '' : v);
  e.append(...kids.flat().filter(x => x !== null && x !== undefined && x !== false));
  return e;
};
const full = !!document.getElementById('notes');
const CSS = `
:host{all:initial}*{box-sizing:border-box}[hidden]{display:none!important}
.r{--ink:#0b2b3c;--soft:#48636f;--blu:#17689f;--yel:#ffc51f;--red:#b3261e;font:550 16px/1.4 Archivo,system-ui,sans-serif;color:var(--ink);-webkit-tap-highlight-color:transparent}
button,select,textarea,input{font:inherit;color:inherit}
button{min-height:44px;border:0;border-radius:10px;background:#fff;padding:0 14px;font-weight:700;cursor:pointer;touch-action:manipulation;box-shadow:inset 0 0 0 1.5px #a9bfc8}
button:focus-visible,select:focus-visible,textarea:focus-visible,input:focus-visible{outline:3px solid var(--blu);outline-offset:2px}
.pen{position:fixed;z-index:2147483000;width:46px;height:46px;min-height:0;padding:0;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;box-shadow:0 0 0 2px #fff,0 3px 10px rgba(3,20,30,.45);touch-action:none;opacity:.86}
.pen svg{width:22px;height:22px}.pen i{position:absolute;right:-3px;top:-4px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:var(--yel);color:var(--ink);font:800 13px/20px Archivo,sans-serif}
.back{position:fixed;inset:0;z-index:2147483001;background:rgba(3,20,30,.5);display:grid;align-items:end;justify-items:center}
.sheet{width:min(100%,520px);max-height:min(88dvh,720px);overflow-y:auto;overscroll-behavior:contain;background:#eef5f8;border-radius:20px 20px 0 0;padding:14px 16px calc(env(safe-area-inset-bottom) + 18px);display:grid;gap:12px;align-content:start}
.full .back{position:static;background:none;display:block}.full .sheet{width:100%;max-height:none;background:none;padding:0}
@media (min-width:700px) and (min-height:600px){.back{align-items:center}.sheet{border-radius:20px}}
.top{display:flex;gap:8px;align-items:center}.top button{flex:1}.top .x{flex:none}
.tab{background:none;box-shadow:none;border-radius:0;border-bottom:3px solid transparent;padding:0 4px}.tab[aria-pressed=true]{border-color:var(--ink)}
.chips{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.chips button{padding:0 4px;font-size:15px}.chips button[aria-pressed=true]{background:var(--blu);color:#fff;box-shadow:none}
label{display:grid;gap:5px;font-weight:700}select,textarea,input{width:100%;min-height:46px;border:1.5px solid #7f98a4;border-radius:10px;background:#fff;padding:10px 12px;font-weight:550;font-size:16px;user-select:text;-webkit-user-select:text}textarea{min-height:104px;resize:vertical;display:block}
.two{display:grid;grid-template-columns:1fr 1.4fr;gap:9px}.go{background:var(--yel);box-shadow:none;font-weight:800}
p{margin:0}small{color:var(--soft);font-size:14px}.msg{font-weight:700;min-height:1.4em}
ul{list-style:none;margin:0;padding:0;display:grid;gap:9px}li{background:#fff;border-radius:12px;padding:11px 13px;display:grid;gap:5px}
.hd{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.hd span{color:var(--soft);font-size:14px;white-space:nowrap}
.tx{white-space:pre-wrap;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text}
.st{justify-self:start;font-size:14px;font-weight:750;border-radius:7px;padding:2px 9px;background:#dfe8ec}.st.s1{background:#ffe7a3}.st.s2{background:#c9efd6}.st.s3{background:#e6dfe9}
.re{background:#e4f0f8;border-radius:9px;padding:8px 11px;white-space:pre-wrap;overflow-wrap:anywhere}.act{display:flex;gap:7px;flex-wrap:wrap}.act button{font-size:15px;padding:0 13px}
h3{margin:6px 0 0;font:400 21px/1.1 Bagel,Archivo,sans-serif}.emp{color:var(--soft)}
.full .cols{display:grid;gap:26px}@media (min-width:860px){.full .cols{grid-template-columns:minmax(0,5fr) minmax(0,6fr)}}`;
const PEN =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-5L16.500 3.500a2.100 2.100 0 0 1 3 0l1 1a2.100 2.100 0 0 1 0 3L9 19z"/><path d="M14.500 5.500l4 4"/></svg>';
const host = document.createElement('div'),
  root = host.attachShadow({ mode: 'open' }),
  box = h('div', { class: full ? 'r full' : 'r' });
root.append(h('style', {}, CSS), box);
for (const e of [
  'keydown',
  'keyup',
  'keypress',
  'pointerdown',
  'pointermove',
  'pointerup',
  'touchstart',
  'touchmove',
  'touchend',
  'mousedown',
  'mouseup',
  'click',
  'wheel',
  'contextmenu',
])
  host.addEventListener(e, x => x.stopPropagation());

let shown = false,
  tab = 'new',
  kind = N.KINDS[0],
  edit = null, // the draft being written further
  words = '', // kept if the notebook is closed half way
  place = null,
  only = '',
  said = '',
  sureId = '';
const day = t => new Date(t).toLocaleDateString([], { month: 'short', day: 'numeric' });

function writer() {
  const at = N.where(),
    msg = h('p', { class: 'msg', role: 'status' }, said),
    T = h('textarea', { maxlength: 1000, id: 'tx', placeholder: 'What happened, or what would be better?', 'aria-label': 'Your note' }),
    G = h('select', { id: 'gm' }, ...N.PLACES.map(p => h('option', {}, p))),
    who = N.name() ? null : h('label', {}, 'Your name', h('input', { id: 'nm', maxlength: 12, autocomplete: 'nickname' }));
  T.value = words;
  T.oninput = () => (words = T.value);
  G.value = place || at.g;
  G.onchange = () => (place = G.value);
  const make = () => {
    const x = T.value.trim();
    if (!x) {
      msg.textContent = 'Write a few words first.';
      T.focus();
      return null;
    }
    const n = who?.querySelector('input').value.trim();
    if (n) Shelf.set('lf-nick', n);
    const o = { ...(edit || {}), x, k: kind, g: G.value, n: N.name() };
    if (!edit && G.value === at.g) o.w = at.w;
    else if (!edit) o.w = '';
    return o;
  };
  const done = t => {
    words = '';
    edit = null;
    place = null;
    said = t;
    draw();
    const was = t;
    setTimeout(() => {
      if (said !== was) return;
      said = '';
      if (!full && shown && tab === 'new' && !words) shut(); // back to the game
    }, 1500);
  };
  return h(
    'form',
    {
      class: 'sheet-in',
      style: 'display:grid;gap:12px',
      onsubmit: e => {
        e.preventDefault();
        const o = make();
        if (o) {
          N.send(o);
          done('Sent. Thank you!');
        }
      },
    },
    h(
      'div',
      { class: 'chips', role: 'group', 'aria-label': 'What kind of note' },
      N.KINDS.map(k =>
        h(
          'button',
          {
            type: 'button',
            'aria-pressed': String(k === kind),
            onclick: e => {
              kind = k;
              for (const b of e.currentTarget.parentNode.children) b.setAttribute('aria-pressed', String(b === e.currentTarget));
            },
          },
          k,
        ),
      ),
    ),
    T,
    h('label', {}, 'Game', G),
    who,
    h(
      'div',
      { class: 'two' },
      h(
        'button',
        {
          type: 'button',
          id: 'keep',
          onclick: () => {
            const o = make();
            if (o) {
              N.draft(o);
              done('Saved. Send it when you’re ready.');
            }
          },
        },
        'Save for later',
      ),
      h('button', { class: 'go', id: 'send' }, 'Send'),
    ),
    msg,
  );
}
function mine() {
  const D = N.drafts(),
    S = N.isOwner() ? N.notes().filter(n => n.d === Shelf.did) : N.outbox(),
    games = [...new Set([...D, ...S].map(n => n.g))],
    f = n => !only || n.g === only;
  if (only && !games.includes(only)) only = '';
  const head = n => h('div', { class: 'hd' }, h('b', {}, `${n.k}: ${n.g}`), h('span', {}, day(n.at)));
  const pick = h(
    'select',
    { 'aria-label': 'Which game', onchange: e => ((only = e.target.value), draw()) },
    h('option', { value: '' }, 'All games'),
    ...games.map(g => h('option', {}, g)),
  );
  pick.value = only;
  const dr = D.filter(f),
    se = S.filter(f);
  return h(
    'div',
    { style: 'display:grid;gap:12px' },
    games.length > 1 ? pick : null,
    dr.length
      ? [
          h('h3', {}, 'Not sent yet'),
          h(
            'ul',
            { id: 'dr' },
            dr.map(n =>
              h(
                'li',
                {},
                head(n),
                h('p', { class: 'tx' }, n.x),
                h(
                  'div',
                  { class: 'act' },
                  h('button', { class: 'go', onclick: () => (N.send(n), draw()) }, 'Send'),
                  h(
                    'button',
                    {
                      onclick: () => {
                        edit = n;
                        words = n.x;
                        kind = n.k;
                        place = n.g;
                        tab = 'new';
                        draw();
                      },
                    },
                    'Edit',
                  ),
                  h(
                    'button',
                    {
                      onclick: () => {
                        if (sureId === n.id) N.undraft(n.id);
                        sureId = sureId === n.id ? '' : n.id;
                        draw();
                      },
                    },
                    sureId === n.id ? 'Really delete?' : 'Delete',
                  ),
                ),
              ),
            ),
          ),
          dr.length > 1 ? h('button', { class: 'go', id: 'all', onclick: () => (N.send(...dr), draw()) }, `Send all ${dr.length}`) : null,
        ]
      : null,
    h('h3', {}, 'Sent'),
    se.length
      ? h(
          'ul',
          { id: 'se' },
          se.map(n =>
            h(
              'li',
              {},
              head(n),
              h('p', { class: 'tx' }, n.x),
              n.ok || N.isOwner()
                ? h('span', { class: 'st s' + (n.s || 0) }, n.s ? N.STATES[n.s] : 'Received')
                : h('small', {}, 'On its way. It arrives when the owner is online.'),
              n.r ? h('p', { class: 're' }, h('b', {}, 'Reply: '), n.r) : null,
            ),
          ),
        )
      : h('p', { class: 'emp' }, 'Nothing sent yet.'),
  );
}
function draw() {
  const on = N.isTester() && !asPlayer();
  if (!full && !host.isConnected && on) document.body.append(host);
  if (!on && !full) {
    host.remove();
    return;
  }
  if (full && !on) return void box.replaceChildren(signIn());
  if (full)
    return void box.replaceChildren(
      h(
        'div',
        { class: 'cols' },
        h('section', { style: 'display:grid;gap:12px;align-content:start' }, h('h3', {}, edit ? 'Edit your note' : 'New note'), writer()),
        h('section', {}, mine()),
      ),
    );
  if (!shown) {
    const n = N.isOwner() ? 0 : N.news();
    const b = h('button', { class: 'pen', id: 'pen', 'aria-label': n ? `Notes, ${n} answered` : 'Notes' });
    b.innerHTML = PEN;
    if (n) b.append(h('i', {}, String(n)));
    spot(b);
    drag(b);
    return void box.replaceChildren(b);
  }
  const go = t => () => {
    tab = t;
    said = '';
    if (t === 'mine') N.readNews();
    draw();
  };
  const n = N.news();
  box.replaceChildren(
    h(
      'div',
      {
        class: 'back', // no value: giving back false would cancel the Send button's click
        onclick: e => void (e.target === e.currentTarget && shut()),
      },
      h(
        'div',
        { class: 'sheet', role: 'dialog', 'aria-label': 'Notes' },
        h(
          'div',
          { class: 'top' },
          h('button', { class: 'tab', id: 'tNew', 'aria-pressed': String(tab === 'new'), onclick: go('new') }, edit ? 'Edit note' : 'New note'),
          h(
            'button',
            { class: 'tab', id: 'tMine', 'aria-pressed': String(tab === 'mine'), onclick: go('mine') },
            n && tab !== 'mine' ? `My notes (${n})` : 'My notes',
          ),
          h('button', { class: 'x', id: 'shut', onclick: shut }, 'Close'),
        ),
        tab === 'new' ? writer() : mine(),
      ),
    ),
  );
}
function signIn() {
  const msg = h('p', { class: 'msg', role: 'status' }),
    I = h('input', { id: 'code', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false' });
  return h(
    'form',
    {
      style: 'display:grid;gap:12px;max-width:420px',
      onsubmit: async e => {
        e.preventDefault();
        msg.textContent = 'Checking…';
        if (await N.enter(I.value)) begin();
        else msg.textContent = 'That’s not the tester code.';
      },
    },
    h('label', {}, 'Tester code', I),
    h('button', { class: 'go' }, 'Open my notes'),
    msg,
  );
}
function shut() {
  shown = false;
  said = '';
  if (edit) {
    edit = place = null;
    words = '';
  }
  draw();
}
export function open(t = 'new') {
  if (!N.isTester()) return false;
  shown = true;
  tab = t;
  if (t === 'mine') N.readNews();
  draw();
  return true;
}
// ---- the pencil sits at the edge, and goes wherever it is dragged ----------------------------------------------------------
let at = [1, 0.27];
try {
  const p = JSON.parse(Shelf.get('lf-pen'));
  if (Array.isArray(p) && p.every(Number.isFinite)) at = p;
} catch {}
function spot(b) {
  b.style[at[0] ? 'right' : 'left'] = `calc(env(safe-area-inset-${at[0] ? 'right' : 'left'}) + 9px)`;
  b.style.top = `clamp(60px, ${Math.min(0.94, Math.max(0.06, at[1])) * 100}dvh, calc(100dvh - 60px))`;
}
function drag(b) {
  let s = null,
    far = 0;
  b.onpointerdown = e => {
    s = [e.clientX, e.clientY];
    far = 0;
    try {
      b.setPointerCapture(e.pointerId);
    } catch {}
  };
  b.onpointermove = e => {
    if (!s) return;
    far = Math.max(far, Math.hypot(e.clientX - s[0], e.clientY - s[1]));
    if (far > 9) b.style.cssText = `left:${e.clientX - 23}px;top:${e.clientY - 23}px`;
  };
  b.onpointerup = e => {
    if (s && far > 9) {
      at = [e.clientX > innerWidth / 2 ? 1 : 0, (e.clientY - 23) / innerHeight];
      Shelf.set('lf-pen', JSON.stringify(at));
      b.style.cssText = '';
      spot(b);
    }
    s = null;
  };
  b.onpointercancel = () => ((s = null), (b.style.cssText = ''), spot(b));
  b.onclick = () => void (far <= 9 && open('new'));
}
// Not while somebody is typing: the page would lose the words' place
const tell = () => {
  dispatchEvent(new Event('pen-notes'));
  if (root.activeElement?.matches('textarea,input,select')) return;
  if (shown && tab === 'new' && !full) return;
  draw();
};
function begin() {
  N.start(tell);
  draw();
}
addEventListener('error', e => e.error && N.broke(e.message, e.error.stack));
addEventListener('unhandledrejection', e => N.broke(e.reason?.message || e.reason, e.reason?.stack));
window.PenNotes = { open, refresh: begin };
if (full) document.getElementById('notes').append(host);
if (full && !N.isTester()) draw();
else begin();
