// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The projection of NeoCOP: it calls the screen of light (design/pecas/projecao/) and makes sure the conversation never waits for it.
// The program of the scenes is only fetched the first time. If it does not come, fails, takes too long or says it cannot, the speech goes on by itself.
//   const l = luz({ peca, lingua, raiz })
//   await l.cena('pacto', { dito })   true if it opened
//   await l.clipe()                   only ends when the clip closes: until then he does not speak. Once per visit. Returns the sentence for the way back, or ''
//   await l.convite({ casa })   await l.pausa({ contatos, doar })
//   await l.terminar()               before changing the page: the scene goes to its best frame and the light returns to him, in 3 seconds. True if there was one
//   l.apagar()                        closes at once, and what was about to open no longer opens
const PRAZO = 6000, CLIPE = 7 * 60_000, FIM = 3500, depoisDe = (ms, x) => new Promise(ok => setTimeout(() => ok(x), ms));
export function luz({ peca, lingua, raiz, visto = false, buscar = () => import('../design/pecas/projecao/projetor.js'), prazo = PRAZO, inteiro = CLIPE }) {
  let vindo = null, tela = null, ultima = null, vez = 0, clipe = visto; const soltam = new Set(), fecha = () => { try { tela?.fechar(); } catch { /* already closed */ } };
  /** With no screen of light this time, the next one tries again: the connection may be back */
  const pegar = () => vindo ??= Promise.resolve().then(buscar).then(m => { return tela = m.projetor({ peca, lingua, raiz }); }).catch(() => { vindo = null; return null; });
  /** Opens a screen, with a deadline. Whatever arrives late, or after apagar(), is closed without showing */
  const abrir = como => { const x = ultima = abre(como); return x; };
  async function abre(como) {
    const minha = ++vez, t = await Promise.race([pegar(), depoisDe(prazo, null)]); if (!t || minha !== vez) return false;
    let abrindo = true; const r = Promise.resolve().then(() => como(t)).then(x => x === true, () => false); r.then(x => { if (x && (minha !== vez || !abrindo)) fecha(); });
    const abriu = await Promise.race([r, depoisDe(prazo, false)]); if (!abriu) { abrindo = false; if (minha === vez) fecha(); } return abriu && minha === vez;
  }
  return {
    cena: (nome, { dito = [] } = {}) => abrir(t => t.cena(nome, { dito })),
    async clipe() {
      if (clipe) return ''; let solta; const acabou = new Promise(ok => { solta = ok; }); soltam.add(solta);
      try { if (!await abrir(t => t.clipe({ aoFechar: () => solta(true) }))) return ''; clipe = true; if (!await Promise.race([acabou, depoisDe(inteiro, true)])) return ''; const f = await Promise.race([Promise.resolve().then(() => tela.frases()).catch(() => null), depoisDe(prazo, null)]); return f?.clipe?.depois ?? ''; } finally { soltam.delete(solta); }
    },
    convite: x => abrir(t => t.convite(x)), pausa: x => abrir(t => t.pausa(x)),
    async terminar() { await ultima; if (!tela?.aberta) return false; const minha = vez; try { await Promise.race([tela.terminar(), depoisDe(FIM)]); } catch { /* already closed */ } if (minha === vez) fecha(); return minha === vez; },
    /** The person cut in: an open scene ends beautifully; the video, or whatever was still about to open, closes at once */
    encerrar() { if (tela?.aberta && tela.aberta !== 'clipe') this.terminar(); else this.apagar(); },
    apagar() { vez++; for (const f of soltam) f(false); fecha(); }, get visto() { return clipe; }
  };
}
