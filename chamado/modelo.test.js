// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// "Which one, and what it receives: Privacy": a document only promises the name of the model when the Privacy page shows it
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { NEOCOP, paginas } from './gerar.mjs';
const PAPEIS = [['README.md', 'privacidade/'], ['README.pt.md', 'pt/privacidade/'], ['GOVERNANCE.md', 'privacidade/'], ['GOVERNANCE.md', 'pt/privacidade/']], PROMETE = new RegExp(['ia', '/ia'].map(m => `<!-${''}- ${m} -->`).join('[^]*?') + '|(Which one, and what it receives|Qual é e o que ele recebe): \\[', 'g'); // the mark is written in two parts: whole, the public copy would take it for one that was not replaced
test('o papel que promete o nome do modelo leva a uma página que o diz', async () => {
  const feitas = await paginas(['pt', 'en']);
  for (const [f, p] of PAPEIS) {
    const s = fs.readFileSync(path.join(import.meta.dirname, '..', f), 'utf8'), feito = ['**Sim, foi feito com o Claude.**', '**Yes, it was made with Claude.**']; assert.doesNotMatch(feito.reduce((x, y) => x.replace(y, ''), s), /* the sentence in both READMEs says which AI the project was made with, and only that sentence does */ /\b(Claude|Anthropic)\b/, `${f}: o nome fica onde a pessoa consente e na Privacidade`);
    const diz = /Anthropic/.test(feitas[`${p}index.html`]), solta = (s.match(PROMETE) ?? []).some(x => !x.startsWith('<!--')); assert.equal(diz, Boolean(NEOCOP), p); if (solta) assert.ok(diz, `${f} promete o nome, e ${p} não diz`);
  }
});
