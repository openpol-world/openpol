// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Writes the pages from the texts, one per language. They are not stored in the project: they are built into site/.
import { isolar } from '../modulos/telefone.js';
import fs from 'node:fs/promises'; import { existsSync, statSync } from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto';
import { IDIOMAS, PECAS } from '../idiomas/lista.js'; import { VOTO } from '../conselho/marco.js';
import { PUBLICACAO, CORREIO, noProjeto, pegarTarefa } from './publicacao.js'; import { ABREM, DIZ } from './abrem.js'; import { PORTAS } from './portas.js'; import { GRUPOS, grupo } from './grupos.js'; import { salaDe, vaiPara } from './salas.js'; import { ALMA, FECHO_DA_ALMA } from '../atendente/neocop.js'; import { todas } from './tarefas.js'; import { ONDE, COLUNA } from './onde-fica.js'; import { NO_YOUTUBE, TOCADOR } from '../voz/abertura/telao.js'; import { perguntas, oficial } from '../porta/paginas.js';
import { PAGINAS as VIDEOS_AQUI, ARQUIVOS as VIDEOS_LA } from '../videos/onde.js'; import { videos } from '../videos/pagina.js'; import { imprensa, entrevista } from '../imprensa/pagina.js'; import { ENDERECO as CONTADOR } from '../contagem/endereco.js';
import { PAISES, chegar, todosDe, cartaoDe, discavel } from '../modulos/indice.js'; import { SEM_AMBULANCIA } from '../modulos/papeis.js'; import { nomeDoPais } from '../modulos/onde.js';
const casa = path.join(import.meta.dirname, '..'), e = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tem = f => existsSync(path.join(casa, f));
export const LINGUAS = IDIOMAS.filter(l => PECAS.every(p => tem(`${p}.${l.sigla}.js`)));
export const CONVERSA = process.env.OPENPOL_CONVERSA ?? (tem('atendente/endereco.js') ? (await import('../atendente/endereco.js')).ENDERECO : '');
/** NeoCOP's server. Empty: he is on no page. He only appears in a language that has his texts, and never at the Station nor in the conversation room: the child's path lives there. */
export const NEOCOP = process.env.OPENPOL_NEOCOP ?? (await import('../atendente/endereco.js')).ENDERECO_NEOCOP ?? '';
/** The new ear: our server sends the voice to ElevenLabs. Only worth something with the AI on. Off, every page keeps the words of the browser's ear. */
export const OUVIDO = Boolean(CONVERSA || NEOCOP) && (process.env.OPENPOL_OUVIDO ? process.env.OPENPOL_OUVIDO === '1' : (await import('../atendente/endereco.js')).OUVIDO === true);
export const comNeocop = (id, l) => Boolean(NEOCOP) && !['porta', 'conversar'].includes(id) && ['design/pecas', 'chamado'].every(p => tem(`${p}/neocop.${l.sigla}.js`));
/** What can open inside the page: the house itself, in the panel; the frame for other coins, where the contribute button is, because "Another coin" opens right there; and the YouTube clip, where NeoCOP or the film lives. The two from outside are only born after a tap */
const MOEDAS = PUBLICACAO.cofre && PUBLICACAO.outraMoeda ? new URL(PUBLICACAO.outraMoeda).origin : '', abrem = (...x) => { const quais = x.filter(Boolean); return quais.length ? `; frame-src ${quais.join(' ')}` : ''; };
const molduras = (id, l) => abrem(comPainel(id, l) && "'self'", temBroto(id) && MOEDAS, comNeocop(id, l) && TOCADOR);
const oNeocop = raiz => ({ folha: `<link rel="stylesheet" href="${raiz}design/pecas/neocop.css"><link rel="stylesheet" href="${raiz}chamado/neocop.css"><link rel="stylesheet" href="${raiz}design/pecas/projecao/projecao.css">`, programa: `<script type="module" src="${raiz}chamado/neocop.js"></script>` });
/** The address of the visit counter. Empty: nothing is counted, and no page changes. */
export const CONTAGEM = process.env.OPENPOL_CONTAGEM ?? CONTADOR;
/** Only the call and the film are counted. Contacts and all rooms are left out: someone seeking help is not counted. */
const conta = id => CONTAGEM && id !== 'contatos';
const deixa = (regra, endereco) => { const o = new URL(endereco).origin; return regra.includes("connect-src 'none'") ? regra.replace("connect-src 'none'", `connect-src ${o}`) : regra.replace('connect-src ', `connect-src ${o} `); };
const abreConta = (id, regra) => conta(id) ? deixa(regra, CONTAGEM) : regra, abreNeocop = (id, l, regra) => comNeocop(id, l) ? deixa(regra, NEOCOP) : regra;
const marca = id => conta(id) ? ` data-conta="${id.split('/').at(-1)}"` : '', contador = (id, raiz) => conta(id) ? `\n<script type="module" src="${raiz}chamado/contar.js"></script>` : '';
const COM_NEOCOP = '<!-- The browser only lets this page talk to NeoCOP, when the person writes or speaks, and to the visit counter, where it exists. They are in atendente/ and contagem/. -->', SO_CONTA = '<!-- The browser only lets this page talk to the visit counter, which adds up without knowing who you are. It is in contagem/. -->';
/** Where the videos live. Empty: the page is not created, and nothing else changes. A rehearsal puts other addresses in OPENPOL_VIDEOS, separated by | */
export const [VIDEOS, LANCAMENTO] = process.env.OPENPOL_VIDEOS !== undefined ? [...process.env.OPENPOL_VIDEOS.split('|'), ''] : [VIDEOS_AQUI, VIDEOS_LA];
const FORA = /^(\.|(site|publicar|divulgacao|contratos|node_modules)$)/, pastas = (await fs.readdir(casa, { withFileTypes: true })).filter(d => d.isDirectory() && !FORA.test(d.name) && (CONVERSA || d.name !== 'conversar')).map(d => d.name);
export const PORTUGUES = (await Promise.all(pastas.map(async p => (await fs.readdir(path.join(casa, p), { recursive: true })).map(f => path.posix.join(p, f.replaceAll('\\', '/')))))).flat().filter(f => f.endsWith('.pt.js') && !f.startsWith('design/telas/')).sort();
const noutra = (f, sigla) => f.replace(/\.pt\.js$/, `.${sigla}.js`);
export const faltaNa = l => l.sigla === 'pt' ? [] : PORTUGUES.filter(f => !tem(noutra(f, l.sigla)));
export const AVISAM = ['porta/caminho.pt.js', 'porta/acionar.pt.js', 'chamado/tudo.pt.js'];
/** A piece that does not appear in a language that still lacks its sentences, or a page of the call that comes out in English on its own: these do not take the room along either */
const SOME = ['design/pecas/projecao/textos.pt.js', 'chamado/contribuir.pt.js', 'chamado/alma.pt.js', 'design/pecas/neocop.pt.js', 'chamado/neocop.pt.js', 'imprensa/textos.pt.js', 'imprensa/entrevista.pt.js'];
/** What is missing and makes the whole room come out in another language */
export const prende = (l, falta = faltaNa) => falta(l).filter(f => !AVISAM.includes(f) && !SOME.includes(f));
export const falaDaSala = (l, pede, falta = faltaNa) => [l, IDIOMAS.find(x => x.sigla === 'en')].find(x => !prende(x, falta).some(f => pede.includes(f))) ?? IDIOMAS[0];
const vira = l => new Map(l.sigla === 'pt' ? [] : PORTUGUES.flatMap(f => { const da = [l.sigla, 'en'].map(x => noutra(f, x)).find(tem); return da ? [[f, da]] : []; }));
function mapa(l, raiz) { const m = vira(l); if (!m.size) return { selo: '', html: '' }; const s = JSON.stringify({ imports: Object.fromEntries([...m].map(([a, b]) => [raiz + a, raiz + b])) }); return { selo: ` 'sha256-${createHash('sha256').update(s).digest('base64')}'`, html: `\n<script type="importmap">${s}</script>` }; }
const escrita = (l, raiz) => l.escrita ? `<link rel="stylesheet" href="${raiz}idiomas/escritas.css">` : '';
const escolher = (l, raiz, pasta) => `<script src="${raiz}idiomas/escolher.js" data-linguas="${LINGUAS.map(i => i.sigla).join(' ')}" data-aqui="${l.sigla}" data-raiz="${raiz}" data-pasta="${pasta}"></script>`;
const MANIFESTO = tem('chamado/manifesto.pt.js') && tem('chamado/manifesto.en.js');
const PAGINAS = { '': 'inicio', 'para/': 'para', 'plano/': 'plano', 'doar/': 'doar', 'casa/': 'casa', 'anonimos/': 'anonimos', 'contatos/': 'contatos', 'perguntas/': 'perguntas', 'oficial/': 'oficial', 'cargos/': 'cargos', 'privacidade/': 'privacidade', 'ia/': 'ia', 'alma/': 'alma', 'imprensa/': 'imprensa', 'imprensa/entrevista/': 'imprensa/entrevista', ...(MANIFESTO && { 'manifesto/': 'manifesto' }), ...(VIDEOS && { 'videos/': 'videos' }) }, FILME = 'voz/abertura/';
/** Pages that are only text: they have no program of their own */
const SO_TEXTO = { anonimos: carta, perguntas, oficial, manifesto, cargos, privacidade, alma };
export const ENDERECOS = [...Object.keys(PAGINAS), FILME];
const frasesDe = async (f, sigla) => { const qual = [sigla, 'en'].find(x => tem(`${f}.${x}.js`)); return { ...(await import(`../${f}.${qual}.js`)).default, lang: IDIOMAS.find(x => x.sigla === qual).lang }; };
export const SALAS = ['porta', 'ponte', 'central', 'academia', 'conselho', 'teia', 'contrainteligencia', 'forja', ...(CONVERSA ? ['conversar'] : [])];

export async function modulos(...entradas) {
  const visto = new Set(entradas), fila = [...entradas];
  while (fila.length) { const f = fila.shift(), s = await fs.readFile(path.join(casa, f), 'utf8'); for (const [, a, b] of s.matchAll(/(?:^|[;\n])\s*(?:import|export)\b[^;'"`]*?\bfrom\s*['"](\.[^'"]+)['"]|(?:^|[;\n])\s*import\s*['"](\.[^'"]+)['"]/g)) { const t = path.posix.join(path.posix.dirname(f), a ?? b); if (!visto.has(t)) { visto.add(t); fila.push(t); } } }
  return [...visto];
}
function caminhos(pasta, idioma) { const sobe = s => '../'.repeat(s.split('/').length - 1), raiz = sobe(idioma + pasta) || './', base = sobe(pasta) || './'; return { raiz, base, liga: h => h.startsWith('#') ? h : (h.startsWith('design/') ? raiz : base) + h.replace(/^\.\//, '') }; }
/** Only the videos page may request files, and only from the videos location: that is how Share hands the video to the app */
const soVideos = s => { const o = new URL(VIDEOS).origin; return s.replace("connect-src 'none'", `connect-src ${o}; media-src ${o} blob:`).replace("img-src 'self'", `img-src 'self' ${o}`); };
const seguro = (selo = '') => `default-src 'none'; script-src 'self'${selo}; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'none'; form-action 'none'; base-uri 'none'`;
export const imagem = (sigla, foto, tipo) => { const s = sigla === 'pt' ? '' : `.${sigla}`, minha = `${foto}${s}.${tipo}`; return tem(minha) ? minha : `design/previas/inicio${s}.jpg`; };
// The size travels with the image: without it, some apps show the first link shared with no picture.
const medida = img => { const [x, y] = img.startsWith('voz/') ? [1800, 945] : [1200, 630]; return `<meta property="og:image:width" content="${x}"><meta property="og:image:height" content="${y}">`; };
const capa = (l, pasta, foto = 'design/capa', tipo = 'png') => PUBLICACAO.site ? `\n<meta property="og:url" content="${e(PUBLICACAO.site + l.pasta + pasta)}"><meta property="og:image" content="${e(PUBLICACAO.site)}${imagem(l.sigla, foto, tipo)}">${medida(imagem(l.sigla, foto, tipo))}<meta name="twitter:card" content="summary_large_image">\n${LINGUAS.map(x => `<link rel="alternate" hreflang="${x.lang}" href="${e(PUBLICACAO.site + x.pasta + pasta)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${e(PUBLICACAO.site + pasta)}">` : '';
/** The picture seen by whoever receives the link: one per page. While the drawing for one does not exist, the main one is used. */
export const previa = id => tem(`design/previas/${id}.jpg`) ? `design/previas/${id}` : 'design/previas/inicio';
const linguas = (l, raiz, pasta, nome) => `<button class="ch-lingua" type="button" popovertarget="linguas" aria-label="${e(nome)}: ${l.nome}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3.5 9.5h17M3.5 14.5h17M12 3c-5 5.5-5 12.500 0 18 5-5.500 5-12.500 0-18"/></svg><span>${l.nome}</span></button><nav id="linguas" popover aria-label="${e(nome)}">${LINGUAS.map(x => `<a href="${raiz}${x.pasta}${pasta}?l=${x.sigla}${pasta ? '' : '#inicio'}" lang="${x.lang}" hreflang="${x.lang}"${x === l ? ' aria-current="page"' : ''}>${x.nome}</a>`).join('')}</nav>`;
const comPainel = (id, l) => Boolean(DIZ[l.sigla]) && (id === 'inicio' || ABREM.includes(id));
/** The contribute button (contribuir.js) goes on every page, except Contacts, the Station and the conversation: whoever is there needs help, not a request. On the others, it decides by itself when to disappear near emergency help. */
const temBroto = id => !['contatos', 'porta', 'conversar'].includes(id);
const contribui = raiz => ({ folha: `<link rel="stylesheet" href="${raiz}chamado/contribuir.css">`, programa: `<script type="module" src="${raiz}chamado/contribuir.js"></script>` });
const moldura = async ({ t, l, id, pasta, miolo, classe = '' }) => {
  const { raiz, base, liga } = caminhos(pasta, l.pasta), x = t[id], c = t.comum, m = mapa(l, raiz), codigo = noProjeto(), P = PORTAS[l.sigla], programa = `chamado/${id === 'inicio' ? 'pagina' : SO_TEXTO[id] ? 'texto' : id.split('/')[0]}.js`, mais = t.mais, fala = o => o.lang === l.lang ? '' : ` lang="${o.lang}" dir="ltr"`;
  const adiante = (await modulos(programa, 'chamado/levar.js', `chamado/textos.${t.sigla}.js`, `chamado/frentes.${t.sigla}.js`, ...(['para', 'contatos'].includes(id) ? [`chamado/publicos.${t.sigla}.js`] : []))).filter(f => ![programa, 'chamado/levar.js'].includes(f)).map(f => vira(l).get(f) ?? f);
  return `<!doctype html>
<!-- Page made by chamado/gerar.mjs from chamado/textos.${t.sigla}.js. Change it there, not here. -->
<html lang="${l.lang}" dir="${l.dir}" data-raiz="${raiz}" data-base="${base}"${prende(l).length ? ' data-salas="nao"' : ''}${l.conferida ? '' : ' data-conferida="nao"'}${marca(id)}>
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${comNeocop(id, l) ? COM_NEOCOP : conta(id) ? SO_CONTA : '<!-- The browser itself stops this page from sending anything: connect-src and form-action are closed. -->'}
<meta http-equiv="Content-Security-Policy" content="${abreNeocop(id, l, abreConta(id, id === 'videos' ? soVideos(seguro(m.selo)) : seguro(m.selo)))}${molduras(id, l)}">
${escolher(l, raiz, pasta)}${id === 'inicio' ? `<script src="${raiz}chamado/abre.js" data-filme="${base}${FILME}" data-raiz="${raiz}"></script>` : ''}${m.html}
<title>${e(x.titulo)}${id === 'inicio' ? '' : ' · OpenPOL'}</title>
<meta name="description" content="${e(x.descricao)}"><meta property="og:type" content="website"><meta property="og:title" content="${e(x.titulo)}"><meta property="og:description" content="${e(x.descricao)}">${capa(l, pasta, previa(id), 'jpg')}
<link rel="icon" href="${raiz}design/icone.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${raiz}design/icone-180.png"><link rel="stylesheet" href="${raiz}design/openpol.css">${['inicio', 'para', 'ia'].includes(id) ? `<link rel="stylesheet" href="${raiz}teia/ilustra.css">` : ''}<link rel="stylesheet" href="${raiz}chamado/convite.css"><link rel="stylesheet" href="${raiz}chamado/chamado.css">${comPainel(id, l) ? `<link rel="stylesheet" href="${raiz}chamado/painel.css">` : ''}${P ? `<link rel="stylesheet" href="${raiz}chamado/portas.css">` : ''}${P && ['inicio', 'casa'].includes(id) ? `<link rel="stylesheet" href="${raiz}design/pecas/seis.css"><link rel="stylesheet" href="${raiz}chamado/seis.css">` : ''}${temBroto(id) ? contribui(raiz).folha : ''}${comNeocop(id, l) ? oNeocop(raiz).folha : ''}${id === 'videos' ? `<link rel="stylesheet" href="${raiz}videos/videos.css">` : ''}${id === 'alma' ? `<link rel="stylesheet" href="${raiz}chamado/alma.css">` : ''}${id.startsWith('imprensa') ? `<link rel="stylesheet" href="${raiz}imprensa/imprensa.css">` : ''}${escrita(l, raiz)}
${adiante.map(f => `<link rel="modulepreload" href="${raiz}${f}">`).join('')}
</head>
<body${classe ? ` class="${classe}"` : ''}>
${miolo({ raiz, base, liga, x, fala, topo: `<p class="op-exemplo">${e(c.faixa)}</p>
<header class="op-topo"><a class="op-marca" href="${pasta ? `${base}#inicio` : base}" aria-label="${e(c.marca)}">OpenPOL</a>${P ? nomesDasPortas(P) : ''}<button class="ch-menu" type="button" popovertarget="menu">${e(c.abreMenu)}</button><nav id="menu"${P ? ' class="ch-folha"' : ''} popover aria-label="${e(c.menu)}"><button class="ch-menu" type="button" popovertarget="menu" popovertargetaction="hide">${e(c.fechar)}</button>${P ? asPortas(P, liga, pasta) : [...c.nav, ['cargos/', t.cargos.titulo, t.cargos], ...(VIDEOS ? [['videos/', t.videos.titulo, t.videos]] : []), ...mais.menu].map(([h, n, o]) => `<a href="${liga(h)}"${o ? fala(o) : ''}${h === pasta ? ' aria-current="page"' : ''}>${e(n)}</a>`).join('')}</nav>${linguas(l, raiz, pasta, c.lingua)}<a class="op-botao op-sos" href="${liga('porta/#sos')}" aria-label="${e(t.recursos.sos)}"${fala(t.recursos)}>SOS</a></header>` })}
<div id="levar" data-pagina="${id === 'ia' ? 'inicio' : id}"${x.curta ? ` data-titulo="${e(x.curta.h)}" data-frase="${e(x.curta.p)}" data-mensagem="${e(x.curta.texto)}"` : ''}>${x.curta ? `<div class="op-pagina"${fala(x)}><h2>${e(x.curta.h)}</h2><p>${e(x.curta.texto)}</p></div>` : ''}</div>
<footer class="op-rodape ch-pe"><p><span lang="en">${e(c.rodape)}</span>${codigo ? ` <a href="${e(codigo)}">${e(c.rodapeCodigo)}</a> <a href="${e(codigo)}/blob/main/LICENSES.md">${e(c.rodapeLicenca)}</a>` : ` ${e(c.semCodigo)}`}</p><noscript><p>${e(c.rodapeAtacado)} <a href="${base}contatos/">${e(c.rodapeContatos)}</a></p></noscript><nav class="ch-mais"${fala(mais)} aria-label="${e(c.menu)}">${[...(MANIFESTO && !P ? [['manifesto/', t.manifesto.titulo]] : []), ...mais.rodape.filter(([h]) => !P || h === 'oficial/')].map(([h, n]) => `<a href="${liga(h)}"${h === pasta ? ' aria-current="page"' : ''}>${e(n)}</a>`).join('')}<a href="${liga('privacidade/')}"${t.privacidade.lang === mais.lang ? '' : ` lang="${t.privacidade.lang}" dir="ltr"`}${pasta === 'privacidade/' ? ' aria-current="page"' : ''}>${e(t.privacidade.titulo)}</a>${aImprensa(P, liga, l, pasta)}</nav><p class="ch-aviso">${e(c.rodapeAviso)} ${e(PUBLICACAO.cofre ? mais.golpeAberto : c.golpe)}</p></footer>
${comPainel(id, l) ? `<script type="module" src="${raiz}chamado/painel.js"></script>` : ''}<script type="module" src="${raiz}${programa}"></script><script type="module" src="${raiz}chamado/levar.js"></script>${temBroto(id) ? contribui(raiz).programa : ''}${comNeocop(id, l) ? oNeocop(raiz).programa : ''}${contador(id, raiz)}
</body>
</html>
`;
};
const botoes = (b, liga) => b ? `<div class="op-botoes">${b.map(([h, n, c]) => `<a class="op-botao${c ? ` ${c}` : ''}" href="${liga(h)}">${e(n)}</a>`).join('')}</div>` : '';
const frase = h => [h].flat().length > 1 ? h.map(x => `<span>${e(x)}</span>`).join(' ') : e(h);
const abre = x => `<div class="op-abre"><h2>${e(x.h)}</h2>${x.p ? `<p>${e(x.p)}</p>` : ''}</div>`;

const nomesDasPortas = P => `<div class="ch-nomes">${P.portas.map(p => `<button type="button" popovertarget="menu">${e(p.nome)}</button>`).join('')}</div>`;
const asPortas = (P, liga, pasta) => `<div class="ch-portas">${P.portas.map(p => `<section class="op-bloco ch-${p.id}"><h2 data-i="${p.icone}">${e(p.nome)}</h2><ul>${p.linhas.filter(([h]) => (h !== 'videos/' || VIDEOS) && (h !== 'manifesto/' || MANIFESTO)).map(([h, n]) => `<li><a href="${liga(h)}"${h === pasta ? ' aria-current="page"' : ''}>${e(n)}</a></li>`).join('')}</ul></section>`).join('')}</div>`;
const osSeis = (P, sigla, frentes, rotulo, vai, liga) => `<nav class="op-seis" aria-label="${e(rotulo)}"><ul><li class="ia"><a href="${liga('ia/')}"><b>${e(P.ia)}</b></a></li>${GRUPOS.map(({ id }) => { const g = grupo(id, sigla, frentes); return `<li><a href="${vai(id)}"><span><b>${e(g.nome)}</b><small>${e(g.verbo)}</small></span></a></li>`; }).join('')}</ul></nav>`;
/** The link "Press", with the name the menu uses: in the languages where the page comes out in English, it already says so */
const nomeDaImprensa = P => P?.portas.flatMap(p => p.linhas).find(([h]) => h === 'imprensa/')?.[1], aImprensa = (P, liga, l, pasta) => nomeDaImprensa(P) ? `<a href="${liga('imprensa/')}" lang="${l.lang}" dir="${l.dir}"${pasta === 'imprensa/' ? ' aria-current="page"' : ''}>${e(nomeDaImprensa(P))}</a>` : '';
/** What being an owner means, and how an AI like this is built: on the home page, or on the AI page in the languages that already have the drawing of the six */
const partesDaIa = (t, l, sete, liga) => { const x = t.inicio, c = t.comum, r = t.recursos, fala2 = o => o.lang === l.lang ? '' : ` lang="${o.lang}" dir="ltr"`;
  return [`<section id="donos">${abre(x.donos)}<div class="op-blocos">${x.donos.blocos.map(([i, h, p]) => `<div class="op-bloco" style="--l:4"><div class="ch-icone" data-i="${i}"></div><h3>${e(h)}</h3><p class="op-suave">${e(p)}</p></div>`).join('')}</div></section>`, `<section id="como">${abre(x.como)}<div class="op-bloco chama il-caixa" id="nasce"><ol class="ch-sete">${sete.passos.map(p => `<li><h3>${e(p.h)}</h3><p>${e(p.p)}</p></li>`).join('')}</ol></div><div class="op-bloco ch-base"${fala2(r)}><h3>${e(r.base.h)}</h3>${r.base.p.map(p => `<p>${e(p)}</p>`).join('')}<p class="op-nota"><a href="${e(r.base.fonte[1])}" rel="noreferrer noopener" target="_blank">${e(r.base.fonte[0])}<span class="so-leitor"> (${e(c.nova)})</span></a></p></div><div class="op-bloco ch-base" id="tudo"${fala2(t.tudo)}><h3>${e(t.tudo.ia.h)}</h3><p>${e(t.tudo.ia.p)}</p></div><div class="op-botoes"><a class="op-botao" href="${liga('casa/#forja')}">${e(x.como.botao)}</a><a class="op-botao" href="${liga('alma/')}"${fala2(t.alma)}>${e(t.alma.ver)}</a></div></section>`]; };

/** One step of the plan, to open on Home itself (etapas.js). It says the same as the plan's page (plano.js) */
const etapa = (p, s, i, H, fala) => `<section class="op-bloco ch-folha-etapa" id="etapa-${i + 1}"${i ? ' hidden' : ''}><div class="ch-nome-etapa"><h3>${e(s.nome)}</h3><span class="op-etiqueta"${i ? '' : ' data-tom="luz"'}>${e(i ? s.quando : p.aqui)}</span><p>${e(p.etapa)} ${i + 1} / ${p.etapas.length}</p></div><ul class="ch-faz">${s.faz.map(f => `<li>${e(f)}</li>`).join('')}${i === 1 && VOTO.primeiraSoTrabalho ? `<li${fala}>${e(H.primeira(VOTO.entrar))}</li>` : ''}</ul><div class="op-blocos">${[[p.passa, s.prova], [p.quem, s.chaves]].map(([h, x]) => `<div class="op-bloco" style="--l:6"><h4>${e(h)}</h4><p>${e(x)}</p></div>`).join('')}</div></section>`;
/** "With or without a community", before the closing: the first paragraph of the section as the title and the last one below. The last one lives in entrada.noFim, without the "But we also know that" */
const comOuSem = (m, fala, liga) => `<section class="ch-entrada ch-com-ou-sem"${fala}>${abre({ h: m.partes[PARTES.indexOf('com-ou-sem')].texto[0], p: m.entrada.noFim })}<div class="op-botoes"><a class="op-botao" href="${liga('manifesto/#com-ou-sem')}">${e(m.entrada.ler)}</a></div></section>\n`;
function inicio(t, l, publicos, frentes, sete, H) {
  const x = t.inicio, c = t.comum, r = t.recursos, fala2 = o => o.lang === l.lang ? '' : ` lang="${o.lang}" dir="ltr"`, fala = fala2(r), P = PORTAS[l.sigla];
  return ({ liga, topo }) => { const [donos, como] = partesDaIa(t, l, sete, liga); return `<div class="ch-historia" id="inicio"><canvas id="povo" aria-hidden="true"></canvas><div class="ch-texto">
${topo}
<main>
${x.cenas.map((s, i) => `<section class="ch-cena" data-cena="${s.cena}"><div><h${i ? 2 : 1}>${frase(s.h)}</h${i ? 2 : 1}><p>${e(s.p)}</p>${s.missao ? `<p class="ch-missao">${e(s.missao)}</p>` : ''}${s.fonte ? `<p class="ch-fonte"><a href="${e(s.fonte[1])}" rel="noreferrer noopener" target="_blank">${e(c.fonte)}: ${e(s.fonte[0])}<span class="so-leitor"> (${e(c.nova)})</span></a></p>` : ''}${botoes(s.botoes, liga)}${i ? '' : `<a class="ch-pular" href="${P ? '#portas' : '#donos'}">${e(c.pular)}</a>`}</div></section>`).join('\n')}
</main></div></div>
<div class="op-pagina ch-miolo">
${P ? `<nav id="portas" tabindex="-1" aria-label="${e(c.menu)}">${asPortas(P, liga, '')}</nav>
` : ''}${t.manifesto ? `<section id="manifesto" class="ch-entrada"${fala2(t.manifesto)}>${abre(t.manifesto.entrada)}<div class="op-botoes"><a class="op-botao" href="${liga('manifesto/')}">${e(t.manifesto.entrada.botao)}</a></div></section>
` : ''}${P ? '' : donos}
<section id="quem" tabindex="-1">${abre(x.quem)}<nav class="op-atalhos ch-quem" aria-label="${e(x.quem.h)}" style="--n:4">${publicos.map(p => `<a href="${liga(`para/#${p.id}`)}" data-i="${p.icone}"><span>${e(p.nome)}</span></a>`).join('')}</nav></section>
${P ? '' : como}
${P ? `<section id="casa">${abre(x.casa)}${osSeis(P, l.sigla, frentes, t.casa.h, id => liga(`casa/#${id}`), liga)}</section>` : `<section id="casa">${abre({ h: x.casa.h, p: `${x.casa.p} ${prende(l).length ? c.salas : ''}`.trim() })}<div class="ch-salas">${frentes.map(f => `<a class="op-bloco" href="${liga(vaiPara(salaDe(f, VIDEOS)))}"><span data-i="${f.icone}"></span><b>${e(f.nome)}</b><span class="faz">${e(f.faz)}</span></a>`).join('')}</div><div class="op-botoes"><a class="op-botao" href="${liga('casa/')}">${e(x.casa.todas)}</a></div></section>`}
<div id="lugar-pais"></div>
<section id="caminho">${abre(x.caminho)}<ol class="ch-degraus">${x.caminho.degraus.map(([h, p]) => `<li><h3>${e(h)}</h3><p>${e(p)}</p></li>`).join('')}</ol><div class="op-botoes"><a class="op-botao" href="${liga('cargos/')}"${fala2(t.cargos)}>${e(t.cargos.titulo)}</a></div></section>
<section id="plano">${abre(x.plano)}<ol class="ch-etapas">${t.plano.etapas.map((s, i) => `<li${i ? '' : ' aria-current="step"'}><a href="${liga(`plano/#${i + 1}`)}"><b>${e(s.nome)}</b><span>${e(i ? s.quando : x.plano.aqui)}</span></a></li>`).join('')}</ol><div class="ch-ali">${t.plano.etapas.map((s, i) => etapa(t.plano, s, i, H, fala2(H))).join('')}</div><div class="op-botoes"><a class="op-botao" href="${liga('plano/')}">${e(x.plano.botao)}</a></div></section>
<section id="doar">${abre(x.doar)}<div class="op-bloco ch-pedimos"${fala}><h3>${e(r.pedimos.h)}</h3><p>${e(r.pedimos.p)}</p><div class="op-botoes"><a class="op-botao" href="${liga('doar/#degraus')}">${e(r.pedimos.botao)}</a></div></div><div class="op-blocos">${x.doar.formas.map(([i, h, p, l]) => `<a class="op-bloco ch-forma" style="--l:4" href="${liga(`doar/${l}`)}"><span data-i="${i}"></span><b>${e(h)}</b><span>${e(p)}</span></a>`).join('')}</div></section>
${t.manifesto ? comOuSem(t.manifesto, fala2(t.manifesto), liga) : ''}</div>
<section class="ch-fecho" id="pacto" tabindex="-1"><canvas id="luzes" aria-hidden="true"></canvas><div><h2>${e(x.fecho.h)}</h2><p id="recado" role="status">${e(x.fecho.p)}</p><div class="op-botoes" id="acoes"><button class="op-botao cheio" type="button" id="assinar">${e(x.fecho.botao)}</button><button class="op-botao" type="button" id="cartaz">${e(x.fecho.cartaz)}</button></div></div></section>`; };
}
function carta(x, { liga }) {
  return `<article class="ch-carta"><div class="op-abre"><h1>${e(x.h)}</h1><p>${e(x.p)}</p></div>
<p>${e(x.abre)}</p>
${x.porques.map(([h, p]) => `<section class="op-bloco"><h2>${e(h)}</h2><p>${e(p)}</p></section>`).join('\n')}
${x.segue.map(p => `<p>${e(p)}</p>`).join('\n')}
<p class="ch-fim">${e(x.fecha[0])} <span>${e(x.fecha[1])}</span></p>${botoes(x.botoes, liga)}</article>`;
}
export function cargos(x, { liga, tambem: tudo }) {
  const outra = tudo && tudo.lang !== x.lang ? ` lang="${tudo.lang}" dir="ltr"` : '', caixa = (b, extra = '') => `<section class="op-bloco" style="--l:6"${outra}><h3>${e(b.h)}</h3>${b.p ? `<p>${e(b.p)}</p>` : ''}<ul class="ch-faz">${b.lista.map(i => `<li>${e(i)}</li>`).join('')}</ul></section>`;
  const parte = id => x.partes.find(p => p.id === id), porta = id => { const p = parte(id); return `<a href="#${id}" class="ch-da-${id}"><b>${e(p.nome)}</b><span>${e(p.resumo)}</span></a>`; };
  const cartao = c => `<article class="op-bloco ch-cargo" style="--l:6"${c === tudo?.patrulheiro ? `${outra} id="patrulheiro"` : ''}><h3>${e(c.nome)}</h3><p class="op-etiqueta"${c.quando === 'ja' ? ' data-tom="luz"' : ''}>${e(x.quando[c.quando])}</p>${c.nota ? `<p class="ch-nota-cargo">${e(c.nota)}</p>` : ''}<p>${e(c.faz)}</p><dl><div><dt>${e(x.rotulos.escolhe)}</dt><dd>${e(c.escolhe)}</dd></div><div><dt>${e(x.rotulos.chegar)}</dt><dd>${e(c.chegar)}</dd></div></dl>${c.liga ? `<div class="op-botoes"><a class="op-botao" href="${liga(c.liga[0])}">${e(c.liga[1])}</a></div>` : ''}</article>`;
  const times = p => p.times ? `<h3>${e(p.timesH)}</h3><ul class="ch-times">${p.times.map(([h, n]) => `<li><a href="${liga(h)}"><b>${e(n)}</b><span>${e(p.ver)}</span></a></li>`).join('')}</ul>` : '';
  return `<div class="op-abre"><h1>${e(x.h)}</h1><p>${e(x.p)}</p></div>
<p class="op-aviso">${e(x.vazio)}</p>
<section class="ch-planta" id="planta" tabindex="-1"><h2 id="t-planta">${e(x.toque)}</h2><p class="op-suave">${e(x.dica)}</p><svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><path d="M1 13.5 50 1l49 12.5"/></svg><nav aria-labelledby="t-planta">${['comando', 'casos', 'equipes', 'controle', 'base'].map(porta).join('')}</nav></section>
${x.partes.map(p => `<section class="op-bloco ch-ala" id="${p.id}" tabindex="-1"><h2>${e(p.nome)}</h2><p class="op-suave">${e(p.faz)}</p>${times(p)}<div class="op-blocos">${p.cargos.flatMap((c, i) => p.id === 'casos' && !i && tudo ? [c, tudo.patrulheiro] : [c]).map(cartao).join('')}${p.id === 'casos' && tudo ? (tudo.guarda ? caixa(tudo.guarda) : '') + caixa(tudo.provar) + caixa(tudo.nunca) : ''}</div><p class="ch-sobe"><a href="#planta">${e(x.toque)}</a></p></section>`).join('\n')}
<section class="op-bloco ch-junto" id="caminho" tabindex="-1"><h2>${e(x.caminho.h)}</h2><p class="op-suave">${e(x.caminho.p)}</p><dl class="ch-pede">${x.caminho.ordem.map(n => x.partes.flatMap(p => p.cargos).find(c => c.nome === n)).map(c => `<div><dt>${e(c.tabela)}</dt><dd>${e(c.chegar)}</dd></div>`).join('')}</dl></section>
<section class="op-bloco ch-junto" id="comeco" tabindex="-1"><h2>${e(x.comeco.h)}</h2><p>${e(x.comeco.p)}</p><ul class="ch-faz">${x.comeco.precisa.map(r => `<li>${e(r)}</li>`).join('')}</ul><p>${e(x.comeco.decide)}</p><div class="op-blocos">${x.comeco.passos.map(([h, p]) => `<div class="op-bloco" style="--l:4"><h3>${e(h)}</h3><p>${e(p)}</p></div>`).join('')}</div></section>
<section class="op-bloco ch-junto" id="regras" tabindex="-1"><h2>${e(x.regras.h)}</h2><ol class="ch-regras">${x.regras.lista.map(r => `<li>${e(r)}</li>`).join('')}</ol></section>
<section class="op-bloco ch-junto" id="risco" tabindex="-1"><h2>${e(x.risco.h)}</h2><ul class="ch-faz">${x.risco.p.map(r => `<li>${e(r)}</li>`).join('')}</ul></section>
<section class="op-bloco ch-junto" id="pagamento" tabindex="-1"><h2>${e(x.pagamento.h)}</h2><p>${e(x.pagamento.p)}</p><ul class="ch-faz">${x.pagamento.lista.map(r => `<li>${e(r)}</li>`).join('')}</ul></section>${botoes(x.botoes, liga)}`;
}
/** The address of each part of the manifesto, in the order of the text. It is the same in every language: links and NeoCOP use it. */
export const PARTES = ['aconteceu', 'nao-aceitamos', 'construir', 'prometemos', 'hoje', 'com-ou-sem', 'falta'];
/** The only house e-mail, and what it never asks for. contatos.js keeps this line when it builds the page */
const oCorreio = (mais, fala, depois2 = '') => { const [antes, depois] = mais.correio.split('{email}'); return `<p class="op-bloco ch-correio"${fala}>${e(antes)}<a href="mailto:${CORREIO}" dir="ltr">${CORREIO}</a>${e(depois)}${depois2 && ` ${depois2}`}</p>`; };
/** The manifesto, whole on the page, without depending on a program. **bold** and ¹ become markup; everything else is plain text. */
export function manifesto(x, { liga }) {
  const linha = s => e(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/ ?([¹²³⁴])/g, (_, n) => { const k = '¹²³⁴'.indexOf(n) + 1; return `<sup><a href="#fonte-${k}" aria-label="${e(x.asFontes)}: ${k}">${k}</a></sup>`; });
  const trecho = p => Array.isArray(p) ? `<ol>${p.map(i => `<li>${linha(i)}</li>`).join('')}</ol>` : `<p>${linha(p)}</p>`;
  return `<article class="ch-carta ch-manifesto"><div class="op-abre"><h1>${e(x.h)}</h1></div>
${x.partes.map(({ h, texto }, i) => `<section id="${PARTES[i]}" tabindex="-1">${h ? `<h2>${e(h)}</h2>` : ''}${texto.map(trecho).join('')}</section>`).join('\n')}
<p class="ch-fim">${e(x.fecha[0])} <span>${e(x.fecha[1])}</span></p><p>${e(x.livre)}</p>${botoes(x.botoes, liga)}
<section class="ch-fontes" id="fontes" tabindex="-1"><h2>${e(x.asFontes)}</h2><ol>${x.fontes.map(([oque, onde], k) => `<li id="fonte-${k + 1}">${e(oque)} ${onde.map(([n, u]) => `<a href="${e(u)}" rel="noreferrer noopener" target="_blank">${e(n)}<span class="so-leitor"> (${e(x.nova)})</span></a>`).join(', ')}.</li>`).join('')}</ol></section></article>`;
}
export function alma(x, { liga }) {
  const r = x.regras, abertas = r.elos.map(([f, nome]) => [noProjeto(`/blob/main/${f}`), nome]).filter(([u]) => u);
  return `<article class="ch-alma"><div class="op-abre"><img src="${liga('design/pecas/neocop/busto.webp')}" alt="" width="640" height="640"><h1>${e(x.h)}</h1><p>${e(x.p)}</p>${x.original ? `<p class="op-nota">${e(x.original)}</p>` : ''}</div>
<div class="op-blocos" lang="pt-BR" dir="ltr">${ALMA.map(([nome, p]) => `<section class="op-bloco"><h2>${e(nome)}</h2><p>${e(p)}</p></section>`).join('')}</div><p class="ch-fim" lang="pt-BR" dir="ltr">${e(FECHO_DA_ALMA)}</p>
<section class="op-bloco"><h2>${e(r.h)}</h2><p>${e(r.p)}</p>${abertas.length ? `<ul>${abertas.map(([u, nome]) => `<li><a href="${e(u)}" rel="noreferrer noopener" target="_blank">${e(nome)}<span class="so-leitor"> (${e(x.nova)})</span></a></li>`).join('')}</ul>` : `<p class="op-nota">${e(r.antes)}</p>`}</section>${botoes(x.botoes, liga)}</article>`;
}
/** With the new ear on, Privacy and Questions say who hears: the words are in chamado/escuta. In comIA.ia.neocop, line 2 is how he listens and line 4 is who makes his voice */
export const escutaNaPrivacidade = (x, E) => E ? { ...x, outras: { ...x.outras, voz: E.voz }, comIA: { ...x.comIA, ia: { ...x.comIA.ia, crianca: E.crianca, aberto: E.aberto, neocop: x.comIA.ia.neocop.split('\n').with(1, E.escuta).with(3, E.resposta).join('\n') } } } : x;
export const escutaNasPerguntas = (x, E) => E ? { ...x, itens: x.itens.map(i => i.id === 'dados' ? { ...i, comIA: `${i.comIA}${/[。]$/.test(i.comIA) ? '' : ' '}${E.dados}` } : i) } : x;
/** Privacy: each line only appears when it is true in this version of the site. */
export function privacidade(x, { publicacao, contando = CONTAGEM, delegacia = Boolean(CONVERSA), neocop = Boolean(NEOCOP) }) {
  // The AI's texts wait in comIA, and come in with the same gesture that opens its address. The Station's line is the second in the list
  const ia = (delegacia || neocop) && x.comIA; if (ia) x = { ...x, escreve: { ...x.escreve, p: ia.escreve, pais: ia.pais }, contar: { ...x.contar, nao: ia.nao } };
  const bloco = (b, miolo) => `<section class="op-bloco"><h2>${e(b.h)}</h2>${miolo}</section>`, p = s => `<p>${e(s)}</p>`, lista = l => `<ul>${l.filter(Boolean).map(s => `<li>${e(s)}</li>`).join('')}</ul>`, o = x.outras;
  return `<article class="ch-carta ch-privacidade"><div class="op-abre"><h1>${e(x.h)}</h1><p>${e(x.p)}</p></div>
${bloco(x.escreve, p(x.escreve.p) + (x.escreve.pais ? p(x.escreve.pais) : ''))}${ia ? bloco(ia.ia, lista([ia.ia.lista[0], delegacia && ia.ia.lista[1], ia.ia.aberto, ia.ia.crianca, ...(neocop ? ia.ia.neocop.split('\n') : []), ia.outras])) : ''}${contando ? bloco(x.contar, p(x.contar.p) + p(x.contar.nao)) : ''}${bloco(o, lista([o.site, contando && o.contagem, o.voz, o.clipe, publicacao.cofre && publicacao.outraMoeda && o.outra]))}${bloco(x.publico, lista(publicacao.cofre ? x.publico.lista : x.publico.lista.slice(1)))}${bloco(x.muda, p(x.muda.p))}</article>`;
}
const texto = (id, tambem) => ({ topo, liga, x, fala }) => `${topo}\n<main id="tela" class="op-pagina"${fala(x)}>${SO_TEXTO[id](x, { liga, publicacao: PUBLICACAO, tambem, comIA: Boolean(CONVERSA || NEOCOP), correio: CORREIO })}</main>`;
/** The address goes here with https://, so that the craft of the NeoCOP (atendente/saber.mjs) knows it is a link and removes it: the AI never writes one.
 * The contacts page is already born with the phone numbers of each country: in an old browser the program does not open, and help has to be there. With the program, the list by subject takes their place. */
const comTelefones = async (publicos, l, mais) => {
  const { sigla } = l, qual = [sigla, 'en'].find(q => tem(`idiomas/frases.${q}.js`)), { FRASES } = await import(`../idiomas/frases.${qual}.js`);
  const s = publicos.find(p => p.id === 'atacado').faca.situacoes, rotulo = { policia: s.find(([, q]) => q[0] === 'policia')[0], escuta: s.find(([, q]) => q[0] === 'escuta')[0] }, espera = 'Isto é uma demonstração. A OpenPOL ainda não atende casos. Ligue para a emergência do lugar onde você está. No Brasil, 190; se você não está aguentando, 188.';
  const diz = (pt, en) => sigla === 'pt' ? pt : FRASES[pt] ?? en;
  const linha = p => `<li class="op-bloco dentro ch-contato"><b>${e(nomeDoPais(p.id, sigla))}</b>${[[rotulo.policia, 'policia'], [diz('Ambulância', 'Ambulance'), 'ambulancia'], [rotulo.escuta, 'escuta']].flatMap(([nome, id]) => todosDe(p.id, id).map(c => [nome, c, id])).filter(([, c, id]) => c.numero && (id !== 'ambulancia' || todosDe(p.id, id).length > 1 || !todosDe(p.id, 'policia').some(x => x.numero === c.numero) || c.alcance)).map(([nome, c]) => { const { numero: n, alcance: en } = cartaoDe(c, sigla), pt = cartaoDe(c, 'pt').alcance, alcance = pt && isolar(diz(pt, en), sigla); return `<p>${e(nome)}: <a href="tel:${discavel(n)}"><bdi dir="ltr">${e(n)}</bdi></a>${alcance ? `. ${e(alcance)}.` : ''}</p>`; }).join('')}${chegar(p.id, 'ambulancia') ? '' : `<p>${e(diz(...SEM_AMBULANCIA))}</p>`}</li>`;
  return ({ topo, x, fala, liga }) => `${topo}\n<main id="tela" class="op-pagina">${PUBLICACAO.site ? `<section class="op-bloco ch-site"><h2>${e(x.site)}</h2><p class="ch-nosso"><a href="${e(PUBLICACAO.site)}"><code dir="ltr">${e(PUBLICACAO.site)}</code></a></p></section>` : ''}<div class="op-abre"><h1>${e(x.h)}</h1><p>${e(x.p)}</p></div><div class="op-bloco ch-caixa"><p class="op-aviso atencao"${qual === sigla ? '' : ' lang="en" dir="ltr"'}>${e(FRASES[espera] ?? espera)}</p><ul class="ch-contatos">${[...PAISES].sort((a, b) => nomeDoPais(a.id, sigla).localeCompare(nomeDoPais(b.id, sigla), sigla)).map(linha).join('')}</ul></div>${oCorreio(mais, fala(mais), aImprensa(PORTAS[sigla], liga, l, ''))}</main>`;
};
/** The two press pages. The kit is whatever exists in imprensa/kit/: a file that does not exist does not show. In a language that does not have the page yet, the body is the English one, and the top says so in the language of the person */
const daImprensa = (id, l) => ({ topo, liga, raiz, x, fala }) => `${topo}\n<main id="tela" class="op-pagina"${fala(x)}>${(id === 'imprensa' ? imprensa : entrevista)(x, { liga, arquivo: f => `${raiz}imprensa/kit/${f}`, tamanho: f => { const onde = path.join(casa, 'imprensa/kit', f); return existsSync(onde) ? statSync(onde).size : null; }, publicacao: { ...PUBLICACAO, videos: Boolean(VIDEOS) }, noProjeto, correio: CORREIO, outra: x.lang === l.lang ? '' : `<p class="op-nota" lang="${l.lang}" dir="${l.dir}">${e(nomeDaImprensa(PORTAS[l.sigla]) ?? '')}</p>` })}</main>`;
/** press/: what a journalist types. It leads to the press page in English, with no program */
const press = async () => { const x = (await import('../imprensa/textos.en.js')).default, en = IDIOMAS.find(l => l.sigla === 'en'), vai = '../imprensa/?l=en'; return `<!doctype html>\n<html lang="en" dir="ltr">\n<head>\n<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'none'; form-action 'none'; base-uri 'none'">\n<meta http-equiv="refresh" content="0; url=${vai}">\n<title>${e(x.titulo)} · OpenPOL</title>\n<meta name="description" content="${e(x.descricao)}"><meta property="og:type" content="website"><meta property="og:title" content="${e(x.titulo)} · OpenPOL"><meta property="og:description" content="${e(x.descricao)}">${capa(en, 'imprensa/', previa('imprensa'), 'jpg')}\n<link rel="icon" href="../design/icone.svg" type="image/svg+xml"><link rel="stylesheet" href="../design/openpol.css">\n</head>\n<body><main class="op-pagina"><p><a href="${vai}">OpenPOL: ${e(x.titulo)}</a></p></main></body>\n</html>\n`; };
/** The videos: everything already written. The sentences that do not exist in this language yet come out in English */
const comVideos = async l => { const lista = (await import('../videos/lista.js')).default; return ({ topo, x, fala }) => `${topo}\n<main id="tela" class="op-pagina" data-textos="${x.lang.slice(0, 2)}"${fala(x)}>${videos(x, { l, linguas: LINGUAS, lista, paginas: VIDEOS, arquivos: LANCAMENTO, endereco: PUBLICACAO.site || PUBLICACAO.casa, formulario: noProjeto('/issues/new?template=5-mostre-seu-video.yml'), particular: noProjeto('/security/advisories/new') })}</main>`; };
const nossaIa = (t, l, sete) => ({ topo, liga, x }) => `${topo}\n<main id="tela" class="op-pagina ch-miolo ch-ia"><div class="op-abre"><h1>${e(x.titulo)}</h1><p>${e(t.inicio.como.para)}</p></div>${partesDaIa(t, l, sete, liga).join('\n')}</main>`;
const simples = (classe, dentro) => ({ topo, liga }) => `${topo}\n<main id="tela" class="op-pagina${classe ? ` ${classe}` : ''}">${dentro ? dentro(liga) : ''}</main>`;

const horas = (H, fala) => { const D = H.doar, linha = h => `<tr role="row"><th role="rowheader" scope="row">${e(D.dolares(h * VOTO.hora))}</th><td role="cell" data-rotulo="${e(D.colunas[1])}">${e(D.horas(h))}</td><td role="cell" data-rotulo="${e(D.colunas[2])}">${e(h < VOTO.entrar ? D.horas(VOTO.entrar - h) : D.nada)}</td></tr>`;
  return `<section class="op-bloco" id="horas" tabindex="-1"${fala}><h2>${e(D.h)}</h2><p>${e(H.frase(VOTO.entrar, VOTO.hora))}</p><p class="op-suave">${e(H.razao)}</p>${VOTO.primeiraSoTrabalho ? `<p class="op-aviso">${e(H.primeira(VOTO.entrar))}</p>` : ''}<div id="regua"></div>
<table class="op-tabela empilha" role="table"><caption class="so-leitor">${e(D.h)}</caption><thead role="rowgroup"><tr role="row">${D.colunas.map(c => `<th role="columnheader" scope="col">${e(c)}</th>`).join('')}</tr></thead><tbody role="rowgroup">${[1, 2, 6, VOTO.entrar].map(linha).join('')}</tbody></table>
<ul class="ch-faz">${D.lista.map(f => `<li>${e(f(VOTO.continuar))}</li>`).join('')}</ul>
<details class="ch-redes"><summary>${e(H.conta.abrir)}</summary>${H.conta.p.map(p => `<p>${e(p)}</p>`).join('')}<p class="op-nota">${H.conta.fontes.map(([n, u]) => `<a href="${e(u)}" target="_blank" rel="noreferrer noopener">${e(n)}</a>`).join(', ')}</p></details></section>`; };
const doar = (t, jeitos, membro, H) => ({ topo, x, fala }) => {
  const c = PUBLICACAO.cofre, d = x.dinheiro, J = t.mais.doacao, o = t.recursos.outraMoeda, fj = fala(jeitos), fs = fala(membro), fm = fala(t.mais), fr = fala(t.recursos), nossa = `<code>${e(c?.endereco)}</code>`, suave = p => `<p class="op-suave">${e(p)}</p>`;
  const opcoes = [['bitcoin', 'guardado', J.bitcoin, `${suave(J.bitcoin[1])}<p class="ch-endereco">${nossa}</p><div class="op-botoes" data-copiar></div>`],
    PUBLICACAO.outraMoeda && ['outra-moeda', 'teia', J.outras, `<div class="ch-outra"${fr}><p><b>NOWPayments</b></p>${suave(o.minimo)}${suave(o.onde)}<div class="op-botoes" data-quadro></div></div><noscript><p${fj}>${e(jeitos.semPrograma)}</p></noscript>`],
    ['cartao', 'documento', J.cartao, `<p${fj}>${e(jeitos.verdade)}</p><ol>${J.cartao[1].map((p, i, todos) => `<li>${e(p)}${i === todos.length - 1 ? `<p class="ch-endereco">${nossa}</p><div class="op-botoes" data-copiar></div>` : ''}</li>`).join('')}</ol><p class="op-aviso atencao">${e(J.cartao[2])}</p><p class="op-nota">${J.fontes.map(([n, u]) => `<a href="${e(u)}" target="_blank" rel="noreferrer noopener">${e(n)}<span class="so-leitor"> (${e(t.comum.nova)})</span></a>`).join(', ')}</p>`]];
  const nome = { bitcoin: 0, 'outra-moeda': 1, cartao: 2 }, tres = opcoes.filter(Boolean);
  return `${topo}
<main id="tela" class="op-pagina"><div class="op-abre"><h1>${e(x.h)}</h1><p>${e(x.p)}</p></div>
<div class="op-blocos"><section class="op-bloco" id="dinheiro" tabindex="-1"><h2>${e(c ? d.aberto : d.h)}</h2>${c ? `<p class="ch-endereco"><b>${e(c.nome)}</b>${nossa}<small${fm}>${e(t.mais.golpeAberto)}</small></p>
<p${fala(H)}><b>${e(H.nunca)}</b></p>
<p class="op-aviso"${fm}><b>${e(t.mais.moeda[0])}</b> ${e(t.mais.moeda[1])}</p>
<h3 id="como"${fj}>${e(jeitos.h)}</h3><nav class="ch-opcoes" aria-labelledby="como">${tres.map(([id, i, [frase]]) => `<a href="#${id}"><span data-i="${i}"></span><b${fj}>${e(jeitos.opcoes[nome[id]])}</b>${id === 'outra-moeda' ? `<span${fj}>${e(jeitos.outra)}</span>` : `<span${fm}>${e(frase)}</span>`}</a>`).join('')}</nav>
${tres.map(([id, , [frase], dentro]) => `<section class="op-bloco ch-jeitos" id="${id}" tabindex="-1" style="--l:12" aria-labelledby="t-${id}"${fm}><h4 id="t-${id}">${e(frase)}</h4>${dentro}</section>`).join('\n')}
<details class="ch-redes" id="membro"${fs}><summary>${e(membro.h)}</summary><p class="op-suave"${fala(H)}>${e(H.preco)}</p><p class="op-aviso atencao">${e(membro.aviso)}</p><p>${e(membro.porque)}</p>
<ol class="ch-membro">${membro.passos.map((p, i) => `<li>${e(p)}<div data-membro="${i}"></div></li>`).join('')}</ol><noscript><p>${e(membro.semPrograma)}</p></noscript>
${[membro.taxa, membro.direto, membro.voto].map(suave).join('')}</details>
<div class="ch-empresa"${fs}><h3>${e(membro.empresa[0])}</h3><p>${e(membro.empresa[1])}</p></div>
<p class="op-suave">${e(d.abertoP)}</p>` : `<p${fala(H)}><b>${e(H.breve)}</b></p><p class="op-suave">${e(d.p)}</p><p class="op-aviso">${e(t.comum.golpe)}</p><p class="op-aviso"${fm}><b>${e(t.mais.moeda[0])}</b> ${e(t.mais.moeda[1])}</p>`}</section>${c ? horas(H, fala(H)) : ''}</div>${oCorreio(t.mais, fm)}</main>`;
};

async function filme(t, l, mais, recursos) {
  const { raiz, base } = caminhos(FILME, l.pasta), x = t.caso, programa = `${FILME}roteiro.js`, adiante = (await modulos(programa, `${FILME}textos.${l.sigla}.js`, 'chamado/multidao.js')).filter(f => f !== programa);
  return `<!doctype html>
<!-- Page made by chamado/gerar.mjs from ${FILME}textos.${l.sigla}.js. Change it there, not here. -->
<html lang="${l.lang}" dir="${l.dir}"${marca('filme')}>
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${conta('filme') ? SO_CONTA : '<!-- The browser itself stops this page from sending anything. The only doors out are the player of the clip and the frame for other currencies. Neither exists before the viewer touches it. -->'}
<meta http-equiv="Content-Security-Policy" content="${abreConta('filme', seguro())}${abrem(MOEDAS, TOCADOR)}">
${escolher(l, raiz, FILME)}
<title>${e(t.titulo)}</title>
<meta name="description" content="${e(t.descricao)}"><meta property="og:type" content="website"><meta property="og:title" content="${e(t.titulo)}"><meta property="og:description" content="${e(t.descricao)}">${capa(l, FILME, `${FILME}capa`, 'jpg')}
<link rel="icon" href="${raiz}design/icone.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${raiz}design/icone-180.png"><link rel="stylesheet" href="${raiz}${FILME}estilo.css"><link rel="stylesheet" href="${raiz}chamado/volta.css">${contribui(raiz).folha}${escrita(l, raiz)}
${adiante.map(f => `<link rel="modulepreload" href="${raiz}${f}">`).join('')}
</head>
<body data-cena="entrada">
<canvas id="mundo" aria-hidden="true"></canvas>
<canvas id="gente" aria-hidden="true"></canvas>
<a class="ch-inicio-filme" href="${base}#inicio" aria-label="${e(t.sairDoFilme)}"><img src="${raiz}design/icone.svg" alt="" width="32" height="32">${INICIO[l.sigla] ?? ''}</a>
<main>
  <section class="cena" id="entrada"><h1>OpenPOL</h1><div class="lema"><button type="button" id="tocar" aria-label="${e(t.clipe.tocar)}"><svg viewBox="0 0 64 72" aria-hidden="true"><path class="eco" d="M32 4 59 19.6v32.8L32 68 5 52.4V19.6Z"/><path class="borda" d="M32 4 59 19.6v32.8L32 68 5 52.4V19.6Z"/><path class="toca" d="M26.5 25.5v21L44.5 36Z"/></svg></button><p lang="en">People Have The Power</p></div><p id="credito">${e(t.clipe.credito)}</p><div class="portas"><button type="button" class="cheio" id="entrar">${e(t.entrar)}</button><a class="principal" href="${base}#inicio">${e(t.ver)}</a></div><p id="depois">${e(t.depois)}</p></section>
  <section class="cena" id="caso" aria-label="${e(x.rotulo)}">
    <header><h2>${e(x.h)} <span id="numero">0001</span></h2><span id="estado" role="status">${e(x.aberto)}</span></header>
    <p id="conta">${(x.dia.includes('{n}') ? x.dia : `${x.dia}{n}`).split('{n}').map(p => p.trim() && `<span>${e(p.trim())}</span>`).join('<strong id="dia">1</strong>')}</p>
    <p id="incansavel">${e(x.busca[0])} <strong id="buscas">${(1440).toLocaleString(`${l.lang}-u-nu-latn`)}</strong> ${e(x.busca[1])}</p>
    <ol id="passos" aria-live="polite"></ol>
  </section>
  <div class="cena" id="voz" aria-live="polite"></div>
  <section class="cena" id="escolha"><h2>${e(t.escolha.h)}</h2><div>${Object.entries(t.escolha.quem).map(([k, n]) => `<button type="button" data-quem="${k}">${e(n)}</button>`).join('')}</div><p>${e(t.escolha.p)}</p></section>
  <section class="cena" id="pacto"><h2>${e(t.pacto.h)}</h2><button type="button" class="cheio" id="assinar">${e(t.pacto.botao)}</button></section>
  <section class="cena" id="fim"><h2>OpenPOL</h2><p class="poder" lang="en">People Have The Power</p><a id="construir" href="${base}#inicio">${e(t.fim.construir)}</a><div class="outras"><button type="button" id="levar" data-texto="${e(mais.levar.mensagens.filme)}" data-link="${PUBLICACAO.site ? e(PUBLICACAO.site + l.pasta + FILME) : ''}" data-copiado="${e(mais.levar.copiado)}">${e(mais.levar.mandar)}</button><button type="button" id="de-novo">${e(t.fim.deNovo)}</button></div><p id="cancao">${e(t.fim.cancao)} <a href="${NO_YOUTUBE}" target="_blank" rel="noreferrer noopener">${e(t.fim.ouvir)}<span class="so-leitor"> (${e(t.nova)})</span></a></p></section>
</main>
<aside id="telao" aria-label="${e(t.clipe.titulo)}" hidden><p><span>${e(t.clipe.fonte)}</span><button type="button" id="fechar-clipe">${e(t.clipe.fechar)}</button></p></aside>
<footer><span>${e(t.aviso)}</span><div><button type="button" id="pular">${e(t.pular)}</button>${linguas(l, raiz, FILME, t.idioma)}<a class="sos" href="${base}porta/#sos" aria-label="${e(recursos.sos)}">SOS</a><a class="sair" href="${base}#inicio" aria-label="${e(t.sairDoFilme)}"><span class="largo">${e(t.principal)}</span><span class="curto">${e(t.sair)}</span></a></div></footer>
<div id="plano-b">${e(t.semMundo)}</div>
<script type="module" src="${raiz}${programa}"></script><script type="module" src="${raiz}chamado/abriu.js"></script>${contador('filme', raiz)}
${contribui(raiz).programa}</body>
</html>
`;
}

function lista(t, frentes, voto) {
  const x = t.tarefas, limpo = s => s.replace(/\u00ad/g, ''), linha = c => `| ${c.join(' | ')} |`, liga = q => { const u = pegarTarefa(q.id, limpo(q.titulo)); return `\`${q.id}\` ${u ? `[${q.titulo}](${u})` : q.titulo}`; }, ideia = noProjeto('/issues/new?template=3-uma-ideia.yml'), C = COLUNA[t.sigla] ?? COLUNA.en, colunas = [x.colunas[0], C.onde, ...x.colunas.slice(1), voto.coluna], fica = id => { const f = ONDE[id]; return !f ? C.ficha : f.includes('{}') ? `\`${f.replace('{}', `<${C.lingua}>`)}\`` : `[\`${f}\`](${f})`; };
  return `<!-- ${x.feito} -->\n# ${x.h}\n\n${x.p(todas(frentes).length)}\n\n${voto.p(VOTO.entrar, VOTO.mesma)}\n\n${ideia ? `[${x.novo}](${ideia})` : x.novo}\n${GRUPOS.flatMap(g => g.frentes.map((id, k) => [frentes.find(f => f.id === id), k])).map(([f, k]) => `\n${k ? '###' : '##'} ${limpo(f.nome)}\n\n${f.faz}\n\n**${x.falta}:** ${f.falta}\n\n${[linha(colunas), linha(colunas.map(() => '---')), ...todas([f]).map(q => linha([liga(q), fica(q.id), t.comum.tamanhos[q.tamanho], q.pronto, q.horas === 0 ? voto.rapidaCurto : q.horas === .5 ? '½' : q.horas ?? voto.combinarCurto]))].join('\n')}\n`).join('')}`;
}
const INICIO = Object.fromEntries(Object.entries(DIZ).map(([l, d]) => [l, d.inicio])), SEPARADAS = ['porta', 'ponte', 'conversar'];
const aoInicio = (s, l, base) => s.replace(/<(span|a) class="op-marca"[^>]*>(OpenPOL(?: <span[^>]*>[^<]*<\/span>)?)<\/\1>/, (_, q, dentro) => `<a class="op-marca" href="${base}">${dentro}</a>${INICIO[l.sigla] ? `<a class="op-botao ch-volta" href="${base}">${INICIO[l.sigla]}</a>` : ''}`);
async function sala(nome, l) {
  const s = (await fs.readFile(path.join(casa, nome, 'index.html'), 'utf8')).replace(/\r/g, ''), entradas = [...s.matchAll(/<script type="module" src="([^"]+)"/g)].map(x => path.posix.join(nome, x[1])), pede = (await modulos(...entradas)).filter(f => !entradas.includes(f));
  const fala = falaDaSala(l, pede), { raiz } = caminhos(`${nome}/`, l.pasta), m = mapa(fala, raiz), troca = vira(fala), { FRASES } = await import(`../${troca.get('idiomas/frases.pt.js') ?? 'idiomas/frases.pt.js'}`), adiante = pede.map(f => troca.get(f) ?? f);
  // The Station learns about the conversation only from this notice written here: it must request nothing itself
  const c = CONVERSA && nome === 'porta' ? await frasesDe('conversar/textos', l.sigla) : null, volta = fala === l ? '' : `<p class="op-exemplo" lang="${l.lang}" dir="${l.dir}">${e((await import(`./textos.${l.sigla}.js`)).default.comum.salas.match(/^.+?[.。।۔]/)[0])}</p>`, chama = c ? ` data-conversa="${e(c.convite.botao)}" data-conversa-frase="${e(c.convite.frase)}" data-conversa-lingua="${c.lang}"` : '';
  const leva = nome === 'conversar' || (nome === 'porta' && CONVERSA) ? CONVERSA : comNeocop(nome, fala) ? NEOCOP : ''; // the only address this room talks to
  const pronta = (leva ? s.replace(/<!--[^>]*connect-src (?:e|and) form-action[^>]*(?:fechados|closed)[^>]*-->/, comNeocop(nome, fala) ? COM_NEOCOP : '<!-- The browser only lets this page talk to our own server: our AI, when the person sends or speaks, and which country the visit comes from, when the device cannot tell. It is in atendente/. -->') : s).replace(/<body[^>]*>/, b => b + volta).replace(/<html lang="[^"]*"/, `<html lang="${fala.lang}" dir="${fala.dir}"${fala.conferida ? '' : ' data-conferida="nao"'}${chama}`).replace(/\b(href|src)="(?!data:|#|https?:)([^"]+[^/"])"/g, (_, a, h) => `${a}="${raiz}${path.posix.join(nome, h)}"`)
    .replace(/(>|content="|aria-label=")([^<>"]*\p{L}[^<>"]*)(?=<|")/gu, (tudo, antes, texto) => Object.hasOwn(FRASES, texto.trim()) ? antes + e(FRASES[texto.trim()]) : tudo)
    .replace("script-src 'self'", `script-src 'self'${m.selo}`).replace("connect-src 'none'", `${leva ? `connect-src ${new URL(leva).origin}` : "connect-src 'none'"}${abrem(temBroto(nome) && MOEDAS, comNeocop(nome, fala) && TOCADOR)}`).replace('img-src data:', comNeocop(nome, fala) ? "img-src 'self' data:" : 'img-src data:').replace(/\n<link /, () => `\n${escolher(l, raiz, `${nome}/`)}${m.html}\n<link `)
    .replace('</body>', () => `${temBroto(nome) ? contribui(raiz).programa : ''}${comNeocop(nome, fala) ? oNeocop(raiz).programa : ''}</body>`).replace('</head>', () => `${temBroto(nome) ? contribui(raiz).folha : ''}${comNeocop(nome, fala) ? oNeocop(raiz).folha : ''}${SEPARADAS.includes(nome) ? `<link rel="stylesheet" href="${raiz}chamado/volta.css">` : ''}${escrita(fala, raiz)}${adiante.map(f => `<link rel="modulepreload" href="${raiz}${f}">`).join('')}\n</head>`); // all at once: without this, the browser finds the files in four or five rounds
  return SEPARADAS.includes(nome) ? aoInicio(pronta, l, '../#inicio') : pronta;
}
export async function paginas(so) {
  const feitas = {};
  for (const l of LINGUAS.filter(l => !so || so.includes(l.sigla))) {
    const { sigla, pasta } = l; for (const s of SALAS) feitas[`${pasta}${s}/index.html`] = await sala(s, l);
    const [t0, { PUBLICOS: publicos, TELA }, { FRENTES: frentes }] = await Promise.all([`textos.${sigla}.js`, `publicos.${sigla}.js`, `frentes.${sigla}.js`].map(f => import(`./${f}`).then(m => m.default ?? m)));
    const sete = (await import(`../forja/nascer.${sigla}.js`)).default, mais = await frasesDe('chamado/mais', sigla), recursos = await frasesDe('chamado/recursos', sigla), jeitos = await frasesDe('chamado/jeitos', sigla), membro = await frasesDe('chamado/membro', sigla), H = await frasesDe('chamado/horas', sigla), tudo = await frasesDe('chamado/tudo', sigla), E = OUVIDO ? await frasesDe('chamado/escuta', sigla) : null, t = { tudo, recursos, manifesto: MANIFESTO ? await frasesDe('chamado/manifesto', sigla) : null, ...t0, sigla, para: TELA, mais, anonimos: { ...mais.anonimos, lang: mais.lang }, contatos: mais.contatos, ia: { titulo: PORTAS[sigla]?.ia ?? t0.inicio.como.h, descricao: t0.inicio.como.p }, perguntas: escutaNasPerguntas(await frasesDe('porta/perguntas', sigla), E), oficial: await frasesDe('porta/oficial', sigla), cargos: await frasesDe('chamado/cargos', sigla), privacidade: escutaNaPrivacidade(await frasesDe('chamado/privacidade', sigla), E), alma: await frasesDe('chamado/alma', sigla), imprensa: await frasesDe('imprensa/textos', sigla), 'imprensa/entrevista': await frasesDe('imprensa/entrevista', sigla), videos: VIDEOS && (await import(`../videos/textos/${tem(`videos/textos/${sigla}.js`) ? sigla : 'en'}.js`)).default }; for (const [p, id] of Object.entries(PAGINAS)) feitas[`${pasta}${p}index.html`] = await moldura({ t, l, id, pasta: p, miolo: id === 'inicio' ? inicio(t, l, publicos, frentes, sete, H) : SO_TEXTO[id] ? texto(id, id === 'cargos' ? tudo : id === 'perguntas' && { mais: !PUBLICACAO.cofre ? { doador: { p: H.breve, lang: H.lang } } : VOTO.primeiraSoTrabalho ? { doador: { p: H.primeira(VOTO.entrar), lang: H.lang } } : {}, manda: ['cargos/', t.cargos.ver, t.cargos.lang], depois: { portas: { id: 'primeiros', ...t.cargos.comeco.pergunta, liga: ['cargos/#comeco', t.cargos.ver], lang: t.cargos.lang }, doador: { id: 'recebe', q: t.cargos.pagamento.h, r: t.cargos.pagamento.p, liga: ['cargos/#pagamento', t.cargos.ver], lang: t.cargos.lang } } }) : id === 'doar' ? doar(t, jeitos, membro, H) : id === 'contatos' ? await comTelefones(publicos, l, mais) : id === 'videos' ? await comVideos(l) : id === 'ia' ? nossaIa(t, l, sete) : id.startsWith('imprensa') ? daImprensa(id, l) : simples(id === 'para' ? 'ch-para' : '', id === 'casa' && PORTAS[sigla] && (liga => osSeis(PORTAS[sigla], sigla, frentes, t.casa.h, id => `#${id}`, liga))), classe: id === 'inicio' ? 'ch-inicio' : '' });
    feitas[`${pasta}${FILME}index.html`] = await filme((await import(`../${FILME}textos.${sigla}.js`)).default, l, mais, recursos); if (t.tarefas.arquivo) feitas[t.tarefas.arquivo] = lista(t, frentes, H.tarefa); if (sigla === 'en') feitas['press/index.html'] = await press();
  }
  return feitas;
}
if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const completo = process.argv[2] === '--completo', destino = completo ? path.resolve(process.argv[3] ?? 'publicar') : path.join(casa, 'site'), feitas = await paginas();
  if (!completo) await fs.rm(destino, { recursive: true, force: true }); else if (existsSync(destino) && (await fs.readdir(destino)).length) { console.error(`A pasta ${destino} não está vazia.`); process.exit(1); }
  // The published site takes what the browser uses. Tests, tools and documents stay in the project.
  if (completo) for (const p of pastas) await fs.cp(path.join(casa, p), path.join(destino, p), { recursive: true, filter: f => !/\.(test\.js|md|mjs|mp3)$|[\\/]design[\\/](telas|identidade)/.test(f) });
  // Two pieces live in folders that do not go whole: the symbol, and the sentences and rules of the conversation that the Delegacia and NeoCOP read
  if (completo) for (const f of ['design/identidade/simbolo.js', ...(await fs.readdir(path.join(casa, 'conversar'))).filter(f => /^(regras|textos\.\w\w)\.js$/.test(f)).map(f => `conversar/${f}`)]) await fs.cp(path.join(casa, f), path.join(destino, f));
  for (const [onde, texto] of Object.entries(feitas)) { const f = path.join(onde.endsWith('.md') ? casa : destino, onde); await fs.mkdir(path.dirname(f), { recursive: true }); await fs.writeFile(f, texto); }
  // NeoCOP's recorded lines: in the project, the sound you can listen to; on the site, the same sound inside a program of the house, because the pages may not ask for any file
  const neo = path.join(casa, 'voz/neo'), falas = (await import('./falas.pt.js')).default; if (existsSync(neo)) for (const f of (await fs.readdir(neo)).filter(f => /^\w+\.\w\w\.mp3$/.test(f) && Object.hasOwn(falas, f.split('.')[0]))) { await fs.mkdir(path.join(destino, 'voz/neo'), { recursive: true }); await fs.writeFile(path.join(destino, 'voz/neo', f.replace('.mp3', '.js')), `export default '${await fs.readFile(path.join(neo, f), 'base64')}';\n`); }
  if (completo) await fs.writeFile(path.join(destino, '.nojekyll'), ''); else await (await import('../atendente/saber.mjs')).refazer(feitas); // what NeoCOP knows about the site changes along with the site
  console.log(`${Object.keys(feitas).length} páginas em ${LINGUAS.length} línguas (${LINGUAS.map(l => l.sigla).join(', ')}), em ${path.relative(casa, destino) || '.'}`);
}
