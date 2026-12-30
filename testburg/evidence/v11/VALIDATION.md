# Validation receipt — V11 candidate

Matched dusk run against preserved V10, 30 December 2026. The V11-off image was byte-identical to the real V10 capture. Camera and character positions, draw calls, triangles, points and pixel ratio match; zero render errors. Timings are CPU software-renderer diagnostics with a frozen animation clock and concurrent tests, **not mobile FPS**.

```json
[
  {
    "name": "dusk",
    "width": 900,
    "height": 640,
    "modes": {
      "off": {
        "info": {
          "frame": 37,
          "calls": 222,
          "triangles": 562390,
          "points": 1400,
          "lines": 0,
          "pr": 1
        },
        "ms": [
          3552.899999999907,
          3448.1999999999534,
          3124.399999999907
        ],
        "glError": 0,
        "camera": [
          -2.0291062255935683,
          2.7530847101758504,
          9.892276945932608
        ],
        "birds": [
          [
            -2.7,
            -0.2
          ],
          [
            -0.7,
            0.3
          ],
          [
            1.35,
            -0.15
          ],
          [
            4.5,
            0.5
          ],
          [
            -3.4,
            3.1
          ],
          [
            2.9,
            0.9
          ]
        ],
        "finish": 0,
        "errors": []
      },
      "on": {
        "info": {
          "frame": 37,
          "calls": 222,
          "triangles": 562390,
          "points": 1400,
          "lines": 0,
          "pr": 1
        },
        "ms": [
          5144.09999999986,
          5024.699999999953,
          4472.699999999953
        ],
        "glError": 0,
        "camera": [
          -2.0291062255935683,
          2.7530847101758504,
          9.892276945932608
        ],
        "birds": [
          [
            -2.7,
            -0.2
          ],
          [
            -0.7,
            0.3
          ],
          [
            1.35,
            -0.15
          ],
          [
            4.5,
            0.5
          ],
          [
            -3.4,
            3.1
          ],
          [
            2.9,
            0.9
          ]
        ],
        "finish": 1,
        "errors": []
      },
      "v10": {
        "info": {
          "frame": 37,
          "calls": 222,
          "triangles": 562390,
          "points": 1400,
          "lines": 0,
          "pr": 1
        },
        "ms": [
          4151,
          4025.0999999998603,
          4467.399999999907
        ],
        "glError": 0,
        "camera": [
          -2.0291062255935683,
          2.7530847101758504,
          9.892276945932608
        ],
        "birds": [
          [
            -2.7,
            -0.2
          ],
          [
            -0.7,
            0.3
          ],
          [
            1.35,
            -0.15
          ],
          [
            4.5,
            0.5
          ],
          [
            -3.4,
            3.1
          ],
          [
            2.9,
            0.9
          ]
        ],
        "finish": 0,
        "errors": []
      }
    },
    "parity": {
      "on": {
        "scene": true,
        "meanPixelDelta": 7.460144675925926
      },
      "v10": {
        "scene": true,
        "meanPixelDelta": 0
      }
    }
  }
]
```

## Local full-suite checkpoint (not a completed run)

The checks below had completed at this checkpoint. The remaining full regression and physical phone test are required before approval.

```
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

> testburg@11.0.0 check
> node build.mjs && node test/check.mjs

Built site/testburg.js, 1387 KB
ok    every part has a state, a group, and a name beside each approval
ok    no part is listed twice
ok    every switch does something, and everything new has a switch
ok    size of the code: 1387 KB, limit 1500
ok    loads without errors
ok    a phone warming up does not fool Find what is slow: off by 0.0%
ok    planted feet never slide: 54467 moments looked at
ok    nobody walks into anything: 0
ok    nobody stands inside anybody: 0 moments
ok    walkers find their way: gave up 0 times a minute, limit 4
ok    penguins do different things: slide, look, chat, fish, sit, dance, warm, throw
ok    ice is more slippery than snow: 4.4 m against 2.4 m
ok    capes and scarves stay outside the body: 0.00% of 99393 points inside, worst 0.0 cm
ok    heavier clothes hang lower in the wind: hem at 8.2 cm against 10.0 cm
ok    at least three reactions for each place and strength, never the same twice running: 27 in all
ok    harder hits move them more: tap 0.15, hit 1.09, big 1.84
ok    chest shots hurt, scarf or no scarf: 24 of 24
ok    getting up never jumps: 0 jumps in 207 recoveries
ok    bodies do not lie inside each other: 0 of 40 tosses, limit 4
ok    feet keep up with a body that is shot: furthest 32 cm in 24 attacks, limit 35
ok    each keeps its color and its own piece, and Reset brings back the usual outfit: 0 lost, 6 of 6 back
ok    no two bodies are alike: 0
ok    clothes swing when they walk and settle when they stop (22 kinds)
ok    all 11 weapons in Weapons testing work to the end, on the range and in town
ok    each of them reaches a penguin in town
ok    a phone at 28 fps is smooth within three seconds: 1 s, then 56 fps
ok    a phone held at 30 keeps its sharp picture: [true,1.5,2]
ok    the sharpness does not keep jumping about: 11 changes in five minutes on a phone at the edge
```

## Portable build smoke test

The offline HTML export loaded in Chromium at a 390 × 760 touch viewport with finish enabled and no console errors. This is a launch check, not a device benchmark.

