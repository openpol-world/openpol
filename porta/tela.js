// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import { icone } from '../design/pecas/icones.js';
import { tr } from '../idiomas/tr.js';
import { isolar } from '../modulos/telefone.js';
// Screen pieces of the Station and the Bridge. Everything goes in as text, never as HTML: what the person writes does not become code.
const LIDOS = new Set(['aria-label', 'title', 'placeholder', 'alt', 'data-rotulo']);
export function h(nome, atrs, ...filhos) {
  const [tag, ...classes] = nome.split('.'), e = document.createElement(tag); if (classes.length) e.className = classes.join(' ');
  if (atrs && (typeof atrs !== 'object' || atrs.nodeType || Array.isArray(atrs))) { filhos.unshift(atrs); atrs = null; }
  for (const [k, v] of Object.entries(atrs ?? {})) {
    if (v === false || v == null) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'value' || k === 'checked') e[k] = v; else e.setAttribute(k, v === true ? '' : LIDOS.has(k) ? isolar(tr(v)) : v);
  }
  e.append(...filhos.flat(9).filter(f => f != null && f !== false).map(f => isolar(tr(f)))); return e;
}
export const botao = (texto, onclick, cheio, extra) => h(`button.op-botao${cheio ? '.cheio' : ''}`, { type: 'button', onclick, ...extra }, texto);
export const botoes = (...b) => h('div.op-botoes', b);
let conta = 0;
export function campo(rotulo, controle, dica) { const id = controle.id || `campo-${++conta}`; controle.id = id; const d = dica && h('small', { id: `${id}-dica` }, dica); if (d) controle.setAttribute('aria-describedby', d.id); return h('div.op-campo', h('label', { for: id }, rotulo), controle, d); }
export const escolha = (opcoes, marcada, primeiro) => h('select', primeiro && h('option', { value: '' }, primeiro), Object.entries(opcoes).map(([v, t]) => h('option', { value: v, selected: v === marcada }, t.nome ?? t)));
export const marcar = (texto, extra) => { const c = h('input', { type: 'checkbox', ...extra }); return { c, e: h('label.op-marcar', c, h('span', texto)) }; };
export const aviso = (texto, atencao, extra) => h(`p.op-aviso${atencao ? '.atencao' : ''}`, extra, texto);
export function emBlocos(partes) {
  const antes = [], depois = [], grade = h('div.op-blocos'); let b = null;
  for (const p of partes.flat(9).filter(Boolean)) {
    if (p.matches('.sc-volta')) antes.push(p); else if (p.matches('.po-folha')) depois.push(p);
    else if (p.matches('section, nav')) { if (p.matches('section')) p.classList.add('op-bloco'); grade.append(p); b = null; }
    else { if (!b) grade.append(b = h('section.op-bloco')); b.append(p); }
  }
  return [...antes, grade, ...depois];
}
export function umPorVez(rotulo, lista, aberto, aoAbrir) {
  const blocos = lista.map(([id, nome, , dentro]) => h('section.op-bloco', { id: `lugar-${id}`, tabindex: '-1', 'aria-label': nome }, h('h2', nome), dentro));
  const nav = h('nav.op-atalhos.curto', { 'aria-label': rotulo, style: `--n:${lista.length}` }, lista.map(([id, nome, ico]) => h('a', { href: `#lugar-${id}`, onclick: ev => { ev.preventDefault(); abrir(id); const b = blocos[lista.findIndex(l => l[0] === id)]; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); } }, icone(ico), h('span', nome))));
  const abrir = id => { lista.forEach(([x], n) => { blocos[n].hidden = x !== id; if (x === id) nav.children[n].setAttribute('aria-current', 'true'); else nav.children[n].removeAttribute('aria-current'); }); aoAbrir?.(id); };
  abrir(lista.some(l => l[0] === aberto) ? aberto : lista[0][0]); return [nav, blocos];
}
export const atalhos = (rotulo, lista, extra = '') => h(`nav.op-atalhos${extra}`, { 'aria-label': rotulo }, lista.map(([nome, ico, href, acao]) => h('a', { href, onclick: acao && (ev => { ev.preventDefault(); acao(); }) }, icone(ico), h('span', nome))));
// Changes the whole screen and moves focus to the title, so a screen reader starts in the right place.
export function mostrar(alvo, partes, foco = true) { alvo.replaceChildren(...partes.flat(9).filter(Boolean)); const t = document.querySelector('h1'), alto = alvo.querySelector('.sc-urgentes');
  // The phone numbers come before the title. Focus goes to them, with the name of the screen: whoever listens to the page, or moves with Tab, reaches the emergency number first
  if (alto && t) { t.id ||= 'titulo-da-tela'; alto.setAttribute('aria-labelledby', t.id); alto.tabIndex = -1; }
  const la = alto ?? t; if (la && foco) { la.tabIndex = -1; la.focus({ preventScroll: true }); } scrollTo(0, 0); }
export async function copiar(cru, b, dito) { const texto = isolar(cru); try { await navigator.clipboard.writeText(texto); } catch { const a = h('textarea.so-leitor', { value: texto }); document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); b.focus(); } const antes = b.textContent; b.textContent = dito; setTimeout(() => { b.textContent = antes; }, 2500); }
export function baixar(nome, texto, tipo) { const url = URL.createObjectURL(new Blob([tipo.startsWith('text/plain') ? isolar(texto) : texto], { type: tipo })), a = h('a', { href: url, download: nome }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10_000); }
export function perguntar(titulo, texto, sim, nao) {
  const antes = document.activeElement;
  return new Promise(ok => {
    const fim = r => { d.close(); d.remove(); if (!r) antes?.focus?.(); ok(r); };
    const d = h('dialog.op-janela', { 'aria-labelledby': 'janela-titulo', oncancel: ev => { ev.preventDefault(); fim(false); } }, h('h2', { id: 'janela-titulo' }, titulo), h('p.sc-espaco', texto), botoes(botao(nao, () => fim(false), true, { autofocus: true }), botao(sim, () => fim(true))));
    document.body.append(d); d.showModal();
  });
}
