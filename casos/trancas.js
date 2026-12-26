// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The three locks of a case, and how they are counted. The same rule serves the page, the test and whoever uses the data.
/** In the order they close */
export const TRANCAS = ['victim', 'answered', 'again'];
/** closed: someone from outside checked. open: we know it is missing. unknown: only the company says so, or nobody has said. */
export const ESTADOS = ['closed', 'open', 'unknown'];
export const fechado = caso => TRANCAS.every(t => caso.locks[t].state === 'closed');
/** The count at the top of the page: never written by hand */
export const conta = casos => { const abertos = casos.filter(c => !fechado(c)).length, trancas = casos.flatMap(c => TRANCAS.map(t => c.locks[t].state)); return { casos: casos.length, abertos, fechados: casos.length - abertos, trancas: trancas.length, fechadas: trancas.filter(s => s === 'closed').length }; };
/** The drawing: the body is the same, and the shackle tells the state. Whoever does not see the color reads the shape, and the name is always written beside it. */
export const desenho = estado => `<svg class="tr" data-tranca="${estado}" viewBox="0 0 24 24" aria-hidden="true">${{ closed: '<path class="alca" d="M7.5 11V7.500a4.5 4.5 0 0 1 9 0V11"/><rect x="4.5" y="11" width="15" height="10.5" rx="2"/><path class="furo" d="M12 15v3"/>', open: '<path class="alca" d="M7.5 11V6.500a4.5 4.5 0 0 1 8.7-1.6"/><rect x="4.5" y="11" width="15" height="10.5" rx="2"/><path class="furo" d="M12 15v3"/>', unknown: '<path class="alca" d="M7.5 11V7.500a4.5 4.5 0 0 1 9 0V11"/><rect x="4.5" y="11" width="15" height="10.5" rx="2"/><path class="furo" d="M10.4 14.900a1.6 1.6 0 1 1 2.3 1.500c-.5.25-.7.5-.7 1M12 19.200v.1"/>' }[estado]}</svg>`;
