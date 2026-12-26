// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The name the house writes is the name on the button: whoever reads "Report" in Privacy must find that same button at the Station, in their language.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
const LINGUAS = ['pt', 'en', 'es', 'fr', 'de', 'ru', 'ar', 'bn', 'hi', 'id', 'ja', 'sw', 'ur', 'zh'], ONDE = ['porta/perguntas', 'chamado/privacidade', 'chamado/frentes', 'chamado/publicos'];
const ler = f => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('nas 14 línguas, a casa chama a Denúncia pelo nome que está no botão', async () => {
  const errados = [];
  for (const l of LINGUAS) {
    const { aba } = (await import(`../porta/denuncia.${l}.js`)).default; assert.ok(aba, l);
    // In Portuguese the name goes without quotes, like Delegacia. In the others, between the quotes of the language: that way "Report" does not pass inside "Report a crime"
    for (const f of ONDE) { const t = ler(`${f}.${l}.js`), certo = l === 'pt' ? t.includes(aba) : [['“', '”'], ['«', '»'], ['« ', ' »'], ['« ', ' »'], ['„', '“'], ['「', '」']].some(([a, b]) => t.includes(a + aba + b)); if (!certo) errados.push(`${f}.${l}.js não diz "${aba}"`); }
  }
  assert.deepEqual(errados, []);
});
