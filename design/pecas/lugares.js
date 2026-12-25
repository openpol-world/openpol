// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// One place at a time: shortcuts open a block and put away the others; the address (#nome) remembers where the person was.
export function lugares(nav) {
  const links = [...nav.querySelectorAll('a[href^="#"]')], lugar = a => document.getElementById(a.hash.slice(1));
  const abrir = foco => {
    const certo = links.find(a => a.hash === location.hash) ?? links.find(a => a.hasAttribute('aria-current')) ?? links[0];
    for (const a of links) { const sim = a === certo; sim ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); lugar(a).hidden = !sim; }
    if (foco) lugar(certo).focus({ preventScroll: true });
  };
  nav.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); if (location.hash !== a.hash) history.pushState(null, '', a.hash); abrir(true); lugar(a).scrollIntoView({ block: 'nearest' }); });
  addEventListener('popstate', () => abrir(false)); abrir(false);
}
