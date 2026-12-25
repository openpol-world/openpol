// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The official contacts on their own page: the part that already works for real.
import { $, el, lingua, juntarGente } from './comum.js';
import { hoje } from './hoje.js';
import MAIS from './mais.pt.js';
const { PUBLICOS } = await import(`./publicos.${lingua}.js`), t = MAIS.contatos;
$('#tela').replaceChildren(
  el('div.op-abre', el('h1', t.h), el('p', t.p)),
  el('div.op-bloco.ch-caixa', hoje(PUBLICOS.find(p => p.id === 'atacado').faca)));
juntarGente('calma');
