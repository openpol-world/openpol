// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What every screen of the Order uses: create element, switch view moving focus, header, change of person and task.
import { tr, virgulas } from '../idiomas/tr.js';
import { T, TAREFA } from './textos.pt.js';
import { TAREFAS, conferirTarefa } from './tarefas.js';
import { GENTE } from './gente.js';
import { ler, guardar, apagar, quem } from './memoria.js';
import { icone } from '../design/pecas/icones.js';
import { sos } from '../chamado/sos.js';
import { irmas } from '../chamado/irmas.js';
export const SEM_MOVIMENTO = matchMedia('(prefers-reduced-motion: reduce)');
export const dorme = ms => new Promise(r => setTimeout(r, ms));
// el('p', { class: 'x', onclick }, 'texto', outroElemento). Text always goes in as text, never as HTML.
const LIDOS = new Set(['aria-label', 'title', 'placeholder', 'alt', 'data-rotulo']);
export function el(tag, dados = {}, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(dados)) { if (v === null || v === undefined || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'value') e.value = v; else e.setAttribute(k, v === true ? '' : LIDOS.has(k) ? tr(v) : v); }
  e.append(...filhos.flat(Infinity).filter(f => f !== null && f !== undefined && f !== false).map(tr)); return e;
}
export const botao = (texto, onclick, mais = {}) => el('button', { type: 'button', class: `op-botao${mais.cheio ? ' cheio' : ''}`, onclick, ...Object.fromEntries(Object.entries(mais).filter(([k]) => k !== 'cheio')) }, texto);
export const ligacao = (texto, href, cheio) => el('a', { class: `op-botao${cheio ? ' cheio' : ''}`, href }, texto);
export const dia = (texto, n) => String(texto).replaceAll('{dia}', n);
const largura = (l, lc) => [l && `--l:${l}`, lc && `--lc:${lc}`].filter(Boolean).join(';') || null;
export const blocos = (...x) => el('div', { class: 'op-blocos' }, x);
export const bloco = (titulo, { i, l, lc, classe = '', sub, etiqueta, tom, id, nivel = 2 } = {}, ...x) => el('section', { class: `op-bloco ${classe}`.trim(), style: largura(l, lc), id, tabindex: id ? -1 : null, 'aria-label': titulo },
  i || etiqueta || sub ? el('div', { class: 'op-bloco-topo' }, i ? icone(i) : el('span', {}), el(`h${nivel}`, {}, titulo), etiqueta && el('span', { class: 'op-etiqueta', 'data-tom': tom }, etiqueta), sub && el('p', {}, sub)) : el(`h${nivel}`, {}, titulo), x);
export const dentro = ({ l, lc, classe = '', ...a } = {}, ...x) => el('div', { class: `op-bloco ${classe}`.trim(), style: largura(l, lc), ...a }, x);
export const numero = (n, texto, l, lc) => el('p', { class: 'op-bloco op-numero', style: largura(l, lc) }, el('b', {}, n), el('span', {}, texto));
export const detalhe = (resumo, ...x) => el('details', { class: 'op-detalhe' }, el('summary', {}, resumo), x);
export const etiqueta = (texto, tom) => el('span', { class: 'op-etiqueta', 'data-tom': tom }, texto);
export const abre = (titulo, frase, antes) => el('div', { class: 'op-abre' }, antes && el('p', { class: 'op-nota' }, antes), el('h1', {}, titulo), frase && el('p', {}, frase));
export const atalhos = (nome, itens, aqui, curto) => el('nav', { class: `op-atalhos${curto ? ' curto' : ''}`, style: `--n:${itens.length}`, 'aria-label': nome }, itens.map(([id, href, i, texto]) => el('a', { href, 'aria-current': id === aqui ? 'page' : null }, icone(i), el('span', {}, texto))));
export const marcar = (tipo, name, id, value, texto, mais = {}) => el('label', { class: 'op-marcar', for: id }, el('input', { type: tipo, name, id, value, ...mais }), el('span', {}, texto));
export const conjunto = (legenda, ...x) => el('fieldset', { class: 'od-conjunto' }, el('legend', {}, legenda), el('div', { class: 'od-opcoes' }, x));
export const sete = (rotulo, lista) => el('ol', { class: 'op-juri', 'aria-label': rotulo }, lista.map(({ voto, texto, meu }) => el('li', { 'data-voto': voto ?? null, 'data-minha': meu }, el('span', { class: 'so-leitor' }, texto))));
export function ouvir(rota, comeco) {
  addEventListener('hashchange', rota);
  addEventListener('click', e => { const a = e.target.closest?.('a[href*="#"]'); if (a && a.pathname === location.pathname && a.hash === (location.hash || comeco)) { e.preventDefault(); rota(); } });
}
let primeira = true;
export function mostrar(palco, vista, { classe = '', titulo, foco } = {}) {
  palco.className = `op-pagina ${classe}`; palco.replaceChildren(...[vista].flat().filter(Boolean)); const h = palco.querySelector('h1');
  if (h) { document.title = `${titulo ?? h.textContent} · OpenPOL`; h.tabIndex = -1; if (!primeira && !foco) h.focus({ preventScroll: true }); }
  if (foco) palco.querySelector(foco)?.focus({ preventScroll: true }); else if (!primeira) scrollTo({ top: 0, behavior: 'instant' }); primeira = false;
}
export function topo(aqui) {
  const eu = quem(ler().eu) ?? GENTE[0], grupo = irmas(aqui);
  document.querySelector('#topo').replaceChildren(
    el('p', { class: 'op-exemplo' }, T.exemplo),
    el('header', { class: 'op-topo' }, el('a', { class: 'op-marca', href: '../', 'aria-label': T.menu.casa }, 'OpenPOL'),
      grupo && el('nav', { 'aria-label': grupo.nome }, grupo.abas.map(a => el('a', { href: a.href, 'aria-current': a.aqui ? 'page' : null }, a.nome))),
      el('button', { type: 'button', class: 'od-eu', onclick: trocarPessoa }, el('span', { class: 'so-leitor' }, `${T.quem.voce} `), el('b', {}, eu.nome), ` ${eu.sentinela ? T.oficios[eu.oficio] : T.quem.aprendiz}`, el('span', { class: 'so-leitor' }, `. ${T.quem.trocar}`)), sos()));
}
function trocarPessoa() {
  const v = ler(), lista = ['S-0417', 'S-0022', 'S-1108', 'S-0040', 'S-0058', 'A-2231'].map(id => quem(id, v)); if (v.pessoa?.sentinela) lista.unshift(quem(v.pessoa.id, v));
  const j = el('dialog', { class: 'op-janela', 'aria-labelledby': 'tq' }, el('h2', { id: 'tq' }, T.quem.titulo), el('p', { class: 'op-suave od-ar' }, T.quem.frase),
    el('div', { class: 'op-escolhas od-ar' }, lista.map(p => el('button', { type: 'button', 'aria-pressed': String(p.id === v.eu), onclick: () => { guardar({ ...v, eu: p.id }); location.reload(); } }, `${p.nome}, ${T.oficios[p.oficio]}${p.sentinela ? '' : `, ${T.quem.aprendiz}`}${p.id === v.pessoa?.id ? ` (${T.quem.eu})` : ''}`))),
    el('div', { class: 'op-botoes' }, botao(T.quem.fechar, () => j.close()), botao(T.quem.recomecar, () => { apagar(); location.reload(); })));
  j.addEventListener('close', () => j.remove()); document.body.append(j); j.showModal();
}
export function tarefa(id, { caso, aoEntregar, aoSair }) {
  const t = TAREFA[id], regra = TAREFAS[id], nome = `tarefa-${id}`, aviso = el('p', { class: 'op-aviso', role: 'status', hidden: true }), titulo = dia(t.titulo, caso.dia); let campo, resposta;
  if (regra.tipo === 'escrever') { const a = el('textarea', { id: nome, rows: 4, value: t.comeco, 'aria-describedby': t.dica ? `${nome}-dica` : null }); campo = el('div', { class: 'op-campo' }, el('label', { for: nome }, t.campo), a); resposta = () => a.value; }
  else { const um = regra.tipo === 'escolher', linhas = t.itens.map((x, i) => marcar(um ? 'radio' : 'checkbox', nome, `${nome}-${i}`, i, x));
    campo = conjunto(um ? T.tarefa.escolha : T.tarefa.marque, linhas); resposta = () => linhas.flatMap((l, i) => l.firstChild.checked ? [i] : []); }
  return el('form', { class: 'op-bloco chama od-tarefa', novalidate: true, onsubmit: e => { e.preventDefault(); const r = conferirTarefa(id, resposta()); if (r.aceita) return aoEntregar({ tarefa: id, resposta: resposta() }); aviso.textContent = T.tarefa.dicas[r.dica]; aviso.hidden = false; } },
    el('div', { class: 'op-bloco-topo' }, icone('pessoa'), el('h2', {}, titulo), etiqueta(virgulas(T.oficios[id], T.minutos(t.minutos)))), el('p', { class: 'op-suave' }, t.porque), t.original && el('figure', { class: 'op-bloco' }, el('figcaption', { class: 'op-nota' }, t.original[0]), el('p', {}, t.original[1])),
    t.fatos && el('ul', { class: 'od-pontos' }, t.fatos.map(f => el('li', {}, f))), campo, t.dica && el('p', { class: 'op-nota', id: `${nome}-dica` }, t.dica), aviso,
    el('div', { class: 'op-botoes' }, el('button', { class: 'op-botao cheio', type: 'submit' }, T.tarefa.enviar), aoSair && botao(T.tarefa.depois, aoSair)));
}
