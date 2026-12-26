// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// A proposal: the vote opens the instant it arrives, with a short deadline; whoever is absent blocks nothing.
import { Urna } from './urna.js';
import { lados, apurar, minimoDeVotos } from './acordo.js';
import { contam } from './marco.js';
// In hours. A common matter lasts a full day, so all time zones have theirs. Changing a rule lasts three.
export const PRAZOS = Object.freeze({ comum: 24, regra: 72, mais: 24 });
export const ASSUNTOS = Object.freeze(['trabalho', 'dinheiro', 'modulos', 'academia', 'conselho']);
// The Council's power, and who holds the vault keys, is always a rule change, with 72 hours and the minimum number of votes. If there are not enough people, the Council does not decide in place of the members.
export const DOS_MEMBROS = Object.freeze(['conselho', 'chaves']);
// Rules, vault and keys must pass twice: among all counted votes and among those who worked.
export const DUAS_VEZES = Object.freeze([...DOS_MEMBROS, 'dinheiro']);
// What no majority changes. It is not on the list of matters and there is no other way.
export const INTOCAVEIS = Object.freeze(['atacar', 'vender', 'servir', 'dono', 'sozinho', 'moeda']);
// The founders' seat has one way out, and it is not a vote of the members: every other seat of the Council says yes (saidaDosAncioes, in cadeiras.js).
export const SO_AS_CADEIRAS = 'cadeira-dos-ancioes';
export class Proposta {
  #esticou = false;
  constructor({ id, assunto, tipo = 'regra', titulo, texto, autor, desde, gente, registro, historico = [], urgente = false, cupula = [], vota, ordem = [] }) {
    if (INTOCAVEIS.includes(assunto)) throw new Error('Isto não vai a votação. Nenhuma maioria muda.');
    if (assunto === SO_AS_CADEIRAS) throw new Error('A cadeira dos anciões só sai se todas as outras disserem sim.');
    if (![...ASSUNTOS, ...DOS_MEMBROS].includes(assunto)) throw new Error('Diga sobre o que é a proposta.');
    if (!['comum', 'regra'].includes(tipo) || (DOS_MEMBROS.includes(assunto) && tipo === 'comum')) throw new Error('Diga se muda uma regra. O que mexe com o próprio Conselho é sempre regra.');
    if (autor?.sentinela !== true) throw new Error('Só uma Sentinela propõe.');
    if (String(titulo ?? '').trim().length < 10 || String(texto ?? '').trim().length < 30) throw new Error('Escreva o que muda, em uma ou duas frases.');
    // In an emergency the Council acts at once, and the vote that opens along with it confirms or undoes. An emergency does not change a rule.
    if (urgente && (tipo === 'regra' || !cupula.includes(autor.id))) throw new Error('Só a cúpula age antes da votação, e nunca para mudar uma regra.');
    Object.assign(this, { id, assunto, tipo, urgente, registro, titulo: titulo.trim(), texto: texto.trim(), desde }); this.urna = new Urna({ id, gente, registro, vota });
    // `ordem`: those who depend on a donation to vote (`trabalhador: false`), in the order of the draw held before the vote opens. Their votes do not exceed one third.
    const doaram = new Set(gente.filter(p => p.trabalhador === false).map(p => p.id)); this.trabalhou = id => !doaram.has(id); this.ordem = Object.freeze([...ordem]);
    this.lados = lados(historico); // defined before the first vote, so nobody changes them by voting
  }
  // A rule disguised as a common matter: if three people who vote say it is a rule, it becomes one.
  async virarRegra(papeis) {
    const quem = new Set(); for (const x of papeis) { const p = await this.registro.conferir(x), [onde, qual] = x.assunto ?? []; if (onde !== 'regra' || qual !== this.id || p.sentinela !== true) throw new Error('Este papel não vale aqui.'); quem.add(p.id); }
    if (quem.size < 3) throw new Error('São precisas três pessoas.'); this.tipo = 'regra';
  }
  get fecha() { return this.desde + PRAZOS[this.tipo] + (this.#esticou ? PRAZOS.mais : 0); }
  faltam(hora) { return Math.max(0, this.fecha - hora); }
  async votar(papel, hora) { if (!this.faltam(hora)) throw new Error('O prazo desta votação acabou.'); return this.urna.votar(papel); }
  // Ends at the deadline, or earlier if everyone has voted. Only a rule change requires a minimum number of votes: if there are not enough people, it opens one more day, only once.
  terminar(hora) {
    const { podem, vieram, fechada } = this.urna.situacao(); if (fechada) return this.resultado();
    if (this.faltam(hora) && vieram < podem) throw new Error('Ainda há tempo para votar.');
    if (this.tipo === 'regra' && vieram < minimoDeVotos(podem) && !this.#esticou) { this.#esticou = true; return null; }
    this.urna.fechar(); return this.resultado();
  }
  // Still not enough people after one more day? The Council decides and explains in public, except when the matter is its own power: then it stays as it is.
  resultado() {
    const todos = this.urna.votos(); if (!todos) return null; const v = contam(todos, this.trabalhou, this.ordem), podem = this.urna.situacao().podem, regra = this.tipo === 'regra', r = apurar(v, podem, this.lados, { regra });
    if (r.passou && (regra || DUAS_VEZES.includes(this.assunto)) && !apurar(new Map([...v].filter(([id]) => this.trabalhou(id))), podem, this.lados, { regra: false }).passou) Object.assign(r, { passou: false, falta: 'trabalho' });
    return { ...r, cupula: r.falta === 'gente' && !DOS_MEMBROS.includes(this.assunto) };
  }
  vale() { const r = this.resultado(); return r ? r.passou : this.urgente; }
}
