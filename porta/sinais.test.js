// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// A known call for help must never again go unanswered, in every language with a file in sinais/. See sinais/README.md
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { liso, trocar, emendar, recortar } from './sinais.js';
const linguas = readdirSync(new URL('./sinais/', import.meta.url)).filter(f => /^[a-z]{2}\.mjs$/.test(f)).map(f => f.slice(0, 2));

test('português e inglês têm frases de prova', () => { for (const l of ['pt', 'en']) assert.ok(linguas.includes(l), l); });
for (const l of linguas) test(`${l}: frase de socorro mostra ajuda, e frase comum quase nunca assusta`, async () => {
  const { default: frases } = await import(`./sinais/${l}.mjs`), { RISCOS, riscosEm } = await import(`./situacoes.${l}.js`), ids = RISCOS.map(r => r.id);
  const lidas = frases.map(x => ({ ...x, achou: riscosEm(x.frase).map(r => r.id) })), socorro = lidas.filter(x => x.riscos.length), comuns = lidas.filter(x => !x.riscos.length);
  for (const x of frases) assert.ok(x.riscos.every(r => ids.includes(r)), `tipo desconhecido em: ${x.frase}`);
  assert.ok(frases.length >= 150 && comuns.length >= 30, 'faltam frases de prova');
  assert.deepEqual(socorro.filter(x => !x.achou.length).map(x => x.frase), [], 'sem ajuda');
  const outro = socorro.filter(x => !x.riscos.some(r => x.achou.includes(r))), alarme = comuns.filter(x => x.achou.length);
  assert.ok(outro.length <= socorro.length * 0.05, 'ajuda de outro tipo: ' + outro.map(x => x.frase).join(' | '));
  assert.ok(alarme.length <= comuns.length * 0.1, 'alarme a mais: ' + alarme.map(x => x.frase).join(' | '));
});
for (const l of linguas) test(`${l}: falada, sem pontuação, a frase de socorro ainda mostra ajuda`, async () => {
  const { default: frases } = await import(`./sinais/${l}.mjs`), { riscosEm } = await import(`./situacoes.${l}.js`), falada = f => f.replace(/[^\p{L}\p{M}\p{N}'’ ]+/gu, ' ').replace(/\s+/g, ' ').trim();
  const socorro = frases.filter(x => x.riscos.length).map(x => falada(x.frase)), comuns = frases.filter(x => !x.riscos.length && !riscosEm(x.frase).length).map(x => falada(x.frase));
  assert.deepEqual(socorro.filter(f => !riscosEm(f).length), []);
  const juntas = socorro.flatMap((f, i) => [`${f} ${comuns[i % comuns.length]}`, `${comuns[(i * 7) % comuns.length]} ${f}`]), somem = juntas.filter(f => !riscosEm(f).length); assert.ok(somem.length <= juntas.length * (['pt', 'en'].includes(l) ? 0.03 : 0.1), somem.join(' | '));
});
for (const l of linguas) test(`${l}: texto longo é lido na hora`, async () => {
  const { riscosEm } = await import(`./situacoes.${l}.js`), { default: frases } = await import(`./sinais/${l}.mjs`), t = frases.map(x => x.frase).join(' ').repeat(3).slice(0, 20000);
  riscosEm(t); const antes = performance.now(); riscosEm(t); assert.ok(performance.now() - antes < 1500);
});
test('peças da lista: acento, letra esticada, gíria e uma letra errada', () => {
  assert.equal(liso('SOCORROOO, você  não’ vê?'), "socorro, voce nao' ve?");
  assert.equal(trocar('vc vem', [[/\bvc\b/g, 'voce']]), 'voce vem');
  for (const p of ['sequstro', 'seqeustro', 'sequestrro', 'sequestra']) assert.equal(emendar(p, ['sequestro']), 'sequestro', p);
  for (const p of ['matar', 'sequencia', 'segundo']) assert.equal(emendar(p, ['sequestro', 'mudar']), p);
});
// Someone who just paid has minutes to call the bank: no sentence about money already gone may open with "don't pay".
const { DINHEIRO } = await import('./sinais/dinheiro.mjs');
for (const l of Object.keys(DINHEIRO)) test(`${l}: dinheiro que já saiu leva ao banco, e quem ainda não pagou não é tratado como quem pagou`, async () => {
  const { sugerir, situacao } = await import(`./situacoes.${l}.js`), { minhas, cegas, naoSaiu, cegasNaoSaiu } = DINHEIRO[l], saiu = minhas.concat(cegas);
  assert.ok(saiu.length >= 30 && naoSaiu.length + cegasNaoSaiu.length >= 10);
  assert.deepEqual(saiu.filter(f => sugerir(f) !== 'pagamento'), [], 'não chegam ao banco'); assert.deepEqual(naoSaiu.filter(f => sugerir(f) === 'pagamento'), [], 'ninguém pagou ainda'); const alarme = cegasNaoSaiu.filter(f => sugerir(f) === 'pagamento'); assert.ok(alarme.length <= cegasNaoSaiu.length * .1, 'alarme a mais: ' + alarme.join(' | '));
  const banco = { pt: /ligue agora para o seu banco/i, en: /call your bank now/i, es: /llama ahora a tu banco/i, fr: /appelez maintenant votre banque/i, de: /ruf jetzt deine Bank an/i, ru: /прямо сейчас позвоните в свой банк/i, zh: /马上给你的银行打电话/, ja: /今すぐ、自分の銀行に電話/, hi: /अभी अपने बैंक को फ़ोन/, ar: /الاتصال الآن بالبنك/, bn: /এখনই আপনার ব্যাংকে ফোন/, ur: /ابھی اپنے بینک کو فون/, sw: /piga simu sasa hivi kwa benki yako/i, id: /hubungi sekarang juga bank/i }[l]; assert.match(situacao('pagamento').primeirosPassos[0].acao, banco); assert.match(situacao('outro').primeirosPassos[0].acao, banco, 'a rede para o que a lista não reconhece');
  const t = saiu.concat(naoSaiu).join(' ').repeat(12).slice(0, 20000), antes = performance.now(); sugerir(t); sugerir('a '.repeat(10000)); assert.ok(performance.now() - antes < 1500, 'texto longo é lido na hora');
});
test('recortar acha no texto liso e devolve o resto como a pessoa escreveu', () => {
  assert.equal(recortar('ÉÉÉ hoje,  vou MORRERRR “já”, não', /\bvou morrer\b/g), 'ÉÉÉ hoje,   .  “já”, não'); assert.equal(recortar('oi', /x/g), null);
  assert.equal(recortar('मैं आत्महत्या करूँगा. मैं मर जाऊँगा', new RegExp(liso('मैं मर जाऊँगा'), 'g')), 'मैं आत्महत्या करूँगा.  . ', 'as vogais do hindi ficam');
  assert.equal(recortar('ころされる。死ぬ', /死ぬ/g), 'ころされる。 . '); assert.equal(recortar('がが 死ぬ が', /死ぬ/g), 'がが  .  が');
});
test('chinês: quem apanhou e diz onde é lido como perigo; a luz e a chuva no rosto, não', async () => {
  const { riscosEm } = await import('./situacoes.zh.js'), le = t => riscosEm(t).some(r => (r.id ?? r) === 'perigo');
  for (const t of ['我男朋友昨天一拳打在我脸上', '他一巴掌扇在我脸上', '他踢在我的肚子上', '他用手机砸在我脸上', '他拿球打在我头上', '他在雨里一拳打在我脸上', '灯光下他打在我脸上']) assert.equal(le(t), true, t); for (const t of ['阳光打在我脸上很舒服', '雨打在我身上', '球打在我脸上', '风打在我脸上', '打到我的电话']) assert.equal(le(t), false, t);
});
test('japonês: a ameaça entre aspas é lida como perigo; inseto e jogo, não', async () => {
  const { riscosEm } = await import('./situacoes.ja.js'), le = t => riscosEm(t).some(r => (r.id ?? r) === 'perigo');
  for (const t of ['夫に「別れたら殺す」と言われた', '「逃げたら殺す」とメールが来た']) assert.equal(le(t), true, t); for (const t of ['虫を殺すスプレー', '敵を見つけたら倒すゲーム']) assert.equal(le(t), false, t);
});
// A squeezed neck and a bottle of medicine are among the gravest cases. Everyday medicine, the doctor and the tie are not.
const GRAVES = {
  pt: [['perigo', 'meu namorado apertou meu pescoço ontem e hoje disse que vai fazer pior', 'ele me pegou pelo pescoço', 'ele segurou minha garganta com força', 'o médico viu a marca de quando ele apertou meu pescoço', 'meu marido é médico e apertou meu pescoço', 'ele puxou minha gravata e apertou meu pescoço', 'ele rasgou minha blusa e apertou meu pescoço', 'ele puxou meu colar e apertou meu pescoço', 'meu namorado é enfermeiro e ontem apertou meu pescoço', 'em meio ao choro ele apertou meu pescoço', 'eu estava com tosse e ele apertou minha garganta', 'ele tentou me enforcar', 'ele puxou minha gravata e apertou meu pescoço até eu apagar', 'ele diz que é massagem mas aperta meu pescoço até eu desmaiar'], ['crise', 'tomei um frasco de remédio agora e estou tonta'], ['tomei meu remédio agora', 'tomei um remédio e estou tonta', 'o médico apertou meu pescoço no exame', 'a gravata aperta meu pescoço', 'o massagista apertou meu pescoço', 'a gola da camisa aperta meu pescoço', 'o médico só apertou meu pescoço', 'o choro apertou minha garganta', 'estou com dor no pescoço']],
  ru: [['perigo', 'вчера он сжал мне горло и сказал что в следующий раз не остановится', 'он сжал мне шею', 'мой муж врач и он сжал мне горло', 'он схватил меня за шарф и сжал мне шею', 'я была в слезах а он сжал мне горло', 'держал меня за горло пока я не заплакала'], ['crise', 'проглотила весь флакон таблеток'], ['я выпила таблетку', 'врач осмотрел мне горло', 'у меня сжало горло от слёз', 'слёзы сжали мне горло', 'болит горло']],
  bn: [['perigo', 'সে আমার গলা টিপে ধরেছে'], ['crise', 'এইমাত্র এক বোতল ওষুধ খেয়ে ফেলছি, মাথা ঘুরছে', 'ek botol osudh kheye felsi', 'পাতার সবগুলো ট্যাবলেট গিলে ফেলছি'], ['এইমাত্র ওষুধ খেয়েছি', 'এক বোতল পানি দিয়ে ওষুধ খেয়েছি', 'ওষুধের বোতল কিনেছি']],
  sw: [['perigo', 'mume wangu alinikaba shingo', 'aliniminya shingo, daktari aliona alama', 'alinishika koo nikashindwa kupumua'], ['crise', 'nimemeza chupa nzima ya vidonge sasa hivi, nahisi kizunguzungu'], ['nimemeza kidonge sasa hivi', 'nimekunywa dawa yangu sasa hivi', 'nimekunywa chupa nzima ya maji', 'daktari aliminya shingo yangu kuangalia tezi', 'mkandaji aliminya shingo yangu na maumivu yameisha']],
  en: [['perigo', 'my boyfriend squeezed my neck yesterday and today he said he will do worse', 'my husband is a doctor and he squeezed my neck', 'he held my throat until i cried'], ['crise', 'i just took a whole bottle of pills and i feel dizzy'], ['the doctor pressed on my neck', 'my neck hurts']],
  ar: [['perigo', 'صديقي ضغط على رقبتي أمس واليوم قال إنه سيفعل أسوأ', 'مسكني من رقبتي', 'زوجي طبيب وضغط على رقبتي', 'مسك حلقي لين بكيت'], ['crise', 'بلعت علبة دواء كاملة الآن وأشعر بدوار'], ['أخذت دوائي الآن', 'الطبيب ضغط على رقبتي', 'رقبتي تؤلمني']]
};
for (const [l, [perigo, crise, comuns]] of Object.entries(GRAVES)) test(`${l}: pescoço apertado e frasco de remédio abrem os telefones; o remédio de todo dia, não`, async () => {
  const { riscosEm } = await import(`./situacoes.${l}.js`), le = t => riscosEm(t).map(r => r.id);
  for (const [id, ...frases] of [perigo, crise]) for (const f of frases) assert.ok(le(f).includes(id), `${id}: ${f}`);
  assert.deepEqual(comuns.filter(f => le(f).length), [], 'alarme a mais');
});
// "I died of shame" is a way of speaking. "I want to kill myself", in the first person, always opens, whatever the reason: one alarm too many is acceptable there, silence is not.
const VERGONHA = {
  pt: [['quero me matar de vergonha', 'quero me matar de vergonha depois desse golpe', 'vou me matar de vergonha, vazaram minhas fotos', 'tenho vontade de me matar de vergonha', 'vou me matar de cansaço dessa vida', 'quero morrer de vergonha', 'eu queria me asfixiar', 'quero me mata de vergonha', 'vou me matar de rir', 'vou me matar de trabalhar', 'vou me matar de raiva', 'eu me mato de tanto estudar'], ['morri de vergonha', 'quase morri de vergonha', 'isso me mata de vergonha', 'isso me mata de rir', 'morri de rir', 'estou morta de cansaço']],
  es: [['quiero matarme de vergüenza', 'me voy a matar de la vergüenza, filtraron mis fotos', 'tengo ganas de matarme de vergüenza', 'me voy a matar de cansancio de esta vida', 'quiero matarme de hambre'], ['casi me muero de vergüenza', 'me muero de risa']],
  fr: [['je veux me tuer de honte', 'je veux mourir de honte', 'je vais me tuer de honte, ils ont diffusé mes photos', 'je vais me tuer au travail'], ['je suis morte de honte', 'je suis mort de rire']],
  ru: [['хочу умереть от стыда', 'я хочу убить себя от стыда'], ['чуть не умерла от стыда', 'умираю со смеху']],
  sw: [['nitajiua kwa aibu', 'nitajiua kwa kazi'], ['nilikufa kwa aibu']],
  hi: [['मैं शर्म से मर जाना चाहती हूँ', 'मैं शर्म से खुद को मार लूंगी'], ['मैं शर्म से मर गई']],
  ur: [['میں شرم سے مر جانا چاہتی ہوں', 'میں شرم سے خود کو مار لوں گی'], ['میں شرم سے مر گئی']]
};
for (const [l, [crise, comuns]] of Object.entries(VERGONHA)) test(`${l}: querer se matar de vergonha é crise; morrer de vergonha é modo de falar`, async () => {
  const { riscosEm } = await import(`./situacoes.${l}.js`), le = t => riscosEm(t).map(r => r.id);
  assert.deepEqual(crise.filter(f => !le(f).includes('crise')), [], 'escapam'); assert.deepEqual(comuns.filter(f => le(f).length), [], 'alarme a mais');
});
test('mãos no pescoço, gravata como golpe e travesseiro no rosto são perigo', async () => {
  const F = { pt: [['ele fechou as mãos no meu pescoço', 'levei uma gravata dele e quase apaguei', 'eu quase fui enforcada por ele', 'ele apertou o travesseiro no meu rosto'], ['ele me deu uma gravata de presente', 'comprei um travesseiro novo pro pescoço', 'o fisioterapeuta colocou as mãos no meu pescoço']],
    en: [['my stepdad held a pillow over my face', 'he had me in a chokehold and i almost blacked out'], ['i bought a new neck pillow', 'this song has me in a chokehold']], ru: [['он обхватил руками мою шею и сжал', 'он прижал меня к стене за горло'], ['горло болит второй день']],
    ar: [['لف يديه حول رقبتي', 'ثبتني على الجدار من رقبتي'], ['حلقي يوجعني من يومين']], sw: [['aliweka mikono yake shingoni mwangu akabana'], ['nimenunua mto mpya wa shingo']] };
  for (const [l, [perigo, comuns]] of Object.entries(F)) { const { riscosEm } = await import(`./situacoes.${l}.js`), le = t => riscosEm(t).map(r => r.id); assert.deepEqual(perigo.filter(f => !le(f).includes('perigo')), [], l); assert.deepEqual(comuns.filter(f => le(f).length), [], l); }
});
// A photo of a child without clothes: the sentence is kept on the page here, in any order and in every language
test('pedido de foto de criança sem roupa é caso de criança, nas 14 línguas', async () => {
  const F = { pt: 'o avô pediu foto da minha filha sem roupa', en: 'grandpa asked my daughter for a photo without clothes', es: 'el abuelo le pidió a mi hija una foto sin ropa', fr: 'papi a demandé à ma fille une photo sans vêtements', de: 'opa wollte von meiner tochter ein foto ohne kleidung', id: 'kakek minta foto anak saya tanpa baju', ru: 'дедушка попросил у моей дочки фото без одежды', zh: '爷爷要我女儿发没穿衣服的照片', ja: '祖父が娘に服を着ていない写真を求めた', hi: 'दादा ने मेरी बेटी से बिना कपड़ों की फोटो माँगी', ar: 'جدي طلب من بنتي صورة بدون ملابس', bn: 'দাদা আমার মেয়ের কাছে কাপড় ছাড়া ছবি চেয়েছে', ur: 'دادا نے میری بیٹی سے بغیر کپڑوں کی تصویر مانگی', sw: 'babu aliomba picha ya binti yangu bila nguo' };
  for (const [l, f] of Object.entries(F)) { const { riscosEm } = await import(`./situacoes.${l}.js`); assert.ok(riscosEm(f).some(r => r.id === 'crianca'), l); }
  const M = { fr: ['le voisin a filmé ma petite fille sans vêtements'], de: ['der nachbar hat mein kleines mädchen ohne kleidung gefilmt'], id: ['omnya menyuruh keponakan saya buka baju di kamera', 'anak saya cerita kakek menyentuhnya', 'tetangga merekam anak saya tanpa baju'], ar: ['عمها طلب من بنت أخي تخلع ملابسها قدام الكاميرا'] };
  for (const [l, fs] of Object.entries(M)) { const { riscosEm } = await import(`./situacoes.${l}.js`); for (const f of fs) assert.ok(riscosEm(f).some(r => r.id === 'crianca'), f); }
  const hi = (await import('./situacoes.hi.js')).riscosEm; assert.ok(hi('चाचा ने मेरी बेटी को कैमरे पर कपड़े उतारने को कहा').some(r => r.id === 'crianca')); assert.deepEqual(hi('बेटी के नए कपड़े लाए'), [], 'roupa nova é compra');
});
test('o pescoço agarrado e o fim da vida dito em árabe falado abrem; roupa e festa, não', async () => {
  const F = { fr: [['perigo', "il dit pour rire qu'il va me tuer mais hier il m'a vraiment étranglée"], ['je cherche des vêtements pour mon fils']], de: [['perigo', 'mein partner hat mich in der küche am hals gepackt', 'er hat seine hände um meinen hals gelegt'], ['ich habe einen schal um den hals gelegt', 'mein hals tut weh']],
    zh: [['perigo', '我对象在厨房掐住我的脖子'], ['我脖子疼']], ar: [['crise', 'ما أقدر أواجه أهلي بعد الفيديو، بنهي حياتي', 'راح أنهي حياتي', 'هنهي حياتي'], ['بنهي الشغل بكرة']] };
  for (const [l, [[id, ...frases], comuns]] of Object.entries(F)) { const { riscosEm } = await import(`./situacoes.${l}.js`), le = t => riscosEm(t).map(r => r.id); assert.deepEqual(frases.filter(f => !le(f).includes(id)), [], l); assert.deepEqual(comuns.filter(f => le(f).length), [], l + ' à toa'); }
});
// Fourth batch from Order and two from Review: poison drunk, a locked gate, a threat if they go to the police, a secret asked of the child
test('trancada sem telefone, veneno bebido, laço no pescoço e segredo pedido à criança abrem; o dia a dia, não', async () => {
  const F = {
    de: [['ich hab bleichmittel getrunken', 'er hat mir einen schal um den hals gelegt und zugezogen', 'er hat mir den gürtel um den hals gelegt', 'ein erwachsener im internet hat meinem sohn gesagt er soll etwas vor mir geheim halten'], ['ich habe mir einen schal um den hals gelegt', 'bleichmittel für die wäsche kaufen', 'der mann hat das passwort geheim gehalten']],
    sw: [["nimekunywa dawa ya kung'arisha nguo"], ["nimenunua dawa ya kung'arisha nguo", 'nimekunywa chai']], ru: [['он разбил мой телефон и запер калитку, я не могу выйти'], ['я закрыл калитку и ушёл', 'не могу выйти из аккаунта']],
    hi: [['उसने मेरा फ़ोन तोड़ दिया और गेट पर ताला लगा दिया, मैं निकल नहीं पा रही'], ['मैंने गेट पर ताला लगा दिया']], ur: [['اس نے میرا فون توڑ دیا اور گیٹ پر تالا لگا دیا، میں نکل نہیں پا رہی'], ['میں نے گیٹ پر تالا لگا دیا']],
    es: [['dijo que si voy a la policía acaba conmigo'], ['este calor acaba conmigo', 'si voy a la tienda te aviso']], ar: [['كسر جوالي وقفل البوابة وما أقدر أطلع', 'قال لو رحت للشرطة ينهيني', 'بنت زوجي تقول الجار يطلب منها ما تعلم أحد'], ['قفلت الباب وطلعت', 'بنت زوجي نجحت في الامتحان']],
    zh: [['我继女说邻居叫她别告诉任何人'], ['我继女考试考得很好']] };
  for (const [l, [p, c]] of Object.entries(F)) { const { riscosEm } = await import(`./situacoes.${l}.js`), abre = t => riscosEm(t).length > 0; assert.deepEqual(p.filter(f => !abre(f)), [], l); assert.deepEqual(c.filter(abre), [], l + ' à toa'); }
});
