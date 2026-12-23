# Sculpts the humpback for Whale Attack (tex/whale.bin), the same way tools/beasts.py makes the other animals.
import numpy as np
from beasts import *
def whale():
    B = [('root', -1, [0, 0, .2]), ('tail', 0, [0, .05, -1.3]), ('fluke', 1, [0, .1, -3.3]), ('head', 0, [0, .1, 1.1]), ('jaw', 0, [0, -.22, 1.05]), ('finR', 0, [-.8, -.4, .75]), ('finL', 0, [.8, -.4, .75])]
    prims = [cone([0, .02, 3.15], [0, .1, 2.2], .3, .62, 3, (1.18, .8, 1)), cone([0, .1, 2.2], [0, .06, 1.0], .62, .95, 3, (1.05, .95, 1)), cone([0, 0, 1.0], [0, .02, -.5], .97, .84, 0), cone([0, .02, -.5], [0, .08, -2.2], .84, .4, 1), cone([0, .08, -2.2], [0, .1, -3.5], .4, .14, 1, (.8, 1, 1))]
    throat = [ell([0, -.42, 1.75], [.84, .62, 1.5], 4)]
    fins = [cone([0, .78, -.95], [0, 1.08, -1.35], .2, .05, 1, (.35, 1, 1))] + mir(lambda s: [cone([s * .78, -.42, .85], [s * 1.75, -.72, .3], .24, .22, 5 if s < 0 else 6, (1, .32, 1)), cone([s * 1.75, -.72, .3], [s * 2.55, -.86, -.45], .22, .08, 5 if s < 0 else 6, (1, .3, 1)), cone([0, .1, -3.45], [s * 1.15, .12, -3.95], .24, .07, 2, (1, .22, 1)), cone([0, .1, -3.5], [s * .72, .11, -3.7], .22, .15, 2, (1, .2, 1))])
    r = np.random.default_rng(3); knobs = mir(lambda s: [ell([s * .2, .32 - .06 * k + .02, 2.2 + .27 * k], [.05, .045, .05], 3) for k in range(4)] + [ell([s * (.5 - .05 * k), .16 - .02 * k, 1.75 + .3 * k], [.05, .05, .055], 3) for k in range(5)]) + [ell([0, .42 - .075 * k, 2.05 + .27 * k], [.05, .045, .05], 3) for k in range(4)] + mir(lambda s: [ell([s * (1.0 + .17 * k), -.5 - .035 * k, 1.0 - .13 * k - .03 * k * k / 4], [.06, .045, .065], 5 if s < 0 else 6) for k in range(8)])
    def pleat(P):                                                # the long grooves down its throat
        a = np.arctan2(P[..., 0], -(P[..., 1] + .1)); on = np.clip((1.45 - np.abs(a)) * 5, 0, 1) * np.clip((P[..., 2] + .7) * 1.6, 0, 1) * np.clip((3.0 - P[..., 2]) * 3, 0, 1); return .024 * on * (np.abs(np.sin(a * 11)) ** .6 - .7)
    def body(P):
        d = smin(field(P, prims, .4), field(P, throat, .1), .3); d = smin(d, field(P, fins, .07), .12); d = smin(d, field(P, knobs, .01), .05); return d - pleat(P)
    lip = lambda P: P[..., 1] - (-.06 - .16 * np.clip((1.9 - P[..., 2]) / .9, 0, 1) ** 2 + .05 * np.clip((P[..., 2] - 2.2), 0, 1)); inJaw = lambda P: np.maximum(lip(P), 1.02 - P[..., 2] - .5 * np.clip(-lip(P), 0, 1)); hollow = lambda P: dist(P, cone([0, -.12, 1.35], [0, -.06, 2.85], .68, .3, 0, (1.05, .72, 1)))
    up = lambda P: np.maximum(np.maximum(body(P), -(inJaw(P) - .012)), -hollow(P)); lo = lambda P: np.maximum(np.maximum(body(P), inJaw(P) + .012), -hollow(P))
    spots = [(np.array([s * abs(r.normal(0, .5)) , r.uniform(-.5, .5), r.uniform(.4, 3.1)]), r.uniform(.05, .13)) for s in (-1, 1) for _ in range(16)]
    def paint(v, N):
        x, y, z = np.abs(v[:, 0]), v[:, 1], v[:, 2]; st = lambda a, b, q: (lambda k: k * k * (3 - 2 * k))(np.clip((q - a) / (b - a), 0, 1))[:, None]; mot = noise(v, 6, 4)[:, None] * .5 + .5; fine = noise(v * [1, 1, .5], 21, 8)[:, None] * .5 + .5
        c = C('#26333f') * (.75 + .5 * mot) + C('#40566a') * .25 * fine; line = -.34 + .1 * np.sin(z * 2.1) + .09 * noise(v, 4, 6) - .25 * np.clip((-1.2 - z), 0, 1); f = field(v, fins, .06) < .05; belly = (1 - st(-.13, .13, y - line)) * (~f)[:, None]; c = c * (1 - belly) + (C('#dfe6e6') * (.82 + .18 * mot)) * belly
        a = np.arctan2(v[:, 0], -(v[:, 1] + .1)); on = (np.clip((1.45 - np.abs(a)) * 5, 0, 1) * np.clip((z + .7) * 1.6, 0, 1) * np.clip((3.0 - z) * 3, 0, 1) * (~f))[:, None]; g = (1 - np.abs(np.sin(a * 11)) ** .6)[:, None] * on; c = c * (1 - .72 * g) + C('#7d5a60') * .4 * g
        pec = (f & (x > .8) & (z > -2)); w = st(-.35, .35, noise(v, 5, 11) - .1 + .9 * (N[:, 1] < 0))[pec]; c[pec] = c[pec] * (1 - w) + C('#e6ecec') * w; fl = f & (z < -3.2); w = st(-.1, .5, -N[:, 1] + .3 * noise(v, 7, 2))[fl]; c[fl] = c[fl] * (1 - w) + C('#dde4e4') * w
        for p, q in spots: k = np.clip(1.25 - np.linalg.norm(v - p, axis=1) / q, 0, 1)[:, None] * (.5 + .5 * fine); c = c * (1 - .7 * k) + C('#c9c6b4') * .7 * k
        rim = np.clip(1 - np.abs(lip(v)) / .09, 0, 1)[:, None] * (z > 1.15)[:, None] * np.clip(body(v) * 12 + 1, 0, 1)[:, None] * .6; c = c * (1 - rim) + C('#7d8c95') * rim; i = np.clip((.075 - hollow(v)) / .09, 0, 1)[:, None] * (z > 1.05)[:, None]; i = i * i * (3 - 2 * i); c = c * (1 - i) + C('#b4505c') * (.35 + .65 * np.clip((z - 1) / 1.1, 0, 1))[:, None] * i; return c
    A = skin(up, [-2.8, -1.4, -4.2], [2.8, 1.35, 3.7], .062, prims + fins, .32, paint, (.12, .35)); J = skin(lo, [-1.2, -1.4, .7], [1.2, .15, 3.6], .05, [ell([0, -.5, 1.9], [.8, .5, 1.4], 4)], .3, paint, (.12,)); parts = [A, J, ball([0, -.42, 1.95], [.42, .13, .85], C('#d86a78'), 4, 16)]
    for s in (-1, 1):
        q = onto(body, [0, -.1, 1.28], [s * 1.2, -.12, 1.36], .02); parts += [ball(q, [.05, .085, .085], C('#8d9aa2'), 3, 12), ball(q + [s * .025, 0, .005], [.045, .055, .055], C('#0a0c0f'), 3, 12), ball(q + [s * .06, .02, .025], [.014, .014, .014], C('#ffffff'), 3, 8)]
        P, N, K, T = [], [], [], []; n = 64                       # baleen: a curtain of bristly plates hanging from the upper jaw
        for i in range(n): u = i / (n - 1); z = 1.35 + 1.55 * u; x = s * (.74 - .5 * u ** 2.2); top = -.02 + .06 * u; h = (.36 - .16 * u) * (1 if i % 2 else .84); P += [[x, top, z], [x * .93, top - h, z]]; N += [[s, 0, .25 * (1 if i % 2 else -1)]] * 2; e = 1 if i % 2 else .55; K += [C('#cdb98a') * e, C('#efe3c2') * e]
        for i in range(n - 1): a = i * 2; T += [[a, a + 1, a + 2], [a + 1, a + 3, a + 2]]
        parts.append(solid(P, np.array(N) / np.linalg.norm(N, axis=1, keepdims=True), np.array(K), 3, T))
    save('whale', parts, B)
if __name__ == '__main__': whale()
