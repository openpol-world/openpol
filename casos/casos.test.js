// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Cases of Today: the count comes from the data, a closed lock has outside proof, and every case has an address
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { paginas, LINGUAS } from '../chamado/gerar.mjs'; import { TRANCAS, ESTADOS, conta, fechado } from './trancas.js'; import { ficha, entregue, OUTROS } from './pagina.js'; import { CASOS } from '../chamado/abrem.js';
const aqui = import.meta.dirname, le = f => JSON.parse(fs.readFileSync(path.join(aqui, f), 'utf8')), dados = le('casos.json'), casos = dados.cases, TEM = LINGUAS.filter(l => fs.existsSync(path.join(aqui, `text.${l.sigla}.json`))), feitas = await paginas(), X = {}, F = {};
for (const { sigla: s, lang } of TEM) { X[s] = { ...(await import(`./textos.${s}.js`)).default, lang }; F[s] = le(`text.${s}.json`); }
const LADOS = ['maker', 'victim', 'independent', 'party', 'official', 'press'], COMECOU = ['test', 'training', 'internal', 'research', 'use', 'unknown'], cru = h => h.replace(/&amp;/g, '&').replace(/&quot;/g, '"');

test('cada caso tem número em ordem, quem fez, quando, as três trancas e fontes com endereço seguro', () => {
  assert.equal(casos.length, CASOS, 'caso novo? Aumente CASOS em chamado/abrem.js'); assert.deepEqual(casos.map(c => c.id), casos.map((_, i) => String(i + 1).padStart(3, '0')));
  for (const c of casos) {
    assert.ok(c.makers.length, c.id); assert.ok(COMECOU.includes(c.began), c.id); assert.match(c.checked, /^\d{4}-\d\d-\d\d$/); assert.ok(c.when.length === 1 || c.when.length === 2 && c.when[0] < c.when[1], c.id); for (const q of c.when) { assert.match(q, /^\d{4}-\d\d(-\d\d)?$/); assert.ok(q <= c.checked, c.id); }
    assert.deepEqual(Object.keys(c.locks), TRANCAS, c.id); for (const t of TRANCAS) { assert.ok(ESTADOS.includes(c.locks[t].state), `${c.id} ${t}`); assert.ok(c.locks[t].sources.length, `${c.id} ${t}: sem fonte`); for (const k of c.locks[t].sources) assert.ok(c.sources[k], `${c.id} ${t}: fonte ${k}`); }
    assert.equal(new Set(c.sources.map(s => s.url)).size, c.sources.length, c.id); for (const s of c.sources) { assert.ok(s.name && LADOS.includes(s.side), `${c.id}: ${s.name}`); assert.equal(new URL(s.url).protocol, 'https:'); }
  }
});
test('nenhuma tranca fecha só com a palavra de quem fez a IA', () => { for (const c of casos) for (const t of TRANCAS) if (c.locks[t].state === 'closed') assert.ok(c.locks[t].sources.some(k => c.sources[k].side !== 'maker'), `${c.id} ${t}`); });
test('a conta do alto sai dos dados', () => {
  const tranca = s => ({ state: s }), caso = (...s) => ({ locks: Object.fromEntries(TRANCAS.map((t, i) => [t, tranca(s[i])])) }), F3 = caso('closed', 'closed', 'closed'), A = caso('closed', 'open', 'unknown');
  assert.equal(fechado(F3), true); assert.equal(fechado(A), false); assert.deepEqual(conta([F3, A, A]), { casos: 3, abertos: 2, fechados: 1, trancas: 9, fechadas: 5 });
  const n = conta(casos); for (const l of TEM) { const h = feitas[`${l.pasta}casos/index.html`]; assert.ok(h.includes(`<b>${n.abertos}</b>`), l.sigla); assert.ok(cru(h).includes(X[l.sigla].trancas(n.fechadas, n.trancas))); assert.equal(h.split('class="op-bloco cs-ficha"').length - 1, n.casos); }
});
test('quem busca lê o número dos dados, e "nenhum fechado" some no dia em que um fechar', () => {
  const n = conta(casos); for (const l of TEM) { const d = X[l.sigla].descricao, t = d(n.casos, !n.fechados), h = cru(feitas[`${l.pasta}casos/index.html`]); assert.ok(h.includes(`<meta name="description" content="${t}">`), l.sigla); assert.ok(t.includes(String(n.casos)), l.sigla); assert.ok(d(n.casos, false).length < d(n.casos, true).length, l.sigla); }
});
test('a porta aponta outros lugares que recebem relatos, com o endereço deles', () => { for (const l of TEM) { const h = feitas[`${l.pasta}entregue/index.html`]; for (const [nome, url] of Object.entries(OUTROS)) assert.ok(h.includes(`<a href="${url}" target="_blank" rel="noreferrer noopener">${nome}<`), `${l.sigla}: ${nome}`); } });
test('cada língua tem todas as fichas inteiras, sem travessão e sem palavra vazia', () => {
  for (const { sigla: s } of TEM) { assert.deepEqual(Object.keys(F[s]).sort(), casos.map(c => c.id)); for (const [id, f] of Object.entries(F[s])) { const m = F.pt[id]; assert.deepEqual(Object.keys(f).sort(), Object.keys(m).sort(), `${s} ${id}`); assert.deepEqual(Object.keys(f.locks), TRANCAS); assert.equal(f.story.length, m.story.length, `${s} ${id}`); assert.equal(f.clock.length, 2); for (const t of [f.name, f.hook, f.disputed ?? 'x', ...f.clock, ...f.story, ...Object.values(f.locks)]) { assert.ok(t.trim(), `${s} ${id}`); assert.doesNotMatch(t, /—/, `${s} ${id}`); } } }
  assert.equal(new Set(Object.values(F.pt).map(f => f.name)).size, casos.length, 'nome de guerra repetido');
});
test('cada caso tem endereço próprio, com o nome no título e o gancho para quem recebe o link', () => {
  for (const l of TEM) for (const c of casos) { const h = cru(feitas[`${l.pasta}casos/${c.id}/index.html`]), f = F[l.sigla][c.id]; assert.ok(h.includes(`<title>${f.name} · OpenPOL</title>`), c.id); assert.ok(h.includes(`property="og:description" content="${f.hook}"`), c.id); for (const p of [...f.story, ...Object.values(f.locks)]) assert.ok(h.includes(p), `${c.id}: ${p}`); for (const s of c.sources) assert.ok(h.includes(`href="${s.url}"`), s.url); }
});
test('a página diz quantos casos são da empresa que nos empresta a IA', () => { const n = casos.filter(c => c.makers.includes('Anthropic')).length; assert.ok(n > 0); for (const l of TEM) assert.ok(cru(feitas[`${l.pasta}casos/index.html`]).includes(X[l.sigla].anthropic(n)), l.sigla); });
test('autoria que a empresa não confirmou aparece como de quem pesquisou', () => { for (const c of casos.filter(c => c.attributed)) for (const l of TEM) assert.ok(cru(feitas[`${l.pasta}casos/${c.id}/index.html`]).includes(X[l.sigla].ficha.apontada(c.makers.join(', ')))); });
test('Casos de Amanhã: o aviso vem antes da história, uma vez só, e as fontes depois dela', async () => {
  for (const l of TEM) { const x = (await import(`./amanha.${l.sigla}.js`)).default, h = cru(feitas[`${l.pasta}amanha/index.html`]), corpo = h.slice(h.indexOf('<article')), onde = t => { const i = corpo.indexOf(t); assert.ok(i >= 0, `${l.sigla}: ${t}`); return i; }; assert.equal(corpo.split('class="cs-aviso"').length, 2); assert.ok(onde(x.aviso) < onde(x.um.nome)); const sem = corpo.replace(/<span class="cs-hora">([^<]*)<\/span>/g, '$1'), fim = onde(x.um.cenas.at(-1).p); let antes = 0; for (const { p } of x.um.cenas) { const i = sem.indexOf(p); assert.ok(i > antes, p); antes = i; } assert.ok(corpo.slice(0, fim).indexOf('https:') < 0, 'fonte só depois da história'); assert.ok(onde(x.duvida.pergunta) > fim); for (const [, p] of x.proximos.lista) onde(p); assert.equal(x.proximos.lista.length, 4); assert.doesNotMatch(JSON.stringify(x), /95|—/); for (const c of x.um.cenas) if (c.hora) { assert.ok(c.p.includes(c.hora), 'a hora grande é a da frase'); assert.equal(corpo.slice(0, fim).split(c.hora).length, 2, `${c.hora} aparece uma vez só`); } }
});
test('a porta: o formulário pede as cinco coisas, e a página só liga a ele quando o projeto está no ar', () => {
  const f = fs.readFileSync(path.join(aqui, '../.github/ISSUE_TEMPLATE/6-entregue-uma-ia.yml'), 'utf8'); assert.deepEqual([...f.matchAll(/^ {4}id: (\w+)/gm)].map(m => m[1]), ['qual', 'fez', 'repete', 'como', 'prova', 'avisado', 'regras']); assert.match(f, /We promise no deadline/); assert.match(f, /Do not attach the model or any program/); assert.equal((f.match(/required: true/g) ?? []).length, 8);
  const com = noProjeto => ({ liga: h => `../${h}`, dados, fichas: F.pt, noProjeto, arquivo: '../casos/casos.json' }), sem = entregue(X.pt, com(() => null)), no = entregue(X.pt, com(c => `https://exemplo.org/p${c}`)); assert.doesNotMatch(sem, /issues\/new/); assert.ok(sem.includes(X.pt.entregue.antes)); assert.ok(no.includes('https://exemplo.org/p/issues/new?template=6-entregue-uma-ia.yml')); assert.ok(ficha(X.pt, casos[0], com(c => `https://exemplo.org/p${c}`)).includes('2-algo-esta-errado.yml'));
  for (const s of Object.values(X)) assert.doesNotMatch(JSON.stringify(s), /primeir[oa]s? do mundo|somos os? (primeir|únic)|the first|the only/i);
});
test('todo momento e toda ficha têm desenho, e nada pisca: só a cidade apaga depressa, uma vez', async () => {
  const { NOITE, CASOS: DESENHOS, PORTA } = await import('./desenhos.js'), um = (await import('./amanha.pt.js')).default.um.cenas.map(c => c.cena), h = feitas['pt/amanha/index.html'], tem = [...h.matchAll(/cs-momento" data-cena="(\w+)"/g)].map(m => m[1]);
  assert.deepEqual(tem, ['capa', ...um, 'duvida', 'trocado']); assert.deepEqual(Object.keys(NOITE), tem); assert.deepEqual(Object.keys(DESENHOS).filter(n => n !== 'lista').sort(), casos.map(c => c.id)); assert.deepEqual(Object.keys(PORTA), ['solta', 'cercada']);
  assert.deepEqual(Object.entries(NOITE).filter(([, c]) => c.dur < 1.5).map(([n]) => n), ['apaga']); for (const l of TEM) assert.equal((await import(`./amanha.${l.sigla}.js`)).default.um.cenas.map(c => c.cena).join(), um.join());
});
test('a frase não espera: menos de um segundo em toda passagem, e um e meio no apagão', () => {
  const css = fs.readFileSync(path.join(aqui, 'casos.css'), 'utf8'), tempos = [...css.matchAll(/\.viva \.cs-momento(\[data-cena=\w+\])?\[data-aqui\] \{[^}]*transition: opacity ([\d.]+)s ([\d.]+)s/g)].map(m => [m[1] ?? 'todas', +m[2] + +m[3]]);
  assert.deepEqual(tempos.map(([n]) => n), ['todas', '[data-cena=apaga]']); assert.ok(tempos[0][1] < 1); assert.ok(tempos[1][1] <= 1.5);
});
