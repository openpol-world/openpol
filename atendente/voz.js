// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Voice: listen, think, speak, listen again, using only the browser. Without a microphone the person types; without a voice, they read.
// Recognition off the device sends the sound to the browser's company: only with `licenca: true`, given after the person says yes.
import { cortar, frases } from './pecas.js';

const FALAS = { pt: 'pt-BR', en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', ru: 'ru-RU', zh: 'zh-CN', ja: 'ja-JP', hi: 'hi-IN', bn: 'bn-BD', ur: 'ur-PK', ar: 'ar-SA', id: 'id-ID', sw: 'sw-KE' };
const Ouvido = g => g.SpeechRecognition ?? g.webkitSpeechRecognition;
const soLetras = t => t.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
const base = l => l.replace('_', '-').toLowerCase().split('-')[0];

export async function ondeOuve(lingua, g = globalThis) {
  const O = Ouvido(g); if (!O) return 'nao';
  try { if (await O.available?.({ langs: [FALAS[lingua] ?? lingua], processLocally: true }) === 'available') return 'aparelho'; } catch { }
  return 'empresa';
}
/** Best voice for the language. An off-device voice only with permission; a voice of another language, never. */
export function escolherVoz(vozes, lingua, licenca = false) {
  const fala = (FALAS[lingua] ?? lingua).toLowerCase(), nota = v => (v.lang.replace('_', '-').toLowerCase() === fala ? 2 : 0) + (v.localService ? 4 : 0) + (v.default ? 1 : 0);
  return [...vozes].filter(v => base(v.lang) === base(fala) && (v.localService || licenca)).sort((a, b) => nota(b) - nota(a))[0] ?? null;
}

/** On `aoFalhar`, the page must offer the keyboard. */
export function criarVoz({ lingua, licenca = false, global: g = globalThis, pausa = 1800, porCima = true, aoEstado = () => {}, aoParcial = () => {}, aoOuvir = () => {}, aoInterromper = () => {}, aoFalhar = () => {} }) {
  const fala = FALAS[lingua] ?? lingua, boca = g.speechSynthesis && g.SpeechSynthesisUtterance ? g.speechSynthesis : null;
  let estado = 'parada', local = false, ouve = false, ouvido = null, ouvindoTexto = '', espera = null, vazias = 0, comecando = null;
  let fila = [], resto = '', dizendo = null, vigia = null, veioTudo = false, eco = '';
  const mudar = e => { if (e !== estado) { estado = e; aoEstado(e); } };

  function ligar() {
    if (!ouve || ouvido) return; const O = Ouvido(g), r = new O(); ouvido = r; ouvindoTexto = ''; let pulo = 0;
    Object.assign(r, { lang: fala, continuous: true, interimResults: true, maxAlternatives: 1 }); if (local) r.processLocally = true;
    r.onresult = e => {
      if (ouvido !== r) return; const t = [...e.results].slice(pulo).map(x => x[0].transcript).join(' ').replace(/\s+/g, ' ').trim(); if (!t) return;
      if (estado === 'falando') { if (ehEco(t)) { pulo = [...e.results].filter(x => x.isFinal).length; return; } interromper(); }
      if (estado !== 'ouvindo') return;
      ouvindoTexto = t; vazias = 0; aoParcial(t); clearTimeout(espera); espera = setTimeout(entregar, pausa);
    };
    r.onerror = e => {
      if (ouvido !== r) return; const grave = { 'not-allowed': 'microfone', 'service-not-allowed': 'microfone', 'audio-capture': 'microfone', 'language-not-supported': 'lingua', network: 'rede' }[e.error];
      if (grave) { ouve = false; desligar(); if (estado === 'ouvindo') mudar('parada'); aoFalhar(grave); }
    };
    r.onend = () => {
      if (ouvido !== r) return; ouvido = null; if (ouvindoTexto) return entregar();
      if (estado === 'ouvindo' && ++vazias >= 5) { mudar('parada'); aoFalhar('silencio'); } else if (estado === 'ouvindo' || (estado === 'falando' && porCima)) espera = setTimeout(ligar, 250);
    };
    try { r.start(); } catch { ouvido = null; ouve = false; mudar('parada'); aoFalhar('microfone'); }
  }
  function desligar() { clearTimeout(espera); const r = ouvido; ouvido = null; ouvindoTexto = ''; try { r?.abort(); } catch { } }
  function entregar() { const t = ouvindoTexto; desligar(); if (!t || estado !== 'ouvindo') return; mudar('pensando'); fila = []; resto = ''; veioTudo = false; aoOuvir(t); }
  function ouvir() { eco = ''; desligar(); if (!ouve) return mudar('parada'); vazias = 0; mudar('ouvindo'); ligar(); }
  function ehEco(t) {
    const semEspaco = /^(zh|ja)/.test(fala), partes = semEspaco ? [...soLetras(t).replace(/ /g, '')] : soLetras(t).split(' '), dito = semEspaco ? soLetras(eco) : ` ${soLetras(eco)} `;
    if (partes.length < (semEspaco ? 3 : 2)) return true; // a noise must not cut off speech to someone who is being calmed
    return partes.filter(p => dito.includes(semEspaco ? p : ` ${p} `)).length / partes.length >= 0.6;
  }

  function proxima() {
    if (dizendo) return; const t = fila.shift();
    if (t == null) { if (veioTudo && ['falando', 'pensando'].includes(estado)) ouvir(); return; }
    const voz = boca && escolherVoz(boca.getVoices(), lingua, licenca); if (!voz) { fila = []; return proxima(); }
    const u = dizendo = new g.SpeechSynthesisUtterance(t); Object.assign(u, { voice: voz, lang: voz.lang, rate: 0.95 }); eco = `${eco} ${t}`.slice(-600);
    const segue = () => { if (dizendo !== u) return; clearTimeout(vigia); dizendo = null; proxima(); };
    u.onend = u.onerror = segue; vigia = setTimeout(() => { boca.cancel(); segue(); }, 4000 + t.length * 200);
    if (estado !== 'falando') { mudar('falando'); if (porCima) ligar(); }
    boca.speak(u);
  }
  function silenciar() { clearTimeout(vigia); fila = []; resto = ''; veioTudo = false; dizendo = null; boca?.cancel(); }
  function interromper() { silenciar(); vazias = 0; mudar('ouvindo'); aoInterromper(); }

  return {
    async comecar() {
      if (estado !== 'parada' || comecando) return; const eu = comecando = {};
      boca?.getVoices(); boca?.speak(new g.SpeechSynthesisUtterance(''));
      const onde = await ondeOuve(lingua, g); if (comecando !== eu) return; comecando = null; local = onde === 'aparelho'; ouve = local || (onde === 'empresa' && licenca);
      if (!ouve) return aoFalhar(onde === 'nao' ? 'sem-ouvido' : 'sem-licenca');
      ouvir();
    },
    chegou(texto) { if (!boca) return; const [prontas, falta] = cortar(resto + texto); resto = falta; fila.push(...frases(prontas)); proxima(); },
    acabou({ continua = true } = {}) { fila.push(...frases(resto)); resto = ''; veioTudo = true; if (!continua) ouve = false; proxima(); },
    calar() { if (!['falando', 'pensando'].includes(estado)) return; silenciar(); aoInterromper(); ouvir(); },
    parar() { comecando = null; silenciar(); desligar(); mudar('parada'); },
    get estado() { return estado; }, get podeOuvir() { return !!Ouvido(g); }, get podeFalar() { return !!boca && !!escolherVoz(boca.getVoices(), lingua, licenca); }
  };
}
