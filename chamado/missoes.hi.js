// The seven missions up front: anyone can do them, and each one says why. The technical ones live in frentes.hi.js.
// vai: the page where it starts. A mission appears only when its page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: 'सात मिशन, आज ही शुरू कीजिए', p: 'इन्हें कोई भी कर सकता है। कोडिंग आना ज़रूरी नहीं।', pegar: 'यह मिशन मेरा',
  lista: [
    { id: 'fo1', icone: 'forja', nome: 'हमारी AI को सिखाइए', p: 'वह लिखिए जो कोई डरा हुआ इंसान पूछेगा, और वह जवाब, जो काश आपको मिला होता। ऐसी हज़ारों बातचीत से ही AI सीखती है। सब कुछ काल्पनिक, ताकि किसी का असली दर्द सबके सामने न आए।', vai: 'casa/#fo1', ver: 'भट्ठी देखें', forma: true },
    { id: 'tranca', icone: 'busca', nome: 'एक ताला बंद कीजिए', p: 'कोई खुला केस उठाइए और स्रोत के साथ पता लगाइए कि किसी को उसके लिए जवाबदेह ठहराया गया या नहीं। जब तक कोई जवाबदेह न ठहरे, केस बंद नहीं होता।', vai: 'casos/', ver: 'केस देखें', forma: true },
    { id: 'cartas', icone: 'pericia', nome: 'चिट्ठियों का भेद खोलिए', p: 'लैब की एक पहेली सुलझाइए: क्या कोई छठा सवाल भी है? आपका नाम केस में दर्ज रहेगा।', vai: 'carceragem/laboratorio/', ver: 'लैब में जाएँ' },
    { id: 'falta', icone: 'vigia', nome: 'जो छूट गई, उसे ढूँढिए', p: 'वह AI, जो आपके देश में या आपकी भाषा में भाग निकली। जो केस कोई सामने नहीं लाता, उसका हिसाब कोई नहीं माँगता।', vai: 'entregue/', ver: 'AI को पकड़वाएँ' },
    { id: 'amanha', icone: 'prazo', nome: 'अगले अपराध की कल्पना कीजिए', p: 'आने वाले कल का एक केस लिखिए, और उसे रोकने का तरीका भी। हमें अपराध से पहले पहुँचना है।', vai: 'amanha/', ver: 'एक मिसाल देखें', forma: true },
    { id: 'gu1', icone: 'guarda', nome: 'हमारी AI को चकमा दीजिए', p: 'ठगी का एक तरीका गढ़िए और उसे AI की नज़र से बचाकर निकालने की कोशिश कीजिए। जो ठगी निकल जाए, वह सबक बन जाती है।', vai: 'casa/#gu1', ver: 'पहरा देखें', forma: true },
    { id: 'vo4', icone: 'historia', nome: 'हमारी एक कहानी फ़िल्माइए', p: 'तैयार स्क्रिप्ट उठाइए, वीडियो बनाइए और अपने नाम से पोस्ट कीजिए। अच्छे से कही गई कहानी वहाँ पहुँचती है जहाँ चेतावनी नहीं पहुँचती।', vai: 'videos/#filmar', ver: 'स्क्रिप्ट देखें', forma: true }
  ]
};
