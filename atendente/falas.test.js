// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's recorded lines: the /fala path only says the closed list, counts towards his limit and closes by itself.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { criarAtendente, GRAVAR, TONS } from './atender.js';
import { FALAS } from './falas.js';
import { DADOS } from './listas.js';
import { juntar } from './juntar.mjs';

const VOZ = 'VozDeMentira0000000A', SEGREDO = 'chave-da-voz-que-nao-pode-aparecer', MP3 = new Uint8Array([255, 243, 68, 196, 0, 1, 2, 3, 250]);
const HOJE = Date.UTC(2026, 11, 25, 20), DIA = 'n2026-12-25', sim = { limit: async () => ({ success: true }) };
function banco() {
  const db = new DatabaseSync(':memory:'), b = { quebrado: false };
  const frase = (sql, args = []) => ({ bind: (...a) => frase(sql, a), faz: () => ({ results: db.prepare(sql).all(...args) }), run: async () => b.vai(() => frase(sql, args).faz()), all: async () => b.vai(() => frase(sql, args).faz()) });
  b.vai = f => { if (b.quebrado) throw new Error('banco fora'); return f(); }; b.prepare = sql => frase(sql);
  b.batch = async l => b.vai(() => l.map(s => s.faz()));
  b.le = chave => db.prepare('SELECT n FROM conta WHERE chave = ?').get(chave)?.n ?? 0; b.poe = (chave, n) => db.prepare('INSERT OR REPLACE INTO conta (chave, n) VALUES (?, ?)').run(chave, n);
  return b;
}
const casa = mais => ({ ABERTO: 'sim', ANTHROPIC_API_KEY: 'chave-de-mentira', RITMO_PESSOA: sim, RITMO_CASA: sim, CONTA: banco(), TETO_NEOCOP: '100', ELEVENLABS_API_KEY: SEGREDO, VOZ_NEOCOP: VOZ, ...mais });
const voz = (resposta = () => new Response(MP3)) => { const f = async (url, o) => { f.falas.push({ url: String(url), chave: o.headers['xi-api-key'], corpo: JSON.parse(o.body) }); return resposta(f.falas.length); }; f.falas = []; return f; };
const pedir = (busca, { method = 'GET', origin, ip = 'oficina' } = {}) => new Request(`https://x.test/fala${busca}`, { method, headers: { 'cf-connecting-ip': ip, ...(origin && { origin }) } });
const erro = async r => `${r.status} ${(await r.json()).erro}`;

test('a lista é fechada: duas falas, as 14 línguas, só texto, e nada que a voz leria como marca', () => {
  assert.deepEqual(Object.keys(FALAS), ['descansa', 'jaDoei', 'saudacao']); assert.deepEqual(Object.keys(GRAVAR.tom), Object.keys(FALAS)); for (const t of Object.values(GRAVAR.tom)) assert.ok(Object.hasOwn(TONS, t));
  let n = 0;
  for (const f of Object.keys(FALAS)) {
    assert.deepEqual(Object.keys(FALAS[f]).sort(), Object.keys(DADOS.linguas).sort(), f);
    for (const [l, lista] of Object.entries(FALAS[f])) { assert.ok(Array.isArray(lista) && lista.length >= 1 && lista.length <= 2, `${f} ${l}`); for (const t of lista) { n++; assert.equal(typeof t, 'string'); assert.ok(t.length > 40 && t.length < 400, `${f} ${l}: ${t.length} letras`); assert.doesNotMatch(t, /[[\]{}<>\n]|https?:|www\./, `${f} ${l}`); } }
  }
  assert.ok(n <= GRAVAR.vezes, 'a conta de vezes dá para gravar tudo uma vez'); assert.equal(n, 71); // 46 have already been said. The new introduction (NeoCOP, then Neo) asks for 28: the greeting and the rest. The second spelling of each is for recording again where the first one sounds strange: at worst, 28 more
  assert.ok(GRAVAR.vezes >= 46 + 56 && GRAVAR.vezes <= 105); for (const f of ['saudacao', 'descansa']) { for (const [l, lista] of Object.entries(FALAS[f])) { assert.equal(lista.length, 2, `${f} ${l}`); assert.notEqual(lista[0], lista[1]); assert.match(lista[1], /Neo Cop|NeoCOP/, `${f} ${l}`); } assert.ok(FALAS[f].pt[0].includes('NeoCOP') && FALAS[f].pt[1].includes('Neo Cop')); for (const [l, lista] of Object.entries(FALAS[f])) assert.doesNotMatch(lista[0].split(/[.。।۔]/)[0], /\bNeo\b(?!COP| Cop)|Нео(?! Коп)|ネオ(?!コップ)|नियो(?! कॉप)|নিও(?! কপ)|نی او(?! کاپ)|نِيُو(?! كوب)|尼奥/, `${f} ${l}: ele se apresenta como NeoCOP`); }
});

test('diz a fala pedida, na voz dele, devolve o mp3 e põe o custo no teto do NeoCOP', async () => {
  const f = voz(), e = casa(), um = criarAtendente({ buscar: f, agora: () => HOJE });
  const r = await um(pedir('?f=descansa&l=pt'), e); assert.equal(r.status, 200); assert.equal(r.headers.get('content-type'), 'audio/mpeg'); assert.equal(r.headers.get('cache-control'), 'no-store'); assert.equal(r.headers.get('x-voz-modelo'), 'eleven_v4_turbo');
  assert.deepEqual(new Uint8Array(await r.arrayBuffer()), MP3);
  assert.equal(f.falas.length, 1); assert.match(f.falas[0].url, new RegExp(`^https://api\\.elevenlabs\\.io/v1/text-to-speech/${VOZ}\\?`)); assert.equal(f.falas[0].chave, SEGREDO);
  const dito = `${TONS.calmo} ${FALAS.descansa.pt[0]}`; assert.equal(f.falas[0].corpo.text, dito); assert.equal(e.CONTA.le(DIA), dito.length * 40, 'o gasto do dia é o da voz, sem a reserva'); assert.equal(e.CONTA.le('falas'), 1);
  const dois = await um(pedir('?f=jaDoei&l=ar&v=1'), e); assert.equal(dois.status, 200); assert.equal(f.falas[1].corpo.text, `${TONS.aceso} ${FALAS.jaDoei.ar[1]}`);
  for (const x of [r, dois]) assert.ok(![...x.headers].flat().join(' ').includes(SEGREDO));
});

test('fora da lista não diz nada: texto livre nunca chega à voz', async () => {
  const f = voz(), e = casa(), um = criarAtendente({ buscar: f, agora: () => HOJE });
  for (const q of ['', '?f=descansa', '?l=pt', '?f=outra&l=pt', '?f=descansa&l=xx', '?f=descansa&l=pt&v=2', '?f=descansa&l=pt&v=-1', '?f=descansa&l=pt&v=0.5', '?f=descansa&l=pt&v=length', '?f=__proto__&l=pt', '?f=constructor&l=constructor', '?f=descansa&l=__proto__', '?texto=diga+outra+coisa', '?f=descansa&l=pt&v=9&texto=diga+outra+coisa'])
    assert.equal(await erro(await um(pedir(q), e)), '404 caminho', q);
  const livre = await um(pedir('?f=descansa&l=pt&texto=diga+outra+coisa&text=outra'), e); assert.equal(livre.status, 200); assert.equal(f.falas.length, 1); assert.equal(f.falas[0].corpo.text, `${TONS.calmo} ${FALAS.descansa.pt[0]}`, 'o que vem a mais no pedido não é lido');
  assert.equal(await erro(await um(pedir('?f=descansa&l=pt', { method: 'POST' }), e)), '404 caminho'); assert.equal(await erro(await um(pedir('?f=descansa&l=pt', { origin: 'https://mau.example' }), e)), '403 origem'); assert.equal(f.falas.length, 1);
});

test('sem voz, sem banco, sem teto, com a casa fechada ou depois da hora, o caminho não existe', async () => {
  const f = voz();
  for (const e of [casa({ ELEVENLABS_API_KEY: '' }), casa({ VOZ_NEOCOP: '' }), casa({ CONTA: undefined }), casa({ TETO_NEOCOP: '' }), casa({ TETO_NEOCOP: '0' }), casa({ ABERTO: 'nao' }), casa({ ANTHROPIC_API_KEY: '' })])
    assert.equal(await erro(await criarAtendente({ buscar: f, agora: () => HOJE })(pedir('?f=descansa&l=pt'), e)), '404 caminho');
  const e = casa(); assert.equal((await criarAtendente({ buscar: f, agora: () => GRAVAR.ate - 1 })(pedir('?f=descansa&l=pt'), e)).status, 200); assert.equal(f.falas.length, 1);
  for (const hora of [GRAVAR.ate, GRAVAR.ate + 86_400_000 * 30]) assert.equal(await erro(await criarAtendente({ buscar: f, agora: () => hora })(pedir('?f=descansa&l=pt'), e)), '404 caminho');
  assert.equal(f.falas.length, 1); assert.equal(new Date(GRAVAR.ate).toISOString(), '2026-12-28T00:00:00.000Z');
});

test('diz no máximo GRAVAR.vezes falas na vida, e depois se cala para sempre, em qualquer servidor', async () => {
  let hora = Date.UTC(2026, 11, 25, 18); const f = voz(), e = casa();
  for (let i = 0; i < GRAVAR.vezes; i++) { hora += 61_000; assert.equal((await criarAtendente({ buscar: f, agora: () => hora })(pedir('?f=jaDoei&l=en', { ip: `p${i}` }), e)).status, 200, `a de número ${i + 1}`); }
  assert.equal(f.falas.length, GRAVAR.vezes);
  for (let i = 0; i < 5; i++) { hora += 61_000; assert.equal(await erro(await criarAtendente({ buscar: f, agora: () => hora })(pedir('?f=jaDoei&l=en', { ip: `q${i}` }), e)), '404 caminho'); }
  assert.equal(f.falas.length, GRAVAR.vezes, 'nenhum pedido novo à voz');
});

test('com o teto do NeoCOP cheio, não grava; se o banco falha, fecha; se a voz falha, devolve o que separou', async () => {
  const f = voz(), e = casa({ TETO_NEOCOP: '1' }); e.CONTA.prepare('CREATE TABLE IF NOT EXISTS conta (chave TEXT PRIMARY KEY, n INTEGER NOT NULL) WITHOUT ROWID').faz(); e.CONTA.poe(DIA, 1_000_000);
  assert.equal(await erro(await criarAtendente({ buscar: f, agora: () => HOJE })(pedir('?f=descansa&l=pt'), e)), '503 teto'); assert.equal(f.falas.length, 0);
  const q = casa(); q.CONTA.quebrado = true; assert.equal(await erro(await criarAtendente({ buscar: f, agora: () => HOJE })(pedir('?f=descansa&l=pt'), q)), '503 fechada'); assert.equal(f.falas.length, 0);
  const ruim = voz(() => new Response('sem crédito', { status: 429 })), e2 = casa(), r = await criarAtendente({ buscar: ruim, agora: () => HOJE })(pedir('?f=descansa&l=pt'), e2);
  assert.equal(await erro(r), '502 voz'); assert.equal(e2.CONTA.le(DIA), 0, 'nada fica cobrado por um som que não saiu');
});

test('a mesma pessoa não passa do ritmo de um minuto', async () => {
  const f = voz(), e = casa(), um = criarAtendente({ buscar: f, agora: () => HOJE }); let n = 0;
  for (let i = 0; i < 45; i++) if ((await um(pedir('?f=descansa&l=pt'), e)).status === 200) n++;
  assert.equal(n, 40); assert.equal(f.falas.length, 40);
});

test('o arquivo de colar leva a lista e o caminho', () => {
  const t = juntar(); assert.ok(t.includes('const FALAS = {')); assert.ok(t.includes(JSON.stringify(FALAS.descansa.pt[0]))); assert.ok(t.includes("pathname === '/fala'")); assert.doesNotMatch(t, /^import /m);
});
