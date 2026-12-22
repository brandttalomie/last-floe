# Pen Island

A penguin game for 2 to 6 phones. Take turns knocking everyone else off the ice.

- Maps, player colors and rules: `js/config.js`
- Physics: `js/sim.js`
- Phone-to-phone connections: `js/link.js` (uses MQTT.js, MIT license)

Phones exchange game moves through free public message relays, so don't put anything private in your name.

## Building
The page loads `app.js`, bundled from `js/`. After changing anything in `js/`, run `sh tools/build.sh N` with a higher number, then publish.
