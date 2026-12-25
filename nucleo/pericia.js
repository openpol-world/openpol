// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Gatekeeper's Forensics: examines the evidence itself; a claim that it was already checked does not pass.
// Outside word can only block. Intelligence does the deep exam; this is the minimum for every action.
export function examinar(caso, prova = [], { acusa = false } = {}) {
  const falta = [], fatos = caso?.fatos ?? [], ids = [...new Set(prova)], achados = ids.map(id => fatos.filter(f => f.id === id));
  if (achados.some(a => a.length === 0)) falta.push('A prova cita um fato que não está no inquérito.');
  if (achados.some(a => a.length > 1)) falta.push('Dois fatos usam o mesmo número. Não dá para saber qual é a prova.');
  const unicos = achados.filter(a => a.length === 1).map(a => a[0]);
  if (unicos.some(f => f.suspeito || f.contestado)) falta.push('A prova usa um fato contestado ou sob suspeita.');
  if (unicos.some(f => f.dia > caso.dia || f.dia < 1)) falta.push('A prova usa um fato com data impossível.');
  if (!unicos.some(f => f.confianca === 'conferido' && f.origem)) falta.push('Falta um fato conferido, com origem.');
  if (acusa && !(caso?.hipoteses ?? []).some(h => h.estado === 'sustentada' && h.prova?.length && h.prova.every(id => ids.includes(id)))) falta.push('Falta uma hipótese sustentada pela prova.');
  return { resistiu: falta.length === 0, falta };
}
