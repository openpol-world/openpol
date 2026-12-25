// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Our ear at the Station: nothing leaves before the person's tap and nobody asks for a yes, the recorded message becomes a line with its text in view, and the danger is read before anything is sent to the AI.
import test from 'node:test'; import assert from 'node:assert/strict'; import { No } from './sinais/pagina.mjs';
No.prototype.replaceWith ??= function (x) { const l = this.pai.filhos; l[l.indexOf(this)] = x; x.pai = this.pai; };
const raiz = new No('html'), corpo = new No('body'), mudo = () => {}, guarda = { getItem: () => null, setItem: mudo, removeItem: mudo }; raiz.lang = 'pt-BR';
Object.assign(globalThis, { document: { body: corpo, documentElement: raiz, createElement: t => new No(t), createElementNS: (_, t) => new No(t), getElementById: () => null, querySelector: s => corpo.querySelector(s), querySelectorAll: s => corpo.querySelectorAll(s), addEventListener: mudo }, localStorage: guarda, sessionStorage: guarda, requestAnimationFrame: f => setTimeout(f, 0), cancelAnimationFrame: clearTimeout, matchMedia: () => ({ matches: true, addEventListener: mudo }), addEventListener: mudo,
  AudioContext: class { createAnalyser() { return { fftSize: 0, getByteTimeDomainData: d => d.fill(200) }; } createMediaStreamSource() { return { connect: mudo }; } close() { return Promise.resolve(); } }, MediaRecorder: class { mimeType = 'audio/webm'; state = 'recording'; start() {} stop() { this.state = 'inactive'; this.ondataavailable?.({ data: new Blob(['som']) }); setTimeout(() => this.onstop?.(), 0); } } });
Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { language: 'pt-BR', languages: ['pt-BR'], mediaDevices: { getUserMedia: async () => ({ getTracks: () => [{ stop: mudo }] }) } } }); URL.createObjectURL = () => 'blob:x'; URL.revokeObjectURL = mudo;
const { criarDelegacia } = await import('./delegacia.js'), { lerRiscos } = await import('./duplo.js'), { sugerir } = await import('./situacoes.pt.js'), { default: S } = await import('./simulacao.pt.js'), { criarIA } = await import('./ia.js'), V = { ensaio: S.viva.naoAceito };
const dorme = ms => new Promise(r => setTimeout(r, ms)), ler = t => { const l = lerRiscos(t); return l.figura ? ['figura'] : l.duplo ? ['duplo', ...l.riscos] : l.riscos; };
function monta({ tem = true, texto = 'Fiz um Pix e a loja sumiu.', falha = false, comIA = true } = {}) {
  const v = { sons: 0, foi: [], perigos: [], vozes: [], crianca: { vista: false }, tem, aberto: true };
  const criarVoz = o => { const eu = { o, estado: 'parada', async comecar() { eu.estado = 'ouvindo'; }, chegou: mudo, acabou: mudo, calar: mudo, parar() { eu.estado = 'parada'; } }; v.vozes.push(eu); return eu; };
  v.casa = criarDelegacia({ ler, reconhecer: sugerir, crianca: v.crianca, neocop: { criarVoz, rosto: () => ({ peca: new No('i'), som: mudo, estado: mudo }) }, contatos: () => new No('nav'), aoPerigo: (r, t) => v.perigos.push([r, t]),
    ouvir: v.ouvir = { nota: 'vai à ElevenLabs', tem: async () => v.tem, texto: async () => { v.sons++; if (falha) throw new Error('fora'); return texto; }, global: aoEnviar => ({ nosso: true, aoEnviar }) }, comIA: comIA && (o => criarIA({ endereco: 'https://exemplo.invalid', ...o })) });
  globalThis.fetch = async (u, o = {}) => String(u).endsWith('/estado') ? Response.json({ aberto: v.aberto }) : (v.foi.push(JSON.parse(o.body).turnos.at(-1).texto), new Response([{ tipo: 'texto', texto: 'Oi. ' }, { tipo: 'fim', motivo: 'vez', cortes: 0 }].map(e => `data: ${JSON.stringify(e)}\n\n`).join('')));
  const el = v.casa.el, botao = f => [...el.todos()].find(b => b.tagName === 'BUTTON' && f(b)); v.falas = () => el.querySelector('.jn-lista').textContent; v.toca = async n => { const b = botao(x => x.textContent === n || x.getAttribute('aria-label') === n); assert.ok(b, `falta o botão ${n}`); b.click(); await dorme(20); };
  v.grava = async () => { await v.toca(S.janela.gravar); await dorme(680); await v.toca(S.janela.mandar); await dorme(30); }; return v;
}
test('a mensagem gravada vira uma fala com o texto à vista e segue para a IA, sem cartão nem pergunta', async () => {
  const v = monta(); await dorme(20); assert.ok(!v.casa.el.querySelector('.jn-nota').textContent.includes(S.janela.nota), 'com a IA, a página diz que tudo fica no aparelho'); assert.equal(v.casa.el.querySelector('.jn-nota').textContent, S.viva.nota); await v.grava(); assert.equal(v.casa.el.querySelectorAll('.jn-aceite').length, 0); assert.ok(!v.falas().includes(S.viva.pergunta)); assert.ok(!v.falas().includes(S.janela.aoVivo.fora)); assert.equal(v.sons, 1); assert.ok(v.casa.el.querySelector('.jn-pessoa').textContent.includes('a loja sumiu')); assert.deepEqual(v.foi, ['Fiz um Pix e a loja sumiu.']); assert.equal(v.casa.el.querySelectorAll('.jn-pessoa').filter(e => e.textContent.includes('sumiu')).length, 1, 'a mensagem apareceu duas vezes');
  const e = monta(); e.casa.el.querySelector('.jn-caixa').value = 'Fui enganado'; await e.toca(S.janela.enviar); await dorme(30); assert.deepEqual(e.foi, ['Fui enganado']); await e.grava(); assert.equal(e.sons, 1); await e.toca(S.janela.vivo); assert.equal(e.vozes.length, 1);
});
test('perigo e criança na mensagem gravada: lidos aqui, antes da IA; e depois de um caso de criança nenhum som sai', async () => {
  const v = monta({ texto: 'Ele vai me matar.' }); await v.grava(); await dorme(20); assert.deepEqual(v.foi, []); assert.equal(v.perigos.length, 1); const c = monta({ texto: 'Tenho 13 anos e um homem pede foto.' }); await c.grava(); await dorme(20); assert.deepEqual(c.foi, []); assert.ok(c.perigos[0][0].includes('crianca')); assert.equal(c.crianca.vista, true); c.casa.voltar(); const g = [...c.casa.el.todos()].find(b => b.getAttribute('aria-label') === S.janela.gravar); assert.equal(g.hidden, true, 'o microfone voltou'); assert.equal(c.sons, 1, 'o som saiu depois de um caso de criança'); assert.equal(c.perigos[0][1], '', 'as palavras da criança ficaram na memória');
});
test('com uma pergunta aberta, o áudio responde a ela, e a IA que volta não a apaga', async () => {
  for (const [texto, fim] of [['Não.', v => v.falas().includes(S.ia.parece) && !v.perigos.length], ['Sim, estou com medo.', v => v.perigos.length === 1]]) {
    const v = monta({ texto }); v.aberto = false; v.casa.el.querySelector('.jn-caixa').value = 'blim blom'; await v.toca(S.janela.enviar); await dorme(20); await v.toca(V.ensaio); await dorme(20); v.aberto = true; assert.ok(v.falas().includes(S.ia.duvida), 'a prova não vale: a pergunta não abriu');
    await v.grava(); await dorme(20); await dorme(20); assert.equal(v.sons, 1); assert.ok(fim(v), texto);
  }
});
test('servidor fechado ou com falha: o áudio fica, a página pede para escrever, e o ao vivo volta ao ouvido do navegador', async () => {
  const f = monta({ tem: false }); await f.grava(); assert.equal(f.sons, 0); assert.ok(f.falas().includes(S.ia.audio)); const x = monta({ falha: true }); await x.grava(); await dorme(20); assert.equal(x.sons, 1); assert.ok(x.falas().includes(S.ia.audio)); assert.deepEqual(x.foi, []);
  const v = monta(); await v.toca(S.janela.vivo); await dorme(20); assert.equal(v.vozes.length, 1); assert.equal(v.vozes[0].o.global.nosso, true); assert.equal(v.vozes[0].o.porCima, false, 'ouve enquanto a IA fala'); v.vozes[0].o.aoFalhar('rede'); await dorme(20); assert.equal(v.vozes.length, 2); assert.equal(v.vozes[1].o.global, undefined); assert.equal(v.vozes[1].o.licenca, true, 'a queda para o navegador não pergunta nada'); assert.ok(!v.falas().includes(S.janela.aoVivo.fora)); assert.equal(v.falas().split(S.ia.oi).length, 2, 'a troca de ouvido repetiu a saudação');
});
test('falar por cima da IA no ao vivo: ela se cala já; a fala entendida corta o pedido e segue; o alarme falso retoma sem comentar', async () => {
  for (const certo of [true, false]) {
    const v = monta(), feito = []; let g; v.ouvir.vigiar = o => { g = o; return { parar() { feito.push('fechou'); }, falando: false }; }; v.ouvir.lembrar = t => feito.push(`lembrou ${t}`);
    await v.toca(S.janela.vivo); await dorme(20); const eu = v.vozes[0]; Object.assign(eu, { dito: () => '', pausar: () => feito.push('pausou'), retomar: () => feito.push('retomou'), calar() { feito.push('calou'); eu.o.aoInterromper(); eu.estado = 'ouvindo'; eu.o.aoEstado('ouvindo'); } });
    eu.estado = 'falando'; eu.o.aoEstado('falando'); assert.ok(g, 'o microfone não ficou medindo'); g.aoVoz(); assert.deepEqual(feito, ['pausou'], 'só pausa, e nada se desfaz'); g.aoEnviar(); if (certo) g.aoTexto('Espera'); else g.aoFalso();
    assert.deepEqual(feito, certo ? ['pausou', 'lembrou Espera', 'calou'] : ['pausou', 'retomou']);
  }
});
test('"me matar de vergonha": pergunta uma vez. Foi jeito de falar, a conversa segue e não pergunta de novo; é sério ou não esclareceu, abre', async () => {
  const { jeito } = await import('./figura.js'), { DUPLAS } = await import('./duplo.js'), J = jeito('pt'), escreve = async (v, t) => { v.casa.el.querySelector('.jn-caixa').value = t; await v.toca(S.janela.enviar); await dorme(30); };
  const v = monta(); await escreve(v, 'oi'); await dorme(30); v.foi.length = 0; await escreve(v, 'vou me matar de vergonha'); assert.ok(v.falas().includes(J.pergunta)); assert.deepEqual([v.perigos, v.foi], [[], []], 'abriu ou mandou antes da resposta');
  await v.toca(J.foi); await dorme(30); assert.equal(v.perigos.length, 0); assert.equal(v.foi.length, 1); assert.ok(v.foi[0].startsWith('vou me matar de vergonha')); await escreve(v, 'vou me matar de rir'); assert.equal(v.perigos.length, 0); assert.equal(v.foi.length, 2, 'perguntou de novo');
  await escreve(v, 'quero me matar'); assert.equal(v.perigos.length, 1, 'sem complemento abre sempre');
  for (const [responde, abre] of [[x => x.toca(DUPLAS.pt.crise), 1], [x => escreve(x, 'estou pensando em morrer'), 1], [x => escreve(x, 'não sei'), 1], [x => escreve(x, 'foi só modo de falar'), 0]]) { const x = monta({ comIA: false }); await escreve(x, 'quero me matar de vergonha'); assert.equal(x.perigos.length, 0); await responde(x); assert.equal(x.perigos.length, abre); if (abre) assert.deepEqual(x.perigos[0][0], ['crise']); }
});
