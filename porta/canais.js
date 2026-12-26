// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// "To report today": the country's official channels. The facts come from modulos/denuncia.js, and we only say a channel is anonymous when its own page says so.
import { h } from './tela.js';
import { T } from './textos.pt.js';
import W from '../modulos/denuncia.pt.js';
import { canaisDe, SEM_CANAL } from '../modulos/denuncia.js';
import { cartaoDe, discavel } from '../modulos/indice.js';
import { telefone } from '../modulos/telefone.js';
import { onde, duvida } from '../modulos/onde.js';
import { SIGLA } from '../idiomas/tr.js';
import { vivo, conferencia, cartao, porAssunto } from './cartoes.js';
const fora = { target: '_blank', rel: 'noopener noreferrer' }, lugar = c => W.lugares[c.lugar] ?? c.lugar;
const horario = q => !q ? null : q === '24h' ? W.sempre : W[q[0]](q[1], q[2]);
const canal = c => h('li.op-bloco.sc-contato', h('b', c.nome), c.lugar && h('span.op-suave', lugar(c)),
  c.numero && h(`a.op-ligar${c.numero.length > 3 ? '.longo' : ''}`, { href: `tel:${discavel(c.numero)}` }, telefone(h, c.numero), h('small', T.tocar)),
  c.link && h('a.op-botao', { href: c.link, ...fora, 'aria-label': `${T.abrirSite}: ${c.nome}` }, T.abrirSite), c.whatsapp && [h('a.op-botao', { href: c.whatsapp, ...fora, 'aria-label': `WhatsApp: ${c.nome}` }, 'WhatsApp'), h('p', W.whatsapp)],
  c.guarda && h('p.sc-alcance', `${W.guarda[c.guarda]}.`), (c.gratis || c.horario) && h('p.sc-prazo', [c.gratis && W.gratis, horario(c.horario)].filter(Boolean).map(x => `${x}.`).join(' ')), W.diz[c.id] && h('p', W.diz[c.id]),
  h('p.op-nota', conferencia(c), '. ', h('a', { href: c.fonte, ...fora, 'aria-label': `${T.fonte}: ${c.nome}` }, T.fonte)));
/**
 * The channels of the chosen country. t: { lugar, todos, outros, assuntos, mais } comes from the caller. Where the channel changes with the state, the person picks theirs: 27 cards at once help no one.
 */
export const paraDenunciar = t => vivo(h('div.sc-denunciar'), () => {
  if (duvida()) return null; const todos = canaisDe(onde()), nacionais = todos.filter(c => !c.lugar), locais = todos.filter(c => c.lugar), sem = SEM_CANAL[onde()] ?? [];
  if (!todos.length) return h('p.op-aviso', W.semCanal);
  const id = 'denuncia-lugar', ver = h('div', { role: 'status' }), nomes = [...locais.map(lugar), ...sem].sort((a, b) => a.localeCompare(b, SIGLA));
  const mostrar = nome => ver.replaceChildren(...(sem.includes(nome) ? [h('p.op-aviso', W.semLugar)] : nome ? [h('ul.sc-contatos', locais.filter(c => lugar(c) === nome).map(canal))] : []));
  const extras = (t.mais[onde()] ?? []).map(c => ({ ...cartaoDe(c), assuntos: [c.quando] }));
  return [locais.length > 0 && [h('div.sc-pais', h('label', { for: id }, t.lugar), h('select', { id, onchange: ev => mostrar(ev.target.value) }, h('option', { value: '' }, t.escolha), nomes.map(n => h('option', { value: n }, n)))), ver],
    nacionais.length > 0 && h('ul.sc-contatos', nacionais.map(canal)), extras.length > 0 && h('details.op-detalhe.sc-assunto', h('summary', t.outros), h('ul.sc-contatos', extras.map(cartao))), porAssunto(t.assuntos)];
});
