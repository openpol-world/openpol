// One-tap requests, in Japanese: told once, each request comes out ready, and the person sends it.
const linhas = l => l.filter(x => x === '' || x).join('\n').replace(/\n{3,}/g, '\n\n'), fim = c => ['', c.nome ? `姓名和联系方式：${c.nome}` : '姓名和联系方式：'];
const conta = c => c.palavras && ['', '用我自己的话说：', c.palavras];
const DE = { 'conta-tomada': '我的账号被人盗用了。', chantagem: '有人威胁我，逼我付钱或做某件事。', 'video-falso': '有人未经我同意，使用了我的照片、视频或声音。', aparelho: '我的手机或其他设备被偷或被抢了。', 'odio-coordenado': '我遭到了仇恨攻击。', perseguicao: '有人跟踪、监视或控制我。', pagamento: '我被骗了，付了一笔钱。', outro: '我想把我遇到的事登记下来。' };

export default {
  sigla: 'zh', abrir: '准备好请求',
  etiqueta: '由你自己发送', demo: '演示', voltar: '返回', seguir: '继续', pular: '我不知道。跳过', copiar: '只复制', copiado: '已复制', compartilhar: '分享', email: '用我的邮箱打开', mudar: '修改我说过的内容', abrirNao: '先不打开', abrirSim: '打开',
  contar: { titulo: '只需要说一次。', frase: '想怎么写就怎么写。最后，请求会写好给你。', dica: '例如：昨天我在Instagram上被骗了，通过银行给对方转账300。', situacao: '哪一种和你的情况最像？', vazio: '写一句话，或者从下面选一个。', nada: '这个页面不会发送任何内容。关掉页面，你写的内容就会消失。' },
  situacoes: { pagamento: '我付了钱，才发现是骗局', 'conta-tomada': '我的账号被人盗用了', chantagem: '有人在威胁我', 'video-falso': '有人用了我的照片、视频或声音', aparelho: '我的手机被偷或被抢了', 'odio-coordenado': '我遭到了仇恨攻击', perseguicao: '有人跟踪或控制我', outro: '别的事' },
  entendi: '这些已经知道了：', pergunta: n => `还有${n}个问题`,
  campos: { perto: '做这件事的人', valor: '金额', meio: '付款方式', quando: '时间', recebeu: '收款人', plataforma: '在哪里', perfil: '对方的用户名', conta: '你的账号', numero: '你的号码', endereco: '网址', lugar: '地点', nome: '你' },
  perguntas: {
    perto: ['做这件事的人，是和你住在一起的人、你的家人，或者你现在或以前的恋人吗？', '根据你的回答，先做什么、后做什么会不一样，免得让危险变大。', { sim: '是', nao: '不是', naosei: '我不知道是谁' }],
    valor: ['你付了多少钱？', '例如：300，再写上是哪种货币'], meio: ['你是怎么付的？', '', { pix: 'Pix', cartao: '银行卡', transferencia: '银行转账', boleto: 'Boleto（巴西的付款单）', cripto: '加密货币', outro: '别的方式' }],
    quando: ['是什么时候的事？', '例如：12月23日晚上9点'], recebeu: ['钱付给了谁？', '写付款记录上显示的姓名、账户或收款号码。'],
    plataforma: ['是在哪个App或网站上发生的？', ''], perfil: ['做这件事的人，用户名或号码是什么？', '照着显示的样子抄下来。例如：@name123'], conta: ['你的账号是哪一个？', '只写用户名或邮箱。绝不要写密码，也不要写验证码。'],
    numero: ['你的手机号码是多少？', '需要运营商保护的，就是这个号码。'], endereco: ['网页的网址是什么？', '复制那条内容或对方主页的链接。不需要再打开一次。'], lugar: ['是在哪里发生的？', '写上哪个区或哪个城市，就有帮助。'],
    nome: ['你叫什么名字？对方怎样答复你？', '这些会写在每份请求的最后，收到的人可能会转给别人。可以先空着，以后再写。银行、运营商和管理你账号的平台，很可能会问你的名字。']
  },
  comNome: { marcar: '在这份请求里写上我的名字', aviso: '如果勾选，你的名字和联系方式会出现在最后。收到请求的人能看到，也可能会转给别人。', dono: '这份请求是以账户、账号或号码主人的名义提出的。对方很可能会问你的名字。写不写，由你决定。' },
  valorAmeaca: ['你付过钱吗？付了多少？', '如果没有付，就跳过。'], outroLugar: '别的地方',
  antes: { titulo: '在联系任何人之前', frases: ['如果做这件事的是你身边的人，在不合适的时候告诉警察或平台，可能会让危险变大。', '先和专门处理这类事情的人商量好。如果现在有危险，就打电话报警。', '你打开的邮件和网页，可能会留在这台设备的历史记录里。如果有人会查看这台设备，就换一台。'], sim: '我明白了。看写好的说明', certeza: '现在打开吗？', certezaFrase: '这台设备上会打开另一个页面。如果做这件事的人就在附近，或者会查看这台设备，就先等一等。' },
  prontos: { titulo: n => n === 1 ? '你的请求写好了。' : `你的${n}份请求都写好了。`, frase: n => `${n > 1 ? '一份一份来。' : ''}点一下，就会复制文字；有对应页面的，还会把页面打开。到了那里，由你自己粘贴并发送。`, primeiro: '先从这一份开始', agora: '现在，这一份', endereco: '收件的邮箱地址，请到对方的官方网站上找。', ver: '看这份文字', quem: '还有谁能帮忙', enviei: '这一份我已经发了', ditos: '文字已复制。现在粘贴就行。', todos: '你把每一份都标记为已发送。请保存好受理编号。', cole: '请把你复制的文字粘贴在这里。' },
  nomes: { banco: '银行', plataforma: '平台', operadora: '运营商', policia: '警方' },
  como: {
    banco: '打开你的银行App，把文字粘贴到客服对话里，或者拨打银行卡背面的电话。不要用别人发消息给你的号码。如果是用手机支付App付的，就在那个App里联系官方客服。', bancoBotao: '复制给银行的文字', bancoLigar: n => `复制文字，并拨打${n}`,
    plataforma: n => `复制文字，并打开官方页面：${n}`, plataformaSem: '在App里找“帮助”或“举报”。看到可以写字的地方，就把文字粘贴进去。', semBotao: '复制文字',
    operadora: '用别的电话，拨打运营商的官方号码，把文字念给对方听。记下受理编号。', operadoraBotao: '复制给运营商的文字',
    policia: '如果当地可以在网上报案，就在网上报。也可以把文字带到警察局。', policiaBotao: '复制文字，并打开警方的页面', policiaSem: '复制这份说明', perto: '先和专门处理这类事情的人商量好。然后，带着这份说明，去找对方建议你找的人。', oficial: d => `官方页面，${d}查看过。`, naoLida: '官方页面。内容还没有核对。'
  },
  assuntos: { banco: '对一笔付款提出异议', bancoAparelho: '设备被偷或被抢：请冻结登录', plataforma: '请求帮助和审查', operadora: '请保护我的号码', policia: '事情经过，请登记' },
  textos: {
    banco: c => linhas(c.situacao === 'aparelho' ? ['我的手机或其他设备被偷或被抢了，里面有贵行的App。', c.quando && `时间：${c.quando}`, '', '请贵行：', '1. 立即冻结App登录和我的银行卡；', '2. 查明设备被拿走以后，账户有没有变动，并告诉我；不是我本人操作的交易，请登记异议；', '3. 告诉我受理编号。', ...fim(c)]
      : [c.situacao === 'chantagem' ? '我受到威胁，被迫付了一笔钱。这是敲诈勒索。' : '我被骗了，付了一笔钱。', c.valor && `金额：${c.valor}`, c.meioNome && `付款方式：${c.meioNome}`, c.quando && `时间：${c.quando}`, c.recebeu && `收款人：${c.recebeu}`, '', '请贵行：', '1. 今天就登记我对这笔付款的异议，办理止付，并申请退回这笔钱；', '2. 尽量冻结收款账户里还剩下的钱；', c.med && '3. 启动MED（Mecanismo Especial de Devolução，巴西Pix的特别退款程序）；', `${c.med ? 4 : 3}. 告诉我受理编号和答复的期限。`, ...fim(c)]),
    plataforma: c => linhas([DE[c.situacao], c.conta && `我的账号：${c.conta}`, c.perfil && `对方的用户名或号码：${c.perfil}`, c.endereco && `网址：${c.endereco}`, c.quando && `时间：${c.quando}`, '', '请贵平台：', ...({
      'conta-tomada': ['1. 恢复我的登录，并让已经登录的设备全部退出；', '2. 撤销对邮箱、电话或密码的改动；', '3. 为警方保留记录；'],
      'video-falso': ['1. 把使用了我的照片、视频或声音的这个内容下架；', '2. 阻止它再次被发布；', '3. 为警方保留记录；'],
      'odio-coordenado': ['1. 审查相关的内容和账号；', '2. 删除违反平台规定的内容；', '3. 为警方保留记录；']
    }[c.situacao] ?? ['1. 紧急审查威胁我的这个账号；', '2. 阻止它联系我，也阻止它发布关于我的任何内容；', '3. 为警方保留记录；']), '4. 书面答复我，并提供受理编号。', ...fim(c)]),
    operadora: c => linhas([c.situacao === 'aparelho' ? '我的手机被偷或被抢了，SIM卡就在里面。' : '我的一个账号被人盗用了，我想保护我的手机号码。', c.numero && `我的手机号码：${c.numero}`, c.quando && `时间：${c.quando}`, '', '请贵公司：', c.situacao === 'aparelho' ? '1. 立即给这个号码挂失停机，停用SIM卡；' : '1. 告诉我，这个号码有没有被换卡、补卡或转走；', '2. 我本人没有到场时，不要办理换卡或补卡；', '3. 告诉我受理编号。', ...fim(c)]),
    policia: c => linhas(['事情经过，请登记', `写于${c.hoje}。`, '', DE[c.situacao], c.quando && `时间：${c.quando}`, c.lugar && `地点：${c.lugar}`, c.plataformaNome && `在哪个App或网站：${c.plataformaNome}`, c.perfil && `对方的用户名或号码：${c.perfil}`, c.endereco && `网页的网址：${c.endereco}`, c.valor && `付款金额：${c.valor}`, c.meioNome && `付款方式：${c.meioNome}`, c.recebeu && `收款人：${c.recebeu}`, ...(conta(c) || []), '', '请登记这份说明，告诉我受理编号，并说明下一步该怎么做。', ...fim(c)])
  },
  casa: {
    chamada: '等OpenPOL开门以后', chamadaFrase: '将来有一天，OpenPOL也许能替你做这件事。看看那会是什么样。', chamadaBotao: '看演示',
    titulo: l => `我可以替你联系${l}吗？`, quem: { banco: '银行', plataforma: '平台', operadora: '运营商', policia: '警方' }, selo: '演示。什么都不会从这里发出去。', frase: '只需要授权一次。你会看到，到时候什么内容会发给谁。不想发的，取消勾选就行。',
    perto: '如果做这件事的是你身边的人，一开始什么都不会勾选。到时候，每一份请求都要你同意，才会发出去。在不合适的时候告诉警察，可能会让危险变大。',
    iria: '到时候会发的', naoIria: '到时候不会发的', autorizar: '授权', nenhum: '请至少勾选一个。', volta: '回到我的请求', texto: '看到时候会发的文字',
    vai: { banco: '金额、日期和收款人。你的名字和联系方式。', bancoAparelho: '设备被拿走的日期。你的名字和联系方式。', plataforma: '网址或对方的用户名，还有发生了什么。你的名字和联系方式。', operadora: '你的手机号码和日期。你的名字和联系方式。', policia: '整份说明，包括你自己写的话，还有到时候由你挑选的证据。你的名字和联系方式。' },
    fica: { banco: '你用自己的话写的内容。', plataforma: '你用自己的话写的内容，还有银行信息。', operadora: '你用自己的话写的内容。', policia: '密码、验证码、私密照片或视频。不会有人向你要这些。' },
    provas: ['证据', '如果OpenPOL已经开门，你就可以加上这些：威胁人或伤害人的那个人的照片或视频（不是私密的）、对方的头像、录音、号码、付款记录、地址、车牌号或纸条。到时候，这些只会交给负责调查的人。', '未满18岁的人的私密照片或视频，绝不能加进来。OpenPOL不能接收，其他任何人也不能接收：只有警察可以收集。今天，这个页面不接收任何文件。'],
    feito: '这只是一次演示。', feitoFrase: l => `什么都没有从这里发出去。如果OpenPOL已经开门，你的授权就会用在这些地方：${l}。`, depois: ['到时候，每份文字发出去之前，你都会先看一遍。', '到时候，还没有发出去的，你可以收回。', '到时候，每个答复和每个期限，都会显示在你的案子里。'], hoje: '今天，要由你自己发送。文字已经写好了。'
  }
};
