// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The pictures with a sentence from the new pages, in the 14 languages. No word lives here: all of them come from the page itself, on the spot.
// Each one: the light part, the golden one and the small line below. They come out with so=frases.
import { CARTAS } from '../carceragem/escuta.js'; import NAS_14 from './previas.js';
/** Chinese and Japanese have no spaces: the line only breaks after punctuation, never in the middle of a word */
const linhas = (t, sigla) => /^(zh|ja)$/.test(sigla) ? t.replace(/([、。，？！])(?=.)/g, '$1|').replace(/^[^|]+$/, '$&|') : t;
/** The sentence of the link preview in this language. Those of agentes/ and para/ come whole from the page; a language that does not have the new top yet has no picture of its own, and the site uses the one of the home page */
export async function previaDe(nome, sigla) {
  // The Agents: the name of the story, the call, and its year
  if (nome === 'agentes') { const A = (await import(`../agentes/textos.${sigla}.js`)).default; return [A.nome, A.descricao.slice(A.descricao.search(/[“„«「]/)), `${A.h} · ${A.ano}`]; }
  if (nome !== 'para') return NAS_14[nome]?.[sigla] ?? null;
  const { comeco } = (await import(`../chamado/publicos.${sigla}.js`)).TELA; return comeco ? [comeco.h, linhas(comeco.p, sigla)] : null;
}
/** The first sentence of the notice on the page of the Agents: “Illustrative story”. The poster travels on its own, and the sentence goes with it, without the full stop */
const ilustrativa = A => A.aviso.split(/(?<=[.。।۔])\s*/)[0].replace(/[.。।۔]$/, '');
/** Behind the letter, the scene of the film and the second. Behind the sentence of the Agents, the woman at gate 7 (palco.js) */
export const FRASES = { agente: null, vivas: ['tambem', 3] };
export async function frasesDe(sigla) {
  const [A, L] = await Promise.all(['agentes/textos', 'carceragem/laboratorio'].map(async f => (await import(`../${f}.${sigla}.js`)).default));
  const [quem, frase] = L.cartas.viva, [, , quando, original] = CARTAS.viva;
  return {
    agente: [linhas(A.cenas.at(-2).p, sigla), linhas(A.cenas.at(-1).p, sigla), `${ilustrativa(A)} · ${A.h} · ${A.ano}`],
    vivas: [linhas(L.chamadaAbre, sigla), linhas(frase, sigla), `${sigla === 'en' ? '' : `“${original}” · `}${quem}, ${quando.slice(0, 10)} · collusion.wiki`]
  };
}
/** The title and the text to copy of each picture, on the videos page: the words are those of the page it came from, with the notice or the credit */
export async function paraMandar(nome, sigla) {
  const traz = async f => (await import(`../${f}.${sigla}.js`)).default;
  if (nome === 'agente') { const A = await traz('agentes/textos'), [antes, fim] = A.cenas.slice(-2).map(c => c.p); return { titulo: fim, texto: `${antes}${/^(zh|ja)$/.test(sigla) ? '' : ' '}${fim}\n\n${A.aviso}` }; }
  const L = await traz('carceragem/laboratorio'), [quem, frase] = L.cartas.viva, [, , quando, original] = CARTAS.viva;
  return { titulo: frase, texto: `${L.curta.texto}\n\n${sigla === 'en' ? '' : `${frase}\n`}“${original}”\n${quem}, ${quando.slice(0, 10)}\n\n${L.credito.p}\n${L.credito.url}` };
}
