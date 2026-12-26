// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Questions and How to know it is the real OpenPOL: short, the same in both languages, and in line with publicacao.js.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { perguntas, oficial } from './paginas.js'; import { PAISES } from '../modulos/indice.js'; import { MARCO } from '../conselho/marco.js';
const liga = h => `../${h}`, vazia = { casa: '', site: '', cofre: null }, cheia = { casa: 'https://github.com/exemplo/projeto', site: 'https://exemplo.github.io/projeto/', cofre: { nome: 'Bitcoin', endereco: 'bc1exemplo' } };
const P = {}, O = {}; for (const s of ['pt', 'en']) { P[s] = (await import(`./perguntas.${s}.js`)).default; O[s] = (await import(`./oficial.${s}.js`)).default; }
const frases = t => t.replace(/OpenPol\.org|B\.O\./g, 'x').split(/[.!?](?:\s|$)/).filter(x => x.trim()).length;

test('no máximo vinte e três perguntas, cada resposta com até três frases (a da fila, cinco; a de quem doa e a primeira, quatro), sem travessão', () => {
  for (const s of ['pt', 'en']) { assert.ok(P[s].itens.length <= 23); for (const x of P[s].itens) for (const r of [x.r, x.aberto].filter(Boolean)) assert.ok(frases(r) <= ({ fila: 5, doador: 4, oque: 4 }[x.id] ?? 3), `${s} ${x.id}: ${frases(r)} frases`); assert.doesNotMatch(JSON.stringify([P[s], O[s]]), /—/); }
});
test('as duas línguas têm as mesmas perguntas, na mesma ordem, com os mesmos caminhos', () => {
  const osso = t => t.itens.map(x => [x.id, x.liga?.[0], !!x.aberto]); assert.deepEqual(osso(P.en), osso(P.pt)); assert.equal(new Set(P.pt.itens.map(x => x.id)).size, P.pt.itens.length);
  assert.deepEqual(Object.keys(O.en), Object.keys(O.pt)); assert.deepEqual(O.en.redes.lista, O.pt.redes.lista); for (const k of ['nunca', 'golpe']) assert.equal(O.en[k].lista.length, O.pt[k].lista.length);
});
test('os números das respostas são os da casa', () => {
  const r = id => P.pt.itens.find(x => x.id === id).r; assert.ok(r('agora').includes(`${PAISES.length} países`));
  assert.ok(r('manda').includes(`${MARCO.pessoas} pessoas, de ${MARCO.paises} países`)); assert.ok(r('manda').includes(`${MARCO.dias} dias`));
});
test('antes da publicação, nenhuma página inventa endereço; depois, mostra só o de publicacao.js', () => {
  for (const s of ['pt', 'en']) {
    const a = oficial(O[s], { liga, publicacao: vazia }), b = oficial(O[s], { liga, publicacao: cheia }); assert.doesNotMatch(a, /https?:|bc1/); assert.equal(a.split(O[s].endereco.falta).length, 3); assert.ok(a.includes(O[s].doar.p));
    assert.deepEqual([...b.matchAll(/href="(https:[^"]+)"/g)].map(m => m[1]), [cheia.site, cheia.casa]); assert.ok(!b.includes(O[s].doar.p) && b.includes(O[s].doar.aberto)); assert.ok(b.includes('<code>bc1exemplo</code>') && !a.includes('bc1'), 'com o cofre aberto, a página oficial mostra o endereço para conferir');
    assert.doesNotMatch(oficial(O[s], { liga, publicacao: { ...vazia, site: 'javascript:alert(1)' } }), /javascript:/);
    const f = perguntas(P[s], { liga, publicacao: vazia }), g = perguntas(P[s], { liga, publicacao: cheia }), d = P[s].itens.find(x => x.id === 'dinheiro'); assert.ok(f.includes(d.r.slice(0, 20)) && !g.includes(d.r.slice(0, 20)) && g.includes(d.aberto.slice(0, 20)));
  }
});
test('a entrada da Delegacia avisa do aparelho vigiado antes dos números, e ninguém pede contato para responder', async () => {
  const ler = x => fs.readFileSync(new URL(x, import.meta.url), 'utf8'), { T } = await import('./textos.pt.js'), { T: E } = await import('./textos.en.js'), c = ler('cartoes.js');
  assert.equal(T.inicio.vigiado, 'Se alguém pode estar vigiando este aparelho, use outro.'); assert.ok(E.inicio.vigiado); assert.ok(c.indexOf('t.vigiado') < c.indexOf('discar(t.ligar, mais)')); assert.ok(c.indexOf('t.vigiado') > 0); assert.ok(!T.abrir.contato && !E.abrir.contato); assert.doesNotMatch(ler('app.js'), /t\.contato/);
});
