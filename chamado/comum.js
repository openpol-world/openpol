// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What the call pages share: language, addresses, icons and the button that leads to a task.
import { el, $, calmo } from '../teia/pecas.js';
import { icone } from '../design/pecas/icones.js';
import { pegarTarefa, noProjeto } from './publicacao.js';
import { num } from '../idiomas/tr.js';
import H from './horas.pt.js';
import { salaDe, rodaDe, vaiPara } from './salas.js';
export { el, $, calmo, icone, noProjeto, num };
const h = document.documentElement;
export const noPainel = window.name === 'openpol-painel' && window.parent !== window; if (noPainel) h.dataset.painel = window.parent.openpolPainel?.estado() ?? 'recolhido';
export const irPara = ponto => { if (noPainel) location.replace(`#${ponto}`); else location.hash = ponto; };
export const lingua = h.lang.slice(0, 2), { base, raiz } = h.dataset;
export const T = (await import(`./textos.${lingua}.js`)).default;
export const { FRENTES } = await import(`./frentes.${lingua}.js`);
export const frente = id => FRENTES.find(f => f.id === id);
/** The menu, written by the generator, only brings the videos page when it exists */
const temVideos = Boolean($('#menu a[href$="videos/"]'));
/** The press page only exists when the generator has written a link to it */
export const temImprensa = Boolean($('a[href$="imprensa/"]'));
export const sala = f => { const p = salaDe(f, temVideos, temImprensa); return (p.startsWith('design/') ? raiz : base) + vaiPara(p); }, roda = f => rodaDe(f, temVideos, lingua);
export const botao = (texto, onclick, classe = '') => el(`button.op-botao${classe}`, { type: 'button', onclick }, texto);
export const fora = (texto, href) => el('a', { href, target: '_blank', rel: 'noreferrer noopener' }, texto, el('span.so-leitor', ` (${T.comum.nova})`));
export const MOMENTOS = {
  perto: { frio: 1 }, longe: { frio: .3, ouro: .5, acesas: 1 }, feito: { forca: .85, frio: .18, ouro: .4, acesas: .8 }, nossa: { frio: .1, ouro: .95, acesas: 1 },
  sozinho: { so: 1, frio: .6 }, todos: { frio: .1, ouro: .85, acesas: 1 }, falta: { falta: .3, vaga: 1, acesas: .5, ouro: .42, frio: .25 }, calma: { forca: .5, acesas: .55, ouro: .3, frio: .4, baixa: 1 }
};
const ZERO = { forca: 1, acesas: 0, ouro: 0, frio: 0, so: 0, falta: 0, vaga: 0, baixa: 0 };
export async function juntarGente(nome) {
  if (noPainel) return () => {};
  const { multidao } = await import('./multidao.js'), tela = el('canvas.ch-gente', { 'aria-hidden': 'true' }); document.body.prepend(tela); const m = multidao(tela); let atual = nome; if (!m) { tela.remove(); return () => {}; }
  m.ir({ ...ZERO, ...MOMENTOS[nome] }, true); return (novo, ja) => { if (novo === atual) return; atual = novo; m.ir({ ...ZERO, ...MOMENTOS[novo] }, ja); };
}
document.querySelectorAll('[data-i]').forEach(e => e.prepend(icone(e.dataset.i)));
// Whoever taps the name of a door lands on its part; and a line that leads to a point on this same page puts the menu away
const folha = $('#menu.ch-folha'); if (folha?.showPopover) { let porta = -1; /* the column that was tapped stays lit, and the others dim a little. Whoever opens it from the menu button has not chosen any */ const acende = i => { folha.toggleAttribute('data-escolheu', i >= 0); for (const l of [folha.querySelectorAll('section'), document.querySelectorAll('.ch-nomes button')]) l.forEach((x, k) => x.toggleAttribute('data-escolhida', k === i)); }; document.querySelectorAll('.ch-nomes button').forEach((b, i) => b.addEventListener('click', () => setTimeout(() => { const outra = porta !== i; porta = i; if (!folha.matches(':popover-open')) { if (!outra) { porta = -1; return; } folha.showPopover(); } acende(i); folha.querySelectorAll('section')[i]?.querySelector('a').focus(); }))); // The sheet comes down under the top bar: SOS stays in view and within reach of the finger
  const alto = () => folha.style.setProperty('--alto', `${Math.max(0, Math.round($('.op-topo').getBoundingClientRect().bottom))}px`); folha.addEventListener('beforetoggle', e => { if (e.newState === 'open') alto(); }); addEventListener('resize', alto);
  folha.addEventListener('toggle', e => { if (e.newState === 'closed') setTimeout(() => { if (!folha.matches(':popover-open')) { porta = -1; acende(-1); } }, 50); }); folha.addEventListener('click', e => { const a = e.target.closest('a'); if (a?.hash && a.pathname === location.pathname) folha.hidePopover?.(); }); }
// Whoever changes language in the middle of a presentation stays on the same step
document.querySelectorAll('#linguas a').forEach(a => a.addEventListener('click', () => { a.hash = location.hash; }));

export function janela(titulo, ...dentro) {
  const d = el('dialog.op-janela.ch-janela', { 'aria-labelledby': 'ch-janela-t' }, el('h2', { id: 'ch-janela-t' }, titulo), ...dentro, el('div.op-botoes', botao(T.comum.fechar, () => d.close())));
  d.addEventListener('close', () => d.remove()); d.addEventListener('click', e => { if (e.target === d) d.close(); }); document.body.append(d); d.showModal(); return d;
}
/** A link to GitHub asks first, right here (sem-conta.js): most people we call have no account. Without the program, or with a key held down, the link goes straight */
export function perguntaAntes(a, titulo) {
  a.addEventListener('click', e => { if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); import('./sem-conta.js').then(m => m.escolher(titulo, a.href)).catch(() => janela(titulo, el('div.op-botoes', fora('GitHub', a.href)))); }); return a;
}
/** Leads to the task's conversation on GitHub. Before publication, it tells the truth: there is nowhere to go yet. */
export function pegar(t, texto = T.comum.pegar, classe = '') {
  const vai = pegarTarefa(t.id, t.titulo);
  return vai ? perguntaAntes(el(`a.op-botao${classe}`, { href: vai, 'data-gesto': 'abrir-tarefa' }, texto), t.titulo) : botao(texto, () => janela(t.titulo, el('p', `${T.comum.pronto}: ${t.pronto}`), el('p.op-suave', T.comum.naoPublicado)), classe);
}
/** The six up front come written in the page: here their button asks before going to GitHub */
export const asMissoes = () => { for (const a of document.querySelectorAll('#missoes [data-missao]')) a.href ? perguntaAntes(a, a.dataset.missao) : a.addEventListener('click', () => janela(a.dataset.missao, el('p.op-suave', T.comum.naoPublicado))); };
export const cartao = (t, acao = true) => el('li.op-bloco.ch-tarefa', el('span.ch-tam', T.comum.tamanhos[t.tamanho]), el('b', t.titulo), el('p.op-suave', `${T.comum.pronto}: ${t.pronto[0].toLowerCase()}${t.pronto.slice(1)}`), el('p.op-nota', H.lang.slice(0, 2) === lingua ? {} : { lang: H.lang, dir: 'ltr' }, t.horas === 0 ? H.tarefa.rapida : t.horas ? H.tarefa.conta(t.horas) : H.tarefa.combinar), acao && pegar(t));
