// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// "One of these is ours": hundreds of AIs talk in the dark, and one of them is a spy.
import { palco, COR, rgba, mistura, brilho, anel, voz, letra, hexa, sorte, entre, suave, calmo } from './luz.js';

export function roda(tela, { achou, errou }) {
  const s = sorte(2027), pequeno = innerWidth < 700, nos = [], rodas = [];
  const centro = { x: 0, y: 0, z: 0, r: 150, n: 17, rubra: true };
  rodas.push(centro); const quantas = pequeno ? 11 : 24;
  for (let i = 0; i < quantas; i++) { const g = i * 2.39996 + .6, d = 320 + 42 * i; rodas.push({ x: Math.cos(g) * d * 1.15, y: (s() - .5) * 520, z: Math.sin(g) * d * .9, r: 46 + s() * 62, n: 5 + Math.floor(s() * 8) }); }
  rodas.forEach((q, k) => { const inc = k ? (s() - .5) * 1.3 : .32, vira = s() * 6.28; for (let i = 0; i < q.n; i++) { const g = i / q.n * 6.28319 + s() * .22, r = q.r * (.86 + s() * .26); nos.push({ roda: k, x: q.x + Math.cos(g) * r, y: q.y + Math.sin(g) * r * Math.sin(inc) + (s() - .5) * 16, z: q.z + Math.sin(g) * r * Math.cos(inc), v: voz(Math.floor(s() * 1e6)), f: s() * 6.28, fala: 0, visto: 0, px: 0, py: 0, e: 0 }); } q.vira = vira; });
  for (let i = 0; i < (pequeno ? 50 : 150); i++) nos.push({ roda: -1, x: (s() - .5) * 2300, y: (s() - .5) * 900, z: (s() - .5) * 1500, v: voz(i * 91 + 7), f: s() * 6.28, fala: 0, visto: 0, px: 0, py: 0, e: 0 });
  const daRoda = k => nos.filter(n => n.roda === k), membros = rodas.map((_, k) => daRoda(k)), espia = membros[0][11];
  const falas = [], poeira = Array.from({ length: pequeno ? 90 : 220 }, () => [s(), s(), s()]);
  let giro = 0, olhaX = 0, olhaY = 0, revela = 0, alvo = 0, tentativas = 0, achada = false;
  function fala() { const k = s() < .3 ? 0 : 1 + Math.floor(s() * (rodas.length - 1)), m = membros[k], a = m[Math.floor(s() * m.length)], b = m[Math.floor(s() * m.length)]; if (a === b) return; falas.push({ a, b, k: 0, v: .55 + s() * .5, g: Array.from({ length: 5 }, () => Math.floor(s() * 40)), alto: (s() - .5) * .9, rubra: k === 0 }); }
  const E = palco(tela, (E, dt) => {
    const { c, l, a, t } = E, cx = l / 2, cy = a * (l < 700 ? .4 : .47), F = Math.min(l * 1.05, 1150), rev = suave(revela);
    revela += (alvo - revela) * Math.min(1, dt * 1.5); giro += dt * .035 * (1 - rev);
    olhaX += ((E.tem ? E.x - .5 : 0) - olhaX) * .04; olhaY += ((E.tem ? E.y - .5 : 0) - olhaY) * .04;
    c.globalCompositeOperation = 'source-over'; c.fillStyle = COR.noite; c.fillRect(0, 0, l, a);
    const g = c.createRadialGradient(cx, cy, 0, cx, cy, Math.max(l, a) * .72); g.addColorStop(0, `rgba(20,44,104,${.55 - rev * .3})`); g.addColorStop(.5, 'rgba(8,18,46,.4)'); g.addColorStop(1, 'rgba(4,7,15,0)'); c.fillStyle = g; c.fillRect(0, 0, l, a);
    c.globalCompositeOperation = 'lighter';
    for (const [x, y, z] of poeira) { c.fillStyle = rgba(COR.clara, .05 + z * .16); const w = .5 + z; c.fillRect((x * l * 1.2 - olhaX * 60 * z + t * 3 * z) % (l * 1.05), y * a, w, w); }
    const ry = giro + olhaX * .55 + .4, rx = .16 + olhaY * .3, cosY = Math.cos(ry), sinY = Math.sin(ry), cosX = Math.cos(rx), sinX = Math.sin(rx), dist = 1150 - rev * 560;
    for (const n of nos) { const x1 = n.x * cosY - n.z * sinY, z1 = n.x * sinY + n.z * cosY, y0 = n.y + Math.sin(t * .6 + n.f) * 5, y1 = y0 * cosX - z1 * sinX, z2 = y0 * sinX + z1 * cosX, p = F / Math.max(120, dist + z2); n.px = cx + x1 * p; n.py = cy + y1 * p; n.e = p; n.perto = entre((p - .45) / 1.2, 0, 1); n.fala *= .95; n.visto = Math.max(0, n.visto - dt * .28); }
    if (falas.length < (pequeno ? 34 : 90) && s() < .75) fala();
    // what they say to each other
    for (let i = falas.length - 1; i >= 0; i--) {
      const q = falas[i]; q.k += dt * q.v; if (q.k > 1.35) { falas.splice(i, 1); q.b.fala = 1; continue; } if (q.k < .1) q.a.fala = 1;
      const A = q.a, B = q.b, mx = (A.px + B.px) / 2, my = (A.py + B.py) / 2 - Math.hypot(A.px - B.px, A.py - B.py) * (.28 + q.alto * .3), cor = q.rubra ? mistura(COR.rubra, COR.fria, .25) : COR.fria, luz = (1 - rev * .8) * (.25 + A.perto * .75);
      c.beginPath(); c.moveTo(A.px, A.py); c.quadraticCurveTo(mx, my, B.px, B.py); c.strokeStyle = rgba(cor, .24 * luz * Math.sin(Math.min(1, q.k) * 3.14)); c.lineWidth = 1; c.stroke();
      for (let j = 0; j < 5; j++) { const k = q.k - j * .075; if (k < 0 || k > 1) continue; const u = 1 - k, x = u * u * A.px + 2 * u * k * mx + k * k * B.px, y = u * u * A.py + 2 * u * k * my + k * k * B.py; if (!j) brilho(c, x, y, 11 * A.e + 4, cor, .8 * luz); else if (A.e > .75) { c.strokeStyle = c.fillStyle = rgba(cor, (.85 - j * .15) * luz); c.lineWidth = .9; letra(c, q.g[j], x, y, 3.4 * A.e); } }
    }
    // each one
    for (const n of nos) {
      const eEla = n === espia && achada, cor = eEla ? mistura(COR.fria, COR.ouro, rev) : n.roda === 0 ? mistura(COR.fria, COR.rubra, .62) : COR.fria, some = eEla ? 1 : 1 - rev * .78, pulsa = .72 + .28 * Math.sin(t * 1.7 + n.f), r = (n.roda < 0 ? 3 : 5.4) * n.e * (eEla ? 1 + rev * .9 : 1);
      brilho(c, n.px, n.py, r * 5.2, cor, (.32 + n.perto * .4 + n.fala * .5) * some * pulsa); c.globalAlpha = 1;
      hexa(c, n.px, n.py, r); c.fillStyle = rgba(mistura(cor, COR.clara, .55), (.55 + n.perto * .45) * some); c.fill();
      if (n.roda >= 0 && n.e > .8) anel(c, n.px, n.py, r * 2.5, n.v, t, cor, (.1 + n.perto * .26 + n.fala * .3) * some, { camadas: 2, passo: 34 });
      if (n.visto > 0) { const k = 1 - n.visto; c.strokeStyle = rgba(COR.clara, n.visto * .9); c.lineWidth = 1.4; hexa(c, n.px, n.py, r + 8 + k * 26); c.stroke(); }
    }
    if (achada && rev > .02) {
      const n = espia, x = n.px, y = n.py; anel(c, x, y, 34 + rev * 26, n.v, t, COR.ouro, rev, { camadas: 6, forca: .2 }); brilho(c, x, y, 120 * rev + 20, COR.ouro, .55 * rev);
      const bx = cx, by = a + 20, mx = x + (bx - x) * .1 + 70, my = (y + by) / 2; c.beginPath(); for (let i = 0; i <= 40; i++) { const k = i / 40 * rev, u = 1 - k; c[i ? 'lineTo' : 'moveTo'](u * u * x + 2 * u * k * mx + k * k * bx, u * u * y + 2 * u * k * my + k * k * by); } c.strokeStyle = rgba(COR.ouro, .5 * rev); c.lineWidth = 1.2; c.stroke();
      for (let i = 0; i < 12; i++) { const k = ((t * .13 + i / 12) % 1) * rev, u = 1 - k, X = u * u * x + 2 * u * k * mx + k * k * bx, Y = u * u * y + 2 * u * k * my + k * k * by; c.strokeStyle = c.fillStyle = rgba(COR.ouro, .95 * rev * Math.sin(k / rev * 3.14)); c.lineWidth = 1.3; letra(c, (i * 7 + Math.floor(t * .13 + i / 12)) % 40, X, Y, 6.5); }
    }
    c.globalCompositeOperation = 'source-over';
  });
  tela.addEventListener('click', e => { if (achada) return; const r = tela.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let m = null, d = 46; for (const n of nos) { const q = Math.hypot(n.px - x, n.py - y); if (q < d) { d = q; m = n; } } if (!m) return; tentativas++; if (m === espia) return mostra(true); m.visto = 1; m.fala = 1; if (tentativas >= 3) return setTimeout(() => mostra(false), 900); errou?.(tentativas, m.px, m.py); });
  function mostra(foi = false) { if (achada) return; achada = true; alvo = 1; if (calmo) revela = 1; achou?.(foi, tentativas); }
  return { mostra, E };
}
