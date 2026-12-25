// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The drawing of the attacked business: on one side, the teams around the attack; on the other, the business and the pieces it works with.
import { hexagono } from '../design/pecas/hex.js';
import N from './negocio.pt.js';

const quatro = (x, y) => [[-x, -y], [x, -y], [x, y], [-x, y]], anel = r => Object.fromEntries(['plantao', 'detetive', 'cartorio', 'guarda', 'inteligencia', 'pericia'].map((id, i) => { const a = (i * 60 - 90) * Math.PI / 180; return [id, [r * Math.cos(a), r * Math.sin(a)]]; }));
const lugar = (L, [x, y]) => Object.assign(L, { ataque: [x, y], centro: [x, y], equipes: Object.fromEntries(Object.entries(L.anel).map(([id, [a, b]]) => [id, [x + a, y + b]])) });
export const NEGOCIO_ALTO = lugar({ caixa: [200, 168], r: 25, eu: 30, rf: 17, re: 15, passo: 17, vazio: 1e3, anel: anel(56), negocio: [80, 4], pecas: quatro(74, 62), casa: [-18, 136], fora: [[-168, -124], [-96, -124]], nomes: true, rua: [-28, -140], volta: [80, 4, 108, 102] }, [-132, 4]);
export const NEGOCIO_BAIXO = lugar({ caixa: [200, 92], r: 18, eu: 20, rf: 10, re: 11, passo: 15, vazio: 1e3, anel: anel(40), negocio: [84, -4], pecas: quatro(66, 42), casa: [-74, 76], fora: [[-176, -80], [-88, -80]], nomes: false, rua: [-40, -82], volta: [84, -4, 100, 80] }, [-132, 4]);
const D = { vendas: 'M-7-3H7L6 8H-6ZM-3-3a3 3 0 0 1 6 0', pagamentos: 'M-9-6H9V6H-9ZM-9-2H9M-6 3h4', agenda: 'M-8-6H8V8H-8ZM-8-2H8M-4-9v4M4-9v4', atendimento: 'M-9-7H9V4H0L-5 8V4H-9Z', pedidos: 'M0-9l8 4v9L0 8-8 4v-9ZM-8-5l8 4 8-4M0-1v9', arquivos: 'M-9-6h6l2 3H9V7H-9Z' };
const LOJA = 'M-12-4l2-8h20l2 8a4 4 0 0 1-8 0 4 4 0 0 1-8 0 4 4 0 0 1-8 0ZM-10 1v11H10V1M-3 12V5h6v7';

export const ondeFica = (L, caso) => new Map(caso.pecas.map(([id], i) => [id, L.pecas[i].map((v, k) => v + L.negocio[k])]));
export function desenharNegocio(L, caso, no) {
  const [bx, by] = L.negocio, [cx, cy] = L.casa, [ax, ay] = L.ataque, p = ondeFica(L, caso);
  return `<path class="ce-fio" d="M${ax + L.re + 60 * (L.re / 15)} ${ay}L${bx - L.eu} ${by}"/><g class="ce-rotas"></g><g class="ce-linhas">${Object.entries(L.equipes).map(([id, [x, y]]) => `<path class="ce-l-${id}" d="M${ax} ${ay}L${x} ${y}"/>`).join('')}</g>
    <g class="cn-fios">${[...p].map(([, [x, y]]) => `<path d="M${bx} ${by}L${x} ${y}"/>`).join('')}</g><g class="cn-pontes">${[...p].map(([id, [x, y]]) => `<path class="cn-p-${id}" d="M${cx} ${cy}L${x} ${y}"/>`).join('')}</g><g class="ce-fora"></g>
    ${no('ce-ataque', L.ataque, '', '<path class="ce-traco" d="M-6-6L6 6M6-6L-6 6"/>', L.re * 1.15)}${L.nomes ? `<text class="cn-titulo" x="${ax}" y="${ay + 94}">${N.cena.ataque}</text><text class="cn-titulo" x="${bx}" y="${by - 104}">${caso.negocio}</text>` : ''}
    <g class="ce-no ce-voce cn-negocio" transform="translate(${bx} ${by})"><circle class="ce-halo" r="${L.eu * 1.8}" fill="url(#op-brilho)"/><path class="ce-hex" d="${hexagono(0, 0, L.eu)}"/><path class="cn-loja" transform="scale(${(L.eu / 30).toFixed(2)})" d="${LOJA}"/></g>
    ${[...p].map(([id, onde]) => no(`cn-peca cn-${id}`, onde, N.pecas[id], `<path class="ce-traco" d="${D[id]}"/>`)).join('')}
    <g class="ce-no cn-casa" transform="translate(${cx} ${cy})"><path class="ce-hex" d="${hexagono(0, 0, L.re * 1.15)}"/><path class="cn-luz" d="${hexagono(0, 0, L.re * .5)}"/><text y="${L.re * 1.15 + 13}">${L.nomes ? N.cena.nos : ''}</text></g>`;
}
