// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The limits of the guard, written in code so nobody has to trust the goodwill of whoever watches.
import { OUTRA } from './textos.pt.js';
export class ForaDoLimite extends Error {}
// Only these fields get in. What is not on the list is rejected, not ignored, so that abuse shows.
export const CAMPOS = Object.freeze(['membro', 'acao', 'alvo', 'dia', 'doTurno', 'votacao', 'igual', 'escolha', 'segundos', 'entrouDia', 'padrinho']);
export const ACOES = Object.freeze(['abrirCaso', 'baixarCaso', 'aprovar', 'mudarModulo', 'votar', 'avaliar']);
// Everything the guard can do. Punishing, expelling, exposing and blocking are not here, so they do not exist.
export const PROTECOES = Object.freeze({ separarProva: 'prova', separarDado: 'dado', recontarSemPressa: 'contas', pedirSegundaPessoa: 'membro', avisarPublico: 'site', trocarCopia: 'copia' });
export const PRAZO = Object.freeze({ protecaoHoras: 72, apontamentoDias: 30, defesaDias: 7 });

export function conferirEvento(e) {
  for (const k of Object.keys(e ?? {})) if (!CAMPOS.includes(k)) throw new ForaDoLimite(`A guarda não pode olhar "${k}".`);
  if (e?.acao !== undefined && !ACOES.includes(e.acao)) throw new ForaDoLimite(`A guarda não acompanha "${e.acao}".`);
  if (e?.dia !== undefined && !Number.isInteger(e.dia)) throw new ForaDoLimite('A guarda vê o dia, nunca a hora em que alguém trabalha.');
  return e;
}
export function apontar({ id, alvo, regras, protecao, grau = 'olhar' }) {
  if (!Object.hasOwn(PROTECOES, protecao)) throw new ForaDoLimite(`"${protecao}" não existe. A guarda aponta e protege, nunca pune.`);
  if (PROTECOES[protecao] !== alvo?.tipo) throw new ForaDoLimite('Esta proteção não serve para este alvo.');
  if (!regras?.length) throw new ForaDoLimite('Apontamento sem motivo não existe.');
  return Object.freeze({ id, alvo: Object.freeze({ ...alvo }), grau, regras: Object.freeze(regras.map(r => Object.freeze(r))), outra: OUTRA[alvo.tipo], protecao, horas: PRAZO.protecaoHoras, apagaEmDias: PRAZO.apontamentoDias, precisaDeJuri: ['membro', 'contas'].includes(alvo.tipo) });
}
export const venceu = (dias, decidido = false) => !decidido && dias >= PRAZO.apontamentoDias;
// Nobody works in both. Returns whoever is on both lists; empty is correct.
export const quemEstaNasDuas = (inteligencia, contra) => { const a = new Set(inteligencia); return [...new Set(contra)].filter(m => a.has(m)); };
