// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The poster for carrying the call: drawn on the device, it leaves only if the person wants.
import { el, T, botao, janela } from './comum.js';
import { PUBLICACAO, comoSeLe } from './publicacao.js';
import { LETRA, linhas as emLinhas } from '../idiomas/palavras.js';
const R3 = Math.sqrt(3) / 2, t = T.cartaz, escrita = /^(ar|ur|hi|bn|zh|ja)/.test(document.documentElement.lang), SALTO = /^(ar|ur|hi|bn)/.test(document.documentElement.lang) ? 1.34 : escrita ? 1.16 : 1.02, vira = document.dir === 'rtl', noHex = (x, y, r) => Math.max(Math.abs(x), Math.abs(x) * .5 + Math.abs(y) * R3) <= r * R3;
function gente(g, cx, cy, R) {
  let s = 20261223; const sorte = () => (s = (s * 16807) % 2147483647) / 2147483647, passo = R / 24;
  for (let j = -30; j <= 30; j++) for (let i = -30; i <= 30; i++) {
    const x = (i + (j & 1) * .5) * passo, y = j * passo * R3; if (!noHex(x, y, R) || noHex(x, y, R * .24)) continue;
    const a = (Math.atan2(y, x) / (Math.PI / 3) + 6.5) % 1; if (Math.abs(a - .5) > .47) continue; const luz = sorte(), raio = passo * (.15 + .24 * luz ** 2);
    g.globalAlpha = .4 + .6 * luz; g.fillStyle = luz > .8 ? '#fff3d2' : '#ecc877'; g.beginPath(); g.arc(cx + x, cy + y, raio, 0, 7); g.fill();
  } g.globalAlpha = 1;
}
const linhas = (g, texto, largura) => emLinhas(texto, largura, x => g.measureText(x).width);
function repartir(g, texto, largura) { const n = linhas(g, texto, largura).length; let w = largura; while (w > largura * .4) { const l = linhas(g, texto, w * .97); if (l.length > n || l.some(x => g.measureText(x).width > w * .97)) break; w *= .97; } return linhas(g, texto, w); }
export async function desenhar(c, frase, w, h) {
  const g = c.getContext('2d'), largo = w > h * 1.4, margem = Math.min(w, h) * .085; await document.fonts.load(`800 80px ${LETRA}`, `${frase}${t.pe}`); c.width = w; c.height = h;
  g.fillStyle = '#04070f'; g.fillRect(0, 0, w, h); const f = g.createRadialGradient(w / 2, -h * .12, 0, w / 2, -h * .12, Math.max(w, h) * .8); f.addColorStop(0, '#1f55bf'); f.addColorStop(.45, '#0f2a68'); f.addColorStop(1, 'rgba(4,7,15,0)'); g.fillStyle = f; g.fillRect(0, 0, w, h);
  const R = largo ? h * .4 : Math.min(w * .38, h * .2); gente(g, largo ? vira ? R * R3 + margem : w - R * R3 - margem : w / 2, largo ? h / 2 : margem + R * 1.02, R);
  const area = largo ? w - margem * 3 - R * 1.75 : w - margem * 2, teto = largo ? h * .66 : h - margem * 3.3 - R * 2.05; let corpo = Math.min(w, h) * (largo ? .17 : .15), l;
  do { corpo *= .95; g.font = `800 ${corpo}px ${LETRA}`; l = linhas(g, frase, area); } while (l.length * corpo * SALTO > teto || l.some(x => g.measureText(x).width > area)); l = repartir(g, frase, area);
  g.letterSpacing = escrita ? '0px' : `${-corpo * .03}px`; g.textAlign = vira ? 'right' : 'left'; const x0 = vira ? w - margem : margem; g.fillStyle = '#f4f1ea'; g.textBaseline = 'alphabetic'; const alto = l.length * corpo * SALTO, y0 = largo ? (h - alto) / 2 + corpo * .72 : h - margem * 2.1 - alto + corpo * .8; l.forEach((x, i) => g.fillText(x, x0, y0 + i * corpo * SALTO));
  g.letterSpacing = '0px'; const pe = Math.min(w, h) * .04; g.font = `600 ${pe}px ${LETRA}`; g.fillStyle = '#e9cf72'; g.fillText(PUBLICACAO.site ? comoSeLe(PUBLICACAO.site) : t.pe, x0, h - margem * .85); c.setAttribute('aria-label', t.imagem(frase));
}
export function cartaz() {
  let frase = t.frases[0], formato = t.formatos[0]; const c = el('canvas', { role: 'img' }), pinta = () => { c.style.aspectRatio = `${formato[1]} / ${formato[2]}`; return desenhar(c, frase, formato[1], formato[2]); };
  const grupo = (rotulo, lista, nome, escolhe) => { const e = el('div.ch-opcoes', { role: 'group', 'aria-label': rotulo }, lista.map((x, i) => el('button', { type: 'button', 'aria-pressed': String(!i), onclick: v => { e.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === v.currentTarget))); escolhe(x); pinta(); } }, nome(x)))); return e; };
  const arquivo = () => new Promise(ok => c.toBlob(b => ok(new File([b], 'openpol.png', { type: 'image/png' })), 'image/png'));
  const baixar = async () => { const u = URL.createObjectURL(await arquivo()), a = el('a', { href: u, download: 'openpol.png' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); };
  const pode = navigator.canShare?.({ files: [new File([''], 'x.png', { type: 'image/png' })] });
  janela(t.h, el('p.op-suave', t.p), el('div.ch-cartaz', el('div', c), el('div', grupo(t.frase, t.frases, x => x, x => { frase = x; }), grupo(t.formato, t.formatos, x => x[0], x => { formato = x; }), el('div.op-botoes', botao(t.baixar, baixar, '.cheio'), pode && botao(t.compartilhar, async () => { try { const files = [await arquivo()], junto = { files, text: [frase, PUBLICACAO.site].filter(Boolean).join('\n') }; await navigator.share(navigator.canShare(junto) ? junto : { files }); } catch { /* the person gave up */ } }))))); pinta();
}
