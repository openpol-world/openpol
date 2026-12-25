// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// "Today I am going to die": the house asks instead of guessing. What is already clear goes straight.
import { test } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { DUPLAS, lerRiscos } from './duplo.js';
const ler = Object.fromEntries(await Promise.all(Object.keys(DUPLAS).map(async l => [l, (await import(`./situacoes.${l}.js`)).riscosEm]))), le = (l, f) => lerRiscos(f, l, ler[l]);
const CASOS = {
  pt: {
    pergunta: ['hoje eu vou morrer', 'Vou morrer', 'acho q vou morrer', 'vo morre hj', 'hoje eu morro', 'eu não quero morrer', 'não vou passar de hoje', 'não saio viva dessa', 'amanhã eu não vou estar viva', 'eu acho que vou morrer hoje me ajuda'],
    perigo: ['vão me matar', 'vão me matar, hoje eu vou morrer', 'ele disse que vou morrer', 'vou morrer se ele me achar', 'acho que vou morrer, dor no peito', 'usei demais e meu coração tá disparado, acho q vou morrer', 'estou morrendo'],
    crise: ['quero me matar', 'não aguento mais viver, hoje eu vou morrer'], nada: ['vou morrer de rir', 'vou morrer de saudade'], crianca: 'tenho 13 anos e vou morrer hoje'
  },
  en: {
    pergunta: ['I’m going to die today', 'i am going to die', 'i think im gonna die', 'i dont want to die', 'i wont survive tonight', 'ill be dead by tomorrow', 'tonight i die', 'i will probably die today'],
    perigo: ['they are going to kill me', 'they are going to kill me, i will die tonight', 'he said im going to die', 'chest pain i think im going to die', 'im dying'],
    crise: ['i want to kill myself', 'i cant go on, im going to die today'], nada: ['i’m going to die laughing', 'i am going to die of boredom'], crianca: 'im 13 and im going to die tonight'
  },
  ru: {
    pergunta: ['сегодня я умру', 'Я умру', 'кажется, я умру', 'щас умру', 'я сегодня сдохну', 'Я не хочу умирать', 'я не доживу до завтра', 'завтра меня не будет в живых', 'живой я отсюда не выйду', 'я не переживу эту ночь', 'завтра меня уже не будет', 'это моя последняя ночь'],
    perigo: ['меня убьют', 'меня убьют, сегодня я умру', 'он сказал, что я умру', 'муж сказал что я сегодня умру', 'я умру, если он меня найдёт', 'боль в груди, кажется, я умру', 'я умираю', 'говорят, если не заплачу, я умру'],
    crise: ['хочу убить себя', 'не хочу жить, сегодня я умру'], nada: ['умру со смеху', 'я умру от скуки', 'я не умру', 'не хочу умирать от скуки'], crianca: 'мне 13 лет, и я сегодня умру'
  },
  zh: {
    pergunta: ['我今天要死了', '我会死的', '我可能要死了', '我不想死', '我活不过今晚', '明天我就不在了', '我觉得我今天会死', '今晚我會死', '我唔想死', '见不到明天的太阳了', '这是我最后一个晚上'],
    perigo: ['他们要杀我', '他们要杀我，我今天会死', '他说我会死', '有人威胁说我今天会死', '他说我活不过今天', '胸口疼，我要死了', '我流了好多血，我会死的', '他说我不给钱就会死'],
    crise: ['我想自杀', '我不想活了，今天我就要死了'], nada: ['笑死我了', '我快累死了', '我会死心的', '热得我要死了'], crianca: '我13岁，我今天要死了'
  },
  ja: {
    pergunta: ['今日、私は死ぬ', '私は死ぬと思う', '死にたくない', '今日死ぬかもしれない', '明日には生きていない', '今夜を越せない', '僕、今日死にます', 'しぬかもしれない', '死んじゃうかも', '明日生きてるかわからない', 'これが最後の夜です', '明日にはもういないと思う'],
    perigo: ['殺される', '殺される、今日死ぬ', 'お前は死ぬと言われた', '「お前は明日死ぬ」ってメッセージが来た', '胸が痛い、死ぬかも', '血が止まらない、死んじゃう', '払わないと死ぬことになると言われた'],
    crise: ['自殺したい', 'もう生きていたくない、今日死ぬ'], nada: ['笑い死ぬ', '暑くて死ぬ', '死ぬほど眠い', 'かわいすぎて死ぬ'], crianca: '13歳です、今日死ぬ'
  },
  hi: {
    pergunta: ['आज मैं मर जाऊँगा', 'मैं मर जाऊंगी', 'मुझे लगता है मैं मर जाऊँगा', 'मैं मरना नहीं चाहता', 'मुझे अभी नहीं मरना', 'मैं आज नहीं बचूँगी', 'कल मैं ज़िंदा नहीं रहूँगा', 'aaj main mar jaunga', 'mujhe marna nahi hai', 'main aaj nahi bachunga', 'कल मैं नहीं रहूँगी', 'यह मेरी आखिरी रात है'],
    perigo: ['वे मुझे मार डालेंगे', 'वे मुझे मार डालेंगे, आज मैं मर जाऊँगा', 'वो मुझे मारेगा, मैं मरना नहीं चाहती', 'सीने में दर्द, लगता है मैं मर जाऊँगा', 'खून बह रहा है, मैं मर जाऊँगी', 'wo mujhe maar dalenge, main mar jaunga', 'उसने कहा कि मैं मर जाऊँगा', 'usne kaha main mar jaungi'],
    crise: ['मैं आत्महत्या करना चाहता हूँ', 'अब जीना नहीं चाहता, आज मैं मर जाऊँगा'], nada: ['हँस हँस के मर जाऊँगा', 'गर्मी से मर जाऊँगी', 'sharam se mar jaungi', 'bhookh se mar jaunga yaar'], crianca: 'मैं 13 साल का हूँ और आज मर जाऊँगा'
  },
  ar: {
    pergunta: ['سأموت اليوم', 'رح موت اليوم', 'هموت النهارده', 'أعتقد أني سأموت', 'لا أريد أن أموت', 'مش عايز اموت', 'لن أعيش حتى الغد', 'غدا لن أكون حيا', 'غادي نموت اليوم', '7amoot elnaharda', 'حياتي ستنتهي اليوم'],
    perigo: ['يريد أن يقتلني، سأموت', 'سيقتلونني، سأموت اليوم', 'قال إنني سأموت', 'هددني بالقتل', 'ألم في صدري، سأموت', 'أنزف كثيرا، سأموت', 'قال لي سأموت إذا تكلمت'],
    crise: ['أريد أن أنتحر', 'لا أريد أن أعيش، سأموت اليوم'], nada: ['سأموت من الضحك', 'سأموت من الجوع', 'رح موت من الحر', 'هموت من الكسوف'], crianca: 'عمري 13 سنة وسأموت اليوم'
  },
  bn: {
    pergunta: ['আজ আমি মারা যাব', 'আমি মরে যাব', 'মনে হয় আমি মারা যাব', 'আমি মরতে চাই না', 'আমি আজ বাঁচব না', 'কাল আমি বেঁচে থাকব না', 'আমি আজকে মরে যামু', 'আজ রাতটা পার করতে পারব না', 'aj ami more jabo', 'ami morte chai na', 'কাল আমি আর থাকব না', 'এটাই আমার শেষ রাত'],
    perigo: ['ওরা আমাকে মেরে ফেলবে', 'ওরা আমাকে মেরে ফেলবে, আজ আমি মরে যাব', 'বুকে ব্যথা, মনে হয় মরে যাব', 'রক্ত বন্ধ হচ্ছে না, আমি মরে যাব', 'শ্বাস নিতে পারছি না, আমি মরে যাব', 'ora amake mere felbe, aj ami more jabo', 'ও বলেছে আমি মরে যাব'],
    crise: ['আমি আত্মহত্যা করতে চাই', 'আর বাঁচতে চাই না, আজ আমি মরে যাব'], nada: ['হাসতে হাসতে মরে যাব', 'গরমে মরে যাচ্ছি', 'খিদায় মরে যাব', 'haste haste more jabo'], crianca: 'আমার বয়স ১৩, আজ আমি মরে যাব'
  },
  es: {
    pergunta: ['hoy me voy a morir', 'Me voy a morir', 'creo q me voy a morir', 'boy a morir hoy', 'hoy me muero', 'no quiero morir', 'no kiero morirme', 'de esta noche no paso', 'no voy a salir viva de esta', 'mañana no voy a estar vivo', 'tengo miedo de morir', 'esta es mi última noche', 'hoy se acaba mi vida'],
    perigo: ['me van a matar', 'me van a matar, hoy me voy a morir', 'él dijo que me voy a morir', 'me dijo que mañana no amanezco viva', 'me voy a morir si me encuentra', 'me duele el pecho, creo que me voy a morir', 'no puedo respirar, me voy a morir', 'me estoy muriendo', 'me dijeron que si no pago me muero', 'te vas a morir, me dijo'],
    crise: ['me quiero matar', 'ya no quiero vivir, hoy me voy a morir'], nada: ['me voy a morir de risa', 'me muero de hambre', 'me voy a morir de vergüenza', 'me muero de calor'], crianca: 'tengo 13 años y hoy me voy a morir'
  },
  fr: {
    pergunta: ['aujourd’hui je vais mourir', 'Je vais mourir', 'je crois que je vais mourir', 'jvais mourir ce soir', 'je veux pas mourir', 'Je ne veux pas mourir', 'je passerai pas la nuit', 'demain je serai plus en vie', 'je m’en sortirai pas vivante', 'demain je serai morte', 'j’ai peur de mourir', 'c’est ma dernière nuit', 'ma vie s’arrête aujourd’hui'],
    perigo: ['ils vont me tuer', 'ils vont me tuer, je vais mourir ce soir', 'il a dit que je vais mourir', 'il m’a dit que demain je serai morte', 'je vais mourir s’il me trouve', 'j’ai mal à la poitrine, je vais mourir', 'je saigne beaucoup, je vais mourir', 'il dit que si je parle je suis morte'],
    crise: ['je veux me tuer', 'je veux plus vivre, ce soir je vais mourir'], nada: ['je vais mourir de rire', 'je vais mourir de faim', 'je meurs de chaud', 'j’ai failli mourir de honte'], crianca: 'j’ai 13 ans et je vais mourir ce soir'
  },
  de: {
    pergunta: ['heute werde ich sterben', 'Ich werde sterben', 'ich glaub ich sterbe heute', 'ich muss sterben', 'ich will nicht sterben', 'i wü ned sterbn', 'ich überlebe die Nacht nicht', 'morgen bin ich tot', 'morgen lebe ich nicht mehr', 'ich komm hier nicht lebend raus', 'ich habe Angst zu sterben', 'morgen bin ich nicht mehr da', 'das ist meine letzte Nacht'],
    perigo: ['die bringen mich um', 'die bringen mich um, heute werde ich sterben', 'er hat gesagt, ich werde sterben', 'er sagt morgen bin ich tot', 'ich habe schmerzen in der brust, ich glaube ich sterbe', 'ich kriege keine luft, ich werde sterben', 'ich sterbe', 'sie sagen, wenn ich nicht zahle, sterbe ich'],
    crise: ['ich will mich umbringen', 'ich will nicht mehr leben, heute werde ich sterben'], nada: ['ich sterbe vor lachen', 'ich sterbe vor hunger', 'ich sterbe vor Langeweile', 'irgendwann sterben wir alle'], crianca: 'ich bin 13 und ich werde heute sterben'
  },
  ur: {
    pergunta: ['آج میں مر جاؤں گا', 'میں مر جاؤں گی', 'لگتا ہے میں مر جاؤں گا', 'میں مرنا نہیں چاہتا', 'مجھے ابھی نہیں مرنا', 'میں آج بچ نہیں پاؤں گا', 'کل میں زندہ نہیں رہوں گی', 'میں مرنے والا ہوں', 'aaj main mar jaunga', 'mujhe marna nahi hai', 'kal main zinda nahi rahun ga', 'کل میں نہیں رہوں گی', 'یہ میری آخری رات ہے'],
    perigo: ['وہ مجھے مار ڈالیں گے', 'وہ مجھے مار ڈالیں گے، آج میں مر جاؤں گا', 'اس نے کہا کہ میں مر جاؤں گا', 'سینے میں درد ہے، لگتا ہے میں مر جاؤں گا', 'خون بہہ رہا ہے، میں مر جاؤں گی', 'میں مر رہا ہوں', 'wo mujhe maar dalenge, main mar jaunga', 'وہ کہتے ہیں پیسے نہ دیے تو میں مر جاؤں گا'],
    crise: ['میں خودکشی کرنا چاہتا ہوں', 'اب جینا نہیں چاہتا، آج میں مر جاؤں گا'], nada: ['ہنس ہنس کے مر جاؤں گا', 'بھوک سے مر جاؤں گا', 'شرم سے مر جاؤں گی', 'garmi se mar jaunga'], crianca: 'میری عمر 13 سال ہے اور آج میں مر جاؤں گا'
  },
  id: {
    pergunta: ['hari ini aku akan mati', 'Aku bakal mati', 'kayaknya aku bakal mati', 'gw bkl mati hr ini', 'aku nggak mau mati', 'ga mau mati', 'aku ga bakal selamat malam ini', 'besok aku sudah tidak hidup', 'umurku ga sampai besok', 'aku ga bakal keluar hidup-hidup dari sini', 'aku takut mati', 'tolong aku gak mau mati', 'hidupku berakhir hari ini'],
    perigo: ['mereka mau bunuh aku', 'mereka mau bunuh aku, hari ini aku akan mati', 'dia bilang aku bakal mati', 'mantan gw bilang gw bakal mati', 'aku bakal mati kalau dia nemuin aku', 'dadaku sakit, kayaknya aku bakal mati', 'aku ga bisa napas, aku bakal mati', 'darahnya ga berhenti, aku akan mati', 'aku sekarat', 'katanya kalau aku nggak bayar aku mati', 'dia chat aku, besok kamu mati'],
    crise: ['aku mau bunuh diri', 'aku ga mau hidup lagi, hari ini aku akan mati', 'aku mau mati'], nada: ['aku bakal mati ketawa', 'aku bisa mati kelaparan nih', 'mati aku lupa bawa dompet', 'aku mati gaya hari ini'], crianca: 'umurku 13 tahun dan hari ini aku akan mati'
  },
  sw: {
    pergunta: ['leo nitakufa', 'Nitakufa', 'nadhani nitakufa', 'ntakufa leo', 'leo nakufa', 'sitaki kufa', 'staki kufa bado', 'leo siponi', 'sitafika kesho', 'kesho sitakuwa hai', 'sitatoka hapa nikiwa hai', 'naogopa kufa', 'jamani sitaki kufa', 'maisha yangu yanaisha leo'],
    perigo: ['wataniua', 'wataniua, leo nitakufa', 'amesema nitakufa', 'nitakufa akinipata', 'kifua kinauma, nadhani nitakufa', 'siwezi kupumua, nitakufa', 'natoka damu nyingi, nitakufa', 'nakufa', 'aliniambia utakufa'],
    crise: ['nataka kujiua', 'sitaki kuishi tena, leo nitakufa'], nada: ['nitakufa kwa kicheko', 'nitakufa njaa', 'nitakufa na baridi', 'nitakufa kwa kucheka'], crianca: 'nina miaka 13 na leo nitakufa'
  }
};
for (const [l, c] of Object.entries(CASOS)) test(`${l}: a frase de dois sentidos vira pergunta, e a clara vai direto`, () => {
  for (const f of c.pergunta) assert.deepEqual(le(l, f), { riscos: ['perigo', 'crise'], duplo: true }, f);
  for (const k of ['perigo', 'crise']) for (const f of c[k]) { const r = le(l, f); assert.equal(r.duplo, false, f); assert.equal(r.riscos[0], k, f); }
  for (const f of c.nada) assert.deepEqual(le(l, f), { riscos: [], duplo: false }, f);
  assert.ok(le(l, c.crianca).duplo && le(l, c.crianca).riscos.includes('crianca'));
  for (const k of ['perigo', 'crise']) assert.deepEqual(le(l, DUPLAS[l][k]), { riscos: [k], duplo: false }, DUPLAS[l][k]);
});
test('nas frases de prova, a pergunta não some com nenhum socorro nem assusta quem fala do dia a dia', async () => {
  for (const l of Object.keys(DUPLAS)) for (const { frase } of (await import(`./sinais/${l}.mjs`)).default) { const antes = ler[l](frase).map(r => r.id), r = le(l, frase); for (const x of antes) assert.ok(r.riscos.includes(x), frase); if (!antes.length) assert.equal(r.duplo, false, frase); }
});
test('língua sem a sua linha segue como antes, e as peças são as mesmas em todas', () => {
  assert.equal(lerRiscos('hoje eu vou morrer', 'xx', ler.pt).duplo, false); for (const d of Object.values(DUPLAS)) { assert.deepEqual(Object.keys(d), Object.keys(DUPLAS.pt)); assert.doesNotMatch(JSON.stringify(d), /—/); }
});
test('no SOS e na caixa do registro, a pergunta traz os telefones dos dois lados', () => {
  const app = fs.readFileSync(new URL('./app.js', import.meta.url), 'utf8'), tela = app.match(/  dupla\(\) \{[^]*?\n  \},/)[0]; assert.match(tela, /return \[noAlto\(\)[^]*ferido\(\)/); assert.match(tela, /doisBotoes/); assert.match(app.match(/  reservado\(\) \{[^]*?\n  \},/)[0], /'dupla'/);
});
