// The SOS sentences. The list keys are the situation and destination names in situacoes: do not change them.
export default {
  aviso: 'これは見本です。まだ相談は受け付けていません。', real: '今、本当に起きています', selo: 'シミュレーション',
  titulo: '何が起きていますか？', dica: 'ひとことで大丈夫です。書いたことは、この端末の中だけに残ります。パスワードは書かないでください。', agir: 'どうすればいいかを見る', vazio: 'ひとこと書くか、下のボタンを押してください。',
  falar: '声で話す', ouvindo: '聞いています。押すと止まります', ou: 'または、いちばん近いものを押してください',
  // Risk to life, children and violence are shown first and connect to the official contact, with no simulation in between
  riscos: { perigo: '今、身の危険がある', crianca: '子どもや未成年が関わっている', abuso: '暴力や性暴力を受けた', crise: 'つらくて、もう限界' },
  toques: { pagamento: '詐欺にお金を払った', 'conta-tomada': 'アカウントを乗っ取られた', chantagem: '脅されている', 'video-falso': '自分の画像を使われた', aparelho: 'スマホを盗られた', 'odio-coordenado': '差別で攻撃されている', perseguicao: 'つきまとわれている', 'sistema-parado': '店や会社が止まった', outro: 'ほかのこと' },
  perigo: 'いま、危険な状況ですか？', seguir: 'いいえ。SOSを続ける',
  vozFora: '「声で話す」を押すと、あなたの声がブラウザの会社を通ることがあります。文字で書けば、何もこの端末の外に出ません。', vozFalhou: '聞き取れませんでした。欄に文字で書けます。',
  entendi: nome => `「${nome}」ですね。`, trocar: 'これではない',
  textos: { titulo: 'そのまま使える文章（送るのはあなたです）', frase: 'この文章はあなたのものです。コピーして、自分で送ってください。', nomes: { banco: '銀行あて', plataforma: '運営会社あて', operadora: '携帯会社あて', autoridade: '警察あて' } },
  // Nothing here may sound as done: always in the future tense
  faremos: { titulo: '活動が始まったら、OpenPOLがあなたのためにすること', aviso: 'これはシミュレーションです。何も送っていません。あなたが書いたことは、誰にも届いていません。', caso: 'ケースを開く', provas: '証拠を整理する', equipe: 'チームを集める', pedidos: { banco: '銀行に異議を申し立てる。今はまだ、自分で銀行に電話する必要があります。', plataforma: '運営会社に依頼する', operadora: '携帯会社に依頼する', autoridade: '警察に伝える内容をまとめる' }, rastro: { pagamento: 'お金の流れを追う', 'conta-tomada': '侵入の手がかりを追う', chantagem: '脅しの手がかりを追う', 'video-falso': '画像の手がかりを追う', aparelho: '端末の手がかりを追う', 'odio-coordenado': '攻撃の手がかりを追う', perseguicao: '日ごとに手がかりを追う', 'sistema-parado': '攻撃の手がかりを追う', outro: '似たケースをさがす' } },
  dizer: { pagamento: { 0: '詐欺にあいました。この支払いに、今すぐ異議を申し立てたいです。受付番号を教えてください。' }, 'conta-tomada': { 1: 'アカウントを乗っ取られました。私の名前で何か届いても、お金を払わないでください。何も開かないでください。' }, aparelho: { 0: 'スマホを盗られました。私の口座に入れないように、今すぐ止めてください。', 1: 'スマホを盗られました。今すぐ回線を止めてください。' } },
  voce: { titulo: 'あなたにしかできないこと', conta: (n, t) => `${n}／${t}`, diga: 'こう言うか、このまま送ってください', ponte: '危機対策室を開く', feito: 'できました', depois: '今はしない', fim: '手順は、これで全部です。', fimFrase: 'OpenPOLでは、誰もあなたのケースを担当していません。受付番号を控えておき、実際に対応してくれる窓口と連絡を続けてください。', rever: '手順をもう一度見る' },
  andaria: { titulo: '例：あなたのケースの進み方', frase: 'もしOpenPOLの活動が始まっていたら、AIが手がかりを追い、チームの人がすべてを確かめることになります。', abrir: 'ケースの例を見る', dia: n => `${n}日目`, ver: n => `${n}日目を見る`, nota: '日数は例です。いつまでに終わるか、お金が戻るかは、約束できません。',
    dias: [[1, [['調べ役（AI）', '例：足どりを追い、手がかりをひとつずつ書きとめます。'], ['見守り人（人間）', '例：ケースを読み、最後まで見届けます。']]], [2, [['見張り役（AI）', '例：同じ手口のほかのケースをさがします。']]], [5, [['時計', '例：もし返事の期限が過ぎたら、返事が遅れている証拠をつけて、もう一度依頼を出します。']]], [8, [['見守り人（人間）', '例：証拠を確かめて、すべてを捜査機関に渡します。']]], [12, [['あなた', '例：終わったかどうかを、あなたが伝えます。そう言えるのは、あなただけです。']]]] },
  registro: { titulo: 'あなたのOpenPOL記録', frase: 'あなたが書いた内容のまとめです。この端末の中で作りました。誰にも届いていません。', ler: '記録を読む', guardar: 'この端末に保存', copiar: 'コピー', copiado: 'コピーしました' }
};
