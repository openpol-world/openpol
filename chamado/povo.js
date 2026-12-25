// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The main page drawing. Six cold hexagons are the half dozen; each golden dot is a person.
import { CENAS } from './cenas.js';
const semear = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

const VP = `attribute vec3 a, b; attribute vec2 s; uniform vec2 tela, foco, dedo; uniform float raio, zoom, k, espalha, t, px, calmo, forte, onda; varying vec3 cor; varying float f;
void main(){
  float m = clamp(k * (1. + espalha) - s.x * espalha, 0., 1.); m = m * m * (3. - 2. * m);
  vec2 p = mix(a.xy, b.xy, m), d = b.xy - a.xy; p += vec2(-d.y, d.x) * sin(m * 3.1416) * (s.y - .5) * .5;
  p += calmo * vec2(sin(t * (.25 + s.x * .3) + s.y * 40.), cos(t * (.22 + s.y * .3) + s.x * 40.)) * .006;
  vec2 xy = foco + p * raio * zoom; gl_Position = vec4(xy / tela * 2. - 1., 0., 1.); gl_Position.y *= -1.;
  float luz = mix(a.z, b.z, m), perto = exp(-dot(xy - dedo, xy - dedo) / 9000.);
  f = min(1., luz * (.42 + .58 * s.x) * (.86 + .14 * sin(t * (.6 + s.y * 1.6) + s.x * 60.)) + perto * .75 * step(.02, luz));
  float o = onda * step(.5, luz) * exp(-pow((fract(t * .15) * 2.1 - length(p)) * 4.5, 2.)); f = min(1.25, f * (1. + o * .5));
  cor = mix(vec3(.98, .7, .32), vec3(1., .92, .72), s.x * s.x + perto * .3 + o * .12);
  gl_PointSize = (3. + 5.4 * pow(s.x, 4.) + max(0., luz - 1.) * 52. + perto * 3.) * forte * px * (1. + (zoom - 1.) * .2);
}`;
const FP = `precision mediump float; varying vec3 cor; varying float f; void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard; float x = (exp(-r * r * 9.) * 1.35 + exp(-r * r * 2.2) * .22) * (1. - r * r) * f; gl_FragColor = vec4(cor * x, x * .55); }`;
const VB = 'attribute vec2 q; void main(){ gl_Position = vec4(q, 0., 1.); }';
const FB = `precision highp float; uniform vec2 tela, foco; uniform float r, luz, px, t;
float hex(vec2 p, float r){ p = abs(p); return max(dot(p, vec2(.5, .8660254)), p.x) - r; }
void main(){
  vec2 p = vec2(gl_FragCoord.x, tela.y * px - gl_FragCoord.y) / px - foco; float ap = r * .8660254, vao = r * .075; vec3 c = vec3(0.); float al = 0.;
  for (int i = 0; i < 6; i++) {
    float n = i < 1 ? 0. : i < 3 ? 1. : 2., j = i < 1 ? 0. : i < 3 ? float(i) - 1. : float(i) - 3.;
    vec2 q = p - vec2((j - n * .5) * (2. * ap + vao), (n - 1.12) * (1.5 * r + vao * .87)); float d = hex(q, ap - r * .05) - r * .05; if (d > r * .5) continue;
    float dentro = smoothstep(.8, -.8, d), alto = clamp(.5 - q.y / (2. * r), 0., 1.), lado = clamp(.5 - q.x / (2. * r), 0., 1.);
    float brilho = smoothstep(.55, 0., abs(fract((q.x * .6 + q.y) / (r * 3.2) + float(i) * .17 + t * .012) - .5) * 2.) * .055;
    vec3 v = mix(vec3(.012, .026, .066), vec3(.05, .115, .28), alto * alto) + brilho * vec3(.5, .7, 1.);
    // Inside, the machines: rows of cold light behind the glass
    vec2 cela = vec2(r * .05, r * .028), g = floor(q / cela), u = fract(q / cela) - .5; float s = fract(sin(dot(g + float(i) * 17., vec2(12.9898, 78.233))) * 43758.5453);
    float maquina = step(.42, s) * step(.15, fract((g.x + .5) / 6.)) * step(.1, fract((g.y + .5) / 9.)) * smoothstep(.38, .24, abs(u.x)) * smoothstep(.3, .1, abs(u.y)) * smoothstep(1.4, 3.2, cela.y) * smoothstep(-r * .05, -r * .3, d);
    v += maquina * (.12 + .88 * alto) * (.6 + .4 * sin(t * (.4 + s * 2.2) + s * 90.)) * (s > .97 ? 1.5 : .42 * s) * vec3(.4, .62, 1.);
    float borda = exp(-abs(d + 1.) / max(1.1, r * .008)), halo = exp(-abs(d) / (r * .07)) * .3; vec3 frio = vec3(.42, .62, 1.);
    c = mix(c, v, dentro); al = max(al, dentro); c += frio * (borda * (.22 + .95 * alto * (.45 + .55 * lado)) + halo * alto * (d > 0. ? .8 : .42)); al = max(al, min(1., borda + halo));
  }
  gl_FragColor = vec4(c, al) * luz;
}`;
function montar(gl, v, f) { const p = gl.createProgram(); for (const [tipo, fonte] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const s = gl.createShader(tipo); gl.shaderSource(s, fonte); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); } gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; }

export function povo(tela, nomes, { foco = (l, h) => l > 900 ? [.74, .5, .365] : [.5, .28, Math.min(.43, .27 * h / Math.min(l, h * 1.15))] } = {}) {
  const gl = tela.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true }), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; if (!gl) return null;
  const n = innerWidth < 700 ? 8500 : 28000, sorte = semear(20261223), P = montar(gl, VP, FP), B = montar(gl, VB, FB), A = Object.fromEntries(['a', 'b', 's'].map(x => [x, gl.getAttribLocation(P.p, x)])), aq = gl.getAttribLocation(B.p, 'q');
  const guarda = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
  const sementes = guarda(Float32Array.from({ length: n * 2 }, sorte)), quadro = guarda(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])), feitas = new Map();
  const cena = i => { const nome = nomes[Math.max(0, Math.min(nomes.length - 1, i))]; if (!feitas.has(nome)) { const c = CENAS[nome], base = c.usa ?? nome; if (!feitas.has(`#${base}`)) feitas.set(`#${base}`, guarda(CENAS[base].pontos(n, semear(7 + base.length * 131), area()))); feitas.set(nome, { ...c, ...(L > 900 ? c.largo : c.estreito), buf: feitas.get(`#${base}`) }); } return feitas.get(nome); };
  const area = () => { const [fx, fy, fr] = foco(L, H), r = Math.min(L, H * 1.15) * fr; return [-L * fx / r - .1, L * (1 - fx) / r + .1, -H * fy / r - .1, H * (1 - fy) / r + .1]; };
  let forma = 0, antes = 0, L = 1, H = 1, D = 1, onde = 0, quer = 0, vivo = true, rodando = false, dedo = [-9999, -9999], alvo = [...dedo];
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const mistura = (a, b, k) => a + (b - a) * k, zoom = (a, b, k) => Math.exp(mistura(Math.log(a ?? 1), Math.log(b ?? 1), k));
  function pintar(ms) {
    const i = Math.floor(onde), x = onde - i, k = Math.min(1, Math.max(0, (x - .18) / .64)), ks = k * k * (3 - 2 * k), a = cena(i), b = cena(i + 1), [fx, fy, fr] = foco(L, H), raio = Math.min(L, H * 1.15) * fr, t = calmo ? 0 : ms / 1000, z = zoom(a.zoom, b.zoom, ks);
    const seis = [0, 1, 2, 3].map(j => mistura((a.seis ?? [0, 0, .1, 0])[j], (b.seis ?? [0, 0, .1, 0])[j], ks)), rs = zoom(a.seis?.[2] ?? b.seis?.[2] ?? .1, b.seis?.[2] ?? a.seis?.[2] ?? .1, ks);
    gl.viewport(0, 0, tela.width, tela.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(P.p); gl.uniform2f(P.u.tela, L, H); gl.uniform2f(P.u.foco, L * mistura(a.meio ?? fx, b.meio ?? fx, ks), H * fy); gl.uniform2fv(P.u.dedo, dedo); gl.uniform1f(P.u.raio, raio); gl.uniform1f(P.u.zoom, z); gl.uniform1f(P.u.k, k); gl.uniform1f(P.u.espalha, a.buf === b.buf ? 0 : .55); gl.uniform1f(P.u.forte, mistura(a.forte ?? 1, b.forte ?? 1, ks)); gl.uniform1f(P.u.onda, calmo ? 0 : mistura(a.onda ?? 0, b.onda ?? 0, ks)); gl.uniform1f(P.u.t, t); gl.uniform1f(P.u.px, D * (L < 700 ? .95 : 1.1)); gl.uniform1f(P.u.calmo, calmo ? 0 : 1);
    for (const [nome, buf, q] of [['a', a.buf, 3], ['b', b.buf, 3], ['s', sementes, 2]]) { gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(A[nome]); gl.vertexAttribPointer(A[nome], q, gl.FLOAT, false, 0, 0); }
    gl.drawArrays(gl.POINTS, 0, n);
    if (seis[3] > .01) { gl.useProgram(B.p); for (const x of Object.values(A)) gl.disableVertexAttribArray(x); gl.uniform2f(B.u.tela, L, H); gl.uniform2f(B.u.foco, L * mistura(a.meio ?? fx, b.meio ?? fx, ks) + seis[0] * raio, H * fy + seis[1] * raio); gl.uniform1f(B.u.r, rs * raio); gl.uniform1f(B.u.luz, seis[3]); gl.uniform1f(B.u.px, D); gl.uniform1f(B.u.t, t); gl.bindBuffer(gl.ARRAY_BUFFER, quadro); gl.enableVertexAttribArray(aq); gl.vertexAttribPointer(aq, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disableVertexAttribArray(aq); }
  }
  function passo(ms) { if (!vivo || calmo) { rodando = false; return; } const dt = Math.max(0, Math.min(.1, (ms - antes) / 1000)); antes = ms; onde += (quer - onde) * (1 - Math.exp(-dt * 7.5)); dedo = dedo.map((v, i) => alvo[i] < -999 ? -9999 : v < -999 ? alvo[i] : v + (alvo[i] - v) * .16); pintar(ms); requestAnimationFrame(passo); }
  const andar = () => { if (calmo) { onde = Math.round(quer); pintar(0); } else if (!rodando && vivo) { rodando = true; requestAnimationFrame(passo); } };
  const medir = () => { if ((L > 900) !== (tela.clientWidth > 900)) feitas.clear(); L = tela.clientWidth; H = tela.clientHeight; D = Math.min(devicePixelRatio || 1, L < 700 ? 2 : 1.6); if (Math.abs(L / H - forma) > .12) { forma = L / H; feitas.clear(); } tela.width = Math.max(1, L * D); tela.height = Math.max(1, H * D); pintar(performance.now()); };
  new ResizeObserver(medir).observe(tela); new IntersectionObserver(([e]) => { vivo = e.isIntersecting; if (vivo) andar(); }).observe(tela);
  if (!calmo && matchMedia('(hover: hover)').matches) { addEventListener('pointermove', e => { const c = tela.getBoundingClientRect(); alvo = [e.clientX - c.left, e.clientY - c.top]; }, { passive: true }); document.addEventListener('pointerleave', () => { alvo = [-9999, -9999]; }); }
  medir(); return { ir(x, ja) { quer = x; if (ja) onde = x; andar(); }, get onde() { return onde; } };
}
