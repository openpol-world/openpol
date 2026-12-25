// The SOS sentences, in Simplified Chinese. The list keys are the situations and destinations in situacoes.pt.js: do not change them.
export default {
  aviso: '演示。我们现在还不能处理案子。', real: '这是真的，现在正在发生', selo: '模拟',
  titulo: '出了什么事？', dica: '写一句话就够。只留在这台设备上。不要写密码。', agir: '看看该怎么做', vazio: '写一句话，或者点下面的按钮。',
  falar: '语音输入', ouvindo: '正在听。点一下就停', ou: '或者点最像的那一个',
  // Risk to life, children or violence go first and lead directly to the official contact, with no simulation in between
  riscos: { perigo: '我现在有危险', crianca: '事情和未成年人有关', abuso: '我遭到了暴力、虐待或侵犯', crise: '我撑不下去了' },
  toques: { pagamento: '我被骗钱了', 'conta-tomada': '我的账号被盗了', chantagem: '有人威胁我', 'video-falso': '有人盗用我的照片或视频', aparelho: '我的手机被偷被抢了', 'odio-coordenado': '我们这群人被围攻', perseguicao: '有人一直跟踪骚扰我', 'sistema-parado': '我的生意停摆了', outro: '别的事' },
  perigo: '你现在有危险吗？', seguir: '没有。继续使用 SOS',
  vozFora: '如果你点“语音输入”，你的声音可能会经过浏览器公司。打字的话，任何内容都不会离开这台设备。', vozFalhou: '没有听到你说话。你可以在框里打字。',
  entendi: nome => `“${nome}”。`, trocar: '不是这个',
  textos: { titulo: '写好的内容，由你自己发出去', frase: '这段话是你的。请你自己复制，自己发出去。', nomes: { banco: '给银行', plataforma: '给平台', operadora: '给运营商', autoridade: '给警方' } },
  // Nothing here may sound as done: always in the future tense
  faremos: { titulo: 'OpenPOL将来开门以后，会为你做的事', aviso: '这是模拟。什么都没有发出去，也没有人收到你写的内容。', caso: '会建立案子', provas: '会整理证据', equipe: '会召集团队', pedidos: { banco: '会向银行提出异议。现在，要由你自己打电话。', plataforma: '会向平台提出请求', operadora: '会向运营商提出请求', autoridade: '会准备给警方的说明' }, rastro: { pagamento: '会追查钱的去向', 'conta-tomada': '会追查入侵的线索', chantagem: '会追查威胁的线索', 'video-falso': '会追查图像的线索', aparelho: '会追查手机的线索', 'odio-coordenado': '会追查攻击的线索', perseguicao: '会一天一天追查线索', 'sistema-parado': '会追查攻击的线索', outro: '会查找相似的案子' } },
  dizer: { pagamento: { 0: '我被骗了。我现在就要对这笔付款提出异议。请告诉我受理编号。' }, 'conta-tomada': { 1: '我的账号被盗了。凡是用我的名义发来的东西，都不要打开。谁用我的名义要钱，都不要给。' }, aparelho: { 0: '我的手机被人拿走了。我现在就要冻结我的账户，不让别人登录。', 1: '我的手机被人拿走了。我现在就要给这个号码挂失停机。' } },
  voce: { titulo: '只有你能做的', conta: (n, t) => `第${n}步，共${t}步`, diga: '可以这样说，或者这样发', ponte: '打开危机应对室', feito: '做好了', depois: '先不做', fim: '步骤就是这些。', fimFrase: 'OpenPOL没有人在处理你的案子。请保存好受理编号，继续联系真正能受理的机构。', rever: '再看一遍步骤' },
  andaria: { titulo: '举例：你的案子会这样推进', frase: '如果OpenPOL已经开门，AI会顺着线索查，团队里会有一个人核对每一样东西。', abrir: '看一个案子的例子', dia: n => `第${n}天`, ver: n => `看第${n}天`, nota: '天数只是例子。我们不承诺期限，也不承诺能把钱追回来。',
    dias: [[1, [['侦探（AI）', '示例：会顺着痕迹查下去，记下每一条线索。'], ['守望者，是真人', '示例：会看这个案子，一直跟到最后。']]], [2, [['瞭望（AI）', '示例：会去找攻击手法一样的其他案子。']]], [5, [['计时器', '示例：如果答复的期限过了，请求会再发一次，附上对方拖延的证据。']]], [8, [['守望者，是真人', '示例：会核对证据，全部交给执法部门。']]], [12, [['你', '示例：会由你来说事情有没有结束。这句话，只有你能说。']]]] },
  registro: { titulo: '你的OpenPOL记录', frase: '这是你所写内容的摘要，在这台设备上生成。没有人收到它。', ler: '查看记录', guardar: '存到这台设备', copiar: '复制', copiado: '已复制' }
};
