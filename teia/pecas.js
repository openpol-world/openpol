// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The little that the three Intelligence screens have in common.
import { num, tr } from '../idiomas/tr.js';
import { sos } from '../chamado/sos.js';
export { num };
export const $ = (s, onde = document) => onde.querySelector(s);
export const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const LIDOS = new Set(['aria-label', 'title', 'placeholder', 'alt', 'data-rotulo']);
/** el('p.op-nota', { atributo: 'x' }, 'texto', outroElemento). Text always goes in as text, never as code. */
export function el(nome, ...dentro) {
  const [marca, ...classes] = nome.split('.'), e = document.createElement(marca); if (classes.length) e.className = classes.join(' ');
  for (const d of dentro.flat()) { if (d == null || d === false) continue; if (typeof d === 'object' && !(d instanceof Node)) for (const [k, v] of Object.entries(d)) { if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v != null && v !== false) e.setAttribute(k, v === true ? '' : LIDOS.has(k) ? tr(v) : v); } else e.append(tr(d)); }
  return e;
}
export const botao = (texto, onclick, classe = '') => el(`button.op-botao${classe}`, { type: 'button', onclick }, texto);
export function moldura(t, g) {
  document.body.prepend(el('p.op-exemplo', t.exemplo), el('header.op-topo', el('a.op-marca', { href: '../#inicio' }, 'OpenPOL'), g && el('nav', { 'aria-label': g.nome }, g.abas.map(a => el('a', { href: a.href, 'aria-current': a.aqui && 'page' }, a.nome))), sos()));
}
const D = {
  treino: 'M12 3v4M12 17v4M4.2 7.5l3.5 2M16.3 14.5l3.5 2M4.2 16.5l3.5-2M16.3 9.5l3.5-2M12 7l4.3 2.5v5L12 17l-4.3-2.5v-5z', caminho: 'M4 20h4v-4h4v-4h4V8h4V4', exame: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16l1.5 1.5L14 14', enganar: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 8v5M12 16v.5', ensinar: 'M4 6l8-3 8 3-8 3zM7 8v6c2 2 8 2 10 0V8M20 6v7',
  camadas: 'M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5zM12 7l4.3 2.5v5L12 17l-4.3-2.5v-5z', guarda: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4', juri: 'M12 4v16M7 20h10M5 8h14M5 8l-2.5 6h5zM19 8l-2.5 6h5z', mensagem: 'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5', marca: 'M8 3h9l3 3v11H8zM8 7H4v14h11v-4', contrario: 'M7 7h11l-3-3M17 17H6l3 3', limites: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM8 12h8',
  celular: 'M8 3h8v18H8zM11 18h2', placa: 'M3 7h18v9H3zM7 16v3M11 16v3M9.5 11.5a2 2 0 1 0 4 0a2 2 0 1 0-4 0', servidor: 'M4 4h16v6H4zM4 14h16v6H4zM7 7h1M7 17h1', apoio: 'M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.4-7 10-7 10z'
};
export function icone(nome) { const e = el('span.bl-icone', { 'aria-hidden': 'true' }); e.innerHTML = `<svg viewBox="0 0 24 24"><path d="${D[nome]}"/></svg>`; return e; }
export const bloco = (titulo, frase, ...x) => el('section.bl', titulo && el('h3', titulo), frase && el('p.bl-frase', frase), ...x);
export const numero = (n, texto, classe = '') => el(`div.bl-numero${classe}`, el('b', String(n)), el('span', texto));
export function emBlocos(pecas) {
  const saida = []; let b = null;
  for (const p of pecas.flat(Infinity).filter(x => x != null && x !== false)) { if (p.nodeName === 'H3') { b = el('section.bl.dentro'); saida.push(b); } (b ? b.append(p) : saida.push(p)); }
  return saida;
}
export function lugares(nome, lista) {
  const feitos = new Map(), palco = el('div.bl-palco'), nav = el('nav.bl-atalhos', { 'aria-label': nome, style: `--n:${lista.length}` }, lista.map(([id, rotulo, ico]) => el('a', { href: `#${id}` }, icone(ico), el('span', rotulo))));
  const abre = foca => {
    const id = lista.some(l => l[0] === location.hash.slice(1)) ? location.hash.slice(1) : lista[0][0]; if (!feitos.has(id)) { const v = lista.find(l => l[0] === id)[3](); v.id = `lugar-${id}`; feitos.set(id, v); palco.append(v); }
    for (const [k, v] of feitos) v.hidden = k !== id; nav.querySelectorAll('a').forEach(a => a.setAttribute('aria-current', a.hash === `#${id}` ? 'page' : 'false'));
    if (foca) { const h = feitos.get(id).querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); if (palco.getBoundingClientRect().top < 0 || innerWidth <= 800) nav.scrollIntoView({ block: 'start', behavior: calmo() ? 'auto' : 'smooth' }); }
  };
  addEventListener('hashchange', () => abre(true)); return { nav, palco, abre };
}
export const lugar = (titulo, frase, ...x) => el('section.bl-lugar', el('div.bl-abre', el('h2', titulo), frase && el('p', frase)), ...x);
