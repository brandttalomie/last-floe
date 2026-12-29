# Testburg source
`testburg.js` is built from these files plus unchanged copies of `penguin, batch, assets, config, taste, hotbox, acts, acts2, drip, newgear, craft, brawl-kit, sim` from `v1/js` in the last-floe repo (put them in `src/game`, and point their `./world.js` and `./look.js` imports one folder up; in assets.js set `small = true`).
Build: `npm i three@0.180.0 esbuild`, then `npx esbuild src/main.js --bundle --format=esm --target=safari16,chrome100 --outfile=testburg.js`.
- look.js: the light, haze and every surface upgrade as shared shader text, one number per switch (uF1, uF2, uF3)
- world.js: ground height, particles, and the trail and blood pictures. sky.js: times of day, peaks, alpenglow
- town.js: ground blending, sea, waterfall, fire, props. fx.js: casings, chunks, sparks, tails, holes
- ragdoll.js: 7-point Verlet penguin with squash and stretch. solids.js: what bodies bump into. cloth.js: capes, scarf ends, quilts and the flag, kept outside the real body outline (shapeOf)
- actor.js: eyes, beak, late-arriving hats and bellies, soft scarves and collars
- gait.js: walking. A foot is put down in the world and stays there until its turn; the body leans over it
- life.js: what each penguin feels like doing, a grid of ways round things (remade when something breaks), fleeing, characters
- weather.js: weather as one set of numbers that drift, and the falling snow. perf.js: frame times
- main.js: weapons, snowballs, hits, deaths, daily life (`live`, `posed`), switches, camera, speed test

## Known defects
- Speed has not been measured on a real phone. Use Town, Speed test.
- Everything here runs on one phone. Daily life uses Math.random; for the game it must run on one phone or from a shared seed.
- Walkers give up on a way now and then when somebody stands in it, and pick something else after 0.3 s.
- The cabin cannot be entered. Doors, carrying things and stacking are not built.
- The player's own penguin does not walk, so it keeps the game's one-piece feet.
- With Ragdolls off, a penguin can be thrown out of town; it returns after 4 seconds.
- Sounds are stand-ins made on the spot.
