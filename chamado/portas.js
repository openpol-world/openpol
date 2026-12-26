// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The four doors (the menu and the top of the main page) and the centre of the six groups.
export const PORTAS = {
  pt: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'Preciso de ajuda', linhas: [['porta/#agora', 'Estou em perigo agora'], ['porta/', 'Fui atacado'], ['porta/#negocio', 'Atacaram o meu negócio'], ['porta/#denuncia', 'Denúncia'], ['oficial/', 'É mesmo a OpenPOL?'], ['contatos/', 'Contatos oficiais']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Fazer parte', linhas: [['para/', 'Por onde eu começo?'], ['casa/', 'As missões'], ['videos/#filmar', 'Filmar a sua cena'], ['videos/', 'Espalhar os vídeos'], ['doar/', 'Doar']] },
      { id: 'entender', icone: 'historia', nome: 'Entender', linhas: [['manifesto/', 'O manifesto'], ['plano/', 'O plano'], ['cargos/', 'Quem é quem'], ['perguntas/', 'Perguntas'], ['imprensa/', 'Imprensa']] },
      { id: 'doar', icone: 'guardado', nome: 'Contribuir', linhas: [['doar/#tempo', 'Tempo'], ['doar/#maquina', 'Equipamento'], ['doar/#dinheiro', 'Recursos'], ['doar/#caixa', 'As contas, à vista']] }
    ],
    casos: 'Casos', ia: 'A nossa IA',
    ideia: { nome: 'A sua ideia', h: 'O que falta aqui?', p: 'Conte o que você melhoraria. As melhores ideias viram missão.', botao: 'Contar a minha ideia' }
  },
  en: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'I need help', linhas: [['porta/#agora', 'I am in danger now'], ['porta/', 'I was attacked'], ['porta/#negocio', 'My business was attacked'], ['porta/#denuncia', 'Report a crime'], ['oficial/', 'Is this really OpenPOL?'], ['contatos/', 'Official contacts']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Be part of it', linhas: [['para/', 'Where do I start?'], ['casa/', 'The missions'], ['videos/#filmar', 'Film your own scene'], ['videos/', 'Spread the videos'], ['doar/', 'Give']] },
      { id: 'entender', icone: 'historia', nome: 'Understand', linhas: [['manifesto/', 'The manifesto'], ['plano/', 'The plan'], ['cargos/', 'Who is who'], ['perguntas/', 'Questions'], ['imprensa/', 'Press']] },
      { id: 'doar', icone: 'guardado', nome: 'Contribute', linhas: [['doar/#tempo', 'Time'], ['doar/#maquina', 'Equipment'], ['doar/#dinheiro', 'Resources'], ['doar/#caixa', 'The accounts, in plain sight']] }
    ],
    casos: 'Cases', ia: 'Our AI',
    ideia: { nome: 'Your idea', h: 'What is missing here?', p: 'Tell us what you would improve. The best ideas become missions.', botao: 'Share my idea' }
  },
  es: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'Necesito ayuda', linhas: [['porta/#agora', 'Estoy en peligro ahora'], ['porta/', 'Me atacaron'], ['porta/#negocio', 'Atacaron mi negocio'], ['porta/#denuncia', 'Denuncia'], ['oficial/', '¿De verdad es OpenPOL?'], ['contatos/', 'Contactos oficiales']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Formar parte', linhas: [['para/', '¿Por dónde empiezo?'], ['casa/', 'Las misiones'], ['videos/#filmar', 'Filma tu propia escena'], ['videos/', 'Difundir los videos'], ['doar/', 'Donar']] },
      { id: 'entender', icone: 'historia', nome: 'Entender', linhas: [['manifesto/', 'El manifiesto'], ['plano/', 'El plan'], ['cargos/', 'Quién es quién'], ['perguntas/', 'Preguntas'], ['imprensa/', 'Prensa']] },
      { id: 'doar', icone: 'guardado', nome: 'Contribuir', linhas: [['doar/#tempo', 'Tiempo'], ['doar/#maquina', 'Equipamiento'], ['doar/#dinheiro', 'Recursos'], ['doar/#caixa', 'Las cuentas, a la vista']] }
    ],
    casos: 'Casos', ia: 'Nuestra IA',
    ideia: { nome: 'Tu idea', h: '¿Qué falta aquí?', p: 'Cuenta qué mejorarías. Las mejores ideas se convierten en misiones.', botao: 'Contar mi idea' }
  },
  fr: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'J’ai besoin d’aide', linhas: [['porta/#agora', 'Je suis en danger maintenant'], ['porta/', 'J’ai subi une attaque'], ['porta/#negocio', 'Mon activité a été attaquée'], ['porta/#denuncia', 'Signalement'], ['oficial/', 'Est-ce vraiment OpenPOL ?'], ['contatos/', 'Contacts officiels']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Nous rejoindre', linhas: [['para/', 'Par où je commence ?'], ['casa/', 'Les missions'], ['videos/#filmar', 'Filmez votre propre scène'], ['videos/', 'Faire circuler les vidéos'], ['doar/', 'Donner']] },
      { id: 'entender', icone: 'historia', nome: 'Comprendre', linhas: [['manifesto/', 'Le manifeste'], ['plano/', 'Le plan'], ['cargos/', 'Qui est qui'], ['perguntas/', 'Questions'], ['imprensa/', 'Presse']] },
      { id: 'doar', icone: 'guardado', nome: 'Contribuer', linhas: [['doar/#tempo', 'Du temps'], ['doar/#maquina', 'Du matériel'], ['doar/#dinheiro', 'Des ressources'], ['doar/#caixa', 'Les comptes, visibles par tous']] }
    ],
    casos: 'Dossiers', ia: 'Notre IA',
    ideia: { nome: 'Votre idée', h: 'Qu’est-ce qui manque ici ?', p: 'Dites ce que vous amélioreriez. Les meilleures idées deviennent des missions.', botao: 'Partager mon idée' }
  },
  de: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'Ich brauche Hilfe', linhas: [['porta/#agora', 'Ich bin jetzt in Gefahr'], ['porta/', 'Ich wurde angegriffen'], ['porta/#negocio', 'Mein Betrieb wurde angegriffen'], ['porta/#denuncia', 'Straftat melden'], ['oficial/', 'Ist das wirklich OpenPOL?'], ['contatos/', 'Offizielle Kontakte']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Dabei sein', linhas: [['para/', 'Wo fange ich an?'], ['casa/', 'Die Missionen'], ['videos/#filmar', 'Dreh deine eigene Szene'], ['videos/', 'Die Videos verbreiten'], ['doar/', 'Spenden']] },
      { id: 'entender', icone: 'historia', nome: 'Verstehen', linhas: [['manifesto/', 'Das Manifest'], ['plano/', 'Der Plan'], ['cargos/', 'Wer ist wer'], ['perguntas/', 'Fragen'], ['imprensa/', 'Presse']] },
      { id: 'doar', icone: 'guardado', nome: 'Mitmachen', linhas: [['doar/#tempo', 'Zeit'], ['doar/#maquina', 'Technik'], ['doar/#dinheiro', 'Mittel'], ['doar/#caixa', 'Die Kasse, für alle sichtbar']] }
    ],
    casos: 'Fälle', ia: 'Unsere KI',
    ideia: { nome: 'Deine Idee', h: 'Was fehlt hier?', p: 'Erzähl, was du besser machen würdest. Aus den besten Ideen werden Missionen.', botao: 'Meine Idee erzählen' }
  },
  ru: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'Мне нужна помощь', linhas: [['porta/#agora', 'Я сейчас в опасности'], ['porta/', 'На меня напали'], ['porta/#negocio', 'Мой бизнес атаковали'], ['porta/#denuncia', 'Сообщить о преступлении'], ['oficial/', 'Это правда OpenPOL?'], ['contatos/', 'Официальные контакты']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Присоединиться', linhas: [['para/', 'С чего мне начать?'], ['casa/', 'Миссии'], ['videos/#filmar', 'Снимите свою сцену'], ['videos/', 'Поделиться видео'], ['doar/', 'Донат']] },
      { id: 'entender', icone: 'historia', nome: 'Разобраться', linhas: [['manifesto/', 'Манифест'], ['plano/', 'План'], ['cargos/', 'Кто есть кто'], ['perguntas/', 'Вопросы'], ['imprensa/', 'Для прессы']] },
      { id: 'doar', icone: 'guardado', nome: 'Внести вклад', linhas: [['doar/#tempo', 'Время'], ['doar/#maquina', 'Техника'], ['doar/#dinheiro', 'Средства'], ['doar/#caixa', 'Касса, у всех на виду']] }
    ],
    casos: 'Дела', ia: 'Наш ИИ',
    ideia: { nome: 'Ваша идея', h: 'Чего здесь не хватает?', p: 'Расскажите, что бы вы улучшили. Лучшие идеи станут миссиями.', botao: 'Рассказать о своей идее' }
  },
  zh: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: '我需要帮助', linhas: [['porta/#agora', '我现在有危险'], ['porta/', '我被攻击了'], ['porta/#negocio', '我的店铺或机构被攻击了'], ['porta/#denuncia', '举报犯罪'], ['oficial/', '真的是OpenPOL吗？'], ['contatos/', '官方联系方式']] },
      { id: 'ajudar', icone: 'pessoa', nome: '加入我们', linhas: [['para/', '我从哪里开始？'], ['casa/', '任务'], ['videos/#filmar', '拍出你的那一幕'], ['videos/', '转发视频'], ['doar/', '捐款']] },
      { id: 'entender', icone: 'historia', nome: '了解我们', linhas: [['manifesto/', '宣言'], ['plano/', '计划'], ['cargos/', '谁负责什么'], ['perguntas/', '问答'], ['imprensa/', '媒体']] },
      { id: 'doar', icone: 'guardado', nome: '出一份力', linhas: [['doar/#tempo', '时间'], ['doar/#maquina', '设备'], ['doar/#dinheiro', '资金'], ['doar/#caixa', '账目，谁都能看']] }
    ],
    casos: '案件', ia: '我们的AI',
    ideia: { nome: '你的想法', h: '这里还缺什么？', p: '说说你会怎么改进。最好的想法会变成任务。', botao: '说说我的想法' }
  },
  ja: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: '助けてほしい', linhas: [['porta/#agora', '今、身の危険がある'], ['porta/', '攻撃された'], ['porta/#negocio', '店や会社、施設が攻撃された'], ['porta/#denuncia', '通報'], ['oficial/', '本当にOpenPOL？'], ['contatos/', '公式の連絡先']] },
      { id: 'ajudar', icone: 'pessoa', nome: '仲間になる', linhas: [['para/', 'どこから始めればいい？'], ['casa/', 'ミッション'], ['videos/#filmar', '自分のシーンを撮る'], ['videos/', '動画を広める'], ['doar/', '寄付する']] },
      { id: 'entender', icone: 'historia', nome: '知る', linhas: [['manifesto/', '宣言'], ['plano/', '計画'], ['cargos/', '誰が何をするか'], ['perguntas/', '質問'], ['imprensa/', '報道関係の方へ']] },
      { id: 'doar', icone: 'guardado', nome: '力を貸す', linhas: [['doar/#tempo', '時間'], ['doar/#maquina', '機材'], ['doar/#dinheiro', '資金'], ['doar/#caixa', 'お金の出入りを公開']] }
    ],
    casos: '事件', ia: '私たちのAI',
    ideia: { nome: 'あなたのアイデア', h: 'ここに足りないものは？', p: 'もっとよくなると思うことを教えてください。よいアイデアはミッションになります。', botao: 'アイデアを伝える' }
  },
  hi: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'मुझे मदद चाहिए', linhas: [['porta/#agora', 'मैं अभी खतरे में हूँ'], ['porta/', 'मुझ पर हमला हुआ'], ['porta/#negocio', 'मेरे कारोबार पर हमला हुआ'], ['porta/#denuncia', 'अपराध की सूचना'], ['oficial/', 'क्या यह सच में OpenPOL है?'], ['contatos/', 'आधिकारिक संपर्क']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'शामिल हों', linhas: [['para/', 'मैं कहाँ से शुरू करूँ?'], ['casa/', 'मिशन'], ['videos/#filmar', 'अपना सीन फ़िल्माइए'], ['videos/', 'वीडियो फैलाएँ'], ['doar/', 'दान दें']] },
      { id: 'entender', icone: 'historia', nome: 'समझें', linhas: [['manifesto/', 'हमारी बात'], ['plano/', 'योजना'], ['cargos/', 'कौन क्या करता है'], ['perguntas/', 'सवाल'], ['imprensa/', 'प्रेस']] },
      { id: 'doar', icone: 'guardado', nome: 'योगदान दें', linhas: [['doar/#tempo', 'समय'], ['doar/#maquina', 'उपकरण'], ['doar/#dinheiro', 'आर्थिक सहयोग'], ['doar/#caixa', 'हिसाब, सबके सामने']] }
    ],
    casos: 'केस', ia: 'हमारी AI',
    ideia: { nome: 'आपका सुझाव', h: 'यहाँ क्या कमी है?', p: 'बताइए, यहाँ क्या बेहतर हो सकता है। सबसे अच्छे सुझाव मिशन बनते हैं।', botao: 'अपना सुझाव बताएँ' }
  },
  bn: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'আমার সাহায্য দরকার', linhas: [['porta/#agora', 'আমি এখন বিপদে আছি'], ['porta/', 'আমার ওপর হামলা হয়েছে'], ['porta/#negocio', 'আমার ব্যবসায় হামলা হয়েছে'], ['porta/#denuncia', 'অপরাধ জানান'], ['oficial/', 'এটা কি সত্যিই OpenPOL?'], ['contatos/', 'অফিশিয়াল যোগাযোগের নম্বর']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'যোগ দিন', linhas: [['para/', 'আমি কোথা থেকে শুরু করব?'], ['casa/', 'মিশনের তালিকা'], ['videos/#filmar', 'নিজের দৃশ্য শুট করুন'], ['videos/', 'ভিডিও ছড়িয়ে দিন'], ['doar/', 'দান করুন']] },
      { id: 'entender', icone: 'historia', nome: 'বুঝুন', linhas: [['manifesto/', 'আমাদের কথা'], ['plano/', 'পরিকল্পনা'], ['cargos/', 'কে কী করেন'], ['perguntas/', 'প্রশ্ন'], ['imprensa/', 'সংবাদমাধ্যম']] },
      { id: 'doar', icone: 'guardado', nome: 'অবদান রাখুন', linhas: [['doar/#tempo', 'সময়'], ['doar/#maquina', 'যন্ত্রপাতি'], ['doar/#dinheiro', 'আর্থিক সহযোগিতা'], ['doar/#caixa', 'হিসাব, সবার চোখের সামনে']] }
    ],
    casos: 'কেস', ia: 'আমাদের এআই',
    ideia: { nome: 'আপনার ভাবনা', h: 'এখানে কী নেই?', p: 'বলুন, আপনি কী আরও ভালো করতেন। সেরা ভাবনাগুলো মিশন হয়ে যায়।', botao: 'আমার ভাবনা জানাই' }
  },
  ur: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'مجھے مدد چاہیے', linhas: [['porta/#agora', 'میں ابھی خطرے میں ہوں'], ['porta/', 'مجھ پر حملہ ہوا'], ['porta/#negocio', 'میرے کاروبار پر حملہ ہوا'], ['porta/#denuncia', 'جرم کی اطلاع'], ['oficial/', 'کیا یہ واقعی OpenPOL ہے؟'], ['contatos/', 'سرکاری رابطے']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'شامل ہوں', linhas: [['para/', 'میں کہاں سے شروع کروں؟'], ['casa/', 'مشن'], ['videos/#filmar', 'اپنا سین فلمائیں'], ['videos/', 'ویڈیوز پھیلائیں'], ['doar/', 'عطیہ دیں']] },
      { id: 'entender', icone: 'historia', nome: 'سمجھیں', linhas: [['manifesto/', 'ہمارا اعلان'], ['plano/', 'منصوبہ'], ['cargos/', 'کون کیا کرتا ہے'], ['perguntas/', 'سوال'], ['imprensa/', 'پریس']] },
      { id: 'doar', icone: 'guardado', nome: 'حصہ ڈالیں', linhas: [['doar/#tempo', 'وقت'], ['doar/#maquina', 'آلات'], ['doar/#dinheiro', 'مالی تعاون'], ['doar/#caixa', 'حساب، سب کے سامنے']] }
    ],
    casos: 'کیس', ia: 'ہماری اے آئی',
    ideia: { nome: 'آپ کی تجویز', h: 'یہاں کیا کمی ہے؟', p: 'بتائیں، یہاں کیا بہتر ہو سکتا ہے۔ بہترین تجویزیں مشن بن جاتی ہیں۔', botao: 'اپنی تجویز بتائیں' }
  },
  ar: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'أحتاج إلى مساعدة', linhas: [['porta/#agora', 'أنا في خطر الآن'], ['porta/', 'تعرضت لهجوم'], ['porta/#negocio', 'تعرض متجري أو شركتي لهجوم'], ['porta/#denuncia', 'الإبلاغ عن جريمة'], ['oficial/', 'هل هذه OpenPOL حقا؟'], ['contatos/', 'جهات الاتصال الرسمية']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'الانضمام إلينا', linhas: [['para/', 'من أين أبدأ؟'], ['casa/', 'المهام'], ['videos/#filmar', 'تصوير مشهدك بنفسك'], ['videos/', 'نشر الفيديوهات'], ['doar/', 'التبرع']] },
      { id: 'entender', icone: 'historia', nome: 'فهم المشروع', linhas: [['manifesto/', 'البيان'], ['plano/', 'الخطة'], ['cargos/', 'من يفعل ماذا'], ['perguntas/', 'الأسئلة'], ['imprensa/', 'الصحافة']] },
      { id: 'doar', icone: 'guardado', nome: 'المساهمة', linhas: [['doar/#tempo', 'الوقت'], ['doar/#maquina', 'الأجهزة'], ['doar/#dinheiro', 'الموارد'], ['doar/#caixa', 'الصندوق أمام أعين الجميع']] }
    ],
    casos: 'القضايا', ia: 'ذكاؤنا الاصطناعي',
    ideia: { nome: 'فكرتك', h: 'ما الذي ينقص هنا؟', p: 'ما الذي يمكن تحسينه برأيك؟ أفضل الأفكار تصبح مهام.', botao: 'مشاركة فكرتي' }
  },
  id: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'Butuh bantuan', linhas: [['porta/#agora', 'Aku dalam bahaya sekarang'], ['porta/', 'Aku diserang'], ['porta/#negocio', 'Usahaku diserang'], ['porta/#denuncia', 'Lapor kejahatan'], ['oficial/', 'Benarkah ini OpenPOL?'], ['contatos/', 'Kontak resmi']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Bergabung', linhas: [['para/', 'Aku mulai dari mana?'], ['casa/', 'Misi'], ['videos/#filmar', 'Rekam adeganmu sendiri'], ['videos/', 'Sebarkan videonya'], ['doar/', 'Donasi']] },
      { id: 'entender', icone: 'historia', nome: 'Pahami', linhas: [['manifesto/', 'Manifesto'], ['plano/', 'Rencana'], ['cargos/', 'Daftar peran'], ['perguntas/', 'Tanya jawab'], ['imprensa/', 'Pers']] },
      { id: 'doar', icone: 'guardado', nome: 'Ikut membantu', linhas: [['doar/#tempo', 'Waktu'], ['doar/#maquina', 'Peralatan'], ['doar/#dinheiro', 'Dana'], ['doar/#caixa', 'Buku kas terbuka']] }
    ],
    casos: 'Kasus', ia: 'AI kita',
    ideia: { nome: 'Idemu', h: 'Apa yang kurang di sini?', p: 'Ceritakan apa yang akan kamu perbaiki. Ide terbaik menjadi misi.', botao: 'Ceritakan ideku' }
  },
  sw: {
    portas: [
      { id: 'ajuda', icone: 'delegacia', nome: 'Nahitaji msaada', linhas: [['porta/#agora', 'Niko hatarini sasa hivi'], ['porta/', 'Nimeshambuliwa'], ['porta/#negocio', 'Biashara yangu imeshambuliwa'], ['porta/#denuncia', 'Ripoti uhalifu'], ['oficial/', 'Je, ni OpenPOL kweli?'], ['contatos/', 'Namba na huduma rasmi']] },
      { id: 'ajudar', icone: 'pessoa', nome: 'Jiunge nasi', linhas: [['para/', 'Nianzie wapi?'], ['casa/', 'Kazi maalumu'], ['videos/#filmar', 'Rekodi video yako'], ['videos/', 'Sambaza video'], ['doar/', 'Mchango']] },
      { id: 'entender', icone: 'historia', nome: 'Elewa', linhas: [['manifesto/', 'Tamko letu'], ['plano/', 'Mpango'], ['cargos/', 'Nani ni nani'], ['perguntas/', 'Maswali'], ['imprensa/', 'Vyombo vya habari']] },
      { id: 'doar', icone: 'guardado', nome: 'Changia', linhas: [['doar/#tempo', 'Muda'], ['doar/#maquina', 'Vifaa'], ['doar/#dinheiro', 'Fedha'], ['doar/#caixa', 'Hesabu za pesa ziko wazi']] }
    ],
    casos: 'Kesi', ia: 'AI yetu',
    ideia: { nome: 'Wazo lako', h: 'Nini kinakosekana hapa?', p: 'Tuambie ungeboresha nini. Mawazo bora yanakuwa kazi maalumu.', botao: 'Toa wazo langu' }
  }
};
