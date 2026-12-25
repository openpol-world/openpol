// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Does this point fall on land? The opening asks this tens of thousands of times, so each point only looks at the map edges in its own band of latitude.
import { TERRA } from './terra.js';
const FAIXAS = TERRA.map(p => { const f = new Map(); p.forEach(([x1, y1], i) => { const [x2, y2] = p.at(i - 1); for (let k = Math.floor(Math.min(y1, y2)); k <= Math.floor(Math.max(y1, y2)); k++) { if (!f.has(k)) f.set(k, []); f.get(k).push(x1, y1, x2, y2); } }); return f; });
export function naTerra(lon, lat) {
  const k = Math.floor(lat);
  for (const f of FAIXAS) { const b = f.get(k); if (!b) continue; let ok = false; for (let i = 0; i < b.length; i += 4) { const y1 = b[i + 1], y2 = b[i + 3]; if ((y1 > lat) !== (y2 > lat) && lon < (b[i + 2] - b[i]) * (lat - y1) / (y2 - y1) + b[i]) ok = !ok; } if (ok) return true; }
  return false;
}
