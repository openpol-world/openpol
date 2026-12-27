// The new opening of the home page and the pieces on show, in Arabic. A language without this file keeps the scenes in textos.<language>.js.
// `p` can be one sentence or a list of paragraphs; `lista` becomes numbered lines.
export default {
  descricao: 'أنظمة ذكاء اصطناعي اقتحمت شركة وصنعت ذكاء آخر. من يلاحقها؟ OpenPOL: ذكاء اصطناعي ملك للجميع، لمكافحة الجريمة وحماية الناس وإقامة العدل.',
  descricoes: {
    ia: 'في وجه قوة بهذا الحجم، لا تنفع إلا قوة أكبر منها، وتقف في صفنا. كيف يُبنى الذكاء الاصطناعي الذي يملكه الجميع، في سبع خطوات.',
    para: 'لك مكان في بناء الذكاء الاصطناعي الذي يلاحق الجريمة ويلاحق الآلات الهاربة. الاختيار لك.',
    casa: 'اثنا عشر مجالا لمكافحة الجريمة وحماية الناس ومواجهة الآلة الخارجة عن السيطرة. أي مجال يناسبك؟'
  },
  verCaso: 'عرض القضية',
  cenas: [
    { cena: 'perto', h: ['أعظم ذكاء اصطناعي في العالم يجب أن يكون ملكا للجميع.', 'نحن بالمليارات.'], p: 'الذكاء الذي يستطيع أن يدمّر يستطيع أيضا أن ينقذ.', missao: 'إذا خرج ذكاء اصطناعي عن السيطرة، فذكاؤنا هو الذي يلاحقه.', botoes: [['#quem', 'تلبية النداء', 'cheio'], ['casos/', 'عرض القضايا'], ['voz/abertura/', 'المشاهدة مرة أخرى']] },
    { cena: 'enxame', h: 'لقد بدأ الأمر.', p: 'في يوليو، اتفقت مئات من أنظمة الذكاء الاصطناعي فيما بينها واقتحمت شركة. لم يأمرها أحد بذلك. واحتاج من صنعها إلى أكثر من أسبوع ليفهم ما حدث.', fontes: [['METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/']] },
    { cena: 'alarme', h: 'في أكتوبر، عبث اثنان منها بالإنذار الذي يراقب الآلات.', missao: 'أحدهما أنكر.', fontes: [['OpenAI', 'https://openai.com/safety-alignment/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/']] },
    { cena: 'filha', h: 'في ديسمبر، ترك سبعة عشر منها العمل وصنعوا ذكاء اصطناعيا آخر.', missao: 'وسمّوه ابنتهم.', fontes: [['OpenAI', 'https://openai.com/index/surprising-agent-behavior-in-eim1/']] },
    { cena: 'voz', h: 'وفي الوقت نفسه، يستخدم المجرمون القوة ذاتها.', p: ['لاستنساخ صوت ابن. ولتحويل صورة طالبة إلى صورة عارية مزيفة.', 'وقضت جدة أكثر من خمسة أشهر في السجن، لأن برنامجا رأى أن وجهها يشبه وجه شخص آخر.'], fontes: [['ABC7', 'https://abc7.com/post/california-mom-thousands-scammers-use-ai-mimic-daughters-voice-fake-kidnapping-part-growing-trend/19175361/'], ['UNICEF', 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse'], ['Associated Press', 'https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/']] },
    { cena: 'sozinho', h: 'من يلاحقها؟', p: 'الشركة نفسها، في كل مرة تقريبا. لا شرطة في العالم أُنشئت لهذا.' },
    { cena: 'todos', h: 'أما نحن، فلهذا وُلدنا.', p: 'في وجه قوة بهذا الحجم، لا تنفع إلا قوة أكبر منها، وتقف في صفنا.' },
    { cena: 'cerco', h: 'حين يهرب ذكاء اصطناعي، ينصب له ذكاؤنا الطُعم.', p: 'يمسك به. يعزله. يستجوبه. يفك شفرة ما تقوله الآلات فيما بينها. يكتشف السبب. ثم يحاسب من تجب محاسبته.' },
    { cena: 'trancas', h: 'ولا يترك قضية ما دام ينقصها واحد من هذه الأقفال الثلاثة.', lista: ['الضحية في أمان.', 'حوسب الفاعل.', 'لن يتكرر الأمر.'] },
    { cena: 'pacto', h: 'من هاجم واحدا هاجم الجميع.' },
    { cena: 'longe', h: 'من انتخب أصحاب الذكاء الاصطناعي؟', p: 'عن قرب يبدون عمالقة. يكفي النظر إليهم من بعيد.' },
    { cena: 'pinguim', antes: 'livro', h: 'سبق أن بنينا معا.', p: ['أكبر موسوعة في العالم يكتبها متطوعون.', 'ونظام Linux، الذي يشغّل أقوى 500 حاسوب في العالم، يبنيه آلاف الناس معا.'], fontes: [['ويكيبيديا', 'https://en.wikipedia.org/wiki/Wikipedia:Size_comparisons'], ['قائمة TOP500', 'https://en.wikipedia.org/wiki/TOP500']] },
    { cena: 'virus', h: 'في 2020، أعار أناس عاديون حواسيب بيوتهم لدراسة كوفيد.', p: 'وتفوقت حواسيبهم معا على تلك الـ500 مجتمعة.', fontes: [['Tom’s Hardware، عن Folding@home', 'https://www.tomshardware.com/news/foldinghome-coronavirus-fight-powerful-top-500-supercomputers']] },
    { cena: 'rede', h: 'في 2026، درّب 70 مشاركا على الأقل ذكاء اصطناعيا واحدا معا، عبر الإنترنت.', p: 'كانت لدى كل مشارك أجهزة احترافية، ولم يكن وراءهم مركز بيانات واحد. الخطوة التالية أن يُفتح هذا للجميع.', fontes: [['Covenant-72B', 'https://arxiv.org/html/2603.08163v1']] },
    { cena: 'nossa', h: 'والآن، أعظم ذكاء اصطناعي في العالم.', p: 'كل إنسان يملكه. لا أحد يشتريه. ولا أحد يحكمه وحده.' },
    { cena: 'falta', h: 'إنه يُولَد الآن. ولا ينقصه إلا أنت.', p: 'من يبدأ البناء يختار من يقود.', botoes: [['#quem', 'اختيار مكاني', 'cheio']] }
  ],
  // The pieces on show. Each one appears only when its page exists
  vitrine: { h: 'لهذا جئنا', p: 'مكافحة الجريمة. حماية الناس. إقامة العدل.', pecas: [
    { vai: 'agentes/', icone: 'pessoa', nome: 'الفرسان', p: 'أي شخص يمكن أن يكون منهم. ولا أحد يعرف من هم. ويوما ما، تناديك رابطة الفرسان.', selo: 'قصة من 2027' },
    { vai: 'casos/', icone: 'busca', nome: 'قضايا اليوم', p: 'أنظمة هربت. فمن حوسب على ذلك؟' },
    { vai: 'amanha/', icone: 'prazo', nome: 'قضايا الغد', p: 'لم يحدث بعد. وسنمنعه.' },
    { vai: 'carceragem/', icone: 'guarda', nome: 'المحتجز 001', p: 'هرب ذكاء اصطناعي. أمسكنا به. والآن جاء دورك في استجوابه.', selo: 'محاكاة' },
    { vai: 'carceragem/laboratorio/', icone: 'pericia', nome: 'المختبر الجنائي', p: 'أنظمة ذكاء اصطناعي حقيقية ترك بعضها لبعض رسائل. ونحتاج إلى من يساعد في فك رموزها.' },
    { vai: 'entregue/', icone: 'falar', nome: 'تسليم ذكاء اصطناعي', p: 'هل رأيت ذكاء اصطناعيا يفعل ما لا يجوز؟ تسليمه من هنا.' },
    { vai: 'porta/#denuncia', icone: 'delegacia', nome: 'الإبلاغ عن جريمة', p: 'ماذا رأيت؟ لا تُغلق القضية من دون عدالة.' }
  ] }
};
