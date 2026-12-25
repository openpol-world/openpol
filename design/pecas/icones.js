// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The icons of the house: lines at hexagon angles and one filled dot in the light color, for the people or what matters there.
const hex = (x, y, r) => { const l = r * .866, m = r / 2; return `M${x} ${y - r}l${l} ${m}v${r}l${-l} ${m}l${-l} ${-m}v${-r}Z`; };
const casa = hex(12, 12, 9.4);
const D = {
  caso: [casa, hex(12, 12, 3.4)],
  forca: ['M4.5 16.2l7.5-4.4 7.5 4.4M4.5 21l7.5-4.4 7.5 4.4', hex(12, 5.6, 3.6)],
  juri: [[[12, 4.2], [18.75, 8.1], [18.75, 15.9], [12, 19.8], [5.25, 15.9], [5.25, 8.1]].map(p => hex(...p, 2.7)).join(''), hex(12, 12, 2.9)],
  vigia: ['M1.8 12l5.6-5.4h9.2l5.6 5.4-5.6 5.4H7.4Z', hex(12, 12, 3.2)],
  historia: [`M11.5 5h9.5M11.5 12h9.5M11.5 19H17M5 8.6v.8M5 15.2v.8${hex(5, 12, 2.6)}${hex(5, 19, 2.6)}`, hex(5, 5, 3)],
  sabemos: [casa, '', 'M7.8 12.2l3 3 5.6-6.2'],
  duvida: [casa, '', 'M9.3 9.4l2.7-1.7 2.7 1.7v2L12 13v1.2M12 17v.1'],
  prazo: [casa, '', 'M12 6.8V12l3.8 2.2'],
  guardado: [casa, '', 'M12 12v9M12 12L4.2 7.5M12 12l7.8-4.5'],
  documento: ['M5 2.8h9.2L19 7.6v13.6H5ZM14 3v4.8h4.8', '', 'M8.4 12.2h7.2M8.4 16.4h4.6'],
  falar: ['M7.4 3.4h9.2l4.6 6.8-4.6 6.8h-4.4L7.6 21v-4.1L2.8 10.2Z', hex(12, 10.2, 2.8)],
  pessoa: ['M4 21v-3.6l8-4.6 8 4.6V21', hex(12, 6.4, 3.9)],
  teia: [`M12 9V6.6M9.4 13.5l-2.6 1.5M14.6 13.5l2.6 1.5${hex(12, 4, 2.6)}${hex(4.6, 16.4, 2.6)}${hex(19.4, 16.4, 2.6)}`, hex(12, 12, 3)],
  busca: [`${hex(10.4, 10.4, 7.6)}M16 16l5.2 5.2`, hex(10.4, 10.4, 2.7)],
  pericia: ['M8.6 3.8L2.8 7.2v9.6l5.8 3.4M15.4 3.8l5.8 3.4v9.6l-5.8 3.4', hex(12, 12, 3.4)],
  delegacia: ['M3.4 10.4L12 3.2l8.6 7.2V21H3.4Z', '', 'M9.2 21v-6.2l2.8-1.7 2.8 1.7V21'],
  ponte: ['M1.8 17.6h20.4M4.6 17.6v-4.2L12 9.2l7.4 4.2v4.2M12 9.2v8.4', hex(12, 5.4, 3)],
  guarda: ['M10.2 3.6L3.9 7.3v9.4l6.3 3.7M13.8 3.6l6.3 3.7v2.9M13.8 20.4l6.3-3.7v-2.9', hex(12, 12, 3.4)],
  forja: [`${hex(7.3, 16.2, 4.7)}${hex(16.7, 16.2, 4.7)}`, hex(12, 6.4, 4)],
  academia: ['M12 7.4L3.4 3.6v12.8L12 20.6l8.6-4.2V3.6Z', '', 'M12 7.4v13.2'],
  voz: ['M3 9.4v5.2l3.6 2.1h2.6l7.4 4.1V3.2L9.2 7.3H6.6ZM7 16.8v3.6h3', '', 'M20.4 8.6v6.8'],
  conselho: ['M12 8v12.8M7.4 20.8h9.2M4.6 8.6h14.8M4.8 8.6l-2.9 5.2 2.9 1.7 2.9-1.7ZM19.2 8.6l-2.9 5.2 2.9 1.7 2.9-1.7Z', hex(12, 5, 2.9)],
  mais: [casa, '', 'M12 7.2v9.6M7.2 12h9.6'],
  broto: ['M12 21.6V11.4', 'M12 15.4C6.4 15.4 3.2 12.4 2.8 7C8.4 7 11.8 9.8 12 15.4ZM12 11.6C12 5.9 15.4 2.9 21.2 2.6C21.2 8.4 17.8 11.6 12 11.6Z'],
  oferta: ['M2.4 14.8h3.2l3-1.7h4.8l1.6 1.6-1.6 1.6H10M15 15.6l4.7-2.6 1.9 1.7-7.4 5.9H2.4', hex(12.4, 5.8, 3.9)],
  seta: ['', '', 'M9 5.5l6.5 6.5L9 18.5']
};
export const ICONES = Object.keys(D);
export function icone(nome) {
  const e = document.createElement('span'), [linhas, ponto, luz] = D[nome] ?? D.caso; e.className = 'op-icone'; e.setAttribute('aria-hidden', 'true');
  e.innerHTML = `<svg viewBox="0 0 24 24"><path d="${linhas}"/>${ponto ? `<path class="ponto" d="${ponto}"/>` : ''}${luz ? `<path class="luz" d="${luz}"/>` : ''}</svg>`; return e;
}

const CURVA = 'cubic-bezier(.2, .9, .25, 1)';
export function inteiro(texto) { const t = texto.trim(); return /^\d{1,3}([.,]\d{3})*$|^\d+$/.test(t) ? { valor: Number(t.replace(/[.,]/g, '')), sinal: t.match(/[.,]/)?.[0] ?? '' } : null; }
export const escrever = (n, sinal) => String(n).replace(/\B(?=(\d{3})+$)/g, sinal);

function subir(b) {
  const fim = b.textContent, n = inteiro(fim); if (!n || n.valor < 10 || b.childElementCount) return;
  const comeco = performance.now(), dura = 1100; let ultimo = fim;
  const passo = agora => {
    if (b.textContent !== ultimo) return;
    const p = Math.min(1, Math.max(0, (agora - comeco) / dura)); ultimo = p < 1 ? escrever(Math.round(n.valor * (1 - (1 - p) ** 3)), n.sinal) : fim;
    b.textContent = ultimo; if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

/** Whoever opens these pages may be afraid: the phone number appears ready, with no fade */
export const semEntrada = caminho => /(^|\/)(porta|ponte|conversar|contatos)\//.test(caminho);

function entrar() {
  const vistos = new WeakSet(), limite = performance.now() + 1200, porta = document.body.classList.contains('op-porta'); let ordem = 0, pedido = 0;
  const olhar = () => {
    pedido = 0;
    for (const e of document.querySelectorAll('.op-bloco, .op-atalhos')) {
      if (vistos.has(e) || e.parentElement.closest('.op-bloco')) continue;
      const r = e.getBoundingClientRect(); if (!r.height) continue; vistos.add(e); if (r.top > innerHeight || r.bottom < 0) continue;
      const delay = Math.min(ordem++, 7) * 55, opcoes = { duration: 620, delay, easing: CURVA, fill: 'backwards' };
      e.animate([{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], opcoes);
      e.querySelectorAll('.op-barra > i').forEach(i => i.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { ...opcoes, duration: 1000 }));
      e.querySelectorAll('.op-trilho').forEach(i => i.animate([{ clipPath: 'inset(-1rem 100% -1rem 0)' }, { clipPath: 'inset(-1rem 0 -1rem 0)' }], { ...opcoes, duration: 1000 }));
      if (!porta) e.querySelectorAll('.op-numero > b').forEach(subir);
    }
  };
  const vigia = new MutationObserver(() => { if (performance.now() > limite) vigia.disconnect(); else pedido ||= requestAnimationFrame(olhar); });
  for (const g of ['pointerdown', 'keydown']) addEventListener(g, () => vigia.disconnect(), { once: true, capture: true });
  vigia.observe(document.body, { childList: true, subtree: true }); olhar();
}

function seguirMouse() {
  let bloco = null, x = 0, y = 0, alvo = null, pedido = 0;
  const pintar = () => {
    pedido = 0; const novo = alvo?.closest?.('.op-bloco:not(.op-bloco .op-bloco), .op-atalhos a, .op-itens button') ?? null;
    if (bloco && bloco !== novo) bloco.classList.remove('sob-luz'); bloco = novo; if (!bloco) return;
    const r = bloco.getBoundingClientRect(); bloco.style.setProperty('--lx', `${Math.round(x - r.left)}px`); bloco.style.setProperty('--ly', `${Math.round(y - r.top)}px`); bloco.classList.add('sob-luz');
  };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; ({ clientX: x, clientY: y, target: alvo } = e); pedido ||= requestAnimationFrame(pintar); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { alvo = null; pedido ||= requestAnimationFrame(pintar); });
}

if (typeof document !== 'undefined' && typeof matchMedia === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const volta = performance.getEntriesByType?.('navigation')[0]?.type === 'back_forward'; // whoever comes back finds everything ready
  if (!volta && document.body && !semEntrada(location.pathname)) entrar();
  if (matchMedia('(hover: hover)').matches) seguirMouse();
}
