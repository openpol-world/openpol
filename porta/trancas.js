// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The three locks of a case that ends at the Station: the name of each one, what happened, and whether one is missing.
import { h } from './tela.js';
import D from './denuncia.js';
/** A block with the three locks of the case. Without the text of that case, or that language, there is no block */
export function trancasDe(id) {
  const c = D.casa?.casos[id]; if (!c) return null; const gira = n => c.aberta !== n;
  return h('div.dg-trancas', h('h3', D.casa.titulo), h('ol', c.diz.map((texto, n) => h(`li${gira(n) ? '' : '.dg-aberta'}`, h('b', (gira(n) ? D.trancas.nomes : D.trancas.faltam)[n]), ' ', h('span', texto)))), c.aberta !== undefined && h('p.dg-falta', D.casa.aberto));
}
