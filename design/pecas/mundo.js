// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The opening planet, lighter, to sit behind the text. CSS draws the sphere; here the lights go in.
import { TERRA, CIDADES } from './terra.js';
const RAD = Math.PI / 180;
let semente = 20261223;
const sorte = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
const sino = () => Math.sqrt(-2 * Math.log(sorte() + 1e-9)) * Math.cos(6.2832 * sorte());
const dentro = (lon, lat, p) => { let ok = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [x1, y1] = p[i], [x2, y2] = p[j]; if ((y1 > lat) !== (y2 > lat) && lon < (x2 - x1) * (lat - y1) / (y2 - y1) + x1) ok = !ok; } return ok; };
const emTerra = (lon, lat) => TERRA.some(p => dentro(lon, lat, p));
const lugar = (lon, lat) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

let pontos;
function semear() {
  if (pontos) return pontos;
  const n = innerWidth < 700 ? 14000 : 38000, peso = CIDADES.reduce((s, c) => s + c[2], 0), d = [];
  for (let i = 0; i < n; i++) {
    let lon, lat, tenta = 0;
    if (sorte() < .72) do {
      let r = sorte() * peso, c = 0; while ((r -= CIDADES[c][2]) > 0) c++;
      const larg = sorte() < .55 ? 1.1 : 3.6; lat = CIDADES[c][1] + sino() * larg; lon = CIDADES[c][0] + sino() * larg / Math.cos(lat * RAD);
    } while (!emTerra(lon, lat) && ++tenta < 12);
    else do { lon = sorte() * 360 - 180; lat = Math.asin(sorte() * 1.7 - .8) / RAD; } while ((!emTerra(lon, lat) || lat > 66) && ++tenta < 60);
    d.push(...lugar(lon, lat), sorte(), sorte());
  }
  for (let lat = -56; lat <= 80; lat += 1.3) for (let lon = -180; lon < 180; lon += 1.3 / Math.max(.15, Math.cos(lat * RAD))) if (emTerra(lon, lat)) d.push(...lugar(lon, lat), -1, 0);
  return pontos = new Float32Array(d);
}

const V = `attribute vec3 p; attribute vec2 s; uniform vec2 tela, centro; uniform float raio, lon, lat, t, px, onda; uniform vec3 sua; varying vec3 cor; varying float a;
void main(){
  float cx = cos(lon), sx = sin(lon), cy = cos(lat), sy = sin(lat);
  vec3 q = vec3(p.x * cx - p.z * sx, p.y, p.x * sx + p.z * cx); q = vec3(q.x, q.y * cy - q.z * sy, q.y * sy + q.z * cy);
  vec2 xy = centro + vec2(q.x, -q.y) * raio; gl_Position = vec4(xy / tela * 2. - 1., 0., 1.); gl_Position.y *= -1.;
  float beira = smoothstep(0., .1, q.z);
  if (s.x < 0.) { cor = vec3(.13, .27, .6); a = .5 * beira; gl_PointSize = 1.5 * px; }
  else {
    float d = acos(clamp(dot(p, sua), -1., 1.)), crista = onda > 0. ? exp(-pow((d - onda) / .12, 2.)) : 0.;
    float b = .3 + 2.4 * pow(s.x, 5.); b *= .82 + .18 * sin(t * (1. + s.y * 2.) + s.y * 40.); b *= 1. + crista * 2.5 + 1.6 * pow(1. - q.z, 3.);
    cor = mix(vec3(1., .8, .48), vec3(1., .93, .78), s.x); a = min(1., b) * beira; gl_PointSize = (2.1 + 5.2 * pow(s.x, 4.) + crista * 2.) * px;
  }
  if (q.z < 0.) gl_Position = vec4(2., 2., 0., 1.);
}`;
const F = `precision mediump float; varying vec3 cor; varying float a;
void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard; float f = exp(-r * r * 5.) * (1. - r * r) * 1.5 * a; gl_FragColor = vec4(cor * f, f * .4); }`;

export function mundo(caixa, { lon = -35, lat = 16, girar = 1.2 } = {}) {
  const tela = document.createElement('canvas'), esfera = caixa.querySelector('i'), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = tela.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return { acender() {} };
  caixa.append(tela);
  const prog = gl.createProgram();
  for (const [tipo, fonte] of [[gl.VERTEX_SHADER, V], [gl.FRAGMENT_SHADER, F]]) { const s = gl.createShader(tipo); gl.shaderSource(s, fonte); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(prog, s); }
  gl.linkProgram(prog); gl.useProgram(prog);
  const dados = semear(), u = n => gl.getUniformLocation(prog, n), U = Object.fromEntries(['tela', 'centro', 'raio', 'lon', 'lat', 't', 'px', 'onda', 'sua'].map(n => [n, u(n)]));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, dados, gl.STATIC_DRAW);
  for (const [n, q, d] of [['p', 3, 0], ['s', 2, 12]]) { const l = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, q, gl.FLOAT, false, 20, d); }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let L, A, D, cx, cy, R, visivel = true, antes = 0, onda = 0, sua = lugar(lon, lat), rodando = false;
  function medir() {
    const c = caixa.getBoundingClientRect(), e = esfera.getBoundingClientRect(); D = Math.min(devicePixelRatio || 1, 1.75); L = c.width; A = c.height;
    tela.width = Math.max(1, L * D); tela.height = Math.max(1, A * D); cx = e.left - c.left + e.width / 2; cy = e.top - c.top + e.height / 2; R = e.width / 2;
    gl.viewport(0, 0, tela.width, tela.height); pintar(antes / 1000);
  }
  function pintar(t) {
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(U.tela, L, A); gl.uniform2f(U.centro, cx, cy); gl.uniform1f(U.raio, R); gl.uniform1f(U.lon, lon * RAD); gl.uniform1f(U.lat, lat * RAD); gl.uniform1f(U.t, t); gl.uniform1f(U.px, D * Math.min(1.35, .7 + R / 1400)); gl.uniform1f(U.onda, onda); gl.uniform3fv(U.sua, sua);
    gl.drawArrays(gl.POINTS, 0, dados.length / 5);
  }
  function quadro(ms) {
    if (!visivel || calmo) { rodando = false; return; }
    const dt = Math.min(.05, (ms - antes) / 1000); antes = ms; lon += dt * girar; if (onda > 0) { onda += dt * .85; if (onda > 3.6) onda = 0; }
    pintar(ms / 1000); requestAnimationFrame(quadro);
  }
  const andar = () => { if (!rodando && visivel && !calmo) { rodando = true; requestAnimationFrame(quadro); } };
  new ResizeObserver(medir).observe(caixa); new IntersectionObserver(([e]) => { visivel = e.isIntersecting; andar(); }).observe(caixa);
  medir(); andar();
  return { acender() { sua = lugar(lon, lat + 34); onda = .01; andar(); } };
}
