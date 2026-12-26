// Later pages and pieces, in Simplified Chinese: anonymity, contacts, sharing and the ways to give.
const FRASE = '世界上最强的AI正在诞生，它是你的，掌控它的是咱们所有人！';
import { PAISES_NA_LISTA } from '../modulos/quantos.js';
export default {
  lang: 'zh-Hans',
  menu: [['perguntas/', '问答']],
  rodape: [['anonimos/', '我们为什么匿名'], ['perguntas/', '问答'], ['oficial/', '怎样认出真正的OpenPOL']],
  golpeAberto: '要捐款，只在这个网站上捐。通过消息、视频或个人主页发来的地址，都是骗局。',
  moeda: ['自己的币，自己的代币，绝不发行。', 'OpenPOL没有这些东西，以后也绝不会有。谁打着我们的旗号向你推销，谁就是骗子。'],
  correio: '我们唯一的邮箱是{email}。我们绝不会发消息向你要钱、密码或验证码。',
  anonimos: {
    titulo: '我们为什么匿名', descricao: '我们是五个人，选择了不署名。代码、资金和每个决定，都是公开的。',
    h: '你们是谁？', p: '这个问题问得有道理。',
    abre: '我们是五个人，来自三个大洲，彼此都认识。一起做过很多东西，也各自做过很多。这一次，我们选择不署名。',
    porques: [
      ['因为这件事不能有老板。', '一个项目有了一张脸，就会离不开那张脸。OpenPOL要比我们更大，也要在我们离开以后继续下去。'],
      ['因为谁跟犯罪、仇恨和权势较劲，谁就会成为靶子。', '家人也一样。'],
      ['因为你不需要相信我们。', '你可以自己查。']
    ],
    segue: ['我们没有公开的，只有名字。代码、资金和每个决定都是公开的。我们管事的时间也有终点：议事会选出来以后，我们就交出钥匙。', '匿名，不等于能躲开法律，也不等于不用为自己做的事负责。', '别跟着五个陌生人走。先查查我们做的东西，再来接替我们。'],
    fecha: ['OpenPOL是谁做的？', '如果做成了，答案会是：全世界。'],
    botoes: [['casa/', '去查查我们做的东西', 'cheio'], ['plano/#4', '看看钥匙怎么交接']]
  },
  contatos: { titulo: '官方联系方式', descricao: `万一你在网上被骗，或受到攻击，该打哪个电话，该打开哪个网站。一共${PAISES_NA_LISTA}个国家，每个联系方式都写明来源和日期。`, h: '先存好，别等要用时才找', p: '这些服务不属于OpenPOL，现在就能用。每个联系方式，我们都在官方页面上读过。', site: 'OpenPOL的网址' },
  levar: {
    h: '把它带给一个人', p: '发给一个合适的人，比发一条动态更有用。', campo: '要发的内容。想怎么改都行。', mandar: '发给一个人', copiar: '复制', copiado: '已复制。打开和对方的聊天，粘贴就行。', mais: '更多', semEndereco: '项目公开那天，网址会放在这里。', nova: '在新标签页打开',
    contatos: ['先存好，别等要用时才找', '把官方联系方式发给一个人。只会发这些：你在这个房间里写的内容，只留在你这里。'],
    mensagens: {
      inicio: FRASE, anonimos: FRASE, sala: FRASE,
      para: `${FRASE}我一下就想到了你：这里正缺一个有你这种本事的人。`,
      plano: FRASE,
      casa: `${FRASE}我看到一项任务，特别适合你，花不了多少时间。`,
      doar: `${FRASE}钱进了多少，出了多少，在这里都看得到。`,
      contatos: `先存好，别等要用时才找：万一你在网上被骗，或受到攻击，该找谁，这里都有。${FRASE}`,
      perguntas: `${FRASE}那些不好回答的问题，这里都回答了。`,
      oficial: `${FRASE}看到任何叫OpenPOL的页面，先别急着信，来这里核对一下。`,
      filme: `${FRASE}一定要看到最后。只有几分钟，最后一段要靠你。`
    }
  },
  doacao: {
    h: '选一种适合你的办法',
    bitcoin: ['我已经有比特币', '发送到这个地址。发送之前，先核对地址的开头和结尾：发错了，就拿不回来。'],
    cartao: ['我只有银行卡', ['先建一个你自己的比特币钱包。钱包有一组助记词，知道这些词的人就能打开它，所以只能你自己知道。不要给任何人看，也不要给我们看。', '用银行卡买比特币，存进你自己的钱包。卖比特币的公司会收手续费，也可能要你出示证件。', '再从你的钱包，发送到下面的地址。先核对地址的开头和结尾：发错了，就拿不回来。'], '买的时候，钱包地址要填你自己的，不要填我们的。有些公司禁止买的人填别人的钱包。'],
    fontes: [['Ramp的条款', 'https://rampnetwork.com/terms-of-service'], ['Transak的条款', 'https://transak.com/terms-of-service']],
    outras: ['我有数字美元，或者别的加密货币', '请用我们在NOWPayments上的页面。身在美国、欧盟、英国、阿联酋和俄罗斯的人用不了。', '打开页面'],
    dolar: (valor, quando) => `大约${valor}美元，按${quando}的价格计算。`, esperando: v => `还在确认：${v}。确认以后，才会算进总数。`, decisao: '查看这个决定', conta: '自己重新算一遍'
  }
};
