// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// From form to file: what the person writes becomes a crime module in the house's format.
import { plano } from '../modulos/letras.js';
const t = v => String(v ?? '').trim();
const latino = nome => plano(nome).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').split('-').slice(0, 5).join('-');
const codigo = nome => /\p{L}/u.test(nome) ? `ficha-${[...nome].reduce((n, c) => (n * 31 + c.codePointAt(0)) >>> 0, 7).toString(36)}` : '';
export const idDe = nome => latino(t(nome)) || codigo(t(nome));
export function montarModulo(f) {
  const dado = { texto: t(f.dadoTexto), pais: null, fonte: t(f.dadoFonte), onde: '', conferido: t(f.dadoDia) || null };
  return {
    tipo: 'crime', id: idDe(f.nome), nome: t(f.nome), quem: [f.quem || 'pessoa'], resumo: t(f.resumo), sinais: (f.sinais ?? []).map(t).filter(Boolean),
    primeirosPassos: (f.passos ?? []).map(p => ({ texto: t(p.texto), porque: t(p.porque) })).filter(p => p.texto || p.porque),
    ganchos: (f.ganchos ?? []).map(g => ({ tipo: g.tipo, oque: t(g.oque) })).filter(g => g.oque), dados: dado.texto || dado.fonte ? [dado] : []
  };
}
// `JSON.stringify` protects what was written: quotes and code inside the text remain text
export const escreverArquivo = m => `// Módulo de crime: ${m.nome.replace(/\s+/g, ' ').replace(/[\u2028\u2029]/g, ' ')}\n// Salve em modulos/crimes/${m.id}.js e some a linha em modulos/indice.js\nexport default ${JSON.stringify(m, null, 2).replace(/[\u2028\u2029]/g, ' ')};\n`;
