// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The core of Cases of Today: the list and the file of each case. chamado/gerar.mjs adds the frame, the menu and the footer.
// Everything is already written: whoever has no JavaScript reads it just the same.
import { TRANCAS, conta, desenho, fechado } from './trancas.js';
const e = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** The address of each case is its number, the same in every language */
export const enderecoDe = caso => `casos/${caso.id}/`;
const estilo = q => q.length > 7 ? { dateStyle: 'long' } : { month: 'long', year: 'numeric' }, dia = q => new Date(`${q.length > 7 ? q : `${q}-01`}T12:00Z`), escreve = (q, lang) => new Intl.DateTimeFormat(`${lang}-u-nu-latn`, { ...estilo(q), timeZone: 'UTC' }), mes = (q, lang) => escreve(q, lang).format(dia(q));
/** From one day or month to another, the way each language writes it */
const quando = ([de, ate], lang) => ate ? escreve(de, lang).formatRange(dia(de), dia(ate)) : mes(de, lang);
/** attributed: the authorship comes from the researchers, and the company has not confirmed it. The page says so next to the name */
const quem = (x, c) => c.attributed ? x.ficha.apontada(c.makers.join(', ')) : c.makers.join(', ');
const estado = (x, s) => `<span class="cs-estado" data-tranca="${s}">${e(x.estados[s])}</span>`, selo = (x, c) => `<span class="cs-selo"${fechado(c) ? ' data-fechado' : ''}>${e(fechado(c) ? x.fechado : x.aberto)}</span>`;

/** The list. dados: casos.json. fichas: the text of each one, in the page's language */
export function lista(x, { liga, dados, fichas, noProjeto, arquivo, amanha, agentes, outra = '' }) {
  const n = conta(dados.cases), daCasa = dados.cases.filter(c => c.makers.includes('Anthropic')).length, corrigir = noProjeto('/tree/main/casos'), [abertos, resto] = x.conta(n.abertos, n.casos), E = x.entregue;
  return `<article class="cs">${outra}
<div class="cs-capa" data-desenho="lista"><canvas aria-hidden="true"></canvas><div class="cs-alto"><div><h1>${e(x.h)}</h1><p class="cs-lide">${e(x.lide)}</p>${x.p.map(p => `<p>${e(p)}</p>`).join('')}<div class="op-botoes"><a class="op-botao cheio" href="#fichas">${e(x.botoes.casos)}</a><a class="op-botao" href="${liga('entregue/')}">${e(x.botoes.entregue)}</a></div></div>
<div class="op-bloco cs-conta"><p><b>${n.abertos}</b> <span>${e(abertos)}</span></p><p class="op-suave">${e(resto)}</p><div class="cs-muro" aria-hidden="true" style="--n:${n.casos}">${TRANCAS.map(t => dados.cases.map(c => desenho(c.locks[t].state)).join('')).join('')}</div><p class="op-nota">${e(x.trancas(n.fechadas, n.trancas))}</p></div></div></div>
<section class="cs-tres" id="trancas"><div><h2>${e(x.tres.h)}</h2><p>${e(x.tres.p)}</p></div><ol>${TRANCAS.map(t => `<li class="op-bloco">${desenho('closed')}<h3>${e(x.tres.lista[t][0])}</h3><p>${e(x.tres.lista[t][1])}</p></li>`).join('')}</ol></section>
<section id="fichas" tabindex="-1"><h2>${e(x.lista)}</h2><ul class="cs-fichas">${dados.cases.map(c => { const f = fichas[c.id]; return `<li class="op-bloco cs-ficha"><p class="cs-num"><span>${e(x.caso)} ${c.id}</span>${selo(x, c)}</p><h3><a href="${liga(enderecoDe(c))}">${e(f.name)}</a></h3><p class="cs-gancho">${e(f.hook)}</p><p class="op-nota">${e(quem(x, c))} · ${e(mes(c.when[0].slice(0, 7), x.lang))}</p><ul class="cs-tres-mini">${TRANCAS.map(t => `<li>${desenho(c.locks[t].state)}<span>${e(x.tres.lista[t][0])}<span class="so-leitor">:</span> ${estado(x, c.locks[t].state)}</span></li>`).join('')}</ul></li>`; }).join('')}</ul>${daCasa ? `<p class="cs-emprestada">${e(x.anthropic(daCasa))}</p>` : ''}</section>
${amanha ? `<section class="cs-faixa"><p class="cs-aviso">${e(amanha.aviso)}</p><h2><a href="${liga('amanha/')}">${e(amanha.titulo)}</a></h2><p class="cs-lide">${e(amanha.um.cenas[0].p)}</p><div class="op-botoes"><a class="op-botao" href="${liga('amanha/')}">${e(x.amanha)}</a></div></section>
` : ''}${agentes ? `<section class="cs-faixa"><p class="cs-aviso">${e(agentes.aviso)}</p><h2><a href="${liga('agentes/')}">${e(agentes.titulo)}</a></h2><p class="cs-lide">${e(agentes.descricao)}</p><div class="op-botoes"><a class="op-botao" href="${liga('agentes/')}">${e(agentes.nome)}</a></div></section>
` : ''}<section class="cs-faixa cs-chama"><h2>${e(E.h)}</h2><p>${e(E.p[0])}</p><div class="op-botoes"><a class="op-botao cheio" href="${liga('entregue/')}">${e(E.botao)}</a></div></section>
<section class="cs-dados" id="dados"><h2>${e(x.dados.h)}</h2><p>${e(x.dados.p)}</p><div class="op-botoes"><a class="op-botao" href="${e(arquivo)}" download>${e(x.dados.arquivo)}</a>${corrigir ? `<a class="op-botao" href="${e(corrigir)}">${e(x.dados.corrigir)}</a>` : ''}</div></section></article>`;
}

/** Other places that take reports from anyone. Checked on the page of each one on 2026-12-27. The name in the text becomes the link */
export const OUTROS = { 'AI Incident Database': 'https://incidentdatabase.ai/', 'AIAAIC': 'https://www.aiaaic.org/aiaaic-repository' };
const comLinks = (t, nova) => Object.entries(OUTROS).reduce((h, [nome, url]) => h.replace(nome, `<a href="${url}" target="_blank" rel="noreferrer noopener">${nome}<span class="so-leitor"> (${e(nova)})</span></a>`), e(t));

/** The door: what to bring, the rules and the form, which lives on GitHub */
export function entregue(x, { liga, noProjeto, outra = '' }) {
  const E = x.entregue, porta = noProjeto('/issues/new?template=6-entregue-uma-ia.yml'), itens = (h, l, tag) => `<div class="op-bloco"><h2>${e(h)}</h2><${tag}>${l.map(t => `<li>${e(t)}</li>`).join('')}</${tag}></div>`;
  return `<article class="cs cs-entregue">${outra}
<div class="cs-capa" data-porta="solta"><canvas aria-hidden="true"></canvas><div><h1>${e(E.h)}</h1><p class="cs-lide">${e(E.p[0])}</p>${porta ? `<div class="op-botoes"><a class="op-botao cheio" href="${e(porta)}">${e(E.botao)}</a></div>` : ''}<p class="cs-recado" role="status" data-diz="${e(E.cercada)}"></p></div></div>
${E.p.slice(1).map(p => `<p>${comLinks(p, x.nova)}</p>`).join('')}
<div class="cs-porta">${itens(...E.traga, 'ol')}${itens(...E.regras, 'ul')}</div>
${porta ? `<div class="op-botoes"><a class="op-botao cheio" href="${e(porta)}">${e(E.botao)}</a><a class="op-botao" href="${liga('casos/')}">${e(x.botoes.casos)}</a></div><p class="op-nota">${e(E.nota)}</p>` : `<p class="op-nota">${e(E.antes)}</p><div class="op-botoes"><a class="op-botao" href="${liga('casos/')}">${e(x.botoes.casos)}</a></div>`}</article>`;
}

/** One moment of the film. The time shown large is the one in the sentence itself */
export const momento = (cena, miolo) => `<div class="cs-momento" data-cena="${cena}"><div>${miolo}</div></div>`;
export const comHora = ({ hora, p }) => { const i = hora ? p.indexOf(hora) + hora.length : 0; if (!i) return e(p); const fim = i + (/^\p{P}/u.test(p.slice(i)) ? 1 : 0); return `<span class="cs-hora">${e(p.slice(0, fim))}</span>${e(p.slice(fim))}`; };
/** Cases of Tomorrow: a still film in which the person moves on (palco.js). Without it, the same moments come one below the other.
    The hour shown large is that of the sentence itself, and never repeats. The sources come only after the story */
export function amanha(x, { liga, outra = '' }) {
  const fonte = (nome, url) => `<a href="${e(url)}" target="_blank" rel="noreferrer noopener">${e(nome)}<span class="so-leitor"> (${e(x.nova)})</span></a>`, d = x.duvida;
  return `<article class="cs cs-amanha">${outra}
<section class="cs-filme" id="1" tabindex="-1"><div class="cs-palco"><canvas aria-hidden="true"></canvas>
${momento('capa', `<p class="cs-aviso">${e(x.aviso)}</p><h1>${e(x.h)}</h1><h2><span>${e(x.caso(1))}</span> ${e(x.um.nome)}</h2>`)}
${x.um.cenas.map(c => momento(c.cena, `<p>${comHora(c)}</p>`)).join('\n')}
${momento('duvida', `<h2 class="cs-dia">${e(d.dia)}</h2><p>${e(d.p[0])}</p><p class="op-nota">${fonte(...d.fonte)}</p>`)}
${momento('trocado', `<p>${e(d.p[1])}</p><p class="cs-pergunta">${e(d.pergunta)}</p>`)}
<div class="cs-passa"><button class="op-botao cs-avanca" type="button" hidden>${e(x.avancar)}</button><a class="cs-pula" href="#impedir" hidden>${e(x.pular)}</a></div></div></section>
<section class="cs-impedir" id="impedir" tabindex="-1"><h2>${e(x.impedir.h)}</h2><ol>${x.impedir.lista.map(t => `<li>${e(t)}</li>`).join('')}</ol><div class="op-botoes"><a class="op-botao cheio" href="${liga(x.impedir.botao[0])}">${e(x.impedir.botao[1])}</a><a class="op-botao" href="${liga(x.abertos[0])}">${e(x.abertos[1])}</a></div></section>
<section class="cs-visto"><h2>${e(x.visto.h)}</h2>${x.visto.lista.map(([q, p, n, u]) => `<div><h3>${e(q)}</h3><p>${e(p)}</p><p class="op-nota">${fonte(n, u)}</p></div>`).join('')}</section>
<section class="cs-proximos"><h2>${e(x.proximos.h)}</h2><ol>${x.proximos.lista.map(([h, p], i) => `<li class="op-bloco"><p class="cs-num">${e(x.caso(i + 2))}</p><h3>${e(h)}</h3><p>${e(p)}</p></li>`).join('')}</ol></section></article>`;
}

/** The file of a case, at its own address */
export function ficha(x, caso, { liga, dados, fichas, noProjeto, outra = '' }) {
  const f = fichas[caso.id], F = x.ficha, i = dados.cases.indexOf(caso), prox = dados.cases[(i + 1) % dados.cases.length], corrigir = noProjeto('/issues/new?template=2-algo-esta-errado.yml');
  const nota = l => l.map(k => `<a class="cs-ref" href="#fonte-${k + 1}">${e(caso.sources[k].name)}</a>`).join(' ');
  return `<article class="cs cs-uma">${outra}
<div class="cs-capa" data-desenho="${caso.id}"><canvas aria-hidden="true"></canvas><div><p class="cs-num"><a href="${liga('casos/')}">${e(x.titulo)}</a><span>${e(x.caso)} ${caso.id}</span>${selo(x, caso)}</p><h1>${e(f.name)}</h1><p class="cs-lide">${e(f.hook)}</p></div></div>
<div class="cs-corpo"><div>${f.clock ? `<p class="cs-relogio"><b>${e(f.clock[0])}</b> <span>${e(f.clock[1])}</span></p>` : ''}<dl class="cs-dados-ficha">${[[F.quem, quem(x, caso)], [caso.whenIs === 'disclosed' ? F.contado : F.quando, quando(caso.when, x.lang)], [F.onde, F.comecou[caso.began]]].map(([t, d]) => `<div><dt>${e(t)}</dt><dd>${e(d)}</dd></div>`).join('')}</dl></div>
<section><h2>${e(F.aconteceu)}</h2>${f.story.map(p => `<p>${e(p)}</p>`).join('')}${caso.id === '012' ? `<p><a class="op-botao" href="${liga('carceragem/laboratorio/')}">${e(F.laboratorio)}</a></p>` : ''}</section></div>
<section class="cs-trancas"><h2>${e(F.trancas)}</h2><ol>${TRANCAS.map(t => { const k = caso.locks[t]; return `<li class="op-bloco" data-tranca="${k.state}">${desenho(k.state)}<h3>${e(x.tres.lista[t][0])}</h3>${estado(x, k.state)}<p>${e(f.locks[t])}</p><p class="cs-refs">${nota(k.sources)}</p></li>`; }).join('')}</ol></section>
${f.disputed ? `<section class="cs-discute"><h2>${e(F.discute)}</h2><p>${e(f.disputed)}</p></section>` : ''}
<section class="cs-fontes"><h2>${e(F.fontes)}</h2><ol>${caso.sources.map((s, k) => `<li id="fonte-${k + 1}"><a href="${e(s.url)}" target="_blank" rel="noreferrer noopener">${e(s.name)}<span class="so-leitor"> (${e(x.nova)})</span></a> <small>${e(x.lados[s.side])}</small></li>`).join('')}</ol><p class="op-nota">${e(F.conferido(mes(caso.checked, x.lang)))}</p></section>
<div class="op-botoes"><a class="op-botao cheio" href="${liga(enderecoDe(prox))}">${e(F.proximo)}: ${e(fichas[prox.id].name)}</a><a class="op-botao" href="${liga('casos/')}">${e(F.volta)}</a><a class="op-botao" href="${liga('entregue/')}">${e(x.botoes.entregue)}</a>${corrigir ? `<a class="op-botao texto" href="${e(corrigir)}">${e(F.corrigir)}</a>` : ''}</div></article>`;
}
