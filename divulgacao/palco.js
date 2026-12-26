// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Paints the frames: the planet and the crowd come from the film; the clock, short scenes and words live here.
import { CINEMA, EXEMPLOS, FORMATOS, IMAGENS, PREVIAS, REAIS, VIDEOS, casoDe, comCaso, cortes, eCinema, molde, soCinema, tempos, trecho } from './roteiro.js';
import { mp4 } from './mp4.js';
import { compor, medir } from './som.js';
import { PUBLICACAO } from '../chamado/publicacao.js';
import { FRASES, frasesDe, previaDe } from './frases.js';
const busca = new URLSearchParams(location.search), F = FORMATOS[busca.get('formato') ?? 'em-pe'], SIGLA = busca.get('lingua') ?? 'pt', BASE = (await import(`./textos.${SIGLA}.js`).catch(() => null))?.default ?? { lingua: SIGLA, soCinema: true }, ENSAIO = busca.has('ensaio'), FPS = 30, CLARO = '#f4f1ea', NOITE = '#04070f';
let T = BASE, vozes = {}, clipes = {};
const $ = s => document.querySelector(s), folha = $('#folha'), g = folha.getContext('2d'); folha.width = F.l; folha.height = F.a;
for (const c of [$('#mundo'), $('#gente')]) { c.style.width = `${F.l}px`; c.style.height = `${F.a}px`; }
const { Mundo } = await import('../voz/abertura/mundo.js'), { multidao } = await import('../chamado/multidao.js'), { sombra } = await import('../chamado/sombra.js');
const E = Mundo.E, EM_PE = F.a > F.l, PERTO = EM_PE ? 3.3 : 2.35, CHAO = EM_PE ? -.5 : -.92;
const ceu = sombra(); ceu.medir(F.l, F.a * Mundo.altura);
const povo = multidao($('#gente'), { sozinha: true, lugar: (l, h) => ({ horizonte: h * (l > h ? .81 : .84), escala: l > h ? Math.min(h * .046, l * .032) : l * .062, eu: .5, fim: [h * 1.4, h * 1.6] }) });
const logo = new Image(); logo.src = '../design/identidade/svg/com-nome-noite.svg'; await Promise.all([logo.decode(), ...[600, 700].map(p => document.fonts.load(`${p} 80px "Sofia Sans"`))]);
const endereco = (busca.get('endereco') ?? (PUBLICACAO.site || PUBLICACAO.casa))
  .replace(/^https?:\/\/|\/$/g, '');

const VAZIO = { ...E, apagao: [0, 0, 0, 0, 0], onde: E.onde.map(o => [...o]) }, CALADA = { forca: 1, acesas: 0, ouro: 0, frio: .8, so: 0, falta: 0, vaga: 0, brilho: 1, neblina: .6 }, G = { ...CALADA, ceu: 0 };
let agora = 0, giros = [], marcas = [], veu = 0; const suave = k => k * k * (3 - 2 * k), solta = k => 1 - (1 - k) ** 3;
function leva(nome, para, dura = 1, curva = suave, onde = E) { giros = giros.filter(x => x.onde !== onde || x.nome !== nome); giros.push({ onde, nome, de: onde[nome], para, ini: agora, dura, curva }); }
const em = (s, f) => marcas.push({ t: agora + s, f });
const gente = (x, dura = 2) => { const e = { ...CALADA, ...x }; e.ceu ??= (.16 + .62 * e.acesas) * (1 - e.so); for (const n in e) leva(n, e[n], dura, suave, G); };
const vaiAte = (lon, dura) => { while (lon - E.lon > 180) lon -= 360; while (lon - E.lon < -180) lon += 360; leva('lon', lon, dura); };
const limpa = dura => { for (const n of ['ataque', 'obscuro', 'poucos', 'cordas', 'alianca', 'ferida', 'aviso', 'malha']) leva(n, 0, dura); for (let i = 0; i < 4; i++) leva(i, 0, dura, suave, E.apagao); };
function anda(dt) {
  agora += dt; for (const m of marcas.filter(m => m.t <= agora)) { marcas.splice(marcas.indexOf(m), 1); m.f(); }
  for (const x of [...giros]) { const k = Math.min(1, (agora - x.ini) / x.dura); x.onde[x.nome] = x.de + (x.para - x.de) * x.curva(k); if (k >= 1) giros.splice(giros.indexOf(x), 1); }
  if (!giros.some(x => x.nome === 'lon')) E.lon += dt * 1.6; E.sombra = G.ceu;
}
function comecar() { agora = 0; giros = []; marcas = []; Object.assign(E, VAZIO, { apagao: [0, 0, 0, 0, 0], onde: VAZIO.onde.map(o => [...o]), dist: PERTO, y: CHAO, lat: 26, lon: -50, geral: 1, seis: [-1, -.6, -.2, .2, .6, 1].map(u => [F.l / 2 + u * (F.l / 2 - F.x - F.l * .01), F.seis + F.a * .012 * u * u, Math.min(F.l * .056, F.a * .055)]) }); Object.assign(G, CALADA, { acesas: .6, ouro: .35, frio: .75, ceu: .3 }); }

const cai = (i, lon, lat, resta) => { limpa(1); E.onde[i] = [lon, lat]; leva('geral', 1, 1); vaiAte(lon - 6, 1.6); leva('lat', lat * .55 + 24, 1.6); em(1.3, () => { leva(i, .2, .8, solta, E.apagao); gente({ acesas: .06 + .7 * resta, ouro: .05 + .35 * resta, frio: .7 }, 1.4); }); };
const acende = () => { limpa(.5); leva('lat', 26, 2); E.geral = Math.min(E.geral, .3); leva('geral', 1.35, 1.3, solta); gente({ acesas: 1, ouro: .72, frio: .34 }, 1.8); em(2, () => leva('geral', 1.05, 2)); };
const mandam = depressa => { E.giro = E.lon; leva('lat', 26, 2); leva('poucos', 1, 1.2); leva('cordas', 1, 2); leva('geral', .62, 1.6); leva('obscuro', .9, depressa ? 3 : 5); leva('ataque', .3, 3); gente({ acesas: .06, frio: .75, ceu: 0 }, 1.6); };
const CENAS = {
  mudou() { leva('ataque', 1, 3); leva('lon', E.lon + 24, 4); gente({ acesas: .5, ouro: .3, frio: .8, ceu: .2 }, 3); },
  hospital() { cai(0, 21, 52, .6); }, professora() { cai(1, 77, 24, .3); },
  governos() { leva('geral', .42, 2); gente({ acesas: .03, frio: .6 }); },
  poucos() { mandam(); }, mandam() { mandam(true); },
  quem() { leva('cordas', 0, 1); leva('obscuro', 0, 1.2); leva('ataque', 0, 1); leva('geral', .04, 1.4); leva('poucos', 1.35, 2.4); for (let i = 0; i < 4; i++) leva(i, 0, 1.2, suave, E.apagao); gente({ frio: 1, neblina: .2, ceu: 0 }, 1.6); },
  pacto() { limpa(1); vaiAte(-26, 2.2); leva('lat', EM_PE ? 33 : 40, 2.2); leva('geral', .05, 1.6); leva('alianca', 1, 2.4); gente({ so: 1, frio: 1, ouro: .25, neblina: .05 }, 2.4); em(3.6, () => leva('ferida', 1, .3, solta)); em(4.2, () => leva('aviso', 1, 1.6, solta)); em(5.2, () => leva('ferida', 0, 1)); },
  nunca() { leva('alianca', 0, 1.4); leva('aviso', 0, 1.4); leva('geral', .03, 1.3); gente({ so: 1, frio: 1, ouro: .25, neblina: .05 }, 1); },
  nosso() { limpa(.8); leva('geral', .75, 3); leva('lat', 26, 2.5); gente({ acesas: .55, ouro: .5, frio: .45 }, 2.6); },
  todos: acende, ia: acende, bilhoes: acende,
  ainda() { leva('geral', .8, 2); gente({ falta: .3, vaga: 1, acesas: .42, ouro: .42, frio: .35 }, 2); },
  construir() { leva('geral', 1.2, 1.6); gente({ acesas: 1, ouro: .8, frio: .3, brilho: 1.15 }, 1.6); },
  seuVideo() { cai(1, -44, -14, .5); }, emprego() { leva('geral', .3, 2.4); gente({ acesas: .03, frio: .6, ceu: 0 }); },
  quemChama() { limpa(1.4); leva('geral', .05, 1.6); gente({ so: 1, frio: 1, ouro: .25, neblina: .05 }, 1.2); }, escuro() { limpa(.2); }, atacou: acende,
  telas() { cai(0, 21, 52, .3); em(2.2, () => leva('geral', .3, 2)); }, sozinho() { limpa(1.4); leva('geral', .04, 1.4); gente({ so: 1, frio: 1, ouro: .25, neblina: .05 }, 1.2); },
  seNao() { gente({ so: .75, frio: .9, ouro: .3, neblina: .2, ceu: 0 }, 3); }, luzes() { leva('lat', 26, 2); leva('geral', 1.25, 2, solta); gente({ acesas: 1, ouro: .75, frio: .34 }, 2); },
  voceSabe() { leva('geral', .9, 1); gente({ acesas: .7, ouro: .5, frio: .5 }, 1); }, construtores() { leva('geral', 1.1, 2); gente({ acesas: 1, ouro: .7, frio: .35 }, 2); },
  faltaVoce() { leva('geral', .7, 1.2); gente({ falta: .06, vaga: 1, acesas: .6, ouro: .55, frio: .35 }, 1.2); },
  gancho() { leva('geral', .9, 1.5); gente({ acesas: .35, ouro: .3, frio: .7, ceu: .1 }, 1.5); }, virada() { leva('obscuro', .9, 2.4); leva('geral', .3, 1); gente({ acesas: 0, frio: .8, ceu: 0 }, .8); },
  fatos() { leva('ataque', .7, 3); leva('obscuro', .5, 2); leva('geral', .5, 2); }, como() { leva('ataque', 0, 1.4); leva('obscuro', 1, 3); leva('geral', .4, 2); },
  proteja() { limpa(1.2); leva('geral', .95, 2.4); gente({ acesas: .5, ouro: .6, frio: .4, ceu: .15 }, 2.4); }, sozinha() { limpa(1); leva('geral', .04, 1.4); gente({ so: 1, frio: 1, ouro: .25, neblina: .05 }, 1.2); },
  revela() {}, tambem() { limpa(.1); E.lat = 26; E.geral = .02; leva('geral', 1, 4.2); Object.assign(G, CALADA, { so: 1, frio: 1, ouro: .25, neblina: .05, ceu: 0 }); },
  aindaVamos() { leva('geral', .9, 2); gente({ falta: .3, vaga: 1, acesas: .5, ouro: .5, frio: .35 }, 2); },
  final() { limpa(1); leva('geral', .8, 2); gente({ acesas: 1, ouro: .7, frio: .4 }, 1.6); }
};

document.documentElement.lang = T.lingua;
const ALFABETO = !/^(ar|ur|hi|bn|zh|ja|ko|th|fa|he)\b/.test(T.lingua), DIREITA = /^(ar|ur|fa|he)\b/.test(T.lingua);
const SALTO = /^(ar|ur|hi|bn|fa)\b/.test(T.lingua) ? 1.28 : 1.08;
const letra = (c, peso = 700) => { g.font = `${peso} ${c}px "Sofia Sans", "Segoe UI", "Nirmala UI", "Noto Sans", system-ui, sans-serif`; g.letterSpacing = ALFABETO ? `${(-c * .018).toFixed(2)}px` : '0px'; g.direction = DIREITA ? 'rtl' : 'ltr'; };
const juntos = texto => { let t = texto.replaceAll('Hong Kong', 'Hong\u00a0Kong').replace(/(^| )(\d+) /g, '$1$2\u00a0'); if (T.lingua === 'ru') t = t.replace(/(^| )([вксуоия]) /gi, '$1$2\u00a0'); return t; };
const pedacos = texto => texto.includes('|') ? texto.split('|') : / /.test(texto) ? juntos(texto).split(' ').map(p => p + ' ') : [...new Intl.Segmenter(T.lingua, { granularity: 'word' }).segment(texto)].reduce((l, x) => { if (x.isWordLike || !l.length) l.push(x.segment); else l[l.length - 1] += x.segment; return l; }, []);
function quebra(texto, largura) { const l = []; for (const p of pedacos(texto)) { if (l.length && g.measureText((l.at(-1) + p).trim()).width <= largura) l[l.length - 1] += p; else l.push(p); } return l.map(x => x.trim()); }
function reparte(texto, largura) { let l = quebra(texto, largura); for (let w = largura; w > largura * .45; w *= .97) { const m = quebra(texto, w); if (m.length > l.length || m.some(x => g.measureText(x).width > w)) break; l = m; } return l; }
function arruma([clara, ouro], corpo = F.corpo, teto = F.alto) {
  const largura = F.l - F.x * 2; for (let c = corpo; ; c -= 2) {
    const linhas = []; let y = 0, larga = 0; for (const [texto, k, cor] of [[clara, 1, 0], [ouro, clara ? 1.16 : 1.3, 1]]) if (texto) { letra(c * k); if (linhas.length) y += c * .26; for (const t of reparte(texto, largura)) { y += c * k * SALTO; const w = g.measureText(t).width; larga = Math.max(larga, w); linhas.push({ t, y: y - c * k * .24, corpo: c * k, ouro: cor, w }); } }
    if ((y <= teto && larga <= largura) || c < 40) return { linhas, alto: y };
  }
}
const MAOS = ['sombra', 'letra'];
function escreve(l, y, alfa, sobe = 0, mao = '') {
  if (typeof l.t !== 'string') throw new Error('Falta um texto nesta peça. Nada foi gravado.');
  if (alfa <= .004) return; g.save(); g.globalAlpha = alfa; g.textAlign = 'center'; letra(l.corpo, l.peso ?? 700); const x = F.l / 2; y += l.y + sobe;
  if (l.ouro) { const d = g.createLinearGradient(x - l.w / 2, y - l.corpo * .7, x + l.w / 2, y); d.addColorStop(0, '#e9cf72'); d.addColorStop(1, '#c59f49'); g.fillStyle = d; } else g.fillStyle = l.cor ?? CLARO;
  g.shadowColor = NOITE; if (mao !== 'letra') for (const b of [70, 26, 8]) { g.shadowBlur = b; g.fillText(l.t, x, y); } g.shadowColor = 'transparent'; if (mao !== 'sombra') g.fillText(l.t, x, y); g.restore();
}
const linha = (t, y, corpo, extra = {}) => { const peso = extra.peso ?? 600; do letra(corpo, peso); while (g.measureText(t).width > F.l - F.x * 2 && corpo > 24 && (corpo -= 1)); return { t, y, corpo, w: g.measureText(t).width, ...extra, peso }; };
const BAIXO = { topo: 960, alto: 390, corpo: 88, selo: 330, fonte: 1440 };
const JANELA = { gancho: { topo: 452, lado: 600, legenda: 1096, alto: 290 }, virada: { topo: 452, lado: 660, legenda: 1160, alto: 200 }, como: { topo: 452, lado: 660, legenda: 1160, alto: 200 }, revela: { topo: 400, lado: 660, legenda: 1110, alto: 300 } };
function pilula(t, y, corpo, alfa) { letra(corpo, 700); const w = g.measureText(t).width + 64; g.save(); g.globalAlpha = alfa; g.beginPath(); g.roundRect((F.l - w) / 2, y - 52, w, 76, 10); g.fillStyle = 'rgb(4 7 15 / .7)'; g.fill(); g.strokeStyle = '#c59f49'; g.lineWidth = 3; g.stroke(); g.restore(); escreve({ t, y: 0, corpo, w, ouro: 1 }, y, alfa); }
const daFonte = (y, alfa) => { letra(36, 600); reparte(T.fonte, F.l - F.x * 2 - 40).forEach((l, i) => escreve({ t: l, y: i * 48, corpo: 36, peso: 600, cor: '#d9dfea', w: 0 }, y, alfa)); };
function selo(alfa) {
  if (alfa > .004) { pilula(`${T.real} · ${T.quando}`, F.topo - 74, 42, alfa); daFonte(F.a * .705, alfa); }
}
const vem = (t, ini, dura) => Math.max(0, Math.min(1, (t - ini) / dura));
const sela = (y, largura, alfa) => { g.save(); g.globalAlpha = alfa; g.shadowColor = NOITE; g.shadowBlur = 40; g.drawImage(logo, (F.l - largura) / 2, y, largura, largura * 130 / 690); g.restore(); };
function fecha(alfa) { const largo = EM_PE ? 460 : 400, y0 = EM_PE ? F.topo - 60 : 120, t = arruma(T.final, F.corpo * .92, EM_PE ? F.alto * .85 : 420); sela(y0, largo, alfa); const y = y0 + largo * 130 / 690 + (EM_PE ? 60 : 40); for (const m of MAOS) for (const l of t.linhas) escreve(l, y, alfa, 0, m); if (endereco) escreve(linha(endereco, 0, 50), y + t.alto + 100, alfa); }
function assina(y, largura, alfa) {
  const alto = largura * 130 / 690, k = largura / 620; sela(y, largura, alfa); let b = y + alto;
  if (endereco) { b += 74 * k; escreve(linha(endereco, 0, 50 * k, { ouro: 1 }), b, alfa); } b += (endereco ? 62 : 78) * k; escreve(linha(T.aviso, 0, Math.max(38, 42 * k)), b, alfa);
}

function fundo(ms) { if (ceu.pintar(ms)) Mundo.ceu(ceu.tela); Mundo.pintar(agora); g.drawImage($('#mundo'), 0, 0, F.l, F.a); povo.pintar(ms, G); g.drawImage($('#gente'), 0, 0, F.l, F.a); if (veu > 0) { g.fillStyle = `rgb(4 7 15 / ${veu})`; g.fillRect(0, 0, F.l, F.a); } }
const novaTela = () => Object.assign(document.createElement('canvas'), { width: 0 }).getContext('2d');
async function quadro(v, onde, qps) {
  const x = Math.max(0, onde * qps), k = Math.floor(x), fim = Math.floor(v.duration * qps) - 1, pega = async (c, n) => {
    const s = Math.min((Math.min(n, fim) + .5) / qps, v.duration - .01); if (Math.abs(v.currentTime - s) > .002) { const foi = new Promise(ok => v.addEventListener('seeked', ok, { once: true })); v.currentTime = s; await foi; } c.canvas.width = v.videoWidth; c.canvas.height = v.videoHeight; c.drawImage(v, 0, 0); };
  const m = v.memoria ??= { k: -9, a: novaTela(), b: novaTela(), junta: novaTela() };
  if (m.k !== k) { if (m.k === k - 1) [m.a, m.b] = [m.b, m.a]; else await pega(m.a, k); await pega(m.b, k + 1); m.k = k; }
  const c = m.junta; c.canvas.width = v.videoWidth; c.canvas.height = v.videoHeight; c.drawImage(m.a.canvas, 0, 0); c.globalAlpha = x - k; c.drawImage(m.b.canvas, 0, 0); c.globalAlpha = 1; return c;
}
async function doClipe(cena, d) {
  const { nome, cada, t } = trecho(cena, d), v = clipes[nome]; if (!v && !(ENSAIO && nome)) throw new Error(`Falta o clipe ${nome} na cena ${cena.cena}, a ${d.toFixed(2)} s do começo dela. Nada foi gravado.`);
  if (v) {
    const { de = 0, ate = v.duration, qps = 16, borra = [], janela, solta } = T.ajustes[nome] ?? {}, usa = Math.min(ate, v.duration) - de, anda = Math.min(usa - .02, t * Math.max(.45, Math.min(1, usa / cada))), c = await quadro(v, de + anda, qps), p = anda / usa;
    for (const [a, b] of borra) { const [x, y, l, h] = a.map((n, q) => n + (b[q] - n) * p); for (const e of h > 150 ? [0] : [18, 15, 12, 9, 6, 3, 0]) { c.save(); c.beginPath(); c.roundRect(x - e, y - e, l + e * 2, h + e * 2, e); c.clip(); c.globalAlpha = e ? .22 : 1; c.filter = `blur(${Math.max(7, Math.min(l, h) * .05)}px)`; c.drawImage(c.canvas, 0, 0); c.restore(); } }
    g.fillStyle = NOITE; g.fillRect(0, 0, F.l, F.a);
    if (janela) {
      const [x, y, lado] = janela, J = JANELA[cena.cena], w = J.lado * (1 + .03 * t / cada), x0 = (F.l - w) / 2; g.save();
      if (solta) { const k = w / lado; g.drawImage(c.canvas, x0 - x * k, J.topo - y * k, c.canvas.width * k, c.canvas.height * k); }
      else { g.shadowColor = 'rgb(70 120 230 / .55)'; g.shadowBlur = 90; g.fillRect(x0, J.topo, w, w); g.shadowColor = 'transparent'; g.drawImage(c.canvas, x, y, lado, lado, x0, J.topo, w, w); }
      g.restore(); return;
    }
    const k = Math.max(F.l / v.videoWidth, F.a / v.videoHeight), l = v.videoWidth * k, a = v.videoHeight * k; g.drawImage(c.canvas, (F.l - l) / 2, (F.a - a) / 2, l, a);
  } else {
    const c = g.createLinearGradient(0, 0, 0, F.a); c.addColorStop(0, '#16336f'); c.addColorStop(.6, '#0a1531'); c.addColorStop(1, NOITE); g.fillStyle = c; g.fillRect(0, 0, F.l, F.a); g.strokeStyle = 'rgb(134 177 255 / .5)'; g.lineWidth = 3; g.setLineDash([18, 14]); g.strokeRect(F.x, 440, F.l - F.x * 2, 460); g.setLineDash([]); escreve(linha(nome, 0, 90), 690, 1);
  }
  const s = g.createLinearGradient(0, 760, 0, 1240); s.addColorStop(0, 'rgb(4 7 15 / 0)'); s.addColorStop(1, 'rgb(4 7 15 / .82)'); g.fillStyle = s; g.fillRect(0, 760, F.l, F.a - 760);
  const alto = g.createLinearGradient(0, 0, 0, 520); alto.addColorStop(0, 'rgb(4 7 15 / .6)'); alto.addColorStop(.8, 'rgb(4 7 15 / .5)'); alto.addColorStop(1, 'rgb(4 7 15 / 0)'); g.fillStyle = alto; g.fillRect(0, 0, F.l, 520);
}
export async function* filme(video, amostra) {
  const cine = eCinema(video); if (cine) for (const k of ['realComIA', 'quando', 'fonte']) if (!T[k]) throw new Error(`Falta o texto ${k}. Nada foi gravado.`);
  const lista = tempos(video, T, vozes), total = lista.at(-1).ini + lista.at(-1).dura, n = Math.round(total * FPS); comecar(); veu = 0; let i = -1, cena, texto;
  CENAS[lista[0].cena](); for (let k = 0; k < 24; k++) anda(1 / FPS); const antes = agora;
  for (let q = 0; q < n; q++) {
    const t = q / FPS; if (i + 1 < lista.length && t >= lista[i + 1].ini - 1e-6) { cena = lista[++i]; if (i) CENAS[cena.cena](); texto = T.frases[cena.cena] ? arruma([T.frases[cena.cena]].flat(), cine ? BAIXO.corpo : F.corpo, cine ? JANELA[cena.cena]?.alto ?? BAIXO.alto : F.alto) : null; }
    if (q) anda(1 / FPS); const d = Math.max(0, t - cena.ini); if (amostra && q !== Math.round((cena.ini + cena.dura * .72) * FPS)) continue; const depois = i && lista[i - 1].cena === 'escuro'; veu = cena.cena === 'final' ? .5 * suave(vem(d, 0, .8)) : cena.cena === 'escuro' ? suave(vem(d, 0, .3)) : depois ? 1 - vem(d, .1, .9) : 0; if (cine && CINEMA.clipes[cena.cena]) await doClipe(cena, d); else fundo((antes + t) * 1000);
    if (cine) { pilula(T.realComIA, BAIXO.selo, 42, Math.min(1, t / .4 + .3)); if (REAIS.includes(cena.cena)) { escreve(linha(T.quando, 0, 44), BAIXO.selo + 82, 1); daFonte(BAIXO.fonte, 1); } }
    if (texto) {
      const onde = JANELA[cena.cena], y = cine ? (onde?.legenda ?? BAIXO.topo) + ((onde?.alto ?? BAIXO.alto) - texto.alto) / 2 : F.topo + (F.alto - texto.alto) * .12, sai = 1 - vem(d, cena.dura - .35, .35), juntas = texto.linhas.some(l => l.ouro) && texto.linhas.some(l => !l.ouro);
      for (const m of MAOS) for (const l of texto.linhas) { const k = suave(vem(d + (i ? 0 : .3), l.ouro && juntas ? cena.dura * .5 : 0, .45)); escreve(l, y, k * sai, (1 - k) * 18, m); }
      if (!cine && REAIS.includes(cena.cena)) { const fim = REAIS.indexOf(cena.cena) === REAIS.length - 1; selo(Math.min(1, t / .4 + .3) * (fim ? sai : 1)); }
      if (EXEMPLOS.includes(cena.cena)) escreve(linha(T.exemplo, 0, 44, { cor: '#d9dfea' }), y + texto.alto + 74, suave(vem(d, .2, .5)) * sai);
    } else if (cena.cena === 'final') fecha(suave(vem(d, .35, .7)));
    yield { q, n };
  }
}
export function imagem(nome) {
  const [cena, t] = IMAGENS[nome]; comecar(); veu = 0; CENAS[cena](); for (let k = 0; k < t * FPS; k++) anda(1 / FPS); fundo(agora * 1000 + 4000);
  const texto = arruma(T.imagens[nome], F.corpo * 1.12), y = F.topo + (F.alto - texto.alto) * .12; for (const m of MAOS) for (const l of texto.linhas) escreve(l, y, 1, 0, m); assina(F.pe, EM_PE ? 470 : 480, 1);
}
/** The woman at gate 7, with the same points of light as the page of the Agents (the colors are those of casos/luzes.js). (x, y) is her middle, and r, the radius of the drawing */
async function aMulher(x, y, r) {
  const [{ AGENTES }, { semear }] = await Promise.all([import('../agentes/desenhos.js'), import('../casos/luzes.js')]), n = 26000, sorte = semear(20261226), P = AGENTES.pano.pontos(n, semear(4271), [-x / r - .1, (F.l - x) / r + .1, -y / r - .1, (F.a - y) / r + .1]);
  const mistura = (a, b, k) => a.map((v, i) => Math.round(255 * (v + (b[i] - v) * k))), CORES = [[[.98, .7, .32], [1, .92, .72]], [[.4, .62, 1], [.84, .93, 1]], [[1, .3, .22], [1, .66, .56]]];
  g.fillStyle = '#02040b'; g.fillRect(0, 0, F.l, F.a); g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const a = sorte(), luz = P[i * 4 + 2], c = CORES[Math.round(P[i * 4 + 3])], w = (.46 + a ** 4 * .95) * r / 240, px = x + P[i * 4] * r, py = y + P[i * 4 + 1] * r; g.fillStyle = `rgb(${mistura(...c, a * a).join(' ')})`; g.globalAlpha = Math.min(1, luz * (.45 + .55 * a)); g.beginPath(); g.arc(px, py, w, 0, 7); g.fill(); g.globalAlpha *= .1; g.beginPath(); g.arc(px, py, w * 2.8, 0, 7); g.fill(); }
  g.restore();
}
/** The picture with a sentence from a new page: the sentence, the signature and the small line. The original words of the letter run from left to right in every language */
export async function frase(nome) {
  const [clara, ouro, pe] = (await frasesDe(SIGLA))[nome], moca = nome === 'agente', M = !moca ? F : EM_PE && F.a > 1500 ? { topo: 850, alto: 470, pe: 1370 } : { topo: 625, alto: 360, pe: 1035 };
  if (moca) await aMulher(F.l * .44, F.a > 1500 ? 520 : 335, F.a > 1500 ? 300 : 265); else { const [cena, t] = FRASES[nome]; comecar(); veu = 0; CENAS[cena](); for (let k = 0; k < t * FPS; k++) anda(1 / FPS); fundo(agora * 1000 + 4000); }
  const texto = arruma([clara, ouro], F.corpo * 1.12, M.alto), y = M.topo + (M.alto - texto.alto) * .3; for (const m of MAOS) for (const l of texto.linhas) escreve(l, y, 1, 0, m);
  let b = M.pe + 470 * 130 / 690; sela(M.pe, 470, 1); if (endereco) escreve(linha(endereco, 0, 38, { ouro: 1 }), b += 56, 1);
  letra(32, 600); for (const m of MAOS) pe.split(/(?<=”) · /).flatMap(p => reparte(p, F.l - F.x * 2)).forEach((l, i) => escreve({ t: nome === 'vivas' ? `\u2066${l}\u2069` : l, y: i * 46, corpo: 32, peso: 600, cor: '#d9dfea', w: 0 }, b + 62, 1, 0, m));
}
/** The link of the Agents: the woman with the cloth on one side, the call on the other */
async function doPortao(k) {
  await aMulher(870 * k, 312 * k, 272 * k); const x = F.x; F.x = 285 * k; g.save(); g.translate(-215 * k, 0); sela(44 * k, 250 * k, 1);
  const [clara, ouro, pe] = await previaDe('agentes', SIGLA), t = arruma([clara, ouro], 104 * k, 330 * k), y = 125 * k + (330 * k - t.alto) / 2; for (const m of MAOS) for (const l of t.linhas) escreve(l, y, 1, 0, m); letra(38 * k, 600); const p = reparte(pe, F.l - F.x * 2); p.forEach((t, i) => escreve({ t, y: (i - (p.length - 1) / 2) * 44 * k, corpo: 38 * k, peso: 600, w: 0 }, 540 * k, 1)); g.restore(); F.x = x;
}
/** The link preview of a page, or the cover of the film: only the sentence, large */
export async function previa(nome) {
  if (nome === 'agentes') return doPortao(F.l / 1200); const nossa = await previaDe(nome, SIGLA);
  const [cena, t] = PREVIAS[nome], k = F.l / 1200; comecar(); veu = 0; CENAS[cena](); for (let q = 0; q < t * FPS; q++) anda(1 / FPS); fundo(agora * 1000 + 4000);
  sela(34 * k, 250 * k, 1); const frase = nossa ?? T.previas[nome] ?? T.final, alto = frase[2] ? F.alto * .88 : F.alto, x = arruma(frase, F.corpo, alto), y = F.topo + (alto - x.alto) / 2;
  if (frase[2]) { const s = g.createLinearGradient(0, F.a * .62, 0, F.a); s.addColorStop(0, 'rgb(4 7 15 / 0)'); s.addColorStop(.5, 'rgb(4 7 15 / .75)'); g.fillStyle = s; g.fillRect(0, F.a * .62, F.l, F.a * .38); escreve(linha(frase[2], 0, 46 * k), F.a * .88, 1); }
  for (const m of MAOS) for (const l of x.linhas) escreve(l, y, 1, 0, m);
}

const guarda = async (nome, corpo) => { const r = await fetch(`/guardar/${nome}`, { method: 'POST', body: corpo }); if (!r.ok) throw new Error(`Não guardei ${nome}`); };
export async function gravarImagem(nome, arquivo) { imagem(nome); const b = await new Promise(ok => folha.toBlob(ok, 'image/jpeg', .92)); await guarda(arquivo, b); return b.size; }
export async function gravarFrase(nome, arquivo) { await frase(nome); const b = await new Promise(ok => folha.toBlob(ok, 'image/jpeg', .9)); await guarda(arquivo, b); return b.size; }
export async function gravarPrevia(nome, arquivo) { await previa(nome); let b; for (let q = .9; q > .5; q -= .06) { b = await new Promise(ok => folha.toBlob(ok, 'image/jpeg', q)); if (b.size < 200e3 * F.l / 1200) break; } await guarda(arquivo, b); return b.size; }
/** Prepares the piece: joins the case, if it is one, and looks for the voice of each scene in voz/<language>/<piece>/<scene>.wav (or .m4a, .mp3) */
export async function preparar(nome) {
  clipes = {}; if (eCinema(nome)) for (const c of Object.values(CINEMA.clipes).flat()) { const r = await fetch(`cenas/clipes/${casoDe(nome)}/${c}.mp4`).then(r => r.ok ? r : fetch(`cenas/clipes/${c}.mp4`)).catch(() => null); if (!r?.ok) { if (ENSAIO) continue; throw new Error(`Não achei o clipe ${c}. Nada foi gravado.`); } const v = Object.assign(document.createElement('video'), { muted: true, preload: 'auto', src: URL.createObjectURL(await r.blob()) }); await new Promise((ok, nao) => { v.onloadeddata = ok; v.onerror = () => nao(new Error(`Não consegui abrir o clipe ${c}`)); }); clipes[c] = v; }
  const caso = VIDEOS[nome] ? null : (await import(`./casos/${casoDe(nome)}.js`)).default; T = !caso ? BASE : !BASE.soCinema ? comCaso(BASE, caso, SIGLA) : await import(`./linguas/${casoDe(nome)}.js`).then(x => soCinema(x.textos[SIGLA], caso, x.guia)); document.documentElement.lang = T.lingua; vozes = {}; const sons = {};
  for (const c of [...molde(nome).cenas, 'final']) for (const x of ['wav', 'm4a', 'mp3']) { const r = await fetch(`voz/${SIGLA}/${nome}/${c}.${x}`).catch(() => null); if (!r?.ok) continue; sons[c] = await new OfflineAudioContext(1, 1, 48000).decodeAudioData(await r.arrayBuffer()); vozes[c] = sons[c].duration; break; }
  return sons;
}
async function gravarSom(sons, lista, total, fundo) {
  const taxa = 48000, sala = new OfflineAudioContext(2, Math.ceil(total * taxa), taxa); for (const c of lista) if (sons[c.cena]) { const s = sala.createBufferSource(); s.buffer = sons[c.cena]; s.connect(sala.destination); s.start(c.ini + .35); }
  if (fundo) { const b = sala.createBuffer(2, fundo[0].length, taxa), s = sala.createBufferSource(), v = sala.createGain(); fundo.forEach((x, i) => b.copyToChannel(x, i)); s.buffer = b; s.connect(v).connect(sala.destination); s.start(); for (const c of lista) if (sons[c.cena]) { v.gain.setTargetAtTime(.35, c.ini, .15); v.gain.setTargetAtTime(1, c.ini + .35 + sons[c.cena].duration, .3); } }
  const pronta = await sala.startRendering(), lados = [0, 1].map(i => pronta.getChannelData(i)), pacotes = []; let config; const cod = new AudioEncoder({ error: e => { throw e; }, output: (p, m) => { if (m?.decoderConfig?.description) config = m.decoderConfig.description; const dados = new Uint8Array(p.byteLength); p.copyTo(dados); pacotes.push({ dados }); } });
  cod.configure({ codec: 'mp4a.40.2', sampleRate: taxa, numberOfChannels: 2, bitrate: 128000 });
  for (let i = 0; i < lados[0].length; i += 4800) { const n = Math.min(4800, lados[0].length - i), junto = new Float32Array(n * 2); lados.forEach((x, k) => junto.set(x.subarray(i, i + n), k * n)); const d = new AudioData({ format: 'f32-planar', sampleRate: taxa, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i / taxa * 1e6), data: junto }); cod.encode(d); d.close(); }
  await cod.flush(); cod.close(); return { taxa, canais: 2, config: ArrayBuffer.isView(config) ? config.buffer.slice(config.byteOffset, config.byteOffset + config.byteLength) : config, pacotes };
}
export async function conferirCortes(nome, arquivo, lista) {
  if (!lista) { await preparar(nome); lista = tempos(nome, T, vozes); } const b = typeof arquivo === 'string' ? await fetch(arquivo).then(r => { if (!r.ok) throw new Error(`Não achei ${arquivo}`); return r.blob(); }) : arquivo;
  const v = Object.assign(document.createElement('video'), { muted: true, preload: 'auto', src: URL.createObjectURL(b) }); await new Promise((ok, nao) => { v.onloadeddata = ok; v.onerror = () => nao(new Error('O vídeo pronto não abre')); });
  const mini = Object.assign(document.createElement('canvas'), { width: 108, height: Math.round(108 * F.a / F.l) }).getContext('2d', { willReadFrequently: true }), n = Math.round(v.duration * FPS), vistos = new Map(), soltos = []; mini.imageSmoothingQuality = 'high'; let olhados = 0;
  const ve = async q => { if (vistos.has(q)) return vistos.get(q); const foi = new Promise(ok => v.addEventListener('seeked', ok, { once: true })); v.currentTime = (q + .5) / FPS; await foi; mini.drawImage(v, 0, 0, mini.canvas.width, mini.canvas.height); const x = mini.getImageData(0, 0, mini.canvas.width, mini.canvas.height).data; vistos.set(q, x); return x; };
  const longe = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / (a.length * .75); };
  for (const t of cortes(lista)) { const c = Math.ceil(t * FPS - 1e-4); vistos.clear(); for (let q = Math.max(1, c - 2); q <= Math.min(n - 2, c + 2); q++) { olhados++; if (Math.min(longe(await ve(q), await ve(q - 1)), longe(await ve(q), await ve(q + 1))) > 5) soltos.push(q / FPS); } }
  URL.revokeObjectURL(v.src); return { cortes: cortes(lista).length, olhados, soltos: [...new Set(soltos)] };
}
export async function gravarVideo(nome, arquivo, nitidez = 3.1) {
  const sons = await preparar(nome), lista = tempos(nome, T, vozes), total = lista.at(-1).ini + lista.at(-1).dura, som = eCinema(nome) || Object.keys(sons).length ? await gravarSom(sons, lista, total, eCinema(nome) && compor(lista, total)) : undefined;
  const quadros = []; let conf, erro; const cod = new VideoEncoder({ error: e => { erro = e; }, output: (c, m) => { if (m?.decoderConfig) conf = m.decoderConfig; const dados = new Uint8Array(c.byteLength); c.copyTo(dados); quadros.push({ dados, chave: c.type === 'key', t: c.timestamp }); } });
  cod.configure({ codec: 'avc1.640028', width: F.l, height: F.a, bitrate: Math.round(nitidez * F.l * F.a), framerate: FPS, latencyMode: 'quality', avc: { format: 'avc' } });
  for await (const { q } of filme(nome)) { const v = new VideoFrame(folha, { timestamp: Math.round(q * 1e6 / FPS), duration: Math.round(1e6 / FPS) }); cod.encode(v, { keyFrame: q % 60 === 0 }); v.close(); while (cod.encodeQueueSize > 3 && !erro) await new Promise(r => setTimeout(r, 2)); if (erro) throw erro; }
  await cod.flush(); cod.close(); if (quadros.some((x, i) => i && x.t <= quadros[i - 1].t)) throw new Error('Quadros fora de ordem');
  const b = new Blob(mp4({ l: F.l, a: F.a, fps: FPS, avcC: conf.description, cor: conf.colorSpace, quadros, som }), { type: 'video/mp4' }); if (eCinema(nome)) { const ruim = (await conferirCortes(nome, b, lista)).soltos; if (ruim.length) throw new Error(`Quadro solto no corte a ${ruim.map(x => x.toFixed(2)).join(' s, ')} s. Nada foi gravado.`); } await guarda(arquivo, b); let ouvido; if (som) { const x = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(await b.arrayBuffer()); ouvido = medir([0, 1].map(i => x.getChannelData(i))); }
  return { bytes: b.size, segundos: quadros.length / FPS, voz: Object.keys(sons).length > 0, ouvido };
}
export async function paraPagina(nome, origem, arquivo, daCena, nitidez = 1.1) {
  const sons = await preparar(nome), lista = tempos(nome, T, vozes), b = await fetch(origem).then(r => { if (!r.ok) throw new Error(`Não achei ${origem}`); return r.blob(); }), cru = await b.arrayBuffer(); void sons;
  const v = Object.assign(document.createElement('video'), { muted: true, preload: 'auto', src: URL.createObjectURL(b) }); await new Promise((ok, nao) => { v.onloadeddata = ok; v.onerror = () => nao(new Error('O vídeo pronto não abre')); });
  const l = 720, a = Math.round(l * v.videoHeight / v.videoWidth / 2) * 2, n = Math.round(v.duration * FPS), tela = Object.assign(document.createElement('canvas'), { width: l, height: a }), p = tela.getContext('2d'); p.imageSmoothingQuality = 'high';
  const vai = async q => { const foi = new Promise(ok => v.addEventListener('seeked', ok, { once: true })); v.currentTime = (q + .5) / FPS; await foi; p.drawImage(v, 0, 0, l, a); };
  const quadros = []; let conf, erro; const cod = new VideoEncoder({ error: e => { erro = e; }, output: (c, m) => { if (m?.decoderConfig) conf = m.decoderConfig; const dados = new Uint8Array(c.byteLength); c.copyTo(dados); quadros.push({ dados, chave: c.type === 'key' }); } });
  cod.configure({ codec: 'avc1.64001f', width: l, height: a, bitrate: Math.round(nitidez * l * a), framerate: FPS, latencyMode: 'quality', avc: { format: 'avc' } });
  const cena = lista.find(c => c.cena === daCena), alvo = Math.round((cena.ini + cena.dura * .72) * FPS); let capa;
  for (let q = 0; q < n; q++) { await vai(q); const f = new VideoFrame(tela, { timestamp: Math.round(q * 1e6 / FPS), duration: Math.round(1e6 / FPS) }); cod.encode(f, { keyFrame: q % 60 === 0 }); f.close(); if (q === alvo) capa = await reduz(tela); while (cod.encodeQueueSize > 3 && !erro) await new Promise(r => setTimeout(r, 2)); if (erro) throw erro; }
  await cod.flush(); cod.close(); URL.revokeObjectURL(v.src);
  const ouve = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(cru).catch(() => null), som = ouve && await gravarSom({}, [], n / FPS, [0, 1].map(i => ouve.getChannelData(Math.min(i, ouve.numberOfChannels - 1))));
  const leve = new Blob(mp4({ l, a, fps: FPS, avcC: conf.description, cor: conf.colorSpace, quadros, som }), { type: 'video/mp4' }); await guarda(`${arquivo}.mp4`, leve); await guarda(`${arquivo}-capa.jpg`, capa); return { bytes: leve.size, segundos: n / FPS, capa: capa.size };
}
const reduz = de => { const c = Object.assign(document.createElement('canvas'), { width: 360, height: Math.round(360 * de.height / de.width) }), p = c.getContext('2d'); p.imageSmoothingQuality = 'high'; p.drawImage(de, 0, 0, c.width, c.height); return new Promise(ok => c.toBlob(ok, 'image/jpeg', .8)); };
export async function capaDe(origem, arquivo) { const b = await createImageBitmap(await (await fetch(origem)).blob()), c = await reduz(b); await guarda(arquivo, c); return c.size; }
export async function gravarProva(nome, arquivo) {
  await preparar(nome); const lista = tempos(nome, T), w = Math.round(F.l * .42), h = Math.round(F.a * .42), prova = Object.assign(document.createElement('canvas'), { width: w * 5, height: h * Math.ceil(lista.length / 5) }), p = prova.getContext('2d'); let i = 0;
  for await (const _ of filme(nome, true)) { p.drawImage(folha, i % 5 * w, Math.floor(i / 5) * h, w, h); i++; }
  const b = await new Promise(ok => prova.toBlob(ok, 'image/jpeg', .88)); await guarda(arquivo, b); return { bytes: b.size, segundos: lista.at(-1).ini + lista.at(-1).dura };
}
window.kit = { paraPagina, capaDe, gravarImagem, gravarFrase, gravarPrevia, gravarProva, gravarVideo, conferirCortes, preparar, imagem, filme, F, folha };
// Opened by a person, it plays the video asked for or shows the picture
if (busca.has('previa')) await previa(busca.get('previa')); else if (busca.has('frase')) await frase(busca.get('frase')); else if (busca.has('imagem')) imagem(busca.get('imagem')); else if (busca.has('video')) { await preparar(busca.get('video')); let f = filme(busca.get('video')); const toca = async () => { if ((await f.next()).done) f = filme(busca.get('video')); requestAnimationFrame(toca); }; toca(); }
