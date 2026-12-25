// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The page's language: the sentences that live in the code, numbers and dates. In Portuguese, and in the tests, nothing changes.
import { FRASES } from './frases.pt.js';
const lang = globalThis.document?.documentElement.lang || 'pt-BR';
export const SIGLA = lang.split('-')[0];
export const LINGUA = `${lang}-u-nu-latn`;
export const num = (n, casas) => n.toLocaleString(LINGUA, casas == null ? {} : { minimumFractionDigits: casas, maximumFractionDigits: casas });
const MOLDES = Object.entries(FRASES).filter(([k]) => k.includes('{}')).map(([k, v]) => [new RegExp(`^${k.split('{}').map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('([^]+?)')}$`), v]);
export function tr(s) {
  if (typeof s !== 'string' || !s) return s; if (Object.hasOwn(FRASES, s)) return FRASES[s];
  for (const [r, v] of MOLDES) { const m = r.exec(s); if (m) { let n = 0; return v.replace(/\{(\d?)\}/g, (_, i) => tr(m[i || ++n])); } }
  return s;
}
export const fala = (pt, en, sigla = SIGLA) => sigla === 'pt' ? pt : sigla === 'en' ? en ?? tr(pt) : pt != null && tr(pt) !== pt ? tr(pt) : en ?? pt;
const ASPAS = { ar: ['«', '»'], de: ['„', '“'], fr: ['«\u00a0', '\u00a0»'], ru: ['«', '»'], ja: ['「', '」'] }, PONTO = { zh: '。', ja: '。', hi: '। ', bn: '। ', ur: '۔ ' }, VIRGULA = { zh: '，', ja: '、', ar: '، ', ur: '، ' };
export const cita = t => (ASPAS[SIGLA] ?? ['“', '”']).join(t);
export const frases = (...f) => f.filter(Boolean).map(s => /[.!?。！？।۔؟…]$/.test(s) ? s + (/[。！？]$/.test(s) ? '' : ' ') : s + (PONTO[SIGLA] ?? '. ')).join('').trim();
export const virgulas = (...n) => n.filter(Boolean).join(VIRGULA[SIGLA] ?? ', ');
export const emenda = (a, b) => `${a}${/[\u3000-\u9fff\uff00-\uffef]$/.test(a) ? '' : ' '}${b}`;
