// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Draws the world the Sentinel guards during the Shift.
// The dots show nobody's location.
import { TERRA, CIDADES } from './terra.js';
const RAD = Math.PI / 180, suave = k => 1 - (1 - k) ** 3, limite = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lugar = (lon, lat) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
const unir = a => { const n = Math.hypot(...a) || 1; return a.map(v => v / n); };
const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const entre = (a, b, k) => unir(a.map((v, i) => v + (b[i] - v) * k));
const perto = (v, ang, graus) => { const e = unir(cruz([0, 1, 0], v)), n = cruz(v, e), d = graus * RAD; return v.map((x, i) => x * Math.cos(d) + (e[i] * Math.cos(ang) + n[i] * Math.sin(ang)) * Math.sin(d)); };
const dentro = (lon, lat, p) => { let ok = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if ((b > lat) !== (d > lat) && lon < (c - a) * (lat - b) / (d - b) + a) ok = !ok; } return ok; };
function luzes() {
  let s = 20261223; const r = () => (s = s * 16807 % 2147483647) / 2147483647, sino = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.2832 * r()), l = [];
  const poe = (lon, lat, b) => { if (TERRA.some(p => dentro(lon, lat, p))) l.push([...lugar(lon, lat), b]); };
  for (const [lon, lat, peso] of CIDADES) for (let i = 0; i < peso * 9; i++) poe(lon + sino() * 3.4, lat + sino() * 2.8, .35 + r() * .65);
  for (let i = 0; i < 6000; i++) { const lat = Math.asin(r() * 2 - 1) / RAD; if (lat < 72 && lat > -56) poe(r() * 360 - 180, lat, .1 + r() * .4); }
  return l;
}
const misto = (a, b) => `color-mix(in srgb, ${a} 45%, ${b})`;
const CASAS = { 'caso-4812': [-47, 6], 'caso-4977': [-52, -4], 'caso-4990': [-44, -12], 'caso-3120': [-60, 14] }; // places drawn at random, not real
const CENAS = {
  chegada: (w, h) => ({ x: w / 2, y: h * .52 + Math.max(w * .43, h * .5), r: Math.max(w * .43, h * .5), a: 1 }),
  escolha: (w, h) => ({ x: w / 2, y: h * 1.25, r: Math.max(w * .5, h * .55), a: .55 }),
  trabalho: (w, h) => { const j = document.querySelector('.od-janela')?.getBoundingClientRect(); return j?.width ? { x: j.x + j.width / 2, y: j.y + j.height * .47, r: Math.min(j.width * .46, j.height * .41), a: 1 } : { x: w / 2, y: h / 2, r: h * .3, a: 1 }; },
  longe: (w, h) => ({ x: w / 2, y: h * 1.02 + Math.max(w * .5, h * .5), r: Math.max(w * .5, h * .5), a: .7 }),
  calma: (w, h) => ({ x: w / 2, y: h * .8 + Math.max(w * .5, h * .5), r: Math.max(w * .5, h * .5), a: .75 })
};
export function globo(tela) {
  const c = tela.getContext('2d'), L = luzes(), parado = matchMedia('(prefers-reduced-motion: reduce)'), estilo = getComputedStyle(tela), cor = n => estilo.getPropertyValue(n).trim();
  let W = 0, H = 0, D = 1, cena = 'chegada', cam = null, giro = 40, alvoGiro = null, caso = null, itens = [], casos = [], antes = 0, pedido = 0, vivo = true;
  const TOMBO = 14 * RAD, ct = Math.cos(TOMBO), st = Math.sin(TOMBO);
  const medir = () => { D = Math.min(devicePixelRatio || 1, 1.5); W = tela.clientWidth; H = tela.clientHeight; tela.width = W * D; tela.height = H * D; cam = CENAS[cena](W, H); pinta(); };
  const vira = v => { const g = giro * RAD, x = v[0] * Math.cos(g) + v[2] * Math.sin(g), z = v[2] * Math.cos(g) - v[0] * Math.sin(g); return [x, v[1] * ct - z * st, v[1] * st + z * ct]; };
  const naTela = (v, alto = 1) => { const p = vira(v); return { x: cam.x + p[0] * cam.r * alto, y: cam.y - p[1] * cam.r * alto, z: p[2] }; };
  const brilho = (x, y, r, a, tom) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, tom); g.addColorStop(.25, tom); g.addColorStop(1, 'transparent'); c.globalAlpha = a; c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  const ponto = (x, y, r, a, tom) => { c.globalAlpha = a; c.fillStyle = tom; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  function arco(a, b, k, alto, traco, a1, tom, larg = 1.6) {
    c.globalAlpha = a1; c.strokeStyle = tom; c.lineWidth = larg; c.setLineDash(traco); c.beginPath(); const n = 26, ate = Math.max(1, Math.round(n * k)); let q;
    for (let i = 0; i <= ate; i++) { const t = Math.min(i / n, k), p = naTela(entre(a, b, t), 1 + Math.sin(Math.PI * t) * alto); if (p.z < -.05) { q = null; continue; } if (q) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); q = p; }
    c.stroke(); c.setLineDash([]); return q;
  }
  function pinta(agora = performance.now()) {
    if (!cam || !W) return; const luz = cor('--luz'), azul = cor('--azul-vivo'), texto = cor('--texto'), quente = misto(cor('--texto'), cor('--luz')), noite = cor('--noite'), fundo = cor('--azul'), t = agora / 1000, foco = cena === 'trabalho';
    c.setTransform(D, 0, 0, D, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); const { x, y, r, a } = cam;
    let g = c.createRadialGradient(x, y, r * .94, x, y, r * 1.28); g.addColorStop(0, azul); g.addColorStop(.18, azul); g.addColorStop(1, 'transparent'); c.globalAlpha = .5 * a; c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 1.28, 0, 7); c.fill();
    c.globalAlpha = 1; c.fillStyle = noite; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    g = c.createRadialGradient(x, y, r * .3, x, y, r); g.addColorStop(0, 'transparent'); g.addColorStop(.82, fundo); g.addColorStop(1, fundo); c.globalAlpha = a; c.fillStyle = g; c.fill();
    g = c.createRadialGradient(x, y, r * .8, x, y, r); g.addColorStop(0, 'transparent'); g.addColorStop(1, azul); c.globalAlpha = .62 * a; c.fillStyle = g; c.fill();
    const tam = limite(r / 330, .55, 1.5);
    for (const l of L) { const p = vira(l), px = x + p[0] * r, py = y - p[1] * r; if (p[2] < .02 || py > H || px < 0 || px > W) continue; const forte = l[3] > .62, s = tam * (.8 + l[3] * 1.1); c.fillStyle = forte ? quente : texto; c.globalAlpha = a * (foco ? .55 : 1) * limite(l[3] * (.55 + (1 - p[2]) * .9)); c.fillRect(px, py, s, s); if (forte && !foco) { c.globalAlpha *= .16; c.fillRect(px - s, py - s, s * 3, s * 3); } }
    if (cena === 'chegada' || cena === 'calma' || foco) for (const k of casos) { if (foco && k.id === caso) continue; const p = naTela(CASAS[k.id] ?? [0, 0, 1]); if (p.z < 0) continue; const pulsa = parado.matches ? .8 : .7 + .3 * Math.sin(t * 1.3 + k.numero); brilho(p.x, p.y, (foco ? 9 : 20) * tam, (foco ? .3 : .55) * pulsa, luz); ponto(p.x, p.y, (foco ? 1.8 : 3.2) * tam, 1, luz); }
    if (foco && caso) desenhaCaso(agora, { luz, texto, tam: limite(r / 260, .7, 1.25) });
    c.globalAlpha = 1;
  }
  const idade = (i, agora, dur) => parado.matches ? 1 : limite((agora - i.desde) / dur);
  function desenhaCaso(agora, { luz, texto, tam }) {
    const casa = CASAS[caso], p = naTela(casa), forca = itens.find(i => i.tipo === 'forca'), puxou = itens.find(i => i.tipo === 'puxou'), fim = itens.find(i => i.tipo === 'escudo');
    if (forca) { const k = idade(forca, agora, 1700), some = parado.matches ? .35 : 1 - .65 * limite((agora - forca.desde - 1700) / 900), de = { x: cam.x, y: Math.min(H, cam.y + cam.r * 1.32) }, q = suave(k);
      c.globalAlpha = some; const g = c.createLinearGradient(de.x, de.y, p.x, p.y); g.addColorStop(0, 'transparent'); g.addColorStop(1, luz); c.strokeStyle = g; c.lineWidth = 3 * tam; c.beginPath(); c.moveTo(de.x, de.y); c.lineTo(de.x + (p.x - de.x) * q, de.y + (p.y - de.y) * q); c.stroke();
      if (forca.outro && CASAS[forca.outro]) { const k2 = parado.matches ? 1 : limite((agora - forca.desde - 1300) / 1500), o = CASAS[forca.outro]; if (k2 > 0) { const fimArco = arco(casa, o, suave(k2), .12, [], .5, luz, 1.3); if (k2 >= 1 && fimArco) brilho(fimArco.x, fimArco.y, 18 * tam, .7, luz); } } }
    for (const i of itens) {
      if (i.tipo === 'fato') { const q = arco(casa, i.v, suave(idade(i, agora, 900)), .02, [], .95, luz, 2); if (q) { brilho(q.x, q.y, 12 * tam, .5, luz); ponto(q.x, q.y, 4 * tam, 1, luz); } }
      if (i.tipo === 'duvida') { const q = arco(casa, i.v, suave(idade(i, agora, 900)), .02, [2, 5], .7, texto, 1.4); if (q) { c.globalAlpha = 1; c.strokeStyle = texto; c.lineWidth = 1.8; c.beginPath(); c.arc(q.x, q.y, 5 * tam, 0, 7); c.stroke(); } }
      if (i.tipo === 'gancho') { const q = arco(casa, i.v, suave(idade(i, agora, 1600)), .22, [5, 6], .75, luz, 1.5); if (q) { const onda = parado.matches ? .4 : (agora / 2400 + i.v[0] + 1) % 1; c.globalAlpha = 1 - onda; c.strokeStyle = luz; c.lineWidth = 1.5; c.beginPath(); c.arc(q.x, q.y, (4 + onda * 16) * tam, 0, 7); c.stroke(); ponto(q.x, q.y, 3.4 * tam, 1, luz); if (puxou && i === ultimoGancho()) { const k = idade(puxou, agora, 1500); brilho(q.x, q.y, 34 * tam, 1 - k * .5, luz); if (k > .15) { arco(i.v, casa, suave((k - .15) / .85), .22, [], 1, luz, 3); if (k > .95) brilho(p.x, p.y, 60 * tam, .55, luz); } } } }
    }
    const chegou = forca ? limite((agora - forca.desde - 1200) / 700) : 0, pulsa = parado.matches ? 1 : .88 + .12 * Math.sin(agora / 420);
    brilho(p.x, p.y, (18 + (parado.matches && forca ? 1 : chegou) * 26) * tam * pulsa, .85, luz); ponto(p.x, p.y, 5.5 * tam, 1, texto);
    const k = fim ? suave(idade(fim, agora, 2200)) : 0; c.globalAlpha = .95; c.strokeStyle = luz; c.lineWidth = 2.4 * tam; c.beginPath(); c.arc(p.x, p.y, 17 * tam, -Math.PI / 2 + .55 * (1 - k), Math.PI * 1.5 - .55 * (1 - k)); c.stroke();
  }
  const ultimoGancho = () => itens.filter(i => i.tipo === 'gancho').at(-1);
  function quadro(agora) {
    pedido = 0; if (!vivo || document.hidden) return; const dt = Math.min(60, agora - antes); antes = agora;
    const alvo = CENAS[cena](W, H), k = 1 - Math.exp(-dt / 420); for (const n of ['x', 'y', 'r', 'a']) cam[n] += (alvo[n] - cam[n]) * k;
    if (alvoGiro === null) giro += dt * .0016; else { const d = ((alvoGiro - giro + 540) % 360) - 180; giro += d * k; }
    pinta(agora); pedido = requestAnimationFrame(quadro);
  }
  const anda = () => { if (!vivo) return; if (parado.matches) { cam = CENAS[cena](W, H); if (alvoGiro !== null) giro = alvoGiro; pinta(); } else if (!pedido) { antes = performance.now(); pedido = requestAnimationFrame(quadro); } };
  const poe = i => { itens.push({ desde: performance.now(), ...i }); anda(); };
  for (const [id, [lon, lat]] of Object.entries(CASAS)) CASAS[id].length === 2 && (CASAS[id] = lugar(lon, lat));
  const olho = new ResizeObserver(medir); olho.observe(tela); document.addEventListener('visibilitychange', anda); parado.addEventListener('change', anda); medir(); anda();
  let nf = 0, ng = 0;
  return {
    cena(nome) { cena = nome; if (nome !== 'trabalho') { alvoGiro = null; caso = null; } anda(); },
    casos(lista) { casos = lista; anda(); },
    caso(k) { caso = k.id; itens = []; nf = ng = 0; const [x, , z] = CASAS[k.id] ?? (CASAS[k.id] = lugar(-50, 0)); alvoGiro = -Math.atan2(x, z) / RAD; k.fatos.forEach(() => this.fato(true)); k.hipoteses.filter(h => h.estado === 'aberta').forEach(() => this.duvida(true)); k.ganchos.forEach(() => this.gancho(true)); this.cena('trabalho'); },
    forca(outro) { poe({ tipo: 'forca', outro }); },
    fato(ja) { poe({ tipo: 'fato', v: perto(CASAS[caso], 2.5 + nf++ * 1.05, 13 + nf % 3 * 4), ...(ja && { desde: -1e6 }) }); },
    duvida(ja) { poe({ tipo: 'duvida', v: perto(CASAS[caso], .6 + nf++ * .9, 17), ...(ja && { desde: -1e6 }) }); },
    gancho(ja) { poe({ tipo: 'gancho', v: perto(CASAS[caso], .35 + ng++ * 2.25, 44 + ng % 2 * 10), ...(ja && { desde: -1e6 }) }); },
    puxar() { poe({ tipo: 'puxou' }); }, escudo() { poe({ tipo: 'escudo' }); },
    fim() { vivo = false; olho.disconnect(); cancelAnimationFrame(pedido); }
  };
}
