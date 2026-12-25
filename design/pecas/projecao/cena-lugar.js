// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Your place: a light is born where the person is and connects to the others.
// `dados.onde`: [longitude, latitude] of the country they said. Without it, the middle of the map. Nothing is stored.
import { sorteio, suave, luzes, fios, fundo } from './base.js'; import { lugar, alguem, grade, RAD } from './terra.js';
const MUNDO = `uniform float lon, lat, onda; uniform vec3 alvo;
vec3 gira(vec3 p) { float a = cos(lon), b = sin(lon), c = cos(lat), d = sin(lat); vec3 q = vec3(p.x * a - p.z * b, p.y, p.x * b + p.z * a); return vec3(q.x, q.y * c - q.z * d, q.y * d + q.z * c) * .86; }
float longe(vec3 o) { return acos(clamp(dot(o, alvo), -1., 1.)); }
/* Do lugar dela até o outro, por cima do mundo */
vec3 vai(vec3 o, float u) { float w = longe(o), s = max(sin(w), .02); vec3 p = (sin((1. - u) * w) * alvo + sin(u * w) * o) / s; return normalize(p) * (1. + .36 * sin(3.14159 * u) * smoothstep(0., 1.6, w)); }
float parte(vec3 o, float sorte) { return 5.4 + longe(o) * 1.55 + sorte * .9; }
float vista(vec3 q) { return q.z < 0. && length(q.xy) < .86 ? 0. : q.z < 0. ? .3 : 1.; }`;
function monta(leve, { onde = [18, 8] } = {}) {
  const r = sorteio(91), l = [], f = [], alvo = lugar(...onde), n = leve ? .45 : 1;
  grade(leve ? 2 : 1.35, p => l.push(...p, .4, r(), 0)); for (let i = 0; i < 9000 * n; i++) l.push(...alguem(r), r(), r(), 1);
  for (let i = 0; i < 170 * n; i++) { const o = alguem(r), q = r(), d = o[0] * alvo[0] + o[1] * alvo[1] + o[2] * alvo[2]; if (d > .992) continue; const passos = 44; for (let k = 0; k < passos; k++) f.push(...o, k / passos, q, 0, ...o, (k + 1) / passos, q, 0); for (let k = 0; k < 10; k++) l.push(...o, k / 10, q, 2); }
  for (let i = 0; i < 420 * n; i++) l.push(r() * 6.2832, Math.sqrt(r()), r(), r(), r(), 3);
  for (let i = 0; i < 300 * n; i++) l.push(i / (300 * n) * 6.2832, 0, i % 3, r(), r(), 4);
  return { luzes: l, fios: f, fixos: { alvo }, onde };
}
export default {
  fim: 15, parada: 14, raio: .46, monta,
  quadro(T, { onde: [x, y] }) { const k = suave(.6, 4.2, T); return { lon: x * RAD - 1.9 * (1 - k) + .10 * Math.max(0, T - 6) * .45, lat: (y * .72 + 7) * RAD * k + .3 * (1 - k), onda: Math.max(0, T - 5.2) * .62 }; },
  luzes: luzes(`${MUNDO}
void ponto(inout vec2 q, inout vec3 c, inout float a, inout float tam) {
  if (s.z < 1.5) { vec3 g = gira(p); float d = longe(p), acesa = smoothstep(d, d + .25, onda), frente = onda > 0. ? exp(-pow((d - onda) / .10, 2.)) : 0.; q = g.xy; float borda = smoothstep(0., .16, g.z) * (.5 + .5 * smoothstep(0., .5, g.z));
    if (s.z < .5) { c = mix(AZUL, vec3(.62, .66, .95), .5 * acesa); a = (.85 + .05 * acesa + .7 * frente) * borda; tam = 1.7; } else { c = mix(vec3(1., .62, .22), vec3(1., .86, .58), s.x); a = (.05 + acesa * (.18 + .65 * pow(s.x, 3.)) + frente * .9) * borda * (.84 + .16 * sin(T * (1. + 2. * s.y) + s.y * 50.)); tam = 1.8 + 2.5 * pow(s.x, 5.) + frente; } return; }
  if (s.z < 2.5) { float u = (T - parte(p, s.y)) / 1.25 - s.x * .14; if (u <= 0. || u >= 1.) return; vec3 g = gira(vai(p, u * u * (3. - 2. * u))); q = g.xy; c = CLARO; a = pow(1. - s.x, 2.) * .9 * vista(g); tam = 3.6 - 2.4 * s.x; return; }
  vec2 o = gira(alvo).xy;
  if (s.z < 3.5) { // a luz desce do alto e pousa
    float u = clamp((T - 2.7 - p.z * .9) / 1.25, 0., 1.); if (u <= 0.) return; float e = u * u * (3. - 2. * u); vec2 junto = vec2(cos(p.x), sin(p.x)) * p.y; q = mix(vec2(o.x * .4, 1.12) + junto * .10, o + junto * .016 * (1. + .4 * sin(T * 2.)), e) + vec2(sin(u * 6.28 + p.x) * .05 * (1. - u), 0.); c = mix(OURO, vec3(1., .96, .86), .6); a = (.25 + .5 * s.x) * (u < 1. ? sin(min(u * 3.1416, 1.57)) : .55); tam = 2.4 + s.x; return; }
  float t = T - 4.9 - p.z * .55; if (t < 0.) return; q = o + vec2(cos(p.x), sin(p.x) * .9) * (.03 + .30 * (1. - exp(-t * 1.3))); c = CLARO; a = .75 * exp(-t * 1.6); tam = 2.2;
}`),
  fios: fios(`${MUNDO}
void fio(inout vec2 q, inout vec3 c, inout float a) { float u = (T - parte(p, s.y)) / 1.25; vec3 g = gira(vai(p, s.x)); q = g.xy; c = vec3(1., .76, .38); a = u <= 0. ? 0. : smoothstep(u, u - .08, s.x) * vista(g) * (.44 - .22 * s.x); }`),
  fundo: fundo(`${MUNDO}
vec3 luz(vec2 x) {
  float r = length(x) / .86, corpo = smoothstep(.5, 1.8, T); vec3 c = vec3(.006, .020, .065) * (1.25 - .7 * r) * smoothstep(1.004, .992, r);
  c += vec3(.34, .52, 1.) * (.35 + .65 * smoothstep(-.9, 1., dot(x / .86, normalize(vec2(-.35, 1.))))) * (.42 * exp(-pow((r - 1.) / .0045, 2.)) + (r > 1. ? .17 * exp(-(r - 1.) * 11.) : .30 * pow(r, 14.)));
  vec3 g = gira(alvo); float d = length(x - g.xy), nasce = smoothstep(4.1, 5.1, T) * (1. + .5 * exp(-pow((T - 5.) / .4, 2.))); return corpo * (c + vec3(1., .80, .44) * nasce * (.95 * exp(-d * d * 1700.) + .36 * exp(-d * 13.) + .10 * exp(-d * 4.)));
}`)
};
