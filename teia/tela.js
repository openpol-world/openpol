// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import { tr, frases, virgulas } from '../idiomas/tr.js';
import { $, el, num, calmo, botao, moldura, emBlocos } from './pecas.js';
import { irmas } from '../chamado/irmas.js';
import { T, CRIME } from './textos.pt.js';
import { posicionar, Ceu } from './desenho.js';
import { montar, CASOS_DA_TEIA } from '../inteligencia/exemplos.js';
import { haDias } from '../inteligencia/tempo.js';
import { idade } from '../inteligencia/sinais.js';
import { TIPO, ESTADO, CERTEZA, PAIS } from '../inteligencia/textos.pt.js';
import { ESTADOS } from '../nucleo/nucleo.js';
import { isolar } from '../modulos/telefone.js';
const FIM = /[.。।۔]$/;
import { quantas } from '../idiomas/palavras.js';

const valor = v => isolar(tr(v));
moldura(T, irmas('teia'));
const ordem = CASOS_DA_TEIA, passos = ordem.length, memoria = new Map(), quando = n => n === passos ? 0 : Math.max(0, idade(ordem[n - 1]) - 1);
function momento(n) { if (!memoria.has(n)) { const { inteligencia, nucleo } = montar({ casos: haDias(ordem, quando(n)).slice(0, n) }); memoria.set(n, { inteligencia, nucleo, ...inteligencia.analisar() }); } return memoria.get(n); }
const final = momento(passos), caso = id => final.nucleo.caso(id), sinal = id => final.sinais.find(s => s.id === id);
let agora = passos, foco = null, tocando = 0, onde, escolhido = null; const nomes = new Map();

const ceuEl = el('div.op-ceu', { role: 'group', 'aria-label': T.mapa }), tela = el('canvas', { 'aria-hidden': 'true' }); ceuEl.append(tela);
const regua = el('input', { type: 'range', id: 'tempo', min: 1, max: passos, value: passos, oninput: () => { parar(); irPara(+regua.value); } }), rotulo = el('label', { for: 'tempo' }), placar = el('output', { for: 'tempo' }), novo = el('p.te-novo');
const play = botao(T.formar, () => tocando ? parar() : tocar(), '.cheio'), ficha = el('aside.te-ficha', { 'aria-label': T.conclusoes, tabindex: '-1' }), baixo = el('div.te-baixo');
$('#tela').replaceChildren(el('div.op-pagina.te-pagina', el('div.bl-topo.te-topo', el('div', el('h1', T.titulo), el('p', T.frase)), play), el('div.te-mesa', el('div.te-coluna', el('section.bl.te-mapa', ceuEl), el('section.bl.te-tempo', rotulo, regua, placar, novo), el('section.bl.te-legenda', legenda())), ficha), baixo));
const ceu = new Ceu(tela, calmo());

function legenda() {
  const des = { caso: '<circle cx="16" cy="7" r="3" fill="#f4f1ea"/><path d="M20.2 1.6A7 7 0 1 1 12 1.4" fill="none" stroke="#f4f1ea" stroke-width="1.3"/>', solucionado: '<circle cx="16" cy="7" r="3" fill="#f4f1ea"/><circle cx="16" cy="7" r="7" fill="none" stroke="#f4f1ea" stroke-width="1.3"/>', sinal: '<circle cx="16" cy="7" r="5" fill="none" stroke="var(--ceu)" stroke-width="2.2"/>', caminho: '<path d="M0 7H32" stroke="var(--luz)" stroke-width="2.4"/>', comum: '<path d="M1 7H32" stroke="var(--suave)" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/>' };
  return el('ul.op-legenda', { 'aria-label': T.legenda }, T.leg.map(([k, nome]) => { const li = el('li'); li.innerHTML = `<svg viewBox="0 0 32 14" aria-hidden="true">${des[k]}</svg>`; li.append(nome); return li; }));
}
const grupoDe = new Map(); for (const f of final.familias) for (const id of f.casos) { const k = `${f.id}/${caso(id).crime}`; grupoDe.set(id, k); }
const cena = m => { const casos = [...m.nucleo.casos.values()], nos = [...casos.map(c => ({ id: c.id, tipo: 'caso', estado: c.estado, grupo: grupoDe.get(c.id) })), ...m.sinais.map(s => ({ id: s.id, tipo: 'sinal', comum: s.comum, grupo: s.comum ? null : grupoDe.get(s.casos[0]) }))]; return { nos, fios: m.sinais.flatMap(s => s.casos.map(c => ({ de: c, para: s.id, comum: s.comum, fraco: s.comum, parecido: s.parecido }))) }; };
function arrumar() {
  const l = ceuEl.clientWidth, a = ceuEl.clientHeight, fino = innerWidth <= 800; if (!l) return; ceu.medir(l, a);
  const c = cena(final); onde = posicionar(c.nos, c.fios, { largura: l, altura: a, folga: fino ? 45 : 58, borda: fino ? [52, 24, 34, 24] : [56, 74, 44, 74] }); nomear(c.nos, l, a); desenhar();
}
function nomear(nos, l, a) {
  nomes.clear(); const feitos = [];
  for (const k of new Set(nos.map(n => n.grupo).filter(Boolean))) {
    const prova = el('span.te-grupo', { 'aria-hidden': 'true' }, CRIME[k.split('/')[1]]); ceuEl.append(prova); const meia = Math.min(l / 2, prova.offsetWidth / 2 + 4); prova.remove();
    const ps = nos.filter(n => n.grupo === k).map(n => onde.get(n.id)), xs = ps.map(p => p.x), ys = ps.map(p => p.y), mx = xs.reduce((s, x) => s + x, 0) / xs.length, cima = Math.min(...ys), baixo = Math.max(...ys);
    const folga = p => Math.min(...nos.map(n => onde.get(n.id)).map(o => Math.hypot(Math.max(0, Math.abs(o.x - p.x) - meia), Math.max(0, Math.abs(o.y - p.y + 14) - 14))), ...feitos.map(o => Math.hypot(Math.max(0, Math.abs(o.x - p.x) - meia - o.meia), o.y - p.y)));
    const emCima = p => feitos.some(o => Math.abs(o.x - p.x) < meia + o.meia + 8 && Math.abs(o.y - p.y) < 30) ? 1000 : 0;
    const vagas = []; for (const x of [mx, Math.min(...xs), Math.max(...xs), mx - 40, mx + 40, Math.min(...xs) - meia, Math.max(...xs) + meia]) for (const y of [cima - 20, cima - 34, baixo + 50, baixo + 62]) { const p = { x: Math.min(l - meia, Math.max(meia, x)), y: Math.min(a - 4, Math.max(28, y)) }; vagas.push([folga(p) - Math.abs(p.x - mx) * .08 - (y > cima ? 5 : 0) - emCima(p), p]); }
    const p = vagas.sort((x, y) => y[0] - x[0])[0][1]; nomes.set(k, p); feitos.push({ ...p, meia });
  }
}
function desenhar() {
  const m = momento(agora), c = cena(m), ids = new Set(c.nos.map(n => n.id)), vivos = foco && new Set([...foco].filter(i => ids.has(i))); if (!onde) return;
  for (const s of m.sinais) if (!onde.has(s.id)) { const f = final.sinais.find(x => x.casos.some(k => s.casos.includes(k)) && x.tipo === s.tipo); onde.set(s.id, onde.get(f?.id ?? s.casos[0])); }
  ceu.mostrar({ ...c, onde, foco: vivos }); const tinha = document.activeElement?.dataset?.id; ceuEl.querySelectorAll('button, .te-nome, .te-grupo').forEach(e => e.remove());
  const fino = innerWidth <= 800, L = ceuEl.clientWidth, prende = (x, w) => Math.min(L - w, Math.max(w, x));
  for (const n of c.nos) {
    const p = onde.get(n.id), k = n.tipo === 'caso' ? caso(n.id) : m.sinais.find(s => s.id === n.id), nome = n.tipo === 'caso' ? `${T.caso(k.numero)}: ${tr(k.titulo)}` : `${TIPO[k.tipo]}: ${valor(k.valor)}`, claro = !vivos || vivos.has(n.id);
    ceuEl.append(el('button.te-no', { type: 'button', 'data-id': n.id, title: nome, 'aria-label': nome, 'aria-pressed': String(escolhido === n.id), style: `left:${p.x}px;top:${p.y}px`, onclick: () => n.tipo === 'caso' ? verCaso(n.id) : verSinal(k) }));
    if (n.tipo === 'sinal' && (vivos ? vivos.has(n.id) : ['conta', 'pagamento', 'numero'].includes(k.tipo) && !fino)) ceuEl.append(el(`span.te-nome${vivos && !n.comum ? '.viva' : ''}`, { 'aria-hidden': 'true', style: `left:${prende(p.x, fino ? 70 : 100)}px;top:${p.y + (fino ? 13 : 16)}px` }, fino || !vivos || k.tipo === 'texto' ? TIPO[k.tipo] : `${TIPO[k.tipo]} ${k.valor}`));
    if (n.tipo === 'caso' && escolhido === n.id) ceuEl.append(el('span.te-nome.caso', { 'aria-hidden': 'true', style: `left:${prende(p.x, 104)}px;top:${p.y + (fino ? 15 : 18)}px` }, k.titulo));
  }
  const g = new Map(); for (const n of c.nos) if (n.tipo === 'caso' && n.grupo) (g.get(n.grupo) ?? g.set(n.grupo, []).get(n.grupo)).push(n.id);
  for (const [k, l] of g) if (l.length > 2) { const p = nomes.get(k); ceuEl.append(el(`span.te-grupo${vivos && !l.some(i => vivos.has(i)) ? '.apagada' : ''}`, { 'aria-hidden': 'true', style: `left:${p.x}px;top:${p.y}px` }, CRIME[k.split('/')[1]])); }
  for (const e of ceuEl.querySelectorAll('.te-nome, .te-grupo')) { const w = e.offsetWidth / 2 + 4; e.style.left = `${Math.max(w, Math.min(L - w, parseFloat(e.style.left)))}px`; }
  if (tinha) ceuEl.querySelector(`[data-id="${CSS.escape(tinha)}"]`)?.focus({ preventScroll: true });
  const todos = [...m.nucleo.casos.values()], conta = T.conta(todos.length, todos.filter(k => k.estado === 'solucionado').length), dias = quando(agora); rotulo.textContent = T.ha(dias); regua.value = agora; regua.setAttribute('aria-valuetext', `${T.ha(dias)}. ${conta}`); placar.textContent = conta;
}
function contar(n) {
  const k = ordem[n - 1], m = momento(n), meus = m.sinais.filter(s => s.casos.includes(k.id) && !s.comum), outros = [...new Set(meus.flatMap(s => s.casos))].filter(i => i !== k.id), dorme = outros.map(caso).filter(c => c.estado === 'vigilia').sort((a, b) => idade(b) - idade(a))[0];
  novo.replaceChildren(el('b', `${T.entrou}: `), `${tr(k.titulo)}. `, outros.length ? el('em', T.ligou(outros.length, [...new Set(meus.map(s => TIPO[s.tipo]))].join(', '))) : T.semLigacao, dorme ? ` ${T.acordou(num(dorme.numero), num(idade(dorme) - idade(k)))}` : '');
}
function irPara(n) { agora = n; escolhido = null; if (n < passos) { foco = null; contar(n); return verMomento(n); } novo.replaceChildren(); verConclusao(final.conclusoes[0], false); }
function parar() { clearTimeout(tocando); tocando = 0; play.textContent = T.formar; }
function tocar() {
  play.textContent = T.parar; let n = 1, jaLigou = false; escolhido = null; foco = null; por([el('h2', T.formando), ...T.comoLer.map(x => el('p', { style: 'margin-top:.8rem' }, x))]);
  const anda = () => {
    if (n >= passos) { parar(); return irPara(passos); }
    agora = n; const k = ordem[n - 1], viz = momento(n).sinais.filter(s => !s.comum && s.casos.includes(k.id)).flatMap(s => s.casos).filter(i => i !== k.id).map(caso), marco = viz.some(v => v.estado === 'vigilia') || (viz.length && !jaLigou); jaLigou ||= viz.length > 0;
    novo.replaceChildren(); if (marco) contar(n); desenhar(); n++; tocando = setTimeout(anda, marco ? 2000 + 400 * quantas(novo.textContent) : 520);
  }; tocando = 1; anda();
  if (innerWidth <= 800) ceuEl.scrollIntoView({ block: 'start', behavior: calmo() ? 'auto' : 'smooth' });
}
const linha = (...x) => el('li', ...x), abre = (texto, f) => el('button', { type: 'button', onclick: f }, texto), estado = c => el('span.op-estado', { 'data-estado': c.estado === 'sustentada' ? 'acao' : 'vigilia' }, frases(ESTADO[c.estado], c.estado === 'sustentada' && CERTEZA[c.certeza]).replace(FIM, ''));
function por(filhos, leva) { ficha.replaceChildren(el('div.te-pilha', emBlocos(filhos), leva && botao(T.noMapa, () => ceuEl.scrollIntoView({ block: 'start', behavior: calmo() ? 'auto' : 'smooth' }), '.te-volta'))); ficha.scrollTop = 0; desenhar(); if (leva) { ficha.focus({ preventScroll: true }); if (innerWidth <= 1080) ficha.scrollIntoView({ block: 'start', behavior: calmo() ? 'auto' : 'smooth' }); } }
const maiuscula = s => s[0].toUpperCase() + s.slice(1);
const situa = k => k.estado === 'solucionado' ? T.resolvido(k.dia) : frases(tr(ESTADOS[k.estado]), T.dia(k.dia)).replace(FIM, '');
const hoje = () => { parar(); agora = passos; novo.replaceChildren(); };
function verMomento(n) { const m = momento(n); por([el('h2', T.sabia(quando(n))), m.conclusoes.length ? el('ul.op-lista', { style: 'margin-top:1rem' }, m.conclusoes.map(c => linha(el('b', c.texto), estado(c)))) : el('p', T.nada)]); }
function verTodas(leva = true) { hoje(); foco = null; escolhido = null; por([el('h2', T.conclusoes), el('p.op-suave', T.conclusoesFrase), el('ul.te-conclusoes', final.conclusoes.map(c => el('li', el('button', { type: 'button', 'data-estado': c.estado, onclick: () => verConclusao(c) }, c.texto, estado(c)))))], leva); }
function verConclusao(c, leva = true) {
  hoje(); escolhido = null; foco = new Set([...c.casos, ...c.sinais]); const passo = t => c.caminho.filter(p => p.tipo === t);
  por([el('p', estado(c)), el('h2', c.texto), el('p.op-suave', c.resumo), el('div.op-botoes', botao(T.todas, () => verTodas())),
    el('h3', `1. ${T.fatos}`), el('ul.op-lista', passo('fato').map(p => linha(abre(caso(p.caso).fatos.find(f => f.id === p.ref).texto, () => verCaso(p.caso)), el('small', frases(virgulas(T.caso(caso(p.caso).numero), PAIS[caso(p.caso).pais]), tr(p.origem), maiuscula(tr(p.confianca)))))), passo('gancho').map(p => linha(abre(caso(p.caso).ganchos.find(g => g.id === p.ref).valor, () => verCaso(p.caso)), el('small', frases(T.caso(caso(p.caso).numero), T.gancho))))),
    el('h3', `2. ${T.marcas}`), el('ul.op-lista', passo('sinal').map(p => linha(abre(`${TIPO[p.sinal]}: ${valor(p.valores[0])}`, () => verSinal(sinal(p.ref))), el('small', `${p.parecido ? T.parecido : T.igual}. `, `${p.casos.length} casos.`)))),
    el('h3', `3. ${T.tentou}`), el('ul.op-lista', passo('contraditorio')[0].tentativas.map(t => linha(el('b', t.pergunta), el('small', t.porque), el('span.op-estado', { 'data-estado': t.resultado === 'resistiu' ? 'acao' : 'vigilia' }, T.resultado[t.resultado])))),
    el('h3', T.provaria), el('ul.te-pontos', c.provaria.map(x => el('li', x))), el('h3', T.derrubaria), el('ul.te-pontos', c.derrubaria.map(x => el('li', x))), c.aviso && verAviso(c)], leva);
}
function verAviso(c) {
  const r = el('p', { role: 'status', style: 'margin-top:1rem' }), a = c.aviso;
  return el('section.bl.dentro', { id: 'aviso' }, el('h3', T.aviso), el('p', el('b', a.titulo)), el('p.op-suave', { style: 'margin-top:.4rem' }, a.abre), a.nota && el('p.op-suave', { style: 'margin-top:.4rem' }, a.nota), el('p', { style: 'margin-top:.6rem' }, frases(`${T.onde}: ${virgulas(...a.paises)}`)), el('p', { style: 'margin-top:.6rem' }, T.passado(a.passado)), el('h3', T.observar), el('ul.te-pontos', a.observar.map(x => el('li', x))), el('p.op-nota', { style: 'margin-top:.8rem' }, a.ressalva),
    el('div.op-botoes', botao(T.pedir, () => { const p = final.inteligencia.pedirAviso(c.id); r.textContent = p.liberada ? T.liberou : `${T.recusou} ${p.falta.map(tr).join(' ')}`; })), r);
}
function verCaso(id) {
  hoje(); const k = caso(id), meus = final.sinais.filter(s => s.casos.includes(id)), cs = final.conclusoes.filter(c => c.casos.includes(id)); escolhido = id; foco = new Set([id, ...meus.flatMap(s => [s.id, ...s.casos])]);
  por([el('p.op-suave', frases(virgulas(T.caso(k.numero), PAIS[k.pais]))), el('h2', k.titulo), el('p', el('span.op-estado', { 'data-estado': k.estado }, situa(k))), el('div.op-botoes', botao(T.todas, () => verTodas())), el('h3', T.fatos), el('ul.op-lista', k.fatos.map(f => linha(el('b', f.texto), el('small', frases(T.dia(f.dia), tr(f.origem), maiuscula(tr(f.confianca))))))), el('h3', T.fazParte), cs.length ? el('ul.op-lista', cs.map(c => linha(abre(c.texto, () => verConclusao(c)), estado(c)))) : el('p', T.sozinho)], true);
}
function verSinal(s) {
  hoje(); s = final.sinais.find(x => x.id === s.id) ?? final.sinais.find(x => x.tipo === s.tipo && x.casos.some(c => s.casos.includes(c))); escolhido = s.id; foco = new Set([s.id, ...s.casos]);
  por([el('p.op-suave', TIPO[s.tipo][0].toUpperCase() + TIPO[s.tipo].slice(1)), el('h2', s.valores.map(valor).join(' · ')), s.comum && el('p', T.comum), el('div.op-botoes', botao(T.todas, () => verTodas())), el('h3', T.apareceu), el('ul.op-lista', s.casos.map(id => linha(abre(caso(id).titulo, () => verCaso(id)), el('small', `${T.caso(caso(id).numero)}, ${PAIS[caso(id).pais] ?? ''}.`))))], true);
}
const PEDE = ['O que estes casos têm em comum?', 'Quem devemos avisar?', 'Quem é o dono dessa conta?'];
function pergunta() {
  const r = el('div.op-aviso', { role: 'status', hidden: true });
  const responde = x => {
    const p = final.inteligencia.perguntar(PEDE[T.exemplos.indexOf(x)]); r.hidden = false; lista.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.textContent === x)));
    if (!p.aceito) return r.replaceChildren(el('p', el('b', p.resposta)), el('p', p.emVez));
    const firmes = final.conclusoes.filter(c => c.estado === 'sustentada'), melhor = firmes.filter(c => c.aviso).sort((a, b) => b.aviso.passado.certos / b.aviso.passado.vezes - a.aviso.passado.certos / a.aviso.passado.vezes)[0], aberta = final.conclusoes.find(c => c.estado === 'aberta');
    const alvo = { ligar: firmes[0], porque: firmes[0], proximo: melhor, hipoteses: aberta }[p.assunto]; r.replaceChildren(el('p', !alvo ? T.respostas.nenhuma : p.assunto === 'ligar' ? T.respostas.ligar(firmes.length) : T.respostas[p.assunto]), alvo && el('p', el('b', p.assunto === 'proximo' ? alvo.aviso.titulo : alvo.texto)), alvo && el('div.op-botoes', botao(T.caminho, () => { verConclusao(alvo); if (p.assunto === 'proximo') $('#aviso').scrollIntoView({ block: 'nearest' }); }))); if (alvo) verConclusao(alvo, false);
  };
  const lista = el('div.op-escolhas', { role: 'group', 'aria-label': T.perguntar }, T.exemplos.map(x => el('button', { type: 'button', 'aria-pressed': 'false', onclick: () => responde(x) }, x)));
  return el('section.bl.te-pergunta', el('h2', T.perguntar), el('p.bl-frase', T.perguntarFrase), lista, r);
}
function lista() {
  const blocos = final.conclusoes.map(c => el('section.bl', el('h3', c.texto), el('p', estado(c)), el('p.op-suave', c.resumo), el('h4', T.juntos), el('ul.te-pontos', c.sinais.map(sinal).map(s => el('li', `${TIPO[s.tipo]}: ${s.valores.map(valor).join(' · ')}`))), el('details.te-casos', el('summary', T.verCasos(c.casos.length)), el('ul.op-lista', { style: 'margin-top:.9rem' }, c.casos.map(caso).map(k => linha(el('span', el('b', T.caso(k.numero)), ` ${tr(k.titulo)}`), el('span.op-suave', frases(PAIS[k.pais], situa(k)).replace(FIM, '')))))), el('div.op-botoes', botao(T.caminho, () => verConclusao(c)))));
  return el('section.te-lista', el('h2', T.lista), el('p.bl-frase', T.listaFrase), el('div.te-grade', blocos, el('section.bl', el('h3', T.sozinhos), el('details.te-casos', el('summary', T.verCasos(final.sozinhos.length)), el('ul.op-lista', { style: 'margin-top:.9rem' }, final.sozinhos.map(caso).map(k => linha(el('span', el('b', T.caso(k.numero)), ` ${tr(k.titulo)}`), el('span.op-suave', frases(PAIS[k.pais], situa(k)).replace(FIM, '')))))))));
}
baixo.append(pergunta(), lista());
arrumar(); verConclusao(final.conclusoes[0], false);
document.fonts.ready.then(() => { if (!onde) return; nomear(cena(final).nos, ceu.l, ceu.a); desenhar(); });
let larg = innerWidth; new ResizeObserver(() => { if (ceuEl.clientWidth !== ceu.l || innerWidth !== larg) { larg = innerWidth; arrumar(); } }).observe(ceuEl);
