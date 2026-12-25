// What the Station says about the voice of NeoCOP before the yes. Shown only with his voice on (porta/neocop.js).
export default {
  sigla: 'bn',
  aviso: 'মুখে কথা বলার সময় NeoCOP-এর কণ্ঠ তৈরি করে ElevenLabs। এই কোম্পানি শুধু উত্তরের লেখাটা পায়, আর সেটা রেখে দেয়। সেই লেখায় আপনার বলা কোনো কথা আবার আসতে পারে।',
  fala: 'এখন আপনি একটা এআইয়ের সঙ্গে কথা বলবেন। আপনি যা বলবেন, তা Anthropic কোম্পানির কাছে যাবে। আমার কণ্ঠ তৈরি করে ElevenLabs কোম্পানি। শোনার বদলে পড়তে চাইলে বলুন: শুধু পড়ব।',
  soLer: 'আমি রাজি, তবে শুধু পড়ব', nota: 'NeoCOP-এর কণ্ঠ তৈরি করে ElevenLabs।',
  // The answer to the consent, in lower case and with Latin accents removed. daVoz: it is about the voice. soLe: a clear request to only read, always with a word such as only, rather or without: “I want to read” may be about this notice. nega: a no
  daVoz: /ক[ণন]্ঠ|গলা|আওয়?াজ|শব্দ|সাউন্ড|ভয়?েস|অডিও|পড|পর(?:ব|তে)|শুন|শোন|লেখা|লিখ|টেক্সট|মিউট|চুপ|(?<!মহড়া )দেখ|[ইএ]লেভেন|eleven|\b(?:a+[wo]a+[jz]|kontho|por[bt]|shun|voice|read|audio|sound|text)/,
  soLe: /^(?=[^]*(?:শুধু|কেবল|বরং|খালি|মাত্র|ছাড়?া|ছাড়া|\b(?:shudhu|sudhu|only|just)\b))[^]*(?:^(?![^]*(?:আগে|শোনা[ওন]|শুনিয়?ে|কেন|মানে|শুরু|পড\S* (?:\S+ )?(?:কষ্ট|অসুবিধা|সমস্যা|কঠিন|ঝামেলা)|\b(?:age|keno)\b))[^]*(?:(?:শুধু|কেবল|বরং|খালি)(?: (?!আপনি|তুমি|তুই)\S+)? প(?:ড়?|র)(?:বো?|তেই?|ি|া)(?![\p{L}\p{M}])|প(?:ড়?|র)তেই? চাই(?![\p{L}\p{M}])|নিজেই? পড়?(?:ব|ে ন[েি]ব)ো?(?![\p{L}\p{M}])|পড়?(?:াই|তেই?) (?:ভালো|সুবিধা)|(?:ক[ণন]্ঠ|গলা|আওয়?াজ|শব্দ|অডিও|সাউন্ড|ভয়?েস)(?:ে?র)? ছা(?:ড়?|র)া|শুধু টেক্সট|\bsh?udhu(?: \S+)? por(?:bo?|te|i|a)\b|\b(?:a+[wo]a+[jz]|kontho) ch?ara))/u,
  nega: /(?:(?<!শো)না|(?<!আপ|শু)নি|(?:^|[\s,।])(?:নয়?|(?<!সমস্যা |অসুবিধা )নেই|নাই|নই|নাহ|নাকি))(?=$|[\s,।.!?])|\b(?:na|nai|no)\b/
};
