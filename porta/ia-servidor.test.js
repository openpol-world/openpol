// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Station and the server together. The server code is the real one; only Anthropic and ElevenLabs are fake, and the keys are made up.
import test from 'node:test'; import assert from 'node:assert/strict';
class No { constructor(t) { Object.assign(this, { tag: t, filhos: [], dataset: {}, style: { setProperty() {} }, className: '' }); this.classList = { add() {}, remove() {}, toggle() {} }; } setAttribute() {} append(...f) { this.filhos.push(...f); } replaceChildren(...f) { this.filhos = f; } addEventListener() {} remove() {} querySelector() { return null; } }
const guarda = { getItem: () => null, setItem() {}, removeItem() {} }, html = new No('html'); html.lang = 'pt-BR';
Object.assign(globalThis, { document: { documentElement: html, body: new No('body'), createElement: t => new No(t), createElementNS: (_, t) => new No(t), getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {} }, localStorage: guarda, sessionStorage: guarda });
const { criarIA } = await import('./ia.js'), { default: S } = await import('./simulacao.pt.js'), { criarAtendente } = await import('../atendente/atender.js');

const PAINEL = { ABERTO: 'sim', ANTHROPIC_API_KEY: 'mentira', ELEVENLABS_API_KEY: 'mentira', VOZ_NEOCOP: 'VozDeMentira0000000A' }, FRASES = ['Estou aqui. ', 'Vamos por partes.'];
const espere = async f => { for (let n = 0; n < 4000; n++) { if (f()) return; await new Promise(r => setTimeout(r, 5)); } assert.fail('não chegou'); };
const rio = l => new Response(l.map(e => `data: ${JSON.stringify(e)}\n\n`).join(''));
const resposta = () => rio([{ type: 'message_start', message: { usage: { input_tokens: 9 } } }, { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } }, ...FRASES.map(text => ({ type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text } })), { type: 'content_block_stop', index: 0 }, { type: 'message_delta', delta: { stop_reason: 'end_turn' }, usage: { output_tokens: 5 } }, { type: 'message_stop' }]);

async function conversa(vozNoAr) {
  const v = { foi: [], sons: [], tela: '', fim: false, pergunta: null }, voz = { chegou() {}, parar() {}, resposta: () => ({ texto: (t, n) => v.sons.push(['frase', n]), som: s => v.sons.push([s.falhou ? 'falhou' : 'som', s.n]), fim: () => v.sons.push(['fim']) }) };
  const servidor = criarAtendente({ buscar: async (u, o) => { const deVoz = String(u).includes('elevenlabs'); v.foi.push([deVoz ? 'voz' : 'ia', o.body]); return !deVoz ? resposta() : vozNoAr ? new Response(new Uint8Array([1, 2, 3])) : new Response('{}', { status: 401 }); } });
  globalThis.fetch = (u, o = {}) => servidor(new Request(u, { method: o.method, body: o.body, headers: { ...o.headers, origin: 'http://localhost' } }), PAINEL);
  const ia = await criarIA({ endereco: 'https://exemplo.invalid', vozDele: true, vozViva: () => voz, jan: { por: e => e, avisar() {}, ocupar() {}, nota() {} }, perguntar: (t, l, f) => { v.pergunta = f; }, pedaco: (t, antes) => { v.tela += t; return antes ?? { el: new No('p') }; }, escutar: () => { v.fim = true; }, aoPerigo() {}, aoGuia() {}, aoVer() {}, aoEnsaio() {}, aoMudar() {} });
  assert.equal(v.foi.length, 0, 'antes de a pessoa mandar nada sai'); ia.recebeu('clonaram meu zap'); await espere(() => v.fim); return v;
}

test('cada frase da resposta chega com o som dela, e a fala da pessoa nunca vai à voz', async () => {
  const v = await conversa(true); assert.match(v.tela, /Estou aqui\.\s*Vamos por partes\./); assert.ok(S.viva.aceito);
  for (const x of [['frase', 0], ['frase', 1], ['som', 0], ['som', 1]]) assert.ok(v.sons.some(y => y.join() === x.join()), x.join(' ')); assert.deepEqual(v.sons.at(-1), ['fim']);
  assert.ok(v.foi.some(([q]) => q === 'voz')); assert.ok(!v.foi.some(([q, b]) => q === 'voz' && b.includes('zap')));
});
test('a voz caiu no servidor: a página é avisada, e o texto chega inteiro', async () => {
  const v = await conversa(false); assert.match(v.tela, /Estou aqui\.\s*Vamos por partes\./); assert.equal(v.sons.filter(x => x[0] === 'falhou').length, 1); assert.ok(!v.sons.some(x => x[0] === 'som'));
});
