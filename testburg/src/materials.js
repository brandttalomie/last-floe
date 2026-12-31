// One rulebook for hits. What a thing is made of decides how it takes a blow, how it sounds, what flies off it and what mark is
// left, whichever weapon it was. A weapon only says how hard it hits (force) and in which way (by).
//   take:  how much of each kind of blow gets through. pierce: bullets and harpoons. blunt: snowballs, contraptions and the
//          mackerel. blast: rockets and gas tanks. heat: the flamer
//   tough: how much force one thing of it stands, unless the thing itself says otherwise
import { mats } from './town.js';
export const STUFF = {
  wood: { tough: 160, take: { pierce: 1, blunt: 1, blast: 1.6, heat: 0.35 } },
  tree: { tough: 170, take: { pierce: 0.8, blunt: 0.7, blast: 1.6, heat: 0.6 } },
  metal: { tough: 90, take: { pierce: 0.8, blunt: 0.35, blast: 1.6, heat: 0.9 } },
  ice: { tough: 220, take: { pierce: 0.8, blunt: 1.1, blast: 1.6, heat: 1 }, melts: true },
  snow: { tough: 110, take: { pierce: 0.6, blunt: 1.5, blast: 2, heat: 1.2 }, melts: true },
  glass: { tough: 20, take: { pierce: 1, blunt: 1, blast: 3, heat: 0.4 } },
  ball: { tough: 8, take: { pierce: 1, blunt: 0, blast: 0, heat: 1 } }, // a beach ball: a bullet pops it, anything soft only sends it off
  rock: { tough: Infinity, take: { pierce: 0, blunt: 0, blast: 0, heat: 0 } },
};
export const share = (mat, tough, { force, by }) => (force * STUFF[mat].take[by]) / tough;
// a light thing jumps when it is hit, a heavy one barely stirs. kg are the weights in the impacts plan. What Jolt moves (heavy.js) is thrown for real and does not need this
export const stir = kg => Math.max(0.35, Math.min(1.8, Math.sqrt(25 / kg)));
const NAME = new Map(Object.entries({ wood: 'wood', plain: 'wood', indoor: 'wood', metal: 'metal', rock: 'rock', ice: 'ice', tree: 'tree', snow: 'snow', pack: 'snow', iron: 'metal', log: 'wood', roof: 'wood', floor: 'wood', drift: 'snow', icicle: 'ice', pane: 'glass' }).map(([k, v]) => [mats[k], v]));
// what somebody would say it is, looking at the spot that was hit: a roof is wood underneath and snow on top
export const madeOf = (m, up, capped) => (capped && up > 0.6 && m.defines?.SNOWCAP ? 'snow' : NAME.get(m) || 'wood');
export const hard = mat => !!STUFF[mat];
