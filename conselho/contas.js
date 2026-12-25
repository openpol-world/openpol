// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The open accounts: nobody donates over one tenth of the year, and nothing goes out without two of three keys and a stated purpose.
// The keys protect against loss, theft and break-ins, not against collusion: for that there is the fund in plain view, each expense's reason and the handover.
export const TETO = 1 / 10, CHAVES = Object.freeze({ existem: 3, abrem: 2 });
const jogo = l => { const c = Object.freeze([...new Set(l)]); if (c.length !== CHAVES.existem) throw new Error('São três chaves, de três pessoas.'); return c; };
export class Contas {
  #linhas = []; #chaves;
  constructor({ ano, chaves }) { if (!(ano > 0)) throw new Error('Falta o orçamento do ano.'); this.ano = ano; this.#chaves = jogo(chaves); }
  static #valor(v) { if (!Number.isInteger(v) || v <= 0) throw new Error('O valor precisa ser inteiro e maior que zero.'); return v; }
  #abre(chaves) { if (new Set((chaves ?? []).filter(c => this.#chaves.includes(c))).size < CHAVES.abrem) throw new Error('São precisas duas das três chaves.'); }
  // Whoever goes over the cap gets the difference back. A donation given in pieces adds up the same.
  entrar({ quem, valor, dia }) {
    Contas.#valor(valor); const nome = String(quem ?? '').normalize('NFKC').trim(); if (!nome) throw new Error('Toda entrada diz de onde veio.');
    const ja = this.#linhas.filter(l => l.tipo === 'entrada' && l.quem.toLowerCase() === nome.toLowerCase()).reduce((s, l) => s + l.valor, 0), fica = Math.min(valor, Math.max(0, Math.floor(this.ano * TETO) - ja));
    if (fica) this.#linhas.push({ tipo: 'entrada', quem: nome, valor: fica, dia }); return { fica, volta: valor - fica };
  }
  // Small donations from many people go into a single line, without names. The cap applies to each person, checked before adding.
  juntar({ quem, valor, dia, maior = 0 }) { Contas.#valor(valor); if (maior > this.ano * TETO) throw new Error('Há uma doação acima do teto aí dentro.'); this.#linhas.push({ tipo: 'entrada', quem, valor, dia, muitas: true }); return { fica: valor, volta: 0 }; }
  sair({ para, valor, dia, chaves }) {
    Contas.#valor(valor); if (String(para ?? '').trim().length < 5) throw new Error('Toda saída diz para quê.'); this.#abre(chaves);
    if (valor > this.saldo()) throw new Error('Não há saldo para isto.');
    this.#linhas.push({ tipo: 'saida', para, valor, dia }); return this.saldo();
  }
  // The handover: two of today's keys pass the vault to three new keys. The old ones stop opening at once.
  passar({ chaves, novas }) { this.#abre(chaves); const n = jogo(novas); if (n.some(c => this.#chaves.includes(c))) throw new Error('Nenhuma chave antiga pode continuar.'); this.#chaves = n; }
  linhas() { return structuredClone(this.#linhas); }
  soma(tipo) { return this.#linhas.filter(l => l.tipo === tipo).reduce((s, l) => s + l.valor, 0); }
  saldo() { return this.soma('entrada') - this.soma('saida'); }
}
