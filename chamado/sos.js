// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The SOS button at the top of the rooms: a plain link to the quick door of the Station, the same in every language.
import RECURSOS from './recursos.pt.js';
export function sos() {
  const a = document.createElement('a'); a.className = 'op-botao op-sos'; a.href = new URL('../porta/#sos', document.baseURI).href; a.textContent = 'SOS'; a.setAttribute('aria-label', RECURSOS.sos); return a;
}
