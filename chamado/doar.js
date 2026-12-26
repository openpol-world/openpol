// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Give time, equipment or resources. The vault only appears open when publicacao.js has an address.
import { $, el, T, FRENTES, lingua, base, botao, janela, num, fora, cartao, pegar, frente, noProjeto, juntarGente } from './comum.js';
import { todas } from './tarefas.js';
import { PUBLICACAO, avisarDoacao } from './publicacao.js';
import { sortearFinal, menorValor } from './membro.js';
import MEMBRO from './membro.pt.js';
import H from './horas.pt.js';
import { VOTO } from '../conselho/marco.js';
import { cofre, maquina } from './provas.js';
import { LIVRO } from './livro.js';
import { GASTOS } from './gastos.js';
import MAIS from './mais.pt.js';
import R from './recursos.pt.js';
import { quadro } from './outra-moeda.js';
import { jaDoei } from './sem-conta.js';
import { conta as contaDaIA, degraus, DOACAO_MEDIA, semSaida } from './contas.js';
const t = T.doar, J = MAIS.doacao, { COFRE_E_MAQUINA: M } = await import(`./publicos.${lingua}.js`), tarefa = id => todas(FRENTES).find(x => x.id === id);
const fala = R.lang.slice(0, 2) === lingua ? {} : { lang: R.lang, dir: 'ltr' };
const X = R.custo, valores = degraus().valores, celula = (i, x) => el('td', { role: 'cell', 'data-rotulo': X.colunas[i] }, el('span', x));
const escada = () => el('section.op-bloco', { id: 'degraus', tabindex: '-1', ...fala }, el('div.op-bloco-topo.ch-topo', el('h2', X.h), el('span.op-etiqueta', { 'data-tom': 'exemplo' }, X.selo), el('p.op-suave', X.p)),
  el('table.op-tabela.empilha.ch-custo', { role: 'table' }, el('caption.so-leitor', X.h), el('thead', { role: 'rowgroup' }, el('tr', { role: 'row' }, X.colunas.map(c => el('th', { role: 'columnheader', scope: 'col' }, c)))), el('tbody', { role: 'rowgroup' }, X.degraus.map(([nome, oque, placas, quanto], i) => el('tr', { role: 'row' }, el('th', { role: 'rowheader', scope: 'row' }, el('b', `${i + 1}. ${nome}`), el('span', oque)), celula(1, placas), celula(2, `≈ ${quanto(...valores[i].map(v => num(v, v < 10 ? 2 : 0)))}`))))),
  el('details.ch-redes', el('summary', X.abrir), el('dl.ch-conta', X.conta.map(([h, p]) => el('div', el('dt', h), el('dd', p)))), noProjeto() && el('p', fora(J.conta, noProjeto('/blob/main/chamado/contas.js')))),
  el('p.op-nota', X.nota, ' ', ...X.fontes.flatMap(([n, u], i) => [i ? ', ' : '', fora(n, u)]), '.'));
const curtas = todas(FRENTES).filter(x => ['minutos', 'hora'].includes(x.tamanho) && x.horas > 0), lista = el('ul.ch-tarefas', { 'aria-live': 'polite' }); let volta = 0;
const mostra = () => { lista.replaceChildren(...[0, 1, 2].map(i => cartao(curtas[(volta * 3 + i) % curtas.length]))); volta++; }; mostra();
const POR_CASO = contaDaIA().porCaso, casos = el('input', { id: 'casos', type: 'range', min: 1, max: 100, value: 10 }), quantos = el('output', { for: 'casos' }), mes = el('b'), gente = el('b');
const conta = () => { const n = casos.value * 1000, v = n * POR_CASO; quantos.textContent = num(n); mes.textContent = `US$ ${num(Math.round(v / 1000) * 1000)}`; gente.textContent = num(Math.round(v / DOACAO_MEDIA / 100) * 100); }; casos.addEventListener('input', conta); conta();
const c = PUBLICACAO.cofre, d = t.dinheiro, sec = $('#dinheiro'), blocos = sec.parentElement, opcoes = [...sec.querySelectorAll('.ch-opcoes a')];
sec.querySelectorAll('[data-copiar]').forEach(x => { const b = botao(d.copiar, async e => { await navigator.clipboard.writeText(c.endereco); e.target.textContent = d.copiado; }, '.cheio'); b.dataset.gesto = 'copiar-cofre'; x.append(b); });
// Another coin: the button opens the frame in a window. It is taller than a phone: the way out stays pinned at the top, always in view
sec.querySelector('[data-quadro]')?.append(botao(R.outraMoeda.botao, () => {
  const j = janela(R.outraMoeda.botao, el('div.ch-quadro', quadro(R.outraMoeda.titulo))), alto = el('div.ch-alto'), h = j.querySelector('h2'), sair = botao(T.comum.fechar, () => j.close());
  j.querySelector('.op-botoes').remove(); h.replaceWith(alto); alto.append(h, sair); sair.focus();
}, '.cheio'));
const marca = () => opcoes.forEach(a => a.hash === location.hash ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); addEventListener('hashchange', marca); marca();
// Becoming a member by giving: the ending is created on the device and leaves it only if the person opens the notice on GitHub
// The price comes from the accounts file written every hour; the visitor's browser requests nothing elsewhere. A price over a day old must not be used.
const preco = LIVRO.cotacao, recente = preco && Date.now() - Date.parse(preco.quando) < 864e5;
const lugar = i => sec.querySelector(`[data-membro="${i}"]`);
if (lugar(0)) {
  const D = H.doar, noTexto = { lang: H.lang, dir: 'auto' }, regua = el('input', { id: 'quantas', type: 'range', min: 1, max: VOTO.continuar, value: 2 }), aqui = el('input', { id: 'horas-do-aviso', type: 'number', min: 1, max: VOTO.continuar, value: 2, inputmode: 'numeric' }), da = el('output', { for: 'quantas' }), falta = el('p.op-suave', { 'aria-live': 'polite' }), aquiDa = el('span'); let horas = 2;
  const conta = n => { horas = Math.min(VOTO.continuar, Math.max(1, Math.round(n) || 1)); regua.value = horas; const diz = D.da(horas, num(horas * VOTO.hora)); da.textContent = diz; aquiDa.textContent = diz; falta.textContent = horas < VOTO.entrar ? D.falta(VOTO.entrar - horas) : horas === VOTO.entrar ? D.chega : `${D.chega} ${D.demais}`; };
  regua.addEventListener('input', () => { conta(+regua.value); aqui.value = horas; avisa?.(); }); aqui.addEventListener('input', () => { if (!aqui.value) return; conta(+aqui.value); avisa?.(); }); aqui.addEventListener('change', () => { aqui.value = horas; }); conta(2); let avisa;
  // Only heard when the counter is on. It must not learn how many hours were chosen
  [regua, aqui].forEach(x => x.addEventListener('change', () => document.dispatchEvent(new CustomEvent('openpol-gesto', { detail: 'escolher-horas' }))));
  $('#regua').append(el('div.op-tempo', el('label', { for: 'quantas' }, D.rotulo), regua, da), falta); lugar(0).append(el('div.op-campo.ch-horas', noTexto, el('label', { for: 'horas-do-aviso' }, D.rotulo), aqui, aquiDa));
  const saiu = el('div', { 'aria-live': 'polite' }), sorteia = botao(MEMBRO.sortear, () => {
    const f = sortearFinal(); avisa = () => { const vai = avisarDoacao(f, horas); saiu.replaceChildren(el('p.op-numero', el('b', f), ' ', el('span', MEMBRO.seu))); sorteia.textContent = MEMBRO.outro; sorteia.classList.remove('cheio');
    lugar(1).replaceChildren(vai ? el('a.op-botao.cheio', { href: vai, target: '_blank', rel: 'noreferrer noopener' }, MEMBRO.abrir, el('span.so-leitor', ` (${T.comum.nova})`)) : el('p.op-suave', T.comum.naoPublicado)); lugar(2).replaceChildren(el('p', recente ? noTexto : {}, el('b', recente ? H.hoje(num(menorValor(f, preco.dolar, horas) / 1e8, 8), quandoFoi(preco.quando), num(horas * VOTO.hora)) : MEMBRO.exemplo(f))), recente ? '' : el('p.op-suave', noTexto, H.semPreco(num(horas * VOTO.hora)))); }; avisa();
  }, '.cheio'); lugar(0).append(saiu, sorteia);
}
// After the three ways to give, a discreet button. The rest only enters the page with the tap
$('#membro')?.before(jaDoei());
// The cash book: livro.js is written every hour by caixa.mjs, which reads the public record. The browser of the visitor asks nobody anything.
const P = t.painel, btc = v => `${num(v / 1e8, v ? 8 : 0)} BTC`, quandoFoi = x => new Date(x).toLocaleString(document.documentElement.lang + '-u-nu-latn', { dateStyle: 'medium', timeStyle: 'short' }), ver = x => `https://mempool.space/${x}`;
const temHoje = LIVRO.entrou - LIVRO.saiu, k = LIVRO.cotacao, motivo = l => { const g = [GASTOS[l.id]].flat(); return l.valor > 0 ? [P.doacao] : g[0] ? [g[0], ' ', g[1] && fora(J.decisao, g[1])] : [P.falta]; };
const painel = () => el('div.op-bloco', { id: 'caixa', tabindex: '-1' }, el('h3', P.h), el('p.op-suave', P.p), el('div.op-blocos', [[P.entrou, LIVRO.entrou], [P.saiu, LIVRO.saiu], [P.tem, temHoje]].map(([n, v]) => el('p.op-numero.op-bloco', { style: '--l:4' }, el('b', btc(v)), el('span', n)))), c && semSaida(LIVRO) && el('p', fala, R.semSaida),
  LIVRO.linhas.length > 0 && el('table.op-tabela.empilha', { role: 'table' }, el('caption.so-leitor', P.h), el('thead', { role: 'rowgroup' }, el('tr', { role: 'row' }, [P.dia, P.valor, P.motivo].map(x => el('th', { role: 'columnheader', scope: 'col' }, x)))), el('tbody', { role: 'rowgroup' }, LIVRO.linhas.map(l => el('tr', { role: 'row' }, el('th', { role: 'rowheader', scope: 'row' }, l.quando ? quandoFoi(l.quando) : P.espera), el('td', { role: 'cell', 'data-rotulo': P.valor }, `${l.valor < 0 ? '−' : '+'}${btc(Math.abs(l.valor))}`), el('td', { role: 'cell', 'data-rotulo': P.motivo }, ...motivo(l), ' ', fora(P.confira, ver(`tx/${l.id}`))))))),
  LIVRO.esperando ? el('p.op-suave', J.esperando(btc(LIVRO.esperando))) : '', k ? el('p.op-suave', J.dolar(num(Math.round(temHoje / 1e8 * k.dolar)), quandoFoi(k.quando))) : '',
  el('p.op-nota', LIVRO.lido ? P.lido(quandoFoi(LIVRO.lido)) : P.fechado));
const NOME = { tempo: 0, maquina: 1 }, secao = (id, x, ...dentro) => el('section.op-bloco', { id, tabindex: '-1' }, id in NOME && el('p.op-etiqueta', t.formas[NOME[id]]), el('h2', x.h), x.p && el('p.op-suave', x.p), ...dentro);
sec.after(el('section.op-bloco.ch-pedimos', { id: 'recursos', ...fala }, el('h2', R.pedimos.h), el('p', R.pedimos.p), el('div.op-botoes', el('a.op-botao', { href: '#degraus' }, R.pedimos.botao))));
// The money is the first block of the page (the founder's decision, December 25). The rest comes after it, in the usual order
($('#horas') ?? $('#recursos')).after(
  secao('tempo', t.tempo, lista, el('div.op-botoes', botao(t.tempo.outras, mostra), el('a.op-botao', { href: `${base}casa/` }, t.tempo.todas))),
  secao('maquina', t.maquina, maquina({ p: t.maquina.p }, M), el('p', fala, R.maquina), el('p.op-nota', t.maquina.aviso), el('div.op-botoes', pegar(tarefa('po3'), t.maquina.oferecer, '.cheio'))));
sec.append(painel(),
  el('div.op-bloco', el('div.op-bloco-topo.ch-topo', el('h3', t.tente.h), el('span.op-etiqueta', { 'data-tom': 'real' }, t.tente.selo), el('p', t.tente.p)), cofre(t.tente)),
  el('div.op-bloco', el('h3', t.quem.h), el('p.op-suave', t.quem.p), el('div.op-blocos', t.quem.blocos.map(([h, p]) => el('div.op-bloco', { style: '--l:4' }, el('h4', h), el('p.op-suave', p)))), el('p.op-nota', t.quem.nota, ' ', el('a', { href: `${base}perguntas/#dinheiro` }, t.quem.limite))),
  el('div.op-botoes', pegar(tarefa('co4'), d.guardar, c ? '' : '.cheio'), el('a.op-botao', { href: `${base}plano/` }, T.comum.nav[2][1])));
blocos.append(
  el('section.op-bloco', { id: 'fila', tabindex: '-1', ...fala }, el('h2', R.fila.h), el('ul.ch-faz', R.fila.p.map(x => el('li', x)))),
  escada(),
  secao('custo', t.conta, el('div.op-blocos', el('p.op-numero.op-bloco', { style: '--l:4' }, el('b', `≈ US$ ${num(Math.round(POR_CASO))}`), el('span', t.conta.numero)), el('p.op-numero.op-bloco', { style: '--l:4' }, mes, el('span', t.conta.mes)), el('p.op-numero.op-bloco', { style: '--l:4' }, gente, el('span', t.conta.gente))),
    el('div.op-tempo', el('label', { for: 'casos' }, t.conta.casos), casos, quantos), el('p.op-nota', t.conta.nota, ' ', ...t.conta.fontes.flatMap(([n, u], i) => [i ? ', ' : '', fora(n, u)]), noProjeto() && [', ', fora(J.conta, noProjeto('/blob/main/chamado/contas.js'))], '.')));
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
juntarGente('calma');
