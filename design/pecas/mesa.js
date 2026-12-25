// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// List with a detail card beside it. On a phone the card goes below, and choosing takes the person to it.
export function mesa(lista, ficha, mostrar) {
  const botoes = [...lista.querySelectorAll('button')]; ficha.tabIndex = -1;
  const escolher = (i, foco) => {
    botoes.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); ficha.replaceChildren(...[mostrar(i)].flat());
    if (foco && matchMedia('(max-width: 860px)').matches) { ficha.focus({ preventScroll: true }); ficha.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  };
  botoes.forEach((b, i) => b.addEventListener('click', () => escolher(i, true))); if (botoes.length) escolher(0, false);
  return escolher;
}
