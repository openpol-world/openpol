// The "country still missing" sentence in Indonesian; the country name comes from the browser.
const NOMES = { CD: 'Republik Demokratik Kongo', CG: 'Republik Kongo' };
export default {
  lang: 'id',
  geral: 'Kami belum punya kontak untuk negaramu. Bantu temukan nomor yang benar.',
  frase: (sigla, nome) => `Kami belum punya kontak untuk ${NOMES[sigla] ?? nome}. Bantu temukan nomor yang benar.`
};
