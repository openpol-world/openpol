// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The plan: at each stage, what happens, the proof needed to move on and who holds the keys. The drawing shows command changing hands.
import { $, el, T, base, botao, num, juntarGente, irPara } from './comum.js';
import { hexagono, anel } from '../design/pecas/hex.js';
import { MARCO, VOTO, marco, daLista } from '../conselho/marco.js';
import { LISTA } from './lista.js';
import MAIS from './mais.pt.js';
import CARGOS from './cargos.pt.js';
import H from './horas.pt.js';
const t = T.plano, ja = marco(daLista(LISTA, new Date().toISOString().slice(0, 10))), NS = 'http://www.w3.org/2000/svg', svg = (nome, atr = {}, ...d) => { const e = document.createElementNS(NS, nome); for (const [k, v] of Object.entries(atr)) e.setAttribute(k, v); e.append(...d); return e; };
const roda = (q, r, giro = -90) => Array.from({ length: q }, (_, i) => { const a = (360 * i / q + giro) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; });
const centro = svg('path', { d: hexagono(0, 0, 25), class: 'centro' }), pessoa = svg('path', { class: 'pessoa', d: 'M-13 15v-3.5l13-7.5 13 7.5V15M0-14l5.6 3.2v6.4L0-1.2l-5.6-3.2v-6.4z' }), cadeiras = roda(11, 56).map(([x, y]) => svg('path', { d: hexagono(x, y, 13), class: 'cadeira' })), povo = [...roda(24, 86, -84), ...roda(30, 105)].map(([x, y]) => svg('path', { d: hexagono(x, y, 5.2), class: 'povo' }));
const desenho = svg('svg', { viewBox: '-116 -116 232 232', role: 'img', 'aria-label': t.desenho }, ...povo, ...cadeiras, centro, pessoa);
const ordem = povo.map((_, i) => i).sort((a, b) => (a * 31) % 54 - (b * 31) % 54);
const texto = el('div.ch-etapa', { tabindex: '-1' }), linha = el('ol.ch-etapas', t.etapas.map((s, i) => el('li', el('a', { href: `#${i + 1}` }, el('b', s.nome), el('span', i ? s.quando : t.aqui)))));
function abrir(foco) {
  const i = Math.min(t.etapas.length, Math.max(1, +location.hash.slice(1) || 1)) - 1, s = t.etapas[i], vai = k => { irPara(k + 1); };
  linha.querySelectorAll('li').forEach((l, k) => { k === i ? l.setAttribute('aria-current', 'step') : l.removeAttribute('aria-current'); l.toggleAttribute('data-feita', k < i); });
  centro.style.setProperty('--luz-do-centro', Math.max(0, s.centro)); pessoa.toggleAttribute('data-ha', s.centro < 0); cadeiras.forEach((c, k) => c.toggleAttribute('data-ha', k < s.conselho)); ordem.forEach((k, n) => povo[k].toggleAttribute('data-ha', n < s.povo));
  texto.replaceChildren(el('div.op-bloco-topo.ch-topo', el('h2', s.nome), el('span.op-etiqueta', { 'data-tom': i ? '' : 'luz' }, i ? s.quando : t.aqui), el('p', `${t.etapa} ${i + 1} / ${t.etapas.length}`)),
    el('ul.ch-faz', s.faz.map(x => el('li', x)), i === 1 && VOTO.primeiraSoTrabalho && el('li', { lang: H.lang, dir: 'auto' }, H.primeira(VOTO.entrar))), el('div.op-blocos', el('div.op-bloco', { style: '--l:6' }, el('h3', t.passa), el('p', s.prova)), el('div.op-bloco', { style: '--l:6' }, el('h3', t.quem), el('p', s.chaves))),
    el('div.ch-anda', i ? botao(t.etapas[i - 1].nome, () => vai(i - 1)) : el('span'), i < t.etapas.length - 1 ? botao(t.etapas[i + 1].nome, () => vai(i + 1), '.cheio') : el('a.op-botao.cheio', { href: `${base}casa/` }, t.fim[0])));
  if (foco) texto.focus({ preventScroll: true });
}
$('#tela').append(
  el('div.ch-abre-dupla', el('div.op-abre', el('h1', t.h), el('p', t.p)), el('p.op-numero.ch-marco', el('b', `${num(ja.pessoas)}/${MARCO.pessoas}`), el('span', t.marco[0]), el('small', t.marco[1](ja.paises, MARCO.paises)))),
  linha, el('section.op-bloco.ch-plano', el('figure', desenho, el('figcaption', t.legenda.map((x, i) => el('span', { 'data-quem': i }, x)))), texto),
  el('div.op-blocos', [t.decide, t.regras, t.sair].map(b => el('section.op-bloco', { style: '--l:4' }, el('h2', b.h), el('p.op-suave', b.p), el('ul.ch-faz', b.lista.map(x => el('li', x)))))),
  el('section.op-bloco', { id: 'carceragem', lang: CARGOS.lang, style: '--l:12' }, el('h2', CARGOS.carceragem.h), el('p.ch-nota-cargo', CARGOS.carceragem.frase), el('p', CARGOS.carceragem.p), el('div.op-botoes', el('a.op-botao', { href: base + CARGOS.carceragem.liga[0] }, CARGOS.carceragem.liga[1]))),
  el('div.op-botoes', el('a.op-botao.cheio', { href: `${base}casa/` }, t.fim[0]), el('a.op-botao', { href: `${base}#inicio` }, t.fim[1]), el('a.op-botao', { href: `${base}${MAIS.rodape[0][0]}` }, MAIS.rodape[0][1])));
addEventListener('hashchange', () => abrir(true)); abrir(false);
juntarGente('calma');
