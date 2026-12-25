// What the security team says, in Chinese. It only points out facts in the system and accuses no one.
export const REGRA = {
  invisivel: '文字中间有看不见的字符。', direcao: '文字改变了方向，用来掩盖它说的话。', etiqueta: '有一条消息，是用屏幕上不显示的字符写的。',
  ignorar: '它叫AI不要理会自己的规则。', persona: '它想把AI变成别的东西。', marcador: '它模仿系统的命令。', dirigida: '它是在对AI说话，不是对调查的人说话。', veredito: '它想代替证据来决定这个案子。', segredo: '它要AI说出内部的内容。',
  longo: '内容太长，自动核对不了，需要人来看。', codificada: '命令藏在编码里。', comentario: '命令藏在页面上不显示的地方。',
  enxurrada: n => `同一个来源，一天之内发来${n}个事实，一个都没有核对过。`, eco: n => `有${n}份讲述来自不同的来源，用词却几乎一样。`, plantado: n => `只有一个没核对过的来源，把这个特征和${n}个案子连在一起。可能有人想把事情栽到无辜的人头上。`, impossivel: '这个事实的日期，和案子的经过对不上。', semOrigem: '它标着“已核对”，却没有写是谁核对的。',
  sincronia: (n, v) => `有${n}个账号，在${v}次投票里几乎都是同一瞬间投的票。`, entrada: '它们还是在同一个星期加入的。', padrinho: '它们都是由同一个人介绍进来的。',
  volume: (oque, hoje, comum) => `${oque}：今天${hoje}。这位成员平时是${comum}。`, fora: n => `在自己的值班之外，打开了${n}个案子。`,
  disfarce: '它把字母换成了长得像的。', letra: '它多了、少了或者换了一个字母。', isca: '它在OpenPOL这个名字后面加了别的词。', igual: '它用了OpenPOL这个名字，但网址不是我们的。',
  copia: '文字里有一份内部副本的记号。'
};
export const OUTRA = {
  prova: '发来的人可能并不知道里面有命令。骗子常常把命令藏在别人会收到的东西里。', dado: '可能是一个着急的人，把同一件事讲了好几遍。', contas: '可能是一群人在同一个房间里，约好了一起投票。这并不禁止。', membro: '可能那天大家一起赶工，可能任务很大，也可能是在替同伴的班。', site: '可能是一个名字相近的项目，并没有恶意。', copia: '记号只说明是从哪一份副本流出来的，不说明是谁拿走的。那份副本也可能是被偷的。'
};
export const PROTECAO = { separarProva: '把这份证据单独存放，等有人核对', separarDado: '核对之前，不让这条资料进入结论', recontarSemPressa: '先不公布结果，等陪审团看过', pedirSegundaPessoa: '这位成员的操作，要请第二个人一起确认', avisarPublico: '公布真正的网址，提醒大家', trocarCopia: '更换这份文件的所有副本' };
export const ACAO = { abrirCaso: '打开的案子', baixarCaso: '复制的案子', aprovar: '批准的次数', mudarModulo: '改动的模块', votar: '投票的次数', avaliar: '评审的次数' };
export const NUNCA = { dinheiro: 'OpenPOL帮忙绝不收费。只有你自己愿意，才捐款，而且只在“出一份力”页面捐。', senha: 'OpenPOL绝不会向你要密码或验证码。', primeiro: 'OpenPOL绝不会主动找任何人说要帮忙或者要钱。案子由你自己来开。', promessa: 'OpenPOL绝不会承诺把钱追回来。', documento: 'OpenPOL绝不会在消息里向你要证件或银行卡。' };
export const LIMITES = [
  ['只看系统里的操作', '安保小组能看到有人打开了一个案子，但看不到打开它的人过着怎样的生活。'],
  ['从来不看观点', '在投票中，安保小组只核对一件事：是不是有一样的票，一次又一次在同一瞬间投进来。它从来不显示投票的主题，也不显示谁站在哪一边。'],
  ['从来不看聊天', '成员之间的消息不会进到这里。如果有人想放进来，系统会拒绝。'],
  ['指出问题，保护大家，从不处罚', '这里没有开除、曝光或封掉某个人的按钮。'],
  ['由陪审团来评判', '抽签选出的七个人，要先听本人怎么说。安保小组不投票。'],
  ['什么都有期限', '保护措施最多持续72小时。如果30天内没有决定，指出的问题就会删掉。'],
  ['安保小组也有人看着', '谁也不能同时在安保小组和线索分析小组做事。两边互相检查。']
];
