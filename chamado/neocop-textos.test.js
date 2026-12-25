// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's texts in the 14 languages: same shape, what he warns about, and the limit notice quotes the button by the name it has on the screen
import test from 'node:test'; import assert from 'node:assert/strict'; import { IDIOMAS } from '../idiomas/lista.js';
const ler = async f => (await import(f)).default, forma = o => o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, forma(v)])) : typeof o;
const PT = await ler('./neocop.pt.js'), BOTOES = await ler('../design/pecas/neocop.pt.js');
for (const { sigla } of IDIOMAS.filter(i => i.sigla !== 'pt')) test(`o NeoCOP em ${sigla}`, async () => {
  const t = await ler(`./neocop.${sigla}.js`), b = await ler(`../design/pecas/neocop.${sigla}.js`), P = await ler(`./privacidade.${sigla}.js`);
  assert.deepEqual(forma(t), forma(PT)); assert.deepEqual(forma(b), forma(BOTOES)); assert.doesNotMatch(JSON.stringify([t, b]), /—|""/);
  assert.equal(b.privacidade, P.titulo, 'o endereço junto do campo tem o nome da página');
  assert.ok(t.falhas.limite.includes(b.parar), 'o aviso cita o botão que existe'); assert.ok(P.comIA.ia.neocop.includes(b.parar) && P.comIA.ia.neocop.includes('30'), 'Privacidade diz quanto a conversa fica na aba e qual botão a apaga');
  // There is no screen before the conversation: everything has to be in Privacy. The clip opens already playing, and its notice lives there
  for (const x of ['ElevenLabs', 'YouTube', 'Anthropic']) assert.ok(P.comIA.ia.neocop.includes(x), `${sigla}: falta ${x} em Privacidade`); assert.match(P.comIA.outras, /30/);
});
