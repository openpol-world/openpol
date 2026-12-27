// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The center: on one side, the AI we raise to understand the machines; on the other, the trap for the ones that try to break in. All drawn on the device, all made up.
import { $, el, botao, moldura } from '../teia/pecas.js';
import { irmas } from '../chamado/irmas.js';
import { T } from './textos.pt.js';
import { T as DESAFIO } from '../engane/textos.pt.js';
import { COR } from './luz.js';
import { roda } from './roda.js';
import { lingua } from './lingua.js';
import { escola } from './escola.js';
import { espelhos, rosto } from './espelhos.js';
import { mestre } from './mestres.js';

const tela = classe => el(`canvas${classe ?? ''}`, { 'aria-hidden': 'true' }), diz = (h, p) => el('div.es-topo', el('h2', h), p && el('p', p)), fala = extra => el(`p.${extra}`, { role: 'status' });
const elo = (href, texto, classe = '') => el(`a.op-botao${classe}`, { href }, texto), hora = (frase, h) => { const [a, b] = frase.split('{}'); return [a, el('b.es-hora', { dir: 'ltr' }, h), b]; };
const sala = (x, href) => el('section.es-sala', el('h2', x.h), el('p', x.p), el('div.op-botoes', elo(href, x.botao)));
const fecho = (x, frente, para, meio) => el('section.es-fim', el('h2', x.h), el('p', x.p), meio, el('div.op-botoes', elo(`../casa/#${frente}`, x.botao, '.cheio'), elo(para, x.outra)));

function inteligencia(x) {
  const c = tela(), h1 = el('h1', x.h), p = el('p', x.p), dica = fala('es-dica'), bs = el('div.op-botoes'); dica.textContent = x.dica;
  const r = roda(c, { achou(foi, n) { bs.hidden = true; h1.textContent = foi ? x.achou : x.era; p.textContent = x.depois; dica.textContent = foi && n === 1 ? x.primeira : ''; }, errou(n) { dica.textContent = x.errou[Math.min(n, 2) - 1]; } });
  bs.append(botao(x.mostra, () => r.mostra(), '.cheio'));
  const l = tela(), pega = fala('es-fecho'), L = x.lingua, falas = L.falas.map((q, i) => ({ p: q, b: i % 2, forte: i === 6 }));
  const e = tela(), nome = el('h3'), texto = el('p'), passos = el('div.es-passos', { role: 'group', 'aria-label': x.escola.nome }); let aula;
  const vai = i => { aula.vai(i); [...passos.children].forEach((b, j) => j === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); [nome.textContent, texto.textContent] = x.escola.l[i]; };
  passos.append(...x.escola.l.map(([n], i) => el('button', { type: 'button', onclick: () => vai(i) }, n)));
  const m = tela(), G = x.enigma, ano = el('p.es-ano', '1932'), v = botao(G.vira, () => { const s = v.getAttribute('aria-pressed') !== 'true'; v.setAttribute('aria-pressed', s); maquina.vira(s); v.textContent = s ? G.volta : G.vira; ano.textContent = s ? '2027' : '1932'; }); v.setAttribute('aria-pressed', 'false'); let maquina;
  return { peca: el('div.es-lado', el('section.es-cena.alta', c, el('div.es-diz', h1, p, bs, dica)),
    el('section.es-cena.es-lingua', diz(L.h, L.p), l, el('ol.so-leitor', L.falas.map(q => el('li', q))), pega),
    el('section.es-cena.es-escola', diz(x.escola.h, x.escola.p), e, el('div.es-licao', passos, el('div.es-frase', { 'aria-live': 'polite' }, nome, texto))),
    el('section.es-mestre', m, el('div', ano, el('h2', G.h), el('p', G.p), el('p.es-agora', G.agora), v)),
    sala(x.sala, '../teia/'), fecho(x.fim, 'teia', '#contra', el('p.es-nome', x.fim.nome))),
  liga() { lingua(l, falas, { leu: (_, n) => { if (n >= 7) pega.textContent = L.fecho; } }); aula = escola(e); vai(0); maquina = mestre(m, 'maquina'); } };
}
function contra(x) {
  const c = tela(), h1 = el('h1', x.h), p = el('p', x.p), onde = fala('es-onde'), b = botao(x.solta, () => { b.hidden = p.hidden = true; h1.classList.add('so-leitor'); m.solta(); }, '.cheio');
  const m = espelhos(c, { sala: i => { onde.textContent = x.salas[i]; }, acabou() { onde.textContent = x.venceu; b.hidden = false; b.textContent = x.outra; } });
  const H = ['03:05', '03:09', '03:12', '03:14', '03:17', '03:21', '03:26'], Q = x.traidora, veredito = fala('es-veredito'); veredito.textContent = Q.quem; const telas = H.map(() => tela()); let rostos = [];
  const sete = el('div.es-sete', { role: 'group', 'aria-label': Q.nome }, H.map((h, i) => el('button', { type: 'button', onclick() { if (i === 4) { rostos.forEach((r, j) => j === 4 ? r.pinta(COR.rubra) : r.pinta(COR.fria, .3)); veredito.textContent = Q.sim; } else { rostos[i].pinta(COR.fria, .25); veredito.replaceChildren(...hora(Q.nao, h)); } } }, telas[i], el('span', { dir: 'ltr' }, h))));
  const D = [['rede', '1944'], ['papeis', '1943'], ['tanque', '1944']], quadros = D.map(() => tela()), mestres = [];
  // Each drawing turns by itself as the page moves; both stories stay written, and the years are buttons for whoever prefers to choose
  const viradas = [false, false, false], mao = [], cartoes = [], vira = (i, s) => { if (viradas[i] === s || !mestres[i]) return; viradas[i] = s; mestres[i].vira(s); cartoes[i].querySelectorAll('button').forEach((q, n) => q.setAttribute('aria-pressed', (n === 1) === s)); cartoes[i].querySelectorAll('p').forEach((p, n) => p.classList.toggle('acesa', (n === 1) === s)); };
  const tres = el('div.es-tres', x.mestres.l.map(([h, antes, depois], i) => cartoes[i] = el('article', quadros[i], el('div.es-anos', { role: 'group', 'aria-label': h }, [D[i][1], '2027'].map((ano, n) => el('button', { type: 'button', 'aria-pressed': n === 0 ? 'true' : 'false', onclick() { mao[i] = true; vira(i, n === 1); } }, ano))), el('h3', h), el('p.acesa', antes), el('p', depois))));
  const rola = () => { const r = quadros.map(q => q.getBoundingClientRect()); if (!r[0].height) return; const lado = Math.abs(r[0].top - r[2].top) < 9; r.forEach((q, i) => { if (!mao[i]) vira(i, (q.top + q.height / 2) / innerHeight < (lado ? .64 - i * .12 : .46)); }); }; let pede = 0; addEventListener('scroll', () => { cancelAnimationFrame(pede); pede = requestAnimationFrame(rola); }, { passive: true });
  return { peca: el('div.es-lado', el('section.es-cena.alta.es-espelhos', c, el('div.es-diz', h1, p, el('div.op-botoes', b), onde)),
    el('section', el('div.es-topo', el('h2', Q.h), el('p', hora(Q.p, '03:17'))), sete, veredito),
    el('section', diz(x.mestres.h, x.mestres.p), tres), sala({ h: DESAFIO.h, p: DESAFIO.p, botao: DESAFIO.envia }, '../engane/'), sala(x.sala, '../contrainteligencia/'), fecho(x.fim, 'guarda', '#')),
  liga() { rostos = telas.map((q, i) => rosto(q, 1200 + i * 37)); D.forEach(([n], i) => mestres.push(mestre(quadros[i], n))); } };
}

moldura(T, irmas('teia'));
const LADOS = { i: () => inteligencia(T.i), c: () => contra(T.c) }, feitos = {}, abas = [...document.querySelectorAll('.op-topo nav a')], palco = $('#tela'); palco.classList.add('es');
function abre(foca) {
  const k = location.hash === '#contra' ? 'c' : 'i'; if (!feitos[k]) { feitos[k] = LADOS[k](); if (!palco.querySelector('.es-lado')) palco.replaceChildren(); palco.append(feitos[k].peca); feitos[k].liga(); }
  for (const q in feitos) feitos[q].peca.hidden = q !== k; document.title = `${T[k].h.replace(/[.。।۔]$/, '')} · OpenPOL`; abas.forEach((a, n) => (n === 1) === (k === 'c') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (foca) { scrollTo(0, 0); const h = feitos[k].peca.querySelector('h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
// The tabs are links to this same page: switching sides does not load it again
document.addEventListener('click', e => { const a = e.target.closest?.('a'); if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || a.origin + a.pathname !== location.origin + location.pathname || !(abas.includes(a) || a.closest('.es-fim'))) return; e.preventDefault(); if (a.hash === location.hash) return scrollTo(0, 0); history.pushState(null, '', a.hash || location.pathname); abre(true); });
addEventListener('hashchange', () => abre(true)); addEventListener('popstate', () => abre(true)); abre();
