// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The contribute button: a gold hexagon in the corner that opens into others. Giving opens right there, with the address that is in publicacao.js.
// Usage: <link rel="stylesheet" href="chamado/contribuir.css"> and <script type="module" src="chamado/contribuir.js"></script>. It puts itself on the page.
// It stays on every page, except Contacts, the Station and the conversation (gerar.mjs). It disappears for whoever is in danger: when an emergency phone shows up, and on every page with data-sem-contribuir on the body.
import { el } from '../teia/pecas.js';
import { icone } from '../design/pecas/icones.js';
import { desenho } from '../design/pecas/codigo.js';
import { PUBLICACAO, noProjeto } from './publicacao.js';
import { espera } from './canto.js';
import { quadro } from './outra-moeda.js';
import X from './contribuir.pt.js';
const casa = document.documentElement, corpo = document.body, filme = corpo.dataset.cena !== undefined, base = casa.dataset.base ?? (filme ? '../../' : '../'), cofre = PUBLICACAO.cofre;

/** Is there danger on the screen? What counts is what is in sight now, not what the page holds. */
const EM_PERIGO = 'a[href^="tel:"], [data-sem-contribuir]', visivel = e => e.checkVisibility?.({ visibilityProperty: true }) ?? e.getClientRects().length > 0;
export const semHora = () => corpo.matches('[data-sem-contribuir]') || [...document.querySelectorAll(EM_PERIGO)].some(visivel);

/** The corner card: Give and Your idea open right there, over the page */
function cartao(titulo, volta, ...dentro) {
  const d = el('dialog.op-janela.ct-janela', { 'aria-labelledby': 'ct-cartao-t', lang: X.lang }, el('header', el('h2', { id: 'ct-cartao-t' }, titulo), el('button.op-botao', { type: 'button', onclick: () => d.close() }, X.fechar)), ...dentro);
  // Outside the window, it closes. The gesture has to begin and end out there: whoever selects the address and lets go outside does not lose the window
  let fora = false; d.addEventListener('pointerdown', e => { fora = e.target === d; }); d.addEventListener('click', e => { if (e.target === d && fora) d.close(); else if (e.target.closest('a[href]')) d.close(); });
  d.addEventListener('close', () => { d.remove(); volta(); }); corpo.append(d); d.showModal(); return d;
}
/** The same text as casa/#ideia, which still exists. Ideas live on GitHub */
async function ideia(volta) {
  const [{ PORTAS }, { escolha }] = await Promise.all([import('./portas.js'), import('./passos.js')]), I = PORTAS[X.lang.slice(0, 2)].ideia;
  cartao(I.nome, volta, el('p.ct-pede', I.h), el('p', I.p), ...escolha(noProjeto('/issues/new?template=3-uma-ideia.yml'))).querySelector('.cheio').focus();
}

/** Donate: the coins are tabs. Bitcoin is already open; the NOWPayments frame is only born when someone taps its tab, and leaves the page when the person goes back */
function doar(volta) {
  const { endereco } = cofre, escrito = el('code.ct-endereco', { dir: 'ltr', tabindex: '-1' }, el('b', endereco.slice(0, 6)), endereco.slice(6, -6), el('b', endereco.slice(-6))), diz = el('p.so-leitor', { 'aria-live': 'polite' });
  const copia = el('button.op-botao.cheio', { type: 'button', 'data-gesto': 'copiar-cofre', onclick: async () => {
    try { await navigator.clipboard.writeText(endereco); copia.textContent = X.copiado; diz.textContent = X.copiado; } catch { getSelection().selectAllChildren(escrito); copia.textContent = X.naMao; diz.textContent = X.naMao; }
    setTimeout(() => { copia.textContent = X.copiar; diz.textContent = ''; }, 4000);
  } }, X.copiar);
  const bitcoin = [desenho(`bitcoin:${endereco}`, X.codigo), escrito, copia, diz], outra = PUBLICACAO.outraMoeda, lado = el('div.ct-lado', outra && { id: 'ct-lado', role: 'tabpanel' }, ...bitcoin); let qual = 0;
  const abas = outra ? [X.bitcoin, X.outra].map((nome, i) => el('button', { type: 'button', role: 'tab', id: `ct-aba-${i}`, 'aria-controls': 'ct-lado', onclick: () => { if (qual !== i) mostra(i); } }, nome)) : [];
  const acende = () => { abas.forEach((a, i) => { a.setAttribute('aria-selected', String(i === qual)); a.tabIndex = i === qual ? 0 : -1; }); if (outra) lado.setAttribute('aria-labelledby', `ct-aba-${qual}`); };
  const mostra = i => { qual = i; acende(); lado.replaceChildren(...(i ? [quadro(`${X.outra} (NOWPayments)`)] : bitcoin)); d.scrollTop = 0; };
  // The arrows only move between the tabs. What opens one is a tap, or Enter: the outside frame is not born by chance
  const anda = e => { if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return; e.preventDefault(); abas.find(a => a !== e.target)?.focus(); };
  const d = cartao(X.casas.doar, volta, outra && el('div.ct-moedas', { role: 'tablist', 'aria-label': X.moedas, onkeydown: anda }, abas), lado, el('footer', el('a', { href: `${base}doar/#dinheiro` }, X.como))); acende(); copia.focus();
}

export function contribuir() {
  const abre = el('button.ct-abre', { type: 'button', 'aria-label': X.nome, popovertarget: 'ct-favo' }, icone('broto'), el('span.ct-nome', { 'aria-hidden': 'true' }, X.nome));
  const uma = (id, figura, href, onclick) => el('li', { class: `ct-${id}${X.casas[id].length > 9 ? ' comprido' : ''}` }, el(href ? 'a.ct-casa' : 'button.ct-casa', { href, type: href ? null : 'button', ...(onclick && { onclick }) }, icone(figura), el('b', X.casas[id])));
  /** Opens right there. If the program does not come, the link leads to the page, as before. On the opening, which does not have the house's sheet, "Pass it on" is always a link */
  const aqui = faz => { let falhou = false; return e => { if (falhou || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; const a = e.currentTarget; e.preventDefault(); if (favo.matches(':popover-open')) favo.hidePopover(); faz().catch(() => { falhou = true; a.click(); }); }; }, volta = () => { caixa.classList.remove('sem-lugar'); abre.focus(); };
  const levar = async () => { const { cartaz } = await import('./cartaz.js'); cartaz(); document.querySelector('.ch-janela').addEventListener('close', volta); };
  const favo = el('nav', { id: 'ct-favo', popover: 'auto', 'aria-label': X.nome }, el('ul', { role: 'list' },
    cofre && uma('doar', 'oferta', null, () => { favo.hidePopover(); doar(volta); }), uma('adiante', 'voz', `${base}#levar`, !filme && aqui(levar)), uma('maquina', 'forja', `${base}doar/#maquina`), uma('hora', 'prazo', `${base}doar/#tempo`), X.casas.agente && uma('agente', 'pessoa', `${base}agentes/`), uma('ideia', 'mais', `${base}casa/#ideia`, noProjeto() && aqui(() => ideia(volta)))));
  favo.addEventListener('click', e => { if (e.target.closest('a[href]') && favo.matches(':popover-open')) favo.hidePopover(); });
  favo.addEventListener('toggle', e => { if (e.newState === 'open') favo.querySelector('.ct-casa').focus({ focusVisible: false }); });
  const caixa = el('aside.ct', { id: 'contribuir', lang: X.lang, 'aria-label': X.nome }, abre, favo); corpo.append(caixa);

  const NAO_COBRE = 'a[href^="tel:"], textarea, input:not([type=hidden], [type=range], [type=checkbox], [type=radio]), .co-barra, .jn-pe, [data-cena] > footer, #telao, .cena :is(button, a, h1, h2, p), [data-nao-cobrir]'; let pedido = 0, nasce = false;
  const olhar = () => {
    pedido = 0; const some = semHora();
    if (caixa.hidden !== some) { if (some) { try { favo.hidePopover(); } catch { /* already closed */ } document.querySelectorAll('.ct-janela, .ch-janela:has(.ch-cartaz)').forEach(d => d.close()); } caixa.hidden = some; nasce = !some; } if (some) return;
    // offsetTop and offsetLeft are its place at rest in the corner, without counting how much it has already gone up nor the step inward when it opens
    const antes = parseFloat(caixa.style.getPropertyValue('--sobe')) || 0, topo = abre.offsetTop, alto = abre.offsetHeight, left = abre.offsetLeft, right = left + abre.offsetWidth; let sobe = 0;
    const duros = [...document.querySelectorAll(NAO_COBRE)].filter(visivel).map(e => e.getBoundingClientRect()).filter(q => q.right > left && q.left < right && q.bottom > 0 && q.top < innerHeight).sort((a, b) => b.bottom - a.bottom);
    for (const q of duros) if (q.top < topo - sobe + alto + 8 && q.bottom > topo - sobe - 8) sobe = topo + alto + 12 - q.top;
    // It fits nowhere, as with the phone keyboard open, or would cover a button at the top of the page: it steps aside until it fits
    caixa.classList.toggle('sem-lugar', topo - sobe < innerHeight * .15 || (!favo.matches(':popover-open') && espera({ left, right, top: topo - sobe, bottom: topo - sobe + alto }, '.ct, .nc')));
    if (nasce) abre.style.transition = 'none';
    if (Math.abs(sobe - antes) > 1) caixa.style.setProperty('--sobe', `${Math.round(sobe)}px`);
    if (nasce) { nasce = false; void abre.offsetTop; abre.style.transition = ''; }
  };
  const pede = () => { pedido ||= requestAnimationFrame(olhar); };
  for (const g of ['scroll', 'resize', 'focusin', 'focusout', 'toggle']) addEventListener(g, pede, { capture: true, passive: true });
  document.fonts?.addEventListener('loadingdone', pede); addEventListener('load', pede);
  new MutationObserver(l => { if (l.some(m => !caixa.contains(m.target))) pede(); }).observe(corpo, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'open', 'style', 'data-cena', 'data-sem-contribuir'] });
  olhar(); return caixa;
}
if (X.lang.slice(0, 2) === casa.lang.slice(0, 2) && 'popover' in HTMLElement.prototype && window.name !== 'openpol-painel') contribuir();
