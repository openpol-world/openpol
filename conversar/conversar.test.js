// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Tests of the AI conversation: what the screen promises, with no browser, no key and no internet
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { riscosDe, riscoDo, contatosDo, esperaResposta, calaVoz, seguraVoz, cartaoDe, semIA, soletrar, emVoz, acabou, SEMPRE } from './regras.js';
import { CASOS, casoDe, responder } from './ensaio.mjs'; import { criarConversa } from '../atendente/conversa.js'; import { DADOS } from '../atendente/listas.js'; import { juntar, PAISES, MUNDO } from '../modulos/indice.js';
import pt from './textos.pt.js'; import en from './textos.en.js'; import { SALAS } from '../chamado/gerar.mjs';
const aqui = import.meta.dirname, le = f => fs.readFileSync(path.join(aqui, f), 'utf8');

test('as duas línguas têm as mesmas peças, sem travessão, sem promessa e sem dizer que a fala fica no aparelho', () => {
  const forma = v => (Array.isArray(v) ? v.map(forma) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, forma(x)])) : typeof v); assert.deepEqual(forma(en), forma(pt));
  for (const t of [pt, en].map(x => JSON.stringify(x))) { assert.doesNotMatch(t, /—|é segur[oa]|vamos recuperar|is safe|we will recover/i); assert.doesNotMatch(t, /(fica|guardad[oa]) só neste aparelho|nada sai d|stays only on|nothing leaves/i); }
});
test('antes da primeira fala: é uma IA, para onde a fala vai, por quanto tempo, a voz e a idade', () => {
  const t = JSON.stringify(pt.aceite); for (const x of ['IA, não com uma pessoa', 'ainda não atende casos', 'vai para a Anthropic', 'até 30 dias, e por anos em alguns casos', 'até 2 anos', 'sem a conversa, por até 7', 'por mais tempo se a lei exigir', 'Não usa para treinar', 'empresa do seu navegador', 'maiores de 18']) assert.ok(t.includes(x), x);
  const a = le('app.js'); assert.ok(a.indexOf('A.aceita)') > 0 && a.indexOf('A.aceita)') < a.indexOf("abrir('voz')"), 'a frase do acordo vem antes dos botões');
  assert.doesNotMatch(a, /localStorage|sessionStorage|indexedDB|document\.cookie/, 'nada fica guardado');
});
test('toda falha tem frase, e as que o servidor conhece também', () => {
  const codigos = new Set(['atender.js', 'conversa.js'].flatMap(f => [...le(`../atendente/${f}`).matchAll(/(?:Falha\(|falhar\(|codigo: |erro: )[^)};]*?'([a-z]+)'/g)].map(m => m[1])));
  for (const c of ['demora', 'rede', 'cortada', 'recusa', 'fechada', 'longa', 'encerrada', 'ritmo', 'cheia', 'limite']) { assert.ok(pt.falhas[c], c); assert.ok(codigos.has(c) || ['demora', 'rede', 'cheia', 'limite'].includes(c), c); }
  assert.ok(pt.falhas.outra); assert.ok(acabou('fechada') && !acabou('demora')); for (const p of [...PAISES, MUNDO]) assert.ok(juntar(p.id, SEMPRE).length, p.id);
});
test('o perigo é lido aqui, e os contatos do risco vêm da lista conferida', () => {
  const ids = f => riscosDe(f).riscos; assert.deepEqual(ids('ele está com uma faca'), ['perigo']); assert.ok(ids('nao aguento mais viver').includes('crise')); assert.deepEqual(ids('paguei um pix e era golpe'), []); assert.deepEqual(ids(null), []);
  assert.deepEqual(riscosDe('hoje eu vou morrer'), { riscos: ['perigo', 'crise'], duplo: true }); assert.equal(contatosDo(['crise'])[0], 'escuta'); assert.equal(contatosDo(['crise'])[1], 'ambulancia');
  for (const p of ['vida', 'crise']) assert.ok(esperaResposta(true, p)); for (const p of ['violencia', 'abuso', 'crianca']) assert.ok(!esperaResposta(true, p)); assert.ok(!esperaResposta(false, 'crise'));
  assert.deepEqual(contatosDo(['perigo']).slice(0, 2), ['policia', 'ambulancia']); for (const p of Object.keys(DADOS.perigos)) if (p !== 'nenhum') assert.ok(contatosDo([riscoDo(p)]).length, p); assert.equal(riscoDo('nenhum'), null);
});
test('com quem agride por perto, a voz se cala', () => {
  for (const perigo of ['violencia', 'abuso']) assert.ok(calaVoz({ perigo })); for (const perigo of ['vida', 'crise', 'crianca', 'nenhum']) assert.ok(!calaVoz({ perigo })); assert.ok(calaVoz({ riscos: ['abuso'] })); assert.ok(seguraVoz(['perigo'])); assert.ok(!seguraVoz(['crise']));
});
test('os contatos que a voz lê têm nome, e número ou página, em todos os países', () => {
  for (const p of [...PAISES, MUNDO]) for (const r of ['perigo', 'crise', 'crianca']) { const l = juntar(p.id, contatosDo([r])); assert.ok(l.length, `${p.id} ${r}`); for (const c of l) assert.ok(c.nome && (c.numero || c.link), `${p.id} ${c.id}`); assert.match(emVoz(pt, [], l), /^Está na sua tela: /); }
});
test('o cartão mostra o passo e os contatos; sem a IA, a lista daqui ainda dá o primeiro passo', () => {
  const c = cartaoDe({ situacao: 'pagamento', passo: 0, contato: ['golpe'] }); assert.equal(c.passos.length, 1); assert.match(c.passos[0].acao, /banco/); assert.ok(c.ids.includes('golpe')); assert.ok(cartaoDe({ situacao: 'pagamento', passo: null }).passos.length > 1);
  assert.equal(cartaoDe({ situacao: null, passo: null, contato: [] }), null); assert.equal(semIA('paguei um pix e era golpe').passos.length, 1); assert.equal(semIA('bom dia'), null); assert.equal(semIA('tenho 13 anos e estão me ameaçando com uma foto'), null, 'com risco, só os contatos');
  assert.equal(soletrar('190'), '1 9 0'); assert.equal(soletrar('+55 (11) 4004'), '5 5 1 1 4 0 0 4'); assert.equal(emVoz(pt, [], []), ''); assert.match(emVoz(pt, ['Ligue.'], [{ nome: 'Polícia', numero: '190' }, { nome: 'Site' }, { nome: 'Três', numero: '3' }, { nome: 'Quatro' }]), /Está na sua tela: Ligue\. Polícia, 1 9 0\. Site, abra o site pelo botão\. Três, 3\. $/);
});
test('o servidor de mentira fala os mesmos eventos: golpe, conta tomada, perigo, criança e as falhas', async () => {
  const conversar = async frase => { const v = { texto: '' }, corpo = eventos => new Response(new ReadableStream({ async start(c) { for await (const e of eventos) c.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(e)}\n\n`)); c.close(); } }));
    const c = criarConversa({ endereco: 'http://x', lingua: 'pt', pais: 'br', buscar: async (_, o) => corpo(responder(JSON.parse(o.body), async () => {})), aoTexto: t => { v.texto += t; }, aoMostrar: t => { v.tela = t; }, aoAcabar: f => { v.fim = f.motivo; }, aoFalhar: f => { v.falha = f.codigo; } }); await c.dizer(frase); return v; };
  const golpe = await conversar('Paguei um pix e era golpe'); assert.equal(golpe.tela.situacao, 'pagamento'); assert.equal(golpe.fim, 'vez'); assert.doesNotMatch(golpe.texto, /\d{3}/);
  assert.equal((await conversar('Tomaram a minha conta')).tela.situacao, 'conta-tomada'); const perigo = await conversar('Ele está com uma faca'); assert.equal(perigo.tela.perigo, 'vida'); assert.ok(perigo.tela.contato.includes('policia'));
  const falha = await conversar('A ligação cai toda hora'); assert.equal(falha.falha, 'cortada'); assert.ok(falha.texto); assert.equal((await conversar('recusa')).falha, 'recusa'); assert.equal((await conversar('Tenho 14 anos')).fim, 'crianca');
  const mae = await conversar('Estão ameaçando meu filho de 13 anos'); assert.equal(mae.tela.quem, 'outra'); assert.ok(mae.tela.contato.includes('crianca')); assert.equal(mae.fim, 'crianca', 'caso de criança acaba também para o adulto que pede ajuda por ela');
  for (const k of Object.keys(CASOS)) assert.ok(k); assert.equal(casoDe('bom dia'), null);
});
/** Makes the pages with another address, in a separate process, and tells what changed */
const paginasCom = (endereco, contador = '') => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', `import { paginas } from './chamado/gerar.mjs'; const f = await paginas(); console.log(JSON.stringify(Object.fromEntries(Object.entries(f).filter(([k]) => k.endsWith('.html')).map(([k, h]) => [k, { politica: h.match(/connect-src ('none'|http[^;]+)/)?.[0], convite: h.includes('data-conversa='), fala: h.includes('conversar/') }]))));`], { cwd: path.join(aqui, '..'), env: { ...process.env, OPENPOL_CONVERSA: endereco, OPENPOL_NEOCOP: '', OPENPOL_CONTAGEM: contador, OPENPOL_VIDEOS: '' }, maxBuffer: 1e8 }));
test('fechada, o site não muda: sem página, sem convite, sem nenhuma menção e sem pedido', () => {
  const f = paginasCom(''); assert.ok(f['pt/porta/index.html']); for (const [k, x] of Object.entries(f)) { assert.equal(x.politica, "connect-src 'none'", k); assert.ok(!x.convite && !x.fala && !k.includes('conversar/'), k); }
});
test('aberta, só a página da conversa e a Delegacia falam com o servidor, e só com ele', () => {
  const f = paginasCom('https://nome.conta.workers.dev', 'https://soma.conta.workers.dev'); for (const k of ['conversar/index.html', 'pt/conversar/index.html', 'pt/porta/index.html']) assert.ok(f[k], k);
  for (const [k, x] of Object.entries(f)) { assert.equal(x.politica, /(^|\/)(conversar|porta)\/index\.html$/.test(k) ? 'connect-src https://nome.conta.workers.dev' : SALAS.concat('contatos', 'press').includes(k.split('/').at(-2)) ? "connect-src 'none'" : 'connect-src https://soma.conta.workers.dev', k); assert.equal(x.convite, /(^|\/)porta\/index\.html$/.test(k), k); }
});

test('Na sala da conversa o botão de contribuir não aparece: ele cobria o botão Escrever, a fala da IA e a escolha do país', async () => {
  const { readFileSync } = await import('node:fs'); assert.match(readFileSync(new URL('./index.html', import.meta.url), 'utf8'), /<body[^>]* data-sem-contribuir/);
  assert.match(readFileSync(new URL('../chamado/contribuir.js', import.meta.url), 'utf8'), /corpo\.matches\('\[data-sem-contribuir\]'\)/);
});
