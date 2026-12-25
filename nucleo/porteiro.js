// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Gatekeeper: the smallest and most watched piece of the system. What is not on this list does not exist.
import { examinar } from './pericia.js';
export const ACOES = Object.freeze({
  orientar: 'baixo', contarPrazo: 'baixo', avisarQuemPodeSerProximo: 'publico', relogioPublico: 'publico',
  notificacao: 'medio', recurso: 'medio', relatoParaAutoridade: 'medio', dossieColetivo: 'alto', apoioEmCrise: 'alto', acusacao: 'alto'
});
export const JURI = Object.freeze({ cadeiras: 7, votos: 5 });
// With the brake pulled, existing protection continues. Anything new only goes out with a person behind it: signature or jury.
const JA_PROTEGE = new Set(['contarPrazo']);
export function pedir(acao, caso, { seguro = false } = {}) {
  const falta = [], risco = Object.hasOwn(ACOES, acao?.tipo ?? '') ? ACOES[acao.tipo] : null;
  if (!risco) return { liberada: false, risco: null, falta: ['Esta ação não existe na OpenPOL.'] };
  if (!caso || acao.caso !== caso.id) falta.push('Não há um caso aberto por trás deste pedido.');
  else if (!caso.autorizado) falta.push('Quem foi atacado ainda não autorizou.');
  if (risco !== 'baixo') {
    falta.push(...examinar(caso, acao.prova, { acusa: acao.tipo === 'acusacao' }).falta);
    if (acao.contraditorio?.resistiu !== true) falta.push('A Perícia ainda não tentou derrubar a prova, ou derrubou.');
  }
  if (risco === 'medio' && acao.assinada !== true) falta.push('Falta a assinatura de quem foi atacado.');
  if (seguro && ['baixo', 'publico'].includes(risco) && !JA_PROTEGE.has(acao.tipo) && acao.assinada !== true) falta.push('A IA está em modo seguro. Nada novo sai sem a assinatura de uma pessoa.');
  if (risco === 'alto') {
    const votos = new Map((acao.juri ?? []).filter(v => v?.membro && v.sorteado === true).map(v => [v.membro, v.voto]));
    if (votos.size !== JURI.cadeiras) falta.push(`O júri precisa de ${JURI.cadeiras} pessoas sorteadas.`);
    if ([...votos.values()].filter(v => v === 'sim').length < JURI.votos) falta.push(`O júri precisa de ${JURI.votos} votos.`);
  }
  return { liberada: falta.length === 0, risco, falta };
}
