// Keeps the picture moving. A phone that cannot keep up gets fewer pixels, all in one step, and gets them back when it can.
// It also notices a phone that is held at 30 pictures a second (Low Power Mode does that): there, fewer pixels do not help.
const { min, max, sqrt, round } = Math;
const KEY = 'testburg-sharp';
export class Pace {
  constructor(top) {
    this.top = top;
    this.low = min(1, top);
    this.at = top;
    this.opening = []; // the first seconds after loading, one number each half second
    this.held = false;
    this.good = this.bad = 0;
    this.skip = 1; // the half second after a change says nothing
    this.wait = 8;
    this.try = null;
    try {
      const v = +localStorage.getItem(KEY);
      if (v >= this.low && v <= top) this.at = v;
    } catch {}
  }
  go(v, why) {
    v = max(this.low, min(this.top, round(v * 20) / 20));
    if (v === this.at) return false;
    this.at = v;
    this.skip = 1;
    this.good = this.bad = 0;
    this.why = why;
    try {
      localStorage.setItem(KEY, v);
    } catch {}
    return true;
  }
  // every half second: how many pictures a second. True when the sharpness has changed
  tick(fps) {
    if (this.opening.length < 16) this.opening.push(round(fps));
    if (this.skip-- > 0) return false;
    this.skip = 0;
    if (this.held) {
      if (fps > 36) this.held = false;
      return false;
    }
    const T = this.try;
    if (T) {
      // did the last change do what it was for?
      this.try = null;
      if (T.down && T.fps > 24 && T.fps < 33 && fps < T.fps * 1.06 && fps < 33 && T.from / this.at > 1.12) {
        this.held = true;
        return this.go(T.from, 'held');
      }
      if (!T.down && fps < 55) {
        this.wait = min(240, this.wait * 3); // it was fine as it was: leave it longer next time
        return this.go(T.from, 'back');
      }
    }
    if (fps < 53) {
      this.good = 0;
      // very slow is acted on at once, a little slow has to last a second
      if (++this.bad < (fps < 42 ? 1 : 2)) return false;
      const from = this.at;
      if (!this.go(from * max(0.7, sqrt(fps / 60)), 'down')) return false;
      this.try = { down: true, from, fps };
      return true;
    }
    this.bad = 0;
    if (fps > 58 && this.at < this.top && ++this.good >= this.wait) {
      const from = this.at;
      if (!this.go(from + 0.1, 'up')) return false;
      this.try = { from, fps };
      return true;
    }
    return false;
  }
}
