// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Internal Affairs: a member's conduct, judged by seven people drawn by lot, after hearing the defense.
// It only looks at what was done inside the system. Each person's life, opinions and conversations are not its business.
import { Juri } from '../central/juri.js';
import { JURI } from '../nucleo/porteiro.js';
export const DEGRAUS = Object.freeze(['conversa', 'aviso', 'pausa', 'saida']);
export const CONDUTAS = Object.freeze({ impedimento: 'leve', pressa: 'leve', promessa: 'leve', voto: 'grave', procurar: 'grave', vazar: 'grave' });
export const PRAZO = Object.freeze({ defesa: 7, esquece: 365, pausa: 30 });
export const papelDeDefesa = (caso, texto) => ['defesa', caso, texto];
export class Conduta {
  #defesa = null; #juri; #recurso = null; #quando;
  constructor({ id, membro, conduta, texto, linhas = [], aponta, dia, gente, registro, historico = [], sorteio, fora = [] }) {
    if (!Object.hasOwn(CONDUTAS, conduta ?? '')) throw new Error('Isto não é assunto da Corregedoria. Ela olha só o que é feito dentro do sistema.');
    const alvo = gente.find(p => p.id === membro), quem = gente.find(p => p.id === aponta); if (!alvo) throw new Error('Esta pessoa não é da Ordem.');
    if (!quem) throw new Error('Alguém da Ordem precisa responder por este apontamento.'); if (membro === aponta) throw new Error('Ninguém aponta a si mesmo.');
    if (!linhas.length) throw new Error('Mostre a linha do Diário. Sem ela, não há o que julgar.');
    if (String(texto ?? '').trim().length < 20) throw new Error('Diga o que aconteceu.');
    Object.assign(this, { id, membro, conduta, texto: texto.trim(), linhas: Object.freeze([...linhas]), registro, historico }); this.#quando = dia;
    // Whoever taught, whoever learned and whoever reported do not judge.
    const perto = gente.filter(p => p.formadoPor === membro || p.id === alvo.formadoPor).map(p => p.id);
    this.#juri = new Juri({ id: `conduta-${id}`, acao: { tipo: 'conduta' }, gente, registro, envolvidos: [membro, aponta, ...perto], fora, ...(sorteio && { sorteio }) });
  }
  async defender(papel) {
    const p = await this.registro.conferir(papel), [onde, id, texto] = papel.assunto ?? [];
    if (onde !== 'defesa' || id !== this.id || p.id !== this.membro) throw new Error('A defesa é de quem foi apontado.'); if (!String(texto ?? '').trim()) throw new Error('A defesa está vazia.');
    if (this.#juri.situacao().chegaram) throw new Error('O júri já começou.'); this.#defesa = texto.trim();
  }
  get defesa() { return this.#defesa; }
  podeJulgar(dia) { return this.#defesa !== null || dia >= this.#quando + PRAZO.defesa; }
  convites() { return this.#juri.convites(); } cadeiraDe(m) { return this.#juri.cadeiraDe(m); } situacao() { return this.#juri.situacao(); } impedir(p) { return this.#juri.impedir(p); } resultado() { return this.#juri.resultado(); }
  get juri() { return this.#juri.id; }
  async votar(papel, dia) { if (!this.podeJulgar(dia)) throw new Error(`Primeiro a defesa. Ela tem ${PRAZO.defesa} dias.`); return this.#juri.votar(papel); }
  // One step at a time. Only serious conduct starts at the pause. After a year, what happened no longer counts.
  degrau() {
    const antes = this.historico.filter(h => h.membro === this.membro && this.#quando - h.dia < PRAZO.esquece).map(h => DEGRAUS.indexOf(h.degrau)), proximo = Math.max(-1, ...antes) + 1;
    return DEGRAUS[Math.min(DEGRAUS.length - 1, CONDUTAS[this.conduta] === 'grave' ? Math.max(2, proximo) : proximo)];
  }
  desfecho() {
    if (!this.resultado()) return null; const r = this.#recurso ? this.#recurso.resultado() : this.resultado(); if (!r) return { procede: null, emRecurso: true, degrau: null };
    return r.sim >= JURI.votos ? { procede: true, degrau: this.degrau(), cabeRecurso: !this.#recurso } : { procede: false, degrau: null, apagar: true };
  }
  // While the second jury has not decided, nothing is in force. Its decision is the one that stays.
  async recorrer(papel) {
    const p = await this.registro.conferir(papel); if (p.id !== this.membro || papel.assunto?.[0] !== 'recurso' || papel.assunto[1] !== this.id) throw new Error('O recurso é de quem foi apontado.');
    if (!this.desfecho()?.cabeRecurso) throw new Error('Só há um recurso, e só quando o júri decide que procede.'); return this.#recurso = this.#juri.recurso(`conduta-${this.id}-recurso`);
  }
}
