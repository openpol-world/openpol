// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The press pages arrive ready. The copy buttons come in here: with no program they do not show, because they would do nothing.
// The crowd does not come here: whoever opens this has a deadline, and the page needs to be light.
import { $ } from './comum.js';
const casa = $('.im'), diz = $('#copiou'), { copiado, mao } = casa.dataset;
for (const b of document.querySelectorAll('[data-copia]')) {
  const nome = b.textContent, alvo = document.getElementById(b.dataset.copia); let volta = 0; b.hidden = false;
  const mostra = texto => { clearTimeout(volta); b.textContent = texto; diz.textContent = texto; volta = setTimeout(() => { b.textContent = nome; diz.textContent = ''; }, 4000); };
  b.addEventListener('click', async () => {
    const texto = [alvo.innerText.trim(), b.dataset.mais].filter(Boolean).join('\n');
    // With no permission to copy, the text stays selected, and the screen says what to do
    try { await navigator.clipboard.writeText(texto); mostra(copiado); } catch { getSelection().selectAllChildren(alvo); mostra(mao); }
  });
}
