// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The points of light of the Cases. Each point is [x, y, light, color]: color 0 is warm, 1 is cold and 2 is red. Unit: 1 is the radius of the drawing.
// Here the scene rules the time, not the scrolling: `dur` is the seconds, `espalha` is how much some arrive after others,
// `corta` fades out before changing, `anda` moves in slowly and `voo` sends a light across the screen, `carros` drives along the streets `ultimas` are the ones that go out after the others, and `acendem` the ones that light up later, one by one. Without WebGL, only the text stays.
const VP = `attribute vec4 a, b; attribute vec2 s; uniform vec2 tela, foco; uniform float raio, k, espalha, corta, t, px, calmo, forte; varying vec3 cor; varying float f;
void main(){
  float m = clamp(k * (1. + espalha) - s.x * espalha, 0., 1.); m = m * m * (3. - 2. * m); bool c = corta > .5; float n = c ? step(.5, m) : m;
  vec2 p = mix(a.xy, b.xy, n), d = b.xy - a.xy; if (!c) p += vec2(-d.y, d.x) * sin(m * 3.1416) * (s.y - .5) * .4;
  p += calmo * vec2(sin(t * (.25 + s.x * .3) + s.y * 40.), cos(t * (.22 + s.y * .3) + s.x * 40.)) * .0035;
  vec2 xy = foco + p * raio; gl_Position = vec4(xy / tela * 2. - 1., 0., 1.); gl_Position.y *= -1.;
  float luz = c ? (m < .5 ? a.z * (1. - 2. * m) : b.z * (2. * m - 1.)) : mix(a.z, b.z, m), q = mix(a.w, b.w, n);
  f = luz * (.45 + .55 * s.x) * (.9 + .1 * calmo * sin(t * (.4 + s.y) + s.x * 60.));
  vec3 quente = mix(vec3(.98, .7, .32), vec3(1., .92, .72), s.x * s.x), fria = mix(vec3(.4, .62, 1.), vec3(.84, .93, 1.), s.x * s.x), rubra = mix(vec3(1., .3, .22), vec3(1., .66, .56), s.x * s.x);
  cor = q < 1. ? mix(quente, fria, q) : mix(fria, rubra, q - 1.);
  gl_PointSize = (2.8 + 4.6 * pow(s.x, 4.) + max(0., luz - 1.) * 46.) * forte * px;
}`;
// The light that leaves: the head and the trail run along the same curve
const VV = `attribute vec2 r; uniform vec2 tela, de, meio, ate; uniform float voo, px; varying vec3 cor; varying float f;
void main(){ float u = max(0., voo - r.x * .36), i = 1. - u; vec2 xy = i * i * de + 2. * i * u * meio + u * u * ate; xy += (r.y - .5) * r.x * 5.; gl_Position = vec4(xy / tela * 2. - 1., 0., 1.); gl_Position.y *= -1.; f = pow(1. - r.x, 2.2) * (r.x < .004 ? 1.5 : .8) * smoothstep(0., .03, voo); cor = mix(vec3(1., .95, .86), vec3(1., .42, .26), min(1., r.x * 2.4)); gl_PointSize = (r.x < .004 ? 26. : 5.5 - 3. * r.x) * px; }`;
// The cars of a city that does not know yet
const VC = `attribute vec4 r; attribute vec3 q; uniform vec2 tela, foco; uniform float raio, t, px, luz; varying vec3 cor; varying float f;
void main(){ float u = fract(q.x + t * q.y); vec2 xy = foco + mix(r.xy, r.zw, u) * raio; gl_Position = vec4(xy / tela * 2. - 1., 0., 1.); gl_Position.y *= -1.; f = luz * smoothstep(0., .06, u) * smoothstep(1., .94, u); cor = q.z > .5 ? vec3(1., .34, .24) : vec3(1., .97, .88); gl_PointSize = 9. * px; }`;
const FP = `precision mediump float; varying vec3 cor; varying float f; void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1. || f < .004) discard; float x = (exp(-r * r * 9.) * 1.35 + exp(-r * r * 2.2) * .22) * (1. - r * r) * f; gl_FragColor = vec4(cor * x, x * .55); }`;
export const semear = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
function montar(gl, v, f) { const p = gl.createProgram(); for (const [tipo, fonte] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const s = gl.createShader(tipo); gl.shaderSource(s, fonte); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); } gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u, a: x => gl.getAttribLocation(p, x) }; }
const macio = m => m * m * (3 - 2 * m), mistura = (a, b, k) => a + (b - a) * k;

/** luzes(tela, CENAS) returns { ir(nome) }. Each scene says where it sits: `lugar(largura, altura)` is [center x, center y, radius], in screen points */
export function luzes(tela, cenas, { quantas = [8000, 26000] } = {}) {
  const gl = tela.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true }), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; if (!gl) return null;
  const n = quantas[innerWidth < 700 ? 0 : 1], sorte = semear(20261226), S = Float32Array.from({ length: n * 2 }, sorte), P = montar(gl, VP, FP), V = montar(gl, VV, FP), K = montar(gl, VC, FP), A = ['a', 'b', 's'].map(P.a), R = V.a('r'), KR = K.a('r'), KQ = K.a('q'), CAUDA = 90, frota = new Map(); let ruas = 0;
  const guarda = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW); return b; };
  const bs = guarda(S), ba = guarda(new Float32Array(n * 4)), bb = guarda(new Float32Array(n * 4)), br = guarda(Float32Array.from({ length: CAUDA * 2 }, (_, i) => i % 2 ? sorte() : (i / 2 / CAUDA) ** 1.4));
  let L = 0, H = 0, D = 1, de = new Float32Array(n * 4), para = de, lugarDe = null, cena = null, nome = null, desde = 0, agora = 0, vivo = true, rodando = false; const feitas = new Map();
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const pontos = c => { const qual = c.usa ?? c.pontos; if (!feitas.has(qual)) { const [x, y, r] = c.lugar(L, H); feitas.set(qual, qual(n, semear(4271), [-x / r - .1, (L - x) / r + .1, -y / r - .1, (H - y) / r + .1])); } const base = feitas.get(qual); return c.muda ? c.muda(base) : base; };
  const quanto = t => cena?.dur && !calmo ? Math.min(1, (t - desde) / cena.dur) : 1;
  const onde = t => { const k = macio(quanto(t)), l = cena.lugar(L, H), z = cena.anda && !calmo ? 1 + (cena.anda - 1) * (1 - Math.exp(-(t - desde) / 8)) : cena.anda ?? 1, b = [l[0], l[1], l[2] * z]; if (!lugarDe || k >= 1) return b; return cena.corta ? (k < .5 ? lugarDe : b) : b.map((v, i) => mistura(lugarDe[i], v, k)); };
  // The present instant becomes the start of the next scene: whoever rushes through the page sees no jump
  const congelar = t => { const k = quanto(t); if (k >= 1) return para; const e = cena.espalha ?? .5, f = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const m = macio(Math.min(1, Math.max(0, k * (1 + e) - S[i * 2] * e))), q = cena.corta ? +(m >= .5) : m; for (let j = 0; j < 4; j++) f[i * 4 + j] = mistura(de[i * 4 + j], para[i * 4 + j], q); if (cena.corta) f[i * 4 + 2] = m < .5 ? de[i * 4 + 2] * (1 - 2 * m) : para[i * 4 + 2] * (2 * m - 1); } return f; };
  function pintar(t) {
    if (!cena || !L) return; const [x, y, r] = onde(t), usa = (b, a, q) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, q, gl.FLOAT, false, 0, 0); };
    gl.viewport(0, 0, tela.width, tela.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(P.p); gl.uniform2f(P.u.tela, L, H); gl.uniform2f(P.u.foco, x, y);
    for (const [u, v] of [['raio', r], ['k', quanto(t)], ['espalha', cena.espalha ?? .5], ['corta', cena.corta ? 1 : 0], ['t', calmo ? 0 : t], ['px', D * (L < 700 ? .95 : 1.1)], ['calmo', calmo ? 0 : 1], ['forte', cena.forte ?? 1]]) gl.uniform1f(P.u[u], v);
    usa(ba, A[0], 4); usa(bb, A[1], 4); usa(bs, A[2], 2); gl.drawArrays(gl.POINTS, 0, n); for (const a of A) gl.disableVertexAttribArray(a);
    if (cena.carros) { if (!frota.has(cena.carros)) { const d = cena.carros(); frota.set(cena.carros, { b: guarda(d), n: d.length / 7 }); } const { b, n: q } = frota.get(cena.carros); gl.useProgram(K.p); gl.uniform2f(K.u.tela, L, H); gl.uniform2f(K.u.foco, x, y); for (const [u, v] of [['raio', r], ['t', calmo ? 0 : t], ['px', D], ['luz', calmo ? 1 : Math.min(1, Math.max(0, (t - ruas) / 2))]]) gl.uniform1f(K.u[u], v); gl.bindBuffer(gl.ARRAY_BUFFER, b); for (const [a, m, o] of [[KR, 4, 0], [KQ, 3, 16]]) { gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, m, gl.FLOAT, false, 28, o); } gl.drawArrays(gl.POINTS, 0, q); for (const a of [KR, KQ]) gl.disableVertexAttribArray(a); }
    // The ones that die last: [x, y, when it starts to go out, when it ends], in seconds
    if (cena.ultimas) { gl.useProgram(K.p); gl.uniform2f(K.u.tela, L, H); gl.uniform2f(K.u.foco, x, y); for (const [u, v] of [['raio', r], ['t', 0], ['px', D * 1.5]]) gl.uniform1f(K.u[u], v); for (const a of [KR, KQ]) gl.disableVertexAttribArray(a); for (const [px, py, i, f] of cena.ultimas) { const m = calmo ? .5 : Math.min(1, Math.max(0, (t - desde - i) / (f - i))); if (m >= 1) continue; gl.vertexAttrib4f(KR, px, py, px, py); gl.vertexAttrib3f(KQ, .5, 0, 0); gl.uniform1f(K.u.luz, 1 - macio(m)); gl.bindBuffer(gl.ARRAY_BUFFER, br); gl.drawArrays(gl.POINTS, 0, 1); } }
    // The ones that light up later: [x, y, when], in seconds. Each one trembles like a ringing phone, and stays
    if (cena.acendem) { gl.useProgram(K.p); gl.uniform2f(K.u.tela, L, H); gl.uniform2f(K.u.foco, x, y); gl.uniform1f(K.u.raio, r); gl.uniform1f(K.u.t, 0); for (const a of [KR, KQ]) gl.disableVertexAttribArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, br); for (const [px, py, i] of cena.acendem) { const m = calmo ? 9 : t - desde - i; if (m <= 0) continue; const bate = calmo ? 0 : Math.exp(-m * 1.1) * Math.sin(m * 22); gl.uniform1f(K.u.px, D * (3.2 + 2.2 * Math.exp(-m * 2.2)) * (L < 700 ? .8 : 1)); gl.uniform1f(K.u.luz, Math.min(1, m * 5)); gl.vertexAttrib4f(KR, px + bate * .012, py, px + bate * .012, py); gl.vertexAttrib3f(KQ, .5, 0, 0); gl.drawArrays(gl.POINTS, 0, 1); } }
    if (cena.voo) { const v = cena.voo(L, H), q = calmo ? .62 : .93 * (1 - Math.exp(-Math.max(0, t - desde - .9) / 5)); gl.useProgram(V.p); gl.uniform2f(V.u.tela, L, H); ['de', 'meio', 'ate'].forEach((u, i) => gl.uniform2fv(V.u[u], v[i])); gl.uniform1f(V.u.voo, q); gl.uniform1f(V.u.px, D); usa(br, R, 2); gl.drawArrays(gl.POINTS, 0, CAUDA); gl.disableVertexAttribArray(R); }
  }
  const passo = ms => { agora = ms / 1000; if (!vivo || calmo) { rodando = false; return; } pintar(agora); requestAnimationFrame(passo); };
  const andar = () => { if (calmo) pintar(0); else if (!rodando && vivo) { rodando = true; requestAnimationFrame(passo); } };
  const por = (b, d) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d); };
  function ir(qual, { ja } = {}) { if (qual === nome || !cenas[qual]) return; const t = performance.now() / 1000; if (!L) { nome = qual; return; } if (cena && !ja) { de = congelar(t); lugarDe = onde(t); } const tinha = cena?.carros; cena = cenas[qual]; nome = qual; para = pontos(cena); if (cena.carros && !tinha) ruas = ja ? t - 60 : t + (cena.dur ?? 0) * .7; if (ja || !lugarDe) { de = para; lugarDe = cena.lugar(L, H); } desde = ja ? t - 60 : t; por(ba, de); por(bb, para); andar(); }
  const medir = () => { const l = tela.clientWidth, h = tela.clientHeight; if (!l || !h) return; const outra = !L || Math.abs(l / h - L / H) > .12; L = l; H = h; D = Math.min(devicePixelRatio || 1, L < 700 ? 2 : 1.6); tela.width = L * D; tela.height = H * D; if (outra && nome) { feitas.clear(); const q = nome; nome = null; ir(q, { ja: true }); } else pintar(calmo ? 0 : performance.now() / 1000); };
  new ResizeObserver(medir).observe(tela); new IntersectionObserver(([e]) => { vivo = e.isIntersecting; if (vivo) andar(); }).observe(tela); medir();
  return { ir, get nome() { return nome; } };
}
