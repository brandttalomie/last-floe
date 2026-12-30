# V11 — illustrated light & materials (review candidate)

Base: Testburg branch at `7e52b28c6f9a5b9da56eef34ab58c3b0f4a37dd6` (V10), 30 December 2026. Do not merge or publish without Brandt's approval. Other branches and v1/live are out of scope.

## Matched dusk pair

- [V11 finish off (V10 path)](dusk-off.jpg)
- [V11 finish on](dusk-on.jpg)

Both render 900 × 640 at DPR 1, seed 99, fixed camera and six NPC positions, clear weather, default wardrobe, 40 fixed steps. No screenshot retouching. Mean absolute RGB difference is 7.466 on the 0–255 scale. Both have 222 draw calls, 562,390 triangles, 1,400 points and zero WebGL errors. Existing calm limits: 235 calls and 600,000 triangles. No device FPS claim: browser is SwiftShader CPU rendering with animation clock frozen.

Independent reviewer found the distant ridge definition, less visually noisy snow and more restrained sheen directional improvements, with the original penguin silhouettes and style preserved. No P0/P1 observed in this static pair. Remaining P2: snow is slightly flat/peach at dusk; material differences need daylight/nighttime and close-up scrutiny. Independent reviewer withheld merge approval.

## Reproduce
```sh
cd testburg
npm ci
npm run build
# Use actual Chrome path if auto-discovery fails:
CHROME=/path/to/chrome TB_CASES=dusk node test/compare-finish.mjs /tmp/v11-compare /path/to/preserved-v10-site
npm run check
```
The compare script captures all five cases unless TB_CASES is set. It gates matched camera/bird positions, render workload, pixel difference and optional V10-versus-switch-off parity. Full regression and reference-phone profile remain required. No kept reference pictures or budgets have been changed.
