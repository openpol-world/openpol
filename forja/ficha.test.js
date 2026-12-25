// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict'; import { idDe, montarModulo } from './modulo.js'; import { validar } from '../modulos/validar.js';
test('a ficha de ataque nasce em qualquer escrita', () => {
  for (const nome of ['Поддельный сайт', '假网站', '偽サイト', 'नकली वेबसाइट', 'নকল ওয়েবসাইট', 'جعلی ویب سائٹ', 'موقع مزيف']) { const id = idDe(nome); assert.match(id, /^ficha-[a-z0-9]+$/); assert.equal(id, idDe(nome)); assert.ok(!validar(montarModulo({ nome })).erros.some(e => e.onde === 'id'), nome); }
  assert.notEqual(idDe('假网站'), idDe('假客服')); assert.equal(idDe('Loja clonada'), 'loja-clonada'); assert.equal(idDe('  ... '), '');
});
