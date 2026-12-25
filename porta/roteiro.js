// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Which steps come, and in what order. Pure rule, no screen: the same request always gives the same path.
export const OQUE = ['imagem', 'ameaca', 'corpo', 'outra'], AUTOR = ['longe', 'conhecido', 'casa', 'naosei'];
/** When the danger may be nearby, no step sends the person to the family, asks for evidence or says to block. */
export const perto = ({ oque, autor }) => oque === 'corpo' || autor === 'casa';
/** If it comes from home, or the person cannot say, the adult must be from outside the home. */
const deFora = ({ autor }) => ['casa', 'naosei'].includes(autor);
export function passosDe(r) {
  if (!['eu', 'ajudo'].includes(r?.quem) || !OQUE.includes(r.oque) || !AUTOR.includes(r.autor)) throw new Error('fora-da-lista');
  const eu = r.quem === 'eu', imagem = r.oque === 'imagem';
  if (perto(r)) return ['culpaPerto', 'perigo', 'silencio', 'linha', eu && (deFora(r) ? 'adultoFora' : 'adultoOutra'), imagem && 'codigo', 'fimPerto'].filter(Boolean);
  if (r.oque === 'outra') return ['ouvir', 'linhaOutra', eu && (deFora(r) ? 'adultoFora' : 'adultoOutra'), 'fimPerto'].filter(Boolean);
  const adulto = eu && (r.autor === 'naosei' ? 'adultoOutra' : 'adulto');
  return ['culpa', 'pare', adulto, 'provas', 'naoapague', 'perguntas', 'plataforma', imagem && 'codigo', 'policia', eu && !r.contou && 'adultoFim', 'fim'].filter(Boolean);
}
/** Online registration requires an adult in some countries, so it only shows to whoever is helping. */
export const contatosDe = (passo, quem) => ({ perigo: ['policia', 'ambulancia'], linha: ['crianca', 'crianca-escrita', 'ajuda'], linhaOutra: ['crianca', 'crianca-escrita', 'ajuda'], policia: quem === 'eu' ? ['crianca', 'abuso', 'crianca-escrita'] : ['crianca', 'abuso', 'crianca-escrita', 'policia-federal', 'boletim'] })[passo] ?? [];
/** The contacts that each answer to the helping adult puts on the screen */
export const DUVIDAS = { morrer: ['escuta', 'ambulancia'], encontro: ['policia'], calada: ['crianca'], responder: ['policia'], paguei: [], circulou: ['crianca', 'abuso'], apagar: [], falar: ['policia'], escola: ['crianca'], policia: ['policia', 'policia-federal', 'boletim'], outra: ['crianca', 'crianca-escrita', 'ajuda'] };
