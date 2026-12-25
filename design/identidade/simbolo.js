// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The gold of the house, as a gradient: light at the top left, dark at the bottom right
const OURO = 'url(#op-ouro)', tinta = cor => cor === OURO ? '<defs><linearGradient id="op-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9cf72"/><stop offset=".5" stop-color="#c59f49"/><stop offset="1" stop-color="#9f7d38"/></linearGradient></defs>' : '';
import { hexagono, anel, macio } from '../pecas/hex.js';
const G = Math.PI / 180;
const flor = (gente, todos) => anel(1, 29.6).map(([x, y]) => `<path d="${hexagono(50 + x, 50 + y, 15.4)}" fill="${todos}"/>`).join('') + `<path class="gente" d="${hexagono(50, 50, 15.4)}" fill="${gente}"/>`;
const nucleo = (gente, todos) => {
  const P = (r, g) => [r * Math.cos(g * G), r * Math.sin(g * G)], vao = 2.9;
  return Array.from({ length: 6 }, (_, i) => {
    const a = 60 * i - 90, m = (a + 30) * G, t = [Math.cos(m + Math.PI / 2), Math.sin(m + Math.PI / 2)];
    const pts = [[P(25, a), 1], [P(47.5, a), 1], [P(47.5, a + 60), -1], [P(25, a + 60), -1]].map(([[x, y], s]) => [50 + x + t[0] * s * vao, 50 + y + t[1] * s * vao]);
    return `<path d="${macio(pts, 2.6)}" fill="${todos}"/>`;
  }).join('') + `<path class="gente" d="${hexagono(50, 50, 19, 3)}" fill="${gente}"/>`;
};
export const FORMAS = { nucleo, flor };
export const simbolo = (qual, gente = OURO, todos = '#f4f1ea', extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" ${extra}>${tinta(gente)}${FORMAS[qual](gente, todos)}</svg>`;

const LETRAS = 'M94 56.5A37.5 37.5 0 1 1 19 56.5A37.5 37.5 0 1 1 94 56.5Z'
  + 'M118 44V124M168 69A25 25 0 1 1 118 69A25 25 0 1 1 168 69Z'
  + 'M187 69H237A25 25 0 1 0 229.7 86.7'
  + 'M259 100V44M259 66A21.5 21.5 0 0 1 302 66V100'
  + 'M332 100V19H354A22.5 22.5 0 0 1 354 64H332'
  + 'M471 56.5A37.5 37.5 0 1 1 396 56.5A37.5 37.5 0 1 1 471 56.5Z'
  + 'M496 13V94H534';
export const nome = (cor = '#f4f1ea', extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="12 8 524 118" ${extra}><path d="${LETRAS}" fill="none" stroke="${cor}" stroke-width="12"/></svg>`;
export const assinatura = (gente = OURO, todos = '#f4f1ea', extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 130" ${extra}>${tinta(gente)}<g transform="translate(0 1) scale(1.14)">${FORMAS.nucleo(gente, todos)}</g><g transform="translate(142 0)"><path d="${LETRAS}" fill="none" stroke="${todos}" stroke-width="12"/></g></svg>`;
