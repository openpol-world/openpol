// The seven missions up front: anyone can do them, and each one says why. The technical ones live in frentes.ur.js.
// vai: the page where it starts. A mission appears only when its page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: 'سات مشن، آج ہی شروع کریں', p: 'یہ کوئی بھی کر سکتا ہے۔ کوڈنگ آنا ضروری نہیں۔', pegar: 'یہ مشن میرا',
  lista: [
    { id: 'fo1', icone: 'forja', nome: 'ہماری اے آئی کو سکھائیں', p: 'وہ لکھیں جو کوئی ڈرا ہوا انسان پوچھے گا، اور وہ جواب، جو کاش آپ کو ملا ہوتا۔ ایسی ہزاروں بات چیت سے ہی اے آئی سیکھتی ہے۔ سب کچھ فرضی، تاکہ کسی کا اصلی دکھ سب کے سامنے نہ آئے۔', vai: 'casa/#fo1', ver: 'ورکشاپ دیکھیں', forma: true },
    { id: 'tranca', icone: 'busca', nome: 'ایک تالا بند کریں', p: 'کوئی کھلا کیس اٹھائیں اور ماخذ کے ساتھ پتا لگائیں کہ کسی کو اس کے لیے جواب دہ ٹھہرایا گیا یا نہیں۔ جب تک کوئی جواب دہ نہ ٹھہرے، کیس بند نہیں ہوتا۔', vai: 'casos/', ver: 'کیس دیکھیں', forma: true },
    { id: 'cartas', icone: 'pericia', nome: 'خطوں کا بھید کھولیں', p: 'لیب کی ایک پہیلی سلجھائیں: کیا کوئی چھٹا سوال بھی ہے؟ آپ کا نام کیس میں درج رہے گا۔', vai: 'carceragem/laboratorio/', ver: 'لیب میں جائیں' },
    { id: 'falta', icone: 'vigia', nome: 'جو رہ گئی، اسے ڈھونڈیں', p: 'وہ اے آئی جو آپ کے ملک میں یا آپ کی زبان میں بھاگ نکلی۔ جو کیس کوئی سامنے نہیں لاتا، اس کا حساب کوئی نہیں مانگتا۔', vai: 'entregue/', ver: 'اے آئی کو پکڑوائیں' },
    { id: 'amanha', icone: 'prazo', nome: 'اگلے جرم کا تصور کریں', p: 'آنے والے کل کا ایک کیس لکھیں، اور اسے روکنے کا طریقہ بھی۔ ہمیں جرم سے پہلے پہنچنا ہے۔', vai: 'amanha/', ver: 'ایک مثال دیکھیں', forma: true },
    { id: 'gu1', icone: 'guarda', nome: 'ہماری اے آئی کو چکما دیں', p: 'فراڈ کا ایک طریقہ گھڑیں اور اسے اے آئی کی نظر سے بچا کر نکالنے کی کوشش کریں۔ جو فراڈ نکل جائے، وہ سبق بن جاتا ہے۔', vai: 'casa/#gu1', ver: 'سکیورٹی ٹیم دیکھیں', forma: true },
    { id: 'vo4', icone: 'historia', nome: 'ہماری ایک کہانی فلمائیں', p: 'تیار اسکرپٹ اٹھائیں، فلم بنائیں اور اپنے نام سے شائع کریں۔ اچھی طرح سنائی گئی کہانی وہاں پہنچتی ہے جہاں تنبیہ نہیں پہنچتی۔', vai: 'videos/#filmar', ver: 'اسکرپٹ دیکھیں', forma: true }
  ]
};
