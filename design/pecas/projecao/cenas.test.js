// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
const nomes = fs.readdirSync(import.meta.dirname).filter(n => /^cena-.*\.js$/.test(n));
for (const n of nomes) test(`${n}: monta inteira, no celular e no monitor, e sabe parar`, async () => {
  const cena = (await import(`./${n}`)).default;
  for (const leve of [true, false]) {
    const feita = cena.monta(leve, {});
    for (const [o, passo] of [['luzes', 6], ['fios', 12]]) { const l = feita[o] ?? []; assert.equal(l.length % passo, 0, o); assert.ok(l.every(Number.isFinite), `${o} com número quebrado`); }
    assert.ok(feita.luzes.length / 6 < (leve ? 45000 : 80000), `${feita.luzes.length / 6} pontos é muito`);
    for (let T = 0; T <= cena.fim + 30; T += .25) for (const [k, v] of Object.entries(cena.quadro(T, feita))) assert.ok([v].flat(9).every(Number.isFinite), `${k} em ${T}`);
  }
  assert.ok(cena.parada > 0 && cena.parada <= cena.fim); assert.ok(cena.fim >= 12 && cena.fim <= 16);
});
test('nenhuma cena leva texto, foto ou endereço para dentro do desenho', () => { for (const n of nomes) assert.doesNotMatch(fs.readFileSync(`${import.meta.dirname}/${n}`, 'utf8'), /fillText|<img|https?:/); });
