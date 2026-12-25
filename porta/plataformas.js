// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Official reporting pages. `conferido` is the day the page was read; null means nobody has read it yet.
const LIDO = '2026-12-24', CNCA = 'https://www.gov.br/cnca/pt-br/para-o-cidadao/denunciar-nas-redes';
export const PLATAFORMAS = [
  { id: 'instagram', nome: 'Instagram', le: /\binsta(gram)?\b/i, pagina: 'https://help.instagram.com/1443273235892548', conferido: LIDO, conta: 'https://help.instagram.com/149494825257596', contaLida: LIDO, caminho: 'perfil', guia: `${CNCA}/instagram`, participa: true },
  { id: 'whatsapp', nome: 'WhatsApp', le: /\b(whats?\s?app|whats|zap|wpp)\b/i, pagina: 'https://faq.whatsapp.com/1142481766359885', conferido: LIDO, conta: 'https://faq.whatsapp.com/1131652977717250', contaLida: '2026-12-23', caminho: 'whatsapp', guia: CNCA },
  { id: 'tiktok', nome: 'TikTok', le: /\btik\s?tok\b/i, pagina: 'https://support.tiktok.com/en/safety-hc/report-a-problem/report-another-issue', conferido: LIDO, caminho: 'perfil', guia: `${CNCA}/tiktok`, participa: true },
  { id: 'facebook', nome: 'Facebook', le: /\b(facebook|face|fb|messenger)\b/i, pagina: 'https://about.meta.com/actions/safety/topics/bullying-harassment/stop-sextortion/teens', soAmeaca: true, conferido: LIDO, conta: 'https://www.facebook.com/help/203305893040179', contaLida: LIDO, caminho: 'facebook', guia: CNCA, participa: true },
  { id: 'snapchat', nome: 'Snapchat', le: /\bsnap(chat)?\b/i, pagina: 'https://help.snapchat.com/hc/en-us/articles/7012399221652-How-do-I-report-abuse-illegal-content-or-other-violations-on-Snapchat', conferido: LIDO, caminho: 'snapchat', guia: CNCA, participa: true },
  { id: 'telegram', nome: 'Telegram', le: /\btelegram\b/i, pagina: 'https://telegram.org/faq', conferido: LIDO, email: 'abuse@telegram.org', caminho: 'telegram', guia: CNCA },
  { id: 'discord', nome: 'Discord', le: /\bdiscord\b/i, pagina: 'https://discord.com/safety/360044103651-reporting-abusive-behavior-to-discord', conferido: LIDO, caminho: 'discord', guia: CNCA },
  { id: 'x', nome: 'X', le: /\b(twitter)\b|\bno x\b|\bon x\b/i, pagina: 'https://help.x.com/en/forms/safety-and-sensitive-content', conferido: null, paginaMenor: 'https://help.x.com/en/forms/safety-and-sensitive-content/cse', menorLida: LIDO, guia: CNCA },
  { id: 'youtube', nome: 'YouTube', le: /\byou\s?tube\b/i, pagina: 'https://support.google.com/youtube/answer/2802027', conferido: LIDO, guia: CNCA, participa: true },
  { id: 'google', nome: 'Google ou Gmail', nomeEn: 'Google or Gmail', le: /\b(gmail|google)\b/i, soConta: true, conta: 'https://support.google.com/accounts/answer/6294825', contaLida: LIDO }
];
export const PARTICIPAM = { nomes: [...PLATAFORMAS.filter(p => p.participa).map(p => p.nome), 'Threads'], conferido: LIDO, fonte: 'https://takeitdown.ncmec.org/participants/' };
export const TAKE_IT_DOWN = { en: 'https://takeitdown.ncmec.org/', ...Object.fromEntries([['pt', 'pt-pt'], ['zh', 'zh-hans'], ...['es', 'fr', 'de', 'ar', 'hi', 'bn', 'ur', 'id', 'ja'].map(s => [s, s])].map(([s, pasta]) => [s, `https://takeitdown.ncmec.org/${pasta}/`])) };
export const plataforma = id => PLATAFORMAS.find(p => p.id === id) ?? null;
export const nomeDe = (p, sigla) => p && (sigla === 'pt' ? p.nome : p.nomeEn ?? p.nome);
export function paginaDe(id, uso) { const p = plataforma(id); if (!p) return null; if (uso === 'conta' && p.conta) return { link: p.conta, conferido: p.contaLida }; if (uso === 'menor' && p.paginaMenor) return { link: p.paginaMenor, conferido: p.menorLida }; return p.pagina && !(p.soAmeaca && !['menor', 'ameaca'].includes(uso)) ? { link: p.pagina, conferido: p.conferido } : null; }
