// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// One vote: a pile of gold gets on the scale, and it does not move. One person gets on, and it answers.
import { sorteio, suave, luzes, fios, fundo } from './base.js';
const EIXO = .56, BRACO = .62, FIO = .64, PRATO = .29;
// Types: 0 column, 1 arm, 2 the plate of gold, 3 the plate of the person, 4 gold, 5 person, 6 the wave of light
const LUGARES = `uniform float ang;
vec2 prato(float k) { return vec2(0., ${EIXO}) + roda(vec2(k * ${BRACO}, 0.), -ang) - vec2(0., ${FIO}); }
vec2 peca(vec3 p, float tipo) { return tipo < .5 ? p.xy : tipo < 1.5 ? vec2(0., ${EIXO}) + roda(p.xy, -ang) : prato(tipo < 2.5 ? -1. : 1.) + p.xy; }`;
/** A person made of points, with their feet at zero and a light in the raised hand. d goes from 0, in the middle of the body, to 1, at the edge */
const CORPO = [[0, .402, 0, .408, .046, .046], [0, .318, 0, .2, .066, .046], [-.062, .322, -.088, .2, .02, .015], [.06, .322, .112, .392, .02, .016], [.112, .392, .124, .47, .016, .014], [-.026, .2, -.036, .012, .027, .017], [.026, .2, .036, .012, .027, .017]];
export function pessoa(r, n, por) {
  const larga = (x, y) => Math.min(...CORPO.map(([a, b, c, d, r0, r1]) => { const vx = c - a, vy = d - b, k = Math.min(1, Math.max(0, ((x - a) * vx + (y - b) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(x - a - vx * k, y - b - vy * k) / (r0 + (r1 - r0) * k); }));
  for (let i = 0; i < n;) { const x = (r() - .5) * .3, y = r() * .5, d = larga(x, y); if (d > 1 || r() > .3 + .7 * d ** 3) continue; por(x, y, d); i++; }
}
function monta(leve) {
  const r = sorteio(), l = [], f = [], por = (x, y, b, tipo, z = 0) => l.push(x, y, z, b, r(), tipo), traco = (a, b, tipo, n) => { for (let i = 0; i < n; i++) { const k = i / (n - 1); por(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, .5, tipo); } for (const o of tipo < 2 ? [-.006, 0, .006] : [0]) { const t = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[1] - a[1]) / t * o, y = (a[0] - b[0]) / t * o; f.push(a[0] + x, a[1] + y, 0, 1, 0, tipo, b[0] + x, b[1] + y, 0, 1, 0, tipo); } };
  const n = leve ? .55 : 1; traco([0, EIXO], [0, -.8], 0, 150 * n | 0); traco([-BRACO, 0], [BRACO, 0], 1, 170 * n | 0);
  for (let k = 0; k < 6; k++) { const v = q => [Math.sin(q * Math.PI / 3) * .05, Math.cos(q * Math.PI / 3) * .05 + EIXO]; traco(v(k), v(k + 1), 0, 9); }
  for (const [y, x] of [[-.8, .3], [-.83, .36]]) for (let i = 0; i < 160 * n; i++) { const a = i / (160 * n) * 6.2832; por(Math.cos(a) * x, y + Math.sin(a) * x * .13, .6, 0); }
  for (const tipo of [2, 3]) { for (const x of [-PRATO, PRATO]) traco([x, 0], [0, FIO], tipo, 60 * n | 0); traco([0, -.036], [0, FIO], tipo, 40 * n | 0); for (let i = 0; i < 230 * n; i++) { const a = i / (230 * n) * 6.2832; por(Math.cos(a) * PRATO, Math.sin(a) * .036, .9, tipo); por(Math.cos(a) * PRATO * .8 * Math.sqrt(r()), Math.sin(a) * .03 - .035 * r(), .25, tipo); } }
  // The pile: from the bottom up, in the order it falls
  const monte = []; while (monte.length < 3400 * n) { const x = (r() - .5) * 2, y = r(), teto = (1 - Math.abs(x) ** 1.75) * (.86 + .09 * Math.sin(x * 9 + 1) + .05 * Math.sin(x * 23)); if (y < teto) monte.push([x * .285, y * .34, r()]); } monte.sort((a, b) => a[1] + a[2] * .05 - b[1] - b[2] * .05).forEach(([x, y], i) => por(x, y, r(), 4, i / monte.length));
  pessoa(r, 1900 * n, (x, y, d) => por(x, y, .3 + .7 * d, 5)); for (let i = 0; i < 260 * n; i++) por(i / (260 * n) * 6.2832, 0, r(), 6); for (let i = 0; i < 26; i++) { const v = r() * 6.2832, m = .02 * r(); por(.126 + Math.cos(v) * m, .5 + Math.sin(v) * m, 1.7, 5); }
  return { luzes: l, fios: f };
}
export default {
  fim: 14, parada: 14, monta,
  quadro(T) { const t = Math.max(0, T - 9.5); return { ang: .27 * (1 - Math.exp(-1.7 * t) * (Math.cos(4.4 * t) + .39 * Math.sin(4.4 * t))) * Number(t > 0) }; },
  luzes: luzes(`${LUGARES}
void ponto(inout vec2 q, inout vec3 c, inout float a, inout float tam) {
  if (s.z < 3.5) { q = peca(p, s.z); c = mix(AZUL, CLARO, .55); a = .26 + .5 * s.x; tam = 2.3; return; }
  if (s.z < 4.5) { float cai = T - 2.3 - p.z * 4.1, u = clamp(cai / .62, 0., 1.); if (cai < 0.) return; q = prato(-1.) + p.xy + vec2(0., 1.5 * (1. - u * u)); float brilho = pow(.5 + .5 * sin(T * (1.5 + 3. * s.y) + s.x * 60.), 14.); c = mix(vec3(1., .56, .12), vec3(1., .80, .36), s.x); a = (.30 + .4 * s.x) * smoothstep(0., .12, cai) + brilho * .8 + .5 * exp(-pow((cai - .62) / .1, 2.)); tam = 3. + 1.6 * s.x + 2. * brilho; return; }
  if (s.z < 5.5) { // chega como um rio de luz e vira gente
    float u = smoothstep(0., 1., (T - 7.1 - s.y * .8) / 1.5); if (u <= 0.) return; vec2 de = vec2(1.3, -.95) + (vec2(s.y, fract(s.y * 37.)) - .5) * .12, ate = prato(1.) + p.xy; q = mix(de, ate, u) + vec2(0., .34) * sin(3.1416 * u) * (1. - .4 * u); c = mix(OURO, vec3(1., .97, .88), .4 + .6 * u); a = (.10 + .42 * s.x) * (.5 + .5 * u) * (1. + .12 * sin(T * 2. + s.y * 30.)); tam = 1.9 + 1.1 * s.x; return; }
  float t = T - 9.6 - s.x * .12; if (t < 0.) return; float r = .1 + 1.15 * (1. - exp(-t * 1.1)); q = prato(1.) + vec2(cos(p.x), sin(p.x) * .32) * r; c = CLARO; a = .8 * exp(-t * 1.5); tam = 2.4;
}`),
  fios: fios(`${LUGARES}
void fio(inout vec2 q, inout vec3 c, inout float a) { q = peca(p, s.z); c = mix(AZUL, CLARO, .5); a = .5; }`),
  fundo: fundo(`${LUGARES}
vec3 luz(vec2 x) {
  float ouro = smoothstep(2.6, 6.8, T), gente = smoothstep(8.2, 9.6, T); vec2 m = x - prato(-1.) - vec2(0., .14), v = x - prato(1.) - vec2(0., .22);
  return vec3(.55, .30, .07) * ouro * (1. - .45 * gente) * .34 * exp(-dot(m, m) * 11.) + vec3(1., .86, .58) * gente * (.36 * exp(-dot(v, v) * 9.) + .10 * exp(-dot(v, v) * 2.));
}`)
};
