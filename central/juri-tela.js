// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The jury seen from inside. In the example, one seat is the viewer's; the other six are made-up people.
import { tr, cita } from '../idiomas/tr.js';
import { T } from './textos.pt.js';
import { el, botao, ligacao, abre, blocos, bloco, dentro, etiqueta, marcar, conjunto, sete } from './tela.js';
import { sortear } from '../nucleo/nucleo.js';
import { GENTE } from './gente.js';
import { Registro } from './assinatura.js';
import { Juri, papel } from './juri.js';
const CASO = 'caso-3120', SEM_CEU = { cena() { } }, VOTO = { sim: 'sim', 'não': 'nao' };
export async function sala({ vista, m, G = SEM_CEU, J, montarJuri, depois, voltar, lugares = () => null, eu = m.eu }) {
  if (!eu.sentinela) return vista([abre(J.aprendizTitulo), blocos(lugares('juri'), bloco(J.aprendiz, { i: 'juri' }, el('div', { class: 'op-botoes' }, voltar())))]);
  const registro = new Registro(), chaves = new Map(), todos = GENTE.some(g => g.id === eu.id) ? GENTE : [...GENTE, eu]; for (const g of todos) chaves.set(g.id, await registro.entrar(g));
  // The only rigged thing, in the example only: the first ball drawn is always the viewer's.
  const assina = async (quem, assunto) => chaves.get(quem).assinar(assunto), comigo = (l, n) => l.includes(eu.id) ? [eu.id, ...sortear(l.filter(x => x !== eu.id), n - 1)] : sortear(l, n);
  const juri = await montarJuri({ gente: todos, registro, sorteio: comigo, assina }), aviso = () => el('p', { class: 'op-aviso', role: 'status', hidden: true });
  function mesa(texto, r) {
    const s = juri.situacao(), minha = juri.cadeiraDe(eu.id), conta = r ? J.placar(r.sim, r.nao) : J.chegou(s.chegaram);
    return el('div', { class: 'od-juri' }, sete(conta, Array.from({ length: s.cadeiras }, (_, i) => ({ voto: r && VOTO[r.votos[i].voto], meu: i + 1 === minha, texto: `${J.cadeira(i + 1)}${i + 1 === minha ? `, ${J.sua}` : ''}${r ? `: ${tr(r.votos[i].voto)}` : ''}` }))),
      el('div', {}, el('p', {}, el('b', {}, conta)), el('p', { class: 'op-suave' }, texto), minha === 1 && el('p', { class: 'op-suave' }, J.centro)));
  }
  const convite = () => vista([abre(J.convite), blocos(lugares('juri'), bloco(J.funciona, { i: 'juri' }, mesa(J.conviteTxt), el('div', { class: 'op-botoes' }, botao(J.ler, leitura, { cheio: true }), botao(J.naoPosso, impedido)), el('p', { class: 'op-nota' }, J.demo)))]);
  const pontos = (nome, i, l) => bloco(nome, { i, l: 6 }, el('ul', { class: 'od-pontos' }, l.map(x => el('li', {}, x))));
  function leitura() {
    const a = aviso(), motivo = el('textarea', { id: 'motivo', rows: 3, 'aria-describedby': 'motivo-dica' });
    const f = el('form', { novalidate: true, onsubmit: async e => { e.preventDefault(); try { await juri.votar(await assina(eu.id, papel.voto(juri.id, f.elements.voto.value, motivo.value))); await outros(); fim(); } catch { a.textContent = J.erro; a.hidden = false; } } },
      conjunto(J.escolha, marcar('radio', 'voto', 'v-sim', 'sim', J.sim), marcar('radio', 'voto', 'v-não', 'não', J.nao)), el('div', { class: 'op-campo' }, el('label', { for: 'motivo' }, J.motivo), motivo, el('small', { id: 'motivo-dica' }, J.motivoDica)), a, el('div', { class: 'op-botoes' }, el('button', { class: 'op-botao cheio' }, J.dar), botao(J.naoPosso, impedido)));
    vista([abre(J.pergunta), blocos(bloco(J.pedido, { i: 'documento', sub: J.pedidoTxt }), pontos(J.favor, 'sabemos', J.favorTxt), pontos(J.contra, 'duvida', J.contraTxt), bloco(J.voto, { i: 'pessoa', classe: 'chama', sub: `${J.definitivo} ${J.silencio}` }, f))]);
  }
  function impedido() {
    vista([abre(J.impedido), blocos(bloco(J.impedidoTitulo, { i: 'pessoa' }, el('div', { class: 'op-escolhas' }, J.impedidos.map(x => el('button', { type: 'button', onclick: async () => { await juri.impedir(await assina(eu.id, papel.impedido(juri.id, x)));
      vista([abre(J.trocado), blocos(bloco(J.funciona, { i: 'juri', sub: J.trocadoTxt }, el('div', { class: 'op-botoes' }, botao(J.acompanhar, async () => { await outros(); fim(); }, { cheio: true }), voltar())))]); } }, x))), el('div', { class: 'op-botoes' }, botao(J.ficar, convite))))]);
  }
  async function outros() { for (const [i, q] of juri.convites().filter(q => q !== eu.id).entries()) await juri.votar(await assina(q, papel.voto(juri.id, ...J.outros[i]))); }
  function fim() {
    const r = juri.resultado(), d = depois(juri, r), minha = juri.cadeiraDe(eu.id);
    vista([abre(d.titulo), blocos(bloco(J.resultado, { i: 'juri', l: 7 }, mesa(`${J.precisos} ${!r.passou && r.sim > r.nao ? J.maioria : ''}`, r)), bloco(J.agora, { l: 5 }, el('p', { class: 'op-suave' }, d.frase), el('div', { class: 'op-botoes' }, d.seguir ?? voltar(true), botao(J.novo, () => sala({ vista, m, G, J, montarJuri, depois, voltar, lugares, eu })))),
      bloco(J.motivos, { i: 'falar' }, blocos(r.votos.map(v => dentro({ l: 6 }, el('p', {}, cita(v.motivo)), el('p', { class: 'op-nota' }, `${J.cadeira(v.cadeira)}${v.cadeira === minha ? `, ${J.sua}` : ''}`), etiqueta(v.voto, v.voto === 'sim' && 'luz'))))))]);
  }
  convite();
}
export const vistaJuri = ({ vista, m, G, lugares }) => sala({ vista, m, G, lugares, J: T.juri, voltar: cheio => ligacao(T.ficha.voltar, '#turno', cheio),
  montarJuri: ({ gente, registro, sorteio }) => new Juri({ id: `juri-${m.dia}`, gente, registro, sorteio, acao: { tipo: 'dossieColetivo', caso: CASO, prova: ['f1'], contraditorio: { resistiu: true } } }),
  depois: juri => { const votos = juri.paraPorteiro(), p = m.nucleo.pedir({ ...juri.acao, juri: votos }); (m.juris ??= {})[CASO] = votos; return { titulo: p.liberada ? T.juri.passou : T.juri.naoPassou, frase: p.liberada ? T.juri.porteiro : `${T.juri.porteiroNao} ${T.juri.recurso}`, seguir: ligacao(T.relatorio.doCaso, '#relatorio/3120', true) }; } });
