// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// A request for the bank or police comes out in two languages when needed: the country's first, the person's below.
import { h } from './tela.js';
import { onde } from '../modulos/onde.js';
import { pais, MUNDO } from '../modulos/indice.js';
import { IDIOMAS } from '../idiomas/lista.js';
const SO_DE_QUEM_VIVE_LA = { us: ['es'] }, temos = new Set(IDIOMAS.map(l => l.sigla)), guardadas = new Map();
export function linguasDeLa(minha, id = onde()) {
  if (id === MUNDO.id) return []; const dali = (pais(id)?.idiomas ?? []).filter(l => !SO_DE_QUEM_VIVE_LA[id]?.includes(l)); if (dali.includes(minha)) return [];
  return [...new Set([...dali.filter(l => temos.has(l)), 'en'])].filter(l => l !== minha);
}
const busca = async (peca, siglas) => { for (const l of siglas) try { return (await import(`./${peca}.${l}.js?inteiro`)).default; } catch { } return null; };
export function daOutra(peca, minha, chegou) {
  const siglas = linguasDeLa(minha); if (!siglas.length) return null; const k = `${peca} ${siglas}`; if (!guardadas.has(k)) { const g = { frases: null, veio: false }; g.espera = busca(peca, siglas).then(f => { g.frases = f; g.veio = true; }); guardadas.set(k, g); }
  const g = guardadas.get(k); if (!g.veio && chegou) g.espera.then(() => g.frases && chegou()); return g.frases;
}
const nome = l => { const n = new Intl.DisplayNames(l, { type: 'language' }).of(l); return n.slice(0, 1).toLocaleUpperCase(l) + n.slice(1); };
export function emDuas(partes) {
  if (partes.length === 1) return { texto: partes[0][1], papel: [h('p.sc-papel', partes[0][1])] };
  const inteiras = partes.map(([l, t]) => [l, `${nome(l)}\n\n${t}`]); return { texto: inteiras.map(p => p[1]).join('\n\n----------\n\n'), papel: inteiras.map(([l, t]) => h('p.sc-papel', { lang: l, dir: 'auto' }, t)) };
}
