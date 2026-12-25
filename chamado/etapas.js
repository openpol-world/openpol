// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The seven steps of the plan, on Home: tapping a hexagon shows the step right there, without opening a tab. The same subject goes on where it is.
// The text already comes in the page (gerar.mjs), with the first one open. Without this program, each hexagon is a link to the plan's page.
// On a wide screen the step sits under the line. On a phone, under the item itself.
import { calmo } from './comum.js'; import { DIZ } from './abrem.js';
export function etapas(secao) {
  const linha = secao?.querySelector('.ch-etapas'), caixa = secao?.querySelector('.ch-ali'), tudo = secao?.querySelector('.op-botoes a'), diz = DIZ[document.documentElement.lang.slice(0, 2)]; if (!linha || !caixa || !diz) return;
  const itens = [...linha.children], links = itens.map(l => l.querySelector('a')), folhas = [...caixa.children], estreita = matchMedia('(max-width: 860px)'), ver = tudo.textContent; let qual = 0, todas = false;
  const mostra = () => { folhas.forEach((f, i) => { const abre = todas || i === qual; f.hidden = !abre; itens[i].toggleAttribute('data-aberta', abre); links[i].setAttribute('aria-expanded', String(abre)); }); tudo.textContent = todas ? diz.recolher : ver; tudo.setAttribute('aria-expanded', String(todas)); };
  const arruma = () => { if (estreita.matches) folhas.forEach((f, i) => itens[i].append(f)); else caixa.append(...folhas); };
  /** Changes what is open. `firme`: what the person tapped does not move from under their finger */
  function troca(firme) {
    const alto = firme.getBoundingClientRect().top, antes = caixa.offsetHeight, ja = folhas.map(f => !f.hidden); mostra();
    const pulo = firme.getBoundingClientRect().top - alto; if (pulo) scrollBy({ top: pulo, behavior: 'instant' }); if (calmo()) return;
    folhas.forEach((f, i) => { if (!f.hidden && !ja[i]) f.animate([{ opacity: 0, translate: '0 .6rem' }, { opacity: 1, translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.16, 1, .3, 1)' }); });
    if (!estreita.matches) caixa.animate([{ height: `${antes}px`, overflow: 'clip' }, { height: `${caixa.offsetHeight}px`, overflow: 'clip' }], { duration: 420, easing: 'cubic-bezier(.16, 1, .3, 1)' });
  }
  const leva = alvo => alvo.scrollIntoView({ block: 'start', behavior: calmo() ? 'instant' : 'smooth' });
  const comum = e => e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey; // whoever wants another browser tab still can
  for (const b of [...links, tudo]) { b.setAttribute('role', 'button'); b.addEventListener('keydown', e => { if (e.key === ' ') { e.preventDefault(); b.click(); } }); }
  links.forEach((a, i) => { a.setAttribute('aria-controls', folhas[i].id); a.addEventListener('click', e => {
    if (comum(e)) return; e.preventDefault(); e.stopPropagation(); if (todas) return leva(folhas[i]);
    qual = estreita.matches && qual === i ? -1 : i; troca(a);
  }); });
  tudo.addEventListener('click', e => {
    if (comum(e)) return; e.preventDefault(); e.stopPropagation(); todas = !todas; if (qual < 0) qual = 0;
    if (todas) { troca(linha); leva(secao); } else { troca(tudo); if (linha.getBoundingClientRect().top < 0 || linha.getBoundingClientRect().top > innerHeight * .6) leva(secao); }
  });
  estreita.addEventListener('change', () => { if (qual < 0) qual = 0; arruma(); mostra(); }); secao.toggleAttribute('data-ali', true); arruma(); mostra();
}
