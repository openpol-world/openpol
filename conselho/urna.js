// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The ballot box: one vote per person, signed, counted only after closing. Money, fame and time in the house do not count.
export const papelDeVoto = (urna, voto) => ['urna', urna, voto];
export class Urna {
  #votos = new Map(); #podem; #fechada = false;
  // An Apprentice works, but does not vote yet. In the first Council, before there are Sentinels, those on the list vote.
  constructor({ id, gente, registro, opcoes = ['sim', 'não', 'branco'], vota = p => p.sentinela === true }) {
    this.id = id; this.registro = registro; this.opcoes = Object.freeze([...opcoes]);
    this.#podem = new Set(gente.filter(vota).map(p => p.id));
  }
  async votar(papel) {
    const p = await this.registro.conferir(papel), [onde, urna, voto] = papel.assunto ?? [];
    if (onde !== 'urna' || urna !== this.id) throw new Error('Este voto é de outra votação.');
    if (this.#fechada) throw new Error('Esta votação já terminou.');
    if (!this.#podem.has(p.id)) throw new Error('Esta votação não é aberta a esta pessoa.');
    if (this.#votos.has(p.id)) throw new Error('O seu voto já foi dado.');
    if (!this.opcoes.includes(voto)) throw new Error('Esta opção não existe.');
    this.#votos.set(p.id, voto); return this.situacao();
  }
  jaVotou(id) { return this.#votos.has(id); }
  // While it is open, you only know how many came. Never which way it is going.
  situacao() { return { podem: this.#podem.size, vieram: this.#votos.size, fechada: this.#fechada }; }
  fechar() { this.#fechada = true; return this; }
  contar() { if (!this.#fechada) return null; const n = Object.fromEntries(this.opcoes.map(o => [o, 0])); for (const v of this.#votos.values()) n[v]++; return n; }
  votos() { return this.#fechada ? new Map(this.#votos) : null; }
}
