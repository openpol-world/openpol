// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Tests of the counter, which adds and forgets: the server really runs, with an in-memory SQLite database like Cloudflare's.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { DatabaseSync } from 'node:sqlite'; import { execFileSync } from 'node:child_process';
import { ENDERECO } from './endereco.js'; import * as IA from '../atendente/endereco.js'; import { juntar } from './juntar.mjs'; import { IDIOMAS } from '../idiomas/lista.js';
import { aparelho, deOnde, gestoDe, ligar, pedeParaNao } from '../chamado/contar.js';
const SITE = 'https://openpol-world.github.io', SENHA = 'uma senha de teste bem comprida', T0 = Date.parse('2026-12-24T17:20:00Z'), DIA = 86_400_000;
const fonte = fs.readFileSync(new URL('servidor.js', import.meta.url), 'utf8'), LISTAS = Object.fromEntries([...fonte.matchAll(/^ {2}(\w+): (\[.*\]),$/gm)].map(([, k, l]) => [k, JSON.parse(l.replaceAll("'", '"'))]));
let vez = 0;
async function novo(mais = {}) {
  const db = new DatabaseSync(':memory:'), cai = { banco: false }, prepare = (sql, args = []) => ({ bind: (...a) => prepare(sql, a), async run() { if (cai.banco) throw new Error('limite'); db.prepare(sql).run(...args); return {}; }, async all() { if (cai.banco) throw new Error('limite'); return { results: db.prepare(sql).all(...args) }; } });
  const { default: s } = await import(`./servidor.js?vez=${++vez}`), casa = { BANCO: { prepare }, SENHA, ESPERA: 0, AGORA: T0, ...mais }, espera = [], ctx = { waitUntil: p => espera.push(p) };
  const manda = async (corpo, { origem = SITE, pais = 'BR', cabeca = {} } = {}) => { const r = new Request('https://x.example/contar', { method: 'POST', body: typeof corpo === 'string' ? corpo : JSON.stringify(corpo), headers: { origin: origem, ...cabeca } }); Object.defineProperty(r, 'cf', { value: { country: pais } }); const x = await s.fetch(r, casa, ctx); return x.status; };
  const pega = async (caminho, cabeca = { authorization: `Bearer ${SENHA}` }, method = 'GET') => { const r = await s.fetch(new Request(`https://x.example${caminho}`, { method, headers: cabeca }), casa, ctx); const texto = await r.text(); let corpo = null; try { corpo = JSON.parse(texto); } catch { } return { status: r.status, cabeca: r.headers, corpo, texto }; };
  return { db, cai, casa, manda, pega, grava: async () => { while (espera.length) await espera.shift(); }, linhas: () => db.prepare('SELECT * FROM somas ORDER BY quando, tipo, chave').all().map(x => ({ ...x })) };
}
const visita = (mais = {}) => ({ pagina: 'inicio', lingua: 'pt', aparelho: 'celular', origem: 'github', gesto: 'visita', ...mais });

test('soma visitas e gestos, junta no banco e devolve os números com a senha', async () => {
  const s = await novo(); for (let i = 0; i < 6; i++) assert.equal(await s.manda(visita()), 204); await s.grava(); assert.equal(await s.manda(visita({ pagina: 'doar', lingua: 'en', aparelho: 'computador', origem: 'direto' })), 204); assert.equal(await s.manda(visita({ gesto: 'estrela' })), 204); await s.grava();
  const { status, corpo: n, cabeca } = await s.pega('/numeros'); assert.equal(status, 200); assert.equal(cabeca.get('cache-control'), 'no-store'); assert.deepEqual([n.versao, n.lido, n.desde], [1, '2026-12-24T17:20:00.000Z', '2026-12-24']); assert.deepEqual(n.horas, [['2026-12-24T17', 7]]); assert.deepEqual(n.dias, [['2026-12-24', 7]]);
  assert.deepEqual(n.hoje.paginas, [['inicio', 6], ['doar', 1]]); assert.deepEqual(n.hoje.linguas, [['pt', 6], ['en', 1]]); assert.deepEqual(n.hoje.paises, [['br', 7]]); assert.deepEqual(n.hoje.origens, [['github.com', 6], ['outros', 1]]); assert.deepEqual(n.hoje.caminho, { abriu: 7, tarefa: 0, contribuir: 0, cofre: 0, video: 0 }); assert.deepEqual(n.hoje.gestosPorPagina, [['estrela', 'inicio', 1]]); assert.deepEqual(n.semana, n.hoje);
  for (const [gesto, passo] of [['abrir-tarefa', 'tarefa'], ['escolher-horas', 'contribuir'], ['copiar-cofre', 'cofre'], ['baixar-video', 'video']]) { await s.manda(visita({ gesto })); await s.grava(); s.casa.AGORA += 60_000; assert.equal((await s.pega('/numeros')).corpo.hoje.caminho[passo], 1, gesto); }
});
test('horas são as últimas 48, dias os últimos 90, semana os últimos sete', async () => {
  const s = await novo(); for (const d of [100, 89, 7, 6, 1, 0]) { s.casa.AGORA = T0 - d * DIA; await s.manda(visita()); await s.grava(); } s.casa.AGORA = T0 + 60_000; const { corpo: n } = await s.pega('/numeros'); assert.equal(n.desde, '2026-09-15'); assert.deepEqual(n.dias.map(([d]) => d), ['2026-09-26', '2026-12-17', '2026-12-18', '2026-12-23', '2026-12-24']); assert.deepEqual(n.horas.map(([h]) => h), ['2026-12-23T17', '2026-12-24T17']); assert.equal(n.semana.caminho.abriu, 3); assert.equal(n.hoje.caminho.abriu, 1);
  const vazio = await novo(); assert.deepEqual((await vazio.pega('/numeros')).corpo.dias, []);
});
test('o banco só tem somas: nada que junte duas coisas da mesma visita, e nenhum endereço, navegador ou texto', async () => {
  const s = await novo(); await s.manda(visita(), { cabeca: { 'cf-connecting-ip': '203.0.113.9', 'user-agent': 'Navegador/9' } }); await s.grava(); const l = s.linhas(); assert.deepEqual(l.map(x => [x.quando, x.tipo, x.chave, x.n]), [['2026-12-24', 'aparelho', 'celular', 1], ['2026-12-24', 'lingua', 'pt', 1], ['2026-12-24', 'origem', 'github', 1], ['2026-12-24', 'pagina', 'inicio', 1], ['2026-12-24', 'pais', 'br', 1], ['2026-12-24T17', 'hora', 'visita', 1]]);
  assert.doesNotMatch(fonte, /connecting-ip|x-forwarded|x-real-ip|user-agent|console\.|cookie|cf\?*\.(?!country)/i, 'o programa nem olha para isso');
});
test('país com menos de 5 visitas no dia vira "outros", dia por dia', async () => {
  const s = await novo(); for (let i = 0; i < 5; i++) await s.manda(visita()); for (let i = 0; i < 4; i++) await s.manda(visita(), { pais: 'AD' }); for (const pais of ['XX', 'T1', null]) await s.manda(visita(), { pais }); await s.grava();
  s.casa.AGORA = T0 + DIA; for (let i = 0; i < 4; i++) await s.manda(visita(), { pais: 'AD' }); await s.grava(); const { corpo: n } = await s.pega('/numeros'); assert.deepEqual(n.hoje.paises, [['outros', 4]]); assert.deepEqual(n.semana.paises, [['outros', 11], ['br', 5]]); assert.ok(!JSON.stringify(n).includes('"ad"'));
});
test('fora das listas, de outro site, grande demais ou em enxurrada: recusado, e nada é somado', async () => {
  const s = await novo(); for (const c of [visita({ pagina: 'porta' }), visita({ pagina: 'contatos' }), visita({ gesto: 'meu texto' }), visita({ origem: 'https://exemplo.example/eu' }), { ...visita(), nome: 'x' }, { pagina: 'inicio' }, visita({ lingua: ['pt'] }), 'oi', 'null', '[]', '']) assert.equal(await s.manda(c), 400, JSON.stringify(c));
  for (const origem of ['https://golpe.example', 'null', `${SITE}.golpe.example`]) assert.equal(await s.manda(visita(), { origem }), 403); assert.equal(await s.manda('x'.repeat(301)), 413); await s.grava(); assert.equal((await s.pega('/numeros')).corpo.semana.caminho.abriu, 0);
  let ultimo; for (let i = 0; i < 3001; i++) ultimo = await s.manda(visita()); assert.equal(ultimo, 429); s.casa.AGORA = T0 + 60_000; assert.equal(await s.manda(visita()), 204, 'no minuto seguinte, volta');
});
test('sem a senha certa, nada; senha curta não abre; só o painel do fundador lê de outro endereço', async () => {
  const s = await novo(); for (const c of [{}, { authorization: 'Bearer ' }, { authorization: `Bearer ${SENHA}x` }, { authorization: `Bearer ${SENHA.slice(1)}` }]) { const r = await s.pega('/numeros', c); assert.equal(r.status, 401); assert.deepEqual(r.corpo, { erro: 'senha' }); }
  assert.equal((await s.pega(`/numeros?senha=${encodeURIComponent(SENHA)}`, {})).status, 401, 'a senha no endereço não vale'); const curta = await novo({ SENHA: '1234' }); assert.equal((await curta.pega('/numeros', { authorization: 'Bearer 1234' })).status, 401); const sem = await novo({ SENHA: undefined }); assert.equal((await sem.pega('/numeros', { authorization: 'Bearer undefined' })).status, 401);
  const o = await s.pega('/numeros', { origin: 'null' }, 'OPTIONS'); assert.equal(o.status, 204); assert.equal(o.cabeca.get('access-control-allow-origin'), 'http://127.0.0.1:4270'); assert.equal(o.cabeca.get('access-control-allow-headers'), 'authorization'); assert.match(fonte, /\|= a\[i\] \^ b\[i\]/);
});
test('/estado diz o que falta, sem mostrar número nem senha', async () => {
  const s = await novo(); assert.deepEqual((await s.pega('/estado', {})).corpo, { contando: true, banco: true, senha: true }); const x = await novo({ BANCO: undefined, SENHA: 'curta' }); assert.deepEqual((await x.pega('/estado', {})).corpo, { contando: false, banco: false, senha: false }); assert.equal((await s.pega('/outra')).status, 404);
});
test('banco fora do ar: o site recebe a mesma resposta, e o que foi somado espera', async () => {
  const s = await novo(); s.cai.banco = true; assert.equal(await s.manda(visita()), 204); await s.grava(); assert.deepEqual((await s.pega('/numeros')).corpo, { erro: 'banco' }); s.cai.banco = false; assert.equal(await s.manda(visita()), 204); await s.grava(); assert.equal((await s.pega('/numeros')).corpo.hoje.caminho.abriu, 2); const sem = await novo({ BANCO: undefined }); assert.equal(await sem.manda(visita()), 204); await sem.grava();
});
test('o arquivo de colar é um só, entrega o painel do celular e não tem senha dentro', async () => {
  const html = '<!doctype html><title>Painel</title><script>const x = "</script>\u2028$&`${1}"', tudo = juntar(fonte, { html, cabecalhos: { 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': "default-src 'none'" } }); assert.doesNotMatch(tudo, /^\s*import\s/m); assert.equal(juntar(fonte, null), fonte);
  const { default: s } = await import(`data:text/javascript;base64,${Buffer.from(tudo).toString('base64')}`), r = await s.fetch(new Request('https://x.example/painel'), {}, {}); assert.equal(r.status, 200); assert.equal(await r.text(), html); assert.equal(r.headers.get('content-security-policy'), "default-src 'none'"); assert.equal((await (await novo()).pega('/painel')).status, 404, 'sem painel dentro, não existe');
});

const pagina = ({ nav = {}, jan = {}, conta = 'inicio', veio = '', guardado = {}, estado = 'visible' } = {}) => {
  const ouve = {}, mandou = [], doc = { documentElement: { lang: 'pt-BR', dataset: { conta } }, referrer: veio, visibilityState: estado, addEventListener: (t, f) => { (ouve[t] ??= []).push(f); } };
  return { mandou, guardado, doc, dispara: (t, e) => ouve[t]?.forEach(f => f(e)), jan: { document: doc, navigator: { sendBeacon: (u, c) => (mandou.push([u, JSON.parse(c)]), true), ...nav }, location: { origin: SITE }, screen: { width: 360, height: 780 }, matchMedia: () => ({ matches: true }), sessionStorage: { getItem: k => guardado[k] ?? null, removeItem: k => { delete guardado[k]; } }, ...jan } };
};
const alvo = (href, { linguas = false, gesto } = {}) => ({ dataset: { gesto }, href, closest(q) { return q === '[data-gesto]' ? gesto ? this : null : q === 'a[href]' ? href ? this : null : q === '#linguas' && linguas ? this : null; } });
test('a página conta uma visita, e cada gesto uma vez; o servidor aceita o que ela manda', async () => {
  const p = pagina({ veio: 'https://github.com/alguem/coisa-particular' }); assert.equal(ligar('https://x.example', p.jan), true); p.dispara('visibilitychange', {}); for (let i = 0; i < 3; i++) p.dispara('click', { target: alvo(null, { gesto: 'copiar-cofre' }) }); p.dispara('openpol-gesto', { detail: 'filme-fim' }); p.dispara('click', { target: alvo(null) });
  assert.deepEqual(p.mandou.map(([u, c]) => [u, c.gesto]), [['https://x.example/contar', 'visita'], ['https://x.example/contar', 'copiar-cofre'], ['https://x.example/contar', 'filme-fim']]); assert.deepEqual(p.mandou[0][1], visita()); assert.ok(!JSON.stringify(p.mandou).includes('alguem')); const s = await novo(); for (const [, c] of p.mandou) assert.equal(await s.manda(c), 204);
});
test('quem pede para não ser seguido não é contado; desligado, nada sai; escondida, espera', () => {
  for (const x of [{ nav: { globalPrivacyControl: true } }, { nav: { doNotTrack: '1' } }, { jan: { doNotTrack: '1' } }, { conta: undefined }]) { const p = pagina({ ...x, guardado: { 'openpol-de': 'https://x.com/a' } }); if ('conta' in x) delete p.doc.documentElement.dataset.conta; assert.equal(ligar('https://x.example', p.jan), false); p.dispara('click', { target: alvo(null, { gesto: 'estrela' }) }); assert.equal(p.mandou.length, 0); assert.deepEqual(p.guardado, {}); }
  assert.equal(pedeParaNao({ doNotTrack: '0' }, {}), false); const d = pagina(); assert.equal(ligar('', d.jan), false); assert.equal(d.mandou.length, 0); const e = pagina({ estado: 'hidden' }); ligar('https://x.example', e.jan); assert.equal(e.mandou.length, 0); e.doc.visibilityState = 'visible'; e.dispara('visibilitychange', {}); assert.equal(e.mandou.length, 1);
  const quebra = pagina({ nav: { sendBeacon() { throw new Error('fora do ar'); } } }); assert.doesNotThrow(() => ligar('https://x.example', quebra.jan));
});
test('de onde veio vira um nome da lista, no próprio aparelho; o que não está nela é "outro"', () => {
  for (const [u, o] of [['', 'direto'], [`${SITE}/openpol/`, 'nosso'], ['https://www.google.com.br/', 'google'], ['android-app://com.google.android.gm/', 'google'], ['https://t.co/abc', 'x'], ['https://news.ycombinator.com/item?id=1', 'hackernews'], ['https://chatgpt.com/', 'ia'], ['https://gemini.google.com/app', 'ia'], ['https://l.facebook.com/l.php', 'facebook'], ['https://pagina-da-maria.example/', 'outro'], ['https://notgithub.com/', 'outro'], ['lixo', 'outro']]) { assert.equal(deOnde(u, SITE), o, u); assert.ok(LISTAS.origem.includes(o)); }
  const guardado = { 'openpol-de': 'https://www.reddit.com/r/x' }, p = pagina({ veio: `${SITE}/openpol/plano/`, guardado }); ligar('https://x.example', p.jan); assert.equal(p.mandou[0][1].origem, 'reddit', 'a troca de língua não apaga de onde a pessoa veio'); assert.deepEqual(guardado, {});
  assert.deepEqual([aparelho(false, 900), aparelho(true, 360), aparelho(true, 800)], ['computador', 'celular', 'tablet']);
});
test('os toques: língua, estrela e o que tem data-gesto; o SOS, nunca', () => {
  assert.equal(gestoDe(alvo(`${SITE}/openpol/pt/porta/#sos`), 'https://github.com/x/y'), null);   const casa = 'https://github.com/x/y'; assert.equal(gestoDe(alvo(`${SITE}/es/?l=es`, { linguas: true }), casa), 'trocar-lingua'); assert.equal(gestoDe(alvo('https://github.com/x/y/'), casa), 'estrela'); assert.equal(gestoDe(alvo('https://github.com/x/y/issues'), casa), null); assert.equal(gestoDe(alvo('https://github.com/x/y'), ''), null); assert.equal(gestoDe(alvo(null, { gesto: 'copiar-cofre' }), casa), 'copiar-cofre');
});
test('as línguas do contador são as da casa, e cada nome que o programa usa está nas listas', () => {
  assert.deepEqual([...LISTAS.lingua].sort(), IDIOMAS.map(l => l.sigla).sort()); const c = fs.readFileSync(new URL('../chamado/contar.js', import.meta.url), 'utf8'); for (const [, n] of c.matchAll(/\['([a-z]+)', \//g)) assert.ok(LISTAS.origem.includes(n), n); for (const g of ['trocar-lingua', 'estrela', 'visita']) assert.ok(LISTAS.gesto.includes(g)); assert.ok(!LISTAS.gesto.includes('sos')); assert.ok(!LISTAS.pagina.some(p => ['porta', 'ponte', 'conversar', 'contatos'].includes(p)));
});
test('a senha com acento, cedilha, emoji ou espaço nas pontas abre, e a errada não', async () => {
  const codigo = t => `Senha ${Buffer.from(t, 'utf8').toString('base64')}`;
  for (const senha of ['coração maçã avó três ônibus', 'cinco palavras e um 🐢 no fim', 'مفتاح طويل جدا للوحة الزيارات', SENHA]) {
    const s = await novo({ SENHA: `  ${senha}\n` }); assert.equal((await s.pega('/estado', {})).corpo.senha, true, senha);
    for (const t of [senha, ` ${senha} `, senha.normalize('NFD')]) assert.equal((await s.pega('/numeros', { authorization: codigo(t) })).status, 200, t);
    for (const c of [codigo(`${senha}x`), codigo(senha.slice(1)), codigo(''), 'Senha', 'Senha %%%', 'Senha =', 'Senha /w==']) assert.equal((await s.pega('/numeros', { authorization: c })).status, 401, c);
  }
  const s = await novo({ SENHA: `${SENHA} ` }); assert.equal((await s.pega('/numeros', { authorization: `Bearer   ${SENHA}  ` })).status, 200); assert.equal((await s.pega('/numeros', { authorization: `Bearer ${SENHA.replace('senha', 'sênha').normalize('NFD').replace(/[^ -~]/g, '')}x` })).status, 401);
  const so = await novo({ SENHA: `${'a'.repeat(19)}      ` }); assert.equal((await so.pega('/estado', {})).corpo.senha, false, 'espaço não completa as 20 letras');
});
test('as salas e os contatos nunca carregam o contador, e o navegador não deixa nada sair delas', () => {
  assert.ok(ENDERECO === '' || /^https:\/\/[a-z0-9.-]+$/.test(ENDERECO)); const f = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', `import { paginas, SALAS } from './chamado/gerar.mjs'; const f = await paginas(); console.log(JSON.stringify(Object.entries(f).filter(([k]) => SALAS.concat('contatos').some(s => k.split('/').at(-2) === s)).map(([k, h]) => [k, /chamado\\/contar\\.js/.test(h), h.match(/content="[^"]*connect-src ([^;"]+)/)?.[1]])))`], { cwd: new URL('..', import.meta.url), encoding: 'utf8', maxBuffer: 1e9 }));
  assert.ok(f.length > 50); for (const [k, conta, rede] of f) { assert.equal(conta, false, k); assert.ok(["'none'", IA.ENDERECO, IA.ENDERECO_NEOCOP].filter(Boolean).includes(rede), `${k}: ${rede}`); if (k.includes('porta/') && !IA.ENDERECO) assert.equal(rede, "'none'", k); }
});
