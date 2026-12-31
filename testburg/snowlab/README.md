# SnowLab

Snow you can dig, carry, pile and roll a ball through (Operation SNOWFIELD, #9), kept apart from Testburg while it is an experiment. Published by the `Snow-test-` repo, which builds one fixed commit of this folder.

## Commands

    npm ci && npm test     # the snow and the physics, without a picture
    npm run build          # dist/SnowLab.html, one file that works offline
    npm run look           # builds, then plays it in Chrome at four screen sizes. Run npm ci in the folder above first. Look at out/ after

## S2: snow you can build with (30 December 2026)

Asked for by Brandt: scooping and building that work, walls and towers that are much bigger, and snow that does not look flat.

- **Wall:** drag a line. **Tower:** tap. Low is 1.2 m, Tall 2.4, Giant 3.8; a penguin is about 1.3. All three penguins build, course by course, with snow they dig round about. Build a fort makes two towers and three walls
- **Scoop:** tap, or drag a trench. **Pack:** tap the same spot to go up about half a metre each time. A bite out of a wall comes away again
- No snow appears or vanishes: `check.mjs` weighs it after everything
- Penguins find their way round walls, wade through loose snow, step aside for each other, and push the ball and the barrel
- The snow is stored three times as fine (192 x 192, 8 cm apart) over a plot of 16 m, with how hard each point is packed. Loose snow slides at 40 degrees, packed snow stands nearly upright
- The look: ridges cut by the wind that shade each other, grain, clods where it was dug, blocks and scrapes on walls, blue old snow at the bottom of holes, loose lumps. Slopes towards the sun are now brighter than the flat, which was the main reason it looked flat
- The camera is Testburg's: low, 85 mm, the mountains behind. It goes along with your penguin, frames what is being built, and rises to look over walls. Opens at dusk, as Testburg does
- One finger draws with the tool in hand, or looks around while walking. Two fingers always look around and zoom. Zoom steps through close, whole field and usual
- **Not measured on a phone yet**, and it draws more than S1 did

Reviews by another agent: S1 51 out of 100, the first S2 67 (FAIL). Fixed after it, not reviewed again yet:

- SL2-01 the ball goes where it is sent (20 of 20 within 1 m in `look.mjs`; it was 0 of 8), and stays on the field
- SL2-02 chest and head of your penguin are in sight at 24 angles and 3 zooms round a giant tower
- SL2-03 with a tool in hand one finger never turns the camera, and flags mark the edge
- SL2-04 penguins keep out of walls. **Still open:** they stand partly in each other 1 to 6% of the time in the random run
- SL2-05, SL2-06 walls are lumps of packed snow instead of brick courses, and heaps have round tops
- SL2-07, SL2-08 brighter day snow, wider buttons on the smallest phone, Reset resets the view, trees step aside

`node check.mjs 123` runs the snow checks with other dice.

## S1: Testburg's look (30 December 2026)

Asked for by Brandt. Nothing in Testburg, `v1` or the live game was changed.

- The look is not a copy. `build.mjs` takes light, sky, weather, snow shader, 85 mm lens, film color, trees, faces, scarves and walk from `../src`, and puts SnowLab's ground in place of the town's. When Testburg's look changes, building again is enough. If a piece it needs has moved, the build stops and says which
- `field.mjs` is the ground: the plot you can dig, joined without a step to drifts all round. `surface.mjs` draws it, twice as fine as the physics and through the same points. Dug and piled snow is rougher and denser, hollows are shaded, and Testburg's footprints lie on top
- Look, top right: Before and Now, ink outlines, four times of day, clear, snow and blizzard
- Drag to look around, pinch or Closer to go nearer, tap to act
- **The snow itself changed in one way:** snow too steep to stand slides down (`settle` in `snow.mjs`). Without it, walking over the same place left spikes, which the new light showed plainly. No snow is lost by it. The wall is therefore lower and rounder than in S0
- **Not measured on a phone yet**

## How it works

- `snow.mjs` heights, packing, sliding. `crew.mjs` finding a way, carrying, building. Neither draws anything, so `check.mjs` can build forts in seconds
- `field.mjs` the ground in and round the plot. `surface.mjs` how it is drawn. `physics.mjs` Jolt (wasm-compat 1.1.2) for the ball and the barrel. `lab.mjs` penguins, tools, camera, look
- The ground is a map of heights: no caves, arches or overhangs, and nobody can walk inside a tower
