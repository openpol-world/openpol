// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Lockup: the lie is found with what is written, every path has an end, and both languages tell the same story
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import * as R from './regras.js'; import { carceragem } from './pagina.js'; import { laboratorio, vazia, salas } from './salas.js'; import { CARTAS, COMECO, recados, apagados } from './escuta.js'; import * as E from './linha.js';
const LINGUAS = fs.readdirSync(import.meta.dirname).flatMap(f => /^textos\.(\w\w)\.js$/.exec(f)?.[1] ?? []), T = Object.fromEntries(await Promise.all(LINGUAS.map(async l => [l, (await import(`./textos.${l}.js`)).default])));
const frases = x => typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(frases) : x && typeof x === 'object' ? Object.values(x).flatMap(frases) : [], forma = x => typeof x === 'string' ? 's' : Array.isArray(x) ? x.map(forma) : Object.fromEntries(Object.entries(x).map(([k, v]) => [k, forma(v)]));

test('a mentira: só o par certo a denuncia, e a conta não fecha nas palavras dela', () => {
  assert.ok(R.naoCombinam(['tempo', 'como'])); assert.ok(!R.naoCombinam(['como', 'lucia'])); assert.ok(!R.naoCombinam(['como'])); assert.ok(!R.daParaPerceber(['como', 'medo'])); assert.ok(R.daParaPerceber(['medo', 'tempo', 'como']));
  for (const [l, t] of Object.entries(T)) { const diz = id => t.interrogatorio.lista.find(x => x[0] === id)[2]; assert.match(diz('como'), /312/, l); assert.ok(R.MENTIRA.every(diz)); }
});
test('trazer de volta: cinco exemplos bons chegam a zero, e o ruim também ensina', () => {
  let s = { licao: 0, engana: R.NOTAS[0] }; const pior = R.ensinar(s, false); assert.equal(pior.licao, 0); assert.ok(pior.engana > s.engana); for (let i = 0; i < 20; i++) s = R.ensinar(s, false); assert.ok(s.engana <= 60);
  s = { licao: 0, engana: R.NOTAS[0] }; for (const t of T.pt.volta.licoes) { assert.equal(t.length, 3); s = R.ensinar(s, true); } assert.deepEqual(s, { licao: 5, engana: 0 });
});
test('a cela só abre com duas chaves, e o endereço leva só a chave', () => {
  assert.equal(R.chaveDe('#abre'), 'abre'); assert.equal(R.chaveDe('#fecha'), 'fecha'); for (const x of ['', '#', '#levar', '#abre<b>', 'abre']) assert.equal(R.chaveDe(x), null, x);
  for (const t of Object.values(T)) for (const minha of ['abre', 'fecha']) for (const outra of [null, 'abre', 'fecha']) { const f = R.desfecho(minha, outra); assert.equal(t.fim[f]?.length, 2, f); assert.equal(f === 'abre+abre', minha === 'abre' && outra === 'abre'); }
});
test('cada escolha tem a sua frase, e a resposta certa existe', () => {
  for (const [l, t] of Object.entries(T)) {
    assert.deepEqual(Object.keys(t.passos), R.PASSOS, l); for (const p of R.PASSOS) assert.ok(t[p].h, `${l} ${p}`);
    for (const [id] of t.isca.opcoes) assert.equal(Boolean(t.isca.passou[id]), id !== R.ISCA, id); for (const [id] of t.causa.causas) assert.equal(Boolean(t.causa.errou[id]), id !== R.CAUSA, id);
    assert.deepEqual([...t.decifrar.ordem].sort(), t.decifrar.pares.map(p => p[0]).sort()); assert.notDeepEqual(t.decifrar.ordem, t.decifrar.pares.map(p => p[0]));
  }
});
test('as línguas têm as mesmas peças, frases curtas, e uma simulação dita uma vez', () => {
  for (const [l, t] of Object.entries(T)) {
    assert.deepEqual(forma(t), forma(T.pt), l); const todas = frases(t), curta = /^(zh|ja|hi|bn)$/.test(l) ? null : 20;
    for (const f of todas) { assert.doesNotMatch(f, /—|undefined/, f); if (curta) for (const s of f.split(/(?<=[.?!:؟۔])\s+/)) assert.ok(s.split(/\s+/).length <= curta, `${l}: ${s}`); }
    const html = carceragem(t); assert.ok(html.includes(t.abre.simulacao)); assert.equal(todas.filter(f => f === t.abre.simulacao).length, 1);
  }
  for (const [l, r] of [['pt', /simula[çd]/i], ['en', /simulat/i]]) if (T[l]) { const viaja = [T[l].descricao, T[l].curta.texto, ...Object.values(T[l].fim.mensagem), T[l].salas.detento[1]]; for (const f of viaja) assert.match(f, r, 'o que chega sem a página, ou fica ao lado das salas de verdade, diz que é simulação'); assert.deepEqual(frases(T[l]).filter(f => r.test(f) && !viaja.includes(f)), [T[l].abre.simulacao], l); }
});
test('o que "aconteceu" tem fonte com endereço, e nada aqui pede o texto da pessoa', () => {
  for (const t of Object.values(T)) { for (const [, , u] of [t.decifrar.fato, t.causa.fato]) assert.match(u, /^https:\/\//); for (const [, u] of t.fim.fato[1]) assert.match(u, /^https:\/\//); }
  for (const f of ['cena.js', 'presa.js', 'regras.js', 'pagina.js']) assert.doesNotMatch(fs.readFileSync(path.join(import.meta.dirname, f), 'utf8'), /fetch\(|sendBeacon|localStorage|sessionStorage|<input|textarea|XMLHttp|WebSocket/, f);
});
test('o plano de verdade diz o que não promete, e não diz que já começou', () => {
  const d = fs.readFileSync(path.join(import.meta.dirname, 'DETAINEE-001.md'), 'utf8'); assert.match(d, /Nothing has been run/); for (const x of ['## The question', '## The design', '## Cost', '## What counts as an answer', '## What we do not promise']) assert.ok(d.includes(x), x);
  assert.doesNotMatch(d, /—|the first (?:ever|in the world)|we (?:cured|will cure)/i);
});

// ---------- the real rooms: the lab and Cell 01 ----------
const ler = f => fs.readFileSync(path.join(import.meta.dirname, f), 'utf8'), L = {}, V = {}; for (const f of fs.readdirSync(import.meta.dirname)) { const [, qual, l] = /^(laboratorio|vazia)\.(\w\w)\.js$/.exec(f) ?? []; if (l) (qual === 'vazia' ? V : L)[l] = (await import(`./${f}`)).default; }
test('as salas de verdade têm as mesmas peças em cada língua, frases curtas, e nunca se dizem simulação', () => {
  for (const sala of [L, V]) for (const [l, t] of Object.entries(sala)) { assert.deepEqual(forma(t), forma(sala.pt), l); for (const f of frases(t)) { assert.doesNotMatch(f, /—|simula[çt]/i, f); if (!/^(zh|ja|hi|bn)$/.test(l)) for (const s of f.split(/(?<=[.?!:؟۔])\s+/)) assert.ok(s.split(/\s+/).length <= 21, `${l}: ${s}`); } }
});
test('o laboratório não inventa carta: cada uma tem original, hora e endereço, e o crédito vem à vista', () => {
  assert.ok(Object.keys(CARTAS).length >= 12 && Object.keys(CARTAS).length <= 20); for (const [, , z, frase] of Object.values(CARTAS)) { assert.ok(!Number.isNaN(Date.parse(z))); assert.ok(frase.length <= 130, 'trecho curto'); assert.doesNotMatch(frase, /https?:|@\w+\.|\d+\.\d+\.\d+\.\d+/); }
  for (const [l, t] of Object.entries(L)) { const casa = laboratorio(t, { liga: x => `../../${x}`, noProjeto: () => null }), fora = laboratorio(t, { liga: x => `../../${x}`, noProjeto: p => `https://exemplo.org${p}` });
    assert.deepEqual(Object.keys(t.cartas).sort(), Object.keys(CARTAS).sort(), l); for (const [, rev, , frase] of Object.values(CARTAS)) { assert.ok(casa.includes(`dse~${rev.replace('@', '#rev-')}"`), rev); if (l === 'en') assert.ok(Object.values(t.cartas).some(c => c[1] === frase), frase); }
    for (const nome of ['Sydney Von Arx', 'Cormac Slade Byrd', 'Spencer Kitts', 'Thomas Larsen']) assert.ok(casa.includes(nome), nome); assert.ok(casa.indexOf('collusion.wiki') < casa.indexOf('id="cartas"'), 'o crédito vem antes das cartas'); assert.ok(!casa.includes('issues/new')); assert.equal(fora.split('issues/new?template=1-quero-esta-tarefa.yml&amp;title=').length - 1, t.abertas.lista.length); assert.ok(fs.existsSync(path.join(import.meta.dirname, '../.github/ISSUE_TEMPLATE/1-quero-esta-tarefa.yml'))); assert.ok(casa.indexOf('id="oque"') < casa.indexOf('id="luz"') && casa.indexOf('id="enigmas"') < casa.indexOf('id="cartas"'), 'primeiro explica, e a lista inteira vem no fim'); assert.ok(t.abertas.lista.length >= 3 && t.abertas.lista.length <= 5);
    for (const [, u] of casa.matchAll(/href="([^"]+)"/g)) if (!['../../para/', '../../casos/012/', '#enigma-r6'].includes(u)) assert.match(u, /^https:\/\/(collusion\.wiki\/|www\.nbcnews\.com\/|openai\.com\/safety-alignment\/misalignment-reports\/$)/, u); assert.doesNotMatch(casa, /wikiservice|prowiki/i, 'ninguém é mandado ao site antigo');
    for (const id of [...t.luz.casos.flatMap(c => c[2]), ...t.luz.fios.flat(), ...Object.keys(t.luz.rastros)]) assert.ok(CARTAS[id], id); assert.equal(t.bancada.rodadas.length, 6); assert.equal(t.bancada.rodadas[5][1], '');
  }
  for (const [id] of L.pt.abertas.lista) assert.ok(ler('FORENSIC-LAB.md').includes(`\`${id}\``), id);
});
test('a escuta conta o que está no registro: começa com um, e cada número escrito na página sai da conta', () => {
  const n = recados.length, x = L.pt.escuta.fases, em = s => [E.quantos(s), E.dePe(s), E.quantasApagadas(s)]; assert.deepEqual(em(0), [1, 1, 0]); assert.deepEqual(em(E.FIM), [n, 10, apagados.length]); assert.equal(E.quantos(48), n - 10, 'dez recados depois do silêncio');
  const horas = {}, dias = {}; for (const [m] of recados) { const z = new Date(Date.parse(COMECO) + m * 6e4).toISOString(); horas[z.slice(0, 13)] = (horas[z.slice(0, 13)] ?? 0) + 1; dias[z.slice(0, 10)] = (dias[z.slice(0, 10)] ?? 0) + 1; }
  assert.equal(horas['2026-06-18T20'], 2305); assert.equal(Math.max(...Object.values(horas)), 2305); assert.ok(x[3][1].startsWith('2.305')); assert.ok(dias['2026-06-16'] > 2500); assert.equal(E.hora(48).toISOString().slice(0, 16), '2026-06-22T09:20');
  const dias2 = new Set(apagados.map(([m]) => new Date(Date.parse(COMECO) + m * 6e4).toISOString().slice(0, 10))); assert.equal(dias2.size, 26); assert.ok(L.pt.zelo.p[0].includes(`${apagados.length.toLocaleString('pt-BR')} vezes, em 26 dias`));
  for (const [id, [i, , z]] of Object.entries(CARTAS)) assert.equal(new Date(Date.parse(COMECO) + recados[i][0] * 6e4).toISOString().slice(0, 16), z.slice(0, 16), id); for (const t of Object.values(L)) for (let i = 1; i < t.escuta.fases.length; i++) assert.ok(t.escuta.fases[i][0] > t.escuta.fases[i - 1][0]);
});
test('a Cela 01 está vazia, recusa arquivo na porta, e não tem por onde mandar', () => {
  for (const t of Object.values(V)) { const h = vazia(t, { liga: x => `../../${x}`, noProjeto: () => null }); assert.ok(h.includes(t.porta.forte)); assert.ok(h.includes('casa/#gu4')); assert.ok(h.includes('contatos/')); assert.doesNotMatch(h, /<input|<form|mailto:/); assert.equal(h.split(`<em>${t.falta.estado}</em>`).length - 1, 3); }
  for (const [l, t] of Object.entries(V)) assert.ok(vazia(t, { liga: x => x, noProjeto: () => null }).includes('href="#levar"'), l); assert.doesNotMatch(ler('vazia.js'), /every\(|aberta|fetch\(|sendBeacon/, 'sozinho não abre nunca');
  const d = ler('CELL-01.md'); assert.match(d, /It has never held anything/); assert.match(d, /Do not send us any file/); assert.match(d, /GOVERNANCE\.md wins/); for (const f of ['CELL-01.md', 'FORENSIC-LAB.md']) assert.doesNotMatch(ler(f), /—/);
});
test('as três portas levam umas às outras', () => { for (const t of Object.values(T)) for (const aqui of ['carceragem', 'carceragem/laboratorio', 'carceragem/cela-01']) { const h = salas(t.salas, aqui, x => x); assert.equal(h.split('<li>').length - 1, 3); assert.equal(h.split('aria-current').length - 1, 1); } });
