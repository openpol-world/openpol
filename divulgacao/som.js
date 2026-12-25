// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The background sound, synthesized here note by note: no recording, sample or melody from anyone.
export const TAXA = 48000, ALVO = -20;
const NOTA = { D2: 73.42, G2: 98, A2: 110, 'A#2': 116.54, F2: 87.31, C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, 'F#3': 185, A3: 220, B3: 246.94, D4: 293.66, E4: 329.63, 'F#4': 369.99, G4: 392, A4: 440, D5: 587.33 };
export const CENAS = {
  gancho: { notas: ['D2', 'A2', 'D3', 'A3', 'E4'], forca: .7, brilho: .45 }, virada: { notas: ['A3', 'E4'], forca: .05, brilho: .2, corta: .5 },
  fatos: { notas: ['D2', 'A2', 'F3', 'A3', 'D4'], forca: .62, brilho: .5, toque: ['A4'], macio: .9, entra: 2.2 }, como: { notas: ['A#2', 'F3', 'A3', 'D4'], forca: .64, brilho: .55 },
  proteja: { notas: ['F2', 'C3', 'A3', 'C3', 'G4'], forca: .75, brilho: .6, toque: ['A4'] }, sozinha: { notas: ['D3', 'A3', 'E4'], forca: .36, brilho: .3 },
  revela: { notas: ['G2', 'D3', 'B3', 'D4', 'A4'], forca: .68, brilho: .6, toque: ['D5'] }, tambem: { notas: ['A2', 'E3', 'A3', 'D4'], forca: .55, brilho: .5 },
  atacou: { notas: ['D2', 'A2', 'D3', 'F#3', 'A3', 'E4', 'F#4', 'A4'], forca: .82, brilho: .95, toque: ['D4', 'A4'], entra: 2.6 }, final: { notas: ['D2', 'A2', 'D3', 'F#3', 'A3', 'D4', 'F#4', 'A4'], forca: .82, brilho: .85 }
};
const PADRAO = { notas: ['D2', 'A2', 'D3', 'A3', 'E4'], forca: .6, brilho: .5 };
const suave = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const sorte = s => () => ((s = Math.imul(s ^ s >>> 15, s | 1)) ^ (s += Math.imul(s ^ s >>> 7, s | 61)), ((s ^ s >>> 14) >>> 0) / 4294967296);

export function compor(lista, total) {
  const n = Math.ceil(total * TAXA), E = new Float32Array(n), D = new Float32Array(n), acaso = sorte(20241), volta = Math.PI * 2;
  const onda = (lado, freq, de, ate, forca) => {
    const a = Math.max(0, Math.floor(de * TAXA)), b = Math.min(n, Math.ceil(ate * TAXA)), passo = volta * freq / TAXA; let fase = acaso() * volta, g = forca(a / TAXA);
    for (let i = a; i < b; i += 64) { const h = forca(Math.min(b, i + 64) / TAXA), fim = Math.min(b, i + 64); for (let j = i; j < fim; j++) { lado[j] += Math.sin(fase) * (g + (h - g) * (j - i) / 64); fase += passo; } g = h; }
  };
  lista.forEach((c, i) => {
    const { notas, forca, brilho, toque = [], macio = .12, entra = 1.5 } = CENAS[c.cena] ?? PADRAO, fim = c.ini + c.dura, sai = CENAS[lista[i + 1]?.cena]?.corta ?? 1.9, sopros = Math.max(1, Math.round(c.dura / 4));
    for (const nome of notas) for (let k = 1; k <= 7; k++) {
      const f = NOTA[nome] * k; if (f > 2600) break; const peso = forca * .07 * Math.pow(k, -1.95 + brilho) * Math.min(1, Math.pow(f / 160, .55));
      for (const lado of [E, D]) { const ritmo = .05 + acaso() * .12, onde = acaso() * volta, desvio = 1 + (acaso() - .5) * .0022;
        onda(lado, f * desvio, c.ini, fim + sai, t => peso * suave((t - c.ini) / entra) * (1 - suave((t - fim) / sai)) * (.8 - .2 * Math.cos(volta * sopros * (t - c.ini) / c.dura)) * (.75 + .25 * Math.sin(volta * ritmo * t + onde))); }
    }
    for (const nome of toque) for (const [k, p] of [[1, 1], [2, .28], [3, .07]]) for (const lado of [E, D]) onda(lado, NOTA[nome] * k * (1 + (acaso() - .5) * .0012), c.ini, c.ini + 4.5, t => { const x = t - c.ini; return .05 * p * suave(x / macio) * Math.exp(-x * (1 + k * .45)) * (1 - suave((x - 3.5) / 1)); });
  });
  for (const [lado, atraso] of [[E, 0], [D, 23]]) sala(lado, atraso);
  for (const lado of [E, D]) { filtra(lado, passaAlta(55)); for (let i = 0; i < n; i++) { const t = i / TAXA; lado[i] *= suave(t / 1.4) * suave((total - .15 - t) / 2.8); } }
  const m = medir([E, D]), ganho = Math.min(10 ** ((ALVO - m.volume) / 20), 10 ** ((-3 - m.pico) / 20)); for (const lado of [E, D]) for (let i = 0; i < n; i++) lado[i] *= ganho; return [E, D];
}
function sala(x, a) {
  const n = x.length, eco = new Float32Array(n);
  for (const [d, r] of [[1687, .8], [1931, .79], [2203, .77], [2503, .75]]) { const m = new Float32Array(d + a); let p = 0, l = 0; for (let i = 0; i < n; i++) { const s = m[p]; l += (s - l) * .35; m[p] = x[i] + l * r; eco[i] += s * .25; if (++p === m.length) p = 0; } }
  for (const d of [347, 113]) { const m = new Float32Array(d + a); let p = 0; for (let i = 0; i < n; i++) { const s = m[p], v = eco[i] + s * .6; m[p] = v; eco[i] = s - v * .6; if (++p === m.length) p = 0; } }
  for (let i = 0; i < n; i++) x[i] = x[i] * .8 + eco[i] * .3;
}
const passaAlta = f => { const w = Math.PI * 2 * f / TAXA, c = Math.cos(w), al = Math.sin(w) / Math.SQRT2, a = 1 + al; return [(1 + c) / 2 / a, -(1 + c) / a, (1 + c) / 2 / a, -2 * c / a, (1 - al) / a]; };
function filtra(x, [b0, b1, b2, a1, a2]) { let p = 0, q = 0; for (let i = 0; i < x.length; i++) { const v = x[i], y = b0 * v + p; p = b1 * v - a1 * y + q; q = b2 * v - a2 * y; x[i] = y; } return x; }
export function medir(lados, corte = 0) {
  const pesa = l => { const x = Float32Array.from(l); if (corte) filtra(filtra(x, passaAlta(corte)), passaAlta(corte)); return filtra(filtra(x, [1.53512485958697, -2.69169618940638, 1.19839281085285, -1.69065929318241, .73248077421585]), [1, -2, 1, -1.99004745483398, .99007225036621]); }, k = lados.map(pesa), bloco = TAXA * .4, blocos = [];
  for (let i = 0; i + bloco <= k[0].length; i += bloco / 4) { let s = 0; for (const x of k) { let e = 0; for (let j = i; j < i + bloco; j++) e += x[j] * x[j]; s += e / bloco; } blocos.push(s); }
  const media = l => l.reduce((s, x) => s + x, 0) / l.length, db = x => -.691 + 10 * Math.log10(x), ouve = blocos.filter(x => x > 0 && db(x) > -70), volume = ouve.length ? db(media(ouve.filter(x => db(x) > db(media(ouve)) - 10))) : -Infinity;
  let pico = 1e-9; for (const x of lados) for (let i = 1; i < x.length - 2; i++) { const a = x[i - 1], b = x[i], c = x[i + 1], d = x[i + 2]; pico = Math.max(pico, Math.abs(b), Math.abs((9 * (b + c) - a - d) / 16)); }
  return { volume, pico: 20 * Math.log10(pico) };
}
