// The seven missions up front, in Japanese: anyone can do them, and each one says why. The technical ones live in frentes.ja.js.
// vai: the page where it starts. A mission appears only when its page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: '今日から始められる、7つのミッション', p: '誰にでもできます。プログラミングの知識はいりません。', pegar: 'このミッションをやりたい',
  lista: [
    { id: 'fo1', icone: 'forja', nome: '私たちのAIに教える', p: 'こわい思いをしている人がたずねそうなことと、あなたが返してほしかった答えを書いてください。AIは、そういう会話を何千と読んで学びます。中身はすべて作り話です。誰かの本当の痛みを、さらさないためです。', vai: 'casa/#fo1', ver: '鍛冶場を見る', forma: true },
    { id: 'tranca', icone: 'busca', nome: '錠をひとつ、かける', p: '未解決事件をひとつ選び、責任を取らされた人がいるかどうかを、出典つきで調べてください。誰も責任を取らされないかぎり、ケースは終わりません。', vai: 'casos/', ver: '事件を見る', forma: true },
    { id: 'cartas', icone: 'pericia', nome: '手紙を解読する', p: 'ラボの謎を解いてください。6つ目の質問は、あるのか？あなたの名前が、ケースに残ります。', vai: 'carceragem/laboratorio/', ver: 'ラボに入る' },
    { id: 'falta', icone: 'vigia', nome: '足りないひとつを見つける', p: 'あなたの国や、あなたの言葉が話されている場所で、逃げたAI。誰も届け出なければ、誰も責任を問われません。', vai: 'entregue/', ver: 'AIを引き渡す' },
    { id: 'amanha', icone: 'prazo', nome: '次の犯罪を想像する', p: '「明日の事件」をひとつ、止める方法と一緒に書いてください。犯罪に先回りするためです。', vai: 'amanha/', ver: '例を見る', forma: true },
    { id: 'gu1', icone: 'guarda', nome: '私たちのAIをだます', p: '詐欺の手口を考えて、AIの目をすりぬけてみてください。すりぬけた手口は、どれもAIの教材になります。', vai: 'casa/#gu1', ver: 'スパイ対策部を見る', forma: true },
    { id: 'vo4', icone: 'historia', nome: '私たちの物語をひとつ撮る', p: 'できあがった台本を選んで、撮影して、自分の名前で公開してください。よくできた物語は、注意書きの届かないところまで届きます。', vai: 'videos/#filmar', ver: '台本を見る', forma: true }
  ]
};
