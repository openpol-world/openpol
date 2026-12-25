// The "country still missing" sentence in Arabic; only names that need a clearer spelling are listed here.
const NOMES = { MM: 'ميانمار', CD: 'جمهورية الكونغو الديمقراطية', CG: 'جمهورية الكونغو' };
export default {
  lang: 'ar',
  geral: 'بلدك ما زال ينقصنا. يمكنك المساعدة في إيجاد الأرقام الصحيحة.',
  frase: (sigla, nome) => `بلد ما زال ينقصنا: ${NOMES[sigla] ?? nome}. يمكنك المساعدة في إيجاد الأرقام الصحيحة.`
};
