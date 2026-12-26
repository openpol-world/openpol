// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The kit: everything it promises is there, says the same as the pages, and tells nothing about who made it
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { inflateRawSync } from 'node:zlib';
import { IMAGENS, NOMES, TELAS, ZIP, kit } from './montar.mjs'; import { COM_CASO, PAINEIS, SELO } from './fotos.mjs'; import { gravar, ler, soImagem } from './png.mjs';
const le = f => fs.readFileSync(path.join(import.meta.dirname, f)), { textos, zip } = await kit();

test('os textos e o .zip estão em dia. Se falhar, rode node imprensa/kit/montar.mjs', () => {
  for (const [f, t] of Object.entries(textos)) assert.ok(le(f).equals(Buffer.from(t)), f); assert.ok(le(ZIP).equals(zip), ZIP); assert.ok(zip.length < 25e6, 'o .zip passou de 25 MB');
});
test('o .zip abre, tem cada arquivo uma vez, e não diz a hora nem a máquina', () => {
  const dentro = new Map(); let i = zip.length - 22; const n = zip.readUInt16LE(i + 10); i = zip.readUInt32LE(i + 16);
  for (let k = 0; k < n; k++) { const nome = zip.toString('utf8', i + 46, i + 46 + zip.readUInt16LE(i + 28)), o = zip.readUInt32LE(i + 42), d = zip.subarray(o + 30 + zip.readUInt16LE(o + 26), o + 30 + zip.readUInt16LE(o + 26) + zip.readUInt32LE(i + 20)); assert.deepEqual([zip.readUInt16LE(i + 12), zip.readUInt16LE(i + 30), zip.readUInt16LE(i + 32), zip.readUInt32LE(i + 38)], [12 << 11, 0, 0, 0], nome); dentro.set(nome.replace('openpol-kit-imprensa/', ''), zip.readUInt16LE(i + 10) ? inflateRawSync(d) : d); i += 46 + zip.readUInt16LE(i + 28); }
  assert.deepEqual([...dentro.keys()].sort(), [...IMAGENS, ...Object.values(NOMES).flatMap(Object.values)].sort()); assert.equal(n, dentro.size); for (const [f, d] of dentro) assert.ok(d.equals(le(f)), f);
});
test('nenhuma imagem leva dados escondidos, e as telas têm o dobro da densidade', () => {
  for (const f of IMAGENS) { const b = le(f); if (f.endsWith('.svg')) { assert.doesNotMatch(b.toString(), /metadata|<!--|inkscape|adobe|<title|<desc/i, f); continue; } assert.ok(soImagem(b), f); if (f.startsWith('tela-')) assert.deepEqual([b.readUInt32BE(16), b.readUInt32BE(20)], [2880, 1800], f); }
  for (const f of ['simbolo.png', 'simbolo-fundo-escuro.png']) { const p = ler(le(f)); assert.deepEqual([p.w, p.h, p.c, p.pontos[3]], [2000, 2000, 4, 0], `${f}: 2.000 pontos, e o canto é transparente`); }
  for (const f of fs.readdirSync(path.join(import.meta.dirname, 'mini'))) assert.doesNotMatch(le(`mini/${f}`).toString('latin1'), /EXIF|XMP |c2pa/, f);
});
test('a tela com caso inventado tem o selo nos dois painéis, dentro da imagem', () => {
  assert.deepEqual(SELO, { pt: 'Demonstração. Caso inventado.', en: 'Demonstration. Made-up case.' }); assert.deepEqual(COM_CASO, ['tela-delegacia', 'tela-denuncia']); assert.deepEqual(PAINEIS['tela-detento'], ['.cr']);
  // The seal is a dark blue strip (#0f1931) at the top of each panel, where the page is light
  for (const t of COM_CASO) for (const l of ['pt', 'en']) { const { w, c, pontos } = ler(le(`${t}-${l}.png`)); for (const [de, ate] of [[60, 1360], [1420, 2830]]) { let maior = 0; for (let y = 170; y < 250; y++) { let n = 0; for (let x = de; x < ate; x++) { const i = (y * w + x) * c; if (Math.abs(pontos[i] - 15) < 8 && Math.abs(pontos[i + 1] - 25) < 8 && Math.abs(pontos[i + 2] - 49) < 8) n++; } maior = Math.max(maior, n); } assert.ok(maior > 400, `${t}-${l}: falta o selo num painel`); } }
});
test('o leia-me cita cada arquivo da sua língua, e nenhum texto dá pista de quem somos', () => {
  for (const l of ['pt', 'en']) { const t = textos[NOMES[l].leia]; for (const f of [...IMAGENS.filter(f => !/-(pt|en)\.png$/.test(f) || f.endsWith(`-${l}.png`)), NOMES[l].comunicado, NOMES[l].entrevista]) assert.ok(t.includes(f), f); assert.ok(t.includes(SELO[l])); assert.equal(TELAS.length, 10); }
  for (const [f, t] of Object.entries(textos)) { assert.doesNotMatch(t, /—|undefined|Brasil|Brazil|\{\w+\}|translated|traduzid|aprovad|C:\\|Users/i, f); assert.deepEqual([...new Set(t.match(/[\w.-]+@[\w.-]+\w/g))], ['OpenPOL-World@proton.me'], f); }
});
test('o PNG que gravamos volta igual', () => { const pontos = Buffer.from(Array.from({ length: 7 * 5 * 4 }, (_, i) => i * 37 % 256)), p = ler(gravar({ w: 7, h: 5, c: 4, pontos })); assert.deepEqual([p.w, p.h, p.c], [7, 5, 4]); assert.ok(p.pontos.equals(pontos)); });
