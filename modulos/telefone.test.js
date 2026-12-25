// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// In Arabic and Urdu, a loose phone number shows with its groups swapped. Here every text that goes out is read without the locked numbers: if a number that looks like a phone is left, it fails.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { MODULOS, PAISES, juntar, contatosDe, discavel } from './indice.js'; import { isolar } from './telefone.js'; import { PAPEIS } from './papeis.js'; import { IDIOMAS } from '../idiomas/lista.js';
const casa = path.join(import.meta.dirname, '..'), DA_DIREITA = IDIOMAS.filter(l => l.dir === 'rtl').map(l => l.sigla), LADO = { ABRE: '\u2066', FECHA: '\u2069' };
// On purpose, a different calculation from the one the program uses: it removes what is locked and looks for two groups of digits, or * and # before the number
const solto = t => { const resto = t.replace(/\u2066[^\u2069]*\u2069|\u200e[+*#(]*\d[\d ()*#\u00a0-]*/g, ' '); return resto.match(/\d[)]?[ \u00a0-]+[(]?\d{2,}|[*#]\d/)?.[0] ?? null; };
test('as línguas da direita para a esquerda são árabe e urdu', () => assert.deepEqual([...DA_DIREITA].sort(), ['ar', 'ur']));
test('todo telefone da lista sai preso, inteiro, e o toque continua ligando para o mesmo número', () => {
  let n = 0; for (const m of MODULOS) for (const p of m.portas ?? []) if (p.numero && /\D/.test(p.numero)) { n++; const x = isolar(p.numero, 'ar'); assert.equal(x, LADO.ABRE + p.numero + LADO.FECHA, `${m.id} ${p.id}`); assert.equal(isolar(x, 'ar'), x, 'duas vezes não estraga'); assert.equal(discavel(x), discavel(p.numero)); assert.equal(isolar(p.numero, 'pt'), p.numero); }
  assert.ok(n > 60, `${n} números com espaço, traço ou sinal`);
});
test('em árabe e urdu, nenhum contato de nenhum país tem telefone solto, em nenhuma frase', () => {
  const ids = Object.keys(PAPEIS); let vistos = 0;
  for (const l of DA_DIREITA) for (const m of [...PAISES.map(p => p.id), 'mundo']) for (const c of [...juntar(m, ids, l), ...contatosDe(m, l)]) for (const [k, v] of Object.entries(c)) { if (typeof v !== 'string' || ['link', 'fonte', 'conferido', 'chave', 'id'].includes(k)) continue; vistos++; assert.equal(solto(v), null, `${l} ${m} ${c.id} ${k}: ${v}`); }
  assert.ok(vistos > 5000); assert.equal(juntar('pl', ['crianca'], 'ar')[0].numero, '\u2066116 111\u2069'); assert.equal(juntar('uy', ['escuta'], 'ur')[0].numero, '\u2066*0767\u2069');
});
test('o que não é telefone fica como está', () => {
  for (const t of ['190', '112 أو 911', 'https://x.org/2026-24/123 4567', 'a@b-12-34567.example', '10.15', '12:00 2026', '123.456.789-00', 'OP-2026-0001', '2,5']) assert.equal(isolar(t, 'ar'), t, t); assert.equal(isolar(null, 'ar'), null);
  assert.equal(isolar('رقمي:0800 111 0550.', 'ar'), 'رقمي:\u20660800 111 0550\u2069.'); assert.equal(isolar('اتصل +55 61 99611-0100، أو *0767', 'ar'), 'اتصل \u2066+55 61 99611-0100\u2069، أو \u2066*0767\u2069');
});
test('com a página em árabe e em urdu, a tela, o copiar, o baixar, o e-mail e o compartilhar prendem o telefone', () => {
  const roda = lang => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', `
    const saiu = [], no = () => ({ dataset: {}, atrs: {}, filhos: [], setAttribute(k, v) { this.atrs[k] = v; }, addEventListener(k, f) { this[k] = f; }, append(...f) { this.filhos.push(...f); }, replaceChildren(...f) { this.filhos = f; }, remove() {}, focus() {}, click() {}, matches: () => false, classList: { toggle() {} } });
    globalThis.document = { documentElement: { lang: '${lang}', dir: 'rtl', dataset: {} }, createElement: no, createElementNS: no, body: no(), querySelectorAll: () => [] }; globalThis.sessionStorage = globalThis.localStorage = { getItem: () => 'pl', setItem() {} };
    Object.defineProperty(globalThis, 'navigator', { value: { language: '${lang}', languages: ['${lang}'], clipboard: { writeText: async t => { saiu.push(['copiar', t]); } }, share: async o => { saiu.push(['compartilhar', o.text]); } } });
    globalThis.Blob = class { constructor([t]) { saiu.push(['baixar', t]); } }; URL.createObjectURL = () => 'blob:x';
    const { h, copiar, baixar } = await import('./porta/tela.js'), { levar, compartilhar, correio } = await import('./porta/toque.js'), { vivo } = await import('./porta/cartoes.js'), { pagina } = await import('./ponte/pagina.js'), T = 'x 116 111 y';
    saiu.push(['h', h('p', T).filhos[0]], ['rótulo', h('p', { 'aria-label': T }).atrs['aria-label']], ['vivo', vivo(h('p'), () => T).filhos[0]], ['e-mail', decodeURIComponent(correio({ assunto: 'a', texto: T }))], ['ponte', pagina({ nome: 'N', contato: T, funciona: 'a' }).match(/<p>x[^<]*/)[0]]);
    await copiar(T, no(), 'ok'); levar(T); baixar('a.txt', T, 'text/plain;charset=utf-8'); compartilhar(T, 'b')?.click?.(); console.log(JSON.stringify(saiu)); process.exit(0);`], { cwd: casa, encoding: 'utf8' }));
  for (const lang of ['ar', 'ur']) { const saiu = roda(lang), quais = saiu.map(x => x[0]); for (const q of ['h', 'rótulo', 'vivo', 'e-mail', 'ponte', 'copiar', 'baixar', 'compartilhar']) assert.ok(quais.includes(q), `${lang}: ${q}`); for (const [q, t] of saiu) assert.ok(t.includes('\u2066116 111\u2069'), `${lang}, ${q}: ${JSON.stringify(t)}`); }
});
test('o telefone do botão e do cartão sai preso em toda língua, e o link leva só o número', () => {
  const roda = lang => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', `
    const no = tag => ({ tag, dataset: {}, atrs: {}, filhos: [], className: '', setAttribute(k, v) { this.atrs[k] = v; }, addEventListener() {}, append(...f) { this.filhos.push(...f); }, replaceChildren(...f) { this.filhos = f; }, classList: { toggle() {} } });
    let aqui = 'pl'; globalThis.document = { documentElement: { lang: '${lang}', dataset: {} }, createElement: no, createElementNS: (_, t) => no(t), body: no('body'), querySelectorAll: () => [] };
    const { discar, contatos } = await import('./porta/cartoes.js'), { mudar } = await import('./modulos/onde.js'), { PAISES } = await import('./modulos/indice.js'), { PAPEIS } = await import('./modulos/papeis.js'), saiu = [], anda = (e, f) => { f(e); (e.filhos ?? []).forEach(x => typeof x === 'object' && anda(x, f)); }, ids = Object.keys(PAPEIS);
    for (const p of PAISES) { mudar(p.id); for (const e of [discar(Object.fromEntries(ids.map(i => [i, 'x']))), contatos(ids)]) anda(e, x => { if (x.atrs.href?.startsWith('tel:')) saiu.push([p.id, x.atrs.href, x.filhos[0].tag, x.filhos[0].atrs?.dir, x.filhos[0].filhos?.[0]]); }); }
    console.log(JSON.stringify(saiu)); process.exit(0);`], { cwd: casa, encoding: 'utf8', maxBuffer: 1e8 }));
  for (const lang of ['en', 'pt-BR', 'ar']) { const l = roda(lang); assert.ok(l.length > 500, `${lang}: ${l.length}`); for (const [pais, href, tag, dir, texto] of l) { assert.deepEqual([tag, dir], ['bdi', 'ltr'], `${lang} ${pais} ${href}`); assert.match(href, /^tel:(?:[+*\d]|%23)+$/, `${lang} ${pais}: marca dentro do link`); assert.equal(href, `tel:${discavel(texto)}`); } }
  assert.match(fs.readFileSync(path.join(casa, 'porta/caminho.js'), 'utf8'), /h\('b', telefone\(h, c\.numero\)\)/); for (const f of ['porta/cartoes.js', 'porta/caminho.js', 'conversar/app.js', 'ponte/app.js']) assert.doesNotMatch(fs.readFileSync(path.join(casa, f), 'utf8'), /(\}|'b'), c\.numero\b(?! \?)/, f);
});
test('nos textos escritos em árabe e urdu, e nas páginas prontas, nenhum telefone fica solto', async () => {
  for (const l of DA_DIREITA) { const { FRASES } = await import(`../idiomas/frases.${l}.js`); for (const [k, v] of Object.entries(FRASES)) if (/(ligue|número|telefone|whatsapp|call)/i.test(k)) assert.equal(solto(v), null, `${l}: ${v}`); }
});
test('só um arquivo escreve telefone: nenhuma tela pega o número cru nem copia por fora', () => {
  const arquivos = ['porta', 'ponte', 'conversar', 'chamado'].flatMap(p => fs.readdirSync(path.join(casa, p)).filter(f => /^[\w-]+\.m?js$/.test(f)).map(f => `${p}/${f}`));
  for (const f of arquivos) { const s = fs.readFileSync(path.join(casa, f), 'utf8'); if (f !== 'porta/cartoes.js') assert.doesNotMatch(s, /(portaDe|chegar)\([^)]*\)\??\.numero/, f); if (/^(porta|ponte|conversar)\//.test(f) && !['porta/tela.js', 'porta/toque.js'].includes(f)) assert.doesNotMatch(s, /clipboard\b|navigator\.share\(/, f); }
  assert.match(fs.readFileSync(path.join(casa, 'porta/cartoes.js'), 'utf8'), /export const numeros = texto => isolar\(/);
});
