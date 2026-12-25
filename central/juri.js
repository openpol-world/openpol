// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The jury: seven people drawn, five votes. Nobody chooses the case. Votes appear only when all seven are in.
import { sortear } from '../nucleo/nucleo.js';
import { JURI } from '../nucleo/porteiro.js';
export class Juri {
  #cadeiras; #reserva; #votos = new Map(); #impedidos = new Map(); #dados;
  // `envolvidos`: whoever joined the case, worked on it or is linked to it. They do not even enter the draw.
  constructor({ id, acao, gente, registro, envolvidos = [], fora = [], sorteio = sortear }) {
    const longe = new Set([...envolvidos, ...fora]), podem = gente.filter(p => p.sentinela === true && !longe.has(p.id)).map(p => p.id);
    if (podem.length < JURI.cadeiras) throw new Error('Não há sete pessoas livres para este júri.');
    // A single draw decides seats and reserve order: nobody influences who replaces whom.
    const fila = sorteio(podem, podem.length); this.#cadeiras = fila.slice(0, JURI.cadeiras); this.#reserva = fila.slice(JURI.cadeiras);
    this.id = id; this.acao = Object.freeze({ ...acao }); this.registro = registro; this.#dados = { gente, envolvidos, fora, sorteio };
  }
  cadeiraDe(membro) { return this.#cadeiras.indexOf(membro) + 1; }
  // Only for delivering invitations. The screen shows seats, never names.
  convites() { return [...this.#cadeiras]; }
  situacao() { return { cadeiras: JURI.cadeiras, chegaram: this.#votos.size, faltam: JURI.cadeiras - this.#votos.size, trocas: this.#impedidos.size }; }
  async #abre(papel, passo) {
    const p = await this.registro.conferir(papel), [onde, juri, oque] = papel.assunto ?? [];
    if (onde !== 'juri' || juri !== this.id || oque !== passo) throw new Error('Este papel é de outro assunto.');
    if (p.sentinela !== true) throw new Error('Só uma Sentinela julga.');
    if (this.#impedidos.has(p.id)) throw new Error('Quem se declarou impedido não vota neste caso.');
    if (!this.cadeiraDe(p.id)) throw new Error('Só vota quem foi sorteado.');
    if (this.#votos.has(p.id)) throw new Error('O seu voto já foi dado.');
    return p.id;
  }
  async impedir(papel) {
    const quem = await this.#abre(papel, 'impedido'), novo = this.#reserva[0];
    if (!novo) throw new Error('Não há mais ninguém na reserva.');
    this.#reserva.shift(); this.#cadeiras[this.cadeiraDe(quem) - 1] = novo; this.#impedidos.set(quem, String(papel.assunto[3] ?? '')); return novo;
  }
  async votar(papel) {
    const quem = await this.#abre(papel, 'voto'), [, , , voto, motivo] = papel.assunto;
    if (voto !== 'sim' && voto !== 'não') throw new Error('O voto é sim ou não.');
    if (String(motivo ?? '').trim().length < 10) throw new Error('Diga o motivo em uma frase. Ele será lido.');
    this.#votos.set(quem, { voto, motivo: String(motivo).trim() }); return this.situacao();
  }
  // Until all seven have voted there is no result to see, not even partial.
  resultado() {
    if (this.#votos.size < JURI.cadeiras) return null;
    const votos = this.#cadeiras.map((m, i) => ({ cadeira: i + 1, ...this.#votos.get(m) })), sim = votos.filter(v => v.voto === 'sim').length;
    return { passou: sim >= JURI.votos, sim, nao: votos.length - sim, votos };
  }
  paraPorteiro() { if (!this.resultado()) throw new Error('O júri ainda não terminou.'); return this.#cadeiras.map(m => ({ membro: m, sorteado: true, voto: this.#votos.get(m).voto })); }
  // An appeal goes to seven other people. None of the first jury returns.
  recurso(id) { if (!this.resultado()) throw new Error('O júri ainda não terminou.'); return new Juri({ id, acao: this.acao, registro: this.registro, ...this.#dados, fora: [...this.#dados.fora, ...this.#cadeiras, ...this.#impedidos.keys()] }); }
}
export const papel = { voto: (juri, voto, motivo) => ['juri', juri, 'voto', voto, motivo], impedido: (juri, motivo) => ['juri', juri, 'impedido', motivo] };
