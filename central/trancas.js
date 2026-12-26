// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The three locks of the example cases that ended. The name of each one is that of the rules (GOVERNANCE) and of Report: do not change it here without changing it there.
// One line per lock: [what happened, missing?]. A language that is not here does not show the block. To translate, copy a language and change only the sentences.
export const TRANCAS = {
  pt: { titulo: 'Um caso só fecha com três trancas', nomes: ['A vítima está salva.', 'Quem fez respondeu.', 'Não acontece de novo.'], faltam: ['A vítima ainda não está salva.', 'Quem fez ainda não respondeu.', 'Ainda pode acontecer de novo.'], falta: 'Falta', aberto: 'Quem foi atacado já confirmou a solução. Nós ficamos até as três girarem.', casos: {
    4990: [['O número voltou, e a padaria atendeu o primeiro pedido da manhã.'], ['Seguimos atrás de quem levou o número.', true], ['O número está sob vigia.', true]],
    4801: [['A conta voltou para a oficina no dia 3.'], ['40 dias depois, quem tomou a conta responde na Justiça.'], ['Um ano depois, tentaram de novo na mesma oficina. Não passaram.']],
    4766: [['O vídeo saiu do ar em todas as plataformas.'], ['45 dias depois, quem fez o vídeo e quem pagou por ele respondem na Justiça.'], ['Um ano depois, 2 cópias tentaram subir. Caíram antes de alguém ver.']]
  } },
  en: { titulo: 'A case closes only with three locks', nomes: ['The victim is safe.', 'Whoever did it has answered for it.', 'It will not happen again.'], faltam: ['The victim is not safe yet.', 'Whoever did it has not answered for it yet.', 'It can still happen again.'], falta: 'Missing', aberto: 'Whoever was attacked has confirmed the solution. We stay until all three turn.', casos: {
    4990: [['The number is back, and the bakery took the first order of the morning.'], ['We are still after whoever took the number.', true], ['The number is under watch.', true]],
    4801: [['The repair shop had its account back on day 3.'], ['40 days later, whoever took the account is answering in court.'], ['One year later, they tried the same shop again. They did not get in.']],
    4766: [['The video is down on every platform.'], ['45 days later, whoever made the video and whoever paid for it are answering in court.'], ['One year later, 2 copies tried to go up. They came down before anyone saw them.']]
  } }
};
/** { titulo, linhas: [[name, text, missing]], aberto } of the case, or null if it has not ended or the language does not have the sentences yet */
export function trancasDo(caso, lingua) {
  const L = TRANCAS[lingua.split('-')[0]], c = caso.estado === 'solucionado' && L?.casos[caso.numero]; if (!c) return null;
  return { titulo: L.titulo, falta: L.falta, linhas: c.map(([texto, falta], i) => [(falta ? L.faltam : L.nomes)[i], texto, falta === true]), aberto: c.some(x => x[1]) ? L.aberto : null };
}
