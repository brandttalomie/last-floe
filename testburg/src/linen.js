// Cloth that belongs to the town: the flag, and the washing on its line.
import * as T from 'three';
import { woven, snowy, ink } from './look.js';
import { scene, hAt } from './world.js';
import { Cloth } from './cloth.js';
import { drum } from './solids.js';
import { V } from './util.js';
import { plant, either } from './craft.js';
import { all, up, ob, mats } from './town.js';
const { sin, PI } = Math;
// ---- the flag ---------------------------------------------------------------------------------------------------------------
const POLE = [-7.3, 1.4];
const flagC = '#d8321e';
{
  const m = new T.Mesh(new T.CylinderGeometry(0.045, 0.06, 4.4, 10).translate(0, 2.2, 0), new T.MeshStandardMaterial({ color: '#c9d2d9', roughness: 0.4, metalness: 0.4 }));
  m.position.set(POLE[0], hAt(...POLE) - 0.1, POLE[1]);
  m.castShadow = true;
  ink(m);
  either(m, all([up('#c9d2d9', 0.06, 4.4, 0, 2.2, 0, 0.045, 12), ob('#ffc53a', 0.075, 0, 4.43, 0)]), mats.metal);
  scene.add(m);
}
const FY = hAt(...POLE) + 4.2;
export const flag = new Cloth(
  10,
  6,
  woven(new T.MeshStandardMaterial({ color: flagC, roughness: 0.8, side: T.DoubleSide }), '52.'),
  (i, j, v) => v.set(POLE[0] + 0.05 + i * 0.17, FY - j * 0.17, POLE[1] + 0.02 * i),
  i => i === 0,
);
flag.air = 2.1;
export const oldFlag = new T.Mesh(new T.PlaneGeometry(1.7, 1.02).translate(0.9, 0, 0), new T.MeshStandardMaterial({ color: flagC, roughness: 0.8, side: T.DoubleSide }));
oldFlag.position.set(POLE[0], FY - 0.51, POLE[1]);
oldFlag.castShadow = true;
scene.add(flag.m, oldFlag);
// ---- washing on a line over the street, for penguins to slide through ---------------------------------------------------------
const LINE = [
  [4.95, 1.75],
  [5.55, 4.5],
];
const quilt = (a, b, c, spots) => {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const x = cv.getContext('2d');
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      x.fillStyle = [a, b, c][(i * 2 + j) % 3];
      x.fillRect(i * 64, j * 64, 64, 64);
      x.fillStyle = [b, c, a][(i * 2 + j) % 3];
      x.beginPath();
      if (spots) x.arc(i * 64 + 32, j * 64 + 32, 15, 0, 7);
      else x.moveTo(i * 64 + 32, j * 64 + 10), x.lineTo(i * 64 + 54, j * 64 + 32), x.lineTo(i * 64 + 32, j * 64 + 54), x.lineTo(i * 64 + 10, j * 64 + 32);
      x.fill();
      x.strokeStyle = 'rgba(255,255,255,.75)';
      x.setLineDash([5, 4]);
      x.lineWidth = 2;
      x.strokeRect(i * 64 + 4, j * 64 + 4, 56, 56);
    }
  const t = new T.CanvasTexture(cv);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return new T.MeshStandardMaterial({ map: t, roughness: 0.95, side: T.DoubleSide });
};
export const wash1 = [];
{
  const [[ax, az], [bx, bz]] = LINE,
    y = 1.78,
    pm1 = snowy(new T.MeshStandardMaterial({ color: '#7a4a2a', roughness: 0.8 }));
  for (const [x, z] of LINE) {
    const m = new T.Mesh(new T.CylinderGeometry(0.055, 0.075, 2.1, 9).translate(0, 0.95, 0), pm1);
    m.position.set(x, hAt(x, z), z);
    m.castShadow = true;
    ink(m);
    plant(m, 2.08, 0.062);
    scene.add(m);
    drum(x, z, 0.07, -1, 2);
  }
  const sag = u => y - 0.14 * sin(u * PI),
    pts1 = Array.from({ length: 17 }, (_, i) => V(ax + ((bx - ax) * i) / 16, sag(i / 16), az + ((bz - az) * i) / 16));
  scene.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts1), 24, 0.012, 5), new T.MeshStandardMaterial({ color: '#e8e2d2', roughness: 0.9 })));
  [
    [0.07, 0.48, quilt('#d8432f', '#f4e3c1', '#2f7db8', false)],
    [0.53, 0.93, quilt('#2a9d6f', '#f7f3ea', '#f2b61f', true)],
  ].forEach(([u0, u1, m]) => {
    const n = 9,
      c = new Cloth(
        n,
        n,
        m,
        (i, j, v) => {
          const u = u0 + ((u1 - u0) * i) / n;
          v.set(ax + (bx - ax) * u, sag(u) - (j / n) * 1.32, az + (bz - az) * u);
        },
        (i, j) => j === 0 && i % 3 === 0,
        { air: 0.45, gap: 0.05, turns: 4, fall: 11 },
      );
    wash1.push(c);
    scene.add(c.m);
    for (let i = 0; i <= 3; i++) {
      const u = u0 + ((u1 - u0) * i) / 3,
        g = new T.Mesh(new T.BoxGeometry(0.03, 0.12, 0.045), new T.MeshStandardMaterial({ color: '#f2b61f', roughness: 0.7 }));
      g.position.set(ax + (bx - ax) * u, sag(u), az + (bz - az) * u);
      scene.add(g);
    }
  });
}
