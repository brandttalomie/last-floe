# Pen Island — V4 asymmetric level studies
Seven original map concepts and seven ground-floor architectural studies. Source project: brandttalomie/last-floe; original source baseline 12476895005e8e615a81e087571de63f34c7509e. Not implemented or tested in engine. Coordinates in metres, X/Z. Testburg unchanged.

## Design research (principles only)
* Dave Johnston, Low-level 'design' (2006): distinct spaces, cover and elevation; https://www.johnsto.co.uk/blog/low-level-design/
* Xbox Wire, Lockout (2014): short circuits, vertical layers and skill jumps; https://news.xbox.com/en-us/2014/08/29/games-halo-lockout-pax-announcement/amp/
* Activision, Raid guide: varied combat spaces and alternative approaches; https://www.callofduty.com/guides/blackops7/multiplayer-maps/raid
* Halopedia, Guardian: asymmetric compact room/catwalk connections; https://www.halopedia.org/H3%3AGuardian
* Epic, Dev Deep Dive: Map Update: POI capacity, enterable vertical buildings and loot; https://www.fortnite.com/news/dev-deep-dive-map-update
* Magnar Jenssen, Asymmetrical Multiplayer Design: iterative balancing; https://magnarj.net/article_asymmetrical.html
No reference-game floor plans, assets, topology, or distinctive geometry are reproduced.

## Implementation hierarchy
Prototype Lantern Village first, then Harbor and Station. Preserve original game rules and test weapon mechanics; iterate before changing production maps. Snow Brawl uses unequal architecture with side-swapping trials; retain fast engagement pacing. Routes in the plan are design intent, not a continuously validated collision path. The bridges/ramps are proposals, not functioning geometry; verify their endpoints and landing clearances with an actual navmesh. Room lines and stairs in the visual are schematic, not a production interior spec.

## Validation
Static footprint vertex containment, pairwise polygon non-overlap, spawn center containment and building clearance, spawn/hazard conflicts, non-ship building-water intersections checked with validate_v4.py. 45 structures, 66 spawn candidates. No conflicts reported by that approximate checker. This does not validate complete movement routes, wall clearance, water crossings, traversable doors, height, stairs, hitboxes, roof access, pickups or safe spawn sightlines. Ground routes require navmesh checks; upper-floor plans are proposed but not drafted in full.
## Competitive gates (targets, not measured results)
* Compare against current maps using unchanged mechanics, at least 100 side-swapped bot matches per Snow Brawl variant, then human trials.
* Aim for side win rate 45–55% as a starting test band, report confidence intervals and separate bot/human results.
* Compare first-contact and re-engagement times versus baseline; reject excessive downtime.
* Verify every large building has at least two genuinely traversable exits; no room or elevated zone is uncounterable.
* Track route visitation, kills/deaths and pickup concentration; reject persistent unoccupied routes or dominant spawn advantages.
* Keep the fastest route exposed, slower routes safer and elevated routes counterable. Do not infer balance from visual symmetry alone.

## Drawing index

| Map | Top-down design | Building study |
|---|---|---|
| Lantern Village | [Map](drawings/village-asymmetric-v4.png) | [Hillside inn](drawings/village-building-v4.png) |
| Frostbite Harbor | [Map](drawings/harbor-asymmetric-v4.png) | [Cold store](drawings/harbor-building-v4.png) |
| Whiteout Station | [Map](drawings/station-asymmetric-v4.png) | [Research complex](drawings/station-building-v4.png) |
| Crash Valley | [Map](drawings/valley-asymmetric-v4.png) | [Ranger lodge](drawings/valley-building-v4.png) |
| Glacier Bay | [Map](drawings/bay-asymmetric-v4.png) | [Ice lodge](drawings/bay-building-v4.png) |
| Hockey Night | [Map](drawings/rink-asymmetric-v4.png) | [Clubhouse](drawings/rink-building-v4.png) |
| Shipwreck | [Map](drawings/ship-asymmetric-v4.png) | [Wrecked hull](drawings/ship-building-v4.png) |

## Reproduce or modify
From this directory, using Python with numpy, matplotlib and Pillow:
```
python work/world_v4.py
python work/validate_v4.py
python work/render_v4.py
```
The renderer writes individual drawings and combined sheets to `drawings/`. The checked-in individual drawings are the original design review images. These scripts are standalone design tools; they do not update or publish game geometry. Independent review and engine playtesting are pending.
