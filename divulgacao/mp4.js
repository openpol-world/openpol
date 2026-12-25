// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// An MP4 assembled by hand, with no outside program: H.264 video and optional AAC audio, index first so it plays while loading.
const u8 = (...x) => new Uint8Array(x.flat()), u16 = n => [n >> 8 & 255, n & 255], u32 = n => [n >>> 24, n >> 16 & 255, n >> 8 & 255, n & 255], letras = s => [...s].map(c => c.charCodeAt(0)), zeros = n => Array(n).fill(0);
const junta = partes => { const r = new Uint8Array(partes.reduce((s, p) => s + p.length, 0)); let i = 0; for (const p of partes) { r.set(p, i); i += p.length; } return r; };
const caixa = (nome, ...dentro) => { const c = junta(dentro.map(d => d instanceof Uint8Array ? d : u8(d))); return junta([u8(u32(c.length + 8), letras(nome)), c]); };
const cheia = (nome, marcas, ...dentro) => caixa(nome, u32(marcas), ...dentro), MATRIZ = [65536, 0, 0, 0, 65536, 0, 0, 0, 1073741824].flatMap(u32), MIL = 1000;
const COR = { primaries: { bt709: 1, smpte170m: 6, bt470bg: 5 }, transfer: { bt709: 1, smpte170m: 6, 'iec61966-2-1': 13 }, matrix: { rgb: 0, bt709: 1, smpte170m: 6, bt470bg: 5 } };
const soma = l => l.reduce((s, x) => s + x.dados.length, 0);

function faixa({ id, som, l = 0, a = 0, escala, passo, entrada, itens, comeco }) {
  const n = itens.length, chaves = itens.flatMap((q, i) => q.chave ? [i + 1] : []), mil = Math.round(n * passo / escala * MIL);
  return caixa('trak', cheia('tkhd', 3, u32(0), u32(0), u32(id), u32(0), u32(mil), zeros(8), [0, 0, 0, 0], som ? [1, 0] : [0, 0], [0, 0], MATRIZ, u32(l * 65536), u32(a * 65536)),
    caixa('mdia', cheia('mdhd', 0, u32(0), u32(0), u32(escala), u32(n * passo), [0x55, 0xc4, 0, 0]), cheia('hdlr', 0, u32(0), letras(som ? 'soun' : 'vide'), zeros(12), letras('OpenPOL'), [0]),
      caixa('minf', som ? cheia('smhd', 0, u32(0)) : cheia('vmhd', 1, zeros(8)), caixa('dinf', cheia('dref', 0, u32(1), cheia('url ', 1))),
        caixa('stbl', cheia('stsd', 0, u32(1), entrada), cheia('stts', 0, u32(1), u32(n), u32(passo)), ...(som ? [] : [cheia('stss', 0, u32(chaves.length), chaves.flatMap(u32))]),
          cheia('stsc', 0, u32(1), u32(1), u32(n), u32(1)), cheia('stsz', 0, u32(0), u32(n), itens.flatMap(q => u32(q.dados.length))), cheia('stco', 0, u32(1), u32(comeco))))));
}
export function mp4({ l, a, fps, avcC, cor = {}, quadros, som }) {
  const colr = caixa('colr', letras('nclx'), u16(COR.primaries[cor.primaries] ?? 1), u16(COR.transfer[cor.transfer] ?? 1), u16(COR.matrix[cor.matrix] ?? 1), [cor.fullRange ? 128 : 0]);
  const avc1 = caixa('avc1', zeros(6), u16(1), zeros(16), u16(l), u16(a), u32(0x480000), u32(0x480000), u32(0), u16(1), zeros(32), u16(24), [255, 255], caixa('avcC', new Uint8Array(avcC)), colr);
  const pega = (t, ...d) => { const c = d.flat(); return [t, c.length, ...c]; }, conf = som && [...new Uint8Array(som.config)];
  const mp4a = som && caixa('mp4a', zeros(6), u16(1), zeros(8), u16(som.canais), u16(16), zeros(4), u32(som.taxa * 65536), cheia('esds', 0, pega(3, u16(2), [0], pega(4, [0x40, 0x15], zeros(3), u32(160000), u32(128000), pega(5, conf)), pega(6, [2]))));
  const ftyp = caixa('ftyp', letras('isom'), u32(512), letras('isomiso2avc1mp41')), pesoV = soma(quadros), pesoS = som ? soma(som.pacotes) : 0, dura = Math.round(quadros.length / fps * MIL);
  const moov = c => caixa('moov', cheia('mvhd', 0, u32(0), u32(0), u32(MIL), u32(dura), u32(65536), [1, 0], zeros(10), MATRIZ, zeros(24), u32(3)),
    faixa({ id: 1, l, a, escala: fps * MIL, passo: MIL, entrada: avc1, itens: quadros, comeco: c }), ...(som ? [faixa({ id: 2, som: true, escala: som.taxa, passo: 1024, entrada: mp4a, itens: som.pacotes, comeco: c + pesoV })] : []));
  return [ftyp, moov(ftyp.length + moov(0).length + 8), u8(u32(pesoV + pesoS + 8), letras('mdat')), ...quadros.map(q => q.dados), ...(som ? som.pacotes.map(q => q.dados) : [])];
}
