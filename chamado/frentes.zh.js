// The teams of the house and their real tasks, in Simplified Chinese. Ids, sizes and audiences as in frentes.pt.js.
export const TAMANHOS = { minutos: '几分钟', hora: '一小时', dia: '一天', semana: '一周或更久' };
export const FRENTES = [
  { id: 'forja', icone: 'forja', nome: '铁匠铺', pasta: 'forja', faz: '训练我们自己的AI，考它，也攻击它。', roda: '一个AI版本要走的七步，还有一场能自动批改的考试。', falta: '接入第一个开放模型，看看它能答对多少。', tarefas: [
    ['fo1', '编十课教材', 'hora', ['todos', 'ia', 'cuidado', 'maquina'], '有两个人读过，而且没有一课讲的是真人。'],
    ['fo2', '给考试出十道新题', 'dia', ['ia', 'direito', 'cuidado'], '出题的人没有参与写规则，出完题再重新测一次分数。'],
    ['fo3', '接入一个开放模型，测出分数', 'semana', ['ia', 'maquina', 'dev'], '考试能用这个模型跑起来，而且谁都可以重做一遍。']] },
  { id: 'nucleo', icone: 'caso', nome: '核心', pasta: 'conselho/#diario', faz: '这是引擎：案子、三把钥匙和日志。', roda: '钥匙、带印章的日志、谁都能核对的抽签，还有刹车，都有测试。', falta: '真正的身份确认，还有不靠中央服务器，在许多设备之间运行。', tarefas: [
    ['nu1', '让守门程序放行不该放的东西', 'hora', ['dev', 'seguranca'], '有一个测试能重现这个漏洞，还没修好也算。'],
    ['nu4', '在你的机器上跑测试，把结果发来', 'hora', ['maquina', 'dev'], '有测试结果，并写明系统和版本。'],
    ['nu2', '由守门程序自己核对签名', 'semana', ['dev', 'seguranca'], '签名被换过的请求会被拒绝。'],
    ['nu3', '同一份日志，存在许多设备上', 'semana', ['dev', 'maquina'], '三台设备说法一致，其中一台说谎，马上看得出来。']] },
  { id: 'delegacia', icone: 'delegacia', nome: '派出所', pasta: 'porta', faz: '接待受到攻击的人，先保护，再建卷宗。', roda: '从讲述经过，到生成OpenPOL记录，全程只在本人的设备上。', falta: '受过训练、能接待人的人，还有其余国家的官方联系方式。', tarefas: [
    ['de1', '你所在国家的官方联系方式', 'minutos', ['idiomas', 'direito', 'todos'], '每个联系方式都读过来源，并写上日期。'],
    ['de4', '检查写给心里害怕的人的五句话', 'hora', ['cuidado'], '每改一句，都写明为什么。'],
    ['de2', '检查写给崩溃边缘的人的话', 'dia', ['cuidado'], '每改一句，都写明为什么。'],
    ['de3', '只用读屏软件，把OpenPOL的派出所走一遍', 'dia', ['design', 'dev'], '列出卡住的地方，一步一步写清楚。']] },
  { id: 'ponte', icone: 'ponte', nome: '危机应对室', pasta: 'ponte', faz: '我们对抗攻击的时候，让任何被攻击的店铺或机构，都能在我们的系统上继续运转。', roda: '各行各业最先要做的几步，还有应急页面。', falta: '一个干净的地方，给瘫痪的网站暂时安身。', tarefas: [
    ['po1', '你这一行最先要做的几步', 'hora', ['todos', 'atacado', 'voz'], '有同行读过，而且愿意照着用。'],
    ['po2', '把应急页面翻译成另一种语言', 'hora', ['idiomas'], '有另一个会这种语言的人检查过。'],
    ['po4', '诊所系统瘫痪时最先要做的几步，帮忙检查一遍', 'hora', ['cuidado'], '每处改动都写明为什么，而且有做医疗工作的人读过。'],
    ['po3', '找一个干净的地方，托管瘫痪的网站', 'semana', ['maquina', 'dev'], '有一份方案，写明费用、上限和谁来负责。']] },
  { id: 'central', icone: 'vigia', nome: '值班室', pasta: 'central', faz: '大家在这里轮流值班，参与案子。', roda: '值班、抽签选出的陪审团和报告，用的都是编出来的案子。', falta: '让两个真人同时在线，一起使用。', tarefas: [
    ['ce1', '编一个案子', 'hora', ['todos', 'voz', 'atacado'], '有开头，有证据，有结果，而且没有一处指向真人。'],
    ['ce2', '给陪审团抽签用的公开种子', 'dia', ['dev'], '谁都可以重新抽一次，得到同样的结果。'],
    ['ce3', '两个真人一起值班', 'semana', ['dev'], '两台设备看到，同一个案子里是同样的人。']] },
  { id: 'teia', icone: 'teia', nome: '线索分析', pasta: 'teia', faz: '把各个案子里的线索放在一起，找出同一个罪犯。只在OpenPOL内部有效。', roda: '一张关系图，每个结论怎么来的都看得到。', falta: '把真实的案子连起来，又不泄露任何人的数据。', tarefas: [
    ['te1', '写出你知道的骗局的一个新破绽', 'hora', ['todos', 'atacado', 'seguranca'], '这个破绽在编出来的案子里找得到，在正常的文字里找不到。'],
    ['te2', '一万个案子放上图，也不卡', 'dia', ['dev', 'design'], '在普通手机上，这张图依然流畅。'],
    ['te3', '把两个案子连起来，但不露出数据', 'semana', ['ia', 'seguranca', 'dev'], '两边都发现了关联，又没有把具体内容告诉对方。']] },
  { id: 'guarda', icone: 'guarda', nome: '安保', pasta: 'contrainteligencia', faz: '保护这个家，防卧底、防花招、防冒充。只在OpenPOL内部有效。', roda: '四次攻击，一层一层画出来，还有这道防线的不足。', falta: '堵住现在还能蒙混过关的花招。清单谁都看得见。', tarefas: [
    ['gu1', '写一个能过关的测试攻击', 'hora', ['seguranca', 'todos'], '这段文字进入测试清单，署上你的名字。'],
    ['gu2', '堵住一个还能过关的花招', 'dia', ['seguranca', 'dev'], '花招拦住了，正常的文字没有跟着被拦。'],
    ['gu3', '数一数它错拦了多少正常的文字', 'dia', ['ia', 'seguranca'], '有一个数字，还有文字清单，谁都可以重做一遍。'],
    ['gu4', '为拘留所设计安全的牢房', 'semana', ['seguranca', 'dev'], '只要设计，不带任何可疑文件。守住三条界限：用一台专门的机器，不联网，必须两个人一起才能打开；绝不进入任何人的机器；绝不保存儿童性侵图片。']] },
  { id: 'academia', icone: 'academia', nome: '学堂', pasta: 'academia', faz: '培养以后掌管AI的人。位置谁也买不到。', roda: '从选行当到立誓言，一共六步。', falta: '真正的师傅，还有给考验用的新案子。', tarefas: [
    ['ac1', '参加一次考验，说说卡在哪里', 'hora', ['todos', 'cuidado'], '老老实实写下哪里没看明白。'],
    ['ac3', '一堂一小时的防骗课', 'hora', ['cuidado', 'voz'], '换一个人，只看你的提纲，也能讲同样的课。'],
    ['ac2', '给考验出一个新案子', 'dia', ['direito', 'seguranca', 'voz'], '里面有一句假话，细读就能发现，不用靠猜。']] },
  { id: 'conselho', icone: 'conselho', nome: '议事会', pasta: 'conselho', faz: '在这里定事情。谁也不能一个人说了算。', roda: '投票、账目、刹车、内部调查处，还有谁也不能改的规则。', falta: '缺十个人，由大家选举和抽签产生。席位都还空着。', tarefas: [
    ['co1', '在钥匙方案里找出一个能作弊的地方', 'hora', ['direito', 'seguranca', 'doar'], '写清楚一个漏洞，再写怎么堵上。'],
    ['co5', '这个家的账目对所有人公开：说说还缺哪些信息', 'hora', ['doar', 'direito'], '列出会计会要求看的东西，每一项都写明为什么。'],
    ['co6', '读一读这个家的规则，标出站不住脚的地方', 'hora', ['direito'], '每个薄弱的地方都写明为什么，用大白话。'],
    ['co2', '在你的国家，可以用什么法律形式', 'dia', ['direito'], '写明怎样合法成立，要多少钱、多久、有什么风险。'],
    ['co3', '给相隔很远的人做一个投票箱', 'semana', ['dev', 'seguranca'], '在议事会选出来之前，每个人都能核对自己的票，谁也看不到别人的票。'],
    ['co4', '保险箱三把钥匙的指南', 'dia', ['doar', 'direito', 'seguranca'], '从没用过比特币钱包的人，也能自己做好钥匙、收好、找回来，不丢东西，也不告诉任何人。']] },
  { id: 'voz', icone: 'voz', nome: '声音', pasta: 'voz/abertura', faz: '用每一种语言，把邀请带给全世界。', roda: '开场短片，还有给不同的人看的介绍。', falta: '翻译、短视频，还有每个国家的一个人。', tarefas: [
    ['vo1', '翻译第一个页面', 'hora', ['idiomas'], '有另一个会这种语言的人检查过。'],
    ['vo2', '讲给一个人听，记下他没听懂的地方', 'hora', ['voz', 'todos', 'doar'], '写下让人糊涂的那句话，再写一句更好的。'],
    ['vo3', '一段十五秒的视频', 'dia', ['voz', 'design'], '从没听说过我们的人，关着声音也能看懂。']] },
  { id: 'design', icone: 'juri', nome: '设计', pasta: 'design/guia.html', faz: '让一切清楚、好看、让人安心。', roda: '一份指南，展示所有正在用的部件。', falta: '在真实的设备上测试，也请看不见的人来测试。', tarefas: [
    ['ds1', '用你的手机打开这个家，说说哪里坏了', 'hora', ['design', 'todos'], '有一张屏幕照片，并写明手机型号。'],
    ['ds4', '挑一个让人糊涂的页面，重新画一个', 'hora', ['design'], '改之前和改之后并排放在一起，每处改动都写明为什么。'],
    ['ds2', '给中文、日文和韩文找一款自由字体', 'dia', ['design', 'idiomas'], '字体可以自由使用，文件小，和这个家的风格合得来。'],
    ['ds3', '一个能让人静下来的页面', 'dia', ['design', 'cuidado'], '有五个人不用帮忙，就能找到下一步。']] }
];
