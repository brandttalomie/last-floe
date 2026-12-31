# SnowLab

Snow you can dig, carry, pile and roll a ball through (Operation SNOWFIELD, #9), kept apart from Testburg while it is an experiment. Published by the `Snow-test-` repo, which builds one fixed commit of this folder.

## Commands

    npm ci && npm test     # the snow and the physics, without a picture
    npm run build          # dist/SnowLab.html, one file that works offline
    npm run look           # builds, then plays it in Chrome at four screen sizes. Run npm ci in the folder above first. Look at out/ after

## S1: Testburg's look (30 December 2026)

Asked for by Brandt. Nothing in Testburg, `v1` or the live game was changed.

- The look is not a copy. `build.mjs` takes light, sky, weather, snow shader, 85 mm lens, film color, trees, faces, scarves and walk from `../src`, and puts SnowLab's ground in place of the town's. When Testburg's look changes, building again is enough. If a piece it needs has moved, the build stops and says which
- `field.mjs` is the ground: the plot you can dig, joined without a step to drifts all round. `surface.mjs` draws it, twice as fine as the physics and through the same points. Dug and piled snow is rougher and denser, hollows are shaded, and Testburg's footprints lie on top
- Look, top right: Before and Now, ink outlines, four times of day, clear, snow and blizzard
- Drag to look around, pinch or Closer to go nearer, tap to act
- **The snow itself changed in one way:** snow too steep to stand slides down (`settle` in `snow.mjs`). Without it, walking over the same place left spikes, which the new light showed plainly. No snow is lost by it. The wall is therefore lower and rounder than in S0
- **Not measured on a phone yet**

## How it works

Jolt (wasm-compat 1.1.2) moves the ball and the barrel over a height field that is updated as you dig. Three 0.180. The ground is a 64 x 64 height map: no caves or overhangs. Penguins walk on it but are not physics bodies, so they pass through the ball and the barrel. Surface Nets (isosurface 1.0.0) is only tried out in the test; it is not what you see.

Next: a snow map with finer steps, penguins that bump into things, measuring on a real phone.
