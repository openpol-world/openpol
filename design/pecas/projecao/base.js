// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What the scenes share: the random draw, always the same, and the start of the drawings for the graphics card.
// The measure of the scene: the middle is 0, 0, up is positive y, and from -1 to 1 it fits any screen. On a monitor there is a little left over at the sides.
export const sorteio = (s = 20261225) => () => (s = s * 16807 % 2147483647) / 2147483647;
export const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const COMECO = `#version 300 es
precision highp float; uniform vec2 tela, centro, fonte; uniform float raio, T, px;
#define OURO vec3(1., .74, .32)
#define CLARO vec3(1., .92, .74)
#define AZUL vec3(.30, .52, 1.)
#define ALERTA vec3(1., .36, .24)
vec2 roda(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
vec4 naTela(vec2 q) { vec2 x = (centro + vec2(q.x, -q.y) * raio) / tela * 2. - 1.; return vec4(x.x, -x.y, 0., 1.); }`;
/** Each point brings `p` and `s` (brightness, luck, type). The scene says where it is (q), the colour, the strength and the size. At the start, they all rise from the foot of the screen */
export const luzes = cena => `${COMECO}
in vec3 p; in vec3 s; out vec4 cor;
${cena}
void main() {
  vec2 q = vec2(0.); vec3 c = OURO; float a = 0., tam = 2.; ponto(q, c, a, tam);
  float junta = smoothstep(0., 1., (T - .1 - s.y * .9) / 1.4), g = junta * (1. - junta) * 1.1; vec2 f = (fonte - centro) / raio * vec2(1., -1.), m = mix(f, q, junta); m += vec2(-(q - f).y, (q - f).x) * g * (s.y - .5); a *= junta <= 0. ? 0. : .25 + .75 * junta;
  gl_Position = a <= .002 ? vec4(2., 2., 0., 1.) : naTela(m); gl_PointSize = clamp(tam * px, 1., 60.); cor = vec4(c * a, a);
}`;
export const fios = cena => `${COMECO}
in vec3 p; in vec3 s; out vec4 cor;
${cena}
void main() { vec2 q = vec2(0.); vec3 c = OURO; float a = 0.; fio(q, c, a); a *= smoothstep(.8, 2., T); gl_Position = naTela(q); cor = vec4(c * a, a); }`;
/** `luz` adds brightness to the background; x is the place, in the measure of the scene */
export const fundo = (cena = 'vec3 luz(vec2 x) { return vec3(0.); }') => `${COMECO}
out vec4 sai;
${cena}
void main() { vec2 x = (gl_FragCoord.xy - vec2(centro.x, tela.y - centro.y)) / raio; vec3 c = vec3(.004, .010, .030) + vec3(.010, .022, .060) * exp(-dot(x, x) * .9) + luz(x); sai = vec4(c, .9); }`;
