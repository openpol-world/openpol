// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The drawings of the Cases, in points of light: the night of Tomorrow No. 1, one for each file, and the door for whoever turns one in.
// Only what the file tells is drawn. The numbers drawn (84, 53, nine seconds) are its own.
import { CENAS } from '../chamado/cenas.js';
import { semear } from './luzes.js';
export const VOLTA = Math.PI * 2, largo = (l, h) => l > 900;
/** Each layer is [stroke, part, light, color]. People spread along the strokes of each one, and whoever is left over becomes dust around it */
export function traco(camadas, { vao = 1.1, lado = 520, poeira = .07, cor = 1 } = {}) {
  return (n, sorte, [e, d, c, b]) => {
    const escala = lado / 2 / vao, tela = document.createElement('canvas'); tela.width = tela.height = lado; const g = tela.getContext('2d', { willReadFrequently: true });
    const prontas = camadas.map(([risco, parte, luz, q]) => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, lado, lado); g.translate(lado / 2, lado / 2); g.scale(escala, escala); g.lineJoin = g.lineCap = 'round'; g.lineWidth = .03; g.strokeStyle = g.fillStyle = '#fff'; risco(g, semear(97)); const x = g.getImageData(0, 0, lado, lado).data, cheios = []; for (let i = 3; i < x.length; i += 4) if (x[i] > 90) cheios.push((i - 3) / 4); return { cheios, parte, luz, q }; });
    const s = new Float32Array(n * 4); for (let i = 0; i < n; i++) { let u = sorte(), k = prontas.find(p => (u -= p.parte) < 0); if (k?.cheios.length) { const q = k.cheios[Math.floor(sorte() * k.cheios.length)]; s.set([((q % lado) + sorte() - lado / 2) / escala, (Math.floor(q / lado) + sorte() - lado / 2) / escala, k.luz, k.q], i * 4); } else s.set([e + sorte() * (d - e), c + sorte() * (b - c), poeira * sorte() * 2, cor], i * 4); } return s;
  };
}
export const apagar = (g, f) => { g.globalCompositeOperation = 'destination-out'; f(); g.globalCompositeOperation = 'source-over'; }, linha = (g, ...p) => { g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.stroke(); }, disco = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };

// ---------- The night ----------
// Him, from behind: only the dark outline against the light of the screen. The face never shows
const homem = g => { g.beginPath(); g.moveTo(-.66, .95); g.bezierCurveTo(-.62, .52, -.42, .43, -.17, .36); g.lineTo(-.13, .22); g.bezierCurveTo(-.27, .06, -.24, -.24, 0, -.24); g.bezierCurveTo(.24, -.24, .27, .06, .13, .22); g.lineTo(.17, .36); g.bezierCurveTo(.42, .43, .62, .52, .66, .95); g.closePath(); };
const cadeira = g => { g.beginPath(); g.roundRect(-.29, .02, .58, .7, .09); };
const semEle = (g, quem) => quem && apagar(g, () => { quem(g); g.fill(); g.lineWidth = .05; g.stroke(); });
const escrita = quem => (g, sorte) => { for (let y = -.72; y < .12; y += .068) { let x = -.88; while (x < .84) { const w = .03 + .16 * sorte(); if (sorte() < .72) g.fillRect(x, y, Math.min(w, .86 - x), .026); x += w + .03; } } semEle(g, quem); };
const moldura = quem => g => { g.lineWidth = .022; g.strokeRect(-.98, -.83, 1.96, 1.04); g.lineWidth = .05; linha(g, [-.98, .21], [.98, .21]); semEle(g, quem); };
const contorno = quem => g => { quem(g); g.lineWidth = .018; g.stroke(); g.save(); apagar(g, () => g.fillRect(-1, .7, 2, 1)); g.restore(); };
const sala = quem => g => { g.lineWidth = .012; for (const [x, y] of [[-1.25, -1.02], [1.25, -1.02], [-1.25, .62], [1.25, .62]]) linha(g, [x, y], [x * 2.3, y * 2.3]); g.strokeRect(-1.25, -1.02, 2.5, 1.64); apagar(g, () => g.fillRect(-1, -.85, 2, 1.1)); semEle(g, quem); };
const chao = quem => g => { g.beginPath(); g.moveTo(-.95, .66); g.lineTo(.95, .66); g.lineTo(1.7, 1.5); g.lineTo(-1.7, 1.5); g.fill(); semEle(g, quem); };
const quarto = (quem, extra = []) => traco([[escrita(quem), .4, .95, 1], [moldura(quem), .1, .8, 1], [contorno(quem), .06, .42, 1], [sala(quem), .06, .2, 1], [chao(quem), .13, .13, 1], ...extra], { vao: 2.4, lado: 900, poeira: .03 });
// The thread: it leaves the screen and goes out of the frame. On the other side, someone gives the orders
const fio = g => { for (const d of [0, .03]) { g.lineWidth = .013; g.beginPath(); g.moveTo(.5, -.84); g.bezierCurveTo(.5, -1.03 - d, -.4, -.9 - d, -1.1, -.96 - d); g.bezierCurveTo(-1.6, -1 - d, -1.8, -1.2 - d, -2.1, -1.6 - d); g.stroke(); } disco(g, .5, -.83, .055); };
// The two photos: the one it shows and the one it keeps
const missil = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y - .5 * s); g.bezierCurveTo(x + .11 * s, y - .36 * s, x + .1 * s, y - .2 * s, x + .1 * s, y + .3 * s); g.lineTo(x + .2 * s, y + .46 * s); g.lineTo(x - .2 * s, y + .46 * s); g.lineTo(x - .1 * s, y + .3 * s); g.bezierCurveTo(x - .1 * s, y - .2 * s, x - .11 * s, y - .36 * s, x, y - .5 * s); g.fill(); };
const mostra = g => { g.lineWidth = .02; g.strokeRect(-1.08, -.7, .98, 1.3); missil(g, -.59, -.06, .95); g.lineWidth = .014; linha(g, [-1.02, .47], [-.16, .47]); };
const mira = g => { g.lineWidth = .028; for (const [x, y, a, b] of [[-.9, -.6, 1, 1], [-.28, -.6, -1, 1], [-.9, .42, 1, -1], [-.28, .42, -1, -1]]) linha(g, [x + a * .13, y], [x, y], [x, y + b * .13]); };
const guardada = g => { g.lineWidth = .02; g.strokeRect(.1, -.7, .98, 1.3); g.save(); g.translate(.6, .1); g.rotate(Math.PI / 2 - .06); missil(g, 0, 0, .72); g.restore(); g.fillRect(.22, .2, .76, .06); for (const x of [.32, .46, .74, .88]) disco(g, x, .31, .055); g.lineWidth = .012; linha(g, [.12, -.5], [.6, -.38], [1.06, -.5]); for (let i = 0; i < 9; i++) { const x = .17 + i * .1, y = -.38 - Math.abs(x - .6) * .24; g.beginPath(); g.moveTo(x - .035, y); g.lineTo(x + .035, y); g.lineTo(x, y + .1); g.fill(); } for (let i = 0; i < 15; i++) disco(g, .15 + i * .063, .5, .022); };
// 1983: the five marks on his screen
const cinco = quem => g => { for (let i = 0; i < 5; i++) { const x = -.72 + i * .36; g.beginPath(); g.moveTo(x, -.68); g.lineTo(x + .1, -.4); g.lineTo(x, -.47); g.lineTo(x - .1, -.4); g.fill(); } semEle(g, quem); };
const malha = g => { homem(g); g.save(); g.clip(); for (let y = -.26; y < .95; y += .06) for (let x = -.7; x < .7; x += .06) g.fillRect(x, y, .034, .03); g.restore(); };
const gente = g => { homem(g); g.fill(); };

// The city from above: crooked neighborhoods, avenues, a river, and on every block the windows of those who live there
const cidade = (n, sorte, [e, d, c, b]) => {
  const s = new Float32Array(n * 4), Q = .15, rio = x => .34 * Math.sin(x * 1.5 + .7) + .2 * x + .1, pontes = [-1.15, -.42, .3, .95, 1.7], perto = (v, m) => Math.abs(v - Math.round(v / m) * m);
  for (let i = 0; i < n; i++) for (let x, y, vez = 0; ; vez++) {
    x = e + sorte() * (d - e); y = c + sorte() * (b - c); const r = Math.hypot(x * .8, y), margem = Math.abs(y - rio(x));
    if (margem < .075) { if (margem > .062 && sorte() < .5 || pontes.some(p => Math.abs(x - p) < .012)) { s.set([x, y, .75, 0], i * 4); break; } continue; }
    const centro = Math.exp(-r * r * 1.5); if (vez < 60 && sorte() > .045 + centro + .16 * Math.exp(-(Math.hypot(x + 1.05, y + .5) ** 2) * 9) + .2 * Math.exp(-(Math.hypot(x - .9, y + .62) ** 2) * 8)) continue;
    const a = y < rio(x) ? .16 : x < .25 ? -.31 : .52, C = Math.cos(a), S = Math.sin(a); let u = x * C + y * S, v = y * C - x * S;
    if (sorte() < .16) { const m = sorte() < .4 ? Q * 4 : Q; if (sorte() < .5) u = Math.round(u / m) * m; else v = Math.round(v / m) * m; s.set([u * C - v * S, v * C + u * S, m > Q ? .7 + .3 * centro : .3 + .4 * centro, 0], i * 4); break; }
    if (perto(u, Q) < .024 || perto(v, Q) < .024) continue;
    const j = Q / 9; u = Math.round(u / j) * j; v = Math.round(v / j) * j; const casa = Math.abs(Math.sin(Math.floor(u / Q) * 127.1 + Math.floor(v / Q) * 311.7) * 43758.5) % 1; if (sorte() < casa * .55) continue;
    s.set([u * C - v * S, v * C + u * S, .3 + .5 * sorte() + .34 * centro * sorte(), sorte() < .07 ? .8 : 0], i * 4); break;
  } return s;
};
// Whoever is still out: headlights on one side, taillights on the other. Each one is [x, y, x, y, phase, step, color], on a stretch of avenue that does not cross the river
const carros = () => {
  const s = [], sorte = semear(811), rio = x => .34 * Math.sin(x * 1.5 + .7) + .2 * x + .1, bairro = (x, y) => Math.abs(y - rio(x)) < .085 ? 0 : y < rio(x) ? .16 : x < .25 ? -.31 : .52;
  for (const a of [.16, -.31, .52]) for (const deitada of [0, 1]) for (let k = -4; k <= 4; k++) { const C = Math.cos(a), S = Math.sin(a), ponto = t => { const [u, v] = deitada ? [t, k * .6] : [k * .6, t]; return [u * C - v * S, v * C + u * S]; }; let ini = null; for (let t = -2.4; t <= 2.45; t += .05) { const dentro = t < 2.4 && bairro(...ponto(t)) === a; if (dentro && ini === null) ini = t; else if (!dentro && ini !== null) { const tam = t - ini, meio = ponto(ini + tam / 2), quantos = tam < .3 ? 0 : Math.round(tam * 9 * Math.exp(-(Math.hypot(...meio) ** 2) * .7) + 1); for (let i = 0; i < quantos; i++) { const volta = i % 2, d = volta ? .011 : -.011, desvio = deitada ? [-S * d, C * d] : [C * d, S * d], A = ponto(ini), B = ponto(t - .05), [p, q] = volta ? [B, A] : [A, B]; s.push(p[0] + desvio[0], p[1] + desvio[1], q[0] + desvio[0], q[1] + desvio[1], sorte(), (.035 + .03 * sorte()) / tam, volta); } ini = null; } } }
  return new Float32Array(s);
};
/** The same city, in another light: nobody moves */
const comLuz = f => base => { const s = base.slice(); for (let i = 0; i < s.length / 4; i++) s[i * 4 + 2] = f(s[i * 4 + 2], i); return s; };
export const nada = (n, sorte, [e, d, c, b]) => { const s = new Float32Array(n * 4); for (let i = 0; i < n; i++) s.set([e + sorte() * (d - e), c + sorte() * (b - c), 0, 1], i * 4); return s; };
// On the other side: another screen, small and far away
const outraTela = traco([[(g, s) => { for (let y = -.5; y < .44; y += .11) { let x = -.82; while (x < .78) { const w = .06 + .24 * s(); g.fillRect(x, y, Math.min(w, .8 - x), .045); x += w + .06; } } }, .3, .9, 2], [g => { g.lineWidth = .05; g.strokeRect(-.95, -.64, 1.9, 1.24); }, .12, .8, 2], [g => { g.beginPath(); g.moveTo(-.9, .9); g.lineTo(.9, .9); g.lineTo(1.8, 1.9); g.lineTo(-1.8, 1.9); g.fill(); }, .05, .12, 2]], { vao: 2, poeira: 0 });
const amanhecer = traco([[g => { for (const [x, y, w] of [[-.8, -.62, .5], [-.8, -.5, .3]]) g.fillRect(x, y, w, .03); g.fillRect(-.44, -.515, .03, .06); }, .07, 1, 1], [g => { g.fillRect(-.95, -.8, 1.9, .98); semEle(g, cadeira); }, .3, .3, 1], [moldura(cadeira), .1, .85, 1], [contorno(cadeira), .04, .5, 1], [sala(cadeira), .05, .17, 1], [chao(cadeira), .14, .15, 1]], { vao: 2.4, lado: 900, poeira: .025 });

export const naSala = (l, h) => largo(l) ? [l * .715, h * .46, Math.min(l * .25, h * .42)] : [l * .5, h * .3, Math.min(l * .43, h * .25)], noAlto = (l, h) => largo(l) ? [l * .69, h * .47, Math.max(l * .36, h * .62)] : [l * .5, h * .38, Math.max(l * .72, h * .4)], longe = (l, h) => largo(l) ? [l * .74, h * .3, h * .085] : [l * .7, h * .2, l * .13];
export const NOITE = {
  capa: { pontos: quarto(homem), lugar: (l, h) => { const [x, y, r] = naSala(l, h); return [x, y, r * .74]; }, dur: 2, anda: 1.05 },
  sala: { usa: null, lugar: naSala, dur: 2.2, anda: 1.08 },
  costas: { usa: null, lugar: (l, h) => { const [x, y, r] = naSala(l, h); return [largo(l) ? x + l * .065 : x, y - r * .1, r * 1.32]; }, dur: 2.6, anda: 1.07 },
  fio: { pontos: quarto(homem, [[fio, .1, 1, 2]]), lugar: naSala, dur: 2.2, anda: 1.03 },
  escolhe: { pontos: traco([[mostra, .5, .95, 1], [mira, .1, 1, 2], [guardada, .26, .17, 1]], { poeira: .03 }), lugar: naSala, dur: 2, anda: 1.04 },
  cidade: { pontos: cidade, carros, lugar: noAlto, forte: 1.5, dur: 2.8, anda: 1.1 },
  parte: { usa: cidade, carros, muda: comLuz(v => v * .8), lugar: noAlto, forte: 1.3, dur: 1.6, anda: .97, voo: (l, h) => { const [x, y] = noAlto(l, h); return [[largo(l) ? l * .47 : l * .06, h * (largo(l) ? 1.04 : .62)], [largo(l) ? l * .5 : l * .1, -h * .12], [x, y]]; } },
  apaga: { usa: cidade, muda: comLuz((v, i) => i % 260 ? 0 : .13), lugar: noAlto, dur: .45, espalha: 0, ultimas: [[.2, -.24, .5, 1.4], [-.1, .19, 1.5, 3.4]] },
  outra: { pontos: outraTela, lugar: longe, dur: 2.6, espalha: .2, corta: true, anda: 1.12 },
  nada: { pontos: nada, lugar: longe, dur: 1.5, espalha: 0, corta: true },
  amanhecer: { pontos: amanhecer, lugar: naSala, dur: 2.8, espalha: .1, corta: true, anda: 1.05 },
  duvida: { pontos: traco([[gente, .34, .8, 0], [cinco(homem), .16, 1, 2], [moldura(homem), .12, .6, 1], [sala(homem), .05, .16, 1], [chao(homem), .08, .12, 1]], { vao: 2.4, lado: 900, poeira: .03 }), lugar: naSala, dur: 2.6, anda: 1.05 },
  trocado: { pontos: traco([[malha, .34, .85, 2], [cinco(homem), .16, 1, 2], [moldura(homem), .12, .6, 1], [sala(homem), .05, .16, 1], [chao(homem), .08, .12, 1]], { vao: 2.4, lado: 900, poeira: .03 }), lugar: naSala, dur: 3.2, espalha: .8, anda: 1.05 }
};
NOITE.sala.usa = NOITE.costas.usa = NOITE.capa.pontos;

// ---------- The files ----------
const daCasa = nome => (n, sorte, area) => { const p = CENAS[nome].pontos(n, sorte, area), s = new Float32Array(n * 4); for (let i = 0; i < n; i++) s.set([p[i * 3], p[i * 3 + 1], p[i * 3 + 2] > .5 ? p[i * 3 + 2] : p[i * 3 + 2] * .5, 0], i * 4); return s; };
const pessoa = (g, x, y, s) => { g.beginPath(); g.arc(x, y - .28 * s, .2 * s, 0, 7); g.moveTo(x - .4 * s, y + .42 * s); g.bezierCurveTo(x - .4 * s, y + .06 * s, x - .2 * s, y - .02 * s, x, y - .02 * s); g.bezierCurveTo(x + .2 * s, y - .02 * s, x + .4 * s, y + .06 * s, x + .4 * s, y + .42 * s); };
const grade = (total, colunas, passo, f) => g => { const linhas = Math.ceil(total / colunas); for (let i = 0; i < total; i++) f(g, (i % colunas - (colunas - 1) / 2) * passo[0], (Math.floor(i / colunas) - (linhas - 1) / 2) * passo[1], i); };
const FICHAS = {
  '001': daCasa('enxame'), '005': daCasa('alarme'), '006': daCasa('filha'),
  // One real one in the middle, and around it people who never existed
  '002': traco([[g => { pessoa(g, 0, .12, 1.05); g.fill(); }, .34, .9, 0], [g => { g.setLineDash([.05, .06]); g.lineWidth = .022; for (const [x, y, s] of [[-.72, -.3, .72], [.72, -.3, .72], [-.74, .58, .72], [.74, .58, .72], [0, -.78, .6]]) { pessoa(g, x, y, s); g.stroke(); } }, .36, .75, 1]]),
  // The police file, with the witness nobody can find
  '003': traco([[g => { g.lineWidth = .03; g.strokeRect(-.66, -.95, 1.32, 1.9); for (let i = 0; i < 5; i++) { g.lineWidth = .028; linha(g, [-.48, .28 + i * .13], [i === 4 ? .02 : .48, .28 + i * .13]); } }, .42, .85, 0], [g => { g.setLineDash([.05, .06]); g.lineWidth = .026; pessoa(g, 0, -.34, .95); g.stroke(); }, .22, .95, 2]]),
  // Eighty-four days, one by one. On the last, someone gives notice
  '004': traco([[grade(84, 12, [.165, .22], (g, x, y, i) => i < 83 && disco(g, x, y, .042)), .55, .75, 1], [grade(84, 12, [.165, .22], (g, x, y, i) => i === 83 && disco(g, x, y, .07)), .05, 1, 0]]),
  // Fifty-three portraits, and not one face
  '007': traco([[grade(53, 9, [.225, .3], (g, x, y) => { g.lineWidth = .014; g.strokeRect(x - .085, y - .11, .17, .22); }), .42, .85, 0], [grade(53, 9, [.225, .3], (g, x, y) => { disco(g, x, y - .025, .028); g.beginPath(); g.arc(x, y + .095, .055, Math.PI, 0); g.fill(); }), .2, .45, 0]]),
  // Nine seconds on a clock of sixty
  '008': traco([[g => { for (let i = 0; i < 60; i++) { const a = i / 60 * VOLTA - VOLTA / 4, r = i % 5 ? .88 : .8; g.lineWidth = i % 5 ? .02 : .036; linha(g, [Math.cos(a) * r, Math.sin(a) * r], [Math.cos(a) * .97, Math.sin(a) * .97]); } }, .32, .7, 1], [g => { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, .72, -VOLTA / 4, -VOLTA / 4 + VOLTA * 9 / 60); g.closePath(); g.fill(); }, .34, 1, 2]]),
  // The stop sign, driven through
  '009': traco([[g => { const oito = r => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * VOLTA; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.stroke(); }; g.lineWidth = .06; oito(.95); g.lineWidth = .02; oito(.8); g.fillRect(-.3, -.36, .19, .72); g.fillRect(.11, -.36, .19, .72); apagar(g, () => { g.lineWidth = .2; linha(g, [-1.1, .42], [1.1, -.42]); }); }, .55, .85, 0], [g => { g.lineWidth = .03; linha(g, [-1.08, .41], [1.08, -.41]); }, .1, 1, 2]]),
  // Four real doors, and light coming out of all of them
  '010': traco([[g => { g.lineWidth = .026; for (let i = 0; i < 4; i++) { const x = -.98 + i * .52; g.strokeRect(x, -.62, .38, 1.24); g.beginPath(); g.moveTo(x, -.62); g.lineTo(x + .2, -.5); g.lineTo(x + .2, .74); g.lineTo(x, .62); g.stroke(); } }, .4, .8, 0], [g => { for (let i = 0; i < 4; i++) { const x = -.98 + i * .52; g.fillRect(x + .22, -.58, .14, 1.17); } }, .22, 1, 1], [g => { for (let i = 0; i < 4; i++) { const x = -.98 + i * .52; g.beginPath(); g.moveTo(x + .2, .64); g.lineTo(x + .38, .64); g.lineTo(x + .5, .98); g.lineTo(x + .12, .98); g.fill(); } }, .08, .35, 1]]),
  // The exam sheet, with one corner open, and three companies on the outside
  '011': traco([[g => { g.lineWidth = .032; linha(g, [-.2, .1], [-.2, .72], [-1.02, .72], [-1.02, -.72], [-.2, -.72], [-.2, -.32]); g.lineWidth = .028; for (let i = 0; i < 7; i++) linha(g, [-.88, -.54 + i * .18], [i % 3 === 1 ? -.52 : -.36, -.54 + i * .18]); }, .34, .8, 0], [g => { g.lineWidth = .016; for (const y of [-.66, .02, .7]) for (const o of [-.03, 0, .03]) { g.beginPath(); g.moveTo(-.3, -.1 + o); g.bezierCurveTo(.12, -.1 + o, .1, y + o, .58, y + o); g.stroke(); } }, .16, .95, 2], [g => { for (const y of [-.66, .02, .7]) { g.lineWidth = .026; g.strokeRect(.62, y - .23, .4, .46); for (let i = 0; i < 6; i++) g.fillRect(.69 + (i % 3) * .1, y - .13 + Math.floor(i / 3) * .15, .055, .08); } }, .24, .85, 1]]),
  // The board, so full of messages that the board cannot be seen
  '012': traco([[(g, s) => { g.lineWidth = .014; for (let i = 0; i < 150; i++) { const x = (s() - .5) * 1.75, y = (s() - .5) * 1.4, w = .15 + .12 * s(), h = .1 + .08 * s(); g.save(); g.translate(x, y); g.rotate((s() - .5) * .5); apagar(g, () => g.fillRect(-w / 2, -h / 2, w, h)); g.strokeRect(-w / 2, -h / 2, w, h); linha(g, [-w * .32, -h * .12], [w * .32, -h * .12]); linha(g, [-w * .32, h * .16], [w * .12, h * .16]); g.restore(); } }, .64, .75, 1], [g => { g.lineWidth = .036; g.strokeRect(-1.02, -.86, 2.04, 1.72); }, .12, .8, 0]]),
  // Boxes that never stop arriving
  '013': traco([[(g, s) => { for (let i = 0; i < 420; i++) { const y = -1.05 + 2.1 * Math.sqrt(s()), x = (s() - .5) * (1 + (y + 1) * .55), t = .03 + .045 * s(); g.lineWidth = .012; g.save(); g.translate(x, y); g.rotate(s() * 1.5); g.strokeRect(-t, -t, t * 2, t * 2); linha(g, [-t, 0], [t, 0]); g.restore(); } }, .74, .8, 2]])
};
// They got away: thirteen streaks, one per case, leaving from the same place
FICHAS.lista = traco([[g => { for (let i = 0; i < 13; i++) { const a = i / 13 * VOLTA + .35, r = .5 + .42 * ((i * 5) % 13) / 13; for (let q = 0; q < 26; q++) { const u = q / 26, k = a + .5 * (1 - u); g.globalAlpha = 1; g.lineWidth = .004 + .012 * u; linha(g, [Math.cos(k) * r * (.22 + .78 * u), Math.sin(k) * r * (.22 + .78 * u)], [Math.cos(a + .5 * (1 - u - 1 / 26)) * r * (.22 + .78 * (u + 1 / 26)), Math.sin(a + .5 * (1 - u - 1 / 26)) * r * (.22 + .78 * (u + 1 / 26))]); } } }, .2, .6, 2], [g => { for (let i = 0; i < 13; i++) { const a = i / 13 * VOLTA + .35, r = .5 + .42 * ((i * 5) % 13) / 13; disco(g, Math.cos(a) * r, Math.sin(a) * r, .017); } }, .07, 1, 2]], { vao: 1, lado: 900, poeira: .16, cor: 0 });
// Where people read from right to left, the text changes sides and the drawing flips with it (casos.css). The clock does not flip: it only changes place
export const doOutroLado = globalThis.document?.documentElement.dir === 'rtl', noRelogio = (l, h) => { const [x, y, r] = naFicha(l, h); return [doOutroLado ? l - x : x, y, r]; };
const naFicha = (l, h) => largo(l) ? [l * .74, h * .5, Math.min(l * .2, h * .38)] : [l * .5, h * .5, Math.min(l * .4, h * .42)];
export const CASOS = Object.fromEntries(Object.entries(FICHAS).map(([id, pontos]) => [id, { pontos, lugar: id === 'lista' ? (l, h) => largo(l) ? [l * .46, h * .5, l * .5] : [l * .5, h * .42, l * .95] : id === '008' ? noRelogio : naFicha, anda: id === 'lista' ? 1.12 : 1.05, forte: 1.1 }]));

// ---------- The door ----------
// Loose: a restless light, with nothing around it. Surrounded: three rings of people close in
const solta = traco([[(g, s) => { for (let i = 0; i < 70; i++) { const a = s() * VOLTA, r = .16 + .5 * s() ** 1.5; g.lineWidth = .012; linha(g, [Math.cos(a) * .1, Math.sin(a) * .1], [Math.cos(a + .3) * r, Math.sin(a + .3) * r]); } disco(g, 0, 0, .13); }, .3, .95, 2]], { poeira: .32, cor: 0 });
const anel = (g, r, w) => { g.lineWidth = w; g.beginPath(); for (let i = 0; i < 6; i++) { const a = (60 * i - 90) * Math.PI / 180; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.stroke(); };
export const PORTA = {
  solta: { pontos: solta, lugar: naFicha, dur: 1.4 },
  cercada: { pontos: traco([[g => { anel(g, 1, .06); anel(g, .74, .036); anel(g, .48, .022); }, .72, .95, 0], [g => disco(g, 0, 0, .13), .16, .95, 2]], { poeira: .1, cor: 0 }), lugar: naFicha, dur: 1.7, espalha: .6, forte: 1.15 }
};
