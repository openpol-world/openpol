// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Which country the person is in, from the device time zone and browser language region, with no network. Nothing leaves the device.
// Do not use the internet address: finding the country from it would mean sending the person's address to someone.
// When in doubt, never choose silently: ask, with the likely ones first. A number from another country saves no one.
import { SIGLA, fala } from '../idiomas/tr.js';
import { PAISES, MUNDO, pais } from './indice.js';
import DIVIDIDOS from './divididos.js';
const LUGAR = 'openpol-pais', porFuso = new Map(PAISES.flatMap(p => p.fusos.map(f => [f, p.id]))); let escolhido = null;
const nossoFuso = () => Intl.DateTimeFormat().resolvedOptions().timeZone, nossasLinguas = () => globalThis.navigator?.languages ?? [];
const regiao = (lingua, supor) => { try { const l = new Intl.Locale(lingua), r = (supor ? l.maximize() : l).region; return /^[A-Z]{2}$/.test(r) ? r : null; } catch { return null; } };
const unicos = l => [...new Set(l.filter(Boolean))];
export function lugar(fuso = nossoFuso(), linguas = nossasLinguas()) {
  const grupo = DIVIDIDOS[fuso]?.split(' '), regioes = unicos(linguas.map(l => regiao(l)));
  if (grupo) { const dentro = regioes.filter(r => grupo.includes(r)); if (dentro.length === 1 && regioes[0] === dentro[0]) return { certo: true, sigla: dentro[0], provaveis: [] }; }
  else if (porFuso.has(fuso)) return { certo: true, sigla: porFuso.get(fuso).toUpperCase(), provaveis: [] };
  else if (/^(?!Etc\/)\w+\//.test(fuso ?? '')) return { certo: true, sigla: null, provaveis: [] };
  const daLingua = unicos([...regioes, ...linguas.map(l => regiao(l, true))]), g = grupo ?? [];
  return { certo: false, sigla: null, provaveis: unicos([...daLingua.filter(r => g.includes(r)), ...g, ...daLingua]).map(r => r.toLowerCase()).filter(id => id !== MUNDO.id && pais(id)) };
}
/** Return a listed country only when the device makes it clear. When in doubt, or off the list, 'mundo'. */
export const palpite = (fuso, linguas) => { const id = lugar(fuso, linguas).sigla?.toLowerCase(); return id && pais(id) ? id : MUNDO.id; };
const guardado = () => { if (escolhido) return escolhido; try { const g = sessionStorage.getItem(LUGAR); if (pais(g)) return g; } catch { } return null; };
export const onde = () => guardado() ?? palpite();
export const duvida = () => !guardado() && !lugar().certo;
export function mudar(id) { if (!pais(id)) return; escolhido = id; try { sessionStorage.setItem(LUGAR, id); } catch { } }
export const nomeDoPais = (id, lingua = SIGLA) => id === MUNDO.id ? fala(MUNDO.nome, MUNDO.nomeEn, lingua) : new Intl.DisplayNames(lingua, { type: 'region' }).of(id.toUpperCase());
export function nomes(lingua = SIGLA, primeiro = duvida() ? lugar().provaveis : []) {
  const par = id => [id, nomeDoPais(id, lingua)];
  return [...primeiro.map(par), ...PAISES.filter(p => !primeiro.includes(p.id)).map(p => par(p.id)).sort((a, b) => a[1].localeCompare(b[1], lingua)), par(MUNDO.id)];
}
