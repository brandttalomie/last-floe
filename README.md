# Pen Island

A penguin game for 2 to 6 phones. Take turns knocking everyone else off the ice.

- Maps, player colors and rules: `js/config.js`
- Physics: `js/sim.js`
- Phone-to-phone connections: `js/link.js` (uses MQTT.js, MIT license)

Phones exchange game moves through free public message relays, so don't put anything private in your name.

## Snowbrawl
A 3v3 snowball fight on its own page, `brawl.html`. Add a room code after `#` to join friends.
- Rules, maps and bots: `js/brawl-sim.js`
- Playing together: `js/brawl-net.js` (each phone runs its own penguin, the host runs the bots)
- Picture, controls and rooms: `js/brawl.js`, with props in `js/brawl-kit.js` and sounds in `js/brawl-sound.js`
- Build with `sh tools/build-brawl.sh N`. Tests: `tools/tests/brawl.mjs` and `tools/tests/brawl-net.mjs`

## Penguin Party
Eight mini games in one room game. Rules and schedules: `js/minis.js`. The games: `js/party.js`. Props: `js/props.js`. Test: `tools/tests/minis.mjs`.

## Ultra violence
`js/deaths.js` holds the deaths every game shares (torn in half, blown up, icicle, orca, squid and so on). To add one, write it in `fateTick` and put its name in `FATES`. The match itself decides who gets which, so every phone and the replay agree.

## Picking a game
The room screen and its sheet are built from `PICK` in `js/config.js`: each game's modes are just named settings. Snowbrawl and Colony Crew are separate pages, and the whole room moves there and back with the same code.

## Building
The page loads `app.js`, bundled from `js/`. After changing anything in `js/`, run `sh tools/build.sh N` with a higher number, then publish.
