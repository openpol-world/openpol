// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Only in doubt: when the device's clock and language do not point to a single country, our server says which country the request came from.
// Only the short code comes back, like BR. The server keeps nothing, and the person can change the country right then. The founder's decision, December 24, 2026.
// onde.js still has no network: this file is the one that asks, and no other.
import { ENDERECO, ENDERECO_NEOCOP } from '../atendente/endereco.js'; import { SIGLA } from '../idiomas/tr.js';
import { MUNDO, pais } from './indice.js'; import { duvida, mudar, onde } from './onde.js';
const VEIO = 'openpol-pais-da-rede'; let veio = null;
/** Returns true when it found the country and it already counts in this tab. With no doubt, no address or any stumble, nothing changes and the screen keeps asking */
export async function pelaRede({ endereco = ENDERECO || ENDERECO_NEOCOP, buscar = (...a) => fetch(...a), prazo = 3000 } = {}) {
  if (!endereco || !duvida()) return false;
  try {
    const r = await buscar(`${endereco}/pais`, { signal: AbortSignal.timeout(prazo), credentials: 'omit', cache: 'no-store' }), id = r.ok ? String((await r.json()).pais ?? '').toLowerCase() : '';
    if (!id || id === MUNDO.id || !pais(id) || !duvida()) return false; // a country we do not have, or the person chose first
    mudar(id); veio = id; try { sessionStorage.setItem(VEIO, id); } catch { /* it only counts on this screen */ } return true;
  } catch { return false; }
}
/** Did the current country come from the network? If the person changed it, no: the choice is theirs */
export const daRede = () => { let g = veio; try { g ??= sessionStorage.getItem(VEIO); } catch { /* the browser does not allow reading */ } return !!g && g === onde(); };
/** In place of the sentence about the clock */
export const FRASES = {
  pt: 'O país veio da sua conexão, e não guardamos isso. Se estiver errado, troque aqui.',
  en: 'The country comes from your connection, and we do not keep it. If it is wrong, change it here.',
  es: 'El país sale de tu conexión, y no lo guardamos. Si no es ese, cámbialo aquí.',
  fr: 'Le pays est déduit de votre connexion, et nous ne le gardons pas. S’il est faux, changez-le ici.',
  de: 'Das Land kommt aus deiner Verbindung, und wir speichern es nicht. Wenn es nicht stimmt, ändere es hier.',
  ru: 'Страна определена по вашему подключению, и мы её не храним. Если она неверна, измените её здесь.',
  zh: '国家或地区是根据你的网络连接推测的，我们不会保存。如果不对，请在这里更改。',
  ja: '国は、接続している回線から判断しました。保存はしません。違う場合は、ここで変更できます。',
  hi: 'देश का अंदाज़ा आपके इंटरनेट कनेक्शन से लगाया गया है, और हम इसे सहेजते नहीं। गलत हो, तो यहाँ बदलें।',
  bn: 'আপনার ইন্টারনেট সংযোগ দেখে দেশটা অনুমান করা হয়েছে, আর আমরা এটা রাখি না। ভুল হলে এখানে বদলান।',
  ur: 'ملک کا اندازہ آپ کے انٹرنیٹ کنکشن سے لگایا گیا ہے، اور ہم اسے محفوظ نہیں کرتے۔ غلط ہو تو یہاں بدلیں۔',
  ar: 'تم تحديد البلد من اتصالك بالإنترنت، ولا نحفظه. إن كان خطأ فغيّره هنا.',
  id: 'Negaranya diambil dari koneksi internetmu, dan tidak kami simpan. Kalau salah, ganti di sini.',
  sw: 'Nchi imetambuliwa kwa muunganisho wako wa intaneti, na hatuihifadhi. Kama si sahihi, ibadilishe hapa.'
};
export const FRASE = FRASES[SIGLA] ?? FRASES.pt;
