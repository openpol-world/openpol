// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The shadow of a clip in the sky: people singing, marching and holding hands, against the light.
// Today this is our own drawing. A real clip may replace it only once there is written permission (publicacao.js).
import { GENTE, VOLTA, dedo, membro, roda } from './silhuetas.js';
const entre = (a, b, k) => a + (b - a) * k, rampa = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); }, sorte = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const tom = (g, v) => { const c = Math.round(v * 255); g.fillStyle = g.strokeStyle = `rgb(${c} ${c} ${c})`; };
const em = (g, x, y, s, giro, f, vira = 1) => { g.save(); g.translate(x, y); g.rotate(giro); g.scale(s * vira, s); f(); g.restore(); };
function mao(g, x, y, a, lado = 1) {
  const cx = x + Math.sin(a) * .46, cy = y - Math.cos(a) * .46; roda(g, cx, cy, .37, .5, a);
  [-.5, -.17, .14, .46].forEach((d, k) => dedo(g, cx + Math.sin(a + d) * .32, cy - Math.cos(a + d) * .32, a + d * .72, [.7, .9, .86, .66][k], .118)); dedo(g, x + Math.sin(a + .9 * lado) * .34, y - Math.cos(a + .9 * lado) * .34, a + .95 * lado, .62, .13);
}
const bracoAte = (g, o, c, m, aberta = true, lado = 1) => { membro(g, ...o, .58, ...c, .43); membro(g, ...c, .44, ...m, .25); if (aberta) mao(g, ...m, Math.atan2(m[0] - c[0], c[1] - m[1]), lado); };
function dePe(g, { ombro = 1.95, cintura = 1.25, quadril = 1.5, peso = 0 } = {}) {
  roda(g, 0, .9, .42, .9); for (const d of [1, -1]) {
    g.beginPath(); g.moveTo(-.05 * d, 1); g.lineTo(.42 * d, 1); g.bezierCurveTo(.5 * d, 1.5, ombro * .7 * d, 1.55, ombro * .93 * d, 1.9); g.bezierCurveTo(ombro * 1.1 * d, 2.15, ombro * 1.02 * d, 2.9, ombro * .88 * d, 3.5); g.bezierCurveTo(ombro * .8 * d, 4.4, cintura * d, 4.6, cintura * d, 5.4); g.bezierCurveTo(cintura * d, 6.1, quadril * 1.04 * d, 6.5, quadril * d, 7.6); g.lineTo(-.05 * d, 7.8); g.fill();
    membro(g, .72 * d, 7.3, .82, (.95 + peso * .35 * d) * d, 10.8, .56); membro(g, (.95 + peso * .35 * d) * d, 10.8, .54, (1.25 + peso * .15 * d) * d, 15, .4);
  }
}
const deLado = g => { roda(g, .1, -.12, .84, .92); g.beginPath(); g.moveTo(-.55, -.7); g.bezierCurveTo(-.78, -.45, -.76, -.25, -.78, -.12); g.lineTo(-1.02, .16); g.lineTo(-.8, .26); g.lineTo(-.86, .4); g.lineTo(-.78, .5); g.lineTo(-.82, .64); g.bezierCurveTo(-.82, .92, -.6, .98, -.3, .92); g.lineTo(.5, .6); g.fill(); };
const crespo = (g, x, y, r) => { roda(g, x, y, r * .95, r * .92); for (let i = 0; i < 46; i++) { const v = i / 46 * VOLTA, k = sorte(i * 3 + 7); roda(g, x + Math.cos(v) * r * (.86 + k * .12), y + Math.sin(v) * r * (.82 + k * .13), .1 + k * .14); } };
const deitado = (l, a) => l > a;

function palco(g, l, a, t) {
  const largo = deitado(l, a), u = largo ? a * .052 : a * .036, bate = Math.sin(t * 2.5), meio = Math.sin(t * 1.25), sobe = rampa(Math.sin(t * .75 - .75), -.6, .55);
  tom(g, 0);
  em(g, largo ? l * .165 : l * .14, (largo ? a * .31 : a * .2) + Math.abs(bate) * u * .08, u * .96, .05 + meio * .02, () => {
    em(g, 0, 0, 1, .16 + bate * .05, () => { roda(g, 0, -.04, .8, 1); roda(g, .05, -.42, .92, .72); roda(g, -.62, -.1, .3, .16); }); dePe(g, { ombro: 2.1, cintura: 1.35, peso: meio * .6 });
    em(g, .5, 6.1, 1, .47, () => { roda(g, .2, 0, 1.45, 1.25); roda(g, 1.75, .06, 1.7, 1.5); g.fillRect(-6, -.16, 5.4, .32); g.beginPath(); g.roundRect(-7.3, -.42, 1.5, .72, .2); g.fill(); });
    bracoAte(g, [-1.75, 2.35], [-3.5, 4.4], [-3.9, 3.9 + meio * .3], false); roda(g, -3.95, 3.9 + meio * .3, .42, .42); bracoAte(g, [1.75, 2.35], [3.35, 4.6], [1.9, 6 + Math.sin(t * 7.5) * .55], false);
  });
  em(g, largo ? l * .845 : l * .72, (largo ? a * .25 : a * .115) + bate * u * .07, u, -.035 + meio * .035, () => {
    em(g, 0, .1, 1, -.1 - sobe * .16 + bate * .03, () => { deLado(g); crespo(g, .32, -.34, 1.12); }); dePe(g, { ombro: 1.8, cintura: 1.15, quadril: 1.45, peso: -meio * .7 });
    membro(g, -1.5, 1.15, .1, -2.3, 15, .13); em(g, -1.36, .72, 1, -.75, () => { g.beginPath(); g.roundRect(-.2, -.5, .4, 1.3, .18); g.fill(); roda(g, 0, -.45, .29, .34); });
    bracoAte(g, [1.5, 2.35], [2.7, 4.4], [-1.2, 3.7], false); roda(g, -1.66, 3.55, .4, .42);
    bracoAte(g, [-1.5, 2.35], [entre(-2.9, -3.3, sobe), entre(4.6, .7, sobe)], [entre(-3.2, -3.1, sobe) + bate * .16, entre(7, -2.1, sobe)], true, 1);
  });
}
function fileira(g, l, y, u, n, claro, sem, t, vai) {
  tom(g, claro); for (let i = -1; i <= n; i++) { const f = sorte(i * 7 + sem), passo = t * 3.3 + f * VOLTA; em(g, (i + .5 + (f - .5) * .45) / n * l + vai + Math.sin(passo) * u * .12, y + (f - .5) * u * 1.1 - Math.abs(Math.sin(passo)) * u * .24, u, Math.sin(passo) * .03, () => { GENTE[(i * 5 + sem + 24) % 12](g); g.fillRect(-2.2, 9, 4.4, 40); }, f < .5 ? -1 : 1); }
}
function bandeira(g, x, y, s, t, vira) {
  em(g, x, y, s, Math.sin(t * 1.1 + x) * .07, () => {
    membro(g, 0, 9, .16, 0, -6, .12); g.beginPath(); g.moveTo(0, -6); for (let i = 1; i <= 14; i++) { const k = i / 14; g.lineTo(k * 6.6, -6 + Math.sin(k * 5.2 - t * 4.2) * .7 * k + k * .5); }
    for (let i = 14; i >= 0; i--) { const k = i / 14; g.lineTo(k * 6.4, -2.2 + Math.sin(k * 5.2 - t * 4.2 - .3) * .75 * k + k * .7); } g.fill();
  }, vira);
}
function marcha(g, l, a, t) {
  const largo = deitado(l, a), U = largo ? a : l * 1.1, chao = largo ? a * .47 : a * .3, vai = t * U * .012;
  fileira(g, l, chao - U * .02, U * .03, largo ? 19 : 9, .34, 3, t, vai * .5); tom(g, .2); bandeira(g, l * .3 + vai * .8, chao - U * .02, U * .034, t, 1); bandeira(g, l * .9 + vai * .8, chao, U * .036, t + 2, -1);
  fileira(g, l, chao + U * .05, U * .05, largo ? 11 : 5, .14, 8, t, vai); tom(g, .06); bandeira(g, l * (largo ? .1 : .16) + vai, chao + U * .03, U * .055, t + 1, 1);
  em(g, l * (largo ? .84 : .74) + vai, chao, U * .046, Math.sin(t * 1.65) * .06, () => { membro(g, 0, 6, .15, 0, -4, .13); g.beginPath(); g.roundRect(-3, -7.4, 6, 3.8, .3); g.fill(); });
  fileira(g, l, chao + U * .17, U * .082, largo ? 6 : 3, 0, 5, t, vai * 1.5);
}
function maos(g, l, a, t) {
  const largo = deitado(l, a), n = largo ? 10 : 5, U = largo ? a * .07 : l * .1, chao = largo ? a * .6 : a * .4;
  fileira(g, l, chao, U * .55, largo ? 13 : 6, .3, 4, t * .5, 0);
  for (const i of [...Array(n).keys()].sort((x, y) => sorte(x * 3 + 1) - sorte(y * 3 + 1))) {
    const f = sorte(i * 13 + 5), h = sorte(i * 3 + 1), s = U * (.72 + h * .6), chega = rampa(t, f * 1.3 - .8, f * 1.3 + .9), lado = f < .5 ? -1 : 1, abre = (f - .5) * 2.2; tom(g, .22 * (1 - h));
    em(g, (i + .5 + (f - .5) * .5) / n * l, chao - s * (1.6 - (sorte(i + 40) - .5) * 1.8) + (1 - chega) * s * 6, s, Math.sin(t * 1.35 + f * 5) * .09, () => { bracoAte(g, [abre * .1, 7.6], [abre * .9 + lado * .5, 3.2], [abre * 1.3, -.6 + Math.sin(t * 2.1 + i) * .16], true, lado); });
  }
  fileira(g, l, chao + U * 1.7, U * .95, largo ? 9 : 4, .04, 9, t * .5, 0);
}
function crianca(g, l, a, t) {
  const largo = deitado(l, a), u = largo ? a * .06 : l * .085, bate = Math.sin(t * 1.9), chao = largo ? a * .52 : a * .4;
  fileira(g, l, chao, u * .55, largo ? 14 : 6, .26, 11, t * .4, 0);
  for (const [x, tipo, k, vira] of largo ? [[.125, 0, 1, 1], [.865, 9, .9, -1]] : [[.36, 0, 1, 1]]) em(g, l * x + bate * u * .15, chao - u * (.6 - (1 - k) * 2), u * k, bate * .03, () => {
    tom(g, 0); GENTE[tipo](g); g.fillRect(-2, 9, 4, 20); g.beginPath(); g.moveTo(-.95, .2); g.bezierCurveTo(-1.05, -1.2, -.78, -1.9, -1, -3); g.lineTo(1, -3); g.bezierCurveTo(.78, -1.9, 1.05, -1.2, .95, .2); g.fill(); for (const d of [1, -1]) { membro(g, .75 * d, -.5, .42, 1.02 * d, 1.2, .3); membro(g, 1.02 * d, 1.2, .3, .92 * d, 2.7, .22); }
    em(g, 0, -4.75 - Math.abs(bate) * .1, .72, -bate * .06, () => { roda(g, 0, .9, .4, .8); roda(g, 0, -.05, .84, .98); roda(g, .06, -.3, .95, .88); roda(g, 0, 2.3, 1.25, .8); bracoAte(g, [1, 1.95], [2.5, .5], [2.8 + bate * .4, -1.9], true, -1); bracoAte(g, [-1, 1.95], [-2.4, .7], [-3 + bate * .4, -1.6], true, 1); });
  }, vira);
  fileira(g, l, chao + u * 3.4, u * .95, largo ? 8 : 4, .05, 2, t * .4, 0);
}
function juntos(g, l, a, t) {
  const largo = deitado(l, a), u = largo ? a * .05 : l * .06, vao = u * 7.8, bate = Math.sin(t * 1.15), sobe = rampa(t, .2, 2.8), y = largo ? a * .47 : a * .31, tipos = [5, 0, 2, 9, 7, 3, 10, 1], meio = l / 2 - vao * (tipos.length / 2 - .5);
  fileira(g, l, y + u * .3, u * .5, largo ? 17 : 8, .3, 6, t * .4, bate * u * .3); tom(g, 0);
  const lista = tipos.map((tipo, i) => { const f = sorte(i * 17 + 3); return { x: meio + i * vao + bate * u * .7, y: y + (f - .5) * u * 1.3, s: u * (.95 + f * .14), tipo }; });
  lista.forEach((p, i) => {
    em(g, p.x, p.y, p.s, bate * .05, () => { GENTE[p.tipo](g); g.fillRect(-2, 9, 4, 30); }); const q = lista[i + 1]; if (!q) return;
    const mx = (p.x + q.x) / 2 + bate * u * .45, my = (p.y + q.y) / 2 + u * entre(6.8, -2.6, sobe);
    for (const [z, lado] of [[p, 1], [q, -1]]) { const o = [z.x + 1.75 * z.s * lado, z.y + 2.3 * z.s], c = [entre(o[0], mx, .52) + lado * u * .45, entre(o[1], my, .46) + u * .75]; membro(g, ...o, .56 * u, ...c, .42 * u); membro(g, ...c, .42 * u, mx, my + .3 * u, .27 * u); } roda(g, mx - .16 * u, my, .36 * u, .52 * u, .5); roda(g, mx + .16 * u, my, .36 * u, .52 * u, -.5);
  });
}
const CENAS = [[palco, 9, [.5, .36]], [marcha, 8, [.46, .34]], [juntos, 8.5, [.5, .36]], [maos, 7.5, [.54, .34]], [crianca, 8, [.48, .38]]], TROCA = 1.7, CICLO = CENAS.reduce((s, c) => s + c[1], 0);

function clarao(g, l, a, [x, y], t) {
  tom(g, 0); g.fillRect(0, 0, l, a); const r = Math.hypot(l, a) * .62, d = g.createRadialGradient(x * l, y * a, 0, x * l, y * a, r), v = c => `rgb(${c} ${c} ${c})`;
  for (const [p, c] of [[0, 236], [.1, 212], [.24, 164], [.42, 106], [.66, 50], [1, 12]]) d.addColorStop(p, v(c)); g.fillStyle = d; g.fillRect(0, 0, l, a);
}

const V = `#version 300 es
out vec2 uv; void main(){ uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(uv * 2. - 1., 0., 1.); uv.y = 1. - uv.y; }`;
const F = `#version 300 es
precision highp float; in vec2 uv; out vec4 saida; uniform sampler2D cena; uniform vec2 luz, passo; uniform vec3 cor; uniform float t, clipe;
float sorte(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float claro(vec2 p, float turvo){ float l = dot(textureLod(cena, p, turvo).rgb, vec3(.3, .59, .11)); return mix(l, smoothstep(.04, .9, l), clipe); }
void main(){
  // The shadow: from each point, walk towards the light. Whoever is in the way darkens what is behind
  vec2 p = uv + passo * vec2(sin(t * 6.1) + sin(t * 10.7), sin(t * 8.3)) * .3, d = (luz - p) * .86 / 26., q = p + d * sorte(gl_FragCoord.xy + fract(t)); float soma = 0., peso = 0., w = 1.;
  for (int i = 0; i < 26; i++) { soma += claro(q, 1.6) * w; peso += w; w *= .95; q += d; }
  float raios = soma / peso, l = claro(p, 1.1) * .5 + raios * raios * .8; l = 1. - exp(-l * 1.25);
  vec2 b = abs(uv - .5) * 2.; l *= 1. - .8 * smoothstep(.55, 1.12, length(b * vec2(.82, .9))); l *= .97 + .03 * sin(t * 9.) * sin(t * 5.3);
  saida = vec4(cor * l + (sorte(gl_FragCoord.xy + fract(t * .7) * 53.) - .5) * .012 * cor, 0.);
}`;

export function sombra({ clipe = null } = {}) {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, tela = document.createElement('canvas'), gl = tela.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'low-power' }); if (!gl) return null;
  const p = gl.createProgram(); for (const [tipo, fonte] of [[gl.VERTEX_SHADER, V], [gl.FRAGMENT_SHADER, F]]) { const s = gl.createShader(tipo); gl.shaderSource(s, fonte); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); } gl.linkProgram(p); gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray());
  const u = n => gl.getUniformLocation(p, n), U = Object.fromEntries(['luz', 'passo', 'cor', 't', 'clipe'].map(n => [n, u(n)]));
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const cena = document.createElement('canvas'), g = cena.getContext('2d', { alpha: false }), outra = document.createElement('canvas'), h = outra.getContext('2d', { alpha: false }); let l = 0, a = 0, antes = -1e9, novo = false, video = null;
  if (clipe) { const v = document.createElement('video'); Object.assign(v, { src: clipe, muted: true, loop: true, playsInline: true, preload: 'auto' }); v.addEventListener('loadeddata', () => { video = v; novo = true; if (!calmo) v.play().catch(() => {}); }, { once: true }); }
  function medir(L, A) {
    const k = Math.sqrt(150000 / (L * A)), nl = Math.max(2, Math.round(L * k)), na = Math.max(2, Math.round(A * k)); if (nl === l && na === a) return; l = nl; a = na; for (const c of [tela, cena, outra]) { c.width = l; c.height = a; } novo = true;
  }
  const quadro = (c, i, t) => { const [f, , luz] = CENAS[i]; clarao(c, l, a, luz, t); f(c, l, a, t); return luz; };
  function pintar(ms, cor = [1, 1, 1]) {
    if (!l || (!novo && (calmo || ms - antes < 40))) return false; antes = ms; novo = false; let luz = [.5, .4];
    if (video) { const { videoWidth: vl, videoHeight: va } = video, k = Math.max(l / vl, a / va); g.drawImage(video, (l - vl * k) / 2, (a - va * k) * .42, vl * k, va * k); }
    else {
      let t = calmo ? 3.6 : (ms / 1000) % CICLO, i = 0; while (t >= CENAS[i][1]) t -= CENAS[i++][1]; luz = quadro(g, i, t);
      const k = rampa(t, CENAS[i][1] - TROCA, CENAS[i][1]); if (k > 0 && !calmo) { const j = (i + 1) % CENAS.length, vem = quadro(h, j, t - CENAS[i][1]); g.globalAlpha = k; g.drawImage(outra, 0, 0); g.globalAlpha = 1; luz = luz.map((x, n) => entre(x, vem[n], k)); }
    }
    gl.viewport(0, 0, l, a); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cena); gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform2f(U.luz, ...luz); gl.uniform2f(U.passo, 1 / l, 1 / a); gl.uniform3f(U.cor, ...cor); gl.uniform1f(U.t, calmo ? 0 : (ms / 1000) % 1000); gl.uniform1f(U.clipe, video ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); return true;
  }
  return { tela, pintar, medir, get clipe() { return video; } };
}
