// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Our ear: it records, notices that the person stopped speaking, sends the sound to our server (/ouvir) and gets the text back with its punctuation. ElevenLabs does the transcribing: the texts are in chamado/escuta.
// It serves Neo and the Station. It exists because the browser's ear is missing in many places, and in others it says it exists and fails.
// Nothing leaves before the tap on the microphone. If nobody spoke, the sound dies here. The caller decides on the person's yes and on going back to the browser's ear.
import { gravar, vigiar } from './gravar.js'; import { estaAberta } from '../atendente/conversa.js';

/** In milliseconds: the silence that closes a line (short, so he answers soon: whoever only took a breath goes on, and the two parts are joined), the longest a line can be, how long to wait for the first word and for the server's answer */
export const SILENCIO = 600, LIMITE = 59000, CURTO = 45000, SEM_FALA = 12000, PRAZO = 12000;
/** The server refuses more than 1 MB. Those that only record in mp4 (iPhone) may ignore the 32 kbit: stop earlier */
export const maximo = (g = globalThis) => (g.MediaRecorder?.isTypeSupported?.('audio/webm') === false ? CURTO : LIMITE);
/** 32 kbit per second are enough for voice: one minute is about 250 KB */
const BITS = 32000;
export const podeGravar = (g = globalThis) => Boolean(g.navigator?.mediaDevices?.getUserMedia && g.MediaRecorder && (g.AudioContext ?? g.webkitAudioContext));

/**
 * perceber() returns a function that receives each sound level (0 to 1) and its time, and says where we are:
 *   'espera' | 'falando' | 'acabou' (send it) | 'nada' (nobody spoke: throw it away) | 'surdo' (the microphone only gives zero)
 * The noise of the place is the lowest of the last 3 seconds: whoever speaks breathes between words. Voice is what goes well above it.
 */
/** ja: the person is already speaking, and `antes` holds the last levels up to here */
export function perceber({ silencio = SILENCIO, limite = LIMITE, semFala = SEM_FALA, ja = false, antes = [] } = {}) {
  const ultimos = [...antes]; let seguidos = 0, falou = ja, ultima = 0, vivo = false;
  return Object.assign((n, ms) => {
    if (n > 0) vivo = true; else if (!vivo && ms > 3000) return 'surdo';
    ultimos.push(n); if (ultimos.length > 38) ultimos.shift();
    if (n > Math.min(.3, Math.max(.05, Math.min(...ultimos) * 2.5 + .03))) { if (++seguidos >= 2) falou = true; if (falou) ultima = ms; } else seguidos = 0;
    if (falou) return ms - ultima >= silencio || ms >= limite ? 'acabou' : 'falando';
    return ms >= Math.min(semFala, limite) ? 'nada' : 'espera';
  }, { niveis: ultimos, comecou: () => falou });
}

/**
 * Did the person speak over the AI? A single threshold, measured at the start, while the AI speaks: what is left of its voice in the microphone counts as noise of the place.
 * Only 300 milliseconds of continuous voice count: a short cough, a door or a knock silence nobody. Returns a function that takes each level and its time
 */
export function porCima({ mede = 600, seguido = 300 } = {}) {
  const comeco = [], niveis = []; let limiar = 0, ultimos = [];
  return Object.assign((n, ms) => {
    niveis.push(n); if (niveis.length > 38) niveis.shift(); if (ms < mede) { comeco.push(n); return false; }
    limiar ||= Math.min(.3, Math.max(.08, Math.max(0, ...comeco) * 1.5 + .03)); ultimos.push([ms, n > limiar]); while (ultimos.length > 1 && ultimos[1][0] <= ms - seguido) ultimos.shift();
    return ms - ultimos[0][0] >= seguido && ultimos[0][1] && ultimos.filter(([, alto]) => !alto).length <= 1; // between two syllables the level drops for an instant
  }, { niveis });
}
/** The microphone hears the AI too. It is an echo when what arrived is, in the same order, in what the AI has just said: then nobody interrupted it */
export function soEco(texto, dito) {
  const partes = t => (t.toLowerCase().normalize('NFKC').match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|[\p{L}\p{M}\p{N}]+/gu) ?? []), pares = l => (l.length < 2 ? l : l.slice(1).map((x, i) => `${l[i]} ${x}`));
  const veio = partes(texto), foi = partes(dito); if (!veio.length) return true; const tem = new Set(veio.length < 2 ? foi : pares(foi)), l = pares(veio); return l.filter(x => tem.has(x)).length / l.length >= .6;
}

/** The sound becomes text on our server. sala: 'neocop' or 'conversa', which is the Station. vez: how many turns this page has already sent; the server does not keep conversations, and the page does the counting. With no speech in it, the text comes back empty. It throws when the route fails or takes too long: the caller tries another way */
export async function transcrever(som, { endereco, sala, lingua, vez = 1, buscar = (...a) => fetch(...a), prazo = PRAZO, sinal }) {
  const corta = AbortSignal.timeout(prazo), r = await buscar(`${endereco}/ouvir?lingua=${lingua}&sala=${sala}&n=${vez}`, { method: 'POST', body: som, headers: { 'content-type': som.type || 'audio/webm' }, credentials: 'omit', cache: 'no-store', referrerPolicy: 'origin', signal: sinal ? AbortSignal.any?.([corta, sinal]) ?? corta : corta });
  const x = await r.json(); if (!r.ok || typeof x.texto !== 'string') throw new Error(x.erro ?? 'fora'); return x.texto.trim();
}

/**
 * nossoOuvido({ endereco, sala, lingua, aoEnviar }) has the shape of the browser's ear (SpeechRecognition): atendente/voz.js uses one or the other without knowing which.
 *   aoEnviar()   the person stopped speaking, and the sound is on its way: show that the page is understanding
 * While the sound becomes text, the microphone stays open. If the person had only taken a breath and went on, the page hears the rest and delivers it all together. If they went quiet, that leftover dies here, without leaving the device
 * If the server failed, the error is 'network'. Microphone denied, 'not-allowed'. A microphone that gives only zeros, 'network' too: the browser's may hear
 */
export function nossoOuvido({ endereco, sala, lingua, conta = () => 1, aoEnviar = () => {}, lembrada = () => '', grava = gravar, buscar, prazos = {} }) {
  return class {
    /** For atendente/voz.js, "it may turn on": the person's yes, when the page asks for it, came before */
    static async available() { return 'available'; }
    #g = null; #resto = null; #fim = false; #corta = new AbortController();
    async start() {
      const veio = lembrada(); if (veio) { await null; return this.#chegou(veio); }
      const onde = perceber({ limite: maximo(), ...prazos }); let feito = false;
      try {
        const g = await grava({ bits: BITS, aoNivel: (n, s) => { if (feito || this.#fim || !this.#g) return; const e = onde(n, s * 1000); if (e === 'espera' || e === 'falando') return; feito = true; if (e === 'acabou') return void this.#manda(onde.niveis); this.#solta(); if (e === 'surdo') this.#erro('network'); this.#acaba(); } });
        if (this.#fim) return g.cancelar(); this.#g = g;
      } catch { this.#erro('not-allowed'); }
    }
    async #manda(niveis) {
      let g = this.#g, tudo = ''; this.#g = null; aoEnviar();
      for (let vez = 1; g; vez++) {
        const som = g.parar(), segue = vez < 4 ? this.#continua(niveis) : null; g = null;
        try {
          const { blob } = await som; if (this.#fim) return; const texto = await transcrever(blob, { endereco, sala, lingua, vez: conta(), buscar, prazo: prazos.resposta, sinal: this.#corta.signal }); if (this.#fim) return;
          tudo = [tudo, texto].filter(Boolean).join(/^(zh|ja)/.test(lingua) ? '' : ' ');
        } catch { segue?.larga(); if (!tudo) return this.#erro('network'); break; } // the first part is already text: it goes ahead
        const mais = await segue?.fim(); if (this.#fim) return; if (mais) { g = mais.g; niveis = mais.niveis; }
      }
      this.#chegou(tudo);
    }
    /** The microphone that stays open. fim(): whoever kept talking is heard until they go quiet, and the recording comes; whoever did not, nothing */
    #continua(antes) {
      const onde = perceber({ limite: maximo(), ...prazos, antes }); let g = null, largou = false, acabou = false, avisa = null; const larga = () => { largou = true; if (this.#resto === larga) this.#resto = null; g?.cancelar(); g = null; avisa?.(); }; this.#resto = larga;
      const veio = grava({ bits: BITS, aoNivel: (n, s) => { if (!largou && !acabou && onde(n, s * 1000) === 'acabou') { acabou = true; avisa?.(); } } }).then(x => { if (largou) x.cancelar(); else g = x; }, () => {});
      return { larga, fim: async () => { if (!onde.comecou()) return void larga(); await veio; if (!acabou) await new Promise(ok => { avisa = ok; if (largou) ok(); }); if (!g || this.#fim) return void larga(); const x = g; g = null; this.#resto = null; return { g: x, niveis: onde.niveis }; } };
    }
    #chegou(texto) { if (this.#fim) return; if (texto) this.onresult?.({ results: [Object.assign([{ transcript: texto }], { isFinal: true })] }); this.#acaba(); }
    #solta() { const g = this.#g; this.#g = null; g?.cancelar(); }
    #erro(error) { if (!this.#fim) this.onerror?.({ error }); }
    #acaba() { if (this.#fim) return; this.#fim = true; this.onend?.(); }
    abort() { this.#fim = true; this.#corta.abort(); this.#solta(); this.#resto?.(); }
  };
}

/**
 * The ear while the AI speaks. Nothing leaves the device until the person speaks over it.
 *   aoVoz()       they started: silence the AI now, undoing nothing     aoEnviar()   they stopped, and the sound is on its way
 *   aoTexto(t)    it really was the person: the AI's turn ended here      aoFalso()    it was nobody, it was an echo or the route failed: pick up where it stopped
 *   dito()        what the AI has just said                        parar()      closes at once, without notice
 */
export function vigia({ endereco, sala, lingua, conta = () => 1, abre = vigiar, buscar, prazos = {}, dito = () => '', aoVoz = () => {}, aoEnviar = () => {}, aoTexto = () => {}, aoFalso = () => {} }) {
  const nota = porCima(prazos), corta = new AbortController(); let g = null, fim = false, falou = false, onde = null, desde = 0;
  const larga = () => { const x = g; g = null; x?.cancelar(); }, falso = () => { if (fim) return; fim = true; larga(); aoFalso(); };
  async function manda() {
    const x = g; g = null; aoEnviar();
    try { const { blob } = await x.parar(); if (fim) return; const texto = await transcrever(blob, { endereco, sala, lingua, vez: conta(), buscar, prazo: prazos.resposta, sinal: corta.signal }); if (fim) return; if (!texto || soEco(texto, dito())) return falso(); fim = true; aoTexto(texto); } catch { falso(); }
  }
  abre({ bits: BITS, aoNivel(n, ms) {
    if (fim || !g) return; if (falou) { if (onde(n, ms - desde) !== 'falando') manda(); return; }
    if (nota(n, ms)) { falou = true; desde = ms; g.segurar(); onde = perceber({ limite: maximo() - 2000, ...prazos, ja: true, antes: nota.niveis }); aoVoz(); }
  } }).then(x => { if (fim) x.cancelar(); else g = x; }, () => { fim = true; }); // without a microphone, it speaks to the end, and a tap interrupts
  return { parar() { fim = true; corta.abort(); larga(); }, get falando() { return falou && !fim; } };
}

/** What a page needs: tem() asks the server once whether it is listening; global(aoEnviar) is what goes to atendente/voz.js in place of the browser, with the same mouth; texto(som) is for the message already recorded, of up to `segundos()` */
export function daPagina({ endereco, sala, lingua, g = globalThis, aberta = estaAberta, ...o }) {
  let n = 0, pronta = ''; const conta = () => ++n, base = { endereco, sala, lingua, conta, ...o }, lembrada = () => { const t = pronta; pronta = ''; return t; };
  return {
    vigiar: x => vigia({ ...base, ...x }), /** What was already said over the AI: the next ear delivers it at once, without opening the microphone */ lembrar(t) { pronta = t; },
    segundos: () => maximo(g) / 1000, tem: async () => podeGravar(g) && aberta({ endereco, sala: 'ouvir' }), texto: som => transcrever(som, { endereco, sala, lingua, vez: conta(), ...o }),
    global: aoEnviar => ({ SpeechRecognition: nossoOuvido({ ...base, aoEnviar, lembrada }), speechSynthesis: g.speechSynthesis, SpeechSynthesisUtterance: g.SpeechSynthesisUtterance, AudioContext: g.AudioContext, webkitAudioContext: g.webkitAudioContext })
  };
}
