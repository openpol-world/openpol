// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The initiate's path: six steps, in this order, the same for everyone, the elders included.
import { sortear } from '../nucleo/nucleo.js';
import { identifica } from '../central/turno.js';
export const PASSOS = Object.freeze(['oficio', 'ouvinte', 'aprendiz', 'prova', 'obra', 'juramento']);
export const OFICIOS = Object.freeze(['farol', 'rastro', 'forja', 'voz', 'balanca']);
export const nova = () => ({ oficio: null, notas: {}, mestre: null, tarefas: [], prova: null, obra: null, id: null, nome: null, sentinela: false });

const FEITO = {
  oficio: p => OFICIOS.includes(p.oficio),
  ouvinte: (p, casos) => casos.length > 0 && casos.every(c => c.momentos.every((_, i) => String(p.notas?.[c.id]?.[i] ?? '').trim().length >= 3)),
  aprendiz: p => !!p.mestre && p.tarefas?.includes(p.oficio) && new Set(p.tarefas).size >= 3,
  prova: p => p.prova?.passou === true,
  obra: p => p.obra?.aceita === true,
  juramento: p => p.sentinela === true && !!p.id
};
export function onde(p, casos) { const i = PASSOS.findIndex(k => !FEITO[k](p, casos)); return i < 0 ? 'mestre' : PASSOS[i]; }
export const feito = (p, passo, casos) => { const a = onde(p, casos); return a === 'mestre' || PASSOS.indexOf(passo) < PASSOS.indexOf(a); };
export function exigir(p, passo, casos) { const a = onde(p, casos); if (a !== 'mestre' && PASSOS.indexOf(passo) > PASSOS.indexOf(a)) throw new Error('Ainda não é a hora deste passo.'); }

export function descobrir(respostas) {
  const r = respostas.filter(o => OFICIOS.includes(o)), n = o => r.filter(x => x === o).length;
  return [...new Set(r)].sort((a, b) => n(b) - n(a) || r.indexOf(a) - r.indexOf(b));
}
// Master: a Sentinel of the same craft with at most three apprentices. The system draws, so nobody builds a clique.
export function receberMestre(p, gente, sorteio = sortear) {
  const cheio = id => gente.filter(g => g.formadoPor === id && !g.sentinela).length >= 3, podem = gente.filter(g => g.sentinela && g.oficio === p.oficio && g.id !== p.id && !cheio(g.id));
  if (!podem.length) throw new Error('Nenhum mestre livre neste ofício agora.'); return sorteio(podem.map(g => g.id), 1)[0];
}
// Three evaluators who do not know whose trial it is. The Master never evaluates someone they trained.
export function banca(p, gente, sorteio = sortear) { return sorteio(gente.filter(g => g.sentinela && g.id !== p.mestre && g.id !== p.id).map(g => g.id), 3); }

export const TIPOS_DE_OBRA = Object.freeze(['modulo', 'licao', 'idioma', 'metodo']);
export function avaliarObra({ tipo, titulo, uso, usadaPor }, autor) {
  if (!TIPOS_DE_OBRA.includes(tipo)) return { aceita: false, falta: 'tipo' };
  if (String(titulo ?? '').trim().length < 4) return { aceita: false, falta: 'titulo' };
  if (String(uso ?? '').trim().length < 30) return { aceita: false, falta: 'uso' };
  if (identifica(titulo) || identifica(uso)) return { aceita: false, falta: 'identifica' };
  if (!usadaPor || usadaPor === autor) return { aceita: false, falta: 'outra' };
  return { aceita: true, falta: null };
}

export const FRASES = 5;
export function quemRecebe(p, gente, sorteio = sortear) {
  const m = gente.find(g => g.id === p.mestre), l = m ? [m] : []; for (const id of sorteio(gente.filter(g => g.sentinela && g.id !== p.mestre).map(g => g.id), gente.filter(g => g.sentinela && g.id !== p.mestre).length)) { const g = gente.find(x => x.id === id); if (l.length < 5 && !l.some(x => x.pais === g.pais)) l.push(g); } return l.map(g => g.id);
}
export function jurar(p, { nome, ditas, recebem }, gente, casos) {
  if (p.sentinela) throw new Error('O juramento já foi feito.');
  if (onde(p, casos) !== 'juramento') throw new Error('O juramento vem depois da Prova e da Obra.');
  const q = [...new Set(recebem ?? [])].map(id => gente.find(g => g.id === id)).filter(g => g?.sentinela);
  if (q.length !== 5 || new Set(q.map(g => g.pais)).size !== 5) throw new Error('Cinco Sentinelas de cinco países recebem quem chega.');
  if (!Array.isArray(ditas) || ditas.length !== FRASES || ditas.some((d, i) => d !== i)) throw new Error('As cinco frases são ditas uma a uma.');
  const n = String(nome ?? '').trim(); if (n.length < 2 || n.length > 24 || identifica(n)) throw new Error('Escolha um nome de 2 a 24 letras, que não seja um contato.');
  const maior = Math.max(...gente.map(g => +g.id.slice(2)).filter(Number.isFinite));
  return { ...p, nome: n, id: `S-${maior + 1}`, sentinela: true, recebidoPor: q.map(g => g.id) };
}
// What the Oath gives is the same for all. It does not grow with donations, fame, time in the house or having founded it.
export const PODER = Object.freeze({ parcelas: 1, votos: 1 });
export const poder = p => (p?.sentinela === true ? PODER : Object.freeze({ parcelas: 0, votos: 0 }));

export function linhagem(id, gente) { const de = i => gente.find(g => g.id === i), l = []; for (let g = de(id); g && !l.includes(g); g = de(g.formadoPor)) l.push(g); return l.reverse(); }
export const formados = (id, gente) => gente.filter(g => g.formadoPor === id);
