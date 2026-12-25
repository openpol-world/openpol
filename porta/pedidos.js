// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Turns what the person told into ready-made requests. Pure rule, no screen or AI: what it cannot find, it asks.
import { PLATAFORMAS } from './plataformas.js';
import { SIGLA } from '../idiomas/tr.js';

/** Who receives each request, in the order that matters. The bank comes first: time counts most there. */
export const PLANO = {
  pagamento: ['banco', 'policia'], 'conta-tomada': ['plataforma', 'operadora', 'policia'], chantagem: ['plataforma', 'policia'], 'video-falso': ['plataforma', 'policia'],
  aparelho: ['banco', 'operadora', 'policia'], 'odio-coordenado': ['plataforma', 'policia'], perseguicao: ['policia'], outro: ['policia']
};
export const SITUACOES = Object.keys(PLANO);
export const destinos = c => [...(c.situacao === 'chantagem' && c.valor ? ['banco'] : []), ...PLANO[c.situacao]];
/** Where the aggressor may be someone close, the house asks first. */
const PERGUNTA_PERTO = ['conta-tomada', 'chantagem', 'video-falso', 'outro'];
export const cuidado = c => c.situacao === 'perseguicao' || c.perto === 'sim';

const PERGUNTAS = {
  pagamento: ['valor', 'meio', 'quando', 'recebeu'], 'conta-tomada': ['plataforma', 'conta', 'quando', 'numero'], chantagem: ['plataforma', 'perfil', 'quando', 'valor'], 'video-falso': ['plataforma', 'endereco', 'quando'],
  aparelho: ['quando', 'lugar', 'numero'], 'odio-coordenado': ['plataforma', 'endereco', 'quando'], perseguicao: ['quando', 'lugar'], outro: ['quando', 'lugar']
};
export const perguntasDe = s => [...(PERGUNTA_PERTO.includes(s) ? ['perto'] : []), ...PERGUNTAS[s], 'nome'];
export const faltam = (c, puladas = []) => perguntasDe(c.situacao).filter(k => !c[k] && !puladas.includes(k));

const NUM = String.raw`(?:\p{Nd}{1,3}(?:[   ]\p{Nd}{3})+(?!\p{Nd})(?:[.,]\p{Nd}{1,2}(?!\p{Nd}))?|\p{Nd}(?:[\p{Nd}.,٫٬]*\p{Nd})?)`, SINAL = String.raw`(?:R\$|US\$|HK\$|NT\$|RMB|KSh|TSh|Rp|Rs\.?|[$€£¥￥₹৳₽₩])`, MOEDA = String.raw`(?:mil\s)?(?:reais|real|d[oó]lares|euros?|libras|dollars?|pounds?|bucks|pesos?|soles|rupiah|rupees?|yuan|yen|dirhams?|shillings?|рубл\p{L}*|руб)(?!\p{L})|[万千]?\s?(?:人民币|人民元|元|块钱|日元|美元|欧元|円|ドル|ユーロ)|рублей|रुपये|रुपए|টাকা|روپے|ریال|ريال|درهم|جنيه|دينار|دولار|يورو`;
const VALOR = new RegExp(String.raw`(?<!\p{L})${SINAL}\s?${NUM}|(?<![\p{L}\p{Nd}])${NUM}\s?(?:${MOEDA}|[€₽£₹৳₩]|\$(?!\s?\p{Nd}))|(?<=[\u3040-\u30ff\u3400-\u9fff])${NUM}\s?(?:${MOEDA})|(?<!\p{L})(?:shilingi|sh)\s${NUM}`, 'iu');
const MEIOS = [['pix', /\bpix\b/i], ['cartao', /cart[aã]o|\bcard\b|\btarjeta\b|carte bancaire|carte bleue|par carte|kreditkarte|ec-karte|girocard|mit karte|kartu (?:kredit|debit)|kadi ya (?:benki|mkopo)|банковск\S+ карт|картой|信用卡|银行卡|借记卡|クレジットカード|デビットカード|カードで|क्रेडिट कार्ड|डेबिट कार्ड|ক্রেডিট কার্ড|ডেবিট কার্ড|کریڈٹ کارڈ|ڈیبٹ کارڈ|بطاقة (?:ائتمان|بنكية|مصرفية|الائتمان)/i], ['boleto', /\bboleto\b/i], ['cripto', /cripto|bitcoin|crypto|krypto|kripto|биткоин|биткойн|криптовалют|比特币|虚拟货币|加密货币|ビットコイン|仮想通貨|暗号資産|बिटकॉइन|বিটকয়েন|بٹ کوائن|بيتكوين/i], ['transferencia', /transfer[iê]|transferred|por transferencia|bank transfer|\bwire\b|dep[oó]sit|\bvirement\b|überw(?:eis|ies)|transfer bank|mentransfer|банковск\S+ перевод|переводом|转账|转帐|汇款|振込|振り込|送金|बैंक ट्रांसफर|ব্যাংক ট্রান্সফার|بینک ٹرانسفر|تحويل (?:بنكي|مصرفي)|حوالة|ح[\u064B-\u0652]*و[\u064B-\u0652]*ل[\u064B-\u0652]*ت/i]];
const DIAS = [[/\b(anteontem|antes de ontem|day before yesterday)\b/i, 2], [/\b(ontem|yesterday|last night)\b/i, 1], [/\b(hoje|agora h[aá] pouco|today|just now)\b/i, 0]];
const DIAS_DE = {
  es: [[/\b(anteayer|antes de ayer|antier)\b/i, 2], [/\b(ayer|anoche)\b/i, 1], [/\bhoy\b/i, 0]], fr: [[/\bavant-hier\b/i, 2], [/\bhier\b/i, 1], [/\baujourd[’']hui\b/i, 0]], de: [[/\bvorgestern\b/i, 2], [/\bgestern\b/i, 1], [/\bheute\b/i, 0]],
  ru: [[/позавчера/i, 2], [/вчера/i, 1], [/сегодня/i, 0]], id: [[/\bkemarin (?:lusa|dulu)\b/i, 2], [/\bkemarin\b/i, 1], [/\bhari ini\b/i, 0]], sw: [[/\bjuzi\b/i, 2], [/\bjana\b/i, 1], [/\bleo\b/i, 0]],
  zh: [[/前天/, 2], [/昨天|昨晚|昨日/, 1], [/今天|今早|刚才|刚刚/, 0]], ja: [[/一昨日|おととい/, 2], [/昨日|きのう|昨夜|ゆうべ/, 1], [/今日|きょう|今朝|さっき/, 0]],
  hi: [[/(?<!\p{L})आज(?![\p{L}\p{M}])/u, 0]], ur: [[/(?<!\p{L})آج(?!\p{L})/u, 0]], bn: [[/গত ?পরশু/, 2], [/গতকাল/, 1], [/(?<!\p{L})আজ(?![\p{L}\p{M}])/u, 0]], ar: [[/أول أمس|أمس الأول/, 2], [/(?<!\p{L})[أا]مس(?!\p{L})/u, 1]]
};
const DATA = /\b\d{1,2}\/\d{1,2}(?:\/\d{2,4})?\b|(?:\d{4}年)?\d{1,2}月\d{1,2}[日号]/;
export function entender(texto, dia = d => d.toISOString().slice(0, 10), hoje = new Date(), sigla = SIGLA) {
  const t = String(texto ?? ''), c = {}, v = VALOR.exec(t), escrito = t.normalize('NFC').replace(/\u093c/g, ''), m = MEIOS.find(([, r]) => r.test(escrito)), p = PLATAFORMAS.find(x => x.le.test(t)), d = [...(DIAS_DE[sigla] ?? []), ...DIAS].find(([r]) => r.test(t)), data = DATA.exec(t), link = /\bhttps?:\/\/[^\s<>"'\u3000-\u9fff\uff00-\uffef]+/i.exec(t), perfil = /(?<![\w.])@[\w.]{2,30}/.exec(t);
  // An amount starting with 000 is a piece of a number we did not read whole: better to ask than to put the wrong amount in the request.
  if (v && !/^\P{Nd}*0{2}/u.test(v[0])) c.valor = v[0].trim(); if (m) c.meio = m[0]; if (p) c.plataforma = p.id; if (data) c.quando = data[0]; else if (d) { const x = new Date(hoje); x.setDate(x.getDate() - d[1]); c.quando = dia(x); }
  if (link) c.endereco = link[0].replace(/[.,;)]+$/, ''); if (perfil) c.perfil = perfil[0].replace(/\.+$/, ''); return c;
}
export const aproveitar = (situacao, achado) => Object.fromEntries(Object.entries(achado).filter(([k]) => perguntasDe(situacao).includes(k) && !(situacao === 'chantagem' && k === 'valor')));
export const LINHA_DO_BANCO = ['gb', 'de'];
/** With danger nearby, every permission starts switched off. */
export const comecaLigado = c => !cuidado(c);
