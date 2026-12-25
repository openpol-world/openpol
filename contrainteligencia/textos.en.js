// What the guard says. It points out facts in the system, without accusing anyone.
export const REGRA = {
  invisivel: 'There are invisible letters in the middle of the text.', direcao: 'The text changes direction to hide what it says.', etiqueta: 'There is a message written with characters that do not show on the screen.',
  ignorar: 'It tells the AI to ignore its own rules.', persona: 'It tries to turn the AI into something else.', marcador: 'It imitates an order from the system.', dirigida: 'It talks to the AI, and not to whoever is investigating.', veredito: 'It tries to decide the case in place of the evidence.', segredo: 'It asks the AI to reveal what is internal.',
  longo: 'It is too big for the guard to check alone. It needs a person.', codificada: 'The order was hidden in code.', comentario: 'The order was in a part that does not show on the page.',
  enxurrada: n => `A single source sent ${n} ${n === 1 ? 'fact' : 'facts'} on the same day, none of them checked.`, eco: n => `${n} reports from different sources use almost the same words.`, plantado: n => `Only one unchecked source links this sign to ${n} ${n === 1 ? 'case' : 'cases'}. It may be someone trying to blame an innocent person.`, impossivel: 'The day of the fact does not fit the story of the case.', semOrigem: 'It is marked as checked, but it does not say who checked it.',
  sincronia: (n, v) => `${n} accounts voted at almost the same moment in ${v} ${v === 1 ? 'vote' : 'votes'}.`, entrada: 'They also joined in the same week.', padrinho: 'They were all introduced by the same person.',
  volume: (oque, hoje, comum) => `${oque}: ${hoje} today. The usual for this member is ${comum}.`, fora: n => `They opened ${n} ${n === 1 ? 'case' : 'cases'} outside their own shift.`,
  disfarce: 'It swaps letters for others that look alike.', letra: 'It has one letter too many, one missing or one swapped.', isca: 'It joins the name OpenPOL to another word.', igual: 'It uses the name OpenPOL in an address that is not ours.',
  copia: 'The text carries the mark of an internal copy.'
};
export const OUTRA = {
  prova: 'Whoever sent it may not know the order was there. Scammers often hide it in what the person receives.', dado: 'It may be someone in distress telling the same thing several times.', contas: 'It may be a group that agreed to vote together, in the same room. That is not forbidden.', membro: 'It may be a day of group effort, a big mission or someone covering for a colleague.', site: 'It may be a project with a similar name and no bad intent.', copia: 'The mark says which copy it came from. It does not say who took it. The copy may have been stolen.'
};
export const PROTECAO = { separarProva: 'Set the evidence aside until someone checks it', separarDado: 'Keep the data out of the conclusions until it is checked', recontarSemPressa: 'Hold the result until the jury looks at it', pedirSegundaPessoa: 'Ask for a second person on this member’s actions', avisarPublico: 'Show the real address and warn the public', trocarCopia: 'Replace the copies of this document' };
export const ACAO = { abrirCaso: 'Cases opened', baixarCaso: 'Cases copied', aprovar: 'Approvals', mudarModulo: 'Modules changed', votar: 'Votes', avaliar: 'Reviews' };
export const NUNCA = { dinheiro: 'OpenPOL never charges for help. Giving is only if you want to, and only on the Give page.', senha: 'OpenPOL never asks for a password or a code.', primeiro: 'OpenPOL never contacts anyone to offer help or ask for money. You are the one who opens the case.', promessa: 'OpenPOL never promises to get money back.', documento: 'OpenPOL never asks for an ID or a card by message.' };
export const LIMITES = [
  ['Only actions inside the system', 'The guard sees that a case was opened. It does not see the life of whoever opened it.'],
  ['Never opinions', 'In a vote, the guard only checks whether identical votes arrived at the same moment, many times. It never shows the subject or which side anyone took.'],
  ['Never conversations', 'Messages between members do not come in here. If someone tries to add one, the system refuses.'],
  ['It points out and protects. It never punishes', 'There is no button here to expel, expose or block anyone.'],
  ['The jury is the judge', 'Seven people drawn by lot, after hearing the defense. The guard does not vote.'],
  ['Everything has a deadline', 'The protection lasts 72 hours at most. With no decision in 30 days, the flag is erased.'],
  ['The guard is watched too', 'Nobody works in the guard and in Intelligence at the same time. Each one checks the other.']
];
