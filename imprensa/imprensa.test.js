// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The press: what the page says is what the house does, and a journalist finds everything in one tap
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { paginas, LINGUAS } from '../chamado/gerar.mjs'; import { imprensa, PARTES, KIT, linguaDoKit } from './pagina.js'; import { CORREIO, PUBLICACAO } from '../chamado/publicacao.js'; import { MARCO } from '../conselho/marco.js'; import { PORTAS } from '../chamado/portas.js';
const raiz = path.join(import.meta.dirname, '..'), feitas = await paginas(), X = {}, E = {};
// The languages that already have the page. A language comes in with both files, the page and the interview, or it does not come in
const TEM = LINGUAS.filter(l => fs.existsSync(path.join(import.meta.dirname, `textos.${l.sigla}.js`))), PRONTAS = TEM.map(l => l.sigla), pasta = s => LINGUAS.find(l => l.sigla === s).pasta;
for (const { sigla: s, lang } of TEM) { X[s] = { ...(await import(`./textos.${s}.js`)).default, lang }; E[s] = (await import(`./entrevista.${s}.js`)).default; }
// The languages that already tell why OpenPOL was born, in the sentence, the paragraph and the press release. The others join here when they are translated, and the two forms become one
const NOVA = ['pt', 'en'], velha = PRONTAS.find(s => !NOVA.includes(s));
const limpa = h => h.replace(/&amp;/g, '&').replace(/&quot;/g, '"'), monta = (s, mais = {}) => limpa(imprensa(X[s], { liga: h => `../${h}`, arquivo: f => `../imprensa/kit/${f}`, tamanho: () => 1500, publicacao: { casa: 'https://github.com/exemplo/projeto', site: 'https://exemplo.github.io/projeto/', videos: true }, noProjeto: c => `https://github.com/exemplo/projeto${c}`, correio: CORREIO, ...mais }));

test('cada frase para citar está na entrevista, palavra por palavra, e a do comunicado também', () => {
  for (const s of PRONTAS) { const tudo = E[s].itens.flatMap(([, r]) => r).join('\n'); assert.equal(E[s].itens.length, 14); assert.equal(X[s].frases.lista.length, 4); for (const f of X[s].frases.lista) assert.ok(tudo.includes(f), `${s}: ${f}`); if (!NOVA.includes(s)) { assert.ok(X[s].comunicado.texto.some(p => X[s].frases.lista.some(f => p.includes(f.replace(/[.。।۔]$/, '')))), `${s}: o comunicado cita a entrevista`); continue; }
    const ditas = X[s].comunicado.texto.flatMap(p => [...p.matchAll(/“([^”]+)”/g)].map(m => m[1].replace(/[.,]$/, ''))), baixo = tudo.toLowerCase(); assert.ok(ditas.length, `${s}: o comunicado cita a entrevista`); for (const d of ditas) assert.ok(baixo.includes(d.toLowerCase()), `${s}: não está na entrevista: ${d}`); }
});
test('doação e voto: a página diz os dois limites, e as regras da casa também', () => {
  const regras = fs.readFileSync(path.join(raiz, 'GOVERNANCE.md'), 'utf8'); for (const r of ['Votes from gifts never go above a third', 'For the first Council, only those with 12 hours of accepted work vote.']) assert.ok(regras.includes(r), r);
  // A new language writes its own sentence about the two limits here
  const DIZ = {
    pt: /um voto\. Os votos por doação nunca passam de um terço, e não contam na escolha da primeira cúpula\./, en: /one vote\. Votes from gifts never go above a third, and they do not count when the first Council is chosen\./,
    es: /un voto\. Los votos por donación nunca pasan de un tercio, y no cuentan en la elección del primer Consejo\./, fr: /un vote\. Les votes obtenus par des dons ne dépassent jamais un tiers, et ils ne comptent pas dans le choix du premier Conseil\./, de: /eine Stimme\. Stimmen durch Spenden machen nie mehr als ein Drittel aus, und bei der Wahl des ersten Rats zählen sie nicht\./,
    ar: /صوتا واحدا\. والأصوات الآتية من التبرعات لا تتجاوز أبدا ثلث الأصوات، ولا تُحسب في اختيار أول مجلس\./, zh: /一票。靠捐款得到的票，永远不超过总票数的三分之一，选第一届议事会时也不计入。/,
    hi: /एक वोट। दान से मिले वोट कभी एक तिहाई से ज़्यादा नहीं होते, और पहली काउंसिल के चुनाव में गिने नहीं जाते।/, bn: /একটা ভোট। দান থেকে পাওয়া ভোট কখনো মোট ভোটের তিন ভাগের এক ভাগের বেশি হয় না, আর প্রথম বোর্ড বেছে নেওয়ার সময় তা গোনা হয় না।/,
    ja: /1票です。寄付による票が全体の3分の1を超えることは決してなく、最初の評議会を選ぶときには数に入りません。/, ur: /ایک ووٹ۔ عطیے سے ملنے والے ووٹ کبھی ایک تہائی سے زیادہ نہیں ہوتے، اور پہلی کونسل کے چناؤ میں نہیں گنے جاتے۔/,
    ru: /один голос\. Голосов, полученных через пожертвования, никогда не бывает больше трети, и при выборе первого Совета они не считаются\./, id: /satu suara\. Suara yang didapat lewat donasi tidak pernah lebih dari sepertiga, dan tidak dihitung dalam pemilihan Pengurus pertama\./,
    sw: /kura moja\. Kura zinazotokana na michango ya pesa hazizidi kamwe theluthi moja, na hazihesabiwi katika kuchagua Baraza la kwanza\./
  };
  for (const s of PRONTAS) { assert.ok(DIZ[s], `${s}: falta a frase dos limites`); assert.match(X[s].fatos.lista[6][1], DIZ[s]); }
});
test('o caso do adolescente leva a mesma fonte do manifesto, e diz que o relato é da família', async () => {
  for (const s of PRONTAS) { const m = (await import(`../chamado/manifesto.${s}.js`)).default, u = 'https://www.npr.org/transcripts/nx-s1-5400696', f = E[s].outrasFontes.find(x => x[0] === u); assert.ok(JSON.stringify(m).includes(u), s); assert.ok(JSON.stringify(m).includes(f[2].replace(/[.。।۔]$/, '').replace(/^\S+ /, '')), `${s}: a frase é a do manifesto`); const h = limpa(feitas[`${pasta(s)}imprensa/entrevista/index.html`]); for (const [url, t, nota] of E[s].outrasFontes) { assert.ok(h.includes(`href="${url}"`) && h.includes(t), t); if (nota) assert.ok(h.includes(nota)); } }
});
test('cada língua tem a página e a entrevista inteiras, na mesma ordem, e nenhuma tem travessão', () => {
  assert.deepEqual(PRONTAS, LINGUAS.map(l => l.sigla).filter(s => fs.existsSync(path.join(import.meta.dirname, `entrevista.${s}.js`))), 'os dois arquivos andam juntos');
  const forma = v => Array.isArray(v) ? v.map(forma) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, d]) => [k, forma(d)])) : /^(https?:|[\w#/-]*\/[\w#/-]*$)/.test(v) ? v : 'texto', folhas = (v, p = '') => typeof v === 'string' ? [[p, v]] : Object.entries(v).flatMap(([k, d]) => folhas(d, `${p}.${k}`));
  for (const s of PRONTAS) { const { lang, ...x } = X[s], { lang: _, ...en } = X.en; const { lang: __, ...par } = X[NOVA.includes(s) ? 'en' : velha]; assert.deepEqual(forma(x), forma(par), `${s}: a página`); assert.deepEqual(forma(E[s]), forma(E[NOVA.includes(s) ? 'en' : velha]), `${s}: a entrevista`); for (const [p, v] of [...folhas(x), ...folhas(E[s])]) { assert.ok(v.trim(), `${s}${p}: vazio`); assert.doesNotMatch(v, /—/, `${s}${p}`); } }
});
test('o kit é em português ou em inglês, e as outras línguas mostram o inglês e dizem isso', () => {
  for (const s of PRONTAS) { const k = linguaDoKit(X[s].lang); assert.equal(k, s === 'pt' ? 'pt' : 'en'); if (['pt', 'en'].includes(s)) continue; const ingles = new Intl.DisplayNames([X[s].lang], { type: 'language' }).of('en').slice(0, /^(zh|ja)/.test(X[s].lang) ? 1 : 4).toLowerCase(); for (const t of [x => x.kit.p, x => x.kit.permissao, x => x.kit.textos.comunicado, x => x.kit.textos.entrevista, x => x.historias.lista[0].liga]) assert.ok(t(X[s]).toLowerCase().includes(ingles), `${s}: diz que está em inglês: ${t(X[s])}`); }
});
test('na aba da Imprensa não há selo de demonstração quando a página existe: ela é de verdade', () => { assert.match(fs.readFileSync(path.join(raiz, 'chamado/casa.js'), 'utf8'), /!\(f\.id === 'imprensa' && temImprensa\) && el\('span\.op-etiqueta', \{ 'data-tom': 'exemplo' \}, t\.selo\)/); });
test('os números da imprensa são os da casa', () => {
  const nums = t => t.match(/\d+/g).map(Number), comparacao = fs.readFileSync(path.join(raiz, 'emergency-numbers/phones.md'), 'utf8'), [lib, droid] = [/\[libphonenumber\][^|]*\| \*\*(\d+)\*\*/, /\[Android[^|]*\| \*\*(\d+)\*\*/].map(r => comparacao.match(r)[1]);
  for (const s of PRONTAS) {
    for (const [p, quer] of [[X[s].fatos.lista[5][1], [MARCO.pessoas, MARCO.paises, 12, MARCO.dias]], [X[s].comunicado.texto[NOVA.includes(s) ? 5 : 3], [MARCO.pessoas, MARCO.paises, 12]]]) assert.deepEqual(quer.filter(n => !nums(p).includes(n)), [], `${s}: ${p}`);
    for (const t of [X[s].historias.lista[0].p, ...(NOVA.includes(s) ? [] : [X[s].comunicado.texto[2]])]) { const [i, j] = [t.indexOf(lib), t.search(new RegExp(`(?<!\\d)${droid}(?!\\d)`))]; assert.ok(i >= 0 && j > i && t.includes('libphonenumber') && t.includes('Android'), `${s}: a comparação dos telefones mudou`); }
  }
});
test('cada fato do comunicado novo tem a fonte à vista, a mesma nas línguas que já o contam, e ele diz uma vez que a IA ainda não atende', () => {
  const DIZ = { pt: /ainda não atende casos/, en: /does not take cases yet/ };
  for (const s of NOVA) { const c = X[s].comunicado, h = monta(s); assert.deepEqual(c.fontes.lista.map(([u]) => u), X[NOVA[0]].comunicado.fontes.lista.map(([u]) => u), s); assert.ok(c.fontes.lista.length >= 5); for (const [u, n] of c.fontes.lista) { assert.match(u, /^https:\/\//); assert.ok(h.includes(`<a href="${u}">${n}</a>`), n); } assert.equal(c.texto.filter(p => DIZ[s].test(p)).length, 1, `${s}: diz uma vez`); }
  for (const s of PRONTAS.filter(s => !NOVA.includes(s))) assert.equal(X[s].comunicado.fontes, undefined, s);
});
test('o contato, o kit e o índice estão no alto, e cada botão de copiar tem o que copiar', () => {
  for (const s of PRONTAS) {
    const h = monta(s), alto = h.slice(0, h.indexOf('im-corpo')); assert.ok(alto.includes(`href="mailto:${CORREIO}?subject=`)); assert.ok(alto.includes(`kit/${KIT.tudo}" download`)); assert.ok(alto.includes('href="#real"'));
    for (const id of PARTES) { assert.ok(h.includes(`<li><a href="#${id}">`), id); assert.ok(h.includes(`<section id="${id}"`), id); }
    const alvos = [...h.matchAll(/data-copia="([^"]+)"/g)].map(m => m[1]); assert.equal(alvos.length, 1 + 2 + 4 + 1); for (const id of alvos) assert.equal(h.split(` id="${id}"`).length, 2, id); assert.equal(h.split('data-copia=').length, h.split(' hidden>').length, 'sem programa, o botão de copiar não aparece');
    for (const u of ['https://exemplo.github.io/projeto/', 'https://github.com/exemplo/projeto', 'https://github.com/exemplo/projeto/blob/main/emergency-numbers/phones.md', `https://github.com/exemplo/projeto/blob/main/LICENSES.md#${linguaDoKit(X[s].lang) === 'pt' ? 'para-a-imprensa' : 'for-the-press'}`, '../casa/#imprensa']) assert.ok(h.includes(`href="${u}"`), u);
  }
});
test('o kit só mostra arquivo que existe, e antes da publicação nenhum endereço é inventado', () => {
  for (const s of PRONTAS) {
    const sem = monta(s, { tamanho: () => null, publicacao: { casa: '', site: '' }, noProjeto: () => null }); assert.doesNotMatch(sem.replace(/<ul class="im-fontes">[^]*?<\/ul>/, ''), /imprensa\/kit|id="kit"|href="#kit"|https?:/); // the sources of the facts are from outside, and existed before us
    const tela = `tela-plano-${linguaDoKit(X[s].lang)}.png`, so = monta(s, { tamanho: f => f === tela ? 2_300_000 : null }); assert.deepEqual([...so.matchAll(/kit\/([^"]+)" download/g)].map(m => m[1]), [tela]); assert.match(so, /PNG, \S+ MB/); assert.ok(so.includes('href="#kit"'));
  }
  // Whatever the page links to on the real site has to be in the folder
  for (const [f, h] of Object.entries(feitas).filter(([f]) => f.includes('imprensa/index.html'))) for (const [, u] of h.matchAll(/(?:href|src)="([^"]*imprensa\/kit\/[^"]+)"/g)) assert.ok(fs.existsSync(path.join(raiz, path.posix.join(path.posix.dirname(f), u).replace(/^(\w\w\/)?imprensa/, 'imprensa'))) || fs.existsSync(path.join(raiz, path.posix.normalize(path.posix.join(path.posix.dirname(f), u)))), `${f}: ${u}`);
});
test('a página mostra o kit inteiro da sua língua, com os mesmos nomes de quem o monta', async () => {
  const { IMAGENS, NOMES, ZIP } = await import('./kit/montar.mjs'); assert.equal(KIT.tudo, ZIP);
  for (const s of PRONTAS) { const k = linguaDoKit(X[s].lang), h = feitas[`${pasta(s)}imprensa/index.html`], tem = new Set([...h.matchAll(/imprensa\/kit\/([^"]+)" download/g)].map(m => m[1])); assert.deepEqual([...tem].sort(), [ZIP, NOMES[k].comunicado, NOMES[k].entrevista, ...IMAGENS.filter(f => !/-(pt|en)\.png$/.test(f) || f.endsWith(`-${k}.png`))].sort(), s); for (const id of Object.keys(KIT.imagens)) assert.ok(X[s].kit.imagens[id], `${s}: ${id}`); assert.doesNotMatch(h, /undefined/); }
});
test('a ligação está no rodapé de toda página, no menu, em Contatos e em Perguntas, nas 14 línguas', () => {
  for (const l of LINGUAS) {
    const nome = PORTAS[l.sigla].portas.find(p => p.id === 'entender').linhas.find(([h]) => h === 'imprensa/')?.[1]; assert.ok(nome, l.sigla); const link = h => h.includes(`imprensa/"`) && h.includes(`>${nome}</a>`);
    for (const p of ['', 'para/', 'plano/', 'doar/', 'casa/', 'contatos/', 'perguntas/', 'oficial/', 'manifesto/', 'privacidade/', 'imprensa/', 'imprensa/entrevista/']) { const h = feitas[`${l.pasta}${p}index.html`]; assert.ok(link(h.match(/<footer class="op-rodape[^]*?<\/footer>/)[0]), `${l.sigla} ${p}: rodapé`); assert.ok(link(h.match(/<nav id="menu"[^]*?<\/nav>/)[0]), `${l.sigla} ${p}: menu`); }
    assert.ok(link(feitas[`${l.pasta}contatos/index.html`].match(/<p class="op-bloco ch-correio"[^]*?<\/p>/)[0]), `${l.sigla}: Contatos`);
    const p = feitas[`${l.pasta}perguntas/index.html`].match(/<section class="op-bloco" id="jornalista"[^]*?<\/section>/)[0]; assert.ok(p.includes(`mailto:${CORREIO}`) && /href="[^"]*imprensa\/"/.test(p), `${l.sigla}: Perguntas`); assert.doesNotMatch(p, /GitHub|\{email\}/);
    const h = feitas[`${l.pasta}imprensa/index.html`]; if (PRONTAS.includes(l.sigla)) { for (const f of ['imprensa/', 'imprensa/entrevista/']) assert.ok(feitas[`${l.pasta}${f}index.html`].includes(`<html lang="${l.lang}" dir="${l.dir}"`), l.sigla); assert.doesNotMatch(h, /<main id="tela" class="op-pagina" lang=/, `${l.sigla}: a página já fala a língua`); assert.ok(!h.includes(`<p class="op-nota" lang="${l.lang}"`), `${l.sigla}: não diz mais que está em inglês`); } else { assert.match(h, /<main id="tela" class="op-pagina" lang="en" dir="ltr">/, l.sigla); assert.ok(h.includes(`<p class="op-nota" lang="${l.lang}" dir="${l.dir}">${nome}</p>`), `${l.sigla}: a página diz que está em inglês`); }
  }
});
test('press/ leva à página em inglês, sem programa', () => { const h = feitas['press/index.html']; assert.match(h, /http-equiv="refresh" content="0; url=\.\.\/imprensa\/\?l=en"/); assert.match(h, /<a href="\.\.\/imprensa\/\?l=en">/); assert.doesNotMatch(h, /<script/); assert.match(h, /<html lang="en"/); assert.ok(feitas['imprensa/index.html'].includes('data-aqui="en"')); });
test('o NeoCOP não é chamado de nossa IA em Perguntas nem na página oficial: ele fala por um modelo emprestado', async () => {
  for (const { sigla } of LINGUAS) { const o = (await import(`../porta/oficial.${sigla}.js`)).default.nunca.lista[3], d = (await import(`../porta/perguntas.${sigla}.js`)).default.itens.find(x => x.id === 'dados').comIA; assert.ok(o.includes('NeoCOP'), sigla); for (const t of [o, d]) assert.doesNotMatch(t, /nossa IA|\bour AI|nuestra IA|notre IA|unsere?r? KI|наш\S* ИИ|我们的AI|私たちのAI|हमारी AI|আমাদের এআই|ہماری اے آئی|ذكاؤنا|ذكائنا|AI kami|AI yetu/, sigla); }
});
