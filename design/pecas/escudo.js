// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The case shield: whoever was attacked in the center, one hexagon lit around for each strength received.
import { LINGUA, tr } from '../../idiomas/tr.js';
import { hexagono, anel, macio } from './hex.js';
const PASSO = 27.4, R = 13.2, LUGARES = [...anel(2, PASSO), ...anel(3, PASSO)];
const CENTRO = macio(Array.from({ length: 6 }, (_, i) => [37 * Math.cos(i * Math.PI / 3), 37 * Math.sin(i * Math.PI / 3)]), 5);

export function prepararLuz() {
  if (document.getElementById('op-brilho')) return;
  document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="op-brilho"><stop offset="0" stop-color="#fbe7b0" stop-opacity=".75"/><stop offset=".35" stop-color="#e9cf72" stop-opacity=".24"/><stop offset="1" stop-color="#e9cf72" stop-opacity="0"/></radialGradient><linearGradient id="op-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9cf72"/><stop offset=".5" stop-color="#c59f49"/><stop offset="1" stop-color="#9f7d38"/></linearGradient></defs></svg>');
}

export function escudo({ forca = 0, estado = 'acao', dia = null, palavra = tr('Dia'), nova = false } = {}) {
  prepararLuz();
  const fechado = estado === 'solucionado', acesas = fechado ? LUGARES.length : Math.min(forca, LUGARES.length);
  let svg = `${fechado ? '<circle class="brilho" r="125"/>' : ''}<path class="centro${fechado ? ' fechado' : ''}" d="${CENTRO}"/>`;
  LUGARES.forEach(([x, y], i) => { svg += `<path class="${i < acesas ? 'acesa' : 'vaga'}${nova && i === acesas - 1 ? ' nova' : ''}" d="${hexagono(x, y, R)}"/>`; });
  const e = document.createElement('div'); e.className = 'op-escudo';
  e.innerHTML = `<svg viewBox="-97 -97 194 194" aria-hidden="true">${svg}</svg>`;
  if (dia !== null) { const d = document.createElement('div'), s = document.createElement('span'), b = document.createElement('b'); s.textContent = palavra; b.textContent = dia.toLocaleString(LINGUA); d.append(s, b); e.append(d); }
  return e;
}
