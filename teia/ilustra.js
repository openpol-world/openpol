// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// A moving illustration: a stage, the steps and the line of speech of each. The drawing of each step comes from whoever uses it.
import { el, calmo } from './pecas.js';
import { LETRA, linhas as emLinhas } from '../idiomas/palavras.js';
export const COR = Object.freeze({ noite: '#04070f', lamina: '#16244a', ceu: '#86b1ff', azul: '#2a5fc9', ouro: '#e9cf72', marfim: '#f4f1ea', suave: '#b9c1d1', atencao: '#ffb0a3' });
const VOLTA = Math.PI * 2;
export const prende = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const rampa = (t, a, b) => { const x = prende((t - a) / (b - a)); return x * x * (3 - 2 * x); };
export const entre = (a, b, k) => a + (b - a) * k;
export const sorte = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export function malha(n) { const l = []; for (let q = -n; q <= n; q++) for (let r = Math.max(-n, -q - n); r <= Math.min(n, n - q); r++) l.push({ x: 1.5 * q, y: Math.sqrt(3) * (r + q / 2), anel: Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)), n: l.length }); return l; }
export const ladoDaMalha = (R, n) => R / (Math.sqrt(3) * (n + .5));

const caminho = d => new Path2D(d), OMBROS = 'M-13 15v-3.5L0 4l13 7.5V15', CABECA = 'M0-14l5.6 3.2v6.4L0-1.2l-5.6-3.2v-6.4z';
const MAQUINAS = ['M-9-8H9V4H-9zM-13 8H13', 'M-13-7H13V7H-13zM-9 7v4M-3 7v4M-6.5-3.6a3.6 3.6 0 1 0 .01 0M6.5-3.6a3.6 3.6 0 1 0 .01 0', 'M-10-12H10V-4.7H-10zM-10-3.6H10V3.7H-10zM-10 4.8H10V12H-10zM-6-8.4h1M-6 0h1M-6 8.4h1'];
export function lapis(g) {
  const feitos = new Map(), p2 = d => { let p = feitos.get(d); if (!p) feitos.set(d, p = caminho(d)); return p; }, halos = new Map();
  const em = (x, y, s, f) => { g.save(); g.translate(x, y); g.scale(s, s); f(); g.restore(); };
  const P = {
    g, com(a, f) { if (a <= .004) return; const o = g.globalAlpha; g.globalAlpha = o * Math.min(1, a); f(); g.globalAlpha = o; },
    enche(cor) { g.fillStyle = cor; g.fill(); return P; }, risca(cor, l = 1.5) { g.strokeStyle = cor; g.lineWidth = l; g.stroke(); return P; },
    hex(x, y, r, deitado) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * VOLTA / 6 + (deitado ? 0 : VOLTA / 12); g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); return P; },
    roda(x, y, r) { g.beginPath(); g.arc(x, y, r, 0, VOLTA); return P; }, arco(x, y, r, k) { g.beginPath(); g.arc(x, y, r, -VOLTA / 4, -VOLTA / 4 + VOLTA * k); return P; },
    caixa(x, y, l, a, r = 4) { g.beginPath(); g.roundRect(x - l / 2, y - a / 2, l, a, r); return P; },
    linha(...p) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); return P; },
    pontilha(f, traco = [3, 5]) { g.setLineDash(traco); f(); g.setLineDash([]); return P; },
    brilho(x, y, r, cor, a = 1) {
      let h = halos.get(cor); if (!h) { h = document.createElement('canvas'); h.width = h.height = 128; const q = h.getContext('2d'), d = q.createRadialGradient(64, 64, 0, 64, 64, 64); d.addColorStop(0, cor); d.addColorStop(.35, `${cor}55`); d.addColorStop(1, `${cor}00`); q.fillStyle = d; q.fillRect(0, 0, 128, 128); halos.set(cor, h); }
      P.com(a, () => { const o = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; g.drawImage(h, x - r, y - r, r * 2, r * 2); g.globalCompositeOperation = o; }); return P;
    },
    gente(x, y, s, { cabeca = COR.ouro, corpo = COR.marfim } = {}) { em(x, y, s / 30, () => { g.fillStyle = cabeca; g.fill(p2(CABECA)); g.strokeStyle = corpo; g.lineWidth = 2.4; g.lineCap = g.lineJoin = 'round'; g.stroke(p2(OMBROS)); }); return P; },
    maquina(tipo, x, y, s, cor = COR.marfim) { em(x, y, s / 26, () => { g.strokeStyle = cor; g.lineWidth = 1.7; g.lineCap = g.lineJoin = 'round'; g.stroke(p2(MAQUINAS[tipo % 3])); }); return P; },
    cartao(x, y, l, { borda = 'rgb(134 177 255 / .55)', fundo = '#1b2c5a', linhas = 'rgb(244 241 234 / .7)', nome = 1 } = {}) {
      const a = l * .7; P.caixa(x, y, l, a, l * .11).enche(fundo).risca(borda, 1.2); g.lineCap = 'round'; const e = x - l * .34;
      P.linha(e, y - a * .22, e + l * .68, y - a * .22).risca(linhas, l * .055); P.linha(e, y + a * .03, e + l * .3, y + a * .03).risca(linhas, l * .055); P.linha(e, y + a * .27, e + l * .44, y + a * .27).risca(linhas, l * .055);
      P.linha(e + l * .4, y + a * .03, e + l * .68, y + a * .03).risca(COR.atencao, l * .07); if (nome > 0) P.linha(e + l * .4, y + a * .03, e + l * (.4 + .28 * nome), y + a * .03).risca('#050914', l * .15); return P;
    },
    visto(x, y, s, cor = COR.ouro) { P.roda(x, y, s).enche(cor); g.lineCap = g.lineJoin = 'round'; P.linha(x - s * .42, y + s * .04, x - s * .1, y + s * .36, x + s * .46, y - s * .34).risca('#0b1222', s * .26); return P; },
    xis(x, y, s, cor = COR.atencao) { P.roda(x, y, s).enche(cor); g.lineCap = 'round'; const d = s * .36; P.linha(x - d, y - d, x + d, y + d).risca('#0b1222', s * .26); P.linha(x + d, y - d, x - d, y + d).risca('#0b1222', s * .26); return P; },
    rotulo(texto, x, y, { tam = P.letra, cor = COR.marfim, peso = 600, alinha = 'center', largo = 0, salto = 1.22 } = {}) {
      g.font = `${peso} ${tam}px ${LETRA}`; g.textAlign = alinha; g.textBaseline = 'middle'; g.fillStyle = cor; const linhas = largo ? emLinhas(texto, largo, x => g.measureText(x).width) : [texto];
      linhas.forEach((l, i) => g.fillText(l, x, y + i * tam * salto)); return linhas.length;
    },
    mede(texto, tam = P.letra, peso = 600) { g.font = `${peso} ${tam}px ${LETRA}`; return g.measureText(texto).width; }, letra: 14
  };
  return P;
}
const N = 5, CELULAS = malha(N).map((c, i) => ({ ...c, a: sorte(i), b: sorte(i + 500), ordem: prende(c.anel / (N + 1) * .6 + sorte(i + 900) * .4, 0, .99) })), PORDEM = [...CELULAS].sort((a, b) => a.ordem - b.ordem);
const tons = (a, b) => Array.from({ length: 12 }, (_, i) => `rgb(${a.map((v, k) => Math.round(entre(v, b[k], i / 11))).join(' ')})`), AZUIS = tons([24, 50, 116], [132, 172, 250]), OUROS = tons([159, 125, 56], [233, 207, 114]), tom = (l, x) => l[Math.round(prende(x) * 11)];
export const celula = (i, { x, y, R }) => { const s = ladoDaMalha(R, N), c = CELULAS[i]; return [x + c.x * s, y + c.y * s]; };
export function modelo(P, { x, y, R, ouro = 0, nasce = 1, alfa = 1, pulso = 0, ferida = -1, dor = 0 }, t) {
  const s = ladoDaMalha(R, N); if (alfa <= .004) return;
  P.com(alfa, () => {
    P.brilho(x, y, R * 1.9, '#2a5fc9', .5 * rampa(nasce, .2, 1)); P.brilho(x, y, R * (1.2 + pulso * .5), '#e9cf72', Math.min(.5, ouro * .5) + pulso * .3);
    PORDEM.forEach((c, i) => {
      const vem = rampa(nasce * 1.5 - c.a * .5, 0, 1), dourada = i / PORDEM.length < ouro, vive = .82 + .18 * Math.sin(t * (.7 + c.b) + c.a * 40); if (vem <= 0) return;
      const cx = entre(x + R * (1.7 + c.b * 1.5), x + c.x * s, vem), cy = entre(y + (c.a - .5) * R * 2.6, y + c.y * s, vem);
      P.com(vem, () => { P.hex(cx, cy, s * .87, true);
        if (c.n === ferida && dor > 0) { P.enche(COR.atencao); P.brilho(cx, cy, s * 5, '#ffb0a3', dor * .8); }
        else if (dourada) P.com(vive, () => P.enche(tom(OUROS, c.b * .8 + .2 - c.y * .02))); else if (c.anel < 2) P.risca('rgb(233 207 114 / .75)', 1.1); else P.com(vive, () => P.enche(tom(AZUIS, c.b * c.b * .75 + .12 - c.y * .022))); });
    });
  });
}

const palavras = texto => texto.trim().split(/\s+/).length, leitura = texto => 2 + .4 * palavras(texto);
export function ilustrar({ T, passos, aberto = false, largo = [640, 420], estreito = [344, 336], modelo: tipo = modelo }) {
  const tela = el('canvas', { role: 'img' }), g = tela.getContext('2d'), P = lapis(g), quieto = calmo(), n = passos.length; let i = 0, de = 0, t = quieto ? passos[0].parado : 0, tDe = 0, m = 1, anda = !quieto, move = !quieto, visivel = false, rodando = false, antes = 0, L = 0, A = 0;
  const falas = T.passos.map((p, k) => el('div', el('p.il-conta', T.de(k + 1, n)), el('h3', p.h), el('p', p.p), p.dentro && el('details', { open: aberto }, el('summary', { onclick: () => { if (anda) { anda = false; diz(); } } }, T.dentro), el('ul', p.dentro.map(x => el('li', ...(Array.isArray(x) ? [`${x[0]} `, el('a', { href: x[2], rel: 'noreferrer noopener', target: '_blank' }, x[1])] : [x])))))));
  const fala = el('div.il-fala', falas), lista = el('ol.il-passos', { 'aria-label': T.lista, style: `--n:${n}` }, T.passos.map((p, k) => el('li', el('button', { type: 'button', onclick: () => ir(k, true) }, el('b', { 'aria-hidden': 'true' }, String(k + 1)), el('span', p.nome)))));
  const pausa = el('button.op-botao.il-pausa', { type: 'button', hidden: quieto, onclick: () => { if (anda && move) { anda = move = false; } else { if (!anda && t >= passos[i].dura) ir((i + 1) % n); anda = move = true; } diz(); acorda(); } });
  const diz = () => { pausa.textContent = anda && move ? T.pausar : T.continuar; };
  function ir(k, dePessoa) {
    if (dePessoa) { anda = false; move = !quieto; } if (k !== i) { de = i; tDe = t; m = quieto ? 1 : 0; } i = k; t = quieto ? passos[k].parado : 0;
    falas.forEach((f, j) => f.toggleAttribute('data-agora', j === k)); lista.querySelectorAll('button').forEach((b, j) => { b.setAttribute('aria-pressed', String(j === k)); b.parentNode.toggleAttribute('data-feito', j < k); }); fala.setAttribute('aria-live', dePessoa ? 'polite' : 'off'); tela.setAttribute('aria-label', `${T.passos[k].h} ${T.passos[k].p}`); diz(); acorda(); if (quieto) pinta();
  }
  const dura = k => Math.max(passos[k].dura, leitura(`${T.passos[k].h} ${T.passos[k].p}`) + (aberto ? .25 * palavras((T.passos[k].dentro ?? []).map(x => Array.isArray(x) ? `${x[0]} ${x[1]}` : x).join(' ')) : 0));
  function pinta() {
    if (!L || !A) return; const magro = L / A < 1.25 || L < 576, [w, h] = magro ? estreito : largo, k = Math.min(L / w, A / h), D = tela.width / L; P.letra = magro ? 14.5 : 14; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, tela.width, tela.height); g.setTransform(D * k, 0, 0, D * k, tela.width / 2, tela.height / 2);
    const q = (j, x) => ({ t: x, e: magro, T: T.r, w, h }), agora = q(i, t), antesDisso = q(de, tDe), vai = rampa(m, 0, 1);
    const b = passos[i].modelo(agora); let a = b; if (m < 1) { const v = passos[de].modelo(antesDisso); a = { ...b }; for (const c of ['x', 'y', 'R', 'ouro', 'nasce', 'alfa']) a[c] = entre(v[c] ?? PADRAO[c], b[c] ?? PADRAO[c], vai); }
    if (m < 1) { passos[de].atras && P.com(1 - rampa(m, 0, .5), () => passos[de].atras(P, antesDisso, a)); } passos[i].atras && P.com(rampa(m, .35, 1), () => passos[i].atras(P, agora, a));
    tipo(P, a, t + i * 20); if (m < 1) P.com(1 - rampa(m, 0, .5), () => passos[de].atores(P, antesDisso, a)); P.com(rampa(m, .35, 1), () => passos[i].atores(P, agora, a));
    lista.style.setProperty('--vai', anda ? prende(t / dura(i)) : 0);
  }
  function quadro(ms) {
    if (!visivel || document.hidden || !move) { rodando = false; return; } const dt = prende((ms - antes) / 1000, 0, .25); antes = ms; t += dt; if (m < 1) { m = Math.min(1, m + dt / .9); tDe += dt; }
    if (anda) { if (t >= dura(i)) ir((i + 1) % n); } else if (t >= passos[i].dura) { t = passos[i].dura; pinta(); if (m >= 1) { move = false; rodando = false; return; } } pinta(); requestAnimationFrame(quadro);
  }
  const acorda = () => { if (rodando || !move || !visivel) return; rodando = true; antes = performance.now(); requestAnimationFrame(quadro); };
  const medir = () => { L = tela.clientWidth; A = tela.clientHeight; const D = Math.min(2, devicePixelRatio || 1); tela.width = Math.round(L * D); tela.height = Math.round(A * D); pinta(); };
  new ResizeObserver(medir).observe(tela); new IntersectionObserver(e => { visivel = e.at(-1).isIntersecting; acorda(); }, { threshold: .15 }).observe(tela); document.addEventListener('visibilitychange', acorda); document.fonts?.load(`600 14px ${LETRA}`, T.titulo).then(pinta, () => {});
  const e = el('div.il', { role: 'group', 'aria-label': T.titulo }, el('div.il-palco', tela), el('div.il-lado', fala, el('div.il-toca', pausa, el('span.il-selo', T.selo))), lista);
  e.ilustra = { ir, em(k, x) { ir(k, true); m = 1; t = x; move = false; pinta(); }, get passo() { return i; } }; ir(0); if (!quieto) t = passos[0].de ?? 0; anda = move = !quieto; diz(); return e;
}
const PADRAO = { x: 0, y: 0, R: 80, ouro: 0, nasce: 1, alfa: 1 };
