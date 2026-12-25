import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { INTEIRAS, PARTES, abre, alcance, embala, inteira, letras, recorta } from './recortar.mjs';
const aqui = import.meta.dirname, original = fs.readFileSync(`${aqui}/SofiaSans.ttf`), codigos = p => p.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i));
test('a letra recortada é a que sai do original, e é leve', () => { for (const [n, p] of Object.entries(PARTES)) { const w = fs.readFileSync(`${aqui}/SofiaSans-${n}.woff2`); assert.equal(w.toString('latin1', 0, 4), 'wOF2'); assert.equal(w.readUInt32BE(8), w.length); assert.ok(w.length < 100e3, `${n}: ${w.length}`); } });
test('as folhas pedem cada parte só para as letras que ela tem', () => { for (const f of ['../openpol.css', '../../voz/abertura/estilo.css']) { const s = fs.readFileSync(new URL(f, import.meta.url), 'utf8'); for (const [n, p] of Object.entries(PARTES)) assert.ok(s.split('\n').some(l => l.includes(`SofiaSans-${n}.woff2`) && l.includes(`unicode-range: ${alcance(p)};`)), `${f} ${n}`); assert.ok(!s.includes('SofiaSans.ttf'), f); } });
test('toda letra da abertura que a original desenha continua desenhada', async () => {
  const tem = letras(abre(original).cmap), fica = new Set(Object.values(PARTES).flatMap(codigos)), pasta = `${aqui}/../../voz/abertura`;
  for (const f of fs.readdirSync(pasta).filter(f => /^textos\..+\.js$/.test(f))) for (const c of fs.readFileSync(`${pasta}/${f}`, 'utf8')) assert.ok(!tem.has(c.codePointAt(0)) || fica.has(c.codePointAt(0)), `${f}: ${c}`);
});
test('o desenho de cada letra que fica é o mesmo, byte a byte', () => { const a = abre(original), { fica, tabelas: t } = recorta(original, codigos(PARTES.latin)), longa = a.head.readInt16BE(50), o = i => longa ? a.loca.readUInt32BE(4 * i) : 2 * a.loca.readUInt16BE(2 * i);
  for (const i of fica) { const x = a.glyf.subarray(o(i), o(i + 1)), k = t.loca.readUInt32BE(4 * i); assert.ok(x.equals(t.glyf.subarray(k, k + x.length)), `${i}`); } assert.ok(embala(t).length > 1000); });
test('árabe, hindi e bengali: o arquivo leve é o original inteiro', () => { for (const n of INTEIRAS) assert.ok(inteira(fs.readFileSync(`${aqui}/${n}.ttf`)).equals(fs.readFileSync(`${aqui}/${n}.woff2`)), n); });
