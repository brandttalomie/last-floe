# Versions

## 31 (2 January 2027)
Everything that was finished on separate branches, joined. Several of them used the same number for different things: every entry below is kept, with the branch it came from.

- From `main` its 30 (Weapons testing, `testburg-weapons`). The crossbow, the fish and the roller were made without knowing of the buildings that break: now they break them too, by the same rules as the rest
- From `deep-run-fixes` (its 30), `card-house-fixes` (its 27), `testburg-breakable` (its 28) and `combine-v1` (tears made ready behind the loading screen)
- The camera of 29 and the card house that makes way for it both stay: five lines of sight are tried, and what the card house takes out of the way is not among them. A breakable building does count as a wall
- Shots, throws and heavy things all start from how high your feet are (`foot()` in `main.js`), on a dock, a porch or what fell of a cabin
- `main.js` is split: the renderer, the sun and the loop are in `picture.js`, getting ready behind the loading screen in `ready.js`. Nothing else changed by that: draws, triangles, textures and bytes in 14 places were the same before and after
- In `../v1`: `m1` (the camera of Penguin Slide and Downhill Dash) and `clips-recruit` (clips of wipeouts). Both ran the slide ahead of time to see who goes in; the one of `m1` stays, because it also frames your own, moves without jolts and has a test
- **The code is 1547 KB, over the limit of 1500.** No branch was over it alone: `main` was at 1499, and the breakable buildings and the Deep Run fixes come on top. The limit stays: parts that are only needed in one place should be fetched there

## 30 on the branch `deep-run-fixes` (1 January 2027)
What Brandt found in the Deep Run of 27, on the branch `deep-run-fixes`.

- **Everything you touch now answers.** Rivals shove you and you shove them, and there is a slipstream behind them, as in Downhill Dash: 27 had left that out, so you went right through each other. For a moment after a fall nothing can hurt you; you blink for as long as that lasts, and still bounce off what you meet (Lucky!). The lamp poles and the whale's ribs are solid. What became of a snowball is always told
- **Tilt to steer**: a button under Leave. The same sum as in the game, a thumb on the pad goes first, and it is remembered. In the Claude phone app a page is not allowed to feel the phone lean, and then it says so; in the phone's browser it works. An iPhone asks for leave
- **Gifts are acted out**: the snowball is pressed together in a flipper, goes up behind and over past the head, flies in an arc and rolls its victim up; a rocket fish is strapped on, lights, shakes you and falls off; a giant thumps along and the camera makes room; the ghost is a real ghost; the life ring is round your belly and bursts
- A snowball with nobody near stays in your flipper
- The track behind you no longer has teeth at high speed
- Loading now also prepares clothes that only one penguin wears. By chance they could hold up the first shot
- New checks: touching each of them, leaning, where the gifts are drawn
- **Tilt and speed not tried on a real phone, and not reviewed by another chat yet**

## 30 (1 January 2027)
Asked for by Brandt: Weapons testing back where he can find it, and the experimental weapons made good enough to fight with. Branch `testburg-weapons`, built on `main` (29).

**Why it seemed lost.** It was never taken out. Since the town opens as a game, its button is folded away under Tools. Now it is on the map, and a button comes up where you stand at the range. On a phone a snowman of the range stood right in front of its camera too: the snowmen and their flags step aside while it is open.

**What was wrong with the three weapons**, measured on 28: from the tap until something left, the Snow Roller took 2.1 seconds, the Icicle Crossbow 1.7 and the Fish Boomerang 0.6. They only worked in the town view, without cross, Aim, hold or Perfect, did no harm, and a fight did not allow them.

**Now** (`arms.js`, switch `newarms`) they are weapons like the others: in your own flippers, over the shoulder and in first person, tap or hold, Perfect when let go at the right moment, and allowed in a fight. Each has a reason to be picked:

- **Icicle Crossbow**: always loaded. Quiet, so nobody turns on you. A perfect one goes through one penguin into the next
- **Fish Boomerang**: hits going out, and harder coming back to wherever you are by then. Hit somebody and the next throw is stronger, up to three times. A miss starts that over
- **Snow Roller**: the ball grows while you hold and walk, stops what is shot at you from in front, and bowls over a row
- One rival in a weapons battle carries the crossbow too
- Weapons testing: Fight with it takes one straight into town. The page of each shows your shots, hits and knockdowns so far, to help with Keep, Change or Drop. The machines there are quicker as well
- A computer player that never misses the cross fought twelve weapons battles with each. Won: crossbow 12 (15 to 22 seconds), boomerang 12 (17 to 27), roller 10 (11 to 23). Rifle, shotgun and sniper: 12 each, in 11 to 17. So all three can win, a little slower than the guns. That says nothing about how they feel
- New checks: `npm run check -- newarms`
- The code is 1499 KB of the 1500 allowed. The next big part needs room made for it first

## 29 (1 January 2027)
Asked for by Brandt, with a recording of 28 on his phone (2 min 39 s, 59 to 60 new pictures a second): the major faults in it. Not in here: the branch `card-house-fixes`, which calls itself 27.

- **The lift**: every post that went by behind you threw the camera into your neck and out again, nine times a ride. On the lift nothing pushes it any more. Elsewhere only what is wide does: five lines of sight are tried, and a post covers one of them
- **Getting on and off the lift** the view swings round in a second instead of three pictures, you are lifted onto the chair, and you drop off it at the top
- **Trees over you** let you show through. They went by where the trunk stands, and the branches reach out a meter and a half from there
- **The magnifying glass** of an iPhone no longer comes up over the pad
- **Deep Run**: a pole or a rock thins out before it fills the picture, the camera looks up after you when you fly, and the words stand below you, not across you
- **Steep snow** is looked up from the side, so a bank is no longer one long smear
- New checks: `npm run check -- view`

## 28 on the branch `testburg-breakable` (1 January 2027)
Asked for by Brandt: buildings made of parts, so that they can be destroyed, with a different result for each weapon and each material, and a building at the range to try it on. Built on 27 (`testburg-fast`), on the branch `testburg-breakable`. The plan, with pictures: https://claude.ai/artifact/N1RYPEcpCTvhswXx71FyRd (only its owner can open it).

- **The cabin up the hill at the range** (switch `breakable`) is 479 parts: logs, rafters, planks, stones, panes, snow. Each part knows what it can take and what it rests on. A weapon breaks what it hits, and what has nothing left under it comes down
- **Every weapon does something else**: a rocket blows out a corner, bullets crack a log and then split it, the flamer burns a hole whose edges go on glowing, the harpoon pulls a whole log out on its line, the mackerel bends logs in until they snap, a sniper round goes through
- **Walk up to it and in**: by the door, or through the hole. You step over low things, climb on what fell and kick the small pieces. The range used to stop you 13 m from the town; up the hill it no longer does, and its snowmen are solid
- **Buttons near it**: Rebuild, Logs (then snow, ice, stone), X-ray (green is strong, red about to go), and a line that says what you broke and how long it took. Nobody near for 20 seconds: it is built up again
- **Block wall** in the building zone: 24 blocks of snow with a slot to shoot through, up in 4 seconds, weak until the snow has set 4 seconds later. A soft snowball patches it. Slide through it on your belly. Three at most
- One set of large meshes for a building, however much of it is broken. At most about 40 pieces are moved by Jolt at one time and 150 lie about; the rest are the small chunks the town already had
- Measured here with full shots, in seconds. Five logs: rifle 11, shotgun 9, flamer 8, harpoon 7, minigun 7, mackerel 24, sniper 15, snowball 49. A way through the block wall: 3 to 9, one rocket
- The ground under the cabin is level now, also with the switch off, and two round targets have moved from in front of it and behind it to beside it, and two snowmen made way
- `breakable.js` how things break, `recipes.js` what they are made of, `yard.js` what stands where and the buttons. `npm run check -- breakable`
- Not in here: the penguins do not use walls, the crew only walks round them, snow lies on the logs indoors too, nothing of this goes between phones. **Not measured on a phone, and not reviewed by another chat yet**

## 28 (1 January 2027)
Asked for by Brandt: the blue flash, a calmer waddle, and as little drawn as possible.

- **The blue flash is gone.** A phone that falls behind is given fewer pixels. That wipes the picture, and it was done right after drawing, so the blue page behind the game showed until the next one. Now it waits until just before a new picture is drawn
- **Nothing is drawn behind your back** (`cull.js`, switch `unseen`): penguins are looked at one by one, with the end of their shadow, and the sea, the peaks and the lab's snow are in pieces. On average 252,000 triangles a view instead of 393,000, and half of them at the lake
- Arriving somewhere by the map or through a hole no longer draws everything far away for a few frames
- **The waddle** rocks and bounces a tenth less, for everybody

From Brandt's phone test and his recording of version 25 in the snow lab. The phone: 60 fps, slowest 56 (version 21: 45 and 37). In a blizzard full of explosions 56, slowest 38, still under the 45 we ask for.

- **No more needles of snow**: what a hit leaves standing too thin to hold itself comes down as well (`topple` in `snowlab/snow.mjs`)
- **Building takes two taps**: the first shows the blue outline, the second starts the crew. The outline is gone when you shoot, and after 15 seconds
- The row of tools always opens at its first button, and the one you picked is white
- No empty dark strip where the hint was. The button at the top says Range again once you have walked away from the range
- The speed test now says what the late frames were waiting for: code, new shaders, shadows or the picture itself
- Tried and dropped: drawing the kept shadows in four parts. It made no difference that could be measured

## 27 (1 January 2027)
Asked for by Brandt: a longer downhill through a space that could not exist, that you dive into and ride with the mechanics of Downhill Dash. Built on `main` (26), on the branch `deep-run`.

- **The Deep Run** (`deeprun.js`, `deep.js`, switch `deep`): a hole on the summit, a hole at the foot, 80 m apart. Between them lie 1200 m and a drop of 250. Map, Deep Run, and walk, slide or jump in
- **The dive**: up, over, and head first down a shaft of ice. Halfway down you change from one place to the other. The same shaft stands in both, and in there you see 9 m, so neither end can give it away. A check compares the last picture of one with the first of the other
- **Downhill Dash's own riding**, not a copy: steering, carving for a push, jumps and tricks, boosts, gifts, fish, falling ice. Five gifts work here: rocket, life ring, giant, ghost and snowball
- **New, to try out for Dash**: you come in behind Chef, Sunny and Scarlet at the speed of the fall and have to catch them; brushing past a tree or a rock gives a little push (So close!); your time at 300, 600 and 900 m against your best; the view opens up as you get faster
- **Three stretches**: a gorge of ice, an open slope through the bones of a whale, a hall of arches
- **The way out** shoots you from the hole at the foot of the hill. That hole leads back to the top, so it goes downhill for ever
- New checks (`npm run check -- deep`): six times round, both changes dot by dot, what it costs, leaving halfway, the buttons on four screens
- Not in here: other players, the rest of Dash's gifts, a shot at somebody from the saddle. **Not measured on a phone, and not reviewed by another chat yet**

## 27 on the branch `card-house-fixes` (1 January 2027)
Asked for by Brandt, with a recording of 26 on his phone: the faults of the card house. On the branch `card-house-fixes`. (The `26` on the branch `testburg-wall-fixes` is another piece of work and is not in here.)

- **Shooting from the dock**: shots, the cross and hits on you were worked out from the ground, which under a dock is the bottom of the sea. Everything now asks how high your feet are (`foot()` in `main.js`, `standAt` in `world.js`). Your feet and your shadow are on the boards too, on the dock and on both porches
- **Going in and out**: both pairs of doors swing, on both sides, and you walk through them yourself. You come out far enough from the wall for the camera to have its place, and at the front you look down the path to town
- **The camera** no longer jumps into the porch roof or into your neck. The card house makes way for it: a wall behind you is not there from its far side. What you walk on never thins out
- **Walking in the room**: real steps, and you look where you go. Going somewhere with the map in the middle of the cut works. View: Town and Follow bring you outside first
- Less glare on your back in the room at dusk
- New checks in `house`: you are in the picture from every spot in and round the house, shots from the dock, feet on the boards

## 26 (1 January 2027)
Asked for by Brandt: the card house after photos of a real lake house, with its dock, and an open floor inside that is much larger than the outside, reached by a cut. Built on 25, on the branch `card-house`. The plan, with a floor plan: https://claude.ai/artifact/RW1AnF3UVfivbSeLhi1QHz (only its owner can open it).

- **The card house** (`cardhouse.js`, switch `cardhouse`) stands where the card cabin stood: two floors, three dormers, a porch with red chairs, a long wing with a bay of brick, a red metal roof, a terrace with a warm pool, a pavilion with a grill, a shed, and a walk of 11 m out to a boat. Snow lies on the ridges only, so the roof stays red
- **The land** has a new point that stands out 11 m into the sea, and the foot of the Steep run ends sooner beside it. Three targets for the long lens have moved to where you can see them
- **The cut**: press Go in at either door. The doors swing, it is dark for a quarter of a second, and you are in a room of 22 by 24 m: a card table in a pit, a fireplace, a kitchen, a loft, a wall of glass. It stands by itself far from the island (`INN` in `world.js`) and the camera sees only its layer, so the island is not drawn meanwhile. Weapons stay at the door
- **Crazy Eights** at the table with three penguins (`deal.js`), with the game's own rules and card pictures. No attack cards
- From more than 42 m a plain house stands in for it, with a hundredth of the triangles. Every place costs fewer triangles than in 25
- Switched off, the card cabin, its pool and its dock come back. The land is made once, so the page starts again when you change the switch
- New checks (`npm run check -- house`): 25 trips through both doors, nothing in the room to walk through, the camera stays inside, six hands of cards played with the buttons
- Not in here: walking up to the loft (the ground has one height at each spot), playing cards with friends. **Not measured on a phone, and not reviewed by another chat yet**

## 25 (1 January 2027)
Asked for by Brandt: the Testburg review on everything new, and one look, one set of rules and one physics across the map: snow off the roofs, collisions, building only in the building zone, much larger hills, a card cabin that feels right, and homes that fit whose they are. An independent tester played 24 first: 63 of 100, not passed (TB-93 to TB-107). On the branch `testburg-homes`.

- **Slide hill**: from 11 to 27 m high and from 30 to 80 m long. Easy rolls, Switchback swings through a deep trough, Steep has three jumps; about 5 to 8 s and up to 28 m/s. Coming down on a slope turns the drop into speed. The view leans with the slope, so you stay in the picture (TB-94, 103). The lift takes 15 s and you sit on it (TB-105)
- **Six homes, each with a shape of its own** (`homes.js`): Chef's fish kitchen, Skids' garage with the rocket sled, the Baron's ice palace, Rosie's cottage with a glass house, Sunny's beach house, Scarlet's lookout. Knock and they answer (TB-97)
- **Card cabin**: level ground, a clear way to the door, a porch with the card table on it. The pool has moved to a deck over the water, beside the dock (TB-95)
- **Snow on every roof** is the same snow as on the cabin in town: shoot it, blast it, knock on the door, or wait, and it slides off and lands, on you too (`roof.js` is now one class for all roofs; TB-96)
- **Solid** is everything you see: signs, poles, rails, benches, fences, sleds, tubs. A check walks through every part of it (TB-99)
- **Building zone**: a rope fence with four gates; the tools only show inside it. A blue shape shows where a wall or a tower will stand. New: Low wall, and Climb up. Every weapon now does something to a snow wall (TB-101, 102). Clear asks first, Reset clears the zone too (TB-104)
- The crew and Old Fin feel it when they are hit (TB-98). A swing with the mackerel no longer throws you across the island (TB-93). Poles and signs no longer dissolve (TB-100). Soot looks like soot (TB-107)
- Found on the way: penguins were left out of the picture when you were far from the town
- The same tester played it again: 69 of 100. Of 15 faults 8 were fixed, 1 was still open and the rest partly fixed. What came out of that round is in here too: clear glass in Rosie's glass house (TB-108), the map held sideways (TB-109), the old target out of the view of the cabin (TB-111), your time stays on screen (TB-112), Rosie's arch (TB-113), a blue outline in place of a box (TB-114), snowball, flamer and mackerel bite into walls (TB-102), leaving your run costs you the time (TB-103). Those last changes were checked by the suite, not by the tester
- Still open: a neighbor's wall or a tree can cover the view between two homes (TB-110). The card cabin goes dotted from one spot in town (TB-100). With your back right up against a door you only see your shoulder (TB-106). Rooms behind the doors. **Not measured on a phone**

## 24 (31 December 2026)
Asked for by Brandt: find out how his graphic designer would make it ten times faster, and do it; bring the snow lab back, as a place in Testburg; and start on the whole plan, everything mapped out. Built on 23 and 22 (`testburg-v1`) together, on the branch `testburg-island`. This is the first round of M3 in the manager's handoff (V2-A, the graybox, with the outdoor parts already working).

Speed:
- **Still things are baked.** Shadows of everything that keeps still are drawn once and kept (`src/shade.js`, switch `baked`). The shadow picture costs 62% less to draw, and looks the same
- The land is one net cut into 36 tiles, and the wood into clumps: what is behind you is not drawn. Small things are left out when they are too far to make out, and the town stands still when you are far from it. So an island fifteen times as large costs no more than the town did
- Snow, wool and wood no longer work out a shine they do not have
- There is no single thing left that would make it ten times faster: what is left is spread out over many parts. Whole pictures timed on the test computer, which draws in software: 11% less time than 21 in a calm town, 14% less in blasts, 18% less in a blizzard, with the new look of 23 in them. That is no measure of a phone
- What has faded out with distance is not looked up in the ground's shader: a tenth off in the snow lab

The island (switch `island`). Press Map, or walk:
- **Snow lab**, west of the square, in the town's own ground: scoop, pack, or have the crew build a wall, a tower or a fort. You stop at a wall, a slide goes through it, shots bite into it, a blast takes it down. The page with every tool is in Menu, Town, Snow park
- **Slide hill**, 11 m high: Easy, Switchback (a trough that winds down) and Steep (with a jump). Slide picks up speed downhill, each run is timed, a chairlift takes you back up
- **Frozen lake** at its foot, **Old Fin's camp** in the woods (after dusk: a fire, a guitar, eight tales of his own), a **village** of six homes, the **card cabin** with its pool and dock
- One list, `src/island.js`, decides the ground, the map and the signs
- Footprints, soot and shadows follow you wherever you go

Joined with the newest game (`big-hit`):
- Tears are made ready behind the loading screen too. With the game's newest penguins the first hit could show one, and the picture stopped while it was put together

Not in here yet: rooms behind the doors, the card table, zipline, ice cave, fishing, doors to the real games. **Not measured on a phone yet.**

## 23 (31 December 2026)
Asked for by Brandt: an independent review of 21 (66 out of 100, not passed), what makes it look less than it could, and his speed test of 21: calm 45, slowest 37; fights 42, slowest 20. Built on 21. 22 (`testburg-v1`, with Snow Park) is not in here.

Speed. How often each dot of the picture is painted was counted, not guessed:
- **Puffs that were gone were still drawn.** A puff at the end of its life was made invisible but kept its size, so up to 1,400 invisible squares were worked out in every picture, since version 2. In a calm town that was two thirds of all painting: 5.4 layers, now 1.9
- Brandt's idea, more triangles to paint less: every puff is cut out along its own ragged outline with eight triangles, where it was a square that was 69% empty. In the worst of a blast 8.8 layers are now 4.1
- What a shot meets is found through boxes within boxes (`src/cast.js`): 1,500 shots gave the same answers, nine times as quickly. One shotgun blast used to take up to 36 ms of thinking
- Cloth was over half of all thinking. It looks a penguin's outline up instead of working it out, and asks for the ground once a step. All thinking together is about half of what it was
- Soft shadows take 5 looks instead of 17 wherever there is no edge near, and none on the side away from the sun
- The speed test has a new line, With nothing thinned out. `clear` (17) puts something in every shader that may slow a phone even while it does nothing. Switched off, it is now really taken out, so the test can tell

Picture:
- White specks over everything: `clear` let one dot in 250 fall out of every surface, all the time (TB-91). Gone
- The finished picture (switch `finish`): real darks, fire and lamps that glow, wind ripples and the shadows of clouds on the snow, clouds with soft edges, light in the feathers, a dark patch where somebody stands (`src/feet.js`), snow at your feet that stays sharp
- Blasts you can see through (switch `punch`): a flash, a ring of snow, a little smoke (TB-83)
- See past your own head (switch `frame`): upright the camera stands higher and further back (TB-84), your weapon is held out where you can see it (TB-74), and the camera glides in when something is behind you (TB-90). The bazooka's end is round (TB-92)
- Buttons while playing are dark glass (part of TB-89)

Hits and walking:
- Over the shoulder your body and gun stay on the cross while you strafe or back up. They swung away by up to 180 degrees (TB-81)
- A hit shoves a penguin, it no longer puts it somewhere else: 1.1 m in one picture from a shotgun, now under 0.1 m (TB-82)

Still open: fights that are too short (TB-86), rivals that hardly beat each other in snowball fights (TB-87), no moment for winning (TB-88). **Not measured on a phone yet.**

## 22, Testburg v1 (31 December 2026)
Asked for by Brandt: everything newest from the different branches in one place, called Testburg v1. **Testburg v1 is this line of work, on the branch `testburg-v1`, from build 22 on. No earlier version is called v1.** The build numbers go on counting up; they only tell saved versions apart. The folder `v1/` is something else: the game being prepared.
- Built on 21, which already joined 14 to 20: throws, grips, the snowman range, Jolt physics, one set of rules, one look, speed work, clear camera, roof snow, the slide and fights
- New here: the Snow park. SnowLab S3 (`snowlab-testburg-look`) opens with Snow at the top, or Menu, Town, Snow park. It has the town's light, lens, weather and penguins. The town stands still and quiet meanwhile, and Town brings you back to where you stood. Closing it gives the phone its memory back. One switch: Snow park
- It opens at the time of day and in the weather of the town, what you built still stands when you come back (until the page is closed), and no key or button of the town works underneath. These were the three faults of the independent review of this build (76 out of 100, no P0 or P1)
- Still open from that review: the trees of the park are the old spiky ones, and in a phone held sideways the last weapons are cut off without a hint
- It is a page of its own for now, not yet a place you walk to. `npm run build` makes both, so the two can no longer drift apart: SnowLab had stopped building after 18 moved the barrel and 19 changed the order the ground is drawn in
- The park is 5.3 MB and is fetched only when it is opened. `pageKB` in `budget.json` measures the town's code, not the park and not Jolt
- On the smallest phones the button is only in the menu: at the top it took the controls over their limit. No limit was raised
- Not in here, on purpose: `graphics-v11-material-lighting` (#8), made for the look before the 85 mm lens; the maps (#5, #7, #11) and `snowball-throw`, which are the game's and belong in `v1/`
- Checks: new part `park`, at four screen sizes. Play knows the new button
- **Not measured on a phone yet**, neither the town nor the park

## 21 (31 December 2026)
Asked for by Brandt: loose snow on the roof, a slide to dodge with, and fights against the other penguins.
- The snow on the cabin is a layer of its own. A snowball leaves a dent. A few hard ones or one good shot and a slab lets go, slides down in blocks, drops off the edge and lands in a heap. It buries whoever stands there. A blast clears a side. It snows back on, faster in snowfall
- Slide, a button beside Throw (Shift on a keyboard): down on your belly the way you are walking, about 3 meters, twice that on ice. You are low, so what is thrown at your chest goes over you. It knocks over whoever is in the way. No throwing meanwhile; a throw you go on holding winds up again afterwards
- Fight, at the top: a snowball fight or a weapons battle. Everybody for themselves, the last one standing wins. The penguins pick who to go for, look for a clear line, wind up where you can see it, aim ahead of what moves, and slide out of the way. While all six are in, they do not gang up on you
- In a weapons battle each penguin carries its own: rifles, shotguns, a sniper rifle and a bazooka, held the way you hold yours
- A bar shows how you are doing and an arrow where it came from. Left alone for five seconds you recover. The cross shows how much somebody has left
- Penguins on their belly are low targets for you as well
- On the smallest phones the round buttons and the pad are a little smaller, to make room
- Three switches: Snow on the roof, Slide button, Fight mode. **Not measured on a phone yet**
- The code is a fifth smaller, 1,186 KB instead of 1,520: names inside it are shortened when it is built. That made room for this, and it loads sooner. No limit was raised
- Changed in the checks: The cross is never red beside somebody took "Snowman 6 m" for a penguin's name. It leaves snowmen out now, as it did targets, and measures whoever lies on their belly from head to tail
- The game has its own copies of the look, the steps, the hits, the loose clothes and the grips now (`v1/js/look.js`, `gait.js`, `react.js`, `sway.js`, `grips.js`). Testburg goes on using what is in `src/`: `lively.off` keeps the copies out
- Built on 20. The snow that lies on its cabin roof makes way for this one, and comes back when the switch is off

## 20 (31 December 2026)
Asked for by Brandt: everything that is newest and best in one Testburg, on `main`. This joins `testburg-throws`, `-grips`, `-range`, `-jolt`, `-cohesion` and `-picture-fixes`.
- Kept where two chats had mended the same thing: from 18 and 19 the cabin, trees, daylight, the gliding lens, the Aim fixes and all the speed work; from 17 (the picture) `clear.js`, the room the camera makes near a wall, storms in the long lens, digging home, and everything got ready at loading
- The cabin of 18 has the lit windows and curtains of 17, and nothing shows between the planks of its door
- One set of rules and real weight work together: a hit does harm by what a thing is made of, and Jolt throws it by what it weighs. What a blast throws takes a third of the harm. Beach balls have a line of their own in `materials.js`. The snowmen of the range melt, crack and burst by the same rules
- What broke, folds or comes back is in `src/props.js` with the rest of the things
- Fixed: a bandana, pushed out by the body, no longer springs off it again. It twitched now and then in every version since 8
- Checks: `review4` leaves out what `rules` already measures. In `rules`, a red cross on a snowman is right (he is a target since 16), and the wall is tried with `clear` off, because with it on you are see-through there and `review4` counts what is left of you. The look switch is compared with the clock stopped: a snowball thrown in between counted as something left behind.
- A penguin that nudges you beside a wall can no longer push you a few centimetres into it. The run takes longer with all of them together, so GitHub gives it 80 minutes instead of 45. No limit was raised
- Not in here: SnowLab (`snowlab-testburg-look`), which is kept apart on purpose while it is an experiment
- **Not measured on a phone yet.** The last measurement was of 18: 29 fps at the slowest in a blizzard, 26 with a fight in it, and 45 is wanted. On a computer this draws about as fast as 19

## 19 (31 December 2026)
Brandt's speed test of 18: calm 60, slowest 50. Blizzard 49, slowest 29. Fights in a blizzard 46, slowest 26, with every weapon the same. The aim is 45 at the slowest, so 18 falls short. This version only makes the same picture cheaper.
- The flakes were not to blame: they cover a third of the screen between them and cost next to nothing. A storm paid for the whole clear town and then for things it hides. Sun shafts and mist sheets fade out with the storm and are then not drawn, and shadows, faint in a storm, are renewed every third picture instead of every second
- The pond's cracks and scratches were looked up all over the ground. Now only on the pond
- The ground and the sky are drawn after what stands in front of them
- Herring, planks, casings, sparks and the like were sent to be drawn when there were none: 40 herring alone were 57,000 triangles, twice over with shadows
- The laser glasses stopped the picture for a moment the first time somebody wore them (taken from 17, word for word)
- Icicles, grass and the room inside the cabin throw no shadow. Trees, small stones and the chimney have fewer triangles
- Find what is slow keeps the weather the town is in, so that it can be asked about a blizzard
- On the computer it was tried on, a blizzard takes 7% less time to draw, and a calm town has 413,000 triangles where 18 had 515,000. **What that is on a phone is not known yet**

## 18 (31 December 2026)
Asked for by Brandt: clean code, one art style and one way of working over the whole map, ready to be planned into Pen Island. Built on 15 and numbered 18, because 16 (the snowman range) is on `testburg-range` and 17 (the camera, the cabin and storms) on `testburg-picture-fixes`. **Neither is in here.** 17 mends some of the same faults in its own way: TB-36, 49, 60, 62, 63, 69 and 70. When they are joined keep one answer for each: its `clear.js` for what stands before the camera, `craft.js` here for the cabin
- One rulebook for hits (`src/materials.js`). What a thing is made of decides how it takes a blow, how it sounds, what flies off and what mark is left. A weapon only says how hard it hits and in which way. Before, every bullet did the same to a crate, so the sniper needed four shots where the minigun needed a moment, and snowballs and harpoons could never break anything
- Light things jump, heavy ones barely stir. The flamer melts ice and snow and blackens wood. Blasts break what is close and knock about what is at the edge. Knocked trees, crates and roofs drop their snow
- One look (`src/craft.js`, with the five habits everything follows). The cabin has walls that meet, a framed door and windows, a stone chimney, icicles and a roof that carries its snow. Trees have boughs that hang. The snowman has arms and a scarf. Posts have caps, campfire stones are stones, and small stones and dry grass lie all over the map. The hills across the sea fade into the air instead of ending in a pattern. Daylight no longer burns out
- From review 4: the Mackerel turned first person black (TB-60); Aim, Swap and the weapons did nothing while walking (TB-61); your own back filled the picture near a wall (TB-62); the picture snapped when changing weapon (TB-63); the cross was red when the shot was blocked, and now says Blocked (TB-64); it named penguins beside it (TB-65); two fingers and the wheel zoom in first person, and the sniper goes further (TB-67); the Aim button, the cross in Weapons testing, and Before and After (TB-68, 69, 70); harpoons count on targets (TB-71); taps on penguins close to the camera (TB-72); the cabin (TB-49); bright days (TB-36). Crates and the snowman now keep the shoulder camera out, penguins do not yet (TB-66)
- `main.js` is 460 lines shorter: things that break, cloth lines, speed tests and colors have their own files, and code nothing used is gone
- Changed in the checks: Every control works used to expect After to leave you in Town. Now it expects the view you came from, and goes back to Town by itself. New part: `rules`, with one line for each fault above that can be measured
- Two switches: One set of rules for hits, One look for the whole town. Each turns back to version 15
- **Not measured on a phone yet**. It draws about 100,000 more triangles than 15

## 17, the physics (30 December 2026)
Asked for by Brandt: the Jolt physics engine in Testburg, for the common things people push and throw at.
- Crates, barrels, beach balls and two sizes of snow box have weight now. The same push sends a beach ball 6 meters, a small snow box 4 and a half, and a barrel a few centimeters
- Snowballs, shots, harpoons, blasts and the mackerel push them where they hit. Penguins do too: walk into a ball or a small box to kick it, lean on a crate to shove it. Whoever tumbles into something knocks it
- New: four beach balls, two big snow boxes and eight small ones across the town and the range, and a shelf at the range with a stack to knock down
- Things slide further on ice, roll downhill, and float in the sea. Whatever drifts away is back at home later. Bullet marks go along with what they are on
- A bullet pops a beach ball. A blast throws what stands near it, and breaks only what is right in the middle
- Jolt is fetched after the town is up, about 750 KB. Where a page does not allow it, crates and barrels stand still the way they did before
- Two penguins who meet in a narrow place no longer both give up: one stands still and lets the other through
- One switch: Things with weight. Broken pieces and snow lumps are not in it yet
- **Not measured on a phone yet**

## 17, the picture (30 December 2026)
The picture faults of review 4 (66 out of 100), asked for by Brandt. Its shooting and weapon faults are being built in another chat and are left alone: TB-61, 64, 65, 67, 68, 71, 72, and 74, which changes how guns are held. Built on 13 and numbered 17, because 14, 15 and 16 are on the branches `testburg-throws`, `testburg-grips` and `testburg-range`.
- Nothing in the way (TB-62, TB-66, TB-53), behind the switch `clear`. Whatever stands between the camera and you thins out: penguins and things over the shoulder, only things in Town. With your back to a wall the camera goes up and out over your shoulder, and your own penguin thins out. All in `src/clear.js`
- The finished cabin (TB-49), switch `cabin`: a plank door and two windows cut to size, in frames, with curtains, gables of logs, and no way to see in beside them. A shot-out window still opens onto the bare inside
- A storm in every lens (TB-73), switch `gale`: the long lens has snow of its own, and mist and mountains take the color of the storm's sky
- Home through the snow (TB-54), switch `home`: whoever lands out of town sinks into the snow and digs itself up at home
- Fixed: the Mackerel turned first person black (TB-60). It has no kick, and the camera now treats that as none. Changing the view, or Reset, clears the camera's kick
- Fixed: the picture jumped when the gun changed while aiming, or when letting go of a zoomed-in aim (TB-63). The lens glides, by a sixth at most from one picture to the next at any frame rate
- Fixed: every change of clothes left two shapes in memory (TB-58): a new pair of feet each time. They are now made once
- Fixed: Before and After go back to the shoulder view (TB-70). Weapons testing hides the town's cross, and its labels keep below the top row (TB-69)
- Fixed: five outfits (laser glasses, string lights, cone of shame, space helmet, nothing at all), when somebody happened to put them on, stopped the picture for a moment the first time. So could soot, capes and one kind of shadow, by luck
- Day gets a little less light on the film (TB-36)
- Each of these has a line in `test/check.mjs`, part `review4`
- **Not measured on a phone.** `clear` lets every surface leave out dots, which phones may find harder to draw even while it is off, so compare the speed test with version 13

## 16 (30 December 2026)
Asked for by Brandt: heads that look cut off, a range of snowmen so that he does not have to shoot penguins, and targets that come back.
- **Heads.** Every time somebody was put back on their feet, their body went back to a standard height while the head stayed at its own. The tall one had no neck, the two small ones had their heads sunk in. All of them fit again, and a check measures it
- Somebody right beside the camera steps out of the picture over the shoulder, instead of showing as a cut-off piece
- The snowman range: nine snowmen on the hill behind the town, 6 to 30 meters out, three of them sliding on sleds. It opens there. Range and Town at the top go back and forth
- Snowmen come apart where they are hit. A head rolls off, the hat flies, a body crumbles into lumps that roll down the hill. Harder hits send them further. Snowballs count too: one for a tap, two for a hard throw, three for a perfect one
- After 4 seconds a snowman rises out of the snow, whole. Round targets fold back on their post and swing up again. Penguins who are out are gone after 4 seconds instead of 8. Crates, barrels, windows and the rest are mended after 20, when nobody is close
- The racing scarf flaps a little less in the wind. On bodies of the right size it twitched against them
- Two switches: Snowman range, and Targets that come back
- Beside Testburg, in `lab/`, a small page to try the Jolt physics engine on a phone, with beach balls, snow boxes, crates and barrels. Testburg does not use it yet. `node lab/build.mjs` builds it
- **Not measured on a phone yet**

## 15 (30 December 2026)
Asked for by Brandt: the tap and hold of the snowball on every weapon, weapons held the way they should be, and the testing tools out of the way so that it can mostly be played.
- Every weapon has the two buttons. Tap Fire, or press Quick with the left thumb, for a quick shot. Hold for a stronger one, best while the button turns white and orange. Quick calls off a shot that is winding up
- What a hold does. Shotgun: a tighter, harder blast. Rifle: more shots, closer together. Sniper: steadier, twice the damage, and a perfect one goes through. Bazooka: further, with a bigger blast. Harpoon: faster and further, and a perfect one goes through. Mackerel: a harder slap. The minigun and the flamer start at once and build up for as long as they are held
- Rockets and harpoons now fly in an arc, with the dots and the ring. For the others the cross closes in. Aim steadies every one of them
- Each weapon has two places to hold, one for each flipper, a way to carry it and a way to raise it. The flippers are laid onto the grips and stay there through walking, recoil and reloading. The chest turns sideways, the head stays on the target
- Worked after a shot: the shotgun's pump, the sniper's bolt, a new rocket, a new harpoon. The flamer's tanks are on the back with a hose to the lance. Stocks are shorter, to fit a penguin
- First person shows both flippers on the weapon
- It opens over the shoulder, ready to play. Everything for testing is behind Tools, top left, and stays the way you left it. Weapons testing is also in the menu, under Town
- Two switches: Tap or hold, for every weapon, and Weapons held properly
- Changed in the checks, because the page now opens differently: they ask for the town view with the tools out, and Play checks what a visitor sees. The snow contraptions in Weapons testing are as they were
- **Not measured on a phone yet**

## 14 (30 December 2026)
Asked for by Brandt: the new snowball throwing goes into Testburg to be tried out. This is the game's own snowball with the game's own numbers, so it sits first in the row of weapons.
- Pick Snowball and the camera goes over the shoulder. Tap Throw, big and round by the right thumb: gone at once. Hold it: further, faster and colder the longer you hold, best while the button turns white and orange. Drag meanwhile to turn, let go to throw
- They fly in an arc and get there: dots show the way while you hold, a ring shows where it lands. A quick one reaches 14 meters, a hard one 24, a perfect one 28
- Quick, above the pad for the left thumb, throws on the press, and you keep walking while your thumb hops up. While Throw is held it calls that throw off, and you keep the snowball
- Three snowballs, a new one about every second. The dots under Throw count them
- A hit says how cold it was, 25 to 68. At a hundred somebody is frozen and falls over. A perfect throw knocks them down
- Aim help: the throw meets somebody walking where they are going, if the cross was close
- With a snowball in hand the Weapons testing button steps aside, and on the smallest phones Swap and Report do too, to keep the picture clear
- Three switches: Snowballs that arc (off throws the way the game does now, flat and slower), Quick throw, Aim help
- The numbers are those of the Flipper Games, the game with this camera
- **Not measured on a phone yet**

## 13 (30 December 2026)
Asked for by Brandt: Pen Island's shooter will be played from behind the shoulder, so the lens has to work for that, and far things have to be easier to see. He also asked for the lens to go into Testburg's main version.
- Over the shoulder: push the pad and the camera drops behind one shoulder, as a 35 mm lens would see it. Swap changes shoulder. The camera comes closer when a wall is behind it
- Aim: the camera stays where you are and the lens changes to 85 mm, or 200 for the sniper. Far things come at least 2.6 times closer. Spread two fingers, or use the wheel, to go further. Turning slows down to match. It works in first person too. On a computer: right button held, or Q, and E for the other shoulder
- While aiming, a tap anywhere shoots at the cross. The cross turns red on a penguin or a target, and says how far it is
- Focus follows the cross. Focused far away, everything out there is sharp and only your own shoulder is soft. Mist is thinner through the long lens, in a blizzard as well
- While aiming, the cross on a hat or a finger's breadth beside a penguin counts as a hit
- Six targets, 15 to 43 meters out, to try it on
- Held upright, the cross sits above the middle, clear of the buttons, and the testing buttons step aside while you are over the shoulder
- Weapons testing now has the long lens too, and in Town and Follow somebody stepping in front gets the focus
- **Not measured on a phone yet**

## 12 (30 December 2026)
Asked for by Brandt: the feel of an 85 mm lens, muted color, and a world that looks real. Made on the branch `testburg-lens` as 11, and renumbered because another chat had saved an 11.
- 85 mm lens: the camera stands about three times further back with a view as narrow as a real 85 mm on a full frame camera. Whoever you look at keeps their size. It stands lower, rises just enough to clear a drift, and what is far behind goes soft. First person and Weapons testing keep their own camera
- With the lens on, the mountains are moved further off. At their real place they would fill the sky
- Muted film color: strong colors are turned down the most, fire least, snow keeps its detail, a little grain and darker corners
- Ink outlines have their own switch, off for now. Brandt decided this on 30 December 2026 and wants to be able to go back. Before always shows them
- Real light and surfaces: smooth light instead of two painted steps, wood grain, cracked rock, needles, sharp feathers, and shade where things meet
- All of it is in `src/lens.js`, behind three switches. Before is as it was
- The wood grain overlaps TB-50 from review 3. If that is being built too, keep one
- **Not measured on a phone yet.** It adds two passes over the whole screen and takes away the ink

## 11 (30 December 2026)
Asked for by Brandt: fix the dips in blizzards and explosions, and streamline the controls and the tools.
- Blasts that keep moving, behind a switch (`lean`). A blast beside you took about four screens' worth of see-through drawing, now under three, and covers as much of the picture as before. Puffs are fewer, fuller and spread evenly; smoke thins out before it blows over the lens; shadows wait one more picture while there is a lot of smoke
- Every shader is got ready behind the loading screen, with a dress rehearsal nobody sees. The first shotgun shot, flame and rocket each used to stop the picture to make theirs
- **Whether this cures the dip to 30 is not known until it is measured on a phone.** The speed test now says which weapon was slowest, and has a round with a blizzard and no shooting, to tell the two apart
- One menu with four pages instead of three panels: Upgrades, Town, Style, Tests. It opens on the page used last and takes half the screen, so the town stays in view. Time of day, weather and weapon are remembered after a reload. Town has Hide the buttons
- Report, always at the top: writes down version, weather, weapon, view, speed, last steps and errors, with room for a note, and a code (`#s=...` after the link, or `testburg.restore(code)`) that opens the same town again
- Good or Needs work for each new part, and Keep, Change or Drop for each experimental weapon. Tests, Copy my verdicts lists them. The number on the menu is how many still wait
- The speed test always runs in the same town (dusk, clear, usual view), says pass or not in one line, and compares with the version before. Past results are in `results.json`
- The checks come in parts: `npm run quick` for a few minutes, `npm run check -- blasts phones` for those two, and each part's time is printed
- Fixed: the Squeezebox Blower got no reaction in town about one time in four, by luck of the dice
- Reset also clears marks that were still waiting to be drawn
- The kept pictures were renewed: the rehearsal changes how the dice fall, so penguins stand elsewhere, and the blast is the new one

## 10 (30 December 2026)
Asked for by Brandt, who saw 25 to 30 fps in the opening view and wanted Weapons testing to hold new ideas.
- Weapons testing has a new row, Experimental, for weapons nobody has decided on yet. The first three: Icicle Crossbow, Snow Roller, Fish Boomerang. They live in `src/trial.js`, each with the question it should answer
- Use in town: any of the eleven can be taken into town and used on the townsfolk, crates and windows, walking about as usual. They stagger, tumble and get up; nobody bleeds
- Fixed: a sound removed in version 6 made the Slingshot, Crank Slinger and Backpack Catapult fail on every shot
- Sharpness follows the phone in one step, within a second and a half, and is remembered for next time. It used to wait two seconds for each of two small steps. It gives the sharpness back when there is room, and notices a phone held at 30 by Low Power Mode (`src/pace.js`)
- Shadows are drawn every other picture
- Tap the fps number for a ten-second quick test. It also lists the first seconds after loading
- **Not measured on a phone yet**

## 9 (29 December 2026)
- Walk around: a pad on the phone, W A S D on a computer. The camera comes along, trees step aside for it, and footprints follow you. Asked for by Brandt
- Fixed: version 6 made the button rows ignore touches between buttons, which could stop them swiping on an iPhone and left Style, View and later weapons out of reach. The small menu now wraps, so every button shows without swiping
- A new check presses every control at two phone sizes

## 8 (29 December 2026)
The first five fixes from review 2 (71 out of 100), asked for by Brandt. Each has a line in `test/check.mjs`.
- Feet keep up with a shot body (TB-18): they step after it, and skid when it goes further than legs reach. The gap was up to 151 cm, now 35
- Walks get finished (TB-19): the timer for being stuck starts afresh at every corner, and a blocked penguin looks for a way round or settles for near enough. Walks given up went from 31% to 7%. The limit is now 4 a minute, was 15
- Always themselves (TB-22): each keeps its color and one piece through every change of clothes, and Reset brings back the usual outfit
- Six bodies and walks (TB-23): height, girth, bearing and waddle in `src/bodies.js`
- Clothes that move (TB-27): 22 more kinds swing, trail, bounce or flap, in `src/sway.js`

## 7 (29 December 2026)
- Town has a new button, Find what is slow: about a minute and a half on a phone. It switches off one group of upgrades at a time, then the parts of the groups that cost the most, and says what each one saves
- Phones draw at 1.5 times sharpness instead of 1.75, a quarter fewer pixels. Asked for by Brandt after version 6's result
- Switching off a snow, ice, haze, light or water part now skips its work. Until now most of them were worked out and multiplied by nothing, so earlier rounds with parts off, and Before, read slower than they should have
- Phone, version 6, 704 x 1327 pixels, calm town: everything on 45 fps, slowest 34. Without the new parts 45, slowest 34. Before 60, slowest 46. Rough 44, slowest 19. **Below the limit of 45 for the slowest moments**
- Do not compare that with version 3's 60: it was measured at 603 x 1137, with a quarter fewer pixels

## 6 (29 December 2026)
- The nine family weapons from version 5 are gone, along with their four special reactions. Weapons testing is the one family set, as Brandt decided
- From review 1: the player steps through the mackerel dash and turns to come home (TB-08), the waterfall takes the color of the sky and its stray ice is gone (TB-09), holding fires every weapon (TB-12), Reset puts lamps, crates and attacks right (TB-13), taps go through the gaps between buttons (TB-14), the bazooka's sight is attached (TB-15), hits squash less so the splash stays on the body (TB-16), arrows aim and space fires (TB-17), and the camera can no longer slip into the cabin through a window (TB-04)

## 5 (29 December 2026)
- Every hit is different: 17 reactions chosen by where it lands and how hard, never the same twice running, plus four special ones
- Nine family weapons: snowball, snow blaster, party popper, pie launcher, bubble wand, giant snowball, plunger bow, pillow, boing glove. Nobody is hurt by them
- Penguins dance the game's 28 emotes and change into random outfits by themselves. Style shows every emote and outfit piece in turn
- Weapons testing, made in another chat and merged here: eight worn snow contraptions, a snowman to try them on
- From the first independent review: chest shots always count, getting up never jumps, tumbling penguins bump into each other, and sideways controls cover far less

## 4 (29 December 2026)
- Heavier capes and scarves, asked for by Brandt after version 3
- Automatic checks, a rough round in the speed test, and penguins taken straight from the game's own files
- The checks found and fixed: a foot that jumped on quick turns, and a button that could not be tapped sideways

## 3 (29 December 2026)
- Real walking (**approved by Brandt**: "The walking looks great"), penguins with their own day, scatter and hide, snowball fights, frozen pond, weather, smooth camera, town sounds
- Phone, 603 x 1137 pixels, calm town: everything on 60 fps, slowest 51. Without the new parts 60, slowest 49. Before 60, slowest 53

## 2 (29 December 2026)
- Squash and stretch, living faces, follow-through, costumes that fit, drawn smoke and feathers
- Independent review 1: 61 out of 100, not passed

## 1 (29 December 2026)
- The first town, with every graphics and weapon upgrade on a switch
