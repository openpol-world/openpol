// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// A unique mark in each internal copy: a leak shows which copy it came from, not who took it.
// Every member knows the copies are marked: it is in the limits, in plain view.
import { tr } from '../idiomas/tr.js';
import { apontar } from './limites.js';
import { REGRA } from './textos.pt.js';
import { semInvisiveis } from '../modulos/letras.js';
const ZERO = '\u200b', UM = '\u2060', INICIO = '\u2063', LETRAS = 'ABCDEFGHJKMNPQRSTVWXYZ23456789';
async function codigo(segredo, documento, copia) {
  if (typeof segredo !== 'string' || segredo.length < 16) throw new Error('O segredo da marca precisa de pelo menos 16 caracteres.');
  const e = new TextEncoder(), k = await crypto.subtle.importKey('raw', e.encode(segredo), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const b = new Uint8Array(await crypto.subtle.sign('HMAC', k, e.encode(JSON.stringify([documento, copia]))));
  return { bits: [...b.slice(0, 4)].map(x => x.toString(2).padStart(8, '0')).join(''), visivel: [...b.slice(4, 12)].map(x => LETRAS[x % LETRAS.length]).join('') };
}
export async function marcar({ texto, documento, copia, segredo }) {
  const c = await codigo(segredo, documento, copia), fita = INICIO + [...c.bits].map(b => b === '1' ? UM : ZERO).join('');
  let n = 0; const marcado = semInvisiveis(texto).replace(/ /g, e => n++ % 40 === 0 ? e + fita : e);
  return { texto: `${n ? marcado : marcado + fita}\n\n${tr('Cópia')} ${c.visivel}`, visivel: c.visivel };
}
export async function deQualCopia(texto, { documento, copias, segredo }) {
  const fitas = new Set([...String(texto).matchAll(/\u2063([\u200b\u2060]{32})/g)].map(m => [...m[1]].map(c => c === UM ? '1' : '0').join('')));
  for (const copia of copias) {
    const c = await codigo(segredo, documento, copia), camada = fitas.has(c.bits) ? 'invisível' : String(texto).toUpperCase().includes(c.visivel) ? 'visível' : null;
    if (camada) return { copia, camada, ...apontar({ id: `copia-${documento}-${copia}`, alvo: { tipo: 'copia', documento, copia }, regras: [{ regra: 'copia', texto: REGRA.copia }], protecao: 'trocarCopia', grau: 'alto' }) };
  }
  return null;
}
