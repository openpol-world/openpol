// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's recorded lines: when the day's resources run out, and after "I already gave". The sound is a file of the house: it costs nothing, and nothing leaves the device.
// The caption moves along with the voice. Without the file, without permission for sound or for those who chose to only read, it appears just the same, in the time it takes to read.
//   const g = gravada({ som, lingua, mostrar, aoComecar, aoAcabar })
//   await g.dizer('jaDoei', { alto: true })   g.parar()   g.dizendo
import T from './falas.pt.js';
/** The sentences of a line, and when each one comes in, from 0 to 1: a longer one takes longer */
export function frases(texto) {
  const l = texto.match(/[^.!?。！？।۔؟]+[.!?。！？।۔؟]+\s*/g) ?? [texto], tudo = l.reduce((n, f) => n + f.length, 0); let antes = 0;
  return l.map(f => { const quando = antes / tudo; antes += f.length; return { texto: f, quando }; });
}
export function gravada({ som, lingua, mostrar, aoComecar = () => {}, aoAcabar = () => {}, textos = T, buscar = id => import(`../voz/neo/${id}.${lingua}.js`), prazo = 6000, porLetra = 65 }) {
  let vez = 0, dizendo = false, solta = () => {};
  const espera = ms => new Promise(ok => { const r = setTimeout(ok, ms); solta = () => { clearTimeout(r); ok(); }; });
  function parar() { if (!dizendo) return; vez++; dizendo = false; solta(); som.calar(); aoAcabar(); }
  return {
    parar, get dizendo() { return dizendo; },
    async dizer(id, { alto = true } = {}) {
      parar(); const minha = ++vez, texto = textos[id]; dizendo = true; aoComecar();
      const audio = alto ? await Promise.race([Promise.resolve().then(() => buscar(id)).then(m => m.default, () => ''), new Promise(ok => setTimeout(() => ok(''), prazo))]) : ''; if (minha !== vez) return;
      // The caption counts time by the real sound. If it does not play, by reading time
      const legenda = async inteiro => { let t = 0; for (const f of frases(texto)) { await espera(f.quando * inteiro - t); t = f.quando * inteiro; if (minha !== vez) return; mostrar(f.texto); } await espera(inteiro - t); };
      let anda = null; const tocou = audio && await som.tocar(audio, segundos => { if (minha === vez) anda = legenda(segundos * 1000); }); if (minha !== vez) return;
      if (!tocou || !anda) anda = legenda(texto.length * porLetra); await anda; if (minha === vez) parar();
    }
  };
}
