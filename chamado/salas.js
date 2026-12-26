// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Where "Visit the room" leads for each front. The Voice room is the videos page, which only exists with videos/onde.js on: without it, the button leads to the presentations.
// Voice has no pasta field on purpose: whoever needs its room asks here. No room leads to the opening film: the person would feel they went back to the start.
const SEM_VIDEOS = {
  pt: 'As apresentações para cada público.',
  en: 'The presentations for each audience.',
  es: 'Las presentaciones para cada público.',
  fr: 'Les présentations pour chaque public.',
  de: 'Die Vorstellungen, für jeden etwas.',
  ru: 'Рассказы для каждого, кто приходит.',
  zh: '给不同的人看的介绍。',
  ja: '人ごとの紹介。',
  hi: 'हर तरह के लोगों के लिए प्रस्तुतियाँ।',
  bn: 'নানা ধরনের মানুষের জন্য উপস্থাপনা।',
  ur: 'ہر طرح کے لوگوں کے لیے تعارف۔',
  ar: 'العروض لكل جمهور.',
  id: 'Presentasi untuk tiap jenis orang.',
  sw: 'Maelezo mafupi kwa kila kundi la watu.'
};
/** The room of the Press is the press page. While it does not exist, the button leads to the presentation for journalists. */
export const salaDe = (f, temVideos, temImprensa) => f.id === 'imprensa' ? (temImprensa ? 'imprensa' : 'para/#jornalista') : f.id !== 'voz' ? f.pasta : temVideos ? 'videos' : 'para/#voz';
/** What can already be seen in the room. Without the videos, the Voice sentence speaks only of what is left */
export const rodaDe = (f, temVideos, lingua) => f.id === 'voz' && !temVideos ? SEM_VIDEOS[lingua] : f.roda;
/** The address, from the root of the language. The Design guide lives at the root of the site */
export const vaiPara = pasta => pasta + (/\.html|\/#/.test(pasta) ? '' : '/');
