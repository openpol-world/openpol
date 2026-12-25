// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The starting fund: what can be spent before the Council exists. The bigger the request, the more people approve. Values in dollars.
// Small requests add up to 1,000 dollars per month. Beyond that, the next follows the big request rule: nobody spends a lot in slices.
// Whoever asks never approves their own request, and everything shows in the accounts.
import { peloTrabalho } from './marco.js';
export const CAIXA = Object.freeze({ pequeno: { ate: 500, porMes: 1000, membros: 2, ancioes: 3, horas: 0 }, grande: { membros: 5, ancioes: 4, horas: 72 }, urgente: { membros: 2, ancioes: 5, horas: 0, dentroDe: 24 } });
export const papelDeAprovar = pedido => ['aprovo', pedido];
export class Pedido {
  #sim = new Map();
  constructor({ id, quem, valor, para, orcamento, urgente = false, noMes = 0, hora, gente, registro }) {
    if (!Number.isInteger(valor) || valor <= 0) throw new Error('O valor precisa ser inteiro e maior que zero.'); if (String(para ?? '').trim().length < 15) throw new Error('Diga para que é e por que precisa.');
    this.gente = new Map(gente.filter(p => p.anciao === true || peloTrabalho(p)).map(p => [p.id, p])); if (!this.gente.has(quem)) throw new Error('Quem pede precisa ser membro pelo trabalho.');
    this.regra = CAIXA[urgente ? 'urgente' : valor <= CAIXA.pequeno.ate && noMes + valor <= CAIXA.pequeno.porMes ? 'pequeno' : 'grande']; if (this.regra === CAIXA.grande && String(orcamento ?? '').trim().length < 15) throw new Error('Acima de 500 dólares, ou de 1.000 no mês, o pedido traz o orçamento.');
    Object.assign(this, { id, quem, valor, para: para.trim(), orcamento, hora, registro });
  }
  async aprovar(papel, hora) {
    const p = await this.registro.conferir(papel), [onde, qual] = papel.assunto ?? []; if (onde !== 'aprovo' || qual !== this.id) throw new Error('Este papel é de outro pedido.');
    if (p.id === this.quem) throw new Error('Quem pede não aprova o próprio pedido.'); if (!this.gente.has(p.id)) throw new Error('Quem aprova precisa ser membro pelo trabalho.');
    if (this.regra.dentroDe && hora >= this.hora + this.regra.dentroDe) throw new Error('A urgência durou um dia. Faça um pedido comum.'); this.#sim.set(p.id, this.gente.get(p.id).anciao === true); return this.situacao(hora);
  }
  situacao(hora) {
    const ancioes = [...this.#sim.values()].filter(Boolean).length, membros = this.#sim.size - ancioes, r = this.regra, falta = { ancioes: Math.max(0, r.ancioes - ancioes), membros: Math.max(0, r.membros - membros), horas: Math.max(0, this.hora + r.horas - hora) };
    return { liberado: !falta.ancioes && !falta.membros && !falta.horas, falta };
  }
}
