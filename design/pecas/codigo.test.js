// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import { test } from 'node:test'; import assert from 'node:assert/strict'; import { createHash } from 'node:crypto'; import { codigo } from './codigo.js';
function ler(m) {
  const f = [0, 1, 2, 3, 4, 5, 7, 8].map(i => m[i][8]).concat([7, 5, 4, 3, 2, 1, 0].map(i => m[8][i])).reduce((v, sim, i) => v | sim << i, 0) ^ 0x5412, n = f >> 10 & 7; assert.equal(f >> 13, 0, 'correção M');
  const pula = [(l, c) => (l + c) % 2, l => l % 2, (l, c) => c % 3, (l, c) => (l + c) % 3, (l, c) => ((l >> 1) + Math.floor(c / 3)) % 2, (l, c) => l * c % 2 + l * c % 3, (l, c) => (l * c % 2 + l * c % 3) % 2, (l, c) => ((l + c) % 2 + l * c % 3) % 2][n];
  const fixo = (l, c) => (l < 9 && (c < 9 || c > 28)) || (l > 28 && c < 9) || l === 6 || c === 6 || (l > 27 && l < 33 && c > 27 && c < 33); let bits = '', sobe = true;
  for (let c = 36; c > 0; c -= 2, sobe = !sobe) { if (c === 6) c--; for (let k = 0; k < 37; k++) for (const x of [c, c - 1]) { const l = sobe ? 36 - k : k; if (!fixo(l, x)) bits += m[l][x] !== (pula(l, x) === 0) ? 1 : 0; } }
  const p = bits.match(/.{8}/g).slice(0, 86).map(b => parseInt(b, 2)), junto = [...p.filter((_, i) => i % 2 === 0), ...p.filter((_, i) => i % 2)].map(b => b.toString(2).padStart(8, '0')).join('');
  assert.equal(junto.slice(0, 4), '0100'); const quantas = parseInt(junto.slice(4, 12), 2); return new TextDecoder().decode(Uint8Array.from({ length: quantas }, (_, i) => parseInt(junto.slice(12 + i * 8, 20 + i * 8), 2)));
}
test('o que entra no código é o que sai dele', () => { for (const t of ['a', 'bitcoin:exemplo', 'Olá, código', 'x'.repeat(84), ...Array.from({ length: 20 }, (_, i) => `prova ${i} `.repeat(1 + i % 8))]) assert.equal(ler(codigo(t)), t); });
test('o desenho conferido continua igual', () => assert.equal(createHash('sha256').update(JSON.stringify(codigo('a'))).digest('hex').slice(0, 16), '6078b8d7469a6c63'));
test('texto que não cabe é recusado, nunca cortado', () => assert.throws(() => codigo('x'.repeat(85)), /só leva 84/));
