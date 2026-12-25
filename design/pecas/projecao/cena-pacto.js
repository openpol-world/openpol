// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The pact: one light on the globe goes out, and thousands come until it is back.
import { lugar, alguem as gente, grade, RAD } from './terra.js'; import { sorteio } from './base.js';
const ALVO = [18, 8]; // the place of the light that goes out: the middle of the map, pointing at no city
/** The points: [x, y, z, brightness, luck, type]. type -1 is the map, -2 is people standing in their place; from 0 to 1, the trail of those who come to help */
function pontos(leve) {
  const r = sorteio(), alvo = lugar(...ALVO), mapa = [], linhas = [], alguem = () => gente(r);
  grade(leve ? 2 : 1.35, p => mapa.push(...p, .4, r(), -1));
  for (let i = 0; i < (leve ? 3800 : 11000); i++) mapa.push(...alguem(), r(), r(), -2);
  const vem = leve ? 700 : 1700, rastro = leve ? 12 : 20; for (let i = 0; i < vem; i++) { const o = alguem(), b = r(), q = r(); for (let k = 0; k < rastro; k++) mapa.push(...o, b, q, k / rastro); }
  for (let i = 0; i < (leve ? 46 : 90); i++) { const o = alguem(), q = r(); if (o[0] * alvo[0] + o[1] * alvo[1] + o[2] * alvo[2] > .97) continue; for (let k = 0; k < 40; k++) linhas.push(...o, k / 40, q, 0, ...o, (k + 1) / 40, q, 0); }
  return { luzes: mapa, fios: linhas, fixos: { alvo } };
}
const COMUM = `#version 300 es
precision highp float; uniform vec2 tela, centro, fonte; uniform float raio, lon, lat, T, escuro, volta, px; uniform vec3 alvo;
vec3 gira(vec3 p) { float a = cos(lon), b = sin(lon), c = cos(lat), d = sin(lat); vec3 q = vec3(p.x * a - p.z * b, p.y, p.x * b + p.z * a); return vec3(q.x, q.y * c - q.z * d, q.y * d + q.z * c); }
vec4 naTela(vec2 xy) { vec2 q = xy / tela * 2. - 1.; return vec4(q.x, -q.y, 0., 1.); }
/* De onde a pessoa está até a luz que se apagou, por cima do mundo */
vec3 vem(vec3 o, float u) { float w = acos(clamp(dot(o, alvo), -1., 1.)), s = max(sin(w), .02); vec3 p = (sin((1. - u) * w) * o + sin(u * w) * alvo) / s; return normalize(p) * (1. + .42 * sin(3.14159 * u) * smoothstep(0., 1.6, w)); }
float parte(float sorte, vec3 o) { return 5.6 + sorte * 3.6; } float anda(float sorte, vec3 o) { return 1.3 + .75 * acos(clamp(dot(o, alvo), -1., 1.)); }
float some3(vec3 q) { return q.z < 0. && length(q.xy) < 1. ? 0. : q.z < 0. ? .35 : 1.; }`;
const VP = `${COMUM}
in vec3 p; in vec3 s; out vec4 cor;
void main() {
  vec3 q; float a, tam; vec3 c; float junta = smoothstep(0., 1., (T - .25 - s.y * 1.1) / 1.5);
  if (s.z < 0.) {
    q = gira(p); float d = acos(clamp(dot(p, alvo), -1., 1.)), sombra = escuro * (1. - smoothstep(.12, .62, d)), onda = volta > 0. ? exp(-pow((d - volta) / .16, 2.)) : 0., acesa = smoothstep(d, d + .3, volta);
    if (s.z > -1.5) { c = vec3(.24, .46, 1.); a = .62; tam = 1.7; } else { c = mix(vec3(1., .62, .22), vec3(1., .84, .54), s.x); a = .2 + .6 * pow(s.x, 3.); a *= .84 + .16 * sin(T * (1. + 2. * s.y) + s.y * 50.); tam = 1.9 + 2.6 * pow(s.x, 5.); }
    c = mix(c, vec3(1., .82, .46), .55 * acesa * step(-1.5, s.z)); a *= (1. - .93 * sombra) * (1. + .75 * acesa + 2.2 * onda); tam *= 1. + .5 * onda; a *= smoothstep(0., .16, q.z) * (.55 + .45 * smoothstep(.0, .5, q.z));
  } else {
    float u = (T - parte(s.y, p)) / anda(s.y, p) - s.z * .10; if (u <= 0. || u >= 1.) { gl_Position = vec4(2.); gl_PointSize = 0.; cor = vec4(0.); return; }
    float e = u * u * (3. - 2. * u); q = gira(vem(p, e)); c = mix(vec3(1., .88, .62), vec3(1., .56, .16), s.z); a = pow(1. - s.z, 2.) * (.2 + .5 * s.x) * some3(q) * smoothstep(0., .06, u); tam = (2.9 - 1.7 * s.z) * (.8 + .5 * s.x); junta = 1.;
  }
  // A luz sai do círculo dele e vai para o lugar, abrindo no caminho
  vec2 fim = centro + vec2(q.x, -q.y) * raio, meio = mix(fonte, fim, junta); float g = junta * (1. - junta) * 1.1; meio += vec2(-(fim - fonte).y, (fim - fonte).x) * g * (s.y - .5); a *= junta < 1. ? .25 + .75 * junta : 1.; if (junta <= 0.) a = 0.;
  gl_Position = naTela(meio); gl_PointSize = max(1., tam * px); cor = vec4(c * a, a);
}`;
const VL = `${COMUM}
in vec3 p; in vec3 s; out vec4 cor;
void main() { float u = (T - parte(s.y, p)) / anda(s.y, p), k = s.x; vec3 q = gira(vem(p, k)); float a = (u <= 0. ? 0. : smoothstep(u, u - .08, k)) * some3(q) * .3 * (.55 + .45 * k); gl_Position = naTela(centro + vec2(q.x, -q.y) * raio); cor = vec4(vec3(1., .76, .38) * a, a); }`;
// The background: the sphere takes shape, and the light at the centre goes out and comes back
const FF = `${COMUM}
uniform float brilho, vivo; out vec4 sai;
void main() {
  vec2 x = vec2(gl_FragCoord.x, tela.y - gl_FragCoord.y); float r = length(x - centro) / raio, corpo = smoothstep(.7, 2.2, T);
  vec3 c = vec3(.004, .010, .030); float a = .84;
  c = mix(c, vec3(.010, .028, .085) * (1.25 - .7 * r), corpo * smoothstep(1.004, .992, r)); a = mix(a, 1., corpo * smoothstep(1.004, .992, r));
  c += vec3(.34, .52, 1.) * corpo * (.35 + .65 * smoothstep(-.9, 1., dot((x - centro) / raio, normalize(vec2(-.35, -1.))))) * (.42 * exp(-pow((r - 1.) / .0045, 2.)) + (r > 1. ? .17 * exp(-(r - 1.) * 11.) : .30 * pow(r, 14.)));
  vec3 q = gira(alvo); vec2 o = centro + vec2(q.x, -q.y) * raio; float d = length(x - o) / raio;
  c += vec3(1., .80, .44) * brilho * corpo * (.9 * exp(-d * d * 1500.) + .34 * exp(-d * 13.) + .16 * exp(-d * 4.5) * step(1., brilho)) + vec3(1., .97, .88) * brilho * corpo * exp(-d * d * 7000.);
  c += vec3(.5, .62, 1.) * escuro * corpo * .30 * exp(-pow((d - .045) / .006, 2.)); // o lugar vazio de quem foi atacado
  sai = vec4(c, a);
}`;
const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** What happens at each moment of the scene, in seconds */
function momento(T) {
  const falha = T < 3.6 ? 1 : T < 4.7 ? Math.max(0, 1 - (T - 3.6) / 1.1) * (Math.sin(T * 34) * Math.sin(T * 13) > -.15 ? 1 : .15) : 0; // it wavers, like a lamp, without flashing the screen
  return { brilho: Math.max(falha * .85, suave(8.2, 11.4, T) * (1.15 + .5 * Math.exp(-((T - 11.6) ** 2) / .5))), escuro: suave(4, 5, T) * (1 - suave(8.4, 11, T)), volta: Math.max(0, T - 11.2) * 1.15, lon: ALVO[0] * RAD - .62 * (1 - suave(1, 10, T)) + .05 * Math.max(0, T - 12) * 0, lat: (ALVO[1] + 9) * RAD };
}

export default { fim: 15, parada: 13.4, raio: .39, monta: pontos, luzes: VP, fios: VL, fundo: FF, quadro: momento };
