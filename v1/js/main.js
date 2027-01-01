import * as T from 'three';
import {
  friction,
  COLORS,
  HUES,
  MAPS,
  DEFAULTS,
  RULES,
  LIMITS,
  POWERS,
  GHOST,
  SPEED,
  STONE,
  BUMPER,
  SWAP,
  RING,
  BLAST,
  GIANT,
  WEATHER,
  TEAMS,
  EMOTES,
  HATS,
  SCARVES,
  GEAR,
  FACES,
  SHOES,
  newLook,
  BRAWLS,
  BEASTS,
  GAMES,
  GORE,
  GORE_ODDS,
  GORE_CARDS,
  SPY,
} from './config.js';
import { makeSim, step, run, onIce, botAim, DT } from './sim.js';
import { net, web, load } from './link.js';
import * as Access from './access.js';
import * as Shelf from './shelf.js';
import * as First from './first.js';
import * as Count from './count.js';
import * as Clip from './clip.js';
import { onBack } from './back.js';
import * as Talk from './talk.js';
import {
  R as HANG_R,
  open as hangOpen,
  crowd,
  crowdOf,
  go as hangGo,
  danceOn,
  shove,
  toss,
  kick,
  where,
  ballAt,
  heard as hangHeard,
  ballHeard,
  touch,
  ears,
  mini,
  serveBall,
  gather,
  safeAt,
  landing as ballLands,
  KING,
} from './hangout.js';
import qrcode from 'qrcode-generator';
import { jobs, url, PICS, art } from './assets.js';
import { LOOK, real } from './look.js';
import { bigHit } from './big.js';
import * as Speed from './speedtest.js';
import {
  renderer,
  scene,
  deck,
  frame,
  view,
  buildFloe,
  showWarn,
  showCracks,
  crackAt,
  spray,
  splash,
  toIce,
  stats,
  track,
  blob,
  setItems,
  takeItem,
  setBumpers,
  boing,
  boom,
  raft,
  unraft,
  setSeal,
  popSeal,
  hideSeal,
  setWeather,
  edgeAt,
  confetti,
  hearts,
  unblob,
  setGraphics,
  skyReady,
  prewarm,
  flyIn,
  danceBits,
  swirl,
  sparkle,
  puff,
  cam,
  setSky,
} from './world.js';
import { stalk, bite, beastTick, clearBeasts, readyBeasts, goreMats, gore, word, feathers, splat, LEAD } from './beasts.js';
import { FATES, FATE_T, fateTick, canSnap, deathMats, loose, cutUp } from './deaths.js';
import {
  play,
  deal,
  think,
  seat,
  playable,
  fits,
  top,
  rank,
  suit,
  handSize,
  SUITS,
  RANKS,
  TWO,
  ACE,
  QUEEN,
  EIGHT,
  beast,
  kindOf,
  four,
} from './cards.js';
import { table, lay, fly, tableTick, tableMats, face as cardFace, suitSVG, onDeck, picsReady, SEAT, TOP } from './table.js';
import { about, asSeen, Penguin, snowball, wrapAng, warmMats, lively } from './penguin.js';
import { breeze } from './sway.js';
import { grove } from './grove.js';
import { toys } from './toys.js';
import * as Heavy from './heavy.js';
import { shed, planks, looseTick, clearLoose } from './loose.js';
import { U } from './look.js';
const breath = (x, y, z, a, b, c, s, l) => puff(x, y, z, a, b, c, s, l, undefined, -0.12, 0.2);
import { stand, track3, drop3, dulls } from './batch.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { teeter, CREEP, SPAN, EXTRA } from './edge.js';
import { trigger } from './hold.js';
import { cues as filmCues, reveal as filmReveal } from './opening.js';
import { stage as scenery, title, opening, cutShort, poke, spot, isBack, tagAt, stageMat } from './stage.js';

import {
  openRace,
  closeRace,
  raceOn,
  raceTick,
  packet,
  hear,
  fire,
  winds as raceWinds,
  jump,
  ranks,
  finishes,
  raceClock,
  racers,
  map as raceMap,
  racePen,
  myRace,
  pilot,
  target,
  ready,
  flick,
  slopeMats,
  stand as podiumUp,
  COUNT,
  watch as raceWatch,
} from './slope.js';
import { ITEMS, LENGTHS, LANDS } from './course.js';
import * as Tester from './tester.js';
import * as Mini from './minis.js';
import * as Trip from './trip.js';
import {
  openBoard,
  closeBoard,
  boardOn,
  boardTick,
  boardPlay,
  boardCall,
  boardLit,
  boardMap,
  boardDone,
  boardFish,
  boardEggs,
  boardPen,
  boardSheet,
  boardDebug,
} from './board.js';
import {
  openParty,
  closeParty,
  partyOn,
  partyPen,
  partyClock,
  partyRows,
  partyState,
  partyTick,
  partyPacket,
  partyHear,
  partyTap,
  partyLift,
  partyMove,
  partyStand,
  partyReady,
  partyDone,
  partyThrow,
  partyReload,
  partyPose,
  partyWatch,
  partyViews,
} from './party.js';
import { eye as makeEye, icon as eyeIcon, VIEWS } from './eye.js';
import { placeMats } from './places.js';
import { TEAMN } from './party2.js';
import { propMats } from './props.js';
import { tune as music } from './music.js';
import { QUICK, lineFor, chance, roll, HIGH, BRAIN, SAYS } from './chat.js';
import * as Comic from './comic.js';
import { BACK } from './jokes.js';
import { taste, setTaste, keepClean } from './taste.js';
import { grown, askAge } from './age.js';
import { HOT, COLD } from './hotbox.js';
import { EGG } from './acts2.js';
import { danceTune } from './tunes.js';
// A picture that was redone gets a new name, so nobody has to download all the others again.
const miniPic = i => `tex/mini${i === Mini.TANKS ? '17b' : i}.webp?v=${PICS}`;
const $ = id => document.getElementById(id),
  now = () => performance.now() / 1000;
const keep = (s, k, v) => {
  try {
    return v === undefined ? s.getItem(k) : s.setItem(k, v);
  } catch {
    return null;
  }
};
const uid = n => Array.from({ length: n }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[(Math.random() * 24) | 0]).join('');
let pid = keep(sessionStorage, 'lf-pid');
if (!pid) keep(sessionStorage, 'lf-pid', (pid = uid(10)));
const born = Date.now();
$('nick').value = keep(localStorage, 'lf-nick') || '';
const nick = () => $('nick').value.trim().slice(0, 12) || (solo ? 'Rookie' : 'Player');

// ---- shared game state ------------------------------------------------------
// g is the whole match. One phone (g.host) writes it; the others follow the newest copy.
let g = null,
  code = null,
  solo = false,
  gAt = 0,
  aims = {},
  locked = false,
  sim = null,
  acc = 0,
  phaseEnd = 0,
  botPlans = {},
  joinAt = 0,
  lostAt = 0,
  use = {},
  /* use: which of my penguins are using their power this turn */ done = {},
  lastG = null,
  rep = null,
  em = null,
  myHalf = null, // this phone's half of the keys for typed chat
  myPos = null,
  myDance = 0;
let fit = { h: 'beanie', p: 'solid', x: 'none', e: 'none', sh: 'none' };
try {
  Object.assign(fit, newLook(JSON.parse(keep(localStorage, 'lf-fit') || '{}')));
} catch {}
const myWins = () => +(keep(localStorage, 'lf-wins') || 0),
  okHat = h => (HATS.some(x => x[0] === h) ? h : 'none'),
  okScarf = p => (SCARVES.some(x => x[0] === p) ? p : 'solid'),
  okGear = x => (GEAR.some(q => q[0] === x) ? x : 'none'),
  okShoe = v => (SHOES.some(q => q[0] === v) ? v : 'none'),
  okFace = e => (FACES.some(q => q[0] === e) ? e : 'none'),
  wears = p => ({ h: p.h, p: p.p, x: p.x, e: p.e, sh: p.sh, c: p.c, f: p.f ? 1 : 0 });
// Everyone in a room has a color of their own. c is an entry in COLORS, f is 1 for plain black feathers.
const okC = c => Number.isInteger(c) && c >= 0 && c < COLORS.length,
  tint = o => {
    const c = (g?.pl?.[o] || g?.bench?.[o - g?.pl?.length])?.c;
    return okC(c) ? c : o;
  },
  hue = o => COLORS[tint(o)] || COLORS[0];
const PALE = [6, 7, 8, 9, 15, 16, 17],
  paintC = (d, o) => {
    d.style.setProperty('--c', hue(o));
    d.style.setProperty('--k', PALE.includes(tint(o)) ? '#0b2b3c' : '#fff');
    d.style.setProperty('--ks', PALE.includes(tint(o)) ? 'none' : '0 1px 2px rgba(0,0,0,.45)');
  };
const spare = (L, want) => {
  const used = new Set(L.map(p => p.c));
  return okC(want) && !used.has(want) ? want : COLORS.findIndex((_, i) => !used.has(i));
};
function dyed(L) {
  // who gets which: keep what you wear, then what you ask for if it is free. Bots take what is left
  const was = p => everybody().find(q => q.id === p.id)?.c,
    got = new Map(),
    used = new Set(),
    give = (p, c) => {
      got.set(p.id, c);
      used.add(c);
    },
    free = c => okC(c) && !used.has(c),
    any = () => COLORS.findIndex((_, i) => !used.has(i)),
    men = L.filter(p => !p.b);
  for (const p of men) if (free(p.c) && was(p) === p.c) give(p, p.c);
  for (const p of men) if (!got.has(p.id) && free(p.c)) give(p, p.c);
  for (const p of men) if (!got.has(p.id)) give(p, free(was(p)) ? was(p) : any());
  for (const p of L) if (p.b) give(p, free(was(p)) ? was(p) : any());
  return L.map(p => ({ ...p, c: got.get(p.id) }));
}
// ---- fish: earned in every game, spent on outfits and dances. Kept on this phone. ---------
let fish = +(keep(localStorage, 'lf-fish') || 0),
  own = new Set();
try {
  own = new Set(JSON.parse(keep(localStorage, 'lf-own') || '[]'));
} catch {}
const price = need => need * 20,
  idOf = (kind, v) => kind + ':' + v;
if (!keep(localStorage, 'lf-own')) {
  const w = +(keep(localStorage, 'lf-wins') || 0);
  for (const [k, L, at] of [
    ['h', HATS, 2],
    ['p', SCARVES, 2],
    ['x', GEAR, 2],
    ['e', FACES, 2],
    ['sh', SHOES, 2],
    ['d', EMOTES, 1],
  ])
    for (const x of L) if (x[at] > 0 && x[at] <= w) own.add(idOf(k, x[0]));
  keep(localStorage, 'lf-own', JSON.stringify([...own]));
} // whatever was won before is kept
if (own.has('x:shades')) {
  own.delete('x:shades');
  own.add('e:shades');
  keep(localStorage, 'lf-own', JSON.stringify([...own]));
} // sunglasses moved from gear to faces
// Admin: the password (kept only as a fingerprint, since this code is public) opens every outfit and dance on this phone.
// Nothing is bought or spent, so locking again puts things back as they were.
let owner = keep(localStorage, 'lf-admin') === Shelf.ADMIN,
  admin = (owner || Tester.isTester()) && !Access.asPlayer(); // testers have every outfit too; "View as a player" switches it all off
const has = (kind, v, need) => !need || admin || own.has(idOf(kind, v)),
  purse = () => {
    for (const id of ['wal', 'wal2']) $(id).textContent = fish;
  };
function earn(n) {
  if (!(n > 0)) return '';
  fish = Shelf.pay(n);
  purse();
  return `+${n} fish. You have ${fish}.`;
}
let asked = '';
function buy(kind, v, need, b) {
  const c = price(need);
  if (fish < c) {
    snd.tick();
    b.animate?.([{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], {
      duration: 220,
    });
    return false;
  }
  if (asked !== idOf(kind, v)) {
    asked = idOf(kind, v);
    snd.tick();
    return null;
  }
  asked = '';
  fish -= c;
  keep(localStorage, 'lf-fish', fish);
  own.add(idOf(kind, v));
  keep(localStorage, 'lf-own', JSON.stringify([...own]));
  purse();
  snd.pick();
  return true;
}
const tm = o => (g.set.team && !g.set.game ? o % 2 : o);
const turnly = () => g.set.turns !== 0,
  canAim = o => o >= 0 && (!turnly() || g.act === o);
// g.pl has the six seats of the game. g.bench is everybody else in the room, next in line first; sit marks those who would rather watch.
const everybody = () => (g ? [...g.pl, ...(g.bench || [])] : []),
  meAt = () => everybody().findIndex(p => p.id === pid);
const isHost = () => g && g.host === pid,
  mine = () => (g ? g.pl.findIndex(p => p.id === pid) : -1);
const q3 = x => Math.round(x * 1000) / 1000,
  key = () => `${g.id}.${g.rd}.${g.T}`;
const alive = (o, P = g.P) => P.filter(p => p[0] === o && p[3]).length;
const away = () => net.peers().filter(p => p.code === code);
// ---- who is really here -------------------------------------------------------
// A phone says so the moment its owner switches to another app (off), so nobody has to wait to find out. Up to a minute
// and a half their penguin just sleeps and keeps its seat; after that, or if they press Leave, a bot looks after it.
const offAt = {};
let wokeAt = -9,
  hidSince = 0;
function absent(id) {
  if (id === pid) return 0;
  if (g?.out?.includes(id)) return 1e9;
  const p = away().find(q => q.pid === id);
  if (!p) return 1e9;
  if (p.off) offAt[id] ??= Date.now();
  else delete offAt[id];
  const a = net.age(id);
  return Math.max(p.off ? Date.now() - offAt[id] : 0, a > 12000 ? a : 0);
} // ms
const awake = id => absent(id) === 0,
  asleep = p => !solo && !!p && !p.b && absent(p.id) > 2000,
  left = id => absent(id) > 90000,
  minded = pl => pl.map(p => ({ ...p, b: p.b === 1 ? 1 : !solo && left(p.id) ? 2 : 0 }));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    hidSince = Date.now();
    net.publish({ off: 1 });
    return;
  }
  net.publish({ off: null });
  if (hidSince && Date.now() - hidSince > 1500) {
    wokeAt = now();
    quiet = 9;
    last = now();
  }
});
// Somebody whose page was closed comes back as a new phone: same name, and the old one gone quiet, means it is them.
const double = (pl, q) => {
  const n = String(q.nick).slice(0, 12);
  return pl.findIndex(p => p.b !== 1 && p.id !== q.pid && absent(p.id) > 2000 && sameHand(p.id, q.pid, n !== 'Player' && p.n === n));
};
// Is the page that went quiet (a) the same person as this one (b)? The same phone says yes. The same name only counts once the first
// has been gone a while: two friends can share a name, and one of them may just be reading a text.
const sameHand = (a, b, named) => {
  const m = markOf(a);
  return (!!m && m === markOf(b)) || (named && (!m || absent(a) > 30000));
};
let naps = '';
// Three, two, one, on every phone at once. ready: who has said so. vote: which game they fancy.
let cdAt = 0,
  cdSeen = 0,
  cdShown = -1,
  sig = '';
const mineSays = { rdy: null, vt: null, sit: null, idl: null, dip: null },
  saysOf = id => (id === pid ? mineSays : away().find(p => p.pid === id)) || {},
  isReady = p => !p.b && (p.id === g.boss || !!saysOf(p.id).rdy);
function declare(p) {
  Object.assign(mineSays, p);
  net.publish(p);
  if (g?.ph === 'lobby') lobby();
}
// While it counts down, the host's phone keeps an eye on everybody who was in when it began.
let cdWho = null;
function cdWatch() {
  if (!g.cd || solo) {
    cdWho = null;
    return '';
  }
  if (cdWho?.k !== g.cd) {
    cdWho = { k: g.cd, L: g.pl.filter(p => !p.b && !asleep(p)).map(p => [p.id, p.n, isReady(p)]) };
    return '';
  }
  for (const [id, n, was] of cdWho.L) {
    if (id === pid) {
      if (mineSays.sit) return `${n} is sitting out`;
      continue;
    }
    const p = away().find(q => q.pid === id);
    if (!p || p.off || absent(id) > 2500) return `${n} left`;
    if (p.sit) return `${n} is sitting out`;
    if (was && id !== g.boss && !p.rdy) return `${n} isn’t ready`;
  }
  return '';
}
// Somebody who has not touched the game for a while is marked idle, so nobody waits for them.
let actAt = 0;
for (const e of ['pointerdown', 'keydown', 'click', 'touchstart']) addEventListener(e, () => (actAt = now()), { capture: true, passive: true });
function idling() {
  if (!g || solo) return;
  const i = now() - actAt > 75 ? 1 : null;
  if (i !== mineSays.idl) declare({ idl: i });
}
// Somebody is at the door.
let knockN = '';
function door() {
  const L =
      leads() && !solo && g.kn ? away().filter(p => awake(p.pid) && !letIn(p.pid) && !g.out?.includes(p.pid) && !g.out?.includes(p.did || '-')) : [],
    p = L[0],
    k = p ? p.pid + p.nick + L.length : '';
  if (k === knockN) return;
  if (p && !knockN) {
    snd.arrive();
    snd.pick();
    Shelf.buzz([40, 60, 40]);
  }
  knockN = k;
  $('knk').hidden = !p;
  if (!p) return;
  $('knkT').textContent = `${Talk.tidy(lone(p.nick, []), 0)} wants to join` + (L.length > 1 ? ` (${L.length - 1} more)` : '');
  $('knkY').onclick = () => ask('let', p.pid);
  $('knkN').onclick = () => ask('kick', p.pid);
}
function counting() {
  const c = g?.ph === 'lobby' ? g.cd || 0 : 0;
  if (c !== cdSeen) {
    cdSeen = c;
    cdAt = c ? now() : 0;
    cdShown = -1;
    if (g?.ph === 'lobby') lobby();
    if (!c) $('cd').hidden = true;
  }
  if (!cdAt) return;
  const n = Math.max(1, Math.ceil(3 - (now() - cdAt)));
  if (n === cdShown) return;
  cdShown = n;
  $('cd').hidden = false;
  $('cdN').textContent = n;
  $('cdN').style.animation = 'none';
  void $('cdN').offsetWidth;
  $('cdN').style.animation = '';
  snd.tick();
  Shelf.buzz(20);
}
// How quickly another phone answers, in thousandths of a second.
const lag = new Map();
let pingAt = 0;
function pings() {
  if (!g || solo || g.ph !== 'lobby' || now() - pingAt < 3) return;
  pingAt = now();
  net.fast({ pg: Math.round(performance.now()) });
}
const bars = id => {
  const m = lag.get(id);
  return m === undefined ? '' : m < 180 ? 'Strong connection' : m < 450 ? 'Okay connection' : 'Weak connection';
};
function presence() {
  if (g && !solo && g.ph === 'lobby') {
    const s = away()
      .map(p => [p.pid, !!p.rdy, p.vt ?? '', p.sit ?? '', p.idl ?? '', p.dip ?? ''].join())
      .sort()
      .join('|');
    if (s !== sig) {
      sig = s;
      lobby();
    }
  } else if (mineSays.rdy || mineSays.vt !== null) declare({ rdy: null, vt: null });
  // tell everyone when somebody nods off or comes back
  if (!g || solo) {
    naps = '';
    return;
  }
  const z = g.pl.filter(asleep),
    id = z.map(p => p.id).join();
  if (id === naps) return;
  const was = naps.split(',').filter(Boolean);
  naps = id;
  if (g.ph === 'lobby') return lobby();
  z.forEach(p => was.includes(p.id) || feed(p.n + ' stepped away'));
  was.forEach(w => {
    const p = g.pl.find(q => q.id === w);
    if (p && !p.b && !asleep(p)) feed(p.n + ' is back');
  });
  chips();
}
function push(patch) {
  const prev = g;
  g = { ...g, ...patch, v: g.v + 1 };
  if (patch.P && g.H?.length) g.H = g.P.map((p, i) => (p[3] ? (g.H[i] ?? -1) : -1));
  if (!solo) net.publish({ g });
  enter(prev);
}
// A change to the room's rules in the middle of a game: pass it on without disturbing the turn that is being played.
const slip = patch => push({ ...patch, so: g.v + 1 });
const save = () => web && !solo && g && keep(sessionStorage, 'lf-g', JSON.stringify({ g, code }));
function me() {
  net.publish({
    pid,
    did: Shelf.did,
    pk: myHalf,
    sit: mineSays.sit,
    idl: mineSays.idl,
    dip: mineSays.dip,
    nw: First.first('slide') ? 1 : undefined, // never finished a Penguin Slide: the room's first turn is a longer one
    bd: myCall,
    jv: Comic.mine(),
    nick: nick(),
    code: solo ? null : code,
    born,
    fit,
    ...(g && isHost() && !solo ? { g } : {}),
  });
}

const LVLS = ['Easy', 'Normal', 'Hard']; // how good the bots are
function create(practice) {
  audio();
  solo = practice;
  code = practice ? 'BOTS' : uid(4);
  aims = {};
  open(practice ? 3 : 0);
}
function open(bots) {
  // start hosting whatever room we're in
  let old = {};
  try {
    old = JSON.parse(keep(localStorage, 'lf-set5') || 'null') || { ...JSON.parse(keep(localStorage, 'lf-set4') || '{}'), turns: 0, seal: 1 };
    if (Mini.OLD_ALL.includes(old.minis)) old.minis = Mini.ALL;
  } catch {}
  if (!keep(localStorage, 'lf-pace')) {
    // rounds used to allow 20 seconds to aim. Anybody who never touched that gets the new 15
    keep(localStorage, 'lf-pace', '1');
    if (old.time === 20) old.time = 15;
  }
  const set = clean({ ...DEFAULTS, ...old, bots, lab: Access.mask() });
  joinAt = 0;
  done = {};
  set.free = 0;
  if (!grown()) set.gore = 0;
  set.lab = Access.mask();
  if (!Access.allowed(set.game, set.lab)) set.game = 0;
  myPos = null;
  g = { v: 0, id: uid(5), host: pid, boss: pid, ph: 'lobby', set, pl: [], rd: 0, T: 0, R: 7, R0: 7, P: [], A: [], S: [], tw: {} };
  me();
  push(seats());
}
function clean(x) {
  // keep settings inside their limits, whoever sent them
  const o = { ...DEFAULTS };
  for (const k in LIMITS) {
    const [a, b] = LIMITS[k],
      v = Math.round(+x?.[k]);
    if (Number.isFinite(v)) o[k] = Math.min(b, Math.max(a, v));
  }
  if (!o.maps) o.maps = 1 << o.map; // the maps in play, one bit each
  if (!Access.allowed(o.game, o.lab)) o.game = 0; // only the games this room is open to
  o.pw = POWERS.map((_, i) => (Array.isArray(x?.pw) ? (x.pw[i] ? 1 : 0) : 1));
  return o;
}
// ---- the room's leader ----------------------------------------------------------
// g.host is only the phone doing the sums, and may be anybody's. g.boss is the person in charge: they pick the game, change
// the settings, start, end a game early, lock the room, remove players and hand the job on. set.free lets everyone help with
// the first few. If the leader is gone a while the next player steps in (g.was remembers them), and they get it back on return.
const leads = () => !!g && (solo || !g.boss || g.boss === pid),
  helps = () => !!g?.co?.includes(pid),
  mayPick = () => leads() || helps() || !!g?.set.free,
  myTurn = () => !solo && g?.set.pick === 2 && g.tp === pid,
  mayGame = () => mayPick() || myTurn(), // may choose what to play next
  nameOf = id => everybody().find(p => p.id === id)?.n || String(away().find(p => p.pid === id)?.nick || '').slice(0, 12),
  bossName = () => nameOf(g?.boss) || 'the host',
  markOf = id => (id === pid ? Shelf.did : net.peers().find(p => p.pid === id)?.did),
  letIn = id =>
    !g?.out?.includes(id) && !g?.out?.includes(markOf(id) || '-') && (!g?.lock || g.lock.includes(id) || g.lock.includes(markOf(id) || '-')),
  mutedByHost = id => !!g?.mu && (g.mu.includes(id) || g.mu.includes(markOf(id) || '-')),
  silent = id => muted.has(id) || mutedByHost(id),
  isIdle = p => !solo && !!p && !p.b && !!saysOf(p.id).idl;
const SHARED = ['set', 'start', 'room', 'pick', 'map', 'go', 'next'],
  RUN = ['lead', 'kick', 'lock', 'end', 'co', 'back', 'nite', 'tally', 'shuffle', 'zero', 'let', 'house', 'mute', 'front', 'trade', 'mini'],
  ROOM = ['free', 'chat', 'swear', 'pick', 'go', 'rot', 'cam', 'lab'], // settings that are the host's alone
  PICKS = ['game', 'mtn', 'bm', 'bmap']; // what somebody whose turn it is may choose
let queued = [];
function rule(k, d) {
  // what only the leader can do
  if (g.ph === 'slide' && k !== 'end') {
    queued.push([k, d]);
    return;
  } // nobody's slide gets interrupted
  if (k === 'lead' && d !== g.boss && away().some(p => p.pid === d) && letIn(d) && awake(d)) push({ boss: d, was: undefined });
  if (k === 'lock')
    slip({
      kn: d === 1 ? 1 : undefined,
      lock: d
        ? g.lock || [
            pid,
            Shelf.did,
            ...away()
              .filter(p => letIn(p.pid))
              .flatMap(p => [p.pid, p.did || p.pid]),
          ]
        : undefined,
    });
  if (k === 'let' && typeof d === 'string' && g.lock && !g.lock.includes(d)) slip({ lock: [...g.lock, d, markOf(d) || d].slice(-60) });
  if (k === 'house' && d && typeof d === 'object')
    slip({ set: clean({ ...g.set, ...Object.fromEntries(ROOM.filter(x => x in d).map(x => [x, d[x]])) }) });
  if (k === 'mini' && g.ph === 'lobby' && !g.cd && !g.vo) {
    const L = everybody()
      .filter(p => !p.sit && (p.b || !asleep(p)))
      .map(p => p.id);
    if (d === 'king' && L.length < 2) hail('That takes two. Add a bot or a friend');
    else push({ mg: d === 'king' ? { k: d, i: uid(4), L } : d === 'up' ? { k: d, i: uid(4), b: +keep(localStorage, 'lf-up') || 0 } : undefined });
  }
  if (k === 'mute' && typeof d === 'string' && d !== g.boss) {
    const M = g.mu || [],
      m = markOf(d);
    slip({ mu: M.includes(d) || M.includes(m || '-') ? M.filter(x => x !== d && x !== m) : [...M, d, ...(m ? [m] : [])].slice(-24) });
  }
  // (if it is this very phone that has to go, the leader's phone takes over the sums)
  if (k === 'kick' && typeof d === 'string') {
    if (d.startsWith('bot')) {
      if (g.ph === 'lobby') act('set', { bots: Math.max(0, g.set.bots - 1) }, g.boss);
    } else if (d !== g.boss) {
      push({
        co: g.co?.filter(x => x !== d),
        gone: [...(g.gone || []), { id: d, n: nameOf(d) || 'Player', did: markOf(d) }].slice(-8),
        out: [
          ...(g.out || []),
          d,
          ...net
            .peers()
            .filter(p => p.pid === d && p.did)
            .map(p => p.did),
          ...(d === pid ? [Shelf.did] : []),
        ].slice(-30),
        lock: g.lock?.filter(x => x !== d && x !== markOf(d)),
        ...(d === pid ? { host: g.boss } : {}),
      });
    }
  }
  if (k === 'end' && g.ph !== 'lobby') toRoom();
  if (k === 'co' && typeof d === 'string' && d !== g.boss)
    push({ co: g.co?.includes(d) ? g.co.filter(x => x !== d) : [...(g.co || []), d].slice(-5) });
  if (k === 'back') {
    const w = g.gone?.find(p => p.id === d);
    if (w)
      push({
        gone: g.gone.filter(p => p !== w),
        out: (g.out || []).filter(x => x !== w.id && x !== w.did),
        lock: g.lock && [...g.lock, w.id, w.did || w.id],
      });
  }
  if (k === 'zero') push({ tw: {}, pl: g.pl.map(p => ({ ...p, w: 0 })), bench: g.bench?.map(p => ({ ...p, w: 0 })) });
  if (g.ph !== 'lobby') return;
  if (k === 'front' || k === 'trade') {
    // the host sorts out the queue: somebody to the front of it, or a straight swap between a seat and the bench
    const L = [...(g.line || [])];
    if (k === 'front') {
      const first = L.indexOf(g.bench?.find(p => !p.sit)?.id),
        at = L.indexOf(d);
      if (first < 0 || at < 0) return;
      L.splice(at, 1);
      L.splice(first, 0, d);
    } else {
      const [i, j] = [L.indexOf(d?.[0]), L.indexOf(d?.[1])];
      if (i < 0 || j < 0) return;
      [L[i], L[j]] = [L[j], L[i]];
    }
    g = { ...g, line: L };
    push(seats());
  }
  if (k === 'nite' && g.nite && d && !Array.isArray(d)) {
    // changing the list while the night is on. Games already played stay as they are.
    const N = g.nite,
      L = [...N.L],
      at = d.at | 0;
    if (d.op === 'skip') return push(nextGame(N.pts, N.n));
    if (d.op === 'add' && GAMES[d.i] && inRoom(d.i) && L.length < 12) L.push(d.i);
    if (at >= N.i && at < L.length) {
      if (d.op === 'del') L.splice(at, 1);
      if (d.op === 'up' && at > N.i) [L[at - 1], L[at]] = [L[at], L[at - 1]];
    }
    if (L.length <= N.i) return push(nextGame(N.pts, N.n));
    return push({ nite: { ...N, L }, set: { ...g.set, game: L[N.i] } });
  }
  if (k === 'nite' && d === 'triple') {
    // the Triple: all three games of v1, short enough for one sitting. tri keeps the room's own lengths, to put back afterward
    const s = g.set;
    return push({
      nite: { L: [...Access.TRI], i: 0, pts: {}, n: {}, tri: { win: s.win, cup: s.cup, len: s.len } },
      set: { ...s, game: Access.TRI[0], win: Math.min(s.win, 2), cup: Math.min(s.cup, 2), len: Math.min(s.len, 1) },
      crown: undefined,
    });
  }
  if (k === 'nite') {
    const back = !Array.isArray(d) && g.nite?.tri;
    if (back) g = { ...g, set: { ...g.set, ...back } };
    const L = Array.isArray(d) ? d.filter(i => Number.isInteger(i) && GAMES[i] && inRoom(i)).slice(0, 10) : [];
    push(L.length ? { nite: { L, i: 0, pts: {}, n: {} }, set: { ...g.set, game: L[0] }, crown: undefined } : { nite: undefined });
  }
  if (k === 'shuffle') {
    const L = g.pl.filter(p => !p.b).map(p => p.id);
    for (let i = L.length; i-- > 1;) {
      const j = (Math.random() * (i + 1)) | 0;
      [L[i], L[j]] = [L[j], L[i]];
    }
    g = { ...g, sd: Object.fromEntries(L.map((id, i) => [id, i % 2])) };
    push(seats());
  }
  if (k === 'tally' && d && typeof d === 'object') {
    // Snowbrawl is over and everybody is on the way back: { player: matches won }
    if (d._ && g.tl === d._) return; // counted already
    const T = {};
    for (const id in d) if (Number.isFinite(+d[id])) T[id] = Math.min(20, Math.max(0, +d[id]));
    const tw = { ...g.tw };
    for (const id in T) tw[id] = (tw[id] || 0) + T[id];
    g = { ...g, tw, tl: typeof d._ === 'string' ? d._.slice(0, 5) : g.tl };
    const order = [...(bigBrawl() ? everybody() : g.pl)].filter(p => !p.sit).sort((a, b) => (T[b.id] || 0) - (T[a.id] || 0));
    if (Object.keys(T).length) {
      finished(order, p => (T[p.id] ? 5 : 1));
      const L = g.line || [];
      if (!bigBrawl())
        swap(
          L.slice(0, 6),
          L.slice(6).filter(id => awake(id) && letIn(id) && !saysOf(id).sit),
        );
    }
    push(seats());
  }
}
// ---- after a game: points for the night, whose turn it is to pick, and who swaps in ------------------------
function finished(order, worth) {
  if (g.nite) {
    const pts = { ...g.nite.pts },
      n = { ...g.nite.n };
    order.forEach((p, at) => {
      if (p.b) return;
      pts[p.id] = (pts[p.id] || 0) + worth(p, at);
      n[p.id] = [p.n, p.c];
    });
    g = { ...g, ...nextGame(pts, n) };
  }
  if (g.set.pick === 2) g = { ...g, tp: nextPicker() };
}
// On to the next game of the night, or the crowning if that was the last one.
function nextGame(pts, n) {
  const { L, i, tri } = g.nite;
  if (i + 1 < L.length) return { nite: { L, i: i + 1, pts, n, tri }, set: { ...g.set, game: L[i + 1] } };
  const best = Math.max(...Object.values(pts), 0),
    who = best ? Object.keys(pts).filter(id => pts[id] === best) : [];
  return { nite: undefined, ...(tri ? { set: { ...g.set, ...tri } } : {}), crown: who.length ? { k: uid(5), who, n: who.map(id => n[id][0]), c: n[who[0]][1], pts: best } : undefined };
}
function nextPicker() {
  const L = everybody().filter(p => !p.b && awake(p.id)),
    i = L.findIndex(p => p.id === g.tp);
  return L.length ? L[(i + 1) % L.length].id : undefined;
}
function wrap() {
  if (g.ph !== 'over') return;
  const top = tm(g.W),
    order = g.pl.map((p, o) => ({ ...p, o })).sort((a, b) => (tm(b.o) === top) - (tm(a.o) === top) || b.s - a.s || b.k - a.k);
  finished(order, (p, at) => (g.set.team && !g.set.game ? (tm(p.o) === top ? 5 : 1) : [5, 3, 2, 1, 1, 1][at]));
  swap(
    g.pl.filter(p => !p.b).map(p => p.id),
    watching()
      .filter(p => !p.sit && !left(p.id)) // a phone that went quiet for a moment keeps its place in line
      .map(p => p.id),
  );
}
// Whoever has played the most games in a row makes way for those who are waiting.
function swap(men, wait) {
  if (solo || !g.set.rot) return;
  const st = { ...g.st };
  men.forEach(id => (st[id] = (st[id] || 0) + 1));
  const n = Math.max(0, Math.min(6, wait.length - (6 - men.length))),
    away1 = id => +!!saysOf(id).idl, // whoever has wandered off goes first
    off = [...men].sort((a, b) => away1(b) - away1(a) || st[b] - st[a] || men.indexOf(a) - men.indexOf(b)).slice(0, n);
  off.forEach(id => (st[id] = 0));
  g = { ...g, st, line: [...men.filter(id => !off.includes(id)), ...wait, ...off] };
}
// Everybody in the room who is not in this game.
const watching = () => {
  if (!g || solo) return [];
  const L = g.line || [],
    taken = g.pl.map(p => p.n.toLowerCase().replace(/\s/g, ''));
  return [{ pid, nick: nick(), sit: mineSays.sit, fit }, ...away()]
    .filter(p => letIn(p.pid) && absent(p.pid) < 180000 && !g.pl.some(q => q.id === p.pid && !q.b))
    .map(p => g.bench?.find(q => q.id === p.pid) || { id: p.pid, n: lone(p.nick, taken), c: p.fit?.c, sit: p.sit ? 1 : 0 })
    .sort((a, b) => (L.indexOf(a.id) + 1 || 99) - (L.indexOf(b.id) + 1 || 99));
};
function chair() {
  // the phone running things makes sure somebody is in charge
  if (g.ph === 'slide') return false;
  if (queued.length) {
    const L = queued;
    queued = [];
    L.forEach(x => rule(...x));
    return true;
  }
  if (!g.boss) {
    push({ boss: g.host });
    return true;
  }
  if (g.was && g.was !== g.boss && absent(g.was) < 1500 && everybody().some(p => p.id === g.was && !p.b)) {
    push({ boss: g.was, was: undefined });
    return true;
  }
  if (absent(g.boss) > (g.ph === 'lobby' ? 25000 : 45000)) {
    const n = [...(g.co ? everybody().filter(p => g.co.includes(p.id)) : []), ...everybody()].find(p => !p.b && p.id !== g.boss && awake(p.id));
    if (n) {
      push({ boss: n.id, was: g.was || g.boss });
      return true;
    }
  }
  return false;
}
// The phone running the match carries out whatever is asked, once it has checked who is asking.
let asked1 = {},
  askedAt = 0;
function ask(k, d) {
  if (!g) return;
  if (k === 'set' && !isHost()) {
    d = asked1 = Date.now() - askedAt < 1500 ? { ...asked1, ...d } : d;
    askedAt = Date.now();
  } // two quick taps: the second must not wipe out the first
  if (isHost()) act(k, d, pid);
  else net.publish({ rq: { n: Date.now(), v: g.v, k, d } });
}
function act(k, d, from) {
  const top = solo || !g.boss || from === g.boss;
  if (RUN.includes(k)) {
    if (top || (k === 'tally' && from === g.was)) rule(k, d);
    return;
  }
  const co = top || !!g.set.free || !!g.co?.includes(from);
  if (k === 'side') {
    // which team somebody plays for: their own choice, or the host's
    if (g.ph === 'lobby' && d && (from === d.id || co) && (d.s === 0 || d.s === 1) && (g.sd?.[d.id] ?? -1) !== d.s) {
      g = { ...g, sd: { ...g.sd, [d.id]: d.s } };
      push(seats());
    }
    return;
  }
  if (!co) {
    if (k !== 'set' || g.set.pick !== 2 || g.tp !== from) return;
    d = Object.fromEntries(Object.entries(d || {}).filter(([x]) => PICKS.includes(x)));
  }
  if (k === 'set' && !top) d = { ...d, ...Object.fromEntries(ROOM.map(x => [x, g.set[x]])) };
  if (k === 'start' && g.ph === 'over' && g.nite) k = 'room'; // the playlist says what is next
  if (k === 'set' && g.ph === 'lobby') {
    const set = clean({ ...g.set, ...d });
    set.bots = Math.min(set.bots, RULES.maxPlayers - g.pl.filter(p => !p.b).length);
    push({ set, ...(set.pick === 2 && !g.tp ? { tp: g.boss } : {}) });
  }
  if (k === 'start' && g.ph === 'lobby' && !g.cd && g.pl.length < 2 && g.set.game !== 4) {
    // nobody to play yet: the same three bots join in, whatever the game
    push({ set: clean({ ...g.set, bots: 3 }) });
    push(seats());
  }
  if (k === 'start' && (g.ph === 'lobby' || g.ph === 'over')) {
    if (g.cd) {
      push({ cd: undefined }); // pressed again: stop the countdown
      hold = true;
    } else if (g.ph === 'lobby' && !solo && g.pl.filter(p => !p.b).length > 1) {
      if (g.set.go === 1 && !allReady()) return;
      if (g.set.pick === 1 && !g.nite && !g.vo) return push({ vo: { k: uid(4) }, mg: undefined });
      if (g.vo && !g.vo.n) {
        hold = true;
        return push({ vo: undefined }); // pressed again: no vote after all
      }
      if (g.vo) return;
      push({ cd: Date.now(), mg: undefined });
    } else startMatch();
  }
  if (k === 'room' && (g.ph === 'over' || (g.ph === 'round' && g.set.game >= 2))) toRoom();
  if (k === 'pick' && (g.ph === 'over' || g.ph === 'round') && g.set.game === 2 && d >= 0 && d <= LANDS.length && g.nx !== d) push({ nx: d }); // where to race next
  if (k === 'map' && g.ph === 'over' && !g.set.game && MAPS[d]) push({ set: { ...g.set, map: d, maps: 1 << d } });
  if (k === 'next' && GAMES[d] && inRoom(d) && !g.nite && (g.ph === 'over' || (g.ph === 'round' && g.set.game >= 2))) {
    toRoom();
    push({ set: { ...g.set, game: d } });
    setTimeout(() => g?.ph === 'lobby' && g.set.game === d && !g.cd && act('start', null, from), 1100); // the countdown can still be stopped
  }
  if (k === 'go' && g.ph === 'round' && g.set.game >= 2 && now() - doneAt > 2) onward();
}
function onward() {
  if (g.B && g.rd >= g.B.T) return finale();
  const pl = arrivals(g.pl);
  push({ pl, ...nextRound(g.rd + 1, pl.length) });
}
// Snowbrawl keeps its own tally on each phone while the room is over there. Whoever led the way hands it in once home.
let homeT = 0,
  tallyK = '',
  tallyAt = -9,
  tallyT = 0;
function comeHome() {
  if (!keep(sessionStorage, 'lf-bw') || !g || g.ph !== 'lobby') return;
  if (keep(sessionStorage, 'lf-led') === '1' || solo) {
    if (!solo && !leads() && g.was !== pid && now() - gAt < 8) return; // give the badge a moment to come back
    let T = {};
    try {
      T = JSON.parse(keep(sessionStorage, 'lf-bw') || '{}');
    } catch {}
    // With a full room walking in, a request is easily missed, or lands in a copy of the room that gives way to the one kept
    // by whoever stayed behind. So ask again until the room has had these for a while.
    if (tallyK && g.tl === tallyK) {
      tallyT ||= now();
      if (now() - tallyT > 12) tallyK = keep(sessionStorage, 'lf-bw', '') || '';
      return;
    }
    tallyT = 0;
    if (now() - tallyAt < 2.5) return;
    tallyAt = now();
    tallyK ||= uid(5);
    ask('tally', { ...T, _: tallyK });
  } else if ((homeT += 1) > 60) keep(sessionStorage, 'lf-bw', '');
}
function toRoom() {
  wrap();
  if (g.full) g = { ...g, set: { ...g.full, map: g.set.map, maps: g.set.maps }, full: undefined };
  push({
    vo: undefined,
    mg: undefined,
    nx: undefined,
    cd: undefined,
    ph: 'lobby',
    P: [],
    A: [],
    S: [],
    U: [],
    I: [],
    K: [],
    F: [],
    H: [],
    J: [],
    L: [],
    Z: null,
    C: null,
    X: null,
    B: undefined,
    M: null,
    w: null,
    wt: 0,
    rp: 0,
    ...seats(),
  });
}
// Sitting out, being ready and votes belong to the room they were said in.
function freshStart() {
  const none = { rdy: null, vt: null, sit: null, dip: null };
  Object.assign(mineSays, none);
  net.publish(none);
}
let typed = false; // somebody typed this code in, so a room that is not there is a mistake, not an invitation
function join(c, by) {
  audio();
  typed = !!by;
  empty = null;
  c = c.trim().toUpperCase();
  if (c.length !== 4) return say('Codes are four letters.', true);
  solo = false;
  code = c;
  g = null;
  knocked = false;
  aims = {};
  freshStart();
  joinAt = now();
  me();
  say('Opening room ' + c + '…');
  sync();
  home();
}
const invite = () => First.invited(location.hash)?.code || null;
// A link to a room nobody is in just now. The friend who sent it may only have put their phone down, so waiting there is offered too.
let empty = null,
  waitIn = false;
const setHash = c => {
  if (web)
    try {
      history.replaceState(null, '', c ? '#' + c : location.pathname);
    } catch {}
};
function leave(keepLink) {
  $('ppl').hidden = $('set').hidden = true;
  queued = [];
  code = null;
  g = null;
  solo = false;
  sim = null;
  joinAt = 0;
  knocked = false;
  clearStage();
  if (keepLink !== true) setHash(null);
  keep(sessionStorage, 'lf-g', '');
  freshStart();
  net.publish({ code: null, g: null, aim: null });
  show('home');
  home();
}
const say = (t, bad) => {
  const e = $('netmsg');
  e.textContent = t;
  e.hidden = !t;
  e.classList.toggle('bad', !!bad);
};
// On the front page: is anybody reachable? Without a connection, Play goes straight to bots.
const NOLINE = 'No connection. You can still play with bots.';
let downAt = 0,
  offline = false;
function reach() {
  const down = !net.up() || navigator.onLine === false;
  downAt = down ? downAt || now() : 0;
  const off = down && (navigator.onLine === false || now() - downAt > 9);
  if (off === offline) return;
  offline = off;
  if (off) say(NOLINE, true);
  else if ($('netmsg').textContent === NOLINE) say('');
  home();
}
// Did everybody who is playing say they are ready? (The host does not need to.)
const allReady = () => g.pl.filter(p => !p.b && !asleep(p) && !isIdle(p)).every(isReady);
let hold = false;
// Is this game open in this room, and may this phone choose it?
const inRoom = i => Access.allowed(i, g?.set.lab || 0),
  mayOpen = i => Access.allowed(i) && (inRoom(i) || leads());
// The room's pick when votes decide. A tie is settled by chance; no votes leaves it as it is.
function voted() {
  const n = GAMES.map((_, i) => !inRoom(i) ? 0 : everybody().filter(p => !p.b && saysOf(p.id).vt === i).length),
    top = Math.max(...n);
  return { n, w: top ? pick(n.map((v, i) => (v === top ? i : -1)).filter(i => i >= 0)) : g.set.game };
}
// Who plays and who waits. line is the order of the queue: the first six who want to play get the seats.
// No two people in a room go by the same name: the second Brandt becomes Brandt 2.
function lone(n, taken) {
  n =
    String(n)
      .normalize('NFKC')
      .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 12) || 'Player';
  const key = s => s.toLowerCase().replace(/\s/g, '');
  let m = n;
  for (let i = 2; taken.includes(key(m)); i++) m = n.slice(0, 11 - String(i).length) + ' ' + i;
  taken.push(key(m));
  return m;
}
function seats() {
  const all = present(),
    line = [...(g.line || g.pl.filter(p => !p.b).map(p => p.id)), ...all.map(p => p.id)].filter((id, i, L) => L.indexOf(id) === i).slice(-40),
    at = p => line.indexOf(p.id),
    says = p => !!saysOf(p.id).sit;
  all.sort((a, b) => at(a) - at(b));
  const taken = [];
  for (const p of [...all].sort((a, b) => (b.id === g.boss) - (a.id === g.boss))) p.n = lone(p.n, taken); // the host keeps their name
  let play = all.filter(p => !says(p));
  const wait = play.splice(RULES.maxPlayers),
    rest = [...wait, ...all.filter(says).map(p => ({ ...p, sit: 1 }))],
    spots = RULES.room - RULES.maxPlayers,
    him = rest.findIndex(p => p.id === g.boss);
  if (him >= spots) rest.splice(spots - 1, 0, ...rest.splice(him, 1)); // whoever is in charge never drops off the end of the list
  const bench = rest.slice(0, spots);
  if (g.set.team && !g.set.game) {
    // even seats are Frost and odd seats are Ember, so sides are a matter of who sits where
    const side = p => g.sd?.[p.id] ?? (g.pl.findIndex(q => q.id === p.id) + 2) % 2,
      A = play.filter(p => side(p) === 0),
      B = play.filter(p => side(p) === 1),
      total = Math.min(RULES.maxPlayers, play.length + g.set.bots),
      a = Math.ceil(total / 2),
      b = total - a;
    while (A.length > a) B.push(A.pop());
    while (B.length > b) A.push(B.pop());
    const mix = [];
    for (let i = 0; i < total; i++) mix.push((i % 2 ? B : A).shift() || null);
    play = mix;
  } else for (let i = 0; i < g.set.bots && play.length < RULES.maxPlayers; i++) play.push(null);
  let n = 0;
  const card = p => ({
      id: p.id,
      n: p.n,
      h: p.h,
      p: p.p,
      x: p.x,
      e: p.e,
      sh: p.sh,
      c: p.c,
      f: p.f,
      s: 0,
      k: 0,
      w: g.tw?.[p.id] || 0,
      ...(p.sit ? { sit: 1 } : {}),
    }),
    L = dyed([...play.map(p => (p ? card(p) : robot(n++))), ...bench.map(card)]);
  return { pl: L.slice(0, play.length), bench: L.slice(play.length), line };
}
const robot = i => ({
  id: 'bot' + i,
  n: ['Pebble', 'Biscuit', 'Admiral', 'Squid', 'Waffles'][i],
  h: ['santa', 'prop', 'top', 'wizard', 'viking'][i],
  x: ['none', 'none', 'none', 'none', 'cape'][i],
  e: ['none', 'shades', 'none', 'none', 'none'][i],
  p: ['stripe', 'dots', 'solid', 'check', 'stripe'][i],
  b: 1,
  s: 0,
  k: 0,
  w: g.tw?.['bot' + i] || 0,
});
// Everyone who is here, oldest first.
function present() {
  const ps = [
    { id: pid, n: nick(), t: born, h: fit.h, p: fit.p, x: fit.x, e: fit.e, sh: okShoe(fit.sh), c: fit.c, f: fit.f ? 1 : 0 },
    ...(solo
      ? []
      : away()
          .filter(p => letIn(p.pid) && (awake(p.pid) || (absent(p.pid) < 180000 && everybody().some(q => q.id === p.pid && !q.b))))
          .map(p => ({
            id: p.pid,
            n: String(p.nick).slice(0, 12),
            t: +p.born || 0,
            h: okHat(p.fit?.h),
            p: okScarf(p.fit?.p),
            x: okGear(p.fit?.x),
            e: okFace(newLook(p.fit)?.e),
            sh: okShoe(p.fit?.sh),
            c: p.fit?.c,
            f: p.fit?.f ? 1 : 0,
          }))),
  ];
  for (const q of ps.filter(p => absent(p.id) > 2000))
    if (ps.some(p => p !== q && awake(p.id) && sameHand(q.id, p.id, q.n !== 'Player' && p.n === q.n))) ps.splice(ps.indexOf(q), 1);
  return ps.sort((a, b) => a.t - b.t);
}
function valid(s) {
  return (
    s &&
    typeof s === 'object' &&
    Number.isFinite(s.v) &&
    Array.isArray(s.pl) &&
    s.pl.length <= 6 &&
    (s.bench === undefined || (Array.isArray(s.bench) && s.bench.length <= RULES.room - RULES.maxPlayers)) &&
    (s.nite === undefined || (Array.isArray(s.nite?.L) && typeof s.nite.pts === 'object')) &&
    Array.isArray(s.P) &&
    s.P.length <= 24 &&
    s.set &&
    MAPS[s.set.map] &&
    Array.isArray(s.set.pw) &&
    ['I', 'K', 'H', 'F', 'U', 'J', 'L'].every(k => s[k] === undefined || (Array.isArray(s[k]) && s[k].length <= 30)) &&
    ['lobby', 'aim', 'slide', 'card', 'race', 'party', 'board', 'round', 'over'].includes(s.ph) &&
    (s.ph !== 'board' || (Array.isArray(s.B?.P) && s.B.P.length >= s.pl.length)) &&
    ((s.ph !== 'party' && s.set.game !== 3) || s.ph === 'lobby' || (Number.isFinite(s.X?.seed) && !!Mini.MINIS[s.X.k])) &&
    (s.ph !== 'race' || (Number.isFinite(s.X?.seed) && LENGTHS[s.X.len] > 0 && !!LANDS[s.X.land])) &&
    (!s.C
      ? s.ph !== 'card'
      : Array.isArray(s.C.h) && s.C.h.length === s.pl.length && Array.isArray(s.C.d) && Array.isArray(s.C.p) && s.C.p.length > 0 && !!s.C.h[s.C.t])
  );
}
// Launches must feel instant. The slide plays out the same on every phone, so as soon as a phone hears the
// launch (its own, or straight from the launcher) it starts the slide without waiting to hear from the host.
let guess = false;
const using = () =>
  Object.keys(use)
    .map(Number)
    .sort((a, b) => a - b);
function foresee() {
  if (pend || !g || solo || isHost()) return;
  if (g.ph === 'card') {
    const p = g.pl[g.C.t],
      x = p.b || p.id === pid ? null : away().find(q => q.pid === p.id),
      m = moveOf(x),
      N = m && play(g.C, m);
    if (N && N.w === undefined) predict(N);
    return;
  }
  if (g.ph !== 'aim') return;
  if (!turnly()) {
    if (!locked && mine() >= 0) return;
    const bots = g.pl.some(p => p.b) ? away().find(p => p.pid === g.host)?.bp : {},
      { acts, all } = choices();
    if (!all || !bots || (g.pl.some(p => p.b) && bots.k !== key())) return;
    const prev = g;
    g = { ...g, ...resolve(acts, bots), v: g.v + 1 };
    guess = true;
    enter(prev);
    return;
  }
  if (g.pl[g.act].b) return;
  const o = g.act,
    me = o === mine(),
    x = me ? { k: key(), a: aims, l: locked, u: using() } : away().find(q => q.pid === g.pl[o].id)?.aim;
  if (!x?.l || x.k !== key()) return;
  const m = launch(o, x.a, Array.isArray(x.u) ? x.u : []);
  if (!m) return;
  const prev = g;
  g = { ...g, ...m, v: g.v + 1 };
  guess = true;
  enter(prev);
}
function sync() {
  // called whenever any phone's state changes
  if (!code || solo) {
    home();
    return;
  }
  if (pend) return;
  let best = null;
  for (const p of away())
    if (valid(p.g) && (g || p.g.ph === 'lobby' || net.age(p.pid) < 12000) && (!best || p.g.v > best.v || (p.g.v === best.v && p.g.host < best.host)))
      best = p.g;
  if (guess && best?.v === g.v && best.host === g.host) {
    // we already started this slide ourselves: carry on if the host agrees
    guess = false;
    const same = s => JSON.stringify([s.ph, s.A, s.S, s.U, s.C]);
    if (same(best) === same(g)) {
      g = best;
      return;
    }
    const prev = g;
    g = best;
    enter(prev);
    return;
  }
  if (best && (!g || best.v > g.v || (best.v === g.v && best.host < g.host))) {
    const prev = g;
    guess = false;
    g = best;
    joinAt = 0;
    net.publish({ g: null });
    enter(prev);
  }
}

// ---- the host's side: rules and turns ------------------------------------------
// Snowbrawl lives on its own page. Starting it sends every phone in the room over there together, to a room with the same
// code, and this room waits in its lobby for them to come back. go is when it was started; went is the last one this phone followed.
addEventListener('pageshow', e => {
  if (e.persisted) location.reload();
});
const went = () => +(keep(sessionStorage, 'lf-went') || 0);
function hop(first) {
  keep(sessionStorage, 'lf-went', String(g.go || 1));
  if (!solo && !inBrawl()) return; // those on the bench have the ice to themselves for a while
  keep(sessionStorage, 'lf-led', leads() ? '1' : '');
  keep(sessionStorage, 'lf-hang', JSON.stringify(myPos || []));
  save();
  const how = `m=${g.set.bm}&p=${g.set.bmap}&u=${+!!g.set.gore}&s=${g.set.lvl}&d=${g.set.bpr}&vw=${g.set.cam}&hp=${g.set.bhp}&j=${encodeURIComponent(g.jk || '')}`,
    to = solo
      ? `brawl.html?${how}&go=1${g.full ? '&ft=1' : ''}`
      : `brawl.html?room=${leads() ? 'host' : 'guest'}&n=${brawlers().filter(p => !asleep(p)).length}&c=${mutedByHost(pid) ? 0 : g.set.chat}&${how}#${code}`;
  $('bStart').disabled = true;
  $('bStart').textContent = 'Off to Snowbrawl…';
  setTimeout(
    () => {
      location.href = to;
    },
    solo ? 0 : first ? 900 : 100,
  );
}
// The Flipper Games and Hide and Seek have room for twelve. The other Snowbrawl modes take the six who are playing.
const bigBrawl = () => g.set.bm === 0 || g.set.bm === 4,
  brawlers = () => (bigBrawl() ? everybody().filter(p => !p.sit && !p.b).slice(0, 12) : g.pl.filter(p => !p.b)),
  inBrawl = () => brawlers().some(p => p.id === pid);
const called = prev =>
  !solo &&
  !isHost() &&
  Number.isFinite(g.go) &&
  g.go > went() &&
  (prev ? prev.go !== g.go : absent(g.host) > 6000 && Math.abs(Date.now() - g.go) < 12e5); // somebody new follows along only while the others are still over there
// The vote before a game. Fifteen seconds, or until everybody has chosen; then a moment to enjoy the result.
const VOTE = 15;
let voteK = '',
  voteAt = 0;
function voteTick() {
  if (voteK !== g.vo.k + !!g.vo.n) return;
  const el = now() - voteAt;
  if (g.vo.n) return el > 2.8 && push({ vo: undefined, set: { ...g.set, game: g.vo.w }, cd: Date.now() });
  const who = everybody().filter(p => !p.b && !asleep(p) && !isIdle(p));
  if (el > VOTE || (el > 2.5 && who.every(p => Number.isInteger(saysOf(p.id).vt)))) push({ vo: { ...g.vo, ...voted() } });
}
$('votL').append(
  ...GAMES.map((n, i) => {
    const b = document.createElement('button');
    b.append(document.createElement('i'), Object.assign(document.createElement('span'), { textContent: n }), document.createElement('b'));
    b.onclick = () => {
      if (!g?.vo || g.vo.n) return;
      snd.pick();
      Shelf.buzz(15);
      declare({ vt: i });
    };
    return b;
  }),
);
$('votX').onclick = () => ask('start');
function votePanel() {
  const v = g?.ph === 'lobby' && !solo ? g.vo : null;
  $('vot').hidden = !v;
  if (!v) return (voteK = '');
  if (voteK !== v.k + !!v.n) {
    voteK = v.k + !!v.n;
    voteAt = now();
    for (const o of document.querySelectorAll('.ov')) o.hidden = true;
    $('ppl').hidden = true;
    v.n ? (snd.win(), Shelf.buzz([40, 40, 90])) : snd.go();
    const r = $('votB').firstElementChild;
    r.getAnimations().forEach(a => a.cancel());
    if (!v.n) r.animate([{ width: '100%' }, { width: 0 }], { duration: VOTE * 1000, fill: 'forwards' });
    if (v.n && !calmly) confetti(0, 0, 60);
  }
  const n = v.n || voted().n,
    top = Math.max(1, ...n);
  $('votT').textContent = v.n ? `${GAMES[v.w]} it is!` : 'What shall we play?';
  $('votB').style.visibility = v.n ? 'hidden' : '';
  $('votX').hidden = !mayPick() || !!v.n;
  [...$('votL').children].forEach((b, i) => {
    b.hidden = !(inRoom(i) && Access.allowed(i)) && i !== v.w; // friends in a Labs room still only choose from their own games
    b.className = v.n ? (i === v.w ? 'win' : 'lost') : mineSays.vt === i ? 'on' : '';
    b.setAttribute('aria-pressed', mineSays.vt === i);
    b.children[0].style.width = (n[i] / top) * 100 + '%';
    b.children[2].textContent = n[i] || '';
  });
}
// ---- lobby mini games: the host's phone keeps score -----------------------------------------------
// g.mg = { k, i, L: who is in it, b: best so far, r: go number, n: the last count }
let mgAt = 0,
  mgK = '',
  upN = 0,
  upAt = 0,
  dropAt = 0;
const gone1 = new Set(),
  mgOut = id => gone1.has(id) || !!g.mg?.X?.includes(id) || saysOf(id).dip === g.mg?.i;
function miniTick() {
  const m = g.mg;
  if (mgK !== m.i + (m.r || 0)) return;
  if (m.k === 'up') {
    if (dropAt && now() - dropAt > 2) {
      dropAt = 0;
      const b = Math.max(m.b || 0, upN);
      if (upN > (m.b || 0)) keep(localStorage, 'lf-up', String(upN));
      push({ mg: { ...m, r: (m.r || 0) + 1, n: upN, b } });
    }
    return;
  }
  if (now() - mgAt < KING.calm) return;
  for (const id of m.L) {
    const p = everybody().find(q => q.id === id);
    if (!mgOut(id) && (!p || p.sit || (!p.b && asleep(p)))) gone1.add(id);
  }
  const left = m.L.filter(id => !mgOut(id));
  if (left.length > 1) {
    kingLast = left;
    if (gone1.size > (m.X?.length || 0)) push({ mg: { ...m, X: [...gone1] } }); // bots cannot say so themselves
    return;
  }
  const id = left[0] || kingLast[0],
    p = everybody().find(q => q.id === id);
  push({ mg: undefined, mw: p && { k: uid(4), id, n: p.n, c: p.c } });
}
let kingLast = [],
  mwSeen = null;
ears.up = () => {
  if (now() - upAt < 0.3) return;
  upAt = now();
  upN++;
  miniStrip();
};
ears.drop = () => (dropAt = now());
const dipped = id => {
  if (id !== pid) return gone1.add(id);
  if (mineSays.dip === g.mg?.i) return;
  declare({ dip: g.mg.i });
  snd.squeak(2);
  hail('You’re out!');
};
function miniStrip() {
  const m = g?.ph === 'lobby' ? g.mg : null;
  $('mgS').hidden = !m;
  if (!m) return;
  $('mgX').hidden = !leads();
  if (m.k === 'up')
    $('mgT').replaceChildren(
      `Keep it up: ${upN}`,
      Object.assign(document.createElement('small'), {
        textContent: `${m.r ? `Last go ${m.n}. ` : ''}Best ${Math.max(m.b || 0, upN)}. Run to the yellow ring`,
      }),
    );
  else {
    const L = m.L.filter(id => !mgOut(id));
    $('mgT').replaceChildren(
      `King of the ice: ${L.length} left`,
      Object.assign(document.createElement('small'), {
        textContent: !m.L.includes(pid)
          ? 'You’re in the next one'
          : L.includes(pid)
            ? 'Tap someone to shove. Stay off the red'
            : 'You’re out. Enjoy the show',
      }),
    );
  }
}
// Every phone, whenever the room changes.
function miniSync() {
  const m = g?.ph === 'lobby' ? g.mg : null,
    k = m ? m.i + (m.r || 0) : '';
  if (k !== mgK) {
    const same = m && mgK.startsWith(m.i);
    mgK = k;
    mgAt = now();
    upN = 0;
    dropAt = 0;
    if (!same) gone1.clear();
    kingLast = m?.L || [];
    if (m) {
      if (same) serveBall();
      else {
        for (const o of document.querySelectorAll('.ov')) o.hidden = true;
        $('pok').hidden = true;
        chase = null;
        snd.arrive();
        hail(m.k === 'king' ? 'King of the ice! Last one dry wins' : 'Keep the ball off the ice!');
      }
      if (same && m.n >= 5 && m.n === m.b) hail(`New best: ${m.n}!`);
    }
  }
  mini(m && { k: m.k, i: m.i, L: m.L || [], t: now() - mgAt });
  miniStrip();
  if (g?.ph === 'lobby' && mwSeen !== (g.mw?.k || '')) {
    if (mwSeen !== null && g.mw) {
      champ('the ice', { ...g.mw, you: g.mw.id === pid });
      setTimeout(() => ($('champ').hidden = true), 3200);
      snd.arrive();
      if (g.mw.id === pid) hail(earn(everybody().filter(p => !p.b).length > 1 ? 15 : 3));
    }
    mwSeen = g.mw?.k || '';
  }
}
// A first game against the bots is a gentle one (EASY in js/first.js). g.full keeps the real settings, which come back after it.
function ease() {
  if (g.full) g = { ...g, set: { ...g.full, map: g.set.map, maps: g.set.maps }, full: undefined };
  const k = First.KEYS[g.set.game],
    E = First.EASY[k];
  Clip.reset();
  g.lg = undefined;
  if (!solo) {
    if (!g.set.game && (First.first('slide') || away().some(p => p.nw && g.pl.some(q => q.id === p.pid)))) g.lg = 1;
    return;
  }
  if (!E || !First.first(k)) return;
  const set = { ...g.set };
  for (const x in E) if (set[x] === DEFAULTS[x]) set[x] = E[x];
  g = { ...g, full: g.set, set };
}
// How long this turn's aiming lasts: longer on the very first turn when somebody in the room has never played.
const newTurn = () => !!g.lg && !g.set.game && g.rd === 1 && g.T <= (turnly() ? g.pl.length : 1),
  aimTime = () => (newTurn() ? Math.max(First.FIRST_TURN, g.set.time) : g.set.time);
function startMatch() {
  g = { ...g, cd: undefined, vo: undefined, mg: undefined };
  ease();
  if (g.set.game === 4) {
    if (!solo) push({ go: Date.now(), jk: Comic.pack(away().map(p => p.jv)) });
    hop(true);
    if (g.full) g = { ...g, set: g.full, full: undefined };
    return;
  }
  if (g.ph === 'over') wrap();
  g = { ...g, ...seats() };
  if (g.pl.length < 2) return;
  push({
    id: uid(5),
    jk: Comic.pack(away().map(p => p.jv)),
    rd: 0,
    pl: g.pl.map(p => ({ ...p, s: 0, k: 0 })),
    ...(g.set.game ? nextRound(1, g.pl.length) : round(1)),
  });
}
const gust = () => {
  const a = Math.random() * 6.283;
  return [q3(Math.cos(a) * RULES.wind), q3(Math.sin(a) * RULES.wind)];
};
const powers = () => (g.set.pow ? POWERS.map((_, i) => i).filter(i => g.set.pw[i]) : []),
  pick = a => a[(Math.random() * a.length) | 0];
function spawn(I, P, K, R) {
  // drop a power-up somewhere clear, safely inside the next edge
  const on = powers(),
    map = MAPS[g.set.map];
  if (!on.length || I.length >= RULES.maxItems) return I;
  for (let n = 0; n < 40; n++) {
    const a = Math.random() * 6.283,
      r = Math.sqrt(Math.random()) * R * 0.8,
      x = q3(Math.cos(a) * r),
      z = q3(Math.sin(a) * r);
    if (!onIce({ ...map, hole: map.hole && map.hole + 0.6 }, R * 0.86, x, z)) continue;
    if (
      P.some(p => p[3] && Math.hypot(p[1] - x, p[2] - z) < 1.3) ||
      K.some(k => Math.hypot(k[0] - x, k[1] - z) < 1.3) ||
      I.some(i => Math.hypot(i[1] - x, i[2] - z) < 2) ||
      map.rocks.some(k => Math.hypot(k[0] * g.R0 - x, k[1] * g.R0 - z) < k[2] + 0.8)
    )
      continue;
    return [...I, [pick(on), x, z]];
  }
  return I;
}
function round(rd) {
  {
    const all = MAPS.map((_, i) => i).filter(i => (g.set.maps >> i) & 1),
      other = all.filter(i => rd === 1 || i !== g.set.map);
    g = { ...g, set: { ...g.set, map: pick(other.length ? other : all.length ? all : [g.set.map]) } };
  } // several maps: a different one each round
  const n = g.pl.length,
    R0 = q3((RULES.radius[n] * g.set.size) / 100),
    k = RULES.penguins[n],
    P = [],
    map = MAPS[g.set.map];
  for (let o = 0; o < n; o++) {
    const a = homeAngle(o, n),
      r = R0 * (n > 4 ? 0.7 : 0.62);
    for (let i = 0; i < k; i++) {
      const w = (i - (k - 1) / 2) * Math.min(1.6, R0 * 0.24);
      let x = Math.cos(a) * r - Math.sin(a) * w,
        z = Math.sin(a) * r + Math.cos(a) * w;
      for (let j = 0; j < 30 && !onIce(map, R0 * 0.93, x, z); j++) {
        x *= 0.96;
        z *= 0.96;
      }
      P.push([o, q3(x), q3(z), 1]);
    }
  }
  g = { ...g, R0, T: 1 };
  const L0 = [],
    on = powers(),
    H = P.map(() => -1),
    wt = g.set.wx === 3 ? pick([0, 1, 2]) : g.set.wx;
  if (on.length && g.set.give)
    for (let o = 0; o < n; o++) {
      const i = pick(P.map((_, i) => i).filter(i => P[i][0] === o)),
        k = pick(on);
      if (k === RING) L0.push(i);
      else H[i] = k;
    }
  let I = [];
  for (let i = 0; i < (n > 2 ? 3 : 2); i++) I = spawn(I, P, [], R0 * 0.9);
  return {
    set: g.set,
    M: null,
    I,
    H,
    K: [],
    F: [],
    U: [],
    J: [],
    L: L0,
    Z: Math.random() < 0.4 ? sealAt(R0) : null,
    rp: 0,
    wt,
    w: wt === 1 ? gust() : null,
    ph: 'aim',
    rd,
    T: 1,
    act: (rd - 1) % n,
    first: (rd - 1) % n,
    R0,
    R: R0,
    next: shrink(R0),
    P,
    A: [],
    S: [],
    W: -1,
  };
}
const homeAngle = (o, n) => Math.PI / 2 + (o / n) * 2 * Math.PI;
// The ice normally stops melting at its smallest size. A round that drags on past that goes to sudden death, and it all goes.
const lateAt = () => (g.set.melt ? 11 : 24) * (turnly() ? Math.max(2, g.pl.length) : 1);
const shrink = R => {
  const hole = MAPS[g.set.map].hole,
    to = Math.max(RULES.minRadius + hole, R * (1 - g.set.melt / 100));
  return q3(g.T > lateAt() ? Math.max(hole ? hole + 0.05 : 0.2, Math.min(to, R) - 0.32) : Math.min(R, to));
};
const clampAim = v => {
  let x = +v?.[0] || 0,
    z = +v?.[1] || 0;
  const m = Math.sqrt(x * x + z * z);
  if (!Number.isFinite(m)) return [0, 0];
  if (m > RULES.launch) {
    x *= RULES.launch / m;
    z *= RULES.launch / m;
  }
  return [q3(x), q3(z)];
};
// When this turn's aiming ends. Once everybody but one person has locked in, that person gets HURRY more seconds at most.
const HURRY = 6;
let lateK = '',
  lateT = 0;
function due() {
  const end = gAt + aimTime();
  if (g.ph !== 'aim' || turnly() || solo || newTurn()) return end;
  const men = g.pl.filter(p => !p.b && !asleep(p)),
    left = men.filter(p => !lockedIn(p));
  if (men.length < 2 || left.length !== 1) return ((lateK = ''), end);
  const k = key() + left[0].id;
  if (k !== lateK) {
    lateK = k;
    lateT = now();
  }
  return Math.min(end, lateT + HURRY);
}
// Say so when something is wrong with the connection, instead of leaving people guessing.
let quiet = 0;
function signal() {
  let m = '';
  if (!solo && code && web) {
    if (!net.up()) m = 'Reconnecting…';
    else if (g && g.ph !== 'lobby' && net.connected()) {
      const el = now() - gAt,
        p = g.ph === 'card' ? g.pl[g.C.t] : g.ph === 'aim' && (turnly() ? g.pl[g.act] : g.pl.find(asleep));
      if (p && asleep(p) && el < 10) m = `Giving ${p.n} ${Math.max(1, Math.ceil(8 - el))}s to come back…`;
    }
  }
  quiet = m ? quiet + 1 : 0;
  const d = $('sig'),
    on = quiet > 15;
  if (d.hidden === on) d.hidden = !on;
  if (on && d.textContent !== m) d.textContent = m;
}
function tick() {
  if (g && !solo && g.pl.filter(q => !q.b).length > 1) Count.mark('j');
  if (pend) return;
  signal();
  presence();
  counting();
  pings();
  hangTick();
  idling();
  door();
  after();
  lockWatch();
  if (!solo && g && document.hidden && g.pl.some(p => !p.b && p.id !== pid && awake(p.id))) return; // in the background: let someone else run things
  if (!g) {
    if (joinAt && net.connected() && now() - joinAt > 4) {
      if (!typed && !waitIn && code === invite() && code !== keep(localStorage, 'lf-room')) {
        if (now() - joinAt < 7) return;
        const was = code;
        leave(true);
        empty = was;
        home();
        return say(`Nobody is in room ${was} right now. It may have closed.`, true);
      }
      waitIn = false;
      if (!typed || code === keep(localStorage, 'lf-room')) return open(0);
      const was = code;
      leave();
      $('code').value = '';
      say(`No room called ${was}. Check the code, or tap Play to start your own.`, true);
      $('code').focus();
      return;
    }
    if (joinAt && now() - joinAt > 9) say('This phone can’t reach the game service. Check your connection or try cell data.', true);
    if (!joinAt && !$('home').hidden) reach();
    return;
  } // nobody there: open the room ourselves
  if (g.ph === 'lobby') comeHome();
  const el = now() - gAt;
  if (!isHost()) {
    // host vanished or stalled: the next player takes over
    const ps = away(),
      here = ps.map(p => p.pid).filter(awake),
      boss = ps.find(p => p.pid === g.host),
      off = !!boss?.off && absent(g.host) > 1500,
      gone = !boss || !valid(boss.g) || off || net.age(g.host) > 14000,
      stuck =
        ((g.ph === 'aim' || g.ph === 'card') && el > aimTime() + 9) ||
        (g.ph === 'slide' && el > 15) ||
        (g.ph === 'race' && el > 320) ||
        (g.ph === 'party' && el > 125) ||
        (g.ph === 'board' && el > 85) ||
        (g.ph === 'round' && el > (g.set.game >= 2 ? waitS() + 9 : 17));
    if (!gone && !stuck) {
      lostAt = 0;
      return;
    }
    lostAt ||= now();
    if (now() - lostAt < (off ? 0.4 : g.ph === 'lobby' ? 2 : 4) || !net.connected()) return;
    const heir = g.pl.find(p => !p.b && p.id !== g.host && (p.id === pid || here.includes(p.id))) || {
      id: [pid, ...here.filter(h => h !== g.host)].sort()[0],
    };
    if (heir.id === pid) {
      lostAt = 0;
      push({ host: pid });
    }
    return;
  }
  if (web && !solo && !net.connected()) return; // don't judge who is here until the first reply is in
  if (!solo)
    for (const p of away()) {
      const r = p.rq;
      if (r && r.n !== done[p.pid] && net.age(p.pid) < 12000) {
        done[p.pid] = r.n;
        if (r.v >= g.v - 3) {
          act(r.k, r.d, p.pid);
          return;
        }
      }
    }
  if (!solo && chair()) return;
  if (!solo && now() - wokeAt < 2.5) {
    gAt = now();
    return;
  } // just back from another app: hear from the others before carrying on
  if (g.ph === 'over' && el > OVER) return toRoom();
  if (g.ph === 'party') return partyEnd();
  if (g.ph === 'board') return boardHost(el);
  if (g.ph === 'card') return cardTurn(el);
  if (g.ph === 'race') return raceEnd();
  if (g.ph === 'round' && g.set.game) {
    if (g.set.game >= 2 ? now() - doneAt > waitS() : el > 4.8) onward();
    return;
  }
  if (g.ph === 'lobby') {
    if (g.set.pick === 2 && !(everybody().some(p => p.id === g.tp) && awake(g.tp))) return push({ tp: nextPicker() });
    if (g.set.go === 2 && !solo && !g.cd && !g.vo && el > 3 && g.pl.filter(p => !p.b).length > 1) {
      if (!allReady()) hold = false;
      else if (!hold) return act('start', undefined, g.boss);
    }
    if (g.vo) return voteTick();
    if (g.mg) miniTick();
    const why = cdWatch();
    if (why) return push({ cd: undefined, why: { k: uid(4), t: why } });
    if (g.cd && cdAt && now() - cdAt > 3.1) return startMatch();
    const r = seats();
    if (JSON.stringify([r.pl, r.bench]) !== JSON.stringify([g.pl, g.bench || []])) push(r);
  } else if (g.ph === 'aim') {
    if (turnly()) return hostTurn(el);
    const n = g.P.findIndex((p, i) => p[3] && g.pl[p[0]].b && !botPlans[i]);
    if (n >= 0) botPlans[n] = clampAim(botAim(g, n, [5, 16, 30][g.set.lvl]));
    else if (bp?.k !== key()) {
      bp = planBots();
      if (!solo && g.pl.some(p => p.b)) net.publish({ bp });
    }
    const { acts, all } = choices(true);
    if (bp?.k !== key() || (!all && now() < due() + (solo ? 0 : 0.9))) return;
    push(resolve(acts, bp));
  } else if (g.ph === 'slide') {
    if (!phaseEnd) phaseEnd = settled(g);
    if (el < phaseEnd) return;
    const s = run(g);
    const pl = minded(g.pl);
    s.events.forEach(e => {
      if (e.k === 'fall' && !e.b.ball && e.by >= 0 && tm(e.by) !== tm(e.b.o)) pl[e.by].k++;
    });
    let P = g.P.map((p, i) => [p[0], q3(s.B[i].x), q3(s.B[i].z), s.B[i].on ? 1 : 0]);
    const left = () => [...new Set(P.filter(p => p[3]).map(p => tm(p[0])))];
    let R = g.R,
      L = left();
    // power-ups used this turn: bumpers get left behind, stone lasts until that player's next go
    let K = g.K.map(k => [...k]),
      F = turnly() ? [...g.F] : [],
      J = [];
    for (const [i, k] of g.U || []) {
      if (k === BUMPER) K.push([g.P[i][1], g.P[i][2], RULES.bumperLasts]);
      if (k === STONE && turnly() && !F.includes(i)) F.push(i);
    }
    const more = {
      H: P.map((p, i) => (p[3] ? (s.H[i] ?? -1) : -1)),
      I: s.I,
      K,
      F: F.filter(i => P[i][3]),
      U: [],
      J,
      L: s.B.filter(b => !b.ball && b.ring && b.on).map(b => b.i),
      Z: g.Z && g.Z[2] === 0 ? null : g.Z,
      M: hunt(P),
      rp: s.events.some(e => e.k === 'fall' && !e.b.ball) ? 1 : 0,
    };
    if (turnly()) return L.length > 1 ? next(P, pl, more) : endRound(P, R, pl, L, more);
    if (L.length > 1) {
      R = shrink(g.R);
      [P, more.L] = breakIce(P, R, more.L);
      L = left();
      if (L.length < 2) more.rp = 0;
    }
    if (L.length > 1) {
      const ic = settle(more, P, R);
      return push(welcome({ ph: 'aim', T: g.T + 1, P, R, pl, A: [], S: [], next: shrink(R), ...more, ...ic, rp: 0 }));
    }
    endRound(P, R, pl, L, more);
  } else if (g.ph === 'round' && el > (!g.rp ? 3.8 : solo && !rep && repEnd > gAt ? repEnd - gAt + 2.8 : 10.4)) {
    g = { ...g, pl: welcome({ P: [], H: [], pl: g.pl }).pl };
    push({ pl: g.pl, ...round(g.rd + 1) });
  }
}
// How long this slide needs on screen: until everything has stopped, plus time to see whatever happened last, and no longer.
function settled(g) {
  const s = makeSim(g);
  let end = 0,
    stops = 0,
    close = 0;
  while (!s.done) {
    step(s);
    if (!close && teeter(s)) close = EXTRA;
    for (const e of s.events.splice(0)) {
      if (e.k === 'fall' && !e.b.ball) end = Math.max(end, s.t + (fateOf(g, e.b.i) ? FATE_T : 1.25 + hangOf(g, e.b.i)));
      if (e.k === 'save') end = Math.max(end, s.t + 0.8);
      if (e.k === 'maul') end = Math.max(end, s.t + (e.res === 'eaten' ? 2.4 : 1.1));
      if (e.k === 'hit' && e.f > BIG) stops++;
    }
  }
  return Math.max(end, s.t + 0.55) + Math.min(3, stops) * STOP + close + leadOf();
}
// What becomes of somebody who goes over the edge. Worked out from the match itself, so every phone, and the replay, agrees.
const BIG = 7.5,
  STOP = 0.07,
  fateKey = (g, i) => g.id + g.rd + '.' + g.T + '.' + i;
const fateOf = (g, i) => {
  if (!g?.set.gore || !chance('gore' + fateKey(g, i), [0, 0.4, 0.7, 1][g.set.gore])) return null;
  return FATES[roll('how' + fateKey(g, i), FATES.length)];
};
const hangOf = (g, i) => (fateOf(g, i) ? 0 : chance('hang' + fateKey(g, i), 0.5) ? 0.55 : 0); // now and then they don't notice there is nothing under them
// one player at a time: they launch one penguin, or one snowball if they are out
function usePower(A, i, k) {
  // returns the entry every phone replays
  const v = A[i];
  if (k !== SWAP) {
    boost(A, i, k);
    return [i, k];
  }
  const j = swapWith(i, v);
  A[i] = 0;
  return [i, k, j];
}
function swapWith(i, v) {
  // the rival nearest the arrow's tip
  const x = g.P[i][1] + (v[0] / RULES.launch) * 6,
    z = g.P[i][2] + (v[1] / RULES.launch) * 6;
  let j = -1,
    bd = 1e9;
  g.P.forEach((p, n) => {
    if (!p[3] || tm(p[0]) === tm(g.P[i][0])) return;
    const e = Math.hypot(p[1] - x, p[2] - z);
    if (e < bd) {
      bd = e;
      j = n;
    }
  });
  return j;
}
function breakIce(P, R, L = []) {
  // the edge falls away; a life ring pulls you back in
  const map = MAPS[g.set.map];
  L = [...L];
  P = P.map((p, i) => {
    if (!p[3] || onIce(map, R, p[1], p[2])) return p;
    if (!L.includes(i)) return [p[0], p[1], p[2], 0];
    L = L.filter(n => n !== i);
    let [, x, z] = p;
    for (let n = 0; n < 40 && !onIce(map, R * 0.93, x, z); n++) {
      x *= 0.96;
      z *= 0.96;
    }
    return [p[0], q3(x), q3(z), 1];
  });
  return [P, L];
}
function boost(A, i, k) {
  const f = k === SPEED ? RULES.speedBoost : k === STONE ? RULES.stoneSpeed : 1;
  A[i] = [q3(A[i][0] * f), q3(A[i][1] * f)];
}
// The seal: [x, z, turns until it bursts up]. Its warning ring always shows for at least one turn of aiming.
function sealAt(R, wait = turnly() ? 1 : 0) {
  if (!g.set.seal) return null;
  const map = MAPS[g.set.map];
  for (let n = 0; n < 40; n++) {
    const a = Math.random() * 6.283,
      r = Math.sqrt(Math.random()) * R * 0.66,
      x = q3(Math.cos(a) * r),
      z = q3(Math.sin(a) * r);
    if (
      onIce({ ...map, hole: map.hole && map.hole + 0.9 }, R * 0.85, x, z) &&
      !map.rocks.some(k => Math.hypot(k[0] * g.R0 - x, k[1] * g.R0 - z) < k[2] + 1)
    )
      return [x, z, wait];
  }
  return null;
}
// Ultra violence: now and then something hungry comes for a random penguin next turn. Never anybody's last one.
function hunt(P) {
  if (Math.random() >= GORE_ODDS[g.set.gore] * (turnly() ? 0.5 : 1)) return null;
  const n = {};
  P.forEach(p => {
    if (p[3]) n[p[0]] = (n[p[0]] || 0) + 1;
  });
  const c = P.map((p, i) => i).filter(i => P[i][3] && n[P[i][0]] > 1);
  return c.length ? [(Math.random() * BEASTS.length) | 0, pick(c), q3(1.35 + Math.random() * 0.5)] : null;
}
// Someone opened the link while a match is on: they take over a bot, or drift in on an ice raft at the start of the next turn.
function welcome(m) {
  let pl = m.pl || g.pl,
    P = m.P,
    H = [...m.H],
    J = [];
  if (!solo)
    for (const q of away()) {
      if (q.sit || !awake(q.pid) || !letIn(q.pid) || pl.some(p => p.id === q.pid)) continue;
      const who = {
        id: q.pid,
        n: lone(
          q.nick,
          pl.filter(p => p.n !== String(q.nick).slice(0, 12) || double(pl, q) < 0).map(p => p.n.toLowerCase().replace(/\s/g, '')),
        ),
        h: okHat(q.fit?.h),
        p: okScarf(q.fit?.p),
        x: okGear(q.fit?.x),
        e: okFace(newLook(q.fit)?.e),
        sh: okShoe(q.fit?.sh),
        c: spare(pl, q.fit?.c),
        f: q.fit?.f ? 1 : 0,
        w: g.tw?.[q.pid] || 0,
      };
      const d = double(pl, q);
      if (d >= 0) {
        pl = pl.map((p, i) => (i === d ? { ...p, ...who, c: p.c, w: p.w, b: 0 } : p));
        continue;
      }
      if (pl.length >= RULES.maxPlayers) {
        const b = pl.findIndex(p => p.b === 1);
        if (b >= 0) pl = pl.map((p, i) => (i === b ? { ...who, c: p.c, s: p.s, k: p.k } : p));
        continue;
      }
      const o = pl.length,
        up = P.filter(p => p[3]),
        n = up.length ? Math.max(1, Math.round(up.length / new Set(up.map(p => p[0])).size)) : 0;
      pl = [...pl, { ...who, s: 0, k: 0 }];
      P = [...P];
      for (let c = 0; c < n && P.length < 24; c++) {
        let best = null,
          bd = -1;
        const map = MAPS[g.set.map],
          R = m.next || g.R;
        for (let t = 0; t < 60; t++) {
          const a = Math.random() * 6.283,
            r = R * (0.6 + Math.random() * 0.22),
            x = q3(Math.cos(a) * r),
            z = q3(Math.sin(a) * r);
          if (
            !onIce({ ...map, hole: map.hole && map.hole + 0.7 }, R * 0.9, x, z) ||
            map.rocks.some(k => Math.hypot(k[0] * g.R0 - x, k[1] * g.R0 - z) < k[2] + 0.7) ||
            (m.I || []).some(b => Math.hypot(b[1] - x, b[2] - z) < 1.1) ||
            (m.K || []).some(b => Math.hypot(b[0] - x, b[1] - z) < 1.2)
          )
            continue;
          const d = Math.min(9, ...P.filter(p => p[3]).map(p => Math.hypot(p[1] - x, p[2] - z)));
          if (d > bd) {
            bd = d;
            best = [x, z];
          }
        }
        if (!best) break;
        J.push(P.length);
        P.push([o, ...best, 1]);
        H.push(-1);
      }
    }
  return { ...m, pl, P, H, J };
}
function settle(m, P, R) {
  // after the ice shrinks: age bumpers, lose what fell in, maybe add a power-up
  const map = MAPS[g.set.map],
    K = m.K.map(k => [k[0], k[1], k[2] - 1]).filter(k => k[2] > 0 && onIce(map, R * 0.95, k[0], k[1])),
    I = m.I.filter(i => onIce(map, R * 0.95, i[1], i[2]));
  let J = I;
  for (let n = 0; n < 2; n++) J = spawn(J, P, K, shrink(R));
  let Z = m.Z && onIce(map, R * 0.9, m.Z[0], m.Z[1]) ? m.Z : null;
  if (!Z && Math.random() < (turnly() ? 0.6 : 0.75)) Z = sealAt(R);
  return { K, I: J, Z, w: g.wt === 1 ? gust() : null };
}
let bp = null; // what the bots will do this turn, shared so every phone can start the slide together
function planBots() {
  const u = g.P.map((_, i) => i).filter(i => g.P[i][3] && g.pl[g.P[i][0]].b && g.H[i] >= 0 && Math.random() < 0.55),
    s = {};
  g.pl.forEach((p, o) => {
    if (!p.b) return;
    const own = g.P.map((q, i) => i).filter(i => g.P[i][0] === o && g.P[i][3]);
    if (own.length) return;
    const t = g.P.filter(q => q[3]),
      k = t[(Math.random() * t.length) | 0];
    if (!k) return;
    const [x, z] = ballHome(o),
      d = Math.hypot(k[1] - x, k[2] - z) || 1;
    s[o] = [q3(((k[1] - x) / d) * 9), q3(((k[2] - z) / d) * 9)];
  });
  return { k: key(), a: { ...botPlans }, u, s };
}
function choices(host) {
  // what every player has chosen, and whether they have all locked in
  const ps = away(),
    acts = {};
  let all = true;
  g.pl.forEach((p, o) => {
    if (p.b) return;
    if (p.id === pid) {
      acts[o] = { a: aims, u: using() };
      if (!locked) all = false;
      return;
    }
    const x = ps.find(q => q.pid === p.id);
    if (!x) {
      if (!host) all = false;
      return;
    }
    if (x.aim?.k === key()) acts[o] = { a: x.aim.a || {}, u: x.aim.u };
    if (host && absent(p.id) > 8000) return;
    if (x.aim?.k !== key() || !x.aim.l) all = false;
  });
  return { acts, all };
}
const STILL = [STONE, RING, GIANT, BLAST, GHOST]; // powers that also work on a penguin that isn't launching
function resolve(acts, bots) {
  const S = [],
    H = [...g.H],
    U = [],
    A = g.P.map((p, i) => (!p[3] ? 0 : clampAim(g.pl[p[0]].b ? bots.a?.[i] : acts[p[0]]?.a?.[i])));
  g.pl.forEach((p, o) => {
    if (!alive(o)) {
      let v = p.b ? bots.s?.[o] : acts[o]?.a?.s;
      if (!v) return;
      v = clampAim(v);
      if (!v[0] && !v[1]) return;
      const [x, z] = ballHome(o);
      S.push([o, q3(x), q3(z), v[0], v[1]]);
      return;
    }
    const u = p.b ? bots.u : acts[o]?.u;
    g.P.forEach((q, i) => {
      if (q[0] !== o || !q[3] || !(H[i] >= 0) || !Array.isArray(u) || !u.includes(i) || (!A[i][0] && !A[i][1] && !STILL.includes(H[i]))) return;
      U.push(usePower(A, i, H[i]));
      H[i] = -1;
    });
  });
  return { ph: 'slide', S, A, H, U };
}
function hostTurn(el) {
  const o = g.act,
    p = g.pl[o],
    out = !alive(o);
  let a = null,
    go = false,
    used = [];
  if (p.b) {
    if (el < 1.1) return;
    go = true;
    if (out) {
      const t = g.P.filter(q => q[3]),
        [x, z] = ballHome(o),
        k = t[(Math.random() * t.length) | 0],
        d = Math.hypot(k[1] - x, k[2] - z) || 1;
      a = { s: [((k[1] - x) / d) * 9, ((k[2] - z) / d) * 9] };
    } else {
      const own = g.P.map((q, i) => i).filter(i => g.P[i][0] === o && g.P[i][3]),
        i = own[(Math.random() * own.length) | 0];
      a = { [i]: botAim(g, i, [7, 22, 40][g.set.lvl], true) };
      used = Math.random() < 0.7 ? own : [];
    }
  } else if (p.id === pid) {
    a = aims;
    go = locked;
    used = using();
  } else {
    const x = away().find(q => q.pid === p.id);
    if (x?.aim?.k === key()) {
      a = x.aim.a;
      go = !!x.aim.l;
      used = Array.isArray(x.aim.u) ? x.aim.u : [];
    }
    if (!go && absent(p.id) > 2000 && el > 8) go = true;
  }
  if (!go && el < aimTime() + (solo ? 0 : 2.5)) return;
  const m = launch(o, a, used);
  if (m) return push(m);
  next(g.P, g.pl, { H: g.H, I: g.I, K: g.K, F: g.F, J: [], L: g.L, Z: g.Z, U: [] });
}
function launch(o, a, used) {
  // the slide that follows from one player's aim, or null if they passed
  const out = !alive(o),
    p = g.pl[o],
    i = out ? -1 : g.P.findIndex((q, j) => q[0] === o && q[3] && a?.[j]),
    v = clampAim(out ? a?.s : a?.[i]);
  if (!v[0] && !v[1]) return null;
  const [x, z] = ballHome(o),
    A = g.P.map((q, j) => (j === i ? v : 0)),
    H = [...g.H],
    U = [];
  if (!out && H[i] >= 0 && used.includes(i)) {
    const B = [...A],
      u = usePower(B, i, H[i]);
    if (!p.b || run({ ...g, A: B, S: [], U: [u] }).B[i].on) {
      A[i] = B[i];
      U.push(u);
      H[i] = -1;
    }
  }
  return { ph: 'slide', S: out ? [[o, q3(x), q3(z), v[0], v[1]]] : [], A, H, U };
}
function next(P, pl, m) {
  // pass the turn; the ice breaks once everyone has been
  const n = pl.length,
    act = (g.act + 1) % n,
    wrap = act === g.first;
  let R = g.R,
    ic = {};
  const F = m.F.filter(i => g.P[i][0] !== act);
  if (wrap) {
    R = shrink(g.R);
    [P, m.L] = breakIce(P, R, m.L);
    const L = [...new Set(P.filter(p => p[3]).map(p => tm(p[0])))];
    if (L.length < 2) return endRound(P, R, pl, L, { ...m, rp: 0 });
    ic = settle(m, P, R);
  }
  const Z0 = 'Z' in ic ? ic.Z : m.Z || (Math.random() < 0.25 ? sealAt(R, 2) : null),
    Z = Z0 && Z0[2] > 0 ? [Z0[0], Z0[1], Z0[2] - 1] : Z0;
  push(welcome({ ph: 'aim', T: g.T + 1, act, P, R, pl, A: [], S: [], next: shrink(R), ...m, F, ...ic, Z, rp: 0 }));
}
function endRound(P, R, pl, L, m) {
  const W = P.find(p => p[3])?.[0] ?? -1;
  pl = pl.map((p, o) => ({ ...p, s: p.s + (W >= 0 && tm(o) === tm(W) ? 1 : 0) }));
  const over = W >= 0 && pl[W].s >= g.set.win,
    tw = { ...g.tw };
  if (over)
    pl.forEach((p, o) => {
      if (tm(o) === tm(W)) p.w = tw[p.id] = (tw[p.id] || 0) + 1;
    });
  push({ ph: over ? 'over' : 'round', P, R, pl, W, tw, A: [], S: [], ...m, F: [], U: [] });
}
const ballHome = o => {
  const a = homeAngle(o, g.pl.length),
    r = g.R + 1.15;
  return [Math.cos(a) * r, Math.sin(a) * r];
};

// ---- every phone: show whatever phase the match is in ------------------------------
let pens = [],
  balls = [],
  rings = [],
  blobs = [],
  falls = [],
  stageKey = '',
  prevPos = [];
// Big words play again when the layer they sit on is shown again, so they are taken away with the game they belonged to.
const WORDS = ['land', 'warnR', 'count', 'pop', 'splat'];
let loudT = 0; // big words are up until then, and the small ones wait
function hushWords() {
  for (const id of WORDS) if ($(id)) $(id).className = '';
  $('feed').replaceChildren();
  loudT = 0;
}
for (const id of WORDS) $(id)?.addEventListener('animationend', e => e.target === $(id) && ($(id).className = ''));
function clearStage() {
  hushWords();
  endRafts();
  clearBeasts();
  closeRace();
  closeParty();
  closeBoard();
  $('bd').hidden = true;
  $('race').hidden = true;
  $('res').hidden = true;
  $('hud').classList.remove('res');
  resT.forEach(clearTimeout);
  resKey = '';
  table(false);
  hunted = null;
  $('hand').replaceChildren();
  $('hand').hidden = $('bDraw').hidden = true; // sit() brings them back for a game of cards
  $('slot').replaceChildren();
  $('suits').hidden = true;
  $('bFree').hidden = true;
  sim = null;
  pens.forEach(p => p.dispose());
  balls.forEach(b => deck.remove(b));
  rings.forEach(drop3);
  blobs.forEach(unblob);
  blobs = [];
  setItems([]);
  setBumpers([]);
  hideSeal();
  if (rep) Clip.stop();
  rep = null;
  bubbles.forEach(b => b.s.parent?.remove(b.s));
  bubbles = [];
  falls = [];
  pens = [];
  slow = view.slow = 1;
  view.track = null;
  $('hud').classList.remove('rep');
  balls = [];
  rings = [];
  stageKey = '';
  arrows.forEach(a => {
    a.visible = false;
    if (a.spot) a.spot.visible = a.no.visible = false;
  });
  marks.forEach(m => (m.visible = false));
  reels = 0;
  cards = '';
  trades = [];
  lead = 0;
  ballMesh && (ballMesh.visible = false);
  showWarn(0);
  showCracks(0);
}
const ringG = new T.RingGeometry(0.56, 0.66, 40).rotateX(-Math.PI / 2),
  ringM = COLORS.map(c => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false }));
const ringT = TEAMS.map(t => new T.MeshBasicMaterial({ color: t.c, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false }));
function stage() {
  clearStage();
  stageKey = g.id + g.rd;
  const n = g.pl.length;
  g.P.forEach(p => {
    const k = new Penguin(p[0], wears(g.pl[p[0]]));
    k.x = p[1];
    k.z = p[2];
    blobs.push(blob());
    k.yaw = Math.atan2(-p[1], -p[2]);
    k.dead = !p[3];
    if (k.dead) {
      k.floating = true;
      k.y = -0.86;
    }
    pens.push(k);
    const r = track3(stand(ringG, g.set.team ? ringT[p[0] % 2] : ringM[tint(p[0])], { order: 2 }));
    r.position.y = 0.02;
    r.visible = false;
    rings.push(r);
  });
  const i = mine();
  view.az = homeAngle(Math.max(0, i), n);
}
function pen(p) {
  const k = new Penguin(p[0], wears(g.pl[p[0]]));
  k.x = p[1];
  k.z = p[2];
  blobs.push(blob());
  k.yaw = Math.atan2(-p[1], -p[2]);
  pens.push(k);
  const r = track3(stand(ringG, g.set.team ? ringT[p[0] % 2] : ringM[tint(p[0])], { order: 2 }));
  r.position.y = 0.02;
  r.visible = false;
  rings.push(r);
  return k;
}
// ---- latecomers: they drift in standing on a raft of ice, then hop across ---------------------------
let rafts = [];
const DRIFT = 2.1,
  HOP = 0.6;
function floatIn(J) {
  J.forEach((i, n) => {
    const p = g.P[i],
      k = pens[i];
    if (!p || !k) return;
    const a = Math.atan2(p[2], p[1]),
      e = edgeAt(p[1], p[2]),
      m = raft(),
      side = Math.cos(a - view.az) > 0 ? view.az : view.az + Math.PI;
    k.riding = true;
    rafts.push({ k, m, a, turn: wrapAng(side + (n - (J.length - 1) / 2) * 0.3 - a), e, t: -n * 0.35, x: p[1], z: p[2], yaw: k.yaw });
  });
  const o = g.P[J[0]]?.[0];
  if (g.pl[o]) {
    feed(o === mine() ? 'You floated in. Good luck!' : g.pl[o].n + ' floated in!');
    snd.arrive();
  }
}
function drifting(t, dt) {
  rafts = rafts.filter(q => {
    q.t += dt;
    const { k, m } = q,
      d = Math.max(0, q.t),
      u = Math.min(1, d / DRIFT),
      ease = 1 - (1 - u) * (1 - u),
      l = q.e + 1.25 + 7 * (1 - ease),
      at = q.a + q.turn * (1 - ease),
      gone = Math.max(0, d - DRIFT - HOP),
      rx = Math.cos(at) * (l + gone * 1.3),
      rz = Math.sin(at) * (l + gone * 1.3),
      bobY = -0.36 + 0.05 * Math.sin(t * 2.2 + q.a) - (d > DRIFT ? 0.13 * Math.exp(-(d - DRIFT) * 3) * Math.cos((d - DRIFT) * 9) : 0) - gone * 0.35;
    m.position.set(rx, bobY, rz);
    m.rotation.set(0.05 * Math.sin(t * 1.7), q.a * 3 + d * 0.25, 0.05 * Math.cos(t * 1.9));
    if (u < 1 && Math.random() < dt * 14) spray(rx + Math.cos(q.a) * 0.8, rz + Math.sin(q.a) * 0.8, Math.cos(q.a) * 4, Math.sin(q.a) * 4);
    if (k.riding) {
      const h = (d - DRIFT) / HOP;
      k.yaw = q.yaw;
      if (h < 0) {
        k.x = rx;
        k.z = rz;
        k.y = bobY + 0.24;
        if (!q.hi && u > 0.1) {
          q.hi = true;
          k.emote(0, q.yaw);
        }
      } else if (h < 1) {
        if (!q.off) {
          q.off = true;
          k.moodT = 0;
          k.sv = 5;
        }
        k.x = rx + (q.x - rx) * h;
        k.z = rz + (q.z - rz) * h;
        k.y = (bobY + 0.24) * (1 - h) + 4.4 * h * (1 - h);
      } else {
        k.riding = false;
        k.x = q.x;
        k.z = q.z;
        k.y = 0;
        k.sv = -7;
        spray(k.x, k.z, 0, 0, 16, 1.3);
        snd.thud(5);
      }
    }
    if (gone > 1.6) {
      unraft(m);
      return false;
    }
    return true;
  });
}
const endRafts = () => {
  rafts.forEach(q => {
    q.k.riding = false;
    unraft(q.m);
  });
  rafts = [];
};
// Someone going over the edge slowly would sink straight through it, so they tip outward until they are clear of the ice.
function clear(k, dt) {
  const l = Math.hypot(k.x, k.z) || 1,
    h = MAPS[g.set.map].hole,
    inner = h && l < h + 0.4,
    to = inner ? Math.max(0.1, h - 0.75) : edgeAt(k.x, k.z) + 0.8,
    d = to - l;
  if (inner ? d >= 0 : d <= 0) return;
  const m = Math.sign(d) * Math.min(Math.abs(d), dt * (k.y < 0.1 ? 9 : 2.6));
  k.x += (k.x / l) * m;
  k.z += (k.z / l) * m;
}
// The rim of the floe, for a body that is going over it: ice, and then nothing until the water
const solidIce = (x, z) => {
    const l = Math.hypot(x, z),
      h = MAPS[g?.set.map]?.hole;
    return l < edgeAt(x, z) && !(h && l < h);
  },
  overEdge = { h: (x, z, y) => (y > -0.2 && solidIce(x, z) ? 0 : -9), sea: -0.42, wet: (x, z) => !solidIce(x, z), ice: () => true };
function drop(i, vx, vz) {
  const k = pens[i];
  if (!k || k.dead) return;
  k.dead = true;
  k.bigTo = 1;
  k.ringOn = false;
  const v = Math.hypot(vx, vz);
  const at = rep ? lastG : g,
    hole = MAPS[g.set.map].hole,
    inner = hole && Math.hypot(k.x, k.z) < hole + 0.4;
  let fate = fateOf(at, i);
  if (inner && ['spike', 'squid', 'snap'].includes(fate)) fate = 'pop';
  if (fate === 'snap' && (!canSnap() || falls.some(f => f.fate === 'snap'))) fate = 'pop';
  const hang = vx || vz ? hangOf(at, i) : 0;
  falls.push({
    k,
    vx,
    vz,
    vy: v > 0.3 ? 1.5 : 1,
    w: Math.min(8.5, 2.4 + v * 0.75),
    t: 0,
    wet: false,
    fate,
    inner,
    s: roll('s' + fateKey(at, i), 97),
    hang,
    h0: hang,
    snd,
  });
}
const haunt = k => {
  k.p.g.off = false;
  k.floating = true;
  k.roll = k.spin = k.lie = 0;
  k.big = k.bigTo = 1;
  k.scared = 0;
  k.mindT = 0;
  k.show(true);
  k.haunt(true);
  k.y = -0.9;
};
// Changing scenes: a sheet of snow sweeps across, the new scene is built underneath it, and it sweeps off again.
let pend = 0;
const wipeOn = () => !document.hidden && !calmly && view.intro >= 1;
function enter(prev) {
  {
    const was = taste.dirty;
    if (setTaste(g.set.gore) !== was) trays();
    if (g.set.gore && !grown()) askAge(null, () => g?.set.gore && leave(), 'No, leave this room');
    if (g.ph !== 'lobby') Comic.open(g.id, g.jk);
  }
  if (!prev) whySeen = mwSeen = null; // old news in a room this phone has only just walked into
  if (!solo && !prev && !letIn(pid) && g.kn && !g.out?.includes(pid) && !g.out?.includes(Shelf.did)) {
    // knock, and wait outside until the host opens the door
    say(`Knocking… ${bossName()} has to let you in`);
    knocked = bossName();
    g = null;
    return home();
  }
  if (!solo && !letIn(pid)) {
    const why =
        g.out?.includes(pid) || g.out?.includes(Shelf.did)
          ? knocked
            ? 'The host didn’t let you in this time.'
            : 'The host removed you from that room.'
          : 'That room is locked. Ask the host to unlock it.',
      bye = () => {
        shown = false;
        if (code) leave();
        say(why);
      };
    if (shown) return;
    shown = true;
    if (prev) setTimeout(bye, 900);
    else bye();
    return;
  } // a moment's wait, so the news gets out to the others first
  if (prev && !solo && prev.boss && prev.boss !== g.boss && g.boss) {
    const t = g.boss === pid ? 'You are the host now' : `${bossName()} is the host now`;
    if (g.ph === 'lobby') hail(t);
    else feed(t);
  }
  if (prev && g.so === g.v && prev.v === g.v - 1 && prev.ph === g.ph && g.ph !== 'lobby') {
    save();
    trays();
    chatList();
    if (!$('ppl').hidden) people();
    else rules();
    return;
  }
  if (called(prev)) hop(false);
  const cut = prev && ((g.ph === 'lobby') !== (prev.ph === 'lobby') || (g.ph !== 'lobby' && stageKey !== skey()));
  if (pend) {
    return;
  }
  if (!cut || !wipeOn()) return begin(prev);
  pend = 1;
  gAt = now();
  phaseEnd = 0;
  const w = $('wipe');
  w.hidden = false;
  w.className = '';
  void w.offsetWidth;
  w.className = 'in';
  snd.wipe();
  setTimeout(() => {
    pend = 0;
    if (g) {
      begin(prev);
      draw(now(), 0.016);
    }
    requestAnimationFrame(() => {
      w.className = 'out';
    });
    setTimeout(() => {
      if (!pend) w.hidden = true;
    }, 420);
    if (g) {
      last = now();
      sync();
      foresee();
    }
  }, 300);
}
function begin(prev) {
  if (g.set.game < 2 || g.ph === 'lobby') music.song('menu');
  if (prev && prev.id === g.id && prev.rd === g.rd && prev.ph === g.ph && g.ph === 'over' && g.set.game < 2) {
    gAt = now();
    save();
    return mapRow();
  } // somebody only picked another map
  gAt = now();
  phaseEnd = 0;
  lostAt = 0;
  save();
  const set = g.set;
  document.body.dataset.game = set.game;
  if (g.ph === 'lobby') {
    if (prev?.ph !== 'lobby') {
      clearStage();
      $('ban').hidden = true;
    }
    if ($('fit').hidden) view.mode = 'lobby';
    title(false);
    if (prev?.ph !== 'lobby') buildFloe(0, R0, R0); // the room itself is always the same plain floe
    setSky(MAPS[set.game ? 0 : set.map].sky);
    demo(true);
    show('lobby');
    lobby();
    crowning(prev);
    return;
  }
  if (prev?.id === g.id)
    g.pl.forEach((p, o) => {
      const q = prev.pl[o];
      if (q && !!q.b !== !!p.b) feed(p.b ? `${p.n} left, so a bot took over` : `${p.n} is back`);
    });
  demo(false);
  title(false, true);
  show('hud');
  $('ban').hidden = true;
  $('banP').classList.remove('list');
  $('race').hidden = set.game !== 2 || g.ph !== 'race';
  $('bd').hidden = true;
  if (set.game === 3 && (g.ph === 'board' || (g.ph === 'over' && g.B))) return boardUp(prev);
  if (set.game === 3) return partyUp();
  if (set.game === 2) return line(prev);
  if (set.game) return sit(prev);
  if (stageKey !== g.id + g.rd) {
    sim = null;
    buildFloe(set.map, g.R0, g.R);
    stage();
  }
  if (set.gore) readyBeasts();
  if (
    g.ph === 'aim' &&
    prev?.ph === 'aim' &&
    prev.id === g.id &&
    prev.rd === g.rd &&
    prev.T === g.T &&
    stageKey === g.id + g.rd &&
    pens.length === g.P.length
  ) {
    gAt = turnAt;
    sendAim();
    chips();
    hint();
    return;
  } // same turn, new host: keep everybody's arrows and locks
  if (g.ph === 'aim' && !(prev?.ph === 'aim' && prev.T === g.T && prev.rd === g.rd && prev.id === g.id)) {
    const kk = g.id + g.rd + g.T,
      B = g.pl.map((p, o) => o).filter(o => g.pl[o].b && g.P.some(q => q[0] === o && q[3]));
    if (B.length) {
      const o = B[(kk.length * 7 + g.T * 3 + g.rd) & 0xff ? (g.T * 3 + g.rd) % B.length : 0];
      setTimeout(() => {
        if (g && g.ph === 'aim' && g.id + g.rd + g.T === kk) botSay(o, g.T === 1 && g.rd === 1 ? 'hi' : 'idle', kk, g.T === 1 ? 0.7 : 0.3);
      }, 1800);
    }
    if (g.T === 1 && g.rd === 1 && g.ph === 'aim') tell('start', -1, -1, g.id);
  }
  if (g.ph === 'aim') {
    turnAt = gAt;
    sim = null;
    if (prev?.host === g.host || !prev) botPlans = {};
    aims = {};
    drag = spin = null; // a finger still down belonged to the turn before
    locked = false;
    use = {};
    view.mode = 'aim';
    const ringed = pens.map(k => k.ringOn);
    balls.forEach(b => deck.remove(b));
    balls = [];
    if (rep) Clip.stop();
    rep = null;
    setItems(g.I);
    setBumpers(g.K);
    setSeal(g.Z);
    setWeather(g.wt, g.w);
    wind();
    pens.forEach((k, i) => {
      k.effect((g.F || []).includes(i) ? 'stone' : '');
      k.bigTo = 1;
      k.ringOn = (g.L || []).includes(i) && !veiled(i, RING);
      k.scared = 0;
    });
    if (prev && prev.R !== g.R && prev.id === g.id && prev.rd === g.rd) {
      buildFloe(set.map, g.R0, g.R, true);
      snd.crack();
      view.shake = 0.25;
    }
    endRafts();
    while (pens.length < g.P.length) pen(g.P[pens.length]);
    g.P.forEach((p, i) => {
      if (p[3]) {
        const k = pens[i];
        if (k.dead) {
          falls = falls.filter(f => f.k !== k);
          k.doll = k.up = null;
          Object.assign(k, { dead: false, floating: false, spin: 0, roll: 0 });
          k.haunt(false);
          k.whole();
          k.bare(false);
          k.show(true);
        }
        const far = Math.hypot(k.x - p[1], k.z - p[2]);
        if ((prev?.L?.includes(i) || ringed[i]) && !(g.L || []).includes(i) && far > 0.3 && prev.id === g.id && prev.rd === g.rd) {
          k.ringOn = false;
          k.fling = { x: k.x, z: k.z, t: 0, ex: p[1], ez: p[2] };
          splash(k.x, k.z);
          snd.boing();
          feed('Saved by the life ring!');
        } else {
          k.fling = null;
          if (far > 0.06 && far < 3 && prev?.ph === 'slide') k.ease = { x: k.x - p[1], z: k.z - p[2], t: 0 };
          k.x = p[1];
          k.z = p[2];
        }
        k.y = 0;
        if (k.p.hat) k.p.hat.visible = true;
        if (k.p.bowl) k.p.bowl.visible = true;
        if (k.p.prop) k.p.prop.visible = true;
        k.bleed = 0;
      } else {
        if (!pens[i]?.dead && p[0] === mine()) outHow = 'ice';
        drop(i, 0, 0);
      }
    });
    if (g.J?.length) floatIn(g.J);
    showWarn(g.next < g.R ? g.next : g.T === 1 ? shrink(g.R) : 0);
    showCracks(g.next < g.R ? g.next : 0);
    outNow(prev);
    botPlans = {};
    if (turnly() && g.act === mine()) {
      snd.turn();
      try {
        Shelf.buzz(40);
      } catch {}
    }
    if (!solo) net.publish({ aim: { k: key(), a: {}, l: false } });
    if (g.T === 1 && g.rd === 1) {
      lowFps = 999;
      calm = now();
    }
    if (g.T === 1) banner('Round ' + g.rd, 'First to ' + set.win, 1.5);
    if (g.T > 1 && prev?.ph !== 'aim' && g.T === lateAt() + 2) {
      banner('Sudden death!', 'The ice keeps breaking', 1.8);
      snd.crack();
    }
  }
  if (g.ph === 'slide') {
    rafts.forEach(q => {
      if (q.k.riding) {
        q.k.riding = false;
        q.k.y = 0;
      }
    });
    lastG = g;
    sim = makeSim(g);
    acc = 0;
    view.mode = 'slide';
    showWarn(0);
    setItems(g.I);
    setBumpers(g.K);
    setWeather(g.wt, g.w);
    wind();
    pens.forEach((k, i) => {
      k.effect((g.F || []).includes(i) ? 'stone' : '');
      k.bigTo = 1;
    });
    land.clear();
    prevPos = g.P.map(p => [p[1], p[2]]);
    for (const [i, k, j] of g.U || []) {
      if (k === GIANT) pens[i].bigTo = 1.75;
      if (k === RING) pens[i].ringOn = true;
      pens[i]?.effect(k === GHOST ? 'ghost' : k === STONE ? 'stone' : '');
      const p = g.pl[g.P[i][0]];
      feed(k === SWAP && g.P[j] ? `${p.n} swapped with ${g.pl[g.P[j][0]].n}` : `${p.n} used ${POWERS[k].name}`);
      snd.power();
    }
    trades = sim.B.filter(b => !b.ball && b.on && Math.hypot(b.x - g.P[b.i][1], b.z - g.P[b.i][2]) > 0.01).map((b, n) => ({
      k: pens[b.i],
      c: new T.Color(hue(b.o)),
      x0: g.P[b.i][1],
      z0: g.P[b.i][2],
      x1: b.x,
      z1: b.z,
      up: n % 2 ? 1.5 : 2.3,
    }));
    lead = trades.length ? TRADE : 0;
    trades.forEach(q => swirl(q.x0, q.z0, TRADE + 0.25));
    if (lead) snd.swap();
    balls.forEach(b => deck.remove(b));
    balls = sim.B.filter(b => b.ball).map(b => {
      const m = snowball();
      m.position.set(b.x, 0.36, b.z);
      m.b = b;
      deck.add(m);
      return m;
    });
    snd.go();
  }
  if (g.ph === 'aim' && g.T === 1 && g.rd === 1 && mine() >= 0 && prev?.ph !== 'aim') {
    const n = First.goes('slide');
    outHow = '';
    if (!n) banner(...First.GOAL.slide, 4.5);
    else if (n === 1 && g.I?.length && !keep(localStorage, 'lf-box')) {
      keep(localStorage, 'lf-box', '1');
      banner('New: mystery boxes', 'Slide through one to win a superpower', 3.6);
    }
  }
  if (g.ph === 'round' || g.ph === 'over') {
    sim = null;
    setItems([]);
    setSeal(null);
    if (g.rp && lastG?.id === g.id && lastG.rd === g.rd && startReplay()) {
      chips();
      hint();
      $('turn').textContent = '';
      return;
    }
    result();
  }
  chips();
  hint();
  held();
}
// Swap: everything else holds still for a beat while the two penguins are whirled up and leap over to each other's spot.
let turnAt = 0,
  lockAt = -9;
const TRADE = 1.15;
let trades = [],
  lead = 0;
const leadOf = () => ((g.U || []).some(u => u[1] === SWAP && u[2] >= 0) ? TRADE : 0);
function trading(t, dt) {
  lead -= dt;
  const d = TRADE - lead,
    u = Math.min(1, Math.max(0, (d - 0.22) / (TRADE - 0.3))),
    e = u * u * (3 - 2 * u),
    arc = Math.sin(u * Math.PI);
  pens.forEach(k => {
    if (k.dead) return;
    const q = trades.find(q => q.k === k);
    if (!q) {
      k.pose(t, dt);
      return;
    }
    const dx = q.x1 - q.x0,
      dz = q.z1 - q.z0,
      l = Math.hypot(dx, dz) || 1,
      side = arc * Math.min(1.1, 0.35 + l * 0.12);
    k.x = q.x0 + dx * e - (dz / l) * side;
    k.z = q.z0 + dz * e + (dx / l) * side;
    k.y = arc * q.up;
    q.yaw ??= k.yaw;
    k.yaw = q.yaw + (d < 0.22 ? d * d * 40 : 1.94 + e * 12.566);
    if (d < 0.22) k.sv -= dt * 40;
    k.pose(t, dt);
    if (u > 0 && u < 1) for (let n = 0; n < 2; n++) if (Math.random() < dt * 55) sparkle(k.x, k.y + 0.6, k.z, q.c);
  });
  if (lead <= 0) {
    trades.forEach(q => {
      q.k.x = q.x1;
      q.k.z = q.z1;
      q.k.y = 0;
      q.k.bonk(6);
      q.k.dizzy = 0.9;
      spray(q.x1, q.z1, 0, 0, 22, 1.7);
    });
    snd.thud(7);
    view.shake = Math.max(view.shake, 0.1);
    trades = [];
    prevPos = sim.B.map(b => [b.x, b.z]);
  }
}
// ---- the kill cam -----------------------------------------------------------------------
// The slide is run once in secret to find the knockout and where everybody will be, so the camera can be planned like a
// film: shot one, low beside the hit; shot two, out over the water as the loser comes flying off the edge.
let slow = 1;
const mixT = (a, b, u) => {
  u = Math.min(1, Math.max(0, u));
  u = u * u * (3 - 2 * u);
  return a + (b - a) * u;
};
function startReplay() {
  const s = makeSim(lastG),
    tr = [],
    hits = [],
    outs = [];
  while (!s.done) {
    step(s);
    tr.push(s.B.map(b => (b.on ? [b.x, b.z] : null)));
    for (const e of s.events.splice(0)) {
      if (e.k === 'hit') hits.push({ t: s.t, a: e.a, b: e.b, x: e.x, z: e.z, f: e.f });
      if (e.k === 'fall' && !e.b.ball) outs.push({ t: s.t, i: e.b.i, o: e.b.o, by: e.by, x: e.b.x, z: e.b.z, vx: e.b.vx, vz: e.b.vz });
    }
  }
  const real = outs.filter(e => e.by >= 0 && tm(e.by) !== tm(e.o)),
    v = real.at(-1) || outs.filter(e => tm(e.o) !== tm(g.W)).at(-1) || outs.at(-1);
  if (!v) return false;
  const own = i => i >= 0 && s.B[i]?.o;
  const h = real.length ? hits.filter(h => h.t < v.t && ((h.a === v.i && own(h.b) === v.by) || (h.b === v.i && own(h.a) === v.by))).at(-1) : null,
    at = (i, t) => {
      for (let n = Math.min(tr.length - 1, Math.max(0, Math.round(t / DT) - 1)); n >= 0; n--) if (tr[n][i]) return tr[n][i];
      return [v.x, v.z];
    };
  const l = Math.hypot(v.x, v.z) || 1,
    inner = MAPS[g.set.map].hole && l < MAPS[g.set.map].hole + 0.6,
    sp = Math.hypot(v.vx, v.vz),
    dir = sp > 0.5 ? [v.vx / sp, v.vz / sp] : [v.x / l, v.z / l],
    out = inner ? dir : [(v.x / l + dir[0]) / 2, (v.z / l + dir[1]) / 2];
  rep = {
    v,
    h,
    at,
    dir,
    out,
    foe: h ? (h.a === v.i ? h.b : h.a) : -1,
    cut: h && v.t - h.t > 0.3 ? h.t + Math.min(0.42, (v.t - h.t) * 0.45) : 0,
    t0: Math.max(0, h ? h.t - 0.5 : v.t - 0.85),
    shot: 0,
    age: 0,
    wet: 0,
  };
  trades = [];
  lead = 0;
  sim = makeSim(lastG);
  while (sim.t < rep.t0 && !sim.done) step(sim);
  sim.events.length = 0;
  acc = 0;
  slow = 0.6;
  falls = [];
  clearBeasts(false);
  pens.forEach((k, i) => {
    const b = sim.B[i],
      went = sim.B[i] && !b.on;
    k.bleed = 0;
    k.ease = null;
    if (!went) {
      k.haunt(false);
      k.whole();
    }
    Object.assign(k, { roll: 0, spin: 0, dizzy: 0, cheer: 0, fling: null, mindT: 0 });
    if (!went) k.bare(false);
    if (went) {
      k.dead = true;
      if (lastG.P[i][3]) {
        k.floating = true;
      }
      return;
    }
    k.p.g.off = false;
    Object.assign(k, { dead: false, dizzy: 0, floating: false, y: 0, x: b.x, z: b.z, lie: Math.hypot(b.vx, b.vz) > 1.2 ? 1 : 0 });
    if (Math.hypot(b.vx, b.vz) > 0.4) k.yaw = Math.atan2(b.vx, b.vz);
    k.show(true);
    k.effect(b.ghost ? 'ghost' : b.stone ? 'stone' : '');
    k.big = k.bigTo = b.giant ? 1.75 : 1;
    k.ringOn = !!b.ring;
  });
  prevPos = sim.B.map(b => [b.x, b.z]);
  view.mode = 'replay';
  view.pad = null;
  showWarn(0);
  snd.rewind();
  $('hud').classList.add('rep');
  const a = g.pl[v.by],
    z = g.pl[v.o];
  $('repT').textContent = real.length
    ? z.id === pid
      ? `${a.n} knocked you out`
      : `${a.id === pid ? 'You' : a.n} knocked out ${z.n}`
    : `${z.id === pid ? 'You' : z.n} slipped off`;
  Clip.start({
    rank: real.length && v.by === mine() ? 2 : v.o === mine() ? 1 : 0,
    text: real.length ? `${a.n} knocked out ${z.n}` : `${z.n} slipped off`,
    ac: mute ? null : ac,
    hear: n => {
      const s = speaker();
      s.connect(n);
      return () => s.disconnect(n);
    },
  });
  return true;
}
function director(dt) {
  // speed and camera for this instant of the replay
  const { v, h, at, dir, out, cut, foe } = rep,
    T = sim.t;
  rep.age += dt;
  const near = (x, w) => Math.max(0, 1 - Math.abs(x) / w),
    k = pens[v.i];
  let to = 0.62;
  if (h) to = mixT(to, 0.1, near(T - h.t - 0.02, 0.2) * 1.3);
  if (cut && T > cut) to = mixT(1.05, 0.3, 1 - (v.t - T) / 0.35);
  if (!cut && T > (h ? h.t : 0)) to = mixT(h ? to : 0.85, 0.3, 1 - (v.t - T) / 0.32);
  if (k.dead) to = 0.42;
  if (rep.wet) to = mixT(0.42, 0.85, rep.wet / 0.7);
  slow += (to - slow) * Math.min(1, dt * 14);
  view.slow = slow;
  const shot = cut && T < cut ? 1 : 2,
    fresh = shot !== rep.shot;
  if (fresh) {
    rep.shot = shot;
    rep.sa = 0;
  }
  rep.sa += dt;
  let p, l, fov;
  const side = (rep.side ??= (() => {
      const x = -dir[1],
        z = dir[0],
        q = h || v,
        clear = s =>
          pens.reduce(
            (m, n, i) => (n.dead || i === v.i || i === foe ? m : Math.min(m, Math.hypot(n.x - (q.x + x * s * 3), n.z - (q.z + z * s * 3)))),
            9,
          );
      return clear(1) >= clear(-1) ? 1 : -1;
    })()),
    sx = -dir[1] * side,
    sz = dir[0] * side,
    asp = innerWidth / innerHeight,
    wide = asp < 1 ? 1.18 : 1;
  if (shot === 1) {
    const a = at(v.i, T),
      b = foe >= 0 ? [pens[foe].x, pens[foe].z] : a,
      m = 0.5 - 0.35 * Math.min(1, Math.max(0, (T - h.t) / 0.3)),
      d = (4.3 - Math.min(1, rep.sa * 0.5) * 0.9) * wide;
    l = [k.x * (1 - m) + b[0] * m, 0.55, k.z * (1 - m) + b[1] * m];
    p = [h.x + sx * d - dir[0] * (1.7 - rep.sa * 0.5), 1.25 + rep.sa * 0.12, h.z + sz * d - dir[1] * (1.7 - rep.sa * 0.5)];
    fov = 46;
  } else {
    const d = (3.4 - Math.min(0.8, rep.sa * 0.35)) * wide,
      off = 4.7 * wide,
      f = foe >= 0 && !pens[foe].dead ? pens[foe] : null,
      m = f && !k.dead ? 0.35 : f ? 0.16 : 0;
    p = [v.x + out[0] * d + sx * off, 1.75 + (rep.wet ? 0.25 : 0), v.z + out[1] * d + sz * off];
    l = [k.x * (1 - m) + (f?.x ?? 0) * m, Math.max(-0.1, Math.min(1.6, k.y)) * 0.7 + 0.5, k.z * (1 - m) + (f?.z ?? 0) * m];
    fov = 48;
  }
  const c = (rep.cam ||= { p: [...p], l: [...l] }),
    e = fresh ? 1 : 1 - Math.exp(-dt * 7),
    f = fresh ? 1 : 1 - Math.exp(-dt * 13);
  for (let i = 0; i < 3; i++) {
    c.p[i] += (p[i] - c.p[i]) * e;
    c.l[i] += (l[i] - c.l[i]) * f;
  }
  const q = view.shake * 0.5;
  view.track = {
    p: c.p.map(x => x + (Math.random() - 0.5) * q),
    l: c.l,
    w: 1,
    fov: asp < 1 ? fov + 12 : fov - 6,
    roll: shot === 1 ? 0.035 * side : -0.02 * side,
  };
  pens.forEach((n, i) => {
    if (i !== v.i && i !== foe && !n.hidden)
      n.p.g.visible = Math.hypot(n.x - c.p[0], n.z - c.p[2]) > 2.1 && !(n.floating && Math.hypot(n.x - v.x, n.z - v.z) < 4.5);
  });
  if (k.floating || falls.some(f => f.k === k && f.wet)) rep.wet += dt;
  if (rep.wet > (falls.some(f => f.k === k && f.fate && f.fate !== 'bones') || k.spook ? 1.7 : 1.05) || rep.age > 7.5) endReplay();
}
let repEnd = -9;
function endReplay() {
  if (!rep) return;
  Clip.stop();
  repEnd = now();
  rep = null;
  sim = null;
  slow = 1;
  view.slow = 1;
  view.track = null;
  $('hud').classList.remove('rep');
  falls.forEach(f => {
    if (f.fate && f.fate !== 'bones') return haunt(f.k);
    f.k.floating = true;
    f.k.roll = 0;
  });
  falls = [];
  clearBeasts(false);
  pens.forEach(k => {
    k.p.g.off = false;
    if (!k.hidden) k.p.g.visible = true;
  });
  view.mode = 'slide';
  view.az = homeAngle(Math.max(0, mine()), g.pl.length);
  $('turn').textContent = '';
  result();
}
// How my penguins last went in: my own slide, somebody else's, or the ice breaking under them.
let outHow = '';
function myPlace() {
  // rounds first, then knockouts; '' for whoever won, and in teams
  const o = mine();
  if (o < 0 || g.set.team || o === g.W) return '';
  const p = g.pl[o],
    at = 1 + g.pl.filter((q, i) => i !== o && (i === g.W || q.s > p.s || (q.s === p.s && (q.k || 0) > (p.k || 0)))).length,
    k = p.k || 0;
  return `You came ${nth(at)}${k ? `, with ${k} knockout${k > 1 ? 's' : ''}` : ''}`;
}
function result() {
  if (g.W >= 0) {
    const kk = g.id + g.rd;
    if (g.ph === 'over' && g.pl[g.W]) tell('win', g.W, -1, kk, true);
    g.pl.forEach((_, o) => botSay(o, tm(o) === tm(g.W) ? 'win' : 'lose', kk, tm(o) === tm(g.W) ? 0.9 : 0.3));
  }
  {
    const set = g.set;
    pens.forEach((k, i) => {
      k.effect('');
      k.bigTo = 1;
      k.scared = 0;
      k.cheer = g.P[i][3] && g.W >= 0 && tm(g.P[i][0]) === tm(g.W) ? 1 : 0;
    });
    g.P.forEach((p, i) => p[3] || drop(i, 0, 0));
    showWarn(0);
    const w = g.pl[g.W],
      who = w && (set.team ? TEAMS[g.W % 2].n : w.n),
      best = [...g.pl].sort((a, b) => b.k - a.k)[0];
    if (g.ph === 'over') {
      confetti(0, 0, 160);
      const early = First.goes('slide') < 4,
        won = award(),
        L = [myPlace(), best.k && best !== g.pl[mine()] ? `Most knockouts: ${best.n}, ${best.k}` : g.W === mine() && best.k ? `${best.k} knockout${best.k > 1 ? 's' : ''}, the most of anybody` : '', early && g.W !== mine() ? First.TIP[outHow] : ''];
      banner(!set.team && g.W === mine() ? 'You win!' : who + ' wins!', L.filter(Boolean).join('\n'), 0, true);
      $('banU').textContent = won;
      $('banU').hidden = !won;
      snd.win();
    } else {
      if (w) confetti(0, 0, 50);
      banner(
        w ? (!set.team && g.W === mine() ? 'You take the round!' : who + ' takes the round') : 'Everybody’s wet',
        w ? `${w.s} of ${set.win}` : 'No point this round',
        3.6,
      );
    }
  }
}
function hatOn() {
  // the free hat is on the shelf already: put it on here too
  own.add(First.HAT[0]);
  try {
    fit = { ...fit, ...JSON.parse(keep(localStorage, 'lf-fit')) };
  } catch {}
  me();
}
function award() {
  // what this match was worth, once, to the person holding this phone
  const o = mine();
  if (o < 0) return '';
  const p = g.pl[o],
    won = tm(o) === tm(g.W);
  const news = Shelf.finish({
    game: ['slide', 'cards', 'dash', 'party'][g.set.game],
    won,
    kos: g.set.game ? 0 : p.k || 0,
    friends: !solo && g.pl.filter(q => !q.b).length > 1,
  });
  fish = Shelf.fish();
  if (news[0]?.includes('Rubber duck')) hatOn();
  news.forEach((t, i) => setTimeout(() => cheer(t), 2600 + i * 2600));
  return earn((won ? 30 : 10) + (g.set.game >= 2 ? 0 : p.s * 6 + (g.set.game ? 0 : (p.k || 0) * 3)));
}
let banT;
function banner(h, p, s, again) {
  $('banH').textContent = h;
  $('banP').textContent = p;
  $('banB').hidden = !again;
  $('banU').hidden = true;
  $('ban').hidden = false;
  mapRow();
  clearTimeout(banT);
  if (s) banT = setTimeout(() => ($('ban').hidden = true), s * 1000);
}
// One line at a time. News beats Gary and Linda, and anything big on the screen (a warning, a rule card, a result) beats both.
let lineT = 0,
  lineWho = '';
const crowded = () =>
  now() < loudT ||
  !$('card').hidden ||
  !$('res').hidden ||
  ($('banH')?.textContent && $('banH').checkVisibility?.()) ||
  prac ||
  (g?.ph === 'race' && !!$('hint').textContent);
function feed(t, who) {
  if (crowded() || (who && !lineWho && now() < lineT)) return;
  const d = document.createElement('div');
  d.textContent = t;
  if (who) {
    d.className = who;
    d.prepend(Object.assign(document.createElement('b'), { textContent: who }));
  }
  const ms = who ? 3600 + t.length * 22 : 3000;
  $('feed').replaceChildren(d);
  lineWho = who || '';
  lineT = now() + (who ? 1.2 : 1.8);
  setTimeout(() => d.remove(), ms);
}
// ---- rivalries: who dunks whom, remembered on this phone ------------------------------
let riv = {};
try {
  riv = JSON.parse(keep(localStorage, 'lf-riv') || '{}');
} catch {}
function dunk(a, b) {
  if (solo || a.b || b.b) return;
  const k = a.n + '>' + b.n;
  riv[k] = (riv[k] || 0) + 1;
  keep(localStorage, 'lf-riv', JSON.stringify(riv));
}
function rivals() {
  const N = g.pl.filter(p => !p.b).map(p => p.n),
    out = [];
  N.forEach((a, i) =>
    N.slice(i + 1).forEach(b => {
      const x = riv[a + '>' + b] || 0,
        y = riv[b + '>' + a] || 0;
      if (x + y)
        out.push([
          x + y,
          x === y
            ? `${a} and ${b} are tied on dunks, ${x} each`
            : x > y
              ? `${a} leads ${b} on dunks, ${x} to ${y}`
              : `${b} leads ${a} on dunks, ${y} to ${x}`,
        ]);
    }),
  );
  return out
    .sort((a, b) => b[0] - a[0])
    .slice(0, 3)
    .map(r => r[1]);
}
// ---- emotes ----------------------------------------------------------------------
let bubbles = [];
const icons = {},
  seenEm = {};
const WHAT = {
  color: '#ffd23f',
  icon: '<path d="M12 3.200c-3.700 0-6.200 2.200-6.300 5.500h3.500c.1-1.500 1.100-2.500 2.700-2.500 1.500 0 2.500.8 2.500 2 0 1.100-.6 1.700-2 2.600-1.700 1-2.300 2-2.200 3.900v.5h3.400v-.4c0-1.200.5-1.700 1.900-2.600 1.600-1 2.600-2.200 2.600-4.200 0-2.900-2.500-4.800-6.100-4.800z"/><circle cx="11.900" cy="18.900" r="2.200"/>',
};
const DOZE = {
  color: '#fff',
  icon: '<path d="M3 10.500h8v2.300l-4.600 5.200H11V20.500H3v-2.300L7.600 13H3zM12.500 3.500H21v2.400l-4.900 5.600H21V14h-8.500v-2.400L17.400 6H12.500z"/>',
};
function powerIcon(k, on) {
  const P = k === 'z' ? DOZE : k === '?' ? WHAT : POWERS[k],
    id = k + (on ? 'on' : ''); // a badge that floats over whoever just won a power
  if (icons[id]) return icons[id];
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d'),
    t = new T.CanvasTexture(c),
    im = new Image();
  t.colorSpace = T.SRGBColorSpace;
  x.fillStyle = on ? '#125c78' : '#0b2b3c';
  x.beginPath();
  x.arc(64, 64, 58, 0, 7);
  x.fill();
  x.lineWidth = on ? 13 : 7;
  x.strokeStyle = on ? '#ffc51f' : '#fff';
  x.stroke();
  im.onload = () => {
    x.drawImage(im, 28, 28, 72, 72);
    t.needsUpdate = true;
  };
  im.src =
    'data:image/svg+xml,' +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="${P.color}">${P.icon}</svg>`);
  return (icons[id] = new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, toneMapped: false, fog: false }));
}
// Whether what this penguin holds is a secret from me (a setting: never, always, or it depends on the box).
function veiled(i, k) {
  if (!g.set.spy || g.P[i]?.[0] === mine()) return false;
  if (g.set.spy === 1) return true;
  let h = 7;
  for (const c of g.id + g.rd + '.' + i + '.' + k) h = (h * 31 + c.charCodeAt(0)) | 0;
  return (h >>> 3) % 2 === 0;
}
function badge(i, k, wait) {
  const p = pens[i];
  if (!p) return;
  const s = new T.Sprite(powerIcon(k));
  s.renderOrder = 9;
  s.visible = false;
  deck.add(s);
  bubbles.push({ s, k: p, t: -wait });
}
// ---- talking: a bubble over whoever said it, or under their name when they are out of sight --------
let talks = [];
const mouthOf = o =>
    g?.ph === 'lobby' || !g
      ? demos[o]
      : raceOn()
        ? racePen(o)
        : partyOn()
          ? partyPen(o)
          : pens.find((k, n) => g.P[n]?.[0] === o && !k.dead) || pens.find((k, n) => g.P[n]?.[0] === o),
  tv = new T.Vector3();
function talk(o, text, secs = 2.4) {
  if (o < 0 || !text || document.hidden) return;
  talks = talks.filter(x => {
    if (x.o === o) x.d.remove();
    return x.o !== o;
  });
  const d = document.createElement('div');
  d.className = 'say';
  d.textContent = text;
  paintC(d, o);
  $('talks').append(d);
  talks.push({ o, d, t: 0, T: secs + text.length * 0.025 });
  snd.squeak(o * 3);
  mouthOf(o)?.bonk?.(1.2);
  while (talks.length > (g?.ph === 'lobby' ? 8 : 3)) talks.shift().d.remove();
}
function talking(dt) {
  if (!talks.length) return;
  talks = talks.filter(x => {
    x.t += dt;
    const k = mouthOf(x.o);
    if (x.t > x.T || !k || (rep && x.t > 0.1) || (!$('res').hidden && raceOn() && 0)) {
      x.d.remove();
      return false;
    }
    tv.set(k.x, k.y + 1.72 * k.big, k.z);
    deck.localToWorld(tv);
    const near = tv.distanceTo(cam.position) < 34;
    tv.project(cam);
    let X = (tv.x * 0.5 + 0.5) * innerWidth,
      Y = (-tv.y * 0.5 + 0.5) * innerHeight,
      low = false;
    if (tv.z > 1 || (!near && raceOn()) || X < -20 || X > innerWidth + 20 || Y < 70) {
      const c = $('chips').querySelector(`[data-o="${x.o}"]`)?.getBoundingClientRect();
      if (c?.width) {
        X = c.left + c.width / 2;
        Y = c.bottom + 6;
        low = true;
      }
    }
    const w = x.d.offsetWidth / 2 + 8;
    X = Math.min(innerWidth - w, Math.max(w, X));
    x.d.classList.toggle('low', low);
    x.d.style.transform = `translate(${X}px,${Math.max(low ? 0 : 84, Y)}px)`;
    return true;
  });
}
const botSay = (o, what, key, p = 1) => {
  const q = g?.pl[o];
  if (!q?.b || (g.ph !== 'lobby' && (crowded() || $('feed').children.length)) || !chance(key + what + o, p)) return;
  const line = lineFor(q.n, what, key),
    id = g.id + g.rd;
  setTimeout(() => {
    if (g && g.id + g.rd === id) talk(o, line);
  }, 350);
};
Comic.restock('jokes-new.json?d=' + new Date().toISOString().slice(0, 10)); // new material, fetched fresh each day
// Gary and Linda, up in the box: captions and recordings. What they say comes from comic.js.
let voiceOn = keep(localStorage, 'lf-voice') !== '0';
const booth = {
  show: x => feed(x.t, x.who),
  get voice() {
    return voiceOn && !mute;
  },
  get vol() {
    return 0.95 * Shelf.vol('voice');
  },
  get ctx() {
    return ac;
  },
  duck: s => music.duck(s + 0.4),
};
Comic.seat(booth);
function gag(what, big) {
  if ((!solo && !isHost()) || (Comic.busy() && !big)) return;
  const L = Comic.next(what);
  if (Comic.perform(L, big) && !solo) net.publish({ jn: Comic.note(L) });
}
// Something happened to somebody: one plain line saying what, and then the two of them.
function tell(what, a, b, key, big) {
  const x = Comic.fact(what, g?.pl[a]?.n, g?.pl[b]?.n);
  if (x) feed(x);
  gag(Comic.notice(what, a, b), big);
  return x;
}
const quips = {}; // the line at the end of a long emote, forgotten if another one cuts in
function emote(o, i) {
  if (o < 0 || !EMOTES[i]) return;
  (quips[o] || []).forEach(clearTimeout);
  quips[o] = [];
  const lob = g?.ph === 'lobby',
    set = lob
      ? [demos[o]]
      : raceOn()
        ? [racePen(o)]
        : boardOn()
          ? [boardPen(o)].filter(Boolean)
          : partyOn()
            ? [partyPen(o)]
            : pens.filter((_, n) => g?.P[n]?.[0] === o),
    up = set.filter(k => k && !k.dead),
    face = lob || partyOn() || boardOn() ? 0 : Math.atan2(Math.cos(view.az), Math.sin(view.az));
  if (lob && o < everybody().length) danceOn(everybody()[o].id, i);
  if (!set[0]) return;
  if (!lob) (up.length ? up : set).forEach(k => k.emote(i, face));
  const as = asSeen(i); // the version this phone shows
  snd.dance(as);
  if (i === EGG) {
    // whose is it?
    const all = everybody(),
      q = all[(o + 1 + (Math.floor(Date.now() / 60000) % Math.max(1, all.length - 1))) % all.length] || all[o];
    set.forEach(k => k && (k.kid = { ci: q?.c ?? 0, h: q?.h }));
    if (q && q.id !== all[o]?.id)
      quips[o].push(
        setTimeout(
          () =>
            g &&
            talk(o, pick(['It has {n}’s eyes!', '{n}? We need to talk.', 'Congratulations, {n}.', 'That is {n}’s forehead.']).replace('{n}', q.n), 3),
          5900,
        ),
      );
  }
  if (SAYS[as]) quips[o].push(setTimeout(() => g && talk(o, pick(SAYS[as][1]), 2.4), SAYS[as][0] * 1000));
  if (i === HOT) {
    const dirty = taste.dirty;
    quips[o].push(
      setTimeout(() => {
        if (g) talk(o, pick(dirty ? HIGH : BRAIN), 3);
      }, 4700),
    );
    if (dirty) quips[o].push(setTimeout(() => g && gag('high', true), 5600));
  }
}
function readEmotes() {
  if (!g || solo) return;
  for (const p of away()) {
    if (p.pid === g.host) Comic.follow(p.pid, p.jn);
    const e = p.em;
    if (!e || seenEm[p.pid] === e.n) continue;
    const first = !(p.pid in seenEm);
    seenEm[p.pid] = e.n;
    if (first && Math.abs(Date.now() - e.n) > 5000) continue;
    const who = (g.ph === 'lobby' ? everybody() : g.pl).findIndex(x => x.id === p.pid);
    if (e.i >= 100) {
      if (QUICK[e.i - 100] && g.set.chat && !silent(p.pid)) logChat(p.pid, QUICK[e.i - 100]);
      if (QUICK[e.i - 100] && g.set.chat && !silent(p.pid)) talk(who, QUICK[e.i - 100]);
    } else emote(who, e.i | 0);
  }
}
const canTypeNow = () => !solo && !!g && Talk.can && g.set.chat === 2 && !mutedByHost(pid);
function trays() {
  $('tray').replaceChildren(
    ...EMOTES.map(([name0, need, tidy], i) => {
      const cold = i === HOT && !taste.dirty,
        name = cold ? 'Brain freeze' : tidy && !taste.dirty ? tidy : name0,
        b = document.createElement('button'),
        m = document.createElement('img'),
        n = document.createElement('span'),
        lock = !has('d', name0, need);
      m.loading = 'lazy';
      m.src = `tex/${i > HOT ? 'act' : 'dance'}${cold ? i + 1 : asSeen(i)}.webp?v=${PICS}`; // dance14 is Brain freeze
      m.alt = '';
      n.textContent = lock ? (asked === idOf('d', name0) ? 'Buy it?' : price(need) + ' fish') : name;
      b.append(m, n);
      b.className = lock ? 'lock' : '';
      b.setAttribute('aria-label', lock ? `${name}, ${price(need)} fish` : name);
      b.onclick = () => {
        if (lock) {
          if (buy('d', name0, need, b) !== false) trays();
          return;
        }
        $('tray').hidden = true;
        emote(g?.ph === 'lobby' ? meAt() : mine(), i);
        myDance = i;
        hangSay('at', pid);
        em = { n: Date.now(), i };
        if (!solo) net.publish({ em });
      };
      return b;
    }),
  );
  const ty = document.createElement('button');
  ty.id = 'bTypeT';
  ty.textContent = 'Type a message';
  ty.hidden = !canTypeNow();
  ty.onclick = () => {
    $('tray').hidden = true;
    openChat();
  };
  const q = document.createElement('div');
  q.className = 'qk';
  q.append(
    ...QUICK.map((x, i) => {
      const b = document.createElement('button');
      b.textContent = x;
      b.onclick = () => {
        $('tray').hidden = true;
        sayQuick(i);
        return;
        em = { n: Date.now(), i: 100 + i };
        if (!solo) net.publish({ em });
      };
      return b;
    }),
  );
  $('tray').append(ty, q);
}
purse();
trays();
for (const id of ['emo', 'emoL']) {
  const m = document.createElement('img');
  m.src = `tex/dance0.webp?v=${PICS}`;
  m.alt = '';
  $(id).append(m);
  $(id).onclick = () => {
    audio();
    $('tray').hidden = !$('tray').hidden;
    $('bTypeT').hidden = id === 'emoL' || !canTypeNow();
  };
}
addEventListener('pointerdown', e => {
  if (!$('tray').hidden && !e.target.closest('#tray,#emo,#emoL')) $('tray').hidden = true;
});
function wind() {
  const w = $('wind');
  w.hidden = !g.wt;
  if (!g.wt) return;
  if (g.w) {
    const a = view.az,
      f = [-Math.cos(a), -Math.sin(a)],
      r = [-f[1], f[0]],
      d = Math.atan2(g.w[0] * r[0] + g.w[1] * r[1], g.w[0] * f[0] + g.w[1] * f[1]);
    w.innerHTML = '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2l6 8h-4v12h-4V10H6z"/></svg><span>Wind</span>';
    w.firstChild.style.transform = `rotate(${d}rad)`;
  } else w.textContent = 'Blizzard';
}
// The powers your penguins hold sit in the corner. After a mystery box a new one spins there, out of the way, and lands on what you really got.
let reels = 0;
const disc = (k, name) => {
  const d = document.createElement('div');
  d.innerHTML = `<svg viewBox="0 0 24 24" fill="${POWERS[k].color}">${POWERS[k].icon}</svg>`;
  if (name) {
    const b = document.createElement('b');
    b.textContent = POWERS[k].name;
    d.append(b);
  }
  return d;
};
function held() {
  if (reels) return;
  const o = mine(),
    on = g && g.ph !== 'lobby' && g.ph !== 'over' && o >= 0;
  $('slot').replaceChildren(...(on ? g.P.map((p, i) => (p[0] === o && p[3] && g.H?.[i] >= 0 ? disc(g.H[i]) : null)).filter(Boolean) : []));
}
function slot(k) {
  const on = powers();
  let n = 0,
    d = disc(k);
  d.className = 'spin';
  $('slot').append(d);
  reels++;
  const t = setInterval(() => {
    if (++n < 10) {
      d.firstChild.replaceWith(disc(on.length ? on[n % on.length] : k).firstChild);
      snd.tick();
      return;
    }
    clearInterval(t);
    const w = disc(k, 1);
    w.className = 'won';
    d.replaceWith(w);
    snd.pick();
    try {
      Shelf.buzz(25);
    } catch {}
    setTimeout(() => {
      reels = Math.max(0, reels - 1);
      held();
    }, 1900);
  }, 80);
}
// Ultra violence: something under the ice was hungry. What floats back up is still smiling.
function nibbled(k, loud) {
  gore(k.x, -0.1, k.z, 46, 1);
  word(pick(['NOM NOM!', 'CRUNCH!', 'PIRANHAS!']), k.x, 2.1, k.z, 2.3);
  k.bare(true);
  snd.chomp();
  setTimeout(() => {
    snd.burp();
    if (g && k.bones && deck) gore(k.x, 0.1, k.z, 14, 0.5);
  }, 700);
  if (loud) tell('gone', -1, g.P[pens.indexOf(k)]?.[0], g.id + g.rd + g.T, false);
}
// A really hard hit: the picture holds for an instant, the camera leans in and a hat comes off. With ultra violence on, more than a hat.
let stall = 0,
  stops = 0;
function smack(k, by, e) {
  if (!k || e.f < 5.5) return;
  const dx = k.x - (by?.x ?? e.x),
    dz = k.z - (by?.z ?? e.z),
    l = Math.hypot(dx, dz) || 1,
    ux = dx / l,
    uz = dz / l,
    lvl = g.set.gore;
  if (e.f > BIG) {
    if (!rep && !calmly && stops < 3) {
      stops++;
      stall = STOP;
      view.punch = Math.max(view.punch || 0, 0.07);
    }
    const hat = k.p.hat;
    if (hat?.visible && k.fx !== 'ghost') {
      k.p.g.updateMatrixWorld(true);
      const H = cutHat(k);
      hat.visible = false;
      if (k.p.prop) k.p.prop.visible = false;
      if (k.p.bowl) k.p.bowl.visible = false;
      loose(H, { v: [ux * 2.5, 5.5, uz * 2.5], low: 0.05, spurt: undefined, life: 4 });
    }
  }
  if (k.fx === 'stone') return;
  feathers(e.x, 0.8, e.z, e.f > BIG ? 9 : 4);
  if (!lvl) return;
  gore(e.x, 0.75, e.z, 5 + ((e.f * 1.6) | 0), 0.55);
  if (e.f > BIG) {
    k.bleed = 0.5 + lvl * 0.35;
    k.bx = k.x;
    k.bz = k.z;
    splat(k.x, k.z, 0.7);
    word(pick(['CRACK!', 'SMACK!', 'CRUNCH!']), k.x, 2.5, k.z, 1.5);
    snd.chomp();
  }
}
function cutHat(k) {
  const v = new T.Vector3().setFromMatrixPosition(k.p.hat.matrixWorld),
    G = new T.Group();
  G.position.copy(v);
  G.position.y += 0.3;
  const m = new T.Mesh(k.p.hat.geo, k.p.hat.mat);
  m.matrixAutoUpdate = false;
  m.castShadow = true;
  m.matrix.copy(k.p.hat.matrixWorld).premultiply(new T.Matrix4().makeTranslation(-v.x, -v.y - 0.3, -v.z));
  G.add(m);
  return G;
}
// Somebody is about to stop right on the edge, or not quite.
function closeCall(b) {
  sim.close = { b, t: sim.t };
  if (calmly) return;
  snd.creak();
  view.punch = Math.max(view.punch || 0, 0.05);
  pens[b.i]?.feel('shock', 1.4);
  if (b.o === mine()) Shelf.buzz([15, 40, 15, 40, 15]);
}
function phew(c) {
  c.told = true;
  const k = pens[c.b.i];
  if (!k || k.dead) return;
  word('PHEW!', k.x, 2.4, k.z, 1.6);
  for (const s of [-1, 1]) puff(k.x + s * 0.25, 1.6, k.z, s * 1.4, 1.7, 0, 0.11, 0.6, new T.Color('#7fd0ff'), 9);
  snd.phew();
}
// A hit you can see and feel: a star of cracks in the ice, a word, and a buzz for whoever it happened to.
function wallop(e) {
  if (rep || e.f < 4) return;
  const big = e.f > BIG,
    me = mine();
  if (me >= 0 && [e.a, e.b].some(i => g.P[i]?.[0] === me)) Shelf.buzz(big ? [55, 25, 35] : 22);
  if (!big) return;
  const n = 7,
    a0 = Math.random() * 6.28;
  for (let i = 0; i < n; i++) {
    const a = a0 + (i / n) * 6.28 + Math.random() * 0.5,
      l = 0.45 + Math.random() * 0.65,
      x = e.x + Math.cos(a) * l * 0.5,
      z = e.z + Math.sin(a) * l * 0.5,
      b = a + (Math.random() - 0.5) * 0.9;
    track(e.x, e.z, x, z, 0.07, 0.4);
    track(x, z, x + Math.cos(b) * l * 0.5, z + Math.sin(b) * l * 0.5, 0.05, 0.3);
  }
  if (!g.set.gore) word(pick(['BONK!', 'WHAM!', 'OOF!', 'WHUMP!']), e.x, 2.4, e.z, 1.5);
}
// Snowballs come from whoever is already out, so say who got their own back.
function snowed(e) {
  const i = e.a >= 0 ? e.a : e.b;
  if (rep || i < 0 || (e.a >= 0 && e.b >= 0) || !g.P[i]) return;
  const b = sim?.B.filter(b => b.ball).sort((p, q) => Math.hypot(p.x - e.x, p.z - e.z) - Math.hypot(q.x - e.x, q.z - e.z))[0];
  if (!b || b.said || !g.pl[b.o]) return;
  b.said = true;
  if (!g.set.gore || e.f < BIG) word('SPLAT!', e.x, 2.3, e.z, 1.4);
  feed(`${b.o === mine() ? 'You' : g.pl[b.o].n} hit ${g.P[i][0] === mine() ? 'you' : g.pl[g.P[i][0]].n} with a snowball`);
}
function onEvent(e) {
  if (e.k === 'hit') {
    wallop(e);
    snowed(e);
    for (const k of [pens[e.a], pens[e.b]]) k?.bonk(e.f, k.x - e.x, k.z - e.z);
    if (e.f > 3.5) {
      const lose = e.hurt === e.a ? e.a : e.b,
        win = lose === e.a ? e.b : e.a;
      pens[lose]?.feel('ko', 1);
      pens[win]?.feel('angry', 1.1);
      smack(pens[lose], pens[win], e);
    }
    if (e.f > 3 && Math.random() < 0.7) snd.squeak(e.f);
  } else if (e.a >= 0) pens[e.a]?.bonk(e.f, pens[e.a].x - e.x, pens[e.a].z - e.z);
  if (e.k === 'stalk' && !rep) stalk(e.beast, pens[e.i], snd);
  if (e.k === 'maul') {
    const k = pens[e.b.i],
      n = g.pl[e.b.o].n,
      who = BEASTS[e.beast];
    if (e.res === 'eaten') {
      k.dead = true;
      k.ringOn = false;
      k.bigTo = 1;
    }
    if (rep) {
      if (e.res === 'eaten') {
        k.show(false);
        gore(k.x, 0.7, k.z, 40);
      }
      return;
    }
    bite(e.res);
    feed(
      e.res === 'eaten'
        ? `${who} ate ${n}’s penguin`
        : e.res === 'stone'
          ? `${who} broke a tooth on ${n}`
          : e.res === 'ghost'
            ? `${who} bit right through ${n}`
            : `${who} missed`,
    );
  }
  if (e.k === 'seal') {
    popSeal();
    snd.seal();
    view.shake = 0.3;
  }
  if (e.k === 'save') {
    spray(e.x, e.z, 0, 0, 24, 1.6);
    splash(e.x, e.z);
    const k = pens[e.b.i];
    if (k) {
      k.ringOn = false;
      k.fling = { x: e.x, z: e.z, t: 0 };
    }
    snd.boing();
    if (!rep) feed('Saved by the life ring!');
  }
  if (e.k === 'hit' && e.f > 0.5) {
    spray(e.x, e.z, 0, 0, Math.min(14, (e.f * 2) | 0), Math.min(1.8, e.f / 4));
    snd.thud(e.f);
    view.shake = Math.max(view.shake, Math.min(e.f > BIG ? 0.24 : 0.16, e.f * (e.f > BIG ? 0.024 : 0.016)));
  }
  if (e.k === 'blast') {
    boom(e.x, e.z);
    snd.blast();
    view.shake = Math.max(view.shake, 0.26);
    view.dv -= 0.7;
    try {
      Shelf.buzz(40);
    } catch {}
  }
  if (e.k === 'boing') {
    boing(e.x, e.z);
    spray(e.x, e.z, 0, 0, 6);
    snd.boing();
    view.shake = Math.max(view.shake, 0.06);
  }
  if (e.k === 'pick') {
    takeItem(e.x, e.z);
    snd.box();
    const secret = veiled(e.i, e.p);
    if (e.p === RING && !secret && pens[e.i]) pens[e.i].ringOn = true;
    if (!rep) {
      if (e.o === mine()) slot(e.p);
      badge(e.i, secret ? '?' : e.p, e.o === mine() ? 0.8 : 0.45);
      if (e.o !== mine()) feed(secret ? `${g.pl[e.o].n} got something…` : `${g.pl[e.o].n} got ${POWERS[e.p].name}`);
    }
  }
  if (e.k === 'rock') {
    spray(e.x, e.z, 0, 0, 8);
    snd.thud(e.f * 0.8);
    const k = pens[e.a];
    if (k && e.f > 5) {
      k.sq = -0.42;
      k.sv = -6;
      k.feel('ko', 1.2);
      if (e.f > 7 && k.fx !== 'stone') {
        word('SPLAT!', k.x, 2.4, k.z, 1.5);
        feathers(e.x, 0.6, e.z, 6);
        if (g.set.gore) {
          gore(e.x, 0.8, e.z, 18, 0.7);
          splat(e.x, e.z, 0.9);
          k.bleed = 0.6;
          k.bx = k.x;
          k.bz = k.z;
        }
      }
    }
  }
  if (e.k === 'fall' && !e.b.ball) {
    drop(e.b.i, e.b.vx, e.b.vz);
    snd.fall(slow);
    if (rep) return;
    if (e.b.o === mine()) outHow = e.by >= 0 && e.by !== e.b.o ? 'hit' : 'own';
    const a = g.pl[e.b.o],
      b = g.pl[e.by],
      real = b && tm(e.by) !== tm(e.b.o);
    if (real) {
      dunk(b, a);
      if (b.b && Math.random() < 0.5) setTimeout(() => g && emote(e.by, pick([0, 2])), 500);
    }
    {
      const kk = g.id + g.rd + g.T + e.b.i;
      botSay(e.b.o, 'fell', kk, 0.55);
      if (real) {
        botSay(e.by, 'mean', kk, 0.5);
        pens.forEach((q, i) => {
          if (g.P[i]?.[0] === e.by && !q.dead) q.feel('smug', 2.2);
        });
      }
    }
    if (a.b && Math.random() < 0.35) setTimeout(() => g && emote(e.b.o, 1), 900);
    tell(real ? 'dunk' : 'slip', e.by, e.b.o, g.id + g.rd + g.T + e.b.i);
  }
}

// ---- aiming --------------------------------------------------------------------
const arrows = [],
  arrG = (() => {
    const s = new T.Shape();
    s.moveTo(-0.1, 0.62);
    s.lineTo(-0.15, 1);
    s.lineTo(-0.36, 1);
    s.lineTo(0, 1.5);
    s.lineTo(0.36, 1);
    s.lineTo(0.15, 1);
    s.lineTo(0.1, 0.62);
    return new T.ShapeGeometry(s).rotateX(Math.PI / 2);
  })();
let ballMesh;
function arrow(n) {
  while (arrows.length <= n) {
    const m = new T.Mesh(
      arrG.clone(),
      new T.MeshBasicMaterial({ color: '#fff', side: T.DoubleSide, transparent: true, opacity: 0.93, depthWrite: false, toneMapped: false }),
    );
    m.renderOrder = 4;
    m.position.y = 0.03;
    // a white edge, so every color stands out on blue ice
    m.back = new T.Mesh(m.geometry, new T.MeshBasicMaterial({ color: '#fff', side: T.DoubleSide, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false }));
    m.back.scale.set(1.55, 1, 1.015);
    m.back.position.set(0, -0.004, -0.012);
    m.back.renderOrder = 3;
    m.back.frustumCulled = false;
    m.add(m.back);
    deck.add(m);
    arrows.push(m);
  }
  return arrows[n];
}
const spotG = new T.RingGeometry(RULES.penguinR - 0.07, RULES.penguinR + 0.03, 40).rotateX(-Math.PI / 2),
  noG = mergeGeometries([0.785, -0.785].map(r => new T.PlaneGeometry(0.2, 1.25).rotateZ(r))).rotateX(-Math.PI / 2),
  land = new Map();
// Where a launch really ends up: the same physics as the slide itself, run ahead with nobody in the way.
function landing(i, v, k) {
  const id = [key(), i, k, v].join();
  if (land.has(id)) return land.get(id);
  if (land.size > 40) land.clear();
  const f = k === SPEED ? RULES.speedBoost : k === STONE ? RULES.stoneSpeed : 1;
  const m = makeSim({
    ...g,
    P: g.P.map((p, n) => [p[0], p[1], p[2], n === i ? 1 : 0]),
    A: g.P.map((_, n) => (n === i ? [v[0] * f, v[1] * f] : 0)),
    S: [],
    K: g.K || [], // rocks and bumpers stand still, so the ring can tell the truth about them
    I: [],
    L: [],
    Z: null,
    U: k === GIANT || k === STONE ? [[i, k]] : [],
  });
  const b = m.B[i];
  let turn = null, // where a rock or a bumper sends it another way: the arrow goes that far, the ring is at the end
    vx = b.vx,
    vz = b.vz;
  while (!m.done) {
    step(m);
    const q = Math.hypot(vx, vz) * Math.hypot(b.vx, b.vz);
    if (!turn && q > 0.05 && (vx * b.vx + vz * b.vz) / q < 0.985) turn = { x: b.x, z: b.z };
    vx = b.vx;
    vz = b.vz;
  }
  const e = { x: b.x, z: b.z, turn, off: !b.on, thin: b.on && g.next < g.R && !onIce(MAPS[g.set.map], g.next, b.x, b.z) };
  land.set(id, e);
  return e;
}
function setArrow(n, x, z, v, col, i = -1, k = -1) {
  const a = arrow(n),
    p = Math.hypot(v[0], v[1]);
  a.visible = p > 0.6;
  a.spot ||= (() => {
    const m = new T.Mesh(spotG, new T.MeshBasicMaterial({ transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false }));
    m.renderOrder = 4;
    m.position.y = 0.034;
    deck.add(m);
    return m;
  })();
  a.no ||= (() => {
    // the X: this one ends up in the water. A shape, not a color, because red is also somebody's penguin
    const m = new T.Mesh(noG, new T.MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false, toneMapped: false }));
    m.renderOrder = 5;
    m.position.y = 0.05;
    deck.add(m);
    return m;
  })();
  a.no.visible = false;
  a.spot.visible = a.visible && i >= 0;
  if (!a.visible) return;
  const sw = k === SWAP ? g.P[swapWith(i, v)] : null,
    e = sw
      ? { x: sw[1], z: sw[2], swap: true }
      : i >= 0
        ? landing(i, v, k)
        : { x: x + (v[0] * p) / (1.4 * friction(g.set)), z: z + (v[1] * p) / (1.4 * friction(g.set)) },
    to = e.turn || e,
    L = Math.max(0.75, Math.hypot(to.x - x, to.z - z)),
    q = a.geometry.attributes.position,
    s = arrG.attributes.position;
  for (let m = 0; m < q.count; m++) {
    const c = s.getZ(m);
    q.setZ(m, L < 1.5 ? (c * L) / 1.5 : c >= 0.99 ? c - 1.5 + L : c);
  }
  q.needsUpdate = true;
  a.geometry.boundingSphere = null;
  a.frustumCulled = false;
  a.position.set(x, 0.035, z);
  a.rotation.y = Math.atan2(to.x - x, to.z - z);
  a.material.color.set(col);
  a.spot.position.x = e.x;
  a.spot.position.z = e.z;
  a.spot.material.color.set(e.swap ? '#c9a5ff' : e.off || e.thin ? (now() % 0.5 < 0.25 ? '#ffffff' : col) : col);
  a.spot.scale.setScalar(e.swap ? 1.5 + 0.15 * Math.sin(now() * 7) : e.off ? 1.35 : e.thin ? 1.18 + 0.07 * Math.sin(now() * 6) : 1.08);
  if (e.off) {
    a.no.visible = true;
    a.no.position.x = e.x;
    a.no.position.z = e.z;
    a.no.scale.setScalar(1.15 + 0.12 * Math.sin(now() * 9));
  }
  if (e.swap) {
    a.material.color.set('#c9a5ff');
    swapAims.push(e);
  }
  a.off = e.off;
}
const held1 = i => (use[i] ? (g.H?.[i] ?? -1) : -1); // the superpower this penguin is about to use
const marks = [];
let swapAims = [],
  sentAt = 0,
  drag = null;
const canvas = $('view');
canvas.addEventListener('click', e => {
  if (!demos.length) return;
  audio();
  if (g?.ph === 'lobby') return hangTap(e.clientX, e.clientY);
  const h = poke(e.clientX, e.clientY, demos);
  if (h?.k) snd.dance(h.m);
  else if (h) snd.thud(4);
});
canvas.addEventListener('pointerdown', e => {
  audio();
  if (rep) {
    if (rep.age > 0.5) endReplay();
    return;
  }
  if (g?.ph === 'race') return grab(e);
  if (g?.ph === 'party') return pgrab(e);
  if (g?.ph === 'board') return throwDice();
  if (g?.ph === 'card' && !pend) {
    const p = toIce(e.clientX, e.clientY);
    if (p && onDeck(p[0], p[1])) move({ d: 1 });
    return;
  }
  if (pend || g?.ph !== 'aim' || locked || !canAim(mine())) return;
  const low = mineCam && viewNow() > 0;
  if (low && e.clientY < innerHeight * 0.4) {
    spin = { id: e.pointerId, x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
    return;
  }
  const p = toIce(e.clientX, e.clientY);
  if (!p) return;
  const o = mine();
  let best = null,
    bd = 2.2;
  if (alive(o))
    g.P.forEach((q, i) => {
      if (q[0] !== o || !q[3]) return;
      const d = Math.hypot(q[1] - p[0], q[2] - p[1]);
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
  else if (Math.hypot(ballHome(o)[0] - p[0], ballHome(o)[1] - p[1]) < 3) best = 's';
  if (best === null && low) best = lookFrom() >= 0 ? lookFrom() : null; // down here any touch on the ice aims the penguin you look out from
  if (best === null) return;
  drag = { i: best, id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, low: low && best !== 's' };
  canvas.setPointerCapture(e.pointerId);
  e.preventDefault();
});
// Drag to where you want to land: the arrow and its ring show exactly where that launch stops.
canvas.addEventListener('pointermove', e => {
  if (spin?.id === e.pointerId) {
    eyeOf()?.swipe(e.clientX - spin.x, e.clientY - spin.y, 0.0062);
    spin.x = e.clientX;
    spin.y = e.clientY;
    return;
  }
  if (!drag || e.pointerId !== drag.id || g?.ph !== 'aim') return;
  if (!drag.moved) {
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 9) return;
    drag.moved = true;
    if (drag.i === 's') balled || keep(localStorage, 'lf-balled', (balled = '1'));
    else if (!threw) keep(localStorage, 'lf-threw', (threw = '1'));
    if (turnly()) aims = {};
  }
  lastXY = [e.clientX, e.clientY];
  reAim();
});
// Down low the ice is seen edge on, where a hair's breadth of thumb is metres. So there the drag itself is the push:
// up is straight ahead, further is harder, wherever on the screen it began.
const howTo = () => (viewNow() ? 'Drag up to launch ahead. Further is harder' : 'Drag toward a rival. The ring shows where you stop');
function lowAim() {
  const x = lastXY[0] - drag.x,
    y = lastXY[1] - drag.y,
    l = Math.hypot(x, y),
    [ux, uz] = eyeOf().walk(x / (l || 1), y / (l || 1)),
    pw = RULES.launch * Math.min(1, l / (Math.min(innerWidth, innerHeight) * 0.42));
  aims[drag.i] = l < 16 ? [0, 0] : [q3(ux * pw), q3(uz * pw)];
  hint();
  if (now() - sentAt > 0.4) sendAim();
}
// A small click under the thumb when the launch is as hard as it gets, or when it starts or stops being a bad idea.
let felt = '';
function feelAim(pw) {
  const v = aims[drag.i],
    e = drag.i !== 's' && (v[0] || v[1]) && held1(+drag.i) !== SWAP ? landing(+drag.i, v, held1(+drag.i)) : null,
    s = [drag.i, pw >= RULES.launch - 0.01, e?.off ? 2 : e?.thin ? 1 : 0].join();
  if (s === felt) return;
  if (felt.split(',')[0] === String(drag.i)) {
    snd.tick();
    Shelf.buzz(e?.off ? 28 : 10);
  }
  felt = s;
}
function reAim() {
  if (drag.low) return lowAim();
  const p = toIce(...lastXY);
  if (!p) return;
  const b = drag.i === 's',
    [x, z] = b ? ballHome(mine()) : [g.P[drag.i][1], g.P[drag.i][2]],
    dx = p[0] - x,
    dz = p[1] - z,
    d = Math.hypot(dx, dz),
    pw = Math.min(RULES.launch, Math.sqrt(2 * friction(g.set) * (b ? 0.7 : 1) * d * 1.25));
  aims[drag.i] = d < 0.6 ? [0, 0] : [q3((dx / d) * pw), q3((dz / d) * pw)];
  feelAim(pw);
  hint();
  if (now() - sentAt > 0.4) sendAim(); // so running out of time mid-drag still counts
}
const drop1 = e => {
  if (spin?.id === e.pointerId) return (spin = null);
  if (drag && e.pointerId === drag.id) {
    const d = drag;
    drag = null;
    if (!d.moved && d.i !== 's' && e.type === 'pointerup' && g.H?.[d.i] >= 0) usePow(d.i);
    else {
      sendAim();
      hint();
    }
  }
}; // tapping a penguin switches its power on or off
canvas.addEventListener('pointerup', drop1);
canvas.addEventListener('pointercancel', drop1);
function preview() {
  pens.forEach((p, j) => {
    const k = held1(j);
    p.effect(k === GHOST ? 'ghost' : k === STONE || (g.F || []).includes(j) ? 'stone' : '');
    p.bigTo = k === GIANT ? 1.75 : 1;
  });
}
function usePow(i, on = !use[i]) {
  if (g?.ph !== 'aim' || locked || !(g.H?.[i] >= 0) || g.P[i][0] !== mine() || !g.P[i][3]) return;
  if (on) {
    use[i] = 1;
    snd.power();
    pens[i]?.bonk(3);
  } else {
    delete use[i];
    snd.tick();
  }
  preview();
  sendAim();
  hint();
}
function sendAim() {
  sentAt = now();
  if (!solo && g?.ph === 'aim') net.publish({ aim: { k: key(), a: aims, l: locked, u: using() } });
}
let cards = '';
function powBtn() {
  // one card for each of your penguins that holds a power
  const b = $('pows'),
    o = mine(),
    on = g?.ph === 'aim' && o >= 0 && canAim(o) && !locked,
    own = on
      ? g.P.map((_, i) => i)
          .filter(i => g.P[i][0] === o && g.P[i][3] && g.H?.[i] >= 0)
          .sort((a, b) => (g.P[a][1] - g.P[b][1]) * Math.sin(view.az) - (g.P[a][2] - g.P[b][2]) * Math.cos(view.az))
      : [],
    id = own.map(i => i + '.' + g.H[i] + '.' + !!use[i]).join();
  b.hidden = !own.length;
  if (id === cards) return;
  cards = id;
  b.className = own.length > 1 ? 'many' : '';
  b.replaceChildren(
    ...own.map(i => {
      const k = g.H[i],
        c = document.createElement('button'),
        t = document.createElement('span'),
        n = document.createElement('small');
      c.innerHTML = `<svg viewBox="0 0 24 24" fill="${POWERS[k].color}">${POWERS[k].icon}</svg>`;
      t.textContent = POWERS[k].name;
      n.textContent = use[i] ? 'On. Tap to cancel' : own.length > 1 ? 'Tap to use' : POWERS[k].blurb;
      t.append(n);
      c.append(t);
      c.setAttribute('aria-pressed', !!use[i]);
      c.onclick = () => usePow(i);
      return c;
    }),
  );
}
// Locking takes one tap; taking it back is a separate small button that wakes up a moment later, so a double tap can't undo it.
const lock = on => {
  if (pend || g?.ph !== 'aim' || locked === on) return;
  locked = on;
  lockAt = now();
  drag = null;
  sendAim();
  snd.tick();
  hint();
  chips();
  if (locked) isHost() ? tick() : foresee();
};
$('bLock').onclick = () => {
  if (!locked) lock(true);
};
$('bFree').onclick = () => {
  if (now() - lockAt > 0.45) lock(false);
};
const lockedIn = p => (p.b ? true : p.id === pid ? locked : (x => x?.aim?.k === key() && !!x.aim.l)(away().find(q => q.pid === p.id)));
let lockSig = '';
function lockWatch() {
  if (g?.ph !== 'aim' || turnly() || solo) return;
  const id = key() + g.pl.map(p => +lockedIn(p));
  if (id !== lockSig) {
    lockSig = id;
    chips();
    hint();
  }
}
// How much of the screen the buttons take, so the camera can fit the ice into what is left.
// It only ever makes more room during a round, never less, so the ice holds still when a button or a card comes or goes.
let padAt = 0,
  padKey = '',
  padB = 0;
function room(t) {
  if (t - padAt < 0.2 || drag) return;
  padAt = t;
  if (!g || rep || g.ph === 'lobby' || g.set.game || $('hud').hidden) {
    view.pad = null;
    return;
  }
  const b = $('bt').getBoundingClientRect(),
    side = innerWidth > innerHeight && innerHeight < 560,
    id = [g.id, innerWidth, innerHeight, side].join();
  if (id !== padKey) {
    padKey = id;
    padB = 128 + (g.set.pow ? 62 : 0);
  }
  if (g.ph === 'aim') padB = Math.max(padB, innerHeight - b.top);
  view.pad = { t: side ? 62 : 118, b: side ? 0 : padB, r: side ? 282 : 0 };
}
const waiting = () => {
  const w = g.pl.filter(p => p.id !== pid && !lockedIn(p) && !asleep(p)).map(p => p.n);
  return !w.length
    ? g.pl.every(p => p.id === pid || lockedIn(p))
      ? 'Here we go…'
      : 'Going when the clock runs out'
    : w.length > 2
      ? `Waiting for ${w.length} others`
      : 'Waiting for ' + w.join(' and ');
};
// Being out is not the end of it: everybody who is out gets a snowball every turn. Say so once a round, the moment it happens.
let outK = '';
function outNow(prev) {
  const o = mine();
  if (o < 0 || alive(o) || outK === g.id + g.rd) return;
  if (!prev || prev.id !== g.id || prev.rd !== g.rd || !prev.P?.some(p => p[0] === o && p[3])) return;
  outK = g.id + g.rd;
  banner('Payback time!', 'You’re out, but you throw a snowball every turn', 2.2);
}
// Your very first throw: a finger shows how, and in practice the clock waits until you have had a go.
let balled = keep(localStorage, 'lf-balled');
let threw = keep(localStorage, 'lf-threw') || (+(keep(localStorage, 'lf-wins') || 0) > 0 ? '1' : '');
function coach(t) {
  const o0 = g?.ph !== 'aim' || g.set.game || viewNow() || locked || pend || rep || drag ? -1 : mine(),
    ball = o0 >= 0 && !alive(o0) && canAim(o0) && !balled && now() - gAt > 2, // and the same finger for your very first snowball
    o = threw && !ball ? -1 : o0,
    i = o < 0 || !canAim(o) || (!ball && !alive(o)) ? -1 : ball ? 0 : g.P.findIndex(p => p[0] === o && p[3]),
    c = $('coach');
  c.toggleAttribute('hidden', i < 0);
  if (i < 0) return;
  if (solo && !ball) gAt = Math.max(gAt, now() - 1);
  const from = ball ? ballHome(o) : [g.P[i][1], g.P[i][2]];
  const foe = g.P.filter(p => p[0] !== o && p[3]).sort(
      (a, b) => Math.hypot(a[1] - from[0], a[2] - from[1]) - Math.hypot(b[1] - from[0], b[2] - from[1]),
    )[0] || [0, 0, 0],
    at = (x, z) => {
      tv.set(x, 0.3, z);
      deck.localToWorld(tv);
      tv.project(cam);
      return [(tv.x * 0.5 + 0.5) * innerWidth, (-tv.y * 0.5 + 0.5) * innerHeight];
    },
    [x, y] = at(...from),
    [X, Y] = at(foe[1], foe[2]),
    u = (t % 2.4) / 2.4,
    k = calmly ? 1 : Math.min(1, Math.max(0, (u - 0.18) / 0.5)),
    e = k * k * (3 - 2 * k);
  c.style.opacity = calmly ? 1 : Math.min(1, u * 9, (1 - u) * 7);
  c.style.transform = `translate(${x + (X - x) * e}px,${y + (Y - y) * e}px) scale(${u < 0.14 ? 1.25 - u * 1.8 : 1})`;
}
function hint() {
  if (!g) return;
  powBtn();
  const o = mine(),
    aim = g.ph === 'aim',
    b = $('bLock');
  const solo1 = turnly(),
    my = canAim(o),
    aimed = Object.values(aims).some(v => v[0] || v[1]);
  b.hidden = !aim || !my || (solo1 && locked);
  const own = o >= 0 && alive(o) ? g.P.map((p, i) => i).filter(i => g.P[i][0] === o && g.P[i][3]) : ['s'],
    set1 = own.filter(i => aims[i] && (aims[i][0] || aims[i][1])).length;
  b.classList.toggle('quiet', !aimed && !locked);
  b.classList.toggle('ready', !locked && aimed && set1 === own.length);
  b.textContent = solo1 ? (aimed ? 'Launch' : 'Skip my turn') : locked ? 'Locked in' : aimed ? 'Lock in' : o >= 0 && !alive(o) ? 'Skip the throw' : 'Stay put this turn';
  b.classList.toggle('done', locked && !solo1);
  b.setAttribute('aria-disabled', locked);
  $('bFree').hidden = b.hidden || !locked || solo1;
  $('turn').textContent = aim && solo1 ? (my ? 'Your turn' : g.pl[g.act].n + '’s turn') : '';
  $('turn').style.color = aim && solo1 ? `color-mix(in srgb, ${hue(g.act)} 45%, white)` : '';
  const go1 = i => !!(aims[i] && (aims[i][0] || aims[i][1])),
    idle = using().find(i => !STILL.includes(g.H?.[i]) && !go1(i)) ?? -1,
    trade = using().find(i => g.H?.[i] === SWAP && go1(i)) ?? -1;
  const say1 = !aim
    ? ''
    : my && !locked && idle >= 0
      ? `${POWERS[g.H[idle]].name} is on. Now aim that penguin.`
      : my && !locked && trade >= 0
        ? `You’ll trade places with ${g.pl[g.P[swapWith(trade, aims[trade])]?.[0]]?.n || 'nobody'}.`
        : my &&
            !locked &&
            aimed &&
            Object.keys(aims).some(i => i !== 's' && (aims[i][0] || aims[i][1]) && held1(+i) !== SWAP && landing(+i, aims[i], held1(+i)).off)
          ? 'Too far! The X ends up in the water.'
          : my &&
              !locked &&
              aimed &&
              Object.keys(aims).some(i => i !== 's' && (aims[i][0] || aims[i][1]) && held1(+i) !== SWAP && landing(+i, aims[i], held1(+i)).thin)
            ? 'Careful: the flashing ring is on ice that breaks next.'
          : o < 0
            ? 'You’ll float in at the start of the next turn.'
            : solo1 && !my
              ? ''
              : solo1 && locked
                ? 'Away you go…'
                : solo1 && alive(o) && !aimed
                  ? howTo()
                  : locked
                    ? waiting()
                    : !alive(o)
                      ? aimed ? 'Nice. Lock in to throw it.' : 'Drag your snowball at somebody.'
                      : aimed
                        ? !solo1 && set1 < own.length
                          ? `${set1} of ${own.length} aimed. The rest stay put.`
                          : g.rd === 1 && g.T <= g.pl.length
                            ? 'The cracked ice breaks next.'
                            : ''
                        : howTo();
  if ($('hint').textContent !== say1) $('hint').textContent = say1;
}
function chips() {
  if (raceOn()) return;
  if (g.set.game === 3 && g.ph !== 'lobby') return partyChips();
  if (g.C && g.ph !== 'lobby') return seatsUp();
  const c = $('chips');
  c.className = 'x n' + g.pl.length;
  c.replaceChildren(
    ...g.pl.map((p, o) => {
      const d = document.createElement('div'),
        b = document.createElement('b'),
        n = document.createElement('span');
      d.dataset.o = o;
      d.className =
        (p.id === pid ? 'me ' : '') +
        (g.ph === 'aim' && turnly() && g.act === o ? 'up ' : '') +
        (g.P.length && !alive(o) ? 'out' : '') +
        (g.ph === 'aim' && !turnly() && !solo && !p.b && lockedIn(p) ? ' rdy' : '');
      paintC(d, o);
      b.textContent = p.s;
      n.textContent = p.id === pid ? 'You' : asleep(p) ? 'away' : p.n;
      if (asleep(p)) d.className += ' zz';
      d.append(b, n);
      d.setAttribute('aria-label', `${p.n}, ${p.s} ${p.s === 1 ? 'round' : 'rounds'} won`);
      return d;
    }),
  );
}

// ---- lobby and home ----------------------------------------------------------------
function show(id) {
  Shelf.awake(id !== 'home');
  if (id !== 'lobby') sheet(false);
  if (id === 'hud' && !$('fit').hidden) dress(false);
  if ($('hud').hidden !== (id !== 'hud')) $('tray').hidden = true;
  if (id !== 'hud') {
    setWeather(0);
    $('wind').hidden = true;
  }
  for (const s of ['home', 'lobby', 'hud']) $(s).hidden = s !== id;
  if (id !== 'lobby') for (const s of ['drw', 'rul', 'pok', 'hst', 'nit']) $(s).hidden = true;
  if (id !== 'hud') $('ban').hidden = true;
  if (id === 'home') {
    view.mode = 'home';
    demo(true);
    redemo();
    title(true);
  }
}
const SL = [
  ['size', 'Floe size', 80, 130, 5, '%'],
  ['slip', 'Slipperiness', 0, 100, 5, ''],
  ['bnc', 'Bounce', 0, 100, 5, ''],
  ['melt', 'Melt speed', 0, 25, 1, '%'],
  ['time', 'Aim time', 5, 40, 5, 's'],
  ['win', 'Rounds to win', 1, 7, 1, ''],
  ['cup', 'Races in a cup', 1, 8, 1, ''],
];
for (const id of ['mtns', 'mtns2', 'mtns3'])
  $(id).append(
    ...[{ name: 'Surprise' }, ...LANDS].map((m, i) => {
      const b = document.createElement('button'),
        s = document.createElement('span');
      if (i) b.style.backgroundImage = `linear-gradient(transparent 35%,rgba(3,18,28,.8)),url(tex/land${i - 1}.webp?v=${PICS})`;
      else b.className = 'any';
      s.textContent = m.name;
      b.append(s);
      b.onclick = () => {
        snd.tick();
        id === 'mtns3' ? ask('pick', i) : tune({ mtn: i });
      };
      return b;
    }),
  );
$('omaps').append(
  ...MAPS.map((m, i) => {
    const b = document.createElement('button'),
      s = document.createElement('span');
    b.style.backgroundImage = `linear-gradient(transparent 35%,rgba(3,18,28,.8)),url(tex/${art(m.sky)}_t.jpg?v=${PICS})`;
    s.textContent = m.name;
    b.append(s);
    b.onclick = () => {
      snd.tick();
      ask('map', i);
    };
    return b;
  }),
);
$('maps').append(
  ...MAPS.map((m, i) => {
    const b = document.createElement('button');
    b.style.backgroundImage = `linear-gradient(transparent,rgba(3,25,38,.75)),url(tex/${art(m.sky)}_t.jpg?v=${PICS})`;
    b.append(m.name);
    const s = document.createElement('span');
    s.textContent = m.blurb;
    b.append(s);
    b.onclick = () => {
      const m = g.set.maps ^ (1 << i);
      if (!m) return snd.tick();
      tune({ maps: m, map: (m >> i) & 1 ? i : MAPS.findIndex((_, k) => (m >> k) & 1) });
    };
    return b;
  }),
);
$('sl').append(
  ...SL.map(([k, n, a, z, st, u]) => {
    const l = document.createElement('label');
    l.className = k === 'cup' ? 'sl do' : k === 'win' || k === 'time' ? 'sl nr' : 'sl so';
    l.append(n);
    if (k === 'time')
      l.firstChild.replaceWith(
        Object.assign(document.createElement('span'), { className: 'so', textContent: 'Aim time' }),
        Object.assign(document.createElement('span'), { className: 'co', textContent: 'Turn time' }),
      );
    const r = Object.assign(document.createElement('input'), { type: 'range', min: a, max: z, step: st, id: 's-' + k }),
      o = document.createElement('output');
    r.oninput = () => {
      o.textContent = r.value + u;
    };
    r.onchange = () => tune({ [k]: +r.value });
    l.append(r, o);
    return l;
  }),
);
// A long name may break in two where its button is narrow.
const snug = n => n.replace('Snowbrawl', 'Snow\u00adbrawl');
$('games').append(
  ...GAMES.map((n, i) => {
    const b = document.createElement('button');
    b.className = 'seg';
    b.innerHTML =
      i === 4
        ? `<i><img src="tex/brawl.webp?v=${PICS}" alt=""></i>`
        : i === 3
          ? `<i><img src="tex/mini${Mini.WHALE}.webp?v=${PICS}" alt="" class="mi"></i>`
          : i === 2
            ? '<i><svg viewBox="0 0 64 48" height="44"><path d="M2 46 26 6l9 13 5-7 22 34z" fill="#8fb9cf"/><path d="M26 6l9 13-5 5-5-5-6 6-2-4zM40 12l7 11-5 2-4-4-3-2z" fill="#fff"/><path d="M10 46c14-3 12-11 24-12s8-6 14-8" fill="none" stroke="#e8413c" stroke-width="3.500" stroke-linecap="round"/></svg></i>'
            : i
              ? `<i>${[0, 1, 3].map(s => `<em>${suitSVG(s)}</em>`).join('')}</i>`
              : `<i><img src="tex/dance4.webp?v=${PICS}" alt=""></i>`;
    b.append(snug(n));
    b.onclick = () => {
      snd.pick();
      if (g && ((g.set.pick === 1 && !solo && !g.nite) || !mayGame())) return declare({ vt: mineSays.vt === i ? null : i });
      if (g?.nite) return hail('The game night list decides that');
      tune(leads() ? { game: i, lab: Access.mask() } : { game: i });
    };
    b.append(Object.assign(document.createElement('u'), { className: 'votes' }));
    return b;
  }),
);
function tune(p) {
  if (g && g.ph !== 'lobby' && leads() && Object.keys(p).every(k => ROOM.includes(k))) {
    keep(localStorage, 'lf-set5', JSON.stringify({ ...g.set, ...p }));
    return ask('house', p);
  }
  if (p.gore && !grown()) return askAge(() => tune(p));
  if (g?.ph !== 'lobby') return;
  if (!mayPick() && !(myTurn() && Object.keys(p).every(k => PICKS.includes(k)))) return hail(`Only ${bossName()} can change that`);
  keep(localStorage, 'lf-set5', JSON.stringify({ ...g.set, ...p }));
  ask('set', p);
}
const toggle = (id, on, fn) => {
  const b = $(id);
  b.setAttribute('aria-checked', !!on);
  b.onclick = fn;
};
$('pws').append(
  ...POWERS.map((p, i) => {
    const b = document.createElement('button');
    b.className = 'tg';
    b.id = 'pw' + i;
    b.setAttribute('role', 'switch');
    b.innerHTML = `<svg viewBox="0 0 24 24" fill="${p.color}">${p.icon}</svg>`;
    const t = document.createElement('span'),
      n = document.createElement('small');
    t.textContent = p.name;
    n.textContent = p.blurb;
    t.append(n);
    b.append(t, document.createElement('u'));
    return b;
  }),
);
for (const [id, L, k] of [
  ['gores', GORE, 'gore'],
  ['spies', SPY, 'spy'],
  ['lens', ['Short', 'Medium', 'Long'], 'len'],
])
  $(id).append(
    ...L.map((w, i) => {
      const b = document.createElement('button');
      b.className = 'seg';
      b.textContent = w;
      b.onclick = () => tune({ [k]: i });
      return b;
    }),
  );
$('wxs').append(
  ...WEATHER.map((w, i) => {
    const b = document.createElement('button');
    b.className = 'seg';
    b.textContent = w;
    b.onclick = () => tune({ wx: i });
    return b;
  }),
);
// ---- wardrobe ---------------------------------------------------------------------
function wardrobe() {
  const fill = (id, list, key) =>
    $(id).replaceChildren(
      ...list.map(([v, name, need]) => {
        const b = document.createElement('button'),
          lock = !has(key, v, need),
          sure = asked === idOf(key, v);
        b.className = 'seg' + (lock ? ' shop' + (fish < price(need) ? ' poor' : '') : '');
        b.textContent = name;
        b.setAttribute('aria-pressed', fit[key] === v);
        if (lock) {
          const s = document.createElement('small');
          s.textContent = sure ? 'Tap again to buy' : `${price(need)} fish`;
          b.append(s);
          if (sure) b.classList.add('sure');
        }
        b.onclick = () => {
          if (lock) {
            const k = buy(key, v, need, b);
            if (k === false) {
              $('fitN').textContent = `You need ${price(need) - fish} more fish for that.`;
              return;
            }
            if (!k) return wardrobe();
          }
          fit = { ...fit, [key]: v };
          keep(localStorage, 'lf-fit', JSON.stringify(fit));
          me();
          if (g?.ph === 'lobby' && mine() >= 0) g.pl[mine()] = { ...g.pl[mine()], ...wears(fit), c: g.pl[mine()].c };
          redemo();
          wardrobe();
          const k = demos[g?.ph === 'lobby' ? meAt() : meDemo()];
          k?.bonk(4);
          k?.emote(key === 'x' && v !== 'none' ? 2 : 0, 0);
          snd.box();
        };
        return b;
      }),
    );
  {
    const row = $('cols'),
      L = g?.ph === 'lobby' ? g.pl : [],
      mineC = g?.ph === 'lobby' && mine() >= 0 ? tint(mine()) : okC(fit.c) ? fit.c : 0;
    row.replaceChildren(
      ...COLORS.map((c, i) => {
        const b = document.createElement('button'),
          by = L.find(p => !p.b && p.id !== pid && p.c === i);
        b.style.setProperty('--c', c);
        b.setAttribute('aria-pressed', i === mineC);
        b.setAttribute('aria-label', HUES[i] + (by ? `, taken by ${by.n}` : ''));
        b.disabled = !!by;
        b.onclick = () => {
          fit = { ...fit, c: i };
          $('fitN').textContent = HUES[i];
          dyeMe();
        };
        return b;
      }),
    );
    $('colN').textContent = HUES[mineC];
    const t = $('tFur');
    t.setAttribute('aria-checked', !fit.f);
    t.onclick = () => {
      fit = { ...fit, f: fit.f ? 0 : 1 };
      dyeMe();
    };
  }
  fill('hats', HATS, 'h');
  fill('scarves', SCARVES, 'p');
  fill('faces', FACES, 'e');
  fill('gears', GEAR, 'x');
  fill('shoes', SHOES, 'sh');
  $('fitN').textContent = 'Earn fish by playing any game. Winning pays best.';
  purse();
  const T = $('fitT').dataset.on || 'color';
  [...$('fitT').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.t === T));
  for (const e of $('fit').querySelectorAll('[data-p]')) e.hidden = e.dataset.p !== T;
  const sets = JSON.parse(keep(localStorage, 'lf-sets') || '[]');
  $('sets').replaceChildren(
    ...[0, 1, 2].map(i => {
      const row = document.createElement('div'),
        wear = document.createElement('button'),
        put = document.createElement('button'),
        s = sets[i],
        name = (L, v) => L.find(x => x[0] === v)?.[1];
      row.className = 'row';
      wear.className = 'x';
      wear.disabled = !s;
      wear.textContent = s
        ? [
            HUES[s.c] || 'Any color',
            s.h !== 'none' && name(HATS, s.h),
            s.e && s.e !== 'none' && name(FACES, s.e),
            s.x !== 'none' && name(GEAR, s.x),
            s.sh && s.sh !== 'none' && name(SHOES, s.sh),
          ]
            .filter(Boolean)
            .join(', ')
        : `Outfit ${i + 1} is empty`;
      wear.onclick = () => {
        fit = { e: 'none', sh: 'none', ...newLook(s) };
        dyeMe();
      };
      put.textContent = 'Save here';
      put.onclick = () => {
        sets[i] = { ...fit, c: g?.ph === 'lobby' && mine() >= 0 ? tint(mine()) : okC(fit.c) ? fit.c : 0 };
        keep(localStorage, 'lf-sets', JSON.stringify([0, 1, 2].map(n => sets[n] || null)));
        snd.pick();
        wardrobe();
      };
      row.append(wear, put);
      return row;
    }),
  );
  view.dressUp = innerWidth < innerHeight ? $('fit').querySelector('.sheet').offsetHeight / innerHeight : 0;
}
for (const b of $('fitT').children)
  b.onclick = () => {
    $('fitT').dataset.on = b.dataset.t;
    snd.tick();
    wardrobe();
  };
function dyeMe() {
  keep(localStorage, 'lf-fit', JSON.stringify(fit));
  me();
  if (g?.ph === 'lobby' && mine() >= 0) {
    const m = g.pl[mine()],
      by = g.pl.find(p => p.b && p.c === fit.c);
    if (by) by.c = m.c;
    g.pl[mine()] = { ...m, ...wears(fit), c: okC(fit.c) ? fit.c : m.c };
  }
  redemo();
  wardrobe();
  demos[meDemo()]?.bonk(4);
  snd.box();
}
const meDemo = () => (g?.ph === 'lobby' ? Math.max(0, meAt()) : 0);
function dress(on) {
  $('fit').hidden = !on;
  $('lobby').style.visibility = $('home').style.visibility = on ? 'hidden' : '';
  if (!on) {
    demos.forEach(k => (k.p.g.visible = !k.hidden));
    if (view.mode === 'dress') view.mode = g?.ph === 'lobby' ? 'lobby' : 'home';
    return;
  }
  wardrobe();
  redemo();
  const k = demos[meDemo()];
  view.focus = g?.ph === 'lobby' && k ? [k.x, k.z] : spot(meDemo(), 6, false).slice(0, 2);
  view.az = Math.PI / 2 - 0.3;
  view.mode = 'dress';
  view.dressUp = innerWidth < innerHeight ? $('fit').querySelector('.sheet').offsetHeight / innerHeight : 0;
}
$('bFit').onclick = $('bFitH').onclick = () => {
  audio();
  dress(true);
};
$('bFitX').onclick = () => dress(false);
addEventListener('resize', () => raise());
let fromDrw = false; // settings were opened from the "What's next?" sheet, which comes back afterwards
function sheet(on) {
  $('set').hidden = !on;
  if (on) $('set').scrollTop = 0;
}
$('bSet').onclick = () => {
  $('drw').hidden = true;
  fromDrw = true;
  sheet(true);
};
$('bSetX').onclick = $('bSetY').onclick = () => {
  sheet(false);
  if (fromDrw && g?.ph === 'lobby') $('drw').hidden = false;
  fromDrw = false;
};
// ---- far, close or through your penguin's eyes, for each game ---------------------------------------------------
const EYES = { aim: makeEye('slide'), race: makeEye('dash'), party: makeEye('party'), card: makeEye('cards') };
EYES.slide = EYES.aim;
let mineCam = false, // this file is steering the camera down on the ice right now
  spin = null, // a finger that is looking around, not aiming
  lastXY = null,
  eyeK = '';
const eyeOf = () => (g && !rep ? EYES[g.ph] : null),
  viewsOf = () => (!eyeOf() || mine() < 0 ? 1 : g.ph === 'party' ? partyViews() : 3);
function viewNow() {
  const e = eyeOf();
  if (!e) return 0;
  e.lock = g.set.cam && !solo ? g.set.cam - 1 : null;
  return Math.min(e.n, viewsOf() - 1);
}
function eyeBtn() {
  const n = viewNow(),
    many = viewsOf(),
    k = many + '.' + n + '.' + eyeOf()?.lock;
  raceWatch(g?.ph === 'race' ? n : 0);
  partyWatch(g?.ph === 'party' ? n : 0);
  if (k === eyeK) return;
  eyeK = k;
  $('bView').hidden = many < 2;
  $('bView').innerHTML = eyeIcon(n);
  $('bView').setAttribute('aria-label', `View: ${VIEWS[n]}. Tap to change`);
  $('bView').classList.toggle('held', eyeOf()?.lock != null);
}
$('bView').onclick = () => {
  const e = eyeOf();
  if (!e) return;
  if (!e.next(viewsOf())) return hail(`${bossName()} picked one view for everybody`);
  snd.tick();
  e.yaw = null;
  eyeK = '';
  const n = viewNow();
  hail(
    g.ph === 'aim' && n && !keep(localStorage, 'lf-look1')
      ? 'Drag on the ice to aim. Drag the sky to look'
      : ['Far view', 'Close view', 'First person'][n],
  );
  if (g.ph === 'aim' && n) keep(localStorage, 'lf-look1', '1');
};
addEventListener('keydown', e => {
  if (e.key.toLowerCase() === 'v' && !e.repeat && !TYPING.test(e.target.tagName) && !$('bView').hidden) $('bView').click();
});
// The penguin you are looking out from: the one being aimed, or the first still on the ice.
const lookFrom = () => {
  const o = mine();
  if (drag && drag.i !== 's' && pens[drag.i] && !pens[drag.i].dead) return drag.i;
  return g.P.findIndex((p, i) => p[0] === o && pens[i] && !pens[i].dead && !pens[i].riding && p[3]);
};
const EC = { p: [0, 0, 0], l: [0, 0, 0] };
let eyeHid = null;
function ownCam(t, dt) {
  const n = viewNow(),
    ph = g?.ph;
  if (eyeHid && !eyeHid.hidden) eyeHid.p.g.visible = true;
  eyeHid = null;
  const stop = () => {
    if (mineCam) view.track = null;
    mineCam = false;
  };
  if (!n || (ph !== 'aim' && ph !== 'slide' && ph !== 'card') || (view.track && !mineCam)) return stop();
  const e = eyeOf(),
    tall = innerWidth < innerHeight,
    i = ph === 'card' ? mine() : lookFrom(),
    k = pens[i];
  if (!k || k.dead) return stop();
  if (ph === 'card') {
    // from your chair: over your shoulder, or straight across the table
    const a = Math.atan2(k.z, k.x),
      d = Math.hypot(k.x, k.z) || 1,
      r = n === 2 ? d + 0.15 : d + (tall ? 4.4 : 3.2),
      h = n === 2 ? 2.35 : tall ? 4.6 : 3.5;
    EC.p = [Math.cos(a) * r, h, Math.sin(a) * r];
    EC.l = n === 2 ? [Math.cos(a) * -0.9, 0.7, Math.sin(a) * -0.9] : [Math.cos(a) * -0.4, 0.8, Math.sin(a) * -0.4];
    if (n === 2) {
      k.p.g.visible = false;
      eyeHid = k;
    }
    view.track = { p: EC.p, l: EC.l, w: 1, fov: tall ? 74 : 56 };
    mineCam = true;
    return;
  }
  if (e.yaw === null) {
    e.yaw = Math.atan2(-k.x || 0.01, -k.z);
    e.pitch = 0;
  }
  if (ph === 'slide') {
    // along for the ride: turn slowly toward wherever it is sliding
    const vx = k.x - (e.ox ?? k.x),
      vz = k.z - (e.oz ?? k.z);
    if (Math.hypot(vx, vz) > 0.8 * dt) e.yaw += wrapA(Math.atan2(vx, vz) - e.yaw) * (1 - Math.exp(-(calmly ? 1.2 : 3) * dt));
  } else if (drag && lastXY && drag.moved && !drag.low) {
    // aiming at the edge of the screen turns the view that way
    const u = lastXY[0] / innerWidth,
      s = u < 0.14 ? 1 : u > 0.86 ? -1 : 0;
    if (s) {
      e.yaw += s * dt * 1.1;
      reAim();
    }
  }
  e.ox = k.x;
  e.oz = k.z;
  const f = [Math.sin(e.yaw), Math.cos(e.yaw)],
    big = k.big || 1,
    y = Math.max(0, k.y);
  if (n === 2) {
    EC.p = [k.x + f[0] * 0.15, y + 1.55 * big, k.z + f[1] * 0.15];
    EC.l = [k.x + f[0] * 6, y + 0.05 + e.pitch * 5, k.z + f[1] * 6];
    k.p.g.visible = false;
    eyeHid = k;
  } else {
    EC.p = [k.x - f[0] * (tall ? 5 : 4.2), y + (tall ? 3.3 : 2.7) * (0.6 + 0.4 * big), k.z - f[1] * (tall ? 5 : 4.2)];
    EC.l = [k.x + f[0] * 3, y + 0.4 + e.pitch * 4, k.z + f[1] * 3];
  }
  const q = view.shake * 0.4;
  view.track = { p: EC.p.map(v => v + (Math.random() - 0.5) * q), l: EC.l, w: 1, fov: tall ? (n === 2 ? 86 : 74) : n === 2 ? 66 : 56 };
  mineCam = true;
}
const wrapA = d => ((((d + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
const calmly = matchMedia('(prefers-reduced-motion:reduce)').matches;
function tags() {
  const L = [];
  [...$('lp').children].forEach((d, i) => {
    const k = demos[i];
    if (!k) return;
    const [x, y] = tagAt(k, true);
    d.style.opacity = k.p.g.visible ? 1 : 0;
    d.style.zIndex = Math.round(50 + k.z * 5);
    const t = d.textContent;
    if (d.said !== t) {
      d.said = t;
      d.size = [d.offsetWidth, d.offsetHeight];
    }
    L.push({ d, x, y, w: d.size[0], h: d.size[1], on: k.p.g.visible && d.size[0] > 0 });
  });
  // names that would cover each other are stacked: the penguin in front keeps its place, the rest move up
  L.sort((a, b) => b.y - a.y);
  L.forEach((a, i) => {
    let y = a.y;
    if (a.on) for (const b of L.slice(0, i)) if (b.on && Math.abs(a.x - b.x) < (a.w + b.w) / 2 && y > b.top - 2 && y - a.h < b.at) y = b.top - 2;
    a.d.up = (a.d.up || 0) + (y - a.y - (a.d.up || 0)) * 0.25;
    a.at = y;
    a.top = y - a.h;
    a.d.style.transform = `translate(${a.x.toFixed(1)}px,${(a.y + a.d.up).toFixed(1)}px) translate(-50%,-100%)`;
  });
}
filmCues.on = n => snd.film(n);
scenery.onLetter = top => {
  snd.thud(top ? 9 : 6);
};
scenery.onMenu = () => document.body.classList.add('on');
scenery.onBonk = () => {
  snd.thud(8);
  view.shake = Math.max(view.shake, 0.1);
};
function lobby() {
  if (!solo)
    naps = g.pl
      .filter(asleep)
      .map(p => p.id)
      .join(); // what the name tags are about to say, so presence() notices when that changes
  $('sign').hidden = $('codeRow').hidden = solo;
  $('lcode').textContent = code;
  $('bLink').hidden = !web || !mayPick();
  $('ltip').hidden = web;
  if (!solo) {
    setHash(code);
    keep(localStorage, 'lf-room', code);
  }
  $('t1').setAttribute('aria-pressed', turnly());
  $('t0').setAttribute('aria-pressed', !turnly());
  const on = g.set.pw.filter(Boolean).length;
  $('sum').textContent = [
    (n => (n > 1 ? n + ' maps, random' : MAPS[g.set.map].name))(MAPS.filter((_, i) => (g.set.maps >> i) & 1).length),
    g.set.team ? 'teams' : '',
    turnly() ? 'take turns' : 'all at once',
    g.set.wx ? WEATHER[g.set.wx].toLowerCase() : '',
    g.set.seal ? 'seal' : '',
    `first to ${g.set.win}`,
    g.set.pow && on ? `${on} superpower${on > 1 ? 's' : ''}` : 'no superpowers',
  ]
    .filter(Boolean)
    .join(', ');
  toggle('tPow', g.set.pow, () => tune({ pow: g.set.pow ? 0 : 1 }));
  $('riv').replaceChildren(
    ...rivals().map(t => {
      const d = document.createElement('div');
      d.textContent = t;
      return d;
    }),
  );
  $('riv').hidden = !$('riv').children.length;
  for (const [id, k] of [
    ['gores', 'gore'],
    ['spies', 'spy'],
    ['lens', 'len'],
  ])
    [...$(id).children].forEach((b, i) => b.setAttribute('aria-pressed', i === g.set[k]));
  toggle('tSeal', g.set.seal, () => tune({ seal: g.set.seal ? 0 : 1 }));
  toggle('tTeam', g.set.team, () => tune({ team: g.set.team ? 0 : 1 }));
  [...$('wxs').children].forEach((b, i) => b.setAttribute('aria-pressed', i === g.set.wx));
  toggle('tGive', g.set.give, () => tune({ give: g.set.give ? 0 : 1 }));
  $('pws').hidden = $('tGive').hidden = !g.set.pow;
  POWERS.forEach((_, i) => toggle('pw' + i, g.set.pw[i], () => tune({ pw: g.set.pw.map((v, j) => (j === i ? (v ? 0 : 1) : v)) })));
  if (g.set.gore && g.set.game < 2) readyBeasts();
  document.body.dataset.game = g.set.game;
  bag();
  [...$('games').children].forEach((b, i) => {
    b.hidden = !(g.set.pick === 1 && !solo && !g.nite ? inRoom(i) && Access.allowed(i) : mayOpen(i)) && i !== g.set.game;
    b.setAttribute('aria-pressed', i === g.set.game);
    b.querySelector('.votes').replaceChildren(
      ...(solo
        ? []
        : everybody()
            .map((p, o) => [p, o])
            .filter(([p]) => !p.b && saysOf(p.id).vt === i)
      ).map(([, o]) => {
        const d = document.createElement('i');
        paintC(d, o);
        return d;
      }),
    );
  });
  [...$('lvls').children].forEach((b, i) => b.setAttribute('aria-pressed', i === g.set.lvl));
  [...$('bms').children].forEach((b, i) => b.setAttribute('aria-pressed', i === g.set.bm));
  [...$('bmaps').children].forEach((b, i) => b.setAttribute('aria-pressed', i === g.set.bmap));
  $('bmaps').hidden = g.set.bm === 0 || g.set.bm === 4;
  $('bduo').hidden = g.set.bm !== 0;
  [...$('bduo').children].forEach((b, i) => b.setAttribute('aria-pressed', i === g.set.bpr));
  {
    const m = BRAWLS[g.set.bm];
    $('binfoP').src = `tex/mode${g.set.bm}.webp?v=${__V__}`;
    $('binfoT').textContent = g.set.bpr && m.pairs ? m.pairs : m.line;
    $('binfoF').textContent = (g.set.bpr && m.pairs ? m.factsP : m.facts).join('  ·  ');
  }
  $('bUV').setAttribute('aria-checked', !!g.set.gore);
  $('bUV').hidden = g.set.bm === 4;
  $('bHlp').setAttribute('aria-checked', !!g.set.bhp);
  $('bHlp').hidden = g.set.bm !== 0;
  tabs();
  [...$('mtns').children].forEach((b, i) => {
    const t = i && +keep(localStorage, `lf-best${i - 1}${g.set.len}`);
    b.dataset.best = t ? clockOf(t) : '';
  });
  for (const id of ['mtns', 'mtns2']) [...$(id).children].forEach((b, i) => b.setAttribute('aria-pressed', i === g.set.mtn));
  if (g.set.game === 3)
    $('sum').textContent = [
      g.set.bd ? `The board, ${Trip.TURNS[g.set.bt]} turns` : `${g.set.pn} games`,
      (n => (n === Mini.MINIS.length ? (g.set.bd ? '' : 'shuffled') : n === 1 ? 'one kind' : `from ${n} kinds`))(
        Mini.MINIS.filter((_, i) => (g.set.minis >> i) & 1).length,
      ),
      g.set.gore ? 'ultra violence and dirty jokes' : '',
    ]
      .filter(Boolean)
      .join(', ');
  else if (g.set.game === 2)
    $('sum').textContent = [
      g.set.cup > 1 ? `cup of ${g.set.cup} races` : 'one race',
      ['short', 'medium', 'long'][g.set.len] + ' course',
      g.set.gore ? 'ultra violence and dirty jokes' : '',
    ]
      .filter(Boolean)
      .join(', ');
  else if (g.set.game)
    $('sum').textContent = [
      `first to ${g.set.win} ${g.set.win > 1 ? 'wins' : 'win'}`,
      `${g.set.time} seconds a turn`,
      g.set.gore ? 'ultra violence and dirty jokes' : '',
    ]
      .filter(Boolean)
      .join(', ');
  const top = leads(),
    pick = mayPick(),
    byVote = g.set.pick === 1 && !solo && !g.nite,
    L0 = $('lobby');
  L0.classList.toggle('guest', !mayGame());
  $('drw').classList.toggle('guest', !mayGame());
  for (const id of ['bwrap', 'mtns', 'mpick']) $(id).inert = !mayGame();
  $('setB').inert = !pick;
  $('setB').classList.toggle('ro', !pick);
  $('setN').textContent = solo
    ? ''
    : top
      ? g.set.free
        ? 'Everyone in the room can change these.'
        : 'Only you, the host, can change these.'
      : pick
        ? `${bossName()} is letting everyone change these.`
        : `Only the host, ${bossName()}, can change these.`;
  $('setN').hidden = solo;
  people();
  redemo();
  $('sum').textContent = $('sum').textContent.replace(/^./, c => c.toUpperCase());
  $('lp').replaceChildren(
    ...everybody().map((p, o) => {
      const d = document.createElement('div'),
        n = document.createElement('span');
      paintC(d, o);
      if (p.id === pid) d.className = 'me';
      n.textContent = p.n;
      d.append(n);
      if (g.set.team && !g.set.game && o < g.pl.length) {
        d.style.setProperty('--t', TEAMS[o % 2].c);
        d.classList.add('tm');
      }
      if (!solo && p.id === g.boss) n.prepend(crest());
      const ok1 = !solo && !p.b && !asleep(p) && p.id !== g.boss && o < g.pl.length && isReady(p),
        s = p.b ? 'bot' : asleep(p) ? 'away' : isIdle(p) ? 'idle' : p.sit ? 'watching' : o >= g.pl.length ? 'up next' : ok1 ? 'ready' : '',
        w = '';
      if (ok1) d.classList.add('rdy');
      if (o >= g.pl.length) d.classList.add('wait');
      if (s || w) {
        const e = document.createElement('small');
        e.textContent = [s, w].filter(Boolean).join(', ');
        d.append(e);
      }
      return d;
    }),
  );
  $('bAdd').disabled = g.pl.length > 5;
  $('bLink').classList.toggle('calm', g.pl.filter(p => !p.b).length > 1);
  tags();
  $('bn').textContent = g.set.bots;
  // the same bots, right on the room screen. Snowbrawl fills every empty spot by itself, so there only how good they are matters
  $('botS').hidden = !pick || byVote;
  // One rule in every game: bots sit in the seats you give them, play like anyone else, and get up when a friend comes in.
  // Snowbrawl always needs full teams, so there the number is worked out for you.
  {
    const brawl = g.set.game === 4,
      full = ['games', 'seek'].includes(BRAWLS[g.set.bm].id) ? 12 : 6,
      people = brawl && full === 12 ? everybody().filter(p => !p.b && !p.sit).length : g.pl.filter(p => !p.b).length,
      n = brawl ? Math.max(0, full - people) : g.set.bots;
    $('botL').textContent = LVLS[g.set.lvl];
    $('botC').textContent = n;
    $('botM').disabled = brawl || !g.set.bots;
    $('botP').disabled = brawl || g.pl.length >= RULES.maxPlayers;
    $('botW').textContent = brawl
      ? n
        ? `${BRAWLS[g.set.bm].n} is always ${full} penguins, so ${n === 1 ? 'one bot joins' : n + ' bots join'} in. Friends take their places.`
        : 'Every place is taken by a friend, so no bots this time.'
      : n
        ? `${n === 1 ? 'One bot plays' : n + ' bots play'} every round. A friend who joins a full game takes a bot’s place.`
        : people < 2
          ? 'Start on your own and three bots join in.'
          : 'No bots: just the friends in this room.';
  }
  [...$('maps').children].forEach((b, i) => b.setAttribute('aria-pressed', !!((g.set.maps >> i) & 1)));
  for (const [k, , , , , u] of SL) {
    const r = $('s-' + k);
    if (document.activeElement !== r) r.value = g.set[k];
    r.nextSibling.textContent = r.value + u;
  }
  const few = g.pl.length < 2 && g.set.game !== 4; // starting alone brings three bots
  const men = g.pl.filter(p => !p.b && !asleep(p) && !isIdle(p)),
    yes = men.filter(isReady).length,
    seat = mine() >= 0,
    queue = (g.bench || []).filter(p => !p.sit).findIndex(p => p.id === pid),
    allOk = allReady();
  $('bStart').classList.toggle('gold', pick);
  $('bStart').classList.toggle('yes', !pick && !!mineSays.rdy);
  $('bStart').disabled = pick ? g.set.go === 1 && !solo && !few && !allOk && !g.cd : !seat && !mineSays.sit;
  $('bStart').textContent = !pick
    ? mineSays.sit
      ? 'Join in'
      : !seat
        ? queue < 0
          ? 'This room is full'
          : queue
            ? `You’re number ${queue + 1} in line`
            : 'You’re next in line'
        : mineSays.rdy
          ? 'Ready!'
          : 'I’m ready'
    : g.cd
      ? 'Stop the countdown'
      : few
        ? 'Start with three bots'
        : 'Start';
  // the strip that says what is next, for everybody
  $('nowI').innerHTML = $('games').children[g.set.game].querySelector('i').innerHTML;
  $('nowT').textContent = byVote ? 'Vote for the next game' : GAMES[g.set.game];
  const E1 = solo && First.first(First.KEYS[g.set.game]) && First.EASY[First.KEYS[g.set.game]];
  $('nowS').textContent = E1
    ? ['An easy first game', '', 'One easy race to start', '', 'Deathmatch, easy bots'][g.set.game]
    : byVote
    ? 'Most votes wins'
    : g.set.pick === 2 && !solo && !g.nite
      ? g.tp === pid
        ? 'Your turn to choose'
        : `${nameOf(g.tp) || 'Somebody'} is choosing`
      : g.set.game === 4
        ? BRAWLS[g.set.bm].n
        : $('sum').textContent;
  $('nowA').textContent = byVote ? 'Vote' : mayGame() ? 'Change' : 'Rules';
  $('drwT').textContent = byVote ? 'Vote' : 'What’s next?';
  $('niteS').hidden = !g.nite;
  if (g.nite)
    $('niteT').replaceChildren(
      `${g.nite.tri ? 'The Triple' : 'Game night'}: ${g.nite.i + 1} of ${g.nite.L.length}`,
      Object.assign(document.createElement('small'), { textContent: standings(g.nite) || 'Everybody starts on zero' }),
    );
  $('niteK').hidden = !top;
  $('bTri').hidden = !top || solo || !!g.nite || !Access.TRI.every(i => inRoom(i));
  votePanel();
  miniSync();
  $('iceW').hidden = !top || solo;
  $('hstO').hidden = !top || solo;
  $('bHst').hidden = !pick;
  if (!pick) $('hst').hidden = true;
  $('hstS').textContent = `${$('botC').textContent === '0' ? 'No bots' : $('botC').textContent === '1' ? '1 bot' : $('botC').textContent + ' bots'}, ${LVLS[g.set.lvl].toLowerCase()}`;
  $('gaT').hidden = !canType();
  if (!$('nit').hidden) nightPlan();
  const late = g.pl.filter(p => !p.b && !asleep(p) && !isIdle(p) && !isReady(p));
  $('lag').hidden = solo || !pick || !!g.cd || !late.length;
  $('lagT').textContent = `Waiting on ${late
    .slice(0, 2)
    .map(p => p.n)
    .join(', ')}${late.length > 2 ? ` and ${late.length - 2} more` : ''}`;
  if (g.why && whySeen !== g.why.k) {
    if (whySeen !== null) {
      hail(`Stopped: ${g.why.t}`);
      snd.squeak(2);
    }
  }
  whySeen = g.why?.k || '';
  const ch = solo || mutedByHost(pid) ? 0 : g.set.chat;
  $('say').hidden = !canType();
  $('bChat').hidden = !ch;
  $('quick').hidden = !(ch === 1 || (ch === 2 && !Talk.can));
  $('talkB').classList.toggle('off', !canType());
  for (const b of $('tray').querySelectorAll('.qk')) b.hidden = !solo && !ch;
  $('bTypeT').hidden = true; // the box is right there
  chatList();
  rules();
  if (!solo && men.length > 1 && (pick || (seat && !mineSays.sit))) {
    const e = document.createElement('small');
    e.textContent = !pick
      ? g.set.go === 2
        ? 'It starts when everyone is ready'
        : `Waiting for ${bossName()} to start`
      : g.cd
        ? ''
        : yes === men.length
          ? 'Everyone is ready'
          : '';
    if (e.textContent) $('bStart').append(e);
  }
  raise();
}
let whySeen = null,
  nudgeAt = -9;
$('niteK').onclick = () => {
  snd.pick();
  ask('nite', { op: 'skip' });
};
$('lagB').onclick = () => {
  if (now() - nudgeAt < 5) return hail('Give them a moment');
  nudgeAt = now();
  const L = g.pl.filter(p => !p.b && !asleep(p) && !isReady(p)).map(p => p.id);
  net.fast({ nu: [Math.round(now() * 1000), L] });
  snd.pick();
  hail('Nudged');
};
// Someone in charge would like you to get on with it.
let nudged = -9;
function nudge(id, m) {
  if (
    g?.ph !== 'lobby' ||
    (id !== g.boss && !g.co?.includes(id) && !g.set.free) ||
    !Array.isArray(m?.[1]) ||
    !m[1].includes(pid) ||
    now() - nudged < 3
  )
    return;
  nudged = now();
  hail(`${nameOf(id)} is waiting for you`);
  Shelf.buzz([80, 60, 80, 60, 160]);
  snd.pick();
  const b = $('bStart');
  b.classList.remove('nudge');
  void b.offsetWidth;
  b.classList.add('nudge');
}
// The camera looks lower the taller the buttons are, so the penguins and their names stay in the gap above them.
function raise() {
  if (g?.ph !== 'lobby') return;
  const h = $('lobby').querySelector('.post').offsetHeight;
  view.lift = innerWidth < innerHeight && h ? Math.max(0, h - 60) : 0;
}
const crest = () => {
  const s = document.createElement('i');
  s.className = 'cr';
  s.innerHTML =
    '<svg viewBox="0 0 24 20" aria-label="Host"><path d="M2 18 1 5l6 5 5-9 5 9 6-5-1 13z" fill="#ffc51f" stroke="#0b2b3c" stroke-width="2" stroke-linejoin="round"/></svg>';
  return s;
};
let shown = false,
  knocked = false,
  hailT;
function hail(t) {
  const d = $('hail');
  d.textContent = t;
  d.className = '';
  void d.offsetWidth;
  d.className = 'on';
  document.body.classList.add('hailing');
  clearTimeout(hailT);
  hailT = setTimeout(() => {
    d.className = '';
    document.body.classList.remove('hailing');
  }, 3200);
}
// ---- who is in the room, and what the host can do about it ----------------------------------
let sure = '';
// Everything that can be done about somebody: [words, key, what it does, whether to ask twice]
function dealings(p, o) {
  const A = [],
    add = (t, id, f, check) => A.push([t, id + p.id, f, check]),
    me = p.id === pid,
    top = leads(),
    seat = o >= 0 && o < g.pl.length,
    room = g.ph === 'lobby',
    line = (g.bench || []).filter(q => !q.sit);
  if (me && !solo) add(mineSays.sit ? 'Join in' : 'Sit out', 's', () => sitOut(!mineSays.sit));
  if (!me && !p.b) add(muted.has(p.id) ? 'Unmute' : 'Mute', 'm', () => hush(p.id));
  if (!solo && room && seat && g.set.team && !g.set.game && (me || mayPick()))
    add('Switch side', 't', () => ask('side', { id: p.id, s: 1 - (o % 2) }));
  if (top && !solo && !p.b) {
    if (!me) add(mutedByHost(p.id) ? 'Unmute for everyone' : 'Mute for everyone', 'M', () => ask('mute', p.id));
    if (room && seat && line.length) add(`Swap with ${line[0].n}`, 'x', () => ask('trade', [p.id, line[0].id]));
    if (room && !seat && !p.sit) {
      if (line[0]?.id !== p.id) add('Next in line', 'f', () => ask('front', p.id));
      const out = [...g.pl].filter(q => !q.b && q.id !== g.boss).sort((a, b) => (g.st?.[b.id] || 0) - (g.st?.[a.id] || 0))[0];
      if (out) add(`Swap with ${out.n}`, 'x', () => ask('trade', [p.id, out.id]));
    }
    if (!me && awake(p.id)) add('Make host', 'l', () => ask('lead', p.id), true);
    if (!me) add(g.co?.includes(p.id) ? 'Stop co-hosting' : 'Make co-host', 'c', () => ask('co', p.id));
  }
  if (top && !me && (!p.b || room)) add('Remove', 'k', () => (p.b ? tune({ bots: Math.max(0, g.set.bots - 1) }) : ask('kick', p.id)), true);
  return A;
}
function people() {
  const top = leads() && !solo;
  const wait = watching(),
    count = g.pl.length + wait.length;
  $('bPplN').textContent = count;
  $('bPpl').setAttribute('aria-label', `Players, ${count}`);
  $('pplT').textContent = solo ? 'Players' : `In the room: ${count}`;
  $('bRul2').hidden = !top;
  rules();
  $('goneL').replaceChildren(
    ...(top ? g.gone || [] : []).map(w => {
      const b = document.createElement('button');
      b.textContent = `Let ${w.n} back in`;
      b.onclick = () => ask('back', w.id);
      return b;
    }),
  );
  $('bAdd').hidden = !mayPick() || g.ph !== 'lobby';
  $('bEnd2').hidden = !top || g.ph === 'lobby';
  $('pplN').hidden = solo || top;
  $('pplN').textContent = `${bossName()} is the host.`;
  $('bQR').hidden = solo || !web;
  const row = (p, o) => {
    const li = document.createElement('li'),
      dot = document.createElement('i'),
      n = document.createElement('span'),
      s = document.createElement('small'),
      seat = o < g.pl.length,
      me = p.id === pid,
      sil = muted.has(p.id);
    if (o >= 0) paintC(li, o);
    else li.style.setProperty('--c', COLORS[p.c] || '#8aa');
    n.textContent = p.n;
    if (!solo && p.id === g.boss) n.prepend(crest());
    s.textContent = [
      me ? 'you' : p.b ? 'bot' : asleep(p) ? 'away' : isIdle(p) ? 'idle' : '',
      !solo && p.id === g.boss ? 'host' : g.co?.includes(p.id) ? 'co-host' : '',
      seat && g.set.team && !g.set.game ? TEAMS[o % 2].n : '',
      mutedByHost(p.id) ? 'muted' : sil ? 'muted by you' : '',
      p.w ? `${p.w} ${p.w > 1 ? 'wins' : 'win'} tonight` : '',
      p.b || me || asleep(p) ? '' : bars(p.id),
    ]
      .filter(Boolean)
      .join(', ');
    n.append(s);
    li.append(dot, n);
    const A = dealings(p, o);
    const button = ([t, key, f, check]) => {
      const b = document.createElement('button');
      b.textContent = sure === key ? 'Sure?' : t;
      if (sure === key) b.className = 'sure';
      b.onclick = () => {
        if (check && sure !== key) {
          sure = key;
          people();
          setTimeout(() => {
            if (sure === key) {
              sure = '';
              if (g) people();
            }
          }, 3000);
          return;
        }
        sure = '';
        f();
        people();
      };
      return b;
    };
    // one choice gets a button; more than one hides behind a tap, so the list stays short
    if (A.length === 1) li.append(button(A[0]));
    else if (A.length) {
      const m = document.createElement('button');
      m.textContent = openP === p.id ? 'Close' : 'Options';
      m.onclick = () => {
        openP = openP === p.id ? '' : p.id;
        people();
      };
      li.append(m);
      if (openP === p.id) {
        const d = document.createElement('div');
        d.className = 'acts';
        d.append(...A.map(button));
        li.append(d);
      }
    }
    return li;
  };
  const head = t => {
    const h = document.createElement('h3');
    h.textContent = t;
    return h;
  };
  const all = everybody(),
    line = wait.filter(p => !p.sit),
    sat = wait.filter(p => p.sit),
    on = p =>
      row(
        p,
        all.findIndex(q => q.id === p.id),
      );
  $('pplL').replaceChildren(
    ...g.pl
      .map((p, o) => [p, o])
      .sort((a, b) => (b[0].w || 0) - (a[0].w || 0) || a[1] - b[1])
      .map(([p, o]) => row(p, o)),
    ...(line.length ? [head('Up next'), ...line.map(on)] : []),
    ...(sat.length ? [head('Just watching'), ...sat.map(on)] : []),
  );
}
let openP = '';
function sitOut(on) {
  declare({ sit: on ? 1 : null, rdy: null });
  if (isHost() && g.ph === 'lobby') push(seats());
}
// ---- the host's rules for the room ----------------------------------------------------------------
const RULE = {
  chat: ['Off', 'Quick phrases', 'Typing'],
  pick: ['The host', 'Most votes', 'Take turns'],
  cam: ['Everyone chooses', 'Far', 'Close', 'First person'],
  go: ['Any time', 'When all are ready', 'By itself when ready'],
};
for (const d of $('rul').querySelectorAll('[data-k]'))
  d.append(
    ...RULE[d.dataset.k].map((t, i) => {
      const b = document.createElement('button');
      b.className = 'seg';
      b.textContent = t;
      b.onclick = () => {
        snd.tick();
        tune({ [d.dataset.k]: i });
      };
      return b;
    }),
  );
$('doorW').append(
  ...['Anyone with the code', 'Knock first', 'Nobody new'].map((t, i) => {
    const b = document.createElement('button');
    b.className = 'seg';
    b.textContent = t;
    b.onclick = () => {
      snd.tick();
      ask('lock', i);
    };
    return b;
  }),
);
function rules() {
  for (const d of $('rul').querySelectorAll('[data-k]')) [...d.children].forEach((b, i) => b.setAttribute('aria-pressed', i === g.set[d.dataset.k]));
  $('tSwear').setAttribute('aria-checked', !g.set.swear);
  $('tRot').setAttribute('aria-checked', !!g.set.rot);
  [...$('doorW').children].forEach((b, i) => b.setAttribute('aria-pressed', i === (g.lock ? (g.kn ? 1 : 2) : 0)));
  $('tFree').setAttribute('aria-checked', !!g.set.free);
  $('bShuf').hidden = !(g.set.team && !g.set.game);
  $('bZero').hidden = !everybody().some(p => p.w);
  if (!leads()) $('rul').hidden = true;
}
// Whole sets of rules, kept on this phone under a name: "Family night", "No mercy".
const houses = () => {
  try {
    const L = JSON.parse(keep(localStorage, 'lf-house') || '[]');
    return Array.isArray(L) ? L.filter(h => typeof h?.n === 'string' && h.set).slice(0, 6) : [];
  } catch {
    return [];
  }
};
function houseList() {
  $('houL').replaceChildren(
    ...houses().map((h, i) => {
      const li = document.createElement('li'),
        put = (t, f) => {
          const b = document.createElement('button');
          b.textContent = t;
          b.onclick = () => f(b);
          li.append(b);
        };
      li.append(Object.assign(document.createElement('span'), { textContent: h.n }));
      put('Use', () => {
        snd.pick();
        const { game, bots, lab, ...s } = clean(h.set);
        tune(g.ph === 'lobby' ? s : Object.fromEntries(ROOM.filter(k => k !== 'lab').map(k => [k, s[k]])));
        hail(g.ph === 'lobby' ? `${h.n} rules are on` : `${h.n}: chat and room rules are on`);
      });
      put('Delete', b => {
        if (b.textContent !== 'Sure?') return (b.textContent = 'Sure?');
        keep(localStorage, 'lf-house', JSON.stringify(houses().filter((_, j) => j !== i)));
        houseList();
      });
      return li;
    }),
  );
}
$('houB').onclick = () => {
  const n = $('houN').value.trim().slice(0, 18);
  if (!n) return $('houN').focus();
  const L = houses().filter(h => h.n.toLowerCase() !== n.toLowerCase());
  if (L.length > 5) return hail('Six is the most. Delete one first');
  keep(localStorage, 'lf-house', JSON.stringify([...L, { n, set: g.set }]));
  $('houN').value = '';
  $('houN').blur();
  snd.pick();
  hail(`Saved as ${n}`);
  houseList();
};
houseList();
$('tSwear').onclick = () => tune({ swear: g.set.swear ? 0 : 1 });
$('tRot').onclick = () => tune({ rot: g.set.rot ? 0 : 1 });
$('bShuf').onclick = () => {
  snd.pick();
  ask('shuffle');
};
$('bZero').onclick = () => ask('zero');
const lift = (id, on) => {
  audio();
  snd.tick();
  $(id).hidden = !on;
};
for (const id of ['drw', 'nit', 'rul', 'chat', 'hst']) {
  $(id).querySelector('[data-x]').onclick = () => lift(id, false);
  $(id).onclick = e => {
    if (e.target === $(id)) $(id).hidden = true;
  };
}
$('bRul').onclick = $('bRul2').onclick = () => {
  rules();
  lift('rul', true);
};
$('bHst').onclick = () => lift('hst', true);
$('now').onclick = () => {
  if (mayGame() || (g.set.pick === 1 && !solo && !g.nite)) lift('drw', true);
  else sheet(true);
};
// ---- game night: a list of games, played in order, with one winner at the end -----------------------------
let plan = [];
function nightPlan() {
  const on = g?.nite,
    L = on ? on.L : plan;
  $('niteL').replaceChildren(
    ...L.map((n, i) => {
      const li = document.createElement('li'),
        t = document.createElement('span');
      t.textContent = GAMES[n];
      li.append(t);
      const from = on ? on.i : 0,
        put = (t, f) => {
          const b = document.createElement('button');
          b.textContent = t;
          b.onclick = f;
          li.append(b);
        };
      if (i < from) li.className = 'done';
      if (on && i === from) t.append(Object.assign(document.createElement('small'), { textContent: 'Next up' }));
      if (i > from)
        put('Up', () => {
          if (on) return ask('nite', { op: 'up', at: i });
          [plan[i - 1], plan[i]] = [plan[i], plan[i - 1]];
          nightPlan();
        });
      if (i >= from)
        put('Remove', () => {
          if (on) return ask('nite', { op: 'del', at: i });
          plan.splice(i, 1);
          nightPlan();
        });
      return li;
    }),
  );
  $('niteR').hidden = !!on;
  [...$('niteA').children].forEach((b, i) => (b.hidden = !(mayOpen(i) && inRoom(i))));
  $('niteGo').textContent = on ? 'Stop game night' : 'Start game night';
  $('niteGo').disabled = !on && !plan.length;
}
$('niteA').append(
  ...GAMES.map((t, i) => {
    const b = document.createElement('button');
    b.className = 'seg';
    b.textContent = '+ ' + t;
    b.onclick = () => {
      snd.tick();
      if (g?.nite) return ask('nite', { op: 'add', i });
      if (plan.length < 10) plan.push(i);
      nightPlan();
    };
    return b;
  }),
);
$('niteR').onclick = () => {
  plan = [...Access.TRI].sort(() => Math.random() - 0.5);
  snd.box();
  nightPlan();
};
$('niteGo').onclick = () => {
  ask('nite', g.nite ? null : plan);
  if (!g.nite || solo) $('nit').hidden = $('drw').hidden = $('hst').hidden = true;
  setTimeout(() => g && nightPlan(), 300);
};
$('bTri').onclick = () => {
  snd.box();
  ask('nite', 'triple');
  hail('Three games, one winner');
};
$('bNite').onclick = () => {
  nightPlan();
  lift('nit', true);
};
const standings = N =>
  Object.keys(N.pts)
    .sort((a, b) => N.pts[b] - N.pts[a])
    .map(id => `${id === pid ? 'You' : N.n[id][0]} ${N.pts[id]}`)
    .join(', ');
let crowned = '';
function crowning(prev) {
  const c = g.crown;
  if (!c || crowned === c.k) return;
  const late = !crowned && !prev;
  crowned = c.k;
  if (late) return;
  const won = c.who.includes(pid);
  setTimeout(() => {
    if (g?.ph !== 'lobby') return;
    champ('game night', { n: c.who.length > 1 ? c.n.join(' and ') : won ? 'You' : c.n[0], you: won || c.who.length > 1, c: c.c });
    snd.win();
    everybody().forEach((p, i) => c.who.includes(p.id) && crowdOf(p.id) && danceOn(p.id, 0));
    if (won) cheer(earn(60));
  }, 900);
}
// ---- chat --------------------------------------------------------------------------------------------
const muted = new Set(JSON.parse(keep(sessionStorage, 'lf-mute') || '[]')),
  myPace = Talk.pace(),
  paces = new Map(),
  chatGot = new Map(),
  chatL = [];
let unread = 0,
  chatN = Date.now();
const canType = () => !solo && Talk.can && g?.set.chat === 2 && !mutedByHost(pid);
function hush(id) {
  muted.has(id) ? muted.delete(id) : muted.add(id);
  keep(sessionStorage, 'lf-mute', JSON.stringify([...muted]));
}
function logChat(id, t) {
  const p = everybody().find(q => q.id === id);
  chatL.push({ id, n: id === pid ? 'You' : nameOf(id) || 'Somebody', c: COLORS[p?.c] || '#8aa', t });
  if (chatL.length > 30) chatL.shift();
  if ($('chat').hidden && id !== pid) unread++;
  chatList();
}
function chatList() {
  $('chatN').hidden = !unread;
  $('chatN').textContent = unread > 9 ? '9+' : unread;
  $('chatF').hidden = !canType();
  $('chatS').textContent = canType()
    ? 'Scrambled on the way, so only this room can read it.'
    : mutedByHost(pid)
      ? `${bossName()} has muted you.`
      : g?.set.chat
        ? `${bossName()} has typing switched off.`
        : `${bossName()} has chat switched off.`;
  if ($('chat').hidden) return;
  const L = $('chatL');
  L.replaceChildren(
    ...(chatL.length
      ? chatL.map(m => {
          const li = document.createElement('li'),
            b = document.createElement('b');
          li.style.setProperty('--c', m.c);
          b.textContent = m.n;
          li.append(b, m.t);
          return li;
        })
      : [Object.assign(document.createElement('li'), { className: 'none', textContent: 'Nobody has said anything yet.' })]),
  );
  L.scrollTop = 1e6;
}
// A bubble over whoever said it; somebody who is only watching a game shows up in the news line instead.
function sayAs(id, t, secs) {
  const o = (g.ph === 'lobby' ? everybody() : g.pl).findIndex(p => p.id === id);
  if (o >= 0) talk(o, t, secs);
  else feed(`${id === pid ? 'You' : nameOf(id)}: ${t}`);
}
function sayQuick(i) {
  if (!g?.set.chat && !solo) return hail('Chat is switched off');
  if (mutedByHost(pid)) return hail(`${bossName()} has muted you`);
  if (!myPace(now() * 1000)) return hail('Slow down a moment');
  logChat(pid, QUICK[i]);
  sayAs(pid, QUICK[i]);
  em = { n: Date.now(), i: 100 + i };
  if (!solo) net.publish({ em });
}
// Gather up: everybody to the fire, and what the host has to say across every screen.
let gatherN = Date.now(),
  gatherAt = -9;
const gatherGot = new Map();
function gathering(n, t) {
  for (const o of document.querySelectorAll('.ov')) o.hidden = true;
  $('ppl').hidden = $('set').hidden = $('pok').hidden = true;
  $('gatN').textContent = t ? n : `${n} says`;
  $('gatT').textContent = t || 'Gather up!';
  const d = $('gat');
  d.hidden = false;
  d.className = '';
  void d.offsetWidth;
  d.className = 'on';
  clearTimeout(gathering.t);
  gathering.t = setTimeout(() => (d.hidden = true), t ? 6500 : 3600);
  snd.arrive();
  Shelf.buzz([60, 50, 60, 50, 120]);
  if (g.mg) return;
  chase = null;
  const L = everybody();
  L.forEach((p, i) => (p.id === pid || (p.b && isHost())) && gather(p.id, i));
  if (meAt() >= 0) hangSay('at', pid);
}
$('gat').onclick = () => ($('gat').hidden = true);
$('gaB').onclick = async () => {
  if (now() - gatherAt < 5) return hail('Give them a moment');
  gatherAt = now();
  const t = canType() ? Talk.tidy($('gaT').value, g.set.swear) : '';
  $('gaT').value = '';
  $('gaT').blur();
  gathering(nameOf(pid), t);
  if (solo) return;
  const n = Math.max(++gatherN, Date.now()),
    to = t ? away().filter(p => p.pk && letIn(p.pid)) : [];
  gatherN = n;
  if (t) logChat(pid, t);
  const plain = away()
    .filter(p => !to.includes(p))
    .map(p => p.pid);
  if (plain.length) net.fast({ ga: [n, plain] });
  for (let i = 0; i < to.length; i += 5) {
    const m = {
      ga: [
        n,
        await Talk.seal(
          t,
          to.slice(i, i + 5).map(p => [p.pid, p.pk]),
        ),
      ],
    };
    net.fast(m);
    setTimeout(() => net.fast(m), 900);
  }
};
async function gathered(id, m) {
  if (g?.ph !== 'lobby' || (id !== g.boss && !g.co?.includes(id)) || !Array.isArray(m) || !Number.isFinite(m[0]) || (gatherGot.get(id) || 0) >= m[0])
    return;
  const c = Array.isArray(m[1]) ? (m[1].includes(pid) ? '' : null) : m[1]?.[pid];
  if (typeof c !== 'string') return;
  gatherGot.set(id, m[0]);
  const t = c && canType() && !silent(id) ? Talk.tidy(await Talk.unseal(c, away().find(p => p.pid === id)?.pk), g?.set.swear) : '';
  if (g?.ph !== 'lobby') return;
  if (t) logChat(id, t);
  gathering(nameOf(id), t || '');
}
for (const [b, k] of [
  ['mgUp', 'up'],
  ['mgKing', 'king'],
])
  $(b).onclick = () => {
    snd.pick();
    ask('mini', k);
  };
$('mgX').onclick = () => ask('mini', null);
async function sayTyped(box) {
  const t = Talk.tidy(box.value, g?.set.swear);
  if (!t || !canType()) return;
  if (!myPace(now() * 1000)) return hail('Slow down a moment');
  box.value = '';
  logChat(pid, t);
  sayAs(pid, t, 3.6);
  const to = away().filter(p => p.pk && letIn(p.pid)),
    n = ++chatN;
  for (let i = 0; i < to.length; i += 5) {
    const c = await Talk.seal(
        t,
        to.slice(i, i + 5).map(p => [p.pid, p.pk]),
      ),
      m = { ch: [n, c] };
    net.fast(m);
    setTimeout(() => net.fast(m), 900); // once more, in case it got lost
  }
}
async function heardChat(id, m) {
  if (!Array.isArray(m) || !Number.isFinite(m[0]) || typeof m[1]?.[pid] !== 'string' || (chatGot.get(id) || 0) >= m[0]) return;
  chatGot.set(id, m[0]);
  if (!canType() || silent(id)) return;
  if (!paces.has(id)) paces.set(id, Talk.pace());
  if (!paces.get(id)(now() * 1000)) return;
  const from = away().find(p => p.pid === id),
    t = Talk.tidy(await Talk.unseal(m[1][pid], from?.pk), g?.set.swear);
  if (!t || !g || !canType()) return;
  logChat(id, t);
  sayAs(id, t, 3.6);
}
for (const id of ['say', 'say2'])
  $(id).onkeydown = e => {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      sayTyped($(id));
    }
  };
$('bSay').onclick = () => sayTyped($('say2'));
$('bChat').onclick = () => openChat();
function openChat() {
  unread = 0;
  lift('chat', true);
  chatList();
}
$('quick').append(
  ...QUICK.map((t, i) => {
    const b = document.createElement('button');
    b.textContent = t;
    b.onclick = () => sayQuick(i);
    return b;
  }),
);
Talk.half.then(h => {
  myHalf = h || null;
  if (code && !solo) net.publish({ pk: myHalf });
});
// Keep what you are typing above the keyboard.
visualViewport?.addEventListener('resize', () => {
  const k = Math.max(0, innerHeight - visualViewport.height - visualViewport.offsetTop);
  for (const id of ['lobby', 'chat']) $(id).style.paddingBottom = k > 60 ? k + 8 + 'px' : '';
});
$('bPpl').onclick = $('bPpl2').onclick = () => {
  audio();
  menu(false);
  people();
  $('ppl').hidden = false;
};
$('pplX').onclick = () => {
  $('ppl').hidden = true;
};
$('ppl').onclick = e => {
  if (e.target === $('ppl')) $('ppl').hidden = true;
};
$('tFree').onclick = () => tune({ free: g.set.free ? 0 : 1 });
let endT = 0;
const endIt = e => {
    const b = e.currentTarget;
    if (now() - endT > 3) {
      endT = now();
      b.textContent = solo ? 'Tap again to stop' : 'Tap again to end it for everyone';
      b.classList.add('sure');
      setTimeout(() => {
        b.textContent = endWord();
        b.classList.remove('sure');
      }, 3000);
      return;
    }
    endT = 0;
    menu(false);
    $('ppl').hidden = true;
    ask('end');
  },
  endWord = () => (solo ? 'Stop and go back to the room' : 'End game, back to the room');
$('bEnd').onclick = $('bEnd2').onclick = endIt;
// The end of a game: the host decides what is next, and everyone else sees who they are waiting for.
function after() {
  if (!g || (g.ph !== 'over' && !(g.ph === 'round' && g.set.game >= 2))) return;
  const pick = mayPick(),
    over = g.ph === 'over',
    left = Math.max(0, Math.ceil(OVER - (now() - gAt))),
    t = over ? (pick ? `Back to the room in ${left}` : `Waiting for ${bossName()}. Back to the room in ${left}`) : '';
  for (const id of ['endN', 'endN2'])
    if ($(id).textContent !== t) {
      $(id).textContent = t;
      $(id).hidden = !t;
    }
  $('bAgain').hidden = $('bRoom').hidden = $('bRoom2').hidden = !pick;
  $('mtns3').inert = !pick;
  if (!pick) $('omap').hidden = true;
  $('bNext').hidden = !pick && over;
  $('bPals').hidden = $('bPals2').hidden = !(solo && over && !offline);
  clipUp();
  for (const id of ['swp', 'swp2']) {
    const on = pick && over && !g.nite && (solo || g.set.pick !== 1);
    if ($(id).hidden === on) $(id).hidden = !on;
    if (on) for (const b of $(id).querySelectorAll('button')) b.hidden = +b.dataset.i === g.set.game;
  }
}
function home() {
  if ($('home').hidden) return;
  island();
  const link = web && First.invited(location.hash),
    gone = !!link && link.code === empty,
    inv = !gone && link?.code,
    fresh = newcomer();
  playUp(!!inv);
  $('bInvite').hidden = !link;
  $('bInvite').classList.toggle('gold', !gone);
  $('rowCode').hidden = !!inv;
  const room = keep(localStorage, 'lf-room'),
    back = !inv && /^[A-Z]{4}$/.test(room || '');
  $('bBack').hidden = !back;
  $('bBack').textContent = 'Back to room ' + room;
  $('playT').textContent = inv || back ? 'New room' : 'Play';
  $('bSolo').textContent = fresh ? 'With friends' : 'With bots';
  $('bCreate').classList.toggle('gold', !inv && !back);
  $('bSolo').hidden = !!inv || offline;
  $('bCode').disabled = $('bJoin').disabled = offline;
  if (!inv && !$('rowCode').dataset.open) $('rowCode').hidden = true;
  $('bCode').hidden = !!inv || !!$('rowCode').dataset.open;
  $('rowTwo').hidden = $('bCode').hidden && $('bSolo').hidden;
  $('rowTwo').classList.toggle('two', !$('bCode').hidden && !$('bSolo').hidden);
  const wait = code && knocked;
  $('bInvite').classList.toggle('ask', !!wait);
  if (wait) $('bInvite').hidden = false;
  if (gone && !wait) $('bInvite').textContent = 'Wait in room ' + link.code;
  if (inv || wait) $('bInvite').textContent = wait ? `Asking ${knocked} to let you in. Tap to stop` : joinAt ? 'Joining…' : 'Join room ' + inv;
  for (const b of ['bInvite', 'bBack', 'bCreate', 'bJoin']) $(b).disabled = !!joinAt;
  const games = net.peers().filter(p => p.code && valid(p.g) && p.g.host === p.pid);
  $('open').replaceChildren(
    ...games.slice(0, 4).map(p => {
      const b = document.createElement('button'),
        s = document.createElement('span');
      b.append(`Join ${String(p.nick).slice(0, 12)}’s game`);
      s.textContent = p.g.pl.length + ' in';
      b.append(s);
      b.onclick = () => join(String(p.code));
      return b;
    }),
  );
}
$('bBack').onclick = () => withName(() => join(keep(localStorage, 'lf-room')))();
$('bInvite').onclick = () =>
  code && knocked
    ? leave()
    : withName(() => {
        const w = !!empty;
        join(invite());
        waitIn = w;
        home();
      })();
addEventListener('hashchange', () => {
  empty = null;
  if (!g) home();
});
const roomLink = () => location.origin + location.pathname + First.inviteTo(code, nick(), g?.set.game ?? 0);
$('bLink').onclick = async () => {
  const url = roomLink(),
    b = $('bLink');
  try {
    if (navigator.share) return await navigator.share({ title: 'Pen Island', text: 'Come play Pen Island', url });
    await navigator.clipboard.writeText(url);
    b.textContent = 'Link copied';
  } catch (e) {
    if (e?.name === 'AbortError') return;
    b.textContent = 'Copy it from the address bar';
  }
  setTimeout(() => (b.textContent = 'Send link'), 2500);
};
$('t1').onclick = () => tune({ turns: 1 });
$('t0').onclick = () => tune({ turns: 0 });
$('nick').onchange = () => {
  keep(localStorage, 'lf-nick', nick());
  me();
};
// ---- the front page's row of games, today's challenges and the trophy shelf ----------------------------
const chosen = () => {
  // what Play starts: the last game somebody picked, if this phone may still open it
  try {
    const i = JSON.parse(keep(localStorage, 'lf-set5') || '{}').game;
    return Access.allowed(i) ? i : 0;
  } catch {
    return 0;
  }
};
function choose(i) {
  try {
    const s = JSON.parse(keep(localStorage, 'lf-set5') || '{}');
    keep(localStorage, 'lf-set5', JSON.stringify({ ...DEFAULTS, ...s, game: i }));
  } catch {}
}
const HCARDS = { 0: ['Knock them off', 'v1_slide'], 2: ['Race to the bottom', 'v1_dash'], 4: ['Win the snowball war', 'v1_brawl'], 1: ['Get rid of your cards', 'v1_cards'] };
// Everybody gets the four games of v1. The owner gets every game made so far, and a tester the ones switched on for them.
function gamesUp() {
  const L = [...Access.V1.map(i => ({ game: i, n: GAMES[i], s: HCARDS[i][0], pic: HCARDS[i][1] })), ...Access.mine().map(x => ({ ...x, pic: 'v1_' + x.k }))];
  $('hgames').classList.toggle('all', L.length > 4);
  $('hgames').classList.toggle('four', L.length === 4);
  $('hgames').replaceChildren(
    ...L.map(x => {
      const c = document.createElement('button'),
        b = document.createElement('b'),
        s = document.createElement('small');
      if (x.page) c.setAttribute('aria-label', `Open ${x.n}`);
      else c.dataset.i = x.game;
      c.style.backgroundImage = `url(tex/${x.pic}.webp?v=${PICS})`;
      b.append(x.n);
      s.textContent = x.s;
      c.append(b, s);
      c.onclick = () => {
        audio();
        snd.pick();
        if (x.page) return void (location.href = x.page); // a game with a page of its own opens at once
        choose(x.game);
        playUp();
      };
      return c;
    }),
  );
  playUp();
}
function playUp(inv = !!(web && invite())) {
  const i = chosen();
  for (const c of $('hgames').children) if (c.dataset.i) c.setAttribute('aria-pressed', !inv && +c.dataset.i === i);
  $('hgames').hidden = inv;
  $('playW').textContent = offline || (!inv && newcomer()) ? `${GAMES[i]} with bots` : GAMES[i];
}
addEventListener('pen-labs', gamesUp);
function island() {
  const D = Shelf.dares(),
    left = D.filter(d => d.n < d.goal).length;
  $('bDay').lastChild.textContent = left ? `${left} challenge${left > 1 ? 's' : ''}${innerWidth < 350 ? '' : ' today'}` : 'Challenges done';
}
function shelfUp() {
  const li = (a, b, on) => {
    const e = document.createElement('li'),
      t = document.createElement('span'),
      s = document.createElement('small');
    e.className = on ? 'on' : '';
    t.textContent = a;
    s.textContent = b;
    t.append(s);
    e.append(t);
    return e;
  };
  $('dayL').replaceChildren(
    ...Shelf.dares().map(d =>
      li(d.text, d.n >= d.goal ? `Done. +${Shelf.PRIZE} fish` : `${d.n} of ${d.goal}. Pays ${Shelf.PRIZE} fish`, d.n >= d.goal),
    ),
  );
  const got = Shelf.won().map(t => t[0]),
    R = Shelf.record();
  // trophies and records for games this phone can't open would only confuse people
  const seen = new Set([...Access.V1.map(Access.keyOf), ...Access.mine().map(x => x.k)]),
    TROPHIES = Shelf.TROPHIES.filter(t => !['cards', 'party'].includes(t[0]) || seen.has(t[0]) || got.includes(t[0]));
  $('trN').textContent = `${got.length} of ${TROPHIES.length}`;
  $('trL').replaceChildren(...TROPHIES.map(t => li(t[1], t[2], got.includes(t[0]))));
  $('recL').replaceChildren(
    ...Object.entries(Shelf.GAMES)
      .filter(([k]) => R[k] && seen.has(k))
      .map(([k, n]) => li(n, `${R[k].w} won of ${R[k].p}`, false)),
  );
  $('recL').previousElementSibling.hidden = !$('recL').children.length;
}
$('bDay').onclick = () => {
  audio();
  shelfUp();
  $('isl').hidden = false;
};
$('islX').onclick = () => ($('isl').hidden = true);
$('isl').onclick = e => {
  if (e.target === $('isl')) $('isl').hidden = true;
};
// ---- scan to join ------------------------------------------------------------------------------
$('bQR').onclick = () => {
  const q = qrcode(0, 'M');
  q.addData(roomLink());
  q.make();
  $('qrP').innerHTML = q.createSvgTag({ cellSize: 8, margin: 16, scalable: true });
  $('qrC').textContent = code;
  $('ppl').hidden = true;
  $('qr').hidden = false;
};
$('qr').onclick = () => ($('qr').hidden = true);
// ---- settings in tabs, ready-made mixes, and the way back to normal --------------------------------------
const MIX = {
  Quick: { win: 1, time: 10, melt: 20, size: 90, pow: 1, give: 0, seal: 0, wx: 0, turns: 0, slip: 50, bnc: 50 },
  Classic: { win: 2, time: 15, melt: 14, size: 100, pow: 1, give: 0, seal: 1, wx: 0, turns: 0, slip: 50, bnc: 50 },
  Chaos: { win: 3, time: 15, melt: 16, size: 110, pow: 1, give: 1, seal: 1, wx: 3, turns: 0, slip: 80, bnc: 90, maps: (1 << MAPS.length) - 1 },
};
$('mix').append(
  ...Object.entries(MIX).map(([n, v]) => {
    const b = document.createElement('button');
    b.className = 'seg';
    b.textContent = n;
    b.dataset.v = n;
    b.onclick = () => {
      snd.pick();
      tune({ ...v, pw: POWERS.map(() => 1) });
    };
    return b;
  }),
);
$('bNorm').onclick = () => {
  snd.box();
  const { game, bots, free } = g.set;
  tune({ ...DEFAULTS, game, bots, free });
};
const tabbed = { play: 'Play', power: 'Powers', map: 'Maps', ice: 'Ice' };
$('stabs').append(
  ...Object.entries(tabbed).map(([k, n]) => {
    const b = document.createElement('button');
    b.className = 'seg';
    b.textContent = n;
    b.dataset.t = k;
    b.onclick = () => {
      $('stabs').dataset.on = k;
      snd.tick();
      tabs();
    };
    return b;
  }),
);
function tabs() {
  const on = $('stabs').dataset.on || 'play';
  for (const b of $('stabs').children) b.setAttribute('aria-pressed', b.dataset.t === on);
  for (const e of $('setB').children) e.classList.toggle('off', g.set.game === 0 && (e.dataset.tb || 'play') !== on);
  for (const b of $('mix').children)
    b.setAttribute(
      'aria-pressed',
      Object.entries(MIX[b.dataset.v]).every(([k, v]) => g.set[k] === v),
    );
}
for (const [id, k, L] of [
  ['lvls', 'lvl', LVLS],
  ['bms', 'bm', BRAWLS.map(m => m.n)],
  ['bduo', 'bpr', ['Solo', 'Pairs']],
  ['bmaps', 'bmap', ['Glacier Bay', 'Hockey Night', 'Shipwreck', 'Surprise']],
])
  $(id).append(
    ...L.map((n, i) => {
      const b = document.createElement('button');
      b.className = 'seg';
      b.textContent = n;
      b.onclick = () => {
        snd.tick();
        tune({ [k]: i });
      };
      return b;
    }),
  );
$('bHlp').onclick = () => tune({ bhp: +!g.set.bhp });
$('bUV').onclick = () => tune({ gore: g.set.gore ? 0 : 2 });
function withName(f) {
  // nobody plays as “Player”: ask once, then remember
  return () => {
    audio();
    Shelf.askName(() => {
      $('nick').value = keep(localStorage, 'lf-nick') || '';
      f();
    });
  };
}
// Somebody brand new gets a game against the bots with one tap: no name, no room. The name is asked for before anything with friends.
const newcomer = () => First.brandNew() && (!invite() || empty === invite()) && !keep(localStorage, 'lf-room');
$('bCreate').onclick = () => {
  if (!newcomer()) return withName(() => create(offline))();
  create(true);
  ask('start');
};
$('bSolo').onclick = () => {
  const pals = newcomer();
  withName(() => create(!pals))();
};
// After a game with the bots: the same game in a room, and the invite ready to send.
const pals = () => {
  const i = (g?.full || g?.set)?.game ?? 0;
  withName(() => {
    leave();
    choose(i);
    create(false);
    $('bLink').onclick();
  })();
};
$('bPals').onclick = $('bPals2').onclick = pals;
const clipUp = () => {
  const on = k => !(g?.ph === 'over' && g.set.game === k && Clip.ready());
  $('bClip').hidden = on(0);
  $('bClip2').hidden = on(2);
};
Clip.onReady(clipUp);
for (const [id, says] of [
  ['bClip', 'Share the knockout'],
  ['bClip2', 'Share your wipeout'],
])
  $(id).onclick = async () => {
    const say = await Clip.share(solo ? location.origin + location.pathname : roomLink());
    if (!say) return;
    $(id).textContent = say;
    setTimeout(() => ($(id).textContent = says), 2500);
  };
$('bJoin').onclick = withName(() => join($('code').value, true));
$('code').onkeydown = e => {
  if (e.key === 'Enter') $('bJoin').click();
};
$('bCode').onclick = () => {
  $('rowCode').dataset.open = 1;
  $('rowCode').hidden = false;
  home();
  $('code').focus();
};
$('bAdd').onclick = () => {
  $('bp').click();
};
$('bLeave').onclick = leave;
// Back closes what is open, top first. In a room it then asks, by opening the menu with Leave in it.
let backAt = -9;
onBack(() => {
  const up = id => !$(id).hidden,
    tap = id => ($(id).click(), true);
  const ask = document.querySelector('#ask');
  if (ask) return (ask.remove(), true);
  if (up('set')) return tap('bSetY');
  for (const id of ['qr', 'how', 'adm', 'isl', 'ppl', 'tray', 'pok', 'chat', 'rul', 'nit', 'drw', 'hst']) if (up(id)) return ($(id).hidden = true);
  if (up('fit')) return tap('bFitX');
  if (up('menu')) return tap('bMenuX');
  if (!g) return false;
  if (up('lobby') && now() - backAt < 3) {
    leave();
    return true;
  }
  backAt = now();
  if (up('lobby')) hail('Press Back again to leave the room');
  else menu(true);
  return true;
});
$('bQuit').onclick = () => {
  menu(false);
  leave();
};
$('bStart').onclick = () => (g && !mayPick() ? (mineSays.sit ? sitOut(false) : declare({ rdy: mineSays.rdy ? null : 1 })) : ask('start'));
for (const id of ['swp', 'swp2'])
  $(id).append(
    ...Access.V1.map(i => {
      const b = document.createElement('button');
      b.dataset.i = i;
      b.textContent = GAMES[i];
      b.onclick = () => {
        snd.pick();
        ask('next', i);
      };
      return b;
    }),
  );
$('bAgain').onclick = () => ask('start');
$('bRoom').onclick = () => ask('room');
$('botL').onclick = () => tune({ lvl: (g.set.lvl + 1) % LVLS.length });
$('botM').onclick = () => $('bm').click();
$('botP').onclick = () => $('bp').click();
$('bm').onclick = () => tune({ bots: Math.max(0, g.set.bots - 1) });
$('bp').onclick = () => tune({ bots: Math.min(5, g.pl.filter(p => !p.b).length + g.set.bots < 6 ? g.set.bots + 1 : g.set.bots) });
let demos = [];
// ---- hanging out in the room: what this phone does and what it tells the others ----------------------
let hangN = Date.now(),
  hangAt = 0,
  shoveAt = 0,
  chase = null,
  sideAt = -9;
const hangGot = new Map();
Object.assign(ears, {
  splash: () => snd.splash(),
  thud: n => snd.thud(n),
  squeak: () => snd.squeak(2),
  kick: () => snd.thud(2),
});
const botShove = (a, b) => shove(a, b) && hangSay('bs', [a, b]);
function hangSay(what, x) {
  if (what === 'at' && x === pid) myPos = where(pid);
  if (solo || !g) return;
  if (what === 'at') net.fast({ hp: where(x), ...(x === pid ? {} : { of: x }) });
  else net.fast({ [what]: [++hangN, x] });
}
// Now and then everybody repeats where they are, for whoever has just walked in or missed something.
function hangTick() {
  if (g?.ph !== 'lobby' || pend) return;
  const h = crowdOf(pid);
  if (chase && h) {
    const q = crowdOf(chase);
    if (!q || h.wet || q.wet) chase = null;
    else if (Math.hypot(q.x - h.x, q.z - h.z) < 1.25) {
      const id = chase;
      chase = null;
      if (shove(pid, id)) hangSay('hs', id);
    } else if (now() - shoveAt > 0.4) {
      shoveAt = now();
      hangGo(pid, q.x, q.z);
      hangSay('at', pid);
    }
  }
  if (now() - hangAt < 2.5) return;
  hangAt = now();
  if (h && !h.wet) hangSay('at', pid);
  if (isHost() && !solo) {
    g.pl.filter(p => p.b).forEach(p => where(p.id) && hangSay('at', p.id));
    const b = ballAt();
    if (b) net.fast({ hb: b });
  }
}
function hangHear(id, d) {
  if (d.hp) {
    const of = typeof d.of === 'string' && id === g.host && d.of.startsWith('bot') ? d.of : id;
    return hangHeard(of, d.hp);
  }
  if (d.hb && id === g.host) return ballHeard(d.hb);
  if (
    d.bs &&
    id === g.host &&
    Array.isArray(d.bs[1]) &&
    d.bs[1].length === 2 &&
    String(d.bs[1][0]).startsWith('bot') &&
    (hangGot.get('bot') || 0) < d.bs[0]
  ) {
    hangGot.set('bot', d.bs[0]);
    shove(...d.bs[1].map(String));
  }
  for (const k of ['hs', 'ht', 'kick']) {
    const m = d[k];
    if (!Array.isArray(m) || (hangGot.get(id) || 0) >= m[0]) continue;
    hangGot.set(id, m[0]);
    if (k === 'hs' && typeof m[1] === 'string') {
      shove(id, m[1]);
      if (m[1] === pid) Shelf.buzz([30, 30, 60]);
    }
    if (Array.isArray(m[1]) && m[1].every(Number.isFinite)) {
      if (k === 'ht') toss(id, m[1][0], m[1][1]);
      if (k === 'kick') kick(...m[1].slice(0, 6));
    }
  }
}
// Tap the ice to walk, your own penguin to dance, somebody else to choose what to do to them.
function hangTap(x, y) {
  const L = everybody(),
    hit = touch(x, y, demos, L.length);
  if (!$('pok').hidden) return ($('pok').hidden = true);
  if (document.activeElement === $('say')) $('say').blur();
  if (!hit || meAt() < 0) return;
  chase = null;
  if (hit.at) {
    walked = true;
    if (g.mg?.k === 'king') {
      // once you are out you may watch from the edge, not from the middle
      const r = Math.hypot(...hit.at) || 0.01,
        rim = safeAt(now() - mgAt) + 0.5;
      if (now() - mgAt < KING.calm && g.mg.L.includes(pid)) return;
      if (!kingOn() && r < rim) hit.at = hit.at.map(v => (v / r) * Math.min(4.9, rim));
    }
    hangGo(pid, ...hit.at);
    hangSay('at', pid);
    return snd.tick();
  }
  const p = L[hit.i];
  if (g.mg?.k === 'king') {
    if (p.id !== pid && kingOn()) chase = p.id;
    return;
  }
  if (p.id === pid) return danceMe(myDance);
  const k = $('pok'),
    h = crowdOf(p.id),
    put = L => {
      k.replaceChildren(
        ...L.map(([t, f, cls]) => {
          const b = document.createElement('button');
          b.textContent = t;
          if (cls) b.className = cls;
          b.onclick = () => {
            if (f(b) !== false) k.hidden = true;
          };
          return b;
        }),
      );
      k.hidden = false;
      const w = k.offsetWidth / 2 + 10;
      k.style.left = Math.min(innerWidth - w, Math.max(w, x)) + 'px';
      k.style.top = Math.max(90 + k.offsetHeight / 2, y - 34 - k.offsetHeight / 2) + 'px';
    },
    manage = () => {
      put(
        dealings(p, hit.i)
          .filter(d => d[1] !== 'm' + p.id)
          .map(([t, , f, check]) => [
            t,
            b => {
              if (check && b.className !== 'sure') {
                b.className = 'sure';
                b.textContent = 'Sure?';
                return false;
              }
              f();
            },
          ]),
      );
      return false;
    };
  put(
    [
      ['Shove', () => void (chase = p.id)],
      [
        'Snowball',
        () => {
          const q = crowdOf(p.id);
          if (!q || now() - shoveAt < 0.5) return;
          shoveAt = now();
          const at = [q.x + q.sx * 0.3, q.z + q.sz * 0.3];
          toss(pid, ...at);
          hangSay('ht', at);
          snd.squeak(1);
        },
      ],
      h?.loop >= 0 && ['Dance along', () => danceMe(h.loop)],
      leads() && !solo && ['Manage', manage, 'mng'],
    ].filter(Boolean),
  );
}
const kingOn = () => g.mg?.k === 'king' && g.mg.L.includes(pid) && !mgOut(pid) && now() - mgAt > KING.calm;
function danceMe(i) {
  const o = meAt();
  if (o < 0) return;
  emote(o, i);
  hangSay('at', pid);
}
// With teams on, which half of the ice you stand on is the side you play for.
function sideOf() {
  if (!g.set.team || g.set.game || solo || g.mg || now() - sideAt < 1.2) return;
  const h = crowdOf(pid),
    o = mine();
  if (!h || o < 0 || h.wet || Math.hypot(h.tx - h.x, h.tz - h.z) > 0.3 || Math.abs(h.x) < 0.6 || !walked) return;
  const s = h.x < 0 ? 0 : 1;
  if (o % 2 === s || g.sd?.[pid] === s) return;
  sideAt = now();
  ask('side', { id: pid, s });
}
let walked = false;
const R0 = HANG_R; // drawn exactly as big as it is to walk on
function redemo() {
  // the lineup behind the menus wears everyone's outfits
  const lob = g?.ph === 'lobby';
  const folk = everybody();
  while (lob && demos.length < folk.length) demos.push(extra(demos.length));
  demos.forEach((d, i) => {
    const p = lob
        ? folk[i]
        : i > 5
          ? null
          : i
            ? {
                h: ['', 'viking', 'party', 'trapper', 'prop', 'crown'][i],
                p: ['', 'race', 'dots', 'solid', 'check', 'stripe'][i],
                x: ['', 'cape', 'none', 'jet', 'none', 'none'][i],
                e: ['', 'none', 'none', 'goggles', 'none', 'none'][i],
                c: i === fit.c ? 0 : i,
              }
            : { ...fit, c: okC(fit.c) ? fit.c : 0 },
      k = p ? [p.h, p.p, p.x, p.e, p.c, p.f].join() : 'x';
    if (d.look0 !== k && p) {
      const n = new Penguin(d.ci, wears(p));
      Object.assign(n, {
        x: d.x,
        y: d.y,
        z: d.z,
        fast: d.fast,
        act: d.act,
        wait: d.wait,
        drop: d.drop,
        yaw: d.yaw,
        blob: d.blob,
        ci: d.ci,
        seed: d.seed,
        look0: k,
      });
      d.dispose();
      demos[i] = n;
    }
    const k0 = demos[i];
    if (p && k0.hidden) {
      const s = spot(i, 6, false) || [0, 0];
      k0.x = s[0] + (s[0] < 0 ? -6 : 6);
      k0.z = s[1];
      k0.y = 0;
      k0.act = 0;
    }
    k0.show(!!p);
    k0.blob.visible = !!p;
  });
}
const extra = c => {
  const k = new Penguin(c);
  k.ci = c;
  k.blob = blob();
  k.x = k.z = k.yaw = 0;
  k.show(false);
  return k;
};
function demo(on) {
  hangOpen(on && g?.ph === 'lobby');
  if (on && !demos.length)
    demos = [0, 1, 2, 3, 4, 5].map(c => {
      const k = new Penguin(c),
        lob = g?.ph === 'lobby',
        [x, z] = spot(c, 6, false);
      k.ci = c;
      k.blob = blob();
      k.x = lob || c < 2 ? x + (x < 0 ? -5 - c : 5 + c) : x;
      k.z = z;
      k.blob.position.set(k.x, 0.008, z);
      k.yaw = 0;
      return k;
    });
  if (!on) {
    demos.forEach(d => {
      d.dispose();
      unblob(d.blob);
    });
    demos = [];
  }
}

// ---- sound (made in code, no files) -----------------------------------------------------
// Every sound effect goes through here, so one slider sets them all.
let spk;
const speaker = () => {
  if (!spk || spk.context !== ac) {
    spk = ac.createGain();
    spk.gain.value = Shelf.vol('sfx');
    spk.connect(ac.destination);
  }
  return spk;
};
let ac,
  mute = keep(localStorage, 'lf-mute') === '1',
  nb;
music.on = keep(localStorage, 'lf-music') !== '0';
music.song('menu');
document.addEventListener('visibilitychange', () => {
  if (ac) document.hidden ? ac.suspend() : ac.resume();
});
addEventListener(
  'pointerdown',
  () => {
    if (!ac) audio();
  },
  { capture: true },
);
// ---- how to play ------------------------------------------------------------------------
const HOW = [
  [
    'Penguin Slide',
    [
      'Drag from one of your penguins toward a rival. The ring shows exactly where it stops.',
      'An X means it slides into the water. A flashing ring means it stops on ice that breaks next.',
      'Knock everyone else into the sea. Last player with a penguin on the ice wins the round.',
      'Slide through a mystery box to pick up a power, then tap it before you launch.',
      'The cracked edge breaks off after every turn.',
      'If you’re out, you throw a snowball every turn.',
    ],
  ],
  [
    'Crazy Eights',
    [
      'Match the top card by picture or by number.',
      'An 8 can go on anything, and you choose what comes next.',
      'A 2 makes the next player draw two, a Q skips them, and an A turns the order around.',
      'No match? Draw a card. First to empty their hand wins the round.',
    ],
  ],
  [
    'Downhill Dash',
    [
      'Tilt your phone, or hold the left or right side of the screen, to steer.',
      'Tap to hop. Tap right on GO for a head start.',
      'Keep turning hard to drift. Let go when the sparks change colour for a boost.',
      'Tap in the air for tricks, and land them for more speed.',
      'Fish make you faster. Sitting right behind somebody pulls you past them.',
      'Points for every place. Most points at the end takes the cup.',
    ],
  ],
  [
    'Penguin Party',
    [
      'Quick mini games, one after another. Everybody plays at once.',
      'Each one starts with a card that says what to do.',
      'Better places earn more points. Most points at the end wins the party.',
      ...Mini.MINIS.map(m => `${m.name}: ${m.rule}`),
    ],
  ],
];
function how() {
  const i = g?.set.game ?? 0,
    [n, l] = HOW[i] || HOW[0];
  $('howT').textContent = n;
  $('howL').replaceChildren(...l.map(x => Object.assign(document.createElement('li'), { textContent: x })));
  $('howP').hidden = i !== 2;
  if (i === 2 && !$('howP').children.length)
    $('howP').append(
      ...ITEMS.map((q, k) => {
        const d = document.createElement('div');
        d.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[k]}</svg><span><b></b><small></small></span>`;
        d.querySelector('b').textContent = q.name;
        d.querySelector('small').textContent = q.blurb;
        return d;
      }),
    );
  $('how').hidden = false;
}
// ---- menu: sound, graphics and frame rate, remembered on this phone ----------------------
const LOOKS = [
  ['real', 'Real', 'Soft light, feathers, wood and snow you could touch.'],
  ['ink', 'Storybook', 'Painted, with ink outlines.'],
  ['classic', 'Classic', 'Photos and soft light, like the first version.'],
];
const GFX = [
  ['auto', 'Auto'],
  ['sharp', 'Sharp'],
  ['smooth', 'Smooth'],
];
let gfx = keep(localStorage, 'lf-gfx') || 'auto',
  showFps = keep(localStorage, 'lf-fps') === '1',
  lowFps = 999;
function menu(on) {
  $('menu').hidden = !on;
  $('bQuit').hidden = $('hud').hidden;
  $('bEnd').hidden = $('hud').hidden || !leads();
  $('bEnd').textContent = endWord();
  $('bPpl2').hidden = !g || solo;
  $('tSnd').setAttribute('aria-checked', !mute);
  $('tMus').setAttribute('aria-checked', music.on);
  $('tVox').setAttribute('aria-checked', voiceOn);
  $('tClean').setAttribute('aria-checked', taste.clean);
  jokeList();
  for (const k of ['sfx', 'music', 'voice']) $('v-' + k).value = Shelf.vol(k) * 100;
  $('tBuzz').setAttribute('aria-checked', Shelf.get('lf-buzz') !== '0');
  $('tBuzz').hidden = !navigator.vibrate;
  $('a2h').hidden = !!navigator.standalone || matchMedia('(display-mode:standalone)').matches || !phoneLike;
  $('tFps').setAttribute('aria-checked', showFps);
  $('fps').hidden = !showFps;
  [...$('gfx').children].forEach((b, i) => b.setAttribute('aria-pressed', GFX[i][0] === gfx));
  [...$('look').children].forEach((b, i) => b.setAttribute('aria-pressed', LOOKS[i][0] === lookNow()));
  $('lookN').textContent = lookNow() !== LOOK ? 'Changes the next time you open the game.' : LOOKS.find(l => l[0] === LOOK)[2];
  $('gfxN').textContent = {
    auto: 'Looks as good as this phone can run smoothly.',
    sharp: 'Best picture. Older phones may stutter.',
    smooth: 'Fastest. Fewer reflections and softer edges.',
  }[gfx];
}
// The look is chosen before anything is drawn, so changing it starts the page again (or waits until you are out of a room).
const lookNow = () => ({ ink: 'ink', classic: 'classic' })[keep(localStorage, 'lf-look')] || 'real';
$('look').append(
  ...LOOKS.map(([k, n]) => {
    const b = document.createElement('button');
    b.className = 'x seg';
    b.textContent = n;
    b.onclick = () => {
      keep(localStorage, 'lf-look', k);
      if (!g && k !== LOOK) return location.reload();
      menu(true);
    };
    return b;
  }),
);
$('gfx').append(
  ...GFX.map(([k, n]) => {
    const b = document.createElement('button');
    b.className = 'x seg';
    b.textContent = n;
    b.onclick = () => {
      gfx = k;
      keep(localStorage, 'lf-gfx', k);
      setGraphics(k);
      menu(true);
    };
    return b;
  }),
);
for (const k of ['sfx', 'music', 'voice'])
  $('v-' + k).oninput = e => {
    keep(localStorage, 'lf-vol-' + k, e.target.value);
    if (k === 'sfx' && spk) spk.gain.value = e.target.value / 100;
    if (k === 'music') music.level(e.target.value / 100);
  };
$('v-sfx').onchange = () => snd.box();
music.level(Shelf.vol('music'));
$('tBuzz').onclick = () => {
  keep(localStorage, 'lf-buzz', Shelf.get('lf-buzz') === '0' ? '1' : '0');
  Shelf.buzz(40);
  menu(true);
};
// Good news slides in from the top: a trophy, a finished challenge.
let cheerT;
// The end of a cup or a party: the winner's name fills the screen for a moment, with everything flying.
function champ(what, who) {
  const w = who || g.pl[g.W];
  if (!w) return;
  const d = $('champ'),
    you = who ? who.you : g.W === mine();
  who ? d.style.setProperty('--c', COLORS[who.c] || COLORS[0]) : paintC(d, g.W);
  $('champN').textContent = you && !who ? 'You' : w.n;
  $('champT').textContent = `${you ? 'win' : 'wins'} ${what}!`;
  d.hidden = false;
  d.className = '';
  void d.offsetWidth;
  d.className = 'on';
  if (!calmly)
    for (let i = 0; i < 70; i++) {
      const c = document.createElement('s'),
        x = (i % 2 ? 1 : -1) * (0.15 + Math.random() * 0.55) * innerWidth,
        y = -(0.25 + Math.random() * 0.6) * innerHeight;
      c.style.cssText = `left:${i % 2 ? 0 : 100}%;background:${['#ffd62e', '#ff5a4e', '#38c6ff', '#fff', '#5ee27a'][i % 5]}`;
      d.append(c);
      c.animate(
        [
          { transform: 'none', opacity: 1 },
          { transform: `translate(${x * 0.8}px,${y}px) rotate(${400 * Math.random()}deg)`, opacity: 1, offset: 0.35, easing: 'ease-in' },
          { transform: `translate(${x}px,${innerHeight * 0.35}px) rotate(${1400 * Math.random()}deg)`, opacity: 0.9 },
        ],
        { duration: 2200 + Math.random() * 1500, easing: 'cubic-bezier(.1,.7,.4,1)', fill: 'forwards' },
      ).onfinish = () => c.remove();
    }
  Shelf.buzz(g.W === mine() ? [60, 40, 60, 40, 160] : 40);
  setTimeout(() => (d.hidden = true), 3300);
}
function cheer(t) {
  const d = $('cheer');
  d.textContent = t;
  d.className = '';
  void d.offsetWidth;
  d.className = 'on';
  clearTimeout(cheerT);
  cheerT = setTimeout(() => (d.className = ''), 2500);
  snd.pick();
}
Shelf.watch(
  'index.html',
  __V__,
  () =>
    !g &&
    $('home').hidden === false &&
    !document.querySelector('#ask') &&
    document.activeElement !== $('nick') &&
    document.activeElement !== $('code'),
);
const phoneLike = matchMedia('(pointer:coarse)').matches;
$('tVox').onclick = () => {
  voiceOn = !voiceOn;
  keep(localStorage, 'lf-voice', voiceOn ? '1' : '0');
  if (voiceOn) {
    Comic.hush();
    Comic.perform(
      [
        { who: 'Gary', t: BACK[0] },
        { who: 'Linda', t: BACK[1] },
      ],
      true,
    );
  } else Comic.hush();
  menu(true);
};
$('tClean').onclick = () => {
  keepClean(!taste.clean);
  setTaste(g?.set.gore);
  Comic.hush();
  trays();
  menu(true);
};
// The last few lines, to laugh at or be rid of. Everybody's verdicts go into the next match in this room.
function jokeList() {
  $('jokW').hidden = !Comic.heard.length;
  $('jokL').replaceChildren(
    ...Comic.heard.slice(0, 5).map(({ id, t }) => {
      const li = document.createElement('li'),
        v = Comic.verdict(id);
      li.append(Object.assign(document.createElement('span'), { textContent: t }));
      for (const [name, n] of [
        ['Funny', 1],
        ['Cut it', -1],
      ]) {
        const b = document.createElement('button');
        b.textContent = name;
        b.setAttribute('aria-pressed', v === n);
        b.onclick = () => {
          Comic.judge(id, n);
          snd.tick();
          if (!solo) net.publish({ jv: Comic.mine() });
          jokeList();
        };
        li.append(b);
      }
      return li;
    }),
  );
}
$('tMus').onclick = () => {
  music.on = !music.on;
  keep(localStorage, 'lf-music', music.on ? '1' : '0');
  menu(true);
};
$('bHow').onclick = $('bHowL').onclick = () => {
  audio();
  menu(false);
  how();
};
$('bHowX').onclick = () => {
  $('how').hidden = true;
};
$('how').onclick = e => {
  if (e.target === $('how')) $('how').hidden = true;
};
$('tSnd').onclick = () => {
  mute = !mute;
  keep(localStorage, 'lf-mute', mute ? '1' : '0');
  menu(true);
};
$('tFps').onclick = () => {
  showFps = !showFps;
  keep(localStorage, 'lf-fps', showFps ? '1' : '0');
  menu(true);
};
function adminUp() {
  $('bAdmin').classList.toggle('on', admin);
  $('bAdmin').setAttribute('aria-label', admin ? 'Admin, everything unlocked' : 'Admin');
  const real = Access.real() !== 'player',
    as = Access.asPlayer();
  $('bAdmin').hidden = !real;
  gamesUp();
  $('admF').hidden = real;
  $('admOn').hidden = !real;
  $('admV').textContent = as ? (owner ? 'Back to the owner’s view' : 'Back to the tester’s view') : 'View as a player';
  $('admW').textContent = as
    ? 'You’re seeing what players see: four games, and only the outfits you’ve earned.'
    : owner
    ? 'You’re the owner. Every game and outfit is open on this phone.'
    : 'You’re a tester. Every outfit is unlocked on this phone.';
  $('admSp').hidden = as;
  $('admC').hidden = !owner || as;
  const c = Tester.code();
  $('admCS').hidden = !c;
  $('admCF').hidden = !!c;
  $('admCode').textContent = c;
  $('bFb').hidden = !admin || !Tester.code();
  $('admFb').hidden = !Tester.code() || as;
  $('admD').hidden = !owner || as;
  $('admCr').hidden = !Access.mine().some(x => x.k === 'crew');
  $('bTest').hidden = real;
  $('admCE').textContent = $('admCP').value = '';
  notesUp();
  $('admE').textContent = '';
  $('admP').value = '';
}
// How many notes are waiting for the owner. The notebook (notes.js) collects them.
function notesUp() {
  const n = owner && Tester.code() ? Tester.unread() : 0;
  $('bAdmin').textContent = Access.asPlayer() ? 'Player view' : n ? `Admin (${n})` : owner ? 'Admin' : 'Tester';
}
addEventListener('pen-notes', notesUp);
// Where this player is, for the notebook
window.__where = () => {
  if (!g || $('hud').hidden) return { g: g && !$('lobby').hidden ? 'Rooms and menus' : '', w: '' };
  const n = Shelf.GAMES[['slide', 'cards', 'dash', 'party', 'brawl'][g.set.game]];
  return { g: n, w: g.set.game === 2 && g.X ? LANDS[g.X.land].name : '' };
};
const pass = async (text, done) => {
  // the phone's own share sheet, or the clipboard
  try {
    if (navigator.share) return void (await navigator.share({ text }));
  } catch (e) {
    if (e.name === 'AbortError') return;
  }
  try {
    await navigator.clipboard.writeText(text);
    done('Copied');
  } catch {
    done('Couldn’t copy');
  }
};
const blip = b => t => {
  const was = b.textContent;
  b.textContent = t;
  setTimeout(() => (b.textContent = was), 1600);
};
$('bFb').onclick = $('admFb').onclick = () => {
  menu(false);
  $('adm').hidden = true;
  if (!window.PenNotes?.open('mine')) location.href = 'notes.html';
};
$('admCF').onsubmit = async e => {
  e.preventDefault();
  $('admCE').textContent = 'Checking…';
  if (await Tester.enter($('admCP').value)) {
    snd.pick();
    window.PenNotes?.refresh();
    adminUp();
  } else $('admCE').textContent = 'That’s not the tester code.';
};
$('admSh').onclick = () =>
  pass(
    `Help me test Pen Island. Open ${location.origin + location.pathname}, tap the menu, then “Admin or tester sign-in” and type ${Tester.code()}. Then tap the pencil in any game to send me notes.`,
    blip($('admSh')),
  );
$('admCr').onclick = () => pass(`${location.origin + location.pathname.replace(/[^/]*$/, '')}crew.html?guest=crew`, blip($('admCr'))); // players can't open it without this link
// Every game in turn, by itself, against the bots (js/speedtest.js)
const speedy = {
  play(i) {
    choose(i);
    create(true);
    ask('start');
  },
  on: () => !!g && g.ph !== 'lobby' && $('lobby').hidden,
  leave: () => leave(),
};
$('admSp').onclick = () => {
  $('adm').hidden = true;
  audio();
  Speed.start({ v: __V__, busyNow: !!g }, () => Speed.menuSide(speedy));
};
$('bTest').onclick = () => {
  menu(false);
  $('bAdmin').onclick();
};
function setAdmin(on, tester) {
  Access.viewAs(false);
  admin = on;
  owner = on && !tester;
  asked = '';
  keep(localStorage, 'lf-admin', owner ? Shelf.ADMIN : '');
  if (!on) Tester.leave();
  window.PenNotes?.refresh();
  if (!on) {
    const free = (L, k) => {
      const x = L.find(x => x[0] === fit[k]);
      if (x && !has(k, x[0], x[2])) fit[k] = L[0][0];
    };
    free(HATS, 'h');
    free(SCARVES, 'p');
    free(GEAR, 'x');
    free(FACES, 'e');
    free(SHOES, 'sh');
    keep(localStorage, 'lf-fit', JSON.stringify(fit));
    me();
    redemo();
  }
  adminUp();
  trays();
}
{
  let hold = 0;
  const h = $('home').querySelector('h1');
  h.addEventListener('pointerdown', () => (hold = setTimeout(() => $('bAdmin').onclick(), 900)));
  for (const e of ['pointerup', 'pointercancel', 'pointerleave']) h.addEventListener(e, () => clearTimeout(hold));
  h.addEventListener('contextmenu', e => e.preventDefault());
}
$('bAdmin').onclick = () => {
  audio();
  $('adm').hidden = false;
  adminUp();
  if (!admin) $('admP').focus();
};
$('admV').onclick = () => {
  Access.viewAs(!Access.asPlayer());
  location.reload(); // everything starts again as that person would see it
};
$('admX').onclick = () => {
  $('adm').hidden = true;
  notesUp();
};
$('adm').onclick = e => {
  if (e.target === $('adm')) $('admX').onclick();
};
$('admL').onclick = () => {
  setAdmin(false);
  snd.tick();
};
$('admF').onsubmit = async e => {
  e.preventDefault();
  const b = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode($('admP').value.trim().toLowerCase()))),
    h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
  if (h === Shelf.ADMIN) {
    $('admE').textContent = 'Checking…';
    await Tester.enterOwner($('admP').value);
    $('admP').blur();
    setAdmin(true);
    snd.pick();
  } else if (($('admE').textContent = 'Checking…') && (await Tester.enter($('admP').value))) {
    $('admP').blur();
    setAdmin(true, true);
    snd.pick();
  } else {
    $('admE').textContent = 'That’s not a password or tester code.';
    $('admP').select();
    snd.tick();
  }
};
adminUp();
for (const id of ['bMenu', 'bMenuH', 'bMenuL']) {
  $(id).innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h14"/></svg>';
  $(id).onclick = () => {
    audio();
    menu(true);
  };
}
$('bMenuX').onclick = () => menu(false);
$('menu').onclick = e => {
  if (e.target === $('menu')) menu(false);
};
stats.onLevel = n => keep(localStorage, 'lf-lvl', n);
function audio() {
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)();
    ac.resume();
    if (!nb) {
      nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = nb.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    music.wake(ac);
  } catch {}
}
function noise(f, q, len, vol, type = 'bandpass', f2) {
  if (mute || !ac || !nb) return;
  const s = ac.createBufferSource(),
    b = ac.createBiquadFilter(),
    v = ac.createGain(),
    t = ac.currentTime;
  s.buffer = nb;
  b.type = type;
  b.frequency.setValueAtTime(f, t);
  if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + len);
  b.Q.value = q;
  v.gain.setValueAtTime(vol, t);
  v.gain.exponentialRampToValueAtTime(0.0005, t + len);
  s.connect(b).connect(v).connect(speaker());
  s.start(t, Math.random() * 0.4, len);
}
// noise(), but later: a breath, a sniff, a crunch
function hiss(f, len, vol, at = 0, f2 = f) {
  if (mute || !ac || !nb) return;
  const s = ac.createBufferSource(),
    b = ac.createBiquadFilter(),
    v = ac.createGain(),
    t = ac.currentTime + at;
  s.buffer = nb;
  s.loop = true;
  b.type = 'bandpass';
  b.frequency.setValueAtTime(f, t);
  b.frequency.exponentialRampToValueAtTime(f2, t + len);
  b.Q.value = 0.8;
  v.gain.setValueAtTime(vol, t);
  v.gain.exponentialRampToValueAtTime(0.0005, t + len);
  s.connect(b).connect(v).connect(speaker());
  s.start(t, Math.random() * 0.4);
  s.stop(t + len);
}
function tone(f, f2, len, vol, at = 0, type = 'sine') {
  if (mute || !ac) return;
  const o = ac.createOscillator(),
    v = ac.createGain(),
    t = ac.currentTime + at;
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f2, t + len);
  v.gain.setValueAtTime(vol, t);
  v.gain.exponentialRampToValueAtTime(0.0005, t + len);
  o.connect(v).connect(speaker());
  o.start(t);
  o.stop(t + len);
}
const snd = {
  // the opening film, shot by shot. Heard only if the phone has been touched: browsers keep quiet until then
  film: n => {
    if (n === 'wind') {
      hiss(520, 3.9, 0.2, 0, 900);
      hiss(210, 3.9, 0.34, 0, 320);
      for (const [f, at] of [[73.4, 0], [110, 0], [146.8, 0.65], [174.6, 1.3], [220, 1.95]]) tone(f, f, 3.7 - at, 0.05, at, 'sawtooth');
    } else if (n === 'swoop') hiss(600, 0.7, 0.35, 0, 2600);
    else if (n === 'dive') {
      hiss(300, 1.35, 0.5, 0, 3400);
      tone(110, 520, 1.3, 0.09, 0, 'sawtooth');
      tone(220, 1040, 1.3, 0.05, 0, 'triangle');
    } else if (n === 'hush') hiss(2400, 0.22, 0.3, 0, 700);
    else if (n === 'slam') {
      tone(120, 26, 1.3, 0.85);
      tone(62, 30, 1.6, 0.5, 0.02, 'triangle');
      noise(700, 0.4, 0.9, 0.85, 'lowpass', 50);
      noise(4200, 0.7, 0.3, 0.3);
      hiss(1500, 1.5, 0.12, 0.12, 300);
      for (let i = 0; i < 4; i++) hiss(2600 + i * 500, 0.06, 0.2, 0.06 + i * 0.05);
    } else if (n === 'land') {
      tone(110, 36, 0.35, 0.4);
      noise(600, 0.5, 0.3, 0.35, 'lowpass', 80);
    } else if (n === 'windup') tone(260, 620, 0.36, 0.06, 0, 'triangle');
    else if (n === 'throw') noise(700, 0.8, 0.26, 0.5, 'bandpass', 3200);
    else if (n === 'title') {
      noise(1800, 0.5, 0.35, 0.7, 'lowpass', 200);
      for (const f of [73.4, 146.8, 220, 293.7, 370, 440]) tone(f, f, 1.9, f < 100 ? 0.16 : 0.055, 0.5, 'sawtooth');
      tone(98, 32, 0.8, 0.6, 0.5);
    }
  },
  dance: i => danceTune(i, tone, noise, hiss),
  squeak: f => tone(620 + Math.random() * 500, 1300 + f * 60, 0.1, 0.12, 0, 'triangle'),
  train: () => {
    for (const f of [311, 370, 466]) {
      tone(f, f, 0.34, 0.09, 0, 'sawtooth');
      tone(f, f * 0.97, 0.9, 0.1, 0.42, 'sawtooth');
    }
  },
  rumble: (v = 1) => {
    if (now() - (snd.rAt || 0) < 0.35) return;
    snd.rAt = now();
    noise(90, 0.7, 0.6, 0.5 * v, 'lowpass', 60);
  },
  fish: n => tone(660 * 2 ** (Math.min(n, 12) / 12), 990 * 2 ** (Math.min(n, 12) / 12), 0.09, 0.1, 0, 'triangle'),
  fall: (f = 1) => tone(1500, 300, 0.55 / Math.max(0.35, f), 0.13, 0, 'triangle'),
  beast: k => {
    if (k === 0) {
      tone(150, 62, 0.8, 0.4, 0, 'sawtooth');
      tone(97, 48, 0.85, 0.35, 0.03, 'square');
      noise(480, 0.7, 0.8, 0.55, 'lowpass', 160);
    } else if (k === 1) {
      tone(48, 74, 0.9, 0.5);
      noise(120, 0.6, 0.9, 0.6, 'lowpass', 320);
      tone(900, 2100, 0.35, 0.07, 0.5, 'triangle');
    } else {
      tone(1900, 900, 0.5, 0.16, 0, 'sawtooth');
      tone(2300, 1050, 0.4, 0.12, 0.42, 'sawtooth');
    }
  },
  chomp: () => {
    noise(1500, 0.8, 0.1, 0.8, 'bandpass', 300);
    noise(420, 0.6, 0.35, 0.6, 'lowpass', 90);
    tone(190, 45, 0.2, 0.5, 0, 'square');
    for (let n = 0; n < 5; n++) tone(500 - n * 60, 120, 0.05, 0.16, 0.05 + n * 0.055, 'square');
  },
  burp: () => {
    tone(96, 58, 0.62, 0.42, 0, 'sawtooth');
    tone(71, 50, 0.62, 0.3, 0.02, 'square');
  },
  rattle: () => {
    for (let n = 0; n < 9; n++) tone(1500 + Math.random() * 900, 700, 0.05, 0.1, n * 0.05, 'triangle');
  },
  zap: () => {
    noise(3800, 0.6, 0.5, 0.35, 'bandpass', 1200);
    for (let n = 0; n < 7; n++) tone(110 + (n % 2) * 60, 70, 0.06, 0.2, n * 0.07, 'sawtooth');
  },
  clang: () => {
    [523, 1187, 1741, 2637].forEach(f => tone(f, f * 0.99, 0.8, 0.12, 0, 'triangle'));
    noise(3000, 1, 0.08, 0.5);
  },
  whiff: () => {
    noise(900, 0.8, 0.3, 0.4, 'bandpass', 2600);
    tone(420, 160, 0.4, 0.14, 0.1, 'triangle');
  },
  seal: () => {
    tone(330, 210, 0.22, 0.3, 0.05, 'sawtooth');
    tone(360, 220, 0.25, 0.3, 0.32, 'sawtooth');
    noise(900, 0.5, 0.8, 0.5, 'lowpass', 250);
  },
  box: () => {
    noise(4200, 2, 0.18, 0.25);
    [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, f, 0.1, 0.08, i * 0.04));
  },
  card: () => {
    noise(2600, 0.7, 0.09, 0.5, 'bandpass', 900);
    tone(210, 120, 0.06, 0.22);
  },
  deal: () => noise(3400, 1.1, 0.07, 0.22, 'bandpass', 1700),
  rewind: () => tone(200, 1400, 0.35, 0.1, 0, 'sawtooth'),
  power: () => {
    tone(300, 1200, 0.28, 0.13, 0, 'sawtooth');
  },
  swap: () => {
    tone(260, 1250, 0.5, 0.12, 0.05, 'triangle');
    tone(1250, 300, 0.5, 0.12, 0.5, 'triangle');
    noise(500, 1.2, 1, 0.22, 'bandpass', 2600);
  },
  blast: () => {
    tone(150, 34, 0.55, 0.55);
    noise(420, 0.5, 0.5, 0.55, 'lowpass', 70);
    noise(3200, 0.8, 0.22, 0.2);
  },
  arrive: () => {
    [659, 784, 988].forEach((f, i) => tone(f, f, 0.22, 0.1, i * 0.1, 'triangle'));
    noise(700, 0.5, 0.9, 0.14, 'lowpass', 240);
  },
  wipe: () => noise(900, 0.6, 0.42, 0.13, 'bandpass', 3600),
  pick: () => [880, 1175, 1568].forEach((f, i) => tone(f, f, 0.14, 0.1, i * 0.06)),
  boing: () => tone(180, 520, 0.22, 0.3, 0, 'triangle'),
  thud: f => {
    const v = Math.min(0.5, f * 0.05);
    tone(170, 60, 0.14, v);
    noise(900, 1, 0.07, v * 0.7);
    if (f > 5) tone(88, 34, 0.26, Math.min(0.6, f * 0.055)); // weight
    if (f > 7.5) {
      noise(3400, 1.4, 0.05, 0.45); // the slap on top
      noise(520, 0.7, 0.3, 0.32, 'lowpass', 90);
    }
  },
  creak: () => {
    tone(210, 128, 0.42, 0.1, 0, 'sawtooth');
    tone(160, 236, 0.3, 0.07, 0.36, 'sawtooth');
    for (let i = 0; i < 3; i++) setTimeout(() => noise(2600 + Math.random() * 1800, 3, 0.05, 0.2), i * 130);
  },
  phew: () => {
    noise(1500, 0.7, 0.45, 0.22, 'bandpass', 500);
    tone(720, 430, 0.34, 0.09, 0.02, 'triangle');
  },
  splash: () => {
    noise(1400, 0.6, 0.7, 0.4, 'lowpass', 300);
    tone(300, 90, 0.2, 0.12);
  },
  crack: () => {
    for (let i = 0; i < 5; i++) setTimeout(() => noise(2200 + Math.random() * 2500, 3, 0.09, 0.35), i * 45 + Math.random() * 60);
    tone(90, 40, 0.5, 0.3);
  },
  go: () => noise(700, 0.7, 0.5, 0.22, 'bandpass', 2600),
  turn: () => {
    tone(660, 660, 0.12, 0.12);
    tone(990, 990, 0.2, 0.12, 0.11);
  },
  tick: () => tone(880, 700, 0.06, 0.12),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.35, 0.13, i * 0.12, 'triangle')),
};

// ---- Downhill Dash ---------------------------------------------------------------------
// g.X is the course (everyone builds the same mountain from its number). The ride itself lives in slope.js.
const nextRound = (rd, n) =>
  g.set.game === 3
    ? partyRound(rd, n)
    : g.set.game === 2
      ? {
          ...cardRound(rd, n),
          C: null,
          ph: 'race',
          X: { seed: (Math.random() * 1e9) | 0, len: g.set.len, land: (g.nx ?? g.set.mtn) ? (g.nx ?? g.set.mtn) - 1 : nextLand() },
          nx: undefined,
        }
      : cardRound(rd, n);
let lands = [];
function nextLand() {
  const was = g.X?.land;
  if (!lands.length) lands = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
  if (lands[0] === was && lands.length > 1) lands.push(lands.shift());
  return lands.shift();
} // surprise: all four before any repeats
let hunted2 = -1;
function throwIcon(i) {
  if (calmly) return;
  const b = $('bItem').getBoundingClientRect(),
    d = document.createElement('div');
  d.className = 'fly';
  d.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[i]}</svg>`;
  d.style.left = b.left + b.width / 2 - 34 + 'px';
  d.style.top = b.top + 8 + 'px';
  document.body.append(d);
  d.animate(
    [
      { transform: 'none', opacity: 1 },
      {
        transform: `translate(${(innerWidth / 2 - b.left - b.width / 2) * 0.7}px,${-innerHeight * 0.24}px) scale(1.5) rotate(-14deg)`,
        opacity: 1,
        offset: 0.55,
      },
      { transform: `translate(${innerWidth / 2 - b.left - b.width / 2}px,${-innerHeight * 0.44}px) scale(.3) rotate(20deg)`, opacity: 0 },
    ],
    { duration: 520, easing: 'cubic-bezier(.2,.8,.4,1)' },
  ).onfinish = () => d.remove();
}
let raceAt = 0,
  wheel = null,
  steerTo = 0,
  keysX = 0,
  raceUI = '';
// Your own wipeout on the mountain, filmed from the moment it happens. You can't steer while you tumble, and a phone that is
// already struggling doesn't film at all, so the race itself is not slowed down.
const SPILLS = {
  eaten: [2, 'was eaten by a bear'],
  hawk: [2, 'was caught by a hawk'],
  train: [2, 'was hit by a train'],
  burn: [1, 'landed in lava'],
  ball: [1, 'took a snowball'],
  crash: [1, 'wiped out'],
};
let spillAt = -9;
const spillTick = () => {
  const r = myRace();
  if (Clip.filming() && now() - spillAt > 2.2 && !(r?.tum > 0)) Clip.stop();
};
const HOOKS = {
  film: k => {
    const q = SPILLS[k];
    if (!q || stats.level > 3 || Clip.filming()) return;
    Clip.start({
      rank: q[0],
      text: `${g.pl[mine()]?.n ?? nick()} ${q[1]}`,
      ac: mute ? null : ac,
      hear: n => {
        const s = speaker();
        s.connect(n);
        return () => s.disconnect(n);
      },
    });
    spillAt = now();
  },
  tell: (what, a, b) => {
    tell(what, a, b, undefined, b === mine());
    if (b !== mine()) botSay(b, 'ouch', g.id + g.rd + (raceClock() | 0), 0.4);
    if (a >= 0 && a !== mine()) botSay(a, 'mean', g.id + g.rd + (raceClock() | 0), 0.5);
  },
  time: () => now() - raceAt,
  bot: o => !!g.pl[o]?.b,
  lvl: () => g.set.lvl,
  gore: () => g.set.gore,
  name: o => g.pl[o]?.n ?? '',
  feed,
  did: k => {
    if (lesson && LESSON[lesson.i]?.[0] === k) lesson.ok ||= raceClock();
  },
  get snd() {
    return snd;
  },
  count: x => {
    loudT = now() + 0.8;
    const c = $('count');
    c.textContent = x;
    c.className = '';
    void c.offsetWidth;
    c.className = 'go';
  },
  warn: x => {
    loudT = now() + 2.3;
    $('feed').replaceChildren();
    const c = $('warnR');
    c.textContent = x;
    c.className = '';
    void c.offsetWidth;
    c.className = 'go';
    try {
      Shelf.buzz([40, 40, 40]);
    } catch {}
  },
  item: i => {
    raceUI = '';
    if (i >= 0) throwIcon(i);
  },
  fish: () => {
    const f = $('fsh');
    f.classList.remove('hop');
    void f.offsetWidth;
    f.classList.add('hop');
  },
  track: (o, on) => {
    hunted2 = on ? o : -1;
    raceUI = '';
  },
  tag: (o, hit) => {
    const c = $('chips').querySelector(`[data-o="${o}"]`);
    if (c && !calmly)
      c.animate(
        hit
          ? [
              { transform: 'none' },
              { transform: 'translate(-5px,2px) scale(1.25) rotate(-9deg)' },
              { transform: 'translate(5px,-2px) scale(1.2) rotate(8deg)' },
              { transform: 'none' },
            ]
          : [{ transform: 'none' }, { transform: 'translateY(-7px)' }, { transform: 'none' }],
        { duration: 480 },
      );
  },
  pip: (on, o, did) => {
    const p = $('pip');
    if (!on) {
      p.hidden = true;
      return null;
    }
    if (p.hidden) {
      p.hidden = false;
      p.className = '';
      void p.offsetWidth;
      p.className = 'on';
    }
    paintC(p, o);
    const t = did || 'Hawk after ' + (g.pl[o]?.n ?? '');
    if ($('pipT').textContent !== t) {
      $('pipT').textContent = t;
      p.classList.toggle('done', !!did);
    }
    const b = $('pipB').getBoundingClientRect();
    return [b.left, b.top, b.width, b.height];
  },
  storm: on => {
    $('storm').className = on ? 'on' : '';
  },
  pop: x => {
    const c = $('pop');
    c.textContent = x;
    c.className = '';
    void c.offsetWidth;
    c.className = 'go';
  },
  splat: (big, who, o) => {
    const c = $('splat');
    paintC(c, o);
    c.replaceChildren(big, Object.assign(document.createElement('small'), { textContent: who }));
    c.className = '';
    void c.offsetWidth;
    c.className = 'go';
  },
  done: () => {
    raceUI = '';
  },
};
net.onFast((id, d) => {
  if (d.pg) return net.fast({ po: d.pg, to: id });
  if (d.po) {
    if (d.to === pid) lag.set(id, Math.round((lag.get(id) ?? performance.now() - d.po) * 0.5 + (performance.now() - d.po) * 0.5));
    return;
  }
  if (g?.ph === 'lobby' && letIn(id)) hangHear(id, d);
  if (d.nu && letIn(id)) nudge(id, d.nu);
  if (d.ga && letIn(id)) gathered(id, d.ga);
  if (d.ch && letIn(id)) heardChat(id, d.ch);
  if (partyOn() && g?.ph === 'party' && g.pl.some(p => p.id === id)) {
    // somebody is already past the practice go: so is everyone
    if (prac && Array.isArray(d) && d[0] === g.id + g.rd) forReal();
    return partyHear(id, d, partyKey(), id === g.host);
  }
  if (raceOn() && g?.ph === 'race' && g.pl.some(p => p.id === id)) hear(id, d, g.id + g.rd);
});
// A first race teaches one thing at a time: the next line waits until this one has been done, or 18 seconds have gone by.
let lesson = null;
const LESSON = [
  ['steer', () => (tiltLive() ? 'Tilt your phone to steer' : 'Hold the left or right side of the screen to steer')],
  ['hop', () => 'Now tap to hop'],
  ['drift', () => 'Keep turning hard to drift. Let go for a boost'],
  ['', () => 'Grab fish to go faster'],
];
function teach(T, r) {
  if (T < 0) return;
  const L = LESSON[lesson.i],
    h = L && !r?.fin ? L[1]() : '';
  if ($('hint').textContent !== h) $('hint').textContent = h;
  if (!L) return;
  if (L[0] === 'steer' && (Math.abs(steerTo) > 0.35 || (tiltLive() && Math.abs(tiltU) > 0.35) || keysX)) lesson.ok ||= T;
  lesson.t ||= T;
  if ((lesson.ok && T > lesson.ok + 0.9 && T > lesson.t + 1.6) || T > lesson.t + (L[0] ? 18 : 6)) lesson = { i: lesson.i + 1, t: 0, ok: 0 };
}
function line(prev) {
  // everyone to the start line
  if (stageKey !== g.id + g.rd) {
    clearStage();
    stageKey = g.id + g.rd;
    $('race').hidden = g.ph !== 'race';
    setWeather(0);
    $('wind').hidden = true;
    raceAt = now();
    steerTo = 0;
    wheel = tapper = null;
    raceUI = '';
    if (g.ph === 'race' && g.rd === 1) Clip.reset();
    openRace(g.X.seed, g.X.len, g.X.land, g.pl, mine(), wears, HOOKS);
    if (g.ph === 'race') {
      const c = $('land');
      c.replaceChildren(LANDS[g.X.land].name, Object.assign(document.createElement('small'), { textContent: LANDS[g.X.land].blurb }));
      c.className = '';
      void c.offsetWidth;
      c.className = 'go';
      stretch = 0;
      passAt = now() + COUNT + 5;
    }
    if (mine() < 0) feed('You’ll join the next race.');
    if (g.ph === 'race') {
      lastLead = -1;
      leadAt = now() + 9;
      tell('start', -1, -1, g.id + g.rd);
    }
  }
  $('bLock').hidden = $('pows').hidden = $('bDraw').hidden = true;
  $('hand').hidden = true;
  $('turn').textContent = '';
  $('clock').hidden = true;
  view.mode = 'race';
  lesson = g.ph === 'race' && mine() >= 0 && First.first('dash') ? { i: 0, t: 0, ok: 0 } : null;
  $('hint').textContent =
    lesson
      ? First.GOAL.dash
      : g.ph === 'race' && mine() >= 0 && g.rd === 1
      ? tiltLive()
        ? 'Tilt to steer. Tap to hop. Tap right on GO for a head start.'
        : 'Hold a side of the screen to steer. Tap to hop. Tap right on GO for a head start.'
      : '';
  tilts();
  places();
  if (g.ph === 'round' || g.ph === 'over') podium();
}
function raceEnd() {
  // the host calls it once everyone is down, or 25 seconds after the winner
  {
    const pl = minded(g.pl);
    if (pl.some((p, i) => !!p.b !== !!g.pl[i].b)) return push({ pl });
  } // somebody left or came back
  const f = finishes(),
    T = raceClock(),
    first = Math.min(...Object.values(f), 1e9),
    here = g.pl.map((p, o) => (p.b || !asleep(p) ? o : -1)).filter(o => o >= 0),
    all = here.every(o => f[o]) && here.length,
    last = Math.max(0, ...here.map(o => f[o] || 0));
  if (!((all && T > last + 1.6) || T > first + 25 || T > 280)) return;
  const res = ranks().map((o, i) => [o, f[o] ? Math.round(f[o] * 1000) : 0, f[o] ? POINTS[i] : 1]),
    pl = minded(g.pl),
    over = g.rd >= g.set.cup,
    tw = { ...g.tw };
  for (const [o, , p] of res) pl[o].s += p;
  const W = over ? res.map(x => x[0]).reduce((a, b) => (pl[b].s > pl[a].s ? b : a)) : res[0][0];
  if (over) pl[W].w = tw[pl[W].id] = (tw[pl[W].id] || 0) + 1;
  push({ ph: over ? 'over' : 'round', pl, tw, W, T: g.T + 1, X: { ...g.X, res }, nx: undefined });
}
// ---- after a race: the podium, who scored what, and where to next --------------------------
const POINTS = [10, 8, 6, 5, 4, 3],
  WAIT = 16,
  OVER = 30,
  clockOf = ms => {
    const c = Math.round(ms / 10);
    return `${(c / 6000) | 0}:${String(((c / 100) | 0) % 60).padStart(2, '0')}.${String(c % 100).padStart(2, '0')}`;
  };
let doneAt = 0,
  resKey = '',
  resT = [];
function podium() {
  const id = g.id + g.rd;
  if (resKey === id) return picks();
  resKey = id;
  doneAt = now();
  resT.forEach(clearTimeout);
  resT = [];
  const res = g.X.res || [],
    over = g.ph === 'over',
    cup = g.set.cup;
  const go = () => {
    if (resKey !== id || !g?.X) return;
    podiumUp(over ? [...res.map(x => x[0])].sort((a, b) => g.pl[b].s - g.pl[a].s) : res.map(x => x[0]), over);
    $('hud').classList.add('res');
    showRes(res, over, cup);
    music.song('menu');
  };
  if (!wipeOn()) return go();
  const w = $('wipe');
  w.hidden = false;
  w.className = '';
  void w.offsetWidth;
  w.className = 'in';
  snd.wipe();
  setTimeout(() => {
    go();
    requestAnimationFrame(() => {
      w.className = 'out';
    });
    setTimeout(() => {
      if (!pend) w.hidden = true;
    }, 420);
  }, 300);
}
function showRes(res, over, cup) {
  const id0 = g.id + g.rd;
  const w = g.pl[g.W],
    you = g.W === mine(),
    best = res[0]?.[1] || 0,
    was = o => g.pl[o].s - (res.find(x => x[0] === o)?.[2] || 0),
    row = ([o, ms, p], i) => {
      const d = document.createElement('li'),
        name = g.pl[o]?.n ?? '';
      d.dataset.o = o;
      paintC(d, o);
      d.style.setProperty('--i', i);
      if (o === mine()) d.className = 'me';
      d.innerHTML = '<b></b><i></i><span></span><small></small><em></em><u></u>';
      const q = d.children;
      q[0].textContent = i + 1;
      q[2].textContent = o === mine() ? 'You' : name;
      q[3].textContent = !ms ? 'did not finish' : i ? '+' + ((ms - best) / 1000).toFixed(2) : clockOf(ms);
      q[4].textContent = '+' + p;
      q[5].textContent = was(o);
      return d;
    };
  $('res').hidden = false;
  delete $('res').dataset.p;
  $('resT').textContent = cup > 1 ? `Race ${g.rd} of ${cup}` : 'Results';
  $('resS').textContent = LANDS[g.X.land].name;
  $('resL').replaceChildren(...res.map(row));
  $('resL').className = 'in';
  $('resB').hidden = true;
  $('bNext').disabled = true;
  picks();
  {
    const mt = res.find(x => x[0] === mine())?.[1];
    if (mt) {
      const k = `lf-best${g.X.land}${g.X.len}`,
        old = +keep(localStorage, k) || 0;
      if (!old || mt < old) {
        keep(localStorage, k, mt);
        note(old ? `New best on ${LANDS[g.X.land].name}: ${clockOf(mt)}` : `Your first time here: ${clockOf(mt)}`);
      }
    }
  }
  {
    const mp = res.find(x => x[0] === mine());
    if (mp) {
      const x = earn(mp[2] + ((myRace()?.fish || 0) >> 1));
      if (!over) note(x);
    }
  }
  const later = (f, t) =>
    resT.push(
      setTimeout(() => {
        if (g && resKey === g.id + g.rd) f();
      }, t),
    );
  later(() => {
    $('bNext').disabled = !mayPick();
  }, 2100);
  later(() => {
    // points run into the totals, then everyone moves to their place in the cup
    const L = $('resL'),
      K = [...L.children];
    K.forEach(d => {
      const o = +d.dataset.o,
        u = d.lastChild,
        a = was(o),
        b = g.pl[o].s;
      let n = 0;
      const st = () => {
        n++;
        u.textContent = Math.round(a + ((b - a) * n) / 8);
        if (n < 8) resT.push(setTimeout(st, 45));
      };
      st();
      d.children[4].classList.add('off');
    });
    snd.pick();
  }, 1500);
  if (cup > 1)
    later(() => {
      const L = $('resL'),
        K = [...L.children],
        y = K.map(d => d.offsetTop);
      K.sort((a, b) => g.pl[b.dataset.o].s - g.pl[a.dataset.o].s || K.indexOf(a) - K.indexOf(b));
      const y0 = new Map([...L.children].map((d, i) => [d, y[i]]));
      L.className = '';
      L.append(...K);
      K.forEach((d, i) => {
        d.children[0].textContent = i + 1;
        d.children[3].textContent = '';
        const dy = y0.get(d) - d.offsetTop;
        if (dy && !calmly)
          d.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.3,1.3,.5,1)' });
      });
      $('resT').textContent = over ? 'Final standings' : 'Cup standings';
      $('resS').textContent = over ? '' : g.rd === cup - 1 ? 'Last race next' : `${cup - g.rd} races to go`;
      snd.wipe();
    }, 2700);
  if (over) {
    const early = First.goes('dash') < 3,
      won = award(),
      at = 1 + g.pl.filter((q, i) => i !== mine() && q.s > (g.pl[mine()]?.s || 0)).length;
    if (mine() >= 0 && !you && cup > 1) note(`You came ${nth(at)}`);
    if (mine() >= 0 && !you && early) note('Tip: keep turning hard through a bend, then let go for a boost.');
    later(
      () => {
        $('resT').textContent = cup > 1 ? (you ? 'You win the cup!' : w.n + ' wins the cup!') : you ? 'You win!' : w.n + ' wins!';
        champ(cup > 1 ? 'the cup' : 'the race');
        snd.win();
        if (won) note(won);
        tell('win', g.W, -1, id0, true);
      },
      cup > 1 ? 3500 : 600,
    );
  } else {
    tell('win', res[0][0], -1, id0);
  }
  for (const [i, [o]] of res.entries())
    if (i === 0) botSay(o, 'win', id0);
    else if (i === res.length - 1) setTimeout(() => botSay(o, 'lose', id0), 2600);
}
const note = x => {
  const b = $('resB');
  b.textContent = b.hidden ? x : b.textContent + '\n' + x;
  b.hidden = false;
};
function picks() {
  const over = g.ph === 'over',
    at = g.nx ?? g.set.mtn;
  [...$('mtns3').children].forEach((b, i) => b.setAttribute('aria-pressed', i === at));
  $('resN').textContent = over ? 'Start the next cup on' : 'Next mountain';
  nextLabel();
}
const waitS = () => (g?.set.game === 3 ? 9 : WAIT);
function nextLabel() {
  const over = g.ph === 'over',
    left = Math.max(0, Math.ceil(waitS() - (now() - doneAt))),
    t =
      g.set.game === 3
        ? over
          ? 'Party again'
          : g.B
            ? g.rd >= g.B.T
              ? `See who won (${left})`
              : `To the board (${left})`
            : `Next game (${left})`
        : over
          ? g.set.cup > 1
            ? 'New cup'
            : 'Race again'
          : `Next race (${left})`;
  if ($('bNext').textContent !== t) $('bNext').textContent = t;
}
function mapRow() {
  const on = g.ph === 'over' && !g.set.game && !g.full; // one thing less to look at after a first game
  $('omap').hidden = !on;
  if (on) [...$('omaps').children].forEach((b, i) => b.setAttribute('aria-pressed', i === g.set.map));
}
$('bNext').onclick = () => {
  snd.pick();
  ask(g?.ph === 'over' ? 'start' : 'go');
};
$('bRoom2').onclick = () => ask('room');
let tapper = null; // the other thumb
function grab(e) {
  if (pend) return;
  ready();
  if (wheel && wheel.id !== e.pointerId && now() - wheel.t > 0.05) {
    // one thumb steers, the other one hops: it must never touch the steering
    tapper = { id: e.pointerId, x: e.clientX, y: e.clientY, now: e.clientX, t: now() };
    canvas.setPointerCapture(e.pointerId);
    return e.preventDefault();
  }
  wheel = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, t: now(), far: 0, side: 0 };
  if (!tiltLive()) anchor(e.clientX);
  else steerTo = 0; // a resting thumb leaves the steering to the tilt
  canvas.setPointerCapture(e.pointerId);
  e.preventDefault();
}
canvas.addEventListener('pointermove', e => {
  if (tapper?.id === e.pointerId) {
    tapper.now = e.clientX;
    const dx = e.clientX - tapper.x,
      dy = e.clientY - tapper.y;
    if (Math.hypot(dx, dy) > 46 && flick(Math.abs(dy) > Math.abs(dx) ? 0 : dx > 0 ? 1 : 2)) Object.assign(tapper, { x: e.clientX, y: e.clientY, t: -9 });
    return;
  }
  if (!wheel || e.pointerId !== wheel.id) return;
  wheel.far = Math.max(wheel.far, Math.hypot(e.clientX - wheel.x0, e.clientY - wheel.y));
  wheel.side = Math.max(wheel.side, Math.abs(e.clientX - wheel.x0));
  point(e.clientX);
  const f = (wheel.f ||= [wheel.x0, wheel.y]),
    dx = e.clientX - f[0],
    dy = e.clientY - f[1];
  if (now() - (wheel.ft ?? 0) > 0.25) {
    wheel.f = [e.clientX, e.clientY];
    wheel.ft = now();
  }
  if (Math.hypot(dx, dy) > 46 && flick(Math.abs(dy) > Math.abs(dx) ? 0 : dx > 0 ? 1 : 2)) wheel.f = [e.clientX, e.clientY];
});
// Thumb steering. Where the thumb comes down picks the turn: left of the middle goes left, further out turns harder. From there it is
// a stick that travels along: slide back a little to straighten up, a little more to turn the other way, wherever the thumb is.
const REACH = 46; // from straight ahead to full lock, in pixels
function anchor(x) {
  const u = (x - innerWidth / 2) / Math.min(105, innerWidth * 0.24),
    a = Math.abs(u);
  steerTo = a < 0.08 ? 0 : Math.sign(u) * Math.min(1, 0.3 + a * 0.75);
  if (wheel) wheel.ax = x - steerTo * REACH;
}
function point(x) {
  if (wheel?.ax === undefined) {
    if (!wheel || !tiltLive()) return anchor(x);
    wheel.ax = wheel.x0; // tilting: the thumb starts from straight ahead
  }
  const d = x - wheel.ax;
  if (Math.abs(d) > REACH * 1.12) wheel.ax = x - Math.sign(d) * REACH * 1.12;
  const u = Math.max(-1, Math.min(1, (x - wheel.ax) / REACH));
  steerTo = Math.abs(u) < 0.06 ? 0 : u;
}
// One tap on the start line, or a switch in the settings, turns it on. A thumb takes over only while it is dragged sideways:
// resting it on the glass, tapping to hop and flicking a trick all leave the tilt in charge.
// Tilt steering: how far the phone leans to the side, worked out from gravity, so it doesn't matter how upright you hold it.
let tiltOn = keep(localStorage, 'lf-tilt') === '1',
  tiltU = 0,
  tiltAt = -9,
  tiltAsk = 0;
const needAsk = typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function',
  tiltLive = () => tiltOn && now() - tiltAt < 1.5;
addEventListener('deviceorientation', e => {
  if (e.beta === null || e.gamma === null) return;
  const b = (e.beta * Math.PI) / 180,
    c = (e.gamma * Math.PI) / 180,
    a = ((screen.orientation?.angle ?? window.orientation ?? 0) * Math.PI) / 180,
    ux = -Math.cos(b) * Math.sin(c),
    uy = Math.sin(b),
    lean = (Math.asin(Math.max(-1, Math.min(1, -(ux * Math.cos(a) - uy * Math.sin(a))))) * 180) / Math.PI,
    m = Math.max(0, Math.abs(lean) - 2) / 20,
    to = Math.sign(lean) * Math.min(1, m ** 0.85);
  tiltU += (to - tiltU) * 0.5;
  tiltAt = now();
});
function askTilt() {
  if (!needAsk || tiltAsk === 1) return;
  tiltAsk = 1;
  DeviceOrientationEvent.requestPermission()
    .then(r => {
      tiltAsk = r === 'granted' ? 2 : 3;
      if (tiltAsk === 3) tiltSay('This iPhone said no to tilting. Close the browser fully, open the game again and tap Allow.');
      else tiltCheck();
      tilts();
    })
    .catch(() => {
      tiltAsk = 0;
      tilts();
    });
} // iPhones only allow this from a tap
addEventListener('click', () => {
  if (tiltOn && tiltAsk === 0 && g?.set.game >= 2) askTilt();
});
// In a race the ticker is kept quiet, so this goes where the hints go, and stays long enough to read.
function tiltSay(t) {
  if (!raceOn() || g.ph !== 'race') return feed(t);
  lesson = null;
  $('hint').textContent = t;
  setTimeout(() => $('hint').textContent === t && ($('hint').textContent = ''), 7000);
}
// Switched on, but nothing arrives: say so, instead of leaving somebody leaning their phone at a penguin that goes straight on.
function tiltCheck() {
  setTimeout(() => {
    if (tiltOn && !tiltLive() && !document.hidden) tiltSay('No tilt from this phone here. Hold a side of the screen to steer.');
    else if (tiltLive() && raceOn() && g.ph === 'race' && raceClock() < 0) $('hint').textContent = 'Tilt to steer. Tap to hop.';
  }, 1200);
}
const TOUCH = matchMedia('(pointer:coarse)').matches && 'DeviceOrientationEvent' in window;
function tilts() {
  for (const id of ['tTilt', 'tTilt2']) {
    $(id).setAttribute('aria-checked', tiltOn);
    $(id).onclick = () => {
      tiltOn = !tiltOn;
      keep(localStorage, 'lf-tilt', tiltOn ? 1 : 0);
      if (tiltOn) {
        if (tiltAsk !== 2) tiltAsk = 0;
        needAsk ? askTilt() : tiltCheck();
      }
      tilts();
    };
  }
  const offer = TOUCH && !tiltOn && keep(localStorage, 'lf-tilt') === null;
  $('bTilt').textContent = offer ? 'Steer by tilting' : 'Turn on tilt steering';
  $('bTilt').hidden = !(raceOn() && g.ph === 'race' && mine() >= 0 && raceClock() < 0 && (offer || (needAsk && tiltOn && tiltAsk === 0)));
}
$('bTilt').onclick = e => {
  e.stopPropagation();
  tiltOn = true;
  keep(localStorage, 'lf-tilt', 1);
  needAsk ? askTilt() : tiltCheck();
  tilts();
};
tilts();
for (const n of ['pointerup', 'pointercancel'])
  canvas.addEventListener(n, e => {
    if (tapper?.id === e.pointerId) {
      if (n === 'pointerup' && now() - tapper.t < 0.3 && Math.hypot(e.clientX - tapper.x, e.clientY - tapper.y) < 14) jump();
      tapper = null;
      return;
    }
    if (!wheel || e.pointerId !== wheel.id) return;
    if (n === 'pointerup' && wheel.far < 12 && now() - wheel.t < 0.3) jump();
    wheel = null;
    steerTo = 0;
    if (tapper) {
      // the thumbs have changed places: the one that is left takes over the steering
      const q = tapper;
      tapper = null;
      wheel = { id: q.id, x: q.now, y: q.y, x0: q.now, t: q.t, far: now() - q.t < 0.3 ? 0 : 99, side: 0 };
      if (!tiltLive()) anchor(q.now);
    }
  });
const TYPING = /INPUT|TEXTAREA|SELECT/;
const KEY = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1 };
for (const n of ['keydown', 'keyup'])
  addEventListener(n, e => {
    if (!raceOn() || TYPING.test(e.target.tagName)) return;
    if (KEY[e.key]) {
      keysX = n === 'keydown' ? KEY[e.key] : keysX === KEY[e.key] ? 0 : keysX;
      e.preventDefault();
    }
    if (n === 'keydown' && !e.repeat) {
      if (e.key === ' ' || e.key === 'ArrowUp') {
        jump();
        e.preventDefault();
      }
      if (e.key === 'Shift' || e.key === 'Enter') itemT.press();
    }
    if (n === 'keyup' && (e.key === 'Shift' || e.key === 'Enter')) itemT.release();
  });
// The item button is the same trigger as in Snowbrawl: tap for a quick one, hold for a stronger one
const itemT = trigger($('bItem'), {
  holds: raceWinds,
  ready: () => (snd.tick(), Shelf.buzz([8])),
  go: w => {
    audio();
    if (raceOn()) fire(undefined, w);
    raceUI = '';
  },
});
const nth = n => n + ['th', 'st', 'nd', 'rd'][n % 10 > 3 || ((n / 10) | 0) === 1 ? 0 : n % 10];
function places() {
  const R = ranks(),
    f = finishes(),
    r = myRace(),
    id =
      R.join() +
      '|' +
      Object.keys(f) +
      '|' +
      (r?.item ?? -1) +
      '.' +
      (r?.item >= 0 ? target(mine()) : '') +
      (r?.ammo ?? '') +
      ',' +
      (r?.spare ?? '') +
      (r?.spin > 0 ? Math.random() : '') +
      '|' +
      (r?.fish ?? 0) +
      '|' +
      hunted2 +
      '|' +
      g.pl.map(p => p.n + p.s + asleep(p));
  if (id === raceUI) return;
  raceUI = id;
  const c = $('chips'),
    was = {};
  if (!calmly) for (const d of c.children) if (d.dataset.o) was[d.dataset.o] = d.offsetLeft;
  c.className = 'x n' + g.pl.length;
  c.replaceChildren(
    ...R.map((o, i) => {
      const p = g.pl[o],
        d = document.createElement('div'),
        b = document.createElement('b'),
        n = document.createElement('span'),
        z = asleep(p);
      if (!p) return d;
      d.dataset.o = o;
      d.className = (p.id === pid ? 'me ' : '') + (f[o] ? 'up ' : '') + (o === hunted2 ? 'prey ' : '') + (z ? 'zz' : '');
      paintC(d, o);
      b.textContent = i + 1;
      n.textContent = p.id === pid ? 'You' : z ? 'away' : p.n;
      d.append(b, n);
      if (p.s) {
        const e = document.createElement('em');
        e.textContent = p.s;
        d.append(e);
      }
      d.setAttribute('aria-label', `${nth(i + 1)}, ${p.n}`);
      return d;
    }),
  );
  for (const d of c.children) {
    const x = was[d.dataset.o];
    if (x !== undefined && x !== d.offsetLeft)
      d.animate([{ transform: `translateX(${x - d.offsetLeft}px)` }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
  }
  const at = R.indexOf(mine());
  {
    // somebody you just went past, by name; not in the scramble off the line, and not more than one every few seconds
    const past = wasAhead.k === g.id + g.rd && at >= 0 ? wasAhead.L.filter(o => R.indexOf(o) > at && !f[o]) : [];
    if (past.length && now() > passAt && !f[mine()] && g.ph === 'race') {
      passAt = now() + 5;
      HOOKS.pop(at === 0 ? 'You’re in the lead!' : `Passed ${g.pl[past[0]].n}!`);
    }
    wasAhead = { k: g.id + g.rd, L: at < 0 ? [] : R.slice(0, at) };
  }
  const pt = at < 0 ? '' : nth(at + 1),
    pl0 = $('place').textContent;
  $('place').textContent = pt;
  if (pl0 && pt && pl0 !== pt && !calmly && raceClock() > 0) {
    const up = parseInt(pt) < parseInt(pl0);
    $('place').animate(
      [
        { transform: 'none', color: '#fff' },
        { transform: `scale(${up ? 1.35 : 0.8})`, color: up ? '#8dffb0' : '#ff9a8a' },
        { transform: 'none', color: '#fff' },
      ],
      { duration: 520 },
    );
  }
  $('bItem').hidden = !r || r.item < 0 || !!r.fin;
  $('fsh').hidden = !r;
  $('fshN').textContent = r ? r.fish : '';
  $('fsh').classList.toggle('max', r?.fish >= 20);
  if (r && r.item >= 0) {
    const spin = r.spin > 0,
      it = spin ? (Math.random() * ITEMS.length) | 0 : r.item,
      q = ITEMS[it],
      to = target(mine()),
      n = to >= 0 ? g.pl[to].n : '',
      aim = [1, 4, 9].includes(it);
    $('bItem').className = spin ? 'spin' : '';
    $('bItem').innerHTML =
      `<svg viewBox="0 0 24 24">${ICONS[it]}</svg><span>${spin ? '' : q.name}<small></small></span>${!spin && it === 4 ? `<em>${r.ammo}</em>` : ''}${r.spare >= 0 ? `<svg class="nx" viewBox="0 0 24 24" aria-label="Next: ${ITEMS[r.spare].name}">${ICONS[r.spare]}</svg>` : ''}`;
    $('bItem').querySelector('small').textContent = spin ? '' : !aim ? q.blurb : !n ? 'Nobody to hit' : it === 9 ? `Reel in ${n}` : `Throw at ${n}`;
  }
}
const ICONS = [
  '<path fill="#ffb52b" d="M2 12c2-1 3-1 5-.6C9 8 13 6.200 18 6.500c2.300.1 4 2.700 4 5.500s-1.700 5.400-4 5.500c-5 .3-9-1.500-11-4.900-2 .4-3 .4-5-.6z"/><circle cx="17.500" cy="10.500" r="1.200" fill="#14202a"/><path fill="#ff6a3d" d="M6.500 9.500 1 6l2.500 6L1 18l5.500-3.500z"/>',
  '<circle cx="12" cy="12" r="9" fill="#fff"/><path d="M6 14c2 3.500 6 5 10 3" stroke="#b9d2e0" stroke-width="2" fill="none" stroke-linecap="round"/>',
  '<path fill="#ff8a3d" fill-rule="evenodd" d="M12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 0 0 0-19zm0 5.500a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/><path d="M9.500 3v5M14.500 3v5M9.500 16v5M14.500 16v5" stroke="#fff" stroke-width="1.800"/>',
  '<path fill="#4fdc8b" d="M12 2l7 8h-4v5h-6v-5H5z"/><path fill="#4fdc8b" d="M7 17.500h10V21H7z"/>',
  '<circle cx="12" cy="7" r="5" fill="#fff"/><circle cx="6.500" cy="16" r="5" fill="#e6f1f7"/><circle cx="17.500" cy="16" r="5" fill="#fff"/><path d="M9.500 8.500c1 1.400 3 1.900 5 1M4 17.500c1 1.400 3 1.900 5 1M15 17.500c1 1.400 3 1.900 5 1" stroke="#a9c6d6" stroke-width="1.400" fill="none" stroke-linecap="round"/>',
  '<path fill="#7a4a2a" d="M12 9.500C9 5 5 3 .8 3.500c.6 1.200 1.300 2 2.300 2.600-.7.1-1.300.1-1.800 0 .8 1.300 1.800 2.100 3 2.600l-1.500.2c1.200 1.300 3 2.100 5 2.300l1.700.8L8.300 18l2.200-1L12 21l1.500-4 2.200 1-1.200-6 1.700-.8c2-.2 3.800-1 5-2.300l-1.500-.2c1.200-.5 2.200-1.300 3-2.600-.5.1-1.100.1-1.800 0 1-.6 1.700-1.400 2.300-2.600C19 3 15 5 12 9.500z"/><path fill="#d2622a" d="M8.300 18l2.200-1L12 21l1.500-4 2.200 1L14 13h-4z"/><circle cx="12" cy="7.500" r="2.500" fill="#f0e0c4"/><path fill="#ffc531" d="M11.200 8.200h1.600L12 10.600z"/><circle cx="11" cy="7" r=".6" fill="#14202a"/><circle cx="13" cy="7" r=".6" fill="#14202a"/>',
  '<path d="M2 8h11a3 3 0 1 0-3-3M2 12.500h16a3 3 0 1 1-3 3M2 17h8a2.500 2.500 0 1 1-2.500 2.500" stroke="#bfe9ff" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cx="19" cy="6" r="1.300" fill="#fff"/><circle cx="21" cy="20" r="1.300" fill="#fff"/>',
  '<path fill="#6fb0ee" d="M2 7c4-3 9-3 13 1l5-3c-.6 2.500-.6 4.500 0 7l-5-2c-4 3-9 2-13-3z"/><circle cx="6" cy="6.800" r="1" fill="#14202a"/><path d="M3 17c3-2 5 1 8 0s5-1.500 9 .5" stroke="#bfe9ff" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M6 21h9" stroke="#bfe9ff" stroke-width="2" stroke-linecap="round"/>',
  '<rect x="3" y="3" width="18" height="18" rx="3" fill="#e0523f"/><rect x="5" y="5" width="14" height="14" rx="1.500" fill="none" stroke="#ffd9cf" stroke-width="1.200"/><path d="M9 14.500c.5 2 5.500 2 5.500-1 0-2.500-2.800-2-2.800-4" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cx="11.700" cy="6.900" r="1.300" fill="#fff"/>',
  '<path d="M4 20 14 10" stroke="#e0b25a" stroke-width="2.400" stroke-linecap="round"/><path d="M13 3c5-.5 8.500 3 8 8M13 3l1.500 4M21 11l-4-1.500" stroke="#dbe6ec" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14.500" cy="9.500" r="2" fill="#dbe6ec"/>',
  '<path fill="#9fe8ff" d="M5 21V11a7 7 0 0 1 14 0v10l-2.400-2-2.300 2-2.300-2-2.300 2-2.300-2z"/><circle cx="9.500" cy="11" r="1.300" fill="#14202a"/><circle cx="14.500" cy="11" r="1.300" fill="#14202a"/>',
  '<path fill="#e8413c" d="M2 13l2-3h7l3-4 3 .5L21 12l1 3H3z"/><path d="M14 6l-1.500 4" stroke="#fff" stroke-width="1.500"/><rect x="2" y="15.500" width="12" height="4" rx="2" fill="#0a1218" stroke="#8ea2ae" stroke-width="1"/><path d="M15 20h5c1.500 0 2.500-.8 2.800-2" stroke="#dbe6ec" stroke-width="1.800" fill="none" stroke-linecap="round"/>',
];
let stretch = 0,
  passAt = 0,
  wasAhead = { k: '', L: [] },
  lastLead = -1,
  leadAt = 0,
  mapT = 0,
  fastOn = 0,
  shakeUI = 0;
const raceEndAt = () => LENGTHS[g.X.len] * 0.82;
let steered = 0; // what the steering came to this frame, for the tests
function racing(t, sdt, dt) {
  const tap = wheel && wheel.far < 14 && now() - wheel.t < 0.05; // maybe just a tap to hop: don't swerve for it
  const k = window.__auto
    ? pilot()
    : tap && !tiltLive()
      ? 0
      : keysX || (wheel && (!tiltLive() || wheel.side > 24) ? steerTo : tiltLive() ? tiltU : 0);
  steered = k;
  if (g.ph === 'race' || g.ph === 'round' || g.ph === 'over') raceTick(t, sdt, k);
  if (!$('bTilt').hidden && raceClock() >= 0) $('bTilt').hidden = true; // out of the way once they are off
  if (g.ph === 'race') {
    const d = packet(solo || isHost(), g.id + g.rd);
    if (d && !solo) net.fast(d);
  }
  {
    const me0 = myRace(),
      f = g.ph === 'race' && me0 && !me0.fin && (me0.boost > 0 || me0.sled > 0) ? 1 : 0;
    if (f !== fastOn) {
      fastOn = f;
      $('fast').className = f ? 'on' : '';
    }
    if (!f && me0?.tum <= 0) shakeUI = 0;
    if (g.ph !== 'race' && !$('res').hidden) nextLabel();
  }
  if (g.ph === 'race') music.song(raceClock() > -3.6 ? 'land' + g.X.land : null, myRace() && !myRace().fin && myRace().s > raceEndAt() ? 1.12 : 1);
  if (t - mapT > 0.1) {
    mapT = t;
    if (g.ph === 'race') {
      places();
      const l = ranks()[0];
      if (raceClock() > 6 && l !== lastLead && now() > leadAt && !finishes()[l]) {
        if (lastLead >= 0 || now() > leadAt + 6) tell('lead', l, -1);
        botSay(l, 'lead', g.id + (raceClock() | 0), 0.6);
        lastLead = l;
        leadAt = now() + 15;
      }
    }
    const m = raceMap(),
      p = $('prog');
    while (p.children.length < m.length) p.append(document.createElement('i'));
    while (p.children.length > m.length) p.lastChild.remove();
    m.forEach((u, o) => {
      const e = p.children[o];
      e.style.left = u * 100 + '%';
      e.style.background = hue(o);
      e.className = o === mine() ? 'me' : '';
    });
    const r = myRace(),
      T = raceClock();
    $('hint').style.opacity = T < -2.9 || $('land').className ? 0 : ''; // the name of the mountain has that spot first
    if (r && !r.fin && !stretch && r.s > raceEndAt()) {
      stretch = 1;
      passAt = now() + 3;
      HOOKS.pop('Final stretch!');
      snd.go();
    }
    if (lesson) teach(T, r);
    else if ($('hint').textContent && T > 1.5) {
      const h =
        T < 10 ? 'Keep turning hard to drift. Let go for a boost.' : T < 17 ? 'Grab fish to go faster. Tuck in behind a rival to slipstream.' : '';
      if ($('hint').textContent !== h) $('hint').textContent = h;
    }
    $('spd').textContent = r ? (r.fin ? r.fin.toFixed(2) + ' s' : Math.round(r.v * 3.6 * 0.62) + ' mph') : '';
  }
  beastTick(t, sdt);
  eyeBtn();
  ownCam(t, dt);
  spillTick();
  const held = view.hold > 0; // the picture stands still on a hard hit: there is nothing new to film
  if ($('set').hidden) frame(t, dt);
  if (!held) Clip.frame(canvas);
  talking(dt);
  fpsTick(t);
}

// ---- Penguin Party -----------------------------------------------------------------------
// g.X.k is the mini game, g.X.L the ones drawn for tonight. The games themselves live in party.js.
$('mpick').append(
  ...[{ name: 'Shuffle' }, ...Mini.MINIS].map((m, i) => {
    const b = document.createElement('button'),
      s = document.createElement('span');
    if (i) b.style.backgroundImage = `linear-gradient(transparent 40%,rgba(3,18,28,.85)),url(${miniPic(i - 1)})`;
    else b.className = 'any';
    s.textContent = m.name;
    b.append(s);
    b.onclick = () => {
      snd.tick();
      tune(i ? { minis: 1 << (i - 1), bd: 0 } : { minis: Mini.ALL });
    };
    return b;
  }),
);
$('minis').append(
  ...Mini.MINIS.map((m, i) => {
    const b = document.createElement('button'),
      t = document.createElement('span'),
      n = document.createElement('small'),
      im = document.createElement('img');
    b.className = 'tg';
    b.setAttribute('role', 'switch');
    im.loading = 'lazy';
    im.src = miniPic(i);
    im.alt = '';
    t.textContent = m.name;
    n.textContent = m.rule;
    t.append(n);
    b.append(im, t, document.createElement('u'));
    b.onclick = () => {
      const v = g.set.minis ^ (1 << i);
      v ? tune({ minis: v }) : snd.tick();
    };
    return b;
  }),
);
$('pns').append(
  ...[3, 5, 8, 12].map(n => {
    const b = document.createElement('button');
    b.className = 'seg';
    b.textContent = n;
    b.onclick = () => tune({ pn: n });
    return b;
  }),
);
$('bds').append(
  ...['The board', 'Just mini games'].map((n, i) => {
    const b = document.createElement('button');
    b.className = 'seg';
    b.textContent = n;
    b.onclick = () => tune({ bd: i ? 0 : 1 });
    return b;
  }),
);
$('bts').append(
  ...Trip.TURNS.map((n, i) => {
    const b = document.createElement('button');
    b.className = 'seg';
    b.textContent = n;
    b.onclick = () => tune({ bt: i });
    return b;
  }),
);
$('pracs').append(
  ...['Off', 'New games', 'Always'].map((n, i) => {
    const b = document.createElement('button');
    b.className = 'seg';
    b.textContent = n;
    b.onclick = () => tune({ prac: i });
    return b;
  }),
);
function bag() {
  if (g.set.game === 3) partyReady();
  [...$('mpick').children].forEach((b, i) =>
    b.setAttribute('aria-pressed', i ? g.set.minis !== Mini.ALL && !!((g.set.minis >> (i - 1)) & 1) : g.set.minis === Mini.ALL),
  );
  [...$('minis').children].forEach((b, i) => b.setAttribute('aria-checked', !!((g.set.minis >> i) & 1)));
  [...$('pracs').children].forEach((b, i) => b.setAttribute('aria-pressed', i === g.set.prac));
  $('pns').parentNode.hidden = !!g.set.bd;
  $('bts').parentNode.hidden = !g.set.bd;
  [...$('bds').children].forEach((b, i) => b.setAttribute('aria-pressed', i === (g.set.bd ? 0 : 1)));
  [...$('bts').children].forEach((b, i) => b.setAttribute('aria-pressed', i === g.set.bt));
  [...$('pns').children].forEach(b => b.setAttribute('aria-pressed', +b.textContent === g.set.pn));
}
const partyRound = (rd, n) => (g.set.bd ? boardRound(rd, n) : { ...miniRound(rd, n, g.set.pn), B: undefined });
const miniRound = (rd, n, many) => {
  const L = rd > 1 && Array.isArray(g.X?.L) ? g.X.L : Mini.deal(g.set.minis, many),
    k = L[rd - 1] ?? 0,
    known = +keep(localStorage, 'lf-known') || 0,
    pr = g.set.prac === 2 || (g.set.prac === 1 && !((known >> k) & 1)) ? 1 : 0;
  if (pr) keep(localStorage, 'lf-known', known | (1 << k));
  return { ...cardRound(rd, n), C: null, ph: 'party', X: { seed: 1 + ((Math.random() * 1e9) | 0), k, L, pr }, nx: undefined };
};
// The practice go: the same mini game with another number, then the real one starts by itself.
const PRAC = 10.5;
let prac = false;
const partyKey = () => g.id + g.rd + (prac ? 'p' : '');
function forReal() {
  if (!prac) return;
  prac = false;
  partyAt = now() - (Mini.INTRO - 3.6);
  stickP = null;
  pkey = padsUI = '';
  lastSec = -1;
  PH.tidy();
  $('bal').hidden = $('tugm').hidden = $('pads').hidden = $('bPose').hidden = $('reload').hidden = $('bSkip').hidden = $('clock').hidden = true;
  poseN = 0;
  $('hint').textContent = '';
  openParty(g.X.k, g.X.seed, g.pl, mine(), wears, PH);
  HOOKS.count('READY?');
  snd.win();
  pkey = '';
  partyChips();
}
$('bSkip').onclick = () => {
  snd.tick();
  if (prac && leads() && (solo || isHost())) slip({ X: { ...g.X, pr: 0 } });
};
let poseN = 0,
  roleS = '',
  scoreUI = '',
  haulUI = '',
  partyAt = 0,
  pkey = '',
  padsUI = '',
  stickP = null,
  holdP = 0,
  keysP = {},
  autoP = null,
  flash = -1,
  flashT = 0;
const PH = Object.create(
  HOOKS,
  Object.getOwnPropertyDescriptors({
    time: () => now() - partyAt,
    bot: o => !!g.pl[o]?.b || asleep(g.pl[o]),
    sync: d => {
      if (Math.abs(d) > 0.3) partyAt -= d;
      else partyAt -= d * 0.04;
    },
    tell: (what, a, b) => {
      tell(what, a < 0 ? undefined : a, b, undefined, b === mine());
      botSay(b, 'ouch', g.id + g.rd + (partyClock() | 0), 0.5);
    },
    ouch: (a, b) => {
      botSay(b, 'ouch', g.id + g.rd + (partyClock() | 0), 0.25);
    },
    redraw: () => {
      pkey = '';
    },
    meter: a => {
      const m = $('bal'),
        on = a !== null;
      if (m.hidden === on) m.hidden = !on;
      if (!on) return;
      m.lastChild.style.left = 50 + a * 44 + '%';
      m.className = Math.abs(a) > 0.62 ? 'low' : '';
    },
    tugOf: (q, o) => {
      const s = o >= 0 && Mini.side(o) ? -1 : 1,
        m = $('tugm');
      m.hidden = false;
      m.firstChild.style.width = 50 + clamp1(q * s) * 50 + '%';
    },
    pose: n => {
      const b = $('bPose');
      if (n === poseN) return;
      poseN = n;
      b.hidden = !n;
      b.className = n === 2 ? 'hot' : '';
      b.textContent = n === 2 ? 'Wait…' : 'Pose!';
    },
    role: s => {
      $('cardH').textContent = roleS = s;
    },
    timer: (s, T0, unit = '') => {
      const q = $('clock');
      if (s === lastSec) return;
      lastSec = s;
      q.hidden = false;
      q.textContent = s + unit;
      q.style.fontSize = unit ? '12.5px' : '';
      q.className = s <= 5 && !unit ? 'low' : '';
      q.style.setProperty('--p', s / T0);
      if (s <= 3 && s && !unit) snd.tick();
    },
    score: (sc, side, left) => {
      const id = [...sc, side, left].join();
      if (id === scoreUI) return;
      scoreUI = id;
      const b = $('tscore'),
        [l, m, r] = b.children;
      b.hidden = false;
      l.textContent = sc[0];
      r.textContent = sc[1];
      m.textContent = left;
      b.dataset.me = side;
    },
    haul: (n, st) => {
      const b = $('haul'),
        id = [n, st].join();
      if (id === haulUI) return;
      haulUI = id;
      b.hidden = n === null || !st;
      b.dataset.st = st;
      b.firstChild.textContent = st === 3 ? 0 : n;
      b.lastChild.textContent = ['', 'fish. Let go to keep them!', 'fish kept', 'Lost them all'][st];
    },
    snore: () => snd.snore?.(),
    tidy: () => {
      $('tscore').hidden = $('haul').hidden = true;
      scoreUI = haulUI = '';
    },
    out: () => {
      $('hint').textContent = 'You’re out! Tap a penguin to throw a snowball at it.';
    },
    gust: d => {
      HOOKS.warn(d > 0 ? 'Wind! >>>' : '<<< Wind!');
    },
    lit: m => {
      flash = m;
      flashT = now() + 0.34;
    },
    pads: (on, live, i, n, left) => {
      const p = $('pads'),
        f = now() < flashT ? flash : -1,
        id = [on, live, i, n, f, Math.round((left || 0) * 40)].join();
      if (id === padsUI) return;
      padsUI = id;
      p.hidden = !on;
      if (!on) return;
      p.className = live ? 'live' : '';
      $('pdots').replaceChildren(
        ...Array.from({ length: n }, (_, k) => {
          const d = document.createElement('i');
          if (live && k < i) d.className = 'on';
          return d;
        }),
      );
      $('ptime').style.width = (left || 0) * 100 + '%';
      [...$('pbs').children].forEach((b, k) => b.classList.toggle('lit', k === f));
    },
  }),
);
const clamp1 = x => Math.min(1, Math.max(-1, x));
$('pbs').append(
  ...[
    '<path d="M15 5l-7 7 7 7"/>',
    '<path d="M9 5l7 7-7 7"/>',
    '<path d="M5 15l7-7 7 7"/>',
    '<path d="M19 12a7 7 0 1 1-2.400-5.300M19 3.500V8h-4.500"/>',
  ].map((d, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', ['Left', 'Right', 'Jump', 'Spin'][i]);
    b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    b.onpointerdown = e => {
      e.preventDefault();
      audio();
      if (partyMove(i)) {
        flash = i;
        flashT = now() + 0.16;
      }
    };
    return b;
  }),
);
$('bPose').onpointerdown = e => {
  e.preventDefault();
  audio();
  partyPose();
};
// ---- The board ---------------------------------------------------------------------------
// g.B is the board (rules in trip.js, drawing in board.js); everybody's fish are their points. Each turn: everybody rolls at once,
// the host's phone works out what happens, every phone acts it out, and then there is a mini game.
const skey = () => g.id + g.rd + (g.ph === 'board' || (g.ph === 'over' && g.B) ? 'b' : ''),
  turnKey = () => g.id + '.' + g.rd,
  standing = o => (g.B ? (g.ph === 'over' ? 0 : (g.B.P[o]?.e || 0) * 1000) : 0) + (g.pl[o]?.s || 0),
  purseOf = o => (g.B && g.ph === 'over' ? g.pl[o].s % 1000 : g.pl[o].s),
  eggWord = n => `${n} Golden Egg${n === 1 ? '' : 's'}`;
let myGo = null, // what this phone is choosing: { k, st, i, r, q, w }
  myCall = null, // what it has told the others: { k, c } and, in the shop, b
  bdUI = '',
  bdShout = 0,
  bdHeard = 0;
const BH = Object.create(
  PH,
  Object.getOwnPropertyDescriptors({
    time: () => now(),
    shout: s => {
      const e = $('bdS');
      e.textContent = s;
      e.className = '';
      void e.offsetWidth;
      e.className = 'on';
      bdShout = now();
    },
    redraw: () => {
      pkey = '';
    },
  }),
);
const callOf = p => {
  const x = p.id === pid ? myCall : away().find(q => q.pid === p.id)?.bd;
  return x?.k === turnKey() ? x : null;
};
const boardRound = (rd, n) => {
  const T = Trip.TURNS[g.set.bt] || 5,
    seed = 1 + ((Math.random() * 1e9) | 0),
    m = miniRound(rd, n, T),
    B = rd > 1 && g.B ? { ...g.B, n: rd, st: 'roll', S: null } : Trip.start(n, T, seed);
  if (B.P.length < n) B.P = [...B.P, ...Array.from({ length: n - B.P.length }, Trip.fresh)]; // somebody new pulled up a chair
  return { ...m, ph: 'board', B, ...(rd > 1 ? {} : { pl: g.pl.map(p => ({ ...p, s: Trip.PURSE, k: 0 })) }) };
};
function finale() {
  const fish = g.pl.map(p => p.s),
    { P, won } = Trip.prizes(g.B);
  push({ ph: 'board', rd: g.rd + 1, T: 1, B: { ...g.B, st: 'bonus', S: null, P, won, f: fish, win: Trip.top(P, fish)[0] } });
}
function boardHost(el) {
  // only on the phone that is running things
  const B = g.B,
    m = minded(g.pl);
  if (m.some((p, i) => !!p.b !== !!g.pl[i].b)) return push({ pl: m });
  const men = g.pl.filter(p => !p.b && !asleep(p));
  if (B.st === 'roll') {
    if (el < 2.4 || (men.some(p => !callOf(p)?.c) && el < 40)) return;
    const fish = g.pl.map(p => p.s),
      calls = g.pl.map((p, o) => (!p.b && callOf(p)?.c) || Trip.botGo(B, o, fish)),
      x = Trip.play(B, fish, calls);
    return push({ T: g.T + 1, B: x.B, pl: g.pl.map((p, o) => ({ ...p, s: x.fish[o] })) });
  }
  if (B.st === 'go') {
    const T = Trip.beats(B.S).T,
      buying = B.S.shop.map(o => g.pl[o]).filter(p => p && !p.b && !asleep(p));
    if (el < T || (buying.some(p => callOf(p)?.b === undefined) && el < T + 17)) return;
    const fish = g.pl.map(p => p.s),
      buys = g.pl.map((p, o) => (p.b ? Trip.botBuy(B.P[o], fish[o]) : callOf(p)?.b || 0)),
      x = Trip.shop(B, fish, buys);
    return push({ ph: 'party', T: g.T + 1, B: { ...B, P: x.P, st: 'mini', S: null }, pl: g.pl.map((p, o) => ({ ...p, s: x.fish[o] })) });
  }
  if (B.st === 'bonus' && el > 13.6) {
    const pl = g.pl.map((p, o) => ({ ...p, s: B.P[o].e * 1000 + p.s })),
      tw = { ...g.tw };
    pl[B.win].w = tw[pl[B.win].id] = (tw[pl[B.win].id] || 0) + 1;
    push({ ph: 'over', pl, tw, W: B.win, T: g.T + 1 });
  }
}
function boardUp(prev) {
  const B = g.B;
  if (stageKey !== skey()) {
    clearStage();
    stageKey = skey();
    setWeather(0);
    $('wind').hidden = true;
    stickP = null;
    prac = false;
    PH.tidy();
    openBoard(
      B,
      g.pl.map((_, o) => purseOf(o)),
      g.pl,
      mine(),
      wears,
      BH,
    );
    if (g.set.gore) readyBeasts();
    myGo = null;
    bdUI = '';
    $('bdP').replaceChildren();
    $('bdM').textContent = 'Map';
    $('card').hidden = $('bPose').hidden = $('bSkip').hidden = $('reload').hidden = true;
    for (const id of ['bal', 'tugm', 'pads']) $(id).hidden = true;
    if (B.st === 'roll') {
      snd.arrive();
      if (g.rd === 1) BH.shout('Buy Golden Eggs with your fish. Most eggs wins!');
      else if (Trip.late(B) && !Trip.late({ ...B, n: B.n - 1 })) BH.shout(`Last ${B.T - B.n + 1} turns! Everything counts double`);
      else BH.shout(B.n === B.T ? 'Last turn!' : `Turn ${B.n}`);
    }
  } else if (prev?.B?.st !== B.st) boardPlay(B);
  $('race').hidden = $('bd').hidden = false;
  $('bLock').hidden = $('pows').hidden = $('bDraw').hidden = $('hand').hidden = $('clock').hidden = true;
  $('turn').textContent = $('hint').textContent = '';
  pkey = '';
  partyChips();
  if (g.ph === 'over') boardOver();
}
const itemPic = i =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round">${
    [
      '',
      '<rect x="2.500" y="8" width="11" height="11" rx="2.500"/><rect x="11" y="4" width="10.500" height="10.500" rx="2.500" fill="#fff"/><path d="M16.200 9.200h.1M8 13.500h.1"/>',
      '<ellipse cx="12" cy="16" rx="9" ry="4"/><path d="M4 14l2-6 2.500 5L11 6l2 7 2.500-7 2 6.500L20 8v6"/>',
      '<path d="M2 11c4-4 7-3 10 1 3-4 6-5 10-1"/><path d="M12 12v4l3 1.500"/>',
      '<path d="M2 13c2-5 7-7 12-5 3 1 4 3 5 5l3-3v7c-6 4-18 3-20-4z"/><path d="M7 5c0-2 1.500-3 3-3M10 2c1.500 0 3 1 3 3"/>',
    ][i]
  }</svg>`;
function sendCall(p) {
  myCall = { ...(myCall?.k === turnKey() ? myCall : {}), k: turnKey(), ...p };
  if (!solo) net.publish({ bd: myCall });
}
function throwDice() {
  const m = myGo;
  if (!m || m.st !== 'pick' || now() - m.at < 0.5) return;
  audio();
  if (m.i !== Trip.TAXI) {
    m.r = Trip.roll();
    if (m.i === Trip.DICE) m.q = Trip.roll();
  }
  snd.thud(6);
  snd.pick();
  Shelf.buzz(30);
  boardCall(mine(), m);
  m.st = 'way';
  m.at = now();
  steerOn();
}
function steerOn() {
  // is there still a fork to choose at?
  const m = myGo,
    at = g.B.P[mine()].at;
  if (m.i !== Trip.TAXI) {
    const q = Trip.walk(at, m.r + (m.q || 0), m.w);
    boardLit(q.path);
    if (q.ask >= 0) {
      m.ask = q.ask;
      return (bdUI = '');
    }
  }
  m.st = 'sent';
  m.ask = -1;
  bdUI = '';
  sendCall({ c: { r: m.r || 1, q: m.q || 0, i: m.i, w: m.w } });
}
function boardPanel() {
  // the buttons at the bottom: roll, choose a way, wait, or shop
  const B = g.B,
    o = mine(),
    P = $('bdP'),
    p = B.P[o],
    btn = (html, f, c = '') => {
      const b = document.createElement('button');
      b.innerHTML = html;
      b.className = c;
      b.onclick = f;
      return b;
    },
    put = (id, f) => {
      if (id === bdUI) return;
      bdUI = id;
      P.replaceChildren(...f());
    },
    text = s => Object.assign(document.createElement('p'), { textContent: s });
  const left = p && B.egg >= 0 ? Trip.dist(p.at, B.egg) : 0;
  const head = g.ph === 'over' || B.st === 'bonus' ? '' : `Turn ${B.n} of ${B.T}`;
  if ($('bdT').firstChild.textContent !== head) $('bdT').firstChild.textContent = head;
  const sub = !head
    ? ''
    : B.st === 'roll' && p
      ? `Golden Egg: ${left} space${left === 1 ? '' : 's'} away. ${Trip.PRICE} fish`
      : Trip.late(B)
        ? 'Everything counts double'
        : '';
  if ($('bdT').lastChild.textContent !== sub) $('bdT').lastChild.textContent = sub;
  $('bdT').hidden = !head;
  $('bdM').hidden = B.st !== 'roll';
  if (B.st === 'roll' && p) {
    if (myGo?.k !== turnKey()) {
      const had = myCall?.k === turnKey() && myCall.c;
      myGo = had ? { k: turnKey(), st: 'sent', ...myCall.c } : { k: turnKey(), st: 'pick', i: 0, w: [], at: now() };
      if (had) boardCall(o, had);
    }
    const m = myGo;
    if (window.__auto && m.st === 'pick' && now() - m.at > 0.9) {
      const c = Trip.botGo(
        B,
        o,
        g.pl.map(q => q.s),
      );
      m.i = c.i;
      throwDice();
    }
    if (window.__auto && m.st === 'way' && m.ask >= 0) {
      m.w.push(Math.random() < 0.5 ? 1 : 0);
      steerOn();
    }
    if (m.st === 'pick')
      return put(['pick', m.i, p.it].join(), () => {
        const row = document.createElement('div');
        row.className = 'its';
        row.append(
          ...p.it.map(i => {
            const b = btn(`${itemPic(i)}<span>${Trip.ITEMS[i].name}<small>${Trip.ITEMS[i].does}</small></span>`, () => {
              snd.tick();
              m.i = m.i === i ? 0 : i;
              bdUI = '';
            });
            b.setAttribute('aria-pressed', m.i === i);
            return b;
          }),
        );
        return [
          ...(p.it.length ? [row] : []),
          btn(m.i === Trip.TAXI ? 'Call the whale!' : m.i === Trip.DICE ? 'Roll two!' : 'Roll!', throwDice, 'go'),
        ];
      });
    if (m.st === 'way')
      return put(['way', m.ask, m.w].join(), () => {
        const row = document.createElement('div');
        row.className = 'ways';
        row.append(
          ...Trip.SPACES[m.ask].next.map((n, k) => {
            const d = Trip.dist(n, B.egg) + 1,
              got = g.pl[o].s >= Trip.PRICE && Trip.walk(p.at, m.r + (m.q || 0), m.w).path.includes(B.egg); // bought on the way here
            return btn(`${Trip.FORKS[m.ask][k]}<small>${got ? (k ? 'Shorter' : 'Longer') : `Egg in ${d}`}</small>`, () => {
              snd.tick();
              m.w.push(k);
              steerOn();
            });
          }),
        );
        return [text(`You rolled ${m.r + (m.q || 0)}. Which way?`), row];
      });
    const wait = g.pl.filter(q => !q.b && !asleep(q) && q.id !== pid && !callOf(q)?.c).map(q => q.n);
    return put('sent' + wait, () => [text(wait.length ? `Waiting for ${wait.join(', ')}` : 'Here we go!')]);
  }
  if (B.st === 'go' && B.S.shop.includes(o) && boardDone() && !(myCall?.k === turnKey() && myCall.b !== undefined)) {
    const s = Math.max(0, Math.ceil(15 - (now() - gAt - Trip.beats(B.S).T)));
    const buy = i => () => {
      i ? snd.pick() : snd.tick();
      sendCall({ b: i });
      bdUI = '';
    };
    if (window.__auto || !s) return buy(window.__auto ? Trip.botBuy(p, g.pl[o].s) : 0)();
    put(['shop', p.it, g.pl[o].s].join(), () => {
      const L = document.createElement('div');
      L.className = 'its';
      L.append(
        ...[1, 2, 3, 4].map(i => {
          const q = Trip.ITEMS[i],
            b = btn(`${itemPic(i)}<span>${q.name}<small>${q.does}</small></span><em>${q.cost}</em>`, buy(i));
          b.disabled = g.pl[o].s < q.cost;
          return b;
        }),
      );
      return [text(`The shop. You have ${g.pl[o].s} fish`), L, btn(`No thanks`, buy(0), 'no')];
    });
    const n = P.lastChild,
      t = `No thanks (${s})`;
    if (n && n.textContent !== t) n.textContent = t;
    return;
  }
  put('none' + (B.st === 'go' && boardDone() ? B.S.shop.length : ''), () => (B.st === 'go' && boardDone() ? [text('Somebody’s at the shop…')] : []));
}
function boarding(t, sdt, dt) {
  boardTick(t, sdt);
  if (g && (g.ph === 'board' || g.ph === 'over')) {
    if (g.ph === 'board') {
      boardPanel();
      if (g.B.st === 'roll' && now() - bdHeard > 0.25) {
        bdHeard = now();
        g.pl.forEach((p, o) => {
          const c = !p.b && p.id !== pid && callOf(p)?.c;
          if (c) boardCall(o, c);
        });
      }
    }
    if (bdShout && now() - bdShout > 2.6) {
      bdShout = 0;
      $('bdS').className = '';
    }
    partyChips();
    if (!$('res').hidden) nextLabel();
  }
  music.song('menu');
  beastTick(t, sdt);
  eyeBtn();
  if ($('set').hidden) frame(t, dt);
  talking(dt);
  fpsTick(t);
}
$('bdM').onclick = () => {
  snd.tick();
  const on = boardMap(!boardMap());
  $('bdM').textContent = on ? 'Back' : 'Map';
};
function boardOver() {
  const id = g.id + g.rd;
  if (resKey === id) return nextLabel();
  resKey = id;
  doneAt = now();
  resT.forEach(clearTimeout);
  resT = [];
  $('bdP').replaceChildren();
  bdUI = '';
  boardSheet();
  $('hud').classList.add('res');
  $('res').hidden = false;
  $('res').dataset.p = 1;
  $('resT').textContent = g.W === mine() ? 'You win the island!' : `${g.pl[g.W].n} wins the island!`;
  $('resS').textContent = '';
  $('resL').className = '';
  $('resB').hidden = true;
  $('bNext').disabled = !mayPick();
  const L = g.pl.map((p, o) => o).sort((a, b) => g.pl[b].s - g.pl[a].s);
  $('resL').replaceChildren(
    ...L.map((o, i) => {
      const d = document.createElement('li'),
        p = g.B.P[o];
      d.dataset.o = o;
      paintC(d, o);
      d.style.setProperty('--i', i);
      if (o === mine()) d.className = 'me';
      d.innerHTML = '<b></b><i></i><span></span><small></small><em class="off"></em><u></u>';
      const c = d.children;
      c[0].textContent = L.findIndex(q => g.pl[q].s === g.pl[o].s) + 1;
      c[2].textContent = o === mine() ? 'You' : g.pl[o].n;
      c[3].textContent = `${purseOf(o)} fish, won ${p.w} game${p.w === 1 ? '' : 's'}`;
      c[5].textContent = p.e;
      return d;
    }),
  );
  nextLabel();
  const w = award(),
    my = mine();
  if (my >= 0) note(earn(10 + 4 * g.B.P[my].e + (g.W === my ? 15 : 0)));
  resT.push(
    setTimeout(() => {
      if (!g || resKey !== g.id + g.rd) return;
      champ('the island');
      snd.win();
      if (w) note(w);
      tell('win', g.W, -1, id, true);
    }, 900),
  );
}

function boardChips() {
  const id = ['b', g.ph, ...g.pl.map((p, o) => p.n + boardFish(o) + '.' + boardEggs(o) + asleep(p))].join();
  if (id === pkey) return;
  pkey = id;
  const c = $('chips');
  c.className = 'x eg n' + g.pl.length;
  c.replaceChildren(
    ...g.pl.map((p, o) => {
      const d = document.createElement('div'),
        b = document.createElement('b'),
        n = document.createElement('span'),
        e = document.createElement('em');
      d.dataset.o = o;
      d.className = (p.id === pid ? 'me ' : '') + (asleep(p) ? 'zz' : '');
      paintC(d, o);
      b.textContent = boardFish(o);
      e.textContent = boardEggs(o);
      n.textContent = p.id === pid ? 'You' : asleep(p) ? 'away' : p.n;
      d.append(b, n, e);
      d.setAttribute('aria-label', `${p.n}: ${eggWord(boardEggs(o))}, ${boardFish(o)} fish`);
      return d;
    }),
  );
}
function partyUp() {
  if (stageKey !== g.id + g.rd) {
    clearStage();
    stageKey = g.id + g.rd;
    setWeather(0);
    $('wind').hidden = true;
    partyAt = now();
    stickP = null;
    holdP = 0;
    steerTo = 0;
    wheel = null;
    pkey = padsUI = '';
    const m = Mini.MINIS[g.X.k],
      live = g.ph === 'party';
    roleS = '';
    lastSec = -1;
    PH.tidy();
    prac = live && !!g.X.pr;
    openParty(g.X.k, g.X.seed + (prac ? 77 : 0), g.pl, mine(), wears, PH);
    $('bSkip').hidden = true;
    if (g.set.gore) readyBeasts();
    $('race').hidden = !live;
    $('bal').hidden = $('tugm').hidden = $('pads').hidden = true;
    $('card').hidden = !live;
    $('bPose').hidden = true;
    poseN = 0;
    $('reload').hidden = true;
    if (live) {
      const which = g.B ? 'the mini game' : `game ${g.rd} of ${g.set.pn}`;
      $('cardN').textContent = prac ? `Practice, then ${which}` : g.B ? `Turn ${g.rd} of ${g.B.T}` : `Game ${g.rd} of ${g.set.pn}`;
      $('cardT').textContent = m.name;
      $('cardR').textContent = m.rule;
      $('cardH').textContent = g.X.k === Mini.EGG && !tiltLive() ? 'Hold the left or right side of the screen to tip it back to the middle.' : m.how;
      if (roleS) $('cardH').textContent = roleS;
      $('cardI').src = miniPic(g.X.k);
      snd.box();
      if (mine() < 0) feed('You’ll join the next game.');
    }
  }
  $('bLock').hidden = $('pows').hidden = $('bDraw').hidden = true;
  $('hand').hidden = true;
  $('turn').textContent = '';
  $('clock').hidden = true;
  $('hint').textContent = '';
  pkey = '';
  partyChips();
  if (g.ph === 'round' || g.ph === 'over') partyRes();
}
function partyChips() {
  if (boardOn()) return boardChips();
  const S = partyState(),
    R = partyRows(),
    live = g.ph === 'party',
    hot = o => (S.cap === o && live) || !!S.F?.some(f => f.hold === o) || S.gull?.o === o,
    id = [
      g.ph,
      ...R.map((_, o) => hot(o)),
      ...R.map(r => (r.out ? 1 : 0) + '.' + (Mini.tallied(g.X.k) ? r.score : 0)),
      ...g.pl.map(p => p.n + p.s + asleep(p)),
    ].join();
  if (id === pkey) return;
  pkey = id;
  const c = $('chips');
  c.className = 'x n' + g.pl.length;
  c.replaceChildren(
    ...g.pl.map((p, o) => {
      const d = document.createElement('div'),
        b = document.createElement('b'),
        n = document.createElement('span'),
        z = asleep(p),
        r = R[o],
        fishy = live && Mini.tallied(g.X.k);
      d.dataset.o = o;
      d.className =
        (p.id === pid ? 'me ' : '') +
        (live && r?.out && g.X.k !== Mini.STATUE && g.X.k !== Mini.CART ? 'out ' : '') +
        (live && r?.out && (g.X.k === Mini.STATUE || g.X.k === Mini.CART) ? 'rdy ' : '') +
        (live && hot(o) ? 'prey ' : '') +
        (z ? 'zz' : '');
      paintC(d, o);
      b.textContent = fishy ? (g.X.k === Mini.PAINT ? Math.round((r?.score ?? 0) / 10) + '%' : (r?.score ?? 0)) : p.s;
      n.textContent = p.id === pid ? 'You' : z ? 'away' : p.n;
      d.append(b, n);
      d.setAttribute('aria-label', `${p.n}, ${p.s} points`);
      return d;
    }),
  );
}
function pgrab(e) {
  if (pend) return;
  canvas.setPointerCapture(e.pointerId);
  e.preventDefault();
  const k = g.X.k;
  holdP++;
  if (partyReload() >= 0) {
    partyThrow(e.clientX, e.clientY);
    return;
  }
  if (Mini.tappy(k)) return partyTap(e.clientX, e.clientY);
  if (stickP) return partyTap(e.clientX, e.clientY);
  stickP = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: 0, z: 0, t: now(), far: 0 };
  if (k === Mini.EGG) point(e.clientX);
}
canvas.addEventListener('pointermove', e => {
  const s = stickP;
  if (!s || e.pointerId !== s.id) return;
  if (g?.X?.k === Mini.EGG) return point(e.clientX);
  if (g?.X?.k === Mini.CART) {
    // each swipe counts as soon as it is a swipe, and the next one starts from there
    const a = e.clientX - (s.sx ?? s.x0),
      b = e.clientY - (s.sy ?? s.y0);
    s.far = Math.max(s.far, Math.hypot(a, b));
    if (Math.hypot(a, b) < 26) return;
    const m = Math.abs(a) > Math.abs(b) ? (a < 0 ? 0 : 1) : b < 0 ? 2 : 3;
    if (m !== s.m || now() - s.mt > 0.3) partyMove(m);
    s.m = m;
    s.mt = now();
    s.sx = e.clientX;
    s.sy = e.clientY;
    return;
  }
  const L = 46;
  let dx = e.clientX - s.x0,
    dy = e.clientY - s.y0;
  const d = Math.hypot(dx, dy);
  s.far = Math.max(s.far, d);
  if (d > L) {
    s.x0 += dx * (1 - L / d);
    s.y0 += dy * (1 - L / d);
    dx *= L / d;
    dy *= L / d;
  }
  s.x = Math.abs(d) < 7 ? 0 : dx / L;
  s.z = Math.abs(d) < 7 ? 0 : dy / L;
});
for (const n of ['pointerup', 'pointercancel'])
  canvas.addEventListener(n, e => {
    holdP = Math.max(0, holdP - 1);
    if (!stickP || e.pointerId !== stickP.id) return;
    if (n === 'pointerup') {
      if (stickP.far < 12 && now() - stickP.t < 0.28) partyTap(e.clientX, e.clientY);
      else partyLift();
    }
    stickP = null;
    steerTo = 0;
  });
const PK = { ArrowLeft: 0, a: 0, ArrowRight: 1, d: 1, ArrowUp: 2, w: 2, ArrowDown: 3, s: 3 };
for (const n of ['keydown', 'keyup'])
  addEventListener(n, e => {
    if (!partyOn() || TYPING.test(e.target.tagName)) return;
    const k = PK[e.key],
      down = n === 'keydown';
    if (k !== undefined) {
      keysP[k] = down;
      if (down && !e.repeat && partyMove(k)) {
        flash = k;
        flashT = now() + 0.16;
      }
      e.preventDefault();
    }
    if (e.key === ' ') {
      if (down && !e.repeat) partyTap();
      keysP.s = down;
      e.preventDefault();
    }
  });
function partying(t, sdt, dt) {
  const k = g?.X?.k,
    kx = (keysP[1] ? 1 : 0) - (keysP[0] ? 1 : 0),
    kz = (keysP[3] ? 1 : 0) - (keysP[2] ? 1 : 0);
  partyTick(
    t,
    sdt,
    autoP
      ? autoP(k)
      : { x: stickP?.x || kx, z: stickP?.z || kz, hold: holdP > 0 || !!keysP.s || !!keysP[2], u: kx || (stickP ? steerTo : tiltLive() ? tiltU : 0) },
    solo || isHost(),
  );
  if (g?.ph === 'party') {
    const C = partyClock(),
      d = partyPacket(partyKey());
    if (d && !solo) net.fast(d);
    partyChips();
    {
      const u = partyReload(),
        b = $('reload');
      if (b.hidden !== u < 0) b.hidden = u < 0;
      if (u >= 0) {
        b.firstChild.style.width = u * 100 + '%';
        b.className = u >= 1 ? 'on' : '';
      }
    }
    const c = $('card');
    if (!c.hidden && C > -2.6) c.hidden = true;
    if (prac) {
      if (C > -2.6) {
        const s = `Practice: ${Math.max(0, Math.ceil(PRAC - C))}`;
        if ($('hint').textContent !== s) $('hint').textContent = s;
        $('bSkip').hidden = !(leads() && (solo || isHost()));
      }
      if (C >= PRAC || !g.X.pr) forReal();
    }
    music.song(C > -3.4 ? 'land' + ((g.rd - 1) % 4) : 'menu', C > Mini.MINIS[k].T * 0.7 ? 1.12 : 1);
    if (k === Mini.FISH && C > 0) {
      const s = Math.max(0, Math.ceil(Mini.MINIS[k].T - C)),
        q = $('clock');
      if (s !== lastSec) {
        lastSec = s;
        q.hidden = false;
        q.textContent = s;
        q.className = s <= 5 ? 'low' : '';
        q.style.setProperty('--p', s / Mini.MINIS[k].T);
        if (s <= 3) snd.tick();
      }
    } else if (k < 8 && !$('clock').hidden) $('clock').hidden = true;
  } else if (!$('res').hidden) nextLabel();
  beastTick(t, sdt);
  eyeBtn();
  ownCam(t, dt);
  if ($('set').hidden) frame(t, dt);
  talking(dt);
  fpsTick(t);
}
function partyEnd() {
  // the host calls it once the mini game is decided
  if (!partyOn() || stageKey !== g.id + g.rd || prac) return;
  const m = minded(g.pl);
  if (m.some((p, i) => !!p.b !== !!g.pl[i].b)) return push({ pl: m });
  const k = g.X.k,
    C = partyClock(),
    S = partyState(),
    rows = partyRows().map(r => ({ o: r.o, out: r.out, score: r.score, bonus: r.bonus, cap: S.cap === r.o })),
    won = S.won ?? -1;
  if (Mini.teams(k) ? !(won >= 0 && C > S.wonAt + 3.4) : k === Mini.BEAR ? !partyDone() && C < Mini.MINIS[k].T : C < Mini.done(k, rows, C)) return;
  const res = Mini.rank(k, rows, won).map(r => [
      r.o,
      r.at,
      r.pts,
      r.cap
        ? -rows.filter(q => q.out).length - 1
        : k === Mini.HOCKEY
          ? S.sc[0] * 10 + S.sc[1]
          : Mini.tallied(k) || ((k === Mini.STATUE || k === Mini.CART) && !r.out)
            ? r.score
            : Math.round(r.out * 1000),
      r.bonus || 0,
    ]),
    pl = m,
    over = !g.B && g.rd >= g.X.L.length,
    tw = { ...g.tw };
  let B = g.B;
  if (B) {
    // on the board points are fish, and the last turns pay double
    B = { ...B, P: B.P.map(p => ({ ...p })) };
    for (const q of res) {
      q[2] *= Trip.mul(B);
      B.P[q[0]].g += q[2];
      if (!q[1]) B.P[q[0]].w++;
    }
  }
  for (const [o, , p] of res) pl[o].s += p;
  const W = over ? res.map(x => x[0]).reduce((a, b) => (pl[b].s > pl[a].s ? b : a)) : res[0][0];
  if (over) pl[W].w = tw[pl[W].id] = (tw[pl[W].id] || 0) + 1;
  push({ ph: over ? 'over' : 'round', pl, tw, W, B, T: g.T + 1, X: { ...g.X, res } });
}
function partyRes() {
  const id = g.id + g.rd;
  if (resKey === id) return nextLabel();
  resKey = id;
  doneAt = now();
  resT.forEach(clearTimeout);
  resT = [];
  const res = g.X.res || [],
    over = g.ph === 'over',
    k = g.X.k;
  const say = ([o, at, , v, b]) =>
    (b ? `${b} pose${b > 1 ? 's' : ''}, ` : '') +
    (Mini.solo1(k) && v < 0
      ? `${k === Mini.ZAM ? 'drove, flattened' : 'cannon, sank'} ${-v - 1}`
      : k === Mini.HOCKEY
        ? `${TEAMN[Mini.side(o)]} team, ${Mini.side(o) ? v % 10 : (v / 10) | 0} goals`
        : k === Mini.PAINT
          ? `${(v / 10).toFixed(1)}%`
          : k === Mini.FISH || k === Mini.BEAR
            ? `${v} fish`
            : k === Mini.TANKS
              ? `${v} hit${v === 1 ? '' : 's'}`
              : k === Mini.SHOP || k === Mini.FISHING
                ? `${v} point${v === 1 ? '' : 's'}`
                : k === Mini.STATUE || k === Mini.CART
                  ? v > 1000
                    ? (v / 1000).toFixed(1) + ' s'
                    : `${Math.round(v / 10)}% there`
                  : k === Mini.TUG
                    ? at
                      ? 'eaten'
                      : 'pulled through'
                    : !v
                      ? 'survived'
                      : `${(v / 1000).toFixed(1)} s`);
  const show = () => {
    if (resKey !== id || !g?.X) return;
    partyStand(over ? [...res.map(x => x[0])].sort((a, b) => g.pl[b].s - g.pl[a].s) : res.map(x => x[0]), over);
    $('race').hidden = true;
    $('card').hidden = true;
    $('hint').textContent = '';
    $('hud').classList.add('res');
    music.song('menu');
    const was = o => g.pl[o].s - (res.find(x => x[0] === o)?.[2] || 0);
    $('res').hidden = false;
    $('res').dataset.p = 1;
    $('resT').textContent = Mini.MINIS[k].name;
    $('resS').textContent = g.B
      ? `Turn ${g.rd} of ${g.B.T}${Trip.late(g.B) ? ', double fish' : ''}`
      : over
        ? 'Last game'
        : `Game ${g.rd} of ${g.X.L.length}`;
    $('resL').className = 'in';
    $('resB').hidden = true;
    $('bNext').disabled = true;
    nextLabel();
    $('resL').replaceChildren(
      ...res.map((q, i) => {
        const o = q[0],
          d = document.createElement('li');
        d.dataset.o = o;
        paintC(d, o);
        d.style.setProperty('--i', i);
        if (o === mine()) d.className = 'me';
        d.innerHTML = '<b></b><i></i><span></span><small></small><em></em><u></u>';
        const c = d.children;
        c[0].textContent = q[1] + 1;
        c[2].textContent = o === mine() ? 'You' : (g.pl[o]?.n ?? '');
        c[3].textContent = say(q);
        c[4].textContent = '+' + q[2];
        c[5].textContent = was(o);
        return d;
      }),
    );
    const mp = res.find(x => x[0] === mine());
    if (mp) {
      const x = earn(mp[2] + (k === Mini.FISH || k === Mini.BEAR ? mp[3] >> 1 : 0));
      if (!over) note(x);
    }
    const later = (f, t) =>
      resT.push(
        setTimeout(() => {
          if (g && resKey === g.id + g.rd) f();
        }, t),
      );
    later(() => {
      $('bNext').disabled = !mayPick();
    }, 1700);
    later(() => {
      const L = $('resL'),
        K = [...L.children];
      K.forEach(d => {
        const o = +d.dataset.o,
          u = d.lastChild,
          a = was(o),
          b = g.pl[o].s;
        let n = 0;
        const st = () => {
          n++;
          u.textContent = Math.round(a + ((b - a) * n) / 8);
          if (n < 8) resT.push(setTimeout(st, 45));
        };
        st();
        d.children[4].classList.add('off');
      });
      snd.pick();
    }, 1400);
    later(() => {
      const L = $('resL'),
        K = [...L.children],
        y0 = new Map(K.map(d => [d, d.offsetTop]));
      K.sort((a, b) => standing(+b.dataset.o) - standing(+a.dataset.o) || K.indexOf(a) - K.indexOf(b));
      L.className = '';
      L.append(...K);
      K.forEach((d, i) => {
        d.children[0].textContent = K.findIndex(q => standing(+q.dataset.o) === standing(+d.dataset.o)) + 1;
        d.children[3].textContent = g.B ? eggWord(g.B.P[d.dataset.o].e) : '';
        const dy = y0.get(d) - d.offsetTop;
        if (dy && !calmly)
          d.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.3,1.3,.5,1)' });
      });
      $('resT').textContent = over ? (g.W === mine() ? 'You win the party!' : g.pl[g.W].n + ' wins the party!') : 'Party standings';
      $('resS').textContent = over ? '' : g.B ? (g.rd >= g.B.T ? 'That was the last turn!' : '') : `Next: ${Mini.MINIS[g.X.L[g.rd]]?.name ?? ''}`;
      snd.wipe();
    }, 2700);
    if (over) {
      const w = award();
      later(() => {
        champ('the party');
        snd.win();
        if (w) note(w);
        tell('win', g.W, -1, id, true);
      }, 3000);
    }
    botSay(res[0][0], 'win', id);
    setTimeout(() => botSay(res.at(-1)[0], 'lose', id), 2600);
  };
  if (!wipeOn()) return show();
  const w = $('wipe');
  w.hidden = false;
  w.className = '';
  void w.offsetWidth;
  w.className = 'in';
  snd.wipe();
  setTimeout(() => {
    show();
    requestAnimationFrame(() => {
      w.className = 'out';
    });
    setTimeout(() => {
      if (!pend) w.hidden = true;
    }, 420);
  }, 300);
}

// ---- Crazy Eights ----------------------------------------------------------------------
// Same rooms, seats and penguins as the slide. g.C is the table (rules in cards.js, drawing in table.js), g.T counts moves.
const seatsFor = n =>
  Array.from({ length: n }, (_, o) => {
    const a = homeAngle(o, n);
    return [o, q3(Math.cos(a) * SEAT), q3(Math.sin(a) * SEAT), 1];
  });
const cardRound = (rd, n) => ({
  ph: 'card',
  rd,
  T: 1,
  C: deal(n, rd - 1, (Math.random() * 1e9) | 0, GORE_CARDS[g.set.gore]),
  P: seatsFor(n),
  M: null,
  A: [],
  S: [],
  U: [],
  I: [],
  K: [],
  F: [],
  H: [],
  J: [],
  L: [],
  Z: null,
  w: null,
  wt: 0,
  rp: 0,
  W: -1,
  R0: SEAT + 1.5,
  R: SEAT + 1.5,
  next: SEAT + 1.5,
});
let sentMoves = [],
  hunted = null;
const moveOf = x => (x?.cm && x.cm.i === g.id + g.rd && Array.isArray(x.cm.l) ? x.cm.l.find(m => m?.[0] === g.T)?.[1] : null);
function predict(N) {
  const prev = g;
  g = { ...g, C: N, T: g.T + 1, M: null, v: g.v + 1 };
  guess = true;
  enter(prev);
}
function move(m) {
  // my move: shown at once here, sent to everyone else
  if (pend || g?.ph !== 'card' || g.C.t !== mine() || (!isHost() && sentMoves.some(x => x[2] === key()))) return;
  const N = play(g.C, m);
  if (!N) {
    snd.tick();
    return;
  }
  $('suits').hidden = true;
  if (isHost()) return commit(N);
  sentMoves = [...sentMoves.filter(x => x[3] === g.id + g.rd).slice(-39), [g.T, m, key(), g.id + g.rd]];
  net.publish({ cm: { i: g.id + g.rd, l: sentMoves.map(x => [x[0], x[1]]) } });
  if (N.w === undefined) predict(N);
  else {
    document.querySelector(`#hand [data-c="${m.c}"]`)?.classList.add('go');
  }
}
function arrivals(pl) {
  // latecomers take a bot's seat if the table is full, or pull up a chair
  pl = minded(pl);
  if (!solo)
    for (const q of away()) {
      if (q.sit || !awake(q.pid) || !letIn(q.pid) || pl.some(p => p.id === q.pid)) continue;
      const who = {
        id: q.pid,
        n: lone(
          q.nick,
          pl.filter(p => p.n !== String(q.nick).slice(0, 12) || double(pl, q) < 0).map(p => p.n.toLowerCase().replace(/\s/g, '')),
        ),
        h: okHat(q.fit?.h),
        p: okScarf(q.fit?.p),
        x: okGear(q.fit?.x),
        e: okFace(newLook(q.fit)?.e),
        sh: okShoe(q.fit?.sh),
        c: spare(pl, q.fit?.c),
        f: q.fit?.f ? 1 : 0,
        w: g.tw?.[q.pid] || 0,
        b: 0,
      };
      const d = double(pl, q);
      if (d >= 0) pl = pl.map((p, i) => (i === d ? { ...p, ...who, c: p.c, w: p.w } : p));
      else if (pl.length < RULES.maxPlayers) pl = [...pl, { ...who, s: 0, k: 0 }];
      else {
        const b = pl.findIndex(p => p.b === 1);
        if (b >= 0) pl = pl.map((p, i) => (i === b ? { ...who, c: p.c, s: p.s, k: p.k } : p));
      }
    }
  return pl;
}
function commit(N) {
  const pl = minded(g.pl),
    base = { C: N, T: g.T + 1, M: null };
  if (N.w === undefined) {
    return push({ ...base, ph: 'card', pl });
  }
  const W = N.w;
  pl[W].s++;
  const over = pl[W].s >= g.set.win,
    tw = { ...g.tw };
  if (over) pl[W].w = tw[pl[W].id] = (tw[pl[W].id] || 0) + 1;
  push({ ...base, ph: over ? 'over' : 'round', pl, tw, W });
}
function cardTurn(el) {
  const C = g.C,
    p = g.pl[C.t],
    go = m => {
      const N = m && play(C, m);
      if (N) commit(N);
      return !!N;
    };
  const now1 = arrivals(g.pl);
  if (now1.length > g.pl.length || now1.some((q, i) => q.id !== g.pl[i].id)) {
    let N = C;
    for (let i = g.pl.length; i < now1.length; i++) N = N && seat(N);
    if (N) return push({ pl: now1, C: N, P: seatsFor(now1.length) });
  }
  if (el < 4.6 && (C.ev.kill ?? C.ev.maul) !== undefined && p.b) return; // let the attack play out
  if (p.b) {
    if (el > (g.T === 1 ? 2.6 : 1.25 + ((g.T * 7) % 5) * 0.17)) go(think(C, g.set.lvl));
    return;
  }
  if (p.id !== pid) {
    if (go(moveOf(away().find(q => q.pid === p.id)))) return;
    if (el > 8 && absent(p.id) > 2000) return void go({ z: 1 });
  }
  if (el > (C.dr ? Math.min(10, g.set.time) : g.set.time) + (p.id === pid ? 0 : 1.2)) go(C.dr ? { k: 1 } : { d: 1 });
}
function sit(prev) {
  // every phone: show the table as it now stands
  const C = g.C,
    o = mine(),
    fresh = stageKey !== g.id + g.rd;
  if (fresh) {
    sim = null;
    buildFloe(0, SEAT + 1.5, SEAT + 1.5);
    stage();
    table(true);
    setWeather(0);
    $('wind').hidden = true;
    if (g.set.gore) readyBeasts();
    C.x.forEach((x, i) => {
      if (x) {
        pens[i].dead = true;
        pens[i].show(false);
      }
    });
  }
  if (g.ph !== 'over' && g.ph !== 'round') view.mode = 'cards';
  view.az = homeAngle(Math.max(0, o), g.pl.length);
  while (pens.length < g.P.length) {
    const k = pen(g.P[pens.length]);
    k.y = 5;
    feed(g.pl[pens.length - 1].n + ' sat down');
    snd.arrive();
  }
  if (prev?.id === g.id)
    g.pl.forEach((p, i) => {
      if (prev.pl[i] && prev.pl[i].id !== p.id) {
        const k = pens[i],
          n = new Penguin(i, wears(p));
        Object.assign(n, { x: k.x, z: k.z, yaw: k.yaw, y: 5 });
        k.dispose();
        pens[i] = n;
        feed(p.n + ' sat down');
      }
    });
  if (g.T === 1 && fresh && prev) {
    for (let i = 0; i < handSize(g.pl.length); i++)
      g.pl.forEach((_, q) => {
        const w = 0.5 + (i * g.pl.length + q) * 0.055;
        fly('deck', q, -1, w);
        if (q % 2 === 0) setTimeout(snd.deal, w * 1000);
      });
  } else if (prev && prev.id === g.id && prev.rd === g.rd && prev.T !== g.T) told(C.ev, prev);
  lay(C, o, pens);
  hand(fresh && !!prev);
  seatsUp();
  table2();
  if (g.ph === 'round' || g.ph === 'over')
    setTimeout(
      () => {
        if (g?.C === C && (g.ph === 'round' || g.ph === 'over')) tally();
      },
      prev ? 750 : 0,
    );
}
// A card that hurts lands like it: the floe dips under it, the snow jumps, and whoever it was meant for is bowled over.
function slam(s, to, from) {
  const p = pens[to],
    you = to === mine() || from === mine();
  view.dv -= 1.5 * s;
  bigHit({ x: 0, y: 0.8, z: 0, s, stuff: 'ice', mine: you });
  snd.thud(4 + 5 * s);
  if (!p) return;
  const l = Math.hypot(p.x, p.z) || 1;
  p.bonk(3 + 6 * s, p.x / l, p.z / l, 0.6);
  for (const k of pens) if (k !== p && !k.dead) k.sv += 2.4 * s; // the others hop with the ice
}
function told(e, prev) {
  const n = g.pl[e.o]?.n,
    you = e.o === mine(),
    k = pens[e.o],
    who = you ? 'You' : n,
    over = (q, w, s = 2.3) => {
      const p = pens[q];
      if (p) word(w, p.x * 0.86, 2.5, p.z * 0.86, s);
    };
  if (e.k === 'play') {
    const r = rank(e.c),
      C = g.C;
    k.sv = 3;
    fly(e.o, 'pile', e.c, 0, () => {
      if (g?.C && (g.C.p.includes(e.c) || beast(e.c))) {
        snd.card();
        if (beast(e.c)) {
          const v = e.kill ?? e.maul;
          if (v !== undefined) prey(kindOf(e.c), v, e.kill !== undefined);
          return;
        }
        view.shake = Math.max(view.shake, 0.04);
        if ((r === TWO || four(e.c)) && C.w === undefined) {
          over(C.t, `+${C.pd}!`, four(e.c) ? 2.6 : 2.1);
          snd.whiff();
          slam(four(e.c) ? 1 : 0.55, C.t, e.o);
          pens[C.t]?.feel('shock', 1.6);
          pens[e.o]?.feel('smug', 2.2);
          {
            const kk = g.id + g.T,
              v = C.t;
            if (four(e.c)) tell('fours', e.o, v, kk);
            botSay(v, 'ouch', kk, 0.55);
            botSay(e.o, 'mean', kk, 0.4);
          }
        }
        if (r === QUEEN && e.skip !== undefined) {
          over(e.skip, 'SKIP!');
          snd.boing();
          slam(0.4, e.skip, e.o);
        }
        if (r === ACE && C.w === undefined) {
          over(e.o, C.h.length > 2 ? 'REVERSE!' : 'AGAIN!');
          snd.boing();
        }
        if (C.h[e.o].length === 1)
          setTimeout(
            () => {
              if (g?.C) {
                over(e.o, 'LAST CARD!', 2.7);
                snd.pick();
                botSay(e.o, 'last', g.id + g.T, 0.9);
              }
            },
            r === ACE ? 900 : 60,
          );
      }
    });
    if (beast(e.c))
      feed(
        `${who} sent ${BEASTS[kindOf(e.c)].replace(/^A/, 'a')} after ${(e.kill ?? e.maul) === mine() ? 'you' : (g.pl[e.kill ?? e.maul]?.n ?? 'nobody')}!`,
      );
    if (r === EIGHT || four(e.c)) feed(`${who} called ${SUITS[e.s].n}`);
  }
  if (e.k === 'draw') {
    for (let i = 0; i < e.n; i++) {
      fly('deck', e.o, -1, i * 0.12);
      setTimeout(snd.deal, i * 120);
    }
    if (e.pen) {
      feed(`${who} picked up ${e.n}`);
      k.emote(1, Math.atan2(Math.cos(view.az), Math.sin(view.az)));
    }
  }
  if (e.k === 'nap') feed(`${n} is away, so their turn was skipped`);
}
function tally() {
  const w = g.pl[g.W],
    you = g.W === mine();
  if (!w) return;
  pens.forEach((k, i) => {
    k.cheer = i === g.W ? 1 : 0;
    if (i !== g.W) k.feel(i % 2 ? 'sad' : 'angry', 4);
  });
  {
    const kk = g.id + g.rd;
    if (g.ph === 'over') tell('win', g.W, -1, kk, true);
    g.pl.forEach((_, o) => botSay(o, o === g.W ? 'win' : 'lose', kk, o === g.W ? 1 : 0.3));
  }
  const l = g.C.h.map((h, i) => [g.C.x[i] ? 0 : h.length, i]).sort((a, b) => b[0] - a[0])[0],
    sub = g.C.dry
      ? `No cards left, so the fewest wins: ${g.C.h[g.W].length}`
      : !l[0]
        ? 'Everyone else was eaten'
        : `${l[1] === mine() ? 'You were' : g.pl[l[1]].n + ' was'} stuck with ${l[0]} card${l[0] > 1 ? 's' : ''}`;
  if (g.ph === 'over') {
    confetti(0, 0, 160);
    const won = award();
    banner(you ? 'You win!' : w.n + ' wins!', sub, 0, true);
    $('banU').textContent = won;
    $('banU').hidden = !won;
    snd.win();
  } else {
    confetti(0, 0, 50);
    banner(you ? 'You win the round!' : w.n + ' wins the round', `${sub}. ${w.s} of ${g.set.win} won`, 3.6);
    snd.pick();
  }
}
function prey(b, o, out) {
  if (pens[o] && !pens[o].dead) hunted = { b, o, out, t: 0 };
}
function seatsUp() {
  const C = g.C,
    c = $('chips');
  c.className = 'x n' + g.pl.length;
  c.replaceChildren(
    ...g.pl.map((p, o) => {
      const d = document.createElement('div'),
        b = document.createElement('b'),
        n = document.createElement('span'),
        z = asleep(p),
        h = C.h[o]?.length ?? 0,
        gone = C.x[o];
      d.dataset.o = o;
      d.className =
        (gone ? 'out ' : '') + (p.id === pid ? 'me ' : '') + (g.ph === 'card' && C.t === o ? 'up ' : '') + (z ? 'zz ' : '') + (h === 1 ? 'one' : '');
      paintC(d, o);
      b.textContent = gone ? '✕' : h;
      n.textContent = gone ? 'eaten' : p.id === pid ? 'You' : z ? 'away' : p.n;
      d.append(b, n);
      if (p.s) {
        const e = document.createElement('em');
        e.textContent = p.s;
        e.title = 'rounds won';
        d.append(e);
      }
      d.setAttribute('aria-label', `${p.n}, ${h} cards, ${p.s} rounds won`);
      return d;
    }),
  );
}
function table2() {
  // the words and buttons under the table
  const C = g.C,
    o = mine(),
    on = g.ph === 'card',
    my = on && C.t === o,
    can = my ? playable(C) : [],
    b = $('bDraw');
  $('bLock').hidden = $('pows').hidden = true;
  b.hidden = !my;
  b.classList.toggle('calm', can.length > 0);
  b.textContent = C.pd ? `Pick up ${C.pd}` : C.dr ? 'Keep it' : 'Draw a card';
  $('turn').textContent = on ? (my ? 'Your turn' : g.pl[C.t].n + '’s turn') : '';
  $('turn').style.color = on ? `color-mix(in srgb, ${hue(C.t)} 45%, white)` : '';
  const T0 = top(C),
    what = rank(T0) === EIGHT || T0 >= 52 ? SUITS[C.s].n : `${SUITS[C.s].n} or ${RANKS[rank(T0)]}`;
  $('hint').textContent =
    on && C.x[o]
      ? 'You were eaten! You’re back next round.'
      : !on
        ? ''
        : o < 0
          ? 'You’ll be dealt in in a moment.'
          : !my
            ? ''
            : C.pd
              ? can.length
                ? `Pass it on with ${four(T0) ? 'a +4' : 'a +2 or +4'}, or pick up ${C.pd}`
                : 'Nothing to pass it on with'
              : C.dr
                ? 'That one fits. Play it or keep it.'
                : can.length
                  ? `Match ${what}, or play an 8`
                  : `Nothing matches ${what}`;
  if (my) {
    if (sit.k !== key()) {
      sit.k = key();
      if (!C.dr) {
        snd.turn();
        try {
          Shelf.buzz(30);
        } catch {}
      }
    }
  }
}
$('bDraw').onclick = () => {
  if (g?.ph === 'card') move(g.C.dr && !g.C.pd ? { k: 1 } : { d: 1 });
};
function hand(dealt) {
  const C = g.C,
    o = mine(),
    box = $('hand'),
    h =
      o >= 0
        ? [...C.h[o]].sort(
            (a, b) => beast(b) - beast(a) || four(b) - four(a) || (rank(b) === EIGHT) - (rank(a) === EIGHT) || suit(a) - suit(b) || rank(a) - rank(b),
          )
        : [],
    my = g.ph === 'card' && C.t === o,
    W = Math.min(innerWidth, 560) - 48,
    cw = h.length > 14 ? 58 : 72,
    old = new Map([...box.children].map(e => [+e.dataset.c, e]));
  const gap1 = (W - cw) / Math.max(1, h.length - 1),
    rows = gap1 < 25 ? 2 : 1,
    per = Math.ceil(h.length / rows),
    gap = Math.min(cw * 0.82, (W - cw) / Math.max(1, per - 1));
  box.style.height = cw * 1.4 + (rows - 1) * cw * 0.74 + 18 + 'px';
  let fresh = 0;
  h.forEach((c, i) => {
    const row = rows - 1 - ((i / per) | 0),
      n = i < per ? per : h.length - per,
      j = i % per,
      mid = j - (n - 1) / 2;
    let e = old.get(c);
    old.delete(c);
    const isNew = !e;
    if (!e) {
      e = document.createElement('button');
      e.dataset.c = c;
      e.className = 'cd new';
      e.append(cardFace(c, 216));
      e.setAttribute(
        'aria-label',
        four(c) ? 'Plus four, any suit' : beast(c) ? 'Attack: ' + BEASTS[kindOf(c)] : `${RANKS[rank(c)]} of ${SUITS[suit(c)].n}`,
      );
      e.onclick = () => tap(c);
      e.style.transitionDelay = dealt ? 0.75 + i * g.pl.length * 0.055 + 's' : 0.28 + fresh++ * 0.12 + 's';
      box.append(e);
      void e.offsetWidth;
      setTimeout(
        () => {
          e.style.transitionDelay = '';
        },
        dealt ? 2600 : 900 + fresh * 120,
      );
    }
    const ok = my && fits(C, c);
    e.style.width = cw + 'px';
    e.style.zIndex = i + 1;
    const lift = ok ? -14 : 0,
      arc = Math.abs(mid) ** 2 * (n > 1 ? 14 / (n / 2) ** 2 : 0);
    e.style.setProperty(
      '--at',
      `translate(${(W / 2 + mid * gap - cw / 2).toFixed(1)}px,${(18 + arc * 0.5 + lift - row * cw * 0.74 + (rows - 1) * cw * 0.74).toFixed(1)}px) rotate(${(mid * Math.min(3, 26 / n)).toFixed(2)}deg)`,
    );
    if (isNew) requestAnimationFrame(() => requestAnimationFrame(() => e.classList.remove('new')));
    e.classList.toggle('ok', ok);
    e.classList.toggle('no', my && !ok);
  });
  old.forEach(e => e.remove());
  box.hidden = !h.length;
}
addEventListener('resize', () => {
  if (g?.C && g.ph !== 'lobby') hand();
});
function tap(c) {
  if (g?.ph !== 'card') return;
  if (g.C.t !== mine() || !fits(g.C, c)) {
    snd.tick();
    return;
  }
  if ((rank(c) !== EIGHT && !four(c)) || g.C.h[g.C.t].length === 1) return move({ c, s: Math.max(0, suit(c)) });
  $('suits').dataset.c = c;
  $('suits').hidden = false;
  snd.tick();
}
$('suits').firstElementChild.append(
  ...SUITS.map((s, i) => {
    const b = document.createElement('button');
    b.innerHTML = suitSVG(i);
    b.append(s.n[0].toUpperCase() + s.n.slice(1));
    b.onclick = () => move({ c: +$('suits').dataset.c, s: i });
    return b;
  }),
);
$('suits').onclick = e => {
  if (e.target === $('suits')) $('suits').hidden = true;
};
function cardDraw(t, dt) {
  const C = g.C;
  if (C.t !== mine() || g.ph !== 'card') $('suits').hidden = true;
  pens.forEach((k, i) => {
    const p = g.P[i];
    if (!p) return;
    if (!k.dead) {
      const e = Math.min(1, dt * 4);
      k.x += (p[1] - k.x) * e;
      k.z += (p[2] - k.z) * e;
      if (k.y > 0 && !k.carry) {
        k.fv = (k.fv || 0) + 14 * dt;
        k.y -= k.fv * dt;
        if (k.y <= 0) {
          k.y = 0;
          k.fv = 0;
          k.bonk(6);
          spray(k.x, k.z, 0, 0, 14, 1.3);
          snd.thud(5);
        }
      }
      k.yaw += wrapAng(Math.atan2(-k.x, -k.z) - k.yaw) * e;
      const q = pens[C.t];
      k.look = q && q !== k && g.ph === 'card' ? [q.x, q.z] : null;
    }
    const r = rings[i],
      on = g.ph === 'card' && C.t === i && !k.dead;
    r.visible = on;
    if (on) {
      r.position.x = k.x;
      r.position.z = k.z;
      const s = 1.12 + 0.09 * Math.sin(t * 5);
      r.scale.set(s, 1, s);
    }
  });
  tableTick(t, dt, g.ph === 'card' && C.t === mine() && !playable(C).length);
  if (hunted) {
    const h = hunted,
      k = pens[h.o];
    h.t += dt;
    if (!k) hunted = null;
    else if (h.t >= 0 && !h.a) {
      h.a = 1;
      stalk(h.b, k, snd);
    } else if (h.t >= LEAD && !h.d) {
      h.d = 1;
      k.dead = true;
      k.cheer = 0;
      bite('eaten');
      feed(
        h.out
          ? `${h.o === mine() ? 'You’re' : g.pl[h.o].n + ' is'} out for this round`
          : `${h.o === mine() ? 'You pick' : g.pl[h.o].n + ' picks'} up 4 and miss${h.o === mine() ? '' : 'es'} a turn`,
      );
    } else if (h.t > LEAD + 3.9) {
      hunted = null;
      if (!h.out) {
        Object.assign(k, { dead: false, y: 6, fv: 0, big: 1, bigTo: 1, spin: 0, x: g.P[h.o][1], z: g.P[h.o][2] });
        k.show(true);
      }
    }
  }
}

// ---- main loop --------------------------------------------------------------------------
let calm = now();
document.addEventListener('visibilitychange', () => {
  calm = now();
});
let last = now(),
  lastSec = -1,
  fpsT = now(),
  fpsN = 0;
let resting = false;
function loop() {
  requestAnimationFrame(loop);
  const t = now();
  // nobody has touched the home screen or the lobby for a while: draw every other time, which saves battery
  if ((resting = !resting && t - actAt > 20 && view.intro >= 1 && (!g || (g.ph === 'lobby' && !g.mg && !g.cd && !g.vo)))) return;
  const dt = Math.min(view.intro < 1 ? 0.034 : 0.25, t - last);
  last = t;
  view.film = Clip.filming() && view.mode !== 'race'; // a replay skips the freeze on a hard hit, a race keeps it
  {
    // flat ice underfoot everywhere but on the mountain and in the mini games
    const ph = g?.ph;
    lively.steps = view.mode !== 'race' && ph !== 'party' && ph !== 'board' && g?.set?.game !== 3 && !(stats.level > 3);
    lively.cloth = !(stats.level > 3);
    breeze.floor = view.mode === 'race' ? -1e9 : 0;
    breeze.v = U.uF3.value.y * (view.mode === 'race' ? 1.1 : 0.45);
    lively.breath = view.mode === 'race' ? null : breath;
  }
  draw(t, dt); // the opening shot never skips ahead
}
// A life ring throws its penguin off the water, back over the ice, well inside where the edge will break next.
// The crown of water thrown up by something heavy going in.
function crown(x, z, f) {
  for (let i = 0; i < 70; i++) {
    const a = (i / 70) * 6.2832 + Math.random() * 0.1,
      v = (1.1 + Math.random() * 1.5) * f;
    puff(
      x + Math.cos(a) * 0.4,
      -0.4,
      z + Math.sin(a) * 0.4,
      Math.cos(a) * v,
      (2.6 + Math.random() * 3.6) * f,
      Math.sin(a) * v,
      0.1 + Math.random() * 0.2,
      0.7 + Math.random() * 0.4,
    );
  }
}
function flung(k, x, z, dt) {
  const f = k.fling;
  if (!f) return;
  f.t += dt / 0.6;
  const u = Math.min(1, f.t);
  k.x = f.x + (x - f.x) * u;
  k.z = f.z + (z - f.z) * u;
  k.y = 4 * 1.7 * u * (1 - u);
  k.lie = Math.min(k.lie, 1 - u);
  if (u === 1) {
    k.fling = null;
    k.y = 0;
    k.bonk(6);
    spray(x, z, 0, 0, 18, 1.5);
    snd.thud(5);
  }
}
// The penguins on the menu don't know anybody can hear them.
let gab = 7;
function chatter(dt) {
  if (
    (g && g.ph !== 'lobby') ||
    !demos.length ||
    ($('home').hidden && $('lobby').hidden) ||
    !$('fit').hidden ||
    !document.body.classList.contains('on') ||
    (gab -= dt) > 0
  )
    return;
  gab = 7 + Math.random() * 6;
  if (g && !g.set.chat) return;
  const O = demos.map((k, i) => i).filter(i => !demos[i].hidden && (g ? g.pl[i]?.b : i > 0));
  if (!O.length) return;
  const o = pick(O);
  talk(o, lineFor(g ? g.pl[o].n : ['', 'Biscuit', 'Admiral', 'Squid', 'Waffles', 'Pebble'][o], pick(['idle', 'idle', 'hi'])));
}
// Aim from overhead. Once they are off, the camera drops down beside whoever matters: your own that is moving most, and what it is about to hit
let tailing = null;
// Who is going in, and when: the slide is run once ahead of time, as the replay does, so the camera can be there first
const AHEAD = 0.85;
let fore = { sim: null, outs: [] };
function foretold() {
  if (fore.sim === sim) return fore.outs;
  const s = makeSim(lastG),
    outs = [];
  while (!s.done) {
    step(s);
    for (const e of s.events.splice(0)) if (e.k === 'fall' && !e.b.ball) outs.push({ t: s.t, i: e.b.i, x: e.b.x, z: e.b.z });
  }
  fore = { sim, outs };
  return outs;
}
function trail(dt) {
  if (!real || !sim || lead > 0 || view.mode !== 'slide' || g?.set.view === 'top') {
    if (!sim) tailing = null;
    return void (view.chase = tailing && view.mode === 'slide' ? view.chase : null);
  }
  const me = mine();
  let best = null,
    top = -1;
  for (const b of sim.B) {
    if (b.ball) continue;
    const k = pens[b.i],
      sp = Math.hypot(b.vx, b.vz),
      going = k.dead && k.doll && !falls.find(f => f.k === k)?.wet;
    if (k.dead && !going) continue;
    const v = (going ? 7 : sp) * (g.P[b.i]?.[0] === me ? 1.8 : 1) + (tailing === b.i ? 1.2 : 0);
    if (v > top) (top = v), (best = b);
  }
  const brink = [];
  for (const q of foretold()) {
    const k = pens[q.i];
    if (!k || q.t - sim.t > AHEAD || (k.dead && !falls.some(f => f.k === k && !f.wet))) continue;
    brink.push([k.x, k.z]);
    if (!k.dead) brink.push([q.x, q.z]);
  }
  // everybody has stopped: whoever is on ice that breaks next goes in the moment the next turn starts
  const still = !best || top < 0.5;
  if (still && g.next < g.R) pens.forEach(k => k.dead || onIce(MAPS[g.set.map], g.next, k.x, k.z) || brink.push([k.x, k.z]));
  if (still && !brink.length) return;
  if (!best) best = sim.B.find(b => !b.ball && !pens[b.i].dead) || sim.B[0];
  if (!still) tailing = best.i;
  const k = pens[best.i];
  let mate = null,
    d = 5;
  for (const b of sim.B) {
    if (b === best || (!b.ball && pens[b.i].dead)) continue;
    const q = Math.hypot(b.x - k.x, b.z - k.z);
    if (q < d) (d = q), (mate = b);
  }
  const w = mate ? 0.42 * (1 - d / 5) : 0,
    x = k.x + (mate ? (mate.x - k.x) * w : 0),
    z = k.z + (mate ? (mate.z - k.z) * w : 0),
    c = (view.chase ||= [x, z, 9, 0.34]);
  // and never at the cost of your own: whoever of yours is still on the ice, or on the way into the water, stays in the picture
  const sx = Math.sin(view.az),
    sz = -Math.cos(view.az),
    a = [x * sx + z * sz, x * sx + z * sz],
    b = [x * sz - z * sx, x * sz - z * sx];
  pens.forEach((q, i) => {
    if (g.P[i]?.[0] !== me || (q.dead && !(q.doll && !falls.find(f => f.k === q)?.wet))) return;
    const u = q.x * sx + q.z * sz,
      w = q.x * sz - q.z * sx;
    (a[0] = Math.min(a[0], u)), (a[1] = Math.max(a[1], u)), (b[0] = Math.min(b[0], w)), (b[1] = Math.max(b[1], w));
  });
  // Nor at the cost of a knockout: somebody about to go over the edge, or on the way down, is in the picture too
  for (const [px, pz] of brink) {
    const u = px * sx + pz * sz,
      w = px * sz - pz * sx;
    (a[0] = Math.min(a[0], u)), (a[1] = Math.max(a[1], u)), (b[0] = Math.min(b[0], w)), (b[1] = Math.max(b[1], w));
  }
  const u = (a[0] + a[1]) / 2,
    v1 = (b[0] + b[1]) / 2,
    X = u * sx + v1 * sz,
    Z = u * sz - v1 * sx,
    asp = innerWidth / innerHeight,
    tan = Math.tan(((asp < 1 ? 26 : 20) * Math.PI) / 180),
    need = Math.max((a[1] - a[0] + 2.2) / 2 / (tan * asp) + (b[1] - b[0]) / 2, ((b[1] - b[0]) * 0.55) / tan),
    D = Math.min(26, Math.max(7.4 + (mate ? d * 0.35 : 0), need));
  c[0] += (X - c[0]) * Math.min(1, dt * 7);
  c[1] += (Z - c[1]) * Math.min(1, dt * 7);
  c[2] = D;
  c[3] = 0.34 + 0.2 * Math.min(1, Math.max(0, (D - 9) / 12)); // from further off, a little more from above
}
// Whatever has come loose (js/heavy.js). The ground it lies on is told apart by a name, and only made again when that changes
let floorWas = '',
  toldFast = 0;
const rimmed = (x, z) => Math.hypot(x, z) < edgeAt(x, z);
function heavyTick(t, dt) {
  if (!real) return;
  if (document.body.classList.contains('on') && Heavy.state === 'not yet' && (toldFast += dt) > 1.2) Heavy.load();
  if (!Heavy.running() && Heavy.state !== 'ready') return;
  const race = view.mode === 'race',
    hole = MAPS[g?.set?.map]?.hole || 0,
    ice = (x, z) => rimmed(x, z) && !(hole && g?.ph !== 'lobby' && Math.hypot(x, z) < hole),
    id = race ? 'race' : ['floe', g?.set?.map, g?.ph === 'lobby', edgeAt(1, 0).toFixed(1), edgeAt(0, 1).toFixed(1)].join();
  if (id !== floorWas) {
    floorWas = id;
    clearLoose();
    if (!race) Heavy.ground(id, { h: (x, z) => (ice(x, z) ? 0 : -9), size: 11, grip: 0.2, sea: -0.42, wet: (x, z) => !ice(x, z) });
  }
  Heavy.step(Math.min(dt, 0.05), about());
  looseTick(dt);
}
function draw(t, dt) {
  heavyTick(t, Math.min(dt, 0.1));
  toys(view.mode === 'home' || view.mode === 'lobby', deck, b => b.jump > 3 && snd.thud?.(Math.min(3, b.jump * 0.4)));
  grove(view.mode === 'home' || view.mode === 'lobby' || view.mode === 'dress', deck, t, Math.min(dt, 0.1));
  if (pend) return; // the old picture stays put under the snow
  const sdt = Math.min(dt, 0.1);
  if (raceOn()) return racing(t, sdt, dt);
  if (boardOn()) return boarding(t, sdt, dt);
  if (partyOn()) return partying(t, sdt, dt);
  if (!sim) {
    stops = stall = 0;
    if (!rep) slow = 1;
  }
  trail(sdt);
  if (sim && lead > 0) trading(t, sdt);
  else if (sim) {
    if (!rep) slow = !calmly && sim.close && sim.t < sim.close.t + SPAN && (sim.close.b.vx || sim.close.b.vz) && sim.close.b.on ? CREEP : 1;
    if (stall > 0) stall -= dt;
    else acc += sdt * slow;
    while (acc >= DT && !sim.done) {
      step(sim);
      acc -= DT;
      if (!rep && !sim.close) {
        const b = teeter(sim);
        if (b) closeCall(b);
      }
    }
    if (sim.close?.b.on && !sim.close.told && !sim.close.b.vx && !sim.close.b.vz) phew(sim.close);
    if (sim.done) acc = 0;
    sim.events.splice(0).forEach(onEvent);
    sim.B.forEach(b => {
      if (b.ball) return;
      const k = pens[b.i];
      if (k.dead) return;
      k.x = b.x + b.vx * acc;
      k.z = b.z + b.vz * acc;
      flung(k, b.x, b.z, sdt);
      const sp = Math.hypot(b.vx, b.vz);
      if (k.fx === 'ghost' && !b.ghost) k.effect('');
      k.scared = sp > 0.8 && Math.hypot(b.x, b.z) > edgeAt(b.x, b.z) * 0.84 ? 1 : 0;
      k.pose(t, sdt * slow, b.vx, b.vz);
      if (k.bleed > 0 && sp > 0.5) {
        k.bleed -= sdt * slow;
        if (Math.hypot(k.x - k.bx, k.z - k.bz) > 0.42) {
          splat(k.x, k.z, 0.28 + Math.random() * 0.34);
          k.bx = k.x;
          k.bz = k.z;
        }
      }
      const pp = prevPos[b.i],
        mv = pp && Math.hypot(b.x - pp[0], b.z - pp[1]);
      if (mv > 0.12) {
        if (k.fx !== 'ghost') track(pp[0], pp[1], b.x, b.z, 0.5, k.fx === 'stone' ? 0.22 : 0.11);
        prevPos[b.i] = [b.x, b.z];
      }
      if (Math.hypot(b.vx, b.vz) > 2.5 && Math.random() < dt * 40) spray(b.x, b.z, -b.vx, -b.vz);
    });
    balls.forEach(m => {
      m.position.set(m.b.x, m.b.on ? 0.36 : m.position.y - dt * slow * 4, m.b.z);
      m.rotation.x += m.b.vz * dt * slow * 2.7;
      m.rotation.z -= m.b.vx * dt * slow * 2.7;
      if (!m.b.on && !m.wet) {
        m.wet = 1;
        splash(m.b.x, m.b.z);
        snd.splash();
      }
      if (m.position.y < -1) m.visible = false;
    });
  } else
    pens.forEach((k, i) => {
      if (k.dead) return;
      if (k.riding) {
        k.pose(t, sdt);
        return;
      }
      if (k.fling?.ex !== undefined) flung(k, k.fling.ex, k.fling.ez, sdt);
      else if (k.ease) {
        const q = k.ease,
          p = g?.P[i];
        q.t += sdt / 0.22;
        const u = Math.max(0, 1 - q.t);
        if (p) {
          k.x = p[1] + q.x * u * u;
          k.z = p[2] + q.z * u * u;
        }
        if (!u) k.ease = null;
      }
      if (g?.ph === 'aim') k.scared = g.next < g.R && !onIce(MAPS[g.set.map], g.next, k.x, k.z) ? 0.3 : 0;
      if (g?.ph === 'aim' && aims[i] && Math.hypot(...aims[i]) > 0.6) {
        let d = ((((Math.atan2(...aims[i]) - k.yaw + Math.PI) % 6.28318) + 6.28318) % 6.28318) - Math.PI;
        k.yaw += d * Math.min(1, dt * 9);
      }
      k.pose(t, sdt);
    });
  if (rafts.length) drifting(t, sdt);
  beastTick(t, sdt * slow);
  falls = falls.filter(f => {
    // over the edge: still on its belly, tipping nose first, then under and up again
    const k = f.k,
      ft = stall > 0 ? 0 : sdt * slow;
    if (f.fate && f.fate !== 'bones') {
      if (fateTick(f, ft, t)) return true;
      haunt(k);
      return false;
    }
    if (f.hang > 0) {
      f.hang -= ft;
      k.p.g.off = true;
      clear(k, ft);
      const u = 1 - f.hang / f.h0;
      k.y = 0.05 + 0.04 * Math.sin(t * 40);
      k.lie = 0;
      k.scared = u < 0.62 ? 0 : 1;
      if (u > 0.62) k.feel('shock', 1);
      k.pose(t, ft);
      k.p.all[1].rotation.y = u < 0.8 ? Math.sin(t * 42) * 0.8 : 0;
      k.p.fl[0].rotation.x = Math.sin(t * 42) * 0.9;
      k.p.fl[1].rotation.x = -k.p.fl[0].rotation.x;
      if (u > 0.62) k.p.head.rotation.x = 0.75;
      if (!f.saw && u > 0.62) {
        f.saw = 1;
        snd.squeak(4);
        for (const s of [-1, 1]) puff(k.x + s * 0.25, 1.7, k.z, s * 1.6, 1.8, 0, 0.12, 0.6, new T.Color('#7fd0ff'), 9);
      }
      if (f.hang <= 0) {
        f.vx *= 0.25;
        f.vz *= 0.25;
        f.vy = 0.1;
        snd.fall(slow);
      }
      return true;
    }
    k.p.g.off = true;
    f.t += ft;
    if (!f.doll && !f.wet && f.t < 0.1 && f.fate !== 'bones') {
      k.pose(t, 0.001, f.vx, f.vz);
      const l = Math.hypot(f.vx, f.vz) || 1;
      if ((f.doll = k.fall([f.vx, f.vy, f.vz], overEdge))) f.doll.push((f.vx / l) * 1.6 + (Math.random() - 0.5), 0.9, (f.vz / l) * 1.6 + (Math.random() - 0.5), 0.95, (Math.random() - 0.5) * 1.2);
      if (f.doll && Math.random() < 0.7) shed(k, f.vx * 0.7, 3.4, f.vz * 0.7);
    }
    if (f.doll) {
      const R = k.tumble(t, ft);
      if (R.y < -0.3 && !f.wet) {
        const v = Math.hypot(f.vx, f.vz);
        f.wet = f.t;
        splash(k.x, k.z);
        crown(k.x, k.z, 0.7 + v * 0.09);
        snd.splash();
      }
      if (f.t < (f.wet ? f.wet + 1.5 : 5)) return true;
      k.rise();
      Object.assign(k, { floating: true, roll: 0, spin: 0, lie: 0, sv: 5, y: -0.9 });
      k.p.g.off = false;
      splash(k.x, k.z);
      return false;
    }
    f.vy -= 10.5 * ft;
    k.x += f.vx * ft;
    k.z += f.vz * ft;
    k.y += f.vy * ft;
    clear(k, ft);
    const v = Math.hypot(f.vx, f.vz);
    if (!f.wet) k.roll = (k.roll || 0) + f.w * ft;
    else k.roll *= Math.exp(-ft * 3);
    if (k.y < -0.35 && !f.wet) {
      f.wet = true;
      if (f.fate === 'bones') nibbled(k, !rep);
      f.hv = -f.vy;
      splash(k.x, k.z);
      crown(k.x, k.z, 0.7 + v * 0.09);
      snd.splash();
      f.vx *= 0.22;
      f.vz *= 0.22;
      f.vy *= 0.5;
    }
    if (f.wet) f.vy += (f.vy < 0 ? 13 : 4) * ft;
    if ((f.wet && f.vy > 0 && k.y > -1.05) || f.t > 4) {
      k.p.g.off = false;
      k.floating = true;
      k.roll = 0;
      k.spin = 0;
      k.lie = 0;
      k.sv = 5;
      splash(k.x, k.z);
      return false;
    }
    k.scared = 1;
    k.pose(t, ft, f.wet ? 0 : f.vx + (v < 1.3 ? 1.3 * Math.sin(k.yaw) : 0), f.wet ? 0 : f.vz + (v < 1.3 ? 1.3 * Math.cos(k.yaw) : 0));
    return true;
  });
  pens.forEach((k, i) => {
    if (!k.floating) return;
    const a = Math.atan2(k.z, k.x),
      hole = Math.hypot(k.x, k.z) < 1.8 && MAPS[g.set.map].hole,
      r = hole ? 0.6 : edgeAt(k.x, k.z) + 1.15 + (i % 3) * 0.28,
      e = Math.min(1, dt * 1.4),
      aa = a + Math.sin(t * 0.3 + i * 2) * 0.02;
    k.x += (Math.cos(aa) * r - k.x) * e;
    k.z += (Math.sin(aa) * r - k.z) * e;
    k.y += ((k.spook ? 0.5 : -0.87) + 0.07 * Math.sin(t * 1.7 + i) - k.y) * Math.min(1, dt * (k.spook ? 1.1 : 4));
    k.yaw += wrapAng(Math.atan2(-k.x, -k.z) + Math.sin(t * 0.4 + i) * 0.5 - k.yaw) * Math.min(1, dt * 2);
    k.pose(t, sdt);
  });
  if (rep) director(sdt);
  talking(dt);
  chatter(dt);
  bubbles = bubbles.filter(b => {
    b.t += dt;
    if (b.t < 0) return true;
    b.s.visible = b.k !== eyeHid; // not in your own face, when you look through its eyes
    if (b.t > 1.7) {
      deck.remove(b.s);
      return false;
    }
    const s = Math.min(1, b.t * 7) * (1 + 1.2 * Math.max(0, 0.25 - b.t)) * Math.min(1, (1.7 - b.t) * 5) * (view.mode === 'aim' ? 1.25 : 0.95);
    b.s.scale.setScalar(Math.max(0.01, s));
    b.s.position.set(b.k.x, Math.max(0, b.k.y) + 1.9 + Math.min(1, b.t * 3) * 0.3, b.k.z);
    return true;
  });
  for (const k of demos.length ? demos : pens) {
    const m = k.bits();
    if (m >= 0 && Math.random() < dt * [9, 12, 45][m]) danceBits(m, k.x, k.y, k.z);
  }
  if (demos.length) {
    const lob = g?.ph === 'lobby',
      n = 6;
    scenery(t, sdt, lob ? [] : demos, n, lob, calmly);
    if (lob) {
      if (g.mg) mini({ k: g.mg.k, i: g.mg.i, L: (g.mg.L || []).filter(id => !mgOut(id)), t: now() - mgAt });
      crowd(t, sdt, demos, everybody(), {
        me: pid,
        host: isHost(),
        teams: g.set.team && !g.set.game,
        still: calmly,
        say: hangSay,
        count: upN,
        out: dipped,
        botShove,
      });
      const h = crowdOf(pid);
      view.follow = h ? [h.x * 0.42, h.z * 0.3] : null;
      sideOf();
      tags();
    }
    if (view.mode === 'dress')
      demos.forEach((k, i) => {
        if (i !== meDemo()) k.p.g.visible = k.blob.visible = false;
      });
  }
  const mover = sim && sim.B.reduce((m, b) => (b.on && Math.hypot(b.vx, b.vz) > (m ? Math.hypot(m.vx, m.vz) : 1) ? b : m), null),
    act0 = g?.ph === 'aim' && turnly() && g.P.findIndex((p, i) => p[0] === g.act && p[3]);
  pens.forEach((k, i) => {
    k.look = rep
      ? null
      : mover && mover.i !== i
        ? [mover.x, mover.z]
        : act0 >= 0 && act0 !== false && g.P[i]?.[0] !== g.act && pens[act0]
          ? [pens[act0].x, pens[act0].z]
          : null;
    const b = blobs[i];
    b.visible = !k.dead && !k.riding && k.fx !== 'ghost';
    b.position.x = k.x;
    b.position.z = k.z;
  });
  const o = mine(),
    aim = g?.ph === 'aim';
  if (g && !g.set.game && !demos.length) {
    // the whole turn, or with one player at a time the whole way round until the ice goes
    const u = aim ? Math.min(1, Math.max(0, 1 - (due() - t) / aimTime())) : 1,
      n = g.pl.length;
    crackAt(turnly() ? (((g.act - g.first + n) % n) + u) / n : aim && locked && !solo ? Math.max(u, 0.5) : u, t);
  }
  let n = 0;
  swapAims = [];
  rings.forEach((r, i) => {
    r.visible = !!g && !rep && (aim || !!sim) && !pens[i].dead && !pens[i].riding;
    if (r.visible) {
      r.position.x = pens[i].x;
      r.position.z = pens[i].z;
      const mineNow = aim && g.P[i][0] === (turnly() ? g.act : o) && !locked,
        todo = mineNow && g.P[i][0] === o && !(aims[i] && (aims[i][0] || aims[i][1])),
        s = (mineNow ? (use[i] ? 1.2 + 0.1 * Math.sin(t * 7) : todo ? 1.16 + 0.14 * Math.sin(t * 5) : 1.05) : 1) * pens[i].big;
      r.scale.set(s, 1, s);
    }
  });
  if (aim && o >= 0) {
    const col = locked ? '#ffffff' : hue(o);
    g.P.forEach((p, i) => {
      if (p[0] === o && p[3] && aims[i]) setArrow(n++, p[1], p[2], aims[i], col, i, held1(i));
    });
    if (!alive(o) && canAim(o) && !(turnly() && locked)) {
      ballMesh ||= (deck.add((ballMesh = snowball())), ballMesh);
      ballMesh.visible = true;
      const [x, z] = ballHome(o);
      ballMesh.position.set(x, 0.38 + 0.07 * Math.sin(t * 3), z);
      ballMesh.scale.setScalar(locked ? 1 : 1.45 + (aims.s ? 0 : 0.16 * Math.sin(t * 5)));
      if (aims.s) setArrow(n++, x, z, aims.s, col);
    } else if (ballMesh) ballMesh.visible = false;
  } else if (ballMesh) ballMesh.visible = false;
  if (aim && turnly() && g.act !== o) {
    const w = away().find(q => q.pid === g.pl[g.act].id)?.aim;
    if (w?.k === key())
      for (const i in w.a || {}) {
        const v = clampAim(w.a[i]),
          s = i === 's' ? ballHome(g.act) : g.P[i]?.[3] && g.P[i][0] === g.act ? [g.P[i][1], g.P[i][2]] : null;
        if (s) setArrow(n++, s[0], s[1], v, hue(g.act), i === 's' ? -1 : +i);
      }
  }
  for (; n < arrows.length; n++) {
    arrows[n].visible = false;
    if (arrows[n].spot) arrows[n].spot.visible = arrows[n].no.visible = false;
  }
  {
    let m = 0;
    const mark = (k, on, x, y, z, size) => {
      const q = (marks[m] ||= (() => {
        const s = new T.Sprite(powerIcon(k));
        s.renderOrder = 9;
        deck.add(s);
        return s;
      })());
      m++;
      q.material = powerIcon(k, on);
      q.visible = true;
      q.scale.setScalar(size);
      q.position.set(x, y, z);
    };
    if (aim && g.H)
      pens.forEach((p, i) => {
        const k = g.H[i];
        if (!(k >= 0) || p.dead || p.riding || p.moodT || p === eyeHid) return;
        const my = g.P[i][0] === o,
          on = my && !!use[i];
        mark(
          veiled(i, k) ? '?' : k,
          on,
          p.x,
          1.75 * p.big + 0.42 + (on ? 0.06 * Math.sin(t * 5) : 0),
          p.z,
          on ? 1.2 + 0.09 * Math.sin(t * 5) : my ? 0.95 : 0.7,
        );
      });
    (demos.length ? demos : pens).forEach((p, i) => {
      const o = demos.length ? i : g?.P[i]?.[0],
        z = !!g && asleep(g.pl[o]) && !(demos.length && g.ph !== 'lobby');
      p.nap = z && !p.dead;
      if (p.nap && !p.hidden) mark('z', false, p.x + 0.3, p.y + 2 + 0.1 * Math.sin(t * 1.6 + i), p.z, 0.62 + 0.06 * Math.sin(t * 1.6));
    });
    for (const e of swapAims) mark(SWAP, true, e.x, 2.75, e.z, 1.1);
    for (; m < marks.length; m++) marks[m].visible = false;
  }
  if (g?.C && g.ph !== 'lobby') cardDraw(t, sdt);
  if (aim || g?.ph === 'card') {
    const s = Math.max(0, Math.ceil((aim ? due() : gAt + aimTime()) - t));
    if (s !== lastSec) {
      lastSec = s;
      const c = $('clock');
      c.hidden = false;
      c.textContent = s;
      c.className = s <= 5 ? 'low' : '';
      c.style.setProperty('--p', s / aimTime());
      if (s <= 3 && s && (g.C ? g.C.t === o : !locked && canAim(o))) snd.tick();
      if (s === 5 && aim && g.next < g.R) snd.creak();
    }
  } else if (lastSec !== -1) {
    lastSec = -1;
    $('clock').hidden = true;
  }
  room(t);
  coach(t);
  eyeBtn();
  ownCam(t, dt);
  if ($('set').hidden) frame(t, dt); // no need to draw behind the full-screen settings
  Clip.frame(renderer.domElement);
  fpsTick(t);
}
function fpsTick(t) {
  fpsN++;
  if (t - fpsT > 1) {
    stats.fps = fpsN / (t - fpsT);
    fpsT = t;
    fpsN = 0;
    if (g && g.ph !== 'lobby' && !document.hidden && t - calm > 4) lowFps = Math.min(lowFps, stats.fps);
    if (showFps) $('fps').textContent = Math.round(stats.fps) + ' fps' + (lowFps < 999 ? ', lowest ' + Math.round(lowFps) : '');
  }
}
// ---- start -------------------------------------------------------------------------------
net.onChange(() => {
  sync();
  foresee();
  if (g && isHost() && ['aim', 'lobby', 'card'].includes(g.ph)) tick();
  home();
  readEmotes();
});
const L = window.__load; // the loading screen, drawn by index.html
async function boot(d) {
  warmMats();
  let k = 0;
  jobs.forEach(j =>
    j.then(
      () => L.p(0.3 + (0.35 * ++k) / jobs.length),
      () => {},
    ),
  );
  L.p(0.3);
  await Promise.all([...jobs, picsReady]);
  setGraphics(gfx, +(keep(localStorage, 'lf-lvl') || NaN) || undefined);
  buildFloe(0, 6.6, 6.6);
  show('home');
  menu(false);
  if (web && !d?.g)
    try {
      const s = JSON.parse(keep(sessionStorage, 'lf-g') || 'null');
      if (s?.code && s.code === invite()) d = { ...s, pid };
    } catch {}
  if (d?.g && valid(d.g) && d.code) {
    pid = d.pid;
    solo = !!d.solo;
    code = d.code;
    g = d.g;
    me();
    enter(null);
  } else me();
  await skyReady;
  draw(now(), 0);
  await Promise.race([load(), new Promise(r => setTimeout(r, 1200))]).catch(() => {});
  await prewarm(
    [
      ...warmMats(),
      ...goreMats(),
      ...deathMats(),
      ...tableMats(),
      ...slopeMats(),
      ...propMats(),
      ...placeMats(),
      stageMat,
      ...dulls([...warmMats(), stageMat]),
    ],
    v => L.p(0.65 + 0.35 * v),
  );
  const again = keep(sessionStorage, 'lf-seen'),
    movie = !g && !calmly;
  if (movie) {
    keep(sessionStorage, 'lf-seen', 1);
    flyIn();
    opening(!!again);
  }
  last = now();
  draw(last, 0);
  // the first time, the loading screen asks for a tap, which is also what lets a phone play sound. Nobody has to: it goes on by itself
  await L.done({ movie, ask: movie && !again && !invite(), tap: () => audio() });
  if (movie) filmReveal();
  last = now();
  requestAnimationFrame(loop);
  setInterval(tick, 100);
  Count.begin();
  if (!movie) document.body.classList.add('on');
  addEventListener(
    'pointerdown',
    () => {
      cutShort();
    },
    true,
  );
  net.ready.then(ok => {
    say(
      ok
        ? web && invite()
          ? (() => {
              const v = First.invited(location.hash);
              return v.by ? `${v.by} invited you${GAMES[v.game] ? ' to play ' + GAMES[v.game] : ''}` : 'Type your name, then join.';
            })()
          : ''
        : 'Practice works here. To link phones, open this page signed in to Claude.',
    );
    home();
  });
  setTimeout(keepFiles, 14000);
  setTimeout(() => !g && Speed.menuSide(speedy), 2500);
}
// Once things are quiet: keep the files on this phone, so next time opens almost at once, and fetch the other skies early.
async function keepFiles() {
  try {
    if ('serviceWorker' in navigator) {
      await navigator.serviceWorker.register('sw.js');
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller)
        await new Promise(r => {
          navigator.serviceWorker.addEventListener('controllerchange', r, { once: true });
          setTimeout(r, 3000);
        });
    }
  } catch {}
  try {
    // the page itself and the lettering, so a first visit is already enough to play the bots with no signal
    const c = await caches.open('pen-pages-v1'),
      home = location.origin + location.pathname,
      r = await fetch('./', { cache: 'no-store' });
    if (r.ok && !(await c.match(home))) await c.put(home, r);
    for (const n of ['bagel', 'archivo']) await fetch(`font/${n}.woff2`);
  } catch {}
  const list = new Set([
    url('dusk'),
    url('night'),
    ...performance
      .getEntriesByType('resource')
      .map(r => r.name)
      .filter(n => n.startsWith(location.origin) && /\?v=\d+$/.test(n)),
  ]);
  for (const u of list) {
    while (g && g.ph !== 'lobby') await new Promise(r => setTimeout(r, 4000));
    try {
      await fetch(u);
    } catch {}
  }
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ g, code, solo, pid }));
const start = d =>
  boot(d).catch(e => {
    console.error(e);
    L.fail();
  });
hot?.ready ? hot.ready(start) : start(hot?.data);
window.__lf = {
  get steer() {
    return steered;
  },
  absent, // how long since a phone was heard, in ms
  board: boardDebug,
  // what everybody in the room is up to, by name
  moods: () => Object.fromEntries(everybody().map((p, o) => [p.n, demos[o] && [demos[o].mood, demos[o].moodT]])),
  doom: (i, how, vx, vz) => {
    drop(i, vx, vz);
    const f = falls.find(f => f.k === pens[i]);
    if (f) {
      f.hang = f.h0 = how === 'hang' ? 0.55 : 0;
      f.fate = how === 'hang' ? null : how;
    }
  },
  hit: (a, b, f) => {
    onEvent({ k: 'hit', a, b, x: (pens[a].x + pens[b].x) / 2, z: (pens[a].z + pens[b].z) / 2, f, hurt: b });
  },
  party: {
    rows: partyRows,
    state: partyState,
    clock: partyClock,
    tap: partyTap,
    move: partyMove,
    pen: partyPen,
    pose: partyPose,
    toss: partyThrow,
    reload: partyReload,
    set inp(v) {
      autoP = v;
    },
  },
  race: racers,
  // where a penguin's middle is on the screen right now, 0 to 1 each way, or null if it is behind the camera
  spot(k) {
    const v = new T.Vector3(k.x, (k.y || 0) + 0.5, k.z);
    deck.localToWorld(v).applyMatrix4(cam.matrixWorldInverse);
    if (v.z > -cam.near) return null;
    v.applyMatrix4(cam.projectionMatrix);
    return [v.x * 0.5 + 0.5, -v.y * 0.5 + 0.5];
  },
  racePen,
  self() {
    // where this phone's own penguin is on the screen, 0 to 1
    const k = demos[g?.ph === 'lobby' ? meAt() : meDemo()];
    if (!k) return null;
    const v = new T.Vector3(k.x, k.y + 0.8, k.z);
    deck.localToWorld(v).project(cam);
    return [v.x * 0.5 + 0.5, -v.y * 0.5 + 0.5, k.mood, k.moodT, k.buzz];
  },
  chat: chatL,
  hush,
  ask,
  sit: sitOut,
  get gAt() {
    return gAt;
  },
  ups: () => upN,
  walk(x, z) {
    hangGo(pid, x, z);
    hangSay('at', pid);
  },
  catch() {
    const l = ballLands();
    if (l) this.walk(l[0], l[1]);
  },
  nap: () => (actAt = now() - 100),
  where: crowdOf,
  move,
  think,
  get pid() {
    return pid;
  },
  get g() {
    return g;
  },
  draw,
  stats,
  view,
  set aims(a) {
    aims = a;
    sendAim();
    hint();
  },
  get sim() {
    return sim;
  },
  get demos() {
    return demos;
  },
  get pens() {
    return pens;
  },
  get guess() {
    return guess;
  },
  give: i => usePow(i, true),
  tick,
  get aims() {
    return aims;
  },
  landing,
  get use() {
    return using();
  },
  get arrows() {
    return arrows.filter(a => a.visible).map(a => [a.spot.position.x, a.spot.position.z]);
  },
  get rings() {
    return rings.map(r => [r.visible, r.position.x, r.position.z]);
  },
  get bub() {
    return bubbles.length;
  },
};
