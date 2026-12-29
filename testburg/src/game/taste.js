// Which kind of jokes this phone gets. Ultra violence brings the dirty ones, unless this phone has been told to keep it clean.
const get = k => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  put = (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {}
  };
export const taste = { dirty: false, clean: get('lf-clean') === '1' };
export const setTaste = violence => (taste.dirty = !!violence && !taste.clean);
export function keepClean(on) {
  taste.clean = !!on;
  if (on) taste.dirty = false;
  put('lf-clean', on ? '1' : '0');
}
export { get, put };
