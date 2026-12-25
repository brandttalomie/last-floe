// Labs games are for the owner, for testers it has been switched on for, and for friends with an invite link.
// Everybody else lands on the front page. Who is who: js/access.js. Like that file, this decides what is shown, no more.
(() => {
  const k = document.currentScript.dataset.lab,
    get = n => { try { return localStorage.getItem(n) || ''; } catch { return ''; } };
  let guest = new URLSearchParams(location.search).get('guest') === k;
  try {
    if (guest) sessionStorage.setItem('lf-guest', k);
    guest ||= sessionStorage.getItem('lf-guest') === k;
  } catch {}
  let on = false;
  if (get('lf-as') !== 'player') {
    if (get('lf-admin')) on = true;
    else if (get('lf-tester')) try { on = JSON.parse(get('lf-labs')).L.includes(k); } catch {}
  }
  if (!on && !guest) { document.documentElement.style.display = 'none'; location.replace('./'); }
})();
