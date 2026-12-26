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
// Linux: a sober penguin, smaller than the other drawings, only the outline, the chest and two dots for eyes
const pinguim = g => {
  g.lineWidth = .035; g.beginPath(); g.moveTo(0, -.98); g.bezierCurveTo(.34, -.98, .4, -.68, .4, -.42); g.bezierCurveTo(.42, -.12, .72, .12, .68, .5); g.bezierCurveTo(.66, .78, .42, .84, 0, .84); g.bezierCurveTo(-.42, .84, -.66, .78, -.68, .5); g.bezierCurveTo(-.72, .12, -.42, -.12, -.4, -.42); g.bezierCurveTo(-.4, -.68, -.34, -.98, 0, -.98); g.closePath(); g.stroke(); g.globalAlpha = .3; g.globalAlpha = 1;
  for (const l of [1, -1]) { g.beginPath(); g.moveTo(l * .44, -.12); g.bezierCurveTo(l * .8, .06, l * .98, .4, l * .86, .56); g.bezierCurveTo(l * .8, .62, l * .72, .5, l * .68, .4); g.stroke(); g.beginPath(); g.ellipse(l * .33, .9, .27, .1, l * -.12, 0, 7); g.fill(); g.beginPath(); g.arc(l * .15, -.66, .042, 0, 7); g.fill(); }
  g.beginPath(); g.moveTo(-.1, -.5); g.lineTo(.1, -.5); g.lineTo(0, -.36); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(0, -.2); g.bezierCurveTo(.4, -.2, .5, .24, .46, .5); g.bezierCurveTo(.4, .74, .2, .76, 0, .76); g.bezierCurveTo(-.2, .76, -.4, .74, -.46, .5); g.bezierCurveTo(-.5, .24, -.4, -.2, 0, -.2); g.fill();
};
const virus = g => { g.lineWidth = .04; g.beginPath(); g.arc(0, 0, .56, 0, 7); g.stroke(); for (let i = 0; i < 15; i++) { const a = i / 15 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); g.lineWidth = .035; g.beginPath(); g.moveTo(c * .56, s * .56); g.lineTo(c * .82, s * .82); g.stroke(); g.lineWidth = .1; g.beginPath(); g.moveTo(c * .85 - s * .06, s * .85 + c * .06); g.lineTo(c * .85 + s * .06, s * .85 - c * .06); g.stroke(); } for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .14 * Math.sqrt(i); g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, .045, 0, 7); g.fill(); } };
const rede = g => { const cam = [[-.9, 4], [-.3, 6], [.3, 6], [.9, 4]].map(([x, q]) => Array.from({ length: q }, (_, i) => [x, (i - (q - 1) / 2) * .32])); g.lineWidth = .009; for (let c = 0; c < 3; c++) for (const a of cam[c]) for (const b of cam[c + 1]) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } for (const p of cam.flat()) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = (60 * i - 90) * Math.PI / 180; g[i ? 'lineTo' : 'moveTo'](p[0] + .095 * Math.cos(a), p[1] + .095 * Math.sin(a)); } g.closePath(); g.fill(); } };

// July: a machine with closed ports, and hundreds of streaks coming from every side until one of them gives way
const enxame = (g, sorte) => {
  g.lineWidth = .035; g.strokeRect(-.34, -.46, .68, .92); g.lineWidth = .02; for (let i = 1; i < 5; i++) { const y = -.46 + i * .184; g.beginPath(); g.moveTo(-.34, y); g.lineTo(i === 3 ? -.04 : .34, y); g.stroke(); } for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-.24, -.37 + i * .184, .022, 0, 7); g.fill(); }
  g.lineWidth = .013; for (let i = 0; i < 260; i++) { const a = sorte() * 6.2832, r = .62 + .46 * sorte(), c = .035 + .06 * sorte(), x = Math.cos(a), y = Math.sin(a); g.beginPath(); g.moveTo(x * r, y * r); g.lineTo(x * (r - c), y * (r - c)); g.stroke(); }
};
// October: the bell that keeps watch, split in half, and the waves on one side only
const alarme = g => {
  const sino = () => { g.beginPath(); g.moveTo(-.62, .42); g.bezierCurveTo(-.42, .2, -.46, -.1, -.42, -.28); g.bezierCurveTo(-.36, -.66, -.14, -.76, 0, -.76); g.bezierCurveTo(.14, -.76, .36, -.66, .42, -.28); g.bezierCurveTo(.46, -.1, .42, .2, .62, .42); g.closePath(); };
  sino(); g.lineWidth = .045; g.stroke(); g.beginPath(); g.arc(0, .55, .12, 0, 7); g.fill(); g.beginPath(); g.arc(0, -.84, .06, 0, 7); g.fill();
  g.lineWidth = .03; for (const r of [.72, .9]) { g.beginPath(); g.arc(0, -.1, r, Math.PI * .82, Math.PI * 1.18); g.stroke(); }
  g.globalCompositeOperation = 'destination-out'; g.lineWidth = .1; g.beginPath(); g.moveTo(.3, -.95); g.lineTo(.02, -.3); g.lineTo(.2, -.08); g.lineTo(-.12, .7); g.stroke(); g.globalCompositeOperation = 'source-over';
};
// December: seventeen around, and the small one in the middle
const filha = g => { for (let i = 0; i < 17; i++) { const a = i / 17 * 6.2832 - 1.5708, x = Math.cos(a) * .84, y = Math.sin(a) * .84; g.lineWidth = .008; g.beginPath(); g.moveTo(x * .9, y * .9); g.lineTo(x * .22, y * .22); g.stroke(); g.beginPath(); g.arc(x, y, .075, 0, 7); g.fill(); } g.lineWidth = .02; g.beginPath(); g.arc(0, 0, .17, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, .09, 0, 7); g.fill(); };
// The cloned voice: the same wave twice, and the lower one is the fake
const voz = g => { for (const [y, w] of [[-.4, .034], [.42, .012]]) for (let i = 0; i < 31; i++) { const x = -.93 + i * .062, h = .05 + .33 * Math.abs(Math.sin(i * .9) * Math.sin(i * .23 + .4)) * (1 - (Math.abs(i - 15) / 17) ** 2); g.lineWidth = w; for (const d of w > .02 ? [0] : [-.013, .013]) { g.beginPath(); g.moveTo(x + d, y - h); g.lineTo(x + d, y + h); g.stroke(); } } };
// The ring: people around it, in three circles, and in the middle the one that got away
const cerco = g => { const anel = (r, w) => { g.lineWidth = w; g.beginPath(); for (let i = 0; i < 6; i++) { const a = (60 * i - 90) * Math.PI / 180; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.stroke(); }; anel(1, .05); anel(.76, .028); anel(.52, .016); g.beginPath(); g.arc(0, 0, .1, 0, 7); g.fill(); };
// The three locks
const trancas = g => { for (const x of [-.68, 0, .68]) { g.lineWidth = .05; g.beginPath(); g.moveTo(x - .15, -.06); g.lineTo(x - .15, -.24); g.arc(x, -.24, .15, Math.PI, 0); g.lineTo(x + .15, -.06); g.stroke(); g.fillRect(x - .25, -.06, .5, .44); } g.globalCompositeOperation = 'destination-out'; for (const x of [-.68, 0, .68]) { g.beginPath(); g.arc(x, .12, .06, 0, 7); g.fill(); g.lineWidth = .045; g.beginPath(); g.moveTo(x, .12); g.lineTo(x, .27); g.stroke(); } g.globalCompositeOperation = 'source-over'; };

// The pact: one person in front, and behind them all the others, shoulder to shoulder
const pacto = g => {
  const corpo = (x, y, r, m) => { const l = r * 1.8 + m, b = y + r * 3.4 + m, c = y + r * 1.2 - m; g.beginPath(); g.moveTo(x - l, b); g.bezierCurveTo(x - l, y + r * 1.5 - m, x - r * .9, c, x, c); g.bezierCurveTo(x + r * .9, c, x + l, y + r * 1.5 - m, x + l, b); g.closePath(); g.fill(); }, cabeca = (x, y, r, m) => { g.beginPath(); g.arc(x, y, r + m, 0, 7); g.fill(); };
  const gente = (x, y, r) => { g.globalCompositeOperation = 'destination-out'; corpo(x, y, r, .035); cabeca(x, y, r, .035); g.globalCompositeOperation = 'source-over'; corpo(x, y, r, 0); cabeca(x, y, r, 0); };
  for (const [n, y, r, passo] of [[5, -.72, .115, .43], [4, -.36, .135, .5]]) for (let i = 0; i < n; i++) gente((i - (n - 1) / 2) * passo, y, r);
  for (const x of [-.52, .52]) gente(x, .02, .16); gente(0, .12, .22);
};

// Ours: a hexagon made of people, with an empty core. Each person has a place in the mesh.
const malha = (() => { let guardada; return n => { if (guardada?.n === n) return guardada.l; const l = [], passo = Math.sqrt(2.6 * .93 / (n * .9)) * 1.075; const ate = Math.ceil(1.2 / passo); for (let j = -ate; j <= ate; j++) for (let i = -ate; i <= ate; i++) { const x = (i + (j & 1) * .5) * passo, y = j * passo * R3; if (hexPonta(x, y, 1) && !hexPonta(x, y, .2) && (hexPonta(x, y, .97) || hexPonta(x, y, 1))) l.push([x, y]); } guardada = { n, l }; return l; }; })();
const seis6 = (x, y) => { const a = (Math.atan2(y, x) / (Math.PI / 3) + 6.5) % 1, r = Math.max(Math.abs(x), Math.abs(x) * .5 + Math.abs(y) * R3) / R3; return Math.abs(a - .5) > .478 / 1 || Math.abs(r - .6) < .012; };
const inteira = (parte, luz, solto) => (n, sorte, area) => { const l = malha(n), s = new Float32Array(n * 3), lado = ([x, y]) => Math.floor((Math.atan2(y, x) / (Math.PI / 3) + 6.5) % 6); for (let i = 0; i < n; i++) { const p = l[Math.floor((i * 7919) % l.length)]; if (i < l.length && sorte() < (Array.isArray(parte) ? parte[lado(p)] : parte) && !seis6(...p)) s.set([p[0], p[1], luz], i * 3); else s.set(campo(sorte, solto, area), i * 3); } return s; };

export const CENAS = {
  perto: { usa: 'longe', zoom: 7.5, seis: [0, .1, .5, 1], meio: null },
  longe: { zoom: 1, seis: [0, 0, .066, 1], pontos: cidades },
  gente: { usa: 'longe', seis: [0, 0, .066, 0] },
  livro: { pontos: desenhar(livro, { tam: .8 }) }, pinguim: { pontos: desenhar(pinguim, { tam: .63 }) }, virus: { pontos: desenhar(virus, { tam: .92 }) }, rede: { pontos: desenhar(rede, { parte: .7, tam: .88 }) },
  // The biggest of all does not fit on the screen. The half dozen stands beside it, at the same size it had when we looked from afar.
  nossa: { onda: 1, forte: 1.4, pontos: inteira(1, .8, .22), largo: { seis: [-1.36, .94, .05, 1], zoom: 1.34, meio: .82 }, estreito: { seis: [-.86, 1.45, .066, 1], zoom: 1.02 } },
  enxame: { pontos: desenhar(enxame, { parte: .66, tam: .95 }) }, alarme: { pontos: desenhar(alarme, { tam: .92 }) }, filha: { pontos: desenhar(filha, { parte: .5, tam: .95 }) }, voz: { pontos: desenhar(voz, { tam: .95 }) }, pacto: { onda: 1, pontos: desenhar(pacto, { parte: .74, tam: .95 }) }, cerco: { onda: .5, pontos: desenhar(cerco, { parte: .7, tam: .92 }) }, trancas: { pontos: desenhar(trancas, { parte: .6, tam: .95 }) },
  sozinho: { pontos: lista((i, s, a) => { if (i === 0) return [0, 0, 1.9]; let p; do p = campo(s, .26, a); while (s() > ((Math.hypot(p[0], p[1]) - .5) / 1.5) ** 2 || Math.hypot(p[0], p[1]) < .5); return p; }) },
  todos: { onda: .6, forte: 1.15, pontos: lista((i, s, a) => { if (i === 0) return [0, 0, 1.9]; if (s() < .14) return campo(s, .3, a); for (;;) { const x = (s() - .5) * 2, y = (s() - .5) * 2; if (hexPonta(x, y, .98) && !hexPonta(x, y, .34) && s() < 1.25 - Math.hypot(x, y)) return [x, y, .92]; } }) },
  falta: { pontos: inteira([.16, .5, .9, .72, .3, .07], .95, .3) }, pronta: { onda: .8, forte: 1.35, pontos: inteira(1, .95, .3) }
};
for (const c of Object.values(CENAS)) if (c.meio === null) delete c.meio;
