// The "country still missing" sentence in Chinese; avoid the word for "country", as the list also has regions.
export default {
  lang: 'zh-Hans',
  geral: '还缺你所在的地方。来帮忙找到正确的求助电话。',
  frase: (sigla, nome) => `还缺：${nome}。来帮忙找到正确的求助电话。`
};
