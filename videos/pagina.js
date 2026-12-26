// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The core of the videos page, already written: without a program, the cover opens the video, Download downloads and the text is in sight.
// Only the cover loads, and only when it gets near the screen. The video is requested only after the touch.
import { COMUNIDADE, erros } from './comunidade.js'; import { TEMPOS, FONTES, CARTAS, LICENCA, tempo, dura } from './roteiros.js';
const e = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'), megas = n => Math.max(.1, Math.round(n / 1e5) / 10);
const TOCA = '<svg class="vd-toca" viewBox="0 0 64 72" aria-hidden="true"><path d="M32 4 59 19.6v32.8L32 68 5 52.4V19.6Z"/><path d="M26.5 25.5v21L44.5 36Z"/></svg>';
export const legenda = (x, endereco) => x.legenda.filter(p => endereco || !p.includes('{endereco}')).map(p => p.replaceAll('{endereco}', endereco)).join('\n\n');
/** The space for those who want to film: each script is read here, scene by scene, and downloads as a text file */
export function filmar(x, roteiros, sigla) {
  const f = x.filmar, c = f.campos, ingles = t => CARTAS.reduce((s, c) => s.replace(new RegExp(`[“„«「]?${c.replaceAll('.', '\\.')}[”“»」]?`), m => `<span lang="en" dir="ltr">${m}</span>`), e(t)), linha = (n, t) => `<div><dt>${e(n)}</dt><dd>${ingles(t)}</dd></div>`, lista = l => `<ul>${l.map(p => `<li>${e(p)}</li>`).join('')}</ul>`;
  const um = nome => { const r = roteiros[nome]; return `<article class="op-bloco vd-roteiro" id="roteiro-${nome}"><h3>${e(r.titulo)}</h3><p class="op-nota">${e(x.segundos(dura(nome)))} · ${e(r.selo)}</p><p>${e(r.ideia)}</p>
<div class="op-botoes"><a class="op-botao cheio" href="${nome}.txt" download="openpol-${nome}-${sigla}.txt">${e(f.baixar)}<span class="so-leitor">: ${e(r.titulo)}</span></a></div>
<details><summary>${e(f.ler)}<span class="so-leitor">: ${e(r.titulo)}</span></summary><dl class="vd-avisos">${linha(c.selo, r.selo)}${linha(c.pe, r.pe)}</dl>
<ol class="vd-cenas">${r.cenas.map(([onde, imagem, som, palavras], i) => `<li><h4><span dir="ltr">${tempo(nome, i)}</span> ${e(onde)}</h4><dl>${linha(c.imagem, imagem)}${linha(c.som, som)}${linha(c.palavras, palavras)}</dl></li>`).join('\n')}</ol>
<h4>${e(c.cuidado)}</h4>${lista(r.cuidado)}${FONTES[nome] ? `<h4>${e(c.fontes)}</h4><ul>${FONTES[nome].map(u => `<li><a href="${u}" target="_blank" rel="noreferrer noopener" dir="ltr">${u}</a></li>`).join('')}</ul>` : ''}<h4>${e(f.creditoH)}</h4><blockquote>${e(f.credito(r.titulo))}</blockquote></details></article>`; };
  return `<section id="filmar" aria-labelledby="t-filmar" tabindex="-1"><h2 id="t-filmar">${e(f.h)}</h2>${f.p.map(p => `<p class="vd-chama">${e(p)}</p>`).join('')}
<div class="vd-roteiros">${Object.keys(TEMPOS).map(um).join('\n')}</div>
<div class="op-bloco dentro vd-dica"><h3>${e(f.regrasH)}</h3>${lista(f.regras)}<p class="op-suave">${e(f.licenca)} <a href="${LICENCA}" target="_blank" rel="noreferrer noopener license">${e(f.verLicenca)}</a></p><div class="op-botoes"><a class="op-botao" href="#mostre">${e(f.pronto)}</a></div></div></section>
`;
}
export function videos(x, { l, linguas, lista, paginas, arquivos, endereco, formulario, particular, roteiros }) {
  const mb = n => x.megas(megas(n).toLocaleString(`${x.lang}-u-nu-latn`)), onde = (o, x_) => o.lang === x_.lang ? '' : ` lang="${o.lang}" dir="${o.dir ?? 'ltr'}"`;
  const ficha = (v, daLingua) => {
    const video = v.tipo === 'video', base = `${paginas}${daLingua.sigla}/${v.nome}`, arq = `${base}.${video ? 'mp4' : 'jpg'}`, nome = `openpol-${v.nome}-${daLingua.sigla}.${video ? 'mp4' : 'jpg'}`, inteiro = video && arquivos, texto = onde(daLingua, x);
    return `<article class="op-bloco vd-ficha" id="${v.nome}${daLingua === l ? '' : `-${daLingua.sigla}`}" data-tipo="${v.tipo}" data-arquivo="${e(arq)}" data-nome="${e(nome)}" data-titulo="${e(v.titulo)}">
<a class="vd-capa" href="${e(arq)}"><img src="${e(base)}-capa.jpg" width="360" height="640" loading="lazy" decoding="async" alt="">${video ? TOCA : ''}<span class="so-leitor">${e(video ? x.assistir : x.ver)}: ${e(v.titulo)}</span></a>
<div class="vd-lado"><h3${texto}>${e(v.titulo)}</h3>${video ? `<p class="op-nota">${e([x.segundos(v.segundos), v.nome.endsWith('-cinema') && x.comIA].filter(Boolean).join(' · '))}</p>` : ''}
<div class="vd-botoes"><a class="op-botao cheio" data-gesto="baixar-video" href="${e(inteiro ? arquivos + nome : arq)}"${inteiro ? '' : ` download="${e(nome)}"`}>${e(x.baixar)}<small>${e(mb(inteiro ? v.inteiro : v.leve))}</small></a><button class="op-botao" type="button" data-faz="copiar" data-gesto="copiar-video" hidden>${e(x.copiar)}</button><button class="op-botao" type="button" data-faz="compartilhar" data-gesto="compartilhar-video" hidden>${e(x.compartilhar)}</button></div><p class="vd-diz op-nota" role="status"></p></div>
<details class="vd-texto"><summary>${e(x.lerTexto)}</summary><p${texto}>${e(legenda(v, endereco))}</p></details></article>`;
  };
  const grade = (itens, da) => `<div class="vd-grade">${itens.map(v => ficha(v, da)).join('\n')}</div>`, siglas = linguas.map(i => i.sigla), meus = lista[l.sigla] ?? [], outras = linguas.filter(i => i !== l && lista[i.sigla]?.length);
  const c = x.comunidade, m = x.mostre, feitos = COMUNIDADE.filter(v => !erros(v, siglas).length).sort((a, b) => (b.lingua === l.sigla) - (a.lingua === l.sigla) || b.quando.localeCompare(a.quando));
  const deles = v => { const i = linguas.find(k => k.sigla === v.lingua), u = new URL(v.endereco); return `<article class="op-bloco vd-deles"><h3${onde(i, x)}>${e(v.titulo)}</h3><p class="op-suave">${e(v.autoria ? c.de(v.autoria) : c.semNome)}</p><p class="op-nota"><span${onde(i, x)}>${e(i.nome)}</span> · ${e(v.licenca)}</p><div class="op-botoes"><a class="op-botao" href="${e(u.href)}" target="_blank" rel="noreferrer noopener nofollow">${e(c.assistir(u.hostname.replace(/^www\./, '')))}</a></div></article>`; };
  const mais = '<svg class="vd-mais" viewBox="0 0 64 72" aria-hidden="true"><path d="M32 4 59 19.6v32.8L32 68 5 52.4V19.6Z"/><path d="M32 24v24M20 36h24"/></svg>';
  return `<div class="op-abre"><h1>${e(x.h)}</h1><p>${e(x.p)}</p>${roteiros ? `<a class="vd-ir" href="#filmar">${TOCA.replace('vd-toca', 'vd-mais vd-filma')}<span>${e(x.filmar.ir)}</span></a>` : ''}<a class="vd-ir" href="#mostre">${mais}<span>${e(x.irMostrar)}</span></a></div>
<section id="videos" aria-labelledby="t-videos"><h2 id="t-videos">${e(x.nossos)}</h2>${grade(meus.filter(v => v.tipo === 'video'), l)}</section>
<section class="op-bloco dentro vd-dica"><h2>${e(x.dica[0])}</h2><ol>${x.dica[1].map(p => `<li>${e(p)}</li>`).join('')}</ol><p class="op-suave">${e(x.dica[2])}</p></section>
${meus.some(v => v.tipo === 'imagem') ? `<section id="imagens" aria-labelledby="t-imagens"><h2 id="t-imagens">${e(x.imagens)}</h2><p class="op-suave">${e(x.imagensP)}</p>${grade(meus.filter(v => v.tipo === 'imagem'), l)}</section>\n` : ''}${roteiros ? filmar(x, roteiros, l.sigla) : ''}<section id="comunidade" aria-labelledby="t-comunidade"><h2 id="t-comunidade">${e(c.h)}</h2>${feitos.length ? `<p class="op-suave">${e(c.sai)}</p><div class="vd-grade">${feitos.map(deles).join('\n')}</div>` : `<p class="op-suave">${e(c.vazio)}</p>`}
<div class="op-bloco chama" id="mostre" tabindex="-1"><div class="vd-abre">${mais}<div><h2>${e(m.h)}</h2><p class="op-suave">${e(m.p)}</p></div></div>
<h3>${e(m.antes)}</h3><ul class="vd-regras">${m.regras.map(r => `<li>${e(r)}</li>`).join('')}</ul>
<div class="vd-dois"><section class="op-bloco"><h3>${e(m.com[0])}</h3><p>${e(m.com[1])}</p>${formulario ? `<div class="op-botoes"><a class="op-botao cheio" href="${e(formulario)}">${e(m.com[2])}</a></div>` : `<p class="op-suave">${e(m.fechado)}</p>`}</section>
<section class="op-bloco"><h3>${e(m.sem[0])}</h3><ol><li>${e(m.sem[1][0])}</li><li>${e(m.sem[1][1])}<blockquote id="frase">${e(m.sem[2])}</blockquote></li></ol><div class="op-botoes"><button class="op-botao" type="button" id="copiar-frase" hidden>${e(m.sem[3])}</button></div><p class="op-nota" role="status" id="diz-frase"></p><p class="op-suave">${e(m.sem[5])}</p></section></div></div>
<p class="op-nota">${e(c.tirar)}${particular ? ` <a href="${e(particular)}">${e(c.tirarBotao)}</a>` : ''}</p></section>
${outras.length ? `<section id="outras" aria-labelledby="t-outras"><h2 id="t-outras">${e(x.outras)}</h2>${outras.map(i => `<details class="ch-redes vd-lingua" id="em-${i.sigla}"><summary><span lang="${i.lang}" dir="${i.dir}">${e(i.nome)}</span></summary>${grade(lista[i.sigla], i)}</details>`).join('\n')}</section>\n` : ''}<p class="op-nota">${e(x.licenca)}</p>`;
}
