// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The scene of the simulation: in the middle, the person who was attacked. The teams light up around, requests go out and come back, and the lights of those on guard close the circle.
import { h, botao } from './tela.js';
import { hexagono } from '../design/pecas/hex.js';
import { prepararLuz } from '../design/pecas/escudo.js';
import { simbolo } from './simbolos.js';
import { NEGOCIO_ALTO, NEGOCIO_BAIXO, desenharNegocio, ondeFica } from './cena-negocio.js';
import { DENUNCIA_ALTO, DENUNCIA_BAIXO, criarMundo } from './cena-denuncia.js';
import S from './simulacao.pt.js';
import N from './negocio.pt.js';
import Q from './denuncia.js';

const ALTO = { caixa: [200, 168], r: 22, eu: 32, passo: 17, vazio: 122, cerco: 138, equipes: { plantao: [0, -86], detetive: [75, -43], cartorio: [75, 43], guarda: [0, 86], inteligencia: [-75, 43], pericia: [-75, -43] }, fora: [[158, 0], [150, -122], [150, 122]], ataque: [-158, 0], nomes: true, rua: [64, -148], volta: [0, 0, 120, 138] };
const BAIXO = { caixa: [200, 92], r: 15.5, eu: 24, passo: 15, vazio: 86, cerco: 88, equipes: { plantao: [-34, -50], detetive: [34, -50], cartorio: [68, 0], guarda: [34, 50], inteligencia: [-34, 50], pericia: [-68, 0] }, fora: [[158, -12], [128, -66], [128, 48]], ataque: [-150, -14], nomes: false, rua: [70, -84], volta: [0, 0, 110, 80] };
const D = { plantao: 'M-6 4l6-10 6 10M-8 6h16', detetive: 'M4 4l5 5M-1-7a6 6 0 1 0 0 12 6 6 0 0 0 0-12', cartorio: 'M-6-8h9l4 4V9H-6ZM-3 0h6M-3 4h4', guarda: 'M0-9l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9v-6Z', inteligencia: 'M0-7v5M-2 1l-5 5M2 1l5 5M0-9.500v.1M-8.500 8v.1M8.500 8v.1', pericia: 'M-8 1l5 5L8-6' };
const luzes = ({ caixa: [X, Y], passo, vazio }) => { const l = []; for (let j = -14; j <= 14; j++) for (let i = -16; i <= 16; i++) { const x = (i + (j % 2 ? .5 : 0)) * passo, y = j * passo * .866; if (Math.abs(x) < X - 5 && Math.abs(y) < Y - 5 && Math.hypot(x, y) > vazio) l.push([x, y]); } return l.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)); };
const aoLado = L => luzes({ ...L, vazio: -1 }).filter(([x, y]) => { const k = L.r / 25, longe = ([a, b], rx, ry) => Math.abs(x - a) > rx || Math.abs(y - b) > ry; return longe(L.negocio, L.pecas[1][0] + 50 * k, L.pecas[2][1] + 66 * k) && longe(L.ataque, L.re * 6, L.re * (L.nomes ? 7.4 : 5.4)) && longe(L.casa, 34, 40) && L.fora.every(p => longe(p, 38, 44)); });
const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function criarCena({ aoPausar, aoAdiantar }) {
  prepararLuz(); const C = S.cena, svg = h('div.ce-desenho', { 'aria-hidden': 'true' });
  let L = ALTO, LUZES = [], negocio = null, pecas = new Map(), denuncia = null, mundo = null;
  const no = (classe, [x, y], nome, dentro = '', r = L.r) => `<g class="ce-no ${classe}" transform="translate(${x} ${y})"><path class="ce-hex" d="${hexagono(0, 0, r)}"/><g transform="scale(${(r / 22).toFixed(2)})">${dentro}</g>${nome ? `<text y="${r + 14}">${nome}</text>` : ''}</g>`;
  const pintar = () => { const baixo = matchMedia('(max-width: 60rem)').matches; svg.classList.remove('cd-coberto'); if (denuncia) { mundo = criarMundo(svg, baixo ? DENUNCIA_BAIXO : DENUNCIA_ALTO, denuncia, calmo); return; } mundo = null; L = negocio ? (baixo ? NEGOCIO_BAIXO : NEGOCIO_ALTO) : baixo ? BAIXO : ALTO; LUZES = negocio ? aoLado(L) : luzes(L); const [X, Y] = L.caixa, A = L.ataque, chao = `<g class="ce-luzes">${LUZES.map(([x, y]) => `<path d="${hexagono(x, y, L.passo * .4)}"/>`).join('')}</g>`;
    if (negocio) { pecas = ondeFica(L, negocio); svg.innerHTML = `<svg viewBox="${-X} ${-Y} ${2 * X} ${2 * Y}">${chao}${desenharNegocio(L, negocio, no)}${Object.entries(L.equipes).map(([id, p]) => no(`ce-equipe ce-e-${id}`, p, '', `<path class="ce-traco" d="${D[id]}"/>`, L.re)).join('')}<g class="ce-voos"></g></svg>`; return; }
    svg.innerHTML = `<svg viewBox="${-X} ${-Y} ${2 * X} ${2 * Y}">${chao}
    <path class="ce-cerco" pathLength="1" d="${hexagono(0, 0, L.cerco, 14)}"/><path class="ce-fio" d="M${A[0] + L.r} ${A[1]}L${-L.eu} 0"/><g class="ce-rotas"></g><g class="ce-linhas">${Object.entries(L.equipes).map(([id, [x, y]]) => `<path class="ce-l-${id}" d="M0 0L${x} ${y}"/>`).join('')}</g><g class="ce-fora"></g>${no('ce-ataque', A, C.ataque, '<path class="ce-traco" d="M-6-6L6 6M6-6L-6 6"/>', L.r * .9)}
    ${Object.entries(L.equipes).map(([id, p]) => no(`ce-equipe ce-e-${id}`, p, L.nomes && S.equipes[id], `<path class="ce-traco" d="${D[id]}"/>`)).join('')}
    <g class="ce-no ce-voce"><circle class="ce-halo" r="${L.eu * 1.8}" fill="url(#op-brilho)"/><path class="ce-hex" d="${hexagono(0, 0, L.eu)}"/><path class="ce-gente" transform="scale(${L.eu / 32})" d="M0-13a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13ZM-12 15c0-8 5-12 12-12s12 4 12 12Z"/>${L.nomes ? `<text y="46">${C.voce}</text>` : ''}</g><g class="ce-voos"></g></svg>`; };
  const abrirLugar = ([a, b]) => { const l = acha('.ce-luzes')?.children ?? []; LUZES.forEach(([x, y], i) => { if (Math.abs(x - a) < 46 && y > b - L.r - 9 && y < b + L.r + 23) l[i]?.classList.add('some'); }); };
  const acha = s => svg.querySelector(s), acende = (s, c = 'aceso') => acha(s)?.classList.add(c);
  const dia = h('b'), hora = h('span'), gente = h('p.ce-gente-n'), etapa = h('p.ce-etapa'), trilho = h('div.ce-trilho', { 'aria-hidden': 'true' }), etapas = () => (denuncia ? Q : negocio ? N : C).etapas;
  const pausa = h('button.jn-redondo.ce-pausa', { type: 'button', 'aria-label': C.pausar, title: C.pausar, onclick: () => aoPausar() }, simbolo('pausa')), pula = h('button.jn-redondo', { type: 'button', 'aria-label': C.adiantar, title: C.adiantar, onclick: () => aoAdiantar() }, simbolo('adiantar'));
  const comandos = h('div.ce-comandos', pausa, pula), el = h('div.ce', svg, h('div.ce-alto', h('p.ce-quando', dia, hora), gente), h('div.ce-baixo', h('div.ce-anda', etapa, trilho), comandos));
  let destinos = new Map(), conta = 0, contando = 0;
  const vai = (de, para, classe) => { const v = acha('.ce-voos'); if (!v || calmo() || !v.animate) return Promise.resolve(); const g = document.createElementNS('http://www.w3.org/2000/svg', 'path'); g.setAttribute('d', hexagono(0, 0, 5.5)); g.setAttribute('class', `ce-voo ${classe}`); v.append(g); const a = ([x, y]) => `translate(${x}px, ${y}px)`; return g.animate([{ transform: a(de), opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .85 }, { transform: a(para), opacity: 0 }], { duration: 950, easing: 'cubic-bezier(.45, 0, .2, 1)' }).finished.catch(() => {}).then(() => g.remove()); };
  /** From the hunt for whoever did it to the last lock, the scene goes dark. Day comes back only when the case closes: what ends open ends in the dark */
  const noite = sim => el.classList.toggle('ce-noite', sim);
  const mostrarGente = n => { gente.textContent = n ? C.gente(n) : ''; };
  const cena = {
    el,
    limpar() { noite(false); destinos = new Map(); cancelAnimationFrame(contando); conta = 0; pintar(); el.dataset.estado = 'antes'; dia.textContent = hora.textContent = ''; mostrarGente(0); etapa.textContent = ''; trilho.replaceChildren(...etapas().map(() => h('i'))); comandos.hidden = true; cena.pausada(false); },
    /** Which drawing: null is the person; a business case changes the whole scene */
    vestir(caso) { denuncia = caso?.relato ? caso : null; negocio = denuncia ? null : caso; el.classList.toggle('ce-do-negocio', !!negocio); el.classList.toggle('ce-da-denuncia', !!denuncia); },
    /** One step of Report (cena-denuncia.js) */
    denuncia(passo, ...a) { mundo?.[passo](...a); if (passo === 'quem') noite(true); if (passo === 'fecho' && denuncia?.aberta === undefined) noite(false); },
    comecar() { el.dataset.estado = 'andando'; comandos.hidden = false; acende('.ce-ataque'); acende('.ce-fio'); if (!negocio && !denuncia) abrirLugar(L.ataque); cena.etapa(0); },
    quando(d, hh) { dia.textContent = C.dia(d); hora.textContent = hh; },
    /** The return: 30 days, 90 days, one year */
    tempo(texto) { dia.textContent = texto; hora.textContent = ''; },
    etapa(n) { etapa.textContent = etapas()[n]; [...trilho.children].forEach((i, k) => { i.className = k < n ? 'foi' : k === n ? 'agora' : ''; }); },
    equipe(id) { acende(`.ce-e-${id}`); acende(`.ce-l-${id}`); },
    pedido(para) {
      if (!destinos.has(para)) { const p = L.fora[destinos.size % L.fora.length], [a, b] = L.centro ?? [0, 0]; destinos.set(para, p); if (!negocio) abrirLugar(p); acha('.ce-rotas')?.insertAdjacentHTML('beforeend', `<path class="ce-rota ce-r-${para}" d="M${a} ${b}L${p[0]} ${p[1]}"/>`); acha('.ce-fora')?.insertAdjacentHTML('beforeend', no(`ce-destino ce-d-${para}`, p, (!negocio || L.nomes) && S.destinos[para], '<path class="ce-traco ce-espera" d="M-5 0h.1M0 0h.1M5 0h.1"/><path class="ce-traco ce-ok" d="M-7 0l5 5L7-6"/>', L.rf ?? L.r)); }
      requestAnimationFrame(() => { acende(`.ce-d-${para}`); acende(`.ce-r-${para}`); }); return vai(L.centro ?? [0, 0], destinos.get(para), 'sai');
    },
    async resposta(para) { await vai(destinos.get(para) ?? L.fora[0], L.centro ?? [0, 0], 'volta'); acende(`.ce-d-${para}`, 'respondeu'); acende(`.ce-r-${para}`, 'respondeu'); acha('.ce-fio')?.classList.add([...destinos.keys()].every(d => acha(`.ce-d-${d}`)?.classList.contains('respondeu')) ? 'cortado' : 'fraco'); },
    /** The request goes from the team to the street and back. It never goes to whoever attacked. */
    async diligencia() { const d = L.equipes.detetive; await vai(d, L.rua, 'volta'); await vai(L.rua, d, 'sai'); },
    async ronda() {
      const v = acha('.ce-voos'); if (!v || calmo() || !v.animate) return; const [x, y, a, b] = L.volta, em = k => { const t = (k * 60 - 90) * Math.PI / 180; return { transform: `translate(${(x + a * Math.cos(t)).toFixed(1)}px, ${(y + b * Math.sin(t)).toFixed(1)}px)` }; };
      await Promise.all([0, 3].map(i => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'path'); g.setAttribute('d', hexagono(0, 0, 8)); g.setAttribute('class', 'ce-voo ronda'); v.append(g); return g.animate([0, 1, 2, 3, 4, 5, 6].map(k => em(i + k)), { duration: 2800, easing: 'ease-in-out' }).finished.catch(() => {}).then(() => g.remove()); }));
    },
    async caem(quais) { for (const q of quais) { acende(`.cn-${q}`, 'caiu'); await new Promise(ok => setTimeout(ok, calmo() ? 0 : 280)); } acende('.cn-negocio', 'parado'); },
    async empresta(q) { acende('.cn-casa'); acende(`.cn-p-${q}`); await vai(L.casa, pecas.get(q), 'volta'); acende(`.cn-${q}`, 'nossa'); if (pecas.size === svg.querySelectorAll('.cn-peca.nossa').length) acha('.cn-negocio')?.classList.remove('parado'); },
    async volta(q) { const p = acha(`.cn-${q}`); p?.classList.remove('caiu', 'nossa'); p?.classList.add('dele'); acha(`.cn-p-${q}`)?.classList.remove('aceso'); await vai(pecas.get(q), L.casa, 'volta'); },
    recolhe() { acha('.cn-casa')?.classList.remove('aceso'); acende('.cn-negocio', 'inteiro'); },
    gente(n) {
      const de = conta, t0 = performance.now(), dura = calmo() ? 1 : 1800, luzes = [...acha('.ce-luzes')?.children ?? []]; conta = n;
      const passo = t => { const p = Math.min(1, Math.max(0, (t - t0) / dura)); mostrarGente(Math.round(de + (n - de) * p)); luzes.forEach((l, i) => l.classList.toggle('aceso', i < luzes.length * p)); if (p < 1) contando = requestAnimationFrame(passo); }; passo(t0 + (calmo() ? 1 : 0));
    },
    fechar() { el.dataset.estado = 'resolvido'; comandos.hidden = true; acha('.ce-fio')?.classList.add('cortado'); acende('.ce-ataque', 'preso'); cena.etapa(etapas().length - 1); trilho.lastChild.className = 'foi'; },
    pausada(sim) { const nome = sim ? C.continuar : C.pausar; pausa.setAttribute('aria-label', nome); pausa.title = nome; pausa.replaceChildren(simbolo(sim ? 'tocar' : 'pausa')); el.classList.toggle('ce-parada', sim); mundo?.pausada(sim); pula.disabled = sim; }
  };
  cena.limpar(); matchMedia('(max-width: 60rem)').addEventListener?.('change', () => { if (el.dataset.estado === 'antes') pintar(); }); return cena;
}
