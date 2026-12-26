// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The OpenPOL address, written out, with the copy button. It is one single piece in two places: at the top of Contacts and on the card the NeoCOP projects.
// The page writes the address, reading PUBLICACAO.site. The AI never writes links. Without a published address it returns null, and nothing appears.
//   endereco({ copiar, copiado, naMao }, { mandar: { nome, texto, copiado } })   the sentences come from contribuir.*.js and mais.*.js
import { el } from '../teia/pecas.js';
import { PUBLICACAO, comoSeLe } from './publicacao.js';

export function endereco({ copiar, copiado, naMao }, { mandar = null } = {}) {
  const { site } = PUBLICACAO; if (!site) return null;
  const escrito = el('code', { dir: 'ltr' }, comoSeLe(site)), diz = el('p', { role: 'status' }); let volta = 0;
  // Without permission to copy, the address stays selected, and the screen says what to do
  const copia = async (texto, pronto) => {
    clearTimeout(volta); diz.textContent = '';
    try { await navigator.clipboard.writeText(texto); diz.textContent = pronto; } catch { getSelection().selectAllChildren(escrito); diz.textContent = naMao; }
    volta = setTimeout(() => { diz.textContent = ''; }, 6000);
  };
  // The phone opens the person's own list of conversations. Where that does not exist, the message is copied
  const manda = async () => {
    const tudo = `${mandar.texto}\n${site}`; if (!navigator.share) return copia(tudo, mandar.copiado); // the address goes inside the text: handed over separately, many apps lose it
    try { await navigator.share({ text: tudo }); } catch { /* the person gave up */ }
  };
  return el('div.ch-nosso', escrito, el('div.op-botoes', el('button.op-botao.cheio', { type: 'button', onclick: () => copia(site, copiado) }, copiar), mandar && el('button.op-botao', { type: 'button', onclick: manda }, mandar.nome)), diz);
}
