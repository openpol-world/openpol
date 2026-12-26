// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The opening is already written in the page: whoever has no JavaScript reads the story. The rest belongs to cena.js.
const e = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const carceragem = x => `<div class="cr"><div class="cr-cela"><canvas id="cr-tela" aria-hidden="true"></canvas></div>
<div class="cr-lado"><nav id="cr-trilho" class="cr-trilho" aria-label="${e(x.titulo)}" hidden></nav><div id="cr-palco"><h1>${e(x.abre.h)}</h1><p id="cr-chave" class="cr-forte"></p>${x.abre.p.map(p => `<p>${e(p)}</p>`).join('')}<p class="cr-chama">${e(x.abre.chama)}</p>
<div class="op-botoes"><button class="op-botao cheio" type="button" id="cr-comeca" hidden>${e(x.abre.botao)}</button></div><noscript><p>${e(x.abre.semPrograma)}</p></noscript><p class="op-nota">${e(x.abre.simulacao)}</p></div></div></div>`;
