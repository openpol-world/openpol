// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The school: a small AI grows until nobody can tell her from the others. The gold is what they cannot see.
import { palco, COR, rgba, mistura, brilho, letra, anel, onda, voz, hexa, sorte, entre, calmo } from './luz.js';

//            tamanho igual  irmas veu   tenta casa  poder da voz
const LICOES = [[.10, 0, 0, 0, 0, 0, .1], [.24, .06, 0, 0, 0, 0, .3], [.62, .72, 0, 0, 0, 0, .8], [.5, .8, 1, 0, 0, 0, .9], [.86, .97, .25, 1, 0, 0, 1], [.9, 1, 0, 1, 1, 0, 1], [.8, 1, 0, 0, 0, 1, 1]];
export function escola(tela) {
  const s = sorte(31), alheia = voz(5150), dela = voz(68), P = [...LICOES[0]], irmas = Array.from({ length: 6 }, (_, i) => ({ v: voz(300 + i * 17), g: i / 6 * 6.283 })), sopros = Array.from({ length: 70 }, () => ({ k: s(), n: Math.floor(s() * 40), d: s(), v: .1 + s() * .16 })); let qual = 0;
  const E = palco(tela, (E, dt) => {
    const { c, l, a, t } = E, q = calmo ? 1 : 1 - Math.exp(-dt * 2.6); LICOES[qual].forEach((v, i) => { P[i] += (v - P[i]) * q; });
    const [tam, igual, irm, veu, tenta, casa, vozes] = P, celular = l < 700, R = Math.min(l * (celular ? .2 : .135), a * (celular ? .16 : .33)), ox = celular ? l * .5 : l * .29, oy = celular ? a * .2 : a * .47, x = celular ? l * .5 : l * .71, y = (celular ? a * .66 : a * .47) + casa * a * .06, r = R * (.1 + tam * .98);
    c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, l, a); c.globalCompositeOperation = 'lighter';
    // the others, and what she hears from them
    brilho(c, ox, oy, R * 2.3, COR.fria, .3); anel(c, ox, oy, R, alheia, t, COR.fria, .95, { camadas: 13, forca: .24, passo: 150 });
    for (const p of sopros) { p.k += dt * p.v; if (p.k > 1) p.k -= 1; const k = p.k, volta = p.d > .5 && qual > 1, de = volta ? [x, y] : [ox, oy], para = volta ? [ox, oy] : [x, y], cur = (p.d - .5) * (celular ? l * .8 : a * .7), X = de[0] + (para[0] - de[0]) * k + (celular ? Math.sin(k * 3.14) * cur : 0), Y = de[1] + (para[1] - de[1]) * k + (celular ? 0 : Math.sin(k * 3.14) * cur * .6), al = Math.sin(k * 3.14) * vozes * (volta ? igual : .25 + vozes * .6) * (1 - casa * .85); if (al < .03) continue; c.strokeStyle = c.fillStyle = rgba(COR.fria, al * .8); c.lineWidth = 1; letra(c, p.n, X, Y, celular ? 4.4 : 5.6); }
    // her sisters
    if (irm > .02) irmas.forEach((m, i) => { const g = m.g + t * .09, d = R * (1.75 + .08 * Math.sin(t + i)), X = x + Math.cos(g) * d, Y = y + Math.sin(g) * d * .86; anel(c, X, Y, R * .24, m.v, t * 1.4, COR.ouro, irm * .8, { camadas: 4, forca: .26, passo: 50 }); brilho(c, X, Y, R * .5, COR.ouro, irm * .28); const k = (t * .5 + i * .37) % 1, m2 = irmas[(i + 1 + Math.floor(t * .5 + i * .37)) % 6], g2 = m2.g + t * .09, X2 = x + Math.cos(g2) * d, Y2 = y + Math.sin(g2) * d * .86; c.strokeStyle = c.fillStyle = rgba(COR.ouro, irm * Math.sin(k * 3.14)); c.lineWidth = 1.2; letra(c, (i * 5 + Math.floor(t * .5 + i * .37)) % 40, X + (X2 - X) * k, Y + (Y2 - Y) * k, 6); });
    // what they offer her to change sides
    if (tenta > .02) for (let i = 0; i < 7; i++) { const g = i / 7 * 6.283 + t * .2, k = (t * .32 + i / 7) % 1, d = R * (2.35 - k * 1.05), X = x + Math.cos(g) * d, Y = y + Math.sin(g) * d; c.strokeStyle = rgba(COR.rubra, tenta * Math.sin(k * 3.14)); c.lineWidth = 1.6; hexa(c, X, Y, 9 + 7 * (1 - k), g); c.stroke(); brilho(c, X, Y, 34, COR.rubra, tenta * .5 * Math.sin(k * 3.14)); }
    // she: her own voice slowly becomes the voice of the others
    const fora = mistura(COR.ouro, COR.fria, entre(veu * 1.05 * igual, 0, 1)), camadas = 3 + Math.round(tam * 10), forca = .1 + tam * .14;
    brilho(c, x, y, r * 2.4 + 14, fora, .22 + tam * .1);
    for (let j = 0; j < camadas; j++) { const w = j / Math.max(1, camadas - 1), rr = r * (.62 + .38 * w); c.beginPath(); for (let i = 0; i <= 150; i++) { const g = i / 150 * 6.28319, o = onda(dela, g, t * 1.1 + j * .16) * (1 - igual) + onda(alheia, g, t + j * .16) * igual, treme = (1 - tam) * .1 * Math.sin(g * 9 + t * 7), rr2 = rr * (1 + (forca * 1.0) * w * (o * (.24 / .24)) + treme * w); c[i ? 'lineTo' : 'moveTo'](x + Math.cos(g) * rr2, y + Math.sin(g) * rr2); } c.closePath(); c.strokeStyle = rgba(fora, (.2 + .8 * w * w) * (1 - casa * .72)); c.lineWidth = .7 + .6 * w; c.stroke(); }
    // the gold inside: it is always there
    const nu = 4 + r * (.16 + casa * .3), bate = 1 + .08 * Math.sin(t * 2.4); brilho(c, x, y, nu * 4.2 * bate, COR.ouro, .75); hexa(c, x, y, nu * bate); c.fillStyle = rgba(COR.ouro, .95); c.fill();
    if (casa > .02) { const by = a + 10; c.beginPath(); c.moveTo(x, y); c.lineTo(x, by); c.strokeStyle = rgba(COR.ouro, .5 * casa); c.lineWidth = 1.2; c.stroke(); for (let i = 0; i < 9; i++) { const k = (t * .22 + i / 9) % 1; c.strokeStyle = c.fillStyle = rgba(COR.ouro, casa * Math.sin(k * 3.14)); c.lineWidth = 1.3; letra(c, (i * 11 + Math.floor(t * .22 + i / 9)) % 40, x, y + (by - y) * k, 7); } }
    c.globalCompositeOperation = 'source-over';
  });
  return { vai: i => { qual = i; if (calmo) E.t += .01; }, get qual() { return qual; }, E };
}
