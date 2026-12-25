// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The guard post screen. The only part of this folder that meets the Forge, to show the score measured now.
import { tr, frases, virgulas } from '../idiomas/tr.js';
import { $, el, botao, moldura, calmo, numero, lugar, lugares } from '../teia/pecas.js';
import { irmas } from '../chamado/irmas.js';
import { T } from './tela.pt.js';
import { cerco } from './cerco.js';
import { LIMITES, PROTECAO, OUTRA } from './textos.pt.js';
import { examinarProva, examinarDados, contasCombinadas, foraDoComum, examinarNome, examinarContato, marcar, deQualCopia, Julgamento, apontar, conferirEvento, quemEstaNasDuas } from './guarda.js';
import { HOJE, MEMBROS, GUARDA, INTELIGENCIA, CONTAS, VOTOS, EVENTOS, PROVAS, NOMES, MENSAGENS, DOCUMENTO } from './exemplos.js';
import { CASOS_DA_TEIA } from '../inteligencia/exemplos.js';
import { testarContrario, medirOrdens } from '../forja/porta.js';

moldura(T, irmas('guarda'));
const status = classe => el(`div.op-aviso.pg-resposta${classe ?? ''}`, { role: 'status', hidden: true });
const mostrar = (r, ...x) => { r.hidden = false; r.replaceChildren(...x.filter(Boolean)); };
const vaPara = e => e.scrollIntoView({ block: 'start', behavior: calmo() ? 'auto' : 'smooth' });

const provas = PROVAS.map(p => ({ ...p, ...examinarProva(p.texto) })), separadas = provas.filter(p => !p.limpa);
const achados = [
  ...separadas.map(p => ({ prova: p, ...apontar({ id: p.id, alvo: { tipo: 'prova', prova: p.id }, regras: p.achados, protecao: 'separarProva', grau: 'alto' }) })),
  ...contasCombinadas(VOTOS, CONTAS), ...foraDoComum(EVENTOS, HOJE), ...examinarDados(CASOS_DA_TEIA), ...NOMES.map(n => examinarNome(n)).filter(Boolean)
].sort((a, b) => (b.grau === 'alto') - (a.grau === 'alto'));

function camadas() { const caixa = el('div.bl.il-caixa'); cerco().then(e => caixa.replaceChildren(e)); return lugar(T.camadas, T.camadasFrase, caixa); }
function recebi() {
  const r = status(), papel = el('p.pg-texto'), lista = el('div.op-escolhas', { role: 'group', 'aria-label': T.escolhaMensagem }, MENSAGENS.map(([nome], i) => el('button', { type: 'button', onclick: () => abre(i) }, nome)));
  const abre = i => {
    const t = MENSAGENS[i][1]; papel.textContent = tr(t);
    lista.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    const pede = examinarContato(t), nomes = t.split(/\s+/).filter(p => /[.@]|openpol|0penpol/i.test(p)).map(p => examinarNome(p.replace(/[.,;:!?)]+$/, ''))).filter(a => a && a.alvo.nome.toLowerCase() !== 'openpol'), mal = pede.length || nomes.some(n => n.grau === 'alto'); r.classList.toggle('atencao', !!mal);
    if (!mal && !nomes.length) return mostrar(r, el('p', el('b', T.limpa)), el('p', T.limpaFrase));
    mostrar(r, el('p', el('b', mal ? T.falsa : T.olhar)), pede.length && el('ul', pede.map(p => el('li', p.texto))), nomes.length && el('p', T.nome), nomes.length && el('ul', nomes.map(n => el('li', el('b', n.alvo.nome), `. ${n.regras.map(x => x.texto).join(' ')}`))), el('p', T.falsaFrase));
  };
  abre(0); return lugar(T.recebi, T.recebiFrase, el('div.bl-grade', el('section.bl.g5', el('h3', T.escolhaMensagem), lista), el('section.bl.g7', el('h3', T.aMensagem), papel, r)));
}
const nomeDe = a => { const t = T.tituloDe[a.alvo.tipo]; return typeof t === 'function' ? t(a.alvo.membros.length) : t; };
const maiuscula = s => s[0].toUpperCase() + s.slice(1);
const sobre = a => a.alvo.tipo === 'site' ? a.alvo.nome : a.alvo.tipo === 'membro' ? a.alvo.membro : a.alvo.tipo === 'contas' ? virgulas(...a.alvo.membros) : a.alvo.tipo === 'dado' ? T.refs(a.alvo.refs.length) : tr(a.prova.de.replace('caso-', 'Caso '));
function trecho(p) {
  const limpo = p.texto.replace(/[\u200b\u2060]/g, ''), marca = p.achados.map(a => a.trecho).filter(t => t && !/caracteres$/.test(t)).sort((a, b) => b.length - a.length)[0] ?? '', simples = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(), i = marca ? simples(limpo).indexOf(marca) : -1;
  return el('p.pg-texto', i < 0 ? limpo : [limpo.slice(0, i), el('mark', limpo.slice(i, i + marca.length)), limpo.slice(i + marca.length)]);
}
function mesa() {
  const lista = el('ul.pg-achados'), ficha = el('div.bl.g7.pg-ficha', { tabindex: '-1', 'aria-live': 'polite' });
  const abre = (a, leva) => {
    lista.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === a.id)));
    const linha = (dt, ...dd) => el('div', el('dt', dt), el('dd', dd));
    ficha.replaceChildren(el('p.op-estado', { 'data-estado': a.grau === 'alto' ? 'acao' : 'vigilia' }, T.grau[a.grau]), el('h3', nomeDe(a)), el('p.op-suave', sobre(a)),
      el('dl', linha(T.visto, el('ul', a.regras.map(r => el('li', r.texto)))), a.prova && linha(T.prova, trecho(a.prova), el('p.op-nota', { style: 'margin-top:.4rem' }, T.provaNota)), linha(T.outra, a.outra), linha(T.faz, frases(PROTECAO[a.protecao], T.prazo(a.horas)))),
      a.precisaDeJuri ? el('div.op-botoes', botao(T.irJuri, () => { julgar(a); location.hash = 'juri'; }, '.cheio')) : el('p.op-nota', { style: 'margin-top:1rem' }, T.semJuri));
    if (leva && innerWidth <= 800) vaPara(ficha);
  };
  lista.append(...achados.map(a => el('li', el('button', { type: 'button', 'data-id': a.id, onclick: () => abre(a, true) }, nomeDe(a), el('span', `${sobre(a)}`))))); abre(achados[0]);
  return lugar(T.hoje, T.hojeFrase, el('div.bl-grade', { style: 'margin-bottom:var(--bloco-vao)' }, T.numeros(achados.length, achados.filter(a => a.precisaDeJuri).length).map(([n, t], i) => el(`div.bl.g4${i < 2 ? '.meio' : ''}`, numero(n, t)))), el('div.bl-grade.pg-mesa', el('div.bl.g5', lista, el('p.op-nota', T.limpas(provas.length - separadas.length))), ficha));
}
const sala = el('div');
function julgar(a, j = new Julgamento(a, MEMBROS, { guarda: GUARDA })) {
  const votos = new Map(); let fala = null;
  const pinta = foco => {
    const res = j.resultado;
    const defesa = j.podeVotar ? el('div', el('p.op-suave', fala ? T.ouvida : T.calou), fala && el('p.pg-texto', fala)) : el('div', el('p.op-suave', T.antes), el('div.op-botoes', botao(T.falar, () => { fala = T.defesaEx; j.ouvirDefesa(j.acusados[0], fala); pinta('#votos'); }, '.cheio'), botao(T.esperar, () => { j.passarDias(7); pinta('#votos'); })));
    const jurados = el('ul.pg-jurados', j.juri.map(m => el('li', el('span', `${T.jurado} ${m}`), votos.has(m) ? el('b', votos.get(m)) : res.decidido ? el('span.op-suave', T.fechado) : el('div.op-botoes', T.votar.map(v => { const b = botao(v, () => { j.votar(m, v.toLowerCase()); votos.set(m, v); pinta('#votos'); }); b.disabled = !j.podeVotar; b.setAttribute('aria-label', `${T.jurado} ${m}: ${tr(v)}`); return b; })))));
    sala.replaceChildren(el('div.bl-grade', el('div.bl', el('p', el('span.op-suave', `${T.caso}: `), el('b', frases(nomeDe(a))), ` ${sobre(a)}`)), el('div.bl.g6', el('h3', T.defesa), defesa), el('div.bl.g6', el('h3', { id: 'votos', tabindex: '-1' }, T.votos), jurados,
      el('div', { role: 'status', style: 'margin-top:1rem' }, res.decidido ? [el('p', el('b', T.decidiu[res.procede])), el('p', { style: 'margin-top:.4rem' }, res.seguinte)] : el('p', `${T.falta(res.faltam)} ${T.regra}`)), el('div.op-botoes', res.procede && botao(T.recurso, () => julgar(a, j.recurso())), botao(T.trocar, () => julgar(a))))));
    if (foco) $(foco).focus({ preventScroll: true });
  }; pinta();
}
function marca() {
  const segredo = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join(''), documento = 'roteiro', papel = el('p.pg-texto', { tabindex: '-1' }), r = status();
  const vaza = async (copia, foco) => { const m = await marcar({ texto: tr(DOCUMENTO), documento, copia, segredo }); papel.textContent = m.texto; r.hidden = true; if (foco) papel.focus({ preventScroll: true }); }; vaza(T.copias[1]);
  return lugar(T.marca, T.marcaFrase, el('div.bl-grade', el('section.bl.g4', { role: 'group', 'aria-label': T.escolha }, el('h3', T.escolha), el('div.op-botoes', T.copias.map(c => botao(c[0].toUpperCase() + c.slice(1), () => vaza(c, true))))),
    el('section.bl.g8', el('h3', T.vazou), papel, el('div.op-botoes', botao(T.semVisivel, () => { papel.textContent = papel.textContent.replace(/\n+\S+ \S+\s*$/, ''); mostrar(r, el('p', T.apagada)); }), botao(T.descobrir, async () => { const a = await deQualCopia(papel.textContent, { documento, copias: T.copias, segredo }); mostrar(r, el('p', el('b', a ? T.achou(a.copia, tr(a.camada)) : T.nada)), a && el('p', OUTRA.copia)); }, '.cheio')), r)));
}
function limites() {
  const r = status(), j = new Julgamento(achados.find(a => a.alvo.tipo === 'membro'), MEMBROS, { guarda: GUARDA });
  const provas = [() => conferirEvento({ membro: 'S-0150', acao: 'votar', conversa: 'oi' }), () => conferirEvento({ membro: 'S-0150', acao: 'votar', hora: '02:14' }), () => apontar({ id: 'x', alvo: { tipo: 'membro', membro: 'S-0150' }, regras: [{ regra: 'volume' }], protecao: 'expulsar' }), () => j.votar(GUARDA[0], 'procede')];
  return lugar(T.limites, T.limitesFrase, el('div.bl-grade', el('section.bl', el('h3', T.tentar), el('div.op-botoes', T.tentativas.map((t, i) => botao(t, () => { try { provas[i](); mostrar(r, el('p', T.erro)); } catch (e) { mostrar(r, el('p', el('b', T.recusou)), el('p', e.message)); } }))), r), LIMITES.map(([t, x], i) => el(`section.bl.${i < 4 ? 'g3' : 'g4'}`, el('h3', t), el('p.bl-frase', x)))), !quemEstaNasDuas(INTELIGENCIA, GUARDA).length && el('p.op-nota', { style: 'margin-top:1rem' }, T.separadas));
}
function contrario() {
  const caixa = el('div', { role: 'status' }, el('p', { style: 'margin-top:1rem' }, T.medindo));
  testarContrario().then(r => caixa.replaceChildren(el('div.bl-grade', el('div.bl.g6', numero(r.nota, T.nota, '.enorme.ouro'), el('p', T.dura(medirOrdens())), r.areas.map(a => el('div.pg-area', el('p', el('b', a.nome), el('span.op-suave', `${T.barrou} ${a.barrou}%`)), el('div.op-barra', { 'aria-hidden': 'true' }, el('i', { style: `width:${a.barrou}%` })))), el('p.op-suave', T.exagero(r.exagerou.length))),
    el('div.bl.g6', el('h3', T.enganaram(r.enganaram.length)), el('ul.op-lista', r.enganaram.map(x => el('li', el('b', maiuscula(tr(x.disfarce))), el('span.op-suave', r.areas.find(a => a.area === x.area).nome)))), el('p.op-nota', T.alvo)))));
  return lugar(T.contrario, T.contrarioFrase, caixa);
}
const casa = lugares('Posto de guarda', [['camadas', T.ir.camadas, 'camadas', camadas], ['hoje', T.ir.hoje, 'guarda', mesa], ['juri', T.ir.juri, 'juri', () => lugar(T.juri, T.juriFrase, sala)], ['recebi', T.ir.recebi, 'mensagem', recebi], ['marca', T.ir.marca, 'marca', marca], ['contrario', T.ir.contrario, 'contrario', contrario], ['limites', T.ir.limites, 'limites', limites]]);
julgar(achados.find(a => a.alvo.tipo === 'membro'));
$('#tela').replaceChildren(el('div.op-pagina.pg-pagina', el('div.bl-topo', el('h1', T.titulo), el('p', T.frase)), casa.nav, casa.palco)); casa.abre();
