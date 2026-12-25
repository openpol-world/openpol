// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// How a version of our AI is born, from the open model to the gradual rollout. It is an illustration: nothing here trains.
import { ilustrar, COR, prende, rampa, entre, sorte, celula, malha, ladoDaMalha } from '../teia/ilustra.js';
const { ouro: OURO, ceu: CEU, marfim: MARFIM, suave: SUAVE, atencao: ATENCAO } = COR, V = Math.PI * 2, volta = (t, d) => ((t % d) + d) % d;
const some = (t, a, b, c, d) => rampa(t, a, b) * (1 - rampa(t, c, d));

const base = {
  dura: 9, de: 2, parado: 8, modelo: q => ({ x: 0, y: q.e ? -4 : -6, R: q.e ? 104 : 126, nasce: q.t / 3.6 }),
  atores(P, q, m) {
    const a = rampa(q.t, 3.2, 4), b = rampa(q.t, 4.6, 5.4), c = rampa(q.t, 6, 6.7), x1 = -m.R * .34, y1 = m.y - m.R * .5, miolo = m.R * .3;
    P.com(a, () => { q.e ? (P.linha(x1, y1, x1, -132).risca('rgb(134 177 255 / .6)', 1.2), P.rotulo(q.T.sabe, 0, -148, { cor: CEU })) : (P.linha(-m.R * .55, -44, -168, -44).risca('rgb(134 177 255 / .6)', 1.2), P.rotulo(q.T.sabe, -178, -44, { cor: CEU, alinha: 'right', largo: 110 })); });
    P.com(b, () => { P.pontilha(() => P.hex(0, m.y, miolo * 1.15).risca(OURO, 1.4)); q.e ? (P.linha(miolo * .7, m.y + miolo * .95, miolo * .7, 116).risca('rgb(233 207 114 / .6)', 1.2), P.rotulo(q.T.falta, 0, 130, { cor: OURO })) : (P.linha(miolo, 12, 168, 12).risca('rgb(233 207 114 / .6)', 1.2), P.rotulo(q.T.falta, 178, 12, { cor: OURO, alinha: 'left', largo: 110 })); });
    P.com(c, () => { const y = q.e ? 153 : 168, l = P.mede(q.T.licenca); P.visto(-l / 2 - 14, y, 8, CEU).rotulo(q.T.licenca, -l / 2, y + .5, { alinha: 'left', cor: SUAVE }); });
  }
};

const PARADAS = [.18, .43, .68], CRUZA = 5.4, SAI = .56;
const lugarDaLicao = (q, p, faixa) => q.e ? [faixa * 42, entre(-126, 44, p)] : [entre(-232, 118, p), -34 + faixa * 46];
function licao(P, q, k, t) {
  const p = (t - k * SAI) / CRUZA; if (p < 0 || p > 1) return null; const faixa = [0, -1, 1][volta(k, 3)], fora = k % 6 === 4 ? 1 : k % 9 === 7 ? 2 : 0, viva = fora ? PARADAS[fora] : 1, pp = Math.min(p, viva + .012), [x, y] = lugarDaLicao(q, pp, faixa), cai = fora ? prende((p - viva - .02) / .13) : 0;
  const alfa = rampa(p, 0, .06) * (fora ? 1 - cai : 1 - rampa(p, .93, 1)), l = (q.e ? 30 : 36) * (1 - rampa(p, .9, 1) * .5);
  P.com(alfa, () => {
    const dx = q.e ? cai * cai * 60 : 0, dy = q.e ? 0 : cai * cai * 62; P.cartao(x + dx, y + dy, l, { nome: rampa(p, PARADAS[0] - .03, PARADAS[0] + .03), borda: fora && cai > 0 ? ATENCAO : 'rgb(134 177 255 / .55)' });
    if (fora && p > viva) P.xis(x + dx + l * .46, y + dy - l * .32, 6.5); else for (const [i, d] of [[1, -7], [2, 6]]) { const s = rampa(p, PARADAS[i], PARADAS[i] + .025); if (s > 0) P.visto(x + l * .5 + d - 5, y - l * .36, 5.2 * s); }
  }); return !fora && p > .97 ? 1 : 0;
}
const licoes = {
  dura: 12, parado: 5.05, modelo: q => ({ x: q.e ? 0 : 212, y: q.e ? 92 : -34, R: q.e ? 46 : 82, ouro: .02 + .1 * rampa(q.t, 0, 12), pulso: Math.max(0, 1 - volta(q.t - CRUZA, SAI) / SAI) * .35 }),
  atores(P, q, m) {
    const nomes = [q.T.tira, q.T.um, q.T.dois];
    for (const [i, dx] of [[0, -1], [1, 0], [2, 1]]) { const fase = Math.sin(q.t * 1.2 + i * 2) * 1.5; q.e ? P.gente(dx * 42, -148 + fase * .5, 25) : P.gente(-272, -34 + dx * 58 + fase, 34); }
    PARADAS.forEach((p, i) => { const [x, y] = lugarDaLicao(q, p, 0);
      P.pontilha(() => (q.e ? P.linha(-72, y, 72, y) : P.linha(x, -108, x, 40)).risca(i ? 'rgb(233 207 114 / .55)' : 'rgb(255 176 163 / .55)', 1.3));
      if (q.e) { P.rotulo(nomes[i], 80, y + 1, { alinha: 'left', cor: i ? OURO : ATENCAO }); if (i) P.gente(-92, y - 2, 21); } else { P.rotulo(nomes[i], x, -124, { cor: i ? OURO : ATENCAO }); if (i) P.gente(x, -152, 27); }
    });
    for (let k = Math.floor((q.t - CRUZA) / SAI); k <= q.t / SAI + 1; k++) licao(P, q, k + 30, q.t + 30 * SAI);
    P.rotulo(q.T.licoes, m.x, m.y + m.R + (q.e ? 14 : 24), { cor: OURO });
    if (q.e) return;
    const t = volta(q.t, 6), dir = document.dir === 'rtl', [a, nome, b] = dir ? q.T.frase.toReversed() : q.T.frase, y = 116, tam = Math.min(15.5, 15.5 * 392 / P.mede(a + nome + b, 15.5)), x = dir ? 160 - P.mede(a, tam) - P.mede(nome, tam) - P.mede(b, tam) : -232, cobre = rampa(t, 1.1, 1.8), lado = dir ? -1 : 1; P.com(some(t, 0, .4, 5.6, 6), () => {
      P.caixa(-36, 128, 428, 86, 12).enche('#101c3e').risca('rgb(134 177 255 / .4)', 1.3); const l1 = P.mede(a, tam), ln = P.mede(nome, tam); P.rotulo(a, x, y, { alinha: 'left', tam }); P.rotulo(nome, x + l1, y, { alinha: 'left', tam, cor: ATENCAO });
      if (cobre > 0) P.caixa(x + l1 + ln * cobre / 2, y, ln * cobre + 4, 20, 3).enche('#04070f'); P.rotulo(b, x + l1 + ln, y, { alinha: 'left', tam });
      let mx = dir ? 160 : x; q.T.marcas.forEach((n, i) => { const s = rampa(t, 1.8 + i * 1.1, 2.15 + i * 1.1); P.com(.35 + .65 * s, () => { s > 0 ? P.visto(mx + 7 * lado, y + 31, 7 * (.4 + .6 * s)) : P.roda(mx + 7 * lado, y + 31, 7).risca(SUAVE, 1.2); P.rotulo(n, mx + 21 * lado, y + 31.5, { alinha: dir ? 'right' : 'left', cor: s > .5 ? OURO : SUAVE, tam: 13.5 }); }); mx += (P.mede(n, 13.5) + 42) * lado; });
    });
  }
};

const RODADA = 2.7, MAQUINAS = 12, erroDa = r => .13 + .72 * Math.exp(-r / 2.1) + (r ? (sorte(r + 3) - .5) * .05 : 0), ondeMaquina = (i, q) => { const a = i / MAQUINAS * V + V / 24; return q.e ? [Math.cos(a) * 145, -47 + Math.sin(a) * 98] : [-88 + Math.cos(a) * 196, 0 + Math.sin(a) * 158]; };
const caidaDa = r => r % 2 === 1 ? (r * 5 + 2) % MAQUINAS : -1;
const treino = {
  dura: 13.5, parado: 9.75, modelo: q => { const r = Math.floor(q.t / RODADA), f = volta(q.t, RODADA) / RODADA; return { x: q.e ? 0 : -88, y: q.e ? -47 : 0, R: q.e ? 44 : 66, ouro: .12 + .36 * (1 - Math.exp(-(r + rampa(f, .84, .98)) / 2.4)), pulso: some(f, .82, .9, .92, 1) }; },
  atores(P, q, m) {
    const r = Math.floor(q.t / RODADA), f = volta(q.t, RODADA) / RODADA, caiu = caidaDa(r);
    for (let i = 0; i < MAQUINAS; i++) {
      const [x, y] = ondeMaquina(i, q), fora = i === caiu, dx = m.x - x, dy = m.y - y, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, x0 = x + ux * 24, y0 = y + uy * 24, x1 = m.x - ux * m.R * .98, y1 = m.y - uy * m.R * .98, atraso = sorte(i) * .06, morre = fora ? rampa(f, .3, .4) : 0;
      P.com(1 - morre * .8, () => {
        P.linha(x0, y0, x1, y1).risca('rgb(134 177 255 / .2)', 1); const vai = rampa(f, .02 + atraso, .2 + atraso), estuda = prende((f - .24 - atraso) / .4), vem = rampa(f, .7 + atraso, .84 + atraso);
        P.roda(x, y, 19).enche('#0e1939').risca('rgb(134 177 255 / .35)', 1.2); if (!fora || morre < .5) P.arco(x, y, 19, fora ? Math.min(estuda, .2) : estuda).risca(OURO, 2.6); P.maquina(i, x, y, 21, fora && morre > .5 ? SUAVE : MARFIM);
        if (vai > 0 && vai < 1) P.cartao(entre(x1, x0, vai), entre(y1, y0, vai), 13); if (!fora && vem > 0 && vem < 1) { const px = entre(x0, x1, vem), py = entre(y0, y1, vem); P.brilho(px, py, 13, OURO, .9).roda(px, py, 3.6).enche(OURO); }
      });
      if (fora && f > .36) P.com(some(f, .36, .44, .92, 1), () => P.xis(x + 14, y - 14, 7.5));
    }
    const g = q.e ? { x: -150, y: 88, l: 300, a: 50 } : { x: 172, y: -72, l: 128, a: 150 }, N = 5, px = i => g.x + 10 + i * (g.l - 20) / N, py = e => g.y + 6 + (1 - e) * (g.a - 14), ate = Math.min(N, r + (f > .9 ? 1 : 0));
    if (!q.e) P.caixa(g.x + g.l / 2, g.y + g.a / 2 + 2, g.l + 26, g.a + 74, 12).enche('rgb(10 18 38 / .85)').risca('rgb(134 177 255 / .22)', 1.2);
    P.rotulo(q.T.erro, q.e ? g.x : g.x + g.l / 2, q.e ? g.y - 9 : g.y - 14, { cor: OURO, alinha: q.e ? 'left' : 'center' }); P.rotulo(q.T.rodada(Math.min(r + 1, N)), q.e ? g.x + g.l : g.x + g.l / 2, q.e ? g.y - 9 : g.y + g.a + 20, { cor: SUAVE, alinha: q.e ? 'right' : 'center' });
    P.linha(g.x, g.y, g.x, g.y + g.a, g.x + g.l, g.y + g.a).risca('rgb(244 241 234 / .35)', 1.3); const l = []; for (let i = 0; i <= ate; i++) l.push(px(i), py(erroDa(i))); if (l.length > 2) P.linha(...l).risca(OURO, 2.4); for (let i = 0; i <= ate; i++) P.roda(px(i), py(erroDa(i)), 3.8).enche(OURO);
    if (caiu >= 0) P.com(some(f, .4, .5, .92, 1), () => q.e ? P.rotulo(q.T.caiu, 0, 154, { cor: ATENCAO }) : P.rotulo(q.T.caiu, 236, 148, { cor: ATENCAO, largo: 150 }));
  }
};

const TIRO = .5, VOO = .85, passa = k => k % 5 === 3, CENTRO = 45, alvoDe = k => (sorte(k + 40) - .5) * 1.25;
const contra = {
  dura: 12.5, parado: 6.3, modelo: q => { const k = Math.floor((q.t - VOO) / TIRO), dentro = passa(k) ? k : passa(k - 1) ? k - 1 : passa(k - 2) ? k - 2 : -1, d = q.t - (dentro * TIRO + VOO); return { x: q.e ? 0 : 52, y: q.e ? 24 : 0, R: q.e ? 74 : 104, ouro: .48 + .012 * Math.floor(q.t / (TIRO * 5)), ferida: dentro < 0 || q.t < VOO ? -1 : feridaDe(dentro), dor: dentro < 0 ? 0 : some(d, 0, .12, .7, 1.2) }; },
  atras(P, q, m) { const pega = Math.max(0, 1 - volta(q.t - VOO, TIRO) / .3); P.hex(m.x, m.y, m.R * 1.24).risca(`rgb(134 177 255 / ${.38 + pega * .3})`, 2.2); },
  atores(P, q, m) {
    const quem = [0, 1, 2].map(i => q.e ? [(i - 1) * 56, -142 + (i === 1 ? -6 : 0)] : [-262 + (i === 1 ? -14 : 0), -70 + i * 70]); quem.forEach(([x, y], i) => P.gente(x, y + Math.sin(q.t * 1.6 + i) * 1.2, q.e ? 27 : 36, { cabeca: ATENCAO })); q.e || P.rotulo(q.T.time, -268, 122, { cor: ATENCAO });
    const pilha = q.e ? [134, 92] : [246, 30]; let barrou = 0, passou = 0; const ultimo = Math.floor(q.t / TIRO);
    for (let k = 0; k <= ultimo; k++) {
      const s = q.t - k * TIRO, [ox, oy] = quem[k % 3], entrou = passa(k), v = alvoDe(k), a = q.e ? -V / 4 + v * .9 : V / 2 + v * .9, R = m.R * 1.12; const bx = m.x + Math.cos(a) * R, by = m.y + Math.sin(a) * R, x0 = q.e ? ox : ox + 22, y0 = q.e ? oy + 20 : oy, ang = Math.atan2(by - y0, bx - x0);
      if (s > VOO) entrou ? passou++ : barrou++; if (s > 3.4) continue; const seta = (x, y, g, cor) => { P.g.save(); P.g.translate(x, y); P.g.rotate(g); P.linha(-9, -5, 1, 0, -9, 5).risca(cor, 2.4); P.linha(-16, 0, -2, 0).risca(cor, 2); P.g.restore(); };
      if (s < VOO) { const p = s / VOO; P.com(rampa(p, 0, .15), () => seta(entre(x0, bx, p), entre(y0, by, p), ang, ATENCAO)); continue; }
      if (!entrou) { const p = (s - VOO) / .55; if (p < 1) { P.com(1 - p, () => { seta(bx + Math.cos(a) * 46 * p, by + Math.sin(a) * 46 * p + 26 * p * p, a + p * 2, SUAVE); P.brilho(bx, by, 26 * (1 - p * .4), CEU, .9); }); } continue; }
      const [cx, cy] = celula(feridaDe(k), m), p = rampa(s, VOO, VOO + .2); if (s < VOO + .2) seta(entre(bx, cx, p), entre(by, cy, p), ang, ATENCAO);
      const l = rampa(s, VOO + 1, VOO + 2.1); if (l > 0 && l < 1) P.com(rampa(l, 0, .2), () => P.cartao(entre(cx, pilha[0], l), entre(cy, pilha[1] - 8, l) - Math.sin(l * Math.PI) * 26, q.e ? 24 : 30, { borda: OURO }));
    }
    const naPilha = Math.min(5, Math.floor((q.t - VOO - 2.1 - 3 * TIRO) / (5 * TIRO)) + 2); for (let i = 0; i < naPilha; i++) P.cartao(pilha[0] + (i % 2) * 2 - 1, pilha[1] - i * (q.e ? 5 : 6), q.e ? 26 : 34, { borda: OURO });
    P.rotulo(q.T.vira, pilha[0], pilha[1] + (q.e ? 26 : 32), { cor: OURO, ...(q.e ? { largo: 80 } : {}) });
    q.e ? (P.rotulo(q.T.barrou(barrou), -160, 134, { alinha: 'left', cor: CEU }), P.rotulo(q.T.passou(passou), -160, 153, { alinha: 'left', cor: ATENCAO })) : (P.rotulo(q.T.barrou(barrou), m.x - 14, 172, { alinha: 'right', cor: CEU, tam: 16 }), P.rotulo(q.T.passou(passou), m.x + 14, 172, { alinha: 'left', cor: ATENCAO, tam: 16 }));
  }
};
const VISIVEIS = [22, 30, 38, 46, 54, 34, 42]; const feridaDe = k => VISIVEIS[Math.floor(k / 5) % VISIVEIS.length];

const NOTAS = { atual: [.9, .8, .92, .74, .8, .66], um: [.95, .66, .95, .86, .9, .78], dois: [.96, .9, .97, .87, .91, .8] }, RUIM = 1;
const exame = {
  dura: 12, parado: 10.6, modelo: q => ({ x: q.e ? 0 : -92, y: q.e ? -14 : 0, R: q.e ? 92 : 138, ouro: .5, alfa: .14 }),
  atores(P, q, m) {
    const R = m.R, canto = (i, v) => { const a = -V / 4 + i * V / 6; return [m.x + Math.cos(a) * R * v, m.y + Math.sin(a) * R * v]; }, forma = v => { const l = v.flatMap((x, i) => canto(i, x)); P.linha(...l); P.g.closePath(); };
    for (const v of [.33, .66, 1]) P.hex(m.x, m.y, R * v).risca(`rgb(134 177 255 / ${v === 1 ? .4 : .18})`, 1.1); for (let i = 0; i < 6; i++) P.linha(m.x, m.y, ...canto(i, 1)).risca('rgb(134 177 255 / .18)', 1);
    const desenha = rampa(q.t, .2, 1.1), a = some(q.t, 1.3, 2.4, 5.3, 5.8), b = rampa(q.t, 6.2, 7.4), ruim = some(q.t, 2.6, 3, 5.3, 5.7), certo = rampa(q.t, 7.7, 8.2);
    for (const [notas, k, some1] of [[NOTAS.um, a, a], [NOTAS.dois, b, b]]) if (k > 0) P.com(some1, () => { forma(notas.map(n => n * k)); P.enche('rgb(233 207 114 / .3)').risca(OURO, 2.6); notas.forEach((n, i) => P.roda(...canto(i, n * k), 3.6).enche(OURO)); });
    P.com(desenha, () => { forma(NOTAS.atual.map(n => n * desenha)); P.risca(CEU, 2.2); });
    q.T.areas.forEach((n, i) => { const [x, y] = canto(i, 1), lado = i % 3 === 0 ? 0 : i < 3 ? 1 : -1, cor = i === RUIM && ruim > .4 ? ATENCAO : i < 3 ? MARFIM : SUAVE; q.e ? P.rotulo(n, x + lado * 7, y + (i === 0 ? -14 : i === 3 ? 14 : i === 1 || i === 5 ? -26 : 12), { cor, tam: 13.5, alinha: lado > 0 ? 'left' : lado ? 'right' : 'center', ...(lado ? { largo: 78 } : {}) }) : P.rotulo(n, x + lado * 12, y + (i === 0 ? -17 : i === 3 ? 18 : i === 1 || i === 5 ? -8 : 0), { cor, alinha: lado > 0 ? 'left' : lado ? 'right' : 'center', ...(lado ? { largo: 92 } : {}) }); });
    if (ruim > 0) { const [x, y] = canto(RUIM, NOTAS.um[RUIM]); P.brilho(x, y, 24, ATENCAO, ruim).com(ruim, () => P.roda(x, y, 5.5 + Math.sin(q.t * 6) * 1).enche(ATENCAO)); }
    const X = q.e ? 0 : 238, Y = q.e ? 132 : -52; if (!q.e) { P.linha(X - 72, -122, X - 46, -122).risca(CEU, 2.4); P.rotulo(q.T.hoje, X - 38, -122, { alinha: 'left', cor: CEU }); P.caixa(X - 59, -98, 26, 11, 3).enche('rgb(233 207 114 / .45)').risca(OURO, 1.6); P.rotulo(q.T.nova, X - 38, -98, { alinha: 'left', cor: OURO }); }
    for (const [k, bom, h, p] of [[ruim, 0, q.T.reprovou, q.T.porque], [certo, 1, q.T.aprovou, q.T.melhor]]) if (k > 0) P.com(k, () => { const cor = bom ? OURO : ATENCAO; if (q.e) { const l = P.mede(h, 15); bom ? P.visto(-l / 2 - 14, Y, 8) : P.xis(-l / 2 - 14, Y, 8); P.rotulo(h, -l / 2, Y, { alinha: 'left', cor, tam: 15 }); P.rotulo(p, 0, Y + 21, { cor: SUAVE, tam: 13.5 }); } else { P.caixa(X, Y + 72, 148, 158, 12).enche('#101c3e').risca(cor, 1.6); bom ? P.visto(X, Y + 28, 15) : P.xis(X, Y + 28, 15); P.rotulo(h, X, Y + 62, { cor, tam: 16.5 }); P.rotulo(p, X, Y + 88, { cor: SUAVE, tam: 13.5, largo: 126 }); } });
  }
};

const URNA = malha(8).filter(c => c.anel > 2).map((c, i) => ({ ...c, vez: sorte(i + 70), sim: sorte(i + 400) < .71 })), SIM = URNA.filter(c => c.sim).length;
const voto = {
  dura: 11, parado: 9, modelo: q => ({ x: q.e ? 0 : -70, y: q.e ? -14 : 0, R: q.e ? 42 : 54, ouro: .5, pulso: some(q.t, 6.6, 7, 7.2, 8.4) }),
  atores(P, q, m) {
    const s = ladoDaMalha(q.e ? 146 : 192, 8); let sim = 0, nao = 0;
    for (const c of URNA) { const h = .5 + c.vez * 5.8, k = rampa(q.t, h, h + .3), x = m.x + c.x * s, y = m.y + c.y * s; if (k > .5) c.sim ? sim++ : nao++;
      P.hex(x, y, s * .8, true).risca('rgb(134 177 255 / .28)', 1); if (k > 0) P.com(k, () => { P.hex(x, y, s * (.8 + .5 * (1 - k)), true); c.sim ? P.enche(OURO) : P.enche('rgb(244 241 234 / .16)').risca('rgb(244 241 234 / .8)', 1.1); }); }
    const de = n => Math.round(100 * n / Math.max(1, sim + nao)), pc = q.t < .8 ? 0 : sim + nao === URNA.length ? Math.round(100 * SIM / URNA.length) : de(sim);
    if (q.e) { P.rotulo(`${q.T.sim} ${pc}%`, -78, 153, { cor: OURO, tam: 17 }); P.rotulo(`${q.T.nao} ${q.t < .8 ? 0 : 100 - pc}%`, 78, 153, { tam: 17 }); return; }
    P.rotulo(q.T.sim, 172, -72, { alinha: 'left', cor: OURO, tam: 16 }); P.rotulo(`${pc}%`, 172, -40, { alinha: 'left', cor: OURO, tam: 40, peso: 700 }); P.rotulo(q.T.nao, 172, 10, { alinha: 'left', tam: 16 }); P.rotulo(`${q.t < .8 ? 0 : 100 - pc}%`, 172, 38, { alinha: 'left', tam: 30, peso: 700 }); P.linha(172, 70, 296, 70).risca('rgb(244 241 234 / .25)', 1.2); P.rotulo(q.T.pessoa, 172, 92, { alinha: 'left', cor: SUAVE, largo: 124 });
  }
};

const CINCO = [23, 37, 51, 68, 84], ORDEM = Array.from({ length: 100 }, (_, i) => i).sort((a, b) => sorte(a + 60) - sorte(b + 60)), VEZ = ORDEM.reduce((v, c, i) => (v[c] = i / 100, v), []);
const entrada = {
  dura: 14, parado: 8.7, modelo: q => { const p = some(q.t, 10.2, 10.6, 13.4, 13.9); return { x: q.e ? 0 : -196, y: q.e ? -114 : -6, R: q.e ? 41 : 78, ouro: .52, alfa: 1 - p * .68 }; },
  atores(P, q, m) {
    const passo = q.e ? 18.2 : 27, r = q.e ? 6.6 : 9.6, ox = (q.e ? 0 : 118) - passo * 4.5, oy = (q.e ? 48 : -22) - passo * 4.5, calada = rampa(q.t, .5, 1.3), poucos = rampa(q.t, 3.3, 3.9), onda = prende((q.t - 6) / 2), parou = some(q.t, 10.2, 10.35, 13.4, 13.9), fim = q.t > 13.4;
    const lx = q.e ? 0 : m.x + m.R * .9, ly = q.e ? m.y + m.R : m.y, ex = q.e ? 0 : ox - 18, ey = q.e ? oy - 14 : m.y; P.pontilha(() => P.linha(lx, ly, ex, ey).risca(`rgb(233 207 114 / ${.7 * calada * (1 - parou)})`, 2), poucos > .5 ? [] : [3, 5]);
    for (let i = 0; i < 100; i++) { const x = ox + i % 10 * passo, y = oy + Math.floor(i / 10) * passo, entrou = Math.max(CINCO.includes(i) ? poucos : 0, rampa(onda, VEZ[i] * .8, VEZ[i] * .8 + .2)) * (1 - parou);
      P.hex(x, y, r).enche('rgb(42 95 201 / .55)').risca('rgb(134 177 255 / .6)', 1); if (calada > 0 && entrou < 1) P.com(calada * (1 - parou) * .8, () => P.hex(x, y, r + 2.6).risca('rgb(233 207 114 / .5)', .9)); if (entrou > 0) P.com(entrou, () => P.hex(x, y, r).enche(OURO)); }
    if (parou > 0) P.com(parou, () => { P.hex(m.x, m.y, m.R).enche('rgb(12 26 58 / .92)').risca(ATENCAO, 3); P.gente(m.x, m.y, m.R * .9); });
    const fala = q.t < 3.3 ? [q.T.calada, some(q.t, .3, .8, 2.9, 3.3)] : q.t < 6 ? [q.T.cinco, some(q.t, 3.3, 3.7, 5.6, 6)] : q.t < 10.2 ? [q.T.todos, some(q.t, 6, 6.4, 9.8, 10.2)] : [q.T.parou, some(q.t, 10.2, 10.5, 13.4, 13.8)], ruim = q.t >= 10.2 && !fim;
    P.com(fala[1], () => P.rotulo(fala[0], q.e ? 0 : 118, q.e ? 152 : 134, { cor: ruim ? ATENCAO : OURO, tam: q.e ? 14.5 : 16 })); if (parou > 0) P.com(parou, () => q.e ? 0 : P.rotulo(q.T.volta, 118, 158, { cor: CEU, tam: 15 })); q.e || P.com(1 - parou, () => P.rotulo(q.T.cem, 118, 158, { cor: SUAVE, tam: 13.5 }));
  }
};

export async function nascimento({ lingua = document.documentElement.lang.slice(0, 2), aberto = false } = {}) {
  const T = (await import(`./nascer.${lingua}.js`)).default; return ilustrar({ T, aberto, passos: [base, licoes, treino, contra, exame, voto, entrada] });
}
