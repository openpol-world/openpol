// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import fs from 'node:fs'; import test from 'node:test'; import assert from 'node:assert/strict'; import { onda, legenda, desvio, BARRAS, ESTADOS, ONDA } from './neocop.js'; import textos from './neocop.pt.js';
const soma = a => a.reduce((x, y) => x + y);
test('a onda tem 37 barras, cresce com a voz e não sai do rosto', () => {
  for (const t of [0, .4, 7.3]) { assert.equal(onda('falando', t, 1).length, BARRAS); assert.ok(soma(onda('falando', t, 1)) > soma(onda('falando', t, 0)) * 2); for (const e of ESTADOS) for (const v of [0, .5, 1]) assert.ok(onda(e, t, v).every(h => h >= 0 && h <= 1.2501), e); }
});
test('pensando, a luz corre do começo ao fim', () => { const alto = t => { const o = onda('pensando', t); return o.indexOf(Math.max(...o)); }; assert.ok(alto(.4) < alto(.8) && alto(.8) < alto(1.2)); });
test('a legenda fica com a frase de agora', () => { assert.equal(legenda('Oi. Eu sou'), 'Oi. Eu sou'); assert.equal(legenda(`${'a'.repeat(95)}. Agora`), 'Agora'); assert.equal(legenda(''), ''); assert.equal(legenda('你好。我在'), '你好。 我在'); });
test('todo estado de conversa tem nome', () => assert.deepEqual(Object.keys(textos.estados), ESTADOS.slice(1)));
test('o rosto vai sem dados escondidos, leve, e a onda cabe nele', () => {
  for (const [nome, teto] of [['circulo', 20e3], ['busto', 90e3]]) { const b = fs.readFileSync(new URL(`neocop/${nome}.webp`, import.meta.url)); assert.ok(b.length < teto, nome); for (const m of ['EXIF', 'XMP ', 'ICCP', 'c2pa', 'jumb', 'Google']) assert.equal(b.includes(m), false, `${nome}: ${m}`); }
  const { x, y, largura, altura } = ONDA; assert.ok(x - largura / 2 > 0 && x + largura / 2 < 1 && y - altura / 2 > 0 && y + altura / 2 < 1);
});
test('ele sobe para não cobrir um número, e só quando cobriria', () => {
  const ele = { esquerda: 10, direita: 90, topo: 640, pe: 720 }, num = (top, left = 40) => ({ top, bottom: top + 50, left, right: left + 100 });
  assert.equal(desvio(ele, []), 0); assert.equal(desvio(ele, [num(300)]), 0); assert.equal(desvio(ele, [num(660, 200)]), 0);
  for (const l of [[num(660)], [num(700), num(560)], [num(620), num(700), num(480)]]) { const s = desvio(ele, l); assert.ok(s > 0); for (const q of l) assert.ok(q.top >= ele.pe - s || q.bottom <= ele.topo - s, JSON.stringify(q)); }
  assert.equal(desvio({ ...ele, topo: 100 }, [num(660)]), 0);
});
test('as 14 línguas têm as mesmas frases, e o nome diz que ele é a voz da OpenPOL e que é uma IA, sempre', async () => {
  const linguas = fs.readdirSync(import.meta.dirname).filter(f => /^neocop\.[a-z]{2}\.js$/.test(f)); assert.equal(linguas.length, 14);
  for (const f of linguas) { const t = (await import(`./${f}`)).default; assert.deepEqual(Object.keys(t).sort(), Object.keys(textos).sort(), f); assert.match(t.nome, /^NeoCOP.*OpenPOL/, f); assert.match(t.nome, /AI|IA|KI|ИИ|ذكاء|এআই|اے آئی/, f); assert.match(t.nome, /voz|voice|voix|Stimme|голос|声|आवाज़|কণ্ঠ|آواز|صوت|suara|sauti/, f); for (const k of ['privacidade', 'semSom', 'escuto', 'semOuvido']) assert.ok(t[k].trim(), `${f} ${k}`); }
});
