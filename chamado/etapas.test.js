// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import { test } from 'node:test'; import assert from 'node:assert/strict';
import { paginas } from './gerar.mjs'; import { IDIOMAS } from '../idiomas/lista.js'; import { DIZ } from './abrem.js';
const feitas = await paginas();
test('as sete etapas já vêm escritas no Início, com a primeira aberta, e o link para o plano continua', () => {
  let quantas = 0;
  for (const { sigla } of IDIOMAS) {
    const html = feitas[`${sigla}/index.html`]; if (!html) continue; quantas++;
    const parte = html.match(/<section id="plano">[\s\S]*?<section id="doar">/)[0];
    const folhas = [...parte.matchAll(/<section class="op-bloco ch-folha-etapa" id="etapa-(\d)"( hidden)?>/g)];
    assert.deepEqual(folhas.map(f => [f[1], Boolean(f[2])]), [1, 2, 3, 4, 5, 6, 7].map(n => [String(n), n > 1]), sigla);
    for (let n = 1; n <= 7; n++) assert.ok(parte.includes(`plano/#${n}"`), `${sigla} ${n}`);
    assert.ok(DIZ[sigla].recolher, sigla); assert.ok(!/undefined|null/.test(parte), sigla);
  }
  assert.ok(quantas >= 13, String(quantas));
});
