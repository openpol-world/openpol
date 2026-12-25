// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The border: the scam crosses the world in a second; the call for help stops at the first line. Until people on both sides pass the light from hand to hand.
import { sorteio, luzes, fios, fundo } from './base.js'; import { pessoa } from './cena-voto.js';
const LINHAS = [-.62, -.20, .22, .64], ALTO = .46;
// The ground in perspective. x runs from one side of the world to the other, z is the depth, y the height
const CAMERA = `uniform float giro, golpe, pede1, pede2, passa;
vec2 ve(vec3 p) { float a = cos(giro), b = sin(giro); vec3 g = vec3(p.x * a + p.z * b, p.y, p.z * a - p.x * b); float f = 1. / (1.32 - g.z * .30); return vec2(g.x, g.y * .92 + (-g.z) * .46 - .22) * f * 1.29; }
/* A altura da luz: sai de quem pediu, encosta nas mãos em cada linha e salta de uma para a outra */
float alt(float x) { float k = (x + .62) / .42; return k < 0. ? mix(.17, .29, smoothstep(-1.02, 0., k)) : k > 3. ? mix(.29, .17, smoothstep(3., 4.14, k)) : .29 + .10 * abs(sin(3.14159 * k)); }`;
// Types: 0 ground, 1 line, 2 scam, 3 call for help, 4 people, 5 the path from hand to hand, 6 who was attacked, 7 who attacked
function monta(leve) {
  const r = sorteio(64), l = [], f = [], n = leve ? .5 : 1;
  for (let i = 0; i < 5200 * n; i++) { const x = (r() - .5) * 2.7, z = (r() - .5) * 1.7; l.push(x, 0, z, r(), r(), 0); }
  LINHAS.forEach((x, q) => { for (let i = 0; i < 1500 * n; i++) { const z = (r() - .5) * 1.5, y = r() ** 1.5 * ALTO; l.push(x, y, z, q / 4, r(), 1); } for (let k = 0; k <= 26; k++) { const z = -.75 + 1.5 * k / 26; f.push(x, 0, z, q / 4, 0, 1, x, ALTO, z, q / 4, 1, 1); } for (const y of [0, ALTO]) for (let k = 0; k < 30; k++) f.push(x, y, -.75 + k * .05, q / 4, y ? .85 : 0, 1, x, y, -.7 + k * .05, q / 4, y ? .85 : 0, 1); });
  for (let k = 0; k < 90; k++) { l.push(k / 90, (r() - .5), 0, k / 90, r(), 2); for (let i = 0; i < 3; i++) l.push(k / 90, r() - .5, r() - .5, r(), r(), 3); }
  // People on each side of each line
  for (let i = 0; i < 300 * n; i++) { const x = (r() - .5) * 2.5, z = (r() - .5) * 1.4, h = .05 + .02 * r(), s = r(); for (let k = 0; k < 6; k++) l.push(x + (r() - .5) * .008, h * k / 5, z, k === 5 ? 1 : .25, s, 4); }
  for (const x of LINHAS) for (const d of [-1, 1]) pessoa(r, 420 * n | 0, (a, b, k) => l.push(x + d * (.077 - a * .62), b * .62, 0, .3 + .7 * k, r(), 8));
  for (let i = 0; i < 420 * n; i++) l.push(r(), (r() - .5), (r() - .5), r(), r(), 5); for (let k = 0; k < 80; k++) { const e = i => -1.05 + 2.1 * i / 80; f.push(e(k), .17, 0, 0, k / 80, 5, e(k + 1), .17, 0, 0, (k + 1) / 80, 5); }
  for (let i = 0; i < 70; i++) { const a = r() * 6.2832, m = .035 * Math.sqrt(r()); l.push(-1.05 + Math.cos(a) * m, .17 + Math.sin(a) * m, 0, r(), r(), 6); l.push(1.12 + Math.cos(a) * m, .20 + Math.sin(a) * m, -.45, r(), r(), 7); }
  return { luzes: l, fios: f };
}
export default {
  fim: 16, parada: 15.5, monta,
  quadro(T) { const bate = (t, d) => T < t ? -1 : (T - t) / d; return { giro: -.42 + .05 * Math.sin(T * .3), golpe: bate(3.2, 1), pede1: bate(5.1, 1.5), pede2: bate(6.9, 1.5), passa: Math.max(0, (T - 9.2) / 3.6) }; },
  luzes: luzes(`${CAMERA}
void ponto(inout vec2 q, inout vec3 c, inout float a, inout float tam) {
  float X = -1.05 + 2.17 * passa;
  if (s.z < .5) { q = ve(p); float claro = passa > 0. ? smoothstep(0., .35, X - p.x) : 0.; c = mix(AZUL, OURO, claro * s.x); a = (.14 + .30 * s.x * s.x + .25 * claro * s.y) * (1. - smoothstep(.9, 1.35, abs(p.x))) * (1. - smoothstep(.55, .85, abs(p.z))); tam = 1.6 + .9 * s.x; return; }
  if (s.z < 1.5) { // a linha: não vê o golpe passar, segura o pedido, e abre para a gente
    vec3 w = p; float abriu = passa > 0. ? smoothstep(-.03, .22, X - p.x) : 0., furo = length(vec2(p.z, (p.y - .24) * .9)); w.z += sign(p.z) * abriu * .17 * exp(-furo * 5.); float t1 = pede1 - .52, t2 = pede2 - .52, bate = p.x < -.5 ? (t1 > 0. ? exp(-pow((furo - t1 * .8) / .05, 2.)) * exp(-t1 * 2.5) : 0.) + (t2 > 0. ? exp(-pow((furo - t2 * .8) / .05, 2.)) * exp(-t2 * 2.5) : 0.) : 0.;
    q = ve(w); c = mix(mix(AZUL, vec3(.75, .86, 1.), bate), vec3(1., .82, .50), abriu * .55); a = (.46 * (1. - p.y / ${ALTO} * .55) + 1.1 * bate) * (1. - .35 * abriu); tam = 2. + 1.8 * bate; return; }
  if (s.z < 2.5) { float u = golpe * 1.12 - p.x * .42; if (golpe < 0. || u < 0. || u > 1.) return; q = ve(vec3(1.12 - 2.17 * u, .20 - .03 * u + .20 * sin(3.1416 * u), -.45 * (1. - u))) + p.y * .012 * vec2(.3, 1.); c = mix(vec3(1., .62, .42), ALERTA, p.x); a = pow(1. - p.x, 1.6) * 1.1; tam = 6. - 4. * p.x; return; }
  if (s.z < 3.5) { // o pedido vai até a linha, bate e cai
    float u = pede2 >= 0. ? pede2 : pede1; if (u < 0. || u > 1.) return; float v = u * 1.9 - p.x * .28; if (v < 0.) return; vec3 w; float some = 1.; if (v < 1.) w = vec3(mix(-1.05, -.645, v), .17 + .05 * sin(3.1416 * v), 0.) + vec3(0., p.yz * .012); else { float t = v - 1.; w = vec3(-.645 - .16 * t * s.x, max(.005, .17 + p.y * .5 * t - .55 * t * t), p.z * .55 * t); some = exp(-t * 2.6); } q = ve(w); c = vec3(.80, .90, 1.); a = pow(1. - p.x, 1.5) * .9 * some; tam = 4.4 - 2.6 * p.x; return; }
  if (s.z < 4.5) { float v = passa > 0. ? smoothstep(-.05, .3, X - p.x + s.y * .25 - .12) : 0.; q = ve(p); c = mix(AZUL, vec3(1., .82, .52), v); a = (.07 + .13 * s.x) + v * (.10 + .55 * s.x); tam = s.x > .9 ? 2.2 + 1.2 * v : 1.6; return; }
  if (s.z < 5.5) { if (passa <= 0.) return; float u = fract(p.x + T * .13), x = -1.05 + 2.17 * u; if (x > X) return; q = ve(vec3(x, alt(x) + p.y * .022, p.z * .022)); float ponta = exp(-(X - x) * 9.); c = mix(OURO, CLARO, .5 + .5 * ponta); a = .22 + .4 * s.x + .9 * ponta; tam = 2.3 + s.x + 2.4 * ponta; return; }
  if (s.z < 6.5) { float dor = golpe > .88 ? 1. : 0., cura = smoothstep(1., 1.25, passa); q = ve(p + (dor > 0. && cura < 1. ? (s.xyx - .5) * .02 * exp(-(golpe - .88) * 1.2) : vec3(0.))); c = mix(mix(CLARO, ALERTA, dor), vec3(1., .88, .60), max(cura, step(.01, passa) * .6)); a = .5 * (dor > 0. ? .55 + .25 * sin(T * 5.) : 1.) + .5 * cura; tam = 3.2 + 1.4 * cura; return; }
  if (s.z < 7.5) { q = ve(p); c = ALERTA; a = .55 * smoothstep(1.8, 3., T) * (1. - .8 * smoothstep(.1, .5, golpe)); tam = 3.; return; }
  float v = passa > 0. ? smoothstep(-.14, .0, X - p.x) : 0.; q = ve(p); c = vec3(1., .90, .66); c = mix(AZUL, c, .25 + .75 * v); a = (.16 + .62 * v) * s.x; tam = 1.9 + .6 * v;
}`),
  fios: fios(`${CAMERA}
void fio(inout vec2 q, inout vec3 c, inout float a) { float X = -1.05 + 2.17 * passa; q = ve(s.z > 3. ? vec3(p.x, alt(p.x), p.z) : p); if (s.z > 3.) { c = vec3(1., .80, .44); a = passa > 0. && p.x < X ? .75 : 0.; return; } float abriu = passa > 0. ? smoothstep(-.03, .22, X - p.x) : 0.; c = mix(AZUL, OURO, abriu * .4); a = .42 * (1. - s.y * .7) * (1. - .4 * abriu); }`),
  fundo: fundo(`${CAMERA}
vec3 luz(vec2 x) { vec2 o = ve(vec3(-1.05, .17, 0.)), m = ve(vec3(-1.05 + 2.17 * min(passa, 1.), alt(-1.05 + 2.17 * min(passa, 1.)), 0.)); float dor = golpe > .88 ? 1. - .8 * smoothstep(0., .3, passa) : 0., d = length(x - o); return vec3(1., .26, .16) * dor * (.30 + .08 * sin(T * 5.)) * exp(-d * 9.) + vec3(1., .74, .38) * step(.001, passa) * (.42 * exp(-length(x - m) * 10.) + .14 * smoothstep(0., 1., passa) * exp(-dot(x, x) * 1.6)); }`)
};
