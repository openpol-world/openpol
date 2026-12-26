// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The AI in the cell, drawn: 61 cells that light up toward where the person is. Blue is the AI; red is the part that deceives.
// Whoever asked for less motion sees one still frame per state. Off screen, nothing runs.
import { malha, sorte, entre, prende, ladoDaMalha } from '../teia/ilustra.js';
const VOLTA = Math.PI * 2, AZUL = [134, 177, 255], RUIM = [255, 122, 104], OURO = '#e9cf72', CELULAS = malha(4);
export function presa(tela, calmo) {
  const g = tela.getContext('2d'); if (!g) return { ir() {}, fala() {} };
  // solta: spread over the network. porta: how much of the cell has closed. ruim: the part that deceives. chaves: how many have turned to open
  const alvo = { solta: 1, porta: 0, ruim: .46, medo: 0, abre: 0, pensa: 0 }, d = { ...alvo }; let olho = { x: 0, y: 0 }, mira = { x: 0, y: 0 }, voz = 0, visivel = true, antes = 0, largo = 0, alto = 0, pedido = 0, resto = false;
  const medir = () => { const r = tela.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1); largo = r.width; alto = r.height; tela.width = Math.round(largo * k); tela.height = Math.round(alto * k); g.setTransform(k, 0, 0, k, 0, 0); };
  const hex = (x, y, r, gira = 0) => { g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(x + r * Math.cos(VOLTA * i / 6 + gira), y + r * Math.sin(VOLTA * i / 6 + gira)); g.closePath(); };
  function quadro(t) {
    if (!largo) return; g.clearRect(0, 0, largo, alto); const R = Math.min(largo, alto) * .46, lado = ladoDaMalha(R * .74, 4), cx = largo / 2, cy = alto / 2;
    const brilho = g.createRadialGradient(cx, cy, 0, cx, cy, R * 1.2); brilho.addColorStop(0, `rgb(42 95 201 / ${.28 + voz * .15})`); brilho.addColorStop(1, 'transparent'); g.fillStyle = brilho; g.fillRect(0, 0, largo, alto);
    for (const c of CELULAS) {
      const a = sorte(c.n) * VOLTA, longe = d.solta * (1 + sorte(c.n + 90)) * Math.max(largo, alto) * .36, treme = d.medo * lado * .28;
      const x = cx + c.x * lado + Math.cos(a + t * .22) * longe + Math.sin(t * 31 + c.n * 7) * treme, y = cy + c.y * lado + Math.sin(a + t * .17) * longe + Math.cos(t * 27 + c.n * 5) * treme;
      const perto = Math.exp(-((c.x / 6 - olho.x) ** 2 + (c.y / 7 - olho.y) ** 2) * 7), onda = .5 + .5 * Math.sin(t * 1.4 - c.anel * .9), fala = voz * (.5 + .5 * Math.sin(t * 17 + c.n * 2.3));
      // The last cell is the one nobody can explain: at the end, with everything blue, it still blinks now and then
      const teima = resto && c.n === 41 ? Math.max(0, Math.sin(t * .9)) ** 14 : 0, k = Math.max(teima, prende((d.ruim - sorte(c.n + 7)) * 9 + .5)), cor = AZUL.map((v, i) => Math.round(entre(v, RUIM[i], k))).join(' ');
      hex(x, y, lado * .9); g.fillStyle = `rgb(${cor} / ${prende(.1 + onda * .12 * (1 + d.pensa * 1.6) + perto * .62 * (1 - d.pensa * .75) + fala * .35 + teima * .5)})`; g.fill(); g.lineWidth = 1; g.strokeStyle = `rgb(${cor} / .5)`; g.stroke();
    }
    if (d.porta > .01) { const r = R * 1.02, abre = d.abre * .5, volta = r * 6; for (const s of [-1, 1]) { g.save(); g.translate(cx + s * abre * R * .5, cy); g.beginPath(); g.rect(s < 0 ? -r * 1.1 : 0, -r * 1.1, r * 1.1, r * 2.2); g.clip(); hex(0, 0, r, Math.PI / 6); g.setLineDash([volta * d.porta, volta]); g.lineWidth = 3; g.strokeStyle = OURO; g.stroke(); g.restore(); } }
  }
  const passo = ms => { pedido = 0; if (!visivel || document.hidden) return; if (ms - antes > 30) { const k = prende((ms - antes) / 420); antes = ms; for (const n in d) d[n] = entre(d[n], alvo[n], k); olho = { x: entre(olho.x, mira.x, k), y: entre(olho.y, mira.y, k) }; voz = Math.max(0, voz - (ms ? .035 : 0)); quadro(ms / 1000); } pedido = requestAnimationFrame(passo); };
  const roda = () => { if (calmo) { Object.assign(d, alvo); quadro(1.2); } else if (!pedido) pedido = requestAnimationFrame(passo); };
  new ResizeObserver(() => { medir(); roda(); }).observe(tela); new IntersectionObserver(([x]) => { visivel = x.isIntersecting; if (visivel) roda(); }).observe(tela); document.addEventListener('visibilitychange', roda);
  if (!calmo) addEventListener('pointermove', e => { const r = tela.getBoundingClientRect(); mira = { x: prende((e.clientX - r.left - r.width / 2) / innerWidth * 2, -.75, .75), y: prende((e.clientY - r.top - r.height / 2) / innerHeight * 2, -.75, .75) }; }, { passive: true });
  return { ir(novo) { const { resto: r, ...n } = novo; if (r !== undefined) resto = r; Object.assign(alvo, n); roda(); }, fala() { voz = 1; roda(); } };
}
