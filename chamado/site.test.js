// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The OpenPOL address: the page writes it, whole and right, in Contacts and on the NeoCOP card. Before publication it appears nowhere
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { No } from '../porta/sinais/pagina.mjs'; import { IDIOMAS } from '../idiomas/lista.js'; import { PUBLICACAO, comoSeLe } from './publicacao.js';
const SITE = 'https://exemplo.test/projeto/', raiz = new No('html'); raiz.lang = 'pt-BR'; let copiado = '', marcado = null, mandou = null;
Object.assign(globalThis, { Node: No, document: { documentElement: raiz, createElement: t => new No(t) }, getSelection: () => ({ selectAllChildren: e => { marcado = e; } }) });
const aparelho = x => Object.defineProperty(globalThis, 'navigator', { configurable: true, value: x }), deixa = { clipboard: { writeText: async t => { copiado = t; } } }, proibe = { clipboard: { writeText: async () => { throw new Error('não'); } } };
const { endereco } = await import('./site.js'), X = { copiar: 'Copiar endereço', copiado: 'Copiado', naMao: 'Endereço marcado.' }, mandar = { nome: 'Mandar para alguém', texto: 'A frase.', copiado: 'Cole na conversa.' };
const com = async (site, f) => { const antes = PUBLICACAO.site; PUBLICACAO.site = site; try { return await f(); } finally { PUBLICACAO.site = antes; } }, toca = async (e, nome) => { for (const f of [...e.todos()].find(x => x.tagName === 'BUTTON' && x.textContent === nome).ouve.click) await f({}); }, avisa = e => [...e.todos()].find(x => x.getAttribute?.('role') === 'status').textContent;

test('sem site publicado, nada aparece', () => com('', () => assert.equal(endereco(X, { mandar }), null)));
test('na tela ele é fácil de ler e de ditar; copiado, ele vai inteiro', () => com(SITE, async () => {
  aparelho(deixa); const e = endereco(X); assert.ok(e.textContent.includes('exemplo.test/projeto')); assert.ok(!e.textContent.includes('https://')); await toca(e, X.copiar); assert.equal(copiado, SITE); assert.equal(avisa(e), X.copiado); assert.equal([...e.todos()].filter(x => x.tagName === 'BUTTON').length, 1, 'no cartão do NeoCOP, só o de copiar');
  assert.equal(comoSeLe('https://nome.exemplo.test'), 'nome.exemplo.test'); assert.equal(comoSeLe('http://nome.exemplo.test/a/b/'), 'nome.exemplo.test/a/b');
}));
test('o navegador não deixou copiar: o endereço fica marcado, e a tela diz', () => com(SITE, async () => { aparelho(proibe); const e = endereco(X); await toca(e, X.copiar); assert.equal(avisa(e), X.naMao); assert.equal(marcado.textContent, comoSeLe(SITE)); }));
test('mandar para alguém: a lista de conversas do aparelho, ou a mensagem copiada com o endereço', () => com(SITE, async () => {
  aparelho({ ...deixa, share: async x => { mandou = x; } }); await toca(endereco(X, { mandar }), mandar.nome); assert.deepEqual(mandou, { text: `${mandar.texto}\n${SITE}` });
  aparelho(deixa); const e = endereco(X, { mandar }); await toca(e, mandar.nome); assert.equal(copiado, `${mandar.texto}\n${SITE}`); assert.equal(avisa(e), mandar.copiado);
  aparelho({ ...deixa, share: async () => { throw new Error('desistiu'); } }); copiado = ''; await toca(endereco(X, { mandar }), mandar.nome); assert.equal(copiado, '', 'quem desiste não leva nada');
}));
test('as frases existem nas 14 línguas, e o título diz OpenPOL', async () => { for (const { sigla } of IDIOMAS) { const M = (await import(`./mais.${sigla}.js`)).default, C = (await import(`./contribuir.${sigla}.js`)).default; assert.match(M.contatos.site ?? '', /OpenPOL/, sigla); for (const t of [C.copiar, C.copiado, C.naMao, M.levar.mandar, M.levar.copiado, M.levar.mensagens.inicio]) assert.ok(t?.trim(), sigla); } });
test('nenhuma frase traz o endereço escrito: ele mora só em publicacao.js', () => { for (const f of ['chamado/site.js', 'chamado/contatos.js', 'design/pecas/projecao/projetor.js']) assert.doesNotMatch(fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'), /github\.io/, f); });
