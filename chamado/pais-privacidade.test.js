// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Privacy says that our server may see the country, in all languages, and only on the days that server is on.
import test from 'node:test'; import assert from 'node:assert/strict'; import { IDIOMAS } from '../idiomas/lista.js'; import { privacidade } from './gerar.mjs';
test('a frase do país está nas 14 línguas, e só aparece com o nosso servidor ligado', async () => {
  for (const { sigla } of IDIOMAS) { const P = (await import(`./privacidade.${sigla}.js`)).default, faz = delegacia => privacidade(P, { publicacao: {}, contando: '', delegacia, neocop: false });
    assert.ok(P.comIA.pais?.length > 30, sigla); const nu = P.comIA.pais.split(/[&"]/)[0]; assert.ok(faz(true).includes(nu), sigla); assert.ok(!faz(false).includes(nu), sigla); }
});
