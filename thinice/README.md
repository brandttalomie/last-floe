# On Thin Ice: source
Recovered on December 26, 2026 from the finished file of Fishy Business (the original source was never saved), then rebuilt. The recovered rules replayed 24 of 24 test matches identically before anything was changed.

The files in `src`:

- `rules.js` the game itself: map, chores, bots, meetings, winning. No drawing, so it runs in Node.
- `bots.js` what bots remember, how they weigh it, and what they say at meetings. The numbers that decide how sharp they are sit in `W`.
- `settings.js` host settings, presets, and the fairness meter.
- `jobs.js` the eight newer chore games.
- `decor.js` the scenery, toys and lights. It changes no rules.
- `paint.js` painted floors, walls and snow, and lamplight.
- `seal.js` the leopard seal.
- `view.js` drawing, buttons, meetings on screen, sound.
- `engine.js` the 3D library and the shared Pen Island engine, as built. Not for editing.

Build: `./build.sh`
Check balance: `node tools/simulate.mjs 100` or `node tools/simulate.mjs 100 '{"wait":35}'`
Check meetings: `node tools/meetings.mjs ../src/rules.js 100 penguin1`
Refit the meter: run `node tools/sweep.mjs 1 1700` in `tools`, then `python3 fit.py`.
