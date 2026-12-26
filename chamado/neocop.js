// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP in the corner of the page: joins the face (design/pecas/neocop.js), the conversation (atendente/conversa.js), the hand (conduzir.js), the rhythm, the eyes and the keeper.
// It only enters the page when the house has his address (atendente/endereco.js). Before the first sentence, nothing leaves: not even the question of whether he is open.
// Danger is read here before what the person says leaves, in two steps (grau.js). If it is certain, nothing leaves, the phone numbers open and the conversation is erased: whoever makes the threats may be in the same room.
import { neocop } from '../design/pecas/neocop.js';
import { criarConversa, estaAberta } from '../atendente/conversa.js';
import { ENDERECO_NEOCOP as endereco } from '../atendente/endereco.js'; import * as CHAVES from '../atendente/endereco.js';
import { riscosDe } from '../conversar/regras.js'; import { grau } from './grau.js';
import { conduz } from './conduzir.js'; import { compasso } from './compasso.js'; import { olhos } from './olhos.js';
import { cobre, espera } from './canto.js'; import { mover } from './mover.js'; import { ler, guardar, apagar, prazo } from './guarda.js'; import { LUGARES } from '../atendente/neocop.js'; import { avisoDoTeto, convidar, leitura } from './teto.js'; import { luz } from './luz.js'; import { gravada } from './gravada.js'; import { ouvido, podeOuvir } from './ouvido.js'; import { daPagina } from '../porta/ouvir.js';
import R from '../design/pecas/neocop.pt.js'; import T from './neocop.pt.js';

const casa = document.documentElement, lingua = casa.lang.slice(0, 2), noPainel = window.name === 'openpol-painel' && window.parent !== window;
const el = (nome, props, ...dentro) => { const e = Object.assign(document.createElement(nome), props); e.append(...dentro.filter(Boolean)); return e; };
if (endereco && !noPainel) comecar();

function comecar() {
  let sim = false, voz = false, conversa = null, ritmo = null, pendente = '', apagado = false, onde = null, resto = [], despediu = false, pergunta = null, negada = null, livre = false, antes = [], quer = null, abriu = false, abrindo = null, cumprimentou = false, dito = '', duvida = '', brincou = false; // brincou: they already said it was a manner of speaking, and nobody asks again. duvida: the list read danger without certainty, and the AI has not answered yet. abrindo: the first sentence has left, and the house has not answered yet. pergunta: he stopped talking and asked about the danger. negada: the sentence they said was not danger, and the phones stay pinned at the top. livre: this answer is to the "No". quer: with sound (true) or without (false); null, not touched yet, and it counts as with sound
  const meiaHora = prazo({ aoVencer: () => { if (sim) esquecer(); } });
  const base = window.openpolPainel?.raiz ?? new URL(casa.dataset.base ?? '../', location.href).pathname, vai = p => new URL(base + p, location.origin).href;
  const n = neocop({ textos: R, privacidade: vai('privacidade/'), aoSom: comSom, aoMicrofone: microfone, aoDizer: t => { fala.parar(); dizer(t); }, aoTocar: e => { if (fala.dizendo) fala.parar(); else tocou(e); }, aoParar: esquecer }), som = alto();
  const vista = olhos({ peca: n.peca, casa: base, janela: () => window.openpolPainel?.janela() });
  const guardado = ler(), projecao = luz({ peca: n.peca, lingua, raiz: base, visto: guardado?.clipe === true });
  // The recorded lines: the caption sits beside him. If the conversation was closed, it closes again at the end
  const fala = gravada({ som, lingua, mostrar: t => { if (!n.peca.hasAttribute('data-le')) n.ia(t); }, aoComecar() { n.estado('falando'); }, aoAcabar: () => n.estado('parado') });
  const recolhe = () => { fala.parar(); if (abriu && !sim && !abrindo && !n.peca.querySelector('.nc-campo input').value) { n.recolher(); som.fechar(); } abriu = false; };
  n.peca.classList.add('espera'); document.body.append(n.peca); // starts hidden, and appears if the place is free
  const lugar = mover({ peca: n.peca, nome: R.mover });
  const mao = conduz({ peca: n.peca, aoVer: doc => { vista.ver(doc); doc.addEventListener('click', noSos, true); }, aoSoltar: () => { ritmo?.largar(); n.conduzindo(false); } }); n.som(som.nivel);

  // The buttons of the page come first: while the circle would cover one at the top of the page, or on the first screen of the home page, it waits (canto.js)
  const primeira = document.querySelector('.ch-cena:first-child'), rosto = n.peca.querySelector('.nc-rosto'); let pedido = 0;
  const olhar = () => {
    pedido = 0; const c = rosto.getBoundingClientRect(), solto = !lugar.movido && getComputedStyle(n.peca).position === 'fixed' && /* where the person put him, he stays in sight */ n.peca.dataset.estado === 'parado' && !n.peca.hasAttribute('data-aberta');
    n.peca.classList.toggle('espera', solto && (espera(c, '.nc, .ct') || Boolean(primeira) && !primeira.closest('[inert]') && cobre(c, [...primeira.querySelectorAll('a, button')].map(b => b.getBoundingClientRect()))));
  };
  const pede = () => { pedido ||= requestAnimationFrame(olhar); }; olhar(); for (const g of ['scroll', 'resize', 'load', 'toggle']) addEventListener(g, pede, { capture: true, passive: true });
  document.fonts?.ready.then(pede); document.fonts?.addEventListener('loadingdone', pede); const vigia = new ResizeObserver(pede); vigia.observe(document.body); if (primeira) vigia.observe(primeira.firstElementChild); new MutationObserver(pede).observe(n.peca, { attributeFilter: ['data-aberta', 'data-estado'] });

  // When it moves to follow the panel, the conversation stays on the last line
  addEventListener('openpol-painel', () => { pede(); const f = n.peca.querySelector('.nc-falas'); if (sim) f.scrollTop = f.scrollHeight; });

  // ---------- the start ----------
  /** The first tap: he says who he is. The speech is recorded, and nothing leaves the device */
  function cumprimenta() { if (cumprimentou || abrindo || n.peca.dataset.estado !== 'parado') return; cumprimentou = true; acharPais(); if (quer !== false) som.abrir(); fala.dizer('saudacao', { alto: quer !== false }); }
  /** In doubt about the country, and only then, our server gives its short code. It is so the right phones are ready if they are needed */
  const acharPais = () => { import('../modulos/pela-rede.js').then(m => m.pelaRede()).catch(() => {}); };
  /** The first sentence opens the conversation. Whatever the person says while the house answers goes along */
  async function abre(texto) {
    pendente = [pendente, texto].filter(Boolean).join('\n').slice(-1500); if (abrindo) return; const eu = abrindo = {}; cumprimentou = true; acharPais(); if (quer !== false) som.abrir(); fechaOuvido(); n.estado('conectando');
    const aberto = await estaAberta({ endereco, sala: 'neocop' }); if (abrindo !== eu) return;
    if (!aberto) { const teto = await estaAberta({ endereco, sala: 'descansa' }); if (abrindo !== eu) return; abrindo = null; ouve.desligar(); n.estado('parado'); if (!teto && semIA()) return; if (teto) return descansa([pendente, ...antes.map(t => t.texto)]); n.nota(T.falhas.fechada); return; }
    const temVoz = quer !== false && await estaAberta({ endereco, sala: 'voz' }); if (abrindo !== eu) return;
    abrindo = null; voz = temVoz && quer !== false; sim = true; apagado = false; ligar(antes); const t = pendente, nega = antes.length > 0; pendente = ''; antes = []; enviar(t, nega);
  }

  // ---------- the sound and the microphone ----------
  /** Without sound, he goes silent at once, and the text goes on. With sound, it counts from the next answer */
  async function comSom(liga) { quer = liga; if (!liga) { voz = false; som.calar(); ritmo?.calar(); salvar(); return; } som.abrir(); if (!sim) return; const tem = await estaAberta({ endereco, sala: 'voz' }); if (quer && sim) { voz = tem; salvar(); } }
  const ouve = ouvido({
    lingua, nosso: CHAVES.OUVIDO === true && daPagina({ endereco, sala: 'neocop', lingua }), aoParcial: n.rascunho, aoFalhar: semOuvir, aoOuvir(t) { n.rascunho(''); if (ritmo?.vivo) corta(); n.pessoa(t); dizer(t); },
    // As on a phone call: someone spoke over him, and he goes silent at once. If it was only noise, or his own voice, he picks up where he stopped, without comment
    aoVoz() { som.pausar(); n.microfone(true); n.estado('ouvindo'); }, aoFalso: retoma,
    aoEstado(e) { n.microfone(e === 'ouvindo'); if (e === 'ouvindo' || e === 'pensando') n.estado(e); else if (n.peca.dataset.estado === 'ouvindo') n.estado('parado'); }
  });
  /** While he thinks or speaks, the microphone closes, so he does not hear himself. Then it comes back, if the person has not turned it off */
  function fechaOuvido() { ouve.esperar(); n.microfone(false); }
  function retoma() { if (!ritmo?.vivo) { som.calar(); n.estado('parado'); if (!pergunta && conversa && !conversa.encerrada) ouve.voltar(); return; } n.estado('falando'); n.microfone(ouve.ligado); som.retomar(); porCima(); }
  /** He is speaking: the microphone stays open, and nothing leaves the device until someone speaks over him. The lit button says it is open */
  function porCima() { if (!ouve.ligado || pergunta || negada !== null) return; n.microfone(true); ouve.vigiar(() => dito); }
  /** On this visit the Station saw a case about a child: the microphone does not come back, and whoever wants to can write. The mark is the one in its draft (porta/app.js) */
  const menor = () => { try { return JSON.parse(sessionStorage.getItem('rascunho'))?.crianca === true; } catch { return false; } };
  n.ouve(podeOuvir(globalThis, CHAVES.OUVIDO === true) && !menor()); // if it cannot hear, the piece turns the microphone grey and explains on tap
  function microfone(liga) {
    fala.parar(); if (!liga) { const meio = ouve.porCima; ouve.desligar(); if (meio) retoma(); return; } if (pergunta || menor()) return n.escrever(true);
    if (sim) meiaHora.venceu(); if (['falando', 'pensando'].includes(n.peca.dataset.estado)) tocou(n.peca.dataset.estado); if (quer !== false) som.abrir(); tiraOuvir(); n.ler(false); ouve.ligar(true); // the browser asks for permission, and Privacy says where the voice goes: the founder's decision, 25 December
  }
  const tiraOuvir = () => n.peca.querySelectorAll('.nc-ouvir').forEach(e => e.closest('.nota').remove());
  /** It could not hear: he says why, and the person writes */
  function semOuvir(porque) {
    if (n.peca.dataset.estado === 'pensando') n.estado('parado'); tiraOuvir(); n.rascunho(''); if (porque === 'sem-ouvido') n.ouve(false);
    n.nota(el('p', { className: 'nc-ouvir' }, T.ouvir.falhas[porque] ?? T.ouvir.falhas.silencio));
  }

  /** The ceiling of the day is used up: he does not speak, and the page says why */
  async function descansa(ditos) {
    n.peca.querySelectorAll('.nc-teto').forEach(e => e.closest('.nota')?.remove()); const aviso = avisoDoTeto(T.teto, vai), falas = n.peca.querySelector('.nc-falas'), alto = () => { falas.scrollTop += aviso.getBoundingClientRect().top - falas.getBoundingClientRect().top - 8; }; n.nota(aviso); alto();
    const r = await leitura({ botao: Boolean(document.querySelector('.ct:not([hidden])')), caminhos: [location.pathname, window.openpolPainel?.janela()?.location.pathname ?? ''], ditos }); if (!aviso.isConnected) return;
    if (r === 'perigo') { pendente = ''; return calar(ditos[0]); } if (r === 'convida') { convidar(aviso, T.teto, vai); alto();
      // The light says goodbye once per page. With it open, the conversation folds away: it would say the same thing twice
      if (!despediu) { despediu = true; if (await projecao.pausa({ contatos: vai('contatos/'), doar: vai('doar/'), aoFechar: fala.parar })) { n.ler(false); n.escrever(false); } if (quer !== false && aviso.isConnected) fala.dizer('descansa'); } }
  }

  // ---------- the conversation ----------
  function ligar(turnos) {
    conversa = criarConversa({
      endereco, caminho: '/neocop', lingua, turnos, passos: true, cenas: true, querVoz: () => voz && som.aberto(), aqui: () => onde, aoSom: x => ritmo?.som(x),
      aoTexto(t, x) { duvida = ''; ritmo?.texto(t, x?.som, x?.cena); },
      aoMostrar(p) { if (p?.lugar === 'sos') { if (!livre) sinal([], conversa.turnos.at(-1)?.texto ?? '', true); return; } ritmo?.passo(p); }, // in the answer to the “No”, he does not ask again: the phone numbers are already in view
      aoAcabar({ motivo }) { meiaHora.usou(); if (semIA()) return; ritmo?.fim(); salvar(); if (motivo === 'limite') n.nota(T.falhas.limite); },
      aoFalhar({ codigo, texto, apagar: tira }) { ouve.desligar(); ritmo?.parar(); som.calar(); projecao.apagar(); if (tira) refazer(); n.estado('parado'); if (codigo === 'teto') return descansa([texto, ...conversa.turnos.filter(t => t.de === 'pessoa').map(t => t.texto)]); if (semIA()) return; n.nota(T.falhas[codigo === 'encerrada' ? 'limite' : codigo] ?? T.falhas.outra); }
    });
  }
  const novoRitmo = () => compasso({
    mostrar: t => { if (n.peca.dataset.estado !== 'falando') n.estado('falando'); dito = `${dito} ${t}`.slice(-600); n.ia(t); }, pressa: () => n.peca.hasAttribute('data-le'), falar: a => { porCima(); return som.tocar(a); }, leva: mao.leva, aoAcabar() { if (ouve.porCima) return; n.estado('parado'); if (!pergunta && !conversa.encerrada) ouve.voltar(); },
    // The light ends, he says so, and only then the page changes. On the way to help nobody waits: the light goes out at once
    async antes(p) { if (LUGARES[p.lugar]?.vai.startsWith('porta/')) { projecao.apagar(); return ''; } return await projecao.terminar() ? T.mostro : ''; },
    // The clip comes from YouTube, and its notice lives in Privacy, in every language: neocop-textos.test.js does not let it go missing. While it plays, NeoCOP does not speak. With the phone numbers in view, nothing is projected over them
    async projetar(c) { if (negada === null && c !== 'clipe' && await projecao.cena(c, { dito: conversa.turnos.filter(t => t.de === 'pessoa').map(t => t.texto) })) n.ler(false); }, // with the scene open, the conversation folds away: the caption is enough, and the scene gains its height
    depois: Object.assign(async () => { if (negada !== null) return ''; n.estado('parado'); n.ler(false); const volta = await projecao.clipe(); salvar(); return volta; }, { segura: c => c === 'clipe' }),
    async andar(p) { const r = await mao.passo(p); if (r.feito) n.conduzindo(true); },
    // The whole page is about to change: what is left to say crosses over. Nothing crosses to the Station: the conversation is erased.
    sair(p, falta) { if (LUGARES[p.lugar]?.vai.startsWith('porta/')) esquecer(); else { resto = falta; salvar(); } mao.abrir(p.lugar); }
  });
  /** Danger is read before everything. Certain: it opens at once, and no word leaves. When in doubt, the AI decides, from the whole conversation: nobody gets the alert because of a joke (the founder, 25 December) */
  function dizer(texto) { const { riscos: r, figura } = riscosDe(texto), g = figura ? 'talvez' : grau(texto) ?? (r.length ? 'talvez' : null); if (g === 'certo' || (g && pergunta)) return sinal(r, texto); duvida = g && !(figura && brincou) && negada === null ? texto : ''; if (pergunta) return pergunta.le(texto); if (sim && meiaHora.venceu()) n.pessoa(texto); if (!sim) return abre(texto); enviar(texto); }
  function enviar(texto, nega = false) { meiaHora.usou(); fechaOuvido(); livre = nega; conversa.parar(); if (negada !== null && !conversa.encerrada) ligar(comFones(conversa.turnos));
    ritmo?.parar(); som.calar(); projecao.apagar();
    if (voz) som.abrir(); mao.novaFala(); ritmo = novoRitmo(); n.estado('pensando'); onde = vista.aqui(); teclado(); conversa.dizer(texto);
  }
  /** The AI did not come, and there was a doubt: the list on the device decides. Whoever already said "No" in this conversation does not hear the question again */
  function semIA() { const t = duvida; duvida = ''; if (!t || pergunta) return false; pendente = ''; const { riscos, figura } = riscosDe(t); if (figura) porFalar(t); else sinal(riscos, t); return true; }
  /** Nothing changes the page in silence. A child: the fixed sentence and their path. Whoever speaks of dying: the phone numbers, at once. Everything else: he goes silent and asks, with the phone numbers in view. Another danger with the question open counts as a yes */
  function sinal(riscos, texto, daIA = false) { if (riscos.includes('crianca')) return crianca(); if (riscos.includes('crise')) return ajuda(['escuta', 'policia']); if (pergunta) return ajuda(); return calar(texto, daIA); }
  /** "I'll die of embarrassment" is a manner of speaking (porta/figura.js): it goes to the AI, which asks when in doubt (the founder, December 25). If the AI does not come, the page asks once */
  async function porFalar(texto) {
    ouve.desligar(); conversa?.parar(); ritmo?.parar(); som.calar(); projecao.apagar(); n.estado('parado'); const ids = ['escuta', 'policia'], eu = pergunta = { le: () => ajuda(ids) };
    let x; try { x = (await import('./perigo.js')).perguntarJeito({ aoSim: () => ajuda(ids), aoNao(foi) { if (pergunta !== eu) return; pergunta = null; brincou = true; x.peca.closest('.nota')?.remove(); dizer(`${texto}\n(${foi})`); } }); } catch { x = null; }
    if (pergunta !== eu) return; if (!x) return ajuda(ids); eu.le = x.le; n.nota(x.peca); x.peca.closest('.nc-falas').scrollTop = x.peca.closest('.nc-falas').scrollHeight;
  }
  async function calar(texto, daIA) {
    ouve.desligar(); conversa?.parar(); ritmo?.parar(); som.calar(); projecao.apagar(); n.apagar(); n.estado('parado'); tiraFones(); abrindo = null; apagado = true; apagar(); const eu = pergunta = { le: () => ajuda() }, falava = sim && voz; // before anything else, silence; the conversation goes out of sight
    let P; try { P = await import('./perigo.js'); } catch { P = null; } if (pergunta !== eu) return; if (!P) return perigo();
    const x = P.perguntar({ guia: vai('porta/#agora'), falava, aoSim: () => ajuda(), aoNao({ volta, agora, nao }) {
      if (pergunta !== eu) return; pergunta = null; negada = texto; apagado = false; tiraFones(); n.apagar(); prender(P); voz = quer = false; n.comSom(false);
      // The question and the “No” enter the conversation: the AI knows what the person answered, and replies to what they wanted to know
      if (!sim) { antes = comPergunta([{ de: 'pessoa', texto: [pendente, texto].filter(Boolean).join('\n').slice(-1500) }], agora); pendente = nao; for (const t of antes) n[t.de](t.texto); n.pessoa(nao); n.nota(volta); return abre(''); }
      ligar(comPergunta(daIA ? conversa.turnos : [...conversa.turnos, { de: 'pessoa', texto }], agora)); refazer(); n.pessoa(nao); n.nota(volta); enviar(nao, true);
    } }); eu.le = x.le; n.nota(x.peca); x.peca.closest('.nc-falas').scrollTop = 0;
  }
  /** The phone numbers right there, and the sentence that says where he is taking them. Only then the page changes: by the button, or by itself, once there was time to read. Whoever taps a number or writes stays where they are */
  async function ajuda(ids) {
    esquecer(); mao.novaFala(); const eu = pergunta = { le() {} }; let P; try { P = await import('./perigo.js'); } catch { P = null; } if (pergunta !== eu) return; if (!P) return perigo();
    const x = P.levar({ guia: vai('porta/#agora'), ids, aoIr: () => { if (pergunta === eu) perigo(); } }); eu.le = x.espere; n.nota(x.peca); x.peca.closest('.nc-falas').scrollTop = 0;
  }
  const comPergunta = (turnos, frase) => (turnos.at(-1)?.de === 'ia' ? [...turnos.slice(0, -1), { ...turnos.at(-1), texto: `${turnos.at(-1).texto}\n${frase}` }] : [...turnos, { de: 'ia', texto: frase }]);
  const prender = P => n.peca.querySelector('.nc-falas').before(P.fones(vai('porta/#agora')));
  async function crianca() {
    const para = vai('porta/#caminho'); esquecer(); mao.novaFala(); const eu = pergunta = { le() {} }; try { const { passagem } = await import('./perigo.js'); if (pergunta !== eu) return; n.nota(passagem(para)); await new Promise(ok => setTimeout(ok, 2600)); } catch { /* without the sentence, the path opens all the same */ } if (pergunta === eu) location.assign(para);
  }
  const tiraFones = () => n.peca.querySelector('.nc-falas').parentElement.querySelectorAll(':scope > .nc-fones').forEach(e => e.remove());
  /** After the “No”, the conversation goes on in writing only: the voice does not come back by itself, and the server still knows about the danger. The mark tells it the phone numbers have already appeared, and then he never says goodbye */
  const comFones = turnos => (negada === null ? turnos : turnos.map(t => ({ ...t, fones: true })));
  function perigo() { esquecer(); mao.novaFala(); mao.abrir('sos'); }
  /** Tapping him while he speaks: he goes quiet, and the conversation stays there */
  function tocou(agora) { if (sim) meiaHora.venceu(); if (pergunta) return; if (ouve.porCima) return corta(); if (agora === 'ouvindo') return ouve.desligar(); if (!sim) return cumprimenta(); meiaHora.usou(); if (['falando', 'pensando'].includes(agora)) { corta(); n.estado('parado'); if (!conversa.encerrada) ouve.voltar(); } }
  /** What he was saying ends here: the request is cancelled, and what he was still going to say does not come later, neither on the screen nor in the memory of the conversation */
  function corta() {
    const falta = ritmo?.falta.trim(); conversa.parar(); ritmo?.parar(); som.calar(); projecao.encerrar(); const l = conversa.turnos, u = l.at(-1);
    if (falta && u?.de === 'ia' && !conversa.encerrada && u.texto.endsWith(falta)) { const texto = u.texto.slice(0, -falta.length).trim(); ligar([...l.slice(0, -1), ...(texto ? [{ ...u, texto }] : [])]); }
    salvar(); // what he said stays on the screen: the sentence that had not arrived was never written
  }
  function esquecer() { fala.parar(); ouve.desligar(); conversa?.esquecer(); ritmo?.parar(); projecao.apagar(); som.calar(); som.fechar(); n.apagar(); apagar(); sim = false; apagado = true; pendente = ''; resto = []; pergunta = negada = null; livre = false; antes = []; abrindo = null; duvida = ''; brincou = false; tiraFones(); }
  /** Writes the stored lines again. What has not been said yet stays out: it appears when the voice gets there */
  function refazer(falta = '') { n.apagar(); conversa.turnos.forEach((t, i, l) => { const x = i === l.length - 1 && falta && t.texto.endsWith(falta) ? t.texto.slice(0, -falta.length) : t.texto; if (t.de === 'pessoa') n.pessoa(x); else if (x) n.ia(x); }); }
  const teclado = () => { if (!matchMedia('(pointer: fine)').matches && n.peca.contains(document.activeElement)) document.activeElement.blur(); };

  // ---------- from one page to the next ----------
  function salvar() { if (sim && !apagado) guardar({ turnos: comFones(conversa.turnos), voz, aberta: n.peca.hasAttribute('data-aberta'), resto, clipe: projecao.visto }, meiaHora.uso); }
  // The device may have slept: the count is made again when the person comes back, by any way
  const confere = () => { if (sim && !document.hidden) meiaHora.venceu(); }; document.addEventListener('visibilitychange', confere); addEventListener('focus', confere);
  addEventListener('pagehide', () => { ouve.desligar(); if (!resto.length) conversa?.parar(); salvar(); som.calar(); });
  addEventListener('pageshow', e => { if (e.persisted && sim) { const g = ler(); resto = []; if (g) { meiaHora.desde(g.quando); ligar(g.turnos); refazer(); n.estado('parado'); } else esquecer(); } }); // came back with the arrow: what counts is what is stored, and not what stayed in memory
  // On the Give page, someone tapped "I already gave": he says thank you and shows the way to the star. Nothing leaves the device, and in the middle of a line he does not interrupt himself
  addEventListener('openpol-doei', async e => {
    if (n.peca.dataset.estado !== 'parado' || pergunta || negada !== null || abrindo) return; const alto = quer !== false; if (alto) som.abrir(); // inside the tap
    abriu = !n.peca.hasAttribute('data-aberta'); n.ler(false); if (abriu) { const foco = document.activeElement; n.abrir(); n.escrever(false); foco?.focus({ preventScroll: true }); }
    const vindo = fala.dizer('jaDoei', { alto }), tela = await projecao.convite({ casa: e.detail?.casa, aoFechar: recolhe }); await vindo; if (!tela) recolhe();
  });
  // Someone going to SOS or to the Station may have a person nearby: the conversation is not left behind.
  function noSos(e) { if (e.target.closest?.('a[href*="porta/"]')) { apagado = true; apagar(); projecao.apagar(); ouve.desligar(); } }
  const g = guardado;
  if (!g) return;
  sim = true; meiaHora.desde(g.quando); quer = voz = g.voz; n.comSom(voz); if (voz) som.abrir(); ligar(g.turnos); if (g.aberta) { n.abrir(); teclado(); } refazer((g.resto ?? []).map(f => f.texto).join('')); if (g.turnos.some(t => t.fones)) { negada = ''; import('./perigo.js').then(P => { if (negada !== null && !n.peca.querySelector('.nc-fones')) prender(P); }, () => {}); } // the phone numbers stay at the top on the next page
  if (g.resto?.length) { mao.novaFala(); ritmo = novoRitmo(); n.estado('falando'); n.conduzindo(true); ritmo.continuar(g.resto); } salvar();
}

function alto() {
  let c = null, medidor = null, saida = null, toca = null, pausa = null;
  const calar = () => { const t = toca; toca = null; try { t?.stop(); } catch { /* already over */ } retomar(); };
  /** Goes silent in 100 milliseconds, without losing its place: retomar() continues from the same syllable */
  function pausar() { if (!c || pausa) return; let solta; const p = pausa = { espera: new Promise(ok => { solta = ok; }), solta }; const eu = c; saida.gain.cancelScheduledValues(eu.currentTime); saida.gain.setValueAtTime(saida.gain.value, eu.currentTime); saida.gain.linearRampToValueAtTime(0, eu.currentTime + .1); setTimeout(() => { if (pausa === p) eu.suspend().catch(() => {}); }, 120); }
  function retomar() { const p = pausa; pausa = null; if (!p) return; if (c) { c.resume().catch(() => {}); saida.gain.cancelScheduledValues(c.currentTime); saida.gain.setValueAtTime(saida.gain.value, c.currentTime); saida.gain.linearRampToValueAtTime(1, c.currentTime + .1); } p.solta(); }
  return {
    abrir() { try { c ??= new AudioContext(); if (!medidor) { medidor = c.createAnalyser(); medidor.fftSize = 512; saida = c.createGain(); medidor.connect(saida); saida.connect(c.destination); } c.resume().catch(() => {}); } catch { c = null; } },
    aberto: () => Boolean(c), calar, pausar, retomar, fechar() { calar(); c?.close().catch(() => {}); c = medidor = null; },
    /** aoComecar(segundos): the sound has started, and lasts this long */
    async tocar(audio, aoComecar) {
      while (pausa) await pausa.espera;
      if (!c) return false; if (c.state !== 'running') await Promise.race([c.resume().catch(() => {}), new Promise(ok => setTimeout(ok, 400))]); if (c?.state !== 'running') return false;
      let b; try { b = await c.decodeAudioData(Uint8Array.from(atob(audio), x => x.charCodeAt(0)).buffer); } catch { return true; } // a sound that cannot be read: the sentence is already written
      while (pausa) await pausa.espera; if (!c) return false; return new Promise(ok => { const no = c.createBufferSource(); no.buffer = b; no.connect(medidor); no.onended = () => { if (toca === no) toca = null; ok(true); }; toca = no; no.start(); aoComecar?.(b.duration); });
    },
    nivel() { if (!toca || !medidor) return 0; const l = new Float32Array(medidor.fftSize); medidor.getFloatTimeDomainData(l); return Math.min(1, Math.sqrt(l.reduce((s, x) => s + x * x, 0) / l.length) * 4); }
  };
}
