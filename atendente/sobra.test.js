// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What is left of the limit: what a room did not spend passes to the next day, three days at most together, and only from the opening on.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { criarAtendente, tetoComSobra, tetoDaParte, ESTREIA, JUNTA } from './atender.js';

const CASA = 'https://openpol-world.github.io', sim = { limit: async () => ({ success: true }) }, H = 3_600_000, DIA = 24 * H;
const dia = (d, hora = 20) => Date.UTC(2026, 11, d, hora); // at 20:00 the whole limit of the day applies
function banco() {
  const db = new DatabaseSync(':memory:'), b = { quebrado: false, semSobra: false, lidas: 0 };
  db.exec('CREATE TABLE IF NOT EXISTS conta (chave TEXT PRIMARY KEY, n INTEGER NOT NULL) WITHOUT ROWID');
  const frase = (sql, args = []) => ({ bind: (...a) => frase(sql, a), faz: () => ({ results: db.prepare(sql).all(...args) }), run: async () => b.vai(() => frase(sql, args).faz()),
    all: async () => { const sobra = /^[dn]\d{4}-/.test(String(args[0])); if (sobra) { b.lidas++; if (b.semSobra) throw new Error('banco fora, só na leitura da sobra'); } return b.vai(() => frase(sql, args).faz()); } });
  b.vai = f => { if (b.quebrado) throw new Error('banco fora'); return f(); }; b.prepare = sql => frase(sql);
  b.batch = async l => b.vai(() => { db.exec('BEGIN'); try { const r = l.map(s => s.faz()); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; } });
  b.le = chave => db.prepare('SELECT n FROM conta WHERE chave = ?').get(chave)?.n ?? 0; b.poe = (chave, n) => { db.prepare('INSERT OR REPLACE INTO conta (chave, n) VALUES (?, ?)').run(chave, n); return b; };
  return b;
}
// An answer that costs 1000 x 2 + 5000 x 0.1 + 300 x 10 = 5500 millionths of a dollar
const CARA = [{ type: 'message_start', message: { usage: { input_tokens: 1000, cache_read_input_tokens: 5000, cache_creation_input_tokens: 0, output_tokens: 1 } } }, { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } }, { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: 'Oi.' } }, { type: 'content_block_stop', index: 0 }, { type: 'message_delta', delta: { stop_reason: 'end_turn' }, usage: { output_tokens: 300 } }, { type: 'message_stop' }];
const ia = async () => new Response(new TextEncoder().encode(CARA.map(e => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`).join('')));
// The limit of each room: 0.011 dollar, which gives two answers of 5500 a day
const casa = (b, mais) => ({ ABERTO: 'sim', ANTHROPIC_API_KEY: 'chave-de-mentira', RITMO_PESSOA: sim, RITMO_CASA: sim, CONTA: b, TETO_DIA: '0,011', TETO_NEOCOP: '0,011', ...mais }), T = 11_000;
const pedir = (caminho, ip) => new Request(`https://x.test${caminho}`, { method: 'POST', headers: { origin: CASA, 'content-type': 'application/json', 'cf-connecting-ip': ip }, body: JSON.stringify({ lingua: 'pt', ...(caminho === '/conversa' && { pais: 'br' }), turnos: [{ de: 'pessoa', texto: 'oi' }] }) });
let pessoa = 0;
const vai = async (um, e, caminho = '/conversa') => { const r = await um(pedir(caminho, `p${pessoa++}`), e), t = await r.text(); return r.status === 200 ? Number(/"custo":(\d+)/.exec(t)?.[1] ?? -1) : `${r.status} ${JSON.parse(t).erro}`; };
/** How many answers the room gives until it closes */
const quantas = async (um, e, caminho) => { let n = 0; for (; n < 40; n++) if (typeof await vai(um, e, caminho) !== 'number') break; return n; };
const novo = agora => criarAtendente({ buscar: ia, agora: typeof agora === 'function' ? agora : () => agora });
const estado = async (agora, e) => (await novo(agora)(new Request('https://x.test/estado'), e)).json();

test('a conta da sobra: junta até três dias, nunca menos que o teto do dia, e antes da estreia nada conta', () => {
  assert.equal(JUNTA, 3); assert.equal(ESTREIA, '2026-12-25');
  for (const [gastos, quer, porque] of [
    [[null, null], T, 'o primeiro dia: nada de antes da estreia'], [[null, 0], 2 * T, 'ontem foi a estreia, sem gasto'], [[null, 5500], T + 5500, 'ontem sobrou metade'], [[null, T], T, 'ontem gastou tudo'], [[null, 5 * T], T, 'ontem passou do teto: hoje vale o teto, nunca menos'],
    [[0, 0], 3 * T, 'dois dias sem gasto'], [[0, 2 * T], T, 'ontem gastou o dele e a sobra de anteontem: a sobra não conta duas vezes'], [[0, T], 2 * T, 'ontem gastou só o dele'], [[T, 0], 2 * T, 'anteontem cheio, ontem vazio'], [[5500, 5500], 2 * T, 'meia sobra de cada dia'], [[T, T], T, 'dois dias cheios'], [[9 * T, 0], 2 * T, 'gasto demais de anteontem não vira dívida']
  ]) assert.equal(tetoComSobra(T, gastos), quer, porque);
  for (const g of [[0, 0], [null, 0], [0, null]]) { assert.ok(tetoComSobra(20_000_000, g) <= 60_000_000, 'NeoCOP: no máximo 60 dólares'); assert.ok(tetoComSobra(3_000_000, g) <= 9_000_000, 'Delegacia: no máximo 9'); }
  assert.equal(tetoComSobra(20_000_000, [0, 0]), 60_000_000); assert.equal(tetoComSobra(3_000_000, [0, 0]), 9_000_000); assert.equal(tetoComSobra(0, [0, 0]), 0, 'sala sem teto continua sem teto');
});

test('no dia da estreia não há sobra, mesmo com linhas de dias anteriores no banco', async () => {
  for (const b of [banco(), banco().poe('d2026-12-24', 0).poe('d2026-12-23', 0)]) { assert.equal(await quantas(novo(dia(25)), casa(b)), 2); assert.equal(b.lidas, 0, 'nem pergunta ao banco: nenhum dos dois dias conta'); }
});

test('a virada do dia: o que sobrou ontem vale hoje, e o dia sem linha é dia sem gasto', async () => {
  for (const [d, linhas, quer, porque] of [
    [26, { 'd2026-12-25': 5500 }, 3, 'ontem sobrou meia: 16500'], [26, {}, 4, 'ontem sem linha: 22000'], [26, { 'd2026-12-25': T }, 2, 'ontem gastou tudo'], [26, { 'd2026-12-25': 40_000 }, 2, 'ontem passou do teto'],
    [27, {}, 6, 'dois dias sem linha: 33000'], [28, {}, 6, 'nunca mais que três dias'], [31, {}, 6, 'uma semana parada: três dias, e não sete'],
    [27, { 'd2026-12-25': 0, 'd2026-12-26': 22_000 }, 2, 'ontem gastou o dele e a sobra'], [27, { 'd2026-12-25': 0, 'd2026-12-26': T }, 4, 'ontem gastou só o dele: a sobra de anteontem ainda vale'], [27, { 'd2026-12-26': 30_000 }, 2, 'gasto acima do teto ontem'],
    [26, { 'n2026-12-25': 0 }, 4, 'a linha do NeoCOP não muda a conta da Delegacia'], [26, { 'd2026-12-24': 0, 'd2026-12-23': 0 }, 4, 'linha de antes da estreia não vale como sobra']
  ]) { const b = banco(); for (const [k, n] of Object.entries(linhas)) b.poe(k, n); assert.equal(await quantas(novo(dia(d)), casa(b)), quer, `dia ${d}: ${porque}`); }
});

test('cada sala junta a sua sobra, e a de uma nunca passa para a outra', async () => {
  const b = banco().poe('d2026-12-25', T).poe('n2026-12-25', 0), e = casa(b), um = novo(dia(26));
  assert.equal(await quantas(um, e, '/neocop'), 4, 'o NeoCOP não gastou ontem'); assert.equal(await quantas(um, e, '/conversa'), 2, 'a Delegacia gastou tudo ontem');
  assert.equal(await vai(um, e, '/neocop'), '503 teto'); assert.equal(await vai(um, e, '/conversa'), '503 fechada');
});

test('a sobra entra no dia em quatro partes, como o teto', async () => {
  const b = banco(), e = casa(b); let hora = dia(26, 2); const um = novo(() => hora); // everything left from yesterday: 22000 in the day
  assert.equal(tetoDaParte(22_000, hora), 5500); assert.equal(await quantas(um, e), 1, 'de madrugada, um quarto'); hora = dia(26, 8); assert.equal(await quantas(um, e), 1, 'a metade: mais uma'); hora = dia(26, 14); assert.equal(await quantas(um, e), 1); hora = dia(26, 20); assert.equal(await quantas(um, e), 1);
  assert.equal(b.le('d2026-12-26'), 22_000); assert.equal(await vai(um, e), '503 fechada');
});

test('o mesmo servidor atravessa a meia-noite: o dia novo abre com a sobra do velho', async () => {
  let hora = dia(25, 23) + 50 * 60_000; const b = banco(), e = casa(b), um = novo(() => hora);
  assert.equal(await vai(um, e), 5500); hora = dia(26, 0) + 10 * 60_000; // 5500 left from yesterday: 16500 in the day, 4125 in this part
  assert.equal(await quantas(um, e), 1); assert.equal(await vai(um, e), '503 fechada'); hora = dia(26, 20); assert.equal(await quantas(um, e), 2, 'no fim do dia, as três respostas de 16500'); assert.equal(b.le('d2026-12-26'), 16_500);
});

test('dois pedidos ao mesmo tempo, com lugar para um só: um passa e o outro fecha', async () => {
  const b = banco().poe('d2026-12-25', 5500).poe('d2026-12-26', 11_000), e = casa(b), um = novo(dia(26)), outro = novo(dia(26)); // 16500 in the day, 11000 spent
  const r = await Promise.all([vai(um, e), vai(outro, e), vai(um, e)]); assert.deepEqual(r.filter(x => typeof x === 'number'), [5500]); assert.deepEqual(r.filter(x => typeof x !== 'number'), ['503 fechada', '503 fechada']); assert.equal(b.le('d2026-12-26'), 16_500);
});

test('se o banco falha ao ler a sobra, vale o teto simples; se falha de vez, a sala fecha', async () => {
  const b = banco(); b.semSobra = true; const e = casa(b), um = novo(dia(26));
  assert.equal(await quantas(um, e), 2, 'sem saber a sobra, não dá sobra'); assert.ok(b.lidas >= 2, 'e tenta de novo a cada pedido');
  const c = banco(), e2 = casa(c), dois = novo(dia(26)); assert.equal(await vai(dois, e2), 5500); c.quebrado = true; assert.equal(await vai(dois, e2), '503 fechada'); assert.equal((await estado(dia(26), e2)).aberto, false);
});

test('a sobra é lida de novo a cada cinco minutos: o acerto atrasado de ontem entra na conta', async () => {
  let hora = dia(26); const b = banco().poe('d2026-12-25', T), e = casa(b), um = novo(() => hora);
  assert.equal(await quantas(um, e), 2); assert.equal(b.lidas, 1, 'uma leitura só para todos os pedidos'); b.poe('d2026-12-25', 0); hora += 4 * 60_000; assert.equal(await vai(um, e), '503 fechada'); hora += 2 * 60_000; assert.equal(await quantas(um, e), 2, 'agora valem 22000');
});

test('/estado conta com a sobra: a sala segue aberta além do teto simples, e fecha no teto com sobra', async () => {
  const b = banco().poe('d2026-12-25', 0), e = casa(b), um = novo(dia(26));
  assert.equal(await vai(um, e), 5500); assert.equal(await vai(um, e), 5500); assert.equal(b.le('d2026-12-26'), T); assert.equal((await estado(dia(26), e)).aberto, true, 'passou do teto simples e segue aberta');
  assert.equal(await quantas(um, e), 2); assert.equal((await estado(dia(26), e)).aberto, false); assert.equal((await estado(dia(26), casa(b, { TETO_NEOCOP: '0' }))).neocop, false);
  const n = banco().poe('n2026-12-25', 0).poe('n2026-12-26', 22_000), en = casa(n); assert.deepEqual(await estado(dia(26), en), { aberto: true, neocop: false, voz: false, descansa: true });
});
