// The way back to Pen Island, and who may come in. Only where Pen Island is next door (the website): a copy of this page on its
// own, such as a preview, has no door and no way back.
// Same rule as ../../v1/gate.js: the owner, and testers Testburg is switched on for (dashboard, Testers). Like that file, it
// decides what is shown, no more: everything here is public.
(() => {
  if (!/\/testburg\/site\/[^/]*$/.test(location.pathname)) return;
  const pen = new URL('../../v1/', location.href).href,
    get = n => {
      try {
        return localStorage.getItem(n) || '';
      } catch {
        return '';
      }
    },
    may = () => {
      if (get('lf-as') === 'player') return false;
      if (get('lf-admin')) return true;
      if (!get('lf-tester')) return false;
      try {
        return JSON.parse(get('lf-labs')).L.includes('testburg');
      } catch {
        return false;
      }
    },
    check = () => {
      if (may()) return true;
      document.documentElement.style.display = 'none';
      window.top.location.replace(pen);
      return false;
    };
  if (!check()) return;
  addEventListener('pageshow', e => e.persisted && check()); // back to a page the phone had kept, after signing out
  addEventListener('DOMContentLoaded', () => {
    for (const b of document.querySelectorAll('[data-pen]')) {
      b.hidden = false;
      b.addEventListener('click', () => (location.href = pen));
    }
  });
})();
