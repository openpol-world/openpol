// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import { SIGLA, tr } from '../idiomas/tr.js';
import { isolar } from '../modulos/telefone.js'; import { h, botao, botoes, campo, escolha, marcar, aviso, mostrar, copiar, baixar, perguntar, emBlocos, umPorVez, atalhos } from './tela.js';
import { T, FATOS, data, dataHora } from './textos.pt.js';
import { SITUACOES, RISCOS, QUEM, PROVAS, DESTINOS, situacao, sugerir } from './situacoes.pt.js';
import { lerRiscos, dupla, doisBotoes } from './duplo.js'; import { jeito } from './figura.js';
import { escudo } from '../design/pecas/escudo.js';
import { porDia } from '../design/pecas/historia.js';
import { duvida } from '../modulos/onde.js'; import { pelaRede } from '../modulos/pela-rede.js';
import { NEOCOP } from './neocop.js';
import { acertarPais, contatos, discar, doPasso, porAssunto, socorroReal, escolherPais, semPais, oQueFalta, numeros, abreVivo, fraseViva } from './cartoes.js';
import { paraDenunciar } from './canais.js';
import { icone } from '../design/pecas/icones.js';
import { PALAVRAS } from './frases.pt.js';
import { Cofre } from './cofre.js';
import { Inquerito, DEMO } from './inquerito.js';
import { pedir, agindo, juntarVoz, calarVoz } from './sos.js';
import DENUNCIA from './denuncia.js'; import { trancasDe } from './trancas.js'; import { denunciaDe } from './simulacao.js';
import { abrirCaminho } from './caminho.js';
import C from './caminho.pt.js';
import { abrirAcionar } from './acionar.js';
import PEDIR from './acionar.pt.js';
import { naLingua } from './toque.js';
import S from './sos.pt.js';
import { ENDERECO } from '../atendente/endereco.js'; import * as CHAVES from '../atendente/endereco.js';
import { apagar as apagarNeocop } from '../chamado/guarda.js';
import { sortear, ESTADOS } from '../nucleo/nucleo.js';

apagarNeocop();

const NOVA = true, { criarDelegacia } = NOVA ? await import('./delegacia.js') : {}, G = NOVA && (await import('./simulacao.pt.js')).default; let casa = null; if (NOVA) document.getElementById('alto').classList.remove('op-noite');

const alvo = document.getElementById('tela'), faixa = document.getElementById('faixa'), alto = document.getElementById('alto');
const guarda = nome => { try { return window[nome]; } catch { return null; } };
const vazio = { getItem: () => null, setItem() { throw new Error('sem-lugar'); }, removeItem() {} };
const cofre = new Cofre(guarda('localStorage') ?? vazio), RASCUNHO = 'rascunho', MEIA_HORA = 30 * 60_000, PARADA = 15 * 60_000, FORA = 'https://www.google.com/';
const novo = () => ({ tela: 'inicio', situacao: null, passo: 0, feitos: [], quem: null, palavras: '', nome: '', riscos: [], recarregou: false, dia: 1, numero: null, depois: null });
let meuCaso = null;
const largar = () => { sessao?.fechar(); meuCaso?.sessao?.fechar(); sessao = inq = meuCaso = null; };
let e = novo(), inq = null, sessao = null, saindo = false, recado = '';

// Draft: only in this tab, for half an hour. The person's own words are not stored even there.
function rascunhar() {
  const { tela, situacao: s, passo, feitos, quem, riscos, dia, numero } = e;
  try { guarda('sessionStorage')?.setItem(RASCUNHO, JSON.stringify({ quando: Date.now(), tela, situacao: s, passo, feitos, quem, riscos, dia, numero, crianca: crianca.vista })); } catch { }
}
const esquecerRascunho = () => { try { guarda('sessionStorage')?.removeItem(RASCUNHO); } catch { } };
function lembrar() { try { const r = JSON.parse(guarda('sessionStorage')?.getItem(RASCUNHO)); if (r && Date.now() - r.quando < MEIA_HORA && TELAS[r.tela]) { crianca.vista ||= !!r.crianca; return r; } } catch { } esquecerRascunho(); return null; }

// The device back button goes back one step. Keep only one history entry, so the quick exit can remove it.
const pilha = []; let armado = !!history.state?.dentro;
const armar = () => { if (!armado) { history.pushState({ dentro: true }, ''); armado = true; } };
function ir(tela, { trocar = false } = {}) { if (!trocar && tela !== e.tela) { pilha.push(e.tela); armar(); e.mudando = false; } e.tela = tela; if (inq) esquecerRascunho(); else rascunhar(); desenhar(); }
function voltar() { const t = pilha.pop(); if (!t) return; e.tela = t; if (!inq) rascunhar(); if (pilha.length) armar(); desenhar(); }
let dentro = null;
const recuarTela = () => history.state?.dentro ? history.back() : voltar();
addEventListener('popstate', () => { if (saindo) return location.replace(FORA); if (!armado) return; armado = false; if (dentro?.recuar()) return armar(); voltar(); });
const linkVoltar = () => h('button.sc-link.sc-volta', { type: 'button', onclick: recuarTela }, T.voltar);

function sair() { saindo = true; calarVoz(); apagarNeocop(); casa?.apagar(); document.body.hidden = true; alvo.replaceChildren(); alto.replaceChildren(); esquecerRascunho(); largar(); e = novo(); if (armado) { history.replaceState({ saiu: true }, ''); /* "forward" lands here, and saida.js sends the person away again */ history.back(); setTimeout(() => location.replace(FORA), 200); } else location.replace(FORA); }
document.getElementById('sair').addEventListener('click', sair); document.getElementById('sair').dataset.pronto = ''; document.getElementById('sair').title = T.sairDica;
let shifts = 0, relogioShift; addEventListener('keydown', ev => { if (ev.repeat) return; if (ev.key !== 'Shift') { shifts = 0; return; } clearTimeout(relogioShift); if (++shifts >= 3) return sair(); relogioShift = setTimeout(() => { shifts = 0; }, 1200); });
// If the browser kept this page for "back", it must start again locked.
addEventListener('pageshow', ev => { if (ev.persisted) location.reload(); });
let parada; for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { clearTimeout(parada); if (sessao || meuCaso?.sessao) parada = setTimeout(() => trancar(T.trancado.semTempo), PARADA); }, { passive: true });

function trancar(msg = '') { largar(); e = novo(); e.tela = 'trancado'; pilha.length = 0; pilha.push('inicio'); recado = msg; rascunhar(); desenhar(); }
async function guardar() {
  if (!sessao) return; sessao.conteudo = await inq.guardar();
  try { await sessao.salvar(); recado = ''; } catch (erro) { if (erro.message === 'apagado') return trancar(T.meu.apagado); recado = T.meu.falhou; }
}
async function fazer(f, tela = 'meu') { await f(); await guardar(); if (!inq) return; pilha.length = 0; e.tela = tela; desenhar(); }

const abre = (titulo, frase) => h('div.op-abre', h('h1', titulo), frase && h('p', frase));
// Not type=password on purpose: the browser would offer to save the phrase, and others using the device could read it.
const campoSecreto = () => h('input.sc-secreto', { type: 'text', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false' });
const mostrarFrase = (sim, ...campos) => campos.forEach(c => c.classList.toggle('sc-secreto', !sim));
const erroVivo = () => h('p.op-aviso.atencao.sc-erro', { role: 'alert' });

// The SOS: from the button or the sentence straight to action. Risk to life, children, violence and stalking go through the official contact first.
function assumir(id, riscos = id === 'perseguicao' ? ['perigo'] : []) { Object.assign(e, { situacao: id, riscos, passo: 0, feitos: [], dia: 1, numero: null, depois: null }); ir(riscos.includes('figura') ? 'figura' : riscos.includes('duplo') ? 'dupla' : riscos.length ? 'cuidado' : 'agindo'); }
/** The risks in the sentence. When it has two meanings, 'duplo' comes first and the screen asks instead of guessing. */
const lidos = texto => { const l = lerRiscos(texto); return l.figura ? ['figura'] : l.duplo ? ['duplo', ...l.riscos] : l.riscos; };
// No sentence ends in silence: what the list does not recognize opens the question "Are you in danger right now?", with the phones. What looks like a scam or a hijacked account goes on, with the phones at the top.
function ouvir(texto) {
  let riscos = [], id = null; try { riscos = lidos(texto); id = sugerir(texto); } catch { /* if the list fails, the safety net holds */ }
  e.palavras = texto; if (riscos.length) assumir(id, riscos); else if (id) assumir(id); else assumir(null, ['duvida']);
}

const urgentes = tambem => { const { policia, escuta, ambulancia } = T.inicio.ligar; return discar({ policia, escuta, ...(tambem && { ambulancia }) }); };

/** Every SOS screen, by any path, must start with the top strip; caminhos.test.js checks all of them. */
const noAlto = () => h('section.sc-urgentes', duvida() && semPais(true), urgentes());
/** The real phone numbers, inside the conversation, before a serious case of the simulation. */
const antesDaHistoria = tipo => { if (tipo === 'voltou') return h('div.sc-urgentes', urgentes()); const { policia, escuta, mulher, crianca, ambulancia } = T.inicio.ligar, quais = { parou: { policia, ambulancia, escuta, mulher }, crianca: { policia, escuta, crianca, ambulancia }, mulher: { policia, mulher, escuta }, intima: { escuta, policia } }[tipo] ?? { policia, escuta };
  const menor = ['crianca', 'intima', 'parou'].includes(tipo) && h('button.op-ligar', { type: 'button', onclick: () => { e.riscos = ['crianca']; e.palavras = ''; ir('cuidado'); } }, icone('pessoa'), h('small', T.inicio.crianca)); return [duvida() && semPais(true), discar(quais, menor)]; };
/** The notice for those whose country is not on the list. When in doubt, the question is already in the strip at the top */
const foraDaLista = () => !duvida() && semPais();
const ferido = () => discar({ ambulancia: T.inicio.ligar.ambulancia });

/** The conversation with the AI lives on another page, the only one that talks to a server. The invitation disappears after a child's case. */
const convite = (peca = 'section') => { const { conversa, conversaFrase, conversaLingua } = document.documentElement.dataset; return conversa && !crianca.vista && h(peca, { lang: conversaLingua, dir: 'auto' }, h('p', conversaFrase), h('div.op-botoes', h('a.op-botao', { href: '../conversar/' }, conversa))); };

/** In a crisis, the listening line comes first, with the ambulance right next to it for those already hurt or who took something. */
const lado = () => { const { escuta, ambulancia } = T.inicio.ligar; return discar({ escuta, ambulancia }); };

const doComeco = () => { const guia = pilha.includes('agora'); e = novo(); pilha.length = 0; if (guia) { e.tela = 'agora'; pilha.push('inicio'); } rascunhar(); desenhar(); };
const conhecido = () => { const id = e.palavras && sugerir(e.palavras); return id && !['perseguicao', 'outro'].includes(id) ? id : null; };
const segueDaqui = () => e.riscos.length === 1 && e.riscos[0] === 'perigo' && conhecido() ? e.palavras : '';
/** A sentence the page marked as a child's case never goes to the AI, not even after a touch. Whoever says they are an adult gets the contacts and the steps, which are fixed. */
const crianca = { vista: false }, aosPassos = () => { const id = e.riscos.length === 1 ? conhecido() : null; e.riscos = []; e.depois = null; return id && !['chantagem', 'video-falso'].includes(id) ? assumir(id) : ir('agora'); };
/** In Report, whoever told us the courts took their child reads the phone numbers first, because it may be an abduction. Once they say it is not abuse or danger, and that they are an adult, they go on to the story. A sentence with a number may state the age of the person writing, and stays at the contacts. There is no AI there, and nothing leaves the device */
const daJustica = () => casa?.lado === 'denuncia' && e.palavras && !/\d/.test(e.palavras) && e.riscos.every(r => ['crianca', 'perigo'].includes(r)) && denunciaDe(e.palavras) === 'justica' ? e.palavras : '';
/** Go back to the start, or go on from where the danger warning interrupted */
const parar = segue => botoes(botao(T.risco.parar, doComeco), botao(segue, async () => { const conta = NOVA && e.depois === 'inicio' && daJustica(); if (conta) { e.riscos = []; e.palavras = ''; e.depois = null; await ir('inicio'); return casa.seguir(conta); }
  if (NOVA && e.depois === 'inicio' && e.riscos.includes('crianca')) return aosPassos(); const t = e.depois ?? (e.situacao ? 'agindo' : 'sos'), dito = NOVA && t === 'inicio' && segueDaqui(); e.depois = null; await ir(t); if (dito) { e.palavras = ''; casa.seguir(dito); } }));

/** The official channels for whoever saw a crime, at the Station and in SOS */
const osCanais = () => paraDenunciar({ ...DENUNCIA.canais, mais: DENUNCIA.mais });
const TELAS = {
  // The guide, for whoever taps "I'm in danger, it's real and it's now": who answers today, and what to do, one step at a time
  agora() {
    // Without knowing the country, the screen gains a question and a notice: so the number comes before the advice, to fit in the first view on a phone
    const t = T.inicio, g = G.guia, vigiado = h('p.op-aviso.atencao', t.vigiado), semSaber = duvida(), crianca = h('button.op-ligar', { type: 'button', onclick: () => { e.riscos = ['crianca']; e.palavras = ''; ir('cuidado'); } }, icone('pessoa'), h('small', t.crianca));
    return [h(`section.op-bloco.chama${semSaber ? '.sc-duvida' : ''}`, h('h1', t.titulo), h('p.sc-verdade', g.frase), !semSaber && vigiado, escolherPais(), semPais(), discar(t.ligar, [crianca]), semSaber && vigiado, oQueFalta()),
      h('section.sc-vi', botoes(botao(DENUNCIA.sos, () => ir('denunciar')))),
      h('section.sc-metade', h('h2', g.passos), h('p.op-suave', g.passosFrase), h('div.op-escolhas.sc-toques', Object.entries(S.toques).map(([k, n]) => h('button', { type: 'button', onclick: () => assumir(k) }, n))), botoes(botao(g.escrever, () => ir('sos')), casa?.lado === 'negocio' && h('a.op-botao', { href: '../ponte/' }, T.minutos.ponte))),
      h('section.sc-metade', h('h2', t.assuntosTitulo), h('p.op-suave', t.assuntosFrase), porAssunto(t.assuntos), botoes(botao(t.jaAbri, () => ir('trancado'))))];
  },
  // Whoever saw a crime and wants to report it: the emergency at the top, as on every SOS screen, and the official channels. No simulation and no field
  denunciar() { const c = DENUNCIA.canais; return [linkVoltar(), noAlto(), h('section.op-bloco.sc-oficiais', h('h1', { tabindex: '-1' }, c.titulo), h('p', c.frase), escolherPais(), osCanais())]; },
  // The first screen has no field: first what this is and who can help right now, then the demonstration.
  inicio() {
    const t = T.inicio, crianca = h('button.op-ligar', { type: 'button', onclick: () => { e.riscos = ['crianca']; e.palavras = ''; ir('cuidado'); } }, icone('pessoa'), h('small', t.crianca));
    return [socorroReal(t, crianca), convite(),
      h('section.sc-metade', h('h2', t.assuntosTitulo), h('p.op-suave', t.assuntosFrase), porAssunto(t.assuntos)),
      h('section.sc-metade', h('h2', t.verTitulo), h('p.op-suave', t.verFrase), atalhos(t.verTitulo, [[t.sos, 'voz', '#sos', () => ir('sos')], [t.exemplo, 'historia', '#exemplo', () => verExemplo()], [t.resolvido, 'caso', '#resolvido', () => verExemplo(true)], [t.jaAbri, 'guardado', '#meu', () => ir('trancado')]], '.sc-atalhos'))];
  },
  sos() { return [NOVA && linkVoltar(), noAlto(), pedir({ palavras: e.palavras, real: NOVA ? null : () => ir('inicio'), ouvir, risco: id => { e.palavras = ''; assumir(null, [id]); }, assumir, rede: () => urgentes(true), convite: convite('div.sc-convite') }), h('p.op-nota', T.inicio.aviso)]; },
  async agindo() {
    const s = situacao(e.situacao); if (!s) return TELAS.sos();
    const i = await Inquerito.abrir({ situacao: s.id, quem: 'pessoa', numero: e.numero, reservado: { palavras: e.palavras } }); e.numero = i.numeroDoBO;
    return [linkVoltar(), noAlto(), await agindo({ e, s, inq: i, trocar: () => { e.situacao = null; ir('sos', { trocar: true }); pilha.splice(0, Infinity, 'inicio', ...(NOVA ? ['agora'] : [])); }, mudou: rascunhar, guardar: () => ir('abrir'), acionar: () => ir('acionar'), soPassos: NOVA })];
  },
  cuidado() {
    if (e.riscos.includes('duvida')) return TELAS.duvida();
    const lista = e.riscos.map(id => RISCOS.find(r => r.id === id)).filter(Boolean); if (!lista.length) return TELAS.agora();
    const [um, ...resto] = lista, crianca = e.riscos.includes('crianca'); if (crianca && !resto.length) return TELAS.caminho();
    const bloco = r => [r.id === 'crianca' && h('ul.sc-lista', T.risco.crianca.map(x => h('li', x))), r.id === 'crise' && lado(), contatos(r.id === 'perigo' ? [...new Set(['policia', 'ambulancia', ...r.contatos])] : r.contatos)];
    return [pilha.at(-1) === 'dupla' && linkVoltar(), noAlto(), abreVivo(um.titulo, um.texto), crianca && botoes(botao(C.abrir, () => ir('caminho'), true, { lang: C.sigla })), foraDaLista(), bloco(um), resto.map(r => h('section', fraseViva(h('h2'), () => r.titulo), fraseViva(h('p'), () => r.texto), bloco(r))), escolherPais(), h('p.op-suave', T.risco.gente),
      parar(crianca ? T.risco.naoEraCrianca : e.escrita ? G.calei.segue : T.risco.naoEra)];
  },
  // Children and teenagers: a path guided to the end, not a list of numbers. The numbers stay at the top on every step.
  caminho() {
    if (!e.riscos.includes('crianca')) return TELAS.agora();
    const comeco = () => naLingua(C.sigla !== SIGLA && h('ul.sc-lista', T.risco.crianca.map(x => h('li', x))), e.tela === 'cuidado' && parar(T.risco.naoEraCrianca));
    const lugar = h('nav.sc-dentro', { role: 'group' }); dentro = abrirCaminho(lugar, { sair: recuarTela, contatosNoAlto: ['crianca', 'ajuda'], perguntaPais: false, comeco }); return [noAlto(), lugar];
  },
  acionar() {
    const s = situacao(e.situacao); if (!s) return TELAS.sos();
    const lugar = h('nav.sc-dentro', { role: 'group' }); dentro = abrirAcionar(lugar, { situacao: s.id, palavras: e.palavras, sair: recuarTela }); return [noAlto(), lugar];
  },
  // Sentence with two meanings: phone numbers for both, same size, plus the question. The tap puts the right one first.
  dupla() {
    const d = dupla(); if (!d) { e.riscos = e.riscos.filter(r => r !== 'duplo'); return TELAS.cuidado(); }
    const outros = RISCOS.filter(r => e.riscos.includes(r.id) && !['perigo', 'crise'].includes(r.id)).map(r => r.id);
    return [noAlto(), h('section.op-bloco.chama', h('h1', { tabindex: '-1' }, d.titulo), h('p', d.frase), doisBotoes(k => { e.riscos = [k, ...outros]; ir('cuidado'); }), foraDaLista(), ferido(), outros.length > 0 && contatos(RISCOS.filter(r => outros.includes(r.id)).flatMap(r => r.contatos)), escolherPais(), h('p.op-nota', T.risco.gente)),
      botoes(botao(T.risco.naoEra, () => { const t = e.depois ?? (e.situacao ? 'agindo' : 'sos'); e.riscos = e.riscos.filter(r => r !== 'duplo'); e.depois = null; ir(t); }), botao(T.risco.parar, doComeco))];
  },
  // "I'll die of embarrassment": asks once whether it was a manner of speaking. Only a tap on "it was a manner of speaking" goes on, and from then on nobody asks again.
  figura() {
    const j = jeito(), d = dupla(); if (!j || !d) { e.riscos = ['crise']; return TELAS.cuidado(); }
    return [noAlto(), h('section.op-bloco', h('h1', { tabindex: '-1' }, j.pergunta), h('div.sc-dupla', { role: 'group', 'aria-label': j.pergunta }, h('button.op-botao', { type: 'button', onclick: () => { const t = e.depois, id = conhecido(); e.riscos = []; e.depois = null; e.figura = true; return t ? ir(t) : assumir(id ?? 'outro'); } }, j.foi), h('button.op-botao', { type: 'button', onclick: () => { e.riscos = ['crise']; ir('cuidado'); } }, d.crise))),
      botoes(botao(T.risco.parar, doComeco))];
  },
  // The safety net. It holds in every language: if one does not have the question yet, it uses the title of the entrance, which it already has.
  duvida() {
    return [noAlto(), h('section.op-bloco.chama', h('h1', { tabindex: '-1' }, S.perigo ?? T.inicio.titulo), foraDaLista(), ferido(), escolherPais(), h('p.op-nota', T.risco.gente)),
      h('section', h('h2.sc-olho', S.ou), h('div.op-escolhas.sc-toques', Object.entries(S.riscos).map(([k, n]) => h('button', { type: 'button', onclick: () => assumir(null, [k]) }, n)))),
      botoes(botao(S.seguir ?? T.risco.naoEra, () => assumir('outro')), botao(T.risco.parar, doComeco))];
  },
  abrir() {
    const t = T.abrir; if (!situacao(e.situacao)) return TELAS.agora();
    return [linkVoltar(), noAlto(), abre(t.titulo, t.frase), explica(), h('ul.sc-lista.sc-espaco', t.verdade.map(x => h('li', x))),
      h('section', h('h2', t.quem), h('div.op-escolhas', Object.entries(QUEM).map(([k, n]) => h('button', { type: 'button', onclick: () => { e.quem = k; ir('reservado'); } }, n))))];
  },
  reservado() {
    const t = T.abrir; if (!e.quem) return TELAS.abrir();
    const nome = h('input', { value: e.nome, autocomplete: 'off', maxlength: 200, oninput: () => { e.nome = nome.value; } }), palavras = h('textarea', { value: e.palavras, maxlength: 20000, autocomplete: 'off', oninput: () => { e.palavras = palavras.value; } }), fala = h('div'); juntarVoz(palavras, fala, () => urgentes(true));
    // What is told here goes through the same danger reading as the SOS. A risk the person has not seen yet opens the official contact, and then they go on from where they stopped.
    const segue = () => { let novos = []; try { novos = lidos(e.palavras); if (novos.includes('figura') && (e.figura || e.riscos.includes('crise'))) novos = []; if (novos.includes('duplo') && ['perigo', 'crise'].some(r => e.riscos.includes(r))) novos = novos.filter(r => !['duplo', 'perigo', 'crise'].includes(r)); novos = novos.filter(r => !e.riscos.includes(r)); } catch { /* the phones are already at the top */ }
      e.recarregou = false; if (!novos.length) return ir('frase'); e.riscos = [...e.riscos.filter(r => r !== 'duvida'), ...novos]; e.depois = 'frase'; ir(novos.includes('figura') ? 'figura' : novos.includes('duplo') ? 'dupla' : 'cuidado'); };
    return [linkVoltar(), noAlto(), abre(t.voce, t.voceFrase), e.recarregou && aviso(t.recarregou), campo(t.nome, nome), campo(t.palavras, palavras), fala, botoes(botao(T.continuar, segue, true))];
  },
  frase() {
    const t = T.abrir; if (!e.quem) return TELAS.abrir();
    const um = campoSecreto(), dois = campoSecreto(), erro = erroVivo(), ver = marcar(t.mostrar, { onchange: ev => { mostrarFrase(ev.target.checked, um, dois); } }), sim = marcar(t.consinto);
    const falha = (k, foco) => { erro.textContent = t.erros[k] ?? t.erros.guardar; foco?.focus(); };
    const vai = botao(t.botao, async () => {
      if (um.value !== dois.value) return falha('diferente', dois); if (!sim.c.checked) return falha('consinto', sim.c);
      erro.textContent = ''; vai.disabled = true; vai.textContent = t.guardando;
      try {
        const i = await Inquerito.abrir({ situacao: e.situacao, quem: e.quem, numero: e.numero, passosFeitos: e.feitos, reservado: { nome: e.nome, palavras: e.palavras } });
        const s = await cofre.criar(um.value, await i.guardar());
        if (saindo) return s.fechar(); inq = i; sessao = s; esquecerRascunho(); e = novo(); pilha.length = 0; e.tela = 'meu'; desenhar();
      } catch (x) { vai.disabled = false; vai.textContent = t.botao; falha(x.message, um); }
    }, true);
    const sugestao = botao(t.sugerir, () => { um.value = sortear(PALAVRAS, 5).join(' '); dois.value = ''; ver.c.checked = true; mostrarFrase(true, um, dois); dois.focus(); });
    return [linkVoltar(), noAlto(), abre(t.fraseTitulo, t.fraseTexto), botoes(sugestao), campo(t.campo, um), campo(t.repete, dois), ver.e, aviso(t.esquecer, true, { class: 'op-aviso atencao' }), sim.e, erro, botoes(vai)];
  },
  trancado() {
    const t = T.trancado, frase = campoSecreto(), erro = erroVivo(), dito = recado; recado = '';
    const abrirJa = async () => {
      vai.disabled = true; vai.textContent = t.abrindo; erro.textContent = '';
      try { const s = await cofre.abrir(frase.value), i = await Inquerito.restaurar(s.conteudo); await i.leu(FATOS.abriuAnotacoes); if (saindo) return s.fechar(); sessao = s; inq = i; pilha.length = 0; e = novo(); e.tela = 'meu'; esquecerRascunho(); await guardar(); if (inq) desenhar(); }
      catch { vai.disabled = false; vai.textContent = t.abrir; erro.textContent = t.erro; frase.focus(); }
    };
    const vai = botao(t.abrir, abrirJa, true); frase.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !vai.disabled) abrirJa(); });
    const arquivo = h('input', { type: 'file', accept: '.json,application/json', onchange: async () => { const f = arquivo.files[0]; if (!f) return; try { if (f.size > 5e6) throw new Error('arquivo-estranho'); cofre.trazer(await f.text()); recado = t.trazido; desenhar(); } catch (x) { erro.textContent = x.message === 'ja-esta-aqui' ? t.jaEsta : x.message === 'arquivo-estranho' ? t.estranho : T.abrir.erros.guardar; } arquivo.value = ''; } });
    return [linkVoltar(), abre(t.titulo, t.frase), dito && aviso(dito, false, { role: 'status' }), campo(t.campo, frase), marcar(T.abrir.mostrar, { onchange: ev => { mostrarFrase(ev.target.checked, frase); } }).e, erro, botoes(vai),
      h('section', h('details.op-detalhe.sc-assunto', h('summary', t.trazer), campo(t.trazer, arquivo)), h('details.op-detalhe.sc-assunto', h('summary', t.esqueci), h('p', t.esqueciTexto), botoes(botao(t.apagar, async () => { if (await perguntar(t.apagar, t.apagarCerteza, T.dados.sim, T.dados.nao)) { cofre.apagarTudo(); e = novo(); pilha.length = 0; e.tela = 'apagado'; rascunhar(); desenhar(); } }))))];
  },
  meu() {
    const t = T.meu, c = inq.caso, d = inq.depende(), sit = inq.pausado ? 'pausado' : inq.encerrado ? 'encerrado' : c.estado, s = inq.situacao;
    const semNinguem = DEMO && !inq.ehExemplo && ['acao', 'espera', 'vigilia'].includes(sit); // In a real case, nothing may look as if someone is acting on it.
    const caixa = {
      passo: () => { const p = s.primeirosPassos[d.passo]; return [h('p.sc-acao', numeros(p.acao)), h('p.sc-porque', p.porque), p.contato && doPasso(p.contato), p.ponte && botoes(h('a.op-botao', { href: '../ponte/#parou' }, T.minutos.ponte)), botoes(botao(T.minutos.feito, () => fazer(() => inq.fezPasso(d.passo)), true))]; },
      prazo: () => [h('p.sc-acao', t.prazo(c.prazos[d.prazo].quem)), botoes(botao(t.sim, () => fazer(() => inq.responderam(d.prazo, true)), true), botao(t.nao, () => fazer(() => inq.responderam(d.prazo, false), 'pedido')))],
      prova: () => [h('p.sc-acao', t.prova), h('p.sc-porque', t.provaPorque), botoes(botao(t.anotar, () => ir('prova'), true))],
      boletim: () => [h('p.sc-acao', t.boletim), h('p.sc-porque', t.boletimPorque), botoes(botao(t.preparar, () => ir('completar'), true), botao(t.semBoletim, () => fazer(() => inq.dispensarBoletim())))],
      pedido: () => [h('p.sc-acao', t.pedido), h('p.sc-porque', t.pedidoPorque), botoes(botao(t.ler, () => ir('pedido'), true))],
      nada: () => [h('p.sc-acao', { pausado: t.nadaPausa, encerrado: t.nadaPausa, solucionado: t.nadaFim }[d.motivo] ?? (inq.ehExemplo ? t.nada : t.nadaReal)), !d.motivo && !inq.ehExemplo && [h('p.sc-porque', t.nadaRealPorque), botoes(botao(t.menu.falar, () => ir('falar')))], ['pausado', 'encerrado'].includes(d.motivo) && botoes(botao(T.dados.retomar, () => fazer(() => inq.retomar()), true))]
    }[d.tipo]();
    const dias = porDia(c.passos.map((p, n) => ({ ...p, novo: n >= c.passos.length - inq.novos })).slice(inq.ehExemplo ? 0 : -6));
    alto.replaceChildren(h('div.op-abobada', h('div', escudo({ forca: c.forca, estado: c.estado, dia: c.dia }), h('div', h('h1.sc-titulo', !inq.ehExemplo ? t.titulo : c.estado === 'solucionado' ? t.resolvidoFrase(c.dia) : t.exemploFrase), h('p', semNinguem ? h('span.op-estado', t.semInvestigar) : h('span.op-estado', { 'data-estado': sit }, ESTADOS[sit] ?? ''), semNinguem ? ' ' : ESTADOS[sit] ? '. ' : '', inq.ehExemplo ? '' : t.estados[sit]), h('p', inq.ehExemplo ? c.estado === 'solucionado' ? c.titulo + '.' : t.exemploFeito : t.feito(inq.passosFeitos.length, inq.reservado.notas.length)), h('p.op-suave', inq.ehExemplo ? c.forca ? t.gente(c.forca) : '' : `${s.nome}. ${t.aberto(data(inq.abertoEm))}`), botoes(botao(t.verBO(inq.numeroDoBO), () => ir('boletim')))))));
    const historia = h('ol.op-historia', dias.map(({ dia, passos }) => { const hora = passos.at(-1).hora; return h('li', h('time', `${t.dia(dia)}${hora ? `, ${hora}` : ''}`, passos.some(p => p.novo) && h('em.sc-novo', t.novo)), passos.map(p => h('p', p.texto, h('span.op-nota', !inq.ehExemplo && p.quem === FATOS.quemFoiAtacado ? FATOS.voce : p.quem)))); }));
    const fazeres = h('div.op-escolhas.sc-menu', Object.entries(t.menu).filter(([k]) => !inq.ehExemplo || ['acessos', 'falar', ...(c.estado === 'solucionado' ? [] : ['pedido', 'boletim'])].includes(k)).map(([k, n]) => h('button', { type: 'button', onclick: () => ir(k) }, n)));
    const junto = [h('p', !inq.ehExemplo ? t.real : c.estado === 'solucionado' ? t.fechou : t.vigia), (!inq.ehExemplo || c.estado !== 'solucionado') && botoes(!inq.ehExemplo && botao(t.verExemplo, () => verExemplo()), botao(inq.ehExemplo ? t.outroResolvido : t.verResolvido, () => verExemplo(true)))];
    return [h('section.chama.sc-tarefa', h('h2.sc-olho', d.tipo === 'nada' || !inq.ehExemplo ? t.dependeNada : t.depende), caixa), inq.ehExemplo && c.estado === 'solucionado' && DENUNCIA.casa && h('section', trancasDe('resolvido')), recado && h('section', aviso(recado, true, { role: 'alert' })), !inq.diarioInteiro && h('section', aviso(t.mexido, true)),
      umPorVez(t.lugares, [['mudou', t.mudou, 'historia', historia], ['fazer', t.mais, 'documento', fazeres], ['junto', inq.ehExemplo ? t.ninguem : t.cuida, 'pessoa', junto]], e.lugar, id => { e.lugar = id; }),
      botoes(inq.ehExemplo ? botao(t.sairExemplo, sairExemplo) : botao(t.trancar, () => trancar()))];
  },
  prova() {
    const t = T.prova, tipo = escolha(PROVAS, null, t.escolha), nota = h('textarea', { maxlength: 4000, autocomplete: 'off' }), erro = erroVivo(), r = inq.reservado.notas;
    return [linkVoltar(), abre(t.titulo, t.frase), campo(t.tipo, tipo), campo(t.nota, nota, t.dica), erro, botoes(botao(t.botao, () => { if (!tipo.value) { erro.textContent = t.escolha; return tipo.focus(); } return agir(() => inq.guardarProva({ tipo: tipo.value, nota: nota.value }), erro); }, true)),
      r.length > 0 && h('section', h('h2', t.lista), h('ul.op-lista', r.map(n => h('li', h('span', h('b', `${dataHora(n.quando)}: ${PROVAS[n.tipo]}. `), n.nota)))))];
  },
  prazo() {
    const t = T.prazo, quem = escolha(DESTINOS), dias = h('input', { type: 'number', min: 1, max: 365, inputmode: 'numeric', value: '10' }), erro = erroVivo(), l = inq.caso.prazos;
    return [linkVoltar(), abre(t.titulo, t.frase), campo(t.quem, quem), campo(t.dias, dias), erro, botoes(botao(t.botao, () => { const n = Number(dias.value); if (!Number.isInteger(n) || n < 1 || n > 365) { erro.textContent = t.erro; return dias.focus(); } return agir(() => inq.marcarPrazo({ quem: quem.value, dias: n }), erro); }, true)),
      l.length > 0 && h('section', h('h2', t.lista), h('ul.op-lista', l.map(p => h('li', h('span', `${p.quem}, ${t.ate(p.ate)}`), h('em', t.estado[p.estado])))))];
  },
  completar() {
    const t = T.boletim, b = inq.reservado.boletim, erro = erroVivo();
    const r = inq.reservado.rascunhoBoletim ?? b, c = (nome, tag, extra) => h(tag, { value: r?.[nome] ?? '', autocomplete: 'off', ...extra }), hoje = new Date().toLocaleDateString('sv');
    const dia = c('dia', 'input', { type: 'date', max: hoje }), hora = c('hora', 'input', { type: 'time' }), onde = c('onde', 'input', { maxlength: 500 }), fatos = c('fatos', 'textarea', { maxlength: 20000, value: r?.fatos ?? inq.reservado.palavras }), prejuizo = c('prejuizo', 'input', { maxlength: 500 }), autor = c('autor', 'textarea', { maxlength: 4000 });
    const valores = () => ({ dia: dia.value, hora: hora.value, onde: onde.value, fatos: fatos.value, prejuizo: prejuizo.value, autor: autor.value }), dono = inq; let espera;
    for (const x of [dia, hora, onde, fatos, prejuizo, autor]) x.addEventListener('input', () => { clearTimeout(espera); espera = setTimeout(() => { if (inq !== dono || !x.isConnected) return; inq.reservado.rascunhoBoletim = valores(); guardar(); }, 700); });
    return [linkVoltar(), abre(t.tituloCompletar, t.fraseCompletar), campo(t.dia, dia, t.diaDica), campo(t.hora, hora), campo(t.onde, onde, t.ondeDica), campo(t.fatos, fatos, t.fatosDica), campo(t.prejuizo, prejuizo, t.prejuizoDica), campo(t.autor, autor, t.autorDica), erro,
      botoes(botao(t.guardarBO, () => { if (dia.validity.badInput || dia.value > hoje) { erro.textContent = t.futuro; return dia.focus(); } clearTimeout(espera); return agir(() => { inq.escreverBoletim(valores()); if (pilha.at(-1) === 'boletim') pilha.pop(); e.tela = 'boletim'; }, erro, 'boletim'); }, true))];
  },
  async boletim() {
    const t = T.boletim, bo = await inq.bo(), oficial = inq.reservado.oficial ?? {}, real = !inq.ehExemplo, erro = erroVivo(), numero = h('input', { value: oficial.numero ?? '', maxlength: 60, autocomplete: 'off' }), cp = botao(t.copiar, () => copiar(inq.textoParaPolicia(), cp, t.copiado));
    // The demo stamp is part of the sheet, so it also prints from the browser menu.
    const carimbo = () => bo.carimbo && h('div.sc-carimbo', h('p', bo.carimbo.pt), h('p', { lang: 'en' }, bo.carimbo.en));
    return [linkVoltar(), abre(t.titulo, t.frase), explica(),
      h('section.sc-imprime.sc-bo', carimbo(), h('div.sc-bo-alto', h('span.op-marca', 'OpenPOL'), !real && h('span.op-etiqueta', { 'data-tom': 'exemplo' }, T.exemplo), h('h2', bo.titulo), h('p.sc-bo-numero', bo.numero), h('p.op-suave', bo.registrado)),
        h('dl', bo.dados.map(([k, v]) => h('div', h('dt', k), h('dd', v || t.semDado)))), bo.secoes.map(([titulo, linhas]) => h('div.sc-bo-parte', h('h3', titulo), linhas.map(x => h('p.sc-papel', x)))),
        h('p.sc-bo-selo', h('b', `${t.selo}: `), h('span', bo.selo.slice(0, 16).match(/.{4}/g).join(' ')), `. ${t.seloTexto}`), h('p.op-nota', bo.pe), carimbo()),
      botoes(botao(inq.reservado.boletim ? t.mudar : t.completar, () => ir('completar'), !inq.reservado.boletim), real && botao(t.imprimir, () => print()), real && botao(t.baixar, () => baixar(`anotacoes-${new Date().toISOString().slice(0, 10)}-registro.txt`, '\ufeff' + FATOS.boArquivo(bo), 'text/plain;charset=utf-8'))), real && h('p.op-nota.sc-espaco', bo.carimbo && `${t.comCarimbo} `, t.abertoAviso),
      h('section', h('h2', t.oficial), h('p', t.oficialFrase), real && botoes(cp), h('ol.sc-lista.sc-espaco', t.passos.map(x => h('li', x))), doPasso(['boletim', 'boletim-estados'])),
      real && h('section', h('h2', t.feito), oficial.feito && h('p', { role: 'status' }, t.guardado(oficial.numero)), campo(t.numero, numero), botoes(botao(oficial.feito ? t.guardar : t.feito, () => agir(() => inq.fezOficial(numero.value), erro, 'boletim'))), erro)];
  },
  async pedido() {
    const t = T.pedido, p = inq.reservado.pedido, erro = erroVivo();
    if (!p || e.mudando) {
      const destino = escolha(DESTINOS, p?.destino), detalhe = h('textarea', { value: p?.detalhe ?? '', maxlength: 4000, autocomplete: 'off' });
      return [linkVoltar(), abre(t.titulo, t.frase), campo(t.destino, destino), campo(t.detalhe, detalhe), erro, botoes(botao(t.montar, () => agir(() => { inq.escreverPedido({ destino: destino.value, detalhe: detalhe.value }); e.mudando = false; }, erro, 'pedido'), true))];
    }
    let texto = inq.textoDoPedido(); const r = await inq.porteiro(), li = marcar(t.li), cp = botao(t.copiar, () => copiar(texto, cp, t.copiado));
    // The name choice must start unchecked. A language without these sentences yet shows English, with a notice.
    const N = PEDIR.comNome, papel = h('p.sc-papel', texto);
    const nome = marcar(N.marcar, { checked: !!p.comNome, onchange: ev => { inq.porNome(ev.target.checked); papel.textContent = texto = isolar(inq.textoDoPedido()); li.c.checked = false; guardar(); } });
    return [linkVoltar(), abre(t.titulo, t.frase), h('section', h('h2', t.texto), papel), !r.chaves.assinatura && h('div.sc-espaco', { lang: PEDIR.sigla, dir: PEDIR.sigla === SIGLA ? null : 'ltr' }, nome.e, h('p.op-nota', N.aviso), inq.pedidoDoDono && h('p.op-nota', N.dono)),
      r.chaves.assinatura ? aviso(t.assinado(dataHora(p.quando)), false, { class: 'op-aviso' }) : [li.e, erro, botoes(botao(t.assinar, () => { if (!li.c.checked) { erro.textContent = t.falta; return li.c.focus(); } return agir(() => inq.assinar(texto), erro, 'pedido'); }, true), botao(t.mudar, () => { e.mudando = true; desenhar(); }))],
      // The example is never sent: only the person's own letter can be copied, and only once signed.
      h('p.sc-espaco', { role: 'status' }, r.chaves.assinatura ? [t.pronta, !inq.ehExemplo && ` ${t.hoje}`] : t.assine), r.chaves.assinatura && botoes(!inq.ehExemplo && cp, botao(t.mudar, () => { e.mudando = true; desenhar(); }))];
  },
  async acessos() {
    const t = T.acessos, l = inq.acessos(), r = await inq.nucleo.diario.conferir();
    return [linkVoltar(), abre(t.titulo, inq.ehExemplo ? t.exemplo : t.ninguem), h('ul.op-lista', l.slice().reverse().map(x => h('li', h('span', h('b', `${t.dito[x.quem] ?? x.quem}. `), t.dito[x.oque] ?? x.oque, x.motivo ? ` ${x.motivo}` : ''), h('span.op-suave', dataHora(x.quando))))), h('p.sc-espaco', t.frase, ' ', r.inteiro && inq.diarioInteiro ? t.inteiro : t.mexido(r.linha ?? 1)), !inq.ehExemplo && h('p.op-suave.sc-espaco', t.dica)];
  },
  dados() {
    const t = T.dados, solucionado = inq.caso.estado === 'solucionado', parado = inq.pausado || inq.encerrado, nome = `anotacoes-${new Date().toISOString().slice(0, 10)}`;
    const bloco = (titulo, texto, ...b) => h('section', h('h2', titulo), texto && h('p', texto), botoes(b));
    return [linkVoltar(), abre(t.titulo),
      !parado && (solucionado ? bloco(t.solucao, null, botao(t.voltou, () => fazer(() => inq.voltouAAcontecer()))) : bloco(t.solucao, t.solucaoTexto, botao(t.solucaoBotao, async () => { if (await perguntar(t.solucao, t.solucaoCerteza, t.sim, t.nao)) await fazer(() => inq.confirmarSolucao('quem foi atacado')); }))),
      h('section', h('h2', t.levar), h('p', h('b', `${t.fechado}. `), t.fechadoTexto), botoes(botao(t.fechado, async () => { await inq.leu(FATOS.levouFechado); await guardar(); if (sessao) baixar(`${nome}.json`, await sessao.levar(), 'application/json'); })), h('p.sc-espaco', h('b', `${t.aberto}. `), t.abertoTexto), botoes(botao(t.aberto, async () => { await inq.leu(FATOS.levouAberto); await guardar(); if (inq) baixar(`${nome}.txt`, '\ufeff' + inq.textoParaLevar(), 'text/plain;charset=utf-8'); }))),
      !solucionado && (parado ? bloco(t.retomar, null, botao(t.retomar, () => fazer(() => inq.retomar()))) : [bloco(t.pausar, t.pausarTexto, botao(t.pausar, () => fazer(() => inq.pausar()))), bloco(t.encerrar, t.encerrarTexto, botao(t.encerrar, async () => { if (await perguntar(t.encerrar, t.encerrarCerteza, t.sim, t.nao)) await fazer(() => inq.encerrar()); }))]),
      bloco(t.apagar, t.apagarTexto, botao(t.apagar, async () => { if (!await perguntar(t.apagar, t.apagarCerteza, t.sim, t.nao)) return; await sessao.apagar(); sessao = inq = null; e = novo(); pilha.length = 0; esquecerRascunho(); e.tela = 'apagado'; desenhar(); }))];
  },
  falar() { const t = T.falar; return [linkVoltar(), abre(t.titulo, t.frase), escolherPais(), semPais(), contatos(['policia', 'ambulancia', 'unico', 'escuta', 'mulher', 'crianca', 'direitos', 'ajuda', 'apoio']), h('section', h('h2', T.inicio.assuntosTitulo), h('p.op-suave', T.inicio.assuntosFrase), porAssunto(T.inicio.assuntos), oQueFalta())]; },
  apagado() { const t = T.dados; return [abre(t.apagou, t.apagouFrase), botoes(botao(T.risco.parar, () => { e = novo(); desenhar(); }, true))]; }
};
const explica = () => h('dl.sc-explica', { 'aria-label': T.explica.titulo }, T.explica.itens.map(([k, v]) => h('div', h('dt', k), h('dd', v))));
const SO_ABERTO = new Set(['meu', 'prova', 'prazo', 'boletim', 'completar', 'pedido', 'acessos', 'dados']);
const barra = parte => { const i = h('i'); i.style.width = `${Math.round(parte * 100)}%`; return i; };
async function agir(f, erro, tela) { try { await f(); } catch (x) { erro.textContent = ['em-pausa', 'encerrado'].includes(x.message) ? T.meu.nadaPausa : tr(x.message); return; } if (!inq) return; await guardar(); if (!inq) return; if (tela) desenhar(); else { pilha.length = 0; e.tela = 'meu'; desenhar(); } }

async function verExemplo(resolvido = false) { if (!inq?.ehExemplo) meuCaso = { inq, sessao }; sessao = null; inq = await Inquerito.exemplo({ resolvido }); pilha.length = 0; e.tela = 'meu'; desenhar(); }
function sairExemplo() { ({ inq, sessao } = meuCaso ?? { inq: null, sessao: null }); meuCaso = null; pilha.length = 0; e = novo(); if (inq) e.tela = 'meu'; else history.replaceState(history.state, '', location.pathname); desenhar(); }

// The real AI is only loaded when the conversation has an address. Empty, nothing changes: the Station answers with the rehearsal
const IA = NOVA && ENDERECO && G.viva ? (await import('./ia.js')).criarIA : null, selo = NOVA && h('b.dg-selo', `(${G.selo})`);
// Our ear: only with the OUVIDO key on. Without it, the browser does the listening
const ESCUTA = NOVA && ENDERECO && CHAVES.OUVIDO === true ? (await import('../chamado/escuta.pt.js')).default : null, OUVIR = ESCUTA && { ...(await import('./ouvir.js')).daPagina({ endereco: ENDERECO, sala: 'conversa', lingua: SIGLA }), nota: ESCUTA.nota };
/** Is the AI the one answering now? It comes from the same signal as the badge: with the AI closed, or for whoever chose only to see the simulation, it is no */
// "I'm in danger" lives in the top bar, next to Quick exit, and there is only one (the founder, December 25). Where the phone numbers are already on the screen, it leaves: it does not repeat what the person is looking at
const botaoSair = document.getElementById('sair'), perigo = NOVA && h('button.op-botao.sc-perigo', { id: 'perigo', type: 'button', title: G.ia.perigoAgora, onclick: () => ir('agora') }, G.ia.perigo); if (perigo) botaoSair.before(perigo);
// On a phone, "Home" becomes a drawing, and the two buttons fit in full
const lar = perigo && document.querySelector('.ch-volta'); if (lar) { const nome = h('span', lar.textContent), casinha = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), traco = document.createElementNS('http://www.w3.org/2000/svg', 'path'); casinha.setAttribute('class', 'sc-lar'); casinha.setAttribute('viewBox', '0 0 24 24'); casinha.setAttribute('aria-hidden', 'true'); traco.setAttribute('d', 'M3 11.5 12 4l9 7.5M5.5 10v10h13V10'); casinha.append(traco); lar.replaceChildren(casinha, nome); }
const comTelefones = () => !!alvo.querySelector('.sc-urgentes, .sc-discar'), daCrianca = () => h('button.op-ligar', { type: 'button', onclick: () => { e.riscos = ['crianca']; e.palavras = ''; ir('cuidado'); } }, icone('pessoa'), h('small', T.inicio.crianca));
let comAIA = false, vez = 0, primeira = true; const nomeDaCasa = document.querySelector('.sc-casa') ?? {}, DE_CASA = nomeDaCasa.textContent, NEGOCIO = NOVA && (await import('./negocio.pt.js')).default.casa;
/** The conversation fills the whole screen and stays alive while the person looks at the guide. Leaving erases everything */
function verCasa() {
  casa ??= criarDelegacia({ crianca, quemSomos: [h('span', T.comunidade.match(/^.+?[.。।۔]/)[0]), ' ', selo], comIA: IA && (p => IA({ endereco: ENDERECO, ...p })), aoIA: frase => { comAIA = !!frase; selo.textContent = `(${frase || G.selo})`; }, ouvir: OUVIR, neocop: NEOCOP, aoGuia: () => ir('agora'), contatos: antesDaHistoria, canais: () => [escolherPais(), semPais(), discar({ policia: DENUNCIA.canais.agora }, daCrianca()), osCanais()], ler: lidos, reconhecer: sugerir, aoLado: k => { nomeDaCasa.textContent = k === 'negocio' ? NEGOCIO : DE_CASA; }, aoPerigo: (riscos, texto, escrita) => { e.escrita = escrita; e.palavras = texto; e.depois = 'inicio'; if (riscos[0] === 'duvida') { e.riscos = riscos; return ir('cuidado'); } assumir(null, riscos); e.depois = 'inicio'; } });
  document.title = T.aba; document.body.classList.add('dg-corpo', 'sc-calma'); alto.hidden = true; alto.replaceChildren(); alvo.classList.remove('sc-estreita', 'sc-entrada'); faixa.hidden = true; faixa.replaceChildren();
  if (casa.el.parentElement !== alvo) alvo.replaceChildren(casa.el); casa.voltar(); primeira = false; perigo.hidden = false;
}
async function desenhar() {
  calarVoz(); if (e.riscos.includes('crianca')) crianca.vista = true; dentro = null; const minha = ++vez; if (NOVA && e.tela === 'inicio') return verCasa(); casa?.descansar(); document.body.classList.remove('dg-corpo'); if (SO_ABERTO.has(e.tela) && !inq) e.tela = 'trancado';
  const partes = await TELAS[e.tela](); if (minha !== vez || saindo) return;
  document.title = T.aba; if (sessao || meuCaso?.sessao) { try { guarda('sessionStorage')?.setItem(RASCUNHO, JSON.stringify({ quando: Date.now(), tela: 'trancado' })); } catch { /* no place */ } }
  const exemplo = !!inq?.ehExemplo, comContatos = ['inicio', 'agora', 'denunciar', 'falar', 'cuidado', 'sos', 'caminho', 'acionar'].includes(e.tela);
  faixa.hidden = false; faixa.replaceChildren(...(NOVA && !exemplo && comContatos ? [] : [h('span', exemplo ? T.exemplo : T.demo.faixa)]), ...(NOVA && !exemplo && comContatos ? [h('button.sc-link', { type: 'button', onclick: () => { pilha.length = 0; e = novo(); rascunhar(); desenhar(); } }, comAIA ? G.viva.conversa : G.guia.volta)] : []), ...(comContatos ? [] : [h('button.sc-link', { type: 'button', onclick: () => ir('falar') }, T.demo.ver)]));
  // The invitation to build stays at the entrance and in the examples. Whoever is in the middle of a step, or reading an emergency contact, is not interrupted.
  document.body.classList.toggle('sc-calma', !(exemplo || e.tela === 'inicio')); alto.hidden = e.tela !== 'meu'; if (alto.hidden) alto.replaceChildren(); alvo.classList.toggle('sc-estreita', alto.hidden && !['inicio', 'agora', 'agindo'].includes(e.tela)); alvo.classList.toggle('sc-entrada', ['inicio', 'agora', 'agindo'].includes(e.tela));
  mostrar(alvo, emBlocos(partes), !primeira); primeira = false; if (perigo) perigo.hidden = comTelefones();
}

history.scrollRestoration = 'manual';
// The founder's decision, 25 December, replacing the one of 24 December: wherever the person comes from, the Station opens with both tabs in view. #negocio opens with the second one selected.
// Only #agora, for those who have already said it is real, opens the phone numbers directly. #caminho is the child's.
const ENTRAM = ['', '#sos', '#agora', '#negocio', '#denuncia', '#caminho'], limpaEndereco = () => history.replaceState(history.state, '', location.pathname + location.search);
/** NeoCOP read that this is about a child and brought the person straight to their path */
const abrirCrianca = () => { crianca.vista = true; e.riscos = ['crianca']; e.palavras = ''; return ir('caminho'); };
// In doubt about the country, and only then, our server gives its short code, and the phones set themselves right
if (NOVA) pelaRede().then(achou => { if (achou) acertarPais(); });
const receber = para => para === '#negocio' ? casa.negocio() : para === '#denuncia' ? casa.denuncia() : casa.atender();
if (NOVA) addEventListener('hashchange', () => { const para = location.hash; if (inq || !para || !ENTRAM.includes(para)) return; limpaEndereco(); if (para === '#agora') return ir('agora'); if (para === '#caminho') return abrirCrianca(); if (e.tela !== 'inicio') ir('inicio'); receber(para); });
/** The browser reloaded the page by itself, or the person came back to it: whoever was seeing the phone numbers still sees them. */
const recarregada = () => ['reload', 'back_forward'].includes(performance.getEntriesByType?.('navigation')[0]?.type);
lembrar(); // before anything else: if there was a child's case in this tab, the AI stays out
if (['#exemplo', '#resolvido'].includes(location.hash)) await verExemplo(location.hash === '#resolvido');
else if (location.hash === '#sos' && !NOVA) { history.replaceState(history.state, '', location.pathname + location.search); ir('sos'); } // whoever taps SOS wants SOS, and not the draft from before
else if (NOVA && ENTRAM.includes(location.hash) && (location.hash || ['agora', 'sos', 'inicio', undefined].includes(lembrar()?.tela) || (!recarregada() && ['cuidado', 'falar', 'agindo', 'denunciar'].includes(lembrar()?.tela)))) { const para = location.hash; if (para === '#agora' || (!para && lembrar()?.tela === 'agora' && recarregada())) { pilha.push('inicio'); e.tela = 'agora'; armar(); } if (para) limpaEndereco(); if (para === '#caminho') { crianca.vista = true; e.riscos = ['crianca']; e.tela = 'caminho'; pilha.push('inicio'); armar(); rascunhar(); /* reloading stays on their path, and Neo's microphone does not come back on this visit */ } await desenhar(); if (e.tela === 'inicio') receber(para); }
else {
  const r = lembrar();
  if (r) { Object.assign(e, r); delete e.quando; if (e.tela === 'frase') e.tela = 'reservado'; e.recarregou = e.tela === 'reservado'; pilha.push(...{ sos: ['inicio'], falar: ['inicio'], denunciar: ['inicio', 'agora'], cuidado: ['inicio', 'sos'], caminho: ['inicio', 'sos', 'cuidado'], acionar: ['inicio', 'sos', 'agindo'], agindo: ['inicio', 'sos'], abrir: ['inicio', 'sos', 'agindo'], reservado: ['inicio', 'sos', 'agindo', 'abrir'], trancado: ['inicio'] }[e.tela] ?? []); }
  else if (location.hash === '#parou') { e.situacao = 'sistema-parado'; e.tela = 'agindo'; pilha.push('inicio'); }
  else if (location.hash === '#meu') { e.tela = 'trancado'; pilha.push('inicio'); }
  if (pilha.length) armar();
  desenhar();
}
