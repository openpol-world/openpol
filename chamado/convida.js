// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The first task invitation, for a visitor from a country not yet on the list: help find the right numbers.
// Sentence and country come from porta/falta.js: the device clock tells the place, and nothing leaves the device.
import { el, base, lingua } from './comum.js';
import { fraseQueFalta, LINGUA_DA_FRASE } from '../porta/falta.js';
import R from './recursos.pt.js';
const fala = R.lang.slice(0, 2) === lingua ? {} : { lang: R.lang, dir: 'ltr' };
export function convidaPais() {
  const frase = fraseQueFalta(); if (!frase) return '';
  return el('section.op-bloco.chama.ch-falta-pais', { id: 'falta-pais' }, el('h2', { lang: LINGUA_DA_FRASE, dir: 'ltr' }, frase), el('div', fala, el('p', R.pais.p), el('p.op-nota', R.pais.relogio), el('div.op-botoes', el('a.op-botao.cheio', { href: `${base}casa/#de1` }, R.pais.botao))));
}
export const frasePais = () => LINGUA_DA_FRASE.slice(0, 2) === lingua ? fraseQueFalta() : null;
