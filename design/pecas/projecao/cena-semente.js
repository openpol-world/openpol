// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The seed: it is already planted. Each person arrives with a drop of light and waters it. The tree grows by itself, until it covers the world.
import { sorteio, suave, luzes, fios, fundo } from './base.js'; import { grade, alguem } from './terra.js';
// The world has a radius of 1 and its middle at zero. The camera starts close to the ground and moves away
const CAMERA = `uniform float perto, alto, giro, cresce; vec2 ve(vec2 w) { return (w - vec2(0., alto)) * perto; }`;
// Tipos: 0 mapa, 1 madeira, 2 folha, 3 gota, 4 semente, 5 gente, 6 raiz
function monta(leve) {
  const r = sorteio(77), l = [], f = [], galhos = [], n = leve ? .5 : 1; let maior = 0;
  // The tree grows on flat ground and then bends around the world: x becomes the angle, y becomes the height
  const curva = (x, y) => { const a = x * 1.62, d = .985 + y * .60; return [Math.sin(a) * d, Math.cos(a) * d]; };
  const ramo = (x, y, rumo, passo, vezes, grosso, nasce, nivel) => {
    for (let i = 0; i < vezes; i++) { const de = curva(x, y); rumo += (r() - .5) * .16 + (nivel ? Math.sign(rumo) * (nivel < 2 ? .02 : .045) : -rumo * .3); x += Math.sin(rumo) * passo * (nivel ? 1 : .6); y = Math.max(y + Math.cos(rumo) * passo, nivel ? .32 : 0); galhos.push([...de, ...curva(x, y), nasce, nasce + passo, grosso * (1 - .35 * i / vezes), nivel]); nasce += passo; maior = Math.max(maior, nasce); }
    if (nivel >= 7) return; const quantos = nivel === 1 ? 3 : 2; for (let k = 0; k < quantos; k++) ramo(x, y, rumo + (k - (quantos - 1) / 2) * [.8, .74, .84][Math.min(nivel, 2)] + (r() - .5) * .22, passo * (.88 + r() * .1), Math.max(3, vezes - 1 - (r() * 2 | 0)), grosso * .64, nasce, nivel + 1);
  };
  ramo(0, 0, 0, .062, 9, .042, 0, 0);
  for (const [x0, y0, x1, y1, a, b, g, nivel] of galhos) {
    if (nivel < 7) f.push(x0, y0, a / maior, g, r(), 1, x1, y1, b / maior, g, r(), 1);
    for (let i = 0, q = (nivel < 1 ? 110 : nivel < 3 ? 40 : 5) * n; i < q; i++) { const k = r(), j = (r() + r() - 1) * g, t = Math.hypot(x1 - x0, y1 - y0); l.push(x0 + (x1 - x0) * k + (y1 - y0) / t * j, y0 + (y1 - y0) * k - (x1 - x0) / t * j, (a + (b - a) * k) / maior, .4 + .6 * r(), r(), 1); }
    if (nivel > 4) for (let i = 0, q = (nivel - 3.4) * 2.1 * n; i < q; i++) { const v = r() * 6.2832, m = .085 * Math.sqrt(r()); l.push(x1 + Math.cos(v) * m, y1 + Math.sin(v) * m, Math.min(1, b / maior + .02 + r() * .06), r(), r(), 2); }
  }
  // The roots go down through the dark of the world
  const raiz = (x, y, v, nasce, nivel) => { for (let i = 0; i < 9; i++) { v += (r() - .5) * .3; const x1 = x + Math.sin(v) * .035, y1 = y - Math.cos(v) * .035; for (let k = 0; k < 4; k++) l.push(x + (x1 - x) * k / 4, y + (y1 - y) * k / 4, nasce, .5, r(), 6); x = x1; y = y1; nasce += .03; } if (nivel < 3) for (const k of [-.55, .5]) raiz(x, y, v + k + (r() - .5) * .3, nasce, nivel + 1); }; for (const v of [-.8, 0, .75]) raiz(0, .97, v, .02, 1);
  grade(leve ? 3.2 : 2.2, p => l.push(...p, .4, r(), 0)); for (let i = 0; i < 2600 * n; i++) l.push(...alguem(r), 1, r(), 0);
  // Quem rega: a primeira gota vem sozinha, depois vêm muitas
  const gotas = leve ? 90 : 190; for (let i = 0; i < gotas; i++) { const quando = i ? 4.7 + 6.6 * (i / gotas) ** .7 : 2.2, lado = i % 2 ? 1 : -1, a = i ? lado * (.22 + r() * (.25 + 2.2 * (i / gotas) ** 1.2)) : -.34, forca = i ? .55 + r() * .45 : 1.5; for (let k = 0; k < 14; k++) l.push(a, quando, k / 14, forca, r(), 3); for (let k = 0; k < 9; k++) l.push(a + (r() - .5) * .012, quando, k / 9, forca, r(), 5); }
  for (let i = 0; i < 90; i++) { const v = r() * 6.2832, m = .02 * Math.sqrt(r()); l.push(Math.cos(v) * m, .965 + Math.sin(v) * m, 0, r(), r(), 4); }
  return { luzes: l, fios: f };
}
export default {
  fim: 16, parada: 16, monta,
  quadro(T) { const k = suave(4.6, 12.2, T); return { perto: 2.1 * Math.pow(.47 / 2.1, k), alto: 1.16 - 1.12 * k, giro: -.35 + T * .035, cresce: .10 * suave(3.5, 5, T) + .97 * suave(4.8, 13.4, T) }; },
  luzes: luzes(`${CAMERA}
void ponto(inout vec2 q, inout vec3 c, inout float a, inout float tam) {
  float z = pow(perto, .35);
  if (s.z < .5) { vec3 g = vec3(p.x * cos(giro) + p.z * sin(giro), p.y, p.z * cos(giro) - p.x * sin(giro)); float d = .42; g.yz = vec2(g.y * cos(d) - g.z * sin(d) * -1., g.z * cos(d) - g.y * sin(d)); q = ve(g.xy * .995); c = s.x > .8 ? OURO : AZUL; a = (s.x > .8 ? .16 + .5 * smoothstep(4., 13., T) * s.y : .8) * smoothstep(-.02, .25, g.z); tam = 2.; return; }
  if (s.z < 1.5) { float n = cresce - p.z; if (n < 0.) return; q = ve(p.xy); c = mix(vec3(1., .95, .8), vec3(1., .66, .28), smoothstep(0., .10, n)); a = .20 + .34 * s.x + .9 * exp(-n * 34.); tam = (1.5 + s.x) * (.8 + z * .5); return; }
  if (s.z < 2.5) { float n = cresce - p.z; if (n < 0.) return; vec2 w = p.xy + .008 * vec2(sin(T * .9 + p.x * 5. + s.y * 6.), cos(T * .7 + p.y * 6.)); q = ve(w); float pisca = pow(.5 + .5 * sin(T * (1. + 1.6 * s.y) + s.x * 80.), 6.); c = mix(mix(vec3(1., .70, .26), vec3(1., .90, .58), s.x), vec3(.66, .92, .50), step(.72, s.y) * .75); a = smoothstep(0., .05, n) * (.20 + .34 * s.x + .5 * pisca); tam = 2.1 + 1.5 * s.x + pisca; return; }
  if (s.z < 3.5) { float u = (T - p.y - .5) / 1.35 - p.z * .16; if (u <= 0. || u >= 1.) return; float e = u * u * (3. - 2. * u), v = p.x * (1. - e), alt = 1.02 + (.10 + .20 * min(abs(p.x), 1.3)) * sin(3.1416 * u) * (1. - .3 * e) - .04 * smoothstep(.9, 1., u); q = ve(vec2(sin(v), cos(v)) * alt); c = mix(CLARO, vec3(.72, .86, 1.), .45); a = s.x * pow(1. - p.z, 2.) * .95; tam = (4.6 - 3.2 * p.z) * (.7 + .5 * z); return; }
  if (s.z < 4.5) { q = ve(p.xy + (s.xy - .5) * .004 * sin(T * 3.)); float bate = 1. + .3 * sin(T * 2.4); c = CLARO; a = .5 * bate * smoothstep(.6, 2., T); tam = 3.; return; }
  if (s.z < 5.5) { float n = smoothstep(p.y - .7, p.y, T); if (n <= 0.) return; float h = 1.005 + p.z * .045; q = ve(vec2(sin(p.x), cos(p.x)) * h); c = vec3(1., .86, .58); a = n * (.34 + .3 * p.z) * min(1., s.x); tam = p.z > .85 ? 3.2 : 1.9; return; }
  float n = cresce * 1.7 - p.z; if (n < 0.) return; q = ve(p.xy); c = mix(AZUL, OURO, .55); a = .30 * smoothstep(0., .1, n); tam = 1.6;
}`),
  fios: fios(`${CAMERA}
void fio(inout vec2 q, inout vec3 c, inout float a) { q = ve(p.xy); c = vec3(1., .72, .36); a = smoothstep(0., .03, cresce - p.z) * (.16 + s.x * 5.); }`),
  fundo: fundo(`${CAMERA}
vec3 luz(vec2 x) {
  vec2 w = x / perto + vec2(0., alto); float r = length(w), chao = (r - 1.) * perto; vec2 m = w - vec2(0., .965); float rega = exp(-pow((T - 4.1) / .35, 2.)) + .30 * smoothstep(5.6, 7., T) * (1. - smoothstep(11.5, 13., T)) * (.6 + .4 * sin(T * 11.));
  vec3 c = vec3(.012, .030, .085) * smoothstep(.004, -.004, chao) + vec3(.34, .52, 1.) * (.34 * exp(-pow(chao / .004, 2.)) + (chao > 0. ? .13 * exp(-chao * 9.) : .10 * exp(chao * 7.))) * smoothstep(.3, 1.6, T);
  c += vec3(1., .78, .42) * smoothstep(.6, 2., T) * (.5 + rega) * (.8 * exp(-dot(m, m) * perto * perto * 900.) + .20 * exp(-length(m) * perto * 9.));
  float copa = smoothstep(.35, 1., cresce); return c + vec3(.42, .25, .08) * copa * .30 * exp(-pow((r - 1.75) / .55, 2.)) * smoothstep(-1.6, .4, w.y);
}`)
};
