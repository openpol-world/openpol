// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict'; import { IDIOMAS } from '../idiomas/lista.js'; import { escutaNaPrivacidade, escutaNasPerguntas, privacidade } from './gerar.mjs';
const ler = async f => (await import(f)).default, CHAVES = Object.keys(await ler('./escuta.pt.js'));
test('o ouvido novo tem as mesmas frases nas 14 línguas, e quem recebe a voz tem nome', async () => {
  for (const { sigla } of IDIOMAS) { const E = await ler(`./escuta.${sigla}.js`); assert.deepEqual(Object.keys(E), CHAVES, sigla); for (const k of CHAVES) { assert.ok(E[k].includes('ElevenLabs'), `${sigla} ${k}`); assert.doesNotMatch(E[k], /—/); } assert.match(E.pergunta, /[?？؟]$/, sigla); }
});
test('ligado, Privacidade e Perguntas dizem quem ouve; desligado, nada muda', async () => {
  for (const { sigla } of IDIOMAS) { const E = await ler(`./escuta.${sigla}.js`), P = await ler(`./privacidade.${sigla}.js`), Q = await ler(`../porta/perguntas.${sigla}.js`), antes = P.comIA.ia.neocop.split('\n');
    assert.equal(escutaNaPrivacidade(P, null), P); assert.equal(escutaNasPerguntas(Q, null), Q); assert.equal(antes.length, 6, sigla); assert.ok(antes[3].includes('ElevenLabs'), sigla);
    const h = privacidade(escutaNaPrivacidade(P, E), { publicacao: {}, contando: '', delegacia: true, neocop: true }), nu = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;'); for (const k of ['voz', 'escuta', 'resposta', 'crianca', 'aberto']) assert.ok(h.includes(nu(E[k])), `${sigla} ${k}`);
    for (const x of [antes[1], antes[3], P.outras.voz]) assert.ok(!h.includes(nu(x)), `${sigla}: a frase de antes ficou`); assert.ok(escutaNasPerguntas(Q, E).itens.find(x => x.id === 'dados').comIA.endsWith(E.dados), sigla); }
});
