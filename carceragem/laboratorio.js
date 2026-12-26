// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The three benches of the lab: the listening, the light and the riddles. Nothing is sent. Without this program, the page already carries every letter.
import { el, $ } from '../teia/pecas.js';
import t from './laboratorio.pt.js';
import { FIM, hora as quando, quantos, quantasApagadas, dePe, nasce } from './linha.js';
import { pontos } from './pontos.js';
import { CARTAS, recados } from './escuta.js';
import { carta, dia, hora } from './salas.js';
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, lingua = t.lingua ?? 'pt', numero = n => n.toLocaleString(`${document.documentElement.lang || 'pt-BR'}-u-nu-latn`);

function escuta() {
  const x = t.escuta, casa = $('#escuta'), tela = $('canvas', casa), fase = $('.lb-fase', casa), aberta = $('.lb-aberta', casa), ceu = $('.lb-ceu', casa), luzes = pontos(tela, ceu), idDe = new Map(Object.entries(CARTAS).map(([id, [i]]) => [i, id])), ordem = Object.keys(CARTAS);
  let s = 0, toca = false, antes = 0, vivo = true, qualFase = -1, eu = 0, comecou = false;
  const conta = [['recados', x.recados], ['dePe', x.dePe], ['apagadas', x.apagadas]].map(([id, nome]) => el(`p.lb-conta.${id}`, el('b'), el('span', nome))), relogio = el('time.lb-relogio');
  const barra = el('input', { type: 'range', min: 0, max: FIM, step: .1, value: 0, 'aria-label': x.tempo, oninput: () => { pausa(); vai(Number(barra.value)); } });
  const botao = el('button.op-botao.cheio', { type: 'button', onclick: () => { if (toca) return pausa(); if (s >= FIM) vai(0); comeca(); } }, x.comecar);
  const passos = el('div.lb-passos', { role: 'group', 'aria-label': x.passos }, x.fases.filter((f, i) => i !== 1 && i !== 7).map(([q, h]) => { const d = dia(quando(q).toISOString(), lingua); return el('button', { type: 'button', 'aria-label': `${d}. ${h}`, onclick: () => { pausa(); vai(q === 32 ? 34 : q); } }, d); }));
  const mesa = $('.lb-mesa', casa); mesa.append(el('div.lb-contas', conta), relogio, barra, passos, el('div.op-botoes', botao, el('p.lb-toque', x.toque)));
  if (!luzes) { tela.remove(); mesa.append(el('p', x.semTela)); }
  const pintar = ms => luzes?.pintar(s, calmo ? 0 : ms / 1000, eu);
  function mostra() {
    [quantos(s), dePe(s), quantasApagadas(s)].forEach((n, i) => { $('b', conta[i]).textContent = numero(n); }); const h = quando(s), z = h.toISOString(); relogio.dateTime = z; relogio.textContent = `${hora(z, lingua)} UTC`; barra.value = s; barra.setAttribute('aria-valuetext', `${relogio.textContent}. ${numero(quantos(s))} ${x.recados}`);
    const f = x.fases.findLastIndex(([q]) => q <= s + .01); if (comecou && f !== qualFase) { qualFase = f; const [, titulo, resto] = x.fases[f]; fase.replaceChildren(el('p.lb-forte', titulo), resto ? el('p', resto) : ''); casa.dataset.fase = f; }
    if (comecou && s >= FIM) { if (!segue.isConnected) fase.append(segue); } else segue.remove();
  }
  // It ended by itself: time to read, and the page goes down to the light that stayed. Whoever touches anything is in charge, and the page does not move
  const segue = el('a.lb-segue', { href: '#zelo' }, t.zelo.h); let espera = 0; const larga = () => clearTimeout(espera);
  function leva() { if (calmo) return; larga(); espera = setTimeout(() => { if (s >= FIM && aberta.hidden && Math.abs(casa.getBoundingClientRect().top) < innerHeight * .3) $('#zelo').scrollIntoView({ behavior: 'smooth' }); }, 3200); }
  for (const q of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(q, larga, { passive: true });
  function vai(q) { s = Math.max(0, Math.min(FIM, q)); mostra(); pintar(performance.now()); if (!toca) botao.textContent = s >= FIM ? x.denovo : comecou ? x.seguir : x.comecar; }
  function pausa() { toca = false; botao.textContent = s >= FIM ? x.denovo : x.seguir; }
  // With reduced motion, the button jumps from moment to moment, and each one stands still
  function comeca() { fecha(); if (!comecou) { casa.dataset.anda = ''; casa.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth' }); } comecou = true; if (calmo) return vai(x.fases.find(([q]) => q > s + .01)?.[0] ?? FIM); toca = true; botao.textContent = x.parar; antes = performance.now(); }
  let contou = 0; const passo = ms => { if (!vivo) return; if (toca) { s = Math.min(FIM, s + Math.min(.1, (ms - antes) / 1000)); antes = ms; if (ms - contou > 90 || s >= FIM) { contou = ms; mostra(); } if (s >= FIM) { pausa(); leva(); } } pintar(ms); if (!calmo) requestAnimationFrame(passo); };
  function fecha() { aberta.hidden = true; eu = 0; pintar(performance.now()); }
  function abre(i) {
    const id = idDe.get(i), z = new Date(quando(nasce[i])).toISOString(); eu = id ? ordem.indexOf(id) + 1 : 0; const dentro = el('div.lb-carta'); if (id) dentro.innerHTML = carta(id, t); else dentro.append(el('p', x.outra), el('p.lb-quem', el('time', { dateTime: z }, `${hora(z, lingua)} UTC`)));
    aberta.replaceChildren(el('p.lb-lugar', x.lugar.replace('{n}', numero(i + 1)).replace('{total}', numero(recados.length))), dentro, el('button.lb-fecha', { type: 'button', 'aria-label': x.fechar, onclick: () => { fecha(); botao.focus({ preventScroll: true }); } }, '×')); aberta.hidden = false; pintar(performance.now());
  }
  tela.addEventListener('click', ev => { if (!comecou) return comeca(); const r = tela.getBoundingClientRect(), i = luzes.perto(ev.clientX - r.left, ev.clientY - r.top, s); if (i < 0) return toca ? pausa() : fecha(); pausa(); abre(i); });
  tela.addEventListener('pointermove', ev => { if (toca || !comecou || ev.pointerType !== 'mouse') return; const r = tela.getBoundingClientRect(); tela.style.cursor = luzes.perto(ev.clientX - r.left, ev.clientY - r.top, s) >= 0 ? 'pointer' : ''; });
  casa.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !aberta.hidden) { fecha(); botao.focus({ preventScroll: true }); } });
  if (luzes) { const olho = new ResizeObserver(() => { luzes.medir(); pintar(performance.now()); }); olho.observe(ceu); olho.observe(fase); /* the text changes size and pushes the sky */ new IntersectionObserver(([v]) => { const era = vivo; vivo = v.isIntersecting; if (vivo && !era) { antes = performance.now(); if (!calmo) requestAnimationFrame(passo); } }).observe(tela); luzes.medir(); }
  vai(0); if (!calmo) requestAnimationFrame(passo);
}

function lanterna() {
  const x = t.luz, casa = $('.lb-escuro'), fios = $('svg', casa), dedo = matchMedia('(hover: none)').matches; casa.dataset.escuro = '';
  const poe = (px, py) => { casa.style.setProperty('--x', `${px}px`); casa.style.setProperty('--y', `${py}px`); };
  const chave = el('button.op-botao', { type: 'button', 'aria-pressed': 'false', onclick: () => { const acesa = casa.toggleAttribute('data-escuro') === false; chave.setAttribute('aria-pressed', acesa); chave.textContent = acesa ? x.apagar : x.acender; } }, x.acender); casa.before(chave);
  casa.addEventListener('pointermove', ev => { const r = casa.getBoundingClientRect(); poe(ev.clientX - r.left, ev.clientY - r.top); }); casa.addEventListener('pointerdown', ev => { const r = casa.getBoundingClientRect(); poe(ev.clientX - r.left, ev.clientY - r.top); });
  casa.addEventListener('focusin', ev => { const c = ev.target.closest('.lb-carta') ?? ev.target, r = casa.getBoundingClientRect(), q = c.getBoundingClientRect(); poe(q.left - r.left + q.width / 2, q.top - r.top + q.height / 2); });
  // On a phone, the flashlight stays in the middle of the screen, and the page moves beneath it
  if (dedo) addEventListener('scroll', () => { const r = casa.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) poe(r.width / 2, Math.max(60, Math.min(r.height - 60, innerHeight * .45 - r.top))); }, { passive: true });
  const meio = id => { const c = $(`[data-carta=${id}]`, casa), r = casa.getBoundingClientRect(), q = c.getBoundingClientRect(); return [q.left - r.left, q.top - r.top, q.width, q.height]; };
  const riscar = () => { const r = casa.getBoundingClientRect(); fios.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`); fios.innerHTML = x.fios.map(([a, b]) => { const [ax, ay, aw, ah] = meio(a), [bx, by, bw, bh] = meio(b), x1 = ax + aw / 2, y1 = ay + ah / 2, x2 = bx + bw / 2, y2 = by + bh / 2, c = (Math.abs(x2 - x1) + Math.abs(y2 - y1)) * .18; return `<path d="M${x1} ${y1}C${x1 + c} ${y1 - c} ${x2 - c} ${y2 + c} ${x2} ${y2}"/>`; }).join(''); };
  new ResizeObserver(riscar).observe(casa); poe(casa.clientWidth * .3, 220);
}

function enigma() {
  const x = t.bancada, casa = $('#lb-rodadas'), placas = [...casa.querySelectorAll('li')], fim = $('.lb-fim', casa), diz = el('p.lb-diz', { role: 'status' }); let n = 0, acabou = false;
  for (const p of placas) { delete p.dataset.acesa; $('span', p).textContent = ''; } fim.remove();
  const botao = el('button.op-botao.cheio', { type: 'button', onclick: () => { if (acabou) return; const p = placas[n], [r, pais] = x.rodadas[n++]; if (pais) { p.dataset.acesa = ''; $('span', p).textContent = pais; diz.textContent = `${r}. ${pais}`; return; }
    // The sixth: the light tries, and does not come
    p.dataset.tenta = ''; diz.textContent = x.esperando; botao.setAttribute('aria-disabled', 'true'); acabou = true; setTimeout(() => { delete p.dataset.tenta; p.dataset.nada = ''; $('span', p).textContent = '?'; diz.replaceChildren(el('b', x.nada)); diz.after(fim); botao.remove(); diz.tabIndex = -1; diz.focus({ preventScroll: true }); }, calmo ? 0 : 4200); } }, x.acender);
  casa.append(diz, botao);
}
escuta(); lanterna(); enigma();
