// The "country still missing" sentence in German; the name comes after the colon, so it needs no article.
const NOMES = { CD: 'Demokratische Republik Kongo', CG: 'Republik Kongo' };
export default {
  lang: 'de',
  geral: 'Dein Land fehlt noch. Hilf mit, die richtigen Nummern zu finden.',
  frase: (sigla, nome) => `Es fehlt noch: ${NOMES[sigla] ?? nome}. Hilf mit, die richtigen Nummern zu finden.`
};
