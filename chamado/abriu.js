// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// For those arriving from outside, the opening comes before the main page. Skipping it or reaching the end leads there. Opened by the button, the film goes on alone and this program does nothing.
if (location.hash === '#primeira') {
  const corpo = document.body, pagina = document.querySelector('.ch-inicio-filme').href, ir = () => location.replace(pagina); let espera = 0;
  const semMundo = () => corpo.classList.contains('sem-3d') && ir(); new MutationObserver(semMundo).observe(corpo, { attributeFilter: ['class'] }); semMundo();
  addEventListener('click', e => { if (!e.target.closest?.('#pular')) return; e.preventDefault(); e.stopImmediatePropagation(); ir(); }, { capture: true });
  document.addEventListener('openpol-gesto', e => { if (e.detail === 'filme-fim' && !corpo.classList.contains('com-telao')) espera = setTimeout(ir, 8000); });
  for (const q of ['pointerdown', 'keydown']) addEventListener(q, () => clearTimeout(espera), { capture: true });
  document.querySelectorAll('#linguas a').forEach(a => { a.hash = '#primeira'; });
}
