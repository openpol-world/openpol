// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The stack of sheets. A tap on a link opens the page in a sheet, over where the person was, and each sheet fits onto the one before.
// Inside each sheet is the page itself, whole, in a frame of this same site. The link is still a link: it has an address, a back button, and opens in another tab for those who ask.
//
// How they fit: there is a single window, with a track that scrolls sideways, and all the sheets live in it. The covered sheet does not vanish or shrink: it parks at the edge
// (position: sticky), and what is left of it in view is the spine, with the name and the ×. The browser's scrolling is what moves it, and that is why it follows the finger.
// The frame is born once and never changes place in the document: the browser would reload it, and the person would lose their place in the reading.
//
// There are three states: closed, tucked (the track along the edge) and whole (the entire screen). The drawing is in design/navegacao.md, and the sums and the list of what opens here, in abrem.js.
import { $, el, T, FRENTES, calmo, lingua, base, raiz, noPainel } from './comum.js';
import { ABREM, TAMBEM, INTEIRAS, DIZ, paginaDe, vaiNaPilha, encaixe, paraAbrir } from './abrem.js';
const t = DIZ[lingua], raizDaqui = new URL(base, location.href).pathname, site = new URL(raiz, location.href).pathname, daqui = u => u.origin === location.origin;
const pagina = u => (daqui(u) ? paginaDe(u.pathname, raizDaqui, site) : null), abre = u => daqui(u) && !u.search && vaiNaPilha(pagina(u));
/** The link this tap wants to open, or null when the browser should take care of it */
function linkDe(e) {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = e.target.closest?.('a[href]'); return !a || a.target || a.hasAttribute('download') || !/^https?:$/.test(a.protocol) ? null : { a, u: new URL(a.href) };
}
// An old browser, without a top layer: the stack does not exist, and each link opens the page, as always
if (t && (noPainel || 'popover' in HTMLElement.prototype)) (noPainel ? dentro : fora)();

/** The page inside the sheet only says it is ready. The one underneath does the rest, because the rooms do not have this program. */
function dentro() { const avisa = () => window.parent.openpolPainel?.pronto(window); if (document.readyState === 'complete') avisa(); else addEventListener('DOMContentLoaded', avisa); }

function fora() {
  const minha = location.pathname, titulo = document.title, socorro = $('.op-sos')?.getAttribute('aria-label'), casa = document.documentElement, lado = casa.dir === 'rtl' ? -1 : 1, estreito = matchMedia('(max-width: 720px)');
  let pilha = [], ativo = -1, estado = 'recolhido', viaja = null, presos = [], passo = 0, conta = 0, origem = null; const mortas = new Set();
  // With a sheet open the bar shows another address, and the short path of the tab icon would point to the wrong place
  for (const l of document.querySelectorAll('link[rel*=icon]')) l.href = l.href;
  // Whoever reloaded with a sheet open is now on that sheet's page: here it is the floor, and the steps are counted again
  if (history.state?.de && history.state.de !== minha) history.replaceState({ ...history.state, de: minha, paineis: [], passo: 0 }, '');

  // ---------- the window, only one ----------
  const trilha = el('nav.ch-trilha', { 'aria-label': T.comum.menu ?? T.comum.marca }), trilho = el('div.ch-trilho'), palco = el('div.ch-painel', { role: 'dialog', tabindex: '-1' }, trilha, trilho); palco.popover = 'manual';
  // A mark for each sheet: the menu gives the subject and the name, and so the sheet is born with both
  // Addresses are counted from the page underneath: with a sheet open, the address bar already shows another one
  const desde = location.href, noMenu = u => [...document.querySelectorAll('#menu .ch-portas a[href]')].find(a => new URL(a.getAttribute('href'), desde).pathname === u.pathname), daCasa = T.comum.nav.find(([h]) => h === 'casa/')?.[1] ?? '';
  const tipoDe = u => { const q = pagina(u); return TAMBEM.includes(q) && q !== 'contatos' ? daCasa : noMenu(u)?.closest('section')?.querySelector('h2')?.textContent ?? ''; };
  const limpo = x => { if (!x) return ''; const c = x.cloneNode(true); for (const y of c.querySelectorAll('.so-leitor, svg, small')) y.remove(); return (c.querySelector('h1, h2, h3, h4, strong, b') ?? c).textContent.replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim(); };
  /** The house and the rooms have a single name, the one on the map. Their title changes at every tap in there, and the person would get lost */
  const fixo = u => { const q = pagina(u); return q === 'casa' ? T.casa.titulo : (FRENTES.find(f => f.pasta === q)?.nome ?? '').replace(/\u00ad/g, ''); };
  /** The sheet's name while the page does not arrive: the fixed one, the menu's, and otherwise the link's own */
  const nomeDe = (u, a) => fixo(u) || T.comum.nav.find(([h]) => new URL(h, new URL(raizDaqui, location.origin)).pathname === u.pathname)?.[1] || limpo(noMenu(u)) || limpo(a);
  const chao = paginaDe(minha, raizDaqui, site) === '' ? t.inicio : titulo.replace(/ · OpenPOL$/, ''), aberta = () => pilha[ativo], pe = () => viaja?.querySelector('.nc-rosto') ?? viaja; let abriuEm = 0;
  palco.addEventListener('click', e => { if (e.target === palco && performance.now() - abriuEm > 600) fecharTudo(); }); // the second tap of a double tap does not close
  function mostrarPalco() {
    if (palco.matches(':popover-open')) { if (!palco.classList.contains('sai')) return; guardarPalco(); }
    if (!palco.isConnected) document.body.append(palco); origem = document.activeElement; casa.style.setProperty('--barra', `${innerWidth - casa.clientWidth}px`); palco.showPopover(); abriuEm = performance.now();
    presos = [...document.body.children].filter(x => x !== palco && x !== viaja && !x.inert); for (const x of presos) x.inert = true; levar();
  }
  function guardarPalco() { palco.classList.remove('sai'); palco.hidePopover(); trilho.replaceChildren(); }
  /** NeoCOP stays within reach: over the sheets, in his place, without leaving the page */
  function levar() { if (!viaja) return; const foco = viaja.contains(document.activeElement) ? document.activeElement : null; if (viaja.matches(':popover-open')) viaja.hidePopover(); viaja.showPopover(); foco?.focus({ preventScroll: true }); }

  // ---------- the fitting ----------
  const vagas = () => (estreito.matches ? (estado === 'inteiro' ? 0 : 1) : 4), largo = () => trilho.getBoundingClientRect().width, lombada = () => trilho.querySelector('.ch-lombada')?.offsetWidth ?? 0;
  const rolar = x => { trilho.scrollLeft = lado * x; }, rolado = () => lado * trilho.scrollLeft, lugarDe = i => paraAbrir(i, encaixe(pilha.length, vagas()), largo(), lombada());
  /** Where the edge of the sheet is now on the screen, counted from the start of the track */
  const borda = d => { const a = d.getBoundingClientRect(), b = trilho.getBoundingClientRect(); return lado > 0 ? a.left - b.left : b.right - a.right; };
  /** Where the sheet lives on the track, without the parking */
  const mora = d => { let x = 0; for (const f of trilho.children) { if (f === d) return x; x += f.getBoundingClientRect().width; } return x; };
  function medidas(entra) { const c = encaixe(pilha.length, vagas()); pilha.forEach((p, i) => { p.d.style.setProperty('--a', c[i].antes); p.d.style.setProperty('--r', p === entra ? 0 : c[i].depois); }); }
  /** The line the person was reading stays at the same place on the screen when the sheet changes width */
  function firme(p, fazer) {
    let w, lia, alto; try { w = p.f.contentWindow; lia = w.document.elementFromPoint(w.innerWidth / 2, 90); alto = lia?.getBoundingClientRect().top; } catch { /* ainda abrindo */ } fazer(); if (!lia) return;
    const acerta = () => { if (w.scrollY && lia.isConnected) w.scrollBy({ top: lia.getBoundingClientRect().top - alto, behavior: 'instant' }); }; w.addEventListener('resize', acerta); setTimeout(() => { acerta(); w.removeEventListener('resize', acerta); }, 500);
  }
  /** The sheet about to be open gets the reading width and the current size. The covered ones stay as they are: nothing moves under someone who is reading */
  function afinar(p) {
    const k = String(Math.min(pilha.length - 1, vagas())), pg = (() => { try { return p.f.contentDocument.documentElement; } catch { return null; } })(); if (p.d.style.getPropertyValue('--k') === k && pg?.dataset.painel === estado) return;
    const muda = () => { p.d.style.setProperty('--k', k); if (pg && p.doc) pg.dataset.painel = estado; }; if (p.doc) firme(p, muda); else muda();
  }
  /** How much of each sheet stays in view runs to the edge of the next one. The less is left, the brighter the spine (--c, from 0 to 1): it lights up with the finger, and not in a snap. --f: how much the neighbour covers of the end of the sheet, so that its SOS always stays in the part in view */
  function medirFitas() {
    const l = lombada(), fim = largo(), todas = [...trilho.children], bordas = todas.map(borda);
    for (const [i, d] of todas.entries()) { const vista = Math.min(bordas[i + 1] ?? fim, fim) - Math.max(bordas[i], 0), fita = todas.length > 1 && vista < l * 2; d.style.setProperty('--c', todas.length > 1 ? Math.min(1, Math.max(0, (l * 3 - vista) / (l * 1.7))).toFixed(3) : 0); d.style.setProperty('--f', `${Math.max(0, Math.round(fim - (bordas[i + 1] ?? fim)))}px`); d.classList.toggle('fita', fita); d.firstElementChild.inert = !fita || vista < l / 2; }
  }
  let vez = 0, correndo = false;
  /** Takes the track to the open sheet. The final position does not depend on the animation: if it does not run, the track arrives all the same */
  function deslizar() {
    const minhaVez = ++vez, de = rolado(), ate = lugarDe(ativo), chega = () => { if (minhaVez !== vez || !correndo) return; correndo = false; pousar(); }; correndo = true;
    if (calmo() || document.hidden || Math.abs(ate - de) < 1) return chega(); const comeco = performance.now(), DURA = 440;
    const quadro = agora => { if (minhaVez !== vez) return; const k = Math.min(1, Math.max(0, (agora - comeco) / DURA)); rolar(de + (ate - de) * (1 - (1 - k) ** 3)); medirFitas(); if (k < 1) requestAnimationFrame(quadro); else chega(); };
    requestAnimationFrame(quadro); setTimeout(chega, DURA + 300);
  }
  /** The track has arrived: the sheets that went away leave, and the ones that stay settle */
  function pousar() {
    for (const d of trilho.querySelectorAll('.saindo')) d.remove(); if (!pilha.length) return;
    medidas(); rolar(lugarDe(ativo)); for (const p of pilha) { p.corpo.inert = false; afinar(p); } assentar(); // the covered ones too: that way, when sliding, none changes width in front of whoever is reading
  }
  /** A sheet in view takes taps, even half of it. Covered, only its spine does */
  function assentar() { medirFitas(); for (const p of pilha) p.corpo.inert = p !== aberta() && p.d.classList.contains('fita'); medir(); desviar(); }
  /** The × lives at the foot of the spine. Where NeoCOP's face is, the foot goes up: one never covers the other */
  function desviar() { const r = pe()?.getBoundingClientRect(); for (const p of pilha) { const f = p.d.firstElementChild, l = f.getBoundingClientRect(); f.style.paddingBlockEnd = r?.width && r.left < l.right && r.right > l.left && r.top < l.bottom && r.top > l.top + l.height / 2 ? `${Math.round(l.bottom - r.top) + 10}px` : ''; } }
  /** Every change of the stack goes through here: the sheet the person was seeing stays where it is on the screen, the sum is done again, and the track slides from there to the open sheet */
  function trocar(nova, qual) {
    const era = aberta() ?? null, primeira = !pilha.length; if (primeira) mostrarPalco(); for (const d of trilho.querySelectorAll('.saindo')) d.remove();
    const saem = pilha.filter(p => !nova.includes(p)), escorrega = era && saem.includes(era) && era === pilha.at(-1) && pilha.indexOf(qual) < ativo, entra = nova.includes(era) && !qual.d.isConnected && qual === nova.at(-1) ? qual : null;
    const ancora = !era ? null : nova.includes(era) || escorrega ? era : qual.d.isConnected ? qual : null, estava = ancora && borda(ancora.d);
    for (const p of saem) { p.olho?.disconnect(); if (escorrega && p === era) { p.d.classList.add('saindo'); p.d.style.setProperty('--r', 0); } else p.d.remove(); }
    for (let i = nova.length - 1, antes = trilho.querySelector('.saindo'); i >= 0; antes = nova[i].d, i--) if (!nova[i].d.isConnected) { trilho.insertBefore(nova[i].d, antes); espiar(nova[i]); }
    pilha = nova; ativo = nova.indexOf(qual); if (primeira) { trilho.classList.add('entra'); setTimeout(() => trilho.classList.remove('entra'), 500); }
    medidas(entra); for (const p of pilha) p.corpo.inert = p !== qual; afinar(qual); if (ancora) rolar(mora(ancora.d) - estava); arrumar(); deslizar(); focar(saem.includes(era) ? era : null);
  }
  /** Closed? The focus returns to the link that opened it. Otherwise, it goes to the name of the sheet. Whoever is writing to NeoCOP goes on writing */
  function focar(foi) { if (viaja?.contains(document.activeElement)) return; const de = pilha.length ? foi?.veio : { doc: document, el: origem }; if (de?.el?.isConnected && de.doc.defaultView && (!pilha.length || de.doc === aberta().doc)) { de.doc.defaultView.focus(); de.el.focus({ preventScroll: true }); } else aberta()?.nome.focus({ preventScroll: true }); }

  /** Expand only exists when the page has more than fits in the sheet. The page's measure says so, not a list. When whole, the button is Shrink, and it stays */
  const sobra = p => { try { const d = p.f.contentDocument.scrollingElement; return d.scrollHeight - d.clientHeight > 8; } catch { return false; } };
  const medir = () => { for (const p of pilha) p.cresce.hidden = estado !== 'inteiro' && !sobra(p); };
  /** The buttons and the names always tell the state of the whole stack: whoever expanded stays expanded on the next sheet */
  function arrumar() {
    medir(); casa.dataset.paineis = estado; document.title = aberta()?.titulo || titulo;
    pilha.forEach(p => { p.cresce.title = estado === 'inteiro' ? t.recolher : t.expandir; p.cresce.setAttribute('aria-label', p.cresce.title); });
    if (pilha.length) palco.setAttribute('aria-labelledby', aberta().nome.id);
    trilha.replaceChildren(...[chao, ...pilha.map(p => p.curto)].map((n, i) => el('button', { type: 'button', 'aria-current': i - 1 === ativo && 'page', onclick: () => (i ? irA(i - 1, true) : fecharTudo()) }, n || '…'))); const ultimo = trilha.children[ativo + 1]; if (ultimo && trilha.scrollWidth > trilha.clientWidth) trilha.scrollLeft += (ultimo.getBoundingClientRect().left + ultimo.getBoundingClientRect().right - trilha.getBoundingClientRect().left - trilha.getBoundingClientRect().right) / 2;
    dispatchEvent(new Event('openpol-painel'));
  }

  // ---------- the steps of going back ----------
  // Each sheet opened, and each return to a sheet underneath by a tap, is a step. Sliding a finger, the arrows and changing size are not: that is moving sideways.
  const aqui = () => (history.state?.de === minha ? history.state.passo ?? 0 : 0), guardar = ida => ({ paineis: pilha.map(p => ({ id: p.id, url: p.url, nome: p.curto })), ativo, de: minha, passo, estado, ida });
  // forward: this step was going back to a sheet that was already open, and undoing it means returning to the sheet before, closing nothing
  const escrever = (novo, ida = !novo && history.state?.ida === true) => { passo = aqui() + (novo ? 1 : 0); history[novo ? 'pushState' : 'replaceState'](guardar(ida), '', aberta().url); };
  let ouvintes = [], alvoDoVoltar = null, soltos = false; const avisar = () => { for (const ok of ouvintes.splice(0)) ok(); }, novidade = ms => new Promise(ok => { ouvintes.push(ok); setTimeout(ok, ms); });
  /** Goes back to a step, and waits to arrive. If a room made steps of its own in there, it goes one at a time: that way it never overshoots */
  async function recuar(ate) {
    alvoDoVoltar = ate; if (!soltos) { const foi = novidade(1500); history.go(ate - aqui()); await foi; } else for (let n = 0; n < 80 && aqui() > ate; n++) { const foi = novidade(900); history.back(); await foi; } alvoDoVoltar = null;
  }
  let depois = null; const fecharTudo = async () => { if (pilha.length) await recuar(0); };
  addEventListener('popstate', () => {
    const s = history.state; if ((s?.de ?? location.pathname) !== minha) return location.reload(); // whoever reloaded with a sheet open is on that sheet's page, and now returns to the one underneath
    passo = aqui(); if (alvoDoVoltar !== null && passo > alvoDoVoltar) return avisar();
    const quer = (s?.paineis ?? []).filter(x => !mortas.has(x.id) && nossa(x.url)), id = s?.paineis?.[s.ativo]?.id, qual = quer.find(x => x.id === id) ?? quer.at(-1);
    if (!quer.length) { if (passo > 0) { history.go(-passo); return; } esvaziar(); return avisar(); }
    // A step that became the same as the current one, because its sheet was already closed on the ×, does not count: on to the one before
    if (pilha.length === quer.length && pilha.every((p, i) => p.id === quer[i].id) && aberta().id === qual.id) { if (alvoDoVoltar === null) history.back(); return avisar(); }
    if (!pilha.length && s.estado) estado = s.estado; const nova = quer.map(x => pilha.find(p => p.id === x.id) ?? criar(x.url, x.nome, x.id)); trocar(nova, nova[quer.indexOf(qual)]); escrever(false); avisar(); // the size belongs to the whole stack: the old step learns the current one
  });
  function esvaziar() {
    if (pilha.length) { for (const p of pilha) p.olho?.disconnect(); pilha = []; ativo = -1; estado = 'recolhido'; vez++; correndo = false; for (const x of presos) x.inert = false; presos = []; arrumar(); focar(); palco.classList.add('sai'); const some = () => { if (!pilha.length && palco.matches(':popover-open')) guardarPalco(); }; if (calmo()) some(); else setTimeout(some, 260); }
    if (depois !== null) { const ponto = depois; depois = null; if (ponto) location.hash = ponto; else scrollTo(0, 0); }
  }

  // ---------- open, go back and close ----------
  /** Is it the same sheet? The point on the page does not count: the same subject stays in place */
  const mesma = (p, u) => new URL(p.url).pathname === u.pathname;
  /** Nothing enters a frame without passing through here: only pages of ours, from the list in abrem.js, whoever asks */
  const nossa = url => { try { return abre(new URL(url, location.href)); } catch { return false; } };
  function abrir(url, a) {
    const u = new URL(url, location.href); if (daqui(u) && u.pathname === minha) return voltarA(u.hash); if (!nossa(u)) return; const ja = pilha.findIndex(p => mesma(p, u)); if (ja >= 0) { irA(ja, true); if (u.hash) irNela(pilha[ja], u); return; }
    const p = criar(u.href, nomeDe(u, a)), doc = aberta()?.doc ?? document; p.veio = { doc, el: doc.activeElement }; const corta = ativo < pilha.length - 1; trocar([...pilha.slice(0, ativo + 1), p], p); p.antes = corta ? null : pilha.slice(0, -1).map(x => x.id).join(); escrever(true); p.passo = passo; // opened from a sheet in the middle, it takes the place of those that came after
  }
  function irA(i, comPasso = false) { if (!pilha[i] || i === ativo) return; trocar(pilha, pilha[i]); escrever(comPasso, comPasso); }
  /** The sheet the person taps, or where they rested their finger, becomes the open one. Nothing moves */
  function tornar(p) { const i = pilha.indexOf(p); if (i < 0 || i === ativo) return; ativo = i; arrumar(); escrever(false, false); assentar(); }
  const irNela = (p, u) => { try { if (p.f.contentWindow.location.href !== u.href) { p.nossa = true; p.f.contentWindow.location.replace(u.href); } } catch { /* ainda abrindo */ } };
  /** The × closes only this one. If the stack without it is the step before, it is going back; if not, this step learns that it is gone */
  async function fecharUma(p = aberta()) {
    const i = pilha.indexOf(p); if (i < 0 || alvoDoVoltar !== null) return; if (pilha.length === 1) return fecharTudo(); const resto = pilha.filter(x => x !== p);
    if (p === aberta() && p === pilha.at(-1) && p.passo && p.antes === resto.map(x => x.id).join() && aqui() >= p.passo) return recuar(p.passo - 1);
    mortas.add(p.id); trocar(resto, p === aberta() ? resto[Math.min(i, resto.length - 1)] : aberta()); escrever(false, false);
  }
  /** The step back, for whoever is leading. If the last step was going to a sheet that was already open, it returns to the one the person came from; otherwise, it closes the top one */
  const umPasso = () => (pilha.length && history.state?.ida && aqui() > 0 && alvoDoVoltar === null ? recuar(aqui() - 1) : fecharUma());
  /** Whoever leads replaces the sheet they opened themselves, instead of stacking. The one the person opened stays underneath. */
  function mostrar(url) {
    const u = new URL(url, location.href), p = aberta(); if (!nossa(u)) return; const ja = pilha.findIndex(x => mesma(x, u)); if (ja >= 0) { irA(ja, true); irNela(pilha[ja], u); return; }
    if (!p?.conduzido) { abrir(url); if (aberta()) aberta().conduzido = true; return; } p.url = u.href; p.nossa = true; esperar(p, u, nomeDe(u)); p.f.contentWindow.location.replace(u.href); arrumar(); escrever(false);
  }
  /** A link in the sheet that points to the page underneath closes everything and goes to its point */
  function voltarA(ponto) { if (!pilha.length) return; depois = ponto === '#inicio' ? '' : ponto; fecharTudo(); }
  function mudar() { estado = estado === 'inteiro' ? 'recolhido' : 'inteiro'; medidas(); afinar(aberta()); arrumar(); escrever(false); pousar(); } // changing size is not changing place: it does not become a step of going back

  // ---------- a sheet ----------
  function criar(url, chama = '', id = `${Math.round(performance.timeOrigin)}-${++conta}`) {
    const u = new URL(url, location.href), botao = (classe, onclick, ...dentro) => el(`button${classe}`, { type: 'button', onclick }, ...dentro), xis = classe => botao(`${classe}.ch-xis`, () => fecharUma(p), el('span', { 'aria-hidden': 'true' }, '×'));
    const nome = el('b', { id: `ch-folha-${id}`, tabindex: '-1' }), letras = el('b'), tipo = el('i'), p = { id, url, nome, letras, tipo, chama: '', curto: '', titulo: '' };
    p.ir = botao('.ch-ir', () => irA(pilha.indexOf(p), true), el('span', tipo, letras)); p.xis = [xis(''), xis('.op-botao')]; p.cresce = botao('.op-botao.ch-cresce', mudar);
    p.saida = el('a.op-botao', { target: '_top', hidden: true }, t.pagina); p.espera = el('div.ch-espera', el('div', { 'aria-hidden': 'true' }, ...Array.from({ length: 6 }, () => el('i'))), p.saida); p.f = el('iframe', { name: 'openpol-painel', src: u.href, title: T.comum.marca });
    p.corpo = el('div.ch-corpo', el('header', nome, el('div.ch-fim', p.cresce, el('a.op-botao.op-sos', { href: `${raizDaqui}porta/#sos`, 'aria-label': socorro }, 'SOS'), p.xis[1])), p.f, p.espera); p.d = el('article.ch-lamina', { 'aria-labelledby': nome.id }, el('div.ch-lombada', p.ir, p.xis[0]), p.corpo);
    p.f.addEventListener('load', () => { if (vestir(p)) revelar(p); else falhou(p); }); esperar(p, u, chama); return p;
  }
  /** No sheet is ever empty: it is born with the name and with the shape of the text. If the page is slow, or does not come, the link that opens it in full appears */
  function esperar(p, u, chama) { p.d.classList.remove('pronto', 'falhou'); p.titulo = ''; p.doc = null; p.chama = chama; p.tipo.textContent = tipoDe(u); p.saida.href = u.href; p.saida.hidden = true; clearTimeout(p.relogio); p.relogio = setTimeout(() => { p.saida.hidden = false; }, 8000); batizar(p); }
  function falhou(p) { if (!pilha.includes(p)) return; clearTimeout(p.relogio); p.d.classList.add('falhou'); p.saida.hidden = false; }
  /** The sheet's name: at the top, on the spine and on the trail. In "Who are you?", without the step. The browser tab keeps the page title */
  function batizar(p) {
    try { if (p.doc && p.doc === p.f.contentDocument) p.titulo = p.doc.title; } catch { /* no name */ } const u = new URL(p.url), veio = p.titulo.replace(/ · OpenPOL$/, '').replace(/^OpenPOL: /, ''); p.curto = fixo(u) || (pagina(u) === 'para' ? veio.split(': ')[0] : veio) || p.chama; p.nome.textContent = p.letras.textContent = p.curto; p.f.title = p.curto || T.comum.marca;
    p.ir.title = p.curto; const diz = verbo => (p.curto ? `${verbo}: ${p.curto}` : verbo); p.ir.setAttribute('aria-label', diz(t.voltar)); for (const x of p.xis) x.setAttribute('aria-label', diz(T.comum.fechar));
  }
  /** The rooms take a while to load everything: the sheet is dressed as soon as the page exists, before anyone can tap a link in it */
  function espiar(p) { if (p.d.isConnected && !vestir(p)) setTimeout(espiar, 30, p); }
  function vestir(p) {
    let w, doc; try { w = p.f.contentWindow; doc = w.document; if (doc.readyState === 'loading' || w.location.href === 'about:blank' || !doc.querySelector('link[href*="openpol.css"]')) return false; } catch { return false; }
    if (p.doc !== doc) {
      const qual = pagina(w.location); if (INTEIRAS.includes(qual)) { location.assign(w.location.href); return true; } // the page replaced itself with one that takes the whole screen
      p.doc = doc; doc.documentElement.dataset.painel = estado; if (!ABREM.includes(qual) && qual !== 'contatos') doc.documentElement.dataset.sala = '';
      if (!doc.querySelector('link[href$="chamado/painel.css"]')) { const l = doc.createElement('link'); l.rel = 'stylesheet'; l.href = `${site}chamado/painel.css`; doc.head.append(l); }
      ouvir(p, w, doc); vigiar(p, w, doc); if (doc.readyState !== 'complete') doc.addEventListener('DOMContentLoaded', () => { batizar(p); arrumar(); revelar(p); });
    }
    p.url = w.location.href; batizar(p); arrumar(); return true;
  }
  const revelar = p => { clearTimeout(p.relogio); p.saida.hidden = true; p.d.classList.remove('falhou'); p.d.classList.add('pronto'); batizar(p); medir(); if (p === aberta()) { document.title = p.titulo || titulo; if (history.state?.de === minha && alvoDoVoltar === null) escrever(false); } };
  /** The page changes height when the person changes tab, opens a block or turns the phone: the measure is taken again */
  function vigiar(p, w, doc) { p.olho?.disconnect(); p.olho = new w.ResizeObserver(medir); p.olho.observe(doc.documentElement); p.olho.observe(doc.body); for (const g of ['animationend', 'transitionend', 'load']) doc.addEventListener(g, medir, { capture: true, passive: true }); }
  function ouvir(p, w, doc) {
    const indice = () => w.navigation?.currentEntry?.index; p.indice = indice();
    sentir(w); for (const g of ['pointerdown', 'focusin']) w.addEventListener(g, () => { if (!correndo) tornar(p); }, true); // half a sheet in view is a sheet too: tapping it is being on it
    w.addEventListener('click', e => {
      const baixa = e.target.closest?.('a[download]:not([target])'); if (baixa && /^http/.test(baixa.protocol) && baixa.origin !== location.origin) { baixa.target = '_blank'; baixa.rel = 'noreferrer noopener'; return; } // kept at another address, the file would take the page's place in the sheet
      const l = linkDe(e); if (!l) return; const { a, u } = l;
      if (daqui(u) && u.pathname === w.location.pathname) { e.preventDefault(); if (u.hash === w.location.hash) doc.getElementById(u.hash.slice(1))?.scrollIntoView(); else { p.nossa = true; w.location.replace(u.hash || '#'); } } // without leaving a step in the history: back always removes the sheet
      else if (abre(u) || (daqui(u) && u.pathname === minha)) { e.preventDefault(); abrir(u.href, a); }
      else if (daqui(u)) a.target = '_top'; else { a.target = '_blank'; a.rel = 'noreferrer noopener'; } // only INTEIRAS takes the whole screen; an outside site is another tab
    });
    w.addEventListener('keydown', e => { if (!doc.querySelector('dialog[open], :popover-open')) tecla(e, doc); });
    // Changing place inside a room is moving sideways, like in the tabs. Whatever it still writes in the history by itself, going back walks through one by one
    const troca = w.history.replaceState.bind(w.history); w.history.pushState = (s, n, u) => { troca(s, n, u); mudou(w, w.location.href); };
    w.addEventListener('hashchange', () => { const i = indice(); if (i === undefined ? !p.nossa : i !== p.indice) soltos = true; p.indice = i; p.nossa = false; setTimeout(() => mudou(w, w.location.href)); }); // after the page has written the new title
    w.addEventListener('popstate', avisar);
  }
  function mudou(w, url) { const p = pilha.find(p => p.f.contentWindow === w); if (!p) return; p.url = url; batizar(p); arrumar(); if (p === aberta() && alvoDoVoltar === null) escrever(false); }

  // ---------- the keyboard, the finger and the touch ----------
  function tecla(e, doc) {
    if (!pilha.length || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return; if (e.key === 'Escape') { e.preventDefault(); fecharUma(); return; }
    const para = { ArrowLeft: -lado, ArrowRight: lado }[e.key]; if (!para || !pilha[ativo + para]) return;
    if (e.target.closest?.('input, textarea, select, [contenteditable], video, audio, [role=slider], [role=tablist], [role=radiogroup], .il, .nc') || doc.querySelector('.ch-anda')) return; e.preventDefault(); irA(ativo + para); // a page that already uses the arrows keeps them
  }
  document.addEventListener('keydown', e => tecla(e, document));
  let dedos = 0; const dedo = e => { dedos = e.touches.length; if (!dedos && !correndo) quieto(260); }, sentir = alvo => { for (const g of ['touchstart', 'touchend', 'touchcancel']) alvo.addEventListener(g, dedo, { capture: true, passive: true }); }; sentir(palco); // with a finger on the screen, nothing snaps into place by itself
  /** The person scrolled the track and let go. It stays where they left it, even halfway: that is how one sheet is read beside another. The one that shows most is the open one. Whoever is arriving at the right place gets the snap; whoever is leaving it is not pulled back */
  function soltou() {
    if (correndo || dedos || !pilha.length) return; const bordas = pilha.map(p => borda(p.d)), fim = largo(), vista = i => Math.min(bordas[i + 1] ?? fim, fim) - Math.max(bordas[i], 0);
    let i = ativo; pilha.forEach((_, k) => { if (vista(k) > vista(i) + 1) i = k; }); tornar(pilha[i]); const falta = lugarDe(ativo) - rolado(); if (Math.abs(falta) >= 1 && Math.abs(falta) <= lombada() && Math.sign(falta) === rumo) deslizar(); else assentar();
  }
  let parou = 0, estava = 0, rumo = 0; const quieto = ms => { clearTimeout(parou); parou = setTimeout(soltou, ms); }; // the wheel moves in steps: only after a breath has the person stopped
  trilho.addEventListener('scroll', () => { const x = rolado(); rumo = Math.sign(x - estava) || rumo; estava = x; if (correndo) return; requestAnimationFrame(medirFitas); quieto(260); }, { passive: true }); trilho.addEventListener('scrollend', () => { if (!correndo) quieto(140); });
  new ResizeObserver(() => { if (!pilha.length) return; medidas(); if (!correndo) pousar(); }).observe(trilho); estreito.addEventListener('change', () => { if (pilha.length) { medidas(); afinar(aberta()); pousar(); } });
  document.addEventListener('click', e => {
    const l = linkDe(e); if (!l) return; if (daqui(l.u) && l.u.pathname === minha) { if (pilha.length) { e.preventDefault(); voltarA(l.u.hash); } return; } if (!abre(l.u)) return;
    e.preventDefault(); l.a.closest('[popover]:not([popover=manual])')?.hidePopover?.(); abrir(l.u.href, l.a);
  });
  // What the page inside, and NeoCOP, ask of the one underneath
  window.openpolPainel = {
    minha, raiz: raizDaqui, abrir, mostrar, fechar: fecharTudo, janela: () => aberta()?.f.contentWindow, folhas: () => pilha.map((p, i) => ({ url: p.url, aberta: i === ativo })), leva: peca => { if (!peca) return; viaja = peca; peca.popover = 'manual'; peca.inert = false; peca.addEventListener('nc-lugar', desviar); levar(); desviar(); }, voltar: umPasso, umPasso, estado: () => estado,
    mudar: quer => { if (!pilha.length) return false; medir(); if (estado === quer) return true; if (aberta().cresce.hidden) return false; mudar(); return true; }, eMinha: u => u.pathname === minha, pronto: w => { const p = pilha.find(p => p.f.contentWindow === w); if (p && vestir(p)) revelar(p); }, mudou
  };
}
