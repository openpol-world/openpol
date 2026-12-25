// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The code a phone reads with its camera, drawn right here, without asking anyone for anything.
const LADO = 37, DADOS = 86, METADE = 43, CONFERE = 24, CABE = 84;
const EXP = [], LOG = []; for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x > 255) x ^= 0x11d; }
const vezes = (a, b) => a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0;
const REGUA = Array.from({ length: CONFERE }).reduce((g, _, i) => { const n = [...g, 0]; g.forEach((c, j) => { n[j + 1] ^= vezes(c, EXP[i]); }); return n; }, [1]).slice(1);
const conferencia = bloco => bloco.reduce((resto, b) => { const f = b ^ resto[0]; return [...resto.slice(1), 0].map((r, i) => r ^ vezes(REGUA[i], f)); }, Array(CONFERE).fill(0));
function palavras(texto) {
  const letras = [...new TextEncoder().encode(texto)]; if (letras.length > CABE) throw new Error(`O código só leva ${CABE} letras. Este texto tem ${letras.length}.`);
  const bits = [[4, 4], [letras.length, 8], ...letras.map(l => [l, 8]), [0, 4]].map(([v, n]) => v.toString(2).padStart(n, '0')).join(''), todas = bits.match(/.{8}/g).map(b => parseInt(b, 2));
  for (let i = 0; todas.length < DADOS; i++) todas.push(i % 2 ? 17 : 236);
  const blocos = [todas.slice(0, METADE), todas.slice(METADE)], provas = blocos.map(conferencia);
  return [blocos, provas].flatMap(dois => dois[0].flatMap((v, i) => [v, dois[1][i]]));
}
const MASCARAS = [(l, c) => (l + c) % 2, l => l % 2, (l, c) => c % 3, (l, c) => (l + c) % 3, (l, c) => ((l >> 1) + Math.floor(c / 3)) % 2, (l, c) => l * c % 2 + l * c % 3, (l, c) => (l * c % 2 + l * c % 3) % 2, (l, c) => ((l + c) % 2 + l * c % 3) % 2];
function base() {
  const m = Array.from({ length: LADO }, () => Array(LADO).fill(null)), olho = (l0, c0, raio, claro) => { for (let l = -raio; l <= raio; l++) for (let c = -raio; c <= raio; c++) if (m[l0 + l]?.[c0 + c] !== undefined) m[l0 + l][c0 + c] = !claro.includes(Math.max(Math.abs(l), Math.abs(c))); };
  olho(3, 3, 4, [2, 4]); olho(3, LADO - 4, 4, [2, 4]); olho(LADO - 4, 3, 4, [2, 4]); olho(30, 30, 2, [1]);
  for (let i = 8; i < LADO - 8; i++) m[6][i] = m[i][6] = i % 2 === 0;
  formato(m, 0); return m;
}
function formato(m, mascara) {
  let r = mascara; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 0x537; const f = (mascara << 10 | r) ^ 0x5412, bit = i => (f >> i & 1) === 1;
  for (let i = 0; i < 15; i++) { m[i < 6 ? i : i < 8 ? i + 1 : LADO - 15 + i][8] = bit(i); m[8][i < 8 ? LADO - 1 - i : i < 9 ? 7 : 14 - i] = bit(i); }
  m[LADO - 8][8] = true;
}
function custo(m) {
  let v = 0; const linhas = [...m, ...m[0].map((_, c) => m.map(l => l[c]))].map(l => l.map(Number).join(''));
  for (const l of linhas) { for (const [f] of l.matchAll(/0{5,}|1{5,}/g)) v += f.length - 2; v += 40 * (l.match(/(?=10111010000|00001011101)/g)?.length ?? 0); }
  for (let l = 1; l < LADO; l++) for (let c = 1; c < LADO; c++) if (m[l][c] === m[l - 1][c] && m[l][c] === m[l][c - 1] && m[l][c] === m[l - 1][c - 1]) v += 3;
  return v + 10 * Math.floor(Math.abs(m.flat().filter(Boolean).length * 100 / LADO ** 2 - 50) / 5);
}
export function codigo(texto) {
  const bits = palavras(texto).map(p => p.toString(2).padStart(8, '0')).join(''), vazio = base(); let melhor;
  MASCARAS.forEach((pula, n) => {
    const m = vazio.map(l => [...l]); let i = 0, sobe = true;
    for (let c = LADO - 1; c > 0; c -= 2, sobe = !sobe) { if (c === 6) c--; for (let k = 0; k < LADO; k++) for (const x of [c, c - 1]) { const l = sobe ? LADO - 1 - k : k; if (vazio[l][x] === null) m[l][x] = bits[i++] === '1' !== (pula(l, x) === 0); } }
    formato(m, n); const v = custo(m); if (!melhor || v < melhor.v) melhor = { m, v };
  });
  return melhor.m;
}
export function desenho(texto, nome) {
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), fundo = document.createElementNS(NS, 'path'), pontos = document.createElementNS(NS, 'path'), t = LADO + 8;
  for (const [k, v] of Object.entries({ viewBox: `0 0 ${t} ${t}`, role: 'img', 'aria-label': nome, 'shape-rendering': 'crispEdges' })) svg.setAttribute(k, v);
  fundo.setAttribute('d', `M0 0h${t}v${t}H0Z`); fundo.setAttribute('fill', '#fff'); pontos.setAttribute('fill', '#000');
  pontos.setAttribute('d', codigo(texto).flatMap((l, y) => l.map((sim, x) => sim ? `M${x + 4} ${y + 4}h1v1h-1Z` : '')).join('')); svg.append(fundo, pontos); return svg;
}
