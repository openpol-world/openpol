// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// One-tap requests: told once, missing details asked one per screen, each request ready with a button to copy and open the right place.
// We send nothing. The "When the house opens" screen is a demonstration and says so. With danger nearby, nothing is triggered without asking.
import { h, botao, botoes, campo, marcar, perguntar as confirmar } from './tela.js';
import { contatos, discar, semPais, escolherPais } from './cartoes.js';
import { data } from './textos.pt.js';
import { sugerir } from './situacoes.pt.js';
import { SIGLA } from '../idiomas/tr.js';
import { onde } from '../modulos/onde.js';
import { juntar, discavel, portaDe, cartaoDe } from '../modulos/indice.js';
import { PLATAFORMAS, plataforma, nomeDe, paginaDe } from './plataformas.js';
import { SITUACOES, PLANO, destinos, cuidado, faltam, perguntasDe, entender, aproveitar, comecaLigado, LINHA_DO_BANCO } from './pedidos.js';
import { copia, abrirCom, compartilhar, correio, levar, mostrarEm, noMeio } from './toque.js';
import { daOutra, emDuas } from './duas-linguas.js';
import S from './acionar.pt.js';

const mostrar = mostrarEm(S.sigla);
const lista = l => new Intl.ListFormat(S.sigla).format(l), limpo = t => String(t ?? '').trim().replace(/\s*\.+$/, '');
export function abrirAcionar(alvo, { situacao = null, palavras = '', sair, aoRisco, ligar = {} }) {
  const c = { situacao, palavras }, puladas = [], enviados = new Set(); let avisado = false, atras = null, aqui = null; daOutra('acionar', S.sigla);
  const alto = () => Object.keys(ligar).length > 0 && h('section.sc-urgentes', discar(ligar));
  const tela = (...partes) => { aqui = null; mostrar(alvo, [alto(), h('section.op-bloco.chama.ag-passo', partes)]); }, volta = faz => { atras = faz; return h('button.sc-link.sc-volta', { type: 'button', onclick: faz }, S.voltar); };
  const nomeOpcao = (k, v, F = S) => k === 'plataforma' ? nomeDe(plataforma(v), F === S ? SIGLA : F.sigla) ?? v : F.perguntas[k]?.[2]?.[v] ?? v;

  function comeca(id) { c.situacao = id; Object.assign(c, { ...aproveitar(id, entender(c.palavras, data)), ...Object.fromEntries(Object.entries(c).filter(([, v]) => v)) }); perguntarProxima(); }
  function contar() {
    const area = h('textarea.sc-frase', { value: c.palavras, rows: 4, maxlength: 4000, autocomplete: 'off', 'aria-labelledby': 'ag-conte', 'aria-describedby': 'ag-dica' }), erro = h('p.op-aviso.atencao.sc-erro', { role: 'alert' });
    // Danger is checked before any request, whichever way the person goes.
    const segue = id => { c.palavras = area.value.trim(); if (c.palavras && aoRisco?.(c.palavras)) return; const s = id ?? sugerir(c.palavras); if (SITUACOES.includes(s)) return comeca(s); erro.textContent = c.palavras ? S.contar.situacao : S.contar.vazio; if (!c.palavras) area.focus(); };
    tela(sair && volta(sair), h('h1', { id: 'ag-conte' }, S.contar.titulo), h('p', S.contar.frase), area, h('p.op-nota', { id: 'ag-dica' }, S.contar.dica), erro, botoes(botao(S.seguir, () => segue(), true)),
      h('h2.ag-olho', S.contar.situacao), h('div.op-escolhas.sc-toques', SITUACOES.map(k => h('button', { type: 'button', onclick: () => segue(k) }, S.situacoes[k]))), h('p.op-nota', S.contar.nada));
  }

  const ordem = []; const sabido = () => perguntasDe(c.situacao).filter(k => c[k] && k !== 'perto');
  function perguntarProxima() { const f = faltam(c, puladas); if (!f.length) return cuidado(c) && !avisado ? antes() : prontos(); perguntarUma(f[0], f.length); }
  function voltarUma() { const k = ordem.pop(); if (!k) return contar(); delete c[k]; const i = puladas.indexOf(k); if (i >= 0) puladas.splice(i, 1); perguntarProxima(); }
  function perguntarUma(k, quantas) {
    const [titulo, dica, opcoes] = k === 'valor' && c.situacao === 'chantagem' ? S.valorAmeaca : S.perguntas[k], guarda = v => { ordem.push(k); if (v) c[k] = v; else puladas.push(k); perguntarProxima(); };
    const escolhas = k === 'plataforma' ? [...PLATAFORMAS.filter(p => !p.soConta || c.situacao === 'conta-tomada').map(p => [p.id, nomeDe(p, SIGLA)]), ['outra', S.outroLugar]] : opcoes && Object.entries(opcoes).filter(([v]) => !['pix', 'boleto'].includes(v) || onde() === 'br');
    const caixa = !escolhas && h(k === 'nome' ? 'textarea' : 'input', { type: k === 'nome' ? null : 'text', rows: k === 'nome' ? 2 : null, maxlength: 400, autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', inputmode: k === 'numero' ? 'tel' : null, onkeydown: ev => { if (ev.key === 'Enter' && k !== 'nome') { ev.preventDefault(); guarda(limpo(caixa.value)); } } });
    tela(volta(ordem.length || !situacao ? voltarUma : sair), sabido().length > 0 && h('div.ag-sei', h('b', S.entendi), h('ul', sabido().map(x => h('li', h('span', `${S.campos[x]}: `), h('b', nomeOpcao(x, c[x])))))), h('p.op-suave', S.pergunta(quantas)), h('h1', { id: 'ag-pergunta' }, titulo),
      escolhas ? [dica && h('p', dica), h('div.op-escolhas', { class: k === 'plataforma' ? 'op-escolhas ag-lugares' : 'op-escolhas' }, escolhas.map(([v, n]) => h('button', { type: 'button', onclick: () => guarda(v === 'outra' && k === 'plataforma' ? S.outroLugar : v) }, n)))] : campo(dica || titulo, caixa),
      botoes(caixa && botao(S.seguir, () => guarda(limpo(caixa.value)), true), k !== 'perto' && botao(S.pular, () => guarda(''))));
  }

  function antes() { const A = S.antes; tela(volta(voltarUma), h('h1', A.titulo), h('ul.sc-lista.ag-frases', A.frases.map(x => h('li', x))), semPais(Object.keys(ligar).length > 0), contatos(['mulher', 'policia']), escolherPais(), botoes(botao(A.sim, () => { avisado = true; prontos(); }))); }
  /** Ask again before opening anything on this device. */
  const comCuidado = lista => { if (cuidado(c)) for (const a of lista.flat(9).filter(Boolean).flatMap(x => [...x.querySelectorAll(':scope > a.op-botao')])) a.addEventListener('click', async ev => { if (a.dataset.sim) { delete a.dataset.sim; return; } ev.preventDefault(); ev.stopImmediatePropagation(); if (await confirmar(S.antes.certeza, S.antes.certezaFrase, S.abrirSim, S.abrirNao)) { a.dataset.sim = '1'; a.click(); } }, { capture: true }); return lista; };

  const cheio = (F = S) => { const x = Object.fromEntries(Object.entries(c).map(([k, v]) => [k, typeof v === 'string' && k !== 'palavras' ? limpo(v) : v])); return { ...x, meioNome: x.meio && x.meio !== 'outro' ? nomeOpcao('meio', x.meio, F) : '', plataformaNome: x.plataforma && x.plataforma !== S.outroLugar ? nomeOpcao('plataforma', x.plataforma, F) : '', med: x.meio === 'pix' && onde() === 'br', hoje: F === S ? data(new Date()) : new Date().toLocaleDateString(`${F.sigla}-u-nu-latn`, { dateStyle: 'long' }) }; };
  const textoDe = d => S.textos[d](cheio()), pedidoDe = (d, O) => emDuas([...(O ? [[O.sigla, O.textos[d]({ ...cheio(O), palavras: '' })]] : []), [S.sigla, textoDe(d)]]), assuntoDe = (d, O) => (O ?? S).assuntos[d === 'banco' && c.situacao === 'aparelho' ? 'bancoAparelho' : d];
  function principal(d, texto, depois) {
    const H = S.como, copiaE = r => { const b = botao(r, () => { levar(texto); depois(); }, true); return b; }, nota = pg => h('p.op-nota', pg.conferido ? H.oficial(data(`${pg.conferido}T12:00`)) : H.naoLida);
    if (d === 'plataforma') { const pg = paginaDe(c.plataforma, c.situacao === 'conta-tomada' ? 'conta' : c.situacao === 'chantagem' ? 'ameaca' : null); return pg ? { b: abrirCom(texto, pg.link, H.plataforma(nomeOpcao('plataforma', c.plataforma)), depois), mais: nota(pg) } : { b: copiaE(H.semBotao), como: H.plataformaSem }; }
    if (d === 'banco') { const golpe = juntar(onde(), ['golpe'])[0], linha = LINHA_DO_BANCO.includes(onde()) && golpe?.numero; return { b: linha ? h('a.op-botao.cheio', { href: `tel:${discavel(linha)}`, onclick: () => { levar(texto); depois(); } }, H.bancoLigar(linha)) : copiaE(H.bancoBotao), como: H.banco, contato: onde() === 'br' && c.meio !== 'pix' ? [] : ['golpe'] }; }
    if (d === 'operadora') return { b: copiaE(H.operadoraBotao), como: H.operadora, contato: portaDe(onde(), 'operadora') ? ['operadora'] : [] };
    if (cuidado(c)) return { b: copiaE(H.policiaSem), como: H.perto, contato: ['mulher'] };
    const p = portaDe(onde(), 'boletim'), site = p && cartaoDe(p); return { b: site?.link ? abrirCom(texto, site.link, H.policiaBotao, depois) : copiaE(H.policiaSem), como: H.policia, contato: portaDe(onde(), 'boletim') ? ['boletim', 'boletim-estados'] : ['denuncia'].filter(i => portaDe(onde(), i)) };
  }
  const emailDe = d => d === 'plataforma' ? plataforma(c.plataforma)?.email ?? '' : '';
  function prontos(foco) {
    const P = S.prontos, ds = destinos(c), proximo = ds.find(d => !enviados.has(d)), vez = aqui = {}, O = daOutra('acionar', S.sigla, () => { if (aqui === vez) prontos(); });
    const cartoes = ds.map((d, n) => {
      const { texto, papel } = pedidoDe(d, O), dito = h('p.ag-dito', { role: 'status' }), depois = () => { dito.textContent = P.ditos; }, m = principal(d, texto, depois), feito = marcar(P.enviei, { checked: enviados.has(d), onchange: ev => { ev.target.checked ? enviados.add(d) : enviados.delete(d); prontos(d); } });
      const temEmail = d !== 'plataforma' || emailDe(d), nome = d === 'plataforma' ? cheio().plataformaNome || S.nomes[d] : S.nomes[d];
      const dentro = comCuidado([m.como && h('p', m.como), botoes(m.b), dito, h('div.ag-outros', temEmail && h('a.op-botao', { href: correio({ para: emailDe(d), assunto: assuntoDe(d, O), texto, cole: P.cole }), onclick: () => { levar(texto); depois(); } }, S.email), compartilhar(texto, S.compartilhar, depois), m.b.matches('a') && copia(texto, S.copiar, S.copiado)), temEmail && !emailDe(d) && h('p.op-nota', P.endereco), m.mais, h('details.op-detalhe', h('summary', P.ver), papel), m.contato?.length > 0 && h('details.op-detalhe', h('summary', P.quem), contatos(m.contato)), feito.e].filter(Boolean));
      return h('details.op-bloco.ag-pedido', { open: d === proximo, 'data-destino': d, 'data-feito': enviados.has(d) }, h('summary', h('span.ag-num', enviados.has(d) ? '✓' : String(n + 1)), h('h2', nome), d === proximo && ds.length > 1 && h('span.op-etiqueta', enviados.size ? P.agora : P.primeiro)), dentro);
    });
    const aoTrocar = h('span', { 'data-pais': '' }); aoTrocar.refazer = () => { if (aqui !== vez) return; prontos(); alvo.querySelector('.ag-pais select')?.focus({ preventScroll: true }); };
    mostrar(alvo, [alto(), h('section.op-bloco.ag-passo', volta(() => { puladas.length = 0; ordem.length = 0; for (const k of perguntasDe(c.situacao)) delete c[k]; enviados.clear(); situacao ? comeca(situacao) : contar(); }), h('h1', P.titulo(ds.length)), h('p', proximo ? P.frase(ds.length) : P.todos), h('p.op-nota', S.contar.nada)), h('div.ag-pedidos', cartoes), h('div.ag-pais', semPais(), escolherPais(), aoTrocar),
      h('section.op-bloco.incerto', h('span.op-etiqueta', { 'data-tom': 'exemplo' }, S.demo), h('h2', S.casa.chamada), h('p', S.casa.chamadaFrase), botoes(botao(S.casa.chamadaBotao, casa)))], !foco);
    if (foco) { const vai = alvo.querySelector(proximo ? `[data-destino=${proximo}] summary` : 'h1'); vai.focus(); vai.scrollIntoView({ block: 'center' }); }
  }

  function casa() {
    atras = () => prontos(); aqui = null;
    const K = S.casa, ds = destinos(c), liga = comecaLigado(c), erro = h('p.op-aviso.atencao.sc-erro', { role: 'alert' }), selo = () => h('span.op-etiqueta', { 'data-tom': 'exemplo' }, K.selo);
    const linhas = ds.map(d => { const m = marcar(S.nomes[d], { checked: liga }), vai = K.vai[d === 'banco' && c.situacao === 'aparelho' ? 'bancoAparelho' : d]; return { d, m, e: h('li.op-bloco.dentro', m.e, h('dl.ag-vai', h('dt', K.iria), h('dd', vai), h('dt', K.naoIria), h('dd', K.fica[d])), h('details.op-detalhe', h('summary', K.texto), h('p.sc-papel', textoDe(d)))) }; });
    const autoriza = () => { const sim = linhas.filter(l => l.m.c.checked).map(l => noMeio(S.nomes[l.d], S.sigla)); if (!sim.length) { erro.textContent = K.nenhum; return; } mostrar(alvo, [alto(), h('section.op-bloco.incerto.ag-passo', selo(), h('h1', K.feito), h('p', K.feitoFrase(lista(sim))), h('ul.sc-lista.ag-frases', K.depois.map(x => h('li', x))), h('p.sc-verdade', K.hoje), botoes(botao(K.volta, () => prontos(), true)))]); };
    mostrar(alvo, [alto(), h('section.op-bloco.incerto.ag-passo', selo(), h('h1', K.titulo(lista(ds.map(d => K.quem[d])))), h('p', K.frase), !liga && h('p.op-aviso.atencao', K.perto), h('ul.ag-casa', linhas.map(l => l.e)), ds.includes('policia') && h('div.ag-saber', h('b', K.provas[0]), h('p', K.provas[1]), h('p.sc-verdade', K.provas[2])), erro, botoes(botao(K.autorizar, autoriza, true), botao(K.volta, () => prontos())))]);
  }
  situacao ? comeca(situacao) : contar();
  return { recuar: () => !!atras && atras !== sair && (atras(), true) };
}
