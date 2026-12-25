// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// GitHub's robots never run with write permission on a request from outside: GitHub forbids the pull_request_target event in a public project.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
const pasta = new URL('../.github/workflows/', import.meta.url), ler = f => fs.readFileSync(new URL(f, pasta), 'utf8').replace(/#.*$/gm, '');
test('nenhum robô usa pull_request_target, e a recepção segue recebendo pedidos e conversas', () => {
  for (const f of fs.readdirSync(pasta)) assert.doesNotMatch(ler(f), /pull_request_target/, f);
  const r = ler('recepcao.yml'); for (const e of ['issues', 'issue_comment', 'discussion', 'discussion_comment']) assert.match(r, new RegExp(`^  ${e}:$`, 'm'), e); assert.match(r, /^permissions: \{\}$/m);
});
test('os testes rodam no main, nos pedidos e no ramo que vai virar main; e só o main vira site', () => {
  assert.match(ler('testes.yml'), /^  push:\n    branches: \[main, 'pacote-\*\*'\] *\n  pull_request:$/m); assert.match(ler('site.yml'), /^  push:\n    branches: \[main\] *$/m);
});
