// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Neo changes place: by dragging him, or with the small button beside him. Sometimes he covers exactly what the person wants to read.
//   const m = mover({ peca: n.peca, nome: 'Move Neo' });  m.movido   true once the person has chosen a place
// Dragging moves. Tapping the button, without dragging, takes him to the next corner: nobody is forced to drag. With the button in focus, the arrow keys move him.
// The conversation opens to the side that has room and never leaves the screen. The light does the same sums (design/pecas/projecao/lugar.js), told by the "nc-lugar" event.
// He does not stop on top of SOS, "Quick exit", "I am in danger", the close button of the sheet or the contribute button. He steps away from a phone number whenever there is room.
// The place holds while the tab is open (sessionStorage). Once closed, it is over: nothing stays on the device.
const CHAVE = 'openpol-neo-lugar', PASSO = 24, NUNCA = '.op-sos, .ch-fim, #sair, .dg-perigo, .ct-abre', DESVIA = 'a[href^="tel:"], [data-nao-cobrir]';
const entre = (v, a, b) => Math.min(Math.max(v, a), Math.max(a, b));

/** The free place nearest to where the person put him. `nunca`: rectangles he never covers. `leves`: those he avoids if possible. `anda`: only a place further along that direction counts */
export function livre({ x, y, lado, L, A, borda, folga }, nunca, leves = [], anda = null) {
  const bate = (a, b, l) => l.some(q => a - folga < q.right && a + lado + folga > q.left && b - folga < q.bottom && b + lado + folga > q.top), X = v => entre(v, borda, L - borda - lado), Y = v => entre(v, borda, A - borda - lado); x = X(x); y = Y(y);
  for (const l of leves.length ? [[...nunca, ...leves], nunca] : [nunca]) {
    let melhor = null; const xs = [x, ...l.flatMap(q => [X(q.left - folga - lado), X(q.right + folga)])], ys = [y, ...l.flatMap(q => [Y(q.top - folga - lado), Y(q.bottom + folga)])];
    for (const a of xs) for (const b of ys) { const longe = Math.hypot(a - x, b - y); if ((melhor && longe >= melhor.longe) || bate(a, b, l) || (anda && (a - anda.x) * anda.dx + (b - anda.y) * anda.dy <= 0)) continue; melhor = { x: a, y: b, longe }; }
    if (melhor) return { x: melhor.x, y: melhor.y };
  }
  return anda ? null : { x, y };
}
/** One step with the arrow key. He jumps over what cannot be covered; at the edge, he stays */
export function passo(lugar, { dx, dy }, nunca, leves = []) {
  const { x, y, lado, L, A, borda } = lugar;
  for (let k = 1; k * PASSO < Math.max(L, A) + PASSO; k++) {
    const a = entre(x + dx * k * PASSO, borda, L - borda - lado), b = entre(y + dy * k * PASSO, borda, A - borda - lado); if (a === x && b === y) break;
    const r = livre({ ...lugar, x: a, y: b }, nunca, leves, { x, y, dx, dy }); if (r) return r;
  }
  return { x, y };
}
/** Where the conversation opens. Beside him, on the side where it fits: at the top of the screen it goes down, at the bottom it goes up. With no side that works, it goes above or below. With no whole place, it shrinks.
    `l` and `a`: the size it would like to have. `teto` and `chao`: the height it may use. `comeco`: the side the language is read from */
export function encaixe({ x, y, lado, L, A, l, a, borda, vao, comeco = 'direita', minimo = 200, teto = borda, chao = A - borda, meio = false }) {
  const cabe = { direita: L - borda - (x + lado + vao), esquerda: x - vao - borda }, outro = comeco === 'direita' ? 'esquerda' : 'direita', qual = cabe[comeco] >= l ? comeco : cabe[outro] >= l || cabe[outro] > cabe[comeco] ? outro : comeco;
  if (cabe[qual] >= Math.min(l, minimo)) { const largo = Math.min(l, cabe[qual]), alto = Math.min(a, chao - teto), desce = y + lado / 2 < A / 2; return { onde: qual, x: qual === 'direita' ? x + lado + vao : x - vao - largo, y: entre(meio ? y + (lado - alto) / 2 : desce ? y : y + lado - alto, teto, chao - alto), l: largo, a: alto }; }
  const pe = Math.min(y - vao, chao), topo = Math.max(y + lado + vao, teto), cima = pe - teto, baixo = chao - topo, sobe = cima >= baixo, largo = Math.min(l, L - 2 * borda), alto = Math.min(a, Math.max(0, sobe ? cima : baixo));
  return { onde: sobe ? 'cima' : 'baixo', x: entre(x + lado / 2 - largo / 2, borda, L - borda - largo), y: sobe ? pe - alto : topo, l: largo, a: alto };
}

export function mover({ peca, nome }) {
  const rosto = peca.querySelector('.nc-rosto'), fala = peca.querySelector('.nc-fala'), alca = document.createElement('button'), espelho = () => getComputedStyle(peca).direction === 'rtl', rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize);
  alca.type = 'button'; alca.className = 'nc-mover'; alca.title = nome; alca.setAttribute('aria-label', nome); rosto.after(alca);
  // Kept as parts of the screen, from 0 to 1: it works at any size, upright or lying down
  let lugar = null, pega = null, arrastou = false, pedido = 0, posto = { x: 0, y: 0 };
  try { const g = JSON.parse(sessionStorage.getItem(CHAVE)); if (Array.isArray(g) && g.length === 2 && g.every(v => v >= 0 && v <= 1)) lugar = { x: g[0], y: g[1] }; } catch { /* no place kept */ }
  const guarda = () => { try { if (lugar) sessionStorage.setItem(CHAVE, JSON.stringify([lugar.x, lugar.y])); else sessionStorage.removeItem(CHAVE); } catch { /* forbidden: it holds only on this page */ } };

  /** The part of the screen that can be seen. The phone keyboard takes away its bottom */
  function tela() { const v = visualViewport, casa = document.documentElement, com = v && v.scale < 1.05; return { L: casa.clientWidth, A: com ? Math.min(innerHeight, Math.round(v.offsetTop + v.height)) : innerHeight, borda: innerWidth <= 352 ? 10 : innerWidth <= 640 ? 15 : 18 }; }
  const medida = () => { const lado = parseFloat(getComputedStyle(peca).getPropertyValue('--lado-nc')) * rem(); return { ...tela(), lado, folga: Math.round(lado * .16) }; };
  const quais = (que, { L, A }) => [...document.querySelectorAll(que)].filter(e => !peca.contains(e) && !e.closest('[inert]') && (e.checkVisibility?.({ visibilityProperty: true }) ?? true)).map(e => e.getBoundingClientRect()).filter(q => q.width && q.bottom > 0 && q.top < A && q.right > 0 && q.left < L);
  const deParte = ({ x, y }, { L, A, lado, borda }) => ({ x: borda + x * (L - lado - 2 * borda), y: borda + y * (A - lado - 2 * borda) }), emParte = ({ x, y }, { L, A, lado, borda }) => ({ x: entre((x - borda) / Math.max(1, L - lado - 2 * borda), 0, 1), y: entre((y - borda) / Math.max(1, A - lado - 2 * borda), 0, 1) });

  function arruma() {
    pedido = 0; if (getComputedStyle(peca).position !== 'fixed') return; peca.toggleAttribute('data-movido', Boolean(lugar)); if (!lugar) { fala.removeAttribute('style'); peca.removeAttribute('data-aperta'); for (const v of ['--mx', '--my', '--de-nc', '--pe-nc']) peca.style.removeProperty(v); return avisa(); }
    const m = medida(), nunca = quais(NUNCA, m), quer = deParte(lugar, m); posto = pega?.anda ? quer : livre({ ...m, ...quer }, nunca, quais(DESVIA, m));
    peca.style.setProperty('--mx', `${Math.round(posto.x)}px`); peca.style.setProperty('--my', `${Math.round(posto.y)}px`); peca.style.setProperty('--de-nc', `${Math.round((posto.x + m.lado / 2) / m.L * 100)}%`); peca.style.setProperty('--pe-nc', `${Math.round((posto.y + m.lado / 2) / m.A * 100)}%`);
    conversa(m, nunca); avisa();
  }
  function conversa(m, nunca) {
    const s = fala.style; if (getComputedStyle(fala).display === 'none') return; const aberta = peca.hasAttribute('data-aberta'), base = { ...m, ...posto, vao: 18, comeco: espelho() ? 'esquerda' : 'direita', meio: !aberta };
    // Width first, because height depends on it. What cannot be covered cuts the top or the bottom of the space it has
    const falas = peca.querySelector('.nc-falas'), rola = falas.scrollTop; s.maxHeight = 'none'; s.width = aberta ? '' : 'max-content'; const l = aberta ? 23 * rem() : fala.offsetWidth, um = encaixe({ ...base, l, a: 0 }); s.width = `${um.l}px`;
    let teto = m.borda, chao = m.A - m.borda; for (const q of nunca) if (q.left < um.x + um.l && q.right > um.x) { if ((q.top + q.bottom) / 2 < m.A / 2) teto = Math.max(teto, q.bottom + 8); else chao = Math.min(chao, q.top - 8); }
    const alto = fala.offsetHeight, e = encaixe({ ...base, l, a: alto, teto, chao }); peca.toggleAttribute('data-aperta', e.a < alto); s.left = `${Math.round(e.x - posto.x)}px`; s.top = `${Math.round(e.y - posto.y)}px`; s.maxHeight = `${Math.floor(e.a)}px`; peca.dataset.abre = e.onde; if (falas.scrollTop !== rola) falas.scrollTop = rola;
  }
  const avisa = () => peca.dispatchEvent(new Event('nc-lugar')), pede = () => { pedido ||= requestAnimationFrame(arruma); };
  /** `p`: where the corner of the circle sits, on the screen. Back in the usual corner, he is the usual one */
  function poe(p, solta = true) {
    const m = medida(), q = emParte(p, m), casa = espelho() ? 1 - q.x : q.x; lugar = solta && casa * (m.L - m.lado) < 14 && (1 - q.y) * (m.A - m.lado) < 14 ? null : q; if (solta) guarda(); arruma();
  }
  const agora = () => { const q = rosto.getBoundingClientRect(); return lugar ? posto : { x: q.left, y: q.top }; };

  // ---------- dragging ----------
  function desce(e) { if (e.button || !e.isPrimary || getComputedStyle(peca).position !== 'fixed') return; const q = agora(); arrastou = false; pega = { id: e.pointerId, de: e.currentTarget, x: e.clientX, y: e.clientY, dx: e.clientX - q.x, dy: e.clientY - q.y, limite: e.pointerType === 'mouse' ? 5 : 10, anda: false }; }
  function move(e) {
    if (e.pointerId !== pega?.id) return; if (!pega.anda) { if (Math.hypot(e.clientX - pega.x, e.clientY - pega.y) < pega.limite) return; pega.anda = arrastou = true; try { pega.de.setPointerCapture(pega.id); } catch { /* the finger has already left */ } peca.toggleAttribute('data-arrasta', true); }
    pega.vai = { x: e.clientX - pega.dx, y: e.clientY - pega.dy }; pega.quadro ||= requestAnimationFrame(() => { if (!pega?.anda) return; pega.quadro = 0; poe(pega.vai, false); });
  }
  function larga(e) { if (e.pointerId !== pega?.id) return; const p = pega; pega = null; cancelAnimationFrame(p.quadro); if (!p.anda) return; peca.removeAttribute('data-arrasta'); poe(p.vai); setTimeout(() => { arrastou = false; }, 60); }
  for (const b of [rosto, alca]) b.addEventListener('pointerdown', desce); for (const [t, f] of [['pointermove', move], ['pointerup', larga], ['pointercancel', larga]]) addEventListener(t, f, { passive: true });
  // The tap that ended a drag is not a tap: the conversation does not open
  peca.addEventListener('click', e => { if (!arrastou) return; arrastou = false; e.preventDefault(); e.stopPropagation(); }, true);

  // ---------- the tap and the keyboard ----------
  const CANTOS = [[0, 1], [0, 0], [1, 0], [1, 1]], RUMOS = { ArrowLeft: { dx: -1, dy: 0 }, ArrowRight: { dx: 1, dy: 0 }, ArrowUp: { dx: 0, dy: -1 }, ArrowDown: { dx: 0, dy: 1 } };
  alca.addEventListener('click', () => { const m = medida(), q = emParte(agora(), m), i = CANTOS.findIndex(([x, y]) => x === Math.round(q.x) && y === Math.round(q.y)), [x, y] = CANTOS[(i + (espelho() ? 3 : 1)) % 4]; poe(deParte({ x, y }, m)); });
  alca.addEventListener('keydown', e => { const r = RUMOS[e.key]; if (!r || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); e.stopPropagation(); const m = medida(); poe(passo({ ...m, ...agora() }, r, quais(NUNCA, m), quais(DESVIA, m))); });

  // ---------- following the screen ----------
  const se = e => { if (lugar && !(e?.target instanceof Node && e.target !== peca && peca.contains(e.target))) pede(); }; for (const g of ['scroll', 'resize', 'load', 'toggle', 'openpol-painel']) addEventListener(g, se, { capture: true, passive: true }); for (const g of ['resize', 'scroll']) window.visualViewport?.addEventListener(g, se);
  const vigia = new ResizeObserver(se); for (const e of [peca, fala, document.body]) vigia.observe(e); new MutationObserver(se).observe(peca, { attributeFilter: ['data-aberta', 'data-estado', 'data-le', 'data-discreto', 'popover'] }); peca.addEventListener('transitionend', e => { if (e.target === peca) avisa(); });
  // The contribute button moves too: it goes up when it would cover a field
  const broto = new MutationObserver(se), acha = () => { const c = document.querySelector('.ct'); if (c) broto.observe(c, { attributeFilter: ['style', 'class', 'hidden'] }); }; acha(); new MutationObserver(() => { acha(); se(); }).observe(document.body, { childList: true });
  arruma(); return { arruma, get movido() { return Boolean(lugar); } };
}
