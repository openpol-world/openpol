// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The NOWPayments frame (346 by 623), to donate with another coin without leaving our page. Its address lives in publicacao.js.
// It is only born after a tap: until then, NOWPayments does not know the person was here. Changing tabs or closing the window takes the frame off the page.
// Only a page with permission opens that address (frame-src, in gerar.mjs): the ones that have the contribute button. The key in the address is the public one, made to stay on the page. No other key of that account enters the project.
import { el } from '../teia/pecas.js';
import { PUBLICACAO } from './publicacao.js';
// The frame is confined: it runs and opens the payment window, but does not touch our page or take the visitor anywhere else. And it is not told where the person came from.
export const quadro = titulo => { const q = el('iframe', { title: titulo, width: 346, height: 623 }); q.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox'); q.referrerPolicy = 'no-referrer'; q.allow = 'clipboard-write'; q.src = PUBLICACAO.outraMoeda; return q; };
