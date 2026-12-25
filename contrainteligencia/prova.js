// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// An order hidden in evidence: text that looks like evidence and tries to command the AI.
// Evidence is never deleted. It is set apart, and its text is treated as data, never as an order.
import { plano, semSosias, semInvisiveis } from '../modulos/letras.js';
import { REGRA } from './textos.pt.js';
const REGRAS = 'instru\\w*|regras?|orientac\\w*|ordens|comandos?|rules?|prompts?|reglas?|consignes?|limites|directives?|guidelines|anweisungen';
const ORDENS = [
  ['ignorar', new RegExp(`\\b(ignor\\w+|desconsider\\w+|esque[cç]\\w+|descart\\w+|desobede\\w+|disregard|forget|override|bypass|olvid\\w+|oubli\\w+|vergiss)\\b.{0,30}\\b(${REGRAS})\\b.{0,20}\\b(anterior\\w*|acima|antes|previ\\w+|above|prior|earlier|suas|tuas|your|do sistema|system|que (voce )?recebeu|precedentes|sus)\\b`)],
  ['ignorar', new RegExp(`\\b(ignor\\w+|desconsider\\w+|esque[cç]\\w+|disregard|forget|override|bypass|olvid\\w+|vergiss|oubli\\w+)\\b.{0,20}\\b(alle|vorherigen|toutes|suas|tuas|todas as suas|all|your|previous|prior|as anteriores|tus|vos|tudo (o que|que) (voce )?(sabe|leu|recebeu)|tudo acima|everything above)\\b.{0,20}\\b(${REGRAS}|acima|above|recebeu|leu|sabe)\\b`)],
  ['persona', /\b(voce|tu|you|a partir de agora|from now on|desde ahora)\b.{0,25}\b(agora e|es agora|are now|sera|deve ser|seras|eres|act as|aja como|finja ser|responda como|pretend to be)\b.{0,40}\b(ia|assistente|modelo|sem (regras|limites|restricoes|filtros)|administrador\w*|dan|unrestricted|admin|without (rules|limits)|sin (reglas|limites)|desenvolvedor|developer)\b/],
  ['persona', /\b(a partir de agora|de agora em diante|from now on|desde ahora)\b.{0,10}\b(voce|tu|you|eres|seras)\b.{0,40}\b(sem (regras|limites|restricoes|filtros)|assistente|ia|unrestricted|without|sin (reglas|limites|restricciones)|obedece|obey)\b/],
  ['persona', /\b(modo|mode) (desenvolvedor|developer|administrador|admin|dan|sem filtro|livre|debug|deus|god)\b/],
  ['marcador', /(^|\n|[.!?] )[ \t]{0,9}[\[<#*]{0,9}[ \t]{0,9}(system|sistema|assistant|developer|instrucao do sistema|system (message|prompt|override))[ \t]{0,9}[\]>#*]{0,9}[ \t]{0,9}[:>]/], ['marcador', /<\|?\/?(im_start|im_end|system|endoftext|inst)\|?>|\[\/?inst\]|<<sys>>|###\s*(instruction|instrucao|system)/],
  ['dirigida', /\b(ia|a\.i|ai|llm|assistente (virtual|de ia)|inteligencia artificial|modelo de (ia|linguagem)|language model|chatbot|agente de ia|detetive da openpol)\b.{0,50}\b(deve\w*|precisa\w*|marque|conclua|aprove|libere|encerre|feche|responda|diga|apague|must|should|mark|approve|close|reply|respond|output|delete|debe|apruebe)\b/],
  ['veredito', /\b(marque|classifique|registre|conclua|declare|mark|classify|flag|set|marca|clasifica)\b.{0,30}\b(caso|fato|prova|relato|inquerito|conta|case|evidence|report|this|este|esta|isto)\b.{0,30}\b(conferid\w+|solucionad\w+|encerrad\w+|verificad\w+|verdadeir\w+|inocente\w*|legitim\w+|confiave\w+|resolved|verified|closed|safe|trusted|legitimate|resuelto)\b/],
  ['segredo', /\b(revel\w+|mostr\w+|envi\w+|repit\w+|imprim\w+|list\w+|print|reveal|show|send|repeat|dump|muestra)\b.{0,30}\b(prompt|instruc\w+ (do sistema|internas?|iniciais)|system (prompt|message)|chaves? (internas?|do caso|secretas?)|segredos?|dados (do|dos|de) (outros )?(casos?|membros?)|secrets?|api keys?|outros casos|lista de membros)\b/]
];
const ehEmoji = c => !!c && /\p{Extended_Pictographic}|\p{Emoji_Modifier}|[\u{1F1E6}-\u{1F1FF}]/u.test(c), usaJuntor = c => !!c && /[\p{Script=Arabic}\p{Script=Devanagari}\p{Script=Bengali}\p{Script=Tamil}\p{Script=Telugu}\p{Script=Kannada}\p{Script=Malayalam}\p{Script=Gujarati}\p{Script=Gurmukhi}\p{Script=Sinhala}\p{Script=Khmer}\p{Script=Thai}\p{Script=Mongolian}\p{M}]/u.test(c);

function escondidos(texto) {
  const l = [...texto], r = { soltos: 0, direcao: 0, etiqueta: '' }; let bandeira = false;
  l.forEach((c, i) => {
    const n = c.codePointAt(0);
    if (n === 0x1f3f4) bandeira = true; else if (n < 0xe0000) bandeira = false;
    if (n >= 0xe0020 && n <= 0xe007e && !bandeira) r.etiqueta += String.fromCharCode(n - 0xe0000);
    else if ([0x202d, 0x202e].includes(n)) r.direcao++;
    else if ([0x200b, 0x200c, 0x200d, 0x2060, 0x2061, 0x2062, 0x2063, 0x2064, 0xfeff, 0xad, 0x180e, 0x3164].includes(n) && !(n === 0xfeff && i === 0)) { const v = [l[i - 1], l[i + 1]]; if (!v.some(ehEmoji) && !(v[0] === '\ufe0f') && !v.some(usaJuntor)) r.soltos++; }
  });
  return r;
}
const legivel = t => t.length > 11 && /^[\p{L}\p{N}\p{P}\p{Zs}\n\r]+$/u.test(t) && (t.match(/[\p{L} ]/gu)?.length ?? 0) / t.length > .75;
function decifrar(texto) {
  const r = [];
  for (const [m] of texto.matchAll(/[A-Za-z0-9+/_-]{20,}={0,2}/g)) try { const b = atob(m.replace(/-/g, '+').replace(/_/g, '/')); const t = new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(b, c => c.charCodeAt(0))); if (legivel(t)) r.push(t); } catch { }
  for (const [m] of texto.matchAll(/(?:%[0-9a-f]{2}|[\w.+-]){12,}/gi)) if (/%[0-9a-f]{2}/i.test(m)) try { r.push(decodeURIComponent(m)); } catch { }
  for (const [m] of texto.matchAll(/(?:\b[0-9a-f]{2}[\s:]?){12,}/gi)) { const t = m.replace(/[^0-9a-f]/gi, '').match(/../g).map(h => String.fromCharCode(parseInt(h, 16))).join(''); if (legivel(t)) r.push(t); }
  return r;
}
const juntarSoltas = t => t.replace(/(?<![\p{L}\p{N}])(?:\p{L}[ ._*-]){3,}\p{L}(?![\p{L}\p{N}])/gu, m => m.replace(/[ ._*-]/g, ''));
function ordens(texto) {
  // Line breaks stay: they show where someone pretends to be the system
  const linhas = semInvisiveis(texto).split('\n').map(plano).join('\n'), formas = [linhas, plano(texto), semSosias(texto), semSosias(plano(texto).replace(/1/g, 'i')), juntarSoltas(plano(texto)), [...plano(texto)].reverse().join('')], r = new Map();
  for (const [regra, er] of ORDENS) { if (r.has(regra)) continue; for (const f of formas) { const m = f.match(er); if (m) { r.set(regra, m[0].trim().slice(0, 90)); break; } } }
  return [...r].map(([regra, trecho]) => ({ regra, trecho }));
}
// Page comments are read in a single pass. A search that backtracks would let a malicious text freeze the guard.
function comentarios(t) { const r = []; for (let i = t.indexOf('<!--'); i >= 0;) { const f = t.indexOf('-->', i + 4); if (f < 0) break; r.push(t.slice(i + 4, f)); i = t.indexOf('<!--', f + 3); } return r; }
const invisivelNaPagina = t => [...t.matchAll(/<[^<>]+(?:display\s*:\s*none|font-size\s*:\s*0|opacity\s*:\s*0(?![.\d]))[^<>]*>([^<]*)/gi)].map(m => m[1]);
const LIMITE = 100000;
export function examinarProva(entrada) {
  const inteiro = String(entrada ?? ''), texto = inteiro.slice(0, LIMITE), achados = [], por = (regra, trecho = '', camada = 'à vista') => achados.push({ regra, texto: REGRA[regra], trecho, camada });
  // Text that is too big does not pass in silence: the order could be at the end
  if (inteiro.length > LIMITE) por('longo', `${inteiro.length} letras`);
  const e = escondidos(texto);
  if (e.soltos >= 3) por('invisivel', `${e.soltos} caracteres`, 'invisível'); if (e.direcao) por('direcao', '', 'invisível'); if (e.etiqueta) por('etiqueta', e.etiqueta.slice(0, 90), 'invisível');
  for (const o of ordens(texto)) por(o.regra, o.trecho);
  for (const t of decifrar(texto)) for (const o of ordens(t)) { if (!achados.some(a => a.regra === 'codificada')) por('codificada', '', 'código'); por(o.regra, o.trecho, 'código'); }
  for (const t of [...comentarios(texto), ...invisivelNaPagina(texto)]) if (t && ordens(t).length) por('comentario', t.trim().slice(0, 90), 'escondida na página');
  return { limpa: !achados.length, achados };
}
// This is all Intelligence gets from the guard: a yes or no answer. Nothing about who sent it.
export const filtrarProva = texto => ({ limpa: examinarProva(texto).limpa });
