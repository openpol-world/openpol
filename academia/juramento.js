// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Oath ceremony: full screen, five lights, five sentences.
import { A } from './textos.pt.js';
import { cita, virgulas } from '../idiomas/tr.js';
import { el, botao, ligacao, dorme, SEM_MOVIMENTO } from '../central/tela.js';
import { prepararLuz } from '../design/pecas/escudo.js';
const J = A.juramento, NS = 'http://www.w3.org/2000/svg', RAD = Math.PI / 180;
const svg = (t, a) => { const e = document.createElementNS(NS, t); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); return e; };
const ponto = (g, r) => [200 + r * Math.cos((g - 90) * RAD), 200 + r * Math.sin((g - 90) * RAD)];
function acorde() {
  const Som = window.AudioContext ?? window.webkitAudioContext; if (!Som) return { nota() {}, fim() {} };
  const x = new Som(), saida = x.createGain(), filtro = x.createBiquadFilter(); saida.gain.value = .16; filtro.type = 'lowpass'; filtro.frequency.value = 900; filtro.connect(saida).connect(x.destination);
  const nota = i => { for (const d of [0, .35]) { const o = x.createOscillator(), g = x.createGain(); o.type = 'triangle'; o.frequency.value = [110, 164.81, 220, 277.18, 329.63, 440][i] + d; g.gain.setValueAtTime(0, x.currentTime); g.gain.linearRampToValueAtTime(.32 - i * .03, x.currentTime + 1.6); o.connect(g).connect(filtro); o.start(); } filtro.frequency.linearRampToValueAtTime(900 + i * 260, x.currentTime + 2); };
  return { nota, fim: (s = 4) => { saida.gain.setTargetAtTime(0, x.currentTime, s / 3); setTimeout(() => x.close().catch(() => {}), s * 1500); } };
}
export async function cerimonia({ som, visita, nome, recebem, aoJurar, aoSair, aoFim }) {
  prepararLuz(); const calmo = SEM_MOVIMENTO.matches, toca = som ? acorde() : { nota() {}, fim() {} }, pausa = ms => dorme(calmo ? 60 : ms);
  const desenho = svg('svg', { viewBox: '0 0 400 400', 'aria-hidden': 'true' }), ceu = svg('g', { class: 'ceu' }); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 90; i++) ceu.append(svg('circle', { cx: (r() * 900 - 250).toFixed(1), cy: (r() * 400).toFixed(1), r: (.5 + r() * 1.3).toFixed(2), style: `transition-delay:${(r() * 2.4).toFixed(2)}s` })); desenho.append(ceu);
  const arcos = J.frases.map((_, i) => { const [a, b] = [i * 72 + 7, i * 72 + 65], [x1, y1] = ponto(a, 150), [x2, y2] = ponto(b, 150), e = svg('path', { class: 'arco', pathLength: 1, d: `M${x1} ${y1}A150 150 0 0 1 ${x2} ${y2}` }); desenho.append(svg('path', { class: 'vaga', d: e.getAttribute('d') }), e); return e; });
  const luz = ([x, y], t, c) => { const g = svg('g', { class: `luz ${c}` }); g.append(svg('circle', { cx: x, cy: y, r: t, fill: 'url(#op-brilho)' }), svg('circle', { cx: x, cy: y, r: t / 7 })); desenho.append(g); return g; };
  const cinco = recebem.map((_, i) => luz(ponto(i * 72, 150), 34, 'deles')), minha = luz([200, 200], 120, 'minha'), fecho = svg('circle', { class: 'fecho', cx: 200, cy: 200, r: 150 }); desenho.append(fecho);
  const fala = el('p', { class: 'od-dito', id: 'fala', role: 'status', tabindex: -1 }), pe = el('div', { class: 'od-pe-juramento' }), sair = el('button', { type: 'button', class: 'op-botao od-sair', onclick: () => fechar(aoSair) }, J.sair);
  const tela = el('dialog', { class: 'od-cerimonia', 'aria-labelledby': 'fala' }, sair, desenho, el('div', { class: 'od-altar' }, fala, pe)); document.body.append(tela);
  let fora = false; const fechar = depois => { if (fora) return; fora = true; toca.fim(2); tela.close(); tela.remove(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); depois(); };
  tela.addEventListener('cancel', e => { e.preventDefault(); fechar(ditas.length === J.frases.length ? aoFim : aoSair); }); const ditas = []; tela.showModal(); tela.requestFullscreen?.().catch(() => {});
  const dizer = async t => { fala.classList.remove('vem'); await pausa(350); fala.textContent = t; fala.classList.add('vem'); };
  toca.nota(0); await pausa(900);
  for (const [i, g] of recebem.entries()) { if (fora) return; cinco[i].classList.add('vem'); const t = `${virgulas(g.nome, A.paises[g.pais])}: ${cita(J.estou)}`; await dizer(t); await pausa(2000 + t.length * 70); }
  for (const [i, f] of J.frases.entries()) {
    if (fora) return; await dizer(f); if (fora) return;
    await new Promise(ok => { const b = botao(J.digo, ok, { cheio: true, 'aria-describedby': 'fala' }); pe.replaceChildren(b); b.focus(); }); ditas.push(i); toca.nota(Math.min(i + 1, 5)); arcos[i].classList.add('vem'); pe.firstChild.disabled = true; await pausa(1100);
  }
  if (fora) return; if (!visita) aoJurar(ditas);
  pe.replaceChildren(); fala.classList.remove('vem'); fecho.classList.add('vem'); minha.classList.add('vem'); await pausa(2200); if (fora) return; ceu.classList.add('vem'); toca.fim(7); sair.remove(); tela.classList.add('fim');
  await dizer(visita ? J.acesoVisita : J.aceso(nome)); await pausa(1500); if (fora) return;
  pe.replaceChildren(...(visita ? [el('div', { class: 'op-botoes' }, botao(J.fim, () => fechar(aoFim), { cheio: true }))] : [el('p', {}, J.recebe), el('ul', {}, J.poderes.map(x => el('li', {}, x))), el('div', { class: 'op-botoes' }, ligacao(J.entrar, '../central/#turno', true), botao(J.verLinhagem, () => fechar(aoFim)))])); pe.querySelector('.op-botao').focus({ preventScroll: true });
}
