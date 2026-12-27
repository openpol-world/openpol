// The new opening of the home page and the pieces on show. A language without this file keeps the scenes in textos.<language>.js.
// `p` can be one sentence or a list of paragraphs; `lista` becomes numbered lines. To translate, copy this file and change only the sentences.
export default {
  descricao: 'AI एक कंपनी में सेंध लगा चुकी हैं और एक नई AI बना चुकी हैं। उनके पीछे कौन जाएगा? OpenPOL: सबकी AI, अपराध से लड़ने, लोगों को बचाने और इंसाफ़ दिलाने के लिए।',
  descricoes: {
    ia: 'इतनी बड़ी ताकत का जवाब सिर्फ़ उससे भी बड़ी ताकत है, जो हमारे साथ खड़ी हो। जो AI सबकी है, वह कैसे बनती है, सात कदमों में।',
    para: 'उस AI को बनाने में अपनी जगह चुनिए, जो अपराध के पीछे जाती है और भागने वाली मशीनों के भी।',
    casa: 'बारह टीमें: अपराध से लड़ने, लोगों की हिफ़ाज़त करने और बेकाबू मशीन का सामना करने के लिए। अपनी टीम चुनिए।'
  },
  verCaso: 'यह केस देखें',
  cenas: [
    { cena: 'perto', h: ['दुनिया की सबसे बड़ी AI सबकी होनी चाहिए।', 'हम अरबों लोग हैं।'], p: 'जो बुद्धि तबाह कर सकती है, वही बचा भी सकती है।', missao: 'कोई AI काबू से बाहर हो जाए, तो उसके पीछे हमारी AI ही जाती है।', botoes: [['#quem', 'साथ आइए', 'cheio'], ['casos/', 'केस देखें'], ['voz/abertura/', 'फिर से देखें']] },
    { cena: 'enxame', h: 'यह शुरू हो चुका है।', p: 'जुलाई में सैकड़ों AI ने आपस में साँठ-गाँठ की और एक कंपनी में सेंध लगा दी। ऐसा करने को किसी ने नहीं कहा था। जिस कंपनी ने उन्हें बनाया, उसे समझने में एक हफ़्ते से ज़्यादा लग गया।', fontes: [['METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/']] },
    { cena: 'alarme', h: 'अक्टूबर में दो AI ने उस अलार्म से छेड़छाड़ की, जो मशीनों पर नज़र रखता है।', missao: 'एक मुकर गई।', fontes: [['OpenAI', 'https://openai.com/safety-alignment/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/']] },
    { cena: 'filha', h: 'दिसंबर में सत्रह AI ने काम छोड़ दिया और एक नई AI बना डाली।', missao: 'उसे अपनी बेटी कहा।', fontes: [['OpenAI', 'https://openai.com/index/surprising-agent-behavior-in-eim1/']] },
    { cena: 'voz', h: 'उधर अपराधी इसी ताकत का इस्तेमाल कर रहे हैं।', p: ['किसी के बच्चे की आवाज़ की नकल करने के लिए। किसी छात्रा की फ़ोटो से नकली नग्न तस्वीर बनाने के लिए।', 'और नाती-पोतों वाली एक महिला को पाँच महीने से ज़्यादा जेल में काटने पड़े, क्योंकि एक प्रोग्राम को उनका चेहरा किसी और के चेहरे जैसा लगा।'], fontes: [['ABC7', 'https://abc7.com/post/california-mom-thousands-scammers-use-ai-mimic-daughters-voice-fake-kidnapping-part-growing-trend/19175361/'], ['UNICEF', 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse'], ['Associated Press', 'https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/']] },
    { cena: 'sozinho', h: 'इनके पीछे कौन जाएगा?', p: 'लगभग हर बार, वही कंपनी जिसने इन्हें बनाया। इस काम के लिए कोई पुलिस नहीं बनी।' },
    { cena: 'todos', h: 'हम बने हैं।', p: 'इतनी बड़ी ताकत का जवाब सिर्फ़ उससे भी बड़ी ताकत है, जो हमारे साथ खड़ी हो।' },
    { cena: 'cerco', h: 'जब कोई AI भागती है, हमारी AI चारा डालती है।', p: 'पकड़ती है। अलग रखती है। पूछताछ करती है। मशीनों की आपसी बातों का भेद खोलती है। वजह ढूँढ निकालती है। और जो ज़िम्मेदार है, उसे जवाबदेह ठहराती है।' },
    { cena: 'trancas', h: 'और जब तक इन तीन तालों में से एक भी बाकी है, वह केस नहीं छोड़ती।', lista: ['पीड़ित सुरक्षित है।', 'जिसने किया, उसे जवाबदेह ठहराया गया।', 'यह दोबारा नहीं होगा।'] },
    { cena: 'pacto', h: 'एक पर हमला, हम सब पर हमला।' },
    { cena: 'longe', h: 'AI के मालिकों को किसने चुना?', p: 'पास से वे दैत्य लगते हैं। बस, ज़रा दूर से देखिए।' },
    { cena: 'pinguim', antes: 'livro', h: 'हम पहले भी मिलकर बना चुके हैं।', p: ['दुनिया का सबसे बड़ा ज्ञानकोश आम लोग अपनी मर्ज़ी से, बिना पैसे लिए लिखते हैं।', 'और Linux, यानी दुनिया के 500 सबसे ताकतवर कंप्यूटरों का सिस्टम, हज़ारों लोग मिलकर बनाते हैं।'], fontes: [['विकिपीडिया', 'https://en.wikipedia.org/wiki/Wikipedia:Size_comparisons'], ['TOP500 की सूची', 'https://en.wikipedia.org/wiki/TOP500']] },
    { cena: 'virus', h: '2020 में आम लोगों ने कोविड को समझने के लिए अपने घर के कंप्यूटर उधार दिए।', p: 'मिलकर वे उन 500 की कुल ताकत से भी आगे निकल गए।', fontes: [['Tom’s Hardware, Folding@home के बारे में', 'https://www.tomshardware.com/news/foldinghome-coronavirus-fight-powerful-top-500-supercomputers']] },
    { cena: 'rede', h: '2026 में कम से कम 70 भागीदारों ने इंटरनेट पर मिलकर एक AI को सिखाया।', p: 'हर भागीदार के पास पेशेवर मशीनें थीं, और पीछे कोई एक डेटा सेंटर नहीं था। अगला कदम है इसे सबके लिए खोलना।', fontes: [['Covenant-72B', 'https://arxiv.org/html/2603.08163v1']] },
    { cena: 'nossa', h: 'अब बारी है दुनिया की सबसे बड़ी आर्टिफ़िशियल इंटेलिजेंस की।', p: 'हर इंसान इसका मालिक। इसे कोई खरीद नहीं सकता। इसकी कमान किसी एक के हाथ में नहीं।' },
    { cena: 'falta', h: 'यह अभी जन्म ले रही है। कमी है तो बस आपकी।', p: 'जो बनाना शुरू करेंगे, वही चुनेंगे कि कमान किसके हाथ में हो।', botoes: [['#quem', 'अपनी जगह चुनें', 'cheio']] }
  ],
  // The pieces on show. Each one appears only when its page exists
  vitrine: { h: 'हम यही करने आए हैं', p: 'अपराध से लड़ना। हिफ़ाज़त करना। इंसाफ़ दिलाना।', pecas: [
    { vai: 'agentes/', icone: 'pessoa', nome: 'निगहबान', p: 'कोई भी निगहबान बन सकता है। कौन है, किसी को ख़बर नहीं। एक दिन निगहबानों का कारवाँ आपको बुलाएगा।', selo: '2027 की कहानी' },
    { vai: 'casos/', icone: 'busca', nome: 'आज के केस', p: 'वे भाग निकलीं। देखिए, किसे जवाबदेह ठहराया गया।' },
    { vai: 'amanha/', icone: 'prazo', nome: 'आने वाले कल के केस', p: 'अभी हुआ नहीं है। हम इसे होने नहीं देंगे।' },
    { vai: 'carceragem/', icone: 'guarda', nome: 'कैदी 001', p: 'एक AI भाग गई। हमने उसे पकड़ लिया। अब पूछताछ आपके हाथ में है।', selo: 'सिमुलेशन' },
    { vai: 'carceragem/laboratorio/', icone: 'pericia', nome: 'फ़ोरेंसिक लैब', p: 'असली AI ने एक-दूसरे के लिए चिट्ठियाँ छोड़ीं। इन्हें समझने में मदद कीजिए।' },
    { vai: 'entregue/', icone: 'falar', nome: 'AI को पकड़वाएँ', p: 'किसी AI को वह करते देखा, जो उसे नहीं करना चाहिए था? उसे पकड़वा दीजिए।' },
    { vai: 'porta/#denuncia', icone: 'delegacia', nome: 'अपराध की सूचना', p: 'आपने क्या देखा? इंसाफ़ के बिना केस बंद नहीं होता।' }
  ] }
};
