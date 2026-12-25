// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's rhythm: the screen moves along with the speech. Each sentence brings its step, and the step only happens when the voice reaches it.
// Without voice, the time to read each sentence plays the part of the voice. It knows nothing of pages or sound: it is given who speaks, who moves and who leaves.
//   const c = compasso({ mostrar, falar, andar, leva, sair, aoAcabar, pressa })
//   mostrar(texto)   the sentence has arrived: this is the moment to write it on the screen
//   pressa()         true when the person is reading the whole conversation: without voice, the sentences do not wait for each other
//   falar(audio)     plays a sentence; the promise ends with it. `false`: it could not play, and the rest goes on in silence
//   andar(passo)     takes the step on the screen
//   projetar(cena)   the sentence brings a scene of light: it opens along with it, and nobody waits
//   depois(cena)     the sentence is over: if the scene holds the speech (the clip), the promise ends with it. Returns a sentence to say next, or nothing
//   antes(passo)     the page is about to change: whatever light is open ends first. Returns the sentence that says so, or nothing
//   leva(passo)      does this step change the whole page?
//   sair(passo, resto)  changes the page, taking along what has not been said yet
//   c.texto(t, n, cena)  c.som({ n, audio, falhou })  c.passo(p)  c.fim()  c.largar(): the person took the screen  c.parar(): silence, now
export const LER = t => (t ? Math.min(6000, 900 + t.length * 42) : 0);
const ESPERA = 6000, espere = ms => new Promise(ok => setTimeout(ok, ms));

export function compasso({ mostrar = () => {}, pressa = () => false, falar = async () => false, andar = async () => {}, projetar = () => {}, depois = null, antes = null, leva = () => false, sair = () => {}, aoAcabar = () => {}, espera = ESPERA, dormir = espere }) {
  const fila = [], sons = new Map(); let i = 0, rodando = false, acabou = false, morto = false, solto = false, semVoz = false, saida = null, passos = Promise.resolve(), avisos = [], mexeu = false, calma = null; const muda = p => Boolean(p.lugar);
  const novidade = () => new Promise(ok => avisos.push(ok)), avisa = () => { for (const ok of avisos.splice(0)) ok(); };
  const fazer = p => { if (solto || saida) return; if (muda(p)) mexeu = true; if (leva(p)) { saida = p; avisa(); return; } passos = passos.then(async () => { if (muda(p)) await respira(p); if (!morto && !solto) await andar(p); }).catch(() => {}); };
  /** Scene and page never at the same time: the light ends, he says so, and only then the page changes. No sentence jumps ahead */
  function respira(p) { if (!antes || morto || solto) return null; const eu = calma = (async () => { const diz = await parado(Promise.resolve().then(() => antes(p)).catch(() => ''), () => solto); if (!diz || morto || solto) return; mostrar(` ${diz} `); await parado(dormir(LER(diz)), () => solto); })(); return eu.finally(() => { if (calma === eu) calma = null; }); }
  /** The scene runs while he speaks: the page that came in the same sentence waits for the sentence to end, said or read */
  const solta = f => { const l = f.segue ?? []; f.segue = null; l.forEach(fazer); };
  const poe = f => { fila.push(f); avisa(); if (!rodando) { rodando = true; rodar(); } return f; };
  async function somDe(n) {
    const limite = dormir(espera).then(() => 'tarde');
    while (!morto) { if (sons.has(n)) return sons.get(n); if (semVoz || acabou) return null; if (await Promise.race([novidade(), limite]) === 'tarde') { semVoz = true; return null; } }
    return null;
  }
  /** Waits for something from outside without being tied to it: if the conversation stops, the wait ends */
  const parado = async (x, basta = () => false) => { let veio = false, valor; x.then(v => { veio = true; valor = v; avisa(); }); while (!veio && !morto && !basta()) await novidade(); return valor; };
  async function rodar() {
    while (!morto) {
      if (saida) { // the page only changes with the whole answer in hand: the rest is said on the other side
        while (!acabou && !morto) await novidade(); if (morto) return; await passos; if (!solto) await respira(saida); if (morto) return; if (solto) { saida = null; continue; }
        morto = true; return sair(saida, fila.slice(i).map(f => ({ texto: f.texto, passos: f.passos, ...(f.cena && { cena: f.cena }), ...(f.n !== undefined && sons.has(f.n) && !semVoz && { audio: sons.get(f.n) }) })));
      }
      const f = fila[i]; if (!f) { if (acabou) break; await novidade(); continue; } i++;
      const audio = f.audio ?? (f.n === undefined ? null : await somDe(f.n)); if (morto) return;
      // The sentence that changes the page waits for the light to end. If it brings a scene itself, the scene comes first, and the page after it
      if (calma) await calma; const lugar = f.passos.find(muda); if (lugar && !f.cena) await respira(lugar); if (morto) return; const cena = !solto && !mexeu && !saida && f.cena, depoisDela = f.segue = cena ? f.passos.filter(muda) : null;
      f.chegou = true; if (f.texto) mostrar(f.texto); const fala = audio && !semVoz ? falar(audio) : null; for (const p of f.passos) if (!depoisDela?.includes(p)) fazer(p); if (cena) projetar(cena);
      if (fala) { if (await fala === false && !morto) semVoz = true; }
      // The clip only opens with the sentence already said, or already read, and the speech waits for it. Whoever touched the screen is not interrupted
      if (cena && depois?.segura(cena)) { if (!fala || semVoz) await parado(dormir(LER(f.texto))); if (morto) return; if (!solto) { const volta = await parado(depois(cena).catch(() => '')); if (morto) return; if (volta) mostrar(` ${volta}`); } solta(f); continue; }
      // In silence, each sentence stays for the time it takes to read. The last one waits for nobody
      if (!fala || semVoz) { const adiante = () => f.segue?.length || !acabou || (pressa() ? fila.slice(i).some(x => x.passos.length) : i < fila.length); if (!morto && adiante()) await Promise.race([dormir(LER(f.texto)), (async () => { while (adiante() && !morto) await novidade(); })()]); } if (!morto) solta(f);
    }
    rodando = false; if (morto) return; await passos; if (!morto) { morto = true; aoAcabar(); }
  }
  return {
    texto(t, n, cena) { if (!morto) poe({ texto: t, n, passos: [], ...(cena && { cena }) }); },
    som({ n, audio, falhou }) { if (falhou || !audio) semVoz = true; else sons.set(n, audio); avisa(); },
    /** The step belongs to the sentence that came right before. If it is already being said, it happens now */
    passo(p) { if (morto || solto) return; const f = fila.at(-1) ?? poe({ texto: '', passos: [] }); if (f.segue && muda(p)) f.segue.push(p); else if (f.chegou) fazer(p); else f.passos.push(p); },
    fim() { acabou = true; avisa(); if (!rodando && !morto) { rodando = true; rodar(); } },
    /** Starts again on the other side of the page change */
    continuar(resto) { for (const f of resto) poe({ texto: f.texto, audio: f.audio, passos: [...f.passos], ...(f.cena && { cena: f.cena }) }); this.fim(); },
    calar() { semVoz = true; avisa(); }, largar() { solto = true; for (const f of fila) f.passos.length = 0; avisa(); }, parar() { morto = true; avisa(); }, /** What has not been said or written yet */ get falta() { return fila.filter(f => !f.chegou).map(f => f.texto).join(''); }, get vivo() { return !morto; }
  };
}
