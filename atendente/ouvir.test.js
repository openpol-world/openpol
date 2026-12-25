// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The server's ear (/ouvir): the person's voice becomes text through ElevenLabs. Here the company, the database and the clock are fake: nothing leaves the computer.
import test from 'node:test'; import assert from 'node:assert/strict'; import { DatabaseSync } from 'node:sqlite';
import { criarAtendente, LIMITES, tetoOuvir } from './atender.js';

const SITE = 'https://openpol-world.github.io', SEGREDO = 'segredo-da-voz-que-nunca-sai', DIA25 = Date.UTC(2026, 11, 25, 15), MIN = 60_000;
function banco() { // Cloudflare D1's way, in memory
  const db = new DatabaseSync(':memory:'), frase = (sql, args = []) => ({ bind: (...a) => frase(sql, a), faz: () => ({ results: db.prepare(sql).all(...args) }), run: async () => frase(sql, args).faz(), all: async () => frase(sql, args).faz() });
  return { prepare: sql => frase(sql), batch: async l => l.map(s => s.faz()), le: chave => db.prepare('SELECT n FROM conta WHERE chave = ?').get(chave)?.n ?? 0, tudo: () => { try { return db.prepare('SELECT chave, n FROM conta').all(); } catch { return []; } } }; // without the table, the database was never touched
}
const painel = (mais = {}) => ({ ABERTO: 'sim', ANTHROPIC_API_KEY: 'chave-de-mentira', ELEVENLABS_API_KEY: SEGREDO, VOZ_NEOCOP: 'VozDeMentira1234567890', TETO_NEOCOP: '20', CONTA: banco(), ...mais });
const WEBM = [0x1a, 0x45, 0xdf, 0xa3], OGG = [0x4f, 0x67, 0x67, 0x53], MP4 = [0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70], MP3 = [0xff, 0xfb, 0x90, 0x00];
const som = (comeco = WEBM, tamanho = 4000) => { const b = new Uint8Array(tamanho).fill(7); b.set(comeco); return b; };
const pede = (corpo = som(), { tipo = 'audio/webm;codecs=opus', q = 'lingua=pt&sala=neocop', origem = SITE, metodo = 'POST', ip = '203.0.113.9' } = {}) => new Request(`https://x.test/ouvir?${q}`, { method: metodo, headers: { ...(origem && { origin: origem }), ...(tipo && { 'content-type': tipo }), 'cf-connecting-ip': ip }, ...(metodo === 'POST' && { body: corpo }) });
/** The fake company: keeps what it received and answers what the test tells it to, one per request */
function empresa(...respostas) {
  const idas = [], f = async (url, o) => { const r = respostas[Math.min(idas.length, respostas.length - 1)]; idas.push({ url, o, campos: Object.fromEntries([...o.body.entries()].filter(([k]) => k !== 'file')), arquivo: o.body.get('file') }); return typeof r === 'number' ? new Response('{"detail":{"status":"segredo do erro"}}', { status: r }) : Response.json(r); };
  return Object.assign(f, { idas });
}
const OUVIU = { language_code: 'por', language_probability: 0.99, text: '  Oi.\n Tudo\u0000 bem?  ', audio_duration_secs: 7.2, words: [{ text: 'Oi.', type: 'word', start: 0, end: 0.4, logprob: -0.1 }] };
const estado = async (um, e) => (await um(new Request('https://x.test/estado', { headers: { origin: SITE } }), e)).json();

test('o som vira texto: vai à empresa só o som, a língua e o modelo; volta só o texto e a língua; e a conta anda em segundos, numa caixa só do ouvido', async () => {
  const f = empresa(OUVIU), e = painel(), um = criarAtendente({ buscar: f, agora: () => DIA25 }), r = await um(pede(), e), j = await r.json();
  assert.equal(r.status, 200); assert.deepEqual(j, { texto: 'Oi. Tudo bem?', lingua: 'por' }); assert.equal(r.headers.get('access-control-allow-origin'), SITE); assert.equal(r.headers.get('cache-control'), 'no-store');
  assert.equal(f.idas.length, 1); const ida = f.idas[0]; assert.equal(ida.url, 'https://api.elevenlabs.io/v1/speech-to-text'); assert.equal(ida.o.method, 'POST'); assert.deepEqual(ida.o.headers, { 'xi-api-key': SEGREDO });
  assert.deepEqual(ida.campos, { model_id: 'scribe_v2', language_code: 'pt', tag_audio_events: 'false' }); assert.equal(ida.arquivo.size, 4000); assert.equal(ida.arquivo.type, 'audio/webm'); assert.equal(ida.arquivo.name, 'som.webm');
  // 7.2 seconds count as 8, in the ear's box. NeoCOP's ceiling and the Station's are not touched. No row in the database carries text
  assert.equal(e.CONTA.le('o2026-12-25'), 8); assert.equal(e.CONTA.le('n2026-12-25'), 0); assert.equal(e.CONTA.le('d2026-12-25'), 0); assert.equal(LIMITES.ouvirDia, 180_000, '50 horas por dia, de fábrica');
  for (const { chave } of e.CONTA.tudo()) assert.match(chave, /^o2026-12-25$|^k\d+$/, chave); assert.doesNotMatch(JSON.stringify(j) + JSON.stringify(e.CONTA.tudo()), new RegExp(SEGREDO));
  // through the Station, the box is the same; and the other known types of sound get through
  const d = await um(pede(som(MP4), { tipo: 'audio/mp4', q: 'lingua=en&sala=conversa&n=3' }), e); assert.equal(d.status, 200); assert.equal(e.CONTA.le('d2026-12-25'), 0); assert.equal(f.idas[1].campos.language_code, 'en'); assert.equal(f.idas[1].arquivo.name, 'som.mp4');
  for (const [comeco, tipo] of [[OGG, 'audio/ogg; codecs=opus'], [MP3, 'audio/mpeg']]) assert.equal((await um(pede(som(comeco), { tipo }), e)).status, 200, tipo);
  assert.equal(e.CONTA.le('o2026-12-25'), 32);
  // the short form says the same: l and s, with n (NeoCOP) or d (Station)
  for (const q of ['l=es&s=n', 'l=es&s=d&n=2', 'lingua=es&s=n', 'l=es&sala=conversa']) assert.equal((await um(pede(som(), { q, ip: '198.51.100.20' }), e)).status, 200, q); assert.equal(f.idas.at(-1).campos.language_code, 'es');
});

test('a medida da oficina: o número de créditos que a empresa diz chega num cabeçalho, só enquanto a oficina grava, e nada mais dela passa', async () => {
  let hora = DIA25; const com = async () => new Response(JSON.stringify(OUVIU), { headers: { 'content-type': 'application/json', 'character-cost': '42', 'request-id': 'segredo-do-pedido', 'x-credit-note': 'texto que não é número' } });
  const e = painel(), um = criarAtendente({ buscar: com, agora: () => hora }), r = await um(pede(), e);
  assert.equal(r.status, 200); assert.equal(r.headers.get('x-ouvir-creditos'), '42'); assert.equal(r.headers.get('x-ouvir-modelo'), 'scribe_v2'); assert.equal(r.headers.get('x-ouvir-segundos'), '8'); assert.equal(r.headers.get('request-id'), null); assert.equal(r.headers.get('character-cost'), null);
  const sem = await criarAtendente({ buscar: empresa(OUVIU), agora: () => hora })(pede(), painel()); assert.equal(sem.headers.get('x-ouvir-creditos'), null, 'sem o número deles, sem o cabeçalho');
  hora = Date.UTC(2026, 11, 26, 0, 0, 1); const depois = await um(pede(), e); assert.equal(depois.status, 200); for (const c of ['x-ouvir-creditos', 'x-ouvir-modelo', 'x-ouvir-segundos']) assert.equal(depois.headers.get(c), null, `${c} depois da estreia`);
});

test('as cercas: fora do site, tipo estranho, som grande, vazio, forma errada ou casa fechada, nada vai à empresa', async () => {
  const f = empresa(OUVIU), e = painel(), um = criarAtendente({ buscar: f, agora: () => DIA25 }), erro = async (p, amb = e) => { const r = await um(p, amb); return `${r.status} ${(await r.json()).erro}`; };
  assert.equal(await erro(pede(som(), { origem: 'https://mau.example' })), '403 origem'); assert.equal(await erro(pede(som(), { origem: null })), '403 origem');
  assert.equal(await erro(pede(undefined, { metodo: 'GET' })), '405 metodo');
  const o = await um(pede(undefined, { metodo: 'OPTIONS' }), e); assert.equal(o.status, 204); assert.equal(o.headers.get('access-control-allow-methods'), 'POST'); assert.equal(o.headers.get('access-control-allow-headers'), 'content-type');
  for (const tipo of ['text/plain', 'application/json', 'video/webm', 'audio/x-qualquer', null]) assert.equal(await erro(pede(som(), { tipo })), '415 tipo', String(tipo));
  assert.equal(await erro(pede(som(OGG), { tipo: 'audio/webm' })), '415 tipo', 'o tipo dito não bate com os primeiros bytes'); assert.equal(await erro(pede(new TextEncoder().encode('<script>'.repeat(40)), { tipo: 'audio/webm' })), '415 tipo');
  assert.equal(await erro(pede(som(WEBM, LIMITES.som + 1))), '413 grande'); assert.equal(await erro(pede(som(WEBM, 50))), '400 vazio');
  for (const q of ['lingua=xx&sala=neocop', 'lingua=pt&sala=x', 'lingua=pt&sala=dia', 'lingua=pt&sala=constructor', 'lingua=pt', 'sala=neocop', 'lingua=pt&sala=neocop&n=-1', 'lingua=pt&sala=neocop&n=1.5', 'lingua=pt&sala=neocop&n=abc']) assert.equal(await erro(pede(som(), { q })), '400 forma', q);
  assert.equal(await erro(pede(som(), { q: `lingua=pt&sala=neocop&n=${LIMITES.ouvirConversa}` })), '429 ritmo', 'a conversa já ouviu o que podia');
  for (const [nome, amb] of [['casa fechada', painel({ ABERTO: 'nao' })], ['sem a chave da voz', painel({ ELEVENLABS_API_KEY: '' })], ['sem o banco', painel({ CONTA: undefined })], ['NeoCOP sem teto', painel({ TETO_NEOCOP: '' })]]) assert.equal(await erro(pede(), amb), '503 fechada', nome);
  assert.equal(f.idas.length, 0, 'nenhuma recusa chamou a empresa'); assert.deepEqual(e.CONTA.tudo(), [], 'e nenhuma mexeu no banco');
});

test('o ritmo e o teto de segundos: dez pedidos por minuto por pessoa, e a casa inteira para quando o dia enche', async () => {
  let hora = DIA25; const f = empresa(OUVIU), e = painel(), um = criarAtendente({ buscar: f, agora: () => hora });
  for (let i = 0; i < LIMITES.ouvirPessoa; i++) assert.equal((await um(pede(), e)).status, 200, `pedido ${i + 1}`);
  const r = await um(pede(), e); assert.equal(r.status, 429); assert.equal((await um(pede(som(), { ip: '198.51.100.7' }), e)).status, 200, 'outra pessoa segue'); hora += MIN; assert.equal((await um(pede(), e)).status, 200, 'no minuto seguinte, de novo');
  // the ceiling: 20 seconds in the day. Each sound lasts 8: the third finds 16, and gets through; the fourth finds 24, and does not
  assert.equal(tetoOuvir({}), LIMITES.ouvirDia); assert.equal(tetoOuvir({ TETO_OUVIR: '20' }), 20); for (const torto of ['0', '-5', 'abc', '1.5', '', '99999999']) assert.equal(tetoOuvir({ TETO_OUVIR: torto }), LIMITES.ouvirDia, torto);
  const g = empresa(OUVIU), e2 = painel({ TETO_OUVIR: '20' }), dois = criarAtendente({ buscar: g, agora: () => hora });
  for (let i = 0; i < 3; i++) assert.equal((await dois(pede(), e2)).status, 200); const cheio = await dois(pede(), e2); assert.equal(cheio.status, 503); assert.deepEqual(await cheio.json(), { erro: 'teto' });
  assert.equal(g.idas.length, 3, 'com o teto cheio, a empresa não é chamada'); assert.equal(e2.CONTA.le('o2026-12-25'), 24, 'e o que foi separado volta');
  hora += 24 * 60 * MIN; assert.equal((await dois(pede(), e2)).status, 200, 'no dia seguinte, abre');
});

test('quando a empresa recusa: resposta curta, nada do erro dela passa, a conta volta, e o ouvido se fecha por cinco minutos', async () => {
  let hora = DIA25; const f = empresa(401), e = painel(), um = criarAtendente({ buscar: f, agora: () => hora });
  assert.deepEqual(await estado(um, e), { aberto: true, neocop: true, voz: true, ouvir: true, ouve: true });
  const r = await um(pede(), e), t = await r.text(); assert.equal(r.status, 502); assert.equal(t, '{"erro":"ouvir"}'); assert.equal(f.idas.length, 3, 'tentou os três modelos'); assert.deepEqual(f.idas.map(x => x.campos.model_id), ['scribe_v2', 'scribe_v3', 'scribe_v1']);
  assert.equal(e.CONTA.le('o2026-12-25'), 0, 'som que não foi ouvido não conta');
  assert.deepEqual(await estado(um, e), { aberto: true, neocop: true, voz: true }, 'a página fica sabendo, e usa o ouvido do navegador');
  const de = await um(pede(), e); assert.equal(de.status, 503); assert.equal(f.idas.length, 3, 'fechado, não chama de novo'); hora += 5 * MIN; assert.equal((await um(pede(), e)).status, 502); assert.equal(f.idas.length, 6, 'cinco minutos depois, tenta outra vez');
  // without a database or without voice, the page does not even see the ear
  for (const k of ['ouvir', 'ouve']) assert.equal(k in await estado(um, painel({ CONTA: undefined, TETO_NEOCOP: '' })), false); assert.equal('ouvir' in await estado(um, painel({ ELEVENLABS_API_KEY: '' })), false);
});

test('a segunda chave, opcional: com ela no painel o ouvido usa só essa, e a da voz não vai à escuta', async () => {
  const OUTRA = 'chave-so-do-ouvido', f = empresa(OUVIU), um = criarAtendente({ buscar: f, agora: () => DIA25 });
  assert.equal((await um(pede(), painel({ ELEVENLABS_API_KEY_OUVIR: ` ${OUTRA} ` }))).status, 200); assert.deepEqual(f.idas[0].o.headers, { 'xi-api-key': OUTRA });
  for (const vazia of ['', '   ', undefined, 7]) { const g = empresa(OUVIU); assert.equal((await criarAtendente({ buscar: g, agora: () => DIA25 })(pede(), painel({ ELEVENLABS_API_KEY_OUVIR: vazia }))).status, 200); assert.deepEqual(g.idas[0].o.headers, { 'xi-api-key': SEGREDO }, String(vazia)); }
});

test('o modelo que a conta aceita fica na memória; depois dele, som recusado é só som recusado; e som longo demais não volta', async () => {
  const f = empresa(422, OUVIU, 422, { ...OUVIU, audio_duration_secs: 90 }, { text: 'sem duração', language_code: 'coisa estranha', words: [{ text: 'sem', end: 3.1 }] }, { text: 12 }), e = painel(), um = criarAtendente({ buscar: f, agora: () => DIA25 });
  assert.equal((await um(pede(), e)).status, 200); assert.deepEqual(f.idas.map(x => x.campos.model_id), ['scribe_v2', 'scribe_v3']);
  const ruim = await um(pede(), e); assert.equal(ruim.status, 502); assert.deepEqual(f.idas.map(x => x.campos.model_id), ['scribe_v2', 'scribe_v3', 'scribe_v3'], 'não sai tentando outros modelos'); assert.deepEqual(await estado(um, e), { aberto: true, neocop: true, voz: true, ouvir: true, ouve: true }, 'e o ouvido não se fecha por causa de um som');
  const longo = await um(pede(), e); assert.equal(longo.status, 413); assert.deepEqual(await longo.json(), { erro: 'grande' }); assert.equal(e.CONTA.le('o2026-12-25'), 8 + 90, 'mas os segundos que a empresa cobrou entram na conta');
  assert.deepEqual(await (await um(pede(), e)).json(), { texto: 'sem duração', lingua: 'pt' }); assert.equal(e.CONTA.le('o2026-12-25'), 8 + 90 + 4, 'sem a duração, vale o fim da última palavra');
  assert.deepEqual(await (await um(pede(), e)).json(), { texto: '', lingua: 'pt' }, 'resposta torta vira texto vazio'); assert.equal(e.CONTA.le('o2026-12-25'), 8 + 90 + 4 + 2, 'e a duração sai do tamanho do som');
});
