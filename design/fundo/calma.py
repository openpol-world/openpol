"""The two calm backgrounds, already blurred: the night (our Earth, from terra.py) and the day (a clear sky over the sea, drawn here, nobody's photo).
Usage: python calma.py   (needs numpy and pillow, only to generate). Writes terra.css."""
import base64, io, os, numpy as np
from PIL import Image, ImageFilter
AQUI = os.path.dirname(os.path.abspath(__file__)); W, H = 640, 360

def noite():
    im = Image.open(os.path.join(AQUI, 'terra-nitida.webp')).convert('RGB').resize((W, H), Image.LANCZOS)
    a = np.asarray(im.filter(ImageFilter.GaussianBlur(19)), float) / 255; cinza = a.mean(-1, keepdims=True); a = np.clip(cinza + (a - cinza) * 1.2, 0, 1)
    return a * .68

def dia():
    y, x = np.mgrid[0:H, 0:W].astype(float); x, y = x / W, y / H; c = lambda h: np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float) / 255
    alturas, cores = [0, .22, .44, .56, .74, 1], [c(k) for k in ('b9cbd8', 'd3dcdd', 'f3e3c8', 'dfd3c0', 'c0ced3', 'bdccd4')]
    a = np.stack([np.interp(y, alturas, [k[i] for k in cores]) for i in range(3)], -1)
    sol = np.exp(-(((x - .80) / .26) ** 2 + ((y - .42) / .20) ** 2))[..., None]; a = a * (1 - sol * .75) + c('ffeccb') * sol * .75
    rastro = np.exp(-((x - .78 + (y - .5) * .12) / (.05 + (y - .5).clip(0) * .35)) ** 2) * ((y > .5) * (1 - (y - .5) / .7))
    ondas = .5 + .5 * np.sin(y * 190 + 3 * np.sin(x * 13 + y * 9)); a += (rastro * (.10 + .14 * ondas))[..., None] * c('ffd99a')
    nuvem = np.exp(-(((x - .22) / .30) ** 2 + ((y - .20) / .07) ** 2)) + .8 * np.exp(-(((x - .62) / .24) ** 2 + ((y - .11) / .05) ** 2)); a = a * (1 - .5 * nuvem[..., None]) + c('fbf4e6') * .5 * nuvem[..., None]
    return np.asarray(Image.fromarray((a.clip(0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(12)), float) / 255

def url(a):
    b = io.BytesIO(); Image.fromarray((a * 255 + .5).clip(0, 255).astype('uint8')).save(b, 'WEBP', quality=94, method=6)
    print(len(b.getvalue()), 'bytes'); return f'url(data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()})'

open(os.path.join(AQUI, 'terra.css'), 'w', newline='\n').write(f'/* Feito por calma.py. As imagens vão dentro do estilo para valer também nas salas que não aceitam imagem de fora. */\n:root {{ --foto: {url(noite())}; --mar: {url(dia())}; }}\n')
