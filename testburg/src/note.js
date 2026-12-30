// What you were doing, what went wrong, and what you think of each part: kept here so that a report writes itself.
const store = {
  get(k, or) {
    try {
      return JSON.parse(localStorage.getItem('testburg-' + k)) ?? or;
    } catch {
      return or;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('testburg-' + k, JSON.stringify(v));
    } catch {}
  },
};
export { store };
// the last few things done, newest last
export const steps = [];
export const did = s => {
  if (steps.at(-1) === s) return;
  steps.push(s);
  if (steps.length > 6) steps.shift();
};
// anything that broke by itself
export const faults = [];
export let onFault = { f: null };
const fault = m => {
  m = String(m).slice(0, 160);
  if (faults.includes(m) || faults.length > 4) return;
  faults.push(m);
  onFault.f?.();
};
addEventListener('error', e => e.message && fault(e.message + (e.lineno ? ` (${e.lineno}:${e.colno})` : '')));
addEventListener('unhandledrejection', e => fault(e.reason?.message || e.reason));
// ---- verdicts: good, work or drop, for each new part and each experimental weapon
export const said = store.get('said', {});
export const judge = (k, v) => {
  if (said[k] === v) delete said[k];
  else said[k] = v;
  store.set('said', said);
  return said[k];
};
// The whole setting in one short code, so a report can be opened again exactly as it was: add #s= and the code after the link
export const pack = o => btoa(JSON.stringify(o)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const unpack = s => {
  try {
    return JSON.parse(atob(s.replace(/-/g, '+').replace(/_/g, '/')));
  } catch {
    return null;
  }
};
