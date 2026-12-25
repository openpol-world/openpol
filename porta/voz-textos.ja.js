// What the Station says about the voice of NeoCOP before the yes. Shown only with his voice on (porta/neocop.js).
export default {
  sigla: 'ja',
  aviso: '声で会話するとき、NeoCOPの声はElevenLabsという会社が作ります。この会社は答えの文章だけを受け取り、保存します。その文章に、あなたが話したことがくり返されることがあります。',
  fala: 'これからあなたが話す相手は、AIです。あなたが話したことは、Anthropicという会社に送られます。私の声は、ElevenLabsという会社が作っています。読むほうがよければ、「読むだけ」と言ってください。',
  soLer: '同意して、読むだけにする', nota: 'NeoCOPの声はElevenLabsが作っています。',
  // The answer to the consent, in lower case and with Latin accents removed. daVoz: it is about the voice. soLe: a clear request to only read, always with a word such as only, rather or without: “I want to read” may be about this notice. nega: a no
  daVoz: /[声音読聞聴黙]|よむ|よみ|こえ|文字|文章|画面|テキスト|ボイス|サウンド|オーディオ|ミュート|イレブン|(?<!シミュレーション.*)見|eleven|\b(?:voice|read|audio|sound|text)/,
  soLe: /^(?=[^]*(?:だけ|文字で|のみ|ほう|方が|なし|無し|抜き|なく))[^]*(?:^(?!.*(?:読んで|読み上げて|先に|まず|なぜ|なんで|どうして|って何|どういう|だけ(?:じゃ|では|だと)|(?:読む|文字)(?:の|だけ)[^、。]{0,4}(?:難し|疲れ|つら|大変|苦手)))[^]*(?:(?:読む|よむ|文字|テキスト)の?(?:だけ|のみ)|(?:読む|よむ|文字|テキスト)の?(?:ほう|方)?が(?:いい|良い|よい|好き|楽|助かる)|自分で読(?:む|みます)|読みたい|(?:文字|テキスト)で(?:お願い|いい|読)|(?:声|音|ボイス|読み上げ)(?:は|を)?(?:なし|無し|抜き|オフ|消)|無音|ミュートで))/,
  nega: /(?<!問題|かまわ|構わ|間違い)ない|(?<!問題あり|かまい|構い|すみ)ません|いいえ|いえ|いや|イヤ|嫌|やだ|だめ|ダメ|駄目|無理|やめ|違|\bno\b/
};
