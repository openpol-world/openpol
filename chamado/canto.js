// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The two buttons that float in the corners (contribuir.js and neocop.js) never sit on top of another button at the top of the page, which is what people see when they arrive.
// While they would cover one, they wait. When the person scrolls the page, everything comes free, and they appear.
const ALVOS = 'a[href], button, select, summary, input:not([type=hidden]), textarea', ALTO = 80, CARTAO = 130, FOLGA = 8;
/** Places are rectangles on the screen. A large card that is one whole link leaves plenty of room for a finger, and does not count */
export const cobre = (lugar, alvos) => alvos.some(q => q.width && q.height && q.height < CARTAO && q.left < lugar.right && q.right > lugar.left && q.top < lugar.bottom && q.bottom > lugar.top);
/** It only holds at the top of a page that scrolls: where there is nothing to scroll, each screen looks after its own space. What is underneath an open sheet (inert) does not count */
export const espera = (lugar, fora) => scrollY < ALTO && document.documentElement.scrollHeight > innerHeight + 2 * ALTO
  && cobre({ left: lugar.left - FOLGA, right: lugar.right + FOLGA, top: lugar.top - FOLGA, bottom: lugar.bottom + FOLGA }, [...document.querySelectorAll(ALVOS)].filter(e => !e.closest(fora) && !e.closest('[inert]') && (e.checkVisibility?.({ visibilityProperty: true }) ?? true)).map(e => e.getBoundingClientRect()));
