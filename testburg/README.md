# Testburg v1

This is the one current Testburg, with the newest of every branch, on `testburg-v1`. Start new work from there. Older builds and previews are not called v1. (The folder `../v1` is the game being prepared, not this.)

A small town where Pen Island's graphics, animation and weapons are tried out before the game gets them. It uses the real penguins, clothes, emotes and guns from `../v1/js`, so what you see is what the game has today plus the parts being tested.

Play it: https://claude.ai/artifact/771q5Pw3eDq6ihvcVm5iz3 (Testburg v1, only its owner can open it). The older page, https://claude.ai/artifact/JK8PSBuXTypC451GzkwfDf, still shows 13.

## How an upgrade gets into the game

1. **Testing.** Built here, behind its own switch, with a line in `features.json` saying what to look for. It shows up at the top of Menu, Upgrades, marked New, with Good and Needs work under it.
2. **Checked.** `npm run check` has no FAIL, and the pictures in `test/out` have been looked at.
3. **Reviewed.** A chat that did not build it reviews the version. No P0 or P1 faults may be open. Each fault it measures becomes a line in `test/check.mjs`.
4. **Phone.** Brandt runs Menu, Tests, Speed test on a real phone. The slowest moments stay at 45 fps or better (`slowestFps` in `budget.json`). The result goes in `results.json`. If it falls short, Find what is slow says which parts to look at.
5. **Approved.** Only when Brandt says so. A Good in his copied verdicts is what he thinks of it; ask before calling it approved. Change `status` to `approved` and add the date and `by`. Nobody else may do this for him.
6. **In the game.** Moved into `v1`, one part per change, with v1's own tests. Then `status` becomes `live`.

States in `features.json`: `testing` (new this round), `trial` (still being judged), `approved`, `live`.

## Commands

    npm ci
    npm run check      # builds, then tests every promise (about 20 minutes without a graphics card)
    npm run quick      # the parts most changes touch, while working. Not enough to save a version
    npm run check -- blasts phones   # only these parts; a wrong name lists them all
    npm run play       # http://localhost:8080
    npm run pictures   # keep the new pictures, after looking at them

Chrome is found by itself; set `CHROME` if it is somewhere unusual.

## Saving a version

1. Raise the first number in `package.json` and add a paragraph to `CHANGELOG.md`.
2. `npm run check`, then commit `site/` with the source: they must match, and GitHub checks that they do.
3. Start the commit message with `Testburg N:`. To see an old one, find it with `git log --oneline --grep '^Testburg'` and check it out in a spare copy.
4. Before publishing the page, read the live version first. If it is not the last one saved here, another chat has changed it: merge its files (`git merge-file`) and keep both.

Limits live in `budget.json`. Raising one is its own change, with the reason in `CHANGELOG.md`.

## Where things are

- `src/breakable.js` buildings that break, `src/recipes.js` what they are made of, `src/yard.js` the cabin at the range and the walls of blocks
- `src/main.js` weapons, hits, deaths, daily life, camera, buttons
- `src/picture.js` the renderer, the sun and its shadows, the light of the sky, how sharp the picture is, and the loop. `src/ready.js` waiting for files and having shaders ready behind the loading screen. In what order things start is `start()` at the end of `main.js`
- `src/hits.js` how penguins take a hit: place, direction, strength. `src/gait.js` walking. `src/life.js` what they feel like doing. `src/bodies.js` how each is built and carries itself
- `src/ragdoll.js`, `src/solids.js`, `src/cloth.js`, `src/actor.js` bodies, walls, clothes, faces. `src/sway.js` clothes that swing
- `src/fight.js` fights: who the penguins go for, when they shoot, dodge and slide. `src/roof.js` the snow on the cabin. `src/lane.js` the snowman range, `src/heavy.js` things with weight (Jolt), `src/throws.js` tap and hold, `src/grips.js` how weapons are held. `test/fight.mjs` checks the roof, the slide and the fights
- `src/range.js`, `src/contraptions.js`, `src/rig.js`, `src/parts.js` Weapons testing: worn snow contraptions tried out on a snowman (made in another chat). Add `#weapons-testing`, or a weapon's id such as `#stomper`, after the link
- `src/trial.js` experimental weapons, not decided on yet: how to add one is at the top of the file. Here they are machines, shown on the snowman. `src/arms.js` is the same three made for a fight; their strength is in `throws.js`, how they are held in `grips.js`
- `src/materials.js` the rulebook for hits: what each material stands, and from what. A new weapon needs only `dmg` and a kind of blow; a new thing to break needs only a material and a weight
- `src/craft.js` the one look. Its five habits are at the top: read them before adding anything to a map
- `src/props.js` everything that can be hit and broken. `src/linen.js` the flag and the washing. `src/palette.js` the colors of what flies about. `src/util.js` three helpers. `src/speed.js` the speed tests
- `src/grips.js` how each weapon is held. `src/throws.js` tap and hold, arcs and strength
- `src/note.js` reports, verdicts, and what is remembered between visits. A report ends in `#s=...`: put that after the link of `npm run play` to open the same town
- `src/pace.js` how sharp the picture is, so that it keeps moving
- `src/shoulder.js` the camera behind the shoulder, Aim, and where the focus goes
- `src/heavy.js` things with weight, moved by Jolt (`site/jolt.js`, `site/jolt.wasm`, fetched after the town is up). `src/lane.js` the snowman range. `lab/` a small page to try Jolt on a phone
- `src/island.js` is the one list of every place on the island: where it is, what it is for, how the ground lies. The ground, the map, the signs and the checks all read it. A new place starts here
- `src/lands.js` what stands and moves outside the square: snow lab and crew, lift, Old Fin, homes, card cabin, signs. `thin()` leaves out what is too far to see
- `src/build.js` what to build with out there: a plot, parts, signs, and a house with a roof that carries snow. Whatever you put up is solid if you say so. `src/homes.js` the six homes and the card cabin
- `src/cardhouse.js` the card house: outside, the room inside, its doors and who is in. `src/deal.js` Crazy Eights at its table. Where you are (`within(x)` in `world.js`) decides whether you are inside
- `src/deeprun.js` where everything of the Deep Run lies: its course, its two holes, the shafts, and the line where one place turns into the other. `src/deep.js` draws it and lets you ride. Its course and riding are the game's own (`../v1/js/course.js`), taken as they are
- `src/shade.js` shadows of what keeps still are drawn once and kept
- `src/cast.js` finds quickly what a line meets. `src/feet.js` the dark patch under whoever stands
- `snowlab/` the digging, building and snow of the snow lab. The town plants it in its own ground (`lands.js`); the page with every tool is still there, in Menu, Town, Snow park. `npm run build` makes it too, as `site/snow-park.html`. It takes light, lens, ground shader and penguins from `src`; if a piece it needs has moved, the build stops and says which
- `src/clear.js` what thins out when it is between the camera and what you look at
- `src/lens.js` the 85 mm camera, film color, and real light and surfaces. It changes shader pieces from `src/look.js` by name, and stops with an error if they have moved
- `src/look.js`, `src/world.js`, `src/sky.js`, `src/weather.js`, `src/town.js`, `src/fx.js`, `src/sound.js` the place itself
- `build.mjs` takes the game's files straight from `../v1/js`, swapping in Testburg's `look.js` and `world.js`

A part drawn in a shader must be skipped when its switch is off (`if (uF2.y > 0.)`), not multiplied by nothing: the speed tests depend on it.

## Known faults

- Everything runs on one phone and uses its own dice. In a match, daily life and hit reactions must come from one phone or a shared seed.
- Capes and knitted scarves are real cloth. Ponchos, bandanas, tails, the mullet and the paper trail are the game's models bent by a small net of points (`src/sway.js`), kept off the body but not off the flippers. Carried pieces turn on a spring and can still sink into the snow in a tumble.
- Emotes use the game's one-piece feet, so those feet can slide while dancing.
- Emotes with a clean and a dirty version always show the clean one here.
- In the game itself: if "Walking the dog" is cut short, its lead stays on screen (`tidy` in `v1/js/acts.js`). Testburg hides it.
- Weapons testing holds the only family weapons (Brandt's decision, 29 December 2026). New ideas go in its Experimental row (30 December 2026). On the range there is no damage and there are no rivals; Use in town tries a weapon on the townsfolk, who do react.
- From review 1, still open: there is no goal to play for (TB-06), which is fine while this is a test bench.
- Two checks fail now and then, in version 10 as well, so run them again before blaming a change: the Snow Squeezebox misses the penguin in town (before version 11), and a penguin getting up right beside you can push you 30 cm in one picture (1 of 40 two-minute walks).
- The kept pictures in `test/pictures` still show the look before version 11. Keep new ones once Brandt has chosen.
- The cabin cannot be entered. Pushing works (`src/heavy.js`). Carrying and damage in stages are not built: those are the next stages of the impacts plan, which can take its weights from `src/props.js`.
- Sounds are stand-ins made in code.
