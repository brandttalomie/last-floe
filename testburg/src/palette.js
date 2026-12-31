// The colors of everything that flies about. One list, so a puff of snow is the same white whoever kicked it up.
import * as T from 'three';
export const SMOKE = ['#dfe6ec', '#aab4bd', '#5b636b'].map(c => new T.Color(c)),
  HOT = ['#fff0a8', '#ffb52b', '#ff7a1c', '#e8411c'].map(c => new T.Color(c)),
  RED = ['#d0121b', '#a50d16', '#e8303a'].map(c => new T.Color(c)),
  ICY = ['#eaf6ff', '#cfe9fb', '#ffffff'].map(c => new T.Color(c)),
  PARTY = ['#ff5fa8', '#ffd83d', '#3fc7f0', '#5fd36a', '#b25be8', '#ff8a2f'].map(c => new T.Color(c)),
  DOWN = ['#ffffff', '#23303d', '#e9eef2'].map(c => new T.Color(c));
// which shape each of these is drawn as
[SMOKE, HOT, DOWN, RED].forEach((L, i) => L.forEach(c => (c.kind = i + 1)));
