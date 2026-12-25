// The "country still missing" sentence in French; the country name comes from the browser.
const NOMES = { MM: 'Myanmar' };
export default {
  lang: 'fr',
  geral: 'Votre pays manque encore. Aidez-nous à trouver les bons numéros.',
  frase: (sigla, nome) => `Numéros manquants : ${NOMES[sigla] ?? nome}. Aidez-nous à trouver les bons.`
};
