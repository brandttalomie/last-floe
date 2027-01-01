// Crazy Eights at the table in the card house: you and three penguins. The rules are the game's own (../v1/js/cards.js), and so are the
// pictures on the cards. This file only deals, draws and keeps the time. Without attack cards: those belong to the other side of the game.
import * as T from 'three';
import { deal, play, think, fits, top, rank, four, EIGHT, TWO, ACE, QUEEN, SUITS, fave } from './game/cards.js';
import { face, suitSVG } from './game/table.js';
import { scene } from './world.js';
import { IN, TABLE, guests, seatAt } from './cardhouse.js';
const { sin, cos, PI, min, max, random } = Math,
  TOP = TABLE.y + 0.69;
const NAMES = ['You', 'Top Hat', 'Party', 'Cowboy'],
  SIT = [0, 2, 3, 4], // who sits on which stump
  who = o => guests.find(q => q.seat === SIT[o]);
export const game = { on: false, C: null, wait: 0, over: false, turn: '', suit: null };
let hear = { say() {}, flick() {}, win() {} },
  box = null;
export const wire = h => (hear = h);
// ---- on the table ----------------------------------------------------------------------------------------------------------------------------
const W = 0.3,
  H = 0.42,
  paper = new T.MeshStandardMaterial({ roughness: 0.7, side: T.DoubleSide }),
  blank = document.createElement('canvas');
blank.width = 200;
blank.height = 280;
const pic = new T.CanvasTexture(blank);
pic.colorSpace = T.SRGBColorSpace;
pic.anisotropy = 4;
const showM = new T.MeshStandardMaterial({ map: pic, roughness: 0.7 }),
  flat = () => new T.PlaneGeometry(W, H).rotateX(-PI / 2).rotateY(-PI / 2), // its top away from you
  pile = new T.Mesh(flat(), showM),
  fly = new T.Mesh(flat(), new T.MeshStandardMaterial({ color: '#c43a2e', roughness: 0.7, side: T.DoubleSide })),
  N = 110,
  backs = new T.InstancedMesh(new T.BoxGeometry(H, 0.006, W), paper, N),
  M = new T.Matrix4(),
  Q = new T.Quaternion(),
  E = new T.Euler(),
  P = new T.Vector3(),
  ONE = new T.Vector3(1, 1, 1),
  K = new T.Color();
backs.frustumCulled = false;
for (let i = 0; i < N; i++) backs.setColorAt(i, K.set('#ffffff'));
backs.count = 0;
pile.position.set(TABLE.x + 0.02, TOP + 0.03, TABLE.z + 0.24);
for (const o of [pile, fly, backs]) {
  o.layers.set(IN);
  o.visible = false;
  o.whole = true;
  o.castShadow = o !== pile;
  o.receiveShadow = true;
  scene.add(o);
}
let air = null;
const put = (i, x, y, z, rx, ry, rz, c) => {
  backs.setMatrixAt(i, M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), ONE));
  backs.setColorAt(i, K.set(c));
};
function lay() {
  const C = game.C;
  let n = 0;
  // what has been played, a little untidy, and the deck next to it
  for (let i = 0; i < min(9, C.p.length); i++) put(n++, pile.position.x, TOP + i * 0.003, pile.position.z, 0, sin(i * 9.7) * 0.25, 0, '#fffdf7');
  for (let i = 0; i < min(14, Math.ceil(C.d.length / 3)); i++) put(n++, TABLE.x + 0.02, TOP + i * 0.007, TABLE.z - 0.24, 0, 0, 0, i % 2 ? '#c43a2e' : '#d9564a');
  // the hands of the others, fanned in front of them
  for (let o = 1; o < 4; o++) {
    const h = C.h[o].length,
      [x, z] = seatAt(SIT[o], 2.02),
      a = Math.atan2(TABLE.x - x, TABLE.z - z);
    for (let i = 0; i < min(h, 16); i++) {
      const u = (i - (min(h, 16) - 1) / 2) * min(0.16, 1.3 / h);
      put(n++, x + cos(a) * u * 1.5 + sin(a) * i * 0.004, TABLE.y + 1.02 - Math.abs(u) * 0.12, z - sin(a) * u * 1.5 + cos(a) * i * 0.004, -u * 0.9, a - PI / 2, PI / 2 - 0.25, i % 2 ? '#d9564a' : '#a82f25');
    }
  }
  backs.count = n;
  backs.instanceMatrix.needsUpdate = backs.instanceColor.needsUpdate = true;
}
const drawTop = () => {
  const c = top(game.C),
    x = blank.getContext('2d');
  x.clearRect(0, 0, 200, 280);
  x.drawImage(face(c, 200), 0, 0);
  pic.needsUpdate = true;
};
const from = o => (o < 0 ? [TABLE.x, TABLE.z - 0.24] : seatAt(SIT[o], 1.95));
// ---- your hand -------------------------------------------------------------------------------------------------------------------------------
const CSS = `#deal{position:fixed;z-index:2;left:0;right:0;bottom:0;padding:10px max(12px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));display:grid;gap:8px;justify-items:center;background:linear-gradient(rgba(10,24,40,0),rgba(10,24,40,.72) 30%);color:#fff}
#deal[hidden],#deal [hidden]{display:none}#dealT{font:400 20px/1.2 Bagel,sans-serif;text-align:center;text-shadow:0 2px 4px rgba(0,0,0,.6);display:flex;gap:8px;align-items:center;justify-content:center;min-height:26px}#dealT svg{width:24px;height:24px;background:#fffdf7;border-radius:6px;padding:2px}
#dealH{display:flex;max-width:100%;overflow-x:auto;padding:14px 6px 4px;scrollbar-width:none}#dealH::-webkit-scrollbar{display:none}#dealH button{flex:none;width:clamp(58px,17vw,84px);min-height:0;padding:0;margin-right:-10px;background:none;border:0;border-radius:9px;transition:transform .12s;filter:brightness(.62)}#dealH button:last-child{margin:0}#dealH canvas{display:block;width:100%;border-radius:9px;box-shadow:0 2px 6px rgba(0,0,0,.45)}
#dealH button.can{filter:none;transform:translateY(-9px)}#dealH button:focus-visible{outline:3px solid #ffd83d;outline-offset:2px}
#dealB{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}#dealB button{min-height:46px;padding:0 18px;font:400 17px Bagel,sans-serif;background:var(--sun);color:var(--ink)}#dealB .quiet{background:rgba(255,255,255,.9)}#dealS{display:flex;gap:8px}#dealS button{width:58px;height:58px;padding:8px;background:#fffdf7;border-radius:12px}#dealS svg{width:100%;height:100%;display:block}
@media(max-height:480px){#dealH button{width:56px}#deal{gap:4px}}@media(prefers-reduced-motion:reduce){#dealH button{transition:none}}`;
function make() {
  document.head.appendChild(document.createElement('style')).textContent = CSS;
  box = Object.assign(document.createElement('section'), { id: 'deal', hidden: true });
  box.setAttribute('aria-label', 'Crazy Eights');
  box.innerHTML = '<div id="dealT" role="status"></div><div id="dealS" role="group" aria-label="Call a suit" hidden></div><div id="dealH" role="group" aria-label="Your cards"></div><div id="dealB"><button id="dealD">Draw</button><button id="dealA">Deal again</button><button id="dealX" class="quiet">Stand up</button></div>';
  document.body.appendChild(box);
  const q = id => box.querySelector('#' + id);
  q('dealH').onclick = e => {
    const b = e.target.closest('button');
    if (b) pick(+b.value);
  };
  q('dealS').innerHTML = SUITS.map((s, i) => `<button value="${i}" aria-label="${s.n}">${suitSVG(i)}</button>`).join('');
  q('dealS').onclick = e => {
    const b = e.target.closest('button');
    if (b && game.suit !== null) move({ c: game.suit, s: +b.value });
  };
  q('dealD').onclick = () => game.C.t === 0 && !game.over && move(game.C.dr ? { k: 1 } : { d: 1 });
  q('dealA').onclick = start;
  q('dealX').onclick = () => hear.up();
}
const label = c => (four(c) ? 'plus four' : ['ace', ...'2345678'.split(''), '9', '10', 'jack', 'queen', 'king'][rank(c)] + ' of ' + SUITS[(c / 13) | 0].n);
function hand() {
  const C = game.C,
    mine = C.t === 0 && !game.over,
    q = id => box.querySelector('#' + id),
    L = [...C.h[0]].sort((a, b) => a - b);
  q('dealH').replaceChildren(
    ...L.map(c => {
      const b = document.createElement('button');
      b.value = c;
      b.setAttribute('aria-label', label(c));
      b.className = mine && fits(C, c) ? 'can' : '';
      b.append(face(c, 168));
      return b;
    }),
  );
  q('dealS').hidden = game.suit === null;
  q('dealD').hidden = !mine || game.suit !== null;
  q('dealD').textContent = C.dr ? 'Keep it' : C.pd ? `Take ${C.pd}` : 'Draw';
  q('dealA').hidden = !game.over;
  const say = game.over ? (C.w === 0 ? 'You win!' : `${NAMES[C.w]} wins`) : game.suit !== null ? 'Which suit?' : mine ? (C.pd ? `Play a 2 or a +4, or take ${C.pd}` : 'Your turn') : `${NAMES[C.t]} is thinking`;
  q('dealT').innerHTML = `<span>${say}</span>${game.over ? '' : suitSVG(C.s)}`;
}
// one tap plays a card. An eight or a +4 asks for the suit first
function pick(c) {
  const C = game.C;
  if (C.t !== 0 || game.over) return;
  if (!fits(C, c)) return hear.no?.();
  if ((rank(c) === EIGHT || four(c)) && C.h[0].length > 1) return (game.suit = c), hand();
  move({ c, s: fave(C.h[0], c) });
}
const LINES = { two: ['Two for you.', 'Take two!'], four: ['Take four. Sorry!', 'Four. Ha!'], ace: ['Other way!'], queen: ['You sit this one out.', 'Skipped!'], eight: ['Eight! I call it.', 'Crazy eight!'], last: ['One card left!'], win: ['That is how it is done!', 'Read them and waddle!'] };
const line = k => LINES[k][(random() * LINES[k].length) | 0];
function move(m) {
  const o = game.C.t,
    N = play(game.C, m);
  if (!N) return false;
  game.C = N;
  game.suit = null;
  const g = o && who(o);
  if (m.c !== undefined) {
    air = { t: 0, a: from(o), b: [pile.position.x, pile.position.z] };
    if (g) {
      const r = rank(m.c), n = N.h[o].length;
      const k = n === 0 ? 'win' : n === 1 ? 'last' : four(m.c) ? 'four' : { [TWO]: 'two', [ACE]: 'ace', [QUEEN]: 'queen', [EIGHT]: 'eight' }[r];
      if (k) hear.say(line(k), g.k.x, g.k.y + 1.75, g.k.z);
    }
  } else if (m.d) air = { t: 0, a: from(-1), b: from(o), back: true };
  hear.flick();
  if (N.w !== undefined) {
    game.over = true;
    const w = who(N.w);
    if (w) w.glad = 4;
    hear.win(N.w === 0);
  }
  for (const q of guests) if (q.seat >= 0) q.look = game.over ? null : N.t === 0 ? seatAt(0) : who(N.t)?.seat === q.seat ? [TABLE.x, TABLE.z] : seatAt(SIT[N.t]);
  game.wait = 1.0 + random() * 0.8;
  if (!air || air.back) drawTop(), lay();
  hand();
  return true;
}
let first = 0;
function start() {
  game.C = deal(4, first++ % 4, (random() * 1e9) | 0);
  Object.assign(game, { on: true, over: false, suit: null, wait: 1.4 });
  air = null;
  pile.visible = backs.visible = true;
  drawTop();
  lay();
  hand();
}
export function sit() {
  if (!box) make();
  box.hidden = false;
  start();
}
export function stand() {
  game.on = false;
  if (box) box.hidden = true;
  fly.visible = false;
  for (const q of guests) q.look = null;
}
export const tall = () => (game.on && box ? box.offsetHeight : 0);
export function tick(dt) {
  if (!game.on) return;
  if (air) {
    air.t += dt / 0.32;
    const u = min(1, air.t),
      { a, b } = air;
    fly.visible = u < 1;
    fly.position.set(a[0] + (b[0] - a[0]) * u, TOP + 0.05 + sin(u * PI) * 0.45, a[1] + (b[1] - a[1]) * u);
    fly.rotation.set(0, u * 5, sin(u * PI) * 0.5);
    if (u === 1) (air = null), drawTop(), lay();
  }
  if (game.over || game.C.t === 0) return;
  if ((game.wait -= dt) <= 0) move(think(game.C, 1));
}
// for the checks: play your own turn the way they do
export const auto = () => game.on && !game.over && game.C.t === 0 && move(think(game.C, 2));
export const act = move;
// before the door opens for the first time: everything a hand can show, once
export const all = [pile, fly, backs];
