// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Report on screen: three keys, one sheet, handed to the person attacked.
import { tr, virgulas } from '../idiomas/tr.js';
import { T } from './textos.pt.js';
import { el, botao, ligacao, abre, blocos, bloco, dentro, detalhe, etiqueta } from './tela.js';
import { escrever, levar } from './relatorio.js';
import { chaves as desenhos } from '../design/pecas/chaves.js';
import { escudo } from '../design/pecas/escudo.js';
import { porDia } from '../design/pecas/historia.js';
const R = T.relatorio;
export const RELATORIOS = { 'caso-4812': { autoridade: 'relatoParaAutoridade', plataforma: 'recurso' }, 'caso-3120': { autoridade: 'dossieColetivo' } };
function lista({ vista, m, lugares }) {
  const cartao = c => dentro({ l: 6, classe: 'op-caso' }, escudo(c), el('h3', {}, c.titulo), etiqueta(T.dia(c.dia)), el('a', { class: 'op-botao', href: `#relatorio/${c.numero}`, 'aria-label': `${R.abrir}: ${tr(c.titulo)}` }, R.abrir));
  const pronto = c => dentro({ l: 6 }, el('h3', {}, c.titulo), el('p', { class: 'op-suave' }, c.relato), etiqueta(R.emDias(c.dia), 'luz'));
  vista([abre(R.lista, R.listaFrase), blocos(lugares('relatorio'), bloco(R.preparo, { i: 'documento' }, blocos(Object.keys(RELATORIOS).map(id => cartao(m.nucleo.caso(id))))), bloco(R.solucionados, { i: 'sabemos' }, blocos([...m.nucleo.casos.values()].filter(c => c.estado === 'solucionado').map(pronto))))]);
}
export function vistaRelatorio({ vista, m, numero, lugares }) {
  const id = `caso-${numero}`, para = RELATORIOS[id]; if (!para) return lista({ vista, m, lugares });
  if (m.nucleo.parado) return vista([abre(T.chegada.parada), blocos(lugares('relatorio'), bloco(T.chegada.paradaTitulo, { i: 'vigia', classe: 'chama', sub: T.chegada.paradaPorque }, el('div', { class: 'op-botoes' }, ligacao(T.chegada.irAoFreio, '../conselho/#freio', true))))]);
  const caso = m.nucleo.caso(id), eu = { para: 'autoridade', resistiu: id === 'caso-3120', assinada: false }; desenha();
  function desenha(foco) {
    const f = escrever(caso, eu.para, para[eu.para]), r = levar(m.nucleo, f, { ...eu, juri: m.juris?.[id] }), muda = (o, alvo) => () => { Object.assign(eu, o); desenha(alvo); }, falta = r.chaves.find(k => !k.ok);
    const parte = (nome, itens, classe) => itens.length > 0 && dentro({ l: 6, classe }, el('h3', {}, nome), el('ul', { class: 'od-pontos' }, itens.map(x => el('li', {}, x))));
    const passo = k => k.ok ? null : k.id === 'prova' ? botao(R.pericia, muda({ resistiu: true }, '#chaves'), { cheio: true }) : k.de === 'assinatura' ? botao(R.assinar, muda({ assinada: true }, '#chaves'), { disabled: !eu.resistiu, cheio: k === falta }) : k.de === 'juri' ? ligacao(R.irJuri, '#juri', true) : null;
    vista([abre(r.liberada ? R.pronto : R.titulo, r.liberada ? R.fim : null, virgulas(T.caso(caso.numero), T.dia(caso.dia).toLowerCase())), blocos(
      Object.keys(para).length > 1 && bloco(R.para, { i: 'pessoa' }, el('div', { class: 'od-dois', role: 'group', 'aria-label': R.para }, Object.keys(para).map(p => el('button', { type: 'button', id: `para-${p}`, 'aria-pressed': String(p === eu.para), onclick: muda({ para: p, assinada: false }, `#para-${p}`) }, R.destinos[p])))),
      bloco(R.tresChaves, { id: 'chaves', classe: r.liberada ? '' : 'chama', i: 'guardado', etiqueta: R.abertas(r.chaves.filter(k => k.ok).length, r.chaves.length), tom: r.liberada && 'luz' }, el('ol', { class: 'op-chaves od-chaves' }, r.chaves.map((k, i) => { const [nome, sim, nao] = R.chaves[k.de ?? k.id]; return el('li', { class: 'op-bloco', 'data-ok': k.ok }, desenhos[k.de === 'assinatura' ? 0 : i](), el('h3', {}, nome), etiqueta(k.ok ? R.aberta : R.fechada, k.ok && 'luz'), el('p', {}, k.ok ? sim : nao), el('div', { class: 'op-botoes' }, passo(k))); })), eu.assinada && el('p', { class: 'op-nota' }, R.assinou)),
      bloco(R.folha, { i: 'documento', etiqueta: R.destinos[eu.para] }, el('p', {}, el('b', {}, f.titulo)), el('p', { class: 'op-suave' }, f.relato), blocos(parte(R.provado, f.provado.map(x => x.texto)), parte(R.provavel, f.provavel.map(x => x.texto), 'incerto'), parte(R.naoSabemos, f.naoSabemos, 'incerto')),
        detalhe(R.historia, el('ol', { class: 'op-historia' }, porDia(f.passos).reverse().map(d => el('li', {}, el('time', {}, T.dia(d.dia)), d.passos.map(p => el('p', {}, p.texto))))))),
      bloco(R.trilhaTitulo, { i: 'guardado', sub: `${f.trilha.length ? R.trilha(f.trilha.length) : R.semTrilha} ${R.destinoTxt[eu.para]}` }, el('div', { class: 'op-botoes' }, ligacao(R.voltar, '#relatorio'), ligacao(T.ficha.voltar, '#turno'))))], foco ? { foco } : {});
  }
}
