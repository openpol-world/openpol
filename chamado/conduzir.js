// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's hand: takes the name of a place and brings the screen there. Opens in the existing panel, scrolls to the passage and highlights it.
import { lugarCerto } from '../atendente/neocop.js';
import { ABREM, existeEm } from './abrem.js';
import { abasDe } from './olhos.js';

export function rumo(id, { aqui, base, painel = false, socorro = false }) {
  const l = lugarCerto(id); if (!l) return null;
  const casa = new URL(base, aqui), url = new URL(l.vai === './' ? './#inicio' : l.vai, casa);
  if (url.origin !== casa.origin || !url.pathname.startsWith(casa.pathname)) return null;
  const pasta = url.pathname.slice(casa.pathname.length), nua = s => s.replace(/index\.html$/, '');
  const lingua = casa.pathname.match(/\/(\w\w)\/$/)?.[1] ?? 'en'; if (!existeEm(pasta, lingua)) return socorro ? null : { como: 'sai', url: new URL(`../${l.vai}`, casa), ponto: url.hash.slice(1) }; // it exists only in English
  if (socorro && !['porta/', 'ponte/', 'contatos/'].includes(pasta)) return null; // whoever is telling us about an attack is not taken away from the Station
  if (nua(new URL(aqui).pathname) === url.pathname) return { como: 'aqui', url, ponto: url.hash.slice(1) };
  return { como: painel && !l.pagina && ABREM.includes(pasta.slice(0, -1)) ? 'painel' : 'sai', url, ponto: url.hash.slice(1) };
}
const pedaco = (doc, ponto) => doc.getElementById(ponto) ?? (/^\d$/.test(ponto) ? doc.querySelector('.ch-plano') : null);
const TOQUES = ['pointerdown', 'wheel', 'keydown'], ESPERA = 6000;

export function conduz({ peca = null, aoSair = () => {}, aoSoltar = () => {}, aoVer = () => {} } = {}) {
  const casa = document.documentElement, painel = window.openpolPainel ?? null, socorro = document.body.classList.contains('op-porta'), ouvidos = new WeakSet();
  const aqui = () => (painel ? new URL(painel.minha, location.origin).href : location.href), base = painel?.raiz ?? new URL(casa.dataset.base ?? (document.body.dataset.cena !== undefined ? '../../' : '../'), location.href).href;
  let vez = 0, daPessoa = false, marcado = null, andando = null;
  const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches, limpa = () => { marcado?.classList.remove('ch-mostra'); marcado = null; };
  function soltar() { vez++; andando?.scrollBy({ top: 0, behavior: 'instant' }); andando = null; if (daPessoa) return; daPessoa = true; aoSoltar(); }
  const tocou = e => { if (!peca?.contains(e.target)) soltar(); };
  const ouve = doc => { if (!doc || ouvidos.has(doc)) return; ouvidos.add(doc); aoVer(doc); for (const t of TOQUES) doc.addEventListener(t, tocou, { capture: true, passive: true }); };
  ouve(document); painel?.leva(peca);
  addEventListener('openpol-painel', () => { try { ouve(painel.janela()?.document); } catch { } });

  async function chega(janela, url, ponto, minha) {
    for (const fim = performance.now() + ESPERA; performance.now() < fim; await new Promise(ok => setTimeout(ok, 60))) {
      if (minha !== vez) return null; const w = janela(); let doc = null; try { if (w.location.pathname === url.pathname) doc = w.document; } catch { }
      if (!doc || doc.readyState === 'loading') continue; ouve(doc); const alvo = ponto ? pedaco(doc, ponto) : doc.body; if (alvo?.getClientRects().length) return { w, alvo };
    }
    return null;
  }
  async function abrir(id) {
    if (!lugarCerto(id)) return { feito: false, porque: 'fora da lista' };
    if (daPessoa && id !== 'sos') return { feito: false, porque: 'a pessoa está no controle' };
    const r = rumo(id, { aqui: aqui(), base, painel: Boolean(painel), socorro }); if (!r) return { feito: false, porque: 'a pessoa está na Delegacia' };
    const minha = ++vez; limpa();
    if (r.como === 'sai') { aoSair(id); location.assign(r.url.href); return { feito: true, sai: true }; }
    if (r.como === 'painel') painel.mostrar(r.url.href); else { await painel?.fechar(); if (minha !== vez) return { feito: false, porque: 'a pessoa está no controle' }; if (r.ponto && location.hash !== r.url.hash) location.hash = r.url.hash; }
    const x = await chega(() => (r.como === 'painel' ? painel.janela() : window), r.url, r.ponto, minha); if (!x) return { feito: minha === vez && r.como === 'painel', porque: minha === vez ? 'o trecho não apareceu' : 'a pessoa está no controle' };
    const { w, alvo } = x, behavior = calmo() ? 'instant' : 'smooth'; andando = w;
    if (!r.ponto || r.ponto === 'inicio') { w.scrollTo({ top: 0, behavior }); return { feito: true, sai: false }; }
    alvo.classList.add('ch-mostra'); marcado = alvo; const vai = como => alvo.scrollIntoView({ behavior: como, block: alvo.offsetHeight > w.innerHeight * .7 ? 'start' : 'center' }); vai(behavior);
    for (const ms of [900, 2200]) setTimeout(() => { if (minha !== vez || !alvo.isConnected) return; const { top, bottom } = alvo.getBoundingClientRect(); if (top < -4 || (top > w.innerHeight * .5 && bottom > w.innerHeight)) vai(behavior); }, ms);
    return { feito: true, sai: false };
  }
  const quer = id => rumo(id, { aqui: aqui(), base, painel: Boolean(painel), socorro }), leva = p => p?.lugar !== undefined && quer(p.lugar)?.como === 'sai';
  async function andar(p) {
    if (p?.lugar !== undefined) return abrir(p.lugar); if (daPessoa) return { feito: false, porque: 'a pessoa está no controle' };
    if (p?.faz === 'aba') { const doc = painel?.janela()?.document ?? document, a = abasDe(doc).find(a => a.hash === `#${p.aba}`); if (!a) return { feito: false, porque: 'não há esta aba' }; vez++; limpa(); a.click(); return { feito: true, sai: false }; }
    if (!painel?.janela()) return { feito: false, porque: 'não há painel aberto' };
    if (p?.faz === 'expandir' || p?.faz === 'recolher') { const feito = painel.mudar(p.faz === 'expandir' ? 'inteiro' : 'recolhido'); return { feito, sai: false, ...(!feito && { porque: 'a página já cabe inteira na aba' }) }; }
    if (p?.faz === 'fechar' || p?.faz === 'voltar') { vez++; limpa(); if (p.faz === 'fechar') await painel.fechar(); else await painel.umPasso(); return { feito: true, sai: false }; }
    return { feito: false, porque: 'passo desconhecido' };
  }
  async function passo(p) {
    const foco = peca?.contains(document.activeElement) ? document.activeElement : null, r = await andar(p); if (!foco || r.sai) return r;
    const devolve = () => { if (!daPessoa && foco.isConnected && !peca.contains(document.activeElement)) foco.focus({ preventScroll: true }); }; devolve(); for (const ms of [120, 500]) setTimeout(devolve, ms); return r;
  }
  return { abrir, passo, leva, soltar, novaFala: () => { daPessoa = false; }, livre: () => !daPessoa };
}
