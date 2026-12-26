// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Body of two text-only pages (Questions and How to know it is the real OpenPOL); chamado/gerar.mjs adds the frame.
const e = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abre = t => `<div class="op-abre"><h1>${e(t.h)}</h1><p>${e(t.p)}</p></div>`, botao = (x, liga) => x ? `<div class="op-botoes"><a class="op-botao" href="${e(liga(x[0]))}">${e(x[1])}</a></div>` : '';
const lista = l => `<ul class="ch-faz">${l.map(x => `<li>${e(x)}</li>`).join('')}</ul>`, bloco = (id, x, dentro, largo = 6) => `<section class="op-bloco" id="${id}"${x.lang ? ` lang="${e(x.lang)}"` : ''} style="--l:${largo}"><h2>${e(x.h)}</h2>${dentro}</section>`;

/** `liga` turns 'doar/' into the right address from this page; `publicacao` is the PUBLICACAO object; `tambem` adds a link to a question, by id, in `mais` a sentence at the end of the answer, and in `depois` a whole question, which live in another file; `correio` is the e-mail of the house, which takes the place of {email}; `comIA` says that the AI of this site is on, and the answer that changes with it is the other one */
export const perguntas = (t, { liga, publicacao, tambem, comIA = false, correio = '' }) => `${abre(t)}
<div class="op-blocos">${t.itens.flatMap(x => [x, tambem?.depois?.[x.id]]).filter(Boolean).map(x => bloco(x.id, { h: x.q, lang: x.lang }, `<p>${e(comIA && x.comIA || publicacao.cofre && x.aberto || x.r).replace('{email}', () => `<a href="mailto:${e(correio)}" dir="ltr" style="overflow-wrap:anywhere">${e(correio)}</a>`)}</p>${tambem?.mais?.[x.id] ? `<p lang="${e(tambem.mais[x.id].lang)}" dir="auto">${e(tambem.mais[x.id].p)}</p>` : ''}${botao(x.liga, liga)}${tambem?.[x.id] ? `<div class="op-botoes"><a class="op-botao" lang="${e(tambem[x.id][2])}" href="${e(liga(tambem[x.id][0]))}">${e(tambem[x.id][1])}</a></div>` : ''}`)).join('\n')}</div>
${botao(t.fim, liga)}`;

/** Only accept a real address: a typo in publicacao.js must not become a link. */
const endereco = (nome, url, falta) => `<p><b>${e(nome)}</b><br>${/^https:\/\/\S+$/.test(url) ? `<a href="${e(url)}" style="overflow-wrap:anywhere">${e(url)}</a>` : e(falta)}</p>`;
export const oficial = (t, { liga, publicacao }) => { const a = t.endereco, r = t.redes, cofre = publicacao.cofre, redes = bloco('redes', r, r.lista.length ? `<p>${e(r.cheia)}</p>${r.lista.map(([n, u]) => endereco(n, u, '')).join('')}` : `<p>${e(r.p)}</p>`, cofre ? 4 : 6); return `${abre(t)}
<div class="op-blocos">${[
    bloco('endereco', a, `${endereco(a.site, publicacao.site, a.falta)}${endereco(a.codigo, publicacao.casa, a.falta)}<p class="op-nota">${e(a.nota)}</p>`, 12),
    bloco('nunca', t.nunca, lista(t.nunca.lista)), bloco('golpe', t.golpe, lista(t.golpe.lista) + botao(t.golpe.liga, liga)),
    bloco('casos', t.casos, `<p>${e(t.casos.p)}</p>`, cofre ? 4 : 6), bloco('aplicativo', t.aplicativo, `<p>${e(t.aplicativo.p)}</p>`, cofre ? 4 : 6), cofre ? redes : '', bloco('doacao', t.doar, `<p>${e(publicacao.cofre ? t.doar.aberto : t.doar.p)}</p>${publicacao.cofre ? `<p class="ch-endereco"><b>${e(publicacao.cofre.nome)}</b><code>${e(publicacao.cofre.endereco)}</code></p>` : ''}${botao(t.doar.liga, liga)}`, cofre ? 12 : 6),
    cofre ? '' : redes].filter(Boolean).join('\n')}</div>`; };
