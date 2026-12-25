// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The conversation page: a sentence the page marks as a child's case does not leave the device, and the conversation with the AI ends there. Walks through the real screen, with a fake server.
import test from 'node:test'; import assert from 'node:assert/strict'; import { registerHooks } from 'node:module';
import { No } from '../porta/sinais/pagina.mjs';
registerHooks({ load: (url, ctx, seguir) => url.endsWith('/atendente/endereco.js') ? { format: 'module', shortCircuit: true, source: "export const ENDERECO = 'https://exemplo.invalid', ENDERECO_NEOCOP = '';" } : seguir(url, ctx) });
const corpo = new No('body'), ids = Object.fromEntries(['tela', 'sair'].map(id => { const e = new No('div'); e.id = id; corpo.append(e); return [id, e]; })), raiz = new No('html'), mudo = () => {}, guarda = { getItem: () => null, setItem: mudo, removeItem: mudo }; raiz.lang = 'pt-BR';
No.prototype.before ??= function (...f) { const l = this.pai.filhos, i = l.indexOf(this); f = f.filter(x => x instanceof No); for (const x of f) { x.remove(); x.pai = this.pai; } const j = this.pai.filhos.indexOf(this); this.pai.filhos.splice(j, 0, ...f); };
No.prototype.after ??= function (...f) { for (const x of f) { this.pai.append(x); const l = this.pai.filhos; l.splice(l.indexOf(x), 1); l.splice(l.indexOf(this) + 1, 0, x); } };
const relogio = globalThis.setTimeout; globalThis.setTimeout = (f, t, ...a) => { const r = relogio(f, t === 1800 ? 5 : t, ...a); if (t > 2000) r.unref(); return r; }; // the one-minute limit of the conversation does not keep the test open, and the 1.8 s pause after each line is made short
const saiu = []; let responde = () => [];
Object.assign(globalThis, { document: { body: corpo, documentElement: raiz, createElement: t => new No(t), createElementNS: (_, t) => new No(t), getElementById: id => ids[id] ?? null, querySelector: s => corpo.querySelector(s), querySelectorAll: s => corpo.querySelectorAll(s), addEventListener: mudo },
  window: { sessionStorage: guarda, localStorage: guarda }, sessionStorage: guarda, localStorage: guarda, requestAnimationFrame: f => setTimeout(f, 0), location: { hash: '', pathname: '/conversar/', search: '', replace: mudo, reload: mudo }, history: { state: null, pushState: mudo, replaceState: mudo, back: mudo }, matchMedia: () => ({ matches: true, addEventListener: mudo }), scrollTo: mudo, addEventListener: mudo,
  fetch: async (u, o = {}) => { if (!o.body) return Response.json({ aberto: true }); const t = JSON.parse(o.body).turnos.at(-1).texto; saiu.push(t); return new Response(responde(t).map(e => `data: ${JSON.stringify(e)}\n\n`).join(''), { headers: { 'content-type': 'text/event-stream' } }); } });
const { default: S } = await import('./textos.pt.js'), { default: C } = await import('../porta/caminho.pt.js'), { T } = await import('../porta/textos.pt.js');

const tela = ids.tela, botao = nome => [...tela.todos()].find(b => b.tagName === 'BUTTON' && b.textContent === nome), espera = async (f, oque) => { for (let n = 0; n < 4000 && !f(); n++) await new Promise(r => setTimeout(r, 5)); assert.ok(f(), oque); };
let vez = 0;
const abre = async () => { tela.replaceChildren(); saiu.length = 0; await import(`./app.js?${++vez}`); await espera(() => botao(S.escrever), 'o aceite não abriu'); botao(S.escrever).click(); await espera(() => tela.querySelector('textarea'), 'a conversa não abriu'); };
const manda = async t => { const f = tela.querySelector('form'); tela.querySelector('textarea').value = t; for (const g of f.ouve.submit) g({ preventDefault() {} }); await new Promise(r => setTimeout(r, 40)); };
/** The adult needs no other tap: what to do, what to say, what not to delete and who to tell are already on the screen */
const basta = quem => { const p = C.passos.ajudo; for (const f of [p.perigo.frases[0], C.primeiro.sumiu[1], p.culpaPerto.dizer, p.silencio.titulo, p.naoapague.titulo, p.provas.frases[2], p.linha.titulo]) assert.ok(tela.textContent.includes(f), `${quem}: falta na tela "${f}"`); };
const fechou = () => { assert.ok(botao(C.abrir), 'falta o caminho de frases fixas'); assert.ok(!tela.querySelector('.co-urgente').hidden && tela.querySelectorAll('.op-ligar, .sc-contato, a').length, 'faltam os contatos'); assert.ok(tela.querySelector('form').hidden, 'ainda dá para escrever'); };

test('frase comum vai para a IA; quando a IA diz que é caso de criança, a conversa acaba, mesmo com o adulto que pede ajuda', async () => {
  responde = t => [{ tipo: 'texto', texto: 'Entendi. ' }, ...(t === 'e agora?' ? [{ tipo: 'tela', tela: { perigo: 'crianca', quem: 'outra', situacao: null, passo: null, contato: ['crianca'] } }] : []), { tipo: 'fim', motivo: 'vez', cortes: 0 }];
  await abre(); await manda('paguei um pix e era golpe'); await espera(() => saiu.length === 1, 'a frase comum não saiu: a prova não vale'); await manda('e agora?'); await espera(() => botao(C.abrir), 'a conversa seguiu'); fechou(); basta('a IA percebeu'); assert.ok(!tela.textContent.includes(T.risco.crianca[2]), 'o adulto recebeu a frase escrita para a criança'); await manda('mais uma'); assert.deepEqual(saiu, ['paguei um pix e era golpe', 'e agora?']);
});
test('frase marcada como caso de criança não sai do aparelho, nem a de quem diz que é adulto, nem o que vier depois', async () => {
  responde = () => [{ tipo: 'texto', texto: 'Entendi. ' }, { tipo: 'fim', motivo: 'vez', cortes: 0 }];
  for (const f of ['tenho 13 anos e estão me ameaçando', 'sou adulta, estão chantageando minha filha de 12 anos', 'meu filho de 9 anos sumiu, socorro']) {
    await abre(); await manda(f); fechou(); basta(f); await manda('paguei um pix e era golpe'); assert.deepEqual(saiu, [], f);
    botao(S.apagar).click(); assert.ok(!botao(S.recomecar), `${f}: a tela ofereceu outra conversa com a IA`);
  }
  await abre(); await manda('tenho 13 anos'); botao(C.abrir).click(); await espera(() => botao(C.passos.eu.perigo.sim), 'a entrada pergunta do perigo'); botao(C.passos.eu.perigo.sim).click(); await espera(() => botao(C.quem.ajudo), 'sem saber quem fala, o caminho pergunta quem precisa de ajuda');
});
test('o adulto que interrompe a IA depois do aviso não vira a criança; quem fala por si recebe as frases dela', async () => {
  for (const quem of ['outra', 'propria']) {
    const antes = globalThis.fetch; globalThis.fetch = async (u, o = {}) => { if (!o.body) return Response.json({ aberto: true }); saiu.push('foi'); return new Response(new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode(`data: ${JSON.stringify({ tipo: 'tela', tela: { perigo: 'crianca', quem, situacao: null, passo: null, contato: ['crianca'] } })}\n\n`)); } })); };
    await abre(); await manda('e agora?'); await espera(() => !tela.querySelector('.co-urgente').hidden, 'os contatos não vieram'); botao(S.perigo).click(); globalThis.fetch = antes; await espera(() => botao(C.abrir), `${quem}: a conversa seguiu`); fechou(); assert.equal(tela.textContent.includes(T.risco.crianca[2]), quem === 'propria', quem);
  }
});

// ---------- the voice waits for the page to know how the answer ended ----------
test('no modo de voz, a frase da IA só é dita depois do fim sem perigo; com perigo, erro ou caso de criança ela não é dita', async () => {
  let falas = []; const ditas = () => falas.map(f => f.t).join(' '), antes = globalThis.fetch, LIGUE = 'Ligue agora para a emergência. ', dorme = ms => new Promise(r => setTimeout(r, ms)), tela = perigo => ({ tipo: 'tela', tela: { perigo, quem: 'propria', situacao: null, passo: null, contato: [] } }), FIM = { tipo: 'fim', motivo: 'vez', cortes: 0 };
  class Ouve { constructor() { Ouve.agora = this; } start() {} abort() {} } Ouve.available = async () => 'available';
  Object.assign(globalThis, { SpeechRecognition: Ouve, SpeechSynthesisUtterance: class { constructor(t) { this.text = t; } }, speechSynthesis: { getVoices: () => [{ lang: 'pt-BR', localService: true }], speak(u) { if (u.text) { const f = { t: u.text.trim() }; falas.push(f); setTimeout(() => { u.onend?.(); f.fim = true; }, 1); } }, cancel() {} } });
  try {
    for (const [nome, fim, diz] of [['vida', [tela('vida'), FIM]], ['violência', [tela('violencia'), FIM]], ['criança', [tela('crianca'), { ...FIM, motivo: 'crianca' }]], ['criança sem tela', [{ ...FIM, motivo: 'crianca' }]], ['erro', [{ tipo: 'erro', codigo: 'fora' }]], ['sem perigo', [tela('nenhum'), FIM], true], ['só o fim', [FIM], true]]) {
      let acaba; const espera1 = new Promise(ok => { acaba = ok; }), manda1 = (c, l) => { for (const e of l) c.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(e)}\n\n`)); };
      globalThis.fetch = async (u, o = {}) => !o.body ? Response.json({ aberto: true }) : new Response(new ReadableStream({ async start(c) { manda1(c, [{ tipo: 'texto', texto: LIGUE }]); await espera1; manda1(c, fim); c.close(); } }));
      ids.tela.replaceChildren(); await import(`./app.js?${++vez}`); await espera(() => botao(S.falar), `${nome}: falta o botão de falar`); Ouve.agora = null; falas = []; botao(S.falar).click(); await espera(() => Ouve.agora && ditas() === S.oi && falas.every(f => f.fim), `${nome}: a saudação não acabou`); falas = [];
     
      Ouve.agora.onresult({ results: [Object.assign([{ transcript: 'e agora o que eu faço' }], { isFinal: true })] }); await espera(() => ids.tela.textContent.includes(LIGUE.trim()), `${nome}: a frase não apareceu na tela`); await dorme(90);
      const cedo = ditas(); assert.equal(cedo, '', `${nome}: a voz falou antes da hora`); acaba(); if (diz) await espera(() => falas.length, `${nome}: a frase não foi dita`); else await dorme(150); assert.equal(ditas().includes('Ligue agora para a emergência.'), !!diz, `${nome}: ${ditas()}`);
      botao(S.apagar).click();
    }
  } finally { globalThis.fetch = antes; for (const k of ['SpeechRecognition', 'SpeechSynthesisUtterance', 'speechSynthesis']) delete globalThis[k]; }
});
