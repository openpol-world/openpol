// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The SOS: fast, honest and with the official contact up front when there is risk.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { SITUACOES, RISCOS, DESTINOS, riscosEm, sugerir } from './situacoes.pt.js'; import { PLANO, juntarVoz, calarVoz } from './sos.js'; import { Inquerito } from './inquerito.js';
const L = {}; for (const s of ['pt', 'en']) L[s] = (await import(`./sos.${s}.js`)).default;
const ler = x => fs.readFileSync(new URL(x, import.meta.url), 'utf8'), app = ler('app.js'), sos = ler('sos.js');

test('toda situação tem botão, rastro, pedido pronto e pelo menos um passo só da pessoa, nas duas línguas', () => {
  const ids = SITUACOES.map(s => s.id).sort(); assert.deepEqual(Object.keys(PLANO).sort(), ids);
  for (const s of ['pt', 'en']) { assert.deepEqual(Object.keys(L[s].toques).sort(), ids); assert.deepEqual(Object.keys(L[s].faremos.rastro).sort(), ids); assert.deepEqual(Object.keys(L[s].riscos).sort(), RISCOS.map(r => r.id).sort()); }
  for (const s of SITUACOES) { assert.ok(PLANO[s.id].pedidos.length && PLANO[s.id].pedidos.every(d => DESTINOS[d] && ['pt', 'en'].every(l => L[l].textos.nomes[d] && L[l].faremos.pedidos[d])));
    for (const [n] of Object.entries(L.pt.dizer[s.id] ?? {})) { assert.ok(s.primeirosPassos[n], `${s.id}: frase pronta para um passo que não existe`); assert.ok(L.en.dizer[s.id][n]); } }
  assert.deepEqual(L.en.andaria.dias.map(d => [d[0], d[1].length]), L.pt.andaria.dias.map(d => [d[0], d[1].length]));
});
test('o aviso e o contato oficial vêm antes da pergunta, e o bloco da IA e cada dia dizem que é simulação', () => {
  assert.equal(L.pt.aviso, 'Demonstração. Ainda não atendemos.'); assert.equal(L.pt.real, 'É de verdade e é agora'); assert.ok(sos.indexOf('S.aviso') < sos.indexOf('S.titulo') && sos.indexOf('S.real, real') < sos.indexOf('S.titulo')); assert.match(sos, /I\.dia\(dia\), ' ', selo\(\)/);
  assert.equal(L.pt.faremos.aviso, 'Simulação. Nada foi enviado, e ninguém recebeu o que você escreveu.'); assert.match(L.pt.andaria.nota, /Não prometemos prazo nem dinheiro/); assert.doesNotMatch(JSON.stringify(L), /—|nome completo|e-mail|vamos recuperar|é seguro|guaranteed|you are safe/i);
});
// Whoever just paid a scam has minutes to call the bank. If the screen says "contestação: feito" (dispute: done), the person may not call.
test('nada diz que a casa já fez algo, e nenhum passo da pessoa fica escondido, em toda língua', async () => {
  const fim = sos.slice(sos.indexOf('  return [h(')), ordem = ['V.titulo', 'X.titulo', 'F.titulo', 'F.aviso', 'F.caso', 'S.registro.titulo'].map(x => fim.indexOf(x)); assert.ok(ordem.every((x, n) => x > (ordem[n - 1] ?? 0)), 'o que só a pessoa faz vem primeiro, e o aviso abre o bloco da casa');
  assert.match(sos, /total = s\.primeirosPassos\.length/); assert.match(sos, /botao\(S\.real, real, true\)/); assert.doesNotMatch(sos.match(/botao\(S\.agir[^;]*;/)[0], /, true\)/);
  assert.doesNotMatch(sos, /S\.(fazendo|investigacao)|dataset\.feito/);
  const casa = l => JSON.stringify([L[l].faremos, L[l].andaria.dias, L[l].registro.frase]); assert.doesNotMatch(casa('pt'), /feito|aberto|chamada|guardadas|estamos|\b(leu|seguiu|ligou|conferiu|entregou|confirmou|saiu)\b/i); assert.doesNotMatch(casa('en'), /\bdone\b|opened|called in|we are|we have|\b(followed|linked|checked|handed|confirmed|went)\b/i);
  for (const f of fs.readdirSync(new URL('.', import.meta.url)).filter(f => /^sos\.[a-z]{2}\.js$/.test(f))) { const t = (await import(`./${f}`)).default; for (const { pedidos } of Object.values(PLANO)) for (const d of pedidos) assert.ok(t.textos.nomes[d] && t.faremos.pedidos[d], f); assert.ok(t.textos.frase && t.faremos.aviso && t.andaria.dias.length, f); assert.ok(!t.fazendo && !t.investigacao, f); }
});
test('risco de vida, criança, violência e perseguição passam pelo contato oficial antes de qualquer simulação', () => {
  for (const [frase, id] of [['meu filho recebeu ameaça', 'crianca'], ['ele está na porta com uma faca', 'perigo'], ['quero morrer', 'crise'], ['fui estuprada', 'abuso']]) assert.ok(riscosEm(frase).some(r => r.id === id), frase);
  assert.equal(sugerir('meu ex me persegue'), 'perseguicao'); assert.match(app, /id === 'perseguicao' \? \['perigo'\]/); assert.match(app, /ir\(riscos\.includes\('figura'\) \? 'figura' : riscos\.includes\('duplo'\) \? 'dupla' : riscos\.length \? 'cuidado' : 'agindo'\)/); assert.match(app, /if \(riscos\.length\) assumir\(id, riscos\)/);
});
test('a voz fica no aparelho quando dá; quando não dá, o aviso está à vista antes do primeiro toque; se falhar, aparece a rede', async () => {
  const el = (nome, filhos = []) => ({ nome, filhos, textContent: '', append(...f) { this.filhos.push(...f); }, replaceChildren(...f) { this.filhos = f; }, setAttribute() {}, addEventListener(q, f) { this[q] = f; } });
  let agora = null; const montar = async ({ aqui, micro = 'prompt' }) => {
    class Voz { constructor() { agora = this; } start() { this.ligou = true; } stop() { this.onend(); } abort() { this.cortou = true; } static available = async () => aqui ? 'available' : 'unavailable'; }
    globalThis.webkitSpeechRecognition = Voz; Object.defineProperty(globalThis, 'navigator', { value: { permissions: { query: async () => ({ state: micro }) } }, configurable: true });
    globalThis.document = { documentElement: { lang: 'pt-BR' }, createElement: n => el(n) }; const area = { value: 'oi', isConnected: true, avisos: 0, dispatchEvent() { this.avisos++; } }, lugar = el('div'); await juntarVoz(area, lugar, () => 'TELEFONES'); return { area, lugar, botao: lugar.filhos[0], tudo: () => JSON.stringify(lugar.filhos) }; };
  try {
    const fora = await montar({ aqui: false }); assert.ok(fora.tudo().includes(L.pt.vozFora)); fora.botao.click(); assert.ok(agora.ligou && !agora.processLocally);
    agora.onresult({ results: [[{ transcript: 'tomei muito comprimido' }]] }); agora.onend(); assert.equal(fora.area.value, 'oi tomei muito comprimido'); assert.equal(fora.area.avisos, 1); assert.ok(!fora.tudo().includes('TELEFONES'));
    fora.botao.click(); agora.onerror({ error: 'not-allowed' }); assert.ok(fora.tudo().includes('TELEFONES') && fora.tudo().includes(L.pt.vozFalhou) && fora.tudo().includes(L.pt.perigo));
    const aqui = await montar({ aqui: true }); assert.ok(!aqui.tudo().includes(L.pt.vozFora)); aqui.botao.click(); assert.equal(agora.processLocally, true); calarVoz(); assert.ok(agora.cortou && !aqui.tudo().includes('TELEFONES'), 'sair da tela corta o microfone');
    assert.equal((await montar({ aqui: false, micro: 'denied' })).lugar.filhos.length, 0);
  } finally { delete globalThis.webkitSpeechRecognition; delete globalThis.document; }
  assert.equal(sos.match(/new Voz\(\)/g).length, 1); assert.match(app, /saindo = true; calarVoz\(\)/); assert.match(app, /async function desenhar\(\) \{\n  calarVoz\(\)/);
  for (const f of fs.readdirSync(new URL('.', import.meta.url)).filter(f => /^sos\.[a-z]{2}\.js$/.test(f))) { const t = (await import(`./${f}`)).default; assert.ok(t.vozFora.includes(t.falar) && t.vozFalhou, `${f}: o aviso diz o nome do botão`); }
});
test('o que se conta no registro passa pela mesma leitura de perigo, com os telefones no alto', () => { const r = app.match(/  reservado\(\) \{[^]*?\n  \},/)[0]; assert.match(r, /lidos\(e\.palavras\)/); assert.match(r, /e\.depois = 'frase'; ir\(novos\.includes\('figura'\) \? 'figura' : novos\.includes\('duplo'\) \? 'dupla' : 'cuidado'\)/); assert.match(r, /noAlto\(\)/); assert.match(r, /juntarVoz\(palavras/); });
test('o número que o SOS mostrou continua no registro guardado, e só um número nosso é aceito', async () => {
  const a = await Inquerito.abrir({ situacao: 'pagamento', quem: 'pessoa' }), b = await Inquerito.abrir({ situacao: 'pagamento', quem: 'pessoa', numero: a.numeroDoBO }); assert.equal(b.numeroDoBO, a.numeroDoBO);
  for (const ruim of ['1234', 'DEMO-2026-ZZZZ-0000', null]) assert.notEqual((await Inquerito.abrir({ situacao: 'pagamento', quem: 'pessoa', numero: ruim })).numeroDoBO, ruim);
});
test('nenhuma frase termina em silêncio: sem risco nem situação, a tela pergunta do perigo e mostra os telefones, em toda língua', async () => {
  assert.match(app, /else if \(id\) assumir\(id\); else assumir\(null, \['duvida'\]\)/); assert.match(app, /catch \{ \/\* if the list fails/); assert.match(app, /if \(e\.riscos\.includes\('duvida'\)\) return TELAS\.duvida\(\)/); assert.match(app, /linkVoltar\(\), noAlto\(\), await agindo/, 'quem toca e quem escreve veem os telefones');
  assert.ok(/duvida\(\) \{\s+return \[noAlto\(\)/.test(app)); assert.equal(L.pt.perigo, 'Você está em perigo agora?'); assert.match(sos, /if \(!area\.value\.trim\(\)\)/, 'uma frase de duas letras também é frase: em chinês, socorro tem duas');
  for (const f of fs.readdirSync(new URL('.', import.meta.url)).filter(f => /^textos\.\w+\.js$/.test(f))) { const { T } = await import(`./${f}`); assert.ok(T.inicio.titulo && T.risco.naoEra && T.risco.parar && T.inicio.ligar.policia && T.inicio.ligar.escuta && T.inicio.ligar.ambulancia, f); }
});
test('as palavras da pessoa não ficam no rascunho', () => assert.doesNotMatch(app.match(/function rascunhar[^]*?\n\}/)[0], /palavras/));
test('um telefone comprido nunca é cortado: em tela estreita, um fica embaixo do outro', () => {
  const ler = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8'); assert.match(ler('cartoes.js'), /classList\.toggle\('longos', lista\.some\(c => !c\.numero \|\| comprido\(c\)\)\)/);
  assert.match(ler('porta.css'), /@media \(max-width: 44rem\) \{ \.sc-urgentes \.sc-discar\.longos \{ grid-auto-flow: row; \} \}/); assert.match(ler('../conversar/conversar.css'), /\.co-curta \.sc-discar\.longos \{ grid-template-columns: minmax\(0, 1fr\); \}/);
});
test('o aviso embaixo do número cabe no botão, em toda língua: a palavra comprida quebra e, no celular, um botão fica embaixo do outro', () => {
  const css = ler('porta.css'); assert.match(css, /\.op-ligar small \{ overflow-wrap: anywhere; hyphens: auto; \}/); assert.match(css, /@media \(max-width: 44rem\) \{ \.sc-urgentes \.sc-discar:has\(\.sc-alcance\) \{ grid-auto-flow: row; \} \}/); assert.match(ler('cartoes.js'), /h\('small'[^\n]+h\('span\.sc-alcance'/);
});
// Japanese allows line breaks at any point: without this, 112 became "11" and "2".
test('o número de socorro nunca quebra nem encolhe, em nenhuma escrita', () => { const c = ler('comum.css'); assert.match(c, /\.op-ligar \{ white-space: nowrap; \} \.op-ligar small \{ white-space: normal; min-width: 0; \}/); assert.match(c, /\.sc-discar \.op-ligar \{ grid-template-columns: minmax\(4\.4rem, max-content\) minmax\(0, 1fr\)/); });
