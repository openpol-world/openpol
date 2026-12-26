// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// All existing modules. To add yours, import it and put it in the list.
import { PAPEIS } from './papeis.js';
import videoFalso from './crimes/video-falso.js';
import contaTomada from './crimes/conta-tomada.js';
import sistemaParado from './crimes/sistema-parado.js';
import odioCoordenado from './crimes/odio-coordenado.js';
import mundo from './paises/mundo.js';
import brasil from './paises/brasil.js';
import portugal from './paises/portugal.js';
import estadosUnidos from './paises/estados-unidos.js';
import reinoUnido from './paises/reino-unido.js';
import espanha from './paises/espanha.js';
import mexico from './paises/mexico.js';
import argentina from './paises/argentina.js';
import colombia from './paises/colombia.js';
import franca from './paises/franca.js';
import alemanha from './paises/alemanha.js';
import india from './paises/india.js';
import conferidos from './paises/conferidos.js';

import { SIGLA, fala } from '../idiomas/tr.js'; import { isolar } from './telefone.js';

const chegando = (verbo, p, t) => t.contato ?? (p.numero ? `${verbo} ${p.numero}` : t.link ?? p.link);
const completar = m => ({ ...m, portas: m.portas.map(p => { const papel = PAPEIS[p.papel ?? p.id] ?? {}; return { ...p, proprio: !!p.quando, quando: p.quando ?? papel.pt, para: p.para ?? papel.para, contato: chegando('Ligue', p, p), en: p.en && { ...p.en, quando: p.en.quando ?? papel.en, contato: chegando('Call', p, p.en) } }; }) });

export const CRIMES = [videoFalso, contaTomada, sistemaParado, odioCoordenado];
export const FEITOS_A_MAO = [brasil, portugal, estadosUnidos, reinoUnido, espanha, mexico, argentina, colombia, franca, alemanha, india];
export const PAISES = [...FEITOS_A_MAO, ...conferidos].map(completar);
export const MUNDO = completar(mundo);
export const MODULOS = [...CRIMES, ...PAISES, MUNDO];
export const crime = id => CRIMES.find(m => m.id === id) ?? null;
export const pais = id => [...PAISES, MUNDO].find(m => m.id === id) ?? null;
export const portaDe = (idPais, id) => pais(idPais)?.portas.find(p => p.id === id) ?? null;
// The single number serves both. The police number counts as ambulance only if the official source says it is one number (`unico`).
const EMERGENCIAS = ['policia', 'ambulancia'], daqui = (idPais, id) => portaDe(idPais, id) ?? (EMERGENCIAS.includes(id) ? portaDe(idPais, 'unico') : null);
/** The other numbers of the same subject: the one for mobile phones, for landlines, for another city. Each is a door of its own, with `papel`, because nobody can tap a number inside a sentence. */
const outrosDe = (idPais, id) => (pais(idPais)?.portas ?? []).filter(p => p.papel === id);
/** The same, without leaving the person with nowhere to go: what is missing in the country comes from the world list. Except the emergency: a number from another place saves nobody, and the screen says it is missing. */
export const chegar = (idPais, id) => pais(idPais) && (daqui(idPais, id) ?? (EMERGENCIAS.includes(id) ? null : portaDe('mundo', id)));
/** Everything that answers for this subject in the country, the main one first */
export const todosDe = (idPais, id) => { const p = chegar(idPais, id); return p ? [p, ...outrosDe(idPais, id)] : []; };
/** They asked for the ambulance and the country is on the list, but without that number checked? The screen has to say so. */
export const semAmbulancia = (idPais, ids) => ids.includes('ambulancia') && !!pais(idPais) && !chegar(idPais, 'ambulancia');
export const portasPara = (idPais, idCrime) => { const m = pais(idPais); return !m ? [] : [...m.portas, ...MUNDO.portas.filter(p => !portaDe(idPais, p.id))].filter(p => p.para.includes(idCrime)).sort((a, b) => !a.conferido - !b.conferido); };
export const faltam = idPais => Object.keys(PAPEIS).filter(id => PAPEIS[id].falta && !daqui(idPais, id));

/** Dial only digits, a leading +, * and #. Without * and #, *4141 would become another number. Write # as %23 or the address ends at it. */
export const discavel = numero => numero.replace(/[^\d+*#]/g, '').replaceAll('#', '%23');
/** A contact ready for the screen, in the language asked for: { id, para, nome, numero, link, contato, prazo, alcance, nota, fonte, conferido }. `alcance` is where, or for whom, the number does not work: it always goes next to it. Phone numbers come out already locked, by telefone.js. */
export const cartaoDe = (p, lingua = SIGLA) => {
  const en = { ...p, ...p.en }, t = lingua === 'pt' ? p : lingua === 'en' ? en : Object.fromEntries(['quando', 'nome', 'prazo', 'alcance', 'como'].map(k => [k, fala(p[k], en[k], lingua)]).concat([['link', en.link], ['contato', p.numero && en.contato === `Call ${p.numero}` ? `${fala('Ligue', 'Call', lingua)} ${p.numero}` : fala(p.contato, en.contato, lingua)]]));
  const diz = x => isolar(x, lingua); return { id: p.id, proprio: p.proprio, para: diz(t.quando), nome: diz(t.nome), numero: diz(p.numero), link: t.link, contato: diz(t.contato), prazo: diz(t.prazo), alcance: diz(t.alcance), nota: diz(t.como), fonte: p.fonte, conferido: p.conferido }; };
/** All the contacts of the country itself, as cards. Each number has its own */
export const contatosDe = (idPais, lingua = SIGLA) => (pais(idPais)?.portas ?? []).map(p => cartaoDe(p, lingua));
/** The cards of these subjects. When one number serves two subjects, there is one card only, with both in `assuntos` and `ids`. When one subject has two numbers, there are two cards in a row: the second carries `outro`, and answers to the id of the subject. */
export function juntar(idPais, ids, lingua = SIGLA) {
  const lista = [];
  for (const id of ids) for (const p of todosDe(idPais, id)) {
    const c = { ...cartaoDe(p, lingua), ...(p.papel && { id, outro: true }) }, assunto = (p.papel ?? p.id) === id ? c.para : fala(PAPEIS[id].pt, PAPEIS[id].en, lingua), chave = c.numero ? discavel(c.numero) : c.link ?? c.nome, igual = lista.find(x => x.chave === chave);
    if (!igual) lista.push({ ...c, chave, ids: [id], assuntos: [assunto] }); else if (id !== 'unico') { igual.ids.push(id); if (!igual.assuntos.includes(assunto)) igual.assuntos.push(assunto); if (c.alcance && !igual.alcance?.includes(c.alcance)) igual.alcance = [igual.alcance, c.alcance].filter(Boolean).join('. '); }
  }
  return lista;
}
