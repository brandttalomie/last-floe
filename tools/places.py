# Paints the ground textures and skies for Penguin Party's settings (tex/p_*.webp). All made from noise, nothing downloaded.
import numpy as np, cv2, os
from PIL import Image
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'tex'); n = 512
def tile(size, beta=2., sx=1., sy=1., seed=0, lo=0):              # seamless noise; sx, sy stretch it
    r = np.random.default_rng(seed); h, w = size if isinstance(size, tuple) else (size, size); fy, fx = np.fft.fftfreq(h)[:, None] * h * sy, np.fft.rfftfreq(w)[None] * w * sx; f = np.hypot(fx, fy); f[0, 0] = 1; A = f ** (-beta / 2); A[f < lo] = 0; A[0, 0] = 0
    q = np.fft.irfft2(A * np.exp(2j * np.pi * r.random(f.shape)), s=(h, w)); q -= q.mean(); return q / q.std()
hexc = lambda h: np.array([int(h[i:i+2], 16) for i in (1, 3, 5)], float)
mix = lambda a, b, k: a * (1 - k[..., None]) + b * k[..., None]
sm = lambda a, b, x: (lambda k: k * k * (3 - 2 * k))(np.clip((x - a) / (b - a), 0, 1))
def put(name, a, q=80): Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(os.path.join(OUT, name + '.webp'), quality=q, method=6); print(name, os.path.getsize(os.path.join(OUT, name + '.webp')) // 1024, 'KB')
def normal(name, H, k): gx = (np.roll(H, -1, 1) - np.roll(H, 1, 1)) * k; gy = (np.roll(H, -1, 0) - np.roll(H, 1, 0)) * k; N = np.dstack([-gx, gy, np.ones_like(H)]); N /= np.linalg.norm(N, axis=2, keepdims=True); put(name, (N * .5 + .5) * 255, 78)
def planks():
    r = np.random.default_rng(1); col = np.zeros((n, n, 3)); H = np.zeros((n, n)); W = n // 6; Y, X = np.mgrid[0:n, 0:n]
    for i in range(6):
        cut = r.integers(0, n); g = tile((n, n), 1.7, .55, 7, 20 + i); knot = 2.2 * np.sin(g * 2.6 + X * .22)
        for part in (0, 1):
            m = (X // W == i) if i < 5 else (X >= 5 * W); half = ((Y - cut) % n) < n // 2; m = m & (half if part else ~half); base = hexc(['#a97b4c', '#94683c', '#b58a5a', '#9d7245'][r.integers(4)]) * r.uniform(.86, 1.08); c = base * (1 + .1 * g + .055 * knot)[..., None]; e = np.minimum(X - i * W, (i + 1) * W - 1 - X if i < 5 else n - 1 - X); ey = np.minimum((Y - cut - part * 0) % (n // 2), n // 2 - 1 - (Y - cut) % (n // 2)); gap = np.clip(np.minimum(e, ey) / 3.2, 0, 1); c = c * (.16 + .84 * gap)[..., None]
            for nx in (.2, .8): d = np.hypot(X - (i + nx) * W, ey - 11); c = c * (1 - .72 * np.clip(3.6 - d, 0, 1))[..., None]
            col[m] = c[m]; H[m] = (gap * 2.2 + .16 * g)[m]
    put('p_planks', col); normal('p_planks_n', H, 1.4)
def sand():
    a, b, c = tile(n, 2.4, seed=2), tile(n, .5, seed=3), tile(n, 3, seed=4); Y, X = np.mgrid[0:n, 0:n] / n * 2 * np.pi; rip = np.sin(9 * Y + 1.6 * c + .8 * np.sin(2 * X)); k = .5 + .16 * a + .1 * rip; g = mix(hexc('#d9b57c'), hexc('#f7e2b4'), np.clip(k, 0, 1)) * (1 + .055 * b)[..., None]
    r = np.random.default_rng(6)
    for _ in range(130): x, y, s = r.integers(4, n - 4), r.integers(4, n - 4), r.uniform(.8, 2.2); cv2.circle(g, (int(x), int(y)), int(s + .5), tuple(hexc(['#fff6e6', '#b98c62', '#8a6a4c', '#f0c9b0'][r.integers(4)])), -1, cv2.LINE_AA)
    put('p_sand', g, 82); normal('p_sand_n', rip * .55 + .35 * a + .2 * b, 1.5)
def parquet():                                                    # herringbone
    s = 64; g = np.zeros((n, n, 3)); H = np.zeros((n, n)); r = np.random.default_rng(9); gr = [tile(n, 1.8, .5, 7, 40), tile(n, 1.8, 7, .5, 41)]; Y, X = np.mgrid[0:n, 0:n]; cx, cy = X // s, Y // s; k = (cx - cy) % 4; hor = k < 2; ax, ay = np.where(hor, cx - k, cx), np.where(hor, cy, cy - (3 - k)); tone = np.random.default_rng(5).uniform(0, 1, 64 * 64)[((ax % 8) * 8 + (ay % 8)) * 2 + hor]; c = mix(hexc('#a86c39'), hexc('#cf9a5c'), tone); G = np.where(hor, gr[1], gr[0]); fx = np.where(hor, np.minimum(X - ax * s, ax * s + 2 * s - 1 - X), np.minimum(X % s, s - 1 - X % s)); fy = np.where(hor, np.minimum(Y % s, s - 1 - Y % s), np.minimum(Y - ay * s, ay * s + 2 * s - 1 - Y)); e = np.clip(np.minimum(fx, fy) / 2, 0, 1); put('p_parquet', c * (1 + .085 * G)[..., None] * (.42 + .58 * e)[..., None], 80)
def twigs():
    r = np.random.default_rng(12); g = np.tile(hexc('#4a3420'), (n, n, 1)); H = np.zeros((n, n), np.float32); g = g.astype(np.float32)
    for i in range(1500):
        u = i / 1500; x, y, a, l, w = r.uniform(0, n), r.uniform(0, n), r.uniform(0, 6.28), r.uniform(50, 190), r.integers(3, 8); base = hexc(['#8a6237', '#a67c48', '#6e4b2a', '#c09a62', '#7d6a4c'][r.integers(5)]) * (.5 + .62 * u); dx, dy = np.cos(a) * l, np.sin(a) * l
        for ox in (-n, 0, n):
            for oy in (-n, 0, n):
                if not (-200 < x + ox < n + 200 and -200 < y + oy < n + 200): continue
                p, q = (int(x + ox), int(y + oy)), (int(x + ox + dx), int(y + oy + dy)); cv2.line(g, p, q, tuple(base * .38), int(w) + 3, cv2.LINE_AA); cv2.line(g, p, q, tuple(base), int(w), cv2.LINE_AA); cv2.line(g, (p[0] - 1, p[1] - 1), (q[0] - 1, q[1] - 1), tuple(np.minimum(base * 1.35, 255)), max(1, int(w) // 3), cv2.LINE_AA); cv2.line(H, p, q, float(u * 3 - .8), int(w) + 2, cv2.LINE_AA); cv2.line(H, p, q, float(u * 3), max(1, int(w) - 1), cv2.LINE_AA)
    put('p_twigs', g, 78); normal('p_twigs_n', cv2.GaussianBlur(H, (0, 0), .8), 1.1)
def sky(name, top, mid, low, sun, sunc, cover, cl, cd, ground, extra=None, W=1536):
    Hh = W // 2; v, u = np.mgrid[0:Hh, 0:W].astype(np.float32); el = (.5 - (v + .5) / Hh) * np.pi; az = (u + .5) / W * 2 * np.pi; d = np.dstack([np.cos(el) * np.cos(az), np.sin(el), np.cos(el) * np.sin(az)]); s = np.array(sun, float); s /= np.linalg.norm(s); y = np.clip(d[..., 1], 0, 1); g = mix(mix(hexc(low), hexc(mid), sm(0, .22, y)), hexc(top), sm(.15, .85, y)); a = np.clip(d @ s, 0, 1); g = g + (hexc(sunc) - g) * (np.clip(a ** 900 * 3, 0, 1) + .55 * a ** 60 + .28 * a ** 8)[..., None].clip(0, 1)
    F = (tile(1024, 3.1, seed=70) * .82 + tile(1024, 2.0, seed=71) * .3).astype(np.float32); t = 1 / np.maximum(d[..., 1] + .06, .02); px, pz = (d[..., 0] * t).astype(np.float32), (d[..., 2] * t).astype(np.float32); at = lambda ox, oz: cv2.remap(F, ((px * 95 + ox) % 1024).astype(np.float32), ((pz * 95 + oz) % 1024).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)
    c = at(0, 0); den = sm(cover, cover + 1.0, c); lit = np.clip(.5 + .75 * (c - at(s[0] * 16, s[2] * 16)) + .32 * (1 - den), 0, 1); cloud = mix(hexc(cd), hexc(cl), lit); fade = sm(.015, .16, d[..., 1]); g = mix(g, cloud, den * fade * .96); g = np.where((d[..., 1] < 0)[..., None], mix(hexc(low), hexc(ground), sm(0, .13, -d[..., 1])), g)
    if extra: g = extra(g, d, az, el)
    g = cv2.GaussianBlur(g, (0, 0), .7) + np.random.default_rng(1).normal(0, 1.1, g.shape); put(name, g, 80)
def ridge(az, seed, rough=1.4): q = np.abs(np.fft.irfft(np.where(np.arange(1025) > 1, np.maximum(np.arange(1025), 1.) ** -rough, 0) * np.exp(2j * np.pi * np.random.default_rng(seed).random(1025)), 2048)); q /= q.std() * 3; return np.interp(az / (2 * np.pi) * 2048, np.arange(2049), np.append(q, q[0]))
def hills(layers):
    def f(g, d, az, el):
        for seed, h, amp, c, c2, snow in layers: e = h + amp * ridge(az, seed); m = sm(-.0022, .0022, e - el) * (el > -.4); k = np.clip((e - el) / (h + amp), 0, 1); col = mix(hexc(c), hexc(c2), np.clip(k * 1.1, 0, 1)); tx = tile((d.shape[0], d.shape[1]), 2.2, 1, 1, seed + 3); col = col * (1 + .07 * tx)[..., None]; w = sm(.0, .6, (1 - k) * 1.5 + .35 * tx - .75) * snow; col = mix(col, hexc('#f4f7fb'), w); g = mix(g, col, m)
        return g
    return f
def town(g, d, az, el):
    g = hills([(5, .02, .11, '#7b4a5e', '#a96a62', 0), (8, .008, .05, '#46314a', '#6b4552', 0)])(g, d, az, el); r = np.random.default_rng(4); Hh, W = g.shape[:2]
    for _ in range(230): u, e = r.uniform(0, W), abs(r.normal(.006, .012)); cv2.circle(g, (int(u), int((.5 - e / np.pi) * Hh)), 1, (255, 214, 130), -1)
    return g
if __name__ == '__main__':
    planks(); sand(); parquet(); twigs()
    sky('p_beach', '#1f74c8', '#62b4ea', '#cfeaf4', (.5, .75, -.4), '#fff6dc', .35, '#ffffff', '#b9cfe0', '#2fa7b0')
    sky('p_storm', '#1d2730', '#36444f', '#6b7a80', (.3, .5, -.8), '#c4d2d4', -1.1, '#65747e', '#28323a', '#16262e')
    sky('p_harbour', '#3c4f8f', '#d98a78', '#ffd08a', (.35, .11, -1), '#fff0b8', .1, '#ffc9a0', '#8a5f86', '#3c4a6a', town)
    sky('p_peaks', '#2c7fd0', '#7cc0ee', '#dcecf4', (-.6, .6, .3), '#fffbe8', .55, '#ffffff', '#c3d5e6', '#c3d9e4')
