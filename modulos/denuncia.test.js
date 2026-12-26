// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// A wrong reporting channel sends the person to the wrong place. Here the bar is checked: source, day, number, and what the page says about whoever reports.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { CANAIS, SEM_CANAL, canaisDe } from './denuncia.js'; import { PAISES } from './indice.js'; import { IDIOMAS } from '../idiomas/lista.js'; import pt from './denuncia.pt.js';
const TODOS = Object.values(CANAIS).flat(), https = u => new URL(u).protocol === 'https:', chaves = o => Object.entries(o).flatMap(([k, v]) => v && typeof v === 'object' ? chaves(v).map(x => `${k}.${x}`) : [`${k}:${typeof v}`]).sort();
test('todo canal tem nome, caminho, fonte lida e o dia da leitura', () => {
  assert.equal(new Set(TODOS.map(c => c.id)).size, TODOS.length, 'id repetido');
  for (const c of TODOS) {
    assert.ok(c.nome?.length > 2, c.id); assert.ok(c.numero || c.link, `${c.id}: falta como chegar`); assert.match(c.conferido, /^\d{4}-\d{2}-\d{2}$/, c.id); assert.ok(https(c.fonte), c.id);
    for (const u of [c.link, c.whatsapp, ...(c.mais ?? [])]) if (u) assert.ok(https(u), c.id); if (c.numero) assert.match(c.numero, /^[\d\s()#*-]{3,}$/, c.id);
    if (c.guarda) assert.ok(Object.hasOwn(pt.guarda, c.guarda), `${c.id}: ${c.guarda}`); if (c.horario) assert.ok(c.horario === '24h' || (['todos', 'uteis', 'horas'].includes(c.horario[0]) && c.horario.length === 3), c.id);
  }
});
test('os doze primeiros países estão aqui, e quem não tem canal recebe a verdade', () => {
  for (const id of ['br', 'pt', 'us', 'gb', 'es', 'mx', 'fr', 'de', 'in', 'jp', 'id', 'ke']) assert.ok(canaisDe(id).length > 1, id); for (const [id, lista] of Object.entries(CANAIS)) assert.ok(lista.length, id);
  for (const id of Object.keys(CANAIS)) assert.ok(PAISES.some(p => p.id === id), id); assert.deepEqual(canaisDe('xx'), []);
  const estados = CANAIS.br.filter(c => c.lugar).map(c => c.lugar); assert.equal(new Set([...estados, ...SEM_CANAL.br]).size, 27, 'os 26 estados e o Distrito Federal, com canal ou com a falta dita');
});
test('as palavras são as mesmas nas 14 línguas, e cada canal que precisa de explicação tem a sua', async () => {
  const ids = new Set(TODOS.map(c => c.id)); for (const id of Object.keys(pt.diz)) assert.ok(ids.has(id), `${id}: explicação sem canal`);
  for (const { sigla } of IDIOMAS) {
    const t = (await import(`./denuncia.${sigla}.js`)).default; assert.deepEqual(chaves(t), chaves(pt), sigla); assert.doesNotMatch(fs.readFileSync(new URL(`./denuncia.${sigla}.js`, import.meta.url), 'utf8').split('\n').slice(1).join('\n'), /[—–]/, sigla);
    for (const f of ['todos', 'uteis', 'horas']) { const s = t[f]('8', '17'); assert.ok(s.includes('8') && s.includes('17'), `${sigla} ${f}`); }
    for (const c of TODOS) if (c.lugar && !/^[A-ZÀ-Ý]/.test(c.lugar)) assert.ok(t.lugares[c.lugar], `${sigla}: ${c.lugar}`);
  }
});
