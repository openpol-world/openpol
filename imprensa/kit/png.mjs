// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// PNG with no library: read, save light, and take out what is not picture.
import { deflateSync, inflateSync, crc32 } from 'node:zlib';
const ASSINATURA = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), SO_IMAGEM = ['IHDR', 'PLTE', 'tRNS', 'IDAT', 'IEND'];
/** The pieces of a PNG: [name, data] */
export function pedacos(png) { const l = []; for (let i = 8; i < png.length;) { const n = png.readUInt32BE(i); l.push([png.toString('latin1', i + 4, i + 8), png.subarray(i + 8, i + 8 + n)]); i += n + 12; } return l; }
const pedaco = (nome, dados) => { const b = Buffer.alloc(dados.length + 12); b.writeUInt32BE(dados.length, 0); b.write(nome, 4, 'latin1'); dados.copy(b, 8); b.writeUInt32BE(crc32(b.subarray(4, 8 + dados.length)), 8 + dados.length); return b; };
/** True when the file only has the picture: no author, program, date or place */
export const soImagem = png => pedacos(png).every(([nome]) => SO_IMAGEM.includes(nome));
const perto = (a, b, c) => { const p = a + b - c, x = Math.abs(p - a), y = Math.abs(p - b), z = Math.abs(p - c); return x <= y && x <= z ? a : y <= z ? b : c; };
const palpite = (f, a, b, c) => f === 1 ? a : f === 2 ? b : f === 3 ? (a + b) >> 1 : f === 4 ? perto(a, b, c) : 0;
/** { w, h, c, pontos }: c is 3 (color) or 4 (color and transparency) */
export function ler(png) {
  const l = pedacos(png), i = l.find(([n]) => n === 'IHDR')[1], w = i.readUInt32BE(0), h = i.readUInt32BE(4), c = { 2: 3, 6: 4 }[i[9]]; if (!c || i[8] !== 8 || i[12]) throw new Error('PNG de um tipo que não sei ler');
  const linha = w * c, cru = inflateSync(Buffer.concat(l.filter(([n]) => n === 'IDAT').map(([, d]) => d))), pontos = Buffer.alloc(linha * h);
  for (let y = 0; y < h; y++) { const f = cru[y * (linha + 1)], o = y * linha; for (let x = 0; x < linha; x++) pontos[o + x] = cru[y * (linha + 1) + 1 + x] + palpite(f, x >= c ? pontos[o + x - c] : 0, y ? pontos[o + x - linha] : 0, x >= c && y ? pontos[o + x - linha - c] : 0); }
  return { w, h, c, pontos };
}
/** Saves only the picture. passo 6: each color goes to the nearest multiple of 6, which cannot be seen and weighs less than half. Transparency that is not used goes away */
export function gravar({ w, h, c, pontos }, passo = 1) {
  const vazada = c === 4 && pontos.some((v, i) => i % 4 === 3 && v < 255), d = vazada ? 4 : 3, linha = w * d, sai = Buffer.alloc((linha + 1) * h); let antes = Buffer.alloc(linha);
  for (let y = 0; y < h; y++) {
    const esta = Buffer.alloc(linha); for (let x = 0; x < w; x++) for (let k = 0; k < d; k++) { const v = pontos[(y * w + x) * c + k]; esta[x * d + k] = k === 3 ? v : Math.min(255, Math.round(v / passo) * passo); }
    let menor = Infinity; for (let f = 0; f < 5; f++) { const t = Buffer.alloc(linha + 1); t[0] = f; let soma = 0; for (let x = 0; x < linha; x++) { const v = (esta[x] - palpite(f, x >= d ? esta[x - d] : 0, antes[x], x >= d ? antes[x - d] : 0)) & 255; t[x + 1] = v; soma += v < 128 ? v : 256 - v; } if (soma < menor) { menor = soma; t.copy(sai, y * (linha + 1)); } }
    antes = esta;
  }
  const i = Buffer.alloc(13); i.writeUInt32BE(w, 0); i.writeUInt32BE(h, 4); i[8] = 8; i[9] = vazada ? 6 : 2;
  return Buffer.concat([ASSINATURA, pedaco('IHDR', i), pedaco('IDAT', deflateSync(sai, { level: 9, memLevel: 9 })), pedaco('IEND', Buffer.alloc(0))]);
}
