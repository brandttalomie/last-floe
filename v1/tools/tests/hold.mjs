// The shared trigger: what a tap, a hold and a perfect one do, in the rules of Snowbrawl.  node --experimental-default-type=module tools/tests/hold.mjs
import { HOLD, strength, load } from '../../js/hold.js';
import * as S from '../../js/brawl-sim.js';
let bad = 0;
const ok = (m, c, x = '') => (c || bad++, console.log(c ? 'ok  ' : 'FAIL', m, x));
ok('a tap is plain', strength(0).c === 0 && load(0.1).dmg === 1 && load(0).loose === 1 && load(0).v === 1);
ok('a hold grows', strength(0.3).c > 0 && strength(0.5).c > strength(0.3).c && strength(1.5).c === 1);
ok('the gold is best', strength(0.7).best && !strength(0.9).best && load(0.7).dmg > load(1.5).dmg);
ok('Snowbrawl counts the same seconds', S.TUNE.tap === HOLD.tap && S.TUNE.charge === HOLD.full && S.TUNE.win[1] === HOLD.win[1]);
for (const [k, W] of Object.entries(S.WEAPONS)) ok(`${k}: ${W.auto ? 'pours' : 'winds up'}`, S.winds({ gun: k }) === !W.auto);
ok('bots do not wind weapons up', !S.winds({ gun: 'sniper', bot: true }));
process.exit(bad ? 1 : 0);
