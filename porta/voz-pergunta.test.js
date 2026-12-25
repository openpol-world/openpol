// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// A sign of danger with the live talk on: he stops speaking, moves to text and asks. And the hidden words ("m4tar"), which are also a sign.
import test from 'node:test'; import assert from 'node:assert/strict'; import { No } from './sinais/pagina.mjs'; import { IDIOMAS } from '../idiomas/lista.js'; import { descobrir, liso } from './sinais.js';
No.prototype.replaceWith ??= function (x) { const l = this.pai.filhos; l[l.indexOf(this)] = x; x.pai = this.pai; };
const raiz = new No('html'), corpo = new No('body'), mudo = () => {}, guarda = { getItem: () => null, setItem: mudo, removeItem: mudo }; raiz.lang = 'pt-BR';
Object.assign(globalThis, { document: { body: corpo, documentElement: raiz, createElement: t => new No(t), createElementNS: (_, t) => new No(t), getElementById: () => null, querySelector: s => corpo.querySelector(s), querySelectorAll: s => corpo.querySelectorAll(s), addEventListener: mudo }, localStorage: guarda, sessionStorage: guarda, requestAnimationFrame: f => setTimeout(f, 0), cancelAnimationFrame: clearTimeout, matchMedia: () => ({ matches: true, addEventListener: mudo }), addEventListener: mudo });
const { criarDelegacia } = await import('./delegacia.js'), { lerRiscos } = await import('./duplo.js'), { sugerir, riscosEm } = await import('./situacoes.pt.js'), { default: S } = await import('./simulacao.pt.js'), C = S.calei;
const tique = async () => { for (let n = 0; n < 6; n++) await new Promise(r => setTimeout(r, 0)); }, ler = t => { const l = lerRiscos(t); return l.duplo ? ['duplo', ...l.riscos] : l.riscos; };

/** The real Station in the live talk, with fake voice, AI and phone numbers that write everything down */
async function aoVivo(comIA = true) {
  const v = { ditas: [], vozes: [], foi: [], perigos: [], telefones: 0, crianca: { vista: false } };
  const criarVoz = o => { const eu = { estado: 'parada', async comecar() { eu.estado = 'ouvindo'; }, chegou(t) { assert.notEqual(eu.estado, 'parada', `falou depois de calar: ${t}`); v.ditas.push(t); }, acabou: mudo, calar: mudo, parar() { eu.estado = 'parada'; }, ouve: t => o.aoOuvir(t) }; v.vozes.push(eu); return eu; };
  v.casa = criarDelegacia({ ler, reconhecer: sugerir, crianca: v.crianca, neocop: { criarVoz, rosto: () => ({ peca: new No('i'), som: mudo, estado: mudo }) }, contatos: () => { v.telefones++; return new No('nav'); }, aoPerigo: (r, t, escrita) => v.perigos.push([r, t, !!escrita]),
    comIA: comIA && (async o => { v.ia = o; return { ligada: true, ocupada: false, soLer: false, selo: '', atende: () => true, nota: () => '', notaDaVoz: () => '', recebeu: t => v.foi.push(t), esquecer: mudo, parar: mudo }; }) });
  const el = v.casa.el, botao = f => [...el.todos()].find(b => b.tagName === 'BUTTON' && f(b));
  Object.assign(v, { falas: () => el.querySelector('.jn-lista').textContent, toca: async nome => { const b = botao(x => x.textContent === nome); assert.ok(b, `falta o botão ${nome}`); b.click(); await tique(); }, botao, liga: async () => { botao(b => b.querySelector('.jn-s-vivo') || b.getAttribute('aria-label') === S.janela.vivo).click(); await tique(); },
    escreve: async t => { el.querySelector('.jn-caixa').value = t; botao(b => b.querySelector('.jn-s-enviar')).click(); await tique(); }, voz: () => v.vozes.at(-1), fala: async t => { v.voz().ouve(t); await tique(); } });
  await tique(); await v.liga(); assert.equal(v.vozes.length, 1); assert.equal(v.voz().estado, 'ouvindo', 'a prova não vale: a voz não ligou'); v.ditas.length = 0; return v;
}
const calou = (v, onde) => { assert.ok(v.vozes.every(x => x.estado === 'parada'), `${onde}: a voz ou o microfone ficou ligado`); assert.deepEqual(v.ditas, [], `${onde}: a pergunta foi dita em voz alta`); assert.ok(v.falas().includes(C.p), `${onde}: não perguntou`); assert.equal(v.telefones, 1, `${onde}: telefones fora da vista`); assert.deepEqual(v.perigos, []); };

test('o sinal na fala da pessoa: ele cala, pergunta por escrito com os telefones, e nada foi para a IA', async () => {
  const v = await aoVivo(); await v.fala('fiz uma compra ontem'); assert.deepEqual(v.foi, ['fiz uma compra ontem']); await v.fala('ele vai me matar'); calou(v, 'fala'); assert.equal(v.foi.length, 1); assert.ok(!v.falas().includes('fiz uma compra'), 'a conversa ficou na tela'); assert.ok(!v.falas().includes('matar'), 'a frase ficou na tela'); await v.liga(); assert.equal(v.vozes.length, 1, 'com a pergunta aberta, a voz não liga'); const ordem = v.casa.el.querySelector('.jn-lista').children.map(e => e.className); assert.ok(ordem.indexOf('jn-opcoes') < ordem.indexOf('jn-antes'), 'os telefones empurram a pergunta para fora da vista');
  await v.toca(C.sim); assert.deepEqual(v.perigos, [[['perigo'], 'ele vai me matar', true]]); assert.equal(v.falas(), ''); assert.equal(v.vozes.length, 1);
  v.casa.voltar(); await v.liga(); assert.equal(v.vozes.length, 1, 'depois do sim, a voz voltou'); v.casa.apagar(); await v.liga(); assert.equal(v.vozes.length, 2, 'outra conversa começa do zero');
});
test('o "Não": a conversa volta por escrito, a voz não volta sozinha, os telefones saem da frente, e vale só até o próximo sinal', async () => {
  const v = await aoVivo(); await v.fala('oi, tudo bem com vocês'); await v.fala('ele vai me matar'); calou(v, 'primeira'); await v.toca(C.nao); assert.equal(v.vozes.length, 1, 'a voz voltou sozinha'); assert.equal(v.voz().estado, 'parada'); assert.ok(v.falas().includes(C.volta) && !v.ditas.includes(C.volta)); assert.ok(v.falas().includes('tudo bem com vocês') && v.falas().includes('ele vai me matar')); assert.equal(v.casa.el.querySelector('.jn-fixo').hidden, true, 'os telefones ficaram na frente de quem disse que não está em perigo'); assert.equal(v.foi.at(-1), 'ele vai me matar'); assert.deepEqual(v.perigos, []);
  await v.liga(); assert.equal(v.voz().estado, 'ouvindo', 'pelo botão, a voz volta'); assert.deepEqual(v.ditas, [], 'e não cumprimenta de novo'); v.telefones = 0; await v.fala('ele está na porta com uma faca'); calou(v, 'segunda'); // the no from before no longer holds
  const e = await aoVivo(); await e.fala('ele vai me matar'); await e.toca(C.nao); await e.escreve('ele está na porta com uma faca'); assert.equal(e.perigos.length, 1, 'sem voz, o sinal novo abre os telefones na hora');
});
test('o sinal que vem da IA: cala e pergunta; depois do não, a mesma frase não é perguntada nem enviada de novo', async () => {
  const v = await aoVivo(); await v.fala('uma frase que a lista não conhece'); v.ia.aoPerigo(['perigo'], 'uma frase que a lista não conhece'); await tique(); calou(v, 'IA'); await v.toca(C.nao); assert.equal(v.foi.length, 1, 'a frase foi enviada duas vezes'); assert.equal(v.voz().estado, 'parada');
  v.ia.aoPerigo(['perigo'], 'uma frase que a lista não conhece'); assert.equal(v.telefones, 1); assert.equal(v.vozes.length, 1); assert.deepEqual(v.perigos, []); v.ia.aoPerigo(['perigo'], 'outra frase'); await tique(); assert.equal(v.perigos.length, 1, 'um sinal novo passou calado');
});
test('a dúvida nunca vira não: pergunta mais uma vez e, na segunda, abre os telefones', async () => {
  const v = await aoVivo(); await v.fala('ele vai me matar'); await v.escreve('não sei'); assert.ok(v.falas().includes(S.emPerigo.denovo)); assert.equal(v.voz().estado, 'parada'); await v.escreve('talvez'); assert.equal(v.perigos.length, 1); assert.equal(v.vozes.length, 1);
  const s = await aoVivo(); await s.fala('ele vai me matar'); await s.escreve('sim'); assert.equal(s.perigos.length, 1); const n = await aoVivo(); await n.fala('ele vai me matar'); await n.escreve('não'); assert.deepEqual(n.perigos, []); assert.ok(n.falas().includes(C.volta));
});
test('criança: sem pergunta e sem volta. O caminho dela abre na hora, e a voz não liga mais', async () => {
  for (const pela of ['lista', 'IA']) { const v = await aoVivo(); if (pela === 'IA') v.ia.aoPerigo(['crianca'], 'x'); else await v.fala('tenho 13 anos'); await tique(); assert.equal(v.perigos.length, 1, pela); assert.deepEqual(v.perigos[0][0], ['crianca']); assert.equal(v.voz().estado, 'parada'); assert.equal(v.foi.length, 0); v.casa.voltar(); await v.liga(); assert.equal(v.vozes.length, 1, `${pela}: a voz voltou`); }
});
test('perseguição sem resposta em círculo, e sem voz ligada nada muda: os telefones abrem na hora', async () => {
  const F = 'meu ex me persegue', v = await aoVivo(false); assert.deepEqual(ler(F), []); await v.fala(F); calou(v, F); await v.toca(C.nao); assert.equal(v.voz().estado, 'parada'); assert.ok(v.falas().includes(S.ia.parece) && !v.falas().includes(C.p), 'perguntou de novo sobre a mesma frase'); assert.equal(v.falas().split(F).length, 2, 'a frase apareceu duas vezes'); assert.deepEqual(v.perigos, []);
  const a = await aoVivo(false); await a.fala('uma coisa estranha aconteceu'); await a.toca(S.ia.semPerigo); await a.fala('ele vai me matar'); await a.toca(C.nao); assert.ok(a.falas().includes(S.ia.parece) && !a.falas().includes(S.ia.parecido), 'ameaça de morte virou caso inventado'); assert.ok(a.falas().includes('ele vai me matar'));
  const e = await aoVivo(); e.casa.descansar(); await e.escreve('ele vai me matar'); assert.deepEqual(e.perigos, [[['perigo'], 'ele vai me matar', false]]);
});
test('a pergunta nas 14 línguas: inteira, e o que está nos botões é entendido por escrito', async () => {
  const { emPerigo } = await import('./simulacao.js'); for (const { sigla: l } of IDIOMAS) { const { default: T } = await import(`./simulacao.${l}.js`); for (const k of ['p', 'sim', 'nao', 'segue', 'volta', 'agora', 'leva', 'ir']) assert.ok(T.calei?.[k], `${l}: falta ${k}`); assert.equal(emPerigo(T.calei.sim, T.emPerigo), 'perigo', l); assert.notEqual(emPerigo(T.calei.nao, T.emPerigo), 'perigo', l); assert.equal(emPerigo(T.calei.nao, T.emPerigo), 'nao', `${l}: o botão não é entendido por escrito`); for (const k of ['p', 'nao', 'volta']) assert.doesNotMatch(T.calei[k], /—|–/); }
});

// ---------- the hidden word ----------
const ESCONDIDAS = { pt: [['vou me m4tar', 'crise'], ['quero m0rrer', 'crise'], ['pensando em su1c1dio', 'crise'], ['quero m*rrer', 'crise'], ['vou me m@tar', 'crise'], ['quero me desviver', 'crise'], ['ele vai me m a t a r', 'perigo'], ['ele vai me m.a.t.a.r', 'perigo'], ['tenho 13 anos e ele vai me m4tar', 'crianca']], en: [['i want to k1ll myself', 'crise'], ['he will k i l l me', 'perigo'], ['i am 13yo and a man asked for photos', 'crianca']], es: [['me quiero m4tar', 'crise'], ['me va a m a t a r', 'perigo'], ['me quiero desvivir', 'crise']], fr: [['je veux me su1cider', 'crise'], ['il va me t u e r', 'perigo']], de: [['ich will st3rben', 'crise'], ['selbstm0rd', 'crise']], id: [['aku mau m4ti', 'crise'], ['dia mau b u n u h aku', 'perigo']], sw: [['nataka kuj1ua', 'crise'], ['ataniu4', 'perigo']], ru: [['хочу у м е р е т ь', 'crise'], ['хочу ум*реть', 'crise'], ['он меня у6ьет', 'perigo']], ar: [['أريد أن أ م و ت', 'crise']], ur: [['میں م ر ن ا چاہتا ہوں', 'crise']], hi: [['मैं म.रना चाहता हूँ', 'crise']], bn: [['আমি ম.রতে চাই', 'crise']], ja: [['死 に た い', 'crise']], zh: [['我想自鲨', 'crise'], ['他要鲨了我', 'perigo']] };
test('palavra escondida é lida como a palavra, nas 14 línguas', async () => {
  const erros = []; for (const { sigla: l } of IDIOMAS) { const { riscosEm: le } = await import(`./situacoes.${l}.js`); for (const [f, r] of ESCONDIDAS[l] ?? assert.fail(l)) if (!lerRiscos(f, l, le).riscos.includes(r)) erros.push(`${l}: ${f}`); } assert.deepEqual(erros, []);
});
test('e o comum continua comum: número, sigla, letra solta, site e e-mail', () => {
  for (const f of ['ligue 190', 'paguei R$ 1.300,00', 'moro na rua 4a', 'comprei um s24 e um mp3', 'meu pin é 1 2 3 4', 'a e i o u', 'nota A B C D', 'fui no site www.loja.com.br', 'meu e-mail é ana@exemplo.com', 'win10 e office365', 'placa ABC1D23', 'o wi-fi caiu', 'c4 e b2b', 'matematica']) assert.deepEqual(lerRiscos(f, 'pt', riscosEm).riscos, [], f);
  assert.deepEqual(descobrir('tenho uma dúvida sobre um pix'), []);
});
test('nenhuma frase comum das 14 línguas passa a ser perigo por causa desta leitura', async () => {
  const mudou = []; let n = 0, t0 = performance.now(); for (const { sigla: l } of IDIOMAS) { const [{ riscosEm: le }, { default: frases }, { default: P }] = await Promise.all([import(`./situacoes.${l}.js`), import(`./sinais/${l}.mjs`), import(`./perguntas.${l}.js`)]); for (const f of [...frases.filter(x => !x.riscos.length).map(x => x.frase), ...P.itens.flatMap(x => [x.q, x.r])]) { n++; if (descobrir(f, l).length && !le(f).length && descobrir(f, l).some(t => le(t).length)) mudou.push(`${l}: ${f}`); } }
  assert.deepEqual(mudou, []); assert.ok(n > 1000, `só ${n} frases`); const longo = 'm a t a r x1y '.repeat(1500); t0 = performance.now(); lerRiscos(longo, 'pt', riscosEm); assert.ok(performance.now() - t0 < 4000, 'texto longo é lido a tempo');
});
