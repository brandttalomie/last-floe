// Runs inside the page. The report, the verdicts and the speed test
export const TOOLS = async () => {
  const T = testburg,
    bad = [],
    $ = i => document.getElementById(i),
    is = (ok, s) => ok || bad.push(s);
  // a report, then everything changed, then the report opened again
  T.reset();
  T.set('sway', false);
  T.weather('blizzard');
  T.hour('night');
  T.orbit.az = 1.2;
  T.orbit.d = 7;
  $('guns').querySelector('[value=bazooka]').click();
  $('bNote').click();
  const said = $('resT').textContent;
  is(!$('note').hidden && /Version \d+, night, blizzard/.test(said) && /Switched off: sway/.test(said), 'the report leaves something out');
  const code = /#s=([\w-]+)/.exec(said)?.[1],
    was = JSON.stringify(T.setting());
  $('resX').click();
  T.set('sway', true);
  T.weather('clear');
  T.hour('day');
  T.orbit.az = 0;
  T.orbit.d = 11;
  $('guns').querySelector('[value=rifle]').click();
  is(code && T.restore(code) && JSON.stringify(T.setting()) === was, 'the code does not open the same town');
  is(T.restore('nonsense!') === false, 'a broken code is not refused');
  // verdicts: marked, counted, listed, and taken back
  const n = () => +($('bMenu').querySelector('b')?.textContent.match(/\d+/) || 0),
    n0 = n(),
    b = document.querySelector('.say button[name=sway][value=good]');
  b.click();
  is(n() === n0 - 1 && T.said.sway === 'good', 'a verdict is not counted');
  $('bSaid').click();
  is(/Good: .*Clothes that move/.test($('resT').textContent), 'a verdict is not listed');
  b.click();
  is(n() === n0 && !T.said.sway, 'a verdict cannot be taken back');
  // what the speed test says about made-up numbers: version 10 as it was measured, and a pass
  const o = (a, b) => [{ n: 'Everything on', fps: 60, low: 54 }, { n: 'Blizzard', fps: 60, low: a }, { n: 'Rough', fps: 55, low: b }];
  is(/^Below 45 at times: rough/.test(T.verdict(o(52, 30))), 'a dip is called a pass');
  is(/^Pass. It never dropped below 47/.test(T.verdict(o(50, 47))), 'a pass is called a dip');
  // the speed test itself, hurried: afterwards everything is as it was
  T.set('sway', true);
  T.weather('snow');
  T.hour('alpen');
  const s0 = T.setting();
  await T.speed(0.001);
  const s1 = T.setting();
  for (const k of ['h', 'w', 'g', 'm', 'a']) is(s0[k] === s1[k], 'the speed test changes ' + k);
  is(s0.f.join() === s1.f.join(), 'the speed test changes the switches');
  T.weather('clear');
  T.hour('dusk');
  T.reset();
  $('resX').click();
  return bad;
};
