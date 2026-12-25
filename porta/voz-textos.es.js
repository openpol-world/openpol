// What the Station says about the voice of NeoCOP before the yes. Shown only with his voice on (porta/neocop.js).
export default {
  sigla: 'es',
  aviso: 'En vivo, ElevenLabs hace la voz de NeoCOP. Recibe solo el texto de la respuesta, y lo guarda. Ese texto puede repetir algo que contaste.',
  fala: 'Vas a hablar con una IA. Lo que digas va a Anthropic. Mi voz la hace ElevenLabs. Si prefieres leer, di: solo leer.',
  soLer: 'Acepto, pero prefiero solo leer', nota: 'La voz de NeoCOP la hace ElevenLabs.',
  // The answer to the consent, in lower case and with Latin accents removed. daVoz: it is about the voice. soLe: a clear request to only read, always with a word such as only, rather or without: “I want to read” may be about this notice. nega: a no
  daVoz: /\b(?:voz|ler|lee\w*|leo|lea|leas|leame\w*|lectura|oir\w*|escuchar\w*|escucho|eleven\w*|11 ?labs?|sonido|audio|texto|silencio|callad[oa]|mudo)\b/,
  soLe: /^(?=[^]*(?:\b(?:solo|solamente|nomas|nada mas|unicamente|prefiero|preferiria|mejor|sin)\b))[^]*(?:^(?![^]*\b(?:por que|voz alta|[yo] (?:tambien )?(?:escuchar|oir)\w*|(?:puedes?|podrias?|quieres?) (?:solo )?leer\w*|leer\w* (?:tu|usted|antes|primero|mas|(?:l[oa]s? |tus? |sus? )?(?:terminos|condiciones|reglas|politica\w*|privacidad)))\b)[^]*(?:\b(?:solo|solamente|unicamente|nomas|prefiero|preferiria|gustaria|quiero|mejor)(?: (?:solo|solamente|nomas|nada mas))* (?:le?er(?:lo|la|te)?|(?:la )?lectura|leo)\b|\bleer(?:lo)? (?:solo|solamente|nomas|nada mas)\b|\bsolo (?:el |en )?texto\b|\bsin (?:la |el |tu |su )?(?:voz|sonido|audio)\b))/,
  nega: /\b(?:no|nop|nunca|tampoco|ni)\b/
};
