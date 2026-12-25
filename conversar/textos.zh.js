// AI conversation sentences, in Chinese. What is said leaves the device: never write "stays only on this device" in this file.
export default {
  convite: { botao: '现在就聊', frase: 'AI会听你说，并告诉你谁能帮忙。它不是真人，对话内容会离开这台设备。' },
  faixa: '你正在和AI对话。OpenPOL现在还不能处理案子。',
  falar: '说话', escrever: '打字', perigo: '我现在有危险', voltar: '返回', delegacia: '打开OpenPOL的派出所',
  abrindo: '正在查看对话是否开放。如果有危险，请马上打电话。',
  aceite: {
    titulo: '你将要和AI对话，不是和真人对话。',
    itens: [
      'OpenPOL刚刚起步，现在还不能处理案子。',
      {
        frase: '你说的话会发送到Anthropic，也就是制作AI“Claude”的公司。这家公司最多保存30天，有些情况下会保存好几年。这家公司不会用这些内容来训练AI。',
        ver: '查看保存期限',
        prazos: ['如果Anthropic的安全系统标记了这次对话，对话最多保存2年，安全评分（不含对话内容）最多保存7年。', '如果法律要求，或者为了打击滥用行为，可能会保存更久。'],
        pagina: '在Anthropic的页面上阅读（英文）'
      },
      '如果你用语音，声音可能会经过你的浏览器公司。',
      '不要说出姓名、证件号码或密码。'
    ],
    idade: '只供18岁及以上的人使用。', menor: '如果你还不到18岁，请点这里',
    aceita: '点“说话”或“打字”，就表示你同意以上内容。', semVoz: '这个浏览器不能听你说话。你可以打字。'
  },
  oi: '你好。我是AI。发生了什么事？用你自己的话说就好。',
  estados: { ouvindo: '我在听', pensando: '我在想', falando: '我在说', respondendo: '我在回答', escrita: '你可以打字', mudo: '已静音。我听不到你。', fim: '对话已结束' },
  voce: '你', ia: 'AI', antes: '前面说过的话',
  demora: '回答有点慢。如果有危险，不要等我。',
  controles: '对话控制', calar: '停止说话', parar: '停止回答', mudo: '静音', ouvir: '打开麦克风', apagar: '离开并清除',
  caixa: '说说发生了什么', enviar: '发送', vazio: '请先写一句话。',
  cartao: { passo: '现在就做这件事', passos: '按这个顺序做', contatos: '谁能帮忙', leia: '你的屏幕上有：', site: '请点按钮打开网站' },
  urgente: '如果现在有危险，请打电话',
  vozDesligada: '我关掉了声音，以免引起别人注意。', discreta: '如果有人来了，点“快速离开”。',
  semFala: '这台设备没有你这种语言的语音。回答会以文字留在这里。',
  voz: { 'sem-ouvido': '这个浏览器不能听你说话。你可以打字。', 'sem-licenca': '语音没有打开。你可以打字。', microfone: '这个页面不能使用麦克风。你可以打字。', lingua: '这台设备听不懂你的语言。你可以打字。', rede: '网络断了，我没听到你说话。你可以打字。', silencio: '有一会儿没听到声音了。点“打开麦克风”，或者打字。' },
  falhas: { fechada: '和AI的对话现在没有开放。晚些时候会再开放。', demora: '回答用的时间太长了。', rede: '网络连接失败。', cortada: '回答说到一半就停了。', recusa: 'AI没能回答这个。', longa: '太长了。请用更少的字说。', ritmo: '现在有很多人在对话。请等一分钟。', cheia: '现在有很多人在对话。请等一分钟。', limite: '对话已经达到最大长度。', encerrada: '这次对话已经结束了。', outra: 'AI没有回答。' },
  rede: '这些联系方式仍然有效：', tentar: '再试一次', recomecar: '重新开始一次对话',
  crianca: '和AI的对话就到这里了，希望你好好的。接下来由真人来帮忙：',
  menor: '你能来，真好', menorFrase: 'AI只给成年人用，但是有真人可以听你说。你没有做错任何事。',
  ligue: '现在就打电话', ligueFrase: '接听电话的，不是OpenPOL的人。',
  saiu: { titulo: '已从这个屏幕上清除', frase: '对话已经不在这个屏幕上了，OpenPOL什么都没有保存。已经发送的内容，可能会在Anthropic最多保存30天，有些情况下会保存好几年。浏览器仍然记得你打开过这个页面。' }
};
