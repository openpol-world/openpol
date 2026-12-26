// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The rooms of the same group, for the strip at the top of a room: moving between them without going back to the start.
import { FRENTES } from './frentes.pt.js';
import { grupo } from './grupos.js';
import { SIGLA } from '../idiomas/tr.js';
// No strip: the Station and the Crisis Office, because whoever asks for help does not need to see the house from the inside; the Forge, because the Core has no room of its own; and the opening, which is for everyone (design/navegacao.md, 6.5.1)
const SEM = ['delegacia', 'ponte', 'forja', 'voz', 'imprensa'], ONDE = { ponte: 'porta/#negocio' };
export function irmas(id) {
  const g = SEM.includes(id) ? null : grupo(id, SIGLA, FRENTES); if (!g || g.abas.length < 2) return null; const pasta = x => FRENTES.find(f => f.id === x).pasta;
  return { nome: g.nome, abas: g.abas.map(a => ({ nome: a.nome, href: `../${ONDE[a.id] ?? (/\.html|\/#/.test(pasta(a.id)) ? pasta(a.id) : `${pasta(a.id)}/`)}`, aqui: a.aberta })) };
}
