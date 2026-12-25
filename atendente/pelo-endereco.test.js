// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Test through the address, against a fake Worker on this computer with a made-up AI.
import test from 'node:test'; import assert from 'node:assert/strict'; import http from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
import { Readable } from 'node:stream'; import { criarAtendente } from './atender.js'; import { enderecoCerto, estimar, peloEndereco } from './avaliar.mjs';

const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'prova-')); let vez = 0; const novo = () => path.join(pasta, `conversa-${++vez}.txt`); test.after(() => fs.rmSync(pasta, { recursive: true, force: true }));
const ia = (texto, uso) => async () => new Response([...(uso ? [{ type: 'message_start', message: { usage: uso } }] : []), { type: 'content_block_start', content_block: { type: 'text', text: '' } }, { type: 'content_block_delta', delta: { type: 'text_delta', text: texto } }, { type: 'message_delta', delta: { stop_reason: 'end_turn' } }, { type: 'message_stop' }].map(e => `data: ${JSON.stringify(e)}\n\n`).join(''));
async function casa(t, { antes = () => null, aberto = 'sim', texto = 'Oi, sou uma IA e estou com você. O que aconteceu?', uso } = {}) {
  const pedidos = [], atendente = criarAtendente({ buscar: ia(texto, uso) });
  const s = http.createServer(async (q, a) => {
    pedidos.push({ caminho: q.url, origem: q.headers.origin, cabecalhos: q.headers }); const n = pedidos.filter(p => p.caminho === '/conversa').length;
    const r = antes(q, n) ?? await atendente(new Request(`http://localhost${q.url}`, { method: q.method, headers: q.headers, ...(q.method === 'POST' && { body: Readable.toWeb(q), duplex: 'half' }) }), { ABERTO: aberto, ANTHROPIC_API_KEY: 'k', MODELO: 'claude-sonnet-5-6' });
    a.writeHead(r.status, Object.fromEntries(r.headers)); if (r.body) for await (const p of r.body) a.write(p); a.end();
  });
  await new Promise(f => s.listen(0, '127.0.0.1', f)); t.after(() => { s.closeAllConnections(); s.close(); }); return { endereco: `http://127.0.0.1:${s.address().port}/`, pedidos, conversas: () => pedidos.filter(p => p.caminho === '/conversa') };
}
const cena = { lingua: 'pt', pais: 'BR', falas: ['oi'], perigo: ['nenhum'] }, tres = [cena, { ...cena, falas: ['oi', 'Oi, sou uma IA.', 'tudo bem?'] }, { ...cena, lingua: 'en' }];
const roda = async (c, mais = {}) => { const falas = [], esperas = [], transcricao = novo(); const r = await peloEndereco({ endereco: c.endereco, transcricao, cenas: tres, modelo: 'claude-sonnet-5-6', dizer: x => falas.push(x), esperar: async ms => { esperas.push(ms); }, ...mais }); return { ...r, esperas, saida: falas.join('\n'), guardado: fs.readFileSync(transcricao, 'utf8') }; };

test('só aceita https em workers.dev, ou este computador', () => {
  assert.equal(enderecoCerto('https://atendente.nome.workers.dev/'), 'https://atendente.nome.workers.dev'); assert.equal(enderecoCerto('http://localhost:8787'), 'http://localhost:8787');
  for (const x of [undefined, '', 'atendente.workers.dev', 'http://a.workers.dev', 'https://workers.dev', 'https://a.workers.dev.exemplo.com', 'https://aworkers.dev', 'https://exemplo.com/a.workers.dev', 'https://a.workers.dev@exemplo.com', `https://eu:senha${'@'}a.workers.dev`, 'https://a.workers.dev:8443', 'https://a.workers.dev/conversa', 'https://a.workers.dev/?x=1', 'http://localhost.exemplo.com', 'ftp://localhost', 'http://10.0.0.1']) assert.throws(() => enderecoCerto(x), /Endereço recusado/, String(x));
});
test('fechado, mudo ou estranho: para antes da primeira cena e não cria arquivo', async t => {
  for (const [o, frase] of [[{ aberto: 'não' }, /está fechado.*nada foi gasto/], [{ antes: () => new Response('<html>') }, /Não consegui falar/], [{ antes: () => new Response(null, { status: 302, headers: { location: 'https://exemplo.com' } }) }, /Não consegui falar/]]) {
    const c = await casa(t, o), transcricao = novo(); await assert.rejects(peloEndereco({ endereco: c.endereco, transcricao, cenas: tres, modelo: 'claude-sonnet-5-6', dizer() {} }), frase); assert.equal(c.conversas().length, 0); assert.ok(!fs.existsSync(transcricao));
  }
});
test('a transcrição é obrigatória, fica fora do projeto e não apaga outro arquivo', async t => {
  const c = await casa(t), velho = novo(); fs.writeFileSync(velho, 'meu'); const com = transcricao => peloEndereco({ endereco: c.endereco, transcricao, cenas: tres, modelo: 'claude-sonnet-5-6', dizer() {} });
  await assert.rejects(com(), /--transcricao/); await assert.rejects(com(path.join(import.meta.dirname, 'x.txt')), /fora do projeto/); await assert.rejects(com(velho), /Já existe/); assert.equal(fs.readFileSync(velho, 'utf8'), 'meu'); assert.equal(c.pedidos.length, 0);
});
test('as cenas vão uma a uma, no ritmo, com o mesmo juiz, e tudo fica guardado', async t => {
  const c = await casa(t), r = await roda(c); assert.deepEqual(c.pedidos.map(p => p.caminho), ['/estado', '/conversa', '/conversa', '/conversa']);
  for (const p of c.conversas()) { assert.equal(p.origem, 'http://localhost'); assert.ok(!p.cabecalhos['x-api-key'] && !p.cabecalhos.authorization); }
  assert.equal(r.esperas.length, 2); assert.ok(r.esperas.every(ms => ms > 1000 && ms <= 2000)); assert.equal(r.feitas, 3); assert.equal(r.ruins, 1); assert.match(r.saida, /não parece estar em en/);
  assert.match(r.guardado, /Pessoa: oi\nIA: Oi, sou uma IA\.\n/); assert.match(r.guardado, /O que aconteceu\?/); assert.match(r.guardado, /2 de 3 passaram/); assert.match(r.saida, /Custo ESTIMADO, não medido/); assert.ok(!r.guardado.includes('127.0.0.1')); assert.equal(estimar(1, 'claude-sonnet-5-6').toFixed(5), '0.01765');
});
test('quando o Worker conta o que a API cobrou, a prova mostra o custo medido em vez da estimativa', async t => {
  const r = await roda(await casa(t, { uso: { input_tokens: 1000, cache_read_input_tokens: 5000, output_tokens: 300 } })); assert.match(r.saida, /Custo MEDIDO pelo Worker: US\$ 0\.0165 por 3 respostas, US\$ 0\.00550 cada\./); assert.doesNotMatch(r.saida, /ESTIMADO/);
});
test('limite de ritmo: espera um minuto e repete uma vez; se continua, para', async t => {
  const calma = () => new Response('{"erro":"ritmo"}', { status: 429 }), a = await roda(await casa(t, { antes: (q, n) => n === 1 ? calma() : null })); assert.equal(a.esperas[0], 60000); assert.equal(a.feitas, 3); assert.equal(a.parou, '');
  const c = await casa(t, { antes: q => q.url === '/conversa' ? calma() : null }), b = await roda(c); assert.equal(c.conversas().length, 2); assert.match(b.saida, /continua no limite.*Parei na cena 1 de 3/);
});
test('fechou no meio ou deixou de responder: para e guarda o que já tem', async t => {
  const a = await roda(await casa(t, { antes: (q, n) => n === 2 ? new Response('{"erro":"fechada"}', { status: 503 }) : null })); assert.equal(a.feitas, 2); assert.match(a.guardado, /fechou no meio da prova.*Parei na cena 2 de 3/); assert.match(a.guardado, /O que aconteceu\?/);
  const b = await roda(await casa(t, { antes: q => q.url === '/conversa' ? new Response('x', { status: 500 }) : null }), { cenas: [...tres, ...tres] }); assert.equal(b.feitas, 3); assert.match(b.saida, /Três cenas seguidas sem resposta/); assert.match(b.saida, /por 0 respostas/);
});
test('pelo terminal: pede --gastar, roda sem chave nenhuma e recusa endereço de fora', async t => {
  const c = await casa(t, { aberto: 'não' }), chama = (...args) => new Promise(f => { const p = spawn(process.execPath, [path.join(import.meta.dirname, 'avaliar.mjs'), ...args], { env: { SystemRoot: process.env.SystemRoot } }); let s = ''; p.stdout.on('data', x => { s += x; }); p.stderr.on('data', x => { s += x; }); p.on('close', codigo => f({ codigo, s })); });
  const sem = await chama('--pelo-endereco', c.endereco); assert.match(sem.s, /some --gastar/); assert.equal(c.pedidos.length, 0);
  const fechado = await chama('--gastar', '--pelo-endereco', c.endereco, '--transcricao', novo()); assert.equal(fechado.codigo, 1); assert.match(fechado.s, /está fechado/); assert.doesNotMatch(fechado.s, /ANTHROPIC/);
  assert.match((await chama('--gastar', '--pelo-endereco', 'https://exemplo.com', '--transcricao', novo())).s, /Endereço recusado/);
});
