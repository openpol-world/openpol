// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import { tr } from '../idiomas/tr.js';
import { h, botao, botoes, campo, escolha, marcar, aviso as caixa, mostrar, copiar, baixar, perguntar, emBlocos, atalhos } from '../porta/tela.js';
import { T, AVISOS } from './textos.pt.js';
import { TIPOS, ETAPAS, MOCHILA } from './passos.pt.js';
import { CAMPOS, conferir, pagina, aviso } from './pagina.js';
import { dossie, responder } from './dossie.js';
import { doPasso, porAssunto, socorroReal, numeros } from '../porta/cartoes.js';
import { T as DELEGACIA } from '../porta/textos.pt.js';
import { CASOS } from '../nucleo/exemplos.js';

// The business simulation lives at the Station, and this page is the guide for whoever has a business at a standstill: the Station's guide leads here.
const G = (await import('../porta/simulacao.pt.js')).default.guia;
const alvo = document.getElementById('tela'), menu = document.getElementById('menu'), faixa = document.getElementById('faixa'), LUGAR = 'openpol-ponte';
menu.after(h('a.op-botao', { href: '../porta/#sos', 'aria-label': T.sos }, 'SOS'));
const inicial = () => ({ tipo: null, etapa: 'hora', feitos: {}, mochila: [], pagina: {} });
let d = inicial(); try { const g = JSON.parse(localStorage.getItem(LUGAR)); if (g && typeof g === 'object') d = { ...d, ...g }; if (!TIPOS[d.tipo]) d.tipo = null; if (!ETAPAS[d.etapa]) d.etapa = 'hora'; } catch { }
const guardar = () => { try { localStorage.setItem(LUGAR, JSON.stringify(d)); } catch { } };
let primeira = true, previa = false, resposta = null, rascunho = {};
const abre = (t, f) => h('div.op-abre', h('h1', t), f && h('p', f));
const elo = (t, href, cheio) => h(`a.op-botao${cheio ? '.cheio' : ''}`, { href }, t);

const TELAS = {
  inicio() {
    const t = T.inicio, m = T.menu;
    return [socorroReal(G ? { ...t, verdade: G.frase } : t), h('section.po-metade', h('h2', t.assuntosTitulo), h('p.op-suave', t.assuntosFrase), porAssunto(t.assuntos)),
      h('section.po-metade', h('h2', t.verTitulo), h('p.po-apoio', t.apoio), h('p.op-suave', t.frase), atalhos(t.verTitulo, [[m.parou, 'ponte', '#parou'], [m.mochila, 'guardado', '#mochila'], [m.cobranca, 'documento', '#cobranca']], '.curto.po-atalhos')),
      h('section', h('h2', t.regras), h('p', t.nunca), h('p.op-suave', t.promessa))];
  },
  parou() {
    const t = T.parou; if (!d.tipo) return [abre(t.titulo, t.frase), h('div.op-escolhas', Object.entries(TIPOS).map(([k, x]) => h('button', { type: 'button', onclick: () => { d.tipo = k; d.etapa = 'hora'; guardar(); desenhar(); } }, x.nome))), caixa(numeros(numeros('{ambulancia}') === numeros('{policia}') ? t.perigoUm : t.perigo), true, { class: 'op-aviso atencao' })];
    const tipo = TIPOS[d.tipo], k = `${d.tipo}/${d.etapa}`, l = tipo[d.etapa], feitos = d.feitos[k] ?? [], falta = l.map((_, n) => n).filter(n => !feitos.includes(n)), p = l[falta[0]];
    const muda = f => { d.feitos[k] = f; guardar(); desenhar(); };
    return [h('p.op-suave', tipo.nome), h('h1', ETAPAS[d.etapa]), h('div.po-etapas', Object.entries(ETAPAS).map(([e, n]) => botao(n, () => { d.etapa = e; guardar(); desenhar(); }, false, { 'aria-pressed': String(e === d.etapa) }))),
      h('div.op-barra', { 'aria-hidden': 'true' }, h('i', { style: `width:${feitos.length / l.length * 100}%` })), h('p.op-nota', { role: 'status' }, t.feitos(feitos.length, l.length)),
      h('section.chama', p ? [h('p.op-estado', t.agora), h('p.po-acao', p.acao), h('p.op-suave', p.porque), p.contato && doPasso(p.contato), botoes(botao(t.feito, () => muda([...feitos, falta[0]]), true), p.vai && elo(t[p.vai], `#${p.vai}`))] : h('p.po-acao', t.tudo)),
      falta.length > 1 && h('section', h('h2', t.depois), h('ol.sc-lista', falta.slice(1).map(n => h('li', l[n].acao)))),
      feitos.length > 0 && h('section', h('h2', t.feito), h('ul.op-lista.po-feitos', feitos.map(n => h('li', h('span', l[n].acao), h('button.sc-link', { type: 'button', 'aria-label': `${t.desfazer}: ${l[n].acao}`, onclick: () => muda(feitos.filter(x => x !== n)) }, t.desfazer))))),
      h('section', h('h2', t.sair), botoes(elo(t.pagina, '#pagina'), elo(t.avisos, '#avisos'), elo(t.inquerito, '../porta/#parou')), h('p.op-suave', t.inqueritoTexto)),
      h('section', h('h2', t.arrumar), h('p.op-suave', t.guardado), botoes(botao(t.trocar, () => { d.tipo = null; guardar(); desenhar(); }), botao(t.limpar, async () => { if (!await perguntar(t.limpar, t.limparCerteza, t.sim, t.nao)) return; try { localStorage.removeItem(LUGAR); } catch { } d = inicial(); previa = false; location.hash = 'inicio'; })))];
  },
  pagina() {
    const t = T.pagina, erros = {}, feitos = {};
    const partes = CAMPOS.map(c => { const [rotulo, dica] = t.campos[c], longo = ['situacao', 'funciona', 'contato'].includes(c); const i = h(longo ? 'textarea' : 'input', { value: d.pagina[c] ?? '', maxlength: 700, autocomplete: 'off', oninput: () => { d.pagina[c] = i.value; guardar(); } }); feitos[c] = i; const e = h('p.po-erro', { role: 'alert' }), q = campo(rotulo, i, dica); q.append(erros[c] = e); return q; });
    const ver = () => { const r = conferir(d.pagina); for (const c of CAMPOS) { erros[c].textContent = r[c] ? t.erros[r[c]] : ''; feitos[c].setAttribute('aria-invalid', String(!!r[c])); } const um = CAMPOS.find(c => r[c]); if (um) { previa = false; feitos[um].focus(); return; } previa = true; desenhar('previa'); };
    let html = null; if (previa && !Object.keys(conferir(d.pagina)).length) html = pagina(d.pagina);
    return [abre(t.titulo, t.frase), partes, botoes(botao(t.ver, ver, true)), html && [h('section', { id: 'previa', tabindex: '-1' }, h('h2', t.previa), h('iframe.po-previa', { sandbox: '', srcdoc: html, title: t.previa }), botoes(botao(t.baixar, () => baixar('index.html', html, 'text/html'), true), elo(t.avisos, '#avisos'))), h('section', h('h2', t.publicar), h('ol.sc-lista', t.como.map(x => h('li', x))))]];
  },
  avisos() { const t = T.avisos; return [abre(t.titulo, t.frase), !d.pagina.nome && [caixa(t.semNome), botoes(elo(t.preencher, '#pagina'))], Object.entries(AVISOS).map(([k, a]) => { const texto = aviso(k, d.pagina), b = botao(T.copiar, () => copiar(texto, b, T.copiado), false, { 'aria-label': `${T.copiar}: ${a.nome}` }); return h('section', h('h2', a.nome), h('p.po-texto', texto), botoes(b)); })]; },
  mochila() {
    const t = T.mochila, conta = h('p.op-estado', { role: 'status' }, t.pronto(d.mochila.length, MOCHILA.length));
    return [abre(t.titulo, t.frase), conta, MOCHILA.map(([id, nome, texto]) => marcar([nome, h('small', texto)], { checked: d.mochila.includes(id), onchange: e => { d.mochila = e.target.checked ? [...d.mochila, id] : d.mochila.filter(x => x !== id); guardar(); conta.textContent = t.pronto(d.mochila.length, MOCHILA.length); } }).e),
      botoes(elo(T.parou.pagina, '#pagina'), elo(T.parou.avisos, '#avisos')), h('section', h('h2', t.folha), h('p.op-suave', t.folhaTexto), botoes(botao(t.imprimir, () => print(), true))),
      h('div.po-folha', h('h2', t.papel), h('p', t.naoSenha), h('table', h('thead', h('tr', t.colunas.map(c => h('th', { scope: 'col' }, c)))), h('tbody', t.linhas.map(l => h('tr', h('td', l), h('td'), h('td'))))))];
  },
  cobranca() {
    const t = T.cobranca, base = dossie(CASOS.find(c => c.numero === 4812)), x = resposta ?? base;
    const registro = h('div.op-bloco', h('h3', resposta ? t.diz : t.caso(x.numero)), resposta && h('p.op-suave', t.caso(x.numero)), h('p.op-dia.po-espaco', t.atraso(x.atraso)), h('p', `${tr(x.empresa)}: ${t.atrasoTexto}.`), h('ul.op-lista.po-espaco', x.fatos.map(f => h('li', h('span', h('b', `${t.fato(f.dia)}. `), f.texto), f.contestado && h('em', t.contestado)))));
    if (resposta) { const r = x.resposta; return [abre(t.como, t.relogio[x.relogio]), h('div.po-lados', registro, h('div.op-bloco', h('h3', t.responde), h('p.op-suave', `${t.tipos[r.tipo]}. ${t.respondeu(r.dia)}. ${r.dias ? t.maisDias(r.dias) : ''}`), h('p.po-texto.po-espaco', r.texto))), caixa(t.nada), botoes(botao(t.mudar, () => { resposta = null; desenhar(); }, true), botao(t.baixar, () => baixar('resposta.txt', '\ufeff' + [t.exemplo, t.caso(x.numero), `${t.tipos[r.tipo]}. ${t.respondeu(r.dia)}. ${r.dias ? t.maisDias(r.dias) : ''}`, '', r.texto, '', t.exemplo, t.nada].join('\r\n'), 'text/plain;charset=utf-8')))]; }
    const texto = h('textarea', { value: rascunho.texto ?? '', maxlength: 3200, oninput: () => { rascunho.texto = texto.value; } }), erro = h('p.op-aviso.atencao.po-erro.po-espaco', { role: 'alert' }), fatos = escolha(Object.fromEntries(base.fatos.map(f => [f.id, `${t.fato(f.dia)}. ${tr(f.texto)}`])), rascunho.fato, t.qual), dias = h('input', { type: 'number', min: 1, max: 30, value: rascunho.dias ?? '' });
    const cf = campo(t.qual, fatos), cd = campo(t.dias, dias), tipos = Object.entries(t.tipos).map(([k, n]) => h('button', { type: 'button', 'data-tipo': k, onclick: () => { rascunho.tipo = k; ajeitar(); } }, n));
    const ajeitar = () => { for (const b of tipos) b.setAttribute('aria-pressed', String(b.dataset.tipo === rascunho.tipo)); cf.hidden = rascunho.tipo !== 'contesto'; cd.hidden = rascunho.tipo !== 'prazo'; }; ajeitar();
    const ver = () => { Object.assign(rascunho, { fato: fatos.value, dias: dias.value }); try { resposta = responder(base, { ...rascunho, dias: Number(dias.value) }); desenhar(); } catch (e) { erro.textContent = t.erros[e.message] ?? tr(e.message); ({ tipo: tipos[0], texto, longo: texto, fato: fatos, dias })[e.message]?.focus(); } };
    return [h('section.chama', abre(t.titulo), h('p.po-acao', t.mesmo), h('p', t.mesmoTexto)), h('section', h('span.op-etiqueta', { 'data-tom': 'exemplo' }, t.exemplo), h('h2', t.verTitulo), h('p.op-suave', t.frase), h('h3', t.publico), registro, h('p.op-suave.po-espaco', t.fechado)), h('section', h('h2', t.sua), h('div.op-escolhas', tipos), cf, cd, campo(t.texto, texto, t.dica), erro, botoes(botao(t.ver, ver, true)))];
  }
};
function desenhar(foco) {
  const nome = Object.hasOwn(TELAS, location.hash.slice(1)) ? location.hash.slice(1) : 'inicio', aba = { pagina: 'parou', avisos: 'parou' }[nome] ?? nome;
  menu.replaceChildren(...Object.entries(T.menu).map(([k, n]) => h('a', { href: `#${k}`, 'aria-current': k === aba ? 'page' : null }, n)));
  const { demo } = DELEGACIA; faixa.hidden = false; faixa.replaceChildren(...(G && nome === 'inicio' ? [] : [h('span', nome === 'cobranca' && resposta ? T.cobranca.exemplo : demo.faixa)]), ...(nome !== 'inicio' ? [h('a.sc-link', { href: '#inicio' }, demo.ver)] : G ? [h('a.sc-link', { href: '../porta/#negocio' }, G.volta)] : [])); document.title = T.aba;
  document.body.classList.toggle('po-calma', ['parou', 'pagina', 'avisos'].includes(nome)); document.body.toggleAttribute('data-sem-contribuir', ['parou', 'pagina', 'avisos'].includes(nome)); document.body.classList.toggle('po-entrada', nome === 'inicio'); alvo.classList.toggle('po-estreita', nome !== 'inicio');
  mostrar(alvo, emBlocos([['pagina', 'avisos'].includes(nome) && h('a.sc-volta', { href: d.tipo ? '#parou' : '#inicio' }, T.voltar), ...TELAS[nome]()]), !primeira); primeira = false;
  for (const b of alvo.querySelectorAll('.op-escolhas button, .op-botao.cheio')) b.setAttribute('data-nao-cobrir', '');
  if (foco) { const s = document.getElementById(foco); s?.focus({ preventScroll: true }); s?.scrollIntoView(); }
}
addEventListener('hashchange', () => desenhar()); desenhar();
