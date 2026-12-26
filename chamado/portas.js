// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The four doors (the menu and the top of the main page) and the centre of the six groups.
export const PORTAS = {
  pt: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'Preciso de ajuda', linhas: [['porta/', 'Fui atacado'], ['porta/#negocio', 'Atacaram o meu negócio'], ['porta/#denuncia', 'Vi um crime'], ['contatos/', 'Contatos oficiais']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Quero ajudar', linhas: [['casa/', 'Escolher a minha frente'], ['doar/#tempo', 'Tenho uma hora'], ['para/', 'Não sei por onde começar'], ['videos/', 'Espalhar os vídeos']] },
      { id: 'entender', icone: 'historia', nome: 'Quero entender', linhas: [['manifesto/', 'O manifesto'], ['plano/', 'O plano'], ['cargos/', 'Quem é quem'], ['anonimos/', 'Por que somos anônimos'], ['perguntas/', 'Perguntas'], ['imprensa/', 'Imprensa'], ['voz/abertura/', 'Ver a abertura']] },
      { id: 'doar', icone: 'guardado', nome: 'Quero doar', linhas: [['doar/', 'Tempo, máquina ou dinheiro']] }
    ],
    ia: 'A nossa IA',
    ideia: { nome: 'A sua ideia', h: 'O que falta aqui?', p: 'Conte o que você melhoraria. As melhores ideias viram missão.', botao: 'Contar a minha ideia' }
  },
  en: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'I need help', linhas: [['porta/', 'I was attacked'], ['porta/#negocio', 'My business was attacked'], ['porta/#denuncia', 'I saw a crime'], ['contatos/', 'Official contacts']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'I want to help', linhas: [['casa/', 'Choose my front'], ['doar/#tempo', 'I have an hour'], ['para/', 'I don’t know where to start'], ['videos/', 'Spread the videos']] },
      { id: 'entender', icone: 'historia', nome: 'I want to understand', linhas: [['manifesto/', 'The manifesto'], ['plano/', 'The plan'], ['cargos/', 'Who is who'], ['anonimos/', 'Why we are anonymous'], ['perguntas/', 'Questions'], ['imprensa/', 'Press'], ['voz/abertura/', 'Watch the opening']] },
      { id: 'doar', icone: 'guardado', nome: 'I want to give', linhas: [['doar/', 'Time, machines or money']] }
    ],
    ia: 'Our AI',
    ideia: { nome: 'Your idea', h: 'What is missing here?', p: 'Tell us what you would improve. The best ideas become missions.', botao: 'Share my idea' }
  },
  es: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'Necesito ayuda', linhas: [['porta/', 'Me atacaron'], ['porta/#negocio', 'Atacaron mi negocio'], ['porta/#denuncia', 'Vi un delito'], ['contatos/', 'Contactos oficiales']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Quiero ayudar', linhas: [['casa/', 'Elegir mi grupo'], ['doar/#tempo', 'Tengo una hora'], ['para/', 'No sé por dónde empezar'], ['videos/', 'Difundir los videos']] },
      { id: 'entender', icone: 'historia', nome: 'Quiero entender', linhas: [['manifesto/', 'El manifiesto'], ['plano/', 'El plan'], ['cargos/', 'Quién es quién'], ['anonimos/', 'Por qué somos anónimos'], ['perguntas/', 'Preguntas'], ['imprensa/', 'Prensa (en inglés)'], ['voz/abertura/', 'Ver la película de apertura']] },
      { id: 'doar', icone: 'guardado', nome: 'Quiero donar', linhas: [['doar/', 'Tiempo, máquina o dinero']] }
    ],
    ia: 'Nuestra IA',
    ideia: { nome: 'Tu idea', h: '¿Qué falta aquí?', p: 'Cuenta qué mejorarías. Las mejores ideas se convierten en misiones.', botao: 'Contar mi idea' }
  },
  fr: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'J’ai besoin d’aide', linhas: [['porta/', 'J’ai subi une attaque'], ['porta/#negocio', 'Mon activité a été attaquée'], ['porta/#denuncia', 'J’ai vu un crime ou un délit'], ['contatos/', 'Contacts officiels']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Je veux aider', linhas: [['casa/', 'Choisir mon chantier'], ['doar/#tempo', 'J’ai une heure'], ['para/', 'Je ne sais pas par où commencer'], ['videos/', 'Faire circuler les vidéos']] },
      { id: 'entender', icone: 'historia', nome: 'Je veux comprendre', linhas: [['manifesto/', 'Le manifeste'], ['plano/', 'Le plan'], ['cargos/', 'Qui est qui'], ['anonimos/', 'Pourquoi nous sommes anonymes'], ['perguntas/', 'Questions'], ['imprensa/', 'Presse (en anglais)'], ['voz/abertura/', 'Voir le film d’ouverture']] },
      { id: 'doar', icone: 'guardado', nome: 'Je veux donner', linhas: [['doar/', 'Du temps, une machine ou de l’argent']] }
    ],
    ia: 'Notre IA',
    ideia: { nome: 'Votre idée', h: 'Qu’est-ce qui manque ici ?', p: 'Dites ce que vous amélioreriez. Les meilleures idées deviennent des missions.', botao: 'Partager mon idée' }
  },
  de: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'Ich brauche Hilfe', linhas: [['porta/', 'Ich wurde angegriffen'], ['porta/#negocio', 'Mein Betrieb wurde angegriffen'], ['porta/#denuncia', 'Ich habe eine Straftat gesehen'], ['contatos/', 'Offizielle Kontakte']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Ich will helfen', linhas: [['casa/', 'Meine Gruppe finden'], ['doar/#tempo', 'Ich habe eine Stunde'], ['para/', 'Ich weiß nicht, wo ich anfangen soll'], ['videos/', 'Die Videos verbreiten']] },
      { id: 'entender', icone: 'historia', nome: 'Ich will verstehen', linhas: [['manifesto/', 'Das Manifest'], ['plano/', 'Der Plan'], ['cargos/', 'Wer ist wer'], ['anonimos/', 'Warum wir anonym sind'], ['perguntas/', 'Fragen'], ['imprensa/', 'Presse (auf Englisch)'], ['voz/abertura/', 'Den Film ansehen']] },
      { id: 'doar', icone: 'guardado', nome: 'Ich will spenden', linhas: [['doar/', 'Zeit, Rechner oder Geld']] }
    ],
    ia: 'Unsere KI',
    ideia: { nome: 'Deine Idee', h: 'Was fehlt hier?', p: 'Erzähl, was du besser machen würdest. Aus den besten Ideen werden Missionen.', botao: 'Meine Idee erzählen' }
  },
  ru: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'Мне нужна помощь', linhas: [['porta/', 'На меня напали'], ['porta/#negocio', 'Мой бизнес атаковали'], ['porta/#denuncia', 'Я знаю о преступлении'], ['contatos/', 'Официальные контакты']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Хочу помочь', linhas: [['casa/', 'Выбрать своё направление'], ['doar/#tempo', 'У меня есть час'], ['para/', 'Не знаю, с чего начать'], ['videos/', 'Поделиться видео']] },
      { id: 'entender', icone: 'historia', nome: 'Хочу понять', linhas: [['manifesto/', 'Манифест'], ['plano/', 'План'], ['cargos/', 'Кто есть кто'], ['anonimos/', 'Почему мы анонимны'], ['perguntas/', 'Вопросы'], ['imprensa/', 'Для прессы (на английском)'], ['voz/abertura/', 'Посмотреть фильм']] },
      { id: 'doar', icone: 'guardado', nome: 'Хочу поддержать', linhas: [['doar/', 'Время, техника или деньги']] }
    ],
    ia: 'Наш ИИ',
    ideia: { nome: 'Ваша идея', h: 'Чего здесь не хватает?', p: 'Расскажите, что бы вы улучшили. Лучшие идеи станут миссиями.', botao: 'Рассказать о своей идее' }
  },
  zh: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: '我需要帮助', linhas: [['porta/', '我被攻击了'], ['porta/#negocio', '我的店铺或机构被攻击了'], ['porta/#denuncia', '我看到有人犯罪'], ['contatos/', '官方联系方式']] },
      { id: 'ajudar', icone: 'pessoa', nome: '我想帮忙', linhas: [['casa/', '挑选我的小组'], ['doar/#tempo', '我有一个小时'], ['para/', '不知道从哪里开始'], ['videos/', '转发视频']] },
      { id: 'entender', icone: 'historia', nome: '我想了解', linhas: [['manifesto/', '宣言'], ['plano/', '计划'], ['cargos/', '谁负责什么'], ['anonimos/', '我们为什么匿名'], ['perguntas/', '问答'], ['imprensa/', '媒体（英文）'], ['voz/abertura/', '看开场短片']] },
      { id: 'doar', icone: 'guardado', nome: '我想出一份力', linhas: [['doar/', '时间、机器或钱']] }
    ],
    ia: '我们的AI',
    ideia: { nome: '你的想法', h: '这里还缺什么？', p: '说说你会怎么改进。最好的想法会变成任务。', botao: '说说我的想法' }
  },
  ja: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: '助けてほしい', linhas: [['porta/', '攻撃された'], ['porta/#negocio', '店や会社、施設が攻撃された'], ['porta/#denuncia', '犯罪を見た'], ['contatos/', '公式の連絡先']] },
      { id: 'ajudar', icone: 'pessoa', nome: '手伝いたい', linhas: [['casa/', '自分のチームを選ぶ'], ['doar/#tempo', '1時間ならある'], ['para/', '何から始めればいいか分からない'], ['videos/', '動画を広める']] },
      { id: 'entender', icone: 'historia', nome: '知りたい', linhas: [['manifesto/', '宣言'], ['plano/', '計画'], ['cargos/', '誰が何をするか'], ['anonimos/', '名前を出さない理由'], ['perguntas/', '質問'], ['imprensa/', '報道関係の方へ（英語）'], ['voz/abertura/', 'オープニング映像を見る']] },
      { id: 'doar', icone: 'guardado', nome: '力を貸したい', linhas: [['doar/', '時間、機械、お金']] }
    ],
    ia: '私たちのAI',
    ideia: { nome: 'あなたのアイデア', h: 'ここに足りないものは？', p: 'もっとよくなると思うことを教えてください。よいアイデアはミッションになります。', botao: 'アイデアを伝える' }
  },
  hi: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'मुझे मदद चाहिए', linhas: [['porta/', 'मुझ पर हमला हुआ'], ['porta/#negocio', 'मेरे कारोबार पर हमला हुआ'], ['porta/#denuncia', 'मैंने अपराध होते देखा'], ['contatos/', 'आधिकारिक संपर्क']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'मुझे मदद करनी है', linhas: [['casa/', 'मेरी टीम चुनें'], ['doar/#tempo', 'मेरे पास एक घंटा है'], ['para/', 'समझ नहीं आ रहा, कहाँ से शुरू करूँ'], ['videos/', 'वीडियो फैलाएँ']] },
      { id: 'entender', icone: 'historia', nome: 'मुझे समझना है', linhas: [['manifesto/', 'हमारी बात'], ['plano/', 'योजना'], ['cargos/', 'कौन क्या करता है'], ['anonimos/', 'हम गुमनाम क्यों हैं'], ['perguntas/', 'सवाल'], ['imprensa/', 'प्रेस (अंग्रेज़ी में)'], ['voz/abertura/', 'शुरुआती फ़िल्म देखें']] },
      { id: 'doar', icone: 'guardado', nome: 'मुझे योगदान देना है', linhas: [['doar/', 'समय, मशीन या पैसा']] }
    ],
    ia: 'हमारी AI',
    ideia: { nome: 'आपका सुझाव', h: 'यहाँ क्या कमी है?', p: 'बताइए, यहाँ क्या बेहतर हो सकता है। सबसे अच्छे सुझाव मिशन बनते हैं।', botao: 'अपना सुझाव बताएँ' }
  },
  bn: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'আমার সাহায্য দরকার', linhas: [['porta/', 'আমার ওপর হামলা হয়েছে'], ['porta/#negocio', 'আমার ব্যবসায় হামলা হয়েছে'], ['porta/#denuncia', 'আমি অপরাধ হতে দেখেছি'], ['contatos/', 'অফিশিয়াল যোগাযোগের নম্বর']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'আমি সাহায্য করতে চাই', linhas: [['casa/', 'আমার টিম বেছে নিই'], ['doar/#tempo', 'আমার হাতে এক ঘণ্টা আছে'], ['para/', 'কোথা থেকে শুরু করব জানি না'], ['videos/', 'ভিডিও ছড়িয়ে দিন']] },
      { id: 'entender', icone: 'historia', nome: 'আমি বুঝতে চাই', linhas: [['manifesto/', 'আমাদের কথা'], ['plano/', 'পরিকল্পনা'], ['cargos/', 'কে কী করেন'], ['anonimos/', 'আমরা কেন নাম জানাই না'], ['perguntas/', 'প্রশ্ন'], ['imprensa/', 'সংবাদমাধ্যম (ইংরেজিতে)'], ['voz/abertura/', 'শুরুর ফিল্ম দেখুন']] },
      { id: 'doar', icone: 'guardado', nome: 'আমি দান করতে চাই', linhas: [['doar/', 'সময়, মেশিন বা টাকা']] }
    ],
    ia: 'আমাদের এআই',
    ideia: { nome: 'আপনার ভাবনা', h: 'এখানে কী নেই?', p: 'বলুন, আপনি কী আরও ভালো করতেন। সেরা ভাবনাগুলো মিশন হয়ে যায়।', botao: 'আমার ভাবনা জানাই' }
  },
  ur: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'مجھے مدد چاہیے', linhas: [['porta/', 'مجھ پر حملہ ہوا'], ['porta/#negocio', 'میرے کاروبار پر حملہ ہوا'], ['porta/#denuncia', 'میں نے جرم ہوتے دیکھا'], ['contatos/', 'سرکاری رابطے']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'مجھے مدد کرنی ہے', linhas: [['casa/', 'میری ٹیم چنیں'], ['doar/#tempo', 'میرے پاس ایک گھنٹہ ہے'], ['para/', 'سمجھ نہیں آ رہا، کہاں سے شروع کروں'], ['videos/', 'ویڈیوز پھیلائیں']] },
      { id: 'entender', icone: 'historia', nome: 'مجھے سمجھنا ہے', linhas: [['manifesto/', 'ہمارا اعلان'], ['plano/', 'منصوبہ'], ['cargos/', 'کون کیا کرتا ہے'], ['anonimos/', 'ہم گمنام کیوں ہیں'], ['perguntas/', 'سوال'], ['imprensa/', 'پریس (انگریزی میں)'], ['voz/abertura/', 'شروع کی فلم دیکھیں']] },
      { id: 'doar', icone: 'guardado', nome: 'مجھے حصہ ڈالنا ہے', linhas: [['doar/', 'وقت، مشین یا پیسہ']] }
    ],
    ia: 'ہماری اے آئی',
    ideia: { nome: 'آپ کی تجویز', h: 'یہاں کیا کمی ہے؟', p: 'بتائیں، یہاں کیا بہتر ہو سکتا ہے۔ بہترین تجویزیں مشن بن جاتی ہیں۔', botao: 'اپنی تجویز بتائیں' }
  },
  ar: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'أحتاج إلى مساعدة', linhas: [['porta/', 'تعرضت لهجوم'], ['porta/#negocio', 'تعرض متجري أو شركتي لهجوم'], ['porta/#denuncia', 'رأيت جريمة'], ['contatos/', 'جهات الاتصال الرسمية']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'أريد أن أساعد', linhas: [['casa/', 'اختيار مجالي'], ['doar/#tempo', 'لدي ساعة'], ['para/', 'لا أعرف من أين أبدأ'], ['videos/', 'نشر الفيديوهات']] },
      { id: 'entender', icone: 'historia', nome: 'أريد أن أفهم', linhas: [['manifesto/', 'البيان'], ['plano/', 'الخطة'], ['cargos/', 'من يفعل ماذا'], ['anonimos/', 'لماذا لا نكشف أسماءنا'], ['perguntas/', 'الأسئلة'], ['imprensa/', 'الصحافة (بالإنجليزية)'], ['voz/abertura/', 'مشاهدة الفيلم']] },
      { id: 'doar', icone: 'guardado', nome: 'أريد أن أساهم', linhas: [['doar/', 'وقت أو جهاز أو مال']] }
    ],
    ia: 'ذكاؤنا الاصطناعي',
    ideia: { nome: 'فكرتك', h: 'ما الذي ينقص هنا؟', p: 'ما الذي يمكن تحسينه برأيك؟ أفضل الأفكار تصبح مهام.', botao: 'مشاركة فكرتي' }
  },
  id: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'Aku butuh bantuan', linhas: [['porta/', 'Aku diserang'], ['porta/#negocio', 'Usahaku diserang'], ['porta/#denuncia', 'Aku melihat kejahatan'], ['contatos/', 'Kontak resmi']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Aku ingin membantu', linhas: [['casa/', 'Pilih timku'], ['doar/#tempo', 'Aku punya satu jam'], ['para/', 'Aku tidak tahu harus mulai dari mana'], ['videos/', 'Sebarkan videonya']] },
      { id: 'entender', icone: 'historia', nome: 'Aku ingin mengerti', linhas: [['manifesto/', 'Manifesto'], ['plano/', 'Rencana'], ['cargos/', 'Daftar peran'], ['anonimos/', 'Kenapa kami anonim'], ['perguntas/', 'Tanya jawab'], ['imprensa/', 'Pers (dalam bahasa Inggris)'], ['voz/abertura/', 'Tonton film pembuka']] },
      { id: 'doar', icone: 'guardado', nome: 'Aku ingin menyumbang', linhas: [['doar/', 'Waktu, komputer, atau uang']] }
    ],
    ia: 'AI kita',
    ideia: { nome: 'Idemu', h: 'Apa yang kurang di sini?', p: 'Ceritakan apa yang akan kamu perbaiki. Ide terbaik menjadi misi.', botao: 'Ceritakan ideku' }
  },
  sw: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'Nahitaji msaada', linhas: [['porta/', 'Nimeshambuliwa'], ['porta/#negocio', 'Biashara yangu imeshambuliwa'], ['porta/#denuncia', 'Nimeona uhalifu'], ['contatos/', 'Namba na huduma rasmi']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Nataka kusaidia', linhas: [['casa/', 'Chagua timu yako'], ['doar/#tempo', 'Nina saa moja'], ['para/', 'Sijui nianzie wapi'], ['videos/', 'Sambaza video']] },
      { id: 'entender', icone: 'historia', nome: 'Nataka kuelewa', linhas: [['manifesto/', 'Tamko letu'], ['plano/', 'Mpango'], ['cargos/', 'Nani ni nani'], ['anonimos/', 'Kwa nini hatutaji majina yetu'], ['perguntas/', 'Maswali'], ['imprensa/', 'Vyombo vya habari (kwa Kiingereza)'], ['voz/abertura/', 'Tazama filamu']] },
      { id: 'doar', icone: 'guardado', nome: 'Nataka kuchangia', linhas: [['doar/', 'Muda, mashine au pesa']] }
    ],
    ia: 'AI yetu',
    ideia: { nome: 'Wazo lako', h: 'Nini kinakosekana hapa?', p: 'Tuambie ungeboresha nini. Mawazo bora yanakuwa kazi maalumu.', botao: 'Toa wazo langu' }
  }
};
