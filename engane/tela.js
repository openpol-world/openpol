// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Fool our guard: the same filter that reads evidence, open for anyone to try. It runs here, on the device, and sends nothing.
import { $, el, botao, moldura } from '../teia/pecas.js';
import { irmas } from '../chamado/irmas.js';
import { examinarProva } from '../contrainteligencia/prova.js';
import { T } from './textos.pt.js';
import { olho } from './olho.js';
import { PLACAR, mandar } from './placar.js';

moldura(T, irmas('guarda'));
const c = el('canvas', { 'aria-hidden': 'true' }), campo = el('textarea', { id: 'frase', rows: 3, maxlength: 2000, placeholder: T.dica, spellcheck: 'false' }), diz = el('div.en-diz', { role: 'status' });
const abre = el('div.en-abre', el('h1', T.h), el('p', T.p)), depois = el('div');
// The verdict takes the place of the title: whoever tried sees the answer without scrolling
const responde = (...x) => { abre.hidden = true; diz.replaceChildren(...x); depois.replaceChildren(); };
let laudo; const O = olho(c, { fim: mostra });
const manda = el('a.op-botao.cheio', { target: '_blank', rel: 'noopener' }, T.manda);
function tenta(texto) { if (texto !== undefined) campo.value = texto; if (!campo.value.trim()) return campo.focus(); laudo = { ...examinarProva(campo.value), frase: campo.value }; responde(el('h2', T.lendo)); O.le(campo.value, !laudo.limpa); }
function mostra() {
  if (laudo.limpa) { manda.href = mandar(laudo.frase); responde(el('h2', T.passou), el('p', T.passouP)); return depois.replaceChildren(el('div.op-botoes', manda), el('p.en-nota', T.mandaP)); }
  responde(el('h2.en-rubra', T.pegou), el('ul', [...new Set(laudo.achados.map(a => a.texto))].slice(0, 3).map(t => el('li', t)))); depois.replaceChildren(el('p.en-nota', T.denovo));
}
campo.addEventListener('input', () => { if (diz.childElementCount) { diz.replaceChildren(); depois.replaceChildren(); abre.hidden = false; O.volta(); } });
campo.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); tenta(); } });
const P = T.placar.split(/\{[ab]\}/), numeros = T.placar.indexOf('{a}') < T.placar.indexOf('{b}') ? [PLACAR.pega, PLACAR.de] : [PLACAR.de, PLACAR.pega];
$('#tela').classList.add('en'); $('#tela').replaceChildren(
  el('section.en-cena', c, el('div.en-lado', el('div.en-alto', abre, diz), el('label.so-leitor', { for: 'frase' }, T.campo), campo, el('div.op-botoes', botao(T.envia, () => tenta(), '.cheio')), el('div.en-ideias', el('span', T.ideias), el('button', { type: 'button', onclick: () => tenta(T.exPega) }, T.pega), el('button', { type: 'button', onclick: () => tenta(T.exPassa) }, T.passa)), depois)),
  el('section.en-placar', el('p.en-grande', P[0], el('b', { dir: 'ltr' }, String(numeros[0])), P[1], el('b', { dir: 'ltr' }, String(numeros[1])), P[2]), el('p', T.falta), el('p.en-nota', T.priv), el('div.op-botoes', el('a.op-botao', { href: '../escuta/#contra' }, T.volta), el('a.op-botao', { href: '../carceragem/' }, T.cela))));
