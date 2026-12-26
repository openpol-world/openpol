// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The presentations by audience. The address says where the person is: #dev/2 is the second step for programmers.
import { $, el, T, FRENTES, lingua, base, botao, icone, calmo, frente, cartao, sala, juntarGente, irPara } from './comum.js';
import { de } from './tarefas.js';
import { povo } from './povo.js';
import * as PROVAS from './provas.js';
const { PUBLICOS, TELA: t, COFRE_E_MAQUINA: M } = await import(`./publicos.${lingua}.js`), tela = $('#tela'), CENAS = ['longe', 'gente', 'falta', 'todos', 'pronta'];
const fundo = el('canvas.ch-fundo', { 'aria-hidden': 'true' }); document.body.prepend(fundo); const desenho = povo(fundo, CENAS, { foco: l => l > 900 ? [.76, .5, .42] : [.5, .3, .5] });
const PROVA = { sinais: PROVAS.sinais, diario: PROVAS.diario, nascimento: PROVAS.nascimento, cerco: PROVAS.cerco, botao: PROVAS.botaoCerto, aviso: PROVAS.escolher, titulo: PROVAS.escolher, relatorio: PROVAS.escolher, resposta: PROVAS.escolher, traduzir: PROVAS.traduzir, maquina: f => PROVAS.maquina(f, M), cofre: () => PROVAS.cofre(T.doar.tente), hoje: PROVAS.hoje };
const REAL = ['diario', 'cofre', 'hoje'], DESENHO = ['nascimento', 'cerco'], etiqueta = p => el('span.op-etiqueta', { 'data-tom': REAL.includes(p) ? 'real' : 'exemplo' }, REAL.includes(p) ? t.real : DESENHO.includes(p) ? t.desenho : t.exemplo);
const cabeca = (h, p) => [el('h1', { tabindex: '-1' }, h), p && el('p.ch-lide', p)];
const lista = q => el('nav.op-atalhos.ch-quem', { 'aria-label': t.escolha, style: '--n:4' }, PUBLICOS.map(p => el('a', { href: `#${p.id}`, 'aria-current': p === q && 'true' }, icone(p.icone), el('span', p.nome))));
/** The top: the three paths. A language that does not have these sentences yet keeps the earlier page */
const alto = c => [el('div.op-abre', el('h1', { tabindex: '-1' }, c.h), el('p', c.p)), el('nav.op-blocos.ch-caminhos', { 'aria-label': c.h }, c.caminhos.map(([vai, i, h, p]) => el('a.op-bloco.ch-forma', { href: `${base}${vai}`, style: '--l:4' }, icone(i), el('b', h), el('span', p)))), el('div.op-abre.ch-perfis', el('h2', c.perfis), el('p', t.escolhaP))];
const PASSOS = [
  p => [...cabeca(...p.jogo)],
  p => [etiqueta(p.prova), ...cabeca(p.faca.h, p.faca.p), el('div.op-bloco.ch-caixa', PROVA[p.prova](p.faca))],
  p => { const tarefas = de(FRENTES, p.id), ids = [...new Set(tarefas.map(x => x.frente))].slice(0, 4); return [...cabeca(...p.falta), el('div.ch-salas.poucas', ids.map(frente).map(f => el('a.op-bloco', { href: sala(f) }, icone(f.icone), el('b', f.nome), el('span.faz', f.falta)))), document.documentElement.dataset.salas && el('p.op-nota', T.comum.salas)]; },
  p => [...cabeca(t.caminhoH, p.chega), el('ol.ch-degraus', T.inicio.caminho.degraus.map(([h, x]) => el('li', el('h3', h), el('p', x))))],
  p => { const tarefas = de(FRENTES, p.id); return [...cabeca(t.comeceH, t.comeceP), el('ul.ch-tarefas', tarefas.slice(0, 3).map(x => cartao(x))), el('div.op-botoes', el('a.op-botao', { href: `${base}casa/#${tarefas[0].frente}` }, t.frente), botao(t.cartaz, async () => (await import('./cartaz.js')).cartaz()))]; }
];
const ADIANTE = document.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'; let atual = '', muda = () => {}; const MOMENTO = ['longe', 'calma', 'falta', 'todos', 'calma'], momento = () => { const p = +document.body.dataset.passo; muda(p ? MOMENTO[p - 1] : 'calma'); };
function abrir(foco) {
  const [id, n] = location.hash.slice(1).split('/'), p = PUBLICOS.find(x => x.id === id), i = Math.min(4, Math.max(0, (+n || 1) - 1)); atual = id;
  document.body.dataset.passo = p ? i + 1 : 0; desenho?.ir(p ? i : 0); momento();
  if (!p) { document.title = `${t.titulo} · OpenPOL`; tela.replaceChildren(...(t.comeco ? alto(t.comeco) : [el('div.op-abre', el('h1', { tabindex: '-1' }, t.escolha), el('p', t.escolhaP))]), lista(), t.viu && el('p.op-nota', el('a.op-botao', { href: `${base}porta/#denuncia` }, t.viu[0]), ' ', t.viu[1])); }
  else {
    document.title = `${p.nome}: ${t.passos[i]} · OpenPOL`; const vai = k => { irPara(`${p.id}/${k + 1}`); };
    tela.replaceChildren(
      el('div.ch-barra', el('span.ch-eu', icone(p.icone), p.nome), el('ol.ch-passos', { 'aria-label': t.de(i + 1, 5) }, t.passos.map((x, k) => el('li', { 'aria-current': k === i && 'step' }, el('a', { href: `#${p.id}/${k + 1}` }, el('span', x))))), el('a.op-botao.texto', { href: '#' }, t.trocar)),
      el('section.ch-slide', { 'aria-label': t.passos[i] }, PASSOS[i](p)),
      el('div.ch-anda', i ? botao(t.voltar, () => vai(i - 1)) : el('span'), el('span.op-suave', t.de(i + 1, 5)), i < 4 ? botao(t.seguir, () => vai(i + 1), '.cheio') : el('a.op-botao.cheio', { href: `${base}#pacto` }, T.inicio.fecho.botao)));
  }
  if (foco) { scrollTo({ top: 0, behavior: calmo() ? 'auto' : 'smooth' }); $('h1', tela).focus({ preventScroll: true }); }
}
addEventListener('hashchange', () => abrir(true));
addEventListener('keydown', e => { if (!atual || !['ArrowRight', 'ArrowLeft'].includes(e.key) || e.target.closest('input, textarea, select, dialog, .op-escolhas, .il')) return; const b = [...tela.querySelectorAll('.ch-anda > button')].at(e.key === ADIANTE ? -1 : 0); if (b && (e.key === ADIANTE) === b.classList.contains('cheio')) b.click(); });
abrir(false); juntarGente('calma').then(f => { muda = f; momento(); });
