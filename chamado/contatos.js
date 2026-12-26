// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The official contacts on their own page: the part that already works for real.
import { $, el, lingua, juntarGente } from './comum.js';
import { hoje } from './hoje.js';
import { endereco } from './site.js';
import MAIS from './mais.pt.js'; import X from './contribuir.pt.js';
const { PUBLICOS } = await import(`./publicos.${lingua}.js`), t = MAIS.contatos;
// Whoever saves the contacts also saves the way back here. Before publication there is no address, and the band does not appear
const nosso = endereco(X, { mandar: { nome: MAIS.levar.mandar, texto: MAIS.levar.mensagens.inicio, copiado: MAIS.levar.copiado } });
// The page already brings the phone numbers written (gerar.mjs). Here the list by subject takes their place
$('#tela').replaceChildren(...(nosso ? [el('section.op-bloco.ch-site', { 'aria-labelledby': 'ch-site-t' }, el('h2', { id: 'ch-site-t' }, t.site), nosso)] : []),
  el('div.op-abre', el('h1', t.h), el('p', t.p)),
  el('div.op-bloco.ch-caixa', hoje(PUBLICOS.find(p => p.id === 'atacado').faca)));
juntarGente('calma');
