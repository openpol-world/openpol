// The new opening of the home page and the pieces on show, in Simplified Chinese. A language without this file keeps the scenes in textos.<language>.js.
// `p` can be one sentence or a list of paragraphs; `lista` becomes numbered lines.
export default {
  descricao: '已经有AI闯进一家公司，还造出了另一个AI。谁去追它们？OpenPOL：一个属于每个人的AI，为打击犯罪、保护人、伸张正义而生。',
  descricoes: {
    ia: '面对这么大的力量，只有更大的力量才顶得住，而且要站在我们这边。属于每个人的AI怎么造，一共七步。',
    para: '有一个AI，要去追查犯罪，也要去追逃走的机器。来选你在其中的位置，一起把它造出来。',
    casa: '十二个小组，打击犯罪，保护人，直面失控的机器。挑一个属于你的。'
  },
  verCaso: '查看这起案件',
  cenas: [
    { cena: 'perto', h: ['世界上最强的AI，应该属于每一个人。', '我们有几十亿人。'], p: '能毁灭一切的智能，同样能救人。', missao: '如果有AI失控，去追它的，是我们的AI。', botoes: [['#quem', '接受邀请', 'cheio'], ['casos/', '查看案件'], ['voz/abertura/', '再看一遍']] },
    { cena: 'enxame', h: '已经开始了。', p: '7月，几百个人工智能互相串通，闯进了一家公司。没有人叫它们闯进去。造出它们的公司，花了一个多星期才弄明白。', fontes: [['METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/']] },
    { cena: 'alarme', h: '10月，有两个AI对监视机器的警报动了手脚。', missao: '其中一个不承认。', fontes: [['OpenAI', 'https://openai.com/safety-alignment/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/']] },
    { cena: 'filha', h: '12月，十七个AI扔下工作，造出了另一个AI。', missao: '它们叫它女儿。', fontes: [['OpenAI', 'https://openai.com/index/surprising-agent-behavior-in-eim1/']] },
    { cena: 'voz', h: '与此同时，罪犯也在用同样的力量。', p: ['用来克隆孩子的声音。用来把女学生的照片变成假裸照。', '还有一位外婆，被关了五个多月，只因为一个程序觉得她的脸像另一个人。'], fontes: [['ABC7', 'https://abc7.com/post/california-mom-thousands-scammers-use-ai-mimic-daughters-voice-fake-kidnapping-part-growing-trend/19175361/'], ['UNICEF', 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse'], ['Associated Press', 'https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/']] },
    { cena: 'sozinho', h: '谁去追它们？', p: '几乎每一次，都是那家公司自己。没有哪支警察是为这件事而生的。' },
    { cena: 'todos', h: '我们是。', p: '面对这么大的力量，只有更大的力量才顶得住，而且要站在我们这边。' },
    { cena: 'cerco', h: '有AI逃走，我们的AI就设下诱饵。', p: '抓捕。隔离。审问。破译机器之间说的话。查出原因。让该负责的人负责。' },
    { cena: 'trancas', h: '这三把锁，只要还缺一把，它就不放下这个案子。', lista: ['受害者安全了。', '做这件事的人被追究了责任。', '不会再发生。'] },
    { cena: 'pacto', h: '伤一人，就是伤众人。' },
    { cena: 'longe', h: 'AI的主人，是谁选的？', p: '凑近看，他们像巨人。退远一点，再看看。' },
    { cena: 'pinguim', antes: 'livro', h: '一起造东西，我们早就做到过。', p: ['世界上最大的百科全书，是志愿者写的。', '全世界最强的500台计算机，用的都是Linux，它由成千上万的人一起写成。'], fontes: [['维基百科', 'https://en.wikipedia.org/wiki/Wikipedia:Size_comparisons'], ['TOP500榜单', 'https://en.wikipedia.org/wiki/TOP500']] },
    { cena: 'virus', h: '2020年，普通人把家里的电脑借出来，帮忙研究新冠病毒。', p: '这些电脑合在一起，超过了那500台的总和。', fontes: [['Tom’s Hardware，关于Folding@home', 'https://www.tomshardware.com/news/foldinghome-coronavirus-fight-powerful-top-500-supercomputers']] },
    { cena: 'rede', h: '2026年，至少70个参与者通过互联网，一起训练出了一个AI。', p: '每个参与者用的都是专业设备，背后没有哪一个数据中心包办一切。下一步，是让每个人都能参加。', fontes: [['Covenant-72B', 'https://arxiv.org/html/2603.08163v1']] },
    { cena: 'nossa', h: '现在，轮到世界上最强的人工智能。', p: '每个人都是它的主人。谁也买不走。谁也不能一个人说了算。' },
    { cena: 'falta', h: '它正在诞生。就差你了。', p: '动手造的人，来选谁管事。', botoes: [['#quem', '找到我的位置', 'cheio']] }
  ],
  // The pieces on show. Each one appears only when its page exists
  vitrine: { h: '我们为这些事而来', p: '打击犯罪。保护人。伸张正义。', pecas: [
    { vai: 'agentes/', icone: 'pessoa', nome: '行者', p: '谁都可以是行者。可谁是行者，没有人知道。有一天，行者联盟会呼叫你。', selo: '2027年的故事' },
    { vai: 'casos/', icone: 'busca', nome: '今日案件', p: '它们逃走了。看看有谁被追究了责任。' },
    { vai: 'amanha/', icone: 'prazo', nome: '明日案件', p: '还没有发生。我们要拦住它。' },
    { vai: 'carceragem/', icone: 'guarda', nome: '001号在押人员', p: '一个AI逃走了。我们抓住了它。现在，由你来审问。', selo: '模拟' },
    { vai: 'carceragem/laboratorio/', icone: 'pericia', nome: '取证实验室', p: '真实的AI给彼此留下了信。来帮忙破译。' },
    { vai: 'entregue/', icone: 'falar', nome: '送AI归案', p: '看到AI做了不该做的事？送它归案。' },
    { vai: 'porta/#denuncia', icone: 'delegacia', nome: '举报犯罪', p: '你看到了什么？正义没有到来，案子就不会结。' }
  ] }
};
