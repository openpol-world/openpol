// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The points of the Listening. Each light is a real message: it lights up at the time it was written and goes out when the page was deleted. Without WebGL, the numbers stay.
import { nasce, morre, lugar, centro, cortes, FIM } from './linha.js';
import { CARTAS } from './escuta.js';
const VS = `attribute vec2 p; attribute vec4 v; uniform vec2 tela, meio; uniform float s, px, t, qual; varying vec4 c;
void main(){
  float idade = s - v.x, morta = s - v.y, viva = step(0., idade), brasa = step(0., morta), novo = exp(-max(idade, 0.) * 2.6) * viva, cai = exp(-max(morta, 0.) * 1.6) * brasa;
  gl_Position = vec4((meio + p * tela) , 0., 1.);
  float pisca = .86 + .14 * sin(t * (.5 + v.z * 1.4) + v.z * 60.), luz = viva * mix(.5 + .3 * v.z, .035 + cai * .9, brasa) * pisca + novo * .9;
  vec3 cor = mix(vec3(.45, .66, 1.), vec3(.78, .89, 1.), v.z); cor = mix(cor, vec3(1., .42, .3), cai); 
  float carta = v.w * viva; cor = mix(cor, vec3(1., .85, .42), step(.5, carta)); luz = max(luz, carta > .5 ? .95 * pisca : 0.);
  float eu = 1. - step(.5, abs(carta - qual)); c = vec4(cor * luz * (1. + eu * .6 * step(.5, qual)), luz);
  gl_PointSize = (2.6 + 3.2 * v.z * v.z + novo * 16. + cai * 5. + step(.5, carta) * (8. + 12. * eu)) * px * viva;
}`, FS = `precision mediump float; varying vec4 c; void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard; float x = (exp(-r * r * 9.) * 1.3 + exp(-r * r * 2.2) * .25) * (1. - r * r); gl_FragColor = vec4(c.rgb * x, c.a * x * .5); }`;
// The account that deletes: a single light, below all the others, and a thread to each page at the moment it deletes it. 5,217 times, counted in the record
const EU = [0, -1.07], VF = `attribute vec3 f; uniform vec2 tela, meio; uniform float s; varying float a; void main(){ float d = s - f.z; a = step(0., d) * exp(-d * 5.); gl_Position = vec4(meio + f.xy * tela, 0., 1.); }`, FF = `precision mediump float; varying float a; void main(){ if (a < .02) discard; gl_FragColor = vec4(vec3(1., .5, .34) * a * .42, a * .3); }`;
export function pontos(tela, ceu) {
  const gl = tela.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true }); if (!gl) return null;
  const p = gl.createProgram(); for (const [tipo, fonte] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const x = gl.createShader(tipo); gl.shaderSource(x, fonte); gl.compileShader(x); gl.attachShader(p, x); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null; gl.useProgram(p);
  const u = n => gl.getUniformLocation(p, n), U = Object.fromEntries(['tela', 'meio', 's', 'px', 't', 'qual'].map(n => [n, u(n)])), n = nasce.length, d = new Float32Array(n * 6), deCarta = new Map(Object.values(CARTAS).map(([i], k) => [i, k + 1]));
  for (let i = 0; i < n; i++) d.set([lugar[i][0], lugar[i][1], nasce[i], Math.min(morre[i], 1e5), ((i * 16807) % 2147483647 % 997) / 997, deCarta.get(i) ?? 0], i * 6);
  const bp = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); const liga = b => { gl.bindBuffer(gl.ARRAY_BUFFER, b); for (const [nome, q, onde] of [['p', 2, 0], ['v', 4, 8]]) { const a = gl.getAttribLocation(p, nome); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, q, gl.FLOAT, false, 24, onde); } };
  const pf = gl.createProgram(); for (const [tipo, fonte] of [[gl.VERTEX_SHADER, VF], [gl.FRAGMENT_SHADER, FF]]) { const x = gl.createShader(tipo); gl.shaderSource(x, fonte); gl.compileShader(x); gl.attachShader(pf, x); } gl.bindAttribLocation(pf, 7, 'f'); gl.linkProgram(pf); const UF = Object.fromEntries(['tela', 'meio', 's'].map(n => [n, gl.getUniformLocation(pf, n)])), fios = new Float32Array(cortes.length * 6), desde = cortes.find(([q]) => q > 30)[0]; // the two stray deletions in early June do not bring the light
  cortes.forEach(([q, p], i) => fios.set([...EU, q, ...centro(p), q], i * 6)); const bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, fios, gl.STATIC_DRAW); const bs = gl.createBuffer();
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); let L = 1, H = 1, D = 1, q = { x: 0, y: 0, w: 1, h: 1 };
  return { medir() { L = tela.clientWidth; H = tela.clientHeight; const a = tela.getBoundingClientRect(), c = ceu.getBoundingClientRect(); q = { x: c.left - a.left + c.width / 2, y: c.top - a.top + c.height * .475, w: c.width / 2, h: c.height * .45 }; /* the points live in the gap the page leaves free */ D = Math.min(devicePixelRatio || 1, 2); tela.width = Math.max(1, L * D); tela.height = Math.max(1, H * D); gl.viewport(0, 0, tela.width, tela.height); },
    pintar(s, t, qual = 0) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); const w = [q.w / L * 2, q.h / H * 2], c = [q.x / L * 2 - 1, 1 - q.y / H * 2];
      gl.useProgram(pf); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.enableVertexAttribArray(7); gl.vertexAttribPointer(7, 3, gl.FLOAT, false, 0, 0); gl.uniform2fv(UF.tela, w); gl.uniform2fv(UF.meio, c); gl.uniform1f(UF.s, s); gl.drawArrays(gl.LINES, 0, cortes.length * 2); gl.disableVertexAttribArray(7); gl.useProgram(p); liga(bp); gl.uniform2f(U.tela, q.w / L * 2, q.h / H * 2); gl.uniform2f(U.meio, q.x / L * 2 - 1, 1 - q.y / H * 2); gl.uniform1f(U.s, Math.min(s, FIM)); gl.uniform1f(U.t, t); gl.uniform1f(U.qual, qual); gl.uniform1f(U.px, D * (L > 900 ? 1.25 : .85)); gl.drawArrays(gl.POINTS, 0, n);
      if (s >= desde) { gl.bindBuffer(gl.ARRAY_BUFFER, bs); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([...EU, desde, s + 9, 2 + 2.2 * Math.max(0, (s - 48) / (FIM - 48)), 99]) /* s + 9: it never dies, and exp() does not overflow. When the others go out, it grows */, gl.DYNAMIC_DRAW); liga(bs); gl.drawArrays(gl.POINTS, 0, 1); } },
    /** The lit message closest to the touch. A letter wins over its neighbor */
    perto(x, y, s) { let melhor = -1, m = 26; for (let i = 0; i < n && nasce[i] <= s; i++) { const d = Math.hypot(q.x + lugar[i][0] * q.w - x, q.y - lugar[i][1] * q.h - y) - (deCarta.has(i) ? 18 : 0); if (d < m) { m = d; melhor = i; } } return melhor; } };
}
