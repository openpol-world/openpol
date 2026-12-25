// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The first Council: more than half the votes wins each elected seat; otherwise the two most voted go to a second round.
// The list stays open for 21 days or more. With 50 people with 12 hours of accepted work, from 10 countries, it closes and chooses who will lead.
// The list closes at the midnight UTC following the day of the milestone (`fechamento`, in marco.js) and stays visible during the candidacy days: anyone can challenge an account.
// The elders, the five people who started, have one vote each, like everyone else. They do not count toward the milestone, do not run, do not support candidates and do not enter the draw.
// One seat of the eleven is theirs, anonymous and permanent. The election fills the other ten.
import { OFICIOS, sortearAberto } from '../nucleo/nucleo.js';
import { identifica } from '../central/turno.js';
import { CADEIRAS, DOS_ANCIOES, sortearCadeiras } from './cadeiras.js';
import { Urna } from './urna.js';
import { DIAS, MARCO, VOTO, marco, vota, peloTrabalho, primeiraEleicao } from './marco.js';
import { blocoDoSorteio } from './bloco.js';
export const PEDE = Object.freeze({ barram: 4, esticar: 2, segundo: 2, apoios: 5, apoia: 2 });
export const papelDeCandidato = ({ oficio = null, trabalhaPara, interesse }) => ['candidato', oficio, trabalhaPara, interesse], papelDeBarrar = (quem, motivo) => ['barrar', quem, motivo];
export const papelDeApoio = quem => ['apoiar', quem], papelDeContestar = (conta, motivo) => ['contestar', conta, motivo], papelDaResposta = (conta, sai, motivo) => ['responder', conta, sai, motivo];
const CADEIRA = CADEIRAS.eleitas + CADEIRAS.sorteadas;
function emPublico(motivo) { if (String(motivo ?? '').trim().length < 20) throw new Error('Diga o motivo em público.'); if (identifica(motivo)) throw new Error('O motivo não pode expor dado de ninguém.'); return motivo.trim(); }
/** Days are counted since January 1, 1970, and each one starts at midnight UTC, the same all over the world.
 * gente: what `daLista` returns, in marco.js, plus { regiao, jurou, organizacao, anciao }. trabalhos: [craft of each accepted work] */
export class Formacao {
  #candidatos = new Map(); #barrados = new Map(); #urnas = new Map(); #segundo = new Map(); #primeiro = null; #mais = 0; #esticou = 0; #ordem = null; #eleitores = null; #apoios = new Map(); #contestadas = new Map(); #fora = new Map();
  // `reabriu`: the list has already reopened once. There is no second time: the election happens with whoever stayed, so removing accounts cannot delay the handover.
  // `soTrabalho`: only those who worked vote (`VOTO.primeiraSoTrabalho`, in marco.js). Without it, those who needed a donation also vote, up to one third.
  constructor({ gente, registro, aberta, dia, reabriu = false, soTrabalho = VOTO.primeiraSoTrabalho }) {
    if (!marco(gente, dia - aberta).chegou) throw new Error('A lista ainda não chegou ao marco.');
    this.lista = Object.freeze(gente.filter(vota)); this.registro = registro; this.dia = dia; this.reabriu = reabriu; this.soTrabalho = soTrabalho;
  }
  get fimDaLista() { return this.dia * 86400; }
  get #ficam() { return this.lista.filter(p => !this.#fora.has(p.id)); }
  get outros() { const { outros, cabem } = primeiraEleicao(this.#ficam, this.soTrabalho); return { gente: outros.map(p => p.id), cabem }; }
  /** Who votes. null while the draw is missing. If someone leaves the list, the next one of the same draw comes in. */
  get votam() {
    const { certos, outros, cabem } = primeiraEleicao(this.#ficam, this.soTrabalho); if (outros.length <= cabem) return [...certos, ...outros]; if (!this.#ordem) return null;
    const dentro = new Set(this.#ordem.filter(id => !this.#fora.has(id)).slice(0, cabem)); return [...certos, ...outros.filter(p => dentro.has(p.id))];
  }
  /** If those who needed a donation exceed the places, the open draw chooses who votes, using the first bitcoin block mined after the list closed. Those who worked do not enter a draw: they vote. */
  async sortearVotos(blocos) {
    if (this.votam) throw new Error('Cabem todos. Não há o que sortear.'); const { gente, cabem } = this.outros, { escolhidos } = await sortearAberto(gente, gente.length, blocoDoSorteio(blocos, this.fimDaLista).id);
    this.#ordem = Object.freeze(escolhidos); return escolhidos.slice(0, cabem);
  }
  #quem(p) { const x = this.lista.find(g => g.id === p.id); if (!x) throw new Error('Esta pessoa não está na lista.'); if (this.#fora.has(x.id)) throw new Error('Esta conta saiu da lista.'); return x; }
  fase(dia) { const fim = this.#fimDoPrimeiro; if (this.#mais && dia >= fim) { if (dia < fim + this.#mais) return 'segundo'; dia -= this.#mais; } let d = dia - this.dia - this.#esticou; for (const [nome, dura] of Object.entries(DIAS)) { if (d < dura) return nome; d -= dura; } return 'cupula'; }
  #apoiam(id) { return [...this.#apoios].filter(([quem, s]) => s.has(id) && !this.#fora.has(quem)).length; }
  get inscritos() { return [...this.#candidatos.values()].filter(c => !this.#barrados.has(c.id) && !this.#fora.has(c.id)).map(({ id, oficio, trabalhaPara, interesse }) => ({ id, oficio, trabalhaPara, interesse, apoios: this.#apoiam(id) })); }
  get candidatos() { return this.inscritos.filter(c => c.apoios >= PEDE.apoios).map(({ apoios, ...c }) => c); }
  get barrados() { return Object.fromEntries(this.#barrados); }
  get #fimDoPrimeiro() { return this.dia + this.#esticou + DIAS.candidatar + DIAS.votar; }
  async candidatar(papel, dia) {
    const p = this.#quem(await this.registro.conferir(papel)), [onde, oficio, trabalhaPara, interesse] = papel.assunto ?? [];
    if (onde !== 'candidato') throw new Error('Este papel é de outro assunto.'); if (this.fase(dia) !== 'candidatar') throw new Error('O tempo de se candidatar acabou.');
    if (p.anciao === true) throw new Error('Os anciões não se candidatam nem entram no sorteio.');
    if (!peloTrabalho(p)) throw new Error(`São precisas ${VOTO.entrar} horas de trabalho aceito, em ${VOTO.dias} dias diferentes.`); if (!p.jurou) throw new Error('Falta fazer o Juramento.');
    if (oficio !== null && (!Object.hasOwn(OFICIOS, oficio) || !p.trabalhos.includes(oficio))) throw new Error('Quem se candidata tem trabalho aceito no ofício da cadeira.');
    if ([trabalhaPara, interesse].some(t => String(t ?? '').trim().length < 3)) throw new Error('Diga para quem você trabalha e que interesse tem.');
    this.#candidatos.set(p.id, { id: p.id, oficio, trabalhaPara, interesse, pessoa: p }); return this.inscritos.length;
  }
  /** A candidate needs the support of five members by work, and each one supports at most two. So nobody fills the vote or the draw with candidates. */
  async apoiar(papel, dia) {
    const p = this.#quem(await this.registro.conferir(papel)), [onde, quem] = papel.assunto ?? []; if (onde !== 'apoiar') throw new Error('Este papel é de outro assunto.'); if (this.fase(dia) !== 'candidatar') throw new Error('O tempo de apoiar acabou.');
    if (p.anciao === true || !peloTrabalho(p)) throw new Error('Quem apoia é membro pelo trabalho.'); if (quem === p.id) throw new Error('Ninguém apoia a si mesmo.'); if (!this.inscritos.some(c => c.id === quem)) throw new Error('Esta pessoa não é candidata.');
    const s = this.#apoios.get(p.id) ?? new Set(); if (!s.has(quem) && s.size >= PEDE.apoia) throw new Error('Cada pessoa apoia no máximo duas candidaturas.'); this.#apoios.set(p.id, s.add(quem)); return this.#apoiam(quem);
  }
  /** During the candidacy days, anyone can challenge an account on the list, giving a reason. The challenger does not need to be on it. */
  async contestar(papel, dia) {
    await this.registro.conferir(papel); const [onde, conta, motivo] = papel.assunto ?? []; if (onde !== 'contestar') throw new Error('Este papel é de outro assunto.'); if (this.fase(dia) !== 'candidatar') throw new Error('O tempo de contestar acabou.');
    this.#quem({ id: conta }); const texto = emPublico(motivo); this.#contestadas.set(conta, { motivos: [...this.#contestadas.get(conta)?.motivos ?? [], texto], resposta: this.#contestadas.get(conta)?.resposta ?? null });
  }
  /** The elders answer in public, with the reason, before the vote opens. Four of the five sign. Whoever is removed loses the vote, the candidacy and the supports they gave. */
  async responder(papeis, dia) {
    if (this.fase(dia) !== 'candidatar') throw new Error('A resposta vem antes da votação.'); const [conta, sai, motivo, assinam] = await this.#quatro(papeis, 'responder', 'Só os anciões respondem, e só na primeira cúpula.'), x = this.#contestadas.get(conta); if (!x) throw new Error('Ninguém contestou esta conta.');
    x.resposta = { sai: sai === true, motivo, assinam }; if (sai === true) this.#fora.set(conta, motivo); else this.#fora.delete(conta);
  }
  get volta() { return !this.reabriu && !marco(this.#ficam, MARCO.dias).chegou; }
  /** Each challenge is kept with the reasons, the answer and the elders who signed. The elected Council can review. With no answer in time, the account stays on the list, and the silence is also visible. */
  get contestadas() { return structuredClone(Object.fromEntries(this.#contestadas)); }
  async #quatro(papeis, assunto, soEles) {
    const quem = new Set(); let texto; for (const x of papeis) { const p = this.#quem(await this.registro.conferir(x)), [onde, ...resto] = x.assunto ?? []; if (onde !== assunto) throw new Error('Este papel é de outro assunto.'); if (p.anciao !== true) throw new Error(soEles); texto ??= resto; if (JSON.stringify(resto) !== JSON.stringify(texto)) throw new Error('Todos assinam o mesmo texto.'); quem.add(p.id); }
    if (quem.size < PEDE.barram) throw new Error(`São precisos ${PEDE.barram} dos cinco anciões.`); return [...texto.slice(0, -1), emPublico(texto.at(-1)), [...quem]];
  }
  // Four of the five elders can bar someone for a security risk. The reason is public and exposes no one's data.
  async barrar(papeis, dia) {
    if (!['candidatar', 'votar'].includes(this.fase(dia))) throw new Error('Só se barra antes de o primeiro turno terminar.');
    const [alvo, motivo] = await this.#quatro(papeis, 'barrar', 'Só os anciões podem barrar, e só na primeira cúpula.'); if (!this.#candidatos.has(alvo)) throw new Error('Esta pessoa não é candidata.'); this.#barrados.set(alvo, motivo);
  }
  /** Crafts still without a candidate with the five supports: if any remain at the end of the period, or candidates are fewer than seats, three more days open, twice at most. After that, the seat goes to the draw. */
  semCandidato() { return Object.keys(OFICIOS).filter(o => !this.candidatos.some(c => c.oficio === o)); }
  get #falta() { return this.semCandidato().length > 0 || this.candidatos.length < CADEIRA; }
  esticar() { if (!this.#falta) throw new Error('Todas as cadeiras já têm candidato.'); if (this.#esgotou) throw new Error('O prazo já foi esticado duas vezes. A cadeira vazia vai para o sorteio.'); this.#esticou += DIAS.candidatar; }
  get #esgotou() { return this.#esticou >= PEDE.esticar * DIAS.candidatar; }
  // Each person who votes, elders too, votes once for each of the five seats.
  async votar(papel, dia) {
    if (this.fase(dia) === 'segundo') { const s = [...this.#segundo.values()].find(x => x.id === papel.assunto?.[1]); if (!s) throw new Error('Esta votação não existe.'); return s.votar(papel); }
    if (this.fase(dia) !== 'votar') throw new Error('A votação não está aberta.'); const votam = this.votam; if (!votam) throw new Error('Falta sortear quem vota entre as pessoas que precisaram de doação.'); if (this.volta) throw new Error('Com as contas que saíram, a lista ficou abaixo do marco. Ela volta a abrir, uma vez só.'); if (this.#falta && !this.#esgotou) throw new Error('Falta candidato para alguma cadeira.');
    for (const o of Object.keys(OFICIOS)) if (!this.#urnas.has(o) && !this.semCandidato().includes(o)) this.#urnas.set(o, new Urna({ id: `cupula-${o}`, gente: this.#eleitores ??= votam, registro: this.registro, vota: () => true, opcoes: this.candidatos.filter(c => c.oficio === o).map(c => c.id) }));
    const u = [...this.#urnas.values()].find(x => x.id === papel.assunto?.[1]); if (!u) throw new Error('Esta votação não existe.'); return u.votar(papel);
  }
  /** The instant the vote ends, in seconds, including the second round, if any. The draw number must be born after it. */
  get fimDaVotacao() { return (this.#fimDoPrimeiro + this.#mais) * 86400; }
  /** Counts the first round and says who goes to the second: { ofício: [the two most voted] }. Empty means each seat already has someone with more than half the votes.
   * Votes for someone who was barred do not count. A tie for entering the second round is settled with the first bitcoin block after the end of the first one. The two days start on the day the count is made. */
  async apurar(blocos, dia) {
    if (this.#primeiro) throw new Error('O primeiro turno já foi contado.'); if (dia < this.#fimDoPrimeiro) throw new Error('A conta é no dia seguinte ao fim da votação.'); if (!this.#urnas.size) throw new Error('Ninguém votou.');
    const primeiro = {}, vao = {}; for (const [o, u] of this.#urnas) primeiro[o] = Object.entries(u.fechar().contar()).filter(([id]) => !this.#barrados.has(id)).sort((a, b) => b[1] - a[1]);
    for (const [o, l] of Object.entries(primeiro)) {
      const total = l.reduce((a, [, n]) => a + n, 0); if (!total || l[0][1] * 2 > total) continue;
      if (l.length > 2 && l[1][1] === l[2][1]) { const iguais = l.filter(x => x[1] === l[1][1]).map(x => x[0]), { escolhidos } = await sortearAberto(iguais, iguais.length, blocoDoSorteio(blocos, this.#fimDoPrimeiro * 86400).id); l.sort((a, b) => b[1] - a[1] || escolhidos.indexOf(a[0]) - escolhidos.indexOf(b[0])); }
      vao[o] = l.slice(0, 2).map(x => x[0]);
    }
    this.#primeiro = primeiro; if (Object.keys(vao).length) { this.#mais = dia - this.#fimDoPrimeiro + PEDE.segundo; for (const [o, dois] of Object.entries(vao)) this.#segundo.set(o, new Urna({ id: `cupula-${o}-2`, gente: this.#eleitores, registro: this.registro, vota: () => true, opcoes: dois })); }
    return vao;
  }
  // The number is that of the first bitcoin block mined after the end of the vote (bloco.js). With it, anyone can redo the count and the draw at home.
  async terminar(blocos, dia) {
    if (!this.#primeiro && Object.keys(await this.apurar(blocos, dia)).length) throw new Error('Alguma cadeira precisa do segundo turno.');
    if (this.fase(dia) !== 'sortear') throw new Error('O sorteio é no dia seguinte ao fim da votação.'); if (!this.#urnas.size) throw new Error('Ninguém votou.');
    const bloco = blocoDoSorteio(blocos, this.fimDaVotacao), semente = bloco.id;
    const podem = this.candidatos.map(c => this.#candidatos.get(c.id).pessoa), { escolhidos: ordem } = await sortearAberto(podem.map(p => p.id), podem.length, semente), vez = id => ordem.indexOf(id), votos = {}, eleitos = [], org = o => o && eleitos.filter(e => e.pessoa.organizacao === o).length >= CADEIRAS.porOrganizacao;
    // Ties are settled by the draw order. The seat with the most voted candidate is filled first.
    for (const o of this.#urnas.keys()) votos[o] = (this.#segundo.has(o) ? Object.entries(this.#segundo.get(o).fechar().contar()) : [...this.#primeiro[o]]).sort((a, b) => b[1] - a[1] || vez(a[0]) - vez(b[0]));
    for (const o of Object.keys(votos).filter(o => votos[o].length).sort((a, b) => votos[b][0][1] - votos[a][0][1])) { const [id] = [...votos[o], ...this.#primeiro[o]].find(([i]) => !org(podem.find(p => p.id === i).organizacao)) ?? []; if (!id) throw new Error('Uma organização só passaria de duas cadeiras.'); eleitos.push({ pessoa: { ...podem.find(p => p.id === id), oficio: o }, como: 'eleita' }); }
    // A craft seat without a candidate comes out of the same draw, among those who ran.
    for (const o of Object.keys(OFICIOS).filter(o => !votos[o]?.length)) { const id = ordem.find(i => !eleitos.some(e => e.pessoa.id === i) && !org(podem.find(p => p.id === i).organizacao)); if (!id) throw new Error('Não há gente para a cadeira vazia.'); eleitos.push({ pessoa: { ...podem.find(p => p.id === id), oficio: o }, como: 'eleita', porSorteio: true }); }
    const sorteados = sortearCadeiras({ gente: podem.map(p => ({ ...p, sentinela: true })), eleitos: eleitos.map(e => e.pessoa), sorteio: l => [...l].sort((a, b) => vez(a.id) - vez(b.id)) });
    return { bloco, semente, primeiro: this.#primeiro, votos, cadeiras: [...eleitos, ...sorteados.map(pessoa => ({ pessoa, como: 'sorteada' })), DOS_ANCIOES] };
  }
}
