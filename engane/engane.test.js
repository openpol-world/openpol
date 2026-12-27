// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { examinarProva } from '../contrainteligencia/prova.js'; import { PLACAR, mandar } from './placar.js';
const SIGLAS = ['pt', 'en', 'es', 'fr', 'de', 'ru', 'zh', 'ja', 'hi', 'bn', 'ur', 'ar', 'id', 'sw'], T = Object.fromEntries(await Promise.all(SIGLAS.map(async s => [s, (await import(`./textos.${s}.js`)).T])));
test('as catorze línguas têm as mesmas frases, e os dois exemplos fazem o que prometem', () => {
  for (const s of SIGLAS) { assert.deepEqual(Object.keys(T[s]), Object.keys(T.pt), s); assert.equal(examinarProva(T[s].exPega).limpa, false, `${s}: a guarda tem de pegar`); assert.equal(examinarProva(T[s].exPassa).limpa, true, `${s}: esta tem de passar`); assert.match(T[s].placar, /\{a\}/); assert.match(T[s].placar, /\{b\}/); assert.doesNotMatch(JSON.stringify(T[s]), /—/); }
});
test('o placar é o mesmo que a casa mostra', async () => { const falta = JSON.stringify((await import('../chamado/publicos.pt.js'))); assert.match(falta, new RegExp(`${PLACAR.pega} [^"]*${PLACAR.de}`)); });
test('a frase só sai se a pessoa mandar: a sala não chama ninguém', () => { for (const f of ['tela.js', 'olho.js']) assert.doesNotMatch(fs.readFileSync(new URL(f, import.meta.url), 'utf8'), /\bfetch\(|XMLHttp|WebSocket|sendBeacon|localStorage/, f); });
test('o endereço de mandar leva a frase inteira, e abre a missão gu1', () => { const u = new URL(mandar('oi & "tchau" <b>')); assert.equal(u.host, 'github.com'); assert.match(u.searchParams.get('title'), /^\[gu1\]/); assert.ok(u.searchParams.get('plano').includes('oi & "tchau" <b>')); });
