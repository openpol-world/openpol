// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's voice in the live talk, with a fake browser and fake sound: each sentence plays once, in order, and the browser's voice steps in when his is missing.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs/promises';
import { criarVozDele } from './voz-dele.js';

const espere = async (f, porque) => { for (let n = 0; n < 8000; n++) { if (f()) return; await new Promise(r => setTimeout(r, 2)); } assert.fail(porque ?? 'não chegou'); }, som64 = n => btoa(String.fromCharCode(n));
function navegador({ contexto = 'running', vozes = [{ lang: 'pt-BR', localService: true }] } = {}) {
  const g = { ditas: [], tocadas: [], paradas: 0, fechados: 0, ouvidos: [] };
  g.SpeechRecognition = class { constructor() { g.ouvidos.push(this); } start() {} abort() {} }; g.SpeechRecognition.available = async () => 'available';
  g.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } }; g.speechSynthesis = { getVoices: () => vozes, speak: u => { if (u.text) g.ditas.push(u); }, cancel() {} };
  g.AudioContext = class { state = contexto; async resume() {} async close() { g.fechados++; } createAnalyser() { return { connect() {}, getFloatTimeDomainData: l => l.fill(.1) }; } async decodeAudioData(b) { const n = new Uint8Array(b)[0]; if (n === 99) throw new Error('estragado'); return n; } createGain() { return { connect() {}, gain: { value: 1, cancelScheduledValues() {}, setValueAtTime() {}, linearRampToValueAtTime(v) { this.value = v; } } }; } createBufferSource() { const no = { connect() {}, start() { g.tocadas.push(no); }, stop() { g.paradas++; } }; return no; } };
  g.ouvir = t => g.ouvidos.at(-1).onresult({ results: [Object.assign([{ transcript: t }], { isFinal: true })] }); return g;
}
const criar = async (g, mais) => { const v = [], voz = criarVozDele({ lingua: 'pt', licenca: false, global: g, pausa: 1, espera: 40, porCima: false, aoEstado: e => v.push(e), aoOuvir: t => v.push(`ouviu ${t}`), ...mais }); await voz.comecar(); g.ouvir('oi'); await espere(() => voz.estado === 'pensando'); return { voz, v, r: voz.resposta() }; };

test('cada pedaço do servidor toca um som só, na ordem, mesmo com duas frases dentro', async () => {
  const g = navegador(), { voz, r } = await criar(g); r.texto('Sinto muito. A culpa não é sua.', 0); r.som({ n: 0, audio: som64(1) }); await espere(() => g.tocadas.length === 1); assert.equal(voz.estado, 'falando'); assert.ok(voz.nivel() > 0 && voz.nivel() <= 1);
  r.texto('…'); r.texto('O que aconteceu?', 1); r.som({ n: 1, audio: som64(2) }); r.fim(); voz.acabou(); await new Promise(ok => setTimeout(ok, 10)); assert.equal(g.tocadas.length, 1, 'a segunda espera a primeira acabar');
  g.tocadas[0].onended(); await espere(() => g.tocadas.length === 2); assert.deepEqual(g.tocadas.map(x => x.buffer), [1, 2]); g.tocadas[1].onended(); assert.equal(voz.estado, 'ouvindo'); assert.equal(g.ditas.length, 0); assert.equal(voz.nivel(), undefined);
});
test('a voz dele faltou: o navegador diz a frase inteira, com os pontos', async () => {
  for (const [nome, falta] of [['falhou', r => r.som({ n: 0, falhou: true })], ['acabou sem som', r => r.fim()], ['demorou', () => {}], ['caiu antes desta frase', () => {}], ['veio estragada', r => r.som({ n: 0, audio: som64(99) })]]) { const g = navegador(), { voz, r } = await criar(g); if (nome === 'caiu antes desta frase') { r.som({ n: 0, falhou: true }); r.texto('Respire. Estou aqui.'); } else r.texto('Respire. Estou aqui.', 0); falta(r); await espere(() => g.ditas.length === 1, nome); assert.equal(g.ditas[0].text, 'Respire. Estou aqui.', nome); assert.equal(g.tocadas.length, 0); voz.acabou(); g.ditas[0].onend(); assert.equal(voz.estado, 'ouvindo', nome); }
  const p = navegador({ contexto: 'suspended' }), { r } = await criar(p); r.texto('Oi.', 0); r.som({ n: 0, audio: som64(1) }); await espere(() => p.ditas.length === 1, 'o navegador não deixou tocar');
  const s = navegador({ vozes: [] }), y = await criar(s); y.r.texto('Oi.', 0); y.r.fim(); y.voz.acabou(); await espere(() => y.voz.estado === 'ouvindo', 'sem voz nenhuma, a conversa segue por escrito');
});
test('calar e sair param o som na hora, e som atrasado não toca', async () => {
  const g = navegador(), { voz, r } = await criar(g); r.texto('Uma. ', 0); r.som({ n: 0, audio: som64(1) }); await espere(() => g.tocadas.length === 1); r.texto('Duas. ', 1); voz.calar(); assert.equal(g.paradas, 1); r.som({ n: 1, audio: som64(2) }); await new Promise(ok => setTimeout(ok, 60)); assert.equal(g.tocadas.length, 1); assert.equal(g.ditas.length, 0);
  voz.parar(); assert.equal(voz.estado, 'parada'); assert.equal(g.fechados, 1);
});
test('a fala ensaiada, que não vem da IA, usa a voz do navegador', async () => { const g = navegador(), { voz } = await criar(g); voz.chegou('Você está em perigo agora? '); assert.equal(g.ditas[0].text, 'Você está em perigo agora?'); });
test('esta parte não fala com servidor nenhum', async () => assert.doesNotMatch(await fs.readFile(new URL('voz-dele.js', import.meta.url), 'utf8'), /fetch\(|https?:|WebSocket/));
test('a primeira frase demorou: o resto daquela resposta fica com a voz do navegador, sem trocar no meio', async () => {
  const g = navegador(), { r } = await criar(g); r.texto('Uma.', 0); r.texto('Duas.', 1); await espere(() => g.ditas.length === 1); r.som({ n: 0, audio: som64(1) }); r.som({ n: 1, audio: som64(2) }); g.ditas[0].onend(); await espere(() => g.ditas.length === 2); assert.equal(g.tocadas.length, 0);
});
test('o servidor calou por perigo, sem avisar queda: nem a voz do navegador fala', async () => {
  const g = navegador(), { voz, r } = await criar(g); r.texto('Os telefones estão na tela.'); r.fim(); voz.acabou(); await espere(() => voz.estado === 'ouvindo'); assert.deepEqual([g.tocadas.length, g.ditas.length], [0, 0]);
});
