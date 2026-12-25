// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The house's languages. A language only shows in the menu when all its parts exist: see README.md in this folder.
// `conferida`: becomes true when two native speakers have read what is said to whoever was attacked. Until then, the screen warns.
const l = (sigla, lang, nome, mais) => Object.freeze({ sigla, lang, nome, pasta: sigla === 'en' ? '' : `${sigla}/`, dir: 'ltr', conferida: false, ...mais });
export const IDIOMAS = Object.freeze([
  l('pt', 'pt-BR', 'Português', { conferida: true }), l('en', 'en', 'English'), l('es', 'es', 'Español'), l('fr', 'fr', 'Français'), l('de', 'de', 'Deutsch'), l('ru', 'ru', 'Русский'),
  l('zh', 'zh-Hans', '中文', { escrita: true }), l('ja', 'ja', '日本語', { escrita: true }), l('hi', 'hi', 'हिन्दी', { escrita: true }), l('bn', 'bn', 'বাংলা', { escrita: true }), l('ur', 'ur', 'اردو', { escrita: true, dir: 'rtl' }), l('ar', 'ar', 'العربية', { escrita: true, dir: 'rtl' }), l('id', 'id', 'Bahasa Indonesia'), l('sw', 'sw', 'Kiswahili')
]);
export const PECAS = Object.freeze(['chamado/textos', 'chamado/publicos', 'chamado/frentes', 'forja/nascer', 'contrainteligencia/cerco', 'voz/abertura/textos']);
