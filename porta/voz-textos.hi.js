// What the Station says about the voice of NeoCOP before the yes. Shown only with his voice on (porta/neocop.js).
export default {
  sigla: 'hi',
  aviso: 'बोलकर बात करते समय NeoCOP की आवाज़ ElevenLabs बनाती है। इस कंपनी को सिर्फ़ जवाब का लिखा हुआ रूप मिलता है, और वह उसे अपने पास रखती है। उसमें आपकी बताई कोई बात दोहराई जा सकती है।',
  fala: 'अब आपकी बात एक AI से होगी। आपकी कही हर बात Anthropic कंपनी के पास जाएगी। मेरी आवाज़ ElevenLabs कंपनी बनाती है। अगर पढ़ना बेहतर लगे, तो कहिए: सिर्फ़ पढ़ना है।',
  soLer: 'मंज़ूर है, पर सिर्फ़ पढ़ना है', nota: 'NeoCOP की आवाज़ ElevenLabs बनाती है।',
  // The answer to the consent, in lower case and with Latin accents removed. daVoz: it is about the voice. soLe: a clear request to only read, always with a word such as only, rather or without: “I want to read” may be about this notice. nega: a no
  daVoz: /आवाज|पढ|सुन|ऑडियो|साउंड|व[ॉा]?[इय]स|टेक्स्ट|लिख|म्यूट|चुप|बिना बोले|(?<!अभ्यास )देख|[इए]लेवन|eleven|\b(?:a+[wv]a+[zj]|pad|parh|sun|voice|read|audio|sound|text)/,
  soLe: /^(?=[^]*(?:सिर्फ|केवल|बस|बेहतर|पसंद|बिना|बगैर|\b(?:sirf|bas|only|just|bina)\b))[^]*(?:^(?![^]*(?:पहले|सुना|क्यों|मतलब|शुरू|चालू|पढ\S* (?:\S+ )?(?:मुश्किल|कठिन|दिक्कत|दिक़्क़त|तकलीफ|परेशानी)|pa?eh?le|suna|kyu|kyo|mushkil))[^]*(?:(?:सिर्फ़?|केवल|बस)(?: (?!आप|तुम|तू)\S+)? पढ़?(?:ना|ने|ूँ|ूं)|पढ़?ना (?:चाह(?!ि)|पसंद|ही|बेहतर|अच्छा|ज़?्यादा (?:अच्छा|बेहतर))|ख़?ुद (?:ही )?पढ़? ?(?:ना|लू|ूँ|ूं)|बिना (?:आवाज|ऑडियो|साउंड)|(?:आवाज़?|ऑडियो|साउंड) के (?:बिना|बग़?ैर)|(?:सिर्फ़?|केवल|बस) टेक्स्ट|\b(?:sirf|bas|only)(?: (?!aap|tum)\S+)? (?:pad+h?|parh)(?:na|ne|u)|\bbina a+[wv]a+[zj]|\ba+[wv]a+[zj] ke bina))/,
  nega: /(?<!कोई बात )(?:नही|नहि)|(?:^|[\s,।])(?:मत|न|ना|नो)(?=$|[\s,।.!?])|\b(?:nah?i\w*|mat|na|no)\b/
};
