// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP in the Station's "Talk live": the face (design/pecas/neocop.js) and the voice (voz-dele.js) come in here, and only here.
// What the person says first goes through the Station's danger reading. The consent (ia.js) mentions ElevenLabs before the yes and offers reading only.
import { ENDERECO } from '../atendente/endereco.js';

export async function vestirNeocop(endereco = ENDERECO, doc = globalThis.document) {
  if (!endereco) return null;
  try {
    const [{ neocop }, { default: textos }, { criarVozDele }] = await Promise.all([import('../design/pecas/neocop.js'), import('../design/pecas/neocop.pt.js'), import('./voz-dele.js')]);
    const folha = doc.createElement('link'); folha.rel = 'stylesheet'; folha.href = new URL('../design/pecas/neocop.css', import.meta.url).href; doc.head.append(folha);
    return { rosto: o => neocop({ textos, ...o }), criarVoz: criarVozDele };
  } catch { return null; }
}
export const NEOCOP = await vestirNeocop();
