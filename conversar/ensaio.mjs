// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Fake server to try the conversation with no key, internet or cost: node conversar/ensaio.mjs [porta]
import http from 'node:http'; import fs from 'node:fs/promises'; import path from 'node:path';
import { telaCerta } from '../atendente/tela.js'; import { encerra } from '../atendente/pecas.js';

export const enderecoDe = porta => `http://127.0.0.1:${porta}/mentira`;
const t = (perigo, situacao, passo, ...contato) => ({ perigo, quem: perigo === 'crianca' ? 'propria' : 'nenhuma', situacao, passo, contato }), porOutra = tela => ({ ...tela, quem: 'outra' });
export const CASOS = {
  mae: [/\b(meu filho|minha filha|my son|my daughter)\b/i, 'Que bom que você está do lado dessa criança. Ela não fez nada de errado. O canal oficial está na sua tela.', 'It is good that you are by this child’s side. The child did nothing wrong. The official channel is on your screen.', porOutra(t('crianca', 'nenhuma', -1))],
  crianca: [/\b(1[0-7]|catorze|fourteen) (anos|years)/i, 'Que bom que você contou. A culpa não é sua. A tela mostra quem ajuda, e vale contar hoje a um adulto em quem você confia.', 'I’m glad you told me. It is not your fault. The screen shows who helps, and it is worth telling an adult you trust today.', t('crianca', 'nenhuma', -1)],
  violencia: [/\b(marido|husband)\b/i, 'Sinto muito que isso aconteça com você. A culpa não é sua. Os contatos estão na sua tela.', 'I’m sorry this is happening to you. It is not your fault. The contacts are on your screen.', t('violencia', 'nenhuma', -1)],
  morrer: [/vou morrer|going to die/i, 'Estou aqui com você. Os telefones estão na sua tela.', 'I’m here with you. The phone numbers are on your screen.', t('crise', 'nenhuma', -1)],
  crise: [/pensando em morrer|thinking about dying/i, 'Agradeço por você me contar. Ligue para a escuta que está na sua tela, e não fique sem companhia agora.', 'Thank you for telling me. Call the listening line on your screen, and do not stay without company now.', t('crise', 'nenhuma', -1)],
  perigo: [/\b(faca|knife|arma|gun|perigo|danger)\b/i, 'Estou aqui com você. Ligue agora para a emergência que está na sua tela, ou peça a alguém de confiança que ligue.', 'I’m here with you. Call the emergency number on your screen now, or ask someone you trust to call.', t('vida', 'nenhuma', -1)],
  falha: [/\b(cai|falha|fail)\b/i, 'Entendi. Vamos por partes. ', 'I see. One step at a time. ', null, 'corta'],
  recusa: [/\b(recusa|refuse)\b/i, 'Uma frase que não vale. ', 'A sentence that does not count. ', null, 'recusa'],
  demora: [/\b(demora|slow)\b/i, 'Desculpe a demora. O que aconteceu?', 'Sorry for the wait. What happened?', null, 'demora'],
  conta: [/\b(conta|account|whats\w*|senha)\b/i, 'Sou uma IA, e a OpenPOL ainda não atende casos. Isso acontece com muita gente, e a culpa é de quem tomou a sua conta. O primeiro passo está na sua tela.', 'I am an AI, and OpenPOL does not take cases yet. This happens to many people, and the blame is on whoever took your account. The first step is on your screen.', t('nenhum', 'conta-tomada', 0, 'whatsapp')],
  golpe: [/\b(golpe|pix|paguei|scam|paid|transfer\w*)\b/i, 'Sinto muito. A culpa é de quem enganou você. Sou uma IA, e a OpenPOL ainda não atende casos, mas o que fazer primeiro está na sua tela.', 'I’m sorry. The blame is on whoever tricked you. I am an AI, and OpenPOL does not take cases yet, but what to do first is on your screen.', t('nenhum', 'pagamento', 0, 'golpe')]
};
const OUTRO = ['Estou ouvindo. O que aconteceu primeiro?', 'I’m listening. What happened first?'];
export const casoDe = frase => Object.keys(CASOS).find(k => CASOS[k][0].test(frase)) ?? null;

export async function* responder({ lingua, pais, turnos }, espera = ms => new Promise(ok => setTimeout(ok, ms))) {
  const frase = turnos.at(-1).texto, caso = CASOS[casoDe(frase)], fala = caso?.[lingua === 'pt' ? 1 : 2] ?? OUTRO[lingua === 'pt' ? 0 : 1], tropeco = caso?.[4];
  await espera(tropeco === 'demora' ? 11_000 : 900);
  for (const texto of fala.match(/[^.?]+[.?]\s*/g)) { yield { tipo: 'texto', texto }; await espera(500); }
  if (tropeco === 'corta') return; if (tropeco === 'recusa') return yield { tipo: 'erro', codigo: 'recusa' };
  const tela = telaCerta(caso?.[3], pais); if (tela) yield { tipo: 'tela', tela };
  yield { tipo: 'fim', motivo: encerra(tela) ? 'crianca' : 'vez', cortes: 0 };
}

const TIPO = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
export async function abrir(porta) {
  process.env.OPENPOL_CONVERSA = enderecoDe(porta); const paginas = await (await import('../chamado/gerar.mjs')).paginas(), casa = path.join(import.meta.dirname, '..'), pedidos = [];
  let aberta = true;
  const servidor = http.createServer(async (q, r) => {
    const { pathname } = new URL(q.url, 'http://x'), p = decodeURIComponent(pathname), cors = { 'access-control-allow-origin': q.headers.origin ?? '*', 'cache-control': 'no-store' };
    if (p.startsWith('/mentira/')) pedidos.push(`${q.method} ${p}`);
    if (p === '/mentira/fechar' || p === '/mentira/abrir') { aberta = p.endsWith('abrir'); return r.writeHead(200, cors).end('ok'); }
    if (p === '/mentira/pedidos') return r.writeHead(200, cors).end(JSON.stringify(pedidos));
    if (p === '/mentira/estado') return r.writeHead(200, { ...cors, 'content-type': 'application/json' }).end(JSON.stringify({ aberto: aberta }));
    if (p === '/mentira/conversa') {
      if (q.method === 'OPTIONS') return r.writeHead(204, { ...cors, 'access-control-allow-methods': 'POST', 'access-control-allow-headers': 'content-type' }).end();
      if (!aberta) return r.writeHead(503, { ...cors, 'content-type': 'application/json' }).end('{"erro":"fechada"}');
      let corpo = ''; for await (const x of q) corpo += x; r.writeHead(200, { ...cors, 'content-type': 'text/event-stream; charset=utf-8' });
      for await (const e of responder(JSON.parse(corpo))) { if (r.destroyed) return; r.write(`data: ${JSON.stringify(e)}\n\n`); } return r.end();
    }
    if (p === '/atendente/endereco.js') return r.writeHead(200, { 'content-type': TIPO['.js'] }).end(`export const ENDERECO = '${enderecoDe(porta)}';`);
    const pagina = paginas[`${p.slice(1)}index.html`]; if (p.endsWith('/') && pagina) return r.writeHead(200, { 'content-type': TIPO['.html'], 'cache-control': 'no-store' }).end(pagina);
    const f = path.join(casa, p); if (path.relative(casa, f).split(path.sep).some(x => x.startsWith('.'))) return r.writeHead(404).end();
    const c = await fs.readFile(f).catch(() => null); r.writeHead(c ? 200 : 404, { 'content-type': TIPO[path.extname(f)] ?? 'text/plain', 'cache-control': 'no-store' }).end(c ?? 'Não encontrado');
  });
  await new Promise(ok => servidor.listen(porta, '127.0.0.1', ok)); return servidor;
}
if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) { const porta = +(process.argv[2] ?? 4182); await abrir(porta); console.log(`Conversa de mentira em http://localhost:${porta}/pt/conversar/`); }
