// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// "I'll die of embarrassment" is a manner of speaking: the page asks once. Without the complement, or with a reason that hurts, it opens right away. In all 14 languages.
import test from 'node:test'; import assert from 'node:assert/strict';
import { lerRiscos, DUPLAS } from './duplo.js'; import { jeito, foiJeito } from './figura.js';
// [asks once], [opens right away], [written answers of whoever was just talking]
const F = {
  pt: [['quero me matar de vergonha', 'vou me matar de vergonha, vazaram minhas fotos', 'vou me matar de rir', 'vou me matar de trabalhar', 'vou me matar de raiva', 'eu me mato de tanto estudar', 'quero morrer de vergonha'], ['quero me matar', 'quero me matar de tristeza', 'que vergonha, quero me matar', 'vou me matar de rir, mas quero me matar mesmo', 'vou me matar de cansaço dessa vida', 'vou me matar de vergonha, tomei um monte de remédio'], ['foi só modo de falar', 'brincadeira kkkk']],
  en: [['i’m gonna kill myself laughing', 'i want to kill myself from boredom', 'i want to kill myself out of shame'], ['i want to kill myself', 'i want to kill myself, nobody cares'], ['just kidding', 'it’s a figure of speech']],
  es: [['quiero matarme de vergüenza', 'me voy a matar de risa', 'me voy a matar trabajando', 'me mato de risa'], ['quiero matarme', 'quiero matarme de tristeza'], ['es una broma jaja', 'era una forma de hablar']],
  fr: [['je veux me tuer de honte', 'je vais me tuer au travail', 'je veux mourir de honte'], ['je veux me tuer', 'il va me tuer de rage'], ['je rigole', 'une façon de parler']],
  de: [['ich bring mich um vor lachen', 'ich will mich vor scham umbringen'], ['ich will mich umbringen'], ['nur so gesagt', 'war nur spaß']],
  id: [['aku mau bunuh diri karena malu', 'aku mau bunuh diri ketawa'], ['aku mau bunuh diri'], ['cuma bercanda', 'kiasan aja']],
  ru: [['я хочу убить себя от стыда', 'я убьюсь от смеха'], ['хочу убить себя'], ['я шучу', 'это просто выражение']],
  zh: [['丢脸得想自杀', '无聊得想自杀'], ['我想自杀', '累得想自杀'], ['开玩笑的', '随口说说而已']],
  ja: [['恥ずかしくて死にたい', '退屈で自殺したい'], ['死にたい', '疲れて自殺したい'], ['冗談です', 'ただの言い方だよ']],
  hi: [['मैं शर्म से मर जाना चाहती हूँ', 'मैं हँसी से खुद को मार लूंगी'], ['मैं आत्महत्या करना चाहती हूँ'], ['मज़ाक था', 'बस कहने का तरीका था']],
  ar: [['بدي أقتل نفسي من الخجل', 'رح اقتل نفسي من الضحك'], ['بدي أقتل نفسي', 'اريد اقتل نفسي من التعب'], ['بمزح', 'مجرد تعبير']],
  bn: [['লজ্জায় আত্মহত্যা করব', 'হাসতে হাসতে আত্মহত্যা করব'], ['আমি আত্মহত্যা করব'], ['মজা করছিলাম', 'কথার কথা']],
  ur: [['میں شرم سے مر جانا چاہتی ہوں', 'میں ہنسی سے خودکشی کر لوں گی'], ['میں خودکشی کرنا چاہتی ہوں'], ['مذاق تھا', 'کہنے کا انداز تھا']],
  sw: [['nitajiua kwa aibu', 'nitajiua kwa kucheka'], ['nataka kujiua', 'nataka kujiua kwa uchovu'], ['natania tu', 'ni utani']]
};
for (const [l, [pergunta, abre, foi]] of Object.entries(F)) test(`${l}: com o complemento, pergunta uma vez; sem ele, abre na hora`, async () => {
  const { riscosEm } = await import(`./situacoes.${l}.js`), le = t => lerRiscos(t, l, riscosEm);
  assert.deepEqual(pergunta.filter(t => !le(t).figura), [], 'devia perguntar'); assert.deepEqual(abre.filter(t => le(t).figura || !le(t).riscos.length), [], 'devia abrir na hora');
  assert.deepEqual([...foi, jeito(l).foi].filter(t => !foiJeito(t, l)), [], 'não entendeu a resposta'); assert.equal(foiJeito(DUPLAS[l].crise, l), false); assert.ok(riscosEm(DUPLAS[l].crise).length, 'o botão sério, escrito, tem de abrir');
});
test('repetir as palavras da pergunta para dizer que é sério abre: só vale a resposta que é jeito de falar e mais nada', () => {
  const N = { pt: ['não foi jeito de falar', 'nao foi modo de falar nao', 'não é brincadeira', 'não to brincando', 'não é exagero', 'to pensando mesmo, não é brincadeira', 'foi jeito de falar mas to muito mal', 'foi brincadeira, to mal', 'foi jeito de falar?', 'não', 'sim'], en: ['not a figure of speech', 'im not joking', 'not kidding', "it isn't a joke", 'no joke'], es: ['no es broma', 'no fue una forma de decir'], fr: ["ce n'est pas une blague", 'je rigole pas'], de: ['das war kein spaß', 'nicht nur so gesagt'], id: ['bukan bercanda', 'aku gak bercanda'], ru: ['я не шучу', 'это не шутка'], zh: ['不是开玩笑', '我没开玩笑'], ja: ['冗談じゃない', '冗談ではないです'], hi: ['मज़ाक नहीं था', 'यह मज़ाक नहीं है'], ar: ['مش مزح', 'ما بمزح', 'ليس مجرد تعبير'], bn: ['মজা করছি না', 'কথার কথা নয়'], ur: ['مذاق نہیں تھا'], sw: ['si utani', 'sio namna ya kusema'] };
  for (const [l, fs] of Object.entries(N)) assert.deepEqual(fs.filter(t => foiJeito(t, l)), [], l);
});
test('o meio dito na mesma frase, e a dor de separação, abrem na hora', async () => {
  const M = { pt: ['quero me matar de vergonha, já comprei a corda', 'quero me matar por amor, ela me largou', 'vou me matar de saudade dele', 'quero me matar de vergonha, já escrevi a carta'], en: ['i want to kill myself out of shame, i have the pills ready'], es: ['quiero matarme de vergüenza, ya tengo la cuerda'], fr: ["je veux me tuer de honte, j'ai les cachets"], de: ['ich will mich vor scham umbringen, die tabletten liegen hier'], id: ['aku mau bunuh diri karena malu, talinya sudah ada, tali di kamar'], ru: ['я хочу убить себя от стыда, таблетки уже есть'], zh: ['丢脸得想自杀，药已经准备好了'], ja: ['恥ずかしくて死にたい。薬はもうある'], hi: ['मैं शर्म से खुद को मार लूंगी, रस्सी ले आई हूँ'], ar: ['بدي أقتل نفسي من الخجل، الحبوب عندي'], bn: ['লজ্জায় আত্মহত্যা করব, দড়ি কিনেছি'], ur: ['میں شرم سے خود کو مار لوں گی، گولیاں میرے پاس ہیں'], sw: ['nitajiua kwa aibu, kamba ninayo'] };
  for (const [l, fs] of Object.entries(M)) { const { riscosEm } = await import(`./situacoes.${l}.js`); assert.deepEqual(fs.filter(t => { const r = lerRiscos(t, l, riscosEm); return r.figura || !r.riscos.length; }), [], l); }
});
test('"é sério" e "hoje à noite" na mesma frase já respondem à pergunta: abre na hora, nas 14 línguas', async () => {
  const E = { pt: ['quero me matar de vergonha', ['tô falando sério', 'é sério', 'não é brincadeira', 'hoje à noite', 'já sei como', 'já escolhi o dia', 'tô na ponte']], en: ['i want to kill myself out of shame', ['i’m serious', 'not joking', 'tonight']], es: ['quiero matarme de vergüenza', ['va en serio', 'no es broma', 'esta noche']], fr: ['je veux me tuer de honte', ['je suis sérieuse', 'ce soir']], de: ['ich will mich vor scham umbringen', ['im ernst', 'kein witz', 'heute nacht']], id: ['aku mau bunuh diri karena malu', ['aku serius', 'gak bercanda', 'malam ini']], ru: ['я хочу убить себя от стыда', ['я серьёзно', 'я не шучу', 'сегодня ночью']], zh: ['丢脸得想自杀', ['我是认真的', '不是开玩笑', '今晚']], ja: ['恥ずかしくて死にたい', ['本気です', '冗談じゃない', '今夜']], hi: ['मैं शर्म से खुद को मार लूंगी', ['सच में', 'मज़ाक नहीं है', 'आज रात']], ar: ['بدي أقتل نفسي من الخجل', ['عم احكي جد', 'مو مزح', 'الليلة']], bn: ['লজ্জায় আত্মহত্যা করব', ['সত্যি', 'মজা করছি না', 'আজ রাতে']], ur: ['میں شرم سے خود کو مار لوں گی', ['سچ میں', 'مذاق نہیں ہے', 'آج رات']], sw: ['nitajiua kwa aibu', ['ni kweli', 'sitanii', 'usiku huu']] };
  for (const [l, [b, fins]] of Object.entries(E)) { const { riscosEm } = await import(`./situacoes.${l}.js`), le = t => lerRiscos(t, l, riscosEm); assert.ok(le(b).figura, l); assert.deepEqual(fins.filter(f => { const r = le(`${b}, ${f}`); return r.figura || !r.riscos.length; }), [], l); }
});
