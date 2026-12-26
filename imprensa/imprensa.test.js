// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The press: what the page says is what the house does, and a journalist finds everything in one tap
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { paginas, LINGUAS } from '../chamado/gerar.mjs'; import { imprensa, PARTES, KIT } from './pagina.js'; import { CORREIO, PUBLICACAO } from '../chamado/publicacao.js'; import { MARCO } from '../conselho/marco.js'; import { PORTAS } from '../chamado/portas.js';
const raiz = path.join(import.meta.dirname, '..'), feitas = await paginas(), X = {}, E = {}; for (const s of ['pt', 'en']) { X[s] = { ...(await import(`./textos.${s}.js`)).default, lang: s === 'pt' ? 'pt-BR' : 'en' }; E[s] = (await import(`./entrevista.${s}.js`)).default; }
const limpa = h => h.replace(/&amp;/g, '&').replace(/&quot;/g, '"'), monta = (s, mais = {}) => limpa(imprensa(X[s], { liga: h => `../${h}`, arquivo: f => `../imprensa/kit/${f}`, tamanho: () => 1500, publicacao: { casa: 'https://github.com/exemplo/projeto', site: 'https://exemplo.github.io/projeto/', videos: true }, noProjeto: c => `https://github.com/exemplo/projeto${c}`, correio: CORREIO, ...mais }));

test('cada frase para citar está na entrevista, palavra por palavra, e a do comunicado também', () => {
  for (const s of ['pt', 'en']) { const tudo = E[s].itens.flatMap(([, r]) => r).join('\n'); assert.equal(E[s].itens.length, 14); assert.equal(X[s].frases.lista.length, 4); for (const f of X[s].frases.lista) assert.ok(tudo.includes(f), `${s}: ${f}`); assert.ok(X[s].comunicado.texto.some(p => X[s].frases.lista.some(f => p.includes(f.replace(/\.$/, '')))), `${s}: o comunicado cita a entrevista`); }
});
test('doação e voto: a página diz os dois limites, e as regras da casa também', () => {
  const regras = fs.readFileSync(path.join(raiz, 'GOVERNANCE.md'), 'utf8'); for (const r of ['Votes from gifts never go above a third', 'For the first Council, only those with 12 hours of accepted work vote.']) assert.ok(regras.includes(r), r);
  for (const [s, r] of [['pt', /um voto\. Os votos por doação nunca passam de um terço, e não contam na escolha da primeira cúpula\./], ['en', /one vote\. Votes from gifts never go above a third, and they do not count when the first Council is chosen\./]]) assert.match(X[s].fatos.lista.find(([t]) => /^(Dinheiro|Money)$/.test(t))[1], r);
});
test('o caso do adolescente leva a mesma fonte do manifesto, e diz que o relato é da família', async () => {
  for (const s of ['pt', 'en']) { const m = (await import(`../chamado/manifesto.${s}.js`)).default, u = 'https://www.npr.org/transcripts/nx-s1-5400696', f = E[s].outrasFontes.find(x => x[0] === u); assert.ok(JSON.stringify(m).includes(u), s); assert.match(f[2], /família|family/); assert.ok(JSON.stringify(m).includes(f[2].replace(/^\S+ /, '').replace(/\.$/, '')), `${s}: a frase é a do manifesto`); const h = feitas[`${s === 'pt' ? 'pt/' : ''}imprensa/entrevista/index.html`]; for (const [url, t, nota] of E[s].outrasFontes) { assert.ok(h.includes(`href="${url}"`) && h.includes(t), t); if (nota) assert.ok(h.includes(nota)); } }
});
test('os números da imprensa são os da casa', () => {
  const nums = t => t.match(/\d+/g).map(Number).slice(0, 4), comparacao = fs.readFileSync(path.join(raiz, 'emergency-numbers/phones.md'), 'utf8'), [lib, droid] = [/\[libphonenumber\][^|]*\| \*\*(\d+)\*\*/, /\[Android[^|]*\| \*\*(\d+)\*\*/].map(r => comparacao.match(r)[1]);
  for (const s of ['pt', 'en']) {
    assert.deepEqual(nums(X[s].fatos.lista[5][1]), [MARCO.pessoas, MARCO.paises, 12, MARCO.dias], s); assert.deepEqual(nums(X[s].comunicado.texto[3]).slice(0, 3), [MARCO.pessoas, MARCO.paises, 12], s);
    for (const t of [X[s].historias.lista[0].p, X[s].comunicado.texto[2]]) assert.match(t, new RegExp(`\\b${lib}\\b[^]*libphonenumber[^]*\\b${droid}\\b[^]*Android`), `${s}: a comparação dos telefones mudou`);
  }
});
test('o contato, o kit e o índice estão no alto, e cada botão de copiar tem o que copiar', () => {
  for (const s of ['pt', 'en']) {
    const h = monta(s), alto = h.slice(0, h.indexOf('im-corpo')); assert.ok(alto.includes(`href="mailto:${CORREIO}?subject=`)); assert.ok(alto.includes(`kit/${KIT.tudo}" download`)); assert.ok(alto.includes('href="#real"'));
    for (const id of PARTES) { assert.ok(h.includes(`<li><a href="#${id}">`), id); assert.ok(h.includes(`<section id="${id}"`), id); }
    const alvos = [...h.matchAll(/data-copia="([^"]+)"/g)].map(m => m[1]); assert.equal(alvos.length, 1 + 2 + 4 + 1); for (const id of alvos) assert.equal(h.split(` id="${id}"`).length, 2, id); assert.equal(h.split('data-copia=').length, h.split(' hidden>').length, 'sem programa, o botão de copiar não aparece');
    for (const u of ['https://exemplo.github.io/projeto/', 'https://github.com/exemplo/projeto', 'https://github.com/exemplo/projeto/blob/main/emergency-numbers/phones.md', `https://github.com/exemplo/projeto/blob/main/LICENSES.md#${s === 'pt' ? 'para-a-imprensa' : 'for-the-press'}`, '../casa/#imprensa']) assert.ok(h.includes(`href="${u}"`), u);
  }
});
test('o kit só mostra arquivo que existe, e antes da publicação nenhum endereço é inventado', () => {
  for (const s of ['pt', 'en']) {
    const sem = monta(s, { tamanho: () => null, publicacao: { casa: '', site: '' }, noProjeto: () => null }); assert.doesNotMatch(sem, /imprensa\/kit|id="kit"|href="#kit"|https?:/);
    const so = monta(s, { tamanho: f => f === `tela-plano-${s}.png` ? 2_300_000 : null }); assert.deepEqual([...so.matchAll(/kit\/([^"]+)" download/g)].map(m => m[1]), [`tela-plano-${s}.png`]); assert.match(so, /PNG, 2[.,]3 MB/); assert.ok(so.includes('href="#kit"'));
  }
  // Whatever the page links to on the real site has to be in the folder
  for (const [f, h] of Object.entries(feitas).filter(([f]) => f.includes('imprensa/index.html'))) for (const [, u] of h.matchAll(/(?:href|src)="([^"]*imprensa\/kit\/[^"]+)"/g)) assert.ok(fs.existsSync(path.join(raiz, path.posix.join(path.posix.dirname(f), u).replace(/^(\w\w\/)?imprensa/, 'imprensa'))) || fs.existsSync(path.join(raiz, path.posix.normalize(path.posix.join(path.posix.dirname(f), u)))), `${f}: ${u}`);
});
test('a página mostra o kit inteiro da sua língua, com os mesmos nomes de quem o monta', async () => {
  const { IMAGENS, NOMES, ZIP } = await import('./kit/montar.mjs'); assert.equal(KIT.tudo, ZIP);
  for (const s of ['pt', 'en']) { const h = feitas[`${s === 'pt' ? 'pt/' : ''}imprensa/index.html`], tem = new Set([...h.matchAll(/imprensa\/kit\/([^"]+)" download/g)].map(m => m[1])); assert.deepEqual([...tem].sort(), [ZIP, NOMES[s].comunicado, NOMES[s].entrevista, ...IMAGENS.filter(f => !/-(pt|en)\.png$/.test(f) || f.endsWith(`-${s}.png`))].sort(), s); for (const id of Object.keys(KIT.imagens)) assert.ok(X[s].kit.imagens[id], `${s}: ${id}`); assert.doesNotMatch(h, /undefined/); }
});
test('a ligação está no rodapé de toda página, no menu, em Contatos e em Perguntas, nas 14 línguas', () => {
  for (const l of LINGUAS) {
    const nome = PORTAS[l.sigla].portas.find(p => p.id === 'entender').linhas.find(([h]) => h === 'imprensa/')?.[1]; assert.ok(nome, l.sigla); const link = h => h.includes(`imprensa/"`) && h.includes(`>${nome}</a>`);
    for (const p of ['', 'para/', 'plano/', 'doar/', 'casa/', 'contatos/', 'perguntas/', 'oficial/', 'manifesto/', 'privacidade/', 'imprensa/', 'imprensa/entrevista/']) { const h = feitas[`${l.pasta}${p}index.html`]; assert.ok(link(h.match(/<footer class="op-rodape[^]*?<\/footer>/)[0]), `${l.sigla} ${p}: rodapé`); assert.ok(link(h.match(/<nav id="menu"[^]*?<\/nav>/)[0]), `${l.sigla} ${p}: menu`); }
    assert.ok(link(feitas[`${l.pasta}contatos/index.html`].match(/<p class="op-bloco ch-correio"[^]*?<\/p>/)[0]), `${l.sigla}: Contatos`);
    const p = feitas[`${l.pasta}perguntas/index.html`].match(/<section class="op-bloco" id="jornalista"[^]*?<\/section>/)[0]; assert.ok(p.includes(`mailto:${CORREIO}`) && /href="[^"]*imprensa\/"/.test(p), `${l.sigla}: Perguntas`); assert.doesNotMatch(p, /GitHub|\{email\}/);
    const h = feitas[`${l.pasta}imprensa/index.html`]; if (!['pt', 'en'].includes(l.sigla)) { assert.match(h, /<main id="tela" class="op-pagina" lang="en" dir="ltr">/, l.sigla); assert.ok(h.includes(`<p class="op-nota" lang="${l.lang}" dir="${l.dir}">${nome}</p>`), `${l.sigla}: a página diz que está em inglês`); }
  }
});
test('press/ leva à página em inglês, sem programa', () => { const h = feitas['press/index.html']; assert.match(h, /http-equiv="refresh" content="0; url=\.\.\/imprensa\/\?l=en"/); assert.match(h, /<a href="\.\.\/imprensa\/\?l=en">/); assert.doesNotMatch(h, /<script/); assert.match(h, /<html lang="en"/); assert.ok(feitas['imprensa/index.html'].includes('data-aqui="en"')); });
test('o NeoCOP não é chamado de nossa IA em Perguntas nem na página oficial: ele fala por um modelo emprestado', async () => {
  for (const { sigla } of LINGUAS) { const o = (await import(`../porta/oficial.${sigla}.js`)).default.nunca.lista[3], d = (await import(`../porta/perguntas.${sigla}.js`)).default.itens.find(x => x.id === 'dados').comIA; assert.ok(o.includes('NeoCOP'), sigla); for (const t of [o, d]) assert.doesNotMatch(t, /nossa IA|\bour AI|nuestra IA|notre IA|unsere?r? KI|наш\S* ИИ|我们的AI|私たちのAI|हमारी AI|আমাদের এআই|ہماری اے آئی|ذكاؤنا|ذكائنا|AI kami|AI yetu/, sigla); }
});
