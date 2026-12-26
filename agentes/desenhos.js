// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Gate 7, in points of light. One rule of color tells the story: the world is cold, and only two things are warm, the backpack and whoever is an agent.
// No face appears: not of the man who took the boy, nor of the woman who found him.
import { traco, apagar, linha, disco, largo, naSala, doOutroLado } from '../casos/desenhos.js';
const AMPLO = { vao: 2.4, lado: 900, poeira: .03 }, MOCHILA = 0, FRIO = 1, ALERTA = 2;
const caixa = (g, x, y, w, h, r = 0) => { g.beginPath(); g.roundRect(x, y, w, h, r); }, forma = (g, ...p) => { g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); g.fill(); };
/** People standing. (x, y) is where they step, s is the height */
const adulto = (g, x, y, s) => { disco(g, x, y - .9 * s, .083 * s); caixa(g, x - .145 * s, y - .795 * s, .29 * s, .42 * s, .1 * s); g.fill(); for (const d of [-.115, .015]) { caixa(g, x + d * s, y - .46 * s, .1 * s, .46 * s, .035 * s); g.fill(); } };
const menino = (g, x, y, s) => { disco(g, x, y - .84 * s, .14 * s); caixa(g, x - .17 * s, y - .69 * s, .34 * s, .4 * s, .1 * s); g.fill(); for (const d of [-.14, .02]) { caixa(g, x + d * s, y - .35 * s, .12 * s, .35 * s, .04 * s); g.fill(); } };
const mochila = (g, x, y, s) => { caixa(g, x - .3 * s, y - .34 * s, .6 * s, .72 * s, .16 * s); g.fill(); g.lineWidth = .07 * s; g.beginPath(); g.arc(x, y - .36 * s, .13 * s, Math.PI, 0); g.stroke(); apagar(g, () => { g.lineWidth = .045 * s; caixa(g, x - .19 * s, y + .04 * s, .38 * s, .24 * s, .05 * s); g.stroke(); linha(g, [x - .3 * s, y - .1 * s], [x + .3 * s, y - .1 * s]); }); };
const bone = (g, x, y, s) => { g.beginPath(); g.arc(x, y - .915 * s, .098 * s, Math.PI, 0); g.closePath(); g.fill(); caixa(g, x + .02 * s, y - .935 * s, .17 * s, .03 * s, .015 * s); g.fill(); };
const quepe = (g, x, y, s) => { forma(g, [x - .12 * s, y - .97 * s], [x + .12 * s, y - .97 * s], [x + .085 * s, y - .925 * s], [x - .085 * s, y - .925 * s]); };
const esfregao = (g, x, y, s) => { g.lineWidth = .024 * s; linha(g, [x, y - .92 * s], [x + .05 * s, y - .1 * s]); forma(g, [x - .03 * s, y - .12 * s], [x + .13 * s, y - .12 * s], [x + .17 * s, y], [x - .07 * s, y]); };
/** Only the outline: someone nobody knows yet */
const beirada = (g, f, w = .02) => { f(); const x = g.getImageData(0, 0, g.canvas.width, g.canvas.height), l = g.canvas.width, d = x.data, dentro = new Uint8Array(l * l), r = Math.max(1, Math.round(w * l / 4.8)); for (let i = 0; i < l * l; i++) dentro[i] = d[i * 4 + 3] > 90; for (let i = 0; i < l * l; i++) if (dentro[i] && [r, -r, r * l, -r * l].every(q => dentro[i + q])) d[i * 4 + 3] = 0; g.putImageData(x, 0, 0); };
/** The number of the gate reads the same in every language: where the drawing flips with the text, it flips first */
const sete = (g, x, y, s) => { g.save(); g.translate(x, y); if (doOutroLado) g.scale(-1, 1); g.lineWidth = .15 * s; linha(g, [-.3 * s, -.42 * s], [.3 * s, -.42 * s], [-.08 * s, .46 * s]); g.restore(); };
const cantos = (g, x, y, w, h, t = .09) => { for (const [a, b, p, q] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) linha(g, [a + p * t, b], [a, b], [a, b + q * t]); };

// ---------- 14:12: the school gate, and in its light a hole the size of a boy ----------
const falta = g => menino(g, 0, .74, .78);
const escola = traco([
  [g => { g.lineWidth = .018; g.strokeRect(-1.12, -.62, 2.24, 1.14); linha(g, [-1.22, -.62], [0, -1.08], [1.22, -.62]); g.beginPath(); g.arc(0, -.78, .1, 0, 7); g.stroke(); linha(g, [0, -.84], [0, -.78], [.05, -.75]); for (const x of [-.94, -.62, .4, .72]) for (const y of [-.42, .02]) { g.strokeRect(x, y, .22, .28); linha(g, [x + .11, y], [x + .11, y + .28]); } }, .2, .5, FRIO],
  [g => { g.lineWidth = .035; g.beginPath(); g.moveTo(-.31, .52); g.lineTo(-.31, -.2); g.arc(0, -.2, .31, Math.PI, 0); g.lineTo(.31, .52); g.stroke(); }, .08, .9, FRIO],
  [g => { g.beginPath(); g.moveTo(-.28, .52); g.lineTo(-.28, -.2); g.arc(0, -.2, .28, Math.PI, 0); g.lineTo(.28, .52); g.fill(); apagar(g, () => falta(g)); }, .34, .92, FRIO],
  [g => { forma(g, [-.28, .53], [.28, .53], [.78, 1.12], [-.78, 1.12]); apagar(g, () => falta(g)); }, .2, .5, FRIO],
  [g => beirada(g, () => falta(g), .012), .05, .95, ALERTA]
], AMPLO);

// ---------- 14:16: the camera on the corner. Three things marked, and none is a face ----------
const carro = g => { g.beginPath(); g.moveTo(.36, .42); g.lineTo(.36, .22); g.bezierCurveTo(.4, .14, .5, .13, .58, .12); g.lineTo(.7, -.06); g.lineTo(1.0, -.06); g.lineTo(1.12, .12); g.lineTo(1.2, .16); g.lineTo(1.2, .42); g.closePath(); };
const camera = traco([
  [g => { g.lineWidth = .02; caixa(g, -1.32, -.84, 2.68, 1.62, .05); g.stroke(); g.lineWidth = .01; for (let y = -.74; y < .74; y += .105) linha(g, [-1.26, y], [1.3, y]); apagar(g, () => { adulto(g, -.72, .5, 1.1); bone(g, -.72, .5, 1.1); menino(g, -.2, .5, .62); carro(g); g.fill(); }); }, .18, .24, FRIO],
  [g => { linha(g, [-1.3, .5], [1.34, .5]); adulto(g, -.72, .5, 1.1); apagar(g, () => disco(g, -.72, -.49, .096)); }, .2, .55, FRIO],
  [g => { bone(g, -.72, .5, 1.1); }, .08, 1, FRIO],
  [g => { carro(g); g.fill(); apagar(g, () => { forma(g, [.65, .1], [.73, -.01], [.83, -.01], [.83, .1]); forma(g, [.87, .1], [.87, -.01], [.98, -.01], [1.06, .1]); for (const x of [.55, 1.02]) disco(g, x, .42, .1); }); for (const x of [.55, 1.02]) disco(g, x, .42, .065); }, .18, .55, FRIO],
  [g => menino(g, -.2, .5, .62), .08, .4, FRIO],
  [g => mochila(g, -.2, .2, .34), .1, 1.15, MOCHILA],
  [g => { g.lineWidth = .02; cantos(g, -.9, -.69, .44, .25, .07); cantos(g, .28, -.16, 1, .7); cantos(g, -.4, .0, .4, .4); }, .08, 1, ALERTA]
], AMPLO);

// ---------- 14:19: everyone alike, and four phones that light up ----------
const QUATRO = [[-.8, .62, 1], [-.22, .36, .84], [.38, .72, 1.06], [.92, .4, .86]], TELEFONE = ([x, y, s]) => [x + .17 * s, y - .52 * s];
const gente = (g, s) => { for (const [y, t, passo] of [[-.04, .5, .2], [.2, .66, .27], [.46, .84, .35], [.8, 1.04, .44]]) for (let x = -1.12; x < 1.75; x += passo) { const a = x + (s() - .5) * passo * .5, b = t * (.92 + .14 * s()); if (QUATRO.some(q => Math.abs(q[0] - a) < .2 && Math.abs(q[1] - y) < .34)) continue; apagar(g, () => adulto(g, a, y + .012, b * 1.07)); adulto(g, a, y, b); } };
const osQuatro = (g, f = () => {}) => QUATRO.forEach(([x, y, s], i) => { adulto(g, x, y, s); if (i === 3) quepe(g, x, y, s); g.lineWidth = .075 * s; linha(g, [x + .1 * s, y - .72 * s], [x + .19 * s, y - .6 * s], TELEFONE([x, y, s])); f(x, y, s); });
const saguao = traco([
  [g => { g.lineWidth = .012; for (let x = -1.8; x <= 1.8; x += .45) linha(g, [x, -1.05], [x, -.46]); linha(g, [-1.9, -1.05], [1.9, -1.05]); linha(g, [-1.9, -.46], [1.9, -.46]); g.save(); g.translate(.32, -.74); g.lineWidth = .02; g.beginPath(); g.ellipse(0, 0, .5, .062, 0, 0, 7); g.fill(); forma(g, [-.46, -.02], [-.6, -.24], [-.48, -.24], [-.3, -.04]); forma(g, [-.05, .02], [-.22, .2], [-.1, .2], [.16, .02]); g.restore(); }, .1, .5, FRIO],
  [(g, s) => { gente(g, s); apagar(g, () => { g.shadowColor = '#fff'; g.shadowBlur = 16; osQuatro(g); osQuatro(g); g.shadowBlur = 0; }); }, .5, .34, FRIO], [g => osQuatro(g), .28, .95, MOCHILA]
], AMPLO);

// ---------- 14:20: the gear, four pieces on a bench ----------
const LUGARES = [[-.62, -.5], [.62, -.5], [-.62, .5], [.62, .5]], bancada = g => { g.lineWidth = .016; for (const [x, y] of LUGARES) { caixa(g, x - .54, y - .42, 1.08, .84, .07); g.stroke(); } };
const equipamento = traco([
  [bancada, .12, .55, FRIO], [g => { g.lineWidth = .026; for (const [x, y] of LUGARES) cantos(g, x - .54, y - .42, 1.08, .84, .13); }, .07, 1, MOCHILA],
  [g => mochila(g, ...LUGARES[0], .74), .24, 1.1, MOCHILA],
  // The map of the gates: the corridor, the arms, and one gate lit
  [g => { g.save(); g.translate(...LUGARES[1]); g.lineWidth = .05; linha(g, [-.42, .22], [.42, .22]); g.lineWidth = .03; for (const x of [-.3, -.1, .1, .3]) { linha(g, [x, .22], [x, -.12]); for (const y of [-.12, .06]) { linha(g, [x - .055, y], [x + .055, y]); } } g.restore(); }, .14, .8, FRIO], [g => { const [x, y] = LUGARES[1]; g.lineWidth = .022; disco(g, x + .3, y - .15, .05); for (const r of [.1]) { g.beginPath(); g.arc(x + .3, y - .15, r, 0, 7); g.stroke(); } }, .05, 1.1, MOCHILA],
  // The partner: another person like you, and neither knows the name of the other
  [g => { const [x, y] = LUGARES[2]; adulto(g, x - .17, y + .34, .68); }, .1, .5, FRIO], [g => { const [x, y] = LUGARES[2]; adulto(g, x + .17, y + .34, .68); quepe(g, x + .17, y + .34, .68); }, .12, .95, MOCHILA],
  // The direct line: one side, the other, and nothing in between
  [g => { const [x, y] = LUGARES[3]; for (const d of [-1, 1]) { caixa(g, x + d * .34 - .085, y - .15, .17, .3, .035); g.lineWidth = .026; g.stroke(); disco(g, x + d * .34, y + .1, .013); } g.lineWidth = .02; linha(g, [x - .22, y], [x + .22, y]); for (const [r, a] of [[.07, .5], [.13, .45]]) for (const d of [0, Math.PI]) { g.beginPath(); g.arc(x + (d ? .2 : -.2), y, r, d - a, d + a); g.stroke(); } }, .12, .95, FRIO]
], AMPLO);

// ---------- The gate ----------
const portal = (g, f) => { g.lineWidth = .026; g.strokeRect(-.5, -.42, 1, 1.02); g.lineWidth = .014; linha(g, [-1.9, .6], [-.5, .6]); linha(g, [.5, .6], [1.9, .6]); caixa(g, -.34, -1.06, .68, .54, .05); g.stroke(); for (const x of [-1.5, -1.12, -.74, .74, 1.12, 1.5]) linha(g, [x, -.9], [x, .6]); linha(g, [-1.9, -.9], [-.74, -.9]); linha(g, [.74, -.9], [1.9, -.9]); f && apagar(g, () => f(g)); };
const luzDaPorta = f => g => { g.fillRect(-.48, -.4, .96, 1); f && apagar(g, () => f(g)); }, brilhoNoChao = f => g => { forma(g, [-.48, .62], [.48, .62], [.95, 1.18], [-.95, 1.18]); f && apagar(g, () => f(g)); };
const placa = [g => sete(g, 0, -.79, .42), .12, 1.12, FRIO];
const vazio = traco([[g => portal(g), .22, .5, FRIO], placa, [luzDaPorta(), .3, .42, FRIO], [brilhoNoChao(), .16, .26, FRIO], [g => esfregao(g, -.92, .92, 1.0), .05, .95, MOCHILA], [g => { forma(g, [-.72, .74], [-.46, .74], [-.5, .96], [-.68, .96]); g.lineWidth = .014; g.beginPath(); g.arc(-.59, .74, .13, Math.PI, 0); g.stroke(); }, .05, .6, MOCHILA]], AMPLO);
// 14:41: the backpack in the middle. On either side, the one who saw and the one who confirmed. The police close the door
const levou = g => { adulto(g, -.14, .8, 1.12); bone(g, -.14, .8, 1.12); g.lineWidth = .07; linha(g, [0, .14], [.13, .38]); }, ele = g => menino(g, .24, .82, .68), guardas = g => { for (const x of [-.6, .64]) { adulto(g, x, .74, 1.12); quepe(g, x, .74, 1.12); } };
const quemViu = g => { adulto(g, -1.1, .98, 1.18); esfregao(g, -.86, .98, 1.18); }, quemConfirma = g => { adulto(g, 1.06, .98, 1.18); quepe(g, 1.06, .98, 1.18); }, todos = g => { levou(g); ele(g); guardas(g); quemViu(g); quemConfirma(g); };
const portao = traco([
  [g => portal(g, todos), .1, .4, FRIO], [placa[0], .07, 1.12, FRIO], [luzDaPorta(todos), .2, .5, FRIO], [brilhoNoChao(todos), .08, .24, FRIO],
  [g => { beirada(g, () => levou(g), .016); }, .06, .8, ALERTA], [ele, .06, .5, FRIO], [g => mochila(g, .24, .5, .38), .12, 1.25, MOCHILA],
  [guardas, .15, .85, FRIO], [g => { quemViu(g); quemConfirma(g); }, .2, .98, MOCHILA]
], AMPLO);

// ---------- 15:30: the arms of the mother ----------
const mae = g => { disco(g, -.2, -.52, .235); g.beginPath(); g.ellipse(-.36, -.56, .2, .27, .35, 0, 7); g.fill(); g.beginPath(); g.moveTo(-.28, -.34); g.bezierCurveTo(-.62, -.24, -.86, .06, -.92, 1); g.lineTo(.62, 1); g.bezierCurveTo(.6, .4, .3, -.1, -.04, -.32); g.closePath(); g.fill(); };
const filho = g => { disco(g, .2, -.16, .185); g.beginPath(); g.moveTo(.06, .0); g.bezierCurveTo(-.12, .16, -.2, .5, .02, .66); g.bezierCurveTo(.3, .8, .7, .72, .86, .6); g.bezierCurveTo(.92, .46, .74, .42, .56, .4); g.bezierCurveTo(.5, .2, .42, .04, .3, -.02); g.closePath(); g.fill(); };
const braco = g => { g.lineWidth = .15; g.beginPath(); g.moveTo(-.66, .24); g.bezierCurveTo(-.62, .78, -.1, .9, .5, .66); g.stroke(); };
const colo = traco([
  [g => { mae(g); apagar(g, () => { filho(g); g.lineWidth = .05; filho(g); g.stroke(); }); }, .36, .4, MOCHILA], [g => { beirada(g, () => mae(g), .018); apagar(g, () => { filho(g); g.fillRect(-1, .92, 2, .2); }); }, .1, .95, MOCHILA],
  [g => { filho(g); apagar(g, () => { g.lineWidth = .2; g.beginPath(); g.moveTo(-.66, .24); g.bezierCurveTo(-.62, .78, -.1, .9, .5, .66); g.stroke(); }); }, .24, .75, .5], [g => braco(g), .14, .8, MOCHILA]
], { ...AMPLO, vao: 2, poeira: .045, cor: 0 });

// ---------- The woman who wrings the cloth ----------
const mulher = g => { disco(g, 0, -.68, .135); disco(g, .02, -.83, .062); g.beginPath(); g.moveTo(-.07, -.54); g.bezierCurveTo(-.3, -.5, -.3, -.34, -.27, -.06); g.lineTo(-.33, .62); g.lineTo(.33, .62); g.lineTo(.27, -.06); g.bezierCurveTo(.3, -.34, .3, -.5, .07, -.54); g.closePath(); g.fill(); for (const x of [-.17, .07]) { caixa(g, x, .6, .1, .3, .03); g.fill(); } };
const bracos = g => { g.lineWidth = .09; for (const d of [-1, 1]) linha(g, [d * .24, -.42], [d * .37, -.12], [d * .15, .04]); }, pano = g => { g.lineWidth = .05; for (const f of [0, Math.PI]) { g.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30; g[i ? 'lineTo' : 'moveTo'](-.16 + .32 * u, .05 + .035 * Math.sin(u * 15 + f) + .03 * Math.sin(u * Math.PI)); } g.stroke(); } };
const balde = g => forma(g, [-.26, .5], [.26, .5], [.2, .9], [-.2, .9]);
const limpa = traco([
  [g => { g.save(); g.translate(1.02, -.42); g.scale(.4, .4); portal(g); g.restore(); }, .1, .4, FRIO], [g => sete(g, 1.02, -.74, .19), .05, 1, FRIO], [g => { g.save(); g.translate(1.02, -.42); g.scale(.4, .4); g.fillRect(-.48, -.4, .96, 1); g.restore(); }, .06, .34, FRIO],
  [g => { mulher(g); apagar(g, () => { g.shadowColor = '#fff'; g.shadowBlur = 14; bracos(g); bracos(g); g.shadowBlur = 0; pano(g); balde(g); }); }, .33, .55, MOCHILA], [g => { beirada(g, () => { mulher(g); }, .014); apagar(g, () => { balde(g); g.lineWidth = .15; for (const d of [-1, 1]) linha(g, [d * .26, -.4], [d * .37, -.12], [d * .15, .04]); }); }, .08, .9, MOCHILA], [g => { bracos(g); apagar(g, () => pano(g)); }, .1, .85, MOCHILA], [pano, .06, 1.15, FRIO],
  [(g, s) => { for (let i = 0; i < 9; i++) disco(g, -.1 + .2 * s(), .14 + i * .042, .011); }, .02, 1.1, FRIO], [g => { balde(g); }, .09, .5, FRIO],
  [g => { g.beginPath(); g.ellipse(0, .98, 1.1, .1, 0, 0, 7); g.fill(); }, .09, .2, FRIO]
], AMPLO);

// ---------- A single light. It becomes the phone of whoever is reading ----------
const uma = traco([[g => disco(g, 0, .34, .035), .035, .9, 0]], { ...AMPLO, poeira: 0, cor: 0 });
// The phone is ringing: at the sides on a wide screen, above and below on a phone
const onda = (deitada, aneis) => traco(aneis.map(([raios, parte, luz, w]) => [g => { g.lineWidth = w; for (const [r, a] of raios) for (const d of deitada ? [-Math.PI / 2, Math.PI / 2] : [0, Math.PI]) { g.beginPath(); g.ellipse(0, 0, r, r * (deitada ? 1 : .92), 0, d - a, d + a); g.stroke(); } }, parte, luz, 0]), { ...AMPLO, poeira: .05, cor: 0 });
const dosLados = onda(false, [[[[.98, .62], [1.2, .56], [1.44, .5]], .42, .9, .02], [[[1.72, .46], [2.02, .42]], .16, .45, .012]]), emCima = onda(true, [[[[1.12, .5], [1.28, .46], [1.45, .42]], .42, .9, .02], [[[1.64, .38], [1.84, .34]], .16, .45, .012]]);
const ondas = (...x) => (innerWidth > 900 ? dosLados : emCima)(...x);
// Accepted: the case of gear opens, and light comes out of it
const aberto = traco([
  [g => { g.lineWidth = .035; caixa(g, -.95, .34, 1.9, .56, .06); g.stroke(); g.beginPath(); g.moveTo(-.95, .34); g.lineTo(-.82, -.42); g.lineTo(.82, -.42); g.lineTo(.95, .34); g.stroke(); caixa(g, -.16, .56, .32, .12, .03); g.stroke(); }, .22, .95, 0],
  [g => { for (let i = 0; i < 15; i++) { const a = -Math.PI / 2 + (i - 7) * .17; g.lineWidth = .012 + .012 * (i % 3); linha(g, [Math.cos(a) * .5, .3 + Math.sin(a) * .5], [Math.cos(a) * 2.6, .3 + Math.sin(a) * 2.6]); } }, .34, .6, 0], [g => { forma(g, [-.9, .32], [.9, .32], [.78, -.38], [-.78, -.38]); }, .3, .8, 0]
], { ...AMPLO, poeira: .08, cor: 0 });

const noMeio = (l, h) => largo(l) ? [l * .5, h * .47, Math.min(l * .2, h * .36)] : [l * .5, h * .46, Math.min(l * .52, h * .3)], perto = (dx, dy, z) => (l, h) => { const [x, y, r] = naSala(l, h); return [largo(l) ? x + l * dx : x, y + h * dy, r * z]; };
export const AGENTES = {
  capa: { pontos: vazio, lugar: (l, h) => largo(l) ? perto(0, .02, .95)(l, h) : [l * .5, h * .2, Math.min(l * .4, h * .165)], dur: 2, anda: 1.06 },
  escola: { pontos: escola, lugar: naSala, dur: 2.2, anda: 1.09 },
  camera: { pontos: camera, lugar: perto(0, .02, .82), dur: 2, anda: 1.03 },
  telefones: { pontos: saguao, lugar: perto(0, .04, .9), dur: 2.2, anda: 1.04, acendem: QUATRO.map((q, i) => [...TELEFONE(q), 1.5 + i * .55]) },
  equipamento: { pontos: equipamento, lugar: perto(0, .02, .86), dur: 2, anda: 1.03 },
  portao: { pontos: portao, lugar: perto(0, 0, .88), dur: 2.4, anda: 1.05 },
  colo: { pontos: colo, lugar: perto(0, .02, 1), dur: 2.8, anda: 1.05 },
  pano: { pontos: limpa, lugar: perto(-.015, .02, 1), dur: 2.6, anda: 1.04 },
  nove: { pontos: uma, lugar: noMeio, dur: 2.6, espalha: .8 },
  chamado: { pontos: ondas, lugar: noMeio, dur: 1.6, espalha: .2, anda: 1.05 },
  aberto: { pontos: aberto, lugar: (l, h) => { const [x, y, r] = noMeio(l, h); return [x, y, largo(l) ? r : r * .82]; }, dur: 1.5, espalha: .2, anda: 1.12, forte: 1.2 }
};
