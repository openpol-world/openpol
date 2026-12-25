// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Counts visits without knowing who it is. Only on the call pages, and only with the address filled in at contagem/endereco.js.
// Sent at most once per opened page: page, language, device type, kind of referring site and button tapped. Nothing the person writes.
import { ENDERECO } from '../contagem/endereco.js';
import { PUBLICACAO } from './publicacao.js';
// The referring address never leaves the device: it becomes one of these names. Anything not in the list is "outro".
const VEIO = [['github', /(^|\.)github\.(com|io)$/], ['ia', /(^|\.)(chatgpt\.com|openai\.com|claude\.ai|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/], ['google', /(^|\.)google\.[a-z.]+$|^com\.google\./], ['bing', /(^|\.)bing\.com$/], ['duckduckgo', /(^|\.)duckduckgo\.com$/], ['yahoo', /(^|\.)yahoo\.[a-z.]+$/], ['yandex', /(^|\.)(yandex\.[a-z.]+|ya\.ru)$/], ['baidu', /(^|\.)baidu\.com$/], ['x', /(^|\.)(x\.com|twitter\.com|t\.co)$/], ['reddit', /(^|\.)(reddit\.com|redd\.it)$/], ['facebook', /(^|\.)(facebook\.com|fb\.com|messenger\.com)$/], ['instagram', /(^|\.)instagram\.com$/], ['whatsapp', /(^|\.)(whatsapp\.com|wa\.me)$/], ['telegram', /(^|\.)(telegram\.org|t\.me)$/], ['youtube', /(^|\.)(youtube\.com|youtu\.be)$/], ['tiktok', /(^|\.)tiktok\.com$/], ['linkedin', /(^|\.)(linkedin\.com|lnkd\.in)$/], ['hackernews', /^news\.ycombinator\.com$/], ['discord', /(^|\.)discord(app)?\.com$/], ['mastodon', /(^|\.)(mastodon|mstdn)\.[a-z]+$/], ['bluesky', /(^|\.)bsky\.app$/]];
export function deOnde(veio, casa) { if (!veio) return 'direto'; try { const u = new URL(veio); return u.origin === casa ? 'nosso' : VEIO.find(([, r]) => r.test(u.hostname))?.[0] ?? 'outro'; } catch { return 'outro'; } }
export const aparelho = (dedo, menor) => !dedo ? 'computador' : menor < 600 ? 'celular' : 'tablet';
/** If the browser asks not to be tracked, nothing is counted, not even the visit. */
export const pedeParaNao = (nav, jan) => nav.globalPrivacyControl === true || [nav.doNotTrack, jan.doNotTrack].some(x => x === '1' || x === 'yes');
export function gestoDe(alvo, projeto = PUBLICACAO.casa) {
  const marcado = alvo.closest('[data-gesto]'); if (marcado) return marcado.dataset.gesto; const a = alvo.closest('a[href]'); if (!a) return null; if (a.closest('#linguas')) return 'trocar-lingua';
  // The SOS link must never be counted: someone seeking help does not notify anyone
  return projeto && a.href.replace(/\/+$/, '') === projeto.replace(/\/+$/, '') ? 'estrela' : null;
}

export function ligar(endereco, jan) {
  const { document: doc, navigator: nav, location: lugar } = jan, { conta: pagina } = doc.documentElement.dataset; let veio = doc.referrer;
  // escolher.js leaves the referrer here before sending the person to their language. It is read and erased, even if nothing is counted.
  try { const antes = jan.sessionStorage.getItem('openpol-de'); if (antes !== null) { jan.sessionStorage.removeItem('openpol-de'); veio = antes; } } catch { }
  if (!endereco || !pagina || pedeParaNao(nav, jan)) return false;
  const comum = { pagina, lingua: doc.documentElement.lang.slice(0, 2), aparelho: aparelho(jan.matchMedia('(pointer: coarse)').matches, Math.min(jan.screen.width, jan.screen.height)), origem: deOnde(veio, lugar.origin) }, ja = new Set();
  const conta = gesto => { if (ja.has(gesto)) return; ja.add(gesto); try { nav.sendBeacon(`${endereco}/contar`, JSON.stringify({ ...comum, gesto })); } catch { } };
  doc.addEventListener('click', e => { const g = e.target?.closest && gestoDe(e.target); if (g) conta(g); }, { capture: true });
  doc.addEventListener('openpol-gesto', e => conta(String(e.detail)));
  const viu = () => { if (doc.visibilityState === 'visible' && !doc.prerendering) conta('visita'); };
  doc.addEventListener('visibilitychange', viu); if (doc.prerendering) doc.addEventListener('prerenderingchange', viu, { once: true }); viu(); return true;
}
if (globalThis.document?.documentElement?.dataset?.conta) try { ligar(ENDERECO, window); } catch { }
