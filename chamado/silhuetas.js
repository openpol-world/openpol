// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The people of the house, outline only. Used for the crowd (multidao.js) and the shadows in the sky (sombra.js).
export const VOLTA = Math.PI * 2;
export const roda = (g, x, y, rx, ry = rx, giro = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, giro, 0, VOLTA); g.fill(); };
const risca = (g, ...p) => { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 6) g.bezierCurveTo(...p.slice(i, i + 6)); g.closePath(); g.fill(); };
const dosDoisLados = (g, f) => { f(); g.save(); g.scale(-1, 1); f(); g.restore(); };
function ombros(g, largo, pescoco) {
  dosDoisLados(g, () => { g.beginPath(); g.moveTo(-.02, .4); g.lineTo(pescoco, .4); g.bezierCurveTo(pescoco, 1.12, pescoco * 1.35, 1.38, largo * .5, 1.62); g.bezierCurveTo(largo * .84, 1.8, largo * .99, 2.15, largo * 1.03, 3); g.bezierCurveTo(largo * 1.09, 4.4, largo * 1.14, 6, largo * 1.12, 10); g.lineTo(-.02, 10); g.fill(); });
}
const cabeca = g => { roda(g, 0, -.06, .77, 1); roda(g, 0, .42, .6, .62); }, orelhas = g => dosDoisLados(g, () => roda(g, .8, .1, .13, .25));
const cachos = (g, pontos, r) => { for (const [x, y] of pontos) roda(g, x, y, r); };
export const GENTE = [
  g => { ombros(g, 2.5, .5); cabeca(g); orelhas(g); roda(g, 0, -.2, .84, .94); },
  g => { ombros(g, 2.1, .38); cabeca(g); dosDoisLados(g, () => risca(g, 0, -1.16, .7, -1.2, 1, -.7, 1.04, 0, 1.08, .9, 1.22, 1.6, 1.16, 2.5, 1, 2.95, .4, 3, 0, 3)); },
  g => { ombros(g, 2.25, .42); cabeca(g); roda(g, 0, -.34, 1.42, 1.36); cachos(g, Array.from({ length: 22 }, (_, i) => [Math.cos(i / 22 * VOLTA) * 1.36, -.34 + Math.sin(i / 22 * VOLTA) * 1.3]), .2); },
  g => { ombros(g, 2.05, .36); cabeca(g); roda(g, 0, -.16, .85, .98); roda(g, .05, -1.34, .44, .4); },
  g => { ombros(g, 2.6, .55); cabeca(g); orelhas(g); roda(g, 0, -.38, .88, .8); risca(g, -.5, -.32, 0, -.62, 1.2, -.55, 1.62, -.24, 1.3, -.08, .2, -.1, -.5, -.32); },
  g => { ombros(g, 2.35, .45); cabeca(g); roda(g, 0, -.44, .9, .95); g.beginPath(); g.roundRect(-.97, -.62, 1.94, .5, .2); g.fill(); roda(g, 0, -1.5, .27); },
  g => { ombros(g, 2.1, .4); dosDoisLados(g, () => risca(g, 0, -1.14, .72, -1.16, 1.03, -.62, 1.02, .1, 1, .9, 1.3, 1.5, 1.95, 2.2, 1.5, 3.2, .6, 3.4, 0, 3.4)); },
  g => { ombros(g, 2.65, .56); cabeca(g); orelhas(g); roda(g, 0, -.1, .8, 1.02); },
  g => { ombros(g, 2.3, .44); cabeca(g); roda(g, 0, -.78, .86, .66); roda(g, 0, -.46, 1.58, .22, -.04); },
  g => { ombros(g, 2.28, .43); cabeca(g); dosDoisLados(g, () => risca(g, 0, -1.17, .66, -1.2, .98, -.74, 1.01, -.1, 1.03, .42, .98, .78, .8, .92, .5, 1.02, .2, 1, 0, 1)); },
  g => { ombros(g, 2.55, .6); dosDoisLados(g, () => risca(g, 0, -1.3, .7, -1.2, 1.12, -.6, 1.14, .1, 1.16, .9, 1.3, 1.5, 1.5, 2.1, 1, 2.4, .4, 2.4, 0, 2.4)); },
  g => { ombros(g, 2.45, .5); cabeca(g); orelhas(g); roda(g, 0, -.62, 1.04, .72); roda(g, .12, -.98, .7, .5); }
];
export const membro = (g, x1, y1, r1, x2, y2, r2) => { const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, c = Math.cos(a), s = Math.sin(a); g.beginPath(); g.moveTo(x1 + c * r1, y1 + s * r1); g.lineTo(x2 + c * r2, y2 + s * r2); g.lineTo(x2 - c * r2, y2 - s * r2); g.lineTo(x1 - c * r1, y1 - s * r1); g.fill(); roda(g, x1, y1, r1); roda(g, x2, y2, r2); };
export const dedo = (g, x, y, a, l, r = .1) => membro(g, x, y, r, x + Math.sin(a) * l, y - Math.cos(a) * l, r * .85);
export const MAOS = [[.15, 0], [-.35, 1], [.3, 1], [0, 1], [-.2, 0], [.45, 1], [-.5, 1], [.1, 1], [.35, 0], [-.1, 1], [.2, 1], [-.3, 1]];
export const braco = ([x, luz], i) => g => {
  const cx = x * 1.5 + (i % 3 - 1) * .18; membro(g, 0, .7, .62, cx, -2.4, .46); membro(g, cx, -2.4, .45, x, -4.9, .27);
  if (luz) { roda(g, x, -5.35, .36, .42); dedo(g, x - .2, -5.3, -.5, .42, .12); g.beginPath(); g.roundRect(x - .3, -6.5, .6, 1.1, .12); g.fill(); }
  else { roda(g, x, -5.35, .35, .43); [-.34, -.1, .13, .36].forEach((a, k) => dedo(g, x - .24 + k * .16, -5.6, a, [.62, .74, .7, .56][k])); dedo(g, x + .25, -5.2, 1.05, .5, .12); }
};
