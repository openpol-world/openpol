// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The big screen: the official clip in the sky of the film, through YouTube's own player. Nothing comes from there before the viewer's touch.
import { MOVER } from './mover.js';
export const CLIPE = 'pPR-HyGj2d0';
export const TOCADOR = 'https://www.youtube-nocookie.com', NO_YOUTUBE = `https://www.youtube.com/watch?v=${CLIPE}`;

export function telao(caixa, { titulo, lingua, mudou }) {
  let quadro = null, x = 0, y = 0, pega = null; const entre = (v, a, b) => Math.max(a, Math.min(Math.max(a, b), v));
  function leva(novoX, novoY) {
    const { offsetLeft: l, offsetTop: t, offsetWidth: w, offsetHeight: h } = caixa, folga = 6, chao = document.querySelector('footer').getBoundingClientRect().top;
    x = entre(novoX, folga - l, innerWidth - folga - w - l); y = entre(novoY, folga - t, chao - folga - h - t); caixa.style.translate = x || y ? `${Math.round(x)}px ${Math.round(y)}px` : '';
  }
  const pousa = () => { x = y = 0; caixa.style.translate = ''; };
  const alca = document.createElement('button'), frase = MOVER[lingua] ?? MOVER.en; alca.type = 'button'; alca.id = 'mover-clipe'; alca.title = frase; alca.setAttribute('aria-label', frase); if (!MOVER[lingua]) alca.lang = 'en';
  alca.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>'; caixa.querySelector('p').prepend(alca);
  alca.addEventListener('pointerdown', e => { if (e.button) return; alca.setPointerCapture(e.pointerId); pega = { x: e.clientX - x, y: e.clientY - y }; });
  alca.addEventListener('pointermove', e => { if (!pega) return; leva(e.clientX - pega.x, e.clientY - pega.y); });
  for (const g of ['pointerup', 'pointercancel']) alca.addEventListener(g, () => { pega = null; });
  const SETAS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  alca.addEventListener('keydown', e => {
    const s = SETAS[e.key]; if (!s || e.altKey || e.ctrlKey || e.metaKey) return; e.preventDefault(); const passo = e.shiftKey ? 96 : 24; leva(x + s[0] * passo, y + s[1] * passo);
  });
  addEventListener('resize', () => { if (quadro && (x || y)) leva(x, y); });
  function abrir() {
    if (location.protocol === 'file:') return void open(NO_YOUTUBE, '_blank', 'noopener');
    if (quadro) return; quadro = Object.assign(document.createElement('iframe'), { title: titulo, allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', referrerPolicy: 'strict-origin-when-cross-origin', src: `${TOCADOR}/embed/${CLIPE}?autoplay=1&playsinline=1&rel=0&hl=${lingua}` });
    caixa.prepend(quadro); caixa.hidden = false; mudou(true);
  }
  function fechar() { if (!quadro) return; quadro.remove(); quadro = null; caixa.hidden = true; pousa(); mudou(false); }
  return { abrir, fechar, get aberto() { return !!quadro; } };
}
