// Everything the Station says (its folder is still called porta). Short sentences, one thing at a time, no blame, no rush and no promises.
import { LINGUA, tr } from '../idiomas/tr.js';
export const data = d => new Date(d).toLocaleDateString(LINGUA, { dateStyle: 'medium' });
export const dataHora = d => new Date(d).toLocaleString(LINGUA, { dateStyle: 'medium', timeStyle: 'short' });
const corpo = (bo, falta) => [...bo.dados.map(([k, v, vago]) => `${k}：${v || (falta ? vago : T.boletim.semDado)}`), ...bo.secoes.flatMap(([t, l]) => ['', `【${t}】`, ...l])];

export const CARIMBO = Object.freeze({ pt: '演示。没有人收到这份记录。它没有任何效力。', en: 'DEMO. Nobody received this record. It has no value.' });
const carimbar = (linhas, c) => c ? [c.pt, c.en, '', ...linhas, '', c.pt, c.en] : linhas;

// Fixed sentences written into the case and the Log. Words written by the person never go in them.
export const FATOS = {
  voce: '你', relogio: '计时器', quemFoiAtacado: 'Quem foi atacado',
  abriu: '建立了OpenPOL记录，同时打开了这份数字卷宗。',
  completouBO: '补全了OpenPOL记录。', fezOficial: '说自己也已经向警方报案。',
  fezPasso: n => `做完了最初几分钟里的第${n}步。`,
  guardouProva: nome => `存好了${nome}。`,
  marcouPrazo: (quem, dias) => `${quem}：有${dias}天时间答复。`,
  prazoPerdido: quem => `${quem}：期限过了，没有记下答复。`,
  respondeu: quem => `${quem}：已答复。`, naoRespondeu: quem => `${quem}：没有答复。`,
  assinou: '看过请求，并签了名。', voltou: '事情又发生了。',
  abriuAnotacoes: '用口令打开了笔记。', levouFechado: '带走了加锁的文件。', levouAberto: '带走了可以直接阅读的文件。',
  pessoaExemplo: { nome: '示例人物', contato: 'exemplo@example.invalid', palavras: '我早上醒来，收到很多消息，说的是一段我从来没有拍过的视频。' },
  boletimExemplo: dia => ({ dia, hora: '', onde: '三个视频平台', fatos: '认识的人发消息给我，说看到一段有我的脸的视频。我从来没有拍过这段视频。它出现在三个平台上。', prejuizo: '', autor: '只知道最先发布的那个账号叫什么。不知道是谁。' }),
  detalheExemplo: '我已经通过你们的表单要求删除，但没有收到答复。',
  diarioExemplo: (c, resolvido) => resolvido
    ? [[1, '你', '建立了OpenPOL记录。'], [1, '侦探（AI）', '读取了发布内容的网址。'], [c.dia, '你', '确认事情解决了。']]
    : [[1, '你', '建立了OpenPOL记录。'], [1, '侦探（AI）', '读取了几条发布内容的网址。'], [c.prazos[0].ate, '计时器', '记下平台过了期限没有答复。'], [c.dia - 1, '守望者S-0417', '为了翻译，看了申诉里的一句话，上面没有你的名字。'], [c.dia, '瞭望（AI）', '发现另一个国家有一个相同的账号，并把两边连了起来。']],
  pedido: ({ destino, detalhe, relato, aberto, provas, nome, contato }) => [
    `致：${destino.nome}`, '', relato, `我在${data(aberto)}记下了这件事。`, ...(detalhe ? ['', detalhe] : []), '',
    `我请求${destino.pedido}。`, '请书面答复我，并提供受理编号。', '',
    provas.length ? `已保存的证据：${provas.length}份。如有需要，我可以逐一出示。` : '证据保存在我这里。', '',
    nome || '（你的名字）', contato || '（怎样答复你）'].join('\n'),
  // The OpenPOL record is ours, made on the spot, with a number. The police record term is only for the police one. Only what the person wrote goes in; nothing is made up.
  bo: ({ numero, quando, b, relato, nome, contato, provas, prazos }) => ({
    carimbo: String(numero).startsWith('DEMO-') ? CARIMBO : null,
    titulo: 'OpenPOL记录', numero: `记录编号：${numero}`, registrado: `建立时间：${dataHora(quando)}`,
    dados: [['讲述人', nome, '（你的名字）'], ['联系方式', contato, '（电话或邮箱）'], ['时间', `${b.dia ? data(`${b.dia}T12:00`) : '不清楚是哪一天'}${b.hora ? `，大约${b.hora}` : ''}`], ['地点', b.onde, '未填写']],
    secoes: [['发生了什么', [relato, b.fatos]], ['损失', [b.prejuizo]], ['关于对方，我知道的', [b.autor || '我不知道是谁做的。']],
      ['我保存的证据', provas.length ? provas.map((p, n) => `${n + 1}. ${p.nome}，记录于${dataHora(p.quando)}。${p.nota ? ` ${p.nota}` : ''}`) : ['目前还没有记下证据。']],
      ['我已经向谁要求答复', prazos.map(p => `${p.quem}：${p.estado === 'respondido' ? '已经答复' : p.estado === 'perdido' ? `到${p.ate}还没有答复` : `等待答复，期限是${p.ate}`}。`)]].map(([t, l]) => [t, l.filter(Boolean)]).filter(([, l]) => l.length),
    pe: '这是OpenPOL的文件。OpenPOL是民间的数字警察，由普通人自己组成。这份文件不是官方文件，不能代替警方的报案记录。'
  }),
  boTexto: bo => carimbar([bo.titulo, bo.numero, bo.registrado, '', ...corpo(bo), '', bo.pe], bo.carimbo).join('\n'),
  boArquivo: ({ texto, selo, carimbo }) => [texto, '', '这段文字的防改记号（SHA-256）。只要改动一个字，记号就会变。', selo, ...(carimbo ? ['', carimbo.pt, carimbo.en] : [])].join('\n').replaceAll('\n', '\r\n'),
  paraPolicia: bo => ['事情经过', '', ...corpo(bo, true), '', '请登记以上情况，并提供报案编号和一份副本。我可以出示证据。'].join('\n'),
  arquivo: ({ i, provas }) => {
    const c = i.caso, r = i.reservado, l = ['我的数字卷宗', '受到攻击的人自己写的笔记。这不是警方的侦查。', `文件生成时间：${dataHora(new Date())}。`, '',
      `建立日期：${data(i.abertoEm)}（第${c.dia}天）`, `发生了什么：${i.situacao.nome}`, `名字：${r.nome || '未填写'}`, ...(r.contato ? [`联系方式：${r.contato}`] : []), '', '【我自己的话】', r.palavras || '什么都没有写。', '', '【证据】'];
    if (!r.notas.length) l.push('没有保存证据。'); for (const n of r.notas) l.push(`- ${dataHora(n.quando)}：${provas[n.tipo]}。${n.nota}`);
    l.push('', '【期限】'); if (!c.prazos.length) l.push('没有记下期限。'); for (const p of c.prazos) l.push(`- ${p.quem}：到第${p.ate}天，${T.prazo.estado[p.estado] ?? p.estado}`);
    l.push('', '【经过】'); for (const p of c.passos) l.push(`- 第${p.dia}天。${p.quem === FATOS.quemFoiAtacado ? FATOS.voce : tr(p.quem)}：${tr(p.texto)}`);
    l.push('', i.textoDoBO()); if (r.oficial?.feito) l.push('', `警方的报案记录：已经有了${r.oficial.numero ? `，编号${r.oficial.numero}` : ''}。`);
    if (r.pedido) l.push('', r.pedido.selo ? `【请求】（${dataHora(r.pedido.quando)}签名）` : '【请求】（还没有签名）', i.textoDoPedido());
    return carimbar(l, i.numeroDoBO.startsWith('DEMO-') && CARIMBO).join('\n').replaceAll('\n', '\r\n');
  }
};

export const T = {
  aba: '笔记', sair: '快速离开', sairDica: '马上关闭这个页面。连按三次Shift键也可以。',
  exemplo: '编出来的示例。没有人在调查这个案子。', voltar: '返回', continuar: '继续', fonte: '查看来源', abrirSite: '打开官方页面', tocar: '点一下就拨打',
  demo: { selo: '演示', frase: '这只是演示。OpenPOL现在还不能处理案子，这里不会有人回复你。', quem: '请打给真正有人接听的地方。这些服务都不属于OpenPOL。', faixa: '演示。这里没有人接待。', ver: '联系方式',
    pais: '查看哪里的联系方式', relogio: '国家或地区是根据你设备的时钟和语言推测的。什么都没有发出去。', emergencia: '当地的紧急电话', fora: '我们还没有你所在地的联系方式。如果有危险，请拨打当地的紧急电话。下面这些，在很多地方都能用。', falta: l => `这里还缺：${l}。`, nada: '我们还没有在官方来源里找到这个联系方式。请到当地政府的网站上查找。', ajudar: '帮忙补全' },
  explica: { titulo: 'OpenPOL记录是什么', itens: [['它是什么', '你写下的经过，只留在你自己的设备上。'], ['它不是什么', '它不是政府文件，不能代替警方的报案记录。'], ['现在该做什么', '如果牵涉到钱，先给银行打电话。如果要向警方报案，这里有现成的文字可以用。']] },
  delegacia: '派出所', comunidade: '我们是民间的数字警察，由普通人自己组成。OpenPOL记录不能代替警方的报案记录。如果你需要报案，这里有现成的文字可以带去。',
  inicio: {
    titulo: '现在需要帮助吗？', vigiado: '如果可能有人在监视这台设备，请换一台。', ligar: { policia: '我现在有危险', ambulancia: '有人受伤或突发急病', escuta: '我撑不下去了', mulher: '女性遭到暴力', crianca: '未成年人遭到性侵或虐待', direitos: '老人受虐待，种族歧视' },
    assuntosTitulo: '现在就能做的事', assuntosFrase: '这些都是官方渠道，不属于OpenPOL。点开和你有关的那一个。', assuntos: [['我被骗了钱', ['golpe']], ['我的WhatsApp被盗了', ['whatsapp']], ['我的手机被偷被抢了', ['celular', 'boletim']], ['有人公开了我的私密照片或视频，我是成年人', ['plataforma-intimo', 'stopncii']], ['我在网上遭到威胁、仇恨攻击或别的犯罪', ['denuncia', 'odio']], ['我想向警方报案', ['boletim', 'boletim-estados']]],
    verTitulo: '看看以后会是什么样', verFrase: '点SOS，看看我们的AI将来会做什么，或者看看编出来的案子。什么都不会发出去，也没有人会收到你写的内容。', verFraseIA: '点SOS，和我们的AI对话，或者看看编出来的案子。你对AI说的话，只有在你同意之后才会离开这台设备。', exemplo: '示例：进行中的案子', resolvido: '示例：已解决的案子', sos: 'SOS，演示',
    crianca: '我还没满18岁',
    jaAbri: '我的笔记', aviso: '如果有人可能看到这个屏幕，请点“快速离开”。这不会清除浏览器的历史记录。'
  },
  risco: { naoEra: '我看过了，继续', naoEraCrianca: '这不是侵犯，也没有危险。我是成年人，继续', parar: '回到开头', gente: '接听这些电话的，不是OpenPOL的人。我们现在还不能处理案子。', crianca: ['你没有做错任何事。', '你不用付钱，也不用再发任何东西。', '选一个你信任的大人，把这个屏幕给他看。如果伤害你的就是家里的大人，请联系下面这些地方。'] },
  minutos: { feito: '我做好了', ponte: '打开危机应对室' },
  abrir: {
    titulo: '建立OpenPOL记录', frase: '记录当场生成，带有编号，同时打开你的数字卷宗：发生了什么、证据和期限，都放在一个地方。事情算不算结束，只有你能说。',
    verdade: ['OpenPOL里没有人会看，也没有人会回复。', '所有内容只留在这台设备上，用你自己设的口令锁住。'],
    quem: '谁受到了攻击？', voce: '只给你自己看', voceFrase: '别人看到这些内容，就能知道你是谁。它们和其他内容分开存放，绝不会写进案子。全部留空也可以。', nome: '你的名字，或者你想让人怎么称呼你', palavras: '用你自己的话，说说发生了什么', recarregou: '页面重新加载了。为了保护你，能认出你的内容没有保存。如果愿意，请再写一次。',
    fraseTitulo: '设一句口令', fraseTexto: '这句口令用来锁住你的笔记。请用四个或更多的词，词和词之间打一个空格。', sugerir: '帮我想一句', campo: '你的口令', repete: '再写一次口令', mostrar: '显示我写的内容', esquecer: '如果你忘了口令，谁也打不开笔记，我们也打不开。请把它写在只有你能拿到的地方，空格也要记下来。', consinto: '受到攻击的是我本人，或者我替受到攻击的人说话。我想建立这份记录。', botao: '建立，并存在这台设备上', guardando: '正在保存…',
    erros: { 'frase-curta': '至少要用四个不同的词，用空格隔开，一共不少于16个字，空格也算。', 'frase-em-uso': '请换一句口令。', diferente: '两次写的口令不一样。请检查。', consinto: '请先勾选，表示你想建立这份记录。', guardar: '这个浏览器不让我们保存。请不要用无痕窗口，或者先清理一下设备的空间。' }
  },
  trancado: { titulo: '你的笔记', frase: '写下你的口令来打开。空格也要一样。', campo: '你的口令', abrir: '打开', abrindo: '正在打开…', erro: '这句口令没有打开这台设备上的任何笔记。请检查一下再试，慢慢来。试多少次都可以。', trazer: '我有以前带走的文件', trazido: '文件已经存在这里。现在写下你的口令。', estranho: '这不是OpenPOL的加锁文件。', jaEsta: '这个文件已经在这台设备上了。写下口令就行。', esqueci: '我忘了口令', esqueciTexto: '没有口令，谁也打不开，我们也打不开。你可以删除这台设备上保存的内容，重新开始。', apagar: '删除这台设备上的全部笔记', apagarCerteza: '这会删除保存在这里的所有笔记，包括其他人在这台设备上写的。删除后不能恢复。', semTempo: '页面很久没有动静，所以我们把笔记锁上了。什么都没有丢。' },
  meu: {
    titulo: '我的数字卷宗', dia: n => `第${n}天`, verBO: n => `查看记录，编号${n}`, aberto: d => `建立于${d}。`, exemploFrase: '举个例子：进行中的案子会是这样。', exemploFeito: '在这个例子里，会有两个平台删掉视频，还差一个。', resolvidoFrase: n => `举个例子：用${n}天解决的案子会是这样。`, feito: (p, n) => `已经做了${p}步，记下了${n}份证据。`,
    semInvestigar: '只存在这台设备上。现在还没有人在调查。',
    estados: { acao: '有一步要做。', espera: '期限正在计算。', vigilia: '现在没有要做的事。笔记还在这里。', solucionado: '你确认了事情已经解决。', pausado: '按你的意思，先停在这里。', encerrado: '你随时可以重新开始。' },
    depende: '只有这件事要靠你', dependeNada: '要靠你做的事', nada: '今天没有什么要你做的。可以休息一下。', nadaReal: '今天这里没有记下别的步骤。', nadaRealPorque: 'OpenPOL没有人在处理你的案子。如果需要帮助，请联系官方渠道。', nadaPausa: '按你的要求，一切都暂停了。想继续的时候再继续。', nadaFim: '没有剩下的事了。', prazo: q => `期限过了：${q}。对方答复了吗？`, sim: '答复了', nao: '还没有', prova: '如果你有证据，可以记下一份。', provaPorque: '写明日期和存放的地方，就不容易弄丢。', pedido: '看一看请求，再签名。', pedidoPorque: '没有你的签名，什么都不能用你的名义发出去。', anotar: '记下证据', ler: '看请求', boletim: '补全你的OpenPOL记录。', boletimPorque: '哪一天，在哪里，你损失了什么，关于对方你知道什么。不知道的就留空。', preparar: '补全记录', semBoletim: '就这样，不改了',
    mudou: '有什么变化', novo: '新', ninguem: '谁加入了这个案子', cuida: '今天由谁处理', real: '只有你自己，还有这台设备在计算天数和期限。行者联盟和AI都还没有连上这份卷宗，这里不会有人回复你。只有你说结束，卷宗才会结束。', verExemplo: '看一个进行中的例子', verResolvido: '看一个已解决的例子', gente: f => `在这个例子里，会有${f}个人加入案子。`, vigia: '在这个例子里，当事人睡觉的时候，AI会去其他国家找同一个账号。盾牌上的每一点光，都代表一个加入案子的人。事情解决了，盾牌才会合上。', fechou: '在这个例子里，要等受到攻击的人确认，盾牌才会合上。如果事情再次发生，卷宗会重新打开，以前查到的都还在。', outroResolvido: '现在，看一个已解决的',
    lugares: '卷宗的各个部分', mais: '你可以做的事', menu: { prova: '记下一份证据', prazo: '记下一个期限', boletim: '查看我的OpenPOL记录', pedido: '看请求并签名', acessos: '谁看过我的数据', dados: '带走、暂停、结束或删除', falar: '找人说说' }, trancar: '锁上并离开', sairExemplo: '离开例子', falhou: '最后一次改动没能存在这台设备上。离开之前，请先带走加锁的文件。', apagado: '这些笔记已经在另一个窗口里删除了。', mexido: '注意：“谁看过你的数据”这份记录，在这个页面之外被人改过。'
  },
  prova: { titulo: '记下一份证据', frase: '在这里写下证据放在哪里。我们不接收照片、视频或文件。', tipo: '你保存了什么？', nota: '放在哪里，能说明什么', dica: '例如：聊天记录的照片，在“文档”文件夹里，3号拍的。不要写密码。', botao: '保存这条笔记', lista: '你已经记下的', escolha: '请选择证据的种类。' },
  prazo: { titulo: '记下一个期限', frase: '谁说过会答复你？设备会帮你计算天数。', quem: '谁应该答复', dias: '几天之内', botao: '开始计算', erro: '请写天数，从1到365。', lista: '已记下的期限', ate: n => `到第${n}天`, estado: { correndo: '计算中', perdido: '已过期', respondido: '已答复' } },
  pedido: { titulo: '看一看，再签名', frase: '这是用你的名义写的请求。慢慢看。你签了名的，才能发出去。', destino: '这份请求给谁？', detalhe: '还想补充什么吗？', montar: '写好请求', mudar: '修改请求', texto: '请求', identifica: '你的名字和联系方式会写在最后。只有收到请求的人能看到。', li: '我看完了整份请求，并且同意。', assinar: '签名', falta: '请先勾选，表示你看完了整份请求。', pronta: '请求写好了。等OpenPOL开门以后，我们会替你送到，并且一直追问，直到对方答复。', hoje: '今天，请复制文字，通过官方渠道发送。', assine: '只差你的签名了。', copiar: '复制文字', copiado: '已复制', assinado: d => `签名时间：${d}。` },
  boletim: {
    titulo: '你的OpenPOL记录', frase: '它是你的，已经存在这台设备上。什么时候想补全都可以。', semDado: '未填写', completar: '补全记录', selo: '防改记号', seloTexto: '只要改动一个字，记号就会变。',
    tituloCompletar: '补全OpenPOL记录', fraseCompletar: '知道多少就写多少。留空的，会写成“未填写”。',
    dia: '发生在哪一天', diaDica: '如果持续了好几天，就写第一天。不记得了？留空就行。', hora: '大概几点', onde: '在哪里发生的', ondeDica: '哪个App、哪个网站、哪个电话，或者什么地方。', fatos: '按先后顺序，写下发生了什么', fatosDica: '写你看到、读到或收到的。如果有什么不确定，就写明不确定。', prejuizo: '如果有损失，损失了什么', prejuizoDica: '例如：你付了多少钱，是哪一天。', autor: '关于对方，你知道什么', autorDica: '你看到的号码、主页或账号。不用去找任何人。等系统做好以后，这些内容只会交给执法部门。',
    futuro: '这一天还没到。请检查日期。', guardarBO: '存进记录', imprimir: '打印', baixar: '下载文件', comCarimbo: '打印出来的纸和下载的文件，都带有演示的说明。给警方的，请用下面的那段经过。', abertoAviso: '记录上有你的名字。谁拿到这份文件或这张纸，谁就能看到内容。', mudar: '修改',
    oficial: '还需要向警方报案吗？', oficialFrase: '银行、保险公司和法院可能会要官方的报案记录。报不报案，由你决定。这段经过也能用，复制就行。', copiar: '复制经过', copiado: '已复制',
    passos: ['把这段经过粘贴到警方的网上报案页面，或者打印出来带到警察局。', '带上存有证据的设备。什么都不要删，以后也不要删。', '向警方要报案编号和一份副本。', '问清楚：要继续调查，还需要你提出什么申请，最晚到哪一天。', '如果有孩子的私密照片或视频，不要复制，也不要给人看。告诉警方它存在哪里，或者发布在哪里。'],
    feito: '我已经向警方报案', numero: '警方的报案编号，如果有的话', guardar: '保存', guardado: n => n ? `已经向警方报案。编号：${n}。` : '已经向警方报案。'
  },
  acessos: { dito: { 'recusou notificacao': '没有放行请求。', 'liberou notificacao': '放行了请求。', 'confirmou a solução': '确认事情解决了。', 'pediu uma pausa': '要求暂停。', 'encerrou sem solução': '在没有解决的情况下结束了。', 'reabriu o inquérito': '重新打开了卷宗。', 'quem foi atacado': '你' }, titulo: '谁看过我的数据', frase: '每一行都带着上一行的记号。如果有人改了一行，就会看出来。', ninguem: 'OpenPOL没有人看过你的数据。它们没有离开过这台设备。', dica: '如果有一次打开笔记的不是你，就说明有人知道你的口令。', inteiro: '记录完整：没有人改过。', mexido: n => `有人改过第${n}行。`, exemplo: '在这个例子里，看过案子任何一部分的人，都列在下面。没有人看到名字。' },
  dados: {
    titulo: '数据是你的', levar: '带走', fechado: '加锁的文件', fechadoTexto: '只有用你的口令才能打开。可以用来留一份备份，或者换设备。', aberto: '可以直接阅读的文件', abertoTexto: '谁拿到它，谁就能看到内容。',
    solucao: '事情解决了吗？', solucaoTexto: '只有你能说。', solucaoBotao: '是的，解决了', solucaoCerteza: '你确认事情已经解决了吗？如果再发生，重新打开就行。', voltou: '事情又发生了',
    pausar: '暂停', pausarTexto: '一切都会停下。暂停期间，什么都不能用你的名义发出去。', retomar: '继续', encerrar: '还没解决，但我想结束', encerrarTexto: '由你决定，不需要解释。笔记会留着，以后还可以继续。', encerrarCerteza: '按照你的决定，卷宗到这里为止。',
    apagar: '全部删除', apagarTexto: '从这台设备上删除这份卷宗。你带走的文件还在你手里。', apagarCerteza: '这会从这台设备上删除你的卷宗。谁也恢复不了，我们也不行。', sim: '是的，我确认', nao: '不，返回', apagou: '已删除', apagouFrase: '你的卷宗已经不在这台设备上了。官方联系方式还在“联系方式”页面。'
  },
  falar: { titulo: '找人说说', frase: '这些联系方式都是真的，但不属于OpenPOL。我们现在还不能处理案子。' }
};
