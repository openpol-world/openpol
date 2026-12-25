// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Recording a message on this device. The sound becomes a file in the page's memory. From here it goes nowhere: what sends it, and only after the person's tap or yes, is ouvir.js.
/** What the browser already offers to separate the person's voice from the rest. It is a preference, never a requirement, and is asked for again each time: some browsers forget */
export const COMO = Object.freeze({ echoCancellation: true, noiseSuppression: true, autoGainControl: true, voiceIsolation: true });
/** bits: the quality of the sound, per second; without it, the browser's own. Asks for the microphone and starts. If it fails, it throws: the caller offers the keyboard. aoNivel(0 to 1) comes some 12 times a second, to draw the wave */
export async function gravar({ aoNivel = () => {}, bits } = {}) {
  const som = await navigator.mediaDevices.getUserMedia({ audio: { ...COMO } }), rec = new MediaRecorder(som, bits && { audioBitsPerSecond: bits }), partes = [], ondas = [], comeco = performance.now();
  const ctx = new (globalThis.AudioContext ?? globalThis.webkitAudioContext)(), olho = ctx.createAnalyser(); olho.fftSize = 512; ctx.createMediaStreamSource(som).connect(olho); const dados = new Uint8Array(olho.fftSize);
  const mede = setInterval(() => { olho.getByteTimeDomainData(dados); let s = 0; for (const x of dados) s += ((x - 128) / 128) ** 2; const n = Math.min(1, Math.sqrt(s / dados.length) * 4); ondas.push(n); aoNivel(n, (performance.now() - comeco) / 1000); }, 80);
  const fechar = () => { clearInterval(mede); som.getTracks().forEach(t => t.stop()); ctx.close().catch(() => {}); };
  rec.ondataavailable = e => { if (e.data.size) partes.push(e.data); }; rec.start();
  return {
    parar: () => new Promise(ok => { const segundos = (performance.now() - comeco) / 1000; rec.onstop = () => { fechar(); ok({ blob: new Blob(partes, { type: rec.mimeType }), segundos, ondas: resumir(ondas) }); }; if (rec.state === 'inactive') rec.onstop(); else rec.stop(); }),
    cancelar() { rec.ondataavailable = null; try { rec.stop(); } catch { } fechar(); }
  };
}
/**
 * The microphone open while the AI speaks, so the person can speak over it. It only measures the level: aoNivel(0 to 1, milliseconds), 20 times a second.
 * The sound stays in memory and is thrown away all the time: only the last stretch is left, between 0.8 and 1.6 seconds, so the first word is not lost.
 *   segurar()   the person started to speak: from here on nothing is thrown away     parar() → { blob }     cancelar()
 */
export async function vigiar({ aoNivel = () => {}, bits } = {}) {
  const GIRO = 800, som = await navigator.mediaDevices.getUserMedia({ audio: { ...COMO } }), comeco = performance.now(), agora = () => performance.now() - comeco;
  const ctx = new (globalThis.AudioContext ?? globalThis.webkitAudioContext)(), olho = ctx.createAnalyser(); olho.fftSize = 2048; ctx.createMediaStreamSource(som).connect(olho); const dados = new Uint8Array(olho.fftSize);
  const nova = () => { const x = { rec: new MediaRecorder(som, bits && { audioBitsPerSecond: bits }), partes: [], desde: agora() }; x.rec.ondataavailable = e => { if (e.data.size) x.partes.push(e.data); }; x.rec.start(); return x; };
  const solta = x => { if (!x) return; x.rec.ondataavailable = null; x.partes.length = 0; try { x.rec.stop(); } catch { /* already stopped */ } };
  let velha = nova(), moca = null, segura = false;
  const mede = setInterval(() => {
    olho.getByteTimeDomainData(dados); let s = 0; for (const x of dados) s += ((x - 128) / 128) ** 2; const ms = agora();
    if (!segura) { if (moca && ms - moca.desde >= GIRO) { solta(velha); velha = moca; moca = null; } if (!moca && ms - velha.desde >= GIRO) try { moca = nova(); } catch { /* a single recorder: what there is stays */ } }
    aoNivel(Math.min(1, Math.sqrt(s / dados.length) * 4), ms);
  }, 50);
  const fechar = () => { clearInterval(mede); solta(moca); moca = null; som.getTracks().forEach(t => t.stop()); ctx.close().catch(() => {}); };
  return {
    segurar() { segura = true; solta(moca); moca = null; },
    parar: () => new Promise(ok => { const { rec, partes } = velha; rec.onstop = () => { fechar(); ok({ blob: new Blob(partes, { type: rec.mimeType }) }); }; if (rec.state === 'inactive') rec.onstop(); else rec.stop(); }),
    cancelar() { solta(velha); fechar(); }
  };
}
/** The whole wave in 36 bars */
export function resumir(ondas, n = 36) { const l = ondas.length ? ondas : [0]; return Array.from({ length: n }, (_, i) => { const de = Math.floor(i * l.length / n), ate = Math.max(de + 1, Math.floor((i + 1) * l.length / n)); return Math.max(...l.slice(de, ate)); }); }
export const relogio = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
