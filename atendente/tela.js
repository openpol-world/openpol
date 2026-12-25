// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Checks again what the AI asked to show, because it is the screen of the person attacked.
import { DADOS } from './listas.js';

export const paisCerto = id => (Object.hasOwn(DADOS.alcance, id) ? id : 'mundo');

// The steps of these situations say to take a screenshot. With a child or teenager, that may be an image nobody should copy.
const SEM_FOTO = ['chantagem', 'video-falso'];
export function telaCerta(x, idPais) {
  if (!x || typeof x !== 'object') return null;
  const { perigos, passos, alcance } = DADOS, ha = alcance[paisCerto(idPais)];
  const perigo = Object.hasOwn(perigos, x.perigo) ? x.perigo : 'nenhum', crianca = perigo === 'crianca';
  const quem = crianca ? (x.quem === 'outra' ? 'outra' : 'propria') : ['propria', 'outra'].includes(x.quem) ? x.quem : 'nenhuma'; // when in doubt, treat the speaker as possibly a minor
  const situacao = Object.hasOwn(passos, x.situacao) && !(crianca && SEM_FOTO.includes(x.situacao)) ? x.situacao : null;
  const passo = situacao && Number.isInteger(x.passo) && x.passo >= 0 && x.passo < passos[situacao] ? x.passo : null;
  const pedidos = (Array.isArray(x.contato) ? x.contato : []).filter(c => ha.includes(c)).slice(0, 3);
  const urgentes = perigo === 'nenhum' ? [] : pedidos.filter(c => ['ambulancia', 'policia', 'escuta'].includes(c));
  const contato = [...new Set([...urgentes, ...perigos[perigo], ...pedidos])].filter(c => ha.includes(c));
  return perigo === 'nenhum' && !situacao && !contato.length ? null : { perigo, quem, situacao, passo, contato };
}
