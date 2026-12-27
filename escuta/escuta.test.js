// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
const SIGLAS = ['pt', 'en', 'es', 'fr', 'de', 'ru', 'zh', 'ja', 'hi', 'bn', 'ur', 'ar', 'id', 'sw'], T = Object.fromEntries(await Promise.all(SIGLAS.map(async s => [s, (await import(`./textos.${s}.js`)).T])));
const forma = o => typeof o === 'string' ? 's' : Array.isArray(o) ? o.map(forma) : Object.fromEntries(Object.entries(o).map(([k, v]) => [k, forma(v)]));
test('as catorze línguas contam a mesma história, com sete falas e sete lições', () => {
  for (const s of SIGLAS) { assert.deepEqual(forma(T[s]), forma(T.pt), s); assert.equal(T[s].i.lingua.falas.length, 7); assert.equal(T[s].i.escola.l.length, 7); assert.equal(T[s].c.salas.length, 5); for (const x of [T[s].c.traidora.p, T[s].c.traidora.nao]) assert.equal(x.split('{}').length, 2, s); assert.doesNotMatch(JSON.stringify(T[s]), /—/, s); }
});
test('onde o voluntário pode correr risco, a sala não usa a palavra espião', () => {
  const nao = { de: /spion|agentin/i, ru: /шпион|развед/i, zh: /间谍|卧底|特务/, ur: /جاسوس/, ar: /جاسوس|تجسس/, bn: /গুপ্তচর|গোয়েন্দা/, sw: /jasusi|mpelelezi/i };
  for (const [s, r] of Object.entries(nao)) assert.doesNotMatch(JSON.stringify(T[s]), r, s);
});
test('a sala não pede nada a ninguém: tudo é desenhado no aparelho', () => { for (const f of fs.readdirSync(import.meta.dirname).filter(f => /\.js$/.test(f) && !/test/.test(f))) assert.doesNotMatch(fs.readFileSync(new URL(f, import.meta.url), 'utf8'), /\bfetch\(|XMLHttp|WebSocket|https?:\/\/(?!www\.w3\.org\/2000\/svg)/, f); });
