// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Conversation with the AI, by voice and text; only exists on the site when it has an address (atendente/endereco.js).
// Nothing is stored: what is said lives in the memory of this page, and leaving erases it.
import { h, botao, botoes, mostrar, campo } from '../porta/tela.js'; import { isolar } from '../modulos/telefone.js';
import { T } from '../porta/textos.pt.js';
import { contatos, discar, escolherPais, semPais, semCerteza, numeros, fraseViva, avisoAmbulancia } from '../porta/cartoes.js';
import { SIGLA } from '../idiomas/tr.js';
import { onde } from '../modulos/onde.js';
import { juntar } from '../modulos/indice.js';
import { hexagono } from '../design/pecas/hex.js';
import { estaAberta, criarConversa } from '../atendente/conversa.js';
import { criarVoz, ondeOuve } from '../atendente/voz.js';
import { SEMPRE, riscosDe, riscoDo, contatosDo, tituloDo, esperaResposta, calaVoz, seguraVoz, cartaoDe, semIA, emVoz, paraVoz, acabou, recomeca } from './regras.js';
import { dupla, doisBotoes } from '../porta/duplo.js';
import { abrirCaminho, paraQuemAjuda } from '../porta/caminho.js';
import C from '../porta/caminho.pt.js';
import { naLingua } from '../porta/toque.js';
import S from './textos.pt.js';

const alvo = document.getElementById('tela'), FORA = 'https://www.google.com/', LENTA = 8000;
let conversa = null, voz = null, ouveAqui = false, v = null, crianca = false; // v: the pieces of the open screen. crianca: there was a child's case, and the AI does not come back until the page closes

/** A big number for what you call right away; a full card for the rest. All must come from the checked list. */
const ligar = ids => { const grandes = ids.filter(i => T.inicio.ligar[i]), resto = ids.filter(i => !T.inicio.ligar[i]); return [grandes.length > 0 && discar(Object.fromEntries(grandes.map(i => [i, T.inicio.ligar[i]]))), resto.length > 0 && contatos(resto)]; };
const pais = () => [semPais(), escolherPais()];
const abre = (titulo, frase) => h('div.op-abre', h('h1', titulo), frase && h('p', frase));

function apagar() { clearTimeout(v?.lenta); voz?.parar(); conversa?.esquecer(); voz = conversa = v = null; document.body.classList.remove('co-cheia', 'co-adeus', 'co-discreta'); alvo.replaceChildren(); }
function sair() { document.body.hidden = true; apagar(); location.replace(FORA); }
document.getElementById('sair').addEventListener('click', sair); document.getElementById('sair').dataset.pronto = ''; document.getElementById('sair').title = T.sairDica;
let shifts = 0, relogio; addEventListener('keydown', ev => { if (ev.repeat) return; if (ev.key === 'Escape' && v) return calar(); if (ev.key !== 'Shift') { shifts = 0; return; } clearTimeout(relogio); if (++shifts >= 3) return sair(); relogio = setTimeout(() => { shifts = 0; }, 1200); });
addEventListener('pagehide', apagar); addEventListener('pageshow', ev => { if (ev.persisted) location.reload(); });

const irPorta = () => h('a.op-botao', { href: '../porta/' }, S.delegacia);
function fechada() { mostrar(alvo, [h('section.op-bloco.chama', abre(S.falhas.fechada, S.rede), ligar(SEMPRE), pais(), botoes(irPorta()))]); }
function perigo(volta) { mostrar(alvo, [h('section.op-bloco.chama', abre(S.ligue, S.ligueFrase), ligar(SEMPRE), pais(), botoes(botao(S.voltar, volta)))]); }
/** Nobody under 18 talks to the AI: they follow a guided path of fixed sentences to the end. */
function menor(volta = aceite, quem = 'eu') { abrirCaminho(alvo, { quem, sair: volta, comeco: () => naLingua(quem && h('p.op-nota', S.menorFrase), C.sigla !== SIGLA && h('ul.sc-lista', T.risco.crianca.map(x => h('li', x)))) }); }
const GUARDA = 'https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data';
const prazos = x => h('details.op-detalhe', h('summary', x.ver), x.prazos.map(p => h('p', p)), h('p', h('a.sc-link', { href: GUARDA, target: '_blank', rel: 'noopener noreferrer', hreflang: 'en' }, x.pagina)));
function aceite() {
  const A = S.aceite;
  mostrar(alvo, [h('section.op-bloco.co-aceite', h('h1', A.titulo), h('ul.sc-lista', A.itens.map(x => h('li', x.frase ?? x, x.frase && prazos(x)))),
    h('p.co-idade', A.idade, ' ', h('button.sc-link', { type: 'button', onclick: () => menor() }, A.menor)), !ouveAqui && h('p.op-aviso', A.semVoz), h('p.op-nota', A.aceita),
      // After the text, and not in the bar: whoever taps Talk has already gone past what they are accepting. The danger must always be in view.
      h('div.co-botoes.co-aceitar', ouveAqui && botao(S.falar, () => abrir('voz'), true), botao(S.escrever, () => abrir('texto'), !ouveAqui))),
    h('section.co-barra', { 'aria-label': S.controles }, h('div.co-botoes', h('button.op-botao.co-perigo', { type: 'button', onclick: () => perigo(aceite) }, S.perigo)))]);
}
function saiu() { apagar(); mostrar(alvo, [h('section.op-bloco', abre(S.saiu.titulo, S.saiu.frase), botoes(irPorta(), !crianca && botao(S.recomecar, comecar)), h('h2.co-olho', S.urgente), ligar(SEMPRE), pais())]); }

function luz(estado) { const e = h('div.co-luz', { 'aria-hidden': 'true', 'data-estado': estado }); e.innerHTML = `<svg viewBox="-100 -100 200 200">${[92, 74, 56].map(r => `<path d="${hexagono(0, 0, r)}"/>`).join('')}</svg><i></i>`; return e; }

const comPais = (u, o = {}) => fetch(u, o.body ? { ...o, body: JSON.stringify({ ...JSON.parse(o.body), pais: onde() }) } : o);
const falando = () => v?.modo === 'voz' && !v.mudo;

function abrir(modo) {
  conversa = criarConversa({ lingua: SIGLA, pais: onde(), buscar: comPais, aoTexto, aoMostrar, aoAcabar, aoFalhar }); conversa.lembrar(S.oi);
  v = { modo, mudo: false, riscos: [], pedidos: [], menor: false, discreta: false, duplo: false, falta: null, guardado: null, sabe: false, cala: false, segura: false, fim: false, lenta: null, falas: [], ia: '', pessoa: '' };
  const caixa = h('textarea', { rows: 1, maxlength: 1500, autocomplete: 'off', onkeydown: ev => { if (ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); enviar(); } } });
  Object.assign(v, { caixa, luz: luz(''), estado: h('p.co-estado'), aviso: h('p.co-aviso', { role: 'status' }), urgente: h('section.op-bloco.chama.co-urgente', { tabindex: '-1', hidden: true }), alerta: h('p.so-leitor', { role: 'alert' }),
    ditaPessoa: h('p.co-pessoa', { hidden: true }), ditaIA: h('p.co-ia'), falha: h('section.op-bloco.co-falha', { hidden: true }), cartao: h('section.op-bloco.co-cartao', { hidden: true }), antes: h('details.op-detalhe.co-antes', { hidden: true }, h('summary', S.antes), h('ol')),
    escrita: h('form.co-escrita', { onsubmit: ev => { ev.preventDefault(); enviar(); } }, campo(S.caixa, caixa), h('button.op-botao.cheio', { type: 'submit' }, S.enviar)),
    bCalar: botao('', calar), bMudo: botao(S.mudo, mudo), bEscrever: botao(S.escrever, () => escrever()), bFalar: botao(S.falar, () => ligarVoz()), bDeNovo: botao(S.recomecar, () => { apagar(); aceite(); }) });
  const barra = h('section.co-barra', { 'aria-label': S.controles }, v.escrita, h('div.co-botoes', v.bCalar, v.bMudo, v.bEscrever, v.bFalar, v.bDeNovo), h('div.co-botoes', h('button.op-botao.co-perigo', { type: 'button', onclick: chamarPerigo }, S.perigo), botao(S.apagar, saiu)));
  mostrar(alvo, [h('h1.so-leitor', S.convite.botao), h('p.co-faixa', S.faixa), v.alerta, v.aviso, v.urgente, h('div.co-centro', v.luz, v.estado), h('div.co-legenda', v.ditaPessoa, v.ditaIA), v.falha, v.cartao, v.antes, h('div.co-pais', pais()), barra]);
  v.ia = v.ditaIA.textContent = S.oi; estado('escrita'); if (modo === 'voz') ligarVoz(true); else escrever();
}

function estado(e) {
  if (!v) return; const nome = v.fim && !['falando', 'respondendo'].includes(e) ? 'fim' : v.mudo && e === 'parada' ? 'mudo' : e === 'parada' ? 'escrita' : e;
  v.agora = nome; v.luz.dataset.estado = nome; v.estado.textContent = S.estados[nome]; arrumar();
}
function arrumar() {
  const voz = v.modo === 'voz', ocupada = ['pensando', 'falando', 'respondendo'].includes(v.agora);
  v.escrita.hidden = voz || v.fim; v.bMudo.hidden = v.bEscrever.hidden = !voz || v.fim; v.bFalar.hidden = voz || v.fim || !ouveAqui; v.bCalar.hidden = v.fim && !ocupada; v.bDeNovo.hidden = v.fim !== 'limite';
  v.bCalar.textContent = voz ? S.calar : S.parar; v.bCalar.setAttribute('aria-disabled', !ocupada); v.bMudo.textContent = v.mudo ? S.ouvir : S.mudo;
  const quieto = falando() && voz?.podeFalar ? 'off' : 'polite'; v.ditaIA.setAttribute('aria-live', quieto); v.estado.setAttribute('aria-live', quieto);
}
const avisar = texto => { if (v) { const d = v.discreta && S.discreta; v.aviso.textContent = (texto === S.crianca ? [d, texto] : [texto, d]).filter(Boolean).join(' '); } };
/** The abuser may be nearby: no light, no photo, smaller letters, and Quick exit recalled in every message. It stays that way until leaving. */
function ficarDiscreta() { if (v.discreta && v.modo !== 'voz') return; v.discreta = true; document.body.classList.add('co-discreta'); const falava = v.modo === 'voz'; if (falava) { escrever(false); estado('pensando'); } avisar(falava && S.vozDesligada); }

async function ligarVoz(primeira = false) {
  v.modo = 'voz'; v.mudo = false; avisar(''); const eu = v;
  // The permission comes from tapping Talk, after the notice that the voice may go through the browser's company
  voz ??= criarVoz({ lingua: SIGLA, licenca: true, aoEstado: e => { if (v !== eu) return; if (e === 'parada' && v.fim) voz.parar(); if (v.modo === 'voz') estado(e === 'ouvindo' && conversa.ocupada ? 'pensando' : e); }, aoParcial: t => { if (v === eu) legendaPessoa(t); }, aoOuvir: t => { if (v === eu) dizer(t); }, aoInterromper: () => { if (v === eu) interromper(); }, aoFalhar: c => { if (v === eu) vozFalhou(c); } });
  arrumar(); await voz.comecar(); if (v !== eu || !falando()) return;
  if (primeira && voz.estado === 'ouvindo') { voz.chegou(`${S.oi} `); voz.acabou(); }
}
function vozFalhou(codigo) { if (codigo === 'silencio') { v.mudo = true; estado('parada'); } else escrever(false); avisar(S.voz[codigo] ?? S.voz.rede); }
function escrever(foco = true) { v.modo = 'texto'; v.guardado = null; voz?.parar(); estado(conversa.ocupada ? 'respondendo' : 'escrita'); avisar(''); if (foco) v.caixa.focus({ preventScroll: true }); }
function mudo() { if (v.mudo) return ligarVoz(); v.mudo = true; v.guardado = null; voz.parar(); estado('parada'); }
function calar() { if (!v || !['pensando', 'falando', 'respondendo'].includes(v.agora)) return; if (falando() && !v.fim) { voz.calar(); if (conversa.ocupada) { interromper(); estado(voz.estado); } } else { voz?.parar(); interromper(); estado('escrita'); } }
function interromper() { if (v.falhando) return; clearTimeout(v.lenta); v.guardado = null; conversa.parar(); if (conversa.encerrada || v.deCrianca) encerrar(v.deCrianca ? 'crianca' : conversa.encerrada, v.menor); }

const enviar = () => { const t = v.caixa.value.trim(); if (conversa.ocupada) interromper(); if (v.fim) return; if (!t) { avisar(S.vazio); return v.caixa.focus(); } v.caixa.value = ''; avisar(''); dizer(t); };
const legendaPessoa = t => { v.ditaPessoa.hidden = !t; v.ditaPessoa.replaceChildren(h('b', S.voce), isolar(` ${t}`)); };
function arquivar() {
  if (v.pessoa) v.falas.push([S.voce, v.pessoa]); if (v.ia) v.falas.push([S.ia, v.ia]);
  v.antes.hidden = !v.falas.length; v.antes.lastChild.replaceChildren(...v.falas.map(([de, t]) => h('li', h('b', de), ` ${t}`)));
}
async function dizer(texto) {
  if (v.fim) return; arquivar(); const { riscos, duplo } = riscosDe(texto), eu = v; v.pessoa = texto; v.ia = ''; legendaPessoa(texto); v.ditaIA.textContent = ''; v.falha.hidden = true;
  v.urgente.classList.add('co-curta');
  // Danger read here puts the contacts on the screen at once, before the message leaves
  // Whoever answers the question by speaking, in their own words, was heard too: from then on the reading by the AI counts
  v.duplo = duplo; v.falta = riscos.length ? (duplo ? SEMPRE : contatosDo(riscos)) : null; if (riscos.length) urgente(riscos, [], duplo); if (calaVoz({ riscos })) ficarDiscreta(); v.guardado = null; v.sabe = v.cala = false; v.segura = seguraVoz(riscos);
  // A child's case never goes to the AI: the conversation ends here, with the contacts and the path of fixed sentences.
  if (riscos.includes('crianca')) { v.falta = null; if (falando() && !calaVoz({ riscos }) && !seguraVoz(riscos)) { const ids = contatosDo(riscos); voz.chegou(` ${S.crianca} ${semCerteza() ? semCerteza() : emVoz(S, [], juntar(onde(), ids)) + semNumero(ids)}`); } return encerrar('crianca', false); }
  estado('pensando'); v.lenta = setTimeout(() => { if (v !== eu || v.ia) return; rede(S.demora); if (falando() && !v.segura) voz.chegou(`${S.demora} `); }, LENTA);
  await conversa.dizer(texto);
}
function aoTexto(t) {
  if (!v.ia) { clearTimeout(v.lenta); v.falha.hidden = true; } v.ia += t; v.ditaIA.textContent = isolar(v.ia.trim());
  if (!falando()) return estado('respondendo'); if (v.sabe) soltar(t); else if (!v.cala) v.guardado = (v.guardado ?? '') + t;
}
// The screen shows the sentence at once; the voice waits for the page to know how the answer ended. In danger, the sentence of the AI is not spoken, nor anything after it
const soltarGuardado = () => { const g = v.guardado; v.guardado = null; v.sabe = true; if (g && falando()) soltar(g); };
const soltar = t => { if (!voz.podeFalar) avisar(S.semFala); voz.chegou(t); };
/** Whoever only listens also needs to know that we do not have this country's ambulance */
const semNumero = ids => { const f = avisoAmbulancia(ids); return f ? `${f} ` : ''; };
function aoMostrar(tela) {
  const risco = riscoDo(tela.perigo), c = cartaoDe(tela); if (tela.perigo === 'crianca') { v.deCrianca = true; if (tela.quem !== 'outra') v.menor = true; } const espera = esperaResposta(v.duplo, tela.perigo); if (risco && !espera) urgente([risco], tela.contato);
  if (calaVoz(tela)) ficarDiscreta(); if (risco || calaVoz(tela)) { v.cala = true; v.guardado = null; } else soltarGuardado();
  const ids = c?.ids.filter(i => !v.pedidos.includes(i)); if (c?.passos.length || ids?.length) cartao({ ...c, ids });
  if (falando()) { if (risco || c?.ids.length) v.falta = null; const quais = espera ? SEMPRE : risco ? [...new Set([...contatosDo([risco]), ...v.pedidos])] : c?.ids ?? [], lidos = juntar(onde(), quais), acoes = c?.passos.length === 1 && !risco ? [numeros(c.passos[0].acao)] : []; voz.chegou(` ${espera ? `${dupla().voz} ` : ''}${risco && semCerteza() ? semCerteza() : emVoz(S, acoes, lidos) + semNumero(quais)}`); }
}
function aoAcabar({ motivo }) {
  clearTimeout(v.lenta); if (motivo === 'crianca' || v.deCrianca || v.cala) v.guardado = null; else soltarGuardado();
  if (motivo !== 'vez' || v.deCrianca) return encerrar(v.deCrianca ? 'crianca' : motivo, v.menor); // the adult who asks for help for a child also goes on with people
  // Danger that only the device read is also said out loud, for those who cannot see the screen.
  if (falando() && v.falta) voz.chegou(` ${v.duplo ? `${dupla().voz} ` : ''}${semCerteza() ? semCerteza() : emVoz(S, [], juntar(onde(), v.falta)) + semNumero(v.falta)}`); v.falta = null;
  if (falando()) voz.acabou(); else estado(v.modo === 'voz' ? 'parada' : 'escrita');
}
function aoFalhar({ codigo, texto, apagar: tira }) {
  clearTimeout(v.lenta); v.guardado = null; if (tira) { v.ia = v.ditaIA.textContent = ''; } const frase = S.falhas[codigo] ?? S.falhas.outra, c = v.cartao.hidden && semIA(texto); if (c) cartao(c);
  if (acabou(codigo)) v.fim = recomeca(codigo) ? 'limite' : 'fechada';
  rede(frase, !acabou(codigo) && codigo !== 'longa' && (() => { v.pessoa = v.ia = ''; v.caixa.value = ''; dizer(texto); }));
  if (falando()) { if (tira) { v.falhando = true; voz.calar(); v.falhando = false; } const quais = v.pedidos.length ? v.pedidos : SEMPRE; voz.chegou(` ${frase} ${S.rede} ${paraVoz(juntar(onde(), quais)).map(x => emVoz(S, [], [x]).replace(S.cartao.leia, '').trim()).join(' ')} ${semNumero(quais)}`); voz.acabou({ continua: !v.fim }); }
  else { if (v.modo === 'texto' && !v.caixa.value) v.caixa.value = texto; estado(v.modo === 'voz' ? 'parada' : 'escrita'); }
}

/** The safety net: a sentence and the phone numbers. It appears when the answer fails or is slow. */
function rede(frase, tentar) { v.falha.replaceChildren(h('p.sc-verdade', { role: 'alert' }, frase), !v.urgente.hidden ? '' : h('div.co-rede', h('p', S.rede), ligar(SEMPRE)), tentar ? botoes(botao(S.tentar, tentar)) : ''); v.falha.hidden = false; v.falha.scrollIntoView({ block: 'nearest' }); }
/** The danger contacts stay at the top until the person leaves. They only grow: they never disappear in the middle of the conversation.
 * The sentences said to a child (`v.menor`) only go in when it is the child who is talking; a mother asking for help for her child does not get them. */
function urgente(riscos, mais = [], duplo = false) {
  const titulo = duplo ? 'duplo' : tituloDo(riscos)?.id; v.duplo = duplo;
  const antes = v.pedidos.length, novos = [...new Set([...v.riscos, ...riscos])], ids = [...new Set([...(duplo ? SEMPRE : contatosDo(riscos)), ...v.pedidos, ...mais.filter(i => T.inicio.ligar[i]), ...(duplo ? contatosDo(riscos.filter(r => !['perigo', 'crise'].includes(r))) : riscos.length ? [] : SEMPRE)])], igual = novos.length === v.riscos.length && ids.length === antes && !v.urgente.hidden && v.urgente.dataset.menor === String(v.menor) && (!riscos.length || v.urgente.dataset.risco === titulo); v.riscos = novos; if (riscos.length) v.urgente.classList.remove('co-curta'); if (igual) return;
  v.pedidos = ids; v.urgente.dataset.menor = v.menor; const r = tituloDo(riscos.length ? riscos : v.riscos); v.urgente.dataset.risco = titulo ?? ''; const d = duplo && dupla();
  v.urgente.replaceChildren(...[...(d ? [h('h2', d.titulo), h('p', d.frase), doisBotoes(responder)] : [fraseViva(h('h2'), () => r?.titulo ?? S.ligue), fraseViva(h('p'), () => r?.texto ?? S.ligueFrase)]), semPais(true), ligar(ids), v.menor && h('ul.sc-lista', T.risco.crianca.map(x => h('li', x)))].flat().filter(Boolean));
  v.urgente.hidden = false; v.falha.hidden = true; document.body.classList.add('co-cheia'); v.alerta.textContent = v.urgente.querySelector('h2').textContent; scrollTo({ top: 0 });
}
function responder(k) { v.duplo = false; if (v.fim) return urgente([k]); if (conversa.ocupada) interromper(); if (!v.fim) dizer(dupla()[k]); v.urgente.focus({ preventScroll: true }); }
function chamarPerigo() { v.urgente.classList.remove('co-curta'); v.mudo = v.modo === 'voz'; voz?.parar(); interromper(); if (!v.riscos.length) urgente([]); estado(v.modo === 'voz' ? 'parada' : 'escrita'); v.urgente.focus({ preventScroll: true }); scrollTo({ top: 0 }); }
function cartao({ nome, passos, ids }) {
  const C = S.cartao, passo = p => [fraseViva(h('p.co-acao'), () => p.acao), p.porque && h('p.op-suave', p.porque)];
  v.cartao.replaceChildren(...[passos.length > 0 && h('h2', passos.length > 1 ? C.passos : C.passo), nome && h('p.op-etiqueta', nome), passos.length > 1 ? h('ol.sc-lista', passos.map(p => h('li', passo(p)))) : passos.map(passo), ids.length > 0 && [h('h3', C.contatos), contatos(ids)]].flat(3).filter(Boolean));
  v.cartao.hidden = false; document.body.classList.add('co-cheia');
}
function encerrar(motivo, eu = true) {
  if (v.fim === 'crianca') return; v.fim = motivo; if (motivo === 'crianca') { crianca = true; v.menor = eu; conversa.esquecer(); if (eu || !v.riscos.includes('crianca')) urgente(['crianca']); avisar(S.crianca); v.cartao.hidden = v.ditaPessoa.hidden = true; v.urgente.before(v.ditaIA, v.aviso, botoes(botao(C.abrir, () => { apagar(); menor(saiu, eu ? 'eu' : null); }, true, { lang: C.sigla }))); if (!eu) v.urgente.after(h('section.op-bloco', h('h2', { lang: C.sigla }, C.primeiro.titulo), paraQuemAjuda())); document.body.classList.add('co-adeus'); scrollTo({ top: 0 }); } else rede(S.falhas.limite);
  if (falando() && voz.estado !== 'ouvindo') voz.acabou({ continua: false }); else { voz?.parar(); estado('fim'); }
}

async function comecar() {
  mostrar(alvo, [h('section.op-bloco', h('h1.co-abrindo', S.abrindo), ligar(SEMPRE), pais())]);
  const [aberta, ouve] = await Promise.all([estaAberta(), ondeOuve(SIGLA)]); ouveAqui = ouve !== 'nao'; if (!document.body.hidden) (aberta ? aceite : fechada)();
}
comecar();
