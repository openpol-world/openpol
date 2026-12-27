// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The masters: what people already did, drawn in points of light.
import { palco, COR, rgba, mistura, brilho, sorte, entre } from './luz.js';
const S = 'http://www.w3.org/2000/svg';
/** Any drawing in lines becomes points; the points change drawing when touched */
function pontos(d, n) { const p = document.createElementNS(S, 'path'); p.setAttribute('d', d); const L = p.getTotalLength(); return Array.from({ length: n }, (_, i) => { const q = p.getPointAtLength(L * (i + .5) / n); return [q.x, q.y]; }); }
const circ = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, ret = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
const gente = (x, y, k) => `${circ(x, y, 6 * k)}M${x - 10 * k} ${y + 24 * k}q0 ${-15 * k} ${10 * k} ${-15 * k}q${10 * k} 0 ${10 * k} ${15 * k}`, hexD = (x, y, r) => Array.from({ length: 6 }, (_, i) => `${i ? 'L' : 'M'}${(x + Math.sin(i * Math.PI / 3) * r).toFixed(1)} ${(y - Math.cos(i * Math.PI / 3) * r).toFixed(1)}`).join('') + 'Z';
export const DESENHOS = {
  maquina: [`${ret(40, 40, 120, 70)}${circ(62, 60, 11)}${circ(100, 60, 11)}${circ(138, 60, 11)}${circ(62, 60, 5)}${circ(100, 60, 5)}${circ(138, 60, 5)}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => circ(54 + i * 13, 86, 3.4)).join('')}${[0, 1, 2, 3, 4, 5, 6].map(i => circ(60 + i * 13, 99, 3.4)).join('')}M30 118h140`, `${circ(70, 75, 34)}${circ(70, 75, 24)}${circ(70, 75, 12)}${circ(130, 75, 34)}${circ(130, 75, 24)}${circ(130, 75, 12)}M104 75h-8M36 75h-14M164 75h14`],
  rede: [`${gente(100, 60, 1.5)}${Array.from({ length: 27 }, (_, i) => { const g = i / 27 * 6.283, r = 58 + (i % 3) * 5; return circ(+(100 + Math.cos(g) * r * 1.25).toFixed(1), +(75 + Math.sin(g) * r).toFixed(1), 3); }).join('')}`, `${hexD(100, 75, 22)}${Array.from({ length: 12 }, (_, i) => { const g = i / 12 * 6.283; return hexD(100 + Math.cos(g) * 74, 75 + Math.sin(g) * 56, 9) + `M${(100 + Math.cos(g) * 26).toFixed(1)} ${(75 + Math.sin(g) * 26).toFixed(1)}L${(100 + Math.cos(g) * 62).toFixed(1)} ${(75 + Math.sin(g) * 46).toFixed(1)}`; }).join('')}`],
  papeis: [`${ret(46, 34, 108, 80)}M46 34l54 40l54 -40${gente(100, 78, .7)}M20 126q12 -8 24 0t24 0t24 0t24 0t24 0t24 0t16 0M34 136q12 -8 24 0t24 0t24 0t24 0t24 0`, `${hexD(100, 75, 52)}${hexD(100, 75, 40)}M78 66h44M78 76h34M78 86h40${circ(122, 96, 9)}M117 96l4 4l7 -8`],
  tanque: [`M34 104q-8 0 -8 -9t10 -9h118q12 0 12 9t-10 9zM52 86l8 -18h62l12 18M78 68l4 -16h30l6 16M112 58h56v5h-54${[0, 1, 2, 3, 4, 5].map(i => circ(44 + i * 21, 95, 6)).join('')}M20 118h160`, `${ret(40, 40, 120, 74)}${ret(48, 48, 48, 26)}${ret(104, 48, 48, 26)}${ret(48, 80, 48, 26)}${ret(104, 80, 48, 26)}${hexD(72, 61, 8)}${hexD(128, 61, 8)}${hexD(72, 93, 8)}${hexD(128, 93, 8)}M20 122h160`]
};
export function mestre(tela, nome) {
  const n = 1100, [a0, b0] = DESENHOS[nome].map(d => pontos(d, n)), s = sorte(nome.length * 99), P = a0.map(([x, y]) => ({ x: 100 + (s() - .5) * 240, y: 75 + (s() - .5) * 170, f: s() * 6.28, r: .5 + s() * .9, w: s() })); let vira = 0, k = 0;
  const E = palco(tela, ({ c, l, a, t }, dt) => { k += (vira - k) * Math.min(1, dt * 3); const q = Math.min(l / 200, a / 150), ox = (l - 200 * q) / 2, oy = (a - 150 * q) / 2, cor = mistura(COR.clara, COR.ouro, k); c.clearRect(0, 0, l, a); c.globalCompositeOperation = 'lighter'; brilho(c, l / 2, a / 2, l * .5, mistura(COR.fria, COR.ouro, k), .2);
    P.forEach((p, i) => { const [tx, ty] = (vira ? b0 : a0)[i], m = 1 - Math.exp(-dt * (2.2 + p.w * 3.4)); p.x += (tx - p.x) * m; p.y += (ty - p.y) * m; const al = .5 + .5 * Math.sin(t * 1.8 + p.f); c.fillStyle = rgba(cor, .42 + al * .58); c.fillRect(ox + (p.x + Math.sin(t + p.f) * .35) * q, oy + (p.y + Math.cos(t * .9 + p.f) * .35) * q, p.r * 1.9, p.r * 1.9); }); c.globalCompositeOperation = 'source-over'; }, { fps: 40 });
  return { vira: v => { vira = v ? 1 : 0; }, E };
}
