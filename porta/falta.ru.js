// The "country still missing" sentence in Russian; the name comes before the colon, so no case or gender.
const NOMES = { MM: 'Мьянма', CD: 'Демократическая Республика Конго', CG: 'Республика Конго', MH: 'Маршалловы Острова', SB: 'Соломоновы Острова', SC: 'Сейшельские Острова' };
export default {
  lang: 'ru',
  geral: 'Мы пока не знаем, куда звонить в вашей стране. Помогите найти правильные номера.',
  frase: (sigla, nome) => `${NOMES[sigla] ?? nome}: мы пока не знаем, куда звонить в этой стране. Помогите найти правильные номера.`
};
