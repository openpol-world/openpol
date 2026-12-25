// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The crowd underneath everything: people seen from behind, in the dark, raising a light.
import { GENTE, MAOS, braco } from './silhuetas.js';
const semear = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const folha = (l, a) => Object.assign(document.createElement('canvas'), { width: Math.ceil(l), height: Math.ceil(a) });

const COL = 6, CORPO = [341, 512], BRACO = [170, 341], VAO = 44, FOLHA = [2048, 1454], POR = 42.6;
function folhaDeGente(k) {
  const tela = folha(FOLHA[0] * k, FOLHA[1] * k), g = tela.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, tela.width, tela.height); g.globalCompositeOperation = 'lighter';
  const por = (desenho, x, y, [l, a], ox, oy) => {
    const c = folha(l * k, a * k), q = c.getContext('2d'); q.scale(POR * k, POR * k); q.translate(ox, oy); q.fillStyle = '#fff'; desenho(q);
    const v = folha(c.width, c.height), w = v.getContext('2d'); w.drawImage(c, 0, 0); w.globalCompositeOperation = 'source-in'; w.fillStyle = '#f00'; w.fillRect(0, 0, v.width, v.height);
    g.save(); g.beginPath(); g.rect(x * k, y * k, l * k, a * k); g.clip(); g.drawImage(v, x * k, y * k); g.shadowOffsetX = tela.width * 2; for (const [tom, r] of [['#0f0', .3], ['#00f', 1.5]]) { g.shadowColor = tom; g.shadowBlur = r * POR * k; g.drawImage(c, x * k - tela.width * 2, y * k); } g.restore();
  };
  GENTE.forEach((d, i) => por(d, i % COL * CORPO[0], Math.floor(i / COL) * (CORPO[1] + VAO), CORPO, 4, 3)); MAOS.forEach((m, i) => por(braco(m, i), i * BRACO[0], 2 * (CORPO[1] + VAO), BRACO, 2, 7));
  return tela;
}

const VG = `#version 300 es
in vec2 q; in vec4 a, b, c; uniform vec2 tela, dono, fonte; uniform vec4 cam; uniform float t, acesas, so, falta, vaga; out vec2 uv, p, lado; out vec2 dentro; flat out vec4 v;
const vec2 CORPO = vec2(${CORPO[0]}. / ${FOLHA[0]}., ${CORPO[1]}. / ${FOLHA[1]}.), BRACO = vec2(${BRACO[0]}. / ${FOLHA[0]}., ${BRACO[1]}. / ${FOLHA[1]}.);
void main(){
  float s = a.y, eu = c.w, u = cam.z * s, fase = c.x * 6.2832; vec2 cab = vec2(tela.x * .5 + (a.x + cam.w) * u, cam.x + (cam.y + a.z) * u);
  // When someone is attacked, the others step back
  float longe = (cab.x - dono.x) / u; cab.x += sign(longe) * so * 2.4 * exp(-abs(longe) * .05) * u * (1. - eu);
  cab += vec2(sin(t * (.42 + .3 * c.x) + fase) * .07, sin(t * (.7 + .4 * c.z) + fase * 2.) * .035) * u;
  float sobe = smoothstep(0., .3, acesas * 1.3 - b.w), vazio = mix(step(c.z, falta), vaga, eu), aqui = 1. - so * (1. - eu); sobe *= 1. - vazio;
  vec2 pos; lado = normalize(fonte - cab); lado.x *= sign(b.z); p = vec2(0.);
  if (a.w < .5) { dentro = vec2(q.x, q.y * 24. - 3.); pos = cab + vec2((q.x - .5) * 8. * b.z, dentro.y) * u; uv = b.xy; lado *= vec2(1. / 8., 1. / 12.) * CORPO; }
  else {
    // One light lights the next: the wave starts from whoever is marked
    float giro = c.y * .1 + .085 * sin(t * .75 - a.x * .11 + fase * .12) + (1. - sobe) * c.y * .35, co = cos(giro), se = sin(giro); mat2 R = mat2(co, se, -se, co); vec2 ombro = cab + vec2(c.y * 1.86, 2.2) * u;
    if (a.w < 1.5) { pos = ombro + R * vec2((q.x - .5) * 4. * b.z, q.y * 8. - 7. + (1. - sobe) * 7.5) * u; uv = b.xy + q * BRACO; lado *= vec2(1. / 4., 1. / 8.) * BRACO; if (sobe < .02) pos = vec2(-99.); }
    else { float r = max(3., 2.7 * u); p = (q - .5) * 2.; pos = ombro + R * vec2(b.x * b.z, -6.15 + (1. - sobe) * 7.5) * u + p * r; uv = q; if (sobe < .02) pos = vec2(-99.); }
  }
  v = vec4(a.w, s, aqui * (a.w > 1.5 ? smoothstep(.55, 1., sobe) * (.8 + .2 * sin(t * (1.1 + c.z) + fase * 3.)) : 1.), a.w < .5 ? vazio * (1. + eu) : 0.);
  gl_Position = vec4(pos / tela * 2. - 1., 0., 1.); gl_Position.y *= -1.;
}`;
const FG = `#version 300 es
precision highp float; in vec2 uv, p, lado, dentro; flat in vec4 v; uniform sampler2D folha; uniform vec2 tela, fim; uniform float frio, ouro, forca, px, t, brilho; out vec4 cor;
const vec3 AZUL = vec3(.34, .54, 1.), DOURO = vec3(1., .74, .33), CLARO = vec3(1., .91, .7);
const vec2 CORPO = vec2(${CORPO[0]}. / ${FOLHA[0]}., ${CORPO[1]}. / ${FOLHA[1]}.);
void main(){
  float s = v.y, some = 1. - smoothstep(fim.x, fim.y, tela.y - gl_FragCoord.y / px);
  if (v.x > 1.5) {
    // From afar it is a dot. Up close it goes out of focus and becomes a soft hexagon, as in a lens
    float r = length(p); vec2 h = abs(p); float hx = max(h.y, h.y * .5 + h.x * .8660254), perto = smoothstep(.35, .95, s);
    float x = exp(-r * r * mix(70., 150., perto)) * 1.7 + exp(-r * r * 13.) * mix(.42, .3, perto) + exp(-r * r * 4.) * .1 * (1. - smoothstep(.7, 1., r)) + smoothstep(.34, .29, hx) * (.35 + .65 * smoothstep(.16, .32, hx)) * .3 * perto;
    cor = vec4(mix(CLARO, DOURO, smoothstep(.05, .45, r)) * x * v.z * brilho * some * forca, 0.); return;
  }
  // The body goes on below the sheet, to the end of the screen
  vec2 lugar = v.x < .5 ? uv + vec2(dentro.x, (min(dentro.y, 8.4) + 3.) / 12.) * CORPO : uv; vec4 m = texture(folha, lugar);
  float turva = smoothstep(.76, 1., s), forma = mix(m.r, smoothstep(.12, .88, m.g), turva * .9), alto = v.x < .5 ? 1. - smoothstep(3.5, 9., dentro.y) : 1.; if (v.x < .5) forma *= smoothstep(-2.95, -2.6, dentro.y);
  // A thread of light on the edge facing the glow, and a remainder that gives volume
  float fio = pow(clamp(1.04 - texture(folha, lugar + lado * .26).g, 0., 1.), 1.7), volume = pow(clamp(1. - texture(folha, lugar + lado * .7).b, 0., 1.), 2.4), borda = forma * alto * (fio * .95 + volume * .22);
  float longe = 1. - s; vec3 vem = AZUL * .8 * frio + DOURO * 1.05 * ouro, cheio = (vem * .14 * (.04 + pow(longe, 2.6)) + vec3(.0157, .0275, .0588) * .9) * forma + vem * borda * (.36 + .64 * longe);
  float traco = smoothstep(.1, .45, m.r) * pow(clamp(1.02 - m.g, 0., 1.), 1.5) * alto;
  float meu = step(1.01, v.w), dentroDele = forma * alto * meu * .05; vec3 vago = mix(DOURO, CLARO, meu * .5) * (traco * mix(.85, 1.9, meu) + dentroDele) * (.86 + .14 * sin(t * 1.6));
  cor = mix(vec4(cheio, forma), vec4(vago, 0.), clamp(v.w, 0., 1.)) * v.z * some * forca;
}`;
const VN = `#version 300 es
in vec2 q; void main(){ gl_Position = vec4(q * 2. - 1., 0., 1.); }`;
const FN = `#version 300 es
precision highp float; uniform vec2 tela, fonte, fim; uniform vec4 cam; uniform float frio, ouro, forca, px, t, neblina; out vec4 cor;
float sorte(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec2 p = vec2(gl_FragCoord.x / px, tela.y - gl_FragCoord.y / px); float dx = (p.x - fonte.x) / tela.x, dy = (p.y - cam.x) / tela.y, some = 1. - smoothstep(fim.x, fim.y, p.y);
  float faixa = exp(-dx * dx * 5.5) * (dy < 0. ? exp(-sqrt(dy * dy + .0004) * 9.5) * 1.2 : exp(-dy * dy * 260.)), chao = exp(-dx * dx * 1.6) * exp(-dy * dy * 1100.), sopro = .9 + .1 * sin(t * .4 + dx * 6.);
  vec3 c = vec3(.1, .2, .5) * frio * (faixa * .55 + chao * .5) + vec3(.86, .5, .17) * ouro * (faixa * .5 + chao * .62) * sopro;
  float graos = (sorte(gl_FragCoord.xy + fract(t) * 61.) + sorte(gl_FragCoord.yx + fract(t) * 37.) - 1.); c *= some * forca * neblina; cor = vec4(max(vec3(0.), c + graos * (.0045 + .05 * c) * step(.0004, c.r + c.b)), 0.);
}`;
function montar(gl, v, f) { const p = gl.createProgram(); for (const [tipo, fonte] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const s = gl.createShader(tipo); gl.shaderSource(s, fonte); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); } gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; }

const noMonitor = (l, h) => ({ horizonte: h * .7, desce: 0, escala: Math.min(h * .043, l * .034), eu: .74, fim: [h * 1.2, h * 1.4] });
const noCelular = (l, h) => ({ horizonte: h * .37, desce: h * .29, escala: l * .062, eu: .5, fim: [h * .43, h * .56] });
export const LUGAR = (l, h) => l > 860 ? noMonitor(l, h) : noCelular(l, h);
const PARADA = { forca: 1, acesas: 0, ouro: 0, frio: 1, so: 0, falta: 0, vaga: 0, baixa: 0, brilho: 1, neblina: 1 };

export function multidao(tela, { lugar = LUGAR, sozinha = false } = {}) {
  const gl = tela.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' }), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; if (!gl) return null;
  const G = montar(gl, VG, FG), N = montar(gl, VN, FN), pequeno = innerWidth < 700, em = (p, n) => gl.getAttribLocation(p.p, n);
  const quadro = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quadro); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const pessoas = gl.createBuffer(), va = gl.createVertexArray(), vn = gl.createVertexArray();
  gl.bindVertexArray(vn); gl.enableVertexAttribArray(em(N, 'q')); gl.vertexAttribPointer(em(N, 'q'), 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(va); gl.enableVertexAttribArray(em(G, 'q')); gl.vertexAttribPointer(em(G, 'q'), 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, pessoas);
  ['a', 'b', 'c'].forEach((n, i) => { const l = em(G, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(l, 1); });
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, folhaDeGente(pequeno ? .5 : 1)); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const ALTURA = 3.1, FILEIRAS = 12; let L = 1, H = 1, D = 1, onde, total = 0, dono = [0, 0], feito = '', vivo = true, rodando = false, antes = 0, media = 16, pesados = 0, teto = 1.5; const tem = { ...PARADA }, quer = { ...PARADA };

  function juntar() {
    const sorte = semear(20261223), d = [], cel = (i, k) => k ? [i * BRACO[0] / FOLHA[0], 2 * (CORPO[1] + VAO) / FOLHA[1]] : [i % COL * CORPO[0] / FOLHA[0], Math.floor(i / COL) * (CORPO[1] + VAO) / FOLHA[1]]; total = 0;
    const por = (...x) => { d.push(...x); total++; }, meu = 2, eX = L * onde.eu; let ultimo = -1;
    for (let f = FILEIRAS - 1; f >= 0; f--) {
      const s = .76 ** f, u = onde.escala * s, cabe = L / u, vao = 3.75, grupo = [[], [], []], xEu = (eX - L / 2) / u, comeco = -cabe / 2 - 5 + (f === meu ? 0 : sorte() * vao), n = Math.ceil((cabe + 10) / vao);
      const lugares = Array.from({ length: n }, (_, i) => comeco + i * vao + (sorte() - .5) * 1.5).filter(x => f === meu ? Math.abs(x - xEu) > 3.1 : f < meu ? Math.abs(x - xEu) > 4.6 - f * .5 : true); if (f === meu) lugares.push(xEu);
      for (const x of lugares) {
        const eu = f === meu && x === xEu ? 1 : 0; let tipo; do tipo = Math.floor(sorte() * GENTE.length); while (tipo === ultimo); ultimo = tipo; if (eu) tipo = 9;
        const lado = sorte() < .5 ? -1 : 1, jy = eu ? -.1 : (sorte() - .5) * 1.1, fase = sorte(), vazio = eu ? 2 : .02 + sorte() * .98, dist = Math.min(1, Math.hypot((x - xEu) * u / L, f * .06) * 1.15), ordem = eu ? 0 : Math.min(.97, dist * .62 + sorte() * .38), largo = .93 + sorte() * .16;
        grupo[1].push([x, s, jy, 0, ...cel(tipo, 0), largo * lado, ordem, fase, lado, vazio, eu]);
        if (eu || sorte() < (f < 3 ? .5 : .62)) { const luzes = MAOS.map((m, i) => i).filter(i => MAOS[i][1]), tem = eu || f > 4 || sorte() < .8, i = eu ? 3 : tem ? luzes[Math.floor(sorte() * luzes.length)] : [0, 4, 8][Math.floor(sorte() * 3)]; grupo[0].push([x, s, jy, 1, ...cel(i, 1), lado, ordem, fase, lado, vazio, eu]); if (tem) grupo[2].push([x, s, jy, 2, MAOS[i][0], 0, lado, ordem, fase, lado, vazio, eu]); }
      }
      for (const g of grupo) for (const x of g) por(...x);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, pessoas); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); dono = [eX, .76 ** meu];
  }
  function medir() {
    const l = tela.clientWidth, h = tela.clientHeight; if (!l || !h) return; L = l; H = h; D = Math.min(devicePixelRatio || 1, teto, Math.sqrt(2.6e6 / (L * H))); tela.width = Math.round(L * D); tela.height = Math.round(H * D); onde = lugar(L, H);
    const novo = [Math.round(L / 40), Math.round(onde.escala), onde.eu].join(); if (novo !== feito) { feito = novo; juntar(); } if (!rodando) pintar(antes);
  }
  function pintar(ms, e = tem) {
    if (!onde) return; const x = { ...PARADA, ...e }, t = calmo ? 7 : ms / 1000, desce = x.baixa * (onde.desce ?? 0), alto = onde.horizonte + desce, cam = [alto, ALTURA, onde.escala, calmo ? 0 : Math.sin(t * .06) * .35], fonte = [L * onde.eu, alto - H * .1];
    gl.viewport(0, 0, tela.width, tela.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); if (x.forca < .004) return;
    for (const [P, v] of [[N, vn], [G, va]]) {
      gl.useProgram(P.p); gl.bindVertexArray(v); gl.uniform2f(P.u.tela, L, H); gl.uniform4fv(P.u.cam, cam); gl.uniform2fv(P.u.fonte, fonte); gl.uniform2f(P.u.fim, onde.fim[0] + desce, onde.fim[1] + desce); gl.uniform1f(P.u.px, D); gl.uniform1f(P.u.t, t); for (const n of ['forca', 'frio', 'ouro']) gl.uniform1f(P.u[n], x[n]);
      if (P === N) { gl.uniform1f(P.u.neblina, x.neblina); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } else { for (const n of ['acesas', 'so', 'falta', 'vaga', 'brilho']) gl.uniform1f(P.u[n], x[n]); gl.uniform2fv(P.u.dono, dono); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, total); }
    }
  }
  function passo(ms) {
    if (!vivo || calmo) { rodando = false; return; } const dt = Math.max(0, Math.min(.5, (ms - antes) / 1000)); antes = ms;
    media += ((dt * 1000 || 16) - media) * .04; if (media > 30 && teto > .6 && ++pesados > 50) { teto = Math.max(.6, D * .72); media = 16; pesados = 0; medir(); }
    for (const n in quer) tem[n] += (quer[n] - tem[n]) * (1 - Math.exp(-dt * (n === 'acesas' ? 1.5 : 2.4))); pintar(ms); requestAnimationFrame(passo);
  }
  const andar = () => { if (sozinha) return; if (calmo) { Object.assign(tem, quer); pintar(0); } else if (!rodando && vivo) { rodando = true; antes = performance.now(); requestAnimationFrame(passo); } };
  new ResizeObserver(medir).observe(tela); medir();
  document.addEventListener('visibilitychange', () => { vivo = !document.hidden; if (vivo) andar(); }); andar();
  return { ir(e, ja) { Object.assign(quer, e); if (ja) Object.assign(tem, quer); andar(); }, pintar, get estado() { return { ...tem }; } };
}
