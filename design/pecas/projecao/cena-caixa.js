// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The open box: a closed black box; beside it, ours, made of glass, with everything in sight.
import { sorteio, suave, luzes, fios, fundo } from './base.js';
const LADO = .335, MEIO = .53;
const CAIXA = `uniform float giro, abre;
mat3 vira() { float a = cos(giro), b = sin(giro), c = cos(.50), d = sin(.50); return mat3(1., 0., 0., 0., c, d, 0., -d, c) * mat3(a, 0., -b, 0., 1., 0., b, 0., a); }
/* Uma aresta só aparece se uma das faces dela olha para nós */
float frente(vec3 p) { vec3 n = step(${LADO} - .001, abs(p)) * sign(p), z = vec3(vira()[0].z, vira()[1].z, vira()[2].z); return step(.0, max(n.x * z.x, max(n.y * z.y, n.z * z.z)) - .001); }
vec3 meio(float n) { float e = floor(n / 4. + .01), u = floor(mod(n, 4.) / 2. + .01) * 2. - 1., w = mod(n, 2.) * 2. - 1.; return (e < .5 ? vec3(0., u, w) : e < 1.5 ? vec3(u, 0., w) : vec3(u, w, 0.)) * ${LADO}; }
vec3 na(vec3 p, float k) { return vira() * p + vec3(k * ${MEIO}, 0., 0.); }`;
// Types: 0 edge, 1 inner node, 2 light travelling inside, 3 question falling in, 4 answer coming out, 5 people around, 6 ground. The side (-1 or 1) comes added in tens
function monta(leve) {
  const r = sorteio(33), l = [], f = [], n = leve ? .5 : 1, cantos = [-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x, y, z]))), arestas = cantos.flatMap((a, i) => cantos.slice(i + 1).filter(b => a.filter((v, k) => v !== b[k]).length === 1).map(b => [a, b]));
  for (const k of [0, 1]) for (const [a, b] of arestas) { const e = a.findIndex((v, j) => v !== b[j]), [u, w] = [0, 1, 2].filter(j => j !== e), qual = e * 4 + (a[u] > 0 ? 2 : 0) + (a[w] > 0 ? 1 : 0); for (const o of [0, .004]) f.push(...a.map(v => v * (LADO + o)), k, qual, 0, ...b.map(v => v * (LADO + o)), k, qual, 0); for (let i = 0, q = 44 * n; i < q; i++) l.push(...a.map((v, j) => (v + (b[j] - v) * i / q) * LADO), k, r(), 0); }
  // Inside ours: houses in layers, all connected, and the light passing from one to the other
  const nos = []; for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) for (let z = -2; z <= 2; z++) if ((x + y + z) % 2 === 0) nos.push([x, y, z].map(v => v * .115));
  for (const p of nos) for (let k = 0; k < 3; k++) l.push(...p, k / 3, r(), 1);
  const elos = []; nos.forEach((a, i) => nos.forEach((b, j) => { if (j > i && Math.hypot(...a.map((v, k) => v - b[k])) < .175) elos.push([a, b]); }));
  for (const [a, b] of elos) f.push(...a, 1, r(), 1, ...b, 1, r(), 1);
  for (let i = 0; i < 260 * n; i++) { const [a, b] = elos[r() * elos.length | 0], s = r(); for (let k = 0; k < 6; k++) l.push(...a, k / 6, s, 2); const u = l.length - 36; for (let k = 0; k < 6; k++) { l[u + k * 6] = a[0]; } caminhos.push([b, u / 6]); }
  for (const lado of [-1, 1]) for (let i = 0; i < 46 * n; i++) { const x = (r() - .5) * LADO * 1.5, z = (r() - .5) * LADO * 1.5, s = r(); for (let k = 0; k < 9; k++) l.push(x, z, lado, k / 9, s, 3); }
  for (let i = 0; i < 70 * n; i++) { const a = r() * 6.2832, s = r(); for (let k = 0; k < 9; k++) l.push(a, (r() - .5) * .3, 0, k / 9, s, 4); }
  for (let i = 0; i < 150 * n; i++) { const a = i / (150 * n) * 6.2832, d = .50 + .12 * r(); for (let k = 0; k < 9; k++) l.push(Math.cos(a) * d + (r() - .5) * .008, k / 9 * .075, Math.sin(a) * d, k === 8 ? 1 : .3, (i * 7919 % 97) / 97, 5); }
  return { luzes: l, fios: f };
}
let caminhos = [];
export default {
  fim: 15, parada: 13, monta: leve => { caminhos = []; const m = monta(leve); for (const [b, u] of caminhos) for (let k = 0; k < 6; k++) { const i = (u + k) * 6, a = m.luzes.slice(i, i + 3), e = m.luzes[i + 3], q = .035 * e; /* the trail stays a little behind */ m.luzes[i] = a[0] + (b[0] - a[0]) * (1 - q); m.luzes[i + 1] = a[1] + (b[1] - a[1]) * (1 - q); m.luzes[i + 2] = a[2] + (b[2] - a[2]) * (1 - q); } return m; },
  quadro(T) { return { giro: .62 + .16 * Math.sin(T * .33), abre: suave(6.4, 8.8, T) }; },
  luzes: luzes(`${CAIXA}
void ponto(inout vec2 q, inout vec3 c, inout float a, inout float tam) {
  if (s.z < .5) { float k = s.x * 2. - 1.; q = na(p, k).xy; c = mix(AZUL, mix(AZUL, vec3(1., .82, .48), abre), s.x); a = mix(.30, .30 + .55 * abre, s.x); a *= mix(1., frente(p), 1. - abre * s.x * .55); tam = 1.9 + .8 * abre * s.x; return; }
  if (s.z < 1.5) { float d = length(p) / .40, v = smoothstep(d, d + .4, abre * 1.5); q = na(p, 1.).xy; c = mix(vec3(1., .78, .40), vec3(1., .95, .82), s.x); a = v * (.30 + .34 * pow(.5 + .5 * sin(T * 2.2 - d * 5. + s.y * 1.5), 3.)); tam = 5.4 - 2.2 * s.x; return; }
  if (s.z < 2.5) { float u = fract(T * .55 + s.y - s.x * .05); q = na(p * (.25 + .75 * u), 1.).xy; c = CLARO; a = abre * pow(1. - s.x, 2.) * .55 * sin(3.1416 * u); tam = 3. - 1.6 * s.x; return; }
  if (s.z < 3.5) { // as perguntas entram nas duas, do mesmo jeito
    float u = fract((T - 2.2) * .30 + s.y) - s.x * .055; if (T < 2.2 + s.y * 1.6 || u < 0.) return; vec3 g = na(vec3(p.x, ${LADO}, p.y), p.z); float cai = u * u; q = g.xy + vec2(0., .72 * (1. - cai / .72)); if (cai > .72) return; c = mix(CLARO, AZUL, .35); a = pow(1. - s.x, 2.) * .8 * smoothstep(0., .1, u); tam = 3.6 - 2.2 * s.x; return; }
  if (s.z < 4.5) { // e só da nossa se vê a resposta sair
    float u = fract((T - 9.) * .26 + s.y) - s.x * .035; if (T < 9. + s.y * 1.2 || u < 0.) return; float d = .30 + .62 * u; q = vec2(${MEIO}, 0.) + vec2(cos(p.x) * d, sin(p.x) * d * .52 + p.y * .4 * (1. - u)); c = vec3(1., .80, .42); a = pow(1. - s.x, 2.) * .8 * sin(3.1416 * u); tam = 3.4 - 2. * s.x; return; }
  float v = smoothstep(9. + s.y * 2.4, 9.7 + s.y * 2.4, T); if (v <= 0.) return; vec3 g = na(vec3(p.x, -${LADO} + p.y, p.z), 1.); q = g.xy + vec2(0., -.02) * (1. - v); float tras = smoothstep(.12, -.05, g.z) * step(abs(g.x - ${MEIO}), .33) * .75; c = s.x > .9 ? CLARO : vec3(1., .74, .40); a = v * (.12 + .55 * s.x) * (1. - tras); tam = s.x > .9 ? 3.4 : 2.;
}`),
  fios: fios(`${CAIXA}
void fio(inout vec2 q, inout vec3 c, inout float a) {
  q = na(p, s.x * 2. - 1.).xy; if (s.z < .5) { c = mix(AZUL, mix(AZUL, vec3(1., .82, .48), abre), s.x); a = mix(.6, .6 + .35 * abre, s.x) * mix(1., frente(meio(s.y)), 1. - abre * s.x * .55); return; }
  float d = length(p) / .40; c = vec3(1., .74, .38); a = smoothstep(d, d + .4, abre * 1.5) * (.16 + .16 * pow(.5 + .5 * sin(T * 2.2 - d * 5.), 3.));
}`),
  fundo: fundo(`${CAIXA}
/* Um raio reto contra a caixa: devolve a face da frente. Assim a fechada fica mesmo sólida e escura */
vec4 face(vec2 x) { mat3 m = transpose(vira()); vec3 o = m * vec3(x, 3.), d = m * vec3(0., 0., -1.), a = (-${LADO} - o) / d, b = (${LADO} - o) / d, p = min(a, b), f = max(a, b); float t = max(p.x, max(p.y, p.z)); if (t > min(f.x, min(f.y, f.z))) return vec4(0.); vec3 n = step(p.yzx, p.xyz) * step(p.zxy, p.xyz) * -sign(d); return vec4(vira() * n, 1.); }
vec3 luz(vec2 x) {
  float ha = smoothstep(1., 2.2, T); vec4 e = face(x - vec2(-${MEIO}, 0.)), v = face(x - vec2(${MEIO}, 0.)); vec2 d = x - vec2(${MEIO}, 0.); vec3 c = vec3(1., .66, .28) * abre * (.20 * exp(-dot(d, d) * 7.) + .10 * exp(-dot(d, d) * 2.));
  vec3 base = vec3(.004, .010, .030) + vec3(.010, .022, .060) * exp(-dot(x, x) * .9), preta = vec3(.010, .014, .030) + vec3(.07, .10, .20) * pow(max(0., dot(e.xyz, normalize(vec3(-.5, .8, .4)))), 3.), nossa = vec3(.010, .014, .030) + vec3(.07, .10, .20) * pow(max(0., dot(v.xyz, normalize(vec3(-.5, .8, .4)))), 3.);
  c = mix(c, preta - base, e.w * ha); return mix(c, mix(nossa - base, c + vec3(.20, .16, .10) * (.10 + .5 * pow(1. - abs(v.z), 3.)), abre), v.w * ha);
}`)
};
