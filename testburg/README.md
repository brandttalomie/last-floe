# Testburg source
`testburg.js` is built from these files plus unchanged copies of `penguin, batch, assets, config, taste, hotbox, acts, acts2, drip, newgear, craft, brawl-kit, sim` from `v1/js` in the last-floe repo (put them in `src/game`, and point their `./world.js` and `./look.js` imports one folder up; in assets.js set `small = true`).
Build: `npm i three@0.180.0 esbuild`, then `npx esbuild src/main.js --bundle --format=esm --target=safari16,chrome100 --outfile=testburg.js`.
- look.js: the light, haze and every surface upgrade as shared shader text, one number per switch (uF1, uF2, uF3)
- world.js: ground height, particles, and the trail and blood pictures. sky.js: times of day, peaks, alpenglow
- town.js: ground blending, sea, waterfall, fire, props. fx.js: casings, chunks, sparks, tails, holes
- ragdoll.js: 7-point Verlet penguin with squash and stretch. solids.js: what bodies bump into. cloth.js: capes, scarf ends, quilts and the flag, kept outside the real body outline (shapeOf)
- actor.js: eyes, beak, late-arriving hats and bellies, soft scarves and collars
- main.js: weapons, hits, deaths, switches, camera
