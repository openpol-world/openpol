// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP was speaking and a sign of danger appeared. He has already gone silent; here the page asks in writing, with the phone numbers in view, and understands the written answer.
// It only loads at that moment. Nothing here leaves the device: the sentence that raised the sign only goes to the AI after the “No”.
import { juntar, discavel } from '../modulos/indice.js'; import { onde } from '../modulos/onde.js'; import { telefone } from '../modulos/telefone.js'; import { semCerteza } from '../porta/cartoes.js';
import { emPerigo } from '../porta/simulacao.js'; import { jeito, foiJeito } from '../porta/figura.js'; import { dupla } from '../porta/duplo.js'; import S from '../porta/simulacao.pt.js'; import C from '../porta/caminho.pt.js';
const el = (nome, props, ...dentro) => { const e = Object.assign(document.createElement(nome), props); e.append(...dentro.filter(Boolean)); return e; };
const nome = c => el('span', {}, [...c.ids.map(i => (c.proprio && c.id === i ? c.para : C.topo[i])), c.alcance].filter(Boolean).join('. ')), liga = c => c.numero ? el('a', { href: `tel:${discavel(c.numero)}` }, el('b', {}, telefone(el, c.numero)), nome(c)) : el('a', { href: c.link, target: '_blank', rel: 'noopener noreferrer' }, nome(c));

/** The emergency line and the listening line of the person's country, to call with one tap, and the door to the other contacts. Not knowing the country, he says so, and each number leads to where it works */
export function fones(guia, ids = ['policia', 'escuta']) {
  const caixa = el('div', { className: 'nc-fones', role: 'group' }, semCerteza() && el('p', {}, semCerteza()), ...juntar(onde(), ids).map(liga), guia && el('a', { href: guia, className: 'mais' }, el('span', {}, C.topo.titulo)));
  caixa.setAttribute('aria-label', C.topo.titulo); return caixa;
}
const b = (nome, faz, cheio) => el('button', { type: 'button', className: `op-botao${cheio ? ' cheio' : ''}`, onclick: faz }, nome);
/** The question. falava: he was speaking aloud, and says he stopped. aoSim and aoNao receive the tap, and aoNao carries the sentences of the conversation that follows; le(texto) understands what the person wrote. Doubt never becomes a no: a second doubtful answer counts as a yes */
export function perguntar({ guia, falava = false, aoSim, aoNao }) {
  let duvidas = 0; const { sim, nao, volta, agora } = S.calei, nega = () => aoNao({ volta, agora, nao }), p = el('p', {}, falava ? S.calei.p : agora), igual = t => t.trim().toLowerCase().replace(/[\s\p{P}]+/gu, ' ').trim();
  return { peca: el('div', { className: 'nc-perigo' }, p, el('div', { className: 'nc-sim-nao' }, b(sim, aoSim, true), b(nao, nega)), fones(guia)),
    le(texto) { const k = igual(texto) === igual(nao) ? 'nao' : igual(texto) === igual(sim) ? 'perigo' : emPerigo(texto); if (k === 'nao') return nega(); if (k === 'perigo' || duvidas++) return aoSim(); p.textContent = S.emPerigo.denovo; } };
}
/** "I'll die of embarrassment": the AI did not come, and he asks once whether it was a manner of speaking, like the SOS and the Station. Only a clear answer that it was a manner of speaking lets the conversation go on; any other counts as a call for help. Without the question in the language, returns nothing */
export function perguntarJeito({ aoSim, aoNao }) {
  const j = jeito(), d = dupla(); if (!j || !d) return null; const nega = () => aoNao(j.foi);
  return { peca: el('div', { className: 'nc-perigo' }, el('p', {}, j.pergunta), el('div', { className: 'nc-sim-nao' }, b(j.foi, nega), b(d.crise, aoSim))), le: texto => (foiJeito(texto) ? nega() : aoSim()) };
}
/** Before the page changes: he says where he is taking them, and that he does not appear there. The phone numbers are already here. Whoever taps one, or writes, is not taken: `espere` stops the clock, and the button stays */
export function levar({ guia, ids, aoIr, prazo = 10000 }) {
  let relogio = setTimeout(aoIr, prazo); const espere = () => { clearTimeout(relogio); relogio = null; }, telefones = fones(guia, ids), ir = b(S.calei.ir, () => { espere(); aoIr(); }, true); telefones.addEventListener('click', espere);
  return { peca: el('div', { className: 'nc-perigo' }, el('p', {}, S.calei.leva), ir, telefones), espere };
}
/** Whoever is under 18, or speaks of a child: not a word goes to the AI. One fixed sentence, and their path opens */
export const passagem = para => el('div', { className: 'nc-perigo' }, el('p', {}, C.entrada.frase), el('a', { className: 'op-botao cheio', href: para }, C.seguir), fones(null, ['policia', 'escuta', 'crianca']));
