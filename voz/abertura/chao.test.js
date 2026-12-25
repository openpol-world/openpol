// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict'; import { TERRA } from './terra.js'; import { naTerra } from './chao.js';
test('o mapa por faixas responde igual à conta inteira, ponto por ponto', () => {
  const inteira = (lon, lat) => TERRA.some(p => { let ok = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [x1, y1] = p[i], [x2, y2] = p[j]; if ((y1 > lat) !== (y2 > lat) && lon < (x2 - x1) * (lat - y1) / (y2 - y1) + x1) ok = !ok; } return ok; });
  let terra = 0, n = 0; for (let lat = -90; lat <= 90; lat += .5) for (let lon = -180; lon <= 180; lon += 1.7) { const a = inteira(lon, lat); assert.equal(naTerra(lon, lat), a, `${lon} ${lat}`); terra += a; n++; } for (const [x, y] of TERRA.flat()) assert.equal(naTerra(x, y), inteira(x, y), `borda ${x} ${y}`);
  assert.ok(terra / n > .2 && terra / n < .45);
});
