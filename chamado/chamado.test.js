// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Checks the call: whole pages in each language, no broken address, complete tasks and translations with the same pieces.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { createHash } from 'node:crypto'; import { paginas, PARTES, ENDERECOS, enderecosDe, mapaDoSite, LINGUAS, SALAS, CONVERSA, VIDEOS, CONTAGEM, PORTUGUES, AVISAM, NEOCOP, comNeocop, faltaNa, prende, falaDaSala, imagem, previa, modulos, manifesto } from './gerar.mjs'; import { CENAS } from './cenas.js'; import { PAISES_NA_LISTA } from '../modulos/quantos.js'; import { ICONES } from '../design/pecas/icones.js'; import { PAISES, MUNDO, juntar } from '../modulos/indice.js';
import { PUBLICACAO, noProjeto, pegarTarefa } from './publicacao.js'; import { LISTA } from './lista.js'; import { ABREM, TAMBEM, existeEm, INTEIRAS, DIZ, paginaDe, vaiNaPilha } from './abrem.js'; import { DIAS, VOTO, REPETE, SEM_MARCO, marco, daLista } from '../conselho/marco.js'; import { conferir } from './conferir-lista.mjs'; import { PRAZOS } from '../conselho/proposta.js'; import { CHAVES } from '../conselho/contas.js'; import { todas, de } from './tarefas.js'; import { conta, DOACAO_MEDIA, degraus, PLACA } from './contas.js'; import { QUEM } from './quem.js';
const raiz = path.join(import.meta.dirname, '..'), siglas = LINGUAS.map(l => l.sigla), pastaDe = s => LINGUAS.find(l => l.sigla === s).pasta;
const ler = async s => ({ T: (await import(`./textos.${s}.js`)).default, P: await import(`./publicos.${s}.js`), F: (await import(`./frentes.${s}.js`)).FRENTES }), feitas = await paginas();

test('a lista de tarefas do GitHub está em dia com os textos', () => { for (const [onde, texto] of Object.entries(feitas).filter(([f]) => f.endsWith('.md'))) assert.equal(fs.readFileSync(path.join(raiz, onde), 'utf8').replace(/\r/g, ''), texto, `Rode: node chamado/gerar.mjs (${onde})`); });
test('nenhum endereço da casa está quebrado, e nenhum começa na raiz do site', () => {
  for (const [onde, html] of Object.entries(feitas)) if (onde.endsWith('.html')) for (const h of [...[...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(m => m[1]), ...Object.values(JSON.parse(html.match(/<script type="importmap">(.*?)<\/script>/)?.[1] ?? '{}').imports ?? {})]) {
    if (/^(https?:|data:|#|tel:|mailto:)/.test(h)) continue; assert.ok(!h.startsWith('/'), `${onde}: ${h}`); const alvo = path.posix.join(path.posix.dirname(onde), h.split(/[?#]/)[0]), pagina = `${alvo.replace(/^\.\/?/, '').replace(/([^/])$/, '$1/')}index.html`; assert.ok(feitas[pagina] || feitas[alvo] || (fs.existsSync(path.join(raiz, alvo)) && !fs.statSync(path.join(raiz, alvo)).isDirectory()), `${onde}: ${h}`);
  }
});
test('cada página existe em todas as línguas, com o menu inteiro, e só roda programa da casa', () => {
  for (const l of LINGUAS) for (const p of [...enderecosDe(l), ...SALAS.map(s => `${s}/`)]) {
    const html = feitas[`${l.pasta}${p}index.html`]; assert.ok(html, `${l.sigla}: ${p}`); assert.match(html, new RegExp(`<script src="[./]+idiomas/escolher\\.js" data-linguas="${siglas.filter(s => existeEm(p, s)).join(' ')}" data-aqui="${l.sigla}" data-raiz="[./]+" data-pasta="${p}">`));
    if (!SALAS.includes(p.slice(0, -1))) { assert.ok(html.includes(`<html lang="${l.lang}" dir="${l.dir}"`)); for (const x of LINGUAS) { const la = existeEm(p, x.sigla) ? p : ''; assert.ok(html.includes(`${x.pasta}${la}?l=${x.sigla}${la ? '' : '#inicio'}" lang="${x.lang}"`), `${l.sigla} ${p}: falta ${x.nome} no menu`); } }
    const mapa = html.match(/<script type="importmap">(.*?)<\/script>/)?.[1], regra = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1]; assert.ok(regra, `${l.sigla} ${p}: a página precisa da regra de segurança`); const conta = html.includes(' data-conta="') ? new URL(CONTAGEM).origin : ''; assert.equal(Boolean(conta), Boolean(CONTAGEM) && p !== 'contatos/' && !SALAS.includes(p.slice(0, -1)), `${l.sigla} ${p}: só o chamado conta, e só com o contador ligado`);
    const id = p.slice(0, -1) || 'inicio', fala = SALAS.includes(id) ? falaDaSala(l, []) : l, pode = [conta, id === 'videos' && new URL(VIDEOS).origin, CONVERSA && ['conversar', 'porta'].includes(id) && new URL(CONVERSA).origin, id !== 'voz/abertura' && comNeocop(id, fala) && new URL(NEOCOP).origin].filter(Boolean).sort();
    assert.deepEqual(regra.match(/connect-src ([^;]+);/)[1].split(' ').sort(), pode.length ? pode : ["'none'"], `${l.sigla} ${p}: cada página só fala com o contador, os vídeos ou a IA, e só com a que é dela`); if (id === 'videos') assert.ok(regra.includes(`media-src ${new URL(VIDEOS).origin} blob:;`)); if (mapa) assert.ok(regra.includes(`'sha256-${createHash('sha256').update(mapa).digest('base64')}'`), `${l.sigla} ${p}: o navegador recusaria o mapa`);
  }
});
test('toda página tem o convite para levar a uma pessoa, e na Delegacia ele só leva os contatos oficiais', async () => {
  for (const l of LINGUAS) for (const p of enderecosDe(l)) assert.match(feitas[`${l.pasta}${p}index.html`], /id="levar" data-/, `${l.sigla} ${p}`);
  const { levar } = (await import('./mais.pt.js')).default, FRASE = 'A maior IA do mundo está nascendo, ela é sua e quem controla somos todos nós!'; for (const [id, m] of Object.entries(levar.mensagens)) assert.ok(m.includes(FRASE), id); assert.equal(levar.mensagens.anonimos, FRASE, 'na página do anonimato, só a frase'); assert.equal(levar.mensagens.plano, FRASE, 'no plano também: gestão não é assunto de convite');
  assert.match(fs.readFileSync(path.join(raiz, 'chamado/convite.js'), 'utf8'), /=== 'delegacia' \? levar\('contatos'/); assert.doesNotMatch(fs.readFileSync(path.join(raiz, 'chamado/levar.js'), 'utf8'), /<script|createElement\('script|fetch\(/, 'nenhum programa de rede social');
});
test('a página do anonimato diz o texto aprovado, inteiro, sem depender de programa', () => {
  const html = feitas['pt/anonimos/index.html']; for (const x of ['Quem são vocês?', 'A pergunta é justa.', 'Somos cinco pessoas, de três continentes, e nos conhecemos. Já construímos muito, juntos e separados. Escolhemos não assinar.', 'Porque isto não pode ter dono.', 'Porque quem enfrenta o crime, o ódio e o poder vira alvo.', 'O anonimato não nos protege da lei, nem de responder pelo que fizermos.', 'Não siga cinco desconhecidos. Confira o trabalho, e depois ocupe o nosso lugar.', 'Se der certo, a resposta vai ser: o mundo.']) assert.ok(html.includes(x), x);
});
for (const s of siglas) test(`${s}: tarefas, públicos e cenas completos`, async () => {
  const { T, P, F } = await ler(s), t = todas(F), ids = new Set(t.map(x => x.id)); assert.equal(ids.size, t.length, 'tarefa repetida');
  for (const f of F) { assert.ok(ICONES.includes(f.icone), f.id); assert.ok(f.tarefas.length >= 2, f.id); }
  for (const x of t) { assert.ok(['minutos', 'hora', 'dia', 'semana'].includes(x.tamanho), x.id); assert.ok(x.pronto && x.quem.every(q => P.PUBLICOS.some(p => p.id === q)), x.id); }
  for (const p of P.PUBLICOS) { assert.ok(ICONES.includes(p.icone), p.id); assert.ok(de(F, p.id).length >= 3, `${p.id} tem poucas tarefas`); assert.ok(p.jogo.length === 2 && p.falta.length === 2 && p.chega && p.faca.h, p.id); }
  for (const c of T.inicio.cenas) assert.ok(CENAS[c.cena], c.cena); const de0 = x => x.PUBLICOS.find(p => p.id === 'atacado').faca.situacoes, socorro = de0(P), semCelular = de0((await ler('pt')).P).findIndex(([n]) => n === 'Celular levado'); assert.ok(semCelular >= 0); for (const [i, [nome, l]] of socorro.entries()) { assert.ok(juntar('br', l, s).every(x => x.nome && x.nota), nome); if (i !== semCelular) for (const m of [...PAISES, MUNDO]) assert.ok(juntar(m.id, l, s).length, `${m.id}: ${nome}`); }
  assert.equal(T.plano.etapas.length, 7); assert.ok(T.plano.etapas.slice(3).every(e => e.centro <= 0), 'da entrega em diante, quem começou fica sem chave'); assert.doesNotMatch(JSON.stringify([T, P.PUBLICOS, P.TELA, F]), /—/, 'sem travessão');
});
test('o Início: a primeira tela tem uma frase e dois botões, e nas missões, em toda página, o dourado é sempre o último', async () => {
  for (const s of siglas) {
    const cena = (await import(`./comecou.${s}.js`)).default.cenas[0]; assert.equal(typeof cena.h, 'string', s); assert.deepEqual(cena.botoes.map(b => b[0]), ['#quem', 'voz/abertura/'], s);
    for (const p of ['', 'casa/', 'agentes/']) { const missoes = feitas[`${pastaDe(s)}${p}index.html`].split('id="missoes"')[1].split('</section>')[0], pares = [...missoes.matchAll(/<div class="op-botoes">([^]*?)<\/div>/g)].map(m => [...m[1].matchAll(/class="(op-botao[^"]*)"/g)].map(b => b[1].includes('cheio')));
    assert.equal(pares.length, 7, s + p); for (const b of pares) assert.deepEqual(b, b.length > 1 ? [false, true] : [true], s + p); }
  }
});
test('a abertura nova: cada cena tem desenho e fonte com https, e a peça da vitrine só aparece quando a página dela existe', async () => {
  const pt = (await import('./comecou.pt.js')).default; for (const s of siglas) {
    const f = `chamado/comecou.${s}.js`, html = feitas[`${pastaDe(s)}index.html`]; if (!fs.existsSync(path.join(raiz, f))) { assert.doesNotMatch(html, /id="vitrine"/, s); continue; }
    const x = (await import(`./comecou.${s}.js`)).default; assert.deepEqual(x.cenas.map(c => c.cena), pt.cenas.map(c => c.cena), s); assert.deepEqual(x.vitrine.pecas.map(p => [p.vai, p.icone]), pt.vitrine.pecas.filter(p => existeEm(p.vai, s)).map(p => [p.vai, p.icone]), s); assert.doesNotMatch(JSON.stringify(x), /—/, 'sem travessão');
    for (const c of x.cenas) { assert.ok(CENAS[c.cena], c.cena); assert.ok(html.includes(`data-cena="${c.cena}"`), c.cena); assert.ok(c.h, `${s} ${c.cena}: sem frase`); if (c.antes) assert.ok(CENAS[c.antes], c.antes); for (const [n, u] of c.fontes ?? []) assert.ok(n && new URL(u).protocol === 'https:', u); }
    for (const c of ['enxame', 'alarme', 'filha', 'voz']) assert.ok(x.cenas.find(y => y.cena === c).fontes?.length, `${s} ${c}: o que aconteceu tem fonte`); assert.equal(x.cenas.find(c => c.cena === 'trancas').lista.length, 3); for (const d of [x.descricao, ...Object.values(x.descricoes)]) assert.ok(d.length <= 170, `${s}: a descrição cabe no Google`);
    const vitrine = html.split('id="vitrine"')[1].split('</section>')[0]; for (const p of x.vitrine.pecas) { assert.ok(ICONES.includes(p.icone), p.icone); const existe = Boolean(feitas[`${pastaDe(s)}${p.vai.split('#')[0]}index.html`]); assert.equal(vitrine.includes(p.vai), existe, p.vai); assert.equal(html.match(/<nav id="menu"[^]*?<\/nav>/)[0].includes(`ch-vitrine-menu`), true); }
  }
});
const forma = v => typeof v === 'function' ? 'f' : Array.isArray(v) ? v.map(forma) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, forma(x)])) : typeof v;
/** Everything that is not a sentence: address, icon, code. No translation touches it. A number with a full stop ("14.") is a sentence: each language closes in its own way. */
const fixos = (v, onde = '') => typeof v === 'string' ? /^(?!\d+\.$)[a-z0-9_./#-]+$/.test(v) ? [[onde, v]] : [] : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => fixos(x, `${onde}.${k}`)) : [];
/** The same question to both versions: what goes into the sentence in Portuguese also goes into the other */
const usa = (f, n) => { const args = Array.from({ length: Math.max(f.length, n) }, (_, i) => 700 + i); for (const quais of [args, args.map(String)]) try { const s = JSON.stringify(f(...quais)); return args.filter(a => s.replace(/[.,\s]/g, '').includes(String(a))); } catch { /* the sentence expected a word, not a number */ } return null; };
/** The Report account changes order with the language ("Nina, cashier on the lane" or "from the lane, the cashier Nina"). What cannot be missing is each piece that gives the person away */
const semOrdem = v => Array.isArray(v) ? v.map(semOrdem) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'relato' && Array.isArray(x) ? x.filter(Array.isArray).map(p => { assert.ok(p.length === 2 && p[0].trim(), JSON.stringify(p)); return p[1]; }).sort() : semOrdem(x)])) : v;
const funcoes = (v, onde = '') => typeof v === 'function' ? [[onde, v]] : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => funcoes(x, `${onde}.${k}`)) : [];
/** Portuguese and English moved ahead in these. The other languages keep the previous version, whole, until the translation */
const ESPERAM = [];
for (const l of LINGUAS.filter(l => l.sigla !== 'pt')) test(`${l.sigla}: cada tradução tem as mesmas peças que o português`, async () => {
  for (const f of PORTUGUES.filter(f => !faltaNa(l).includes(f) && !f.endsWith('frases.pt.js'))) {
    if (l.sigla !== 'en' && ESPERAM.includes(f)) { const [x, y] = await Promise.all([f, f.replace('.pt.js', `.${l.sigla}.js`)].map(x => import(`../${x}`))); assert.notDeepEqual(forma({ ...y }), forma({ ...x }), `${f}: já foi traduzido, tire de ESPERAM`); continue; }
    const [a, b] = (await Promise.all([f, f.replace('.pt.js', `.${l.sigla}.js`)].map(x => import(`../${x}`)))).map(m => semOrdem({ ...m })), certo = new Map(fixos(b)), en = l.sigla === 'en' ? b : semOrdem({ ...await import(`../${f.replace('.pt.js', '.en.js')}`).catch(() => ({})) }), ingles = new Map(fixos(en));
    assert.deepEqual(forma(b), forma(a), f); assert.doesNotMatch(JSON.stringify(b), /—/, `${f}: sem travessão`);
    for (const [onde, v] of fixos(a)) if (v !== '...' && (ingles.get(onde) === v || /[/#]/.test(v))) assert.equal(certo.get(onde), v, `${f}${onde}: isto não se traduz`);
    const outras = new Map(funcoes(b)); for (const [onde, x] of funcoes(a)) assert.deepEqual(usa(outras.get(onde), x.length), usa(x, outras.get(onde).length), `${f}${onde}: a frase perdeu um dado`);
  }
  if (!faltaNa(l).includes('idiomas/frases.pt.js')) for (const [pt, x] of Object.entries((await import(`../idiomas/frases.${l.sigla}.js`)).FRASES)) { assert.equal(x.split(/\{\d?\}/).length, pt.split('{}').length, `frases.${l.sigla}: ${pt}`); assert.ok(x.trim() && !x.includes('—'), pt); }
  const a = await ler('pt'), b = await ler(l.sigla), tem = new Set(todas(b.F).map(t => t.id)), espera = l.sigla !== 'en' && ESPERAM.includes('chamado/frentes.pt.js'); // waiting for translation, a new mission may be missing, and none may be different
  assert.deepEqual(todas(b.F).map(t => [t.id, t.tamanho, t.quem]), todas(a.F).filter(t => !espera || tem.has(t.id)).map(t => [t.id, t.tamanho, t.quem]));
});
test('o filme diz as mesmas coisas em todos os idiomas, com tempo de ler, e nada vem de fora sem o toque de quem assiste', async () => {
  const pasta = path.join(raiz, 'voz/abertura'), t = await Promise.all(siglas.map(s => import(`../voz/abertura/textos.${s}.js`).then(m => m.default))); for (const x of t) { assert.deepEqual(forma(x), forma(t[0])); assert.doesNotMatch(JSON.stringify(x), /—/, 'sem travessão'); assert.deepEqual(Object.keys(x.casos), Object.keys(x.escolha.quem)); }
  const tudo = [...fs.readdirSync(pasta).filter(f => !f.endsWith('.jpg')).map(f => fs.readFileSync(path.join(pasta, f), 'utf8')), ...siglas.map(s => feitas[`${pastaDe(s)}voz/abertura/index.html`])].join('\n');
  assert.doesNotMatch(tudo, /<iframe|<video|<audio|AudioContext|postMessage|fetch\(|XMLHttpRequest|WebSocket/, 'o filme não toca nem busca nada por conta própria'); assert.match(tudo, /1\.9 \+ quantas\(texto, LINGUA\) \* \.42/, 'legenda fica o tempo de ler');
});
test('o clipe oficial só vem do YouTube depois do toque, inteiro à vista, sem nada por cima e sem efeito', async () => {
  const pasta = path.join(raiz, 'voz/abertura'), le = f => fs.readFileSync(path.join(pasta, f), 'utf8'), telao = le('telao.js'), regras = [...le('estilo.css').matchAll(/([^{}]*#telao[^{}]*)\{([^{}]*)\}/g)];
  for (const [f, html] of Object.entries(feitas).filter(([f]) => f.endsWith('.html'))) assert.equal(html.match(/frame-src ([^";]+)/)?.[1]?.replace(/^'self' ?/, '') || undefined, [html.includes('chamado/contribuir.js"') && PUBLICACAO.cofre && PUBLICACAO.outraMoeda && 'https://nowpayments.io', (/^(\w+\/)?voz\/abertura\/index\.html$/.test(f) || html.includes('chamado/neocop.js"')) && 'https://www.youtube-nocookie.com'].filter(Boolean).join(' ') || undefined, `${f}: só o filme e a casa do NeoCOP abrem o tocador, e só quem tem o botão de contribuir abre o quadro, porque "Outra moeda" abre ali mesmo, sem levar a pessoa a outra página`);
  assert.match(telao, /function abrir\(\) \{[^]*createElement\('iframe'\)[^]*\n  \}\n  function fechar/, 'o tocador só nasce quando alguém pede'); assert.match(telao, /strict-origin-when-cross-origin/); assert.match(le('roteiro.js'), /\$\('#tocar'\)\.addEventListener\('click', clipe\.abrir\)/);
  assert.match(le('roteiro.js'), /\$\('#entrar'\)\.addEventListener\('click', \(\) => \{ if \(location\.protocol !== 'file:'\) clipe\.abrir\(\); comecar\(true\); \}\)/, 'Iniciar abre o clipe e começa o filme no mesmo toque'); assert.equal(le('roteiro.js').match(/clipe\.abrir/g).length, 3, 'só Iniciar, o botão do clipe e o convite do canto abrem o tocador');
  for (const s of siglas) { const { entrar, clipe } = (await import(`../voz/abertura/textos.${s}.js`)).default; assert.ok(clipe.fechar.trim(), s); assert.ok(fs.readFileSync(path.join(raiz, `chamado/privacidade.${s}.js`), 'utf8').match(/^    clipe: .*$/m)[0].includes(entrar), `${s}: a privacidade diz que Iniciar chama o YouTube`); assert.ok(fs.readFileSync(path.join(raiz, `porta/perguntas.${s}.js`), 'utf8').includes(entrar), `${s}: as perguntas também`); }
  assert.ok(regras.some(([, q, r]) => /iframe/.test(q) && /min-height: 200px/.test(r)), 'o YouTube pede 200 px ou mais'); for (const [, q, r] of regras) assert.doesNotMatch(r, /filter|opacity(?!: 0; scale)|pointer-events|mix-blend|clip-path|mask/, `${q.trim()}: nada muda a imagem do clipe`);
});
test('os números que o chamado mostra são os que o código mede', async () => {
  const { medirOrdens } = await import('../forja/porta.js'), { total, percebidas: pega, barrados } = medirOrdens();
  assert.equal(barrados, 0, 'texto honesto barrado');
  for (const [s, liga] of [['pt', 'de'], ['en', 'of']].filter(([s]) => siglas.includes(s))) { const { T, P } = await ler(s), diz = `${pega} ${liga} ${total}`, p = P.PUBLICOS.find(x => x.id === 'seguranca'); assert.ok(p.falta[0].includes(diz), `A guarda mudou: conte o número novo em publicos.${s}.js. ${p.falta[0]}`); }
  for (const s of siglas) { const { P } = await ler(s); assert.match(P.PUBLICOS.find(x => x.id === 'seguranca').falta[0], new RegExp(`${pega}\\D.*${total}|${total}\\D.*${pega}`), `${s}: a guarda pega ${pega} de ${total}`); }
  for (const f of ['README.md', 'README.pt.md']) assert.match(fs.readFileSync(path.join(raiz, f), 'utf8'), new RegExp(`${pega} (of|de) ${total}`), f);
  assert.equal(Math.round(conta().mes), 43950); assert.equal(Math.round(conta().porCaso * 1000), 4395); assert.equal(Math.floor(DOACAO_MEDIA / conta().porCaso), 2, 'O texto diz que uma doação média paga a IA de dois casos');
  for (const [s, n] of [['pt', '10,15'], ['en', '10.15']]) { const { T } = await ler(s); assert.ok(T.doar.conta.p.includes(n) && T.doar.conta.gente.includes(n)); }
});
test('o texto conta os países que a lista tem', async () => { const n = PAISES.length; assert.equal(PAISES_NA_LISTA, n, 'rode modulos/lotes/juntar.mjs'); for (const s of siglas) { const { P } = await ler(s); assert.match(P.PUBLICOS.find(p => p.id === 'direito').falta[1], new RegExp(`(?<!\\d)${n}(?!\\d)`), s); }
  for (const f of ['README.md', 'README.pt.md', '.github/ISSUE_TEMPLATE/config.yml']) { const l = [...fs.readFileSync(path.join(raiz, f), 'utf8').matchAll(/(?:official contacts of|contatos oficiais de) (\S+) (?:countries|países)/g)]; assert.ok(l.length || f.startsWith('README'), f); /* the README no longer counts the countries; if it counts them again, it must count right */ for (const [, q] of l) assert.equal(q, String(n), f); } });
test('os documentos do projeto apontam para lugares que existem', () => {
  const ancora = s => s.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-'), titulos = f => [...fs.readFileSync(path.join(raiz, f), 'utf8').matchAll(/^#+ (.+)$/gm)].map(m => ancora(m[1]));
  for (const f of fs.readdirSync(raiz).filter(x => x.endsWith('.md') && !['CLAUDE.md', 'QUADRO.md'].includes(x))) { const s = fs.readFileSync(path.join(raiz, f), 'utf8'); assert.doesNotMatch(s, /—/, f); for (const [, h] of s.matchAll(/\]\(([^)\s]+)\)|(?:src|href)="([^"]+)"/g)) { const u = h ?? ''; if (!u || /^(https?:|\{\{)/.test(u)) continue; const [a, t] = u.split('#'), alvo = a || f; if (alvo === 'LICENSE') continue; assert.ok(fs.existsSync(path.join(raiz, alvo)), `${f}: ${u}`); if (t && alvo.endsWith('.md')) assert.ok(titulos(alvo).includes(t), `${f}: ${u}`); } }
});
test('toda sala diz que é demonstração, convida para a frente certa e leva a quem atende de verdade', async () => {
  const { FRENTES } = await import('./frentes.pt.js'), salas = { porta: 'delegacia', ponte: 'ponte', central: 'central', academia: 'academia', conselho: 'conselho', teia: 'teia', contrainteligencia: 'guarda', forja: 'forja' };
  for (const [sala, frente] of Object.entries(salas)) { assert.ok(FRENTES.some(f => f.id === frente), frente); assert.ok(fs.readFileSync(path.join(raiz, sala, 'index.html'), 'utf8').includes(`src="../chamado/convite.js" data-frente="${frente}"`), `${sala}: falta o convite da frente ${frente}`); }
  for (const f of ['teia/pecas.js', 'central/tela.js']) assert.match(fs.readFileSync(path.join(raiz, f), 'utf8'), /'?op-topo[^\n]*[^]{0,900}?, sos\(\)\)/, `${f}: falta o SOS no alto`); assert.doesNotMatch(fs.readFileSync(path.join(raiz, 'teia/pecas.js'), 'utf8'), /Foi atacado de verdade/); for (const s of ['teia', 'contrainteligencia', 'forja']) assert.match(fs.readFileSync(path.join(raiz, s, 'tela.js'), 'utf8'), /\bmoldura\(/, `${s}: a sala usa o alto comum, com o SOS`);
  assert.match(fs.readFileSync(path.join(raiz, 'chamado/sos.js'), 'utf8'), /'\.\.\/porta\/#sos'/);
});
test('antes de publicar, nada aponta para fora', () => { if (PUBLICACAO.casa) return; assert.equal(noProjeto(), null); assert.equal(pegarTarefa('x', 'y'), null); });
test('a lista de quem escolhe a cúpula é pública e conferível: apelido, sem repetir, e o endereço de cada trabalho', () => { assert.equal(new Set(LISTA.map(p => p.id.toLowerCase())).size, LISTA.length); for (const p of LISTA) { assert.match(p.id, /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i, p.id); assert.match(p.criada, /^\d{4}-\d{2}-\d{2}$/, p.id); assert.ok(!p.pais || /^[a-z]{2}$/.test(p.pais), p.id); assert.ok((p.doou ?? []).every(t => /^https:\/\//.test(t.onde) && /^\d{4}-\d{2}-\d{2}$/.test(t.dia)), p.id); assert.ok(!p.por || /^[a-z\d-]{1,39}$/i.test(p.por), p.id); assert.ok(p.trabalhos.every(t => /^https:\/\//.test(t.onde) && /^\d{4}-\d{2}-\d{2}$/.test(t.dia) && ['farol', 'rastro', 'forja', 'voz', 'balanca'].includes(t.oficio)), p.id); } const gente = daLista(LISTA, new Date().toISOString().slice(0, 10)), provas = LISTA.flatMap(p => [...p.trabalhos, ...p.doou ?? []].map(t => t.onde)); assert.ok(marco(gente).pessoas <= LISTA.length); assert.ok(gente.every(p => p.participante), 'cada linha tem uma contribuição'); assert.equal(new Set(provas).size, provas.length, 'a mesma prova não vale para duas pessoas'); });
test('a idade de cada conta da lista é conferida no registro público do GitHub', async () => {
  const pedidos = [], busca = async u => { pedidos.push(u); return u.endsWith('/some') ? { ok: false, status: 404 } : { ok: true, json: async () => ({ created_at: '2020-05-06T07:08:09Z' }) }; };
  assert.deepEqual(await conferir([], busca), []); assert.equal(pedidos.length, 0, 'lista vazia não pergunta nada a ninguém'); assert.deepEqual(await conferir([{ id: 'certa', criada: '2020-05-06' }], busca), []);
  const erros = await conferir([{ id: 'errada', criada: '2019-01-01' }, { id: 'some', criada: '2020-05-06' }], busca); assert.equal(erros.length, 2); assert.match(erros[0], /errada.*2020-05-06/); assert.match(erros[1], /some.*404/);
});
test('o que o plano diz é o que as regras do Conselho fazem', async () => {
  assert.deepEqual(VOTO, { entrar: 12, continuar: 24, hora: 8, dias: 3, mesma: 6, pausa: 365, meses: 6, folga: .1, vence: 48, cabe: 2, primeiraSoTrabalho: true }); assert.deepEqual([DIAS, PRAZOS, CHAVES], [{ candidatar: 3, votar: 3, sortear: 1, entregar: 5 }, { comum: 24, regra: 72, mais: 24 }, { existem: 3, abrem: 2 }], 'As regras mudaram: conte de novo em textos.*.js, GOVERNANCE.md e nos LEIA-ME');
  assert.equal(SEM_MARCO, 120); const regras = fs.readFileSync(path.join(raiz, 'GOVERNANCE.md'), 'utf8');
  const JUNTAS = [['pt', 'Menor de idade não trabalha em casos', 'mas pode pedir ajuda.', '120 dias', 'A casa abre inteira, quando houver gente treinada pela própria comunidade, junto com a IA.'], ['en', 'Minors do not work on cases', 'but they can ask for help.', '120 days', 'The whole house opens at once, when there are people trained by the community itself, together with the AI.']];
  const tem = s => s !== 'pt' || regras.includes('## Em português'), lugares = s => [...(tem(s) ? ['GOVERNANCE.md', 'CONTRIBUTING.md'] : []), `chamado/textos.${s}.js`, `academia/textos.${s}.js`].map(f => fs.readFileSync(path.join(raiz, f), 'utf8'));
  for (const [s, nao, mas, prazo, portas] of JUNTAS) { const { T } = await ler(s); assert.ok((!tem(s) || regras.includes(portas)) && T.plano.etapas[6].faz[0].replace('Rede', 'comunidade').replace('Network', 'community').startsWith(portas), portas); assert.ok((!tem(s) || regras.includes(prazo)) && T.plano.etapas[1].prova.includes(prazo), prazo); for (const t of lugares(s)) { assert.ok(t.includes(nao), nao); assert.equal(t.split(nao).length, t.split(`${nao}, ${mas}`).length, 'as duas metades andam sempre juntas'); } }
  for (const s of siglas) { const { T } = await ler(s); assert.match(T.plano.decide.lista[1], /24.*72/); assert.equal(T.inicio.confira, undefined, `${s}: the block left the home page`); assert.match(T.plano.etapas[1].quando, /50.*10/); assert.deepEqual(T.plano.etapas.map(x => x.conselho), [0, 0, 11, 11, 11, 11, 11], `${s}: the drawing lights the eleven seats`); }
});
test('recursos: a tabela diz o que a conta dá, com fonte, e emprestar máquina ainda não promete nada', async () => {
  const { valores, horas, placas } = degraus(); assert.deepEqual(valores, [[4.4], [880], [4200], [60000, 100000], [920000, 1500000]], 'Os preços mudaram: conte de novo em recursos.*.js'); assert.equal(Math.round(placas), 135); assert.ok(Math.abs(horas / 24 - 54) < 1);
  for (const [s, voto, n] of [['pt', /ainda não soma horas/, x => String(x).replace('.', ',')], ['en', /adds no hours yet/, String]]) { const R = (await import(`./recursos.${s}.js`)).default; assert.match(R.maquina, voto); assert.equal(R.custo.degraus.length, 5); R.custo.degraus.forEach((d, i) => assert.equal(d[3].length, valores[i].length)); const tudo = JSON.stringify(R.custo.conta); for (const p of Object.values(PLACA)) assert.ok(tudo.includes(`US$ ${n(p)}`), `${s}: ${p}`); assert.ok(R.custo.fontes.length >= 3); }
});
test('o símbolo leva ao início também nas páginas separadas, e em português há o botão Início', () => {
  for (const l of LINGUAS) for (const p of ['porta/', 'ponte/', 'voz/abertura/']) { const html = feitas[`${l.pasta}${p}index.html`], a = html.match(p.startsWith('voz') ? /<a class="ch-inicio-filme" href="([^"]+)"/ : /<a class="op-marca" href="([^"]+)"/); assert.ok(a, `${l.sigla} ${p}`); assert.equal(path.posix.join('/', l.pasta, p, a[1]), path.posix.join('/', l.pasta, '#inicio'), 'quem vem da Delegacia ou da Ponte não passa pela abertura'); assert.ok(html.includes('chamado/volta.css')); if (l.sigla === 'pt') assert.match(html, />Início<\/a>/); }
});
test('o rodapé não repete o aviso de socorro: ele só aparece para quem está sem JavaScript', () => {
  for (const l of LINGUAS) for (const p of enderecosDe(l).filter(p => !p.startsWith('voz'))) { const pe = feitas[`${l.pasta}${p}index.html`].match(/<footer class="op-rodape[^]*?<\/footer>/)[0]; assert.equal(pe.match(/contatos\//g).length, 1, `${l.sigla} ${p}`); assert.match(pe, /<noscript>[^]*contatos\/[^]*<\/noscript>/); }
});
test('o painel abre só páginas de leitura deste site, e o link continua link', () => {
  const codigo = fs.readFileSync(path.join(raiz, 'chamado/painel.js'), 'utf8'), todas = ENDERECOS.map(p => p.slice(0, -1)); for (const p of ABREM) assert.ok(todas.includes(p) || p === 'videos', p); for (const p of ['', 'contatos', 'porta', 'ponte', 'voz/abertura']) assert.ok(!ABREM.includes(p), `${p}: é página inteira`);
  for (const l of LINGUAS) for (const p of [...enderecosDe(l), ...SALAS.map(s => `${s}/`)]) { const html = feitas[`${l.pasta}${p}index.html`], tem = Boolean(DIZ[l.sigla]) && (p === '' || ABREM.includes(p.slice(0, -1))); assert.equal(html.includes('chamado/painel.js'), tem, `${l.sigla} ${p}`); assert.equal(/frame-src 'self'/.test(html), tem, `${l.sigla} ${p}: a página só emoldura este site onde há painel`); }
  assert.doesNotMatch(codigo, /https?:\/\/|innerHTML|fetch\(/); assert.match(codigo, /u\.origin === location\.origin/); assert.match(codigo, /querySelectorAll\('link\[rel\*=icon\]'\)\) l\.href = l\.href/, 'com o painel aberto o endereço muda, e o ícone da aba não pode ir junto');
});
test('nenhuma página nossa abre fora da pilha, a não ser as da lista de exceções', () => {
  assert.deepEqual(INTEIRAS, ['porta', 'conversar', 'voz/abertura', ''], 'Só tomam a tela a Delegacia, a conversa (as duas têm o Sair rápido), o filme e o Início, que é o chão. Mais uma aqui é decisão do fundador');
  const listas = [...ABREM, ...TAMBEM, ...INTEIRAS]; assert.equal(new Set(listas).size, listas.length, 'cada página está numa lista só'); assert.ok(fs.existsSync(path.join(raiz, 'design/guia.html')));
  for (const l of LINGUAS) for (const f of Object.keys(feitas).filter(f => f.endsWith('index.html') && (l.pasta ? f.startsWith(l.pasta) : !LINGUAS.some(x => x.pasta && f.startsWith(x.pasta))))) { const p = paginaDe(`/x/${f}`, `/x/${l.pasta}`, '/x/'); assert.ok(p !== null, `${f}: página nova? Diga em abrem.js se ela abre na pilha (TAMBEM)`); assert.equal(vaiNaPilha(p), !INTEIRAS.includes(p), f); }
  let vistos = 0; for (const l of LINGUAS) for (const [f, html] of Object.entries(feitas).filter(([f]) => f.endsWith('index.html') && (l.pasta ? f.startsWith(l.pasta) : !LINGUAS.some(x => x.pasta && f.startsWith(x.pasta))))) for (const [, a] of html.matchAll(/<a\b([^>]*)>/g)) {
    const h = a.match(/\bhref="([^"]*)"/)?.[1]; if (!h || / hreflang="| download$/.test(a) || f === 'press/index.html') continue; // downloading a file does not open a page, and press/ only leads to the press page in English
    const u = new URL(h.replaceAll('&amp;', '&'), `https://casa.example/x/${f}`); if (u.origin !== 'https://casa.example') continue; vistos++; // changing language changes the page, and it has to
    if (/\bdownload=/.test(a)) continue; // a file to download: the panel does not open it either
    const p = paginaDe(u.pathname, `/x/${l.pasta}`, '/x/'); assert.ok(p !== null && !u.search, `${f}: ${h} leva a pessoa para fora da pilha`); assert.doesNotMatch(a, /\btarget=/, `${f}: ${h} é nosso, e abre na pilha`);
  }
  assert.ok(vistos > 5000, `só ${vistos} links conferidos`);
});
test('nenhum programa troca a página por conta própria, a não ser os que estão contados aqui', () => {
  // The language, the opening, the point on the page itself, the Quick exit (and whoever comes back to it through "forward"), the leading (which goes through the stack when there is one), the link that opens in full the page that did not load in the sheet and, in danger, NeoCOP's way to the Station
  const PODEM = { 'chamado/abre.js': 1, 'chamado/abriu.js': 1, 'chamado/comum.js': 1, 'chamado/conduzir.js': 1, 'chamado/neocop.js': 1, 'chamado/painel.js': 6, 'conversar/app.js': 1, 'idiomas/escolher.js': 1, 'porta/app.js': 3, 'porta/saida.js': 2 }, achei = {};
  for (const casa of ['chamado', 'idiomas', 'design', 'videos', 'voz', 'modulos', 'contagem', ...SALAS, 'porta', 'ponte', 'conversar']) for (const f of fs.readdirSync(path.join(raiz, casa), { recursive: true }).map(f => f.replaceAll('\\', '/')).filter(f => f.endsWith('.js') && !f.endsWith('.test.js'))) {
    const n = (fs.readFileSync(path.join(raiz, casa, f), 'utf8').match(/location\.(?:assign|replace)\(|(?<!layout ?\()\blocation(?:\.href)?\s*=[^=>]|window\.open\(|['"]_(?:top|parent)['"]/g) ?? []).length; if (n) achei[`${casa}/${f}`] = n;
  }
  assert.deepEqual(achei, PODEM, 'Um programa passou a trocar a página. Se é leitura, use um link, que ele abre na pilha');
});
test('quem volta ao Início chega ao alto da página, com a faixa, o menu e o SOS à vista', () => {
  for (const l of LINGUAS) { const html = feitas[`${l.pasta}index.html`], corpo = html.slice(html.indexOf('<body')); assert.equal(html.split('id="inicio"').length - 1, 1, l.sigla); assert.match(corpo, /^<body[^>]*>\s*<div class="ch-historia" id="inicio">/, `${l.sigla}: nada vem antes do ponto de chegada`); assert.ok(corpo.indexOf('id="inicio"') < corpo.indexOf('op-sos')); }
});
// At the Station and in the conversation it does not exist, not even hidden: whoever gets there was attacked, and nobody asks them for anything
test('o botão de contribuir está em toda página, menos em Contatos, na Delegacia e na conversa: nas outras, quem decide sumir perto do socorro é ele', () => {
  for (const l of LINGUAS) for (const p of [...enderecosDe(l), ...SALAS.map(s => `${s}/`)]) { const html = feitas[`${l.pasta}${p}index.html`]; for (const f of ['contribuir.js', 'contribuir.css']) assert.equal(html.split(`chamado/${f}"`).length - 1, ['contatos/', 'porta/', 'conversar/'].includes(p) ? 0 : 1, `${l.sigla} ${p}: ${f}`); }
});
test('quem recebe o link vê uma imagem na própria língua, em toda página', () => {
  for (const l of LINGUAS) for (const p of enderecosDe(l)) { const [foto, tipo] = p.startsWith('voz') ? [`${p}capa`, 'jpg'] : [previa(p.slice(0, -1) || 'inicio'), 'jpg'], qual = imagem(l.sigla, foto, tipo); assert.ok(fs.existsSync(path.join(raiz, qual)), `${l.sigla} ${p}: falta ${qual}`); assert.match(qual, l.sigla === 'pt' ? /\/[a-z]+\.jpg$/ : new RegExp(`\\.${l.sigla}\\.jpg$`), `${l.sigla} ${p}`); }
});
test('as quatro portas: as mesmas linhas no menu e no Início, todas com destino, e o Início não leva direto a sala nenhuma', async () => {
  const { PORTAS } = await import('./portas.js'); for (const [sigla, P] of Object.entries(PORTAS)) {
    const l = LINGUAS.find(x => x.sigla === sigla), { FRENTES } = await import(`./frentes.${sigla}.js`), casa = feitas[`${l.pasta}index.html`], menu = casa.match(/<nav id="menu"[^]*?<\/nav>/)[0], links = h => [...h.matchAll(/<li><a href="([^"]+)"[^>]*>([^<]+)</g)].map(m => [m[1], m[2]]);
    const [abertas] = casa.split('<nav id="portas"')[1].split('</nav>'); assert.deepEqual(links(menu), links(abertas)); for (const p of P.portas) assert.ok(ICONES.includes(p.icone), p.icone); assert.deepEqual(P.portas.map(p => p.linhas.length), [6, 5, 5, 4], sigla); assert.ok(links(menu).length >= P.portas.flatMap(p => p.linhas).length - 2);
    for (const [vai] of links(menu)) assert.ok(feitas[`${path.posix.join(l.pasta, vai.split('#')[0])}index.html`], vai);
    const miolo = casa.split('ch-miolo')[1]; for (const s of SALAS.filter(s => !['porta', 'ponte'].includes(s))) assert.ok(!miolo.includes(`href="./${s}/`) && !miolo.includes(`href="${s}/`), `${s}: a entrada é pela frente`);
    const { GRUPOS, FALA } = await import('./grupos.js'); assert.ok(!('centro' in P));
    for (const p of ['', 'casa/']) { const html = feitas[`${l.pasta}${p}index.html`], [seis] = html.match(/<nav class="op-seis"[^]*?<\/nav>/), links = [...seis.matchAll(/<li><a href="[^"]*#([^"]+)"><span><b>([^<]+)<\/b><small>([^<]+)</g)]; assert.deepEqual(links.map(m => m[1]), GRUPOS.map(g => g.id), p); assert.deepEqual(links.map(m => m[3]), GRUPOS.map(g => FALA[sigla].verbos[g.id])); for (const m of links) assert.equal(m[2], FRENTES.find(f => f.id === m[1]).nome); assert.match(seis, /<ul><li class="ia"><a href="[^"]*ia\/">/, 'a IA vem primeiro'); assert.ok(html.includes('design/pecas/seis.css') && html.includes('chamado/seis.css')); assert.doesNotMatch(html, /op-colmeia/); }
  }
});
test('a abertura vem primeiro para quem chega de fora, sempre, e nunca para robô, para um ponto da página ou para quem já está dentro', () => {
  for (const l of LINGUAS) for (const p of [...enderecosDe(l), ...SALAS.map(s => `${s}/`)]) { const html = feitas[`${l.pasta}${p}index.html`], a = html.match(/<script src="[^"]+chamado\/abre\.js" data-filme="([^"]+)" data-raiz="([^"]+)">/); assert.equal(Boolean(a), p === '', `${l.sigla} ${p}`); assert.equal(html.includes('chamado/abriu.js'), p === 'voz/abertura/'); if (a) assert.ok(feitas[`${path.posix.join(l.pasta, a[1])}index.html`]); }
  const codigo = fs.readFileSync(path.join(raiz, 'chamado/abre.js'), 'utf8'), corre = ({ ua = 'Mozilla/5.0', veio = '', hash = '', estado = null, indo, onde = '/casa/pt/', cheio, prepara } = {}) => {
    const r = { foi: null, estado, endereco: null }, w = {}, ouvem = {}, doc = { currentScript: { dataset: { filme: './voz/abertura/', raiz: onde === '/casa/' ? './' : '../' } }, documentElement: { dataset: indo ? { indo: '' } : {} }, referrer: veio, prerendering: prepara, addEventListener: (g, f) => { ouvem[g] = f; } };
    const lugar = { hash, search: '', pathname: onde, origin: 'https://o.example', href: `https://o.example${onde}${hash}`, replace: u => { r.foi = u; } }, historico = { get state() { return r.estado; }, replaceState: (e, _, u) => { if (cheio) throw Error(); r.estado = e; r.endereco = u; } };
    new Function('document', 'location', 'navigator', 'window', 'top', 'history', 'sessionStorage', 'addEventListener', codigo)(doc, lugar, { userAgent: ua }, w, w, historico, { getItem: () => null, setItem() {} }, () => {}); if (prepara) { assert.equal(r.foi, null, 'ainda não chegou'); ouvem.prerenderingchange(); } return r; };
  const vai = './voz/abertura/#primeira', de = u => `https://o.example/casa/${u}`; for (const x of [{}, {}, { veio: 'https://google.com/' }, { veio: de('') }, { onde: '/casa/' }, { prepara: true }]) assert.equal(corre(x).foi, vai, JSON.stringify(x));
  for (const x of [{ veio: de('pt/porta/') }, { veio: de('pt/voz/abertura/') }, { hash: '#doar' }, { hash: '#inicio' }, { estado: { casa: true } }, { estado: { casa: true }, veio: 'https://google.com/' }, { onde: '/casa/', veio: de('') }, { ua: 'Mozilla/5.0 (compatible; Googlebot/2.1)' }]) { const r = corre(x); assert.equal(r.foi, null, JSON.stringify(x)); assert.equal(r.estado.casa, true); }
  assert.equal(corre({ indo: true }).foi, null); assert.equal(corre({ hash: '#inicio' }).endereco, '/casa/pt/', 'o endereço que a pessoa copia sai limpo'); assert.deepEqual(corre({ hash: '#doar', estado: { outro: 1 } }).estado, { outro: 1, casa: true });
  assert.equal(corre({ hash: '#inicio', cheio: true }).foi, null);
  const ouvidos = []; let saiu = null; new Function('document', 'location', 'addEventListener', 'MutationObserver', 'setTimeout', 'clearTimeout', fs.readFileSync(path.join(raiz, 'chamado/abriu.js'), 'utf8'))({ body: { classList: { contains: () => false } }, querySelector: () => ({ href: '/casa/pt/' }), querySelectorAll: () => [], addEventListener() {} }, { hash: '#primeira', replace: u => { saiu = u; } }, (g, f) => ouvidos.push([g, f]), class { observe() {} }, () => 0, () => {});
  for (const [g, f] of ouvidos) if (g === 'click') f({ target: { closest: s => s === '#pular' }, preventDefault() {}, stopImmediatePropagation() {} }); assert.equal(saiu, null, 'Pular tirou da abertura quem chegou de fora, em vez de levar à escolha');
});
test('a imagem de quem compartilha existe e diz o tamanho certo', () => {
  const medida = f => { const b = fs.readFileSync(path.join(raiz, f)); for (let i = 2; b[i] === 0xff; i += 2 + b.readUInt16BE(i + 2)) if (b[i + 1] >= 0xc0 && b[i + 1] <= 0xc3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)].join('x'); };
  for (const l of LINGUAS) for (const p of ['', 'doar/', 'voz/abertura/']) { const html = feitas[`${l.pasta}${p}index.html`], de = n => html.match(new RegExp(`og:image${n}" content="([^"]+)"`))?.[1], img = de(''); if (img) assert.equal(`${de(':width')}x${de(':height')}`, medida(img.split('/openpol/').at(-1)), `${l.sigla} ${p}`); }
});
test('dentro da casa, todo link para a principal diz que é de dentro, e a abertura oferece os dois caminhos lado a lado', () => {
  for (const l of LINGUAS) { const principal = `/${l.pasta}`;
    for (const p of [...enderecosDe(l), ...SALAS.map(s => `${s}/`)].filter(Boolean)) for (const [, u] of feitas[`${l.pasta}${p}index.html`].matchAll(/<a [^>]*href="([^"]*)"/g)) if (!/^[a-z]+:/.test(u)) { const r = new URL(u.replace(/&amp;/g, '&'), `https://x.example/${l.pasta}${p}`); if (r.pathname === principal) assert.ok(r.hash, `${l.sigla} ${p}: ${u}`); }
    for (const [, u] of feitas[`${l.pasta}index.html`].match(/<nav id="linguas"[^]*?<\/nav>/)[0].matchAll(/href="([^"]*)"/g)) assert.match(u, /#inicio$/, 'trocar de língua não volta à abertura');
    const f = feitas[`${l.pasta}voz/abertura/index.html`]; assert.match(f, /<div class="portas"><button[^>]*id="entrar">[^<]+<\/button><a class="principal" href="\.\.\/\.\.\/#inicio">[^<]{4,}<\/a><\/div>/, l.sigla); assert.match(f, /<a class="sos"/); }
});
test('SOS: um link comum no alto de toda página e sala, fora do menu, e nunca na própria Delegacia', () => {
  for (const l of LINGUAS) for (const p of enderecosDe(l)) { const html = feitas[`${l.pasta}${p}index.html`], a = html.match(/<a class="[^"]*sos" href="([^"]+)" aria-label="([^"]+)"[^>]*>SOS<\/a>/); assert.ok(a, `${l.sigla} ${p}`); assert.equal(path.posix.join('/', l.pasta, p, a[1]), path.posix.join('/', l.pasta, 'porta/#sos')); assert.match(a[2], /^SOS/); assert.doesNotMatch(html.match(/<nav id="menu"[\s\S]*?<\/nav>/)?.[0] ?? '', /#sos/); }
  assert.match(fs.readFileSync(path.join(raiz, 'teia/pecas.js'), 'utf8'), /sos\(\)/);
});
// The notice about NOWPayments lives in Privacy, by the founder's decision. Next to the frame stays only what changes a donor's choice: the minimum and the countries it does not serve
test('outra moeda: o quadro só nasce depois do toque, preso e sem dizer de onde a pessoa veio, com o mínimo e os países à vista em Doar', async () => {
  const le = f => fs.readFileSync(path.join(raiz, 'chamado', f), 'utf8'), f = le('outra-moeda.js'), broto = le('contribuir.js'); assert.match(f, /referrerPolicy = 'no-referrer'/); assert.match(f, /'sandbox'/); assert.doesNotMatch(f, /allow-top-navigation|https?:/);
  assert.match(le('doar.js'), /botao\(R\.outraMoeda\.botao, \(\) => \{\n  const j = janela\([^\n]*quadro\(R\.outraMoeda\.titulo\)[^]*?sair\.focus\(\)/); assert.equal(broto.match(/quadro\(/g).length, 1); assert.match(broto, /const mostra = i => \{[^\n]*i \? \[quadro\(/); assert.match(broto, /onclick: \(\) => \{ if \(qual !== i\) mostra\(i\); \}/);
  if (PUBLICACAO.cofre && PUBLICACAO.outraMoeda) for (const l of LINGUAS) { const o = (await import(`./recursos.${l.sigla}.js`)).default.outraMoeda, caixa = feitas[`${l.pasta}doar/index.html`].match(/<div class="ch-outra"[^>]*>([^]*?)<div class="op-botoes" data-quadro>/)[1]; assert.deepEqual([...caixa.matchAll(/<p class="op-suave">([^<]+)<\/p>/g)].length, 2, l.sigla); assert.match(caixa, /^<p><b>NOWPayments<\/b><\/p>/, 'as duas linhas falam dela: o nome vem antes'); assert.doesNotMatch(caixa, /op-aviso/); assert.ok(o.minimo && o.onde, l.sigla); }
  for (const [n, html] of Object.entries(feitas)) if (typeof html === 'string') assert.doesNotMatch(html, /<iframe|donation-widget/, `${n}: o quadro não pode vir pronto na página`);
});
test('doar dinheiro: três opções escritas na página em cada língua, cada uma com o seu endereço, e o cofre e o aviso de golpe sempre à vista', async () => {
  if (!PUBLICACAO.cofre) return; const css = fs.readFileSync(path.join(raiz, 'chamado/chamado.css'), 'utf8'); assert.match(css, /@media \(scripting: enabled\) \{ #dinheiro > \.ch-jeitos:not\(:target\) \{ display: none; \} \}/, 'sem JavaScript, as três ficam abertas');
  for (const l of LINGUAS) { const h = feitas[`${l.pasta}doar/index.html`], ids = ['bitcoin', ...(PUBLICACAO.outraMoeda ? ['outra-moeda'] : []), 'cartao'], corta = id => h.split(`id="${id}"`)[1].split('</section>')[0];
    assert.deepEqual([...h.matchAll(/<nav class="ch-opcoes"[^]*?<\/nav>/g)][0][0].match(/href="#[^"]+"/g), ids.map(i => `href="#${i}"`)); const antes = h.split('id="dinheiro"')[1].split('ch-opcoes')[0], golpe = (await import(`./mais.${l.sigla}.js`)).default.golpeAberto;
    assert.ok(antes.includes(PUBLICACAO.cofre.endereco) && antes.includes(golpe), l.sigla); for (const i of ['bitcoin', 'cartao']) assert.ok(corta(i).includes(PUBLICACAO.cofre.endereco) && corta(i).includes('data-copiar'), `${l.sigla} ${i}`); assert.equal(corta('cartao').match(/<li>/g).length, 3); }
});
test('a doação que conta horas: o aviso vem antes do envio, o final nasce no aparelho e nunca é redondo, e quem confere acha', async () => {
  const { sortearFinal, confere: confereTudo, bastou, menorValor } = await import('./membro.js'), confere = (v, a) => confereTudo({ dolar: 9e4, ...v }, a); for (let i = 0; i < 500; i++) assert.match(sortearFinal(), /^[1-9]\d(?!00)\d\d$/); let n = [0, 8900, 3821]; assert.equal(sortearFinal(() => n.shift()), '4821', 'os redondos são sorteados de novo'); const aviso = { final: '4821', aviso: 100, horas: 2 };
  assert.equal(confere({ valor: 24821, quando: 101 }, aviso), true); assert.equal(confere({ valor: 24821, quando: 100 }, aviso), false, 'envio de antes do aviso não vale'); assert.equal(confere({ valor: 48210, quando: 101 }, aviso), false); assert.equal(confere({ valor: 50000, quando: 101 }, { ...aviso, final: '0000' }), false); assert.equal(confere({ valor: -4821, quando: 101 }, aviso), false, 'saída não é doação');
  assert.equal(bastou(16000, 1e5, 2), true); assert.equal(bastou(14400, 1e5, 2), true, 'folga de 10% para baixo'); assert.equal(bastou(14399, 1e5, 2), false); assert.equal(bastou(96000, 1e5, 12), true); assert.equal(bastou(1e6, undefined, 1), false, 'sem o preço do dia, não'); assert.equal(bastou(1e6, 1e5), false, 'sem as horas, não'); assert.equal(confere({ valor: 4821, quando: 101 }, { ...aviso, horas: 0 }), true, 'menos de uma hora põe o nome na lista'); assert.equal(confere({ valor: 14821, quando: 101 }, aviso), false);
  for (const horas of [1, 2, 12, 24]) for (const dolar of [15e3, 43210, 9e4, 1e5, 987654]) for (const f of ['1001', '4821', '9999']) { const v = menorValor(f, dolar, horas), pede = horas * VOTO.hora * 1e8; assert.ok(String(v).padStart(4, '0').endsWith(f) && v * dolar >= pede && (v - 10000) * dolar < pede, `${v} a ${dolar}`); }
  const form = fs.readFileSync(path.join(raiz, '.github/ISSUE_TEMPLATE/4-quero-ser-membro.yml'), 'utf8'), codigo = fs.readFileSync(path.join(raiz, 'chamado/publicacao.js'), 'utf8'); assert.ok(codigo.includes('template=4-quero-ser-membro.yml') && codigo.includes('&final=') && codigo.includes('&horas=')); assert.match(form, /id: final\n/); assert.match(form, /id: horas\n/); assert.doesNotMatch(form, /bc1/, 'o endereço só sai da página Doar'); for (const f of ['1-quero-esta-tarefa', '4-quero-ser-membro']) assert.match(fs.readFileSync(path.join(raiz, `.github/ISSUE_TEMPLATE/${f}.yml`), 'utf8'), /Did someone bring you\? Write their nickname\./);
  if (PUBLICACAO.cofre) for (const l of LINGUAS) { const h = feitas[`${l.pasta}doar/index.html`], d = h.match(/<details class="ch-redes" id="membro"[^>]*>[^]*?<\/details>/)[0]; assert.doesNotMatch(d, /<details[^>]* open/); assert.ok(d.indexOf('op-aviso atencao') < d.indexOf('<ol'), 'o aviso de que fica público vem antes dos passos'); assert.equal(d.match(/data-membro=/g).length, 3); }
  for (const [s, pub] of [['pt', 'em público, para sempre'], ['en', 'in public, forever']]) { const M = (await import(`./membro.${s}.js`)).default; assert.ok(M.aviso.includes(pub)); assert.match(M.exemplo('4821'), /0[.,]00054821/); }
});
test('quem foi atacado nunca paga: está em Doar e nas Perguntas, em todas as línguas', async () => {
  const limpa = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"'); for (const l of LINGUAS) { const { nunca } = (await import(`./horas.${l.sigla}.js`)).default, { default: Q } = await import(`../porta/perguntas.${l.sigla}.js`); assert.ok(nunca, l.sigla);
    if (PUBLICACAO.cofre) assert.ok(limpa(feitas[`${l.pasta}doar/index.html`]).includes(`<b>${nunca}</b>`), l.sigla); assert.ok(Q.itens.find(x => x.id === 'doador').r.endsWith(nunca), l.sigla); assert.ok(limpa(feitas[`${l.pasta}perguntas/index.html`]).includes(nunca), l.sigla); }
});
test('Doar mostra quantas horas cada valor conta, a razão do preço, e que na primeira cúpula o dinheiro não vota, em todas as línguas', async () => {
  for (const l of LINGUAS) { const { default: H } = await import(`./horas.${fs.existsSync(path.join(raiz, `chamado/horas.${l.sigla}.js`)) ? l.sigla : 'en'}.js`), limpa = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"'), h = limpa(feitas[`${l.pasta}doar/index.html`]); if (!PUBLICACAO.cofre) continue; const bloco = h.match(/<section class="op-bloco" id="horas"[^]*?<\/section>/)[0];
    for (const x of [H.frase(VOTO.entrar, VOTO.hora), H.razao, H.primeira(VOTO.entrar), H.conta.p[0]]) assert.ok(bloco.includes(x), `${l.sigla}: ${x}`); for (const n of [1, 2, 6, 12]) assert.ok(bloco.includes(H.doar.dolares(n * VOTO.hora)), l.sigla);
    for (const f of [H.frase(12, 8), H.doar.da(2, 16), H.hoje('0,1', 'hoje', 16), H.tarefa.p(12, 6)]) assert.doesNotMatch(f, /undefined|function/); assert.match(H.frase(12, 8), /12[^]*8/); assert.ok(H.hoje('0,1', 'hoje', 16).includes('0,1')); assert.match(H.preco, /10|১০|۱۰|١٠|१०/);
    assert.ok(limpa(feitas[`${l.pasta}perguntas/index.html`]).includes(H.primeira(VOTO.entrar)), `${l.sigla}: quem doa lê isso também nas Perguntas`); }
  const g = fs.readFileSync(path.join(raiz, 'GOVERNANCE.md'), 'utf8'); for (const x of ['**For the first Council, only those with 12 hours of accepted work vote.**']) assert.equal(g.split(x).length - 1, VOTO.primeiraSoTrabalho ? 1 : 0, 'a frase existe num lugar só, e sai junto com a regra');
  for (const x of ['| 12 accepted hours | 96 dollars | 8 hours and 32 dollars |', '| 24 accepted hours | 192 dollars | 12 hours and 96 dollars |']) assert.ok(g.includes(x), x); assert.deepEqual([VOTO.entrar, VOTO.continuar, 4, 12].map(h => h * VOTO.hora), [96, 192, 32, 96]);
});
test('nos papéis, o que só vale com o cofre aberto tem a frase do cofre fechado ao lado', () => {
  for (const f of ['README.md', 'README.pt.md', 'GOVERNANCE.md', 'SUPPORT.md']) { const s = fs.readFileSync(path.join(raiz, f), 'utf8'), n = r => (s.match(r) ?? []).length; if (!n(/<!-- /g)) continue; assert.ok(n(/<!-- aberto -->/g) > 0); assert.equal(n(/<!-- aberto -->/g), n(/<!-- \/aberto -->/g), f); assert.equal(n(/<!-- aberto -->/g), n(/<!-- fechado: [^]*? -->/g), f); assert.doesNotMatch(s.replace(/<!-- aberto -->[^]*?<!-- \/aberto -->/g, ''), /bc1q/, f); }
});
test('nenhuma língua fala em 20 dólares, nem na regra que saiu', async () => {
  const { DATAS } = { DATAS: ['textos', 'cargos', 'publicos', 'membro', 'horas', 'tudo'].flatMap(n => LINGUAS.map(l => `chamado/${n}.${l.sigla}.js`)).concat(LINGUAS.map(l => `porta/perguntas.${l.sigla}.js`)).filter(f => fs.existsSync(path.join(raiz, f))) }, velhas = [];
  for (const f of DATAS) if (/(?<![\d.,])(20|২০|۲۰|٢٠|२०)\s?([Dd][oó]l|доллар|美元|ドル|डॉलर|ডলার|ڈالر|دولار)|dola (za Marekani )?20\b|[Vv]inte dólares|[Tt]wenty dollars|zwanzig Dollar|vingt dollars|veinte dólares/.test(fs.readFileSync(path.join(raiz, f), 'utf8'))) velhas.push(f);
  assert.deepEqual(velhas, []);
});
test('uma doação conta para uma pessoa só: carona no final de outra conta é recusada, o aviso vence em 48 horas, e várias doações se somam', async () => {
  const { horasPelaDoacao, confere } = await import('./membro.js'), H = 3600, e = (id, quando, valor = 24821) => ({ id, valor, quando, dolar: 9e4 }), a = (conta, aviso, final = '4821', horas = 2) => ({ conta, final, aviso, horas });
  assert.deepEqual(horasPelaDoacao([a('ana', 0), a('carona', H)], [e('t1', 2 * H)]), { contam: [{ conta: 'ana', envio: 't1', horas: 2 }], recusados: ['carona'] }); assert.deepEqual(horasPelaDoacao([a('ana', 0), a('ana', 3 * H, '7777', 12)], [e('t1', 2 * H), e('t2', 4 * H, 117777)]).contam.map(x => x.horas), [2, 12]); assert.equal(horasPelaDoacao([a('ana', 0)], [e('t1', H), e('t2', 2 * H)]).contam.length, 1, 'um aviso vale para um envio só');
  assert.equal(confere(e('t', 48 * H), a('x', 0)), true); assert.equal(confere(e('t', 48 * H + 1), a('x', 0)), false, 'o aviso venceu'); assert.deepEqual(horasPelaDoacao([a('ana', 0), a('bia', 49 * H)], [e('t1', 50 * H)]).contam, [{ conta: 'bia', envio: 't1', horas: 2 }], 'vencido, o final fica livre'); assert.equal(horasPelaDoacao([a('ana', 0), a('bia', 3 * H)], [e('t1', 2 * H), e('t2', 4 * H)]).contam.length, 2, 'usado, também');
  const { conferirRegras } = await import('./conferir-lista.mjs'), envio = 'ab'.repeat(32), l = (id, mais) => ({ id, trabalhos: [], ...mais }), d = { dia: '2027-01-02', horas: 2, onde: 'https://x.invalid/1', envio }; assert.deepEqual(conferirRegras([l('ana', { doou: [d] })]), []); assert.equal(conferirRegras([l('ana', { doou: [d] }), l('bia', { doou: [{ ...d, onde: 'https://x.invalid/2' }] })]).length, 1); assert.equal(conferirRegras([l('ana', { doou: [{ ...d, envio: undefined }] }), l('m', { maquina: { dia: d.dia, horas: 99 } }), l('p', { pausas: [{ de: '2027-01-01', ate: '2029-01-01' }] })]).length, 3); assert.deepEqual(conferirRegras(LISTA), []);
});
test('nenhuma tela diz que emprestar máquina torna membro, nem que o delegado para uma investigação', async () => {
  for (const f of ['README.md', 'README.pt.md', 'CONTRIBUTING.md', 'GOVERNANCE.md', ...['cargos', 'horas', 'membro', 'recursos', 'textos', 'publicos'].flatMap(n => ['pt', 'en'].map(s => `chamado/${n}.${s}.js`))]) assert.doesNotMatch(fs.readFileSync(path.join(raiz, f), 'utf8'), /máquina por 24 horas|machine for 24 hours|[Ee]mprestar máquina também faz|[Ll]ending a machine also|pode parar uma investigação|can stop an investigation|torna você membro|makes you a member|garante o voto|guarantees the vote|já vota com isso|can vote with this|só (a|uma) tarefa (aceita )?garante|only (a|an accepted) task guarantees|uma (é|delas é) trabalho(?! que garante)|(one|one of them) is (accepted )?work\b(?! that guarantees)|tiverem trabalho aceito|pessoas com trabalho aceito|people with accepted work/, f);
});
test('ninguém mais diz que doar não faz membro, e o texto das regras é o do código', () => {
  const r = fs.readFileSync(path.join(raiz, 'GOVERNANCE.md'), 'utf8'); for (const x of ['The vote is the same.', 'at least six months old', 'on at least three different days', 'up to 10% less', 'never go above a third', 'An hour counts as 8 dollars', '72 hours and the minimum of votes', 'only one public account', 'can pause an investigation', ...REPETE.map(id => `\`${id}\``), 'at midnight UTC following the day', 'the support of five members through work', 'a new one cancels the last', 'That can happen only once', 'face each other for two more days', 'counts for 6 hours at most', 'a pause of up to a year', 'nobody has to prove anything', 'never serve to attack', 'not a guarantee of the law']) assert.ok(r.includes(x), x);
  for (const f of ['GOVERNANCE.md', 'CONTRIBUTING.md', 'README.md', 'README.pt.md', 'SUPPORT.md', ...['textos', 'recursos', 'publicos', 'mais', 'membro'].flatMap(n => ['pt', 'en'].map(s => `chamado/${n}.${s}.js`)), 'porta/perguntas.pt.js', 'porta/perguntas.en.js', 'conselho/textos.pt.js', 'conselho/textos.en.js']) assert.doesNotMatch(fs.readFileSync(path.join(raiz, f), 'utf8'), /doar não (dá|abre)|nunca voto|não compra voto|never a vote|buys no vote|gives no vote|opens no door/i, f);
});
const frasesDe3 = r => r.split(/[.!?](?:\s|$)/).filter(x => x.trim()).length;
test('quem é quem: a casa em quatro partes sobre a base, cada cargo com a sua situação, e nada parece ocupado', async () => {
  const { CRESCE } = await import('../conselho/cadeiras.js'), { FRENTES } = await import('./frentes.pt.js'), ids = new Set([...FRENTES.map(f => f.id), ...todas(FRENTES).map(t => t.id)]), pt = (await import('./cargos.pt.js')).default;
  assert.deepEqual(pt.partes.map(p => p.id), ['comando', 'casos', 'equipes', 'controle', 'base']); assert.equal(pt.regras.lista.length, 8); const equipes = pt.partes[2].times; assert.equal(equipes.length, 8); for (const [h] of equipes) assert.ok(ids.has(h.split('#')[1]), `${h}: não existe na casa`);
  assert.ok(pt.partes[1].cargos.every(c => ['atender', 'cela'].includes(c.quando)), 'nenhum cargo dos casos parece aberto'); assert.ok(pt.partes[3].cargos.every(c => c.quando === 'cupula')); const de = s => pt.partes.flatMap(p => p.cargos).find(c => c.nome === s); assert.match(de('Delegado').nota, /^É um cargo da Rede, não uma autoridade\./); assert.equal(de('Guardião da Carceragem').nota, 'Não prendemos pessoas. Prendemos ameaças.'); assert.match(de('Acolhedor').nota, /Não faz terapia nem diagnóstico.*serviço oficial/);
  for (const s of ['pt', 'en']) { const { faz } = (await import(`./cargos.${s}.js`)).default.partes[0].cargos[0], n = faz.replace(/[.,](?=\d)/g, ''); for (const [, e, d] of CRESCE) assert.ok(n.includes(String(e + d + 1)), `${s}: ${e + d + 1} cadeiras`); }
  for (const l of LINGUAS) { const h = feitas[`${l.pasta}cargos/index.html`]; assert.equal(h.match(/class="op-bloco ch-ala"/g).length, 5); for (const [, i] of h.split('ch-planta')[1].split('</nav>')[0].matchAll(/href="#([^"]+)"/g)) assert.ok(h.includes(`id="${i}"`)); for (const p of ['', 'plano/', 'perguntas/']) assert.match(feitas[`${l.pasta}${p}index.html`], /href="[^"]*cargos\/"/); }
  for (const s of ['pt', 'en']) { const c = (await import(`./cargos.${s}.js`)).default, h = feitas[s === 'pt' ? 'pt/perguntas/index.html' : 'perguntas/index.html'], g = fs.readFileSync(path.join(raiz, 'GOVERNANCE.md'), 'utf8'); assert.ok(h.includes(c.pagamento.p) && (s !== 'en' || g.includes(c.pagamento.p)), `${s}: o pagamento diz o mesmo na página, nas Perguntas e nas regras`); assert.ok(h.includes(c.comeco.pergunta.r)); assert.ok(frasesDe3(c.comeco.pergunta.r) <= 3); assert.equal(c.caminho.ordem.length, 6); for (const n of c.caminho.ordem) assert.ok(c.partes.flatMap(p => p.cargos).find(x => x.nome === n)?.tabela, `${s}: ${n}`); assert.ok(s !== 'en' || g.includes(c.carceragem.frase)); }
  for (const [f, pede] of [['SECURITY.md', [/never send us a suspicious file/]], ['CONTRIBUTING.md', [/No suspicious files/]]]) for (const p of pede) assert.match(fs.readFileSync(path.join(raiz, f), 'utf8'), p);
  assert.match(fs.readFileSync(path.join(raiz, 'conselho/conselho.js'), 'utf8'), /'\.\.\/cargos\/'/); const r = fs.readFileSync(path.join(raiz, 'GOVERNANCE.md'), 'utf8'); for (const s of ['en']) for (const c of (await import(`./cargos.${s}.js`)).default.partes.slice(1, 4).filter(p => p.id !== 'equipes').flatMap(p => p.cargos)) assert.ok(r.includes(`| ${c.nome}`), `${c.nome}: falta em GOVERNANCE.md`);
});
test('no projeto só existe a chave pública do quadro, e só em publicacao.js', () => {
  const EXEMPLO = '123e4567-e89b-12d3-a456-426614174000', uma = PUBLICACAO.outraMoeda && new URL(PUBLICACAO.outraMoeda).searchParams.get('api_key'), onde = []; // the textbook example, made up, that the Bridge uses in its tests
  (function anda(p) { for (const d of fs.readdirSync(path.join(raiz, p), { withFileTypes: true })) { const f = p ? `${p}/${d.name}` : d.name; if (d.isDirectory()) { if (!['.git', 'site'].includes(f)) anda(f); } else if (/\.(md|yml|js|mjs|html|css|json|txt)$/.test(f)) for (const [k] of fs.readFileSync(path.join(raiz, f), 'utf8').matchAll(/(?<!(?:fonte|source)["']?:\s?["']https:\/\/[^"'\s]*\/)\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi)) if (k !== EXEMPLO) onde.push([f, k]); } })(''); assert.deepEqual(onde, uma ? [['chamado/publicacao.js', uma]] : []);
});
test('a fila diz o mesmo nas regras, em Doar e nas Perguntas: doar não passa ninguém na frente', async () => {
  const regras = fs.readFileSync(path.join(raiz, 'GOVERNANCE.md'), 'utf8').replaceAll('**', ''); for (const s of ['pt', 'en']) { const { fila } = (await import(`./recursos.${s}.js`)).default; for (const p of fila.p) assert.ok(s !== 'en' || regras.includes(p), p); assert.equal((await import(`../porta/perguntas.${s}.js`)).default.itens.find(x => x.id === 'fila').r, fila.p.join(' ')); }
});
test('sem o programa, a página de contatos já mostra os telefones de cada país, na língua da pessoa', async () => {
  const f = await paginas(); for (const { sigla, pasta } of LINGUAS) { const h = f[`${pasta}contatos/index.html`], tela = h.slice(h.indexOf('<main')); assert.doesNotMatch(tela, /^<main[^>]* (lang|dir)=/, `${sigla}: a página já diz a língua`); for (const n of ['190', '188', '911', '988', '116123', '08001110111', '8009112000', '3114', '14416']) assert.ok(tela.includes(`href="tel:${n}"`), `${sigla}: ${n}`); assert.ok(sigla === 'pt' || !tela.includes('Fora do Brasil')); }
});
test('quem está aqui: só com apelido e cuidado; o recado é opcional e leva a data; vazio, não aparece', () => { for (const q of QUEM) { assert.ok(q.apelido && q.cuida.pt && q.cuida.en, q.apelido); if (q.recado) { assert.ok(q.recado.pt && q.recado.en); assert.match(q.quando, /^\d{4}-\d\d-\d\d$/); } } assert.match(fs.readFileSync(path.join(raiz, 'chamado/casa.js'), 'utf8'), /QUEM\.length > 0 &&/); });
test('o manifesto está inteiro na página, com as sete promessas e as quatro fontes, e a versão curta cabe numa mensagem', async () => {
  for (const [s, p] of [['pt', 'pt/'], ['en', '']]) { const x = (await import(`./manifesto.${s}.js`)).default, h = feitas[`${p}manifesto/index.html`]; assert.equal((h.match(/<li id="fonte-/g) ?? []).length, 4); for (let i = 1; i < 5; i++) assert.ok(h.includes(`href="#fonte-${i}"`), `falta a chamada da fonte ${i}`); assert.equal(x.partes.flatMap(q => q.texto).find(Array.isArray).length, 7); assert.ok(x.curta.texto.length <= 400, `${s}: ${x.curta.texto.length}`); assert.ok(x.curta.texto.startsWith(x.h)); assert.doesNotMatch(h, /\*\*/); assert.ok(feitas[`${p}index.html`].includes('manifesto/"')); }
  const h = manifesto({ h: 'Nome', partes: [{ texto: ['Um <b>. **Dois** ¹'] }], fecha: ['a', 'b'], livre: '', fontes: [], asFontes: 'F' }, { liga: x => x }); assert.match(h, /Um &lt;b&gt;\. <strong>Dois<\/strong><sup><a href="#fonte-1"/);
});
test('nas 14 línguas: o Início leva a "Com ou sem comunidade", Doar promete nunca ter moeda nem token, e o e-mail da casa é um só', async () => {
  const { CORREIO } = await import('./publicacao.js'), casa = `<a href="mailto:${CORREIO}" dir="ltr">${CORREIO}</a>`, limpo = x => x.replaceAll('&#39;', "'").replaceAll('&amp;', '&');
  for (const { sigla, pasta } of LINGUAS) {
    const m = (await import(`./manifesto.${sigla}.js`)).default, mais = (await import(`./mais.${sigla}.js`)).default, h = p => limpo(feitas[`${pasta}${p}index.html`]), parte = m.partes[PARTES.indexOf('com-ou-sem')];
    const bloco = h('').match(/<section class="ch-entrada ch-com-ou-sem"[^]*?<\/section>/)?.[0] ?? ''; for (const x of [parte.texto[0], m.entrada.noFim, 'manifesto/#com-ou-sem']) assert.ok(bloco.includes(x), `${sigla}: ${x}`);
    for (const x of mais.moeda) assert.ok(h('doar/').includes(x), `${sigla}: ${x}`);
    for (const p of ['doar/', 'contatos/']) assert.equal(h(p).split(casa).length, 2, `${sigla}: ${p}`); assert.equal(mais.correio.split('{email}').length, 2, sigla);
  }
  assert.match(fs.readFileSync(path.join(raiz, 'chamado/contatos.js'), 'utf8'), /correio\);\n/, 'o programa devolve o e-mail depois dos telefones');
});
test('a sombra atrás do título não engole o toque no menu nem no SOS', () => assert.match(fs.readFileSync(path.join(raiz, 'chamado/chamado.css'), 'utf8'), /\.ch-cena > div::before \{ pointer-events: none; \}/));
test('as duas telas que avisam sozinhas não levam a Delegacia para o inglês; qualquer outra frase que falte leva', async () => {
  assert.deepEqual(AVISAM, ['porta/caminho.pt.js', 'porta/acionar.pt.js', 'chamado/tudo.pt.js']); for (const f of AVISAM) { assert.ok(PORTUGUES.includes(f), f); assert.ok(fs.existsSync(path.join(raiz, f.replace('.pt.js', '.en.js'))), `${f}: falta o inglês`); }
  const pede = await modulos('porta/app.js'), es = LINGUAS.find(l => l.sigla === 'es'), so = (...f) => l => l.sigla === 'es' ? f : []; for (const f of AVISAM.slice(0, 2)) assert.ok(pede.includes(f), `a Delegacia usa ${f}`); assert.ok((await modulos('forja/tela.js')).includes(AVISAM[2]));
  assert.equal(falaDaSala(es, pede, so(...AVISAM)).sigla, 'es', 'sem as duas, a sala segue na língua da pessoa');
  const outras = pede.filter(f => f.endsWith('.pt.js') && !AVISAM.includes(f)); assert.ok(outras.length > 5); for (const f of outras) assert.equal(falaDaSala(es, pede, so(f)).sigla, 'en', f); assert.equal(falaDaSala(es, pede, () => ['porta/sos.pt.js']).sigla, 'pt');
  assert.deepEqual(prende(es, so(...AVISAM, 'porta/sos.pt.js')), ['porta/sos.pt.js']);
  for (const l of LINGUAS.filter(l => l.sigla !== 'pt')) { const html = feitas[`${l.pasta}porta/index.html`], { imports } = JSON.parse(html.match(/<script type="importmap">(.*?)<\/script>/)[1]); if (!prende(l).length) assert.ok(html.includes(`<html lang="${l.lang}"`), l.sigla); for (const f of AVISAM) { const [, vai] = Object.entries(imports).find(([k]) => k.endsWith(f)); assert.ok(vai.endsWith(f.replace('.pt.js', `.${faltaNa(l).includes(f) ? 'en' : l.sigla}.js`)), `${l.sigla}: ${vai}`); } const { FRASES } = await import(`../idiomas/frases.${l.sigla}.js`); assert.ok(FRASES['Esta parte ainda está em inglês. Os contatos estão na sua língua.'], `${l.sigla}: o aviso`); }
  for (const l of LINGUAS) assert.equal(feitas[`${l.pasta}index.html`].includes('data-salas="nao"'), prende(l).length > 0, l.sigla);
});

test('a lista que já vem na página também não troca a ambulância pela polícia, e mostra o limite do número', () => {
  const html = feitas['pt/contatos/index.html'] ?? feitas['contatos/index.html'], de = nome => html.split('<li class="op-bloco dentro ch-contato">').find(x => x.startsWith(`<b>${nome}</b>`));
  assert.match(de('China'), /tel:110[^]*Ambulância: <a href="tel:120"/); assert.match(de('Peru'), /tel:105[^]*Ambulância: <a href="tel:106"[^]*Pode não atender em todo o país/); assert.match(de('Chade'), /tel:117[^]*Ambulância: ainda não temos/); assert.match(de('Nigéria'), /tel:112[^]*Nem todos os estados têm central/); assert.match(de('Colômbia'), /só conferimos em Bogotá/); assert.doesNotMatch(de('Portugal'), /Ambulância/);
});

// In Arabic and Urdu, and in any page a browser translates into Hebrew or Persian, a loose "116 111" is read as "111 116". The number carries its own direction
test('phone numbers read left to right in every page, in every language', () => {
  const solto = html => { const main = html.slice(html.indexOf('<main'), html.indexOf('</main>')), ruins = [...main.matchAll(/<a[^>]*href="tel:[^"]*"[^>]*>([^]*?)<\/a>/g)].filter(m => !/^(<b>)?<bdi dir="ltr">[^<]+<\/bdi>/.test(m[1])).map(m => m[0]);
    const texto = main.replace(/<(script|style|svg)[^]*?<\/\1>/g, '').replace(/<bdi dir="ltr">[^]*?<\/bdi>/g, '').replace(/<[^>]+>/g, '\n'); return [...ruins, ...[...texto.matchAll(/(.?)((?<![\d.,:-])[*#+]?\d[\d*#]*(?:[ \u00a0-]\d[\d*#]*)+)/g)].filter(m => m[2].replace(/\D/g, '').length >= 5 && !/[\u200e\u2066]/.test(m[1]) && !/^\d{4}-\d\d-\d\d$/.test(m[2])).map(m => m[0])]; };
  assert.deepEqual(solto('<main><a href="tel:116111">116 111</a></main>').length, 2); assert.equal(solto('<main><p>x \u20660 800 500 225\u2069 <a href="tel:1"><bdi dir="ltr">116 111</bdi></a></p></main>').length, 0);
  let vistos = 0; for (const { sigla, pasta } of LINGUAS) for (const [f, h] of Object.entries(feitas)) { if (!f.endsWith('.html') || !(pasta ? f.startsWith(pasta) : !LINGUAS.some(l => l.pasta && f.startsWith(l.pasta)))) continue; vistos++; const r = solto(h); assert.deepEqual(['ar', 'ur'].includes(sigla) ? r : r.filter(x => x.startsWith('<a')), [], f); }
  assert.ok(vistos > 100);
});
test('what the script writes later also isolates the phone number', () => {
  for (const f of fs.readdirSync(import.meta.dirname).filter(f => /\.(js|mjs)$/.test(f) && !f.includes('.test.'))) for (const l of fs.readFileSync(path.join(import.meta.dirname, f), 'utf8').split('\n')) for (const m of l.matchAll(/tel:\$\{[^}]*\}/g)) assert.match(l.slice(m.index, m.index + 90), /<bdi dir="ltr">|telefone\(el, /, `${f}: ${l.slice(m.index, m.index + 90)}`);
  const hoje = fs.readFileSync(path.join(import.meta.dirname, 'hoje.js'), 'utf8'); assert.match(hoje, /el\('bdi', c\.nome\)/);
});
test('cada missão que diz onde fica aponta para um arquivo que existe', async () => {
  const { ONDE } = await import('./onde-fica.js'), { FRENTES } = await import('./frentes.pt.js'), ids = new Set(todas(FRENTES).map(t => t.id));
  for (const [id, f] of Object.entries(ONDE)) { assert.ok(ids.has(id), id); assert.ok(fs.existsSync(path.join(raiz, f.replace('{}', 'pt'))), `${id}: ${f}`); }
});
test('os seis grupos levam todas as frentes, uma vez cada, sem mudar nenhuma', async () => {
  const { GRUPOS, FALA, grupo } = await import('./grupos.js'); assert.equal(GRUPOS.length, 6);
  for (const { sigla } of LINGUAS) { const { FRENTES } = await import(`./frentes.${sigla}.js`), f = FALA[sigla], ids = GRUPOS.flatMap(g => g.frentes); assert.deepEqual([...ids].sort(), FRENTES.map(x => x.id).sort(), sigla); if (!f) { assert.equal(grupo('ponte', sigla, FRENTES), null); continue; }
    assert.deepEqual(Object.keys(f.verbos), GRUPOS.map(g => g.id), sigla); assert.ok(f.tambem && Object.keys(f.abas).every(id => ids.includes(id)));
    for (const g of GRUPOS) { assert.equal(g.frentes[0], g.id, 'o hexágono leva à primeira frente'); for (const id of g.frentes) { const x = grupo(id, sigla, FRENTES); assert.ok(x.verbo && x.abas.every(a => a.nome)); assert.deepEqual(x.abas.filter(a => a.aberta).map(a => a.id), [id]); } } }
});
test('a entrada do jornalista: a terceira aba da Voz, as cinco missões, as duas portas e as três regras, em todas as línguas', async () => {
  const { GRUPOS } = await import('./grupos.js'), { salaDe } = await import('./salas.js'); assert.deepEqual(GRUPOS.find(g => g.id === 'voz').frentes, ['voz', 'design', 'imprensa']);
  for (const l of LINGUAS) {
    const { T, F, P } = await ler(l.sigla), f = F.find(x => x.id === 'imprensa'), x = T.casa.imprensa, p = P.PUBLICOS.find(q => q.id === 'jornalista'); assert.equal(P.PUBLICOS.length, 13);
    assert.deepEqual(f.tarefas.map(t => t[0]), ['im1', 'im2', 'im3', 'im4', 'im5']); assert.ok(f.tarefas.every(t => t[3][0] === 'jornalista'), l.sigla); assert.deepEqual(p.faca.opcoes.map(o => o[1]), [0, 1, 0]);
    assert.ok(x.escrever && x.trabalhar && x.h && x.p.includes('GitHub') && x.conversa && x.regrasH && x.regras.length === 3, l.sigla); assert.equal(f.pasta, undefined, 'a sala da Imprensa sai de salas.js'); assert.equal(salaDe(f, true, true), 'imprensa');
    // It is through a link on the page that comum.js knows whether the press page exists
    if (feitas[`${l.pasta}imprensa/index.html`]) for (const q of ['casa/', 'para/']) assert.match(feitas[`${l.pasta}${q}index.html`], /<a [^>]*href="[^"]*imprensa\/"/, `${l.sigla} ${q}`);
  }
  const regras = fs.readFileSync(path.join(raiz, 'CONTRIBUTING.md'), 'utf8'); for (const s of /\(#em-portugu[^)]*\)/i.test(regras) ? ['pt', 'en'] : ['en']) { const [r1, , r3] = (await ler(s)).T.casa.imprensa.regras; for (const r of [r1, r3]) assert.ok(regras.includes(r), r); }
});
test('a faixa das salas mostra as irmãs do grupo, e quem pede ajuda não vê a casa por dentro', async () => {
  const { irmas } = await import('./irmas.js'); assert.deepEqual(irmas('teia').abas.map(a => [a.href, a.aqui]), [['../teia/', true], ['../contrainteligencia/', false]]); assert.deepEqual(irmas('central').abas.map(a => a.href), ['../porta/', '../porta/#negocio', '../central/']);
  for (const id of ['delegacia', 'ponte', 'forja', 'voz', 'academia', 'conselho']) assert.equal(irmas(id), null, id);
});
test('a página da alma traz o mesmo texto que o NeoCOP lê, inteiro e na ordem, e o caminho até as regras', async () => {
  const { ALMA, FECHO_DA_ALMA, INSTRUCOES_NEOCOP } = await import('../atendente/neocop.js'), cru = s => s.replace(/<[^>]+>/g, '\n').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&amp;', '&'), linhas = s => cru(s).split('\n').map(x => x.trim()).filter(Boolean);
  for (const l of LINGUAS) {
    const html = feitas[`${l.pasta}alma/index.html`], dela = html.match(/<div class="op-blocos" lang="pt-BR"[^>]*>([^]*?)<\/div>/)[1]; assert.deepEqual(linhas(dela), ALMA.flat(), l.sigla); assert.ok(cru(html).includes(FECHO_DA_ALMA)); assert.match(feitas[`${l.pasta}ia/index.html`], /href="[^"]*alma\/"/);
    if (PUBLICACAO.casa) for (const f of ['neocop', 'saber', 'atender']) assert.ok(html.includes(`/blob/main/atendente/${f}.js`), f);
  }
  let onde = -1; for (const [nome, p] of ALMA) { const i = INSTRUCOES_NEOCOP.indexOf(`${nome}. ${p}`); assert.ok(i > onde, nome); onde = i; }
});
test('cada "Visitar a sala" chega a um lugar que existe, na língua da página, e nenhum volta ao filme de abertura', async () => {
  const { salaDe, rodaDe, vaiPara } = await import('./salas.js'), { default: lista } = await import('../videos/lista.js');
  for (const l of LINGUAS) {
    const { F, P } = await ler(l.sigla); assert.equal(F.length, 12);
    for (const f of F) for (const videos of [true, false]) {
      const p = vaiPara(salaDe(f, videos)), [pagina, ponto] = p.split('#'), diz = `${l.sigla} ${f.id}: ${p}`; assert.ok(!p.startsWith('voz/') && pagina, `${diz} leva ao começo`); assert.ok(rodaDe(f, videos, l.sigla)?.length > 5, diz);
      if (pagina.startsWith('design/')) assert.ok(fs.existsSync(path.join(raiz, pagina)), diz); else if (pagina !== 'videos/') assert.ok(feitas[`${l.pasta}${pagina}index.html`], diz);
      if (pagina === 'para/') assert.ok(P.PUBLICOS.some(x => x.id === ponto), diz);
    }
    const voz = F.find(f => f.id === 'voz'); assert.equal(voz.pasta, undefined, 'a sala da Voz sai de salas.js'); assert.equal(salaDe(voz, true), 'videos'); assert.equal(salaDe(voz, false), 'para/#voz'); assert.notEqual(rodaDe(voz, false, l.sigla), voz.roda);
    assert.ok(lista[l.sigla].some(v => v.tipo === 'imagem'), `${l.sigla}: mudou o que há para publicar nesta língua. Acerte a frase da Voz em frentes.${l.sigla}.js`);
    // It is through the menu that casa.js knows whether the videos page exists
    for (const p of ['casa/', 'para/']) assert.equal(/<nav id="menu"[^]*?<a href="[^"]*videos\/"[^]*?<\/nav>/.test(feitas[`${l.pasta}${p}index.html`]), Boolean(feitas[`${l.pasta}videos/index.html`]), `${l.sigla} ${p}`);
  }
});
test('as sete missões da frente vêm primeiro, com o porquê, e só aparecem se a página existe', async () => {
  const pt = (await import('./missoes.pt.js')).default, { FRENTES } = await import('./frentes.pt.js'), ids = new Set(todas(FRENTES).map(t => t.id)); for (const s of siglas) {
    const casa = feitas[`${pastaDe(s)}casa/index.html`], inicial = feitas[`${pastaDe(s)}index.html`]; if (!fs.existsSync(path.join(raiz, `chamado/missoes.${s}.js`))) { assert.doesNotMatch(casa + inicial, /id="missoes"/, s); continue; }
    const m = (await import(`./missoes.${s}.js`)).default; assert.deepEqual(forma(m), forma(pt), s); assert.deepEqual(m.lista.map(q => [q.id, q.icone, q.vai, q.forma]), pt.lista.map(q => [q.id, q.icone, q.vai, q.forma]), s); assert.equal(m.lista.length, 7); assert.doesNotMatch(JSON.stringify(m), /—/);
    const regras = fs.readFileSync(path.join(raiz, 'CONTRIBUTING.md'), 'utf8'), lista = { pt: feitas['TAREFAS.md'], en: feitas['TASKS.md'] }[s]; // these documents only exist in two languages
    for (const q of m.lista) { assert.ok(ICONES.includes(q.icone), q.icone); if (/^(fo|gu|vo)\d/.test(q.id)) assert.ok(ids.has(q.id), q.id); const existe = Boolean(feitas[`${pastaDe(s)}${q.vai.split("#")[0]}index.html`]); for (const h of [casa, inicial]) assert.equal(h.split('id="missoes"')[1].split('</section>')[0].includes(q.nome), existe, q.vai); if (!lista) continue; if (s !== 'pt' || regras.includes('## Em português')) assert.ok(regras.includes(`**${q.nome}.**`), `${s} ${q.nome}: falta no CONTRIBUTING`); assert.equal(lista.includes(q.p), existe, `${s} ${q.nome}: lista do GitHub`); }
    assert.ok(casa.indexOf('id="missoes"') < casa.indexOf('op-seis'), 'as sete vêm antes das frentes');
  }
});
test('página nova só nasce na língua que já tem o texto dela, e nenhuma língua leva a página que não existe', async () => {
  const pede = { 'casos/': ['casos/textos', 'casos/amanha', 'casos/text'], 'entregue/': ['casos/textos'], 'amanha/': ['casos/amanha'], 'agentes/': ['agentes/textos'], 'carceragem/': ['carceragem/textos'], 'carceragem/laboratorio/': ['carceragem/laboratorio'], 'carceragem/cela-01/': ['carceragem/vazia'] };
  for (const { sigla, pasta } of LINGUAS) for (const [p, quais] of Object.entries(pede)) { const tem = quais.every(f => ['js', 'json'].some(t => fs.existsSync(path.join(raiz, `${f}.${sigla}.${t}`)))); assert.equal(existeEm(p, sigla), tem, `${sigla} ${p}: acerte SO_EM em abrem.js`); assert.equal(Boolean(feitas[`${pasta}${p}index.html`]), tem, `${sigla} ${p}`); }
  const visto = new Set(), existe = r => { if (visto.has(r)) return true; const ok = `${r.replace(/\/$/, '')}/index.html`.replace(/^\//, '') in feitas || r in feitas || (r && !r.endsWith('/') && fs.existsSync(path.join(raiz, r))) || fs.existsSync(path.join(raiz, r, 'index.html')); if (ok) visto.add(r); return ok; };
  for (const [onde, html] of Object.entries(feitas)) if (onde.endsWith('.html')) for (const [, u] of html.matchAll(/<a [^>]*?href="([^"]*)"|hreflang="[^"]*" href="([^"]*)"/g)) if (u && !/^[a-z]+:|^#/.test(u)) { const r = new URL(u.replace(/&amp;/g, '&'), `https://x.example/${onde}`).pathname.slice(1); assert.ok(existe(decodeURI(r)), `${onde} leva a ${r}, que não existe`); }
  const salto = feitas['casos/index.html'].match(/data-linguas="([^"]*)"/)[1]; assert.equal(salto, siglas.filter(s => existeEm('casos/', s)).join(' '), 'o endereço sem língua não manda ninguém a uma página que não existe');
});
test('a lista para os buscadores tem todas as páginas que existem, e só elas', () => {
  const site = 'https://x.example/openpol/', lista = [...mapaDoSite(site).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].slice(site.length)), daqui = Object.keys(feitas).filter(f => f.endsWith('index.html') && f !== 'press/index.html').map(f => f.replace(/index\.html$/, ''));
  assert.deepEqual([...lista].sort(), daqui.sort());
});
test('as cenas levam ao caso que contam, e o caso 012 e o laboratório levam um ao outro, em todas as línguas', async () => {
  for (const { sigla, pasta } of LINGUAS) {
    const h = feitas[`${pasta}index.html`], x = (await import(`./comecou.${sigla}.js`)).default, cena = c => h.split(`data-cena="${c}"`)[1].split('</section>')[0]; for (const [c, n] of [['enxame', '001'], ['alarme', '005'], ['filha', '006']]) assert.match(cena(c), new RegExp(`casos/${n}/">${x.verCaso}</a></p>`), `${sigla} ${c}`);
    assert.doesNotMatch(feitas[`${pasta}casos/012/index.html`], /wikiservice|prowiki/i, 'ninguém é mandado ao site antigo, que mostra o endereço de quem entra');
    assert.match(feitas[`${pasta}casos/012/index.html`], /<a class="op-botao" href="[^"]*carceragem\/laboratorio\/">[^<]{4,}</, sigla); assert.match(feitas[`${pasta}carceragem/laboratorio/index.html`].split('id="zelo"')[1].split('</section>')[0], /href="[^"]*casos\/012\/">[^<]{4,}</, sigla);
    assert.equal(h.match(/<div class="ch-vitrine-menu">.*?<\/div>/)[0].split('<a ').length - 1, feitas[`${pasta}agentes/index.html`] ? 7 : 6, 'seis ou sete peças: a grade de portas.css fecha com as duas contas');
  }
});
