"""The Earth at night seen from above, with the cities lit up and the sun rising on the curve.
Made from scratch by calculation: the coasts and the cities are invented, with no real place and nobody's photo.
Usage: python terra.py   (needs numpy and pillow, only to generate). Writes terra-nitida.webp; calma.py turns it into the blurred background."""
import base64, io, os, numpy as np
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__)); W, H = 1920, 1080; r = np.random.default_rng(30)

def borrar(a, s, sy=None):
    m = int(4 * s) + 8; b = np.pad(a, ((m, m), (m, m)), mode='edge'); fy = np.fft.fftfreq(b.shape[0])[:, None]; fx = np.fft.rfftfreq(b.shape[1])[None]
    return np.fft.irfft2(np.fft.rfft2(b) * np.exp(-2 * np.pi ** 2 * ((s * fx) ** 2 + ((sy or s) * fy) ** 2)), s=b.shape)[m:-m, m:-m]
N = 1024; tab = []
for o in range(9): tab.append(r.random((2 ** (o + 2), 2 ** (o + 2))))
def ruido(u, v, de=0, ate=9, queda=.52):
    s = np.zeros_like(u); t = 0; p = 1
    for g in tab[de:ate]:
        n = len(g); a, b = (u % 1) * n, (v % 1) * n; i, j = np.floor(a).astype(int) % n, np.floor(b).astype(int) % n; x, y = a % 1, b % 1; x, y = x * x * (3 - 2 * x), y * y * (3 - 2 * y)
        s += p * ((g[j, i] * (1 - x) + g[j, (i + 1) % n] * x) * (1 - y) + (g[(j + 1) % n, i] * (1 - x) + g[(j + 1) % n, (i + 1) % n] * x) * y); t += p; p *= queda
    return s / t

alto, foco, olhar = 1.13, 1500., -.50
yy, xx = np.mgrid[0:H, 0:W].astype(float); X = (xx - W / 2) / foco; Y = -(yy - H / 2) / foco
giro = .10; X, Y = X * np.cos(giro) - Y * np.sin(giro), X * np.sin(giro) + Y * np.cos(giro)
d = np.stack([X, Y * np.cos(olhar) + np.sin(olhar), np.cos(olhar) - Y * np.sin(olhar)], -1); d /= np.linalg.norm(d, axis=-1, keepdims=True)
b = d[..., 1] * alto; c = alto ** 2 - 1; disc = b * b - c; chao = (disc > 0) & (b < 0)
t = np.where(chao, -b - np.sqrt(np.maximum(disc, 0)), 0); P = d * t[..., None]; P[..., 1] += alto
perto = np.sqrt(np.maximum(alto ** 2 - b * b, 0)) - 1
u, v = P[..., 0] * .80 + .06, P[..., 2] * .80 + .47
sol = np.exp(-((X - .33) / .30) ** 2)

terra = ruido(u, v, 0, 9); quota = np.quantile(terra[chao], .46); solo = np.clip((terra - quota) * 26, 0, 1) * chao
nuvem = np.clip(ruido(u * 1.7 + .3, v * 2.4 + .6, 1, 9, .6) - .53, 0, 1) * 4.2 * chao

def tela(px, pz):
    q = np.stack([px, np.sqrt(np.maximum(1 - px ** 2 - pz ** 2, 0)) - alto, pz], -1); q /= np.linalg.norm(q, axis=-1, keepdims=True)
    yc = q[:, 1] * np.cos(olhar) - q[:, 2] * np.sin(olhar); zc = q[:, 2] * np.cos(olhar) + q[:, 1] * np.sin(olhar); a, b2 = q[:, 0] / zc, yc / zc
    x, y = a * np.cos(giro) + b2 * np.sin(giro), -a * np.sin(giro) + b2 * np.cos(giro); return x * foco + W / 2, -y * foco + H / 2
def firme(px, pz): return (ruido(px * .80 + .06, pz * .80 + .47, 0, 9) - quota) * 26
luz = np.zeros((H, W))
def acender(px, pz, f):
    x, y = tela(px, pz); ok = (x > 0) & (x < W - 1) & (y > 0) & (y < H - 1) & (firme(px, pz) > .15); np.add.at(luz, (y[ok].astype(int), x[ok].astype(int)), f[ok] if np.ndim(f) else f)
M = 60000; cx, cz = r.uniform(-.42, .42, M), r.uniform(.02, .50, M); fr = firme(cx, cz); costa = np.exp(-((fr - .6) / .9) ** 2); povo = ruido(cx * 2.1 + .1, cz * 2.1 + .8, 0, 4)
vale = r.random(M) < np.clip((povo - .44) * 4, 0, 1) ** 1.5 * (.12 + .9 * costa) * .5 * (fr > .2); cx, cz = cx[vale], cz[vale]; peso = r.pareto(1.25, len(cx)) + .25; peso = np.minimum(peso, 28)
for x, z, p in zip(cx, cz, peso):
    n = int(26 * p ** .95) + 8; a = r.uniform(0, 6.283, n); raio = .0011 * p ** .55 * np.abs(r.standard_normal(n)) * (1 + .5 * np.cos(a * r.integers(2, 5) + r.uniform(0, 6))); acender(x + raio * np.cos(a), z + raio * np.sin(a), r.uniform(.25, 1.1, n))
grandes = np.argsort(-peso)[:900]; gx, gz = cx[grandes], cz[grandes]
for i in range(len(gx)):
    dist = np.hypot(gx - gx[i], gz - gz[i]); 
    for j in np.argsort(dist)[1:4]:
        if dist[j] > .06: continue
        n = int(dist[j] * 5200) + 4; k = r.random(n); torto = np.sin(k * np.pi) * dist[j] * r.normal(0, .09); nx, nz = -(gz[j] - gz[i]) / dist[j], (gx[j] - gx[i]) / dist[j]
        acender(gx[i] + (gx[j] - gx[i]) * k + nx * torto, gz[i] + (gz[j] - gz[i]) * k + nz * torto, r.uniform(.12, .5, n))
luz *= 1 - .75 * np.clip(nuvem, 0, 1); fio = borrar(luz, .7); halo = borrar(luz, 3.2) * 4 + borrar(luz, 14) * 14 + borrar(luz, 50) * 26

ceu = np.zeros((H, W, 3)); cor = lambda *k: np.array(k, float)
longe = np.clip(t / .55, 0, 1)[..., None]
ceu += chao[..., None] * (cor(.006, .013, .036) + solo[..., None] * cor(.010, .013, .020) + np.clip(nuvem, 0, 1)[..., None] * cor(.010, .018, .040) + longe ** 3 * cor(.02, .075, .22))
brilho = np.maximum(t - .30, 0)[..., None] * chao[..., None] * sol[..., None]; ceu += brilho * cor(.55, .27, .10) * (1 + np.clip(nuvem, 0, 1)[..., None] * 1.6)
ceu += fio[..., None] * cor(1.15, .62, .20) + halo[..., None] * cor(.024, .0115, .0032) + np.minimum(fio, 2.2)[..., None] ** 2 * cor(.35, .30, .20)
fora = ~chao; h = np.maximum(perto, 0)
ar = fora * np.exp(-h / .010); ar2 = fora * np.exp(-h / .034); s = sol[..., None]
ceu += ar[..., None] * (cor(.10, .34, .95) * .8 * (1 - .88 * s) + s * cor(1.6, .80, .22)) + ar2[..., None] * (cor(.02, .09, .34) * (1 - .6 * s) + s * cor(.30, .115, .035)) + fora[..., None] * cor(.003, .007, .022)
estrela = (r.random((H, W)) > .9994) * r.random((H, W)) ** 3 * fora * (1 - ar2); estrelas = borrar(estrela, .6)[..., None] * cor(2.2, 2.4, 2.8)
clarao = np.stack([borrar(ceu[..., k], 36) for k in range(3)], -1); ceu = ceu + .16 * clarao
foto = 1 - np.exp(-1.55 * np.maximum(ceu, 0)); foto = np.clip(foto, 0, 1) ** (1 / 1.75); foto = np.clip((foto - .035) / .965, 0, 1)
foto = np.clip(foto + r.normal(0, .010, (H, W, 1)), 0, 1)
nitida = np.clip(foto + np.sqrt(np.clip(estrelas, 0, 1)) * .9, 0, 1)
Image.fromarray((nitida * 255).astype('uint8')).save(f'{AQUI}/terra-nitida.webp', quality=82, method=6)

TETO, claro = .16, lambda x: np.where(x <= .04045, x / 12.92, ((x + .055) / 1.055) ** 2.4)
im = np.maximum(np.stack([borrar(foto[..., k] ** 2, 3.2) for k in range(3)], -1), 0) ** .5; cinza = im.mean(-1, keepdims=True); im = claro(np.clip(cinza + (im - cinza) * 1.15, 0, 1))
L = (im @ np.array([.2126, .7152, .0722]))[..., None]; im = np.clip(im * TETO * np.minimum(L / .8, 1) ** .5 / np.maximum(L, 1e-6), 0, 1)
im = np.where(im <= .0031308, im * 12.92, 1.055 * im ** (1 / 2.4) - .055); im = np.clip(im + r.normal(0, .004, (H, W, 1)), 0, 1)
Image.fromarray((im * 255).astype('uint8')).resize((1600, 900), Image.LANCZOS).save(saida := io.BytesIO(), 'WEBP', quality=80, method=6)
# The background of the pages, already blurred, comes from calma.py
