// What the Station says about the voice of NeoCOP before the yes. Shown only with his voice on (porta/neocop.js).
export default {
  sigla: 'de',
  aviso: 'Beim Live-Gespräch macht ElevenLabs die Stimme von NeoCOP. Die Firma bekommt nur den Text der Antwort und speichert ihn. Dieser Text kann etwas wiederholen, das du erzählt hast.',
  fala: 'Du sprichst gleich mit einer KI. Was du sagst, geht an Anthropic. Meine Stimme kommt von ElevenLabs. Wenn du lieber lesen willst, sag: nur lesen.',
  soLer: 'Ich stimme zu, möchte aber nur lesen', nota: 'Die Stimme von NeoCOP kommt von ElevenLabs.',
  // The answer to the consent, in lower case and with Latin accents removed. daVoz: it is about the voice. soLe: a clear request to only read, always with a word such as only, rather or without: “I want to read” may be about this notice. nega: a no
  daVoz: /\b(?:(?<=\b(?:die|der|deine|deiner|seine|seiner|eine|einer|ohne|keine|welche|mit|diese) )stimme|stimme(?!(?:[\s,]+[^\s,]+){0,5}?[\s,]+zu\b)|\w*lesen|lese?|lies|liest|\w*ho(?:e)?ren|ho(?:e)?re|eleven\w*|11 ?labs?|ton|audio|text|stumm|lautlos|leise)\b/,
  soLe: /^(?=[^]*(?:\b(?:nur|bloss|lieber|bevorzug\w*|besser|ohne|einfach)\b|\bbloß))[^]*(?:^(?![^]*\b(?:warum|wieso|du (?:\S+ ){0,3}(?:mit)?lesen|(?:und|oder) (?:auch )?(?:zu|an)?ho(?:e)?ren|lesen,? (?:und ho|bevor|was|worum|lassen)|datenschutz\w*|bedingungen|agb|regeln)\b)[^]*(?:\b(?:nur|lieber|blo(?:ß|ss)|einfach|mo(?:e)?chte?|will|wu(?:e)?rde?)(?: (?:nur|lieber|blo(?:ß|ss)|einfach|gerne?|es|das|zum|selbst|selber|den text|die antwort))* (?:mit)?lesen\b|\blese? (?:es )?(?:nur|lieber|selbst|selber|einfach)\b|\blesen reicht\b|\bnur (?:den |als )?text\b|\bohne (?:die |den |deine |seine )?(?:stimme|ton|audio)\b))/,
  nega: /\b(?:nein|nee?|noe?|nicht|kein\w*|nie|niemals)\b/
};
