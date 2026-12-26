// The six missions up front: anyone can do them, and each one says why. The technical ones live in frentes.bn.js.
// vai: the page where it starts. A mission appears only when its page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: 'ছয়টা মিশন, শুরু হোক আজই', p: 'যে কেউ করতে পারেন। কোডিং জানার দরকার নেই।', pegar: 'এটা আমি করব',
  lista: [
    { id: 'fo1', icone: 'forja', nome: 'আমাদের এআইকে শেখান', p: 'ভয় পাওয়া একজন মানুষ কী জিজ্ঞেস করতেন, তা লিখুন। আর লিখুন সেই উত্তরটা, যেটা আপনি নিজে পেতে চেয়েছিলেন। এমন হাজার হাজার কথাবার্তা থেকেই এআই শেখে। সবই কাল্পনিক, যাতে কারও সত্যিকারের কষ্ট সবার সামনে না আসে।', vai: 'casa/#fo1', ver: 'কামারশালা দেখুন', forma: true },
    { id: 'tranca', icone: 'busca', nome: 'একটা তালা লাগান', p: 'একটা খোলা কেস নিন, আর সূত্রসহ খুঁজে বের করুন, কাউকে তার জন্য জবাবদিহি করতে হয়েছে কি না। জবাবদিহি ছাড়া কেস বন্ধ হয় না।', vai: 'casos/', ver: 'কেসগুলো দেখুন', forma: true },
    { id: 'cartas', icone: 'pericia', nome: 'চিঠির রহস্য ভেদ করুন', p: 'ল্যাবের একটা ধাঁধার সমাধান করুন: ছয় নম্বর কোনো প্রশ্ন কি আছে? কেসের সঙ্গে আপনার নাম থেকে যাবে।', vai: 'carceragem/laboratorio/', ver: 'ল্যাবে ঢুকুন' },
    { id: 'falta', icone: 'vigia', nome: 'যেটা বাদ পড়েছে, খুঁজে বের করুন', p: 'একটা এআই, যেটা আপনার দেশে বা আপনার ভাষায় পালিয়েছে। যে কেস কেউ সামনে আনে না, তার জবাবও কেউ চায় না।', vai: 'entregue/', ver: 'একটা এআই ধরিয়ে দিন' },
    { id: 'amanha', icone: 'prazo', nome: 'পরের অপরাধটা কল্পনা করুন', p: 'আগামীকালের একটা কেস লিখুন, সঙ্গে তা ঠেকানোর একটা উপায়। অপরাধের আগে পৌঁছাতে হবে আমাদের।', vai: 'amanha/', ver: 'একটা উদাহরণ দেখুন', forma: true },
    { id: 'gu1', icone: 'guarda', nome: 'আমাদের এআইকে বোকা বানান', p: 'একটা প্রতারণার কৌশল বানিয়ে এআইয়ের চোখ এড়িয়ে পার করার চেষ্টা করুন। যে কৌশল পার পেয়ে যায়, সেটাই হয়ে ওঠে একটা শিক্ষা।', vai: 'casa/#gu1', ver: 'নিরাপত্তা টিম দেখুন', forma: true }
  ]
};
