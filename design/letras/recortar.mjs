// node design/letras/recortar.mjs : cuts Sofia Sans into two light files, one for languages in Latin script and one for Russian.
import fs from 'node:fs'; import zlib from 'node:zlib';
const aqui = import.meta.dirname, faixa = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
export const PARTES = {
  latin: [[0x20, 0x7E], [0xA0, 0x17F], [0x2BC, 0x2BC], [0x2010, 0x2027], [0x2030, 0x203A], [0x2070, 0x2079], [0x20AC, 0x20AC], [0x2122, 0x2122], [0x2190, 0x2193], [0x2212, 0x2212], [0x2248, 0x2248]],
  cyrillic: [[0x300, 0x301], [0x400, 0x45F], [0x490, 0x491], [0x2116, 0x2116]]
};
export const JUNTO = { latin: [], cyrillic: [[0x20, 0x7E], [0xA0, 0xA0], [0xAB, 0xAB], [0xB7, 0xB7], [0xBB, 0xBB], [0x2010, 0x2027], [0x2212, 0x2212]] };
export const alcance = p => p.map(([a, b]) => `U+${a.toString(16).toUpperCase().padStart(4, '0')}${b > a ? `-${b.toString(16).toUpperCase().padStart(4, '0')}` : ''}`).join(', ');

export function abre(b) { const t = {}; for (let i = 0; i < b.readUInt16BE(4); i++) { const o = 12 + 16 * i; t[b.toString('latin1', o, o + 4)] = b.subarray(b.readUInt32BE(o + 8), b.readUInt32BE(o + 8) + b.readUInt32BE(o + 12)); } return t; }
export function letras(c) {
  const m = new Map(); for (let i = 0; i < c.readUInt16BE(2); i++) { const o = c.readUInt32BE(8 + 8 * i), f = c.readUInt16BE(o);
    if (f === 12) for (let k = 0; k < c.readUInt32BE(o + 12); k++) { const g = o + 16 + 12 * k; for (let u = c.readUInt32BE(g); u <= c.readUInt32BE(g + 4); u++) m.set(u, c.readUInt32BE(g + 8) + u - c.readUInt32BE(g)); }
    if (f === 4) { const n = c.readUInt16BE(o + 6) / 2, fim = o + 14, ini = fim + 2 * n + 2, soma = ini + 2 * n, vai = soma + 2 * n; for (let k = 0; k < n; k++) for (let u = c.readUInt16BE(ini + 2 * k); u <= c.readUInt16BE(fim + 2 * k) && u < 0xFFFF; u++) { const r = c.readUInt16BE(vai + 2 * k); let g = r ? c.readUInt16BE(vai + 2 * k + r + 2 * (u - c.readUInt16BE(ini + 2 * k))) : u; if (g || !r) g = (g + c.readUInt16BE(soma + 2 * k)) & 0xFFFF; if (g) m.set(u, g); } } }
  return m;
}
const cobre = (b, o) => { const l = [], n = b.readUInt16BE(o + 2); if (b.readUInt16BE(o) === 1) for (let i = 0; i < n; i++) l.push(b.readUInt16BE(o + 4 + 2 * i)); else for (let i = 0; i < n; i++) l.push(...faixa(b.readUInt16BE(o + 4 + 6 * i), b.readUInt16BE(o + 6 + 6 * i))); return l; };
const consultas = b => { const L = b.readUInt16BE(8), r = []; for (let i = 0; i < b.readUInt16BE(L); i++) { const o = L + b.readUInt16BE(L + 2 + 2 * i), tipo = b.readUInt16BE(o); for (let k = 0; k < b.readUInt16BE(o + 4); k++) { let s = o + b.readUInt16BE(o + 6 + 2 * k), t = tipo; r.push([t, s]); } } return r; };
function trocas(b, fica) {
  let antes; do { antes = fica.size; for (let [t, s] of consultas(b)) {
    if (t === 7) { t = b.readUInt16BE(s + 2); s += b.readUInt32BE(s + 4); } if (![1, 2, 3, 4].includes(t)) continue; const c = cobre(b, s + b.readUInt16BE(s + 2));
    c.forEach((g, i) => { if (!fica.has(g)) return;
      if (t === 1) fica.add(b.readUInt16BE(s) === 1 ? (g + b.readInt16BE(s + 4)) & 0xFFFF : b.readUInt16BE(s + 6 + 2 * i));
      else { const q = s + b.readUInt16BE(s + 6 + 2 * i); if (t < 4) for (let k = 0; k < b.readUInt16BE(q); k++) fica.add(b.readUInt16BE(q + 2 + 2 * k)); else for (let k = 0; k < b.readUInt16BE(q); k++) { const l = q + b.readUInt16BE(q + 2 + 2 * k), n = b.readUInt16BE(l + 2); if (faixa(0, n - 2).every(j => fica.has(b.readUInt16BE(l + 4 + 2 * j)))) fica.add(b.readUInt16BE(l)); } } });
  } } while (fica.size > antes);
}
function espacos(original, fica) {
  const b = Buffer.from(original), bits = v => { let n = 0; for (; v; v &= v - 1) n++; return n; }, usado = new Uint8Array(b.length), marca = (o, n) => usado.fill(1, o, o + n), some = [];
  const valor = (o, f, base) => { for (let k = 0, p = o; k < 8; k++) if (f >> k & 1) { if (k > 3) { const d = b.readUInt16BE(p); if (d) marca(base + d, 6); } p += 2; } };
  for (let [t, s] of consultas(b)) { if (t === 9) { t = b.readUInt16BE(s + 2); s += b.readUInt32BE(s + 4); } if (t !== 2) continue; const f1 = b.readUInt16BE(s + 4), f2 = b.readUInt16BE(s + 6), l1 = 2 * bits(f1), l2 = 2 * bits(f2);
    if (b.readUInt16BE(s) === 1) { const vistos = new Map(); cobre(b, s + b.readUInt16BE(s + 2)).forEach((g, i) => { const q = s + b.readUInt16BE(s + 10 + 2 * i), n = b.readUInt16BE(q); vistos.set(q, vistos.get(q) || fica.has(g)); for (let k = 0; k < n; k++) { const p = q + 2 + k * (2 + l1 + l2), fora = !fica.has(g) || !fica.has(b.readUInt16BE(p)); if (fora) some.push([p + 2, l1 + l2, () => vistos.get(q) && fica.has(b.readUInt16BE(p))]); } }); }
  }
  for (const [p, n, preciso] of some) if (!preciso()) b.fill(0, p, p + n);
  return b;
}
export function recorta(original, codigos) {
  const t = abre(original), mapa = letras(t.cmap), n = t.maxp.readUInt16BE(4), longa = t.head.readInt16BE(50), onde = i => longa ? t.loca.readUInt32BE(4 * i) : 2 * t.loca.readUInt16BE(2 * i), fica = new Set([0]);
  for (const c of codigos) if (mapa.has(c)) fica.add(mapa.get(c)); trocas(t.GSUB, fica);
  for (const g of fica) { let o = onde(g); if (onde(g + 1) > o && t.glyf.readInt16BE(o) < 0) { o += 10; for (let f = 32; f & 32;) { f = t.glyf.readUInt16BE(o); fica.add(t.glyf.readUInt16BE(o + 2)); o += 4 + (f & 1 ? 4 : 2) + (f & 8 ? 2 : f & 64 ? 4 : f & 128 ? 8 : 0); } } }
  const formas = [], loca = Buffer.alloc(4 * (n + 1)); let p = 0; for (let i = 0; i < n; i++) { loca.writeUInt32BE(p, 4 * i); if (fica.has(i)) { const d = t.glyf.subarray(onde(i), onde(i + 1)), s = Buffer.concat([d, Buffer.alloc(-d.length & 3)]); formas.push(s); p += s.length; } } loca.writeUInt32BE(p, 4 * n);
  const v = t.gvar, larga = v.readUInt16BE(14) & 1, casa = v.readUInt32BE(16), ate = i => larga ? v.readUInt32BE(20 + 4 * i) : 2 * v.readUInt16BE(20 + 2 * i), eixos = v.readUInt16BE(4), comuns = v.subarray(v.readUInt32BE(8), v.readUInt32BE(8) + 2 * eixos * v.readUInt16BE(6)), alto = Buffer.alloc(20 + 4 * (n + 1)), pesos = []; v.copy(alto, 0, 0, 20); alto.writeUInt16BE(1, 14); alto.writeUInt32BE(alto.length, 8); alto.writeUInt32BE(alto.length + comuns.length, 16); p = 0;
  for (let i = 0; i < n; i++) { alto.writeUInt32BE(p, 20 + 4 * i); if (fica.has(i)) { const d = v.subarray(casa + ate(i), casa + ate(i + 1)); pesos.push(d); p += d.length; } } alto.writeUInt32BE(p, 20 + 4 * n);
  const head = Buffer.from(t.head); head.writeInt16BE(1, 50); head.writeUInt16BE(head.readUInt16BE(16) | 0x800, 16); const post = Buffer.from(t.post.subarray(0, 32)); post.writeUInt32BE(0x30000, 0);
  return { fica, tabelas: { ...t, head, post, GPOS: espacos(t.GPOS, fica), gvar: Buffer.concat([alto, comuns, ...pesos]), glyf: Buffer.concat(formas), loca } };
}
export function embala(tabelas) {
  const nomes = Object.keys(tabelas).filter(k => k !== 'loca').sort(); nomes.splice(nomes.indexOf('glyf') + 1, 0, 'loca'); const b128 = x => { const l = [x & 127]; while (x >>>= 7) l.unshift(x & 127 | 128); return Buffer.from(l); };
  const lista = Buffer.concat(nomes.map(k => Buffer.concat([Buffer.from([k === 'glyf' ? 0xCA : k === 'loca' ? 0xCB : 0x3F]), k === 'glyf' || k === 'loca' ? Buffer.alloc(0) : Buffer.from(k.padEnd(4), 'latin1'), b128(tabelas[k].length)])));
  const tudo = Buffer.concat(nomes.map(k => tabelas[k])), z = zlib.brotliCompressSync(tudo, { params: { [zlib.constants.BROTLI_PARAM_MODE]: zlib.constants.BROTLI_MODE_FONT, [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_LGWIN]: 22, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: tudo.length } });
  const h = Buffer.alloc(48); h.write('wOF2', 0, 'latin1'); h.writeUInt32BE(0x10000, 4); h.writeUInt16BE(nomes.length, 12); h.writeUInt32BE(12 + 16 * nomes.length + nomes.reduce((a, k) => a + (tabelas[k].length + 3 & ~3), 0), 16); h.writeUInt32BE(z.length, 20); h.writeUInt16BE(1, 24);
  let s = Buffer.concat([h, lista, z]); s = Buffer.concat([s, Buffer.alloc(-s.length & 3)]); s.writeUInt32BE(s.length, 8); return s;
}
export const INTEIRAS = ['NotoSansArabic', 'NotoSansDevanagari', 'NotoSansBengali'];
export const inteira = b => { const t = abre(b), head = Buffer.from(t.head); delete t.DSIG; head.writeUInt16BE(head.readUInt16BE(16) | 0x800, 16); return embala({ ...t, head }); };
if (process.argv[1] === import.meta.filename) { for (const n of INTEIRAS) { const w = inteira(fs.readFileSync(`${aqui}/${n}.ttf`)); fs.writeFileSync(`${aqui}/${n}.woff2`, w); console.log(`${n}: ${w.length} bytes`); }
  const o = fs.readFileSync(`${aqui}/SofiaSans.ttf`); for (const [nome, p] of Object.entries(PARTES)) { const { fica, tabelas } = recorta(o, [...p, ...JUNTO[nome]].flatMap(([a, b]) => faixa(a, b))), w = embala(tabelas); fs.writeFileSync(`${aqui}/SofiaSans-${nome}.woff2`, w); console.log(`${nome}: ${fica.size} desenhos, ${w.length} bytes | ${alcance(p)}`); } }
