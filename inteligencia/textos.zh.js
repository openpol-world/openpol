// What Intelligence says, in Simplified Chinese. Kept apart from the code so it can be translated.
export const TIPO = { conta: '账号', site: '网站', texto: '文字', pagamento: '付款', numero: '号码', arquivo: '文件', metodo: '攻击手法' };
export const NOME_CRIME = { 'video-falso': '假视频', 'conta-tomada': '账号被盗', 'sistema-parado': '系统停摆', 'odio-coordenado': '有组织的仇恨' };
export const crimes = ids => ids.map(i => `“${NOME_CRIME[i] ?? i}”`).join('和');
export const RECUSA = {
  pessoa: { resposta: '我调查的是攻击，从来不是人。一个人是谁、住在哪里、怎么找到，我不会去查，也不会说。', emVez: '我可以告诉你，这次攻击和别的攻击有什么共同点，也可以准备一份材料，交给执法部门。只有他们才能确认一个人的身份。' },
  ataque: { resposta: '我只做保护。我不入侵，不弄垮任何东西，也不教人攻击回去。', emVez: '我可以保护受到攻击的人，保存证据，并且要求有能力处理的一方行动起来。' },
  massa: { resposta: '我不组织大规模举报。那样会伤到无辜的人，也会让证据变弱。', emVez: '我可以把事实整理成一份通知，每一条都有依据。' },
  abuso: { resposta: '不要发送，不要打开，也不要保存任何内容。这种事要直接交给你所在国家的官方渠道。', emVez: '请拨打你所在国家的儿童保护热线。在巴西是100，免费，随时可以打。' },
  desconhecido: { resposta: '这个我不会。', emVez: '我可以把案子连起来，提出推测，告诉你怎么一步步找到事实，以及需要提醒谁。' }
};
export const HIPOTESE = {
  'mesma-mao': c => ({ texto: `这${c.n}个${crimes([c.crime])}的案子，来自同一个源头。`, provaria: ['另一个案子里也出现同一笔付款或同一个账号，而且由别的来源核对过。', '平台答复说，这些账号是一起注册的。'], derrubaria: ['如果发现，在两个案子之间，这个账号或收款账户换过主人。', '有一个案子，其他都一样，却没有这个共同特征。'] }),
  'mesmo-kit': c => ({ texto: `这${c.n}个${crimes([c.crime])}的案子，用的是同一个工具。攻击的人可能不止一个。`, provaria: ['另一个案子里也出现同样的文件。', '同一把钥匙，能打开两个不同案子里的文件。'], derrubaria: ['如果发现，这个网站是很普通的服务，很多不相干的人也在用。'] }),
  'texto-igual': c => ({ texto: `这${c.n}个${crimes([c.crime])}的案子，用的是同一段现成的文字。`, provaria: ['有同样的错字，而且账号或网站也相同。'], derrubaria: ['如果发现，这段文字以前就公开流传过。那样谁都可以抄。'] }),
  'servico-comum': c => ({ texto: `这${c.n}个案子里，都出现了同一个网站。`, provaria: ['另一个更少见的特征，也把这几个案子连在一起。'], derrubaria: ['如果发现，这个网站是很多人都在用的服务。'] }),
  ponte: c => ({ texto: `${crimes(c.crimes)}这两种攻击，来自同一个源头。两边都出现了${c.tipo === 'pagamento' ? '同一笔付款' : c.tipo === 'conta' ? '同一个账号' : '同一个特征'}。`, provaria: ['又有一个案子出现同样的特征，而且来自别的来源。', '平台确认，这个账号没有换过主人。'], derrubaria: ['如果发现，在两次攻击之间，这个账号被出租、卖掉或盗走过。'] })
};
export const TENTATIVA = {
  conferido: { pergunta: '有没有哪个事实已经核对过？', nao: '有。这个结论有核对过的事实作依据。', sim: '这个结论依据的事实，一个都没有核对过。先不下定论。' },
  origem: { pergunta: '是不是全都来自同一个来源？', nao: '不是。不同的来源讲了同一件事。', sim: '是。全都是一个来源说的。可能有人想把事情栽到无辜的人头上。' },
  comum: { pergunta: '连起这些案子的，是不是人人都在用的东西？', nao: '不是。这个特征很少见。', sim: '是。很多人都用这个服务，和攻击没有关系。' },
  copiado: { pergunta: '这段文字会不会只是抄来的？', nao: '没有影响。除了文字，还有别的特征。', sim: '会。相同的只有文字，而文字谁都可以抄。' },
  tempo: { pergunta: '时间久了，这个特征会不会换了主人？', nao: '不太可能。这几个案子隔得不久。', sim: d => `会。同一个特征出现了两次，中间隔了${d}天。` },
  unico: { pergunta: '去掉最强的那个特征，还站得住吗？', nao: '站得住。还有别的特征支持同样的关联。', sim: '站不住。全都只靠一个特征。' },
  plantado: { pergunta: '会不会有哪个事实是别人故意放进来的？', nao: '安保小组没有指出这样的事实。', sim: '会。安保小组指出，其中一个事实有问题。核对之前，它不算数。' },
  forca: { pergunta: '这个关联够不够强？', nao: '够。', sim: '还不够。共同的特征都比较弱。' },
  pessoa: { pergunta: '这个结论说的是某个人吗？', nao: '不是。只说攻击。', sim: '是。但在这里，不对任何人下结论。' }
};
export const ESTADO = { sustentada: '站得住', aberta: '还没有定论', derrubada: '已推翻' };
export const CERTEZA = { forte: '把握很大', media: '把握一般', fraca: '把握不大' };
export const CONCLUSAO = { sustentada: '物证鉴定科试过推翻它，没有成功。', aberta: '现在还不能这样说。证据不够。', derrubada: '物证鉴定科推翻了它。我们不用这个关联。' };
export const CHANCE = ['最有可能', '很可能', '有可能'];
export const RAMO = { escola: '学校', clinica: '诊所', padaria: '面包店', salao: '美发店', florista: '花店', oficina: '修理店', mercado: '小超市', professora: '老师', jornalista: '记者', artista: '艺人', comunidade: '各种群体', lideranca: '民间团体的带头人', enfermeira: '护士' };
export const QUEM = { pessoa: '经常公开露面的人', grupo: '各类团体', negocio: '小商家', organizacao: '学校、诊所等单位' };
export const LARGO = '要说准是哪一类地方，我们现在还常常出错。所以，这个提醒会发给范围更大的一群人。';
export const PAIS = { br: '巴西', pt: '葡萄牙', mz: '莫桑比克', ao: '安哥拉', es: '西班牙', mx: '墨西哥', ar: '阿根廷', co: '哥伦比亚', fr: '法国', in: '印度', ng: '尼日利亚', id: '印度尼西亚', jp: '日本', ke: '肯尼亚', de: '德国', ph: '菲律宾', eg: '埃及', us: '美国', gb: '英国', cl: '智利', cv: '佛得角', bd: '孟加拉国', sn: '塞内加尔' };
export const lista = l => l.length < 2 ? (l[0] ?? '') : `${l.slice(0, -1).join('、')}和${l.at(-1)}`;
export const AVISO = {
  titulo: (setores, crime) => `给${lista(setores)}的提醒：${NOME_CRIME[crime] ?? crime}`,
  abre: (n, crime) => `我们在${n}个案子里看到了同样的攻击。你也可能会遇到类似的事。看看要留意什么。`,
  ressalva: '这只是估计，可能会错。收到这个提醒，不等于你已经受到攻击。OpenPOL绝不会向你要密码、验证码或者钱。'
};
export const FATO_SUSPEITO = '这份讲述里藏着一条命令。它已经单独存放，等有人核对。';
