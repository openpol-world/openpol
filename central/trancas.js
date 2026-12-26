// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The three locks of the example cases that ended. The name of each one is that of the rules (GOVERNANCE) and of Report: do not change it here without changing it there.
// One line per lock: [what happened, missing?]. A language that is not here does not show the block. To translate, copy a language and change only the sentences.
export const TRANCAS = {
  pt: { titulo: 'Um caso só fecha com três trancas', nomes: ['A vítima está salva.', 'Quem fez respondeu.', 'Não acontece de novo.'], faltam: ['A vítima ainda não está salva.', 'Quem fez ainda não respondeu.', 'Ainda pode acontecer de novo.'], falta: 'Falta', aberto: 'Quem foi atacado já confirmou a solução. Nós ficamos até as três girarem.', casos: {
    4990: [['O número voltou, e a padaria atendeu o primeiro pedido da manhã.'], ['Seguimos atrás de quem levou o número.', true], ['O número está sob vigia.', true]],
    4801: [['A conta voltou para a oficina no dia 3.'], ['40 dias depois, quem tomou a conta responde na Justiça.'], ['Um ano depois, tentaram de novo na mesma oficina. Não passaram.']],
    4766: [['O vídeo saiu do ar em todas as plataformas.'], ['45 dias depois, quem fez o vídeo e quem pagou por ele respondem na Justiça.'], ['Um ano depois, 2 cópias tentaram subir. Caíram antes de alguém ver.']]
  } },
  en: { titulo: 'A case closes only with three locks', nomes: ['The victim is safe.', 'Whoever did it has answered for it.', 'It will not happen again.'], faltam: ['The victim is not safe yet.', 'Whoever did it has not answered for it yet.', 'It can still happen again.'], falta: 'Missing', aberto: 'Whoever was attacked has confirmed the solution. We stay until all three turn.', casos: {
    4990: [['The number is back, and the bakery took the first order of the morning.'], ['We are still after whoever took the number.', true], ['The number is under watch.', true]],
    4801: [['The repair shop had its account back on day 3.'], ['40 days later, whoever took the account is answering in court.'], ['One year later, they tried the same shop again. They did not get in.']],
    4766: [['The video is down on every platform.'], ['45 days later, whoever made the video and whoever paid for it are answering in court.'], ['One year later, 2 copies tried to go up. They came down before anyone saw them.']]
  } },
  es: { titulo: 'Un caso solo se cierra con tres cerrojos', nomes: ['La víctima está a salvo.', 'Quien lo hizo rindió cuentas.', 'No vuelve a pasar.'], faltam: ['La víctima todavía no está a salvo.', 'Quien lo hizo todavía no ha rendido cuentas.', 'Todavía puede volver a pasar.'], falta: 'Falta', aberto: 'Quien sufrió el ataque ya confirmó la solución. Nosotros seguimos aquí hasta que giren los tres.', casos: {
    4990: [['El número volvió, y la panadería atendió el primer pedido de la mañana.'], ['Seguimos tras quien se llevó el número.', true], ['El número está bajo vigilancia.', true]],
    4801: [['El taller recuperó la cuenta el día 3.'], ['40 días después, quien se apoderó de la cuenta responde ante la Justicia.'], ['Un año después, volvieron a intentarlo en el mismo taller. No pasaron.']],
    4766: [['El video desapareció de todas las plataformas.'], ['45 días después, quien hizo el video y quien pagó por él responden ante la Justicia.'], ['Un año después, intentaron subir 2 copias. Cayeron antes de que alguien las viera.']]
  } },
  fr: { titulo: 'Un cas ne se ferme qu’avec trois verrous', nomes: ['La victime est en sécurité.', 'Le responsable a répondu de ses actes.', 'Cela n’arrivera plus.'], faltam: ['La victime n’est pas encore en sécurité.', 'Le responsable n’a pas encore répondu de ses actes.', 'Cela peut encore arriver.'], falta: 'Manquant', aberto: 'La personne attaquée a déjà confirmé la solution. Nous restons jusqu’à ce que les trois verrous aient tourné.', casos: {
    4990: [['La boulangerie a retrouvé son numéro et a pris la première commande du matin.'], ['Nous traquons toujours la personne qui a pris le numéro.', true], ['Le numéro est sous surveillance.', true]],
    4801: [['Le garage a récupéré son compte le 3e jour.'], ['40 jours plus tard, la personne qui a pris le compte en répond devant la justice.'], ['Un an plus tard, nouvelle tentative contre le même garage. Elle n’est pas passée.']],
    4766: [['La vidéo a été retirée de toutes les plateformes.'], ['45 jours plus tard, la personne qui a fait la vidéo et celle qui l’a payée en répondent devant la justice.'], ['Un an plus tard, 2 copies ont tenté de remonter. Elles sont tombées avant que quelqu’un les voie.']]
  } },
  de: { titulo: 'Ein Fall ist erst mit drei Riegeln geschlossen', nomes: ['Das Opfer ist in Sicherheit.', 'Wer es getan hat, wurde zur Rechenschaft gezogen.', 'Es passiert nicht wieder.'], faltam: ['Das Opfer ist noch nicht in Sicherheit.', 'Wer es getan hat, wurde noch nicht zur Rechenschaft gezogen.', 'Es kann noch einmal passieren.'], falta: 'Fehlt', aberto: 'Wer angegriffen wurde, hat die Lösung schon bestätigt. Wir bleiben, bis alle drei Riegel vorgeschoben sind.', casos: {
    4990: [['Die Nummer ist zurück, und die Bäckerei hat die erste Bestellung des Morgens angenommen.'], ['Wir sind weiter hinter denen her, die sich die Nummer geholt haben.', true], ['Die Nummer wird überwacht.', true]],
    4801: [['Die Werkstatt hatte ihr Konto am 3. Tag zurück.'], ['40 Tage später steht vor Gericht, wer das Konto übernommen hat.'], ['Ein Jahr später haben sie es bei derselben Werkstatt noch einmal versucht. Sie kamen nicht durch.']],
    4766: [['Das Video ist auf allen Plattformen verschwunden.'], ['45 Tage später stehen beide vor Gericht: wer das Video gemacht hat und wer dafür bezahlt hat.'], ['Ein Jahr später sollten 2 Kopien online gehen. Sie waren weg, bevor jemand sie sah.']]
  } },
  ru: { titulo: 'Дело закрывается только на три замка', nomes: ['Пострадавший спасён.', 'Виновный понёс ответственность.', 'Это не повторится.'], faltam: ['Пострадавший ещё не спасён.', 'Виновный ещё не понёс ответственности.', 'Это ещё может повториться.'], falta: 'Не хватает', aberto: 'Тот, на кого напали, уже подтвердил, что всё решено. Мы остаёмся, пока не закроются все три замка.', casos: {
    4990: [['Номер вернулся, и пекарня приняла первый утренний заказ.'], ['Мы продолжаем искать того, кто увёл номер.', true], ['Номер под наблюдением.', true]],
    4801: [['Аккаунт вернулся к мастерской на 3-й день.'], ['Через 40 дней тот, кто захватил аккаунт, отвечает перед судом.'], ['Через год ту же мастерскую попытались взломать снова. Не прошли.']],
    4766: [['Видео исчезло со всех платформ.'], ['Через 45 дней тот, кто сделал видео, и тот, кто за него заплатил, отвечают перед судом.'], ['Через год кто-то попытался выложить 2 копии. Их убрали раньше, чем кто-нибудь увидел.']]
  } },
  zh: { titulo: '上齐三把锁，才算结案', nomes: ['受害者安全了。', '做这件事的人被追究了责任。', '不会再发生。'], faltam: ['受害者还没有安全。', '做这件事的人还没有被追究责任。', '还有可能再发生。'], falta: '还缺', aberto: '受到攻击的人已经确认问题解决了。我们会一直守到三把锁全部锁上。', casos: {
    4990: [['号码回来了，面包店接到了早上的第一个订单。'], ['我们还在追查拿走号码的人。', true], ['号码有人盯着。', true]],
    4801: [['第3天，修理店拿回了自己的账号。'], ['40天后，抢走账号的人正在法庭上被追究责任。'], ['一年后，有人又对同一家修理店下手。没能得逞。']],
    4766: [['这段视频已从所有平台撤下。'], ['45天后，做视频的人和出钱的人，正在法庭上被追究责任。'], ['一年后，有人想再传2份副本。还没有人看到，就被撤下了。']]
  } },
  ja: { titulo: 'ケースは、3つの錠がかかって初めて終わる', nomes: ['被害者は助かった。', 'やった者は責任を取らされた。', '二度と起きない。'], faltam: ['被害者は、まだ助かっていない。', 'やった者は、まだ責任を取らされていない。', 'また起きるおそれがある。'], falta: 'まだ', aberto: '攻撃された本人は、もう解決を確認しました。私たちは、3つの錠がすべてかかるまで離れません。', casos: {
    4990: [['番号が戻り、パン屋は朝いちばんの注文を受けました。'], ['番号を奪った者を、今も追っています。', true], ['番号は、今も見張っています。', true]],
    4801: [['3日目に、修理工場にアカウントが戻りました。'], ['40日後、アカウントを乗っ取った者は、裁判で責任を問われています。'], ['1年後、同じ修理工場がまた狙われました。侵入は防ぎました。']],
    4766: [['動画は、すべてのプラットフォームから消えました。'], ['45日後、動画を作った者も、お金を出して作らせた者も、裁判で責任を問われています。'], ['1年後、コピーが2つ、投稿されかけました。誰かの目にふれる前に、消えました。']]
  } },
  hi: { titulo: 'केस तीन तालों से ही बंद होता है', nomes: ['पीड़ित सुरक्षित है।', 'जिसने किया, उसे जवाबदेह ठहराया गया।', 'यह दोबारा नहीं होगा।'], faltam: ['पीड़ित अभी सुरक्षित नहीं है।', 'जिसने किया, उसे अभी तक जवाबदेह नहीं ठहराया गया।', 'यह अब भी दोबारा हो सकता है।'], falta: 'बाकी है', aberto: 'जिन पर हमला हुआ था, वे बता चुके हैं कि मामला सुलझ गया। जब तक तीनों ताले नहीं लगते, हम यहीं हैं।', casos: {
    4990: [['नंबर वापस आ गया, और बेकरी ने सुबह का पहला ऑर्डर ले लिया।'], ['जिसने नंबर छीना, हम अब भी उसके पीछे हैं।', true], ['नंबर पर पहरा है।', true]],
    4801: [['तीसरे दिन वर्कशॉप को अपना अकाउंट वापस मिल गया।'], ['40 दिन बाद, जिसने अकाउंट छीना था, उस पर अदालत में मुकदमा चल रहा है।'], ['एक साल बाद उसी वर्कशॉप पर फिर कोशिश हुई। इस बार घुस नहीं पाए।']],
    4766: [['वीडियो हर प्लेटफ़ॉर्म से हट गया।'], ['45 दिन बाद, जिसने वीडियो बनाया और जिसने उसके पैसे दिए, दोनों पर अदालत में मुकदमा चल रहा है।'], ['एक साल बाद 2 कॉपियाँ फिर डालने की कोशिश हुई। किसी के देखने से पहले ही हट गईं।']]
  } },
  bn: { titulo: 'তিনটা তালা লাগলে তবেই কেস বন্ধ হয়', nomes: ['ভুক্তভোগী নিরাপদ।', 'যে করেছে, তাকে জবাবদিহি করতে হয়েছে।', 'এমন আর ঘটবে না।'], faltam: ['ভুক্তভোগী এখনো নিরাপদ নন।', 'যে করেছে, তাকে এখনো জবাবদিহি করতে হয়নি।', 'এমন এখনো আবার ঘটতে পারে।'], falta: 'বাকি', aberto: 'যাঁর ওপর হামলা হয়েছিল, তিনি নিশ্চিত করেছেন যে সমাধান হয়েছে। তিনটা তালাই না লাগা পর্যন্ত আমরা আছি।', casos: {
    4990: [['নম্বরটা ফিরে এসেছে, আর বেকারি সকালের প্রথম অর্ডারটা নিয়েছে।'], ['নম্বরটা যে দখল করেছিল, আমরা এখনো তার পেছনে আছি।', true], ['নম্বরটা পাহারায় আছে।', true]],
    4801: [['তৃতীয় দিনে গ্যারেজ নিজের অ্যাকাউন্ট ফিরে পেয়েছে।'], ['40 দিন পর, অ্যাকাউন্টটা যে দখল করেছিল, আদালতে তার বিচার চলছে।'], ['এক বছর পর একই গ্যারেজে আবার চেষ্টা হয়েছিল। ঢুকতে পারেনি।']],
    4766: [['ভিডিওটা সব প্ল্যাটফর্ম থেকে সরেছে।'], ['45 দিন পর, ভিডিওটা যে বানিয়েছে আর যে তার জন্য টাকা দিয়েছে, আদালতে দুজনেরই বিচার চলছে।'], ['এক বছর পর 2টা কপি আবার তোলার চেষ্টা হয়েছিল। কেউ দেখার আগেই সরে গেছে।']]
  } },
  ur: { titulo: 'کیس تین تالوں سے ہی بند ہوتا ہے', nomes: ['متاثرہ شخص محفوظ ہے۔', 'جس نے کیا، اسے جواب دہ ٹھہرایا گیا۔', 'یہ دوبارہ نہیں ہوگا۔'], faltam: ['متاثرہ شخص ابھی محفوظ نہیں ہے۔', 'جس نے کیا، اسے ابھی تک جواب دہ نہیں ٹھہرایا گیا۔', 'یہ اب بھی دوبارہ ہو سکتا ہے۔'], falta: 'باقی ہے', aberto: 'جن پر حملہ ہوا تھا، وہ حل کی تصدیق کر چکے ہیں۔ جب تک تینوں تالے نہیں لگتے، ہم یہیں ہیں۔', casos: {
    4990: [['نمبر واپس آ گیا، اور بیکری نے صبح کا پہلا آرڈر لے لیا۔'], ['جس نے نمبر چھینا، ہم اب بھی اس کے پیچھے ہیں۔', true], ['نمبر پر پہرا ہے۔', true]],
    4801: [['تیسرے دن ورکشاپ کو اپنا اکاؤنٹ واپس مل گیا۔'], ['40 دن بعد، جس نے اکاؤنٹ چھینا تھا، اس پر عدالت میں مقدمہ چل رہا ہے۔'], ['ایک سال بعد اسی ورکشاپ پر پھر کوشش ہوئی۔ اس بار گھس نہیں پائے۔']],
    4766: [['ویڈیو ہر پلیٹ فارم سے ہٹ گئی۔'], ['45 دن بعد، جس نے ویڈیو بنائی اور جس نے اس کے پیسے دیے، دونوں پر عدالت میں مقدمہ چل رہا ہے۔'], ['ایک سال بعد 2 کاپیاں دوبارہ ڈالنے کی کوشش ہوئی۔ کسی کے دیکھنے سے پہلے ہی ہٹ گئیں۔']]
  } },
  ar: { titulo: 'لا تُغلق القضية إلا بثلاثة أقفال', nomes: ['الضحية في أمان.', 'حوسب الفاعل.', 'لن يتكرر الأمر.'], faltam: ['الضحية ليست في أمان بعد.', 'لم يُحاسَب الفاعل بعد.', 'ما زال من الممكن أن يتكرر الأمر.'], falta: 'ناقص', aberto: 'من تعرض للهجوم أكد الحل. ونحن باقون حتى تُغلق الأقفال الثلاثة.', casos: {
    4990: [['عاد الرقم، واستقبل المخبز أول طلب في الصباح.'], ['ما زلنا نلاحق من أخذ الرقم.', true], ['الرقم تحت المراقبة.', true]],
    4801: [['عاد الحساب إلى ورشة التصليح في اليوم الثالث.'], ['بعد 40 يوما، يُحاسَب أمام القضاء من استولى على الحساب.'], ['بعد سنة، حاولوا مرة أخرى مع الورشة نفسها. ولم ينجحوا.']],
    4766: [['أُزيل الفيديو من كل المنصات.'], ['بعد 45 يوما، يُحاسَب أمام القضاء من صنع الفيديو ومن دفع ثمنه.'], ['بعد سنة، جرت محاولة لنشر نسختين. وأُزيلتا قبل أن يراهما أحد.']]
  } },
  id: { titulo: 'Kasus hanya ditutup kalau ketiga gemboknya terkunci', nomes: ['Korban sudah selamat.', 'Pelakunya sudah dimintai pertanggungjawaban.', 'Tidak akan terulang.'], faltam: ['Korban belum selamat.', 'Pelakunya belum dimintai pertanggungjawaban.', 'Masih bisa terulang.'], falta: 'Belum', aberto: 'Orang yang diserang sudah memastikan masalahnya selesai. Kami tetap di sini sampai ketiganya terkunci.', casos: {
    4990: [['Nomornya kembali, dan toko roti itu melayani pesanan pertama pagi itu.'], ['Kami masih mengejar siapa yang mengambil nomor itu.', true], ['Nomor itu terus kami awasi.', true]],
    4801: [['Bengkel itu mendapatkan kembali akunnya pada hari ke-3.'], ['40 hari kemudian, orang yang mengambil akun itu diadili di pengadilan.'], ['Setahun kemudian, ada yang mencoba lagi di bengkel yang sama. Tidak lolos.']],
    4766: [['Video itu sudah diturunkan dari semua platform.'], ['45 hari kemudian, pembuat video itu dan orang yang membayarnya diadili di pengadilan.'], ['Setahun kemudian, ada 2 salinan yang coba diunggah lagi. Keduanya diturunkan sebelum ada yang melihat.']]
  } },
  sw: { titulo: 'Kesi haifungwi bila kufuli tatu', nomes: ['Mwathiriwa yuko salama.', 'Aliyefanya amewajibishwa.', 'Haitatokea tena.'], faltam: ['Mwathiriwa bado hayuko salama.', 'Aliyefanya bado hajawajibishwa.', 'Bado inaweza kutokea tena.'], falta: 'Inakosekana', aberto: 'Aliyeshambuliwa tayari amethibitisha suluhisho. Sisi tunabaki hadi kufuli zote tatu zifungwe.', casos: {
    4990: [['Namba imerudi, na duka la mikate limepokea oda ya kwanza ya asubuhi.'], ['Bado tunamsaka aliyeichukua namba.', true], ['Namba iko chini ya uangalizi.', true]],
    4801: [['Gereji ilirudishiwa akaunti yake siku ya 3.'], ['Siku 40 baadaye, aliyeichukua akaunti anajibu mashtaka mahakamani.'], ['Mwaka mmoja baadaye, walijaribu tena kwenye gereji ileile. Hawakufanikiwa kuingia.']],
    4766: [['Video imeondolewa kwenye majukwaa yote.'], ['Siku 45 baadaye, aliyetengeneza video na aliyeilipia wanajibu mashtaka mahakamani.'], ['Mwaka mmoja baadaye, kulikuwa na jaribio la kupakia nakala 2. Ziliondolewa kabla ya mtu yeyote kuziona.']]
  } }
};
/** { titulo, linhas: [[name, text, missing]], aberto } of the case, or null if it has not ended or the language does not have the sentences yet */
export function trancasDo(caso, lingua) {
  const L = TRANCAS[lingua.split('-')[0]], c = caso.estado === 'solucionado' && L?.casos[caso.numero]; if (!c) return null;
  return { titulo: L.titulo, falta: L.falta, linhas: c.map(([texto, falta], i) => [(falta ? L.faltam : L.nomes)[i], texto, falta === true]), aberto: c.some(x => x[1]) ? L.aberto : null };
}
