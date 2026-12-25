// What the Station says about NeoCOP's voice before the yes. Shown only with his voice on (porta/neocop.js).
export default {
  sigla: 'pt',
  aviso: 'No ao vivo, a ElevenLabs faz a voz do NeoCOP. Ela recebe só o texto da resposta, e guarda. Esse texto pode repetir algo que você contou.',
  fala: 'Você vai falar com uma IA. O que você disser vai para a Anthropic. A minha voz é feita pela ElevenLabs. Se preferir, diga: só ler.',
  soLer: 'Concordo, mas prefiro só ler', nota: 'A voz do NeoCOP é feita pela ElevenLabs.',
  daVoz: /\b(?:voz(?:es)?|ler|leio|leia|lendo|leitura|texto|escrito|ouvir|ouco|ouvindo|escut\w+|eleven\w*|ile?ven\w*|som|audio|mudo|cal\w+|silencio|falad[oa])\b/, soLe: /\b(?:so|apenas|somente|prefiro)(?: (?:quero|vou|prefiro|so|mesmo))* ler\b(?! \w)|\bsem (?:a |o )?(?:voz|som|audio)\b/, nega: /\b(?:nao|nem|antes|primeiro|depois|ouvir|escutar)\b/
};
