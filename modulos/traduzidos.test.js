// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What comes beside a phone number is in the person's language. A new note without a translation shows up in English, with no error on the screen: this is where it is found.
import test from 'node:test'; import assert from 'node:assert/strict';
import { PAISES } from './indice.js';
const SIGLAS = ['es', 'fr', 'de', 'ru', 'zh', 'ja', 'hi', 'bn', 'ur', 'ar', 'id', 'sw'];
const proprio = (porta, k) => k === 'nome' && porta.nome === porta.en?.nome;
for (const sigla of SIGLAS) test(`nenhum nome ou aviso de telefone sai sem tradução: ${sigla}`, async () => {
  const { FRASES } = await import(`../idiomas/frases.${sigla}.js`), falta = [];
  for (const p of PAISES) for (const x of p.portas) for (const k of ['nome', 'como', 'alcance', 'prazo']) if (x[k] && !proprio(x, k) && !FRASES[x[k]]) falta.push(`${p.id}.${x.id} ${k}: ${x[k]}`);
  assert.deepEqual(falta, []);
});
