// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Council on screen: decide, check, stop. This screen decides nothing; the rule files decide.
import { LINGUA, tr, virgulas } from '../idiomas/tr.js';
import { C } from './textos.pt.js';
import { T } from '../central/textos.pt.js';
import { el, botao, ligacao, mostrar, topo, ouvir, abre, blocos, bloco, dentro, numero, detalhe, etiqueta, atalhos, marcar, conjunto } from '../central/tela.js';
import { anotar, ler, montar, quem } from '../central/memoria.js';
import { Registro } from '../central/assinatura.js';
import { sala } from '../central/juri-tela.js';
import { papelDeVoto } from './urna.js';
import { Proposta, ASSUNTOS, PRAZOS } from './proposta.js';
import { conferirCadeiras, sortearCadeiras, trocas, Saida, papelDeAviso, papelDeResposta, SAIDA } from './cadeiras.js';
import { puxar, parar, religar, papelDeFreio, papelDeParar, papelDeReligar } from './freio.js';
import { Contas, TETO } from './contas.js';
import { Conduta, papelDeDefesa } from './corregedoria.js';
import { SENTINELAS, HISTORICO, VOTOS, CADEIRAS_HOJE, ANTERIORES, CONTAS } from './exemplos.js';
const palco = document.querySelector('#palco'); let m = await montar(), gente, registro; const chaves = new Map();
const vista = (v, o) => mostrar(palco, v, o), volta = cheio => ligacao(C.voltar, '#inicio', cheio), botoes = (...x) => el('div', { class: 'op-botoes' }, x);
const lugares = aqui => atalhos(C.lugares.nome, [['inicio', 'pessoa'], ['cadeiras', 'conselho'], ['contas', 'documento'], ['diario', 'historia'], ['freio', 'vigia'], ['corregedoria', 'juri']].map(([id, i]) => [id, `#${id}`, i, C.lugares[id]]), aqui);
const pontos = l => el('ul', { class: 'od-pontos' }, l.map(x => el('li', {}, x))), regras = l => blocos(l.map(x => dentro({ l: 4 }, el('p', {}, x))));
const aviso = () => { const a = el('p', { class: 'op-aviso', role: 'status', hidden: true }); return { a, diz: t => { a.textContent = tr(t); a.hidden = false; } }; };
async function assina(id, assunto) {
  if (!registro) { registro = new Registro(); gente = [...SENTINELAS, ...(SENTINELAS.some(p => p.id === m.eu.id) ? [] : [m.eu])]; for (const p of gente) chaves.set(p.id, await registro.entrar(p)); }
  return chaves.get(id).assinar(assunto);
}
const meuVoto = id => ler().eventos.find(e => e.t === 'voto' && e.proposta === id && e.membro === m.eu.id)?.voto, minhas = () => ler().eventos.filter(e => e.t === 'proposta');

async function votacao(id, meu) {
  await assina(SENTINELAS[0].id, 'começo'); const t = C.propostas[id], p = new Proposta({ id, assunto: 'trabalho', titulo: t.titulo, texto: t.texto, autor: SENTINELAS[0], desde: 0, gente, registro, historico: HISTORICO });
  for (const [q, v] of VOTOS[id]) if (q !== m.eu.id) await p.votar(await assina(q, papelDeVoto(id, v)), 1);
  await p.votar(await assina(m.eu.id, papelDeVoto(id, meu)), 1); return { p, r: p.terminar(1) };
}
const faltam = e => Math.max(0, PRAZOS[e.tipo ?? 'regra'] - (m.dia - e.dia) * 24);

function inicio() {
  const abertas = ['p1', ...(meuVoto('p1') ? ['p2'] : [])], falta = abertas.find(id => !meuVoto(id)), feitas = abertas.filter(meuVoto), s = minhas();
  vista([abre(C.titulo, C.frase), blocos(lugares('inicio'),
    falta && bloco(C.propostas[falta].titulo, { i: 'pessoa', classe: 'chama', etiqueta: C.agora, tom: 'luz', sub: C.propostas[falta].texto }, botoes(ligacao(C.votar, `#decisao/${falta}`, true))),
    feitas.length + s.length > 0 && bloco(C.andamento, { i: 'historia' }, blocos(feitas.map(id => dentro({ l: 6, classe: 'od-cartao' }, el('h3', {}, C.propostas[id].titulo), etiqueta(C.votada, 'luz'), botoes(el('a', { class: 'op-botao', href: `#decisao/${id}`, 'aria-label': `${C.verResultado}: ${C.propostas[id].titulo}` }, C.verResultado)))), s.map(e => dentro({ l: 6 }, el('h3', {}, e.titulo), etiqueta(C.aberta(faltam(e))))))),
    bloco(C.sempre, { i: 'guardado', l: 8, sub: C.sempreFrase }, pontos(C.intocaveis)), bloco(C.ideia, { i: 'falar', l: 4, sub: C.ideiaTxt }, botoes(ligacao(C.escrever, '#propor'))))]);
}

async function decisao(id) {
  const t = C.propostas[id], D = C.decisao; if (!t) return inicio(); if (meuVoto(id)) return resultado(id);
  const { a, diz } = aviso(), op = (v, x) => marcar('radio', 'voto', `v-${v}`, v, x);
  vista([abre(t.titulo, t.texto, t.emenda), blocos(bloco(D.favor, { i: 'sabemos', l: 6 }, pontos(t.favor)), bloco(D.contra, { i: 'duvida', l: 6 }, pontos(t.contra)),
    m.eu.sentinela ? bloco(D.seu, { i: 'pessoa', classe: 'chama', sub: D.nota, etiqueta: D.prazo(PRAZOS.regra), tom: 'luz' }, el('form', { novalidate: true, onsubmit: async e => { e.preventDefault(); const v = e.target.elements.voto.value; if (!v) return diz(D.escolha); try { await votacao(id, v); } catch (x) { return diz(x.message); } anotar({ t: 'voto', proposta: id, membro: m.eu.id, voto: v }); resultado(id); } },
      el('p', { class: 'op-aviso' }, D.aberto), conjunto(D.uma, op('sim', D.sim), op('não', D.nao), op('branco', D.branco)), a, botoes(el('button', { class: 'op-botao cheio' }, D.dar), volta())), el('p', { class: 'op-nota' }, D.demo))
      : bloco(D.aprendizTitulo, { i: 'pessoa', sub: D.aprendiz }, botoes(volta())))]);
}
async function resultado(id) {
  const D = C.decisao, { p, r } = await votacao(id, meuVoto(id)), eu = m.eu.id, meu = p.lados.a.has(eu) ? 0 : p.lados.b.has(eu) ? 1 : -1, ordem = meu === 1 ? [1, 0] : [0, 1], s = p.urna.situacao();
  const medida = (nome, d) => { const n = Math.round(d.parte * 100); return el('div', { class: 'op-medida', 'data-ok': d.parte >= .5 }, el('p', {}, el('b', {}, nome), el('span', {}, D.disseram(n))), el('div', { class: 'op-trilho', style: `--parte:${n}%`, 'aria-hidden': 'true' })); };
  vista([abre(r.passou ? D.passou : D[r.falta], null, C.propostas[id].titulo), blocos(
    bloco(D.contagem, { i: 'conselho', l: 7, etiqueta: D.quantos(s.vieram, s.podem) }, el('div', {}, medida(D.todos, r.todos), r.lados.length > 0 && ordem.map((i, k) => medida(meu < 0 ? [D.um, D.outro][k] : [D.como, D.diferente][k], r.lados[i]))), el('p', { class: 'op-nota' }, D.metade)),
    bloco(r.passou ? D.porQuePassou : D.porQue, { i: r.passou ? 'sabemos' : 'duvida', l: 5 }, el('p', {}, r.passou ? D.regraPassou : meu < 0 ? D.regraNova : D.regra), detalhe(D.lados, el('p', {}, `${D.deOnde} ${meu < 0 ? D.semHistoria : ''}`))),
    bloco(D.agora, { i: 'seta', classe: id === 'p1' ? 'chama' : '', sub: r.passou ? D.depoisPassou : D.naoPassou }, botoes(id === 'p1' && ligacao(D.emenda, '#decisao/p2', true), volta(id !== 'p1'))))]);
}

function propor() {
  const P = C.propor; if (!m.eu.sentinela) return vista([abre(P.titulo), blocos(bloco(C.decisao.aprendizTitulo, { i: 'pessoa', sub: P.aprendiz }, botoes(volta(true))))]);
  const { a, diz } = aviso(), nome = el('input', { id: 'nome', maxlength: 90, autocomplete: 'off' }), texto = el('textarea', { id: 'texto', rows: 4, maxlength: 400 });
  vista([abre(P.titulo, P.frase), blocos(bloco(P.sua, { i: 'falar', classe: 'chama' }, el('form', { novalidate: true, onsubmit: async e => { e.preventDefault(); try { await assina(SENTINELAS[0].id, 'começo'); const p = new Proposta({ id: `p-${Date.now()}`, assunto: e.target.elements.sobre.value, tipo: e.target.elements.muda.value, titulo: nome.value, texto: texto.value, autor: m.eu, desde: 0, gente, registro }); anotar({ t: 'proposta', id: p.id, assunto: p.assunto, tipo: p.tipo, titulo: p.titulo, texto: p.texto, membro: m.eu.id }); vista([abre(P.feita), blocos(bloco(p.titulo, { i: 'prazo', sub: P.feitaFrase(PRAZOS[p.tipo]) }, botoes(volta(true))))]); } catch (x) { diz(x.message); } } },
    conjunto(P.sobre, ASSUNTOS.map(k => marcar('radio', 'sobre', `s-${k}`, k, P.assuntos[k]))), conjunto(P.muda, ['regra', 'comum'].map(k => marcar('radio', 'muda', `t-${k}`, k, P.tipos[k](PRAZOS[k])))),
    el('div', { class: 'op-campo' }, el('label', { for: 'nome' }, P.nome), nome), el('div', { class: 'op-campo' }, el('label', { for: 'texto' }, P.texto), texto), a, botoes(el('button', { class: 'op-botao cheio' }, P.enviar), volta()))),
    bloco(C.sempre, { i: 'guardado' }, pontos(C.intocaveis)))]);
}

const lugar = p => virgulas(tr(p.regiao), tr(p.organizacao) ?? C.cadeiras.independente);
function cadeiras() {
  const K = C.cadeiras, erros = conferirCadeiras(CADEIRAS_HOJE, ANTERIORES), eleitos = CADEIRAS_HOJE.filter(c => c.como === 'eleita').map(c => c.pessoa), saiu = el('div', { role: 'status' });
  const lista = (como, l) => blocos(CADEIRAS_HOJE.filter(c => c.como === como).map(({ pessoa: p }) => dentro({ l, lc: 6 }, el('h3', {}, p.nome), etiqueta(T.oficios[p.oficio], 'luz'), el('p', { class: 'op-suave' }, lugar(p)))));
  vista([abre(K.titulo, K.frase), blocos(lugares('cadeiras'), bloco(K.eleitas, { i: 'pessoa', etiqueta: K.exemplo, tom: 'exemplo' }, lista('eleita', 4)),
    bloco(K.sorteadas, { i: 'juri', etiqueta: K.exemplo, tom: 'exemplo' }, lista('sorteada', 4), botoes(botao(K.sortear, () => { const s = sortearCadeiras({ gente: SENTINELAS, eleitos, anteriores: ANTERIORES }); saiu.replaceChildren(el('p', {}, `${K.saiu}: ${s.map(p => virgulas(p.nome, tr(p.regiao))).join('; ')}.`), el('p', { class: 'op-nota' }, K.sorteio)); })), saiu),
    bloco(K.ancioes, { i: 'pessoa', sub: K.ancioesTxt }), bloco(K.primeira, { i: 'conselho', sub: K.primeiraTxt }, blocos(K.passos.map(([h, p]) => dentro({ l: 3 }, el('h3', {}, h), el('p', { class: 'op-suave' }, p))))),
    bloco(K.troca, { i: 'prazo', sub: K.trocaTxt }, blocos(trocas(4).map(t => dentro({ l: 3, lc: 6 }, el('h3', {}, K.mes(t.mes)), el('p', { class: 'op-suave' }, K.saem[t.como]))))),
    bloco(K.asRegras, { i: 'sabemos', l: 7, sub: erros.length ? `${K.errado} ${erros.join(' ')}` : K.certo }, pontos(K.regras), botoes(ligacao(K.quemEQuem, '../cargos/'))), bloco(K.sair, { i: 'conselho', l: 5, sub: K.sairTxt }, botoes(ligacao(K.verSair, '#saida', true))))]);
}

async function saida() {
  const S = C.saida, P = S.passos; await assina(SENTINELAS[0].id, 'começo'); const cadeira = CADEIRAS_HOJE.find(c => c.pessoa.oficio === 'voz' && c.como === 'eleita'), regra = new Saida({ id: 'saida-exemplo', cadeira, gente, registro }), tres = regra.quem.slice(0, 3).map(p => p.id);
  const lista = el('ol', { class: 'op-historia cs-passos', role: 'log', 'aria-live': 'polite' }), pe = el('div', { class: 'op-botoes' }), { a, diz } = aviso(); let dia = 1;
  const passo = (t, ...x) => lista.append(el('li', {}, el('time', {}, S.dia(dia)), el('h3', {}, t), x)), agora = (...b) => { const tinha = pe.contains(document.activeElement); a.hidden = true; pe.replaceChildren(...b); if (tinha) (pe.querySelector('button, a'))?.focus({ preventScroll: true }); pe.scrollIntoView({ block: 'nearest' }); };
  const avisar = async () => regra.avisar(await Promise.all(tres.map(q => assina(q, papelDeAviso(regra.id, regra.avisos.length + 1, S.motivo, S.mudar)))), dia), fim = () => agora(botao(S.denovo, saida), ligacao(S.voltar, '#cadeiras'));
  const cedo = () => botao(S.cedo, async () => { try { await (regra.avisos.length < 2 ? avisar() : regra.votar(await assina(tres[0], papelDeVoto(regra.id, 'sim')), dia)); } catch (x) { diz(x.message); } });
  vista([abre(S.titulo, S.frase), blocos(bloco(S.cadeira, { i: 'conselho', classe: 'chama', etiqueta: S.tipo, tom: 'exemplo', sub: S.exemplo }, lista, a, pe), bloco(S.garante, { i: 'sabemos', sub: S.garanteTxt }))]);
  agora(botao(S.avisar, async () => {
    await avisar(); passo(P.aviso1, el('p', {}, el('b', {}, `${P.oque}: `), S.motivo), el('p', {}, el('b', {}, `${P.precisa}: `), S.mudar)); await regra.responder(await assina(cadeira.pessoa.id, papelDeResposta(regra.id, S.resposta))); passo(P.resposta, el('blockquote', {}, regra.resposta));
    agora(botao(S.deuCerto, () => { dia += SAIDA.espera; passo(P.mudou); fim(); }, { cheio: true }), botao(S.naoDeu, async () => { dia += SAIDA.espera; await avisar(); passo(P.aviso2);
      agora(botao(S.votar, async () => { dia = regra.abreEm(); for (const [i, p] of regra.quem.entries()) await regra.votar(await assina(p.id, papelDeVoto(regra.id, i % 3 ? 'sim' : 'não')), dia); const r = regra.terminar(); passo(P.voto, el('p', {}, P.sai(r.sim, r['não']))); fim(); }, { cheio: true }), cedo()); }), cedo());
  }, { cheio: true }), ligacao(S.voltar, '#cadeiras'));
}

function contas() {
  const K = C.contas, c = new Contas(CONTAS), ent = CONTAS.entradas.map(e => ({ ...e, ...(e.muitas ? c.juntar(e) : c.entrar(e)) })); for (const s of CONTAS.saidas) c.sair({ ...s, chaves: CONTAS.chaves.slice(0, 2) });
  const tabela = (nome, i, primeira, linhas) => bloco(nome, { i, l: 6 }, el('table', { class: 'op-tabela' }, el('caption', { class: 'so-leitor' }, nome), el('thead', {}, el('tr', {}, [primeira, K.colunaDia, K.valor].map(x => el('th', { scope: 'col' }, x)))), el('tbody', {}, linhas.map(([a, b, v]) => el('tr', {}, el('th', { scope: 'row' }, a), el('td', {}, b), el('td', { class: 'destaque' }, C.dolares(v)))))));
  const devolvida = ent.find(e => e.volta);
  vista([abre(K.titulo, K.frase), blocos(lugares('contas'), bloco(K.hoje, { i: 'documento', etiqueta: K.exemplo, tom: 'exemplo' }, blocos([[K.entrou, c.soma('entrada')], [K.saiu, c.soma('saida')], [K.tem, c.saldo()]].map(([n, v]) => numero(C.dolares(v), n, 4)))),
    tabela(K.deOnde, 'pessoa', K.quem, ent.map(e => [e.quem, e.dia, e.fica])), tabela(K.paraOnde, 'seta', K.oque, CONTAS.saidas.map(s => [s.para, s.dia, s.valor])),
    bloco(K.limite, { i: 'guardado', l: 6, sub: K.teto(CONTAS.ano * TETO) }, devolvida && dentro({}, el('p', {}, el('b', {}, devolvida.quem)), el('p', { class: 'op-suave' }, K.volta(devolvida.valor, devolvida.volta, devolvida.fica)))), bloco(K.garantias, { i: 'sabemos', l: 6 }, pontos([K.voto, K.chaves, K.publico])),
    bloco(K.caixa, { i: 'forca', sub: K.caixaTxt }, blocos(K.pedidos.map(([h, p]) => dentro({ l: 4 }, el('h3', {}, h), el('p', { class: 'op-suave' }, p))))))]);
}

const nomeDe = q => quem(q)?.nome ?? q;
async function diario() {
  const D = C.diario; await m.nucleo.diario.pronto(); const todas = m.nucleo.diario.ler(), saiu = el('div', { role: 'status', class: 'cs-saiu' }), selo = (t, ok) => el('p', { class: 'op-aviso' }, etiqueta(ok ? D.ok : D.mexida, ok && 'luz'), ' ', t), escreve = l => `${nomeDe(l.quem)} ${l.oque}`;
  const mexer = async () => { const copia = todas.map(l => ({ ...l })), i = Math.max(0, copia.length - 3), antes = copia[i]; copia[i] = { ...antes, oque: D.trocado }; const r = await m.nucleo.diario.conferir(copia), v = await m.nucleo.diario.conferir();
    saiu.replaceChildren(el('p', { class: 'op-suave' }, D.copia), blocos(dentro({ l: 6 }, el('h3', {}, D.era), el('p', {}, escreve(antes))), dentro({ l: 6, classe: 'incerto' }, el('h3', {}, D.virou), el('p', {}, escreve(copia[i])))), selo(r.inteiro ? D.inteiro(r.linhas) : D.quebrado(r.linha), r.inteiro), v.inteiro ? el('p', { class: 'op-suave' }, D.seguro) : ''); };
  const linha = l => el('tr', { role: 'row' }, el('th', { scope: 'row', role: 'rowheader' }, D.linha(l.n)), el('td', { role: 'cell', 'data-rotulo': D.quem }, nomeDe(l.quem)), el('td', { role: 'cell', 'data-rotulo': D.fez }, l.oque), el('td', { role: 'cell', 'data-rotulo': D.sobre }, l.caso ? m.nucleo.casos.get(l.caso)?.numero.toLocaleString(LINGUA) ?? '' : D.casa));
  vista([abre(D.titulo, D.frase), blocos(lugares('diario'), bloco(D.confira, { i: 'guardado', classe: 'chama', sub: D.confiraTxt }, botoes(botao(D.conferir, async () => { const r = await m.nucleo.diario.conferir(); saiu.replaceChildren(selo(r.inteiro ? D.inteiro(r.linhas) : D.quebrado(r.linha), r.inteiro)); }, { cheio: true }), botao(D.mexer, mexer)), saiu),
    bloco(D.linhas, { i: 'historia', etiqueta: D.total(todas.length) }, el('table', { class: 'op-tabela empilha cs-diario', role: 'table' }, el('caption', { class: 'so-leitor' }, D.linhas), el('thead', { role: 'rowgroup' }, el('tr', { role: 'row' }, [D.coluna, D.quem, D.fez, D.sobre].map(x => el('th', { role: 'columnheader', scope: 'col' }, x)))), el('tbody', { role: 'rowgroup' }, todas.slice(-8).reverse().map(linha)))))]);
}

function freio(novo) {
  const F = C.freio, { a, diz } = aviso(), { modo } = m.nucleo, livre = modo === 'livre', hist = ler().eventos.filter(e => ['freio', 'parar', 'religar'].includes(e.t)), ultimo = hist.filter(e => e.t !== 'religar').at(-1), campo = el('textarea', { id: 'motivo-freio', rows: 3, maxlength: 240, 'aria-describedby': livre ? 'freio-dica' : null }), nomes = l => l.map(o => T.oficios[o]).join(', ');
  const feito = async e => { anotar(e); m = await montar(); freio(e); }, historia = hist.length > 0 && bloco(F.historia, { i: 'historia' }, el('ol', { class: 'op-historia' }, [...hist].reverse().map(e => el('li', {}, el('time', {}, e.t === 'freio' ? F.foi(T.oficios[e.oficio], e.dia) : F[e.t === 'parar' ? 'parou' : 'religou'](e.dia)), e.mudou ?? e.motivo))));
  const tenta = faz => async e => { e.preventDefault(); try { await assina(SENTINELAS[0].id, 'começo'); await feito(await faz()); } catch (x) { diz(x.message); campo.focus(); } };
  const tres = (faz, papel) => tenta(async () => { const outros = ['balanca', 'farol', 'rastro'].filter(o => o !== m.eu.oficio).slice(0, 2).map(o => SENTINELAS.find(p => p.oficio === o).id); return { membro: m.eu.id, ...await faz(m.nucleo, registro, await Promise.all([m.eu.id, ...outros].map(q => assina(q, papel(campo.value))))) }; });
  const pedir = (nome, classe, aoEnviar, ...x) => bloco(nome, { i: 'pessoa', classe }, el('form', { novalidate: true, onsubmit: aoEnviar }, x)), seAprendiz = () => bloco(C.decisao.aprendizTitulo, { i: 'pessoa', sub: F.aprendiz });
  if (!livre) return vista([abre(F[modo][0], F[modo][1]), blocos(lugares('freio'), ultimo && bloco(ultimo.t === 'freio' ? F.quem(T.oficios[ultimo.oficio]) : F.quemParou(nomes(ultimo.oficios)), { i: 'vigia', sub: ultimo.motivo }),
    m.eu.sentinela ? pedir(F.tresDecidem, 'chama', tres(religar, papelDeReligar), el('div', { class: 'op-campo' }, el('label', { for: 'motivo-freio' }, F.mudou), campo), a, botoes(el('button', { class: 'op-botao cheio' }, F.assinar), modo === 'seguro' && botao(F.pararDeVez, tres(parar, papelDeParar)), ligacao(F.verCentral, '../central/#turno')), el('p', { class: 'op-nota' }, F.outros)) : seAprendiz(), historia)]);
  if (novo?.t === 'religar') return vista([abre(F.voltou), blocos(lugares('freio'), bloco(F.assinaram, { i: 'juri', sub: F.voltouFrase(nomes(novo.oficios)) }, botoes(ligacao(F.irTurno, '../central/#turno', true), volta())), historia)]);
  vista([abre(F.titulo, F.frase), blocos(lugares('freio'), bloco(F.andando, { i: 'vigia', l: 4, sub: F.ligada }), bloco(F.um, { i: 'pessoa', l: 4, sub: F.umTxt }), bloco(F.tres, { i: 'juri', l: 4, sub: F.tresTxt }),
    m.eu.sentinela ? pedir(F.puxarTitulo, '', tenta(async () => puxar(m.nucleo, registro, await assina(m.eu.id, papelDeFreio(campo.value)), hist)), el('p', { class: 'op-suave' }, F.seu(T.oficios[m.eu.oficio])), el('div', { class: 'op-campo' }, el('label', { for: 'motivo-freio' }, F.motivo), campo, el('small', { id: 'freio-dica' }, F.dica)), a, botoes(el('button', { class: 'op-botao cheio' }, F.puxar))) : seAprendiz(), historia)]);
}

function corregedoria() {
  const G = C.corregedoria;
  vista([abre(G.titulo, G.frase), blocos(lugares('corregedoria'), bloco(G.porDentro, { i: 'juri', classe: 'chama', sub: G.porDentroTxt }, botoes(ligacao(G.sentar, '#julgar', true))), bloco(G.como, { i: 'conselho' }, blocos(G.regras.map(([t, d, mais]) => dentro({ l: 4 }, el('h3', {}, t), el('p', { class: 'op-suave' }, d), mais && detalhe(G.mais, el('p', {}, mais)))))))]);
}
const julgar = () => sala({ vista, m, J: C.corregedoria.sala, lugares: () => lugares('corregedoria'), voltar: cheio => ligacao(C.corregedoria.voltar, '#corregedoria', cheio),
  async montarJuri({ gente: todos, registro: r, sorteio, assina: s }) {
    const F = C.corregedoria.ficha, quem = ['S-0530', 'S-0809', 'S-0251', 'S-0871'].filter(x => x !== m.eu.id && x !== m.eu.formadoPor && todos.find(p => p.id === x).formadoPor !== m.eu.id), k = new Conduta({ id: `exemplo-${m.dia}`, membro: quem[0], aponta: quem[1], conduta: 'impedimento', texto: F.texto, linhas: [212], dia: m.dia, gente: todos, registro: r, sorteio });
    await k.defender(await s(quem[0], papelDeDefesa(k.id, F.defesa)));
    return { id: k.juri, conduta: k, convites: () => k.convites(), cadeiraDe: x => k.cadeiraDe(x), situacao: () => k.situacao(), impedir: p => k.impedir(p), votar: p => k.votar(p, m.dia), resultado: () => k.resultado() };
  },
  depois(juri) { const d = juri.conduta.desfecho(), S = C.corregedoria.sala; return { titulo: d.procede ? S.procede : S.arquiva, frase: d.procede ? S.degraus[d.degrau] : S.apagado }; } });

const ROTAS = { decisao, propor, cadeiras, saida, contas, diario, freio: () => freio(), corregedoria, julgar };
function rota() { topo('conselho'); const [onde, qual] = location.hash.slice(1).split('/'); (Object.hasOwn(ROTAS, onde) ? ROTAS[onde] : inicio)(qual); }
ouvir(rota, '#inicio'); rota();
