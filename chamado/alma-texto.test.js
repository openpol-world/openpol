// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The soul of NeoCOP in the 13 other languages: one passage for each Portuguese passage, in the same order. If the Portuguese changes, the seal changes, and the translations must be read again.
import test from 'node:test'; import assert from 'node:assert/strict'; import { createHash } from 'node:crypto'; import { ALMA, FECHO_DA_ALMA } from '../atendente/neocop.js';
const SELO = '275aaaa3be958701';
test('as traduções foram feitas deste português', () => assert.equal(createHash('sha256').update(JSON.stringify([ALMA, FECHO_DA_ALMA])).digest('hex').slice(0, 16), SELO, 'o português da alma mudou: peça à Ordem para ler as 13 traduções, e só então troque o selo'));
for (const s of ['en', 'es', 'fr', 'de', 'ru', 'zh', 'ja', 'hi', 'bn', 'ur', 'ar', 'id', 'sw']) test(`a alma em ${s}`, async () => {
  const { blocos, fim } = (await import(`./alma-texto.${s}.js`)).default, m = (await import(`./manifesto.${s}.js`)).default, tudo = JSON.stringify([blocos, fim]);
  assert.equal(blocos.length, ALMA.length); for (const b of blocos) { assert.equal(b.length, 2); assert.ok(b.every(x => x.trim())); assert.doesNotMatch(b[0], /[.。।۔]$/); }
  assert.ok(blocos[1][1].includes('OpenPOL')); assert.ok(fim.includes(m.fecha[1].replace(/[.。।۔]$/, '')), 'o lema é o do Manifesto'); assert.doesNotMatch(tudo, /—|[٠-٩۰-۹०-९০-৯]/);
});
