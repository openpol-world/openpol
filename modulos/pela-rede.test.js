// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict';
const mem = new Map(); globalThis.sessionStorage = { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v), removeItem: k => mem.delete(k) };
const fuso = f => { const D = Intl.DateTimeFormat; Intl.DateTimeFormat = function (...a) { const d = new D(...a), r = d.resolvedOptions(); d.resolvedOptions = () => ({ ...r, timeZone: f }); return d; }; return () => { Intl.DateTimeFormat = D; }; };
const { pelaRede, daRede, FRASES } = await import('./pela-rede.js'), { duvida, onde, mudar } = await import('./onde.js'), endereco = 'https://nosso.example';
const responde = (corpo, ok = true) => { const pedidos = []; return [pedidos, async (u, o) => { pedidos.push([u, o]); return { ok, json: async () => corpo }; }]; };
test('sem dúvida, nada é perguntado; na dúvida, uma pergunta só, e o país vale na aba', async () => {
  let volta = fuso('America/Sao_Paulo'); const [p, b] = responde({ pais: 'PT' }); assert.equal(duvida(), false); assert.equal(await pelaRede({ endereco, buscar: b }), false); assert.equal(p.length, 0); volta();
  volta = fuso('UTC'); assert.equal(duvida(), true); assert.equal(await pelaRede({ endereco: '', buscar: b }), false); assert.equal(p.length, 0, 'sem endereço, sem pedido');
  for (const [corpo, ok] of [[{}, true], [{ pais: 'XQ' }, true], [{ pais: 'mundo' }, true], [{ pais: 'BR' }, false]]) { const [, x] = responde(corpo, ok); assert.equal(await pelaRede({ endereco, buscar: x }), false); assert.equal(duvida(), true); }
  assert.equal(await pelaRede({ endereco, buscar: async () => { throw new Error('caiu'); } }), false); assert.equal(daRede(), false);
  const [q, c] = responde({ pais: 'BR' }); assert.equal(await pelaRede({ endereco, buscar: c }), true); assert.equal(q.length, 1); assert.equal(q[0][0], `${endereco}/pais`); assert.equal(q[0][1].body, undefined); assert.equal(onde(), 'br'); assert.equal(duvida(), false); assert.equal(daRede(), true);
  assert.equal(await pelaRede({ endereco, buscar: c }), false); assert.equal(q.length, 1, 'perguntou de novo'); mudar('pt'); assert.equal(daRede(), false, 'quem trocou escolheu'); volta();
});
test('a frase existe nas 14 línguas', () => { assert.equal(Object.keys(FRASES).length, 14); for (const f of Object.values(FRASES)) assert.ok(f.length > 20); });
