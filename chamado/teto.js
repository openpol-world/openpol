// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// When the ceiling of the day is used up, NeoCOP says why. The invitation to help is calm, and never reaches someone who is asking for help.
import { riscosDe } from '../conversar/regras.js'; import { IDIOMAS } from '../idiomas/lista.js'; import { descobrir } from '../porta/sinais.js'; import { semHipotese } from '../porta/hipotese.js';
const AJUDA = /\/(porta|ponte|contatos|conversar)(\/|$)/i;

/** The signs of attack and danger in the 14 languages: many people write in their own, with the page open in another. They are only loaded when the person has written something and the ceiling is used up.
 *  The ? asks for the Portuguese even when the page swaps the Portuguese files for the ones in its own language */
const todas = () => Promise.all(IDIOMAS.map(({ sigla }) => import(`../porta/situacoes.${sigla}.js?todas`)));

/** What to do with someone who reached the ceiling: 'perigo' (open the phones, if the last thing they said tells of danger in any language), 'convida' or 'cala'.
 *  It only invites where the contribute button also is, with the panel away from the help, and if nothing the person said looks like an attack, in any of the languages. When in doubt, it does not */
export async function leitura({ botao, caminhos = [], ditos = [], sinais = todas, prazo = 8000 }) {
  const lugar = botao && !caminhos.some(c => AJUDA.test(c)), falas = ditos.filter(t => String(t ?? '').trim()).map(String); if (!falas.length) return lugar ? 'convida' : 'cala';
  let relogio; const risco = (s, i, t) => semHipotese(s.riscosEm(t).map(r => r.id), t, IDIOMAS[i]?.sigla).length > 0; // "if they attack me, who helps me?" is a question, and not danger
  try {
    if (riscosDe(falas[0]).riscos.length) return 'perigo';
    const listas = await Promise.race([sinais(), new Promise((_, nao) => { relogio = setTimeout(nao, prazo); })]);
    if (listas.some((s, i) => risco(s, i, falas[0]) || descobrir(falas[0], IDIOMAS[i]?.sigla).some(t => risco(s, i, t)))) return 'perigo';
    return lugar && !falas.some(t => riscosDe(t).riscos.length || listas.some((s, i) => risco(s, i, t) || s.sugerir(t))) ? 'convida' : 'cala';
  } catch { return 'cala'; } finally { clearTimeout(relogio); }
}
const el = (nome, props, ...dentro) => { const e = Object.assign(document.createElement(nome), props); e.append(...dentro); return e; };
/** The notice: the reason and the way to help, always. The invitation comes later, in the middle, if it may */
export const avisoDoTeto = (T, vai) => el('div', { className: 'nc-teto' }, el('p', {}, T.p), el('p', {}, el('a', { href: vai('contatos/') }, T.contatos)));
export const convidar = (aviso, T, vai) => aviso.lastElementChild.before(el('p', {}, T.convite), el('a', { className: 'op-botao', href: vai('doar/') }, T.botao));
