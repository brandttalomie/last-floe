> **This folder is Pen Island v1**, a separate version being tested at `/last-floe/v1/`. The live game is the folder above and does not use anything in here. Run the build and test commands from inside this folder.

# Pen Island

A penguin game for 2 to 15 phones, six at a time. Take turns knocking everyone else off the ice.

The room has a host (`g.boss`): they pick games, change settings, start, end a game early, choose who can join (anyone, knock first, nobody new), mute somebody for everyone, sort out the queue, remove players or hand the job on. `g.host` is just the phone doing the sums. Colors are in `COLORS` in `js/config.js`.

- Maps, player colors and rules: `js/config.js`
- Physics: `js/sim.js`
- Penguins, their outfits and dances: `js/penguin.js` and `js/newgear.js`. Items, names and prices (need x 20 fish): `HATS`, `FACES`, `SCARVES`, `GEAR`, `SHOES` and `EMOTES` in `js/config.js`. The newest gear, shoes and everything on a penguin that moves by itself: `js/drip.js`. Emotes that bring props (the dog, the oven): `js/acts.js`, and the ten with a dirty and a clean version: `js/acts2.js`, sounds in `js/tunes.js` (shared by every page). Snowbrawl plays them from `act()` in `js/brawl.js`
- Phone-to-phone connections: `js/link.js` (uses MQTT.js, MIT license)

Phones exchange game moves through free public message relays, so don't put anything private in your name.

## Version 1 and Labs
Players see four games: Penguin Slide, Downhill Dash, Snowbrawl and Crazy Eights (`V1` in `js/access.js`; `TRI` is the three that make up The Triple). Everything else is Labs. Who sees what is in `js/access.js`; the separate pages (`crew.html`, `fishy.html`, `founder.html`) are turned away by `gate.js`. The owner sees every game as a card on the front page (`gamesUp()` in `js/main.js`; a new game only needs a line in `LABS` and a picture `tex/v1_<key>.webp`) and has "View as a player" in the Admin sheet. Testers see the Labs games ticked on the dashboard's Testers page. A room carries what its host may open (`set.lab`), so friends can join the owner's Labs room. All of this is only what a phone shows: until there is a server, it stops nobody who reads the code. Test: `rooms.mjs v1`.

Launch basics in v1: ultra violence asks each phone once for 17 or older (`js/age.js`, kept as `lf-17`); "The Triple" in the lobby is a game night of Penguin Slide, Downhill Dash and Snowbrawl with short lengths (`nite.tri` holds the room's own lengths and puts them back); `privacy.html` must be updated when the relays, accounts or payments change; `sw.js` keeps the last copy of each page so the bots work with no signal; the share picture is `icon/share.jpg`.

Penguin Slide in v1: `js/edge.js` spots a penguin about to stop right at the edge and slows the picture for a moment (about one slide in four). It is worked out from the slide itself so every phone does it together, and `settled()` in `js/main.js` adds the extra time; change `SPAN` or `CREEP` only there. The ice that breaks next cracks as the clock runs (`crackAt()` in `js/world.js`). An X on a landing spot means the water, a flashing ring means ice that breaks next: shapes, because red is also a player. When one person is left aiming, the clock drops to 6 seconds (`HURRY`).

This test version meets on its own relay address (`base` in `js/link.js`), so its rooms never mix with the live game's.

## Somebody's first game
`js/first.js` has everything a new player gets, read from the record their phone keeps, so nobody who has played a game sees it for that game again. With nothing finished yet, Play starts a game with the bots in one tap. The first game against the bots is an easy one (`EASY`; `ease()` in `js/main.js` keeps the real settings in `g.full` and puts them back), with the goal on screen (`GOAL`). Downhill Dash teaches one thing at a time (`LESSON` in `js/main.js`), and Snowbrawl starts in Deathmatch with a warm-up that can be skipped (`DRILL` in `js/brawl.js`, `s.drill` in the rules). The first game finished gives a free hat (`firstHat()` in `js/shelf.js`). In a room with somebody new, the first turn of Penguin Slide lasts 30 seconds (`g.lg`, `aimTime()`).

Invite links are `#CODE.game.name`, and plain `#CODE` still works. A link to a room nobody is in says so instead of opening an empty one, and offers to wait there, since whoever sent it may only have put their phone down. Test: `first.mjs`. The other tests play as somebody who has played before.

## Counts and clips
`js/count.js` sends four yes-or-no answers per browser (opened, finished a game, played with a friend, came back another day) with a random number, left on the relays that let go of things after a week. The dashboard adds them up under New players (`counts()` in `js/tester.js`) and keeps the tally on the owner's device. Anybody could send made-up ones, so they are a guide, not proof. The owner and testers are not counted, and `privacy.html` has the switch to turn it off. Change that page whenever what is sent changes.

`js/clip.js` films a knockout while its replay plays: the slow motion replay in Penguin Slide, the knockout and finish cameras and the replays in Snowbrawl. Nothing leaves the phone until somebody taps Share the knockout. Call `Clip.frame()` straight after drawing, or the picture is gone. Test for both: `count.mjs`.

## Snowbrawl
Snowball battles on their own page, `brawl.html`, picked in a room like the other games (the whole room moves there and back together): 3v3 modes, and The Flipper Games for twelve (`js/brawl-games.js`), alone or in pairs, with up to twelve people. Add a room code after `#` to join friends.
- Rules, maps and bots: `js/brawl-sim.js`
- Finishing moves: `finish` in `js/brawl-sim.js` decides, `strike`, `suffer` and `executed` in `js/brawl.js` show it, one per weapon and three for bare flippers
- The finish camera: `startCut` in `js/brawl.js`. Only the picture slows down, never the match, so nobody waits for anybody
- Playing together: `js/brawl-net.js` (each phone runs its own penguin, the host runs the bots)
- Picture, controls and rooms: `js/brawl.js`, with props in `js/brawl-kit.js` and sounds in `js/brawl-sound.js`
- Build with `sh tools/build-brawl.sh N`. Tests: `tools/tests/brawl.mjs` and `tools/tests/brawl-net.mjs`; `tools/tests/sideways.mjs` checks the phone turned sideways, notch included, and the low views; `tools/tests/words.mjs` checks that messages never pile up (`post` in `js/brawl.js` shows one at a time)

The Flipper Games, in more detail: the ground, buildings, hiding places, loot and bots' route-finding are in `js/brawl-maps.js` (add a map there), the storm, hiding, searching and bots in `js/brawl-games.js`, and the look of buildings and hiding places in `js/brawl-camp.js`. Second chances, tracks, the bounty, the surprise of each match and what you can do once you are out are in `js/brawl-extra.js`; goals, ranks and awards in `js/brawl-prize.js`. Test: `tools/tests/flipper.mjs`; how fair it is: `tools/tests/balance.mjs`. Mode descriptions, for both menus: `BRAWLS` in `js/config.js`; their pictures are `tex/mode0.webp` to `mode3.webp`.

The twelve-penguin maps and what is on them:
- `js/brawl-lands.js`: the four places as plain lists (outline, buildings, holes, rides). Add a map there; `js/brawl-maps.js` grows it, and `DYE` in `js/brawl-town.js` colours its ground
- Buildings with corners (L, T, U, stepped): give a place `buildings`, each a list of rectangles and doors. `js/brawl-build.js` makes one plan per rectangle, with a wide opening between them, and adds windows, inside walls, hiding places and loot. `together()` says whether two of them are one building
- A place marked `trial` is still being built: only the owner gets a button for it, and it is not in the vote or the surprise. `village2`, `harbor2`, `station2` and `valley2` are new versions of the four places and borrow their look (`like`). To let everybody in, take `trial` out. Test: `tools/tests/newmaps.mjs`
- `bay2`, `rink2` and `ship2` (`MAPS` in `js/brawl-sim.js`) are new versions of the three small maps, also `trial`. Nothing on them is mirrored: `once` lists walls that stand on one side only, and with `swap` the teams change ends every round (`homeOf()`). Their outlines are `OWN` in `js/sim.js`, which the water in `js/world.js` reads too. Test: `tools/tests/newsmall.mjs`
- `lane` is a strip of ice (quicker, harder to stop on), `piles` are rows of crates, `roads` colour the ground
- Bots find their way over one net for the whole place (`route()` in `js/brawl-maps.js`). `offWall()` keeps their goals out of walls
- `js/brawl-ride.js`: lifts, crane, zip lines, ladders, the snowcat, swim holes, vents, thin ice and the light switch
- `js/brawl-gear.js`: two weapons at a time, rare and golden ones, the harpoon, mines, walls, decoys and the sled
- `js/brawl-yeti.js`: the Yeti and its chest, and coming back as a wolf. `js/brawl-seek.js`: Hide and Seek
- `js/brawl-town.js` and `js/brawl-den.js` draw all of it, except decoys: `decoys()` in `js/brawl.js` draws those as a full copy of their owner. Test: `tools/tests/decoy.mjs` `js/brawl-show.js`: the replay and the podium
- Map cards for the vote are `tex/gl0.webp` to `gl3.webp`. Test: `tools/tests/lands.mjs`, and `rooms.mjs vote` for the vote between phones

### What stops what
`js/brawl-solid.js` knows every wall, window, floor, roof, chimney, mast and bow at its real height. `ray()` finds the first of them on a line, and everything in the Flipper Games asks it: bullets and the harpoon (`barrier()` in `js/brawl-sim.js`), snowballs, rockets and grenades (`balls()`), blades, blasts (`bare()`), the aim mark, aim help and the bots (`clearShot()`). `aside()` keeps bodies out of chimneys, masts and bows, `roofAt()` slides them off pitched roofs. The three small maps still use the simpler `sight()`.
- A new kind of building needs a plan in `PLANS` (`js/brawl-maps.js`) and nothing else, unless it has parts of its own: add those in `partsOf()` with the numbers the picture uses
- A window is open from `SILL` to `HEAD`, in the rules and in the picture alike
- Test: `node --experimental-default-type=module tools/tests/solid.mjs` (about a minute) tries every building on every map

### Two thumbs, and looking out of a hiding place
- The left thumb walks, the right one looks. The fire button also turns the view while it is held, so does any button on the right (`drag()` in `js/brawl.js`). `#fire2` is a second trigger for the left thumb. Everything goes on the release, tap or hold (One trigger, below); what pours goes on while the button is down. `aimHelp()` is the aim help, with a switch in the pause menu (`lf-aimhelp`)
- Hidden indoors, both low views look out from the hiding place itself (`gapAt`, heights in `GAP`); outside, the close view circles it. `room4()` is what the camera may not pass through. Test: `tools/tests/thumbs.mjs`
- What the first playtest of the Close view asked for (SB-01 to SB-13) is measured by `tools/tests/close.mjs`
- What the first playtest of the Flipper Games asked for (FG-01 to FG-13, all but FG-05) is measured by `tools/tests/flipfix.mjs` (rules) and `tools/tests/flipsee.mjs` (picture). Weapon strength is `EVEN` in `js/brawl-sim.js`: a full load of anything must finish an unhurt rival. `KIND` there makes bots go easier on each other than on people, which is what keeps matches near four minutes; check with `balance.mjs` after touching either
- `offer()` and `grabGun()` in `js/brawl-sim.js` are the Take button; `stung()` in `js/brawl-games.js` is what bots do when hit from far away. What blades and blasts may not go through is under What stops what
- Tilt steering in Downhill Dash is offered on the start line (`tilts()` in `js/main.js`). Test: `tools/tests/tilt.mjs`

### The opening
- `js/opening.js` is the film: six shots, their times in `AT`, each shot one `shot(...)` with its own focus, and `act()` for what each penguin does. `js/stage.js` brings the title down when it says so. Somebody who has seen it in this visit gets only the title. A tap skips it; reduced motion leaves it out
- The loading screen is in `index.html` (`#load`). Its pictures come out of the game: `tools/keyart.sh` (raise `PICS` in `js/assets.js` after changing them). On a first visit it asks for a tap, which is also what lets a phone play sound, and goes on by itself after six seconds; an invited friend is not asked

### Things with weight
`js/heavy.js` has room for `ROOM` bodies. Whoever calls `Heavy.add` must `Heavy.drop` it: what is left behind adds up over matches, and a full engine used to hang the page. Test: `tools/tests/heavy.mjs`

### One trigger
`js/hold.js` is the rule for every throw and shot in every game: a tap is quick, a hold is stronger up to 0.6 s, and letting go inside the gold (0.6 to 0.8 s) is best. Snowbrawl's `TUNE` reads its times from there, `load()` is what winding up does for a weapon (`winds()` in `js/brawl-sim.js` says which ones), and `trigger()` makes any button on a page work that way: the item button in Downhill Dash uses it (`HOLDS` in `js/slope.js`). Anything new that is thrown or fired should use it too. Bots fire at tap strength. Test: `tools/tests/hold.mjs`

### Throwing snowballs
- Tap Throw (shorter than `TUNE.tap`): the quick one. Hold: `power()` makes it go further, faster and colder until `TUNE.charge`, and inside `TUNE.win` it is perfect. Chill is the damage: 20 for a tap, up to 38, 54 for a perfect one
- `arc()` in `js/brawl-sim.js` is the way a snowball flies, `toss()` throws along it and `flight()` hands the same line to the dots on screen, so change it in one place only. Under a roof it is thrown flatter
- `#fire2` is the left thumb's button: a quick throw on the press, or it calls off a throw the right thumb is winding up. The penguin walks on for a moment when the left thumb leaves the stick (`coast` in `js/brawl.js`). With a gun it is a second trigger
- `snowAim()` helps the aim, `leadMark()` draws the spot to aim at in front of somebody who is walking. Tests: `tools/tests/throws.mjs` (rules) and `tools/tests/quick.mjs` (two thumbs)

### Guns, sights and moving (stage 1 of the bigger Flipper Games)
- Aiming up and down: `eyeLine()` in `js/brawl.js` turns what the mark rests on into `pit`; without it (from above, or a bot) shots stay flat. `bullet()` in `js/brawl-sim.js` decides body, head or miss
- Magazines: `clip()`, `reload()`. How loose a weapon is: `loose()`. All per weapon in `WEAPONS` (`mag`, `rel`, `spread`, `head`, `rec`, `zoom`)
- `hard()` is how much every hit is softened in the Flipper Games, `BALL` what a snowball gets back. Teeth ignore it: `maul()`
- Sounds from a side: `earAt()` in `js/brawl-sound.js`. Buttons people moved: `lf-btn-p` and `lf-btn-l`. A new weapon also needs `GUNS`, `HOLD`, `MUZZLE`, a sound, and lines in `LINES`, `SAID` and the death cards

## Penguin Party
The board (`g.set.bd`): `js/trip.js` is the rules (everybody rolls at once, the host's phone turns that into a script with `play()`, every phone acts it out from `beats()`), `js/board.js` draws it, `js/places5.js` is the island, and `boardUp()`/`boardHost()` in `js/main.js` run it. Fish are `g.pl[].s`; eggs, items and places are in `g.B`. Test: `tools/tests/trip.mjs`.

Twenty mini games in one room game. Rules and schedules: `js/minis.js`. The games: `js/party.js`, `js/party2.js`, `js/party3.js`, `js/party4.js`. Props: `js/props.js`. Settings for each game: `js/places.js` (pictures painted by `tools/places.py`, the whale by `tools/whale.py`). Test: `tools/tests/minis.mjs`.

## Clips and the camera that catches them
`js/clip.js` films knockouts for sending to friends: the replay in Penguin Slide, the finish camera in Snowbrawl, and your own wipeout in Downhill Dash (`SPILLS` in `js/main.js`, filmed only while you tumble, and never on a phone that is already struggling). The address is drawn on the film itself, because the message with the link gets lost when a film is passed on. It follows from where the page is served, and a room code is never on it. Test: `tools/tests/clips.mjs`.
In Penguin Slide each slide is run once ahead of time (`js/frame.js`), so whoever is about to go in is in the picture when it happens. Test: `tools/tests/cams.mjs` counts knockouts on the screen, how far off the camera sits, and how long your racer is out of the picture in Downhill Dash.

## Ultra violence
`js/deaths.js` holds the deaths every game shares (torn in half, blown up, icicle, orca, squid and so on). To add one, write it in `fateTick` and put its name in `FATES`. The match itself decides who gets which, so every phone and the replay agree.

## Picking a game
The room screen and its sheet are built from `PICK` in `js/config.js`: each game's modes are just named settings. Whoever is in charge picks; for everyone else the same cards are votes, shown as colored dots and on the room screen. Snowbrawl and Colony Crew are separate pages, and the whole room moves there and back with the same code.

## Fishy Business (in testing)
The hidden-seal game is on its own page, `fishy.html`, for one player and six bots. Only testers and the owner see its button (`#lab` in `index.html`, shown by `js/main.js`). To open it to everybody, move the button into `V1` in `js/access.js`. `fishy.js` is a finished bundle brought in from the game's own project: its source is not in this folder yet, so nothing here rebuilds it. Fixes made straight to the bundle are in `tools/fishy-fixes.diff` (readable names lost, comments kept): put them into the source before replacing `fishy.js`, or they are lost. When replacing it, raise the number after `fishy.js?v=` in `fishy.html`.

## Building
The page loads `app.js`, bundled from `js/`. After changing anything in `js/`, run `sh tools/build.sh`, then publish. (Likewise `build-brawl.sh` and `build-crew.sh`.) Each build numbers itself by the minute it was made, so two people publishing at once never share a number.

## Shared between the games
`js/shelf.js` keeps what follows a player from game to game on their phone: name, fish, wins, trophies, daily challenges, volumes, vibration, keeping the screen awake, and the "new version" notice. Founder Mode is one stand-alone file and writes the same entries itself.

## Before publishing
    export BUILD=/folder/with/node_modules     # three@0.180 esbuild puppeteer-core aedes ws qrcode-generator
    for t in emotes brawl-emotes brawl brawl-net flipper lands solid cards minis powers race; do node --experimental-default-type=module tools/tests/$t.mjs; done
    for p in host name rules manners eyes ice chat night full brawl games; do node tools/tests/rooms.mjs $p; done
The last one opens several browser windows as phones and plays through a room: joining, ready, countdown, host powers, every game, Snowbrawl and back.
If phones on the old and new version could misunderstand each other, raise the number in `js/link.js` and rebuild all three bundles.

## Pictures
Pictures have their own number, `PICS` in `js/assets.js`, shared by every page. New code does not change it, so nobody downloads the pictures again for every update. Raise it only when a picture that already exists has changed. Phones load the half-size `_s` copies of the four biggest ones (`tex/ice_*_s.webp`, `tex/skin_n_s.webp`): remake those too if the originals change.

## Snowbrawl extras
`js/brawl-pack.js` has the rules for teaming up and the wolves in the Flipper Games (teaming up is for solo matches; Pairs has fixed partners), `js/brawl-wolf.js` draws the wolves. Map outlines (`waist`, `rink`, `claw`) are in `reach()` in `js/sim.js` and, for the shoreline, in the water shader in `js/world.js`.

## The look
**Real is the standard look** since 31 December 2026: Testburg itself, brought over part by part. "Art style" in the menu switches a phone to Storybook (`lf-look` = `ink`) or Classic (`classic`), which have none of what follows. Each file names the Testburg file it came from. Try changes there first.
- **Light and surfaces**: `js/look.js`. A new material gets the look by itself; say what it is made of with `madeOf(material, fineness)` (snow, wood, rock and needles are told apart by colour), `lying(material, k)` for ground, `snowy()` for things that carry snow, `windy()` for what bends in the wind, `flown()` for flags on a pole.
- **Air**: `js/air.js` with `sky.js` (painted sky, mountains, times of day) and `weather.js`. One wind for everything: `uF3.y` in shaders, `wind()` in scripts. `place` says what is special about where a game is played (haze, how far off the mountains are, a sky of its own). A game's own fog still closes in when it moves `scene.fog`.
- **Film**: `js/film.js` takes the picture once and develops it: soft focus (`lens`), shade where things meet, colour, grain. It is a second pass, and the first thing to look at when a phone is slow.
- **Penguins**: `js/actor.js` (eyes, beak, belly, hat, scarf ends), `js/bodies.js` (six builds, by colour; for show only, everybody is as big to the game), `js/cloth.js`. `dressed()` in `js/penguin.js` runs just before the picture is taken, once the game has put everybody where they are.
- **Falls**: `js/ragdoll.js`. `k.fall(speed, ground)`, then `k.tumble(t, dt)` instead of `k.pose()`, then `k.rise()`. The game always says where the body is or ends up.
- **Loose things**: `js/heavy.js` is Jolt (`jolt.js`, `jolt.wasm`, fetched once the island is up), `js/loose.js` is hats and planks, `js/toys.js` the boxes and balls in rooms. Every phone has its own: nothing here may decide a game.
- **Too much for a phone**: `js/frail.js`. A page that is closed by the phone leaves a note behind, and is drawn the light way there for a week: no second pass, no physics engine, fewer needles. `jolt.wasm` is cut from 128 to 32 MB by `tools/jolt.mjs`: run that after updating Jolt.
- **Cameras**: Penguin Slide is aimed from overhead, then `trail()` in `js/main.js` follows the slide. `js/frame.js` decides where that camera goes: it runs the slide once in secret, so it is already looking when somebody goes over the edge. Test: `tools/tests/camera.mjs` (seconds, no browser). What is left of this piece of work is in `M1.md`. Downhill Dash and Crazy Eights sit lower and closer. Snowbrawl starts in the close view.

**The big hit** (`js/big.js`): the picture holds for an instant, the camera leans in, snow flies and the phone buzzes, together. Only the picture is held (`view.hold`), never the game, so phones cannot drift apart. Penguin Slide has a hold of its own in `smack()`.

**Speed test**: Admin, Speed test, every game (`js/speedtest.js`), for the owner and testers. It plays all four games against the bots, two and a half minutes in all, and reports average and slowest frames a second for each. The slowest should stay at 45 or better. "Test the old look too" runs it again in Storybook to compare. Nothing is sent anywhere. Test for all of this: `tools/tests/look.mjs`.

**Storybook**, the older look: `js/look.js` rewords three.js's lighting for every game at once: two bands of light, coloured shade per time of day (`PAL`), and ink outlines, which `js/batch.js` adds to everything solid that casts a shadow. For a shape drawn on its own, wrap it in `ink()`. Outlines switch off by themselves on the two lowest quality steps. Light and water per sky: `SKY` in `js/world.js`. Backdrops with a painted twin (`day2`, `dusk2`, `night2`, `ice_c2`, `p_*2`) are made by `tools/skies.py`; `art()` in `js/assets.js` picks the right one.

## The room
Up to fifteen people (`RULES.room`): `g.pl` holds the six seats, `g.bench` the rest, next in line first, and `g.line` is the order of the queue (`seats()` in `js/main.js`). After a game `wrap()` hands out game night points, moves on whose turn it is to pick, and swaps in whoever waited. The host's rules are the settings in `ROOM`; only the host's phone may change them.
`js/hangout.js` is the ice between games: walking, dancing in step, shoving, snowballs, the ball and the fire. `js/talk.js` is typed chat: scrambled separately for every person in the room, with the length limit, link blocking and word filter.

Changes the host makes in the middle of a game (chat, mutes, the door) go through `slip()`: the state is pushed with `so` set to its own version, and phones take it in without restarting the turn.

The host's lobby extras: `g.vo` is the vote before a game (host's phone counts, `votePanel()` shows it), `ga` is the Gather up message (sealed like chat), `g.mg` is a lobby mini game (`miniTick()` on the host's phone, `mini()` in `js/hangout.js` on every phone). Saved house rules stay on the host's own phone (`lf-house`).

## Testers and the owner's dashboard
The tester code opens everything and puts a pencil on every game page: the notebook (`js/notes.js`, also `notes.html`). The owner's password opens the dashboard (`js/admin.js`, `admin.html`). `js/tester.js` has the rules for both: what is kept on which phone, and how notes, answers, crash reports and the owner's records travel over the relays. There is no database. A page tells the notebook where the player is with `window.__where`.

Build with `sh tools/build-notes.sh`, after the game builds. New tester code: `node tools/tester-code.mjs`, put the fingerprint in `TESTER` in `js/shelf.js`, then run all four builds. Never write the code itself into this folder. Test: `TESTER=the-code node tools/tests/rooms.mjs tester`, and `rooms.mjs dash` for snowballs between two phones.

Fixed notes move to Completed by themselves. Whoever publishes a repair first runs `node tools/fixed.mjs` with the repaired lines of the fix list, and publishes `fixed.json` with it. The dashboard compares fingerprints with its own notes (`repaired()` in `js/tester.js`), so nobody's words end up in this public folder.

## Jokes
- `js/jokes.js` has everything Gary and Linda say. Small letters are clean, capitals come out with ultra violence. Nobody is named in a line, so all of them can be recorded.
- `js/comic.js` deals them out: the host picks and every phone in the room says it, nothing twice until the pile is empty, lines marked Funny twice as often, lines marked Cut it never again.
- `jokes-new.json` is fetched fresh each day and added on top, in the shape of `JOKES`: `{ "tree": { "l": ["..."], "L": ["..."] } }`. New material needs no rebuild, only recordings.
- `js/spirit.js` is how each bot plays (brave, greedy, holds a grudge...), used by Snowbrawl for now. Who turns up is `CREW` and `deal()` in `js/brawl.js`: the same twelve on every phone in a room. Test: `tools/tests/souls.mjs` prints how each one plays and how often it wins.
- `js/chat.js` is what the penguins say. `js/taste.js` decides clean or dirty, `js/hotbox.js` is the emote and its clean twin.
- Test: `node --experimental-default-type=module tools/tests/jokes.mjs`
- `say/` has a recording of every line, `g` for Gary or `l` for Linda and then `idOf(line)`. A line without one is only shown. Make them with `tools/say/record.py` (it says how); raise `TAKE` in comic.js if existing lines are recorded again.

## Views

`js/eye.js` keeps which view somebody plays in (far, close, first person), for each game, and turns thumbs and mouse into looking around. Snowbrawl's close and first person cameras are `groundCam()` in `js/brawl.js`, the flippers in front of the camera are `handsTick()`. The host can settle one view for everybody (`cam` in the room's rules, `view` on Snowbrawl's own page). Test: `tools/tests/views.mjs`. In the other games it is `ownCam()` in `js/main.js` (Penguin Slide and Crazy Eights), `watch()` in `js/slope.js` and `partyWatch()` in `js/party.js`; only the mini games where it helps have more than one view.

## Bots
One rule everywhere: bots take the seats the host gives them and hand one over when a friend joins a full game; starting alone brings three. Snowbrawl always needs 6 or 12, so there the same control shows the number it works out (`#botW` in the lobby says it in words). The same five come along to every game, in the same outfits: `robot()` in `js/main.js`, and the first names in `BOTS` and `LOOKS` in `js/brawl.js`. Levels are Easy, Normal and Hard everywhere.
