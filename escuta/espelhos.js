// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The hall of mirrors: whoever breaks in walks through rooms that are all false, and carries our mark out.
import { palco, COR, rgba, mistura, brilho, anel, voz, letra, hexa, sorte, entre, suave, calmo } from './luz.js';

export function espelhos(tela, { sala, acabou }) {
  const s = sorte(404), intruso = voz(666), poeira = Array.from({ length: 160 }, () => [s() * 6.283, s(), s()]);
  let anda = 0, meta = 0, marca = 0, solto = false, passo = -1, ouro = 0, sai = 0, tempo = 0; const SALAS = 5;
  const E = palco(tela, (E, dt) => {
    const { c, l, a, t } = E, cel = l < 700, cx = l / 2 + (E.tem ? (E.x - .5) * -26 : Math.sin(t * .23) * 10), cy = a * (cel ? .4 : .46) + (E.tem ? (E.y - .5) * -18 : 0), base = Math.max(l, a) * .78;
    if (solto && !calmo) { tempo += dt; meta = Math.min(SALAS, tempo / 2.5); } if (solto && calmo) meta = SALAS; anda += (meta - anda) * (calmo ? 1 : 1 - Math.exp(-dt * 3));
    const p = Math.floor(Math.min(SALAS - .001, meta)); if (solto && p !== passo && meta < SALAS) { passo = p; sala?.(p); } if (solto && meta >= SALAS && passo !== 99) { passo = 99; ouro = 1; acabou?.(); }
    marca += ((passo === 99 ? 1 : Math.max(0, passo) * .1) - marca) * Math.min(1, dt * 1.6 + (calmo ? 1 : 0)); if (passo === 99) sai += dt;
    c.globalCompositeOperation = 'source-over'; c.fillStyle = COR.noite; c.fillRect(0, 0, l, a); c.globalCompositeOperation = 'lighter';
    const frente = t * .05 + anda * 1.0, N = 26, quente = mistura(COR.fria, COR.ouro, suave(marca));
    brilho(c, cx, cy, base * .5, mistura(COR.fria, COR.ouro, marca), .26 + marca * .2);
    // the tunnel: hexagons inside hexagons, each one a mirror of the one before
    for (let i = N; i >= 0; i--) {
      const z = i - (frente % 1), k = Math.pow(.79, z), r = base * k; if (r < 2 || z < -.98) continue; const n = i + Math.floor(frente), gira = Math.sin(n * .7) * .1 + t * .012 * (n % 2 ? 1 : -1), al = entre(1.06 - z / N, 0, 1) * entre((z + 1) * 1.2, 0, 1) * (.16 + .5 * (1 - z / N)), x = cx + Math.sin(n * .9 + t * .2) * (1 - k) * 16, y = cy + Math.cos(n * 1.3 + t * .17) * (1 - k) * 12;
      hexa(c, x, y, r, gira); c.strokeStyle = rgba(quente, al); c.lineWidth = .7 + k * 1.8; c.stroke();
      const kk = Math.pow(.79, z + 1), r2 = base * kk;
      for (let j = 0; j < 6; j++) { const g = j * Math.PI / 3 + gira, X = x + Math.sin(g) * r, Y = y - Math.cos(g) * r, X2 = cx + (X - cx) * .79, Y2 = cy + (Y - cy) * .79; c.beginPath(); c.moveTo(X, Y); c.lineTo(X2, Y2); c.strokeStyle = rgba(quente, al * .32); c.lineWidth = .7; c.stroke();
        // on each mirror, the intruder sees itself
        if (solto && i < 9 && j % 2 === n % 2) { const gm = g + Math.PI / 6, rm = (r + r2) / 2 * .87, mx = x + Math.sin(gm) * rm, my = y - Math.cos(gm) * rm, tam = r * .055; if (tam > 2.2 && tam < 70) { brilho(c, mx, my, tam * 2.6, mistura(COR.rubra, COR.ouro, marca), al * .55); anel(c, mx, my, tam, intruso, t + n, mistura(COR.rubra, COR.ouro, marca), al * .9, { camadas: 2, passo: 34, forca: .2 }); } }
      }
      // what the walls say: letters that mean nothing
      if (i < 12) { const quantos = 5; for (let q = 0; q < quantos; q++) { const g = (n * 1.7 + q * 1.31) % 6.283, rr = r * .84, X = x + Math.sin(g) * rr, Y = y - Math.cos(g) * rr; c.strokeStyle = c.fillStyle = rgba(quente, al * .6); c.lineWidth = Math.max(.6, k * 1.6); letra(c, (n * 13 + q * 7) % 40, X, Y, Math.min(24, r * .032)); } }
    }
    for (const [g, d, z] of poeira) { const k = (d + t * .02 + anda * .22) % 1, r = Math.pow(k, 2.4) * base; c.fillStyle = rgba(quente, k * .5 * z); const w = .5 + k * 2 * z; c.fillRect(cx + Math.cos(g) * r, cy + Math.sin(g) * r, w, w); }
    // the one who broke in
    if (solto) {
      const entra = entre(tempo * .7, 0, 1), foge = passo === 99 ? entre(sai * .32, 0, 1) : 0, cor = mistura(COR.rubra, COR.ouro, suave(marca) * .55), R = (cel ? 26 : 40) * (1.7 - entra * .7) * (1 - foge * .86), Y = cy + (1 - suave(entra)) * a * .42 + Math.sin(t * 1.3) * 5 - foge * a * .05, X = cx + Math.sin(t * .9) * 9;
      brilho(c, X, Y, R * 3, cor, .7 * (1 - foge * .4)); anel(c, X, Y, R, intruso, t * 1.6, cor, 1, { camadas: 7, forca: .28 });
      for (let i = 0; i < Math.min(SALAS, Math.max(0, passo === 99 ? SALAS : passo + 1)); i++) { const g = t * .8 + i / SALAS * 6.283, d = R * 1.65, hx = X + Math.cos(g) * d, hy = Y + Math.sin(g) * d * .8; hexa(c, hx, hy, 5.4 * (1 - foge * .5)); c.fillStyle = rgba(COR.ouro, .95); c.fill(); brilho(c, hx, hy, 20, COR.ouro, .7); }
      if (passo === 99) { const f = entre(sai * .4, 0, 1); c.beginPath(); for (let i = 0; i <= 60; i++) { const k = i / 60 * f, g = k * 5.4 + t * .1, r = (1 - k) * Math.min(l, a) * .52; c[i ? 'lineTo' : 'moveTo'](cx + Math.sin(g) * r, cy + Math.cos(g) * r * .82); } c.strokeStyle = rgba(COR.ouro, .85); c.lineWidth = 1.8; c.stroke(); for (let i = 0; i < 16; i++) { const k = ((t * .1 + i / 16) % 1) * f, g = k * 5.4 + t * .1, r = (1 - k) * Math.min(l, a) * .52; c.strokeStyle = c.fillStyle = rgba(COR.ouro, .95 * Math.sin(k * 3.14)); c.lineWidth = 1.3; letra(c, i * 3 % 40, cx + Math.sin(g) * r, cy + Math.cos(g) * r * .82, 6 * (1.2 - k)); } }
    }
    c.globalCompositeOperation = 'source-over';
  });
  return { solta() { solto = true; tempo = 0; anda = meta = 0; passo = -1; marca = 0; sai = 0; if (calmo) E.t += .01; }, E };
}
/** A small face for each AI: her ring */
export function rosto(tela, semente) { const v = voz(semente), R = { cor: COR.fria, meta: COR.fria, forca: .9 }; palco(tela, ({ c, l, a, t }) => { R.cor = R.cor.map((q, i) => q + (R.meta[i] - q) * .06); c.clearRect(0, 0, l, a); c.globalCompositeOperation = 'lighter'; const r = Math.min(l, a) * .36; brilho(c, l / 2, a / 2, r * 1.9, R.cor.map(Math.round), .34 * R.forca); anel(c, l / 2, a / 2, r, v, t, R.cor.map(Math.round), R.forca, { camadas: 8, forca: .26, passo: 90 }); hexa(c, l / 2, a / 2, r * .1); c.fillStyle = rgba(R.cor.map(Math.round), R.forca); c.fill(); c.globalCompositeOperation = 'source-over'; }, { fps: 40 }); return { pinta: (cor, forca = 1) => { R.meta = cor; R.forca = forca; } }; }
