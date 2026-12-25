// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The seats of the Council: eleven to begin with. Five elected, one per craft, five drawn by lot, and the founders' seat. One year, no second term in a row. And the way to remove someone.
// It grows with the community. The elected seats are always split equally among the five crafts.
// The first five drawn stay for six months only. So a part changes every six months, never all of them at once.
// The founders' seat is anonymous and permanent. It has one vote, like the others, and that vote breaks a tie. It has no veto. It leaves only if every other seat says yes.
import { OFICIOS, sortear } from '../nucleo/nucleo.js';
import { Urna } from './urna.js';
import { minimoDeVotos } from './acordo.js';
export const CADEIRAS = Object.freeze({ eleitas: 5, sorteadas: 5, ancioes: 1, regioes: 4, porOrganizacao: 2, meses: 12, mesesDoPrimeiroSorteio: 6 });
export const CRESCE = Object.freeze([[1000, 10, 10], [0, CADEIRAS.eleitas, CADEIRAS.sorteadas]]);
/** The size of the Council follows the number of members on the day the election or draw opens: no seat appears or disappears mid-term. */
export function tamanho(membros = 0) { const [, eleitas, sorteadas] = CRESCE.find(([n]) => membros >= n) ?? CRESCE.at(-1); return { eleitas, sorteadas, total: eleitas + sorteadas + CADEIRAS.ancioes, porOficio: eleitas / Object.keys(OFICIOS).length }; }
/** A craft's seats go to the most voted in a closed ballot box. Whoever got no votes does not get in. Ties are settled by the draw. */
export function maisVotados(urna, quantas = 1, sorteio = sortear) { const n = urna.contar(); if (!n) throw new Error('Esta votação ainda está aberta.'); const nomes = Object.keys(n).filter(id => n[id] > 0), vez = sorteio(nomes, nomes.length); return nomes.sort((a, b) => n[b] - n[a] || vez.indexOf(a) - vez.indexOf(b)).slice(0, quantas); }
/** The founders' seat, as it appears in every list. It has no name: the public knows the seat, not who sits in it. */
export const DOS_ANCIOES = Object.freeze({ pessoa: Object.freeze({ id: 'ancioes' }), como: 'ancioes' });
export const trocas = (vezes = 4) => Array.from({ length: vezes }, (_, i) => ({ mes: CADEIRAS.mesesDoPrimeiroSorteio * (i + 1), como: i % 2 ? 'eleita' : 'sorteada', quantas: i % 2 ? CADEIRAS.eleitas : CADEIRAS.sorteadas }));
const contaOrg = lista => { const n = new Map(); for (const p of lista) if (p.organizacao) n.set(p.organizacao, (n.get(p.organizacao) ?? 0) + 1); return n; };
const livre = (p, dentro) => !p.organizacao || (contaOrg(dentro).get(p.organizacao) ?? 0) < CADEIRAS.porOrganizacao;
// Five people from at least four regions of the world. The draw order decides, and a repeated region is skipped only when the seats left are needed to reach four. Whoever served last term rests.
export function sortearCadeiras({ gente, eleitos = [], anteriores = [], ocupadas = [], quantas = CADEIRAS.sorteadas, sorteio = sortear }) {
  const fora = new Set([...eleitos, ...ocupadas].map(p => p.id).concat(anteriores)), podem = gente.filter(p => p.sentinela === true && p.regiao && !fora.has(p.id)), saiu = [], regioes = new Set(ocupadas.map(p => p.regiao));
  for (const p of sorteio(podem, podem.length)) { if (saiu.length === quantas) break; const cabe = CADEIRAS.regioes - new Set([...regioes, p.regiao]).size <= quantas - saiu.length - 1; if (cabe && livre(p, [...eleitos, ...ocupadas, ...saiu])) { saiu.push(p); regioes.add(p.regiao); } }
  if (saiu.length < quantas) throw new Error('Não há gente de regiões diferentes para este sorteio.'); return saiu;
}
// Each craft elects its own seat, and only it votes for it.
export function eleicao({ oficio, gente, candidatos, anteriores = [], registro, id = `cadeira-${oficio}` }) {
  if (!Object.hasOwn(OFICIOS, oficio)) throw new Error('Este ofício não existe.');
  const doOficio = gente.filter(p => p.sentinela === true && p.oficio === oficio), podem = candidatos.filter(c => doOficio.some(p => p.id === c) && !anteriores.includes(c));
  if (podem.length !== candidatos.length) throw new Error('Só se candidata quem é do ofício e não esteve na cadeira no último mandato.');
  return new Urna({ id, gente: doOficio, registro, opcoes: podem });
}
export function conferirCadeiras(lista, anteriores = [], membros = 0) {
  const t = tamanho(membros), oficios = Object.keys(OFICIOS), erros = [], el = lista.filter(c => c.como === 'eleita'), so = lista.filter(c => c.como === 'sorteada');
  if (lista.filter(c => c.como === 'ancioes').length !== CADEIRAS.ancioes) erros.push('A cadeira dos anciões é uma só.');
  if (new Set(lista.map(c => c.pessoa.id)).size !== lista.length) erros.push('A mesma pessoa ocupa duas cadeiras.');
  if (el.length !== t.eleitas || oficios.some(o => el.filter(c => c.pessoa.oficio === o).length !== t.porOficio)) erros.push(t.porOficio === 1 ? 'Cada ofício tem uma cadeira eleita.' : `Cada ofício tem ${t.porOficio} cadeiras eleitas.`);
  if (so.length !== t.sorteadas || new Set(so.map(c => c.pessoa.regiao)).size < CADEIRAS.regioes) erros.push(`As ${t.sorteadas} sorteadas vêm de pelo menos quatro regiões.`);
  if ([...contaOrg(lista.map(c => c.pessoa)).values()].some(n => n > CADEIRAS.porOrganizacao)) erros.push('Uma organização passou de duas cadeiras.');
  if (lista.some(c => anteriores.includes(c.pessoa.id))) erros.push('Ninguém fica dois mandatos seguidos.');
  return erros;
}
/** A vote inside the Council. One vote per seat, signed. The founders' seat votes once, together with the others. */
export const votoDaCupula = ({ id, cadeiras, registro }) => new Urna({ id, gente: cadeiras.map(c => c.pessoa), registro, vota: () => true });
/** Who won. Each seat counts as one. In a tie, the side the founders' seat voted for wins. If it did not vote, or left it blank, a tie changes nothing. */
export function resultadoDaCupula(urna) { const n = urna.contar(); if (!n) throw new Error('Esta votação ainda está aberta.'); const empate = n.sim === n['não'], dela = urna.votos().get(DOS_ANCIOES.pessoa.id); return { ...n, empate, passou: empate ? dela === 'sim' : n.sim > n['não'] }; }
/** The vote that can remove the founders' seat. Every other seat votes, and it does not. */
export const saidaDosAncioes = ({ id, cadeiras, registro }) => votoDaCupula({ id, cadeiras: cadeiras.filter(c => c.como !== 'ancioes'), registro });
/** It leaves only if every other seat said yes: ten today, twenty when there are 21. A missing seat, a blank or a no, and it stays. An empty seat also counts as missing. `membros` is the number of members on the day that Council’s election opened, as in tamanho. */
export function ancioesSaem(urna, membros = 0) { const n = urna.contar(); if (!n) throw new Error('Esta votação ainda está aberta.'); return n.sim === tamanho(membros).total - CADEIRAS.ancioes; }
// Removing someone from a seat: warning, time to change, second warning, time, and then the same people who chose them vote.
// The vote lasts three days and needs the same minimum number of votes as a rule change.
export const SAIDA = Object.freeze({ assinaturas: 3, espera: 14, votacao: 3 });
export const papelDeAviso = (saida, n, motivo, mudar) => ['aviso', saida, n, motivo, mudar], papelDeResposta = (saida, texto) => ['resposta', saida, texto];
export class Saida {
  #avisos = []; #resposta = null; #urna;
  constructor({ id, cadeira, gente, registro }) {
    if (cadeira.como === 'ancioes') throw new Error('A cadeira dos anciões só sai se todas as outras disserem sim.');
    this.id = id; this.cadeira = cadeira; this.registro = registro;
    this.quem = gente.filter(p => p.sentinela === true && p.id !== cadeira.pessoa.id && (cadeira.como === 'sorteada' || p.oficio === cadeira.pessoa.oficio)); // whoever is leaving does not vote on their own removal
    this.#urna = new Urna({ id, gente: this.quem, registro });
  }
  get avisos() { return structuredClone(this.#avisos); }
  get resposta() { return this.#resposta; }
  async avisar(papeis, dia) {
    const n = this.#avisos.length + 1; if (n > 2) throw new Error('Os dois avisos já foram dados.');
    if (n === 2 && dia < this.#avisos[0].dia + SAIDA.espera) throw new Error(`Ainda há tempo para mudar. Faltam ${this.#avisos[0].dia + SAIDA.espera - dia} dias.`);
    const quem = new Set(); let motivo, mudar;
    for (const p of papeis) {
      const g = await this.registro.conferir(p), [onde, id, qual, m, o] = p.assunto ?? [];
      if (onde !== 'aviso' || id !== this.id || qual !== n) throw new Error('Este papel é de outro assunto.');
      if (!this.quem.some(x => x.id === g.id)) throw new Error('Quem avisa é quem escolheu.');
      motivo ??= m; mudar ??= o; if (m !== motivo || o !== mudar) throw new Error('Todos assinam o mesmo texto.'); quem.add(g.id);
    }
    if (quem.size < SAIDA.assinaturas) throw new Error(`São precisas ${SAIDA.assinaturas} pessoas para avisar.`);
    if (String(motivo).trim().length < 20 || String(mudar).trim().length < 20) throw new Error('Diga o que aconteceu e o que precisa mudar.');
    this.#avisos.push({ dia, motivo, mudar }); return n;
  }
  async responder(papel) { const g = await this.registro.conferir(papel), [onde, id, texto] = papel.assunto; if (g.id !== this.cadeira.pessoa.id || onde !== 'resposta' || id !== this.id) throw new Error('A resposta é de quem está na cadeira.'); this.#resposta = String(texto).trim(); }
  abreEm() { return this.#avisos.length === 2 ? this.#avisos[1].dia + SAIDA.espera : null; }
  async votar(papel, dia) { const d = this.abreEm(); if (d === null) throw new Error('Sem dois avisos, não há votação.'); if (dia < d) throw new Error(`Ainda há tempo para mudar. Faltam ${d - dia} dias.`); if (dia >= d + SAIDA.votacao) throw new Error('O prazo desta votação acabou.'); return this.#urna.votar(papel); }
  terminar() { const s = this.#urna.fechar().situacao(), n = this.#urna.contar(), veio = s.vieram >= Math.max(SAIDA.assinaturas, minimoDeVotos(s.podem)); return { sai: veio && n.sim > n['não'], ...n, veio }; }
}
