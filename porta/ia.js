// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The real AI inside the Station window. Loaded only when the conversation has an address (atendente/endereco.js); without it, the Station keeps its rehearsed answers.
// Nothing leaves the device before the person sends it. The danger is read here before the words leave, and whatever the AI points out as danger leads to the same phones.
import { h, botao } from './tela.js';
import { porAssunto, fraseViva } from './cartoes.js';
import { VOZ } from './simulacao.js';
import { criarConversa, estaAberta } from '../atendente/conversa.js';
import { onde } from '../modulos/onde.js';
import { SIGLA } from '../idiomas/tr.js';
import S from './simulacao.pt.js';

const LENTA = 8000;

/**
 * criarIA({ endereco, jan, perguntar, pedaco, vozViva, vozDele, escutar, aoPerigo, aoGuia, aoVer, aoEnsaio, aoMudar })
 *   perguntar(texto, lista, aoEscolher)  the Station's question with buttons
 *   pedaco(texto, primeiro)   a piece of what the AI says, for the screen; returns the line, so it can be removed
 *   vozViva()                 the live voice, if it is on right now, or null
 *   vozDele                   live mode uses NeoCOP's voice, made by ElevenLabs
 *   escutar()                 the AI has finished speaking: it is the person's turn
 *   aoPerigo([risco], texto)  opens the phones, like the button
 *   aoGuia()                  the phones and steps, without saying there is danger
 *   aoVer(situacao, texto)    shows the simulation of this case
 *   aoEnsaio(texto)           the AI did not come: the rehearsed answer
 *   aoMudar()                 the conversation went on or off: what is written on the screen changes along with it
 */
export async function criarIA({ endereco, jan, perguntar, pedaco, vozViva = () => null, vozDele = false, escutar, aoPerigo, aoGuia, aoVer, aoEnsaio, aoMudar }) {
  const [{ default: C }, { cartaoDe, riscoDo, acabou, recomeca }] = await Promise.all([import('../conversar/textos.pt.js'), import('../conversar/regras.js')]), V = S.viva, D = vozDele && VOZ;
  let estado = 'nova', conversa = null, falaAtual = null, lenta = 0, ver = null, dita = '', pendente = '', vistos = new Set(), falada = null, emSom = null, guardados = null, espera = null, jaVendo = null;
  /** The country can change in the middle of the conversation: each request carries the one chosen now */
  const buscar = (u, o = {}) => fetch(u, o.body ? { ...o, body: JSON.stringify({ ...JSON.parse(o.body), pais: onde() }) } : o);
  const quieta = () => { clearTimeout(lenta); jan.avisar(); jan.ocupar(false); };

  /** The conversation starts with whatever the person sends, with no card and no yes button (the founder's decision, December 25). That it is an AI, the badge at the top says from the start; where the words go, the line at the foot and the Privacy page */
  async function comecar(texto) {
    pendente = [pendente, texto].filter(Boolean).join('\n').slice(-1500); if (estado === 'abrindo') return;
    estado = 'abrindo'; aoMudar(); jan.ocupar(true); const aberta = await (jaVendo ?? estaAberta({ endereco })), x = espera; espera = jaVendo = null; if (estado !== 'abrindo') return; const t = pendente; pendente = '';
    if (!aberta) return falhou({ codigo: 'fechada', texto: t });
    estado = 'aceita'; conversa = nova(); if (t) dizer(t); else quieta(); x?.depois();
  }
  const nova = turnos => criarConversa({ endereco, lingua: SIGLA, pais: onde(), buscar, turnos, querVoz: () => !!emSom, aoSom, aoTexto, aoMostrar, aoAcabar, aoFalhar: falhou });
  /** The server silences the voice for the rest of the conversation after a danger. If the voice is still on, it is because the person said there is none. Whoever said yes goes on in writing only, and the AI still knows about the danger: a denied danger stops counting, and only a new one silences again. Anything about a child erases everything and never gets here */
  function liberar() { const l = conversa.turnos, em = t => !['nenhum', 'crianca', undefined].includes(t.tela?.perigo); if (!conversa.encerrada && l.some(em) && !l.some(t => t.tela?.perigo === 'crianca')) conversa = nova(l.map(t => em(t) ? { ...t, tela: { ...t.tela, perigo: 'nenhum' } } : t)); }
  function dizer(texto) {
    dita = texto; falaAtual = ver = null; falada = vozViva(); emSom = D ? falada?.resposta?.() ?? null : null; if (emSom) liberar(); guardados = []; // the sound is only requested if the person is in live mode
    clearTimeout(lenta); jan.ocupar(true); lenta = setTimeout(() => { if (!falaAtual) jan.avisar(C.demora); }, LENTA); return conversa.dizer(texto);
  }
  function aoTexto(t, { som } = {}) { if (!falaAtual) { clearTimeout(lenta); jan.avisar(); } falaAtual = pedaco(t, falaAtual); if (guardados) guardados.push([t, som]); else falar(t, som); }
  // The screen shows the sentence at once; the voice waits. Only at the end of the answer does the page know if there is danger, and whoever threatens may be in the same room.
  // The voice is let go by the first of these three: the screen with no danger, a sound with audio (the server only sends it after reading everything) or the end with no danger. Danger, error, interruption or a child: what was kept is thrown away.
  function falar(t, som) { if (falada && vozViva() === falada) (emSom ? emSom.texto(t, som) : falada.chegou(t)); }
  function soltar() { const g = guardados ?? []; guardados = null; for (const [t, som] of g) falar(t, som); }
  function jogarFora() { guardados = []; falada = null; }
  function aoSom(s) { if (s.audio && !s.falhou) soltar(); emSom?.som(s); }
  function aoMostrar(tela) {
    if (tela.perigo && tela.perigo !== 'nenhum') { jogarFora(); vozViva()?.parar(); } else soltar(); // whoever threatens may be in the same room: no voice, not even the browser's
    const risco = riscoDo(tela.perigo); if (risco) return aoPerigo([risco], dita);
    const c = cartaoDe(tela), marca = JSON.stringify([tela.situacao, tela.passo, c?.ids]); if (!c || vistos.has(marca)) return; vistos.add(marca); ver = c.nome ? tela.situacao : null;
    const passo = p => [fraseViva(h('b'), () => p.acao), p.porque && h('p', p.porque)];
    jan.por(h('section.jn-passos', c.passos.length > 0 && h('h2', c.passos.length > 1 ? C.cartao.passos : C.cartao.passo), c.passos.length > 1 ? h('ol', c.passos.map(p => h('li', passo(p)))) : c.passos.map(passo), c.ids.length > 0 && porAssunto([[C.cartao.contatos, c.ids]])));
  }
  function aoAcabar({ motivo }) {
    quieta(); if (motivo === 'crianca') { jogarFora(); vozViva()?.parar(); emSom?.fim(); return aoPerigo(['crianca'], dita); } soltar(); emSom?.fim(); if (motivo !== 'vez') return falhou({ codigo: motivo, texto: '' });
    const id = ver, t = dita; if (id) perguntar('', [['ver', V.ver]], () => aoVer(id, t)); else escutar();
  }
  function falhou({ codigo, texto, apagar }) {
    quieta(); jogarFora(); emSom?.fim(); if (apagar) falaAtual?.el.remove(); falaAtual = null; const fim = acabou(codigo), frase = C.falhas[codigo] ?? C.falhas.outra;
    if (codigo === 'longa') return perguntar(frase, [['guia', V.telefones]], aoGuia);
    if (fim) { estado = 'fora'; aoMudar(); }
    perguntar(`${frase} ${V.volta}`, [!fim && texto && ['tentar', C.tentar, true], recomeca(codigo) && ['outra', C.recomecar, true], texto && ['ensaio', V.naoAceito, fim], ['guia', V.telefones]].filter(Boolean), k => k === 'tentar' ? dizer(texto) : k === 'outra' ? outra(texto) : k === 'ensaio' ? aoEnsaio(texto) : aoGuia());
  }
  /** Another conversation, from scratch: the AI does not remember the previous one */
  function outra(texto) { conversa?.esquecer(); vistos = new Set(); estado = conversa ? 'aceita' : 'nova'; aoMudar(); if (texto) dizer(texto); else escutar(); }
  return {
    /** On: what the person says goes to the AI. Before the first line, or after a drop, it does not */
    get ligada() { return estado === 'aceita' || estado === 'abrindo'; }, get ocupada() { return estado === 'abrindo' || !!conversa?.ocupada; },
    /** Does this line belong to the AI? When it is down, the Station answers on its own */
    atende: () => estado !== 'fora', nota: V.nota, selo: V.selo,
    /** The microphone opens the conversation without a single word yet. depois(): it can listen now */
    pedir(depois) { if (estado === 'aceita') return depois(); espera = { depois }; if (estado === 'abrindo') return; jaVendo = estaAberta({ endereco }); return comecar(''); },
    recebeu(texto) { return estado === 'aceita' ? dizer(texto) : comecar(texto); },
    parar() { if (estado === 'abrindo') { estado = 'nova'; pendente = ''; espera = null; aoMudar(); } jogarFora(); conversa?.parar(); quieta(); if (conversa?.encerrada === 'crianca') aoPerigo(['crianca'], dita); },
    /** Nothing is left behind: someone else may be on the device */
    esquecer() { clearTimeout(lenta); conversa?.esquecer(); conversa = falaAtual = ver = null; dita = pendente = ''; vistos = new Set(); falada = emSom = guardados = espera = jaVendo = null; const era = estado; estado = 'nova'; if (era !== 'nova') aoMudar(); }
  };
}
