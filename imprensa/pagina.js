// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The body of the two press pages: the main one and the interview. chamado/gerar.mjs adds the frame, the menu and the footer.
// Everything is already written: whoever has no JavaScript reads and downloads the same way. The program (chamado/imprensa.js) only turns on the copy buttons.
const e = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** The parts of the page, in the order of the index. The addresses are the same in every language */
export const PARTES = ['palavras', 'real', 'fatos', 'casa', 'historias', 'frases', 'dificeis', 'glossario', 'comunicado', 'kit'];
/** What the kit may bring, in imprensa/kit/. {l} is the language of the kit, which exists in Portuguese and in English: the other languages show the English one and say so. Only what exists in the folder shows */
export const linguaDoKit = lang => /^pt/.test(lang) ? 'pt' : 'en';
export const KIT = { tudo: 'openpol-kit-imprensa.zip', imagens: { simbolo: ['simbolo.svg', 'simbolo.png'], 'simbolo-escuro': ['simbolo-fundo-escuro.svg', 'simbolo-fundo-escuro.png'], neocop: ['neocop.png'], capa: ['capa-{l}.png'], ...Object.fromEntries(['inicio', 'casos', 'agentes', 'detento', 'escuta', 'delegacia', 'denuncia', 'neocop', 'contatos', 'plano'].map(t => [`tela-${t}`, [`tela-${t}-{l}.png`]])) }, textos: { comunicado: { pt: 'comunicado-pt.txt', en: 'press-release-en.txt' }, entrevista: { pt: 'entrevista-pt.txt', en: 'interview-en.txt' } } };

const copiar = (nome, alvo, mais = '') => `<button class="op-botao im-copiar" type="button" data-copia="${alvo}"${mais ? ` data-mais="${e(mais)}"` : ''} hidden>${e(nome)}</button>`;
const fala = x => ` data-copiado="${e(x.copiado)}" data-mao="${e(x.naMao)}"`;

/**
 * liga: 'doar/' becomes the right address from this page. arquivo: the same, for a file of the kit. tamanho: how many bytes it has, or null if it does not exist.
 * noProjeto: an address inside the code, or null before publication. outra: the name of the page in the language of the frame, when the body is in English
 */
export function imprensa(x, { liga, arquivo, tamanho, publicacao, noProjeto, correio, outra = '' }) {
  const sigla = linguaDoKit(x.lang), [abre, fecha] = x.aspas, kit = f => { const nome = f.replace('{l}', sigla), n = tamanho(nome); return n === null ? null : { nome, n }; };
  const peso = n => n < 1e6 ? `${Math.max(1, Math.round(n / 1e3))} KB` : `${(n / 1e6).toLocaleString(x.lang, { maximumFractionDigits: 1 })} MB`, tipo = f => f.split('.').at(-1).toUpperCase();
  const baixa = (k, nome) => `<a href="${e(arquivo(k.nome))}" download>${nome ? `${e(nome)} ` : ''}<small>${tipo(k.nome)}, ${peso(k.n)}</small></a>`;
  const tudo = kit(KIT.tudo), permissao = noProjeto(`/blob/main/LICENSES.md#${sigla === 'pt' ? 'para-a-imprensa' : 'for-the-press'}`), imagens = Object.entries(KIT.imagens).map(([id, fs]) => [id, fs.map(kit).filter(Boolean)]).filter(([, fs]) => fs.length), textos = Object.entries(KIT.textos).map(([id, f]) => [id, kit(f[sigla])]).filter(([, k]) => k), temKit = Boolean(tudo || imagens.length);
  const mini = k => { const m = `mini/${k.nome.replace(/\.\w+$/, '.webp')}`; return tamanho(m) !== null ? m : k.nome.endsWith('.svg') ? k.nome : null; };
  const pares = (l, classe) => `<dl class="${classe}">${l.map(([t, d]) => `<div><dt>${e(t)}</dt><dd>${e(d)}</dd></div>`).join('')}</dl>`;
  const c = x.comunicado, numeros = noProjeto('/blob/main/emergency-numbers/phones.md'), carta = `<a href="mailto:${correio}" dir="ltr">${correio}</a>`, link = u => `<a href="${e(u)}" dir="ltr">${e(u)}</a>`;
  const onde = [[c.onde.site, publicacao.site && link(publicacao.site)], [c.onde.codigo, publicacao.casa && link(publicacao.casa)], [c.onde.email, carta]].filter(([, u]) => u);
  const miolo = {
    palavras: () => x.palavras.lista.map(([h, p], i) => `<div class="im-trecho"><h3>${e(h)}</h3><p id="palavras-${i + 1}">${e(p)}</p>${copiar(x.copiar, `palavras-${i + 1}`)}</div>`).join(''),
    real: () => `<div class="im-real">${x.real.colunas.map(([h, l], i) => `<section class="op-bloco" data-real="${i}"><h3>${e(h)}</h3><ul>${l.map(t => `<li>${e(t)}</li>`).join('')}</ul></section>`).join('')}</div>`,
    fatos: () => pares(x.fatos.lista, 'im-fatos'),
    casa: () => x.casa.lista.map(([h, estado, p]) => `<div class="im-sala"><h3>${e(h)}</h3><p class="op-etiqueta">${e(estado)}</p><p>${e(p)}</p></div>`).join(''),
    historias: () => `<ol class="im-historias">${x.historias.lista.map(s => `<li><h3>${e(s.h)}</h3><p>${e(s.p)}</p>${s.cuidado ? `<p class="op-nota"><b>${e(x.historias.cuidado)}:</b> ${e(s.cuidado)}</p>` : ''}${s.liga && numeros ? `<p><a href="${e(numeros)}">${e(s.liga)}</a></p>` : ''}</li>`).join('')}</ol>`,
    frases: () => `<p class="op-suave">${e(x.frases.como)}: ${abre}${e(x.frases.atribui)}${fecha}. ${e(x.frases.p)}</p><ul class="im-frases">${x.frases.lista.map((f, i) => `<li><blockquote id="frase-${i + 1}">${abre}${e(f)}${fecha}</blockquote>${copiar(x.copiar, `frase-${i + 1}`, x.frases.atribui)}</li>`).join('')}</ul><div class="op-botoes"><a class="op-botao" href="${liga('imprensa/entrevista/')}">${e(x.frases.ler)}</a></div>`,
    dificeis: () => x.dificeis.lista.map(([q, r]) => `<div class="im-trecho"><h3>${e(q)}</h3><p>${e(r)}</p></div>`).join(''),
    glossario: () => pares(x.glossario.lista, 'im-glossario'),
    comunicado: () => `${copiar(c.copiar, 'texto-comunicado')}<div class="op-bloco im-comunicado"><div id="texto-comunicado"><h3>${e(c.titulo)}</h3><p class="im-sub">${e(c.sub)}</p>${c.texto.map((p, i) => `<p>${i ? '' : `<b>${e(c.dia)}</b> `}${e(p)}</p>`).join('')}<p><b>${e(c.sobre[0])}:</b> ${e(c.sobre[1])}</p>${c.fontes ? `<p><b>${e(c.fontes.h)}</b></p><ul class="im-fontes">${c.fontes.lista.map(([u, n]) => `<li><a href="${e(u)}">${e(n)}</a></li>`).join('')}</ul>` : ''}<p class="im-onde">${onde.map(([n, u]) => `<span><b>${e(n)}:</b> ${u}</span>`).join(' ')}</p></div></div>`,
    kit: () => `<p>${e(x.kit.p)}${permissao ? ` <a href="${e(permissao)}">${e(x.kit.permissao)}</a>` : ''}</p>${tudo ? `<div class="op-botoes"><a class="op-botao cheio" href="${e(arquivo(tudo.nome))}" download>${e(x.kit.tudo)} (${tipo(tudo.nome)}, ${peso(tudo.n)})</a></div>` : ''}${imagens.length ? `<ul class="im-kit">${imagens.map(([id, fs]) => { const m = mini(fs[0]); return `<li>${m ? `<img src="${e(arquivo(m))}" alt="" loading="lazy" decoding="async">` : ''}<b>${e(x.kit.imagens[id])}</b><span>${fs.map(k => baixa(k)).join(' ')}</span></li>`; }).join('')}</ul>` : ''}${textos.length ? `<ul class="im-textos">${textos.map(([id, k]) => `<li>${baixa(k, x.kit.textos[id])}</li>`).join('')}</ul>` : ''}${publicacao.videos ? `<p class="im-videos"><a href="${liga(x.kit.videos[0])}">${e(x.kit.videos[1])}</a></p>${publicacao.filme ? `<p class="im-videos"><a href="${liga('videos/#filmar')}">${e(publicacao.filme)}</a></p>` : ''}` : ''}`
  };
  const partes = PARTES.filter(id => id !== 'kit' || temKit);
  const botoes = `<div class="op-botoes"><a class="op-botao cheio" href="mailto:${correio}?subject=${encodeURIComponent(x.assunto)}">${e(x.botoes.escrever)}</a>${tudo ? `<a class="op-botao cheio" href="${e(arquivo(tudo.nome))}" download>${e(x.botoes.kit)}</a>` : temKit ? `<a class="op-botao cheio" href="#kit">${e(x.botoes.kit)}</a>` : ''}<a class="op-botao" href="#real">${e(x.botoes.real)}</a></div>`;
  return `<article class="im"${fala(x)}>${outra}
<div class="im-alto"><div><h1>${e(x.h)}</h1><p class="im-lide">${e(x.lide)}</p><p class="op-suave">${e(x.p)}</p>
${botoes}</div>
<section class="op-bloco im-contato" id="contato" tabindex="-1"><h2>${e(x.contato.h)}</h2><p class="im-email"><a id="email" href="mailto:${correio}?subject=${encodeURIComponent(x.assunto)}" dir="ltr">${correio}</a></p>${x.contato.p.map(p => `<p>${e(p)}</p>`).join('')}${copiar(x.copiarEmail, 'email')}</section></div>
<div class="im-corpo"><nav class="im-indice" aria-labelledby="t-indice"><h2 id="t-indice">${e(x.indice)}</h2><ul>${partes.map(id => `<li><a href="#${id}">${e(x[id].h)}</a></li>`).join('')}</ul></nav>
<div class="im-partes">${partes.map(id => `<section id="${id}" tabindex="-1"><h2>${e(x[id].h)}</h2>${miolo[id]()}</section>`).join('\n')}
<p class="im-trabalhar"><a class="op-botao" href="${liga(x.kit.trabalhar[0])}">${e(x.kit.trabalhar[1])}</a></p></div></div>
<p class="so-leitor" role="status" id="copiou"></p></article>`;
}

/** The whole interview, with each question at its own address */
export const entrevista = (x, { liga, outra = '' }) => `<article class="im im-entrevista"${fala(x)}>${outra}<div class="op-abre"><h1>${e(x.h)}</h1><p>${e(x.p)}</p><p class="op-nota">${e(x.assina)}</p></div>
<div class="op-botoes">${copiar(x.copiar, 'inteira')}<a class="op-botao" href="${liga(x.volta[0])}">${e(x.volta[1])}</a></div>
<nav class="im-perguntas" aria-labelledby="t-perguntas"><h2 id="t-perguntas">${e(x.indice)}</h2><ol>${x.itens.map(([q], i) => `<li><a href="#p${i + 1}">${e(q)}</a></li>`).join('')}</ol></nav>
<div id="inteira">${x.itens.map(([q, r], i) => `<section id="p${i + 1}" tabindex="-1"><h2>${e(q)}</h2>${r.map(p => `<p>${e(p)}</p>`).join('')}</section>`).join('\n')}</div>
<ul class="im-fontes"><li><a href="${liga(x.fontes[0])}">${e(x.fontes[1])}</a></li>${x.outrasFontes.map(([u, t, nota]) => `<li><a href="${e(u)}">${e(t)}</a>${nota ? `<p class="op-nota">${e(nota)}</p>` : ''}</li>`).join('')}</ul><div class="op-botoes"><a class="op-botao" href="${liga(x.volta[0])}">${e(x.volta[1])}</a></div>
<p class="so-leitor" role="status" id="copiou"></p></article>`;
