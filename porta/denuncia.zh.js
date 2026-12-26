// The Report tab, in Chinese. The Portuguese file is the reference. Everything is made up. Only the words live here; the rest is in denuncia.js.
// “举报犯罪”, which the official channels use, is the word of someone who warns and protects. Never “告密”, “揭发” or “打小报告”: those are the words of an informer. Never “消失” or “失踪” about the person: it may sound like a threat.
// No line says that we received, filed or sent anything, accuses a person or promises anonymity.
export default {
  sigla: 'zh', aba: '举报犯罪', sos: '我看到有人犯罪，想举报',
  abre: { titulo: '你看到了什么？', frase: '没有人知道是谁说的。说出来的事会留下。', exemplos: '点一个例子看看' },
  aviso: '这是模拟。在这里不会真的举报。', hoje: '我今天就想举报', nota: '你在这里写的内容不会离开你的设备。',
  etapas: ['讲述', '看不到脸', '照片去掉痕迹', '事实和看法', '图案显现出来', '封存', '交到能处理的人手里'],
  antes: { perigo: '如果现在有人有危险，请马上打电话。模拟可以等。', agora: '是真的，正在发生', ver: '看模拟' },
  ia: {
    intro: '我用一段虚构的讲述给你看。这是模拟，你写的任何内容都不会离开你的设备。',
    some: '现在请看中间。你的脸看不到了，你和大家混在一起。没有人知道哪一个是你。',
    voz: n => `一份讲述是一个声音。这${n}份合在一起，是一幅图案。`,
    meio: '这句话只留在你的设备上。模拟继续。',
    entregar: '讲述准备好了，里面没有任何能找到你的东西。在这次模拟里，可以交出去吗？', pode: '可以，交出去', ler: '先看看内容', nao: '现在不要', semSim: '没有你的同意，什么都不会送到任何地方。',
    todos: '没有人知道哪一个是你。所以，守望会照看所有人。'
  },
  tirou: { titulo: '讲述', texto: (l, fato) => `去掉了${l}。留下的事实是：${fato}` },
  sai: { nome: '名字', trabalho: '工作', lugar: '地点', jeito: '说话的方式' }, tiras: { nome: '名字', trabalho: '工作', lugar: '地点', jeito: '说话的方式' },
  foto: { titulo: '物证鉴定科', texto: '去掉了照片里的地点、时间和设备信息。画面看起来还是一样。', etiquetas: ['地点', '时间', '设备'] },
  separa: { fato: '对得上', nao: '还没证实', opiniao: '只是看法', regra: '举报不是证据。没有人会因为别人说了一句话就有罪。' },
  relatos: n => '份讲述',
  lacre: { titulo: '封存的讲述', texto: c => `这是给你的示例代码：${c}。它能打开答复，但不会说出你是谁。`, guarde: '只有代码，没有名字。' },
  volta: { titulo: '你带着代码回来', olho: '答复' },
  fim: { titulo: '以后就会是这样。', verdade: '这是一次模拟。没有进行任何举报，你写的任何内容也没有离开你的设备。', outro: '看另一个例子', ajudar: '一起来建' },
  canais: {
    titulo: '今天就要举报', frase: '受理举报的是这些官方渠道。每个渠道规则不同。请先看清楚它会不会要你的名字。', ver: '看模拟', agora: '正在发生',
    lugar: '你所在的州或地区', escolha: '选择后显示渠道', outros: '工作和动物', golpe: '网络诈骗', violencia: '暴力或歧视'
  },
  mais: {
    trabalho: { quando: '公司不遵守劳动规定', nome: '劳动举报，巴西劳动监察部门', como: '需要用你本人名字注册的gov.br账号。页面说，检查期间你的资料会保密。这不是匿名的，也不能在那里查询进展。' },
    'trabalho-escravo': { quando: '有人被困在工作的地方，或者被当成奴隶', nome: 'Ipê系统，巴西劳动监察部门', como: '政府页面说，你不需要说你是谁。' },
    animais: { quando: '动物受到虐待', nome: '警察局', contato: '离你最近的警察局', como: '如果正在发生，请打190。请问一下能不能不说名字：每个州的规则不同。' }
  },
  chega: {
    policia: ['警方', n => `警方看到事实，也看到${n}份讲述合成的图案。里面没有你的名字，因为没有人知道。`],
    rio: ['环保警察', n => `警方看到事实，也看到${n}份讲述合成的图案。里面没有你的名字，因为没有人知道。`],
    trabalho: ['劳动监察', n => `监察人员看到事实，也看到${n}份讲述合成的图案。里面没有你的名字，因为没有人知道。`],
    animal: ['动物保护', n => `动物保护人员看到事实，也看到${n}份讲述合成的图案。里面没有你的名字，因为没有人知道。`]
  },
  toques: { golpe: '我知道一个骗局', crime: '我看到了犯罪', ameaca: '有人受到威胁', trabalho: '我工作的地方有问题', animal: '有动物被虐待' },
  le: [['animal', /动物|狗|猫|宠物|鸟|鳥|(?<![黄黃吹])牛(?!奶)|羊|動物|貓|寵物/], ['ameaca', /威胁|恐吓|勒索|敲诈|威脅|恐嚇|敲詐/], ['golpe', /骗|诈|假冒|假的|假票|银行卡|銀行卡|传销|傳銷|黄牛|黃牛|騙|詐/], ['trabalho', /工作|公司|老板|工厂|仓库|工资|上班|车间|老闆|工廠/]],
  casos: {
    golpe: {
      relato: '我是{nome:小梅}，在{lugar:桑树巷}的{trabalho:小超市收银}。{jeito:哎，你听我说呀！}', fato: '每个星期五，都有人给这里的老人打电话，要他们银行卡的密码。',
      separa: ['电话里会要密码。', '总是10点打来。', '就是住在这里的人。'], detetive: '把讲述和对外公开的提醒作了比较。电话的事对得上，时间对不上。',
      inteligencia: '同样的要求，同样的话，出现在6个城市。', resposta: '这些号码已经被封。附近的老人在下一个星期五之前就知道了。' },
    crime: {
      relato: '我叫{nome:老周}，是{lugar:磨坊路}的{trabalho:夜班保安}。{jeito:我亲眼看见的，真的！}', fato: '天亮以前，有卡车往河里倒有毒的东西。',
      separa: ['天亮以前，河水会变颜色。', '每天夜里都这样。', '大家都知道，都不说。'], detetive: '把讲述和河流的公开图片作了比较。有2个夜里的水色对得上，不是每个夜里。',
      inteligencia: '下游也有同样的污迹，打鱼的、种地的和住在附近的人都说到了。', resposta: '倾倒已经停止。河水正在清理，附近的家庭用上了干净的水。' },
    ameaca: {
      relato: '我是{nome:阿兰}，{lugar:蓝色那栋楼}的{trabalho:裁缝}。{jeito:我的老天爷呀！}', fato: '有人在我邻居门上留纸条：“给钱，不然你会后悔。”',
      separa: ['有3张纸条，写着同一句话。', '有人盯着她的窗户。', '我知道是谁干的。'], detetive: '看了这3张纸条。那句话对得上。其他的还没有，也没有指责任何人。',
      inteligencia: '同一句话，同一个错别字，出现在5个街区。', resposta: '你的邻居不再是一个人了。受过训练的人在照顾她，纸条也没有再出现。' },
    trabalho: {
      relato: '我是{nome:小陈}，在{lugar:织布街}的{trabalho:包装车间}。{jeito:真的，不骗你！}', fato: '上班的时候，紧急出口被铁链锁着。',
      separa: ['上班时出口是锁着的。', '已经一年了。', '他们谁都不在乎。'], detetive: '把照片和安全规定作了比较。铁链对得上。时间有多长，还没有证实。',
      inteligencia: '同样的铁链，同样的时间，出现在9个工作场所。', resposta: '9扇门上的铁链都拿掉了。今天，每个进去的人都能出来。' },
    animal: {
      relato: '我是{nome:秀英}，{lugar:凉亭广场}的{trabalho:邮递员}。{jeito:哎哟，真可怜！}', fato: '有个院子里，狗被拴在太阳底下，没有水喝。',
      separa: ['狗在太阳底下，没有水。', '有三十多只。', '这些人没有良心。'], detetive: '看了照片。太阳和缺水对得上。照片里是11只狗，不是三十只。',
      inteligencia: '在4个城市的小狗广告里，背景都是同一个院子。', resposta: '那11只狗已经离开了那里，正在阴凉处喝水。' }
  }
};
