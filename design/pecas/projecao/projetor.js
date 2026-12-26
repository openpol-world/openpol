// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What NeoCOP knows how to project. Whoever holds the conversation (chamado/neocop.js) calls only this file; the drawing and the texts load when the first scene opens.
//   const luz = projetor({ peca: n.peca, lingua: 'pt', raiz: '/openpol/' })
//   await luz.cena('pacto', { dito, aoFechar })     the scenes of light. `dito`: what the person said, only for "lugar" to find the country. It closes by itself at the end
//   await luz.clipe({ aoFechar })                   the official clip, in the YouTube player. While it plays, luz.aberta is 'clipe': NeoCOP neither speaks nor listens
//   await luz.convite({ casa, aoFechar })           after "I already gave": the star on GitHub and the steps for the account. `casa` is the address of the project
//   await luz.pausa({ contatos, doar, aoFechar })   the day's resources ran out. Without `doar`, there is no invitation at all
//   await luz.cena('endereco')                      the OpenPOL address, with the copy button. The page writes it (chamado/site.js), never the AI. Without a published site, it does not open
//   await luz.terminar()                            before changing the page: the scene goes to its best frame, the light returns to him, and the promise ends, in 3 seconds. With nothing open, at once
//   luz.fechar()  luz.aberta  await luz.frases()
// They all return true if they opened and false if it was not possible: the conversation goes on with no scene and no error. Only one at a time: the new one closes the one that was open.
// Rule: with someone telling of an attack, in danger, at SOS, at the Station and on the child's path, the caller does not project, and closes whatever is open with fechar(), which is immediate.
import { projetar } from './projecao.js'; import { CLIPE, TOCADOR } from '../../../voz/abertura/telao.js';
export const CENAS = { pacto: () => import('./cena-pacto.js'), semente: () => import('./cena-semente.js'), lugar: () => import('./cena-lugar.js'), voto: () => import('./cena-voto.js'), teia: () => import('./cena-teia.js'), caixa: () => import('./cena-caixa.js'), fronteira: () => import('./cena-fronteira.js') };
/** What the AI calls as a scene and is not a drawing: it is a card, with something to read and tap. It stays until the person closes it */
export const CARTOES = ['endereco'];
const SEM_RESPOSTA = 15000;
const el = (nome, props = {}, ...dentro) => { const e = Object.assign(document.createElement(nome), props); e.append(...dentro.filter(Boolean)); return e; };
/** The whole clip fits in the space above him. YouTube asks for 200 by 200 or more: it does not shrink below that. `moldura` and `legenda` add up around it */
export function medidaDoClipe({ largo, espaco }, { moldura = 8, legenda = 44, minimo = 200 } = {}) {
  const cabe = Math.min(largo - 24, 760) - moldura * 2, alto = Math.max(minimo, Math.min(cabe * 9 / 16, espaco - moldura - legenda)), l = Math.min(cabe, Math.max(minimo, alto * 16 / 9)); return { l: l + moldura * 2, a: alto + moldura + legenda };
}
/** The player says when the music ends. Only the notice that comes from its own address counts */
export const acabou = (origem, dado) => { if (origem !== TOCADOR) return false; try { const d = JSON.parse(dado); return (d.event === 'onStateChange' ? d.info : d.info?.playerState) === 0; } catch { return false; } };

export function projetor({ peca, lingua, raiz = '/' }) {
  let agora = null, vez = 0, abrindo = null; const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches, traz = async f => (await import(f)).default;
  const textos = () => traz(`./textos.${lingua}.js`);
  const espere = ms => new Promise(ok => setTimeout(ok, ms));
  /** Everything that can go wrong ends in false: a file that did not come, a graphics card that does not draw */
  const abre = (nome, prepara) => { const r = abrir(nome, prepara); abrindo = r; return r; };
  async function abrir(nome, prepara) {
    const minha = ++vez; fechar(true);
    try {
      const { aoFechar = () => {}, aoAbrir = () => {}, dura = 0, auge = 0, ...x } = await prepara(); if (minha !== vez || !peca.isConnected) return false;
      let relogio = 0, foco = null, solta; const acabou = new Promise(ok => { solta = ok; }), p = projetar(peca, { ...x, aoFechar() { clearTimeout(relogio); x.aoTirar?.(); if (agora?.p === p) agora = null; if (foco?.isConnected && !peca.querySelector('.pj')) foco.focus({ preventScroll: true }); solta(); aoFechar(); } });
      if (!p) return false; agora = { nome, p, auge, acabou }; if (dura) relogio = setTimeout(() => devolve(p), dura * 1000);
      // What has a button inside receives the keyboard, and gives it back when it closes. The scenes of light take nobody out of the writing field
      // Whoever is in the middle of a sentence stays in the field
      if (x.conteudo && !document.activeElement?.value) { foco = document.activeElement; peca.querySelector('.pj-fecha').focus({ preventScroll: true }); }
      aoAbrir(p); return true;
    } catch (erro) { peca.querySelectorAll('.pj').forEach(c => { if (!agora) c.remove(); }); console.info('A cena não abriu:', erro?.message ?? erro); return false; }
  }
  /** The light returns to him, and the ring opens for an instant */
  function devolve(p) { p.fechar({ volta: true }); if (quieto()) return; setTimeout(() => { if (!peca.isConnected) return; peca.toggleAttribute('data-recebe', true); setTimeout(() => peca.removeAttribute('data-recebe'), 1150); }, 1050); }
  /** It only ends with the screen empty and the light on him. A scene that has not reached its best frame goes straight to it: the person never waits in silence for more than 3 seconds. The clip and what is to be read wait for the person to close them */
  async function terminar() {
    await abrindo; const a = agora; if (!a) return;
    if (a.auge) { if (a.p.tempo < a.auge) await a.p.salta(a.auge); if (agora === a) devolve(a.p); }
    await a.acabou; if (!quieto()) await espere(700);
  }
  function fechar(troca = false) { if (!troca) vez++; agora?.p.fechar(); agora = null; }

  const cena = (nome, { dito = [], aoFechar } = {}) => (nome === 'endereco' ? endereco({ aoFechar }) : Object.hasOwn(CENAS, nome) ? abre(nome, async () => {
    const [c, frases, t] = await Promise.all([CENAS[nome](), traz(`./cenas.frases.${lingua}.js`), textos()]); let dados = {};
    // Without knowing the country, the light would be born in the wrong place: better not to project
    if (nome === 'lugar') { const onde = (await import('./paises.js')).paisEm(dito, lingua); if (!onde) throw new Error('a pessoa não disse o país'); dados = { onde }; }
    return { cena: c.default, dados, nome: frases[nome].mostra, fechar: t.fechar, aoFechar, dura: quieto() ? 10 : c.default.fim + 1.5, auge: quieto() ? 0 : Math.min(c.default.parada, c.default.fim) };
  }) : Promise.resolve(false));

  const clipe = ({ aoFechar } = {}) => (location.protocol === 'file:' ? Promise.resolve(false) : abre('clipe', async () => {
    const [{ clipe: C }, t] = await Promise.all([traz(`../../../voz/abertura/textos.${lingua}.js`), textos()]), lugar = el('div', { className: 'pj-video' }), caixa = el('div', { className: 'pj-clipe' }, lugar, el('p', {}, C.fonte)); let quadro = null, bate = 0, mudo = 0;
    const ouve = e => { if (e.source !== quadro?.contentWindow || e.origin !== TOCADOR) return; clearInterval(bate); clearTimeout(mudo); if (acabou(e.origin, e.data)) fechar(); };
    return { cena: null, conteudo: caixa, medida: medidaDoClipe, nome: C.titulo, fechar: C.fechar, aoFechar, aoTirar() { clearInterval(bate); clearTimeout(mudo); removeEventListener('message', ouve); },
      // Nothing comes from YouTube before this moment. The player only enters with the screen already standing: no effect passes over it. Whoever asks for less motion plays the video with their own hand
      aoAbrir(p) { setTimeout(() => {
        if (agora?.p !== p) return; quadro = el('iframe', { title: C.titulo, allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', referrerPolicy: 'strict-origin-when-cross-origin', src: `${TOCADOR}/embed/${CLIPE}?${quieto() ? '' : 'autoplay=1&'}playsinline=1&rel=0&hl=${lingua}&enablejsapi=1&origin=${encodeURIComponent(location.origin)}` });
        addEventListener('message', ouve); quadro.addEventListener('load', () => { let n = 0; clearInterval(bate); bate = setInterval(() => { if (++n > 40) return clearInterval(bate); quadro.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), TOCADOR); }, 250); }); lugar.append(quadro);
        mudo = setTimeout(() => { if (agora?.p === p) fechar(); }, SEM_RESPOSTA); // YouTube did not come: the screen closes, and the conversation goes on
      }, quieto() ? 0 : 1900); } };
  }));

  /** The drawing above, what he has to say below, on the same screen of light */
  const papel = (h, ...x) => el('div', { className: 'pj-papel' }, el('h2', {}, h), ...x), cartaz = ({ largo, espaco }) => ({ l: Math.min(largo - 24, 560), a: Math.max(230, Math.min(espaco, 560)) });
  const vai = (texto, href, cheio, fora) => el('a', { className: `op-botao${cheio ? ' cheio' : ''}`, href, ...(fora && { target: '_blank', rel: 'noreferrer noopener' }) }, texto);
  const convite = ({ casa, aoFechar } = {}) => abre('convite', async () => {
    const [c, t, S] = await Promise.all([import('./cena-estrela.js'), textos(), traz(`../../../chamado/sem-conta.${lingua}.js`)]), C = S.criar;
    return { cena: c.default, nome: '', fechar: t.fechar, aoFechar, medida: cartaz, conteudo: papel(t.convite.h, el('p', {}, S.doar), casa && el('div', { className: 'pj-botoes' }, vai(C.projeto, casa, true, true)), el('details', {}, el('summary', {}, C.h), el('p', {}, `${C.p} ${C.idade}`), el('ol', {}, ...C.passos.map(x => el('li', {}, x))), vai(C.botao, 'https://github.com/signup', false, true))) };
  });
  const endereco = ({ aoFechar } = {}) => abre('endereco', async () => {
    const [c, t, P, M, X] = await Promise.all([import('./cena-estrela.js'), textos(), import('../../../chamado/site.js'), traz(`../../../chamado/mais.${lingua}.js`), traz(`../../../chamado/contribuir.${lingua}.js`)]), nosso = P.endereco(X); if (!nosso) throw new Error('o site ainda não tem endereço');
    return { cena: c.default, nome: '', fechar: t.fechar, aoFechar, medida: ({ largo, espaco }) => ({ l: Math.min(largo - 24, 560), a: Math.max(230, Math.min(espaco, 400)) }), conteudo: papel(M.contatos.site, nosso) };
  });
  // Whoever was attacked comes before the invitation: on a small screen, the end of the text stays hidden
  const pausa = ({ contatos, doar, aoFechar } = {}) => abre('pausa', async () => {
    const [c, t, { teto: P }] = await Promise.all([import('./cena-pausa.js'), textos(), traz(`../../../chamado/neocop.${lingua}.js`)]);
    return { cena: c.default, nome: '', fechar: t.fechar, aoFechar, medida: cartaz, conteudo: papel(t.pausa.h, el('p', {}, P.p), contatos && el('p', {}, el('a', { href: contatos }, P.contatos)), doar && el('p', {}, P.convite), doar && el('div', { className: 'pj-botoes' }, vai(P.botao, doar, true))) };
  });
  return { cena, clipe, convite, pausa, terminar, fechar: () => fechar(), frases: textos, get aberta() { return agora?.nome ?? null; } };
}
