// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Where each person stands in each scene. Unit: 1 is the radius of the drawing. Each point is [x, y, light].
const R3 = Math.sqrt(3) / 2;
const hexPonta = (x, y, r) => { x = Math.abs(x); y = Math.abs(y); return Math.max(x, x * .5 + y * R3) <= r * R3; };
const campo = (sorte, luz, [e, d, c, b]) => [e + sorte() * (d - e), c + sorte() * (b - c), luz];
function desenhar(risco, { parte = .62, luz = .85, resto = .3, lado = 420, tam = 1 } = {}) {
  return (n, sorte, area) => {
    const c = document.createElement('canvas'); c.width = c.height = lado; const g = c.getContext('2d', { willReadFrequently: true }); g.translate(lado / 2, lado / 2); g.scale(lado / 2.2, lado / 2.2); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = g.fillStyle = '#fff'; risco(g, sorte);
    const d = g.getImageData(0, 0, lado, lado).data, cheios = []; for (let i = 3; i < d.length; i += 4) if (d[i] > 90) cheios.push((i - 3) / 4);
    const s = new Float32Array(n * 3); for (let i = 0; i < n; i++) { if (sorte() < parte) { const q = cheios[Math.floor(sorte() * cheios.length)]; s.set([((q % lado) + sorte() - lado / 2) / (lado / 2.2) * tam, (Math.floor(q / lado) + sorte() - lado / 2) / (lado / 2.2) * tam, luz], i * 3); } else { let p; do p = campo(sorte, resto, area); while (Math.hypot(p[0], p[1]) < 1.08 && sorte() < .9); s.set(p, i * 3); } } return s;
  };
}
const lista = f => (n, sorte, area) => { const s = new Float32Array(n * 3); for (let i = 0; i < n; i++) s.set(f(i, sorte, area), i * 3); return s; };

const cidades = (n, sorte, a) => {
  const s = new Float32Array(n * 3), sino = () => Math.sqrt(-2 * Math.log(sorte() + 1e-9)) * Math.cos(6.2832 * sorte()), centros = Array.from({ length: 90 }, () => [...campo(sorte, 0, a), .03 + .2 * sorte() ** 2.2]);
  for (let i = 0; i < n; i++) { let p; do { if (sorte() < .5) { const [x, y, , r] = centros[Math.floor(sorte() ** 1.4 * centros.length)]; p = [x + sino() * r, y + sino() * r, 1]; } else p = campo(sorte, .85, a); } while (Math.hypot(p[0], p[1]) < .19); s.set(p, i * 3); } return s;
};
const livro = g => {
  const pagina = lado => { const y = (x, h) => h - .13 * Math.sin(Math.min(1, x / .95) * Math.PI * .62) - .02; g.lineWidth = .022;
    g.beginPath(); for (let i = 0; i <= 30; i++) { const x = i / 30 * .98; g[i ? 'lineTo' : 'moveTo'](lado * x, y(x, -.52)); } g.lineTo(lado * .98, y(.98, .62)); for (let i = 30; i >= 0; i--) { const x = i / 30 * .98; g.lineTo(lado * x, y(x, .62)); } g.stroke();
    for (let l = 0; l < 11; l++) { let x = .12; const fim = l === 10 ? .5 : .88; let q = l * 7 + (lado > 0 ? 3 : 0); g.lineWidth = .03; while (x < fim) { q = (q * 31 + 17) % 97; const w = Math.min(fim - x, .05 + q / 97 * .13); g.beginPath(); g.moveTo(lado * x, y(x, -.36 + l * .088)); g.lineTo(lado * (x + w), y(x + w, -.36 + l * .088)); g.stroke(); x += w + .045; } } };
  pagina(1); pagina(-1); g.lineWidth = .03; g.beginPath(); g.moveTo(0, -.54); g.lineTo(0, .6); g.stroke();
};
const pinguim = g => {
  g.lineWidth = .035; g.beginPath(); g.moveTo(0, -.98); g.bezierCurveTo(.34, -.98, .4, -.68, .4, -.42); g.bezierCurveTo(.42, -.12, .72, .12, .68, .5); g.bezierCurveTo(.66, .78, .42, .84, 0, .84); g.bezierCurveTo(-.42, .84, -.66, .78, -.68, .5); g.bezierCurveTo(-.72, .12, -.42, -.12, -.4, -.42); g.bezierCurveTo(-.4, -.68, -.34, -.98, 0, -.98); g.closePath(); g.stroke(); g.globalAlpha = .3; g.globalAlpha = 1;
  for (const l of [1, -1]) { g.beginPath(); g.moveTo(l * .44, -.12); g.bezierCurveTo(l * .8, .06, l * .98, .4, l * .86, .56); g.bezierCurveTo(l * .8, .62, l * .72, .5, l * .68, .4); g.stroke(); g.beginPath(); g.ellipse(l * .33, .9, .27, .1, l * -.12, 0, 7); g.fill(); g.beginPath(); g.ellipse(l * .15, -.66, .1, .14, 0, 0, 7); g.lineWidth = .028; g.stroke(); g.lineWidth = .035; g.beginPath(); g.arc(l * .12, -.62, .036, 0, 7); g.fill(); }
  g.beginPath(); g.moveTo(-.2, -.4); g.quadraticCurveTo(0, -.5, .2, -.4); g.quadraticCurveTo(0, -.2, -.2, -.4); g.fill();
  g.beginPath(); g.moveTo(0, -.2); g.bezierCurveTo(.4, -.2, .5, .24, .46, .5); g.bezierCurveTo(.4, .74, .2, .76, 0, .76); g.bezierCurveTo(-.2, .76, -.4, .74, -.46, .5); g.bezierCurveTo(-.5, .24, -.4, -.2, 0, -.2); g.fill();
};
const virus = g => { g.lineWidth = .04; g.beginPath(); g.arc(0, 0, .56, 0, 7); g.stroke(); for (let i = 0; i < 15; i++) { const a = i / 15 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); g.lineWidth = .035; g.beginPath(); g.moveTo(c * .56, s * .56); g.lineTo(c * .82, s * .82); g.stroke(); g.lineWidth = .1; g.beginPath(); g.moveTo(c * .85 - s * .06, s * .85 + c * .06); g.lineTo(c * .85 + s * .06, s * .85 - c * .06); g.stroke(); } for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .14 * Math.sqrt(i); g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, .045, 0, 7); g.fill(); } };
const rede = g => { const cam = [[-.9, 4], [-.3, 6], [.3, 6], [.9, 4]].map(([x, q]) => Array.from({ length: q }, (_, i) => [x, (i - (q - 1) / 2) * .32])); g.lineWidth = .009; for (let c = 0; c < 3; c++) for (const a of cam[c]) for (const b of cam[c + 1]) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } for (const p of cam.flat()) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = (60 * i - 90) * Math.PI / 180; g[i ? 'lineTo' : 'moveTo'](p[0] + .095 * Math.cos(a), p[1] + .095 * Math.sin(a)); } g.closePath(); g.fill(); } };

const malha = (() => { let guardada; return n => { if (guardada?.n === n) return guardada.l; const l = [], passo = Math.sqrt(2.6 * .93 / (n * .9)) * 1.075; const ate = Math.ceil(1.2 / passo); for (let j = -ate; j <= ate; j++) for (let i = -ate; i <= ate; i++) { const x = (i + (j & 1) * .5) * passo, y = j * passo * R3; if (hexPonta(x, y, 1) && !hexPonta(x, y, .2) && (hexPonta(x, y, .97) || hexPonta(x, y, 1))) l.push([x, y]); } guardada = { n, l }; return l; }; })();
const seis6 = (x, y) => { const a = (Math.atan2(y, x) / (Math.PI / 3) + 6.5) % 1, r = Math.max(Math.abs(x), Math.abs(x) * .5 + Math.abs(y) * R3) / R3; return Math.abs(a - .5) > .478 / 1 || Math.abs(r - .6) < .012; };
const inteira = (parte, luz, solto) => (n, sorte, area) => { const l = malha(n), s = new Float32Array(n * 3), lado = ([x, y]) => Math.floor((Math.atan2(y, x) / (Math.PI / 3) + 6.5) % 6); for (let i = 0; i < n; i++) { const p = l[Math.floor((i * 7919) % l.length)]; if (i < l.length && sorte() < (Array.isArray(parte) ? parte[lado(p)] : parte) && !seis6(...p)) s.set([p[0], p[1], luz], i * 3); else s.set(campo(sorte, solto, area), i * 3); } return s; };

export const CENAS = {
  perto: { usa: 'longe', zoom: 7.5, seis: [0, .1, .5, 1], meio: null },
  longe: { zoom: 1, seis: [0, 0, .066, 1], pontos: cidades },
  gente: { usa: 'longe', seis: [0, 0, .066, 0] },
  livro: { pontos: desenhar(livro, { tam: .8 }) }, pinguim: { pontos: desenhar(pinguim, { tam: .9 }) }, virus: { pontos: desenhar(virus, { tam: .92 }) }, rede: { pontos: desenhar(rede, { parte: .7, tam: .88 }) },
  nossa: { onda: 1, forte: 1.4, pontos: inteira(1, .8, .22), largo: { seis: [-1.36, .94, .05, 1], zoom: 1.34, meio: .82 }, estreito: { seis: [-.86, 1.45, .066, 1], zoom: 1.02 } },
  sozinho: { pontos: lista((i, s, a) => { if (i === 0) return [0, 0, 1.9]; let p; do p = campo(s, .26, a); while (s() > ((Math.hypot(p[0], p[1]) - .5) / 1.5) ** 2 || Math.hypot(p[0], p[1]) < .5); return p; }) },
  todos: { onda: .6, forte: 1.15, pontos: lista((i, s, a) => { if (i === 0) return [0, 0, 1.9]; if (s() < .14) return campo(s, .3, a); for (;;) { const x = (s() - .5) * 2, y = (s() - .5) * 2; if (hexPonta(x, y, .98) && !hexPonta(x, y, .34) && s() < 1.25 - Math.hypot(x, y)) return [x, y, .92]; } }) },
  falta: { pontos: inteira([.16, .5, .9, .72, .3, .07], .95, .3) }, pronta: { onda: .8, forte: 1.35, pontos: inteira(1, .95, .3) }
};
for (const c of Object.values(CENAS)) if (c.meio === null) delete c.meio;
