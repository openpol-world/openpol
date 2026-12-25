// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Each person has their own key: nobody can vote, judge or sign in another's name.
const ALG = { name: 'ECDSA', namedCurve: 'P-256' }, SELO = { name: 'ECDSA', hash: 'SHA-256' };
const bytes = v => new TextEncoder().encode(JSON.stringify(v));
export class Registro {
  #gente = new Map();
  // Whoever joins gets back the only key that signs for this seat.
  async entrar(membro) {
    if (!membro?.id) throw new Error('Falta dizer quem é.');
    if (this.#gente.has(membro.id)) throw new Error('Este lugar já tem dono.');
    const dados = Object.freeze({ ...membro }); this.#gente.set(dados.id, { dados });
    const par = await crypto.subtle.generateKey(ALG, false, ['sign', 'verify']); this.#gente.get(dados.id).publica = par.publicKey;
    return Object.freeze({ id: dados.id, assinar: async assunto => ({ membro: dados.id, assunto, selo: await crypto.subtle.sign(SELO, par.privateKey, bytes([dados.id, assunto])) }) });
  }
  // Returns what the Registry knows about the person, never what they say about themselves.
  async conferir(papel) {
    const g = this.#gente.get(papel?.membro);
    if (!g?.publica || !papel.selo || !await crypto.subtle.verify(SELO, g.publica, papel.selo, bytes([papel.membro, papel.assunto]))) throw new Error('Esta assinatura não é de quem diz ser.');
    return g.dados;
  }
}
