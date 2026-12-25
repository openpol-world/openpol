// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The world in points: what the scenes with a globe share
import { TERRA, CIDADES } from '../terra.js';
export const RAD = Math.PI / 180;
export const lugar = (lon, lat) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
const dentro = (x, y, p) => { let ok = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) ok = !ok; } return ok; };
export const emTerra = (x, y) => TERRA.some(p => dentro(x, y, p));
/** People spread as in the real world: more where more people live. `r` is the random draw */
const PESO = CIDADES.reduce((a, c) => a + c[2], 0), sino = r => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.2832 * r());
export const alguem = r => { for (let i = 0; i < 40; i++) { let v = r() * PESO, c = 0; while ((v -= CIDADES[c][2]) > 0) c++; const l = r() < .5 ? 1.2 : 5, y = CIDADES[c][1] + sino(r) * l, x = CIDADES[c][0] + sino(r) * l; if (emTerra(x, y)) return lugar(x, y); } return lugar(CIDADES[0][0], CIDADES[0][1]); };
/** The map as a grid, every `p` degrees: calls `por` with each point of land */
export function grade(p, por) { for (let y = -56; y <= 80; y += p) for (let x = -180; x < 180; x += p / Math.max(.15, Math.cos(y * RAD))) if (emTerra(x, y)) por(lugar(x, y)); }
