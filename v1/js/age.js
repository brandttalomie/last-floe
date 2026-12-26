// Ultra violence is for 17 and over. Each phone is asked once, whether it is the host switching it on or a friend walking into a room that has it.
import { get, put } from './taste.js';
export const grown = () => get('lf-17') === '1';
let up = null;
export function askAge(yes, no, noText = 'Keep it off') {
  if (grown()) return void yes?.();
  if (up) return;
  const w = (up = document.createElement('section')),
    q = document.createElement('div'),
    h = document.createElement('h2'),
    p = document.createElement('p'),
    b = (t, s, f) => {
      const e = document.createElement('button');
      e.textContent = t;
      e.style.cssText = 'width:100%;min-height:52px;font-size:17px;' + s;
      e.onclick = () => {
        w.remove();
        up = null;
        f?.();
      };
      return e;
    };
  w.id = 'age';
  w.setAttribute('role', 'dialog');
  w.setAttribute('aria-modal', 'true');
  w.setAttribute('aria-label', 'Ultra violence is for 17 and over');
  w.style.cssText = 'position:fixed;inset:0;z-index:60;background:rgba(3,20,30,.82);display:grid;place-content:center;grid-template-columns:minmax(0,380px);padding:16px;pointer-events:auto';
  q.style.cssText = 'background:#eff6f7;color:#0b2b3c;border-radius:20px;padding:20px;display:grid;gap:12px';
  h.style.cssText = 'margin:0;font:400 28px/1.05 Bagel,sans-serif';
  p.style.cssText = 'margin:0;font-size:16px;line-height:1.4';
  h.textContent = 'Are you 17 or older?';
  p.textContent = 'Ultra violence has cartoon blood, weapons and rude jokes. It is for 17 and over.';
  q.append(
    h,
    p,
    b('Yes, I’m 17 or older', 'background:#ffc51f;box-shadow:0 5px 0 #c98c00;', () => {
      put('lf-17', '1');
      yes?.();
    }),
    b(noText, '', no),
  );
  w.append(q);
  document.body.append(w);
}
