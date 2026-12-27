// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The core of "The agents". The film uses the stage of the Cases (casos/palco.js): one scene per gesture. Without it, the scenes come one below the other.
// At the end, the one who gets the call is the reader. Nothing is sent: "I accept" only leads to the app and to the missions, already written here.
import { comHora, momento } from '../casos/pagina.js';
const e = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** missoes: the seven up front, already in HTML (chamado/gerar.mjs) */
export function agentes(x, { liga, missoes = '', outra = '' }) {
  const c = x.chamado, a = x.crianca, p = x.app;
  return `<article class="cs cs-amanha ag">${outra}
<section class="cs-filme" id="portao-7" data-filme="agentes" tabindex="-1"><div class="cs-palco"><canvas aria-hidden="true"></canvas>
${momento('capa', `<p class="cs-aviso">${e(x.aviso)}</p><h1>${e(x.h)}</h1><p class="ag-ano">${e(x.ano)}</p><h2>${e(x.nome)}</h2>`)}
${x.cenas.map(q => momento(q.cena, `<p>${comHora(q)}</p>`)).join('\n')}
${momento('chamado', `<div class="ag-fone"><p class="ag-marca" aria-hidden="true">OpenPOL</p><p class="ag-frase">${e(c.frase)}</p><div class="op-botoes"><a class="op-botao cheio" href="#aplicativo" data-aceito>${e(c.aceito)}</a><a class="op-botao" href="#como" data-agora>${e(c.agora)}</a></div><p class="ag-recado" role="status" data-diz="${e(c.aceita)}"></p></div>`)}
<div class="cs-passa"><button class="op-botao cs-avanca" type="button" hidden>${e(x.avancar)}</button><a class="cs-pula" href="#aplicativo" hidden>${e(x.pular)}</a></div></div></section>
<section class="ag-app" id="aplicativo" tabindex="-1"><div><h2>${e(p.h)}</h2>${p.p.map(q => `<p>${e(q)}</p>`).join('')}<p>${e(p.falta)}</p><p class="ag-golpe">${e(p.golpe)}</p><div class="op-botoes"><a class="op-botao" href="${liga('casa/')}#ce4">${e(p.botao)}</a></div></div>
<div class="ag-bolso"><div class="ag-fora"><p class="ag-titulo">${e(p.notas[0])}</p><ul>${p.notas.slice(1).map(q => `<li>${e(q)}</li>`).join('')}</ul></div><div class="ag-dentro"><p class="ag-marca">OpenPOL</p><ul>${p.dentro.map((q, i) => `<li>${i === 1 ? `<a href="#missoes">${e(q)}</a>` : e(q)}</li>`).join('')}</ul><button class="op-botao" type="button" data-some hidden>${e(p.some)}</button></div><p class="ag-dica" hidden>${e(p.dica)}</p></div></section>
${missoes}
<section class="ag-como" id="como" tabindex="-1"><div><h2>${e(x.como.h)}</h2>${x.como.p.map(q => `<p>${e(q)}</p>`).join('')}</div><div class="op-bloco ag-nunca"><h2>${e(x.nunca.h)}</h2><ul>${x.nunca.lista.map(q => `<li>${e(q)}</li>`).join('')}</ul><p>${e(x.nunca.p)}</p></div></section>
<p class="ag-sabe">${e(x.sabe)}</p>
<section class="op-bloco ag-crianca" id="crianca"><h2>${e(a.h)}</h2><p>${e(a.p)}</p><div class="op-botoes"><a class="op-botao cheio" href="${liga('porta/')}#agora">${e(a.botao)}</a></div></section></article>`;
}
