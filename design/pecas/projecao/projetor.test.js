// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { CARTOES, CENAS, acabou, medidaDoClipe } from './projetor.js'; import { CENAS as LISTA } from '../../../atendente/neocop.js'; import { IDIOMAS } from '../../../idiomas/lista.js'; import { TOCADOR } from '../../../voz/abertura/telao.js';
test('toda cena que existe é uma da lista dele, e tem nome e descrição nas 14 línguas', async () => {
  for (const [nome, traz] of Object.entries(CENAS)) { assert.ok(nome in LISTA, nome); assert.ok((await traz()).default.monta, nome); }
  for (const { sigla } of IDIOMAS) { const f = (await import(`./cenas.frases.${sigla}.js`)).default; for (const n of Object.keys(CENAS)) for (const k of ['nome', 'fala', 'mostra']) assert.ok(f[n]?.[k]?.trim(), `${sigla} ${n} ${k}`); }
});
test('tudo o que a IA pode chamar, a página sabe abrir', () => { for (const nome of Object.keys(LISTA)) assert.ok(nome === 'clipe' || nome in CENAS || CARTOES.includes(nome), nome); });
test('o que a projeção diz tem as mesmas partes em todas as línguas', async t => {
  const forma = x => (typeof x === 'string' ? (assert.ok(x.trim()), 'texto') : Object.fromEntries(Object.entries(x).map(([k, v]) => [k, forma(v)]))), pt = forma((await import('./textos.pt.js')).default), faltam = [];
  for (const { sigla } of IDIOMAS) if (fs.existsSync(`${import.meta.dirname}/textos.${sigla}.js`)) assert.deepEqual(forma((await import(`./textos.${sigla}.js`)).default), pt, sigla); else faltam.push(sigla);
  if (faltam.length) t.skip(`faltam: ${faltam.join(', ')}`);
});
test('o tocador nunca fica menor que 200 por 200, e cabe na largura', () => {
  for (const largo of [320, 360, 390, 740, 1440]) for (const espaco of [80, 160, 300, 700]) { const m = medidaDoClipe({ largo, espaco }); assert.ok(m.l - 16 >= 200 && m.a - 52 >= 200, `${largo} ${espaco}`); assert.ok(m.l <= largo - 24); }
});
test('só o tocador diz que a música acabou', () => {
  const fim = JSON.stringify({ event: 'onStateChange', info: 0 }); assert.equal(acabou(TOCADOR, fim), true); assert.equal(acabou('https://outro.example', fim), false);
  assert.equal(acabou(TOCADOR, JSON.stringify({ event: 'infoDelivery', info: { playerState: 0 } })), true); assert.equal(acabou(TOCADOR, JSON.stringify({ event: 'onStateChange', info: 1 })), false); assert.equal(acabou(TOCADOR, 'nada'), false); assert.equal(acabou(TOCADOR, '{"event":"infoDelivery","info":{"currentTime":3}}'), false);
});
