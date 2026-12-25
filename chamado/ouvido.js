// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's ear: the microphone becomes text. It is the same ear as the Station's (atendente/voz.js), without the mouth: the page speaks for it.
// With `nosso` (daPagina, in porta/ouvir.js) and our server listening, the page records the speech and it turns it into text. A tap on the microphone is enough, and Privacy explains.
// If the server fails, the browser listens, and the sound does not go through us. If the browser cannot understand the language inside the device, the voice goes to its company: then only with `licenca`, after the person's yes.
//   const o = ouvido({ lingua, nosso, aoOuvir, aoParcial, aoEstado, aoFalhar })
//   o.ligar(licenca)   within a tap. Without a licence and with the voice leaving the device, it does not turn on: aoFalhar('sem-licenca')
//   o.esperar()        he thinks or speaks: the microphone closes, so he does not hear himself
//   o.voltar()         he finished: it opens again, if the person has not turned it off
//   o.desligar()       at once, and only another tap turns it on
//   o.vigiar(dito)     he is speaking: with our server, the microphone stays open only to measure whether the person spoke over him. dito(): what he has just said
//   aoVoz()            someone spoke over him: he goes silent now, undoing nothing     aoFalso()   it was nobody: he resumes. If it was someone, aoOuvir comes
//   aoOuvir(texto)     the person has just spoken. The ear is already closed: call voltar() when it is their turn
//   aoParcial(texto)   what has been made out so far     aoEstado('parada' | 'ouvindo' | 'pensando')
//   aoFalhar(codigo)   'sem-ouvido' | 'sem-licenca' | 'microfone' | 'lingua' | 'rede' | 'silencio': it is off, offer writing
import { criarVoz } from '../atendente/voz.js'; import { podeGravar } from '../porta/ouvir.js';
/** Only the listening parts. Without the browser's voice, so nothing sounds from here */
const semBoca = g => ({ SpeechRecognition: g.SpeechRecognition, webkitSpeechRecognition: g.webkitSpeechRecognition });
export const podeOuvir = (g = globalThis, nosso = false) => (nosso && podeGravar(g)) || Boolean(g.SpeechRecognition ?? g.webkitSpeechRecognition);
export function ouvido({ lingua, nosso = null, global: g = globalThis, criar = criarVoz, aoVoz = () => {}, aoFalso = () => {}, aoOuvir = () => {}, aoParcial = () => {}, aoEstado = () => {}, aoFalhar = () => {} }) {
  let ligado = false, licenca = false, eu = null, temNosso = nosso ? null : false, vez = 0, guarda = null, falsos = 0;
  const fecha = () => { const x = eu, y = guarda; eu = guarda = null; x?.parar(); y?.parar(); };
  async function abre() {
    fecha(); if (!ligado) return; if (temNosso === null) { const v = ++vez, tem = await nosso.tem().catch(() => false); temNosso ??= tem; if (v !== vez || !ligado || eu) return; } const usa = temNosso; let minha = null; const vale = f => (...a) => { if (eu === minha) f(...a); };
    eu = minha = criar({ lingua, licenca, global: usa ? { SpeechRecognition: nosso.global(vale(() => aoEstado('pensando'))).SpeechRecognition } : semBoca(g), porCima: false, aoParcial: vale(aoParcial), aoEstado: vale(aoEstado),
      aoOuvir: vale(t => { fecha(); aoEstado('pensando'); aoOuvir(t); }), aoFalhar: vale(c => { if (usa && c === 'rede') { temNosso = false; return void abre(); } desligar(); aoFalhar(c); }) });
    return minha.comecar();
  }
  function desligar() { const era = ligado; ligado = false; fecha(); if (era) aoEstado('parada'); }
  return {
    ligar(sim = false) { licenca = sim === true; ligado = true; return abre(); }, desligar, esperar() { falsos = 0; fecha(); },
    /** Three false alarms in the same answer, and he speaks to the end: the place is noisy, and a tap still interrupts */
    vigiar(dito) {
      if (!ligado || temNosso !== true || !nosso.vigiar || eu || guarda || falsos >= 3) return; let minha = null; const vale = f => (...a) => { if (guarda === minha) f(...a); };
      guarda = minha = nosso.vigiar({ dito, aoVoz: vale(aoVoz), aoEnviar: vale(() => aoEstado('pensando')), aoFalso: vale(() => { guarda = null; falsos++; aoFalso(); }), aoTexto: vale(t => { fecha(); aoEstado('pensando'); aoOuvir(t); }) });
    },
    /** The person is speaking over him, or has just spoken and the page does not know yet what they said */
    get porCima() { return Boolean(guarda?.falando); },
    voltar() { if (ligado && !eu && !guarda?.falando) return abre(); }, get ligado() { return ligado; }, get ouvindo() { return Boolean(eu); }
  };
}
