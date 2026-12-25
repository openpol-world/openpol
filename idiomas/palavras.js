// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Counts and splits words in any language: Chinese and Japanese use no spaces, so counting spaces would give one word.
const SEM_ESPACO = /[\u3040-\u30ff\u3400-\u9fff]/, aqui = globalThis.document?.documentElement.lang || undefined;
export const LETRA = '"Sofia Sans", "OpenPOL Arabe", "OpenPOL Hindi", "OpenPOL Bengali", system-ui, sans-serif';
export function pedacos(texto, lingua = aqui) {
  const s = String(texto); if (!SEM_ESPACO.test(s)) return s.split(/(?<= )/);
  if (typeof Intl.Segmenter !== 'function') return [...s];
  const l = []; for (const { segment, isWordLike } of new Intl.Segmenter(lingua, { granularity: 'word' }).segment(s)) if (isWordLike || !l.length) l.push(segment); else l[l.length - 1] += segment; return l;
}
export const quantas = (texto, lingua) => pedacos(texto, lingua).filter(p => p.trim()).length;
export function linhas(texto, largura, mede, lingua) { const l = []; for (const p of pedacos(texto, lingua)) { const u = l.at(-1); if (u !== undefined && mede((u + p).trimEnd()) <= largura) l[l.length - 1] = u + p; else l.push(p); } return l.map(x => x.trim()); }
