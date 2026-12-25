// AI conversation sentences, in Portuguese. What is said leaves the device: never write `fica só neste aparelho` (stays only on this device) here.
export default {
  convite: { botao: 'Conversar agora', frase: 'Uma IA ouve você e mostra quem pode ajudar. Ela não é uma pessoa, e a conversa sai deste aparelho.' },
  faixa: 'Você fala com uma IA. A OpenPOL ainda não atende casos.',
  falar: 'Falar', escrever: 'Escrever', perigo: 'É perigo agora', voltar: 'Voltar', delegacia: 'Ir para a Delegacia',
  abrindo: 'Vendo se a conversa está aberta. Se é perigo, ligue já.',
  aceite: {
    titulo: 'Você vai falar com uma IA, não com uma pessoa.',
    itens: [
      'A OpenPOL está nascendo e ainda não atende casos.',
      {
        frase: 'O que você disser vai para a Anthropic, a empresa que faz a IA Claude. A empresa guarda a conversa por até 30 dias, e por anos em alguns casos. Não usa para treinar.',
        ver: 'Ver os prazos',
        prazos: ['Se o sistema de segurança da empresa marcar a conversa, ela fica guardada por até 2 anos. A pontuação de segurança, sem a conversa, por até 7.', 'Pode guardar por mais tempo se a lei exigir ou para combater o mau uso do serviço.'],
        pagina: 'Ler na página da Anthropic, em inglês'
      },
      'Se usar a voz, ela pode passar pela empresa do seu navegador.',
      'Não diga nome, documento nem senha.'
    ],
    idade: 'É para maiores de 18 anos.', menor: 'Se você tem menos, toque aqui',
    aceita: 'Ao tocar em Falar ou Escrever, você concorda com isto.', semVoz: 'Este navegador não sabe ouvir. Você pode escrever.'
  },
  oi: 'Oi. Eu sou uma IA. Conte o que aconteceu, do seu jeito.',
  estados: { ouvindo: 'Estou ouvindo você', pensando: 'Estou pensando', falando: 'Estou falando', respondendo: 'Estou respondendo', escrita: 'Pode escrever', mudo: 'Em silêncio. Não ouço você.', fim: 'A conversa acabou' },
  voce: 'Você', ia: 'IA', antes: 'O que já foi dito',
  demora: 'Está demorando. Se é perigo, não espere por mim.',
  controles: 'Controles da conversa', calar: 'Parar de falar', parar: 'Parar resposta', mudo: 'Mudo', ouvir: 'Voltar a ouvir', apagar: 'Sair e apagar',
  caixa: 'Conte o que aconteceu', enviar: 'Enviar', vazio: 'Escreva uma frase primeiro.',
  cartao: { passo: 'Faça isto agora', passos: 'O que fazer, nesta ordem', contatos: 'Quem pode ajudar', leia: 'Está na sua tela:', site: 'abra o site pelo botão' },
  urgente: 'Se é perigo agora, ligue',
  vozDesligada: 'Desliguei a voz, para não chamar atenção.', discreta: 'Se alguém chegar, toque em Sair rápido.',
  semFala: 'Este aparelho não tem voz para a sua língua. A resposta fica escrita aqui.',
  voz: { 'sem-ouvido': 'Este navegador não sabe ouvir. Você pode escrever.', 'sem-licenca': 'A voz não foi ligada. Você pode escrever.', microfone: 'O microfone está fechado para esta página. Você pode escrever.', lingua: 'Este aparelho não ouve a sua língua. Você pode escrever.', rede: 'Não consegui ouvir, a conexão falhou. Você pode escrever.', silencio: 'Não ouvi nada por um tempo. Toque em Voltar a ouvir, ou escreva.' },
  // Why the answer did not come. The keys come from atendente/conversa.js and atender.js; "outra" covers any that is missing
  falhas: { fechada: 'A conversa com a IA está fechada agora. Ela volta mais tarde.', demora: 'A resposta demorou demais.', rede: 'A conexão falhou.', cortada: 'A resposta parou no meio.', recusa: 'A IA não conseguiu responder a isso.', longa: 'Ficou comprido demais. Conte em menos palavras.', ritmo: 'Muita gente está falando agora. Espere um minuto.', cheia: 'Muita gente está falando agora. Espere um minuto.', limite: 'A conversa chegou ao tamanho máximo.', encerrada: 'Esta conversa já acabou.', outra: 'A IA não respondeu.' },
  rede: 'Estes contatos continuam valendo:', tentar: 'Tentar de novo', recomecar: 'Começar outra conversa',
  crianca: 'A conversa com a IA acaba aqui, com carinho. Agora quem ajuda é gente de verdade:',
  menor: 'Que bom que você veio', menorFrase: 'A IA é só para adultos, mas há gente de verdade para ouvir você. Você não fez nada de errado.',
  ligue: 'Ligue agora', ligueFrase: 'Quem atende é gente de fora da OpenPOL.',
  saiu: { titulo: 'Apagado desta tela', frase: 'A conversa não está mais nesta tela, e a OpenPOL não guardou nada. O que já foi enviado pode ficar com a Anthropic por até 30 dias, e por anos em alguns casos. O navegador ainda lembra que você abriu esta página.' }
};
