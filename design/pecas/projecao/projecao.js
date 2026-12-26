// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP projects a scene: the beam comes out of his circle and opens a screen of light (projecao.css), and the scene happens inside it.
// Here live the screen, the beam and the engine. Each scene is a file, cena-*.js: points of light (`luzes`), lines (`fios`), the background and what changes at each moment (`quadro`).
//   const p = projetar(n.peca, { nome: 'What the scene shows, for the screen reader', fechar: 'Close', aoFechar }); p.fechar()
// `conteudo`, a piece of page, goes below the drawing, on the same screen. With `cena: null` the screen is all its own, with `medida` for width and height: that is how the clip comes in, with nothing on top.
// Whoever talks with NeoCOP does not call this file: they call projetor.js
// Rule: never call it with someone who is telling of an attack or is in danger. The caller decides.

import pacto from './cena-pacto.js'; import { vaga } from './lugar.js';
const FP = `#version 300 es
precision mediump float; in vec4 cor; out vec4 sai; void main() { float d = length(gl_PointCoord - .5) * 2.; sai = vec4(cor.rgb * (exp(-d * d * 3.2) - .04), 0.); }`;
const FL = `#version 300 es
precision mediump float; in vec4 cor; out vec4 sai; void main() { sai = vec4(cor.rgb, 0.); }`;
const VF = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.), 0., 1.); }`;

/** The cone of light. Each side of the frame that the circle can see gets a face, from the mouth to its two corners. The light weakens towards the edge and ends there, with `folga` hidden behind the frame.
    `cantos`: top left, top right, bottom right, bottom left. It works with the circle on any side */
export function faces({ fx, fy, boca }, cantos, folga = 6) {
  const [ae, ad, bd, be] = cantos, meio = [0, 1].map(k => cantos.reduce((t, c) => t + c[k], 0) / 4), dentro = c => c.map((v, k) => v + Math.sign(meio[k] - v) * folga), e = [fx - boca, fy], d = [fx + boca, fy], m = [fx, fy];
  const vistas = [['baixo', be, bd, 1, 1], ['cima', ae, ad, 1, -1], ['esquerda', ae, be, 0, -1], ['direita', ad, bd, 0, 1]].map(([lado, p, q, k, sinal]) => ({ lado, p, q, sinal, de: k ? fy : fx, ate: (p[k] + q[k]) / 2 }))
    .filter(f => (f.de - f.ate) * f.sinal > 1), doLado = vistas.find(f => f.lado === 'esquerda' || f.lado === 'direita')?.lado;
  // Two faces split the mouth in half and meet at the corner they share, without adding light there
  return vistas.map(({ lado, p, q, de, ate }) => { const outra = vistas.find(f => f.lado !== lado), junto = v => outra && (v === outra.p || v === outra.q), boca = !outra ? [e, d] : (lado === doLado) === (doLado === 'esquerda') ? [e, m] : [m, d]; return { lado, de, ate, pontos: envolve([...boca, p, q, ...[p, q].filter(v => !junto(v)).map(dentro)]) }; });
}
const envolve = ps => { // the outline that embraces all the points
  const o = [...ps].sort((p, q) => p[0] - q[0] || p[1] - q[1]), vira = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), meia = l => { const m = []; for (const p of l) { while (m.length > 1 && vira(m.at(-2), m.at(-1), p) <= 0) m.pop(); m.push(p); } return m.slice(0, -1); };
  return [...meia(o), ...meia(o.reverse())];
};
const RUMO = { baixo: 'to bottom', cima: 'to bottom', esquerda: 'to right', direita: 'to right' }, LUZ = [[0, .6], [.4, .24], [.75, .1], [1, .035]];

export function projetar(peca, { nome, fechar: rotulo, repetir = '', aoFechar = () => {}, em = null, cena = pacto, dados = {}, conteudo = null, medida = null } = {}) {
  const camada = document.createElement('div'), tela = document.createElement('canvas'), x = document.createElement('button'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, g = cena && tela.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'low-power' }); if (cena && !g) return null;
  camada.className = 'pj'; tela.setAttribute('role', 'img'); tela.setAttribute('aria-label', nome); x.type = 'button'; x.className = 'pj-fecha'; x.setAttribute('aria-label', rotulo); 
  const leve = Math.min(innerWidth, innerHeight) < 600, faz = (v, f) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(h)); g.attachShader(p, h); } g.bindAttribLocation(p, 0, 'p'); g.bindAttribLocation(p, 1, 's'); g.linkProgram(p); return { p, u: Array.from({ length: g.getProgramParameter(p, g.ACTIVE_UNIFORMS) }, (_, i) => { const { name, size } = g.getActiveUniform(p, i); return [name.replace('[0]', ''), g.getUniformLocation(p, name), size]; }) }; };
  let desenha = () => {}, anda = 0; const muda = () => { mede(); anda = performance.now() + 700; pede(); };
  if (cena) {
  const feita = cena.monta(leve, dados), fundo = faz(VF, cena.fundo), luzes = faz(cena.luzes, FP), fios = cena.fios && faz(cena.fios, FL), junta = l => { const d = new Float32Array(l); const v = g.createVertexArray(); g.bindVertexArray(v); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, d, g.STATIC_DRAW); for (const i of [0, 1]) { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, 3, g.FLOAT, false, 24, i * 12); } return { v, n: d.length / 6 }; }, M = junta(feita.luzes), L = fios && junta(feita.fios), vazio = g.createVertexArray();
  desenha = () => {
    const m = { ...feita.fixos, ...cena.quadro?.(T, feita), T, tela: [tela.width, tela.height], centro: onde.centro, fonte: onde.fonte, raio: onde.raio, px: onde.px }; g.viewport(0, 0, tela.width, tela.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.enable(g.BLEND);
    for (const [q, b] of [[fundo, null], [fios, L], [luzes, M]]) {
      if (!q) continue; g.useProgram(q.p); for (const [n, onde, vezes] of q.u) { const v = m[n]; if (v === undefined) throw new Error(`A cena não disse ${n}`); if (typeof v === 'number') g.uniform1f(onde, v); else g[vezes > 1 ? 'uniform3fv' : `uniform${v.length}fv`](onde, v); }
      g.bindVertexArray(b?.v ?? vazio); if (!b) { g.blendFunc(g.ONE, g.ZERO); g.drawArrays(g.TRIANGLES, 0, 3); } else { g.blendFunc(g.ONE, g.ONE); g.drawArrays(b === L ? g.LINES : g.POINTS, 0, b.n); }
    }
  };
  }
  // The scene starts when the screen is already standing
  const ABRE = 380, ESPERA = .9, feixe = document.createElement('i'), boca = document.createElement('i'), quadroDeLuz = document.createElement('div'); feixe.className = 'pj-feixe'; boca.className = 'pj-boca'; quadroDeLuz.className = 'pj-tela'; if (cena) quadroDeLuz.append(tela); if (conteudo) { quadroDeLuz.classList.add('firme'); quadroDeLuz.append(conteudo); } if (!cena) quadroDeLuz.classList.add('limpa'); camada.append(feixe, boca, quadroDeLuz, x);
  if (repetir && !quieto) { const v = document.createElement('button'); v.type = 'button'; v.className = 'pj-fecha pj-repete'; v.textContent = repetir; v.addEventListener('click', e => { e.stopPropagation(); T = 0; pede(); }); x.before(v); }
  const VOLTA = 1300; let seguir = false, T = em ?? (quieto ? cena?.parada ?? 9 : -ESPERA), saindo = false, antes = 0, quadro = 0, onde = null, partes = null; peca.append(camada);
  /** The screen sits in the middle of the page, above him. The beam is born at the top of the circle. With the phone lying down one does not fit above the other: the scene goes beside the caption, and what is read or tapped takes its place */
  function mede() {
    const L = camada.clientWidth, H = camada.clientHeight, c = peca.querySelector('.nc-rosto').getBoundingClientRect(), movido = peca.hasAttribute('data-movido'); camada.classList.toggle('movida', movido); if (movido) return medeMovido(L, H, c); camada.classList.remove('apertada'); camada.style.setProperty('--pe', 1); const k = peca.hasAttribute('data-aberta') ? peca.querySelector('.nc-fala').getBoundingClientRect().top : c.top, deitado = H < 480 && L > H, doOutroLado = c.x > L / 2, lado = doOutroLado ? L - c.x : c.right, espaco = deitado ? H - 16 : Math.max(110, Math.min(c.top, k) - 84), forma = L < 700 ? 1 : 4 / 3, pede = medida?.({ largo: deitado ? L - 2 * lado : L, alto: H, espaco });
    const l = pede?.l ?? (deitado ? Math.min(H - 66, 240) : Math.min(L * .88, 620, espaco * forma)), a = pede?.a ?? (deitado ? l : l / forma), d = Math.min(devicePixelRatio || 1, 2), m = { x: deitado && !conteudo ? (doOutroLado ? 10 : L - l - 10) : (L - l) / 2, y: deitado && !conteudo ? 56 : Math.max(8, (deitado ? 8 : 54) + (espaco - a) / 2), l, a, fx: c.x + c.width / 2, fy: c.top + 4, boca: c.width * .094 }; camada.classList.toggle('baixa', deitado || m.y < 54); camada.classList.toggle('deitada', deitado); poe(m, d);
  }
  /** He changed place (chamado/mover.js): the screen opens where there is room, and the light leaves from the side of the circle that faces it */
  function medeMovido(L, H, c) {
    const f = peca.hasAttribute('data-aberta') || peca.dataset.estado !== 'parado' ? peca.querySelector('.nc-fala').getBoundingClientRect() : null, d = Math.min(devicePixelRatio || 1, 2);
    const v = vaga({ L, A: H, rosto: c, fala: f?.width > 2 ? f : null, minimo: conteudo ? 230 : 200, quer: ({ largo, espaco }) => { const forma = largo < 700 ? 1 : 4 / 3, l = Math.min(largo * .88, 620, espaco * forma); return medida?.({ largo, alto: H, espaco }) ?? { l, a: l / forma }; } }), perto = { cima: [c.x + c.width / 2, c.top + 4], baixo: [c.x + c.width / 2, c.bottom - 4], esquerda: [c.left + 4, c.y + c.height / 2], direita: [c.right - 4, c.y + c.height / 2] }[v.onde];
    camada.style.setProperty('--pe', v.onde === 'baixo' ? 0 : 1); camada.classList.toggle('baixa', v.baixa); camada.classList.remove('deitada'); camada.classList.toggle('apertada', v.apertada); poe({ x: v.x, y: v.y, l: v.l, a: v.a, fx: perto[0], fy: perto[1], boca: c.width * .094 }, d, v.onde === 'baixo' ? -.02 : 1.02);
  }
  function poe(m, d, nasce = 1.02) {
    const { l, a } = m; for (const [n, v] of Object.entries(m)) camada.style.setProperty(`--${n}`, `${v.toFixed(1)}px`); const lt = (conteudo && tela.clientWidth) || l, at = (conteudo && tela.clientHeight) || a, larga = Math.round(lt * d), alta = Math.round(at * d); if (tela.width !== larga) tela.width = larga; if (tela.height !== alta) tela.height = alta; const raio = Math.min(lt, at) * d; onde = { centro: [tela.width / 2, tela.height / 2], fonte: [tela.width / 2, tela.height * nasce], raio: raio * (cena?.raio ?? .46), m, px: d * Math.max(.95, Math.min(1.5, raio * .39 / d / 190)) };
  }
  // Quatro marcas nos cantos dizem onde o quadro está agora, enquanto ele se levanta e flutua. A luz vai atrás
  const marcas = [[0, 0], [100, 0], [100, 100], [0, 100]].map(([a, b]) => { const i = document.createElement('i'); i.style.cssText = `position: absolute; left: ${a}%; top: ${b}%`; quadroDeLuz.append(i); return i; });
  function ilumina() {
    const fs = faces(onde.m, marcas.map(i => { const q = i.getBoundingClientRect(); return [q.x, q.y]; })); while (feixe.childElementCount < fs.length) feixe.append(document.createElement('i'));
    [...feixe.children].forEach((i, k) => { const f = fs[k]; i.hidden = !f; if (!f) return; const cores = LUZ.map(([p, o]) => [f.de + (f.ate - f.de) * p, o]).sort((p, q) => p[0] - q[0]);
      i.style.clipPath = `polygon(${f.pontos.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`; i.style.backgroundImage = `linear-gradient(${RUMO[f.lado]}, ${cores.map(([p, o]) => `rgb(255 232 180 / ${o}) ${p.toFixed(1)}px`).join(', ')})`; });
  }
  function pinta(ms = 0) {
    quadro = 0; const passo = Math.min(.05, (ms - antes) / 1000 || 0); antes = ms; if (em == null && !quieto) T += passo;
    ilumina(); desenha();
    if (!quieto && em == null && !document.hidden && (cena || T < 2.5 || seguir)) pede(); else if (ms < anda && !saindo) pede();
  }
  const pede = () => { if (!quadro) quadro = requestAnimationFrame(pinta); }, tecla = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); fechar(); } };
  function tira() { cancelAnimationFrame(quadro); olho.disconnect(); removeEventListener('resize', muda); peca.removeEventListener('nc-lugar', muda); removeEventListener('keydown', tecla, true); document.removeEventListener('visibilitychange', pede); g?.getExtension('WEBGL_lose_context')?.loseContext(); camada.remove(); aoFechar(); }
  /** Closing is immediate: the screen goes out where it is. `volta`: the scene ended by itself, and the light goes down the beam to the circle before leaving */
  function fechar({ volta = false } = {}) {
    if (saindo) return; saindo = true; camada.style.pointerEvents = 'none'; if (!camada.classList.contains('acesa')) volta = false;
    camada.classList.replace('acesa', volta ? 'voltando' : 'saindo'); if (volta) seguir = true; setTimeout(tira, quieto ? 0 : volta ? VOLTA : 350);
  }
  // The circle grows and the caption changes height: the screen follows
  const olho = new ResizeObserver(muda); for (const e of [peca.querySelector('.nc-rosto'), peca.querySelector('.nc-fala')]) olho.observe(e);
  camada.addEventListener('click', e => { if (!conteudo?.contains(e.target)) fechar(); }); tela.addEventListener('webglcontextlost', fechar); // the graphics card gave up: the conversation goes on without the scene
  addEventListener('resize', muda); peca.addEventListener('nc-lugar', muda); addEventListener('keydown', tecla, true); document.addEventListener('visibilitychange', pede); muda();
  if (em == null) setTimeout(() => { if (!saindo) camada.classList.add('acesa'); }, quieto ? 0 : ABRE);
  /** Goes to the best frame without racing through the scene, which would flicker: the screen darkens, changes and lights up. In seconds of the scene's time; returns when it is already there */
  async function salta(t) { const some = tela.animate({ opacity: [1, 0] }, { duration: 250, easing: 'ease-in', fill: 'forwards' }); await some.finished.catch(() => {}); T = t; pede(); tela.animate({ opacity: [0, 1] }, { duration: 400, easing: 'ease-out' }); some.cancel(); await new Promise(ok => setTimeout(ok, 700)); }
  /** To record frame by frame: t in seconds since the tap */
  const ate = t => { em = T = t - ESPERA - ABRE / 1000; if (!partes) { camada.classList.add('acesa'); partes = camada.getAnimations({ subtree: true }); for (const a of partes) a.pause(); } for (const a of partes) a.currentTime = Math.max(0, t * 1000 - ABRE); pinta(); };
  return { fechar, tela, ate, salta, get tempo() { return T; } };
}
