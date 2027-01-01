// A knockout as a short video to send to friends. The replay is filmed off the screen while it plays, with the names and the
// logo drawn on, and stays on this phone until somebody shares it. Browsers that can't film just never show the button.
let c, // what is filmed: a smaller copy of the picture
  x,
  now = null, // the one being filmed: { kind, rank, text, at, end, parts, dead, rec }
  best = null, // the one to share: { file, text, rank }
  tell = () => {};
// H.264 first, which every phone plays. Plain 'video/mp4' comes last: some browsers put a newer picture format in it.
const TYPES = [
    'video/mp4;codecs=avc1.42E01F,mp4a.40.2',
    'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
    'video/mp4;codecs=avc1.42E01F,opus',
    'video/webm;codecs=vp9,opus',
    'video/webm',
    'video/mp4',
  ],
  CARD = 1.3, // seconds the last picture stays up with the logo
  LONG = 11,
  // Where to play, written on the film itself: a film that is passed on leaves its message, and the link in it, behind.
  // Never the room: a stranger who sees the film should get the game, not walk into somebody's match.
  HOME = (location.host + location.pathname).replace(/^www\.|(index|brawl)\.html$|\/+$/g, '').replace(/\/+$/, ''),
  type = () => (window.MediaRecorder && HTMLCanvasElement.prototype.captureStream ? TYPES.find(t => MediaRecorder.isTypeSupported(t)) : ''),
  T = () => performance.now() / 1000;
export const onReady = f => (tell = f);
export const ready = () => !!best;
export const filming = () => !!now;
// Your own knockouts first, then being knocked out, then everybody else's. The newest of the best kind is kept.
export const wants = rank => !now && (!best || rank >= best.rank);
export function reset() {
  drop();
  best = null;
  tell();
}
function drop() {
  if (!now) return;
  now.dead = true;
  close(now);
}
function close(n) {
  if (now === n) now = null;
  try {
    n.deaf?.();
  } catch {}
  try {
    n.rec && n.rec.state !== 'inactive' && n.rec.stop();
  } catch {}
}
// hear(node) plugs the game's sound into the film and gives back how to unplug it
export function start({ rank, text, ac, hear }) {
  const kind = type();
  if (!kind || !wants(rank)) return;
  const tall = innerHeight >= innerWidth;
  c ||= document.createElement('canvas');
  c.width = tall ? 540 : 960;
  c.height = tall ? 960 : 540;
  x = c.getContext('2d', { alpha: false });
  now = { kind, rank, text, ac, hear, at: T(), end: 0, parts: [], dead: false };
}
// Filming starts once there is a picture, because the first one is what a message shows before the film is played.
function roll(n) {
  try {
    const film = c.captureStream(30);
    if (n.ac?.state === 'running') {
      const d = n.ac.createMediaStreamDestination();
      n.deaf = n.hear(d);
      film.addTrack(d.stream.getAudioTracks()[0]);
    }
    n.rec = new MediaRecorder(film, { mimeType: n.kind, videoBitsPerSecond: 3.5e6 });
    n.rec.ondataavailable = e => e.data.size && n.parts.push(e.data);
    n.rec.onerror = () => {
      n.dead = true;
      close(n);
    };
    n.rec.onstop = () => {
      film.getTracks().forEach(t => t.stop());
      if (now === n) now = null;
      if (n.dead || !n.parts.length) return;
      const t = n.kind.split(';')[0];
      best = { rank: n.rank, text: n.text, file: new File(n.parts, 'pen-island-knockout.' + t.split('/')[1], { type: t }) };
      tell();
    };
    n.rec.start();
  } catch {
    n.dead = true;
    close(n);
  }
}
// The replay is over. One that was skipped straight away isn't worth sending.
export function stop() {
  if (!now || now.end) return;
  if (T() - now.at < 1.5) return drop();
  now.end = T();
}
const fit = (s, size, wide) => {
  do x.font = `${size}px Bagel, sans-serif`;
  while (x.measureText(s).width > wide && --size > 14);
};
function words(s, y, size, fill) {
  fit(s, size, c.width * 0.9);
  x.lineWidth = size * 0.26;
  x.strokeStyle = '#0b2b3c';
  x.fillStyle = fill;
  x.strokeText(s, c.width / 2, y);
  x.fillText(s, c.width / 2, y);
}
// Call right after the game has drawn, or the picture is gone.
export function frame(from) {
  const n = now;
  if (!n) return;
  if (!n.end && T() - n.at > LONG) n.end = T();
  if (n.end && T() - n.end > CARD) return close(n);
  const W = c.width,
    H = c.height;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.lineJoin = 'round';
  if (!n.end) {
    const k = Math.max(W / from.width, H / from.height),
      w = from.width * k,
      h = from.height * k;
    x.drawImage(from, (W - w) / 2, (H - h) / 2, w, h);
    words('Pen Island', H * 0.075, 44, '#fff');
    words(HOME, H * 0.075 + 38, 24, '#fff');
    words(n.text, H * 0.88, 40, '#ffc51f');
    if (!n.rec) roll(n);
    return;
  }
  if (!n.card) {
    n.card = true;
    x.fillStyle = 'rgba(11,43,60,.62)';
    x.fillRect(0, 0, W, H);
    words('Pen Island', H * 0.42, 88, '#fff');
    words('Your turn on the ice', H * 0.42 + 84, 36, '#ffc51f');
    words('Play free at', H * 0.42 + 160, 28, '#fff');
    words(HOME, H * 0.42 + 200, 34, '#fff');
  }
  // a film only gets a new picture when something is drawn
  x.fillStyle = Math.floor(T() * 30) % 2 ? '#0b2b3c' : '#0c2c3d';
  x.fillRect(0, 0, 2, 2);
}
document.addEventListener('visibilitychange', () => document.hidden && drop());
// The phone's own share sheet. Where that takes no videos, the file is saved and the link copied instead.
export async function share(link) {
  if (!best) return '';
  const text = `${best.text} in Pen Island. Your turn: ${link}`,
    files = [best.file];
  try {
    if (navigator.canShare?.({ files })) {
      await navigator.share({ files, text });
      return '';
    }
  } catch (e) {
    if (e?.name === 'AbortError') return '';
  }
  const a = document.createElement('a'),
    u = URL.createObjectURL(best.file);
  a.href = u;
  a.download = best.file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 60000);
  try {
    await navigator.clipboard.writeText(text);
    return 'Saved. Link copied';
  } catch {
    return 'Saved';
  }
}
export const peek = () => best; // for the tests
