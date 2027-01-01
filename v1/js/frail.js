// Phones close a page that asks for too much, without a word, and open it again. So every page leaves a note while it is running and
// takes it away when it is left properly. A note that is still there means the last visit ended badly: from then on this page is
// drawn the light way on this phone (no second drawing pass, no physics engine, fewer needles on the trees) for a week.
const PAGE = location.pathname.split('/').pop().replace('.html', '') || 'index',
  NOTE = 'lf-alive-' + PAGE,
  LITE = 'lf-lite-' + PAGE,
  WEEK = 6048e5;
const get = (s, k) => {
    try {
      return JSON.parse(s.getItem(k));
    } catch {
      return null;
    }
  },
  set = (s, k, v) => {
    try {
      v === null ? s.removeItem(k) : s.setItem(k, JSON.stringify(v));
    } catch {}
  };
const was = get(sessionStorage, NOTE);
export const fell = !!was && Date.now() - was < 6e5; // the last visit to this page in this tab ended badly
if (fell) set(localStorage, LITE, Date.now());
export const lite = Date.now() - (get(localStorage, LITE) || 0) < WEEK;
export const tooMuch = () => set(localStorage, LITE, Date.now()); // the graphics chip gave up: be lighter next time
const note = on => set(sessionStorage, NOTE, on ? Date.now() : null);
let t = setInterval(() => document.hidden || note(true), 4000);
note(!document.hidden);
addEventListener('pagehide', () => (clearInterval(t), note(false)));
document.addEventListener('visibilitychange', () => note(!document.hidden)); // one put away in the background may be closed by the phone: no fault of ours
