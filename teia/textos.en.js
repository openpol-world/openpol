// The texts of the Web: the map of what links one case to another
import { LINGUA } from '../idiomas/tr.js';
export const T = {
  verCasos: n => n === 1 ? 'See the case' : `See the ${n} cases`,
  exemplo: 'Example. No case, account or place is real. The links are worked out now, on your device.',
  titulo: 'What links one case to another', frase: 'Each dot is a case. When two cases leave the same mark, the AI links them and shows how it got there.',
  formar: 'Watch the Web take shape', parar: 'Stop', mapa: 'Map of links between the cases', tempo: 'Go back in time', hoje: 'Today',
  ha: d => d === 0 ? 'Today' : d === 1 ? '1 day ago' : `${d.toLocaleString(LINGUA)} days ago`,
  conta: (c, s) => `${c} ${c === 1 ? 'case' : 'cases'}, ${s} solved`, resolvido: d => d === 1 ? 'Solved on the same day' : `Solved in ${d} days`, sabia: d => d === 0 ? 'What the AI knows today' : `What the AI knew ${d === 1 ? 'yesterday' : `${d} days ago`}`, nada: 'Nothing in common yet. Each new case leaves alerts, and the AI waits.',
  entrou: 'New case', semLigacao: 'Nothing in common with the others, for now.', ligou: (n, tipos) => `Linked to ${n} ${n === 1 ? 'case' : 'cases'}: ${tipos}.`, acordou: (n, d) => `It woke up case ${n}, which had been waiting for ${d} ${String(d) === '1' ? 'day' : 'days'}.`,
  legenda: 'How to read the map', leg: [['caso', 'Open case'], ['solucionado', 'Solved case'], ['sinal', 'Mark in common'], ['caminho', 'Chosen path'], ['comum', 'Link knocked down']],
  formando: 'The Web is taking shape', comoLer: ['Each light that comes on is a new case.', 'The open circle closes when whoever was attacked confirms the solution.', 'The line appears when two cases leave the same mark.'], noMapa: 'Back to the map',
  conclusoes: 'What the AI concluded', conclusoesFrase: 'Every conclusion went through Forensics, the team that tries to prove us wrong.', todas: 'See all the conclusions',
  caminho: 'The path to the facts', fatos: 'The facts', marcas: 'What repeats', tentou: 'Forensics tried to knock it down', provaria: 'What would prove it', derrubaria: 'What would knock it down',
  resultado: { resistiu: 'Held up', derruba: 'Knocked down', falta: 'Not enough evidence', pesa: 'Less certain' }, parecido: 'Not identical, but similar', igual: 'Identical', gancho: 'Alert left in the case',
  aviso: 'Who needs a warning', onde: 'Where', passado: p => `We tested this estimate on the past: it was right ${p.certos} out of ${p.vezes} ${p.vezes === 1 ? 'time' : 'times'}.`, observar: 'What to watch for', pedir: 'Ask the Gatekeeper to send the warning', liberou: 'The Gatekeeper checked the keys and released this warning. As this is an example, nothing was sent.', recusou: 'The Gatekeeper did not release it.',
  caso: n => `Case ${n.toLocaleString(LINGUA)}`, dia: d => `Day ${d.toLocaleString(LINGUA)}`, fazParte: 'Part of', sozinho: 'No links to other cases.', apareceu: 'Where it appeared', comum: 'Many people use this service. That is why it does not link anyone.',
  perguntar: 'What it answers, and what it refuses', perguntarFrase: 'Intelligence talks about attacks. Never about people. Choose an example question.', exemplos: ['What do these cases have in common?', 'Who should we warn?', 'Who is the owner of this account?'],
  respostas: { ligar: n => `I found ${n} ${n === 1 ? 'conclusion' : 'conclusions'} that held up. The strongest one is open next to the map.`, proximo: 'This is the warning with the estimate that has been right most often so far.', porque: 'This is the full path of the strongest conclusion, from the fact to the end.', hipoteses: 'These links do not have enough evidence yet. I opened one of them.', nenhuma: 'None is open right now.' }, podemos: 'What I can do',
  lista: 'The same Web, as a list', listaFrase: 'Everything on the map, in text.', familia: (n, c) => `${c}: ${n} ${n === 1 ? 'case' : 'cases'}`, juntos: 'What they have in common', sozinhos: 'Cases with no link to others', erro: 'The Web did not open. Reload the page.'
};
export const CRIME = { 'video-falso': 'Fake video', 'conta-tomada': 'Stolen account', 'sistema-parado': 'System outage', 'odio-coordenado': 'Coordinated hate' };
