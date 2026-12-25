// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Whoever opens a help page finds everything ready: nothing fades in before the phone number.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { semEntrada } from '../design/pecas/icones.js';
const ler = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
test('a entrada em ordem dos blocos não vale na Delegacia, no Gabinete, na conversa nem nos Contatos, em língua nenhuma', () => {
  for (const l of ['', 'pt/', 'ar/', 'projeto/pt/']) for (const p of ['porta/', 'ponte/', 'conversar/', 'contatos/', 'contatos/index.html']) assert.ok(semEntrada(`/${l}${p}`), l + p);
  for (const p of ['/', '/pt/', '/casa/', '/pt/doar/', '/transporta/']) assert.ok(!semEntrada(p), p);
  assert.match(ler('../design/pecas/icones.js'), /!semEntrada\(location\.pathname\)\) entrar\(\)/);
});
test('o que se abre com um toque nessas páginas também aparece de uma vez', () => { assert.match(ler('comum.css'), /\.op-detalhe\[open\]\.op-detalhe > :not\(summary\), dialog\.op-janela\[open\], [^{]+\{ animation: none; \}/); });
test('o foco de uma tela com telefones no alto cai neles, com o nome da tela, e o primeiro Tab é o número', () => {
  const tela = ler('tela.js'); assert.match(tela, /alto = alvo\.querySelector\('\.sc-urgentes'\)/); assert.match(tela, /setAttribute\('aria-labelledby', t\.id\)/); assert.match(tela, /const la = alto \?\? t;/);
});
test('quem está no campo da Delegacia ouve a última pergunta, e quem responde pelo teclado não perde o lugar', () => {
  const j = ler('janela.js'); assert.match(j, /caixa\.setAttribute\('aria-describedby', p\.id\)/); assert.match(j, /if \(estava\) jan\.foco\(\)/);
});
test('com letra muito grande no celular, o Sair rápido e a conversa cabem', () => {
  for (const f of ['comum.css', 'delegacia.css', '../chamado/chamado.css']) assert.match(ler(f), /@media \(max-width: 18\.5em\)/, f); assert.match(ler('comum.css'), /#sair#sair/);
});
