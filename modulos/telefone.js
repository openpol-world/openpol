// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The only place that writes a phone number. In Arabic and Urdu, the screen swaps the order of the groups: "116 111" shows as "111 116", and whoever reads and dials calls the wrong number.
// Here the number gets two invisible marks (U+2066 and U+2069), so it stays left to right in copied, printed or sent text too.
import { IDIOMAS } from '../idiomas/lista.js';
import { SIGLA } from '../idiomas/tr.js';
const ABRE = '\u2066', FECHA = '\u2069', JA = new Set([ABRE, '\u200e']), DA_DIREITA = new Set(IDIOMAS.filter(l => l.dir === 'rtl').map(l => l.sigla));
// Groups of digits with a space, dash or parentheses, or a number that starts with *, # or +. What is part of an address, a code or an amount stays as it is
const GRUPOS = /(?<![A-Za-z\d_/=@%&?-]|\d[.,:])(?:\(\+?\d+(?:[ \u00a0]\d+)*\)[ \u00a0]?|[*#+]*)\d[\d*#]*(?:[ \u00a0-]\d[\d*#]*)*(?![\dA-Za-z_/=@%&]|[-.,:]\d)/g;
const ehTelefone = t => /^[*#+]/.test(t) || (/\D/.test(t) && t.replace(/\D/g, '').length >= 5);
/** Locks every phone number in this text. In left-to-right languages, and in what is not text, nothing changes. Running it twice does no harm */
export const isolar = (texto, sigla = SIGLA) => typeof texto !== 'string' || !DA_DIREITA.has(sigla) ? texto : texto.replace(GRUPOS, (t, i) => JA.has(texto[i - 1]) || !ehTelefone(t) ? t : ABRE + t + FECHA);
/** A phone number alone in a button or card, in every language: the browser may translate the page into Hebrew or Persian and flip the direction. faz: whoever creates the element, h or el */
export const telefone = (faz, numero) => faz('bdi', { dir: 'ltr' }, numero);
