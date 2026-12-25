// What the Station says about the voice of NeoCOP before the yes. Shown only with his voice on (porta/neocop.js).
export default {
  sigla: 'en',
  aviso: 'In a live talk, ElevenLabs makes the voice of NeoCOP. It receives only the text of the answer, and keeps it. That text may repeat something you told us.',
  fala: 'You are about to talk to an AI. What you say goes to Anthropic. My voice is made by ElevenLabs. If you would rather read, say: only read.',
  soLer: 'I agree, but I would rather only read', nota: 'The voice of NeoCOP is made by ElevenLabs.',
  // The answer to the consent, in lower case and with Latin accents removed. daVoz: it is about the voice. soLe: a clear request to only read, always with a word such as only, rather or without: “I want to read” may be about this notice. nega: a no
  daVoz: /\b(?:voice|read|reading|(?:only|just) re?ed|listen\w*|hear|hearing|eleven\w*|11 ?labs?|sound|audio|aloud|out loud|text|mute\w*|silent\w*|quiet\w*)\b/,
  soLe: /^(?=[^]*(?:\b(?:only|just|rather|prefer\w*|better|no|without|mute\w*|silent\w*)\b))[^]*(?:^(?![^]*\b(?:why|to me|for me|aloud|out loud|(?:and|or|also) (?:listen|hear)\w*|you (?:(?:to|can|could|will|just|only) )*read|read(?:ing)? (?:(?:it|this|that|just|only) )?(?:first|before|more|again|my|what i|(?:the |your )?(?:terms|rules|privacy|polic\w+)))\b)[^]*(?:\b(?:just|only|rather|prefer|want to|wanna|like to|better|i['’]?ll|let me)(?: (?:to|just|only|rather|the|it))* read(?:ing)?\b|\bread(?:ing)? only\b|\b(?:only|just) (?:re?ed|(?:the )?text)\b|\btext only\b|\b(?:no|without)(?: the| any| your| his)? (?:voice|sound|audio)\b))/,
  nega: /\b(?:not|cannot|never|nope|nah|no(?! (?:voice|sound|audio)\b)|(?:do|does|did|would|wo|ca|is)n['’]?t)\b/
};
