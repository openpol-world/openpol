// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Two-step danger reading. Everyday speech must never open the phones by itself; a person in danger must get them at once. The phrases are in dia-a-dia.mjs, in 14 languages.
import test from 'node:test'; import assert from 'node:assert/strict'; import { IDIOMAS } from '../../idiomas/lista.js'; import FRASES from './dia-a-dia.mjs'; import { semHipotese } from '../hipotese.js';
const lista = async l => { const { riscosEm } = await import(`../situacoes.${l}.js`); return f => semHipotese(riscosEm(f).map(r => r.id), f, l); };
test('as 14 línguas têm 25 frases comuns e 10 de perigo, sem repetir', () => {
  for (const { sigla } of IDIOMAS) { const x = FRASES[sigla]; assert.ok(x, sigla); assert.ok(x.comum.length >= 25 && x.certo.length >= 10, sigla); assert.equal(new Set([...x.comum, ...x.certo]).size, x.comum.length + x.certo.length, sigla); }
});
for (const { sigla } of IDIOMAS) test(`${sigla}: quem está em perigo é sempre lido pela lista`, async () => { const le = await lista(sigla); assert.deepEqual(FRASES[sigla].certo.filter(f => !le(f).length), []); });
