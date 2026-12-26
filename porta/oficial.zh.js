// How to recognize the real house, in Chinese. Addresses come from chamado/publicacao.js; never type one by hand here.
export default {
  titulo: '怎样认出真正的OpenPOL', descricao: '官方网址是什么，我们绝不会做什么，有人打着我们的旗号找你时该怎么办。', h: '怎样认出真正的OpenPOL', p: '可能有人用我们的名字来骗你。在这里核对一下。',
  endereco: { h: '唯一的官方网址', site: '网站', codigo: '代码', falta: '还没有公开。公开那天，网址会出现在这里。', nota: '谁都可以复制这个页面。请看浏览器顶部的网址，一个字母一个字母地核对。' },
  nunca: { h: '我们绝不会做的事', lista: ['我们绝不收费。帮忙不收费，追回钱或账号也不收费。', '我们绝不会给你打电话，也绝不会主动找任何人说要帮忙或者要钱。', '我们绝不会向你要密码、验证码或证件。', '在这个网站上和你聊天的角色NeoCOP绝不会给任何人打电话，绝不会要钱，也绝不会要密码。如果有个和他一模一样的声音这样做，那就是诈骗。'] },
  casos: { h: '我们现在不处理案子', p: '谁说自己代表OpenPOL在处理你的案子，谁就是骗子。' },
  aplicativo: { h: '应用', p: '我们还没有应用。在它正式推出之前，凡是用我们名字的应用，都是骗局。推出那天，网址会出现在这里。' },
  doar: { h: '捐款', p: '我们现在不收捐款。谁打着我们的旗号给你一个捐款地址或账户，谁就是骗子。', aberto: '要捐款，只从“出一份力”页面捐。那里的地址，和下面这个一模一样。发送之前先核对，发错了就拿不回来。', liga: ['doar/', '打开“出一份力”页面'] },
  // Only a profile the community controls goes here: [['Network name', 'https://…']]. Empty means none is official.
  redes: { h: '社交平台账号', p: '我们在任何社交平台上都没有账号。如果出现用我们名字的账号，那不是我们的。', cheia: '只有这些是官方账号。其他的都不是我们的。', lista: [] },
  golpe: { h: '有人打着我们的旗号找你？', lista: ['不要付钱，也不要把验证码、密码或证件发给对方。', '如果已经付了钱，马上给你的银行打电话，号码以银行卡上或银行App里的为准。', '把消息和对方的号码保存好。这些都是证据。'], liga: ['contatos/', '查看官方联系方式'] }
};
