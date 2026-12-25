// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The story of a case, one day at a time: newest day first; within the day, the order of the facts.
export function porDia(passos) {
  const dias = []; for (const p of passos) { const d = dias.at(-1); if (d?.dia === p.dia) d.passos.push(p); else dias.push({ dia: p.dia, passos: [p] }); }
  return dias.reverse();
}
