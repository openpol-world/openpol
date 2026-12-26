// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// OpenPOL: the visit counter. A single file, to paste into the Cloudflare dashboard (free plan, D1 database).
// It only adds. It does not read or store the internet address, browser name, identifier or free text: what is not in the lists below is rejected.
// Needs two things in the dashboard: the `BANCO` binding, with the D1 database, and the `SENHA` secret, with 20 characters or more. `SITE` is optional: the site's origin, if it ever changes.
const SITE = 'https://openpol-world.github.io';
const LISTAS = {
  pagina: ['inicio', 'para', 'plano', 'doar', 'casa', 'anonimos', 'perguntas', 'oficial', 'cargos', 'manifesto', 'videos', 'filme', 'privacidade', 'ia', 'alma', 'imprensa', 'entrevista', 'casos', 'entregue', 'amanha', 'agentes', 'carceragem', 'laboratorio', 'cela-01'],
  lingua: ['pt', 'en', 'es', 'fr', 'de', 'ru', 'zh', 'ja', 'hi', 'bn', 'ur', 'ar', 'id', 'sw'],
  aparelho: ['celular', 'tablet', 'computador'],
  origem: ['direto', 'nosso', 'github', 'google', 'bing', 'duckduckgo', 'yahoo', 'yandex', 'baidu', 'ia', 'x', 'reddit', 'facebook', 'instagram', 'whatsapp', 'telegram', 'youtube', 'tiktok', 'linkedin', 'hackernews', 'discord', 'mastodon', 'bluesky', 'outro'],
  gesto: ['visita', 'abrir-tarefa', 'copiar-cofre', 'escolher-horas', 'baixar-video', 'copiar-video', 'compartilhar-video', 'filme-fim', 'trocar-lingua', 'estrela'],
};
const TAMANHO = 300, POR_MINUTO = 3000, MINIMO = 5, ESPERA = 10_000, HORA = 3_600_000, DIA = 24 * HORA;

let somas = new Map(), marcada = 0, minuto = 0, noMinuto = 0, pronto = false, guardada = null;
const soma = (quando, tipo, chave) => { const k = JSON.stringify([quando, tipo, chave]); somas.set(k, (somas.get(k) ?? 0) + 1); };

const TABELA = 'CREATE TABLE IF NOT EXISTS somas (quando TEXT NOT NULL, tipo TEXT NOT NULL, chave TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (tipo, quando, chave)) WITHOUT ROWID';
const SOMAR = "INSERT INTO somas (quando, tipo, chave, n) SELECT json_extract(value, '$[0]'), json_extract(value, '$[1]'), json_extract(value, '$[2]'), json_extract(value, '$[3]') FROM json_each(?1) WHERE true ON CONFLICT (tipo, quando, chave) DO UPDATE SET n = n + excluded.n";
async function preparar(casa) { if (!pronto) { await casa.BANCO.prepare(TABELA).run(); pronto = true; } }
async function gravar(casa) {
  marcada = 0; if (!somas.size) return; const leva = somas; somas = new Map();
  try { await preparar(casa); await casa.BANCO.prepare(SOMAR).bind(JSON.stringify([...leva].map(([k, n]) => [...JSON.parse(k), n]))).run(); }
  catch { if (somas.size + leva.size < 2000) for (const [k, n] of leva) somas.set(k, (somas.get(k) ?? 0) + n); }
}

const resposta = (status, corpo = null, mais = {}) => new Response(corpo && JSON.stringify(corpo), { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...(corpo && { 'content-type': 'application/json; charset=utf-8' }), ...mais } });
const DE_CASA = { 'access-control-allow-origin': 'http://127.0.0.1:4270' };
// The phone panel goes in here when juntar.mjs makes the paste file. It has no numbers or secrets: the numbers only come with the password.
const PAINEL = null;

/** The request body, without reading more than the maximum size. null: too big */
async function curto(pedido) {
  if (Number(pedido.headers.get('content-length')) > TAMANHO) return null; if (!pedido.body) return '';
  const leitor = pedido.body.getReader(), partes = []; let n = 0;
  for (;;) { const { done, value } = await leitor.read(); if (done) break; n += value.length; if (n > TAMANHO) { await leitor.cancel().catch(() => {}); return null; } partes.push(value); }
  const tudo = new Uint8Array(n); let i = 0; for (const p of partes) { tudo.set(p, i); i += p.length; } return new TextDecoder().decode(tudo);
}

async function contar(pedido, casa, ctx, agora) {
  if (pedido.headers.get('origin') !== (casa.SITE || SITE)) return resposta(403);
  const m = Math.floor(agora / 60_000); if (m !== minuto) { minuto = m; noMinuto = 0; } if (++noMinuto > POR_MINUTO) return resposta(429);
  const texto = await curto(pedido); if (texto === null) return resposta(413);
  let c; try { c = JSON.parse(texto); } catch { return resposta(400); }
  const campos = Object.keys(LISTAS); if (!c || typeof c !== 'object' || Object.keys(c).length !== campos.length || !campos.every(k => typeof c[k] === 'string' && LISTAS[k].includes(c[k]))) return resposta(400);
  const iso = new Date(agora).toISOString(), hora = iso.slice(0, 13), dia = iso.slice(0, 10);
  // Per hour, only the total visits. The rest is per day, and each sum is separate: country, page and device of the same visit cannot be joined
  if (c.gesto === 'visita') { soma(hora, 'hora', 'visita'); const pais = pedido.cf?.country; for (const k of ['pagina', 'lingua', 'aparelho', 'origem']) soma(dia, k, c[k]); soma(dia, 'pais', /^[A-Z]{2}$/.test(pais ?? '') && pais !== 'XX' ? pais.toLowerCase() : 'outros'); }
  else soma(dia, 'gesto', `${c.gesto} ${c.pagina}`);
  if (!marcada || agora - marcada > 3 * ESPERA) { marcada = agora; ctx.waitUntil(new Promise(r => setTimeout(r, casa.ESPERA ?? ESPERA)).then(() => gravar(casa))); }
  return resposta(204);
}

// Spaces at the ends do not count, and the same accented letter can be written in two ways: normalize leaves only one
const limpa = t => t.normalize('NFC').trim(), senhaBoa = casa => typeof casa.SENHA === 'string' && limpa(casa.SENHA).length >= 20;
/** The header only carries letters without accents. With an accent, a cedilla or an emoji, the panel sends "Senha" and the phrase in base64. */
function senhaDe(cabeca) { const c = cabeca.match(/^Senha ([A-Za-z0-9+/=]+)$/); if (!c) return limpa(cabeca.replace(/^Bearer /, '')); try { return limpa(new TextDecoder().decode(Uint8Array.from(atob(c[1]), x => x.charCodeAt(0)))); } catch { return ''; } }
const resumo = async t => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
/** The password is compared whole, always in the same time, so nobody finds it out letter by letter */
async function senhaCerta(pedido, casa) {
  if (!senhaBoa(casa)) return false; const [a, b] = await Promise.all([resumo(senhaDe(pedido.headers.get('authorization') ?? '')), resumo(limpa(casa.SENHA))]);
  let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0;
}

const SITES = { nosso: 'o nosso site', github: 'github.com', ia: 'assistentes de IA', x: 'x.com', reddit: 'reddit.com', hackernews: 'news.ycombinator.com', outro: 'outros' };
/** `linhas`: { quando, tipo, chave, n }. Countries and sites with fewer than 5 visits in the day go into "outros" before any calculation. The format is the one agreed with the panel. */
function montar(linhas, desde, agora) {
  const dia = i => new Date(agora - i * DIA).toISOString().slice(0, 10), dias = new Map(), so = tipo => linhas.filter(l => l.tipo === tipo); for (const { quando, n } of so('pagina')) dias.set(quando, (dias.get(quando) ?? 0) + n);
  const parte = quais => {
    const pares = tipo => { const m = new Map(); for (const { quando, chave, n } of so(tipo)) { if (!quais.has(quando)) continue; const k = ['pais', 'origem'].includes(tipo) && n < MINIMO ? 'outros' : tipo === 'origem' ? SITES[chave] ?? chave : chave; m.set(k, (m.get(k) ?? 0) + n); } return [...m].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)); };
    const paginas = pares('pagina'), gestos = new Map(); for (const [k, n] of pares('gesto')) { const g = k.split(' ')[0]; gestos.set(g, (gestos.get(g) ?? 0) + n); } const g = k => gestos.get(k) ?? 0;
    return { paises: pares('pais'), linguas: pares('lingua'), paginas, origens: pares('origem'), aparelhos: pares('aparelho'), caminho: { abriu: paginas.reduce((a, [, n]) => a + n, 0), tarefa: g('abrir-tarefa'), contribuir: g('escolher-horas'), cofre: g('copiar-cofre'), video: g('baixar-video') }, gestos: [...gestos], gestosPorPagina: pares('gesto').map(([k, n]) => [...k.split(' '), n]) };
  };
  return { versao: 1, lido: new Date(agora).toISOString(), desde, horas: so('hora').map(({ quando, n }) => [quando, n]), dias: [...dias], hoje: parte(new Set([dia(0)])), semana: parte(new Set(Array.from({ length: 7 }, (_, i) => dia(i)))) };
}
const LER = "SELECT quando, tipo, chave, n FROM somas WHERE tipo = 'hora' AND quando >= ?1 UNION ALL SELECT quando, tipo, chave, n FROM somas WHERE tipo = 'pagina' AND quando >= ?2 UNION ALL SELECT quando, tipo, chave, n FROM somas WHERE tipo IN ('lingua', 'aparelho', 'origem', 'pais', 'gesto') AND quando >= ?3";
async function numeros(pedido, casa, agora) {
  if (!await senhaCerta(pedido, casa)) return resposta(401, { erro: 'senha' }, DE_CASA);
  if (guardada && agora - guardada.quando < 50_000) return resposta(200, guardada.corpo, DE_CASA);
  try {
    const antes = q => new Date(agora - q).toISOString(); await preparar(casa); const { results } = await casa.BANCO.prepare(LER).bind(antes(47 * HORA).slice(0, 13), antes(89 * DIA).slice(0, 10), antes(6 * DIA).slice(0, 10)).all(), { results: [primeiro] } = await casa.BANCO.prepare("SELECT quando FROM somas WHERE tipo = 'pagina' ORDER BY quando LIMIT 1").bind().all();
    guardada = { quando: agora, corpo: montar(results, primeiro?.quando ?? antes(0).slice(0, 10), agora) }; return resposta(200, guardada.corpo, DE_CASA);
  } catch { return resposta(503, { erro: 'banco' }, DE_CASA); }
}

/** To check that everything was connected right. Must show no numbers. */
async function estado(casa) {
  let banco = false; try { await preparar(casa); await casa.BANCO.prepare('SELECT n FROM somas LIMIT 1').all(); banco = true; } catch { }
  return resposta(200, { contando: banco && senhaBoa(casa), banco, senha: senhaBoa(casa) });
}

export default {
  async fetch(pedido, casa, ctx) {
    try {
      const url = new URL(pedido.url), agora = casa.AGORA ?? Date.now(), quer = `${pedido.method} ${url.pathname}`;
      if (quer === 'POST /contar') return await contar(pedido, casa, ctx, agora);
      if (quer === 'GET /numeros') return await numeros(pedido, casa, agora);
      if (quer === 'OPTIONS /numeros') return resposta(204, null, { ...DE_CASA, 'access-control-allow-methods': 'GET', 'access-control-allow-headers': 'authorization', 'access-control-max-age': '86400' });
      if (quer === 'GET /painel' && PAINEL) return new Response(PAINEL.html, { headers: PAINEL.cabecalhos });
      if (quer === 'GET /estado') return await estado(casa);
      return resposta(404);
    } catch { return resposta(500); }
  },
};
