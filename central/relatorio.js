// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Report takes a finished case to who can act. Nothing is sent here: the Gatekeeper decides and the person attacked delivers it.
import { ACOES, JURI, pedir } from '../nucleo/porteiro.js';
import { limpar } from '../nucleo/cartorio.js';
// Where a case can go. The trail, which may lead to a person, goes only to the authority.
export const DESTINOS = Object.freeze({
  autoridade: Object.freeze({ acoes: Object.freeze(['relatoParaAutoridade', 'dossieColetivo', 'acusacao']), trilha: true }),
  plataforma: Object.freeze({ acoes: Object.freeze(['notificacao', 'recurso']), trilha: false }),
  empresa: Object.freeze({ acoes: Object.freeze(['notificacao', 'recurso']), trilha: false })
});
// The report separates what is proven from what is still in doubt, and always says what is not known.
export function escrever(caso, para, tipo) {
  if (!Object.hasOwn(DESTINOS, para ?? '')) throw new Error('A OpenPOL não leva caso para este destino.');
  if (!DESTINOS[para].acoes.includes(tipo)) throw new Error('Este pedido não serve para este destino.');
  const f = c => caso.fatos.filter(x => c(x.confianca)).map(x => ({ id: x.id, dia: x.dia, texto: limpar(x.texto), origem: x.origem }));
  return { caso: caso.id, numero: caso.numero, dia: caso.dia, para, tipo, titulo: limpar(caso.titulo), relato: limpar(caso.relato), provado: f(c => c === 'conferido'), provavel: f(c => c !== 'conferido'),
    naoSabemos: caso.hipoteses.filter(h => h.estado === 'aberta').map(h => limpar(h.texto)), passos: caso.passos.map(p => ({ dia: p.dia, texto: limpar(p.texto) })), trilha: DESTINOS[para].trilha ? caso.ganchos.map(g => g.id) : [] };
}
// The three keys, in the order checked. The state of each comes from the Gatekeeper's rules, never from the screen.
export function chaves(caso, acao) {
  const risco = Object.hasOwn(ACOES, acao.tipo) ? ACOES[acao.tipo] : null, votos = new Map((acao.juri ?? []).filter(v => v.sorteado === true).map(v => [v.membro, v.voto]));
  return [
    { id: 'caso', ok: !!caso && acao.caso === caso.id && caso.autorizado === true },
    { id: 'prova', ok: (acao.prova ?? []).some(id => caso?.fatos.find(f => f.id === id)?.confianca === 'conferido') && acao.contraditorio?.resistiu === true },
    { id: 'gente', de: risco === 'alto' ? 'juri' : risco === 'medio' ? 'assinatura' : null, ok: risco === 'alto' ? votos.size === JURI.cadeiras && [...votos.values()].filter(v => v === 'sim').length >= JURI.votos : risco !== 'medio' || acao.assinada === true }
  ];
}
// Ready means the Gatekeeper released it and the person attacked has the sheet. Sending is not a function here.
export function levar(nucleo, folha, { prova = folha.provado.map(f => f.id), resistiu = false, assinada = false, juri } = {}) {
  const acao = { tipo: folha.tipo, caso: folha.caso, prova, contraditorio: { resistiu }, assinada, juri }, visto = nucleo.parado ? { liberada: false, falta: ['A IA está parada pelo freio.'] } : pedir(acao, nucleo.caso(folha.caso), { seguro: nucleo.modo === 'seguro' }), r = visto.liberada ? nucleo.pedir(acao) : visto;
  return { ...r, chaves: chaves(nucleo.caso(folha.caso), acao), situacao: r.liberada ? 'pronto para entregar' : 'parado' };
}
