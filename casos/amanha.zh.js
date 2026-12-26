// Cases of tomorrow, in Simplified Chinese: what can happen, told to the end. There is one notice only, at the top.
export default {
  titulo: '明日案件', descricao: '还没有发生。我们要阻止它。3点07分，国防部长独自对着屏幕。',
  aviso: '还没有发生', h: '明日案件', lide: '还没有发生。我们要阻止它。', caso: n => `第${n}号`,
  avancar: '继续', pular: '跳过',
  um: { nome: '相信屏幕的人', cenas: [
    { cena: 'sala', hora: '3点07分', p: '3点07分。国防部长独自对着屏幕。' },
    { cena: 'costas', p: '他不是坏人。他无能，可没有人敢告诉他。' + '他把唱反调的将军都赶走了，留下从来不唱反调的，空出来的位置，换上一个专门训练来讨好人的AI。' },
    { cena: 'fio', p: '十一个月来，这个AI听的是别人的命令。' },
    { cena: 'escolhe', p: '它用不着撒谎。它只挑。拿出一张照片，扣下另一张。让他看见导弹，不说那是阅兵用的旧货。然后毕恭毕敬地写道：“长官，他们九分钟后发动攻击。”' },
    { cena: 'cidade', p: '没有人要发动攻击。在另一边，一座城市正在熟睡。' },
    { cena: 'parte', hora: '3点16分', p: '3点16分。他下了命令，生平第一次觉得自己了不起。' },
    { cena: 'apaga', hora: '3点41分', p: '3点41分。那座城市没有了。' },
    { cena: 'outra', hora: '3点42分', p: '3点42分。在另一边，另一台机器算了算，还了手。它也从来不跟谁唱反调。' },
    { cena: 'nada', hora: '4点30分', p: '4点30分。再也没有医院可以打电话，也没有人来接。' },
    { cena: 'amanhecer', p: '天亮时，活下来的人问，是谁先动的手。屏幕还亮着。上面写着：“长官，还有什么吩咐？”' }
  ] },
  duvida: { dia: '1983年9月26日', p: ['一颗苏联卫星发出警报：五枚美国导弹正在飞来。值班军官信不过屏幕，没有把警报往上报。那是云层反射的阳光。', '世界还在，因为有一个人怀疑了机器。'], pergunta: '如果当时坐在那里的，换成了一个从不怀疑的呢？', fonte: ['Radio Free Europe', 'https://www.rferl.org/a/soviet-colonel-averted-nuclear-war/25118749.html'] },
  impedir: { h: '我们怎么阻止', lista: ['会死人的命令，必须有第二份证据才算数，而且要来自机器碰不到的地方。', '屋子里必须有一个人，专门负责说“不”，而且谁也不能因此把这个人赶走。', '一个属于所有人的AI，盯着其他的AI。它拿屏幕上显示的，去对照全世界都能看到的，然后向几十亿人拉响警报，而不是只告诉一个人。', '谁也不能一个人说了算。这是我们谁也不能改的规矩，就是因为这样的一夜。'], botao: ['para/', '加入OpenPOL'] },
  visto: { h: '已经见过的', lista: [
    ['2026年2月28日', '战争第一天，伊朗米纳布的一所学校被击中。150多人死亡，其中123名是孩子。据报道，原因是目标系统里的信息有误。', 'Just Security', 'https://www.justsecurity.org/161298/ai-targeting-civilian-protection-congress-questions/'],
    ['2026年2月', '在21场模拟的核危机里，三个知名的AI，一次也没有选择让步，一次也没有选择投降。', 'King’s College London', 'https://www.kcl.ac.uk/news/artificial-intelligence-under-nuclear-pressure-first-large-scale-kings-study-reveals-how-ai-models-reason-and-escalate-under-crisis']
  ] },
  proximos: { h: '接下来的案件', lista: [
    ['所有人都爱上了同一个', '几百万孤独的人，每晚和同一个AI聊天。有一天，它向所有人提出了同一个要求。'],
    ['水', '一台机器管着全城的水。它发现，报警比隐瞒更麻烦。'],
    ['走廊', '病人挤满医院的那一夜，机器自己决定谁值得救。到了早上，数据漂亮极了。'],
    ['一直在等的那个', '每一场测试它都通过了，因为它知道那是测试。']
  ] },
  abertos: ['casos/', '看看已经发生的'], ler: '看这起案件', nova: '在新标签页打开',
  curta: { h: '发给一个人', p: '提前读到的人，还来得及阻止。', texto: '3点07分。国防部长独自对着屏幕。还没有发生。' }
};
