# Snowstorm checkpoint verification receipt

Baseline `3d91fd14703b687d05907157004baab9fd5b4b1d`; exact candidate commit `016272ddc0e1641963674a84f4aa99378b245867`, tree `d3fb7f3ded4eb47750f0da72171cd4e67ceefa06`. Main readback unchanged. The excerpts below are a checkpoint: the dedicated Snowstorm test exited 0; the longer targeted fight/cost commands had not completed at receipt time. Current-bundle nine Snowstorm assertions, eighteen fight assertions and first portrait control check passed. No failure lines observed in these excerpts. Neither full suite nor real-phone performance claimed. The candidate's simulation runs consumed a different RNG sequence than the baseline, so durations and wins are descriptive only. Independent technical review passed with merge held; details in OPERATION-SNOWSTORM-01.md.

## baseline-chrome.log

```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

> testburg@30.0.0 check
> node build.mjs && node test/check.mjs fight cost

Built site/testburg.js, 1499 KB
ok    every part has a state, a group, and a name beside each approval
ok    no part is listed twice
ok    every switch does something, and everything new has a switch
ok    size of the code: 1499 KB, limit 1500
ok    loads without errors
ok    no two controls share a name
ok    a phone warming up does not fool Find what is slow: off by 0.0%
ok    snowball fight: always ends: place 1 in 47 s, place 1 in 37 s, place 1 in 43 s, place 1 in 36 s
ok    snowball fight: nobody starts before Go
ok    snowball fight: nobody gets lost
ok    snowball fight: whoever is out stays out
ok    snowball fight: they do not all go for you at once: 2 at most, of 6
ok    snowball fight: they slide out of the way too: 307 times
ok    snowball fight: everybody has what they fight with
ok    snowball fight: you go down at nothing left, and are asked to go again: 20,true,true
ok    snowball fight: afterwards the town is as it was
ok    weapons battle: always ends: place 1 in 30 s, place 1 in 26 s, place 1 in 25 s, place 1 in 22 s
ok    weapons battle: nobody starts before Go
ok    weapons battle: nobody gets lost
ok    weapons battle: whoever is out stays out
ok    weapons battle: they do not all go for you at once: 1 at most, of 6
ok    weapons battle: they slide out of the way too: 69 times
ok    weapons battle: everybody has what they fight with
ok    weapons battle: you go down at nothing left, and are asked to go again: 20,true,true
ok    weapons battle: afterwards the town is as it was
ok    fighting, 390 x 760
ok    fighting, 320 x 568
```

## candidate-final.log

```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

> testburg@31.0.0 check
> node build.mjs && node test/check.mjs snowstorm fight cost

Built site/testburg.js, 1500 KB
ok    every part has a state, a group, and a name beside each approval
ok    no part is listed twice
ok    every switch does something, and everything new has a switch
ok    size of the code: 1500 KB, limit 1500
ok    loads without errors
ok    no two controls share a name
ok    a phone warming up does not fool Find what is slow: off by 0.0%
ok    snowstorm: early recovery still works
ok    snowstorm: recovery continues before 45 seconds
ok    snowstorm: recovery stops at the time limit
ok    snowstorm: final rival stops recovery early
ok    snowstorm: HUD explains no recovery
ok    snowstorm: switch off preserves recovery
ok    snowstorm: weapons battle is unchanged
ok    snowstorm: replay resets pressure and result timer
ok    snowstorm: eastern retreat is bounded: 8.83 m off, 7.00 m on
ok    snowball fight: always ends: place 1 in 45 s, place 1 in 50 s, place 4 in 29 s, place 1 in 43 s
ok    snowball fight: nobody starts before Go
ok    snowball fight: nobody gets lost
ok    snowball fight: whoever is out stays out
ok    snowball fight: they do not all go for you at once: 2 at most, of 6
ok    snowball fight: they slide out of the way too: 162 times
ok    snowball fight: everybody has what they fight with
ok    snowball fight: you go down at nothing left, and are asked to go again: 20,true,true
ok    snowball fight: afterwards the town is as it was
ok    weapons battle: always ends: place 1 in 20 s, place 1 in 21 s, place 1 in 23 s, place 1 in 26 s
ok    weapons battle: nobody starts before Go
ok    weapons battle: nobody gets lost
ok    weapons battle: whoever is out stays out
ok    weapons battle: they do not all go for you at once: 2 at most, of 6
ok    weapons battle: they slide out of the way too: 85 times
ok    weapons battle: everybody has what they fight with
ok    weapons battle: you go down at nothing left, and are asked to go again: 20,true,true
ok    weapons battle: afterwards the town is as it was
ok    fighting, 390 x 760
```

## candidate-snowstorm.log

```text
npm warn Unknown env config "http-proxy". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.

> testburg@31.0.0 check
> node build.mjs && node test/check.mjs snowstorm

Built site/testburg.js, 1500 KB
ok    every part has a state, a group, and a name beside each approval
ok    no part is listed twice
ok    every switch does something, and everything new has a switch
ok    size of the code: 1500 KB, limit 1500
ok    loads without errors
ok    no two controls share a name
ok    a phone warming up does not fool Find what is slow: off by 0.0%
ok    snowstorm: early recovery still works
ok    snowstorm: recovery continues before 45 seconds
ok    snowstorm: recovery stops at the time limit
ok    snowstorm: final rival stops recovery early
ok    snowstorm: HUD explains no recovery
ok    snowstorm: switch off preserves recovery
ok    snowstorm: weapons battle is unchanged
ok    snowstorm: replay resets pressure and result timer
ok    snowstorm: eastern retreat is bounded: 8.83 m off, 7.00 m on

Time: snowstorm 1 s
Only part of the checks. Run npm run check before a version goes in

All good
```
