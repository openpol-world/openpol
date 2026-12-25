// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's two recorded lines: the caption moves with the voice, and without the voice it appears just the same
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { gravada, frases } from './gravada.js'; import { FALAS } from '../atendente/falas.js'; import { IDIOMAS } from '../idiomas/lista.js';
const dorme = ms => new Promise(ok => setTimeout(ok, ms)), nunca = () => new Promise(() => {}), le = f => fs.readFileSync(path.join(import.meta.dirname, f), 'utf8');
/** A make-believe sound: it lasts `segundos`, and goes quiet when told to */
function monta({ segundos = .06, toca = true, buscar = async () => ({ default: 'c29t' }), ...x } = {}) {
  const d = []; let solta = () => {}; const som = { calar() { d.push('cala'); solta(true); }, tocar: async (a, comeca) => { d.push(`som ${a}`); if (!toca) return false; comeca(segundos); return new Promise(ok => { solta = ok; setTimeout(() => ok(true), segundos * 1000); }); } };
  return { d, g: gravada({ som, lingua: 'pt', buscar, textos: { oi: 'Oi. Tudo bem? Até.' }, mostrar: t => d.push(t), aoComecar: () => d.push('começa'), aoAcabar: () => d.push('acaba'), prazo: 30, porLetra: 1, ...x }) };
}
test('a legenda entra frase por frase, junto com o som', async () => { const { d, g } = monta(); await g.dizer('oi'); assert.deepEqual(d, ['começa', 'som c29t', 'Oi. ', 'Tudo bem? ', 'Até.', 'cala', 'acaba']); assert.equal(g.dizendo, false); });
test('sem o arquivo, com demora, sem permissão ou para quem só lê: a legenda aparece inteira', async () => {
  for (const [x, alto] of [[{ buscar: async () => { throw new Error('404'); } }, true], [{ buscar: nunca }, true], [{ toca: false }, true], [{ buscar: () => assert.fail('quem só lê não baixa som') }, false]]) { const { d, g } = monta(x); await g.dizer('oi', { alto }); assert.deepEqual(d.filter(t => /[.?]/.test(t)), ['Oi. ', 'Tudo bem? ', 'Até.']); assert.equal(d.at(-1), 'acaba'); }
});
test('calar é na hora: nem som nem legenda depois', async () => {
  const { d, g } = monta({ segundos: 5 }), fim = g.dizer('oi'); await dorme(10); g.parar(); await fim; const n = d.length; assert.deepEqual(d.slice(-2), ['cala', 'acaba']); await dorme(20); assert.equal(d.length, n); g.parar(); assert.equal(d.length, n, 'calado, não faz nada');
  const b = monta({ buscar: async () => { await dorme(20); return { default: 'x' }; } }), cedo = b.g.dizer('oi'); await dorme(2); b.g.parar(); await cedo; assert.ok(!b.d.includes('som x'), 'calou antes de o som chegar');
});
test('as frases se separam em todas as escritas, e nada se perde', () => {
  assert.deepEqual(frases('你好。再见。').map(f => f.texto), ['你好。', '再见。']); assert.equal(frases('sem ponto').length, 1);
  for (const { sigla } of IDIOMAS) for (const [k, quantas] of [['saudacao', 2], ['descansa', 4], ['jaDoei', 4]]) { const t = le(`falas.${sigla}.js`).match(new RegExp(`${k}: '([^']+)'`))[1], l = frases(t); assert.equal(l.map(f => f.texto).join(''), t, sigla); assert.ok(l.length >= quantas, `${sigla} ${k}`); assert.equal(l[0].quando, 0); assert.doesNotMatch(t, /—/); }
});
test('a legenda é a fala aprovada, e as falas são só essas', async () => { const pt = (await import('./falas.pt.js')).default; assert.deepEqual(new Set(Object.keys(pt)), new Set(['lang', 'saudacao', ...Object.keys(FALAS)])); for (const k of Object.keys(FALAS)) for (const l of ['pt', 'en', 'es', 'fr', 'de', 'id', 'sw']) assert.equal((await import(`./falas.${l}.js`)).default[k], FALAS[k][l][0], `${l} ${k}`); });
test('na página: o som só abre no toque, o perigo e a fala nova calam, e quem desligou o som não ouve nada', () => {
  const n = le('neocop.js'); assert.match(n, /aoDizer: t => \{ fala\.parar\(\); dizer\(t\); \}/); assert.match(n, /openpol-doei', async e => \{\s+if [^\n]+alto = quer !== false; if \(alto\) som\.abrir\(\)/); assert.match(n, /if \(quer !== false && aviso\.isConnected\) fala\.dizer\('descansa'\)/); assert.match(n, /if \(fala\.dizendo\) fala\.parar\(\); else tocou\(e\)/);
  assert.match(n, /function cumprimenta\(\) \{ if \(cumprimentou \|\| abrindo[^\n]+if \(quer !== false\) som\.abrir\(\); fala\.dizer\('saudacao', \{ alto: quer !== false \}\)/, 'ele se apresenta uma vez, no toque');
});
