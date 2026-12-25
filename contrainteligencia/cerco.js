// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// How an attack on the house is stopped: five nested layers. An illustration with made-up attacks, which also shows the layer that fails.
import { ilustrar, COR, prende, rampa, entre } from '../teia/ilustra.js';
const { ouro: OURO, ceu: CEU, marfim: MARFIM, suave: SUAVE, atencao: ATENCAO } = COR, RAIO = [1, .83, .66, .49, .32], LADO = Math.sqrt(3) / 2;
const some = (t, a, b, c, d) => rampa(t, a, b) * (1 - rampa(t, c, d)), chega = i => 1.5 + i * 2, decide = i => chega(i) + .9;
function casa(P, m, t) {
  P.brilho(m.x, m.y, m.R * 1.5, '#2a5fc9', .45); RAIO.forEach((r, i) => { P.hex(m.x, m.y, m.R * r); P.enche('rgb(42 95 201 / .07)').risca(`rgb(134 177 255 / ${.32 + i * .05})`, 1.6); });
  P.brilho(m.x, m.y, m.R * .34, '#e9cf72', .7 + .1 * Math.sin(t * 1.4)); P.hex(m.x, m.y, m.R * .13).enche(OURO);
}
const numero = (P, n, x, y, r, { fundo, borda = 'rgb(134 177 255 / .7)', cor = MARFIM }) => { P.hex(x, y, r).enche(fundo ?? '#101c3e').risca(borda, 1.4); P.rotulo(String(n), x, y + .8, { cor, tam: r * 1.25, peso: 700 }); };
const ATACA = [
  (P, x, y, k, mau) => { P.caixa(x, y, 32 * k, 42 * k, 4 * k).enche('#e9e6de'); for (let i = 0; i < 3; i++) P.linha(x - 10 * k, y + (-13 + i * 6) * k, x + (i === 1 ? 4 : 10) * k, y + (-13 + i * 6) * k).risca('#5a6480', 2 * k); P.linha(x - 10 * k, y + 5 * k, x + 10 * k, y + 5 * k).risca(mau, 3 * k); for (let i = 0; i < 9; i++) P.linha(x + (-10 + i * 2.5) * k, y + 11 * k, x + (-10 + i * 2.5) * k, y + 17 * k).risca('#5a6480', (i % 3 ? 1 : 1.8) * k); },
  (P, x, y, k, mau, t) => { P.roda(x, y, 21 * k).enche('#1a1522').risca(mau, 2 * k); for (let i = -3; i <= 3; i++) { const a = (4 + 9 * Math.abs(Math.sin(t * 5 + i * 1.3)) * (1 - Math.abs(i) * .16)) * k; P.g.lineCap = 'round'; P.linha(x + i * 4.6 * k, y - a, x + i * 4.6 * k, y + a).risca(mau, 2.3 * k); } },
  (P, x, y, k, mau, t, visto) => { P.gente(x, y, 44 * k, { cabeca: visto ? mau : OURO }); }
];
function janela(P, x, y, k, cor) { P.caixa(x, y, 84 * k, 58 * k, 6 * k).enche('#141b30').risca(cor, 2 * k); P.linha(x - 42 * k, y - 17 * k, x + 42 * k, y - 17 * k).risca(cor, 1.3 * k); for (let i = 0; i < 3; i++) P.roda(x + (-35 + i * 7) * k, y - 23 * k, 2 * k).enche(cor); P.hex(x, y - 1 * k, 10 * k).risca(cor, 2.2 * k); P.hex(x, y - 1 * k, 4 * k).enche(cor); P.caixa(x, y + 18 * k, 34 * k, 8 * k, 3 * k).enche(cor); }

function legenda(P, q, linhas) {
  const vira = q.e && document.dir === 'rtl', lado = vira ? -1 : 1, alinha = vira ? 'right' : 'left', x = q.e ? -158 * lado : 146, y0 = q.e ? 61 : -134 + (5 - linhas.length) * 33, salto = q.e ? (linhas.length > 3 ? 22.5 : 28) : 66;
  linhas.forEach(([nome, texto, k, tom], i) => {
    const y = y0 + i * salto, cor = [OURO, ATENCAO, CEU][tom] ?? SUAVE, n = i + 1; numero(P, n, x, y, q.e ? 9 : 12, k > .5 ? { fundo: cor, borda: cor, cor: '#0b1222' } : {});
    if (q.e) { P.rotulo(nome, x + 16 * lado, y + .5, { alinha, cor: k > .5 ? MARFIM : SUAVE }); if (k > 0) P.com(k, () => P.rotulo(texto, x + (24 + P.mede(nome)) * lado, y + .5, { alinha, cor, tam: Math.min(14.5, 14.5 * (298 - P.mede(nome)) / P.mede(texto)), peso: 500 })); }
    else { P.rotulo(nome, x + 21, y - (k > .5 ? 9 : 0), { alinha: 'left', tam: 15.5, cor: k > .5 ? MARFIM : SUAVE }); if (k > 0) P.com(k, () => P.rotulo(texto, x + 21, y + 9, { alinha: 'left', cor, tam: 13.5, largo: 146 })); }
  });
}
function historia(s) {
  const n = [4, 2, 5][s], ultimo = decide(n - 1);
  return {
    dura: ultimo + 2.6, parado: ultimo + 1.2, modelo: q => ({ x: q.e ? 34 : -72, y: q.e ? -58 : 0, R: q.e ? 100 : 184 }),
    atores(P, q, m) {
      const ev = q.T.eventos[s], quieto = q.T.camadas.map(c => [c, '', 0]), k = q.e ? .66 : 1, folga = q.e ? 20 : 30; let x = q.e ? -158 : -290, parou = 0;
      ev.forEach(([c, tipo, texto], i) => {
        const d = decide(i), r = m.R * RAIO[c], k1 = rampa(q.t, d, d + .3); quieto[c] = [q.T.camadas[c], texto, k1, tipo === 1 ? 1 : tipo === 0 ? 0 : 2];
        if (tipo === 2) { const p = rampa(q.t, chega(i), d + .4); if (p > 0) { const cantos = Array.from({ length: 7 }, (_, j) => { const a = -Math.PI / 2 + j * Math.PI / 3; return [m.x + Math.cos(a) * r, m.y + Math.sin(a) * r]; }), l = [...cantos[0]]; for (let j = 0; j < 6; j++) { const f = prende(p * 6 - j); if (f > 0) l.push(entre(cantos[j][0], cantos[j + 1][0], f), entre(cantos[j][1], cantos[j + 1][1], f)); } P.linha(...l).risca(CEU, q.e ? 2.4 : 3.2); if (p < 1) P.brilho(l.at(-2), l.at(-1), 12, CEU); } return; }
        const alvo = m.x - r * LADO - folga, vem = rampa(q.t, i ? decide(i - 1) + .15 : .2, chega(i)); x = entre(x, alvo, vem); const toca = some(q.t, chega(i) - .1, chega(i), d + .5, d + 1.1);
        if (toca > 0) P.com(toca, () => { P.hex(m.x, m.y, r).risca(tipo ? ATENCAO : OURO, q.e ? 2.4 : 3); }); if (tipo === 1 && k1 > 0) P.com(k1, () => { const X = m.x - r * LADO, a = q.e ? 12 : 21; P.linha(X, m.y - a, X, m.y + a).risca('#0b1733', q.e ? 4 : 6); for (const l of [-1, 1]) P.linha(X, m.y + a * l, X + a * .55, m.y + a * 1.5 * l).risca(ATENCAO, q.e ? 2 : 2.6); });
        if (tipo === 0) { parou = k1; if (k1 > 0) P.com(k1, () => { P.hex(m.x, m.y, r).risca(OURO, q.e ? 3 : 4.2); P.brilho(m.x - r * LADO, m.y, q.e ? 34 : 58, OURO, .75 - .2 * rampa(q.t, d, d + 1.5)); }); }
      });
      const recua = parou * (q.e ? 9 : 15); P.com(rampa(q.t, 0, .4) * (1 - parou * .25), () => ATACA[s](P, x - recua, m.y, k, ATENCAO, parou ? 0 : q.t, parou > .3)); if (parou > 0) P.com(parou, () => P.xis(x - recua + 17 * k, m.y - 21 * k, q.e ? 8 : 11));
      RAIO.forEach((r, i) => numero(P, i + 1, m.x + m.R * r * LADO, m.y - m.R * r * .5, q.e ? 7.5 : 10.5, quieto[i][2] > .5 ? { fundo: [OURO, ATENCAO, CEU][quieto[i][3]], borda: [OURO, ATENCAO, CEU][quieto[i][3]], cor: '#0b1222' } : {})); legenda(P, q, quieto);
    }
  };
}
const fora = {
  dura: 11, parado: 9.4, modelo: q => q.e ? { x: 88, y: -66, R: 74 } : { x: 8, y: -34, R: 116 },
  atores(P, q, m) {
    const [jx, jy, k] = q.e ? [-88, -112, .84] : [-222, -84, 1.16], pes = (q.e ? [[-128, 0], [-88, 8], [-48, 0]] : [[-282, 108], [-222, 122], [-162, 108]]), achou = rampa(q.t, 2.6, 3), avisa = rampa(q.t, 4.4, 5.4), entrega = rampa(q.t, 6.6, 7.7), borda = m.x - m.R * LADO;
    pes.forEach(([x, y], i) => { const pede = some(q.t, .6 + i * .15, 1 + i * .15, 5, 5.5); if (pede > 0) P.com(pede, () => P.pontilha(() => P.linha(jx + (x - jx) * .16, jy + 36 * k, x, y - (q.e ? 18 : 26)).risca(ATENCAO, 1.8))); });
    const olha = some(q.t, 1.4, 1.9, 4, 4.4), vai = Math.sin(q.t * 2.4) * (1 - achou) * 34; if (olha > 0) P.com(olha * .5, () => { P.linha(borda, m.y, jx + 42 * k, jy - 34 * k + vai, jx + 42 * k, jy + 34 * k + vai); P.g.closePath(); P.enche('rgb(233 207 114 / .42)'); }); if (olha > 0) P.com(olha, () => P.hex(m.x, m.y, m.R).risca(OURO, 3));
    janela(P, jx, jy, k, achou > .5 ? ATENCAO : SUAVE); P.rotulo(q.T.falso, jx, jy - 42 * k, { cor: achou > .5 ? ATENCAO : SUAVE, tam: q.e ? 13 : 14 }); if (achou > 0) P.com(achou, () => P.xis(jx + 42 * k, jy + 29 * k, q.e ? 9 : 12));
    pes.forEach(([x, y], i) => { const p = prende(avisa * 1.4 - i * .2), px = entre(borda + 8, x, p), py = entre(m.y + m.R * .4, y - 10, p); if (p > 0 && p < 1) P.brilho(px, py, 16, OURO).roda(px, py, 4).enche(OURO); P.gente(x, y, q.e ? 30 : 42); if (p > .99) P.visto(x + (q.e ? 12 : 17), y - (q.e ? 12 : 17), q.e ? 6.5 : 9); });
    if (entrega > 0 && entrega < 1) P.cartao(entre(m.x + m.R * LADO, q.e ? 20 : 150, entrega), entre(m.y, q.e ? 112 : 40, entrega), q.e ? 24 : 32, { borda: CEU });
    legenda(P, q, q.T.fora.map(([nome, texto], i) => [nome, texto, [achou, rampa(q.t, 5.3, 5.7), rampa(q.t, 7.5, 7.9)][i], i === 2 ? 2 : 0]));
  }
};
export async function cerco({ lingua = document.documentElement.lang.slice(0, 2), aberto = false } = {}) {
  const T = (await import(`./cerco.${lingua}.js`)).default; return ilustrar({ T, aberto, modelo: casa, passos: [historia(0), historia(1), historia(2), fora] });
}
