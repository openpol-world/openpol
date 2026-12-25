// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The world: each light is a person. Plain WebGL 2, no library and no internet.
import { naTerra } from './chao.js';
export const Mundo = (() => {
  const tela = document.getElementById('mundo');
  const gl = tela.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  const RAD = Math.PI / 180;
  const soma = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  const ponto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unir = a => { const n = Math.hypot(...a) || 1; return [a[0] / n, a[1] / n, a[2] / n]; };
  const mistura = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const lugar = (lon, lat) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
  let semente = 20261223;
  const sorte = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  const sino = () => Math.sqrt(-2 * Math.log(sorte() + 1e-9)) * Math.cos(6.2832 * sorte());

  const emTerra = (lon, lat) => naTerra(lon, lat);

  const CIDADES = [[-74,41,9],[-118,34,8],[-88,42,6],[-95,30,5],[-80,26,5],[-122,38,5],[-79,44,4],[-73,45,3],[-84,34,4],[-97,33,4],[-99,19,9],[-103,21,4],[-90,15,3],[-74,5,5],[-67,10,3],[-79,-2,3],[-77,-12,5],[-71,-33,4],[-58,-35,6],[-46,-23,7],[-43,-22,6],[-38,-13,4],[-35,-8,4],[-38,-4,4],[-48,-16,3],[-51,-30,4],[-60,-3,2],
    [0,51,8],[2,49,8],[-4,40,5],[2,41,4],[-9,39,3],[-8,41,3],[12,42,4],[9,45,5],[7,51,7],[13,52,5],[5,52,5],[21,52,4],[19,47,3],[26,44,3],[24,38,3],[30,50,4],[37,56,7],[30,60,3],[18,59,3],[11,60,2],[-6,53,2],[29,41,7],[33,40,3],
    [31,30,8],[3,37,3],[-7,33,4],[10,37,2],[3,6.7,8],[7,9,4],[0,6,4],[-4,5.5,3],[-17,15,3],[37,-1,5],[39,9,4],[33,0,3],[39,-7,3],[28,-26,6],[18,-33.5,3],[31,-29.5,3],[15,-4,5],[13,-9,3],[32,15,3],[28,-13,2],[47,-19,2],
    [51,35.5,6],[44,33,4],[47,25,4],[55,25,4],[67,25,6],[73,33,4],[74,31,6],[77,28.6,9],[73,19,9],[78,17.5,6],[77.5,13,6],[80,13,5],[88,22.7,7],[90,24,8],[80,7.5,2],[85,27,2],
    [116,40,8],[121,31,9],[113,23,9],[114,30,5],[104,30.5,6],[106,29.5,6],[109,34,4],[117,36,5],[123,42,4],[127,37.5,7],[140,36,9],[135.5,34.7,6],[131,33.5,3],[121,25,4],[106,21,4],[106.5,11,5],[100.5,14,5],[101.7,3.2,4],[107,-6.4,8],[112.7,-7.3,4],[121,14.6,7],[123,10,2],[69,41,3],[77,43,2],[151,-33.7,4],[145,-37.7,4],[153,-27.5,2],[116,-32,2],[174.7,-37,2]];

  function hexagonos(vezes) {
    const f = (1 + Math.sqrt(5)) / 2;
    const V = [[-1,f,0],[1,f,0],[-1,-f,0],[1,-f,0],[0,-1,f],[0,1,f],[0,-1,-f],[0,1,-f],[f,0,-1],[f,0,1],[-f,0,-1],[-f,0,1]].map(unir);
    let F = [[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
    while (vezes--) {
      const meio = new Map(), N = [];
      const m = (a, b) => {
        const k = a < b ? a + '_' + b : b + '_' + a;
        if (!meio.has(k)) { V.push(unir(soma(V[a], V[b]))); meio.set(k, V.length - 1); }
        return meio.get(k);
      };
      for (const [a, b, c] of F) { const x = m(a, b), y = m(b, c), z = m(c, a); N.push([a, x, z], [b, y, x], [c, z, y], [x, y, z]); }
      F = N;
    }
    const lado = new Map(), saida = [];
    for (const [a, b, c] of F) {
      const centro = unir(soma(soma(V[a], V[b]), V[c]));
      for (const [i, j] of [[a, b], [b, c], [c, a]]) {
        const k = i < j ? i + '_' + j : j + '_' + i;
        if (lado.has(k)) saida.push([lado.get(k), centro]); else lado.set(k, centro);
      }
    }
    return saida;
  }
  const malhaDomo = (() => {
    const PASSO = 27.4, saida = [], curva = (x, y) => { const r = Math.hypot(x, y), a = r / 97 * 1.45; return r ? [Math.sin(a) * x / r, Math.sin(a) * y / r, Math.cos(a)] : [0, 0, 1]; };
    const hex = (x, y, r, giro) => { for (let i = 0; i < 6; i++) { const q = k => curva(x + r * Math.cos((60 * k + giro) * RAD), y + r * Math.sin((60 * k + giro) * RAD)); saida.push([q(i), q(i + 1)]); } };
    hex(0, 0, 37, 0);
    for (let q = -3; q <= 3; q++) for (let s = -3; s <= 3; s++) { const anel = Math.max(Math.abs(q), Math.abs(s), Math.abs(q + s)); if (anel === 2 || anel === 3) hex(PASSO * (q + s / 2), PASSO * s * Math.sqrt(3) / 2, 13.6, 30); }
    return saida;
  })();
  const malhaPlaneta = hexagonos(3);

  const fraca = matchMedia('(max-width: 700px)').matches;
  const N = fraca ? 26000 : 56000;
  const pesoTotal = CIDADES.reduce((s, c) => s + c[2], 0);
  const luzes = new Float32Array(N * 13), espalha = (v, q) => [v[0] + sino() * q, v[1] + sino() * q, v[2] + sino() * q];
  const casas = [];
  for (let i = 0; i < N; i++) {
    let lon, lat, tenta = 0;
    if (sorte() < .72) {
      do {
        let r = sorte() * pesoTotal, c = 0;
        while ((r -= CIDADES[c][2]) > 0) c++;
        const larg = sorte() < .55 ? 1.1 : 3.6;
        lat = CIDADES[c][1] + sino() * larg; lon = CIDADES[c][0] + sino() * larg / Math.cos(lat * RAD);
      } while (!emTerra(lon, lat) && ++tenta < 12);
    } else {
      do { lon = sorte() * 360 - 180; lat = Math.asin(sorte() * 1.7 - .8) / RAD; } while ((!emTerra(lon, lat) || lat > 66) && ++tenta < 60);
    }
    const casa = lugar(lon, lat); casas.push(casa);
    const [a, b] = malhaDomo[i % malhaDomo.length], [c, d] = malhaPlaneta[i % malhaPlaneta.length];
    luzes.set([...casa, sorte(), sorte(), sorte(), sorte(), ...espalha(unir(mistura(a, b, sorte())), .011), ...espalha(unir(mistura(c, d, sorte())), .0035)], i * 13);
  }
  const chao = [];
  for (let lat = -56; lat <= 80; lat += .95) for (let lon = -180; lon < 180; lon += .95 / Math.max(.15, Math.cos(lat * RAD))) if (emTerra(lon, lat)) chao.push(...lugar(lon, lat));
  const ceu = [];
  for (let i = 0; i < 1400; i++) { const v = unir([sino(), sino(), sino()]); ceu.push(v[0] * 40, v[1] * 40, v[2] * 40); }
  const fios = [], NF = fraca ? 130 : 260, SEG = 44;
  for (let i = 0; i < NF; i++) {
    const c = casas[Math.floor(sorte() * N)], s = sorte();
    for (let j = 0; j < SEG; j++) fios.push(...c, j / SEG, s, ...c, (j + 1) / SEG, s);
  }
  const explode = [], CANTOS = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
  [...CIDADES, ...CIDADES].map(c => [c, sorte()]).sort((a, b) => a[1] - b[1]).forEach(([[lon, lat]], i, todas) => { const fase = sorte(), c = lugar(lon + sino() * 3, lat + sino() * 3); for (const canto of CANTOS) explode.push(...c, ...canto, fase, i / todas.length); });
  const cordas = [], NC = fraca ? 260 : 460, TRE = 26;
  for (let i = 0; i < NC; i++) { const c = casas[Math.floor(sorte() * N)], s = sorte(); for (let j = 0; j < TRE; j++) cordas.push(...c, j / TRE, s, ...c, (j + 1) / TRE, s); }
  const CAPITAIS = [[-77,38.9],[-75.7,45.4],[-21.9,64.1],[-9.1,38.7],[-3.7,40.4],[-.1,51.5],[2.4,48.9],[4.4,50.9],[4.9,52.4],[6.1,49.6],[10.8,59.9],[12.5,41.9],[12.6,55.7],[13.4,52.5],[14.4,50.1],[14.5,46.1],[16,45.8],[17.1,48.2],[18.1,59.3],[19.1,47.5],[19.3,42.4],[19.8,41.3],[21,52.2],[21.4,42],[23.3,42.7],[23.7,38],[24.1,57],[24.8,59.4],[24.9,60.2],[25.3,54.7],[26.1,44.4],[32.9,39.9]].map(c => lugar(...c));
  const arcos = [], pares = new Set(); CAPITAIS.forEach((_, i) => [i % 4 ? 2 + (i * 5 + 3) % 30 : i % 8 / 4, 2 + (i * 7) % 30, i ? i - 1 : 2].forEach(j => { if (i !== j) pares.add([i, j].sort((a, b) => a - b).join()); }));
  for (const par of pares) { const [a, b] = par.split(',').map(i => CAPITAIS[i]), s = sorte(); for (let j = 0; j < TRE; j++) arcos.push(...a, ...b, j / TRE, s, ...a, ...b, (j + 1) / TRE, s); }
  const esfera = [];
  for (let i = 0; i < 90; i++) for (let j = 0; j < 45; j++) {
    const q = (x, y) => lugar(x * 4 - 180, y * 4 - 90), A = q(i, j), B = q(i + 1, j), C = q(i + 1, j + 1), D = q(i, j + 1);
    esfera.push(...A, ...B, ...C, ...A, ...C, ...D);
  }

  const COMUM = `#version 300 es
  precision highp float;
  uniform mat4 VP; uniform vec2 desvio; uniform mat3 base; uniform vec3 alvo, sol, olho;
  uniform float branco, t, junta, planeta, geral, vacina, px, dia, fio, domoForte, planetaForte;
  uniform vec4 apagao[5];
  const float PI = 3.14159265;
  float quadrado(float x){ return x * x; }
  vec4 projeta(vec3 p){ vec4 q = VP * vec4(p, 1.); q.xy += desvio * q.w; return q; }
  float angulo(vec3 a, vec3 b){ return acos(clamp(dot(a, b), -1., 1.)); }
  vec3 arco(vec3 a, vec3 b, float k){ float g = angulo(a, b), s = sin(g); return s < .002 ? normalize(mix(a, b, k)) : (sin((1. - k) * g) * a + sin(k * g) * b) / s; }
  `;
  const LUZ = COMUM + `
  layout(location=0) in vec3 casa; layout(location=1) in vec4 s; layout(location=2) in vec3 domo; layout(location=3) in vec3 malha;
  uniform float cauda;
  out vec4 cor;
  void main(){
    float ang = angulo(casa, alvo);
    float vai = step(s.x, .42);
    float k = clamp((junta - ang / PI * .45 - s.y * .2) / .35 - cauda, 0., 1.) * vai;
    k = k * k * (3. - 2. * k);
    vec3 p = arco(casa, alvo, k) * (1.004 + sin(PI * k) * (.05 + ang * .13));
    p = mix(p, alvo * 1.0 + base * domo * .17, smoothstep(.74, 1., k));
    float kp = clamp((planeta - s.y * .45) / .55, 0., 1.) * step(.38, s.w);
    kp = kp * kp * (3. - 2. * kp);
    p = mix(p, normalize(mix(normalize(p), malha, kp)) * mix(length(p), 1.16, kp), kp);

    float brilho = .3 + 2.6 * s.z * s.z * s.z * s.z * s.z;
    brilho *= .82 + .18 * sin(t * (1. + s.w * 2.) + s.y * 40.);
    float queda = 1., corte = 0.;
    for (int i = 0; i < 5; i++) {
      float d = angulo(casa, apagao[i].xyz), r = apagao[i].w;
      if (r > .001) {
        float beira = r * (.82 + .18 * s.y);
        queda *= mix(.015, 1., smoothstep(beira - .012, beira + .012, d));
        corte += exp(-quadrado((d - r) / .022)) * smoothstep(.0, .05, r);
      }
    }
    float onda = smoothstep(vacina, vacina - .5, ang), crista = exp(-quadrado((ang - vacina) / .1)) * step(.01, vacina);
    float claro = max(0., dot(casa, sol)) * dia;
    float voo = max(smoothstep(0., .08, k), kp);
    vec3 ambar = mix(vec3(1., .76, .42), vec3(1., .89, .68), s.z);
    vec3 c = ambar * brilho * geral * queda * (1. - .85 * claro) * (1. + .9 * onda);
    vec3 firme = mix(ambar, vec3(1., .97, .92), branco * smoothstep(.9, 1., k)); c = mix(c, firme * (.3 + 1.5 * s.z * s.z) * mix(1.15, domoForte * .42, smoothstep(.88, 1., k)) * mix(1., 1.25, kp), voo);
    c += vec3(1., .13, .09) * corte * brilho * (1. - voo) * 1.6 + vec3(1., .93, .8) * crista * brilho * 2.4 * (1. - voo * .88);
    vec4 q = projeta(p);
    float tam = (1.7 + 2.9 * s.z * s.z * s.z) * (1. - .22 * smoothstep(.9, 1., k) + crista * (1. - voo * .8));
    gl_PointSize = clamp(tam * px / q.w * 2.1, 1.6, 34.);
    cor = vec4(c, cauda > 0. ? (1. - smoothstep(.93, 1., k)) * step(.001, k) * .3 : 1.);
    gl_Position = q;
  }`;
  const LUZ_F = `#version 300 es
  precision highp float; in vec4 cor; out vec4 saida; uniform float risco;
  void main(){
    float a = 1.;
    if (risco < .5) { float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard; a = exp(-r * r * 7.) * 1.2 * (1. - r * r); }
    saida = vec4(cor.rgb * a * cor.a, 1.);
  }`;
  const RISCO = LUZ.replace('uniform float cauda;', 'const float duracao = .055; uniform float cauda_; ').replace(/cauda > 0\./, 'true').replace(/- cauda,/, '- float(gl_VertexID & 1) * duracao,');
  const SOLIDO = COMUM + `
  layout(location=0) in vec3 p; uniform float raio; out vec3 n; out vec3 m;
  void main(){ n = p; m = p * raio; gl_Position = projeta(m); }`;
  const SOLIDO_F = `#version 300 es
  precision highp float; in vec3 n; in vec3 m; out vec4 saida; uniform vec3 olho, sol, alvo; uniform float ar, dia, geral, acende;
  void main(){
    vec3 N = normalize(n), O = normalize(olho - m);
    float f = max(0., 1. - abs(dot(N, O)));
    if (ar > .5) { saida = vec4(vec3(.12, .3, .85) * pow(max(0., 1. - f), 3.2) * 3.4 * mix(.35, 1., min(1.2, geral)), 1.); return; }
    float s = max(0., dot(N, sol)) * dia;
    vec3 c = vec3(.007, .015, .034) + vec3(.07, .17, .42) * pow(f, 3.6) * mix(.45, 1., min(1., geral)) + vec3(.03, .075, .16) * s;
    c += vec3(.5, .29, .1) * exp(-distance(N, alvo) * distance(N, alvo) / .0289) * acende * .8;
    saida = vec4(c, 1.);
  }`;
  const PONTO = COMUM + `
  layout(location=0) in vec3 p; uniform float raio, tamanho; uniform vec3 tinta; out vec4 cor;
  void main(){
    vec4 q = projeta(p * raio); float claro = max(0., dot(normalize(p), sol)) * dia;
    cor = vec4(tinta * (raio < 2. ? 1. + claro * 1.6 : .4 + .6 * fract(p.x * 91.7)), 1.);
    gl_PointSize = raio < 2. ? clamp(tamanho * px / q.w * 2., 1.2, 9.) : tamanho * (1. + fract(p.y * 77.)); gl_Position = q;
  }`;
  const FIO = COMUM + `
  layout(location=0) in vec3 a; layout(location=1) in float u; layout(location=2) in float s; out vec4 cor;
  void main(){
    float g = angulo(a, alvo); vec3 p = arco(a, alvo, u) * (1.004 + sin(PI * u) * (.03 + g * .1));
    float passa = fract(u - t * .16 + s), forca = .1 + pow(passa, 14.) * 1.1;
    cor = vec4(vec3(1., .79, .45) * forca * step(u, fio * 1.05) * min(1., fio * 3.) * .8, 1.); gl_Position = projeta(p);
  }`;
  const MALHA = COMUM + `
  layout(location=0) in vec3 p; uniform float global; out vec4 cor;
  void main(){
    vec3 m = global > .5 ? p * 1.16 : alvo + base * p * .17;
    float pulso = .55 + .45 * sin(t * 1.3 + p.x * 5. + p.y * 4.);
    float f = global > .5 ? planetaForte * (.35 + .65 * pow(max(0., 1. - abs(dot(p, normalize(olho - m)))), 1.5)) : domoForte * smoothstep(.93, 1., junta);
    cor = vec4(mix(vec3(1., .78, .44), vec3(1., .96, .9), branco) * f * (.16 + .34 * pulso), 1.); gl_Position = projeta(m);
  }`;
  // Attacks: in each city, a short flash and a wave. They are small and each in its own time, so the screen never flashes all at once
  const EXPLOSAO = COMUM + `
  layout(location=0) in vec3 c; layout(location=1) in vec4 s; uniform float ataque; out vec2 q; out float idade, forca;
  void main(){
    idade = fract(t / (3. + 1.8 * fract(s.z * 7.3)) + s.z) / .66; forca = smoothstep(s.w, s.w + .08, ataque * 1.08); q = s.xy;
    vec3 l = normalize(cross(vec3(0., 1., 0.), c)), n = cross(c, l);
    gl_Position = forca > 0. && idade < 1. ? projeta(c * 1.004 + (l * s.x + n * s.y) * (.06 + .13 * quadrado(fract(s.z * 13.7)))) : vec4(2., 2., 2., 1.);
  }`;
  const EXPLOSAO_F = `#version 300 es
  precision highp float; in vec2 q; in float idade, forca; out vec4 saida;
  void main(){
    float r = length(q); if (r > 1.) discard; float some = 1. - idade, onda = r - (1. - some * some * some) * .84;
    float anel = exp(-onda * onda * 240.) * some * some, miolo = exp(-r * r * 46.) * some * some * some * some * smoothstep(0., .08, idade), brasa = exp(-r * r * 7.) * some * some;
    saida = vec4((vec3(1., .2, .09) * (anel * 1.5 + brasa * .42) + vec3(1., .7, .4) * miolo * 4.5) * forca * (1. - r * r), 1.);
  }`;
  const REDE = COMUM + `
  layout(location=0) in vec3 p; uniform float obscuro; out vec4 cor;
  void main(){
    vec3 n = normalize(p); float f = dot(n, normalize(olho)), lim = mix(.34, 1.04, obscuro), presa = 0.;
    for (int i = 0; i < 4; i++) presa = max(presa, smoothstep(apagao[i].w, apagao[i].w - .05, angulo(n, apagao[i].xyz)) * step(.02, apagao[i].w));
    float passo = quadrado(quadrado(.5 + .5 * sin(f * 30. + t * 3.6)));
    float forca = min(1., obscuro * 5.) * (smoothstep(lim, lim - .03, f) * (.13 + .5 * passo) + exp(-quadrado((f - lim) / .035)) * 1.1) + presa * (.16 + .3 * passo) * min(1., geral * 4.);
    cor = vec4(vec3(1., .13, .07) * forca, 1.); gl_Position = projeta(n * 1.007);
  }`;
  const CORDA = COMUM + `
  layout(location=0) in vec3 a; layout(location=1) in float u; layout(location=2) in float s; uniform vec3 pontas[6]; uniform float cordas, poucos, giro; out vec4 cor;
  void main(){
    float l = atan(a.x, a.z) - giro; l = atan(sin(l), cos(l)); vec3 de = pontas[int(clamp(floor(l * 2.4 + 3. + (s - .5) * 2.2), 0., 5.))];
    vec3 meio = a * (1.12 + .3 * distance(de, a)), p = mix(mix(de, meio, u), mix(meio, a * 1.004, u), u); float passa = fract(t * .42 - u * .8 + s);
    cor = vec4(vec3(.5, .7, 1.) * (.075 + quadrado(quadrado(passa)) * passa * .5 + smoothstep(.93, 1., u) * .5) * min(1.35, poucos) * step(u, cordas * 1.04) * min(1., cordas * 3.) * step(abs(l), 1.5), 1.); gl_Position = projeta(p);
  }`;
  const ARCO = COMUM + `
  layout(location=0) in vec3 a; layout(location=1) in vec3 b; layout(location=2) in vec2 c; uniform float alianca, aviso; uniform vec3 ferido; out vec4 cor;
  void main(){
    float g = angulo(a, b), u = c.x; vec3 p = arco(a, b, u) * (1.006 + sin(PI * u) * (.012 + g * .13)); float passa = fract(u - t * .3 + c.y), d = angulo(p, ferido), chegou = smoothstep(d, d + .12, aviso * 1.5) * step(.001, aviso);
    cor = vec4(mix(vec3(.62, .8, 1.) * (.13 + quadrado(quadrado(passa)) * .45), vec3(1., .86, .58) * (.62 + .5 * quadrado(quadrado(passa))), chegou) * smoothstep(0., .4, alianca * 1.4 - c.y * .4 - u * .6), 1.); gl_Position = projeta(p);
  }`;
  const VIDRO = `#version 300 es
  precision highp float; uniform vec4 seis[6]; uniform vec2 tela; out vec2 q; flat out float r; flat out int qual;
  void main(){ qual = gl_VertexID / 6; int k = gl_VertexID % 6; vec4 l = seis[qual]; r = l.z; q = vec2(k == 1 || k == 2 || k == 4 ? 1. : -1., k == 2 || k == 4 || k == 5 ? 1. : -1.) * r * 1.6; gl_Position = vec4(((l.xy + q) / tela * 2. - 1.) * vec2(1., -1.), 0., 1.); }`;
  const VIDRO_F = `#version 300 es
  precision highp float; in vec2 q; flat in float r; flat in int qual; out vec4 saida; uniform float poucos, t;
  float hex(vec2 p, float r){ p = abs(p); return max(dot(p, vec2(.5, .8660254)), p.x) - r; }
  void main(){
    float i = float(qual), ap = r * .8660254, d = hex(q, ap - r * .05) - r * .05, dentro = smoothstep(.8, -.8, d), alto = clamp(.5 - q.y / (2. * r), 0., 1.), lado = clamp(.5 - q.x / (2. * r), 0., 1.), luz = min(1., poucos), mando = max(0., poucos - 1.);
    vec3 v = mix(vec3(.004, .009, .024), vec3(.03, .075, .19), alto * alto), frio = vec3(.42, .62, 1.);
    vec2 cela = vec2(r * .11, r * .062), g = floor(q / cela), u = fract(q / cela) - .5; float s = fract(sin(dot(g + i * 17., vec2(12.9898, 78.233))) * 43758.5453);
    v += step(.42, s) * step(.2, fract((g.x + .5) / 5.)) * step(.15, fract((g.y + .5) / 7.)) * smoothstep(.4, .22, abs(u.x)) * smoothstep(.34, .1, abs(u.y)) * smoothstep(-r * .05, -r * .28, d) * (.14 + .86 * alto) * (.6 + .4 * sin(t * (.4 + s * 2.2) + s * 90.)) * (s > .95 ? 1.6 : .5 * s) * vec3(.4, .62, 1.) * (1. + 2.4 * mando);
    float borda = exp(-abs(d + 1.) / max(1.2, r * .022)), halo = exp(-abs(d) / (r * .13)) * .32;
    vec3 c = v * dentro + frio * (borda * (.4 + .95 * alto * (.45 + .55 * lado)) + halo * (d > 0. ? .7 : .4)) * (1. + 1.6 * mando);
    saida = vec4(c, max(dentro, min(1., borda))) * luz * smoothstep(1.6, 1.3, length(q) / r);
  }`;
  const CENTRO = COMUM + `
  uniform vec3 onde, tinta; uniform float tamanho; out vec4 cor;
  void main(){ vec4 q = projeta(onde); cor = vec4(tinta, 1.); gl_PointSize = clamp(tamanho * px / q.w, 1., 420.); gl_Position = q; }`;

  function programa(v, f) {
    const p = gl.createProgram();
    for (const [tipo, fonte] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      const s = gl.createShader(tipo); gl.shaderSource(s, fonte); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const nome = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[nome] = gl.getUniformLocation(p, nome); }
    return { p, u };
  }
  const P = { luz: programa(LUZ, LUZ_F), risco: programa(RISCO, LUZ_F), solido: programa(SOLIDO, SOLIDO_F), ponto: programa(PONTO, LUZ_F), fio: programa(FIO, LUZ_F), malha: programa(MALHA, LUZ_F), centro: programa(CENTRO, LUZ_F), explosao: programa(EXPLOSAO, EXPLOSAO_F), rede: programa(REDE, LUZ_F), corda: programa(CORDA, LUZ_F), arco: programa(ARCO, LUZ_F), vidro: programa(VIDRO, VIDRO_F) };

  function arranjo(dados, partes, total) {
    const v = gl.createVertexArray(); gl.bindVertexArray(v);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, dados instanceof Float32Array ? dados : new Float32Array(dados), gl.STATIC_DRAW);
    let d = 0; partes.forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, total * 4, d * 4); d += n; });
    return { v, n: dados.length / total };
  }
  const dobro = [];
  for (let i = 0; i < N; i++) if (luzes[i * 13 + 3] <= .42 && i % 3 === 0) { const l = luzes.subarray(i * 13, i * 13 + 13); dobro.push(...l, ...l); }
  const G = {
    luz: arranjo(luzes, [3, 4, 3, 3], 13), risco: arranjo(dobro, [3, 4, 3, 3], 13), chao: arranjo(chao, [3], 3), ceu: arranjo(ceu, [3], 3),
    fio: arranjo(fios, [3, 1, 1], 5), esfera: arranjo(esfera, [3], 3), domo: arranjo(malhaDomo.flat(2), [3], 3), planeta: arranjo(malhaPlaneta.flat(2), [3], 3),
    explosao: arranjo(explode, [3, 4], 7), corda: arranjo(cordas, [3, 1, 1], 5), arco: arranjo(arcos, [3, 3, 2], 8), capitais: arranjo(CAPITAIS.flat(), [3], 3)
  };
  const vazio = gl.createVertexArray();

  const E = {
    lon: -30, lat: 14, dist: 3.1, foco: 0, x: 0, y: -.52, geral: 0, junta: 0, planeta: 0, vacina: 0, fio: 0, domo: 1, malha: 0,
    apagao: [0, 0, 0, 0, 0], onde: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]], centro: 0, branco: 0, dia: 0, hora: 0, sua: 0, suaViagem: 0, sombra: 0,
    ataque: 0, obscuro: 0, poucos: 0, seis: [], cordas: 0, giro: 0, alianca: 0, ferida: 0, aviso: 0
  };
  let L = 1, A = 1, D = 1;
  function medir() {
    D = Math.min(devicePixelRatio || 1, fraca ? 1.75 : 1.6); L = tela.clientWidth; A = tela.clientHeight;
    tela.width = Math.max(2, Math.round(L * D)); tela.height = Math.max(2, Math.round(A * D)); telas();
  }
  function matrizes(olho, mira, cima) {
    const z = unir(soma(olho, mira, -1)), x = unir(cruz(cima, z)), y = cruz(z, x);
    const f = 1 / Math.tan((L < A ? 52 : 38) * RAD / 2), a = L / A, n = .02, g = 90;
    const V = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -ponto(x, olho), -ponto(y, olho), -ponto(z, olho), 1];
    const Q = [f / a, 0, 0, 0, 0, f, 0, 0, 0, 0, (g + n) / (n - g), -1, 0, 0, 2 * g * n / (n - g), 0], M = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let l = 0; l < 4; l++) for (let k = 0; k < 4; k++) M[c * 4 + l] += Q[k * 4 + l] * V[c * 4 + k];
    M.daTela = (px, py, longe) => soma(soma(soma(olho, z, -longe), x, (px / L * 2 - 1 - E.x) * longe * a / f), y, (1 - py / A * 2 - E.y) * longe / f);
    return M;
  }

  const ALTURA_CEU = .7, texCeu = gl.createTexture(); let temCeu = false; gl.bindTexture(gl.TEXTURE_2D, texCeu);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  function ceuNovo(imagem) { temCeu = !!imagem; if (imagem) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texCeu); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imagem); } }

  const alta = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
  const TELA = `#version 300 es
  out vec2 uv; void main(){ uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(uv * 2. - 1., 0., 1.); }`;
  const desce = programa(TELA, `#version 300 es
  precision highp float; in vec2 uv; out vec4 o; uniform sampler2D img; uniform vec2 q;
  // A point with an invalid result turns dark by itself, instead of the glow spreading the stain.
  bool ruim(float v){ return (floatBitsToUint(v) & 0x7f800000u) == 0x7f800000u; } // some graphics cards ignore isnan()
  vec4 limpa(vec2 u){ vec4 c = texture(img, u); return ruim(c.r) || ruim(c.g) || ruim(c.b) ? vec4(0.) : c; }
  void main(){ o = (limpa(uv) * 4. + limpa(uv + q) + limpa(uv - q) + limpa(uv + vec2(q.x, -q.y)) + limpa(uv - vec2(q.x, -q.y))) / 8.; }`);
  const sobe = programa(TELA, `#version 300 es
  precision highp float; in vec2 uv; out vec4 o; uniform sampler2D img; uniform vec2 q; uniform float forca;
  void main(){ vec4 c = texture(img, uv + vec2(-q.x * 2., 0.)) + texture(img, uv + vec2(q.x * 2., 0.)) + texture(img, uv + vec2(0., q.y * 2.)) + texture(img, uv - vec2(0., q.y * 2.));
    c += 2. * (texture(img, uv + q) + texture(img, uv - q) + texture(img, uv + vec2(q.x, -q.y)) + texture(img, uv - vec2(q.x, -q.y))); o = vec4(c.rgb / 12. * forca, 1.); }`);
  const junta2 = programa(TELA, `#version 300 es
  precision highp float; in vec2 uv; out vec4 o; uniform sampler2D img, luz, ceu; uniform float t, sombra, altura;
  bool ruim(float v){ return (floatBitsToUint(v) & 0x7f800000u) == 0x7f800000u; }
  void main(){ vec4 x = texture(img, uv); vec3 c = x.rgb; if (ruim(c.r) || ruim(c.g) || ruim(c.b)) c = vec3(0.); c += texture(luz, uv).rgb * .55;
    // The shadow lives in the sky, and reaches the night of the Earth more faintly: x.a is 1 where there is planet
    float y = (1. - uv.y) / altura; if (sombra > .001 && y < 1.) c += vec3(.3, .46, .95) * texture(ceu, vec2(uv.x, y)).r * sombra * (1. - .55 * clamp(x.a, 0., 1.)) * (1. - smoothstep(.72, 1., y)); vec2 d = uv - .5; c *= 1. - dot(d, d) * .55;
    c = 1. - exp(-c * 1.45); c += (fract(sin(dot(uv * 913.7 + fract(t), vec2(12.9898, 78.233))) * 43758.5453) - .5) / 170.; o = vec4(c, 1.); }`);
  let cenaMS, cena, niveis = [];
  function telaNova(l, a) {
    const tex = gl.createTexture(), fb = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, alta ? gl.RGBA16F : gl.RGBA8, l, a, 0, gl.RGBA, alta ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); return { tex, fb, l, a };
  }
  function telas() {
    const l = tela.width, a = tela.height;
    for (const n of [cena, ...niveis]) if (n) { gl.deleteTexture(n.tex); gl.deleteFramebuffer(n.fb); }
    if (cenaMS) { gl.deleteFramebuffer(cenaMS.fb); cenaMS.r.forEach(r => gl.deleteRenderbuffer(r)); }
    cena = telaNova(l, a); niveis = []; for (let i = 1; i <= 6; i++) niveis.push(telaNova(Math.max(2, l >> i), Math.max(2, a >> i)));
    const amostras = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)), r = [gl.createRenderbuffer(), gl.createRenderbuffer()], fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.bindRenderbuffer(gl.RENDERBUFFER, r[0]); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, amostras, alta ? gl.RGBA16F : gl.RGBA8, l, a); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, r[0]);
    gl.bindRenderbuffer(gl.RENDERBUFFER, r[1]); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, amostras, gl.DEPTH_COMPONENT24, l, a); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r[1]);
    cenaMS = { fb, r };
  }
  function clarao(t) {
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, cenaMS.fb); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, cena.fb);
    gl.blitFramebuffer(0, 0, cena.l, cena.a, 0, 0, cena.l, cena.a, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(vazio); gl.activeTexture(gl.TEXTURE0);
    const passa = (prog, de, para, forca = 1) => { gl.bindFramebuffer(gl.FRAMEBUFFER, para.fb); gl.viewport(0, 0, para.l, para.a); gl.useProgram(prog.p); gl.bindTexture(gl.TEXTURE_2D, de.tex); gl.uniform1i(prog.u.img, 0); gl.uniform2f(prog.u.q, .5 / de.l, .5 / de.a); if (prog.u.forca) gl.uniform1f(prog.u.forca, forca); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    niveis.forEach((n, i) => passa(desce, i ? niveis[i - 1] : cena, n));
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = niveis.length - 1; i > 0; i--) passa(sobe, niveis[i], niveis[i - 1], .85); gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, tela.width, tela.height); gl.useProgram(junta2.p);
    gl.bindTexture(gl.TEXTURE_2D, cena.tex); gl.uniform1i(junta2.u.img, 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, niveis[0].tex); gl.uniform1i(junta2.u.luz, 1); gl.uniform1f(junta2.u.t, t % 10);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, texCeu); gl.uniform1i(junta2.u.ceu, 2); gl.uniform1f(junta2.u.sombra, temCeu ? E.sombra : 0); gl.uniform1f(junta2.u.altura, ALTURA_CEU); gl.activeTexture(gl.TEXTURE0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function pintar(t) {
    const alvo = lugar(...E.onde[4]);
    const leste = unir(cruz([0, 1, 0], alvo)), norte = cruz(alvo, leste);
    const longe = soma([0, 0, 0], lugar(E.lon, E.lat), E.dist);
    const estreito = L < A;
    let perto = unir(soma(soma(alvo, norte, -.62), leste, .16)); perto = soma([0, 0, 0], perto, estreito ? 1.72 : 1.5);
    const f = E.foco, dir = unir(mistura(unir(longe), unir(perto), f)), raio = E.dist + (Math.hypot(...perto) - E.dist) * f;
    const olho = soma([0, 0, 0], dir, raio), mira = mistura([0, 0, 0], soma([0, 0, 0], alvo, 1.05), f);
    const cima = unir(mistura([0, 1, 0], unir(soma(alvo, norte, .5)), f)), VP = matrizes(olho, mira, cima);
    const sol = unir([Math.sin(E.hora), .25, Math.cos(E.hora)]), px = A * D / 900 * (estreito ? .82 : 1.12);
    const ap = new Float32Array(20); E.onde.forEach((o, i) => ap.set([...lugar(...o), E.apagao[i]], i * 4));

    gl.bindFramebuffer(gl.FRAMEBUFFER, cenaMS.fb); gl.viewport(0, 0, tela.width, tela.height); gl.clearColor(.006, .009, .02, 0); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const usar = (nome, extra = {}) => {
      const { p, u } = P[nome]; gl.useProgram(p);
      const v = { VP, t, junta: E.junta, planeta: E.planeta, geral: E.geral, vacina: E.vacina, px, dia: E.dia, fio: E.fio, branco: E.branco, domoForte: E.domo, planetaForte: E.malha, risco: 0, desvio: [E.x, E.y], alvo, sol, olho, ...extra };
      for (const n in v) if (u[n]) { const w = v[n]; n === 'VP' ? gl.uniformMatrix4fv(u[n], false, w) : typeof w === 'number' ? gl.uniform1f(u[n], w) : w.length === 2 ? gl.uniform2fv(u[n], w) : w.length === 24 ? gl.uniform4fv(u[n], w) : gl.uniform3fv(u[n], w); }
      if (u.base) gl.uniformMatrix3fv(u.base, false, [...leste, ...norte, ...alvo]);
      if (u.apagao) gl.uniform4fv(u.apagao, ap);
    };
    const traçar = (g, modo) => { gl.bindVertexArray(g.v); gl.drawArrays(modo, 0, g.n); };

    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
    usar('solido', { raio: 1, ar: 0, acende: E.centro * f }); traçar(G.esfera, gl.TRIANGLES);
    gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
    gl.enable(gl.CULL_FACE); gl.cullFace(gl.FRONT); 
    usar('solido', { raio: 1.13, ar: 1 }); traçar(G.esfera, gl.TRIANGLES); gl.disable(gl.CULL_FACE);
    usar('ponto', { raio: 40, tamanho: 1.5 * D, tinta: [.5, .58, .8] }); traçar(G.ceu, gl.POINTS);
    usar('ponto', { raio: 1.001, tamanho: 1.25, tinta: [.045, .1, .23].map(c => c * (.35 + .85 * Math.min(1, E.geral))) }); traçar(G.chao, gl.POINTS);
    usar('luz', { cauda: 0 }); traçar(G.luz, gl.POINTS);
    if (E.junta > .001 && E.junta < .999) { usar('risco', { risco: 1 }); traçar(G.risco, gl.LINES); }
    if (E.fio > .001) { usar('fio', { risco: 1 }); traçar(G.fio, gl.LINES); }
    if (E.junta > .92) { usar('malha', { risco: 1, global: 0 }); traçar(G.domo, gl.LINES); }
    if (E.malha > .001) { usar('malha', { risco: 1, global: 1 }); traçar(G.planeta, gl.LINES); }
    if (E.obscuro > .001 || Math.max(...E.apagao.slice(0, 4)) > .02) { usar('rede', { risco: 1, obscuro: E.obscuro }); traçar(G.planeta, gl.LINES); }
    if (E.ataque > .001) { usar('explosao', { ataque: E.ataque }); traçar(G.explosao, gl.TRIANGLES); }
    if (E.alianca > .001) { const ferido = CAPITAIS[2], forte = Math.min(1, E.alianca * 1.6); usar('arco', { risco: 1, alianca: E.alianca, aviso: E.aviso, ferido }); traçar(G.arco, gl.LINES);
      usar('ponto', { raio: 1.008, tamanho: 5 + 2 * E.aviso, tinta: mistura([.7, .9, 1.25], [1.7, 1.4, .9], E.aviso).map(c => c * forte) }); traçar(G.capitais, gl.POINTS);
      if (E.ferida > .001) { usar('centro', { onde: soma([0, 0, 0], ferido, 1.014), tinta: [3.2, .55, .28].map(c => c * E.ferida * forte), tamanho: 60 + 40 * E.ferida }); gl.bindVertexArray(vazio); gl.drawArrays(gl.POINTS, 0, 1); } }
    if (E.poucos > .001 && E.seis.length === 6) {
      if (E.cordas > .001) { usar('corda', { risco: 1, cordas: E.cordas, poucos: E.poucos, giro: E.giro * RAD, pontas: E.seis.flatMap(([x, y]) => VP.daTela(x, y, raio - .2)) }); traçar(G.corda, gl.LINES); }
      gl.disable(gl.DEPTH_TEST); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindVertexArray(vazio);
      usar('vidro', { seis: E.seis.flatMap(([x, y, r]) => [x * D, y * D, r * D, 0]), tela: [tela.width, tela.height], poucos: E.poucos }); gl.drawArrays(gl.TRIANGLES, 0, 36);
      gl.enable(gl.DEPTH_TEST); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
    }
    gl.bindVertexArray(vazio);
    if (E.centro > .001) {
      if (f > .4) gl.disable(gl.DEPTH_TEST);
      const c = mistura([1, .77, .42], [1, .97, .92], E.branco).map(v => v * E.centro * 2.6 * (.9 + .1 * Math.sin(t * 2.4)));
      usar('centro', { onde: soma([0, 0, 0], alvo, 1.012), tinta: c, tamanho: 60 * (1 + E.branco * .5) }); gl.drawArrays(gl.POINTS, 0, 1); gl.enable(gl.DEPTH_TEST);
    }
    if (E.sua > .001) {
      const casa = lugar(E.lon + 4, 20), de = soma(olho, soma(mira, olho, -1), .12), k = E.suaViagem;
      const onde = soma(mistura(soma(de, [0, 1, 0], estreito ? -.045 : -.09), soma([0, 0, 0], casa, 1.02), k), [0, 1, 0], Math.sin(k * Math.PI) * .22);
      gl.disable(gl.DEPTH_TEST);
      usar('centro', { onde, tinta: [1, .95, .86].map(v => v * E.sua * 2.4), tamanho: 46 - 6 * k }); gl.drawArrays(gl.POINTS, 0, 1);
    }
    clarao(t);
  }
  medir(); addEventListener('resize', medir);
  return { E, pintar, ceu: ceuNovo, altura: ALTURA_CEU, total: N };
})();
