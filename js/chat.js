// What the penguins say, and the announcer who has seen it all before. Words only; main.js decides when.
// {a} did it, {b} had it done to them.
export const QUICK = ['Oops', 'Nice one!', 'I meant to do that', 'You’ll pay for that', 'Bye bye!', 'Fish please', 'Ow', 'Rematch!'];
const ANY = {
  hi: ['Hello!', 'Is it cold in here?'],
  idle: ['Still waiting…', 'Any day now.', 'I left the oven on.'],
  mean: ['Sorry! (Not sorry.)', 'Boop.'],
  ouch: ['OW.', 'Rude!', 'My good flipper!'],
  fell: ['So wet!', 'I can’t swim! Oh wait.'],
  win: ['I did it!', 'Again! Again!'],
  lose: ['I want a recount.'],
  last: ['One card left…'],
  lead: ['Catch me!'],
};
// Three to five lines each, in character. Anything missing falls back to ANY.
export const CAST = {
  Pebble: {
    // holds grudges, keeps a list
    hi: ['I remember you.', 'I brought my list.'],
    idle: ['I’m updating my list.', 'I never forget a waddle.', 'You looked at me funny. Noted.'],
    mean: ['That was for last time.', 'Crossed you off the list!', 'We’re even. For now.'],
    ouch: ['You’re on the list.', 'Page one. Your name. Underlined.', 'I’ll remember this forever.'],
    fell: ['The list gets longer.', 'Revenge is best served cold. Like this water.'],
    win: ['Justice!', 'The list is complete.'],
    lose: ['This goes in the book.'],
    last: ['One card. One grudge.'],
    lead: ['Look who’s behind me. Everyone.'],
  },
  Biscuit: {
    // panics about everything
    hi: ['Oh no, it’s starting!', 'Are we sure this is safe?'],
    idle: ['What was that noise?!', 'Is the ice supposed to creak?', 'I’ve changed my mind!'],
    mean: ['SORRY! SORRY! SORRY!', 'I panicked!', 'My flipper slipped!'],
    ouch: ['AAAAAH!', 'I KNEW IT!', 'Tell my egg I love it!'],
    fell: ['COLD COLD COLD!', 'THIS IS HOW IT ENDS!'],
    win: ['Wait. I won? Is that bad?', 'AAAH! Good aaah!'],
    lose: ['I need to lie down.'],
    last: ['One card?! Too much pressure!'],
    lead: ['WHY AM I IN FRONT?!'],
  },
  Admiral: {
    // pompous, never at fault
    hi: ['At ease.', 'You may salute me now.'],
    idle: ['In my day, ice was thicker.', 'I once sank a whole iceberg.', 'Do hurry up. I have a parade.'],
    mean: ['A textbook manoeuvre.', 'Dismissed!', 'That’s an order.'],
    ouch: ['How DARE you!', 'My medals!', 'A cowardly blow!'],
    fell: ['I am inspecting the water.', 'The captain goes down with the hat.'],
    win: ['Naturally.', 'Name a boat after me.'],
    lose: ['The sun was in my eyes.'],
    last: ['Prepare my victory speech.'],
    lead: ['Follow me, troops!'],
  },
  Squid: {
    // has not been listening. thinks this is something else
    hi: ['Is this the bakery?', 'My name isn’t even Squid.'],
    idle: ['Do fish know they’re wet?', 'I ate a rock today.', 'Which one of us is me?'],
    mean: ['Was that me?', 'High five!', 'I thought that was a door.'],
    ouch: ['Ooh, stars.', 'Do it again!', 'That tasted purple.'],
    fell: ['Bath time!', 'I live here now.'],
    win: ['What did we win? Bread?', 'I was playing something else.'],
    lose: ['Is it lunch?'],
    last: ['I have one card. It’s a nice card.'],
    lead: ['Where is everybody?'],
  },
  Waffles: {
    // hungry
    hi: ['Did somebody say brunch?', 'I play for snacks.'],
    idle: ['That cloud looks like a herring.', 'I could eat.', 'Is anyone using that fish?'],
    mean: ['Served!', 'Order up!', 'Extra syrup for you.'],
    ouch: ['My lunch!', 'Right in the pancakes!', 'Ow. Now I’m hungry AND sad.'],
    fell: ['Ooh, soup.', 'At least there’s fish down here.'],
    win: ['Winner gets seconds!', 'Victory tastes like herring.'],
    lose: ['Can I still have cake?'],
    last: ['One card left, then snacks!'],
    lead: ['Last one down buys dinner!'],
  },
};
export const TALK = {
  dunk: [
    '{a} sent {b} for a swim.',
    '{b} has met the sea.',
    '{a} did that on purpose.',
    '{b} was given directions to the water by {a}.',
    'Splash goes {b}. Nobody helped.',
    '{a} has ruined {b}’s afternoon.',
  ],
  flat: ['{b} is now a rug.', 'Smooth ice. Smooth {b}.', '{b} has been resurfaced.', '{b} is two-dimensional.', 'That’ll buff out, {b}.'],
  goal: ['{b} scores! The fish did not consent.', 'What a hit from {b}!', '{b} buries it. In fish.'],
  own: ['{b}! Wrong net!', '{b} is playing for the other team now.', 'An own goal. Brave, {b}.'],
  shot: ['{b} was told about the cannon.', 'Direct hit. Goodbye, {b}.', '{b} has gone to look at the seabed.', 'The raft has lost some planks. And {b}.'],
  cart: ['{b} forgot to duck. Or jump. Or both.', '{b} would like to speak to the mine’s owner.', 'That sign was for you, {b}.'],
  tank: ['{b} has been recycled.', '{a} parked a shell in {b}.', '{b}’s insurance won’t cover that.', 'Return to sender, {b}.'],
  oops: ['{b} shot {b}. Clever.', 'It bounced, {b}.', '{b} has met the enemy. It’s {b}.'],
  granny: ['{b} shot somebody’s granny.', 'She was buying flowers, {b}!', '{b} is off the Christmas list.'],
  boot: ['{b} caught a size nine.', 'Left foot. Slightly used. Well done, {b}.', '{b} has half a pair now.'],
  slap: ['{b} got the wet end of a trout.', 'That’s going to smell, {b}.', '{b} was slower than the fish.', 'This town ain’t big enough for {b}.'],
  early: ['{b} slapped too soon. {b} slapped {b}.', 'Patience, {b}.', '{b} can’t read.'],
  tub: ['{b} pulled the plug.', 'Rub a dub dub, {b} left the tub.', '{b} is having a much bigger bath.'],
  zap: ['{b} is now a night light.', '{b} smells like toast.', 'You can see right through {b}.', 'Shocking work, {b}.'],
  bear: ['{b} woke the landlord.', 'Greedy, {b}. Very greedy.', '{b} was returned to sender.', 'He was having a lovely dream, {b}.'],
  blast: ['{b} has left the planet.', '{b} was holding it. Was.', 'Herring one, {b} nil.', '{b} can see the whole island from up there.'],
  burp: [
    '{b} met a whale. The whale won.',
    'Forty tons of whale. And {b}.',
    '{b} was standing on somebody’s lunch.',
    'Thar she blows. Thar goes {b}.',
  ],
  statue: ['{b} blinked. And ran.', 'The guard saw that, {b}.', '{b} is not in the collection.', '{b} is a terrible statue.', 'Back you go, {b}.'],
  topple: ['{b} has the balance of a pancake.', 'Timber! It’s {b}.', 'The crowd loved that, {b}.', '{b} has left the drum.'],
  anvil: ['{b} looked up. Too late.', '{b} is now an accordion.', 'It was raining fish. And one anvil. Hello, {b}.'],
  egg: ['Congratulations, {b}. It’s angry.', '{b} is being chased by a baby.', 'Parenting is hard, {b}.'],
  shark: ['{b}’s team is lunch.', 'The shark would like to thank {b}.', 'Next time, pull harder, {b}.'],
  trip: ['{b} made up a new move. It was wrong.', 'That was not the dance, {b}.', '{b} has forgotten how legs work.'],
  slip: [
    '{b} fell off for no reason.',
    '{b} forgot where the ice ends.',
    'Nobody touched {b}. Nobody needed to.',
    '{b} has made a mistake.',
    '{b} walked it off. Then kept walking.',
  ],
  tree: ['{b} hugged a tree. Quickly.', '{b} found a tree.', 'The tree is fine. {b} is not.'],
  rock: ['{b} met a rock. The rock won.', 'Rock one, {b} nil.'],
  roll: ['{b} is now a rug.', '{b} has been ironed.', '{b} is much flatter than before.'],
  fall: ['{b} looked up too late.', 'The sky has hit {b}.'],
  burn: ['{b} is done. Turn {b} over.', '{b} forgot the floor was lava.', 'Something smells like {b}.'],
  train: ['{b} took the train.', '{b} did not mind the gap.', 'The train was on time. {b} was not.'],
  hawk: ['{b} is somebody’s lunch.', 'Room service for the hawk: {b}.'],
  ball: ['{a} hit {b} right in the dignity.', '{b} is mostly snow now.'],
  slipfish: ['{b} was defeated by a fish.', '{a}’s fish has claimed {b}.'],
  win: ['{a} wins. Everyone pretend to be happy.', '{a} wins, and will not stop talking about it.', 'A round of applause for {a}. One clap is fine.'],
  start: ['Ready? Nobody ever is.', 'Good luck. You’ll need it.', 'Safety briefing: there isn’t one.'],
  lead: ['{a} is in front, somehow.', '{a} leads. For now.'],
  fours: ['{b} has too many cards and not enough friends.', '{a} has chosen violence.', '{b} asked for that. Probably.'],
  gone: [
    '{b} is no longer with us. Back in a second.',
    'That’s not coming out of the carpet.',
    '{b} is all over the place.',
    'We’ll be finding bits of {b} for weeks.',
  ],
};
const seed = s => {
  let h = 2166136261;
  for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (h ^ (h >>> 13)) >>> 0;
};
const before = {};
const pickOf = (L, key, s) => {
  let i = ((s === undefined ? Math.random() * 1e9 : seed(s)) % L.length) | 0;
  if (s === undefined && L.length > 1 && before[key] === i) i = (i + 1) % L.length;
  before[key] = i;
  return L[i];
};
export const lineFor = (name, what, s) => pickOf(CAST[name]?.[what] || ANY[what] || ['…'], name + what, s);
export const story = (what, a, b, s) =>
  pickOf(TALK[what] || TALK.slip, what, s)
    .replaceAll('{a}', a ?? '')
    .replaceAll('{b}', b ?? '');
export const chance = (s, p) => (seed(s) % 1000) / 1000 < p;
