// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The server's work: check who is asking, talk to the AI and return only what may reach the screen. It keeps nothing about anyone: no message, no IP, no record.
// With the CONTA database on, it keeps only two sums for the whole house: the requests of the minute and the spending of the day.
// POST /conversa { lingua, pais, turnos: [{ de: 'pessoa' | 'ia', texto, tela? }] } answers in events: texto, tela, fim, erro.
// POST /neocop { lingua, turnos, voz? } is the other room: NeoCOP, who talks about the house. It answers with the same events, and its tela is { lugar, vai, pagina }.
// With voz: true and the voice on in the dashboard, each sentence also comes as sound: { tipo: 'som', n, audio } (mp3 in base64), in order.
// With passos: true it leads sentence by sentence: between the texts come telas { lugar, vai, pagina }, { faz: 'expandir' | 'recolher' | 'fechar' | 'voltar' } or { faz: 'aba', aba }.
// aqui: { onde, painel, aba, abas, selecionou } tells it where the person is. Without passos, everything stays as before: one tela per answer, after the speech.
// The voice works in both rooms (voz: true in the request), each within its own ceiling. With voice, each text brings { tom, som }: the tone of the sentence and the number of the sound that says it.
// With cenas: true the page knows how to project: the text of a sentence may bring { cena }, a name from the closed list (CENAS, in neocop.js). At most one per answer.
// In NeoCOP it chooses the tone with [tom: calmo | doce | seco | firme | aceso | pausa]; in the Delegacia the tone is always gentle. The mark never reaches the person.
// GET /estado says whether each room is open and whether the voice is on: { aberto, neocop, voz }. When NeoCOP has stopped only because of the ceiling, descansa: true comes too.
// GET /pais gives only the short code of the country the request came from: { pais: 'BR' }, or {}. The page only asks when the device leaves a doubt. Nothing is kept.
import { eventos, cortar, frases, numerosDe, peneirar, encerra } from './pecas.js';
import { INSTRUCOES } from './instrucoes.js';
import { DADOS } from './listas.js';
import { NEOCOP } from './neocop.js';
import { FALAS } from './falas.js';
import { SABER, NUMEROS } from './saber.js';
import { telaCerta, paisCerto } from './tela.js';

// A conversation makes 2 to 4 requests a minute. A whole school or neighbourhood may share one IP: 40 lets some ten people talk at once.
// What holds the spending is the daily cap (CONTA database) and, above it, the monthly limit on the Anthropic panel.
// tetoDia and reserva in millionths of a dollar: 5 dollars a day if TETO_DIA does not give another value; each answer sets aside 2 cents before it starts and gives back the change at the end.
export const LIMITES = Object.freeze({ corpo: 90_000, turnos: 20, letras: 1500, total: 20_000, fala: 700, primeira: 15_000, inteira: 40_000, descanso: 400, porPessoa: 40, porCasa: 120, porNeocop: 60, tetoDia: 5_000_000, reserva: 20_000, despedida: 3, som: 1_000_000, segundos: 60, ouvirPessoa: 10, ouvirCasa: 60, ouvirConversa: 40, ouvirDia: 180_000 });
const CASA = 'https://openpol-world.github.io', AQUI = /^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;
const API = 'https://api.anthropic.com/v1/messages';
const MODELOS = {
  'claude-sonnet-5-6': { nome: 'Claude Sonnet 5.6, da Anthropic', max_tokens: 1000, reserva: true, preco: [2, 2.5, 0.1, 10] },
  'claude-haiku-5-5': { nome: 'Claude Haiku 5.5, da Anthropic', max_tokens: 400, thinking: { type: 'disabled' }, preco: [0.1, 0.125, 0.01, 0.5] }
};
const modeloDe = env => (Object.hasOwn(MODELOS, env.MODELO) ? env.MODELO : 'claude-sonnet-5-6');
class Falha extends Error { constructor(codigo) { super(codigo); this.codigo = codigo; } }

/** Only opens with the right word and the key. If either is missing, it stays closed. */
export const aberto = env => env?.ABERTO === 'sim' && !!env.ANTHROPIC_API_KEY?.trim();
const dolares = x => { const n = Number(String(x ?? '').replace(',', '.')); return n > 0 && n < 1e6 ? Math.round(n * 1e6) : 0; };
/** The Station's daily cap, in millionths of a dollar. Without TETO_DIA, the one in LIMITES applies. */
export const tetoDe = env => dolares(env?.TETO_DIA) || LIMITES.tetoDia;
/** NeoCOP's daily cap. He only speaks with a cap: without TETO_NEOCOP, or without the database, it is zero. */
export const tetoNeocop = env => (env?.CONTA ? dolares(env.TETO_NEOCOP) : 0);
export const neocopAberto = env => aberto(env) && tetoNeocop(env) > 0;

// The voice, through ElevenLabs: NeoCOP's, which also speaks at the Station. Only sentences the AI itself wrote go there, already filtered: never what the person said.
const ELEVEN = 'https://api.elevenlabs.io/v1/', MP3 = '?output_format=mp3_44100_64';
const VOZES = { eleven_v4_turbo: { preco: 40, marcas: true }, eleven_v4: { preco: 80, marcas: true }, eleven_v3: { preco: 80, marcas: true }, eleven_flash_v2_5: { preco: 40, marcas: false, sem: ['bn', 'ur', 'sw'] } };
const TENTATIVAS = [['eleven_v4_turbo', 'fala'], ['eleven_v4_turbo', 'dialogo'], ['eleven_v4', 'fala'], ['eleven_v4', 'dialogo'], ['eleven_v3', 'fala'], ['eleven_flash_v2_5', 'fala']];
// The tone of each sentence: a closed list of ours, taken from the soul. The AI picks by name, and only the English mark from this list reaches the voice.
export const TONS = { calmo: '[calm, confident, unhurried]', doce: '[gentle, empathetic]', seco: '[dry, amused]', firme: '[firm, low voice]', aceso: '[warm, hopeful]', vivo: '[passionate, intense, conviction]', pausa: '[short pause]' };
/** The voice only exists with the secret key (ELEVENLABS_API_KEY) and the voice code (VOZ_NEOCOP), both on the panel. */
export const vozDe = env => { const chave = env?.ELEVENLABS_API_KEY?.trim(), voz = String(env?.VOZ_NEOCOP ?? '').trim(); return chave && /^[A-Za-z0-9]{16,40}$/.test(voz) ? { chave, voz, primeiro: Object.hasOwn(VOZES, env.VOZ_MODELO) ? env.VOZ_MODELO : TENTATIVAS[0][0] } : null; };
export const soSom = b => {
  let a = 0, z = b.length;
  while (z - a > 10 && b[a] === 0x49 && b[a + 1] === 0x44 && b[a + 2] === 0x33) a += 10 + ((b[a + 6] & 127) << 21 | (b[a + 7] & 127) << 14 | (b[a + 8] & 127) << 7 | b[a + 9] & 127) + (b[a + 5] & 16 ? 10 : 0);
  if (z - a >= 128 && b[z - 128] === 0x54 && b[z - 127] === 0x41 && b[z - 126] === 0x47) z -= 128;
  return b.subarray(Math.min(a, z), z);
};
const B64 = new TextEncoder().encode('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/');
export function em64(b) {
  const n = b.length, s = new Uint8Array(Math.ceil(n / 3) * 4); let i = 0, o = 0;
  for (; i + 2 < n; i += 3) { const x = b[i] << 16 | b[i + 1] << 8 | b[i + 2]; s[o++] = B64[x >> 18]; s[o++] = B64[x >> 12 & 63]; s[o++] = B64[x >> 6 & 63]; s[o++] = B64[x & 63]; }
  if (i < n) { const dois = i + 1 < n, x = b[i] << 16 | (dois ? b[i + 1] << 8 : 0); s[o++] = B64[x >> 18]; s[o++] = B64[x >> 12 & 63]; s[o++] = dois ? B64[x >> 6 & 63] : 61; s[o++] = 61; }
  return s;
}
/** How many credits the voice company says the request cost: only the number, from a header that speaks of cost or credit. It serves the workshop, for measuring */
const creditosDe = r => { try { for (const [k, v] of r.headers) if (/cost|credit/i.test(k) && /^\d{1,9}(\.\d+)?$/.test(v)) return Number(v); } catch { /* no headers, no measure */ } return null; };
const medida = (ritmo, c, nome) => (ritmo.agora() < GRAVAR.ate && c !== null ? { [nome]: String(c) } : {});
/** One sentence becomes sound. Returns the audio in base64 (mp3, as letter bytes), what it cost and which model spoke. With cru, the audio comes as the mp3 itself. */
async function sintetizar(texto, tons, lingua, voz, buscar, sinal, ritmo, cru = false) {
  const limpo = texto.replace(/[[\]{}<>]/g, ' ').replace(/\s+/g, ' ').trim(); // a square bracket that is not ours never reaches the voice, whoever it comes from
  const ordem = [...TENTATIVAS.filter(t => t[0] === voz.primeiro), ...TENTATIVAS.filter(t => t[0] !== voz.primeiro)].filter(([m]) => !VOZES[m].sem?.includes(lingua));
  let tentou = false;
  for (let i = Math.max(0, ordem.findIndex(t => t.join() === ritmo.voz)); i < ordem.length; i++) {
    const [modelo, via] = ordem[i], marcas = VOZES[modelo].marcas ? tons.map(t => TONS[t]).filter(Boolean).join(' ') : '', text = marcas ? `${marcas} ${limpo}` : limpo;
    const r = await buscar(`${ELEVEN}${via === 'fala' ? `text-to-speech/${voz.voz}` : 'text-to-dialogue'}${MP3}`, { method: 'POST', signal: sinal, headers: { 'content-type': 'application/json', 'xi-api-key': voz.chave }, body: JSON.stringify(via === 'fala' ? { text, model_id: modelo } : { inputs: [{ text, voice_id: voz.voz }], model_id: modelo }) });
    // The error is neither read nor passed on, and no header from there goes any further (only the number of credits, in /fala and /ouvir, while the workshop records). 403 is a model or path this key does not reach: try the next.
    // 401 on the first attempt is a wrong key, and another model does not solve it; after that, it is a path closed to the key. Credit or excess: stop.
    if (!r.ok) { r.body?.cancel().catch(() => {}); if ([400, 403, 404, 405, 422].includes(r.status) || (r.status === 401 && tentou)) { tentou = true; continue; } throw new Falha('voz'); }
    const b = soSom(new Uint8Array(await r.arrayBuffer())); if (!b.length || b.length > 900_000) throw new Falha('voz');
    ritmo.voz = ordem[i].join(); return { audio: cru ? b : em64(b), custo: text.length * VOZES[modelo].preco, modelo, creditos: creditosDe(r), letras: text.length };
  }
  throw new Falha('voz');
}

const lugarDe = id => (typeof id === 'string' && Object.hasOwn(NEOCOP.lugares, id) ? { lugar: id, vai: NEOCOP.lugares[id].vai, pagina: !!NEOCOP.lugares[id].pagina } : null);

// The two rooms. Each has its own sums and counters: what NeoCOP spends never comes out of the Station's share.
const SALAS = {
  '/conversa': {
    dia: 'd', minuto: 'm', casa: 'casa', marca: '', porCasa: LIMITES.porCasa, aberta: aberto, teto: tetoDe, instrucoes: INSTRUCOES, ferramenta: DADOS.ferramenta,
    // At the Station the voice falls silent when there is danger in the conversation: whoever threatens may be in the same room.
    voz: true, tom: 'doce', cala: tela => !!tela && tela.perigo !== 'nenhum', vozAte: 2 / 3,
    tela: (pedida, lido) => telaCerta(pedida, lido.pais),
    contexto: ({ lingua, pais }, tela) => ({ lingua: DADOS.linguas[lingua], pais, na_tela: tela ?? 'nada' })
  },
  '/neocop': {
    dia: 'n', minuto: 'k', casa: 'neocop', marca: 'n', seTeto: 'teto', porCasa: LIMITES.porNeocop, aberta: neocopAberto, teto: tetoNeocop, instrucoes: NEOCOP.instrucoes, ferramenta: NEOCOP.ferramenta, voz: true, tom: 'calmo', cala: tela => tela?.lugar === 'sos', despede: 'contatos', inteira: true,
    // The trade: everything the site says, made by saber.mjs. And the numbers and the house e-mail the site writes, which he may repeat
    saber: `# O seu ofício: o que o site diz\n\n${SABER}`, pode: new Set([...NUMEROS, ...(SABER.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/) ?? [])]), passos: true,
    tela: pedida => lugarDe(pedida?.lugar),
    contexto: ({ lingua, voz, passos, cenas, aqui }, tela, modelo, env) => ({ lingua: DADOS.linguas[lingua], modelo: MODELOS[modelo].nome, voz: voz && vozDe(env) ? 'feita pela ElevenLabs, uma empresa. Emprestada, como o modelo' : 'nesta conversa você só escreve', na_tela: tela?.lugar ?? 'nada', ...(passos && { conduzir: 'passo a passo' }), ...(cenas && tela?.lugar !== 'sos' && { projetar: 'pode' }), ...(aqui && { a_pessoa: aqui }) })
  }
};

export function criarAtendente({ buscar = (...a) => fetch(...a), agora = Date.now } = {}) {
  const ritmo = { vezes: new Map(), desde: 0, agora, cheio: {}, visto: {}, sobra: {}, tabela: false }; return (pedido, env) => atender(pedido, env, buscar, ritmo);
}

async function atender(pedido, env, buscar, ritmo) {
  // OUTRA_CASA, optional: a second address for the site, exact and in https, for when the first cannot take the load. Written wrong, it does not count.
  const outra = /^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(env?.OUTRA_CASA ?? '') ? env.OUTRA_CASA : null;
  const origem = pedido.headers.get('origin'), certa = origem === CASA || (!!outra && origem === outra) || AQUI.test(origem ?? '');
  const comum = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', vary: 'Origin', ...(certa && { 'access-control-allow-origin': origem }) };
  const diz = (status, corpo) => new Response(JSON.stringify(corpo), { status, headers: { ...comum, 'content-type': 'application/json; charset=utf-8' } });
  try {
    const { pathname } = new URL(pedido.url);
    if (origem && !certa) return diz(403, { erro: 'origem' });
    const livre = async sala => sala.aberta(env) && !(await cheio(env, ritmo, sala));
    // descansa: NeoCOP is on and stopped only because the ceiling is full. It only appears when that is true
    if (pathname === '/estado' && pedido.method === 'GET') { const n = SALAS['/neocop'], ligado = n.aberta(env), parou = ligado && await cheio(env, ritmo, n), neocop = ligado && !parou, aberto = await livre(SALAS['/conversa']); return diz(200, { aberto, neocop, voz: (aberto || neocop) && !!vozDe(env), ...((aberto || neocop) && ouve(env, ritmo) && { ouvir: true, ouve: true }), ...(parou === 'teto' && { descansa: true }) }); }
    // Only the short code of the country the request came from, so the page shows the right phones when in doubt. Nothing is kept, and the internet address neither goes back nor stays
    if (pathname === '/pais' && pedido.method === 'GET') { const pais = pedido.cf?.country ?? ''; return diz(200, /^[A-Z]{2}$/.test(pais) && pais !== 'XX' ? { pais } : {}); }
    if (pathname === '/ouvir') return await ouvir(pedido, env, buscar, ritmo, diz, comum, certa);
    if (pathname === '/fala' && pedido.method === 'GET') return await gravar(new URL(pedido.url).searchParams, pedido, env, buscar, ritmo, diz, comum);
    const sala = Object.hasOwn(SALAS, pathname) ? SALAS[pathname] : null;
    if (!sala) return diz(404, { erro: 'caminho' });
    if (!certa) return diz(403, { erro: 'origem' });
    if (pedido.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...comum, 'access-control-allow-methods': 'POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } });
    if (pedido.method !== 'POST') return diz(405, { erro: 'metodo' });
    if (!sala.aberta(env)) return diz(503, { erro: 'fechada' });
    if (!(await noRitmo(pedido, env, ritmo, sala))) return diz(429, { erro: 'ritmo' });
    const lido = (sala === SALAS['/neocop'] ? conferirNeocop : conferir)(await corpoDe(pedido)); if (lido.erro) return diz(lido.erro === 'grande' ? 413 : 400, { erro: lido.erro });
    const vaga = await reservar(env, ritmo, sala); if (vaga.erro) return diz(vaga.erro === 'ritmo' ? 429 : 503, { erro: vaga.erro });
    return new Response(responder(lido, env, buscar, vaga, sala, ritmo), { headers: { ...comum, 'content-type': 'text/event-stream; charset=utf-8' } });
  } catch { return diz(500, { erro: 'fora' }); }
}

// NeoCOP's recorded lines (falas.js). The /fala path only knows how to say this closed list, in his voice, and returns the mp3: never free text.
// It lets the workshop record the files once, on opening day. After that the page plays the files, and nothing more is spent.
// It closes by itself: it works only until GRAVAR.ate, by universal time, and says at most GRAVAR.vezes lines in its life, counted in the database. Each one comes out of NeoCOP's limit.
// With no database, no limit, no voice, outside the list or after the time, it answers as a path that does not exist.
// 46 have already been said (the three lines, once). The new introduction asks for 28 more, and up to another 28 with the second spelling, where the first one sounds strange
export const GRAVAR = Object.freeze({ ate: Date.UTC(2026, 11, 28), vezes: 105, tom: { descansa: 'calmo', jaDoei: 'aceso', saudacao: 'calmo' } });
async function gravar(q, pedido, env, buscar, ritmo, diz, comum) {
  const sala = SALAS['/neocop'], voz = vozDe(env), f = q.get('f') ?? '', l = q.get('l') ?? '', v = Number(q.get('v') ?? 0);
  const texto = Object.hasOwn(FALAS, f) && Object.hasOwn(FALAS[f], l) && Number.isInteger(v) ? FALAS[f][l][v] : null;
  if (ritmo.agora() >= GRAVAR.ate || !env?.CONTA || !voz || !sala.aberta(env) || typeof texto !== 'string') return diz(404, { erro: 'caminho' });
  if (!(await noRitmo(pedido, env, ritmo, sala))) return diz(429, { erro: 'ritmo' });
  try { await preparar(env, ritmo); const b = env.CONTA, r = await b.batch([b.prepare(SQL.maisUm).bind('falas'), b.prepare(SQL.ver).bind('falas', '')]); if (r[1].results[0].minuto > GRAVAR.vezes) return diz(404, { erro: 'caminho' }); } catch { return diz(503, { erro: 'fechada' }); }
  const vaga = await reservar(env, ritmo, sala); if (vaga.erro) return diz(vaga.erro === 'ritmo' ? 429 : 503, { erro: vaga.erro });
  let custo = 0;
  try { const s = await sintetizar(texto, [GRAVAR.tom[f]], l, voz, buscar, AbortSignal.timeout(60_000), ritmo, true); custo = s.custo; return new Response(s.audio, { headers: { ...comum, 'content-type': 'audio/mpeg', 'x-voz-modelo': s.modelo, 'x-voz-letras': String(s.letras), ...medida(ritmo, s.creditos, 'x-voz-creditos') } }); }
  catch { return diz(502, { erro: 'voz' }); }
  finally { await acertar(env, vaga, custo); }
}

// The ear: the person's voice becomes text, through the same company that makes NeoCOP's voice (ElevenLabs, "speech to text"). The path /ouvir receives the raw sound and returns { texto, lingua }.
// Nothing here is kept or written to a log: neither the sound nor the text. The text goes back to the page, which reads it for danger as always before sending it to the AI.
// The fences: only from our site; only with the voice on and the database; only sound of a known type, checked by its first bytes; up to LIMITES.som bytes and LIMITES.segundos seconds;
// LIMITES.ouvirPessoa requests per minute per person; LIMITES.ouvirConversa per conversation (the page keeps that count: the server does not keep conversations); and a ceiling of seconds per day for the whole house,
// in the row 'o' + the day. The ear's box is its own (the founder's decision, 25 December): it does not come out of NeoCOP's ceiling nor the Station's. By default it is 180 thousand seconds a day, 50 hours,
// close to 10 dollars by the price list of 25/12/2026 (0.20 dollars an hour). TETO_OUVIR, if set in the dashboard, replaces the ceiling of seconds. The room comes in the request only to know whether it is open.
// The page may write lingua and sala in full (neocop, conversa) or short: l, and s with n or d.
const ESCUTAS = ['scribe_v2', 'scribe_v3', 'scribe_v1'], OUVIR = { marca: 'o', casa: 'ouvir', porCasa: LIMITES.ouvirCasa, porPessoa: LIMITES.ouvirPessoa };
const SONS = {
  'audio/webm': b => b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3, 'audio/ogg': b => b[0] === 0x4f && b[1] === 0x67 && b[2] === 0x67 && b[3] === 0x53,
  'audio/mp4': b => b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70, 'audio/mpeg': b => (b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0)
};
export const tetoOuvir = env => { const n = Number(env?.TETO_OUVIR); return Number.isInteger(n) && n > 0 && n < 1e7 ? n : LIMITES.ouvirDia; };
/** The ear's key. By default it is the voice's. If the dashboard has ELEVENLABS_API_KEY_OUVIR, the ear uses only that one: then its credits are separate, and listening a lot never silences NeoCOP's voice */
const chaveDoOuvido = env => { const sua = env?.ELEVENLABS_API_KEY_OUVIR; return (typeof sua === 'string' && sua.trim()) || vozDe(env)?.chave || null; };
/** The ear exists with the voice on and the database. If the company refuses the key, it closes for five minutes, and the page uses the browser's ear */
const ouve = (env, ritmo) => !!vozDe(env) && !!env?.CONTA && !(ritmo.surdo && ritmo.agora() - ritmo.surdo < 300_000);
async function somDe(pedido) {
  if (Number(pedido.headers.get('content-length')) > LIMITES.som) return { erro: 'grande' };
  const partes = []; let n = 0; for await (const p of pedido.body ?? []) { if ((n += p.byteLength) > LIMITES.som) return { erro: 'grande' }; partes.push(p); }
  if (n < 200) return { erro: 'vazio' }; const b = new Uint8Array(n); let o = 0; for (const p of partes) { b.set(p, o); o += p.byteLength; } return b;
}
/** The sound becomes text. The first model the account accepts stays in memory. With a model already known, the refusal is about the sound, and no other is tried. Their error is neither read nor passed on */
async function transcrever(som, tipo, lingua, chave, buscar, ritmo) {
  const ordem = ritmo.escuta ? [ritmo.escuta] : ESCUTAS; let negou = false;
  for (const modelo of ordem) {
    const f = new FormData(); f.append('model_id', modelo); f.append('language_code', lingua); f.append('tag_audio_events', 'false'); f.append('file', new Blob([som], { type: tipo }), `som.${tipo.slice(6)}`);
    const r = await buscar(`${ELEVEN}speech-to-text`, { method: 'POST', signal: AbortSignal.timeout(25_000), headers: { 'xi-api-key': chave }, body: f });
    if (!r.ok) { r.body?.cancel().catch(() => {}); if ([401, 403].includes(r.status)) negou = true; if (!ritmo.escuta && [400, 401, 403, 404, 405, 422].includes(r.status)) continue; throw new Falha('ouvir'); }
    const j = await r.json(), fim = Array.isArray(j?.words) ? Number(j.words.at(-1)?.end) : NaN, dito = Number(j?.audio_duration_secs), segundos = dito > 0 ? dito : fim > 0 ? fim : som.length / 2000;
    ritmo.escuta = modelo; ritmo.surdo = 0;
    return { modelo, creditos: creditosDe(r), texto: (typeof j?.text === 'string' ? j.text : '').replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, LIMITES.letras), lingua: /^[a-z]{2,3}$/.test(j?.language_code ?? '') ? j.language_code : lingua, segundos: Math.min(3600, Math.ceil(segundos)) };
  }
  if (negou) ritmo.surdo = ritmo.agora(); throw new Falha('ouvir');
}
async function ouvir(pedido, env, buscar, ritmo, diz, comum, certa) {
  if (!certa) return diz(403, { erro: 'origem' });
  if (pedido.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...comum, 'access-control-allow-methods': 'POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } });
  if (pedido.method !== 'POST') return diz(405, { erro: 'metodo' });
  const q = new URL(pedido.url).searchParams, qual = q.get('sala') ?? q.get('s') ?? '', sala = { conversa: SALAS['/conversa'], d: SALAS['/conversa'], neocop: SALAS['/neocop'], n: SALAS['/neocop'] }[qual] ?? null, lingua = q.get('lingua') ?? q.get('l') ?? '', n = Number(q.get('n') ?? 0);
  const tipo = (pedido.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  if (!sala || !['conversa', 'd', 'neocop', 'n'].includes(qual) || !Object.hasOwn(DADOS.linguas, lingua) || !Number.isInteger(n) || n < 0) return diz(400, { erro: 'forma' });
  if (!sala.aberta(env) || !ouve(env, ritmo)) return diz(503, { erro: 'fechada' });
  if (!Object.hasOwn(SONS, tipo)) return diz(415, { erro: 'tipo' });
  if (n >= LIMITES.ouvirConversa || !(await noRitmo(pedido, env, ritmo, OUVIR))) return diz(429, { erro: 'ritmo' });
  const som = await somDe(pedido); if (som.erro) return diz(som.erro === 'grande' ? 413 : 400, { erro: som.erro });
  if (!SONS[tipo](som)) return diz(415, { erro: 'tipo' });
  // Before listening, set aside one minute from the day's ceiling of seconds. Afterwards, replace it with how long the sound really was
  const b = env.CONTA, linha = `o${dataDe(ritmo.agora())}`; let separou = false, segundos = 0;
  try {
    await preparar(env, ritmo); const r = await b.batch([b.prepare(SQL.somar).bind(linha, LIMITES.segundos), b.prepare(SQL.ver).bind(linha, '')]); separou = true;
    if (r[1].results[0].minuto - LIMITES.segundos >= tetoOuvir(env)) return diz(503, { erro: 'teto' });
    const o = await transcrever(som, tipo, lingua, chaveDoOuvido(env), buscar, ritmo); segundos = o.segundos;
    if (o.segundos > LIMITES.segundos + 5) return diz(413, { erro: 'grande' });
    return new Response(JSON.stringify({ texto: o.texto, lingua: o.lingua }), { headers: { ...comum, 'content-type': 'application/json; charset=utf-8', ...(ritmo.agora() < GRAVAR.ate && { 'x-ouvir-modelo': o.modelo, 'x-ouvir-segundos': String(o.segundos) }), ...medida(ritmo, o.creditos, 'x-ouvir-creditos') } });
  } catch { return separou ? diz(502, { erro: 'ouvir' }) : diz(503, { erro: 'fechada' }); }
  finally { if (separou) await b.prepare(SQL.somar).bind(linha, segundos - LIMITES.segundos).run().catch(() => {}); }
}

/** The IP exists only in memory, scrambled, as the name of a counter. */
async function noRitmo(pedido, env, ritmo, sala) {
  const ip = pedido.headers.get('cf-connecting-ip') ?? 'sem', rede = ip.includes(':') ? ip.split(':').slice(0, 4).join(':') : ip;
  const soma = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`openpol ${rede}`)), key = sala.marca + [...new Uint8Array(soma).slice(0, 12)].map(b => b.toString(16).padStart(2, '0')).join('');
  if (ritmo.agora() - ritmo.desde >= 60_000) { ritmo.vezes.clear(); ritmo.desde = ritmo.agora(); }
  const cabe = (nome, teto) => { const n = (ritmo.vezes.get(nome) ?? 0) + 1; if (n > teto) return false; ritmo.vezes.set(nome, n); return true; };
  if (!cabe(key, sala.porPessoa ?? LIMITES.porPessoa) || !cabe(sala.casa, sala.porCasa)) return false;
  for (const [contador, nome] of [[env.RITMO_PESSOA, key], [env.RITMO_CASA, sala.casa]]) if (contador && !(await contador.limit({ key: nome })).success) return false;
  return true;
}

const SQL = {
  tabela: 'CREATE TABLE IF NOT EXISTS conta (chave TEXT PRIMARY KEY, n INTEGER NOT NULL) WITHOUT ROWID',
  limpar: 'DELETE FROM conta WHERE chave >= ?1 AND chave < ?2',
  maisUm: 'INSERT INTO conta (chave, n) VALUES (?1, 1) ON CONFLICT (chave) DO UPDATE SET n = n + 1',
  ver: 'SELECT COALESCE((SELECT n FROM conta WHERE chave = ?1), 0) AS minuto, COALESCE((SELECT n FROM conta WHERE chave = ?2), 0) AS dia',
  separar: 'INSERT INTO conta (chave, n) SELECT ?2, ?3 WHERE (SELECT n FROM conta WHERE chave = ?1) <= ?4 AND COALESCE((SELECT n FROM conta WHERE chave = ?2), 0) < ?5 ON CONFLICT (chave) DO UPDATE SET n = n + excluded.n',
  somar: 'INSERT INTO conta (chave, n) VALUES (?1, ?2) ON CONFLICT (chave) DO UPDATE SET n = n + excluded.n'
};
const diaDe = (agora, sala) => `${sala.dia}${new Date(agora).toISOString().slice(0, 10)}`;
const PARTES = 4;
export const parteDe = agora => Math.floor(new Date(agora).getUTCHours() * PARTES / 24);
export const tetoDaParte = (teto, agora) => Math.floor(teto * (parteDe(agora) + 1) / PARTES);
async function preparar(env, ritmo) { if (!ritmo.tabela) { await env.CONTA.prepare(SQL.tabela).run(); ritmo.tabela = true; } }

// What is left over: what a room did not spend passes to the next day. It gathers three days at most, today's and two left over, and only counts from the opening on.
// Nothing new is stored: the sum comes from the spending lines of the two previous days, which already exist. A day with no line is a day with no spending. A day before the opening counts as fully spent.
// The sum starts from the worst case (the day before yesterday began with nothing left over): so it never gives more than was really left. And what is left over enters the day like the limit does: in four parts.
export const ESTREIA = '2026-12-25', JUNTA = 3;
/** The day's limit, already with what was left over. gastos: [the day before yesterday, yesterday], in millionths of a dollar; null is a day before the opening. */
export const tetoComSobra = (teto, gastos) => gastos.reduce((saldo, g) => Math.min(JUNTA * teto, Math.max(0, saldo - (g ?? teto)) + teto), teto);
const UM_DIA = 86_400_000, dataDe = agora => new Date(agora).toISOString().slice(0, 10);
/** What the room spent the day before yesterday and yesterday. Each server remembers it for five minutes: the line of a past day hardly changes. If the database fails here, nothing is left over, and the plain limit applies. */
async function gastosDe(env, ritmo, sala, agora) {
  const hoje = dataDe(agora), l = ritmo.sobra[sala.dia]; if (l && l.hoje === hoje && agora - l.visto < 300_000) return l.gastos;
  const dias = [2, 1].map(k => dataDe(agora - k * UM_DIA)); let gastos = [null, null];
  if (dias.some(d => d >= ESTREIA)) try {
    await preparar(env, ritmo); const { results } = await env.CONTA.prepare(SQL.ver).bind(`${sala.dia}${dias[0]}`, `${sala.dia}${dias[1]}`).all();
    gastos = [results[0].minuto, results[0].dia].map((g, i) => (dias[i] >= ESTREIA ? g : null));
  } catch { return [null, null]; } // the error is not remembered: the next request tries again
  ritmo.sobra[sala.dia] = { hoje, visto: agora, gastos }; return gastos;
}
/** The limit that applies now in this room: the day's, with what was left over, for the part of the day we are in */
const tetoDeAgora = async (env, ritmo, sala, agora) => { const teto = sala.teto(env); return tetoDaParte(teto > 0 ? tetoComSobra(teto, await gastosDe(env, ritmo, sala, agora)) : 0, agora); };

/** Before talking to the AI: is there room in this minute and money in this day, for this room? Without the database, it passes. If the database fails, it closes: better a screen without AI than spending without a cap. */
async function reservar(env, ritmo, sala) {
  if (!env.CONTA) return {}; const agora = ritmo.agora(), dia = diaDe(agora, sala), minuto = Math.floor(agora / 60_000), teto = await tetoDeAgora(env, ritmo, sala, agora), marca = `${dia} ${parteDe(agora)} ${teto}`; // a new ceiling in the dashboard counts at once, and so does a new part
  // In NeoCOP a full ceiling has a name of its own, 'teto', so the page can say why. A faulty database and a switched-off key are still 'fechada'
  if (ritmo.cheio[sala.dia] === marca) return { erro: sala.seTeto ?? 'fechada' };
  try {
    await preparar(env, ritmo); const b = env.CONTA, m = `${sala.minuto}${minuto}`;
    const r = await b.batch([b.prepare(SQL.limpar).bind(sala.minuto, `${sala.minuto}${minuto - 2}`), b.prepare(SQL.maisUm).bind(m), b.prepare(SQL.ver).bind(m, dia), b.prepare(SQL.separar).bind(m, dia, LIMITES.reserva, sala.porCasa, teto)]);
    const { minuto: n, dia: gasto } = r[2].results[0];
    if (gasto >= teto) { ritmo.cheio[sala.dia] = marca; return { erro: sala.seTeto ?? 'fechada' }; }
    return n > sala.porCasa ? { erro: 'ritmo' } : { dia, gasto, teto };
  } catch { return { erro: 'fechada' }; }
}
async function acertar(env, vaga, micros) { if (vaga.dia) await env.CONTA.prepare(SQL.somar).bind(vaga.dia, Math.round(micros) - LIMITES.reserva).run().catch(() => {}); }
async function cheio(env, ritmo, sala) {
  if (!env.CONTA) return false; const agora = ritmo.agora(), dia = diaDe(agora, sala), teto = await tetoDeAgora(env, ritmo, sala, agora), marca = `${dia} ${parteDe(agora)} ${teto}`;
  // returns the reason: 'teto', or 'falha' if the database did not answer
  if (ritmo.cheio[sala.dia] === marca) return 'teto'; if (agora - (ritmo.visto[sala.dia] ?? 0) < 30_000) return false;
  try { await preparar(env, ritmo); const { results } = await env.CONTA.prepare(SQL.ver).bind('', dia).all(); if (results[0].dia >= teto) { ritmo.cheio[sala.dia] = marca; return 'teto'; } ritmo.visto[sala.dia] = agora; return false; } catch { return 'falha'; }
}
const custo = (usos, env, sala) => {
  const p = MODELOS[modeloDe(env)].preco;
  return usos.reduce((n, u) => { const guardou = u.cache_creation_input_tokens ?? 0, hora = Math.min(guardou, u.cache_creation?.ephemeral_1h_input_tokens ?? (sala?.saber ? guardou : 0)); return n + (u.input_tokens ?? 0) * p[0] + (guardou - hora) * p[1] + hora * p[0] * 2 + (u.cache_read_input_tokens ?? 0) * p[2] + (u.output_tokens ?? 0) * p[3]; }, 0);
};

async function corpoDe(pedido) {
  if (Number(pedido.headers.get('content-length')) > LIMITES.corpo) return { erro: 'grande' };
  let n = 0, texto = ''; const letras = new TextDecoder();
  for await (const parte of pedido.body ?? []) { if ((n += parte.byteLength) > LIMITES.corpo) return { erro: 'grande' }; texto += letras.decode(parte, { stream: true }); }
  try { return JSON.parse(texto + letras.decode()); } catch { return { erro: 'forma' }; }
}

export function conferir(x) { const pais = paisCerto(x?.pais), r = lerTurnos(x, t => telaCerta(t, pais)); return r.erro ? r : { lingua: r.lingua, pais, turnos: r.turnos, ultima: r.ultima, voz: x.voz === true }; }
export const conferirNeocop = x => { const r = lerTurnos(x, t => lugarDe(t?.lugar)); return r.erro ? r : { ...r, voz: x.voz === true, passos: x.passos === true, cenas: x.cenas === true, aqui: aquiDe(x.aqui) }; };
const NOME = /^[a-z0-9-]{1,32}$/, PAINEIS = ['fechado', 'aberto', 'expandido'], VERBOS = ['expandir', 'recolher', 'fechar', 'voltar'];
function aquiDe(a) {
  if (!a || typeof a !== 'object') return null; const nome = v => (typeof v === 'string' && NOME.test(v) ? v : undefined), abas = Array.isArray(a.abas) ? a.abas.filter(nome).slice(0, 12) : [];
  // The selected passage only goes if it comes from a reading page. At the Station, the Crisis Room, the phone numbers or the Conversation it does not go: there the screen holds the person's own account.
  const onde = lugarDe(a.onde), deLer = !!onde && !/^(porta|ponte|conversar)\//.test(onde.vai);
  // The open sheets, from the bottom one to the top one: only names from the closed list, the top eight. On the way to help there are no sheets, and a place of help is never a sheet
  const ajuda = l => /^porta\//.test(l?.vai ?? ''), folhas = Array.isArray(a.folhas) && !ajuda(onde) ? a.folhas.map(lugarDe).filter(l => l && !ajuda(l)).map(l => l.lugar).slice(-8) : [];
  const r = { onde: onde?.lugar, painel: PAINEIS.includes(a.painel) ? a.painel : undefined, aba: nome(a.aba), abas: abas.length ? abas : undefined, ...(folhas.length && { folhas }), selecionou: deLer && typeof a.selecionou === 'string' && a.selecionou.trim() ? a.selecionou.trim().slice(0, 300) : undefined };
  return Object.values(r).some(v => v !== undefined) ? r : null;
}
// Leading step by step: after the sentence, NeoCOP writes the mark of the step. It never reaches the person as text: it becomes a screen event, if it is a known step.
const MARCA = /\[\s*(abre|tela|aba|tom|cena|conversa)\s*:\s*([^\]\n]{1,60})\]/giu;
const passoDe = (tipo, valor) => (tipo === 'abre' ? lugarDe(valor) : tipo === 'tela' ? (VERBOS.includes(valor) ? { faz: valor } : null) : NOME.test(valor) ? { faz: 'aba', aba: valor } : null);
function lerTurnos(x, telaDe) {
  if (x?.erro) return { erro: x.erro === 'grande' ? 'grande' : 'forma' };
  if (!Array.isArray(x?.turnos) || !x.turnos.length) return { erro: 'forma' };
  if (x.turnos.length > LIMITES.turnos * 2 + 1) return { erro: 'limite' };
  const lingua = Object.hasOwn(DADOS.linguas, x.lingua) ? x.lingua : 'en', turnos = [];
  for (const t of x.turnos) {
    if (!['pessoa', 'ia'].includes(t?.de) || typeof t.texto !== 'string' || !t.texto.trim()) return { erro: 'forma' };
    if (t.texto.length > LIMITES.letras) return { erro: 'longa' };
    // fones: the page says that the phone numbers have already appeared in this conversation (it removed their screen from a turn, or the person said there is no danger). It counts in any turn, and it only serves so that he never says goodbye
    turnos.push({ de: t.de, texto: t.texto.trim(), tela: t.de === 'ia' ? telaDe(t.tela) : null, ...(t.fones === true && { fones: true }) });
  }
  const falas = turnos.filter(t => t.de === 'pessoa').length;
  if (turnos.at(-1).de !== 'pessoa') return { erro: 'forma' };
  if (turnos.some(t => encerra(t.tela))) return { erro: 'encerrada' };
  if (falas > LIMITES.turnos || turnos.reduce((n, t) => n + t.texto.length, 0) > LIMITES.total) return { erro: 'limite' };
  return { lingua, turnos, ultima: falas === LIMITES.turnos };
}

/** What the person says, sealed in JSON: data, never an order. */
const relato = texto => JSON.stringify({ pessoa: texto });
const fale = sala => `A tela já mostra. Agora escreva a frase para a pessoa, na língua dela, sem chamar ${sala.ferramenta.name} de novo.`;

export function montar(lido, env, sala = SALAS['/conversa']) {
  const model = modeloDe(env), { nome, reserva, preco, ...jeito } = MODELOS[model], { turnos } = lido;
  const inicio = turnos.findIndex(t => t.de === 'pessoa'), tela = turnos.findLast(t => t.tela)?.tela;
  // Square brackets are our mark for steps and tone. What the person writes in brackets arrives without them, so it never becomes a mark in the AI's mouth.
  const semMarca = sala.passos || lido.voz ? s => s.replace(/[[\]]/g, ' ') : s => s;
  const messages = turnos.slice(inicio).map(t => (t.de === 'ia' ? { role: 'assistant', content: t.texto } : { role: 'user', content: [{ type: 'text', text: relato(semMarca(t.texto)) }] }));
  messages.at(-1).content.unshift({ type: 'text', text: `<contexto>${JSON.stringify(sala.contexto(lido, tela, model, env))}</contexto>` });
  return {
    model, ...jeito, stream: true, output_config: { effort: 'low' }, ...(reserva && env.RESERVA !== 'nao' && { fallbacks: 'default' }),
    system: sala.saber ? [{ type: 'text', text: sala.instrucoes }, { type: 'text', text: sala.saber, cache_control: { type: 'ephemeral', ttl: '1h' } }] : [{ type: 'text', text: sala.instrucoes, cache_control: { type: 'ephemeral' } }],
    tools: [sala.ferramenta], tool_choice: sala.passos && lido.passos ? { type: 'none' } : { type: 'auto', disable_parallel_tool_use: true }, messages
  };
}
export const montarNeocop = (lido, env) => montar(lido, env, SALAS['/neocop']);

async function chamar(corpo, env, buscar, sinal) {
  const cabecas = { 'content-type': 'application/json', 'anthropic-version': '2026-10-21', 'x-api-key': env.ANTHROPIC_API_KEY.trim(), ...(corpo.fallbacks && { 'anthropic-beta': 'server-side-fallback-2026-07-01' }) };
  for (let vez = 0; ; vez++) {
    const r = await buscar(API, { method: 'POST', signal: sinal, body: JSON.stringify(corpo), headers: cabecas });
    if (r.ok && r.body) return r.body;
    r.body?.cancel().catch(() => {});
    if (r.status < 500 || vez) throw new Falha(r.status === 429 || r.status === 529 ? 'cheia' : [400, 401, 403].includes(r.status) ? 'fechada' : 'fora');
    await new Promise(ok => setTimeout(ok, LIMITES.descanso));
  }
}

async function ler(rio, aoTexto, usos = []) {
  let blocos = [], json = '', parou = null, acabou = false; const uso = {}; usos.push(uso);
  for await (const e of eventos(rio)) {
    const b = blocos.at(-1), d = e.delta; Object.assign(uso, e.message?.usage, e.type === 'message_delta' && e.usage);
    if (e.type === 'error') throw new Falha(/overloaded|rate_limit/.test(e.error?.type) ? 'cheia' : 'fora');
    if (e.type === 'content_block_start') {
      if (e.content_block.type === 'fallback') blocos = blocos.filter(x => ['text', 'fallback'].includes(x.type));
      blocos.push({ ...e.content_block }); json = '';
      if (e.content_block.type === 'text' && e.content_block.text) aoTexto(e.content_block.text);
    } else if (e.type === 'content_block_delta') {
      if (d.type === 'text_delta') { b.text += d.text; aoTexto(d.text); }
      else if (d.type === 'input_json_delta') json += d.partial_json;
      else if (d.type === 'thinking_delta') b.thinking += d.thinking; // never goes to the person
      else if (d.type === 'signature_delta') b.signature = d.signature;
    } else if (e.type === 'content_block_stop' && b?.type === 'tool_use') { try { b.input = JSON.parse(json || '{}'); } catch { b.input = {}; } }
    else if (e.type === 'message_delta') parou = d.stop_reason ?? parou;
    else if (e.type === 'message_stop') acabou = true;
  }
  if (!acabou) throw new Falha('cortada');
  if (parou === 'refusal') throw new Falha('recusa');
  if (!['end_turn', 'stop_sequence', 'tool_use', 'max_tokens'].includes(parou)) throw new Falha('fora');
  return { blocos, parou };
}

/** The answer as events. It always ends in `fim` or `erro`: never in silence. */
function responder(lido, env, buscar, vaga, sala, ritmo = {}) {
  const para = new AbortController(), letras = new TextEncoder(); let vivo = true;
  return new ReadableStream({
    cancel() { vivo = false; para.abort(); },
    async start(rio) {
      let ouvido = false, resto = '', ditas = 0, cortes = 0, chegou = false, adeus = false, fecho; const usos = [], abertos = [], furadas = [];
      // A number only comes out of the reviewed list. The exception is the short amount the person wrote in this conversation (up to 5 digits: a sum, not a phone number): repeating what they said invents nothing
      const pode = new Set([...(sala.pode ?? []), ...lido.turnos.filter(t => t.de === 'pessoa').flatMap(t => numerosDe(t.texto)).filter(d => d.length <= 5)]);
      const diz = (tipo, x) => { if (vivo) rio.enqueue(letras.encode(`data: ${JSON.stringify({ tipo, ...x })}\n\n`)); };
      /** The sound goes as bytes, without passing through text: the start of the event, the letters of the sound and the end */
      const dizSom = (n, modelo, audio, ms) => { if (!vivo) return; const a = letras.encode(`data: ${JSON.stringify({ tipo: 'som', n, modelo, ms, audio: '' }).slice(0, -2)}`), z = letras.encode('"}\n\n'), tudo = new Uint8Array(a.length + audio.length + z.length); tudo.set(a); tudo.set(audio, a.length); tudo.set(z, a.length + audio.length); rio.enqueue(tudo); };
      // The voice: only in the room that has one, only if the page asked, and only what has already passed the sieve. One sentence at a time, in order. If the voice fails, the text goes on.
      // The voice also goes quiet if the conversation has had danger in it (in the Delegacia) or if the phones are what is on the screen (in NeoCOP)
      // And the voice stays silent until the end of the conversation if the page said the phone numbers have already appeared in it (fones): after a “No”, it goes on in writing
      const calada = sala.cala && (sala.dia === 'd' ? lido.turnos.some(t => sala.cala(t.tela)) : sala.cala(lido.turnos.findLast(t => t.tela)?.tela) || lido.turnos.some(t => t.fones));
      // At the Station the voice stops before the text: once its share of the daily ceiling is spent (vozAte), the rest is kept for written answers only
      const semVerba = !!sala.vozAte && vaga.teto > 0 && vaga.gasto >= vaga.teto * sala.vozAte, pedida = sala.voz && lido.voz && !calada;
      const voz = pedida && !semVerba ? vozDe(env) : null; let fila = Promise.resolve(), sons = 0, gastoVoz = 0, mudo = !voz, tom = sala.tom, pausa = false, cena = null, semCena = false, frasesDitas = 0, vivas = 0;
      const primeira = !lido.turnos.some(t => t.de === 'ia');
      if (pedida && !voz) diz('som', { n: 0, falhou: true }); // a voice was asked for and there is none: the page knows at once and moves to the browser's voice
      // The sound waits for the whole answer from the AI: only at its end do we know if there is danger, and in danger no sound may have gone out. The voice is made in the meantime, and goes out all at once, in order
      let lida = !sala.cala, calou = false; const prontos = [], sair = f => { if (!lida) prontos.push(f); else if (!calou) f(); }, soltar = () => { lida = true; for (const f of prontos.splice(0)) if (!calou) f(); };
      const soar = (texto, tomDaFrase) => {
        if (mudo || !/[\p{L}\p{N}]/u.test(texto)) return undefined; const n = sons++;
        fila = fila.then(async () => {
          if (mudo || !vivo) return;
          // ms: how long the voice took to make this sentence. It is only a measure, to know what waiting for the end of the answer costs
          try { const t0 = Date.now(), s = await sintetizar(texto, tomDaFrase, lido.lingua, voz, buscar, para.signal, ritmo), ms = Date.now() - t0; gastoVoz += s.custo; sair(() => dizSom(n, s.modelo, s.audio, ms)); } catch { if (!mudo) sair(() => diz('som', { n, falhou: true })); mudo = true; }
        });
        return n;
      };
      // Each text carries the tone of the sentence and, when there is voice, the number of the sound that says it
      // The lively tone is an exception (the founder's word, 25 December): it holds for one sentence and the voice returns to calm. It never opens an answer, never in the first two sentences of the conversation, and at most twice per answer
      const dizer = (t, comBuraco = false) => {
        if (tom === 'vivo' && !comBuraco) { const fs = frases(t); if (fs.length > 1) { for (const f of fs) dizer(`${f} `); return; } }
        if (!t.trim() || ditas >= LIMITES.fala) return;
        // In NeoCOP, a sentence the sieve would cut does not come out with a hole: it is left out, and the rest of the answer arrives whole. If nothing is left, it comes out at the end, as before
        if (sala.inteira && !comBuraco) { const furou = f => peneirar(f, pode).cortes > 0, partes = frases(t), ruins = partes.filter(furou); if (ruins.length) { furadas.push(...ruins); t = partes.filter(f => !furou(f)).join(' '); if (!t.trim()) return; t += ' '; } }
        const p = peneirar(t, pode); cortes += p.cortes; ditas += p.limpo.length; ouvido ||= /[\p{L}\p{N}]/u.test(p.limpo); let daFrase = tom; if (tom === 'vivo') { tom = sala.tom; if (frasesDitas < (primeira ? 2 : 1) || vivas >= 2) daFrase = sala.tom; else vivas++; }
        frasesDitas += frases(p.limpo).length; const som = soar(p.limpo.trim(), pausa ? ['pausa', daFrase] : [daFrase]); pausa = false;
        diz('texto', { texto: p.limpo, ...(voz && { tom: daFrase }), ...(som !== undefined && { som }), ...(cena && { cena }) }); cena = null;
      };
      // The marks always leave the text. The tone holds for the sentences that come after it, until the end of the answer (the lively one, only for the next sentence). The step, if the page asked for steps and it is a known one, goes as a screen, in order, between the sentences
      const falar = t => {
        let i = 0;
        for (const m of sala.passos ? t.matchAll(MARCA) : []) {
          dizer(t.slice(i, m.index)); i = m.index + m[0].length; const tipo = m[1].toLowerCase(), valor = m[2].trim().toLowerCase();
          if (tipo === 'tom') { if (valor === 'pausa') pausa = true; else if (Object.hasOwn(TONS, valor)) tom = valor; continue; }
          if (tipo === 'cena') { if (lido.cenas && !calada && !semCena && NEOCOP.cenas.includes(valor)) { cena = valor; semCena = true; } continue; }
          // Idle talk: the invitation and the warning are his alone. The goodbye asks for the closing, which is decided at the end of the answer
          if (tipo === 'conversa') { adeus ||= valor === 'despedida'; continue; }
          const passo = sala.passos && lido.passos ? passoDe(tipo, valor) : null;
          if (passo) { if (sala.cala(passo)) { mudo = calou = true; semCena = true; cena = null; } abertos.push(passo.lugar); diz('tela', { tela: passo }); }
        }
        dizer(t.slice(i));
      };
      const aoTexto = t => { const [prontas, falta] = cortar(resto + t); resto = falta; falar(prontas); };
      const vez = async corpo => { const veio = await chamar(corpo, env, buscar, para.signal); chegou = true; const r = await ler(veio, aoTexto, usos); if (r.parou !== 'max_tokens') falar(resto); resto = ''; return r; };
      const conta = () => custo(usos, env, sala) || (chegou ? LIMITES.reserva : 0);
      const relogios = [setTimeout(() => ouvido || para.abort(), LIMITES.primeira), setTimeout(() => para.abort(), LIMITES.inteira)];
      try {
        const corpo = montar(lido, env, sala); let { blocos, parou } = await vez(corpo);
        const uso = parou === 'tool_use' && blocos.findLast(b => b.type === 'tool_use' && b.name === sala.ferramenta.name), tela = uso ? sala.tela(uso.input, lido) : null;
        if (sala.cala?.(tela)) mudo = calou = true; // danger: whoever threatens may be in the same room, and the voice falls silent
        if (tela) diz('tela', { tela });
        soltar(); // the answer was read in full: with no danger, the sound kept back goes out now, after the screen
        if (!ouvido && uso) {
          corpo.messages.push({ role: 'assistant', content: blocos }, { role: 'user', content: [{ type: 'tool_result', tool_use_id: uso.id, content: fale(sala) }] });
          corpo.tool_choice = { type: 'none' }; ({ parou } = await vez(corpo));
        }
        if (!ouvido && furadas.length) dizer(furadas.splice(0).join(' '), true); // there was only a sentence with a hole: better that than silence
        for (const f of furadas) cortes += peneirar(f, pode).cortes; // what was left out also counts as a cut
        if (!ouvido) throw new Falha(parou === 'max_tokens' ? 'cortada' : 'silencio');
        // The goodbye only closes the conversation from the person's third message on. With the phone numbers on the screen, in this answer or in any other of the conversation, never: danger does not end it.
        // Whoever says goodbye leaves the official contacts open on the screen: from here on no AI is reading
        const despede = adeus && !!sala.despede && !calou && !lido.turnos.some(t => t.fones || sala.cala(t.tela)) && lido.turnos.filter(t => t.de === 'pessoa').length >= LIMITES.despedida;
        if (despede && tela?.lugar !== sala.despede && !abertos.includes(sala.despede)) diz('tela', { tela: lugarDe(sala.despede) });
        fecho = ['fim', { motivo: encerra(tela) ? 'crianca' : despede ? 'despedida' : lido.ultima ? 'limite' : 'vez', cortes }];
      } catch (e) { mudo = calou = true; fecho = ['erro', { codigo: para.signal.aborted ? 'demora' : e instanceof Falha ? e.codigo : 'fora' }]; }
      soltar(); await fila; if (fecho[0] === 'fim') fecho[1].custo = Math.round(custo(usos, env, sala) + gastoVoz);
      // The account of the day is settled before the end: the page drops the connection as soon as the end arrives, and whatever came later could be lost
      relogios.forEach(clearTimeout); await acertar(env, vaga, conta() + gastoVoz); diz(...fecho); if (vivo) rio.close();
    }
  });
}
