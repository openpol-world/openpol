// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Voting by hours and the handover milestone: 50 people with 12 hours of accepted work, from 10 countries, list open 21+ days; elders do not count.
// The days exist so nobody takes the election in the first hour: everyone who reaches 12 hours before the list closes votes, even if there are more than 50.
// If the 50 people do not arrive in 120 days, counted from the day of the call, we say so in public and the community proposes another way.
export const SEM_MARCO = 120;
export const MARCO = Object.freeze({ pessoas: 50, paises: 10, dias: 21 });
export const DIAS = Object.freeze({ candidatar: 3, votar: 3, sortear: 1, entregar: 5 });
// Member: 12 hours in a year (`entrar`), of accepted work, of donation or of both. Gives one vote, for one year. To continue, 24 hours in that year (`continuar`).
// `hora`: how many dollars count as one hour, the average worth of an hour of work in the world; the math is in GOVERNANCE.md and is redone yearly. Past donors lose nothing: the list keeps hours, not amounts.
// `dias`: whoever joins with work only must deliver on at least three different days. `mesma`: the most that counts from the same repeated task. `pausa`: how many days the vote can wait.
// `meses`: the age the GitHub account must have, on the day the vote opens, to vote with a donation. `folga`: the donation may arrive 10% short, because bitcoin fluctuates. `vence`: in how many hours the donation notice expires.
// `cabe`: votes by donation do not exceed half the votes of those who worked and voted. That is one third of the total.
// `primeiraSoTrabalho`: in the first Council, only those who worked vote. To remove the rule, change it to false and delete its sentence in GOVERNANCE.md: the screens change by themselves.
export const VOTO = Object.freeze({ entrar: 12, continuar: 24, hora: 8, dias: 3, mesma: 6, pausa: 365, meses: 6, folga: .1, vence: 48, cabe: 2, primeiraSoTrabalho: true });
const ANO = 365;
export const SUGERE = Object.freeze({ minutos: .5, hora: 1, dia: 6, semana: null });
// Tasks that any account repeats in five minutes, leaving nothing new in the house, put the name on the list and add no hours. A new task of this kind goes here.
export const REPETE = Object.freeze(['nu4', 'ds1', 'vo2', 'ac1']);
const numero = dia => Date.parse(`${dia}T00:00:00Z`) / 864e5, doacoes = p => p.doou ?? [], conta1 = h => Number.isFinite(h) && h > 0 ? h : 0;
/** Each delivery and donation that adds hours, in day order: [{ dia, horas, trabalho }]. The same repeated task counts at most 6 hours a year. A delivery of big work states the part, so it is not repetition. `com` says what changed: another language, another country. */
export function creditos(p) {
  const feitos = [], usou = new Map();
  for (const t of [...p.trabalhos ?? []].sort((a, b) => numero(a.dia) - numero(b.dia))) {
    if (REPETE.includes(t.tarefa)) continue; const dia = numero(t.dia); let horas = conta1(t.horas);
    if (t.tarefa && !t.parte) { const qual = `${t.tarefa} ${t.com ?? ''}`, antes = usou.get(qual) ?? []; horas = Math.min(horas, Math.max(0, VOTO.mesma - antes.filter(x => x.dia > dia - ANO).reduce((s, x) => s + x.horas, 0))); usou.set(qual, [...antes, { dia, horas }]); }
    if (horas && Number.isFinite(dia)) feitos.push({ dia, horas, trabalho: true });
  }
  for (const d of doacoes(p)) if (conta1(d.horas) && Number.isFinite(numero(d.dia))) feitos.push({ dia: numero(d.dia), horas: d.horas, trabalho: false });
  return feitos.sort((a, b) => a.dia - b.dia);
}
const soma = l => l.reduce((s, x) => s + x.horas, 0), bastaDias = l => new Set(l.map(x => x.dia)).size >= VOTO.dias;
/** How many pause days the person asked for, starting between `de` and `ate`. At most one year. `pausas`: [{ de, ate }] */
const parou = (p, de, ate) => Math.min(VOTO.pausa, (p.pausas ?? []).map(x => [numero(x.de), numero(x.ate)]).filter(([a, b]) => a >= de && a < ate && b > a).reduce((s, [a, b]) => s + b - a, 0));
/** A person's situation on a day. `hoje`: counted since January 1, 1970.
 * `vence`: the day the vote expires, or null for a participant. `horas`: what has been added so far to join or to continue. `pede`: how much is needed.
 * `trabalhador`: has 12 hours of accepted work in a year, on three different days. This is who counts as having worked, even if they completed the rest with money. */
export function situacao(p, hoje) {
  const todos = creditos(p).filter(x => x.dia <= hoje); let vence = null, novas = [];
  // The voting year is over: with 24 hours in it, another begins. Without them, the person goes back to being a participant, and only 12 new hours bring the vote back.
  const passa = dia => { while (vence !== null && dia >= vence) { if (soma(novas) >= VOTO.continuar) { const de = vence; vence = de + ANO; vence += parou(p, de, vence); } else vence = null; novas = []; } };
  for (const x of todos) {
    passa(x.dia); novas.push(x); if (vence !== null) continue;
    novas = novas.filter(n => n.dia > x.dia - ANO); const total = soma(novas);
    if (total < VOTO.entrar || (novas.every(n => n.trabalho) && !bastaDias(novas))) continue;
    vence = x.dia + ANO; vence += parou(p, x.dia, vence); novas = total > VOTO.entrar ? [{ ...x, horas: total - VOTO.entrar }] : [];
  }
  passa(hoje); if (vence === null) novas = novas.filter(n => n.dia > hoje - ANO);
  const feito = todos.filter(x => x.trabalho && x.dia > hoje - ANO - parou(p, hoje - 2 * ANO, hoje + 1));
  return { vence, horas: soma(novas), pede: vence === null ? VOTO.entrar : VOTO.continuar, trabalhador: soma(feito) >= VOTO.entrar && bastaDias(feito) };
}
export function daLista(lista, dia) {
  const hoje = numero(dia), corte = new Date(`${dia}T00:00:00Z`); corte.setUTCMonth(corte.getUTCMonth() - VOTO.meses);
  const trouxe = new Set(lista.filter(p => p.trabalhos.some(t => numero(t.dia) <= hoje)).map(p => p.por?.toLowerCase()));
  return lista.map(p => { const s = situacao(p, hoje), id = p.id.toLowerCase(); return { ...p, ...s, membro: s.vence !== null, nova: !(new Date(`${p.criada}T00:00:00Z`) <= corte), participante: p.trabalhos.some(t => numero(t.dia) <= hoje) || doacoes(p).some(d => numero(d.dia) <= hoje) || (trouxe.has(id) && p.por?.toLowerCase() !== id), trabalhos: p.trabalhos.filter(t => numero(t.dia) <= hoje && !REPETE.includes(t.tarefa) && conta1(t.horas)).map(t => t.oficio) }; });
}
/** Has a vote? Those who worked vote with an account of any age. Those who needed a donation, with an account six months old or more. */
export const vota = p => p.anciao === true || (p.membro === true && (p.trabalhador === true || p.nova === false));
/** Member by work: this is what every role requires. */
export const peloTrabalho = p => p.membro === true && p.trabalhador === true;
/** Who votes in the first election. `certos`: those who worked, and the elders. `outros`: those who needed a donation. If the rule is only for those who worked, there are no `outros`.
 * Without it, at most `cabem` fit; if there are more, an open draw chooses. The elders do not increase the places. */
export function primeiraEleicao(gente, soTrabalho = VOTO.primeiraSoTrabalho) { const podem = gente.filter(vota), certos = podem.filter(p => p.anciao === true || peloTrabalho(p)); return { certos, outros: soTrabalho ? [] : podem.filter(p => !certos.includes(p)), cabem: soTrabalho ? 0 : Math.floor(certos.filter(p => p.anciao !== true).length / VOTO.cabe) }; }
/** Which votes count, in any vote. `votos`: Map(pessoa → voto). `trabalhou`: says whether the person counts as having worked. `ordem`: those who depend on a donation, in the order of the draw held before the vote opens.
 * Those who worked always count. Of the others, at most half that number count, by draw order. Whoever is not in the order does not count. */
export function contam(votos, trabalhou, ordem = []) {
  const deles = [...votos.keys()].filter(trabalhou), outros = [...new Set(ordem)].filter(id => votos.has(id) && !trabalhou(id)).slice(0, Math.floor(deles.length / VOTO.cabe)), quem = new Set([...deles, ...outros]);
  return new Map([...votos].filter(([id]) => quem.has(id)));
}
/** The day the list closes, counted since January 1, 1970: the midnight UTC following the day the milestone was completed. So nobody picks the time. What is accepted afterwards does not count.
 * `lista`: the public one. `aberta`: the day it opened, like '2026-12-24'. Without the milestone, null. Anyone can redo the math. */
export function fechamento(lista, aberta) {
  const abriu = numero(aberta), cedo = abriu + MARCO.dias - 1, texto = d => new Date(d * 864e5).toISOString().slice(0, 10);
  const dias = [...new Set([cedo, ...lista.flatMap(p => [...p.trabalhos, ...doacoes(p)].map(x => numero(x.dia)))])].filter(d => d >= cedo).sort((a, b) => a - b);
  for (const d of dias) if (marco(daLista(lista, texto(d)), d + 1 - abriu).chegou) return d + 1;
  return null;
}
/** `gente`: what `daLista` returns. `dias`: how many days the list has been open. Whoever gives no country counts among the people and not among the countries.
 * The 50 people are members by work. Those who needed a donation do not count here: the milestone measures who builds. */
export function marco(gente, dias = 0) {
  const contam = gente.filter(p => p.anciao !== true && peloTrabalho(p)), paises = new Set(contam.map(p => p.pais).filter(Boolean)).size;
  return { pessoas: contam.length, paises, chegou: contam.length >= MARCO.pessoas && paises >= MARCO.paises && dias >= MARCO.dias };
}
