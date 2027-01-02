# Operation Snowstorm — experimental candidate (1 January 2027)

## Scope and isolation
- Baseline: `3d91fd14703b687d05907157004baab9fd5b4b1d` (Testburg 30), `main`.
- Branch: `operation-snowstorm-01`; no changes to `main`, `v1/`, live game, deployment, or other agents' branches.
- Version 31 is provisional; reconcile version number against current main before any integration. The new feature is **testing**, not owner-approved.

## Baseline and design
- `npm ci` and `node build.mjs` reproduce 1,535,116 bytes (1,499 rounded KiB). Browser tests initially failed because `/usr/bin/chromium` has no executable. An isolated `@sparticuz/chromium` installation provided a working browser with software WebGL; no runtime dependencies changed.
- Baseline seeded plain-player simulation: four snowball matches finished in 47, 37, 43, 36 seconds (all first place); four weapon battles ended in 30, 26, 25, 22 seconds (all first place). This is an automated surrogate, not a human experience or difficulty assessment.
- Existing phone evidence: V25 normal 60 average / 56 low, rough 56 / 38. V30 physical phone performance unknown. Budget 45 low FPS. Don't compare software-rendered timing with phone FPS.
- The east side of the ring previously lacked an upper x bound. The player could use indefinite recovery even in a last-rival duel while bots never healed.

## First experimental change
- Snowball battles only: early healing remains untouched; recovery stops after 45 seconds of fight time or when one rival remains. Persistent HUD text reports the change. The 45-second value is a working design hypothesis, not a calibrated difficulty parameter.
- East x bound 7 m while candidate enabled; a post-collision guard prevents a normal move from being pushed past it. No changes to weapons combat or free roaming. Read the flag anew at match start, and reset the result timer on replay.
- Switch-off restores original gameplay recovery and east-bound behavior. The existing switch registry is used.
- Candidate compiled bundle: 1,535,698 bytes (1,500 rounded KiB; 302 bytes below 1,500 KiB). No budget increase; future scope requires genuine headroom or a separately justified budget decision. SHA-256 `dc38d9802fe0421db6bb71918c0c60007e347f036bbcbe0d8bd4b276e4280190`.

## Validation
- `CHROME=/tmp/chromium npm run check -- snowstorm` passed all nine dedicated assertions, including A/B eastward movement 8.83 m off vs 7.00 m on; early recovery, time threshold, final rival, HUD, switch-off, weapons mode, reset.
- Independent reviewer (separate chat, no implementation edits): 8 gameplay-rule scenario groups, 240 switch-off state comparisons with baseline, 80 representative combinations of boundary/collision correction including the final post-collision guard passed. 320×568 Chromium HUD showed `6 left · no heal` without visible button overlap. No P0/P1 identified in modified rules. Reviewer reproduced a tiny post-collision escape before the guard; guard added and independently checked.
- Reviewer verdict: PASS for experimental technical candidate, HOLD for production integration. Not a proof of fun, match balance, or elimination of passive hiding. No phone FPS measurement.

## Next gates
1. Complete targeted browser regressions (`snowstorm fight cost`), then full `npm run check` and review all generated pictures. Any failures are unresolved until measured and repaired.
2. Run a seeded gameplay-agent benchmark (aggressive, evasive, camping, mixed policies) on both flag states; record match durations, time between engagements, health at finish, win rates and stalls. Holdout seeds must stay separate from tuning. Include human tester feedback; automatic wins are not a quality score.
3. Record actual phone Menu → Tests → Speed test with comparable resolution and rough workload. Require low FPS ≥45, no P0/P1, and owner approval per README. Never publish or merge automatically.
4. Only after acceptance consider tactical fort construction, contested powerups and final-duel celebration.
