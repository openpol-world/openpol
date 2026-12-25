// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict'; import { ONDE, paisEm } from './paises.js';
test('acha o país na língua da página e em inglês, e a fala mais nova vale', () => {
  for (const [l, fala, c] of [['pt', 'moro no Brasil e programo', 'BR'], ['pt', 'sou de Angola, vivo em Moçambique', 'MZ'], ['pt', 'vivo nos EUA', 'US'], ['ja', '日本に住んでいます', 'JP'], ['ar', 'أنا من مصر', 'EG'], ['hi', 'मैं भारत से हूँ', 'IN'], ['ru', 'я из Казахстана', 'KZ'], ['ru', 'живу в России', 'RU'], ['es', 'vivo en México', 'MX'], ['zh', '我在中国', 'CN'], ['bn', 'আমি বাংলাদেশ থেকে', 'BD'], ['pt', 'I live in Kenya', 'KE']]) assert.deepEqual(paisEm([fala], l), ONDE[c], fala);
  assert.deepEqual(paisEm(['moro no Brasil', 'agora estou em Portugal', 'e gosto de música'], 'pt'), ONDE.PT);
});
test('sem país, não inventa', () => { for (const t of ['oi, tudo bem?', 'quero ajudar', 'tell us more about it', '', null]) assert.equal(paisEm([t], 'pt'), null, t); assert.equal(paisEm(['tell us more'], 'en'), null); });
test('todo país tem um ponto no mapa', () => { assert.ok(Object.keys(ONDE).length > 190); for (const [c, [x, y]] of Object.entries(ONDE)) assert.ok(/^[A-Z]{2}$/.test(c) && Math.abs(x) <= 180 && Math.abs(y) < 80, c); });
