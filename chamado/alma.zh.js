// The page "The soul of NeoCOP": the sentences around it. He reads the Portuguese in atendente/neocop.js; the translation of it is in alma-texto.zh.js.
export default {
  lang: 'zh-Hans', titulo: 'NeoCOP的灵魂', descricao: 'NeoCOP在每次对话前读的那段文字，一行都没有隐藏。',
  h: 'NeoCOP的灵魂', p: '每次对话之前，他读的就是这些。一行都没有隐藏，将来大家可以投票修改这些内容。', original: '他读的是葡萄牙语原文，和这里一字不差。', traducao: '他读的是葡萄牙语原文。这里是译文。', verOriginal: '看葡萄牙语原文', ver: '读NeoCOP的灵魂', nova: '在新标签页打开',
  regras: { h: '规则也是公开的', p: '灵魂里写着他是谁。规则里写着他能做什么、绝不做什么。你可以在代码里核对：', elos: [['atendente/neocop.js', '灵魂和规则'], ['atendente/saber.js', '他对网站的了解'], ['atendente/atender.js', '把这一切交给AI的程序'], ['atendente/pecas.js', '程序从他的回答里删掉的内容']], antes: '代码会和项目一起公开。' },
  botoes: [['ia/', '我们的AI', 'cheio'], ['perguntas/', '问答']]
};
