// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's voice in the Station's live talk. Our server sends each sentence of the answer already as sound (mp3), in order; here it plays.
// Nothing goes from here to ElevenLabs: the server talks to it, only with the text of the answer, after the person's yes.
import { criarVoz, escolherVoz } from '../atendente/voz.js';

export const ESPERA = 3500;
class Fala { constructor(texto = '') { this.text = texto; } }

export function criarVozDele({ global: g = globalThis, espera = ESPERA, ...o }) {
  const nav = g.speechSynthesis && g.SpeechSynthesisUtterance ? g.speechSynthesis : null, Som = g.AudioContext ?? g.webkitAudioContext;
  let som = null, medidor = null, saida = null, toca = null, atual = null, esperam = [], dito = '', pausa = null;

  const acabou = u => { if (atual !== u) return; atual = toca = null; u.onend?.(); };
  function noNavegador(u, texto) {
    const v = nav && escolherVoz(nav.getVoices(), o.lingua, o.licenca); if (!v) return acabou(u);
    const f = new g.SpeechSynthesisUtterance(texto); Object.assign(f, { voice: v, lang: v.lang, rate: 0.95 }); f.onend = f.onerror = () => acabou(u); nav.speak(f);
  }
  async function tocar(u, x) {
    const audio = await x.r.pega(x.n); while (pausa) await pausa.espera; if (atual !== u) return;
    try {
      if (!audio || !som) throw 0; if (som.state !== 'running') await Promise.race([som.resume(), new Promise(ok => setTimeout(ok, 300))]); if (som.state !== 'running') throw 0;
      const b = await som.decodeAudioData(Uint8Array.from(atob(audio), c => c.charCodeAt(0)).buffer); while (pausa) await pausa.espera; if (atual !== u) return;
      const no = som.createBufferSource(); no.buffer = b; no.connect(medidor); no.onended = () => acabou(u); no.start(); toca = no;
    } catch { if (atual === u) noNavegador(u, x.dito); }
  }
  const boca = {
    getVoices: () => [{ lang: o.lingua, localService: true, default: true }],
    speak(u) {
      if (!u.text) { // inside the person's tap: this is where the browser allows the sound to play later
        try { nav?.speak(new g.SpeechSynthesisUtterance('')); if (Som && !som) { som = new Som(); medidor = som.createAnalyser(); medidor.fftSize = 512; saida = som.createGain(); medidor.connect(saida); saida.connect(som.destination); } som?.resume()?.catch?.(() => {}); } catch { som = null; } return;
      }
      atual = u; dito = `${dito} ${u.text}`.slice(-600); const i = esperam.findIndex(x => x.chave === u.text); if (i < 0) return noNavegador(u, u.text); tocar(u, esperam.splice(i, 1)[0]);
    },
    cancel() { atual = null; const t = toca; toca = null; try { t?.stop(); } catch { } nav?.cancel(); }
  };
  /** Someone spoke over it: silent in 100 milliseconds, without losing its place. retomar() continues from there */
  function pausar() { if (pausa) return; let solta; const p = pausa = { espera: new Promise(ok => { solta = ok; }), solta }; nav?.pause?.(); if (!som) return; const eu = som, t = eu.currentTime; saida.gain.cancelScheduledValues(t); saida.gain.setValueAtTime(saida.gain.value, t); saida.gain.linearRampToValueAtTime(0, t + .1); setTimeout(() => { if (pausa === p) eu.suspend().catch(() => {}); }, 120); }
  function retomar() { const p = pausa; pausa = null; if (!p) return; nav?.resume?.(); if (som) { const t = som.currentTime; som.resume().catch(() => {}); saida.gain.cancelScheduledValues(t); saida.gain.setValueAtTime(saida.gain.value, t); saida.gain.linearRampToValueAtTime(1, t + .1); } p.solta(); }
  const voz = criarVoz({ ...o, global: { SpeechRecognition: g.SpeechRecognition, webkitSpeechRecognition: g.webkitSpeechRecognition, speechSynthesis: boca, SpeechSynthesisUtterance: Fala } });

  return Object.assign(Object.create(voz), {
    /** One answer from the AI. texto(t, n) for each piece, with the number of the sound that says it; with no number, the server made no sound: either it kept silent on purpose, for danger, and nobody speaks, or the voice failed, and it says so; then the browser speaks; som(event) when the sound arrives; fim() when nothing else comes */
    resposta() {
      const sons = new Map(); let semMais = false, desistiu = false, caiu = false, avisa = null, semNumero = [];
      const r = {
        pega: k => new Promise(ok => { const ve = () => { const a = desistiu ? null : sons.get(k); if (!a && !semMais && k !== undefined) return false; clearTimeout(t); avisa = null; ok(a ?? null); return true; }, t = setTimeout(() => { semMais = desistiu = true; ve(); }, espera);
          if (!ve()) avisa = ve; }),
        texto(t, n) {
          if (!/[\p{L}\p{N}]/u.test(t)) return; if (n === undefined && !caiu) { semNumero.push(t); return; } // speaks only if the notice of failure arrives
          const chave = t.replace(/[.!?…。！？।؟۔\s]+/gu, ' ').trim(); esperam.push({ chave, dito: t, n, r }); voz.chegou(`\n${chave}\n`);
        },
        som({ n: k, audio, falhou }) { if (!falhou && audio) { sons.set(k, audio); return avisa?.(); } semMais = caiu = true; const l = semNumero; semNumero = []; for (const t of l) r.texto(t); avisa?.(); },
        fim() { semMais = true; semNumero = []; avisa?.(); }
      };
      return r;
    },
    nivel() { if (!toca) return undefined; const l = new Float32Array(medidor.fftSize); medidor.getFloatTimeDomainData(l); return Math.min(1, Math.sqrt(l.reduce((s, x) => s + x * x, 0) / l.length) * 4); },
    pausar, retomar, /** What it has just said */ dito: () => dito, /** Silent for good: what was missing does not come */ calar() { voz.calar(); esperam = []; retomar(); },
    parar() { voz.parar(); retomar(); esperam = []; som?.close?.()?.catch?.(() => {}); som = medidor = null; }
  });
}
