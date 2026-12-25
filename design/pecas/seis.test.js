// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { recorte, centro, gente, nucleo } from './seis.js'; 
const forno = new URL('../identidade/seis/forno.mjs', import.meta.url), semForno = !fs.existsSync(forno);
const dentro = ([x, y], ps) => { const s = ps.map((p, i) => { const n = ps[(i + 1) % ps.length]; return Math.sign((n[0] - p[0]) * (y - p[1]) - (n[1] - p[1]) * (x - p[0])); }); return s.every(v => v === s[0]); };
test('os recortes da folha saem da mesma vista que desenha a multidão', { skip: semForno }, async () => { const { medidas } = await import(forno); assert.ok(fs.readFileSync(new URL('seis.css', import.meta.url), 'utf8').includes(medidas()), 'rode node design/identidade/seis/forno.mjs'); });
test('cada nome cai na sua parte e em nenhuma outra, e tudo cabe na caixa', () => { for (let i = 0; i < 6; i++) { for (let j = 0; j < 6; j++) assert.equal(dentro(centro(i), recorte(j)), i === j, `${i} ${j}`); assert.equal(dentro(centro(i), nucleo()), false); for (const v of recorte(i).flat()) assert.ok(v > 0 && v < 1); } });
test('há gente em todas as partes, chegando e em volta, e menos no celular', () => { const cheio = gente(), pouco = gente(true); for (let k = 0; k < 8; k++) for (const l of [cheio, pouco]) assert.ok(l.filter(p => p[3] === k).length > 5, k); assert.ok(pouco.length < cheio.length * .6); });
test('o arranjo com o título é só da página das frentes: no Início, a mesma dupla tiraria o título do lugar e apagaria o símbolo', () => {
  const folha = fs.readFileSync(new URL('seis.css', import.meta.url), 'utf8').replace(/\/\*[^]*?\*\//g, ''), regras = [...folha.matchAll(/([^{}]+)\{/g)].flatMap(([, s]) => s.split(/,(?![^(]*\))/)).map(s => s.trim()).filter(s => s.includes('.op-abre'));
  assert.ok(regras.length > 4); for (const s of regras) assert.match(s, /^\.op-pagina( > |:has\(> )\.op-abre/, s);
});
