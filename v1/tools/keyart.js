// The pictures on the loading screen, taken inside the game: the place, and the squad cut out of it. Run by tools/keyart.sh
import * as T from 'three';
import { jobs } from '../js/assets.js';
import { scene, deck, cam, view, frame, buildFloe, setSky, setGraphics, renderer } from '../js/world.js';
import { Penguin } from '../js/penguin.js';
import { bigBall } from '../js/opening.js';
import { quality } from '../js/batch.js';
import { falling, place } from '../js/air.js';
window.__shoot = async (w, h) => {
  await Promise.all(jobs);
  setGraphics('sharp');
  buildFloe(0, 6.6, 6.6);
  setSky('dusk');
  view.mode = 'home';
  frame(1, 0);
  // what is there before the squad turns up is the place
  window.__place = new Set();
  window.__n0 = new Map();
  scene.traverse(o => (window.__place.add(o), o.isInstancedMesh && o.count && window.__n0.set(o, o.count)));
  const key = new T.DirectionalLight('#ffd9a0', 2.6);
  key.position.set(-5, 5, 9);
  scene.add(key);
  const crew = [
      [{ h: 'beanie', p: 'solid', f: 0 }, 0, 0.05, 3.0, 0.12, 'angry'],
      [{ h: 'viking', p: 'race', x: 'cape', f: 0 }, 1, -0.98, 1.9, 0.42, 'smug'],
      [{ h: 'trapper', p: 'solid', x: 'jet', e: 'goggles', f: 0 }, 3, 1.12, 1.9, -0.4, 'smug'],
      [{ h: 'crown', p: 'solid', e: 'shades', f: 0 }, 4, -0.62, 0.5, 0.2, 'smug', 1.5],
    ].map(([l, c, x, z, yaw, mind, y = 0]) => Object.assign(new Penguin(c, l), { x, y, z, yaw, mindT: 1e9, mind })),
    ball = bigBall();
  deck.add(ball);
  await new Promise(r => setTimeout(r, 300));
  await Promise.all(jobs); // feathers are fetched when the first penguin is made
  const tall = w < h;
  view.track = tall
    ? { p: [0.5, 0.3, 7.7], l: [0.06, 1.52, 2], w: 1, fov: 44, roll: -0.07, focus: 5.0, blur: 0.005 }
    : { p: [-0.5, 0.35, 8.6], l: [-0.95, 1.22, 2], w: 1, fov: 30, roll: -0.05, focus: 5.9, blur: 0.005 };
  let t = 4;
  const run = (n, dt = 1 / 30) => {
    for (let i = 0; i < n; i++) {
      t += dt;
      if (!crew[0].gone) crew.forEach((k, i) => {
        k.hy = 0;
        k.look = [0.5, 9];
        k.pose(t, dt, 0, 0);
        const p = k.p;
        if (i !== 1) p.eye.scale.y = i ? 1 : 0.84;
        else p.eye.scale.y = 0.6;
        if (!i) {
          p.fl[1].rotation.z = 2.3;
          p.fl[1].rotation.x = 0.15;
          p.fl[0].rotation.z = -0.8;
          p.tilt.rotation.x += 0.1;
          p.head.rotation.x = -0.05;
          ball.position.set(k.x + 0.55, 1.32, k.z + 0.12);
          ball.scale.setScalar(0.3);
        } else if (i === 3) (p.fl[0].rotation.z = -2.2), (p.fl[1].rotation.z = 2.2), (p.tilt.rotation.z = 0.24), (p.tilt.rotation.x = -0.12);
        else p.fl[i === 1 ? 0 : 1].rotation.z = i === 1 ? -0.9 : 0.9;
      });
      frame(t, dt);
    }
  };
  run(40);
  const grab = () => {
    frame(t, 0);
    const c = document.createElement('canvas');
    c.width = renderer.domElement.width;
    c.height = renderer.domElement.height;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(renderer.domElement, 0, 0);
    return [c, g, g.getImageData(0, 0, c.width, c.height)];
  };
  // the squad alone, over black and over white: what differs is what can be seen through. Then the place without anybody
  const inst = [];
  scene.traverse(o => o.isInstancedMesh && inst.push(o));
  const own = new Set([ball]);
  crew.forEach(k => k.p.g.traverse(o => own.add(o)));
  const n0 = window.__n0,
    off = [];
  scene.traverse(o => {
    if (!o.visible || own.has(o) || o.isLight || !(o.isMesh || o.isPoints || o.isSprite || o.isLine)) return;
    if (o.isInstancedMesh ? n0.get(o) === undefined : !window.__place.has(o)) return;
    off.push(o);
  });
  off.forEach(o => (o.visible = false));
  quality.mirror = false;
  const sky = place.sky;
  place.sky = false;
  const over = c => ((scene.background = new T.Color(c)), run(1, 0), grab());
  const A = over('#000'),
    B = over('#fff');
  crew.forEach(k => k.dispose());
  crew[0].gone = true;
  deck.remove(ball);
  const A0 = over('#000'),
    B0 = over0('#fff');
  function over0(c) {
    return over(c);
  }
  const a = A[2].data,
    b = B[2].data,
    a0 = A0[2].data,
    b0 = B0[2].data,
    out = A[1].createImageData(A[0].width, A[0].height),
    o = out.data;
  for (let i = 0; i < a.length; i += 4) {
    let al = 1 - (b[i + 1] - a[i + 1]) / Math.max(1, b0[i + 1] - a0[i + 1]);
    al = al < 0.05 ? 0 : al > 0.93 ? 1 : al;
    for (let q = 0; q < 3; q++) o[i + q] = al ? Math.min(255, a[i + q] / al) : 0;
    o[i + 3] = al * 255;
  }
  A[1].putImageData(out, 0, 0);
  scene.background = null;
  place.sky = sky;
  off.forEach(o => (o.visible = true));
  quality.mirror = true;
  falling.forEach(o => (o.visible = false));
  const bg = over1();
  function over1() {
    frame(t, 0);
    falling.forEach(o => (o.visible = false));
    return grab()[0];
  }
  return { bg: bg.toDataURL('image/png'), crew: A[0].toDataURL('image/png') };
};
window.__ready = true;
