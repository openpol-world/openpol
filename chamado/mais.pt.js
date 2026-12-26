// Later pages and pieces: anonymity, contacts, sharing and the ways of donating.
const FRASE = 'A maior IA do mundo está nascendo, ela é sua e quem controla somos todos nós!';
import { PAISES_NA_LISTA } from '../modulos/quantos.js';
export default {
  lang: 'pt-BR',
  menu: [['perguntas/', 'Perguntas']],
  rodape: [['anonimos/', 'Por que somos anônimos'], ['perguntas/', 'Perguntas'], ['oficial/', 'Como saber que é a OpenPOL de verdade']],
  golpeAberto: 'Só doe a partir deste site. Endereço que chegar por mensagem, vídeo ou perfil é golpe.',
  moeda: ['Moeda e token, nunca.', 'A OpenPOL não tem e nunca vai lançar. Se alguém oferecer um em nosso nome, é golpe.'],
  correio: 'O nosso único e-mail é {email}. Nunca pedimos dinheiro, senha nem código por mensagem.',
  anonimos: {
    titulo: 'Por que somos anônimos', descricao: 'Somos cinco pessoas e escolhemos não assinar. O código, os recursos e as decisões estão abertos.',
    h: 'Quem são vocês?', p: 'A pergunta é justa.',
    abre: 'Somos cinco pessoas, de três continentes, e nos conhecemos. Já construímos muito, juntos e separados. Escolhemos não assinar.',
    porques: [
      ['Porque isto não pode ter dono.', 'Quando um projeto tem rosto, ele passa a depender desse rosto. A OpenPOL precisa ser maior do que nós, e sobreviver a nós.'],
      ['Porque quem enfrenta o crime, o ódio e o poder vira alvo.', 'E a família também.'],
      ['Porque você não precisa acreditar em nós.', 'Você pode conferir.']
    ],
    segue: ['O que não mostramos é só o nome. O código, os recursos e as decisões estão abertos, e a nossa gestão tem fim marcado: quando a cúpula for eleita, entregamos as chaves.', 'O anonimato não nos protege da lei, nem de responder pelo que fizermos.', 'Não siga cinco desconhecidos. Confira o trabalho, e depois ocupe o nosso lugar.'],
    fecha: ['Quem fez a OpenPOL?', 'Se der certo, a resposta vai ser: o mundo.'],
    botoes: [['casa/', 'Conferir o trabalho', 'cheio'], ['plano/#4', 'Ver a entrega das chaves']]
  },
  contatos: { titulo: 'Contatos oficiais', descricao: `Para onde ligar e o que abrir se alguém atacar você pela internet. ${PAISES_NA_LISTA} países, com a fonte e a data de cada contato.`, h: 'Guarde isto antes de precisar', p: 'São serviços de fora da OpenPOL, e já funcionam. Cada contato foi lido na página oficial.', site: 'O endereço da OpenPOL' },
  levar: {
    h: 'Leve isto a uma pessoa', p: 'Uma mensagem para uma pessoa certa vale mais que um post.', campo: 'A sua mensagem. Mude como quiser.', mandar: 'Mandar para alguém', copiar: 'Copiar', copiado: 'Copiado. Agora cole na conversa com essa pessoa.', mais: 'Mais', semEndereco: 'O endereço entra aqui no dia em que o projeto for publicado.', nova: 'abre em outra aba',
    contatos: ['Guarde isto antes de precisar', 'Mande os contatos oficiais para alguém. Só eles: o que você escreveu nesta sala fica com você.'],
    mensagens: {
      inicio: FRASE, anonimos: FRASE, sala: FRASE,
      para: `${FRASE} Lembrei de você: falta alguém que saiba o que você sabe.`,
      plano: FRASE,
      casa: `${FRASE} Achei uma missão que é a sua cara. Leva pouco tempo.`,
      doar: `${FRASE} Aqui dá para ver tudo o que entra e tudo o que sai.`,
      contatos: `Guarde isto antes de precisar: os contatos certos se alguém atacar você pela internet. ${FRASE}`,
      perguntas: `${FRASE} As perguntas difíceis estão respondidas aqui.`,
      oficial: `${FRASE} Antes de acreditar em qualquer página com o nome OpenPOL, confira aqui.`,
      filme: `${FRASE} Assista até o fim. São poucos minutos, e a última parte é com você.`
    }
  },
  doacao: {
    h: 'Escolha o seu jeito',
    bitcoin: ['Já tenho bitcoin', 'Envie para este endereço. Confira o começo e o fim dele antes de enviar: um envio errado não volta.'],
    cartao: ['Só tenho cartão', ['Crie a sua própria carteira de bitcoin. As palavras secretas dela são só suas. Não mostre a ninguém, nem a nós.', 'Compre bitcoin com o cartão, para a sua carteira. A empresa que vende cobra uma taxa e pode pedir um documento.', 'Da sua carteira, envie para o endereço abaixo. Confira o começo e o fim dele: um envio errado não volta.'], 'Não compre direto para o nosso endereço. Há empresas que proíbem isso: a carteira precisa ser de quem compra.'],
    fontes: [['Regras da Ramp', 'https://rampnetwork.com/terms-of-service'], ['Regras da Transak', 'https://transak.com/terms-of-service']],
    outras: ['Tenho dólar digital ou outra moeda', 'Use a nossa página no NOWPayments. Ela não atende quem está nos Estados Unidos, na União Europeia, no Reino Unido, nos Emirados Árabes Unidos e na Rússia.', 'Abrir a página'],
    dolar: (valor, quando) => `Perto de US$ ${valor}, pela cotação de ${quando}.`, esperando: v => `Ainda confirmando: ${v}. Só entra na soma depois.`, decisao: 'Ver a decisão', conta: 'Refazer a conta'
  }
};
