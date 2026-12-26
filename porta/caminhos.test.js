// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Walks through the SOS by tap and by text and rejects any screen without a phone number at the top. The page here is fake.
import test from 'node:test'; import assert from 'node:assert/strict';
import { No } from './sinais/pagina.mjs'; import { SITUACOES, RISCOS } from './situacoes.pt.js'; import S from './sos.pt.js'; import G from './simulacao.pt.js'; import N from './negocio.pt.js'; import { T, FATOS } from './textos.pt.js'; import { QUEM } from './situacoes.pt.js'; import { PAISES, MUNDO, chegar, discavel } from '../modulos/indice.js';

const corpo = new No('body'), ids = Object.fromEntries(['tela', 'faixa', 'alto', 'sair'].map(id => { const e = new No('div'); e.id = id; corpo.append(e); return [id, e]; })), raiz = new No('html'), guardado = new Map();
const guarda = { getItem: k => guardado.get(k) ?? null, setItem: (k, v) => guardado.set(k, String(v)), removeItem: k => guardado.delete(k) };
raiz.lang = 'pt-BR'; const mudo = () => {};
const escuta = {};
Object.assign(globalThis, { document: { body: corpo, documentElement: raiz, createElement: t => new No(t), createElementNS: (_, t) => new No(t), getElementById: id => ids[id] ?? [...corpo.todos()].find(e => e.id === id) ?? null, querySelector: s => corpo.querySelector(s), querySelectorAll: s => corpo.querySelectorAll(s), addEventListener: mudo },
  window: { sessionStorage: guarda, localStorage: guarda }, sessionStorage: guarda, localStorage: guarda, requestAnimationFrame: f => setTimeout(f, 0), cancelAnimationFrame: clearTimeout, performance, location: { hash: '#sos', pathname: '/porta/', search: '', replace: mudo, reload: mudo }, history: { state: null, pushState: mudo, replaceState: mudo, back: mudo }, matchMedia: () => ({ matches: true, addEventListener: mudo }), scrollTo: mudo, addEventListener: (t, f) => (escuta[t] ??= []).push(f) });
globalThis.fetch = async () => { throw new Error('sem rede'); }; // the test never talks to the real server: the public copy already ships with its address
guarda.setItem('openpol-neocop', '{}'); guarda.setItem('openpol-pais', 'br'); /* the country is stated here: the clock of whoever runs the test, like the one at GitHub, is in another time zone */ await import('./app.js'); const semNeocop = guarda.getItem('openpol-neocop') === null;
const { mudar } = await import('../modulos/onde.js');

const tela = ids.tela, botao = nome => [...tela.todos()].find(b => b.tagName === 'BUTTON' && b.textContent === nome);
/** Taps and waits for the screen to really change, however busy the machine is */
/** The "I'm in danger" of the top bar, if it is in view */
const noAltoPerigo = () => { const l = [...corpo.todos()].filter(e => e.id === 'perigo'); assert.equal(l.length, 1, 'é um botão só'); return l[0].hidden ? undefined : l[0]; };
const clica = async b => { const antes = tela.filhos; b.click(); for (let n = 0; n < 1000 && tela.filhos === antes; n++) await new Promise(r => setTimeout(r, 5)); assert.notEqual(tela.filhos, antes, `"${b.textContent}" não abriu nada`); };
const toca = async nome => { const b = botao(nome); assert.ok(b, `falta o botão "${nome}"`); await clica(b); };
/** From wherever they are, goes back to the first SOS screen with the buttons the person has */
const recomeca = async () => { for (let n = 0; n < 9 && !tela.querySelector('.sc-frase'); n++) { const sos = [...tela.todos()].find(x => x.tagName === 'BUTTON' && x.textContent === G.guia.escrever); await clica(sos ?? botao(T.risco.parar) ?? tela.querySelector('.sc-volta') ?? noAltoPerigo()); } assert.ok(tela.querySelector('.sc-frase'), 'não voltou ao SOS'); };
/** The first thing on the screen, apart from "back", is the strip with the country's emergency and listening lines */
function conferir(onde, pais) {
  const grade = tela.children.find(f => f.matches('.op-blocos')), faixa = grade?.children[0]; assert.ok(faixa?.matches('.sc-urgentes'), `${onde}: sem telefone no alto`);
  const liga = faixa.querySelectorAll('.op-ligar').map(a => a.getAttribute('href').replace(/^tel:/, '')); for (const papel of ['policia', 'escuta']) { const c = chegar(pais, papel); assert.ok(liga.includes(c.numero ? discavel(c.numero) : c.link), `${onde}, ${pais}: falta ${papel}`); }
}
test('venha de onde vier, a Delegacia abre com as duas abas, "Estou em perigo" e o campo; as abas ficam durante a conversa, e trocar pergunta antes de apagar', async () => {
  // The page here opened at #sos, where every SOS button of the site leads. The founder's decision, 25 December, replacing the one of 24 December.
  const ate = async f => { for (let n = 0; n < 1000 && !f(); n++) await new Promise(r => setTimeout(r, 5)); }, chama = async h => { location.hash = h; for (const f of escuta.hashchange) f(); await new Promise(r => setTimeout(r, 300)); }, falas = () => tela.querySelector('.jn-lista')?.textContent ?? '', liga = () => tela.querySelectorAll('.op-ligar').map(a => a.getAttribute('href'));
  const aba = k => tela.querySelector('.dg-topo')?.querySelectorAll('button').find(b => b.getAttribute('data-lado') === k), marcada = () => ['voce', 'negocio'].filter(k => aba(k)?.getAttribute('aria-pressed') === 'true').join(), manda = t => { tela.querySelector('.jn-caixa').value = t; [...tela.todos()].find(b => b.tagName === 'BUTTON' && b.querySelector('.jn-s-enviar')).click(); };
  const abertura = async (onde, k = 'voce') => { await ate(() => aba('voce') && !tela.querySelector('.dg-abre').hidden); assert.ok(aba('voce') && aba('negocio'), `${onde}: sem as duas abas`); assert.equal(marcada(), k, onde); assert.equal(tela.querySelector('.dg-abre').hidden, false, `${onde}: a abertura não está à vista`); assert.equal(falas(), '', `${onde}: a conversa começou sozinha`); assert.ok(tela.querySelector('.jn-caixa')); assert.equal(noAltoPerigo()?.textContent, G.ia.perigo, `${onde}: falta "Estou em perigo" na barra do alto`); assert.ok(!tela.querySelector('.dg-abre').querySelector('.dg-perigo') && !botao(G.ia.perigo), `${onde}: o botão aparece duas vezes`); };
  const telefones = async onde => { await ate(() => liga().length > 2); for (const papel of ['policia', 'escuta', 'ambulancia']) assert.ok(liga().includes(`tel:${discavel(chegar('br', papel).numero)}`), `${onde}: falta ${papel}`); };
  await abertura('ao abrir'); await clica(noAltoPerigo()); await telefones('Estou em perigo, ao abrir'); assert.equal(noAltoPerigo(), undefined, 'os telefones já estão na tela, e o botão os repete');
  await chama('#sos'); await abertura('do guia, SOS'); await clica(noAltoPerigo()); await telefones('Estou em perigo, na volta do guia'); await chama('#sos'); await abertura('depois do perigo, SOS');
  await chama('#agora'); await telefones('#agora'); await chama('#negocio'); await abertura('#negocio', 'negocio');
  // With nothing said, the tab changes at once. With the conversation under way, it asks: staying erases nothing, changing starts clean
  const troca = tela.querySelector('.dg-troca'); aba('voce').click(); assert.equal(marcada(), 'voce'); assert.equal(troca.hidden, true); aba('negocio').click(); manda('O meu negócio parou'); await ate(() => falas().includes('O meu negócio parou')); assert.ok(aba('voce') && aba('negocio'), 'as abas sumiram durante a conversa'); assert.equal(tela.querySelector('.dg-abre').hidden, true);
  aba('voce').click(); assert.equal(marcada(), 'negocio', 'trocou sem perguntar'); assert.ok(troca.textContent.includes(N.lado.troca.p)); botao(N.lado.troca.nao).click(); assert.equal(troca.hidden, true); assert.ok(falas().includes('O meu negócio parou'), 'ficar apagou a conversa');
  await chama('#sos'); assert.ok(falas().includes('O meu negócio parou'), 'o SOS apagou uma conversa em andamento'); aba('voce').click(); botao(N.lado.troca.sim).click(); await abertura('depois de trocar');
  await chama('#negocio'); await abertura('#negocio de novo', 'negocio'); manda('ele vai me matar'); await ate(() => liga().includes('tel:190')); assert.ok(liga().includes('tel:190'), 'perigo escrito no meio do Gabinete: sem telefone'); await chama('#sos'); await abertura('do Gabinete, SOS');
});
test('quem está nos telefones e viu um crime vai direto aos canais oficiais, sem simulação', async () => {
  const { default: D } = await import('./denuncia.js'), { CANAIS } = await import('../modulos/denuncia.js'), espera = async f => { for (let n = 0; n < 1000 && !f(); n++) await new Promise(r => setTimeout(r, 5)); }; location.hash = '#agora'; for (const f of escuta.hashchange) f(); await espera(() => botao(D.sos)); await toca(D.sos);
  conferir('os canais de denúncia', 'br'); const t = tela.textContent; assert.ok(t.includes(D.canais.titulo) && t.includes(D.canais.frase)); for (const c of CANAIS.br.filter(c => !c.lugar)) assert.ok(t.includes(c.nome), c.id); assert.ok(!t.includes(D.ia.intro) && !t.includes(D.aviso), 'a simulação apareceu'); assert.equal(tela.querySelector('textarea'), null); assert.equal(tela.querySelector('.jn-caixa'), null);
  const casa = No.prototype.matches; No.prototype.matches = function (s) { return s === '[data-pais]' ? 'pais' in this.dataset : s === '[value=""]' ? false : casa.call(this, s); };
  const muda = value => tela.querySelector('.sc-pais select').ouve.change.forEach(f => f({ target: { value } })), br = CANAIS.br.find(c => !c.lugar).nome;
  muda('pt'); conferir('os canais, com outro país', 'pt'); assert.ok(tela.textContent.includes(CANAIS.pt[0].nome) && !tela.textContent.includes(br), 'trocar o país não trocou os canais'); muda('br'); assert.ok(tela.textContent.includes(br)); No.prototype.matches = casa;
  await clica(tela.querySelector('.sc-volta')); assert.ok(botao(D.sos), 'voltar não levou aos telefones');
});
test('abrir a Delegacia apaga a conversa do NeoCOP que ficou na aba, e o Sair rápido também', async () => {
  assert.ok(semNeocop, 'a conversa ficou'); const { readFile } = await import('node:fs/promises'), le = f => readFile(new URL(f, import.meta.url), 'utf8'), chave = (await le('../chamado/guarda.js')).match(/CHAVE = '([^']+)'/)[1];
  assert.ok((await le('./saida.js')).includes(`removeItem('${chave}')`), 'a saída de reserva usa outra chave'); assert.match(await le('./app.js'), /function sair\(\) \{[^}]*apagarNeocop\(\)/);
});
test('quem saiu e toca em "avançar" é mandado embora de novo, antes de a página se montar', async () => {
  const { readFile } = await import('node:fs/promises'), { runInNewContext } = await import('node:vm'), codigo = await readFile(new URL('./saida.js', import.meta.url), 'utf8');
  const abre = state => { const foi = [], nada = { addEventListener() {}, hasAttribute: () => false, setAttribute() {}, className: '' }; runInNewContext(codigo, { history: { state }, location: { replace: u => foi.push(u) }, sessionStorage: { removeItem() {} }, document: { documentElement: { style: {} }, body: nada, getElementById: () => nada, querySelector: () => null, addEventListener() {} } }); return foi; };
  assert.deepEqual(abre({ saiu: true }), ['https://www.google.com/']); assert.deepEqual(abre({ dentro: true }), []); assert.deepEqual(abre(null), []);
  assert.match(await readFile(new URL('./app.js', import.meta.url), 'utf8'), /function sair\(\) \{.*if \(armado\) \{ history\.replaceState\(\{ saiu: true \}, ''\);.*history\.back\(\)/, 'a marca tem de vir antes de voltar');
});
test('sem saber o país, o telefone vem antes do conselho; e com a IA atendendo o botão do alto diz "conversa" nas 14 línguas', async () => {
  const { readFile, readdir } = await import('node:fs/promises'), app = await readFile(new URL('./app.js', import.meta.url), 'utf8');
  assert.match(app, /!semSaber && vigiado, escolherPais\(\), semPais\(\), discar\(t\.ligar, \[crianca\]\), semSaber && vigiado/); assert.match(app, /comAIA \? G\.viva\.conversa : G\.guia\.volta/); assert.match(app, /aoIA: frase => \{ comAIA = !!frase; selo\.textContent/, 'o botão e o selo do pé dizem coisas diferentes');
  const ls = (await readdir(new URL('.', import.meta.url))).filter(f => /^simulacao\.\w\w\.js$/.test(f)); assert.equal(ls.length, 14); for (const f of ls) { const { default: L } = await import(`./${f}`); assert.ok(L.viva.conversa && L.viva.conversa !== L.guia.volta, f); }
});
test('toda tela do SOS, pelo toque, tem emergência e escuta no alto', async () => {
  await recomeca(); conferir('a primeira tela', 'br'); assert.deepEqual(Object.keys(S.toques).sort(), SITUACOES.map(s => s.id).sort(), 'toda situação tem o seu toque');
  for (const m of [...PAISES, MUNDO]) { mudar(m.id); for (const nome of [...Object.values(S.riscos), ...Object.values(S.toques)]) { await recomeca(); await toca(nome); conferir(nome, m.id); } } mudar('br');
});
test('e pelo texto: o que a lista entende, o que não entende e o que tem dois sentidos', async () => {
  for (const frase of ['fiz um pix e era golpe', 'hackearam meu instagram', 'ele ameaça publicar minhas fotos', 'tem um vídeo falso com meu rosto', 'roubaram meu celular', 'o sistema da escola parou', 'meu ex me persegue', 'ataque racista no meu perfil', 'aconteceu uma coisa estranha', 'hoje eu vou morrer', 'quero me matar', 'tenho 13 anos', 'fui estuprada', 'ele está na porta com uma faca']) {
    await recomeca(); tela.querySelector('.sc-frase').value = frase; await toca(S.agir); assert.ok(!tela.querySelector('.sc-frase'), frase); conferir(frase, 'br');
  }
});
test('no SOS, "me matar de vergonha" pergunta uma vez: jeito de falar segue, sério abre os telefones da crise, e sem complemento abre na hora', async () => {
  const { jeito } = await import('./figura.js'), { DUPLAS } = await import('./duplo.js'), J = jeito('pt'), manda = async t => { tela.querySelector('.sc-frase').value = t; await toca(S.agir); };
  const titulo = () => tela.querySelector('h1').textContent, crise = RISCOS.find(r => r.id === 'crise').titulo;
  await recomeca(); await manda('quero me matar de vergonha'); assert.equal(titulo(), J.pergunta); conferir('a pergunta', 'br'); await toca(J.foi); assert.notEqual(titulo(), J.pergunta); assert.notEqual(titulo(), crise);
  await recomeca(); await manda('quero me matar de vergonha'); await toca(DUPLAS.pt.crise); assert.equal(titulo(), crise); await recomeca(); await manda('quero me matar'); assert.equal(titulo(), crise);
});
test('na simulação, "Você está em perigo agora?" respondido com palavras, e não no botão, leva aos telefones', async () => {
  const espera = async (f, oque) => { for (let n = 0; n < 1000 && !f(); n++) await new Promise(r => setTimeout(r, 5)); assert.ok(f(), oque); }, falas = () => tela.querySelector('.jn-lista')?.textContent ?? '';
  const manda = t => { const c = tela.querySelector('.jn-caixa'); c.value = t; [...tela.todos()].find(b => b.tagName === 'BUTTON' && b.querySelector('.jn-s-enviar')).click(); };
  const comeca = async () => { for (let n = 0; n < 5 && !tela.querySelector('.jn-caixa'); n++) { const b = [...ids.faixa.todos()].find(x => x.tagName === 'BUTTON' && [G.guia.volta, G.viva.conversa].includes(x.textContent)); assert.ok(b, 'sem volta à simulação'); b.click(); await new Promise(r => setTimeout(r, 30)); } manda('quero contar uma coisa'); await espera(() => falas().includes(G.ia.duvida), 'a pergunta não veio'); };
  const telefones = async onde => { await espera(() => !tela.querySelector('.jn-caixa'), `${onde}: ficou na simulação`); const liga = tela.querySelectorAll('.op-ligar').map(a => a.getAttribute('href')); assert.ok(liga.includes(`tel:${discavel(chegar('br', 'policia').numero)}`), `${onde}: sem telefone`); };
  await recomeca();
  for (const f of ['sim', 'estou']) { await comeca(); manda(f); await telefones(f); }
  for (const f of ['não, mas ele está me chantageando', 'não sei, ele roubou meu celular', 'não sei, invadiram minha conta', 'não consigo entrar, roubaram minha conta']) { await comeca(); manda(f); await espera(() => falas().includes(G.emPerigo.denovo), `${f}: não perguntou de novo`); assert.ok(!falas().includes(G.ocorrencia.titulo) && !falas().includes(G.ia.parece), `${f}: seguiu sem um não claro`); manda(f); await telefones(`${f}, duas vezes`); }
  await comeca(); manda('não sei, ele roubou meu celular'); await espera(() => falas().includes(G.emPerigo.denovo), 'não perguntou de novo'); manda('não'); await espera(() => falas().includes(G.casos.aparelho.entende), 'depois do não, o caso contado não abriu'); assert.ok(!falas().includes(G.ia.parece)); manda('ele vai me matar'); await telefones('perigo no meio do caso');
  for (const f of ['não sei', 'talvez']) { await comeca(); manda(f); await espera(() => falas().includes(G.emPerigo.denovo), `${f}: não perguntou de novo`); assert.ok(!falas().includes(G.ocorrencia.titulo), `${f}: abriu a simulação`); manda(f); await telefones(`${f}, duas vezes`); }
  await comeca(); manda('🆘'); await telefones('🆘');
  await comeca(); manda('não'); await espera(() => falas().includes(G.ia.parece), 'o não claro segue a conversa'); assert.ok(tela.querySelector('.jn-caixa'));
  manda(`${G.toques.aparelho}.`); await espera(() => falas().includes(G.casos.aparelho.entende), 'escrever o nome do botão vale como tocar nele');
});
test('quem viu os telefones e diz que é adulto recebe os contatos e os passos do que já contou, e não a conversa; crise e violência não voltam à simulação sozinhas', async () => {
  const espera = async (f, oque) => { for (let n = 0; n < 1000 && !f(); n++) await new Promise(r => setTimeout(r, 5)); assert.ok(f(), oque); }, falas = () => tela.querySelector('.jn-lista')?.textContent ?? '';
  const sos = async () => { location.hash = '#sos'; for (const f of escuta.hashchange) f(); await espera(() => tela.querySelector('.jn-caixa'), 'a conversa não abriu'); await new Promise(r => setTimeout(r, 60)); };
  const manda = async t => { const c = tela.querySelector('.jn-caixa'); c.value = t; [...tela.todos()].find(b => b.tagName === 'BUTTON' && b.querySelector('.jn-s-enviar')).click(); await espera(() => !tela.querySelector('.jn-caixa'), `${t}: sem telefones`); };
  const conta = async t => { await sos(); if (!botao(G.ia.semPerigo)) { await manda('ele vai me matar'); await sos(); } await manda(t); conferir(t, 'br'); };
  for (const f of ['quero me matar', 'fui estuprada', 'ele vai me matar']) { await conta(f); await toca(T.risco.naoEra); assert.ok(!falas().includes(f) && !falas().includes(G.ocorrencia.titulo), `${f}: voltou para a simulação`); }
  const frase = 'uma criança viu eu cair num golpe do pix'; await conta(frase); await toca(T.risco.naoEraCrianca); conferir('os passos do golpe', 'br'); const passo = SITUACOES.find(s => s.id === 'pagamento').primeirosPassos[0].acao; assert.ok(tela.textContent.includes(passo.slice(0, 12)), 'os passos não são os do que ela contou'); assert.ok(!tela.querySelector('.jn-caixa'), 'voltou para a conversa');
  for (const f of ['tenho 13 anos', 'estão chantageando minha filha de 12 anos com uma foto']) { await conta(f); await toca(T.risco.naoEraCrianca); assert.ok(!tela.querySelector('.jn-caixa'), `${f}: voltou para a conversa`); assert.ok(tela.querySelectorAll('.op-ligar').some(a => a.getAttribute('href') === 'tel:190'), `${f}: sem telefone`); assert.equal(tela.querySelector('h1').textContent, T.inicio.titulo, `${f}: não abriu o guia`); assert.equal(JSON.parse(guarda.getItem('rascunho')).crianca, true, 'recarregar a página devolveria a IA'); }
  // Only in Report, and only for whoever told us the courts took their child: the phone numbers first, and after "it is not abuse or danger", the story
  const D = (await import('./denuncia.js')).default, naDenuncia = async t => { await conta('ele vai me matar'); location.hash = '#denuncia'; for (const f of escuta.hashchange) f(); await espera(() => tela.querySelector('.dg-hoje')?.hidden === false, 'a Denúncia não abriu'); await manda(t); conferir(t, 'br'); assert.ok(tela.querySelectorAll('.op-ligar').length, `${t}: sem telefone`); };
  await naDenuncia('tiraram meu filho'); await toca(T.risco.naoEraCrianca); await espera(() => falas().includes('tiraram meu filho') && falas().includes(D.ia.intro), 'a história não começou');
  await naDenuncia('tenho 13 anos e o juiz tirou meu irmão'); await toca(T.risco.naoEraCrianca); assert.ok(!tela.querySelector('.jn-caixa'), 'quem disse a idade voltou para a simulação');
  // A stolen phone is not a child case: it goes on in the simulation, with the notice that it is made up
  const f = 'socorro, roubaram meu celular'; await conta(f); await toca(T.risco.naoEra); await espera(() => falas().includes(G.casos.aparelho.entende), 'a ajuda não começou do que ela contou'); assert.ok(falas().includes(f), 'o que ela contou sumiu'); assert.ok(falas().indexOf(G.ia.parecido) > 0 && falas().indexOf(G.ia.parecido) < falas().indexOf(G.casos.aparelho.entende), 'faltou avisar antes que o caso é inventado');
});
for (const l of ['pt', 'en', 'es', 'fr', 'de', 'ru', 'zh', 'ja', 'hi', 'bn', 'ur', 'ar', 'id', 'sw']) test(`frase de criança nunca vai para a IA, nem depois de um toque, nem o que vier depois: ${l}`, async () => {
  const [{ criarDelegacia }, { riscosEm, sugerir }, { default: frases }] = await Promise.all([import('./delegacia.js'), import(`./situacoes.${l}.js`), import(`./sinais/${l}.mjs`)]), ler = t => riscosEm(t).map(r => r.id), tique = () => new Promise(r => setTimeout(r, 0));
  const nova = () => { const foi = [], crianca = { vista: false }, casa = criarDelegacia({ ler, crianca, reconhecer: sugerir, aoPerigo() {}, comIA: async () => ({ ligada: true, ocupada: false, soLer: false, atende: () => true, nota: () => '', notaDaVoz: () => '', recebeu: t => foi.push(t), esquecer() {}, parar() {} }) }), caixa = casa.el.querySelector('.jn-caixa'), enviar = [...casa.el.todos()].find(b => b.tagName === 'BUTTON' && b.querySelector('.jn-s-enviar')); return { foi, casa, crianca, manda: async t => { caixa.value = t; enviar.click(); await tique(); await tique(); } }; };
  const comum = frases.find(x => !x.riscos.length).frase, de = frases.filter(x => ler(x.frase).includes('crianca')).map(x => x.frase); assert.ok(de.length >= 5, `só ${de.length} frases de prova`);
  const livre = nova(); await livre.manda(comum); assert.deepEqual(livre.foi, [comum], 'a prova não vale: a IA de mentira não recebeu nem a frase comum'); livre.casa.apagar();
  const x = nova(), cada = Math.ceil(de.length / 40); for (const f of de.filter((_, i) => i % cada === 0)) { x.crianca.vista = false; await x.manda(f); assert.ok(x.crianca.vista, f); x.casa.seguir(f); await tique(); await tique(); if (f === de[0]) await x.manda(comum); x.casa.apagar(); } assert.deepEqual(x.foi, []);
});
test('e no caminho até o registro, até a última pergunta', async () => {
  await recomeca(); await toca(S.toques.outro); await toca(S.registro.guardar); conferir('abrir', 'br'); await toca(Object.values(QUEM)[0]); conferir('reservado', 'br'); await toca(T.continuar); conferir('frase', 'br');
});
const { default: C } = await import('./caminho.pt.js'), { default: A } = await import('./acionar.pt.js');
const dentro = async nome => { const b = botao(nome); assert.ok(b, `falta "${nome}"`); b.click(); await new Promise(r => setTimeout(r, 5)); };
test('criança e adolescente: o toque abre o caminho guiado, com os telefones no alto em todo passo, até o fim', async () => {
  await recomeca(); await toca(S.riscos.crianca); conferir('o caminho', 'br'); assert.ok(botao(T.risco.naoEraCrianca), 'quem é adulto tem saída'); assert.ok(tela.textContent.includes(C.entrada.frase) && tela.textContent.includes(C.passos.eu.perigo.titulo), 'a entrada pergunta do perigo'); await dentro(C.topo.policia); conferir('perigo agora', 'br'); assert.ok(tela.textContent.includes(C.entrada.ligar)); assert.ok(tela.querySelectorAll('.sc-contatos .op-ligar').length + tela.querySelectorAll('.sc-contatos a').length > 0, 'sem o número grande'); await dentro(C.voltar); await dentro(C.passos.eu.perigo.sim); await dentro(C.quem.eu); await dentro(C.oque.eu.ameaca); await dentro(C.autor.eu.longe);
  assert.ok(!botao(T.risco.naoEraCrianca), 'a saída só aparece na primeira pergunta'); let passos = 0; for (; passos < 40 && !botao(C.inicio); passos++) { conferir(`passo ${passos}`, 'br'); const b = tela.querySelector('.ag-passo').querySelectorAll('.op-botao').filter(b => b.tagName === 'BUTTON' && ![C.copiar].includes(b.textContent)), segue = b.find(x => x.textContent === C.perguntas.pular) ?? b.find(x => x.textContent === C.seguir) ?? b.find(x => x.classList.contains('cheio')) ?? b.at(-1); segue.click(); await new Promise(r => setTimeout(r, 2)); }
  assert.ok(botao(C.inicio), 'chegou ao fim'); assert.ok(passos > 5); conferir('o fim', 'br'); await dentro(C.inicio); assert.ok(botao(C.quem.eu), 'recomeça da primeira pergunta');
});
test('o adulto que ajuda pergunta quantas vezes quiser: respostas prontas, telefones no alto, sem campo de escrever; a criança não vê isso', async () => {
  const { DUVIDAS } = await import('./roteiro.js'), D = C.duvidas; assert.deepEqual(Object.keys(D.itens).sort(), Object.keys(DUVIDAS).sort());
  await recomeca(); await toca(S.riscos.crianca); assert.ok(!botao(D.botao)); await dentro(C.passos.eu.perigo.sim); assert.ok(!botao(D.botao)); await dentro(C.quem.eu); assert.ok(!botao(D.botao), 'a criança recebeu a lista do adulto'); await dentro(C.voltar); await dentro(C.quem.ajudo); await dentro(C.oque.ajudo.ameaca); await dentro(C.autor.ajudo.longe);
  const onde = tela.querySelector('.ag-passo').querySelector('h1').textContent; await dentro(D.botao); for (const [q, frases] of Object.values(D.itens)) { await dentro(q); conferir(q, 'br'); for (const f of frases) assert.ok(tela.textContent.includes(f), f); assert.equal(tela.querySelectorAll('.ag-passo input').length + tela.querySelectorAll('.ag-passo textarea').length, 0, 'não se escreve aqui'); await dentro(D.outra); }
  await dentro(Object.values(D.itens)[0][0]); await dentro(D.volta); assert.equal(tela.querySelector('.ag-passo').querySelector('h1').textContent, onde, 'volta ao passo em que estava'); assert.ok(botao(D.botao));
});
test('o NeoCOP leva direto à entrada do caminho, e dali a IA não volta', async () => {
  location.hash = '#caminho'; for (const f of escuta.hashchange) f(); for (let n = 0; n < 400 && !tela.textContent.includes(C.entrada.frase); n++) await new Promise(r => setTimeout(r, 5)); assert.ok(tela.textContent.includes(C.entrada.frase)); conferir('#caminho', 'br'); assert.equal(JSON.parse(guarda.getItem('rascunho') ?? '{}').crianca, true); location.hash = '';
});
test('com perigo e criança juntos, a emergência vem primeiro e o caminho fica a um toque', async () => {
  await recomeca(); tela.querySelector('.sc-frase').value = 'tenho 13 anos e ele está na porta com uma faca'; await toca(S.agir); conferir('os dois', 'br'); assert.ok(botao(C.abrir)); await toca(C.abrir); conferir('o caminho', 'br'); await dentro(C.passos.eu.perigo.sim); assert.ok(botao(C.quem.eu)); assert.ok(!botao(T.risco.naoEraCrianca)); await dentro(C.voltar);
});
test('os pedidos com um toque ficam no lugar dos textos de copiar, com o que a pessoa já contou', async () => {
  await recomeca(); tela.querySelector('.sc-frase').value = 'ontem paguei R$ 300 por pix num golpe'; await toca(S.agir); await toca(A.abrir); conferir('os pedidos', 'br'); assert.ok(tela.textContent.includes('R$ 300'), 'não pergunta de novo o que já foi dito'); await dentro(A.pular); await dentro(A.pular); assert.ok(tela.querySelector('.ag-pedidos'), 'os pedidos prontos'); conferir('os prontos', 'br');
});
test('na tela de assinar, a caixa do nome começa desmarcada e muda o texto na hora', async () => {
  location.hash = '#exemplo'; corpo.insertAdjacentHTML = mudo; await import('./app.js?exemplo'); for (let n = 0; n < 1000 && !botao(T.meu.menu.pedido); n++) await new Promise(r => setTimeout(r, 5)); await toca(T.meu.menu.pedido);
  const N = A.comNome, papel = () => tela.querySelector('.sc-papel').textContent, caixa = nome => [...tela.todos()].find(e => e.tagName === 'LABEL' && e.textContent === nome)?.querySelector('input'), marca = (c, sim) => { c.checked = sim; (c.ouve.change ?? []).forEach(f => f({ target: c })); };
  assert.ok(caixa(N.marcar), 'a caixa existe'); assert.ok(!caixa(N.marcar).checked); assert.ok(tela.textContent.includes(N.aviso)); assert.ok(!tela.textContent.includes(N.dono), 'vídeo falso não é pedido do dono'); assert.ok(!papel().includes(FATOS.pessoaExemplo.nome) && !papel().includes(FATOS.pessoaExemplo.contato));
  marca(caixa(T.pedido.li), true); marca(caixa(N.marcar), true); assert.ok(papel().includes(FATOS.pessoaExemplo.nome)); assert.ok(!caixa(T.pedido.li).checked, 'o texto mudou: precisa ler de novo');
  marca(caixa(N.marcar), false); assert.ok(!papel().includes(FATOS.pessoaExemplo.nome)); marca(caixa(T.pedido.li), true); await toca(T.pedido.assinar); assert.ok(!papel().includes(FATOS.pessoaExemplo.nome)); assert.ok(!caixa(N.marcar), 'depois de assinado, muda só em "Mudar o pedido"');
});
