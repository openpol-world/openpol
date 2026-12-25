// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's eyes: where the person is, so that "what is this here?" has an answer. Only six things, and only when they speak to him:
// the place on our list, how the panel is, the sheets open in it, the tab, the tabs there are and the passage they selected. None of this is kept.
import { LUGARES } from '../atendente/neocop.js'; import { ABREM } from './abrem.js';
const nua = s => s.replace(/index\.html$/, ''), ABAS = '.ch-abas a[href^="#"], .op-atalhos a[href^="#"]', MAIOR = 300;
const visivel = e => Boolean(e && e.getClientRects().length);

export function daqui(caminho, casa) { const pasta = nua(caminho).slice(casa.length); return Object.entries(LUGARES).filter(([, l]) => nua(casa) + (l.vai.startsWith('./') ? l.vai.slice(2) : l.vai).split('#')[0] === nua(casa) + pasta).map(([id, l]) => ({ id, ponto: l.vai.split('#')[1] ?? '' })); }
/** The sheets open in the panel, from the bottom one to the top one, by their name on our list. One that is not on the list is left out */
export const folhasDe = (folhas, casa, aqui) => folhas.map(f => { const l = daqui(new URL(f.url, aqui).pathname, casa); return (l.find(x => !x.ponto) ?? l[0])?.id; }).filter(Boolean).slice(-12);
/** The passage in the middle of the screen. Of two, one inside the other, the smaller one counts */
export function naTela(doc, lista) {
  const meio = doc.defaultView.innerHeight * .42; let melhor = null, altura = Infinity;
  for (const { id, ponto } of lista) { const e = ponto && doc.getElementById(ponto); if (!visivel(e)) continue; const r = e.getBoundingClientRect(); if (r.top <= meio && r.bottom >= meio && r.height < altura) { melhor = id; altura = r.height; } }
  return melhor ?? lista.find(x => !x.ponto)?.id ?? lista[0]?.id;
}
export const abasDe = doc => [...doc.querySelectorAll(ABAS)].filter(visivel).filter(a => /^#[a-z0-9-]{1,32}$/.test(a.hash));

const deLer = (caminho, casa) => nua(caminho).startsWith(nua(casa)) && ['', ...ABREM.map(p => `${p}/`)].includes(nua(caminho).slice(nua(casa).length)), DELA = 'input, textarea, select, [contenteditable], output, form, dialog.op-janela, [data-dela], .nc';
export function trechoDe(s, caminho, casa) {
  if (!s || s.isCollapsed || !s.rangeCount || !deLer(caminho, casa)) return ''; const r = s.getRangeAt(0), pai = r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement;
  if (!pai || pai.closest(DELA) || [...pai.querySelectorAll(DELA)].some(e => r.intersectsNode(e))) return ''; return s.toString().replace(/\s+/g, ' ').trim().slice(0, MAIOR);
}

export function olhos({ peca, casa, janela }) {
  let trecho = '', tocouNele = 0; const vistos = new WeakSet();
  peca.addEventListener('pointerdown', () => { tocouNele = performance.now(); }, true);
  function ver(doc) {
    if (!doc || vistos.has(doc)) return; vistos.add(doc);
    doc.addEventListener('selectionchange', () => {
      if (peca.contains(document.activeElement) || performance.now() - tocouNele < 600) return; trecho = trechoDe(doc.getSelection(), doc.defaultView?.location.pathname ?? '', casa);
    });
  }
  ver(document);
  return {
    ver,
    aqui() {
      const w = janela() ?? window, doc = w.document, abas = abasDe(doc), aberta = abas.find(a => a.hasAttribute('aria-current')), folhas = folhasDe(window.openpolPainel?.folhas?.() ?? [], casa, location.href), estado = janela() ? (window.openpolPainel.estado() === 'inteiro' ? 'expandido' : 'aberto') : 'fechado', selecionou = trecho; trecho = '';
      return { onde: naTela(doc, daqui(w.location.pathname, casa)), painel: estado, ...(folhas.length && { folhas }), ...(aberta && { aba: aberta.hash.slice(1) }), ...(abas.length && { abas: [...new Set(abas.map(a => a.hash.slice(1)))].slice(0, 12) }), ...(selecionou && { selecionou }) };
    }
  };
}
