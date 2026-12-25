// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import { test } from 'node:test'; import assert from 'node:assert/strict'; import { inteiro, escrever } from './icones.js';
test('só número inteiro sobe', () => {
  assert.deepEqual(inteiro('4.812'), { valor: 4812, sinal: '.' }); assert.deepEqual(inteiro('1,204,000'), { valor: 1204000, sinal: ',' }); assert.deepEqual(inteiro('37'), { valor: 37, sinal: '' });
  for (const t of ['62%', '3,5', '1.25', 'Dia 9', '12/30', '']) assert.equal(inteiro(t), null);
});
test('o número escrito de volta é o mesmo', () => { for (const t of ['7', '999', '4.812', '1,204,000', '10000']) { const n = inteiro(t); assert.equal(escrever(n.valor, n.sinal), t); } });
