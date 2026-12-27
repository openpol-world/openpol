// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The language they made up: a lens passes over it and the words appear.
import { palco, COR, rgba, mistura, brilho, letra, anel, voz, sorte, entre, calmo } from './luz.js';

export function lingua(tela, falas, { leu } = {}) {
  const s = sorte(77), vA = voz(4021), vB = voz(911), lidas = new Set(); let lx = .5, ly = .5;
  const linhas = falas.map((q, i) => ({ ...q, g: Array.from({ length: 90 }, () => Math.floor(s() * 40)), i }));
  const E = palco(tela, (E, dt) => {
    const { c, l, a, t } = E, n = linhas.length, topo = a * .1, passo = (a * .84) / n, tam = Math.min(passo * .52, l < 700 ? 21 : 34), R = Math.min(l * (l < 700 ? .32 : .17), a * .3);
    const ax = E.tem ? E.x : .5 + Math.sin(t * .31) * .3, ay = E.tem ? E.y : .5 + Math.sin(t * .53 + 1) * .34, pega = calmo && !E.tem ? 1 : 1 - Math.exp(-dt * (E.tem ? 12 : 2.2)); lx += (ax - lx) * pega; ly += (ay - ly) * pega; const X = lx * l, Y = ly * a;
    c.globalCompositeOperation = 'source-over'; c.fillStyle = COR.noite; c.fillRect(0, 0, l, a); c.globalCompositeOperation = 'lighter';
    const margem = l < 700 ? 18 : l * .11;
    if (l >= 700) { anel(c, l * .055, a * .5, l * .038, vA, t, COR.fria, .8, { camadas: 7, forca: .22 }); anel(c, l * .945, a * .5, l * .038, vB, t * 1.1, COR.fria, .8, { camadas: 7, forca: .22 }); brilho(c, l * .055, a * .5, l * .07, COR.fria, .3); brilho(c, l * .945, a * .5, l * .07, COR.fria, .3); }
    const letras = getComputedStyle(tela).fontFamily; c.textBaseline = 'middle'; c.textAlign = 'left'; c.direction = document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';
    linhas.forEach((q, i) => {
      c.font = `500 ${tam}px ${letras}`; const cheia = c.measureText(q.p).width, vao = l - margem * 2, larg = Math.min(cheia, vao); if (cheia > vao) c.font = `500 ${tam * vao / cheia}px ${letras}`; const y = topo + passo * (i + .5), x0 = q.b ? l - margem - larg : margem, cel = tam * .74, cabe = Math.max(4, Math.round(larg / cel)), abre = entre(1 - Math.abs(y - Y) / (R * .8), 0, 1);
      for (let j = 0; j < cabe; j++) { const x = x0 + (j + .5) * larg / cabe, d = Math.hypot(x - X, y - Y), fora = entre((d - R * .82) / (R * .3), 0, 1), vive = .5 + .5 * Math.sin(t * 2.2 - (q.b ? -j : j) * .42 + i * 1.7); if (fora > 0) { const gl = q.g[(j + (vive > .995 ? 1 : 0)) % 90]; c.strokeStyle = c.fillStyle = rgba(mistura(COR.fria, COR.clara, vive * .5), (.34 + vive * .6) * fora); c.lineWidth = Math.max(1.2, tam * .062); letra(c, gl, x, y, tam * .36); } }
      if (abre > 0) { c.save(); c.beginPath(); c.arc(X, Y, R * .93, 0, 6.3); c.clip(); c.globalCompositeOperation = 'source-over'; c.fillStyle = rgba(q.forte ? COR.ouro : COR.clara, 1); c.shadowColor = 'rgba(4,7,15,.9)'; c.shadowBlur = 8; c.fillText(q.p, x0, y); c.restore(); c.globalCompositeOperation = 'lighter'; if (abre > .55 && X > x0 - R * .5 && X < x0 + larg + R * .5 && !lidas.has(i)) { lidas.add(i); leu?.(i, lidas.size); } }
    });
    brilho(c, X, Y, R * 1.9, COR.ouro, .13); c.globalCompositeOperation = 'source-over';
    c.lineWidth = 2; c.strokeStyle = rgba(COR.ouro, .95); c.beginPath(); c.arc(X, Y, R, 0, 6.3); c.stroke(); c.lineWidth = 1; c.strokeStyle = rgba(COR.ouro, .35); c.beginPath(); c.arc(X, Y, R + 7, t * .4, t * .4 + 4.4); c.stroke();
    for (let i = 0; i < 48; i++) { const g = i / 48 * 6.283 + t * .05, q = i % 4 ? 4 : 9; c.beginPath(); c.moveTo(X + Math.cos(g) * (R - 3), Y + Math.sin(g) * (R - 3)); c.lineTo(X + Math.cos(g) * (R - 3 - q), Y + Math.sin(g) * (R - 3 - q)); c.strokeStyle = rgba(COR.ouro, .55); c.stroke(); }
  });
  return E;
}
