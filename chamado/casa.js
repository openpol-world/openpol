// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The house by fronts: what can be seen already, what is missing and where to start. The address (#forja) leads straight there.
import { $, el, T, FRENTES, icone, sala, roda, cartao, calmo, juntarGente, lingua, noPainel, botao, fora, janela, noProjeto, perguntaAntes, asMissoes, temImprensa } from './comum.js';
import R from './recursos.pt.js';
import { QUEM } from './quem.js';
import { convidaPais } from './convida.js';
import { todas } from './tarefas.js';
import { PORTAS } from './portas.js';
import { GRUPOS, grupo, grupoDe } from './grupos.js';
import { acender } from './seis.js';
const fala = R.lang.slice(0, 2) === lingua ? {} : { lang: R.lang, dir: 'ltr' }, dia = q => new Date(`${q}T12:00Z`).toLocaleDateString(`${fala.lang ?? document.documentElement.lang}-u-nu-latn`, { dateStyle: 'long', timeZone: 'UTC' }), diz = x => x[R.lang.slice(0, 2)] ?? x.en;
const gente = QUEM.length > 0 && el('section.op-bloco', { id: 'gente', tabindex: '-1', ...fala }, el('h2', R.quem.h), el('p.op-suave', R.quem.p), el('div.op-blocos', QUEM.map(q => el('div.op-bloco', { style: '--l:4' }, el('h3', q.apelido), el('p', diz(q.cuida)), q.recado && [el('p.op-suave', diz(q.recado)), el('p.op-nota', R.quem.recado(dia(q.quando)))]))));
const aoRedor = [convidaPais(), gente || '']; // in the tab, after the fronts: there the chosen one comes right below the map
const MAPA = { teia: 'teia', guarda: 'contrainteligencia' };
const t = T.casa, I = PORTAS[lingua]?.ideia, nav = $('.op-seis') ?? el('nav.op-atalhos.ch-frentes', { 'aria-label': t.frentes, style: '--n:6' }, FRENTES.map(f => el('a', { href: `#${f.id}` }, icone(f.icone), el('span', f.nome))));
const irmas = f => { const g = grupo(f.id, lingua, FRENTES); return g && g.abas.length > 1 ? g : null; }, irma = a => el('a', { href: `#${a.id}`, 'aria-current': a.aberta && 'page' }, a.nome);
const abas = f => { const g = irmas(f); return g ? [el('p.ch-verbo', g.verbo), el(`nav.ch-abas`, { 'aria-label': g.nome, style: `--n:${g.abas.length}` }, g.abas.map(irma))] : ''; }, outras = f => { const g = irmas(f); return g ? el('p.ch-tambem', el('span', g.tambem), g.abas.filter(a => !a.aberta).map(irma)) : ''; };
const seis = $('#missoes'); if (seis) asMissoes(); // the six up front are already written in the page, with their title
$('#tela').append(seis ?? '', el('div.op-abre', el(seis ? 'h2' : 'h1', t.h), el('p', t.p), document.documentElement.dataset.salas && el('p.op-nota', T.comum.salas)), nav, ...(noPainel ? [] : aoRedor), ...FRENTES.map(f => el('section.op-bloco.ch-frente', { id: f.id, tabindex: '-1' }, abas(f),
  el('div.op-bloco-topo', icone(f.icone), el('h2', f.nome), !(f.id === 'imprensa' && temImprensa) && el('span.op-etiqueta', { 'data-tom': 'exemplo' }, t.selo), el('p', f.faz)),
  cena(f), el('div.op-blocos', el('div.op-bloco', { style: '--l:6' }, el('h3', t.roda), el('p', roda(f)), el('div.op-botoes', el(`a.op-botao${f.porta ? '.cheio' : ''}`, { href: sala(f) }, f.id === 'imprensa' && temImprensa ? t.imprensa.escrever : f.porta ?? T.comum.entrar), MAPA[f.id] && el('a.op-botao', { href: sala({ ...f, pasta: MAPA[f.id] }) }, f.sala))), el('div.op-bloco', { style: '--l:6' }, el('h3', t.falta), el('p', f.falta), f.id === 'imprensa' && el('div.op-botoes', el('a.op-botao', { href: '#sala-de-imprensa' }, t.imprensa.trabalhar)))),
  f.id === 'imprensa' && salaDeImprensa(t.imprensa),
  el('h3', t.comece), el('ul.ch-tarefas', todas([f]).map(x => { const c = cartao(x); c.id = x.id; return c; })), outras(f))),
  I ? el('section.op-bloco.ch-frente', { id: 'ideia', tabindex: '-1' }, el('h2', I.h), el('p', I.p), el('div.op-botoes', contar())) : '', ...(noPainel ? aoRedor : []));
/** The Press Room has no page: it is the open conversation on GitHub. Here is what it is, the door, and the three rules for those who work in it */
function salaDeImprensa(x) { const vai = noProjeto('/discussions'); return el('section.op-bloco', { id: 'sala-de-imprensa', style: 'margin-top: 1rem; scroll-margin-top: 1rem' }, el('h3', x.h), el('p', x.p), el('div.op-botoes', vai ? Object.assign(fora(x.conversa, vai), { className: 'op-botao' }) : botao(x.conversa, () => janela(x.h, el('p.op-suave', T.comum.naoPublicado)))), el('h4', x.regrasH), el('ol.op-passos', x.regras.map(r => el('li', el('span', r))))); }
/** The ideas form lives on GitHub. Before publication, it tells the truth */
function contar() { const vai = noProjeto('/issues/new?template=3-uma-ideia.yml'); return vai ? perguntaAntes(el('a.op-botao.cheio', { href: vai }, I.botao), I.h) : botao(I.botao, () => janela(I.h, el('p.op-suave', T.comum.naoPublicado)), '.cheio'); }
document.addEventListener('click', e => {
  const a = e.target.closest?.('.ch-abas a, .ch-tambem a'); if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); e.stopPropagation(); if (a.hash === location.hash) return;
  const de = location.href; history.replaceState(history.state, '', a.hash); dispatchEvent(new PopStateEvent('popstate', { state: history.state })); dispatchEvent(new HashChangeEvent('hashchange', { oldURL: de, newURL: location.href }));
  const h = document.querySelector(`${a.hash} h2`); h.tabIndex = -1; h.focus({ preventScroll: true }); h.closest('.ch-frente').scrollIntoView({ block: 'start' });
}, true);
/** Intelligence and its opposite show the real scene here, small: it is only fetched when someone gets to it */
function cena(f) { if (!f.porta) return ''; const c = el('canvas', { 'aria-hidden': 'true' }), a = el('a.ch-olho', { href: sala(f), tabindex: '-1', 'aria-hidden': 'true' }, c); new IntersectionObserver(async ([x], o) => { if (!x.isIntersecting) return; o.disconnect(); if (f.id === 'teia') (await import('../escuta/roda.js')).roda(c, {}); else (await import('../escuta/espelhos.js')).espelhos(c, {}); }).observe(a); return a; }
const alvo = location.hash && document.getElementById(location.hash.slice(1));
const frentes = [...document.querySelectorAll('.ch-frente')];
function abrir(foco) {
  const quer = document.getElementById(location.hash.slice(1))?.closest('.ch-frente'), certa = quer ?? document.getElementById(GRUPOS[0].id), g = grupoDe(certa.id)?.id;
  for (const s of frentes) s.hidden = s !== certa;
  for (const a of nav.querySelectorAll('a[href^="#"]')) { const sim = (quer || !noPainel) && (a.hash === `#${certa.id}` || a.hash === `#${g}`); sim ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); } // in the panel, with no address, no choice has been made yet
  if (noPainel) {
    // In the tab, the map stays in view and the front opens right below it. With no address, only the map. The page title does not change: it is the same subject
    const x = quer && document.getElementById(location.hash.slice(1)); document.body.classList.toggle('ch-escolheu', Boolean(quer)); for (const c of document.querySelectorAll('.ch-tarefa')) c.classList.toggle('alvo', c === x);
  }
  if (foco) { certa.focus({ preventScroll: true }); certa.scrollIntoView(noPainel ? { block: 'start', behavior: calmo() ? 'instant' : 'smooth' } : { block: 'nearest' }); }
}
nav.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); if (location.hash !== a.hash) history.pushState(null, '', a.hash); abrir(true); });
seis?.addEventListener('click', e => { const a = e.target.closest('a'); if (a?.hash) setTimeout(() => document.getElementById(a.hash.slice(1))?.scrollIntoView({ block: 'center' }), 60); }); // the front only opens after the address changes
addEventListener('popstate', () => abrir(false)); abrir(false); acender(nav);
if (alvo) alvo.scrollIntoView();
// In the tab, whoever arrives with an address, or gets a new one from whoever is leading, lands on the front or on the mission, with the map right above
if (noPainel) { const cair = () => { const x = document.getElementById(location.hash.slice(1)); if (x) x.scrollIntoView({ block: 'start' }); else if (!location.hash) scrollTo(0, 0); }; addEventListener('hashchange', cair); document.fonts?.ready.then(() => { if (alvo && scrollY) cair(); }); }
juntarGente('calma');
