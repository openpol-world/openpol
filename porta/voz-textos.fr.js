// What the Station says about the voice of NeoCOP before the yes. Shown only with his voice on (porta/neocop.js).
export default {
  sigla: 'fr',
  aviso: 'En direct, ElevenLabs fait la voix de NeoCOP. Cette entreprise reçoit seulement le texte de la réponse, et le garde. Ce texte peut répéter quelque chose que vous avez raconté.',
  fala: 'Vous allez parler avec une IA. Ce que vous dites va chez Anthropic. Ma voix est faite par ElevenLabs. Si vous préférez lire, dites : seulement lire.',
  soLer: 'J’accepte, mais je préfère seulement lire', nota: 'La voix de NeoCOP est faite par ElevenLabs.',
  // The answer to the consent, in lower case and with Latin accents removed. daVoz: it is about the voice. soLe: a clear request to only read, always with a word such as only, rather or without: “I want to read” may be about this notice. nega: a no
  daVoz: /\b(?:voix|lire|lis|lisez|lise|lisiez|lecture|ecouter|j['’]ecoute|entendre|eleven\w*|11 ?labs?|audio|texte|silence|silencieu\w*|muet\w*|(?:le|du|de|un|sans) son)\b/,
  soLe: /^(?=[^]*(?:\b(?:seulement|seule|juste|uniquement|simplement|rien que|prefer\w*|plutot|mieux|sans)\b))[^]*(?:^(?![^]*\b(?:pourquoi|voix haute|(?:et|ou) (?:aussi )?(?:(?:l['’]|vous |t['’])?ecouter|entendre)|(?:vous|tu) (?:\w+ ){1,3}lire|lire (?:d['’ ]?abord|avant|plus|(?:les |vos |la )?(?:conditions|regles|politique|confidentialite)))\b)[^]*(?:\b(?:seulement|juste|uniquement|simplement|prefere|prefererais|veux|voudrais|aimerais|plutot|mieux)(?: (?:seulement|juste|uniquement|simplement|plutot|la|le|vous|te))* (?:lire|lecture)\b|\b(?:lire|texte) (?:seulement|uniquement|juste)\b|\blecture seule\b|\b(?:seulement|juste|uniquement) (?:le |du )?texte\b|\bsans (?:la |le |ta |votre )?(?:voix|son|audio)\b))/,
  nega: /\b(?:ne|pas|non|nan|jamais)\b|\bn['’]/
};
