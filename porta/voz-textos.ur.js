// What the Station says about the voice of NeoCOP before the yes. Shown only with his voice on (porta/neocop.js).
export default {
  sigla: 'ur',
  aviso: 'بول کر بات کرتے وقت NeoCOP کی آواز ElevenLabs بناتی ہے۔ اس کمپنی کو صرف جواب کی تحریر ملتی ہے، اور وہ اسے اپنے پاس رکھتی ہے۔ اس تحریر میں آپ کی بتائی کوئی بات دہرائی جا سکتی ہے۔',
  fala: 'اب آپ کی بات ایک اے آئی سے ہوگی۔ آپ کی کہی ہر بات Anthropic کمپنی کے پاس جائے گی۔ میری آواز ElevenLabs کمپنی بناتی ہے۔ اگر پڑھنا بہتر لگے تو کہیے: صرف پڑھنا ہے۔',
  soLer: 'منظور ہے، مگر صرف پڑھنا ہے', nota: 'NeoCOP کی آواز ElevenLabs بناتی ہے۔',
  // The answer to the consent, in lower case and with Latin accents removed. daVoz: it is about the voice. soLe: a clear request to only read, always with a word such as only, rather or without: “I want to read” may be about this notice. nega: a no
  daVoz: /[آا]واز|پ[ڑر][ھهہ]|سن|سماعت|[آا]ڈیو|ساؤنڈ|وائس|متن|تحریر|لکھ|ٹیکسٹ|خاموش|چپ|(?<!مشق )دیکھ|الیون|ایلیون|eleven|\b(?:a+[wv]a+[zj]|pad|parh|sun|voice|read|audio|sound|text)/,
  soLe: /^(?=[^]*(?:صرف|فقط|بس|ب[ھہه]تر|پسند|بغیر|بنا |\b(?:sirf|bas|only|just|bina)\b))[^]*(?:^(?![^]*(?:پہلے|سنا(?!ئی)|کیوں|مطلب|شروع|پ[ڑر][ھهہ]\S* (?:\S+ )?(?:مشکل|دقت|تکلیف|پریشانی)|pa?eh?le|suna|kyu|kyo|mushkil))[^]*(?:(?:صرف|فقط|بس)(?: (?!آپ|تم|تو)\S+)? پ[ڑر][ھهہ](?:نا|نی|نے|وں)|پ[ڑر][ھهہ]نا (?:چاہ(?!ی)|پسند|[ہھه]ی|بہتر|اچھا|زیادہ (?:اچھا|بہتر))|خود (?:ہی )?پ[ڑر][ھهہ] ?(?:نا|لوں|وں)|(?:بغ[یي]ر|بنا) (?:[آا]واز|آڈیو)|(?:[آا]واز|آڈیو) [کك]ے (?:بغ[یي]ر|بنا)|(?:صرف|فقط|بس) (?:متن|ٹیکسٹ)|\b(?:sirf|bas|only)(?: (?!aap|tum)\S+)? (?:pad+h?|parh)(?:na|ne|u)|\b(?:bina|baghair) a+[wv]a+[zj]|\ba+[wv]a+[zj] ke (?:bina|baghair)))/,
  nega: /(?<!کوئی بات )ن[ہھه][یيى]|(?:^|[\s،۔])(?:مت|ن[ہھه]|نا|نو)(?=$|[\s،۔.!؟?])|\b(?:nah?i\w*|mat|na|no)\b/
};
