// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The world as it was N days ago: only cases already open and facts already known, so the Web forms with no trick.
import { idade } from './sinais.js';
export const haDias = (casos, ha) => casos.filter(c => idade(c) >= ha).map(c => {
  const i = idade(c), fechou = c.estado === 'solucionado' && i - c.dia >= ha;
  return { ...c, abertoHa: i - ha, estado: c.estado === 'solucionado' && !fechou ? 'acao' : c.estado, fatos: c.fatos.filter(f => i - f.dia >= ha), ganchos: c.ganchos.filter(g => i - (g.desde ?? 1) >= ha) };
});
