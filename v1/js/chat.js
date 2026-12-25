// What the penguins say. Words only; the pages decide when. Gary and Linda are in jokes.js.
import { taste } from './taste.js';
export const QUICK = ['Oops', 'Nice one!', 'I meant to do that', 'You’ll pay for that', 'Bye bye!', 'Fish please', 'Ow', 'Rematch!'];
const ANY = {
  hi: ['Hello!', 'Is it cold in here?', 'Am I late?', 'Nice hats, everyone.'],
  idle: [
    'Still waiting…',
    'Any day now.',
    'I left the oven on.',
    'My feet have gone numb.',
    'Nice weather. For ice.',
    'Did anyone bring a deck chair?',
  ],
  mean: ['Sorry! (Not sorry.)', 'Boop.', 'Mind the gap!', 'You were in my spot.', 'Off you pop.'],
  ouch: ['OW.', 'Rude!', 'My good flipper!', 'That was my face!', 'I was using that!'],
  fell: ['So wet!', 'I can’t swim! Oh wait.', 'Glub.', 'There’s a fish in my scarf.', 'I meant to do that. No I didn’t.'],
  win: ['I did it!', 'Again! Again!', 'Did everybody see?', 'Somebody hug me!'],
  lose: ['I want a recount.', 'I was warming up.', 'Best of nineteen?'],
  last: ['One card left…', 'Nearly there…', 'One more. Just one more.'],
  lead: ['Catch me!', 'Is it lonely up here?', 'Keep up!'],
};
// Four to six lines each, in character. Anything missing falls back to ANY.
export const CAST = {
  Pebble: {
    // holds grudges, keeps a list
    hi: ['I remember you.', 'I brought my list.', 'New page. New names.', 'Let me find my pencil.'],
    idle: [
      'I’m updating my list.',
      'I never forget a waddle.',
      'You looked at me funny. Noted.',
      'I’m on page nine.',
      'Somebody took my rock. In March.',
      'I’m alphabetizing you all.',
    ],
    mean: ['That was for last time.', 'Crossed you off the list!', 'We’re even. For now.', 'Paid in full.', 'That one’s for the rock.', 'Tick.'],
    ouch: [
      'You’re on the list.',
      'Page one. Your name. Underlined.',
      'I’ll remember this forever.',
      'Double underline!',
      'I’m going to need a bigger list.',
      'Noted. In ink.',
    ],
    fell: ['The list gets longer.', 'Revenge is best served cold. Like this water.', 'Even the sea is on the list now.'],
    win: ['Justice!', 'The list is complete.', 'Every name. Crossed out.', 'I’d like to thank my pencil.'],
    lose: ['This goes in the book.', 'Page two. All of you.'],
    last: ['One card. One grudge.', 'One card. I’ve waited years.'],
    lead: ['Look who’s behind me. Everyone.', 'I know exactly who’s behind me.'],
  },
  Biscuit: {
    // panics about everything
    hi: ['Oh no, it’s starting!', 'Are we sure this is safe?', 'Has anyone read the safety card?', 'I made a will!'],
    idle: [
      'What was that noise?!',
      'Is the ice supposed to creak?',
      'I’ve changed my mind!',
      'Something touched my foot!',
      'Is that cloud getting closer?',
      'I should have stayed in the egg.',
    ],
    mean: ['SORRY! SORRY! SORRY!', 'I panicked!', 'My flipper slipped!', 'WAS THAT ME?!', 'I closed my eyes and it worked!', 'OH NO ARE YOU OKAY?!'],
    ouch: ['AAAAAH!', 'I KNEW IT!', 'Tell my egg I love it!', 'NOT AGAIN!', 'IS IT BLEEDING? DON’T TELL ME!', 'WHY IS IT ALWAYS ME?!'],
    fell: ['COLD COLD COLD!', 'THIS IS HOW IT ENDS!', 'I CAN SEE THE BOTTOM!'],
    win: ['Wait. I won? Is that bad?', 'AAAH! Good aaah!', 'WHAT DO I DO WITH MY FLIPPERS?!', 'Can we stop now? Please?'],
    lose: ['I need to lie down.', 'Oh thank goodness it’s over.'],
    last: ['One card?! Too much pressure!', 'ONE CARD! NOBODY LOOK AT ME!'],
    lead: ['WHY AM I IN FRONT?!', 'WHERE ARE THE BRAKES?!'],
  },
  Admiral: {
    // pompous, never at fault
    hi: ['At ease.', 'You may salute me now.', 'Posture, everyone!', 'I’ve commanded worse.'],
    idle: [
      'In my day, ice was thicker.',
      'I once sank a whole iceberg.',
      'Do hurry up. I have a parade.',
      'I shall wait. Heroically.',
      'That reminds me of the Battle of Tuesday.',
      'Who polished this ice? Sloppy.',
    ],
    mean: [
      'A textbook manoeuvre.',
      'Dismissed!',
      'That’s an order.',
      'Down you go, sailor!',
      'Write that in the history books.',
      'Precisely as planned.',
    ],
    ouch: ['How DARE you!', 'My medals!', 'A cowardly blow!', 'I allowed that!', 'Court martial! Immediately!', 'That was friendly fire! Was it?'],
    fell: ['I am inspecting the water.', 'The captain goes down with the hat.', 'A tactical swim.'],
    win: ['Naturally.', 'Name a boat after me.', 'Was there ever any doubt? No.', 'Another medal. How heavy.'],
    lose: ['The sun was in my eyes.', 'I shall blame the crew.'],
    last: ['Prepare my victory speech.', 'One card. Stand back.'],
    lead: ['Follow me, troops!', 'Try to keep up, cadets!'],
  },
  Squid: {
    // has not been listening. thinks this is something else
    hi: ['Is this the bakery?', 'My name isn’t even Squid.', 'I brought a spoon.', 'Are you the dentist?'],
    idle: [
      'Do fish know they’re wet?',
      'I ate a rock today.',
      'Which one of us is me?',
      'I named my left foot Greg.',
      'If ice melts, where does the cold go?',
      'I can hear blue.',
    ],
    mean: ['Was that me?', 'High five!', 'I thought that was a door.', 'Sorry, I was waving.', 'Oh! There’s people here.', 'Was that a doorbell?'],
    ouch: ['Ooh, stars.', 'Do it again!', 'That tasted purple.', 'Who turned the sky over?', 'I forgot which part hurts.', 'Wheee. Ow. Wheee.'],
    fell: ['Bath time!', 'I live here now.', 'Ah. The big wet.'],
    win: ['What did we win? Bread?', 'I was playing something else.', 'Is this my stop?', 'I’d like to thank Greg.'],
    lose: ['Is it lunch?', 'Did we start?'],
    last: ['I have one card. It’s a nice card.', 'One card. I’m calling it Greg too.'],
    lead: ['Where is everybody?', 'Am I being chased or followed?'],
  },
  Waffles: {
    // hungry
    hi: ['Did somebody say brunch?', 'I play for snacks.', 'I skipped breakfast for this. Both of them.', 'Do I smell butter?'],
    idle: [
      'That cloud looks like a herring.',
      'I could eat.',
      'Is anyone using that fish?',
      'Who else thinks snow needs syrup?',
      'I dreamed of a sandwich.',
      'Do we get a snack break?',
    ],
    mean: ['Served!', 'Order up!', 'Extra syrup for you.', 'Fresh from the oven!', 'You’ve been flipped!', 'Bon appétit!'],
    ouch: [
      'My lunch!',
      'Right in the pancakes!',
      'Ow. Now I’m hungry AND sad.',
      'Mind the belly!',
      'I felt that in my lunch.',
      'That knocked the crumbs off me!',
    ],
    fell: ['Ooh, soup.', 'At least there’s fish down here.', 'Needs salt. No. No it doesn’t.'],
    win: ['Winner gets seconds!', 'Victory tastes like herring.', 'Dinner’s on me! I mean IN me!', 'I’ll take my prize in fish.'],
    lose: ['Can I still have cake?', 'Fine. More time to eat.'],
    last: ['One card left, then snacks!', 'One card. I’d trade it for toast.'],
    lead: ['Last one down buys dinner!', 'I can smell the finish! Is it pie?'],
  },
};
// The twelve from Snowbrawl who had nothing to say for themselves until now.
Object.assign(CAST, {
  'Captain Cod': {
    // has a ship. nobody has seen it
    hi: ['Permission to come aboard!', 'I’ve sailed worse ice than this.', 'Raise the sails! Where are the sails?'],
    mean: ['Walk the plank!', 'That’s going in the ship’s log.', 'Overboard with you!', 'Man overboard!', 'Broadside!'],
    ouch: ['Mutiny!', 'Abandon me!', 'I’m taking on water!', 'She’s sinking! I’m the she!', 'Batten down my everything!'],
    win: ['The sea provides!', 'Drinks on the crew!', 'Hoist my flag! I’ll go and get one!'],
  },
  Waddles: {
    // just happy to be here
    hi: ['Hi! Hi! Hi!', 'You’re all my best friends!', 'I brought stickers!'],
    mean: ['Tag! You’re it!', 'Was that good?', 'Hug! Oh. Too hard.', 'Surprise hug!', 'You fell so nicely!'],
    ouch: ['Fun!', 'Again!', 'I made a friend!', 'Ooh, tingly!', 'Good throw! Good throw!'],
    win: ['We ALL won!', 'Mom is going to be so happy!', 'Everybody gets a sticker!'],
  },
  'Big Tuna': {
    // runs a small, legitimate fish business
    hi: ['Nice ice you got here.', 'I’m only here on business.', 'Let’s keep this friendly. For now.'],
    mean: ['You swim with the fishes now.', 'It’s nothing personal.', 'You missed a payment.', 'Consider that a reminder.', 'My cousin says hello.'],
    ouch: [
      'You know who my cousin is?',
      'My good suit!',
      'You’ll hear from my lawyer. He’s a walrus.',
      'You just made a very expensive mistake.',
      'I had plans for this face!',
    ],
    win: ['Everybody has a price.', 'Pleasure doing business.', 'Now we talk about my cut.'],
  },
  Flipper: {
    // everything is an extreme sport
    hi: ['Let’s GOOO!', 'I had nine energy drinks!', 'Who’s ready to break something?!'],
    mean: ['SENT!', 'Get wrecked, snowflake!', 'Did anyone film that?', 'BOOM! No scope! What’s a scope?', 'Replay! REPLAY!'],
    ouch: ['Totally meant that!', 'My spleen! Sick!', 'Worth it!', 'Gravity one, me also one!', 'That’s going in the highlights!'],
    win: ['Shout-out to my knees!', 'Like and subscribe!', 'New personal best! At everything!'],
  },
  'Sir Slips': {
    // a knight of very little brain or balance
    hi: ['Have at thee!', 'I challenge the ice itself!', 'Which of you is the dragon?'],
    mean: ['For honor!', 'Yield, knave!', 'I meant to hit the other one.', 'Smitten! Smoted? Smote!', 'Tell them Sir Slips sent thee!'],
    ouch: [
      '’Tis but a flipper!',
      'My horse! I never had a horse!',
      'A most slippery foe!',
      'My shield! It was at home!',
      'Thou hast dented my dignity!',
    ],
    win: ['Bards shall hum this!', 'I am as surprised as you.', 'Fetch the trumpets! And a towel!'],
  },
  Mabel: {
    // eighty-one. has buried four husbands
    hi: ['Speak up, dear.', 'I’ve got bingo at four.', 'Is this the queue for the bus?'],
    mean: ['Mind yourself, dear.', 'That’s for tracking in snow.', 'Night night.', 'You’ll thank me later, dear.', 'Manners cost nothing.'],
    ouch: [
      'My hip!',
      'I’ve had worse from the grandkids.',
      'I’ll put the kettle on. Then you’re dead.',
      'In my day we said sorry.',
      'Ooh, that’s loosened something.',
    ],
    win: ['There’s cake. You’re not getting any.', 'Eighty-one, and still got it.', 'Right. Who’s driving me home?'],
  },
  'Tuxedo Ted': {
    // thinks this is a gala
    hi: ['Is there a coat check?', 'Ted. Tuxedo Ted.', 'Champagne? No? Snow, then.'],
    mean: ['How gauche of me.', 'Do excuse my flipper.', 'You’re not on the list.', 'Do mind the canapés.', 'One simply had to.'],
    ouch: ['This is a rental!', 'My cufflinks!', 'I shall be writing a letter!', 'Not the lapels!', 'Security!'],
    win: ['Black tie always wins.', 'I’d like to thank the academy.', 'I’ll be signing autographs by the piano.'],
  },
  Gravy: {
    // dread. just dread
    hi: ['It’ll end badly.', 'I dreamed about this. It was worse.', 'I’ve seen how this ends.'],
    mean: [
      'We’re all just waiting for our turn.',
      'You looked too happy.',
      'At least it was quick.',
      'It comes for everyone. That was me, though.',
      'Rest now.',
    ],
    ouch: ['There it is.', 'Finally.', 'I packed for this.', 'Called it.', 'That’s about right.'],
    win: ['And yet I feel nothing.', 'Something bad is coming.', 'Winning. So this is what empty feels like.'],
  },
  'Nana Frost': {
    // sweet, until the whistle
    hi: ['Who wants a biscuit?', 'Ooh, you’ve grown!', 'Wrap up warm, my loves!'],
    mean: [
      'Bless your heart.',
      'That’s what happens to little boys who don’t wave.',
      'Eat your snow!',
      'Off to bed with you!',
      'No pudding for you!',
    ],
    ouch: ['You’re out of the will!', 'I knitted that!', 'Wait till I find my glasses.', 'I’m telling your mother!', 'Mind my knitting!'],
    win: ['Nana’s still got it.', 'Now, who wants soup?', 'Second helpings for the winner. Me.'],
  },
  Doug: {
    // Accounting
    hi: ['I was told this was a team-building thing.', 'I’m Doug. From Accounting.', 'Is there a sign-in sheet?'],
    mean: [
      'Per my last snowball.',
      'You’ve been written off.',
      'Let’s circle back never.',
      'Your request has been denied.',
      'I’m filing you under F.',
    ],
    ouch: [
      'Is this covered?',
      'I only have nine sick days!',
      'I’ll need a receipt for that.',
      'That’s not in my job description!',
      'I’ll be working from home tomorrow.',
    ],
    win: ['That’s going on my review.', 'Does this come with dental?', 'Please update the spreadsheet.'],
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
// Each penguin works through all it has to say before it says anything twice. A seed picks where to start, so phones that have heard
// the same things say the same one.
const said = {};
const pickOf = (L, key, s) => {
  const S = (said[key] ||= new Set());
  let left = L.filter(t => !S.has(t));
  if (!left.length) {
    const last = [...S].at(-1);
    S.clear();
    left = L.length > 1 ? L.filter(t => t !== last) : L;
  }
  const t = left[((s === undefined ? Math.random() * 1e9 : seed(s)) % left.length) | 0];
  S.add(t);
  return t;
};
export const lineFor = (name, what, s) => {
  const rude = taste.dirty ? RUDE[name]?.[what] || [] : [];
  return pickOf([...(CAST[name]?.[what] || ANY[what] || ['…']), ...rude], name + what, s);
};
export const roll = (s, n) => seed(s) % n;
export const chance = (s, p) => (seed(s) % 1000) / 1000 < p;
