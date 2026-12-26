// The new ear: the person's voice goes, through our server, to ElevenLabs, which turns it into text. It only holds with OUVIDO on, in atendente/endereco.js; when off, the usual texts hold.
// To translate, copy and change only the sentences. pergunta, nota and aviso: Station and Neo. voz, escuta and resposta: Privacy. dados: the end of the answer in Questions.
export default {
  pergunta: 'Para virar texto, a sua voz passa pelo nosso servidor e vai à ElevenLabs, a empresa que cuida da voz da nossa IA. Nós não guardamos o som, mas essa empresa pode guardar. Tudo bem assim?',
  nota: 'A sua voz vai à ElevenLabs para virar texto. Nós não guardamos o som.',
  aviso: 'Quando você fala, ao vivo ou em áudio gravado, a ElevenLabs transforma a sua voz em texto. No ao vivo, ela também faz a voz do NeoCOP. Ela guarda o texto da resposta, que pode repetir algo que você contou, e pode guardar a sua voz.',
  voz: 'Se você falar em vez de escrever, a sua voz pode passar pela ElevenLabs ou pela empresa do navegador, para virar texto. Nós não guardamos o som, mas a ElevenLabs pode guardar.',
  escuta: 'O NeoCOP só ouve com o microfone ligado. Se você falar, a sua voz vai, pelo nosso servidor, à ElevenLabs, que a transforma em texto. Nós não guardamos o som, mas ela pode guardar. Se esse serviço falhar, o navegador ouve no lugar dela, e a sua voz pode passar pela empresa dele. Não diga nome, documento nem senha.',
  resposta: 'Com o NeoCOP, e no ao vivo da Delegacia, a resposta vira voz na ElevenLabs. Para isso, ela recebe o texto da resposta, e guarda. Esse texto pode repetir algo que você disse.',
  aberto: 'Com o microfone ligado, ele continua aberto enquanto a IA fala, para você poder interromper. Nesse tempo, nada sai do aparelho até o microfone pegar uma voz ou outro som forte. Aí esse som vai à ElevenLabs, junto com até 2 segundos do som de antes, mesmo que seja barulho ou a voz de outra pessoa. Você pode desligar o microfone quando quiser.',
  crianca: 'Antes de enviar à nossa IA o que você escreve, a página procura sinais claros de que o caso é de uma criança. Se encontra, a mensagem não sai do aparelho. A página pode não perceber, e aí a mensagem vai à nossa IA. Por voz é diferente: o som vai à ElevenLabs antes de sabermos o que ele diz, e de lá não conseguimos apagar. Se então percebemos, apagamos da página o som e o texto, mostramos os telefones de ajuda e desligamos o microfone.',
  dados: 'Se você falar com a IA deste site, a sua voz vai à ElevenLabs para virar texto. Nós não guardamos o som, mas a ElevenLabs pode guardar.'
};
