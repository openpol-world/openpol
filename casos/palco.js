// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What moves on the pages of the Cases. Without this file, everything is still written in the page, in the same order.
import { luzes } from './luzes.js'; import { leitor, espera, daTecla } from './gesto.js';
import { NOITE, CASOS, PORTA } from './desenhos.js'; import { AGENTES } from '../agentes/desenhos.js';
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, acha = q => document.querySelector(q), tentar = f => { try { return f(); } catch (erro) { console.warn(erro.message); return null; } };

// Cases of Tomorrow: a stage one screen tall. Each gesture (wheel, finger, arrow, space or tap) asks for one scene, and the next only counts once the drawing has formed.
// Before the first scene and after the last, scrolling goes back to being the browser's
const filme = acha('.cs-filme');
if (filme) {
  const CENAS = filme.dataset.filme === 'agentes' ? AGENTES : NOITE, palco = filme.firstElementChild, momentos = [...palco.querySelectorAll('.cs-momento')], avanca = palco.querySelector('.cs-avanca'), pula = palco.querySelector('.cs-pula'), ultimo = momentos.length - 1; let aqui = -1, preso = 0, soltou = 0, livre = false;
  filme.classList.add('viva'); avanca.hidden = pula.hidden = false; const desenho = tentar(() => luzes(palco.querySelector('canvas'), CENAS)), agora = () => performance.now(), topo = () => filme.getBoundingClientRect().top;
  const mostrar = i => { if (i === aqui) return; aqui = i; livre = false; const cena = momentos[i].dataset.cena; palco.dataset.cena = cena; momentos.forEach((m, k) => { m.toggleAttribute('data-aqui', k === i); m.toggleAttribute('data-ja', k < i); }); desenho?.ir(cena); if (cena === 'chamado') tocar(); preso = agora() + (calmo ? 250 : espera(desenho ? CENAS[cena].dur : 0, cena === 'apaga' ? 1.5 : .7)); };
  // The phone of the reader. Where there is a motor, it really vibrates, and only after the person has touched the page
  const tocar = () => { if (!calmo && navigator.userActivation?.hasBeenActive) navigator.vibrate?.([220, 120, 220, 120, 320]); };
  const encosta = () => { if (Math.abs(topo()) > 1) scrollTo({ top: Math.ceil(topo() + scrollY), behavior: calmo ? 'instant' : 'smooth' }); };
  const vai = i => { if (i > ultimo) { soltou = agora(); return scrollTo({ top: filme.nextElementSibling.getBoundingClientRect().top + scrollY - 24, behavior: calmo ? 'instant' : 'smooth' }); } mostrar(Math.max(0, i)); encosta(); };
  const ver = () => { const c = filme.getBoundingClientRect(); palco.style.setProperty('--sobe', `${Math.max(0, c.top)}px`); document.body.toggleAttribute('data-noite', Math.abs(c.top) < 2); };
  // The stage rules the scrolling only when it is fully on screen and there is still a scene in that direction
  const noPalco = () => topo() > -2 && topo() < innerHeight / 3, temCena = p => p > 0 ? aqui < ultimo : aqui > 0, deFora = e => e.target.closest?.('dialog, .nc, .ct-abre, input, textarea, select, [contenteditable]'), roda = leitor();
  addEventListener('scroll', () => { if (topo() < -2) soltou = agora(); ver(); }, { passive: true }); addEventListener('resize', ver); mostrar(0); ver();
  addEventListener('wheel', e => {
    const y = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 400 : 1); if (!e.cancelable || e.ctrlKey || !y || Math.abs(e.deltaX) > Math.abs(y) || !noPalco() || deFora(e)) return;
    // Whoever scrolls back from below reaches the stage and stops: it only moves after a pause
    const chegando = agora() - soltou < 350; if (chegando) soltou = agora();
    const p = roda(y, agora(), agora() < preso || chegando); if (temCena(y)) { e.preventDefault(); if (p) vai(aqui + p); } else if (p) livre = true; else if (!livre) e.preventDefault(); // in the last scene, momentum does not push the page: only a new gesture does
  }, { passive: false });
  let dedo = null;
  addEventListener('touchstart', e => { dedo = e.touches.length === 1 && noPalco() && !deFora(e) ? { y: e.touches[0].clientY, x: e.touches[0].clientX, dono: null } : null; }, { passive: true });
  addEventListener('touchmove', e => {
    if (!dedo || e.touches.length > 1) { dedo = null; return; } const y = dedo.y - e.touches[0].clientY, x = dedo.x - e.touches[0].clientX; if (!y && !x) return;
    dedo.dono ??= Math.abs(x) > Math.abs(y) || !e.cancelable ? 'navegador' : temCena(y) || agora() < preso ? 'palco' : 'navegador'; if (dedo.dono === 'navegador') return; e.preventDefault();
    if (Math.abs(y) > 32 && !dedo.foi) { dedo.foi = true; if (agora() >= preso && temCena(y)) vai(aqui + Math.sign(y)); }
  }, { passive: false });
  addEventListener('keydown', e => { const p = daTecla(e); if (!p || e.defaultPrevented || !noPalco() || deFora(e) || (e.key === ' ' && e.target.closest?.('button, summary, [role=button]'))) return; if (!temCena(p)) { if (agora() < preso && e.repeat) e.preventDefault(); return; } e.preventDefault(); if (agora() >= preso) vai(aqui + p); });
  // The button and the tap are the person's choice: they answer at once
  avanca.addEventListener('click', () => vai(aqui + 1)); palco.addEventListener('click', e => { if (palco.dataset.cena !== 'chamado' && !e.target.closest('a, button') && !String(getSelection())) vai(aqui + 1); });
  pula.addEventListener('click', e => { e.preventDefault(); vai(ultimo + 1); filme.nextElementSibling.focus({ preventScroll: true }); });
  // Accepted: the gear opens, and the person reaches the missions. Nothing leaves this page
  const leva = alvo => { soltou = agora(); alvo.focus({ preventScroll: true }); scrollTo({ top: alvo.getBoundingClientRect().top + scrollY - 24, behavior: calmo ? 'instant' : 'smooth' }); };
  for (const a of palco.querySelectorAll('[data-aceito], [data-agora]')) a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; const alvo = acha(a.hash); if (!alvo) return; e.preventDefault(); if (!a.matches('[data-aceito]')) return leva(alvo); const recado = palco.querySelector('.ag-recado'); recado.textContent = recado.dataset.diz; palco.dataset.aceito = ''; desenho?.ir('aberto'); setTimeout(() => leva(alvo), calmo ? 300 : 2000); });
  // Whoever reaches a link in another moment by keyboard goes to it
  palco.addEventListener('focusin', e => { const i = momentos.indexOf(e.target.closest('.cs-momento')); if (i >= 0 && i !== aqui) vai(i); });
}

// The file: it opens with the drawing of the case
const capa = acha('.cs-capa[data-desenho]');
if (capa) tentar(() => luzes(capa.querySelector('canvas'), CASOS))?.ir(capa.dataset.desenho, { ja: true });

// The door: whoever turns one in sees three rings close around it, and only then goes on to the form
const porta = acha('.cs-capa[data-porta]');
if (porta) {
  const tela = porta.querySelector('canvas'), desenho = tentar(() => luzes(tela, PORTA)), recado = porta.querySelector('[role=status]'), botao = porta.querySelector('a.cheio'); desenho?.ir('solta', { ja: true });
  const cercar = () => { desenho?.ir('cercada'); porta.dataset.porta = 'cercada'; recado.textContent = recado.dataset.diz; };
  tela.addEventListener('click', cercar);
  botao?.addEventListener('click', e => { if (!desenho || calmo || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || porta.dataset.porta === 'cercada') return; e.preventDefault(); cercar(); setTimeout(() => { if (botao.hash && botao.pathname === location.pathname) location.hash = botao.hash; else location.href = botao.href; }, 2100); });
  addEventListener('pageshow', e => { if (e.persisted) { desenho?.ir('solta'); porta.dataset.porta = 'solta'; recado.textContent = ''; } });
}

// The secret app: from the outside, a list to tick off, like any other. One of the notes opens it, and one touch makes it all vanish
const bolso = acha('.ag-bolso');
if (bolso) {
  const some = bolso.querySelector('[data-some]'), notas = [...bolso.querySelectorAll('.ag-fora li')].map(li => { const b = document.createElement('button'); b.type = 'button'; b.textContent = li.textContent; li.replaceChildren(b); return b; });
  const vira = aberto => { bolso.dataset.aberto = aberto ? 'sim' : 'nao'; bolso.querySelector('.ag-dentro').inert = !aberto; bolso.querySelector('.ag-fora').inert = aberto; };
  some.hidden = bolso.querySelector('.ag-dica').hidden = false; vira(false);
  notas.forEach((b, i) => b.addEventListener('click', () => { if (i === 1) { vira(true); some.focus({ preventScroll: true }); } else b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); }));
  some.addEventListener('click', () => { for (const b of notas) b.removeAttribute('aria-pressed'); vira(false); notas[1].focus({ preventScroll: true }); });
}

// The missions come written on the page: here their button asks before going to GitHub, as everywhere else in the house
if (filme?.dataset.filme === 'agentes' && acha('#missoes')) import('../chamado/comum.js').then(m => m.asMissoes());
