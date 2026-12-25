// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Vault: saves on the device, encrypted with a phrase only the person knows. No server and no spare key.
// Only encrypted text is stored: not the day, the case type or the name.
const LUGAR = 'anotacoes', VOLTAS = 600_000, LIMITE = [100_000, 5_000_000];
const b64 = b => { let s = ''; for (const x of new Uint8Array(b)) s += String.fromCharCode(x); return btoa(s); };
const bytes = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
const aleatorio = n => crypto.getRandomValues(new Uint8Array(n));

// A phone's automatic capital letter or an extra space must not lock anyone out.
// In Russian many people type е instead of ё. Both count as the same, so nobody loses their notes.
export const arrumar = frase => String(frase ?? '').normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase().replace(/ё/g, 'е');
export function fraseServe(frase) { const f = arrumar(frase), p = new Set(f.split(' ')); return p.size >= 4 && f.length >= 16; }

async function chaveDa(frase, sal, voltas) {
  const crua = await crypto.subtle.importKey('raw', new TextEncoder().encode(arrumar(frase)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: voltas }, crua, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
const junto = i => new TextEncoder().encode(`${i.v}|${i.id}|${i.voltas}`);
const valido = i => i && i.v === 1 && ['id', 'sal', 'iv', 'corpo'].every(k => typeof i[k] === 'string' && i[k]) && Number.isInteger(i.voltas) && i.voltas >= LIMITE[0] && i.voltas <= LIMITE[1];

export class Cofre {
  #armazem; #voltas;
  constructor(armazem, { voltas = VOLTAS } = {}) { this.#armazem = armazem; this.#voltas = voltas; }
  #ler() { try { const l = JSON.parse(this.#armazem.getItem(LUGAR) ?? '[]'); return Array.isArray(l) ? l.filter(valido) : []; } catch { return []; } }
  #gravar(l) { if (l.length) this.#armazem.setItem(LUGAR, JSON.stringify(l)); else this.#armazem.removeItem(LUGAR); }
  existe() { return this.#ler().length > 0; }

  async criar(frase, conteudo) {
    if (!fraseServe(frase)) throw new Error('frase-curta');
    if (await this.#achar(frase)) throw new Error('frase-em-uso');
    const item = { v: 1, id: b64(aleatorio(9)), sal: b64(aleatorio(16)), voltas: this.#voltas };
    const s = this.#sessao(item, await chaveDa(frase, bytes(item.sal), item.voltas), conteudo);
    await s.salvar({ novo: true }); return s;
  }
  // Two people may share the device: each phrase opens only its own, and nothing reveals how many there are.
  async #achar(frase) {
    for (const i of this.#ler()) {
      try {
        const chave = await chaveDa(frase, bytes(i.sal), i.voltas);
        const claro = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(i.iv), additionalData: junto(i) }, chave, bytes(i.corpo));
        return { i, chave, conteudo: JSON.parse(new TextDecoder().decode(claro)) };
      } catch { }
    }
    return null;
  }
  async abrir(frase) { const a = await this.#achar(frase); if (!a) throw new Error('nao-abriu'); return this.#sessao(a.i, a.chave, a.conteudo); }

  #sessao({ v, id, sal, voltas }, chave, conteudo) {
    const base = { v, id, sal, voltas }; let fila = Promise.resolve(), ultimo = null, vivo = true;
    const cifrar = async () => { const iv = aleatorio(12); return { ...base, iv: b64(iv), corpo: b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: junto(base) }, chave, new TextEncoder().encode(JSON.stringify(s.conteudo)))) }; };
    const s = {
      conteudo,
      salvar: ({ novo = false } = {}) => { const vez = fila.then(async () => {
        if (!vivo) throw new Error('fechado');
        const item = await cifrar(), lista = this.#ler(), n = lista.findIndex(x => x.id === id); ultimo = item;
        // If another tab erased it, this one must not bring it back.
        if (n < 0 && !novo) throw new Error('apagado');
        if (n < 0) lista.push(item); else lista[n] = item;
        this.#gravar(lista);
      }); fila = vez.catch(() => {}); return vez; },
      levar: async () => { await fila; if (!vivo) throw new Error('fechado'); return JSON.stringify({ anotacoes: ultimo ?? await cifrar() }); },
      apagar: async () => { await fila; vivo = false; chave = null; s.conteudo = null; ultimo = null; this.#gravar(this.#ler().filter(x => x.id !== id)); },
      fechar: () => { vivo = false; chave = null; s.conteudo = null; ultimo = null; }
    };
    return s;
  }
  // Restores a file the person took with them. It stays locked until they type the phrase.
  trazer(texto) {
    let i; try { i = JSON.parse(texto)?.anotacoes; } catch { }
    if (!valido(i)) throw new Error('arquivo-estranho');
    const { v, id, sal, voltas, iv, corpo } = i, lista = this.#ler();
    if (lista.some(x => x.id === id)) throw new Error('ja-esta-aqui');
    this.#gravar([...lista, { v, id, sal, voltas, iv, corpo }]);
  }
  apagarTudo() { this.#armazem.removeItem(LUGAR); }
}
