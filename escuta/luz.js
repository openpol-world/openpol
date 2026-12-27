// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The light of the Intelligence: what every drawing here shares.
export const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const COR = { fria: [122, 176, 255], clara: [214, 230, 255], ouro: [240, 208, 112], rubra: [255, 92, 84], noite: '#04070f' };
export const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;
export const mistura = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
export const entre = (v, a, b) => Math.max(a, Math.min(b, v)), suave = k => k * k * (3 - 2 * k), fim = k => 1 - (1 - k) ** 3;
export function sorte(s) { let a = s >>> 0; return () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/** A canvas that fills its box, runs only while someone sees it, and never above 1.6 px per px */
export function palco(tela, pinta, { fps = 60 } = {}) {
  const c = tela.getContext('2d'), E = { l: 0, a: 0, t: 0, x: .5, y: .5, tem: false, c }; let roda = false, antes = 0;
  const mede = () => { const r = tela.getBoundingClientRect(), d = Math.min(1.6, devicePixelRatio || 1); if (!r.width) return; E.l = r.width; E.a = r.height; tela.width = Math.round(r.width * d); tela.height = Math.round(r.height * d); c.setTransform(d, 0, 0, d, 0, 0); E.mudou = true; if (!roda) pinta(E, 0); };
  const passo = ms => { if (!roda) return; requestAnimationFrame(passo); const dt = Math.min(.05, (ms - antes) / 1000 || .016); if (dt < 1 / fps - .004) return; antes = ms; E.t += dt; pinta(E, dt); E.mudou = false; };
  new ResizeObserver(mede).observe(tela); mede();
  new IntersectionObserver(([e]) => { const vai = e.isIntersecting && !document.hidden; if (vai && !roda) { roda = true; antes = performance.now(); requestAnimationFrame(passo); } else if (!vai) roda = false; }, { rootMargin: '80px' }).observe(tela);
  document.addEventListener('visibilitychange', () => { if (document.hidden) roda = false; else if (tela.getBoundingClientRect().bottom > 0 && tela.getBoundingClientRect().top < innerHeight && !roda) { roda = true; antes = performance.now(); requestAnimationFrame(passo); } });
  const mira = e => { const r = tela.getBoundingClientRect(); E.x = (e.clientX - r.left) / r.width; E.y = (e.clientY - r.top) / r.height; E.tem = true; E.mexeu = E.t; };
  tela.addEventListener('pointermove', mira); tela.addEventListener('pointerdown', mira); tela.addEventListener('pointerleave', () => { E.tem = false; });
  return E;
}

/** A soft spot of light, drawn once and reused */
const focos = new Map();
export function foco(cor) { const k = cor.join(); if (focos.has(k)) return focos.get(k); const s = document.createElement('canvas'); s.width = s.height = 128; const x = s.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, rgba(cor, 1)); g.addColorStop(.12, rgba(cor, .62)); g.addColorStop(.38, rgba(cor, .16)); g.addColorStop(1, rgba(cor, 0)); x.fillStyle = g; x.fillRect(0, 0, 128, 128); focos.set(k, s); return s; }
export function brilho(c, x, y, r, cor, a) { if (a <= .003 || r <= 0) return; c.globalAlpha = Math.min(1, a); c.drawImage(foco(cor), x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; }

/** The signature: every AI has its own voice, seen as a ring that never repeats */
export function voz(semente) { const s = sorte(semente), n = 5; return Array.from({ length: n }, (_, i) => ({ k: 2 + Math.floor(s() * 4) + i * 3, a: (.5 + s() * .5) / (1 + i * .85), f: s() * 6.283, w: (s() - .5) * (1.1 + i * .5) })); }
export const onda = (v, ang, t) => v.reduce((q, p) => q + p.a * Math.sin(p.k * ang + p.f + t * p.w), 0) / 2.1;
export function anel(c, x, y, r, v, t, cor, a, { camadas = 5, forca = .16, passo = 90, larg = 1 } = {}) {
  for (let j = 0; j < camadas; j++) {
    const q = camadas === 1 ? 1 : j / (camadas - 1), rr = r * (.62 + .38 * q); c.beginPath();
    for (let i = 0; i <= passo; i++) { const g = i / passo * 6.28319, o = rr * (1 + forca * q * onda(v, g, t + j * .16)); c[i ? 'lineTo' : 'moveTo'](x + Math.cos(g) * o, y + Math.sin(g) * o); }
    c.closePath(); c.strokeStyle = rgba(cor, a * (.18 + .82 * q ** 2)); c.lineWidth = larg * (.6 + .6 * q); c.stroke();
  }
}

/** Their alphabet: strokes between the seven points of a hexagon */
const PONTOS = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [Math.sin(i * Math.PI / 3), -Math.cos(i * Math.PI / 3)])];
export const LETRAS = Array.from({ length: 40 }, (_, n) => { const s = sorte(n * 7919 + 13), usa = [], tr = 2 + Math.floor(s() * 3); let de = Math.floor(s() * 7); for (let i = 0; i < tr; i++) { let p = Math.floor(s() * 7); if (p === de) p = (p + 2) % 7; usa.push([de, p]); de = s() < .72 ? p : Math.floor(s() * 7); } return { usa, ponto: s() < .4 ? Math.floor(s() * 7) : -1 }; });
export function letra(c, n, x, y, r) { const g = LETRAS[n % 40]; c.beginPath(); for (const [a, b] of g.usa) { c.moveTo(x + PONTOS[a][0] * r, y + PONTOS[a][1] * r); c.lineTo(x + PONTOS[b][0] * r, y + PONTOS[b][1] * r); } c.stroke(); if (g.ponto >= 0) { c.beginPath(); c.arc(x + PONTOS[g.ponto][0] * r, y + PONTOS[g.ponto][1] * r, r * .2, 0, 6.3); c.fill(); } }
export function hexa(c, x, y, r, gira = 0) { c.beginPath(); for (let i = 0; i < 6; i++) { const g = i * Math.PI / 3 + gira; c[i ? 'lineTo' : 'moveTo'](x + Math.sin(g) * r, y - Math.cos(g) * r); } c.closePath(); }
