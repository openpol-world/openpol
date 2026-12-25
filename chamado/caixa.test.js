// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Tests of the public accounts: correct sums, change is not income, nothing is requested while the vault is closed.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { livro, registrosDe, escrever, cotacao } from './caixa.mjs'; import { LIVRO } from './livro.js'; import { semSaida } from './contas.js'; import { PUBLICACAO } from './publicacao.js';
const de = (e, value) => ({ prevout: { scriptpubkey_address: e, value } }), para = (e, value) => ({ scriptpubkey_address: e, value }), ok = d => ({ confirmed: true, block_time: d });
const ENTRA = { txid: 'a1', status: ok(1000), vin: [de('fora', 900)], vout: [para('cofre', 700), para('fora', 190)] }, SAI = { txid: 'b2', status: ok(2000), vin: [de('cofre', 700)], vout: [para('loja', 250), para('troco', 440)] }, ESPERA = { txid: 'c3', status: { confirmed: false }, vin: [de('fora', 50)], vout: [para('cofre', 40)] };
test('o troco volta para o cofre e não vira doação; a mesma linha lida duas vezes conta uma', () => { const l = livro(['cofre', 'troco'], [ENTRA, SAI, SAI, ESPERA], 'agora'); assert.deepEqual([l.entrou, l.saiu, l.entrou - l.saiu], [700, 260, 440]); assert.deepEqual(l.linhas.map(x => [x.id, x.valor]), [['c3', 40], ['b2', -260], ['a1', 700]]); assert.equal(l.linhas[0].quando, null); assert.equal(l.esperando, 40, 'o que ainda não confirmou aparece à parte'); });
test('com mais de 25 registros, lê todos; se um leitor não responde, usa o outro', async () => {
  const muitos = Array.from({ length: 30 }, (_, i) => ({ ...ENTRA, txid: `t${i}` })), pedidos = [], busca = async u => { pedidos.push(u); if (u.startsWith('https://mempool')) return { ok: false, status: 503 }; return { ok: true, json: async () => u.endsWith('/txs') ? muitos.slice(0, 25) : muitos.slice(25) }; };
  assert.equal((await registrosDe('cofre', busca)).length, 30); assert.match(pedidos.at(-1), /chain\/t24$/); await assert.rejects(registrosDe('cofre', async () => ({ ok: false, status: 500 })), /500/);
});
test('com o cofre fechado, o caixa é zero e nada é perguntado', async () => { let vezes = 0; assert.equal(await escrever('nada', null, async () => { vezes++; }), null); assert.equal(vezes, 0); if (!PUBLICACAO.cofre) assert.deepEqual(LIVRO, { lido: null, cotacao: null, esperando: 0, entrou: 0, saiu: 0, linhas: [] }); });
test('"ainda não teve nenhuma saída" vale até a primeira saída, e some sozinha', () => {
  assert.ok(semSaida(livro(['cofre'], [], 'agora'))); assert.ok(semSaida(livro(['cofre'], [ENTRA], 'agora'))); assert.equal(semSaida(livro(['cofre', 'troco'], [ENTRA, SAI], 'agora')), false); assert.equal(semSaida(livro(['cofre'], [ENTRA, { ...SAI, status: { confirmed: false } }], 'agora')), false);
});
test('a cotação é só uma ideia do tamanho: sem ela, o caixa sai do mesmo jeito', async () => {
  assert.deepEqual(await cotacao(async () => ({ ok: true, json: async () => ({ time: 1000, USD: 90000 }) })), { dolar: 90000, quando: '1970-01-01T00:16:40.000Z' });
  assert.equal(await cotacao(async () => { throw new Error('fora do ar'); }), null); assert.equal(await cotacao(async () => ({ ok: false })), null);
});
test('no primeiro dia, sem nenhuma doação, o caixa é escrito em zero e o robô não falha, mesmo sem cotação', async () => {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'caixa-')), 'livro.mjs'), l = await escrever(f, { endereco: 'cofre' }, async u => /prices/.test(u) ? { ok: false } : { ok: true, json: async () => [] });
  assert.deepEqual([l.entrou, l.saiu, l.esperando, l.linhas, l.cotacao], [0, 0, 0, [], null]); assert.match(fs.readFileSync(f, 'utf8'), /export const LIVRO = \{/); assert.ok(semSaida(l));
});
test('com o registro público fora do ar, nada é escrito: a página segue com a última leitura', async () => {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'caixa-')), 'livro.mjs'); fs.writeFileSync(f, 'a leitura de antes'); await assert.rejects(escrever(f, { endereco: 'cofre' }, async () => ({ ok: false, status: 503 })), /503/);
  assert.equal(fs.readFileSync(f, 'utf8'), 'a leitura de antes'); fs.rmSync(path.dirname(f), { recursive: true });
});
test('o caixa escrito é um arquivo que a página consegue ler', async () => { const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'caixa-')), 'livro.mjs'); await escrever(f, { endereco: 'cofre' }, async () => ({ ok: true, json: async () => [ENTRA] })); assert.equal((await import(`file://${f.replaceAll('\\', '/')}`)).LIVRO.entrou, 700); fs.rmSync(path.dirname(f), { recursive: true }); });
