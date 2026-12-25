// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The brake, on two levels: one person puts the AI in safe mode (it does not act on its own), and what already protected someone continues.
// Stopping for good, or bringing it back, needs three people from three crafts. So nobody alone takes down everyone's protection.
import { OFICIOS } from '../nucleo/nucleo.js';
const texto = (t, erro) => { const v = String(t ?? '').trim(); if (v.length < 15) throw new Error(erro); return v; };
export const papelDeFreio = motivo => ['freio', motivo], papelDeParar = motivo => ['parar', motivo], papelDeReligar = mudou => ['religar', mudou];
// The same reason means the same words, in any order, ignoring accents, punctuation, capitals and words of up to three letters.
const palavras = t => [...new Set(String(t).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])], miolo = t => { const p = palavras(t), l = p.filter(x => x.length > 3); return (l.length ? l : p).sort().join(' '); };
/** Undone brakes: the person pulled it, and three turned it back on. If in between three decided to stop for good, their brake was confirmed. */
export function desfeitos(historia) {
  const lista = []; let aberto = null;
  for (const e of historia) { if (e.t === 'freio') aberto = e; else if (e.t === 'parar') aberto = null; else if (e.t === 'religar') { if (aberto) lista.push({ membro: aberto.membro, motivo: aberto.motivo }); aberto = null; } }
  return lista;
}
export async function puxar(nucleo, registro, papel, historia) {
  if (!Array.isArray(historia)) throw new Error('Falta a história do freio.');
  const p = await registro.conferir(papel), [onde, motivo] = papel.assunto ?? [];
  if (onde !== 'freio') throw new Error('Este papel é de outro assunto.'); if (p.sentinela !== true) throw new Error('O freio é das Sentinelas.');
  if (nucleo.modo !== 'livre') throw new Error('O freio já foi puxado.');
  texto(motivo, 'Diga por que frear. Todos vão ler.');
  if (desfeitos(historia).some(d => d.membro === p.id && miolo(d.motivo) === miolo(motivo))) throw new Error('Você já puxou o freio por este motivo, e três pessoas religaram. Diga o que mudou, ou deixe outra pessoa puxar.');
  nucleo.frear(p.oficio, motivo.trim()); return { t: 'freio', oficio: p.oficio, motivo: motivo.trim(), membro: p.id };
}
async function tres(registro, papeis, assunto, erro) {
  const gente = new Map(); let dito;
  for (const x of papeis) { const p = await registro.conferir(x), [onde, t] = x.assunto ?? []; if (onde !== assunto) throw new Error('Este papel é de outro assunto.'); if (p.sentinela !== true) throw new Error('Só Sentinelas assinam isto.'); dito ??= t; if (t !== dito) throw new Error('Todos assinam o mesmo texto.'); gente.set(p.id, p.oficio); }
  dito = texto(dito, erro); const oficios = [...new Set(gente.values())].filter(o => Object.hasOwn(OFICIOS, o));
  if (oficios.length < 3) throw new Error('São precisos três ofícios diferentes.'); return { oficios, dito };
}
export async function parar(nucleo, registro, papeis) {
  if (nucleo.parado) throw new Error('A IA já está parada.');
  const { oficios, dito } = await tres(registro, papeis, 'parar', 'Diga por que parar de vez. Todos vão ler.'); nucleo.parar(oficios, dito); return { t: 'parar', oficios, motivo: dito };
}
export async function religar(nucleo, registro, papeis) {
  if (nucleo.modo === 'livre') throw new Error('O freio não foi puxado.');
  const { oficios, dito } = await tres(registro, papeis, 'religar', 'Diga o que mudou desde que o freio foi puxado.');
  nucleo.religar(oficios); nucleo.diario.anotar({ quem: 'Conselho', oque: 'disse o que mudou', motivo: dito }); return { t: 'religar', oficios, mudou: dito };
}
