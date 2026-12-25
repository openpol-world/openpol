// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The six groups around our AI: the symbol seen from above, in glass, with people arriving with their lights.
// Nobody here is real: each figure is drawn on the spot.
const un = a => { const n = Math.hypot(...a); return a.map(v => v / n); }, cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], ponto = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const olho = [0, -2.15, 4.55], W = un(olho.map(v => -v)), U = [1, 0, 0], V = cruz(U, W);
export const VISTA = { olho, U, V, W, foco: 2.6, meio: .026, razao: 1.02, topo: .07, chao: -.1 };
export function projeta(p) { const d = p.map((v, i) => v - olho[i]), z = ponto(d, W); return [.5 + ponto(d, U) / z * VISTA.foco, .5 - (ponto(d, V) / z * VISTA.foco + VISTA.meio) / VISTA.razao, z]; }
export const ANGULOS = [120, 60, 0, -60, -120, 180].map(g => g * Math.PI / 180);
const gira = (a, x, y) => [Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y];
export const recorte = (i, folga = 0) => [[.43 + folga, -1], [.866 - folga, -1], [.866 - folga, 1], [.43 + folga, 1]].map(([x, l]) => projeta([...gira(ANGULOS[i], x, l * (x * .57735 - .02 - folga * 1.2)), VISTA.topo]).slice(0, 2));
export const centro = i => { const [x, y] = projeta([...gira(ANGULOS[i], .655, 0), VISTA.topo]); return [x + [-.008, .008][i] || x, y + (i < 2 ? .014 : 0)]; };
export const nucleo = (folga = 0) => Array.from({ length: 6 }, (_, i) => projeta([...gira(i * Math.PI / 3 + Math.PI / 6, .387 - folga, 0), .11]).slice(0, 2));

const CENA = `uniform vec2 tela, meio; uniform float caixa, t, pulso, miolo, luz[6]; const vec3 OLHO = vec3(${olho}), U = vec3(${U.map(v => v.toFixed(6))}), V = vec3(${V.map(v => v.toFixed(6))}), W = vec3(${W.map(v => v.toFixed(6))}); const float FOCO = ${VISTA.foco}, MEIO = ${VISTA.meio};`;
const V1 = '#version 300 es\nvoid main() { vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1.; gl_Position = vec4(p, 0., 1.); }';
const F1 = `#version 300 es
precision highp float; out vec4 cor; ${CENA} uniform sampler2D apagado, aceso;
float hexa(vec2 p) { p = abs(p); return max(p.x, p.x * .5 + p.y * .8660254); }
vec3 favo(vec2 p) { vec2 s = vec2(1., 1.7320508), a = mod(p, s) - s * .5, b = mod(p - s * .5, s) - s * .5, g = dot(a, a) < dot(b, b) ? a : b; return vec3(.5 - hexa(g), p - g); }
void main() {
  vec2 q = (gl_FragCoord.xy - meio) / caixa; vec3 d = U * q.x + V * (q.y - MEIO) + W * FOCO; vec2 g = OLHO.xy + d.xy * ((${VISTA.chao.toFixed(3)} - OLHO.z) / d.z), a = OLHO.xy + d.xy * ((.02 - OLHO.z) / d.z); float r = length(g), h = hexa(g);
  // The ground: blue night, a honeycomb almost out, and the light of the AI spreading
  vec3 c = vec3(.012, .028, .075) + vec3(.035, .085, .24) * exp(-r * .75); vec3 f = favo(g * 6.); c += vec3(.1, .2, .5) * smoothstep(.04, .0, f.x) * exp(-r * .8) * .42; c += vec3(1., .56, .16) * exp(-h * 2.6) * (.62 + .22 * pulso + .3 * miolo);
  // Through the gaps between the parts runs the light of those who arrived, to the middle
  float ang = atan(g.y, g.x), k = floor(ang / 1.0471976) + .5; vec2 e = vec2(cos(k * 1.0471976), sin(k * 1.0471976)); float ao = dot(g, e), de = abs(g.x * e.y - g.y * e.x), corre = pow(.5 + .5 * sin(ao * 9. + t * 1.7 + k * 2.1), 6.);
  c += vec3(1., .7, .28) * exp(-de * 55.) * smoothstep(1.05, .8, ao) * (.16 + corre * .9); c += vec3(1., .66, .25) * exp(-de * 13.) * smoothstep(.9, 1.2, ao) * exp(-(ao - 1.) * 1.1) * .2;
  vec2 x = vec2(q.x + .5, .5 - q.y / ${VISTA.razao}); int p = int(mod(floor(atan(a.y, a.x) / 1.0471976 + .5) + 6., 6.)); float on = luz[p]; // on the ground, the part comes from the angle; on the glass, it is stored in the fourth channel of the lit image
  c += vec3(1., .6, .18) * on * exp(-max(0., h - .8) * 9.) * .3;
  if (x.x > 0. && x.x < 1. && x.y > 0. && x.y < 1.) { vec4 v0 = texture(apagado, x), v1 = texture(aceso, x); float id = texelFetch(aceso, ivec2(x * vec2(textureSize(aceso, 0))), 0).a; bool meioDeTudo = id > .88 || (id < .4 && hexa(a) < .387); if (id > .4 && !meioDeTudo) on = luz[int((id - .5) / .07 + .5)]; vec4 v = meioDeTudo ? v0 * (1. + .13 * pulso + .1 * miolo) + vec4(.10, .10, .13, 0.) * miolo : mix(v0, v1, on); v.rgb += meioDeTudo ? vec3(0.) : v0.a * vec3(.5, .3, .1) * exp(-(hexa(a) - .43) * 9.) * (.25 + .5 * pulso) * (1. - on * .85); c = mix(c, min(v.rgb, 1.), v0.a); }
  // Fades at the edges: the piece has no frame
  vec2 s = abs(gl_FragCoord.xy / tela - .5) * 2.; float some = smoothstep(1., .72, s.y) * (tela.x > tela.y * 1.3 ? smoothstep(1., .66, s.x) : 1.); cor = vec4(c, 1.) * some;
}`;
const V2 = `#version 300 es
in vec4 a, b; ${CENA} out vec2 uv; flat out vec4 v; flat out float lado; const float H = .088;
void main() {
  vec2 p = a.xy; float k = a.w, surge = 1., anda = 0.;
  if (k > 6.5) { float f = fract(b.z + t * b.w); surge = smoothstep(0., .12, f) * smoothstep(1., .93, f); float r = mix(3.1, .97, f), g = a.x + a.y * (r - .9) * .5; p = vec2(cos(g), sin(g)) * r; anda = abs(sin(t * 5. + b.x * 40.)) * .05; }
  vec3 o = vec3(p, a.z) - OLHO; float z = dot(o, W), on = k < 5.5 ? luz[int(k + .5)] : 0., h = H * (.86 + .28 * b.x); vec2 c = vec2(gl_VertexID & 1, gl_VertexID >> 1); uv = vec2(c.x * 1.5 - .75, c.y * 1.9 - .06);
  lado = p.x > 0. ? -1. : 1.; vec2 s = (vec2(dot(o, U), dot(o, V)) + vec2(uv.x + sin(t * .9 + b.x * 60.) * .03, uv.y + anda) * h) / z * FOCO + vec2(0., MEIO); gl_Position = vec4((meio + s * caixa) / tela * 2. - 1., 0., 1.); vec2 beira = abs(gl_Position.xy);
  float some = smoothstep(1., .72, beira.y) * (tela.x > tela.y * 1.3 ? smoothstep(1., .66, beira.x) : 1.), perto = exp(-max(0., length(p) - .42) * 2.3);
  v = vec4(clamp(perto * .75 + on * .6, 0., 1.), step(b.y, k > 6.5 ? .86 : k > 5.5 ? .3 : mix(.4, .8, on)), b.x < .45 + on ? 1. : 0., surge * some); if (k > 6.5) v.z = step(b.x, .7);
}`;
const F2 = `#version 300 es
precision highp float; in vec2 uv; flat in vec4 v; flat in float lado; out vec4 cor;
void main() {
  vec2 p = vec2(uv.x * lado, uv.y); float px = fwidth(p.y) * .8, x = abs(p.x), perna = max(abs(x - .068) - .052, max(p.y - .46, -p.y)), tronco = max(x - mix(.118, .2, smoothstep(.4, .74, p.y)) * sqrt(clamp(1. - pow(max(p.y - .66, 0.) / .15, 2.), 0., 1.)), max(p.y - .81, .38 - p.y)), corpo = min(perna, tronco), cab = length((p - vec2(0., .915)) * vec2(1.12, 1.)) - .1; vec2 m = vec2(.25, 1.22), s = vec2(.17, .72), e = m - s, w = p - s; float braco = v.y > .5 ? length(w - e * clamp(dot(w, e) / dot(e, e), 0., 1.)) - .036 : 9.;
  float forma = smoothstep(px, -px, min(min(corpo, cab), braco)), bate = v.x * (.35 + .65 * smoothstep(-.18, .18, p.x)); vec3 c = mix(vec3(.04, .075, .2), vec3(.86, .56, .2), bate); if (cab < corpo) c = mix(vec3(.09, .15, .33), vec3(1., .76, .38), bate);
  float d = length(p - m); vec3 tom = v.z > .5 ? vec3(1., .72, .3) : vec3(.5, .7, 1.), luz = v.y * (tom * (.045 / (d * d * 9. + .05)) * smoothstep(.5, .1, d) + smoothstep(.1, .02, d));
  cor = vec4(c * forma + luz, forma) * v.w;
}`;

const sorteio = s => () => (s = s * 16807 % 2147483647) / 2147483647;
export function gente(miudo = false) {
  const s = sorteio(24), lista = [], passo = miudo ? .05 : .04;
  for (let y = -1; y < 1; y += passo) for (let x = -1; x < 1; x += passo * .82) { const px = x + (s() - .5) * passo * .8, py = y + (s() - .5) * passo * .8, k = (Math.round(Math.atan2(py, px) / (Math.PI / 3)) + 6) % 6, [u, w] = gira(-k * Math.PI / 3, px, py), [cx, cy] = gira(k * Math.PI / 3, .655, 0);
    if (Math.min(.82 - u, u - .47, (u * .5 - Math.abs(w) * .866) - .06) < 0 || ((px - cx) / (miudo ? .37 : .33)) ** 2 + ((py - cy + (cy > .1 ? .09 : .05)) / (miudo ? .215 : .18)) ** 2 < 1) continue; lista.push([px, py, VISTA.topo, k, s(), s(), s(), s()]); }
  for (let i = 0; i < (miudo ? 420 : 1100); i++) { const g = s() * 6.2832, r = 1.06 + s() ** 1.6 * 2.6, x = Math.cos(g) * r, y = Math.sin(g) * r, [u] = gira(-Math.round(g / (Math.PI / 3)) * Math.PI / 3, x, y); if (u > .97) lista.push([x, y, VISTA.chao, 6, s(), s(), s(), s()]); }
  lista.sort((a, b) => b[1] - a[1]);
  for (let i = 0; i < (miudo ? 240 : 460); i++) { const trilha = s() < .62, g = trilha ? (Math.floor(s() * 6) + .5) * Math.PI / 3 : s() * 6.2832; lista.push([g, (s() - .5) * (trilha ? .13 : .3), VISTA.chao, 7, s(), s(), s(), .012 + s() * .014]); }
  return lista;
}

export function seis(peca) {
  const partes = [...peca.querySelectorAll('li:not(.ia) > a')], ia = peca.querySelector('li.ia > a'), todas = [...partes, ia].filter(Boolean), tela = document.createElement('canvas'), quieto = matchMedia('(prefers-reduced-motion: reduce)'), g = tela.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (partes.length !== 6 || peca.querySelector('canvas')) return; const parada = () => peca.classList.add('parada'); if (!g) return parada(); tela.setAttribute('aria-hidden', 'true'); tela.className = 'op-seis-vivo';
  const NO_DESENHO = ANGULOS.map(a => (Math.round(a / (Math.PI / 3)) + 6) % 6), luz = new Float32Array(6); let apontada = -1, vez = -1, muda = 0, solta = 0, presa = -1, miolo = 0, quadro = 0, antes = 0, tempo = 11, avista = false, pronto = false, fim = false;
  const programa = (v, f) => { const p = g.createProgram(); for (const [tipo, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const h = g.createShader(tipo); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(h)); g.attachShader(p, h); } g.linkProgram(p); return { p, u: Object.fromEntries(['tela', 'meio', 'caixa', 't', 'pulso', 'miolo', 'luz', 'apagado', 'aceso'].map(n => [n, g.getUniformLocation(p, n)])) }; };
  const desiste = () => { fim = true; cancelAnimationFrame(quadro); tela.remove(); peca.classList.remove('viva'); partes.forEach(p => p.classList.remove('acesa')); parada(); }; let chao, povo, quantos = 0, miudo = null; const vaos = [g.createVertexArray(), g.createVertexArray()], dados = g.createBuffer();
  try { chao = programa(V1, F1); povo = programa(V2, F2); } catch (e) { console.warn(e); return parada(); }
  function junta(m) { if (m === miudo) return; miudo = m; const l = gente(m); quantos = l.length; g.bindVertexArray(vaos[1]); g.bindBuffer(g.ARRAY_BUFFER, dados); g.bufferData(g.ARRAY_BUFFER, new Float32Array(l.flat()), g.STATIC_DRAW); ['a', 'b'].forEach((n, i) => { const o = g.getAttribLocation(povo.p, n); g.enableVertexAttribArray(o); g.vertexAttribPointer(o, 4, g.FLOAT, false, 32, i * 16); g.vertexAttribDivisor(o, 1); }); }
  const vidro = (nome, lugar) => new Promise((sim, nao) => { const i = new Image(); i.onload = () => { g.activeTexture(g.TEXTURE0 + lugar); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, i); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); for (const e of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, e, g.CLAMP_TO_EDGE); sim(); }; i.onerror = nao; i.src = new URL(`./seis/${nome}.webp`, import.meta.url); });
  function mede() { const c = tela.getBoundingClientRect(), q = peca.querySelector('ul').getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, c.width < 700 ? 2 : 1.5), l = Math.round(c.width * d), h = Math.round(c.height * d); if (!l || !h) return null; if (tela.width !== l || tela.height !== h) { tela.width = l; tela.height = h; } junta(q.width < 480); return { meio: [(q.x + q.width / 2 - c.x) * d, (c.bottom - q.y - q.height / 2) * d], caixa: q.width * d }; }
  let onde = null;
  function acende() { partes.forEach((p, n) => p.classList.toggle('acesa', luz[NO_DESENHO[n]] > .5)); }
  function pinta(agora = 0) {
    quadro = 0; if (fim || !onde) return; const parado = quieto.matches, passo = Math.min(.05, (agora - antes) / 1000); antes = agora; if (!parado) tempo += passo;
    const aberto = todas.findIndex(p => p.hasAttribute('aria-current')); if (!parado && apontada < 0 && aberto < 0 && tempo > muda) { vez = (vez + 1) % 6; muda = tempo + 3.6; } const alvo = apontada >= 0 ? apontada : aberto >= 0 ? aberto : parado ? -1 : vez;
    NO_DESENHO.forEach((d, i) => { const q = i === alvo ? 1 : 0, novo = parado ? q : luz[d] + (q - luz[d]) * (1 - Math.exp(-passo * 7)); luz[d] = novo; }); miolo = parado ? Number(alvo === 6) : miolo + (Number(alvo === 6) - miolo) * (1 - Math.exp(-passo * 7)); acende();
    g.viewport(0, 0, tela.width, tela.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); const pulso = parado ? .5 : .5 + .5 * Math.sin(tempo * 1.5);
    [chao, povo].forEach((q, i) => { g.useProgram(q.p); g.uniform2f(q.u.tela, tela.width, tela.height); g.uniform2fv(q.u.meio, onde.meio); g.uniform1f(q.u.caixa, onde.caixa); g.uniform1f(q.u.t, tempo); g.uniform1f(q.u.pulso, pulso); g.uniform1f(q.u.miolo, miolo); g.uniform1fv(q.u.luz, luz); g.bindVertexArray(vaos[i]); if (i) { g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, quantos); } else { g.disable(g.BLEND); g.uniform1i(q.u.apagado, 0); g.uniform1i(q.u.aceso, 1); g.drawArrays(g.TRIANGLES, 0, 3); } });
    if (!pronto) { pronto = true; peca.classList.add('viva'); } if (!parado && avista && !document.hidden) quadro = requestAnimationFrame(pinta);
  }
  const pede = () => { if (!quadro && !fim) quadro = requestAnimationFrame(t => { antes = antes && t - antes < 200 ? antes : t; pinta(t); }); }, aponta = i => { clearTimeout(solta); if (apontada !== i) { apontada = i; if (i < 0) muda = tempo + 1.5; pede(); } }, foco = () => { const i = todas.findIndex(p => p.matches(':focus-visible')); return i < 0 ? presa : i; };
  const larga = () => { presa = -1; aponta(foco()); }; addEventListener('popstate', larga);
  todas.forEach((p, i) => { p.addEventListener('click', () => { presa = i; aponta(i); }); p.addEventListener('pointerenter', () => { presa = -1; aponta(i); }); p.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') aponta(foco()); else { clearTimeout(solta); solta = setTimeout(() => aponta(foco()), 1500); } }); p.addEventListener('focus', () => { if (foco() >= 0) aponta(i); }); p.addEventListener('blur', () => { if (!p.matches(':hover')) aponta(presa); }); });
  addEventListener('pageshow', e => { if (e.persisted) larga(); });
  tela.addEventListener('webglcontextlost', desiste); document.addEventListener('visibilitychange', pede); quieto.addEventListener('change', pede); new MutationObserver(pede).observe(peca, { subtree: true, attributeFilter: ['aria-current'] });
  return Promise.all([vidro('apagado', 0), vidro('aceso', 1)]).then(() => { peca.prepend(tela); new ResizeObserver(() => { onde = mede(); pede(); }).observe(peca); new IntersectionObserver(l => { avista = l.at(-1).isIntersecting; if (avista) pede(); }).observe(peca); }, desiste);
}
