// What the Station says about the voice of NeoCOP before the yes. Shown only with his voice on (porta/neocop.js).
export default {
  sigla: 'id',
  aviso: 'Saat bicara langsung, ElevenLabs membuat suara NeoCOP. Mereka hanya menerima teks jawabannya, dan menyimpannya. Teks itu bisa mengulang sesuatu yang kamu ceritakan.',
  fala: 'Kamu akan bicara dengan AI. Yang kamu katakan dikirim ke Anthropic. Suaraku dibuat oleh ElevenLabs. Kalau kamu lebih suka membaca sendiri, bilang: baca saja.',
  soLer: 'Aku setuju, tapi mau baca saja', nota: 'Suara NeoCOP dibuat oleh ElevenLabs.',
  // The answer to the consent, in lower case and with Latin accents removed. daVoz: it is about the voice. soLe: a clear request to only read, always with a word such as only, rather or without: “I want to read” may be about this notice. nega: a no
  daVoz: /\b(?:suara\w*|\w*baca\w*|\w*deng[ae]r\w*|eleven\w*|11 ?labs?|audio\w*|bunyi\w*|teks\w*|tulisan\w*|hening|bisu)\b/,
  soLe: /^(?=[^]*(?:\b(?:saja|aja|sj|doang|cuma|cuman|hanya|cukup|lebih|mending|tanpa)\b))[^]*(?:^(?![^]*\b(?:kenapa|mengapa|(?:dan|sambil|atau) (?:juga )?\w*deng[ae]r\w*|(?:kamu|kau|anda|lu)(?: \w+){0,3} (?:mem)?baca|(?:mem)?baca(?:nya)? (?:(?:saja|aja) )?(?:dulu|lagi|apa|pesan\w*|cerita\w*|syarat\w*|aturan\w*|kebijakan\w*))\b)[^]*(?:\b(?:mem|ku)?baca(?:nya)? (?:saja|aja|sj|doang|doank|sendiri)\b|\b(?:cuman?|hanya|cukup|lebih suka|lebih baik|mending\w*|pilih|mau|ingin|pengen|pengin)(?: (?:mau|ingin|pengen|cuma|hanya|aku|saya))* (?:mem)?baca(?:nya)?\b|\b(?:teks|tulisan)(?:nya)? (?:saja|aja|doang)\b|\b(?:cuma|hanya) (?:teks|tulisan)|\btanpa (?:suara|audio|bunyi)\w*))/,
  nega: /\b(?:tidak|tdk|tak|gak|ga|gk|nggak|ngga|enggak|engga|kagak|jangan|jgn|bukan|belum)\b/
};
