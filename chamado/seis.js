// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Lights up the drawing of the six groups when the person gets close to it. Without a graphics card, the still image stays (seis.css).
export function acender(peca) {
  if (!peca?.classList.contains('op-seis')) return;
  new IntersectionObserver((e, olho) => {
    if (!e.some(x => x.isIntersecting)) return; olho.disconnect(); const parada = () => peca.classList.add('parada');
    new MutationObserver((_, espia) => { if (peca.classList.contains('viva')) { espia.disconnect(); parada(); } }).observe(peca, { attributeFilter: ['class'] });
    import('../design/pecas/seis.js').then(m => m.seis(peca)).then(() => { if (!peca.querySelector('canvas')) parada(); }, parada);
  }, { rootMargin: '900px' }).observe(peca);
}
