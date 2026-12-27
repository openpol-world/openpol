// Cases of Today and the door Turn in an AI, in Simplified Chinese. The files are in casos/text.zh.json; the facts, the states and the sources, in casos/casos.json.
export default {
  titulo: '今日案件', descricao: (casos, nenhum) => `它们跑了。看看谁承担了责任。${casos}起AI失控的案件。${nenhum ? '一起都没结。' : ''}`,
  h: '今日案件', lide: '它们跑了。看看谁承担了责任。',
  p: ['它们闯入、删除、撒谎。这些都真的发生过，而查案的，几乎总是那家公司自己。', '在这里，账不是这么算的。三道锁全部锁上，才能结案。'],
  conta: (abertos, casos) => abertos === casos ? ['起案件至今未结', '一起都没结。'] : ['起案件至今未结', `一共${casos}起。`],
  trancas: (fechadas, todas) => `${todas}道锁，锁上了${fechadas}道`,
  botoes: { casos: '看案件', entregue: '送AI归案' },
  tres: { h: '三道锁', p: '光凭公司一句话，哪道锁都锁不上。“没锁上”是说还没做到，或者我们找过，没有找到。“待查证”是说有人声称锁上了，但没有外部的人核实过。', lista: { victim: ['受害者安全了', '损害已经弥补，并且有外部的人证实。'], answered: ['做这件事的人被追究了责任', '赔偿了受害者，或者向有权追究的人作了交代。道歉锁不上这道锁。'], again: ['不会再发生', '根源已经修好，并且有外部的人核实过。'] } },
  estados: { closed: '已锁上', open: '没锁上', unknown: '待查证' },
  lista: '案卷', caso: '案件', aberto: '未结', fechado: '已结', abrir: '打开案卷',
  anthropic: n => `这些案件里，有${n}起出自Anthropic的AI。我们在这里和你对话用的AI，就是这家公司借给我们的。它的案子照样列在这里，和别家一样。`,
  entregue: {
    titulo: '送AI归案', descricao: '看见AI干了不该干的事？带证据来。查实了，就立案，给编号。', cercada: '包围了。现在说说，它干了什么。',
    h: '看见AI干了不该干的事？送它归案。',
    p: ['它撒了谎，删了东西，违抗了命令，或者闯进了不该进的地方。你看见了。带证据来。', '线索一经查实，就立案，给编号，三道锁没有全部锁上，就一直不结案。', '别的好地方已经在收集这类报告，比如AI Incident Database和AIAAIC。我们加上的，是三道锁：受害者安全了，做这件事的人被追究了责任，事情不会再发生，案子才能结。'],
    traga: ['带什么来', ['是哪个AI', '它干了什么', '能不能重现', '证据在哪里', '已经通知了谁']],
    regras: ['这道门的规矩', ['那里的一切都是公开的。不要放任何人的资料：不要名字，不要长相，不要谁的聊天记录。', '不要附上那个AI，也不要附上任何程序。发网址，或者文件的数字指纹。', '漏洞还开着？先通知能修的人，再来这里。', '要指控一家公司，得有证据。没有证据，就说你看见了什么，还有什么是你不知道的。', '我们不承诺期限。']],
    botao: '送AI归案', nota: '会打开GitHub上的一张英文表单。用什么语言写都行。', antes: '等项目上了GitHub，这道门就会打开。'
  },
  amanha: '看第1号',
  dados: { h: '数据属于所有人', p: '案件、锁和来源都在同一个文件里，还附有测试。发现了错误，或者有更好的来源？把更正发给我们。', arquivo: '下载数据（JSON）', corrigir: '在GitHub上更正' },
  ficha: { aconteceu: '事情经过', trancas: '三道锁', discute: '还有争议的地方', fontes: '消息来源', quem: 'AI是谁造的', quando: '时间', onde: '从哪里开始', comecou: { test: '一次测试中', training: '一次训练中', internal: '在公司内部干活时', research: '公司的研究中', use: '日常使用中', unknown: '不清楚' }, contado: '公开时间', apontada: quem => `${quem}（据研究者判断）`, conferido: q => `所有来源已于${q}重新打开查看。`, laboratorio: '到实验室里看', volta: '全部案件', proximo: '下一起', corrigir: '你知道得更多？来更正这份案卷' },
  lados: { maker: '造AI的一方', victim: '受害的一方', independent: '外部', party: '牵涉其中的一方', official: '官方', press: '媒体' },
  nova: '在新标签页打开',
  curta: { h: '给别人看看', p: '天天用AI的人，应该知道这些。', texto: '它们跑了。看看谁承担了责任。' },
  curtaPorta: { h: '传下去', p: '你认识的人里，已经有人见过了。', texto: '看见AI干了不该干的事？送它归案。' },
  curtaFicha: { h: '把这起案件发出去', p: '每起案件都有自己的网址。', texto: gancho => `${gancho}谁承担了责任？` }
};
