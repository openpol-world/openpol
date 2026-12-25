// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Academy screens: show and save only. The rules are in caminho.js and prova.js.
import { tr, frases, virgulas } from '../idiomas/tr.js';
import { A } from './textos.pt.js';
import { T } from '../central/textos.pt.js';
import { el, botao, ligacao, mostrar, topo, tarefa, ouvir, abre, blocos, bloco, dentro, detalhe, etiqueta, atalhos, marcar, conjunto } from '../central/tela.js';
import { GENTE, pessoa as exemplo } from '../central/gente.js';
import { ler, guardar, montar, quem } from '../central/memoria.js';
import { TAREFAS } from '../central/tarefas.js';
import { vistaCega } from '../central/turno.js';
import * as R from './caminho.js';
import { DOCS, avaliar } from './prova.js';
import { cerimonia } from './juramento.js';
const palco = document.querySelector('#palco'), CASOS = A.casos;
const p = () => ler().pessoa ?? R.nova(), salvar = novo => guardar({ ...ler(), pessoa: { ...p(), ...novo } });
const gente = () => { const eu = p(); return eu.id ? [...GENTE, quem(eu.id)] : GENTE; };
const vista = (c, o) => mostrar(palco, c, o), ir = h => { location.hash = `#${h}`; };
const lugares = aqui => atalhos(A.lugares.nome, [['caminho', '#caminho', 'academia', A.lugares.caminho], ['assistir', '#assistir', 'forca', A.lugares.assistir], ['linhagem', '#linhagem', 'teia', A.lugares.linhagem]], aqui, true);
const voltar = () => ligacao(A.voltar, '#caminho'), botoes = (...x) => el('div', { class: 'op-botoes' }, x), aviso = () => el('p', { class: 'op-aviso', role: 'status', hidden: true }), diz = (a, t) => { a.textContent = tr(t); a.hidden = false; };

function caminho() {
  const eu = p(), aqui = R.onde(eu, CASOS), comecou = !!eu.oficio, pronto = aqui === 'mestre', feitos = R.PASSOS.filter(k => R.feito(eu, k, CASOS)).length;
  const passo = (k, i) => { const s = R.feito(eu, k, CASOS) ? 'feito' : k === aqui ? 'agora' : 'depois', [t, d] = A.passos[k]; return el('li', { class: 'op-bloco', 'data-s': s, 'aria-current': s === 'agora' ? 'step' : null }, el('span', { class: 'od-casa', 'aria-hidden': true }, i + 1), el('h3', {}, t), el('p', { class: 'op-suave' }, d), etiqueta(A[s], s !== 'depois' && 'luz')); };
  vista([abre(A.titulo, A.frase), blocos(lugares('caminho'),
    bloco(pronto ? A.chegou : A.passos[aqui][0], { i: 'pessoa', classe: 'chama', etiqueta: A.quantos(feitos, R.PASSOS.length), sub: pronto ? null : A.passos[aqui][1] }, botoes(pronto ? ligacao(A.juramento.entrar, '../central/', true) : botao(comecou ? A.seguir : A.comecar, () => ir(aqui), { cheio: true }), comecou && botao(A.recomecar, () => { const v = ler(); guardar({ ...v, pessoa: null, eu: v.eu === v.pessoa?.id ? 'S-0417' : v.eu }); topo('academia'); caminho(); }))),
    bloco(A.seis, { i: 'historia' }, el('ol', { class: 'od-caminho' }, R.PASSOS.map(passo))),
    bloco(A.iguais, { i: 'conselho', l: 6, sub: A.fundador }), bloco(A.gratis, { i: 'guardado', l: 6, sub: A.livre }))]);
}

function oficio() {
  const O = A.oficio, r = [];
  const situacao = i => { const s = O.situacoes[i]; vista([abre(s.cena, null, O.de(i + 1, O.situacoes.length)), blocos(bloco(O.titulo, { i: 'pessoa' }, el('div', { class: 'op-escolhas' }, s.opcoes.map(([o, t]) => el('button', { type: 'button', onclick: () => { r[i] = o; i + 1 < O.situacoes.length ? situacao(i + 1) : resultado(); } }, t)))))]); };
  const fica = o => { salvar({ oficio: o }); ir('ouvinte'); };
  const resultado = () => { const [um, dois] = R.descobrir(r); vista([el('div', { class: 'op-abre' }, el('p', { class: 'op-nota' }, O.resultado), el('h1', { class: 'od-gigante' }, T.oficios[um]), el('p', {}, O.poder[um])), blocos(bloco(O.comeca, { i: 'forja', l: 7, classe: 'chama' }, el('p', {}, O.primeira[um]), botoes(botao(O.ficar, () => fica(um), { cheio: true }), botao(O.outro, outros))), dois && bloco(T.oficios[dois], { i: 'pessoa', l: 5, sub: O.segundo(T.oficios[dois]) }))]); };
  const outros = () => vista([abre(O.quais), blocos(R.OFICIOS.map(o => dentro({ l: 4, classe: 'od-cartao' }, el('h2', {}, T.oficios[o]), el('p', { class: 'op-suave' }, O.poder[o]), botoes(botao(O.escolher, () => fica(o), { 'aria-label': `${O.escolher}: ${T.oficios[o]}` })))))]);
  situacao(0);
}

function ouvinte() {
  const O = A.ouvinte, notas = structuredClone(p().notas), n = CASOS.findIndex(c => c.momentos.some((_, i) => !notas[c.id]?.[i])); if (n < 0) return fim();
  const c = CASOS[n]; momento(Math.max(0, c.momentos.findIndex((_, i) => !notas[c.id]?.[i])));
  function momento(i) {
    const m = c.momentos[i], campo = el('textarea', { id: 'nota', rows: 3 }), a = aviso(), partes = blocos();
    const f = el('form', { novalidate: true, onsubmit: e => { e.preventDefault(); const t = campo.value.trim(); if (t.length < 3) return diz(a, O.curta); (notas[c.id] ??= [])[i] = t; salvar({ notas }); comparar(t); } }, el('div', { class: 'op-campo' }, el('label', { for: 'nota' }, O.campo), campo), a, botoes(el('button', { class: 'op-botao cheio' }, O.comparar)));
    const pede = bloco(O.vez, { i: 'pessoa', classe: 'chama' }, f);
    const comparar = t => { const ultimo = i + 1 === c.momentos.length, seguir = botoes(botao(ultimo ? (n + 1 < CASOS.length ? O.proximo : O.seguinte) : O.seguinte, () => ultimo ? ouvinte() : momento(i + 1), { cheio: true })), foi = bloco(O.foi, { i: 'sabemos', l: 7, id: 'foi' }, el('p', {}, m.feito), detalhe(O.porque, el('p', {}, m.porque)), !ultimo && seguir);
      pede.replaceWith(...[bloco(O.voce, { i: 'pessoa', l: 5 }, el('p', {}, t)), foi, ultimo && bloco(O.fim, { i: 'caso', sub: c.fim }, seguir)].filter(Boolean)); foi.focus({ preventScroll: true }); foi.scrollIntoView({ block: 'nearest' }); };
    partes.append(bloco(m.dia, { i: 'caso', etiqueta: O.momento(i + 1, c.momentos.length) }, el('p', { class: 'od-situacao' }, m.cena)), pede);
    vista([abre(c.titulo, n === 0 && i === 0 ? O.frase : null, frases(O.caso(n + 1, CASOS.length), c.quem)), partes]);
  }
  function fim() { vista([abre(O.acabou), blocos(bloco(O.repare, { i: 'sabemos', sub: O.acabouTxt }, botoes(botao(A.seguir, () => ir('aprendiz'), { cheio: true }))))]); }
}

async function aprendiz() {
  const P = A.aprendiz, eu = p();
  if (!eu.mestre) return vista([abre(P.antes), blocos(bloco(P.comoE, { i: 'pessoa', sub: P.antesTxt }, botoes(botao(P.receber, () => { salvar({ mestre: R.receberMestre(eu, GENTE) }); aprendiz(); }, { cheio: true }), voltar())))]);
  const m = exemplo(eu.mestre), i = R.OFICIOS.indexOf(eu.oficio), tres = [eu.oficio, R.OFICIOS[(i + 1) % 5], R.OFICIOS[(i + 2) % 5]], { nucleo } = await montar(), dele = m.formadoPor ? P.formou(m.nome, exemplo(m.formadoPor).nome) : P.primeiraGuarda(m.nome), pronto = tres.every(t => eu.tarefas.includes(t));
  const cartao = t => { const c = vistaCega(nucleo.caso(TAREFAS[t].caso)); return dentro({ l: 4, classe: 'od-cartao' }, el('h3', {}, T.oficios[t]), el('p', { class: 'op-suave' }, c.titulo), eu.tarefas.includes(t) ? etiqueta(P.pronto, 'luz') : botoes(botao(P.fazer, () => fazer(t, c), { cheio: t === tres.find(x => !eu.tarefas.includes(x)), 'aria-label': `${P.fazer}: ${T.oficios[t]}` }))); };
  vista([abre(P.titulo), blocos(bloco(m.nome, { i: 'pessoa', etiqueta: virgulas(T.oficios[m.oficio], A.paises[m.pais]), sub: frases(dele, P.frase) }), bloco(P.tarefas, { i: 'forja' }, blocos(tres.map(cartao)), pronto && el('p', {}, P.acabou), botoes(pronto && botao(P.irProva, () => ir('prova'), { cheio: true }), voltar())))]);
  function fazer(t, c) { vista([abre(T.oficios[t], A.oficio.poder[t]), blocos(tarefa(t, { caso: c, aoSair: aprendiz, aoEntregar: () => { salvar({ tarefas: [...new Set([...p().tarefas, t])] }); vista([abre(T.tarefa.obrigado), blocos(bloco(P.diz(m.nome), { i: 'falar' }, el('p', { class: 'od-situacao' }, P.retorno[t]), botoes(botao(A.seguir, aprendiz, { cheio: true }))))]); } }))]); }
}

function prova() {
  const V = A.prova, r = { ...p().rascunho };
  if (p().prova?.passou) return aprovado();
  const entrada = () => vista([abre(V.titulo, V.frase), blocos(bloco(V.comoPassa, { i: 'pericia', classe: 'chama', sub: V.aviso }, botoes(botao(V.abrir, mesa, { cheio: true }), voltar())))]);
  function mesa() {
    const guarda = (k, v) => { r[k] = v; salvar({ rascunho: r }); }, lista = d => `${DOCS.indexOf(d) + 1}. ${V.docs[d][0]}`, a = aviso();
    const roda = (k, nome, op) => conjunto(nome, Object.entries(op).map(([v, t]) => marcar('radio', k, `${k}-${v}`, v, t, { checked: r[k] === v, onchange: () => guarda(k, v) })));
    const lugar = (k, nome, extra) => { const s = el('select', { id: k, onchange: e => guarda(k, e.target.value) }, el('option', { value: '' }, V.escolha), extra && el('option', { value: 'nenhum' }, extra), DOCS.map(d => el('option', { value: d }, lista(d)))); s.value = r[k] ?? ''; return el('div', { class: 'op-campo' }, el('label', { for: k }, nome), s); };
    vista([abre(V.caso, V.casoTxt, V.titulo), el('div', { class: 'od-mesa-prova' }, bloco(V.sete, { i: 'documento' }, blocos(DOCS.map((d, i) => dentro({ l: 6 }, el('h3', {}, `${i + 1}. ${V.docs[d][0]}`), el('p', {}, V.docs[d][1]))))),
      bloco(V.parecer, { i: 'pessoa', classe: 'chama' }, el('form', { novalidate: true, onsubmit: e => { e.preventDefault(); if (!r.quem || !r.mentira || !r.passo || (r.mentira !== 'nenhum' && !r.choque) || !r.porque) { diz(a, V.falta); return a.scrollIntoView({ block: 'nearest' }); } devolver(avaliar(r)); } }, roda('quem', V.quem, V.quemOp), lugar('mentira', V.mentira, V.nenhum), lugar('choque', V.choque), roda('passo', V.passo, V.passoOp),
        el('div', { class: 'op-campo' }, el('label', { for: 'porque' }, V.porque), el('textarea', { id: 'porque', rows: 5, value: r.porque ?? '', 'aria-describedby': 'pq', oninput: e => guarda('porque', e.target.value) }), el('small', { id: 'pq' }, `${V.porqueDica} ${V.guardado}`)), a, botoes(el('button', { class: 'op-botao cheio' }, V.entregar)))))]);
  }
  function devolver(x) {
    if (x.passou) { salvar({ prova: { passou: true }, rascunho: null }); return aprovado(x); }
    vista([abre(V.naoPassou, V.naoPassouTxt), blocos(olhares(x), bloco(V.outraVez, { i: 'pericia', sub: V.deVerdade }, botoes(botao(V.tentar, mesa, { cheio: true }), voltar())))]);
  }
  const olhares = x => bloco(V.disseram, { i: 'juri' }, blocos(Object.entries(x.olhares).sort(([, a], [, b]) => (b === 'bem') - (a === 'bem')).map(([k, v], i) => dentro({ l: 4 }, el('h3', {}, V.avaliador(i + 1)), el('p', {}, V.olhares[k][v]), etiqueta(v === 'bem' ? V.bem : V.rever, v === 'bem' && 'luz')))));
  function aprovado(x = { olhares: { conclusao: 'bem', mentira: 'bem', caminho: 'bem' } }) { vista([abre(V.passou, V.passouTxt), blocos(olhares(x), bloco(V.epilogo, { i: 'historia' }, el('p', {}, V.epilogoTxt), detalhe(V.porqueNaoSei, el('p', {}, V.epilogoPorque)), botoes(botao(V.irObra, () => ir('obra'), { cheio: true }), voltar())))]); }
  Object.keys(r).length ? mesa() : entrada();
}

function obra() {
  const O = A.obra, a = aviso(), titulo = el('input', { id: 'titulo', maxlength: 80, autocomplete: 'off' }), uso = el('textarea', { id: 'uso', rows: 5 }), quemUsou = exemplo(R.banca(p(), GENTE)[0]);
  const aceita = n => vista([abre(O.aceita), blocos(bloco(O.usada, { i: 'sabemos', sub: O.aceitaTxt(n) }, botoes(botao(O.ir, () => ir('juramento'), { cheio: true }), voltar())))]); if (p().obra?.aceita) return aceita(exemplo(p().obra.usadaPor)?.nome);
  const f = el('form', { novalidate: true, onsubmit: e => { e.preventDefault(); const o = { tipo: f.elements.tipo.value, titulo: titulo.value, uso: uso.value, usadaPor: quemUsou.id }, r = R.avaliarObra(o, 'eu'); if (!r.aceita) return diz(a, O.erros[r.falta]); salvar({ obra: { ...o, aceita: true } }); aceita(quemUsou.nome); } },
    conjunto(O.tipo, Object.entries(O.tipos).map(([k, t]) => marcar('radio', 'tipo', `o-${k}`, k, t))), el('div', { class: 'op-campo' }, el('label', { for: 'titulo' }, O.nome), titulo), el('div', { class: 'op-campo' }, el('label', { for: 'uso' }, O.uso), uso), a, botoes(el('button', { class: 'op-botao cheio' }, O.entregar)));
  vista([abre(O.titulo, O.frase), blocos(bloco(O.sua, { i: 'forja', classe: 'chama' }, f))]);
}

function juramento(visita = false) {
  const J = A.juramento, eu = p(), recebem = R.quemRecebe(visita ? { mestre: 'S-0417' } : eu, GENTE), nome = el('input', { id: 'nome', maxlength: 24, autocomplete: 'off' }), a = aviso();
  if (!visita && eu.sentinela) return linhagem(eu.id);
  const comecar = som => {
    if (!visita) try { R.jurar(eu, { nome: nome.value, ditas: [0, 1, 2, 3, 4], recebem }, GENTE, CASOS); } catch (e) { diz(a, e.message); return nome.focus(); }
    cerimonia({ som, visita, nome: nome.value.trim(), recebem: recebem.map(exemplo), aoJurar: ditas => { const s = R.jurar(p(), { nome: nome.value, ditas, recebem }, GENTE, CASOS); guardar({ ...ler(), pessoa: s, eu: s.id }); topo('academia'); }, aoSair: () => ir('caminho'), aoFim: () => ir(visita ? 'caminho' : 'linhagem') });
  };
  vista([abre(J.titulo, J.frase), blocos(visita && lugares('assistir'), bloco(visita ? J.visitaTitulo : J.nomeTitulo, { i: 'forca', classe: 'chama', sub: visita ? J.visita : null }, !visita && el('div', { class: 'op-campo' }, el('label', { for: 'nome' }, J.nome), nome, el('small', {}, J.nomeDica)), a, botoes(botao(J.comecar, () => comecar(true), { cheio: true }), botao(J.silencio, () => comecar(false))), el('p', { class: 'op-nota' }, J.sairTxt)),
    bloco(J.oQue, { i: 'falar' }, blocos(J.frases.map((f, i) => dentro({ l: 4 }, el('p', {}, el('b', {}, f)))))))]);
}

function linhagem(id) {
  const L = A.linhagem, g = gente(), meu = p().sentinela ? p().id : ler().eu, qual = g.some(x => x.id === id) ? id : g.some(x => x.id === meu) ? meu : 'S-0417', l = R.linhagem(qual, g), dele = l.at(-1), f = R.formados(qual, g), eu = qual === meu;
  vista([abre(L.titulo, L.frase), blocos(lugares('linhagem'), bloco(L.fio, { i: 'teia', l: 7 }, el('ol', { class: 'od-linhagem' }, l.map((x, i) => el('li', { 'data-fim': i === l.length - 1 }, el('a', { href: `#linhagem/${x.id}` }, x.nome), el('span', { class: 'op-suave' }, [T.oficios[x.oficio], A.paises[x.pais], i === 0 && L.origem, x.id === meu && L.voce].filter(Boolean).join(', ')))))),
    bloco(eu ? L.formou : L.formouOutro(dele.nome), { i: 'pessoa', l: 5 }, f.length ? el('ul', { class: 'op-lista' }, f.map(x => el('li', {}, el('a', { href: `#linhagem/${x.id}`, class: 'od-nome' }, x.nome), el('span', { class: 'op-suave' }, `${T.oficios[x.oficio]}${x.sentinela ? '' : `, ${T.quem.aprendiz}`}`)))) : el('p', { class: 'op-suave' }, L.ninguem), botoes(p().sentinela && ligacao(A.juramento.entrar, '../central/', true))))]);
}

const TELAS = { oficio, ouvinte, aprendiz, prova, obra, juramento };
function rota() {
  topo('academia'); const [onde, id] = location.hash.slice(1).split('/');
  if (onde === 'linhagem') return linhagem(id); if (onde === 'assistir') return juramento(true); if (!TELAS[onde]) return caminho();
  try { R.exigir(p(), onde, CASOS); } catch { const aqui = R.onde(p(), CASOS); return vista([abre(A.naoAgora, A.naoAgoraTxt), blocos(bloco(A.passos[aqui][0], { i: 'academia', classe: 'chama', sub: A.passos[aqui][1] }, botoes(botao(A.irPasso, () => ir(aqui), { cheio: true }), voltar())))]); }
  TELAS[onde]();
}
ouvir(rota, '#caminho'); rota();
