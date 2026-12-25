// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The README cover: moving, and still for those who ask for less motion
import { test } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
const raiz = path.join(import.meta.dirname, '..'), le = f => fs.readFileSync(path.join(raiz, f));
/** The pieces of a WebP: how many frames, how long it lasts, whether it repeats, and its size */
const mede = b => { const r = { quadros: 0, dura: 0 }; assert.equal(b.toString('latin1', 0, 4) + b.toString('latin1', 8, 12), 'RIFFWEBP'); for (let i = 12; i + 8 <= b.length;) { const n = b.toString('latin1', i, i + 4), t = b.readUInt32LE(i + 4), d = i + 8; if (n === 'VP8X') Object.assign(r, { largo: b.readUIntLE(d + 4, 3) + 1, alto: b.readUIntLE(d + 7, 3) + 1 }); if (n === 'ANIM') r.voltas = b.readUInt16LE(d + 4); if (n === 'ANMF') { const q = b.readUIntLE(d + 12, 3); r.quadros++; r.dura += q; r.primeiro ??= q; } i = d + t + t % 2; } return r; };
for (const [f, l, frase] of [['README.md', 'en', 'The world’s greatest AI should belong to everyone. We are billions.'], ['README.pt.md', 'pt', 'A maior IA do mundo deve ser de todos. Somos bilhões.']]) test(`a capa de ${f} diz a frase inteira, cabe e tem versão parada`, () => {
  const topo = le(f).toString().split('\n')[0], move = `.github/capa/movimento.${l}.webp`, para = `.github/capa/parada.${l}.webp`;
  assert.ok(topo.includes(`<source media="(prefers-reduced-motion: reduce)" srcset="${para}">`) && topo.includes(`<img src="${move}"`)); assert.ok(topo.match(/alt="([^"]+)"/)[1].startsWith(`OpenPOL. ${frase}`));
  const a = mede(le(move)), b = mede(le(para)); assert.ok(le(move).length < 3.5e6 && le(para).length < 1.5e5); assert.deepEqual([a.largo, a.alto, b.largo, b.alto, b.quadros, a.voltas], [1280, 640, 1280, 640, 0, 0]);
  assert.ok(a.quadros > 100 && a.dura > 11e3 && a.dura < 12e3); assert.ok(a.primeiro >= 3500, 'a frase vem primeiro e fica o bastante para ser lida');
});
