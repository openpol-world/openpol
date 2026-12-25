// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Log: each line carries the previous seal. Only copies kept by others show tampering; without them the writer can redo all seals.
const selar = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
const texto = l => JSON.stringify([l.n, l.quando, l.quem, l.oque, l.caso, l.motivo, l.antes]);
export class Diario {
  #linhas = []; #fila = Promise.resolve(); #agora;
  constructor({ agora = () => new Date() } = {}) { this.#agora = agora; }
  anotar({ quem, oque, caso = null, motivo = '', quando = this.#agora().toISOString() }) {
    return this.#fila = this.#fila.then(async () => {
      const l = { n: this.#linhas.length + 1, quando, quem, oque, caso, motivo, antes: this.#linhas.at(-1)?.selo ?? 'origem' };
      l.selo = await selar(texto(l)); this.#linhas.push(Object.freeze(l)); return l;
    });
  }
  pronto() { return this.#fila; }
  static async restaurar(linhas = [], opcoes) { const d = new Diario(opcoes); d.#linhas = linhas.map(l => Object.freeze({ ...l })); return { diario: d, situacao: await d.conferir() }; }
  ler(filtro = () => true) { return this.#linhas.filter(filtro); }
  async conferir(linhas = this.#linhas) {
    let antes = 'origem';
    for (const l of linhas) { if (l.antes !== antes || l.selo !== await selar(texto(l))) return { inteiro: false, linha: l.n }; antes = l.selo; }
    return { inteiro: true, linhas: linhas.length };
  }
}
