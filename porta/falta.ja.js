// The "country still missing" sentence in Japanese; the country name comes from the browser.
const NOMES = { MM: 'ミャンマー', CD: 'コンゴ民主共和国', CG: 'コンゴ共和国' };
export default {
  lang: 'ja',
  geral: 'あなたの国の連絡先が、まだありません。正しい番号をさがすのを、手伝ってください。',
  frase: (sigla, nome) => `${NOMES[sigla] ?? nome}の連絡先が、まだありません。正しい番号をさがすのを、手伝ってください。`
};
