// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The guided path for those under 18, and for the adult who helps. Fixed steps, one per screen, with no AI.
// Nothing is saved or sent: what the person writes stays in page memory. There is no place to put an image.
import { h, botao, botoes, campo, marcar } from './tela.js';
import { contatos, semPais, escolherPais, vivo } from './cartoes.js';
import { data } from './textos.pt.js';
import { SIGLA, tr } from '../idiomas/tr.js';
import { onde, duvida } from '../modulos/onde.js';
import { juntar, discavel } from '../modulos/indice.js'; import { telefone } from '../modulos/telefone.js';
import { PLATAFORMAS, PARTICIPAM, TAKE_IT_DOWN, plataforma, nomeDe, paginaDe } from './plataformas.js';
import { passosDe, contatosDe, DUVIDAS, OQUE, AUTOR } from './roteiro.js';
import { copia, abrirCom, compartilhar, fora, mostrarEm, noMeio } from './toque.js';
import { daOutra, emDuas } from './duas-linguas.js';
import C from './caminho.pt.js';

const mostrar = mostrarEm(C.sigla);
const doDia = iso => data(`${iso}T12:00`), lista = l => new Intl.ListFormat(C.sigla).format(l), ponto = t => t.trim().replace(/[.\s]+$/, '');
/** Contacts stay at the top of every screen. The one for children comes from the person's country. */
function topo(papeis, pergunta) {
  const caixa = h('div.ag-topo-lista'), refaz = () => caixa.replaceChildren(...juntar(onde(), papeis).map(c => { const para = C.sigla === SIGLA ? c.ids.map(i => (c.proprio && c.id === i ? c.para : C.topo[i])).join('. ') : c.assuntos.join('. '); return h('a.ag-contato', c.numero ? { href: `tel:${discavel(c.numero)}` } : { href: c.link, ...fora, 'aria-label': `${para}: ${c.nome}` }, c.numero ? [h('b', telefone(h, c.numero)), h('span', para), c.alcance && h('span', `${c.alcance}.`)] : h('b', para)); }));
  caixa.dataset.pais = ''; caixa.refazer = refaz; refaz();
  return h('aside.ag-topo', { 'aria-label': C.topo.titulo }, caixa, pergunta && duvida() ? semPais(true) : [h('details.op-detalhe', h('summary', C.topo.pais), escolherPais()), !duvida() && semPais()]);
}

/** For the adult, on one screen: what to do now, what to say, what not to delete and who to tell. It holds for danger at home and from outside. The sentences are those of the steps, with the source in README.md */
export function paraQuemAjuda() {
  const { perigo, culpaPerto, silencio, naoapague, provas, linha } = C.passos.ajudo, item = (titulo, frase, dito) => h('li', h('b', titulo), h('p', frase), dito && h('div.ag-dito', h('small', C.frase), h('p', dito)));
  return h('ol.sc-lista.ag-primeiro', { lang: C.sigla }, item(perigo.titulo, perigo.frases[0]), item(...C.primeiro.sumiu), item(culpaPerto.titulo, culpaPerto.frases[1], culpaPerto.dizer), item(silencio.titulo, silencio.frases[0]), item(naoapague.titulo, provas.frases[2]), item(linha.titulo, linha.frases[0]));
}

const PERGUNTAS = ['onde', 'usuario', 'quando', 'pediu', 'pagou', 'provas'];
/** alvo: where to draw. quem: 'eu' or 'ajudo', if already known. sair: goes back to the screen before. contatosNoAlto: the ones the page does not show yet. perguntaPais: false when the page already asks the country at the top. comeco: what only appears in the first question. entrada: false when the person has already answered whether there is danger now.
 * Returns recuar(): goes back one step inside, and says whether there was somewhere to go. It is what the phone's back button uses. */
export function abrirCaminho(alvo, opcoesDaCasa) {
  const { quem = null, sair, contatosNoAlto = ['policia', 'escuta', 'crianca', 'ajuda'], perguntaPais = true, comeco, entrada = true, controle = {} } = opcoesDaCasa; let atras = null, aqui = null;
  const r = { quem, oque: null, autor: null, contou: false, onde: '', outroLugar: '', usuario: '', quando: '', pediu: [], pagou: [], valor: '', provas: [], ondeIntima: '' }; let passo = 0, pergunta = 0, passos = []; daOutra('caminho', C.sigla); // already fetching
  const tela = (...partes) => mostrar(alvo, [topo(contatosNoAlto, perguntaPais), h('section.op-bloco.chama.ag-passo', partes, r.quem === 'ajudo' && aqui && h('div.ag-duvidas', botao(C.duvidas.botao, () => duvidas(aqui))))]);
  const volta = faz => { atras = faz; return h('button.sc-link.sc-volta', { type: 'button', onclick: faz }, C.voltar); };
  const opcoes = (t, chaves, faz) => h('div.op-escolhas', chaves.map(k => h('button', { type: 'button', onclick: () => faz(k) }, t[k])));

  // ---------- the entrance: is there danger now? ----------
  const primeira = quem ? () => perguntaOque() : () => perguntaQuem();
  const entrar = () => { const P = C.passos.eu.perigo; aqui = null; tela(sair && volta(sair), h('p.sc-verdade.ag-fico', C.entrada.frase), h('h1', P.titulo), botoes(botao(C.topo.policia, ligar, true), botao(P.sim, primeira)), h('p.op-nota', C.fixo[1]), comeco?.()); };
  /** Danger now: the number of their country, large, and how to call from there */
  const ligar = () => tela(volta(entrar), h('h1', C.topo.policia), contatos(['policia', 'ambulancia']), h('ul.sc-lista.ag-frases', [C.entrada.ligar, ...C.passos.eu.perigo.frases.slice(1)].map(x => h('li', x))), botoes(botao(C.seguir, primeira)));

  // ---------- the questions of whoever is helping ----------
  /** Ready answers, one per screen, with the phone numbers at the top. There is no writing field: nothing they want to know leaves the device */
  function duvidas(voltar) {
    const D = C.duvidas, fim = () => { aqui = voltar; voltar(); }, lista = () => { aqui = null; tela(volta(fim), h('h1', D.titulo), h('p', D.frase), h('div.op-escolhas', Object.entries(D.itens).map(([k, [q]]) => h('button', { type: 'button', onclick: () => responder(k) }, q)))); };
    const responder = k => { const [q, frases] = D.itens[k], ids = DUVIDAS[k]; tela(volta(lista), h('h1', q), h('ul.sc-lista.ag-frases', frases.map(x => h('li', x))), ids.length > 0 && contatos(ids), botoes(botao(D.outra, lista, true), botao(D.volta, fim))); }; lista();
  }

  // ---------- the three questions that choose the path ----------
  const perguntaQuem = () => { r.quem = null; aqui = null; tela((entrada || sair) && volta(entrada ? entrar : sair), h('h1', C.quem.titulo), h('p', C.quem.frase), h('p.sc-verdade', C.fixo[0]), opcoes(C.quem, ['eu', 'ajudo'], k => { r.quem = k; perguntaOque(); }), h('p.op-nota', C.fixo[1]), h('details.op-detalhe', h('summary', C.primeiro.titulo), paraQuemAjuda()), comeco?.()); };
  const perguntaOque = () => { const t = C.oque[r.quem]; aqui = perguntaOque; tela((!quem || entrada || sair) && volta(!quem ? perguntaQuem : entrada ? entrar : sair), h('h1', t.titulo), t.frase && h('p', t.frase), quem && h('p.sc-verdade', C.fixo[0]), opcoes(t, OQUE, k => { r.oque = k; perguntaAutor(); }), quem && h('p.op-nota', C.fixo[1]), r.quem === 'ajudo' && h('section', h('h2', C.primeiro.titulo), paraQuemAjuda()), quem && comeco?.()); };
  const perguntaAutor = () => { const t = C.autor[r.quem]; aqui = perguntaAutor; tela(volta(perguntaOque), h('h1', t.titulo), h('p', t.frase), opcoes(t, AUTOR, k => { r.autor = k; r.contou = false; passos = passosDe(r); passo = 0; andar(); })); };

  const seguir = () => { passo++; pergunta = 0; andar(); }, recuar = () => { if (!passo) return perguntaAutor(); passo--; pergunta = passos[passo] === 'perguntas' ? PERGUNTAS.length - 1 : 0; andar(); };
  const dizer = texto => h('div.sc-dizer', h('b', C.frase), h('p', texto), botoes(copia(texto, C.copiar, C.copiado), compartilhar(texto, C.compartilhar)));
  const papel = (titulo, folhas) => h('div.ag-papel', h('b', titulo), folhas);
  const relato = (qual, desenha) => { const caixa = h('div.ag-relato'); return vivo(caixa, () => { const O = daOutra('caminho', C.sigla, () => caixa.refazer()), { texto, papel: folhas } = emDuas([...(O ? [[O.sigla, O.relato[qual](dados(O))]] : []), [C.sigla, C.relato[qual](dados())]]); return desenha(texto, folhas); }); };
  function andar() {
    aqui = andar;
    const id = passos[passo]; if (id === 'perguntas') return perguntar();
    const t = C.passos[r.quem][id], fim = id.startsWith('fim'), ids = contatosDe(id, r.quem);
    const contou = sim => () => { r.contou = sim; if (id !== 'adultoFim') { passos = passosDe(r); } seguir(); };
    tela(volta(recuar), h('p.op-suave', C.conta(passo + 1, passos.length)), h('h1', t.titulo), t.regra && h('p.ag-regra', t.regra),
      t.lista && [h('h2.ag-olho', t.listaTitulo), h('div.ag-lista', Object.entries(t.lista).map(([k, x]) => marcar(x, { checked: r.provas.includes(k), onchange: ev => { r.provas = ev.target.checked ? [...r.provas.filter(p => p !== 'nao'), k] : r.provas.filter(p => p !== k); } }).e))],
      h('ul.sc-lista.ag-frases', [...t.frases, r.oque === 'imagem' && t.imagem].filter(Boolean).map(x => h('li', x))),
      t.dizer && dizer(t.dizer), PECAS[id]?.(), ids.length > 0 && contatos(ids), t.mais && h('details.op-detalhe', h('summary', t.mais[0]), h('p', t.mais[1])),
      fim ? botoes(passos.includes('policia') && botao(C.rever, () => { passo = passos.indexOf('plataforma'); andar(); }), botao(C.inicio, () => abrirCaminho(alvo, { ...opcoesDaCasa, entrada: false, controle })))
        : t.nao ? botoes(botao(t.sim, contou(true), true), botao(t.nao, contou(false))) : botoes(botao(t.sim ?? C.seguir, seguir, !['plataforma', 'codigo'].includes(id))));
  }
  const dados = (F = C) => { const P = F.perguntas, nomes = (l, o) => new Intl.ListFormat(F.sigla).format(l.map(k => noMeio(o[k], F.sigla))), p = plataforma(r.onde); return { quem: r.quem, imagem: r.oque === 'imagem', onde: p ? nomeDe(p, F === C ? SIGLA : F.sigla) : ponto(r.outroLugar), usuario: ponto(r.usuario), quando: ponto(r.quando), pediu: r.pediu.length ? nomes(r.pediu, P.pediu.opcoes) : '', pagou: r.pagou.length ? nomes(r.pagou, P.pagou.opcoes) : '', valor: r.pagou.includes('dinheiro') ? ponto(r.valor) : '', provas: Object.keys(P.provas.opcoes).filter(k => k !== 'intima' && r.provas.includes(k)).map(k => noMeio(P.provas.opcoes[k], F.sigla)).join('; '), intima: r.provas.includes('intima'), ondeIntima: ponto(r.ondeIntima), hoje: F === C ? data(new Date()) : new Date().toLocaleDateString(`${F.sigla}-u-nu-latn`, { dateStyle: 'long' }) }; };
  const PECAS = {
    plataforma() {
      const R = C.relato, p = plataforma(r.onde), pg = p && paginaDe(p.id, 'menor'), caminho = C.aplicativo[p?.caminho] ?? R.semPagina;
      return relato('plataforma', (texto, folhas) => [papel(R.caixa.plataforma, folhas), h('p.ag-onde', caminho), botoes(pg ? abrirCom(texto, pg.link, R.copiarAbrir(nomeDe(p, SIGLA))) : copia(texto, R.copiarSo, C.copiado), onde() === 'br' && p?.guia && h('a.op-botao', { href: p.guia, ...fora }, R.guia)), pg && h('p.op-nota', pg.conferido ? R.oficial(doDia(pg.conferido)) : R.naoLida)]);
    },
    codigo: () => [h('div.ag-saber', h('b', C.saber), h('ul.sc-lista', C.codigo.limites.map(x => h('li', x)), h('li', C.codigo.lista(lista(PARTICIPAM.nomes), doDia(PARTICIPAM.conferido))))), botoes(h('a.op-botao.cheio', { href: TAKE_IT_DOWN[SIGLA] ?? TAKE_IT_DOWN.en, ...fora }, TAKE_IT_DOWN[SIGLA] ? C.codigo.abrir : `${C.codigo.abrir} (${tr('em inglês')})`))],
    policia: () => relato('policia', (texto, folhas) => [papel(C.relato.caixa.policia, folhas), botoes(copia(texto, C.relato.copiarSo, C.copiado), compartilhar(texto, C.compartilhar))])
  };

  function perguntar() {
    aqui = perguntar;
    const P = C.perguntas, id = PERGUNTAS[pergunta], q = P[id], outra = () => { if (++pergunta >= PERGUNTAS.length) return seguir(); perguntar(); }, antes = () => { if (!pergunta) return recuar(); pergunta--; perguntar(); };
    const texto = (chave, rotulo, dica, extra) => campo(rotulo, h('input', { type: 'text', value: r[chave], maxlength: 200, autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', oninput: ev => { r[chave] = ev.target.value; }, onkeydown: ev => { if (ev.key === 'Enter') { ev.preventDefault(); outra(); } }, ...extra }), dica);
    const caixas = chave => { const itens = Object.entries(q.opcoes).map(([k, n]) => { const m = marcar(n, { checked: r[chave].includes(k), onchange: ev => { r[chave] = ev.target.checked ? [...(k === 'nao' ? [] : r[chave].filter(x => x !== 'nao')), k] : r[chave].filter(x => x !== k); itens.forEach(i => { i.m.c.checked = r[chave].includes(i.k); }); valor.hidden = !r.pagou.includes('dinheiro'); intima.hidden = !r.provas.includes('intima'); } }); return { k, m }; }); return h('fieldset.ag-lista', h('legend.so-leitor', q[r.quem]), itens.map(i => i.m.e)); };
    const valor = h('div', { hidden: !r.pagou.includes('dinheiro') }, texto('valor', P.pagou.valor)), intima = h('div', { hidden: !r.provas.includes('intima') }, texto('ondeIntima', P.provas.ondeIntima, P.provas.ondeDica)), outro = h('div', { hidden: r.onde !== 'outra' }, texto('outroLugar', P.outro));
    const corpo = {
      onde: () => [h('div.op-escolhas.ag-lugares', [...PLATAFORMAS.filter(p => !p.soConta).map(p => [p.id, nomeDe(p, SIGLA)]), ['outra', P.onde.outra]].map(([k, n]) => h('button', { type: 'button', 'aria-pressed': String(r.onde === k), onclick: ev => { r.onde = k; if (k !== 'outra') return outra(); outro.hidden = false; ev.target.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === ev.target))); outro.querySelector('input').focus(); } }, n))), outro],
      usuario: () => texto('usuario', q[r.quem], q.dica), quando: () => texto('quando', q[r.quem], q.dica),
      pediu: () => [h('p', q.dica), caixas('pediu')], pagou: () => [h('p', q.dica), caixas('pagou'), valor], provas: () => [h('p', q.dica), caixas('provas'), intima]
    }[id]();
    const escrita = ['usuario', 'quando'].includes(id);
    tela(volta(antes), h('p.op-suave', `${C.conta(passo + 1, passos.length)}. ${P.conta(pergunta + 1)}`), h('h1', escrita ? P.titulo : q[r.quem]), corpo, escrita && h('p.op-nota', P.semImagem),
      botoes(botao(C.seguir, outra, true), botao(P.pular, () => { if (id === 'onde') { r.onde = ''; r.outroLugar = ''; } else r[id] = Array.isArray(r[id]) ? [] : ''; if (id === 'pagou') r.valor = ''; if (id === 'provas') r.ondeIntima = ''; outra(); })));
  }
  (entrada ? entrar : primeira)();
  // Whoever starts the path again stays on the same control, so the phone's back button does not fall into the old path
  return Object.assign(controle, { recuar: () => !!atras && atras !== sair && (atras(), true) });
}
