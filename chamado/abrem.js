// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
/** How many Cases of Today there are. A new case in casos/casos.json raises this number, and the test over there demands it */
export const CASOS = 13;
/** The pages that carry the panel: they can open sheets over themselves, and NeoCOP reads them. */
export const ABREM = ['para', 'plano', 'doar', 'casa', 'anonimos', 'perguntas', 'oficial', 'cargos', 'privacidade', 'manifesto', 'videos', 'ia', 'alma', 'imprensa', 'imprensa/entrevista', 'casos', 'entregue', 'amanha', 'agentes', ...Array.from({ length: CASOS }, (_, i) => `casos/${String(i + 1).padStart(3, '0')}`)];
/** These also open as a sheet in the stack, without knowing anything: the page beneath dresses them (painel.js). */
export const TAMBEM = ['contatos', 'carceragem', 'carceragem/laboratorio', 'carceragem/cela-01', 'ponte', 'central', 'academia', 'conselho', 'escuta', 'engane', 'teia', 'contrainteligencia', 'forja', 'design/guia.html', 'press'];
/** Pages that are only born in the languages that already have their text. In the others there is no half page: NeoCOP goes to the English one, and the language menu to the home page. Today every language has them all, and the list is empty. A new page born only in some: [/^page(\/|$)/, ['pt', 'en']], and the test checks it. */
const SO_EM = [];
export const existeEm = (pagina, lingua) => SO_EM.every(([quais, linguas]) => !quais.test(pagina) || linguas.includes(lingua));
/** The only ones that take the whole screen. The Station (with SOS) and the conversation room have Leave quickly, which must wipe the entire page. The film is the film. And Home is the floor: everything opens over it. */
export const INTEIRAS = ['porta', 'conversar', 'voz/abertura', ''];
/** The name of the page that lives at this address, as in the lists above. null: it is not a page of ours, or it is in another language. `lingua` and `site`: the paths of the language's folder and of the site. */
export function paginaDe(caminho, lingua, site = lingua) {
  const nua = caminho.replace(/index\.html$/, ''), nome = casa => (nua.startsWith(casa) ? nua.slice(casa.length).replace(/\/$/, '') : null), todas = [...ABREM, ...TAMBEM, ...INTEIRAS];
  const aqui = nome(lingua); if (todas.includes(aqui) && !aqui.includes('.')) return aqui; const la = nome(site); return la?.includes('.') && todas.includes(la) ? la : null;
}
export const vaiNaPilha = pagina => ABREM.includes(pagina) || TAMBEM.includes(pagina);
/** The sum of the fitting, in spines. With n sheets and room for `vagas` spines: how many each sheet leaves free before it, and how many of its own stay in view when it waits on the other side.
 *  Past the limit, the oldest ones tuck in behind each other: the one right underneath always has its spine in view. */
export const encaixe = (n, vagas) => Array.from({ length: n }, (_, i) => ({ antes: Math.max(0, i - Math.max(0, n - 1 - vagas)), depois: Math.min(n - 1 - i, vagas - 1) + 1 }));
/** How far the track scrolls for sheet i to be open. The widths are added up: asking a parked sheet for its position gives where it is, not where it lives. */
export const paraAbrir = (i, conta, largo, lombada) => conta.slice(0, i).reduce((s, c) => s + largo - c.antes * lombada, 0) - conta[i].antes * lombada;
/** The words of the panel and the Home button of the separate pages. A language without these words has no panel yet: the link opens the page, as always. */
export const DIZ = {
  pt: { expandir: 'Expandir', recolher: 'Recolher', voltar: 'Voltar', inicio: 'Início', pagina: 'Abrir a página' },
  en: { expandir: 'Expand', recolher: 'Collapse', voltar: 'Back', inicio: 'Home', pagina: 'Open the page' },
  es: { expandir: 'Ampliar', recolher: 'Reducir', voltar: 'Volver', inicio: 'Inicio', pagina: 'Abrir la página' },
  fr: { expandir: 'Agrandir', recolher: 'Réduire', voltar: 'Retour', inicio: 'Accueil', pagina: 'Ouvrir la page' },
  de: { expandir: 'Vergrößern', recolher: 'Verkleinern', voltar: 'Zurück', inicio: 'Start', pagina: 'Seite öffnen' },
  ru: { expandir: 'Развернуть', recolher: 'Свернуть', voltar: 'Назад', inicio: 'Главная', pagina: 'Открыть страницу' },
  zh: { expandir: '展开', recolher: '收起', voltar: '返回', inicio: '首页', pagina: '打开网页' },
  ja: { expandir: '広げる', recolher: '縮める', voltar: '戻る', inicio: 'ホーム', pagina: 'ページを開く' },
  hi: { expandir: 'बड़ा करें', recolher: 'छोटा करें', voltar: 'वापस', inicio: 'होम', pagina: 'पेज खोलें' },
  bn: { expandir: 'বড় করুন', recolher: 'ছোট করুন', voltar: 'ফিরে যান', inicio: 'হোম', pagina: 'পাতাটা খুলুন' },
  ur: { expandir: 'بڑا کریں', recolher: 'چھوٹا کریں', voltar: 'واپس', inicio: 'ہوم', pagina: 'صفحہ کھولیں' },
  ar: { expandir: 'توسيع', recolher: 'تصغير', voltar: 'رجوع', inicio: 'الرئيسية', pagina: 'فتح الصفحة' },
  id: { expandir: 'Perbesar', recolher: 'Perkecil', voltar: 'Kembali', inicio: 'Beranda', pagina: 'Buka halaman' },
  sw: { expandir: 'Panua', recolher: 'Punguza', voltar: 'Rudi', inicio: 'Mwanzo', pagina: 'Fungua ukurasa' }
};
