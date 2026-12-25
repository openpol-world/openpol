// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Coordinated accounts and unusual behavior. Only actions inside the system, only against one's own history.
import { conferirEvento, apontar } from './limites.js';
import { REGRA, ACAO } from './textos.pt.js';
export const JUNTO = Object.freeze({ segundos: 60, votacoes: 5, vezes: .8, contas: 3 });

// Voting the same is opinion and does not count against anyone. What shows up here is voting the same AT THE SAME INSTANT, many times.
export function contasCombinadas(votos, contas = []) {
  votos.forEach(conferirEvento); contas.forEach(conferirEvento);
  const porVotacao = new Map(), par = new Map(), foi = new Map();
  for (const v of votos) { (porVotacao.get(v.votacao) ?? porVotacao.set(v.votacao, []).get(v.votacao)).push(v); (foi.get(v.membro) ?? foi.set(v.membro, new Set()).get(v.membro)).add(v.votacao); }
  for (const l of porVotacao.values()) { l.sort((a, b) => a.segundos - b.segundos); for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length && l[j].segundos - l[i].segundos <= JUNTO.segundos; j++) if (l[i].escolha === l[j].escolha && l[i].membro !== l[j].membro) { const k = [l[i].membro, l[j].membro].sort().join('|'); par.set(k, (par.get(k) ?? 0) + 1); } }
  const liga = new Map();
  const raiz = x => { while (liga.has(x)) x = liga.get(x); return x; };
  const presos = new Map();
  for (const [k, n] of par) { const [a, b] = k.split('|'), comuns = [...foi.get(a)].filter(v => foi.get(b).has(v)).length; if (n >= JUNTO.votacoes && n / comuns >= JUNTO.vezes) { const x = raiz(a), y = raiz(b); if (x !== y) liga.set(y, x); for (const m of [a, b]) presos.set(m, Math.max(presos.get(m) ?? 0, n)); } }
  const grupos = new Map(); for (const m of presos.keys()) { const r = raiz(m); (grupos.get(r) ?? grupos.set(r, []).get(r)).push(m); }
  const ficha = new Map(contas.map(c => [c.membro, c]));
  return [...grupos.values()].filter(g => g.length >= JUNTO.contas).map(g => {
    const f = g.map(m => ficha.get(m)).filter(Boolean), regras = [{ regra: 'sincronia', texto: REGRA.sincronia(g.length, Math.min(...g.map(m => presos.get(m)))) }];
    const dias = f.map(x => x.entrouDia); if (f.length === g.length && Math.max(...dias) - Math.min(...dias) <= 7) regras.push({ regra: 'entrada', texto: REGRA.entrada });
    if (f.length === g.length && new Set(f.map(x => x.padrinho)).size === 1 && f[0].padrinho) regras.push({ regra: 'padrinho', texto: REGRA.padrinho });
    return apontar({ id: `contas-${g.sort()[0]}`, alvo: { tipo: 'contas', membros: g }, regras, protecao: 'recontarSemPressa', grau: regras.length > 1 ? 'alto' : 'olhar' });
  });
}
const meio = l => { const s = [...l].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
// Compares each person only with themselves. Those with little history are not evaluated.
export function foraDoComum(eventos, hoje, { historico = 10, vezes = 5, piso = 20 } = {}) {
  eventos.forEach(conferirEvento); const m = new Map();
  for (const e of eventos) { const p = m.get(e.membro) ?? m.set(e.membro, { dias: new Set(), conta: new Map(), fora: 0 }).get(e.membro); p.dias.add(e.dia); const k = `${e.acao}|${e.dia}`; p.conta.set(k, (p.conta.get(k) ?? 0) + 1); if (e.dia === hoje && e.acao === 'abrirCaso' && e.doTurno === false) p.fora++; }
  const r = [];
  for (const [membro, p] of m) {
    const antes = [...p.dias].filter(d => d < hoje); if (antes.length < historico) continue; const regras = [];
    for (const [acao, nome] of Object.entries(ACAO)) { const h = p.conta.get(`${acao}|${hoje}`) ?? 0, comum = meio(antes.map(d => p.conta.get(`${acao}|${d}`) ?? 0)); if (h >= piso && h >= vezes * Math.max(comum, 1)) regras.push({ regra: 'volume', texto: REGRA.volume(nome, h, comum) }); }
    if (p.fora >= 10) regras.push({ regra: 'fora', texto: REGRA.fora(p.fora) });
    if (regras.length) r.push(apontar({ id: `membro-${membro}`, alvo: { tipo: 'membro', membro }, regras, protecao: 'pedirSegundaPessoa', grau: regras.length > 1 ? 'alto' : 'olhar' }));
  }
  return r;
}
