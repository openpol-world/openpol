// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The agreement: changing a rule needs at least half of each side that voted, not just a majority; sides are people who tend to vote differently.
export const REGRA = Object.freeze({ raiz: 1.5, minimoDoLado: 1 / 5, historia: 4, discordancia: .5, metade: .5 });
// The minimum number of votes grows slowly so a big house does not get stuck: 1.5 times the square root of those who can vote. 100 people: 15. 10 thousand: 150.
export const minimoDeVotos = podem => Math.min(podem, Math.ceil(REGRA.raiz * Math.sqrt(podem)));
const valor = { sim: 1, 'não': -1 };
export function lados(historico) {
  const veio = new Map(); for (const h of historico) for (const [m, v] of h.votos) if (valor[v]) veio.set(m, (veio.get(m) ?? 0) + 1);
  const gente = [...veio].filter(([, n]) => n >= REGRA.historia).map(([m]) => m).sort(), um = { divide: false, a: new Set(), b: new Set() };
  if (gente.length < 5) return um;
  const bruto = gente.map(m => historico.map(h => valor[h.votos.get(m)] ?? 0)), media = historico.map((_, j) => { const c = bruto.map(l => l[j]).filter(Boolean); return c.length ? c.reduce((s, x) => s + x, 0) / c.length : 0; });
  const x = bruto.map(l => l.map((v, j) => v ? v - media[j] : 0)), escala = (p, q) => p.reduce((s, v, i) => s + v * q[i], 0), tamanho = v => Math.sqrt(escala(v, v));
  // The direction in which people split the most, found by repetition. No randomness: the same history must always give the same result.
  let eixo = x.reduce((g, l) => tamanho(l) > tamanho(g) + 1e-12 ? l : g); if (tamanho(eixo) < 1e-9) return um;
  for (let k = 0; k < 200; k++) { const p = x.map(l => escala(l, eixo)), novo = eixo.map((_, j) => x.reduce((s, l, i) => s + l[j] * p[i], 0)), t = tamanho(novo); if (t < 1e-12) return um; eixo = novo.map(v => v / t); }
  const a = [], b = []; x.forEach((l, i) => { const p = escala(l, eixo); if (p > 1e-9) a.push(i); else if (p < -1e-9) b.push(i); });
  if (Math.min(a.length, b.length) < gente.length * REGRA.minimoDoLado) return um;
  // They are only two real sides if, in the votes where both came, they disagreed more than they agreed.
  let juntos = 0, contra = 0; for (const i of a) for (const j of b) bruto[i].forEach((v, k) => { if (v && bruto[j][k]) { juntos++; if (v !== bruto[j][k]) contra++; } });
  if (!juntos || contra / juntos <= REGRA.discordancia) return um;
  return { divide: true, a: new Set(a.map(i => gente[i])), b: new Set(b.map(i => gente[i])), discordam: contra / juntos };
}
const parte = votos => { const sim = votos.filter(v => v === 'sim').length, nao = votos.filter(v => v === 'não').length; return { sim, nao, parte: sim + nao ? sim / (sim + nao) : 0 }; };
// A common matter is decided by majority of those who voted. The minimum of votes and the two sides are only for changing a rule.
export function apurar(votos, podem, l, { regra = true } = {}) {
  const todos = parte([...votos.values()]), quorum = votos.size >= (regra ? minimoDeVotos(podem) : 1), maioria = todos.sim > todos.nao;
  const deCada = regra && l.divide ? [l.a, l.b].map(s => parte([...votos].filter(([m]) => s.has(m)).map(([, v]) => v))) : [];
  const acordo = deCada.every(d => d.sim + d.nao === 0 || d.parte >= REGRA.metade); // a side that did not come, or came only with blanks, does not veto: disappearing cannot block the house
  const falta = !quorum ? 'gente' : !maioria ? 'maioria' : !acordo ? 'acordo' : null;
  return { passou: falta === null, falta, quorum, maioria, acordo, todos, lados: deCada };
}
