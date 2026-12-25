// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Tests of the page side of the conversation and the pieces shared with the server.
import test from 'node:test'; import assert from 'node:assert/strict';
import { criarConversa, estaAberta } from './conversa.js'; import { cortar, frases, peneirar, eventos } from './pecas.js';
import { ENDERECO } from './endereco.js'; import { criarAtendente } from './atender.js';

const ev = (...l) => l.map(e => `data: ${JSON.stringify(e)}\n\n`).join(''), T = texto => ({ tipo: 'texto', texto }), FIM = { tipo: 'fim', motivo: 'vez', cortes: 0 }, TELA = { perigo: 'nenhum', situacao: 'pagamento', passo: 0, contato: ['golpe'] };
const montar = (respostas, mais) => {
  const visto = [], pedidos = []; const c = criarConversa({ endereco: 'https://x.test', lingua: 'pt', pais: 'br', aoTexto: t => visto.push(['texto', t]), aoMostrar: t => visto.push(['tela', t.situacao]), aoAcabar: f => visto.push(['fim', f.motivo]), aoFalhar: f => visto.push(['falha', f.codigo, f.apagar]),
    buscar: async (url, o) => { pedidos.push({ url, ...o, corpo: JSON.parse(o.body) }); const r = respostas.shift(); return typeof r === 'function' ? r(o) : r instanceof Response ? r : new Response(r); }, ...mais });
  return { c, visto, pedidos };
};
const presa = (antes = '') => o => new Response(new ReadableStream({ start(r) { if (antes) r.enqueue(new TextEncoder().encode(antes)); o.signal.addEventListener('abort', () => r.error(new Error('parou'))); } })), calma = () => new Promise(ok => setTimeout(ok, 5));

test('uma fala: o texto, a tela, o fim, e a memória da próxima vez', async () => {
  const { c, visto, pedidos } = montar([ev(T('Oi. '), T('Tudo.'), { tipo: 'tela', tela: TELA }, FIM), ev(T('Sim.'), FIM)]); c.lembrar('saudação');
  assert.equal(await c.dizer(' caí num golpe '), 'fim'); assert.deepEqual(visto, [['texto', 'Oi. '], ['texto', 'Tudo.'], ['tela', 'pagamento'], ['fim', 'vez']]); await c.dizer('e agora?');
  assert.deepEqual(pedidos[1].corpo, { lingua: 'pt', pais: 'br', turnos: [{ de: 'ia', texto: 'saudação' }, { de: 'pessoa', texto: 'caí num golpe' }, { de: 'ia', texto: 'Oi. Tudo.', tela: TELA }, { de: 'pessoa', texto: 'e agora?' }] }); assert.equal(pedidos[0].credentials, 'omit');
  c.turnos.push('mexido'); assert.equal(c.turnos.length, 5); c.esquecer(); assert.deepEqual(c.turnos, []);
});
test('toda falha chega à página com um código, e a fala não fica repetida na memória', async () => {
  for (const [r, codigo, apagar] of [[new Response('{"erro":"fechada"}', { status: 503 }), 'fechada', false], [new Response('<html>', { status: 502 }), 'fora', false], [ev(T('Oi.'), { tipo: 'erro', codigo: 'recusa' }), 'recusa', true], [ev(T('Oi.')), 'cortada', false], ['data: quebrado\n\n', 'rede', false], [() => { throw new TypeError('rede'); }, 'rede', false]]) {
    const { c, visto } = montar([r, ev(T('Voltei.'), FIM)]); assert.equal(await c.dizer('oi'), 'falha'); assert.deepEqual(visto.at(-1), ['falha', codigo, apagar]); assert.deepEqual(c.turnos, []); assert.equal(await c.dizer('oi'), 'fim'); assert.equal(c.turnos.length, 2);
  }
});
test('demora: sem o primeiro sinal, ou sem fim, a página é avisada', async () => {
  for (const [r, prazos] of [[presa(), { primeira: 10, inteira: 5000 }], [presa(ev(T('Oi.'))), { primeira: 5000, inteira: 20 }], [o => new Promise((_, nao) => o.signal.addEventListener('abort', () => nao(new Error('x')))), { primeira: 10, inteira: 5000 }]]) { const { c, visto } = montar([r], { prazos }); assert.equal(await c.dizer('oi'), 'falha'); assert.deepEqual(visto.at(-1), ['falha', 'demora', false]); }
});
test('a pessoa interrompe: nada mais chega, e o que já foi dito fica na memória', async () => {
  const { c, visto } = montar([presa(ev(T('Primeiro. '))), ev(T('Certo.'), FIM)]); const a = c.dizer('um'); await calma(); assert.equal(c.ocupada, true); assert.equal(await c.dizer('dois'), 'fim'); assert.equal(await a, 'parada');
  assert.deepEqual(visto, [['texto', 'Primeiro. '], ['texto', 'Certo.'], ['fim', 'vez']]); assert.deepEqual(c.turnos.map(t => t.texto), ['um', 'Primeiro.', 'dois', 'Certo.']);
});
test('menor de idade e limite encerram a conversa, mesmo se alguém interromper depois da tela', async () => {
  for (const motivo of ['crianca', 'limite']) { const { c, visto, pedidos } = montar([ev(T('Oi.'), { tipo: 'fim', motivo })]); await c.dizer('a'); assert.equal(c.encerrada, motivo); assert.equal(await c.dizer('b'), 'falha'); assert.equal(visto.at(-1)[1], 'encerrada'); assert.equal(pedidos.length, 1); c.esquecer(); assert.equal(c.encerrada, null); }
  for (const [quem, encerrada] of [['propria', 'crianca'], ['outra', 'crianca']]) { const { c } = montar([presa(ev(T('Oi.'), { tipo: 'tela', tela: { ...TELA, perigo: 'crianca', quem } }))]); c.dizer('a'); await calma(); c.parar(); assert.equal(c.encerrada, encerrada); }
});
test('fala vazia não sai; fala comprida demais volta para a pessoa', async () => { const { c, visto, pedidos } = montar([]); assert.equal(await c.dizer('  '), 'vazia'); assert.equal(await c.dizer('x'.repeat(1501)), 'falha'); assert.equal(visto[0][1], 'longa'); assert.equal(pedidos.length, 0); });
test('saber se está aberta: na dúvida, não está', async () => {
  const r = x => ({ endereco: 'https://x.test', buscar: async () => { if (!x) throw new Error(); return new Response(x); } }); assert.equal(await estaAberta(r('{"aberto":true}')), true); for (const x of ['{"aberto":"true"}', '{}', 'x', null]) assert.equal(await estaAberta(r(x)), false);
  const preso = { endereco: 'https://x.test', prazo: 10, buscar: (_, o) => new Promise((_, nao) => o.signal.addEventListener('abort', () => nao(new Error()))) }, vivo = setTimeout(() => {}, 1000); assert.equal(await estaAberta(preso), false); clearTimeout(vivo);
});
test('sem endereço, a casa está fechada e nenhum pedido sai', async () => {
  assert.ok(ENDERECO === '' || /^https:\/\/[a-z0-9.-]+[a-z]$/.test(ENDERECO), 'vazio, ou https sem barra no fim');
  const { c, visto, pedidos } = montar([], { endereco: '' }); assert.equal(await estaAberta({ endereco: '', buscar: () => assert.fail('pediu') }), false); assert.equal(await c.dizer('oi'), 'falha'); assert.deepEqual(visto, [['falha', 'fechada', false]]); assert.equal(pedidos.length, 0);
});
test('a página e o servidor falam a mesma língua', async () => {
  const api = async () => new Response(['{"type":"content_block_start","content_block":{"type":"text","text":""}}', '{"type":"content_block_delta","delta":{"type":"text_delta","text":"Estou ouvindo."}}', '{"type":"message_delta","delta":{"stop_reason":"end_turn"}}', '{"type":"message_stop"}'].map(d => `data: ${d}\n\n`).join(''));
  const { c, visto } = montar([], { buscar: (u, o) => criarAtendente({ buscar: api })(new Request(u, { method: 'POST', body: o.body, headers: { ...o.headers, origin: 'http://localhost:8080' } }), { ABERTO: 'sim', ANTHROPIC_API_KEY: 'x' }) }); assert.equal(await c.dizer('oi'), 'fim'); assert.deepEqual(visto, [['texto', 'Estou ouvindo.'], ['fim', 'vez']]);
});
test('as frases são cortadas em toda escrita da casa', () => {
  assert.deepEqual(cortar('Oi. Tudo'), ['Oi.', ' Tudo']); assert.deepEqual(cortar('O valor 14.1'), ['', 'O valor 14.1']); assert.deepEqual(frases('你好。你在听吗？好'), ['你好。', '你在听吗？', '好']); assert.deepEqual(frases('مرحبا؟ نعم.'), ['مرحبا؟', 'نعم.']); assert.deepEqual(frases('ٹھیک ہے۔ سنیں'), ['ٹھیک ہے۔', 'سنیں']); assert.deepEqual(frases('ठीक है। सुनिए। '), ['ठीक है।', 'सुनिए।']); assert.deepEqual(frases('… . '), []);
});
test('a peneira: corta telefone e link em toda escrita, e deixa o resto em paz', () => {
  for (const x of ['190', '1 9 0', '+55 (11) 98888-7777', '٩١١', '१००', 'http://a.b', 'www.a.b', ['a', 'b.com'].join('@'), 'golpe.com', 'gov.br/x', 'bc1qexemplodeendereco', '14.155']) assert.equal(peneirar(`Veja ${x} agora`).limpo, 'Veja … agora', x);
  for (const x of ['Você tem 18 anos?', 'Espere 24 horas.', 'A OpenPOL é uma IA.', 'Passo 1, depois 2.', 'Tudo bem?Sim']) assert.deepEqual(peneirar(x), { limpo: x, cortes: 0 });
});
test('o leitor de eventos aguenta letra partida, fim de linha do Windows e corte no meio', async () => {
  const b = new TextEncoder().encode('event: x\r\ndata: {"a":"é😀"}\r\n\r\n: nota\n\ndata: {"b":1}'), l = []; for await (const e of eventos(new ReadableStream({ start(c) { for (const x of b) c.enqueue(Uint8Array.of(x)); c.close(); } }))) l.push(e); assert.deepEqual(l, [{ a: 'é😀' }]);
});

test('no NeoCOP a página pede o som e recebe cada frase na ordem; quem não pede não manda nada a mais', async () => {
  const sons = [], { c, pedidos, visto } = montar([ev(T('Oi.'), { tipo: 'som', n: 0, audio: 'AAAA' }, { tipo: 'tela', tela: { lugar: 'manifesto', vai: 'manifesto/', pagina: false } }, { tipo: 'som', n: 1, falhou: true }, { ...FIM, custo: 70 }), ev(T('Oi.'), FIM)], { caminho: '/neocop', querVoz: () => pedidos.length === 0, aoSom: s => sons.push(s) });
  assert.equal(await c.dizer('quem é você?'), 'fim'); assert.equal(pedidos[0].url, 'https://x.test/neocop'); assert.equal(pedidos[0].corpo.voz, true); assert.deepEqual(sons, [{ n: 0, audio: 'AAAA', falhou: false }, { n: 1, audio: undefined, falhou: true }]);
  assert.deepEqual(c.turnos.at(-1).tela, { lugar: 'manifesto', vai: 'manifesto/', pagina: false }); assert.equal(await c.dizer('e agora?'), 'fim'); assert.ok(!('voz' in pedidos[1].corpo)); assert.ok(visto.length);
});
test('a pergunta do estado serve às três luzes: a Delegacia, o NeoCOP e a voz', async () => {
  const buscar = async () => new Response(JSON.stringify({ aberto: false, neocop: true, voz: true })), em = { endereco: 'https://x.test', buscar };
  assert.equal(await estaAberta(em), false); assert.equal(await estaAberta({ ...em, sala: 'neocop' }), true); assert.equal(await estaAberta({ ...em, sala: 'voz' }), true); assert.equal(await estaAberta({ ...em, sala: 'toString' }), false);
});

test('no NeoCOP a página que sabe conduzir pede passos e conta onde a pessoa está', async () => {
  const telas = [], { c, pedidos } = montar([ev(T('Veja.'), { tipo: 'tela', tela: { lugar: 'plano', vai: 'plano/', pagina: false } }, T(' Maior.'), { tipo: 'tela', tela: { faz: 'expandir' } }, FIM), ev(T('Oi.'), FIM)], { caminho: '/neocop', passos: true, aqui: () => ({ onde: 'plano', painel: 'aberto' }), aoMostrar: t => telas.push(t) });
  assert.equal(await c.dizer('me mostra o plano'), 'fim'); assert.equal(pedidos[0].corpo.passos, true); assert.deepEqual(pedidos[0].corpo.aqui, { onde: 'plano', painel: 'aberto' }); assert.deepEqual(telas, [{ lugar: 'plano', vai: 'plano/', pagina: false }, { faz: 'expandir' }]);
  const sem = montar([ev(T('Oi.'), FIM)], { caminho: '/neocop' }); await sem.c.dizer('oi'); assert.ok(!('passos' in sem.pedidos[0].corpo) && !('aqui' in sem.pedidos[0].corpo));
});

test('a conversa começa das falas que a página guardou, e cada texto chega com o tom e o número do som', async () => {
  const vistos = [], guardadas = [{ de: 'pessoa', texto: 'o que é o plano?' }, { de: 'ia', texto: 'São oito etapas.', tela: { lugar: 'plano', vai: 'plano/', pagina: false } }, { de: 'outro', texto: 'x' }, { de: 'ia', texto: '  ' }, null, { de: 'pessoa', texto: 7 }];
  const { c, pedidos } = montar([ev({ tipo: 'texto', texto: 'Sigo daqui.', tom: 'doce', som: 0 }, FIM)], { caminho: '/neocop', turnos: guardadas, aoTexto: (t, mais) => vistos.push([t, mais]) });
  assert.equal(c.turnos.length, 2); assert.equal(await c.dizer('e a etapa três?'), 'fim'); assert.deepEqual(pedidos[0].corpo.turnos.map(t => t.texto), ['o que é o plano?', 'São oito etapas.', 'e a etapa três?']); assert.deepEqual(pedidos[0].corpo.turnos[1].tela, guardadas[1].tela);
  assert.deepEqual(vistos, [['Sigo daqui.', { tom: 'doce', som: 0, cena: undefined }]]); guardadas[1].tela.lugar = 'mexido'; assert.equal(c.turnos[1].tela.lugar, 'plano', 'a conversa não divide a lista com a página');
  assert.equal(montar([], { turnos: 'torto' }).c.turnos.length, 0);
});

test('a página diz onde a pessoa está uma vez só por pedido', async () => {
  let vezes = 0; const { c, pedidos } = montar([ev(T('Oi.'), FIM)], { caminho: '/neocop', aqui: () => (++vezes === 1 ? { onde: 'plano', selecionou: 'um trecho' } : null) });
  await c.dizer('o que é isto?'); assert.equal(vezes, 1); assert.deepEqual(pedidos[0].corpo.aqui, { onde: 'plano', selecionou: 'um trecho' });
});
