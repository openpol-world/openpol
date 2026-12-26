// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The arithmetic of the Listening, without a screen: which hour of the record passes in each second, when each message lights up and when it goes out. All of it comes from escuta.js.
import { COMECO, recados, apagados } from './escuta.js';
const zero = Date.parse(COMECO), min = d => (Date.parse(`2026-${d}Z`) - zero) / 6e4;
/** [hour of the record, second on screen]. Full hours pass slowly and empty ones quickly: the clock on screen shows the true hour */
export const MARCOS = [['05-24T06:02', 0], ['05-24T06:05', 3], ['05-26T00:00', 7], ['06-16T09:00', 15], ['06-18T17:00', 26], ['06-18T22:00', 36], ['06-22T09:20', 48], ['07-01T10:29', 54], ['07-02T17:24', 57], ['07-14T23:59', 66]].map(([d, s]) => [min(d), s]);
export const FIM = MARCOS.at(-1)[1];
const anda = (x, de, para) => { let i = 1; while (i < MARCOS.length - 1 && x > MARCOS[i][de]) i++; const a = MARCOS[i - 1], b = MARCOS[i]; return a[para] + (b[para] - a[para]) * Math.max(0, Math.min(1, (x - a[de]) / (b[de] - a[de]))); };
export const segundo = minuto => anda(minuto, 0, 1), hora = s => new Date(zero + anda(s, 1, 0) * 6e4);
/** When the page of each message was deleted after it. Infinity: still standing at the end of the record */
const porPagina = new Map(); for (const [t, p] of apagados) (porPagina.get(p) ?? porPagina.set(p, []).get(p)).push(t);
export const nasce = recados.map(([t]) => segundo(t)), morre = recados.map(([t, p]) => { const d = porPagina.get(p)?.find(x => x > t || (x === t && t > 0)); return d === undefined ? Infinity : segundo(d); });
const primeira = new Map(); recados.forEach(([t, p]) => { if (!primeira.has(p)) primeira.set(p, segundo(t)); });
const OURO = Math.PI * (3 - Math.sqrt(5)), ate = (lista, s) => { let a = 0, b = lista.length; while (a < b) { const m = (a + b) >> 1; if (lista[m] <= s) a = m + 1; else b = m; } return a; }, apagou = apagados.map(([t]) => segundo(t));
export const cortes = apagados.map(([t, p], i) => [apagou[i], p]).filter(([, p]) => p < primeira.size); // each deletion of a page that is in the drawing
export const quantos = s => ate(nasce, s), quantasApagadas = s => ate(apagou, s);
/** Pages with at least one message lit */
export const dePe = s => { const v = new Set(); for (let i = 0; i < nasce.length && nasce[i] <= s; i++) if (morre[i] > s) v.add(recados[i][1]); return v.size; };
export const centro = p => { const r = Math.sqrt((p + .5) / primeira.size) * .97, a = p * OURO; return [r * Math.cos(a), r * Math.sin(a)]; };
/** The place of each message, from -1 to 1. Each page is a point on the spiral, in the order it was born: the first is at the center. Its messages stay around it */
const vez = new Map();
export const lugar = recados.map(([, p]) => { const n = vez.get(p) ?? 0; vez.set(p, n + 1); const [x, y] = centro(p), r2 = .0052 * Math.sqrt(n), a2 = n * OURO + p; return [x + r2 * Math.cos(a2), y + r2 * Math.sin(a2)]; });
