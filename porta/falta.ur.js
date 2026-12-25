// The "country still missing" sentence in Urdu; the country name is at the end so it fits any country.
const NOMES = { MM: 'میانمار', CD: 'جمہوری جمہوریہ کانگو', CG: 'جمہوریہ کانگو' };
export default {
  lang: 'ur',
  geral: 'آپ کے ملک کے نمبر ابھی ہمارے پاس نہیں ہیں۔ صحیح نمبر ڈھونڈنے میں مدد کریں۔',
  frase: (sigla, nome) => `اس ملک کے نمبر ابھی ہمارے پاس نہیں ہیں: ${NOMES[sigla] ?? nome}۔ صحیح نمبر ڈھونڈنے میں مدد کریں۔`
};
