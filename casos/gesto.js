// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// One gesture, one scene. The mouse wheel sends separate notches; the trackpad sends a river that keeps running after the finger is gone.
// Only this is decided here: is this movement a new gesture, or the momentum of the last one?
export const PAUSA = 160, MINIMO = 12, TETO = 2000;

/** How long to wait before the next gesture, in milliseconds: for the drawing to form and the sentence to arrive, without ever trapping anyone */
export const espera = (dur, frase) => Math.min(TETO, Math.max(dur, frase) * 1000);

/** leitor()(quanto, agora, preso) returns 1, -1 or 0. A gesture that starts while the scene is forming is not kept for later */
export function leitor() {
  let ultimo = -Infinity, antes = 0, soma = 0, gasto = false;
  return (quanto, agora, preso = false) => {
    const tamanho = Math.abs(quanto), novo = agora - ultimo > PAUSA || Math.sign(quanto) !== Math.sign(antes) || (tamanho >= 100 && quanto === antes) || (tamanho > 20 && tamanho > Math.abs(antes) * 1.6);
    ultimo = agora; antes = quanto; if (novo) { soma = 0; gasto = false; } soma += tamanho;
    if (preso) { gasto = true; return 0; } if (gasto || soma < MINIMO) return 0; gasto = true; return Math.sign(quanto);
  };
}

/** The key that scrolls the page counts as one step. Returns 1, -1 or 0 */
export const daTecla = e => e.ctrlKey || e.metaKey || e.altKey ? 0 : ({ ArrowDown: 1, PageDown: 1, ' ': e.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1 })[e.key] ?? 0;
