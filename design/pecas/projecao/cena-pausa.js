// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The pause: the wave of his voice calms down, the light goes low, and one ember stays lit. It sits behind the reason, when the day's resources run out.
import { sorteio, suave, luzes, fundo } from './base.js';
const BARRAS = 31;
function monta(leve) {
  const r = sorteio(73), l = [], n = leve ? 26 : 52;
  for (let i = 0; i < BARRAS; i++) { const u = i / (BARRAS - 1) * 2 - 1; for (let k = 0; k < n; k++) l.push(u * 1.15, r() * 2 - 1, Math.exp(-2.6 * u * u), r(), r(), 0); }
  for (let i = 0; i < (leve ? 160 : 320); i++) { const a = r() * 6.2832, d = Math.sqrt(r()); l.push(Math.cos(a) * d, Math.sin(a) * d, r(), r(), r(), 1); }
  return { luzes: l, fixos: {} };
}
export default {
  fim: 12, parada: 11, raio: .44, monta, quadro: T => ({ voz: 1 - .94 * suave(1.6, 6.4, T), brasa: suave(4.6, 7.2, T) }),
  luzes: luzes(`uniform float voz, brasa;
void ponto(inout vec2 q, inout vec3 c, inout float a, inout float tam) {
  if (s.z < .5) { float h = p.z * voz * (.55 + .45 * abs(sin(T * 2.6 + p.x * 7.) * sin(T * 1.7 - p.x * 4.))); q = vec2(p.x, p.y * max(h * .82, .012)); c = mix(OURO, CLARO, 1. - abs(p.y)); a = (.16 + .5 * voz) * (.5 + .5 * s.x) * (1. - .55 * brasa * smoothstep(.1, .9, abs(p.x))); tam = 2.4; return; }
  float respira = .8 + .2 * sin(T * 1.1); q = p.xy * (.05 + .05 * p.z) * (1. + .25 * respira); c = mix(vec3(1., .56, .22), CLARO, s.x * .6); a = brasa * (.16 + .4 * s.x) * respira; tam = 2.4 + 1.6 * s.x;
}`),
  fundo: fundo(`uniform float voz, brasa;
vec3 luz(vec2 x) { float d = length(x), respira = .8 + .2 * sin(T * 1.1); return vec3(1., .66, .28) * (brasa * respira * (.30 * exp(-d * d * 34.) + .10 * exp(-d * 3.4)) + voz * .06 * exp(-dot(x * vec2(.8, 2.4), x * vec2(.8, 2.4)))); }`)
};
