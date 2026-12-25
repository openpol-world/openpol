// What the Station says about the voice of NeoCOP before the yes. Shown only with his voice on (porta/neocop.js).
export default {
  sigla: 'sw',
  aviso: 'Tukiongea moja kwa moja, ElevenLabs ndiyo inayotengeneza sauti ya NeoCOP. Kampuni hiyo inapokea maandishi ya jibu tu, na inayahifadhi. Maandishi hayo yanaweza kurudia jambo ulilosimulia.',
  fala: 'Utazungumza na AI. Utakachosema kinakwenda Anthropic. Sauti yangu inatengenezwa na ElevenLabs. Ukipendelea kusoma mwenyewe, sema: kusoma tu.',
  soLer: 'Nakubali, lakini nataka kusoma tu', nota: 'Sauti ya NeoCOP inatengenezwa na ElevenLabs.',
  // The answer to the consent, in lower case and with Latin accents removed. daVoz: it is about the voice. soLe: a clear request to only read, always with a word such as only, rather or without: “I want to read” may be about this notice. nega: a no
  daVoz: /\b(?:sauti|\w*som(?:a|e|ea|ee|ewa|atu)|\w*sikiliz\w*|(?!nime)\w*siki[ae]|eleven\w*|11 ?labs?|maandishi|kimya)\b/,
  soLe: /^(?=[^]*(?:\b(?:tu|napendelea|afadhali|bora|bila|pasipo|pekee)\b))[^]*(?:^(?![^]*\b(?:kwa nini|mbona|kwa sauti|(?:na|au) (?:pia )?kusiki\w+|(?:ku|ni)som[ae] (?:tu )?(?:kwanza|zaidi|masharti|sheria|sera))\b)[^]*(?:\b(?:ku|ni|na|nita|nina|niki)som[ae] ?(?:tu+|pekee|mwenyewe)\b|\b(?:napendelea|ningependelea|ningependa|afadhali|bora|heri|nataka)(?: tu)? (?:ku|ni)som[ae]\b|\b(?:bila|pasipo) (?:ya )?sauti\b|\bmaandishi (?:tu|pekee)\b))/,
  nega: /^la\b|\b(?:hapana|hapan|si|siyo|sio|sitaki|sipendi|siwezi|sijui|sihitaji|sitasoma|sisomi|hakuna|no|usi\w+)\b/
};
