// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Drawing of the three keys: a case in the core, the evidence put to the test, the jury of seven with five votes.
import { prepararLuz } from './escudo.js';
import { hexagono, anel } from './hex.js';
import { JURI } from '../../nucleo/porteiro.js';
const luz = (x, y, r = 5) => `<circle class="brilho" cx="${x}" cy="${y}" r="${r * 2.1}"/><path class="acesa" d="${hexagono(x, y, r)}"/>`, vaga = (x, y, r = 5) => `<path class="vaga" d="${hexagono(x, y, r)}"/>`;
const desenho = dentro => { prepararLuz(); const d = document.createElement('div'); d.innerHTML = `<svg viewBox="0 0 240 96" aria-hidden="true">${dentro}</svg>`; return d.firstChild; };
export const chaves = [
  () => desenho(anel(1, 27.5).map(([x, y]) => vaga(48 + x, 48 + y, 14)).join('') + luz(48, 48, 14)),
  () => desenho(`<path class="traco" d="M20 50H96M124 50H200" /><path class="traco" d="M188 42L200 50L188 58"/>${luz(16, 50, 9)}${vaga(110, 50, 24)}${luz(110, 50, 12)}${luz(214, 50, 9)}`),
  () => desenho([...anel(0), ...anel(1, 27.5)].slice(0, JURI.cadeiras).map(([x, y], i) => (i < JURI.votos ? luz : vaga)(48 + x, 48 + y, 14)).join(''))
];
