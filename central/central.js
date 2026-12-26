// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Watch: Shift, case, tasks and jury. This screen decides nothing; the rule files decide.
import { tr, cita, emenda, frases, virgulas } from '../idiomas/tr.js';
import { T, TAREFA } from './textos.pt.js';
import { el, botao, ligacao, mostrar, topo, tarefa, dia, dorme, ouvir, abre, blocos, bloco, dentro, detalhe, etiqueta, atalhos, SEM_MOVIMENTO } from './tela.js';
import { icone } from '../design/pecas/icones.js';
import { entrarDeGuarda, vistaCega, trabalhar, recado } from './turno.js';
import { TAREFAS, escolherTarefa } from './tarefas.js';
import { ler, anotar, passarNoite, montar, roteiroDe } from './memoria.js';
import { globo } from './globo.js';
import { escudo } from '../design/pecas/escudo.js';
import { porDia } from '../design/pecas/historia.js';
import { vistaJuri } from './juri-tela.js';
import { RELATORIOS, vistaRelatorio } from './relatorio-tela.js';
import { trancasDo } from './trancas.js';
const palco = document.querySelector('#palco'), tela = document.querySelector('#mundo'), G = globo(tela);
let m = await montar(), vez = 0;
const cega = id => vistaCega(m.nucleo.caso(id)), feitasHoje = () => m.tarefas.filter(t => t.membro === m.eu.id).map(t => t.tarefa);
const vista = (conteudo, opcoes) => { vez++; mostrar(palco, conteudo, opcoes); };
const L = T.lugares, lugares = aqui => atalhos(L.nome, [['turno', '#turno', 'forca', L.turno], ['tarefas', '#tarefas', 'pessoa', L.tarefas], ['juri', '#juri', 'juri', L.juri], ['relatorio', '#relatorio', 'documento', L.relatorio]], aqui, true);

const resolvidos = () => [...m.nucleo.casos.values()].filter(c => c.estado === 'solucionado').sort((a, b) => b.numero - a.numero).slice(0, 2);
function turno() {
  G.cena('longe');
  const minhas = m.noticias.filter(n => n.membro === m.eu.id && n.dia === m.dia); if (minhas.length && !vistas.has(minhas[0].id + m.dia)) return noticia(minhas[0]);
  if (m.nucleo.modo !== 'livre') return vista([abre(m.nucleo.parado ? T.chegada.parada : T.chegada.segura), blocos(lugares('turno'), bloco(T.chegada.paradaTitulo, { i: 'vigia', classe: 'chama', sub: m.nucleo.parado ? T.chegada.paradaPorque : T.chegada.seguraPorque }, el('div', { class: 'op-botoes' }, ligacao(T.chegada.irAoFreio, '../conselho/#freio', true))))]);
  const { casos, parcela } = entrarDeGuarda(m.nucleo, m.eu); if (!parcela) return saida();
  const quieta = !minhas.length && m.eventos.some(e => e.t === 'turno' && e.membro === m.eu.id), r = T.chegada.recados[(m.dia - 1) % T.chegada.recados.length];
  const porque = c => c.prazos.some(p => p.estado === 'vence hoje') ? 'prazo' : c.falta.some(f => f.oficio === m.eu.oficio) ? 'oficio' : c.forca <= 3 ? 'pouca' : c.prazos.some(p => p.estado === 'perdido') ? 'perdido' : 'novo';
  const primeiro = casos.find(c => porque(c) === 'prazo') ?? casos.find(c => porque(c) === 'oficio') ?? casos[0];
  const cartao = c => { const faria = roteiroDe(c.id, m.vezes[c.id] ?? 0).faria, sim = c === primeiro; return dentro({ l: 4, classe: 'op-caso' }, escudo(c), el('h3', {}, c.titulo), etiqueta(T.escolha.porque[porque(c)], sim && 'luz'),
    detalhe(T.escolha.resumo, el('p', {}, c.relato), el('a', { class: 'od-ler', href: `#caso/${c.numero}`, 'aria-label': `${T.escolha.ver}: ${tr(c.titulo)}` }, T.escolha.ver)),
    el('p', { class: 'op-pede' }, icone('busca'), el('span', {}, frases(emenda(T.escolha.faria, dia(faria, c.dia))))), botao(T.escolha.dar, () => trabalho(c.id), { cheio: sim && m.eu.sentinela, disabled: !m.eu.sentinela, 'aria-label': `${T.escolha.dar}: ${tr(c.titulo)}` })); };
  vista([abre(T.chegada.titulo, T.chegada.frase), blocos(lugares('turno'),
    el('section', { class: 'op-bloco', style: '--l:5', 'aria-label': T.chegada.inteira }, el('div', { class: 'op-parcela' }, el('span', { class: `op-luz${m.eu.sentinela ? '' : ' gasta'}`, 'aria-hidden': true }), el('div', {}, el('h2', {}, m.eu.sentinela ? T.chegada.inteira : T.chegada.aprendiz), el('p', { class: 'op-suave' }, m.eu.sentinela ? T.chegada.inteiraTxt : T.escolha.aprendiz)))),
    quieta ? bloco(T.chegada.quieta, { l: 7, i: 'vigia', sub: T.chegada.quietaPorque }) : bloco(T.chegada.recadoDe(r.nome, r.hora), { l: 7, i: 'falar', sub: cita(r.texto) }),
    bloco(T.escolha.titulo, {}, el('p', { class: 'op-suave' }, T.escolha.frase), blocos(casos.map(cartao))),
    T.guarda && bloco(T.guarda.titulo, { i: 'vigia', sub: T.guarda.frase, id: 'guarda' }, blocos(T.guarda.partes.map(([i, nome, faz, limite]) => bloco(nome, { l: 4, i, nivel: 3 }, el('p', {}, faz), el('p', { class: 'op-suave' }, el('b', {}, `${T.guarda.limite}: `), limite))))),
    bloco(T.chegada.resolvidos, { i: 'sabemos', sub: T.chegada.resolvidosTxt }, blocos(resolvidos().map(c => dentro({ l: 6, classe: 'od-linha-bloco' }, el('a', { href: `#caso/${c.numero}` }, c.titulo), etiqueta(T.chegada.emDias(c.dia), 'luz'))))))]);
}

async function trabalho(id) {
  const antes = cega(id), roteiro = roteiroDe(id, m.vezes[id] ?? 0), lista = el('ol', { class: 'od-trabalho', role: 'log', 'aria-live': 'polite', tabindex: 0, 'aria-label': T.trabalho.titulo }), h = el('h1', {}, T.trabalho.titulo), pe = el('div', { class: 'od-pe' });
  let correr = SEM_MOVIMENTO.matches; const pular = botao(T.trabalho.mostrar, () => { correr = true; solta?.(); }); let solta;
  vista([el('div', { class: 'od-sala' }, el('div', { class: 'od-janela', 'aria-hidden': 'true' }, el('p', { class: 'od-legenda' }, Object.entries(T.trabalho.legenda).map(([k, v]) => el('span', { 'data-k': k }, v)))),
    el('div', { class: 'od-mesa op-bloco' }, el('p', { class: 'op-suave' }, T.caso(antes.numero), el('span', { class: 'od-so-largo' }, `. ${tr(antes.titulo)}`)), h, lista, pe))], { classe: 'od-trabalhando', titulo: tr(antes.titulo) });
  pe.append(el('div', { class: 'op-botoes' }, pular)); G.caso(antes);
  const minha = vez, espera = ms => correr ? Promise.resolve() : Promise.race([dorme(ms), new Promise(r => { solta = r; })]);
  const linha = (quem, texto, tipo, extra) => { if (minha !== vez) return; lista.append(el('li', { 'data-tipo': tipo }, el('b', {}, quem), el('p', {}, texto), extra)); lista.scrollTo({ top: lista.scrollHeight, behavior: correr ? 'instant' : 'smooth' }); };
  anotar({ t: 'turno', membro: m.eu.id, caso: id }); m.vezes[id] = (m.vezes[id] ?? 0) + 1; let outra = null;
  try {
    await espera(900);
    for await (const p of trabalhar(m.nucleo, m.eu, id, roteiro.passos)) {
      if (p.tipo === 'forca') { outra = p.esquecido; if (minha === vez) G.forca(outra?.id); linha(m.eu.nome, T.trabalho.recebeu, 'forca'); await espera(2800); if (outra) linha('OpenPOL', T.trabalho.outraMetade({ ...outra, titulo: tr(outra.titulo) }), 'outra'); await espera(5500); continue; }
      if (minha === vez) { if (p.tipo === 'fato') G.fato(); if (p.tipo === 'hipotese') G.duvida(); if (p.tipo === 'gancho') G.gancho(); }
      linha(p.quem, dia(p.oque, antes.dia), p.tipo, p.resposta && el('p', { class: 'od-porteiro' }, p.resposta.liberada ? T.trabalho.liberou : emenda(T.trabalho.segurou, p.resposta.falta.map(tr).join(' ')))); await espera(1300 + p.oque.length * 58);
    }
  } catch (e) { linha('OpenPOL', tr(e.message), 'aviso'); }
  if (minha !== vez) return;
  h.textContent = T.trabalho.fim; const t = escolherTarefa(m.eu, feitasHoje()), seguir = botao(T.trabalho.continuar, () => t ? oficio(t) : saida(), { cheio: true });
  const tinhaFoco = pular === document.activeElement; pe.replaceChildren(el('p', { class: 'op-nota' }, T.trabalho.diario), el('div', { class: 'op-botoes' }, seguir)); palco.querySelector('.od-sala')?.setAttribute('data-fim', ''); lista.scrollTo({ top: lista.scrollHeight, behavior: 'instant' }); if (tinhaFoco) seguir.focus();
}

function oficio(t, volta = saida) {
  G.cena('longe'); const c = cega(TAREFAS[t].caso), noTurno = volta === saida;
  vista([abre(T.tarefa.titulo), blocos(tarefa(t, { caso: c, aoSair: volta, aoEntregar: r => { anotar({ t: 'tarefa', membro: m.eu.id, caso: c.id, ...r }); m.tarefas.push({ membro: m.eu.id, ...r }); m.nucleo.diario.anotar({ quem: m.eu.id, oque: 'entregou a missão', caso: c.id });
      vista([abre(T.tarefa.obrigado), blocos(bloco(T.tarefa.agora, { i: 'sabemos', sub: T.tarefa.confere }, el('div', { class: 'op-botoes' }, botao(noTurno ? T.tarefa.seguir : T.ficha.voltar, noTurno ? saida : () => { location.hash = '#turno'; }, { cheio: true }))))]); } }),
    bloco(T.tarefa.paraQuem, { i: 'caso' }, el('p', {}, el('a', { href: `#caso/${c.numero}` }, c.titulo)), etiqueta(T.dia(c.dia))))]);
}

function saida() {
  G.cena('longe');
  const v = ler(), hoje = v.eventos.filter(e => e.dia === m.dia && e.membro === m.eu.id), turno = hoje.find(e => e.t === 'turno'), feita = hoje.some(e => e.t === 'tarefa'), dado = hoje.find(e => e.t === 'recado'), c = turno && cega(turno.caso), armado = c?.ganchos.some(g => g.posto === m.eu.id), F = T.saida.feito;
  const campo = el('input', { id: 'recado', maxlength: 160, autocomplete: 'off', 'aria-describedby': 'recado-dica' }), aviso = el('p', { class: 'op-aviso', role: 'status', hidden: true });
  const passado = t => [el('p', { class: 'op-estado', role: 'status' }, T.saida.passado), t && el('blockquote', {}, t)].filter(Boolean);
  const passar = el('form', { onsubmit: e => { e.preventDefault(); try { const t = recado(campo.value); anotar({ t: 'recado', membro: m.eu.id, texto: t ?? '' }); passar.replaceChildren(...passado(t)); } catch (x) { aviso.textContent = tr(x.message); aviso.hidden = false; campo.focus(); } } },
    el('div', { class: 'op-campo' }, el('label', { for: 'recado' }, T.saida.recado), campo, el('small', { id: 'recado-dica' }, T.saida.dicaRecado)), aviso, el('div', { class: 'op-botoes' }, el('button', { class: 'op-botao cheio' }, T.saida.deixar)));
  if (dado) passar.replaceChildren(...passado(dado.texto));
  const feito = (nome, valor) => dentro({ l: 4 }, el('p', { class: 'op-suave' }, nome), el('p', {}, el('b', {}, valor)));
  vista([abre(T.saida.titulo, armado ? `${T.saida.armado} ${T.saida.amanha}` : null), blocos(lugares('turno'),
    bloco(T.saida.hoje, { i: 'sabemos' }, blocos(c && feito(F.forca, c.titulo), feito(F.tarefa, feita ? F.entregue : F.nada), armado && feito(F.gancho, T.ganchos[c.ganchos.filter(g => g.posto === m.eu.id).at(-1).tipo]))),
    bloco(T.saida.passar, { l: 7, i: 'falar' }, passar),
    bloco(T.saida.fim, { l: 5, i: 'prazo' }, el('div', { class: 'op-botoes' }, botao(T.saida.adiantar, async () => { passarNoite(); m = await montar(); turnoDeNovo(); })), el('p', { class: 'op-nota' }, T.saida.soExemplo)))]);
}

const vistas = new Set();
function noticia(n) {
  vistas.add(n.id + m.dia); const c = cega(n.caso), t = T.noticia.textos[n.id], conta = el('p', { class: 'op-nota', role: 'status' });
  vista([el('div', { class: 'od-sala' }, el('div', { class: 'od-janela', 'aria-hidden': 'true' }), el('div', { class: 'od-mesa od-noticia op-bloco' },
    el('p', { class: 'op-suave' }, T.noticia.enquanto), el('h1', {}, dia(t.titulo, n.desde)), el('p', { class: 'od-corpo' }, dia(t.texto, c.dia)),
    el('ul', { class: 'op-lista', 'aria-label': T.noticia.como }, el('li', {}, el('span', {}, T.dia(n.desde)), el('b', {}, T.noticia.ontem)), el('li', {}, el('span', {}, T.dia(c.dia)), el('b', {}, T.noticia.puxou(n.hora))), n.solucionado && el('li', {}, el('span', {}, T.caso(n.numero)), el('em', {}, T.estados.solucionado))),
    el('div', { class: 'op-botoes' }, botao(T.noticia.entrar, turno, { cheio: true }), botao(T.noticia.provar, async () => { const r = await m.nucleo.diario.conferir(); conta.textContent = r.inteiro ? T.noticia.conferido(r.linhas) : T.noticia.quebrado(r.linha); }), el('a', { class: 'od-ler', href: `#caso/${n.numero}` }, T.noticia.ver)), conta))], { classe: 'od-trabalhando' });
  G.caso({ ...c, ganchos: c.ganchos.filter(g => g.id === n.gancho) }); const minha = vez; dorme(900).then(() => { if (minha === vez) { G.puxar(); if (n.solucionado) G.escudo(); } });
}

const PARTES = ['sabe', 'falta', 'historia'];
function ficha(numero, parte) {
  const bruto = [...m.nucleo.casos.values()].find(c => c.numero === +numero), F = T.ficha; if (!bruto) return vista([abre(F.nao), el('div', { class: 'op-botoes' }, ligacao(F.voltar, '#turno'))]);
  G.cena('longe'); if (m.nucleo.diario.ler(l => l.quem === m.eu.id && l.caso === bruto.id && l.oque.startsWith('viu')).length === 0) { m.cartorio.ver(bruto.id, 'sentinela', { quem: m.eu.id, motivo: 'leu o caso no Turno' }); anotar({ t: 'viu', membro: m.eu.id, caso: bruto.id }); }
  const c = vistaCega(bruto), aqui = PARTES.includes(parte) ? parte : 'sabe', base = `#caso/${c.numero}`, grupo = (nome, lista) => lista.length > 0 && [el('h3', {}, nome), blocos(lista)], tons = { conferido: 'luz', sustentada: 'luz' };
  const VISTA = {
    sabe: () => [grupo(F.fatos, c.fatos.map(f => dentro({ l: 6 }, el('p', {}, f.texto), etiqueta(T.confianca[f.confianca], tons[f.confianca])))), grupo(F.hipoteses, c.hipoteses.map(h => dentro({ l: 6, classe: 'incerto' }, el('p', {}, h.texto), etiqueta(T.hipotese[h.estado], tons[h.estado]))))],
    falta: () => [grupo(F.falta, c.falta.map(f => dentro({ l: 6 }, el('p', {}, f.texto), etiqueta(virgulas(T.oficios[f.oficio], T.minutos(f.minutos)))))), grupo(F.prazos, c.prazos.map(p => dentro({ l: 6 }, el('p', {}, p.quem), etiqueta(F.prazo[p.estado] ?? p.estado, p.estado === 'vence hoje' && 'luz')))),
      grupo(F.ganchos, c.ganchos.map(g => dentro({ l: 6 }, el('p', {}, T.ganchos[g.tipo] ?? g.tipo), g.posto === m.eu.id ? etiqueta(F.seu, 'luz') : etiqueta(T.dia(g.desde))))), c.falta.length + c.prazos.length + c.ganchos.length === 0 && !X?.aberto && el('p', { class: 'op-suave' }, F.nadaFalta)],
    historia: () => el('ol', { class: 'op-historia' }, porDia(c.passos).map(d => el('li', {}, el('time', {}, T.dia(d.dia)), d.passos.map(p => el('p', {}, p.texto, el('span', { class: 'op-nota' }, p.quem))))))
  }, ICONE = { sabe: 'sabemos', falta: 'prazo', historia: 'historia' }, X = trancasDo(c, document.documentElement.lang);
  vista(blocos(el('section', { class: 'op-bloco' }, el('div', { class: 'op-comando' }, escudo(c), el('div', { class: 'op-abre' }, el('p', { class: 'op-nota' }, frases(T.caso(c.numero), T.estados[c.estado])), el('h1', {}, c.titulo), el('p', {}, c.relato), c.forca > 0 && etiqueta(T.forca(c.forca), 'luz')))),
    X && bloco(X.titulo, { i: 'guardado', sub: X.aberto }, el('ul', { class: 'op-lista od-trancas' }, X.linhas.map(([nome, texto, falta]) => el('li', {}, el('span', {}, el('b', {}, nome), ' ', texto), falta && el('em', {}, X.falta))))),
    atalhos(F.partes, PARTES.map(p => [p, `${base}/${p}`, ICONE[p], F.lugar[p]]), aqui, true), el('section', { class: 'op-bloco', id: 'parte', tabindex: -1, 'aria-label': F.lugar[aqui] }, el('h2', {}, F.lugar[aqui]), VISTA[aqui]()),
    bloco(F.fechado, { i: 'guardado', sub: `${F.cega} ${F.visita}` }, el('div', { class: 'op-botoes' }, ligacao(F.voltar, '#turno', true), RELATORIOS[c.id] && ligacao(T.relatorio.doCaso, `#relatorio/${c.numero}`)))), parte ? { foco: '#parte' } : {});
}

function tarefas() {
  G.cena('longe'); const feitas = feitasHoje(), meu = m.eu.oficio;
  const cartao = (id, l) => { const c = cega(TAREFAS[id].caso), titulo = dia(TAREFA[id].titulo, c.dia); return dentro({ l, classe: 'od-cartao' }, el('h3', {}, titulo), el('p', { class: 'op-suave' }, c.titulo), el('div', { class: 'od-linha' }, etiqueta(T.oficios[id]), etiqueta(T.minutos(TAREFA[id].minutos))), feitas.includes(id) ? el('p', { class: 'op-estado' }, T.tarefas.feita) : el('div', { class: 'op-botoes' }, botao(T.tarefas.fazer, () => oficio(id, tarefas), { cheio: id === meu, 'aria-label': `${T.tarefas.fazer}: ${titulo}` }))); };
  vista([abre(T.tarefas.titulo, T.tarefas.frase), blocos(lugares('tarefas'), bloco(`${T.tarefas.seu}: ${T.oficios[meu]}`, { i: 'pessoa' }, blocos(cartao(meu))), bloco(T.tarefas.outros, { i: 'juri' }, blocos(Object.keys(TAREFAS).filter(k => k !== meu).map(k => cartao(k, 6)))))]);
}

const turnoDeNovo = () => location.hash === '#turno' || !location.hash ? turno() : (location.hash = '#turno');
async function rota() {
  topo('central'); const [onde, qual, parte] = location.hash.slice(1).split('/');
  if (onde === 'caso') return ficha(qual, parte); if (onde === 'tarefas') return tarefas(); if (onde === 'juri') { G.cena('longe'); return vistaJuri({ vista, m, G, lugares }); }
  if (onde === 'relatorio') { G.cena('longe'); return vistaRelatorio({ vista, m, numero: +qual, lugares }); } turno();
}
ouvir(rota, '#turno'); rota();
