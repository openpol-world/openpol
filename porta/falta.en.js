// The "country still missing" sentence in English; only the names that take "The" are listed here.
const COM_THE = 'AE BS CD CF CG DO GM KM MH MV NL PH SB SC', NOMES = { MM: 'Myanmar', CD: 'Democratic Republic of the Congo', CG: 'Republic of the Congo' };
export default {
  lang: 'en',
  geral: 'Your country is missing. Help us find the right numbers.',
  frase: (sigla, nome) => `${COM_THE.split(' ').includes(sigla) ? 'The ' : ''}${NOMES[sigla] ?? nome} is missing. Help us find the right numbers.`
};
