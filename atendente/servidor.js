// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Entry point on Cloudflare Workers. Exports only this, as Cloudflare requires: the work is in atender.js.
import { criarAtendente } from './atender.js';

const atendente = criarAtendente();
export default { fetch: (pedido, env) => atendente(pedido, env) };
