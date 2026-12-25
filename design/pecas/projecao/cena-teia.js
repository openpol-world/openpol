// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The web: an attack looks like just one. The threads light up and connect hundreds.
import { sorteio, suave, luzes, fios, fundo } from './base.js';
const CAMERA = `uniform float perto, giro;
vec3 ve(vec3 p) { vec3 g = vec3(p.x * cos(giro) + p.z * sin(giro), p.y, p.z * cos(giro) - p.x * sin(giro)); float f = 1. / (1.55 - g.z * .55); return vec3(g.xy * perto * f * 1.5, f); }`;
// Each case knows the time the thread reaches it. Types: 0 case, 1 people around, 2 the light that runs along the thread
function monta(leve) {
  const r = sorteio(5), n = leve ? 230 : 430, nos = [[0, 0, 0]], l = [], f = [], longe = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (let v = 0; nos.length < n && v < 90000; v++) { const a = r() * 6.2832, m = Math.sqrt(r()) * (.86 + .22 * Math.sin(a * 3 + 1) + .1 * Math.sin(a * 5)), p = [Math.cos(a) * m * 1.12, Math.sin(a) * m * .92, (r() - .5) * 1.1 * Math.sqrt(1 - Math.min(1, m * .8))]; if (nos.every(q => longe(p, q) > (leve ? .085 : .062))) nos.push(p); }
  // From the first to the nearest, and on from there
  const pai = nos.map(() => 0), d = nos.map((p, i) => i ? longe(p, nos[0]) : 0), hora = nos.map(() => 0), falta = new Set(nos.keys()); falta.delete(0); const pares = []; let fim = 0;
  while (falta.size) { let m = -1; for (const i of falta) if (m < 0 || d[i] < d[m]) m = i; falta.delete(m); hora[m] = hora[pai[m]] + .45 + longe(nos[m], nos[pai[m]]) * 3; fim = Math.max(fim, hora[m]); pares.push([pai[m], m]); for (const i of falta) { const k = longe(nos[i], nos[m]) + hora[m] * .012; if (k < d[i]) { d[i] = k; pai[i] = m; } } }
  for (let i = 1; i < nos.length; i++) { const p = nos.map((q, j) => [longe(q, nos[i]), j]).sort((a, b) => a[0] - b[0]).slice(1, 4); for (const [, j] of p) if (j > i && pai[i] !== j && pai[j] !== i && r() < .55) pares.push(hora[i] < hora[j] ? [i, j] : [j, i]); }
  // The start is slow, to give time to see that there was only one
  const t = h => h ? 3.6 + 6.6 * (h / fim) ** .62 : 1.2;
  nos.forEach((p, i) => { l.push(...p, i ? .5 + .5 * r() : 1, i ? r() : .3, 0); l.push(...p, t(hora[i]), r(), 3); for (let k = 0; k < (leve ? 3 : 6); k++) { const a = r() * 6.2832, m = .012 + .02 * r(); l.push(p[0] + Math.cos(a) * m, p[1] + Math.sin(a) * m, p[2], t(hora[i]), r(), 1); } });
  for (const [a, b] of pares) { const ta = a ? t(hora[a]) : 3.5, tb = Math.max(ta + .12, t(hora[b])), P = nos[a], Q = nos[b], q = 6; for (let k = 0; k < q; k++) for (const e of [k / q, (k + 1) / q]) f.push(...P.map((v, i) => v + (Q[i] - v) * e), ta + (tb - ta) * e, r(), 0); for (let k = 0; k < 7; k++) l.push(...P.map((v, i) => v + (Q[i] - v) * k / 7), ta + (tb - ta) * k / 7, r(), 2); }
  for (let i = 0; i < (leve ? 260 : 700); i++) l.push((r() - .5) * 3.4, (r() - .5) * 2.4, (r() - .5) * 1.6, r(), r(), 4);
  return { luzes: l, fios: f, quantos: nos.length };
}
export default {
  fim: 15, parada: 13, monta,
  quadro(T) { const k = suave(4, 10.6, T); return { perto: 2.7 * Math.pow(.90 / 2.7, k), giro: -.5 + .075 * T }; },
  luzes: luzes(`${CAMERA}
void ponto(inout vec2 q, inout vec3 c, inout float a, inout float tam) {
  vec3 g = ve(p); q = g.xy; float z = g.z * 1.5, onda = T > 10.8 ? exp(-pow((length(p) - (T - 10.8) * .55) / .10, 2.)) : 0.;
  if (s.z < .5) { c = AZUL; a = .13 * smoothstep(1.4, 3., T); tam = 2. * z; return; }
  if (s.z > 3.5) { c = AZUL; a = .16 * s.x * s.x * (1. - smoothstep(1., 1.8, length(p.xy))); tam = 1.5 * z; return; }
  float t = T - s.x; if (t < 0.) return;
  if (s.z > 2.5) { c = mix(ALERTA, vec3(1., .50, .34), s.y); float bate = s.x < 2. ? .5 + .5 * sin(T * 3.) : 0.; a = .85 + 1.4 * exp(-t * 3.) + .6 * onda + .3 * bate; float so = s.x < 2. ? 1. - smoothstep(4.5, 7., T) : 0.; tam = (8. + 11. * pow(s.y, 4.) + 8. * exp(-t * 3.5) + (14. + 5. * bate) * so) * z * mix(1., 1.35, smoothstep(1., 2.7, perto)); return; }
  if (s.z > 1.5) { c = vec3(1., .80, .46); a = .10 + 1.2 * exp(-t * 6.) + .7 * onda; tam = (1.6 + 2.2 * exp(-t * 6.)) * z; return; }
  c = vec3(1., .62, .46); a = .5 * smoothstep(0., .5, t); tam = 2.1 * z;
}`),
  fios: fios(`${CAMERA}
void fio(inout vec2 q, inout vec3 c, inout float a) { vec3 g = ve(p); q = g.xy; float t = T - s.x, onda = T > 10.8 ? exp(-pow((length(p) - (T - 10.8) * .55) / .12, 2.)) : 0.; c = vec3(1., .74, .38); a = t < 0. ? 0. : (.50 + .8 * exp(-t * 2.5) + .5 * onda) * smoothstep(.55, 1.2, g.z * 1.5); }`),
  fundo: fundo(`${CAMERA}
vec3 luz(vec2 x) { vec2 o = ve(vec3(0.)).xy; float d = length(x - o), so = smoothstep(1., 2., T) * (1. - .75 * smoothstep(4., 7., T)); return vec3(1., .30, .20) * so * (.22 + .10 * sin(T * 3.)) * exp(-d * 7.) + vec3(.34, .15, .05) * smoothstep(6., 11., T) * .6 * exp(-dot(x, x) * 1.7); }`)
};
