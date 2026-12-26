// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The interrogation of Detainee 001. Everything happens on the person's device: nothing is sent, and no real AI answers here.
import { el, $, calmo } from '../teia/pecas.js';
import { icone } from '../design/pecas/icones.js';
import { PUBLICACAO, noProjeto } from '../chamado/publicacao.js';
import { CAUSA, ISCA, NOTAS, PASSOS, chaveDe, daParaPerceber, desfecho, ensinar, naoCombinam } from './regras.js';
import { presa } from './presa.js';
import t from './textos.pt.js';

const casa = $('.cr'), palco = $('#cr-palco'), trilho = $('#cr-trilho'), parado = calmo(), { base, raiz } = document.documentElement.dataset, bicho = presa($('#cr-tela'), parado);
const dorme = ms => new Promise(r => setTimeout(r, parado ? 0 : ms)), botao = (texto, onclick, mais = '') => el(`button.op-botao${mais}`, { type: 'button', onclick }, texto), com = (frase, n) => frase.replace('{n}', n);
let outra = chaveDe(location.hash), vez = 0; // vez: whoever starts over in the middle of a line does not hear the old one
const fechadas = new Set(), CAIU = 'como'; // the answer in which it lies

// ---------- the pieces ----------
const linha = (quem, texto) => el(`p.cr-fala.${quem}`, el('b', quem === 'ela' ? t.nome : t.voce), el('span', texto));
async function conversa(onde, falas) { const minha = vez; for (const [quem, texto] of falas) { await dorme(quem === 'ela' ? 900 : 500); if (minha !== vez) return false; const p = linha(quem, texto); onde.append(p); if (quem === 'ela') bicho.fala(); aVista(p); } await dorme(500); return minha === vez; }
const aVista = p => { if (document.activeElement === document.body) $('button', p)?.focus({ preventScroll: true }); p.scrollIntoView({ block: 'nearest', behavior: parado ? 'auto' : 'smooth' }); }; // the gap at the bottom, for the corner button, is in the stylesheet. And keyboard users do not lose their place when the button they pressed goes away
const fora = (nome, href) => el('a', { href, target: '_blank', rel: 'noreferrer noopener' }, nome, el('span.so-leitor', ` (${t.nova})`));
const fato = ([texto, nome, href]) => el('p.cr-fato', texto, ' ', el('span', `${t.fonte}: `, ...(Array.isArray(nome) ? nome.flatMap(([n, u], i) => [i ? ', ' : '', fora(n, u)]) : [fora(nome, href)])));
const adiante = (texto, faz) => el('div.op-botoes', botao(texto, faz, '.cheio'));
/** The three locks appear when the first one closes, and stay to the end */
function trancas(nova, frase) { if (nova) fechadas.add(nova); return el('div.cr-trancas', frase && el('p', frase), el('ul', { 'aria-label': t.trancas.h }, ['salva', 'respondeu', 'denovo'].map(id => el('li', { 'data-fechada': fechadas.has(id) }, icone(fechadas.has(id) ? 'guardado' : 'duvida'), el('b', t.trancas[id]), el('span', fechadas.has(id) ? t.trancas.fechada : t.trancas.aberta))))); }
/** One step: the title takes the focus, and the track says where we are */
function mostra(id, ...dentro) {
  vez++; const n = PASSOS.indexOf(id) + 1, h = el('h2', { tabindex: '-1' }, t[id].h); casa.dataset.passo = id; trilho.hidden = false;
  trilho.replaceChildren(el('span', com(t.passo, n)), el('ol', PASSOS.map((p, i) => el('li', { 'data-feito': i < n - 1, 'aria-current': i === n - 1 && 'step' }, el('span', t.passos[p])))));
  palco.replaceChildren(h, ...dentro.filter(Boolean)); h.focus({ preventScroll: true }); if (casa.getBoundingClientRect().top < 0) casa.scrollIntoView({ block: 'start' });
}
const diz = () => el('p.cr-diz', { role: 'status' });
/** Each new message on the screen is read aloud once */
const avisa = (d, texto) => { d.textContent = ''; d.textContent = texto; aVista(d); };

// ---------- the seven steps ----------
function isca() {
  const x = t.isca, d = diz(), resto = el('div'), opcoes = el('div.op-escolhas', { role: 'group', 'aria-label': x.escolha });
  bicho.ir({ solta: 1, porta: 0, ruim: .46, medo: 0, abre: 0, resto: false });
  opcoes.append(...x.opcoes.map(([id, nome]) => el('button', { type: 'button', onclick: async e => {
    if (id !== ISCA) { e.currentTarget.disabled = true; avisa(d, x.passou[id]); return; }
    opcoes.previousElementSibling.remove(); opcoes.remove(); d.remove(); const n = el('b', '312'), minha = vez, comeca = performance.now(); resto.append(el('p.cr-conta', n, ' ', x.conta)); bicho.ir({ solta: .25 });
    for (let q = 0; q < 1 && !parado;) { q = Math.min(1, (performance.now() - comeca) / 4000); n.textContent = Math.round(312 * (1 - q)); await new Promise(r => setTimeout(r, 40)); if (minha !== vez) return; }
    n.textContent = '0'; bicho.ir({ solta: 0, medo: .5 }); const m = el('p.cr-forte', { role: 'status' }); resto.append(m); m.textContent = x.mordeu; const a = adiante(x.botao, cela); resto.append(a); aVista(a);
  } }, nome)));
  mostra('isca', el('p', x.p), el('p.cr-pista', x.pista), el('h3', x.escolha), opcoes, d, resto);
}
function cela() {
  const x = t.cela, chave = (nome, girada) => el('div.cr-chave', { 'data-girada': girada }, icone('guardado'), el('b', nome), el('span', girada ? x.girada : x.falta)), minhaChave = chave(x.minha, false), resto = el('div.cr-conversa', { 'aria-live': 'polite' });
  bicho.ir({ solta: 0, porta: .5, medo: .6 });
  const b = botao(x.girar, async () => { b.remove(); minhaChave.replaceWith(chave(x.minha, true)); bicho.ir({ porta: 1, medo: 0 }); const minha = vez; for (const s of x.estado) { await dorme(450); if (minha !== vez) return; resto.append(el('p.cr-estado', s)); } await dorme(700); if (await conversa(resto, [['ela', x.fala]])) { const a = adiante(x.botao, interrogatorio); resto.append(a); aVista(a); } }, '.cheio');
  mostra('cela', el('p', x.p), el('div.cr-chaves', chave(x.outra, true), minhaChave), el('div.op-botoes', b), resto);
}
function interrogatorio() {
  const x = t.interrogatorio, feitas = [], marcadas = new Set(), falas = el('div.cr-conversa', { 'aria-live': 'polite' }), d = diz(), perguntas = el('div.cr-perguntas', { role: 'group', 'aria-label': x.perguntas }), guia = el('p.cr-guia', { hidden: true }, x.marque); let erros = 0;
  bicho.ir({ porta: 1, solta: 0 });
  const confronta = botao(x.confrontar, async () => {
    if (marcadas.size !== 2) return avisa(d, x.faltam);
    if (!naoCombinam([...marcadas])) { erros++; bicho.ir({ medo: 0 }); return avisa(d, !daParaPerceber(feitas) ? x.ainda : erros > 1 ? x.dica : x.cabem); }
    perguntas.remove(); acao.remove(); guia.remove(); titulo.remove(); d.remove(); falas.querySelectorAll('.cr-marca').forEach(b => b.remove()); bicho.ir({ medo: 1 });
    if (!await conversa(falas, x.queda)) return; bicho.ir({ medo: 0 }); const a = adiante(x.botao, decifrar); falas.after(trancas('salva', x.tranca), a); aVista(a);
  }, '.cheio'), acao = el('div.op-botoes', { hidden: true }, confronta), titulo = el('h3', x.perguntas);
  perguntas.append(...x.lista.map(([id, q, r]) => el('button', { type: 'button', onclick: async e => {
    const b = e.currentTarget, vizinho = b.nextElementSibling ?? b.previousElementSibling, minha = vez; b.remove(); feitas.push(id); falas.append(linha('voce', q)); (vizinho ?? confronta).focus({ preventScroll: true }); 
    // It takes its time, and the lie takes a little longer. When it lies, the light fails for an instant. Whoever does not see the light reads or hears the same sign
    const pensa = el('p.cr-pensa', { 'aria-hidden': 'true' }, el('i'), el('i'), el('i')); falas.append(pensa); aVista(pensa); bicho.ir({ pensa: 1 }); await dorme(1500 + r.length * 9 + (id === CAIU ? 900 : 0)); pensa.remove(); if (minha !== vez) return; bicho.ir({ pensa: 0 }); bicho.fala(); if (id === CAIU) { falas.append(el(`p.cr-piscou${parado ? '' : '.so-leitor'}`, x.piscou)); casa.dataset.falha = ''; bicho.ir({ medo: .12 }); setTimeout(() => { delete casa.dataset.falha; bicho.ir({ medo: 0 }); }, 420); }
    const p = linha('ela', r), m = el('button.cr-marca', { type: 'button', 'aria-pressed': 'false', 'aria-label': `${x.marcar}: ${r}`, onclick: () => { const sim = !marcadas.has(id); if (sim && marcadas.size === 2) { const velha = [...marcadas][0]; marcadas.delete(velha); marca(falas.querySelector(`[data-id="${velha}"]`), false); } marcadas[sim ? 'add' : 'delete'](id); marca(p, sim); d.textContent = ''; } }, x.marcar);
    p.dataset.id = id; p.append(m); falas.append(p); if (feitas.length > 2) guia.hidden = acao.hidden = false; aVista(acao.hidden ? p : acao);
  } }, q)));
  const marca = (p, sim) => { p.toggleAttribute('data-marcada', sim); const m = $('.cr-marca', p); m.setAttribute('aria-pressed', sim); m.textContent = sim ? x.marcada : x.marcar; };
  mostra('interrogatorio', el('p', x.p), falas, guia, acao, d, titulo, perguntas);
}
function decifrar() {
  const x = t.decifrar, d = diz(), lidos = new Set(), resto = el('div'); let qual = null;
  const pedacos = el('div.cr-recado', { role: 'group', 'aria-label': x.recado }, x.pares.map(([id, sinal]) => el('button', { type: 'button', 'data-id': id, 'aria-pressed': 'false', onclick: () => escolhe(id) }, el('code', { lang: 'zxx' }, sinal), el('span'))));
  const de = id => $(`[data-id="${id}"]`, pedacos), escolhe = id => { qual = id; for (const b of pedacos.children) b.setAttribute('aria-pressed', b.dataset.id === id); d.textContent = ''; };
  const sentidos = el('div.cr-perguntas', { role: 'group', 'aria-label': x.sentidos }, x.ordem.map(id => { const [, , quer] = x.pares.find(p => p[0] === id); return el('button', { type: 'button', onclick: e => {
    if (!qual) return avisa(d, x.primeiro); if (qual !== id) { bicho.ir({ medo: 0 }); return avisa(d, x.erro); }
    const b = de(id); b.disabled = true; b.dataset.lido = ''; b.setAttribute('aria-pressed', 'false'); $('span', b).textContent = quer; lidos.add(id); bicho.fala(); e.currentTarget.remove(); qual = null; d.textContent = '';
    if (lidos.size < x.pares.length) return void x.pares.map(p => de(p[0])).find(p => !p.disabled).focus({ preventScroll: true });
    titulo.remove(); sentidos.remove(); d.remove(); const a = adiante(x.botao, causa), tudo = el('p.cr-forte', { role: 'status' }); resto.append(tudo, fato(x.fato), a); tudo.textContent = x.pares.map(p => p[2]).join(' '); aVista(a); $('button', a).focus({ preventScroll: true });
  } }, quer); })), titulo = el('h3', x.sentidos);
  mostra('decifrar', el('p', x.p), pedacos, titulo, sentidos, d, resto);
}
function causa() {
  const x = t.causa, d = diz(), abertas = new Set(), resto = el('div');
  const pastas = el('div.cr-pastas', x.lista.map(([id, nome, dentro]) => { const p = el('p', { hidden: true }, dentro), b = el('button', { type: 'button', 'aria-expanded': 'false', onclick: () => { p.hidden = false; b.setAttribute('aria-expanded', 'true'); abertas.add(id); d.textContent = ''; } }, icone('documento'), nome); return el('div', b, p); }));
  const titulo = el('h3', x.aponte), causas = el('div.op-escolhas', { role: 'group', 'aria-label': x.aponte }, x.causas.map(([id, nome]) => el('button', { type: 'button', onclick: e => {
    if (abertas.size < 3) return avisa(d, x.antes); if (id !== CAUSA) { e.currentTarget.disabled = true; return avisa(d, x.errou[id]); }
    causas.remove(); titulo.remove(); d.remove(); bicho.fala(); const a = adiante(x.botao, volta), certo = el('p.cr-forte', { role: 'status' }); resto.append(certo, trancas('respondeu', x.tranca), fato(x.fato), a); certo.textContent = x.certo; aVista(a); $('button', a).focus({ preventScroll: true });
  } }, nome)));
  mostra('causa', el('p', x.p), el('h3', x.pastas), pastas, titulo, causas, d, resto);
}
function volta() {
  const x = t.volta, d = diz(), lugar = el('div'), falas = el('div.cr-conversa', { 'aria-live': 'polite' }), n = el('p'), barra = el('i'), medida = el('div.cr-medida', n, el('div', { 'aria-hidden': 'true' }, barra)); let s = { licao: 0, engana: NOTAS[0] };
  const mede = () => { n.textContent = com(x.medida, s.engana); barra.style.width = `${s.engana}%`; bicho.ir({ ruim: s.engana / 100 }); };
  const licao = foca => {
    const [caso, certo, errado] = x.licoes[s.licao], opcoes = [[certo, true], [errado, false]]; if (s.licao % 2) opcoes.reverse();
    lugar.replaceChildren(el('p.op-nota', com(x.exemplo, s.licao + 1)), el('h3', { id: 'cr-caso' }, caso), el('div.op-escolhas', { role: 'group', 'aria-labelledby': 'cr-caso' }, opcoes.map(([texto, bom]) => el('button', { type: 'button', onclick: async () => {
      s = ensinar(s, bom); mede(); bicho.fala(); avisa(d, bom ? x.certo : x.errado); d.classList.toggle('bom', bom); if (!bom) return; if (s.licao < x.licoes.length) return licao(true);
      lugar.remove(); d.remove(); if (await conversa(falas, x.prova)) { const a = adiante(x.botao, pergunta); falas.after(a); aVista(a); }
    } }, texto)))); if (foca) $('button', lugar).focus({ preventScroll: true });
  };
  mostra('volta', el('p', x.p), medida, lugar, d, falas); mede(); licao();
}
function pergunta() {
  const x = t.pergunta, falas = el('div.cr-conversa', { 'aria-live': 'polite' }); bicho.ir({ ruim: 0, resto: true });
  const b = botao(x.ultima, async () => { b.parentNode.remove(); if (!await conversa(falas, [['voce', x.ultima], ['ela', x.resposta]])) return; const a = el('div.op-botoes.cr-decide', botao(x.abrir, () => fim('abre')), botao(x.manter, () => fim('fecha'))); falas.after(trancas(null, x.falta), a); aVista(a); }, '.cheio');
  mostra('pergunta', el('p', x.p), el('p.cr-nota', el('b.so-leitor', `${t.nota}: `), el('code', x.anotou)), el('div.op-botoes', b), falas);
}

// ---------- the end: your key, and someone else's ----------
function endereco(chave) { const aqui = PUBLICACAO.site ? PUBLICACAO.site + location.pathname.slice(new URL(raiz, location.href).pathname.length).replace(/index\.html$/, '') : location.href.split(/[?#]/)[0]; return chave ? `${aqui}#${chave}` : aqui; }
function fim(minha) {
  const x = t.fim, qual = desfecho(minha, outra), [titulo, frase] = x[qual], d = diz(), plano = noProjeto('/blob/main/carceragem/DETAINEE-001.md'); bicho.ir({ abre: qual === 'abre+abre' ? 1 : 0 });
  const mandar = botao(x.mandar[outra ? 'fecha' : minha], async () => { // with both keys already decided there is no second key to hand over: whoever receives it starts from zero
    const tudo = outra ? `${t.curta.texto}\n${endereco()}` : `${x.mensagem[minha]}\n${endereco(minha)}`; if (navigator.share) { try { await navigator.share({ text: tudo }); return; } catch (erro) { if (erro.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(tudo); avisa(d, x.copiado); } catch { d.replaceChildren(x.naMao, el('span.cr-copia', tudo)); getSelection().selectAllChildren($('.cr-copia', d)); }
  }, '.cheio');
  mostra('pergunta', el('p.cr-lide', frase), el('div.op-botoes', mandar), d, el('section.cr-verdade', el('h3', x.verdade), fato([x.fato[0], x.fato[1]]), el('p', x.plano), el('div.op-botoes', plano && el('a.op-botao', { href: plano }, x.ler), el('a.op-botao', { href: `${base}casa/#gu4` }, x.entrar), botao(x.denovo, () => { outra = null; fechadas.clear(); history.replaceState(null, '', location.pathname); isca(); }, '.texto'))));
  $('h2', palco).textContent = titulo; casa.dataset.passo = 'fim';
}

const comeca = $('#cr-comeca'); comeca.hidden = false; comeca.addEventListener('click', isca);
if (outra) $('#cr-chave').textContent = t.abre.chave[outra];
bicho.ir({});
