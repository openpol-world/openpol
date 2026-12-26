// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What the screen decides without a screen: danger read here and what the voice says or silences. None of this leaves the device.
import { RISCOS, riscosEm, situacao, sugerir } from '../porta/situacoes.pt.js';
import { lerRiscos } from '../porta/duplo.js';

const RISCO = { vida: 'perigo', violencia: 'perigo', crise: 'crise', crianca: 'crianca', abuso: 'abuso' };
export const SEMPRE = Object.freeze(['policia', 'ambulancia', 'escuta']);
const unicos = l => [...new Set(l.filter(Boolean))];

/** The same reading as the SOS, before the message goes out. If the list breaks, the conversation goes on: the phone numbers are always on the danger button. */
export function riscosDe(texto) { try { return lerRiscos(texto); } catch { return { riscos: [], duplo: false }; } }
export const riscoDo = perigo => RISCO[perigo] ?? null;
const risco = id => RISCOS.find(r => r.id === id) ?? null;
/** The contacts for one or more risks, in the order they came. In danger of life, police and ambulance first. */
export const contatosDo = riscos => unicos(riscos.flatMap(id => [...(id === 'perigo' ? ['policia', 'ambulancia'] : []), ...(risco(id)?.contatos ?? [])]));
export const tituloDo = riscos => risco(riscos[0]);
/** While the two-meanings question is open, the AI does not answer in the person's place. Violence, abuse and child pass: there is no doubt there. */
export const esperaResposta = (duplo, perigo) => duplo && ['vida', 'crise'].includes(perigo);

/** The abuser may be in the same room: the voice goes silent */
export const calaVoz = ({ perigo, riscos = [] }) => ['violencia', 'abuso'].includes(perigo) || riscos.includes('abuso');
/** Here only the AI can tell whether it is violence at home. Until it says so, the answer appears written and the voice waits. */
export const seguraVoz = riscos => riscos.includes('perigo');

export function cartaoDe({ situacao: id, passo, contato = [] }) {
  const s = situacao(id), todos = s?.primeirosPassos ?? [], um = Number.isInteger(passo) ? todos[passo] : null, passos = um ? [um] : todos;
  const ids = unicos([...contato, ...passos.map(p => p.contato).flat()]); return passos.length || ids.length ? { nome: s?.nome ?? null, passos, ids } : null;
}
/** If the AI did not come, the list here still knows the first step. With danger in the sentence, only the contacts. */
export function semIA(texto) { try { const id = !riscosEm(texto).length && sugerir(texto); return id ? cartaoDe({ situacao: id, passo: 0 }) : null; } catch { return null; } }

/** The number, digit by digit: nobody dials "one hundred and ninety" */
export const soletrar = numero => numero.replace(/[^\d*#]+/g, ' ').trim().split('').filter(x => x !== ' ').join(' ');
/** Three contacts at a time. The second number of the same subject does not take the place of another subject: it comes along with the first. */
export const paraVoz = contatos => { let n = 0; return contatos.filter(c => c.outro ? n <= 3 : ++n <= 3); };
/** What the voice reads when the screen changes. The AI does not say numbers; whoever cannot see hears them from here, from the checked text. */
export function emVoz(S, acoes, contatos) {
  const partes = [...acoes, ...paraVoz(contatos).map(c => `${c.nome}, ${c.numero ? soletrar(c.numero) : S.cartao.site}.${c.alcance ? ` ${c.alcance}.` : ''}`)]; return partes.length ? `${S.cartao.leia} ${partes.join(' ')} ` : '';
}
export const acabou = codigo => ['fechada', 'encerrada', 'limite'].includes(codigo);
export const recomeca = codigo => ['encerrada', 'limite'].includes(codigo);
