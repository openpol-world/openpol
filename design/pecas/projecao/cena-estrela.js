// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The star: lights come from every side and, together, become one. It sits behind the invitation, after "I already gave".
import { sorteio, suave, luzes, fundo } from './base.js';
/** A point on the outline of a five-pointed star, with `u` from 0 to 1 around it */
export const contorno = u => { const k = (u % 1) * 10, i = Math.floor(k), t = k - i, vertice = j => { const a = Math.PI / 2 + j * Math.PI / 5, r = j % 2 ? .34 : .86; return [Math.cos(a) * r, Math.sin(a) * r]; }, [a, b] = [vertice(i), vertice(i + 1)]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
function monta(leve) {
  const r = sorteio(57), l = [], n = leve ? .5 : 1;
  for (let i = 0; i < 2600 * n; i++) { const [x, y] = contorno(r()), k = 1 - .05 * r(); l.push(x * k, y * k, r() * 6.2832, r(), r(), 0); }
  for (let i = 0; i < 2200 * n; i++) { const [x, y] = contorno(r()), k = Math.sqrt(r()) * .94; l.push(x * k, y * k, r() * 6.2832, r(), r(), 1); }
  for (let i = 0; i < 500 * n; i++) l.push((r() - .5) * 5, (r() - .5) * 2.2, 0, r(), r(), 2);
  return { luzes: l, fixos: {} };
}
export default {
  fim: 12, parada: 11, raio: .44, monta, quadro: T => ({ acesa: suave(4.2, 6, T) * (1 + .5 * Math.exp(-((T - 5.8) ** 2) / .4)) }),
  luzes: luzes(`uniform float acesa;
void ponto(inout vec2 q, inout vec3 c, inout float a, inout float tam) {
  if (s.z > 1.5) { q = p.xy; c = vec3(.72, .80, 1.); a = .10 + .30 * pow(s.x, 4.); a *= .7 + .3 * sin(T * (.6 + s.y) + s.y * 40.); tam = 1.6 + 1.4 * s.x; return; }
  float u = clamp((T - .9 - s.y * 2.6) / 2.2, 0., 1.), e = u * u * (3. - 2. * u); vec2 longe = vec2(cos(p.z) * 2.6, sin(p.z) * 1.5);
  q = mix(longe, p.xy, e) + vec2(-sin(p.z), cos(p.z)) * .5 * e * (1. - e); c = mix(OURO, CLARO, s.x * .7 + .3 * acesa);
  a = (s.z < .5 ? .30 + .45 * s.x : .05 + .20 * s.x) * smoothstep(0., .15, u) * (1. + .8 * acesa) * (.86 + .14 * sin(T * (1. + 2. * s.y) + s.y * 50.)); tam = (s.z < .5 ? 2.2 : 2.6) + 1.6 * pow(s.x, 4.);
}`),
  fundo: fundo(`uniform float acesa;
vec3 luz(vec2 x) { float d = length(x); return vec3(1., .74, .34) * acesa * (.16 * exp(-d * d * 2.2) + .10 * exp(-d * 1.8)); }`)
};
