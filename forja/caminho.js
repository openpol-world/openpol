// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// How the room will look once the community exists. The method is real; panel numbers are examples, and the screen says so.
import { num, tr } from '../idiomas/tr.js';
import { el, botao, bloco, icone, numero, lugar } from '../teia/pecas.js';
import { T, FICHAS, DUPLAS, FONTES, VERSOES_DE_EXEMPLO } from './caminho.pt.js';
export const memoria = numeros => numeros * .5 / 1e9;
export const placas = (numeros, gb = 24) => Math.ceil(memoria(numeros) / gb);
const tamanho = gb => gb >= 1000 ? `${num(gb / 1000)} TB` : `${num(gb)} GB`;
const svg = (nome, atr, ...d) => { const e = document.createElementNS('http://www.w3.org/2000/svg', nome); for (const [k, v] of Object.entries(atr ?? {})) e.setAttribute(k, v); e.append(...d); return e; };

function painel() {
  const W = innerWidth <= 800 ? 310 : 640, H = 220, x = i => 26 + i * (W - 52) / (VERSOES_DE_EXEMPLO.length - 1), y = n => H - 34 - (n - 50) * (H - 66) / 45, boas = VERSOES_DE_EXEMPLO.filter(v => v[2]);
  const grafico = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'fj-grafico', role: 'img', 'aria-label': `${T.versoes}. ${VERSOES_DE_EXEMPLO.map(([v, n, ok]) => `${v}: ${n}, ${ok ? T.entrou : T.reprovada}`).join('. ')}` }, svg('polyline', { class: 'fj-linha', points: boas.map(([v, n]) => `${x(v - 1)},${y(n)}`).join(' ') }), ...VERSOES_DE_EXEMPLO.flatMap(([v, n, ok]) => [svg('circle', { cx: x(v - 1), cy: y(n), r: 7, class: ok ? 'cheia' : 'vazada' }), svg('text', { x: x(v - 1), y: ok ? y(n) - 14 : y(n) + 26 }, String(n))]));
  return el('section.bl.exemplo', el('span.bl-selo', T.exemplo), el('h3', T.painel), el('p.bl-frase', T.painelFrase), el('div.bl-grade', T.numeros.map(([n, t]) => el('div.bl.dentro.meio.g3', numero(n, t))),
    el('div.bl.dentro.g7', el('h4', T.versoes), grafico, el('p.op-nota', T.versoesFrase)), el('div.bl.dentro.g5', el('h4', T.agora), el('ul.fj-etapas', T.etapas.map(([nome, v]) => el('li', el('span', nome), el('b', v === 1 ? T.pronto : v ? `${Math.round(v * 100)}%` : T.depois), el('div.op-barra', { 'aria-hidden': 'true' }, el('i', { style: `width:${v * 100}%` }))))))));
}
function fichas() {
  const ficha = el('div.bl.dentro.g7.fj-ficha', { 'aria-live': 'polite' }), lista = el('ul.fj-fichas.g5', FICHAS.map((f, i) => el('li', el('button', { type: 'button', onclick: () => abre(i, true) }, f.nome))));
  const abre = (i, leva) => { const f = FICHAS[i]; lista.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); ficha.replaceChildren(el('h3', f.nome), el('p', f.texto), el('pre.fj-arquivo', { tabindex: '0' }, f.material), el('p.op-suave', `${T.quem}: ${f.quem}`), el('div.op-aviso', el('p', el('b', T.cuidado)), el('p', f.cuidado))); if (leva && innerWidth <= 800) ficha.scrollIntoView({ block: 'start' }); };
  abre(1); return el('section.bl.exemplo', el('span.bl-selo', T.exemplo), el('h3', T.fichas), el('p.bl-frase', T.fichasFrase), el('div.bl-grade', lista, ficha));
}
function escolher() {
  let n = 0; const caixa = el('div.fj-escolha', { 'aria-live': 'polite' });
  const mostra = () => {
    const d = DUPLAS[n], total = d.votos[0] + d.votos[1], boa = d.votos[0] > d.votos[1] ? 'a' : 'b';
    caixa.replaceChildren(el('blockquote.fj-fala', d.pergunta), el('div.fj-duas', ['a', 'b'].map((k, i) => el('div.bl.dentro', { 'data-boa': k === boa }, el('p', d[k]), el('p.fj-votos', k === boa && el('b', `${T.escolhida}. `), T.votos(d.votos[i], total))))),
      el('h4', T.virou), el('pre.fj-arquivo', { tabindex: '0' }, JSON.stringify({ pergunta: d.pergunta, melhor: d[boa], pior: d[boa === 'a' ? 'b' : 'a'] }, null, 2)));
  };
  mostra(); return el('section.bl.exemplo', el('span.bl-selo', T.exemplo), el('h3', T.escolher), el('p.bl-frase', T.escolherFrase), caixa, el('div.op-botoes', botao(T.proxima, () => { n = (n + 1) % DUPLAS.length; mostra(); })));
}
function maquina() {
  const saida = el('div.bl-grade', { 'aria-live': 'polite' }), pede = i => { const [, n, texto] = T.modelos[i]; grupo.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); saida.replaceChildren(el('div.bl.dentro.meio.g6', numero(tamanho(memoria(n)), tr(`${T.memoria}, com ${texto}`))), el('div.bl.dentro.meio.g6', numero(placas(n), T.placas(placas(n)), '.ouro'))); };
  const grupo = el('div.fj-quantas', { role: 'group', 'aria-label': T.conta }, T.modelos.map(([nome], i) => el('button', { type: 'button', onclick: () => pede(i) }, nome))); pede(1);
  return bloco(T.conta, T.contaFrase, grupo, saida, el('p.op-nota', T.notaConta));
}
export const telaCaminho = () => lugar(T.titulo, T.frase, el('div.bl-grade',
  painel(), fichas(), escolher(), maquina(),
  el('section.bl', el('h3', T.escada), el('p.bl-frase', T.escadaFrase), el('ol.fj-escada', T.degraus.map(([nome, faz, prova], i) => el('li.bl.dentro', el('b.fj-n', String(i + 1)), el('h4', nome), i === 0 && el('span.bl-selo.real', T.aqui), el('p.op-suave', faz), el('p.fj-prova', el('small', T.prova), prova))))),
  el('section.bl', el('h3', T.ajuda), el('div.bl-grade', T.ajudas.map(([ico, nome, faz]) => el('div.bl.dentro.g3', icone(ico), el('h4', nome), el('p.op-suave', faz)))), el('p.op-nota', T.vitimas)),
  el('section.bl', el('h3', T.fontes), el('ul.fj-fontes', FONTES.map(([n, u]) => el('li', el('a', { href: u, rel: 'noreferrer noopener', target: '_blank' }, n)))))));
