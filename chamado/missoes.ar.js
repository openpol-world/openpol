// The seven missions up front, in Arabic: anyone can do them, and each one says why. The technical ones live in frentes.ar.js.
// vai: the page where it starts. A mission appears only when its page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: 'سبع مهام يمكنك البدء بها اليوم', p: 'يستطيع أي شخص إنجازها. ولا حاجة إلى معرفة البرمجة.', pegar: 'أريد هذه المهمة',
  lista: [
    { id: 'fo1', icone: 'forja', nome: 'تعليم ذكائنا الاصطناعي', p: 'سؤال قد يطرحه شخص خائف، والجواب الذي وددت لو وصلك: هذا ما نحتاج إليه منك. هكذا يتعلم الذكاء الاصطناعي، من آلاف المحادثات كهذه. كلها من الخيال، حتى لا يكشف أحد ألما حقيقيا.', vai: 'casa/#fo1', ver: 'زيارة ورشة الحدادة', forma: true },
    { id: 'tranca', icone: 'busca', nome: 'إغلاق قفل', p: 'قضية واحدة من القضايا المفتوحة، وسؤال واحد: هل حوسب أحد عليها؟ الجواب عليك، مع المصدر. ومن دون محاسبة، لا تُغلق القضية.', vai: 'casos/', ver: 'عرض القضايا', forma: true },
    { id: 'cartas', icone: 'pericia', nome: 'فك شفرة الرسائل', p: 'لغز من المختبر ينتظر من يحله: هل يوجد سؤال سادس؟ اسمك يبقى في القضية.', vai: 'carceragem/laboratorio/', ver: 'دخول المختبر' },
    { id: 'falta', icone: 'vigia', nome: 'العثور على القضية الناقصة', p: 'ذكاء اصطناعي هرب في بلدك، أو حيث يتكلم الناس لغتك. القضية التي لا يأتي بها أحد لا يُحاسَب عليها أحد.', vai: 'entregue/', ver: 'تسليم ذكاء اصطناعي' },
    { id: 'amanha', icone: 'prazo', nome: 'تخيّل الجريمة القادمة', p: 'جريمة لم تحدث بعد، وطريقة لمنعها: قضية من قضايا الغد، بقلمك. والهدف أن نصل قبلها.', vai: 'amanha/', ver: 'عرض مثال', forma: true },
    { id: 'gu1', icone: 'guarda', nome: 'خداع ذكائنا الاصطناعي', p: 'حيلة احتيال من ابتكارك: هل تنطلي عليه؟ كل حيلة تنطلي عليه تصبح درسا له.', vai: 'casa/#gu1', ver: 'زيارة قسم الأمن', forma: true },
    { id: 'vo4', icone: 'historia', nome: 'تصوير قصة من قصصنا', p: 'السيناريو جاهز، والتصوير عليك، والنشر باسمك. القصة التي تُروى جيدا تصل إلى حيث لا يصل التحذير.', vai: 'videos/#filmar', ver: 'عرض السيناريوهات', forma: true }
  ]
};
