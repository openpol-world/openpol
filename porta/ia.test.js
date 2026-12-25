// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The real AI in the Station's window, with a fake server: nothing leaves before the person sends it, there is no card and no yes button, and every drop leaves a way forward.
import test from 'node:test'; import assert from 'node:assert/strict';
class No { constructor(t) { Object.assign(this, { tag: t, filhos: [], dataset: {}, style: { setProperty() {} }, className: '', ouve: {} }); this.classList = { add() {}, remove() {}, toggle() {} }; } setAttribute() {} append(...f) { this.filhos.push(...f); } replaceChildren(...f) { this.filhos = f; } addEventListener(t, f) { this.ouve[t] = f; } remove() { this.fora = true; } querySelector() { return null; } get textContent() { return this.filhos.map(f => f?.textContent ?? String(f)).join(''); } set textContent(t) { this.filhos = [t]; } *todos() { for (const f of this.filhos) if (f instanceof No) { yield f; yield* f.todos(); } } }
const guarda = { getItem: () => null, setItem() {}, removeItem() {} }, html = new No('html'); html.lang = 'pt-BR';
Object.assign(globalThis, { document: { documentElement: html, body: new No('body'), createElement: t => new No(t), createElementNS: (_, t) => new No(t), getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {} }, localStorage: guarda, sessionStorage: guarda });
const { criarIA } = await import('./ia.js'), { default: S } = await import('./simulacao.pt.js'), { default: C } = await import('../conversar/textos.pt.js'), V = S.viva;

const espere = async f => { for (let n = 0; n < 4000; n++) { if (f()) return; await new Promise(r => setTimeout(r, 5)); } assert.fail('não chegou'); };
const eventos = lista => new Response(lista.map(e => `data: ${JSON.stringify(e)}\n\n`).join(''), { headers: { 'content-type': 'text/event-stream' } });
async function sala(resposta, aberto = true, mais = {}) {
  const v = { pedidos: [], fala: '', cartoes: [], pergunta: null, ido: [], nota: '' };
  globalThis.fetch = async (u, o = {}) => { v.pedidos.push(o.body ? JSON.parse(o.body) : String(u)); return o.body ? resposta(v.pedidos.length) : Response.json({ aberto }); };
  const jan = { por: e => v.cartoes.push(e), avisar() {}, ocupar() {}, nota() {} };
  v.ia = await criarIA({ endereco: 'https://exemplo.invalid', jan, perguntar: (t, lista, f) => { v.pergunta = { t, nomes: lista.map(([, n]) => n), toca: n => { v.pergunta = null; f(lista.find(x => x[1] === n)[0]); } }; }, pedaco: (t, antes) => { v.fala += t; return antes ?? { el: new No('p') }; },
    escutar: () => v.ido.push('escuta'), aoPerigo: r => v.ido.push(['perigo', ...r]), aoGuia: () => v.ido.push('guia'), aoVer: (id, t) => v.ido.push(['ver', id, t]), aoEnsaio: t => v.ido.push(['ensaio', t]), aoMudar() {}, ...mais });
  return v;
}
const FIM = { tipo: 'fim', motivo: 'vez', cortes: 0 }, OI = { tipo: 'texto', texto: 'Entendi. ' };

test('a conversa começa no que a pessoa manda: nenhum pedido antes, nenhum cartão, nenhuma pergunta', async () => {
  const v = await sala(() => eventos([OI, FIM])); await new Promise(r => setTimeout(r, 30)); assert.deepEqual(v.pedidos, []); assert.equal(v.ia.ligada, false); assert.equal(v.ia.atende(), true); assert.equal(v.ia.selo, V.selo); assert.match(v.ia.selo, /\bIA\b/, 'o selo diz desde o começo que é uma IA'); assert.equal(v.ia.nota, V.nota);
  v.ia.recebeu('paguei um golpe'); assert.equal(v.pergunta, null); await espere(() => v.ido.length); assert.deepEqual(v.cartoes, []); assert.equal(v.pergunta, null);
});
test('a fala vai com o país, e a resposta chega', async () => {
  const v = await sala(() => eventos([OI, FIM])); v.ia.recebeu('paguei'); v.ia.recebeu('um golpe'); await espere(() => v.ido.length);
  assert.equal(v.fala.trim(), 'Entendi.'); assert.equal(v.pedidos[1].turnos.at(-1).texto, 'paguei\num golpe'); assert.ok(v.pedidos[1].pais); assert.deepEqual(v.ido, ['escuta']);
  v.ia.esquecer(); v.ia.recebeu('outra pessoa'); await espere(() => v.pedidos.length === 4); assert.deepEqual(v.pedidos[3].turnos.map(t => t.texto), ['outra pessoa'], 'depois de apagar, nada da pessoa anterior vai junto');
});
test('fechada, no limite ou sem resposta: a tela diz, e sobra a simulação e os telefones', async () => {
  const f = await sala(() => eventos([]), false); f.ia.recebeu('x'); await espere(() => f.pergunta); assert.ok(f.pergunta.t.startsWith(C.falhas.fechada)); assert.deepEqual(f.pergunta.nomes, [V.naoAceito, V.telefones]); assert.equal(f.ia.atende(), false); f.pergunta.toca(V.telefones); assert.deepEqual(f.ido, ['guia']);
  const c = await sala(() => Response.json({ erro: 'cheia' }, { status: 429 })); c.ia.recebeu('x'); await espere(() => c.pergunta); assert.deepEqual(c.pergunta.nomes, [C.tentar, V.naoAceito, V.telefones]); c.pergunta.toca(V.naoAceito); assert.deepEqual(c.ido, [['ensaio', 'x']]);
  const l = await sala(() => eventos([OI, { ...FIM, motivo: 'limite' }])); l.ia.recebeu('x'); await espere(() => l.pergunta); assert.ok(l.pergunta.nomes.includes(V.telefones)); assert.equal(l.ia.ligada, false);
});
test('nenhuma frase da conversa com a IA diz que a fala fica no aparelho', () => { for (const t of [V.nota, V.selo, V.pergunta]) assert.doesNotMatch(t, /tudo fica|só neste aparelho/i); assert.match(V.selo, /IA/); });

const comVoz = async (mais = {}) => { const ditas = [], sons = [], voz = { chegou: t => ditas.push(t), parar: () => sons.push('calou'), resposta: () => ({ texto: (t, n) => sons.push(t, `frase ${n}`), som: s => sons.push(s.n), fim: () => sons.push('fim') }) }; return Object.assign(await sala(() => eventos([{ ...OI, tom: 'doce', som: 0 }, { tipo: 'som', n: 0, audio: 'AAAA' }, FIM]), true, { vozDele: true, vozViva: () => voz, ...mais }), { ditas, sons }); };
test('no ao vivo, o som é pedido e chega; quem só escreve não pede som nenhum', async () => {
  const v = await comVoz(); v.ia.recebeu('x'); await espere(() => v.ido.length); assert.equal(v.pedidos[1].voz, true); assert.deepEqual(v.sons, [OI.texto, 'frase 0', 0, 'fim']); assert.deepEqual(v.ditas, [], 'nenhum aviso é dito em voz alta');
  const e = await comVoz({ vozViva: () => null }); e.ia.recebeu('x'); await espere(() => e.ido.length); assert.equal('voz' in e.pedidos[1], false);
});
test('perigo na resposta cala a voz na hora, antes de abrir os telefones', async () => {
  const tela = { perigo: 'vida', quem: 'propria', situacao: null, passo: null, contato: [] }, ditas = [], sons = [], voz = { chegou: t => ditas.push(t), parar: () => sons.push('calou'), resposta: () => ({ texto: () => sons.push('texto'), som() {}, fim() {} }) };
  const v = await sala(() => eventos([{ ...OI, som: 0 }, { tipo: 'tela', tela }, FIM]), true, { vozDele: true, vozViva: () => voz }); v.ia.recebeu('x'); await espere(() => v.ido.some(x => x[0] === 'perigo')); assert.deepEqual(sons, ['calou'], 'nem a frase que chegou antes da tela vai à voz');
});

// ---------- no voice before the page knows how the answer ended ----------
const { criarVozDele } = await import('./voz-dele.js'), { criarVoz } = await import('../atendente/voz.js');
const LIGUE = 'Ligue agora para a emergência que está na sua tela. ', tela = perigo => ({ tipo: 'tela', tela: { perigo, quem: 'propria', situacao: null, passo: null, contato: [] } }), dorme = ms => new Promise(r => setTimeout(r, ms));
/** The server sends one event at a time. At a promise it stops, until the test lets it go on: nothing here depends on a fast machine */
const aosPoucos = lista => new Response(new ReadableStream({ async start(c) { for (const e of lista) { if (e instanceof Promise) await e; else c.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(e)}\n\n`)); } try { c.close(); } catch { /* the person interrupted */ } } }));
const porteira = () => { let abre; const p = new Promise(ok => { abre = ok; }); return Object.assign(p, { abre }); };
/** The live mode with the real voice and a pretend browser: it writes down what was said out loud */
async function aoVivo(lista, dele, espera = 40) {
  const g = { ditas: [], tocadas: [] }; g.SpeechRecognition = class { constructor() { g.ouvido = this; } start() {} abort() {} }; g.SpeechRecognition.available = async () => 'available'; g.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
  g.speechSynthesis = { getVoices: () => [{ lang: 'pt-BR', localService: true }], speak(u) { if (u.text) { g.ditas.push(u.text.trim()); setTimeout(() => u.onend?.(), 1); } }, cancel() {} };
  g.AudioContext = class { state = 'running'; async resume() {} async close() {} createGain() { return { connect() {}, gain: { value: 1, cancelScheduledValues() {}, setValueAtTime() {}, linearRampToValueAtTime() {} } }; } createAnalyser() { return { connect() {} }; } async decodeAudioData() { return 1; } createBufferSource() { return { connect() {}, start() { g.tocadas.push(1); setTimeout(() => this.onended?.(), 1); }, stop() {} }; } };
  const voz = (dele ? criarVozDele : criarVoz)({ lingua: 'pt', licenca: false, global: g, pausa: 1, espera, porCima: false, aoEstado() {}, aoOuvir() {} }); await voz.comecar(); g.ouvido.onresult({ results: [Object.assign([{ transcript: 'oi' }], { isFinal: true })] }); await espere(() => voz.estado === 'pensando');
  const v = await sala(() => aosPoucos(lista), true, { vozDele: dele, vozViva: () => (voz.estado === 'parada' ? null : voz), escutar: () => { voz.acabou(); v.ido.push('escuta'); } });
  v.ia.recebeu('x'); return Object.assign(v, { g, voz });
}
const texto = (som, t = LIGUE) => ({ tipo: 'texto', texto: t, ...(som !== undefined && { som }) }), CAIU = { tipo: 'som', n: 0, falhou: true };
/** The three ways the voice of the browser used to speak too soon */
const CAMINHOS = [['a voz dele não existe ou acabou a verba', true, [CAIU, texto()]], ['a IA demora mais que a espera entre a frase e o fim', true, [texto(0)]], ['sem a voz dele, só a do navegador', false, [texto()]]];
for (const [nome, dele, antes] of CAMINHOS) test(`nenhuma voz antes da tela: ${nome}`, async () => {
  /** The sentence is already on the screen, longer than the voice waits, and nothing was spoken. Only then does the server send the rest */
  const meio = async (fim, qual) => { const p = porteira(), v = await aoVivo([...antes, p, ...fim], dele); await espere(() => v.fala === LIGUE); await dorme(90); assert.deepEqual([v.g.ditas, v.g.tocadas.length], [[], 0], `${qual}: falou antes`); return Object.assign(v, { segue: p.abre }); };
  const calada = async (v, qual) => { await dorme(90); assert.deepEqual([v.g.ditas, v.g.tocadas.length], [[], 0], qual); };
  for (const perigo of ['vida', 'crise', 'violencia', 'abuso', 'crianca']) { const v = await meio([tela(perigo), { ...FIM, motivo: perigo === 'crianca' ? 'crianca' : 'vez' }], perigo); v.segue(); await espere(() => v.ido.some(x => x[0] === 'perigo')); await calada(v, perigo); }
  const c = await meio([{ ...FIM, motivo: 'crianca' }], 'caso de criança sem tela'); c.segue(); await espere(() => c.ido.some(x => x[0] === 'perigo')); await calada(c, 'caso de criança sem tela');
  const e = await meio([{ tipo: 'erro', codigo: 'fora' }], 'erro'); e.segue(); await espere(() => e.pergunta); await calada(e, 'erro no meio');
  const p = await meio([FIM], 'interrompida'); p.ia.parar(); p.segue(); await calada(p, 'a pessoa interrompeu');
  for (const [como, fim] of [['com tela', [tela('nenhum'), FIM]], ['só o fim', [FIM]]]) { const s = await meio(fim, como); s.segue(); await espere(() => s.g.ditas.length); assert.deepEqual(s.g.ditas, [LIGUE.trim()], `${como}: sem perigo, a frase é dita inteira`); }
});
test('sem perigo, a voz dele toca na ordem quando o som chega, e a que caiu no meio passa ao navegador', async () => {
  const v = await aoVivo([texto(0, 'Uma. '), texto(1, 'Duas. '), tela('nenhum'), { tipo: 'som', n: 0, audio: 'AAAA' }, { tipo: 'som', n: 1, audio: 'AAAA' }, FIM], true, 20_000); await espere(() => v.g.tocadas.length === 2); assert.deepEqual(v.g.ditas, []);
  const q = await aoVivo([texto(0, 'Uma. '), texto(undefined, 'Duas. '), tela('nenhum'), CAIU, FIM], true, 20_000); await espere(() => q.g.ditas.length === 2); assert.deepEqual(q.g.ditas, ['Uma.', 'Duas.'], 'a frase sem número não se perde quando a voz caiu');
});

test('depois de um perigo, o "não" devolve a voz e o perigo negado deixa de contar; quem segue só por escrito continua com o aviso', async () => {
  const tela = { perigo: 'vida', quem: 'propria', situacao: null, passo: null, contato: [] };
  for (const [viva, esperado] of [[true, 'nenhum'], [false, 'vida']]) {
    let ligada = true, n = 0; const voz = { chegou() {}, parar() {}, resposta: () => ({ texto() {}, som() {}, fim() {} }) };
    const v = await sala(() => eventos(n++ ? [OI, FIM] : [OI, { tipo: 'tela', tela }, FIM]), true, { vozDele: true, vozViva: () => (ligada ? voz : null) });
    v.ia.recebeu('x'); await espere(() => v.ido.some(x => x[0] === 'perigo')); ligada = viva; const antes = v.pedidos.length; v.ia.recebeu('y'); await espere(() => v.pedidos.length > antes);
    const p = v.pedidos.at(-1); assert.equal(p.turnos.find(t => t.tela)?.tela.perigo, esperado, `voz ${viva}`); assert.equal(p.voz === true, viva);
  }
});
