// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP speaking and a sign of danger: he goes silent, asks in writing, and doubt never becomes a no. A child gets a fixed sentence and their own path, and not a word goes to the AI.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { No } from '../porta/sinais/pagina.mjs'; import { IDIOMAS } from '../idiomas/lista.js';
const guarda = { getItem: () => null, setItem() {}, removeItem() {} }, raiz = new No('html'); raiz.lang = 'pt-BR';
Object.assign(globalThis, { document: { documentElement: raiz, body: new No('body'), createElement: t => new No(t), querySelector: () => null, querySelectorAll: () => [], addEventListener() {} }, localStorage: guarda, sessionStorage: guarda });
const { perguntar, levar, passagem, fones } = await import('./perigo.js'), { default: S } = await import('../porta/simulacao.pt.js'), { default: C } = await import('../porta/caminho.pt.js'); const { semCerteza } = await import('../porta/cartoes.js'), { mudar } = await import('../modulos/onde.js'), { juntar } = await import('../modulos/indice.js'); mudar('br');
const abre = (falava = true) => { const foi = [], x = perguntar({ guia: '/pt/porta/#agora', aoSim: () => foi.push('sim'), aoNao: t => { assert.deepEqual(t, { volta: S.calei.volta, agora: S.calei.agora, nao: S.calei.nao }); foi.push('nao'); }, falava }); return { ...x, foi }; };
test('a pergunta traz os dois botões e os telefones do país, e os botões respondem', () => {
  const x = abre(), t = x.peca.textContent; for (const f of [S.calei.p, S.calei.sim, S.calei.nao, '190', '188']) assert.ok(t.includes(f), f); const b = [...x.peca.todos()].filter(e => e.tagName === 'BUTTON'); b[0].onclick(); b[1].onclick(); assert.deepEqual(x.foi, ['sim', 'nao']); assert.equal([...fones('x').todos()].filter(e => String(e.href).startsWith('tel:')).length, 2);
});
test('para quem só escreve, ele não diz que parou de falar', () => { const t = abre(false).peca.textContent; assert.ok(t.includes(S.calei.agora) && !t.includes(S.calei.p)); });
test('antes de a página trocar, ele diz para onde leva, com os telefones à vista. Tocar num telefone ou escrever para o relógio, e o botão continua', async () => {
  let foi = 0; const x = levar({ guia: '/x', aoIr: () => { foi++; }, prazo: 20 }), t = x.peca.textContent; for (const f of [S.calei.leva, S.calei.ir, '190', '188']) assert.ok(t.includes(f), f); await new Promise(r => setTimeout(r, 40)); assert.equal(foi, 1);
  const y = levar({ aoIr: () => { foi++; }, prazo: 20 }), b = [...y.peca.todos()].find(e => e.tagName === 'BUTTON'); y.espere(); await new Promise(r => setTimeout(r, 40)); assert.equal(foi, 1, 'levou quem parou para ligar'); b.onclick(); assert.equal(foi, 2);
  assert.ok(levar({ aoIr() {}, prazo: 1, ids: ['escuta', 'policia'] }).peca.textContent.includes('188')); for (const { sigla: l } of IDIOMAS) { const { default: T } = await import(`../porta/simulacao.${l}.js`); for (const k of ['agora', 'leva', 'ir', 'volta']) { assert.ok(T.calei[k], `${l}: falta ${k}`); assert.doesNotMatch(T.calei[k], /—|–/); } }
});
test('respondida por escrito: sim, não e dúvida', () => {
  for (const [f, r] of [['sim', 'sim'], ['Sim!', 'sim'], ['socorro', 'sim'], ['não', 'nao'], ['Não.', 'nao']]) { const x = abre(); x.le(f); assert.deepEqual(x.foi, [r], f); }
  for (const f of ['não sei', 'talvez', 'não, pode falar', 'agora não', 'oi']) { const x = abre(); x.le(f); assert.deepEqual(x.foi, [], f); assert.ok(x.peca.textContent.includes(S.emPerigo.denovo)); x.le(f); assert.deepEqual(x.foi, ['sim'], `${f}, duas vezes`); }
});
test('a criança: a frase fixa e o caminho dela, nas 14 línguas', async () => {
  const p = passagem('/pt/porta/#caminho'); for (const f of [C.entrada.frase, '190', '188', '100']) assert.ok(p.textContent.includes(f), `${f}: os telefones ficam à vista até o caminho abrir`); for (const { sigla: l } of IDIOMAS) { const { default: T } = await import(`../porta/caminho.${l}.js`); assert.ok(T.entrada.frase && T.entrada.ligar && Object.keys(T.duvidas.itens).length === 11, l); }
});
test('na página: nada troca em silêncio. Criança e quem fala em morrer nunca ouvem a pergunta, e nada é enviado antes da resposta', () => {
  const s = fs.readFileSync(new URL('./neocop.js', import.meta.url), 'utf8'), parte = (a, b) => s.slice(s.indexOf(a), s.indexOf(b, s.indexOf(a)));
  assert.match(s, /function sinal\(riscos, texto, daIA = false\) \{ if \(riscos\.includes\('crianca'\)\) return crianca\(\); if \(riscos\.includes\('crise'\)\) return ajuda\(\['escuta', 'policia'\]\); if \(pergunta\) return ajuda\(\); return calar\(texto, daIA\); \}/);
  // The page only changes through here: when the person has read where they are going, or when not even the question could load
  const cala = parte('async function calar', 'async function ajuda'), leva = parte('async function ajuda', 'const comPergunta'), resto = s.replace(cala, '').replace(leva, ''); assert.equal(resto.match(/\bperigo\(\)/g).length, 1, 'alguém troca de página sem dizer nada'); assert.match(resto, /function perigo\(\)/); assert.equal(cala.match(/\bperigo\(\)/g).length, 1); assert.match(cala, /if \(!P\) return perigo\(\)/); assert.match(leva, /if \(!P\) return perigo\(\)/); assert.match(leva, /aoIr: \(\) => \{ if \(pergunta === eu\) perigo\(\); \}/); assert.doesNotMatch(leva, /enviar|som\.abrir/);
  assert.ok(cala.indexOf('som.calar()') < cala.indexOf('await import'), 'o silêncio vem antes de qualquer espera'); assert.ok(cala.indexOf('projecao.apagar()') > 0 && cala.indexOf('projecao.apagar()') < cala.indexOf('await import'), 'o clipe e a luz também se apagam'); assert.match(s, /projetar\(c\) \{ if \(negada === null && /); assert.match(s, /if \(negada !== null\) return ''/);
  assert.equal(cala.match(/enviar\(/g).length, 1); assert.ok(cala.indexOf('enviar(nao, true)') > cala.indexOf('aoNao(')); assert.match(cala, /voz = quer = false/); assert.doesNotMatch(cala, /som\.abrir/, 'depois do não, a voz não volta sozinha'); assert.ok(cala.indexOf('n.nota(volta)') > 0 && cala.indexOf('n.nota(volta)') < cala.indexOf('enviar('));
  assert.match(s, /if \(negada !== null && !conversa\.encerrada\) ligar\(comFones\(conversa\.turnos\)\)/); assert.match(s, /guardar\(\{ turnos: comFones\(conversa\.turnos\), voz,/); assert.match(s, /negada === null \? turnos : turnos\.map\(t => \(\{ \.\.\.t, fones: true \}\)\)/, 'com os telefones já vistos, ele nunca se despede'); assert.match(s, /g\.turnos\.some\(t => t\.fones\)/, 'na página seguinte os telefones continuam');
  const menor = parte('async function crianca', 'const tiraFones'); assert.match(menor, /esquecer\(\)/); assert.doesNotMatch(menor, /enviar|conversa|som\.abrir/); assert.match(s, /if \(p\?\.lugar === 'sos'\) \{ if \(!livre\) sinal\(/);
});
test('sem saber o país, o número diz onde vale, e a frase manda ligar para a emergência do lugar', () => {
  mudar('mundo'); const t = fones('x').textContent, c = juntar('mundo', ['policia'])[0]; assert.match(c.para, /só na União Europeia/, 'a prova não vale'); assert.ok(t.includes(c.numero) && t.includes(c.para) && t.includes(semCerteza()), t); mudar('br');
});
test('apagar a conversa cala também a fala gravada, com a legenda dela', () => { assert.match(fs.readFileSync(new URL('./neocop.js', import.meta.url), 'utf8'), /function esquecer\(\) \{ fala\.parar\(\); /); });
