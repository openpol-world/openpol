// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's ear: it does not hear itself, makes no sound, does not send the voice out without a licence, and turns off at once.
import test from 'node:test'; import assert from 'node:assert/strict'; import { ouvido, podeOuvir } from './ouvido.js';
const dorme = ms => new Promise(ok => setTimeout(ok, ms));
function navegador(onde) {
  const g = { vivos: [], ligados: 0, falou: 0 };
  g.SpeechRecognition = class { start() { this.aberto = true; g.ligados++; g.vivos.push(this); } abort() { this.aberto = false; } }; if (onde === 'aparelho') g.SpeechRecognition.available = async () => 'available';
  Object.defineProperty(g, 'speechSynthesis', { get() { g.falou++; return { getVoices: () => [], speak() {}, cancel() {} }; } }); g.SpeechSynthesisUtterance = class {};
  g.abertos = () => g.vivos.filter(r => r.aberto); g.diz = t => g.abertos()[0].onresult({ results: [Object.assign([{ transcript: t }], { isFinal: true })] }); return g;
}
const monta = onde => { const g = navegador(onde), d = []; return { g, d, o: ouvido({ lingua: 'pt', global: g, aoOuvir: t => d.push(['ouviu', t]), aoParcial: t => d.push(['parcial', t]), aoEstado: e => d.push(['estado', e]), aoFalhar: c => d.push(['falha', c]) }) }; };
test('a voz sairia do aparelho: sem licença ele não liga, e diz por quê; com o sim, liga', async () => {
  const { g, d, o } = monta('empresa'); await o.ligar(); assert.equal(g.ligados, 0, 'abriu o microfone sem licença'); assert.deepEqual(d.at(-1), ['falha', 'sem-licenca']); assert.equal(o.ligado, false); await o.voltar(); assert.equal(g.ligados, 0); await o.ligar(true); assert.equal(g.abertos().length, 1); o.desligar();
  const a = monta('aparelho'); await a.o.ligar(); assert.equal(a.g.abertos().length, 1); assert.equal(a.g.abertos()[0].processLocally, true); assert.equal(a.g.abertos()[0].lang, 'pt-BR'); a.o.desligar(); assert.equal(podeOuvir({}), false); const s = []; await ouvido({ lingua: 'pt', global: {}, aoFalhar: c => s.push(c) }).ligar(true); assert.deepEqual(s, ['sem-ouvido']);
});
test('a fala vira texto uma vez, e o microfone já está fechado quando ele vai responder', async () => {
  const { g, d, o } = monta('aparelho'); await o.ligar(); g.diz('oi, tudo bem'); assert.deepEqual(d.at(-1), ['parcial', 'oi, tudo bem']); await dorme(1950); assert.deepEqual(d.filter(x => x[0] === 'ouviu'), [['ouviu', 'oi, tudo bem']]); assert.equal(g.abertos().length, 0, 'ouvindo enquanto ele pensa ou fala'); await dorme(400); assert.equal(g.abertos().length, 0, 'voltou sozinho');
  await o.voltar(); assert.equal(g.abertos().length, 1); await o.voltar(); assert.equal(g.abertos().length, 1, 'dois microfones'); o.esperar(); assert.equal(g.abertos().length, 0); await o.voltar(); o.desligar(); assert.equal(g.abertos().length, 0); await o.voltar(); assert.equal(g.abertos().length, 0, 'voltou depois de desligado'); assert.equal(g.falou, 0, 'mexeu na voz do navegador');
});
test('desligar no meio: o que estava sendo dito não é entregue, nem por quem já estava fechando', async () => {
  const { g, d, o } = monta('aparelho'); await o.ligar(); const r = g.abertos()[0]; g.diz('ele vai'); o.desligar(); r.onresult({ results: [Object.assign([{ transcript: 'ele vai voltar' }], { isFinal: true })] }); r.onend(); await dorme(1950); assert.ok(!d.some(x => x[0] === 'ouviu')); assert.deepEqual(d.at(-1), ['estado', 'parada']);
  const b = monta('aparelho'), abrindo = b.o.ligar(); b.o.desligar(); await abrindo; assert.equal(b.g.abertos().length, 0, 'abriu depois de desligado');
});
test('microfone negado: desliga e avisa', async () => { const { g, d, o } = monta('aparelho'); await o.ligar(); g.abertos()[0].onerror({ error: 'not-allowed' }); assert.equal(o.ligado, false); assert.deepEqual(d.at(-1), ['falha', 'microfone']); });
/** Our fake ear: diz() delivers a text, falha() brings the server down */
function comNosso(tem, onde = 'empresa') {
  const g = navegador(onde), d = [], n = { ligados: 0, vivos: [], perguntou: 0 }; const Nosso = class { static async available() { return 'available'; } start() { this.aberto = true; n.ligados++; n.vivos.push(this); } abort() { this.aberto = false; } };
  const nosso = { tem: async () => { n.perguntou++; return tem; }, global: aoEnviar => { n.enviando = aoEnviar; return { SpeechRecognition: Nosso }; } }; return { g, d, n, o: ouvido({ lingua: 'pt', nosso, global: g, aoOuvir: t => d.push(['ouviu', t]), aoEstado: e => d.push(['estado', e]), aoFalhar: c => d.push(['falha', c]) }) };
}
test('com o nosso servidor ouvindo, o toque basta; ele falhou, volta o ouvido do navegador, com a pergunta dele', async () => {
  const { g, d, n, o } = comNosso(true); await o.ligar(); await dorme(5); assert.equal(n.ligados, 1); assert.equal(g.ligados, 0); n.enviando(); assert.deepEqual(d.at(-1), ['estado', 'pensando']); const r = n.vivos[0]; r.onresult({ results: [Object.assign([{ transcript: 'Quem é você?' }], { isFinal: true })] }); r.aberto = false; r.onend(); assert.deepEqual(d.at(-1), ['ouviu', 'Quem é você?']); assert.ok(n.vivos.every(x => !x.aberto), 'ouvindo enquanto ele responde');
  await o.voltar(); await dorme(5); assert.equal(n.ligados, 2); assert.equal(n.perguntou, 1); n.vivos[1].onerror({ error: 'network' }); await dorme(10); assert.deepEqual(d.at(-1), ['falha', 'sem-licenca'], 'a voz iria à empresa do navegador sem perguntar'); assert.equal(g.ligados, 0); await o.ligar(true); await dorme(5); assert.equal(g.ligados, 1); o.desligar();
  const f = comNosso(false, 'aparelho'); await f.o.ligar(); await dorme(5); assert.equal(f.n.ligados, 0); assert.equal(f.g.ligados, 1); f.o.desligar(); const x = comNosso(true), abrindo = x.o.ligar(); x.o.desligar(); await abrindo; await dorme(5); assert.equal(x.n.ligados, 0, 'abriu depois de desligado');
});
test('ele fala, e o microfone só mede: a voz por cima avisa, a fala vira a vez da pessoa, e o alarme falso não desfaz nada', async () => {
  const d = [], g = navegador('aparelho'); let x, fechou = 0; class Mudo { static async available() { return 'available'; } start() {} abort() {} }
  const o = ouvido({ lingua: 'pt', global: g, nosso: { tem: async () => true, global: () => ({ SpeechRecognition: Mudo }), vigiar: y => { x = { ...y, falando: false, parar() { fechou++; } }; return x; } }, aoVoz: () => d.push('voz'), aoFalso: () => d.push('falso'), aoOuvir: t => d.push(t), aoEstado: e => d.push(e) });
  o.vigiar(() => ''); assert.equal(x, undefined, 'mediu sem o toque no microfone'); await o.ligar(true); await dorme(5); o.vigiar(() => ''); assert.equal(x, undefined, 'dois ouvidos ao mesmo tempo'); o.esperar(); o.vigiar(() => 'oi'); assert.equal(x.dito(), 'oi'); d.length = 0;
  x.aoVoz(); x.falando = true; assert.equal(o.porCima, true); await o.voltar(); assert.equal(o.ouvindo, false, 'abriu outro ouvido por cima da fala'); x.aoFalso(); assert.deepEqual(d, ['voz', 'falso']); assert.equal(o.porCima, false);
  o.vigiar(() => ''); x.aoVoz(); x.aoEnviar(); x.aoTexto('Espera'); assert.deepEqual(d.slice(2), ['voz', 'pensando', 'pensando', 'Espera']); o.vigiar(() => ''); const velho = x; o.desligar(); assert.ok(fechou >= 1); velho.aoVoz(); assert.notEqual(d.at(-1), 'voz', 'desligado, nada chega'); x = undefined; o.vigiar(() => ''); assert.equal(x, undefined);
  await o.ligar(true); await dorme(5); o.esperar(); for (let i = 0; i < 3; i++) { o.vigiar(() => ''); x.aoFalso(); } x = undefined; o.vigiar(() => ''); assert.equal(x, undefined, 'três alarmes falsos: ele fala até o fim'); o.esperar(); o.vigiar(() => ''); assert.ok(x, 'na resposta seguinte, ouve de novo'); o.desligar();
});
