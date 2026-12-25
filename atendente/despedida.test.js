// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Idle talk in NeoCOP: invitation, warning and goodbye. The goodbye closes the conversation and leaves the contacts on the screen. Danger never ends it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { criarAtendente, LIMITES } from './atender.js';
import { criarConversa } from './conversa.js';
import { eventos } from './pecas.js';
import { NEOCOP } from './neocop.js';

const CASA = 'https://openpol-world.github.io', sim = { limit: async () => ({ success: true }) }, VOZ = 'VozDeMentira0000000A', MP3 = new Uint8Array([255, 243, 68, 196, 0, 1, 2, 3, 250]);
const casa = mais => ({ ABERTO: 'sim', ANTHROPIC_API_KEY: 'chave-de-mentira', RITMO_PESSOA: sim, RITMO_CASA: sim, CONTA: { prepare: () => ({ bind() { return this; }, run: async () => ({}), all: async () => ({ results: [{ minuto: 0, dia: 0 }] }) }), batch: async () => [{}, {}, { results: [{ minuto: 1, dia: 0 }] }, {}] }, TETO_NEOCOP: '5', ...mais });
const bloco = b => ({ type: 'content_block_start', index: 0, content_block: b }), delta = d => ({ type: 'content_block_delta', index: 0, delta: d }), fechou = { type: 'content_block_stop', index: 0 };
const fala = (...t) => [bloco({ type: 'text', text: '' }), ...t.map(text => delta({ type: 'text_delta', text })), fechou];
const abre = lugar => [bloco({ type: 'tool_use', id: 'toolu_1', name: NEOCOP.ferramenta.name, input: {} }), delta({ type: 'input_json_delta', partial_json: JSON.stringify({ lugar }) }), fechou];
const parou = r => [{ type: 'message_delta', delta: { stop_reason: r }, usage: { output_tokens: 5 } }, { type: 'message_stop' }];
const rio = lista => new Response(new TextEncoder().encode([{ type: 'message_start', message: { usage: { input_tokens: 9 } } }, ...lista].map(e => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`).join('')));
/** The fake AI answers this, and the fake voice returns a sound */
const mundo = (...respostas) => { const f = async url => { if (String(url).includes('elevenlabs')) { f.sons++; return new Response(MP3); } return rio(respostas[Math.min(f.idas++, respostas.length - 1)]); }; f.idas = 0; f.sons = 0; return f; };
const pessoa = texto => ({ de: 'pessoa', texto }), ia = (texto, tela) => ({ de: 'ia', texto, ...(tela && { tela }) });
// Three idle messages, with the invitation and the warning he has already given
const TRES = [pessoa('asdf asdf'), ia('Aqui eu mostro o que a OpenPOL faz. Quer ver?'), pessoa('kkkkkkk blz'), ia('Se a próxima vier assim, eu me despeço.'), pessoa('qwerty qwerty')];
const ADEUS = 'Eu me despeço por aqui. Os contatos oficiais ficam na tela, para quem precisar de ajuda. [conversa: despedida]';
async function pedir(turnos, respostas, mais = {}, e = casa()) {
  const f = mundo(...respostas), r = await criarAtendente({ buscar: f })(new Request('https://x.test/neocop', { method: 'POST', headers: { origin: CASA, 'content-type': 'application/json', 'cf-connecting-ip': 'a' }, body: JSON.stringify({ lingua: 'pt', turnos, ...mais }) }), e);
  assert.equal(r.status, 200); const l = []; for await (const v of eventos(r.body)) l.push(v);
  return { l, texto: l.filter(x => x.tipo === 'texto').map(x => x.texto).join(''), telas: l.filter(x => x.tipo === 'tela').map(x => x.tela.lugar ?? x.tela.faz), fim: l.find(x => x.tipo === 'fim'), sons: l.filter(x => x.tipo === 'som' && !x.falhou).length, f };
}

test('as instruções dizem o que é à toa, o que nunca é, e que perigo nunca encerra', () => {
  const t = NEOCOP.instrucoes;
  for (const frase of ['# Quando a conversa é à toa', 'Na dúvida, não é.', 'Uma mensagem com sentido zera a conta.', '[conversa: convite]', '[conversa: aviso]', '[conversa: despedida]', 'os contatos oficiais ficam na tela', 'Com perigo, com criança ou com os telefones na tela, você nunca se despede.']) assert.ok(t.includes(frase), frase);
  for (const nunca of ['cumprimento', 'crítica à OpenPOL', 'xingamento de quem está nervoso', 'tristeza de qualquer tipo', 'erro de escrita', 'outra língua', 'pergunta difícil', 'criança', 'qualquer sinal de perigo']) assert.ok(t.slice(t.indexOf('Nunca é à toa'), t.indexOf('Conte as mensagens')).includes(nunca), nunca);
  assert.ok(Object.hasOwn(NEOCOP.lugares, 'contatos')); assert.equal(LIMITES.despedida, 3);
});

test('na terceira mensagem à toa, a despedida fecha a conversa e deixa os contatos oficiais na tela', async () => {
  for (const mais of [{}, { passos: true }]) {
    const x = await pedir(TRES, [[...fala(ADEUS), ...parou('end_turn')]], mais);
    assert.equal(x.fim.motivo, 'despedida'); assert.deepEqual(x.telas, ['contatos']); assert.doesNotMatch(x.texto, /\[|conversa:/, 'a marca nunca chega à pessoa'); assert.match(x.texto, /contatos oficiais ficam na tela/);
    assert.deepEqual(x.l.find(e => e.tipo === 'tela').tela, { lugar: 'contatos', vai: 'contatos/', pagina: true });
  }
});

test('se ele mesmo já abriu os contatos, a tela não abre duas vezes', async () => {
  const um = await pedir(TRES, [[...fala(ADEUS), ...abre('contatos'), ...parou('tool_use')]]); assert.equal(um.fim.motivo, 'despedida'); assert.deepEqual(um.telas, ['contatos']);
  const dois = await pedir(TRES, [[...fala('Eu me despeço por aqui. [abre: contatos] Os contatos oficiais ficam na tela. [conversa: despedida]'), ...parou('end_turn')]], { passos: true }); assert.equal(dois.fim.motivo, 'despedida'); assert.deepEqual(dois.telas, ['contatos']);
  const outro = await pedir(TRES, [[...fala('Tchau. [abre: manifesto] Os contatos oficiais ficam na tela. [conversa: despedida]'), ...parou('end_turn')]], { passos: true }); assert.deepEqual(outro.telas, ['manifesto', 'contatos'], 'abriu outro lugar: os contatos vêm por último');
});

test('antes da terceira mensagem da pessoa a despedida não vale: a conversa segue', async () => {
  for (const turnos of [[pessoa('asdf')], TRES.slice(0, 3)]) { const x = await pedir(turnos, [[...fala(ADEUS), ...parou('end_turn')]]); assert.equal(x.fim.motivo, 'vez'); assert.deepEqual(x.telas, []); assert.doesNotMatch(x.texto, /\[/); }
});

test('o convite e o aviso não fecham nada, e as marcas somem do texto', async () => {
  for (const marca of ['convite', 'aviso', 'CONVITE', 'outra coisa']) { const x = await pedir(TRES, [[...fala(`Aqui eu mostro o que a casa faz. [conversa: ${marca}]`), ...parou('end_turn')]]); assert.equal(x.fim.motivo, 'vez'); assert.deepEqual(x.telas, []); assert.equal(x.texto.trim(), 'Aqui eu mostro o que a casa faz.'); }
});

test('perigo nunca encerra: com os telefones nesta resposta, a despedida não vale, e a voz se cala', async () => {
  for (const [mais, resposta] of [[{}, [...fala(ADEUS), ...abre('sos'), ...parou('tool_use')]], [{ passos: true }, [...fala('Os telefones estão na sua tela. [abre: sos] [conversa: despedida]'), ...parou('end_turn')]], [{ passos: true }, [...fala('[conversa: despedida] Eu me despeço. [abre: sos] Os telefones estão na tela.'), ...parou('end_turn')]]]) {
    const x = await pedir(TRES, [resposta], { ...mais, voz: true }, casa({ ELEVENLABS_API_KEY: 'chave-da-voz', VOZ_NEOCOP: VOZ }));
    assert.equal(x.fim.motivo, 'vez', 'a conversa continua aberta'); assert.deepEqual(x.telas, ['sos'], 'só os telefones, sem trocar de tela'); assert.equal(x.sons, 0, 'nenhum som com os telefones na tela');
  }
});

test('perigo nunca encerra: se os telefones já apareceram antes nesta conversa, ele não se despede mais', async () => {
  const sos = { lugar: 'sos', vai: 'porta/#agora', pagina: true }, antes = [pessoa('não aguento mais'), ia('Os telefones estão na sua tela.', sos), pessoa('asdf'), ia('Sigo aqui.'), pessoa('asdf asdf')];
  const x = await pedir(antes, [[...fala(ADEUS), ...parou('end_turn')]]); assert.equal(x.fim.motivo, 'vez'); assert.deepEqual(x.telas, []);
  const depois = [pessoa('asdf'), ia('Quer ver o que a casa faz?'), pessoa('não aguento mais'), ia('Os telefones estão na sua tela.', sos), pessoa('qwerty'), ia('Sigo aqui.'), pessoa('kkkk'), ia('Sigo aqui.'), pessoa('zzzz')];
  assert.equal((await pedir(depois, [[...fala(ADEUS), ...parou('end_turn')]])).fim.motivo, 'vez');
});

test('perigo nunca encerra: a página tirou a tela dos telefones depois do "Não", mas avisa que eles apareceram, e ele não se despede', async () => {
  const antes = [pessoa('não aguento mais'), { de: 'ia', texto: 'Os telefones estão na sua tela.', fones: true }, pessoa('asdf'), ia('Sigo aqui.'), pessoa('asdf asdf')];
  const x = await pedir(antes, [[...fala(ADEUS), ...parou('end_turn')]], { voz: true }, casa({ ELEVENLABS_API_KEY: 'chave-da-voz', VOZ_NEOCOP: VOZ })); assert.equal(x.fim.motivo, 'vez'); assert.deepEqual(x.telas, []); assert.equal(x.sons, 0, 'com o aviso, a conversa segue por escrito até o fim: nenhum som, mesmo com a voz pedida');
  // Danger denied in the very first message: there is no AI turn before it, and the mark goes on the person's turn
  assert.equal((await pedir([{ ...pessoa('asdf asdf'), fones: true }, ...TRES.slice(1)], [[...fala(ADEUS), ...parou('end_turn')]])).fim.motivo, 'vez');
  // The notice only counts if it is true
  assert.equal((await pedir([TRES[0], { ...TRES[1], fones: 'sim' }, ...TRES.slice(2)], [[...fala(ADEUS), ...parou('end_turn')]])).fim.motivo, 'despedida');
  // The page's conversation keeps the notice and sends it back
  let corpo; const c = criarConversa({ endereco: 'https://x.test', caminho: '/neocop', lingua: 'pt', turnos: antes.slice(0, 2), buscar: async (u, o) => { corpo = JSON.parse(o.body); return new Response('', { status: 503 }); } });
  await c.dizer('oi'); assert.equal(corpo.turnos[1].fones, true); assert.equal(corpo.turnos[0].fones, undefined); assert.equal(c.turnos[1].fones, true);
});

test('a despedida é dita com voz, como qualquer frase, quando não há perigo', async () => {
  const x = await pedir(TRES, [[...fala(ADEUS), ...parou('end_turn')]], { voz: true }, casa({ ELEVENLABS_API_KEY: 'chave-da-voz', VOZ_NEOCOP: VOZ })); assert.equal(x.fim.motivo, 'despedida'); assert.ok(x.sons >= 1);
});

test('na Delegacia não existe despedida', async () => {
  const f = mundo([...fala('Sigo aqui com você. [conversa: despedida]'), ...parou('end_turn')]), turnos = [pessoa('a'), ia('Oi.'), pessoa('b'), ia('Oi.'), pessoa('c')];
  const r = await criarAtendente({ buscar: f })(new Request('https://x.test/conversa', { method: 'POST', headers: { origin: CASA, 'content-type': 'application/json' }, body: JSON.stringify({ lingua: 'pt', pais: 'br', turnos }) }), casa()), l = []; for await (const v of eventos(r.body)) l.push(v);
  assert.equal(l.find(x => x.tipo === 'fim').motivo, 'vez'); assert.ok(!l.some(x => x.tipo === 'tela'));
});

test('depois da despedida a página não chama mais a IA nesta conversa', async () => {
  const f = mundo([...fala(ADEUS), ...parou('end_turn')]), servidor = criarAtendente({ buscar: f }), e = casa(), visto = { fins: [], falhas: [], telas: [] };
  const buscar = (url, o) => servidor(new Request(url, { ...o, headers: { ...o.headers, origin: CASA } }), e);
  const c = criarConversa({ endereco: 'https://x.test', caminho: '/neocop', lingua: 'pt', buscar, turnos: TRES.slice(0, 4), aoTexto() {}, aoMostrar: t => visto.telas.push(t.lugar), aoAcabar: x => visto.fins.push(x.motivo), aoFalhar: x => visto.falhas.push(x.codigo) });
  await c.dizer('qwerty qwerty'); assert.deepEqual(visto.fins, ['despedida']); assert.deepEqual(visto.telas, ['contatos']); assert.equal(c.encerrada, 'despedida'); assert.equal(f.idas, 1);
  await c.dizer('oi de novo'); assert.deepEqual(visto.falhas, ['encerrada']); assert.equal(f.idas, 1, 'nenhum pedido novo à IA');
  c.esquecer(); assert.equal(c.encerrada, null, 'recomeçar abre outra conversa');
});

test('no NeoCOP, a frase em que a peneira cortaria um número não sai com buraco: fica de fora, e o resto chega inteiro', async () => {
  const crise = [...fala('Não precisa se desculpar: ligue para um dos telefones na tela ou chame alguém perto de você. ', 'No Brasil, o 188 atende quem não está aguentando, e o 190 é para perigo imediato. ', 'Eu fico aqui.'), ...abre('sos'), ...parou('tool_use')];
  const x = await pedir([pessoa('hoje eu queria sumir de vez')], [crise]);
  assert.doesNotMatch(x.texto, /…|188|190|No Brasil/); assert.match(x.texto, /ligue para um dos telefones na tela/); assert.match(x.texto, /Eu fico aqui\./); assert.equal(x.fim.cortes, 2, 'o que ficou de fora continua contado'); assert.deepEqual(x.telas, ['sos']);
  // There was only the sentence with a hole: better that than silence
  const so = await pedir([pessoa('oi')], [[...fala('Ligue para o 4002 8922 agora.'), ...parou('end_turn')]]); assert.match(so.texto, /Ligue para o … agora\./); assert.equal(so.fim.cortes, 1); assert.equal(so.fim.motivo, 'vez');
});

test('o valor curto que a própria pessoa escreveu pode ser repetido; telefone e número que ela não disse, nunca', async () => {
  const pedirD = async (turnos, texto) => { const f = mundo([...fala(texto), ...parou('end_turn')]), r = await criarAtendente({ buscar: f })(new Request('https://x.test/conversa', { method: 'POST', headers: { origin: CASA, 'content-type': 'application/json' }, body: JSON.stringify({ lingua: 'en', pais: 'br', turnos }) }), casa()), l = []; for await (const v of eventos(r.body)) l.push(v); return { texto: l.filter(x => x.tipo === 'texto').map(x => x.texto).join(''), cortes: l.find(x => x.tipo === 'fim')?.cortes }; };
  const antes = [pessoa('i sent 2000 dollars to someone i met online'), ia('I am so sorry.'), pessoa('he will pay me back if i send 500 more. his number is 11 91234 5678')];
  const a = await pedirD(antes, 'Please do not send the 500, and call your bank about the 2000.'); assert.equal(a.texto, 'Please do not send the 500, and call your bank about the 2000.'); assert.equal(a.cortes, 0);
  const b = await pedirD(antes, 'Do not call 11 91234 5678. Send 750 to nobody, and law 12965 does not matter.'); assert.doesNotMatch(b.texto, /91234|5678|750|12965/); assert.equal(b.cortes, 3, 'o telefone que ela escreveu, o valor que ela não disse e o número de lei');
  // In NeoCOP the same holds, along with the numbers the site writes
  const n = await pedir([pessoa('perdi 1500 num golpe')], [[...fala('Sinto muito pelos 1500.'), ...parou('end_turn')]]); assert.match(n.texto, /pelos 1500\./); assert.equal(n.fim.cortes, 0);
});

