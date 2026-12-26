// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// For those arriving from outside, the opening comes before the main page. Skip leads to the choice of who is under attack, the same as when the button opens it; reaching the end leads to the main page. Opened by the button, the film goes on alone and this program does nothing.
if (location.hash === '#primeira') {
  const corpo = document.body, pagina = document.querySelector('.ch-inicio-filme').href, ir = () => location.replace(pagina); let espera = 0;
  const semMundo = () => corpo.classList.contains('sem-3d') && ir(); new MutationObserver(semMundo).observe(corpo, { attributeFilter: ['class'] }); semMundo();
  // At the end, whoever touches nothing goes on to the page. Whoever does stays, to send it to someone or watch it again.
  document.addEventListener('openpol-gesto', e => { if (e.detail === 'filme-fim' && !corpo.classList.contains('com-telao')) espera = setTimeout(ir, 8000); });
  for (const q of ['pointerdown', 'keydown']) addEventListener(q, () => clearTimeout(espera), { capture: true });
  document.querySelectorAll('#linguas a').forEach(a => { a.hash = '#primeira'; });
}
