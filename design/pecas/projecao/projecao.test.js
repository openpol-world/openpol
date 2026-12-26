// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict'; import { faces } from './projecao.js';
const quadro = [[340, 100], [960, 100], [960, 565], [340, 565]], lados = f => f.map(q => q.lado).sort();
test('a luz abraça os lados que o círculo enxerga, e só eles', () => {
  assert.deepEqual(lados(faces({ fx: 72, fy: 680, boca: 10 }, quadro)), ['baixo', 'esquerda']);
  assert.deepEqual(lados(faces({ fx: 1228, fy: 680, boca: 10 }, quadro)), ['baixo', 'direita']); // Arabic and Urdu
  assert.deepEqual(lados(faces({ fx: 500, fy: 680, boca: 10 }, quadro)), ['baixo']);
});
test('os três cantos do lado dele recebem luz', () => { const f = faces({ fx: 72, fy: 680, boca: 10 }, quadro).flatMap(q => q.pontos.map(String)); for (const c of [[340, 100], [340, 565], [960, 565]]) assert.ok(f.includes(String(c)), c); });
test('nenhuma luz passa por cima da cena', () => {
  const dentro = ([x, y], ps) => { const s = ps.map((p, i) => { const n = ps[(i + 1) % ps.length]; return Math.sign((n[0] - p[0]) * (y - p[1]) - (n[1] - p[1]) * (x - p[0])); }).filter(Boolean); return s.every(v => v === s[0]); };
  for (const fx of [40, 72, 500, 1228]) for (const f of faces({ fx, fy: 680, boca: 10 }, quadro)) for (let x = 360; x < 945; x += 20) for (let y = 120; y < 545; y += 20) assert.ok(!dentro([x, y], f.pontos), `${fx} ${f.lado} ${x},${y}`);
});
test('duas faces se encostam sem se somar: não sobra uma risca forte até o canto', () => {
  const dentro = ([x, y], ps) => { const v = ps.map((p, i) => { const n = ps[(i + 1) % ps.length]; return Math.sign((n[0] - p[0]) * (y - p[1]) - (n[1] - p[1]) * (x - p[0])); }); return v.every(k => k === 1) || v.every(k => k === -1); };
  for (const fx of [72, 1228]) { const [a, b] = faces({ fx, fy: 680, boca: 10 }, quadro); let soma = 0; for (let x = 0; x < 1300; x += 3) for (let y = 60; y < 700; y += 3) if (dentro([x + .5, y + .5], a.pontos) && dentro([x + .5, y + .5], b.pontos)) soma++; assert.ok(soma < 4, `${fx}: ${soma}`); }
});
