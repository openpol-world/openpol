// How much work or money gives one vote, in Simplified Chinese. The numbers live in conselho/marco.js (VOTO).
export default {
  lang: 'zh-Hans',
  frase: (horas, valor) => `做你会做的事，累计满${horas}小时，就有一票，投票权为期一年。如果抽不出这么多时间，每捐${valor}美元算一小时。`,
  razao: '这里的一小时，按全世界工作一小时的平均收入来算。',
  primeira: horas => `选第一届议事会时，只有做事累计满${horas}小时并得到认可的人才能投票。靠捐款才凑够小时数的人，这一次不能投票，以后的投票才能参加。`,
  breve: '捐款很快就会开放。你做的事，现在就已经计入投票所需的小时数。',
  nunca: '受到攻击的人，永远不用付钱。',
  doar: {
    h: '你的捐款算多少小时', rotulo: '你想用捐款抵多少小时',
    da: (horas, valor) => `${horas}小时：${valor}美元`,
    falta: horas => `再做${horas}小时的事，你就有一票，投票权为期一年。`,
    chega: '够一票了，投票权为期一年。', demais: '超出的部分，已经算进继续投票所需的小时数。',
    colunas: ['捐款', '算作', '离一票还差'], dolares: v => `${v}美元`, horas: h => `${h}小时`, nada: '不差了',
    lista: [
      continuar => `多次捐款可以加在一起，也可以和你做事的时间加在一起。要继续投票，每年需要${continuar}小时。`,
      () => '不到一小时的捐款，我们也欢迎，但不计入投票所需的小时数。',
      () => '靠捐款得到的票，永远不超过总票数的三分之一。如果多出来，就公开抽签，决定哪些票算数。',
      () => '捐款换不来职位、优先待遇，也换不来第二票。'] },
  conta: { abrir: '一小时的金额是怎么来的', p: ['这是我们自己粗略算的。2025年，大约有62万亿美元归了工作的人，占全世界经济的52.6%。', '我们把这笔钱除以35.6亿在工作的人，按每周41小时、全年都工作来算，算下来，每小时8美元多一点。', '这笔账，我们每年公开重算一次。金额变了，也不影响已经能投票的人。'],
    fontes: [['世界银行', 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD'], ['国际劳工组织，劳动收入在经济中的占比', 'https://doi.org/10.54394/AHRT2681'], ['国际劳工组织，每周工作时间', 'https://ilostat.ilo.org/topics/working-time/']] },
  preco: '按转账当天的比特币价格来算。因为价格会涨会跌，少10%以内，我们也接受。',
  hoje: (valor, quando, dolares) => `按${quando}的价格算，要捐${dolares}美元，并以你的尾数结尾，就转${valor}比特币。`,
  semPreco: dolares => `在你的钱包里看看，${dolares}美元今天是多少比特币。转出这个金额，或者稍多一点，并以你的尾数结尾。`,
  tarefa: {
    conta: horas => horas === .5 ? '算半小时。' : `算${horas}小时。`, combinar: '算多少小时，要事先和小组商定。', rapida: '你的名字会进入名单，但不增加小时数。',
    coluna: '小时数', combinarCurto: '待商定', rapidaCurto: '只进入名单',
    p: (horas, teto) => `这些只是建议。你也可以提出自己会做的事：小组事先和你商定算多少小时，再由另一位成员认可。得到认可的时间累计满${horas}小时，你就有一票，投票权为期一年。同一项任务重复做，最多算${teto}小时。` }
};
