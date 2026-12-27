// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The eye of the guard: it follows you, reads what you wrote, catches it or falls asleep and lets it through.
import { palco, COR, rgba, mistura, brilho, sorte, entre, suave, voz, anel, hexa, calmo } from '../escuta/luz.js';
export function olho(tela, { fim } = {}) {
  const rtl = document.documentElement.dir === 'rtl', s = sorte(77), V = voz(1984), P = Array.from({ length: 900 }, (_, i) => ({ u: s(), lado: i % 2 ? 1 : -1, d: (s() - .5) ** 3 * 34, f: s() * 6.28, r: .6 + s() })); let abre = .1, quer = .72, cor = COR.ouro, vai = COR.ouro, ox = 0, oy = 0, modo = 'olha', desde = 0, palavras = [], pega = false, avisou = true;
  const E = palco(tela, ({ c, l, a, t, x, y, tem }, dt) => {
    const lado = l > 720, R = lado ? Math.min(l * .21, a * .3, 250) : Math.min(l * .37, a * .36), cx = lado ? l * (rtl ? .27 : .73) : l * .5, cy = lado ? Math.min(a * .4, 330) : a * .4, k = t - desde, m = 1 - Math.exp(-dt * 5);
    if (modo === 'le' && k > 1.7) { modo = pega ? 'pegou' : 'passou'; desde = t; quer = pega ? 1 : 0; vai = pega ? COR.rubra : COR.fria; }
    if (!avisou && modo !== 'le' && t - desde > .35) { avisou = true; fim?.(pega); }
    abre += (quer - abre) * (modo === 'passou' ? m * .5 : m); cor = mistura(cor, vai, Math.min(1, dt * 6 + .02));
    const mx = modo === 'le' ? -.55 + Math.sin(t * 9) * .3 : tem ? entre((x * l - cx) / R, -1, 1) * .5 : Math.sin(t * .5) * .3, my = modo === 'le' ? .1 : tem ? entre((y * a - cy) / R, -1, 1) * .3 : Math.cos(t * .37) * .12; ox += (mx - ox) * m; oy += (my - oy) * m;
    const pisca = modo === 'olha' && t % 5.2 < .16 ? .08 : 1, o = Math.max(.012, abre * pisca), palpebra = (u, q) => q * Math.sin(u * Math.PI) ** .8 * R * .74 * o;
    c.clearRect(0, 0, l, a); c.globalCompositeOperation = 'lighter'; brilho(c, cx, cy, R * 2.1, cor, .12 + .16 * o);
    c.save(); c.beginPath(); for (let i = 0; i <= 40; i++) c[i ? 'lineTo' : 'moveTo'](cx - R * 1.25 + i / 40 * R * 2.5, cy + palpebra(i / 40, -1)); for (let i = 40; i >= 0; i--) c.lineTo(cx - R * 1.25 + i / 40 * R * 2.5, cy + palpebra(i / 40, 1)); c.closePath(); c.clip();
    const ix = cx + ox * R * .5, iy = cy + oy * R * .4; anel(c, ix, iy, R * .56, V, t * (modo === 'le' ? 3 : 1), cor, .85, { camadas: 9, forca: .12, larg: 1.2 }); brilho(c, ix, iy, R * .5, cor, .5);
    c.globalCompositeOperation = 'source-over'; const pu = R * (modo === 'pegou' ? .13 : .2) * (1 + .04 * Math.sin(t * 2)); hexa(c, ix, iy, pu, t * .12); c.fillStyle = COR.noite; c.fill(); c.strokeStyle = rgba(COR.clara, .8); c.lineWidth = 1.4; c.stroke(); c.restore(); c.globalCompositeOperation = 'lighter';
    for (const p of P) { const al = .35 + .65 * (.5 + .5 * Math.sin(t * 1.6 + p.f)); c.fillStyle = rgba(mistura(cor, COR.clara, .35), al * .9); c.fillRect(cx - R * 1.25 + p.u * R * 2.5, cy + palpebra(p.u, p.lado) + p.d * (.4 + o * .6), p.r * 1.7, p.r * 1.7); }
    if (modo !== 'olha') { // The sentence: it comes close to be read; then it is thrown back, or walks by while the guard sleeps
      const g = modo === 'le' ? suave(entre(k / .8, 0, 1)) : 1, q = modo === 'le' ? 0 : entre(k / 1.9, 0, 1), tam = lado ? 19 : 15, y0 = cy + R * .92, larg = lado ? l * .42 : l * .86, x0 = lado ? cx - larg / 2 : l * .07; c.font = `600 ${tam}px ${getComputedStyle(tela).fontFamily}`; c.textAlign = 'left'; c.textBaseline = 'middle';
      let px = 0, py = 0; for (const w of palavras) { w.w ??= c.measureText(w.t).width; if (px + w.w > larg) { px = 0; py += tam * 1.5; } w.x = rtl ? larg - px - w.w : px; w.y = py; px += w.w + tam * .4; }
      for (const [i, w] of palavras.entries()) { const dx = w.x + (1 - g) * l * (rtl ? .3 : -.3), voa = pega ? suave(q) : 0, segue = pega ? 0 : suave(entre(q * 1.5 - i * .03, 0, 1)); c.save(); c.translate(x0 + dx + voa * w.vx * R * 1.6 + segue * (lado ? l * .42 : l) * (rtl ? -1 : 1), y0 + w.y + voa * w.vy * R * 1.4 - segue * w.y * .6); c.rotate(voa * w.vr); c.fillStyle = rgba(pega && modo === 'pegou' ? COR.rubra : modo === 'passou' ? COR.ouro : COR.clara, g * (pega ? 1 - voa : 1 - segue ** 3)); c.fillText(w.t, 0, 0); c.restore(); }
      if (modo === 'le') { const f = .5 + .5 * Math.sin(k * 6 - 1.57), fx = x0 + f * larg; const gr = c.createLinearGradient(ix, iy, fx, y0); gr.addColorStop(0, rgba(COR.ouro, .35)); gr.addColorStop(1, rgba(COR.ouro, 0)); c.fillStyle = gr; c.beginPath(); c.moveTo(ix, iy); c.lineTo(fx - 34, y0 + py + 14); c.lineTo(fx + 34, y0 + py + 14); c.closePath(); c.fill(); }
    }
    c.globalCompositeOperation = 'source-over';
  });
  return {
    le(frase, barrada) { palavras = frase.trim().split(/\s+/).slice(0, 26).map(t => ({ t: t.slice(0, 22), vx: s() * 2 - 1, vy: -s() - .2, vr: (s() - .5) * 2 })); if (palavras.length === 1 && [...frase].length > 22) palavras = [...frase.trim()].slice(0, 60).join('').match(/.{1,6}/gsu).map(t => ({ t, vx: s() * 2 - 1, vy: -s(), vr: (s() - .5) * 2 })); pega = barrada; modo = 'le'; desde = calmo ? E.t - 1.8 : E.t; quer = .5; vai = COR.ouro; avisou = false; },
    volta() { modo = 'olha'; quer = .72; vai = COR.ouro; palavras = []; }
  };
}
