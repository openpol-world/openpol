// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import { REPETE, SUGERE } from '../conselho/marco.js';
/** How many hours a task is worth: a number, 0 if any account can repeat it in minutes, or null if agreed beforehand. */
const vale = (id, tamanho) => REPETE.includes(id) ? 0 : SUGERE[tamanho];
const TAMANHO = ['minutos', 'hora', 'dia', 'semana'];
export const todas = frentes => frentes.flatMap(f => f.tarefas.map(([id, titulo, tamanho, quem, pronto]) => ({ id, titulo, tamanho, quem, pronto, horas: vale(id, tamanho), frente: f.id })));
export const de = (frentes, quem) => todas(frentes).filter(t => t.quem.includes(quem)).sort((a, b) => a.quem.indexOf(quem) - b.quem.indexOf(quem) || TAMANHO.indexOf(a.tamanho) - TAMANHO.indexOf(b.tamanho));
