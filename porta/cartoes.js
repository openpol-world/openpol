// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Contacts on screen for the Station and the Bridge, from the single list (modulos/paises/), always for the person's country.
import { h } from './tela.js';
import { LINGUA, fala, tr } from '../idiomas/tr.js';
import { T, data } from './textos.pt.js';
import { cartaoDe, todosDe, juntar, faltam, discavel, semAmbulancia } from '../modulos/indice.js';
import { PAPEIS, SEM_AMBULANCIA, QUAL_PAIS } from '../modulos/papeis.js';
import { isolar, telefone } from '../modulos/telefone.js';
import { onde, mudar, nomes, duvida } from '../modulos/onde.js'; import { daRede, FRASE } from '../modulos/pela-rede.js';
import { fraseGeral } from './falta.js';
const fora = { target: '_blank', rel: 'noopener noreferrer' }, OUTRO = 'mundo';
export const vivo = (e, fn) => { e.dataset.pais = ''; e.refazer = () => e.replaceChildren(...[fn()].flat(9).filter(x => x != null && x !== false).map(x => isolar(x))); e.refazer(); return e; };
let conta = 0;
/** The day someone read the official page, written in the language of the screen */
export const conferencia = c => tr(c.conferido ? `Conferido em ${data(`${c.conferido}T12:00`)}` : 'A conferir');
/** The country changed, by the person's hand or by the network: everything that depends on it is redone */
export const acertarPais = () => { document.querySelectorAll('.sc-pais select').forEach(s => { s.value = onde(); s.querySelector('[value=""]')?.remove(); }); document.querySelectorAll('[data-pais]').forEach(e => e.refazer?.()); };
/** "Contacts for: Brazil". It comes already chosen when the device makes the country clear. In doubt, the box itself asks, with the likely ones first */
export const escolherPais = () => { const id = `pais-${++conta}`; return h('div.sc-pais', h('label', { for: id }, T.demo.pais), h('select', { id, onchange: ev => { mudar(ev.target.value); acertarPais(); } }, [duvida() && h('option', { value: '', selected: true, disabled: true }, fala(...QUAL_PAIS.pergunta)), ...nomes().map(([v, nome]) => h('option', { value: v, selected: !duvida() && v === onde() }, nome))].filter(Boolean))); };
/** Replaces {policia} and {ambulancia} with the number of the country, or with both when it changes with the operator or the phone: "111 or 1111". Where we do not have the right number, it says to call the local emergency */
const ditos = id => { const l = onde() === OUTRO ? [] : [...new Set(todosDe(onde(), id).map(p => p.numero).filter(Boolean))]; return l.length && new Intl.ListFormat(LINGUA, { type: 'disjunction' }).format(l); };
export const numeros = texto => isolar(texto.replace(/\{(\w+)\}/g, (_, id) => ditos(id) || T.demo.emergencia));
/** Title and sentence with the number of the country, which changes along when the person changes country */
export const abreVivo = (titulo, frase) => vivo(h('div.op-abre'), () => [h('h1', { tabindex: '-1' }, numeros(titulo)), h('p', numeros(frase))]);
export const fraseViva = (elemento, frase) => vivo(elemento, () => numeros(frase()));

const comprido = c => c.numero.length > 3 ? '.longo' : '';
export const cartao = c => h('li.op-bloco.sc-contato', h('b', c.nome), h('span.op-suave', c.assuntos.join('. ')),
  c.numero ? h(`a.op-ligar${comprido(c)}`, { href: `tel:${discavel(c.numero)}` }, telefone(h, c.numero), h('small', T.tocar)) : c.link ? h('a.op-botao', { href: c.link, ...fora, 'aria-label': `${T.abrirSite}: ${c.nome}` }, T.abrirSite) : h('p', `${c.contato}.`),
  c.alcance && h('p.sc-alcance', `${c.alcance}.`), c.prazo && h('p.sc-prazo', `${c.prazo}.`), h('p', c.nota), h('p.op-nota', conferencia(c), '. ', h('a', { href: c.fonte, ...fora, 'aria-label': `${T.fonte}: ${c.nome}` }, T.fonte)));
export const avisoAmbulancia = ids => semAmbulancia(onde(), [ids].flat()) ? fala(...SEM_AMBULANCIA) : null;
const comAviso = (ids, desenha, marca) => { const lista = juntar(onde(), ids), falta = avisoAmbulancia(ids), antes = lista.filter(c => ids.indexOf(c.ids[0]) < ids.indexOf('ambulancia')).length, tudo = lista.map(desenha); if (falta) tudo.splice(antes, 0, h(`${marca}.op-aviso.atencao`, falta)); return tudo; };
export const contatos = ids => vivo(h('ul.sc-contatos'), () => comAviso([ids].flat(), cartao, 'li'));
/** If the country lacks the contact for a step, the screen must say so instead of leaving the person searching. */
export const doPasso = ids => [contatos(ids), vivo(h('div'), () => !juntar(onde(), [ids].flat()).length && !avisoAmbulancia(ids) && h('p.op-nota', T.demo.nada)), escolherPais()];
export const discar = (rotulos, ...mais) => { const caixa = h('div.sc-discar'); return vivo(caixa, () => { const lista = juntar(onde(), Object.keys(rotulos)); caixa.classList.toggle('longos', lista.some(c => !c.numero || comprido(c))); return [comAviso(Object.keys(rotulos), c => { const frase = h('small', c.ids.map(id => h('span', c.proprio && c.id === id ? c.para : rotulos[id])), c.alcance && h('span.sc-alcance', `${c.alcance}.`));
  return c.numero ? h(`a.op-ligar${comprido(c)}`, { href: `tel:${discavel(c.numero)}` }, telefone(h, c.numero), frase) : h('a.op-ligar.longo.site', { href: c.link, ...fora }, c.nome, frase); }, 'p'), mais]; }); };
export const porAssunto = lista => vivo(h('div'), () => lista.map(([nome, ids]) => juntar(onde(), ids).length > 0 && h('details.op-detalhe.sc-assunto', h('summary', nome), contatos(ids))));
/** Shows the oldest check date among these contacts. If one was never read, it says "a conferir" (to be checked). */
const conferidos = ids => conferencia(juntar(onde(), ids).reduce((a, b) => !a.conferido || a.conferido <= (b.conferido ?? '') ? a : b));
export const semCerteza = () => duvida() ? fala(...QUAL_PAIS.perigo) : onde() === OUTRO ? T.demo.fora : null;
/** Someone whose country is not listed must learn that before seeing any number. */
export const semPais = (pergunta = false) => { const aviso = vivo(h('div'), () => { const f = semCerteza(); return f && h('p.op-aviso.atencao', f); }); return pergunta && duvida() ? h('div.sc-qual', escolherPais(), aviso) : aviso; };
export const oQueFalta = () => vivo(h('div'), () => { if (duvida()) return null; const f = faltam(onde()), lista = f.map(id => fala(...PAPEIS[id].falta)); return (f.length > 0 || onde() === OUTRO) && h('p.op-nota', onde() === OUTRO ? fraseGeral() : T.demo.falta(new Intl.ListFormat(LINGUA).format(lista)), ' ', h('a.sc-ajudar', { href: '../casa/#de1' }, T.demo.ajudar)); });
export const socorroReal = (t, ...mais) => h('section.op-bloco.chama', !t.verdade && h('span.op-etiqueta', { 'data-tom': 'exemplo' }, T.demo.selo), h('div.op-abre', h('h1', t.titulo), h('p.sc-verdade', t.verdade ?? T.demo.frase), !t.verdade && h('p', T.demo.quem)), t.vigiado && h('p.op-aviso.atencao', t.vigiado),
  escolherPais(), semPais(), discar(t.ligar, mais), vivo(h('p.op-nota', { role: 'status' }), () => `${conferidos(Object.keys(t.ligar))}.${duvida() ? '' : ` ${daRede() ? FRASE : T.demo.relogio}`}`), oQueFalta(), document.documentElement.dataset.conferida && h('p.op-nota', 'Uma IA traduziu esta página, e ninguém que cresceu com a língua conferiu ainda. Os telefones vêm de páginas oficiais.'));
