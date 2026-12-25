// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Country template: copy to modulos/paises/, change everything and add it in modulos/indice.js. This country is made up.
const LIDO = null;                     // the day you read the pages: '2026-12-23'. Not read? Leave null, and the screen says "A conferir"
export default {
  tipo: 'pais',
  id: 'zz',
  nome: 'País de exemplo',
  idiomas: ['pt'],
  fusos: ['Etc/Unknown'],
  portas: [
    {
      id: 'policia',
      nome: 'Emergência de exemplo',
      numero: '000',
      prazo: 'Atende 24 horas, de graça', // only what is written in the source. Not there? Remove the line
      como: 'O que dizer e o que levar.',
      en: { nome: 'Example emergency', prazo: 'Open 24 hours, free', como: 'What to say and what to bring.' },
      fonte: 'https://exemplo.invalid/emergencia',
      conferido: LIDO
    }
  ]
};
