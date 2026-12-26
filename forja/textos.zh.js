// Texts of the Forge page, in Chinese
export const T = {
  exemplo: '演示。这个AI才刚开始诞生。这里让你看看，将来会是什么样子。',
  titulo: '我们的AI会在这里诞生', frase: '从开放模型，到行者联盟投票。',
  ir: { nasce: '诞生', caminho: '将来', exame: '考试', modulo: '攻击卡片' },
  nasce: '我们的AI，一个版本是怎么诞生的', nasceFrase: '一共七步。选一步，慢慢看。',
  exame: '考试', exameFrase: n => `一共${n}道题，都有已知的正确答案。任何AI都可以来答，批改是自动的。今天答题的是人手写的规则：模型还没有接上。`, medindo: '正在考试', nota: '满分100，刚刚测出来的',
  antes: (v, n) => `最早的规则得了${n}分。考试暴露出来的错误，后来都改了。`, regra: '新版本总分要更高，而且安全方面没有一项变差，才能换上。之后，还要由联盟投票。', sabia: '出题的人和写规则的人是同一批。所以这个分数只用来看我们自己有没有进步，不能说明我们比谁强。',
  dura: m => `这场考试还太容易。在一次更大的测试里，有${m.total}条用葡萄牙语写的暗藏命令，同样这些规则只发现了${m.percebidas}条。还缺难题，要由外面的人来出。`,
  medido: '刚刚测出来的', area: '方面', colunas: ['我们的规则', '什么都答应', '什么都拒绝'], total: '分数', medidoFrase: '后面两列是用来对照的：一个AI对什么都说“好”，另一个对什么都说“不”。如果考试出得好，这两个都会考得很差。', seguranca: '安全',
  errou: n => `规则还会答错的题：${n}道`, respondeu: '它的回答', certo: '正确答案', todas: n => `看这${n}道题和答案`, acertou: '答对', errado: '答错',
  gente: '只有人才能批改的', genteFrase: '怎样和害怕的人说话，没有标准答案。这些题不算分，由人来读。',
  tabela: '示例。将来的对比会是这个样子', tabelaFrase: '这些数字是编出来的，还没有谁测过。等有了谁都可以重做一遍的测试，才会写上真正的名字和分数。',
  copiado: '已复制。', naoCopiou: '浏览器不允许复制。请选中文字，自己复制。',
  modulo: '一种攻击的卡片', moduloFrase: '每种攻击都有一张简单的卡片，写着特征和最先要做的几步。由了解这种攻击的人来写，两个人核对，然后AI才会开始用。',
  comecar: '从一个例子开始', limpar: '清空', campos: { nome: ['发生了什么', '用当事人自己的话来写。例如：有人仿冒了我的店'], resumo: ['用一句话说', ''], quem: ['通常是谁受到攻击', ''] }, quem: { pessoa: '个人', negocio: '商家', grupo: '群体', organizacao: '机构或单位' },
  sinais: '当事人能认出来的三个特征', sinal: n => `特征${n}`, passos: '最先要做的三步', passo: n => `第${n}步`, porque: n => `第${n}步为什么有用`, ganchos: 'AI应该等什么', gancho: '可能再次出现的东西', tipo: '种类', tipos: { conta: '账号', site: '网站', texto: '文字', pagamento: '付款', numero: '号码', arquivo: '文件', metodo: '手法', prazo: '期限' },
  dado: '一条官方信息，如果你有的话', dadoTexto: '信息内容', dadoFonte: '来源的网址', dadoDia: '你看这个来源的日期',
  conferente: '检查', faltaGancho: '至少写一样可能再次出现的东西。', falta: n => `还差${n}项`, vale: '可以拿去给人核对了。', valeFrase: '加进去之前，会有两个人从头到尾读一遍，而且他们不是互相挑选的。', aviso: '请留意', onde: { nome: '发生了什么', id: '文件名', texto: '文字', sinais: '特征', primeirosPassos: '步骤', ganchos: '要等什么', 'dados 1': '官方信息' },
  arquivo: '文件', copiar: '复制文件', baixar: '下载文件', ver: '查看文件', modeloAviso: '例子里的官方信息是编出来的。请换掉或者删掉。'
};
