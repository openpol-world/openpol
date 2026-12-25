// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Before going to GitHub: why GitHub, the way there, and the steps for someone without an account. It serves the "I want this one" window (sem-conta.js) and the idea card, in the sprout (contribuir.js).
// It imports nothing from comum.js: the corner button lives on pages that do not have the program of the call
import { el } from '../teia/pecas.js';
import S from './sem-conta.pt.js';
import MAIS from './mais.pt.js';
export function escolha(vai) {
  const { criar: C, quero: Q } = S, fala = S.lang.slice(0, 2) === document.documentElement.lang.slice(0, 2) ? {} : { lang: S.lang, dir: 'ltr' };
  // The click on a link does not reach the card, which would close: whoever creates an account comes back to this same button
  const abre = (rotulo, href, classe = '') => el(`a.op-botao${classe}`, { href, target: '_blank', rel: 'noreferrer noopener', onclick: e => e.stopPropagation() }, rotulo, el('span.so-leitor', ` (${MAIS.levar.nova})`));
  const passos = el('div.ch-quero', { hidden: true, tabindex: '-1', style: 'margin-top:1.4rem', ...fala }, el('h3', C.h), el('p.op-suave', C.p), el('p.op-suave', C.idade),
    el('ol', { style: 'display:grid;gap:.6rem;margin-top:.9rem;padding-inline-start:1.5rem' }, [...C.passos.slice(0, 3), Q.volte].map(x => el('li', x))), el('div.op-botoes', abre(C.botao, 'https://github.com/signup')));
  const nao = el('button.op-botao', { type: 'button', onclick: () => { passos.hidden = false; nao.remove(); passos.focus(); } }, Q.nao);
  return [el('p.op-suave', fala, Q.p), el('div.op-botoes', fala, abre(Q.abrir, vai, '.cheio'), nao), passos];
}
