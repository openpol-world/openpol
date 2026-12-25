// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Simple, visible rules. Each hypothesis says what would prove it and what would knock it down.
import { FORTES } from './sinais.js';
import { HIPOTESE } from './textos.pt.js';

export function levantar(teia, casos) {
  const caso = new Map(casos.map(c => [c.id, c])), r = [];
  const nova = (regra, ids, sinais, ctx) => {
    const base = sinais.flatMap(s => s.ocorrencias.filter(o => ids.includes(o.caso)));
    r.push({ id: `h-${regra}-${sinais[0].id}-${ctx.crime ?? 'ponte'}`, regra, casos: ids, sinais, crimes: ctx.crimes ?? [ctx.crime], base, estado: 'aberta', ...HIPOTESE[regra]({ ...ctx, n: ids.length, tipo: sinais[0].tipo }) });
  };
  for (const f of teia.familias) {
    const sf = teia.sinais.filter(s => f.sinais.includes(s.id));
    for (const crime of new Set(f.casos.map(i => caso.get(i).crime))) {
      const ids = f.casos.filter(i => caso.get(i).crime === crime);
      const dentro = sf.map(s => ({ ...s, casos: s.casos.filter(i => ids.includes(i)) })).filter(s => s.casos.length > 1); if (!dentro.length) continue;
      const presos = [...new Set(dentro.flatMap(s => s.casos))], tem = t => dentro.some(s => t.includes(s.tipo));
      nova(tem(FORTES) ? 'mesma-mao' : tem(['site', 'arquivo', 'metodo']) ? 'mesmo-kit' : 'texto-igual', presos, dentro, { crime });
    }
  }
  for (const s of teia.sinais) {
    const crimes = [...new Set(s.casos.map(i => caso.get(i).crime))];
    if (crimes.length > 1 && !s.comum && FORTES.includes(s.tipo)) nova('ponte', s.casos, [s], { crimes });
  }
  for (const s of teia.sinais) if (s.comum) nova('servico-comum', s.casos, [s], { crimes: [...new Set(s.casos.map(i => caso.get(i).crime))] });
  return r;
}
