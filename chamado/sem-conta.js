// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// "No GitHub account?": the steps to create one, or a message for someone who codes. Nothing is stored, and the message only leaves by the person's own hand.
import { el, lingua, botao, fora, noProjeto, janela } from './comum.js';
import { escolha } from './passos.js';
import S from './sem-conta.pt.js';
import MAIS from './mais.pt.js';
import { PUBLICACAO } from './publicacao.js';
const fala = x => x.lang.slice(0, 2) === lingua ? {} : { lang: x.lang, dir: 'ltr' };
const abre = (rotulo, href, classe = '') => { const a = fora(rotulo, href); a.className = `op-botao${classe}`; return a; };
/** nivel: the heading of the block inside the page, 'h2' or 'h3' */
export function semConta(nivel = 'h2') {
  const { criar: C, pedir: P } = S, L = MAIS.levar, casa = noProjeto(), sub = nivel === 'h2' ? 'h3' : 'h4', diz = el('p.op-suave', { role: 'status', ...fala(MAIS) }), site = PUBLICACAO.site, recado = [P.mensagem, site].filter(Boolean).join('\n');
  const texto = el('p.ch-recado', { tabindex: '-1' }, P.mensagem, site && [el('br'), el('bdi', site)]);
  const copiar = async () => { try { await navigator.clipboard.writeText(recado); diz.textContent = L.copiado; } catch { getSelection().selectAllChildren(texto); } };
  const mandar = async () => { if (!navigator.share) return copiar(); try { await navigator.share({ text: recado }); } catch { /* the person gave up */ } };
  return el('section.op-bloco.ch-sem-conta', { id: 'sem-conta', tabindex: '-1', ...fala(S) }, el(nivel, S.h), el('p.op-suave', S.p), el('div.op-blocos',
    el('div.op-bloco', { style: '--l:6' }, el(sub, C.h), el('p.op-suave', C.p), el('p.op-suave', C.idade), el('details.ch-redes', el('summary', C.abrir), el('ol', C.passos.map(x => el('li', x))),
      el('div.op-botoes', abre(C.botao, 'https://github.com/signup', ' cheio'), casa && abre(C.projeto, casa)))),
    el('div.op-bloco', { style: '--l:6' }, el(sub, P.h), el('p.op-suave', P.p), texto, el('div.op-botoes', fala(MAIS), botao(L.mandar, mandar, '.cheio'), botao(L.copiar, copiar)), diz)));
}
/** Before leaving for GitHub: the name of the mission, the way there, and the steps for someone without an account. The window stays open behind the new tab, so whoever creates an account comes back to the same button */
export const escolher = (titulo, vai) => janela(titulo, ...escolha(vai));
/** On the Give page, before the person gives none of this is on the page, so as not to distract. Only they know whether they gave: the tap opens the thanks, the star and the block above. Nothing is stored, and nobody checks */
export const jaDoei = () => el('div.op-botoes.ch-ja-doei', fala(S), botao(S.jaDoei, e => {
  const casa = noProjeto(), obrigado = el('div.op-bloco.ch-obrigado', { tabindex: '-1', ...fala(S) }, el('p', S.doar), casa && el('div.op-botoes', abre(S.criar.projeto, casa, ' cheio')));
  e.target.closest('.ch-ja-doei').replaceWith(obrigado, semConta('h3')); obrigado.focus();
  (window.name === 'openpol-painel' ? window.parent : window).dispatchEvent(new CustomEvent('openpol-doei', { detail: { casa } })); // NeoCOP, if he is on the page, says thank you too
}));
