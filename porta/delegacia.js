// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Station: a conversation that shows help arriving. The window on the left, the scene on the right; on a phone, the scene sits on top.
// Everything lives in this page's memory. Danger read in what the person writes stops the simulation and hands over to app.js, which shows the contacts.
import { h, botao } from './tela.js';
import { icone } from '../design/pecas/icones.js';
import { criarJanela } from './janela.js';
import { criarCena } from './cena.js';
import { DENUNCIA, denunciaDe, roteiroDenuncia, roteiro, roteiroNegocio, andar, liso, casoDoNegocio, negocioDe, graveDe, GRAVES, emPerigo, respostaDe } from './simulacao.js';
import { criarVoz } from '../atendente/voz.js'; import { dupla } from './duplo.js'; import { jeito, foiJeito } from './figura.js';
import { SIGLA, num, virgulas } from '../idiomas/tr.js';
import S from './simulacao.pt.js';
import N from './negocio.pt.js';
import D, { SOZINHA } from './denuncia.js';
import { simbolo } from './simbolos.js';
import { trancasDe } from './trancas.js';

const PT = SIGLA === 'pt', naFrase = t => PT ? t.toLowerCase() : t, QUEM = { plantao: 'pessoa', detetive: 'busca', pericia: 'pericia', cartorio: 'documento', inteligencia: 'teia', guarda: 'guarda', relogio: 'prazo' };
const seloDe = async f => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await f.arrayBuffer()))].slice(0, 6).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase().replace(/(.{4})(?=.)/g, '$1 ');

/**
 * criarDelegacia({ ler, reconhecer, aoPerigo })
 *   ler(texto)         the risks in the sentence, in the order of app.js. Empty means nothing was found
 *   reconhecer(texto)  the closest situation, or null
 *   aoLado(lado)       'voce' or 'negocio': the top of the page and the real button change together
 *   contatos(tipo)     the phone numbers shown before a serious case: 'crianca', 'mulher', 'intima' or 'perigo'
 *   canais()           the country's official channels, for whoever wants to report today
 *   aoPerigo(riscos, texto)  the simulation has already stopped: show the contacts
 */
/** comIA: whoever builds the real AI (porta/ia.js), or nothing: then the Station answers with the rehearsal, and nothing leaves the device. */
/** crianca.vista: the page has marked a child's case. From then on nothing written here goes to the AI, not even after a touch, until the page closes. */
/** ouvir: our ear, { tem(), global(aoEnviar), texto(som), nota }, from app.js, or nothing: then the browser is the one listening, and the record button does not appear, because nobody would hear it */
/** neocop: NeoCOP's face and voice (porta/neocop.js), or nothing: then the live talk uses the browser's voice */
export function criarDelegacia({ ler, reconhecer, aoPerigo, contatos = () => null, aoLado = () => {}, aoGuia = () => {}, aoIA = () => {}, comIA = null, ouvir = null, neocop = null, quemSomos = '', canais = () => null, crianca = { vista: false } }) {
  let sim = null, pergunta = null, provas = [], perguntou = false, voz = null, negada = null, porFalar = '', soEscrita = false, perguntando = false, eraMudo = false, aSos = false, convidou = false, aberturas = 0, vezDoConvite = 0, relogio = null, lado = 'voce', ia = null, temNosso = null, vozNossa = false;
  const A = S.abre, titulo = h('h1'), frase = h('p'), exemplos = h('div.jn-exemplos', { role: 'group', 'aria-label': A.exemplos }), graves = GRAVES && h('details.dg-graves');
  const LADOS = ['voce', 'negocio', ...(DENUNCIA ? ['denuncia'] : [])], lados = LADOS.map(k => h('button', { type: 'button', 'data-lado': k, onclick: () => trocar(k) }, N.lado[k] ?? D.aba)), troca = h('div.dg-troca', { hidden: true });
  // The tabs live at the top of the window, outside the opening: they stay in view during the conversation too (the founder's decision, 25 December)
  // Two options in the switch, and Report in a button of its own, on the right (the founder, December 25). With it open, neither of the two is marked
  if (DENUNCIA) lados[2].classList.add('dg-denuncia'); const quem = h('p', { id: 'dg-lado' }, N.lado.pergunta);
  const topo = DENUNCIA ? h('div.dg-topo.dg-mais', quem, h('div.dg-lado', { role: 'group', 'aria-labelledby': 'dg-lado' }, h('div', lados.slice(0, 2))), lados[2], troca) : h('div.dg-topo', h('div.dg-lado', { role: 'group', 'aria-labelledby': 'dg-lado' }, quem, h('div', lados)), troca);
  // The Report tab: everything happens on this device. While it is open, the AI, the voice, the microphone and the files stay out, even with the server on
  const soAqui = () => lado === 'denuncia', simula = h('p.dg-simula', { hidden: true }, D.aviso), daDenuncia = h('div.dg-hoje', { hidden: true }, h('button.op-botao', { type: 'button', 'data-nao-cobrir': '', onclick: () => hoje() }, D.hoje)), olho = h('p.dg-olho', A.exemplos), convite = h('div.dg-convite', { role: 'status', hidden: true });
  const abertura = h('div.dg-abre', simula, convite, titulo, frase, daDenuncia, olho, exemplos, graves);
  /** With the person or with their business: the same conversation, with other examples and another scene */
  function virar(k) {
    lado = k; desistir(); if (soAqui() && voz) vivo(false); const deNegocio = k === 'negocio', a = soAqui() ? D.abre : deNegocio ? N.abre : A, casos = soAqui() ? D.casos : deNegocio ? N.casos : S.casos; simula.hidden = daDenuncia.hidden = !soAqui(); olho.textContent = a.exemplos ?? A.exemplos; if (graves) graves.hidden = soAqui(); jan.corretor(!soAqui()); titulo.textContent = a.titulo; frase.textContent = a.frase; lados.forEach((b, i) => b.setAttribute('aria-pressed', String(LADOS[i] === k)));
    exemplos.replaceChildren(...Object.entries(soAqui() ? D.toques : deNegocio ? N.toques : S.toques).filter(([id]) => casos[id] && id !== 'outro').map(([id, nome]) => h('button', { type: 'button', onclick: () => soAqui() ? denunciar(id, nome) : comecar(id, casos[id].exemplo) }, soAqui() && D.trancas && simbolo('tocar'), nome))); convidar();
    if (!soAqui()) graves?.replaceChildren(h('summary', GRAVES.botao), h('p', GRAVES.frase), h('div.jn-exemplos', { role: 'group', 'aria-label': GRAVES.titulo }, Object.entries(GRAVES[k].toques).map(([id, nome]) => h('button', { type: 'button', onclick: () => abrir(id) }, nome))));
    cena.vestir(soAqui() ? daCena('crime') : deNegocio ? N.casos.geral : null); cena.limpar(); aoLado(k); rotular(); jan.rever();
  }
  /** The person tapped the other tab. With the conversation under way, changing erases what they told: the screen asks first */
  function trocar(k) {
    if (k === lado) return desistir(); if (!sim && !pergunta && jan.vazia) return virar(k);
    const { p, sim: troque, nao } = N.lado.troca, fecha = () => { desistir(); lados[LADOS.indexOf(lado)].focus(); };
    troca.replaceChildren(h('p', { role: 'status' }, p), h('div', botao(nao, fecha, false, { 'data-nao-cobrir': '' }), botao(troque, () => { const fones = jan.temFixo || pergunta?.perigo; if (voz) vivo(false); lado = k; cenaNova(); document.body.removeAttribute('data-sem-contribuir'); if (fones) jan.fixar(contatos('voltou')); fecha(); }, false, { 'data-nao-cobrir': '' }))); // whoever has already seen the phone numbers does not lose them by changing
    troca.hidden = false; troca.querySelector('button').focus();
  }
  function desistir() { troca.hidden = true; troca.replaceChildren(); }
  const jan = criarJanela({ topo, abertura, quemSomos, aoEnviar: recebeu, aoParar: pausar, aoVivo: vivo, ateSegundos: () => ouvir?.segundos?.() ?? 300, podeJuntar: () => !soAqui(), podeGravar: () => !soAqui() && !!ouvir && temNosso !== false && !(crianca.vista || soEscrita || perguntando), podeVoz: () => !soAqui() && !(crianca.vista || soEscrita || perguntando) }), cena = criarCena({ aoPausar: () => sim?.pausado ? continuar() : pausar(), aoAdiantar: () => sim?.adiantar() });
  const el = h('div.dg', h('div.dg-cena', cena.el), h('div.dg-conversa', h('h1.so-leitor', S.janela.conversa), jan.el)); // the title is only for whoever listens to the page


  /** The live voice, if it is on right now */
  const vozViva = () => voz && voz.estado !== 'parada' ? voz : null, emVoz = t => { vozViva()?.chegou(`${t} `); };
  const falar = texto => { const f = jan.ia(texto); emVoz(texto); return f; };
  const escutar = () => { vozViva()?.acabou(); };
  const perguntar = (texto, lista, aoEscolher, porCima = false, mais = {}) => { const antes = porCima ? pergunta : null; if (texto) falar(texto); const responde = (k, dito) => { if (pergunta?.responde !== responde) return; pergunta = null; jan.semOpcoes(); if (dito) jan.pessoa({ texto: dito }); if (antes) { pergunta = antes; jan.opcoes(antes.lista, antes.responde); } aoEscolher(k); }; pergunta = { lista, responde, ...mais }; jan.opcoes(lista, responde); escutar(); };

  // ---------- the real AI, when there is one ----------
  /** What the screen says about itself changes with who answers: simulation with a case under way or without the AI; conversation with the AI the rest of the time, since before the first word */
  const rotular = () => { const ha = !soAqui() && !!ia?.atende(), viva = ha && !sim; el.classList.toggle('dg-viva', viva); aoIA(viva && ia.selo); jan.nota(soAqui() ? D.nota : ha && ia.nota); };
  virar('voce');
  const pronta = comIA && comIA({ jan, perguntar, escutar, aoGuia, aoMudar: () => rotular(), aoPerigo: (r, t) => sinal(r, t, 'ia'), aoEnsaio: t => ensaio(t), aoVer: (id, t) => id === 'sistema-parado' ? doNegocio(t) : (lado !== 'voce' && virar('voce'), comecar(id)),
    pedaco: (t, antes) => { const f = antes ?? jan.ia(); f.mais(t); return f; }, vozViva, vozDele: !!neocop?.criarVoz }).then(x => { ia = x; rotular(); }, () => { /* without it, the rehearsal */ });

  // ---------- what the person sends ----------
  async function recebeu({ texto, arquivos, audio, quadro = null }) {
    if (soAqui() && (audio || arquivos.length)) { if (!texto) return; audio = null; arquivos = []; } // only what was written gets in here
    if (audio && !texto && !quadro && ouvir && temNosso !== false && !crianca.vista && !soEscrita && !perguntando) return doAudio(audio);
    abertura.hidden = true; el.classList.add('dg-comecou');
    // Danger is read before anything else. If found, the simulation stops here, and what was attached leaves the memory.
    let riscos = []; try { riscos = texto ? ler(texto) : []; } catch { }
    if (!riscos.length && texto?.includes('🆘')) riscos = ['duvida'];
    if (riscos[0] === 'figura') { if (porFalar) riscos = []; else if (pergunta?.figura) return pergunta.denovo(); else return figura(texto, quadro); }
    if (!riscos.length && pergunta?.figura) return texto && (igual(texto) === igual(jeito().foi) || foiJeito(texto)) ? pergunta.responde('foi', texto) : pergunta.denovo();
    if (riscos.length) return sinal(riscos, riscos.includes('crianca') && (quadro || voz) ? '' : texto); // a child's voice has already left here to become text: the page forgets the sound and the words at once
    if (!quadro) jan.pessoa({ texto, arquivos, audio }); const novos = [...arquivos, ...(audio ? [new File([audio.blob], S.janela.juntar.som)] : [])]; provas.push(...novos);
    if (sim) return noMeio(texto, novos);
    // With the danger question open, only a clear no gets past here.
    if (pergunta?.perigo) { const k = texto ? pergunta.lista.find(([, nome]) => igual(nome) === igual(texto))?.[0] ?? emPerigo(texto) : null; return k ? pergunta.responde(k) : pergunta.denovo(texto); }
    if (pergunta && texto) { const k = resposta(texto); if (k) return pergunta.responde(k); }
    return contou(texto, novos, audio);
  }
  /** The recorded message becomes something the person said: the sound goes to our server, and the text comes back in view, inside the same frame. From there it follows the path of any sentence, with the danger read first */
  async function doAudio(audio) {
    abertura.hidden = true; el.classList.add('dg-comecou'); const quadro = jan.pessoa({ texto: '', arquivos: [], audio }), aberto = pergunta, segue = texto => recebeu({ texto, arquivos: [], audio, quadro }); if (aberto) jan.opcoes(aberto.lista, aberto.responde);
    await pronta; if (!ia?.pedir || !await nossoAberto()) return segue('');
    const manda = async () => { if (!quadro.parentElement || soAqui() || crianca.vista || soEscrita || perguntando) return; jan.avisar(S.janela.aoVivo.pensando); let texto = ''; try { texto = await ouvir.texto(audio.blob); } catch { /* no text: the person writes */ } if (!quadro.parentElement || soAqui() || crianca.vista || soEscrita || perguntando) return; jan.avisar(); if (texto) quadro.append(h('p', texto)); return segue(texto); };
    return ia.pedir(manda);
  }
  const nossoAberto = async () => !!ouvir && (temNosso ??= await ouvir.tem().catch(() => false).then(x => { if (!x) setTimeout(jan.rever); return x; }));
  async function contou(texto, novos, audio) { if (soAqui()) return ensaio(texto); await pronta; if (soAqui()) return; // changed tabs while the AI was loading: what was said does not go
    return texto && !crianca.vista && ia?.atende() ? ia.recebeu(texto) : ensaio(texto, novos, audio); }
  /** The rehearsed answers: everything on this device, without AI */
  function ensaio(texto, novos = [], audio = null) {
    if (soAqui()) return denunciar(denunciaDe(texto));
    if (texto && texto === negada && [null, undefined, 'outro', 'perseguicao'].includes(reconhecer(texto))) return parece(S.ia.parece); // they said there is no danger: nobody gets a made-up case about the threat they told of
    const g = texto && lado === 'voce' && graveDe(texto); if (g) return abrir(g, null);
    const id = texto && reconhecer(texto); if (id === 'perseguicao') return sinal(['perigo'], texto, 'ensaio'); // stalking has no light story: straight to the phone numbers
    if (texto && (id === 'sistema-parado' || (lado === 'negocio' && (!id || id === 'outro')))) return doNegocio(texto); if (id) { if (lado !== 'voce') virar('voce'); return comecar(id); }
    if (texto && perguntou) return comecar('outro');
    if (!texto) return parece(audio ? S.ia.audio : S.ia.arquivo(novos.length));
    perguntou = true; duvidar(texto, S.ia.duvida);
  }
  /** "Are you in danger now?" Without a clear answer it asks once more; the second time, it shows the phone numbers. The simulation only goes on after a no. */
  function duvidar(texto, fala, vez = 1, caso = '', outra = S.emPerigo.denovo) {
    perguntar(fala, [['perigo', S.ia.perigo, true], ['nao', S.ia.semPerigo]], k => { document.body.removeAttribute('data-sem-contribuir'); return k === 'perigo' ? perigo(['duvida'], texto) : caso ? contou(caso) : parece(S.ia.parece); });
    document.body.setAttribute('data-sem-contribuir', ''); // while the question is whether there is danger, nobody is invited to contribute
    Object.assign(pergunta, { perigo: true, denovo: dito => vez > 1 ? perigo(['duvida'], texto) : duvidar(texto, outra, vez + 1, dito && ![null, 'outro'].includes(reconhecer(dito)) ? dito : '') });
  }
  /** Wherever they come from (SOS, menu, Neo, link), the person sees the opening: both tabs, “I am in danger”, the examples and the field. A conversation under way goes on from where it is. The founder's decision, 25 December */
  function atender(k = 'voce') { if (sim || pergunta || !jan.vazia) return k !== 'voce' ? trocar(k) : undefined; abertura.hidden = false; el.classList.remove('dg-comecou'); if (lado !== k) virar(k); }
  /** They have seen the phone numbers and said that was not it. What they told goes back to the conversation, and help starts from there */
  function seguir(texto) { cenaNova(); abertura.hidden = true; el.classList.add('dg-comecou'); perguntou = true; jan.pessoa({ texto }); return contou(texto); }
  const parece = texto => perguntar(texto, Object.entries({ ...(lado === 'negocio' ? { ...N.toques, geral: S.toques.outro } : S.toques), ...(GRAVES && { graves: GRAVES.botao }) }), k => k === 'graves' ? osGraves() : k === 'sistema-parado' ? doNegocio('') : comecar(k));
  const osGraves = () => { const outro = lado === 'voce' ? 'negocio' : 'voce'; perguntar(GRAVES.frase, [...Object.entries(GRAVES[lado].toques), [outro, N.lado[outro]]], id => { if (id !== outro) return abrir(id); virar(outro); osGraves(); }); };
  /** A serious case. If its danger may be real, the phone numbers come before the story, and it only starts if the person asks. */
  function abrir(id, dito = GRAVES[lado].casos[id].exemplo) {
    const { antes } = (soAqui() ? D : GRAVES[lado]).casos[id], V = soAqui() ? D.antes : GRAVES.antes; if (!antes) return comecar(id, dito); if (antes === 'crianca') { crianca.vista = true; ia?.esquecer(); } abertura.hidden = true; el.classList.add('dg-comecou'); if (dito) jan.pessoa({ texto: dito });
    const fala = V[antes] ?? V.perigo, riscos = [antes === 'crianca' ? 'crianca' : 'duvida']; falar(fala); const fones = contatos(antes); const quadro = h('div.jn-antes', fones); if (fones) jan.por(quadro);
    perguntar('', [['perigo', V.agora, true], ['nao', V.ver]], k => { document.body.removeAttribute('data-sem-contribuir'); return k === 'perigo' ? perigo(riscos, '') : comecar(id, null, !dito); }); document.body.setAttribute('data-sem-contribuir', '');
    Object.assign(pergunta, { perigo: true, denovo: () => perigo(riscos, '') }); setTimeout(() => quadro.scrollIntoView?.({ block: 'nearest' }), 80);
  }
  const doNegocio = texto => { if (lado !== 'negocio') virar('negocio'); return comecar(casoDoNegocio(texto)); };
  /** Yes and no, spoken or written. It only counts when both meanings do not appear together. */
  const igual = t => liso(t).replace(/[\s\p{P}]+/gu, ' ').trim();
  const resposta = texto => pergunta ? pergunta.lista.find(([, nome]) => igual(nome) === igual(texto))?.[0] ?? respostaDe(texto, pergunta.lista.map(([k]) => k), pergunta.fecha) : null;
  async function noMeio(texto, novos) {
    const k = texto && resposta(texto); if (k) return pergunta.responde(k);
    falar(soAqui() ? D.ia.meio : novos.length && !texto ? S.ia.provas(novos.length) : S.ia.anotei); if (novos.length) await selar(novos); const l = pergunta; if (l) { jan.opcoes(l.lista, l.responde); escutar(); }
  }
  async function selar(l) { for (const f of l) { let s; try { s = await seloDe(f); } catch { continue; } if (!sim) return; jan.fato({ ico: 'pericia', titulo: S.equipes.pericia, texto: S.selado(f.name, s) }); } }
  // ---------- danger ----------
  /** "I'll die of embarrassment": asks once whether it was a manner of speaking (figura.js). They said it was: the conversation goes on, and from then on nobody asks again. Any other answer opens the phones */
  function figura(texto, quadro) {
    const j = jeito(), abre = () => { document.body.removeAttribute('data-sem-contribuir'); return perigo(['crise'], texto); }; abertura.hidden = true; el.classList.add('dg-comecou'); if (!quadro) jan.pessoa({ texto });
    perguntar(j.pergunta, [['foi', j.foi], ['crise', dupla().crise]], k => { if (k !== 'foi') return abre(); document.body.removeAttribute('data-sem-contribuir'); porFalar = `${texto} (${j.foi})`; return sim ? noMeio(porFalar, []) : contou(porFalar); }, !!sim);
    document.body.setAttribute('data-sem-contribuir', ''); Object.assign(pergunta, { figura: true, perigo: true, denovo: abre });
  }
  /** A sign of danger, read here or pointed out by the AI. In the live talk, he first stops speaking and asks in writing. Without voice, or when it is about a child or someone speaking of dying, the phone numbers open at once, as always */
  function sinal(riscos, texto, de = 'lista') {
    if (de === 'ia' && porFalar && texto === porFalar && !riscos.includes('crianca')) return; // already said it was a manner of speaking, about this same sentence
    if (riscos.includes('crianca') || riscos.includes('crise')) return perigo(riscos, texto); // whoever speaks of dying may say "no" sincerely: the phone numbers open at once
    if (de === 'ia' && texto === negada) return; // they already said it is not, about this same sentence: this answer stays in writing only, and the phone numbers are already pinned at the top
    if (!voz) return perigo(riscos, texto);
    calar(riscos, texto, de);
  }
  /** Whoever is threatening may be in the same room. The voice and the microphone stop before anything else, the conversation goes out of sight, and the phone numbers stay there, whatever the answer: the "no" may have been said under pressure */
  function calar(riscos, texto, de, vez = 1, fones = null) {
    if (vez === 1) { perguntando = true; vivo(false); parar(); if (crianca.vista) { perguntando = false; return; } jan.esconder(); jan.fixar(null); const l = contatos('parou'); fones = l && h('div.jn-antes', l); abertura.hidden = true; el.classList.add('dg-comecou'); }
    const C = S.calei, porEscrito = () => { soEscrita = true; perigo(riscos, texto, true); }; jan.ia(vez === 1 ? C.p : S.emPerigo.denovo);
    perguntar('', [['perigo', C.sim, true], ['nao', C.nao]], k => { document.body.removeAttribute('data-sem-contribuir'); return k === 'perigo' ? porEscrito() : seguePorEscrito(texto, de); });
    document.body.setAttribute('data-sem-contribuir', ''); Object.assign(pergunta, { perigo: true, denovo: () => vez > 1 ? porEscrito() : calar(riscos, texto, de, 2, fones) }); if (fones) jan.por(fones); // the question and the buttons on top, the phone numbers right below
  }
  /** The “No” only holds until the next sign. The conversation comes back into view and goes on in writing, with the emergency line and the listening line pinned at its top. The voice only comes back if the person turns it on again */
  function seguePorEscrito(texto, de) {
    perguntando = false; negada = texto; jan.mostrar(); jan.fixar(null); // said they are not in danger: the phone numbers get out of the way (the founder, December 25). "I'm in danger" stays in the top bar
    if (de === 'lista') jan.pessoa({ texto }); jan.ia(S.calei.volta); if (de !== 'ia') return contou(texto); // the AI's was already answered, and the answer came back into view
  }
  function perigo(riscos, texto, escrita = false) { perguntando = false; convidou = true; if (riscos.includes('crianca')) crianca.vista = true; if (soEscrita) document.body.setAttribute('data-sem-contribuir', ''); else document.body.removeAttribute('data-sem-contribuir'); if (voz) vivo(false); parar(); jan.apagar(); abertura.hidden = true; provas = []; perguntou = false; negada = null; porFalar = ''; ia?.esquecer(); aoPerigo(riscos, texto, escrita); }

  // ---------- the simulation ----------
  /** meu: the story is the person's own, not an example they tapped. Then the AI warns first that the case shown is made up */
  function comecar(id, dito, meu = !dito, sozinha = false) {
    desconvidar(); aSos = sozinha; const guardadas = provas; parar(); provas = guardadas; perguntou = false; abertura.hidden = true; el.classList.add('dg-comecou'); if (dito) jan.pessoa({ texto: dito });
    const deNegocio = lado === 'negocio'; cena.vestir(soAqui() ? daCena(id) : deNegocio ? negocioDe(id) : null); cena.limpar(); cena.comecar(); jan.ocupar(true); if (!sozinha) jan.foco(); const eu = sim = andar({ passos: soAqui() ? roteiroDenuncia(id, { meu, sozinha }) : meu ? avisado(deNegocio ? roteiroNegocio(id) : roteiro(id)) : deNegocio ? roteiroNegocio(id) : roteiro(id), aoPasso: passo, porLetra: voz ? 68 : 42 }); eu.caso = id; rotular();
    return eu.pronto.then(inteiro => { if (inteiro && sim === eu) { sim = null; jan.ocupar(false); rotular(); } });
  }
  // ---------- the Report ----------
  const daCena = id => ({ id, ...D.casos[id] });
  /** An example, tapped or picked by the sentence. If someone may be in danger right now, the phone numbers come first */
  const denunciar = (id, dito) => D.casos[id].antes ? abrir(id, dito ?? null) : comecar(id, dito);
  // The invitation: the tab is open and nobody touches anything. The AI offers, counts a few seconds in plain sight and opens a case. Any touch gives control back to the person.
  // Whoever has touched the field may be gathering the courage to write: it does not interrupt them. And the invitation comes only once
  const ESPERA = 9000, CONTA = 8000, menosMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches, daqui = ms => new Promise(ok => { const t = setTimeout(ok, ms); t.unref?.(); relogio = () => clearTimeout(t); });
  const aVista = () => !document.hidden && !abertura.hidden && !!abertura.getClientRects?.().length, livre = () => soAqui() && !!D.convite && !sim && !pergunta && jan.vazia && troca.hidden;
  async function convidar() {
    desconvidar(); if (convidou || !soAqui() || !livre()) return; const eu = vezDoConvite; await daqui(ESPERA); if (eu !== vezDoConvite || !livre()) return; if (!aVista()) return convidar();
    const C = D.convite, calmo = menosMovimento(), abre = () => { const id = SOZINHA[aberturas++ % SOZINHA.length]; return comecar(id, null, false, true); }; convidou = true;
    convite.replaceChildren(h('p', h('b', C.frase), ' ', calmo ? C.calmo : C.diz), h('div', botao(C.sim, abre, true, { 'data-nao-cobrir': '' }), botao(C.nao, () => desconvidar(), false, { 'data-nao-cobrir': '' }))); convite.style.setProperty('--conta', `${CONTA}ms`); convite.classList.toggle('dg-conta', !calmo); convite.hidden = false; jan.alto();
    if (calmo) return; await daqui(CONTA); if (eu === vezDoConvite && livre() && aVista()) abre();
  }
  function desconvidar() { vezDoConvite++; relogio?.(); relogio = null; convite.hidden = true; convite.replaceChildren(); }
  /** A tap, a key or the wheel. During the invitation: it goes quiet. In the case the AI opened: it stops, and the person decides. The button touched does what it always did */
  function tocou(ev) {
    const alvo = ev.target, dentro = s => alvo?.closest?.(s); if (!soAqui()) return;
    if (!convite.hidden) { if (!dentro('.dg-convite')) desconvidar(); } else if (!sim && !convidou) { if (dentro('.jn-campo')) convidou = true; convidar(); }
    if (!aSos || !sim || sim.pausado) return; aSos = false; if (dentro('button, a, summary')) return;
    const C = D.convite; sim.pausar(); cena.pausada(true); jan.ocupar(false); if (!pergunta) perguntar(C.seu, [['continuar', C.segue, true], ['outro', C.outro]], k => k === 'outro' ? cenaNova() : continuar());
  }
  for (const t of ['pointerdown', 'keydown', 'wheel']) document.addEventListener(t, tocou, { capture: true, passive: true });
  /** Whoever wants to report for real does not need to see the simulation */
  const osCanais = () => [h('h3', D.canais.titulo), h('p', D.canais.frase), canais()];
  function hoje() { desconvidar(); abertura.hidden = true; el.classList.add('dg-comecou'); const quadro = jan.por(h('section.jn-fim.jn-canais', !D.trancas && h('p.dg-simula', D.aviso), osCanais(), h('div.op-botoes', botao(D.canais.ver, () => cenaNova(), true)))); jan.ate(quadro); }
  const avisado = l => { const n = l.findIndex(p => p.t === 'ia'); return [...l.slice(0, n), { t: 'ia', texto: S.ia.parecido }, ...l.slice(n)]; };
  const passo = (p, sinal) => PASSOS[p.t]?.(p, sinal);
  let diaDe = 0;
  const PASSOS = {
    quando({ dia, hora }) { cena.quando(dia, hora); if (dia !== diaDe && dia > 1) jan.divisa(hora ? `${S.cena.dia(dia)}, ${hora}` : S.cena.dia(dia)); diaDe = dia; },
    etapa: ({ n }) => cena.etapa(n),
    ia: ({ texto }) => { falar(texto); },
    ocorrencia({ numero, titulo, hora }) { const O = S.ocorrencia; jan.fato({ ico: 'caso', titulo: O.titulo, classe: '.jn-ficha', dentro: h('dl', [[O.numero, numero], [O.caso, titulo], [O.hora, hora]].map(([a, b]) => h('div', h('dt', a), h('dd', b)))) }); },
    equipe({ qual, texto }) { cena.equipe(qual); jan.fato({ ico: QUEM[qual], titulo: S.equipes[qual], texto }); },
    provas: () => provas.length ? selar(provas) : undefined,
    pergunta: ({ qual, pedidos, caso }, sinal) => new Promise(ok => { sinal.addEventListener('abort', () => ok(), { once: true }); jan.ocupar(false); const segue = () => { if (sim?.pausado) { cena.pausada(false); sim.continuar(); } jan.ocupar(true); ok(); }; PERGUNTAS[qual](segue, pedidos ?? caso); }),
    // The business: what went down, what is lent and the way back home
    async caem({ pecas, texto }) { jan.fato({ ico: 'prazo', titulo: `${N.parou}: ${virgulas(...pecas.map(q => naFrase(N.pecas[q])))}`, texto, classe: '.jn-parou' }); await cena.caem(pecas); },
    limpo: () => { jan.fato({ ico: 'pericia', ...N.limpo }); },
    async empresta({ qual, texto }) { jan.fato({ ico: 'sabemos', titulo: N.emprestado(N.pecas[qual]), texto, classe: '.jn-resposta' }); await cena.empresta(qual); },
    volta: ({ qual }) => cena.volta(qual),
    recolhe: () => { cena.recolhe(); jan.fato({ ico: 'guardado', ...N.dados }); },
    async pedido({ para, texto }) { const selo = h('span.jn-selo', S.pedido.saiu); jan.fato({ ico: 'documento', titulo: S.pedido.para(S.destinos[para]), texto, classe: '.jn-pedido', dentro: selo }).dataset.para = para; await cena.pedido(para); },
    atraso({ para }) { jan.fato({ ico: QUEM.relogio, titulo: S.equipes.relogio, texto: S.comum.atraso(PT ? `${artigo(para)} ${naFrase(S.destinos[para])}` : S.destinos[para]) }); return cena.pedido(para); },
    async resposta({ para, texto }) { await cena.resposta(para); const s = jan.el.querySelector(`.jn-pedido[data-para="${para}"] .jn-selo`); if (s) { s.textContent = S.pedido.respondeu; s.classList.add('certo'); } jan.fato({ ico: 'sabemos', titulo: S.pedido.resposta(S.destinos[para]), texto, classe: '.jn-resposta' }); },
    virada: ({ texto }) => { jan.por(h('section.jn-virada', h('h2', GRAVES.virada), h('p', texto))); emVoz(texto); },
    diligencia: ({ texto }) => { jan.fato({ ico: 'busca', titulo: S.equipes.diligencia, texto }); return cena.diligencia(); },
    ronda: ({ texto }) => { jan.fato({ ico: 'vigia', titulo: S.equipes.ronda, texto }); return cena.ronda(); },
    gente: ({ n }) => cena.gente(n),
    denuncia({ qual, texto, tirou, fato, codigo, destino, n, gira }) {
      cena.denuncia(qual, codigo ?? n, gira); if (qual === 'retorno') { cena.tempo(D.retorno[n]); jan.divisa(D.retorno[n]); }
      ({ relato: () => jan.fato({ ico: 'documento', titulo: D.tirou.titulo, texto: D.tirou.texto(new Intl.ListFormat(SIGLA).format(tirou), fato) }), some: () => falar(texto), guarda: () => jan.fato({ ico: QUEM.guarda, titulo: S.equipes.guarda, texto }), foto: () => jan.fato({ ico: QUEM.pericia, titulo: S.equipes.pericia, texto }), separa: () => jan.fato({ ico: QUEM.detetive, titulo: S.equipes.detetive, texto, dentro: h('ul.jn-separa', D.casos[sim?.caso]?.separa.map(([k, t]) => h('li', h('b', `${D.separa[k]}: `), t))) }), rastro: () => jan.fato({ ico: QUEM.inteligencia, titulo: S.equipes.inteligencia, texto }),
        lacre: () => jan.fato({ ico: QUEM.cartorio, titulo: S.equipes.cartorio, texto }), chega: () => jan.fato({ ico: 'sabemos', titulo: destino, texto, classe: '.jn-resposta' }), volta: () => jan.fato({ ico: 'sabemos', titulo: D.volta.titulo, texto, classe: '.jn-resposta' }),
        quem: () => jan.fato({ ico: QUEM.detetive, titulo: D.quem.titulo, texto }), cobra: () => jan.fato({ ico: 'forca', titulo: D.cobra.titulo, texto }), retorno: () => jan.fato({ ico: 'vigia', titulo: S.equipes.ronda, texto }), fecho: () => {},
        tranca: () => { const T = D.trancas; return jan.fato({ ico: 'guardado', titulo: (gira ? T.gira : T.emperra)[n], texto: h('b', (gira ? T.nomes : T.faltam)[n]), classe: `.jn-tranca${gira ? '' : '.jn-emperrou'}`, dentro: texto && h('p', texto) }); } })[qual]();
    },
    fim(p) {
      cena.fechar(); aSos = false; if (p.denuncia && D.trancas) {
        const F = D.fim, fecho = jan.por(h(`section.jn-fim.jn-canais${p.aberta ? '.jn-aberto' : ''}`, h('h2', p.aberta ? F.aberto : F.titulo), h('p', p.aberta ? F.falta : F.frase), h('p', F.nasce), h('div.op-botoes', botao(F.outro, () => cenaNova(), true), h('a.op-botao', { href: '../casa/' }, F.ajudar)), p.meu && h('p.dg-simula', F.seu), osCanais())); return jan.ate(fecho);
      }
      if (p.denuncia) { const fecho = jan.por(h('section.jn-fim.jn-canais', h('h2', D.fim.titulo), h('p.dg-simula', D.fim.verdade), osCanais(), h('div.op-botoes', botao(D.fim.outro, () => cenaNova(), true), h('a.op-botao', { href: '../casa/' }, D.fim.ajudar)))); return jan.ate(fecho); }
      const F = S.fim, B = N.fim, numero = (n, nome) => h('li', h('b', num(n)), ' ', nome);
      jan.por(h('section.jn-fim', h('h2', F.titulo), h('ul', p.negocio ? [numero(p.minutos, B.minutos), numero(p.pecas, B.pecas), numero(p.dia, B.dias), numero(p.gente, B.gente)] : [numero(p.dia, F.dias(p.dia)), numero(p.equipes, F.equipes), numero(p.pedidos, F.pedidos(p.pedidos)), numero(p.gente, F.gente)]), trancasDe(p.id), h('div.op-botoes', botao(F.outro, () => cenaNova(), true), h('a.op-botao', { href: '../casa/' }, F.ajudar))));
    }
  };
  const artigo = para => ['plataforma', 'operadora', 'policia'].includes(para) ? 'A' : 'O';
  function mandar(pedidos, segue) {
    const I = S.ia, lista = [['pode', I.pode, true], ['ler', I.ler], ['nao', I.naoMande]], pede = (texto, l) => perguntar(texto, l, k => {
      if (k === 'pode') return segue();
      if (k === 'ler') { jan.por(h('div.jn-ler', pedidos.map(p => h('p', h('b', S.pedido.para(S.destinos[p.para])), ' ', p.texto)))); return pede('', [lista[0], lista[2]]); }
      pede(I.semSim, [lista[0], lista[1]]);
    }); pede(I.mandar(pedidos.length), lista);
  }
  const acabou = segue => perguntar(S.ia.acabou, [['sim', S.ia.sim, true], ['nao', S.ia.nao]], k => { if (k === 'sim') return segue(); falar(S.ia.fica); setTimeout(() => { if (sim) acabou(segue); }, 2600); }, false, { fecha: true });
  function emprestar(segue) {
    const I = N.ia, lista = [['pode', I.pode, true], ['ler', I.como], ['nao', I.nao]], pede = (texto, l) => perguntar(texto, l, k => {
      if (k === 'pode') return segue();
      if (k === 'ler') { jan.por(h('div.jn-ler', I.explica.map(x => h('p', x)))); return pede('', [lista[0], lista[2]]); }
      pede(I.semSim, [lista[0], lista[1]]);
    }); pede(I.emprestar, lista);
  }
  const devolver = segue => perguntar(N.ia.devolver, [['sim', N.ia.sim, true], ['nao', N.ia.ainda]], k => { if (k === 'sim') return segue(); falar(N.ia.fica); setTimeout(() => { if (sim) devolver(segue); }, 2600); });
  /** In the simulation too, nothing moves without the person's yes */
  function entregar(segue, caso) {
    const I = D.ia, lista = [['pode', I.pode, true], ['ler', I.ler], ['nao', I.nao]], pede = (texto, l) => perguntar(texto, l, k => {
      if (k === 'pode') return segue();
      if (k === 'ler') { jan.por(h('div.jn-ler', h('p', caso.fato), caso.separa.filter(([q]) => q !== 'opiniao').map(([q, t]) => h('p', h('b', `${D.separa[q]}: `), t)))); return pede('', [lista[0], lista[2]]); }
      pede(I.semSim, [lista[0], lista[1]]);
    }); pede(I.entregar, lista);
  }
  const PERGUNTAS = { entregar, mandar: (segue, pedidos) => mandar(pedidos, segue), acabou: segue => acabou(segue), emprestar, devolver };
  function pausar() { if (!sim && ia?.ocupada) return ia.parar(); if (!sim || sim.pausado) return; sim.pausar(); cena.pausada(true); jan.ocupar(false); if (!pergunta) perguntar(S.ia.parou, [['continuar', S.ia.continuar, true]], () => continuar()); }
  function continuar() { if (!sim?.pausado) return; if (pergunta?.lista[0][0] === 'continuar') { pergunta = null; jan.semOpcoes(); } cena.pausada(false); jan.ocupar(true); sim.continuar(); }
  function parar() { if (ia?.ocupada) ia.parar(); sim?.parar(); sim = pergunta = null; diaDe = 0; jan.semOpcoes(); jan.ocupar(false); cena.pausada(false); }
  /** From the start: another conversation, another scene */
  function cenaNova() { parar(); negada = null; porFalar = ''; perguntando = false; provas = []; perguntou = false; ia?.esquecer(); jan.apagar(); rotular(); virar(lado); abertura.hidden = false; el.classList.remove('dg-comecou'); jan.foco(); }

  // ---------- speaking live ----------
  // With the AI, a tap on the microphone is enough: the voice goes to our server or, if it fails, to the browser. The Privacy page speaks of both.
  // Without the AI, the browser does the listening, and if the sound is to leave the device the screen says where it goes and asks first.
  async function vivo(liga, licenca = false, trocou = false) { // switched: only who is listening changed, and the conversation goes on
    // In the Report no one listens. A child's case, confirmed danger or an unanswered question: the voice does not come back. Look again after each wait: the person may have changed tabs
    const naoPode = () => soAqui() || crianca.vista || soEscrita || perguntando; if (liga && naoPode()) return;
    if (liga && pronta && !ia) { await pronta; if (naoPode()) return; } // the AI was still loading: without it here, the rehearsal would be the one answering
    if (liga && ia?.pedir) { const vendo = nossoAberto(); if (!ia.ligada) return ia.pedir(() => vivo(true)); if (ouvir && temNosso === null) { jan.avisar(S.janela.aoVivo.pensando); await vendo; jan.avisar(); if (naoPode()) return; } licenca = true; }
    const nosso = !!(ouvir && temNosso && ia?.ligada); vozNossa = nosso;
    if (!liga) { voz?.parar(); voz = null; jan.aoVivo(false); rotular(); return; }
    if (neocop) jan.vestirVoz(neocop.rosto)?.som(() => voz?.nivel?.() ?? .5);
    // As on a phone call: while the AI speaks, the microphone only measures. If the person spoke over it, it goes silent now, and what was heard goes on as the person's turn. If it was nobody, it picks up where it stopped
    let guarda = null, falsos = 0, tocado = false; const larga = () => { guarda?.parar(); guarda = null; };
    const vigia = () => { if (!nosso || !eu.pausar || guarda || falsos >= 3) return; tocado = false; const g = guarda = ouvir.vigiar({ dito: eu.dito, aoVoz: () => { if (guarda !== g) return; eu.pausar(); jan.estadoDaVoz('ouvindo', ''); }, aoEnviar: () => { if (guarda === g) jan.estadoDaVoz('pensando'); },
      aoFalso: () => { if (guarda !== g) return; guarda = null; falsos++; if (tocado) return eu.calar(); jan.estadoDaVoz('falando'); eu.retomar(); vigia(); }, aoTexto: t => { if (guarda !== g) return; guarda = null; ouvir.lembrar(t); eu.calar(); } }); };
    voz?.parar(); const eu = voz = (neocop?.criarVoz ?? criarVoz)({ lingua: SIGLA, licenca, ...(nosso && { porCima: false, global: ouvir.global(() => { if (voz === eu) jan.estadoDaVoz('pensando'); }) }), aoEstado: e => { if (voz !== eu) return larga(); if (e === 'falando') vigia(); else larga(); jan.estadoDaVoz(e); }, aoParcial: t => { if (voz === eu) jan.estadoDaVoz('ouvindo', t); }, aoOuvir: t => { if (voz !== eu) return; falsos = 0; jan.estadoDaVoz('pensando', ''); if (eraMudo) { eraMudo = false; continuar(); } recebeu({ texto: t, arquivos: [], audio: null }); }, aoInterromper: () => { if (sim && !sim.pausado && !pergunta) { eraMudo = true; sim.pausar(); } else if (ia?.ocupada) ia.parar(); },
      aoFalhar: c => { if (voz !== eu) return; if (nosso && c === 'rede') { temNosso = false; vivo(false); return vivo(true, true, true); } if (c === 'sem-licenca') { vivo(false); return perguntar(S.janela.aoVivo.fora, [['aceito', S.janela.aoVivo.aceito, true], ['escrever', S.janela.aoVivo.escrever]], k => k === 'aceito' ? vivo(true, true) : jan.foco(), true); } if (c === 'silencio') { jan.estadoDaVoz('parada'); return jan.avisar(S.janela.aoVivo.silencio); } vivo(false); jan.avisar(S.janela.aoVivo.falha); } });
    if (ia?.ligada) rotular(); else jan.nota(nosso ? ouvir.nota : licenca && S.janela.aoVivo.nota); jan.avisar(); jan.aoVivo(true, () => { if (eu.estado === 'parada') { jan.avisar(); eu.comecar(); } else eu.parar(); }, () => { if (eu.estado === 'parada') { jan.avisar(); return eu.comecar(); } if (eu.estado !== 'falando') return eu.parar(); if (guarda?.falando) tocado = true; else eu.calar(); }); jan.estadoDaVoz('conectando', '');
    await eu.comecar(); if (voz !== eu || eu.estado !== 'ouvindo') return; if (!trocou && negada === null && !sim && !pergunta) { abertura.hidden = true; el.classList.add('dg-comecou'); falar(S.ia.oi); eu.acabou(); }
  }

  return {
    el, comecar, parar, virar, atender, seguir, /** The business was attacked: the same opening, with the second tab selected */ negocio: () => atender('negocio'), /** The Report tab, or the first one, in a language that does not have it yet */ denuncia: () => atender(DENUNCIA ? 'denuncia' : 'voce'), get lado() { return lado; }, foco: () => jan.foco(),
    /** Left this screen: the voice and the microphone go quiet, and the simulation waits */
    descansar() { desconvidar(); voz?.parar(); if (voz) { voz = null; jan.aoVivo(false); rotular(); } jan.calar(); if (ia?.ocupada) ia.parar(); if (sim && !sim.pausado) pausar(); },
    /** Back from the guide. If danger is what stopped everything, the conversation starts over clean */
    voltar() { if (!sim && !jan.el.querySelector('.jn-lista')?.children.length) cenaNova(); },
    apagar() { soEscrita = perguntando = false; voz?.parar(); voz = null; parar(); provas = []; ia?.esquecer(); jan.apagar(); }
  };
}
