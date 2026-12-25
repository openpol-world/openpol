// The "country still missing" sentence in Hindi; only odd browser country names are listed here.
const NOMES = { US: 'अमेरिका', MM: 'म्यांमार', CD: 'कांगो लोकतांत्रिक गणराज्य', CG: 'कांगो गणराज्य', HK: 'हाँग काँग', MO: 'मकाऊ' };
export default {
  lang: 'hi',
  geral: 'आपके देश के सही नंबर अभी हमारे पास नहीं हैं। इन्हें ढूँढने में मदद कीजिए।',
  frase: (sigla, nome) => `${NOMES[sigla] ?? nome} के सही नंबर अभी हमारे पास नहीं हैं। इन्हें ढूँढने में मदद कीजिए।`
};
