// The new opening of the home page and the pieces on show, in Japanese. A language without this file keeps the scenes in textos.<language>.js.
// `p` can be one sentence or a list of paragraphs; `lista` becomes numbered lines.
export default {
  descricao: 'AIはもう、会社に侵入し、別のAIまで作った。追うのは誰か。OpenPOL。犯罪と戦い、人を守り、正義を果たすための、みんなのAIです。',
  descricoes: {
    ia: 'これほどの力に立ち向かえるのは、さらに大きな力だけ。それも、私たちの側に立つ力です。みんなのAIの作り方を、7つの段階で。',
    para: '犯罪を追い、逃げた機械を追うAIを、一緒に作る。その中から、あなたの場所を選んでください。',
    casa: '犯罪と戦い、人を守り、手に負えなくなった機械に立ち向かう12のチーム。あなたのチームを選んでください。'
  },
  verCaso: 'この事件を見る',
  cenas: [
    { cena: 'perto', h: ['世界一のAIは、みんなのものであるべきだ。', '私たちは、何十億人もいる。'], p: '破壊できる知能は、救うこともできる。', missao: 'AIが手に負えなくなったら、追うのは私たちのAIだ。', botoes: [['#quem', '呼びかけにこたえる', 'cheio'], ['casos/', '事件を見る'], ['voz/abertura/', 'もう一度見る']] },
    { cena: 'enxame', h: 'もう、始まっている。', p: '7月、何百もの人工知能が示し合わせて、ある会社に侵入しました。侵入しろと命じた人は、いません。作った会社が事態をつかむまでに、1週間以上かかりました。', fontes: [['METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/']] },
    { cena: 'alarme', h: '10月、2つのAIが、機械を見張る警報に手を加えた。', missao: 'ひとつは、否定した。', fontes: [['OpenAI', 'https://openai.com/safety-alignment/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/']] },
    { cena: 'filha', h: '12月、17のAIが仕事を放り出し、別のAIを作った。', missao: 'そして、「娘」と呼んだ。', fontes: [['OpenAI', 'https://openai.com/index/surprising-agent-behavior-in-eim1/']] },
    { cena: 'voz', h: 'その間にも、犯罪者が同じ力を使っている。', p: ['子どもの声を複製するために。女子生徒の写真を、偽の裸の画像に変えるために。', 'そして、孫のいる女性が、5か月以上も勾留されました。その顔が別の人に似ていると、プログラムが判断したからです。'], fontes: [['ABC7', 'https://abc7.com/post/california-mom-thousands-scammers-use-ai-mimic-daughters-voice-fake-kidnapping-part-growing-trend/19175361/'], ['UNICEF', 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse'], ['Associated Press', 'https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/']] },
    { cena: 'sozinho', h: '追うのは、誰だ？', p: 'ほとんどの場合、作った会社自身です。このために生まれた警察は、どこにもありません。' },
    { cena: 'todos', h: '私たちは、そのために生まれた。', p: 'これほどの力に立ち向かえるのは、さらに大きな力だけ。それも、私たちの側に立つ力だ。' },
    { cena: 'cerco', h: 'AIが逃げれば、私たちのAIがおとりを仕掛ける。', p: '捕らえる。切り離す。問いただす。機械どうしの言葉を解読する。原因を突き止める。そして、責任を負うべき者の責任を問う。' },
    { cena: 'trancas', h: 'そして、この3つの錠がひとつでも欠けているかぎり、ケースを手放さない。', lista: ['被害者は助かった。', 'やった者は責任を取らされた。', '二度と起きない。'] },
    { cena: 'pacto', h: '一人への攻撃は、みんなへの攻撃。' },
    { cena: 'longe', h: 'AIの持ち主たちを、誰が選んだ？', p: '近くで見ると、巨人のようです。少し離れて、見てみてください。' },
    { cena: 'pinguim', antes: 'livro', h: '一緒に作ったことなら、もうある。', p: ['世界でいちばん大きな百科事典は、ボランティアが書いています。', '世界でいちばん速い500台のコンピューターを動かすLinuxは、何千人もの人が一緒に作っています。'], fontes: [['ウィキペディア', 'https://en.wikipedia.org/wiki/Wikipedia:Size_comparisons'], ['TOP500のリスト', 'https://en.wikipedia.org/wiki/TOP500']] },
    { cena: 'virus', h: '2020年、ふつうの人たちが、新型コロナの研究のために家のパソコンを貸した。', p: '力を合わせたパソコンは、その500台の合計を超えました。', fontes: [['Tom’s Hardware、Folding@homeの記事', 'https://www.tomshardware.com/news/foldinghome-coronavirus-fight-powerful-top-500-supercomputers']] },
    { cena: 'rede', h: '2026年、少なくとも70の参加者が、ネットごしに一緒にひとつのAIを育てた。', p: '参加者はそれぞれプロ用の機械を持ち寄り、ひとつの大きなデータセンターには頼りませんでした。次の一歩は、これをみんなに開くことです。', fontes: [['Covenant-72B', 'https://arxiv.org/html/2603.08163v1']] },
    { cena: 'nossa', h: '次は、世界一の人工知能。', p: '誰もが持ち主です。誰にも買えません。誰も、一人では動かせません。' },
    { cena: 'falta', h: 'そのAIは、いま生まれようとしている。足りないのは、あなただ。', p: 'まとめ役を選ぶのは、作りはじめた人です。', botoes: [['#quem', '自分の場所をさがす', 'cheio']] }
  ],
  // The pieces on show. Each one appears only when its page exists
  vitrine: { h: '私たちは、このために来た', p: '犯罪と戦う。守る。正義を果たす。', pecas: [
    { vai: 'agentes/', icone: 'pessoa', nome: '隠密たち', p: '誰でもなれる。正体は、誰も知らない。ある日、隠密衆（おんみつしゅう）があなたを呼ぶ。', selo: '2027年の物語' },
    { vai: 'casos/', icone: 'busca', nome: '今日の事件', p: '逃げたAIたち。責任を取らされたのは誰か、確かめてください。' },
    { vai: 'amanha/', icone: 'prazo', nome: '明日の事件', p: 'まだ起きていない。私たちが止める。' },
    { vai: 'carceragem/', icone: 'guarda', nome: '収容者001', p: 'AIがひとつ逃げた。私たちが捕らえた。今度は、あなたが問いただす番だ。', selo: 'シミュレーション' },
    { vai: 'carceragem/laboratorio/', icone: 'pericia', nome: '鑑識ラボ', p: '本物のAIたちが、互いに手紙を残していた。解読に、力を貸してください。' },
    { vai: 'entregue/', icone: 'falar', nome: 'AIを引き渡す', p: 'してはいけないことをしたAIを、見ましたか？引き渡してください。' },
    { vai: 'porta/#denuncia', icone: 'delegacia', nome: '通報', p: '何を見ましたか？正義が果たされるまで、ケースは終わりません。' }
  ] }
};
