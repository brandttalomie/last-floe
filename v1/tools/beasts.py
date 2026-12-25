# Sculpts the three predators as single smooth skins with bones, and writes them to tex/*.bin for js/beasts.js.
# Each is a blend of soft shapes (a distance field), turned into a mesh, then painted, shaded and tied to its bones.
import numpy as np, json, struct, cv2, os
from skimage.measure import marching_cubes
rng = np.random.default_rng(5); OUT = os.path.join(os.path.dirname(__file__), '..', 'tex'); hexc = lambda h: np.array([int(h[i:i+2], 16) for i in (1, 3, 5)]) / 255.
lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4); C = lambda h: lin(hexc(h))
def cone(a, b, r1, r2, bone, s=(1, 1, 1)): return ('c', np.array(a, float), np.array(b, float), r1, r2, bone, np.array(s, float))
def ell(c, r, bone): return ('e', np.array(c, float), np.array(r, float), 0, 0, bone, None)
def dist(P, q):
    if q[0] == 'e': k = np.linalg.norm((P - q[1]) / q[2], axis=-1); return (k - 1) * q[2].min() * (.6 + .4 * np.clip(k, 0, 1))
    _, a, b, r1, r2, _, s = q; p, a, b = P / s, a / s, b / s; ab = b - a; t = np.clip(((p - a) @ ab) / max(ab @ ab, 1e-9), 0, 1); return (np.linalg.norm(p - a - t[..., None] * ab, axis=-1) - (r1 + (r2 - r1) * t)) * s.min() ** .5
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def field(P, prims, k):
    d = None
    for q in prims: e = dist(P, q); d = e if d is None else smin(d, e, k)
    return d
def noise(P, f, seed=0):
    r = np.random.default_rng(seed); o = 0
    for i in range(7): w = r.normal(size=3); w /= np.linalg.norm(w); o = o + np.sin((P @ w) * f * (1 + .35 * i) + r.uniform(0, 6.28))
    return o / 3.2
def skin(f, lo, hi, vox, prims, sigma, paint, ao=(.09, .2)):
    n = [int((h - l) / vox) + 1 for l, h in zip(lo, hi)]; g = np.stack(np.meshgrid(*[l + np.arange(m) * vox for l, m in zip(lo, n)], indexing='ij'), -1); v, t, _, _ = marching_cubes(np.concatenate([f(g[i:i+1]) for i in range(n[0])]), 0); v = v * vox + np.array(lo)
    for _ in range(2):                                          # slide the points exactly onto the surface, then even them out a touch
        e = 1e-3; G = np.stack([f(v + e * a) - f(v - e * a) for a in np.eye(3)], -1) / (2 * e); L = np.maximum(np.linalg.norm(G, axis=1, keepdims=True), 1e-6); v = v - G / L * np.clip(f(v)[:, None] / np.maximum(L, .4), -vox, vox) * .8
    G = np.stack([f(v + 4e-3 * a) - f(v - 4e-3 * a) for a in np.eye(3)], -1); N = G / np.maximum(np.linalg.norm(G, axis=1, keepdims=True), 1e-9)
    c = paint(v, N); shade = np.ones(len(v))
    for d in ao: shade *= np.clip(.42 + .58 * f(v + N * d) / d, .3, 1)
    shade *= .84 + .16 * np.clip(N[:, 1] * .5 + .5, 0, 1); c = c * shade[:, None]
    bones = sorted({q[5] for q in prims}); D = np.stack([np.min([dist(v, q) for q in prims if q[5] == b], axis=0) for b in bones], 1); D = D - D.min(1, keepdims=True); W = np.exp(-(D / sigma) ** 1.5); o = np.argsort(-W, 1)[:, :3]; w = np.take_along_axis(W, o, 1); w /= w.sum(1, keepdims=True); J = np.array(bones)[o]; pad = 3 - J.shape[1]; J = np.pad(J, ((0, 0), (0, pad))); w = np.pad(w, ((0, 0), (0, pad)))
    # flip faces if they point inward; give each face a flat mapping for the fur
    fn = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); 
    if (np.einsum('ij,ij->i', fn, N[t].mean(1)) < 0).mean() > .5: t = t[:, [0, 2, 1]]
    ax = np.argmax(np.abs(N[t].mean(1)) * [1.15, 1, .85], 1); key = t * 3 + ax[:, None]; u, inv = np.unique(key, return_inverse=True); i, a = u // 3, u % 3; uv = np.where((a == 0)[:, None], v[i][:, [2, 1]], np.where((a == 1)[:, None], v[i][:, [2, 0]], v[i][:, [0, 1]]))
    return dict(p=v[i], n=N[i], c=c[i], uv=uv, j=J[i], w=w[i], t=inv.reshape(-1, 3))
def solid(p, n, c, bone, t): m = len(p); return dict(p=np.array(p, float), n=np.array(n, float), c=np.tile(c, (m, 1)) if np.ndim(c) == 1 else c, uv=np.zeros((m, 2)), j=np.tile([bone, bone, bone], (m, 1)), w=np.tile([1., 0, 0], (m, 1)), t=np.array(t))
def ball(c, r, colr, bone, n=14):
    a = np.linspace(0, np.pi, n); b = np.linspace(0, 2 * np.pi, n * 2); A, B = np.meshgrid(a, b, indexing='ij'); q = np.stack([np.sin(A) * np.cos(B), np.cos(A), np.sin(A) * np.sin(B)], -1).reshape(-1, 3); m = n * 2; t = [[i * m + j, i * m + j + 1, (i + 1) * m + j] for i in range(n - 1) for j in range(m - 1)] + [[i * m + j + 1, (i + 1) * m + j + 1, (i + 1) * m + j] for i in range(n - 1) for j in range(m - 1)]
    r = np.array(r) * np.ones(3); nn = q / r; return solid(q * r + c, nn / np.linalg.norm(nn, axis=1, keepdims=True), colr, bone, t)
def fang(base, d, r, colr, bone, bend=(0, 0, 0), n=9, m=5):      # a curved tooth or claw
    base, d, bend = map(lambda x: np.array(x, float), (base, d, bend)); u = d / np.linalg.norm(d); x = np.cross(u, [.3, 1, .2]); x /= np.linalg.norm(x); y = np.cross(u, x); P, N, T = [], [], []
    for i in range(m): s = i / (m - 1); q = r * (1 - s ** 1.6) + .0008; P += [base + d * s + bend * s * s + (x * np.cos(k) + y * np.sin(k)) * q for k in np.linspace(0, 6.2832, n)]; N += [x * np.cos(k) + y * np.sin(k) + u * .25 for k in np.linspace(0, 6.2832, n)]
    for i in range(m - 1):
        for j in range(n - 1): a = i * n + j; T += [[a, a + 1, a + n], [a + 1, a + n + 1, a + n]]
    N = np.array(N); return solid(P, N / np.linalg.norm(N, axis=1, keepdims=True), colr, bone, T)
def onto(f, a, b, inset=0):                                   # where the line from a to b leaves the body
    a, b = np.array(a, float), np.array(b, float); q = a + (b - a) * np.linspace(0, 2, 900)[:, None]; i = np.argmax(f(q) > 0); u = (b - a) / np.linalg.norm(b - a); return q[i] - u * inset
def save(name, parts, bones, extra={}):
    o = 0; T = []
    for q in parts:
        t = q['t']; f = np.cross(q['p'][t[:, 1]] - q['p'][t[:, 0]], q['p'][t[:, 2]] - q['p'][t[:, 0]]); bad = np.einsum('ij,ij->i', f, q['n'][t].mean(1)) < 0; t = np.where(bad[:, None], t[:, [0, 2, 1]], t); T.append(t + o); o += len(q['p'])
    P, N, K, U, J, W = [np.concatenate([q[k] for q in parts]) for k in ('p', 'n', 'c', 'uv', 'j', 'w')]; T = np.concatenate(T).astype('<u4' if o > 65535 else '<u2'); s = float(np.abs(P).max()); us = float(np.abs(U).max()) or 1
    W = np.round(W * 255).astype(int); W[:, 0] += 255 - W.sum(1); srgb = np.clip(K, 0, 1)
    blob = [(P / s * 32767).round().astype('<i2'), (U / us * 32767).round().astype('<i2'), np.clip(N * 127, -127, 127).round().astype('i1'), (srgb ** .5 * 255).round().astype('u1'), J.astype('u1'), W.astype('u1'), T]
    h = json.dumps(dict(v=o, t=len(T), s=s, us=us, big=int(o > 65535), bones=[dict(n=b[0], p=b[1], at=b[2]) for b in bones], **extra)).encode(); h += b' ' * ((4 - (len(h) + 4) % 4) % 4)
    raw = b''.join(b.tobytes() for b in blob[-1:]) ; body = b''.join(x.tobytes() + b'\0' * (-len(x.tobytes()) % 4) for x in blob); open(os.path.join(OUT, name + '.bin'), 'wb').write(struct.pack('<I', len(h)) + h + body); print(name, 'points', o, 'faces', len(T), 'KB', (len(h) + len(body)) // 1024)
mir = lambda f: [q for s in (-1, 1) for q in f(s)]
def bear():
    B = [('root', -1, [0, 1.05, -.1]), ('hips', 0, [0, 1.1, -.5]), ('neck', 0, [0, 1.3, .68]), ('head', 2, [0, 1.52, 1.27]), ('jaw', 3, [0, 1.47, 1.42])]; leg = {}
    for s, n in ((-1, 'R'), (1, 'L')): leg[s] = len(B); B += [('fu' + n, 0, [s * .28, 1.08, .5]), ('fl' + n, len(B), [s * .32, .62, .44]), ('fp' + n, len(B) + 1, [s * .32, .2, .5]), ('hu' + n, 1, [s * .27, 1.0, -.76]), ('hl' + n, len(B) + 3, [s * .32, .56, -.6]), ('hp' + n, len(B) + 4, [s * .32, .22, -.9])]
    prims = [cone([0, 1.12, .42], [0, 1.04, -.25], .5, .53, 0, (.86, 1, 1)), cone([0, 1.04, -.25], [0, 1.16, -.78], .53, .47, 1, (.88, 1, 1)), ell([0, 1.4, .46], [.3, .24, .4], 0), cone([0, 1.27, .62], [0, 1.5, 1.2], .4, .235, 2, (.85, 1, 1)), cone([0, 1.16, .66], [0, 1.38, 1.1], .3, .17, 2), cone([0, 1.57, 1.33], [0, 1.56, 1.47], .225, .185, 3, (1.02, 1, 1)), cone([0, 1.49, 1.52], [0, 1.455, 1.83], .15, .098, 3, (1.04, 1, 1)), cone([0, 1.17, -1.16], [0, 1.06, -1.3], .1, .06, 1)]
    prims += mir(lambda s: [ell([s * .1, 1.47, 1.42], [.12, .12, .15], 3), cone([s * .24, 1.12, .52], [s * .32, .64, .42], .3, .185, leg[s], (.85, 1, 1)), cone([s * .32, .62, .42], [s * .32, .2, .49], .185, .135, leg[s] + 1), ell([s * .32, .1, .6], [.175, .11, .25], leg[s] + 2), cone([s * .23, 1.03, -.8], [s * .33, .6, -.62], .385, .215, leg[s] + 3, (.8, 1, 1)), cone([s * .33, .58, -.62], [s * .32, .24, -.93], .2, .115, leg[s] + 4), ell([s * .32, .095, -.8], [.165, .105, .27], leg[s] + 5)])
    ear = mir(lambda s: [ell([s * .18, 1.745, 1.31], [.078, .092, .042], 3)]); dent = mir(lambda s: [ell([s * .18, 1.752, 1.36], [.046, .058, .034], 3)])
    toe = mir(lambda s: [ell([s * .32 + k * .098, .075, z], [.052, .07, .08], b) for k in (-1.4, -.5, .5, 1.4) for z, b in ((.8 - abs(k) * .025, leg[s] + 2), (-.575 - abs(k) * .025, leg[s] + 5))]); hang = [cone([0, .72, .25], [0, .7, -.35], .16, .18, 0)]
    def body(P):
        d = field(P, prims + hang, .13); d = smin(d, field(P, ear, .01), .03); d = -smin(-d, field(P, dent, .01), .02); d = smin(d, field(P, toe, .02), .035); away = np.clip((1.4 - P[..., 2]) * 5, 0, 1)
        return d + .0035 * noise(P * [1, .4, .5], 30, 3) * away
    lip = lambda P: P[..., 1] - (1.415 - .06 * np.clip((P[..., 2] - 1.45) / .4, 0, 1) + .02 * np.cos(P[..., 0] * 14)); inJaw = lambda P: np.maximum(lip(P), 1.44 - P[..., 2]); hollow = lambda P: dist(P, cone([0, 1.4, 1.5], [0, 1.385, 1.78], .092, .055, 0))
    up = lambda P: np.maximum(np.maximum(body(P), -(inJaw(P) - .006)), -hollow(P)); lo = lambda P: np.maximum(np.maximum(body(P), inJaw(P) + .006), -hollow(P))
    def paint(v, N):
        z, y = v[:, 2], v[:, 1]; m = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1)[:, None]; c = np.tile(C('#f3ecdb'), (len(v), 1)); f = noise(v * [1, .4, .4], 9, 9)[:, None] * .5 + .5; c = c * (1 - .12 * f) + C('#e3cfa6') * .12 * f; low = (1 - m(.1, .95, y)) * .5; c = c * (1 - low) + C('#dcc493') * low; belly = m(.2, .9, -N[:, 1]) * .28; c = c * (1 - belly) + C('#c9b68e') * belly
        mz = m(1.62, 1.86, z) * .42; c = c * (1 - mz) + C('#8d8272') * mz; e = np.minimum(np.linalg.norm((v - [.112, 1.62, 1.52]) / [1, .8, 1], axis=1), np.linalg.norm((v - [-.112, 1.62, 1.52]) / [1, .8, 1], axis=1)); k = (1 - m(.035, .075, e)) * .85; c = c * (1 - k) + C('#2a221d') * k
        i = (hollow(v) < .02) & (z > 1.4); c[i] = C('#8e2f38'); r = (np.abs(lip(v)) < .02) & (z > 1.46) & (body(v) > -.02); c[r] = C('#2b2322'); d = field(v, dent, .01) < .02; c[d] = C('#b59d85'); return c
    jaw = [ell([0, 1.4, 1.6], [.1, .1, .3], 4)]; A = skin(up, [-.8, -.06, -1.45], [.8, 1.95, 2.05], .041, prims + ear, .11, paint); J = skin(lo, [-.3, 1.15, 1.36], [.3, 1.5, 2.0], .022, jaw, .1, paint, (.05,))
    I, K = C('#efe6cf'), C('#17120f'); parts = [A, J, ell_nose(K), ] + [ball(onto(body, [s * .05, 1.57, 1.42], [s * .125, 1.625, 1.59], .006), [.027, .029, .025], C('#0a0706'), 3) for s in (-1, 1)] + [ball([0, 1.375, 1.62], [.05, .014, .12], C('#b5505a'), 4, 9)]
    parts += [fang([s * .058, 1.425, 1.8], [0, -.085, .012], .015, I, 3, (0, 0, -.014)) for s in (-1, 1)] + [fang([s * .05, 1.375, 1.77], [0, .075, .012], .013, I, 4, (0, 0, -.01)) for s in (-1, 1)] + [fang([k * .02, 1.412, 1.86], [0, -.026, 0], .009, I, 3) for k in (-1.4, -.5, .5, 1.4)] + [fang([k * .018, 1.372, 1.83], [0, .024, 0], .008, I, 4) for k in (-1.4, -.5, .5, 1.4)] + [fang([s * (.075 + .006 * k), 1.42, 1.7 - k * .055], [0, -.036, 0], .013, I, 3) for s in (-1, 1) for k in range(3)] + [fang([s * (.07 + .006 * k), 1.375, 1.68 - k * .055], [0, .032, 0], .012, I, 4) for s in (-1, 1) for k in range(3)]
    for s in (-1, 1):
        for k in (-1.4, -.5, .5, 1.4): parts += [fang([s * .32 + k * .098, .085, .85 - abs(k) * .025], [0, -.03, .075], .017, K, leg[s] + 2, (0, -.03, 0)), fang([s * .32 + k * .098, .08, -.52 - abs(k) * .025], [0, -.03, .06], .015, K, leg[s] + 5, (0, -.025, 0))]
    save('bear', parts, B)
def ell_nose(c): return ball([0, 1.492, 1.905], [.058, .043, .04], c, 3)
def orca():
    B = [('root', -1, [0, 0, .2]), ('tail', 0, [0, 0, -1.0]), ('fluke', 1, [0, .02, -2.0]), ('head', 0, [0, .02, .95]), ('jaw', 3, [0, -.16, .98]), ('pecR', 0, [-.62, -.3, .55]), ('pecL', 0, [.62, -.3, .55])]
    prims = [cone([0, .03, 1.95], [0, .04, 1.35], .3, .62, 3), cone([0, .04, 1.35], [0, 0, .5], .62, .84, 3), cone([0, 0, .5], [0, 0, -.45], .84, .76, 0), cone([0, 0, -.45], [0, .02, -1.5], .76, .36, 1), cone([0, .02, -1.5], [0, .02, -2.15], .36, .15, 1, (.75, 1, 1))]
    fins = [cone([0, .72, .02], [0, 1.72, -.5], .3, .06, 0, (.32, 1, 1)), cone([0, .72, -.22], [0, 1.3, -.42], .22, .12, 0, (.28, 1, 1))] + mir(lambda s: [cone([s * .6, -.36, .6], [s * 1.18, -.72, .22], .27, .2, 5 if s < 0 else 6, (1, .3, 1)), cone([0, .02, -2.1], [s * .82, .06, -2.62], .24, .05, 2, (1, .24, 1)), cone([0, .02, -2.1], [s * .5, .04, -2.38], .2, .14, 2, (1, .2, 1))])
    body = lambda P: smin(field(P, prims, .42), field(P, fins, .06), .1); lip = lambda P: P[..., 1] - (-.12 - .06 * (P[..., 2] - 1)); inJaw = lambda P: np.maximum(lip(P), 1.0 - P[..., 2] - .25 * np.clip(-lip(P), 0, 1)); hollow = lambda P: dist(P, cone([0, -.14, 1.1], [0, -.17, 1.85], .46, .2, 0, (1, .62, 1)))
    up = lambda P: np.maximum(np.maximum(body(P), -(inJaw(P) - .008)), -hollow(P)); lo = lambda P: np.maximum(np.maximum(body(P), inJaw(P) + .008), -hollow(P))
    def paint(v, N):
        x, y, z = np.abs(v[:, 0]), v[:, 1], v[:, 2]; c = np.tile(C('#12161c'), (len(v), 1)); s = lambda q, w=.035: np.clip(.5 - q / w, 0, 1)[:, None]; sheen = noise(v, 5, 2)[:, None] * .5 + .5; c = c * (1 + .5 * sheen)
        line = -.3 + .1 * np.sin(z * 2.2 + .6) - .3 * np.clip((-.2 - z) * .9, 0, 1) + .34 * np.exp(-((z + .95) / .28) ** 2) + .1 * np.clip(z - 1.1, 0, 1); belly = s((y - line), .07) * (x < 1.0)[:, None] * (z > -1.75)[:, None] * np.clip((.98 - field(v, fins, .06) * 0 - (field(v, fins, .06) < .03)), 0, 1)[:, None]; c = c * (1 - belly) + C('#eef2f3') * belly
        a = -.22; dz, dy = z - 1.22, y - .27; e = np.hypot((dz * np.cos(a) - dy * np.sin(a)) / .27, (dz * np.sin(a) + dy * np.cos(a)) / .105) - 1; k = s(e, .5) * (x > .25)[:, None]; c = c * (1 - k) + C('#f4f7f8') * k; sd = s(np.hypot((z + .55) / .42, (y - .66) / .24) - 1, .5) * .5 * (field(v, fins, .06) > .05)[:, None]; c = c * (1 - sd) + C('#7f8a93') * sd
        i = (hollow(v) < .025) & (z > .9); c[i] = C('#a8414d') * (.45 + .55 * np.clip((z[i] - 1) / .6, 0, 1))[:, None]; return c
    jp = [ell([0, -.4, 1.5], [.4, .3, .7], 4)]; I = C('#f3eedd'); A = skin(up, [-1.7, -1.1, -3.0], [1.7, 1.95, 2.4], .05, prims + fins, .3, paint, (.12, .3)); J = skin(lo, [-.8, -.9, .8], [.8, .05, 2.4], .045, jp, .2, paint, (.1,)); parts = [A, J, ball([0, -.33, 1.45], [.2, .05, .4], C('#c65a66'), 4, 10)]
    for s in (-1, 1): parts += [ball(onto(body, [0, .08, 1.45], [s * .6, .1, 1.5], .012), [.03, .036, .04], C('#050608'), 3, 10)]
    for k in range(17): a = (k / 16 - .5) * 2.5; zt = 1.12 + .95 * np.cos(a * .62) ** 1.5 * (np.cos(a) > -1); xx = np.sin(a) * (.53 - .1 * np.cos(a)); zz = 1.3 + .74 * np.cos(a); parts += [fang([xx * .93, -.17 - .06 * (zz - 1), zz], [0, -.12, .015], .034, I, 3, (0, 0, -.02)), fang([xx * .84, -.17 - .06 * (zz - 1), zz - .05], [0, .105, .015], .031, I, 4, (0, 0, -.02))]
    save('orca', parts, B)
def skua():
    B = [('root', -1, [0, 0, 0]), ('head', 0, [0, .12, .5]), ('jaw', 1, [0, .2, .86]), ('tail', 0, [0, 0, -.55]), ('wiR', 0, [-.2, .14, .16]), ('woR', 4, [-.98, .2, .28]), ('wiL', 0, [.2, .14, .16]), ('woL', 6, [.98, .2, .28]), ('legR', 0, [-.16, -.24, -.08]), ('legL', 0, [.16, -.24, -.08])]
    prims = [cone([0, 0, .28], [0, -.02, -.3], .33, .25, 0, (.94, 1, 1)), cone([0, -.02, -.3], [0, .03, -.78], .25, .09, 3, (1.1, .8, 1)), cone([0, .08, .42], [0, .23, .74], .25, .185, 1), ell([0, .245, .77], [.17, .165, .2], 1), cone([0, .1, .1], [0, .12, .45], .22, .2, 0)] + mir(lambda s: [cone([s * .17, .13, .2], [s * .5, .18, .24], .15, .075, 4 if s < 0 else 6, (1, .7, 1)), cone([s * .5, .18, .24], [s * 1.0, .2, .3], .075, .05, 4 if s < 0 else 6, (1, .7, 1)), cone([s * 1.0, .2, .3], [s * 1.5, .2, .2], .05, .022, 5 if s < 0 else 7, (1, .7, 1)), cone([s * .14, -.18, -.05], [s * .16, -.4, -.04], .1, .045, 8 if s < 0 else 9)])
    body = lambda P: field(P, prims, .1) + .002 * noise(P * [1, 1, .4], 40, 2)
    def paint(v, N):
        n1, n2 = noise(v * [1, 1, .3], 12, 5)[:, None] * .5 + .5, noise(v * [1.2, 1.2, .3], 60, 6)[:, None] * .5 + .5; c = C('#584332') * (.88 + .24 * n1); k = np.clip(n2 * 1.4 - .6, 0, 1) * .2; c = c * (1 - k) + C('#b9946a') * k; b = np.clip(-N[:, 1] * 1.3 - .1, 0, 1)[:, None] * .5; c = c * (1 - b) + C('#8c705a') * b; nape = np.exp(-((v[:, 2] - .55) / .14) ** 2)[:, None] * .35; c = c * (1 - nape) + C('#c9a06a') * nape; cap = np.clip((v[:, 1] - .28) * 8, 0, 1)[:, None] * (v[:, 2] > .62)[:, None] * .5; return c * (1 - cap) + C('#2c2019') * cap
    A = skin(body, [-1.6, -.5, -.95], [1.6, .5, 1.05], .032, prims, .09, paint, (.07,)); parts = [A]; G, L, K = C('#2a2c30'), C('#5a5d62'), C('#15120f')
    up = [cone([0, .25, .9], [0, .235, 1.08], .075, .055, 1, (.78, 1, 1)), cone([0, .235, 1.08], [0, .175, 1.18], .055, .02, 1, (.8, 1, 1)), cone([0, .175, 1.18], [0, .1, 1.185], .02, .006, 1)]; dn = [cone([0, .19, .88], [0, .17, 1.1], .048, .02, 2, (.8, .7, 1))]
    bk = lambda v, N: np.where((v[:, 2] < 1.02)[:, None], L, G) * np.ones((len(v), 1)); parts += [skin(lambda P: field(P, up, .02), [-.12, .05, .78], [.12, .4, 1.24], .016, up, .1, bk, (.04,)), skin(lambda P: field(P, dn, .02), [-.1, .08, .8], [.1, .28, 1.16], .014, dn, .1, bk, (.04,))] + [ball(onto(body, [s * .03, .25, .78], [s * .15, .29, .87], .008), [.024, .028, .028], C('#070504'), 1, 10) for s in (-1, 1)]
    def feather(root, tip, w, bone, c1, c2, cam=.05, lift=0):
        root, tip = np.array(root, float), np.array(tip, float); ax = tip - root; L0 = np.linalg.norm(ax); ax /= L0; sd = np.cross([0, 1, 0], ax); sd /= np.linalg.norm(sd); P, N, Cc, T = [], [], [], []; M = 8
        for i in range(M):
            s = i / (M - 1); wd = w * (.55 + .45 * min(1, s * 3)) * (1 - max(0, s - .72) ** 2 * 11) ; wd = max(wd, .004)
            for j, e in enumerate((-1, -.35, .35, 1)): P.append(root + ax * L0 * s + sd * wd * e + np.array([0, lift - cam * s * s + .012 * (1 - e * e), 0])); n = np.array([0, 1, 0]) + sd * e * .3; N.append(n / np.linalg.norm(n)); q = .55 + .45 * s; Cc.append((c1 * (1 - q) + c2 * q) * (.72 if abs(e) == 1 else 1.12))
        for i in range(M - 1):
            for j in range(3): a = i * 4 + j; T += [[a, a + 1, a + 4], [a + 1, a + 5, a + 4]]
        return solid(P, N, np.array(Cc), bone, T)
    D1, D2, M1, M2, W = C('#3b2b1f'), C('#1f1712'), C('#6e5440'), C('#a98660'), C('#e9e2d3')
    for s, wi, wo in ((-1, 4, 5), (1, 6, 7)):
        for k in range(11): a = np.radians(12 + k * 8.2); r0 = np.array([s * (1.5 - k * .05), .205 - k * .0015, .2 + k * .008]); L0 = .86 - k * .028; f = feather(r0, r0 + L0 * np.array([s * np.cos(a), 0, -np.sin(a)]), .062, wo, W, D2, .07); parts.append(f)
        for k in range(13): x = 1.02 - k * .068; r0 = np.array([s * x, .19, .25]); parts.append(feather(r0, r0 + [s * (.06 - k * .004), -.01, -.62 + k * .006], .062, wi, M1, D1, .06))
        for row, (z, ln, y, cl) in enumerate(((.24, .4, .212, M1), (.27, .26, .226, M2))):
            for k in range(20): x = 1.46 - k * .066; r0 = np.array([s * x, y + (.012 if k % 2 else 0), z - max(0, x - 1.0) * .2]); parts.append(feather(r0, r0 + [s * .05 * (x > .9), -.015, -ln * (1 - .25 * (x > 1.2))], .05, wo if x > 1.0 else wi, cl, D1 if row == 0 else M1, .03))
    for k in range(9): a = np.radians((k - 4) * 9); parts.append(feather([np.sin(a) * .06, .03 + .003 * (k % 2), -.68], [np.sin(a) * .62, .01, -.68 - .55 * np.cos(a)], .055, 3, M1, D2, .03))
    for s, b in ((-1, 8), (1, 9)):
        legp = [cone([s * .16, -.36, -.04], [s * .17, -.6, .02], .036, .026, b)] + [cone([s * .17, -.61, .02], [s * .17 + k * .11, -.66, .16 - abs(k) * .03], .027, .016, b) for k in (-1, 0, 1)] + [cone([s * .17, -.61, .02], [s * .17, -.63, -.07], .024, .013, b)]; parts.append(skin(lambda P: field(P, legp, .025), [s * .17 - .2, -.75, -.15], [s * .17 + .2, -.3, .26], .02, legp, .1, lambda v, N: np.tile(G, (len(v), 1)), (.04,)))
        for k in (-1, 0, 1): parts.append(fang([s * .17 + k * .11, -.66, .165 - abs(k) * .03], [k * .02, -.03, .075], .014, K, b, (0, -.05, 0)))
        parts.append(fang([s * .17, -.63, -.075], [0, -.03, -.05], .012, K, b, (0, -.04, 0)))
    save('skua', parts, B)
def fur():                                                      # a tile of combed fur, as surface direction
    n = 256; H = np.zeros((n, n), np.float32)
    for _ in range(5200):
        x, y = rng.integers(0, n, 2); l = rng.uniform(12, 34); a = np.pi / 2 + rng.normal(0, .28); q = np.zeros((n * 2, n * 2), np.uint8) if False else None; k = rng.uniform(.25, 1)
        for i in range(int(l)): u = i / l; H[int(y + np.sin(a) * i) % n, int(x + np.cos(a) * i + 2.5 * np.sin(u * 3)) % n] += k * (1 - u) * .5
    H = cv2.GaussianBlur(np.tile(H, (3, 3)), (0, 0), .9)[n:2*n, n:2*n]; H = H / H.std() * .55; gx = np.roll(H, -1, 1) - np.roll(H, 1, 1); gy = np.roll(H, -1, 0) - np.roll(H, 1, 0); N = np.dstack([-gx, gy, np.ones_like(H)]); N /= np.linalg.norm(N, axis=2, keepdims=True); from PIL import Image; Image.fromarray(((N * .5 + .5) * 255).astype(np.uint8)).save(os.path.join(OUT, 'fur_n.webp'), quality=82, method=6)
if __name__ == '__main__': bear(); orca(); skua(); fur()
