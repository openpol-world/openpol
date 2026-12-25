// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Poisoned data: facts planted to mislead the investigation or blame an innocent person.
import { trios, semelhanca } from '../modulos/letras.js';
import { apontar } from './limites.js';
import { REGRA } from './textos.pt.js';
const agrupa = (l, f) => { const m = new Map(); for (const x of l) { const k = f(x); if (k != null) (m.get(k) ?? m.set(k, []).get(k)).push(x); } return m; };
export function examinarDados(casos) {
  const fatos = casos.flatMap(c => (c.fatos ?? []).map(f => ({ ...f, caso: c.id, ha: (c.abertoHa ?? c.dia) - f.dia, casoDia: c.dia }))), r = [];
  const aponta = (chave, fs, regra, texto, grau) => r.push(apontar({ id: `dado-${regra}-${chave}`, alvo: { tipo: 'dado', refs: fs.map(f => `${f.caso}/${f.id}`) }, regras: [{ regra, texto }], protecao: 'separarDado', grau }));
  for (const f of fatos) { if (f.dia < 1 || f.dia > f.casoDia) aponta(`${f.caso}-${f.id}`, [f], 'impossivel', REGRA.impossivel); if (f.confianca === 'conferido' && !String(f.origem ?? '').trim()) aponta(`${f.caso}-${f.id}`, [f], 'semOrigem', REGRA.semOrigem); }
  for (const [k, l] of agrupa(fatos.filter(f => f.confianca !== 'conferido' && f.origem), f => `${f.origem}|${f.ha}`)) if (l.length >= 5) aponta(k, l, 'enxurrada', REGRA.enxurrada(l.length), 'alto');
  const sinais = fatos.flatMap(f => (f.sinais ?? []).map(s => ({ ...f, k: `${s.tipo}:${String(s.valor).toLowerCase()}` })));
  for (const [k, l] of agrupa(sinais, x => x.k)) { const cs = new Set(l.map(x => x.caso)), os = new Set(l.map(x => x.origem)); if (cs.size > 1 && os.size === 1 && l.every(x => x.confianca !== 'conferido')) aponta(k, l, 'plantado', REGRA.plantado(cs.size), 'alto'); }
  const longos = fatos.filter(f => f.confianca !== 'conferido' && String(f.texto).length > 40).map(f => ({ ...f, t: trios(f.texto) })), usado = new Set();
  for (let i = 0; i < longos.length; i++) { if (usado.has(i)) continue; const g = [i]; for (let j = i + 1; j < longos.length; j++) if (!usado.has(j) && semelhanca(longos[i].t, longos[j].t) > .75) g.push(j); if (g.length >= 4 && new Set(g.map(x => longos[x].origem)).size >= 4) { g.forEach(x => usado.add(x)); aponta(`eco-${i}`, g.map(x => longos[x]), 'eco', REGRA.eco(g.length), 'alto'); } }
  return r;
}
