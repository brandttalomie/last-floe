// What the penguins say. Words only; the pages decide when. Gary and Linda are in jokes.js.
import { taste } from './taste.js';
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
// The twelve from Snowbrawl who had nothing to say for themselves until now.
Object.assign(CAST, {
  'Captain Cod': {
    // has a ship. nobody has seen it
    hi: ['Permission to come aboard!', 'I’ve sailed worse ice than this.'],
    mean: ['Walk the plank!', 'That’s going in the ship’s log.', 'Overboard with you!'],
    ouch: ['Mutiny!', 'Abandon me!', 'I’m taking on water!'],
    win: ['The sea provides!', 'Drinks on the crew!'],
  },
  Waddles: {
    // just happy to be here
    hi: ['Hi! Hi! Hi!', 'You’re all my best friends!'],
    mean: ['Tag! You’re it!', 'Was that good?', 'Hug! Oh. Too hard.'],
    ouch: ['Fun!', 'Again!', 'I made a friend!'],
    win: ['We ALL won!', 'Mom is going to be so happy!'],
  },
  'Big Tuna': {
    // runs a small, legitimate fish business
    hi: ['Nice ice you got here.', 'I’m only here on business.'],
    mean: ['You swim with the fishes now.', 'It’s nothing personal.', 'You missed a payment.'],
    ouch: ['You know who my cousin is?', 'My good suit!', 'You’ll hear from my lawyer. He’s a walrus.'],
    win: ['Everybody has a price.', 'Pleasure doing business.'],
  },
  Flipper: {
    // everything is an extreme sport
    hi: ['Let’s GOOO!', 'I had nine energy drinks!'],
    mean: ['SENT!', 'Get wrecked, snowflake!', 'Did anyone film that?'],
    ouch: ['Totally meant that!', 'My spleen! Sick!', 'Worth it!'],
    win: ['Shout-out to my knees!', 'Like and subscribe!'],
  },
  'Sir Slips': {
    // a knight of very little brain or balance
    hi: ['Have at thee!', 'I challenge the ice itself!'],
    mean: ['For honor!', 'Yield, knave!', 'I meant to hit the other one.'],
    ouch: ['’Tis but a flipper!', 'My horse! I never had a horse!', 'A most slippery foe!'],
    win: ['Bards shall hum this!', 'I am as surprised as you.'],
  },
  Mabel: {
    // eighty-one. has buried four husbands
    hi: ['Speak up, dear.', 'I’ve got bingo at four.'],
    mean: ['Mind yourself, dear.', 'That’s for tracking in snow.', 'Night night.'],
    ouch: ['My hip!', 'I’ve had worse from the grandkids.', 'I’ll put the kettle on. Then you’re dead.'],
    win: ['There’s cake. You’re not getting any.', 'Eighty-one, and still got it.'],
  },
  'Tuxedo Ted': {
    // thinks this is a gala
    hi: ['Is there a coat check?', 'Ted. Tuxedo Ted.'],
    mean: ['How gauche of me.', 'Do excuse my flipper.', 'You’re not on the list.'],
    ouch: ['This is a rental!', 'My cufflinks!', 'I shall be writing a letter!'],
    win: ['Black tie always wins.', 'I’d like to thank the academy.'],
  },
  Gravy: {
    // dread. just dread
    hi: ['It’ll end badly.', 'I dreamed about this. It was worse.'],
    mean: ['We’re all just waiting for our turn.', 'You looked too happy.', 'At least it was quick.'],
    ouch: ['There it is.', 'Finally.', 'I packed for this.'],
    win: ['And yet I feel nothing.', 'Something bad is coming.'],
  },
  'Nana Frost': {
    // sweet, until the whistle
    hi: ['Who wants a biscuit?', 'Ooh, you’ve grown!'],
    mean: ['Bless your heart.', 'That’s what happens to little boys who don’t wave.', 'Eat your snow!'],
    ouch: ['You’re out of the will!', 'I knitted that!', 'Wait till I find my glasses.'],
    win: ['Nana’s still got it.', 'Now, who wants soup?'],
  },
  Doug: {
    // Accounting
    hi: ['I was told this was a team-building thing.', 'I’m Doug. From Accounting.'],
    mean: ['Per my last snowball.', 'You’ve been written off.', 'Let’s circle back never.'],
    ouch: ['Is this covered?', 'I only have nine sick days!', 'I’ll need a receipt for that.'],
    win: ['That’s going on my review.', 'Does this come with dental?'],
  },
});
// Only with ultra violence, and never on a phone that is kept clean.
const RUDE = {
  Pebble: {
    hi: ['I brought my shit list.'],
    mean: ['Get wrecked, page four.', 'That’s for touching my rock.'],
    ouch: ['Oh, you’re so screwed.', 'You just bought yourself a page, asshole.'],
    win: ['Suck it, everyone on this list!'],
  },
  Biscuit: {
    hi: ['I’ve already peed a little!'],
    mean: ['OH SHIT SORRY!', 'I don’t know what I’m grabbing!'],
    ouch: ['NOT THE NUTS!', 'I’VE SOILED THE ICE!'],
    fell: ['MY BALLS HAVE GONE INSIDE!'],
    win: ['I WON AND I NEED NEW PANTS!'],
  },
  Admiral: {
    hi: ['Drop your anchors and cough.'],
    mean: ['Eat my wake, you soggy bastards!', 'I’ve sunk bigger with my pants down.'],
    ouch: ['Right in the poop deck!', 'My privates! And my generals!'],
    win: ['Kiss my brass!'],
  },
  Squid: {
    hi: ['Are we all naked or just me?'],
    mean: ['I thought that was my own butt.', 'Was that your face? Weird butt.'],
    ouch: ['I felt that in my cloaca.', 'Do penguins have nipples? One of mine’s gone.'],
    win: ['Holy crap, there’s a game?'],
  },
  Waffles: {
    hi: ['I’d eat any of you. No offense.'],
    mean: ['Eat that! Eat it all!', 'Get stuffed! Ooh, stuffing.'],
    ouch: ['Right in the meatballs!', 'Shit, I dropped my sandwich!'],
    win: ['Winner gets to lick the plate. And Doug.'],
  },
  'Captain Cod': {
    mean: ['Shiver me privates!', 'Kiss my barnacles!'],
    ouch: ['She’s blown a hole in me poop deck!'],
    win: ['To the sea, she’s a filthy old girl!'],
  },
  Waddles: { mean: ['I touched your butt!', 'Oopsie, murder!'], ouch: ['I can see my own ass from here!'], win: ['Group hug! No pants!'] },
  'Big Tuna': {
    mean: ['Sleep tight, you slippery son of a fish.', 'That’s for looking at my wife. And her sister.'],
    ouch: ['You shot me in the business!'],
    win: ['Now get the hell off my ice.'],
  },
  Flipper: { mean: ['Eat a bag of flippers!', 'Balls DEEP in that one, bro!'], ouch: ['My nuts! Rad!'], win: ['Suck my flips!'] },
  'Sir Slips': {
    mean: ['Behold my mighty lance!', 'Have at thy arse!'],
    ouch: ['Mine codpiece!', 'He hath kicked me in the crown jewels!'],
    win: ['To the wenches! Or just soup.'],
  },
  Mabel: {
    mean: ['I’ve had bigger, dear.', 'Go on, piss off.'],
    ouch: ['Haven’t been hit that hard since the honeymoon.'],
    win: ['Four husbands, and none of them finished like that.'],
  },
  'Tuxedo Ted': {
    mean: ['Shaken, stirred and shat on.', 'Do go and fetch yourself, sir.'],
    ouch: ['One’s testicles, good lord!'],
    win: ['Undo the bow tie, darling. We’re celebrating.'],
  },
  Gravy: {
    mean: ['Death is just a nap with better boundaries.', 'Everything’s shit. Have some.'],
    ouch: ['Harder.', 'Oh good, my insides.'],
    win: ['Great. I still have to be me.'],
  },
  'Nana Frost': {
    mean: ['Nana’s going to whoop that ass.', 'Go to hell, sweetie.'],
    ouch: ['Watch the tits, they’re original!'],
    win: ['Nana needs a drink and a strong young man.'],
  },
  Doug: {
    mean: ['Consider this your exit interview, dickhead.', 'I’ve reconciled your ass.'],
    ouch: ['That’s an HR issue! That was my penis!'],
    win: ['Screw Accounting! I’m Doug!'],
  },
};
// After the vape, and after the slushie.
export const HIGH = [
  'I can hear the ice.',
  'Who’s flying this island?',
  'Why do we call them flippers? Who do they flip?',
  'Dude. We’re birds.',
  'Time is a fish.',
  'I’ve been standing here for nine years.',
  'What if the ocean is just… wet sky?',
  'My eyes are so dry they’re wet.',
  'I could eat a whole whale. Politely.',
  'Don’t tell my mom. Actually, tell her I love her.',
  'Is my face still on?',
  'I just high-fived myself and it was really good.',
];
export const BRAIN = [
  'WORTH IT.',
  'I can see through time!',
  'My brain is a snow cone.',
  'I forgot my own name. Is it Kevin?',
  'Slushie one, me nil.',
  'Ow. Ow. Ow. More, please.',
  'I can’t feel my beak!',
  'It went straight to my thinking part.',
  'Tell my straw I love it.',
  'Who put winter in my head?',
];
// What goes with the acts in acts.js: [seconds in, lines]
export const SAYS = {
  14: [
    5.2,
    [
      'Who’s walking who?',
      'Good dog. Terrible driver.',
      'He saw a squirrel. We’re in Antarctica.',
      'I forgive you. Look at that ear.',
      'My belly has been everywhere.',
      'He’s never done that before. Today.',
    ],
  ],
  15: [
    6.35,
    [
      'Secret ingredient: more fish.',
      'I followed the recipe. Emotionally.',
      'One for me. And one for me.',
      'Crunchy means it’s working.',
      'Fish-shaped. Fish-flavored. You’re welcome.',
      'Careful, they’re hot. I was not careful.',
    ],
  ],
  17: [
    1.7,
    ['Behold.', 'Somebody paint this.', 'My good side is all of them.', 'Hold it. Hoooold it.', 'I’m pointing at my potential.', 'Statue pending.'],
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
export const lineFor = (name, what, s) => {
  const rude = taste.dirty ? RUDE[name]?.[what] || [] : [];
  return pickOf([...(CAST[name]?.[what] || ANY[what] || ['…']), ...rude, ...rude], name + what, s);
};
export const roll = (s, n) => seed(s) % n;
export const chance = (s, p) => (seed(s) % 1000) / 1000 < p;
