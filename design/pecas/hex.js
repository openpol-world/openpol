// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The hexagon mesh: one in the core and the others around, leaving no gap. All the pieces come from here.
const G = Math.PI / 180, n = v => +v.toFixed(2);

export function hexagono(x, y, r, canto = r * .16) {
  const p = Array.from({ length: 6 }, (_, i) => [x + r * Math.cos((60 * i - 90) * G), y + r * Math.sin((60 * i - 90) * G)]);
  return macio(p, canto);
}
export function macio(p, canto) {
  return p.map((v, i) => {
    const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length], perto = q => { const d = Math.hypot(q[0] - v[0], q[1] - v[1]); return [v[0] + (q[0] - v[0]) / d * canto, v[1] + (q[1] - v[1]) / d * canto]; };
    const [e, s] = [perto(a), perto(b)]; return `${i ? 'L' : 'M'}${n(e[0])} ${n(e[1])}Q${n(v[0])} ${n(v[1])} ${n(s[0])} ${n(s[1])}`;
  }).join('') + 'Z';
}
export function anel(k, passo) {
  if (!k) return [[0, 0]];
  const canto = i => [k * passo * Math.cos((60 * i - 120) * G), k * passo * Math.sin((60 * i - 120) * G)], lugares = [];
  for (let i = 0; i < 6; i++) { const [a, b] = [canto(i), canto(i + 1)]; for (let j = 0; j < k; j++) lugares.push([a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k]); }
  return lugares;
}
