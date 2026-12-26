// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The film's script: the order of the scenes and what the planet and the crowd do in each. What it says is in textos.<idioma>.js.
import { Mundo } from './mundo.js';
import { telao } from './telao.js';
import { quantas } from '../../idiomas/palavras.js';
const T = (await import(`./textos.${document.documentElement.lang.slice(0, 2)}.js`)).default;
const LINGUA = document.documentElement.lang;
if (Mundo) filme(); else document.body.classList.add('sem-3d');

function filme() {
  const $ = s => document.querySelector(s), corpo = document.body, E = Mundo.E, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const EM_PE = innerHeight > innerWidth, PERTO = EM_PE ? 3.3 : 2.35, CHAO = EM_PE ? -.5 : -.92;
  Object.assign(E, { dist: PERTO, y: CHAO });

  let agora = 0, ultimo = 0, vez = 0, esperas = [], giros = [], media = 16, pesado = 0;
  const espera = s => new Promise((ok, nao) => esperas.push({ fim: agora + s, ok, nao }));
  const suave = k => k * k * (3 - 2 * k), solta = k => 1 - (1 - k) ** 3, reta = k => k;
  function leva(nome, para, dura = 1, curva = suave, onde = E) {
    giros = giros.filter(g => !(g.onde === onde && g.nome === nome));
    if (calmo) dura = Math.min(dura, .01);
    return new Promise(ok => giros.push({ onde, nome, de: onde[nome], para, ini: agora, dura, curva, ok }));
  }
  function quadro(ms) {
    const cru = ms - ultimo, dt = Math.min(.05, cru / 1000) * filmeAberto.ritmo; ultimo = ms; agora += dt;
    for (const g of [...giros]) { const k = Math.min(1, (agora - g.ini) / g.dura); g.onde[g.nome] = g.de + (g.para - g.de) * g.curva(k); if (k >= 1) { giros.splice(giros.indexOf(g), 1); g.ok(); } }
    for (const e of [...esperas]) if (agora >= e.fim) { esperas.splice(esperas.indexOf(e), 1); e.ok(); }
    if (!calmo && !giros.some(g => g.nome === 'lon')) E.lon += dt * 1.6;
    if (E.poucos > .001) { const novo = lugarDosSeis(); E.seis = novo.map((p, i) => p.map((v, j) => E.seis[i] && !calmo ? E.seis[i][j] + (v - E.seis[i][j]) * .1 : v)); } else E.seis = [];
    E.sombra = G.ceu * (clipe.aberto && !calmo ? .88 + .12 * Math.sin(ms / 230) * Math.sin(ms / 710) : 1); if (G.ceu > .004 && sombra?.pintar(ms)) Mundo.ceu(sombra.tela);
    Mundo.pintar(calmo ? 1 : agora); multidao?.pintar(ms, G);
    if (sombra || multidao) { media += (Math.min(cru, 200) - media) * .05; if (filmeAberto.poupa && media > 48 && ++pesado > 60) { pesado = 0; media = 16; if (sombra) { sombra = null; Mundo.ceu(null); } else { multidao = null; $('#gente').remove(); } } }
    requestAnimationFrame(quadro);
  }
  function pular() { const e = esperas; esperas = []; e.forEach(x => x.nao('pulou')); }
  addEventListener('unhandledrejection', e => { if (e.reason === 'pulou') e.preventDefault(); });

  const CALADA = { forca: 1, acesas: 0, ouro: 0, frio: .8, so: 0, falta: 0, vaga: 0, brilho: 1, neblina: .6 }, G = { ...CALADA, forca: 0, ceu: 0 };
  const SOZINHA = { so: 1, frio: 1, ouro: .25, neblina: .05 }, INICIO = { acesas: .3, ouro: .25, frio: .9, ceu: .8 };
  let multidao = null, agoraGente = {};
  const gente = (estado, dura = 2.5) => { const e = { ...CALADA, ...estado }; e.ceu ??= (.16 + .62 * e.acesas) * (1 - e.so); agoraGente = estado; for (const n in e) leva(n, e[n], dura, suave, G); };
  const LUGAR = (l, h) => ({ horizonte: h * (l > h ? .81 : .84), escala: l > h ? Math.min(h * .046, l * .032) : l * .062, eu: .5, fim: [h * 1.4, h * 1.6] });
  import('../../chamado/multidao.js').then(m => { multidao = m.multidao($('#gente'), { sozinha: true, lugar: LUGAR }); }).catch(() => {});

  let sombra = null; const caber = () => sombra?.medir(innerWidth, innerHeight * Mundo.altura); addEventListener('resize', caber);
  import('../../chamado/sombra.js').then(m => { sombra = m.sombra(); caber(); }).catch(() => {});

  const PORTA = { entrada: '#entrar', escolha: '#escolha button', pacto: '#assinar', fim: '#construir' };
  const clipe = telao($('#telao'), { titulo: T.clipe.titulo, lingua: LINGUA, mudou(aberto) {
    corpo.classList.toggle('com-telao', aberto); const e = { ...agoraGente }; if (corpo.dataset.cena === 'entrada') Object.assign(e, aberto ? { acesas: .8, ouro: .5, frio: .7, ceu: 1 } : INICIO); gente(e, 1.6);
    $(corpo.dataset.cena === 'entrada' && !aberto ? '#tocar' : PORTA[corpo.dataset.cena] ?? '#pular').focus({ preventScroll: true });
  } });
  const canto = document.createElement('button'); canto.id = 'canto'; canto.type = 'button'; canto.setAttribute('aria-label', `People Have The Power. ${T.clipe.tocar}`);
  canto.append($('#tocar svg').cloneNode(true), Object.assign(document.createElement('span'), { textContent: 'People Have The Power', lang: 'en' })); $('main').before(canto); canto.addEventListener('click', clipe.abrir);
  $('#tocar').addEventListener('click', clipe.abrir); $('#fechar-clipe').addEventListener('click', clipe.fechar); addEventListener('keydown', e => { if (e.key === 'Escape') clipe.fechar(); });

  const voz = $('#voz'), lePara = texto => 1.9 + quantas(texto, LINGUA) * .42;
  async function diz(texto, fica = 0, classe = '') {
    fica = Math.max(fica, lePara(texto));
    const p = document.createElement('p'); p.className = classe; p.textContent = texto;
    voz.replaceChildren(p); void p.offsetWidth; p.classList.add('vem');
    await espera(fica); p.classList.remove('vem'); await espera(.55);
  }
  const cala = () => voz.replaceChildren();
  function vaiAte(lon, dura) { while (lon - E.lon > 180) lon -= 360; while (lon - E.lon < -180) lon += 360; leva('lon', lon, dura); }

  const ONDE_CAIU = [[21, 52], [77, 24], [-99, 19], [36, -2]];
  function lugarDosSeis() {
    const l = innerWidth, a = innerHeight, p = voz.firstElementChild, topo = p?.offsetTop ?? a * .21, base = topo + (p?.offsetHeight ?? a * .16), caixa = clipe.lugar(), deitado = l > a && l > 800;
    const fila = (x0, x1, y, r, curva) => [-1, -.6, -.2, .2, .6, 1].map(u => [(x0 + x1) / 2 + u * ((x1 - x0) / 2 - r * 1.3), y + curva * u * u, r]);
    if (caixa) return deitado ? fila(0, caixa.left, a * .17, Math.min(a * .055, caixa.left / 15), a * .06) : fila(0, l, base + l * .13, l * .058, l * .03);
    if (!deitado) { const r = Math.min(l * .066, (topo - 22) / 2.9); return fila(0, l, topo - r * 1.9 - 10, r, r * .9); }
    const r = Math.min(a * .06, (topo - 28) / 2.1), cy = a * (1 - CHAO) / 2, longe = (cy - topo + r + 14) / Math.cos(.21), abre = Math.min(1.12, Math.asin(Math.min(1, (l / 2 - r * 1.2) / longe)));
    return [-1, -.64, -.21 / abre, .21 / abre, .64, 1].map(u => [l / 2 + Math.sin(u * abre) * longe, cy - Math.cos(u * abre) * longe, r]);
  }
  const limpaOCeu = dura => { for (const n of ['ataque', 'obscuro', 'poucos', 'cordas', 'alianca', 'ferida', 'aviso']) leva(n, 0, dura); };
  async function mundoMudou() {
    const [explodem, obscuros] = T.ataques, [governos, poucos, quem, mao] = T.poucos, [pacto, nunca] = T.pactos;
    corpo.dataset.cena = 'fala'; E.lon = -50; leva('geral', 1, 3.5); gente({ acesas: .85, ouro: .45, frio: .7 }, 3.5); await espera(1.6);
    await diz(T.mudou[0], 2.3); await diz(T.mudou[1], 2.4);
    leva('ataque', 1, 3.2, k => k * k * .92 + k * .08); leva('lon', E.lon + 58, 10.5); gente({ acesas: .6, ouro: .3, frio: .8, ceu: .2 }, 3); await diz(explodem, 4.6);
    leva('ataque', .25, 2.5); leva('obscuro', .92, 5.2); leva('geral', .72, 4); gente({ acesas: .4, ouro: .16, frio: .8, ceu: 0 }, 3); await diz(obscuros, 5);
    leva('obscuro', 0, 2.6); leva('ataque', 0, 2.2); leva('geral', 1, 2);
    for (let i = 0; i < ONDE_CAIU.length; i++) {
      const [lon, lat] = ONDE_CAIU[i], resta = 1 - (i + 1) / 4; E.onde[i] = [lon, lat]; vaiAte(lon - 6, 1.7); leva('lat', lat * .55 + 24, 1.7);
      const fala = diz(T.quedas[i], 3); await espera(1.25); leva(i, .2, .8, solta, E.apagao); gente({ acesas: .06 + .7 * resta, ouro: .05 + .35 * resta, frio: .7 }, 1.6); await fala;
    }
    leva('geral', .42, 2.5); gente({ acesas: .03, frio: .6 }); await diz(governos, 2.3);
    E.giro = E.lon; leva('lat', 26, 3); leva('poucos', 1, 1.8); leva('cordas', 1, 3.4); leva('geral', .62, 2.5); leva('obscuro', .9, 6.2); leva('ataque', .3, 4); gente({ frio: .75, ceu: 0 }, 2); await diz(poucos, 5.4);
    leva('cordas', 0, 1.2); leva('obscuro', 0, 1.5); leva('ataque', 0, 1); leva('geral', .04, 1.6); leva('poucos', 1.35, 3); for (let i = 0; i < 4; i++) leva(i, 0, 1.4, suave, E.apagao); gente({ frio: 1, neblina: .2, ceu: 0 }, 2); await diz(quem, 3.2); await espera(.5);
    const fala = diz(mao, 6.2); leva('cordas', 1, 1.1, solta); leva('poucos', 1, 1.1); leva('geral', .8, 1.1); await espera(1.3);
    for (const [mundo, eles, pausa] of [[.03, 1.8, 1.1], [.8, 1, 1.2], [.03, 1.8, 1.1]]) { leva('geral', mundo, .8); leva('poucos', eles, .8); await espera(pausa); }
    await fala;
    leva('poucos', 0, 1.4); leva('cordas', 0, .9); vaiAte(-26, 2.6); leva('lat', EM_PE ? 33 : 40, 2.6); leva('geral', .05, 2); leva('alianca', 1, 2.8); gente(SOZINHA, 3);
    const todos = diz(pacto, 7.4); await espera(3.9); leva('ferida', 1, .3, solta); await espera(.75); leva('aviso', 1, 1.7, solta); await espera(.9); leva('ferida', 0, 1.2); await todos;
    leva('alianca', 0, 1.6); leva('geral', .03, 1.5); await diz(nunca, 2.9); await espera(1.1);
  }
  async function agoraTem() {
    corpo.dataset.cena = 'fala'; limpaOCeu(.6); gente({ acesas: 1, ouro: .72, frio: .34 }, 1.8); for (let i = 0; i < 4; i++) leva(i, 0, 1.6, solta, E.apagao);
    E.geral = calmo ? 1.2 : .035; leva('geral', 1.35, 1.3, solta); await diz(T.agora, 3.2, 'forte'); leva('geral', 1, 2);
  }

  const CASOS = { pessoa: { onde: [121, 14.6], dia: 23 }, grupo: { onde: [37, -1.3], dia: 31 }, negocio: { onde: [-103.3, 20.7], dia: 12 }, hospital: { onde: [19.9, 50], dia: 19 } };
  let escolher;
  function escolha() {
    corpo.dataset.cena = 'escolha'; cala(); leva('lat', 26, 2); gente({ acesas: .55, ouro: .35, frio: .55 }); $('#escolha button').focus({ preventScroll: true });
    return new Promise(ok => { escolher = ok; });
  }
  document.querySelectorAll('[data-quem]').forEach(b => b.addEventListener('click', () => escolher?.(b.dataset.quem)));

  const painel = { dia: 1 }, bonito = n => Math.round(n).toLocaleString(`${LINGUA}-u-nu-latn`);
  let numero = 0, ultimoDia = 0;
  (function contar() { const d = Math.round(painel.dia); if (d !== ultimoDia) { ultimoDia = d; $('#dia').textContent = bonito(d); $('#buscas').textContent = bonito(d * 1440); } requestAnimationFrame(contar); })();
  function anota(titulo, texto) {
    const li = document.createElement('li'), b = document.createElement('b'); b.textContent = titulo; li.append(b, texto);
    $('#passos').append(li); while ($('#passos').children.length > 5) $('#passos').firstChild.remove(); void li.offsetWidth; li.classList.add('vem');
  }
  const comNumero = (texto, n) => texto.includes('{n}') ? texto.replace('{n}', n) : `${texto} ${n}`;
  const estado = (texto, tipo) => { $('#estado').textContent = texto; $('#caso').dataset.estado = tipo; };

  async function levante(quem) {
    const { onde, dia } = CASOS[quem], c = T.casos[quem], x = T.caso, p = x.passos, largo = innerWidth > innerHeight && innerWidth > 800, alto = v => v - (clipe.aberto ? largo ? .16 : .2 : 0);
    corpo.dataset.cena = 'fala'; cala();
    Object.assign(E, { junta: 0, vacina: 0, fio: 0, branco: 0, centro: 0, planeta: 0, malha: 0, sua: 0, suaViagem: 0, domo: 1 });
    E.apagao[4] = 0; E.onde[4] = onde; painel.dia = 1; $('#passos').replaceChildren(); $('#numero').textContent = String(++numero).padStart(4, '0');
    vaiAte(onde[0], 3.2); leva('foco', 1, 3.6); leva('x', 0, 3); leva('y', largo ? -.12 : .1, 3.2); leva('centro', 1, 2); gente({ acesas: .3, ouro: .2, frio: .7 }, 3);
    await espera(2.6); const cai = diz(c.queda[0], 3); await espera(.5);
    leva(4, .34, 1.2, solta, E.apagao); leva('centro', .05, .5); leva('geral', .5, 1.5); gente(SOZINHA, 1.8); await cai; await diz(c.queda[1], 3); await espera(.7);

    leva('centro', .5, 1.4); gente({ acesas: .1, ouro: .25, frio: .5 }, 1.6); await diz(x.entro, 2.3, 'forte');
    corpo.dataset.cena = 'caso'; estado(x.aberto, 'aberto'); leva('x', largo ? .3 : 0, 2.4); leva('y', alto(largo ? -.06 : .42), 2.4);
    leva('geral', .85, 4); leva('junta', 1, 8.5, reta); leva('centro', 1, 6); gente({ acesas: .7, ouro: .6, frio: .35 }, 9);
    await espera(1.2); anota(p.boletim, x.boletim);
    await espera(3); anota(p.aberto, c.escudo);
    await espera(3.8); anota(p.inquerito, `${x.distribuido} ${c.entram}`);
    await espera(4); leva('fio', 1, 4); gente({ acesas: 1, ouro: .66, frio: .36 }, 4); estado(x.investiga, 'aberto'); anota(p.investigacao, x.comeca);
    await espera(4.2); E.domo = 2.4; leva('domo', 1.25, 2, solta); anota(p.descoberta, c.acha);
    await espera(4.6); leva('vacina', 3.7, 3.6); leva(4, 0, 2.4, solta, E.apagao); anota(p.vacina, c.vacina);
    await espera(4.6); anota(p.cobranca, c.cobra); painel.dia = 1; leva('dia', 3, 2.5, solta, painel);
    await espera(4.8); anota(comNumero(x.dia, 3), c.meio); gente({ acesas: .55, ouro: .5, frio: .35 }, 4); await espera(5);

    corpo.dataset.cena = 'tempo'; estado(x.investiga, 'aberto');
    const anos = 12; leva('dia', dia, anos, reta, painel); leva('dia', 1, 1); leva('hora', E.hora + Math.PI * 2 * 9, anos + .5, k => k * k * (2.4 - 1.4 * k));
    leva('geral', .3, 5); leva('fio', 0, 5); leva('domo', .9, 4); leva('y', largo ? -.42 : .1, 3);
    gente({ acesas: .2, ouro: .2, frio: .5 }, 3); await diz(x.tempo[0], 2.1); gente({ acesas: .04, ouro: .06, frio: .5 }, 2.4); await diz(x.tempo[1], 2.2); await espera(.3);
    gente({ acesas: .85, ouro: .7, frio: .25 }, 1.8); await diz(x.tempo[2], 2.6, 'forte'); await espera(.4);
    corpo.dataset.cena = 'caso'; leva('dia', 0, 1.6); leva('fio', 1, 2.5); leva('geral', .9, 2); leva('y', alto(largo ? -.06 : .42), 2.4);
    anota(comNumero(x.dia, bonito(dia)), c.novo); await espera(5);
    leva('branco', 1, 1.4); leva('centro', 1.7, 1.2); leva('domo', 1.8, 1.2); E.vacina = 0; leva('vacina', 3.7, 3.4); gente({ acesas: 1, ouro: .78, frio: .32, brilho: 1.2 }, 1.8);
    estado(comNumero(x.solucionadoEm, bonito(dia)), 'solucionado'); anota(p.solucionado, c.fim); await espera(6.5);
  }

  let assinar;
  async function promessa() {
    const [horas, nenhum, todos, ainda] = T.pacto.falas; corpo.dataset.cena = 'fala'; cala();
    leva('foco', 0, 4.2); leva('x', 0, 3.5); leva('y', CHAO, 4); leva('fio', 0, 2); leva('lat', 26, 3); leva('centro', .8, 3); leva('branco', 1, 1); leva('domo', 1.2, 2); leva('junta', 1, 2); leva('dia', 0, 1); leva('geral', .9, 2); leva(4, 0, 2, solta, E.apagao);
    gente({ acesas: .8, ouro: .7, frio: .2 }, 3); await espera(2); await diz(horas); await diz(nenhum); gente({ acesas: 1, ouro: .75, frio: .32 }, 2); await diz(todos, 3.4, 'forte');
    lugarVago(); await diz(ainda, 3);
  }
  const lugarVago = () => { leva('junta', 0, 3.4); leva('centro', 0, 2.6); gente({ falta: .3, vaga: 1, acesas: .42, ouro: .42, frio: .35 }, 3); };
  async function pacto() {
    corpo.dataset.cena = 'pacto'; cala(); lugarVago(); leva('sua', .75, 1.5); $('#assinar').focus({ preventScroll: true });
    await new Promise(ok => { assinar = ok; });
    corpo.dataset.cena = 'fala'; gente({ acesas: 1, ouro: .8, frio: .3, brilho: 1.15 }, 2.2); leva('sua', 1.3, .4); await leva('suaViagem', 1, 2.3);
    leva('sua', .5, 2); E.vacina = 0; E.onde[4] = [E.lon + 4, 20]; E.centro = 0; E.junta = 0; E.fio = 0; leva('vacina', 3.7, 3); subir(); await espera(4.5);
  }
  const subir = () => { leva('geral', 1.4, 1); leva('planeta', 1, 4.6); leva('y', EM_PE ? .1 : .02, 4.5); leva('dist', EM_PE ? 5.2 : 3.75, 4.5); leva('malha', 1, 5); };
  function fim() {
    corpo.dataset.cena = 'fim'; document.dispatchEvent(new CustomEvent('openpol-gesto', { detail: 'filme-fim' })); cala(); subir(); gente({ acesas: 1, ouro: .7, frio: .4 }, 2); ($('#construir') ?? $('#de-novo')).focus({ preventScroll: true });
  }
  $('#assinar').addEventListener('click', () => assinar?.());

  /* ---------- the order of the scenes. Skip leads to the next place where the person does something: at the start, to the choice of who is under attack; after that, to the next scene ---------- */
  /** True if the person skipped this scene */
  const cena = async f => { try { await f(); return false; } catch (e) { if (e !== 'pulou') throw e; return true; } };
  async function ciclo(minha, inicio) {
    const minhaVez = () => minha === vez;
    if (inicio) for (const parte of [mundoMudou, agoraTem]) { const pulou = await cena(parte); if (!minhaVez()) return; if (pulou) { limpaOCeu(.6); for (let i = 0; i < 4; i++) leva(i, 0, 1, solta, E.apagao); leva('geral', 1, 1.4); break; } }
    const q = await escolha(); if (!minhaVez()) return;
    for (const parte of [() => levante(q), promessa, pacto]) { await cena(parte); if (!minhaVez()) return; }
    fim();
  }
  function comecar(inicio) {
    vez++; pular(); giros = []; cala();
    Object.assign(E, { foco: 0, x: 0, y: CHAO, dist: PERTO, lat: 26, planeta: 0, malha: 0, junta: 0, fio: 0, vacina: 0, centro: 0, branco: 0, sua: 0, suaViagem: 0, dia: 0, ataque: 0, obscuro: 0, poucos: 0, cordas: 0, alianca: 0, ferida: 0, aviso: 0, geral: inicio ? 0 : 1 });
    E.apagao.fill(0); ciclo(vez, inicio);
  }
  // Start opens the clip on the big screen and starts the film, on the same tap, which is what lets the browser play with sound. If it does not, the player waits in view. Closing the clip does not touch the film.
  $('#entrar').addEventListener('click', () => { if (location.protocol !== 'file:') clipe.abrir(); comecar(true); });
  $('#de-novo').addEventListener('click', () => comecar(false));
  $('#levar')?.addEventListener('click', async ev => {
    const b = ev.currentTarget, { texto, link, copiado } = b.dataset, tudo = [texto, link].filter(Boolean).join('\n');
    try { if (navigator.share) await navigator.share({ text: tudo }); else { await navigator.clipboard.writeText(tudo); b.textContent = copiado; } } catch { /* the person gave up */ }
  });
  $('#pular').addEventListener('click', pular);

  const filmeAberto = window.__abertura = { E, G, painel, comecar, poupa: true, ritmo: 1 };
  E.geral = .3; gente(INICIO, 3); requestAnimationFrame(quadro);
}
