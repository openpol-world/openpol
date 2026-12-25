// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Builds the emergency page: a single file, with no program, no form and no requests to anyone.
import { LINGUA, tr } from '../idiomas/tr.js'; import { isolar } from '../modulos/telefone.js';
import { PAGINA as P, AVISOS } from './textos.pt.js';
const limpo = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const CAMPOS = ['nome', 'situacao', 'funciona', 'contato', 'horario'];
// A fake page with a payment key is the perfect scam: payment methods and links never get in. When in doubt, refuse.
const ZEROS = [0x660, 0x6f0, 0x966, 0x9e6, 0xff10], algarismos = t => t.replace(/\p{Nd}/gu, d => { const c = d.codePointAt(0), z = ZEROS.find(z => c >= z && c < z + 10); return z ? String(c - z) : d; });
const CONTA = 'iban|clabe|cbu|cvu|rib|ifsc|swift|bic|sort code|routing|cuenta|account|acct|a/c|kontonummer|konto|compte|conto|rekening|akaunti|bkash|nagad|paytm|gpay|phonepe|m-?pesa|nequi|daviplata|bizum|сч[её]т|карт[аы]|账号|账户|帐号|口座(?:番号)?|खाता|अकाउंट|হিসাব|অ্যাকাউন্ট|বিকাশ|নগদ|حساب|آیبان|آيبان|اکاؤنٹ';
const PROIBIDO = [
  ['link', /https?:|www\.|(?<![\p{L}\d-])(?=[\d-]*\p{L})[\p{L}\d-]{2,}\.(?:[a-zа-я]{2,6}|online|(?:COM|NET|ORG|BR|DE|FR|ES|MX|IN|UK|IO))(?![\p{L}\d])/u],
  ['pagamento', /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|000201|br\.gov\.bcb|chave\s*(do\s*)?pix\s*[:=é]|ag[êe]ncia\s*:?\s*\d|conta\s*(corrente|poupan[çc]a)?\s*:?\s*\d{4,}/i],
  ['pagamento', new RegExp(`(?:${CONTA})[^\\p{L}\\d]{0,4}(?:(?:n[oº°.]*|nr|num\\p{L}*|n[úu]mero|number|numéro|nummer)[^\\p{L}\\d]{0,4})?[a-z]{0,4}\\d[\\d .-]{2,}\\d`, 'iu')],
  ['pagamento', /\b[A-Z]{2}\d{2}(?=(?:[ -]?[A-Z]*\d){8})(?:[ -]?[A-Z0-9]{2,4}){3,8}\b|\b[a-z]{2}\d{2}(?=[a-z]*\d)[a-z0-9]{11,30}\b|\b(?:0x[0-9a-fA-F]{40}|bc1[a-z0-9]{20,}|(?=\w*\d)(?=\w*[a-z])(?=\w*[A-Z])[13T][1-9A-HJ-NP-Za-km-z]{25,34})\b/],
  ['documento', /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b|\bcpf\W{0,3}\d|\b\d{4}[ -]?\d{4}[ -]?\d{4}(?:[ -]?\d{3,4})?\b/i]
];
/** UPI address: name@bank, with no dot after. An email has a dot and passes. */
const UPI = /[\w.-]{2,}@[a-z]{2,}(?![\w.-]*\.[a-z]|\w)/i;
const longo = (t, horario) => [...t.replace(/\b\d{1,4}([./-])\d{1,2}\1\d{1,4}\b/g, ' ; ').matchAll(/\+?\d(?:[ .-]?\d)*/g)].some(([n]) => { const d = n.replace(/\D/g, '').length; return horario ? /\d{8,}/.test(n) : /\d{3}/.test(n) && d > (n[0] === '+' ? 15 : n[0] === '0' ? 13 : 11); });
export function conferir(d) {
  const erros = {}; for (const c of ['nome', 'contato']) if (!String(d[c] ?? '').trim()) erros[c] = 'falta';
  for (const c of CAMPOS) {
    const inteiro = algarismos(String(d[c] ?? '')), horas = c === 'horario' ? /\b([01]\d|2[0-4])[0-5]\d ?[-–] ?([01]\d|2[0-4])[0-5]\d\b/g : /$^/g, t = inteiro.replace(/[\w.+-]+@[\w.-]+/g, '').replace(horas, ';'); if (t.length > 600) erros[c] = 'longo';
    if (!erros[c] && UPI.test(inteiro)) erros[c] = 'pagamento'; for (const [tipo, r] of PROIBIDO) if (!erros[c] && r.test(t)) erros[c] = tipo; if (!erros[c] && longo(t, c === 'horario')) erros[c] = 'pagamento';
  }
  return erros;
}
export const lado = lingua => /^(ar|ur)\b/.test(lingua) ? 'rtl' : 'ltr';
export function pagina(d, agora = new Date()) {
  if (Object.keys(conferir(d)).length) throw new Error('Falta corrigir um campo.');
  const v = Object.fromEntries(CAMPOS.map(c => [c, isolar(limpo(String(d[c] ?? '').trim())).replace(/\r?\n/g, '<br>')])), vale = new Date(+agora + 7 * 86_400_000);
  const bloco = (t, x) => x ? `<h2>${t}</h2><p>${x}</p>` : '';
  return `<!doctype html>
<html lang="${LINGUA.split('-u-')[0]}" dir="${lado(LINGUA)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'">
<title>${v.nome}: ${P.titulo}</title>
<style>body{margin:0;background:#f7f5ef;color:#10192e;font:1.2rem/1.55 system-ui,sans-serif}main{max-width:40rem;margin:auto;padding:2.5rem 1.25rem 4rem}h1{font-size:2.2rem;line-height:1.15;margin:0 0 .6rem;overflow-wrap:anywhere}h2{font-size:1.2rem;margin:1.8rem 0 .2rem}p{margin:.3rem 0;overflow-wrap:anywhere}.a{border:2px solid #9c2f1f;border-radius:8px;padding:1rem 1.2rem;margin:1.8rem 0}small{color:#4a5570;font-size:1rem}</style></head>
<body><main><h1>${v.nome}</h1><p>${v.situacao || P.situacaoPadrao}</p>
${bloco(P.funciona, v.funciona)}
${bloco(P.contato, v.contato)}
${bloco(P.horario, v.horario)}
<div class="a"><p><b>${P.cuidadoTitulo}</b></p><p>${P.cuidado}</p></div>
<small>${P.rodape(agora.toLocaleString(LINGUA, { dateStyle: 'medium', timeStyle: 'short' }), vale.toLocaleDateString(LINGUA, { dateStyle: 'medium' }))}</small></main></body></html>
`;
}
export const aviso = (qual, d) => { const n = String(d.nome ?? '').trim(), c = String(d.contato ?? '').trim(); return AVISOS[qual].texto(n || tr('[nome da empresa]'), c || tr('[telefone ou canal que funciona]'), String(d.funciona ?? '').trim()); };
