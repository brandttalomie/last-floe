// The owner's dashboard (admin.html): what needs doing, testers' notes, who the testers are, and whether the game is well.
// Everything it shows is in js/tester.js on this device. Text from testers is only ever put on the page as text.
import * as N from './tester.js';
import * as Shelf from './shelf.js';
import { LABS, out } from './access.js';
const REPO = 'brandttalomie/last-floe',
  $ = id => document.getElementById(id),
  app = $('app');
const h = (tag, o = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(o))
    if (k.startsWith('on')) e[k] = x => void v(x);
    else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? '' : v);
  e.append(...kids.flat(2).filter(x => x !== null && x !== undefined && x !== false));
  return e;
};
let tab = 'today',
  openId = '',
  sure = '',
  toastT = 0,
  F = { q: '', g: '', k: '', d: '', s: 'open' },
  site = { live: 0, ok: null, log: null, brawl: 0 },
  fixes = [], // what published updates have repaired (fixed.json)
  shownDone = {}, // which Completed sections are unfolded
  typed = {}; // answers being written, by note
const toast = t => {
  $('toast').textContent = t;
  $('toast').hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => ($('toast').hidden = true), 2200);
};
const ago = t => {
  const m = (Date.now() - t) / 6e4;
  return m < 2
    ? 'just now'
    : m < 60
      ? `${m | 0} min ago`
      : m < 1440
        ? `${(m / 60) | 0} h ago`
        : m < 2880
          ? 'yesterday'
          : m < 10080
            ? `${(m / 1440) | 0} days ago`
            : new Date(t).toLocaleDateString([], { month: 'short', day: 'numeric' });
};
const built = v =>
  v > 2e7 ? new Date(v * 6e4).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : 'unknown';
const pass = async (text, share) => {
  if (share && navigator.share)
    try {
      return void (await navigator.share({ text }));
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  try {
    await navigator.clipboard.writeText(text);
    toast('Copied');
  } catch {
    toast('Couldn’t copy on this browser');
  }
};
const invite = () =>
  pass(
    `Help me test Pen Island. Open ${new URL('./', location.href)} and tap the menu, then “Admin or tester sign-in”, and type ${N.code()}. Then tap the pencil in any game to send me notes.`,
    true,
  );
const name = n => n.n || 'Somebody',
  isOpen = n => (n.s || 0) < 2,
  dups = n => N.notes().filter(q => q.dup === n.id),
  feedback = () => N.notes().filter(n => n.k !== 'Crash'),
  // the same crash on several phones is one problem
  crashes = () => {
    const by = new Map();
    for (const n of N.notes().filter(n => n.k === 'Crash')) {
      const key = n.g + '|' + n.x.split('\n')[0];
      by.has(key) ? by.get(key).push(n) : by.set(key, [n]);
    }
    return [...by.values()].map(L => L.sort((a, b) => b.at - a.at)).sort((a, b) => b[0].at - a[0].at);
  };
const go = (t, o) => () => {
  tab = t;
  if (o) F = { q: '', g: '', k: '', d: '', s: 'open', ...o };
  openId = '';
  scrollTo(0, 0);
  draw();
};

// What is finished goes here, folded away under the list it came from.
function finished(k, L, body) {
  if (!L.length) return null;
  const d = h('details', { class: 'fin', id: 'fin-' + k }, h('summary', {}, `Completed (${L.length})`), body(L));
  d.open = !!shownDone[k];
  d.ontoggle = () => (shownDone[k] = d.open);
  return d;
}
const doneAt = n => n.da || n.au || n.at,
  byDone = (a, b) => doneAt(b) - doneAt(a);

// ---- one note ----------------------------------------------------------------------------------------------------------------
function item(n, jump) {
  const D = dups(n),
    on = openId === n.id && !jump;
  const li = h(
    'li',
    { class: on ? 'open' : '' },
    h(
      'button',
      {
        class: 'row',
        'aria-expanded': String(on),
        onclick: () => {
          if (jump) go('feedback', { s: '' })();
          openId = on ? '' : n.id;
          if (openId && !n.seen) N.change({ id: n.id, seen: 1 });
          draw();
          if (jump) document.querySelector('.open')?.scrollIntoView({ block: 'center' });
        },
      },
      h(
        'span',
        { class: 'meta' },
        h('span', { class: 'k ' + n.k.split(' ')[0] }, n.k),
        h('b', {}, n.g),
        n.seen || n.s ? h('span', { class: 'st s' + (n.s || 0) }, n.s ? N.STATES[n.s] : 'Seen') : h('span', { class: 'st s0' }, 'New'),
        D.length ? h('b', {}, `${D.length + 1} people`) : null,
      ),
      h('span', { class: 't' }, n.x),
      h('span', { class: 'meta' }, `${name(n)}, ${ago(n.at)}`, n.s === 2 ? h('span', {}, `completed ${ago(doneAt(n))}`) : null),
      n.s === 2 && n.fx ? h('span', { class: 'meta' }, fixes.find(f => n.fx === f.h + f.at)?.w || 'Repaired in an update') : null,
    ),
  );
  if (!on) return li;
  const T = h('textarea', { 'aria-label': 'Reply', maxlength: 600, placeholder: `Write back to ${name(n)}` });
  T.value = typed[n.id] ?? n.r ?? '';
  T.oninput = () => (typed[n.id] = T.value);
  const same = h(
    'select',
    { 'aria-label': 'Same as another note' },
    h('option', { value: '' }, 'Not a repeat'),
    ...feedback()
      .filter(q => q.id !== n.id && !q.dup && q.g === n.g)
      .map(q => h('option', { value: q.id }, `${name(q)}: ${q.x.slice(0, 60)}`)),
  );
  same.value = n.dup || '';
  same.onchange = () => {
    N.change({ id: n.id, dup: same.value });
    if (same.value) {
      const m = N.notes().find(q => q.id === same.value);
      if (m?.s || m?.r) N.answer(n.id, { s: m.s || 0, r: m.r || '' });
      openId = same.value;
      toast('Put together');
    }
    draw();
  };
  li.append(
    h(
      'div',
      { class: 'more' },
      h('p', { class: 'soft' }, [n.w, n.p, n.v ? `version from ${built(n.v)}` : '', n.i].filter(Boolean).join(', ')),
      D.map(q => h('p', {}, h('b', {}, name(q) + ' too: '), q.x)),
      h(
        'div',
        { class: 'seg', role: 'group', 'aria-label': 'Where it stands' },
        N.STATES.map((s, i) =>
          h(
            'button',
            {
              class: (n.s || 0) === i ? 'on' : '',
              'aria-pressed': String((n.s || 0) === i),
              onclick: () => {
                N.answer(n.id, { s: i });
                if (i === 2) {
                  openId = '';
                  toast('Moved to Completed');
                }
                draw();
              },
            },
            s,
          ),
        ),
      ),
      T,
      h(
        'div',
        { class: 'wrap' },
        h(
          'button',
          {
            class: 'go',
            onclick: () => {
              N.answer(n.id, { r: T.value.trim() });
              delete typed[n.id];
              T.blur();
              toast('Reply sent');
              draw();
            },
          },
          n.r ? 'Update reply' : 'Send reply',
        ),
        h('button', { onclick: () => (N.todo(`${n.g}: ${n.x.slice(0, 160)}`), toast('Added to your to-do list')) }, 'Add to to-do'),
        h(
          'button',
          {
            onclick: () => {
              if (sure !== n.id) sure = n.id;
              else {
                N.drop(n.id);
                sure = openId = '';
              }
              draw();
            },
          },
          sure === n.id ? 'Really delete?' : 'Delete',
        ),
      ),
      h('label', {}, 'Same problem as', same),
    ),
  );
  return li;
}
const list = (L, none, jump) =>
  L.length
    ? h(
        'ul',
        { class: 'list' },
        L.map(n => item(n, jump)),
      )
    : h('p', { class: 'emp' }, none);

// ---- the four pages ------------------------------------------------------------------------------------------------------------
// Where new players stop
function players() {
  const c = N.counts(),
    pc = (n, of) => (of ? `${n} of ${of}` : '0'),
    row = (t, n, of) => h('li', { class: 'line' }, h('div', {}, t), h('b', {}, of === undefined ? String(n) : pc(n, of)));
  return h(
    'section',
    {},
    h('h2', {}, 'New players'),
    h(
      'ul',
      { class: 'list', id: 'players' },
      row('Opened the game', c.opened),
      row('Finished a game', c.finished, c.opened),
      row('Played with a friend', c.friend, c.opened),
      row('Came back another day', c.back, c.due),
    ),
    h('small', {}, 'One per browser, not counting you or testers. Rough numbers: some browsers opt out. Open this page at least once a week, or older visits are missed.'),
  );
}
function today() {
  const O = feedback().filter(n => !n.dup && isOpen(n)),
    fresh = O.filter(n => !n.seen).sort((a, b) => (b.k === 'Bug') - (a.k === 'Bug') || b.at - a.at),
    top = O.filter(n => dups(n).length || (n.k === 'Bug' && n.seen)).sort((a, b) => dups(b).length - dups(a).length || b.at - a.at),
    C = crashes().filter(L => isOpen(L[0])),
    act = N.testers().filter(t => Date.now() - t.at < 7 * 864e5 && !N.muted(t.d)),
    td = N.todos().sort((a, b) => !!a.done - !!b.done || b.at - a.at),
    I = h('input', { 'aria-label': 'Something to do', maxlength: 200, placeholder: 'Add something to do', id: 'todoI' });
  const num = (n, t, f) => h('button', { onclick: f }, h('b', {}, String(n)), h('span', {}, t));
  return [
    site.ok === false
      ? h('div', { class: 'warn', role: 'alert' }, h('b', {}, 'The game page didn’t load just now.'), h('button', { onclick: look }, 'Check again'))
      : null,
    h(
      'div',
      { class: 'nums' },
      num(fresh.length, 'New notes', go('feedback', { s: 'new' })),
      num(O.filter(n => n.s === 1).length, 'Working on', go('feedback', { s: '1' })),
      num(C.length, 'Open crashes', go('health')),
      num(act.length, 'Testers this week', go('testers')),
    ),
    players(),
    h(
      'div',
      { class: 'split' },
      h(
        'section',
        {},
        h('h2', {}, 'New from testers'),
        list(fresh.slice(0, 5), 'All caught up. New notes show up here by themselves.', true),
        top.length ? [h('h2', {}, 'Biggest open problems'), list(top.slice(0, 5), '', true)] : null,
      ),
      h(
        'section',
        {},
        h('h2', {}, 'To do'),
        h(
          'form',
          {
            class: 'add',
            onsubmit: e => {
              e.preventDefault();
              if (!I.value.trim()) return;
              N.todo(I.value.trim());
              I.blur();
              draw();
              $('todoI').focus();
            },
          },
          I,
          h('button', { class: 'go' }, 'Add'),
        ),
        [td.filter(n => !n.done), td.filter(n => n.done)].map((L, i) => {
          const rows = L =>
            h(
              'ul',
              { class: 'list' },
              L.map(n => {
                const c = h('input', { type: 'checkbox', onchange: () => (N.change({ id: n.id, done: n.done ? 0 : 1 }), draw()) });
                c.checked = !!n.done;
                return h(
                  'li',
                  { class: 'line' },
                  h('label', {}, c, h('span', { class: n.done ? 'done' : '' }, n.x)),
                  n.done ? h('button', { class: 'quiet', onclick: () => (N.drop(n.id), draw()) }, 'Clear') : null,
                );
              }),
            );
          return i ? finished('todo', L, rows) : L.length ? rows(L) : null;
        }),
        h('h2', {}, 'Run the game'),
        h(
          'div',
          { class: 'wrap' },
          h('a', { class: 'btn', href: './' }, 'Open Pen Island'),
          h('button', { onclick: invite }, 'Invite a tester'),
          h('a', { class: 'btn', href: 'check.html' }, 'Connection check'),
          h('a', { class: 'btn', href: `https://github.com/${REPO}`, target: '_blank', rel: 'noopener' }, 'Code on GitHub'),
        ),
      ),
    ),
  ];
}
const pass1 = n =>
  !n.dup &&
  (!F.g || n.g === F.g) &&
  (!F.k || n.k === F.k) &&
  (!F.d || n.d === F.d) &&
  (!F.q || (n.x + ' ' + n.n + ' ' + n.w).toLowerCase().includes(F.q.toLowerCase()));
const hits = () =>
  feedback()
    .filter(pass1)
    .filter(n => (F.s === 'open' ? isOpen(n) : F.s === 'new' ? !n.s && !n.seen : F.s === '' || (n.s || 0) === +F.s) || (n.id === openId && n.s !== 2))
    .sort((a, b) => b.at - a.at);
function fixList() {
  const by = {};
  for (const n of hits()) (by[n.g] ||= []).push(n);
  return (
    'Pen Island feedback\n\n' +
    Object.entries(by)
      .map(
        ([g, L]) =>
          `${g}\n${L.map(
            n =>
              `- ${n.k}: ${n.x.replace(/\s+/g, ' ')} (${[name(n), dups(n).length ? `and ${dups(n).length} more` : '', n.w, n.p].filter(Boolean).join(', ')})${dups(
                n,
              )
                .map(q => `\n  also: ${q.x.replace(/\s+/g, ' ')}`)
                .join('')}`,
          ).join('\n')}`,
      )
      .join('\n\n')
  );
}
function feed() {
  const all = feedback(),
    pick = (k, label, L) => {
      const s = h(
        'select',
        { 'aria-label': label, onchange: e => ((F[k] = e.target.value), draw()) },
        L.map(([v, t]) => h('option', { value: v }, t)),
      );
      s.value = F[k];
      return s;
    },
    who = new Map(all.map(n => [n.d, name(n)])),
    Q = h('input', { class: 'q', type: 'search', 'aria-label': 'Search notes', placeholder: 'Search', id: 'q' });
  Q.value = F.q;
  const R = h('div', {});
  const fill = () =>
    R.replaceChildren(
      ...[
        list(
          hits(),
          !all.length
            ? 'No notes yet. Invite a tester, and what they write shows up here.'
            : F.s === 'open' && !F.q && !F.g && !F.k && !F.d
              ? 'Nothing left to fix.'
              : 'Nothing matches.',
        ),
        F.s === 'open' ? finished('notes', all.filter(n => n.s === 2 && pass1(n)).sort(byDone), L => list(L, '')) : null,
      ].filter(Boolean),
    );
  Q.oninput = () => ((F.q = Q.value), fill());
  fill();
  return [
    h(
      'section',
      {},
      h(
        'div',
        { class: 'fil' },
        Q,
        pick('s', 'Status', [
          ['open', 'Open'],
          ['new', 'New only'],
          ...N.STATES.slice(1).map((s, i) => [String(i + 1), i === 1 ? 'Completed' : s]),
          ['', 'Everything'],
        ]),
        pick('g', 'Game', [['', 'All games'], ...N.PLACES.map(g => [g, g])]),
        pick('k', 'Kind', [['', 'All kinds'], ...N.KINDS.map(k => [k, k])]),
        pick('d', 'Tester', [['', 'Everybody'], ...who]),
      ),
      h(
        'div',
        { class: 'wrap' },
        h('button', { class: 'go', id: 'fix', onclick: () => pass(fixList()) }, 'Copy fix list'),
        h('button', { onclick: () => (N.see(), draw()) }, 'Mark all as seen'),
      ),
      R,
    ),
  ];
}
function people() {
  const L = N.testers().sort((a, b) => b.at - a.at),
    c = n => feedback().filter(q => q.d === n.d).length;
  return [
    h(
      'section',
      {},
      h('h2', {}, 'Invite testers'),
      h('p', {}, 'Your tester code is ', h('b', {}, N.code()), '. It unlocks every outfit and gives them the notebook. Which Labs games they can open is up to you, below.'),
      h('div', { class: 'wrap' }, h('button', { class: 'go', onclick: invite }, 'Invite a tester')),
    ),
    h(
      'section',
      {},
      h('h2', {}, 'Labs games'),
      h('p', {}, 'Players see Penguin Slide, Downhill Dash, Snowbrawl and Crazy Eights. Choose what testers can open as well. You always see everything.'),
      h(
        'ul',
        { class: 'list' },
        LABS.map(x => {
          const c = h('input', {
            type: 'checkbox',
            id: 'lab-' + x.k,
            onchange: () => {
              const L = out().L.filter(k => k !== x.k);
              N.setLabs(c.checked ? [...L, x.k] : L);
              toast(c.checked ? `Testers can open ${x.n}` : `${x.n} is hidden from testers`);
              draw();
            },
          });
          c.checked = out().L.includes(x.k);
          return h('li', { class: 'line' }, h('label', {}, c, h('span', {}, x.n)));
        }),
      ),
    ),
    h(
      'section',
      {},
      h('h2', {}, 'Who’s testing'),
      L.length
        ? h(
            'ul',
            { class: 'list' },
            L.map(t =>
              h(
                'li',
                { class: 'line' },
                h(
                  'div',
                  {},
                  h('b', {}, t.n || 'No name yet'),
                  h('div', { class: 'soft' }, `${ago(t.at)}, ${t.g}, ${t.p}. ${c(t)} ${c(t) === 1 ? 'note' : 'notes'}`),
                  N.muted(t.d) ? h('div', { class: 'bad' }, 'Muted. New notes from this phone are dropped.') : null,
                ),
                h(
                  'div',
                  { class: 'wrap' },
                  c(t) ? h('button', { onclick: go('feedback', { d: t.d, s: '' }) }, 'Notes') : null,
                  h('button', { onclick: () => (N.mute(t.d, !N.muted(t.d)), draw()) }, N.muted(t.d) ? 'Unmute' : 'Mute'),
                ),
              ),
            ),
          )
        : h('p', { class: 'emp' }, 'Nobody yet. A tester shows up here the first time they open a game after signing in.'),
    ),
  ];
}
function health() {
  const R = N.relays(),
    C = crashes(),
    file = h('input', {
      type: 'file',
      accept: '.json,application/json',
      hidden: true,
      onchange: async e => {
        try {
          const n = N.restore(await e.target.files[0].text());
          toast(n ? `${n} brought back` : 'You already have everything in that file');
        } catch {
          toast('That’s not a dashboard backup');
        }
        draw();
      },
    });
  return [
    h(
      'div',
      { class: 'split' },
      h(
        'section',
        {},
        h('h2', {}, 'Crashes'),
        [C.filter(L => isOpen(L[0])), C.filter(L => !isOpen(L[0]))].map((C, i) => {
          const rows = C =>
            h(
              'ul',
              { class: 'list' },
              C.map(L => {
                const n = L[0],
                  [m, ...st] = n.x.split('\n'),
                  phones = new Set(L.map(q => q.d)).size;
                return h(
                  'li',
                  { style: 'padding:12px 15px;display:grid;gap:8px' },
                  h(
                    'div',
                    { class: 'meta' },
                    h('b', {}, n.g),
                    isOpen(n) ? h('span', { class: 'st s0' }, 'Open') : h('span', { class: 'st s2' }, 'Fixed'),
                    `${phones} ${phones === 1 ? 'phone' : 'phones'}, last ${ago(n.at)}`,
                  ),
                  h('p', {}, m),
                  st.length
                    ? h('details', {}, h('summary', {}, 'Details'), h('pre', {}, `${st.join('\n')}\n${n.p}, version from ${built(n.v)}`))
                    : null,
                  h(
                    'div',
                    { class: 'wrap' },
                    h('button', { onclick: () => pass(`Pen Island crash in ${n.g} (${n.p}, version ${n.v}):\n${n.x}`) }, 'Copy'),
                    h(
                      'button',
                      {
                        onclick: () => {
                          for (const q of L) N.change({ id: q.id, s: isOpen(n) ? 2 : 0, seen: 1 });
                          draw();
                        },
                      },
                      isOpen(n) ? 'Mark fixed' : 'Open again',
                    ),
                  ),
                );
              }),
            );
          return i
            ? finished('crash', C, rows)
            : C.length
              ? rows(C)
              : h('p', { class: 'emp' }, 'No open crashes. Testers’ phones send them in by themselves.');
        }),
      ),
      h(
        'section',
        {},
        h('h2', {}, 'Live version'),
        h(
          'ul',
          { class: 'list' },
          h(
            'li',
            { class: 'line' },
            h('span', {}, 'Game page'),
            site.ok === null ? 'Checking…' : h('span', { class: site.ok ? 'good' : 'bad' }, site.ok ? 'Up' : 'Not loading'),
          ),
          h('li', { class: 'line' }, h('span', {}, 'Published'), h('b', {}, site.live ? built(site.live) : '…')),
        ),
        h('h2', {}, 'Connections'),
        h('p', { class: 'soft' }, 'Games and notes travel over these. One is enough.'),
        h(
          'ul',
          { class: 'list' },
          R.map(r =>
            h('li', { class: 'line' }, h('span', {}, r.name), h('span', { class: r.on ? 'good' : 'bad' }, r.on ? 'Connected' : 'Not connected')),
          ),
        ),
        h('h2', {}, 'Latest updates'),
        site.log
          ? h(
              'ul',
              { class: 'list' },
              site.log.map(c => h('li', { class: 'row' }, h('span', {}, c[0]), h('small', {}, ago(c[1])))),
            )
          : h('p', { class: 'emp' }, site.log === false ? 'GitHub didn’t answer. Try again in a while.' : 'Loading…'),
      ),
    ),
    h(
      'section',
      {},
      h('h2', {}, 'Your records'),
      h(
        'p',
        {},
        'Notes are kept on this device. Sign in here on another device too, and the two keep each other up to date. Save a backup now and then: clearing this browser clears them.',
      ),
      h(
        'div',
        { class: 'wrap' },
        h(
          'button',
          {
            class: 'go',
            onclick: () => {
              const a = h('a', {
                href: URL.createObjectURL(new Blob([N.backup()], { type: 'application/json' })),
                download: `pen-island-backup-${new Date().toISOString().slice(0, 10)}.json`,
              });
              a.click();
              setTimeout(() => URL.revokeObjectURL(a.href), 9000);
            },
          },
          'Save a backup',
        ),
        h('button', { onclick: () => file.click() }, 'Bring back a backup'),
        file,
        h(
          'button',
          {
            onclick: () => {
              if (sure !== 'out') sure = 'out';
              else {
                N.leave();
                N.stop();
                sure = '';
              }
              draw();
            },
          },
          sure === 'out' ? 'Really sign out?' : 'Sign out on this device',
        ),
      ),
    ),
  ];
}

// ---- the page -------------------------------------------------------------------------------------------------------------------
function signIn() {
  const P = h('input', { id: 'pw', type: 'password', autocomplete: 'current-password' }),
    C = h('input', { id: 'tc', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false' }),
    M = h('p', { class: 'bad', role: 'alert' }),
    needC = !N.isTester();
  return h(
    'form',
    {
      id: 'in',
      onsubmit: async e => {
        e.preventDefault();
        M.textContent = 'Checking…';
        if (!(await N.enterOwner(P.value))) return void (M.textContent = 'That’s not the owner password.');
        if (needC && !(await N.enter(C.value))) return void (M.textContent = 'That’s not the tester code.');
        begin();
      },
    },
    h('h1', {}, 'Pen Island dashboard'),
    h('label', {}, 'Owner password', P),
    needC ? h('label', {}, 'Tester code', C) : null,
    h('button', { class: 'go' }, 'Sign in'),
    M,
    h('a', { href: './' }, 'Back to the games'),
  );
}
const TABS = { today: 'Today', feedback: 'Feedback', testers: 'Testers', health: 'Health' };
let late = false;
function draw() {
  late = false;
  if (!N.synced() || !N.isTester()) return void app.replaceChildren(signIn());
  const on = N.relays().filter(r => r.on).length,
    n = N.unread(),
    y = scrollY;
  app.replaceChildren(
    h(
      'header',
      {},
      h('div', { class: 'bar' }, h('h1', {}, 'Pen Island'), h('span', { class: 'net' + (on ? ' ok' : '') }, on ? 'Connected' : 'Connecting…')),
    ),
    h(
      'nav',
      { 'aria-label': 'Dashboard' },
      Object.entries(TABS).map(([k, t]) =>
        h('button', { id: 't-' + k, 'aria-current': k === tab ? 'page' : null, onclick: go(k) }, k === 'feedback' && n ? `${t} (${n})` : t),
      ),
    ),
    h('main', {}, { today, feedback: feed, testers: people, health }[tab]()),
  );
  scrollTo(0, y);
  document.title = n ? `(${n}) Pen Island dashboard` : 'Pen Island dashboard';
}
// Something arrived. Never redraw under somebody's fingers.
const typing = () => document.activeElement?.matches('input:not([type=checkbox]),textarea,select');
const news = () => (typing() ? (late = true) : draw(), sweep());
// Moves what a published update has repaired over to Completed.
let sweeping = false;
async function sweep() {
  if (sweeping || !fixes.length) return;
  sweeping = true;
  try {
    const n = await N.repaired(fixes);
    if (n) {
      typing() ? (late = true) : draw();
      toast(`${n} fixed ${n === 1 ? 'note' : 'notes'} moved to Completed`);
    }
  } finally {
    sweeping = false;
  }
}
async function mended() {
  try {
    const L = await (await fetch('fixed.json?t=' + Date.now(), { cache: 'no-store' })).json();
    if (Array.isArray(L)) fixes = L.filter(f => typeof f?.h === 'string' && Number.isFinite(f.at));
  } catch {}
  sweep();
}
document.addEventListener('focusout', () => setTimeout(() => late && !typing() && draw(), 250));
async function look() {
  try {
    const r = await fetch('index.html?t=' + Date.now(), { cache: 'no-store' }),
      m = /app\.js\?v=(\d+)/.exec(await r.text());
    site.ok = r.ok && !!m;
    if (m) site.live = +m[1];
  } catch {
    site.ok = false;
  }
  news();
}
async function log() {
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/commits?per_page=6`);
    if (!r.ok) throw 0;
    site.log = (await r.json()).map(c => [c.commit.message.split('\n')[0], Date.parse(c.commit.committer.date)]);
  } catch {
    site.log = false;
  }
  news();
}
function begin() {
  N.start(news);
  draw();
  look();
  log();
  mended();
}
setInterval(() => !document.hidden && N.synced() && (look(), mended()), 300000);
N.synced() && N.isTester() ? begin() : draw();
