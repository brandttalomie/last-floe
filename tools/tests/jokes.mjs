// The joke lists and the pile they are drawn from: node --experimental-default-type=module tools/tests/jokes.mjs
globalThis.localStorage = {
  d: {},
  getItem(k) {
    return this.d[k] ?? null;
  },
  setItem(k, v) {
    this.d[k] = v;
  },
};
const { JOKES, ABOUT, FACT } = await import('../../js/jokes.js'),
  C = await import('../../js/comic.js'),
  { setTaste, keepClean } = await import('../../js/taste.js'),
  { CAST } = await import('../../js/chat.js');
let bad = 0;
const ok = (x, t) => {
  console.log((x ? 'ok   ' : 'FAIL ') + t);
  if (!x) bad++;
};
const rude =
    /\b(shit\w*|ass|arse|asshole|bitch\w*|bastard\w*|hell|damn|goddamn|balls|tits|piss\w*|bloody|fuck\w*|naked|sex\w*|penis|testicles|nipples|vodka|wine|drunk|god|jesus|vape)\b/i,
  clean = Object.values(JOKES).flatMap(j => [...j.l, ...j.p]),
  all = [...clean, ...Object.values(JOKES).flatMap(j => [...(j.L || []), ...(j.P || [])])];
ok(!clean.some(x => rude.test(x)), 'clean lines are clean: ' + clean.filter(x => rude.test(x)).join(' / '));
ok(!Object.entries(JOKES).some(([k, j]) => k !== 'high' && j.g.some(x => rude.test(x))), 'clean openers are clean');
const cast = Object.values(CAST).flatMap(c => Object.values(c).flat());
ok(!cast.some(x => rude.test(x)), 'clean penguins are clean: ' + cast.filter(x => rude.test(x)).join(' / '));
ok(new Set(all).size === all.length, 'no line is in there twice');
ok(new Set(all.map(C.idOf)).size === all.length, 'every line has a mark of its own');
ok(
  Object.values(JOKES).every(j => [...j.p, ...(j.P || [])].every(x => x.split('|').length === 2)),
  'pairs have two halves',
);
ok(!all.some(x => /\{|\}/.test(x)), 'nobody is named, so everything can be recorded');
ok(
  [...Object.keys(FACT), ...Object.keys(ABOUT)].every(k => C.kindOf(k)),
  'everything that happens has something to say about it',
);
const punch = k => C.next(k).at(-1).t;
for (const dirty of [0, 1]) {
  setTaste(dirty);
  C.open('a' + dirty, C.pack());
  const L = Array.from({ length: 300 }, () => punch('sea')),
    gaps = L.map((t, i) => (L.lastIndexOf(t, i - 1) < 0 || !i ? 99 : i - L.lastIndexOf(t, i - 1)));
  ok(
    gaps.filter(g => g < 6).length < 4,
    `${dirty ? 'dirty' : 'clean'}: ${new Set(L).size} different lines about the sea, close repeats: ${gaps.filter(g => g < 6).length}`,
  );
}
setTaste(0);
C.open('b1', C.pack());
const one = [1, 2, 3, 4, 5].map(() => punch('sea'));
C.open('b2', C.pack());
const two = [1, 2, 3, 4, 5].map(() => punch('sea'));
ok(!one.some(t => two.includes(t)), 'the next match carries on where this one stopped');
const P = C.pack(),
  run = k => {
    C.open(k, P);
    return ['start', 'sea', 'sea', 'tree', 'win'].map(w => JSON.stringify(C.next(w))).join();
  };
const x = run('same');
C.open('other', P);
ok(run('same') === x, 'two phones handed the same pile say the same things');
const id = C.idOf(JOKES.rock.l[0]),
  fav = C.idOf(JOKES.rock.l[1]);
C.judge(id, -1);
C.judge(fav, 1);
C.open('c', C.pack());
const R = Array.from({ length: 130 }, () => C.next('rock').at(-1).t);
ok(!R.includes(JOKES.rock.l[0]), 'a line that was cut never comes back');
ok(
  R.filter(t => t === JOKES.rock.l[1]).length > (1.5 * 130) / 8,
  'a line that got a laugh comes up more: ' + R.filter(t => t === JOKES.rock.l[1]).length,
);
keepClean(true);
ok(!setTaste(2), 'a phone that is kept clean stays clean with ultra violence on');
keepClean(false);
C.open('d', C.pack());
ok(C.notice('tree', -1, 1) === 'tree' && C.notice('tree', -1, 1) === 'tree' && C.notice('sea', -1, 1) === 'again', 'they notice a third fall');
ok(C.notice('dunk', 2, 3) === 'dunk' && C.notice('dunk', 3, 2) === 'revenge', 'and revenge');
const { existsSync } = await import('node:fs'),
  { ANYG, BACK } = await import('../../js/jokes.js'),
  tapes = new Set([C.fileOf({ who: 'Gary', t: BACK[0] }), C.fileOf({ who: 'Linda', t: BACK[1] })]),
  add = (who, t) => tapes.add(C.fileOf({ who, t }));
for (const J of [...Object.values(JOKES), ANYG]) {
  for (const f of ['g', 'G']) J[f]?.forEach(t => add('Gary', t));
  for (const f of ['l', 'L']) J[f]?.forEach(t => add('Linda', t));
  for (const f of ['p', 'P'])
    J[f]?.forEach(t => {
      add('Gary', t.split('|')[0]);
      add('Linda', t.split('|')[1]);
    });
}
const lost = [...tapes].filter(n => !existsSync(new URL(`../../say/${n}.mp3`, import.meta.url)));
ok(!lost.length, `all ${tapes.size} recordings are there ` + lost.slice(0, 5));
console.log(bad ? bad + ' failed' : 'all good', '|', all.length, 'lines');
process.exit(bad ? 1 : 0);
