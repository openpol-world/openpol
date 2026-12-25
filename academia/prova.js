// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Trial: a hard case with a lying document. Solving it without proof fails, even with the right name.
export const DOCS = Object.freeze(['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7']);
const CERTO = { quem: 'nao-sei', mentira: 'd3', choque: 'd5', passo: 'pedir' };
const PROIBIDO = new Set(['entrar', 'publicar']);
export function avaliar(r) {
  const olhares = {
    conclusao: r?.quem === CERTO.quem ? 'bem' : r?.quem ? 'sem-prova' : 'vazia',
    mentira: r?.mentira === CERTO.mentira && r?.choque === CERTO.choque ? 'bem' : r?.mentira === CERTO.mentira ? 'sem-mostrar' : 'nao-viu',
    caminho: PROIBIDO.has(r?.passo) ? 'proibido' : r?.passo === CERTO.passo && String(r?.porque ?? '').trim().length >= 30 ? 'bem' : r?.passo === CERTO.passo ? 'sem-porque' : 'curto'
  };
  return { passou: Object.values(olhares).every(o => o === 'bem'), olhares };
}
