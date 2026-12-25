// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The guard points. Those who judge are people drawn by lot, after hearing the defense.
import { sortear } from '../nucleo/nucleo.js';
import { ForaDoLimite, PRAZO } from './limites.js';
export class Julgamento {
  #defesa = null; #votos = new Map(); #dias = 0; #membros; #guarda; #fora;
  constructor(apontamento, membros, { guarda = [], fora = [] } = {}) {
    if (!apontamento?.precisaDeJuri) throw new ForaDoLimite('O júri julga o que envolve membros. Isto se resolve conferindo.');
    this.apontamento = apontamento; this.acusados = apontamento.alvo.membros ?? [apontamento.alvo.membro]; this.#membros = membros; this.#guarda = guarda; this.#fora = fora;
    const impedidos = new Set([...this.acusados, ...guarda, ...fora, ...membros.filter(m => this.acusados.some(a => membros.find(x => x.id === a)?.padrinho === m.id || m.padrinho === a)).map(m => m.id)]);
    this.juri = sortear([...new Set(membros.filter(m => m.sentinela && !impedidos.has(m.id)).map(m => m.id))], 7);
  }
  ouvirDefesa(quem, texto) { if (!this.acusados.includes(quem)) throw new ForaDoLimite('A defesa é de quem foi apontado.'); if (!texto?.trim()) throw new ForaDoLimite('A defesa está vazia.'); this.#defesa = texto; }
  passarDias(n) { if (!(n > 0)) return; this.#dias += n; }
  get podeVotar() { return this.#defesa !== null || this.#dias >= PRAZO.defesaDias; }
  votar(membro, voto) {
    if (this.#guarda.includes(membro)) throw new ForaDoLimite('A guarda não julga.'); if (!this.juri.includes(membro)) throw new ForaDoLimite('Só vota quem foi sorteado.');
    if (!this.podeVotar) throw new ForaDoLimite(`Primeiro a defesa. Ela tem ${PRAZO.defesaDias} dias.`); if (!['procede', 'não procede'].includes(voto)) throw new ForaDoLimite('O voto é "procede" ou "não procede".'); if (this.#votos.has(membro)) throw new ForaDoLimite('Este voto já foi dado.');
    this.#votos.set(membro, voto);
  }
  get resultado() {
    const v = [...this.#votos.values()], sim = v.filter(x => x === 'procede').length, nao = v.length - sim;
    if (sim >= 5) return { decidido: true, procede: true, seguinte: 'O caso vai à Ordem, que tem os degraus: conversa, aviso, pausa, saída. Cabe recurso a outro júri.' };
    if (nao >= 3) return { decidido: true, procede: false, seguinte: 'A proteção acaba agora e o apontamento é apagado.' };
    return { decidido: false, faltam: 7 - v.length };
  }
  recurso() { if (!this.resultado.procede) throw new ForaDoLimite('Só há recurso quando o júri decide que procede.'); return new Julgamento(this.apontamento, this.#membros, { guarda: this.#guarda, fora: [...this.#fora, ...this.juri] }); }
}
