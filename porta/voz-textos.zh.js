// What the Station says about the voice of NeoCOP before the yes. Shown only with his voice on (porta/neocop.js).
export default {
  sigla: 'zh',
  aviso: '直接对话时，NeoCOP的声音由ElevenLabs生成。这家公司只会收到回答的文字，并且会保存下来。这些文字里可能会重复你说过的内容。',
  fala: '接下来，你会和一个AI对话。你说的话会发给Anthropic公司。我的声音由ElevenLabs公司生成。如果你更想看文字，请说：只看文字。',
  soLer: '我同意，但只想看文字', nota: 'NeoCOP的声音由ElevenLabs生成。',
  // The answer to the consent, in lower case and with Latin accents removed. daVoz: it is about the voice. soLe: a clear request to only read, always with a word such as only, rather or without: “I want to read” may be about this notice. nega: a no
  daVoz: /[声聲音读讀听聽念]|看(?!.*模[拟擬])|文字|文本|字幕|打字|eleven|\b(?:voice|read|audio|sound|text)/,
  soLe: /^(?=[^]*(?:[只光仅僅就更無无关關静靜]|宁愿|还是|還是|不出声))[^]*(?:^(?!.*(?:[听聽念]|[读讀][给給]|出[来來声聲]|先[看读讀]|[为為]什[么麼]|什[么麼]|要我|[让讓]我|[看读讀](?:文字|字)?(?:太|很|好|有点)?(?:累|[难難])|文字(?:说明|說明|内容|条款)))[^]*(?:(?:只|就|光|仅|宁愿|宁可|更想|更愿意|更喜欢|还是|想|要)(?:是|想|要|用|能|需要)*(?:看|[读讀]|阅读)(?:文字|字|文本)|(?:只|光|仅)(?:是|想|要|用|能|需要)*(?:看|[读讀]|阅读)(?:就(?:行|好|可以)了?|吧|了)?(?=$|[\s，。！,.!])|(?:只|光|仅)(?:要|用|想要|需要)?(?:文字|文本)|(?:看字|文字)(?:就(?:行|好|可以)|吧)|(?:无|[关關]掉?|[关關][闭閉])(?:[声聲]音|[语語]音)|(?:[声聲]音|[语語]音)[关關](?:掉|了|[闭閉])|[静靜]音))/,
  nega: /不(?![错錯]|好意思)|(?<![特区分个])[别別](?!的)|[没沒](?!有?[问問][题題]|[关關][系係]|事|[错錯])|未|勿|甭|拒[绝絕]|\bno\b/
};
